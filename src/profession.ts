import {professions,jobCopy as x} from './data/professions';
import {professionRules as c,life,clamp} from './config';
import {type Save,record,roll} from './life';
import {rounded,wage} from './money';
import {chooseLine} from './journal';
import type {Job} from './work';
export const workState=()=>({branch:0,switchAt:-1,expertise:[] as number[],decision:-1,seenEvents:[] as number[],speaker:''});
import {routes,rankGates,studyRecord} from './data/requirements';
import {byKey} from './data/careers';
import {programs} from './data/programs';
export function migrateCareer(s:Save){
 const t=s.work.training={...studyRecord(),...s.work.training};
 for(const d of s.degrees)t.earned[d.track+'_'+d.major]=Number.MAX_SAFE_INTEGER;
 const j=s.work.job;if(!j)return;
 const v=professions[j.key],role=byKey[j.key];if(!v||!role)return;
 prepare(j);
 j.expertise=j.expertise.map(n=>Math.max(n,v.rules.gates[j.rank]));
 for(const g of [...routes(role)[0],...rankGates(role,j.rank)]){
  const key=g.key==='medical'?'family_medicine':g.key,p=programs[key];
  if(!p||!['program','licence','certification','specialization'].includes(g.kind))continue;
  t.earned[key]??=p.renewal?s.ageMonths+p.renewal:Number.MAX_SAFE_INTEGER;
  if(g.key==='medical')t.earned.medical=Number.MAX_SAFE_INTEGER;
 }
}
export function prepare(j:Job){
 const v=professions[j.key];if(!v)return;
 if(!j.expertise)Object.assign(j,workState());
 if(!v.paths[j.branch])j.branch=0;
 j.rank=Math.max(0,Math.min(j.rank,v.rules.gates.length-1));
 j.expertise=v.skills.map((_,i)=>j.expertise[i]??0);
 j.staff?.forEach((w,i)=>w.trait=i===0?v.boss:v.peers[(i-1)%v.peers.length]);
}
export function rankTitle(j:Job){
 const v=professions[j.key];return v?.paths[j.branch]?.ranks[j.rank];
}
export function ready(j:Job,rank:number){
 const v=professions[j.key];return !v||j.expertise[v.paths[j.branch].skill]>=v.rules.gates[rank];
}
export function tick(s:Save,j:Job){
 const v=professions[j.key];if(!v)return;
 prepare(j);
 j.expertise=j.expertise.map(n=>Math.min(life.points,n+c.monthly));
 const r=v.rules;
 if(roll(s)<r.stress)s.stats.stress=clamp(s.stats.stress+c.delta);
 if(roll(s)<r.burnout)s.wellness.burnout=clamp(s.wellness.burnout+c.delta);
 if(roll(s)<r.injury){s.stats.health=clamp(s.stats.health-c.delta);record(s,x.injury+' · '+v.workplace,['work'])}
 if(roll(s)<r.legal){s.stats.reputation=clamp(s.stats.reputation-c.delta);record(s,x.legal+' · '+v.workplace,['work'])}
 if(!j.staff?.length||j.decision>=0||j.months%c.interval)return;
 const stage=byKey[j.key].illegal?Math.max(j.rank,Math.min(s.work.criminalRecord,s.work.history.filter(h=>h.key===j.key).length)):j.rank;
 const available=v.events.map((_,i)=>i).filter(i=>v.rules.events[i]<=stage&&!j.seenEvents.includes(i));
 if(!available.length){j.seenEvents.pop();return}
 const i=available[Math.floor(roll(s)*available.length)];
 j.decision=i;j.seenEvents.unshift(i);j.seenEvents.length=Math.min(c.window,j.seenEvents.length);
 j.speaker=j.staff[i%j.staff.length].name;
 record(s,j.speaker+' · '+v.events[i][0],['work']);
}
export function chance(s:Save,j:Job,i:number){
 const v=professions[j.key];return clamp(c.base+s.stats.smarts*c.aptitude+j.expertise[v.rules.skill[i]]/life.points*c.skill-v.rules.risk[i]);
}
export function perform(s:Save,i:number){
 const t=s.work,j=t.job;if(!j||t.acted===s.ageMonths||s.actionPoints.free<c.ap)return;
 const v=professions[j.key],r=v.rules,k=r.skill[i],task=v.tasks[i];
 if(!task||j.rank<r.rank[i]||j.expertise[k]<r.need[i])return;
 const win=roll(s)<chance(s,j,i),before=j.performance,stat=task[2],old=s.stats[stat],prior=j.expertise[k];
 t.acted=s.ageMonths;s.actionPoints.free-=c.ap;
 j.expertise[k]=Math.min(life.points,prior+c.growth);
 j.performance=clamp(before+(win?c.performance:-c.loss));
 s.stats[stat]=clamp(old+(win?c.delta:-c.delta));
 const lines=task.slice(3) as string[],result=win?(chooseLine(s,lines,roll(s))??lines.find(line=>line!==s.feed[0]?.text)!) :[task[0],x.setback,v.skills[k],j.expertise[k]].join(' · ');
 record(s,result,['work']);
 return {story:result,changes:[[x.time,-c.ap],[v.skills[k],j.expertise[k]-prior],[x.performance,(j.performance-before)*life.points],[stat,(s.stats[stat]-old)*life.points]] as [string,number][]};
}
export function respond(s:Save,paid:boolean){
 const j=s.work.job;if(!j||j.decision<0)return;
 const cost=paid?rounded(wage(s)*c.fee):0,time=paid?0:c.ap;
 if((paid&&s.cash<cost)||s.actionPoints.free<time)return;
 const outcome=professions[j.key].events[j.decision][paid?2:1];
 s.cash=rounded(s.cash-cost);s.actionPoints.free-=time;
 j.performance=clamp(j.performance+c.performance);
 record(s,j.speaker+' · '+outcome,['work']);j.decision=-1;
}
