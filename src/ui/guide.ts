import {jobCopy,professions} from '../data/professions';
import {qualificationRules as c,life,task05} from '../config';
import type {Save} from '../life';
import {programs,guide as x,kinds,type Course} from '../data/programs';
import {careers,fields,type Career} from '../data/careers';
import {disciplines,earned,routes,rankGates,type Gate} from '../data/requirements';
import {enrollCourse,chances,fee,options} from '../training';
import {format} from '../money';
import {endJob} from '../work';
import {skillLabels,type SkillId} from '../data/skills';
const title=(g:Gate)=>[kinds[g.kind],programs[g.key]?.name??(g.key===g.kind?'':g.key.replaceAll('_',' ')),g.subjects?.join(' / '),g.min!==1||g.kind==='experience'?g.min:''].filter(Boolean).join(' · ');
export function near(s:Save,line:(v:string)=>void){
 const close=careers.flatMap(r=>{
 const remaining=routes(r).map(route=>route.filter(g=>!earned(s,g))).sort((a,b)=>a.length-b.length)[0];
 return remaining.length===1?[r.name+' · '+title(remaining[0])]:[];
 });
 if(close.length){line(x.near);close.slice(0,c.near).forEach(line)}
}
export function guidePanel(s:Save,panel:HTMLElement,line:(v:string)=>void,add:(name:string,fn:()=>void)=>HTMLButtonElement){
 const t=s.work.training,active=programs[t.course],fmt=(n:number)=>format(s,n);
 const group=(name:string,container:HTMLElement=panel)=>{
 const d=document.createElement('details'),head=document.createElement('summary');head.textContent=name;d.append(head);container.append(d);return d;
 };
 const earnedCourses=Object.entries(t.earned).filter(([key,end])=>programs[key]&&end>s.ageMonths);
 if(earnedCourses.length){const box=group(jobCopy.earned);for(const [key,end] of earnedCourses)paragraph(box,programs[key].name+(programs[key].renewal?' · '+(end-s.ageMonths)+' '+x.months:''))}
 if(t.notice)line(t.notice);
 add(x.fund[t.funding],()=>t.funding=(t.funding+1)%x.fund.length);
 if(s.work.job)add(x.pause,()=>endJob(s,x.pause));
 if(active){
 line([active.name,t.elapsed+'/'+active.months,x.months,x.fee,fmt(fee(s,active)),x.hours,s.planner.hours.study].join(' · '));
 add(x.stop,()=>{t.course='';t.elapsed=0;t.notice=''});
 }
 function paragraph(d:HTMLElement,value:string){const p=document.createElement('p');p.textContent=value;d.append(p)};
 function course(d:HTMLElement,v:Course){
 const remaining=v.months-(active===v?t.elapsed:0);
 const time=s.work.job||s.planner.hours.study<c.fullHours?remaining*2:remaining;
 const specialty=v.kind==='specialization'?careers.filter(r=>disciplines[r.key]&&v.base?.subjects?.includes(disciplines[r.key])).map(r=>r.name).join(', '):'';
 const detail=[v.name,time>=life.monthsPerYear?(time/life.monthsPerYear).toFixed(1)+' '+x.years:time+' '+x.months,specialty?x.path+' · '+specialty:'',fmt(remaining*fee(s,v)),x.pass+' '+Math.round(chances(s,v)*life.points)+'%',v.paid?x.apprentice:'',v.renewal?x.valid+' '+v.renewal+' '+x.months:''].filter(Boolean).join(' · ');
 if(v.base&&!earned(s,v.base)){
 paragraph(d,detail+' · '+x.blocked+' · '+title(v.base));
 for(const prev of options(v.base))course(d,prev);
 }else{
 const b=add((active===v?x.current:x.start)+' · '+detail,()=>enrollCourse(s,v));
 b.disabled=!!active||s.university.mode==='study'||t.last===s.ageMonths||t.earned[v.key]>s.ageMonths;d.append(b);
 }
 }
 function step(d:HTMLElement,g:Gate,r:Career){
 const done=earned(s,g),list=options(g);
 paragraph(d,(done?x.ok:list.includes(active)?x.current:x.missing)+' · '+title(g));
 if(done)return;
 for(const v of list)course(d,v);
 if(['skill','audience','portfolio','contacts'].includes(g.kind)){
 const key=g.kind==='skill'?g.key as SkillId:r.skill;
 const label=g.kind==='skill'?x.skills+' '+skillLabels[key]:g.kind==='contacts'?x.team:g.kind==='audience'?x.audience:x.portfolio;
 const b=add(label,()=>{
 if(t.last===s.ageMonths)return;
 t.last=s.ageMonths;s.skills[key]=Math.min(life.points,s.skills[key]+c.practice);
 if(g.kind==='contacts')s.work.contacts++;
 if(g.kind==='audience')s.extra.followers+=c.following;
 if(g.kind==='portfolio')t.portfolio[r.key]=(t.portfolio[r.key]??0)+1;
 s.work.marketMonth=-1;
 });b.disabled=t.last===s.ageMonths;d.append(b);
 }
 }
 for(const field of fields){
 const parent=group(field);parent.ontoggle=()=>{
 if(!parent.open||parent.childElementCount>1)return;
 for(const role of careers.filter(v=>v.field===field)){
 const d=group(role.name,parent);
 d.ontoggle=()=>{
 if(!d.open||d.childElementCount>1)return;
 routes(role).forEach((route,i)=>{
 const todo=new Set<Course>();
 function plan(g:Gate){
  if(earned(s,g))return;
  const choices=options(g);
  const next=choices.find(v=>v===active)??choices.sort((a,b)=>a.rate*a.months-b.rate*b.months)[0];
  if(!next||todo.has(next))return;
  if(next.base)plan(next.base);
  todo.add(next);
 }
 route.forEach(plan);
 const courses=[...todo],left=(v:Course)=>v.months-(active===v?t.elapsed:0);
 const months=courses.reduce((sum,v)=>sum+left(v),0)*(s.work.job||s.planner.hours.study<c.fullHours?2:1);
 const total=courses.reduce((sum,v)=>sum+left(v)*fee(s,v),0);
 paragraph(d,[x.route+' '+(i+1),months?x.study+' · '+(months/life.monthsPerYear).toFixed(2)+' '+x.years:'',months?x.cost+' · '+fmt(total):''].filter(Boolean).join(' · '));
 route.forEach(g=>step(d,g,role))
 });
 const ranks=group(x.path,d);
 role.ranks.slice(1).forEach((name,i)=>{paragraph(ranks,professions[role.key]?.paths[0].ranks[i+1]??name);rankGates(role,i+1).forEach(g=>step(ranks,g,role))});
 };
 }
 };
 }
 const directory=group(x.course);
 directory.ontoggle=()=>{
 if(!directory.open||directory.childElementCount>1)return;
 for(const kind of new Set(Object.values(programs).map(v=>v.kind))){
 const d=group(kinds[kind],directory);
 d.ontoggle=()=>{if(d.open&&d.childElementCount===1)for(const v of Object.values(programs))if(v.kind===kind)course(d,v)};
 }
 };
}
