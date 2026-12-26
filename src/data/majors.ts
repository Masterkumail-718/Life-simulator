import { uni } from '../config';
const rows=[
 ['Engineering','education','Civil|Mechanical|Electrical|Chemical|Aerospace','engineer'],
 ['Medicine and health','education','Medicine|Nursing|Dentistry|Pharmacy|Public health','health_specialist'],
 ['Business','performance','Business admin|Accounting|Finance|Economics|Marketing','analyst'],
 ['Arts and design','creative','Graphic design|Fine art|Architecture|Film|Music','designer'],
 ['Computing','education','Computer science|Software engineering|Data science|Cybersecurity|Game development','developer'],
 ['Law and society','performance','Law|Legal studies|Criminology|International relations|Public administration','policy_adviser'],
 ['Science','education','Physics|Chemistry|Biology|Mathematics|Environmental science','researcher'],
 ['Humanities','creative','History|Literature|Psychology|Philosophy|Education','teacher']
] as const;
export const majors=rows.flatMap(([field,skill,names,career],i)=>names.split('|').map((name,j)=>{
 const key=name.toLowerCase().replaceAll(' ','_'),difficulty=Number(uni.difficulty[i][j]);
 const years=Array.from({length:uni.maxYears-uni.minYears+1},(_,n)=>Math.min(uni.maxYears,uni.minYears+n+Number(difficulty===uni.maxTier)));
 return {field,key,name,difficulty,years,minTier:Number(uni.minimum[i][j]),weight:uni.weights[difficulty-1],
 skills:[skill,skill==='education'?'performance':'education'] as const,careers:[career,key+'_specialist']};
}));
for(const [key,name,field] of [['physiotherapy','Physiotherapy','Medicine and health'],['social_work','Social work','Law and society'],['library_science','Library science','Humanities']]){
 const template=majors.find(v=>v.field===field)!;
 majors.push({...template,key,name,careers:[key+'_specialist']});
}
export type Major=typeof majors[number];
