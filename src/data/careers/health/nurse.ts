import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const nurse:Profession={
 rules:{...professionRules.software,...jobRules.nurse},
 skills:["Bedside observation","Patient education","Care planning","Shift coordination"],
 paths:[{"name":"Recovery","ranks":["Staff nurse","Recovery nurse","Senior nurse","Clinical specialist","Consultant nurse","Nursing fellow"],"skill":2},{"name":"Management","ranks":["Ward nurse","Shift deputy","Charge nurse","Unit manager","Matron","Director of nursing"],"skill":3},{"name":"Education","ranks":["Junior nurse","Preceptor","Practice educator","Clinical tutor","Education lead","Nursing dean"],"skill":1}],
 "workplace":"Recovery ward","boss":"Matron, protective","clients":"People recovering after surgery","rhythm":"Bed checks between handovers","culture":"Escalate changes promptly","peers":["Steady aide","Cheerful porter","Exacting charge nurse","Thoughtful discharge planner"],"perk":"Choose a rotation in a specialist unit.","retirement":"The ward keeps your patient comfort guide.","scene":"job",
 tasks:[
 ["Check comfort","Ask about overnight rest","curiosity","A pillow helped.","Noise concerns surfaced.","The patient relaxed."],
 ["Explain discharge","Invite questions about instructions","smarts","A carer understood.","A detail needed clarification.","The family felt prepared."],
 ["Update care notes","Record mobility goals","happiness","A goal was met.","The team aligned.","Progress became visible."],
 ["Allocate beds","Match needs to staffing","charisma","A transfer went smoothly.","The bay stayed calm.","Workloads balanced."],
 ["Review trends","Flag changes at handover","energy","A concern reached the doctor.","The chart was complete.","The team responded early."],
 ["Mentor a new nurse","Practise bedside communication","smarts","Confidence grew.","A question opened discussion.","Feedback landed well."],
 ["Coordinate recovery","Bring therapists into planning","reputation","The first walk went well.","A chair arrived.","The plan matched home life."],
 ["Lead a safety huddle","Review overnight incidents","happiness","A hazard was removed.","Staff suggested changes.","Near misses fell."]],
 events:[
 ["A call bell fails in a full bay.","Arrange direct observation","Hire replacement equipment"],
 ["A patient misses visiting hours with family.","Coordinate a call","Arrange transport vouchers"],
 ["A student earns praise for gentle bedside care.","Record the commendation","Sponsor a learning day"],
 ["A shift swap leaves a gap in recovery skills.","Reassign trained staff","Book qualified cover"],
 ["A patient cannot read the discharge leaflet.","Read it together","Order large print"],
 ["A handover omits a mobility restriction.","Confirm the care plan","Arrange a therapist visit"],
 ["A noisy trolley wakes the whole bay.","Change delivery times","Replace its wheels"],
 ["A carer needs practice with home equipment.","Schedule teaching","Rent a demonstration set"],
 ["An isolation room lacks a working intercom.","Organise regular check-ins","Request urgent repairs"],
 ["A ward survey finds little privacy during rounds.","Replan bedside visits","Buy portable screens"],
 ["A new roster leaves mentors off student shifts.","Pair shifts manually","Fund protected teaching hours"],
 ["The recovery unit must open beds during renovation.","Phase the reopening","Hire temporary ward staff"]]
};
