import {professions} from './professions';
import {work as c} from '../config';
const rows=[
 ['Technology, engineering and science','education','Software developer|Mechanical engineer|Civil engineer|Electrical engineer|Data analyst|Cybersecurity analyst|Lab scientist|Environmental scientist|IT technician|Research scientist'],
 ['Medicine, health and care','education','Doctor|Nurse|Dentist|Pharmacist|Paramedic|Physiotherapist|Psychologist|Care worker|Lab technician|Public health officer'],
 ['Business, finance and law','performance','Accountant|Bank clerk|Financial analyst|Marketing manager|HR officer|Sales rep|Lawyer|Paralegal|Consultant|Insurance agent'],
 ['Creative','creative','Graphic designer|Illustrator|Animator|Musician|Game designer|Photographer|Writer|Journalist|Video editor|Architect'],
 ['Education and public service','education','Teacher|Professor|Civil servant|Social worker|Librarian|Tax officer|Diplomat|Urban planner|School administrator|Customs officer'],
 ['Trades and manufacturing','creative','Electrician|Plumber|Carpenter|Welder|Mechanic|Factory worker|Construction worker|Machine operator|Tailor|Site foreman'],
 ['Agriculture, food and retail','performance','Farmer|Fisher|Chef|Waiter|Hotel staff|Barista|Shop assistant|Store manager|Baker|Grocer'],
 ['Transport and public safety','fitness_sport','Bus driver|Taxi driver|Truck driver|Pilot|Flight attendant|Train driver|Soldier|Police officer|Firefighter|Ship crew'],
 ['Sports and entertainment','fitness_sport','Footballer|Athlete|Coach|Actor|Comedian|Streamer|Influencer|DJ|Model|Presenter'],
 ['Self-employed and freelance','creative','Freelancer|Content creator|Tutor|Handyman|Translator|Event planner|Solo app developer|Driver for apps|Photographer for hire|Founder'],
 ['Faith and community','performance','Faith leader|Charity worker|Volunteer coordinator|Community organiser|Counsellor|Youth worker|Aid worker|Fundraiser|Place-of-worship caretaker|Chaplain'],
 ['Crime · illegal','performance','Petty thief|Shoplifter ring runner|Scammer|Smuggler|Gang member|Burglar|Fraudster|Hacker for hire|Enforcer|Crime boss']
] as const;
export const fields=rows.map(row=>row[0]);
export const titles={entry:'Trainee',junior:'Junior',regular:'Qualified',senior:'Senior',lead:'Lead',principal:'Principal',director:'Director',chief:'Chief'};
const paths:Record<string,string>={
 software_developer:'Computing',mechanical_engineer:'mechanical',civil_engineer:'civil',electrical_engineer:'electrical',
 data_analyst:'Computing Science Business',cybersecurity_analyst:'Computing',lab_scientist:'Science',environmental_scientist:'environmental_science',research_scientist:'Science',
 doctor:'medicine',nurse:'nursing',dentist:'dentistry',pharmacist:'pharmacy',physiotherapist:'biology nursing',psychologist:'psychology',public_health_officer:'public_health',
 accountant:'accounting',financial_analyst:'Business',marketing_manager:'Business',lawyer:'law',consultant:'Business',architect:'architecture',teacher:'education',urban_planner:'architecture civil',counsellor:'psychology'
};
const advanced:Record<string,string>={doctor:'medicine',lawyer:'law',professor:'phd',research_scientist:'phd'};
export const famous=['streamer','influencer','actor','athlete','musician'];
export const careers=rows.flatMap(([field,skill,list],group)=>list.split('|').map((name,index)=>{
 const key=name.toLowerCase().replaceAll(/[- ]/g,'_'),track=advanced[key],majors=paths[key]?.split(' ')??[];
 const talent=field==='Creative'||field==='Sports and entertainment',illegal=group===c.fields-1;
 const education=track?'higher':majors.length&&!talent?'degree':illegal||talent||['care_worker','waiter','shop_assistant','factory_worker','handyman','farmer','barista','charity_worker'].includes(key)?'none':'school';
 const minSkill=talent?c.market.talent:education==='degree'||track?c.market.skill:0;
 const ranks=(Object.keys(titles) as (keyof typeof titles)[]).slice(0,c.minRanks+index%(c.maxRanks-c.minRanks+1));
 const basePay=c.pay[group]+index*c.payStep+(track?c.rankGrowth:0);
 const [layoff,injury,burnout]=c.risk[group];
 return {key,name,field,group,index,illegal,talent,skill:field==='Sports and entertainment'&&!['footballer','athlete','coach'].includes(key)?'performance' as const:skill,
  ranks,basePay,curve:ranks.map((_,i)=>basePay*(1+i*c.rankGrowth)),hours:professions[key]?.rules.hours??c.hours[group],
  requirements:{education,track,majors,minSkill,minAge:track?c.senior:c.age},risk:{layoff,injury,burnout}};
}));
export type Career=typeof careers[number];
export const byKey=Object.fromEntries(careers.map(v=>[v.key,v]));
export const cities:Record<string,string[]>={US:['Chicago','Seattle'],GB:['London','Manchester'],JP:['Tokyo','Osaka'],PK:['Karachi','Lahore'],IN:['Delhi','Mumbai'],CA:['Toronto','Vancouver'],AU:['Sydney','Perth'],BR:['São Paulo','Recife'],DE:['Berlin','Munich'],CN:['Shanghai','Beijing']};
export const labels={
 career:'Career',hunt:'Look for a job',local:['Capital city','Regional city'],all:'All fields',where:'Location',pay:'Monthly pay',hours:'hours/week',performance:'Performance',income:'Take-home',living:'Living costs',debt:'Debt paid',cash:'Cash',tax:'Tax',balance:'Monthly change',skills:'Skill',back:'Back',close:'Back to life',
 interview:'How would you handle an unfamiliar task?',answers:['Ask for guidance and make a plan','Draw on past experience','Work it out alone'],
 hired:'You started work',reject:'No offer this time. Your next application is a fresh start.',promoted:'You earned a promotion',raised:'Your raise was approved.',denied:'Your manager will reconsider next review.',layoff:'Your position was cut.',quit:'You left your position.',recruit:'A recruiter has a place for you',accept:'Accept offer',pass:'Pass',history:'Job history',empty:'New vacancies arrive next month.',action:'This month',actions:{hard:'Work hard',slack:'Slack off',project:'Take an extra project',network:'Network',raise:'Ask for a raise',apply:'Apply elsewhere',quit:'Quit'},trends:['↘','→','↗'],study:'Explore study options',faith:'Faith leader',faiths:['Christian community','Muslim community','Hindu community','Buddhist community','Interfaith community'],religions:['christmas','eid','diwali','vesak'],month:'Month',team:'Your team',next:'Continue',rank:'Rank',skillNames:{creative:'Creative',education:'Education',performance:'Performance',fitness_sport:'Fitness'},founder:'Founder'
};
