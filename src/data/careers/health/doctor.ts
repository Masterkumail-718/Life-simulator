import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const doctor:Profession={
 rules:{...professionRules.software,...jobRules.doctor},
 skills:["History taking","Clinical teaching","Diagnostic reasoning","Ward leadership"],
 paths:[{"name":"Clinical medicine","ranks":["Junior doctor","Medical resident","Clinical fellow","Consultant physician","Senior consultant"],"skill":2},{"name":"Administration","ranks":["Ward doctor","Coordinating physician","Unit physician","Clinical director","Medical director"],"skill":3},{"name":"Teaching","ranks":["Teaching intern","Resident tutor","Clinical lecturer","Professor of medicine","Dean of medicine"],"skill":1}],
 "workplace":"Teaching hospital","boss":"Consultant, Socratic","clients":"Patients with complex illnesses","rhythm":"Rounds, consultations and evening handover","culture":"Discuss uncertainty openly","peers":["Attentive resident","Practical ward sister","Candid pharmacist","Gentle chaplain"],"perk":"Attend grand rounds across specialties.","retirement":"Former trainees invite you to give a farewell lecture.","scene":"job",
 tasks:[
 ["Hear a history","Build a symptom timeline","curiosity","A clue emerged.","The patient felt heard.","The sequence became clear."],
 ["Tutor a student","Review an anonymised case","smarts","The student spotted bias.","Questions flowed.","The lesson stuck."],
 ["Review findings","Compare possible explanations","happiness","The team reached agreement.","A rare possibility remained.","A second opinion helped."],
 ["Chair rounds","Include bedside concerns","charisma","Families got answers.","The plan became clear.","Discharge barriers surfaced."],
 ["Call a relative","Seek context with consent","energy","A carer filled gaps.","Home needs emerged.","A concern eased."],
 ["Lead grand rounds","Teach from a difficult admission","smarts","Students challenged assumptions.","A fellow shared evidence.","The discussion ran over."],
 ["Review referrals","Match cases to specialties","reputation","A delay was avoided.","A clinic accepted transfer.","A referral gained clarity."],
 ["Redesign handovers","Protect time for questions","happiness","Pages decreased.","Night staff felt ready.","No result went unassigned."]],
 events:[
 ["A patient needs language support before consent.","Arrange the hospital interpreter","Book a video interpreter"],
 ["A discharge letter names the wrong clinic.","Correct the letter","Arrange secure redelivery"],
 ["A grateful family offers an expensive gift.","Explain the gift policy","Send a personal thank-you card"],
 ["A resident flags conflicting allergy records.","Reconcile the chart","Arrange specialist review"],
 ["A referral backlog delays follow-up.","Review urgency","Fund an extra clinic"],
 ["A student worries about speaking up during rounds.","Coach them privately","Sponsor team training"],
 ["An audit reveals missed discharge calls.","Assign callback owners","Commission a reminder service"],
 ["A family asks for a second opinion before transfer.","Convene the treating team","Arrange remote consultation"],
 ["A night rota leaves junior doctors exhausted.","Rebalance duties","Hire relief cover"],
 ["A teaching award funds one new clinical module.","Design bedside tutorials","Buy simulation access"],
 ["A ward closure puts continuity at risk.","Coordinate receiving teams","Fund liaison staff"],
 ["An ethics panel requests a complex case review.","Present the consent record","Invite an external ethicist"]]
};
