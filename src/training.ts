import {qualificationRules as c,life,uni,task05,clamp} from './config';
import {type Save,yearsAt,record,roll} from './life';
import {programs,guide as x,type Course} from './data/programs';
import {earned,type Gate} from './data/requirements';
import {wage,rounded,loan} from './money';
import {majors} from './data/majors';
import {gradeClass} from './student';
import {grad} from './data/student';
export function chances(s:Save,v:Course){
 return clamp(c.entry+c.ability*s.stats.smarts+c.training*s.skills[v.skill]/life.points);
}
export const fee=(s:Save,v:Course)=>rounded(wage(s)*v.rate);
export function enrollCourse(s:Save,v:Course){
 const t=s.work.training;
 if(t.course||s.university.mode==='study'||v.base&&!earned(s,v.base)||t.last===s.ageMonths)return;
 t.last=s.ageMonths;
 if(v.kind==='specialization'&&roll(s)>chances(s,v)){t.notice=x.rejected;return}
 t.course=v.key;t.elapsed=0;t.notice=x.enrol+' · '+v.name;
}
export function trainingMonth(s:Save){
 const t=s.work.training,v=programs[t.course];if(!v||s.university.mode==='study')return;
 const hours=s.planner.hours.study,adult=yearsAt(s.ageMonths)>=life.finalAge;
 if(hours<c.studyHours){t.notice=x.wait;return}
 const pace=Math.min(v.months-t.elapsed,hours>=c.fullHours&&!s.work.job?1:1/2);
 const bill=rounded(fee(s,v)*pace),cash=adult?s.cash:s.teen.money;
 const eligible=Math.max(s.teen.score,s.gpa)>=uni.admission.aid*life.points;
 const share=[0,uni.costs.family[task05.wealthBands.indexOf(s.wealthBand)],1,eligible?uni.costs.grant:0,hours>=c.studyHours+uni.costs.jobHours?1:0][t.funding]??0;
 const aid=rounded(bill*share),due=rounded(bill-aid),pay=v.paid?rounded(wage(s)*c.apprentice*pace):0;
 if(cash+pay<due){t.notice=x.cash;return}
 if(t.funding===2){
 s.debtTotal=rounded(s.debtTotal+aid);s.money.loans.student=loan('student',s.debtTotal);
 }
 s.money.lines.study+=bill;s.money.lines.funding+=aid;s.money.lines.side+=pay;
 if(adult)s.cash=rounded(cash+pay-due);else s.teen.money=rounded(cash+pay-due);
 t.elapsed+=pace;t.notice='';
 s.skills[v.skill]=Math.min(life.points,s.skills[v.skill]+c.training*pace);
 if(v.key==='pilot')t.flight+=c.flightMonth*pace;
 if(t.elapsed<v.months){if(t.elapsed%c.term===0)record(s,x.term+' · '+v.name+' · '+t.elapsed,['study']);return}
 if(roll(s)>chances(s,v)){t.elapsed=Math.max(0,v.months-c.term);t.notice=x.fail;return}
 t.earned[v.key]=v.renewal?s.ageMonths+v.renewal:Number.MAX_SAFE_INTEGER;
 if(v.kind==='specialization'&&v.base?.subjects)t.earned[v.base.subjects[0]+'_specialty']=Number.MAX_SAFE_INTEGER;
 if(v.kind==='specialization'&&v.base?.subjects?.includes('medicine'))t.earned.medical=Number.MAX_SAFE_INTEGER;
 if(v.major&&v.track){
 const m=majors.find(m=>m.key===v.major)!;
 s.gpa=Math.round(chances(s,v)*life.points);
 s.degree={major:v.major,track:v.track,gpa:s.gpa,classification:grad.classes[gradeClass(s.gpa)],month:s.ageMonths,careers:[...m.careers]};
 s.degrees.push(s.degree);
 }
 t.notice=x.success+' · '+v.name;record(s,t.notice,['study']);t.course='';t.elapsed=0;s.work.marketMonth=-1;
}
export function options(g:Gate){
 if(g.kind==='degree')return Object.values(programs).filter(v=>{
 if(!v.major)return false;
 const major=majors.find(m=>m.key===v.major);
 if(g.subjects?.length&&!g.subjects.some(k=>k===v.major||k===major?.field))return false;
 return v.track===(g.key==='doctorate'?'phd':g.key==='professional'&&['medicine','law'].includes(v.major)?v.major:g.key==='professional'?'bachelor':g.key);
 });
 if(g.key.endsWith('_specialty'))return Object.values(programs).filter(v=>v.kind==='specialization'&&v.base?.subjects?.includes(g.key.slice(0,-10)));
 if(g.key==='medical')return Object.values(programs).filter(v=>v.kind==='specialization'&&v.base?.subjects?.includes('medicine'));
 return programs[g.key]?[programs[g.key]]:[];
}
