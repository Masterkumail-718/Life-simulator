import { Howl, Howler } from 'howler';
import { assetUrl } from './assets';
import { clamp, config, during } from './config';

const loopNames = ['room_tone', 'rain_light', 'rain_heavy'] as const;
const noteNames = ['note_01', 'note_02', 'note_03', 'note_04', 'note_05', 'note_06'] as const;
const names = [...loopNames, 'drop_single', 'parent_call', ...noteNames] as const;
type Sound = typeof names[number];
type Loop = typeof loopNames[number];
type Note = typeof noteNames[number];
type Voice = { howl: Howl; id: number };
type NoteVoice = Voice & { onEnd: () => void };

export class Soundscape {
  private sounds = new Map<Sound, Howl>();
  private loops = new Map<Loop, Voice>();
  private voices: NoteVoice[] = [];
  private oneShots: Voice[] = [];
  private pendingNotes: Note[] = [];
  private releasing?: NoteVoice;
  private nextNote = 0;
  private dropPlayed = false;
  private parentPlayed = false;
  readonly ready: Promise<unknown>;

  constructor() {
    this.ready = Promise.all(names.map((name) => new Promise<void>((resolve) => {
      const howl = new Howl({
        src: [assetUrl(`${name}.m4a`)],
        format: ['m4a'],
        loop: loopNames.some((loop) => loop === name),
        volume: 0,
        onload: () => resolve(),
        onloaderror: () => resolve(),
      });
      this.sounds.set(name, howl);
    })));
  }

  unlock() {
    if (Howler.ctx && Howler.ctx.state !== 'running') {
      void Howler.ctx.resume().catch(() => {});
    }
  }

  start() {
    this.stop();
    Howler.volume(1);
    this.nextNote = 0;
    this.dropPlayed = false;
    this.parentPlayed = false;
    this.mixLoop('room_tone', 0);
  }

  update(time: number) {
    const { timing: t, sound: s } = config;
    const firstDrop = t.glassDrops[0];
    const heavy = during(time, t.heaviness);
    const rain = during(time, t.lightRain) * (1 - during(time, t.rainOut));
    Howler.volume(1 - during(time, t.fade));
    this.mixLoop('room_tone', s.room * during(time, t.roomAttack)
      * (1 - during(time, [firstDrop, firstDrop + t.roomRelease])));
    if (time >= t.lightRain[0]) this.mixLoop('rain_light', s.light * rain * (1 - heavy));
    if (time >= t.heaviness[0]) this.mixLoop('rain_heavy', s.heavy * rain * heavy);
    if (!this.dropPlayed && time >= firstDrop) {
      this.dropPlayed = true;
      this.playOneShot('drop_single', s.drop);
    }
    if (!this.parentPlayed && time >= t.parent) {
      this.parentPlayed = true;
      this.playOneShot('parent_call', s.parent);
    }
  }

  tap() {
    this.pendingNotes.push(noteNames[this.nextNote++ % noteNames.length]);
    this.playPendingNotes();
  }

  stop() {
    this.pendingNotes = [];
    this.releasing = undefined;
    for (const { howl, id, onEnd } of this.voices) howl.off('end', onEnd, id);
    for (const { howl, id } of [...this.loops.values(), ...this.voices, ...this.oneShots]) howl.stop(id);
    this.loops.clear();
    this.voices = [];
    this.oneShots = [];
  }

  destroy() {
    this.stop();
    for (const sound of this.sounds.values()) sound.unload();
    this.sounds.clear();
  }

  private mixLoop(name: Loop, volume: number) {
    let voice = this.loops.get(name);
    if (!voice) {
      const howl = this.sounds.get(name)!;
      voice = { howl, id: howl.play() };
      this.loops.set(name, voice);
    }
    voice.howl.volume(clamp(volume), voice.id);
  }

  private playPendingNotes() {
    const { voices, release, note } = config.sound;
    while (this.pendingNotes.length && this.voices.length < voices) {
      const voice: NoteVoice = {
        ...this.play(this.pendingNotes.shift()!, note),
        onEnd: () => this.finishNote(voice),
      };
      this.voices.push(voice);
      voice.howl.once('end', voice.onEnd, voice.id);
    }
    if (!this.pendingNotes.length || this.releasing) return;

    const oldest = this.voices[0];
    this.releasing = oldest;
    const current = oldest.howl.volume(oldest.id);
    if (current === 0) {
      oldest.howl.stop(oldest.id);
      this.finishNote(oldest);
      return;
    }
    oldest.howl.fade(typeof current === 'number' ? current : note, 0, release, oldest.id);
    oldest.howl.once('fade', () => {
      if (this.releasing !== oldest) return;
      oldest.howl.stop(oldest.id);
      this.finishNote(oldest);
    }, oldest.id);
  }

  private finishNote(voice: NoteVoice) {
    voice.howl.off('end', voice.onEnd, voice.id);
    if (this.releasing === voice) this.releasing = undefined;
    this.voices = this.voices.filter((active) => active !== voice);
    this.playPendingNotes();
  }

  private playOneShot(name: 'drop_single' | 'parent_call', volume: number) {
    const voice = this.play(name, volume);
    this.oneShots.push(voice);
    voice.howl.once('end', () => {
      this.oneShots = this.oneShots.filter((active) => active !== voice);
    }, voice.id);
  }

  private play(name: Sound, volume: number): Voice {
    const howl = this.sounds.get(name)!;
    const id = howl.play();
    howl.volume(0, id);
    howl.fade(0, volume, config.sound.attack, id);
    return { howl, id };
  }
}
