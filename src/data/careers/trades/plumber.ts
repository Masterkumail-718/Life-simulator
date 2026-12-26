import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const plumber:Profession={
 rules:{...professionRules.software,...jobRules.plumber},
 skills:["Leak tracing","Drainage","Water systems","Service scheduling"],
 paths:[{"name":"Water","ranks":["Plumbing assistant","Plumber","Water fitter","Senior plumber","Master plumber","Water contractor"],"skill":2},{"name":"Service","ranks":["Callout aide","Service plumber","Crew lead","Service foreman","Service manager","Depot owner"],"skill":3},{"name":"Drainage","ranks":["Drain aide","Drain fitter","Drain technician","Drain specialist","Drain supervisor","Drainage chief"],"skill":1}],
 "workplace":"Plumbing depot","boss":"Master plumber, practical","clients":"Tenants and landlords","rhythm":"Morning callouts and refits","culture":"Leave every room dry","peers":["Cheerful mate","Attentive fitter","Blunt dispatcher","Tidy tiler"],"perk":"Discounted plumbing fixtures.","retirement":"Your van becomes an apprentice workshop.","scene":"job",
 tasks:[
 ["Inspect stains","Map damp patches","curiosity","A drip appeared.","The wall dried.","A source emerged."],
 ["Survey drains","Review flow reports","smarts","A blockage showed.","Flow improved.","Odours faded."],
 ["Plan a bathroom","Align water points","happiness","Fixtures fit.","Access improved.","Space opened."],
 ["Route callouts","Prioritise urgent leaks","charisma","Travel fell.","Homes reopened.","Customers thanked you."],
 ["Check fittings","Review joint condition","energy","Wear showed.","Seals held.","A leak stopped."],
 ["Review gradients","Compare drainage drawings","smarts","A slope changed.","Clearance held.","Plans passed."],
 ["Estimate repiping","Count pipe runs","reputation","Lengths matched.","Costs dropped.","Waste shrank."],
 ["Manage refits","Sequence trades","happiness","Tiles arrived.","Water returned.","Deadlines held."]],
 events:[
 ["A sink arrives cracked.","Document delivery damage","Buy a replacement sink"],
 ["A tenant hears dripping above a ceiling.","Arrange leak tracing","Hire moisture imaging"],
 ["A neighbour requests a matching bathroom quote.","Measure the space","Order finish samples"],
 ["A blocked drain affects two homes.","Coordinate access","Hire drainage specialists"],
 ["A bathroom plan leaves no maintenance access.","Revise fixture positions","Order access panels"],
 ["A valve delivery misses a planned shutdown.","Rebook the shutdown","Expedite parts"],
 ["An old pipe material needs specialist review.","Pause the refit","Book a material survey"],
 ["A landlord disputes water damage timing.","Review dated photos","Hire an assessor"],
 ["A hotel needs repairs between bookings.","Stage floor closures","Add weekend crews"],
 ["A drought prompts demand for efficient fixtures.","Compare consumption","Build a showroom display"],
 ["A development needs pressure assessments.","Review design records","Engage hydraulic consultants"],
 ["Emergency calls outgrow the depot roster.","Redraw duty zones","Lease another van"]]
};
