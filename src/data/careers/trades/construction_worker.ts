import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const construction_worker:Profession={
 rules:{...professionRules.software,...jobRules.construction_worker},
 skills:["Site logistics","Finishing","Groundworks","Gang coordination"],
 paths:[{"name":"Groundworks","ranks":["Labourer","Groundworker","Drainage hand","Groundworks specialist","Gang leader","Groundworks foreman","Civil works supervisor"],"skill":2},{"name":"Coordination","ranks":["Site helper","Skilled worker","Ganger","Section lead","Assistant foreman","General foreman","Site supervisor"],"skill":3},{"name":"Finishing","ranks":["Finish helper","Decorating hand","Finisher","Senior finisher","Finishing lead","Finishing foreman","Handover manager"],"skill":1}],
 "workplace":"Housing site","boss":"Works foreman, alert","clients":"Housing associations","rhythm":"Early toolbox talk and daylight work","culture":"Report hazards immediately","peers":["Strong labourer","Careful mason","Friendly painter","Alert banksman"],"perk":"Employer-funded trade tasters.","retirement":"You point out the homes you helped build.","scene":"job",
 tasks:[
 ["Stage materials","Organise delivery zones","curiosity","Paths cleared.","Loads arrived.","Handling eased."],
 ["Inspect surfaces","Mark finishing defects","smarts","Dents surfaced.","Edges aligned.","Walls passed."],
 ["Review site levels","Compare survey markers","happiness","Heights matched.","A dip showed.","Drainage improved."],
 ["Brief labourers","Explain work areas","charisma","Teams separated.","Waiting fell.","Access held."],
 ["Count bricks","Track daily supplies","energy","Stock matched.","Waste fell.","Orders aligned."],
 ["Review snag lists","Confirm completed fixes","smarts","Doors closed.","Trim aligned.","Paint matched."],
 ["Schedule earthworks","Respect survey boundaries","reputation","Soil stayed contained.","Footings cleared.","Levels held."],
 ["Coordinate handover","Check finished plots","happiness","Keys arrived.","Homes opened.","Families toured."]],
 events:[
 ["Rain turns a walkway slippery.","Close the route","Rent safety mats"],
 ["A brick delivery blocks pedestrian access.","Redirect unloading","Hire traffic support"],
 ["A resident thanks the crew for tidiness.","Share good practice","Supply cleanup kits"],
 ["A trench barrier is damaged.","Secure the area","Replace certified barriers"],
 ["A delivery lacks unloading space.","Delay arrival","Rent storage nearby"],
 ["A survey mark disappears under debris.","Notify the surveyor","Commission remarking"],
 ["A heat warning affects outdoor work.","Adjust work hours","Hire cooling shelters"],
 ["A neighbour reports construction dust.","Review dust controls","Order containment screens"],
 ["A finish crew arrives before rooms are ready.","Reassign cleared rooms","Book return visits"],
 ["A damaged scaffold closes an elevation.","Suspend access","Hire certified inspectors"],
 ["A wet season delays several plots.","Reorder indoor tasks","Rent weather protection"],
 ["A housing handover reveals unfinished paths.","Coordinate safe access","Hire paving support"]]
};
