import {life,uni as c,task05} from '../src/config';
import {advanceMonth,createLife,resolveEvent,syncPlannerSchedule} from '../src/life';
import {events} from '../src/data/events';
import {enroll,autoChoice} from '../src/childhood';
import {syncCampus} from '../src/campus';
import {checkup,chooseStory} from '../src/teenLife';
import {createPlanner,constraintsHold} from '../src/sim/planner';
import {apply,select,waitlist,beginStudy} from '../src/university';
import {majors} from '../src/data/majors';
import {resolveStudent,house,pause} from '../src/student';
import {graduate} from '../src/degree';
import {mkdir,writeFile} from 'node:fs/promises';
const sample=c.sample,outcomes={admitted:0,rejected:0,waitlisted:0,scholarship:0,dropout:0,graduate:0};
let stuck=0,lines=0,repeated=0;
for(let seed=1;seed<=sample.lives;seed++){
 let s=createLife(seed,false);
 s.ageMonths=sample.start*life.monthsPerYear;
 enroll(s);syncCampus(s);s.planner=createPlanner(sample.start,seed%2?'Balanced':'Study hard');syncPlannerSchedule(s,false);
 const step=()=>{
  const before=s.ageMonths;s=advanceMonth(s);
  if(before===s.ageMonths||!constraintsHold(s.planner))throw Error('Blocked month '+before);
  while(s.pending.length){
   const event=events.find(v=>v.id===s.pending[0])!;
   const next=resolveEvent(s,event,event.choices?autoChoice(s,event.choices.length):undefined);
   if(next===s)throw Error('Blocked school event');
   s=next;
  }
  if(s.teen.story>=0)chooseStory(s,!!(seed%2));
  if(s.teen.checkup)checkup(s,true);
  s.teen.notice='';
 };
 while(s.ageMonths<life.finalAge*life.monthsPerYear)step();
 s.teen.graduation=true;s.teen.finished=true;
 const t=s.university;
 for(let round=0;round<c.maxTier&&!t.major;round++){
  for(const m of [majors.find(v=>v.key==='medicine')!,majors.find(v=>v.key==='marketing')!,majors.find(v=>v.key==='history')!]){
   const o=apply(s,m)!;outcomes[o.result]++;
   if(o.result==='waitlisted'){waitlist(s,o);outcomes[o.result]++}
  }
  const offer=t.applications.find(o=>o.result==='scholarship')??t.applications.find(o=>o.result==='admitted');
  if(offer)select(s,offer);else{t.applications=[];t.retakes++}
 }
 if(!t.major){stuck++;continue}
 t.loan=true;t.job=seed%2?-1:0;beginStudy(s);t.society=seed%c.study.societies;
 while(s.university.mode==='study'&&s.ageMonths<task05.maxAge*life.monthsPerYear){
  const v=s.university;
  if(v.houseDue)house(s,seed%c.costs.rent.length);
  if(!v.months&&seed%sample.dropInterval===0){pause(s);outcomes.dropout++;pause(s)}
  if(v.months%life.monthsPerYear===0)v.intern=true;
  step();
  while(s.university.queue.length)resolveStudent(s,seed%2);
  s.university.notice='';
 }
 graduate(s);
 if(s.degree)outcomes.graduate++;else stuck++;
 const seen=new Set();
 for(const item of s.feed){
  if(item.month<sample.start*life.monthsPerYear)continue;
  lines++;if(seen.has(item.text))repeated++;seen.add(item.text);
 }
}
const repeatPercent=repeated*life.points/lines;
const report={lives:sample.lives,lines,repeated,repeatPercent,stuck,outcomes};
console.log(report);
await mkdir('reports',{recursive:true});await writeFile('reports/university.json',JSON.stringify(report,null,2));
if(!lines||repeatPercent>=task05.simulation.repeatedFeedLimit||stuck||Object.values(outcomes).includes(0))process.exitCode=1;
