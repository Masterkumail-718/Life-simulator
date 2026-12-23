import {finale as c,life,clamp,task05} from './config';
import {extra as x,worldEvents} from './data/worldEvents';
import {famous} from './data/careers';
import {type Save,roll,record,yearsAt} from './life';
import {wage,residence} from './money';
type Pet={name:string,type:number,age:number,health:number,bond:number,last:number,lost:boolean};
export const freshExtra=()=>({event:-1,left:0,seen:[] as number[],card:'',news:false,pet:null as Pet|null,levels:x.skills.map(()=>0),practice:-1,chain:0,beats:[] as number[],followers:0,era:0});
export function adoptPet(s:Save,type:number){
 s.extra.pet={type,name:x.names[Math.floor(roll(s)*x.names.length)],age:0,health:1,bond:c.weight,last:-1,lost:false};
}
export function birthPet(s:Save){
 if(roll(s)<c.pet[task05.wealthBands.indexOf(s.wealthBand)]*(1+c.weight-s.country.urbanShare))adoptPet(s,Math.floor(roll(s)*x.types.length));
}
export function announce(s:Save,line:string){
 s.extra.card=[s.extra.card,line].filter(Boolean).join(' • ');record(s,line,['milestone']);
}
export function triggerWorld(s:Save,i:number){
 const a=s.extra,e=worldEvents[i];a.event=i;a.left=e.months;a.news=true;a.seen=[i,...a.seen].slice(0,c.window);
 announce(s,[s.world.gameYear,x.eras[a.era],e.title,e.months,x.months].join(' · '));
}
export function impact(s:Save,k:'jobs'|'risk'|'moves'|'prices'){
 const a=s.extra,e=worldEvents[a.event];if(!e||!a.left)return 0;
 const country=residence(s),weight=c.weight+Math.abs(Math.sin(country.id.charCodeAt(0)+country.id.charCodeAt(1)*a.event))*country.urbanShare;
 return c[k][e.type]*weight;
}
export const fields=['performance','fitness_sport','creative','education','education','performance','creative','creative'] as const;
export function practice(s:Save,i:number){
 const a=s.extra,k=fields[i],v=a.levels[i];if(a.practice===s.ageMonths)return;
 a.practice=s.ageMonths;a.levels[i]=Math.min(life.points,v+c.gain);s.skills[k]=Math.min(life.points,s.skills[k]+c.gain);s.stats.happiness=clamp(s.stats.happiness+c.joy);
 if(v<c.milestone&&a.levels[i]>=c.milestone)announce(s,x.skills[i]+' · '+x.milestone);
 const f=s.relations.friends[0];if(f&&roll(s)<c.friend){f.closeness=clamp(f.closeness+c.joy);record(s,x.skills[i]+' · '+f.name+' · '+x.friend,['friend'])}
}
export function petAct(s:Save,i:number){
 const p=s.extra.pet;if(!p||p.lost||p.last===s.ageMonths)return;
 if(i===3){const cost=wage(s)*c.vet;if(s.cash<cost)return;s.cash-=cost;p.health=1}
 p.last=s.ageMonths;p.bond=clamp(p.bond+c.bond);p.health=clamp(p.health+(i===1?c.bond:c.joy));s.stats.happiness=clamp(s.stats.happiness+c.joy);s.stats.stress=clamp(s.stats.stress-c.joy);
}
export function worldMonth(s:Save){
 const a=s.extra,p=a.pet;
 if(a.left&&!--a.left)a.event=-1;
 if(!a.left&&roll(s)<c.chance){
  const pool=worldEvents.map((_,i)=>i).filter(i=>!a.seen.includes(i));triggerWorld(s,pool[Math.floor(roll(s)*pool.length)]);
 }
 const era=c.eras.filter(y=>yearsAt(s.ageMonths)>=y).length-1;
 if(era>a.era){a.era=era;announce(s,x.eras[era]+' · '+x.jobs[era])}
 if(!p)return;
 p.age++;const lifeSpan=c.ages[p.type]*life.monthsPerYear;
 if(p.age>=lifeSpan||p.health<=0){announce(s,p.name+' '+x.passes);a.pet=null}
 else if(p.lost){p.lost=false;announce(s,p.name+' '+x.found)}
 else if(p.age===lifeSpan-life.monthsPerYear)announce(s,p.name+' '+x.old);
 else if(roll(s)<c.lost){p.lost=true;announce(s,p.name+' '+x.lost)}
 else if(roll(s)<c.ill){p.health=clamp(p.health-c.damage);announce(s,p.name+' '+x.ill)}
}
export function spotlight(s:Save,key:string){
 const a=s.extra,t=s.work,path=famous.indexOf(key);if(path<0)return;
 a.followers=Math.round(t.fame*t.fame*c.followers);
 if(!a.chain&&roll(s)>=c.fame)return;
 const pool=[0,1,2,3,4,7].filter(i=>!a.beats.includes(i)),id=a.chain||pool[Math.floor(roll(s)*pool.length)];
 a.beats=[id,...a.beats].slice(0,3);a.chain=id===2?5:id===5?6:0;
 if(id===1)t.media+=Math.round(wage(s)*c.deal);
 if(id===2)t.fame=Math.max(0,t.fame-c.hit);
 if(id===3){s.stats.stress=clamp(s.stats.stress+c.burn);s.wellness.burnout=clamp(s.wellness.burnout+c.burn)}
 if(id===4)s.wellness.burnout=clamp(s.wellness.burnout-c.burn);
 if(id===6)t.fame=Math.min(life.points,t.fame+c.hit);
 record(s,x.fame[path]+' · '+x.beats[id],['fame']);
}
