import {work as c,uni,life,task05} from '../src/config';
import {createLife,advanceMonth,resolveEvent,syncPlannerSchedule} from '../src/life';
import {enroll,autoChoice} from '../src/childhood';
import {syncCampus} from '../src/campus';
import {events} from '../src/data/events';
import {createPlanner,constraintsHold} from '../src/sim/planner';
import {checkup,chooseStory} from '../src/teenLife';
import {listings,interview,act} from '../src/work';
import {respond} from '../src/workLife';
import {fields} from '../src/data/careers';
import {writeFile,mkdir} from 'node:fs/promises';
const sample=uni.sample,entered=new Set<string>(),peaks=Array(c.maxRanks+1).fill(0);
let repeats=0,lines=0,stuck=0,badCash=0;
for(let seed=1;seed<=sample.lives;seed++){
 let s=createLife(seed,false);
 s.ageMonths=sample.start*life.monthsPerYear;
 enroll(s);syncCampus(s);s.planner=createPlanner(sample.start);syncPlannerSchedule(s,false);
 const target=fields[(seed-1)%fields.length],seen=new Set<string>();
 let first=true;
 // Vary pre-existing hobby proficiency across the cohort.
 for(const key of ['creative','fitness_sport','performance'] as const)s.skills[key]=c.market.talent+seed;
 while(s.ageMonths<c.sim.end*life.monthsPerYear){
  const prev=s.ageMonths;
  if(prev>=life.finalAge*life.monthsPerYear){
   s.university.mode='work';s.teen.finished=true;s.teen.graduation=true;
   if(!s.work.job&&!s.work.prison){
    const jobs=listings(s).filter(v=>first?v.field===target:!v.illegal);
    for(const role of jobs){
     if(interview(s,role,0)){entered.add(role.field);first=false;break}
    }
   }
   if(s.work.job)act(s,(['hard','network','project','slack'] as const)[seed%4]);
   s.work.notice='';s.work.offer='';
  }
  s=advanceMonth(s);
  if(s.ageMonths===prev||!constraintsHold(s.planner)){stuck++;break}
  while(s.pending.length){
   const event=events.find(v=>v.id===s.pending[0])!;
   const next=resolveEvent(s,event,event.choices?autoChoice(s,event.choices.length):undefined);
   if(next===s)throw Error('Pending school choice');
   s=next;
  }
  if(s.teen.story>=0)chooseStory(s,seed%2===0);
  if(s.teen.checkup)checkup(s,true);
  s.teen.notice='';
  if(s.work.story>=0)respond(s,seed%2===0);
  if(!Number.isFinite(s.cash))badCash++;
  for(const v of s.feed){
   if(v.month!==prev)continue;
   const text=v.text.replace(/^Month · [0-9]+ · /,'');
   if(seen.has(text))repeats++;seen.add(text);lines++;
  }
 }
 peaks[s.work.peak]++;
}
const report={lives:sample.lives,stuck,lines,repeats,repeatPercent:life.points*repeats/lines,badCash,fields:[...entered],peakRanks:peaks};
console.log(report);
await mkdir('reports',{recursive:true});await writeFile('reports/careers.json',JSON.stringify(report,null,2));
if(!lines||report.repeatPercent>=task05.simulation.repeatedFeedLimit||stuck||badCash||entered.size!==c.fields)process.exitCode=1;
