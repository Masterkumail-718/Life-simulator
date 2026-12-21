import { childhood, life, task04 } from './config';
import type { Frequency } from './data/baby';
import { decodeSave, type Save } from './life';
import { canCreateLife, slotLimit } from './entitlements';

type StorageAccess = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type GlobalSettings = {
  sound: boolean; autoplay: boolean; frequency: Frequency;
  textSize: 'small' | 'normal' | 'large' | 'extra-large'; highContrast: boolean; colourBlindSafe: boolean;
  reduceMotion: boolean; reduceFlashing: boolean; hints: boolean;
};
export type AccessibilitySettings = Pick<GlobalSettings, 'textSize' | 'highContrast' | 'colourBlindSafe' | 'reduceMotion' | 'reduceFlashing'>;
export function applyAccessibilitySettings(root: Pick<HTMLElement, 'dataset' | 'classList'>, settings: AccessibilitySettings) {
  root.dataset.textSize = settings.textSize;
  root.classList.toggle('high-contrast', settings.highContrast);
  root.classList.toggle('colour-blind-safe', settings.colourBlindSafe);
  root.classList.toggle('reduce-motion', settings.reduceMotion);
  root.classList.toggle('reduce-flashing', settings.reduceFlashing);
}
export type Slot = { id: string; lastPlayed: number; save: Save };
export type StorageFault = 'session' | 'quota';

const keys = task04.saves;
const preferences: GlobalSettings = { sound: life.defaultSound, autoplay: childhood.autoplay, frequency: task04.baby.defaultFrequency,
  textSize: 'normal', highContrast: false, colourBlindSafe: false, reduceMotion: false, reduceFlashing: false, hints: true };

export class Lives {
  private slots = new Map<string, Slot>();
  private dirty = new Set<string>();
  private preferences: GlobalSettings = { ...preferences };
  fault?: StorageFault;

  constructor(private readonly storage: () => StorageAccess = () => localStorage, private readonly now = () => Date.now()) {
    const index = this.read<{ id: string; lastPlayed: number }[]>(keys.index);
    const global = this.read<Partial<GlobalSettings>>(keys.settings);
    if (global) this.preferences = this.validate(global);
    if (Array.isArray(index)) {
      for (const entry of index.slice(0, keys.limit)) {
        if (!entry || !this.validId(entry.id) || !Number.isFinite(entry.lastPlayed)) continue;
        const data = this.read<Partial<Save>>(keys.prefix + entry.id);
        const save = data && decodeSave({ ...data, settings: { sound: this.preferences.sound } });
        if (save) this.slots.set(entry.id, { ...entry, save });
      }
    } else {
      const legacy = decodeSave(this.read(life.storage));
      if (legacy) {
        const priorSound = this.read<boolean>(life.settingsStorage);
        if (!global) this.preferences = this.validate({
          sound: legacy.settings.sound ?? priorSound, autoplay: legacy.settings.autoplay,
        });
        const slot = this.create(legacy);
        if (slot && !this.fault) this.writeSettings({});
      } else if (!global) {
        const oldSound = this.read<boolean>(life.settingsStorage);
        if (typeof oldSound === 'boolean') this.preferences.sound = oldSound;
      }
    }
  }

  private validId(id: unknown): id is string {
    return typeof id === 'string' && /^life-[1-9]\d*$/.test(id) && Number(id.slice(5)) <= keys.limit;
  }

  private validate(value: Partial<GlobalSettings>): GlobalSettings {
    return {
      sound: typeof value.sound === 'boolean' ? value.sound : preferences.sound,
      autoplay: typeof value.autoplay === 'boolean' ? value.autoplay : preferences.autoplay,
      frequency: value.frequency && Object.hasOwn(task04.baby.frequency, value.frequency) ? value.frequency : preferences.frequency,
      textSize: ['small', 'normal', 'large', 'extra-large'].includes(value.textSize ?? '') ? value.textSize! : preferences.textSize,
      highContrast: value.highContrast === true, colourBlindSafe: value.colourBlindSafe === true,
      reduceMotion: value.reduceMotion === true, reduceFlashing: value.reduceFlashing === true, hints: value.hints !== false,
    };
  }

  private failure(error: unknown) {
    this.fault = error instanceof Error && /quota/i.test(error.name + ' ' + error.message) ? 'quota' : 'session';
  }

  private read<T>(key: string): T | null {
    let stored: string | null;
    try {
      stored = this.storage().getItem(key);
    } catch (error) {
      this.failure(error);
      return null;
    }
    try {
      return JSON.parse(stored ?? 'null') as T;
    } catch {
      return null;
    }
  }

  private index() {
    this.storage().setItem(keys.index, JSON.stringify(this.list().map(({ id, lastPlayed }) => ({ id, lastPlayed }))));
  }

  private flush() {
    for (const id of this.dirty) {
      const { settings: _, ...record } = this.slots.get(id)!.save;
      this.storage().setItem(keys.prefix + id, JSON.stringify(record));
    }
    this.index();
    this.dirty.clear();
    this.fault = undefined;
  }

  list() { return Array.from(this.slots.values()).sort((a, b) => b.lastPlayed - a.lastPlayed); }
  get settings() { return { ...this.preferences }; }
  get full() { return !canCreateLife(this.slots.size); }
  get size() { return this.slots.size; }

  writeSettings(changes: Partial<GlobalSettings>) {
    this.preferences = this.validate({ ...this.preferences, ...changes });
    try {
      this.storage().setItem(keys.settings, JSON.stringify(this.preferences));
    } catch (error) {
      this.failure(error);
    }
  }

  create(save: Save) {
    if (!canCreateLife(this.slots.size)) return;
    const id = Array.from({ length: keys.limit }, (_, i) => 'life-' + (i + 1)).find((candidate) => !this.slots.has(candidate))!;
    const slot = { id, save, lastPlayed: Math.max(this.now(), (this.list()[0]?.lastPlayed ?? 0) + 1) };
    this.slots.set(id, slot);
    this.save(id, save);
    return slot;
  }

  load(id: string) {
    const slot = this.slots.get(id);
    if (!slot) return;
    slot.lastPlayed = Math.max(this.now(), (this.list()[0]?.lastPlayed ?? 0) + 1);
    this.save(id, slot.save);
    return structuredClone(slot.save);
  }

  save(id: string, save: Save) {
    const slot = this.slots.get(id);
    if (!slot) return;
    slot.save = save;
    slot.lastPlayed = Math.max(this.now(), slot.lastPlayed);
    this.dirty.add(id);
    try {
      this.flush();
    } catch (error) {
      this.failure(error);
    }
  }

  remove(id: string) {
    if (!this.slots.has(id)) return;
    this.slots.delete(id);
    this.dirty.delete(id);
    try {
      this.storage().removeItem(keys.prefix + id);
      // The migrated single-save record can never reappear after its slot is deleted.
      if (id === keys.migratedId) this.storage().removeItem(life.storage);
      this.flush();
      this.fault = undefined;
    } catch (error) {
      this.failure(error);
    }
  }
}
