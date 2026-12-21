export const schoolPersonalities = ['kind', 'shy', 'loud', 'funny', 'bossy', 'curious', 'calm', 'competitive'] as const;
export type SchoolPersonality = typeof schoolPersonalities[number];
export const interests = ['drawing', 'football', 'reading', 'science', 'music', 'puzzles', 'plants', 'storytelling', 'crafts'];
export const clubs = ['Art', 'Football', 'Reading', 'Science', 'Music'] as const;
export const games = ['Hopscotch', 'Skipping rope', 'Chalk mazes', 'Follow the leader'];
export const campusOpeners = [
  ['You catch {detail}.','You turn towards {detail}.','You reach for {detail}.','You watch {detail}.','You stop to notice {detail}.','You take a closer look at {detail}.','You make room for {detail}.','You look back at {detail}.','You listen for a moment, then find {detail}.','You take your time with {detail}.','You find yourself thinking about {detail}.','Before long, you notice {detail}.'],
  ['You stop at {detail}.','You lean over for {detail}.','You look up at {detail}.','Around the corner, there is {detail}.','You pause beside {detail}.','The next thing you see is {detail}.','You slow down when you notice {detail}.','You keep an eye on {detail}.','One small part of the day is {detail}.','You notice {detail} on the way through.','You look for a moment at {detail}.','You carry on after noticing {detail}.'],
  ['You notice {detail}.','You point out {detail}.','You try not to miss {detail}.','You remember {detail}.','You stop and take in {detail}.','A little later, you come across {detail}.','You pay attention to {detail}.','You find a moment for {detail}.','Something draws you towards {detail}.','You look closely at {detail}.','You take another moment with {detail}.','You keep thinking about {detail}.'],
  ['One thing you notice is {detail}.','You stop to have another look at {detail}.','Afterwards you remember {detail}.','The part you look at twice is {detail}.','You give yourself time to notice {detail}.','A small part of the day stays with you: {detail}.','You find a new detail in {detail}.','There is a little more to {detail} than you expected.','You stay with {detail} for a moment.','You think about {detail} on the way home.','You notice {detail} after everyone else moves on.','You take one careful look at {detail}.'],
  ['Up close there is {detail}.','The part you remember later is {detail}.','The thing you nearly miss is {detail}.','You take your time noticing {detail}.','A detail you keep is {detail}.','You look again and find {detail}.','The moment settles around {detail}.','You make a little space for {detail}.','You notice the small things in {detail}.','After a while, you remember {detail}.','You think back to {detail}.','You stop and look once more at {detail}.'],
  ['At the end of it all, you remember {detail}.','The thing you nearly miss is {detail}.','The rest goes quickly, except for {detail}.','One small detail stays with you: {detail}.','You hold on to the memory of {detail}.','You take a breath and notice {detail}.','There is time to appreciate {detail}.','Later, one part comes back to you: {detail}.','You notice how much {detail} matters to you.','You give the moment with {detail} your attention.','You look back and find {detail}.','You are glad you made time for {detail}.'],
] as const;
export const campusArrivalLines = [
  'You see {person} set a new bag on the spare hook.', 'A new classmate, {person}, takes the desk near the window.',
  '{person} finds a place for their books beside the class shelf.', 'You and {person} trade a small wave before the lesson starts.',
  '{person} checks the room number, then joins the class line.', 'You notice {person} looking for the right coat peg.',
  '{person} arrives with a freshly sharpened pencil case.', 'The teacher introduces {person}, who gives the room a curious look.',
  '{person} chooses a seat where they can see the board clearly.', 'You make a little space as {person} joins the table group.',
  '{person} brings a notebook with a bright label on the front.', 'You hold the classroom door while {person} carries in a project box.',
  '{person} asks where everyone leaves their lunch bags.', 'You notice {person} studying the pictures on the classroom wall.',
  '{person} gives a quiet hello while unpacking their things.', 'A new name, {person}, appears on the class list this morning.',
  '{person} sits nearby and lines up their pencils.', 'You point {person} towards the shelf where the storybooks go.',
  '{person} arrives just before the bell and finds an open chair.', 'You hear {person} ask which page the class is on.',
  '{person} brings a folded timetable and checks it twice.', 'You and {person} both reach for the same stack of paper.',
  '{person} smiles when someone shows them where the art supplies are.', 'You notice {person} saving a spot for their coat by the door.',
] as const;
export const timetable = [
  ['Morning', 'Reading circle and number work'], ['Midday', 'Lunch and time outside'],
  ['Afternoon', 'Art, projects and a story before home'],
] as const;
export const homeTimetable = [
  ['Morning', 'Reading and maths at the table'], ['Midday', 'Lunch, a walk or quiet play'],
  ['Afternoon', 'A project with things from home'],
] as const;
export const hints: Record<SchoolPersonality, string> = {
  kind: 'Makes room for people', shy: 'Takes time to speak', loud: 'Easy to hear across a room', funny: 'Notices the funny parts',
  bossy: 'Likes to make the plan', curious: 'Asks another question', calm: 'Usually takes their time', competitive: 'Likes keeping score',
};
export const teacherReplies: Record<SchoolPersonality, string> = {
  kind: '{teacher} explains it again at your desk.', shy: '{teacher} points you to the example without making a fuss.',
  loud: '{teacher} repeats the important bit so everyone can hear.', funny: '{teacher} gives the example a slightly silly name.',
  bossy: '{teacher} draws a line beneath the step to do next.', curious: '{teacher} asks you to show how you worked it out.',
  calm: '{teacher} leaves you time to finish thinking.', competitive: '{teacher} asks whether you can beat your own last try.',
};
export const refusal = [
  '{person} said maybe another time and kept sorting their things.',
  '{person} gave a small smile and went back to what they were doing.',
  '{person} listened for a moment but already had a plan.',
  '{person} shook their head gently, then made room for you to pass.',
  '{person} said they were finishing something and looked back down.',
  '{person} answered softly and turned to put their things away.',
  '{person} said they would leave it for today.',
  '{person} stopped to listen, then waved on their way out.',
  '{person} had already promised to meet someone.',
  '{person} said thanks and took another seat.',
  '{person} looked at the clock and said perhaps later.',
  '{person} gave a little wave without stopping.',
];
export const positive = [
  '{person} saved a spot for you.', '{person} asked if you could do it again tomorrow.',
  '{person} made a little room for your things.', '{person} stayed a bit longer to chat.',
  '{person} turned the page so you could see too.', '{person} left the bench free on your side.',
  '{person} asked you to show them again.', '{person} waited for you to catch up at the door.',
  '{person} nudged a pencil across the table for you.', '{person} remembered to tell you one more thing.',
  '{person} stayed to hear what happened next.', '{person} grinned and moved their bag from the spare chair.',
];

type SchoolAction = { id: string; label: string; detail: string; target: 'peer' | 'teacher' | 'class'; rule: 'small' | 'regular' | 'older' | 'teacher' | 'club' | 'mischief' };
export const schoolActions: readonly SchoolAction[] = [
  { id:'talk',label:'Talk to a classmate',detail:'two quiet words by the door',target:'peer',rule:'small' },
  { id:'lunch',label:'Sit together at lunch',detail:'a corner of bench left empty for you',target:'peer',rule:'small' },
  { id:'snack',label:'Share a snack',detail:'one cracker split with a snap',target:'peer',rule:'regular' },
  { id:'pencil',label:'Lend a pencil',detail:'a pencil with bite marks near the eraser',target:'peer',rule:'small' },
  { id:'game',label:'Ask to join a game',detail:'the moment the game stopped for you to ask',target:'peer',rule:'small' },
  { id:'invite',label:'Invite someone over',detail:'a plan made in the last minutes before home time',target:'peer',rule:'regular' },
  { id:'note',label:'Pass a note',detail:'a square of paper folded to the size of your thumb',target:'peer',rule:'older' },
  { id:'drawing',label:'Compliment a drawing',detail:'a careful line running all the way around a cat',target:'peer',rule:'regular' },
  { id:'joke',label:'Tell a joke',detail:'half a second of quiet before the punchline landed',target:'peer',rule:'regular' },
  { id:'project',label:'Work on a group project',detail:'the glue drying before anyone agreed where to stick the title',target:'peer',rule:'older' },
  { id:'stuck',label:'Help someone who is stuck',detail:'a rubbed-out answer still showing through the paper',target:'peer',rule:'older' },
  { id:'ask',label:'Ask the teacher for help',detail:'a fingertip pointing at the missing step',target:'teacher',rule:'teacher' },
  { id:'stay',label:'Stay after class to chat',detail:'the sound of the last chair being pushed in',target:'teacher',rule:'teacher' },
  { id:'tidy',label:'Help the teacher tidy',detail:'a stack of exercise books sliding sideways',target:'teacher',rule:'teacher' },
  { id:'hand',label:'Raise your hand',detail:'an elbow that started to ache while you waited',target:'teacher',rule:'teacher' },
  { id:'read',label:'Read aloud',detail:'a word you went back and said again',target:'teacher',rule:'teacher' },
  { id:'sports',label:'Take part in sports day',detail:'a finish line made of two cones that did not match',target:'class',rule:'regular' },
  { id:'club',label:'Join a club',detail:'a chair pulled into a circle after school',target:'class',rule:'club' },
  { id:'playground',label:'Pick a playground game',detail:'chalk dust rubbed into the heel of a shoe',target:'class',rule:'small' },
  { id:'whisper',label:'Whisper in class',detail:'a whisper that carried farther than you meant',target:'teacher',rule:'mischief' },
  { id:'doodle',label:'Doodle in the margins',detail:'a tiny house squeezed between two sums',target:'teacher',rule:'mischief' },
  { id:'forget',label:'Forget your homework',detail:'an empty pocket where the folded sheet should be',target:'teacher',rule:'mischief' },
];
export type CampusAction = typeof schoolActions[number];
export const mischiefReplies: Record<SchoolPersonality, string> = {
  kind:'{teacher} reminds you quietly to get back on track.', shy:'{teacher} leaves a small reminder on your desk.',
  loud:'{teacher} calls the room back to the lesson.', funny:'{teacher} says the drawing can wait for the next blank page.',
  bossy:'{teacher} points to the instruction at the top.', curious:'{teacher} asks what got in the way this time.',
  calm:'{teacher} waits for you to settle.', competitive:'{teacher} asks you to finish one line before you move on.',
};
