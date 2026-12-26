import {leisure as c,task05} from '../../config';
import type {SkillId} from '../skills';
export const groups={
 outings:['Outings','trips','happiness','Explore somewhere different'],
 shop:['Shopping','budget','happiness','Look for a good find'],
 nature:['Nature and outdoors','explore','curiosity','Get some fresh air'],
 home:['Home life','home','happiness','Spend time at home'],
 art:['Creative','hobby_art','curiosity','Make something of your own'],
 sport:['Sports and fitness','exercise','fitness','Get moving'],
 social:['Social','friends','charisma','Make a shared memory'],
 learn:['Learning','study_focus','smarts','Pick up a new skill'],
 rest:['Wellbeing','energy','energy','Take time to recharge']
} as const;
export const words={together:'Do something together',solo:'Go solo',do:'Start',time:'More time needed',tired:'Low energy',money:'Cash',ap:'AP',bond:'Bond with ',free:'Free',with:' with ',curious:'Your curiosity helped.',calm:'You felt at ease.',trained:'Practice paid off.',rain:'Rain slowed you down.',young:'A new discovery!',labels:{energy:'Energy',fitness:'Fitness',curiosity:'Curiosity',happiness:'Happiness',charisma:'Charisma',smarts:'Smarts'},ends:['made the day brighter.','gave you a moment to remember.','brought a change of pace.']};
type Rule='parent'|'grand'|'child'|'partner'|'friend'|'job'|'car'|'pet'|'school'|'cook'|'family'|'chores'|'home';
export function set(stage:keyof typeof c.ages,group:keyof typeof groups,titles:string,skill?:SkillId,requires?:Rule,paid=false,companion:'none'|'optional'|'required'=['parent','grand','child','partner','friend','family'].includes(requires??'')?'required':'optional'){
 const [minAge,maxAge]=c.ages[stage],[,icon,stat,desc]=groups[group];
 return titles.split('|').map(title=>{
 const key='act_'+stage+'_'+title.toLowerCase().replace(/\W+/g,'_');
 return {key,group,title,desc,minAge,maxAge,cost:paid?c.price:requires==='chores'?-c.reward:0,ap:task05.planner.actionPointCost,companion,skill,requires,icon,
 stats:group==='rest'?{energy:c.rest,happiness:c.bonus}:{energy:c.energy,[stat]:c.gain},
 modifiers:['temperament','skill','context'],flags:{outdoors:group==='nature'||group==='sport'},resultText:key};
 });
}
export type Entry=ReturnType<typeof set>[number];
export const catalog:Entry[]=[];
