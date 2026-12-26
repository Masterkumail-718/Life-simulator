import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const flight_attendant:Profession={
 rules:{...professionRules.software,...jobRules.flight_attendant},
 skills:["Cabin readiness","Passenger comfort","Inflight service","Crew leadership"],
 paths:[{"name":"Service","ranks":["Cabin trainee","Attendant","Premium attendant","Service specialist","Inflight manager"],"skill":2},{"name":"Leadership","ranks":["Cabin assistant","Cabin crew","Senior crew","Purser","Cabin chief"],"skill":3},{"name":"Training","ranks":["Junior attendant","Flight attendant","Cabin mentor","Safety instructor","Training purser"],"skill":1}],
 "workplace":"Aircraft cabin","boss":"Purser, attentive","clients":"Air travellers","rhythm":"Boarding checks and rotating sectors","culture":"Safety before service","peers":["Gentle attendant","Brisk gate agent","Steady captain","Helpful caterer"],"perk":"Discounted family flights.","retirement":"The crew signs your last destination map.","scene":"job",
 tasks:[
 ["Inspect cabin","Verify equipment records","curiosity","Checks passed.","A gap showed.","Crew responded."],
 ["Welcome families","Discuss seating needs","smarts","Children settled.","Parents relaxed.","Rows cleared."],
 ["Prepare service","Verify meal requests","happiness","Trays matched.","Choices held.","Guests thanked you."],
 ["Lead boarding","Coordinate cabin zones","charisma","Bags settled.","Aisles cleared.","Doors closed."],
 ["Check stowage","Confirm safe storage","energy","Bins closed.","Space opened.","Items returned."],
 ["Reassure flyers","Listen to concerns","smarts","Breathing eased.","Smiles returned.","Trust grew."],
 ["Organise meal runs","Balance aisle workload","reputation","Service flowed.","Waste fell.","Calls eased."],
 ["Coach cabin crew","Review passenger feedback","happiness","Greetings improved.","Confidence rose.","Teamwork grew."]],
 events:[
 ["A bag exceeds cabin storage capacity.","Coordinate gate checking","Arrange baggage assistance"],
 ["A nervous flyer requests reassurance.","Explain the journey","Arrange extra ground support"],
 ["A child celebrates a birthday aboard.","Offer crew congratulations","Provide a souvenir"],
 ["A special meal is missing before departure.","Contact catering","Source a verified meal"],
 ["A passenger requires arrival assistance.","Notify ground services","Arrange dedicated escort"],
 ["A cabin light fault delays boarding.","Report the defect","Request engineering attendance"],
 ["Turbulence interrupts drink service.","Follow cabin safety policy","Arrange replacement refreshments"],
 ["A language barrier complicates seating.","Use approved communication aids","Book translation help"],
 ["A connection change separates a group.","Coordinate with gate agents","Arrange transfer guides"],
 ["A passenger welfare concern requires support.","Notify the flight deck","Request ground medical support"],
 ["A roster change disrupts cabin mentoring.","Pair experienced colleagues","Fund mentor duties"],
 ["A service redesign conflicts with safety briefings.","Protect briefing time","Commission cabin trials"]]
};
