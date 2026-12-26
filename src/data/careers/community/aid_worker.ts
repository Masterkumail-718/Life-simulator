import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const aid_worker:Profession={
 rules:{...professionRules.software,...jobRules.aid_worker},
 skills:["Needs mapping","Relief logistics","Field coordination","Humanitarian leadership"],
 paths:[{"name":"Field","ranks":["Field aide","Aid worker","Field officer","Response coordinator","Area lead","Field manager","Field director"],"skill":2},{"name":"Mission","ranks":["Programme aide","Relief officer","Programme specialist","Mission deputy","Mission lead","Country head","Regional director"],"skill":3},{"name":"Logistics","ranks":["Supply aide","Relief clerk","Logistics officer","Supply lead","Logistics manager","Supply chief","Logistics director"],"skill":1}],
 "workplace":"Relief coordination base","boss":"Mission chief, steady","clients":"Displaced communities","rhythm":"Morning briefings and field visits","culture":"Distribute by need","peers":["Bilingual liaison","Tireless dispatcher","Practical engineer","Gentle caseworker"],"perk":"Post-assignment recovery leave.","retirement":"Local partners carry on the relief network.","scene":"job",
 tasks:[
 ["Map needs","Ask local representatives","curiosity","Priorities emerged.","Gaps showed.","Requests aligned."],
 ["Track consignments","Review delivery records","smarts","Boxes arrived.","Counts matched.","Delays surfaced."],
 ["Open help desks","Coordinate local referrals","happiness","Families connected.","Queues eased.","Support reached."],
 ["Brief partners","Agree accountable roles","charisma","Overlap fell.","Teams aligned.","Plans held."],
 ["Survey shelters","Record accessibility needs","energy","Barriers surfaced.","Space improved.","Voices grew."],
 ["Plan distribution","Avoid peak travel","smarts","Lines shortened.","Deliveries matched.","Crowds eased."],
 ["Support local teams","Transfer project ownership","reputation","Leaders emerged.","Continuity grew.","Trust returned."],
 ["Review recovery","Compare outcomes with needs","happiness","Homes reopened.","Services grew.","Funding continued."]],
 events:[
 ["A relief list omits an isolated village.","Consult local leaders","Arrange outreach visits"],
 ["A supply truck arrives without paperwork.","Verify shipment origin","Request documented replacement"],
 ["A local cooperative offers warehouse space.","Review storage suitability","Fund safe shelving"],
 ["A storm interrupts distribution.","Postpone unsafe travel","Rent alternate storage"],
 ["A translated notice confuses collection dates.","Correct local announcements","Fund interpretation"],
 ["A shelter reports inadequate privacy.","Discuss room allocation","Buy partitions"],
 ["A donor requests photographs without consent.","Offer anonymous summaries","Produce anonymised graphics"],
 ["A shipment duplicates another agency's supplies.","Coordinate redistribution","Hire transfer transport"],
 ["A field team reports exhaustion.","Rotate responsibilities","Arrange recovery cover"],
 ["A displaced community requests representation.","Invite community delegates","Fund participation costs"],
 ["A grant ends before recovery work finishes.","Prioritise essential services","Bridge critical expenses"],
 ["A mission handover needs local capacity.","Design shared leadership","Sponsor partner training"]]
};
