import {helpRows} from './moneyHelp';
import {moments,familyPanel,friendsPanel} from './homePanel';
import {element,button,dialog,openDialog} from './screens';
import {life,relations as c} from './config';
import {type Save} from './life';
import {r,orientations} from './data/relationships';
import {meet,available,accept,need,actTogether,ask,transition,type Route,type Action} from './relationships';
import {format,wage} from './money';
export function relationshipPanel(ui:HTMLElement,original:Save,commit:(s:Save)=>void,done:()=>void,automatic=false,celebrate=()=>{}){
 const panel=dialog(ui,r.title,'teen-sheet'),s=structuredClone(original),h=s.relations;
 panel.addEventListener('cancel',e=>e.preventDefault());panel.addEventListener('close',done);
 const line=(v:string)=>panel.append(element('p','',v));
 const percent=(v:number)=>Math.round(v*life.points)+'%';
 function draw(){
  panel.scrollTop=0;panel.replaceChildren(element('h2','',r.title));
  const add=(name:string,fn:()=>void,finish=false)=>{
   const b=button(name,()=>{const previous=h.card;fn();commit(s);if(!previous&&h.card){celebrate();panel.close();return}if(finish&&automatic)panel.close();else draw()},'quiet-button');panel.append(b);return b;
  };
  if(!automatic)helpRows(s,add,line,false);
  if(h.notice){line(h.notice);add(r.continue,()=>h.notice='',true);return}
  if(moments(s,add,line))return;
  const p=h.partner;
  if(h.need&&p){line([p.name,p.mood,p.need].join(' · '));add(r.listen,()=>need(s,true),true);add(r.space,()=>need(s,false),true);return}
  if(h.pending&&h.delay!==s.ageMonths){
   const v=h.pending;line([v.name,v.age,...v.traits,r.intro].join(' · '));add(r.accept,()=>accept(s,'yes'));
   if(v.route==='family')add(r.later,()=>accept(s,'later'));
   add(r.no,()=>accept(s,'no'));return;
  }
  panel.append(button(r.back,()=>panel.close()));
  if(h.discovered)line(r.orientation+' · '+orientations[h.orientation]);
  if(!p){
   line(r.single);
   for(const key of Object.keys(c.routes) as Route[])if(available(s,key))
    add(r.routes[key]+(key==='app'?' · '+format(s,wage(s)*c.appCost):''),()=>meet(s,key)).disabled=h.met===s.ageMonths||!!h.pending;
  }else{
   line([p.name,p.age,r.stages[p.stage],...p.traits].join(' · '));
   line([r.bond,percent(p.bond),r.trust,percent(p.trust),p.mood,p.need].join(' · '));
   familyPanel(s,add,line);
   if(p.stage==='met'||p.stage==='dating')add(r.more,()=>ask(s));
   for(const key of Object.keys(c.effects) as Action[]){
    if(['date','together','plan'].includes(key)&&p.stage!=='married')continue;
    add(r.actions[key],()=>actTogether(s,key)).disabled=h.acted===s.ageMonths;
   }
   if(p.stage!=='married')add(r.end,()=>transition(s,'ended',r.apart));
  }
  friendsPanel(s,add,line);
  if(h.history.length)line(r.history);
  h.history.forEach(v=>line([v.name,r.stages[v.stage],v.cause].join(' · ')));
 }
 draw();openDialog(panel);
}
