import {workState,prepare} from './profession';
import {legacy as c,life} from './config';
import {type Person,type Save,createLife,yearsAt,personAge,record,roll,syncPlannerSchedule} from './life';
import {isSibling} from './data/family';
import {type Child,ageOf,newborn} from './children';
import {reserved,handover} from './council';
import {value} from './business';
import {z,estates} from './data/legacy';
import {y} from './data/children';
import {format,netWorth,residence,rounded,wage} from './money';
import {byKey,careers} from './data/careers';
import {beginStudy,years} from './university';
import {freshJournal} from './journal';
import {rule} from './household';
import {majors} from './data/majors';
import {profile} from './relationships';
import {createPlanner,actionPoints} from './sim/planner';
import {isPaid,freeHeirLimit} from './entitlements';
export type Cause=keyof typeof z.cause;
type Entry={generation:number,name:string,born:number,died?:number,fact:string};
type Heir={name:string,age:number,role:string,id:number,amount:number,home:number};
type Ending={age:number,cause:Cause,event:string,estate:number,tax:number,funeral:number,spouse:number,heirs:Heir[],review:boolean,opening:string,closing:string};
export function freshLegacy(){
 return {generation:Number(c.initialGeneration),tree:[] as Entry[],guardian:'',peak:0,ending:null as Ending|null,
  timeline:[] as {month:number,text:string,tag:string}[],education:0,firstJob:false};
}
export const familySize=(s:Save)=>s.family.children.length+s.family.grandchildren.length+Number(!!s.relations.partner);
function fact(s:Save){return s.work.job?byKey[s.work.job.key].name:s.degree?majors.find(v=>v.key===s.degree!.major)?.name??z.degree:z.children+' · '+s.family.children.length}
export function tree(s:Save){
 const {generation,tree}=s.legacy,year=s.world.gameYear;
 const rows:Entry[]=[...tree,{generation,name:s.name,born:year-yearsAt(s.ageMonths),died:s.legacy.ending?year:undefined,fact:fact(s)}];
 if(s.relations.partner)rows.push({generation,name:s.relations.partner.name,born:year-s.relations.partner.age,fact:z.partner});
 for(const v of s.family.children)rows.push({generation:generation+1,name:v.name,born:year-ageOf(s,v),fact:v.job||y.education[v.education]});
 for(const v of s.family.grandchildren)rows.push({generation:generation+2,name:v.name,born:year-ageOf(s,v),fact:z.grand});
 return rows.sort((a,b)=>a.generation-b.generation||a.born-b.born);
}
export function estate(s:Save){
 const rule=estates[residence(s).id]??estates.default;
 const funeral=rounded(wage(s)*c.funeral);
 const gross=Math.max(0,rounded(netWorth(s)-funeral-s.firms.filter(f=>reserved(s,f)).reduce((n,f)=>n+value(f),0)));
 const tax=rounded(gross*rule.tax),estate=rounded(gross-tax);
 const p=s.relations.partner,spouse=p?.stage==='married'&&s.relations.rights.inheritance?p:null;
 const heirs:Heir[]=s.family.children.filter(v=>v.alive).map(v=>({name:v.name,age:ageOf(s,v),role:z.child,id:v.id,amount:0,home:0}));
 const children=heirs.length;
 if(!children){
  const add=(v:Person,role:string)=>heirs.push({name:v.name,age:personAge(v,s.ageMonths),role,id:s.people.indexOf(v),amount:0,home:0});
  s.people.filter(v=>isSibling(v.id)).forEach(v=>add(v,z.sibling));
  if(spouse)heirs.push({name:spouse.name,age:spouse.age,role:z.spouse,id:-1,amount:0,home:0});
  s.people.filter(v=>v.kin==='niece'||v.kin==='nephew').forEach(v=>add(v,z.relative));
 }
 const share=spouse?children?rounded(estate*rule.spouse):estate:0;
 const available=rounded(estate-share);
 const recipients=heirs.filter(v=>v.role!==z.spouse);
 const home=rule.home&&recipients.length&&s.money.home<=available?s.money.home:0;
 const portion=recipients.length?Math.floor((available-home)*c.precision/recipients.length)/c.precision:0;
 recipients.forEach((v,i)=>{v.amount=i===0?rounded(available-home-portion*(recipients.length-1)):portion;v.home=i===0?home:0});
 for(const v of heirs)if(v.role===z.spouse)v.amount=share;
 return {estate,tax,funeral,spouse:share,heirs};
}
export function closeLife(s:Save,cause:Cause,age:number){
 if(s.legacy.ending)return;
 const info=estate(s),select=(a:string[])=>a[Math.floor(roll(s)*a.length)];
 s.legacy.peak=Math.max(s.legacy.peak,netWorth(s));
 record(s,z.cause[cause]??z.cause.illness,['loss']);
 const event=select(z.events.filter((_,i)=>i!==c.grief||s.family.children.length));
 s.legacy.ending={...info,cause,age,event,review:!info.heirs.length,opening:select(z.openings),closing:s.later.closing||select(z.closings)};
 s.child.advanceRemaining=0;s.child.advanceAuto=false;record(s,event,['legacy']);
}
export const limited=(s:Save)=>!s.firms.some(f=>reserved(s,f))&&!isPaid()&&s.legacy.generation>=freeHeirLimit();
function addRelative(s:Save,id:Person['id'],name:string,age:number,bond:number){
 s.people.push({id,name,ageAtArrival:age,arrivalMonth:s.ageMonths,closeness:bond,lastInteraction:s.ageMonths,actions:{},personality:'loving'});
}
function adultChild(next:Save,old:Save,kid:Child){
 const age=yearsAt(next.ageMonths);
 next.stats={...next.stats,health:kid.health,happiness:kid.happiness,smarts:kid.smarts,morals:kid.behaviour};
 next.statBaseline={...next.stats};next.traits=structuredClone(kid.traits);next.skills=structuredClone(kid.skills);next.mind=kid.mind;
 next.legacy.education=kid.education;
 const other=kid.parents.find(v=>v!==old.name);
 if(other&&!Object.values(old.later.relatives).some(v=>v.name===other&&v.dead))addRelative(next,'mother',other,old.relations.partner?.name===other?old.relations.partner.age:age+c.adult,kid.bond);
 let index=0;
 for(const v of old.family.children.filter(v=>v.alive&&v.id!==kid.id)){
  index++;addRelative(next,index===1?'sibling':('sibling-'+index) as Person['id'],v.name,ageOf(old,v),v.bond);
 }
 if(kid.partner){
  const p=profile(next,'friends',{name:kid.partner,age});p.stage='married';p.orientation=2;
  next.relations.partner=p;next.relations.living=true;next.relations.marriedAt=next.ageMonths;
  const legal=!p.same||rule(next).orientation;
  next.relations.rights={marriage:legal,housing:legal,inheritance:legal};
  next.teen.partner=p.name;next.teen.stage=2;next.family.parent=p.name;
 }
 for(const v of old.family.grandchildren.filter(v=>v.parent===kid.id)){
  const child=newborn(next,false,next.ageMonths-(old.ageMonths-v.birthMonth));child.name=v.name;
  child.education=ageOf(old,v)>=c.adult?2:ageOf(old,v)>=c.school?1:0;next.family.children.push(child);
 }
 if(age>=c.adult){
  next.teen.score=Math.round(kid.smarts*life.points);next.teen.eligibility=Math.max(1,Math.ceil(kid.smarts*c.tiers));
  const major=majors[Math.floor(kid.smarts*(majors.length-1))];
  if(kid.education===3){
   next.university.major=major.key;next.university.loan=true;
   beginStudy(next);
   next.university.months=Math.min((years(next,major)-1)*life.monthsPerYear,Math.max(0,next.ageMonths-c.adult*life.monthsPerYear));
  }
  if(kid.education===4){
   next.gpa=next.teen.score;
   next.degree={major:major.key,track:'bachelor',month:next.ageMonths,gpa:next.gpa,classification:z.degree,careers:[...major.careers]};
   next.degrees.push(next.degree);
  }
  if(kid.job){
   const role=careers.find(v=>v.field===kid.job&&v.key!=='founder'&&!v.requirements.track&&v.requirements.education!=='degree');
   if(role){
    next.university.mode='work';next.work.job={...workState(),key:role.key,rank:0,months:0,rankMonths:0,raise:0,performance:c.initial,trend:0,staff:team(next),city:locations(next)[0],started:next.ageMonths};
    prepare(next.work.job);next.work.peak=1;
   }
  }
 }
}
import {team} from './workLife';
import {locations} from './work';
export function inherit(old:Save,index:number){
 const chosen=old.legacy.ending?.heirs[index];if(!chosen||limited(old))return;
 const next=createLife(Math.floor(roll(old)*c.seedMax),old.settings.sound,{countryId:residence(old).id,wealthBand:old.wealthBand});
 const kid=chosen.role===z.child?old.family.children[chosen.id]:undefined;
 next.later.previous=old.legacy.ending!.cause;
 next.settings={...old.settings};next.familyName=old.familyName;
 next.name=chosen.name.endsWith(' '+old.familyName)?chosen.name:chosen.name+' '+old.familyName;
 next.ageMonths=kid?old.ageMonths-kid.birthMonth:chosen.age*life.monthsPerYear;next.world=structuredClone(old.world);
 next.timeScale=old.timeScale;next.people=[];next.feed=[];next.journal=freshJournal();next.legacy.generation=old.legacy.generation+1;
 next.legacy.tree=tree(old).filter(v=>v.name!==chosen.name&&v.generation<=old.legacy.generation+1);
 next.cash=chosen.amount;next.money.home=chosen.home;next.money.price=old.money.price;next.money.houseIndex=old.money.houseIndex;
 for(const firm of old.firms){
  if(reserved(old,firm)){if(kid&&kid.id===firm.successor)handover(next,firm,chosen.age);continue}
  const price=value(firm);
  if(price>0&&price<=next.cash){next.firms.push(structuredClone(firm));next.cash=rounded(next.cash-price)}
 }
 if(chosen.home){next.money.housing='owned';next.money.tier=old.money.tier}
 if(kid)adultChild(next,old,kid);
 else if(chosen.role===z.spouse&&old.relations.partner){
  next.stats.health=old.relations.partner.health;
 }else{
  for(const v of old.people.filter(v=>['mother','father'].includes(v.id)))addRelative(next,v.id,v.name,personAge(v,old.ageMonths),v.closeness);
 }
 if(chosen.age<c.adult){
  const closest=old.people.filter(v=>isSibling(v.id)||v.id==='mother'||v.id==='father').filter(v=>v.name!==chosen.name&&personAge(v,old.ageMonths)>=c.adult).sort((a,b)=>b.closeness-a.closeness)[0];
  if(!next.people.some(v=>['mother','father'].includes(v.id)))addRelative(next,'grandparent',closest?.name??z.carer,closest?personAge(closest,old.ageMonths):c.guardianAge,c.bond);
  next.legacy.guardian=next.people.find(v=>['mother','father','grandparent'].includes(v.id))!.name;
 }else{next.teen.finished=true;next.teen.graduation=true;next.teen.eligibility ||= 1}
 next.familyProfile.singleParent=next.people.filter(v=>v.id==='mother'||v.id==='father').length<2;
 next.familyProfile.siblingCount=next.people.filter(v=>isSibling(v.id)).length;
 next.familyProfile.grandparentsPresent=next.people.some(v=>v.id==='grandparent');
 next.planner=createPlanner(chosen.age);syncPlannerSchedule(next,false);next.actionPoints=actionPoints(next.planner);
 next.yearStart={stats:{...next.stats},relationships:Object.fromEntries(next.people.map(v=>[v.id,v.closeness])),milestones:[]};
 next.legacy.peak=netWorth(next);record(next,z.welcome+' '+z.inherited+' · '+format(next,chosen.amount+chosen.home),['legacy']);
 return next;
}
