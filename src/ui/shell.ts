import {catalog,groups as activityGroups} from '../data/activities/catalog';
import {type Save,yearsAt} from '../life';
import {automaticChild} from '../childhood';
import {finance,task05,life} from '../config';
import {format} from '../money';
import {tabs,copy} from '../data/interface';
import {rows,summary,type Tab,type Actions} from './rows';
import {dashboard} from './cards';
import {tile} from './icons';
import {totalFixedHours} from '../sim/planner';
function node<K extends keyof HTMLElementTagNameMap>(tag:K,cls='',text=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;
}
function btn(label:string,run:()=>void,cls=''){
 const b=node('button',cls);b.ariaLabel=label;b.onclick=run;return b;
}
let active:Tab='life',owner:number|undefined;
const storageKey='life.ui.theme';
export function theme(value?:string){
 let mode=value||'system';
 try{if(value)localStorage.setItem(storageKey,value);else mode=localStorage.getItem(storageKey)||mode}catch{}
 document.documentElement.dataset.theme=mode==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):mode;
 return mode;
}
theme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>theme());
export function shell(page:HTMLElement,parts:HTMLElement[],actions:Actions,age:(month:number)=>string){
 const [,journal,advance,baby,controls,unit,notice]=parts;
 const top=node('header','slim'),portrait=btn(copy.me,actions.me,'portrait'),photo=new Image();
 photo.src=import.meta.env.BASE_URL+'assets/ui/life_portrait.png';photo.alt='';photo.onerror=()=>photo.hidden=true;
 const info=node('span'),vitals=node('div','vitals'),ring=btn(copy.planner,actions.planner,'ring'),gear=btn(copy.settings,actions.settings);
 portrait.append(photo,info);gear.append(tile('settings'));top.append(portrait,vitals,ring,gear);
 const dock=node('nav','dock'),scroll=node('section','topics scroll-area'),float=node('div','float'),home=node('div','homeFeed');
 journal.querySelector('header')?.remove();
 home.append(journal);float.append(controls,baby,advance,unit);
 page.className='paper-shell';page.replaceChildren(top,notice,home,scroll,float,dock);
 const folded=new Set<string>(),seen=new Set<string>(),pulsed=new Set<string>();
 function render(s:Save){
  if(owner!==s.seed){owner=s.seed;active='life'}
  const ageNow=yearsAt(s.ageMonths),babyMode=automaticChild(s);
  info.replaceChildren(node('strong','',s.name),node('small','',age(s.ageMonths)));
  const progress=node('progress');progress.max=1;progress.value=s.stats.energy;
  vitals.replaceChildren(node('small','',copy.energy+' '+Math.round(s.stats.energy*life.points)),progress);
  vitals.firstElementChild?.prepend(tile('energy'));
  if(ageNow>=finance.unlock)vitals.append(node('strong','',format(s,ageNow<finance.adult?s.teen.money:s.cash)));
  ring.hidden=ageNow<task05.planner.unlockAge;ring.style.setProperty('--fixed',totalFixedHours(s.planner.fixedBlocks)/task05.planner.hoursPerDay+'turn');ring.textContent=String(task05.planner.hoursPerDay);
  unit.replaceChildren(tile('toggle_time'),document.createTextNode(s.timeScale==='year'?'Year':'Month'));advance.replaceChildren(tile('age_up'),node('span','','AGE UP'));
  float.classList.toggle('infant',babyMode);home.hidden=active!=='life';scroll.hidden=!home.hidden;
  const available=rows.filter(r=>r.unlocked(s)),id=(k:string)=>'life.row.'+s.seed+'.'+k;
  const fresh=(k:string)=>{try{return !seen.has(k)&&!localStorage.getItem(id(k))}catch{return !seen.has(k)}};
  dock.replaceChildren();
  for(const tab of Object.keys(tabs) as Tab[]){
   const b=btn(tabs[tab],()=>{active=tab;render(s);scroll.scrollTop=0});
   b.append(tile('tab_'+tab),node('span','',tabs[tab]));b.ariaPressed=String(active===tab);
   if(available.some(r=>r.tab===tab&&(fresh(r.key)||r.badge(s))))b.classList.add('dot');
   dock.append(b);
  }
  if(!home.hidden)return;
  const card=node('article','summaryCard');card.append(node('h2','',tabs[active]),node('p','',summary(s,active)));scroll.replaceChildren(card);dashboard(s,active,card,actions);
  const groups=new Map<string,HTMLElement>();
  for(const row of available.filter(r=>r.tab===active)){
   let parent:HTMLElement=scroll;
   if(row.group){
    if(!groups.has(row.group)){
     const d=node('details','rowGroup');d.open=!folded.has(row.group);d.append(node('summary','',row.group));
     d.ontoggle=()=>{if(d.isConnected){if(d.open)folded.delete(row.group);else folded.add(row.group)}};
     groups.set(row.group,d);scroll.append(d);
    }
    parent=groups.get(row.group)!;
   }
   const b=btn(row.title,()=>{seen.add(row.key);try{localStorage.setItem(id(row.key),'1')}catch{}render(s);row.open(actions,s)},'topic');
   const body=node('span','topic-body');body.append(node('strong','',row.title),node('small','',row.description(s)));
   if(row.key.startsWith('act_'))body.insertBefore(node('small','',activityGroups[catalog.find(e=>e.key===row.key)!.group][3]),body.lastChild);
   b.append(tile(row.icon,row.category),body);
   const badge=fresh(row.key)?copy.fresh:row.badge(s);
   if(badge){
    b.append(node('span',pulsed.has(row.key)?'badge':'badge first',badge));
    pulsed.add(row.key);
   }
   b.append(node('span','arrow',copy.next));parent.append(b);
  }
  if(scroll.children.length===1&&!summary(s,active))scroll.append(node('p','',copy.empty));
 }
 return render;
}
