import {healthRules as c,life,task05,clamp} from './config';
import {type Save,record,roll,yearsAt} from './life';
import {impact as impactWorld} from './worldLife';
import {conditions,conditionByKey,flags,habits,h,type Habit} from './data/conditions';
import {words} from './data/teenLife';
import {residence,wage,rounded,format} from './money';
import {byKey} from './data/careers';
import {pick} from './relationships';
import {setPlannerHours} from './sim/planner';
import {schedule} from './teen';
type Case={key:string,severity:number,left:number,known:boolean,managed:boolean,specialistMonths?:number,autoRenew?:boolean,renewalPending?:boolean};
type Action=keyof typeof c.actions;
const habit=()=>({active:false,dependence:0,quitting:false,last:-1});
export function freshHealth(){
 return {conditions:[] as Case[],acted:-1,action:'' as Action|'specialist'|'',notice:'',diet:1,burnout:0,loneliness:0,monthly:0,habitCost:0,
  smoking:habit(),drugs:habit(),gambling:habit(),alcohol:habit(),layers:[] as number[],assessed:false};
}
export function permitted(s:Save,key:Habit){
 const a=residence(s),age=yearsAt(s.ageMonths);
 return age>=c.adult&&flags[a.id][key]&&(key!=='alcohol'||age>=(a.legal.drinkingAge??Infinity));
}
export function changeHabit(s:Save,key:Habit){
 const state=s.wellness[key];
 if(state.last===s.ageMonths||!permitted(s,key))return;
 state.last=s.ageMonths;
 if(state.active||state.dependence){
  state.active=false;state.quitting=true;s.wellness.notice=h.stop;
  if(key==='gambling'){s.money.habit=0;s.money.recovery=c.levels;s.money.support=false}
 }else{
  state.active=true;state.dependence=c.habits.growth;s.wellness.notice=h.risk;
  if(key==='gambling')s.money.habit++;
 }
 record(s,h[key]+' · '+s.wellness.notice,['habit']);
}
export function condition(s:Save,key:string,known=false){
 const w=s.wellness,d=conditionByKey[key];
 if(!d||w.conditions.some(v=>v.key===key))return;
 w.conditions.push({key,severity:d.severity,left:d.duration,known,managed:false});
 record(s,known?h.found+' '+d.name:pick(s,h.onset),['health']);
}
export const healthCost=(s:Save,key:Action)=>yearsAt(s.ageMonths)<c.adult?0:rounded(wage(s)*c.actions[key]*c.care[residence(s).healthcare]);
export function specialistOffer(s:Save,v:Case){
 const d=conditionByKey[v.key];
 if(!v.known||!d||(d.duration&&Math.max(d.severity,v.severity)<2))return;
 const temporary=d.duration>0&&d.treated&&!d.habit;
 return {name:d.name,temporary,cost:rounded(wage(s)*c.specialist.wageShare)};
}
export function specialistCare(s:Save,key:string){
 const w=s.wellness,v=w.conditions.find(item=>item.key===key);
 if(!v||v.specialistMonths||w.acted===s.ageMonths)return;
 const offer=specialistOffer(s,v);
 if(!offer)return;
 if(s.cash<offer.cost){w.notice=h.need;return}
 w.acted=s.ageMonths;w.action='specialist';
 applySpecialistCare(s,v,offer,false);
}
export function renewSpecialistCare(s:Save){
 for(const v of s.wellness.conditions){
  if(!v.autoRenew||v.specialistMonths||conditionByKey[v.key].duration)continue;
  const offer=specialistOffer(s,v);
  if(!offer)continue;
  if(s.cash<offer.cost){
   if(!v.renewalPending)record(s,offer.name+' · Specialist care paused due to low cash. Retrying next month.',['health']);
   v.renewalPending=true;
   continue;
  }
  applySpecialistCare(s,v,offer,true);
 }
}
function applySpecialistCare(s:Save,v:Case,offer:NonNullable<ReturnType<typeof specialistOffer>>,renewal:boolean){
 const w=s.wellness;
 v.renewalPending=false;
 s.cash=rounded(s.cash-offer.cost);
 s.money.lines.health=rounded(s.money.lines.health+offer.cost);
 const before=s.stats.health;
 s.stats.health=clamp(before+c.specialist.healthGain);
 if(offer.temporary)w.conditions=w.conditions.filter(item=>item!==v);
 else{
  v.managed=true;
  if(conditionByKey[v.key].treated)v.severity=1;
  v.specialistMonths=c.specialist.months;
 }
 const outcome=offer.temporary?'Recovered.':'Symptoms managed. The condition remains.';
 const message=(renewal?'Specialist care renewed · '+format(s,offer.cost):'Specialist care')+' · '+offer.name+' · '+outcome+' Health +'+Math.round((s.stats.health-before)*life.points);
 if(!renewal)w.notice=message;
 record(s,message,['health']);
}
export function healthAction(s:Save,key:Action){
 const w=s.wellness,cost=healthCost(s,key);
 if(w.acted===s.ageMonths)return;
 if(cost&&s.cash<cost){w.notice=h.need;return}
 s.cash=rounded(s.cash-cost);s.money.lines.health+=cost;w.acted=s.ageMonths;w.action=key;
 const a=s.stats;
 if(key==='rest'||key==='counsel'){a.energy=clamp(a.energy+c.energy);a.stress=clamp(a.stress-c.calm);w.burnout=clamp(w.burnout-c.energy);w.loneliness=clamp(w.loneliness-c.calm)}
 if(key==='assess'){assess(s);return}
 for(const v of w.conditions){
  if(key==='doctor'&&!v.known){v.known=true;record(s,h.found+' '+conditionByKey[v.key].name,['doctor'])}
  if(key==='ignore')v.managed=false;
  if(!v.known)continue;
  const chance=key==='plan'?c.plan:key==='doctor'||key==='treatment'?c.treatment:key==='counsel'&&conditionByKey[v.key].type==='mental'?c.treatment:0;
  if(chance&&roll(s)<chance){v.managed=true;if(conditionByKey[v.key].treated)v.severity=Math.max(1,v.severity-1)}
 }
}
function assess(s:Save){
 if(s.mind==='typical'||s.mindProfileState==='supported')return;
 s.teen.diagnosis=words.diagnosis[s.mind];s.mindProfileState='diagnosed';s.wellness.assessed=true;
 record(s,s.teen.diagnosis,['checkup']);
}
export function exercise(s:Save,i:number){
 s.planner=setPlannerHours(s.planner,'exercise',c.exercise[i]);schedule(s);
}
function habitsMonth(s:Save){
 const w=s.wellness;
 let total=0;
 for(const key of habits){
  const v=w[key];
  if(!permitted(s,key)){v.active=false;continue}
  if(key==='gambling'&&!v.quitting){v.active=s.money.habit>0;v.dependence=clamp(s.money.habit*c.habits.gambling)}
  if(v.quitting){
   if(roll(s)<v.dependence*c.habits.relapse){
    v.active=true;v.quitting=false;if(key==='gambling')s.money.habit++;
    w.notice=h.return;
   }else{
    v.dependence=clamp(v.dependence-c.habits.quit);
    if(!v.dependence){v.quitting=false;w.notice=h.recover}
   }
   if(w.notice)record(s,h[key]+' · '+w.notice,['recovery']);
  }
  if(!v.active)continue;
  if(key==='gambling'&&v.last>=0)s.money.habit++;
  const old=v.dependence;v.dependence=clamp(old+c.habits.growth);
  total+=v.dependence;
  if(old<c.habits.threshold&&v.dependence>=c.habits.threshold){w.notice=h.strain;record(s,h[key]+' · '+h.strain,['habit'])}
 }
 w.habitCost=rounded(wage(s)*total*c.habits.cost);
 s.stats.health=clamp(s.stats.health-total*c.habits.damage);
 if(s.relations.partner)s.relations.partner.trust=clamp(s.relations.partner.trust-total*c.habits.strain);
 if(total)for(const v of s.relations.friends)v.closeness=clamp(v.closeness-total*c.habits.strain);
 return total;
}
export function lifestyle(s:Save){
 const w=s.wellness;
 return clamp((w.diet+c.levels*Math.min(1,s.planner.hours.exercise)+s.stats.health)/ (c.levels*2)-habits.reduce((n,k)=>n+w[k].dependence,0)*c.habits.damage);
}
export function healthMonth(s:Save){
 const w=s.wellness,a=s.stats,age=yearsAt(s.ageMonths),nation=residence(s),partner=s.relations.partner;
 const load=habitsMonth(s),debt=s.sleepDebt/task05.planner.sleepDebtCap;
 const bonds=s.people.filter(v=>v.closeness>=c.close).length+s.relations.friends.filter(v=>v.closeness>=c.close).length+Number(!!partner&&partner.bond>=c.close);
 const support=clamp(bonds/c.links),before=w.loneliness,burn=w.burnout;
 w.loneliness=clamp(w.loneliness+c.lonely*(1-2*support));
 w.burnout=clamp(w.burnout+c.burn*(a.stress+debt-c.close)-support*c.support);
 if(before<c.high&&w.loneliness>=c.high)w.notice=h.support;
 if(burn<c.high&&w.burnout>=c.high)w.notice=h.exhausted;
 a.stress=clamp(a.stress+w.loneliness*c.drain-support*c.support-(s.mindProfileState==='supported'?c.profile:0));
 if(age>=c.adult&&s.mind!=='typical'&&!s.teen.diagnosis&&roll(s)<c.diagnosis)assess(s);
 if(age>=c.teen){
  a.health=clamp(a.health+(w.diet-1)*c.dietEffect);
  a.fitness=clamp(a.fitness+Math.min(c.exercise.at(-1)!,s.planner.hours.exercise)*c.gain);
 }
 const curve=c.aging.filter(([start])=>age>=start).at(-1);
 if(curve){
  const loss=curve[1]*(1-c.soften*lifestyle(s));
  (['looks','fitness','energy','smarts'] as const).forEach((stat,i)=>a[stat]=clamp(a[stat]-loss*c.ageRates[i]));
  a.energy=Math.min(a.energy,1-loss*life.points*c.ageRates[2]);
 }
 const risk=1+impactWorld(s,'risk')+(1-a.health)*c.low+a.stress*c.stress+debt*c.sleep+load*c.habit;
 if(w.conditions.length<c.maxActive&&roll(s)<c.chance*risk){
  const stage=task05.lifeStages.findIndex(v=>age>=v.start&&age<=v.end);
  const job=s.work.job?byKey[s.work.job.key].risk.injury:0;
  const weights=conditions.map(d=>{
   if(d.key==='pregnancy_complication'||d.key==='work_injury'&&!job||d.key==='sports_injury'&&!s.planner.hours.exercise||
    d.habit&&w[d.habit].dependence<c.habits.threshold||d.key==='grief_related_stress'||w.conditions.some(v=>v.key===d.key))return 0;
   const t=d.triggers;
   return d.weights[stage]*(1+t.low*(1-a.health)+t.debt*debt+t.habit*load+t.country*c.care[nation.healthcare]+t.job*job+
    t.stress*(a.stress+w.burnout+w.loneliness))/d.severity;
  });
  let ticket=roll(s)*weights.reduce((n,v)=>n+v,0);
  const hit=conditions.find((_,i)=>(ticket-=weights[i])<0);if(hit)condition(s,hit.key);
 }
 let cost=0;
 w.conditions=w.conditions.filter(v=>{
  const d=conditionByKey[v.key];
  if(d.habit&&!w[d.habit].dependence||d.duration&&--v.left<0||d.duration&&v.managed&&d.treated&&!d.habit&&roll(s)<c.manageable){
   if(v.known)record(s,h.better+' '+d.name,['recovery']);return false;
  }
  if(!v.managed&&v.severity<c.limit&&d.complications&&roll(s)<c.complicate){v.severity++;if(v.known)record(s,h.worse+' '+d.name,['health'])}
  const impact=v.severity/d.severity*(v.managed?c.relief:1)*(v.specialistMonths?c.specialist.impact:1);
  if(v.specialistMonths)v.specialistMonths--;
  (['health','energy','happiness','fitness','looks'] as const).forEach((key,i)=>a[key]=clamp(a[key]-d.effects[i]*impact));
  cost+=d.cost*impact;return true;
 });
 w.monthly=rounded(wage(s)*cost*c.care[nation.healthcare]);
 w.layers=c.layers.map((threshold,i)=>age>=threshold||i===2&&w.conditions.some(v=>v.key==='vision_loss')?i:-1).filter(i=>i>=0);
}
