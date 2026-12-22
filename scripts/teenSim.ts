import {life,task05,teens as c} from '../src/config';
import {createLife,advanceMonth,resolveEvent,syncPlannerSchedule} from '../src/life';
import {enroll,autoChoice} from '../src/childhood';
import {syncCampus} from '../src/campus';
import {events} from '../src/data/events';
import {createPlanner,constraintsHold,setPlannerHours} from '../src/sim/planner';
import {chooseStory,checkup,tryClub} from '../src/teenLife';
import {skip} from '../src/teen';
import {writeFile} from 'node:fs/promises';
const sample=c.sample,tiers=Array(c.exam.tiers.length+1).fill(0);
let stuck=0,duplicate=0,count=0;
for(let seed=1;seed<=sample.lives;seed++){
 let s=createLife(seed,false);
 s.ageMonths=c.start*life.monthsPerYear;
 enroll(s);syncCampus(s);s.child.enrollmentNotice=false;
 const profile=seed%sample.profiles;
 const values=[sample.low,sample.low,sample.baseline,sample.baseline,sample.high];
 s.stats.smarts=values[profile];s.stats.curiosity=values[profile];
 s.planner=createPlanner(c.start,['Social','Rest','Balanced','Study hard','Study hard'][profile]);
 s.teen.homework=profile>=3;
 syncPlannerSchedule(s,false);
 if(seed%2)tryClub(s,seed%8);
 // Preserve sleep after the planner fits homework and team hours into the day.
 if(profile===sample.profiles-1){
  s.planner=setPlannerHours(s.planner,'sleep',task05.planner.presets.Balanced.sleep);
 }
 const seen=new Set();
 while(s.ageMonths<life.finalAge*life.monthsPerYear){
  if(!profile&&s.ageMonths%sample.absences===0)skip(s);
  const prev=s.ageMonths;
  s=advanceMonth(s);
  if(s.ageMonths===prev||!constraintsHold(s.planner)){stuck++;break}
  while(s.pending.length){
   const event=events.find(v=>v.id===s.pending[0])!;
   const next=resolveEvent(s,event,event.choices?autoChoice(s,event.choices.length):undefined);
   if(next===s)throw Error('Pending choice blocked');
   s=next;
  }
  if(s.teen.checkup)checkup(s,true);
  if(s.teen.story>=0)chooseStory(s,seed%2===0);
  s.teen.notice='';
  for(const entry of s.feed){
   if(entry.month!==s.ageMonths)continue;
   count++;if(seen.has(entry.text))duplicate++;seen.add(entry.text);
  }
 }
 if(s.teen.eligibility)tiers[s.teen.eligibility-1]++;else stuck++;
}
const rate=duplicate*life.points/count;
const result={lives:sample.lives,lines:count,duplicates:duplicate,repeatPercent:rate,stuck,tiers};
console.log(result);
await writeFile('reports/teens.json',JSON.stringify(result,null,2));
if(!count||stuck||rate>=task05.simulation.repeatedFeedLimit||tiers.includes(0))process.exitCode=1;
