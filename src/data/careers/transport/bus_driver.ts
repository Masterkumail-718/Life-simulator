import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const bus_driver:Profession={
 rules:{...professionRules.software,...jobRules.bus_driver},
 skills:["Route knowledge","Passenger assistance","Urban driving","Depot control"],
 paths:[{"name":"Routes","ranks":["Relief driver","Route driver","Senior driver","Express driver","Route instructor"],"skill":2},{"name":"Depot","ranks":["Bus operator","Duty driver","Dispatcher","Depot supervisor","Depot manager"],"skill":3},{"name":"Training","ranks":["Shuttle driver","Mobility driver","Driver buddy","Passenger trainer","Training manager"],"skill":1}],
 "workplace":"Bus depot","boss":"Route manager, punctual","clients":"Daily commuters","rhythm":"Split rush-hour shifts","culture":"Accessibility before punctuality","peers":["Chatty conductor","Calm controller","Alert inspector","Friendly mentor"],"perk":"Free network travel.","retirement":"A bus follows your favourite route on retirement day.","scene":"job",
 tasks:[
 ["Learn stops","Review landmark changes","curiosity","Stops clicked.","Signs matched.","Turns clarified."],
 ["Assist boarding","Check access needs","smarts","A chair fit.","Families settled.","Riders smiled."],
 ["Run a route","Maintain safe spacing","happiness","Gaps evened.","Braking softened.","Trips smoothed."],
 ["Coordinate relief","Match drivers to duties","charisma","Breaks held.","Buses moved.","Queues eased."],
 ["Inspect signage","Confirm destination boards","energy","Names matched.","Confusion fell.","Routes showed."],
 ["Announce diversions","Explain changed stops","smarts","Riders adjusted.","Calls fell.","Transfers worked."],
 ["Mentor drivers","Observe smooth handling","reputation","Comfort rose.","Confidence grew.","Feedback landed."],
 ["Direct departures","Reduce bus bunching","happiness","Intervals held.","Crowds eased.","Service improved."]],
 events:[
 ["A stop sign disappears overnight.","Report the missing sign","Request temporary markers"],
 ["A passenger needs help finding a transfer.","Explain connections","Arrange station assistance"],
 ["A school praises smooth journeys.","Share driving feedback","Fund pupil route maps"],
 ["A ramp fails its departure check.","Request accessible replacement","Call depot repairs"],
 ["A parade closes the bus lane.","Follow approved diversions","Hire route stewards"],
 ["A lost backpack remains after service.","Register the property","Arrange secure forwarding"],
 ["An overcrowded stop needs reinforcement.","Contact control","Activate a relief bus"],
 ["A driver reports fatigue before duty.","Arrange roster changes","Call rested cover"],
 ["A timetable misses train connections.","Review transfer margins","Fund passenger counts"],
 ["A new estate requests evening service.","Study existing routes","Pilot a late shuttle"],
 ["A depot closure disrupts relief points.","Redesign shift changes","Hire crew transport"],
 ["A network review prioritises journey speed.","Present accessibility needs","Commission rider research"]]
};
