import {qualificationRules as c,work,life} from '../config';
import type {Save} from '../life';
import type {Career} from './careers';
import type {SkillId} from './skills';
import {majors} from './majors';
export type Kind='degree'|'program'|'licence'|'certification'|'specialization'|'skill'|'experience'|'portfolio'|'age'|'health'|'record'|'school'|'audience'|'flight'|'contacts';
export type Gate={kind:Kind,key:string,min:number,subjects?:string[]};
export const gate=(kind:Kind,key:string=kind,min:number=1,subjects?:string[]):Gate=>({kind,key,min,subjects});
export const studyRecord=()=>({earned:{} as Record<string,number>,portfolio:{} as Record<string,number>,flight:0,course:'',elapsed:0,funding:0,notice:'',last:-1});
export const disciplines:Record<string,string>={doctor:'medicine',dentist:'dentistry',pharmacist:'pharmacy',lawyer:'law',teacher:'education',mechanical_engineer:'Engineering',civil_engineer:'Engineering',electrical_engineer:'Engineering',research_scientist:'Science',lab_scientist:'Science',environmental_scientist:'Science'};
const professional:Record<string,string>={doctor:'medicine',lawyer:'law',dentist:'dentistry',pharmacist:'pharmacy'};
const academic:Record<string,string>={
 physiotherapist:'physiotherapy',psychologist:'psychology',architect:'architecture',counsellor:'psychology',hr_officer:'Business',social_worker:'social_work',librarian:'library_science',diplomat:'international_relations',school_administrator:'education',tax_officer:'accounting',civil_servant:'public_administration',paralegal:'legal_studies'
};
const licensed='doctor nurse dentist pharmacist paramedic physiotherapist psychologist lawyer teacher electrician plumber pilot bus_driver truck_driver taxi_driver train_driver architect driver_for_apps counsellor insurance_agent'.split(' ');
export const vocational='electrician plumber carpenter welder mechanic machine_operator tailor chef baker hotel_staff barista pilot flight_attendant police_officer firefighter soldier ship_crew truck_driver train_driver care_worker lab_technician it_technician paramedic bus_driver taxi_driver construction_worker site_foreman farmer fisher grocer shop_assistant handyman driver_for_apps customs_officer'.split(' ');
const trust='doctor lawyer accountant bank_clerk police_officer teacher nurse care_worker civil_servant customs_officer soldier tax_officer youth_worker'.split(' ');
const fitness='firefighter police_officer soldier athlete footballer pilot ship_crew paramedic'.split(' ');
const arts:Record<string,string>={musician:'music',graphic_designer:'graphic_design',animator:'fine_art',illustrator:'fine_art',game_designer:'game_development',video_editor:'film',writer:'literature',journalist:'literature'};
export function routes(r:Career):Gate[][]{
 const k=r.key,common=[gate('age','age',r.requirements.minAge)];
 const skill=gate('skill',r.skill,r.requirements.minSkill||work.market.skill);
 if(r.illegal)return [[...common,skill,gate('contacts','contacts',r.index?1:0)]];
 if(trust.includes(k))common.push(gate('record'));
 if(fitness.includes(k))common.push(gate('health','fitness',c.fit),gate('health','health',c.health));
 const licence=licensed.includes(k)?[gate('licence','lic_'+k)]:[];
 if(professional[k])return [[...common,gate('degree','professional',1,[professional[k]]),...licence,...(k==='doctor'?[gate('program','internship')]:[])]];
 if(k==='professor'||k==='research_scientist')return [[...common,gate('degree','doctorate',1,r.requirements.majors)]];
 if(k==='pilot')return [[...common,gate('program','pilot'),gate('flight','flight',c.flight),...licence]];
 if(k==='founder')return [common];
 if(r.talent&&k!=='architect'){
 const show=[gate('portfolio',k,c.portfolio)];
 if(['streamer','influencer','musician'].includes(k))show.push(gate('audience','audience',c.audience));
 const paths=[[...common,skill,...show]];
 if(arts[k])paths.push([...common,gate('degree','bachelor',1,[arts[k]]),...show]);
 return paths;
 }
 const subjects=academic[k]?[academic[k]]:r.requirements.majors;
 if(subjects.length){
 const level=['psychologist','counsellor','librarian'].includes(k)?'master':'bachelor';
 const paths=[[...common,gate('degree',level,1,subjects),...licence]];
 if(['software_developer','data_analyst','cybersecurity_analyst','marketing_manager','consultant'].includes(k))paths.push([...common,gate('skill',k==='software_developer'?'coding':k==='data_analyst'||k==='cybersecurity_analyst'?'technology':'business',c.advanced),gate('experience',r.field,c.experience)]);
 return paths;
 }
 if(vocational.includes(k))return [[...common,gate('program',k),...licence]];
 return [[...common,...(r.requirements.education==='school'?[gate('school')]:[]),...licence]];
}
export function rankGates(r:Career,rank:number):Gate[]{
 const gates=[gate('experience',r.key,rank*work.performance.minMonths/life.monthsPerYear)];
 if(rank>=c.rank){
 if(r.key==='doctor')gates.push(gate('specialization','medical'));
 else if(disciplines[r.key]&&rank===r.ranks.length-1)gates.push(gate('specialization',disciplines[r.key]+'_specialty'));
 if(r.key==='pilot')gates.push(gate('certification','type_rating'));
 if(r.key==='electrician'&&rank===r.ranks.length-1)gates.push(gate('licence','master_electrician'));
 if(r.key==='accountant')gates.push(gate('licence','lic_accountant'));
 }
 return gates;
}
export function earned(s:Save,g:Gate):boolean{
 const t=s.work.training,key=g.key;
 switch(g.kind){
 case 'age':return s.ageMonths>=g.min*life.monthsPerYear;
 case 'school':return !!s.degree||!s.teen.dropped&&s.teen.score>=0;
 case 'record':return !s.work.criminalRecord;
 case 'health':return s.stats[key as 'health'|'fitness']>=g.min;
 case 'skill':return s.skills[key as SkillId]>=g.min;
 case 'portfolio':return (t.portfolio[key]??0)>=g.min;
 case 'audience':return s.extra.followers>=g.min;
 case 'contacts':return s.work.contacts>=g.min;
 case 'flight':return t.flight>=g.min;
 case 'experience':{
 const related=(id:string)=>id===key||fieldOf(id)===key;
 const months=s.work.history.reduce((n,j)=>n+(related(j.key)?j.to-j.from:0),0);
 return months+(s.work.job&&related(s.work.job.key)?s.work.job.months:0)>=Math.round(g.min*life.monthsPerYear);
 }
 case 'specialization':return !!t.earned[key];
 case 'degree':return s.degrees.some(d=>{
 const major=majors.find(v=>v.key===d.major);
 if(g.subjects?.length&&!g.subjects.some(v=>v===d.major||v===major?.field))return false;
 return key==='bachelor'||(key==='master'&&['master','phd'].includes(d.track))||(key==='doctorate'&&d.track==='phd')||(key==='professional'&&(['medicine','law'].includes(d.track)||['dentistry','pharmacy'].includes(d.major)));
 });
 default:return (t.earned[key]??0)>s.ageMonths;
 }
}
import {byKey} from './careers';
const fieldOf=(key:string)=>byKey[key]?.field;
