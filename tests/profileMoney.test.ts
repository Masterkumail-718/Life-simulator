import {expect,it} from 'vitest';
import {createLife,decodeSave} from '../src/life';
import {enroll} from '../src/childhood';
import {lenders,outOfCash,requestHelp} from '../src/moneyHelp';
import {life} from '../src/config';

it('preserves the original guardian when a school assigns its teacher',()=>{
 const s=createLife(14002,false,{countryId:'PK'});
 const guardian=s.people.find(v=>v.id==='mother'||v.id==='father')!;
 s.ageMonths=6*life.monthsPerYear;
 enroll(s);
 expect(s.people).toContain(guardian);
});

it.each([0,-5])('keeps a personal loan in the saved profile at starting balance %s',cash=>{
 const s=createLife(14002,false,{countryId:'PK'});
 s.ageMonths=247;s.cash=cash;
 expect(outOfCash(s)).toBe(true);
 const name=lenders(s)[0];
 requestHelp(s,name);
 const amount=s.relations.friendDebt;
 expect(amount).toBeGreaterThan(0);
 expect(s.cash).toBeCloseTo(cash+amount,2);
 const restored=decodeSave(JSON.parse(JSON.stringify(s)))!;
 expect(restored.relations.friendDue).toBe(s.ageMonths+life.monthsPerYear);
 restored.cash=0;
 requestHelp(restored,name);
 expect(restored.cash).toBe(0);
 expect(restored.relations.friendDebt).toBe(amount);
});
