import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const hr_officer:Profession={
 rules:{...professionRules.software,...jobRules.hr_officer},
 skills:["Personnel records","Interviewing","Employee relations","Workforce planning"],
 paths:[{"name":"Relations","ranks":["HR assistant","HR officer","Relations adviser","People partner","Relations director"],"skill":2},{"name":"Planning","ranks":["Staffing clerk","Workforce analyst","Planning specialist","Workforce manager","People chief"],"skill":3},{"name":"Recruitment","ranks":["Recruitment aide","Recruiter","Talent specialist","Hiring lead","Talent director"],"skill":1}],
 "workplace":"People office","boss":"Personnel director, discreet","clients":"Employees and managers","rhythm":"Private meetings between hiring panels","culture":"Hear both sides","peers":["Friendly recruiter","Neutral mediator","Exact payroll officer","Patient trainer"],"perk":"Career coaching sessions.","retirement":"The mentoring network hosts your sendoff.","scene":"job",
 tasks:[
 ["Check leave balances","Compare approved absences","curiosity","Days matched.","A carryover surfaced.","Payroll agreed."],
 ["Draft questions","Focus on job criteria","smarts","Scoring improved.","Bias decreased.","Answers clarified."],
 ["Listen privately","Clarify a workplace concern","happiness","Trust returned.","Facts emerged.","Tension eased."],
 ["Forecast vacancies","Review planned departures","charisma","A gap showed.","Cover aligned.","Hiring began."],
 ["Audit files","Review access permissions","energy","Privacy improved.","Old access ended.","Records matched."],
 ["Train panellists","Practise consistent scoring","smarts","Ratings converged.","Evidence mattered.","Feedback improved."],
 ["Mediate disagreement","Agree communication rules","reputation","Both sides listened.","A plan stuck.","Meetings resumed."],
 ["Design succession","Match development needs","happiness","Deputies emerged.","Training started.","Continuity improved."]],
 events:[
 ["A new hire lacks an induction schedule.","Arrange introductions","Reserve orientation space"],
 ["A leave request vanished during transfer.","Recover approval","Request payroll support"],
 ["An applicant suggests more accessible interviews.","Offer flexible formats","Rent accessible rooms"],
 ["A supervisor wants inconsistent selection criteria.","Revisit the rubric","Hire a panel moderator"],
 ["A staff member reports unwanted comments.","Follow reporting procedures","Arrange independent investigation"],
 ["A team disputes holiday coverage.","Facilitate shift exchanges","Fund temporary cover"],
 ["A candidate requests detailed rejection feedback.","Review panel notes","Offer coaching"],
 ["A promotion complaint raises fairness concerns.","Check scoring evidence","Commission impartial review"],
 ["An employee returns after extended absence.","Plan a supportive return","Fund workstation changes"],
 ["Two departments compete for a specialist.","Explore shared duties","Recruit additional capacity"],
 ["A restructure creates overlapping reporting lines.","Map responsibilities","Engage change advisers"],
 ["A pay review exposes unexplained disparities.","Present adjustment options","Commission compensation analysis"]]
};
