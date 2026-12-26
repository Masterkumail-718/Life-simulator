import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const driver_for_apps:Profession={
 rules:{...professionRules.software,...jobRules.driver_for_apps},
 skills:["Pickup planning","Rider hospitality","Trip efficiency","Driver coordination"],
 paths:[{"name":"Trips","ranks":["New driver","Local driver","City partner","Priority driver","Airport partner","Executive driver","Premium partner","Fleet proprietor"],"skill":2},{"name":"Coordination","ranks":["Partner driver","Driver buddy","Driver guide","Area coordinator","Dispatch lead","Fleet coordinator","Partner manager","Regional lead"],"skill":3},{"name":"Hospitality","ranks":["Ride provider","Service driver","Family driver","Mobility partner","Service mentor","Driver coach","Training lead","Service director"],"skill":1}],
 "workplace":"Ride service hub","boss":"Driver liaison, responsive","clients":"App passengers","rhythm":"Demand peaks between rest breaks","culture":"Keep bookings on record","peers":["Early commuter driver","Patient dispatcher","Helpful mentor","Calm cleaner"],"perk":"Partner vehicle cleaning discounts.","retirement":"Regular passengers leave a final page of reviews.","scene":"job",
 tasks:[
 ["Confirm pickups","Check legal meeting points","curiosity","Riders arrived.","Confusion eased.","Waiting fell."],
 ["Welcome riders","Ask comfort preferences","smarts","Silence helped.","Temperatures suited.","Ratings grew."],
 ["Review mileage","Compare paid distances","happiness","Costs clarified.","Detours fell.","Returns improved."],
 ["Share updates","Report temporary closures","charisma","Partners adjusted.","Pickups moved.","Delays eased."],
 ["Learn landmarks","Identify safe waiting zones","energy","Stations clicked.","Locations matched.","Calls fell."],
 ["Refresh cabin","Check passenger space","smarts","Seats cleared.","Air freshened.","Bags fit."],
 ["Plan peak shifts","Account for rest","reputation","Income steadied.","Hours eased.","Trips aligned."],
 ["Mentor partners","Review rider feedback","happiness","Courtesy grew.","Errors fell.","Ratings recovered."]],
 events:[
 ["A map pin lands on a closed street.","Confirm a safe meeting point","Request dispatch help"],
 ["A rider forgets headphones.","Use lost property support","Arrange approved return"],
 ["A commuter praises quiet journeys.","Record service preferences","Add comfort supplies"],
 ["A passenger requests an unrecorded ride.","Keep platform booking rules","Arrange approved transport"],
 ["A fare estimate changes after diversion.","Explain review options","Request fare assistance"],
 ["A vehicle inspection date approaches.","Schedule downtime","Book early inspection"],
 ["A sporting event overwhelms pickup zones.","Use authorised staging","Reserve approved parking"],
 ["A rider requests accessible transport.","Coordinate suitable service","Arrange accessible replacement"],
 ["A long shift leads to fatigue.","End the shift","Arrange return transport"],
 ["A new incentive rewards inconvenient hours.","Review safe availability","Fund schedule advice"],
 ["A driver group wants shared rest facilities.","Map existing lounges","Rent shared space"],
 ["A fleet opportunity needs insurance verification.","Review service requirements","Consult an insurance broker"]]
};
