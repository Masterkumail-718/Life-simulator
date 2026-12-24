import {guidance,release} from '../data/worldEvents';
import { finale,exchange,venture,finance, childhood, task05 } from '../config';

export type FeatureId = 'pets'|'hobbies'|'investments'|'founder'|'health' | 'money' | 'activities' | 'relationships' | 'career_school' | 'planner' | 'stats_sheet' | 'life_log' | 'time_scale';
export type Feature = { id: FeatureId; minAge: number; target: string; hint: string };
export const featureRegistry: Record<FeatureId, Feature> = {
  pets:{id:'pets',minAge:0,target:'Pets',hint:guidance.pets},
  hobbies:{id:'hobbies',minAge:finale.practice,target:'Hobbies',hint:guidance.hobbies},
  investments:{id:'investments',minAge:exchange.age,target:'Investments',hint:guidance.investments},
  founder:{id:'founder',minAge:venture.age,target:'Founder',hint:guidance.founder},
  health:{id:'health',minAge:0,target:'Health',hint:release.health},
  money:{id:'money',minAge:finance.unlock,target:'Money',hint:release.money},
  activities: { id: 'activities', minAge: childhood.autoAge, target: 'Activities button', hint: 'Choose a small activity to shape your day.' },
  relationships: { id: 'relationships', minAge: childhood.autoAge, target: 'Relationships button', hint: 'People grow closer when you make time for them.' },
  career_school: { id: 'career_school', minAge: childhood.school.firstAge, target: 'Career button', hint: 'School grows with you, one year at a time.' },
  planner: { id: 'planner', minAge: task05.planner.unlockAge, target: 'Planner button', hint: 'Shape a day that leaves room for what matters.' },
  stats_sheet: { id: 'stats_sheet', minAge: 0, target: 'Stats panel', hint: 'Your strengths shift gently as life unfolds.' },
  life_log: { id: 'life_log', minAge: 0, target: 'Life Log button', hint: 'Your past years stay together in one place.' },
  time_scale: { id: 'time_scale', minAge: childhood.autoAge, target: 'Month / Year switch', hint: 'Choose a month at a time or move through a full year.' },
};
export type FeatureSeen = Partial<Record<FeatureId, boolean>>;

export function unlockedFeatures(age: number) { return Object.values(featureRegistry).filter((feature) => age >= feature.minAge); }
export function unseenFeatures(age: number, seen: FeatureSeen) { return unlockedFeatures(age).filter((feature) => !seen[feature.id]); }
export function markFeatureSeen(seen: FeatureSeen, id: FeatureId): FeatureSeen { return { ...seen, [id]: true }; }

export function introduce(node:HTMLElement,seen:FeatureSeen,id:FeatureId,enabled=true){
 if(seen[id]||!enabled||typeof document!=='undefined'&&document.documentElement.dataset.hints==='off')return;
 node.classList.add('feature-new');
 node.addEventListener('click',()=>{
  seen[id]=true;node.classList.remove('feature-new');
  const hint=document.createElement('p');hint.className='feature-hint';hint.textContent=featureRegistry[id].hint;
  const parent=node.parentElement;
  queueMicrotask(()=>{if(parent?.isConnected){if(parent.tagName==="DETAILS")node.after(hint);else parent.prepend(hint)}});
 },{once:true});
}
