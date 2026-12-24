import { teens, task05, type Stats } from '../config';

export const plannerCategories = ['sleep', 'daily', 'study', 'family', 'social', 'hobbies', 'rest', 'exercise', 'phone', 'chores'] as const;
export type PlannerCategory = typeof plannerCategories[number];
export type FixedBlock = { id: string; hours: number; label: string; locked: true };
export type PlannerState = { hours: Record<PlannerCategory, number>; fixedBlocks: FixedBlock[]; preset: string };
export type PlannerPoints = { study: number; family: number; social: number; hobbies: number; free: number };

const baseline = task05.planner.presets.Balanced;
const minimum = (category: PlannerCategory) => category === 'daily' ? task05.planner.dailyMinimum : category === 'sleep' ? task05.planner.sleepMinimum : 0;
const roundHour = (hours: number) => Math.round(hours / task05.planner.hourStep) * task05.planner.hourStep;

export function totalFixedHours(blocks: readonly FixedBlock[]) { return blocks.reduce((sum, block) => sum + block.hours, 0); }

// Game systems may request fractional hours or together exceed a day.
// Allocate whole planner steps and keep the daily and sleep minimums intact.
export function fitSchedule(blocks:FixedBlock[]):FixedBlock[]{
  const {hoursPerDay,dailyMinimum,sleepMinimum,hourStep}=task05.planner;
  let available=hoursPerDay-dailyMinimum-sleepMinimum;
  return blocks.map((block,index)=>{
    const reserve=Math.min(available, (blocks.length-index-1)*hourStep);
    const requested=Number.isFinite(block.hours)?roundHour(block.hours):0;
    const hours=Math.min(available-reserve,Math.max(0,requested));
    available-=hours;
    return {...block,hours};
  });
}

function rebalance(source: Record<PlannerCategory, number>, target: number): Record<PlannerCategory, number> {
  const result = Object.fromEntries(plannerCategories.map((id) => [id, Math.max(minimum(id), Math.max(0, roundHour(source[id] ?? 0)))])) as unknown as Record<PlannerCategory, number>;
  const floors = plannerCategories.reduce((sum, id) => sum + minimum(id), 0);
  target = Math.max(floors, roundHour(target));
  const diff = roundHour(target - plannerCategories.reduce((sum, id) => sum + result[id], 0));
  if (diff > 0) {
    const category: PlannerCategory = 'rest';
    result[category] += diff;
  } else if (diff < 0) {
    let remove = -diff;
    const ranked = [...plannerCategories].sort((a, b) => result[b] - minimum(b) - (result[a] - minimum(a)));
    for (const category of ranked) {
      const cut = Math.min(remove, result[category] - minimum(category));
      result[category] = roundHour(result[category] - cut);
      remove = roundHour(remove - cut);
      if (remove <= 0) break;
    }
  }
  return result;
}

export function createPlanner(age = 13, presetName = 'Balanced', fixedBlocks?: FixedBlock[]): PlannerState {
  const blocks = fixedBlocks ?? (age >= 13 && age < 18 ? [{ id: 'school', label: 'School and travel', hours: task05.planner.schoolHours, locked: true as const }] : []);
  const preset = task05.planner.presets[presetName as keyof typeof task05.planner.presets] ?? baseline;
  return withFixedBlocks({ hours: { ...preset }, fixedBlocks: [], preset: presetName }, blocks);
}

export function withFixedBlocks(plan: PlannerState, blocks: readonly FixedBlock[]): PlannerState {
  const target = task05.planner.hoursPerDay - totalFixedHours(blocks);
  if (target < task05.planner.dailyMinimum + task05.planner.sleepMinimum
    || blocks.some((block) => !Number.isFinite(block.hours) || block.hours < 0 || block.hours !== roundHour(block.hours))) {
    throw new RangeError('Fixed time must leave enough room for sleep and daily tasks.');
  }
  return { ...plan, hours: rebalance(plan.hours, target), fixedBlocks: blocks.map((block) => ({ ...block, locked: true })) };
}

export function plannerMaximum(plan: PlannerState, category: PlannerCategory) {
  return task05.planner.hoursPerDay - totalFixedHours(plan.fixedBlocks)
    - plannerCategories.reduce((sum, id) => sum + (id === category ? 0 : minimum(id)), 0);
}

export function plannerTotal(plan: PlannerState) { return roundHour(totalFixedHours(plan.fixedBlocks) + plannerCategories.reduce((sum, id) => sum + plan.hours[id], 0)); }

export function setPlannerHours(plan: PlannerState, category: PlannerCategory, value: number): PlannerState {
  if (!Number.isFinite(value)) return plan;
  const target = task05.planner.hoursPerDay - totalFixedHours(plan.fixedBlocks);
  const next = { ...plan.hours };
  const floor = minimum(category);
  const old = next[category];
  const wanted = Math.max(floor, roundHour(value));
  const delta = roundHour(wanted - old);
  if (delta > 0) {
    let remaining = delta;
    const donors = plannerCategories.filter((id) => id !== category)
      .sort((a, b) => next[b] - minimum(b) - (next[a] - minimum(a)));
    for (const donor of donors) {
      const take = Math.min(remaining, next[donor] - minimum(donor));
      next[donor] = roundHour(next[donor] - take);
      remaining = roundHour(remaining - take);
      if (remaining <= 0) break;
    }
    next[category] = roundHour(old + delta - remaining);
  } else if (delta < 0) {
    next[category] = wanted;
    const recipient = category === 'rest' ? 'hobbies' : 'rest';
    next[recipient] = roundHour(next[recipient] - delta);
  }
  return { ...plan, hours: rebalance(next, target), preset: 'Custom' };
}

export function applyPlannerPreset(plan: PlannerState, name: keyof typeof task05.planner.presets): PlannerState {
  const target = task05.planner.hoursPerDay - totalFixedHours(plan.fixedBlocks);
  return { ...plan, hours: rebalance(task05.planner.presets[name] as Record<PlannerCategory, number>, target), preset: name };
}

export function sleepNeed(age: number) {
  const range = age < 18 ? task05.planner.sleepNeed.teen : age < 65 ? task05.planner.sleepNeed.adult : task05.planner.sleepNeed.senior;
  return (range[0] + range[1]) / 2;
}

export function plannerWarnings(plan: PlannerState, age: number) {
  const need = sleepNeed(age) + plan.hours.phone * teens.social.phoneSleep;
  return { underSlept: plan.hours.sleep < need, dailyTasksLow: plan.hours.daily < task05.planner.dailyMinimum,
    overpacked: plan.hours.rest < task05.planner.rates.targetRestHours, total: plannerTotal(plan) };
}

export function actionPoints(plan: PlannerState): PlannerPoints {
  const rate = task05.planner.apPerDailyHour;
  return { study: plan.hours.study * rate, family: plan.hours.family * rate, social: plan.hours.social * rate, hobbies: plan.hours.hobbies * rate, free: (plan.hours.rest + plan.hours.exercise) * rate };
}

export function plannerMonthlyEffects(plan: PlannerState, age: number, stats: Stats, priorSleepDebt: number, eventStress = 0) {
  const rates = task05.planner.rates;
  const need = sleepNeed(age) + plan.hours.phone * teens.social.phoneSleep;
  const debt = plan.hours.sleep < need
    ? Math.min(task05.planner.sleepDebtCap, priorSleepDebt + (need - plan.hours.sleep) * task05.planner.rates.sleepDebtPerHour)
    : Math.max(0, priorSleepDebt - (plan.hours.sleep - need) * task05.planner.rates.sleepDebtRecoveryPerHour);
  const adminShortfall = Math.max(0, task05.planner.dailyMinimum - plan.hours.daily);
  const overload = Math.max(0, task05.planner.rates.targetRestHours - plan.hours.rest);
  const stressLoad = (overload * task05.planner.rates.stressPerOverloadHour)
    + (debt * task05.planner.rates.stressPerDebtHour)
    + (adminShortfall * task05.planner.rates.stressPerAdminHour) + eventStress;
  const restRelief = Math.min(task05.planner.rates.maxFreeStressHours, plan.hours.rest) * task05.planner.rates.freeStressReliefPerHour;
  const stressChange = stressLoad - restRelief;
  const learningFactor = 1 - rates.debtLearningPenalty * debt / task05.planner.sleepDebtCap;
  const studyGain = plan.hours.study * rates.studyGainPerHour / (1 + plan.hours.study * rates.studyDiminishing) * learningFactor;
  const exerciseGain = plan.hours.exercise * task05.planner.rates.exerciseFitnessPerHour / (1 + plan.hours.exercise * task05.planner.rates.exerciseDiminishing);
  const changes: Partial<Stats> = {
    energy: Math.min(rates.passiveEffectCap, Math.max(0, plan.hours.sleep - need) * rates.energyPerExtraSleepHour)
      - Math.max(0, need - plan.hours.sleep) * rates.energyPerMissingSleepHour - debt * rates.energyPerDebtHour
      - (plan.hours.sleep < need ? plan.hours.exercise * task05.planner.rates.tiredExercisePerHour : 0),
    health: Math.min(rates.passiveEffectCap, exerciseGain) * rates.exerciseHealthPerHour / rates.exerciseFitnessPerHour
      - debt * rates.healthPerDebtHour - stats.stress * rates.healthPerStress,
    happiness: Math.min(rates.maxFreeStressHours, plan.hours.rest) * rates.freeHappinessPerHour
      + Math.min(rates.hobbyHappinessCap, plan.hours.hobbies * rates.hobbyHappinessPerHour) - stats.stress * Math.max(0, stressChange) * rates.stressHappinessPenalty,
    stress: stressChange,
    smarts: Math.min(rates.passiveEffectCap, studyGain),
    fitness: Math.min(rates.passiveEffectCap, exerciseGain),
    charisma: Math.min(rates.socialCharismaCap, plan.hours.social * rates.charismaPerSocialHour + plan.hours.phone * teens.social.phoneCharm),
  };
  const causes = [
    ...(debt > priorSleepDebt ? ['short_on_sleep'] : []),
    ...(adminShortfall > 0 ? ['low_daily_tasks'] : []),
    ...(overload > 0 ? ['overpacked_day'] : []),
    ...(plan.hours.study > 0 ? ['planned_study_time'] : []),
    ...(plan.hours.exercise > 0 ? ['planned_exercise'] : []),
    ...(eventStress > 0 ? ['stressful_month'] : []),
  ].slice(0, 3);
  return { sleepDebt: debt, changes, studyGain, learningFactor, actionPoints: actionPoints(plan), causes, warnings: plannerWarnings(plan, age) };
}

export function constraintsHold(plan: PlannerState) {
  return plannerTotal(plan) === task05.planner.hoursPerDay
    && plan.hours.sleep >= task05.planner.sleepMinimum
    && plan.hours.daily >= task05.planner.dailyMinimum
    && plannerCategories.every((id) => Number.isFinite(plan.hours[id]) && plan.hours[id] >= 0 && plan.hours[id] === roundHour(plan.hours[id]))
    && plan.fixedBlocks.every((block) => block.locked === true && block.hours >= 0);
}
