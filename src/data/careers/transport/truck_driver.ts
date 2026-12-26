import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const truck_driver:Profession={
 rules:{...professionRules.software,...jobRules.truck_driver},
 skills:["Freight checks","Route planning","Haulage","Fleet dispatch"],
 paths:[{"name":"Haulage","ranks":["Local driver","Rigid driver","Truck driver","Distance driver","Heavy haulier","Senior haulier","Driver trainer"],"skill":2},{"name":"Fleet","ranks":["Yard driver","Depot driver","Relief driver","Driver lead","Fleet supervisor","Fleet manager","Haulage director"],"skill":3},{"name":"Planning","ranks":["Delivery driver","Route driver","Routing aide","Route planner","Logistics planner","Planning lead","Network manager"],"skill":1}],
 "workplace":"Freight terminal","boss":"Transport chief, practical","clients":"Warehouses","rhythm":"Timed collections and mandatory rests","culture":"Never trade rest for speed","peers":["Patient loader","Exact dispatcher","Sociable haulier","Strict inspector"],"perk":"Cab comfort allowance.","retirement":"A miniature of your first truck sits on the mantel.","scene":"job",
 tasks:[
 ["Check manifests","Match pallet counts","curiosity","Totals aligned.","A shortage showed.","Labels matched."],
 ["Map rest stops","Protect driving limits","smarts","Breaks held.","Parking opened.","Fatigue eased."],
 ["Deliver freight","Coordinate dock arrival","happiness","Goods arrived.","Bays opened.","Receipts cleared."],
 ["Assign trailers","Match load requirements","charisma","Capacity rose.","Trips fell.","Equipment fit."],
 ["Inspect vehicles","Review roadworthiness","energy","A light failed.","Tyres passed.","Service cleared."],
 ["Review clearances","Check approved routes","smarts","Restrictions showed.","Roads opened.","Detours shrank."],
 ["Coach hauliers","Review safe driving","reputation","Fuel fell.","Braking improved.","Cargo stayed steady."],
 ["Balance returns","Find backhaul loads","happiness","Empty miles fell.","Revenue rose.","Drivers returned."]],
 events:[
 ["A pallet label names another depot.","Confirm the consignment","Arrange relabelling"],
 ["A tyre fails a departure check.","Keep the truck parked","Call tyre service"],
 ["A customer offers regular return loads.","Compare duty times","Reserve extra trailers"],
 ["Snow closes a freight pass.","Wait for clearance","Rent secure parking"],
 ["A dock delay threatens rest hours.","Reschedule unloading","Arrange relief driving"],
 ["A refrigerated trailer reports a fault.","Hold the consignment","Hire cold storage"],
 ["A bridge restriction changes the permitted route.","Consult route control","Fund route planning"],
 ["A trailer seal record is incomplete.","Request documented verification","Arrange authorised inspection"],
 ["A depot cancels a loading slot.","Rebook within limits","Hire temporary storage"],
 ["A fleet inspection identifies recurring wear.","Adjust service plans","Commission fleet assessment"],
 ["A warehouse demands unrealistic delivery times.","Negotiate safe windows","Add driving capacity"],
 ["A new freight corridor lacks secure stops.","Plan approved alternatives","Contract reserved parking"]]
};
