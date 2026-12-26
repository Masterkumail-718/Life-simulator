import {catalog,words as x,groups,type Entry} from '../data/activities/catalog';
import {leisure as c,life,task05} from '../config';
import {type Save,yearsAt} from '../life';
import {format} from '../money';
import {available,people,play,price,lock,suitable,type Companion} from '../leisure';
import {tile} from './icons';
 const node=(tag:string,text:string)=>{const el=document.createElement(tag);el.textContent=text;return el};
export function chips(s:Save,e:Entry){
 const cost=price(s,e);
 return [cost?format(s,Math.abs(cost))+(cost<0?' ↑':''):x.free,yearsAt(s.ageMonths)>=task05.planner.unlockAge?e.ap+' '+x.ap:'',x.labels[groups[e.group][2]]].filter(Boolean).join(' · ');
}
export function leisure(panel:HTMLDialogElement,s:Save,key:string,update:(s:Save)=>void){
 const entry=catalog.find(e=>e.key===key);
 function action(parent:HTMLElement,e:Entry,label:string,p?:Companion){
  const reason=lock(s,e),b=document.createElement('button');b.className='quiet-button';b.disabled=!!reason;
  b.textContent=label+' · '+(reason||chips(s,e));
  b.onclick=()=>{
   const result=play(s,e,p);if(!result)return;
   panel.close();update(s);
   present(result,e.icon);
  };parent.append(b);
 }
 if(entry){
  panel.append(node('p',entry.desc));
  if(entry.companion!=='required')action(panel,entry,x.solo);
  for(const p of people(s))if(suitable(entry,p))action(panel,entry,entry.title+x.with+p.who.name,p);
  return true;
 }
 if(['family','partner','friends','children','classmates_colleagues'].includes(key)){
 const section=node('section','');section.className='together';
 for(const p of people(s).filter(v=>v.kind===key)){
 const options=catalog.filter(e=>suitable(e,p)&&available(s,e)).sort((a,b)=>Number(b.maxAge< c.ages.all[1])-Number(a.maxAge<c.ages.all[1])).slice(0,c.companions);
 if(!options.length)continue;
 const list=node('details','');list.append(node('summary',p.who.name));
 for(const e of options)action(list,e,e.title+x.with+p.who.name,p);
 section.append(list);
 }
 if(section.childElementCount){section.prepend(node('h3',x.together));panel.append(section)}
 }
 return false;
}

export function present(result:NonNullable<ReturnType<typeof play>>,icon:string){
   document.querySelector('.activity-result')?.remove();
   const box=node('button','');box.append(node('div',result.story));box.className='activity-result';box.setAttribute('role','status');
   for(const v of result.changes){const chip=node('span',(v.up?'↑ ':'↓ ')+v.text);chip.prepend(tile(icon));chip.className=v.up?'gain':'loss';box.append(chip)}
   document.body.append(box);box.onclick=()=>box.remove();setTimeout(()=>box.remove(),c.duration);
   if(!document.documentElement.classList.contains('reduce-motion'))document.querySelector('.vitals')?.animate([{opacity:.5},{opacity:1}],c.duration/4);
}
export function legacyResult(before:Save,after:Save,title:string){
 const changes:{up:boolean,text:string}[]=[];
 function compare<T extends Record<string,number>>(from:T,to:T,scale:number){
  for(const key in from){
   const delta=Number(((to[key]-from[key])*scale).toFixed(2));
   if(delta)changes.push({up:delta>0,text:key.replaceAll('_',' ')+' '+(delta>0?'+':'')+delta});
  }
 }
 compare(before.stats,after.stats,life.points);
 compare(before.skills,after.skills,1);
 compare(before.actionPoints,after.actionPoints,1);
 present({story:after.feed[0]?.text||title,changes},'tab_activities');
}
