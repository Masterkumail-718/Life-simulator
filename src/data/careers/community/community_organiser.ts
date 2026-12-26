import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const community_organiser:Profession={
 rules:{...professionRules.software,...jobRules.community_organiser},
 skills:["Neighbourhood listening","Coalition building","Local campaigning","Participatory budgeting"],
 paths:[{"name":"Campaigns","ranks":["Street helper","Outreach assistant","Organiser","Lead organiser","Campaign strategist","Campaign manager","Campaign head","Civic advocate"],"skill":2},{"name":"Budgets","ranks":["Meeting aide","Budget volunteer","Grant officer","Budget facilitator","Funds manager","District lead","Participation chief","Civic commissioner"],"skill":3},{"name":"Coalitions","ranks":["Block contact","Resident liaison","Group connector","Partnership officer","Coalition lead","Alliance manager","Alliance chair","Network director"],"skill":1}],
 "workplace":"Residents' hall","boss":"Committee chair, outspoken","clients":"Neighbourhood groups","rhythm":"Street conversations and evening meetings","culture":"Let residents set priorities","peers":["Energetic tenant","Patient interpreter","Vocal elder","Creative youth delegate"],"perk":"Community garden plot.","retirement":"Residents rename an annual gathering after you.","scene":"job",
 tasks:[
 ["Walk blocks","Hear street concerns","curiosity","Issues surfaced.","Neighbours joined.","Stories grew."],
 ["Link groups","Find shared interests","smarts","Doors opened.","Resources pooled.","Allies joined."],
 ["Draft petitions","State local priorities","happiness","Signatures grew.","Requests clarified.","Officials replied."],
 ["Ballot residents on grants","Facilitate resident voting","charisma","Projects won.","Turnout grew.","Trust deepened."],
 ["Map assets","List shared spaces","energy","Gardens surfaced.","Halls opened.","Teams formed."],
 ["Resolve tensions","Invite minority views","smarts","Doubts eased.","Voices balanced.","Respect grew."],
 ["Lead local forums","Present resident proposals","reputation","Plans advanced.","Councillors listened.","Support grew."],
 ["Monitor spending","Explain project costs","happiness","Receipts matched.","Funds stretched.","Promises held."]],
 events:[
 ["A block meeting excludes night workers.","Collect written views","Offer another session"],
 ["A resident questions who sets priorities.","Publish meeting procedures","Fund independent facilitation"],
 ["A vacant lot becomes available for gardening.","Gather planting ideas","Buy raised beds"],
 ["A petition lacks accessible language.","Simplify demands","Translate the petition"],
 ["A playground debate divides age groups.","Hear both groups","Host a design workshop"],
 ["A neighbourhood newsletter misses tenants.","Expand distribution lists","Print door flyers"],
 ["A local grant excludes informal groups.","Find eligible partners","Seek grant guidance"],
 ["A proposed mural draws conflicting views.","Hold a design vote","Commission community sketches"],
 ["A council timetable shortens consultation.","Coordinate resident responses","Rent outreach stalls"],
 ["A funding panel lacks district representation.","Invite rotating delegates","Fund attendance costs"],
 ["A promised crossing faces budget cuts.","Present resident evidence","Commission pedestrian counts"],
 ["A coalition debates a shared charter.","Draft common principles","Arrange neutral mediation"]]
};
