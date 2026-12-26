import {type Save,yearsAt,personAge,record,roll} from './life';
import {leisure as c,life,clamp,task05,type Stats} from './config';
import {ageOf} from './children';
import {wage,rounded,format} from './money';
import {chooseLine} from './journal';
import {groups,words as x,type Entry} from './data/activities/catalog';
import {skillLabels} from './data/skills';
type Bond={name:string,bond:number}|{name:string,closeness:number};
export function people(s:Save){
 const list:{who:Bond,age:number,kind:string,role:string}[]=[];
 function put(who:Bond,age:number,kind:string,role=kind){list.push({who,age,kind,role})}
 const age=yearsAt(s.ageMonths);
 for(const v of s.people){
  if(/^(mother|father|sibling|baby|grandparent)/.test(v.id)||v.kin)put(v,personAge(v,s.ageMonths),'family',v.kin||v.id);
  else if(v.schoolSocial)put(v,personAge(v,s.ageMonths),'classmates_colleagues');
  else if(v.id==='friend')put(v,age,'friends');
 }
 for(const v of s.relations.friends)put(v,age,'friends');
 if(s.relations.partner)put(s.relations.partner,s.relations.partner.age,'partner');
 for(const v of s.family.children)if(v.alive)put(v,ageOf(s,v),'children');
 for(const v of s.work.job?.staff??[])put(v,v.age,'classmates_colleagues');
 return list;
}
export type Companion=ReturnType<typeof people>[number];
export const price=(s:Save,e:Entry)=>rounded(wage(s)*e.cost*c.wealth[task05.wealthBands.indexOf(s.wealthBand)]);
const wallet=(s:Save)=>yearsAt(s.ageMonths)<life.finalAge?s.teen.money:s.cash;
export function suitable(e:Entry,p:Companion){
 switch(e.requires){
 case 'grand':return p.role==='grandparent';
 case 'parent':return ['mother','father'].includes(p.role);
 case 'child':return ['children','niece','nephew'].includes(p.role)&&p.age<life.finalAge;
 case 'partner':return p.kind==='partner'&&p.age>=c.ages.date[0];
 case 'friend':return (p.kind==='friends'||p.kind==='classmates_colleagues')&&p.age>=e.minAge&&p.age<=e.maxAge;
 case 'family':return ['family','children','partner'].includes(p.kind);
 default:return e.companion!=='none'&&(p.age>=Math.min(e.minAge,c.ages.young[0])||e.minAge===0);
 }
}
export function available(s:Save,e:Entry){
 const age=yearsAt(s.ageMonths);
 if(age<e.minAge||age>e.maxAge||price(s,e)>wallet(s)&&e.cost>0)return false;
 switch(e.requires){
 case 'job':return !!s.work.job;
 case 'car':return s.money.vehicle>1;
 case 'home':return !!s.money.home||s.money.housing==='rented';
 case 'pet':return s.extra.pet?.type===0&&!s.extra.pet.lost;
 case 'school':return !!s.child.school||s.university.mode==='study';
 case 'cook':if(s.skills.cooking<c.threshold)return false;
 }
 return e.companion!=='required'||people(s).some(p=>suitable(e,p));
}
const pool=(e:Entry)=>e.group==='learn'?'study':e.group==='social'?'social':e.group==='art'?'hobbies':'free';
export function lock(s:Save,e:Entry){
 if(yearsAt(s.ageMonths)>=task05.planner.unlockAge&&s.actionPoints[pool(e)]<e.ap)return x.time;
 return s.stats.energy*life.points+e.stats.energy<0?x.tired:'';
}
export function play(s:Save,e:Entry,p?:Companion){
 if(s.pending.length||!available(s,e)||lock(s,e)||(!p&&e.companion==='required')||(p&&!suitable(e,p)))return;
 const changes:{label:string,value:number,money:boolean}[]=[];
 function change(label:string,value:number,money=false){if(value)changes.push({label,value,money})}
 const cost=price(s,e),age=yearsAt(s.ageMonths),main=groups[e.group][2],notes:string[]=[];
 if(age>=task05.planner.unlockAge){s.actionPoints[pool(e)]-=e.ap;change(x.ap,-e.ap)}
 if(cost){if(age<life.finalAge)s.teen.money=rounded(s.teen.money-cost);else s.cash=rounded(s.cash-cost);change(x.money,-cost,true)}
 if(s.temperament==='curious'&&main==='curiosity')notes.push(x.curious);
 if(e.skill){
 const old=s.skills[e.skill];s.skills[e.skill]=Math.min(life.points,old+c.practice);
 change(skillLabels[e.skill],s.skills[e.skill]-old);
 if(old>=c.threshold)notes.push(x.trained);
 }
 const rain=e.flags.outdoors&&s.child.weather?.kind==='rain'&&s.child.weather.month===s.ageMonths;
 if(rain)notes.push(x.rain);else if(age<=c.ages.toddler[1])notes.push(x.young);else if(s.stats.stress<c.relaxed&&e.group==='rest')notes.push(x.calm);
 for(const [name,n] of Object.entries(e.stats)){
 const key=name as keyof Stats,old=s.stats[key];
 s.stats[key]=clamp(old+(n+(key===main?c.bonus*(notes.length-(rain?2:0)):0))/life.points);
 change(x.labels[name as keyof typeof x.labels],rounded((s.stats[key]-old)*life.points));
 }
 if(p){
 const v=p.who,old='bond'in v?v.bond:v.closeness,next=clamp(old+c.bond/life.points);
 if('bond'in v)v.bond=next;else v.closeness=next;
 change(x.bond+v.name,rounded((next-old)*life.points));
 }
 const variants=x.ends.map(end=>e.title+(p?x.with+p.who.name:'')+' '+end);
 const story=(chooseLine(s,variants.filter(v=>!s.feed[0]?.text.startsWith(v)),roll(s))||variants.find(v=>!s.feed[0]?.text.startsWith(v))!)+' '+notes.join(' ');
 record(s,story,[e.key]);
 return {story,changes:changes.map(({label,value,money})=>({up:value>0,text:label+' '+(value>0?'+':'')+(money?format(s,value):value)}))};
}
