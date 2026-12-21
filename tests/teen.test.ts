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
