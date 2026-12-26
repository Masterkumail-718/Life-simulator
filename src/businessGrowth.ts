import {profile} from './data/enterprise';
import {storyState} from './firmStories';
import {succession} from './council';
import {books} from './accounts';
import {operationsState} from './operations';
import {expansionState} from './expansion';
import {growthRules as g,life,venture} from './config';
import {stages,growthText as x} from './data/businessStages';
import type {Firm} from './business';

export function stageState(){
 return {...storyState(),...succession(),...books(),...operationsState(),...expansionState(),stage:g.idea as number,stageProgress:0,complexity:0,profitRun:0,lossRun:0,customers:0,planned:false,tested:false,international:false,listed:false,handedOver:false};
}
export function restoreStage(f:Firm){
 if(!f.recent)Object.assign(f,storyState());
 if(!f.council)Object.assign(f,succession());
 if(!f.ledger)Object.assign(f,books());
 if(!f.items)Object.assign(f,operationsState());
 f.sites??=[];
 if(!f.changes)Object.assign(f,expansionState());
 if(!f.stage){
  const stage=f.size>=g.startup?g.multi:f.systems?g.established:f.staff.length?g.small:g.startup;
  Object.assign(f,stageState(),{stage,planned:true,tested:true});
 }
 const roles=profile(f.id).roles;
 f.staff.forEach((w,i)=>w.role??=i%roles.length);
 f.marketingCost??=0;f.restockCost??=0;
 f.closing??=f.cash;
 f.complexity=complexity(f);
 return f;
}
export const complexity=(f:Firm)=>f.stage===g.idea?0:Math.min(life.points,Math.round((f.stage-g.startup)*g.stageWeight+(f.size-1)*g.siteWeight+f.staff.length*g.staffWeight+Math.max(0,venture.levels-f.systems)*g.systemRelief));
export function requirements(f:Firm,unit:number){
 const target=g.thresholds[f.stage];
 if(!target)return [];
 const quality=f.staff.reduce((n,w)=>n+w.performance,0)/Math.max(1,f.staff.length);
 const actual=[f.size,f.profitRun,f.customers,f.systems,quality,f.rep,f.cash];
 const result=target.map((n,i)=>({label:x.requirements[i],value:actual[i],goal:i===target.length-1?n*unit:n})).filter(v=>v.goal);
 const gate=f.stage===g.national?f.international:f.stage===g.international?f.listed:f.stage===g.listed?f.handedOver:true;
 if(f.stage>=g.national)result.push({label:stages[f.stage][1],value:Number(gate),goal:1});
 return result;
}
export function progress(f:Firm,unit:number){
 if(f.stage===g.idea)return Math.floor(life.points*[f.planned,f.tested,!f.wait].filter(Boolean).length/3);
 const needs=requirements(f,unit);
 return needs.length?Math.floor(life.points*needs.reduce((sum,v)=>sum+Math.max(0,Math.min(1,v.value/v.goal)),0)/needs.length):life.points;
}
export function grow(f:Firm,unit:number){
 f.customers=Math.round(f.revenue/unit*g.customerScale);
 f.profitRun=f.profit>0?f.profitRun+1:0;
 f.lossRun=f.profit<0?f.lossRun+1:0;
 let message='';
 if(f.lossRun>=g.losses&&f.stage>g.startup){
  f.stage--;f.lossRun=0;message=x.down;
 }else if(f.stage<g.dynasty&&progress(f,unit)===life.points){
  f.stage++;message=x.up;
 }
 f.complexity=complexity(f);f.stageProgress=progress(f,unit);
 return message?message+' '+stages[f.stage-1][0]:'';
}
