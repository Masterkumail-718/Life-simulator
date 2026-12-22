import {format} from './money';
import {uni as c,life} from './config';
import {type Save,record} from './life';
import {major,type Track} from './university';
import {gradeClass} from './student';
import {grad,d} from './data/student';
import {schedule} from './teen';
export type Degree={major:string,track:Track,gpa:number,classification:string,month:number,careers:string[]};
export function graduate(s:Save){
 const t=s.university;
 if(t.mode!=='graduate'||t.queue.length)return;
 const m=major(s);
 s.degree={major:m.key,track:t.track,gpa:s.gpa,classification:grad.classes[gradeClass(s.gpa)],month:s.ageMonths,careers:[...m.careers]};
 s.degrees.push(s.degree);
 record(s,[grad.awarded,m.name,grad.tracks[t.track],s.degree.classification].join(' · '),['degree']);
 t.mode='choice';t.job=-1;t.society=-1;t.intern=false;t.paused=false;
 schedule(s);
}
export function summary(s:Save){
 const t=s.university;
 const friends=[...t.friends,...t.roommates,...s.people.filter(p=>p.schoolSocial?.bonded||p.id==='friend').map(p=>({name:p.name,bond:p.closeness}))];
 const best=friends.sort((a,b)=>b.bond-a.bond)[0];
 return [[grad.degree,grad.tracks[t.track]+' · '+major(s).name],[grad.summary,grad.classes[gradeClass(s.gpa)]],
 [grad.best,t.best],[grad.friend,best?.name??d.none],[grad.highlight,t.highlight||d.none],[grad.debt,format(s,s.debtTotal)]];
}
export function higher(s:Save){
 const degree=s.degree;
 if(!degree)return [];
 return (Object.keys(c.higher) as (keyof typeof c.higher)[]).filter(key=>
  (key==='master'||key==='phd'||key===degree.major)&&!s.degrees.some(v=>v.major===degree.major&&v.track===key))
  .map(key=>{const durations=c.higher[key];return {key,years:durations[durations.length-1-Math.floor(s.gpa*durations.length/(life.points+1))]}});
}
