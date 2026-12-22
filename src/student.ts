import {uni as c,life,teens,task05,clamp} from './config';
import {type Save,yearsAt,record,roll} from './life';
import {skillGain} from './data/skills';
import {chooseName,chooseSurname} from './data/names/pools';
import {d,societies,studentJobs,stories} from './data/student';
import {major,skill} from './university';
import {schedule,template} from './teen';
import {sports} from './data/teenLife';
const r=c.study,points=life.points;
const score=(v:number)=>Math.round(clamp(v/points)*points);
const average=(a:number[])=>a.reduce((x,y)=>x+y,0)/a.length;
export type Contact={name:string,trait:string,bond:number,last:number,age:number};
type Course={name:string,grade:number,prof:Contact};
export function studentState(){
 return {courses:[] as Course[],focus:[] as number[],termScores:[] as number[],attendance:1,probation:false,houseDue:true,
  roommates:[] as Contact[],friends:[] as Contact[],society:-1,highlight:'',intern:false,appliedYear:-1,
  seen:[] as number[],queue:[] as string[],paused:false,examBonus:0,missed:-1,latest:'',best:'',top:-1};
}
export function contact(s:Save,prof=false):Contact{
 const pool=s.country.namePool;
 return {name:prof?chooseSurname(pool,roll(s)):chooseName(pool,'neutral',roll(s)),trait:d.traits[Math.floor(roll(s)*d.traits.length)],
 bond:r.bondStart,last:-1,age:life.finalAge+Math.floor(roll(s)*r.friendAge)};
}
export const year=(s:Save)=>Math.floor(s.university.months/life.monthsPerYear)+1;
export function courses(s:Save){
 const t=s.university;
 t.focus=[];t.attendance=1;t.examBonus=0;
 t.courses=Array.from({length:c.courses},(_,i)=>({name:major(s).name+' · '+d.courses[(i+t.termScores.length*c.courses)%d.courses.length],grade:c.starting,prof:contact(s,true)}));
}
export function house(s:Save,index:number){
 const t=s.university;t.housing=index;t.houseDue=false;
 t.roommates=index===1||index===2?[contact(s)]:[];
 record(s,d.housing[index]+' · '+d.year+' '+year(s),['housing']);
}
export function pause(s:Save){
 const t=s.university;t.paused=!t.paused;t.mode=t.paused?'choice':'study';
 record(s,t.paused?d.out:d.back,['study']);schedule(s);
}
export function club(s:Save,i:number){return i===0?sports(s.country.id):societies[i][0]}
export function gradeClass(gpa:number){return r.classes.filter(x=>gpa>=x).length}
export function display(s:Save,n:number){
 const scale=template(s).university.gradingScale;
 if(scale.includes('GPA'))return d.labels[0]+' '+(n*r.gpa/points).toFixed(2);
 if(scale.includes('honours'))return d.honours[gradeClass(n)];
 if(scale.includes('ECTS'))return d.ects[gradeClass(n)];
 return Math.round(n)+d.labels[3];
}
export function mark(s:Save,i:number,luck:number){
 const t=s.university,a=s.stats,m=major(s);
 return score(r.base-m.difficulty*r.difficulty*c.load[t.track]+Math.min(s.planner.hours.study,teens.grade.maxStudy)*r.study+
  a.smarts*r.smarts+skill(s,m)*points*r.skill-a.stress*r.stress-s.sleepDebt/task05.planner.sleepDebtCap*r.debt+
  (t.attendance-1)*r.attendance+t.courses[i].prof.bond*r.bond+(luck-.5)*r.luck+
  (t.focus.length?t.focus.includes(i)?r.focus:r.penalty*-1:0));
}
export function studentMonth(s:Save){
 const t=s.university,m=major(s),month=t.months%life.monthsPerYear;
 for(const p of [...t.friends,...t.roommates])p.bond=clamp(p.bond-r.drift);
 for(const p of s.people)if(p.schoolSocial?.bonded)p.closeness=clamp(p.closeness-r.drift);
 for(const key of m.skills)s.skills[key]=skillGain(s.skills[key],r.skillGain);
 if(t.job>=0){const key=studentJobs[t.job][1];s.skills[key]=skillGain(s.skills[key],r.jobSkill)}
 if(t.society>=0){
  const [,key,stat,event]=societies[t.society];
  s.skills[key]=skillGain(s.skills[key],teens.clubs.skill);s.stats[stat]=clamp(s.stats[stat]+teens.clubs.growth);
  if(!month){
   const won=roll(s)<r.season+s.skills[key]/points;
   t.highlight=club(s,t.society)+' · '+(won?d.win:d.practice)+event;
   record(s,d.season+' '+t.months/life.monthsPerYear+' · '+t.highlight,['society']);
  }
 }
 if(month===c.summer&&t.intern){
  t.intern=false;
  const accepted=roll(s)<r.internship+s.gpa/points*r.gradeOdds+skill(s,m)*r.skillOdds;
  if(accepted){s.references++;const key=m.skills[0];s.skills[key]=skillGain(s.skills[key],r.experience)}
  t.notice=d.year+' '+year(s)+' · '+(accepted?d.accepted:d.declined);record(s,t.notice,['internship']);
 }
 const elapsed=(t.months-1)%c.term;
 t.courses.forEach((v,i)=>v.grade=score((v.grade*elapsed+mark(s,i,roll(s)))/(elapsed+1)));
 if(!month&&t.months<t.duration)t.houseDue=true;
 if(t.months%c.term===0)t.queue.push('exam');
 else if(t.months===1)t.queue.push('project');
 else if(t.months===2)t.queue.push('present');
 else if(t.months%teens.social.interval===0&&yearsAt(s.ageMonths)>=life.finalAge){
  const candidates=stories.map((_,i)=>i).filter(i=>!t.seen.includes(i));
  if(candidates.length){const id=candidates[Math.floor(roll(s)*candidates.length)];t.seen.push(id);t.queue.push(String(id))}
 }
}
export function finishTerm(s:Save,choice:number){
 const t=s.university;
 const bonus=[r.cram,r.skip,r.help][choice]+t.examBonus;
 if(choice===2)s.stats.energy=clamp(s.stats.energy-r.strain);
 else s.stats.stress=clamp(s.stats.stress+(choice===0?r.strain:-r.strain));
 for(const v of t.courses){
  v.grade=score(v.grade+bonus);
  if(v.grade>t.top){t.best=v.name;t.top=v.grade}
 }
 const term=average(t.courses.map(v=>v.grade));t.termScores.push(term);s.gpa=average(t.termScores);
 t.probation=s.gpa<r.probation;
 t.latest=[d.term,t.termScores.length,d.examChoices[choice],d.result,display(s,term),t.probation?d.probation:''].join(' ').trim();
 record(s,t.latest,['exam']);
 if(t.months>=t.duration)t.mode='graduate';else courses(s);
}
export function resolveStudent(s:Save,i:number){
 const t=s.university,key=t.queue.shift();
 if(!key)return;
 if(key==='exam'){finishTerm(s,i);return}
 const project=key==='project'||key==='present';
 const story=project?{key,prompt:key==='project'?d.team:d.present}:stories[Number(key)];
 const cheat=story.key==='cheating';
 let outcome=cheat?[d.honest,d.copy][i]:project?[d.lead,d.assist][i]:[d.talk,d.rest][i];
 if(cheat&&i){
  const caught=roll(s)<r.cheating;t.examBonus+=caught?r.caught:r.cheat;outcome=caught?d.caught:d.escaped;
  if(caught)s.stats.reputation=clamp(s.stats.reputation-r.strain);
 }
 if(story.key==='friend'||key==='project')t.friends.push(contact(s));
 if(story.key==='professor')t.courses[0].prof.bond=clamp(t.courses[0].prof.bond+r.contact);
 if(story.key==='win'||key==='present')t.examBonus+=r.help;
 if(story.key==='failure')t.probation=true;
 if(story.key==='money')t.balance-=c.costs.travel[0];
 if(!i)s.stats.charisma=clamp(s.stats.charisma+r.social);
 s.stats.stress=clamp(s.stats.stress+(i?-r.social:r.social));
 record(s,[story.prompt,outcome].join(' · '),[story.key]);
}
