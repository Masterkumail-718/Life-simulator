import {uni,life,relations as c,task05} from '../src/config';
import {createLife,advanceMonth,resolveEvent,syncPlannerSchedule,yearsAt} from '../src/life';
import {enroll,autoChoice} from '../src/childhood';
import {syncCampus} from '../src/campus';
import {events} from '../src/data/events';
import {createPlanner,constraintsHold} from '../src/sim/planner';
import {checkup,chooseStory} from '../src/teenLife';
import {hire} from '../src/work';
import {byKey} from '../src/data/careers';
import {respond} from '../src/workLife';
import {decision} from '../src/ownedAssets';
import {meet,accept,actTogether,ask,need,transition} from '../src/relationships';
import {propose,wedding,resolveHome,contact} from '../src/household';
import {stages} from '../src/data/relationships';
import {b} from '../src/data/marriage';
import {mkdir,writeFile} from 'node:fs/promises';
const count=uni.sample.lives,seenStages=new Set();
let married=0,divorced=0,single=0,close=0,stuck=0,dangling=0,lines=0,repeats=0;
for(let seed=1;seed<=count;seed++){
 let s=createLife(seed,false);s.ageMonths=uni.sample.start*life.monthsPerYear;
 enroll(s);syncCampus(s);s.planner=createPlanner(uni.sample.start);syncPlannerSchedule(s,false);
 const seen=new Set(),solo=seed%c.sim.single===0;let wed=false,split=false;
 while(yearsAt(s.ageMonths)<c.sim.end){
  const prev=s.ageMonths,h=s.relations,age=yearsAt(prev);
  if(age>=c.adult){
   s.university.mode='work';s.teen.graduation=true;s.teen.finished=true;
   if(!s.work.job)hire(s,byKey.barista);
   if(age===c.sim.measure&&prev%life.monthsPerYear===0)close+=h.friends.filter(v=>v.closeness>=c.friends.close).length;
   if(!solo&&!split&&!h.partner){meet(s,'friends');accept(s,'yes')}
   if(h.partner){
    const p=h.partner;seenStages.add(p.stage);
    if(prev%3===0)actTogether(s,'talk');
    if(p.stage==='met'||p.stage==='dating')ask(s);
    else if(p.stage==='partner')propose(s);
    else if(p.stage==='engaged'){if(wedding(s)){wed=true;h.joint=true}}
    else if(p.stage==='married'&&seed%c.sim.divorce===0&&prev-h.marriedAt>life.monthsPerYear){
     transition(s,'ended',b.divorce);split=true;seenStages.add('ended');
    }
   }
   if(h.friends.length&&prev%3===0)contact(s,h.friends[seed%h.friends.length],b.visit);
  }
  h.card='';h.notice='';s=advanceMonth(s);
  if(s.ageMonths===prev||!constraintsHold(s.planner)){stuck++;break}
  while(s.pending.length){
   const e=events.find(v=>v.id===s.pending[0])!;
   const n=resolveEvent(s,e,e.choices?autoChoice(s,e.choices.length):undefined);
   if(n===s)throw Error('Pending choice');s=n;
  }
  if(s.teen.story>=0)chooseStory(s,true);
  if(s.teen.checkup)checkup(s,true);
  if(s.work.story>=0)respond(s,true);
  if(s.money.story>=0)decision(s,true);
  s.work.notice='';s.work.offer='';s.money.notice='';s.teen.notice='';
  const next=s.relations;
  if(next.problem)resolveHome(s,true);
  if(next.need)need(s,true);
  if(next.proposal)propose(s,true);
  if(!next.partner&&(next.joint||next.living||next.separated||next.need||next.rights.marriage||s.teen.partner))dangling++;
  if(next.friends.some(v=>!v.name||v.closeness<=0||v.name===next.partner?.name))dangling++;
  for(const item of s.feed){
   if(item.month!==prev)continue;
   const text=item.text.replace(/^Month · [0-9]+ · /,'');
   if(seen.has(text))repeats++;seen.add(text);lines++;
  }
 }
 if(wed)married++;else single++;if(split)divorced++;
}
const pct=n=>n*life.points/count;
const report={lives:count,stuck,dangling,lines,repeats,repeatPercent:repeats*life.points/lines,stages:[...seenStages],married:pct(married),divorced:pct(divorced),neverMarried:pct(single),closeFriendsAt40:close/count};
console.log(JSON.stringify(report));await mkdir('reports',{recursive:true});await writeFile('reports/relationships.json',JSON.stringify(report,null,2));
if(stuck||dangling||seenStages.size!==stages.length||report.repeatPercent>=task05.simulation.repeatedFeedLimit)process.exitCode=1;
