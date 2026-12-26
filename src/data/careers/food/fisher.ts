import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const fisher:Profession={
 rules:{...professionRules.software,...jobRules.fisher},
 skills:["Sea observation","Catch handling","Fishery management","Vessel operations"],
 paths:[{"name":"Fishery","ranks":["Deck trainee","Fisher","Catch specialist","Fishery observer","Quota adviser","Fishery manager"],"skill":2},{"name":"Vessel","ranks":["Deckhand","Senior deckhand","Mate","Relief skipper","Skipper","Fleet captain"],"skill":3},{"name":"Markets","ranks":["Landing aide","Fish grader","Catch seller","Auction lead","Market manager","Cooperative director"],"skill":1}],
 "workplace":"Coastal boat","boss":"Skipper, cautious","clients":"Harbour fish markets","rhythm":"Tide-led departures and dock auctions","culture":"Return safely within quotas","peers":["Weathered deckhand","Sharp auctioneer","Quiet mate","Patient engineer"],"perk":"Crew seafood share.","retirement":"The harbour gives your boat a farewell salute.","scene":"job",
 tasks:[
 ["Read forecasts","Compare sea conditions","curiosity","Winds eased.","Fog lifted.","Waves rose."],
 ["Grade catch","Sort market sizes","smarts","Prices improved.","Lots matched.","Sorting sped."],
 ["Review quotas","Reconcile landing totals","happiness","Limits held.","Records aligned.","A gap surfaced."],
 ["Schedule trips","Respect weather windows","charisma","Crews rested.","Boats returned.","Costs fell."],
 ["Observe tides","Compare harbour depths","energy","Timing improved.","Mud cleared.","Access opened."],
 ["Inspect chilling","Review storage temperatures","smarts","Quality held.","Waste fell.","Buyers smiled."],
 ["Plan conservation","Review seasonal closures","reputation","Stocks recovered.","Boundaries clarified.","Effort shifted."],
 ["Coordinate landings","Space dock arrivals","happiness","Queues vanished.","Ice arrived.","Sales rose."]],
 events:[
 ["Fog closes the harbour entrance.","Delay departure","Extend berth rental"],
 ["Ice supplies run short before landing.","Coordinate dock pickup","Buy extra ice"],
 ["An auctioneer offers a prime market slot.","Prepare graded lots","Hire market transport"],
 ["A catch record lacks a landing time.","Check harbour logs","Request certified records"],
 ["A storm warning shortens the season.","Cancel exposed trips","Arrange sheltered berthing"],
 ["A protected species sighting changes access.","Follow closure guidance","Consult marine observers"],
 ["A cold hold needs inspection.","Suspend affected storage","Hire refrigerated space"],
 ["A new quota splits crew opinion.","Explain allocation rules","Seek fishery advice"],
 ["A buyer wants traceable catch records.","Compile landing notes","Adopt certified records"],
 ["A berth repair disrupts unloading.","Arrange alternate landings","Reserve another quay"],
 ["A fleet dispute concerns seasonal limits.","Host cooperative talks","Fund stock assessment"],
 ["A harbour renovation threatens small vessels.","Present fleet needs","Commission berth designs"]]
};
