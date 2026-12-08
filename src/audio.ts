import { Howl, Howler } from 'howler';
import { assetUrl } from './assets';
import { clamp, config, during } from './config';

const loopNames = ['room_tone', 'rain_light', 'rain_heavy', 'dream_music'] as const;
const noteNames = ['note_01', 'note_02', 'note_03', 'note_04', 'note_05', 'note_06'] as const;
const names = [...loopNames, 'drop_single', 'parent_call', ...noteNames] as const;
type Sound = typeof names[number];
type Voice = { howl: Howl; id: number };

export class Soundscape {
  private sounds = new Map<Sound, Howl>();
  private loops: Voice[] = [];
  private voices: Voice[] = [];
  private retiring = new Set<Voice>();
  private notes = 0;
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
    this.notes = 0;
    this.dropPlayed = false;
    this.parentPlayed = false;
    this.loops = loopNames.map((name) => {
      const howl = this.sounds.get(name)!;
      const id = howl.play();
      howl.volume(0, id);
      return { howl, id };
    });
  }

  update(time: number) {
    const { timing: t, sound: s } = config;
    const heavy = during(time, t.heaviness);
    const rain = during(time, t.lightRain) * (1 - during(time, t.rainOut));
    Howler.volume(1 - during(time, t.fade));
    const mix = [
      s.room * during(time, t.roomAttack) * (1 - during(time, t.quiet)),
      s.light * rain * (1 - heavy),
      s.heavy * rain * heavy,
      s.music * during(time, t.music) * (1 - during(time, t.rainOut)),
    ];
    this.loops.forEach(({ howl, id }, index) => howl.volume(clamp(mix[index]), id));
    if (!this.dropPlayed && time >= t.glassDrops[0]) {
      this.dropPlayed = true;
      this.play('drop_single', s.drop);
    }
    if (!this.parentPlayed && time >= t.parent) {
      this.parentPlayed = true;
      this.play('parent_call', s.parent);
    }
  }

  tap() {
    this.play(noteNames[this.notes++ % noteNames.length], config.sound.note);
  }

  stop() {
    for (const { howl, id } of [...this.loops, ...this.voices, ...this.retiring]) howl.stop(id);
    this.loops = [];
    this.voices = [];
    this.retiring.clear();
  }

  private play(name: Sound, volume: number) {
    const { voices, attack, release } = config.sound;
    if (this.voices.length >= voices) {
      const retiring = this.voices.shift()!;
      this.retiring.add(retiring);
      const current = retiring.howl.volume(retiring.id);
      if (typeof current === 'number') retiring.howl.fade(current, 0, release, retiring.id);
      retiring.howl.once('fade', () => {
        retiring.howl.stop(retiring.id);
        this.retiring.delete(retiring);
      }, retiring.id);
    }
    const howl = this.sounds.get(name)!;
    const id = howl.play();
    howl.volume(0, id);
    howl.fade(0, volume, attack, id);
    howl.once('end', () => {
      this.voices = this.voices.filter((voice) => voice.id !== id);
      for (const voice of this.retiring) if (voice.id === id) this.retiring.delete(voice);
    }, id);
    this.voices.push({ howl, id });
  }
}
