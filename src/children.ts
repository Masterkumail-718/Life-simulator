import {condition} from './health';
import {legacy as c,clamp,life,task05} from './config';
import {type Person,type Save,record,roll,yearsAt} from './life';
import {createTraits,traits} from './data/traits';
import {freshSkills,skillGain} from './data/skills';
import {chooseName} from './data/names/pools';
import {adoption,parenting,y} from './data/children';
import {residence,rounded,wage} from './money';
import {pick} from './relationships';
import {fields} from './data/careers';
type Stage=keyof typeof c.prices;
export type Child=Pick<Person,'name'|'lastInteraction'> & {
 id:number,birthMonth:number,parents:string[],sex:'male'|'female',traits:Save['traits'],mind:Save['mind'],skills:Save['skills'],
 health:number,happiness:number,bond:number,smarts:number,behaviour:number,stage:Stage,education:number,
 private:boolean,club:boolean,phone:number,strict:number,home:boolean,job:string,partner:string,house:boolean,estranged:boolean,alive:boolean,seen:string[]
};
export type Grandchild={name:string,parent:number,birthMonth:number};
export function freshFamily(){
 return {children:[] as Child[],grandchildren:[] as Grandchild[],notPlanning:false,pregnancy:0,adoption:0,complication:false,
  parent:'',attempt:-1,birth:-1,adopted:false,naming:[] as number[],notice:'',request:-1};
}
export const ageOf=(s:Save,v:{birthMonth:number})=>yearsAt(s.ageMonths-v.birthMonth);
export const phase=(age:number):Stage=>age<c.child?'baby':age<c.teen?'child':age<c.adult?'teen':'adult';
export const fee=(s:Save)=>rounded(wage(s)*adoption[residence(s).id].fee);
export const ready=(s:Save)=>yearsAt(s.ageMonths)>=c.adult&&!s.family.notPlanning&&!s.family.pregnancy&&!s.family.adoption&&!s.family.naming.length;
export const couple=(s:Save)=>!!s.relations.partner&&s.relations.partner.age>=c.adult&&!s.relations.separated&&s.relations.partner.stage!=='met';
function start(s:Save,surprise=false){
 const f=s.family;f.pregnancy=c.months;f.complication=false;f.parent=s.relations.partner!.name;
 f.notice=surprise?y.unexpected:y.started;record(s,f.notice,['pregnancy']);
}
const fertility=(s:Save)=>c.fertility.find(([limit])=>yearsAt(s.ageMonths)<=limit)?.[1]??0;
export function tryBaby(s:Save){
 const f=s.family;if(!ready(s)||!couple(s)||f.attempt===s.ageMonths)return;
 f.attempt=s.ageMonths;if(roll(s)<fertility(s))start(s);else f.notice=y.miss;
}
export function adopt(s:Save){
 const f=s.family;if(!ready(s))return;
 if(s.cash<fee(s)){f.notice=y.cost;return}
 s.cash=rounded(s.cash-fee(s));s.money.lines.other+=fee(s);
 f.adoption=adoption[residence(s).id].wait;f.parent=couple(s)?s.relations.partner!.name:'';
 record(s,y.waiting,['adoption']);
}
export function newborn(s:Save,adopted=false,birthMonth=s.ageMonths):Child{
 const f=s.family,sex=roll(s)<.5?'female':'male',minds=Object.keys(life.minds) as Save['mind'][];
 const weights=minds.map(id=>life.minds[id].weight*(!adopted&&s.mind===id?c.mindWeight:1));
 let draw=roll(s)*weights.reduce((a,b)=>a+b,0);
 const mind=minds.find((_,i)=>(draw-=weights[i])<0)??'typical';
 const genes=createTraits(s.seed+s.ageMonths+f.children.length);
 const other=createTraits([...f.parent].reduce((n,v)=>n+v.charCodeAt(0),s.seed));
 if(!adopted)for(const id of traits){
  const n=roll(s);if(n<c.inherit*2)genes[id].score=(n<c.inherit?s.traits:other)[id].score;
 }
 return {id:f.children.length,name:chooseName(residence(s).namePool,sex,roll(s)),birthMonth,parents:[s.name,f.parent].filter(Boolean),
  sex,traits:genes,mind,skills:freshSkills(),health:life.initial.health,happiness:life.initial.happiness,bond:c.bond,
  smarts:clamp(c.initial+(roll(s)-.5)*c.ability),behaviour:c.initial,stage:phase(yearsAt(s.ageMonths-birthMonth)),education:0,
  private:false,club:false,phone:1,strict:1,home:true,job:'',partner:'',house:false,estranged:false,alive:true,seen:[],lastInteraction:s.ageMonths};
}
function arrive(s:Save,adopted:boolean){
 const f=s.family;f.birth=s.ageMonths;f.adopted=adopted;f.notice='';
 const count=!adopted&&roll(s)<c.twins?2:1;
 for(let i=0;i<count;i++){const v=newborn(s,adopted);f.children.push(v);f.naming.push(v.id)}
}
export function care(s:Save,v:Child,key:keyof typeof c.effects){
 if(v.lastInteraction===s.ageMonths)return;
 const cost=rounded(wage(s)*(key==='gift'?c.gift:key==='doctor'?c.gift*residence(s).costOfLivingIndex:0));
 if(cost&&s.cash<cost){s.family.notice=y.cost;return}
 s.cash=rounded(s.cash-cost);s.money.lines.other+=cost;
 const [bond,mood,study,behaviour]=c.effects[key];
 v.bond=clamp(v.bond+bond);v.happiness=clamp(v.happiness+mood);v.smarts=clamp(v.smarts+study);
 v.behaviour=clamp(v.behaviour+behaviour);v.lastInteraction=s.ageMonths;
 if(key==='doctor')v.health=clamp(v.health+c.doctor);
 if(key==='teach')v.skills.education=skillGain(v.skills.education,c.skill);
 if(v.estranged&&v.bond>c.estranged){v.estranged=false;story(s,v,'reunion')}
}
function story(s:Save,v:Child,key:string){
 const pool=parenting[v.stage][key];if(!pool)return;
 const options=pool.filter(text=>!v.seen.includes(text));
 const line=key==='school'&&v.stage==='adult'?pool[v.education===4?1:0]:options.length?pick(s,options):undefined;
 if(!line)return;
 v.seen.push(line);record(s,v.name+' '+line,['parenting',key]);
 if(key==='sick')v.health=clamp(v.health-c.scare);
 if(key==='talent')v.skills.creative=skillGain(v.skills.creative,c.skill);
 if(key==='fight'||key==='school'&&v.stage!=='adult')v.behaviour=clamp(v.behaviour-c.strict);
 if(key==='heart'||key==='fail')v.happiness=clamp(v.happiness-c.scare);
 if(key==='gift')s.cash+=rounded(wage(s)*c.gift);
 if(key==='ask')s.family.request=v.id;
}
function annual(s:Save,v:Child,age:number){
 const nation=residence(s),f=s.family;
 if(age===c.school)v.education=1;
 if(age<c.adult)return;
 if(age===c.adult){
  v.education=roll(s)<c.college+task05.wealthBands.indexOf(s.wealthBand)*c.wealth+v.smarts*c.learning+v.bond*c.connection?3:2;
  story(s,v,'school');
 }
 if(v.education===3&&age>=c.adult+c.studyYears){v.education=4;story(s,v,'school')}
 if(!v.job&&v.education!==3&&roll(s)<c.job){v.job=pick(s,fields.slice(0,-1));story(s,v,'win')}
 else if(!v.job&&v.education!==3)story(s,v,'fail');
 if(v.home&&age>=c.leave[nation.norms.movingOut]){v.home=false;story(s,v,'leave')}
 if(!v.partner&&roll(s)<c.match){v.partner=chooseName(nation.namePool,'neutral',roll(s));story(s,v,'wedding')}
 else if(v.partner&&roll(s)<c.baby){
  f.grandchildren.push({parent:v.id,name:chooseName(nation.namePool,'neutral',roll(s)),birthMonth:s.ageMonths});story(s,v,'birth');
 }
 if(!v.home&&v.job&&roll(s)<c.house)v.house=true;
 if(!v.estranged&&v.bond<c.estranged&&roll(s)<c.fallout){v.estranged=true;story(s,v,'estranged')}
 else if(v.estranged&&roll(s)<c.reconcile){v.estranged=false;v.bond=c.initial;story(s,v,'reunion')}
}
export function familyMonth(s:Save){
 const f=s.family;
 if(f.adoption){if(!--f.adoption)arrive(s,true)}
 else if(f.pregnancy){
  if(roll(s)<c.loss){f.pregnancy=0;f.notice=y.loss;record(s,y.loss,['loss'])}
  else if(!--f.pregnancy)arrive(s,false);
  else if(!f.complication&&roll(s)<c.complication){f.complication=true;condition(s,'pregnancy_complication',true);f.notice=y.care;record(s,y.care,['pregnancy'])}
  else if(f.pregnancy%3===1){f.notice=y.pregnancy[Math.floor((c.months-f.pregnancy)/3)];record(s,f.notice,['pregnancy'])}
 }else if(ready(s)&&couple(s)&&fertility(s)&&roll(s)<c.unplanned)start(s,true);
 for(const v of f.children){
  if(!v.alive||v.birthMonth===s.ageMonths)continue;
  const months=s.ageMonths-v.birthMonth,age=ageOf(s,v);v.stage=phase(age);
  if(s.ageMonths-v.lastInteraction>c.grace)v.bond=clamp(v.bond-c.decay);
  if(months%life.monthsPerYear===0)annual(s,v,age);
  if(v.stage!=='adult'&&age>=c.school){
   v.skills.education=skillGain(v.skills.education,c.skill*(v.private?2:1));
   if(v.club)v.skills.performance=skillGain(v.skills.performance,c.skill);
   v.behaviour=clamp(v.behaviour+(v.strict-1)*c.strict);
   v.happiness=clamp(v.happiness+(age>=c.phones[v.phone]?c.decay:0)-(v.strict-1)*c.strict);
  }
  if(months===c.firstWord)story(s,v,'words');
  else if(months===c.firstStep)story(s,v,'steps');
  else if(months%c.interval===0)story(s,v,pick(s,v.stage==='baby'?['tantrum','sick']:v.stage==='child'?['school','talent','sick','win']:v.stage==='teen'?['heart','fight','win','fail','school']:['call','gift','ask']));
 }
}
export function dependents(s:Save){
 return rounded(wage(s)*residence(s).costOfLivingIndex*s.family.children.reduce((n,v)=>{
  if(!v.home||!v.alive)return n;
  const age=ageOf(s,v),school=age>=c.school&&age<c.adult;
  return n+c.prices[v.stage]+(school&&v.private?c.privateFee*c.wealthFees[task05.wealthBands.indexOf(s.wealthBand)]:0)
    +(school&&v.club?c.club:0)+(school&&age>=c.phones[v.phone]?c.phone:0);
 },0));
}
