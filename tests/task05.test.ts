import { describe, expect, it } from 'vitest';
import { life, task05 } from '../src/config';
import { countries, countryTotalPopulation, schoolTemplateCounts, type Country } from '../src/data/countries';
import { chooseName, chooseSurname, namePools } from '../src/data/names/pools';
import { schoolTemplates, stageForAge } from '../src/data/schoolTemplates';
import { festivalEventForMonth, festivalEvents, festivalsForCountry } from '../src/data/culture';
import { festivalFallsIn } from '../src/data/festivalCalendar';
import { addTraitXp, createTraits, modifies, traits } from '../src/data/traits';
import { featureRegistry, markFeatureSeen, unlockedFeatures } from '../src/sim/features';
import { actionPoints, applyPlannerPreset, constraintsHold, createPlanner, plannerMonthlyEffects, plannerTotal, setPlannerHours, withFixedBlocks } from '../src/sim/planner';
import { advanceWorldMonth, createWorld, tickEconomy } from '../src/sim/world';
import { chooseBirthCountry, rollWealth } from '../src/sim/birth';
import { createStatBaseline, driftStats, ageCurve } from '../src/sim/stats';
import { activities } from '../src/data/activities';
import { events } from '../src/data/events';
import { autoChoice, enroll, homeworkAvailable } from '../src/childhood';
import { advanceMonth, changeStats, createLife, doActivity, endingMonth, interact, record, resolveEvent, decodeSave, monthsPerTurn, schoolDisplayName, schoolGradeName, syncPlannerSchedule } from '../src/life';
import { socialActions } from '../src/data/family';
import { businessAllowed, canCreateLife, isPaid, setPaid, slotLimit } from '../src/entitlements';
import { applyAccessibilitySettings } from '../src/lives';
import { skillGain } from '../src/data/skills';

function finishPending(save: ReturnType<typeof createLife>) {
  let next = save;
  while (next.pending.length) {
    const event = events.find((item) => item.id === next.pending[0])!;
    next = resolveEvent(next, event, event.choices ? autoChoice(next, event.choices.length) : undefined);
  }
  return next;
}

describe('world and birth foundation', () => {
  it('covers countries with valid templates, name pools, currencies, and normalized wealth spreads', () => {
    expect(countries.length).toBeGreaterThanOrEqual(196);
    expect(new Set(countries.map((country) => country.id)).size).toBe(countries.length);
    expect(countryTotalPopulation()).toBeGreaterThan(8_000);
    for (const country of countries) {
      expect(schoolTemplates[country.schoolTemplate]).toBeTruthy();
      expect(namePools[country.namePool]).toBeTruthy();
      expect(country.currency.code).toHaveLength(3);
      expect(country.currency.perUSD).toBeGreaterThan(0);
      expect(Object.values(country.wealthDistribution).reduce((sum, value) => sum + value, 0)).toBeCloseTo(1);
    }
    expect(Object.values(schoolTemplateCounts()).every((count) => count > 0)).toBe(true);
  });

  it('weights birth by population, supports uniform test draws, and rolls wealth bands', () => {
    const total = countryTotalPopulation();
    expect(chooseBirthCountry(0).id).toBe(countries[0].id);
    expect(chooseBirthCountry(.999999).id).toBe(countries.at(-1)!.id);
    expect(chooseBirthCountry(0, 'uniform').id).toBe(countries[0].id);
    expect(chooseBirthCountry(.999999, 'uniform').id).toBe(countries.at(-1)!.id);
    expect(countries.reduce((sum, country) => sum + country.populationMillions, 0)).toBe(total);
    const country = countries.find((item) => item.id === 'IN')!;
    expect(rollWealth(country, 0)).toBe('poor');
    expect(rollWealth(country, .999999)).toBe('rich');
  });

  it('maps every schooling age from 3 through 22 and fires all declared festivals in their month', () => {
    for (const country of countries) {
      for (let age = 3; age <= 22; age++) expect(stageForAge(country.schoolTemplate, age)).toBeTruthy();
      for (const festivalId of festivalsForCountry(country.id)) {
        const event = festivalEvents.find((item) => item.festivalId === festivalId)!;
        expect(festivalEventForMonth(country.id, event.festivalMonth)).toBe(event);
        expect(event.ageVariants).toHaveLength(4);
        expect(event.ageVariants.every((band) => band.length >= 4)).toBe(true);
        expect(event.ageVariants[1].length).toBeGreaterThanOrEqual(8);
      }
    }
  });
  it('uses the calendar year for movable festivals', () => {
    expect(festivalFallsIn('diwali', 9, 2027)).toBe(true);
    expect(festivalFallsIn('diwali', 10, 2027)).toBe(false);
    expect(festivalFallsIn('lunar_new_year', 0, 2025)).toBe(true);
    expect(festivalFallsIn('lunar_new_year', 1, 2026)).toBe(true);
    expect(festivalFallsIn('eid', 2, 2026)).toBe(true);
    expect(festivalFallsIn('carnival', 2, 2025)).toBe(true);
  });

  it('generates usable names from every regional pool', () => {
    expect(Object.keys(namePools).length).toBeGreaterThanOrEqual(14);
    for (const [id, pool] of Object.entries(namePools)) {
      for (const gender of ['male', 'female', 'neutral'] as const) {
        expect(pool[gender].length).toBeGreaterThanOrEqual(80);
        expect(pool[gender].every((name) => name.trim().length > 0)).toBe(true);
        expect(pool[gender]).toContain(chooseName(id, gender, .31));
      }
      expect(pool.surnames.length).toBeGreaterThanOrEqual(80);
      expect(pool.surnames).toContain(chooseSurname(id, .31) || pool.surnames[0]);
    }
  });

  it('ticks seeded economies reproducibly and advances the world calendar once a year', () => {
    const first = createWorld(42, 2026, 8);
    expect(createWorld(42, 2026, 8)).toEqual(first);
    let next = first;
    for (let index = 0; index < 12; index++) next = advanceWorldMonth(next);
    expect(next.gameYear).toBe(2027);
    expect(next.economies.US.lastTickYear).toBe(2027);
    expect(next.techEras).toContain('ai_tools_common');
    const economy = first.economies.US;
    expect(tickEconomy('US', economy, 2027, first.seed)).toEqual(tickEconomy('US', economy, 2027, first.seed));
  });
});

describe('planner and progression', () => {
  it('keeps 24 hours with school and a later full-time fixed block while enforcing minimums', () => {
    const school = createPlanner(13);
    expect(plannerTotal(school)).toBe(24);
    expect(constraintsHold(school)).toBe(true);
    const beforeFixed = structuredClone(school.fixedBlocks);
    const adjusted = setPlannerHours(setPlannerHours(school, 'sleep', 2), 'daily', 0);
    expect(plannerTotal(adjusted)).toBe(24);
    expect(adjusted.hours.sleep).toBeGreaterThanOrEqual(task05.planner.sleepMinimum);
    expect(adjusted.hours.daily).toBeGreaterThanOrEqual(task05.planner.dailyMinimum);
    expect(adjusted.fixedBlocks).toEqual(beforeFixed);
    const working = createPlanner(30, 'Balanced', [{ id: 'full_time_job', label: 'Full-time job', hours: task05.planner.fullTimeJobHours, locked: true }]);
    expect(constraintsHold(working)).toBe(true);
    expect(plannerTotal(working)).toBe(24);
    expect(working.fixedBlocks[0].hours).toBe(9);
  });

  it('converts planner hours to action points, builds and recovers sleep debt, and applies stress and health effects', () => {
    const balanced = createPlanner(13);
    expect(actionPoints(balanced).study).toBe(balanced.hours.study * task05.planner.apPerDailyHour);
    const shortSleep = setPlannerHours(balanced, 'sleep', 4);
    const stressed = plannerMonthlyEffects(shortSleep, 15, life.initial, 0, .01);
    expect(stressed.sleepDebt).toBeGreaterThan(0);
    expect(stressed.changes.stress).toBeGreaterThan(0);
    expect(stressed.causes).toContain('short_on_sleep');
    const goodSleep = setPlannerHours(balanced, 'sleep', 10);
    const recovered = plannerMonthlyEffects(goodSleep, 15, life.initial, stressed.sleepDebt);
    expect(recovered.sleepDebt).toBeLessThan(stressed.sleepDebt);
  });

  it('rebalances a changed schedule, saves its notice, and can reduce rest time', () => {
    const plan = createPlanner(13);
    const adjusted = setPlannerHours(plan, 'rest', .5);
    expect(adjusted.hours.rest).toBe(.5);
    const fixed = { id: 'job', label: 'Part-time job', hours: task05.planner.partTimeJobHours, locked: true as const };
    const working = withFixedBlocks(adjusted, [...adjusted.fixedBlocks, fixed]);
    expect(constraintsHold(working)).toBe(true);
    expect(working.fixedBlocks.at(-1)).toEqual(fixed);
    const save = createLife(16, false, { countryId: 'JP' });
    save.ageMonths = 13 * life.monthsPerYear;
    enroll(save);
    syncPlannerSchedule(save);
    expect(save.plannerNotice).toBe(true);
    expect(decodeSave(save)?.plannerNotice).toBe(true);
    expect(constraintsHold(save.planner)).toBe(true);
    expect(schoolDisplayName(save)).toMatch(/Lower secondary|Homeschool/);
    expect(schoolGradeName(save)).toBe('Grade 8');
    save.stats.energy = 0;
    save.actionPoints.study = 1;
    expect(homeworkAvailable(save, 'Math')).toBe(true);
  });

  it('clamps stats, follows age curves, and grows skills and traits through diminishing gains', () => {
    expect(changeStats(life.initial, { health: 1, energy: -1 })).toMatchObject({ health: 1, energy: 0 });
    expect(ageCurve('looks', 120)).toBeLessThan(ageCurve('looks', 18));
    expect(ageCurve('fitness', 120)).toBeLessThan(ageCurve('fitness', 18));
    expect(driftStats(life.initial, createStatBaseline(life.initial, 'rich'), 65).health).toBeGreaterThanOrEqual(0);
    const state = createTraits(2, 'curious');
    const grown = addTraitXp(state, 'curious', 1, 'practice');
    expect(grown.curious.score).toBeGreaterThan(state.curious.score);
    expect(grown.curious.reasons[0]).toBe('practice');
    expect(modifies(.5, 'opportunity', { ...state, ambitious: { ...state.ambitious, score: 100 } })).toBeGreaterThan(.5);
    expect(skillGain(90, 1) - 90).toBeLessThan(skillGain(10, 1) - 10);
    expect(traits.length).toBe(24);
  });

  it('unlocks registered features and marks them seen per life', () => {
    expect(unlockedFeatures(12).some((feature) => feature.id === 'planner')).toBe(false);
    expect(unlockedFeatures(13).some((feature) => feature.id === 'planner')).toBe(true);
    const seen = markFeatureSeen({}, 'planner');
    expect(seen.planner).toBe(true);
    expect(featureRegistry.life_log.hint.length).toBeGreaterThan(0);
  });
});

describe('life actions, migration, and platform settings', () => {
  it('makes month and year time scales produce identical monthly outcomes', () => {
    const month = createLife(887, false);
    month.ageMonths = 13 * life.monthsPerYear;
    enroll(month);
    const year = structuredClone(month);
    month.timeScale = 'month'; year.timeScale = 'year';
    expect(monthsPerTurn(month)).toBe(1);
    expect(monthsPerTurn(year)).toBe(12);
    for (let count = monthsPerTurn(year); count > 0; count--) {
      Object.assign(year, finishPending(advanceMonth(year)));
    }
    for (let count = life.monthsPerYear; count > 0; count -= monthsPerTurn(month)) Object.assign(month, finishPending(advanceMonth(month)));
    year.timeScale = 'month';
    expect(year).toEqual(month);
    expect(year.yearSummaries['13']).toBeTruthy();
  });

  it('holds story outcomes steady after the age cap and caps calendar data at 120', () => {
    const save = createLife(25, false);
    save.ageMonths = endingMonth;
    expect(advanceMonth(save)).toBe(save);
    save.flags.keepPlaying = true;
    expect(advanceMonth(save)).toEqual({ ...save, ageMonths: endingMonth + 1 });
    save.ageMonths = task05.dataAgeCap * life.monthsPerYear;
    expect(advanceMonth(save)).toBe(save);
  });

  it('spends planner points for age-13 activities and social actions without using the childhood energy gate', () => {
    const save = createLife(72, false);
    save.ageMonths = 13 * life.monthsPerYear;
    save.planner = createPlanner(13);
    save.actionPoints = actionPoints(save.planner);
    save.stats.energy = 0;
    const hobby = activities.find((item) => item.id === 'hobby')!;
    const next = doActivity(save, hobby);
    expect(next).not.toBe(save);
    expect(next.actionPoints.study).toBe(save.actionPoints.study - task05.planner.actionPointCost);
    const parent = save.people.find((person) => person.id === 'mother' || person.id === 'father')!;
    save.actionPoints.family = 1;
    const social = socialActions.find((item) => item.id === 'cuddle')!;
    const talked = interact(save, parent.id, social);
    expect(talked.actionPoints.family).toBe(.5);
  });

  it('keeps causes on life-feed rows and migrates v1/v2 saves while recovering corrupted saves', () => {
    const save = createLife(21, false);
    record(save, 'A sample journal note.', ['short_on_sleep']);
    expect(save.feed[0].causes?.[0].id).toBe('short_on_sleep');
    const v2 = { ...structuredClone(save), version: 2, country: undefined, world: undefined, planner: undefined };
    const migrated = decodeSave(v2)!;
    expect(migrated.version).toBe(7);
    expect(migrated.name).toBe(save.name);
    expect(migrated.people.map((person) => person.name)).toEqual(save.people.map((person) => person.name));
    const v1 = decodeSave({ version: 1, seed: 7, age: 2, momentsLeft: 4, temperament: 'calm', mind: 'typical', settings: { sound: true } });
    expect(v1?.ageMonths).toBe(30);
    expect(decodeSave({ ...save, seed: Number.NaN })).toBeUndefined();
    expect(decodeSave({ ...save, country: { id: '??' } as unknown as Country })?.country.id).not.toBe('??');
  });

  it('keeps simulated saves small, enforces the free slot rule, and never gates businesses', () => {
    let save = createLife(39, false);
    while (save.ageMonths < endingMonth) {
      save = finishPending(advanceMonth(save));
      if (save.ageMonths < endingMonth) save.flags.keepPlaying = true;
    }
    expect(save.feed.length).toBeLessThanOrEqual(300);
    expect(Buffer.byteLength(JSON.stringify(save))).toBeLessThan(task05.simulation.saveSizeLimit);
    setPaid(false);
    expect(isPaid()).toBe(false);
    expect(slotLimit()).toBe(3);
    expect(canCreateLife(2)).toBe(true);
    expect(canCreateLife(3)).toBe(false);
    expect(businessAllowed()).toBe(true);
  });

  it('applies and persists accessibility choices globally', () => {
    const enabled = new Set<string>();
    const root = {
      dataset: {} as DOMStringMap,
      classList: { toggle: (name: string, value: boolean) => value ? enabled.add(name) : enabled.delete(name) },
    } as unknown as Pick<HTMLElement, 'dataset' | 'classList'>;
    applyAccessibilitySettings(root, { textSize: 'large', highContrast: true, colourBlindSafe: true, reduceMotion: true, reduceFlashing: true });
    expect(root.dataset.textSize).toBe('large');
    expect([...enabled]).toEqual(expect.arrayContaining(['high-contrast','colour-blind-safe','reduce-motion','reduce-flashing']));
  });
});
