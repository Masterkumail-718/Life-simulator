import {op as x,profile} from './data/enterprise';
import {operations as c,growthRules as g,venture as v,clamp,life} from './config';
import {type Firm,hireStaff} from './business';
import {type Save} from './life';
import {b,businessTypes} from './data/businessTypes';
import {product} from './operations';
import {format,wage} from './money';
export function operationsPanel(s:Save,f:Firm,view:string,unit:number,row:(...v:(string|number)[])=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement,spend:(label:string,n:number,fn:()=>void)=>void){
 const p=profile(f.id),pct=(n:number)=>Math.round(n*life.points)+'%',fmt=(n:number)=>format(s,n),cycle=(n:number,list:readonly unknown[])=>(n+1)%list.length;
 switch(view){
 case x.products:
  for(const item of f.items){
   const price=unit*c.unit*v.price[item.price];
   row(p.items[item.id],x.price,fmt(price),x.cost,fmt(unit*c.unit*(1-businessTypes[f.id].margin)),x.quality,pct(item.quality),x.popular,pct(item.popularity),x.stock,pct(item.stock));
   add(x.price+' · '+p.items[item.id],()=>item.price=cycle(item.price,v.price));
   if(f.items.length>1)add(x.remove+' · '+p.items[item.id],()=>f.items.splice(f.items.indexOf(item),1));
  }
  p.items.forEach((name,i)=>{if(!f.items.some(t=>t.id===i))spend(x.add+' · '+name,unit*c.upgrade,()=>f.items.push(product(i)))});
  add(x.shifts+' · '+x.hours[f.shift],()=>f.shift=cycle(f.shift,x.hours));break;
 case x.suppliers:
  p.inputs.forEach((input,i)=>{row(input);c.supplier.forEach(([cost,reliable,q,days],j)=>{
   add([x.contract,j+1,x.cost,pct(cost),x.reliable,pct(reliable),x.quality,pct(q),x.delivery,days].join(' · '),()=>f.contracts[i]=j).disabled=f.contracts[i]===j;
  })});
  if(f.stage>=g.multi)add(x.bulk+' · '+(f.bulk?x.ok:x.off),()=>f.bulk=!f.bulk);
  row(x.loss,pct(f.waste));break;
 case x.equipment:
  row(p.tools.join(' · '),x.condition,pct(f.equipment),x.capacity,pct(1+c.capacity*(f.upgrades+f.renovations)));
  spend(x.repair,unit*c.repair,()=>f.equipment=1);
  spend(x.upgrade+' · '+f.upgrades,unit*c.upgrade,()=>f.upgrades++);
  if(!f.owned)spend(x.buy,unit*c.premises,()=>{f.owned=true;f.fixed+=unit*c.premises});
  spend(x.renovate,unit*c.renovate,()=>f.renovations++);break;
 case x.marketing:
  row(x.review,pct(f.review),x.lift,fmt(f.lift));
  add(x.segment+' · '+x.customer[f.segment],()=>f.segment=cycle(f.segment,x.customer));
  add(x.channel[f.channel],()=>f.channel=cycle(f.channel,x.channel));
  if(f.complaint){
   row(x.complaint);
   spend(x.refund,unit*c.refund,()=>{f.complaint=false;f.rep=clamp(f.rep+c.complaint)});
   add(x.listen,()=>{f.complaint=false;f.consistency=clamp(f.consistency+c.shrink)});
  }break;
 case x.compliance:
  row(p.rules.join(' · '),x.inspect,Math.max(0,f.permit),x.months);
  spend(x.license,unit*c.permit,()=>f.permit=life.monthsPerYear);
  add(x.insured+' · '+(f.insured?x.ok:x.off)+' · '+fmt(unit*c.insurance),()=>f.insured=!f.insured);break;
 case x.staff:
  add(p.roles[f.role],()=>f.role=cycle(f.role,p.roles));
  row(x.candidate,b.staff[f.candidate],x.pay,fmt(wage(s)*v.worker*v.wages[f.wages]));
  add(x.next,()=>f.candidate=cycle(f.candidate,b.staff));
  add(b.hire+' · '+b.staff[f.candidate],()=>{const w=hireStaff(s,f);if(w){w.name=b.staff[f.candidate];f.candidate=cycle(f.candidate,b.staff)}});
  for(const w of f.staff){
   row(w.name,p.roles[w.role??0],pct(w.skill),pct(w.loyalty));
   spend(x.train+' · '+w.name,wage(s)*c.training,()=>{w.skill=clamp(w.skill+v.training);w.loyalty=clamp(w.loyalty+v.training)});
  }break;
 default:return false;
 }
 return true;
}
