import {extra as extras} from './data/worldEvents';
import {introduce} from './sim/features';
import {b as firmLabels} from './data/businessTypes';
import {ventures} from './businessPanel';
import {type Save} from './life';
import {button,element} from './screens';
import {byKey,labels as x,titles,type Career} from './data/careers';
import {listings,interview,hire,locations,title,act,type Action} from './work';
import {pay,format} from './money';
import {laterOptions} from './laterPanel';
import {stories,w} from './data/workStories';
import {words} from './data/teenLife';
import {date} from './teenLife';
import {respond,replies} from './workLife';
import {life,work as c,teens,clamp} from './config';
export function workScreen(s:Save,panel:HTMLDialogElement,commit:(s:Save)=>void,done:()=>void,founder=false){
 const business=ventures(s,panel,founder);
 const t=s.work;
 let search=!t.job,applying:Career|undefined;
 const currency=(v:number)=>format(s,v);
 const text=(v:string)=>panel.append(element('p','',v));
 function draw(){
  panel.replaceChildren(element('h2','',x.career));panel.scrollTop=0;
  const add=(name:string,fn:()=>void,primary=false)=>{
   const b=button(name,()=>{fn();commit(s);if(panel.open)draw()},primary?'button primary':'quiet-button');
   panel.append(b);if(name===firmLabels.start)introduce(b,s.featureSeen,'founder');return b;
  };
  const close=()=>{commit(s);done()};
  if(s.teen.notice){text(s.teen.notice);add(x.next,()=>s.teen.notice='');return}
  if(t.story>=0){
   const event=stories[t.story];text(event.prompt);
   replies(event.key).forEach((v,i)=>add(v,()=>{respond(s,i===0);close()}));return;
  }
  if(t.notice){text(t.notice);add(x.next,()=>{t.notice='';close()},true);return}
  if(t.prison){
   text([w.sentence,w.prison,t.prison,w.months].join(' · '));add(x.close,close);return;
  }
  if(t.offer){
   const role=byKey[t.offer];text(x.recruit+' · '+title(s,role)+' · '+currency(pay(s,role)));
   add(x.accept,()=>{hire(s,role);close()},true);add(x.pass,()=>{t.offer='';close()});return;
  }
  if(applying){
   text(title(s,applying));text(x.interview);
   x.answers.forEach((v,i)=>add(v,()=>{search=!interview(s,applying!,i);applying=undefined}));
   add(x.back,()=>applying=undefined);return;
  }
  if(business(text,add))return;
  const j=t.job,b=t.statement;
  if(j){
   const r=byKey[j.key];
   text([title(s,r),titles[r.ranks[j.rank]],j.city].join(' · '));
   text([x.pay,currency(pay(s,r,j.rank,j.raise)),r.hours,x.hours].join(' · '));
   text([x.performance,Math.round(j.performance*life.points)+'%',x.trends[j.trend+1],x.skillNames[r.skill],Math.round(s.skills[r.skill])].join(' '));
  }
  text([x.cash,currency(s.cash),x.balance,currency(b.delta)].join(' · '));
  text([x.income,currency(b.net),x.tax,currency(b.withheld),x.living,currency(b.living),x.debt,currency(b.repayment)].join(' · '));
  if(s.extra.followers)text(extras.followers+' · '+s.extra.followers);
  if(s.extra.era&&!t.gig)add(extras.jobs[s.extra.era],()=>{t.gig=Math.round(pay(s,byKey['streamer'])*s.extra.era/life.monthsPerYear)});
  if(t.fame||t.media)text([w.fame,Math.round(t.fame),w.media,currency(t.media)].join(' · '));
  if(t.gig)text(w.gig+' · '+currency(t.gig));
  if(t.criminalRecord)text(w.record+' · '+t.criminalRecord);
  if(j&&byKey[j.key].illegal)text(w.heat+' · '+Math.round(t.heat*life.points)+'%');
  add(x.close,close);
  laterOptions(s,text,add);
  if(t.prison||s.later.retired)search=false;
  if(search){
   text(x.hunt+' · '+s.country.name);
   const places=locations(s);
   add(x.where+' · '+places[t.city],()=>{t.city=(t.city+1)%places.length;t.marketMonth=-1});
   const list=listings(s);
   for(const r of list)add((r.illegal?w.criminal+' · ':'')+title(s,r)+' · '+currency(pay(s,r))+' · '+r.hours+' '+x.hours,()=>applying=r).disabled=t.tried.includes(r.key);
   if(list.every(r=>t.tried.includes(r.key)))text(x.empty);

   if(j)add(x.back,()=>search=false);
   else add(x.study,()=>{s.university.mode='choice';close()});
  }else if(j){
   text(t.action?x.action+' · '+x.actions[t.action]:w.actions);
   for(const a of Object.keys(x.actions) as Action[]){
    const label=a==='apply'?x.hunt+' · '+x.actions[a]:x.actions[a];
    add(label,()=>{act(s,a);search=a==='apply'||a==='quit'}).disabled=t.acted===s.ageMonths&&!(a==='apply'&&t.action==='apply');
   }
  }
  if(j&&!search){
   const a=s.teen;
   text(w.team);
   j.staff.forEach((person,i)=>{
    const label=!i?w.boss:person.bond>=c.team.friend?w.friend:person.bond<=c.team.rival?w.rival:w.peer;
    text([label,person.name,person.trait,w.bond,Math.round(person.bond*life.points)+'%'].join(' · '));
    add(w.chat,()=>{
     person.bond=clamp(person.bond+c.team.network);person.last=s.ageMonths;
     if(person.bond>=c.team.friend)t.contacts=clamp(t.contacts+c.team.network);
    }).disabled=person.last===s.ageMonths;
    if(i&&person.bond>=c.team.friend&&(a.stage<0||a.stage===3))add(w.date,()=>date(s,'notice',person));
   });
   if(a.stage>=0&&a.stage<3){
    text(a.partner+' · '+words.stages[a.stage]);
    if(a.lastDate!==s.ageMonths)add(words.talk,()=>date(s,'talk'));
    if(a.stage===0&&a.talks)add(words.ask,()=>date(s,'ask'));
    if(a.stage===1&&a.talks>=teens.social.steady)add(words.steady,()=>date(s,'steady'));
    if(a.stage>0)add(words.end,()=>date(s,'end'));
   }
  }
  if(t.history.length)text(x.history);
  for(const item of t.history.slice().reverse())text([byKey[item.key].name,titles[byKey[item.key].ranks[item.rank]],item.city,item.from+'–'+item.to,item.reason].join(' · '));
 }
 draw();
}
