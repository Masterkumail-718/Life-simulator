import {netWorth,wage,borrow} from '../src/money';
import {move,car,purchase,decision} from '../src/ownedAssets';
import {work as c,uni,life,task05,finance} from '../src/config';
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
const money=process.argv.includes('--money'),cfg=finance.sim;
const byWealth={},byWage={};
let savedLow=0,richBelow=0;
function collect(table,key,value){(table[key]??=[]).push(value)}
function spread(table){
 return Object.fromEntries(Object.entries(table).map(([key,values])=>{
  values.sort((a,b)=>a-b);
  return [key,{n:values.length,min:values[0],median:values[Math.floor(values.length/2)],max:values.at(-1)}];
 }));
}
const sample=uni.sample,entered=new Set<string>(),peaks=Array(c.maxRanks+1).fill(0);
let repeats=0,lines=0,stuck=0,badCash=0;
for(let seed=1;seed<=sample.lives;seed++){
 let s=createLife(seed,false,money?{wealthBand:task05.wealthBands[(seed-1)%task05.wealthBands.length]}:{});
 const style=seed%finance.style.price.length;
 if(money)s.money.style=style;
 s.ageMonths=sample.start*life.monthsPerYear;
 enroll(s);syncCampus(s);s.planner=createPlanner(sample.start);syncPlannerSchedule(s,false);
 const target=fields[(seed-1)%fields.length],seen=new Set<string>();
 let first=true;
 // Vary pre-existing hobby proficiency across the cohort.
 for(const key of ['creative','fitness_sport','performance'] as const)s.skills[key]=c.market.talent+seed;
 while(s.ageMonths<(money?cfg.end:c.sim.end)*life.monthsPerYear){
  const prev=s.ageMonths;
  if(prev>=life.finalAge*life.monthsPerYear){
   s.university.mode='work';s.teen.finished=true;s.teen.graduation=true;
   if(!s.work.job&&!s.work.prison){
    const jobs=listings(s).filter(v=>money?!v.illegal:first?v.field===target:!v.illegal);
    if(money&&style===finance.style.price.length-1)jobs.sort((a,b)=>a.basePay-b.basePay);
    for(const role of jobs){
     if(interview(s,role,0)){entered.add(role.field);first=false;break}
    }
   }
   if(s.work.job)act(s,(['hard','network','project','slack'] as const)[seed%4]);
   s.work.notice='';s.work.offer='';
   if(money&&s.work.job){
    const months=prev-life.finalAge*life.monthsPerYear;
    if(months===cfg.months)move(s,Math.max(0,style-1));
    if(months===cfg.loan&&style>1)borrow(s,'bank',wage(s)*finance.limit.bank);
    if(months===life.monthsPerYear)car(s,style===0?1:cfg.vehicle);
    if(months===life.monthsPerYear*5&&style<3)purchase(s,style);
    if(months===life.monthsPerYear*10&&s.money.home)purchase(s,0,true);
   }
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
  if(s.money.story>=0)decision(s,seed%2===0);
  s.money.notice='';
  if(!Number.isFinite(s.cash)||money&&[s.debtTotal,netWorth(s),...Object.values(s.money.lines),...Object.values(s.money),...Object.values(s.money.loans).flatMap(Object.values)].some(v=>typeof v==='number'&&!Number.isFinite(v)))badCash++;
  for(const v of s.feed){
   if(v.month!==prev)continue;
   const text=v.text.replace(/^Month · [0-9]+ · /,'');
   if(seen.has(text))repeats++;seen.add(text);lines++;
  }
 }
 if(money){
  const worth=netWorth(s),usd=Math.round(worth/s.country.currency.perUSD);
  const tier=cfg.tiers.filter(n=>s.country.wageIndex>n).length;
  collect(byWealth,s.wealthBand,usd);collect(byWage,['low','middle','high'][tier],usd);
  if(!tier&&s.money.savings>0)savedLow++;
  if(s.wealthBand==='rich'&&worth<wage(s)*cfg.rich)richBelow++;
 }
 peaks[s.work.peak]++;
}
const report={lives:sample.lives,stuck,lines,repeats,repeatPercent:life.points*repeats/lines,badCash,...(money?{savedLow,richBelow,netWorthUSD:{wealth:spread(byWealth),wage:spread(byWage)}}:{fields:[...entered],peakRanks:peaks})};
console.log(JSON.stringify(report));
await mkdir('reports',{recursive:true});await writeFile(money?'reports/money.json':'reports/careers.json',JSON.stringify(report,null,2));
if(!lines||report.repeatPercent>=task05.simulation.repeatedFeedLimit||stuck||badCash||(money?(!savedLow||!richBelow):entered.size!==c.fields))process.exitCode=1;
