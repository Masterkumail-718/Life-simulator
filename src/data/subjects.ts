import { schoolTemplates } from './schoolTemplates';
import { teens as c, life } from '../config';
export const subjects = ['language','english','maths','science','history','art','pe','elective'] as const;
export type Subject = typeof subjects[number];
const names = ['Language arts','English','Mathematics','Science','History','Art','Physical education','Computing'];
const difficulties=c.grade.difficulties;
export const courses = Object.fromEntries(Object.keys(schoolTemplates).map(key => [key,
  subjects.map((id,i)=>({id,name:names[i],difficulty:difficulties[i]}))]));
export function displayGrade(score:number, scale:string){
  const g=c.grade;
  if(scale==='letters') return ['F','D','C','B','A','A+'][g.thresholds.filter(n=>score>=n).length];
  if(scale==='bands') return 'Band '+Math.max(1,Math.ceil(score*g.bands/life.points));
  if(scale==='gpa') return (score*g.gpa/life.points).toFixed(1)+' GPA';
  return score+'%';
}
export const schoolCopy = {
  title:'Secondary school', back:'Back to life', campus:'Campus and classmates', focus:'Focus', focused:'Focused ✓',
  homework:'Homework', on:'On', off:'Off', skip:'Skip classes this month', skipped:'You missed several classes.',
  attendance:'Attendance', warning:'Your attendance has dropped. A teacher offers to help you catch up.',
  report:'Term report', talk:'Ask for advice', bond:'Bond', drop:'Leave school', return:'Return to school',
  dropped:'You left school and put your studies on hold.', returned:'You enrolled again and picked up your studies.',
  quiz:'Start a quiz', next:'Next question', finish:'Finish round', right:'Correct', wrong:'Review the answer',
  result:'Final result', retry:'Retake exam', failed:'You can sit the exam again.', passed:'You completed your final exam.',
  retryLog:'You returned for a second sitting.', noExam:'You left before the final exam.',
  tiers:['A foundation course could open doors.','Some courses are within reach.','Many programmes are open to you.','Selective courses are within reach.','You can apply to the most competitive programmes.'],
  traits:['Patient','Direct','Enthusiastic','Methodical'],
  voices:[['Your patience paid off.','Take it one step at a time.','Let’s practise this together.'],
    ['Strong work. Keep it up.','Check your reasoning.','Start again with the basics.'],
    ['What a breakthrough!','I loved seeing you try.','Let’s find a topic you love.'],
    ['Your notes show real precision.','Try a weekly review.','Bring one question to each lesson.']],
  arrows:['↘','→','↗'], continue:'Continue', teachers:['Ali','Lin','Silva','Kim','Khan','Sato','Patel','Diallo','Costa','Lee','Singh','Chen'],
};
