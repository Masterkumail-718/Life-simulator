import {jobCopy} from '../data/professions';
import {taskGrid} from './profession';
import {rankTitle} from '../profession';
import type {Save} from '../life';
import {format,netWorth,debts,summary,pay} from '../money';
import {portfolio} from '../market';
import {labels} from '../data/money';
import {a} from '../data/assets';
import {labels as x,byKey,famous,titles} from '../data/careers';
import {act,type Action} from '../work';
import {tile} from './icons';
import {jobMoney} from './salary';
import type {Actions} from './rows';
export function figure(s:Save,key:string){
 const m=s.money,fmt=(n:number)=>format(s,n);
 return ({home:a.tier[m.tier]+' · '+fmt(m.lines.rent||m.home),vehicles:a.cars[m.vehicle]+' · '+fmt(m.vehicleValue),properties:fmt(m.investment),lifestyle:a.levels[m.style],investments:fmt(portfolio(s)),taxes_pension:labels.lines.tax+' '+fmt(m.lines.tax)+' · '+labels.lines.pension+' '+fmt(m.lines.pension),
 debts:fmt(debt(s)),budget:labels.change+' '+fmt(summary(m.lines).delta)} as Record<string,string>)[key]
}
function debt(s:Save){return debts(s).reduce((n,d)=>n+d.balance,s.relations.friendDebt+s.money.arrears)}
export function dashboard(s:Save,tab:string,card:HTMLElement,actions:Actions){
 const j=s.work.job,fmt=(n:number)=>format(s,n);
 const grid=document.createElement('div');grid.className='shortcuts';
 const action=(label:string,key:string,fn:()=>void)=>{
  const b=document.createElement('button');b.append(tile(key),label);b.onclick=fn;grid.append(b);return b
 };
 const line=(str:string,big=false)=>{
  const el=document.createElement(big?'strong':'p');el.textContent=str;card.append(el)
 };
 if(tab==='career'&&j){
  const r=byKey[j.key];card.lastElementChild?.remove();
  line(rankTitle(j)??(r.name+' · '+titles[r.ranks[j.rank]]),true);
  line([j.city,jobMoney(s,pay(s,r,j.rank,j.raise))+' / month',r.hours+' hours a week'].join(' · '));
  line(x.performance+' '+Math.round(j.performance*100)+'% '+x.trends[j.trend+1]);
  const bar=document.createElement('progress');bar.max=1;bar.value=j.performance;bar.ariaLabel=x.performance;card.append(bar);
  if(famous.includes(j.key))line('Fame '+Math.round(s.work.fame)+' · '+s.extra.followers+' followers');
  if(r.illegal)line(jobCopy.heat+' '+Math.round(s.work.heat*100)+'%');
  const icons={hard:'job',slack:'energy',project:'practice',network:'tab_people',raise:'tab_money',apply:'job_search',quit:'retirement'};
  const specialist=taskGrid(s,action,()=>(actions.updateExtra as unknown as (v:Save)=>void)(s));
  for(const key of Object.keys(x.actions) as Action[])if(!specialist||!['hard','project','slack'].includes(key))action(x.actions[key],icons[key],()=>{
   act(s,key);(actions.updateExtra as unknown as (v:Save)=>void)(s);if(key==='apply')actions['row:job_search']()
  }).disabled=s.work.acted===s.ageMonths;
 }else if(tab==='money'&&s.ageMonths>=216){
  const m=s.money,t=summary(m.lines);card.lastElementChild?.remove();
  line('Cash '+fmt(s.cash),true);line('Savings '+fmt(m.savings)+' · Debts '+fmt(debt(s)));line('Net worth '+fmt(netWorth(s)));
  line('This month · In '+fmt(t.income)+' · Out '+fmt(t.out));
  const bar=document.createElement('progress');bar.max=Math.max(1,t.income+t.out);bar.value=t.income;bar.ariaLabel='Income share';card.append(bar);
  if(t.out)line('Biggest expense · '+labels.lines[t.biggest]+' '+fmt(m.lines[t.biggest]));
  for(const [label,icon] of [['Save','savings'],['Withdraw','tab_money'],['Borrow','debts'],['Repay','budget']])action(label,icon,actions['quick:'+label]);
 }
 if(grid.childElementCount)card.after(grid);
}
