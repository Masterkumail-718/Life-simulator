import type { childhood, Personality } from '../config';

type Group = keyof typeof childhood.parentGroups;
type ParentActivity = { id: string; label: string; group: Group; detail: string; both?: boolean };
const make = (group: Group, entries: readonly [string, string, string, boolean?][]): ParentActivity[] =>
  entries.map(([id, label, detail, both]) => ({ id, label, group, detail, both }));

export const parentActivities = [
  ...make('infant', [
    ['held','Being held','the warm seam of a sleeve'], ['lullaby','Lullaby','the same low note each time'],
    ['peek','Peekaboo with a parent','a face appearing over a blanket'], ['bath','Bath time','the soft slap of water'],
    ['feed','Feeding','a warm spoon against your lip'], ['stroller','Stroller walk','the wheels rattling over a crack'],
    ['steady','Learn to walk by holding hands','a finger you could grip'], ['firstSounds','First words with a parent','a familiar sound coming back to you'],
    ['point','Point at things','a bright patch you could almost touch'], ['bedtime','Bedtime routine','the whisper of a curtain being drawn'],
  ]),
  ...make('play', [
    ['fort','Build a blanket fort','the blanket roof sagging in the middle'], ['drawTogether','Draw together','the scrape of a blunt pencil'],
    ['park','Play in the park','grit in the tread of your shoes'], ['piggyback','Piggyback ride','the top of the doorframe passing close'],
    ['gardenTogether','Garden together','damp dirt under a fingernail'], ['board','Board game night','a wooden piece clicking into place',true],
    ['movie','Movie night','a square of light on the wall',true], ['kite','Fly a kite','the string pulling at your palm'],
    ['puzzle','Finish a jigsaw together','a corner piece you had already checked twice'],
  ]),
  ...make('learn', [
    ['story','Read a story together','a page turning before you were ready'], ['cook','Cook together','steam fogging the glass lid'],
    ['chores','Help with chores','the hush of a cloth crossing the table'], ['question','Ask a big question','the pause before an answer about the blue sky'],
    ['drawing','Show them a drawing','the crease where you folded the picture'], ['shoes','Learn to tie your shoes','a lace that slipped out of the loop'],
    ['countTogether','Count things together','a row of buttons with a gap in the middle'], ['measure','Measure how tall you are','a pencil mark against the doorframe'],
  ]),
  ...make('care', [
    ['talk','Bedtime talk','voices getting softer in the dark'], ['sorry','Say sorry after a fight','the long pause before you spoke'],
    ['comfort','Find comfort when scared','a familiar voice in the dark'], ['win','Celebrate a win','a hand waiting for a high five'],
    ['walkTalk','Take a quiet walk and talk','two sets of footsteps on the pavement'], ['secretParent','Share a secret','a whisper you could barely hear yourself'],
    ['listen','Listen to a parent’s story','the little pause before the important bit'],
  ]),
  ...make('outing', [
    ['trip','Take a family trip','a road that curved out of sight',true], ['grandVisit','Visit grandparents','a chair that always creaks',true],
    ['bake','Bake together','flour on the backs of your hands'], ['camp','Camp in the garden','grass pressing against the tent floor',true],
  ]),
  ...make('older', [
    ['rideBike','Learn to ride a bike','the brake clicking under your fingers'], ['fix','Fix something together','a screw that rolled just out of reach'],
    ['homeworkHelp','Get help with homework','a rubbed-out answer you could still see'], ['plan','Plan an afternoon together','a pencil circle around your first choice'],
    ['mend','Mend something together','a loose thread caught on your sleeve'],
  ]),
] as const;

export const parentOutcomes: Record<Personality, string> = {
  loving: '{parent} moved closer so you could both see.',
  strict: '{parent} slowed down to show you the steps in order.',
  busy: '{parent} set their things down to give you a moment.',
  playful: '{parent} turned the tricky part into a game.',
  calm: '{parent} let the silence sit while you tried again.',
  anxious: '{parent} checked what you needed and stayed close.',
};

export const milestones = {
  smile: 'You smiled when a familiar face came into focus.',
  roll: 'You rolled over and found the blanket underneath you.',
  sit: 'You balanced long enough to see over your knees.',
  tooth: 'You felt a tiny hard edge where your gum used to be smooth.',
  crawl: 'You crawled far enough to reach the corner of the rug.',
  steps: 'You took a few steps and landed on the rug with a soft bump.',
  words: 'You said a word that made {parent} turn around.',
  sentences: 'You put two words together when one wasn’t enough.',
  potty: 'You remembered to stop playing and ask for the potty.',
  pretend: 'You held a block to your ear and waited for it to answer.',
};

export const illnesses = {
  cold: ['Cold', 'A quiet day and a warm drink may help you feel more comfortable.'],
  cough: ['Cough', 'A rest with a parent may make the day easier.'],
  fever: ['Fever', 'You feel warm and tired. Ask a parent to help you rest.'],
  stomach: ['Stomach bug', 'Keep today quiet and let a parent look after you.'],
  ear: ['Ear infection', 'Tell a parent that your ear feels sore.'],
  throat: ['Sore throat', 'You might like something warm and a quiet place to sit.'],
  flu: ['Flu', 'Take things slowly and let a parent take care of you.'],
  chickenpox: ['Chickenpox', 'A parent can help you stay comfortable while you recover.'],
} as const;

export const careActions = [
  { id: 'bed', label: 'Stay in bed with {parent}', text: 'You rested under the blanket while {parent} sat nearby.', detail: 'the weight of the blanket while {parent} stayed beside you' },
  { id: 'medicine', label: 'Take medicine', text: '{parent} helped you with your medicine and brought a glass of water.', detail: 'the cool glass of water {parent} brought after your medicine' },
  { id: 'doctor', label: 'Visit the doctor', text: '{parent} held your hand in the waiting room.', detail: 'how tightly you held {parent}’s hand in the waiting room' },
  { id: 'warm', label: 'Drink something warm', text: '{parent} handed you a warm cup that steamed up your face.', detail: 'steam from the warm cup {parent} handed you' },
] as const;

export const schoolNames = ['Willowbank School', 'Juniper School', 'Maple Lane School', 'Hawthorn School', 'Cloverfield School'];
export const gradeNames = ['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];
export const schoolCopy = {
  handover: 'You turned three. There are more things you can choose for yourself now.',
  parentAway: '{parent} is busy just now. You decide to ask again another month.',
  milestone: '{parent} smiled when they saw what you had managed.',
  sick: (name: string) => 'You came down with '
    + (name === 'Chickenpox' ? '' : name === 'Flu' ? 'the ' : /^[aeiou]/i.test(name) ? 'an ' : 'a ')
    + name.toLowerCase() + '.',
  recover: 'You woke up feeling more like yourself again.',
  homeStart: 'You made a space to learn at home. {teacher} set out a pencil for you.',
  schoolStart: 'You met {teacher} and found a place for your bag.',
  report: (grade: string, age: number) => 'Your report card at age ' + age + ' shows an overall grade of ' + grade + '.',
  reportWarm: '{parent} wanted to see what you were proudest of.',
  reportQuiet: '{parent} read the card with you and asked what you wanted to practise.',
  tutor: [
    'You spent a little time with a tutor, working through the parts that felt tricky.',
    'A tutor helped you find another way to approach a difficult question.',
    'You worked through a few examples with someone who knew the subject well.',
    'A short tutoring session helped a lesson make more sense.',
    'You practised with a tutor and found a calmer pace for the work.',
    'Someone helped you take a tricky school topic one step at a time.',
    'You and a tutor went over a question until the method felt familiar.',
    'A tutor showed you a different way to organise your notes.',
    'You got some patient help with a part of school that had felt unclear.',
    'A little extra guidance helped you feel more ready for class.',
    'You worked alongside a tutor and finished with one new idea to try.',
    'A tutor helped you review the parts you wanted to practise again.',
    'A few guided examples made the new method easier to remember.',
    'You and the tutor sorted the lesson into smaller steps.',
    'You practised asking questions while a tutor helped with the answers.',
    'A tutor helped you spot the part of the problem you already understood.',
    'You worked through a fresh example at a pace that felt comfortable.',
    'A little extra teaching helped connect this lesson to the last one.',
    'You tried a different approach with someone there to offer a hint.',
    'A tutor helped you organize the important ideas in your notes.',
    'You finished a practice question with less help than before.',
    'A tutor found a clear example to explain the tricky section.',
    'You reviewed the key steps and chose one to practise later.',
    'Extra guidance helped the subject feel less tangled.',
    'You and the tutor made a short list of things that now make sense.',
  ],
  homework: (subject: string) => 'You finished your ' + subject.toLowerCase() + ' homework and put the pencil down.',
  quiz: (subject: string, score: number, total: number) => `You got ${score} out of ${total} in ${subject} study.`,
  proud: '{parent} smiled when you showed them your work.',
};
