import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const school_administrator:Profession={
 rules:{...professionRules.software,...jobRules.school_administrator},
 skills:["Enrolment records","Parent liaison","Timetabling","School operations"],
 paths:[{"name":"Scheduling","ranks":["Schedule clerk","Timetable officer","Scheduling specialist","Academic coordinator","Registrar"],"skill":2},{"name":"Operations","ranks":["Office aide","Administrator","Office manager","Business manager","Operations head"],"skill":3},{"name":"Families","ranks":["Welcome clerk","Parent liaison","Admissions adviser","Admissions lead","Admissions director"],"skill":1}],
 "workplace":"School front office","boss":"Principal, organised","clients":"Pupils and families","rhythm":"Arrival rush and dismissal calls","culture":"Protect student information","peers":["Kind receptionist","Exact registrar","Busy caretaker","Efficient bursar"],"perk":"School calendar flexibility.","retirement":"Your assembly calendars become school memorabilia.","scene":"job",
 tasks:[
 ["Register pupils","Check enrolment packs","curiosity","Names matched.","Places filled.","Transfers cleared."],
 ["Answer parents","Clarify term dates","smarts","Trips aligned.","Questions eased.","Families prepared."],
 ["Schedule rooms","Resolve teaching clashes","happiness","Labs opened.","Classes fit.","Conflicts vanished."],
 ["Coordinate dismissal","Align buses and gates","charisma","Lines moved.","Buses left.","Crowds eased."],
 ["Update attendance","Reconcile absence notes","energy","Gaps closed.","Figures matched.","Reports cleared."],
 ["Welcome newcomers","Guide families around campus","smarts","Children settled.","Parents smiled.","Anxiety eased."],
 ["Balance classes","Compare group sizes","reputation","Loads evened.","Rooms matched.","Options expanded."],
 ["Plan next term","Forecast school resources","happiness","Supplies arrived.","Rosters filled.","Term opened."]],
 events:[
 ["A transfer file lacks previous attendance.","Contact the previous school","Arrange verified delivery"],
 ["A parent misses orientation.","Offer a walkthrough","Print a welcome pack"],
 ["A pupil designs a new school map.","Review routes together","Print illustrated guides"],
 ["A bus delay changes dismissal arrangements.","Notify guardians","Arrange supervised waiting"],
 ["A science room receives two bookings.","Swap lesson rooms","Hire a teaching space"],
 ["A transcript request lacks authorisation.","Confirm release permissions","Arrange identity support"],
 ["A registration queue blocks morning drop-off.","Stagger signups","Open temporary desks"],
 ["A broken copier delays report cards.","Coordinate secure distribution","Hire secure printing"],
 ["A timetable gives pupils impossible travel time.","Cluster nearby lessons","Purchase scheduling support"],
 ["A feeder school requests extra places.","Review classroom capacity","Fund intake assessment"],
 ["A renovation displaces the admissions office.","Redirect reception","Lease temporary offices"],
 ["A district merger changes school boundaries.","Update enrolment guidance","Organise family information nights"]]
};
