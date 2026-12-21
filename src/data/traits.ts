export const traits = [
  'ambitious', 'kind', 'lazy', 'risk_taker', 'cautious', 'social', 'introverted', 'curious', 'disciplined', 'impulsive',
  'creative', 'empathetic', 'competitive', 'stubborn', 'patient', 'generous', 'honest', 'charming', 'loyal', 'restless',
  'thrifty', 'bold', 'calm', 'funny',
] as const;
export type TraitId = typeof traits[number];
export const traitActionMap: Partial<Record<string, TraitId>> = {
  hobby: 'creative', nature: 'curious', blocks: 'curious', stuffed: 'empathetic', car: 'bold', rattle: 'funny',
  book: 'curious', peekaboo: 'social', crayons: 'creative', window: 'patient', crawl: 'bold', garden: 'patient',
  walk: 'social', taste: 'bold', nap: 'calm', quiet: 'calm', daydream: 'creative', words: 'disciplined', songs: 'creative',
  cuddle: 'empathetic', play: 'social', show: 'charming', ask: 'bold', love: 'kind', tantrum: 'impulsive', share: 'generous',
  snack: 'generous', invite: 'social', friendHomework: 'kind', makeUp: 'patient', secret: 'loyal', teacherAsk: 'curious', nice: 'kind',
  toyLetGo: 'generous', projectTeam: 'social', projectSolo: 'ambitious', lostLook: 'patient', lostAsk: 'loyal', sunlight: 'calm',
  proud: 'disciplined', tradition: 'loyal', visitor: 'social', surprise: 'kind', festival_new_year: 'generous',
};
export const traitLabels: Record<TraitId, string> = {
  ambitious: 'Ambitious', kind: 'Kind', lazy: 'Laid-back', risk_taker: 'Risk-taking', cautious: 'Cautious', social: 'Sociable',
  introverted: 'Reflective', curious: 'Curious', disciplined: 'Disciplined', impulsive: 'Spontaneous', creative: 'Creative',
  empathetic: 'Empathetic', competitive: 'Competitive', stubborn: 'Persistent', patient: 'Patient', generous: 'Generous',
  honest: 'Honest', charming: 'Charming', loyal: 'Loyal', restless: 'Restless', thrifty: 'Thrifty', bold: 'Bold', calm: 'Calm', funny: 'Funny',
};
export type TraitProgress = { score: number; xp: number; reasons: string[] };
export type TraitState = Record<TraitId, TraitProgress>;

const hash = (seed: number, index: number) => {
  let value = (seed + Math.imul(index + 1, 0x9e3779b9)) | 0;
  value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
  value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
  return ((value ^ (value >>> 15)) >>> 0) / 0x100000000;
};

export function createTraits(seed: number, temperament = 'curious'): TraitState {
  return Object.fromEntries(traits.map((id, index) => {
    const tilt = id === temperament ? 18 : id === 'calm' && temperament === 'calm' ? 15 : 0;
    const score = Math.round(32 + hash(seed, index) * 28 + tilt);
    return [id, { score: Math.min(100, score), xp: 0, reasons: [] }];
  })) as unknown as TraitState;
}

export function addTraitXp(state: TraitState, traitId: TraitId, amount: number, reason: string): TraitState {
  if (!Object.hasOwn(state, traitId) || !Number.isFinite(amount)) return state;
  const next = structuredClone(state);
  const trait = next[traitId];
  trait.xp = Math.max(0, trait.xp + Math.abs(amount));
  trait.score = Math.max(0, Math.min(100, trait.score + amount));
  if (reason) trait.reasons = [reason, ...trait.reasons].slice(0, 5);
  return next;
}

export function definingTraits(state: TraitState, count = 5) {
  return [...traits].sort((a, b) => state[b].score - state[a].score).slice(0, count);
}

export type TraitContext = 'opportunity' | 'risk' | 'social' | 'learning' | 'patience';
const contextTraits: Record<TraitContext, readonly [TraitId, number][]> = {
  opportunity: [['ambitious', .0008], ['bold', .0006], ['lazy', -.0004]],
  risk: [['risk_taker', .001], ['bold', .0005], ['cautious', -.001]],
  social: [['social', .0008], ['charming', .0008], ['introverted', -.0005]],
  learning: [['curious', .0008], ['disciplined', .0005], ['impulsive', -.0003]],
  patience: [['patient', .0009], ['calm', .0006], ['restless', -.0005]],
};
export function modifies(chance: number, context: TraitContext, state: TraitState) {
  const amount = contextTraits[context].reduce((total, [trait, weight]) => total + ((state[trait]?.score ?? 50) - 50) * weight, 0);
  return Math.max(0, Math.min(1, chance + amount));
}
