import { Howl } from 'howler';
import { assetUrl } from './assets';
import type { LandscapeConditions } from './landscape';

const landscapeSound = (name: string) => `${import.meta.env.BASE_URL}assets/landscape/${name}.m4a`;
const loopSources = {
  autumn: landscapeSound('autumn_ambience'),
  spring: landscapeSound('spring_ambience'),
  summer: landscapeSound('summer_ambience'),
  crickets: landscapeSound('crickets'),
  rain: assetUrl('rain_light.m4a'),
} as const;
type LoopName = keyof typeof loopSources;
type Layer = { sound: Howl; gain: number; release?: number };

// The supplied autumn and winter recordings are identical.
const seasonMix = [['autumn', 0.43], ['spring', 0.66], ['summer', 0.61], ['autumn', 0.65]] as const;
const timeGain = [0.92, 1, 0.85, 0.72] as const;
const weatherGain = { '': 1, rain: 0.44, snow: 0.66, mist: 0.80 } as const;
const fadeMs = 750;

const cueSettings = {
  leaves: { files: ['leaves_rustle'], interval: [10_000, 20_000], volume: 0.66 },
  birds: { files: ['bird_call_1', 'bird_call_2', 'bird_call_3'], interval: [5_000, 13_000], volume: 0.58 },
} as const;
type CueName = keyof typeof cueSettings;
type Cue = { sounds?: Howl[]; playing?: Howl; timer?: number };

export class LandscapeAudio {
  private conditions?: LandscapeConditions;
  private active = false;
  private enabled = false;
  private readonly layers = new Map<LoopName, Layer>();
  private readonly cues: Record<CueName, Cue> = { leaves: {}, birds: {} };

  start(enabled: boolean) {
    this.active = true;
    document.addEventListener('visibilitychange', this.sync);
    this.setEnabled(enabled);
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.sync();
  }

  update(conditions: LandscapeConditions) {
    const previous = this.conditions;
    if (previous?.season === conditions.season && previous.time === conditions.time && previous.weather === conditions.weather) return;
    this.conditions = conditions;
    this.sync();
  }

  destroy() {
    this.active = false;
    document.removeEventListener('visibilitychange', this.sync);
    this.sync();
    for (const cue of Object.values(this.cues)) {
      cue.sounds?.forEach((sound) => sound.unload());
      cue.sounds = undefined;
    }
  }

  private sync = () => {
    const conditions = this.conditions;
    if (!this.active || !this.enabled || !conditions || document.hidden) {
      for (const name of this.layers.keys()) this.removeLayer(name);
      this.setCue('leaves', false);
      this.setCue('birds', false);
      return;
    }

    const { season, time, weather } = conditions;
    const [bed, level] = seasonMix[season];
    const attenuation = weatherGain[weather];
    const desired = new Map<LoopName, number>([[bed, level * timeGain[time] * attenuation]]);
    if (weather === 'rain') desired.set('rain', 0.58);
    if ((season === 1 || season === 2) && time >= 2 && weather !== 'rain' && weather !== 'snow') {
      desired.set('crickets', 0.5 * attenuation);
    }
    for (const name of this.layers.keys()) if (!desired.has(name)) this.setLayer(name, 0);
    for (const [name, gain] of desired) this.setLayer(name, gain);

    this.setCue('leaves', season === 3);
    this.setCue('birds', season !== 0 && time < 2 && weather !== 'rain' && weather !== 'snow');
  };

  private setLayer(name: LoopName, gain: number) {
    const layer = this.layers.get(name);
    if (!layer) {
      const sound = new Howl({ src: [loopSources[name]], volume: 0, loop: true });
      const next = { sound, gain };
      this.layers.set(name, next);
      sound.once('play', () => {
        if (this.layers.get(name) === next) this.fadeLayer(next);
      });
      sound.once('loaderror', () => {
        if (this.layers.get(name) === next) this.removeLayer(name);
      });
      sound.play();
      return;
    }

    if (layer.gain === gain) return;
    window.clearTimeout(layer.release);
    layer.release = undefined;
    layer.gain = gain;
    const playing = layer.sound.playing();
    if (playing) this.fadeLayer(layer);
    if (gain === 0) {
      if (playing) layer.release = window.setTimeout(() => this.removeLayer(name), fadeMs);
      else this.removeLayer(name);
    }
  }

  private fadeLayer({ sound, gain }: Layer) {
    const from = sound.volume();
    if (Math.abs(from - gain) < 0.01) sound.volume(gain);
    else sound.fade(from, gain, fadeMs);
  }

  private removeLayer(name: LoopName) {
    const layer = this.layers.get(name);
    if (!layer) return;
    window.clearTimeout(layer.release);
    this.layers.delete(name);
    layer.sound.unload();
  }

  private setCue(name: CueName, enabled: boolean) {
    const cue = this.cues[name];
    if (!enabled) {
      window.clearTimeout(cue.timer);
      cue.timer = undefined;
      cue.playing?.stop();
      cue.playing = undefined;
      return;
    }
    if (cue.timer !== undefined) return;

    const { files, interval: [min, max], volume } = cueSettings[name];
    const sounds = cue.sounds ??= files.map((file) => new Howl({ src: [landscapeSound(file)], volume }));
    cue.timer = window.setTimeout(() => {
      cue.timer = undefined;
      if (document.hidden) return;
      const ready = sounds.filter((sound) => sound.state() === 'loaded');
      const sound = ready[Math.floor(Math.random() * ready.length)];
      if (sound) {
        cue.playing = sound;
        sound.play();
      }
      this.setCue(name, true);
    }, Math.round(min + Math.random() * (max - min)));
  }
}
