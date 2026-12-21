import { Howl, Howler } from 'howler';
import { Application } from 'pixi.js';
import { Artwork } from './assets';
import { Soundscape } from './audio';
import { config, life } from './config';
import { RainScene } from './scene';

export const asset = (folder: 'ui' | 'sfx', file: string) =>
  import.meta.env.BASE_URL + 'assets/' + folder + '/' + file;

export const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export interface Scene {
  readonly name: string;
  enter(manager: SceneManager): void | Promise<void>;
  activate?(): void;
  resize?(width: number, height: number): void;
  frame?(seconds: number): void;
  exit?(): void | Promise<void>;
}

export class SceneManager {
  readonly app = new Application();
  readonly ui = document.querySelector<HTMLElement>('#ui')!;
  readonly view = document.querySelector<HTMLElement>('#scene')!;
  private curtain = document.querySelector<HTMLElement>('#curtain')!;
  private experience = document.querySelector<HTMLElement>('#experience')!;
  private scene?: Scene;
  private sounds = new Set<Howl>();
  private muted = false;
  private observer?: ResizeObserver;
  private changing = false;

  private initialized = false;
  private host?: HTMLElement;

  init() {
    this.experience.style.setProperty('--fade', life.timing.fade + 'ms');
    this.experience.style.setProperty('--birth', life.timing.birth + 'ms');
    this.experience.style.setProperty('--landscape', life.timing.landscape + 'ms');
    this.experience.style.setProperty('--birthday', life.timing.birthday + 'ms');
    this.observer = new ResizeObserver(() => this.resize());

    // Keep UI sounds alive across scene transitions so taps are never cut off.
    const tap = new Howl({ src: [asset('sfx', life.audio.button)], volume: life.buttonVolume });
    const confirm = new Howl({ src: [asset('sfx', life.audio.primaryButton)], volume: life.buttonVolume });
    this.ui.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest('button:enabled, summary');
      if (!control || this.muted) return;
      if (Howler.ctx && Howler.ctx.state !== 'running') void Howler.ctx.resume().catch(() => {});
      const sound = control.matches('.primary, .nav-age') ? confirm : tap;
      sound.play();
    });
  }

  async mountPixi(host: HTMLElement) {
    if (!this.initialized) {
      await this.app.init({
        preference: 'webgl',
        background: config.effects.background,
        backgroundAlpha: 0,
        autoStart: false,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, config.stage.resolution),
        powerPreference: 'high-performance',
      });
      this.app.ticker.maxFPS = life.frameRate;
      this.app.ticker.add((ticker) => this.scene?.frame?.(ticker.elapsedMS / 1000));
      this.initialized = true;
    }
    this.host = host;
    host.append(this.app.canvas);
    this.observer?.observe(host);
  }

  private resize() {
    if (!this.host) return;
    const { clientWidth: width, clientHeight: height } = this.host;
    if (!width || !height) return;
    this.app.renderer.resize(width, height);
    this.scene?.resize?.(width, height);
    this.app.render();
  }
  async show(scene: Scene) {
    if (this.changing) throw new Error('A scene transition is already in progress.');
    this.changing = true;
    this.ui.inert = true;
    this.curtain.classList.add('covered');
    try {
      if (this.scene) await wait(life.timing.fade);
      if (this.initialized) this.app.stop();
      if (this.host) {
        this.observer?.unobserve(this.host);
        this.app.canvas.remove();
        this.host = undefined;
      }
      this.ui.replaceChildren();
      for (const sound of this.sounds) sound.unload();
      this.sounds.clear();
      await this.scene?.exit?.();

      this.scene = scene;
      this.experience.dataset.scene = scene.name;
      await scene.enter(this);
      this.resize();
      if (this.host && scene.frame) this.app.start();
      this.curtain.classList.remove('covered');
      await wait(life.timing.fade);
      this.ui.inert = false;
      scene.activate?.();
    } finally {
      this.changing = false;
    }
  }

  mute(muted: boolean) {
    this.muted = muted;
    Howler.mute(muted);
  }

  play(file: string) {
    const sound = new Howl({ src: [asset('sfx', file)], volume: life.momentVolume });
    this.sounds.add(sound);
    sound.once('end', () => {
      sound.unload();
      this.sounds.delete(sound);
    });
    sound.play();
  }
}

export class FirstRainScene implements Scene {
  readonly name = 'first-rain';
  private artwork = new Artwork();
  private audio = new Soundscape();
  private rain?: RainScene;
  private manager?: SceneManager;
  private elapsed = 0;
  private running = false;
  private resumed = false;

  constructor(private readonly complete: () => void) {}

  async enter(manager: SceneManager) {
    this.manager = manager;
    await manager.mountPixi(manager.view);
    await Promise.all([this.artwork.load(), this.audio.ready]);
    const preferences = document.documentElement.classList;
    const reduceMotion = preferences.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.rain = new RainScene(this.artwork, reduceMotion, preferences.contains('reduce-flashing'));
    manager.app.stage.addChild(this.rain.root);
    manager.view.addEventListener('pointerdown', this.tap);
    document.addEventListener('visibilitychange', this.resetFrame);
  }

  activate() {
    this.running = true;
    this.audio.start();
  }

  resize(width: number, height: number) {
    this.rain?.resize(width, height);
    if (!this.running) this.rain?.draw(0, 0, true, 1);
  }

  frame(seconds: number) {
    if (!this.running || document.hidden) return;
    if (this.resumed) {
      this.resumed = false;
      return;
    }
    this.elapsed = Math.min(config.timing.end, this.elapsed + seconds);
    this.rain?.draw(this.elapsed, this.elapsed, false, 1);
    this.audio.update(this.elapsed);
    if (this.elapsed >= config.timing.end) {
      this.running = false;
      this.complete();
    }
  }

  exit() {
    this.manager?.view.removeEventListener('pointerdown', this.tap);
    document.removeEventListener('visibilitychange', this.resetFrame);
    this.audio.destroy();
    if (this.rain) this.rain.destroy();
    else this.artwork.release();
    Howler.volume(1);
  }

  private resetFrame = () => { this.resumed = true; };

  private tap = (event: PointerEvent) => {
    if (!this.running || this.elapsed < config.timing.stepOutside || this.elapsed >= config.timing.return
      || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const bounds = this.manager!.view.getBoundingClientRect();
    this.rain?.tap(event.clientX - bounds.left, event.clientY - bounds.top, this.elapsed);
    this.audio.tap();
  };
}

