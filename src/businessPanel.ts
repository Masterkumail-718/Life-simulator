import {choices} from './firmStories';
import {councilPanel} from './council';
import {council} from './data/council';
import {accounts} from './accounts';
import {op} from './data/enterprise';
import {operationsPanel} from './operationsPanel';
import {ex} from './data/expansion';
import {begin,plan} from './expansion';
import {staffReport} from './ui/staffReport';
import {type Save,yearsAt,syncPlannerSchedule} from './life';
import {stages,growthText as x} from './data/businessStages';
import {progress,requirements,complexity} from './businessGrowth';
import {expansionRules,growthRules as g,venture as c,life} from './config';
import {b,businessTypes as types,groups} from './data/businessTypes';
import {type Firm,quote,start,financeFirm,respond,hireStaff,hours,sell,value,specialistNames,specialist,regularCount,restockCost} from './business';
import {wage,format} from './money';
export function ventures(s:Save,panel:HTMLDialogElement,initial:boolean){
 let kind=0,place=0,budget=c.normal,funding=0;
 let view=initial?'types':'',id=0,tier=c.normal,name='',error='',f:Firm;
 const fmt=(n:number)=>format(s,n),pct=(n:number)=>Math.round(n*life.points)+'%';
 return (text:(v:string)=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement)=>{
  if(yearsAt(s.ageMonths)<c.age)return false;
  const row=(...args:(string|number)[])=>text(args.join(' · '));
  if(!view){
   row(b.title,b.founder);
   for(const firm of s.firms)add([firm.name,stages[firm.stage-1][0],types[firm.id].name,fmt(firm.profit),b.trend[firm.trend+1],b.alerts,firm.alerts.length,b.open].join(' · '),()=>{f=firm;view='open'});
   add(b.start,()=>view='types').disabled=s.firms.length>=c.limit;return false;
  }
  add(b.back,()=>{view=view==='fund'?'types':view==='open'||view==='types'?'':'open';error=''});
  row(b.money,fmt(s.cash));if(error)text(error);
  if(view==='types'){
   groups.forEach((g,i)=>{text(g);types.forEach((v,j)=>{if(v.group===i)add(v.name+' · '+fmt(quote(s,j,tier).cost),()=>{id=j;view='fund';name=''})})});
   return true;
  }
  if(view==='fund'){
   const q=quote(s,id,tier),input=document.createElement('input');
   input.placeholder=b.name;input.maxLength=c.name;input.value=name;input.oninput=()=>name=input.value;
   text(types[id].name);panel.append(input);
   add(b.tiers[tier],()=>tier=(tier+1)%c.tiers.length);
   row(b.cost,fmt(q.cost),b.wait,q.wait);
   b.fund.forEach((label,i)=>add([label,fmt(q.cost*(i?1-c.seed:1)),i===2?b.share+' '+pct(c.stake):''].join(' '),()=>{
    if(!start(s,id,tier,name,i)){error=b.denied;return}
    f=s.firms[s.firms.length-1];view='open';error='';
   }));return true;
  }
  const t=types[f.id],unit=wage(s)*f.size*c.tiers[f.tier];
  const local=unit/f.size,stage=stages[f.stage-1];
  f.stageProgress=progress(f,local);f.complexity=complexity(f);
  row(f.name,t.name,b.tiers[f.tier],b.level,f.stage===g.idea?0:f.size,b.hours,hours(f).toFixed(1));
  row(x.stage,f.stage,stage[0],x.progress,f.stageProgress+'%',x.complexity,f.complexity);
  const info=document.createElement('details'),heading=document.createElement('summary');
  heading.textContent=f.stage<g.dynasty?x.next+' · '+stages[f.stage][0]:stage[0];info.append(heading);
  function note(label:string,value:string){const p=document.createElement('p');p.textContent=label+' · '+value;info.append(p)}
  [x.entry,x.unlock,x.cost,x.risk,x.remove].forEach((label,i)=>note(label,stage[i+1]));
  if(f.stage!==g.idea){
   note(x.loss,String(f.lossRun));
   for(const {label,value,goal} of requirements(f,local)){
    const show=(n:number)=>label===x.requirements.at(-1)?fmt(n):goal<1?pct(n):String(n);
    note(label,show(value)+' / '+show(goal));
   }
  }
  panel.append(info);
  row(b.money,fmt(f.cash),b.debt,fmt(f.bank.balance));
  if(f.wait)row(b.wait,f.wait);
  if(view==='open')choices(s,f,unit,row,add);
  if(f.stage===g.idea){
   if(!f.planned)add(x.plan,()=>f.planned=true);
   else if(!f.tested)add(x.test,()=>f.tested=true);
   else if(!f.wait)add(x.launch,()=>{f.stage=g.startup;syncPlannerSchedule(s)});
   else text(x.ready);
   add(b.sell,()=>sell(s,f));return true;
  }
  note(ex.systems,stages.slice(0,f.stage).map(v=>v[2]).join(' · '));
  if(view===ex.title){
   text(ex.title);
   const p=f.project??plan(s,f,kind,place,budget,funding);
   row(ex.before,f.size,'→',f.size+p.sites,ex.consistency,pct(f.consistency),ex.rival,pct(f.pressure));
   if(f.stage<g.dynasty)row(ex.after,stages[f.stage][2]);
   row(ex.types[p.kind],p.place,ex.budget,fmt(p.cost),ex.fund[p.funding],ex.month,p.elapsed+'/'+p.months);
   ex.milestones.forEach((v,i)=>row(v,Math.ceil((i+1)*p.months/ex.milestones.length)));
   if(!f.project){
    add(ex.types[kind],()=>kind=(kind+1)%ex.types.length);
    add(kind===4?ex.countries[place]:ex.places[place],()=>place=(place+1)%ex.places.length);
    add(ex.budget+' · '+fmt(p.cost),()=>budget=(budget+1)%c.tiers.length);
    add(ex.fund[funding],()=>funding=(funding+1)%ex.fund.length);
    row(ex.stage,expansionRules.stages[kind]);
    add(ex.plan,()=>error=begin(s,f,p)?'':ex.blocked);
   }
   return true;
  }
  if(f.changes.length)text(f.changes[0]);
  if(f.staff[f.issue]){
   text(staffReport(f));
   for(const j of [1,0,2,4]){
    const action=add(b.responses[j]+' · '+f.staff[f.issue].name,()=>{respond(f,f.issue,j);syncPlannerSchedule(s)});
    for(const value of [fmt(0),'0 h']){
     const chip=document.createElement('small');chip.className='actionChip';chip.textContent=value;action.append(chip);
    }
   }
  }
  if(f.event&&f.event!==f.problem)text(f.event);
  const alerts=f.alerts.filter(v=>v!==b.staffIssue);if(alerts.length)text(alerts.join(' · '));
  row(b.sales,fmt(f.revenue),b.profit,fmt(f.profit),b.trend[f.trend+1]);
  row(b.rent,fmt(f.rent),b.power,fmt(f.utilities),b.pay,fmt(f.pay),b.goods,fmt(f.goods),b.payment,fmt(f.payment));
  if(f.marketingCost||f.restockCost)row('Last month',b.ads,fmt(f.marketingCost??0),'Auto restock',fmt(f.restockCost??0));
  row(b.share,pct(f.stake),b.payout,fmt(f.payout),b.stock,pct(f.supply),b.rep,pct(f.rep),b.mood,pct(f.mood));
  const spend=(label:string,n:number,fn:()=>void)=>{add(label+' · '+fmt(n),()=>{f.cash-=n;fn();syncPlannerSchedule(s)}).disabled=f.cash<n};
  if(view===council.title){councilPanel(s,f,row,add);return true}
  if(f.stage>=g.listed)add(council.title,()=>view=council.title);
  if(view===op.accounts){accounts(s,f,row,add,()=>view='');return true}
  add(op.accounts,()=>view=op.accounts);
  if(operationsPanel(s,f,view,unit,row,add,spend))return true;
  for(const [key,min] of [[op.products,g.startup],[op.suppliers,g.small],[op.staff,g.startup],[op.equipment,g.established],[op.marketing,g.startup],[op.compliance,g.established]] as const)add(key,()=>view=key).disabled=f.stage<min;
  add(b.price+' · '+pct(c.price[f.price]),()=>f.price=(f.price+1)%c.price.length);
  add(b.pay+' · '+pct(c.wages[f.wages]),()=>f.wages=(f.wages+1)%c.wages.length);
  const marketing=specialist(f,'marketing'),stock=specialist(f,'stock');
  if(marketing)row(specialistNames.marketing,marketing.name,'Auto campaign '+fmt(unit*c.marketing)+'/month');
  else if(!f.ads)add(b.ads+' · '+fmt(unit*c.marketing),()=>f.ads=true);
  if(stock)row(specialistNames.stock,stock.name,'Auto refill to 100% before and after sales',f.supply<1?'Cost to fill '+fmt(restockCost(f,unit)):'Full stock');
  else if(f.supply<1)spend(b.restock,restockCost(f,unit),()=>f.supply=1);
  add(ex.title,()=>view=ex.title);
  if(f.stage>=g.small&&f.systems<c.levels)spend(b.systems+' · '+f.systems,unit*c.system,()=>f.systems++);
  if(!f.bank.balance)add(b.loan+' · '+fmt(unit),()=>error=financeFirm(s,f,unit)?'':b.denied);
  if(f.invest||f.partner)add((f.invest?b.invest:b.partner)+' · '+pct(c.units)+' · '+fmt(unit),()=>{f.stake+=c.units;f.cash+=unit;f.invest=f.partner=false}).disabled=f.stake+c.units>=1;
  add(b.inject+' · '+fmt(unit*c.units),()=>{s.cash-=unit*c.units;f.cash+=unit*c.units}).disabled=s.cash<unit*c.units;
  spend(b.draw,unit*c.units,()=>s.cash+=unit*c.units);
  add(b.sell+' · '+fmt(value(f)),()=>{
   if(f.stake&&!f.offer&&f.average<=0){error=b.veto;return}
   sell(s,f);view='';error='';
  }).disabled=f.cash<f.bank.balance&&value(f)<=0;
  const salary=fmt(wage(s)*c.worker*c.wages[f.wages])+'/month';
  text(marketing&&stock?op.staffing:op.staffing);
  const hr=specialist(f,'hr');
  if(hr)row('HR manager',hr.name,'Automatically resolves staff issues and replaces employees who quit.');
  else add('Hire HR manager · '+salary,()=>hireStaff(s,f,'hr'));
  row(b.team,f.staff.length,'Regular positions '+regularCount(f)+'/'+t.slots*f.size);
  add(b.hire+' · '+salary,()=>hireStaff(s,f)).disabled=regularCount(f)>=t.slots*f.size;
  for(const role of ['marketing','stock'] as const){
   if(!specialist(f,role))add('Hire '+specialistNames[role].toLowerCase()+' · '+salary,()=>hireStaff(s,f,role));
  }
  f.staff.forEach((w,i)=>{
   row(w.specialty?specialistNames[w.specialty]+' · '+w.name:w.name,w.trait,fmt(w.wage*c.wages[f.wages]*(w.manager?c.premium:1)),b.stats,pct(w.skill),pct(w.loyalty),pct(w.performance));
   
   if(f.stage>=g.small&&!w.specialty&&!w.manager&&w.skill>=c.manager)add(b.manager+' · '+pct(c.premium),()=>{for(const v of f.staff)v.manager=v===w;syncPlannerSchedule(s)});
   b.responses.forEach((v,j)=>{if(j===2&&f.issue!==i||j===3&&f.issue===i)add(v,()=>{respond(f,i,j);syncPlannerSchedule(s)})});
  });return true;
 };
}
