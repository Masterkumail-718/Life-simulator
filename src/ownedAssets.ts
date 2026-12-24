import {assets as cfg,finance as c,life,clamp} from './config';
import {type Save,record,roll,yearsAt} from './life';
import {a,events} from './data/assets';
import {costs} from './data/costs';
import {labels} from './data/money';
import {residence,approval,loan,rounded,mortgagePayment,format,rentals,totalRentals,type Money,type Rental} from './money';
import {skillGain} from './data/skills';
const h=c.house,v=c.car,r=c.events;
export const base=(s:Save)=>costs[residence(s).id].unit*s.money.price;
export const rent=(s:Save,tier=s.money.tier)=>rounded(base(s)*c.city[tier]*s.money.rentFactor);
export const price=(s:Save,tier:number)=>rounded(costs[residence(s).id].rent[tier]*h.multiple*s.money.houseIndex);
export function financeOK(s:Save){
 const m=s.money;
 if(m.loanMonth===s.ageMonths||m.missed>=c.refuse||roll(s)>=approval(s)){m.loanMonth=s.ageMonths;m.notice=a.refused;return false}
 return true;
}
function debit(s:Save,n:number){
 if(!Number.isFinite(n)||n<0||s.cash<n){s.money.notice=a.shortage;return false}
 s.cash=rounded(s.cash-n);return true;
}
function moved(s:Save){
 const m=s.money;
 m.room=m.housing==='owned'?h.room[3]:m.housing==='rented'?h.room[2]:m.housing==='dorm'?h.room[1]:h.room[0];
 m.notice=a.moved+' '+a.home[h.room.indexOf(m.room as typeof h.room[number])]+' · '+a.tier[m.tier];
 record(s,m.notice,['housing']);
}
export function move(s:Save,tier:number,family=false){
 const m=s.money;
 if(m.home)return;
 if(!family&&!financeOK(s))return;
 m.tier=tier;m.housing=family?'family':'rented';m.rentFactor=1;moved(s);
}
export function quote(s:Save,tier:number,extra=false){
 const value=price(s,tier),deposit=rounded(value*h.deposit),fees=rounded(value*h.fees),key=extra?'investment':'mortgage';
 return {value,deposit,fees,key,monthly:mortgagePayment(value-deposit,c.rates[key],c.terms[key])} as const;
}
export function purchase(s:Save,tier:number,extra=false,cash=false){
 const m=s.money,q=quote(s,tier,extra);
 if(extra?!m.home:m.home)return;
 const upfront=rounded((cash?q.value:q.deposit)+q.fees);
 if(s.cash<upfront){m.notice=a.shortage;return}
 if((!cash&&!financeOK(s))||!debit(s,upfront))return;
 const debt=loan(q.key,cash?0:rounded(q.value-q.deposit));
 if(extra){
  rentals(m).push({value:q.value,tier,debt});totalRentals(m);
  record(s,a.investment+' · '+a.tier[tier]+' · '+format(s,q.value),['property']);
 }else{m.loans.mortgage=debt;m.home=q.value;m.housing='owned';m.tier=tier;moved(s)}
}
export const proceeds=(p:Rental)=>rounded(p.value*(1-h.sale)-p.debt.balance);
export const rentalIncome=(s:Save,tier:number)=>rounded(base(s)*c.city[tier]);
export function sell(s:Save,extra=false,index=0){
 const m=s.money,p=extra?rentals(m)[index]:{value:m.home,tier:m.tier,debt:m.loans.mortgage};
 if(!p?.value)return;
 const gain=proceeds(p);
 s.cash=rounded(s.cash+gain);
 if(extra){m.rentals.splice(index,1);totalRentals(m)}
 else{m.loans.mortgage=loan('mortgage');m.home=0;m.housing='family';moved(s)}
 record(s,a.sold+' · '+format(s,gain),['property']);
}
export const carPrice=(s:Save,i:number)=>rounded(base(s)*v.prices[i]);
export const running=(s:Save,i:number)=>rounded(base(s)*v.running[i]);
export function car(s:Save,i:number,credit=false){
 const m=s.money;
 if(!i){
  s.cash=rounded(s.cash+m.vehicleValue*cfg.saleReturn);m.vehicle=0;m.vehicleValue=0;
  record(s,a.sellCar,['vehicle']);return;
 }
 if(m.vehicle||!v.prices[i])return;
 const total=carPrice(s,i),down=credit?rounded(total*cfg.carDeposit):total;
 if(s.cash<down){m.notice=a.shortage;return}
 if(credit){
  if(m.loans.bank.balance||!financeOK(s))return;
  const d=m.loans.bank=loan('bank',rounded(total-down));d.term=cfg.carLoan;d.minimum=mortgagePayment(d.balance,d.rate,d.term);
 }
 if(debit(s,down)){m.vehicle=i;m.vehicleValue=total;record(s,a.cars[i]+' · '+format(s,total),['vehicle'])}
}
export function spend(s:Save,label:string,amount:number){
 const m=s.money;
 if(!debit(s,amount))return;
 m.lines.other=rounded(m.lines.other+amount);
 if(label===a.hobby)s.skills.creative=skillGain(s.skills.creative,c.style.skill);
 else if(label===a.charity){m.karma++;s.stats.reputation=clamp(s.stats.reputation+r.impact);s.stats.happiness=clamp(s.stats.happiness+c.style.fade)}
 else if(label===a.luxury){const before=s.stats.happiness;s.stats.happiness=clamp(before+c.style.spike);m.spike+=s.stats.happiness-before}
 else {s.stats.happiness=clamp(s.stats.happiness+c.style.spike);if(roll(s)<c.style.travelChance)m.notice=a.trip}
 record(s,label+' · '+format(s,amount),['spending']);
}
export const allowed=(s:Save)=>costs[residence(s).id].gamblingAllowed&&yearsAt(s.ageMonths)>=cfg.eventAge&&!s.work.prison;
export function risk(s:Save){
 const m=s.money;
 if(!allowed(s)||m.recovery||m.riskMonth===s.ageMonths)return;
 m.riskMonth=s.ageMonths;m.habit++;
 const stake=rounded(base(s)*r.stake);
 if(roll(s)<r.loss){
  const paid=Math.max(0,Math.min(stake,s.cash));s.cash=rounded(s.cash-paid);m.lines.other+=paid;
  if(paid<stake)m.loans.card=loan('card',rounded(m.loans.card.balance+stake-paid));
  m.notice=paid<stake?a.used:a.lost;
 }else{s.cash+=stake;m.lines.gifts+=stake;m.notice=a.won}
 record(s,m.notice,['habit']);
 if(m.habit>=r.habit){
  s.stats.stress=clamp(s.stats.stress+r.stress);
  for(const p of s.people)p.closeness=clamp(p.closeness-r.strain);
  m.support=true;
 }
}
export function recover(s:Save,help:boolean){
 const m=s.money;m.support=false;m.recovery=help?cfg.recovery:1;
 if(help)m.habit=0;
 record(s,help?a.healing:a.pause,['recovery']);
}
export function decision(s:Save,first:boolean){
 const m=s.money,e=events[m.story];if(!e)return;
 const value=rounded(base(s)*r.impact),l=m.lines;
 const credit=(n:number)=>{s.cash=rounded(s.cash+n);l.gifts=rounded(l.gifts+n)};
 const charge=(n:number)=>{s.cash=rounded(s.cash-n);l.other=rounded(l.other+n)};
 switch(e.key){
  case 'bonus':case 'gift':case 'find':case 'windfall':credit(rounded(base(s)*r.bonus));if(!first)transferGift(s,value);break;
  case 'scam':case 'audit':s.stats.stress=clamp(s.stats.stress+(first?-1:1)*r.stress);break;
  case 'friend':case 'family':if(first){charge(value);m.karma++;if(e.key==='friend')m.lent+=value}else s.stats.stress=clamp(s.stats.stress+r.stress);break;
  case 'recession':m.savings=rounded(m.savings*(1-r.cut));break;
  case 'cut':charge(rounded(l.salary*r.cut));break;
  case 'medical':{const n=rounded(costs[residence(s).id].health*m.price*r.health*(first?1:cfg.discount));s.cash=rounded(s.cash-n);l.health+=n;break}
  case 'price':m.price*=1+r.spike;break;
  case 'housing':if(e.older)m.rentFactor+=r.spike;else charge(first?value:rounded(value*cfg.discount));break;
  default:charge(first?value:rounded(value*cfg.discount));
 }
 if(!first)s.stats.energy=clamp(s.stats.energy-r.stress);
 record(s,[e.text,options(e.key)[first?0:1],format(s,s.cash)].join(' · '),[e.key]);
 m.seen.push(m.story);m.story=-1;
}
function transferGift(s:Save,n:number){s.cash-=n;s.money.savings+=n;s.money.lines.savings+=n}
export function options(key:string){
 if(['bonus','gift','find','windfall'].includes(key))return [a.bonus,labels.save];
 if(['audit','scam'].includes(key))return [a.report,a.ignore];
 if(['friend','family'].includes(key))return [a.share,a.decline];
 return [a.pay,a.advice];
}
export function assetMonth(s:Save,l:Money['lines']){
 const m=s.money,unit=base(s),aStats=s.stats;
 const factor=1+(m.inflation+h.growth)/life.monthsPerYear-(roll(s)<h.dip?h.drop:0);
 m.houseIndex=Math.max(cfg.minPrice,m.houseIndex*factor);
 m.home=rounded(m.home*factor);
 if(m.housing==='rented'&&s.university.mode!=='study')l.rent=rent(s);
 for(const p of rentals(m)){
  p.value=rounded(p.value*factor);
  const income=rentalIncome(s,p.tier),repair=rounded(unit*c.city[p.tier]*h.repairShare);
  if(roll(s)<h.vacancy)m.notice=a.empty+' · '+a.tier[p.tier]+' · '+format(s,income);
  else l.rental=rounded(l.rental+income);
  if(roll(s)<h.repair){m.notice=a.repair+' · '+a.tier[p.tier]+' · '+format(s,repair);l.other+=repair}
 }
 totalRentals(m);
 if(m.vehicle){
  m.vehicleValue=rounded(m.vehicleValue*(1-v.loss[m.vehicle]));
  const useful=cfg.commute.some(id=>id===residence(s).id)||cfg.drivers.some(id=>id===s.work.job?.key);
  l.transport=running(s,m.vehicle);
  if(useful)aStats.energy=clamp(aStats.energy+v.use);
  const chance=roll(s);
  if(chance<v.breakdown+v.accident){m.notice=(chance<v.accident?a.accident:a.breakdown)+' · '+format(s,unit*v.cost);l.other+=rounded(unit*v.cost);if(chance<v.accident)aStats.health=clamp(aStats.health-r.stress)}
 }
 const fade=Math.min(m.spike,c.style.fade);m.spike-=fade;
 const effect=(m.style-cfg.neutral)*c.style.effect;
 aStats.happiness=clamp(aStats.happiness+c.style.mood[m.style]-fade);
 aStats.stress=clamp(aStats.stress-effect);aStats.looks=clamp(aStats.looks+effect);aStats.reputation=clamp(aStats.reputation+effect);
 if(m.lent&&s.ageMonths%cfg.annual===0){l.gifts+=m.lent;m.lent=0}
 if(m.recovery&&!--m.recovery){m.notice=a.recovered;m.habit=0}
 if(m.notice)record(s,m.notice,['assets']);
 if(s.ageMonths%r.interval||m.story>=0||yearsAt(s.ageMonths)<cfg.eventAge||m.notice)return;
 const pool=events.map((v,i)=>({v,i})).filter(({v,i})=>!m.seen.includes(i)&&(!v.older||yearsAt(s.ageMonths)>=cfg.older)
  &&(!['cut','bonus'].includes(v.key)||l.salary>0)&&(v.key!=='housing'||m.housing==='rented')
  &&(v.key!=='recession'||s.world.economies[residence(s).id]?.phase==='recession'));
 if(pool.length)m.story=pool[Math.floor(roll(s)*pool.length)].i;
}
