import {investments} from './marketPanel';
import {element,button} from './screens';
import {type Save} from './life';
import {finance as c,assets,life} from './config';
import {a,events} from './data/assets';
import {labels} from './data/money';
import {format,rentals} from './money';
import {proceeds} from './ownedAssets';
import {move,purchase,quote,sell,rent,car,carPrice,running,risk,allowed,spend,base,decision,recover,options} from './ownedAssets';
export function moneyChoice(s:Save,panel:HTMLDialogElement,exit:()=>void){
 const m=s.money;
 if(!m.support&&m.story<0)return false;
 const situation=events[m.story];
 panel.append(element('p','',m.support?a.harm:situation.text));
 const opts=m.support?[a.seek,a.pause]:options(situation.key);
 opts.forEach((label,i)=>panel.append(button(label,()=>{if(m.support)recover(s,i===0);else decision(s,i===0);exit()})));
 return true;
}
export function assetsPanel(s:Save,panel:HTMLDialogElement,refresh:(name:string)=>void){
 const m=s.money,fmt=(v:number)=>format(s,v);
 function section(name:string){
  const box=element('details','teen-section');box.dataset.asset=name;box.append(element('summary','',name));panel.append(box);
  const line=(str:string)=>box.append(element('p','',str));
  const add=(str:string,fn:()=>void,selected=false)=>{
   const b=button(str,()=>{fn();refresh(name)},selected?'button primary':'quiet-button');box.append(b);return b;
  };
  return {line,add};
 }
 const house=section(a.housing);
 house.line(a.home[m.housing==='owned'?3:m.housing==='rented'?2:m.housing==='dorm'?1:0]+' · '+a.tier[m.tier]);
 if(m.home)house.add(a.sell+' · '+fmt(m.home),()=>sell(s));
 else if(m.housing==='rented')house.add(a.family,()=>move(s,0,true));
 rentals(m).forEach((p,i)=>house.add(a.sellRental+' '+(i+1)+' · '+a.tier[p.tier]+' · Net '+fmt(proceeds(p)),()=>sell(s,true,i)));
 if(s.university.mode!=='study')a.tier.forEach((name,i)=>{
  const extra=!!m.home,q=quote(s,i,extra);
  house.line(name+' · '+fmt(q.value));
  if(!extra)house.add(a.rent+' · '+name+' · '+fmt(rent(s,i)),()=>move(s,i));
  house.line([a.deposit,fmt(q.deposit),a.costs,fmt(q.fees)].join(' · '));
  house.line([a.monthly,fmt(q.monthly),c.terms[q.key],a.term,c.rates[q.key]*life.points+'%'].join(' · '));
  house.add((extra?a.investment:a.buy)+' · '+name,()=>purchase(s,i,extra));
  if(extra)house.add('Pay in full · '+name+' · '+fmt(q.value+q.fees),()=>purchase(s,i,true,true));
 });
 const cars=section(a.vehicles);
 cars.line(a.cars[m.vehicle]+' · '+fmt(m.vehicleValue));
 if(m.vehicle)cars.add(a.sellCar,()=>car(s,0));
 else a.cars.forEach((name,i)=>{
  if(!i)return;
  cars.line(name+' · '+a.upkeep+' '+fmt(running(s,i)));
  cars.add(a.cash+' · '+name+' · '+fmt(carPrice(s,i)),()=>car(s,i));
  if(!m.loans.bank.balance)cars.add(a.carLoan+' · '+name+' · '+a.deposit+' '+fmt(carPrice(s,i)*assets.carDeposit),()=>car(s,i,true));
 });
 const style=section(a.lifestyle);
 style.line(a.karma+' · '+m.karma);
 a.levels.forEach((name,i)=>style.add(name+' · '+fmt(base(s)*c.style.price[i]),()=>m.style=i,m.style===i));
 const buy=(name:string,share:number)=>{
  const amount=Math.round(base(s)*share);
  style.add(name+' · '+fmt(amount),()=>spend(s,name,amount));
 };
 buy(a.hobby,c.style.hobby);buy(a.luxury,c.style.luxury);buy(a.charity,c.style.charity);
 style.line(a.trips);a.destinations.forEach((name,i)=>buy(name,c.style.trips[i]));
 if(allowed(s)){
  const story=section(a.risk);story.line(a.warning);
  if(m.habit)story.add(a.seek,()=>recover(s,true));
  story.add(a.gamble,()=>risk(s)).disabled=!!m.recovery||m.riskMonth===s.ageMonths;
 }
 investments(s,panel,refresh);
}
