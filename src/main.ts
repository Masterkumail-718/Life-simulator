import { Application } from 'pixi.js';
import { Artwork } from './assets';
import { Soundscape } from './audio';
import { config, during } from './config';
import { RainScene } from './scene';
import './style.css';

const view = document.querySelector<HTMLElement>('#scene')!;
const startButton = document.querySelector<HTMLButtonElement>('#start')!;
const replayButton = document.querySelector<HTMLButtonElement>('#replay')!;
const { timing, effects, stage } = config;
const app = new Application();
const audio = new Soundscape();
let scene: RainScene | undefined;
let state: 'loading' | 'waiting' | 'playing' | 'ended' = 'loading';
let elapsed = 0;
let previous = performance.now();
let replaying = false;

function resize() {
  const { clientWidth: width, clientHeight: height } = view;
  if (!width || !height) return;
  app.renderer.resize(width, height);
  scene?.resize(width, height);
}

async function prepareScene() {
  const artwork = new Artwork();
  await artwork.load();
  scene = new RainScene(artwork);
  app.stage.addChild(scene.root);
  resize();
}

function begin() {
  startButton.hidden = true;
  replayButton.hidden = true;
  state = 'playing';
  previous = performance.now();
  elapsed = 0;
  audio.start();
  app.start();
}

function finish() {
  try {
    localStorage.setItem('firstRain', 'true');
  } catch {
    // Playback and replay also work when storage is disabled.
  }
  audio.stop();
  app.renderer.render(app.stage);
  scene?.destroy();
  scene = undefined;
  state = 'ended';
  replayButton.hidden = false;
  app.stop();
}

async function replay() {
  audio.unlock();
  state = 'loading';
  replayButton.hidden = true;
  try {
    await prepareScene();
    replaying = true;
    begin();
  } catch (error) {
    console.error('First Rain could not reload its artwork.', error);
    state = 'ended';
    replayButton.hidden = false;
  }
}

function frame() {
  const now = performance.now();
  if (!document.hidden) elapsed += (now - previous) / 1000;
  previous = now;
  if (state !== 'waiting' && state !== 'playing') return;
  const waiting = state === 'waiting';
  const time = waiting ? 0 : Math.min(timing.end, elapsed);
  scene?.draw(time, elapsed, waiting, waiting || !replaying ? 1 : during(elapsed, timing.reveal));
  if (waiting) return;
  audio.update(time);
  if (time >= timing.end) finish();
}

document.addEventListener('visibilitychange', () => {
  previous = performance.now();
});
for (const gesture of ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu']) {
  document.addEventListener(gesture, (event) => event.preventDefault(), { passive: false });
}

startButton.addEventListener('click', () => {
  if (state !== 'waiting') return;
  audio.unlock();
  begin();
});
replayButton.addEventListener('click', () => {
  if (state === 'ended') void replay();
});
view.addEventListener('pointerdown', (event) => {
  const time = elapsed;
  if (state !== 'playing' || time < timing.stepOutside || time >= timing.return) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const bounds = view.getBoundingClientRect();
  scene?.tap(event.clientX - bounds.left, event.clientY - bounds.top, time);
  audio.tap();
});

async function init() {
  await app.init({
    preference: 'webgl',
    background: effects.background,
    autoDensity: true,
    autoStart: false,
    resolution: Math.min(window.devicePixelRatio || 1, stage.resolution),
    powerPreference: 'high-performance',
  });
  view.append(app.canvas);
  new ResizeObserver(resize).observe(view);
  await Promise.all([prepareScene(), audio.ready]);
  state = 'waiting';
  startButton.hidden = false;
  previous = performance.now();
  app.ticker.add(frame);
  app.start();
}

void init().catch((error) => console.error('First Rain could not start.', error));
