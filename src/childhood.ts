import { childhood, clamp, life, task05 } from './config';
import {
  addPerson, changeStats, developmentStage, displayMonth, record, recordVariants, roll, yearsAt, type Person, type Save,
} from './life';
import { syncCampus, type Campus } from './campus';
import { isCampus, isSibling, parents, peers } from './data/family';
import { routineLines } from './data/journal';
import { eventVariants } from './journal';
import { attentionLine, describe, tokens } from './data/descriptions';
import { careActions, illnesses, milestones, parentActivities, parentOutcomes, schoolCopy, schoolNames } from './data/childhood';
import { schoolTemplates } from './data/schoolTemplates';
import type { Activity } from './data/activities';

export type Illness = keyof typeof illnesses;
export type ParentActivity = typeof parentActivities[number];
export const subjects = ['Math', 'Language', 'Science', 'Social Studies', 'Art'] as const;
export type Subject = typeof subjects[number];
export type SchoolType = 'public' | 'private' | 'elite' | 'homeschool';
export type School = {
  name: string; mode: 'school' | 'home'; schoolType?: SchoolType; teacher: Person['id']; start: number; grade: number;
  levels: Record<Subject, number>; bestFriend?: Person['id']; campus?: Campus;
};
export type Attempt = { grade: number; subject: Subject; ids: string[]; answers: number[]; month: number };
export type Child = {
  milestoneDates?: Partial<Record<keyof typeof milestones, number>>;
  milestones: Partial<Record<keyof typeof milestones, number>>;
  descriptions: Record<string, string[]>;
  parentCooldowns: Record<string, number>;
  sick?: { id: Illness; severity: 'mild' | 'moderate'; remaining: number };
  hadChickenpox: boolean;
  weather?: { kind: 'rain' | 'mist' | 'snow'; month: number };
  parentAway?: number;
  readiness: number;
  involvement: number;
  school?: School;
  enrollmentNotice: boolean;
  quizHistory: string[];
  quizScores: Partial<Record<Subject, number>>;
  study: { month: number; count: number };
  homework: Partial<Record<Subject, number>>;
  lastTutorYear?: number;
  attempt?: Attempt;
  advanceRemaining: number;
  advanceAuto?: boolean;
};

export function freshChild(): Child {
  return {
    milestones: {}, descriptions: {}, parentCooldowns: {}, hadChickenpox: false,
    readiness: 0, involvement: 0, enrollmentNotice: false, quizHistory: [], quizScores: {},
    study: { month: -1, count: 0 }, homework: {}, advanceRemaining: 0,
  };
}

export const guardians = (save: Save) => save.people.filter((person) => parents.some((id) => id === person.id));
export const automaticChild = (save: Save) => developmentStage(save).autoPlay;
export function manualMonths(save: Save) {
  for (const [until, count] of childhood.manualMonths) {
    const left = until * life.monthsPerYear - save.ageMonths;
    if (left > 0) return Math.min(left, count);
  }
  return childhood.manualMonths[childhood.manualMonths.length - 1][1];
}

const mean = (people: Person[], fallback: number) =>
  people.length ? people.reduce((sum, person) => sum + person.closeness, 0) / people.length : fallback;

export function connections(save: Save) {
  const adult = guardians(save);
  const others = save.people.filter((person) => person.id === 'grandparent' || isSibling(person.id));
  const friends = save.people.filter((person) => (peers.some((id) => id === person.id) || (isCampus(person.id) && person.id.startsWith('school-peer') && person.schoolSocial?.bonded)));
  const early = yearsAt(save.ageMonths) < childhood.school.kindergartenAge + 1;
  const parentWeight = early ? childhood.parentBondYoung : childhood.parentBondOlder;
  const friendWeight = early || !friends.length ? 0 : childhood.friendBondOlder;
  const fallback = mean(adult, childhood.connectionBaseline);
  return parentWeight * fallback + friendWeight * mean(friends, fallback) + (1 - parentWeight - friendWeight) * mean(others, fallback);
}

export function parentRule(activity: ParentActivity) {
  const rule = childhood.parentGroups[activity.group];
  return { ...rule, minAge: childhood.parentOverrides[activity.id] ?? rule.minAge };
}

export function parentLock(save: Save, activity: ParentActivity, person: Person) {
  const rule = parentRule(activity);
  const age = yearsAt(displayMonth(save.ageMonths));
  const last = save.child.parentCooldowns[person.id + ':' + activity.id] ?? -Infinity;
  if (age < rule.minAge) return 'Age ' + rule.minAge + '+';
  if (age > rule.maxAge) return 'Earlier childhood';
  if ((save.child.parentCooldowns[person.id + ':away'] ?? -Infinity) > save.ageMonths) return 'Later';
  if (save.ageMonths - last < rule.cooldown) return 'Later';
  if (save.child.sick && rule.energyCost >= childhood.illness.blockCost) return 'Rest first';
  if (age >= task05.planner.unlockAge) {
    if (save.actionPoints.family < task05.planner.actionPointCost) return 'More time needed';
  } else if (save.stats.energy < rule.energyCost + illnessSurcharge(save, rule.energyCost)) return 'Low energy';
  return '';
}

function applyParent(save: Save, activity: ParentActivity, person: Person, automatic = false) {
  const rule = parentRule(activity);
  save.child.parentCooldowns[person.id + ':' + activity.id] = save.ageMonths;
  const busyChance = person.oftenHome ? childhood.parentUnavailable * .35 : childhood.parentUnavailable;
  if (!automatic && person.personality === 'busy' && roll(save) < busyChance) {
    save.child.parentCooldowns[person.id + ':away'] = save.ageMonths + childhood.unavailableCooldown;
    record(save, tokens(save, schoolCopy.parentAway, person.name));
    return;
  }
  const targets = activity.both ? guardians(save) : [person];
  for (const target of targets) {
    target.closeness = clamp(target.closeness + rule.closeness + life.response[target.personality].closeness);
    target.lastInteraction = save.ageMonths;
    save.child.parentCooldowns[target.id + ':' + activity.id] = save.ageMonths;
  }
  const response = life.response[person.personality];
  save.stats = changeStats(save.stats, {
    health: rule.health, curiosity: rule.curiosity, happiness: rule.happiness + response.happiness,
    energy: yearsAt(save.ageMonths) >= task05.planner.unlockAge ? 0 : -rule.energyCost - illnessSurcharge(save, rule.energyCost),
  });
  save.child.readiness = clamp(save.child.readiness + rule.readiness);
  save.child.involvement = clamp(save.child.involvement + rule.readiness);
  const description = describe(save, 'parent:' + activity.id, [], roll(save), activity.detail, person.name);
  record(save, description + ' ' + tokens(save, parentOutcomes[person.personality], person.name));
}

export function doParent(save: Save, id: Person['id'], activity: ParentActivity): Save {
  const person = guardians(save).find((item) => item.id === id);
  if (!person || automaticChild(save) || save.pending.length || parentLock(save, activity, person)) return save;
  const next = structuredClone(save);
  if (yearsAt(next.ageMonths) >= task05.planner.unlockAge) {
    next.actionPoints.family = Math.max(0, next.actionPoints.family - task05.planner.actionPointCost);
  }
  applyParent(next, activity, next.people.find((item) => item.id === id)!);
  return next;
}

export function autoplayActivity(save: Save, choices: readonly Activity[]) {
  const quiet = (activity: Activity) => activity.moods.includes('quiet');
  if (save.child.sick || save.stats.energy < childhood.autoThreshold) {
    const rest = choices.filter((activity) => activity.category === 'Rest');
    return rest[save.ageMonths % rest.length];
  }
  const pool = choices.filter((activity) => save.temperament === 'calm' ? quiet(activity)
    : save.temperament === 'curious' ? activity.category === 'Explore' || activity.category === 'Learn'
    : activity.category === 'Play');
  const candidates = pool.length ? pool : choices;
  return candidates[save.ageMonths % candidates.length];
}

export function illnessSurcharge(save: Save, cost: number) {
  return save.child.sick && cost > 0 ? childhood.illness.surcharge : 0;
}

export function sicknessChance(save: Save) {
  const rule = childhood.illness;
  const winter = save.ageMonths % life.monthsPerYear < life.monthsPerYear / life.landscape.seasons.length;
  return clamp(rule.base + rule.lowHealth * (1 - save.stats.health) + (winter ? rule.winter : 0)
    + save.stats.stress * rule.highStress
    + (save.ageMonths - save.lastRest >= life.overtiredMonths ? rule.overtime : 0)
    + (automaticChild(save) ? rule.early : 0)
    + (save.child.school && save.ageMonths - save.child.school.start < rule.startWindow ? rule.schoolStart : 0));
}

function recover(save: Save) {
  if (save.child.sick && save.child.sick.remaining <= 0) {
    delete save.child.sick;
    save.stats = changeStats(save.stats, { health: childhood.illness.recoveryHealth });
    recordVariants(save, routineLines.recover);
    return true;
  }
  return false;
}

export function tickIllness(save: Save, chance: number, select: number, severity: number) {
  const rule = childhood.illness;
  if (save.child.sick) {
    save.child.sick.remaining--;
    recover(save);
    return;
  }
  if (chance >= sicknessChance(save)) return;
  const ids = (Object.keys(illnesses) as Illness[]).filter((id) => id !== 'chickenpox'
    || (!save.child.hadChickenpox && yearsAt(save.ageMonths) >= rule.chickenpoxAge));
  let weight = select * ids.reduce((sum, id) => sum + rule.weights[id], 0);
  const id = ids.find((id) => (weight -= rule.weights[id]) < 0) ?? ids[0];
  const moderate = severity < rule.moderate;
  save.child.sick = { id, severity: moderate ? 'moderate' : 'mild', remaining: moderate ? rule.moderateMonths : rule.mildMonths };
  if (id === 'chickenpox') save.child.hadChickenpox = true;
  save.stats = changeStats(save.stats, { energy: -rule.energy, happiness: -rule.happiness, health: -rule.health });
  const name = illnesses[id][0].toLowerCase();
  const illness = id === 'chickenpox' ? name : id === 'flu' ? 'the ' + name : (/^[aeiou]/.test(name) ? 'an ' : 'a ') + name;
  save.pendingCauses = [...new Set([...save.pendingCauses, 'health_sickness_chance'])].slice(0, 3);
  recordVariants(save, routineLines.sick, { illness });
}

export function giveCare(save: Save, index: number): Save {
  const parents = guardians(save);
  const person = parents.find((item) => item.personality !== 'busy') ?? parents[0];
  const care = careActions[index];
  if (!person || !care || !save.child.sick || save.stats.energy < childhood.illness.careCost) return save;
  const next = structuredClone(save);
  const target = next.people.find((item) => item.id === person.id)!;
  target.closeness = clamp(target.closeness + childhood.illness.careClose + life.response[target.personality].closeness);
  target.lastInteraction = next.ageMonths;
  next.stats = changeStats(next.stats, { energy: -childhood.illness.careCost, happiness: life.response[target.personality].happiness });
  next.lastRest = next.ageMonths;
  next.child.sick!.remaining -= target.personality === 'busy' ? childhood.illness.busyCareMonths : childhood.illness.careMonths;
  recordVariants(next, [care.text, ...eventVariants(care.detail)], { parent: target.name });
  recover(next);
  return next;
}

export const letter = (value: number) => childhood.school.grades.find(([, minimum]) => value >= minimum)?.[0] ?? 'E';
export const overall = (school: School) => subjects.reduce((sum, subject) => sum + school.levels[subject], 0) / subjects.length;

export function enroll(save: Save) {
  const rules = childhood.school;
  const age = yearsAt(save.ageMonths);
  if (save.child.school || age < rules.firstAge) return;
  const allowed = save.familyProfile.schoolTypes;
  const home = allowed.includes('homeschool') && roll(save) < rules.homeschool;
  const schoolTypes = allowed.filter((type) => type !== 'homeschool');
  const wealth = save.wealthBand;
  const schoolType = home ? 'homeschool' : schoolTypes.includes('elite') && (wealth === 'rich' || wealth === 'upper_middle') && roll(save) < (wealth === 'rich' ? .2 : .08)
    ? 'elite' : schoolTypes.includes('private') && wealth !== 'poor' && roll(save) < (wealth === 'rich' ? .42 : wealth === 'upper_middle' ? .25 : .08)
    ? 'private' : 'public';
  const startLevel = clamp(rules.initial + save.child.readiness * rules.readiness);
  const levels = Object.fromEntries(subjects.map((subject) => [subject, startLevel])) as School['levels'];
  const teacher = guardians(save)[0]?.id ?? 'mother';
  const stage = schoolTemplates[save.country.schoolTemplate]?.stages.find((item) => age >= item.startAge && age <= item.endAge);
  const typeLabel = schoolType === 'private' ? 'Independent ' : schoolType === 'elite' ? 'Selective ' : '';
  save.child.school = {
    mode: home ? 'home' : 'school', schoolType, name: home ? 'Homeschool' : `${typeLabel}${stage?.name ?? 'Community'} · ${schoolNames[Math.floor(roll(save) * schoolNames.length)]}`,
    start: save.ageMonths, grade: Math.min(rules.maxGrade, age - rules.kindergartenAge),
    teacher, levels,
  };
  syncCampus(save);
  save.child.enrollmentNotice = true;
  record(save, tokens(save, home ? schoolCopy.homeStart : schoolCopy.schoolStart));
}

export function growLearning(save: Save) {
  const rules = childhood.school;
  const school = save.child.school;
  if (!school) return;
  const teacher = save.people.find((person) => person.id === school.teacher);
  const quality = school.mode === 'home' && teacher ? rules.homeschoolQuality[teacher.personality] : 0;
  const absence = school.mode === 'home' && save.child.parentAway === save.ageMonths ? rules.homeschoolAbsence : 0;
  const support = save.mind === 'typical' ? 0 : rules.learningSupport;
  const debtPenalty = task05.planner.rates.debtLearningPenalty * save.sleepDebt / task05.planner.sleepDebtCap;
  const gain = (rules.monthly + save.stats.curiosity * rules.curiosity + save.stats.energy * rules.energy
    + save.stats.health * rules.health + save.child.involvement * rules.involvement + (teacher?.closeness ?? 0) * rules.teacher
    + quality + support - absence - (save.child.sick ? rules.sickness : 0)) * (1 - debtPenalty);
  for (const subject of subjects) school.levels[subject] = clamp(school.levels[subject] + gain);
  const currentYear = yearsAt(save.ageMonths);
  if (save.familyProfile.tutorChance > 0 && save.child.lastTutorYear !== currentYear && roll(save) < save.familyProfile.tutorChance) {
    save.child.lastTutorYear = currentYear;
    const tutorGain = .018 * save.familyProfile.opportunityMultiplier;
    for (const subject of subjects) school.levels[subject] = clamp(school.levels[subject] + tutorGain);
    save.stats = changeStats(save.stats, { smarts: .003 * save.familyProfile.opportunityMultiplier });
    save.skills.education = Math.min(100, save.skills.education + .8);
    save.pendingCauses = [...new Set([...save.pendingCauses, 'family_could_afford_a_tutor'])].slice(0, 3);
    recordVariants(save, schoolCopy.tutor);
  }
  save.child.involvement = 0;
  const grade = Math.min(rules.maxGrade, yearsAt(save.ageMonths) - rules.kindergartenAge);
  if (school.grade < grade || (save.ageMonths > school.start && save.ageMonths % life.monthsPerYear === 0)) {
    record(save, schoolCopy.report(letter(overall(school)), yearsAt(save.ageMonths)));
    recordVariants(save, guardians(save).some((person) => person.closeness >= rules.reportPride) ? routineLines.reportWarm : routineLines.reportQuiet);
    if (school.grade < grade) for (const subject of subjects) school.levels[subject] = clamp(school.levels[subject] * rules.promotionCarry);
    school.grade = grade;
  }
}

export function homeworkAvailable(save: Save, subject: Subject) {
  const school = save.child.school;
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  const enough = adult ? save.actionPoints.study >= task05.planner.actionPointCost : save.stats.energy >= childhood.school.homeworkCost;
  return Boolean(school && school.grade >= 0 && enough && save.child.homework[subject] !== save.ageMonths);
}

export function homework(save: Save, subject: Subject) {
  const school = save.child.school;
  const rules = childhood.school;
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  if (!school || !homeworkAvailable(save, subject)) return save;
  const next = structuredClone(save);
  next.child.homework[subject] = next.ageMonths;
  if (adult) next.actionPoints.study = Math.max(0, next.actionPoints.study - task05.planner.actionPointCost);
  next.stats = changeStats(next.stats, { energy: adult ? 0 : -rules.homeworkCost });
  next.skills.education = Math.min(100, next.skills.education + .6);
  next.pendingCauses = [...new Set([...next.pendingCauses, 'planned_study_time'])].slice(0, 3);
  next.child.school!.levels[subject] = clamp(school.levels[subject] + rules.homeworkGain);
  record(next, schoolCopy.homework(subject));
  return next;
}

export function runMilestones(save: Save) {
  for (const [key, range] of Object.entries(childhood.milestones) as [keyof typeof milestones, readonly [number, number]][]) {
    if (save.child.milestones[key] !== undefined) continue;
    const at = save.child.milestoneDates?.[key] ?? range[1];
    if (save.ageMonths < at) continue;
    save.child.milestones[key] = save.ageMonths;
    save.stats = changeStats(save.stats, childhood.milestoneGrowth);
    const person = guardians(save)[0];
    if (person) person.closeness = clamp(person.closeness + childhood.milestoneBond);
    record(save, tokens(save, milestones[key] + ' ' + schoolCopy.milestone));
  }
}

export function childhoodMonth(save: Save) {
  if (save.ageMonths <= childhood.autoAge * life.monthsPerYear) runMilestones(save);
  tickIllness(save, roll(save), roll(save), roll(save));
  if (automaticChild(save)) {
    const adults = guardians(save);
    const parent = adults[Math.floor(roll(save) * adults.length)];
    const options = parentActivities.filter((activity) => activity.group === 'infant');
    if (parent) {
      const selected = options[Math.floor(roll(save) * options.length)];
      applyParent(save, selected, parent, true);
      if (save.child.sick) {
        const care = careActions[Math.floor(roll(save) * careActions.length)];
        save.child.sick.remaining -= childhood.illness.autoCareMonths;
        recordVariants(save, [care.text, ...eventVariants(care.detail)], { parent: parent.name });
        recover(save);
      }
    }
    save.lastRest = save.ageMonths;
  }
  if (save.ageMonths === childhood.autoAge * life.monthsPerYear) record(save, schoolCopy.handover);
  const early = yearsAt(save.ageMonths) <= childhood.school.kindergartenAge;
  const connection = connections(save) - childhood.connectionBaseline;
  save.stats = changeStats(save.stats, {
    happiness: connection * (early ? childhood.youngHappiness : childhood.olderHappiness),
    health: connection * (early ? childhood.youngHealth : childhood.olderHealth),
  });
  enroll(save);
  growLearning(save);
}

export function autoChoice(save: Save, length: number) {
  const parent = guardians(save)[0];
  const offset = (parent ? Object.keys(life.response).indexOf(parent.personality) : 0)
    + Object.keys(life.temperaments).indexOf(save.temperament);
  return (Math.floor(roll(save) * length) + offset) % length;
}

export function schoolPride(save: Save) {
  record(save, tokens(save, schoolCopy.proud + ' ' + attentionLine(save)));
}
