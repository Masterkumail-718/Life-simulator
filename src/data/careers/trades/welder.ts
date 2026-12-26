import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const welder:Profession={
 rules:{...professionRules.software,...jobRules.welder},
 skills:["Drawing interpretation","Weld inspection","Fabrication","Bay leadership"],
 paths:[{"name":"Fabrication","ranks":["Bay helper","Welding apprentice","Welder","Coded welder","Fabricator","Senior fabricator","Master welder","Welding instructor"],"skill":2},{"name":"Production","ranks":["Shop junior","Production welder","Cell welder","Chargehand","Bay foreman","Shop superintendent","Production head","Plant chief"],"skill":3},{"name":"Quality","ranks":["Inspection aide","Visual checker","Test assistant","Weld inspector","Quality specialist","Inspection lead","Quality manager","Inspection director"],"skill":1}],
 "workplace":"Fabrication bay","boss":"Welding supervisor, strict","clients":"Equipment builders","rhythm":"Safety checks before production","culture":"Reject unsafe shortcuts","peers":["Exact fitter","Calm inspector","Vocal safety steward","Patient fabricator"],"perk":"Paid qualification renewals.","retirement":"Your practice pieces illustrate weld quality.","scene":"job",
 tasks:[
 ["Read symbols","Compare joint drawings","curiosity","A seam clarified.","Dimensions matched.","A revision surfaced."],
 ["Review samples","Identify visible defects","smarts","A flaw emerged.","Edges passed.","Profiles matched."],
 ["Plan a frame","Review assembly order","happiness","Distortion eased.","Parts aligned.","Access improved."],
 ["Run bay briefing","Check permits","charisma","Questions arose.","Protection improved.","Clearance came."],
 ["Verify materials","Match batch certificates","energy","Grades matched.","Labels returned.","A mismatch stopped."],
 ["Log inspections","Record acceptance findings","smarts","Reports aligned.","Repairs closed.","Traceability held."],
 ["Assess fit-up","Review assembly tolerances","reputation","Gaps narrowed.","Corners matched.","The jig worked."],
 ["Coordinate testing","Arrange independent checks","happiness","Results arrived.","Release cleared.","Clients approved."]],
 events:[
 ["A protective visor is damaged.","Withdraw it immediately","Buy certified protection"],
 ["A drawing lists two material grades.","Request clarification","Order engineering review"],
 ["A trainee produces an excellent sample.","Give detailed feedback","Sponsor a skills entry"],
 ["Ventilation alarms halt bay work.","Keep production paused","Book urgent maintenance"],
 ["A plate arrives without traceability.","Hold the plate","Order documented material"],
 ["An inspector rejects a seam.","Review approved repair plans","Hire certified repair staff"],
 ["A frame distorts before final inspection.","Consult the designer","Commission fixture redesign"],
 ["A qualification expires before contract work.","Reassign certified staff","Book requalification"],
 ["A client requests extra test records.","Collate inspection files","Arrange additional testing"],
 ["A lifting schedule conflicts with bay access.","Sequence separate shifts","Reserve another bay"],
 ["A supplier proposes unfamiliar alloys.","Check qualification scope","Commission procedure trials"],
 ["A large order requires independent certification.","Plan witness points","Retain an inspection agency"]]
};
