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
