import type { life, Mood } from '../config';

export const categories = ['Play', 'Explore', 'Taste', 'Rest', 'Learn'] as const;
export type Category = typeof categories[number];
export type Activity = {
  id: keyof typeof life.activity;
  label: string;
  category: Category;
  group?: string;
  moods: readonly Mood[];
  sound: string;
  texts: readonly [string, string, ...string[]];
  discovery?: string;
  findsFood?: boolean;
};

export const foods = ['peaches', 'soft pears', 'sweet potato', 'plain yogurt', 'warm oatmeal', 'mashed banana'];

export const activities: readonly Activity[] = [
  { id: 'hobby', label: 'Work on a hobby', category: 'Learn', moods: ['favorite', 'quiet'], sound: 'crib.wav',
    texts: ['You cleared a corner of the table for your project.', 'You fixed the part that kept slipping loose.', 'You saved a little piece to try another way tomorrow.'], discovery: 'You found a way to make the rough edge smooth.' },
  { id: 'nature', label: 'Keep a nature notebook', category: 'Explore', moods: ['favorite', 'quiet'], sound: 'explore.wav',
    texts: ['You counted the veins on a leaf before drawing it.', 'You wrote down where you saw a bird land.', 'You rubbed a pencil over paper to catch the pattern of bark.'], discovery: 'You noticed two trees with nearly identical leaves.' },
  { id: 'blocks', label: 'Blocks', category: 'Play', group: 'Play with toys', moods: ['favorite', 'quiet'], sound: 'crib.wav',
    texts: ['You stacked two blocks and watched the tower topple.', 'You turned a wooden block over and over in your hands.'], discovery: 'You fitted a little block neatly inside another.' },
  { id: 'stuffed', label: 'Stuffed animal', category: 'Play', group: 'Play with toys', moods: ['quiet', 'favorite'], sound: 'cuddle.wav',
    texts: ['You hugged your stuffed animal until its ears folded.', 'Your stuffed animal came along for a little adventure.'], discovery: 'You found a soft ear that was just right to hold.' },
  { id: 'car', label: 'Toy car', category: 'Play', group: 'Play with toys', moods: ['favorite'], sound: 'crib.wav',
    texts: ['You rolled your toy car along the rug.', 'You tried sending the little car under a cushion.'], discovery: 'The car rolled all the way to the other end of the rug.' },
  { id: 'rattle', label: 'Rattle or drum', category: 'Play', group: 'Play with toys', moods: ['loud', 'favorite'], sound: 'crib.wav',
    texts: ['You shook a rattle and waited for the next sound.', 'You tapped out a little rhythm.'], discovery: 'You made the same rhythm twice.' },
  { id: 'book', label: 'Picture book', category: 'Play', group: 'Play with toys', moods: ['quiet', 'favorite'], sound: 'window.wav',
    texts: ['You turned to the same picture again.', 'You traced a shape on the page.'], discovery: 'You recognized an animal before the page turned all the way.' },
  { id: 'peekaboo', label: 'Peekaboo', category: 'Play', moods: ['favorite'], sound: 'crib.wav',
    texts: ['You giggled when a face appeared from behind a blanket.', 'You waited for the familiar surprise.'], discovery: 'This time you hid your own face first.' },
  { id: 'crayons', label: 'Draw with crayons', category: 'Play', moods: ['quiet', 'favorite'], sound: 'crib.wav',
    texts: ['You drew a long line that wandered off the paper.', 'Two crayon colors met in the middle of your drawing.'], discovery: 'You drew a shape you wanted to show someone.' },
  { id: 'window', label: 'Look out the window', category: 'Explore', moods: ['quiet', 'favorite'], sound: 'window.wav',
    texts: ['You watched the light move across the windowsill.', 'You looked out until a bird crossed the sky.'], discovery: 'You noticed a shadow moving before you spotted the branches.' },
  { id: 'crawl', label: 'Crawl around the house', category: 'Explore', moods: ['favorite'], sound: 'explore.wav',
    texts: ['You crawled into a patch of sunlight.', 'You rounded a corner and found a room you knew.'], discovery: 'You reached the far side of the rug by yourself.' },
  { id: 'garden', label: 'Explore the garden', category: 'Explore', moods: ['favorite'], sound: 'explore.wav',
    texts: ['You leaned down to look closely at a leaf.', 'You followed a little path between the plants.'], discovery: 'A butterfly stopped close enough for you to see its wings.' },
  { id: 'walk', label: 'Neighbourhood walk with a parent', category: 'Explore', moods: ['loud', 'favorite'], sound: 'explore.wav',
    texts: ['You went for a walk and counted familiar doors.', 'You took the long way home with a parent.'], discovery: 'You found a friendly chalk drawing on the pavement.' },
  { id: 'taste', label: 'Try new foods', category: 'Taste', moods: ['favorite'], sound: 'taste.wav',
    texts: ['You tried a little bite of something new.', 'You took a moment to decide what you thought of the first taste.'], findsFood: true },
  { id: 'nap', label: 'Nap', category: 'Rest', moods: ['quiet'], sound: 'rest.wav',
    texts: [
      'You woke with a warm cheek and a little more energy.',
      'You drifted off to the sounds of home.',
      'You pulled the shade partway down and slept in the quiet.',
      'When you opened your eyes, the sunlight had moved to the other wall.',
      'You fell asleep before you could find a comfortable place for both feet.',
      'The cushions were cool when you lay down and warm when you woke.',
      'Your eyes shut while you listened to someone washing up.',
      'You put your things down and gave yourself a moment to sleep.',
      'A soft knock at the door woke you gently from your nap.',
      'You discovered a crease from the cushion across your wrist.',
      'The room looked a little unfamiliar when you first sat up.',
      'Outside, someone was sweeping the steps when you woke.',
    ] },
  { id: 'quiet', label: 'Quiet time', category: 'Rest', moods: ['quiet'], sound: 'rest.wav',
    texts: [
      'A quiet corner gave you some room to breathe.',
      'You sat by yourself until you felt ready to play.',
      'You let the chair hold you for a few unhurried minutes.',
      'The only sound nearby was a clock on the wall.',
      'You folded a blanket while the room slowly settled.',
      'You left your shoes by the door and took a slow breath.',
      'The house felt peaceful when you stopped and listened.',
      'You noticed the grain in the table while you sat down to rest.',
    ] },
  { id: 'daydream', label: 'Daydream by the window', category: 'Rest', moods: ['quiet'], sound: 'rest.wav',
    texts: [
      'You imagined where the clouds were going.',
      'You watched the window light change without looking away.',
      'A cloud looked like a boat until the wind stretched it out.',
      'You wondered which streets the bus had already passed.',
      'Two birds landed on a wire and you imagined where they had been.',
      'You pictured all the rooms behind the little windows across the road.',
      'The reflection on the glass made the room look twice as wide.',
      'You watched a leaf sail farther down the pavement than you expected.',
    ] },
  { id: 'words', label: 'Copy words with a parent', category: 'Learn', moods: ['favorite'], sound: 'cuddle.wav',
    texts: ['You tried a familiar word with a new sound at the end.', 'You and a parent took turns saying the same word.'], discovery: 'One new word came out the way you meant it to.' },
  { id: 'songs', label: 'Count and sing songs', category: 'Learn', moods: ['loud', 'favorite'], sound: 'crib.wav',
    texts: ['You counted along, then sang the last part louder.', 'You remembered the tune before the words.'], discovery: 'The whole chorus came back to you.' },
];
