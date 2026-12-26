import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const dentist:Profession={
 rules:{...professionRules.software,...jobRules.dentist},
 skills:["Oral assessment","Preventive care","Restorative planning","Practice management"],
 paths:[{"name":"Restoration","ranks":["Associate dentist","Restorative dentist","Case reviewer","Restoration lead","Clinical mentor","Senior practitioner","Restorative director"],"skill":2},{"name":"Practice","ranks":["Salaried dentist","Practice associate","Session lead","Practice partner","Managing partner","Regional partner","Group owner"],"skill":3},{"name":"Community dentistry","ranks":["Outreach dentist","School dentist","Prevention adviser","Community lead","District dentist","Regional adviser","Dental health chief"],"skill":1}],
 "workplace":"Dental surgery","boss":"Practice owner, precise","clients":"Families and nervous patients","rhythm":"Short appointments around longer fittings","culture":"Agree a stop signal before treatment","peers":["Reassuring assistant","Vigilant hygienist","Artistic technician","Organised receptionist"],"perk":"Custom study models for teaching.","retirement":"Your first dental chair goes to a training clinic.","scene":"job",
 tasks:[
 ["Chart a checkup","Compare previous findings","curiosity","A change was noted.","The chart matched.","A concern was explained."],
 ["Host a brushing lesson","Use a model jaw","smarts","Children joined in.","Parents asked questions.","The class remembered."],
 ["Review a crown","Check the laboratory design","happiness","The shade matched.","The margin needed revision.","The patient approved."],
 ["Organise appointments","Allow time for anxious visitors","charisma","Waiting eased.","A child settled.","The list finished early."],
 ["Discuss discomfort","Listen before examination","energy","Trust grew.","A worry surfaced.","The visit continued."],
 ["Run a school clinic","Explain routine dental visits","smarts","A pupil volunteered.","Families booked checkups.","Teachers requested posters."],
 ["Plan a restoration","Compare patient priorities","reputation","The quote made sense.","A conservative plan won.","The laboratory agreed."],
 ["Audit recalls","Find missed reviews","happiness","Families returned.","Contact details improved.","The diary filled."]],
 events:[
 ["A child is frightened by the dental chair.","Demonstrate with a toy","Schedule a familiarisation visit"],
 ["A crown returns in the wrong shade.","Discuss a remake","Order express lab work"],
 ["A school invites a dental health talk.","Prepare a demonstration","Supply classroom models"],
 ["A steriliser alarm interrupts appointments.","Suspend affected sessions","Hire validated equipment"],
 ["A patient questions a restoration estimate.","Explain each fee","Arrange independent review"],
 ["A lab courier misplaces a dental impression.","Trace the consignment","Book another appointment"],
 ["A wheelchair cannot turn in reception.","Clear a wider route","Install accessible furniture"],
 ["A dentist retires leaving unfinished fittings.","Review open cases","Contract a locum"],
 ["An outreach van breaks down before school visits.","Rebook the schools","Hire mobile facilities"],
 ["An insurer disputes a complex reconstruction claim.","Compile clinical notes","Seek claims advice"],
 ["A new partner wants shorter consultation slots.","Present patient feedback","Test a revised schedule"],
 ["The council offers a rural dental contract.","Design a rotation","Lease a satellite surgery"]]
};
