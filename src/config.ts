export const config = {
  timing: {
    door: 6, stepOutside: 12, dream: 22, return: 34, end: 40,
    open: [6.35, 8.35], turn: [6, 8.85], walk: [8.25, 12],
    threshold: [9.7, 11.95], tilt: [12, 17.25], hand: [13, 16.2],
    ascent: [22, 30.6], descent: [34, 38.2], fade: [38.5, 40],
    glassDrops: [0.38, 2.1, 3.22, 4.14, 4.85],
    reveal: [0, 0.3], roomAttack: [0, 0.055], roomRelease: 0.34,
    lightRain: [3, 10.7], heaviness: [21.8, 29.1],
    music: [24, 30.7], musicOut: [31, 34], rainOut: [34, 37.5], parent: 34.15,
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


export type Stats = {
  health: number; happiness: number; energy: number; curiosity: number; smarts: number; looks: number;
  fitness: number; charisma: number; stress: number; reputation: number; morals: number;
};
export type Mood = 'quiet' | 'favorite' | 'loud';
export type Personality = 'loving' | 'strict' | 'busy' | 'playful' | 'calm' | 'anxious';
type MindEffect = Mood | 'repeat' | 'routine' | 'interrupted';
type Tuning = { minAge: number; energyCost: number; changes: Partial<Stats>; chance?: number };
type SocialTuning = Tuning & { closeness: number };

export const life = {
  version: 13,
  storage: 'life.save',
  settingsStorage: 'life.settings',
  legacyMomentsPerYear: 8,
  legacyEndAge: 5,
  monthsPerYear: 12,
  finalAge: 18,
  points: 100,
  frameRate: 60,
  defaultSound: true,
  initial: {
    health: 0.85, happiness: 0.72, energy: 0.82, curiosity: 0.35,
    smarts: 0.4, looks: 0.5, fitness: 0.5, charisma: 0.42, stress: 0.15,
    reputation: 0.5, morals: 0.5,
  },
  monthlyEnergy: 0.44,
  restWarningMonths: 4,
  overtiredMonths: 6,
  overtiredEffect: { happiness: -0.045, energy: -0.11 },
  relationshipDecay: 0.018,
  neglectGrace: 2,
  lowCloseness: 0.25,
  lowClosenessEffect: -0.018,
  closeMood: 0.72,
  socialCooldown: 1,
  repeatThreshold: 2,
  repeatMinimum: 0.35,
  repeatLoss: 0.2,
  interestRepeatLoss: 0.075,
  eventCounts: [0.47, 0.91, 1],
  family: {
    singleParentChance: 0.18,
    slots: {
      mother: { age: [22, 39], chance: 1, closeness: 0.68 },
      father: { age: [23, 43], chance: 1, closeness: 0.68 },
      sibling: { age: [2, 9], chance: 0.36, closeness: 0.56 },
      grandparent: { age: [51, 73], chance: 0.47, closeness: 0.58 },
      baby: { age: [0, 0], chance: 0, closeness: 0.54 },
      friend: { age: [3, 5], chance: 0, closeness: 0.56 },
      classmate1: { age: [4, 4], chance: 0, closeness: 0.55 },
      classmate2: { age: [4, 4], chance: 0, closeness: 0.48 },
      classmate3: { age: [4, 4], chance: 0, closeness: 0.48 },
      classmate4: { age: [4, 4], chance: 0, closeness: 0.48 },
      teacher: { age: [24, 58], chance: 0, closeness: 0.55 },
    },
    personalities: { loving: 34, strict: 18, busy: 21, playful: 27, calm: 24, anxious: 13 } satisfies Record<Personality, number>,
  },
  timing: { fade: 230, birth: 6000, breath: 3800, month: 280, birthday: 800, landscape: 360 },
  buttonVolume: 0.32,
  momentVolume: 0.46,
  landscape: {
    width: 360, height: 165,
    seasons: [
      [0x53617c, 0xb5bfc2, 0x899898, 0x596e70],
      [0x708691, 0xded6a6, 0x94a377, 0x607a61],
      [0x738d96, 0xe8c58c, 0xa1a86b, 0x6e8558],
      [0x7e7987, 0xe2b08b, 0xb19268, 0x80684f],
    ],
    times: ['Dawn', 'Daylight', 'Dusk', 'Night'],
    light: [0.93, 1, 0.83, 0.62],
    drift: 0.4,
  },
  temperaments: {
    calm: { weight: 1, initial: { energy: 0.05, curiosity: -0.03 }, drift: { health: 0.007, happiness: 0.006 } },
    curious: { weight: 1, initial: { curiosity: 0.08, energy: -0.03 }, drift: { curiosity: 0.01, energy: -0.025 } },
    spirited: { weight: 1, initial: { happiness: 0.05 }, drift: { happiness: 0.013, energy: -0.035 } },
  },
  minds: {
    typical: { weight: 76 },
    adhd: { weight: 9, favorite: { curiosity: 0.045 }, repeat: { happiness: -0.023 } },
    autistic: { weight: 7, favorite: { curiosity: 0.04 }, loud: { energy: -0.026 } },
    ocd: { weight: 4, routine: { happiness: 0.032 }, interrupted: { happiness: -0.035 } },
    sensorySensitive: { weight: 4, quiet: { happiness: 0.033 }, loud: { energy: -0.025 } },
  } satisfies Record<string, { weight: number } & Partial<Record<MindEffect, Partial<Stats>>>>,
  activity: {
    hobby: { minAge: 6, energyCost: 0.17, changes: { curiosity: 0.074, happiness: 0.048 }, chance: 0.15 },
    nature: { minAge: 7, energyCost: 0.18, changes: { curiosity: 0.06, health: 0.043 }, chance: 0.18 },
    blocks: { minAge: 0, energyCost: 0.13, changes: { curiosity: 0.06, happiness: 0.032 }, chance: 0.16 },
    stuffed: { minAge: 0, energyCost: 0.08, changes: { happiness: 0.057 }, chance: 0.14 },
    car: { minAge: 0, energyCost: 0.13, changes: { curiosity: 0.048, happiness: 0.037 }, chance: 0.12 },
    rattle: { minAge: 0, energyCost: 0.11, changes: { curiosity: 0.044, happiness: 0.045 }, chance: 0.15 },
    book: { minAge: 0, energyCost: 0.1, changes: { curiosity: 0.064, happiness: 0.026 }, chance: 0.13 },
    peekaboo: { minAge: 0, energyCost: 0.13, changes: { happiness: 0.067, curiosity: 0.024 }, chance: 0.12 },
    crayons: { minAge: 2, energyCost: 0.15, changes: { curiosity: 0.07, happiness: 0.037 }, chance: 0.15 },
    window: { minAge: 0, energyCost: 0.08, changes: { curiosity: 0.05, happiness: 0.026 }, chance: 0.13 },
    crawl: { minAge: 1, energyCost: 0.19, changes: { curiosity: 0.075, health: 0.04 }, chance: 0.13 },
    garden: { minAge: 3, energyCost: 0.21, changes: { health: 0.04, curiosity: 0.068, happiness: 0.055 }, chance: 0.2 },
    walk: { minAge: 4, energyCost: 0.24, changes: { health: 0.054, curiosity: 0.068 }, chance: 0.2 },
    taste: { minAge: 1, energyCost: 0.11, changes: { health: 0.03, curiosity: 0.05 }, chance: 0.17 },
    nap: { minAge: 0, energyCost: 0, changes: { energy: 0.39, happiness: 0.037 } },
    quiet: { minAge: 2, energyCost: 0, changes: { energy: 0.27, happiness: 0.046 } },
    daydream: { minAge: 3, energyCost: 0, changes: { energy: 0.3, happiness: 0.041, curiosity: 0.025 } },
    words: { minAge: 1, energyCost: 0.16, changes: { curiosity: 0.082, happiness: 0.032 }, chance: 0.16 },
    songs: { minAge: 3, energyCost: 0.18, changes: { curiosity: 0.076, happiness: 0.053 }, chance: 0.15 },
  } satisfies Record<string, Tuning>,
  discovery: { happiness: 0.028, curiosity: 0.018 },
  social: {
    snack: { minAge: 4, energyCost: 0.05, closeness: 0.064, changes: { happiness: 0.026 } },
    invite: { minAge: 5, energyCost: 0.12, closeness: 0.076, changes: { happiness: 0.045 } },
    friendHomework: { minAge: 6, energyCost: 0.14, closeness: 0.066, changes: { curiosity: 0.045 } },
    makeUp: { minAge: 5, energyCost: 0.08, closeness: 0.081, changes: { happiness: 0.021 } },
    secret: { minAge: 5, energyCost: 0.07, closeness: 0.077, changes: { happiness: 0.029 } },
    teacherAsk: { minAge: 4, energyCost: 0.05, closeness: 0.054, changes: { curiosity: 0.027 } },
    cuddle: { minAge: 0, energyCost: 0.09, closeness: 0.1, changes: { happiness: 0.05 } },
    play: { minAge: 0, energyCost: 0.14, closeness: 0.083, changes: { happiness: 0.06, curiosity: 0.022 } },
    show: { minAge: 1, energyCost: 0.09, closeness: 0.07, changes: { curiosity: 0.033 } },
    ask: { minAge: 1, energyCost: 0.08, closeness: 0.035, changes: { happiness: 0.043 } },
    love: { minAge: 2, energyCost: 0.05, closeness: 0.11, changes: { happiness: 0.055 } },
    tantrum: { minAge: 1, energyCost: 0.13, closeness: -0.025, changes: { happiness: -0.028 } },
    share: { minAge: 2, energyCost: 0.075, closeness: 0.094, changes: { happiness: 0.036 } },
    nice: { minAge: 1, energyCost: 0.065, closeness: 0.067, changes: { happiness: 0.025 } },
  } satisfies Record<string, SocialTuning>,
  response: {
    loving: { closeness: 0.018, happiness: 0.013, tantrumCloseness: 0.055, tantrumHappiness: 0.065 },
    strict: { closeness: -0.009, happiness: -0.01, tantrumCloseness: -0.018, tantrumHappiness: -0.024 },
    busy: { closeness: -0.018, happiness: -0.006, tantrumCloseness: -0.008, tantrumHappiness: 0.006 },
    playful: { closeness: 0.014, happiness: 0.018, tantrumCloseness: 0.039, tantrumHappiness: 0.043 },
    calm: { closeness: 0.013, happiness: 0.014, tantrumCloseness: 0.036, tantrumHappiness: 0.043 },
    anxious: { closeness: 0.009, happiness: 0.007, tantrumCloseness: 0.027, tantrumHappiness: 0.031 },
  },
  events: {
    argument: { minAge: 3, weight: 2, changes: { happiness: 0.015 } },
    late: { minAge: 0, weight: 3, changes: { happiness: -0.016 } },
    surprise: { minAge: 2, weight: 3, changes: { happiness: 0.04 } },
    proud: { minAge: 4, weight: 4, changes: { happiness: 0.043 } },
    tired: { minAge: 0, weight: 2, changes: { happiness: -0.01 } },
    tradition: { minAge: 3, weight: 3, changes: { happiness: 0.031 } },
    project: { minAge: 6, weight: 6, changes: { curiosity: 0.035 } },
    projectTeam: { changes: { happiness: 0.03, curiosity: 0.027 }, closeness: 0.04 },
    projectSolo: { changes: { curiosity: 0.06, energy: -0.034 } },
    rain: { minAge: 1, weight: 6, changes: { happiness: 0.11 }, repeatChanges: { happiness: 0.014 } },
    toyTaken: { minAge: 1, weight: 5 },
    baby: { minAge: 2, weight: 1.5, changes: { happiness: 0.039 } },
    lostToy: { minAge: 1, weight: 5 },
    fever: { minAge: 0, weight: 2, changes: { health: -0.06, energy: -0.08 } },
    visitor: { minAge: 3, weight: 4, changes: { happiness: 0.035 } },
    birthday: { minAge: 1, weight: 6, changes: { happiness: 0.063 } },
    sunlight: { minAge: 0, weight: 6, changes: { happiness: 0.028 } },
    toyCry: { changes: { happiness: -0.025 }, closeness: 0.012 },
    toyGrab: { changes: { happiness: 0.021 }, closeness: -0.04 },
    toyLetGo: { changes: { happiness: 0.032, curiosity: 0.021 }, closeness: 0.052 },
    lostLook: { changes: { energy: -0.055, happiness: 0.04, curiosity: 0.02 } },
    lostAsk: { changes: { happiness: 0.028 }, closeness: 0.036 },
  },
  audio: {
    button: 'button_tap.wav', primaryButton: 'button_confirm.wav',
    heartbeat: 'heartbeat.wav', breath: 'first_breath.wav', birthday: 'birthday.wav', month: 'month.wav',
  },
} as const;


export const childhood = {
  manualMonths: [[4, 1], [6, 2], [10, 3]] as const,
  autoAge: 3, interval: 2500, speeds: [1, 2, 4], autoplay: false,
  bands: [0, 1, 2, 3, 5, 7],
  descriptionWindow: 12,
  weatherMonths: 1,
  header: { particles: 30, gradientSteps: 24, weatherCycle: 5, swingAge: 4, gardenAge: 5, bikeAge: 7,
    sky: [[0x6f8195,0xeabfa2],[0x6f9aab,0xe1d9a8],[0x554e70,0xe7aa86],[0x263653,0x626d80]] },
  milestones: {
    smile: [1, 3], roll: [4, 6], sit: [5, 9], tooth: [6, 11], crawl: [7, 12],
    steps: [11, 17], words: [11, 18], sentences: [18, 28], potty: [24, 35], pretend: [19, 32],
  },
  parentGroups: {
    infant: { minAge: 0, maxAge: 2, energyCost: 0, cooldown: 0, health: 0.035, happiness: 0.025, curiosity: 0.013, closeness: 0.061, readiness: 0.008 },
    play: { minAge: 3, maxAge: 10, energyCost: 0.12, cooldown: 1, health: 0.012, happiness: 0.05, curiosity: 0.021, closeness: 0.067, readiness: 0.019 },
    learn: { minAge: 3, maxAge: 10, energyCost: 0.11, cooldown: 1, health: 0.015, happiness: 0.028, curiosity: 0.049, closeness: 0.06, readiness: 0.04 },
    care: { minAge: 3, maxAge: 10, energyCost: 0.045, cooldown: 1, health: 0.035, happiness: 0.045, curiosity: 0.01, closeness: 0.076, readiness: 0.008 },
    outing: { minAge: 5, maxAge: 10, energyCost: 0.2, cooldown: 2, health: 0.026, happiness: 0.052, curiosity: 0.043, closeness: 0.074, readiness: 0.024 },
    older: { minAge: 6, maxAge: 10, energyCost: 0.15, cooldown: 1, health: 0.016, happiness: 0.037, curiosity: 0.052, closeness: 0.067, readiness: 0.039 },
  },
  parentOverrides: { rideBike: 7, homeworkHelp: 5, fix: 6, secretParent: 5, bake: 5 } as Partial<Record<string, number>>,
  parentUnavailable: 0.24,
  unavailableCooldown: 1,
  milestoneGrowth: { happiness: 0.027, health: 0.01, curiosity: 0.021 },
  milestoneBond: 0.027,
  parentBondYoung: 0.85, parentBondOlder: 0.42, friendBondOlder: 0.48,
  connectionBaseline: 0.58, youngHappiness: 0.083, youngHealth: 0.034, olderHappiness: 0.053, olderHealth: 0.018,
  autoThreshold: 0.48,
  illness: {
    base: 0.018, lowHealth: 0.1, highStress: 0.035, winter: 0.055, overtime: 0.045, early: 0.035, schoolStart: 0.072,
    startWindow: 5, moderate: 0.28, mildMonths: 1, moderateMonths: 2,
    energy: 0.16, happiness: 0.07, health: 0.05, surcharge: 0.035, blockCost: 0.16,
    careCost: 0.035, careClose: 0.034, careMonths: 1, busyCareMonths: 0.65, autoCareMonths: 0.4,
    recoveryHealth: 0.065, chickenpoxAge: 3,
    weights: { cold: 5, cough: 5, fever: 4, stomach: 3, ear: 2, throat: 3, flu: 3, chickenpox: 1 },
  },
  school: {
    firstAge: 4, kindergartenAge: 5, maxGrade: 12, homeschool: 0.15, classmatesMin: 2, classmatesMax: 4,
    initial: 0.11, readiness: 0.18, monthly: 0.013, curiosity: 0.014, energy: 0.009, health: 0.011,
    involvement: 0.027, teacher: 0.006, sickness: 0.008, learningSupport: 0.004, reportPride: 0.63,
    homeschoolQuality: { loving: 0.009, strict: 0.012, busy: -0.004, playful: 0.009, calm: 0.011, anxious: 0.006 },
    homeschoolAbsence: 0.007,
    promotionCarry: 0.56, homeworkCost: 0.14, homeworkGain: 0.036, homeworkLimit: 1,
    grades: [['A', 0.85], ['B', 0.7], ['C', 0.55], ['D', 0.4], ['E', 0]] as const,
    quiz: { count: 5, history: 30, limit: 3, cost: 0.19, base: 0.024, gain: 0.105, illness: 0.82,
      lowEnergy: 0.29, tired: 0.85, pride: 0.8, advanced: 0.8, easy: 0.55, difficulty: [0.9, 1, 1.14],
      reward: { curiosity: 0.024, happiness: 0.035 }, options: 4, minimumBank: 15 },
  },
} as const;

export const task04 = {
  baby: {
    bands: [0, 3, 6, 9, 12, 18, 24, 36],
    frequency: { Often: [2_000, 4_000], Normal: [4_000, 8_000], Rarely: [12_000, 20_000], Off: undefined },
    minimumActions: 12, defaultFrequency: 'Normal', responseMs: 5_000, manualMs: 5_000, minChoices: 2, maxChoices: 3,
    effect: {
      quiet: { happiness: 0.025, energy: 0.014, curiosity: 0.014 },
      move: { happiness: 0.03, energy: -0.035, health: 0.018 },
      sound: { happiness: 0.024, energy: -0.019, curiosity: 0.027 },
      social: { happiness: 0.035, curiosity: 0.016 },
    },
    preferences: {
      calm: { quiet: 2.1, move: 0.8, sound: 0.7, social: 1.3 },
      curious: { quiet: 1.5, move: 1.1, sound: 1.6, social: 1.1 },
      spirited: { quiet: 0.7, move: 2, sound: 1.6, social: 1.2 },
    },
    focusBonus: 0.013, sensoryCost: 0.012, closeness: 0.021, practiceChance: 0.21, practiceMonths: 1,
  },
  school: {
    minimumActionVariants: 4, minimum: 6, maximum: 14, retention: 0.54, transfer: 0.17, open: 0.5, never: 0.11,
    newCloseness: 0.25, teacherCloseness: 0.38, homeClassAge: 4, clubAge: 8,
    stage: { classmate: 1, friendly: 0.39, friend: 0.58, close: 0.78, student: 1, favourite: 0.57, trusted: 0.76 },
    chance: { open: 0.44, reserved: 0.12, shared: 0.12, happiness: 0.15, interaction: 0.033, maxInteractions: 7, goodwill: 0.22,
      temperament: { calm: 0.02, curious: 0.047, spirited: 0.064 } },
    personality: { kind: 0.12, shy: -0.11, loud: 0.035, funny: 0.081, bossy: -0.08, curious: 0.07, calm: 0.045, competitive: -0.05 },
    interaction: {
      small: { age: 4, cost: 0.07, cooldown: 1, closeness: 0.077, learning: 0.012, happiness: 0.028 },
      regular: { age: 5, cost: 0.12, cooldown: 1, closeness: 0.098, learning: 0.019, happiness: 0.035 },
      older: { age: 6, cost: 0.16, cooldown: 1, closeness: 0.105, learning: 0.028, happiness: 0.039 },
      teacher: { age: 4, cost: 0.085, cooldown: 1, closeness: 0.066, learning: 0.025, happiness: 0.022 },
      club: { age: 8, cost: 0.14, cooldown: 1, closeness: 0.06, learning: 0.028, happiness: 0.04 },
      mischief: { age: 5, cost: 0.065, cooldown: 1, closeness: -0.038, learning: -0.012, happiness: 0.01 },
    },
    reservedCap: 0.49, refusalBump: 0.012, goodwillGain: 0.14, goodwillDecay: 0.045,
    neglect: 0.013, groupSize: 3, maxAlumni: 7, newStudentChance: 0.18,
  },
  text: {
    recent: 260, used: 1536, feed: 300, eventGap: 18, recentEventWindow: 36, recentWeight: 0.48,
    quietMinimum: 40, eventMinimum: 60, variantMinimum: 5, similarity: 0.89,
    chainDelay: 1, chainWeight: 1, defaultWeight: 1.65, schoolWeight: 5.25,
    effects: {
      warm: { happiness: 0.032 }, curious: { curiosity: 0.031 }, active: { energy: -0.044, health: 0.026 },
      setback: { energy: -0.027, happiness: -0.021 }, school: { happiness: 0.021, curiosity: 0.024 },
    },
    schoolGain: 0.022, eventGoodwill: 0.12,
    favouriteMin: 1, favouriteMax: 2, debugLives: 10, maxRepeatPercent: 3,
  },
  saves: { limit: 10, index: 'life.slots.v3', prefix: 'life.lives.v3.', settings: 'life.global.v3', migratedId: 'life-1',
    relativeMinute: 60_000, relativeHour: 3_600_000, relativeDay: 86_400_000 },
} as const;

export const task05 = {
  maxAge: 110,
  dataAgeCap: 120,
  quizMaxGrade: 5,
  birthWeightMode: 'population' as 'population' | 'uniform',
  freeHeirs: 3,
  slots: { free: 3, paid: 10 },
  wealthBands: ['poor', 'lower_middle', 'middle', 'upper_middle', 'rich'] as const,
  wealthEffects: {
    poor: { health: -0.025, stress: 0.035, school: ['public'], tutor: 0.025, house: 0, parentHome: 0.34, opportunity: 0.9 },
    lower_middle: { health: -0.01, stress: 0.012, school: ['public', 'private'], tutor: 0.08, house: 1, parentHome: 0.3, opportunity: 0.97 },
    middle: { health: 0, stress: 0, school: ['public', 'private'], tutor: 0.14, house: 2, parentHome: 0.28, opportunity: 1 },
    upper_middle: { health: 0.008, stress: -0.012, school: ['public', 'private', 'elite'], tutor: 0.23, house: 3, parentHome: 0.25, opportunity: 1.04 },
    rich: { health: 0.014, stress: -0.02, school: ['public', 'private', 'elite'], tutor: 0.32, house: 4, parentHome: 0.22, opportunity: 1.08 },
  },
  planner: {
    unlockAge: 13,
    hoursPerDay: 24,
    hourStep: .25,
    dailyMinimumWithChild: 4,
    universityHours: 6,
    apPerDailyHour: 1.5,
    dailyMinimum: 3,
    sleepMinimum: 4,
    schoolHours: 6,
    partTimeJobHours: 5,
    fullTimeJobHours: 9,
    sleepNeed: { teen: [8, 10], adult: [7, 9], senior: [7, 8] },
    sleepDebtCap: 120,
    presets: {
      Balanced: { chores: 0, phone: 0, sleep: 9, daily: 3, study: 1, family: 1, social: 1, hobbies: 1, rest: 1.5, exercise: .5 },
      'Study hard': { chores: 0, phone: 0, sleep: 8, daily: 3, study: 3, family: 1, social: 1, hobbies: 1, rest: 1, exercise: 0 },
      Social: { chores: 0, phone: 0, sleep: 8, daily: 3, study: 1, family: 2, social: 3, hobbies: 1, rest: 0, exercise: 0 },
      Rest: { chores: 0, phone: 0, sleep: 9, daily: 3, study: 1, family: 1, social: 1, hobbies: 1, rest: 2, exercise: 0 },
    },
    rates: { sleepDebtPerHour: 1, sleepDebtRecoveryPerHour: 0.5, stressPerOverloadHour: 0.008, stressPerDebtHour: 0.00025,
      stressPerAdminHour: 0.012, studyGainPerHour: 0.003, studyDiminishing: 0.18, exerciseFitnessPerHour: 0.002,
      exerciseDiminishing: 0.1, exerciseHealthPerHour: 0.001, healthPerDebtHour: 0.00015, healthPerStress: 0.003,
      tiredExercisePerHour: 0.006, hobbyHappinessPerHour: 0.003, freeStressReliefPerHour: 0.003,
      maxFreeStressHours: 3, targetRestHours: 1.5, familyClosenessPerHour: 0.003, socialSkillPerHour: 0.3,
      friendClosenessPerHour: .003, awayFamilyWeight: .5, debtLearningPenalty: .5,
      energyPerMissingSleepHour: .012, energyPerDebtHour: .001, energyPerExtraSleepHour: .004,
      freeHappinessPerHour: .004, stressHappinessPenalty: .3, charismaPerSocialHour: .001,
      passiveEffectCap: .02, hobbyHappinessCap: .016, socialCharismaCap: .01,
      hobbySkillPerHour: 0.4, studySkillPerHour: 0.35, exerciseSkillPerHour: 0.45 },
    actionPointCost: 0.5,
  },
  statDrift: { monthly: 0.0025, geneticShare: .12, parentSpread: .3,
    ageCurves: { looks: { start: .28, decline: .38, floor: .58 }, fitness: { start: .18, decline: .72, floor: .35 } } },
  simulation: { saveSizeLimit: 180_000, defaultLives: 1000, repeatedFeedLimit: 3 },
  yearSummary: { statThreshold: .025, relationshipThreshold: .045, maxEvents: 5 },
  world: {
    changeBase: .12, volatilityWeight: .62, changeCap: .72, improveBelow: .42, worsenAbove: .72,
    inflationFloor: 0, inflationCap: 30, inflationCarry: .75, minimumDrift: .8, driftPerVolatility: 4,
    slowdownStress: .0008, recessionStress: .002,
  },
  accessibility: { textSizes: ['small', 'normal', 'large', 'extra-large'] as const },
  housingVariants: [
    { walls: 0x8d786f, roof: 0x605557, width: 45, extraRoom: false },
    { walls: 0xb18d76, roof: 0x765f58, width: 49, extraRoom: false },
    { walls: 0xc3a083, roof: 0x685d59, width: 53, extraRoom: false },
    { walls: 0xcbb291, roof: 0x77645a, width: 57, extraRoom: true },
    { walls: 0xd5c09e, roof: 0x615a5b, width: 61, extraRoom: true },
  ],
  lifeStages: [
    { id: 'baby', start: 0, end: 2, autoPlay: true }, { id: 'child', start: 3, end: 12, autoPlay: false },
    { id: 'teen', start: 13, end: 17, autoPlay: false }, { id: 'young_adult', start: 18, end: 29, autoPlay: false },
    { id: 'adult', start: 30, end: 49, autoPlay: false }, { id: 'middle_age', start: 50, end: 64, autoPlay: false },
    { id: 'senior', start: 65, end: 79, autoPlay: false }, { id: 'elder', start: 80, end: 120, autoPlay: false },
  ],
} as const;

export const teens = {
  clubs:{hours:.75,skill:.9,growth:.005,friend:.08,base:.28,weight:.72,season:.35,award:.04},
  social:{phoneSleep:.45,phoneGrade:2,phoneCharm:.0015,change:.035,cost:.018,base:.12,weight:.42,looks:.18,reputation:.22,
    talk:.12,steady:2,interval:2,rare:.06,diagnosis:.16,jobHours:1.5,wage:25,pocket:5,windfall:60,
    driving:18,early:16,mid:17, initial:.4},
  sample:{lives:50,profiles:5,low:0.2,high:.94,baseline:.55,absences:2},
  start: task05.planner.unlockAge, senior: 16, ageGap: 2, final: life.finalAge,
  grade: {difficulties:[3,3,5,4,3,2,1,4], initial:60, base:47, difficulty:4, smarts:24, curiosity:10, study:6, maxStudy:4,
    stress:14, debt:14, teacher:8, luck:12, focus:9, other:-2, maxFocus:2, homework:6,
    homeworkHours:.75, homeworkCost:.065, profile:2, support:3, inertia:.6,
    attendanceWarning:85, skip:9, recover:2, absence:.6, bond:.45, talk:.09, talkCost:.04,
    thresholds:[50,60,70,80,90], bands:9, gpa:4, reportGood:75, reportFair:55 },
  exam:{history:24, grades:.76, smarts:15, study:4, stress:12, debt:10, luck:20,
    pass:45, tiers:[52,65,76,86], retake:8},
  quiz:{size:5, rounds:2, boost:2, minimum:80, bands:3, options:4},
} as const;


export const uni = {
 count:40, perField:5, minYears:3, maxYears:5, maxApplications:3, maxTier:5,
 difficulty:['45555','53443','23443','32543','54544','53343','54454','33433'],
 minimum:['33344','52432','12232','21422','43443','42232','43342','11221'],
 weights:[.12,.18,.22,.28,.33], term:6, courses:5, focus:2, starting:60, summer:10,
 admission:{base:.32,tier:.15,smarts:.2,skill:.15,private:.04,wait:.15,award:.19,
  examBase:.33,examLuck:.32,retake:.1,visa:.88,aid:.72,waitChance:.48},
 costs:{family:[0,.12,.34,.65,1],travel:[25,50,95,150,240],tuition:420,living:280,private:1.65,
  region:[1,.7,.48,.3],abroad:1.6,grant:.4,interest:.004,pay:230,jobHours:2,
  rent:[.35,1,.8,1.5],relief:.5,gapSkill:1,gapMood:.02,warning:4},
 study:{study:5,base:45,difficulty:4,smarts:24,skill:.14,stress:14,debt:15,attendance:14,bond:9,
  luck:16,focus:8,penalty:2,advice:.14,absence:.23,cram:9,help:4,skip:-22,probation:50,
  classes:[50,60,70,85],gpa:4,skillGain:.8,drift:.009,contact:.12,bondStart:.4,
  internship:.12,gradeOdds:.55,skillOdds:.3,experience:7,jobSkill:.35,season:.4,
  social:.04,strain:.07,cheating:.45,caught:-18,cheat:8,friendAge:5,societies:10},
 higher:{master:[1,2],phd:[3,4,5],medicine:[3],law:[2],education:[1]},
 load:{bachelor:1,master:1.12,phd:1.28,medicine:1.25,law:1.15,education:1.08},
 sample:{lives:50,start:17,dropInterval:5,seed:42,width:390,height:844,timeout:240000,poll:100}
} as const;

export const work={
 count:120,fields:12,perField:10,minRanks:5,maxRanks:8,rankGrowth:.19,payStep:.045,
 pay:[1.22,1.35,1.12,.82,.95,.86,.62,.9,.74,.79,.7,.96],
 hours:[40,45,40,35,40,40,35,45,35,30,35,40],days:5,age:18,senior:21,
 risk:[[1,.1,.8],[.45,.6,1],[1,.1,.85],[1.3,.2,.8],[.35,.2,.6],[1,1,.6],[1.15,.7,.55],[.6,1,.85],[1.4,.8,1],[1.25,.2,.65],[.55,.25,.5],[0,.95,1]],
 finance:{living:370,repay:.1,gig:.13,gigChance:.28,gigSkill:35},
 market:{hash:31,factor:1664525,offset:1013904223,min:5,max:8,skill:5,talent:16,base:.25,ability:.25,gpa:.12,match:.13,refs:.04,contacts:.12,charm:.25,answers:[.12,.04,-.06],recruit:.045,record:.23},
 performance:{projectTraining:2,base:.3,skill:.23,energy:.27,stress:.22,sleep:.18,inertia:.65,training:.65,hard:.18,project:.12,slack:-.25,stressCost:.045,energyCost:.12,
 promotion:.08,quality:.3,ability:.16,boss:.12,team:.08,tenure:.002,rankPenalty:.045,minMonths:12,review:6,raise:.06,bonusCap:.45,
 layoffs:{boom:.0015,normal:.006,slowdown:.012,recession:.025}},
 team:{rivalDelay:2,min:4,max:6,bond:.42,network:.1,rival:.22,friend:.7,spread:35,conflict:.14},
 event:{interval:4,injury:.007,burnout:.025,stress:.65,impact:.05,transfer:.12,senior:23,min:60},
 crime:{base:.015,heat:.045,weight:.22,severity:.006,sentences:[3,6,9,12,15,18,24,30,36,48],loss:.08,decay:.5,prisonEvery:6},
 fame:{base:.28,growth:.08,loss:.12,pay:.016,viral:15,scandal:12},
 sim:{end:40,workYears:5,seed:82}
} as const;

export const finance={
 unlock:16,adult:18,host:'GB',alternative:'CA',city:[.19,.29,.43],food:.115,utilities:.045,transport:.055,health:{free:0,mixed:.024,expensive:.066},
 overrides:{US:1.12,PK:.92,JP:1.06,GB:1.14,CH:1.23} as Record<string,number>,
 indexFloor:.7,indexScale:.25,phase:{boom:.6,normal:0,slowdown:-.2,recession:-.45},carry:.88,savingRate:.009,interestShare:.45,priceCap:.08,wageShare:.85,
 credit:[0,2,4,6],scoreMax:8,clean:6,fee:.025,refuse:3,seize:4,baseOdds:.98,penalty:.108,
 rates:{student:.048,bank:.09,card:.22,mortgage:.055,investment:.065},terms:{student:120,bank:48,card:24,mortgage:240,investment:240},
 limit:{bank:6,card:1},reserve:.1,transfer:.2,round:100,annualLog:12,
 house:{multiple:160,deposit:.2,fees:.035,sale:.04,growth:.018,dip:.008,drop:.035,vacancy:.08,repair:.04,repairShare:.5,room:[0,1,2,4]},
 car:{prices:[0,.18,3,9,25],running:[0,.005,.065,.09,.21],loss:[0,.012,.009,.015,.022],breakdown:.012,accident:.003,cost:.22,use:.028},
 style:{price:[.015,.07,.2,.55],mood:[-.002,.001,.004,.008],effect:.003,luxury:.65,hobby:.08,charity:.12,skill:3,spike:.08,fade:.02,
 trips:[.08,.2,.45,.8,1.3,2],travelChance:.6},
 events:{interval:5,loss:.78,stake:.17,habit:2,stress:.055,strain:.08,impact:.15,bonus:.35,health:6,cut:.07,spike:.12},
 sim:{end:45,tiers:[3,6],rich:240,vehicle:2,loan:5,poor:3,months:4}
} as const;

export const assets={
 eventAge:18,older:21,limit:40,discount:.75,scar:3,habitLoss:.09,recovery:2,bonusMonths:3,neutral:1,
 annual:12,commute:['US','CA','AU','SA','ZA'],drivers:['driver_for_apps','taxi_driver','sales_rep','handyman'],
 minPrice:.5,saleReturn:.92,low:1,high:3,roomOffset:1,carLoan:36,carDeposit:.1,
 sim:{seed:27,wait:200,richShare:.75,years:3}
} as const;

export const relations={
 age:16,adult:18,start:13,discoverEnd:22,discovery:.025,notice:.1,orientations:[.76,.86,.98,1],
 windows:{conservative:4,moderate:7,open:10},routes:{school:.7,campus:.73,work:.68,friends:.74,app:.86,family:.63,chance:.54},
 culture:.17,charm:.14,appCost:.012,gift:.023,interval:4,history:20,parents:2,sibling:.42,trait:.22,value:.26,
 income:.52,incomeRange:.85,bond:.42,trust:.52,neglect:.012,grace:2,exit:.16,endChance:.32,
 effects:{time:[.1,.035],talk:[.065,.07],gift:[.085,.015],help:[.06,.085],argue:[-.12,-.1],sorry:[.04,.085],family:[.075,.05],
 date:[.11,.04],together:[.075,.065],plan:[.05,.085]},compat:.013,interest:.33,commit:.49,proposal:.56,partnerProposal:.22,
 marriage:{sizes:[.32,1.2,3],family:[.1,.25,.42,.62,.85],split:.5,separate:.12,cost:.26,counsel:.05,session:1,
  fair:1,weight:.008,raise:1.1,ill:.12,shock:.13,hurt:.22,cure:.13,year:12,check:6,incident:.24,lowest:.08},
 friends:{cap:10,decay:.006,close:.68,gain:.14,loan:.18,rival:.2,old:.86,loyal:.001,join:.12,initial:.52},
 sim:{end:50,measure:40,single:5,divorce:4,seed:27,minimum:50,months:12}
} as const;

export const legacy={
 adult:18,child:3,teen:13,school:6,fertility:[[24,.24],[30,.21],[35,.16],[40,.08],[45,.025],[49,.005]],
 months:9,unplanned:.003,twins:.018,loss:.006,complication:.008,adoption:[6,9,12,15],adoptionFee:1.1,
 inherit:.32,mindWeight:2.4,bond:.72,decay:.004,grace:2,initial:.55,ability:.3,skill:.7,
 leave:{early:19,mixed:22,late:25},college:.12,wealth:.07,learning:.38,connection:.16,studyYears:4,
 job:.6,match:.22,baby:.15,house:.18,fallout:.12,reconcile:.2,estranged:.24,scare:.08,
 prices:{baby:.13,child:.11,teen:.15,adult:.06},privateFee:.08,club:.018,phone:.012,phones:[10,13,16,18],wealthFees:[.55,.7,.85,1,1.2],
 effects:{time:[.09,.03,0,.01],teach:[.04,0,.045,.01],discipline:[-.025,-.02,0,.07],play:[.08,.07,.01,0],comfort:[.075,.06,0,.01],gift:[.04,.06,0,0],doctor:[.03,.025,0,0]},
 doctor:.18,gift:.024,transfer:.08,strict:.012,interval:8,step:12,length:36,firstWord:12,firstStep:15,
 sampleTax:.08,precision:100,grief:2,tiers:5,seedMax:2147483647,guardianAge:40,funeral:.4,tax:0,spouse:.5,guardian:.07,limit:3,history:72,initialGeneration:1,
} as const;

export const healthRules={
 specialist:{wageShare:.5,healthGain:.15,months:12,impact:.1},
 adult:18,teen:13,limit:5,ageWeights:[[1.2,1,.8,.72,.65,.8,1,1.1],[.2,.6,1,1,.9,.8,1,1.2],[.04,.07,.12,.25,.55,1.5,2.4,3.1],[0,.15,.8,1,1,.85,.75,.6]],
 severity:['1212232322','2312323322','2323443432','4345343453','2333433323'],duration:[1,2,3,5,7],
 effect:[.003,.009,.005,.002,.001],cost:.002,care:{free:0,mixed:.5,expensive:1},chance:.014,country:.38,
 maxActive:4,job:.8,stress:.3,habit:.45,sleep:.4,low:.7,complicate:.016,manageable:.055,relief:.35,treatment:.66,plan:.55,
 actions:{rest:0,doctor:.025,treatment:.038,plan:.009,ignore:0,counsel:.03,assess:.02},
 energy:.13,calm:.08,diagnosis:.004,profile:.012,support:.018,drain:.024,lonely:.026,burn:.035,high:.69,close:.58,links:3,
 diet:[.8,1,1.35],dietEffect:.004,exercise:[0,.25,.75,1.5],gain:.002,levels:3,
 habits:{growth:.09,quit:.18,relapse:.16,damage:.007,cost:.034,strain:.01,gambling:.18,threshold:.45},
 aging:[[30,.0002],[45,.0005],[60,.001],[75,.002],[90,.004]],soften:.52,ageRates:[1,1.15,.9,.55],layers:[45,60,55,80],step:12,
} as const;

export const later={
 cap:110,start:60,old:96,mid:35,senior:60,retire:50,forced:.12,years:35,
 mortality:[[60,.00055],[65,.001],[70,.0016],[75,.0026],[80,.0048],[85,.009],[90,.016],[95,.03],[100,.055],[105,.105]],
 reference:78,scale:17,protection:.25,serious:4,severe:.00023,sudden:.000022,work:.45,risk:.5,rare:12,
 ages:[0,6,13,18,35,50,60,75],weights:[1,.7,.4,.8,1,.7,.7,1.3],jobWeights:[1,1,1,1,1,1.5,1.3,1],countries:[1,1.15,1,1,1.25,1,1,1],
 family:{ill:.003,ageRisk:.016,healing:.23,decline:.08,surprise:.002,share:.5,care:.38,home:1.5,paid:.19,residential:.34,bond:.015,strain:.012,guilt:.015,grief:6,loss:.03,funeral:[.07,.21,.55],estate:18},
 pension:{none:0,low:.22,medium:.4,high:.6,min:.12,part:.23,hours:2,comfort:.008,safe:6,free:1},
 final:{trip:.45,friend:.2,months:3},eventEvery:5,retirementEvery:3,impact:.025
} as const;

export const venture={
 age:18,limit:3,tiers:[.8,1,1.35],wait:.65,start:[2,1,2.8,5],fixed:[.44,.25,.38,.72],demand:[2.3,1.7,2.4,3.2],margin:[.63,.85,.79,.66],slots:[4,3,5,7],risk:[.25,.2,.28,.3],supply:[.28,.08,.12,.3],step:.09,
 reserve:.35,stake:.35,seed:.65,price:[.8,1,1.25],normal:1,elasticity:1.2,worker:.32,wages:[.85,1,1.35],manager:.72,premium:1.6,training:.12,loyalty:.65,quality:.52,staff:.52,skill:.18,base:.55,drift:.05,
 marketing:.14,boost:.3,expansion:2,capacity:3,system:.6,levels:3,hours:3,floor:.5,relief:1.4,auto:.45,units:.15,utilities:.2,low:.32,critical:.12,
 multiple:10,smooth:.25,pressure:.2,damage:.08,loss:.35,good:.4,penalty:.06,credit:2,history:12,offer:1.25,turnover:.22,name:36,split:4,
 cycle:{boom:1.18,normal:1,slowdown:.92,recession:.8}
};

export const exchange={
 companies:30,sectors:8,history:60,feed:32,window:12,age:18,price:12,increment:3,size:[1,2,3],volatility:[.09,.07,.055],yield:[.012,.024,.036],
 performance:.004,pipeline:.15,risk:.035,lead:.45,random:.5,event:.085,rumour:.09,sectorMove:.023,margin:.006,drift:.002,
 cycle:{boom:.018,normal:.002,slowdown:-.005,recession:-.018},shock:{boom:.08,normal:0,slowdown:-.035,recession:-.17},
 min:.05,ceiling:1000000,safe:[.001,.0018,.0024],fund:50,fee:.003,tax:{low:0,medium:.1,high:.18},defaultTax:0,
 impact:[.1,-.2,.13,.06,.11,-.12,-.09,.05,.07,-.08,.04,-.045,.08,-.06,.1,-.07,.14,-.1,.07,-.06,.05,-.13],
 cut:.5,step:.04,decay:.85,chart:[300,90],trades:5,loss:.15,stress:.04,sleep:.5,strain:.025,double:2,lots:[1,5,10,50],events:3
};

export const finale={
 chance:.023,duration:[9,6,10,3,12,5],jobs:[-.15,-.09,-.1,-.04,.16,-.05],prices:[.002,.005,.007,.003,.001,.009],moves:[-.025,-.012,-.018,-.009,.022,-.014],risk:[.1,.8,.3,.6,0,.1],weight:.45,eras:[0,20,40,60],drift:.0001,window:12,
 fame:.18,deal:.45,hit:12,burn:.08,followers:110,record:.12,travel:.25,tempt:.16,
 pet:[.19,.27,.36,.43,.55],ages:[14,17,10,5,9],ill:.01,lost:.002,damage:.16,vet:.06,bond:.08,joy:.025,
 gain:6,milestone:36,job:.05,gig:.12,friend:.16,adopt:13,practice:6
};

export const interfaceConfig={eventArtPerCategory:2,tabFade:150,rowSlide:200,eventRise:250};

export const leisure={
 limits:{hobby:120,nature:120,blocks:5,stuffed:5,car:6,rattle:3,book:6,peekaboo:3,crayons:8,window:5,crawl:3,garden:12,walk:12,taste:12,nap:120,quiet:120,daydream:120,words:5,songs:6},
 ages:{baby:[0,3],toddler:[3,5],child:[6,12],little:[1,12],young:[13,29],date:[16,29],adult:[30,59],grown:[18,59],all:[0,120],shared:[6,120],out:[13,120]},
 relaxed:.25,duration:2000,practice:2,threshold:10,bonus:1,bond:3,energy:-4,gain:4,rest:5,price:.003,wealth:[.6,.8,1,1.2,1.5],reward:.002,companions:8,
} as const;

export const growthRules={
 idea:1,startup:2,small:3,established:4,multi:5,regional:6,national:7,international:8,listed:9,dynasty:10,
 losses:4,customerScale:100,stageWeight:6,siteWeight:2,staffWeight:.5,systemRelief:2,overhead:.001,risk:.003,
 // Sites, profit streak, monthly customers, systems, team quality, brand, cash in local wage units
 thresholds:[
 [0,0,0,0,0,0,0],[1,0,0,0,0,0,0],[1,2,30,0,.2,.35,.15],[1,4,65,1,.35,.45,.3],
 [2,5,120,1,.4,.5,.5],[6,6,360,2,.45,.55,1],[21,7,1200,2,.5,.6,2],
 [22,8,1600,3,.55,.65,3],[24,10,2000,3,.6,.7,4],[25,12,2400,3,.65,.75,5]
 ] as const
} as const;

export const expansionRules={
 months:[3,4,3,4,6,5,6,4],prices:[2,1.5,.8,1.4,4,4,3,1],sites:[1,0,0,1,1,2,3,1],
 stages:[4,3,3,4,7,5,5,5],budgets:[.8,1,1.4],risk:.15,penalty:.08,dilution:.06,recovery:.012,freight:.008,
 output:.08,pressure:.035,attention:.12,foreign:.02,scale:5,maxSites:60,history:12
} as const;

export const operations={
 supplier:[[.86,.86,.84,5],[1,.96,.95,3],[1.12,.99,1,1]],bulk:.95,wear:.018,damage:.2,repair:.12,
 shift:[.85,1,1.18],campaign:[1,1.14,1.24],season:.07,limit:4,unit:.01,base:.9,stockLoss:.05,shrink:.02,
 insurance:.024,permit:.08,shutdown:.18,premises:12,renovate:.7,capacity:.18,upgrade:.4,
 complaint:.08,refund:.06,training:.09,spoil:.02,hire:.1,delegation:.5
} as const;

export const financeFirmRules={corporate:.15,sales:.012,payroll:.02,stage:.003,royalty:.09,brand:.1,resale:.5,dividend:.1,buyback:.1,crisis:.1,insured:.25,shock:.04,ownerLimit:.49,publicShare:.2} as const;

export const familyFirmRules={training:.2,age:16,smooth:.6,rocky:.25,loss:.25,points:100,ceo:.8,fee:.2} as const;

export const storyRules={chance:.18,window:6,task:.08,reward:.025,delay:.03,response:[.14,.05,0],time:[0,1,2],eventCount:16,path:.04} as const;

export const enterpriseTest={count:100,years:40,capital:1600,small:6,practice:.85,siteGoal:25,heirAge:22,repeatWindow:6,staffRatio:.32,steps:2,high:2,progressAge:30,low:1,market:1,threshold:.65} as const;

export const siteRules={wear:.025,attention:.04,manager:.06,remedy:.15,visit:.04,brand:.025,crisis:.015,freight:.012,cost:.05,storm:.08,roles:5,choices:3} as const;

export const careerTest={seed:7023,age:28,start:18,years:25,repeatLimit:.03,coverage:.8,limit:600,reserve:5000,action:8,width:390,height:844} as const;
export const qualificationRules={minimum:16,fit:.6,health:.55,portfolio:4,audience:100,advanced:25,experience:2,senior:5,flight:250,rank:2,rankMonths:12,near:4,practice:2,following:30,studyHours:1,fullHours:3,term:6,entry:.55,ability:.3,training:.15,tuition:.12,exam:.2,short:.06,special:.18,apprentice:.25,renew:3,licence:5,year:12,program:2,apprenticeship:4,shortMonths:3,examMonths:1,specialYears:3,flightMonth:12,graduate:2,doctorate:4,undergraduate:4,professional:3} as const;

export const professionRules={
 base:.54,aptitude:.22,skill:.24,growth:4,monthly:.6,performance:.04,loss:.03,bond:.03,delta:.025,fee:.025,ap:.5,interval:4,window:4,switchMonths:6,
 software:{rank:[0,0,1,1,2,2,3,4],skill:[0,1,2,3,0,1,2,3],need:[0,0,3,4,8,9,12,14],risk:[.02,.03,.04,.06,.08,.05,.09,.08],hours:40,
 multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25],events:[0,0,0,1,1,1,2,2,2,3,3,4],paths:[1,1.07,1.12],injury:.001,stress:.03,burnout:.018,layoff:.011,legal:.002}
} as const;

export const jobRules={
 crime_boss:{hours:49,injury:0.019,stress:0.086,burnout:0.043,layoff:0.036,legal:0.079,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 enforcer:{hours:31,injury:0.025,stress:0.078,burnout:0.039,layoff:0.033,legal:0.067,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 hacker_for_hire:{hours:33,injury:0.001,stress:0.065,burnout:0.036,layoff:0.032,legal:0.061,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 fraudster:{hours:34,injury:0.002,stress:0.067,burnout:0.031,layoff:0.03,legal:0.058,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 burglar:{hours:26,injury:0.017,stress:0.071,burnout:0.027,layoff:0.028,legal:0.052,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 gang_member:{hours:30,injury:0.022,stress:0.073,burnout:0.032,layoff:0.031,legal:0.048,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 smuggler:{hours:32,injury:0.018,stress:0.068,burnout:0.026,layoff:0.027,legal:0.044,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 scammer:{hours:27,injury:0.002,stress:0.061,burnout:0.023,layoff:0.029,legal:0.039,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 shoplifter_ring_runner:{hours:24,injury:0.008,stress:0.059,burnout:0.021,layoff:0.026,legal:0.033,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 petty_thief:{hours:19,injury:0.006,stress:0.055,burnout:0.018,layoff:0.024,legal:0.027,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 chaplain:{hours:38,injury:0.002,stress:0.047,burnout:0.033,layoff:0.003,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 place_of_worship_caretaker:{hours:36,injury:0.006,stress:0.026,burnout:0.012,layoff:0.004,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 fundraiser:{hours:39,injury:0.001,stress:0.045,burnout:0.021,layoff:0.008,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 aid_worker:{hours:44,injury:0.012,stress:0.062,burnout:0.038,layoff:0.008,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 youth_worker:{hours:37,injury:0.006,stress:0.051,burnout:0.029,layoff:0.004,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 counsellor:{hours:34,injury:0.0003,stress:0.043,burnout:0.032,layoff:0.004,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 community_organiser:{hours:40,injury:0.003,stress:0.047,burnout:0.026,layoff:0.006,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 volunteer_coordinator:{hours:37,injury:0.001,stress:0.038,burnout:0.019,layoff:0.006,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 charity_worker:{hours:37,injury:0.003,stress:0.043,burnout:0.026,layoff:0.006,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 faith_leader:{hours:40,injury:0.001,stress:0.04,burnout:0.023,layoff:0.003,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 founder:{hours:49,injury:0.001,stress:0.069,burnout:0.038,layoff:0.022,legal:0.009,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 photographer_for_hire:{hours:37,injury:0.003,stress:0.041,burnout:0.019,layoff:0.015,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 driver_for_apps:{hours:39,injury:0.008,stress:0.044,burnout:0.021,layoff:0.013,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 solo_app_developer:{hours:41,injury:0.001,stress:0.047,burnout:0.029,layoff:0.016,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 event_planner:{hours:43,injury:0.005,stress:0.055,burnout:0.026,layoff:0.012,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 translator:{hours:36,injury:0.0004,stress:0.037,burnout:0.018,layoff:0.009,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 handyman:{hours:39,injury:0.012,stress:0.034,burnout:0.014,layoff:0.009,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 tutor:{hours:28,injury:0.0004,stress:0.027,burnout:0.013,layoff:0.01,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 content_creator:{hours:37,injury:0.001,stress:0.045,burnout:0.026,layoff:0.016,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 freelancer:{hours:35,injury:0.0003,stress:0.046,burnout:0.025,layoff:0.019,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 presenter:{hours:39,injury:0.001,stress:0.046,burnout:0.022,layoff:0.012,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 model:{hours:34,injury:0.005,stress:0.042,burnout:0.022,layoff:0.019,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 dj:{hours:33,injury:0.005,stress:0.048,burnout:0.026,layoff:0.016,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 influencer:{hours:35,injury:0.001,stress:0.051,burnout:0.032,layoff:0.019,legal:0.009,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 streamer:{hours:38,injury:0.002,stress:0.057,burnout:0.037,layoff:0.016,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 comedian:{hours:32,injury:0.001,stress:0.047,burnout:0.027,layoff:0.019,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 actor:{hours:39,injury:0.005,stress:0.048,burnout:0.024,layoff:0.022,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 coach:{hours:40,injury:0.007,stress:0.049,burnout:0.025,layoff:0.015,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 athlete:{hours:30,injury:0.025,stress:0.048,burnout:0.023,layoff:0.014,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 footballer:{hours:32,injury:0.028,stress:0.047,burnout:0.02,layoff:0.018,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 ship_crew:{hours:46,injury:0.016,stress:0.051,burnout:0.027,layoff:0.005,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 firefighter:{hours:42,injury:0.023,stress:0.069,burnout:0.035,layoff:0.002,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 police_officer:{hours:42,injury:0.014,stress:0.068,burnout:0.035,layoff:0.003,legal:0.01,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 soldier:{hours:45,injury:0.017,stress:0.063,burnout:0.031,layoff:0.003,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 train_driver:{hours:37,injury:0.005,stress:0.048,burnout:0.021,layoff:0.003,legal:0.008,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 flight_attendant:{hours:36,injury:0.007,stress:0.049,burnout:0.025,layoff:0.01,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 pilot:{hours:38,injury:0.003,stress:0.055,burnout:0.027,layoff:0.01,legal:0.008,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 truck_driver:{hours:44,injury:0.012,stress:0.046,burnout:0.024,layoff:0.006,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 taxi_driver:{hours:42,injury:0.007,stress:0.039,burnout:0.017,layoff:0.007,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 bus_driver:{hours:39,injury:0.006,stress:0.042,burnout:0.018,layoff:0.004,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 grocer:{hours:42,injury:0.006,stress:0.035,burnout:0.015,layoff:0.007,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 baker:{hours:40,injury:0.009,stress:0.037,burnout:0.017,layoff:0.006,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 store_manager:{hours:43,injury:0.004,stress:0.052,burnout:0.024,layoff:0.009,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 shop_assistant:{hours:35,injury:0.004,stress:0.032,burnout:0.014,layoff:0.012,legal:0.002,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 barista:{hours:35,injury:0.006,stress:0.037,burnout:0.016,layoff:0.009,legal:0.002,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 hotel_staff:{hours:39,injury:0.005,stress:0.041,burnout:0.019,layoff:0.009,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 waiter:{hours:37,injury:0.006,stress:0.044,burnout:0.018,layoff:0.01,legal:0.002,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 chef:{hours:46,injury:0.012,stress:0.063,burnout:0.031,layoff:0.008,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 fisher:{hours:46,injury:0.021,stress:0.054,burnout:0.022,layoff:0.009,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 farmer:{hours:48,injury:0.015,stress:0.045,burnout:0.021,layoff:0.004,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 site_foreman:{hours:45,injury:0.012,stress:0.056,burnout:0.022,layoff:0.008,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 tailor:{hours:38,injury:0.003,stress:0.034,burnout:0.015,layoff:0.008,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 machine_operator:{hours:40,injury:0.014,stress:0.038,burnout:0.019,layoff:0.008,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 construction_worker:{hours:42,injury:0.019,stress:0.042,burnout:0.018,layoff:0.009,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 factory_worker:{hours:40,injury:0.009,stress:0.042,burnout:0.021,layoff:0.008,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 mechanic:{hours:41,injury:0.011,stress:0.039,burnout:0.016,layoff:0.006,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 welder:{hours:40,injury:0.016,stress:0.035,burnout:0.015,layoff:0.007,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 carpenter:{hours:40,injury:0.013,stress:0.03,burnout:0.012,layoff:0.007,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 plumber:{hours:41,injury:0.01,stress:0.036,burnout:0.015,layoff:0.006,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 electrician:{hours:40,injury:0.012,stress:0.038,burnout:0.014,layoff:0.006,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 customs_officer:{hours:41,injury:0.006,stress:0.047,burnout:0.021,layoff:0.002,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 school_administrator:{hours:38,injury:0.001,stress:0.037,burnout:0.019,layoff:0.003,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 urban_planner:{hours:39,injury:0.002,stress:0.039,burnout:0.017,layoff:0.004,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 diplomat:{hours:44,injury:0.003,stress:0.051,burnout:0.024,layoff:0.002,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 tax_officer:{hours:38,injury:0.0003,stress:0.034,burnout:0.016,layoff:0.002,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 librarian:{hours:36,injury:0.002,stress:0.022,burnout:0.009,layoff:0.004,legal:0.002,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 social_worker:{hours:40,injury:0.005,stress:0.063,burnout:0.036,layoff:0.003,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 civil_servant:{hours:37,injury:0.0003,stress:0.027,burnout:0.013,layoff:0.002,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 professor:{hours:44,injury:0.0004,stress:0.045,burnout:0.028,layoff:0.005,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 teacher:{hours:41,injury:0.002,stress:0.054,burnout:0.029,layoff:0.003,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 architect:{hours:43,injury:0.003,stress:0.05,burnout:0.023,layoff:0.008,legal:0.008,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 video_editor:{hours:42,injury:0.001,stress:0.047,burnout:0.025,layoff:0.014,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 journalist:{hours:43,injury:0.004,stress:0.053,burnout:0.029,layoff:0.011,legal:0.009,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 writer:{hours:36,injury:0.0005,stress:0.034,burnout:0.022,layoff:0.015,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 photographer:{hours:38,injury:0.003,stress:0.035,burnout:0.016,layoff:0.012,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 game_designer:{hours:41,injury:0.001,stress:0.044,burnout:0.026,layoff:0.014,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 musician:{hours:35,injury:0.004,stress:0.04,burnout:0.021,layoff:0.016,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 animator:{hours:43,injury:0.001,stress:0.051,burnout:0.029,layoff:0.015,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 illustrator:{hours:37,injury:0.001,stress:0.033,burnout:0.018,layoff:0.014,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 graphic_designer:{hours:38,injury:0.001,stress:0.036,burnout:0.02,layoff:0.012,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 insurance_agent:{hours:39,injury:0.001,stress:0.039,burnout:0.017,layoff:0.009,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 consultant:{hours:45,injury:0.001,stress:0.055,burnout:0.027,layoff:0.012,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 paralegal:{hours:39,injury:0.0003,stress:0.041,burnout:0.018,layoff:0.008,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 lawyer:{hours:46,injury:0.0002,stress:0.061,burnout:0.029,layoff:0.007,legal:0.01,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 sales_rep:{hours:40,injury:0.002,stress:0.048,burnout:0.019,layoff:0.013,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 hr_officer:{hours:38,injury:0.0004,stress:0.044,burnout:0.023,layoff:0.006,legal:0.008,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 marketing_manager:{hours:42,injury:0.001,stress:0.049,burnout:0.023,layoff:0.012,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 financial_analyst:{hours:45,injury:0.0003,stress:0.05,burnout:0.026,layoff:0.011,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 bank_clerk:{hours:37,injury:0.001,stress:0.033,burnout:0.014,layoff:0.009,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 accountant:{hours:41,injury:0.0003,stress:0.046,burnout:0.022,layoff:0.006,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 public_health_officer:{hours:40,injury:0.004,stress:0.04,burnout:0.018,layoff:0.003,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 lab_technician:{hours:38,injury:0.007,stress:0.036,burnout:0.019,layoff:0.005,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 care_worker:{hours:36,injury:0.012,stress:0.05,burnout:0.034,layoff:0.005,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 psychologist:{hours:36,injury:0.0004,stress:0.048,burnout:0.031,layoff:0.004,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 physiotherapist:{hours:38,injury:0.006,stress:0.031,burnout:0.017,layoff:0.004,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 paramedic:{hours:42,injury:0.016,stress:0.072,burnout:0.038,layoff:0.002,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 pharmacist:{hours:40,injury:0.002,stress:0.044,burnout:0.019,layoff:0.004,legal:0.008,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 dentist:{hours:36,injury:0.005,stress:0.035,burnout:0.018,layoff:0.005,legal:0.009,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 nurse:{hours:37,injury:0.009,stress:0.058,burnout:0.032,layoff:0.002,legal:0.005,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 doctor:{hours:48,injury:0.004,stress:0.065,burnout:0.036,layoff:0.001,legal:0.009,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 research_scientist:{hours:43,injury:0.002,stress:0.043,burnout:0.022,layoff:0.015,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 it_technician:{hours:40,injury:0.002,stress:0.032,burnout:0.014,layoff:0.009,legal:0.002,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 environmental_scientist:{hours:40,injury:0.007,stress:0.034,burnout:0.016,layoff:0.009,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 lab_scientist:{hours:39,injury:0.005,stress:0.026,burnout:0.011,layoff:0.008,legal:0.004,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 cybersecurity_analyst:{hours:40,injury:0.0003,stress:0.052,burnout:0.027,layoff:0.008,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
 data_analyst:{hours:38,injury:0.0002,stress:0.024,burnout:0.012,layoff:0.009,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1],gates:[0,4,10,18,25]},
 electrical_engineer:{hours:41,injury:0.009,stress:0.038,burnout:0.017,layoff:0.004,legal:0.007,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8,3.2],gates:[0,4,10,18,25,33,41,50]},
 civil_engineer:{hours:44,injury:0.008,stress:0.041,burnout:0.014,layoff:0.005,legal:0.006,multipliers:[1,1.18,1.45,1.78,2.1,2.45,2.8],gates:[0,4,10,18,25,33,41]},
 mechanical_engineer:{hours:42,injury:0.006,stress:0.03,burnout:0.012,layoff:0.006,legal:0.003,multipliers:[1,1.18,1.45,1.78,2.1,2.45],gates:[0,4,10,18,25,33]},
} as const;
