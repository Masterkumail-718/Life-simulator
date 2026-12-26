import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const handyman:Profession={
 rules:{...professionRules.software,...jobRules.handyman},
 skills:["Repair assessment","Furniture assembly","Household maintenance","Job estimation"],
 paths:[{"name":"Maintenance","ranks":["Helper","Odd-job worker","Repairer","Handyman","Maintenance technician","Senior repairer","Maintenance lead","Property specialist"],"skill":2},{"name":"Business","ranks":["Callout helper","Repair contractor","Estimator","Job coordinator","Service lead","Crew owner","Maintenance partner","Service proprietor"],"skill":3},{"name":"Assembly","ranks":["Assembly helper","Furniture assembler","Installer","Fit specialist","Assembly lead","Fitting supervisor","Crew trainer","Installation manager"],"skill":1}],
 "workplace":"Mobile repair van","boss":"Property coordinator, practical","clients":"Households","rhythm":"Morning quotes and local repairs","culture":"Refer licensed work","peers":["Skilled decorator","Tidy helper","Reliable merchant","Friendly scheduler"],"perk":"Keep surplus fasteners.","retirement":"Your repair diary becomes a neighbourhood resource.","scene":"job",
 tasks:[
 ["Survey repairs","Check job scope","curiosity","Wear showed.","Limits clarified.","Plans formed."],
 ["Sort hardware","Compare assembly lists","smarts","Bolts matched.","Pieces aligned.","Parts surfaced."],
 ["Adjust doors","Review movement","happiness","Squeaks faded.","Latches caught.","Gaps evened."],
 ["Quote visits","Group small repairs","charisma","Travel eased.","Fees matched.","Bookings rose."],
 ["Check fixtures","Identify loose fittings","energy","Hazards surfaced.","Shelves steadied.","Handles held."],
 ["Assemble desks","Follow supplied plans","smarts","Corners met.","Drawers slid.","Legs balanced."],
 ["Refresh rooms","Coordinate minor fixes","reputation","Paint matched.","Trim settled.","Owners smiled."],
 ["Plan property rounds","Schedule seasonal jobs","happiness","Calls fell.","Repairs held.","Income steadied."]],
 events:[
 ["A cupboard hinge is discontinued.","Check compatible hardware","Order custom fittings"],
 ["A request requires licensed wiring work.","Refer a qualified electrician","Arrange licensed attendance"],
 ["A neighbour wants monthly repair visits.","List recurring chores","Print service cards"],
 ["A flatpack arrives missing a bracket.","Request manufacturer parts","Book express delivery"],
 ["A wall shows unexpected damp.","Pause cosmetic work","Arrange moisture assessment"],
 ["A customer adds rooms to the quote.","Revise scope together","Book additional help"],
 ["A paint patch dries noticeably lighter.","Compare original swatches","Order colour matching"],
 ["A ladder fails its condition check.","Postpone elevated tasks","Hire approved access equipment"],
 ["A tenant lacks landlord approval.","Seek written permission","Reschedule the visit"],
 ["An antique cabinet needs delicate restoration.","Refer a conservator","Book expert assessment"],
 ["A property contract combines distant visits.","Plan geographic rounds","Hire another repairer"],
 ["A large refurbishment exceeds your trade scope.","Separate minor repairs","Engage licensed contractors"]]
};
