import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const train_driver:Profession={
 rules:{...professionRules.software,...jobRules.train_driver},
 skills:["Route learning","Traction knowledge","Train handling","Rail operations"],
 paths:[{"name":"Driving","ranks":["Driver trainee","Relief driver","Train driver","Express driver","Senior driver","Driver assessor"],"skill":2},{"name":"Operations","ranks":["Depot driver","Line driver","Driver leader","Duty controller","Depot chief","Rail manager"],"skill":3},{"name":"Instruction","ranks":["Trainee operator","Qualified operator","Driver mentor","Traction instructor","Examiner","Training chief"],"skill":1}],
 "workplace":"Rail depot","boss":"Driver manager, deliberate","clients":"Rail commuters","rhythm":"Early sign-on and scheduled relief","culture":"Report every irregularity","peers":["Exact signaller","Warm conductor","Calm instructor","Vigilant platform lead"],"perk":"Rail travel pass.","retirement":"Colleagues wave from your final platform.","scene":"job",
 tasks:[
 ["Review route notices","Check temporary changes","curiosity","Updates registered.","Stops aligned.","Restrictions surfaced."],
 ["Study fleet manuals","Compare approved stock","smarts","Differences clicked.","Questions cleared.","Knowledge grew."],
 ["Review journey logs","Discuss smooth running","happiness","Comfort rose.","Timing improved.","Energy fell."],
 ["Plan relief points","Check roster connections","charisma","Handoffs held.","Cover matched.","Delays shrank."],
 ["Observe platforms","Review stopping arrangements","energy","Markers matched.","Concerns surfaced.","Clearance came."],
 ["Attend traction class","Refresh equipment knowledge","smarts","Assessment passed.","Skills returned.","Answers improved."],
 ["Mentor trainees","Debrief supervised runs","reputation","Confidence rose.","Awareness grew.","Feedback stuck."],
 ["Coordinate disruption","Support control decisions","happiness","Passengers informed.","Services resumed.","Queues eased."]],
 events:[
 ["A route notice lacks a revision date.","Confirm with control","Request certified briefing"],
 ["A cab defect appears at sign-on.","Report the fault","Request approved repairs"],
 ["A trainee passes route assessment.","Welcome the driver","Sponsor route materials"],
 ["A platform change affects accessible boarding.","Notify the conductor","Arrange platform support"],
 ["A fallen tree closes the line.","Await control instructions","Arrange replacement coaches"],
 ["A relief driver misses a connection.","Escalate to rostering","Call reserve staff"],
 ["A new train type requires certification.","Restrict duties appropriately","Book conversion training"],
 ["A passenger alarm delays departure.","Follow incident policy","Request station assistance"],
 ["A timetable leaves little turnaround margin.","Report scheduling pressure","Fund timetable analysis"],
 ["A simulator backlog delays driver assessments.","Prioritise expiring qualifications","Rent simulator capacity"],
 ["A depot merger changes route coverage.","Map qualified crews","Sponsor route learning"],
 ["A rail review identifies fatigue concerns.","Revise duty proposals","Commission roster research"]]
};
