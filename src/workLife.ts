import {work as c,life,clamp,uni} from './config';
import {type Save,roll,yearsAt} from './life';
import {type Career,byKey,famous} from './data/careers';
import {stories,w} from './data/workStories';
import {chooseName,chooseSurname} from './data/names/pools';
import {endJob,logWork,listings,type Staff} from './work';
import {wage,moveAbroad} from './money';
import {u} from './data/university';
import {spotlight} from './worldLife';
import {finale} from './config';
const f=c.fame,k=c.crime,r=c.event;
export function team(s:Save):Staff[]{
 const n=c.team.min+Math.floor(roll(s)*(c.team.max-c.team.min+1)),pool=s.country.namePool;
 return Array.from({length:n+1},()=>({
  name:chooseName(pool,'neutral',roll(s))+' '+chooseSurname(pool,roll(s)),age:c.age+Math.floor(roll(s)*c.team.spread),
  trait:w.traits[Math.floor(roll(s)*w.traits.length)],bond:clamp(c.team.bond-(s.work.criminalRecord?k.loss:0)),last:-1
 }));
}
export function caughtChance(heat:number,severity:number){return clamp(k.base+heat*k.weight+severity*k.severity)}
export function sentence(severity:number){return k.sentences[severity]}
export function detain(s:Save,role:Career){
 const t=s.work;
 t.prison=sentence(role.index);t.criminalRecord++;t.heat=0;t.offer='';t.story=-1;t.abroad=0;
 t.notice=[w.sentence,t.prison,w.months].join(' ');
 endJob(s,t.notice);s.stats.reputation=clamp(s.stats.reputation-k.loss);
 for(const person of s.people)person.closeness=clamp(person.closeness-k.loss);
}
export function prisonMonth(s:Save){
 const t=s.work;t.prison--;
 for(const key of Object.keys(s.skills) as (keyof typeof s.skills)[])s.skills[key]=Math.max(0,s.skills[key]-k.decay);
 s.stats.reputation=clamp(s.stats.reputation-k.loss/life.monthsPerYear);
 if(!t.prison){t.notice=w.release;logWork(s,w.release,'release')}
 else if(t.prison%k.prisonEvery===0)logWork(s,w.prisonLines[t.prison/k.prisonEvery%w.prisonLines.length],'prison');
}
export function extras(s:Save){
 const t=s.work,j=t.job;
 if(t.prison)return;
 if(s.extra.levels.some(n=>n>=finale.milestone)&&roll(s)<finale.gig)t.gig=Math.round(wage(s)*finale.gig);
 if(Math.max(s.skills.creative,s.skills.performance)>=c.finance.gigSkill&&roll(s)<c.finance.gigChance)t.gig=Math.round(wage(s)*c.finance.gig);
 if(!j)return;
 if(famous.includes(j.key)){
  t.fame=clamp((t.fame+f.base+f.growth*j.performance*(life.points-t.fame))/life.points)*life.points;
  t.media=Math.round(wage(s)*t.fame*f.pay);spotlight(s,j.key);
 }
}
export function workplace(s:Save,specialist=false){
 const t=s.work,j=t.job;if(!j)return;
 const role=byKey[j.key];
 if(j.months%life.monthsPerYear===0)for(const person of j.staff)person.age++;
 if(j.performance<c.team.bond&&roll(s)<c.team.conflict){
  const peer=j.staff[1],previous=peer.bond;peer.bond=clamp(peer.bond-c.team.conflict);
  if(previous>c.team.rival&&peer.bond<=c.team.rival)logWork(s,peer.name+' · '+w.rivalry,'conflict');
 }
 if(role.illegal){
  t.heat=clamp(t.heat+k.heat);
  if(roll(s)<caughtChance(t.heat,role.index)){detain(s,role);return}
 }
 if(t.abroad>0){
  t.notice=u.abroadLines[u.abroadLines.length-t.abroad];logWork(s,t.notice,'transfer');
  if(!--t.abroad)s.stats.happiness=clamp(s.stats.happiness-r.impact);
  return;
 }
 if(specialist)return;
 const injury=roll(s)<role.risk.injury*r.injury;
 const burnout=s.stats.stress>r.stress&&roll(s)<role.risk.burnout*r.burnout;
 if(!injury&&!burnout&&j.months%r.interval)return;
 const pool=stories.map((v,i)=>({v,i})).filter(({v,i})=>!t.seen.includes(i)&&v.age<=yearsAt(s.ageMonths)&&j.rank>=v.rank&&
  (v.group<0||v.group===role.group)&&(!('role' in v)||v.role===j.key)&&
  (!injury||v.key==='injury')&&(injury||!burnout||v.key==='burnout')&&(!role.illegal||!['transfer','headhunter'].includes(v.key)));
 const special=pool.filter(({v})=>'role' in v||v.group===role.group);
 const options=special.length?special:pool;
 if(options.length)t.story=options[Math.floor(roll(s)*options.length)].i;
}
export function replies(key:string){
 switch(key){
  case 'transfer':return [w.accept,w.decline];
  case 'headhunter':return [w.talk,w.ignore];
  case 'pay':return [w.dispute,w.decline];
  case 'injury':return [w.recover,w.help];
  case 'credit':case 'boss':return [w.resolve,w.rest];
  default:return [w.help,w.rest];
 }
}
export function respond(s:Save,first:boolean){
 const t=s.work,j=t.job,v=stories[t.story];if(!j||!v)return;
 t.seen.push(t.story);t.story=-1;
 const a=s.stats,[boss,peer]=j.staff;
 if(first){boss.bond=clamp(boss.bond+c.team.network);a.energy=clamp(a.energy-r.impact)}
 else a.stress=clamp(a.stress-r.impact);
 switch(v.key){
  case 'transfer':
   if(first){
    if(roll(s)<uni.admission.visa){moveAbroad(s);j.city=w.abroad;t.abroad=u.abroadLines.length;j.raise+=r.transfer}
    else t.notice=w.visa;
   }break;
  case 'headhunter':if(first)t.offer=listings(s).find(role=>!role.illegal)?.key??'';break;
  case 'credit':case 'boss':(v.key==='credit'?peer:boss).bond=clamp((v.key==='credit'?peer:boss).bond-c.team.conflict*(first?1:c.team.rivalDelay));break;
  case 'burnout':a.energy=clamp(a.energy-c.performance.energyCost);t.fame*=1-f.loss;break;
  case 'injury':a.health=clamp(a.health-r.impact);if(first)a.energy=clamp(a.energy+c.performance.energyCost);break;
  case 'scandal':a.reputation=clamp(a.reputation-r.impact);t.fame=Math.max(0,t.fame-f.scandal);break;
  case 'viral':t.fame=Math.min(life.points,t.fame+f.viral);break;
  case 'pay':if(first&&roll(s)<j.performance)j.raise+=c.performance.raise;break;
  case 'mentor':if(first)t.contacts=clamp(t.contacts+c.team.network);break;
  case 'win':j.performance=clamp(j.performance+r.impact);a.reputation=clamp(a.reputation+r.impact);break;
  case 'mistake':j.performance=clamp(j.performance-r.impact);break;
  case 'deadline':case 'scare':a.stress=clamp(a.stress+r.impact);break;
 }
 logWork(s,v.prompt+' · '+replies(v.key)[first?0:1],v.key);
}
