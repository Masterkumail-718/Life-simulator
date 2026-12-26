import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const charity_worker:Profession={
 rules:{...professionRules.software,...jobRules.charity_worker},
 skills:["Donation sorting","Support referrals","Programme delivery","Charity governance"],
 paths:[{"name":"Programmes","ranks":["Donation aide","Charity worker","Project officer","Programme lead","Service manager","Programme director"],"skill":2},{"name":"Governance","ranks":["Appeals assistant","Operations officer","Charity coordinator","Branch head","Charity manager","Chief executive"],"skill":3},{"name":"Support","ranks":["Welcome aide","Support worker","Referral adviser","Community navigator","Advice lead","Support director"],"skill":1}],
 "workplace":"Community pantry","boss":"Charity director, caring","clients":"Households seeking assistance","rhythm":"Donation intake before distribution","culture":"Offer help with dignity","peers":["Cheerful sorter","Gentle adviser","Exact treasurer","Reliable driver"],"perk":"Community service study leave.","retirement":"Your pantry partners dedicate a shelf to you.","scene":"job",
 tasks:[
 ["Sort parcels","Check donated goods","curiosity","Crates filled.","Waste fell.","Shelves cleared."],
 ["Guide visitors","Find suitable services","smarts","Calls connected.","Help arrived.","Hope grew."],
 ["Pack essentials","Respect household preferences","happiness","Meals matched.","Choice grew.","Visitors smiled."],
 ["Review donations","Trace restricted gifts","charisma","Totals aligned.","Records cleared.","Trust held."],
 ["Check supplies","Count needed staples","energy","Gaps surfaced.","Lists grew.","Orders aligned."],
 ["Arrange referrals","Confirm consent first","smarts","Visits booked.","Privacy held.","Support continued."],
 ["Launch outreach","Reach isolated households","reputation","Neighbours joined.","Parcels arrived.","Coverage grew."],
 ["Report impact","Explain service outcomes","happiness","Donors returned.","Partners listened.","Funding grew."]],
 events:[
 ["A donated parcel contains expired goods.","Exclude unsuitable items","Replace essential items"],
 ["A visitor needs discreet collection.","Schedule private pickup","Arrange confidential delivery"],
 ["A market offers surplus vegetables.","Coordinate safe intake","Hire chilled transport"],
 ["A donation drive overwhelms storage.","Redirect unopened goods","Rent secure shelving"],
 ["A household needs items outside pantry stock.","Contact partner charities","Purchase essentials"],
 ["A restricted gift cannot fund transport.","Discuss permitted uses","Fund transport separately"],
 ["A volunteer shares a visitor story without consent.","Remove identifying material","Book privacy education"],
 ["A delivery route misses isolated homes.","Redraw collection areas","Hire outreach transport"],
 ["A sponsor requests personal beneficiary details.","Offer aggregate outcomes","Seek data protection advice"],
 ["A grant deadline clashes with distribution.","Delegate reporting","Hire grant assistance"],
 ["A partner charity closes its local office.","Coordinate joint intake","Fund transition desks"],
 ["A pantry expansion requires proof of need.","Collect anonymous feedback","Commission local research"]]
};
