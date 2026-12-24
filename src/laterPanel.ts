import {type Save,yearsAt} from './life';
import {life,later as c} from './config';
import {l} from './data/later';
import {traditions} from './data/marriage';
import {wage,residence,format} from './money';
import {retire,refresh,funeralCost,farewell,assist,careCost,lastChoice} from './later';
type Add=(name:string,fn:()=>void,active?:boolean)=>HTMLButtonElement;
const f=c.family;
type Line=(str:string)=>void;
export function familyCard(s:Save,line:Line,add:Add,finish:()=>void){
 const t=s.later,loss=t.losses[0];
 if(loss){
  line(l.memory);line(loss.name+' '+l.died);
  l.funeral.forEach((name,i)=>add([i===1?traditions[residence(s).schoolTemplate][0]:name,format(s,funeralCost(s,i))].join(' · '),()=>{farewell(s,i);finish()}));
 }else if(t.final){
  line(l.final);
  l.last.forEach((name,i)=>add(i?name:name+' · '+format(s,wage(s)*c.final.trip),()=>{lastChoice(s,i);finish()}));
 }else if(t.help&&t.relatives[t.help]){
  const v=t.relatives[t.help],parent=['mother','father'].includes(t.help);
  line(v.name+' '+(parent?l.need:l.sick));
  if(parent)l.careOptions.forEach((name,i)=>add(name+' · '+(i===0?f.home+'h':format(s,wage(s)*(i===1?f.paid:f.residential))),()=>{assist(s,i);finish()}));
  add(l.help,()=>{assist(s,-1);finish()});
  add(l.later,()=>{t.help='';finish()});
 }else if(t.notice){line(t.notice);add(l.back,()=>{t.notice='';finish()})}
 else return false;
 return true;
}
export function laterOptions(s:Save,line:Line,add:Add){
 const t=s.later;
 if(!t.retired&&yearsAt(s.ageMonths)>=c.retire)add(l.retire,()=>retire(s));
 if(t.retired){
  line([l.years,Math.floor(t.worked/life.monthsPerYear),l.pension,format(s,t.pension)].join(' · '));
  if(!s.work.prison)add(t.part?l.leave:l.part,()=>{t.part=!t.part;refresh(s)});
 }
 }
export function careOptions(s:Save,line:Line,add:Add){
 const t=s.later;
 for(const id of ['mother','father']){
  const v=t.relatives[id];
  if(v&&!v.dead&&v.care>=0)add(v.name+' · '+l.careOptions[v.care],()=>t.help=id);
 }
 if(careCost(s))line(l.fee+' · '+format(s,careCost(s)));
}
