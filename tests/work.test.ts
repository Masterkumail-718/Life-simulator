import {expect,it} from 'vitest';
import {createLife} from '../src/life';
import {pay,tax,settle} from '../src/money';
import {byKey} from '../src/data/careers';
import {hire,odds,promote,layoffOdds} from '../src/work';
import {life,work} from '../src/config';
function worker(){
 const s=createLife(41,false,{countryId:'US'});s.ageMonths=life.finalAge*life.monthsPerYear;
 hire(s,byKey.barista);return s;
}
it('uses progressive taxes and repays debt from earnings',()=>{
 const s=worker(),gross=pay(s,byKey.barista);
 expect(pay(s,byKey.barista,1)).toBeGreaterThan(gross);
 expect(tax(s,gross*5)).toBeGreaterThan(tax(s,gross)*5);s.debtTotal=1000;settle(s);
 expect(s.debtTotal).toBeLessThan(1000);expect(s.cash).toBe(s.work.statement.delta);
});
it('improves interview odds with experience',()=>{
 const s=worker(),before=odds(s,byKey.barista,1);s.references++;
 expect(odds(s,byKey.barista,1)).toBeGreaterThan(before);
});
it('gates promotion on time and review outcome',()=>{
 const s=worker();expect(promote(s,0)).toBe(false);s.work.job!.rankMonths=work.performance.minMonths;
 expect(promote(s,0)).toBe(true);expect(s.work.job!.rank).toBe(1);
});
it('raises layoff risk during recessions',()=>{
 const s=worker(),economy=s.world.economies.US;economy.phase='boom';const low=layoffOdds(s,byKey.barista);
 economy.phase='recession';expect(layoffOdds(s,byKey.barista)).toBeGreaterThan(low);
});
import {caughtChance,sentence} from '../src/workLife';
import {decodeSave} from '../src/life';
it('increases risk with heat and sentence with severity',()=>{
 expect(caughtChance(1,0)).toBeGreaterThan(caughtChance(0,0));
 expect(sentence(9)).toBeGreaterThan(sentence(0));
});
it('migrates v5 without losing degrees or debt and round-trips employment',()=>{
 const old=JSON.parse(JSON.stringify(createLife(8,false)));
 old.version=5;old.debtTotal=132;old.ageMonths=240;old.teen.graduation=true;
 delete old.work;delete old.cash;
 const s=decodeSave(old)!;
 expect(s.version).toBe(8);expect(s.debtTotal).toBe(132);expect(s.cash).toBe(0);expect(s.work.job).toBeNull();
 hire(s,byKey.barista);s.work.fame=30;s.work.criminalRecord=1;s.work.gig=100;
 const copy=decodeSave(JSON.parse(JSON.stringify(s)))!;
 expect(copy.work).toEqual(s.work);expect(copy.work.job!.staff.length).toBeGreaterThanOrEqual(5);
});
