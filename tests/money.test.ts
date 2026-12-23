import {it,expect} from 'vitest';
import {createLife} from '../src/life';
import {convert,interest,loan,mortgagePayment,prices,settle,summary,tax} from '../src/money';
import {hire} from '../src/work';
import {byKey} from '../src/data/careers';
import {life} from '../src/config';
function adult(){
 const s=createLife(22,false,{countryId:'US'});s.ageMonths=life.finalAge*life.monthsPerYear;s.university.mode='work';return s;
}
it('balances pay, progressive taxes, expenses and savings',()=>{
 const s=adult();hire(s,byKey.barista);settle(s);
 expect(summary(s.money.lines).delta).toBeCloseTo(s.cash);expect(s.money.savings).toBeGreaterThan(0);
 expect(tax(s,100)).toBe(5);
});
it('amortizes fixed and zero-rate mortgages',()=>{
 expect(mortgagePayment(100000,.06,360)).toBeCloseTo(599.55);
 expect(mortgagePayment(1200,0,12)).toBe(100);
});
it('links savings interest to inflation',()=>{
 const s=adult();s.money.savings=10000;const before=interest(s);
 s.world.economies.US.inflation=6;prices(s);expect(s.money.price).toBeGreaterThan(1);expect(interest(s)).toBeGreaterThan(before);
});
it('escalates missed payments in order',()=>{
 const s=adult();s.money.loans.bank=loan('bank',2000);s.money.vehicleValue=100;s.money.vehicle=1;
 for(let i=1;i<=4;i++){settle(s);expect(s.money.missed).toBe(i);expect(s.money.notice).toBeTruthy()}
 expect(s.money.vehicleValue).toBe(0);expect(s.money.creditScore).toBe(4);
});
it('converts financial balances only once',()=>{
 const s=adult();s.cash=20;s.money.savings=40;s.debtTotal=10;
 convert(s,'JP');convert(s,'JP');expect(s.cash).toBe(3000);expect(s.money.savings).toBe(6000);expect(s.debtTotal).toBe(1500);
});
import {decodeSave} from '../src/life';
it('migrates v6 balances and preserves a v7 asset save',()=>{
 const raw=JSON.parse(JSON.stringify(adult()));delete raw.money;raw.version=6;raw.cash=400;raw.debtTotal=123;
 const s=decodeSave(raw)!;expect(s.version).toBe(8);expect(s.cash).toBe(400);expect(s.money.loans.student.balance).toBe(123);
 s.money.home=32000;s.money.savings=112;s.money.habit=2;
 expect(decodeSave(JSON.parse(JSON.stringify(s)))!.money).toEqual(s.money);
});
