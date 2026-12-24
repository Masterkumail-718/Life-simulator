import {healthRules,life} from '../config';
import {specialistCare,specialistOffer} from '../health';
import type {Save} from '../life';
import {format} from '../money';
import {conditionByKey} from '../data/conditions';

export function specialistOptions(s:Save,line:(text:string)=>void,add:(label:string,action:()=>void)=>HTMLButtonElement){
 const rules=healthRules.specialist;
 for(const v of s.wellness.conditions){
  const offer=specialistOffer(s,v);
  if(!offer)continue;
  if(v.specialistMonths||v.autoRenew){
   line(offer.name+(v.specialistMonths?' · Specialist care active · '+v.specialistMonths+' months left':' · Care paused. Retrying next month if cash is available.'));
   if(!conditionByKey[v.key].duration){
    line('Every '+rules.months+' months at the current price ('+format(s,offer.cost)+' today). Uses available cash only.');
    const toggle=add('Auto-renew · '+(v.autoRenew?'On':'Off'),()=>{
     v.autoRenew=!v.autoRenew;
     v.renewalPending=false;
    });
    toggle.setAttribute('aria-pressed',String(!!v.autoRenew));
   }
   continue;
  }
  const effect=offer.temporary?'Immediate recovery':Math.round((1-rules.impact)*100)+'% less impact for '+rules.months+' months, without a cure';
  line(offer.name+' · '+effect+' · Up to +'+Math.round(rules.healthGain*life.points)+' health');
  const button=add('Specialist care · '+offer.name+' · '+format(s,offer.cost),()=>specialistCare(s,v.key));
  button.disabled=s.wellness.acted===s.ageMonths||s.cash<offer.cost;
  if(s.wellness.acted===s.ageMonths)line('Another health action is available next month.');
  else if(s.cash<offer.cost)line('You need '+format(s,offer.cost-s.cash)+' more cash.');
 }
}
