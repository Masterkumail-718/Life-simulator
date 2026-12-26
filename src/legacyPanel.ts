import {legacyScore} from './council';
import {council} from './data/council';
import {dialog,openDialog,button,element} from './screens';
import {type Save,yearsAt} from './life';
import {life,relations} from './config';
import {z} from './data/legacy';
import {format} from './money';
import {tree,limited,inherit,familySize} from './legacy';
import {requestMoreGenerations} from './entitlements';
export function treePanel(ui:HTMLElement,s:Save,done:()=>void){
 const panel=dialog(ui,z.tree,'teen-sheet');
 panel.addEventListener('close',done);panel.append(element('h2','',z.tree),button(z.back,()=>panel.close()));
 let generation=-1;
 for(const entry of tree(s)){
  if(generation!==entry.generation){
   generation=entry.generation;panel.append(element('h3','',z.generation+' '+generation));
  }
  panel.append(element('p','',[entry.name,entry.born+'–'+(entry.died??z.living),entry.fact].join(' · ')));
 }
 openDialog(panel);
}
export function endPanel(ui:HTMLElement,s:Save,commit:(s:Save)=>void,start:(s?:Save)=>void){
 const e=s.legacy.ending!,panel=dialog(ui,z.title,'teen-sheet');
 panel.addEventListener('cancel',event=>event.preventDefault());
 const amount=(value:number)=>format(s,value);
 const line=(...values:(string|number)[])=>panel.append(element('p','',values.join(' · ')));
 const head=(title:string)=>panel.append(element('h2','',title));
 const add=(text:string,fn:()=>void)=>panel.append(button(text,fn));
 function clear(){panel.replaceChildren();panel.scrollTop=0}
 function finish(next?:Save){panel.close();start(next)}
 function choices(){
  clear();
  if(limited(s)){
   head(z.unlock);line(z.stub);add(z.unlock,()=>{if(requestMoreGenerations())choices()});
  }else{
   head(z.heirs);line(z.estate,amount(e.estate));line(z.tax,amount(e.tax),z.funeral,amount(e.funeral));
   if(e.spouse)line(z.spouseShare,amount(e.spouse));
   e.heirs.forEach((v,i)=>{
    line(v.role,v.name,z.age,v.age);line(z.cash,amount(v.amount));if(v.home)line(z.home,amount(v.home));
    add(z.heirs+' · '+v.name,()=>{const next=inherit(s,i);if(next)finish(next)});
   });
  }
  add(z.review,review);
 }
 function review(){
  clear();e.review=true;commit(s);head(z.time);line(council.score,legacyScore(s));
  line(s.name,z.generation,s.legacy.generation);
  for(const v of s.legacy.timeline)line(z.age,yearsAt(v.month),v.tag,v.text);
  if(!s.legacy.timeline.length)line(z.empty);
  head(z.stats);line(z.peak,amount(s.legacy.peak));line(z.rank,s.work.peak);line(z.size,familySize(s));line(z.health,Math.round(s.stats.health*life.points)+'%');
  head(z.people);
  line(z.partner,s.relations.partner?.name??z.none);
  for(const v of [...s.relations.history].reverse())line(z.age,yearsAt(v.month),v.name,v.cause);
  const friends=s.relations.friends.filter(v=>v.closeness>=relations.friends.close).map(v=>v.name);
  line(z.friend,friends.join(', ')||z.none);line(z.children,s.family.children.map(v=>v.name).join(', ')||z.none);
  head(z.final);line(z.cause[e.cause],z.age,e.age);line(e.event);line(e.closing);
  add(z.newLife,()=>finish());if(e.heirs.length)add(z.heirs,choices);
 }
 if(e.review||!e.heirs.length)review();
 else{
  head(z.title+' '+s.name);line(e.opening);line(z.cause[e.cause],z.age,e.age,z.size,familySize(s),z.rank,s.work.peak);
  line(e.event);add(z.heirs,choices);add(z.review,review);
 }
 openDialog(panel);
}
