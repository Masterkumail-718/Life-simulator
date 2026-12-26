import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const urban_planner:Profession={
 rules:{...professionRules.software,...jobRules.urban_planner},
 skills:["Land mapping","Public engagement","Zoning","District planning"],
 paths:[{"name":"Land use","ranks":["Mapping aide","Planning assistant","Planner","Zoning specialist","Senior planner","Policy planner","Principal planner","Planning chief"],"skill":2},{"name":"Districts","ranks":["District aide","Area officer","District planner","Project planner","Area lead","District manager","Planning director","City planner"],"skill":3},{"name":"Participation","ranks":["Outreach aide","Community officer","Engagement planner","Design facilitator","Forum lead","Public realm manager","Participation head","Civic director"],"skill":1}],
 "workplace":"Municipal planning hall","boss":"City planner, pragmatic","clients":"Residents and developers","rhythm":"Site surveys and evening hearings","culture":"Balance competing land uses","peers":["Visual mapper","Frank councillor","Patient transport officer","Green-minded designer"],"perk":"Annual city walking seminars.","retirement":"A neighbourhood plaza reflects your original plan.","scene":"job",
 tasks:[
 ["Map parcels","Compare boundary records","curiosity","Lots aligned.","A gap emerged.","Corners matched."],
 ["Walk neighbourhoods","Listen to residents","smarts","Needs surfaced.","Routes changed.","Trust grew."],
 ["Check setbacks","Review plans against rules","happiness","Space remained.","A conflict surfaced.","Plans improved."],
 ["Draft districts","Link homes and amenities","charisma","Trips shortened.","Parks connected.","Shops returned."],
 ["Measure access","Trace walking distances","energy","A barrier emerged.","Paths linked.","Coverage grew."],
 ["Host charrettes","Sketch shared options","smarts","Neighbours agreed.","Ideas merged.","Plans softened."],
 ["Review density","Compare housing scenarios","reputation","Capacity rose.","Sunlight held.","Tradeoffs clarified."],
 ["Lead regeneration","Phase public improvements","happiness","Streets revived.","Homes opened.","Services followed."]],
 events:[
 ["A parcel boundary crosses a recorded footpath.","Review historic maps","Commission boundary checks"],
 ["A meeting excludes shift workers.","Add written feedback","Book evening sessions"],
 ["Residents propose a pocket park.","Identify vacant land","Fund concept drawings"],
 ["A zoning notice misses apartment tenants.","Extend consultation","Arrange door delivery"],
 ["A subdivision lacks safe school access.","Request connected paths","Commission mobility review"],
 ["A market relocation threatens traders.","Discuss phased moves","Survey trading patterns"],
 ["A development overshadows a public square.","Request massing changes","Model seasonal shade"],
 ["A station plan omits cycle parking.","Revise access requirements","Commission cycle facilities"],
 ["A warehouse conversion lacks public space.","Negotiate shared courtyards","Study nearby amenity needs"],
 ["A housing target conflicts with habitat protection.","Explore infill options","Order ecological appraisal"],
 ["A growth corridor crosses municipal boundaries.","Coordinate planning teams","Fund regional modelling"],
 ["A waterfront plan risks displacing renters.","Develop affordability safeguards","Commission displacement research"]]
};
