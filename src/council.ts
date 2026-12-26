import {type Save,record} from './life';
import {familyFirmRules as c,clamp,life,growthRules as g} from './config';
import {type Firm,value} from './business';
import {ageOf} from './children';
import {council as x} from './data/council';
import {rounded,wage,format} from './money';
type Member={role:number,skill:number};
export const succession=()=>({successor:null as number|null,ceo:false,council:{} as Record<number,Member>,generations:1});
export const legacyScore=(s:Save)=>s.firms.reduce((n,f)=>n+f.stage+(f.generations-1)*c.points,0);
export function councilPanel(s:Save,f:Firm,row:(...v:(string|number)[])=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement){
 const fee=rounded(wage(s)*c.fee);
 row(x.title,x.generation,f.generations,x.plan,f.ceo?x.ceo:s.family.children.find(k=>k.alive&&k.id===f.successor)?.name??x.none);
 add(x.ceo+' · '+format(s,fee),()=>{f.ceo=true;f.cash-=fee}).disabled=f.ceo||f.cash<fee;
 for(const k of s.family.children.filter(v=>v.alive)){
 const member=f.council[k.id]??={role:0,skill:0};
 row(k.name,x.ready,Math.round(member.skill*life.points)+'%',x.performance,Math.round((member.skill+k.smarts)*life.points/2)+'%');
 add(x.name+' · '+k.name,()=>{f.successor=k.id}).disabled=f.successor===k.id;
 if(ageOf(s,k)<c.age){row(x.guardian);continue}
 add(x.roles[member.role],()=>member.role=(member.role+1)%x.roles.length);
 add(x.training+' · '+format(s,fee),()=>{member.skill=clamp(member.skill+c.training);f.cash-=fee}).disabled=f.cash<fee||member.skill>=1;
 }
}
export function reserved(s:Save,f:Firm){return f.stage>=g.listed&&s.family.children.some(v=>v.alive&&v.id===f.successor)}
export function handover(next:Save,firm:Firm,age:number){
 const f=structuredClone(firm),ready=f.ceo||age<life.finalAge?c.ceo:f.council[f.successor!]?.skill??0;
 if(ready<c.rocky){next.cash=rounded(next.cash+value(f));record(next,f.name+' · '+x.sold,['business']);return}
 if(ready<c.smooth)f.rep=clamp(f.rep-c.loss);
 Object.assign(f,succession(),{generations:f.generations+1,handedOver:true});
 next.firms.push(f);record(next,f.name+' · '+(age<life.finalAge?x.guardian:ready<c.smooth?x.smooth:x.rocky),['business']);
}
