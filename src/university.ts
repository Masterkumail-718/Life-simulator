import {studentState,studentMonth,courses} from './student';
import {teens,uni as c,life,task05,clamp} from './config';
import {record,roll,yearsAt,type Save} from './life';
import {majors,type Major} from './data/majors';
import {u} from './data/university';
import {d} from './data/student';
import {template,schedule} from './teen';
import {skillGain} from './data/skills';
export type Track=keyof typeof c.load;
type Offer={key:string,result:'admitted'|'waitlisted'|'rejected'|'scholarship',score:number,abroad:boolean,private:boolean};
export function freshUniversity(){
 return {...studentState(),mode:'choice' as 'choice'|'gap'|'study'|'graduate'|'work',major:'',applications:[] as Offer[],retakes:0,
  abroad:false,private:false,scholarship:false,visa:false,family:true,grant:true,loan:false,job:-1,
  months:0,duration:0,housing:0,balance:0,notice:'',gapPaid:0,track:'bachelor' as Track};
}
export type University=ReturnType<typeof freshUniversity>;
export const major=(s:Save)=>majors.find(m=>m.key===s.university.major)!;
export const years=(s:Save,m:Major)=>m.years[template(s).university.typicalDegreeYears-c.minYears]??c.maxYears;
export const wealth=(s:Save)=>task05.wealthBands.indexOf(s.wealthBand);
export const method=(s:Save,m:Major)=>m.field===majors[c.perField*3].field?'portfolio':m.key==='medicine'?'interview':template(s).university.entryMethod;
export const skill=(s:Save,m:Major)=>s.skills[m.skills[0]]/life.points;
const a=c.admission,f=c.costs;
export function odds(s:Save,m:Major,exam:number){
 const t=s.university;
 return clamp(a.base+(s.teen.eligibility-m.minTier)*a.tier+s.stats.smarts*a.smarts+
 skill(s,m)*a.skill+(t.private?wealth(s)*a.private:0)+exam*m.weight+t.retakes*a.retake);
}
export function apply(s:Save,m:Major){
 const t=s.university;
 if(t.applications.length>=c.maxApplications||t.applications.some(v=>v.key===m.key))return;
 const style=method(s,m),grades=Math.max(0,s.teen.score)/life.points;
 const ability=style==='portfolio'?s.skills.creative/life.points:style==='interview'?s.stats.charisma:s.stats.smarts;
 const score=clamp((style==='grades_only'?grades:a.examBase*ability+a.examBase*(style==='exam_plus_grades'?grades:skill(s,m))+roll(s)*a.examLuck)+t.retakes*a.retake);
 const chance=odds(s,m,score),draw=roll(s);
 const result:Offer['result']=s.teen.eligibility+t.retakes<m.minTier?'rejected':draw<chance?
  draw<a.award*(chance+score)?'scholarship':'admitted':draw<chance+a.wait?'waitlisted':'rejected';
 const offer={key:m.key,result,score,abroad:t.abroad,private:t.private};
 t.applications.push(offer);record(s,[u.applied,m.name,u[result]].join(' · '),['admission']);return offer;
}
export function waitlist(s:Save,o:Offer){
 if(o.result!=='waitlisted')return;
 o.result=roll(s)<a.waitChance?'admitted':'rejected';
 record(s,[u.wait,majors.find(m=>m.key===o.key)!.name,u[o.result]].join(' · '),['admission']);
}
export function select(s:Save,o:Offer){
 const t=s.university;
 if(o.result!=='admitted'&&o.result!=='scholarship')return false;
 if(o.abroad&&roll(s)>a.visa){t.notice=u.visa;o.abroad=false;return false}
 Object.assign(t,{major:o.key,scholarship:o.result==='scholarship',abroad:o.abroad,private:o.private,visa:o.abroad});
 return true;
}
import {residence,moveAbroad,settle} from './money';
export function unit(s:Save){
 const i=u.regions.findIndex(row=>row.includes(s.country.id));
 return residence(s).currency.perUSD*f.region[i<0?f.region.length-1:i];
}
export const travelCost=(s:Save)=>Math.round(f.travel[wealth(s)]*unit(s)*(s.work.criminalRecord?1+recordCost.travel:1));
export function budget(s:Save){
 const t=s.university,rate=unit(s)*(t.abroad?f.abroad:1);
 const tuition=Math.round(rate*f.tuition*(t.private?f.private:1)),living=Math.round(rate*f.living*f.rent[t.housing]);
 const total=tuition+living,eligible=t.scholarship||s.teen.score>=a.aid*life.points||s.gpa>=a.aid*life.points;
 const grant=t.grant&&eligible?Math.round(tuition*(t.scholarship?1:f.grant)):0;
 const family=t.family?Math.round(total*f.family[wealth(s)]):0;
 const pay=t.job>=0?Math.round(f.pay*unit(s)):0;
 const income=family+pay+grant,missing=Math.max(0,total-income);
 return {tuition,living,total,income,pay,eligible,borrow:t.loan?missing:0,short:t.loan?0:missing};
}
export function beginStudy(s:Save,duration=years(s,major(s))){
 const t=s.university;
 if(t.abroad&&!t.housing)t.housing=1;
 if(t.abroad&&(!t.visa||(!t.scholarship&&budget(s).short))){t.notice=u.need;return false}
 if(t.abroad)moveAbroad(s);
 Object.assign(t,{mode:'study',months:0,duration:duration*life.monthsPerYear,applications:[],retakes:0});
 Object.assign(t,studentState(),{seen:t.seen,friends:t.friends});
 s.gpa=0;courses(s);
 record(s,u.enrolled+' '+major(s).name,['admission']);schedule(s);return true;
}
export function gap(s:Save){
 const t=s.university;
 Object.assign(t,{paused:false,mode:'gap',months:0,duration:life.monthsPerYear,applications:[],job:-1,abroad:false,private:false});
 record(s,u.travelled,['travel']);schedule(s);
}
export function fees(s:Save){
 const t=s.university,b=budget(s);
 s.debtTotal=Math.round(s.debtTotal*(1+f.interest))+b.borrow;
 t.balance-=b.short;
 if(b.short&&t.months%f.warning===0)t.notice=u.shortage;
}
export function universityMonth(s:Save){
 const t=s.university;
 if(t.mode==='gap'){
  settle(s);t.gapPaid+=travelCost(s);t.balance-=travelCost(s);
  if(t.months%f.warning===0){
   s.skills.creative=skillGain(s.skills.creative,f.gapSkill);s.stats.happiness=clamp(s.stats.happiness+f.gapMood);
   record(s,d.year+' '+yearsAt(s.ageMonths)+' · '+u.gapLines[t.months/f.warning],['travel']);
  }
  if(++t.months>=t.duration)t.mode='choice';
 }else if(t.mode==='study'){
  fees(s);settle(s);
  if(t.abroad&&t.months<u.abroadLines.length){
   record(s,u.abroadLines[t.months],['abroad']);s.stats.curiosity=clamp(s.stats.curiosity+f.gapMood);
   if(t.months===u.abroadLines.length-1)s.stats.happiness=clamp(s.stats.happiness-f.gapMood);
  }
  t.months++;
  studentMonth(s);
 }
}
export function universityBlocks(s:Save){
 const t=s.university;
 if(t.mode!=='study'||yearsAt(s.ageMonths)>=task05.maxAge)return [];
 const blocks:{id:string,label:string,hours:number,locked:true}[]=[{id:'campus',label:u.school,hours:task05.planner.universityHours,locked:true as const}];
 if(t.society>=0)blocks.push({id:'society',label:u.school,hours:teens.clubs.hours,locked:true});
 if(t.job>=0)blocks.push({id:'student-job',label:u.job,hours:f.jobHours,locked:true});
 return blocks;
}
import {finale as recordCost} from './config';
