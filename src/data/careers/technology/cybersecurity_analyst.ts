import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const cybersecurity_analyst:Profession={
 rules:{...professionRules.software,...jobRules.cybersecurity_analyst},
 skills:["Alert triage","Access governance","Incident response","Assurance"],
 paths:[{"name":"Response","ranks":["Watch trainee","Incident analyst","Response specialist","Incident commander","Response chief","Resilience director"],"skill":2},{"name":"Assurance","ranks":["Evidence aide","Control reviewer","Risk assessor","Assurance lead","Audit principal","Head of assurance"],"skill":3},{"name":"Identity","ranks":["Access clerk","Identity analyst","Entitlement specialist","Identity lead","Access architect","Identity director"],"skill":1}],
 "workplace":"Security operations room","boss":"Duty controller, discreet","clients":"Hospital departments","rhythm":"Shift handoff and incident drills","culture":"Protect patient privacy before publicity","peers":["Calm responder","Precise auditor","Helpful administrator","Watchful privacy officer"],"perk":"Paid time for defensive exercises.","retirement":"Your tabletop scenarios train new duty officers.","scene":"job",
 tasks:[
 ["Sort notices","Prioritise service impact","curiosity","A duplicate fell away.","An urgent case rose.","The queue cleared."],
 ["Review leavers","Confirm access expiry","smarts","A stale pass closed.","The roster matched.","A transfer was corrected."],
 ["Practise recovery","Rehearse a fictional outage","happiness","The ward kept records.","The call tree worked.","A missing contact emerged."],
 ["Gather evidence","Index signed reviews","charisma","The auditor found proof.","A gap got an owner.","The file passed review."],
 ["Tune reporting","Group noisy notifications","energy","The queue shrank.","Urgent notices stayed visible.","The night shift thanked you."],
 ["Review permissions","Check temporary approvals","smarts","A grant expired on time.","A ward regained access.","Roles matched duties."],
 ["Direct a drill","Coordinate continuity teams","reputation","The backup desk opened.","Clinicians stayed informed.","The exercise met its goal."],
 ["Brief trustees","Explain outstanding exposure","happiness","Funding reached recovery.","The board accepted priorities.","An exception ended."]],
 events:[
 ["A lost work phone interrupts a clinic.","Follow the loss policy","Arrange a loan phone"],
 ["A shift handoff omits an open privacy concern.","Reconcile the log","Pay for overlap cover"],
 ["A nurse spots a misleading alert and offers feedback.","Interview the ward","Fund usability testing"],
 ["A former contractor appears on an access report.","Verify departure records","Request a formal audit"],
 ["A drill conflicts with a vaccination day.","Move the exercise","Book a training ward"],
 ["A supplier leaves patient protections unclear.","Review the agreement","Seek contract advice"],
 ["A downtime exercise leaves reception without forms.","Update continuity packs","Buy emergency stationery"],
 ["A regulator asks for evidence of annual reviews.","Compile signoffs","Commission attestation"],
 ["A merger introduces overlapping staff identities.","Coordinate reconciliation","Hire identity reviewers"],
 ["Two hospitals need the same recovery team.","Prioritise clinical impact","Reserve standby support"],
 ["A charity offers funds for safer patient messaging.","Write a pilot proposal","Sponsor accessibility review"],
 ["Trustees want a public incident report without private details.","Draft a redacted timeline","Engage a privacy editor"]]
};
