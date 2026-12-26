import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const waiter:Profession={
 rules:{...professionRules.software,...jobRules.waiter},
 skills:["Table service","Beverage pairing","Guest relations","Floor management"],
 paths:[{"name":"Service","ranks":["Runner","Server","Waiter","Senior waiter","Section captain","Head waiter","Service trainer","Service director"],"skill":2},{"name":"Floor","ranks":["Busser","Floor assistant","Floor host","Shift lead","Floor supervisor","Floor manager","Restaurant manager","General manager"],"skill":3},{"name":"Drinks","ranks":["Drinks runner","Beverage server","Tea steward","Pairing adviser","Beverage specialist","Beverage lead","Beverage manager","Beverage director"],"skill":1}],
 "workplace":"Dining terrace","boss":"Maître d', polished","clients":"Diners","rhythm":"Table setup before lunch and dinner","culture":"Notice guests without hovering","peers":["Quick runner","Welcoming host","Calm bartender","Alert busser"],"perk":"Complimentary shift meals.","retirement":"Regulars reserve your favourite table.","scene":"job",
 tasks:[
 ["Set covers","Match bookings","curiosity","Seats aligned.","Glass gleamed.","Napkins stood."],
 ["Suggest drinks","Pair flavours","smarts","Mint refreshed.","Tea complemented.","Citrus brightened."],
 ["Welcome diners","Learn preferences","happiness","Guests relaxed.","Names returned.","Families smiled."],
 ["Assign sections","Balance party sizes","charisma","Tips balanced.","Tables turned.","Queues shrank."],
 ["Confirm orders","Repeat modifications","energy","Mistakes fell.","Tickets matched.","Service flowed."],
 ["Present pairings","Explain beverage choices","smarts","Refills sold.","Guests explored.","Sales rose."],
 ["Resolve complaints","Listen before responding","reputation","Tempers cooled.","Trust returned.","Guests stayed."],
 ["Direct dinner","Coordinate table turns","happiness","Bookings held.","Waiting eased.","Staff rested."]],
 events:[
 ["A table requests separate bills.","Check each order","Arrange cashier support"],
 ["A booking includes an unexpected toddler.","Rearrange seating","Hire a high chair"],
 ["A regular asks for your favourite pairing.","Share tasting notes","Offer sample drinks"],
 ["A tray spills near the entrance.","Secure the walkway","Arrange specialist cleaning"],
 ["A guest questions an ingredient.","Confirm with kitchen","Offer a verified replacement"],
 ["An anniversary surprise risks arriving late.","Coordinate dessert timing","Order celebration flowers"],
 ["A rain shower empties the terrace.","Reseat diners inside","Hire sheltered seating"],
 ["A large party arrives early.","Offer waiting space","Open an extra section"],
 ["Two servers dispute pooled tips.","Review agreed shares","Arrange payroll mediation"],
 ["A wedding toast overlaps main service.","Pause table runs","Hire banquet runners"],
 ["A popular booking system duplicates reservations.","Call affected guests","Fund booking support"],
 ["A new dining concept needs formal service.","Rehearse with staff","Book etiquette training"]]
};
