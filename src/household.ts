import {clamp,life,relations as c,task05} from './config';
import {type Person,type Save,yearsAt,record,roll} from './life';
import {chooseName} from './data/names/pools';
import {fields} from './data/careers';
import {r,type Stage} from './data/relationships';
import {b,rules,stories,traditions} from './data/marriage';
import {transition,pick} from './relationships';
import {residence,wage,rounded,format,loan,approval} from './money';
import {schedule} from './teen';
const k=c.marriage,f=c.friends;
export type Friend=Pick<Person,'name'|'closeness'|'lastInteraction'> & {group:string,rival:boolean};
export function household(){
 return {living:false,joint:false,nearby:true,separated:false,rights:{marriage:false,housing:false,inheritance:false},marriedAt:-1,
 size:0,style:0,fund:0,fairness:1,session:-1,proposal:false,planning:false,card:'',weddingMonth:-1,problem:'',story:-1,seen:[] as number[],
 friends:[] as Friend[],socialMonth:-1,friendDebt:0,friendDue:-1,spareRoom:0,firstFight:false,bereaved:false};
}
export const rule=(s:Save)=>rules[residence(s).id];
export function legal(s:Save){return !s.relations.partner?.same||rule(s).orientation}
export function canMarry(s:Save){
 const p=s.relations.partner;
 return !!p&&p.age>=rule(s).minimum&&yearsAt(s.ageMonths)>=rule(s).minimum;
}
export function propose(s:Save,yes=true){
 const h=s.relations,p=h.partner;h.proposal=false;
 if(!p||p.stage!=='partner'||!canMarry(s))return;
 if(yes&&Math.min(p.trust,p.bond)>=c.proposal&&p.compatibility>=c.interest){
  transition(s,'engaged',b.engaged);h.notice=p.name+' · '+b.engaged;
 }else{h.notice=yes?b.bad:b.later;record(s,h.notice,['proposal'])}
}
export function weddingCost(s:Save){
 const h=s.relations;
 const total=rounded(wage(s)*k.sizes[h.size]);
 const family=h.fund===1?rounded(total*k.family[task05.wealthBands.indexOf(s.wealthBand)]):0;
 return {total,due:rounded(total-family)};
}
export function wedding(s:Save){
 const h=s.relations,p=h.partner;
 if(!p||p.stage!=='engaged'||!canMarry(s))return false;
 const {due,total}=weddingCost(s);
 if(h.fund===2){
  if(s.money.loans.bank.balance||s.money.missed>=3||roll(s)>approval(s)){h.notice=b.fail;return false}
  s.money.loans.bank=loan('bank',due);
 }else{
  if(s.money.savings+Math.max(0,s.cash)<due){h.notice=b.fail;return false}
  const paid=Math.min(s.money.savings,due);s.money.savings=rounded(s.money.savings-paid);s.cash=rounded(s.cash-due+paid);
 }
 const recognized=legal(s);
 h.rights={marriage:recognized,housing:recognized,inheritance:recognized};
 h.marriedAt=h.weddingMonth=s.ageMonths;h.nearby=residence(s).norms.householdStyle!=='extended_common';
 h.planning=false;h.living=true;h.separated=false;
 const style=traditions[residence(s).schoolTemplate][h.style];
 transition(s,'married',(recognized?b.legal:b.ceremony)+' · '+style);
 h.card=[s.name+' & '+p.name,style,b.size[h.size],format(s,total),roll(s)<k.incident?b.trouble:'',b.summary,recognized?'':b.limited].filter(Boolean).join(' · ');
 record(s,h.card,['wedding']);return true;
}
export function divorceCost(s:Save){
 const h=s.relations;
 const liquid=Math.max(0,s.cash+s.money.savings);
 const share=h.joint?(h.rights.marriage?rule(s).split:k.separate):0;
 return rounded(liquid*share+(h.rights.marriage?wage(s)*k.cost:0));
}
export function endUnion(s:Save){
 const h=s.relations;if(h.partner?.stage!=='married')return;
 const cost=divorceCost(s),paid=Math.min(cost,s.money.savings);
 s.money.savings=rounded(s.money.savings-paid);s.cash=rounded(s.cash-cost+paid);
 record(s,b.split+' · '+format(s,cost),['divorce']);
}
export function resetUnion(s:Save){
 const h=s.relations;
 Object.assign(h,{living:false,joint:false,separated:false,marriedAt:-1,planning:false,proposal:false,problem:'',story:-1,session:-1,card:'',firstFight:false,
 rights:{marriage:false,housing:false,inheritance:false}});
}
export function widowhood(s:Save){
 if(s.relations.partner?.stage!=='married')return;
 s.relations.bereaved=true;transition(s,'ended',b.widow);
}
export function separate(s:Save){
 const h=s.relations,p=h.partner;if(!p)return;
 h.separated=!h.separated;h.living=!h.separated;
 if(!h.separated)p.trust=clamp(p.trust+k.cure);
 const cause=h.separated?b.separated:b.reunited;
 record(s,cause,['relationship']);h.history.unshift({name:p.name,month:s.ageMonths,stage:p.stage,cause});
 h.history.length=Math.min(h.history.length,c.history);h.problem='';h.story=-1;
}
export function counsel(s:Save){
 const h=s.relations,p=h.partner,cost=rounded(wage(s)*k.counsel);
 if(!p||p.trust<k.lowest||s.cash<cost||h.session===s.ageMonths){h.notice=b.unwilling;return}
 h.session=s.ageMonths;s.cash=rounded(s.cash-cost);s.money.lines.other+=cost;
 p.bond=clamp(p.bond+k.cure);p.trust=clamp(p.trust+k.cure);p.last=s.ageMonths;
 h.problem='';h.story=-1;record(s,b.session,['counselling']);schedule(s);
}
export function friend(s:Save,person?:Pick<Person,'name'|'closeness'>){
 const h=s.relations,name=person?.name??chooseName(residence(s).namePool,'neutral',roll(s));
 if(h.friends.some(v=>v.name===name)||name===h.partner?.name)return;
 if(h.friends.length>=f.cap)h.friends.sort((a,b)=>b.closeness-a.closeness).pop();
 h.friends.push({name,closeness:person?.closeness??f.initial,group:pick(s,b.group),lastInteraction:s.ageMonths,rival:false});
}
export function driftFriend(v:Friend,month:number){
 if(month>v.lastInteraction)v.closeness=clamp(v.closeness-(v.closeness>=f.old?f.loyal:f.decay));
}
export function contact(s:Save,v:Friend,key:string){
 const h=s.relations;if(v.lastInteraction===s.ageMonths)return;
 if(key!==b.visit&&v.closeness<f.close)return;
 v.lastInteraction=s.ageMonths;v.closeness=clamp(v.closeness+f.gain);v.rival=false;
 if(key===b.loan&&!h.friendDebt){h.friendDebt=rounded(wage(s)*f.loan);s.cash+=h.friendDebt;h.friendDue=s.ageMonths+life.monthsPerYear;record(s,b.lent,['friend'])}
 if(key===b.tip){s.work.contacts=clamp(s.work.contacts+f.gain);record(s,b.tipResult,['friend'])}
 if(key===b.stay){h.spareRoom=life.monthsPerYear;record(s,b.offeredRoom,['friend'])}
}
export function homeMonth(s:Save){
 const h=s.relations,p=h.partner,age=yearsAt(s.ageMonths);
 if(age<c.age)return;
 if(h.friendDebt&&h.friendDue<=s.ageMonths){s.cash=rounded(s.cash-h.friendDebt);h.friendDebt=0;record(s,b.returned,['friend'])}
 for(const v of h.friends)driftFriend(v,s.ageMonths);
 h.friends=h.friends.filter(v=>v.closeness>0);
 if(age===c.age&&s.ageMonths%life.monthsPerYear===0)for(const v of s.people.filter(v=>v.schoolSocial?.bonded||v.id==='friend'))friend(s,v);
 if(s.ageMonths%c.interval===0&&roll(s)<f.join)friend(s);
 if(p&&h.living){
  h.fairness=clamp(1-Math.abs(s.planner.hours.chores-k.fair));
  p.bond=clamp(p.bond+(h.fairness*2-1)*k.weight);
 }
 if(h.problem||h.story>=0||h.proposal||h.notice||h.card)return;
 if(p?.stage==='partner'&&canMarry(s)&&p.bond>=c.proposal&&p.trust>=c.proposal&&s.ageMonths%c.interval===0&&roll(s)<c.partnerProposal){h.proposal=true;return}
 if(p?.stage==='married'&&s.ageMonths>h.marriedAt&&(s.ageMonths-h.marriedAt)%k.year===0){h.problem=b.check+' '+(s.ageMonths-h.marriedAt)/k.year+' · '+b.checkText;return}
 if(s.ageMonths%k.check)return;
 if(p&&h.living&&!h.firstFight){h.firstFight=true;h.problem=b.firstFight;return}
 const stage:Stage|undefined=p?.stage??h.history[0]?.stage;
 const pool=stories.map((v,i)=>({v,i})).filter(({v,i})=>!h.seen.includes(i)&&age>=v.age&&
 (v.stages.length?!!stage&&v.stages.includes(stage):!!h.friends.length||v.key==='friends'));
 if(!pool.length)return;
 const {v,i}=pick(s,pool);h.story=i;h.seen.push(i);h.problem=v.text;
 if(!p||!v.stages.length)return;
 switch(v.key){
  case 'promotion':p.field=Math.floor(roll(s)*(fields.length-1));p.income=rounded(Math.max(wage(s),p.income*k.raise));break;
  case 'layoff':p.income=0;break;
  case 'health':p.health=clamp(p.health-k.ill);p.income=rounded(p.income*(1-k.ill));break;
  case 'laws':
   if(v.text.includes('meal')||v.text.includes('visiting'))p.inLaws[0].met=true;
   p.inLaws[0].bond=clamp(p.inLaws[0].bond+(v.text.includes('meal')?k.cure:-k.shock));break;
  case 'gift':p.bond=clamp(p.bond+k.cure);break;
  case 'betrayal':p.trust=clamp(p.trust-k.hurt);for(const v of p.inLaws)v.bond=clamp(v.bond-k.shock);break;
 }
}
export function resolveHome(s:Save,positive:boolean){
 const h=s.relations,p=h.partner,v=stories[h.story];
 if(v&&!v.stages.length){
  const buddy=h.friends[0];
  if(v.key==='friends'&&positive)friend(s);
  if(buddy){
   buddy.lastInteraction=s.ageMonths;
   buddy.closeness=clamp(buddy.closeness+(positive?f.gain:-f.gain));
   if(v.key==='gossip'&&!positive)buddy.rival=true;
  }
  if(v.key==='request'&&positive)s.cash=rounded(s.cash-wage(s)*f.loan);
 }else if(p){
  p.bond=clamp(p.bond+(positive?k.cure:-k.shock));p.trust=clamp(p.trust+(positive?c.compat:-c.compat));p.last=s.ageMonths;
 }
 record(s,h.problem+' · '+(positive?b.talk:b.confront),[v?.key??'check-in']);h.problem='';h.story=-1;
}
