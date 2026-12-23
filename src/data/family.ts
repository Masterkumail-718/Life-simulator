import type { life, Personality } from '../config';

export const names = [
  'Avery', 'Rowan', 'Ellis', 'Sage', 'Riley', 'Robin', 'River', 'Morgan',
  'Linden', 'Quinn', 'Jules', 'Kit', 'Reese', 'Taylor', 'Remy', 'Sam',
  'Charlie', 'Ash', 'Sky', 'Alex', 'Mika', 'Jordan', 'Blair', 'Cameron', 'Lee', 'Jamie', 'Kai', 'Noel', 'Luca', 'Milo', 'Nico', 'Aria', 'Inez', 'Tess', 'Ada', 'Hana', 'Len', 'Ren', 'Zoe', 'Lian', 'Nina', 'Zeki', 'Tali', 'Neri', 'Remi', 'Sol', 'Jo', 'Lou', 'Ari', 'Sami', 'Rae', 'Fin', 'Val', 'Arielle', 'Emery', 'Casey', 'Cleo', 'Dakota', 'Mina', 'Lena', 'Mara', 'Pia', 'Theo', 'Misha', 'Aya', 'Kitty',
];

export const family = {
  mother: { role: 'Mother', portrait: 'portrait_mother.png' },
  father: { role: 'Father', portrait: 'portrait_father.png' },
  sibling: { role: 'Sibling', portrait: 'portrait_child.png' },
  grandparent: { role: 'Grandparent', portrait: 'portrait_grandparent.png' },
  baby: { role: 'Sibling', portrait: 'portrait_child.png' },
  friend: { role: 'Friend', portrait: 'portrait_friend.png' },
  classmate1: { role: 'Classmate', portrait: 'portrait_friend.png' },
  classmate2: { role: 'Classmate', portrait: 'portrait_child.png' },
  classmate3: { role: 'Classmate', portrait: 'portrait_friend.png' },
  classmate4: { role: 'Classmate', portrait: 'portrait_child.png' },
  teacher: { role: 'Teacher', portrait: 'portrait_grandparent.png' },
} as const;

export type FamilyId = keyof typeof family;
export type CampusId = `school-peer-${number}-${number}` | `school-teacher-${number}`;
export type SiblingId = `sibling-${number}`;
export type PersonId = FamilyId | CampusId | SiblingId;
export const isExtraSibling = (id: string): id is SiblingId => /^sibling-(?:[2-9]|[1-9]\d+)$/.test(id);
export const isSibling = (id: string) => id === 'sibling' || id === 'baby' || isExtraSibling(id);
export const isCampus = (id: string): id is CampusId => /^school-(peer-\d+-\d+|teacher-\d+)$/.test(id);
export const roleFor = (id: PersonId) => isExtraSibling(id) ? family.sibling : isCampus(id)
  ? (id.startsWith('school-teacher') ? family.teacher : family.classmate1)
  : family[id];
export type SocialAction = {
  id: keyof typeof life.social;
  label: string;
  text: string;
  roles?: readonly PersonId[];
};
export const canTarget = (action: SocialAction, id: PersonId) => !action.roles || action.roles.includes(isExtraSibling(id) ? 'sibling' : id);

export const peers = ['friend', 'classmate1', 'classmate2', 'classmate3', 'classmate4'] as const;
export const parents = ['mother', 'father'] as const;

export const socialActions: readonly SocialAction[] = [
  { id: 'cuddle', label: 'Cuddle', text: 'You cuddled with {name}.', roles: ['mother', 'father', 'grandparent', 'sibling'] },
  { id: 'play', label: 'Play together', text: 'You invited {name} to play.' },
  { id: 'show', label: 'Show them something', text: 'You brought something interesting to show {name}.' },
  { id: 'ask', label: 'Ask for a toy or snack', text: 'You asked {name} for a toy or snack.', roles: ['mother', 'father', 'grandparent'] },
  { id: 'love', label: 'Say “I love you”', text: 'You told {name} you love them.', roles: ['mother', 'father', 'grandparent', 'sibling'] },
  { id: 'tantrum', label: 'Throw a tantrum', text: 'Big feelings spilled out in front of {name}.', roles: ['mother', 'father', 'grandparent'] },
  { id: 'share', label: 'Share with sibling', text: 'You offered {name} a turn with your toy.', roles: ['sibling', 'baby'] },
  { id: 'snack', label: 'Share a snack', text: 'You split a snack with {name}.', roles: peers },
  { id: 'invite', label: 'Invite over', text: 'You saved a spot for {name} on the rug.', roles: peers },
  { id: 'friendHomework', label: 'Help with homework', text: 'You and {name} checked each other’s work.', roles: peers },
  { id: 'makeUp', label: 'Argue and make up', text: 'You and {name} wanted the same turn. You started again and took turns.', roles: peers },
  { id: 'secret', label: 'Tell a secret', text: 'You whispered something to {name}.', roles: peers },
  { id: 'teacherAsk', label: 'Ask a question', text: 'You asked {name} to go over the tricky part.', roles: ['teacher'] },
  { id: 'nice', label: 'Behave nicely', text: 'You used your best manners with {name}.' },
];

export const responses: Record<Personality, { ordinary: string; tantrum: string }> = {
  loving: { ordinary: 'They smiled and made time for you.', tantrum: 'They spoke softly and helped you settle.' },
  strict: { ordinary: 'They appreciated the effort and kept to the routine.', tantrum: 'They held the boundary and gave you time to settle.' },
  busy: { ordinary: 'They paused to give you a little attention.', tantrum: 'They took a breath and checked in when they had a free moment.' },
  calm: { ordinary: 'They waited until you found the words.', tantrum: 'They stayed close until your breathing slowed.' },
  anxious: { ordinary: 'They checked how you felt before carrying on.', tantrum: 'They made sure you had a quiet place to settle.' },
  playful: { ordinary: 'They found a way to make you laugh.', tantrum: 'They helped turn the moment around with a small game.' },
};
