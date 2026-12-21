import type { Save } from '../life';
import { childhood, life, task04 } from '../config';
import { parents, peers } from './family';
import { chooseLine, lineId } from '../journal';

const frames = [
  ['You notice {detail}.', 'You pause at {detail}.', 'There is {detail}. You listen.', 'For a moment there is only {detail}.'],
  ['You look back for {detail}.', 'You wait for {detail} again.', 'You lean closer to {detail}.', 'You stop when you notice {detail}.'],
  ['You point toward {detail}.', 'You go back to find {detail}.', 'You want {parent} to notice {detail}.', 'You try to get closer to {detail}.'],
  ['You wonder how {detail} happened.', 'You look twice at {detail}.', 'You tell {parent} about {detail}.', 'You remember {detail} on the way back.'],
  ['You are the first to notice {detail}.', 'You save a question about {detail} for later.', 'You check whether {parent} saw {detail}.', 'You think you can explain {detail} this time.'],
  ['You change your mind about {detail}.', 'You ask whether anyone else noticed {detail}.', 'You try to figure out what made {detail} different.', 'You remember exactly where you were when you noticed {detail}.'],
] as const;
const followups = [
  ['You blink.', 'You reach out.', 'You stay close.', 'You turn your head.'],
  ['You look for {parent}.', 'You hold still.', 'You try again.', 'You make a small sound.'],
  ['You want another go.', 'You keep looking.', 'You wait your turn.', 'You try it your way.'],
  ['You want to show someone.', 'You try a different way next time.', 'You take your time.', 'You let someone else try.'],
  ['You remember more than you expected.', 'You give a friend a turn.', 'You decide to ask about it later.', 'You keep that thought to yourself.'],
  ['You make a small plan for next time.', 'You wait to see what someone else thinks.', 'You have a question ready.', 'You decide it can wait.'],
] as const;
const mindLines: Record<Save['mind'], string> = {
  typical: 'You took a moment to make sense of it.',
  adhd: 'You got so interested that you nearly missed the next thing.',
  autistic: 'You wanted another look at that same small detail.',
  ocd: 'It felt good to know what came next.',
  sensorySensitive: 'You liked how quiet the room felt.',
};

export function tokens(save: Save, text: string, parent?: string) {
  const person = (id: string) => save.people.find((person) => person.id === id)?.name;
  const guardian = parent ?? save.people.find((person) => parents.some((id) => id === person.id))?.name ?? 'your parent';
  const words = {
    mother: person('mother') ?? guardian, father: person('father') ?? guardian, parent: guardian,
    friend: person(save.child.school?.bestFriend ?? '') ?? save.people.find((person) => peers.some((id) => id === person.id))?.name ?? 'a friend',
    sibling: person('sibling') ?? person('baby') ?? 'your sibling',
    teacher: person(save.child.school?.teacher ?? '') ?? 'your teacher', name: save.name,
  };
  return text.replace(/\{(mother|father|parent|friend|sibling|teacher|name)\}/g, (_, key: keyof typeof words) => words[key])
    .replace(/^[a-z]/, (letter) => letter.toUpperCase());
}

export function describe(save: Save, id: string, lines: readonly string[], value: number, detail?: string, parent?: string) {
  const age = save.ageMonths / life.monthsPerYear;
  const band = childhood.bands.filter((minimum) => age >= minimum).length - 1;
  const responses = [...followups[band], ...frames[band].map((frame) => frame
    .replace('{detail}', ['a familiar sound', 'a small change', 'what came next', 'how it felt', 'what you noticed', 'what had changed'][band]))];
  const variants = detail
    ? frames[band].flatMap((frame) => followups[band].map((end) => frame.replace('{detail}', detail) + ' ' + end))
    : lines.flatMap((line) => responses.map((end) => line + ' ' + end));
  const recent = save.child.descriptions[id] ?? [];
  const open = variants.filter((line) => !recent.includes(lineId(line)));
  const pool = open.length ? open : variants;
  const picked = chooseLine(save, pool, value, parent ? { parent } : {}) ?? tokens(save, pool[0], parent);
  const match = pool.find((line) => tokens(save, line, parent) === picked);
  save.child.descriptions[id] = [lineId(match ?? picked), ...recent].slice(0, task04.text.recent);
  return picked;
}

export const attentionLine = (save: Save) => mindLines[save.mind];
