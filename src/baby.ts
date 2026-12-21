import { childhood, life, task04 } from './config';
import { babyActions, babyOutcomes, type BabyAction, type Frequency } from './data/baby';
import { parentOutcomes } from './data/childhood';
import { tokens } from './data/descriptions';
import { chooseLine } from './journal';
import { changeStats, record, roll, type Save } from './life';
import { automaticChild, guardians } from './childhood';

export type MomentState = { ids: string[]; openedAt: number; ageMonths: number; manual: boolean };
export type BabyState = { card?: MomentState; lastManual?: number; last: string[] };
export const freshBaby = (): BabyState => ({ last: [] });
export const babyAction = (id: string) => babyActions.find((action) => action.id === id);
export const momentDelay = (frequency: Frequency, draw: number) => {
  const range = task04.baby.frequency[frequency];
  if (!range) return undefined;
  return Math.round(range[0] + (range[1] - range[0]) * draw);
};
export const momentRemaining = (card: MomentState, now: number) => Math.max(0, card.openedAt + task04.baby.responseMs - now);

function babyWeight(save: Save, action: BabyAction) {
  let weight: number = task04.baby.preferences[save.temperament][action.style];
  if ((save.mind === 'autistic' || save.mind === 'ocd') && action.style === 'quiet') weight += task04.baby.focusBonus * life.points;
  if (save.mind === 'adhd' && action.style === 'move') weight += task04.baby.focusBonus * life.points;
  return weight;
}

function drawAction(save: Save, pool: readonly BabyAction[], value: number) {
  let target = pool.reduce((sum, action) => sum + babyWeight(save, action), 0) * value;
  return pool.find((action) => (target -= babyWeight(save, action)) < 0) ?? pool[0];
}

export function openMoment(save: Save, now: number, manual = false): Save {
  if (!automaticChild(save) || save.baby.card || save.pending.length
    || (manual && now - (save.baby.lastManual ?? -Infinity) < task04.baby.manualMs)) return save;
  const next = structuredClone(save);
  const band = task04.baby.bands.findIndex((month) => month > save.ageMonths) - 1;
  const eligible = babyActions.filter((action) => action.band === band);
  const unused = eligible.filter((action) => !next.baby.last.includes(action.id));
  const pool = [...(unused.length >= task04.baby.maxChoices ? unused : eligible)];
  const count = task04.baby.minChoices + Math.floor(roll(next) * (task04.baby.maxChoices - task04.baby.minChoices + 1));
  const ids = Array.from({ length: count }, () => {
    const action = drawAction(next, pool, roll(next));
    pool.splice(pool.indexOf(action), 1);
    return action.id;
  });
  next.baby.card = { ids, openedAt: now, ageMonths: next.ageMonths, manual };
  if (manual) next.baby.lastManual = now;
  return next;
}

export function chooseMoment(save: Save, id?: string): Save {
  const card = save.baby.card;
  if (!card || card.ageMonths !== save.ageMonths) return save;
  const next = structuredClone(save);
  const options = card.ids.map(babyAction).filter((action): action is BabyAction => Boolean(action));
  const action = id ? options.find((item) => item.id === id) : drawAction(next, options, roll(next));
  if (!action) return save;
  delete next.baby.card;
  next.baby.last = [...card.ids, ...next.baby.last].slice(0, task04.baby.bands.length);
  const effects = task04.baby.effect[action.style];
  next.stats = changeStats(next.stats, effects);
  if ((save.mind === 'autistic' || save.mind === 'sensorySensitive') && action.style === 'sound') {
    next.stats = changeStats(next.stats, { energy: -task04.baby.sensoryCost });
  }
  if (save.mind !== 'typical' && action.style === 'quiet') {
    next.stats = changeStats(next.stats, { curiosity: task04.baby.focusBonus });
  }
  const milestone = action.practice;
  if (milestone && next.child.milestones[milestone] === undefined && roll(next) < task04.baby.practiceChance) {
    const dates = next.child.milestoneDates ??= {};
    dates[milestone] = Math.max(childhood.milestones[milestone][0], (dates[milestone] ?? childhood.milestones[milestone][1]) - task04.baby.practiceMonths);
  }
  const parent = guardians(next)[0];
  if (parent) {
    parent.closeness = Math.min(1, parent.closeness + task04.baby.closeness);
    parent.lastInteraction = next.ageMonths;
  }
  const variants = babyOutcomes.map((outcome) => outcome.replace('{detail}', action.detail));
  const text = chooseLine(next, variants, roll(next));
  if (text) record(next, text);
  if (parent && (action.style === 'social' || milestone)) record(next, tokens(next, parentOutcomes[parent.personality], parent.name));
  return next;
}
