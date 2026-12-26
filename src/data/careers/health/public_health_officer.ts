import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const public_health_officer:Profession={
 rules:{...professionRules.software,...jobRules.public_health_officer},
 skills:["Population surveys","Health communication","Epidemiology","Programme evaluation"],
 paths:[{"name":"Population science","ranks":["Survey officer","Population analyst","Epidemiology officer","District epidemiologist","Surveillance lead","Chief epidemiologist"],"skill":2},{"name":"Policy","ranks":["Programme assistant","Project officer","Evaluation officer","Programme manager","Policy lead","Health commissioner"],"skill":3},{"name":"Outreach","ranks":["Community liaison","Outreach officer","Education coordinator","Campaign manager","Partnerships lead","Outreach director"],"skill":1}],
 "workplace":"District health bureau","boss":"Commissioner, evidence-minded","clients":"Neighbourhood councils","rhythm":"Morning indicators and community meetings","culture":"Publish findings in plain language","peers":["Curious demographer","Trusted outreach worker","Critical economist","Bilingual liaison"],"perk":"Attend a regional health assembly.","retirement":"Your district atlas records decades of change.","scene":"job",
 tasks:[
 ["Count responses","Check district coverage","curiosity","A village was missing.","Returns rose.","The sample balanced."],
 ["Write a bulletin","Explain service access","smarts","Calls reached clinics.","Readers understood.","A rumour faded."],
 ["Compare rates","Account for age structure","happiness","The gap narrowed.","A disparity persisted.","A ranking changed."],
 ["Evaluate outreach","Review attendance goals","charisma","Evening visits helped.","The target held.","Travel remained difficult."],
 ["Map access","Estimate journeys to clinics","energy","A long walk surfaced.","A bus link helped.","A gap appeared."],
 ["Host a forum","Listen to local concerns","smarts","Residents spoke up.","A myth dissolved.","Trust improved."],
 ["Review population trends","Compare annual summaries","reputation","A decline slowed.","The forecast changed.","A district improved."],
 ["Allocate grants","Weigh need against reach","happiness","Small towns benefited.","Partners agreed.","Coverage widened."]],
 events:[
 ["A survey misses residents working nights.","Offer evening interviews","Hire weekend surveyors"],
 ["A leaflet lists outdated clinic hours.","Notify community partners","Print corrected copies"],
 ["A radio host offers free airtime for health updates.","Prepare talking points","Record translated segments"],
 ["A heat alert misses isolated neighbourhoods.","Coordinate local phone trees","Fund door-to-door outreach"],
 ["A district boundary change distorts rates.","Recalculate historical totals","Purchase harmonised maps"],
 ["A mobile clinic attracts fewer visitors than expected.","Consult local organisers","Rent a central pitch"],
 ["A council asks why two indicators disagree.","Explain denominators","Commission statistical review"],
 ["An access survey excludes people without phones.","Offer paper responses","Fund street interviews"],
 ["A transport grant could connect remote clinics.","Develop a route proposal","Pilot a shuttle"],
 ["A neighbourhood fears stigma from a published map.","Discuss aggregation","Redesign the atlas"],
 ["A budget hearing questions prevention outcomes.","Present long-term indicators","Seek independent evaluation"],
 ["Regional leaders disagree on funding priorities.","Chair a needs review","Launch participatory budgeting"]]
};
