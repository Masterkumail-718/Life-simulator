import type {Stats} from '../config';
export type Profession={
 skills:string[],paths:{name:string,ranks:string[],skill:number}[],
 workplace:string,boss:string,peers:string[],clients:string,rhythm:string,culture:string,scene:string,perk:string,retirement:string,
 rules:{rank:readonly number[],skill:readonly number[],need:readonly number[],risk:readonly number[],hours:number,multipliers:readonly number[],gates:readonly number[],events:readonly number[],paths:readonly number[],injury:number,stress:number,burnout:number,layoff:number,legal:number},
 tasks:[string,string,keyof Stats,string,string,string][],events:[string,string,string][]
};
import {developer} from './careers/technology/software_developer';
import {mechanical_engineer} from './careers/technology/mechanical_engineer';
import {civil_engineer} from './careers/technology/civil_engineer';
import {electrical_engineer} from './careers/technology/electrical_engineer';
import {data_analyst} from './careers/technology/data_analyst';
import {cybersecurity_analyst} from './careers/technology/cybersecurity_analyst';
import {lab_scientist} from './careers/technology/lab_scientist';
import {environmental_scientist} from './careers/technology/environmental_scientist';
import {it_technician} from './careers/technology/it_technician';
import {research_scientist} from './careers/technology/research_scientist';
import {doctor} from './careers/health/doctor';
import {nurse} from './careers/health/nurse';
import {dentist} from './careers/health/dentist';
import {pharmacist} from './careers/health/pharmacist';
import {paramedic} from './careers/health/paramedic';
import {physiotherapist} from './careers/health/physiotherapist';
import {psychologist} from './careers/health/psychologist';
import {care_worker} from './careers/health/care_worker';
import {lab_technician} from './careers/health/lab_technician';
import {public_health_officer} from './careers/health/public_health_officer';
import {accountant} from './careers/business/accountant';
import {bank_clerk} from './careers/business/bank_clerk';
import {financial_analyst} from './careers/business/financial_analyst';
import {marketing_manager} from './careers/business/marketing_manager';
import {hr_officer} from './careers/business/hr_officer';
import {sales_rep} from './careers/business/sales_rep';
import {lawyer} from './careers/business/lawyer';
import {paralegal} from './careers/business/paralegal';
import {consultant} from './careers/business/consultant';
import {insurance_agent} from './careers/business/insurance_agent';
import {graphic_designer} from './careers/creative/graphic_designer';
import {illustrator} from './careers/creative/illustrator';
import {animator} from './careers/creative/animator';
import {musician} from './careers/creative/musician';
import {game_designer} from './careers/creative/game_designer';
import {photographer} from './careers/creative/photographer';
import {writer} from './careers/creative/writer';
import {journalist} from './careers/creative/journalist';
import {video_editor} from './careers/creative/video_editor';
import {architect} from './careers/creative/architect';
import {teacher} from './careers/public/teacher';
import {professor} from './careers/public/professor';
import {civil_servant} from './careers/public/civil_servant';
import {social_worker} from './careers/public/social_worker';
import {librarian} from './careers/public/librarian';
import {tax_officer} from './careers/public/tax_officer';
import {diplomat} from './careers/public/diplomat';
import {urban_planner} from './careers/public/urban_planner';
import {school_administrator} from './careers/public/school_administrator';
import {customs_officer} from './careers/public/customs_officer';
export const professions:Record<string,Profession>={mechanical_engineer,civil_engineer,electrical_engineer,data_analyst,cybersecurity_analyst,lab_scientist,environmental_scientist,it_technician,research_scientist,doctor,nurse,dentist,pharmacist,paramedic,physiotherapist,psychologist,care_worker,lab_technician,public_health_officer,accountant,bank_clerk,financial_analyst,marketing_manager,hr_officer,sales_rep,lawyer,paralegal,consultant,insurance_agent,graphic_designer,illustrator,animator,musician,game_designer,photographer,writer,journalist,video_editor,architect,teacher,professor,civil_servant,social_worker,librarian,tax_officer,diplomat,urban_planner,school_administrator,customs_officer,software_developer:developer};
export const jobCopy={tasks:'Work tasks',requirements:'Requirements',path:'Career path',people:'Colleagues',history:'Job history',event:'Workplace decision',skill:'Professional skills',time:'AP',performance:'Performance',chance:'Success',risk:'Risk',branch:'Switch track',wait:'Months before switching',hours:'hours per week',next:'Next rank',done:'Resolved',setback:'A setback cost you time.',perk:'Perk',retire:'Retirement',learn:'Skill needed',pay:'Pay multiplier',active:'Current path',fee:'Cash',base:'Entry route',boss:'Reports to',culture:'Culture',clients:'Clients',health:'Health',legal:'Legal risk',injury:'Injury',stress:'Stress',burnout:'Burnout',layoff:'Layoff',notYet:'Not yet eligible',notice:'New workplace decision',safety:'Workplace risks'};
