import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const factory_worker:Profession={
 rules:{...professionRules.software,...jobRules.factory_worker},
 skills:["Line assembly","Packing","Product checks","Shift organisation"],
 paths:[{"name":"Quality","ranks":["Line helper","Checker","Quality operator","Inspector","Quality lead","Factory auditor"],"skill":2},{"name":"Supervision","ranks":["Assembler","Multi-skilled operator","Cell lead","Shift supervisor","Area manager","Factory manager"],"skill":3},{"name":"Dispatch","ranks":["Packing hand","Packer","Packing operator","Dispatch lead","Warehouse supervisor","Dispatch manager"],"skill":1}],
 "workplace":"Appliance factory","boss":"Line chief, punctual","clients":"Appliance distributors","rhythm":"Rotating stations and timed breaks","culture":"Stop the line for defects","peers":["Quick assembler","Watchful packer","Helpful runner","Strict checker"],"perk":"Discounted appliances.","retirement":"Your shift signs the last unit you assembled.","scene":"job",
 tasks:[
 ["Sort components","Match assembly lists","curiosity","Bins filled.","Labels matched.","Shortages surfaced."],
 ["Fold cartons","Check package fit","smarts","Corners held.","Flaps aligned.","Waste fell."],
 ["Sample units","Inspect surface finish","happiness","Scratches emerged.","Panels matched.","Finish passed."],
 ["Rotate stations","Balance repetitive duties","charisma","Fatigue eased.","Skills spread.","Flow improved."],
 ["Count fittings","Compare kit quantities","energy","Kits balanced.","Extras returned.","Gaps closed."],
 ["Check packaging","Review transit protection","smarts","Dents fell.","Foam fit.","Returns eased."],
 ["Trace defects","Compare batch records","reputation","A source appeared.","Rework shrank.","Quality rose."],
 ["Lead changeover","Coordinate approved setup","happiness","The shift restarted.","Queues cleared.","Output held."]],
 events:[
 ["A parts bin contains mixed sizes.","Separate affected kits","Order sorted kits"],
 ["A carton label lists the wrong model.","Hold dispatch","Reprint carton labels"],
 ["A teammate suggests easier packing.","Trial the arrangement","Buy packing benches"],
 ["A guard alarm stops production.","Report the shutdown","Book specialist maintenance"],
 ["A batch arrives with scratched doors.","Isolate affected panels","Request express replacements"],
 ["A shift handover misses a model change.","Confirm build orders","Fund shift overlap"],
 ["A repetitive station causes discomfort.","Rotate trained workers","Commission ergonomic review"],
 ["A pallet count differs from dispatch notes.","Recount finished goods","Hire inventory support"],
 ["A new carton fails shipping trials.","Review packing design","Buy stronger cartons"],
 ["A line target conflicts with inspection time.","Protect inspection slots","Add quality staff"],
 ["A seasonal order strains trained crews.","Prioritise confirmed orders","Hire trained relief"],
 ["A factory redesign threatens accessible stations.","Consult affected workers","Fund adjustable workstations"]]
};
