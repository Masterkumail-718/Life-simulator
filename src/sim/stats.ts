import { task05, type Stats } from '../config';
import type { WealthBand } from '../data/countries';

export type StatBaselines = Stats;
const wealthShift: Record<WealthBand, number> = { poor: -.025, lower_middle: -.012, middle: 0, upper_middle: .01, rich: .02 };

export function createStatBaseline(seedStats: Stats, wealth: WealthBand, temperamentShift: Partial<Stats> = {}, parentStats?: Partial<Stats>): StatBaselines {
  const result = { ...seedStats };
  const shift = wealthShift[wealth];
  for (const key of Object.keys(result) as (keyof Stats)[]) {
    const genetic = parentStats?.[key] === undefined ? 0 : (parentStats[key]! - result[key]) * task05.statDrift.geneticShare;
    result[key] = clampStat(result[key] + shift + (temperamentShift[key] ?? 0) + genetic);
  }
  result.health = clampStat(result.health + (wealth === 'poor' ? -.025 : wealth === 'rich' ? .012 : 0));
  result.stress = clampStat(result.stress + (wealth === 'poor' ? .04 : wealth === 'rich' ? -.025 : 0));
  return result;
}

export function clampStat(value: number) { return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0)); }

export function ageCurve(stat: 'looks' | 'fitness', age: number) {
  const normalized = Math.max(0, Math.min(task05.dataAgeCap, age)) / task05.dataAgeCap;
  const { start, decline, floor } = task05.statDrift.ageCurves[stat];
  return Math.max(floor, 1 - Math.max(0, normalized - start) * decline);
}

export function driftStats(stats: Stats, baseline: StatBaselines, age: number, monthlyRate = task05.statDrift.monthly): Stats {
  const result = { ...stats };
  const rate = Math.min(.05, Math.max(0, monthlyRate));
  for (const key of Object.keys(result) as (keyof Stats)[]) {
    let target = baseline[key];
    if (key === 'looks' || key === 'fitness') target *= ageCurve(key, age);
    result[key] = clampStat(result[key] + (target - result[key]) * rate);
  }
  return result;
}

export function setStat(stats: Stats, name: keyof Stats, value: number): Stats {
  return { ...stats, [name]: clampStat(value) };
}
