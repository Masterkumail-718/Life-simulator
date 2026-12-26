import {operations as c,growthRules as g,venture,clamp,life} from './config';
import {op as x,profile} from './data/enterprise';
import {type Save,roll} from './life';
import type {Firm} from './business';
import {news} from './expansion';
import {rounded} from './money';
export const product=(id:number)=>({id,price:venture.normal,quality:Number(c.base),popularity:Number(c.base),stock:1});
export function operationsState(){return {items:[product(0)],contracts:[venture.normal,venture.normal],bulk:false,equipment:1,upgrades:0,owned:false,renovations:0,shift:venture.normal,channel:0,segment:venture.normal,lift:0,permit:life.monthsPerYear,insured:false,expenses:0,complaint:false,review:venture.base,waste:0,role:0,candidate:0}}
export function operate(s:Save,f:Firm,unit:number){
 const cfg=profile(f.id),suppliers=f.contracts.map(i=>c.supplier[i]),n=suppliers.length;
 let quality=0,cost=0;f.waste=0;f.expenses=0;
 for(const [i,[price,reliability,q,days]] of suppliers.entries()){
  quality+=q/n;cost+=price/n;
  if(f.stage>=g.small&&roll(s)>reliability){
   f.supply=clamp(f.supply-days*c.stockLoss);f.expenses+=unit*c.stockLoss;
   news(s,f,cfg.inputs[i]+' · '+x.short);
  }
 }
 if(f.bulk&&f.stage>=g.multi)cost*=c.bulk;
 if(f.stage>=g.established){
  f.equipment=clamp(f.equipment-c.wear);
  if(roll(s)<(1-f.equipment)*c.damage){f.equipment*=c.delegation;news(s,f,x.break)}
 }
 if(f.insured)f.expenses+=unit*c.insurance;
 let shutdown=false;
 if(f.stage>=g.established&&--f.permit<=0&&roll(s)<c.shutdown){
  shutdown=true;f.expenses+=unit*c.shutdown;news(s,f,x.fine);
 }
 const perishable=f.id<2||f.id===13||f.id===2;
 f.waste=(perishable?c.spoil:0)+(roll(s)<c.shrink?c.stockLoss:0);
 if(f.waste>=c.stockLoss)news(s,f,x.waste);
 f.supply=clamp(f.supply-f.waste);f.expenses+=unit*f.waste*(f.insured?c.delegation:1);
 const season=1+c.season*Math.cos((s.world.calendarMonth+f.id)*Math.PI*2/life.monthsPerYear);
 const shift=c.shift[f.shift];
 f.expenses+=unit*Math.max(0,shift-1)*c.damage;
 let demand=0;
 for(const item of f.items){
  item.quality=clamp((quality+f.equipment+f.consistency)/3);
  const price=venture.price[item.price],taste=1-Math.abs(item.price-f.segment)*c.season;
  item.popularity=clamp((item.popularity+item.quality*taste*(1+(1-price)*venture.elasticity))/2);
  demand+=price*item.popularity;
 }
 f.review=clamp((f.mood+f.rep+quality+f.equipment)/4);
 if(!f.complaint&&roll(s)<(1-f.review)*c.complaint){f.complaint=true;news(s,f,x.complaint)}
 if(f.complaint)f.rep=clamp(f.rep-c.shrink);
 const capacity=unit*c.limit*(c.delegation+f.equipment*c.delegation+f.upgrades*c.capacity+f.renovations*c.capacity)*shift;
 return {capacity:shutdown?0:capacity,cost,demand:season*shift*demand/f.items.length*(1+(f.items.length-1)*c.season)};
}
