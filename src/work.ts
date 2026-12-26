import {professions} from './data/professions';
import {rankTitle,workState,prepare,tick,ready} from './profession';
import {life,clamp,work as c,task05} from './config';
import {byKey,careers,cities,labels as x,titles,type Career} from './data/careers';
import {w} from './data/workStories';
import {routes,earned,rankGates,studyRecord} from './data/requirements';
import {majors} from './data/majors';
import {impact,fields} from './worldLife';
import {finale,venture} from './config';
import {type Save,record,roll,yearsAt} from './life';
import {schedule} from './teen';
import {skillGain} from './data/skills';
import {modifies} from './data/traits';
import {extras,workplace,prisonMonth,team} from './workLife';
import {settle,format,pay} from './money';
const p=c.performance,m=c.market;
export type Action=keyof typeof x.actions;
export type Staff={name:string,trait:string,bond:number,age:number,last:number};
export type Job=ReturnType<typeof workState>&{key:string,rank:number,months:number,rankMonths:number,raise:number,performance:number,trend:number,staff:Staff[],city:string,started:number};
export function freshWork(){
 return {training:studyRecord(),job:null as Job|null,city:0,marketMonth:-1,list:[] as string[],tried:[] as string[],offer:'',notice:'',action:'' as Action|'',acted:-1,
  history:[] as {key:string,rank:number,from:number,to:number,city:string,reason:string}[],contacts:0,
  story:-1,seen:[] as number[],abroad:0,prison:0,criminalRecord:0,heat:0,fame:0,media:0,gig:0,peak:0,statement:{gross:0,net:0,withheld:0,living:0,repayment:0,delta:0}};
}
export type Work=ReturnType<typeof freshWork>;
export const locations=(s:Save)=>cities[s.country.id]??x.local;
export function title(s:Save,role:Career){
 if(role.key!=='faith_leader')return role.name;
 const i=x.religions.findIndex(k=>s.country.festivals.some(v=>v.toLowerCase().includes(k)));
 return x.faith+' · '+(x.faiths[i]??x.faiths.at(-1));
}
export function match(s:Save,r:Career){
 return s.degrees.some(d=>{
  const major=majors.find(v=>v.key===d.major);
  return (!r.requirements.track||r.requirements.track===d.track)&&(!r.requirements.majors.length||r.requirements.majors.some(v=>v===d.major||v===major?.field));
 });
}
export function eligible(s:Save,r:Career){
 const req=r.requirements;
 if(r.key==='founder')return !s.later.retired&&!s.work.prison&&yearsAt(s.ageMonths)>=venture.age&&s.firms.length<venture.limit;
 if(s.later.retired||s.work.prison||yearsAt(s.ageMonths)<Math.max(s.country.legal.workAge,req.minAge))return false;
 return routes(r).some(path=>path.every(step=>earned(s,step)));
}
export function listings(s:Save){
 const t=s.work;
 if(t.marketMonth!==s.ageMonths){
  if(t.marketMonth!==-1)t.tried=[];t.marketMonth=s.ageMonths;
  const salt=[s.seed,s.ageMonths,s.country.id,locations(s)[t.city]].join('-');
  let n=0;for(const ch of salt)n=(Math.imul(n,m.hash)+ch.charCodeAt(0))>>>0;
  const pool=careers.filter(v=>v.key!=='founder'&&eligible(s,v)&&v.key!==t.job?.key);
  if((impact(s,'jobs')<0||s.world.economies[s.country.id]?.phase==='recession')&&pool.some(v=>v.illegal)&&roll(s)<finale.tempt){
   const i=pool.findIndex(v=>v.illegal);t.list=[pool.splice(i,1)[0].key];
  }else t.list=[];
  const count=m.min+n%(m.max-m.min+1);
  while(pool.length&&t.list.length<count){
   n=(Math.imul(n,m.factor)+m.offset)>>>0;
   t.list.push(pool.splice(n%pool.length,1)[0].key);
  }
 }
 return t.list.map(k=>byKey[k]).filter(r=>r&&eligible(s,r));
}
export function odds(s:Save,r:Career,answer:number){
 return clamp(impact(s,"jobs")+(fields.some((k,i)=>k===r.skill&&s.extra.levels[i]>=finale.milestone)?finale.job:0)+modifies(m.base+s.skills[r.skill]/life.points*m.ability+s.gpa/life.points*m.gpa+
  (match(s,r)?m.match:0)+s.references*m.refs+s.work.contacts*m.contacts+s.stats.charisma*m.charm+
  m.answers[answer]-(s.work.criminalRecord&&!r.illegal?m.record:0),'opportunity',s.traits));
}
export function logWork(s:Save,text:string,cause:string){
 record(s,[x.month,s.ageMonths,text].join(' · '),[cause]);
}
export function endJob(s:Save,reason:string){
 const t=s.work,j=t.job;if(!j)return;
 t.history.push({key:j.key,rank:j.rank,from:j.started,to:s.ageMonths,city:j.city,reason});
 logWork(s,[reason,title(s,byKey[j.key]),j.city,w.tenure,j.months].join(' · '),'job');
 t.job=null;t.offer='';t.abroad=0;t.story=-1;t.action='';t.marketMonth=-1;schedule(s);
}
export function hire(s:Save,r:Career){
 if(!eligible(s,r))return false;
 const t=s.work;if(t.job)endJob(s,x.quit);
 s.university.mode='work';
 t.job={...workState(),key:r.key,rank:0,months:0,rankMonths:0,performance:p.inertia,raise:0,trend:0,staff:team(s),city:locations(s)[t.city],started:s.ageMonths};
 prepare(t.job);
 t.peak=Math.max(t.peak,1);t.offer='';t.marketMonth=-1;
 const returning=t.history.some(previous=>previous.key===r.key);
 logWork(s,[(returning?w.returnJob:x.hired)+' '+title(s,r),t.job.city,w.reportsTo+' '+t.job.staff[0].name].join(' · '),'job');schedule(s);return true;
}
export function interview(s:Save,r:Career,answer:number){
 const t=s.work;
 if(t.job&&t.action!=='apply')return false;
 if(!listings(s).includes(r)||t.tried.includes(r.key)||!eligible(s,r))return false;
 t.tried.push(r.key);
 if(roll(s)<odds(s,r,answer))return hire(s,r);
 t.notice=x.reject;logWork(s,r.name+' · '+x.reject,'interview');return false;
}
export function act(s:Save,action:Action){
 const t=s.work,j=t.job;if(!j||t.acted===s.ageMonths)return;
 t.acted=s.ageMonths;t.action=action;
 if(action==='project')t.contacts=clamp(t.contacts+c.team.network*p.quality);
 if(action==='quit')endJob(s,x.quit);
 if(action==='network'){
  t.contacts=clamp(t.contacts+c.team.network);
  for(const v of j.staff)v.bond=clamp(v.bond+c.team.network);
 }
 if(action==='raise'){
  const ok=j.raise<p.bonusCap&&roll(s)<j.performance*p.quality;
  if(ok)j.raise=Math.min(p.bonusCap,j.raise+p.raise);
  t.notice=ok?x.raised:x.denied;
 }
}
export function workBlocks(s:Save){
 const j=s.work.job;
 if(!j||yearsAt(s.ageMonths)>=task05.maxAge)return [];
 const r=byKey[j.key];
 return [{id:'employment',label:title(s,r),hours:r.hours/c.days,locked:true as const}];
}
export function promote(s:Save,luck:number){
 const j=s.work.job;if(!j)return false;
 const role=byKey[j.key];
 if(j.rank>=role.ranks.length-1||j.rankMonths<p.minMonths||j.rankMonths%p.review)return false;
 const [boss,...team]=j.staff;
 const bond=team.reduce((a,v)=>a+v.bond,0)/Math.max(1,team.length);
 const chance=p.promotion+j.performance*p.quality+s.skills[role.skill]/life.points*p.ability+
 (boss?.bond??0)*p.boss+bond*p.team+j.rankMonths*p.tenure-j.rank*p.rankPenalty;
 if(!ready(j,j.rank+1)||luck>=chance||!rankGates(role,j.rank+1).every(g=>earned(s,g)))return false;
 j.rank++;j.rankMonths=0;s.work.peak=Math.max(s.work.peak,j.rank+1);
 logWork(s,[x.promoted,rankTitle(j)??(titles[role.ranks[j.rank]]+' '+role.name),x.pay+' '+format(s,pay(s,role,j.rank,j.raise)),boss?.name].filter(Boolean).join(' · '),'promotion');return true;
}
export function layoffOdds(s:Save,r:Career){
 return Math.max(0,-impact(s,"jobs")*finale.job+p.layoffs[s.world.economies[s.country.id]?.phase??'normal']*r.risk.layoff+(professions[r.key]?.rules.layoff??0));
}
export function workMonth(s:Save){
 const t=s.work,j=t.job,action=t.action;t.action='';t.gig=0;t.media=0;
 if(t.marketMonth!==s.ageMonths)t.tried=[];
 if(t.prison){settle(s);prisonMonth(s);return}
 if(j){
  const r=byKey[j.key],a=s.stats;
  const effort=action==='hard'||action==='slack'||action==='project'?p[action]:0;
  const quality=modifies(p.base+effort+s.skills[r.skill]/life.points*p.skill+a.energy*p.energy-
   a.stress*p.stress-s.sleepDebt/task05.planner.sleepDebtCap*p.sleep,'opportunity',s.traits);
  const before=j.performance;
  j.performance=clamp(before*p.inertia+quality*(1-p.inertia));j.trend=Math.sign(j.performance-before);
  a.stress=clamp(a.stress+Math.sign(effort)*p.stressCost);
  if(effort>0)a.energy=clamp(a.energy-p.energyCost);
  s.skills[r.skill]=skillGain(s.skills[r.skill],p.training*(action==='project'?p.projectTraining:1));
  j.months++;j.rankMonths++;
  tick(s,j);promote(s,roll(s));
 }
 extras(s);settle(s);
 if(j&&roll(s)<layoffOdds(s,byKey[j.key])){endJob(s,x.layoff);t.notice=x.layoff}
 if(t.job)workplace(s,!!professions[t.job.key]);
 if(!s.later.retired&&!t.prison&&t.story<0&&!t.offer&&!t.notice&&roll(s)<m.recruit){
  const pool=listings(s).filter(v=>!v.illegal);
  if(pool.length)t.offer=pool[Math.floor(roll(s)*pool.length)].key;
 }
}
