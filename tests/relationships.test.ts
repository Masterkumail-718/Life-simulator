import {it,expect} from 'vitest';
import {createLife} from '../src/life';
import {profile,transition,odds} from '../src/relationships';
import {life} from '../src/config';
function adult(){
 const s=createLife(27,false,{countryId:'US'});s.ageMonths=life.finalAge*life.monthsPerYear;
 s.relations.partner=profile(s,'friends');return s;
}
it('requires consecutive stages and cleans up endings',()=>{
 const s=adult();expect(transition(s,'married','test')).toBe(false);
 expect(transition(s,'dating','test')).toBe(true);expect(transition(s,'ended','test')).toBe(true);
 expect(s.relations.partner).toBeNull();expect(s.relations.history[0].stage).toBe('ended');
});
it('gates adult routes and rewards charisma',()=>{
 const s=adult();s.stats.charisma=0;const before=odds(s,'friends');s.stats.charisma=1;
 expect(odds(s,'friends')).toBeGreaterThan(before);s.ageMonths-=life.monthsPerYear;
 expect(odds(s,'app')).toBe(0);
});
import {decodeSave} from '../src/life';
import {weddingCost,wedding,divorceCost,friend,driftFriend} from '../src/household';
import {settle} from '../src/money';
it('scales weddings and splits joint assets on divorce',()=>{
 const s=adult(),h=s.relations;h.partner!.stage='engaged';s.money.savings=50000;
 const small=weddingCost(s);h.size=2;expect(weddingCost(s).total).toBeGreaterThan(small.total);
 expect(wedding(s)).toBe(true);const solo=divorceCost(s);h.joint=true;
 expect(divorceCost(s)).toBeGreaterThan(solo);const cost=divorceCost(s),before=s.money.savings;
 transition(s,'ended','test');expect(s.money.savings).toBeCloseTo(before-cost);expect(h.joint).toBe(false);
});
it('only adds partner income to a joint home',()=>{
 const s=adult();s.relations.living=true;settle(s);expect(s.money.lines.partner).toBe(0);
 s.relations.joint=true;settle(s);expect(s.money.lines.partner).toBe(s.relations.partner!.income);
});
it('preserves recent contact and fades distant friendships',()=>{
 const s=adult();friend(s,{name:'River',closeness:.5});const v=s.relations.friends[0];
 driftFriend(v,s.ageMonths);expect(v.closeness).toBe(.5);driftFriend(v,s.ageMonths+1);expect(v.closeness).toBeLessThan(.5);
});
it('migrates v7 partners and preserves the v8 household',()=>{
 const raw=JSON.parse(JSON.stringify(adult()));delete raw.relations;delete raw.planner.hours.chores;
 raw.version=7;raw.teen.partner='Sam';raw.teen.stage=2;raw.teen.peerAge=0;
 const s=decodeSave(raw)!;expect(s.version).toBe(8);expect(s.relations.partner?.stage).toBe('partner');
 expect(decodeSave(JSON.parse(JSON.stringify(s)))!.relations).toEqual(s.relations);
});
