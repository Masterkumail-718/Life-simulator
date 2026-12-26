import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const smuggler:Profession={
 rules:{...professionRules.software,...jobRules.smuggler},
 skills:["Risk judgement","Border consequences","Cargo disputes","Crew allegiance"],
 paths:[{"name":"Cargo","ranks":["Dock outsider","Cargo recruit","Smuggler","Seized cargo claimant","Disputed trader","Cargo defendant","Hearing witness","Port caution"],"skill":2},{"name":"Crew","ranks":["Harbour newcomer","Crew associate","Trusted regular","Senior associate","Crew favourite","Crew rival","Faction leader","Disgraced principal"],"skill":3},{"name":"Border","ranks":["Reluctant traveller","Questioned traveller","Known offender","Restricted traveller","Hearing regular","Appeal claimant","Former courier","Reform speaker"],"skill":1}],
 "workplace":"Harbour outskirts","boss":"Cargo boss, cold","clients":"Affected dockworkers","rhythm":"Long absences and anxious returns","culture":"Seizures turn friends against friends","peers":["Bitter rival","Uneasy sailor","Worried partner","Former courier"],"perk":"A dock charity offers retraining.","retirement":"You watch lawful ferries from shore.","scene":"job",
 tasks:[
 ["Decline a crossing","Consider family costs","curiosity","You stayed.","Dinner mattered.","Tension eased."],
 ["Read seizure notices","Understand official consequences","smarts","Limits clarified.","Pride fell.","Risk grew."],
 ["Renounce cargo","Reject disputed ownership","happiness","Claims stopped.","A burden lifted.","A quarrel ended."],
 ["Question allegiance","Discuss broken promises","charisma","Trust cracked.","Friends spoke.","Pressure eased."],
 ["Recall absences","Review missed milestones","energy","Regret surfaced.","Priorities shifted.","Home beckoned."],
 ["Face restrictions","Accept travel limits","smarts","Plans changed.","Anxiety eased.","Rules held."],
 ["Settle cargo claims","Attend lawful proceedings","reputation","Owners spoke.","Terms emerged.","Costs settled."],
 ["Dissolve ties","Leave a dock dispute","happiness","Voices cooled.","Rivalry faded.","Work ended."]],
 events:[
 ["A seized consignment leaves unpaid wages.","Hear worker concerns","Contribute back pay"],
 ["A relative fears another absence.","Stay with family","Arrange family support"],
 ["A dock charity advertises training.","Attend orientation","Buy course materials"],
 ["A rival claims the seized cargo.","Avoid confrontation","Seek maritime counsel"],
 ["A port restriction disrupts travel.","Respect the restriction","Book lawful alternatives"],
 ["A crew member requests help returning home.","Contact welfare services","Fund return travel"],
 ["A confiscation notice lists disputed property.","Request clarification","Hire claims advice"],
 ["A former associate demands renewed loyalty.","End the conversation","Seek exit assistance"],
 ["A port inquiry examines worker losses.","Provide testimony","Fund representation"],
 ["A fine threatens household stability.","Discuss repayment options","Pay an instalment"],
 ["A sailor asks you to discourage new recruits.","Share consequences","Support harbour outreach"],
 ["A final hearing decides compensation for dockworkers.","Accept responsibility","Contribute settlement funds"]]
};
