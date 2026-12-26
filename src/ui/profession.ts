import {type Save} from '../life';
import {professionRules as c,life} from '../config';
import {professions,jobCopy as x} from '../data/professions';
import {rankTitle,perform,chance,respond} from '../profession';
import {wage,format,rounded} from '../money';
import {present} from './leisure';
import {routes,earned} from '../data/requirements';
import {byKey} from '../data/careers';
export function taskGrid(s:Save,action:(label:string,key:string,fn:()=>void)=>HTMLButtonElement,update:()=>void){
 const j=s.work.job;if(!j)return false;
 const v=professions[j.key];if(!v)return false;
 const r=v.rules;
 v.tasks.forEach(([name,desc],i)=>{
  if(j.rank<r.rank[i]||j.expertise[r.skill[i]]<r.need[i])return;
  const b=action(name+' · '+c.ap+' '+x.time,v.scene,()=>{
   const result=perform(s,i);if(!result)return;
   update();present({story:result.story,changes:result.changes.filter(([,n])=>n).map(([k,n])=>({up:n>0,text:k+' '+(n>0?'+':'')+rounded(n)}))},v.scene);
  });
  b.title=[desc,v.skills[r.skill[i]],x.chance,Math.round(chance(s,j,i)*life.points)+'%',x.risk,r.risk[i]*life.points+'%'].join(' · ');
  const details=document.createElement('small');
  details.style.display='block';
  details.textContent=[b.title,v.tasks[i][2]].join(' · ');
  b.append(details);
  b.disabled=s.work.acted===s.ageMonths||s.actionPoints.free<c.ap;
 });
 return true;
}
export function professionView(s:Save,key:string,line:(v:string)=>void,add:(v:string,fn:()=>void)=>HTMLButtonElement){
 const j=s.work.job;if(!j)return;
 const v=professions[j.key],r=v.rules;
 line(rankTitle(j));
 if(key==='job_event'&&j.decision>=0){
 const [text,free,paid]=v.events[j.decision],cost=rounded(wage(s)*c.fee);
 line(j.speaker+' · '+text);
 add(free+' · '+c.ap+' '+x.time,()=>respond(s,false)).disabled=s.actionPoints.free<c.ap;
 add(paid+' · '+format(s,cost),()=>respond(s,true)).disabled=s.cash<cost;
 }else if(key==='job_path'){
 v.paths.forEach((p,i)=>{
 line(p.name);p.ranks.forEach((rank,n)=>line([rank,r.multipliers[n]*r.paths[i]+'×',v.skills[p.skill],r.gates[n]].join(' · ')));
 add((i===j.branch?x.active:x.branch)+' · '+p.name,()=>{j.branch=i;j.switchAt=s.ageMonths+c.switchMonths}).disabled=i===j.branch||j.switchAt>s.ageMonths||j.expertise[p.skill]<r.gates[j.rank];
 });
 }else if(key==='job_people'){
 line([v.workplace,v.clients,v.rhythm,v.culture].join(' · '));j.staff.forEach(w=>line(w.name+' · '+w.trait));line(v.perk);line(v.retirement);
 }else if(key==='job_skills')v.skills.forEach((name,i)=>line(name+' · '+rounded(j.expertise[i])));
 else if(key==='job_requirements')routes(byKey[j.key]).forEach((path,i)=>{line(x.base+' '+(i+1));path.forEach(g=>line([earned(s,g)?'✓':'○',g.key,g.subjects?.join(' / ')||g.min].join(' · ')))});
 else if(key==='job_history')s.work.history.forEach(h=>line([byKey[h.key]?.name,h.city,h.reason].join(' · ')));
}
