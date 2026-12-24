import {helpRows} from './moneyHelp';
import {format} from './money';
import {workScreen} from './workScreen';
import {studentPanel,jobsPanel} from './studentScreen';
import {graduate,higher,summary} from './degree';
import {grad} from './data/student';
import {d} from './data/student';
import {pause} from './student';
import {button,element,dialog,openDialog} from './screens';
import {type Save,record} from './life';
import {uni as c,life,clamp,venture} from './config';
import {majors} from './data/majors';
import {u} from './data/university';
import {apply,select,waitlist,method,years,major,beginStudy,gap,budget,travelCost} from './university';

export function universityPanel(ui:HTMLElement,initial:Save,commit:(s:Save)=>void,done:()=>void){
 const s=structuredClone(initial),t=s.university,panel=dialog(ui,u.school,'teen-sheet');
 let founder=false;
 let view=t.mode==='choice'?'choice':'campus';
 panel.addEventListener('cancel',e=>e.preventDefault());
 panel.addEventListener('close',done);
 const line=(str:string)=>element('p','',str);
 const money=(n:number)=>format(s,n);
 function draw(){
  panel.replaceChildren();panel.scrollTop=0;
  const title=(str:string)=>panel.append(element('h2','',str));
  const add=(label:string,fn:()=>void,primary=false)=>{
   const btn=button(label,()=>{fn();commit(s);if(panel.open)draw()},primary?'button primary':'quiet-button');
   panel.append(btn);return btn;
  };
  const close=()=>panel.close();
  const toggle=(label:string,key:'abroad'|'private'|'family'|'grant'|'loan')=>add(label+' · '+(t[key]?u.yes:u.no),()=>t[key]=!t[key]);
  if(t.mode==='work'){workScreen(s,panel,commit,close,founder);return}
  if(t.mode==='graduate'){
   title(grad.title);for(const row of summary(s))panel.append(line(row.join(' · ')));
   add(u.next,()=>{graduate(s);close()},true);return;
  }
  if(t.notice){
   title(t.notice);
   if(t.notice===u.shortage){
    helpRows(s,add,v=>panel.append(line(v)));
    add(u.aid,()=>{const aid=Math.round(budget(s).short*c.costs.relief);t.balance+=aid;s.cash+=aid;s.money.lines.gifts+=aid;t.notice='';record(s,u.aid,['funding']);close()});
    add(u.cut,()=>{s.stats.happiness=clamp(s.stats.happiness-c.costs.gapMood);t.balance+=budget(s).short;s.cash+=budget(s).short;s.money.lines.gifts+=budget(s).short;t.notice='';record(s,u.cut,['funding']);close()});
   }else add(u.next,()=>t.notice='');
   return;
  }
  if(view==='choice'){
   title(u.title);
   if(t.paused)add(d.return,()=>{pause(s);close()},true);
   if(!t.paused&&s.degree){
    panel.append(line(grad.higher+' · '+grad.tracks[s.degree.track]));
    for(const option of higher(s))add(grad.tracks[option.key]+' · '+option.years+' '+u.years,()=>{
     t.track=option.key;t.major=s.degree!.major;t.abroad=false;t.private=false;t.scholarship=false;t.duration=option.years*life.monthsPerYear;view='fund';
    });
   }
   if(!t.paused)add(u.apply,()=>{t.track='bachelor';view='apply'},true);
   add(u.gap+' · '+money(travelCost(s)*life.monthsPerYear),()=>{gap(s);close()});
   add(u.work,()=>{t.mode='work';s.child.advanceRemaining=0},true);
   add(u.business,()=>{t.mode='work';s.child.advanceRemaining=0;founder=true}).disabled=s.ageMonths<venture.age*life.monthsPerYear;
   return;
  }
  if(view==='apply'){
   title(u.select);
   for(const o of t.applications){
    const m=majors.find(v=>v.key===o.key)!;
    panel.append(line([m.name,u.methods[method(s,m)],Math.round(o.score*life.points)+'%',u[o.result]].join(' · ')));
    if(o.result==='waitlisted')add(u.wait,()=>waitlist(s,o));
    else if(o.result!=='rejected')add(u.fund+' · '+m.name,()=>{if(select(s,o))view='fund'},true);
   }
   add(u.back,()=>view='choice');
   if(t.applications.length){
    add(u.retry,()=>{t.retakes++;t.applications=[];record(s,u.retaken,['admission'])});
    add(u.again,()=>t.applications=[]);
   }
   if(t.applications.length<c.maxApplications){
    toggle(u.abroad,'abroad');toggle(u.private,'private');
    for(const m of majors)add([m.name,years(s,m)+' '+u.years,u.methods[method(s,m)]].join(' · '),()=>apply(s,m));
   }
   return;
  }
  if(t.mode==='gap'){title(u.travel);panel.append(line(u.remaining+' · '+(t.duration-t.months)),line(money(t.gapPaid)));add(u.close,close);return}
  title(major(s).name);
  if(view==='campus'){

   const opened=Array.from(panel.querySelectorAll('details'),a=>a.open);
   studentPanel(s,panel,()=>{
    commit(s);draw();panel.querySelectorAll('details').forEach((v,i)=>v.open=opened[i]||i===selected);
   },()=>{commit(s);close()});
   let selected=-1;
   panel.querySelectorAll('details').forEach((v,i)=>v.ontoggle=()=>{if(v.open)selected=i});
   if(t.queue.length||t.houseDue)return;
  }
  const b=budget(s);
  panel.append(line(d.balance+' · '+money(t.balance)));
  panel.append(line(u.monthly+' · '+money(b.total)),line(u.tuition+' '+money(b.tuition)+' · '+u.living+' '+money(b.living)),
    line(u.income+' '+money(b.income)+' · '+u.short+' '+money(b.short)),line(u.debt+' '+money(s.debtTotal)+' · +'+money(b.borrow)));
  toggle(u.family,'family');toggle(u.grant,'grant').disabled=!b.eligible;toggle(u.loan,'loan');
  jobsPanel(s,add);
  if(view==='fund'){
   add(u.start,()=>{if(beginStudy(s,t.track==='bachelor'?undefined:t.duration/life.monthsPerYear))close()},true);add(u.back,()=>view=t.track==='bachelor'?'apply':'choice');
  }else add(u.close,close);
 }
 draw();openDialog(panel);
}
