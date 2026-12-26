import {network} from './sites';
import {storyMonth} from './firmStories';
import {assess,closeBooks} from './accounts';
import {operate} from './operations';
import {operations as ops} from './config';
import {buildMonth,news} from './expansion';
import {stages} from './data/businessStages';
import {expansionRules as expansion} from './config';
import {stageState,complexity,progress,grow} from './businessGrowth';
import {growthRules as g,venture as c,life,finance,clamp} from './config';
import {b,businessTypes as types,businessEvents} from './data/businessTypes';
import {type Save,record,roll,syncPlannerSchedule,yearsAt} from './life';
import {wage,loan,approval,residence,rounded} from './money';
export const specialistNames={marketing:'Marketing manager',stock:'Restocking manager',hr:'HR manager'} as const;
type Specialty=keyof typeof specialistNames;
type Worker={role?:number,name:string,trait:string,skill:number,wage:number,loyalty:number,performance:number,manager:boolean,specialty?:Specialty};
const pick=(s:Save,list:string[])=>list[Math.floor(roll(s)*list.length)];
export function quote(s:Save,id:number,tier:number){
 const country=residence(s),cost=rounded(wage(s)*types[id].start*c.tiers[tier]*country.costOfLivingIndex);
 return {cost,wait:Math.ceil((1-country.urbanShare)/c.wait)};
}
function create(s:Save,id:number,tier:number,name:string){
 const {cost,wait}=quote(s,id,tier);
 return {...stageState(),id,tier,name,wait,cash:cost*c.reserve,stake:0,bank:loan('bank'),price:c.normal,wages:c.normal,staff:[] as Worker[],systems:0,size:1,ads:false,pressure:0,
  supply:1,rep:c.base,mood:c.base,profit:0,average:0,trend:0,revenue:0,rent:0,utilities:0,pay:0,goods:0,payment:0,payout:0,rentFactor:1,
  marketingCost:0,restockCost:0,
  alerts:[] as string[],issue:-1,problem:'',ignored:0,seen:[] as number[],event:'',offer:false,invest:false,partner:false};
}
export type Firm=ReturnType<typeof create>;
const log=(s:Save,f:Firm,line:string)=>record(s,f.name+' · '+line,['business']);
export const value=(f:Firm)=>rounded(Math.max(0,f.cash+f.fixed+Math.max(0,f.average)*c.multiple*(1+f.rep*c.units+f.capacityBonus)*(f.offer?c.offer:1)-f.bank.balance)*(1-f.stake));
export const businessWorth=(s:Save)=>s.firms.reduce((n,f)=>n+value(f),0);
const managed=(f:Firm)=>f.staff.some(w=>w.manager&&w.skill>=c.manager);
const operatingHours=(f:Firm)=>Math.max(c.floor,c.hours+f.complexity*expansion.recovery+expansion.attention*(f.size-1)-Number(managed(f))*c.relief-f.systems*c.auto);
export const hours=(f:Firm)=>f.stage===g.idea?0:specialist(f,'marketing')&&specialist(f,'stock')?Math.max(c.floor,operatingHours(f)*ops.delegation-c.relief):operatingHours(f);
export function businessBlocks(s:Save){
 const total=s.firms.reduce((n,f)=>n+hours(f),0);
 return total>0&&yearsAt(s.ageMonths)>=c.age?[{id:'business',label:b.founder,hours:total,locked:true as const}]:[];
}
export function financeFirm(s:Save,f:Firm,amount:number){
 const m=s.money;
 if(f.bank.balance||amount>wage(s)*finance.limit.bank||m.missed>=finance.refuse||m.loanMonth===s.ageMonths)return false;
 m.loanMonth=s.ageMonths;
 if(roll(s)>=approval(s))return false;
 f.bank=loan('bank',amount);f.cash+=amount;return true;
}
export function start(s:Save,id:number,tier:number,name:string,fund:number){
 if(yearsAt(s.ageMonths)<c.age||s.firms.length>=c.limit||s.work.prison)return false;
 const f=create(s,id,tier,name.trim().slice(0,c.name)||pick(s,b.prefix)+' '+types[id].name),{cost}=quote(s,id,tier);
 const capital=fund?cost*c.seed:0;
 if(s.cash<cost-capital||fund===1&&!financeFirm(s,f,capital))return false;
 if(fund===2)f.stake=c.stake;
 if(fund===1)f.cash-=capital;
 s.cash=rounded(s.cash-cost+capital);s.firms.push(f);log(s,f,b.started);syncPlannerSchedule(s);return true;
}
export const specialist=(f:Firm,role:Specialty)=>f.staff.find(w=>w.specialty===role);
export const regularCount=(f:Firm)=>f.staff.filter(w=>!w.specialty).length;
export const restockCost=(f:Firm,unit:number)=>rounded(unit*c.units*(1-f.supply));
export function hireStaff(s:Save,f:Firm,specialty?:Specialty){
 if(f.stage===g.idea)return;
 if(specialty?specialist(f,specialty):regularCount(f)>=types[f.id].slots*f.size)return;
 const skill=roll(s);
 f.staff.push({role:f.role,name:pick(s,b.staff),trait:pick(s,b.traits),skill,wage:wage(s)*c.worker,performance:skill,loyalty:c.loyalty,manager:false,specialty});
 if(specialty==='hr')resolveStaffIssue(s,f);
 if(specialty)syncPlannerSchedule(s);
 return f.staff[f.staff.length-1];
}
function resolveStaffIssue(s:Save,f:Firm){
 const hr=specialist(f,'hr'),worker=f.staff[f.issue];
 if(!hr||!worker)return;
 respond(f,f.issue,1);
 f.alerts=f.alerts.filter(alert=>alert!==b.staffIssue);
 if(!f.alerts.length)f.ignored=0;
 log(s,f,'HR resolved '+f.problem+' · '+worker.name+' received coaching.');
}
function resign(s:Save,f:Firm,index:number){
 const worker=f.staff[index];
 respond(f,index,2);
 log(s,f,worker.name+' resigned.');
 if(!specialist(f,'hr'))return;
 const replacement=hireStaff(s,f,worker.specialty);
 if(!replacement)return;
 if(worker.manager){
  replacement.manager=true;
  replacement.skill=Math.max(replacement.skill,c.manager);
 }
 const role=worker.specialty?specialistNames[worker.specialty]:worker.manager?'Manager':'Staff';
 log(s,f,'HR hired '+replacement.name+' to replace '+worker.name+' · '+role);
}
export function respond(f:Firm,i:number,action:number){
 const w=f.staff[i];
 if(action===2){f.staff.splice(i,1);if(f.issue>i)f.issue--;else if(f.issue===i)f.issue=-1;return}
 if(action===0){w.performance=clamp(w.performance+c.training);w.loyalty=clamp(w.loyalty-c.damage)}
 if(action===1)w.skill=clamp(w.skill+c.training);
 if(action===3){w.wage*=1+c.training;w.loyalty=clamp(w.loyalty+c.training)}
 if(action===4)f.ignored++;
 if(f.issue===i)f.issue=-1;
 if(action===4)f.mood=clamp(f.mood-c.damage);
}
export function sell(s:Save,f:Firm){
 s.cash+=value(f);s.firms.splice(s.firms.indexOf(f),1);log(s,f,b.sold);syncPlannerSchedule(s);
}
function event(s:Save,f:Firm){
 const t=types[f.id],pool=businessEvents.filter(e=>(e.group<0||e.group===t.group)&&!f.seen.includes(e.id)&&(e.id!==6||f.staff.length)&&(e.id!==7||f.stake));
 const e=pool[Math.floor(roll(s)*pool.length)];
 f.seen=[e.id,...f.seen].slice(0,c.history);f.event=e.text;log(s,f,e.text);
 switch(e.id){
 case 0:f.rentFactor+=c.damage;break;
 case 2:f.supply=0;break;
 case 5:f.pressure+=c.damage;break;
 case 6:resign(s,f,f.staff.indexOf(f.staff.reduce((a,w)=>a.skill>w.skill?a:w)));break;
 case 7:f.invest=true;break;
 case 10:f.partner=true;break;
 case 11:f.offer=true;break;
 case 15:f.pressure=Math.max(0,f.pressure-c.damage);break;
 }
 return e.good?c.good:-c.loss;
}
function refill(f:Firm,unit:number,available:number){
 if(!specialist(f,'stock')||f.supply>=1)return;
 const cost=restockCost(f,unit);
 const paid=Math.min(cost,Math.max(0,rounded(available)));
 f.supply=paid===cost?1:clamp(f.supply+paid/(unit*c.units));
 f.restockCost=rounded(f.restockCost+paid);
}
export function businessMonth(s:Save){
 for(const f of [...s.firms]){
  if(f.wait>0)f.wait--;
  if(f.stage===g.idea){
   f.stageProgress=progress(f,wage(s));
   if(!f.planned||!f.tested||f.wait)continue;
   f.stage=g.startup;f.stageProgress=0;f.complexity=complexity(f);
  }else if(f.wait)continue;
  buildMonth(s,f);storyMonth(s,f);
  const t=types[f.id],unit=wage(s)*c.tiers[f.tier]*f.size;
  const campaign=rounded(unit*c.marketing);
  f.marketingCost=f.ads?campaign:0;
  f.restockCost=0;
  // Clear a previous shortage before deciding whether an alert was ignored.
  refill(f,unit,f.cash-f.marketingCost);
  if(f.supply>=c.low&&f.alerts.includes(b.empty)){
   f.alerts=f.alerts.filter(alert=>alert!==b.empty);
   if(!f.alerts.length)f.ignored=0;
  }
  f.offer=f.partner=f.invest=false;f.event='';
  resolveStaffIssue(s,f);
  if(f.ignored&&f.staff.length&&roll(s)<c.turnover*f.ignored){
   resign(s,f,Math.floor(roll(s)*f.staff.length));
  }
  f.ignored=f.alerts.length&&(f.issue>=0||f.cash<unit*c.low||f.supply<c.low||f.mood<c.low)?f.ignored+1:0;
  if(f.issue>=0&&f.ignored)f.cash-=unit*c.penalty*f.ignored;
  const risk=(t.risk+f.complexity*g.risk)*operatingHours(f)/c.hours;
  const shock=roll(s)<risk?event(s,f):0;
  if(f.issue<0&&f.staff.length&&roll(s)<risk){
   f.issue=Math.floor(roll(s)*f.staff.length);f.problem=pick(s,b.issues.filter(v=>v!==f.problem));log(s,f,f.problem);
   resolveStaffIssue(s,f);
  }
  f.pay=0;let quality=c.quality+c.skill*s.skills[t.skill]/life.points;
  for(const w of f.staff){
   f.pay+=w.wage*c.wages[f.wages]*(w.manager?c.premium:1);
   w.loyalty=clamp(w.loyalty+(c.wages[f.wages]-1)*c.training-f.ignored*c.drift);
   w.performance=clamp((w.performance+w.skill*w.loyalty)/2);
   quality+=c.staff*w.performance/f.size;
  }
  const operation=operate(s,f,unit),branches=network(f,unit);
  // A supply shock can empty the shelves again before sales.
  refill(f,unit,f.cash-f.marketingCost-f.restockCost);
  const skipped:string[]=[];
  if(specialist(f,'marketing')&&!f.ads){
   if(f.cash>=rounded(f.restockCost+campaign)){f.marketingCost=campaign;f.ads=true}
   else skipped.push('Marketing skipped · Low business cash');
  }
  f.pressure=clamp(f.pressure-expansion.recovery);
  const price=c.price[f.price],cycle=c.cycle[s.world.economies[residence(s).id]?.phase??'normal'];
  const demand=branches.quality*operation.demand*t.demand*(1+f.capacityBonus)*f.consistency*cycle*(1+(1-price)*c.elasticity)*Math.max(c.low,1-f.pressure-f.ignored*c.damage)*(c.base+f.rep);
  const organic=unit*demand*price*Math.min(1,quality)*Math.min(1,f.supply/t.supply)*(1+shock);
  f.revenue=rounded(Math.min(operation.capacity,organic*(1+Number(f.ads)*c.boost*ops.campaign[f.channel])));
  f.lift=rounded(Math.max(0,f.revenue-Math.min(operation.capacity,organic)));
  f.supply=clamp(f.supply-t.supply*f.revenue/unit);
  f.rent=f.owned?0:unit*t.fixed*f.rentFactor;f.utilities=f.rent*c.utilities+unit*f.complexity*g.overhead;f.goods=f.revenue*(1-t.margin)*operation.cost;
  const due=f.bank.balance*(1+f.bank.rate/life.monthsPerYear);
  f.payment=Math.min(due,f.bank.minimum);f.bank.balance=rounded(due-f.payment);
  f.overhead=branches.expense+unit*(expansion.freight*(f.size-1)/f.size+(f.international?expansion.foreign:0));
  f.consistency=clamp(f.consistency+expansion.recovery*(f.systems+Number(managed(f))-f.ignored));
  const operatingNet=f.revenue-f.expenses-f.overhead-f.rent-f.utilities-f.goods-f.pay-f.payment-f.marketingCost;
  // Replace only what sold, before payouts, morale and low-stock checks.
  refill(f,unit,f.cash+operatingNet-f.restockCost);
  if(specialist(f,'stock')&&f.supply<1)skipped.push('Refill limited by business cash');
  for(const item of f.items)item.stock=clamp(f.supply/Math.max(ops.base,item.popularity));
  const net=assess(s,f,operatingNet-f.restockCost,unit);
  f.ads=false;f.payout=Math.max(0,net*f.stake);f.trend=Math.sign(net-f.payout-f.profit);
  f.profit=rounded(net-f.payout);f.cash=rounded(f.cash+f.profit);f.average+=(f.profit-f.average)*c.smooth;
  if(f.cash<0&&f.cash>=-unit*c.loss){
   f.bank=loan('bank',rounded(f.bank.balance-f.cash));f.cash=0;
  }
  closeBooks(f);
  f.mood=clamp(f.mood+c.training*(quality-price*c.base-f.ignored*c.damage-(f.supply?0:c.loss)));
  f.rep=clamp(f.rep+(f.mood-f.rep)*c.training);
  f.alerts=[f.issue>=0?b.staffIssue:'',f.cash<unit*c.low?b.poor:'',f.supply<c.low?b.empty:'',f.mood<c.low?b.angry:''].filter(Boolean);
  f.alerts.push(...skipped);
  const milestone=grow(f,unit/f.size);if(milestone)news(s,f,milestone+' · '+stages[f.stage-1][2]);
  if(f.cash<-unit*c.loss||f.bank.balance>unit*finance.limit.bank&&f.cash<=0){
   s.money.loans.bank=loan('bank',s.money.loans.bank.balance+f.bank.balance-f.cash);
   s.money.creditScore=Math.min(finance.scoreMax,s.money.creditScore+c.credit);
   s.stats.reputation=clamp(s.stats.reputation-c.penalty);s.work.notice=pick(s,b.fail);log(s,f,s.work.notice);
   s.firms.splice(s.firms.indexOf(f),1);
  }
 }
 if(s.firms.length||s.planner.fixedBlocks.some(v=>v.id==='business'))syncPlannerSchedule(s);
}
export function convertFirms(s:Save,fx:(v:number)=>number){
 for(const f of s.firms){
  if(f.project)f.project.cost=fx(f.project.cost);
  f.fixed=fx(f.fixed);if(f.closing!==null)f.closing=fx(f.closing);
  for(const entry of f.ledger)for(const k of Object.keys(entry) as (keyof typeof entry)[])entry[k]=fx(entry[k]);
  f.marketingCost=fx(f.marketingCost??0);f.restockCost=fx(f.restockCost??0);
  for(const k of ['cash','profit','average','revenue','rent','utilities','goods','pay','payment','payout'] as const)f[k]=fx(f[k]);
  f.bank.balance=fx(f.bank.balance);f.bank.minimum=fx(f.bank.minimum);for(const w of f.staff)w.wage=fx(w.wage);
 }
}
