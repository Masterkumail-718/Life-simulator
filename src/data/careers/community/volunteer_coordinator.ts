import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const volunteer_coordinator:Profession={
 rules:{...professionRules.software,...jobRules.volunteer_coordinator},
 skills:["Volunteer screening","Orientation","Role matching","Volunteer retention"],
 paths:[{"name":"Placement","ranks":["Signup aide","Placement clerk","Volunteer coordinator","Placement adviser","Project matcher","Placement lead","Placement director"],"skill":2},{"name":"Retention","ranks":["Roster aide","Roster officer","Volunteer adviser","Engagement manager","Volunteer head","Regional coordinator","Volunteer director"],"skill":3},{"name":"Training","ranks":["Welcome helper","Induction aide","Volunteer trainer","Mentor lead","Training coordinator","Learning manager","Academy leader"],"skill":1}],
 "workplace":"Volunteer hub","boss":"Engagement director, welcoming","clients":"Community volunteers","rhythm":"Recruitment calls and weekend projects","culture":"Respect donated time","peers":["Enthusiastic recruiter","Practical mentor","Careful screener","Warm host"],"perk":"Volunteer exchange trips.","retirement":"Your first recruits organise a reunion.","scene":"job",
 tasks:[
 ["Read applications","Check role suitability","curiosity","Skills surfaced.","Needs aligned.","Questions formed."],
 ["Welcome recruits","Explain project duties","smarts","Nerves settled.","Names stuck.","Teams formed."],
 ["Match helpers","Compare interests","happiness","Gardeners joined.","Readers volunteered.","Skills fit."],
 ["Review dropouts","Ask about obstacles","charisma","Barriers surfaced.","Hours changed.","Helpers returned."],
 ["Verify references","Follow placement policy","energy","Checks cleared.","Roles opened.","Safety held."],
 ["Coach buddies","Model friendly support","smarts","Mentors listened.","Pairs clicked.","Confidence grew."],
 ["Fill rosters","Respect availability","reputation","Slots filled.","Breaks held.","Travel eased."],
 ["Recognise service","Celebrate contributions","happiness","Thanks flowed.","Retention rose.","Stories spread."]],
 events:[
 ["A signup sheet exposes phone numbers.","Replace with private registration","Buy secure forms"],
 ["A volunteer needs flexible hours.","Offer shorter roles","Arrange remote materials"],
 ["A retired teacher offers mentoring.","Check placement needs","Fund mentor induction"],
 ["A helper lacks required clearance.","Delay restricted placement","Arrange approved screening"],
 ["A project attracts too many volunteers.","Create a waiting list","Add supervised activities"],
 ["A recruit struggles with travel costs.","Find nearer duties","Provide travel vouchers"],
 ["A supervisor expects unpaid overtime.","Reaffirm agreed limits","Arrange paid relief"],
 ["A buddy pairing leaves someone isolated.","Rematch volunteers","Host a social evening"],
 ["A weekend cleanup loses its team leader.","Appoint trained cover","Hire project supervision"],
 ["A volunteer award overlooks remote helpers.","Recognise online roles","Send appreciation parcels"],
 ["A partner requests specialist volunteers.","Audit available skills","Fund targeted recruitment"],
 ["A national project requires consistent induction.","Standardise welcome sessions","Commission training materials"]]
};
