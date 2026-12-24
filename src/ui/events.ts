import {tile} from './icons';
import {life,interfaceConfig} from '../config';
import {categoryFor,newsKeys,settingsCopy as x} from '../data/interface';
import type {LifeEvent,EventChoice} from '../data/events';
import {roll,type Save} from '../life';
let draw=0;
export function eventSeed(s:Save){draw=roll({...s})}
const last=new Map<string,number>();
export function art(event:LifeEvent){
 const kind=categoryFor([event.id,event.schoolOnly?'school':'',event.title]);
 const category=kind==='life'?'family':kind;
 const count=interfaceConfig.eventArtPerCategory;
 let n=Math.floor(draw*count)+1;
 if(n===last.get(category))n=n%count+1;
 last.set(category,n);
 const box=document.createElement('div');box.className='storyArt';box.style.setProperty('--tint','var(--'+category+')');
 const img=new Image();img.loading='lazy';img.alt='';img.onerror=()=>box.replaceChildren(tile(newsKeys[category]));
 img.src=import.meta.env.BASE_URL+'event-art/'+category+'_'+n+'.webp';box.append(img);return box;
}
type Effect={money?:number;hours?:number;stress?:number;risk?:boolean;energy?:number};
export function option(b:HTMLButtonElement,c:EventChoice){
 const data=c as EventChoice&{effects?:Effect[]};
 const rule=c.tuning?life.events[c.tuning] as {changes?:Effect}:undefined;
 const body=document.createElement('span');body.textContent=c.label;
 b.replaceChildren(tile(newsKeys[categoryFor([c.tuning||'',c.label])]),body);
 const chips=document.createElement('small');
 const used=new Set<string>();
 for(const effect of data.effects??(rule?.changes?[rule.changes]:[])){
  const chip=(key:string,title:string)=>{used.add(key);const node=document.createElement('span');node.append(tile(key),title);chips.append(node)};
  if(effect.money)chip('chip_money',x.money+' '+effect.money);
  if(effect.hours)chip('chip_time',x.time+' '+effect.hours);
  if(effect.stress&&effect.stress>0)chip('chip_stress',x.stress);
  if(effect.risk)chip('chip_risk',x.risk);
  if(effect.energy&&effect.energy<0)chip('energy',x.energy+' −'+Math.round(-effect.energy*life.points));
 }
 for(const [key,title] of [['chip_money',x.money],['chip_time',x.time]]){
  if(!used.has(key)&&rule?.changes){
   const chip=document.createElement('span');chip.append(tile(key),title+' 0');chips.append(chip);
  }
 }
 if(chips.childElementCount)body.append(chips);
}
