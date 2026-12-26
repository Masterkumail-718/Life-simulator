import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const pilot:Profession={
 rules:{...professionRules.software,...jobRules.pilot},
 skills:["Flight planning","Crew training","Aircraft command","Fleet operations"],
 paths:[{"name":"Command","ranks":["Second officer","Junior first officer","First officer","Senior first officer","Relief captain","Captain","Senior captain","Fleet captain"],"skill":2},{"name":"Operations","ranks":["Reserve pilot","Line pilot","Route pilot","Standards pilot","Duty pilot","Base captain","Chief pilot","Flight operations director"],"skill":3},{"name":"Instruction","ranks":["Junior copilot","Copilot","Training assistant","Ground instructor","Simulator instructor","Training captain","Examiner","Training director"],"skill":1}],
 "workplace":"Airline crew base","boss":"Chief pilot, composed","clients":"Air passengers","rhythm":"Briefings around rostered sectors","culture":"Anyone can raise safety concerns","peers":["Alert first officer","Calm dispatcher","Strict examiner","Supportive cabin lead"],"perk":"Standby flight privileges.","retirement":"Your final arrival earns a crew salute.","scene":"job",
 tasks:[
 ["Review destination forecasts","Review destination weather","curiosity","Fog cleared.","Winds shifted.","Delays emerged."],
 ["Brief crew","Confirm shared expectations","smarts","Questions surfaced.","Roles aligned.","Confidence grew."],
 ["Review sectors","Discuss flight decisions","happiness","Lessons stuck.","Risks surfaced.","Judgement improved."],
 ["Coordinate reserves","Protect crew rest","charisma","Cover held.","Fatigue eased.","Rosters matched."],
 ["Study alternates","Review approved options","energy","Choices widened.","Constraints showed.","Plans settled."],
 ["Run simulator","Practise teamwork","smarts","Calls improved.","Workloads balanced.","Checks aligned."],
 ["Lead flight review","Assess operational margins","reputation","Safety held.","Decisions clarified.","Trust grew."],
 ["Plan fleet training","Coordinate simulator slots","happiness","Ratings renewed.","Queues shrank.","Crews qualified."]],
 events:[
 ["Fog delays the morning departure.","Await authorised clearance","Arrange passenger refreshments"],
 ["A crew document needs verification.","Contact crew control","Arrange certified replacement"],
 ["A trainee earns praise after simulation.","Record the commendation","Sponsor simulator practice"],
 ["An aircraft inspection runs past boarding.","Delay boarding","Request replacement capacity"],
 ["A crew member reports fatigue.","Activate fatigue procedures","Arrange rested relief"],
 ["A connection delay worries passengers.","Update cabin colleagues","Arrange transfer assistance"],
 ["A storm changes destination availability.","Coordinate with dispatch","Reserve diversion support"],
 ["A currency check approaches its deadline.","Request roster adjustment","Book simulator time"],
 ["A runway closure disrupts several sectors.","Review operations options","Fund ground support"],
 ["A new fleet type needs qualified instructors.","Phase conversions","Hire approved trainers"],
 ["A safety report flags unclear briefings.","Revise briefing standards","Commission crew resource training"],
 ["A new route challenges duty limits.","Redesign crew rotations","Fund additional crews"]]
};
