import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const paralegal:Profession={
 rules:{...professionRules.software,...jobRules.paralegal},
 skills:["Document indexing","Client intake","Legal research","Docket management"],
 paths:[{"name":"Research","ranks":["Research clerk","Research assistant","Research paralegal","Senior researcher","Citation specialist","Research supervisor","Research manager","Knowledge head"],"skill":2},{"name":"Operations","ranks":["File clerk","Case assistant","Paralegal","Senior paralegal","Docket lead","Team supervisor","Support manager","Operations director"],"skill":3},{"name":"Intake","ranks":["Intake aide","Interview clerk","Client assistant","Intake paralegal","Client liaison","Intake supervisor","Client manager","Client services head"],"skill":1}],
 "workplace":"Legal support room","boss":"Supervising solicitor, meticulous","clients":"Lawyers and returning clients","rhythm":"Document runs around filing cutoffs","culture":"Escalate legal questions","peers":["Organised archivist","Quiet typist","Friendly receptionist","Brisk filing clerk"],"perk":"Sponsored legal studies evenings.","retirement":"Your indexing system becomes office tradition.","scene":"job",
 tasks:[
 ["Sort exhibits","Assign reference numbers","curiosity","Tabs matched.","Pages aligned.","Duplicates vanished."],
 ["Take instructions","Record factual details","smarts","Names matched.","Dates clarified.","Counsel received notes."],
 ["Verify citations","Check publication references","happiness","A typo surfaced.","The source matched.","A link returned."],
 ["Update docket","Confirm listed dates","charisma","Reminders fired.","A clash emerged.","Hearings aligned."],
 ["Scan correspondence","Check page order","energy","Attachments appeared.","Pages straightened.","Search improved."],
 ["Prepare interview packs","Gather approved forms","smarts","Signatures arrived.","Questions eased.","Intake flowed."],
 ["Build chronology","Link events to records","reputation","A gap showed.","Counsel thanked you.","Facts aligned."],
 ["Coordinate filings","Track registry confirmations","happiness","Receipts returned.","Lists cleared.","The deadline held."]],
 events:[
 ["An exhibit has two page numbers.","Check original pagination","Order new dividers"],
 ["A caller seeks legal advice beyond your role.","Refer to counsel","Book supervised intake"],
 ["A clerk offers searchable hearing lists.","Update bookmarks","Subscribe to alerts"],
 ["A signed form is missing an attachment.","Request the enclosure","Arrange secure collection"],
 ["A date conflicts across two notices.","Confirm with the registry","Request certified copies"],
 ["A client misspells a party name on intake.","Verify identity records","Obtain official extracts"],
 ["A transcript arrives with unclear passages.","Flag for supervision","Order a corrected transcript"],
 ["A hearing bundle exceeds the upload limit.","Consult filing guidance","Use approved filing assistance"],
 ["An archive move risks losing case references.","Map box numbers","Hire archive specialists"],
 ["A solicitor needs overnight document review.","Prioritise relevant files","Book authorised support"],
 ["A new office uses conflicting matter codes.","Prepare a crosswalk","Fund records migration"],
 ["A court changes electronic filing procedures.","Update staff checklists","Commission staff training"]]
};
