import {catalog,words as x,groups,type Entry} from '../data/activities/catalog';
import {leisure as c,task05} from '../config';
import {type Save,yearsAt} from '../life';
import {format} from '../money';
import {available,people,play,price,lock,suitable,type Companion} from '../leisure';
import {tile} from './icons';
export function chips(s:Save,e:Entry){
 const cost=price(s,e);
 return [cost?format(s,Math.abs(cost))+(cost<0?' ↑':''):x.free,yearsAt(s.ageMonths)>=task05.planner.unlockAge?e.ap+' '+x.ap:'',x.labels[groups[e.group][2]]].filter(Boolean).join(' · ');
}
export function leisure(panel:HTMLDialogElement,s:Save,key:string,update:(s:Save)=>void){
 const entry=catalog.find(e=>e.key===key);
 const node=(tag:string,text:string)=>{const el=document.createElement(tag);el.textContent=text;return el};
 function action(parent:HTMLElement,e:Entry,label:string,p?:Companion){
  const reason=lock(s,e),b=document.createElement('button');b.className='quiet-button';b.disabled=!!reason;
  b.textContent=label+' · '+(reason||chips(s,e));
  b.onclick=()=>{
   const result=play(s,e,p);if(!result)return;
   panel.close();update(s);
   document.querySelector('.activity-result')?.remove();
   const box=node('button',result.story);box.className='activity-result';box.setAttribute('role','status');
   for(const v of result.changes){const chip=node('span',(v.up?'↑ ':'↓ ')+v.text);chip.prepend(tile(e.icon));chip.className=v.up?'gain':'loss';box.append(chip)}
   document.body.append(box);box.onclick=()=>box.remove();setTimeout(()=>box.remove(),c.duration);
   if(!document.documentElement.classList.contains('reduce-motion'))document.querySelector('.vitals')?.animate([{opacity:.5},{opacity:1}],c.duration/4);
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
 const options=catalog.filter(e=>suitable(e,p)&&available(s,e)).slice(0,c.companions);
 if(!options.length)continue;
 const list=node('details','');list.append(node('summary',p.who.name));
 for(const e of options)action(list,e,e.title+x.with+p.who.name,p);
 section.append(list);
 }
 if(section.childElementCount){section.prepend(node('h3',x.together));panel.append(section)}
 }
 return false;
}
