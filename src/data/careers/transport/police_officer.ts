import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const police_officer:Profession={
 rules:{...professionRules.software,...jobRules.police_officer},
 skills:["Witness interviewing","Public liaison","Case review","Duty supervision"],
 paths:[{"name":"Investigation","ranks":["Probationer","Officer","Investigator","Detective","Senior detective","Detective sergeant","Detective inspector","Investigation chief"],"skill":2},{"name":"Command","ranks":["Cadet","Constable","Senior constable","Sergeant","Inspector","Superintendent","Deputy chief","Chief"],"skill":3},{"name":"Community","ranks":["Beat trainee","Beat officer","Liaison officer","School liaison","Community sergeant","Community inspector","Outreach commander","Community chief"],"skill":1}],
 "workplace":"Community station","boss":"Inspector, measured","clients":"Residents seeking assistance","rhythm":"Watch briefings and incident reports","culture":"Accountability and restraint","peers":["Patient constable","Exact records clerk","Calm dispatcher","Empathetic advocate"],"perk":"Service language classes.","retirement":"A community group honours your years of mediation.","scene":"job",
 tasks:[
 ["Take statements","Record witness accounts","curiosity","Details aligned.","Times clarified.","A gap surfaced."],
 ["Attend forums","Hear local concerns","smarts","Neighbours spoke.","Trust grew.","Priorities shifted."],
 ["Review reports","Check supporting evidence","happiness","Records matched.","Errors reversed.","A fact emerged."],
 ["Brief the watch","Clarify welfare duties","charisma","Roles aligned.","Staff settled.","Calls moved."],
 ["Confirm timelines","Compare recorded accounts","energy","Dates matched.","Doubts surfaced.","Context returned."],
 ["Mediate disputes","Support voluntary dialogue","smarts","Voices softened.","A truce held.","Neighbours agreed."],
 ["Audit case files","Check disclosure records","reputation","Notes improved.","Gaps closed.","Reviews passed."],
 ["Supervise complaints","Protect impartial handling","happiness","Reasons clarified.","Trust returned.","Standards rose."]],
 events:[
 ["A witness requests language assistance.","Arrange approved interpretation","Book specialist translation"],
 ["A resident reports lost belongings.","Check property records","Arrange accessible intake"],
 ["A school invites a road safety talk.","Prepare age-appropriate guidance","Fund demonstration materials"],
 ["A caller needs a welfare referral.","Coordinate support services","Arrange specialist outreach"],
 ["A neighbourhood dispute draws a crowd.","Prioritise de-escalation","Request mediation support"],
 ["A report contains an incorrect address.","Verify and correct","Arrange records assistance"],
 ["A witness requests privacy protections.","Explain available safeguards","Seek victim support"],
 ["A complaint involves a colleague.","Refer through independent channels","Fund impartial assessment"],
 ["A public event requires accessible guidance.","Meet organisers","Commission multilingual materials"],
 ["A case review finds delayed updates.","Set contact reminders","Assign liaison support"],
 ["A shift survey highlights officer burnout.","Rebalance watch duties","Fund wellbeing sessions"],
 ["A public inquiry requests accountability records.","Compile verified information","Arrange external oversight"]]
};
