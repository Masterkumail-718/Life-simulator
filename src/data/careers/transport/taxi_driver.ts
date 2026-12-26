import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const taxi_driver:Profession={
 rules:{...professionRules.software,...jobRules.taxi_driver},
 skills:["Street navigation","Fare service","Private transfers","Taxi dispatch"],
 paths:[{"name":"Transfers","ranks":["Relief cabbie","City driver","Airport driver","Executive chauffeur","Lead chauffeur","Transport proprietor"],"skill":2},{"name":"Dispatch","ranks":["Cab driver","Rank driver","Rank captain","Dispatcher","Shift controller","Fleet manager"],"skill":3},{"name":"Service","ranks":["Local cabbie","Community driver","Accessible driver","Driver mentor","Service assessor","Taxi instructor"],"skill":1}],
 "workplace":"Station taxi rank","boss":"Rank marshal, fair","clients":"Travellers and residents","rhythm":"Train arrivals and late bookings","culture":"Agree destinations clearly","peers":["Local veteran","Patient dispatcher","Night owl driver","Helpful valet"],"perk":"Priority access to driver rest lounges.","retirement":"The rank holds a farewell breakfast.","scene":"job",
 tasks:[
 ["Study streets","Review road closures","curiosity","Detours shortened.","Alleys connected.","Landmarks stuck."],
 ["Explain fares","Clarify meter charges","smarts","Trust grew.","Queries eased.","Tips rose."],
 ["Confirm transfers","Check arrival details","happiness","Flights matched.","Pickups aligned.","Guests relaxed."],
 ["Manage bookings","Group nearby pickups","charisma","Waiting fell.","Mileage eased.","Drivers stayed busy."],
 ["Scout ranks","Compare legal waiting areas","energy","Space opened.","Traffic eased.","Calls came."],
 ["Help with bags","Check passenger needs","smarts","Cases fit.","Shoulders rested.","Thanks came."],
 ["Plan airport runs","Allow check-in time","reputation","Flights caught.","Queues cleared.","Timing worked."],
 ["Lead a fleet","Match cars to requests","happiness","Vans filled.","Ratings rose.","Contracts held."]],
 events:[
 ["A rail passenger gives an incomplete address.","Confirm the landmark","Request dispatch assistance"],
 ["A suitcase is left in the boot.","Follow return policy","Arrange insured delivery"],
 ["A regular books weekly clinic rides.","Schedule recurring calls","Print appointment cards"],
 ["A meter fault appears before pickup.","Withdraw the taxi","Book certified repairs"],
 ["A flight delay clashes with another booking.","Reassign a passenger","Hire partner transport"],
 ["A traveller disputes waiting charges.","Review the trip record","Arrange fare mediation"],
 ["A wheelchair booking needs more space.","Coordinate accessible vehicles","Contract a suitable cab"],
 ["A station renovation moves the taxi rank.","Update pickup instructions","Buy temporary signs"],
 ["A festival creates lengthy rank queues.","Organise orderly loading","Hire rank support"],
 ["A corporate client requests discreet travel.","Brief assigned drivers","Arrange privacy training"],
 ["A city rule changes vehicle eligibility.","Review fleet records","Fund compliance inspections"],
 ["A new hotel wants guaranteed transfers.","Design a duty rotation","Lease additional taxis"]]
};
