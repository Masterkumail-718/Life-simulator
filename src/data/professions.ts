import type {Stats} from '../config';
export type Profession={
 skills:string[],paths:{name:string,ranks:string[],skill:number}[],
 workplace:string,boss:string,peers:string[],clients:string,rhythm:string,culture:string,scene:string,perk:string,retirement:string,
 rules:{rank:readonly number[],skill:readonly number[],need:readonly number[],risk:readonly number[],hours:number,multipliers:readonly number[],gates:readonly number[],events:readonly number[],paths:readonly number[],injury:number,stress:number,burnout:number,layoff:number,legal:number},
 tasks:[string,string,keyof Stats,string,string,string][],events:[string,string,string][]
};
import {developer} from './careers/technology/software_developer';
export const professions:Record<string,Profession>={software_developer:developer};
export const jobCopy={tasks:'Work tasks',requirements:'Requirements',path:'Career path',people:'Colleagues',history:'Job history',event:'Workplace decision',skill:'Professional skills',time:'AP',performance:'Performance',chance:'Success',risk:'Risk',branch:'Switch track',wait:'Months before switching',hours:'hours per week',next:'Next rank',done:'Resolved',setback:'A setback cost you time.',perk:'Perk',retire:'Retirement',learn:'Skill needed',pay:'Pay multiplier',active:'Current path',fee:'Cash',base:'Entry route',boss:'Reports to',culture:'Culture',clients:'Clients',health:'Health',legal:'Legal risk',injury:'Injury',stress:'Stress',burnout:'Burnout',layoff:'Layoff',notYet:'Not yet eligible',notice:'New workplace decision',safety:'Workplace risks'};
