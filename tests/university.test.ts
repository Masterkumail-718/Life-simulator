import {expect,it} from 'vitest';
import {createLife} from '../src/life';
import {budget,fees,odds} from '../src/university';
import {majors} from '../src/data/majors';
it('improves admission odds for stronger preparation',()=>{
 const s=createLife(12,false);s.teen.eligibility=1;
 const low=odds(s,majors[0],0);s.teen.eligibility=4;
 expect(odds(s,majors[0],1)).toBeGreaterThan(low);
});
it('borrows only the shortfall and carries interest',()=>{
 const s=createLife(42,false,{countryId:'US',wealthBand:'poor'});
 s.university.loan=true;const b=budget(s);fees(s);
 expect(s.debtTotal).toBe(b.total);fees(s);expect(s.debtTotal).toBeGreaterThan(b.total*2);
});
