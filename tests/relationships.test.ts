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
