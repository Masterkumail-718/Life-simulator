import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const soldier:Profession={
 rules:{...professionRules.software,...jobRules.soldier},
 skills:["Field fitness","Logistics","Disaster relief","Team leadership"],
 paths:[{"name":"Relief","ranks":["Recruit","Private","Lance corporal","Corporal","Sergeant","Staff sergeant","Warrant officer"],"skill":2},{"name":"Leadership","ranks":["Cadet","Officer trainee","Second lieutenant","Lieutenant","Captain","Major","Lieutenant colonel"],"skill":3},{"name":"Supply","ranks":["Stores recruit","Supply private","Stores corporal","Supply sergeant","Logistics sergeant","Quartermaster aide","Quartermaster"],"skill":1}],
 "workplace":"Service barracks","boss":"Sergeant major, disciplined","clients":"Communities requesting relief","rhythm":"Morning parade and duty rotations","culture":"Account for every teammate","peers":["Quiet medic","Resourceful quartermaster","Loyal recruit","Fair instructor"],"perk":"Service housing allowance.","retirement":"A reunion celebrates your relief deployments.","scene":"job",
 tasks:[
 ["Attend parade","Review team readiness","curiosity","Timing matched.","Morale rose.","Standards held."],
 ["Count blankets","Reconcile relief supplies","smarts","Bundles matched.","Shortages showed.","Stores cleared."],
 ["Prepare shelters","Coordinate community support","happiness","Beds opened.","Families arrived.","Comfort improved."],
 ["Lead exercises","Assign support duties","charisma","Roles clarified.","Trust grew.","Teams rotated."],
 ["Train endurance","Respect recovery periods","energy","Stamina grew.","Pace settled.","Fatigue eased."],
 ["Organise donations","Sort requested items","smarts","Waste fell.","Boxes shipped.","Needs matched."],
 ["Coordinate cleanup","Support local responders","reputation","Parks reopened.","Roads cleared.","Volunteers joined."],
 ["Mentor recruits","Review welfare needs","happiness","Confidence returned.","Concerns surfaced.","Retention rose."]],
 events:[
 ["A recruit struggles with homesickness.","Offer peer support","Arrange welfare services"],
 ["A uniform delivery lacks correct sizes.","Coordinate exchanges","Order replacements"],
 ["A village thanks the relief team.","Share recognition","Host community tea"],
 ["Heat interrupts outdoor training.","Postpone exertion","Hire shaded facilities"],
 ["A barracks repair displaces a section.","Coordinate room changes","Book temporary quarters"],
 ["A flood shelter needs extra bedding.","Review available stores","Purchase relief kits"],
 ["A teammate requests compassionate leave.","Arrange duty swaps","Fund relief travel"],
 ["A relief convoy faces road closures.","Consult civilian authorities","Arrange alternate transport"],
 ["A training assessment conflicts with recovery.","Seek revised duties","Book another assessment"],
 ["A community exercise needs accessible shelters.","Review venue suitability","Rent accessible units"],
 ["A deployment strains family support services.","Adjust leave rotations","Fund family liaison"],
 ["A regional emergency requires joint leadership.","Coordinate relief agencies","Establish a support centre"]]
};
