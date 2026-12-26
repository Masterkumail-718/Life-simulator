import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const consultant:Profession={
 rules:{...professionRules.software,...jobRules.consultant},
 skills:["Stakeholder interviews","Process mapping","Strategy design","Change management"],
 paths:[{"name":"Strategy","ranks":["Analyst","Associate consultant","Consultant","Principal","Strategy partner"],"skill":2},{"name":"Change","ranks":["Project associate","Change analyst","Change consultant","Engagement manager","Change partner"],"skill":3},{"name":"Operations","ranks":["Process analyst","Operations associate","Operations consultant","Operations lead","Operations partner"],"skill":1}],
 "workplace":"Client project room","boss":"Engagement partner, challenging","clients":"Operations directors","rhythm":"Discovery calls and steering meetings","culture":"Evidence before recommendations","peers":["Diplomatic analyst","Visual facilitator","Candid specialist","Driven project lead"],"perk":"Rotations across unfamiliar industries.","retirement":"Former clients invite you back as a mentor.","scene":"job",
 tasks:[
 ["Interview frontline staff","Trace daily frustrations","curiosity","A queue surfaced.","Priorities changed.","Trust formed."],
 ["Draw a workflow","Mark every handoff","smarts","Duplication emerged.","Ownership clarified.","Steps shrank."],
 ["Compare options","Weigh strategic fit","happiness","A choice led.","Tradeoffs sharpened.","Costs aligned."],
 ["Run a workshop","Gather objections","charisma","Doubts surfaced.","Leaders listened.","Teams agreed."],
 ["Observe a shift","Compare practice with policy","energy","A shortcut emerged.","Delays explained.","Context improved."],
 ["Test a redesign","Pilot revised handoffs","smarts","Waiting fell.","Errors eased.","Staff approved."],
 ["Present recommendations","Explain evidence limits","reputation","Sponsors agreed.","Scope narrowed.","A pilot launched."],
 ["Guide adoption","Coach local champions","happiness","Usage climbed.","Resistance eased.","Ownership transferred."]],
 events:[
 ["A sponsor cancels discovery interviews.","Meet deputies","Book facilitated sessions"],
 ["A workflow diagram misses weekend duties.","Shadow weekend staff","Commission observations"],
 ["A client offers access to another division.","Compare processes","Expand fieldwork"],
 ["A promised dataset arrives incomplete.","Label assumptions","Fund data collection"],
 ["A department resists an efficiency target.","Discuss constraints","Hire a facilitator"],
 ["A pilot succeeds only on quiet days.","Repeat at peak","Buy additional testing"],
 ["A steering group adds work outside scope.","Renegotiate deliverables","Add contract capacity"],
 ["A rival proposal promises implausible savings.","Explain evidence limits","Commission benchmarking"],
 ["A sponsor leaves midway through rollout.","Brief the replacement","Hold a transition retreat"],
 ["A recommendation threatens frontline morale.","Consult affected teams","Fund retraining"],
 ["A client wants findings softened before publication.","Defend the analysis","Arrange independent review"],
 ["A transformation spans incompatible regional systems.","Sequence adoption","Fund integration advice"]]
};
