import {storyRules as c,growthRules as g,clamp,life} from './config';
import {type Save,roll} from './life';
import type {Firm} from './business';
import {content,shared,stories as x} from './data/firmStories';
import {news} from './expansion';
import {chooseName} from './data/names/pools';
import {residence,format,rounded} from './money';
export const storyState=()=>({path:-1,taskMonth:-1,incident:'',recent:[] as string[]});
export function storyMonth(s:Save,f:Firm){
 if(f.incident){f.rep=clamp(f.rep-c.delay);return}
 if(roll(s)>=c.chance)return;
 const pool=[...content(f.id).events,...shared].filter(v=>v.stage<=f.stage&&v.stage>=f.stage-1&&!f.recent.includes(v.text));
 if(!pool.length){f.recent=[];return}
 const v=pool[Math.floor(roll(s)*pool.length)];
 const role=Math.floor(roll(s)*x.roles.length);
 const name=role===0&&f.staff.length?f.staff[Math.floor(roll(s)*f.staff.length)].name:chooseName(residence(s).namePool,'neutral',roll(s));
 const person=x.roles[role]+' '+name;
 f.recent.unshift(v.text);f.recent.length=Math.min(f.recent.length,c.window);
 f.incident=person+' '+x.problem+' '+v.text+'. '+x.impact;news(s,f,f.incident);
}
export function choices(s:Save,f:Firm,unit:number,row:(...v:(string|number)[])=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement){
 const {tasks,paths}=content(f.id),task=tasks[f.stage-1];
 if(f.incident){
  row(f.incident);
  x.answers.forEach((answer,i)=>{
   const cost=rounded(unit*c.response[i]),time=c.time[i];
   add([answer,format(s,cost),time+' '+x.time].join(' · '),()=>{
    f.cash=rounded(f.cash-cost);s.actionPoints.free-=time;f.rep=clamp(f.rep+c.reward);
    news(s,f,x.resolved+' · '+answer+' · '+f.incident);f.incident='';
   }).disabled=f.cash<cost||s.actionPoints.free<time;
  });
 }
 if(f.stage>=g.small){
  if(f.path<0)paths.forEach((v,i)=>add(x.choose+' · '+v,()=>{f.path=i;if(i===0)f.capacityBonus+=c.path;else if(i===1)f.rep=clamp(f.rep+c.path);else if(i===2)f.consistency=clamp(f.consistency+c.path);else f.mood=clamp(f.mood+c.path)}));
  else row(x.path,paths[f.path]);
 }
 if(f.taskMonth!==s.ageMonths){
  const cost=rounded(unit*c.task);
  row(x.task,task);
  add(x.approved+' · '+format(s,cost),()=>{f.taskMonth=s.ageMonths;f.cash=rounded(f.cash-cost);f.rep=clamp(f.rep+c.reward);f.consistency=clamp(f.consistency+c.reward);news(s,f,task+' · '+x.approved)}).disabled=f.cash<cost;
  add(x.defer,()=>{f.taskMonth=s.ageMonths;f.pressure=clamp(f.pressure+c.delay)});
 }
}
