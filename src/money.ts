import {impact} from './worldLife';
import {finale} from './config';
import {portfolio} from './market';
import {businessWorth,convertFirms} from './business';
import {healthRules,legacy as inheritance,finance as c,life} from './config';
import {type Save,record,roll,yearsAt} from './life';
import {byKey,type Career} from './data/careers';
import {countryById} from './data/countries';
import {costs} from './data/costs';
import {labels as x} from './data/money';
import {careCost} from './later';
import {later} from './config';
import {dependents} from './children';
import {professions} from './data/professions';
import {assetMonth} from './ownedAssets';
import {a} from './data/assets';
import {budget,travelCost} from './university';
export type DebtType=keyof typeof c.rates;
export type Debt={type:DebtType,balance:number,rate:number,minimum:number,term:number};
export type Rental={tier:number,value:number,debt:Debt};
type Lines=Record<keyof typeof x.lines,number>;
const empty=()=>Object.fromEntries(Object.keys(x.lines).map(k=>[k,0])) as Lines;
export const rounded=(v:number)=>Math.round(v*c.round)/c.round;
export function mortgagePayment(amount:number,rate:number,months:number){
 const monthly=rate/life.monthsPerYear;
 return rounded(monthly?amount*monthly/(1-(1+monthly)**-months):amount/months);
}
export function loan(type:DebtType,balance=0):Debt{
 const rate=c.rates[type],term=c.terms[type];
 return {type,balance,rate,term,minimum:mortgagePayment(balance,rate,term)};
}
export function freshMoney(){
 return {lines:empty(),arrears:0,savings:0,creditScore:0,missed:0,clean:0,notice:'',residence:'',currency:'',rate:1,
  price:1,inflation:0,carried:0,started:false,transfers:0,loanMonth:-1,
  rentals:[] as Rental[],
  loans:{student:loan('student'),bank:loan('bank'),card:loan('card'),mortgage:loan('mortgage'),investment:loan('investment')},
  houseIndex:1,rentFactor:1,room:-1,investTier:0,karma:0,spike:0,story:-1,seen:[] as number[],habit:0,support:false,riskMonth:-1,recovery:0,lent:0,
  housing:'family' as 'family'|'dorm'|'rented'|'owned',tier:0,home:0,investment:0,vehicle:0,vehicleValue:0,style:1};
}
export type Money=ReturnType<typeof freshMoney>;
export const residence=(s:Save)=>countryById(s.money.residence)||s.country;
export function format(s:Save,v:number){
 return new Intl.NumberFormat('en',{style:'currency',currency:residence(s).currency.code}).format(v);
}
export const wage=(s:Save)=>{const a=residence(s);return a.medianIncomeUSD*a.currency.perUSD/life.monthsPerYear*(1+(s.money.price-1)*c.wageShare)};
export const pay=(s:Save,role:Career,rank=0,raise=0)=>{
 const v=professions[role.key],j=s.work.job;
 return Math.round(wage(s)*(v?role.basePay*v.rules.multipliers[rank]*v.rules.paths[j?.key===role.key?j.branch:0]:role.curve[rank])*(1+raise));
};
export function tax(s:Save,gross:number){
 const country=residence(s),unit=country.currency.perUSD/life.monthsPerYear;
 let floor=0,total=0;
 for(const bracket of country.taxBrackets){
  const high=bracket.upTo===null?gross:Math.min(gross,bracket.upTo*unit);
  total+=Math.max(0,high-floor)*bracket.rate;floor=high;
  if(high>=gross)break;
 }
 return Math.round(total);
}
export function rentals(m:Money){
 // Older saves held one property and its loan directly on the money record.
 m.rentals??=[];
 if(!m.rentals.length&&m.investment>0){
  m.rentals.push({tier:m.investTier,value:m.investment,debt:m.loans.investment});
  m.loans.investment=loan('investment');
 }
 return m.rentals;
}
export function totalRentals(m:Money){
 m.investment=rounded(m.rentals.reduce((sum,p)=>sum+p.value,0));
}
export function debts(s:Save){
 const rentalLoans=rentals(s.money).map(p=>p.debt);
 return [...Object.values(s.money.loans),...rentalLoans].filter(v=>v.balance>0);
}
export const netWorth=(s:Save)=>rounded(portfolio(s)+businessWorth(s)+s.cash-(s.money.arrears??0)-s.relations.friendDebt+s.money.savings+s.money.home+s.money.investment+s.money.vehicleValue-
 debts(s).filter(v=>v.type!=='student').reduce((n,v)=>n+v.balance,0)-s.debtTotal);
export function convert(s:Save,id:string){
 const country=countryById(id);if(!country)return;
 const m=s.money,from=m.currency||s.country.currency.code,to=country.currency.code;
 const rate=country.currency.perUSD/(m.currency?m.rate:s.country.currency.perUSD);
 m.residence=id;m.rate=country.currency.perUSD;m.currency=to;
 if(from===to)return;
 const fx=(n:number)=>rounded(n*rate);
 convertFirms(s,fx);m.arrears=fx(m.arrears??0);
 if(s.relations.partner)s.relations.partner.income=fx(s.relations.partner.income);
 s.later.pension=fx(s.later.pension);s.relations.friendDebt=fx(s.relations.friendDebt);
 s.cash=fx(s.cash);s.debtTotal=fx(s.debtTotal);s.teen.money=fx(s.teen.money);
 s.university.balance=fx(s.university.balance);s.university.gapPaid=fx(s.university.gapPaid);
 for(const k of ['savings','home','vehicleValue','transfers','lent'] as const)m[k]=fx(m[k]);
 for(const p of rentals(m))p.value=fx(p.value);
 totalRentals(m);
 for(const d of debts(s)){d.balance=fx(d.balance);d.minimum=fx(d.minimum)}
 for(const k of Object.keys(m.lines) as (keyof Lines)[])m.lines[k]=fx(m.lines[k]);
 const statement=s.work.statement;
 for(const k of Object.keys(statement) as (keyof typeof statement)[])statement[k]=fx(statement[k]);
 s.work.gig=fx(s.work.gig);s.work.media=fx(s.work.media);
 record(s,x.converted+' · '+from+' → '+to,['currency']);
}
export function moveAbroad(s:Save){convert(s,s.country.id===c.host?c.alternative:c.host)}
export function prices(s:Save){
 const m=s.money,e=s.world.economies[residence(s).id];
 if(!e)return;
 const target=Math.max(0,e.inflation+c.phase[e.phase])/life.points;
 m.inflation=Math.min(c.priceCap,m.inflation*c.carry+target*(1-c.carry));
 m.price*=1+m.inflation/life.monthsPerYear+impact(s,'prices')+s.extra.era*finale.drift;
 m.rentFactor*=1+impact(s,'prices');
}
export function interest(s:Save){
 return rounded(s.money.savings*(c.savingRate+s.money.inflation*c.interestShare)/life.monthsPerYear);
}
export function transfer(s:Save,n:number){
 const teen=yearsAt(s.ageMonths)<c.adult,m=s.money;
 if(!Number.isFinite(n)||n< -m.savings||n>0&&n>(teen?s.teen.money:s.cash))return;
 if(teen)s.teen.money=rounded(s.teen.money-n);else s.cash=rounded(s.cash-n);
 m.savings=rounded(m.savings+n);m.lines.savings=rounded(m.lines.savings+n);
}
export function creditBand(s:Save){return c.credit.filter(v=>s.money.creditScore>=v).length-1}
export const approval=(s:Save)=>Math.max(0,c.baseOdds-c.penalty*s.money.creditScore);
export function borrow(s:Save,key:'bank'|'card',value:number){
 const m=s.money;
 if(m.loans[key].balance||value<=0||value>wage(s)*c.limit[key]+1||!Number.isFinite(value))return;
 if(m.loanMonth===s.ageMonths||m.missed>=c.refuse||roll(s)>=approval(s)){m.notice=x.denied;m.loanMonth=s.ageMonths;return}
 m.loans[key]=loan(key,value);s.cash=rounded(s.cash+value);record(s,x.loans[key]+' · '+format(s,value),['borrowing']);
}
export function repay(s:Save,d:Debt,amount:number){
 const paid=rounded(Math.max(0,Math.min(amount,d.balance,s.cash)));
 d.balance=rounded(d.balance-paid);s.cash=rounded(s.cash-paid);
 if(d.type==='student')s.debtTotal=d.balance;
 return paid;
}
function service(s:Save,lines:Lines,study:boolean){
 const m=s.money;
 let missed=false;
 for(const d of debts(s)){
  if(study&&d.type==='student')continue;
  const charge=rounded(d.balance*d.rate/life.monthsPerYear);
  d.balance=rounded(d.balance+charge);
  const due=d.term<=1?d.balance:Math.min(d.balance,d.minimum);
  const paid=repay(s,d,due);
  lines[d.type==='mortgage'||d.type==='investment'?'mortgage':'debt']+=paid;
  if(paid<due)missed=true;else d.term=Math.max(0,d.term-1);
 }
 if(missed){
  m.clean=0;m.creditScore=Math.min(c.scoreMax,m.creditScore+1);m.missed++;
  if(m.missed===2)for(const d of debts(s))d.balance=rounded(d.balance*(1+c.fee));
  const seized=m.missed===c.seize?seize(s):false;
  if(m.missed<=c.seize){m.notice=m.missed===c.seize?(seized?a.secured:a.noAsset):x.missing[m.missed-1];record(s,m.notice,['debt'])}
 }else{
  m.missed=0;
  if(++m.clean>=c.clean){m.clean=0;m.creditScore=Math.max(0,m.creditScore-1)}
 }
 s.debtTotal=m.loans.student.balance;
}
function seize(s:Save){
 const m=s.money;
 const amount=m.vehicleValue||rentals(m)[0]?.value||m.home;
 let credit=amount;
 if(m.vehicleValue){m.vehicleValue=0;m.vehicle=0}
 else if(m.investment){
  const {debt}=m.rentals.shift()!;
  totalRentals(m);
  const paid=Math.min(credit,debt.balance);
  credit=rounded(credit-paid);
  if(debt.balance>paid)m.loans.investment=loan('investment',rounded(m.loans.investment.balance+debt.balance-paid));
 }
 else if(m.home){m.home=0;m.housing='family'}
 for(const d of debts(s)){const taken=Math.min(credit,d.balance);credit-=taken;d.balance=rounded(d.balance-taken)}
 s.cash+=credit;return amount>0;
}
const incomeKeys=['salary','pension','partner','side','gifts','rental','interest','funding'] as const;
export function summary(l:Lines){
 const income=incomeKeys.reduce((n,k)=>n+l[k],0);
 const expenses=(Object.keys(l) as (keyof Lines)[]).filter(k=>!incomeKeys.some(v=>v===k));
 const out=expenses.reduce((n,k)=>n+l[k],0);
 const biggest=expenses.reduce((a,b)=>l[a]>l[b]?a:b);
 return {income:rounded(income),out:rounded(out),delta:rounded(income-out),biggest};
}
export function guardianMonth(s:Save){
 if(yearsAt(s.ageMonths)>=inheritance.adult){s.legacy.guardian='';return}
 const m=s.money,l=m.lines=empty();
 l.dependents=rounded(wage(s)*inheritance.guardian*residence(s).costOfLivingIndex);
 l.gifts=l.dependents;
}
export function settle(s:Save){
 const m=s.money,t=s.work,j=t.job,role=j&&byKey[j.key],u=s.university;
 const study=u.mode==='study',gap=u.mode==='gap',l=m.lines=empty();
 const cost=costs[residence(s).id],price=m.price;
 if(study&&!m.home){
  m.housing=u.housing===0?'family':u.housing===1?'dorm':'rented';
  m.room=c.house.room[u.housing===0?0:u.housing===1?1:2];
 }else if(!study&&m.housing==='dorm'){m.housing='family';m.room=c.house.room[0]}
 if(!m.started){s.cash+=s.teen.money;s.teen.money=0;m.started=true}
 l.interest=interest(s);l.savings=l.interest;m.savings=rounded(m.savings+l.interest);
 if(study){
  const b=budget(s);
  l.study=b.tuition;l.rent=b.living;l.funding=b.borrow;l.side=b.pay;l.gifts=b.income-b.pay;
 }else if(!t.prison){
  l.salary=j&&role?pay(s,role,j.rank,j.raise):0;l.side=t.gig+t.media;
  l.food=rounded(cost.food*price);l.utilities=rounded(cost.utilities*price);
  l.transport=rounded(cost.transport*price);l.health=rounded(cost.health*price);
  l.lifestyle=rounded(cost.unit*price*c.style.price[m.style]);
  if(gap)l.other=travelCost(s);
 }
 l.dependents=dependents(s);
 l.elder=careCost(s);l.pension=s.later.pension;
 if(s.later.part&&!t.prison)l.side+=rounded(wage(s)*later.pension.part);
 if(!t.prison)assetMonth(s,l);
 if(s.debtTotal!==m.loans.student.balance)m.loans.student=loan('student',s.debtTotal);
 const h=s.relations;
 if(h.living&&h.joint&&h.partner&&!h.separated)l.partner=h.partner.income;
 if(h.spareRoom>0){l.rent=0;h.spareRoom--}
 l.food=rounded(l.food*healthRules.diet[s.wellness.diet]);
 l.health=rounded(l.health+s.wellness.monthly);
 l.other=rounded(l.other+s.wellness.habitCost);
 l.tax=tax(s,l.partner)+tax(s,(role?.illegal?0:l.salary)+l.side+l.rental);
 s.cash=rounded(s.cash+summary(l).delta);
 service(s,l,study);
 const reserve=rounded(Math.max(0,Math.min(s.cash,summary(l).delta*c.reserve)));
 s.cash=rounded(s.cash-reserve);m.savings=rounded(m.savings+reserve);l.savings+=reserve;
 const b=summary(l),gross=l.salary+l.pension+l.partner+l.side+l.rental+l.gifts;
 t.statement={gross,net:gross-l.tax,withheld:l.tax,living:rounded(b.out-l.tax-l.debt-l.mortgage-l.savings),repayment:l.debt+l.mortgage,delta:b.delta};
 s.legacy.peak=Math.max(s.legacy.peak,netWorth(s));
 if(s.ageMonths%c.annualLog===0)record(s,[x.report,x.lines[b.biggest],format(s,l[b.biggest]),x.change,format(s,b.delta)].join(' · '),['budget',b.biggest]);
}

export function clearShortfall(s:Save){
 const m=s.money;
 if(s.cash<0){
  const savings=Math.min(-s.cash,m.savings);
  m.savings=rounded(m.savings-savings);
  m.arrears=rounded((m.arrears??0)-s.cash-savings);
  s.cash=0;
 }else if(m.arrears){
  const paid=Math.min(s.cash,m.arrears);
  s.cash=rounded(s.cash-paid);m.arrears=rounded(m.arrears-paid);
 }
}
