import {healthRules as c} from '../config';
import {countries} from './countries';
import {costs} from './costs';
const rows=[
 'Cold|Flu|Stomach bug|Ear infection|Throat infection|Pneumonia|Sinus infection|Skin infection|Bronchitis|Food poisoning',
 'Sprain|Broken bone|Bruise|Sports injury|Work injury|Concussion|Shoulder injury|Hip fracture|Knee injury|Back strain',
 'Allergies|Asthma|Migraine|Diabetes|High blood pressure|Heart disease|Arthritis|Back pain|Vision loss|Hearing loss',
 'Lung cancer|Skin cancer|Breast cancer|Bowel cancer|Kidney disease|Dementia|Chronic lung disease|Stroke|Severe infection|Pregnancy complication',
 'Depression|Anxiety|Burnout|Sleep disorder|Panic disorder|Nicotine dependence|Alcohol dependence|Substance dependence|Gambling disorder|Grief related stress'
];
export const kinds=['illness','injury','chronic','mental'];
export const habits=['smoking','alcohol','drugs','gambling'] as const;
export type Habit=typeof habits[number];
const attached=['nicotine_dependence','alcohol_dependence','substance_dependence','gambling_disorder'];
export const conditions=rows.flatMap((row,i)=>row.split('|').map((name,j)=>{
 const key=name.toLowerCase().replaceAll(' ','_'),severity=Number(c.severity[i][j]),group=Math.min(i,2)+Number(i===4);
 const type=kinds[group],chronic=group===2&&!['pregnancy_complication','severe_infection','stroke'].includes(key);
 return {key,name,type,severity,duration:chronic?0:c.duration[severity-1],weights:c.ageWeights[group],
  triggers:{low:c.low,stress:group===3?1:c.stress,debt:c.sleep,habit:c.habit,country:c.country,job:group===1?c.job:0},
  effects:c.effect.map(n=>n*severity),cost:c.cost*severity,treated:!['dementia','hearing_loss','vision_loss'].includes(key),complications:severity>=2,
  habit:habits[attached.indexOf(key)]};
}));
export const conditionByKey=Object.fromEntries(conditions.map(v=>[v.key,v]));
export const flags=Object.fromEntries(countries.map(v=>[v.id,{
 smoking:!['BT'].includes(v.id),alcohol:v.legal.drinkingAge!==null&&!['SA','IR','AF','KW','MV'].includes(v.id),
 drugs:!['SG','SA','ID','AE','JP','IR','PK','QA','MY','CN'].includes(v.id),gambling:costs[v.id].gamblingAllowed
}]));
export const h={
 title:'Health',back:'Back to life',active:'Current conditions',hidden:'Symptoms awaiting assessment',clear:'No active conditions',severity:'Severity',
 months:'months',chronic:'Ongoing',managed:'Managed',next:'Continue',rest:'Rest',doctor:'See a doctor',treatment:'Take treatment',plan:'Follow a care plan',ignore:'Ignore symptoms',counsel:'Counselling',assess:'Request a check-up',
 diet:['Poor','Normal','Healthy'],exercise:['None','Light','Regular','Intense'],food:'Diet',activity:'Exercise',mental:'Wellbeing',burn:'Burnout',alone:'Loneliness',
 habit:'Habits and recovery',smoking:'Smoking',alcohol:'Alcohol',drugs:'Drugs',gambling:'Gambling',start:'Struggle with',help:'Get help to quit',risk:'Dependence can hurt your health, relationships and finances.',return:'A difficult week brought a setback. Support is still available.',stop:'You ask for help and start making changes.',recover:'Your recovery plan is helping.',strain:'Someone close notices a change and offers support.',
 support:'You are feeling isolated. A familiar voice could help.',exhausted:'You have been running on empty. It may be time to slow down.',need:'You need more funds for this choice.',
 onset:['Your energy dips.','Something feels different.','You notice new symptoms.'],found:'A check-up identifies',better:'You feel better after',worse:'You need more support with',profile:'You can choose support that works for you.',layers:['Grey hair','Fine lines','Glasses','Walking aid'],symbols:['◒','≋','⚯','⌠'],action:'This month',age:'Age',
};
