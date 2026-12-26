import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const psychologist:Profession={
 rules:{...professionRules.software,...jobRules.psychologist},
 skills:["Clinical interviewing","Psychometrics","Case formulation","Supervision"],
 paths:[{"name":"Therapy","ranks":["Early career psychologist","Clinical psychologist","Practitioner specialist","Senior clinician","Principal psychologist","Consultant psychologist","Clinical head"],"skill":2},{"name":"Supervision","ranks":["Associate practitioner","Placement mentor","Practice supervisor","Training supervisor","Supervision lead","Programme chair","Institute dean"],"skill":3},{"name":"Assessment","ranks":["Assessment psychologist","Test specialist","Assessment clinician","Diagnostic lead","Assessment consultant","Methods principal","Assessment director"],"skill":1}],
 "workplace":"Outpatient psychology centre","boss":"Clinical supervisor, reflective","clients":"Clients seeking psychological support","rhythm":"Sessions separated by confidential notes","culture":"Protect boundaries and consent","peers":["Reflective therapist","Warm coordinator","Analytical researcher","Patient trainee"],"perk":"A monthly reflective practice retreat.","retirement":"A supervision circle continues your work.","scene":"job",
 tasks:[
 ["Explore goals","Invite a client narrative","curiosity","A priority emerged.","Trust deepened.","A pattern became clear."],
 ["Review a scale","Check interpretation limits","smarts","Context changed the score.","A caveat emerged.","The measure fit."],
 ["Map concerns","Link experiences collaboratively","happiness","The client added detail.","A hypothesis changed.","Shared language helped."],
 ["Reflect with trainees","Discuss boundaries privately","charisma","A trainee sought help.","The group listened.","A concern resolved."],
 ["Review engagement","Ask about session pace","energy","The pace eased.","Feedback was candid.","A quieter format helped."],
 ["Compare measures","Assess cultural fit","smarts","A translation mattered.","A fairer option emerged.","The team reconsidered."],
 ["Lead case conference","Present anonymised themes","reputation","A new perspective helped.","Colleagues found agreement.","The plan narrowed."],
 ["Design supervision","Protect reflective time","happiness","Mentors returned.","New staff settled.","Caseloads balanced."]],
 events:[
 ["A client worries about who can see notes.","Explain confidentiality limits","Arrange privacy consultation"],
 ["A questionnaire lacks an accessible format.","Review alternatives","Order accessible materials"],
 ["A client reports a meaningful personal breakthrough.","Reflect on progress","Offer an extended review"],
 ["A waiting room conversation risks privacy.","Move check-in indoors","Install acoustic panels"],
 ["A referral arrives outside your competence.","Consult a supervisor","Arrange specialist intake"],
 ["A trainee feels overwhelmed by difficult sessions.","Review their caseload","Book external supervision"],
 ["A family requests confidential information without consent.","Clarify boundaries","Seek ethics advice"],
 ["A translated scale lacks appropriate norms.","Document limitations","Commission specialist assessment"],
 ["A client requests a different therapist.","Facilitate transition","Arrange a joint introduction"],
 ["A school wants an anonymised wellbeing report.","Summarise group themes","Fund disclosure review"],
 ["An insurer requests excessive session detail.","Review consent scope","Consult a privacy lawyer"],
 ["A service expansion could dilute supervision time.","Cap placement numbers","Recruit senior supervisors"]]
};
