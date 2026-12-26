import {qualificationRules as c,life} from '../config';
import type {SkillId} from './skills';
import {majors} from './majors';
import {gate,type Gate} from './requirements';
import type {Track} from '../university';
export const guide={title:'Career guide',desc:'Compare routes, training and qualifications',near:'Almost qualified',start:'Start',missing:'Missing',ok:'Done',current:'In progress',route:'Route',portfolio:'Build a portfolio',skills:'Practise',course:'Training directory',years:'years',months:'months',remaining:'remaining',fund:['Personal funds','Family contribution','Student loan','Scholarship','Part-time job'],stop:'Leave course',fail:'Assessment unsuccessful. Resit the last term.',success:'Completed',wait:'Set at least one daily study hour in the planner.',cash:'Training paused until you can cover the fee.',rejected:'Application unsuccessful. Try next month.',blocked:'Prerequisite needed',enrol:'Enrolled',renew:'Renew',guide:'Check the guide for the next step.',return:'Back to careers',study:'Study',apprentice:'Paid apprenticeship',school:'Complete secondary school',path:'Rank requirements',cost:'Total fees',hours:'Study hours',term:'Term completed',eligible:'Qualified',enough:'Study time used this month',earned:'Awarded',special:'Choose a specialty',degree:'Degree options',pause:'Pause paid work to retrain',practice:'Practice session',team:'Make professional contacts',audience:'Share a portfolio piece',ready:'Ready to apply',reward:'Training wage',fee:'Monthly fee',level:'Entry',exam:'Exam',folder:'Qualifications',required:'Requirements',approval:'Selection chance',valid:'Valid for',pass:'Pass chance'};
export const kinds={degree:'Degree',program:'Training',licence:'Licence',certification:'Certificate',specialization:'Specialty',skill:'Skill',experience:'Years in role or field',portfolio:'Portfolio pieces',age:'Minimum age',health:'Minimum fitness or health',record:'Clean record',school:'School completion',audience:'Followers',flight:'Flight hours',contacts:'Contacts'};
export type Course={key:string,name:string,kind:Gate['kind'],months:number,rate:number,skill:SkillId,paid:boolean,renewal:number,base?:Gate,track?:Track,major?:string};
export const programs:Record<string,Course>={};
const keyOf=(name:string)=>name.toLowerCase().replaceAll(' ','_');
const title=(key:string)=>key.replaceAll('_',' ').replace(/^./,v=>v.toUpperCase());
function insert(key:string,kind:Course['kind'],months:number,rate:number,skill:SkillId,base?:Gate,paid=false,renewal=0,name=title(key)){
 programs[key]={key,name,kind,months,rate,skill,base,paid,renewal};
}
export const trades='electrician plumber carpenter welder mechanic machine_operator tailor chef baker hotel_staff barista pilot flight_attendant police_officer firefighter soldier ship_crew truck_driver train_driver care_worker lab_technician it_technician paramedic bus_driver taxi_driver construction_worker site_foreman farmer fisher grocer shop_assistant handyman driver_for_apps customs_officer nursing_assistant cosmetology hospitality security retail logistics'.split(' ');
const apprentices='electrician plumber carpenter welder mechanic tailor baker chef'.split(' ');
for(const key of trades){
 const paid=apprentices.includes(key);
 insert(key,'program',(paid?c.apprenticeship:c.program)*c.year,c.tuition,paid?'trades':key==='pilot'?'transport':'education',undefined,paid);
}
insert('internship','program',c.year,c.tuition,'medicine',gate('degree','professional',1,['medicine']),true,0,'Supervised medical internship');
const bases:Record<string,string>={doctor:'medicine',nurse:'nursing',dentist:'dentistry',pharmacist:'pharmacy',physiotherapist:'physiotherapy',psychologist:'psychology',lawyer:'law',teacher:'education',architect:'architecture',counsellor:'psychology',accountant:'accounting',engineer:'Engineering'};
for(const key of 'doctor nurse dentist pharmacist paramedic physiotherapist psychologist lawyer teacher electrician plumber pilot bus_driver truck_driver taxi_driver train_driver architect driver_for_apps counsellor insurance_agent accountant engineer financial_advice security real_estate'.split(' ')){
 const base=bases[key]?gate('degree',['doctor','lawyer'].includes(key)?'professional':'bachelor',1,[bases[key]]):trades.includes(key)?gate('program',key):gate('school');
 insert('lic_'+key,'licence',c.examMonths,c.exam,'education',base,false,c.licence*c.year,title(key)+' registration exam');
}
insert('master_electrician','licence',c.examMonths,c.exam,'trades',gate('experience','electrician',c.senior),false,c.licence*c.year);
for(const key of 'type_rating first_aid advanced_life_support food_safety cloud_operations database_design software_testing security_audit data_analysis network_support project_management accounting_practice investment_analysis payroll tax_preparation public_speaking illustration film_editing animation studio_audio digital_marketing writing teaching_methods safeguarding interpreting accessibility construction_safety quality_control machining forklift_dispatch hospitality_service event_planning coaching sports_nutrition marine_safety logistics_dispatch fundraising counselling_skills photography customer_service'.split(' ')){
 insert(key,'certification',c.shortMonths,c.short,'education',key==='type_rating'?gate('licence','lic_pilot'):undefined,false,c.renew*c.year);
}
const specialties:Record<string,string>={
 medicine:'Cardiology|Paediatrics|Psychiatry|Surgery|Radiology|Anaesthesia|Family medicine|Emergency medicine|Neurology|Oncology|Dermatology|Pathology|Geriatrics|Ophthalmology|Nephrology|Orthopaedics|Respiratory medicine|Endocrinology|Rheumatology|Intensive care',
 dentistry:'Orthodontics|Periodontics|Endodontics|Oral surgery|Paediatric dentistry',
 pharmacy:'Clinical pharmacy|Hospital pharmacy|Industrial pharmacy|Drug safety|Oncology pharmacy',
 law:'Corporate law|Criminal law|Family law|Tax law|International law|Environmental law|Property law',
 Engineering:'Structural design|Geotechnics|Thermal systems|Robotics|Power systems|Electronics|Aerospace systems|Water engineering',
 Science:'Genetics|Materials science|Ecology|Astrophysics|Organic chemistry|Climate research|Applied mathematics',
 education:'Mathematics teaching|Language teaching|Science teaching|History teaching|Inclusive education|Primary education|Arts teaching|Educational leadership'};
for(const [field,list] of Object.entries(specialties))for(const name of list.split('|')){
 const level=['medicine','law'].includes(field)?'professional':'bachelor';
 insert(keyOf(name),'specialization',(name==='Family medicine'?c.program:c.specialYears)*c.year,c.special,'education',gate('degree',level,1,[field]),true,0,name);
}
for(const m of majors){
 const tracks:Track[]=['bachelor','master','phd'];
 if(m.key==='medicine'||m.key==='law')tracks.push(m.key);
 for(const track of tracks){
  const years=track==='bachelor'?m.years[0]:track==='master'?c.graduate:track==='phd'?c.doctorate:c.professional;
  const base=track==='bachelor'?gate('school'):gate('degree',track==='phd'?'master':'bachelor',1,[m.key]);
  const key=track+'_'+m.key;
  programs[key]={key,kind:'degree',months:years*life.monthsPerYear,rate:c.tuition,skill:m.skills[0] as SkillId,base,paid:false,renewal:0,track,major:m.key,name:m.name+' · '+track};
 }
}
