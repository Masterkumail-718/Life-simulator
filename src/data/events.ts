import { campusEvents, chainEvents, extraEvents, type StoryTone } from './extraEvents';
import type { life } from '../config';
import type { FamilyId } from './family';
import { festivalEvents } from './culture';
import { teenEvents } from './teen';
import type { TraitContext } from './traits';

export type EventChoice = {
  tuning?: keyof typeof life.events;
  tone?: StoryTone;
  detail?: string;
  label: string;
  text: string;
  person?: FamilyId | 'sibling' | 'parent';
};
export type LifeEvent = {
  id: string;
  tone?: StoryTone;
  detail?: string;
  minAge?: number;
  maxAge?: number;
  traitContext?: TraitContext;
  schoolOnly?: boolean;
  chainOnly?: boolean;
  title: string;
  text: string;
  repeatText?: string;
  arrivalVariants?: readonly string[];
  scene?: 'first-rain';
  requiresSibling?: boolean;
  birthdayOnly?: boolean;
  festivalId?: string;
  festivalMonth?: number;
  ageVariants?: readonly (readonly string[])[];
  addPerson?: FamilyId;
  choices?: readonly EventChoice[];
};

export const events: readonly LifeEvent[] = [
  { id: 'rain', detail: 'familiar drops tapping the window again', title: 'First Rain', text: 'You heard the rain and watched the world turn silver.', repeatText: 'Rain tapped on the window. The familiar sound made the room feel cosy.', scene: 'first-rain',
    arrivalVariants: [
      'You heard the rain and watched the world turn silver.',
      'You followed one drop all the way down the glass.',
      'The window grew too loud to hear your own breathing.',
      'You waited for the drops to stop, then wished they wouldn’t.',
      'Outside, the colours changed as the rain fell.',
    ],
  },
  { id: 'toyTaken', detail: 'your toy suddenly resting in someone else’s lap', title: 'The toy you were holding', text: 'Your sibling reached over and took the toy you were playing with.', requiresSibling: true,
    choices: [
      { tuning: 'toyCry', detail: 'your sibling sitting beside you when you cried', label: 'Cry', text: 'You cried. After a moment, your sibling sat beside you.', person: 'sibling' },
      { tuning: 'toyGrab', detail: 'your sibling needing a moment after you took the toy back', label: 'Take it back', text: 'You took the toy back. Your sibling needed a little time before playing again.', person: 'sibling' },
      { tuning: 'toyLetGo', detail: 'another toy you hadn’t tried yet', label: 'Let it go', text: 'You let your sibling have a turn and found something else to play with.', person: 'sibling' },
    ] },
  { id: 'baby', detail: 'a tiny hand curling up beside yours', title: 'A new baby', text: 'A new baby arrived. Suddenly there was someone smaller than you at home.', addPerson: 'baby' },
  { id: 'lostToy', detail: 'the empty place where you normally put your toy', title: 'A missing toy', text: 'Your toy was gone from its usual spot.', choices: [
    { tuning: 'lostLook', detail: 'a dusty corner you checked before giving up for today', label: 'Look for it', text: 'You checked beneath the cushions and left the search for tomorrow.' },
    { tuning: 'lostAsk', detail: '{parent} promising to help after you told them the toy was missing', label: 'Ask for help', text: 'You asked a parent to help you look the next day.', person: 'parent' },
  ] },
  { id: 'argument', detail: 'the kettle clicking off while {parent} talks things through', title: 'An uneven evening', text: 'You heard two voices get sharp. Later {parent} talked things through over tea.' },
  { id: 'late', detail: 'a light left next to the door for {parent}', title: 'A light left on', text: '{parent} worked late. A light stayed on by the door.' },
  { id: 'surprise', detail: 'a folded bird {parent} left where you would find it', title: 'A small surprise', text: '{parent} left a folded paper bird where you would find it.' },
  { id: 'proud', detail: 'your work set out in the light by {parent}', title: 'A proud moment', text: '{parent} set your work where the light reached it.' },
  { id: 'tired', detail: '{parent} yawning halfway through a familiar story', title: 'A tired evening', text: '{parent} yawned twice in the middle of a familiar story.' },
  { id: 'tradition', detail: 'the first star you and {parent} count together', title: 'Something you do together', text: 'You began counting the first stars together on quiet evenings.' },
  { id: 'project', detail: 'a fresh page waiting for a plan', title: 'A small project', text: 'You found a clean notebook and thought of something you could make.', choices: [
    { tuning: 'projectTeam', detail: 'your friend drawing a plan on the other half of the page', label: 'Ask a friend', text: 'You split the page in two and each drew a plan.', person: 'friend' },
    { tuning: 'projectSolo', detail: 'the first plan showing faintly through your erasing', label: 'Try it yourself', text: 'You erased the first plan and made a simpler one.' },
  ] },
  { id: 'visitor', detail: 'someone from nearby taking off their shoes beside yours', title: 'A neighbour visits', text: 'A child from nearby came to visit. You made a new friend.', addPerson: 'friend' },
  { id: 'birthday', detail: 'the little parcel somebody put aside for your birthday', title: 'A birthday surprise', text: 'Someone saved a little birthday surprise for you.', birthdayOnly: true },
  ...extraEvents,
  ...campusEvents,
  ...chainEvents,
  ...teenEvents,
  ...festivalEvents,
];

export const feedText = {
  born: 'You arrived, took your first breath, and listened to the room around you.',
  birthday: (years: number) => `You turned ${years}.`,
  tired: 'You have gone a while without a proper rest. Everything feels a little harder.',
  overtired: 'You felt overtired this month. A little rest might help.',
  distant: 'You missed spending time with someone close to you.',
  food: (food: string) => `You found a new favourite food: ${food}.`,
};

