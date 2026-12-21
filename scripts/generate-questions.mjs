import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { mathBank } from './math-questions.mjs';

export const location = new URL('../src/data/questions/', import.meta.url);
export const subjects = ['Math', 'Language', 'Science', 'Social Studies', 'Art'];
const slugs = (value) => value.toLowerCase().replaceAll(' ', '-');
export const file = (subject, grade) => new URL(`${slugs(subject)}-${grade}.json`, location);
const reverse = [
  'Which simple clue fits', 'Which description best fits', 'Which meaning is right for',
  'Which glossary clue defines', 'Which explanation matches', 'Which statement correctly explains',
];

function makeOptions(correct, others, index) {
  const options = [...others];
  options.splice(index, 0, correct);
  return options;
}

function factsBank(grade, subject, facts) {
  return facts.flatMap(([word, clue], i) => {
    const start = Math.floor(i / 5) * 5;
    const distractors = facts.slice(start, start + 5).filter(([term]) => term !== word).slice(0, 3);
    const id = `${slugs(subject)}-${grade}-${i}`;
    const first = i % 4, second = (i + 1) % 4, third = (i + 2) % 4;
    const explanation = `${word[0].toUpperCase()}${word.slice(1)} matches the clue “${clue}”.`;
    return [
      { id:id+'-term', grade, subject, prompt: `Which answer matches this ${subject} clue: ${clue}?`, correctIndex:first,
        options:makeOptions(word,distractors.map(([term])=>term),first), explanation, difficulty:'easy' },
      { id:id+'-clue', grade, subject, prompt: `${reverse[grade]} “${word}” in ${subject}?`, correctIndex:second,
        options:makeOptions(clue,distractors.map(([, definition])=>definition),second), explanation, difficulty:'medium' },
      { id:id+'-pair', grade, subject, prompt: `You wrote “${clue}” in your ${subject} notes. Which label and clue are correctly paired?`,
        correctIndex:third, options:makeOptions(`${word} — ${clue}`,distractors.map(([term],j)=>`${term} — ${distractors[(j+1)%3][1]}`),third),
        explanation, difficulty:'hard' },
    ];
  });
}

function generate() {
  mkdirSync(location, { recursive:true });
  const sections = readFileSync(new URL('./question-facts.txt',import.meta.url),'utf8').trim().split(/^# /m).filter(Boolean);
  for (const section of sections) {
    const [heading,...lines] = section.trim().split(/\r?\n/);
    const grade=Number(heading.at(-1)), subject=heading.slice(0,-2);
    const facts=lines.filter(Boolean).map(line=>line.split('|'));
    writeFileSync(file(subject,grade),JSON.stringify(factsBank(grade,subject,facts),null,2)+'\n');
  }
  for(let grade=0;grade<=5;grade++) writeFileSync(file('Math',grade),JSON.stringify(mathBank(grade),null,2)+'\n');
}

if (process.argv[2] === '--write') generate();
