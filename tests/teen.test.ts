import {it,expect} from 'vitest';
import {createLife} from '../src/life';
import {grade, tier, startRound,prepare,questions} from '../src/teen';
import {teens,life} from '../src/config';
function student(){
 const s=createLife(42,false);s.ageMonths=teens.senior*life.monthsPerYear;prepare(s);return s;
}
it('grades reward study and reflect fatigue and attendance',()=>{
 const s=student();s.planner.hours.study=0;
 const before=grade(s,0,.5);s.planner.hours.study=3;
 expect(grade(s,0,.5)).toBeGreaterThan(before);
 s.stats.stress=1;s.sleepDebt=100;s.teen.attendance=50;
 expect(grade(s,0,.5)).toBeLessThan(before);
});
it('exam thresholds unlock consecutive eligibility levels',()=>{
 expect([0,...teens.exam.tiers].map(tier)).toEqual([1,2,3,4,5]);
});
it('never reuses questions across monthly rounds',()=>{
 const s=student();
 for(let i=0;i<questions.length;i++){
  s.teen.rounds=0;startRound(s);s.teen.round=[];
 }
 expect(new Set(s.teen.used).size).toBe(questions.length);
 expect(s.teen.used.length).toBe(questions.length);
});
import {canDate} from '../src/teenLife';
import {decodeSave} from '../src/life';
it('limits dating to eligible teenage peers',()=>{
 expect(canDate(16,17)).toBe(true);
 for(const [a,b] of [[15,16],[16,19],[17,18],[17,14],[18,17]])expect(canDate(a,b)).toBe(false);
});
it('migrates v3 with the original country and timetable and preserves v4 progress',()=>{
 const s=student(),raw=JSON.parse(JSON.stringify(s));
 raw.version=3;delete raw.teen;delete raw.planner.hours.phone;
 const loaded=decodeSave(raw)!;
 expect(loaded.version).toBe(4);expect(loaded.country.id).toBe(s.country.id);
 expect(loaded.teen.attendance).toBe(100);expect(loaded.planner.hours.phone).toBe(0);
 expect(loaded.teen.grades).toHaveLength(8);
 loaded.teen.focus=[1];loaded.teen.club=2;loaded.teen.eligibility=3;loaded.teen.stage=1;
 startRound(loaded);expect(decodeSave(JSON.parse(JSON.stringify(loaded)))?.teen).toEqual(loaded.teen);
});
