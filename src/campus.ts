import { clamp, life, task04, task05 } from './config';
import { campusArrivalLines, campusOpeners, clubs, interests, mischiefReplies, positive, refusal, schoolPersonalities, teacherReplies, type CampusAction, type SchoolPersonality } from './data/campus';
import { isCampus, isSibling, type PersonId } from './data/family';
import { chooseName, chooseSurname, combineName } from './data/names/pools';
import { changeStats, record, roll, yearsAt, type Person, type Save } from './life';
import { ageBand, chooseLine } from './journal';
import { contextualize } from './journal';
import { addTraitXp, traitActionMap } from './data/traits';
import { skillGain } from './data/skills';

export type SchoolSocial = {
  personality: SchoolPersonality;
  interest: string;
  openness: number;
  never: boolean;
  interactions: number;
  goodwill: number;
  bonded: boolean;
  alumni?: boolean;
};
export type Campus = {
  year: number;
  serial: number;
  interest: string;
  classmates: PersonId[];
  clubs: string[];
  game?: string;
  cooldown: Record<string, number>;
};
const rules = task04.school;
const pick = <T>(list: readonly T[], value: number) => list[Math.floor(value * list.length)];
const yearlyAge = (month: number) => yearsAt(month);

function addMember(save: Save, teacher = false) {
  const campus = save.child.school!.campus!;
  const id = (teacher ? 'school-teacher-' + campus.serial++ : 'school-peer-' + campus.year + '-' + campus.serial++) as PersonId;
  const taken = new Set([save.name, ...save.people.map((item) => item.name)]);
  const pool = save.country.namePool;
  const drawName = () => combineName(chooseName(pool, pick(['male', 'female', 'neutral'] as const, roll(save)), roll(save)), chooseSurname(pool, roll(save)));
  let name = drawName();
  for (let attempt = 0; taken.has(name) && attempt < 12; attempt++) name = drawName();
  const personality = pick(schoolPersonalities, roll(save));
  const openness = roll(save);
  const never = !teacher && roll(save) < rules.never;
  const age = teacher ? life.family.slots.teacher.age[0] + Math.floor(roll(save)
    * (life.family.slots.teacher.age[1] - life.family.slots.teacher.age[0] + 1)) : yearlyAge(save.ageMonths);
  save.people.push({
    id, name, ageAtArrival: age, personality: 'calm', arrivalMonth: save.ageMonths,
    lastInteraction: save.ageMonths, closeness: teacher ? rules.teacherCloseness : rules.newCloseness, actions: {},
    schoolSocial: { personality, interest: pick(interests, roll(save)), openness, never, interactions: 0, goodwill: 0, bonded: false },
  });
  return id;
}

export function syncCampus(save: Save) {
  const school = save.child.school;
  if (!school) return;
  const year = yearlyAge(save.ageMonths);
  if (!school.campus) school.campus = { year: -1, serial: 0, interest: pick(interests, roll(save)), classmates: [], clubs: [], cooldown: {} };
  const campus = school.campus;
  if (campus.year === year) return;
  const initial = campus.year === -1;
  campus.year = year;
  campus.cooldown = {};
  if (school.mode === 'home') {
    campus.classmates = save.people.filter((person) => isSibling(person.id) || person.id === 'friend').map((person) => person.id);
    for (const id of campus.classmates) {
      const person = save.people.find((member) => member.id === id)!;
      person.schoolSocial ??= { personality: pick(schoolPersonalities, roll(save)), interest: pick(interests, roll(save)),
        openness: roll(save), never: false, interactions: 0, goodwill: 0, bonded: false };
    }
    return;
  }
  const kept = campus.classmates.filter(() => roll(save) < rules.retention);
  if (!kept.length && campus.classmates.length) kept.push(campus.classmates[0]);
  const moving = new Set(campus.classmates.filter((id) => !kept.includes(id)));
  if (!initial && moving.size && roll(save) < rules.transfer) {
    const member = save.people.find((person) => moving.has(person.id) && person.schoolSocial?.bonded);
    if (member) record(save, contextualize(save, '{person} changed schools. You remember the space their bag took up.', { person: member.name }));
  }
  for (const member of save.people) {
    if (moving.has(member.id) && member.schoolSocial?.bonded) member.schoolSocial.alumni = true;
  }
  save.people = save.people.filter((person) => (person.id !== school.teacher || !(person.id === 'teacher' || person.id.startsWith('school-teacher-'))) && (!moving.has(person.id) || person.schoolSocial?.alumni)
    && !['classmate1','classmate2','classmate3','classmate4'].includes(person.id));
  const keepAlumni = save.people.filter((person) => person.schoolSocial?.alumni)
    .sort((a,b) => b.closeness-a.closeness).slice(0, rules.maxAlumni);
  save.people = save.people.filter((person) => !person.schoolSocial?.alumni || keepAlumni.includes(person));
  const count = rules.minimum + Math.floor(roll(save) * (rules.maximum - rules.minimum + 1));
  campus.classmates = kept.slice(0, Math.min(count - 1, Math.max(0, kept.length)));
  for (const member of save.people) if (kept.includes(member.id) && !campus.classmates.includes(member.id) && member.schoolSocial) member.schoolSocial.alumni = true;
  while (campus.classmates.length < count) campus.classmates.push(addMember(save));
  school.teacher = addMember(save, true);
  updateBestFriend(save);
}

export function campusMonth(save: Save) {
  const school = save.child.school;
  const campus = school?.campus;
  if (!campus || !school) return;
  for (const person of save.people) {
    const social = person.schoolSocial;
    if (!social) continue;
    social.goodwill = clamp(social.goodwill - rules.goodwillDecay);
    if (save.ageMonths - person.lastInteraction > life.neglectGrace) person.closeness = clamp(person.closeness - rules.neglect);
  }
  if (school.mode === 'school' && campus.classmates.length < rules.maximum && roll(save) < rules.newStudentChance) {
    const id = addMember(save);
    campus.classmates.push(id);
    const name = save.people.find((person) => person.id === id)!.name;
    const arrival = chooseLine(save, campusArrivalLines, roll(save), { person: name });
    if (arrival) record(save, arrival);
  }
  if (school.mode === 'home') campus.classmates = save.people.filter((person) => isSibling(person.id) || person.id === 'friend').map((person) => person.id);
  updateBestFriend(save);
}

export const buildBond=(current:number,gain:number)=>clamp(current+gain);
export function friendshipChance(save: Save, person: Person) {
  const social = person.schoolSocial;
  if (!social || social.never) return 0;
  const chance = social.openness < rules.open ? rules.chance.open : rules.chance.reserved;
  return clamp(chance + rules.personality[social.personality] + save.stats.happiness * rules.chance.happiness
    + (social.interest === save.child.school?.campus?.interest ? rules.chance.shared : 0)
    + Math.min(social.interactions, rules.chance.maxInteractions) * rules.chance.interaction
    + social.goodwill * rules.chance.goodwill + rules.chance.temperament[save.temperament]);
}
export const campusTeacher = (save: Save, person: Person) => save.child.school?.teacher === person.id;
export function campusStatus(save: Save, person: Person) {
  const social = person.schoolSocial;
  if (campusTeacher(save, person)) {
    if (person.closeness >= rules.stage.trusted) return 'Trusted';
    if (person.closeness >= rules.stage.favourite) return 'Favourite';
    return (social?.interactions ?? 0) >= rules.stage.student ? 'Student' : 'Stranger';
  }
  if (social?.bonded && person.closeness >= rules.stage.close) return 'Close friend';
  if (social?.bonded && person.closeness >= rules.stage.friend) return 'Friend';
  if (person.closeness >= rules.stage.friendly) return 'Friendly';
  return (social?.interactions ?? 0) >= rules.stage.classmate ? 'Classmate' : 'Stranger';
}

export function updateBestFriend(save: Save) {
  const school = save.child.school;
  if (!school?.campus) return;
  school.bestFriend = save.people.filter((person) => !campusTeacher(save, person) && campusStatus(save, person) === 'Close friend')
    .sort((a,b) => b.closeness - a.closeness)[0]?.id;
}

export function campusLock(save: Save, action: CampusAction, target?: Person) {
  const campus = save.child.school?.campus;
  const tuning = rules.interaction[action.rule];
  if (!campus) return 'School starts later';
  if (yearlyAge(save.ageMonths) < tuning.age) return 'Age ' + tuning.age + '+';
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  const pool = action.target === 'teacher' ? 'study' : 'social';
  if (adult && save.actionPoints[pool] < task05.planner.actionPointCost) return 'More time needed';
  if (!adult && save.stats.energy < tuning.cost) return 'Low energy';
  if (save.ageMonths - (campus.cooldown[action.id + ':' + (target?.id ?? '')] ?? -Infinity) < tuning.cooldown) return 'Later';
  if (action.target === 'peer' && (!target || campusTeacher(save, target))) return 'Choose a classmate';
  if (action.target === 'teacher' && (!target || !campusTeacher(save, target))) return 'Choose the teacher';
  return '';
}

export const campusLines = (action: CampusAction, band: number) => campusOpeners[band].map((line) => line.replace('{detail}', action.detail));

export function doCampus(save: Save, action: CampusAction, targetId?: PersonId, selection?: string) {
  const person = save.people.find((member) => member.id === targetId);
  if (campusLock(save, action, person)) return save;
  if (action.id === 'club' && !clubs.some((club) => club === selection)) return save;
  const next = structuredClone(save);
  const school = next.child.school!;
  const campus = school.campus!;
  const tuning = rules.interaction[action.rule];
  campus.cooldown[action.id + ':' + (targetId ?? '')] = next.ageMonths;
  const adult = yearsAt(next.ageMonths) >= task05.planner.unlockAge;
  const pool = action.target === 'teacher' ? 'study' : 'social';
  if (adult) next.actionPoints[pool] = Math.max(0, next.actionPoints[pool] - task05.planner.actionPointCost);
  next.stats = changeStats(next.stats, { energy: adult ? 0 : -tuning.cost, happiness: tuning.happiness, charisma: .0015 });
  const trait = traitActionMap[action.id] ?? (action.target === 'teacher' ? 'curious' : 'social');
  next.traits = addTraitXp(next.traits, trait, .2, `school:${action.id}`);
  const skill = action.target === 'teacher' ? 'education' : action.id === 'sports' ? 'sports' : action.id === 'drawing' ? 'art' : action.id === 'project' ? 'leadership' : 'performance';
  next.skills[skill] = skillGain(next.skills[skill], .35);
  const headline = chooseLine(next, campusLines(action, ageBand(next.ageMonths)), roll(next));
  if (headline) record(next, headline);
  if (action.id === 'club' && selection && !campus.clubs.includes(selection)) {
    campus.clubs.push(selection);
    record(next, 'You wrote your name on the ' + selection.toLowerCase() + ' club list.');
  }
  if (action.id === 'playground' && selection) {
    campus.game = selection;
    record(next, 'You pick ' + selection.toLowerCase() + ' and make a little room for the others.');
  }
  const member = next.people.find((item) => item.id === targetId);
  if (member && action.target === 'peer') {
    const social = member.schoolSocial ??= { personality: 'calm', interest: interests[0], openness: roll(next), never: false, interactions: 0, goodwill: 0, bonded: false };
    social.interactions++;
    if (action.id === 'snack') social.goodwill = clamp(social.goodwill + rules.goodwillGain);
    const success = roll(next) < friendshipChance(next, member);
    if (success) {
      member.closeness = buildBond(member.closeness,tuning.closeness);
      if (member.closeness >= rules.stage.friend) social.bonded = true;
    } else {
      member.closeness = Math.min(Math.max(rules.reservedCap, member.closeness), member.closeness + rules.refusalBump);
    }
    member.lastInteraction = next.ageMonths;
    const line = chooseLine(next, success ? positive : refusal, roll(next), { person: member.name });
    if (line) record(next, line);
  } else if (member && action.target === 'teacher') {
    const social = member.schoolSocial;
    if (social) social.interactions++;
    const personality = social?.personality ?? 'calm';
    const effect = Math.max(0, rules.personality[personality]) * tuning.closeness;
    member.closeness = clamp(member.closeness + tuning.closeness + (action.rule === 'mischief' ? -effect : effect));
    member.lastInteraction = next.ageMonths;
    record(next, contextualize(next, (action.rule === 'mischief' ? mischiefReplies : teacherReplies)[personality]));
  }
  school.levels.Language = clamp(school.levels.Language + tuning.learning);
  updateBestFriend(next);
  return next;
}

export function schoolGroup(save: Save) {
  const campus = save.child.school?.campus;
  if (!campus) return [];
  return save.people.filter((person) => isCampus(person.id) || campus.classmates.includes(person.id) || campusTeacher(save, person));
}
