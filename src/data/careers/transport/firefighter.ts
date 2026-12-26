import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const firefighter:Profession={
 rules:{...professionRules.software,...jobRules.firefighter},
 skills:["Equipment readiness","Prevention education","Rescue support","Incident command"],
 paths:[{"name":"Rescue","ranks":["Probationary firefighter","Firefighter","Rescue specialist","Rescue lead","Rescue commander"],"skill":2},{"name":"Command","ranks":["Crew member","Crew leader","Watch manager","Station manager","Fire chief"],"skill":3},{"name":"Prevention","ranks":["Safety aide","Community firefighter","Prevention officer","Inspection lead","Prevention chief"],"skill":1}],
 "workplace":"Fire station","boss":"Watch commander, steady","clients":"Residents and building managers","rhythm":"Standby shifts and drills","culture":"Crew accountability throughout","peers":["Fit recruit","Quiet driver","Calm dispatcher","Encouraging trainer"],"perk":"Station fitness facilities.","retirement":"The watch rings the bell for your last shift.","scene":"job",
 tasks:[
 ["Check rescue kits","Verify inspection tags","curiosity","Kits passed.","Dates matched.","Wear surfaced."],
 ["Visit schools","Discuss safety awareness","smarts","Questions flowed.","Children listened.","Teachers joined."],
 ["Rehearse rescue roles","Practise supervised coordination","happiness","Teams aligned.","Timing improved.","Confidence grew."],
 ["Lead watch review","Confirm responsibilities","charisma","Names matched.","Roles settled.","Gaps closed."],
 ["Log equipment","Track service dates","energy","Repairs booked.","Spares returned.","Readiness rose."],
 ["Review exit plans","Consult building staff","smarts","Signs improved.","Routes clarified.","Access widened."],
 ["Support recovery","Coordinate displaced residents","reputation","Shelter opened.","Families reunited.","Aid arrived."],
 ["Chair debriefs","Capture response lessons","happiness","Voices emerged.","Trust deepened.","Practice changed."]],
 events:[
 ["A helmet shows visible damage.","Withdraw damaged gear","Order approved replacement"],
 ["A community hall asks about evacuation access.","Schedule a safety visit","Provide accessible materials"],
 ["A school sends thank-you drawings.","Display the artwork","Host a station tour"],
 ["A drill overlaps an emergency call.","Defer the exercise","Book a repeat session"],
 ["A crew returns exhausted after a response.","Arrange protected rest","Activate relief staffing"],
 ["A station door fault delays readiness.","Notify operations control","Request priority repairs"],
 ["A family displaced by fire needs lodging.","Connect relief partners","Arrange temporary rooms"],
 ["A public event expects larger crowds.","Review organiser plans","Fund extra safety staff"],
 ["A rescue training venue loses approval.","Suspend affected training","Rent certified facilities"],
 ["A service review identifies reporting gaps.","Improve debrief records","Fund supervisor training"],
 ["A station renovation affects emergency cover.","Coordinate neighbouring watches","Rent temporary bays"],
 ["A district needs more prevention visits.","Target underserved areas","Sponsor outreach crews"]]
};
