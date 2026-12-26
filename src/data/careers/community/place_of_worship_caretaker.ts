import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const place_of_worship_caretaker:Profession={
 rules:{...professionRules.software,...jobRules.place_of_worship_caretaker},
 skills:["Hall preparation","Grounds care","Heritage upkeep","Venue stewardship"],
 paths:[{"name":"Heritage","ranks":["Hall helper","Caretaker","Building steward","Heritage keeper","Conservation lead"],"skill":2},{"name":"Venue","ranks":["Door attendant","Venue aide","Head caretaker","Hall manager","Estate steward"],"skill":3},{"name":"Grounds","ranks":["Garden helper","Groundskeeper","Gardener","Head gardener","Grounds manager"],"skill":1}],
 "workplace":"Worship grounds","boss":"Trustee, considerate","clients":"Worshippers and visitors","rhythm":"Early opening and quiet closing rounds","culture":"Respect sacred spaces","peers":["Gentle gardener","Vigilant usher","Tidy cleaner","Handy steward"],"perk":"Garden allotment beside the hall.","retirement":"Your sapling shades the main entrance.","scene":"job",
 tasks:[
 ["Arrange seating rows","Respect gathering customs","curiosity","Aisles opened.","Chairs aligned.","Visitors settled."],
 ["Tend gardens","Check seasonal beds","smarts","Flowers opened.","Paths brightened.","Shade grew."],
 ["Inspect woodwork","Note conservation needs","happiness","Wear showed.","Repairs planned.","Details survived."],
 ["Reserve worship spaces","Separate quiet gatherings","charisma","Clashes eased.","Silence returned.","Visitors relaxed."],
 ["Prepare entryways","Check accessible approaches","energy","Mats settled.","Signs helped.","Doors cleared."],
 ["Prune displays","Arrange seasonal greenery","smarts","Fragrance spread.","Colours matched.","Guests smiled."],
 ["Catalogue fixtures","Document historic features","reputation","Dates emerged.","Records grew.","Trustees thanked you."],
 ["Coordinate upkeep","Schedule specialist visits","happiness","Repairs finished.","Services continued.","Costs held."]],
 events:[
 ["Rain leaves the worship entrance wet.","Redirect foot traffic","Buy absorbent mats"],
 ["A gathering needs extra quiet space.","Prepare a side room","Rent privacy screens"],
 ["A visitor donates flowering plants.","Plan a garden bed","Purchase planters"],
 ["A historic bench develops a split.","Remove it from use","Hire a conservator"],
 ["An event booking overlaps worship.","Move the booking","Arrange alternate space"],
 ["A pathway becomes difficult for visitors.","Mark an accessible route","Fund paving repairs"],
 ["A roof stain appears above storage.","Report the damage","Book roof assessment"],
 ["A ceremony requires unfamiliar arrangements.","Ask community representatives","Hire trained attendants"],
 ["A community kitchen needs deep cleaning.","Schedule a closure","Hire cleaning specialists"],
 ["A mature tree drops branches nearby.","Close the affected area","Book an arborist"],
 ["An old bell needs specialist attention.","Suspend its use","Arrange heritage inspection"],
 ["A restoration grant requires archival evidence.","Compile maintenance records","Fund architectural research"]]
};
