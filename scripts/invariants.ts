import {createLife,decodeSave,developmentStage,yearsAt,advanceMonth,resolveEvent,endingMonth,monthsPerTurn,type Save} from '../src/life';
import {events} from '../src/data/events';
import {chooseMoment} from '../src/baby';
import {enroll} from '../src/childhood';
import {exam} from '../src/teen';
import {apply,beginStudy,select} from '../src/university';
import {majors} from '../src/data/majors';
import {byKey,careers} from '../src/data/careers';
import {interview,listings} from '../src/work';
import {wage,netWorth,moveAbroad,debts,residence} from '../src/money';
import {profile} from '../src/relationships';
import {wedding} from '../src/household';
import {tryBaby} from '../src/children';
import {start,hireStaff} from '../src/business';
import {trade} from '../src/market';
import {changeHabit,healthAction} from '../src/health';
import {retire,assist,farewell,lastChoice} from '../src/later';
import {practice,petAct} from '../src/worldLife';
import {closeLife} from '../src/legacy';
import {z} from '../src/data/legacy';
import {task05} from '../src/config';
const countries=['IN','BR','US'],bands=['poor','middle','rich'] as const;
const filter=process.argv.slice(3).map(Number),rows:any[]=[],errors:string[]=[];
function check(ok:unknown,msg:string){if(!ok)throw Error(msg)}
function difference(a:any,b:any,path=''):string{
 if(a===b)return '';
 if(!a||!b||typeof a!=='object'||typeof b!=='object')return path+' '+String(a).slice(0,16)+' vs '+String(b).slice(0,16);
 for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const d=difference(a[k],b[k],path+'.'+k);if(d)return d}
 return '';
}
function finite(o:any,key=''){
 if(typeof o==='number')check(Number.isFinite(o),'nonfinite '+key);
 else if(o&&typeof o==='object')for(const k in o)finite(o[k],k);
}
for(let i=0;i<60;i++){
 const seed=14001+i;if(filter.length&&!filter.includes(seed))continue;
 const band=bands[i%3],countryId=countries[Math.floor(i/20)];
 let s=createLife(seed,false,{countryId,wealthBand:band});s.timeScale='year';
 const birth=s.world.gameYear*12+s.world.calendarMonth,fields=new Set<string>(),recent:string[]=[];
 let married=false,kids=false,business=false,crime=false,stable=false,repeated=0,lines=0;
 const problems=new Map<string,string>();
 const flag=(name:string,info='')=>{if(!problems.has(name))problems.set(name,seed+'@'+s.ageMonths+' '+name+' '+info)};
 try{
 check(s.country.id===countryId,'country');
 while(!s.legacy.ending&&s.ageMonths<endingMonth){
 const steps=monthsPerTurn(s);
 for(let step=0;step<steps&&!s.legacy.ending&&s.ageMonths<endingMonth;step++){
 const month=s.ageMonths,age=yearsAt(month);
 if(age>=6&&age<18){enroll(s);if(month%3===0)practice(s,i%8)}
 if(s.extra.pet&&month%4===0)petAct(s,0);
 if(month===216){
  exam(s);s.university.mode='work';
  if(i%3===0){
   const major=majors[i%majors.length];apply(s,major);
   const offer=s.university.applications[0];
   if(offer&&(offer.result==='admitted'||offer.result==='scholarship')){select(s,offer);s.university.loan=true;beginStudy(s)}
  }
 }
 if(age>=18){
  if(s.university.mode==='graduate'||s.university.mode==='choice')s.university.mode='work';
  if(s.university.mode==='work'&&!s.work.job&&!s.later.retired&&month%(1+i%5)===0){
   const list=listings(s).filter(r=>!r.illegal||i%7===0);
   if(list.length)interview(s,list[(month+i)%list.length],i%3);
  }
  if(s.work.job){const r=byKey[s.work.job.key];fields.add(r.field);crime||=r.illegal}
  if(month===420)stable=!!s.work.job&&s.work.job.months>=12;
  if(month===300&&i%4!==0){
   const p=profile(s,'friends',{name:'Ari',age});p.stage='engaged';p.bond=1;s.relations.partner=p;
  }
  if(s.relations.partner?.stage==='engaged'&&month%6===0)wedding(s);
  married||=s.relations.partner?.stage==='married';
  if(married&&age>=26&&age<34&&!s.family.children.length&&month%6===0)tryBaby(s);
  kids||=s.family.children.length>0;
  if(month===360&&i%5===0)moveAbroad(s);
  if(age===28&&i%2===0&&!business){business=start(s,i%16,0,'Grove',2);if(business)hireStaff(s,s.firms[0])}
  for(const f of s.firms)if(f.supply<.3&&f.cash>wage(s)*.15){f.cash-=wage(s)*.15;f.supply=1}
  if(month%12===0&&i%3!==0)trade(s,i%30,age<50);
  if(month===276&&i%6===0)changeHabit(s,'alcohol');
  if(month%6===0&&s.cash>wage(s))healthAction(s,'rest');
  if(month===780)retire(s);
 }
 if(s.later.final)lastChoice(s,1);
 if(s.later.help)assist(s,0);
 if(s.later.losses.length)farewell(s,0);
 s.extra.card='';s.extra.news=false;
 if(s.baby.card)s=chooseMoment(s);
 s=advanceMonth(s);
 check(s.ageMonths===month+1,'stuck');
 while(s.pending.length&&!s.legacy.ending){
  const e=events.find(e=>e.id===s.pending[0]);if(!e)throw Error('event '+s.pending[0]);
  const n=s.pending.length;s=resolveEvent(s,e,e.choices?seed%e.choices.length:undefined);check(s.pending.length<n,'event loop');
 }
 const stage=developmentStage(s);
 check(yearsAt(s.ageMonths)>=stage.start&&yearsAt(s.ageMonths)<=stage.end&&s.world.gameYear*12+s.world.calendarMonth===birth+s.ageMonths,'date/stage');
 finite(s);
 if(s.cash<0&&!debts(s).length&&!s.relations.friendDebt)flag('unsecured cash',String(s.cash));
 check(Object.values(s.stats).every(n=>n>=0)&&s.market.quotes.every(q=>q.price>0&&q.count>=0)&&s.money.savings>=0&&s.firms.every(f=>f.issue>=-1&&f.issue<f.staff.length&&f.supply>=0&&f.bank.balance>=0),'range');
 if(!s.relations.partner&&s.relations.living)flag('partner');
 if(s.later.help==='partner'&&!s.relations.partner)flag('care');
 if(s.family.naming.some(id=>!s.family.children[id])||s.family.grandchildren.some(v=>!s.family.children[v.parent])||s.family.request>=0&&!s.family.children[s.family.request])flag('child reference');
 if(s.firms.some(f=>f.issue>=0&&!f.staff[f.issue])||s.extra.pet&&s.extra.pet.last>s.ageMonths)flag('stale reference');
 if(new Set(s.relations.friends).size!==s.relations.friends.length||s.family.children.some(v=>v.birthMonth>s.ageMonths)||s.extra.pet&&s.extra.pet.age<0)flag('reference');
 if(i%12===0&&s.ageMonths===1+seed*37%220){
  const saved=JSON.parse(JSON.stringify(s)),loaded=decodeSave(saved);
  const d=difference(saved,JSON.parse(JSON.stringify(loaded??null)));if(d)flag('roundtrip',d);
 }
 for(const entry of s.feed){if(entry.month!==s.ageMonths)break;lines++;if(recent.includes(entry.text))repeated++;recent.unshift(entry.text);recent.length=Math.min(recent.length,12)}
 }
 }
 if(!s.legacy.ending&&s.ageMonths===endingMonth)closeLife(s,'age',task05.maxAge);
 check(s.legacy.ending&&Object.hasOwn(z.cause,s.legacy.ending.cause)&&s.ageMonths<=endingMonth,'cause');
 rows.push({band,months:s.ageMonths,worth:Math.round(netWorth(s)/residence(s).currency.perUSD),married,kids,business,crime,fields,stable,repeated,lines});
 }catch(e){flag('fatal',String(e))}
 errors.push(...problems.values());
}
const total=(k:string)=>rows.reduce((n,r)=>n+Number(r[k]),0),pct=(n:number)=>(100*n/rows.length).toFixed(1)+'%',spread=(a:number[])=>Math.min(...a)+'..'+Math.max(...a);
const rate=total('repeated')/total('lines');
console.log('lives | repeat | months | death years | stable | married | kids | firms | crime | failures');
console.log([rows.length,(100*rate).toFixed(2)+'%',Math.round(total('months')/rows.length),spread(rows.map(r=>yearsAt(r.months))),...['stable','married','kids','business','crime'].map(k=>pct(total(k))),errors.length].join(' | '));
console.log(bands.map(b=>b+' USD '+spread(rows.filter(r=>r.band===b).map(r=>r.worth))).join(' | '));
console.log([...new Set(careers.map(c=>c.field))].map(f=>f+' '+pct(rows.filter(r=>r.fields.has(f)).length)).join(' | '));
if(errors.length||rate>=.03){console.error(errors.join('; '));process.exitCode=1}
