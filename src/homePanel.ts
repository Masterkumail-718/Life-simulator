import {type Save,yearsAt} from './life';
import {life,relations as c} from './config';
import {b,stories,traditions} from './data/marriage';
import {r} from './data/relationships';
import {fields} from './data/careers';
import {format,residence,wage} from './money';
import {transition} from './relationships';
import {canMarry,contact,counsel,divorceCost,friend,legal,propose,resolveHome,separate,wedding,weddingCost} from './household';
type Add=(label:string,fn:()=>void,finish?:boolean)=>HTMLButtonElement;
type Line=(str:string)=>void;
const percent=(n:number)=>Math.round(n*life.points)+'%';
export function moments(s:Save,add:Add,line:Line){
 const h=s.relations,p=h.partner;
 if(h.card){line(b.day);line(h.card);add(r.continue,()=>h.card='',true);return true}
 if(h.proposal&&p){
  line(p.name+' · '+b.offered);add(b.yes,()=>propose(s),true);add(b.later,()=>propose(s,false),true);return true;
 }
 if(h.problem){
  line(h.problem);const v=stories[h.story],betrayal=v?.key==='betrayal',personal=p&&(!v||v.stages.length);
  if(betrayal)line(b.harm);
  add(personal?betrayal?b.forgive:b.talk:b.help,()=>resolveHome(s,true),true);
  add(personal?b.confront:b.decline,()=>resolveHome(s,false),true);
  if(personal){
   add(b.counsel+' · '+format(s,wage(s)*c.marriage.counsel)+' · '+c.marriage.session+'h',()=>counsel(s),true);
   if(p.stage==='married')add(h.separated?b.reconcile:b.break,()=>separate(s),true);
   add(p.stage==='married'?b.divorce+' · '+format(s,divorceCost(s)):b.leave,()=>transition(s,'ended',b.leave),true);
  }
  return true;
 }
 if(p&&h.planning){
  const q=weddingCost(s),styles=traditions[residence(s).schoolTemplate];
  line(legal(s)?b.wedding:b.commitment);if(!legal(s))line(b.limited);
  add(b.size[h.size],()=>h.size=(h.size+1)%b.size.length);
  add(styles[h.style],()=>h.style=(h.style+1)%styles.length);
  add(b.fund[h.fund],()=>h.fund=(h.fund+1)%b.fund.length);
  line(b.price+' · '+format(s,q.total)+' · '+b.pay+' · '+format(s,q.due));
  add(b.vows,()=>{wedding(s)});add(b.back,()=>h.planning=false);return true;
 }
 return false;
}
import {knownRelatives} from './relationships';
export function familyPanel(s:Save,add:Add,line:Line){
 const h=s.relations,p=h.partner;if(!p)return;
 line([fields[p.field],format(s,p.income),p.country,p.values].join(' · '));
 if(p.stage==='partner'&&canMarry(s))add(b.propose,()=>propose(s));
 if(p.stage==='engaged')add(legal(s)?b.wedding:b.commitment,()=>h.planning=true);
 if((p.stage==='partner'||p.stage==='engaged'||p.stage==='married')&&yearsAt(s.ageMonths)>=c.adult){
  if(!h.living&&!h.separated)add(b.move,()=>h.living=true);
  if(h.living){
   line([b.home,h.joint?b.joint:b.separate,b.fair,percent(h.fairness)].join(' · '));
   add(h.joint?b.separateMoney:b.join,()=>h.joint=!h.joint);
   add(h.nearby?b.underRoof:b.nearby,()=>h.nearby=!h.nearby);
  }
  if(p.stage==='married'){
   line(h.rights.marriage?b.legal:b.limited);
   add(h.separated?b.reconcile:b.break,()=>separate(s));
   add(b.problem,()=>h.problem=b.checkText);
   add((h.rights.marriage?b.divorce:b.dissolve)+' · '+format(s,divorceCost(s)),()=>transition(s,'ended',b.divorce));
  }
  line(b.family+' · '+(h.nearby?b.nearby:b.underRoof));
 }
 if(p.stage!=='met'){
  knownRelatives(p).forEach(v=>line([v.role,v.name,percent(v.bond)].join(' · ')));
  const next=p.inLaws.find(v=>!v.met);
  if(next)add('Meet '+p.name+'’s '+next.role.toLowerCase(),()=>{next.met=true});
 }
}
export function friendsPanel(s:Save,add:Add,line:Line){
 const h=s.relations;
 line(b.friends);
 add(b.newFriend,()=>{friend(s);h.socialMonth=s.ageMonths}).disabled=h.socialMonth===s.ageMonths;
 for(const v of h.friends){
  const close=v.closeness>=c.friends.close;
  line([v.name,v.group,v.rival?b.rival:close?b.close:b.friend,percent(v.closeness)].join(' · '));
  for(const key of close?[b.visit,b.loan,b.stay,b.tip]:[b.visit])
   add(key,()=>contact(s,v,key)).disabled=v.lastInteraction===s.ageMonths||key===b.loan&&!!h.friendDebt;
 }
}
