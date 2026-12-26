import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const lab_technician:Profession={
 rules:{...professionRules.software,...jobRules.lab_technician},
 skills:["Specimen reception","Analyser operation","Quality control","Bench coordination"],
 paths:[{"name":"Quality","ranks":["Sample technician","Control technician","Quality technician","Validation lead","Quality supervisor"],"skill":2},{"name":"Operations","ranks":["Bench trainee","Bench technician","Senior technician","Shift coordinator","Technical manager"],"skill":3},{"name":"Instrumentation","ranks":["Instrument aide","Analyser technician","Equipment specialist","Platform lead","Instrument supervisor"],"skill":1}],
 "workplace":"Hospital diagnostics bench","boss":"Biomedical scientist, methodical","clients":"Hospital wards","rhythm":"Courier drops and timed instrument runs","culture":"Trace every handoff","peers":["Quick accession clerk","Steady phlebotomist","Precise technologist","Reliable courier"],"perk":"Protected instrument training shifts.","retirement":"Your bench checklist survives three analyser upgrades.","scene":"job",
 tasks:[
 ["Log arrivals","Match identifiers","curiosity","The manifest balanced.","A mismatch was held.","A delay surfaced."],
 ["Check analyser status","Review readiness flags","smarts","The panel cleared.","Maintenance was due.","A fault was isolated."],
 ["Plot controls","Watch for drift","happiness","A trend emerged.","The run passed.","A shift was flagged."],
 ["Prioritise requests","Follow urgency labels","charisma","Urgent work moved.","The backlog eased.","Wards got updates."],
 ["Reconcile labels","Trace rejected samples","energy","A ward got feedback.","Records matched.","A reprint was avoided."],
 ["Review downtime","Compare instrument logs","smarts","A pattern repeated.","Service responded.","Uptime improved."],
 ["Audit traceability","Follow a sample record","reputation","Every transfer matched.","A timestamp returned.","The audit passed."],
 ["Schedule maintenance","Protect urgent capacity","happiness","The spare took over.","Service finished early.","Queues stayed short."]],
 events:[
 ["A tube arrives without an identifier.","Follow rejection policy","Book priority recollection"],
 ["A scanner fails during intake.","Use approved downtime forms","Hire a scanner"],
 ["A courier suggests a quicker ward circuit.","Time the route","Trial a dedicated pickup"],
 ["A control result falls outside acceptance limits.","Hold the run for review","Request technical service"],
 ["A rack arrives damaged before processing.","Document affected samples","Arrange urgent transport"],
 ["A label printer fades during night shift.","Switch to validated backup","Replace the print head"],
 ["A ward disputes a missing request.","Trace the order history","Fund interface support"],
 ["An analyser update conflicts with urgent work.","Reschedule service","Book backup capacity"],
 ["A rush of referrals fills storage.","Review retention dates","Hire monitored cabinets"],
 ["A supplier changes control lot numbers.","Reconcile lot records","Order comparison materials"],
 ["A network outage delays result delivery.","Activate manual handover","Request emergency support"],
 ["A satellite lab wants shared quality oversight.","Plan joint reviews","Fund external accreditation"]]
};
