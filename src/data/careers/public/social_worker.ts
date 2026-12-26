import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const social_worker:Profession={
 rules:{...professionRules.software,...jobRules.social_worker},
 skills:["Needs assessment","Advocacy","Family support","Safeguarding supervision"],
 paths:[{"name":"Family","ranks":["New social worker","Family worker","Case practitioner","Senior practitioner","Family specialist","Practice lead","Consultant worker","Practice director"],"skill":2},{"name":"Supervision","ranks":["Duty worker","Caseworker","Senior worker","Supervisor","Team manager","Service lead","Area manager","Services director"],"skill":3},{"name":"Advocacy","ranks":["Advice worker","Advocate","Rights officer","Advocacy specialist","Advocacy lead","Policy advocate","Campaign head","Rights director"],"skill":1}],
 "workplace":"Family resource centre","boss":"Practice manager, compassionate","clients":"Families under pressure","rhythm":"Home visits and case conferences","culture":"Record concerns without judgement","peers":["Calm visitor","Energetic advocate","Patient housing liaison","Thoughtful supervisor"],"perk":"Protected reflective supervision.","retirement":"Former colleagues continue your family resource network.","scene":"job",
 tasks:[
 ["Listen at home","Identify daily needs","curiosity","Trust opened.","A priority emerged.","Support surfaced."],
 ["Call agencies","Coordinate referrals","smarts","A place opened.","Calls returned.","Forms arrived."],
 ["Plan support","Set family goals","happiness","Routines eased.","Roles clarified.","Hope grew."],
 ["Review caseloads","Identify urgent concerns","charisma","Help arrived.","Gaps closed.","Pressure eased."],
 ["Map strengths","Identify trusted helpers","energy","Relatives joined.","Neighbours helped.","Confidence rose."],
 ["Attend appeals","Present client wishes","smarts","Voices carried.","Evidence landed.","Decisions changed."],
 ["Convene families","Agree shared responsibilities","reputation","Plans stuck.","Care stabilised.","Visits resumed."],
 ["Support practitioners","Reflect on difficult cases","happiness","Stress eased.","Judgement sharpened.","Boundaries held."]],
 events:[
 ["A home visit clashes with school pickup.","Adjust the visit","Book family transport"],
 ["A benefits letter worries a parent.","Explain referral options","Arrange advice services"],
 ["A family completes its support goals.","Celebrate progress","Fund a community outing"],
 ["A household faces sudden displacement.","Coordinate emergency support","Arrange temporary lodging"],
 ["A carer needs a break from daily duties.","Explore respite options","Book relief care"],
 ["A referral arrives without consent details.","Clarify information sharing","Seek privacy supervision"],
 ["A child expresses a safety concern.","Follow safeguarding procedures","Arrange specialist support"],
 ["A teenager wants a voice in planning.","Invite direct participation","Arrange youth advocacy"],
 ["A housing delay threatens reunification.","Escalate the referral","Seek housing advice"],
 ["A family disagrees over elder support.","Hold a family conference","Engage a care mediator"],
 ["A worker reports compassion fatigue.","Redistribute cases","Fund reflective counselling"],
 ["A centre closure disrupts supervised visits.","Coordinate alternative venues","Rent family rooms"]]
};
