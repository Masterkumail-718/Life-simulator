import {clamp, life, teens as c, task04} from './config';
import {personAge,record,roll,yearsAt,type Save} from './life';
import {clubs,jobs,licenceAge,sports,stories,words as w} from './data/teenLife';
import {skillGain} from './data/skills';
import {modifies} from './data/traits';
import {friendshipChance,updateBestFriend} from './campus';
import {courseList,schedule} from './teen';
const b=c.social,k=c.clubs;
export function socialState(){
 return {club:-1,tryMonth:-1,season:-1,highlight:'',popularity:Number(b.initial),circle:-1,job:-1,money:0,
  partner:'',peerAge:0,stage:-1,talks:0,lastDate:-1,firstDate:false,heartbreak:false,
  story:-1,seen:[] as number[],driveYear:-1,licensed:false,checkup:false,diagnosis:'',support:'',
  graduation:false};
}
export function clubName(s:Save,i:number){return i===0?sports(s.country.id):clubs[i][0]}
export function blocks(s:Save){
 const t=s.teen;
 if(yearsAt(s.ageMonths)>=c.final)return [];
 const list=[];
 if(t.club>=0&&!t.dropped)list.push({id:'team',label:clubName(s,t.club),hours:k.hours,locked:true as const});
 if(t.job>=0)list.push({id:'shift',label:jobs[t.job],hours:b.jobHours,locked:true as const});
 return list;
}
const peers=(s:Save)=>s.people.filter(p=>p.id.startsWith('school-peer-')||p.id.startsWith('classmate')||p.id==='friend').sort((a,d)=>d.closeness-a.closeness);
export function canDate(age:number,peer:number){
 return (age>=c.final&&peer>=c.final)||age>=c.senior&&age<c.final&&peer>=c.senior&&peer<c.final&&Math.abs(age-peer)<=c.ageGap;
}
export function candidate(s:Save){
 return peers(s).find(p=>canDate(yearsAt(s.ageMonths),personAge(p,s.ageMonths)));
}
export function date(s:Save,action:'notice'|'talk'|'ask'|'steady'|'end',adult?:{name:string,age:number}){
 const t=s.teen,age=yearsAt(s.ageMonths),p=candidate(s);
 if(action==='notice'){
  if(![ -1,3 ].includes(t.stage))return;
  if(adult){
   if(age<c.final||!canDate(age,adult.age))return;
   t.partner=adult.name;t.peerAge=adult.age-age;t.stage=0;t.talks=0;return;
  }
  if(!p)return;
  t.partner=p.name;t.peerAge=personAge(p,s.ageMonths)-age;t.stage=0;t.talks=0;
  record(s,w.meet+' · '+p.name,['crush']);return;
 }
 if(t.stage<0||t.stage===3||!canDate(age,age+t.peerAge))return;
 let line='';
 if(action==='talk' && t.lastDate!==s.ageMonths){
  t.talks++;t.lastDate=s.ageMonths;t.popularity=clamp(t.popularity+b.cost);line=w.friends;
 }else if(action==='ask'&&t.stage===0&&t.talks){
  const a=s.stats,chance=modifies(b.base+b.weight*a.charisma+b.looks*a.looks+b.reputation*a.reputation+b.talk*t.talks,'opportunity',s.traits);
  if(roll(s)<chance){
   t.stage=1;t.talks=0;line=w.date+' '+w.family[Number(['PK','IN','JP'].includes(s.country.id))];
   if(!t.firstDate)t.notice=w.first+' · '+line;
   t.firstDate=true;
  }else{t.stage=3;line=w.rejected;t.notice=line}
 }else if(action==='steady'&&t.stage===1&&t.talks>=b.steady){t.stage=2;line=w.stages[t.stage]}
 else if(action==='end'&&t.stage>0){
  t.stage=3;line=w.goodbye;s.stats.happiness=clamp(s.stats.happiness-b.change);
  if(!t.heartbreak)t.notice=w.heart+' · '+w.ache;
  t.heartbreak=true;
 }
 if(line)record(s,t.partner+' · '+line,['dating']);
}
export function tryClub(s:Save,i:number){
 const t=s.teen;
 if(t.dropped||t.tryMonth===s.ageMonths||t.club>=0)return;
 t.tryMonth=s.ageMonths;
 if(roll(s)<k.base+s.stats[clubs[i][2]]*k.weight){
  t.club=i;schedule(s);record(s,w.joined+' · '+clubName(s,i),['club']);
 }else t.notice=w.declined;
}
function friend(s:Save,force=false){
 const p=peers(s)[0];if(!p)return;
 const social=p.schoolSocial;
 if(force||!social||roll(s)<friendshipChance(s,p)){
  p.closeness=force?1:clamp(p.closeness+k.friend);p.lastInteraction=s.ageMonths;
  if(social&&p.closeness>=task04.school.stage.friend)social.bonded=true;
  updateBestFriend(s);
 }
}
export function socialMonth(s:Save){
 const age=yearsAt(s.ageMonths),t=s.teen;
 if(t.job>=0)t.money+=b.wage;
 if(age>=c.final)return;
 if(age<c.final&&t.stage>=0&&t.stage<3&&!canDate(age,age+t.peerAge)){t.stage=3;record(s,w.goodbye,['dating'])}
 if(t.club>=0&&!t.dropped){
  const [ ,skill,stat,show]=clubs[t.club];
  s.skills[skill]=skillGain(s.skills[skill],k.skill);
  s.stats[stat]=clamp(s.stats[stat]+k.growth);
  friend(s);
  if(t.season!==age && (s.ageMonths%life.monthsPerYear===life.monthsPerYear-1)){
   t.season=age;
   const success=roll(s)<k.season+s.skills[skill]/life.points;
   t.highlight=clubName(s,t.club)+' · '+(success?w.won:w.learned)+show;
   record(s,t.highlight,['club']);if(success)t.popularity=clamp(t.popularity+k.award);
  }
 }
 if(t.circle>=0){t.popularity=clamp(t.popularity+k.growth);s.stats.reputation=clamp(s.stats.reputation+k.growth*t.popularity)}
 if(t.story>=0||t.checkup||s.ageMonths%b.interval)return;
 if(s.mind!=='typical'&&!t.diagnosis&&!t.dropped&&roll(s)<b.diagnosis){t.checkup=true;return}
 const licence=age>=licenceAge(s.country.id)&&age>t.driveYear&&!t.licensed;
 const rare=roll(s)<b.rare;
 const pool=stories.filter(v=>v.age<=age&&!t.seen.includes(v.id)&&v.key!=='licence'&&(v.key!=='kindness'||rare));
 const story=licence?stories.at(-1):pool[Math.floor(roll(s)*pool.length)];
 if(story)t.story=story.id;
}
export function chooseStory(s:Save,first:boolean){
 const t=s.teen,v=stories[t.story];if(!v)return;
 if(v.key==='licence'){t.driveYear=yearsAt(s.ageMonths);t.licensed=first}
 else t.seen.push(v.id);
 if(v.key==='money'||v.key==='kindness')t.money+=first?v.key==='money'?b.pocket:b.windfall:0;
 if(v.key==='injury')s.stats.health=clamp(s.stats.health-b.cost);
 if(v.key==='sleep')s.stats.energy=clamp(s.stats.energy-b.change);
 if(v.key==='growth')s.stats.fitness=clamp(s.stats.fitness+b.cost);
 if(v.key==='talent')s.skills.creative=skillGain(s.skills.creative,k.skill);
 if(v.key==='friend'||v.key==='project'||v.key==='fight')friend(s,first&&v.key==='friend');
 if(v.key==='move')t.circle=-1;
 s.stats.reputation=clamp(s.stats.reputation+(first?b.change:-b.cost));
 s.stats.stress=clamp(s.stats.stress+(first?b.cost:-b.change));
 t.popularity=clamp(t.popularity+(first?-b.cost:b.change));
 record(s,v.prompt+' '+w.log[t.story%w.log.length]+' '+(first?v.a:v.b).toLowerCase()+'.',[v.key]);
 t.story=-1;
}
export function checkup(s:Save,yes:boolean){
 const t=s.teen;t.checkup=false;
 if(yes){s.mindProfileState='diagnosed';t.diagnosis=w.diagnosis[s.mind];record(s,t.diagnosis,['checkup'])}
}
export function graduation(s:Save){
 const t=s.teen,best=t.grades.indexOf(Math.max(...t.grades));
 const peer=peers(s).find(p=>p.schoolSocial?.bonded||p.id==='friend');
 return [w.best+' · '+courseList(s)[best].name,w.closest+' · '+(peer?.name??w.independent),w.season+' · '+(t.highlight||w.none)];
}
