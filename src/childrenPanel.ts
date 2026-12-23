import {button,element,dialog,openDialog} from './screens';
import {type Save,record,roll,yearsAt} from './life';
import {legacy as c,life,clamp} from './config';
import {chooseName} from './data/names/pools';
import {y,adoption} from './data/children';
import {ageOf,ready,couple,tryBaby,adopt,care,fee,dependents} from './children';
import {wage,format,residence,rounded} from './money';
import {labels} from './data/money';
const pct=(v:number)=>Math.round(v*life.points)+'%';
export function childRows(s:Save,list:HTMLElement,open:(id:number)=>void){
 if(yearsAt(s.ageMonths)<c.adult&&!s.family.children.length)return;
 list.append(element('h2','relationship-section',y.title),button(y.options,()=>open(-1),'quiet-button'));
 s.family.children.forEach(v=>{
  if(v.alive)list.append(button([v.name,y.age,ageOf(s,v),y.bond,pct(v.bond)].join(' · '),()=>open(v.id),'person-card'));
 });
}
export function childPanel(ui:HTMLElement,original:Save,id:number,commit:(s:Save)=>void,done:()=>void){
 const panel=dialog(ui,y.title,'teen-sheet'),s=structuredClone(original),f=s.family;
 panel.addEventListener('cancel',e=>e.preventDefault());panel.addEventListener('close',done);
 const line=(str:string)=>panel.append(element('p','',str));
 const close=()=>{commit(s);panel.close()};
 function draw(){
  const v=f.children[id];panel.replaceChildren(element('h2','',v?.name??y.title));
  const add=(name:string,fn:()=>void)=>{const b=button(name,()=>{fn();commit(s);if(panel.open)draw()},'quiet-button');panel.append(b);return b};
  if(f.naming.length){
   const kid=f.children[f.naming[0]];
   panel.replaceChildren(element('h2','',y.welcome));line(f.adopted?y.arrival:y.born);
   const input=element('input','');input.value=kid.name;input.maxLength=c.length;input.setAttribute('aria-label',y.name);
   line(y.name);panel.append(input);
   panel.append(button(y.generate,()=>input.value=chooseName(residence(s).namePool,kid.sex,roll(s)),'quiet-button'));
   add(y.confirm,()=>{kid.name=input.value.trim()||kid.name;record(s,kid.name+' · '+(f.adopted?y.arrival:y.born),['birth']);f.naming.shift();if(!f.naming.length)close()});
   return;
  }
  if(f.notice){line(f.notice);add(y.next,()=>{f.notice='';close()});return}
  if(f.request>=0){
   const kid=f.children[f.request],cost=rounded(wage(s)*c.transfer);
   line(kid.name+' · '+format(s,cost));
   add(y.help,()=>{kid.bond=clamp(kid.bond+c.scare);s.cash-=cost;s.money.lines.dependents+=cost;f.request=-1;close()}).disabled=s.cash<cost;
   add(y.decline,()=>{f.request=-1;close()});return;
  }
  panel.append(button(y.close,close));
  if(!v){
   line(labels.lines.dependents+' · '+format(s,dependents(s)));
   if(f.pregnancy||f.adoption)line(y.pending+' · '+(f.pregnancy||f.adoption));
   else add(f.notPlanning?y.not:y.planning,()=>f.notPlanning=!f.notPlanning);
   if(ready(s)){
    if(couple(s))add(y.try,()=>tryBaby(s)).disabled=f.attempt===s.ageMonths;
    add([y.adopt,format(s,fee(s)),adoption[residence(s).id].wait,y.months].join(' · '),()=>adopt(s));
   }
   return;
  }
  line([y.stages[v.stage],ageOf(s,v),y.education[v.education],v.job,v.home?y.home:y.away,v.partner].filter(Boolean).join(' · '));
  for(const [key,n] of [[y.bond,v.bond],[y.health,v.health],[y.happy,v.happiness],[y.smarts,v.smarts],[y.behaviour,v.behaviour]] as const)line(key+' · '+pct(n));
  if(v.stage!=='adult'){
   add(v.private?y.private:y.public,()=>v.private=!v.private);
   add(y.club+' · '+(v.club?y.on:y.off),()=>v.club=!v.club);
   add(y.phone+' · '+c.phones[v.phone],()=>v.phone=(v.phone+1)%c.phones.length);
   add(y.strict+' · '+y.levels[v.strict],()=>v.strict=(v.strict+1)%y.levels.length);
  }
  for(const key of Object.keys(c.effects) as (keyof typeof c.effects)[]){
   if(v.stage==='adult'&&['discipline','doctor'].includes(key))continue;
   add(y.actions[key],()=>care(s,v,key)).disabled=v.lastInteraction===s.ageMonths;
  }
  for(const g of f.grandchildren.filter(g=>g.parent===v.id))line([y.grand,g.name,ageOf(s,g)].join(' · '));
 }
 draw();openDialog(panel);
}
