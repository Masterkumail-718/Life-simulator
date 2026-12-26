import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const hotel_staff:Profession={
 rules:{...professionRules.software,...jobRules.hotel_staff},
 skills:["Reservations","Room readiness","Concierge service","Lodging operations"],
 paths:[{"name":"Front desk","ranks":["Porter","Receptionist","Concierge","Head concierge","Guest director"],"skill":2},{"name":"Management","ranks":["Desk clerk","Duty officer","Duty manager","Hotel manager","Hotelier"],"skill":3},{"name":"Rooms","ranks":["Room aide","Room attendant","Floor inspector","Housekeeping lead","Rooms director"],"skill":1}],
 "workplace":"Seaside hotel","boss":"Duty manager, composed","clients":"Holidaymakers","rhythm":"Checkout waves and evening arrivals","culture":"Protect guest privacy","peers":["Friendly porter","Exact housekeeper","Witty concierge","Quiet night auditor"],"perk":"Standby rooms during quiet seasons.","retirement":"The lobby team names a welcome drink after you.","scene":"job",
 tasks:[
 ["Check arrivals","Verify room requests","curiosity","Keys matched.","Beds aligned.","Lists cleared."],
 ["Inspect rooms","Check guest amenities","smarts","Towels returned.","Linen gleamed.","Rooms opened."],
 ["Plan excursions","Match visitor interests","happiness","Walks delighted.","Bookings filled.","Families explored."],
 ["Schedule handovers","Cover arrival peaks","charisma","Queues eased.","Shifts aligned.","Nights calmed."],
 ["Review cancellations","Reopen released rooms","energy","Occupancy rose.","Waitlists shrank.","Sales returned."],
 ["Audit linen","Count floor supplies","smarts","Shortages surfaced.","Laundry balanced.","Waste fell."],
 ["Welcome groups","Coordinate check-ins","reputation","Coaches emptied.","Guests settled.","Luggage arrived."],
 ["Manage occupancy","Forecast event weekends","happiness","Rates held.","Rooms sold.","Revenue grew."]],
 events:[
 ["A guest arrives before room clearance.","Offer lounge access","Provide breakfast"],
 ["A suitcase loses its room tag.","Verify ownership","Arrange porter assistance"],
 ["Honeymooners request a sunset view.","Check available upgrades","Arrange rooftop tea"],
 ["A booking appears twice under different names.","Confirm with guests","Request reservation support"],
 ["A lift outage affects an accessible booking.","Offer ground-floor options","Arrange nearby lodging"],
 ["A tour bus changes arrival time.","Reassign reception staff","Book late refreshments"],
 ["A noise complaint interrupts night audit.","Contact neighbouring rooms","Fund a room move"],
 ["Laundry delivery stalls on checkout day.","Prioritise clean rooms","Rent fresh linen"],
 ["A conference requests adjoining suites.","Rework room allocation","Reserve partner rooms"],
 ["A heating fault closes one floor.","Contact affected bookings","Arrange guest transfers"],
 ["A guest privacy complaint reaches management.","Review access records","Commission privacy training"],
 ["A festival sells out the waterfront.","Coordinate local vacancies","Lease a shuttle"]]
};
