import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const ship_crew:Profession={
 rules:{...professionRules.software,...jobRules.ship_crew},
 skills:["Deck maintenance","Cargo records","Seamanship","Watch leadership"],
 paths:[{"name":"Deck","ranks":["Deck cadet","Ordinary seafarer","Able seafarer","Leading hand","Bosun","Deck instructor"],"skill":2},{"name":"Bridge","ranks":["Officer cadet","Third mate","Second mate","Chief mate","Master","Fleet superintendent"],"skill":3},{"name":"Cargo","ranks":["Cargo aide","Tally clerk","Cargo officer","Cargo lead","Port captain","Cargo director"],"skill":1}],
 "workplace":"Merchant vessel","boss":"Master, reserved","clients":"Shipping agents","rhythm":"Sea watches and port calls","culture":"Rest between watches","peers":["Patient bosun","Vigilant lookout","Cheerful cook","Exact purser"],"perk":"Shore leave in distant ports.","retirement":"Crewmates send postcards from your old route.","scene":"job",
 tasks:[
 ["Inspect deck","Report surface wear","curiosity","Rust appeared.","Rails held.","Repairs scheduled."],
 ["Tally cargo","Match port documents","smarts","Totals matched.","Labels aligned.","A gap emerged."],
 ["Keep lookout","Report sea conditions","happiness","Visibility rose.","Mist settled.","Watch changed."],
 ["Arrange watches","Confirm rest compliance","charisma","Breaks held.","Fatigue eased.","Cover matched."],
 ["Review lifejackets","Check inspection labels","energy","Sizes matched.","Tags passed.","Damage surfaced."],
 ["Prepare port papers","Confirm arrival lists","smarts","Agents replied.","Clearance came.","Delays fell."],
 ["Coach deckhands","Review supervised drills","reputation","Confidence grew.","Signals aligned.","Crews improved."],
 ["Lead port calls","Coordinate shore teams","happiness","Berths opened.","Stores arrived.","Sailing resumed."]],
 events:[
 ["A deck light needs maintenance.","Report to duty officer","Request certified service"],
 ["A cargo list misses a container reference.","Check shipping papers","Arrange agent verification"],
 ["A port welcomes crews to a festival.","Coordinate shore leave","Hire shore transport"],
 ["Heavy seas delay deck maintenance.","Postpone exposed duties","Reserve port maintenance"],
 ["A crew member misses a family call.","Arrange a watch swap","Purchase communication credit"],
 ["A berth change affects supply deliveries.","Notify port agents","Pay onward transport"],
 ["A rest record shows insufficient recovery.","Adjust watch assignments","Request relief crew"],
 ["A refrigerated consignment needs shore support.","Coordinate cargo agents","Hire port refrigeration"],
 ["A crew certificate approaches expiry.","Plan timely shore leave","Book approved renewal"],
 ["A delayed port call affects repatriation.","Update travel schedules","Rebook crew flights"],
 ["An inspection requests better welfare facilities.","Consult seafarers","Upgrade shared quarters"],
 ["A long voyage requires additional watchkeepers.","Review crew availability","Contract qualified officers"]]
};
