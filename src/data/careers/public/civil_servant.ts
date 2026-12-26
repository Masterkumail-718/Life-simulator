import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const civil_servant:Profession={
 rules:{...professionRules.software,...jobRules.civil_servant},
 skills:["Case administration","Public consultation","Policy drafting","Service delivery"],
 paths:[{"name":"Policy","ranks":["Policy aide","Policy officer","Adviser","Senior adviser","Policy lead","Deputy director","Policy director"],"skill":2},{"name":"Administration","ranks":["Case clerk","Case officer","Section leader","Service manager","Area head","Commissioner","Permanent secretary"],"skill":3},{"name":"Consultation","ranks":["Public aide","Liaison officer","Consultation officer","Engagement adviser","Public lead","Consultation head","Participation director"],"skill":1}],
 "workplace":"Ministry office","boss":"Permanent secretary, impartial","clients":"Public service applicants","rhythm":"Briefings and case deadlines","culture":"Keep decisions politically neutral","peers":["Exact clerk","Candid adviser","Cautious economist","Helpful liaison"],"perk":"Interdepartmental secondments.","retirement":"Your plain-language forms outlast several administrations.","scene":"job",
 tasks:[
 ["Sort applications","Check required fields","curiosity","Files cleared.","Gaps appeared.","Queues eased."],
 ["Read submissions","Group public concerns","smarts","Patterns emerged.","Voices differed.","Priorities shifted."],
 ["Draft a brief","Compare policy options","happiness","Costs clarified.","Choices narrowed.","Approval came."],
 ["Route cases","Balance regional queues","charisma","Waiting fell.","Staff settled.","Targets held."],
 ["Simplify forms","Remove redundant questions","energy","Completion rose.","Errors fell.","Paper shrank."],
 ["Host hearings","Hear affected groups","smarts","Trust grew.","Concerns softened.","Ideas surfaced."],
 ["Review guidance","Trace rule changes","reputation","Advice aligned.","Confusion eased.","Clarity returned."],
 ["Direct rollout","Coordinate offices","happiness","Branches opened.","Letters arrived.","Services launched."]],
 events:[
 ["An application lacks a signature.","Request completion","Send return postage"],
 ["A letter uses obscure jargon.","Rewrite instructions","Order reader testing"],
 ["A village offers a consultation hall.","Schedule outreach","Fund rural transport"],
 ["A public deadline falls on a holiday.","Check extension rules","Publish extra notices"],
 ["A constituent requests preferential treatment.","Explain impartiality","Arrange independent handling"],
 ["A new form excludes older addresses.","Accept supported alternatives","Fund form changes"],
 ["A backlog delays permit decisions.","Triage oldest files","Book overtime"],
 ["A policy draft overlooks seasonal workers.","Invite submissions","Commission labour research"],
 ["A minister requests conflicting statistics.","Reconcile definitions","Order independent analysis"],
 ["An appeal reveals inconsistent decisions.","Compare case guidance","Fund adjudicator training"],
 ["A service transfer risks missing records.","Audit handovers","Hire migration support"],
 ["A spending review threatens rural access.","Propose shared offices","Pilot travelling desks"]]
};
