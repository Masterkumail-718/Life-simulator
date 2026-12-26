import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const site_foreman:Profession={
 rules:{...professionRules.software,...jobRules.site_foreman},
 skills:["Site inspections","Trade sequencing","Construction supervision","Contract control"],
 paths:[{"name":"Supervision","ranks":["Assistant foreman","Section foreman","Site foreman","General foreman","Site manager","Construction chief"],"skill":2},{"name":"Contracts","ranks":["Package aide","Trade coordinator","Package supervisor","Contracts foreman","Contracts manager","Contracts director"],"skill":3},{"name":"Planning","ranks":["Works coordinator","Sequence planner","Site planner","Planning foreman","Planning manager","Planning director"],"skill":1}],
 "workplace":"Site cabin","boss":"Construction manager, decisive","clients":"Building contractors","rhythm":"Gate briefings and afternoon progress walks","culture":"Everyone can stop unsafe work","peers":["Alert marshal","Blunt subcontractor","Orderly planner","Watchful safety officer"],"perk":"Company site vehicle.","retirement":"Former crews gather under the completed roof.","scene":"job",
 tasks:[
 ["Walk the perimeter","Review access controls","curiosity","Gates closed.","Signs improved.","Routes cleared."],
 ["Sequence trades","Avoid shared hazards","smarts","Crews separated.","Waiting eased.","Work flowed."],
 ["Check milestones","Compare site progress","happiness","Floors cleared.","Delays surfaced.","Targets held."],
 ["Review changes","Confirm approved scope","charisma","Costs settled.","Claims eased.","Records aligned."],
 ["Audit permits","Check work permissions","energy","Dates matched.","Expiry surfaced.","Work paused."],
 ["Plan deliveries","Reserve unloading slots","smarts","Paths opened.","Trips aligned.","Congestion eased."],
 ["Chair site reviews","Resolve trade clashes","reputation","Access returned.","Teams agreed.","Progress resumed."],
 ["Negotiate packages","Define handover boundaries","happiness","Scope tightened.","Gaps closed.","Signatures arrived."]],
 events:[
 ["A subcontractor arrives without induction.","Hold site entry","Book induction cover"],
 ["A delivery truck blocks emergency access.","Clear the entrance","Hire gate marshals"],
 ["An inspector praises the crew briefing.","Share briefing notes","Sponsor safety awards"],
 ["A windy forecast threatens planned lifting.","Postpone exposed work","Extend equipment hire"],
 ["A permit expires before afternoon work.","Suspend the activity","Book permit support"],
 ["A subcontractor disputes completion photos.","Walk the area together","Commission verification"],
 ["A drawing change reaches only one crew.","Rebrief affected trades","Print controlled copies"],
 ["Two contractors need exclusive access.","Split the timetable","Arrange a separate shift"],
 ["A milestone slips after a supplier failure.","Revise dependencies","Source approved alternatives"],
 ["A noise restriction affects evening work.","Reschedule loud tasks","Hire acoustic barriers"],
 ["A major variation threatens completion dates.","Negotiate revised milestones","Commission delay analysis"],
 ["The handover inspection finds unresolved defects.","Assign snag owners","Retain a finishing crew"]]
};
