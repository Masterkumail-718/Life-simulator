import {financeFirmRules as c,life,growthRules as g,venture} from './config';
import {branch} from './data/expansion';
import {ac as x} from './data/accounts';
import {type Firm,value} from './business';
import {news} from './expansion';
import {type Save,roll,syncPlannerSchedule} from './life';
import {residence,rounded,format} from './money';
import {countryById} from './data/countries';
const period=()=>({sales:0,costs:0,profit:0,flow:0,corporate:0,payroll:0,salesTax:0,royalty:0});
export const books=()=>({ledger:[] as ReturnType<typeof period>[],closing:null as number|null,fixed:0,crisis:0});
export function assess(s:Save,f:Firm,income:number,unit:number){
 const home=residence(s),countries=[home,...f.territories.map(id=>countryById(id)??home)];
 const rate=countries.reduce((n,v)=>n+(v.taxBrackets.at(-1)?.rate||c.corporate),0)/countries.length;
 const royalty=rounded(f.franchises*c.royalty*unit/f.size);
 const payroll=rounded(f.pay*c.payroll),salesTax=rounded(f.revenue*c.sales);
 if(f.cash+income<0||f.crisis&&roll(s)<c.crisis){
  news(s,f,x.crises[f.crisis]);f.crisis=(f.crisis+1)%x.crises.length;
  f.pressure+=c.shock;income-=unit*c.crisis*(f.insured?c.insured:1);
 }else f.crisis=0;
 if(s.extra.left)income-=unit*c.shock*(1+f.id%venture.split);
 const corporate=rounded(Math.max(0,income+royalty-payroll-salesTax)*(rate*c.resale+c.stage*f.stage));
 const net=income+royalty-payroll-salesTax-corporate;
 f.ledger.unshift({sales:f.revenue,costs:rounded(f.revenue-income),payroll,salesTax,royalty,corporate,profit:0,flow:0});
 f.ledger.length=Math.min(f.ledger.length,life.monthsPerYear);
 return net;
}
export function closeBooks(f:Firm){
 const row=f.ledger[0];row.profit=f.profit;row.flow=rounded(f.cash-(f.closing??(f.cash-f.profit)));f.closing=f.cash;
}
export function accounts(s:Save,f:Firm,row:(...v:(string|number)[])=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement,exit:()=>void){
 const fmt=(v:number)=>format(s,v);
 function report(label:string,list:Firm[],months:number){
 const total=period();
 for(const firm of list)for(const item of firm.ledger.slice(0,months))for(const key of Object.keys(total) as (keyof typeof total)[])total[key]+=item[key];
 row(label,x.sales,fmt(total.sales),x.out,fmt(total.costs),x.royalty,fmt(total.royalty));
 row(x.tax,fmt(total.corporate),fmt(total.payroll),fmt(total.salesTax));
 row(x.profit,fmt(total.profit),x.flow,fmt(total.flow));
 const assets=list.reduce((n,v)=>n+v.cash+v.fixed,0),debt=list.reduce((n,v)=>n+v.bank.balance,0);
 row(x.assets,fmt(assets),x.debt,fmt(debt),x.equity,fmt(assets-debt));
 }
 if(f.listed)report(branch.quarter,[f],life.monthsPerYear/venture.split);
 report(x.month,[f],1);report(x.year,[f],life.monthsPerYear);
 if(f.stage>=g.multi){report(x.group+' · '+x.month,s.firms,1);report(x.group+' · '+x.year,s.firms,life.monthsPerYear)}
 row(x.loan,f.bank.term,x.units,x.interest,Math.round(f.bank.rate*life.points)+'%',x.share,Math.round(f.stake*life.points)+'%',x.worth,fmt(value(f)));
 const gross=value(f)/Math.max(c.buyback,1-f.stake);
 const issue=(label:string,n:number,fn:()=>void)=>add(label+' · '+fmt(gross*n),()=>{f.stake+=n;f.cash+=rounded(gross*n);fn()}).disabled=f.stake+n>=1;
 if(!f.listed&&f.stage>=g.international)issue(x.ipo,c.publicShare,()=>f.listed=true);
 if(f.listed)issue(x.sell,c.buyback,()=>{});
 if(f.stage>=g.established&&!f.partner)issue(x.joint,venture.units,()=>{f.capacityBonus+=c.brand});
 if(f.listed&&!f.stake)add(x.private,()=>{f.listed=false;f.stage=g.international});
 if(f.stake){
 const share=Math.min(c.buyback,f.stake),cost=rounded(gross*share);
 add(x.buy+' · '+fmt(cost),()=>{f.stake=rounded(f.stake-share);f.cash-=cost}).disabled=f.cash<cost;
 if(f.listed)add(x.private+' · '+fmt(gross*f.stake),()=>{f.cash-=gross*f.stake;f.stake=0;f.listed=false;f.stage=g.international}).disabled=f.cash<gross*f.stake;
 }
 const payout=rounded(Math.max(0,f.cash)*c.dividend);
 add(x.dividend+' · '+fmt(payout*(1-f.stake)),()=>{s.cash+=rounded(payout*(1-f.stake));f.cash-=payout}).disabled=!payout;
 if(f.stake>c.ownerLimit)row(x.veto);
 const residual=rounded((f.cash+f.fixed*c.resale-f.bank.balance)*(1-f.stake));
 add(x.close+' · '+fmt(residual),()=>{s.cash+=residual;s.firms.splice(s.firms.indexOf(f),1);syncPlannerSchedule(s);exit()}).disabled=residual<0||f.stake>c.ownerLimit;
}
