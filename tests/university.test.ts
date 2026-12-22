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
import {decodeSave} from '../src/life';
import {gradeClass,finishTerm} from '../src/student';
import {beginStudy} from '../src/university';
import {graduate} from '../src/degree';
it('stores the cumulative GPA and final classification',()=>{
 const s=createLife(71,false);s.university.major=majors[0].key;beginStudy(s);
 s.university.months=s.university.duration;
 s.university.courses.forEach(v=>v.grade=80);finishTerm(s,0);graduate(s);
 expect(s.gpa).toBe(89);expect(gradeClass(s.gpa)).toBe(4);expect(s.degree?.gpa).toBe(s.gpa);
});
it('migrates the v4 school result and round-trips campus progress',()=>{
 const raw=JSON.parse(JSON.stringify(createLife(43,false)));
 raw.ageMonths=216;raw.version=4;raw.teen.eligibility=4;raw.teen.graduation=true;raw.teen.finished=true;
 delete raw.university;delete raw.debtTotal;delete raw.degrees;delete raw.references;
 const s=decodeSave(raw)!;
 expect(s.version).toBe(5);expect(s.teen.eligibility).toBe(4);expect(s.university.mode).toBe('choice');
 s.university.major=majors[0].key;beginStudy(s);s.debtTotal=210;s.references=1;
 const restored=decodeSave(JSON.parse(JSON.stringify(s)))!;
 expect(restored.university).toEqual(s.university);expect(restored.debtTotal).toBe(210);expect(restored.references).toBe(1);
});
