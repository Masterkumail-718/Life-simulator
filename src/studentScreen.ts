import {format} from './money';
import {type Save,record,yearsAt} from './life';
import {element,button} from './screens';
import {uni as c,teens,life,clamp} from './config';
import {d,studentJobs,stories,societies} from './data/student';
import {words} from './data/teenLife';
import {u} from './data/university';
import {majors} from './data/majors';
import {years,budget} from './university';
import {club,house,contact,courses,pause,year,display,resolveStudent} from './student';
import {schedule} from './teen';
import {date,canDate} from './teenLife';
export function studentPanel(s:Save,panel:HTMLDialogElement,refresh:()=>void,exit:()=>void){
 const t=s.university;
 const line=(str:string)=>panel.append(element('p','',str));
 const add=(name:string,fn:()=>void,active=false)=>{
  const btn=button(name,()=>{fn();refresh()},active?'button primary':'quiet-button');panel.append(btn);return btn;
 };
 const close=(name:string,fn=()=>{})=>panel.append(button(name,()=>{fn();exit()},'button primary'));
 const key=t.queue[0];
 if(key){
  const project=key==='project'||key==='present',story=stories[Number(key)];
  line(key==='exam'?d.exam+' · '+d.term+' '+(t.termScores.length+1):project?key==='project'?d.team:d.present:story.prompt);
  const options=key==='exam'?d.examChoices:project?[d.lead,d.assist]:story.key==='cheating'?[d.honest,d.copy]:[d.talk,d.rest];
  options.forEach((v,i)=>close(v,()=>resolveStudent(s,i)));return;
 }
 if(t.houseDue){
  line(d.room);
  d.housing.forEach((v,i)=>{
   if(!i&&t.abroad)return;
   const price=budget({...s,university:{...t,housing:i}}).living;
   close(v+' · '+format(s,price),()=>house(s,i));
  });return;
 }
 line([d.year,year(s),d.grade,display(s,s.gpa),d.skip,Math.round(t.attendance*life.points)+'%'].join(' '));
 if(t.latest)line(t.latest);
 close(u.close);
 const group=(name:string,fn:()=>void)=>{
  const box=element('details','teen-section');box.append(element('summary','',name));panel.append(box);
  fn();while(box.nextSibling)box.append(box.nextSibling);
 };
 group(d.academics,()=>{
  t.courses.forEach((v,i)=>{
   const p=v.prof,on=t.focus.includes(i);
   line(v.name+' · '+v.grade+'%');line([p.name,p.trait,d.bond,Math.round(p.bond*life.points)+'%'].join(' · '));
   add(d.focus,()=>t.focus=on?t.focus.filter(j=>i!==j):[...t.focus,i],on).disabled=!on&&t.focus.length>=c.focus;
   add(d.advice,()=>{p.bond=clamp(p.bond+c.study.advice);p.last=s.ageMonths}).disabled=p.last===s.ageMonths;
  });
  add(d.miss,()=>{t.attendance=clamp(t.attendance-c.study.absence);t.missed=s.ageMonths;s.stats.energy=clamp(s.stats.energy+c.study.social)}).disabled=t.missed===s.ageMonths;
 });
 if(t.months%life.monthsPerYear<c.summer&&t.appliedYear!==year(s))add(d.intern,()=>{t.intern=true;t.appliedYear=year(s)});
 group(d.society,()=>{
  if(t.highlight)line(t.highlight);
  if(t.society>=0)add(d.leave+' · '+club(s,t.society),()=>{t.society=-1;schedule(s)});
  else societies.forEach((_,i)=>add(club(s,i),()=>{t.society=i;schedule(s);t.friends.push(contact(s));record(s,d.joined+' '+club(s,i),['society'])}));
 });
 group(d.people,()=>{
  const a=s.teen,age=yearsAt(s.ageMonths);
  for(const p of [...t.roommates,...t.friends]){
   line([p.name,p.trait,d.bond,Math.round(p.bond*life.points)+'%'].join(' · '));
   add(d.time,()=>{p.bond=clamp(p.bond+c.study.contact);p.last=s.ageMonths}).disabled=p.last===s.ageMonths;
  }
  if(a.stage<0||a.stage===3){
   for(const route of [d.meet,d.friends])add(route,()=>{
    const p=contact(s);
    if(route===d.friends){
     const old=s.people.find(v=>v.schoolSocial?.bonded||v.id==='friend');
     if(old)old.closeness=clamp(old.closeness+c.study.contact);
    }
    t.friends.push(p);date(s,'notice',p);record(s,route+' · '+p.name,['dating']);
   });
  }else if(canDate(age,age+a.peerAge)){
   line(a.partner+' · '+words.stages[a.stage]);
   if(a.lastDate!==s.ageMonths)add(words.talk,()=>date(s,'talk'));
   if(!a.stage&&a.talks)add(words.ask,()=>date(s,'ask'));
   if(a.stage===1&&a.talks>=teens.social.steady)add(words.steady,()=>date(s,'steady'));
   if(a.stage>0)add(words.end,()=>date(s,'end'));
  }
 });
 if(t.track==='bachelor')group(d.switch,()=>majors.filter(m=>m.key!==t.major&&m.minTier<=s.teen.eligibility).forEach(m=>add(m.name,()=>{
  record(s,d.switch+' · '+m.name,['study']);t.major=m.key;t.months=0;t.termScores=[];t.best='';t.top=-1;t.duration=years(s,m)*life.monthsPerYear;s.gpa=0;courses(s);
 })));
 close(d.drop,()=>pause(s));
}
export function jobsPanel(s:Save,add:(label:string,fn:()=>void,active?:boolean)=>HTMLButtonElement){
 const t=s.university;
 if(t.job>=0)add(d.jobOff+' · '+studentJobs[t.job][0],()=>{t.job=-1;schedule(s)});
 else studentJobs.forEach(([name],i)=>add(name+' · '+c.costs.jobHours+'h',()=>{t.job=i;schedule(s)}));
}
