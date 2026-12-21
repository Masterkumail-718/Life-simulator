import { readFileSync } from 'node:fs';
import { file, subjects } from './generate-questions.mjs';
import { mathBank } from './math-questions.mjs';

export function validateBank(banks, minimum = 15) {
  const errors = [], ids=new Set(), prompts=new Set();
  let count=0;
  for (const { subject, grade, questions } of banks) {
    const label=subject+' '+grade;
    if(!Array.isArray(questions) || questions.length<minimum) {
      errors.push(label+' needs at least '+minimum+' questions');
      if(!Array.isArray(questions)) continue;
    }
    for(const q of questions) {
      count++;
      if(!q || typeof q.id!=='string' || !q.id.trim()) { errors.push(label+' has a missing question ID'); continue; }
      if(ids.has(q.id)) errors.push('Duplicate ID '+q.id);
      ids.add(q.id);
      if(typeof q.prompt!=='string' || !q.prompt.trim()) errors.push('Missing prompt in '+q.id);
      else {
        const prompt=q.prompt.toLowerCase().replace(/\s+/g,' ').trim();
        if(prompts.has(prompt)) errors.push('Duplicate prompt in '+q.id+': '+q.prompt);
        prompts.add(prompt);
      }
      if(q.subject!==subject || q.grade!==grade || !['easy','medium','hard'].includes(q.difficulty)
        || typeof q.explanation!=='string' || !q.explanation.trim()) errors.push('Invalid metadata in '+q.id);
      if(!Array.isArray(q.options) || q.options.length!==4 || q.options.some(o=>typeof o!=='string' || !o.trim())
        || new Set(q.options.map(o=>String(o).toLowerCase().trim())).size!==4) errors.push('Invalid options in '+q.id);
      if(!Number.isInteger(q.correctIndex) || q.correctIndex<0 || q.correctIndex>=4) errors.push('Invalid correctIndex in '+q.id);
    }
  }
  return {count,errors};
}

export function readBanks() {
  return subjects.flatMap(subject=>Array.from({length:6},(_,grade)=>({
    subject, grade, questions:JSON.parse(readFileSync(file(subject,grade),'utf8')),
  })));
}

if (process.argv[1]?.endsWith('check-questions.mjs')) {
  const {teens:{quiz}}=await import('../src/config.ts');
  const {bank,pairs}=await import('../src/data/teenQuestions.ts');
  const teen=bank(quiz.options,quiz.bands);
  const banks=[...readBanks(),...Object.keys(pairs).map(subject=>({subject,grade:'secondary',questions:teen.filter(q=>q.subject===subject).map(q=>({...q,grade:'secondary',difficulty:['easy','medium','hard'][q.band-1]}))}))];
  const {count,errors}=validateBank(banks,quiz.minimum/Object.keys(pairs).length);
  errors.push(...validateBank(banks.filter(b=>b.grade!=='secondary')).errors);
  if(teen.length<quiz.minimum || Object.keys(pairs).some(s=>new Set(teen.filter(q=>q.subject===s).map(q=>q.band)).size!==quiz.bands)) errors.push('Incomplete teen bank');
  for(const item of teen) if(!item.explanation?.trim()||!item.explanation.startsWith(item.options[item.correctIndex]+' — ')||!Object.hasOwn(pairs,item.subject)||!Number.isInteger(item.band)||item.band<1||item.band>quiz.bands) errors.push('Invalid teen question '+item.id);
  for(const bank of banks.filter(bank=>bank.subject==='Math')){
    if(JSON.stringify(bank.questions)!==JSON.stringify(mathBank(bank.grade))) errors.push('Math bank differs from the generator at grade '+bank.grade);
  }
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
  else console.log('Validated '+count+' questions in '+banks.length+' subject and grade banks.');
}
