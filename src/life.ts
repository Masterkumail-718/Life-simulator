import {migrateCareer,prepare} from './profession';
import {trainingMonth} from './training';
import { leisure, clamp, life, type Mood, type Personality, type Stats } from './config';
import { activities, foods, type Activity } from './data/activities';
import { events, feedText, type LifeEvent } from './data/events';
import { canTarget, family, isCampus, isExtraSibling, isSibling, responses, type PersonId, type SiblingId, type SocialAction } from './data/family';

import { childhood, task04, task05 } from './config';
import { childhoodMonth, connections, freshChild, illnessSurcharge, subjects, type Child } from './childhood';
import { describe, tokens } from './data/descriptions';
import { appendLine, appeared, archiveLines, chooseLine, eventVariants, freshJournal, lineId, queueNext, quietLine, updateFavourites, type Journal } from './journal';
import { routineLines } from './data/journal';
import { freshBaby, type BabyState } from './baby';
import { campusMonth, syncCampus, updateBestFriend, type SchoolSocial } from './campus';
import type { Country, WealthBand } from './data/countries';
import { chooseName, chooseSurname, combineName, namePools } from './data/names/pools';
import { createWorld, advanceWorldMonth, type WorldState } from './sim/world';
import { chooseBirthCountry, generateLanguages, rollWealth, type LanguageFluency } from './sim/birth';
import { fitSchedule, createPlanner, plannerMonthlyEffects, plannerCategories, constraintsHold, withFixedBlocks, actionPoints, type PlannerState, type PlannerPoints, type FixedBlock } from './sim/planner';
import { createTraits, addTraitXp, type TraitState, type TraitId } from './data/traits';
import { freshSkills, type SkillState, type SkillId } from './data/skills';
import { createStatBaseline, driftStats } from './sim/stats';
import type { FeatureSeen } from './sim/features';
import { gradeLabelForAge, schoolTemplates, stageForAge } from './data/schoolTemplates';
import { festivalEventsForMonth } from './data/culture';
import { countries } from './data/countries';
import { modifies, traitActionMap, type TraitContext } from './data/traits';
import { skillForActivity, skillForSocial, skillGain } from './data/skills';

import { blocks as teenBlocks } from './teenLife';
import {guardianMonth,freshMoney,prices,interest,rounded,loan,type Money} from './money';
import {freshWork,workBlocks,workMonth,type Work} from './work';
import {freshUniversity,universityMonth,universityBlocks,type University} from './university';
import { freshTeen, teenMonth, type Teen } from './teen';
import { teens } from './config';
import { schoolCopy } from './data/subjects';
export type Person = {
  id: PersonId;
  name: string;
  personality: Personality;
  ageAtArrival: number;
  arrivalMonth: number;
  closeness: number;
  lastInteraction: number;
  actions: Partial<Record<SocialAction['id'], number>>;
  schoolSocial?: SchoolSocial;
  job?: string;
  kin?:'niece'|'nephew';
  gender?: 'male' | 'female' | 'neutral';
  oftenHome?: boolean;
  inheritedStats?: Stats;
};

export type FamilyProfile = {
  siblingCount: number;
  grandparentsPresent: boolean;
  singleParent: boolean;
  schoolTypes: ('public' | 'private' | 'elite' | 'homeschool')[];
  tutorChance: number;
  housingType: number;
  parentOftenHomeChance: number;
  opportunityMultiplier: number;
};

export type YearSnapshot = { stats: Stats; relationships: Record<string, number>; milestones: string[] };
export type YearSummary = { stats: Partial<Record<keyof Stats, 'up' | 'down'>>; closer: string[]; distant: string[]; milestones: string[] };

import {homeMonth} from './household';
import {b as marriageText} from './data/marriage';
import {relations as relationConfig} from './config';
import {freshRelations,relationMonth,migratePartner,type Relations} from './relationships';
import {freshFamily,familyMonth} from './children';
import {tags as legacyTags} from './data/legacy';
import {legacy as familyRules} from './config';
import {freshLegacy} from './legacy';
import {freshHealth,healthMonth,renewSpecialistCare} from './health';
import {clearShortfall} from './money';
import {byKey as jobCatalog} from './data/careers';
import {freshExtra,worldMonth,birthPet} from './worldLife';
import {freshMarket,marketMonth} from './market';
import {restoreStage} from './businessGrowth';
import {type Firm,businessBlocks,businessMonth} from './business';
import {freshLater,laterBlocks,laterMonth} from './later';
export type Save = {
  extra:ReturnType<typeof freshExtra>;
  market:ReturnType<typeof freshMarket>;
  firms:Firm[];
  later:ReturnType<typeof freshLater>;
  wellness:ReturnType<typeof freshHealth>;
  legacy:ReturnType<typeof freshLegacy>;
  family:ReturnType<typeof freshFamily>;
  relations:Relations;
  degree?:import('./degree').Degree;
  degrees:import('./degree').Degree[];
  money:Money;
  cash:number;
  work:Work;
  university:University;
  references:number;
  debtTotal:number;
  gpa:number;
  teen: Teen;
  version: number;
  seed: number;
  name: string;
  temperament: keyof typeof life.temperaments;
  mind: keyof typeof life.minds;
  mindProfileState: 'unnoticed' | 'suspected' | 'assessed' | 'diagnosed' | 'supported';
  ageMonths: number;
  stats: Stats;
  statBaseline: Stats;
  skills: SkillState;
  traits: TraitState;
  people: Person[];
  feed: { month: number; text: string; id?: string; causes?: { id: string; person?: string }[] }[];
  flags: { firstRain: boolean; keepPlaying: boolean };
  settings: { sound: boolean; autoplay?: boolean };
  pending: LifeEvent['id'][];
  randomIndex: number;
  lastRest: number;
  previousAction: string;
  repeats: number;
  favoriteFood?: string;
  child: Child;
  baby: BabyState;
  journal: Journal;
  country: Country;
  wealthBand: WealthBand;
  familyName: string;
  familyProfile: FamilyProfile;
  languages: LanguageFluency[];
  world: WorldState;
  timeScale: 'month' | 'year';
  planner: PlannerState;
  plannerNotice?: boolean;
  sleepDebt: number;
  actionPoints: PlannerPoints;
  featureSeen: FeatureSeen;
  pendingCauses: string[];
  yearStart: YearSnapshot;
  yearSummaries: Record<string, YearSummary>;
};

export const statNames = Object.keys(life.initial) as (keyof Stats)[];
export const endingMonth = task05.maxAge * life.monthsPerYear;
type ActivityTuning = { minAge: number; energyCost: number; changes: Partial<Stats>; chance?: number };
type EventTuning = { minAge?: number; weight?: number; changes?: Partial<Stats>; repeatChanges?: Partial<Stats>; closeness?: number };

export const yearsAt = (month: number) => Math.floor(month / life.monthsPerYear);
export const displayMonth = (month: number) => Math.min(month, endingMonth);
export const personAge = (person: Person, month: number) => person.ageAtArrival + yearsAt(month - person.arrivalMonth);
export const schoolGradeName = (save: Save) => {
  const grade = save.child.school?.grade ?? -1;
  return gradeLabelForAge(save.country.schoolTemplate, yearsAt(save.ageMonths), Math.max(0, grade));
};
export function schoolDisplayName(save: Save) {
  const school = save.child.school;
  if (!school) return '';
  if (school.mode === 'home') return school.name;
  const stage = stageForAge(save.country.schoolTemplate, yearsAt(save.ageMonths));
  if (!stage || stage.id === 'tertiary') return school.name;
  const suffix = school.name.split(' · ').at(-1) ?? school.name;
  const prefix = school.schoolType === 'private' ? 'Independent ' : school.schoolType === 'elite' ? 'Selective ' : '';
  return `${prefix}${stage.name} · ${suffix}`;
}
export const developmentStage = (save: Save) => task05.lifeStages.find((stage) => yearsAt(save.ageMonths) <= stage.end) ?? task05.lifeStages.at(-1)!;
export const monthsPerTurn = (save: Save) => developmentStage(save).autoPlay || save.timeScale === 'month' ? 1 : life.monthsPerYear;
export const bond = connections;
export const points = (amount: number) => Math.round(amount * life.points);
export const requiresEnding = (save: Save) => save.ageMonths >= endingMonth && !save.flags.keepPlaying;

export function changeStats(stats: Stats, changes: Partial<Stats>): Stats {
  const result = { ...stats };
  for (const name of statNames) result[name] = clamp(stats[name] + (changes[name] ?? 0));
  return result;
}

export function recordVariants(save: Save, lines: readonly string[], context?: Record<string, string>) {
  const text = chooseLine(save, lines, roll(save), context);
  if (text) record(save, text);
}

export function record(save: Save, text: string, causes = save.pendingCauses) {
  if (appendLine(save, text, undefined, causes) && causes.length) save.pendingCauses = [];
}

function random(seed: number, index: number) {
  // Stable 32-bit hash. Persisting the index makes reloads deterministic.
  let bits = (seed + Math.imul(index + 1, 0x9e3779b9)) | 0;
  bits = Math.imul(bits ^ (bits >>> 16), 0x21f0aaad);
  bits = Math.imul(bits ^ (bits >>> 15), 0x735a2d97);
  return ((bits ^ (bits >>> 15)) >>> 0) / 0x100000000;
}

export function roll(save: Save) {
  return random(save.seed, save.randomIndex++);
}

function pick<T>(items: readonly T[], value: number): T {
  return items[Math.floor(value * items.length)];
}

function weighted<T>(items: readonly T[], weight: (item: T) => number, value: number): T | undefined {
  let target = value * items.reduce((sum, item) => sum + weight(item), 0);
  for (const item of items) {
    target -= weight(item);
    if (target < 0) return item;
  }
}

export function addPerson(save: Save, id: keyof typeof family | SiblingId) {
  const slot = life.family.slots[isExtraSibling(id) ? 'sibling' : id];
  const used = new Set([save.name, ...save.people.map((person) => person.name)]);
  const [minAge, maxAge] = slot.age;
  const personality = weighted(Object.keys(life.family.personalities) as Personality[],
    (name) => life.family.personalities[name], roll(save))!;
  const gender = id === 'mother' ? 'female' : id === 'father' ? 'male' : 'neutral';
  const pool = save.country.namePool;
  const sameFamily = !isCampus(id) && !['friend', 'teacher', 'classmate1', 'classmate2', 'classmate3', 'classmate4'].includes(id);
  const givenName = chooseName(pool, gender, roll(save));
  const drawnSurname = chooseSurname(pool, roll(save));
  const surname = sameFamily && namePools[pool].surnameStyle === 'shared' ? save.familyName : drawnSurname;
  let name = combineName(givenName, surname);
  for (let attempt = 0; used.has(name) && attempt < 12; attempt++) {
    const alternative = chooseName(pool, gender === 'neutral' ? (attempt % 2 ? 'female' : 'male') : gender, roll(save));
    name = combineName(alternative, surname);
  }
  const parentJobs = ['teacher', 'shop owner', 'cook', 'nurse', 'driver', 'builder', 'artist', 'office worker', 'farmer', 'mechanic'];
  const parentTraits: Partial<Record<Personality, TraitId[]>> = {
    loving: ['kind', 'empathetic'], strict: ['disciplined', 'cautious'], busy: ['ambitious', 'restless'],
    playful: ['funny', 'social'], calm: ['calm', 'patient'], anxious: ['cautious', 'patient'],
  };
  if (id === 'mother' || id === 'father') {
    for (const trait of parentTraits[personality] ?? []) save.traits = addTraitXp(save.traits, trait, .22, `family:${personality}`);
  }
  save.people.push({
    id, personality, name,
    ageAtArrival: (id.startsWith('classmate') ? yearsAt(save.ageMonths) : minAge + Math.floor(roll(save) * (maxAge - minAge + 1))), arrivalMonth: save.ageMonths,
    closeness: slot.closeness, lastInteraction: save.ageMonths, actions: {}, gender,
    ...(id === 'mother' || id === 'father' ? { job: pick(parentJobs, roll(save)), oftenHome: roll(save) < save.familyProfile.parentOftenHomeChance,
      inheritedStats: Object.fromEntries(statNames.map((stat, index) => [
        stat, clamp(life.initial[stat] + (random(save.seed, -200 - index - (id === 'father' ? statNames.length : 0)) - .5) * task05.statDrift.parentSpread),
      ])) as Stats } : {}),
  });
}

export function createLife(seed: number, sound: boolean, options: { countryId?: string; wealthBand?: WealthBand } = {}): Save {
  const temperament = weighted(Object.keys(life.temperaments) as Save['temperament'][],
    (key) => life.temperaments[key].weight, random(seed, 0))!;
  const mind = weighted(Object.keys(life.minds) as Save['mind'][],
    (key) => life.minds[key].weight, random(seed, 1))!;
  const country = countries.find((item) => item.id === options.countryId) ?? chooseBirthCountry(random(seed, 3));
  const wealthBand = task05.wealthBands.includes(options.wealthBand as WealthBand) ? options.wealthBand! : rollWealth(country, random(seed, 4));
  const familyName = chooseSurname(country.namePool, random(seed, 6));
  const givenName = chooseName(country.namePool, 'neutral', random(seed, 5));
  const effect = task05.wealthEffects[wealthBand];
  const stats = { ...changeStats(life.initial, life.temperaments[temperament].initial), health: clamp(life.initial.health + effect.health), stress: clamp(life.initial.stress + effect.stress) };
  const statBaseline = createStatBaseline(stats, wealthBand, life.temperaments[temperament].drift);
  let languageIndex = 8;
  const languages = generateLanguages(country, () => random(seed, languageIndex++));
  const siblings = Math.max(0, Math.min(4, Math.floor(country.fertilityRate * (0.3 + random(seed, 7) * .7))));
  const singleParentChance = Math.min(.35, life.family.singleParentChance + (wealthBand === 'poor' ? .035 : wealthBand === 'rich' ? -.025 : 0));
  const familyProfile: FamilyProfile = {
    siblingCount: siblings,
    grandparentsPresent: random(seed, 8) < (country.norms.householdStyle === 'extended_common' ? .46 : country.norms.householdStyle === 'mixed' ? .26 : .12),
    singleParent: random(seed, 9) < singleParentChance,
    schoolTypes: [...effect.school, ...(schoolTemplates[country.schoolTemplate]?.homeschoolAllowed ? ['homeschool' as const] : [])],
    tutorChance: effect.tutor, housingType: effect.house, parentOftenHomeChance: effect.parentHome,
    opportunityMultiplier: effect.opportunity,
  };
  const planner = createPlanner(0);
  const traits = createTraits(seed, temperament);
  const wealthTrait: TraitId = wealthBand === 'poor' ? 'thrifty' : wealthBand === 'rich' ? 'ambitious' : wealthBand === 'middle' ? 'patient' : 'disciplined';
  const initialTraits = addTraitXp(traits, wealthTrait, .5, `wealth:${wealthBand}`);
  const save: Save = {
    extra:freshExtra(),market:freshMarket(),firms:[],later:freshLater(),wellness:freshHealth(),legacy:freshLegacy(),family:freshFamily(),relations:freshRelations(seed),money:freshMoney(),cash:0,work:freshWork(),degrees:[],university:freshUniversity(),debtTotal:0,references:0,gpa:0,teen:freshTeen(), version: life.version, seed, temperament, mind, mindProfileState: 'unnoticed', name: combineName(givenName, familyName), ageMonths: 0,
    stats, statBaseline, skills: freshSkills(), traits: initialTraits,
    people: [], feed: [], flags: { firstRain: false, keepPlaying: false }, settings: { sound },
    child: freshChild(), baby: freshBaby(), journal: freshJournal(), pending: [], randomIndex: 10, lastRest: 0, previousAction: '', repeats: 0,
    country, wealthBand, familyName,
    familyProfile, languages, world: createWorld(seed), timeScale: 'month', planner, sleepDebt: 0,
    actionPoints: { study: 0, family: 0, social: 0, hobbies: 0, free: 0 }, featureSeen: {}, pendingCauses: [],
    yearStart: { stats: { ...stats }, relationships: {}, milestones: [] }, yearSummaries: {},
  };
  const single = familyProfile.singleParent;
  const singleRole = pick(['mother', 'father'] as const, roll(save));
  if (!single || singleRole === 'mother') addPerson(save, 'mother');
  if (!single || singleRole === 'father') addPerson(save, 'father');
  if (familyProfile.siblingCount) addPerson(save, 'sibling');
  for (let index = 2; index <= familyProfile.siblingCount; index++) addPerson(save, `sibling-${index}`);
  if (familyProfile.grandparentsPresent) addPerson(save, 'grandparent');
  const parents = save.people.flatMap((person) => person.inheritedStats ? [person.inheritedStats] : []);
  const inherited = Object.fromEntries(statNames.map((stat) => [stat, parents.reduce((sum, parent) => sum + parent[stat], 0) / parents.length])) as Stats;
  save.statBaseline = createStatBaseline(stats, wealthBand, life.temperaments[temperament].drift, inherited);
  save.yearStart = yearSnapshot(save);
  save.child.milestoneDates = Object.fromEntries(Object.entries(childhood.milestones).map(([id, [min, max]], index) =>
    [id, min + Math.floor(random(seed, -2 - index) * (max - min + 1))]));
  let favouriteDraw = -43;
  updateFavourites(save, () => random(seed, favouriteDraw--));
  record(save, feedText.born, ['wealth_health_baseline']);
  birthPet(save);
  return save;
}

export function ageLock(minAge: number, save: Save) {
  return yearsAt(save.ageMonths) < minAge ? 'Age ' + minAge + '+' : '';
}

export function activityLock(save: Save, activity: Activity) {
  const rule = life.activity[activity.id];
  const age = yearsAt(save.ageMonths);
  if(age>leisure.limits[activity.id])return activity.label;
  return ageLock(rule.minAge, save)
    || (age >= task05.planner.unlockAge && save.actionPoints[activityPool(activity)] < task05.planner.actionPointCost ? 'More time needed' : '')
    || (age < task05.planner.unlockAge && save.child.sick && rule.energyCost >= childhood.illness.blockCost ? 'Rest first' : '')
    || (age < task05.planner.unlockAge && save.stats.energy < rule.energyCost + illnessSurcharge(save, rule.energyCost) ? 'Low energy' : '');
}

function activityPool(activity: Activity): keyof PlannerPoints {
  if (activity.category === 'Learn') return 'study';
  if (activity.category === 'Rest') return 'free';
  return 'hobbies';
}

function spendActionPoints(save: Save, pool: keyof PlannerPoints, amount = task05.planner.actionPointCost) {
  if (yearsAt(save.ageMonths) < task05.planner.unlockAge) return;
  save.actionPoints[pool] = Math.max(0, save.actionPoints[pool] - amount);
}

export function doActivity(save: Save, activity: Activity): Save {
  if (save.pending.length || requiresEnding(save) || activityLock(save, activity)) return save;
  const next = structuredClone(save);
  spendActionPoints(next, activityPool(activity));
  const rule: ActivityTuning = life.activity[activity.id];
  const mind: { weight: number } & Partial<Record<Mood | 'repeat' | 'routine' | 'interrupted', Partial<Stats>>> = life.minds[save.mind];
  const favorite = pick(activities.filter((item) => item.moods.includes('favorite')), random(save.seed, -1))?.id;
  const repeated = save.previousAction === activity.id;
  next.repeats = repeated ? save.repeats + 1 : 1;
  next.previousAction = activity.id;
  const loss = favorite === activity.id && mind.favorite ? life.interestRepeatLoss : life.repeatLoss;
  const scale = Math.max(life.repeatMinimum, 1 - Math.max(0, next.repeats - life.repeatThreshold) * loss);
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  const changes: Partial<Stats> = { energy: adult ? 0 : -rule.energyCost - illnessSurcharge(save, rule.energyCost) };
  for (const name of statNames) {
    const amount = rule.changes[name] ?? 0;
    changes[name] = (changes[name] ?? 0) + amount * (amount > 0 ? scale : 1);
    for (const mood of activity.moods) {
      if (mood !== 'favorite' || favorite === activity.id) changes[name] += mind[mood]?.[name] ?? 0;
    }
    if (repeated && next.repeats >= life.repeatThreshold) {
      changes[name] += (mind.repeat?.[name] ?? 0) + (mind.routine?.[name] ?? 0);
    }
    if (!repeated && save.repeats >= life.repeatThreshold) changes[name] += mind.interrupted?.[name] ?? 0;
  }
  next.stats = changeStats(save.stats, changes);
  if (activity.category === 'Rest') next.lastRest = next.ageMonths;
  if (activity.category === 'Learn') {
    next.child.readiness = clamp(next.child.readiness + childhood.parentGroups.learn.readiness);
    next.child.involvement = clamp(next.child.involvement + childhood.parentGroups.learn.readiness);
  }
  const description = describe(next, activity.id, activity.texts, roll(next));
  const context: TraitContext = activity.category === 'Learn' ? 'learning' : activity.category === 'Explore' ? 'opportunity' : 'patience';
  const discoveryChance = modifies((rule.chance ?? 0) * scale, context, next.traits);
  const trait = traitActionMap[activity.id];
  if (trait) {
    next.traits = addTraitXp(next.traits, trait, .35, `activity:${activity.id}`);
    next.pendingCauses = [...new Set([...next.pendingCauses, 'trait_influence'])].slice(0, 3);
  }
  const skill = skillForActivity(activity.id);
  if (skill) next.skills[skill] = skillGain(next.skills[skill], activity.category === 'Learn' ? .9 : .45);
  record(next, description);
  if (roll(next) < discoveryChance) {
    if (activity.findsFood && !next.favoriteFood) {
      next.favoriteFood = pick(foods, roll(next));
      record(next, feedText.food(next.favoriteFood));
      next.stats = changeStats(next.stats, life.discovery);
    } else if (activity.discovery) {
      recordVariants(next, [activity.discovery, ...eventVariants('the moment when ' + activity.discovery.replace(/\.$/, '').replace(/^You /, 'you '))]);
      next.stats = changeStats(next.stats, life.discovery);
    }
  }
  return next;
}

export function socialLock(save: Save, person: Person, action: SocialAction) {
  const rule = life.social[action.id];
  const used = person.actions[action.id];
  const pool = isHouseholdId(person.id) ? 'family' : 'social';
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  return ageLock(rule.minAge, save)
    || (used !== undefined && save.ageMonths - used < life.socialCooldown ? 'Next month' : '')
    || (adult && save.actionPoints[pool] < task05.planner.actionPointCost ? 'More time needed' : '')
    || (!adult && save.stats.energy < rule.energyCost ? 'Low energy' : '');
}

function isHouseholdId(id: string) { return isSibling(id) || ['mother', 'father', 'grandparent'].includes(id); }

export function interact(save: Save, id: PersonId, action: SocialAction): Save {
  const person = save.people.find((person) => person.id === id);
  if (!person || !canTarget(action, id) || save.pending.length
    || requiresEnding(save) || socialLock(save, person, action)) return save;

  const next = structuredClone(save);
  const pool = isHouseholdId(person.id) ? 'family' : 'social';
  spendActionPoints(next, pool);
  const target = next.people.find((person) => person.id === id)!;
  const rule = life.social[action.id];
  const response = life.response[person.personality];
  const changes: Partial<Stats> = rule.changes;
  const tantrum = action.id === 'tantrum';
  target.closeness = clamp(person.closeness + rule.closeness + (tantrum ? response.tantrumCloseness : response.closeness));
  target.lastInteraction = next.ageMonths;
  target.actions[action.id] = next.ageMonths;
  next.stats = changeStats(save.stats, {
    ...changes,
    energy: yearsAt(save.ageMonths) >= task05.planner.unlockAge ? 0 : -rule.energyCost,
    happiness: (changes.happiness ?? 0) + (tantrum ? response.tantrumHappiness : response.happiness),
  });
  const result = responses[person.personality][tantrum ? 'tantrum' : 'ordinary'];
  next.traits = addTraitXp(next.traits, traitActionMap[action.id] ?? (tantrum ? 'impulsive' : 'kind'), .25, `social:${action.id}`);
  const skill = skillForSocial(action.id);
  if (skill) next.skills[skill] = skillGain(next.skills[skill], .4);
  next.stats = changeStats(next.stats, { charisma: .002, ...(next.traits.social.score > 70 ? { happiness: .002 } : {}) });
  next.pendingCauses = [...new Set([...next.pendingCauses, 'trait_influence'])].slice(0, 3);
  record(next, action.text.replace('{name}', person.name) + ' ' + result);
  return next;
}

const siblings = (save: Save) => save.people.find((person) => isSibling(person.id));

const eventTuning = (key: string): EventTuning =>
  life.events[key as keyof typeof life.events] as EventTuning | undefined ?? {};

export function selectEvents(save: Save, count: number, rolls: readonly number[]) {
  const age = yearsAt(save.ageMonths);
  const festivals = festivalEventsForMonth(save.country.id, save.world.calendarMonth, save.world.gameYear)
    .filter((festival) => age <= festival.maxAge && save.journal.events[festival.id] !== save.ageMonths);
  const pool = events.filter((event) => {
    const tuning = eventTuning(event.id);
    return !event.festivalId && !event.chainOnly && !appeared(save, event.id)
      && (!event.schoolOnly || (!save.teen.dropped && Boolean(save.child.school)))
      && !ageLock(event.minAge ?? tuning.minAge ?? 0, save)
      && (event.maxAge === undefined || age <= event.maxAge)
      && (!event.requiresSibling || siblings(save))
      && (!event.birthdayOnly || save.ageMonths % life.monthsPerYear === 0)
      && !save.people.some((person) => person.id === event.addPerson);
  });
  const chosen: LifeEvent['id'][] = festivals.map((festival) => festival.id);
  for (const value of rolls.slice(0, count)) {
    const event = weighted(pool, (item) => {
      const tuning = eventTuning(item.id);
      const current = tuning.weight ?? (item.schoolOnly ? task04.text.schoolWeight : task04.text.defaultWeight);
      const context = item.traitContext ?? (item.schoolOnly ? 'learning' : 'opportunity');
      const traitFactor = modifies(.5, context, save.traits) / .5;
      const last = save.journal.events[item.id];
      return last !== undefined && save.ageMonths - last < task04.text.recentEventWindow
        ? current * task04.text.recentWeight * traitFactor : current * traitFactor;
    }, value);
    if (!event) break;
    chosen.push(event.id);
    pool.splice(pool.indexOf(event), 1);
  }
  return chosen;
}

function yearSnapshot(save: Save): YearSnapshot {
  return {
    stats: { ...save.stats },
    relationships: Object.fromEntries(save.people.map((person) => [person.id, person.closeness])),
    milestones: Object.keys(save.child.milestones),
  };
}

function completeYear(save: Save) {
  if (!save.ageMonths || save.ageMonths % life.monthsPerYear !== 0 || save.pending.length) return;
  const age = yearsAt(save.ageMonths) - 1;
  const key = String(age);
  if (save.yearSummaries[key]) return;
  const changes: YearSummary['stats'] = {};
  for (const stat of statNames) {
    const difference = save.stats[stat] - save.yearStart.stats[stat];
    if (Math.abs(difference) >= task05.yearSummary.statThreshold) changes[stat] = difference > 0 ? 'up' : 'down';
  }
  const closer: string[] = [];
  const distant: string[] = [];
  for (const person of save.people) {
    const prior = save.yearStart.relationships[person.id];
    if (prior === undefined || Math.abs(person.closeness - prior) < task05.yearSummary.relationshipThreshold) continue;
    (person.closeness > prior ? closer : distant).push(person.name);
  }
  save.yearSummaries[key] = {
    stats: changes,
    closer: closer.slice(0, 3),
    distant: distant.slice(0, 3),
    milestones: Object.keys(save.child.milestones).filter((id) => !save.yearStart.milestones.includes(id)),
  };
  save.yearStart = yearSnapshot(save);
}

function applyPlannerGrowth(save: Save) {
  const hours = save.planner.hours;
  const rates = task05.planner.rates;
  save.skills.education = skillGain(save.skills.education, hours.study * rates.studySkillPerHour);
  save.skills.fitness_sport = skillGain(save.skills.fitness_sport, hours.exercise * rates.exerciseSkillPerHour);
  save.skills.creative = skillGain(save.skills.creative, hours.hobbies * rates.hobbySkillPerHour);
  save.skills.performance = skillGain(save.skills.performance, hours.social * rates.socialSkillPerHour);
  const family = save.people.filter((person) => isHouseholdId(person.id));
  if (family.length && hours.family > 0) {
    for (const person of family) {
      const presence = person.oftenHome === false ? rates.awayFamilyWeight : 1;
      person.closeness = clamp(person.closeness + hours.family * rates.familyClosenessPerHour * presence / family.length);
      person.lastInteraction = save.ageMonths;
    }
    save.pendingCauses = [...new Set([...save.pendingCauses, 'family_time'])].slice(0, 3);
  }
  const friends = save.people.filter((person) => person.id === 'friend' || person.schoolSocial?.bonded);
  if (hours.social > 0) for (const friend of friends) {
    friend.closeness = clamp(friend.closeness + hours.social * rates.friendClosenessPerHour / friends.length);
    friend.lastInteraction = save.ageMonths;
  }
}

export function syncPlannerSchedule(save: Save, notice = true) {
  const age = yearsAt(save.ageMonths);
  const studying = age >= task05.planner.unlockAge && age < life.finalAge && Boolean(save.child.school) && !save.teen.dropped;
  const school = save.child.school?.mode === 'home' ? 'Learning at home' : 'School and travel';
  const stage = stageForAge(save.country.schoolTemplate, age);
  const hours = stage?.dailyHours ?? task05.planner.schoolHours;
  const blocks: FixedBlock[] = save.planner.fixedBlocks.filter((block) => !['school','homework','team','shift','campus','student-job','society','employment','counsel','elder','part','business'].includes(block.id));
  if (studying) blocks.unshift({ id: 'school', label: school, hours, locked: true });
  if (save.teen.homework && !save.teen.dropped && age < teens.final) blocks.push({id:'homework',hours:teens.grade.homeworkHours,label:schoolCopy.homework,locked:true});
  if(save.relations.session===save.ageMonths)blocks.push({id:'counsel',hours:relationConfig.marriage.session,label:marriageText.counsel,locked:true});
  blocks.push(...teenBlocks(save),...universityBlocks(save),...workBlocks(save),...laterBlocks(save),...businessBlocks(save));
  const fitted=fitSchedule(blocks);
  const old = save.planner.fixedBlocks;
  if (old.length === fitted.length && old.every((block, i) => block.id === fitted[i].id && block.hours === fitted[i].hours && block.label === fitted[i].label)) return;
  save.planner = withFixedBlocks(save.planner, fitted);
  save.plannerNotice = notice && age < life.finalAge;
}

export function advanceMonth(save: Save): Save {
  if (save.legacy.ending || save.pending.length || save.baby.card || save.ageMonths >= task05.dataAgeCap * life.monthsPerYear || requiresEnding(save)) return save;
  const next = structuredClone(save);
  if (save.ageMonths >= endingMonth) {
    next.ageMonths++;
    return next;
  }
  next.ageMonths++;
  next.world = advanceWorldMonth(save.world);
  if(next.legacy.guardian)guardianMonth(next);
  if(yearsAt(next.ageMonths)>=teens.senior){
    prices(next);
    if(yearsAt(save.ageMonths)<life.finalAge)next.money.savings=rounded(next.money.savings+interest(next));
  }
  next.previousAction = '';
  next.repeats = 0;
  const drift: Partial<Stats> = life.temperaments[save.temperament].drift;
  const changes = { ...drift, energy: life.monthlyEnergy + (drift.energy ?? 0), happiness: drift.happiness ?? 0 };
  if (next.ageMonths % life.monthsPerYear === 0 && next.ageMonths <= endingMonth) record(next, feedText.birthday(yearsAt(next.ageMonths)));
  updateFavourites(next, () => roll(next));

  for (const person of next.people) {
    if (!person.schoolSocial && next.ageMonths - person.lastInteraction > life.neglectGrace) {
      person.closeness = clamp(person.closeness - life.relationshipDecay);
    }
  }
  if (next.people.some((person) => (person.id === 'mother' || person.id === 'father') && person.closeness < life.lowCloseness)) {
    changes.happiness += life.lowClosenessEffect;
    if (!save.people.some((person) => (person.id === 'mother' || person.id === 'father') && person.closeness < life.lowCloseness)) {
      recordVariants(next, routineLines.distant);
    }
  }
  const missed = next.ageMonths - next.lastRest;
  if (missed === life.restWarningMonths) recordVariants(next, routineLines.tired);
  if (missed >= life.overtiredMonths && yearsAt(next.ageMonths) < task05.planner.unlockAge) {
    changes.happiness += life.overtiredEffect.happiness;
    changes.energy += life.overtiredEffect.energy;
    if (missed === life.overtiredMonths) recordVariants(next, routineLines.overtired);
  }
  next.stats = driftStats(changeStats(save.stats, changes), next.statBaseline, yearsAt(next.ageMonths));
  if (yearsAt(next.ageMonths) >= task05.planner.unlockAge) {
    if (yearsAt(save.ageMonths) < task05.planner.unlockAge) {
      next.planner = createPlanner(yearsAt(next.ageMonths));
      next.pendingCauses = ['planner_choice'];
    }
    syncPlannerSchedule(next, yearsAt(save.ageMonths) >= task05.planner.unlockAge);
    const localEconomy = next.world.economies[next.country.id];
    const recessionStress = localEconomy?.phase === 'recession' ? task05.world.recessionStress
      : localEconomy?.phase === 'slowdown' ? task05.world.slowdownStress : 0;
    const effects = plannerMonthlyEffects(next.planner, yearsAt(next.ageMonths), next.stats, next.sleepDebt, recessionStress);
    next.sleepDebt = effects.sleepDebt;
    next.actionPoints = effects.actionPoints;
    next.stats = changeStats(next.stats, effects.changes);
    if (next.child.school) for (const subject of subjects) {
      next.child.school.levels[subject] = clamp(next.child.school.levels[subject] + effects.studyGain);
    }
    applyPlannerGrowth(next);
    next.pendingCauses = [...new Set([...next.pendingCauses, ...effects.causes])].slice(0, 3);
    if (recessionStress > 0 && next.world.calendarMonth === 0) next.pendingCauses = [...new Set([...next.pendingCauses, 'economy_slowdown'])].slice(0, 3);
  }
  worldMonth(next);relationMonth(next);homeMonth(next);familyMonth(next);healthMonth(next);businessMonth(next);marketMonth(next);
  if(save.ageMonths>=life.finalAge*life.monthsPerYear){
    if(next.university.mode==='work')workMonth(next);
    else universityMonth(next);
    completeYear(next);
    trainingMonth(next);clearShortfall(next);renewSpecialistCare(next);laterMonth(next);
    return next;
  }
  const draw = roll(next);
  const count = life.eventCounts.findIndex((threshold) => draw < threshold);
  const rolls = Array.from({ length: count }, () => roll(next));
  const chain = next.journal.chain.find((entry) => entry.month <= next.ageMonths);
  next.pending = selectEvents(next, chain ? Math.min(count, 1) : count, rolls);
  if (chain) {
    next.pending.unshift(chain.id);
    next.journal.chain = next.journal.chain.filter((entry) => entry !== chain);
  }
  if (next.pending.includes('rain')) next.child.weather = { kind: 'rain', month: next.ageMonths };
  if (next.pending.includes('late')) next.child.parentAway = next.ageMonths;
  childhoodMonth(next);
  syncCampus(next);
  if(!next.teen.dropped) campusMonth(next);
  teenMonth(next);
  if (!next.pending.length && next.feed[0]?.month !== next.ageMonths) quietLine(next, roll(next));
  completeYear(next);
  trainingMonth(next);clearShortfall(next);renewSpecialistCare(next);laterMonth(next);
  return next;
}

export function resolveEvent(save: Save, event: LifeEvent, choice?: number): Save {
  if (save.pending[0] !== event.id) return save;
  const selected = choice === undefined ? undefined : event.choices?.[choice];
  if (event.choices && !selected) return save;

  const next = structuredClone(save);
  const trait = traitActionMap[selected?.tuning ?? event.id];
  if (trait) {
    next.traits = addTraitXp(next.traits, trait, .3, `event:${selected?.tuning ?? event.id}`);
    next.pendingCauses = [...new Set([...next.pendingCauses, 'trait_influence'])].slice(0, 3);
  }
  const tuning = eventTuning(selected?.tuning ?? event.id);
  const replayed = event.scene === 'first-rain' && next.flags.firstRain;
  const tone = selected?.tone ?? event.tone;
  next.stats = changeStats(save.stats, (replayed ? tuning.repeatChanges : tuning.changes) ?? (tone ? task04.text.effects[tone] : {}));
  next.journal.events[event.id] = next.ageMonths;
  queueNext(next, event.id);
  const school = next.child.school;
  if (event.schoolOnly && school) {
    school.levels.Language = clamp(school.levels.Language + task04.text.schoolGain);
    const peer = next.people.find((person) => person.id === school.bestFriend)
      ?? next.people.find((person) => school.campus?.classmates.includes(person.id));
    if (peer?.schoolSocial) {
      peer.schoolSocial.goodwill = clamp(peer.schoolSocial.goodwill + task04.text.eventGoodwill);
      peer.closeness = clamp(peer.closeness + task04.text.eventGoodwill / life.points);
      peer.lastInteraction = next.ageMonths;
    }
    updateBestFriend(next);
  }
  if (event.scene === 'first-rain') next.flags.firstRain = true;
  if (event.addPerson) addPerson(next, event.addPerson);
  if (selected?.person) {
    const target = selected.person === 'sibling' ? siblings(next)
      : next.people.find((person) => selected.person === 'friend'
        ? person.id === (next.child.school?.bestFriend ?? 'friend') : selected.person === 'parent'
        ? person.id === 'mother' || person.id === 'father' : person.id === selected.person);
    if (target) {
      target.closeness = clamp(target.closeness + (tuning.closeness ?? 0));
      target.lastInteraction = next.ageMonths;
    }
  }
  const age = yearsAt(next.ageMonths);
  const ageVariantIndex = age <= 3 ? 0 : age <= 9 ? 1 : age <= 13 ? 2 : 3;
  const band = event.ageVariants?.[ageVariantIndex];
  const baseEventText = band?.[0] ?? event.text;
  const eventLine = replayed ? event.repeatText ?? baseEventText : baseEventText;
  if (event.scene === 'first-rain' && !replayed) {
    record(next, chooseLine(next, event.arrivalVariants ?? [eventLine], random(next.seed, -104)) ?? tokens(next, eventLine));
  }
  else {
    const variants = band ?? (event.detail ? eventVariants(event.detail) : [eventLine, ...eventVariants('the moment when ' + eventLine.replace(/\.$/, '').replace(/^You /, 'you '))]);
    const text = chooseLine(next, variants, roll(next), {}, Boolean(selected || event.festivalId));
    if (text) record(next, text);
    else if (!selected) quietLine(next, roll(next));
  }
  if (selected) {
    const variants = selected.detail ? eventVariants(selected.detail) : [selected.text, ...eventVariants('the moment when ' + selected.text.replace(/\.$/, '').replace(/^You /, 'you '))];
    const text = chooseLine(next, variants, roll(next));
    if (text) record(next, text);
  }
  next.pending.shift();clearShortfall(next);
  completeYear(next);
  return next;
}

type StorageAccess = Pick<Storage, 'getItem' | 'setItem'>;
function read(key: string, storage?: StorageAccess): unknown {
  try {
    return JSON.parse((storage ?? localStorage).getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function write(key: string, value: unknown, storage?: StorageAccess) {
  try {
    (storage ?? localStorage).setItem(key, JSON.stringify(value));
  } catch {
    // Keep the current in-memory state if storage is unavailable.
  }
}

export function decodeSave(raw: unknown, invalid?:(reason:string)=>void): Save | undefined {
  if (!raw || typeof raw !== 'object') return;
  let save = raw as Partial<Save> & { version?: number; age?: number; momentsLeft?: number; memories?: { id: string }[] };
  if (!Number.isSafeInteger(save.seed) || typeof save.settings?.sound !== 'boolean'
    || !Object.hasOwn(life.temperaments, save.temperament ?? '') || !Object.hasOwn(life.minds, save.mind ?? '')
    || ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, life.version].includes(save.version ?? -1)) return;

  const isTask01 = save.version === 1;
  if (isTask01 && !Number.isSafeInteger(save.age)) return;
  const ageMonths = isTask01
    ? Math.min(life.legacyEndAge * life.monthsPerYear, Math.max(0, save.age! * life.monthsPerYear
      + Math.floor((life.legacyMomentsPerYear - (save.momentsLeft ?? life.legacyMomentsPerYear)) / life.legacyMomentsPerYear * life.monthsPerYear)))
    : Number.isSafeInteger(save.ageMonths) && (save.ageMonths ?? -1) >= 0 ? Math.min(save.ageMonths!, task05.dataAgeCap * life.monthsPerYear) : 0;
  const base = createLife(save.seed!, save.settings.sound);
  const legacy = save.version! < 3 || !save.country || !save.world || !save.planner;
  if (typeof save.name === 'string' && save.name.trim()) base.name = save.name;
  base.temperament = save.temperament!;
  base.mind = save.mind!;
  base.ageMonths = ageMonths;
  base.lastRest = Number.isSafeInteger(save.lastRest) ? save.lastRest! : ageMonths;
  base.randomIndex = Number.isSafeInteger(save.randomIndex) && save.randomIndex! >= 0 ? save.randomIndex! : base.randomIndex;
  base.previousAction = typeof save.previousAction === 'string' ? save.previousAction : '';
  base.repeats = Number.isSafeInteger(save.repeats) && save.repeats! >= 0 ? save.repeats! : 0;
  base.settings = { sound: save.settings.sound, ...(typeof save.settings.autoplay === 'boolean' ? { autoplay: save.settings.autoplay } : {}) };
  base.flags = { firstRain: Boolean(save.flags?.firstRain), keepPlaying: Boolean(save.flags?.keepPlaying) };
  base.stats = { ...base.stats };
  for (const stat of statNames) if (Number.isFinite(save.stats?.[stat])) base.stats[stat] = clamp(save.stats![stat]!);
  base.statBaseline = { ...base.statBaseline };
  for (const stat of statNames) if (Number.isFinite(save.statBaseline?.[stat])) base.statBaseline[stat] = clamp(save.statBaseline![stat]!);
  base.skills = freshSkills();
  if (save.skills && typeof save.skills === 'object') {
    for (const id of Object.keys(base.skills) as SkillId[]) if (Number.isFinite(save.skills[id])) base.skills[id] = Math.max(0, Math.min(100, save.skills[id]!));
  }
  base.traits = validTraits(save.traits) ? save.traits : createTraits(save.seed!, save.temperament!);
  if (Array.isArray(save.people) && save.people.length && save.people.every(validPerson)) {
    base.people = structuredClone(save.people);
  } else if (save.people !== undefined && (!Array.isArray(save.people) || save.people.length)) return invalid?.('Relationship record') as undefined;
  const validFeed = Array.isArray(save.feed) && save.feed.every((entry) => entry && Number.isSafeInteger(entry.month) && typeof entry.text === 'string')
    ? structuredClone(save.feed) : [];
  base.feed = validFeed.slice(0, task04.text.feed);
  base.pending = Array.isArray(save.pending) && save.pending.every((id) => events.some((event) => event.id === id)) ? [...save.pending] : [];
  if (save.pending !== undefined && (!Array.isArray(save.pending) || save.pending.some((id) => !events.some((event) => event.id === id)))) return invalid?.('Pending event') as undefined;
  if (typeof save.favoriteFood === 'string') base.favoriteFood = save.favoriteFood;
  base.child = { ...freshChild(), ...(save.child ?? {}) };
  if (base.child.school) base.child.school = { ...base.child.school, schoolType: base.child.school.schoolType ?? (base.child.school.mode === 'home' ? 'homeschool' : 'public') };
  if (base.child.school && (!Number.isSafeInteger(base.child.school.grade) || base.child.school.grade < -1
    || base.child.school.grade > childhood.school.maxGrade
    || !subjects.every((subject) => Number.isFinite(base.child.school?.levels?.[subject])))) return invalid?.('School record') as undefined;
  if (!Array.isArray(base.child.quizHistory) || !base.child.descriptions || !base.child.parentCooldowns
    || !base.child.homework || !base.child.study || !base.child.milestones || !base.child.quizScores
    || !Number.isSafeInteger(base.child.advanceRemaining) || base.child.advanceRemaining < 0) return invalid?.('Childhood timeline') as undefined;
  base.baby = { ...freshBaby(), ...(save.baby ?? {}) };
  base.journal = migrateJournal({ ...base, feed: validFeed, journal: save.journal } as Save);
  const knownCountry = typeof save.country?.id === 'string' ? countries.find((country) => country.id === save.country!.id) : undefined;
  if (knownCountry && !legacy) base.country = structuredClone(knownCountry);
  if (task05.wealthBands.includes(save.wealthBand as WealthBand)) base.wealthBand = save.wealthBand as WealthBand;
  base.familyName = typeof save.familyName === 'string' ? save.familyName : base.familyName;
  if (save.familyProfile && typeof save.familyProfile === 'object'
    && Number.isFinite(save.familyProfile.tutorChance) && Number.isFinite(save.familyProfile.housingType)
    && Number.isFinite(save.familyProfile.parentOftenHomeChance) && Number.isFinite(save.familyProfile.opportunityMultiplier)
    && Array.isArray(save.familyProfile.schoolTypes)) {
    base.familyProfile = {
      ...base.familyProfile,
      ...save.familyProfile,
      siblingCount: Number.isSafeInteger(save.familyProfile.siblingCount) ? Math.max(0, Math.min(4, save.familyProfile.siblingCount)) : base.familyProfile.siblingCount,
      schoolTypes: save.familyProfile.schoolTypes.filter((item) => ['public','private','elite','homeschool'].includes(item)),
      tutorChance: clamp(save.familyProfile.tutorChance), housingType: Math.max(0, Math.min(4, Math.round(save.familyProfile.housingType))),
      parentOftenHomeChance: clamp(save.familyProfile.parentOftenHomeChance), opportunityMultiplier: Math.max(.5, Math.min(1.5, save.familyProfile.opportunityMultiplier)),
    };
  }
  base.languages = Array.isArray(save.languages) && save.languages.every((item) => item && typeof item.id === 'string' && Number.isFinite(item.fluency))
    ? structuredClone(save.languages) : generateLanguages(base.country, (() => { let index = 100; return () => random(base.seed, index++); })());
  base.world = save.world && validWorld(save.world) ? structuredClone(save.world) : worldAtAge(base.seed, ageMonths);
  base.timeScale = save.timeScale === 'year' ? 'year' : 'month';
  if(save.version===3 && save.planner?.hours) save={...save,planner:{...save.planner,hours:{...save.planner.hours,phone:0}}};
  if(save.version!<8&&save.planner?.hours)save={...save,planner:{...save.planner,hours:{...save.planner.hours,chores:0}}};
  base.planner = save.planner && validPlanner(save.planner) ? structuredClone(save.planner) : createPlanner(yearsAt(ageMonths));
  if(save.work){
    const work=base.work={...freshWork(),...structuredClone(save.work)};

    if(work.job&&!Object.hasOwn(jobCatalog,work.job.key)){
      work.job=null;
      work.action='';
      work.story=-1;
      work.notice='Your previous job is no longer listed. Open Career to choose a new one.';
    }
    if(work.offer&&!Object.hasOwn(jobCatalog,work.offer))work.offer='';
    work.list=work.list.filter(key=>Object.hasOwn(jobCatalog,key));
  }
  if(Number.isFinite(save.cash))base.cash=save.cash!;
  if(save.university)base.university={...freshUniversity(),...structuredClone(save.university)};
  base.degree=save.degree?structuredClone(save.degree):undefined;
  base.degrees=Array.isArray(save.degrees)?structuredClone(save.degrees):[];
  if(base.degree&&!base.degrees.some(v=>v.major===base.degree!.major&&v.track===base.degree!.track))base.degrees.push(base.degree);
  if(save.version!<life.version)migrateCareer(base);
  if(base.work.job)prepare(base.work.job);
  base.references=save.references??0;
  base.debtTotal=Number.isFinite(save.debtTotal)?save.debtTotal!:0;
  base.gpa=Number.isFinite(save.gpa)?save.gpa!:0;
  syncPlannerSchedule(base, false);
  if (typeof save.plannerNotice === 'boolean') base.plannerNotice = save.plannerNotice;
  else delete base.plannerNotice;
  base.sleepDebt = Number.isFinite(save.sleepDebt) ? Math.max(0, Math.min(task05.planner.sleepDebtCap, save.sleepDebt!)) : 0;
  const pools = actionPoints(base.planner);
  base.actionPoints = Object.fromEntries(Object.entries(pools).map(([pool, points]) => {
    const saved = save.actionPoints?.[pool as keyof PlannerPoints];
    return [pool, yearsAt(ageMonths) < task05.planner.unlockAge ? 0 : Number.isFinite(saved) ? Math.max(0, saved!) : points];
  })) as PlannerPoints;
  base.mindProfileState = ['unnoticed', 'suspected', 'assessed', 'diagnosed', 'supported'].includes(save.mindProfileState ?? '') ? save.mindProfileState! : 'unnoticed';
  base.featureSeen = {};
  if (save.featureSeen && typeof save.featureSeen === 'object') {
    for (const id of ['activities','relationships','career_school','planner','stats_sheet','life_log','time_scale','health','money','pets','hobbies','investments','founder'] as const) {
      if (save.featureSeen[id] === true) base.featureSeen[id] = true;
    }
  }
  base.pendingCauses = Array.isArray(save.pendingCauses) ? save.pendingCauses.filter((item) => typeof item === 'string').slice(0, 3) : [];
  base.yearStart = validYearSnapshot(save.yearStart) ? structuredClone(save.yearStart) : yearSnapshot(base);
  base.yearSummaries = {};
  if (save.yearSummaries && typeof save.yearSummaries === 'object') {
    for (const [age, summary] of Object.entries(save.yearSummaries).slice(-task05.dataAgeCap)) {
      if (/^\d{1,3}$/.test(age) && Number(age) < task05.dataAgeCap && validYearSummary(summary)) base.yearSummaries[age] = structuredClone(summary);
    }
  }
  if(save.teen?.grades?.length===base.teen.grades.length) base.teen={...base.teen,...structuredClone(save.teen)};
  if(save.version!<6 && ageMonths>=life.finalAge*life.monthsPerYear){
    if(save.version!<4||base.flags.keepPlaying||ageMonths>life.finalAge*life.monthsPerYear){
      base.teen.finished=true;base.teen.graduation=true;
    }
    base.flags.keepPlaying=false;
    base.teen.eligibility ||= 1;
  }
  syncPlannerSchedule(base,false);
  if(save.money)base.money={...freshMoney(),...structuredClone(save.money),lines:{...base.money.lines,...save.money.lines}};
  else {
    base.money.loans.student=loan('student',base.debtTotal);
    if(base.university.mode==='study')base.money.housing=base.university.housing===1?'dorm':base.university.housing?'rented':'family';
    base.money.inflation=(base.world.economies[base.country.id]?.inflation??0)/life.points;
  }
  if(save.relations)base.relations={...freshRelations(base.seed),...structuredClone(save.relations)};
  else migratePartner(base);
  syncPlannerSchedule(base,false);
  if(save.family)base.family={...freshFamily(),...structuredClone(save.family)};
  if(save.legacy)base.legacy={...freshLegacy(),...structuredClone(save.legacy)};
  else {
    base.legacy=freshLegacy();
    for(const entry of [...base.feed].reverse()){
      const cause=entry.causes?.find(v=>Object.hasOwn(legacyTags,v.id))?.id;
      if(!cause||cause==='job'&&base.legacy.firstJob)continue;
      if(cause==='job')base.legacy.firstJob=true;
      base.legacy.timeline.push({month:entry.month,text:entry.text,tag:legacyTags[cause]});
    }
    base.legacy.timeline=base.legacy.timeline.slice(-familyRules.history);
  }
  if(save.wellness)base.wellness={...freshHealth(),...structuredClone(save.wellness)};
  base.extra=save.extra?structuredClone(save.extra):freshExtra();
  base.market=save.market?structuredClone(save.market):freshMarket();
  base.firms=structuredClone(save.firms??[]).map(restoreStage);
  if(save.later)base.later={...freshLater(),...structuredClone(save.later)};
  else{
   base.later.worked=(base.work.job?.months??0)+base.work.history.reduce((n,v)=>n+v.to-v.from,0);
   base.flags.keepPlaying=false;
   base.wellness.gambling.active=base.money.habit>0;
  }
  syncPlannerSchedule(base,false);
  base.version = life.version;
  if (isTask01 && Array.isArray(save.memories) && save.memories.some((memory) => memory?.id === 'first-rain')) {
    base.flags.firstRain = true;
    if (!base.feed.some((entry) => entry.text.includes('rain'))) record(base, events.find((event) => event.scene === 'first-rain')!.text);
  }
  if (!base.people.length&&base.legacy.generation===1&&!save.later) addPerson(base, 'mother');
  if (isTask01 && Number.isFinite((save.stats as (Stats & { bond?: number }) | undefined)?.bond)) {
    const guardian = base.people.find((person) => ['mother', 'father', 'grandparent'].includes(person.id));
    if (guardian) guardian.closeness = clamp((save.stats as Stats & { bond: number }).bond);
  }
  return base;
}

function validPerson(person: unknown): person is Person {
  if (!person || typeof person !== 'object') return false;
  const value = person as Person;
  return (Object.hasOwn(family, value.id) || isCampus(value.id) || isExtraSibling(value.id)) && Object.hasOwn(life.response, value.personality)
    && typeof value.name === 'string' && [value.ageAtArrival, value.arrivalMonth, value.lastInteraction].every(Number.isSafeInteger)
    && Number.isFinite(value.closeness) && value.actions && typeof value.actions === 'object';
}

function validTraits(value: unknown): value is TraitState {
  return Boolean(value && typeof value === 'object' && Object.keys(createTraits(0)).every((id) => {
    const item = (value as TraitState)[id as TraitId];
    return item && Number.isFinite(item.score) && item.score >= 0 && item.score <= 100
      && Number.isFinite(item.xp) && item.xp >= 0 && Array.isArray(item.reasons) && item.reasons.every((reason) => typeof reason === 'string');
  }));
}

function validWorld(value: WorldState) {
  return Number.isSafeInteger(value.seed) && Number.isSafeInteger(value.gameYear) && Number.isSafeInteger(value.calendarMonth)
    && value.calendarMonth >= 0 && value.calendarMonth < 12 && value.economies && typeof value.economies === 'object'
    && countries.every((country) => {
      const economy = value.economies[country.id];
      return economy && ['boom','normal','slowdown','recession'].includes(economy.phase)
        && Number.isFinite(economy.inflation) && Number.isSafeInteger(economy.lastTickYear);
    }) && Array.isArray(value.techEras) && value.techEras.every((era) => typeof era === 'string');
}

function validPlanner(value: PlannerState) {
  return value.hours && plannerCategories.every((id) => Number.isFinite(value.hours[id]))
    && Array.isArray(value.fixedBlocks) && constraintsHold(value);
}

function validYearSnapshot(value: unknown): value is YearSnapshot {
  if (!value || typeof value !== 'object') return false;
  const snapshot = value as YearSnapshot;
  return snapshot.stats && statNames.every((id) => Number.isFinite(snapshot.stats[id]))
    && snapshot.relationships && typeof snapshot.relationships === 'object'
    && Object.values(snapshot.relationships).every(Number.isFinite)
    && Array.isArray(snapshot.milestones) && snapshot.milestones.every((id) => typeof id === 'string');
}

function validYearSummary(value: unknown): value is YearSummary {
  if (!value || typeof value !== 'object') return false;
  const summary = value as YearSummary;
  return summary.stats && Object.values(summary.stats).every((direction) => direction === 'up' || direction === 'down')
    && Array.isArray(summary.closer) && summary.closer.every((name) => typeof name === 'string')
    && Array.isArray(summary.distant) && summary.distant.every((name) => typeof name === 'string')
    && Array.isArray(summary.milestones) && summary.milestones.every((id) => typeof id === 'string');
}

function worldAtAge(seed: number, ageMonths: number) {
  let world = createWorld(seed, new Date().getFullYear() - yearsAt(ageMonths));
  for (let month = 0; month < ageMonths; month++) world = advanceWorldMonth(world);
  return world;
}

function migrateJournal(save: Save) {
  if (save.journal && Array.isArray(save.journal.used) && Array.isArray(save.journal.chain)) return { ...freshJournal(), ...save.journal };
  const journal = freshJournal();
  journal.used = [...new Set(save.feed.map((entry) => entry.id ?? lineId(entry.text)))].slice(0, task04.text.used);
  archiveLines(journal, save.feed.slice(task04.text.feed));
  journal.total = save.feed.length;
  return journal;
}

export const readSave = (storage?: StorageAccess) => decodeSave(read(life.storage, storage));
export const saveLife = (save: Save, storage?: StorageAccess) => write(life.storage, save, storage);
export const resetLife = () => write(life.storage, null);
export function readSound(save?: Save) {
  const sound = read(life.settingsStorage);
  return save?.settings.sound ?? (typeof sound === 'boolean' ? sound : life.defaultSound);
}
export const saveSound = (sound: boolean) => write(life.settingsStorage, sound);
