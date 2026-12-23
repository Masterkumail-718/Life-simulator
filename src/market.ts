import {impact} from './worldLife';
import {exchange as c,life,task05,clamp} from './config';
import {companies,funds,events,m,sectors} from './data/market';
import {type Save,record,roll,yearsAt} from './life';
import {residence,rounded} from './money';
type Item={month:number,ticker:string,headline:string,cause:string,rumour:boolean};
function quote(price:number){
 return {price,history:[price],count:0,basis:0,doubled:false,why:m.start};
}
export function freshMarket(){
 return {quotes:[...companies.map((_,i)=>quote(c.price+i*c.increment)),...funds.map(()=>quote(c.fund))],
  states:companies.map(v=>({...v})),news:[] as Item[],recent:[] as number[],phase:'',trends:sectors.map(()=>0),
  trades:0,realised:0,dividends:0,selected:-1,lot:0,panic:-1,frequent:-1,lastRisk:-1};
}
type Quote=ReturnType<typeof quote>;
export const securities=[...companies,...funds];
export const local=(s:Save,v:number)=>v*residence(s).currency.perUSD;
export const portfolio=(s:Save)=>local(s,s.market.quotes.reduce((sum,q)=>sum+q.price*q.count,0));
export const gainsTax=(s:Save)=>c.tax[residence(s).taxProfile]??c.defaultTax;
function strain(s:Save,key:'panic'|'frequent'){
 const t=s.market;
 if(t.lastRisk===s.ageMonths)return;
 t.lastRisk=s.ageMonths;
 const choices=m[key].map((_,i)=>i).filter(i=>i!==t[key]);
 t[key]=choices[Math.floor(roll(s)*choices.length)];
 record(s,m[key][t[key]],['trading']);
 s.money.habit++;s.wellness.gambling.active=true;
 s.stats.stress=clamp(s.stats.stress+c.stress);s.sleepDebt=Math.min(task05.planner.sleepDebtCap,s.sleepDebt+c.sleep);
 const p=s.relations.partner;if(p)p.bond=clamp(p.bond-c.strain);
}
export function trade(s:Save,i:number,buy:boolean){
 const t=s.market,q=t.quotes[i],n=c.lots[t.lot];
 if(!q||!n||s.work.prison||yearsAt(s.ageMonths)<c.age)return;
 const cost=q.price*n*(1+(buy?c.fee:-c.fee));
 if(buy){
  const amount=rounded(local(s,cost));if(amount>s.cash||amount<=0)return;
  q.basis+=cost;q.count+=n;s.cash=rounded(s.cash-amount);
 }else{
  if(q.count<n)return;
  const basis=q.basis*n/q.count,gain=cost-basis,tax=Math.max(0,gain)*gainsTax(s);
  s.cash=rounded(s.cash+local(s,cost-tax));t.realised+=gain-tax;
  q.basis-=basis;q.count-=n;if(!q.count){q.basis=0;q.doubled=false}
  if(gain<-basis*c.loss)strain(s,'panic');
 }
 if(++t.trades>=c.trades)strain(s,'frequent');
}
function move(s:Save,q:Quote,i:number,delta:number){
 q.price=Math.min(c.ceiling,Math.max(c.min,q.price*(1+delta)));
 q.history.push(q.price);if(q.history.length>c.history)q.history.shift();
 if(q.count&&!q.doubled&&q.price*q.count>=q.basis*c.double){
  q.doubled=true;record(s,securities[i].ticker+' · '+m.double,['investment']);
 }
}
export function marketMonth(s:Save){
 if(yearsAt(s.ageMonths)<c.age)return;
 const t=s.market,phase=s.world.economies[residence(s).id]?.phase??'normal';
 const shift=phase!==t.phase,cycle=impact(s,"moves")+c.cycle[phase]+(shift?c.shock[phase]:0);
 const post=(ticker:string,headline:string,cause:string,rumour=false)=>{
  t.news.unshift({ticker,headline,cause,month:s.ageMonths,rumour});t.news.length=Math.min(c.feed,t.news.length);
 };
 if(shift)post(m.market,m.phases[phase],m.sector);
 t.phase=phase;t.trades=0;t.dividends=0;
 const noise=()=>roll(s)-c.random;
 t.trends=t.trends.map(v=>v*c.decay+noise()*c.sectorMove);
 let all=0,tech=0,count=0;
 t.states.forEach((v,i)=>{
  const q=t.quotes[i];
  let shock=0;
  q.why=shift?m.phases[phase]:sectors[v.sector]+' · '+m.sector;
  if(roll(s)<c.event){
   const choices=events.map((_,j)=>j).filter(j=>!t.recent.includes(j));
   const j=choices[Math.floor(roll(s)*choices.length)],e=events[j];
   t.recent=[j,...t.recent].slice(0,c.window);shock=e.impact;
   v.trend+=shock*c.step;
   if(j===5)v.dividend*=c.cut;
   if(j===3)v.leadership=roll(s);
   if(j===2)v.pipeline*=c.cut;
   if(j===1)v.scandal=clamp(v.scandal+c.step);
   post(v.ticker,e.headline,e.cause);q.why=e.headline+' · '+e.cause;
   if(roll(s)<c.rumour){
    const k=choices.filter(k=>events[k].impact*shock<0);
    if(k.length){
     const tip=k[Math.floor(roll(s)*k.length)],subject=companies[Math.floor(roll(s)*companies.length)];
     t.recent=[tip,...t.recent].slice(0,c.window);
     post(subject.ticker,m.friend,events[tip].headline,true);
    }
   }
  }
  v.pipeline=clamp(v.pipeline+c.drift);v.trend*=c.decay;
  const delta=cycle+t.trends[v.sector]+v.trend+c.margin*(v.pipeline+v.leadership-v.scandal-c.random)+shock+noise()*v.volatility;
  move(s,q,i,delta);all+=delta;if(!v.sector){tech+=delta;count++}
  t.dividends+=q.count*q.price*v.dividend/life.monthsPerYear;
 });
 funds.forEach((v,j)=>{
  const i=t.states.length+j;
  move(s,t.quotes[i],i,v.safe||(j?tech/count:all/t.states.length));
 });
 s.cash=rounded(s.cash+local(s,t.dividends));
}
