import {familyCard,laterOptions} from './laterPanel';
import {button,element,dialog,openDialog} from './screens';
import {type Save,yearsAt} from './life';
import {healthRules as c,life} from './config';
import {healthAction,healthCost,exercise,permitted,changeHabit} from './health';
import {h,habits,conditionByKey} from './data/conditions';
import {format} from './money';
import {words} from './data/teenLife';
import {specialistOptions} from './ui/specialist';
export function healthPanel(ui:HTMLElement,original:Save,commit:(s:Save)=>void,done:()=>void,auto=false){
 const s=structuredClone(original),w=s.wellness,panel=dialog(ui,h.title,'teen-sheet');
 panel.addEventListener('close',done);
 panel.addEventListener('cancel',e=>e.preventDefault());
 const pct=(v:number)=>Math.round(v*life.points)+'%';
 const line=(v:string)=>panel.append(element('p','',v));
 function draw(){
  const top=panel.scrollTop;
  panel.replaceChildren(element('h2','',h.title));
  const add=(name:string,fn:()=>void,selected=false)=>{
   const b=button(name,()=>{fn();commit(s);if(panel.open)draw()},selected?'button primary':'quiet-button');panel.append(b);return b;
  };
  const finish=()=>{if(auto)panel.close()};
  if(familyCard(s,line,add,finish))return;
  if(w.assessed){
   line(words.means);line(s.teen.diagnosis);
   for(const v of [words.support,words.quiet,words.decline])add(v,()=>{
    s.teen.support=v;s.mindProfileState=v===words.decline?'diagnosed':'supported';w.assessed=false;finish();
   });return;
  }
  if(w.notice){line(w.notice);add(h.next,()=>{w.notice='';finish()},true);return}
  add(h.back,()=>panel.close());
  line([h.age,yearsAt(s.ageMonths),...w.layers.map(i=>h.layers[i])].join(' · '));
  line(w.conditions.length?h.active:h.clear);
  for(const v of w.conditions)line([v.known?conditionByKey[v.key].name:h.hidden,h.severity+' '+v.severity,
   conditionByKey[v.key].duration?Math.max(1,v.left)+' '+h.months:h.chronic,v.managed?h.managed:''].filter(Boolean).join(' · '));
  specialistOptions(s,line,add);
  laterOptions(s,line,add);
  line(h.mental+' · '+h.burn+' '+pct(w.burnout)+' · '+h.alone+' '+pct(w.loneliness));
  for(const key of Object.keys(c.actions) as (keyof typeof c.actions)[]){
   if(key==='assess'&&(yearsAt(s.ageMonths)<c.adult||s.mindProfileState==='supported'))continue;
   const cost=healthCost(s,key);
   add(h[key]+(cost?' · '+format(s,cost):''),()=>healthAction(s,key),w.acted===s.ageMonths&&key===w.action).disabled=w.acted===s.ageMonths;
  }
  if(yearsAt(s.ageMonths)>=c.teen){
   add(h.food+' · '+h.diet[w.diet],()=>w.diet=(w.diet+1)%h.diet.length);
   const level=c.exercise.filter(v=>s.planner.hours.exercise>=v).length-1;
   add(h.activity+' · '+h.exercise[level]+' · '+s.planner.hours.exercise+'h',()=>exercise(s,(level+1)%c.exercise.length));
  }
  if(yearsAt(s.ageMonths)>=c.adult){
   line(h.habit);line(h.risk);
   for(const key of habits)if(permitted(s,key)){
    const v=w[key];
    add([v.active||v.dependence?h.help:h.start,h[key],pct(v.dependence)].join(' · '),()=>changeHabit(s,key)).disabled=v.last===s.ageMonths||v.quitting;
   }
  }
  panel.scrollTop=top;
 }
 draw();openDialog(panel);
}
