import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const pharmacist:Profession={
 rules:{...professionRules.software,...jobRules.pharmacist},
 skills:["Prescription review","Medicines counselling","Clinical pharmacy","Dispensary control"],
 paths:[{"name":"Clinical","ranks":["Rotational pharmacist","Ward pharmacist","Clinical pharmacist","Specialist pharmacist","Advanced pharmacist","Service lead","Consultant pharmacist","Chief pharmacist"],"skill":2},{"name":"Ownership","ranks":["Relief pharmacist","Branch pharmacist","Responsible pharmacist","Branch manager","Area manager","Partner","Pharmacy owner","Superintendent"],"skill":3},{"name":"Advice","ranks":["Community pharmacist","Consultation pharmacist","Outreach adviser","Medicines educator","Education pharmacist","Training lead","Faculty pharmacist","Education director"],"skill":1}],
 "workplace":"Community pharmacy","boss":"Superintendent, thorough","clients":"Regular prescription holders","rhythm":"Morning deliveries and afternoon consultations","culture":"Double-check every discrepancy","peers":["Brisk dispenser","Friendly counter assistant","Curious intern","Careful stock clerk"],"perk":"A reserved place at medicines conferences.","retirement":"Your apprentice takes over the dispensary.","scene":"job",
 tasks:[
 ["Verify a script","Compare prescription details","curiosity","A mismatch surfaced.","The prescriber confirmed.","The record matched."],
 ["Explain a label","Check understanding privately","smarts","The wording clicked.","A question surfaced.","The visitor relaxed."],
 ["Reconcile medicines","Compare discharge records","happiness","A duplicate was flagged.","The lists agreed.","The clinic clarified."],
 ["Rotate stock","Review expiry dates","charisma","Waste fell.","A short date stood out.","Shelf space returned."],
 ["Review alerts","Prioritise unresolved queries","energy","A warning reached review.","The queue shortened.","A case reopened."],
 ["Train dispensers","Practise private conversations","smarts","Voices lowered.","The team listened.","Patients spoke freely."],
 ["Chair formulary review","Compare service needs","reputation","A gap closed.","The panel voted.","Costs became clearer."],
 ["Audit suppliers","Verify delivery records","happiness","Returns balanced.","A delay was traced.","The contract improved."]],
 events:[
 ["A handwritten prescription is unclear.","Contact the prescriber","Arrange secure reissue"],
 ["A visitor needs a private conversation at rush hour.","Open the consultation room","Arrange counter relief"],
 ["A delivery arrives without temperature records.","Quarantine pending review","Order verified replacements"],
 ["A recall notice names several shelf batches.","Reconcile affected lots","Book a returns courier"],
 ["A clinic sends duplicate refill requests.","Confirm active requests","Fund a records review"],
 ["A patient struggles with small label text.","Explain in person","Buy accessible labels"],
 ["A care home changes its delivery schedule.","Replan collections","Contract timed deliveries"],
 ["An intern catches a lookalike package mix-up.","Separate the shelves","Purchase distinct storage bins"],
 ["A shortage threatens repeat prescriptions.","Coordinate with prescribers","Source authorised stock"],
 ["A cold cabinet fails overnight.","Hold stock for assessment","Hire monitored storage"],
 ["A branch merger leaves two patient indexes.","Oversee reconciliation","Commission secure migration"],
 ["A rural service needs weekend pharmacy access.","Coordinate duty rotations","Fund a relief pharmacist"]]
};
