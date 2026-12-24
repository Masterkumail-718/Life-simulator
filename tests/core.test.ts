import {it,expect} from 'vitest';
import {createLife,decodeSave} from '../src/life';
import {tax,summary,interest,mortgagePayment,convert,residence} from '../src/money';
import {life,finance,exchange} from '../src/config';
import {estate} from '../src/legacy';
import {newborn} from '../src/children';
import {marketMonth} from '../src/market';
import {exam} from '../src/teen';
import {majors} from '../src/data/majors';
import {odds} from '../src/university';
const fresh=()=>createLife(123,false,{countryId:'US'});
it.each([0,500,10000,50000])('money %i',n=>{
 const s=fresh(),a=residence(s),l=s.money.lines;
 let due=0;
 a.taxBrackets.forEach((b,i)=>{const lo=i?Number(a.taxBrackets[i-1].upTo)/12:0;due+=Math.max(0,Math.min(n,(b.upTo??Infinity)/12)-lo)*b.rate});
 expect(tax(s,n)).toBe(Math.round(due));
 l.salary=n;l.rent=100;l.tax=10;expect(summary(l).delta).toBe(n-110);
 expect(mortgagePayment(n,0,10)).toBe(n/10);
 expect(mortgagePayment(100000,.06,360)).toBeCloseTo(599.55,2);
 s.money.savings=n;expect(interest(s)).toBe(Math.round(n*finance.savingRate/12*100)/100);
 s.cash=n;convert(s,'IN');expect(s.cash).toBeCloseTo(n*residence(s).currency.perUSD,2);
});
it.each([1,2,3])('estate %i',count=>{
 const s=fresh();s.cash=100000.13;s.ageMonths=480;
 for(let i=0;i<count;i++)s.family.children.push(newborn(s));
 const e=estate(s);expect(Math.round(e.heirs.reduce((n,v)=>n+v.amount+v.home,0)*100)).toBe(Math.round(e.estate*100));
});
it('market floor',()=>{
 const s=fresh();s.ageMonths=216;
 for(let i=0;i<600;i++){s.ageMonths++;marketMonth(s);if(!s.market.quotes.every(v=>Number.isFinite(v.price)&&v.price>=exchange.min))throw Error(String(i))}
});
it.each([0,.5,1])('exam and admissions %f',v=>{
 const s=fresh();s.teen.grades=[100*v];s.stats.smarts=v;exam(s);
 for(const p of [s.teen.score/100,...majors.map(m=>odds(s,m,v))]){expect(p).toBeGreaterThanOrEqual(0);expect(p).toBeLessThanOrEqual(1)}
});
it('migrates legacy and rejects corruption',()=>{
 const {seed,settings,temperament,mind}=fresh();
 const current=decodeSave({version:1,seed,settings,temperament,mind,age:5});
 expect(current).toMatchObject({version:life.version,ageMonths:60,firms:[],market:{quotes:expect.any(Array)},stats:{health:expect.any(Number)}});
 expect(decodeSave(JSON.parse(JSON.stringify(current)))?.version).toBe(life.version);
 for(const raw of [null,{}, {version:1,seed:'broken'}])expect(decodeSave(raw)).toBeUndefined();
});
