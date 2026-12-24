import {household,endUnion,resetUnion} from './household';
import {b} from './data/marriage';
import {clamp,relations as c,task05,life} from './config';
import {type Save,yearsAt,record,roll} from './life';
import {chooseName,chooseSurname} from './data/names/pools';
import {fields} from './data/careers';
import {r,transitions,orientations,type Stage} from './data/relationships';
import {residence,wage,rounded} from './money';
export type Route=keyof typeof c.routes;
export type Action=keyof typeof c.effects;
type Relative={name:string,role:string,bond:number,met?:boolean};
export function knownRelatives(p:Partner|null){
 return p?.inLaws.filter(v=>v.met).map(v=>({
  ...v,role:p.stage==='married'?v.role+'-in-law':p.name+'’s '+v.role.toLowerCase()
 }))??[];
}
export type Partner={name:string,age:number,country:string,culture:string,traits:string[],values:string,orientation:number,same:boolean,field:number,income:number,health:number,
 wealth:typeof task05.wealthBands[number],inLaws:Relative[],bond:number,compatibility:number,trust:number,stage:Stage,mood:string,need:string,started:number,last:number,route:Route};
const orientation=(n:number)=>c.orientations.findIndex(v=>n<v);
export function freshRelations(seed:number){
 const random=(n:number)=>Math.abs(Math.sin(seed+n)*life.points)%1;
 return {...household(),orientation:orientation(random(1)),discovered:false,noticed:null as boolean|null,
  trait:r.traits[Math.floor(random(2)*r.traits.length)],values:r.values[Math.floor(random(3)*r.values.length)],
  partner:null as Partner|null,pending:null as Partner|null,history:[] as {month:number,name:string,stage:Stage,cause:string}[],
  met:-1,acted:-1,notice:'',need:false,delay:-1};
}
export type Relations=ReturnType<typeof freshRelations>;
export const pick=<T>(s:Save,items:readonly T[])=>items[Math.floor(roll(s)*items.length)];
const interested=(id:number,same:boolean)=>id>=2||id===Number(same);
export function available(s:Save,route:Route){
 const age=yearsAt(s.ageMonths);
 if(age<c.age||s.work.prison)return false;
 if(age<c.adult)return route==='friends'||route==='school'&&!s.teen.dropped;
 if(route==='school')return false;
 if(route==='work')return !!s.work.job;
 if(route==='campus')return s.university.mode==='study';
 return true;
}
export function odds(s:Save,route:Route){
 if(!available(s,route))return 0;
 return clamp(c.routes[route]-(s.work.criminalRecord?recordCost.record:0)+s.stats.charisma*c.charm+(route==='family'&&residence(s).norms.marriageNorm!=='free_choice'?c.culture:0));
}
export function profile(s:Save,route:Route,person?:{name:string,age:number}):Partner{
 const h=s.relations,a=residence(s),age=yearsAt(s.ageMonths),window=c.windows[a.norms.datingOpenness];
 const same=!h.discovered&&h.noticed!==null?h.noticed:h.orientation<2?!!h.orientation:roll(s)<c.bond;
 const traits=[pick(s,r.traits),pick(s,r.traits)],values=pick(s,r.values);
 const name=()=>chooseName(a.namePool,'neutral',roll(s));
 const relatives=Array.from({length:c.parents+Number(roll(s)<c.sibling)},(_,i)=>({name:name(),role:i<c.parents?r.parent:r.sibling,bond:c.bond}));
 return {name:person?.name??name()+' '+chooseSurname(a.namePool,roll(s)),age:person?.age??(age<c.adult?age:Math.max(c.adult,age+Math.round((roll(s)*2-1)*window))),
  country:a.id,culture:a.schoolTemplate,traits,values,orientation:orientation(roll(s)),same,field:Math.floor(roll(s)*(fields.length-1)),
  income:rounded(wage(s)*(c.income+c.incomeRange*roll(s))),health:1,wealth:pick(s,task05.wealthBands),inLaws:relatives,
  bond:c.bond,compatibility:clamp(c.bond+Number(traits.includes(h.trait))*c.trait+Number(values===h.values)*c.value),trust:c.trust,
  stage:'met',mood:r.moods[0],need:r.needs[0],started:s.ageMonths,last:s.ageMonths,route};
}
export function peer(age:number,other:number){
 return age>=c.adult&&other>=c.adult||age>=c.age&&age<c.adult&&other>=c.age&&other<c.adult&&Math.abs(age-other)<=2;
}
function sync(s:Save){
 const p=s.relations.partner,t=s.teen;
 t.stage=!p?3:p.stage==='met'?0:p.stage==='dating'?1:2;
 t.partner=p?.name??'';t.peerAge=p?p.age-yearsAt(s.ageMonths):0;t.talks=0;
}
function note(s:Save,p:Partner,cause:string){
 const h=s.relations;
 h.history.unshift({name:p.name,month:s.ageMonths,stage:p.stage,cause});h.history.length=Math.min(c.history,h.history.length);
 record(s,[p.name,r.stages[p.stage],cause].join(' · '),['relationship']);
}
export function transition(s:Save,next:Stage,cause:string){
 const h=s.relations,p=h.partner;
 if(!p||!transitions[p.stage].includes(next)||next!=='ended'&&!peer(yearsAt(s.ageMonths),p.age))return false;
 if(['married','engaged'].includes(next)&&Math.min(yearsAt(s.ageMonths),p.age)<Math.max(c.adult,residence(s).legal.marriageAgeMin))return false;
 if(next==='ended'&&p.stage==='married'&&cause!==b.widow)endUnion(s);
 p.stage=next;p.last=s.ageMonths;note(s,p,cause);
 if(next==='ended'){if(!s.teen.heartbreak){s.teen.heartbreak=true;s.stats.happiness=clamp(s.stats.happiness-c.neglect)}resetUnion(s);h.partner=null;h.need=false;h.pending=null;h.notice=b.after}
 sync(s);return true;
}
export function accept(s:Save,answer:'yes'|'later'|'no'){
 const h=s.relations,p=h.pending;if(!p)return;
 if(answer==='later'){h.delay=s.ageMonths;h.notice=r.wait;return}
 h.pending=null;
 if(answer==='no'||!peer(yearsAt(s.ageMonths),p.age)){h.notice=p.route==='family'?r.respect:r.closed;return}
 h.friends=h.friends.filter(v=>v.name!==p.name);h.partner=p;h.noticed=p.same;note(s,p,r.routes[p.route]);sync(s);
}
export function meet(s:Save,route:Route,person?:{name:string,age:number}){
 const h=s.relations;
 if(h.partner||h.pending||h.met===s.ageMonths||!available(s,route))return;
 if(route==='app'){
  const fee=rounded(wage(s)*c.appCost);
  if(s.cash<fee){h.notice=r.cost;return}
  s.cash=rounded(s.cash-fee);s.money.lines.other+=fee;
 }
 h.met=s.ageMonths;
 const p=profile(s,route,person);
 if(roll(s)>odds(s,route)){h.notice=r.missed;return}
 if(!peer(yearsAt(s.ageMonths),p.age)||!interested(p.orientation,p.same)||!interested(h.orientation,p.same)){
  h.notice=r.unavailable;return;
 }
 h.pending=p;
 if(person)accept(s,'yes');
}
export function actTogether(s:Save,key:Action){
 const h=s.relations,p=h.partner;
 if(!p||h.acted===s.ageMonths)return;
 if(['date','together','plan'].includes(key)&&p.stage!=='married')return;
 if(key==='gift'||key==='date'){
  const cost=rounded(wage(s)*c.gift);
  if(s.cash<cost){h.notice=r.cost;return}
  s.cash=rounded(s.cash-cost);s.money.lines.other+=cost;
 }
 const [bond,trust]=c.effects[key];
 p.bond=clamp(p.bond+bond);p.trust=clamp(p.trust+trust);p.compatibility=clamp(p.compatibility+Math.sign(bond)*c.compat);
 h.acted=p.last=s.teen.lastDate=s.ageMonths;s.teen.talks++;
 p.mood=key==='argue'?r.moods.at(-1)!:r.moods[1];
}
export function ask(s:Save){
 const p=s.relations.partner;if(!p)return;
 if(p.stage==='met'&&p.bond>=c.interest){transition(s,'dating',r.first);s.relations.notice=r.dating;s.teen.firstDate=true}
 else if(p.stage==='dating'&&p.bond>=c.commit&&p.trust>=c.commit)transition(s,'partner',r.trusted);
 else s.relations.notice=r.slow;
}
export function migratePartner(s:Save){
 const t=s.teen,h=s.relations;
 if(!t.partner||t.stage<0||t.stage>=3)return;
 const old=s.randomIndex;
 const p=profile(s,'friends',{name:t.partner,age:yearsAt(s.ageMonths)+t.peerAge});
 s.randomIndex=old;
 if(!peer(yearsAt(s.ageMonths),p.age)){sync(s);return}
 p.orientation=2;p.stage=t.stage===0?'met':t.stage===1?'dating':'partner';h.partner=p;h.noticed=p.same;
 note(s,p,r.remembering);
}
export function relationMonth(s:Save){
 const h=s.relations,age=yearsAt(s.ageMonths);
 if(age<c.start)return;
 if(!h.discovered&&age<=c.discoverEnd&&roll(s)<c.discovery){
  h.discovered=true;
  const reaction=residence(s).norms.datingOpenness==='open'?r.familyReactions[1]:h.trait===r.traits[0]?r.familyReactions[2]:r.familyReactions[0];
  h.notice=[r.discover,orientations[h.orientation],reaction].join(' · ');record(s,h.notice,['discovery']);
 }else if(!h.discovered&&h.noticed===null&&roll(s)<c.notice){
  h.noticed=h.orientation<2?!!h.orientation:roll(s)<c.bond;record(s,r.noticed,['discovery']);
 }
 if(h.pending&&s.ageMonths%life.monthsPerYear===0)h.pending.age++;
 const p=h.partner;if(!p)return;
 if(s.ageMonths%life.monthsPerYear===0)p.age++;
 if(!peer(age,p.age)){transition(s,'ended',r.apartAge);return}
 if(s.ageMonths-p.last>c.grace)p.bond=clamp(p.bond-c.neglect);
 if(p.bond<c.exit&&roll(s)<c.endChance){transition(s,'ended',r.left);return}
 if((s.ageMonths-p.started)%c.interval===0){p.mood=pick(s,r.moods);p.need=pick(s,r.needs);h.need=true}
}
export function need(s:Save,listen:boolean){
 const h=s.relations,p=h.partner;if(!p)return;
 if(listen){p.bond=clamp(p.bond+c.compat);p.last=s.ageMonths}
 else p.trust=clamp(p.trust+c.compat);
 h.need=false;
}
import {finale as recordCost} from './config';
