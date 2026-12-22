import {type Save} from './life';
import {button,element} from './screens';
import {byKey,labels as x,titles,type Career} from './data/careers';
import {listings,interview,hire,locations,title,act,type Action} from './work';
import {pay} from './money';
import {life} from './config';
export function workScreen(s:Save,panel:HTMLDialogElement,commit:(s:Save)=>void,done:()=>void){
 const t=s.work;
 let search=!t.job,applying:Career|undefined;
 const currency=(v:number)=>Math.round(v).toLocaleString()+' '+s.country.currency.code;
 const text=(v:string)=>panel.append(element('p','',v));
 function draw(){
  panel.replaceChildren(element('h2','',x.career));panel.scrollTop=0;
  const add=(name:string,fn:()=>void,primary=false)=>{
   const b=button(name,()=>{fn();commit(s);if(panel.open)draw()},primary?'button primary':'quiet-button');
   panel.append(b);return b;
  };
  const close=()=>{commit(s);done()};
  if(t.notice){text(t.notice);add(x.next,()=>{t.notice='';close()},true);return}
  if(t.offer){
   const role=byKey[t.offer];text(x.recruit+' · '+title(s,role)+' · '+currency(pay(s,role)));
   add(x.accept,()=>{hire(s,role);close()},true);add(x.pass,()=>{t.offer='';close()});return;
  }
  if(applying){
   text(title(s,applying));text(x.interview);
   x.answers.forEach((v,i)=>add(v,()=>{search=!interview(s,applying!,i);applying=undefined}));
   add(x.back,()=>applying=undefined);return;
  }
  const j=t.job,b=t.statement;
  if(j){
   const r=byKey[j.key];
   text([title(s,r),titles[r.ranks[j.rank]],j.city].join(' · '));
   text([x.pay,currency(pay(s,r,j.rank,j.raise)),r.hours,x.hours].join(' · '));
   text([x.performance,Math.round(j.performance*life.points)+'%',x.trends[j.trend+1],x.skillNames[r.skill],Math.round(s.skills[r.skill])].join(' '));
  }
  text([x.cash,currency(s.cash),x.balance,currency(b.delta)].join(' · '));
  text([x.income,currency(b.net),x.tax,currency(b.withheld),x.living,currency(b.living),x.debt,currency(b.repayment)].join(' · '));
  add(x.close,close);
  if(search){
   text(x.hunt+' · '+s.country.name);
   const places=locations(s);
   add(x.where+' · '+places[t.city],()=>{t.city=(t.city+1)%places.length;t.marketMonth=-1});
   const list=listings(s);
   for(const r of list)add(title(s,r)+' · '+currency(pay(s,r))+' · '+r.hours+' '+x.hours,()=>applying=r).disabled=t.tried.includes(r.key);
   if(list.every(r=>t.tried.includes(r.key)))text(x.empty);
   if(j)add(x.back,()=>search=false);
   else add(x.study,()=>{s.university.mode='choice';close()});
  }else if(j){
   text(x.action+' · '+(t.action?x.actions[t.action]:x.actions.apply));
   for(const a of Object.keys(x.actions) as Action[]){
    const label=a==='apply'?x.hunt+' · '+x.actions[a]:x.actions[a];
    add(label,()=>{act(s,a);search=a==='apply'||a==='quit'}).disabled=t.acted===s.ageMonths&&!(a==='apply'&&t.action==='apply');
   }
  }
  if(t.history.length)text(x.history);
  for(const item of t.history.slice().reverse())text([byKey[item.key].name,titles[byKey[item.key].ranks[item.rank]],item.city,item.from+'–'+item.to,item.reason].join(' · '));
 }
 draw();
}
