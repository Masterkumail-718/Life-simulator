import {later as c,life,clamp,legacy} from './config';
import {type Save,record,roll,yearsAt,personAge,syncPlannerSchedule} from './life';
import {isSibling} from './data/family';
import {byKey} from './data/careers';
import {sudden,l,moments} from './data/later';
import {estates} from './data/legacy';
import {closeLife} from './legacy';
import {widowhood} from './household';
import {transition,pick} from './relationships';
import {endJob} from './work';
import {setPlannerHours,actionPoints} from './sim/planner';
import {residence,rounded,wage,format} from './money';
import {condition,lifestyle} from './health';
import {conditionByKey} from './data/conditions';
const f=c.family,p=c.pension;
type Relative={name:string,health:number,ill:boolean,care:number,share:boolean,dead:boolean};
export function freshLater(){
 return {relatives:{} as Record<string,Relative>,losses:[] as {name:string,parent:boolean}[],grief:0,help:'',retired:false,retiredAt:-1,
 worked:0,pension:0,part:false,seen:[] as number[],final:false,closing:'',previous:'',previousMonth:-c.rare,notice:''};
}
export function careCost(s:Save){
 return rounded(wage(s)*Object.values(s.later.relatives).filter(v=>!v.dead).reduce((n,v)=>n+(v.care===1?f.paid:v.care===2?f.residential:0)*(v.share?f.share:1),0));
}
export function laterBlocks(s:Save){
 const blocks:{id:string,label:string,hours:number,locked:true}[]=[];
 if(s.later.part)blocks.push({id:'part',label:l.retiree,hours:p.hours,locked:true});
 const hours=Object.values(s.later.relatives).filter(v=>!v.dead&&v.care===0).reduce((n,v)=>n+f.home*(v.share?f.share:1),0);
 if(hours)blocks.push({id:'elder',label:l.care,hours,locked:true});
 return blocks;
}
export function refresh(s:Save){syncPlannerSchedule(s,false);s.actionPoints=actionPoints(s.planner)}
export function retire(s:Save,forced=false){
 const t=s.later;if(t.retired||!forced&&yearsAt(s.ageMonths)<c.retire)return;
 if(s.work.job)endJob(s,l.retired);
 t.retired=true;t.retiredAt=s.ageMonths;t.part=false;s.work.offer='';s.work.notice='';
 const key=residence(s).legal.pensionLevel;
 t.pension=rounded(wage(s)*Math.max(p.min,p[key]*clamp(t.worked/(life.monthsPerYear*c.years))));
 s.planner=setPlannerHours(s.planner,'family',s.planner.hours.family+p.free);
 refresh(s);t.notice=forced?l.forced:l.retired;record(s,t.notice+' · '+format(s,t.pension),['retirement']);
}
export function natural(s:Save,age:number,health:number,player=false){
 const country=residence(s),base=c.mortality.filter(([a])=>age>=a).at(-1)?.[1]??0;
 const protection=(country.healthcare==='free'?1:country.healthcare==='mixed'?.5:0)+(player?lifestyle(s):health);
 return age>=c.cap?1:clamp(base*Math.exp((c.reference-country.lifeExpectancy)/c.scale)*(2-health)*(1-c.protection*protection));
}
function suddenCause(s:Save,age:number){
 const role=s.work.job&&byKey[s.work.job.key],country=residence(s);
 const weights=sudden.map(v=>age<v.min||v.required&&!role||v.illegal&&!role?.illegal||v.key===s.later.previous?0:
  v.weight*(1+v.country*country.economyVolatility)*(1+v.job*(role?.risk.injury??0))*(1+Math.max(0,age-v.min)/c.cap));
 let chance=roll(s)*weights.reduce((n,v)=>n+v,0);
 return sudden.find((_,i)=>(chance-=weights[i])<0)!;
}
function relatives(s:Save){
 const t=s.later,age=yearsAt(s.ageMonths),partner=s.relations.partner;
 const family=s.people.filter(v=>['mother','father','grandparent'].includes(v.id)||isSibling(v.id));
 const entries=family.map(v=>({id:String(v.id),name:v.name,age:personAge(v,s.ageMonths)}));
 if(partner)entries.push({id:'partner',name:partner.name,age:partner.age});
 for(const item of entries){
  const {id,name}=item,parent=id==='mother'||id==='father';
  if(t.relatives[id]?.name!==name)t.relatives[id]={name,health:id==='partner'?partner!.health:life.initial.health,ill:false,dead:false,care:-1,share:false};
  const v=t.relatives[id];if(v.dead)continue;
  const member=family.find(a=>a.id===id);
  if(v.care>=0){
   if(member)member.closeness=clamp(member.closeness+(v.care===0?f.bond:f.bond*f.share));
   if(v.care===0)s.stats.stress=clamp(s.stats.stress+f.strain*(v.share?f.share:1));
   else if(roll(s)<f.guilt)record(s,v.name+' · '+l.guilt,['care']);
  }
  if(!v.ill&&roll(s)<f.ill+item.age/c.cap*f.ageRisk){
   v.ill=true;v.health=clamp(v.health-f.decline);
   if(!t.help&&age>=legacy.adult)t.help=id;
  }else if(v.ill&&roll(s)<f.healing)v.ill=false;
  if(id==='partner'&&partner)partner.health=Math.min(partner.health,v.health);
  if(parent&&item.age>=c.start&&age>=legacy.adult&&v.care<0&&!t.help&&(v.health<f.care||v.ill))t.help=id;
  if(roll(s)<natural(s,item.age,v.health)){
   v.dead=true;v.care=-1;if(t.help===id)t.help='';
   t.losses.push({name,parent});t.grief=f.grief;
   if(id==='partner'){
    if(partner?.stage==='married')widowhood(s);else transition(s,'ended',l.memory);
    s.relations.notice='';
   }else s.people=s.people.filter(a=>a.id!==id);
   if(age<legacy.adult&&parent){
    s.legacy.guardian=s.people.find(a=>['mother','father','grandparent'].includes(a.id))?.name??l.guardian;
    if(!s.people.some(a=>['mother','father','grandparent'].includes(a.id)))s.people.push({name:l.guardian,id:'grandparent',closeness:legacy.bond,actions:{},lastInteraction:s.ageMonths,personality:'loving',arrivalMonth:s.ageMonths,ageAtArrival:legacy.guardianAge});
   }
   record(s,name+' '+l.died,['loss']);refresh(s);
  }else if(roll(s)<f.surprise)record(s,name+' '+l.visit,['family']);
 }
}
export function assist(s:Save,option:number){
 const t=s.later,v=t.relatives[t.help];if(!v)return;
 if(option>=0){
  v.care=option;v.share=s.people.some(a=>isSibling(a.id)&&personAge(a,s.ageMonths)>=legacy.adult)&&roll(s)<f.share;
  record(s,[v.name,l.careOptions[option],v.share?l.shared:l.alone].join(' · '),['care']);refresh(s);
 }else{
  v.health=clamp(v.health+f.decline);v.ill=false;
  const member=s.people.find(a=>a.id===t.help);if(member)member.closeness=clamp(member.closeness+f.bond);
  if(t.help==='partner'&&s.relations.partner)s.relations.partner.bond=clamp(s.relations.partner.bond+f.bond);
 }
 t.help='';
}
export const funeralCost=(s:Save,i:number)=>rounded(wage(s)*f.funeral[i]);
export function farewell(s:Save,i:number){
 const loss=s.later.losses.shift();if(!loss)return;
 const cost=funeralCost(s,i);s.cash=rounded(s.cash-cost);s.money.lines.other+=cost;
 record(s,loss.name+' · '+l.funeral[i]+' · '+format(s,cost),['loss']);
 if(loss.parent){
  const rule=estates[residence(s).id]??estates.default;
  const other=s.people.some(a=>a.id==='mother'||a.id==='father');
  const siblings=s.people.filter(a=>isSibling(a.id)).length;
  const share=rounded(wage(s)*Math.max(0,f.estate-legacy.funeral)*(1-rule.tax)*(other?1-rule.spouse:1)/(siblings+1));
  s.cash+=share;s.money.lines.gifts+=share;record(s,l.inherited+' · '+format(s,share),['legacy']);
 }
}
export function lastChoice(s:Save,i:number){
 const t=s.later;t.final=false;t.closing=l.closing[i];
 if(i===0){const amount=rounded(wage(s)*c.final.trip);s.cash-=amount;s.money.lines.other+=amount}
 else if(i===1){for(const v of s.relations.friends){v.rival=false;v.closeness=clamp(v.closeness+c.final.friend)}}
 else for(const v of s.family.children)v.bond=clamp(v.bond+c.final.friend);
 record(s,l.last[i],['legacy']);
}
function story(s:Save,age:number){
 const t=s.later,band=age>=c.senior?c.senior:c.mid;
 if(age<c.mid||s.ageMonths%c.eventEvery)return;
 const choices=moments.map((v,i)=>({v,i})).filter(({v,i})=>v.age===band&&!t.seen.includes(i)&&
 (v.key!=='grand'||s.family.grandchildren.length)&&(v.key!=='retired'||t.retired)&&(v.key!=='friend'||s.relations.friends.length));
 if(!choices.length)return;
 const {v,i}=pick(s,choices);t.seen.push(i);
 if(v.key==='fall')condition(s,'sprain',true);
 if(v.key==='hearing')condition(s,'hearing_loss',true);
 if(v.key==='friend'){s.relations.friends.shift();t.grief=f.grief}
 if(v.key==='alone')s.wellness.loneliness=clamp(s.wellness.loneliness+c.impact);
 if(v.key==='stress')s.stats.stress=clamp(s.stats.stress+c.impact);
 if(['hobby','grand','peace','visit','quiet','family','trip'].includes(v.key))s.stats.happiness=clamp(s.stats.happiness+c.impact);
 record(s,v.text,[v.key==='friend'?'loss':'aging']);
}
export function laterMonth(s:Save){
 const t=s.later,age=yearsAt(s.ageMonths);
 if(s.work.job)t.worked++;
 if(!t.retired&&s.work.job&&s.stats.health<c.forced&&(age>=c.retire||s.wellness.conditions.some(v=>v.severity>c.serious)))retire(s,true);
 if(t.retired){
  const elapsed=s.ageMonths-t.retiredAt;
  if(elapsed>0&&elapsed<=life.monthsPerYear&&elapsed%c.retirementEvery===0)record(s,l.early[elapsed/c.retirementEvery-1],['retirement']);
  const comfortable=t.pension+s.money.savings/p.safe+s.money.investment/p.safe>wage(s)*p.min;
  s.stats.happiness=clamp(s.stats.happiness+(comfortable?p.comfort:-p.comfort));
 }
 relatives(s);
 if(t.grief>0){
  s.stats.happiness=clamp(s.stats.happiness-f.loss);s.stats.energy=clamp(s.stats.energy-f.loss);
  if(t.grief%2===0)record(s,l.grief[(f.grief-t.grief)/2],['grief']);
  t.grief--;
 }
 story(s,age);
 const serious=s.wellness.conditions.filter(v=>v.severity>=c.serious);
 const endLife=(cause:string,at:number)=>closeLife(s,cause,at);
 if(age>=c.cap){endLife('age',age);return}
 if(!t.closing&&!t.final&&(age>=c.old||serious.some(v=>v.severity>c.serious))){t.final=true;return}
 const role=s.work.job&&byKey[s.work.job.key];
 if(roll(s)<c.sudden*(1+c.work*(role?.risk.injury??0)+c.risk*Number(role?.illegal??false))){
  const event=suddenCause(s,age);t.previous=event.key;t.previousMonth=s.ageMonths;endLife(event.key,age);return;
 }
 if(serious.length&&roll(s)<serious.length*c.severe){
  endLife('condition_'+conditionByKey[serious[0].key].key,age);return;
 }
 if(roll(s)<natural(s,age,s.stats.health,true))endLife('age',age);
}
