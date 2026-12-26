import {type Save,yearsAt,schoolGradeName} from '../life';
import {life,childhood,task05,finance,relations,finale,later} from '../config';
import {format,netWorth,summary as totals} from '../money';
import {byKey} from '../data/careers';
import {title} from '../work';
import {tabs,phrases as p,titles,notes,copy} from '../data/interface';
import {extra} from '../data/worldEvents';
import {figure} from './cards';
import {paths} from './icons';
export type Tab=keyof typeof tabs;
export type Actions=Record<string,()=>void>;
type Read=(s:Save)=>string;
export type Row={key:string,tab:Tab,group:string,icon:string,category:string,title:string,description:Read,badge:Read,unlocked:(s:Save)=>boolean,open:(actions:Actions,s:Save)=>void};
import '../data/activities/childhood';
import '../data/activities/shared';
import '../data/activities/young';
import '../data/activities/adult';
import {professions,jobCopy} from '../data/professions';
import {guide} from '../data/programs';
import {catalog,groups} from '../data/activities/catalog';
import {available} from '../leisure';
import {chips} from './leisure';
export const rows:Row[]=[];
const age=(s:Save)=>yearsAt(s.ageMonths),adult=(s:Save)=>age(s)>=life.finalAge,manual=(s:Save)=>age(s)>=childhood.autoAge;
const student=(s:Save)=>!!s.child.school&&!adult(s),work=(s:Save)=>adult(s)&&s.university.mode==='work',money=(s:Save)=>age(s)>=finance.unlock;
export const jobTitle=(s:Save)=>s.later.retired?p.retired:s.work.job?title(s,byKey[s.work.job.key]):s.university.mode==='study'?p.study:adult(s)?s.firms[0]?.name||p.job:s.child.school?schoolGradeName(s):p.child;
const cash=(s:Save)=>format(s,adult(s)?s.cash:s.teen.money);
function add(tab:Tab,key:string,action:string,unlocked:Row['unlocked'],description:Read=()=>notes[key],group='',icon=key,label=titles[key],badge:Read=()=>''){
 rows.push({key,tab,group,icon,category:(paths[icon]??paths.trips).split('/')[0],title:label,description:s=>tab==="money"?figure(s,key)??description(s):description(s),badge,unlocked,open:a=>key==='daily_plan'?a[action]():a['row:'+key]()});
}
for(const k of ['school','quiz'])add('career',k,'career',student);

add('career','university','career',adult);
add('career','job','career',s=>!!s.work.job,s=>jobTitle(s)+' · '+p.rank+' '+((s.work.job?.rank??0)+1));
for(const [key,name] of Object.entries({job_event:jobCopy.event,job_requirements:jobCopy.requirements,job_path:jobCopy.path,job_skills:jobCopy.skill,job_people:jobCopy.people,job_history:jobCopy.history})){
 add('career',key,'career',s=>!!s.work.job&&!!professions[s.work.job.key]&&(key!=='job_event'||s.work.job.decision>=0),s=>professions[s.work.job!.key].workplace,'','job',name);
}
add('career','career_guide','career',()=>true,()=>guide.desc,'','skills',guide.title);
add('career','job_search','career',s=>work(s)&&!s.later.retired&&!s.work.prison);
add('career','skills','skills',manual);
add('career','businesses','career',work,s=>s.firms.map(f=>f.name).join(', ')||notes.businesses,'','businesses',titles.businesses,s=>s.firms.some(f=>f.alerts.length)?p.busy:'');
add('career','higher_study','career',s=>!!s.degree);
add('career','retirement','career',s=>s.later.retired||age(s)>=later.retire);
add('money','pocket','money',s=>money(s)&&!adult(s),cash,'','tab_money');
add('money','budget','money',adult);
add('money','savings','money',money,s=>format(s,s.money.savings));
for(const k of ['debts','home','vehicles','properties','lifestyle','investments','taxes_pension'])add('money',k,k,s=>adult(s)&&(!s.work.prison||['debts','taxes_pension'].includes(k)),undefined,'',k,titles[k],s=>k==='debts'&&s.money.arrears?p.busy:'');
add('people','family','relationships',()=>true);
add('people','partner','partners',s=>!!s.relations.partner,s=>s.relations.partner?.name||notes.partner);
add('people','friends','partners',s=>age(s)>=relations.age);
add('people','children','relationships',s=>adult(s)||!!s.family.children.length);
add('people','classmates_colleagues','classmates',s=>student(s)||!!s.work.job||s.university.mode==='study');
add('people','family_tree','tree',manual);
add('people','dating','partners',s=>age(s)>=relations.age&&!s.relations.partner);
for(const e of catalog)add('activities',e.key,e.key,s=>available(s,e),s=>chips(s,e),groups[e.group][0],e.icon,e.title);
add('activities','daily_plan','planner',s=>age(s)>=task05.planner.unlockAge);
for(const [i,line] of ['play_toys play_games','study_focus practice','exercise diet doctor habits rest taste','social_hangout parents','','trips','pets'].entries()){
 for(const key of line.split(' ').filter(Boolean)){
  const icon=({rest:'energy',taste:'diet',parents:'family'} as Record<string,string>)[key]||key;
  add('activities',key,key,s=>manual(s)&&(!['play_toys','play_games','study_focus','taste','trips','parents'].includes(key)||age(s)<=12)&&(key!=='practice'||age(s)>=6)&&(!['diet','exercise'].includes(key)||age(s)>=13)&&(key!=='habits'||adult(s))&&(key!=='pets'||!!s.extra.pet||age(s)>=finale.adopt),undefined,p.group[i],icon);
 }
 if(i===4)Object.keys(paths).filter(k=>k.startsWith('hobby_')).forEach((k,j)=>add('activities',k,'hobbies',s=>age(s)>=finale.practice,s=>extra.skills[j]+' · '+s.extra.levels[j]+'/'+life.points,p.group[i],k,extra.skills[j]));
}
export function summary(s:Save,tab:Tab){
 const m=s.money,t=totals(m.lines);
 if(tab==='career')return [jobTitle(s),s.work.job?p.salary+' '+format(s,m.lines.salary):s.teen.score>=0?titles.school+' '+s.teen.score+'%':'',...s.firms.map(f=>f.name)].filter(Boolean).join(' · ');
 if(tab==='money')return adult(s)?[p.cash+' '+cash(s),p.worth+' '+format(s,netWorth(s)),p.income+' '+format(s,t.income),p.out+' '+format(s,t.out)].join(' · '):money(s)?p.pocket+' '+cash(s):copy.empty;
 if(tab==='people'){const names=[...s.people,...s.relations.friends].sort((a,b)=>b.closeness-a.closeness);
 return [names.length+s.family.children.length+Number(!!s.relations.partner)+' '+p.people,...names.slice(0,2).map(n=>n.name)].join(' · ')}
 return copy.energy+' '+Math.round(s.stats.energy*life.points)+'%'+(age(s)>=task05.planner.unlockAge?' · '+s.planner.hours.rest+' '+p.free:'');
}
