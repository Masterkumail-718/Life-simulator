import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { life, task05 } from '../src/config';
import { countries } from '../src/data/countries';
import { events } from '../src/data/events';
import { createLife, advanceMonth, resolveEvent, activityLock, doActivity, bond } from '../src/life';
import { createPlanner, setPlannerHours, plannerCategories, constraintsHold } from '../src/sim/planner';
import { autoChoice, autoplayActivity, automaticChild, parentLock, doParent } from '../src/childhood';
import { activities } from '../src/data/activities';
import { parentActivities } from '../src/data/childhood';
import { schoolActions } from '../src/data/campus';
import { campusLock, doCampus } from '../src/campus';

const option = (name, fallback) => {
  const index = process.argv.indexOf(name);
  return index < 0 ? fallback : Number(process.argv[index + 1]);
};
const lives = Math.max(1, Math.min(100_000, option('--lives', task05.simulation.defaultLives)));
const firstSeed = option('--seed', 1) >>> 0;
const random01 = (seed, index) => {
  let value = (seed + Math.imul(index + 1, 0x9e3779b9)) | 0;
  value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
  value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
  return ((value ^ (value >>> 15)) >>> 0) / 0x100000000;
};
const blankStats = () => Object.fromEntries([...Object.keys(life.initial), 'bond'].map((key) => [key, []]));
const statsAt12 = blankStats();
const statsAt18 = blankStats();
const births = new Map();
const wealthByRegion = new Map();
const sleepDebtIncidence = { default: { lives: 0, any: 0 }, random: { lives: 0, any: 0 } };
let repeatPercentTotal = 0;
let plannerChecks = 0;
let plannerViolations = 0;
let maximumSaveBytes = 0;
const lineCounts = new Map();
const repeatsByAge = new Map();
const started = performance.now();

function resolvePending(save) {
  let next = save;
  while (next.pending.length) {
    const event = events.find((item) => item.id === next.pending[0]);
    if (!event) { next = { ...next, pending: next.pending.slice(1) }; continue; }
    next = resolveEvent(next, event, event.choices ? autoChoice(next, event.choices.length) : undefined);
  }
  return next;
}

function capture(target, save) {
  for (const key of Object.keys(target)) target[key].push(key === 'bond' ? bond(save) : save.stats[key]);
}

function makeRandomPlan(seed) {
  let plan = createPlanner(13);
  let index = 50;
  for (const category of plannerCategories.filter((item) => item !== 'sleep')) {
    plan = setPlannerHours(plan, category, random01(seed, index++) * 12);
  }
  const sleep = task05.planner.sleepMinimum + random01(seed, index) * (task05.planner.sleepNeed.teen[1] - task05.planner.sleepMinimum);
  return setPlannerHours(plan, 'sleep', sleep);
}

for (let index = 0; index < lives; index++) {
  const seed = (firstSeed + index) >>> 0;
  const randomPlan = index % 2 === 1;
  let save = createLife(seed, false);
  const country = countries.find((item) => item.id === save.country.id);
  births.set(country.id, (births.get(country.id) ?? 0) + 1);
  const regionBand = wealthByRegion.get(country.region) ?? Object.fromEntries(task05.wealthBands.map((band) => [band, 0]));
  regionBand[save.wealthBand]++;
  wealthByRegion.set(country.region, regionBand);
  let hadDebt = false;

  while (save.ageMonths < life.finalAge * life.monthsPerYear) {
    const previousTotal = save.journal.total;
    const previousUsed = new Set(save.journal.used);
    if (!automaticChild(save)) {
      const available = activities.filter((activity) => !activityLock(save, activity));
      const activity = autoplayActivity(save, available);
      if (activity) save = doActivity(save, activity);
      const guardians = save.people.filter((person) => ['mother', 'father', 'grandparent'].includes(person.id));
      const parent = guardians[index % Math.max(1, guardians.length)];
      const parentChoices = parentActivities.filter((item) => parent && !parentLock(save, item, parent));
      const parentAction = parentChoices[Math.floor(random01(seed, 2000 + save.ageMonths) * Math.max(1, parentChoices.length))];
      if (parent && parentAction) save = doParent(save, parent.id, parentAction);
      const school = save.child.school;
      if (school?.campus) {
        const peers = school.campus.classmates.map((id) => save.people.find((person) => person.id === id)).filter((person) => person !== undefined);
        const peer = peers[Math.floor(random01(seed, 3000 + save.ageMonths) * Math.max(1, peers.length))];
        const choices = schoolActions.filter((item) => item.target === 'peer' && !campusLock(save, item, peer));
        const action = choices[Math.floor(random01(seed, 4000 + save.ageMonths) * Math.max(1, choices.length))];
        if (action && peer) save = doCampus(save, action, peer.id);
      }
    }
    save = resolvePending(save);
    save = advanceMonth(save);
    save = resolvePending(save);
    if (randomPlan && save.ageMonths === task05.planner.unlockAge * life.monthsPerYear) save.planner = makeRandomPlan(seed);
    if (save.ageMonths >= task05.planner.unlockAge * life.monthsPerYear) {
      plannerChecks++;
      if (!constraintsHold(save.planner)) plannerViolations++;
      if (save.sleepDebt > 0) hadDebt = true;
    }
    const added = save.journal.total - previousTotal;
    for (const entry of save.feed.slice(0, Math.max(0, added))) {
      const item = lineCounts.get(entry.text) ?? { count: 0, repeats: 0 };
      item.count++;
      if (previousUsed.has(entry.id)) {
        item.repeats++;
        const age = Math.floor(entry.month / life.monthsPerYear);
        repeatsByAge.set(age, (repeatsByAge.get(age) ?? 0) + 1);
      }
      lineCounts.set(entry.text, item);
    }
    if (save.ageMonths === 12 * life.monthsPerYear) capture(statsAt12, save);
    maximumSaveBytes = Math.max(maximumSaveBytes, Buffer.byteLength(JSON.stringify(save)));
  }
  capture(statsAt18, save);
  const cohort = randomPlan ? 'random' : 'default';
  sleepDebtIncidence[cohort].lives++;
  if (hadDebt) sleepDebtIncidence[cohort].any++;
  repeatPercentTotal += save.journal.total ? save.journal.repeats / save.journal.total * 100 : 0;
  maximumSaveBytes = Math.max(maximumSaveBytes, Buffer.byteLength(JSON.stringify(save)));
  if (lives >= 100 && (index + 1) % 100 === 0) console.log(`Simulated ${index + 1}/${lives} lives`);
}

function summarize(source) {
  return Object.entries(source).map(([key, values]) => {
    const mean = values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);
    const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / Math.max(1, values.length);
    return `| ${key} | ${(mean * 100).toFixed(1)} | ${(Math.sqrt(variance) * 100).toFixed(1)} |`;
  }).join('\n');
}

const totalPopulation = countries.reduce((sum, country) => sum + country.populationMillions, 0);
const included = countries.filter((country) => lives * country.populationMillions / totalPopulation >= 5);
let chiSquare = 0;
for (const country of included) {
  const expected = lives * country.populationMillions / totalPopulation;
  const observed = births.get(country.id) ?? 0;
  chiSquare += (observed - expected) ** 2 / expected;
}
const degrees = Math.max(1, included.length - 1);
const samplingLimit = degrees + 4 * Math.sqrt(2 * degrees);
const populationPass = chiSquare <= samplingLimit;
const repeatPercentage = repeatPercentTotal / lives;
const sizePass = maximumSaveBytes < task05.simulation.saveSizeLimit;
const elapsed = ((performance.now() - started) / 1000).toFixed(2);
const countryRows = [...births.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)
  .map(([id, count]) => {
    const country = countries.find((item) => item.id === id);
    return `| ${country.name} | ${(country.populationMillions / totalPopulation * 100).toFixed(2)}% | ${(count / lives * 100).toFixed(2)}% | ${count} |`;
  }).join('\n');
const regionRows = [...wealthByRegion.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([region, bands]) => {
  const count = task05.wealthBands.reduce((sum, band) => sum + bands[band], 0);
  return `| ${region} | ${count} | ${task05.wealthBands.map((band) => `${band} ${(bands[band] / count * 100).toFixed(1)}%`).join(' · ')} |`;
}).join('\n');
const sleepRows = Object.entries(sleepDebtIncidence).map(([key, result]) =>
  `| ${key} | ${result.any}/${result.lives} (${(result.any / Math.max(1, result.lives) * 100).toFixed(1)}%) |`).join('\n');
const ageRepeatRows = [...repeatsByAge.entries()].sort((a, b) => a[0] - b[0]).map(([age, count]) => `| ${age} | ${count} |`).join('\n');
const repeatedExamples = [...lineCounts.entries()].filter(([, value]) => value.repeats > 0).sort((a, b) => b[1].repeats - a[1].repeats).slice(0, 12)
  .map(([line, value]) => `| ${line.replaceAll('|', '\\|')} | ${value.repeats} |`).join('\n');
const report = `# Task 05 simulation report

- Lives: ${lives}
- Seed range: ${firstSeed}–${(firstSeed + lives - 1) >>> 0}
- Runtime: ${elapsed}s
- Population sampling chi-square: ${chiSquare.toFixed(1)} / ${degrees} df (limit ${samplingLimit.toFixed(1)}) — ${populationPass ? 'within sampling error' : 'outside expected sampling range'}
- Repeat feed lines: ${repeatPercentage.toFixed(2)}% (limit ${task05.simulation.repeatedFeedLimit}%)
- Planner constraint violations: ${plannerViolations}/${plannerChecks}
- Largest serialized save: ${maximumSaveBytes} bytes (limit ${task05.simulation.saveSizeLimit})

## Birth distribution

| Country | Population share | Simulated share | Lives |
|---|---:|---:|---:|
${countryRows}

## Wealth bands by region

| Region | Lives | Observed share within the region |
|---|---:|---|
${regionRows}

## Stat averages and spread

Values use the internal 0–1 stat scale, shown here as 0–100. Spread is population standard deviation.

| Stat | Age 12 average | Age 12 spread |
|---|---:|---:|
${summarize(statsAt12)}

| Stat | Age 18 average | Age 18 spread |
|---|---:|---:|
${summarize(statsAt18)}

## Sleep debt

| Planner | Lives with any sleep debt by age 18 |
|---|---:|
${sleepRows}

## Repeat-line breakdown

| Age | Repeated entries |
|---:|---:|
${ageRepeatRows}

| Repeated line | Reuses |
|---|---:|
${repeatedExamples}
`;

console.log(report);
if (!process.argv.includes('--no-report')) {
  await mkdir(resolve(process.cwd(), 'reports'), { recursive: true });
  await writeFile(resolve(process.cwd(), 'reports/sim.md'), report, 'utf8');
  console.log('Report written to reports/sim.md');
}
if (!populationPass || repeatPercentage >= task05.simulation.repeatedFeedLimit || plannerViolations !== 0 || !sizePass) process.exitCode = 1;
