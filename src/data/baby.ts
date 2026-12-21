import type { task04 } from '../config';

export type Frequency = keyof typeof task04.baby.frequency;
export type BabyStyle = keyof typeof task04.baby.effect;
export type Practice = 'smile' | 'roll' | 'sit' | 'crawl' | 'steps' | 'words' | 'sentences' | 'potty' | 'pretend';
type Entry = readonly [string, BabyStyle, string, Practice?];

// Each row has its own sensory detail, used by four outcome patterns.
export const babyBands: readonly (readonly Entry[])[] = [
  [
    ['Try to eat your toe','move','a foot that slipped past your mouth'], ['Grab {parent}’s finger','social','one knuckle warm in your fist'],
    ['Stare at the ceiling fan','quiet','the blur of one turning blade'], ['Cry for no reason','sound','a cry that surprised you too'],
    ['Giggle at your hands','social','two fists waving at different speeds','smile'], ['Blow bubbles','sound','a bubble that popped on your chin'],
    ['Kick the blanket','move','a corner of blanket sliding off'], ['Track the light','quiet','a pale square on the ceiling'],
    ['Wiggle in a clean nappy','move','cool air on your heels'], ['Watch a face','social','eyebrows going up and down','smile'],
    ['Taste your sleeve','quiet','a damp patch on a soft cuff'], ['Sneeze twice','sound','one tiny sneeze and one enormous one'],
  ],
  [
    ['Reach for {parent}’s nose','social','a nose just beyond your fingertips'], ['Roll onto your side','move','the rug coming up beside your cheek','roll'],
    ['Shake the rattle','sound','a rattle that answered every shake'], ['Spit up on {parent}','social','a wet patch that needed a fresh cloth'],
    ['Watch the curtains','quiet','a stripe of light that disappeared into a fold'], ['Pull off a sock','move','a sock that gave up before you did'],
    ['Pat the mirror','quiet','another palm arriving at the same time'], ['Hum into your bib','sound','a low buzz against your chest'],
    ['Grab a crinkly toy','sound','a crackle from one small squeeze'], ['Reach across the mat','move','the far corner of a soft mat','roll'],
    ['Find {parent} by their voice','social','a familiar voice behind your shoulder'], ['Rub a plush ear','quiet','a whole ear soft enough to fold'],
  ],
  [
    ['Bang a spoon','sound','the metallic ring of the spoon against the tray'], ['Try peekaboo','social','eyes appearing over the edge of a cloth'],
    ['Sit up to look around','move','the top of the basket coming into view','sit'], ['Drop a toy and wait','quiet','the pause before it came back'],
    ['Try to crawl under the sofa','move','a dark gap that looked wider from far away','crawl'], ['Babble at the television','sound','a voice that talked over your reply','words'],
    ['Brush the dog’s ear','quiet','a soft ear that moved away on its own'], ['Throw food from the high chair','move','a piece of banana landing flat'],
    ['Follow {parent}’s clap','social','a second clap just as you stopped listening'], ['Try the corner of the remote','quiet','a plastic edge before {parent} swapped in a teether'],
    ['Scrunch up a paper napkin','sound','a crunch that came from your fist'], ['Push a cushion out of your way','move','a cushion that slid a little at last','crawl'],
  ],
  [
    ['Cruise along the sofa','move','the seam you held as you took a sideways step','steps'], ['Empty the basket','quiet','a toy at the bottom you hadn’t seen'],
    ['Wave at {parent}','social','a wave coming right back'], ['Say a string of sounds','sound','a syllable you wanted to try again','words'],
    ['Spin a toy wheel','quiet','a spoke becoming a grey blur'], ['Chase a rolling cup','move','a cup that rolled in a circle'],
    ['Pass a block back and forth','social','a wooden block warm from another hand'], ['Explore a squeaky lid','sound','a squeak right before the lid shut'],
    ['Pull yourself up','move','knees that straightened all at once','steps'], ['Tap a hollow box','sound','a deeper sound from the middle'],
    ['Press your palm into porridge','quiet','a soft ridge between your fingers'], ['Hand {parent} a biscuit','social','crumbs in the crease of your palm'],
  ],
  [
    ['Take wobbly steps','move','a floorboard you crossed before sitting down','steps'], ['Climb one stair with {parent}','move','a step nearly as tall as your knee'],
    ['Empty a low drawer','quiet','the inside corner of a drawer you’d never seen'], ['Gently hug the pet','social','fur warm against one cheek'],
    ['Copy {parent} on the phone','sound','a hello said into a wooden block','words'], ['Make a mark on the wall','quiet','a crayon line where paper usually goes'],
    ['Say “no”','sound','a small no that came out louder than expected'], ['Try to put on shoes','move','a heel that would not go all the way in'],
    ['Splash in the bath','sound','water clapping against the side'], ['Offer {parent} an empty cup','social','a cup they pretended to sip','pretend'],
    ['Pull a pull-along toy','move','a wheel ticking across the threshold'], ['Sort two lids','quiet','one lid nesting exactly inside the other'],
  ],
  [
    ['Try two words together','sound','two words that stayed together this time','sentences'], ['Carry a soft bag','move','a bag that bumped both knees'],
    ['Help {parent} wipe the table','social','a damp trail left by the cloth'], ['Try the potty','social','cool plastic against the backs of your legs','potty'],
    ['Draw circles on paper','quiet','a circle with a small gap at the end'], ['Copy a bird call','sound','a much lower version of a sharp chirp'],
    ['Dress a stuffed animal','quiet','one toy ear stuck inside a sleeve','pretend'], ['Jump over a crack','move','both feet landing on the same side'],
    ['Ask for help with a zipper','social','the little pull between two fingers'], ['Drum on an upside-down bowl','sound','a single note from an empty bowl'],
    ['Pour sand between cups','quiet','the last few grains refusing to fall'], ['Pretend to sweep','move','a broom handle catching your shoulder','pretend'],
  ],
  [
    ['Line up toys','quiet','one wheel sticking out of an otherwise straight row'], ['Pretend to cook','social','a leaf you called soup','pretend'],
    ['Refuse a vegetable','social','a pea pushed to the exact edge of the plate'], ['Hide in a box','quiet','a scuff in the cardboard near your nose'],
    ['Run through the sprinklers','move','cold drops hitting the back of your ankles'], ['Say a big new word','sound','a long word you said carefully twice','sentences'],
    ['Practise asking for a turn','social','the pause before someone handed over the toy'], ['Ask “why?” again','sound','an answer that gave you another question'],
    ['Use the potty before playing','social','an interrupted game you could go back to','potty'], ['Balance along a chalk line','move','one heel touching the opposite toe'],
    ['Look for matching socks','quiet','two stripes that almost lined up'], ['Make up a marching song','sound','a tune that only had three notes'],
  ],
];

export const babyActions = babyBands.flatMap((entries, band) => entries.map(([label, style, detail, practice], index) =>
  ({ id: 'baby-' + band + '-' + index, band, label, style, detail, practice })));
export type BabyAction = typeof babyActions[number];

export const babyOutcomes = [
  'You notice {detail}.', 'There is {detail}. You stop for a moment.',
  'You find {detail} right in front of you.', 'You look again at {detail}.',
] as const;
