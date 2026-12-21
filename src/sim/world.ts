import { life, task05 } from '../config';
import { countries, countryById } from '../data/countries';

export type EconomyPhase = 'boom' | 'normal' | 'slowdown' | 'recession';
export type CountryEconomy = { phase: EconomyPhase; inflation: number; lastTickYear: number };
export type WorldState = { seed: number; gameYear: number; calendarMonth: number; economies: Record<string, CountryEconomy>; techEras: string[] };

const phases: EconomyPhase[] = ['boom', 'normal', 'slowdown', 'recession'];
const eras = [
  { id: 'smartphones_common', fromYear: 2014 },
  { id: 'video_calls_normal', fromYear: 2020 },
  { id: 'ai_tools_common', fromYear: 2024 },
];

function seeded(seed: number, year: number, id = 'world') {
  let value = (seed ^ Math.imul(year, 0x9e3779b1)) | 0;
  for (let i = 0; i < id.length; i++) value = Math.imul(value ^ id.charCodeAt(i), 0x85ebca6b);
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
  return ((value ^ (value >>> 16)) >>> 0) / 0x100000000;
}

export function techErasFor(year: number) { return eras.filter((era) => year >= era.fromYear).map((era) => era.id); }

export function createWorld(seed: number, currentYear = new Date().getFullYear(), calendarMonth = Math.floor(seeded(seed, currentYear, 'birthday-month') * life.monthsPerYear)): WorldState {
  const economies = Object.fromEntries(countries.map((country) => [country.id, {
    phase: 'normal' as const,
    inflation: country.inflationBase,
    lastTickYear: currentYear,
  }]));
  return { seed: seed >>> 0, gameYear: currentYear, calendarMonth: calendarMonth % life.monthsPerYear, economies, techEras: techErasFor(currentYear) };
}

function nextPhase(previous: EconomyPhase, volatility: number, value: number): EconomyPhase {
  const tuning = task05.world;
  const changeChance = Math.min(tuning.changeCap, tuning.changeBase + volatility * tuning.volatilityWeight);
  if (value > changeChance) return previous;
  const movement = value / changeChance;
  const current = phases.indexOf(previous);
  const delta = movement < tuning.improveBelow ? -1 : movement > tuning.worsenAbove ? 1 : 0;
  return phases[Math.max(0, Math.min(phases.length - 1, current + delta))];
}

export function tickEconomy(countryId: string, state: CountryEconomy, year: number, seed: number): CountryEconomy {
  const country = countryById(countryId);
  if (!country || state.lastTickYear >= year) return state;
  const phase = nextPhase(state.phase, country.economyVolatility, seeded(seed, year, countryId));
  const tuning = task05.world;
  const drift = (seeded(seed ^ 0xa5a5a5a5, year, countryId) - .5)
    * Math.max(tuning.minimumDrift, country.economyVolatility * tuning.driftPerVolatility);
  const inflation = state.inflation * tuning.inflationCarry + country.inflationBase * (1 - tuning.inflationCarry) + drift;
  return {
    phase,
    inflation: Math.max(tuning.inflationFloor, Math.min(tuning.inflationCap, inflation)),
    lastTickYear: year,
  };
}

export function advanceWorldMonth(world: WorldState): WorldState {
  const calendarMonth = (world.calendarMonth + 1) % life.monthsPerYear;
  const tickYear = calendarMonth === 0;
  const gameYear = world.gameYear + Number(tickYear);
  if (!tickYear) return { ...world, calendarMonth };
  const economies = Object.fromEntries(countries.map((country) => [country.id,
    tickEconomy(country.id, world.economies[country.id] ?? { phase: 'normal', inflation: country.inflationBase, lastTickYear: world.gameYear }, gameYear, world.seed),
  ]));
  return { ...world, calendarMonth, gameYear, economies, techEras: techErasFor(gameYear) };
}

export function economyFor(world: WorldState, countryId: string) { return world.economies[countryId]; }
