import { clamp, life, task05, teens as c } from './config';
import { type Save, record, roll, syncPlannerSchedule, yearsAt } from './life';
import { chooseSurname } from './data/names/pools';
import { courses, schoolCopy as text, subjects } from './data/subjects';
import { bank } from './data/teenQuestions';
import { schoolTemplates } from './data/schoolTemplates';
import { actionPoints } from './sim/planner';
const {grade:g,exam:e,quiz:q}=c;
export const questions=bank(q.options,q.bands);
export const template=(s:Save)=>schoolTemplates[s.country.schoolTemplate];
export const courseList=(s:Save)=>courses[s.country.schoolTemplate];
const points=(n:number)=>Math.round(clamp(n/life.points)*life.points);
const mean=(a:number[])=>a.reduce((x,y)=>x+y,0)/a.length;
import { socialMonth,socialState } from './teenLife';
export function freshTeen(){
 return {...socialState(),grades:subjects.map(()=>Number(g.initial)),trend:subjects.map(()=>0),attendance:Number(life.points),
  focus:[] as number[], homework:false, dropped:false, skipped:-1, warning:false, history:[] as number[],
  teachers:[] as {name:string,trait:number,bond:number,last:number}[], report:[] as number[],term:0,
  finished:false, eligibility:0, score:-1, attempts:0, used:[] as string[], rounds:0, round:[] as string[], answer:-1, notice:''};
}
export type Teen=ReturnType<typeof freshTeen>;
export function prepare(s:Save){
 const t=s.teen;
 if(!t.teachers.length){
  const seen=new Set<string>();
  t.teachers=subjects.map((_,i)=>{
   let name=chooseSurname(s.country.namePool,roll(s));
   if(!name||seen.has(name)) name=text.teachers.find(n=>!seen.has(n))!;
   seen.add(name);
   return {name,trait:(s.seed+i) % text.traits.length,bond:g.bond,last:-1};
  });
 }
}
export function grade(s:Save,i:number,luck:number){
 const t=s.teen,a=s.stats, h=s.planner.hours;
 const profile=s.mind==='typical'?0:t.focus.includes(i)?g.profile:-g.profile;
 const target=g.base-courseList(s)[i].difficulty*g.difficulty+a.smarts*g.smarts+a.curiosity*g.curiosity
 +Math.min(g.maxStudy,h.study)*g.study-a.stress*g.stress-s.sleepDebt/task05.planner.sleepDebtCap*g.debt
 +(t.teachers[i]?.bond??g.bond)*g.teacher+(luck-.5)*g.luck+profile
 +(s.mindProfileState==='supported'?g.support:0)+(t.homework?g.homework:0)
 +(t.focus.length?t.focus.includes(i)?g.focus:g.other:0)-(life.points-t.attendance)*g.absence-h.phone*c.social.phoneGrade;
 return points(g.inertia*t.grades[i]+(1-g.inertia)*target);
}
export function tier(score:number){return 1+e.tiers.filter(n=>score>=n).length}
export function exam(s:Save){
 const t=s.teen;
 if(t.score>=e.pass)return;
 if(t.dropped){t.eligibility=1; record(s,text.noExam,['school']);return}
 const avg=mean(t.history.length?t.history:t.grades);
 t.score=points(avg*e.grades+s.stats.smarts*e.smarts+Math.min(g.maxStudy,s.planner.hours.study)*e.study
  -s.stats.stress*e.stress-s.sleepDebt/task05.planner.sleepDebtCap*e.debt+(roll(s)-.5)*e.luck
  +t.attempts*e.retake+(s.mindProfileState==='supported'?g.support:0));
 if(t.attempts++)record(s,text.retryLog,['exam']);
 t.eligibility=tier(t.score);
 record(s,template(s).finalExams.at(-1)!.name+' · '+t.score+'% · '+(t.score<e.pass?text.failed:text.passed),['exam']);
}
export function teenMonth(s:Save){
 const age=yearsAt(s.ageMonths),t=s.teen;
 if(age<c.start)return;
 prepare(s);
 t.rounds=0;t.round=[];t.answer=-1;
 if(!t.dropped && s.ageMonths>c.start*life.monthsPerYear){
  if(t.skipped!==s.ageMonths-1)t.attendance=Math.min(life.points,t.attendance+g.recover);
  if(t.homework)s.stats.energy=clamp(s.stats.energy-g.homeworkCost);
  const grades=t.grades.map((_,i)=>grade(s,i,roll(s)));
  t.trend=grades.map((v,i)=>Math.sign(v-t.grades[i]));t.grades=grades;
  t.history.push(mean(grades));t.history=t.history.slice(-e.history);
  const terms=template(s).terms;
  if(age===c.final || (s.world.calendarMonth+1-terms.startMonth)%(life.monthsPerYear/terms.count)===0){
    t.report=[...grades];t.term++;
  }
 }
 socialMonth(s);
 if(age===c.final)exam(s);
}
export function schedule(s:Save){
 syncPlannerSchedule(s,false);
 s.actionPoints=actionPoints(s.planner);
}
export function enrol(s:Save){
 const t=s.teen;t.dropped=!t.dropped;
 if(t.dropped){t.club=-1;t.homework=false;t.round=[]}
 record(s,t.dropped?text.dropped:text.returned,['school']);schedule(s);
}
export function skip(s:Save){
 const t=s.teen;
 if(t.skipped===s.ageMonths)return;
 t.skipped=s.ageMonths;t.attendance=Math.max(0,t.attendance-g.skip);
 record(s,text.skipped,['attendance']);
 if(t.attendance<g.attendanceWarning&&!t.warning){
  t.notice=text.warning;t.warning=true;record(s,text.warning,['attendance']);
 }
}
export function available(s:Save){
 const t=s.teen,age=yearsAt(s.ageMonths);
 if(t.dropped||age<c.start||age>=c.final||t.rounds>=q.rounds)return [];
 return questions.filter(item=>!t.used.includes(item.id));
}
export function startRound(s:Save){
 const t=s.teen,pool=available(s);
 if(t.round.length||pool.length<q.size)return;
 for(let i=0;i<q.size;i++)t.round.push(pool.splice(Math.floor(roll(s)*pool.length),1)[0].id);
 t.used.push(...t.round);t.rounds++;t.answer=-1;
}
export function answer(s:Save,index:number){
 const t=s.teen,item=questions.find(v=>v.id===t.round[0]);
 if(!item||t.answer>=0||index<0||index>=q.options||yearsAt(s.ageMonths)>=c.final)return;
 t.answer=index;
 if(item.correctIndex===index){
  const i=subjects.findIndex(v=>v===item.subject);
  t.grades[i]=points(t.grades[i]+q.boost);
 }
}
