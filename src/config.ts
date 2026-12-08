export const config = {
  timing: {
    door: 6, stepOutside: 12, dream: 22, return: 34, end: 40,
    open: [6.35, 8.35], turn: [6, 8.85], walk: [8.25, 12],
    threshold: [9.7, 11.95], tilt: [12, 17.25], hand: [13, 16.2],
    ascent: [22, 30.6], descent: [34, 38.2], fade: [38.5, 40],
    glassDrops: [0.38, 2.1, 3.22, 4.14, 4.85],
    reveal: [0, 0.3], roomAttack: [0, 0.055], quiet: [0.055, 0.35],
    lightRain: [3, 10.7], heaviness: [21.8, 29.1],
    music: [24, 30.7], rainOut: [34, 37.5], parent: 34.15,
    releaseDream: 38.3,
  },
  stage: { width: 400, height: 850, safeWidth: 322.5, safeHeight: 699, resolution: 2, textureWidth: 1024 },
  room: {
    doorwayX: 374, portal: { left: -84, top: -188, width: 168, height: 346 },
    door: { width: 168, height: 346, closed: 1, open: 0.10 },
    returnDoor: {
      x: 44, y: 116, scale: 0.82, wallInset: 26, wallWidth: 360, eaveHeight: 23,
      wall: 0x9b8288, eave: 0x6c6478, edge: 0xc8a394, recess: 0x58465b,
    },
    windowDrop: { x: -1, y: -87 }, pulse: { period: 2.9, size: 34, minAlpha: 0.06, maxAlpha: 0.57, minScale: 0.65, maxScale: 1.48 },
    glass: { fall: 0.31, trail: 2.15, distance: 58, spread: 84, rise: 62, dropWidth: 7.5 },
  },
  camera: {
    interiorZoom: 1.035, doorwayZoom: 3.14, gardenZoom: 1.12, tiltZoom: 0.09,
    thresholdParallax: 37, tiltOffset: 114, stepCount: 4, stepHeight: 5,
    sway: 7, swayRate: 0.32,
    parallax: { sky: 0.13, far: 0.49, near: 0.81, ground: 1 },
    lift: { far: 200, near: 363, ground: 520, sky: 85, mist: 51 },
    hand: { x: 53, y: 234, driftX: 20, driftY: 14, slide: 245, width: 222 },
    clouds: [
      { x: -99, y: -182, width: 210, speed: 2.1, lift: 80 },
      { x: 96, y: 4, width: 245, speed: -2.9, lift: 125 },
      { x: -90, y: 199, width: 288, speed: 3.6, lift: 173 },
    ],
  },
  effects: {
    background: 0x1b2935, deepTint: 0x849ca8, textureAlpha: 0.22,
    rainCount: 92, rainLightCount: 31, rainMinSpeed: 255, rainSpeedRange: 365,
    rainMinSize: 3, rainSizeRange: 3.6, rainSlant: 0.17, rainOpacity: 0.52,
    rainEntrance: 110, rainExit: 110, rainPulse: 0.17,
    ripples: 14, rippleDuration: 1.12, rippleWidth: 150, rippleStart: 0.11, rippleOpacity: 0.8,
    splashWidth: 64, splashDuration: 0.34,
    lens: { width: 38, opacity: 0.36, x: -96, y: -113, driftX: 24, driftY: 73 },
    puddle: { x: -51, y: 260, width: 250 },
    handPress: 0.29, handAttack: 0.06, closedOpacity: 0.78,
  },
  sound: {
    room: 0.55, light: 0.38, heavy: 0.48, music: 0.40, drop: 0.67, parent: 0.75, note: 0.48,
    voices: 9, attack: 40, release: 100,
  },
} as const;

export const clamp = (value: number) => Math.max(0, Math.min(1, value));
export const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;
export const ease = (value: number) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};
export const during = (time: number, [from, to]: readonly [number, number]) =>
  ease((time - from) / (to - from));
