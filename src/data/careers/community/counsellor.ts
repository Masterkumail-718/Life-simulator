import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const counsellor:Profession={
 rules:{...professionRules.software,...jobRules.counsellor},
 skills:["Active listening","Group facilitation","Therapeutic rapport","Reflective supervision"],
 paths:[{"name":"Individual","ranks":["Trainee counsellor","Counsellor","Senior counsellor","Specialist counsellor","Consultant counsellor"],"skill":2},{"name":"Supervision","ranks":["Practice associate","Peer mentor","Placement supervisor","Clinical supervisor","Practice head"],"skill":3},{"name":"Groups","ranks":["Group aide","Group counsellor","Group facilitator","Group lead","Group director"],"skill":1}],
 "workplace":"Quiet counselling suite","boss":"Supervisor, empathetic","clients":"People seeking emotional support","rhythm":"Appointments with reflective breaks","culture":"Respect consent and boundaries","peers":["Warm receptionist","Reflective peer","Experienced facilitator","Calm coordinator"],"perk":"Professional supervision allowance.","retirement":"Your peer support circle continues independently.","scene":"job",
 tasks:[
 ["Listen closely","Reflect expressed concerns","curiosity","Feelings surfaced.","Silence helped.","Trust grew."],
 ["Set group norms","Discuss shared privacy","smarts","Voices softened.","Consent clarified.","Safety grew."],
 ["Explore priorities","Follow client goals","happiness","Focus emerged.","Hope returned.","Choices widened."],
 ["Review boundaries","Consult supervision notes","charisma","Limits held.","Concerns eased.","Practice improved."],
 ["Reflect emotions","Check understanding gently","energy","Words resonated.","A pause helped.","Clarity returned."],
 ["Guide sharing","Balance speaking opportunities","smarts","Quieter members joined.","Respect grew.","Pressure eased."],
 ["Review endings","Discuss ongoing support","reputation","Progress showed.","Farewells settled.","Plans formed."],
 ["Supervise peers","Reflect on practice","happiness","Insights grew.","Fatigue surfaced.","Boundaries strengthened."]],
 events:[
 ["A client asks about confidentiality exceptions.","Explain professional limits","Provide accessible guides"],
 ["A session room lacks sound privacy.","Relocate the appointment","Install soundproofing"],
 ["A former client shares positive feedback.","Acknowledge privately","Arrange feedback review"],
 ["A client requests contact outside agreed hours.","Clarify support boundaries","Arrange appropriate referrals"],
 ["A group member dominates discussion.","Revisit participation agreements","Book cofacilitation"],
 ["A concern exceeds your professional scope.","Seek supervision promptly","Arrange specialist referral"],
 ["A missed appointment raises welfare concerns.","Follow welfare policy","Coordinate support services"],
 ["A client prefers counselling in another language.","Identify qualified alternatives","Arrange professional interpretation"],
 ["A trainee brings a complex ethical question.","Review professional guidance","Consult an ethics specialist"],
 ["A sudden closure interrupts ongoing sessions.","Coordinate continuity plans","Rent confidential rooms"],
 ["A community programme needs grief groups.","Assess practitioner capacity","Fund specialist preparation"],
 ["A growing practice strains supervisor availability.","Limit trainee placements","Hire approved supervisors"]]
};
