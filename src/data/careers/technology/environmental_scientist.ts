import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const environmental_scientist:Profession={
 rules:{...professionRules.software,...jobRules.environmental_scientist},
 skills:["Habitat mapping","Water monitoring","Restoration ecology","Impact assessment"],
 paths:[{"name":"Restoration","ranks":["Plant aide","Habitat assistant","Ecologist","Restoration planner","Marsh specialist","Restoration lead","Regional ecologist","Conservation chief"],"skill":2},{"name":"Planning","ranks":["Field recorder","Impact assistant","Assessment officer","Environmental adviser","Planning specialist","Review lead","Policy principal","Environment director"],"skill":3},{"name":"Waterways","ranks":["Gauge reader","River assistant","Water analyst","Catchment scientist","Hydrology specialist","Basin lead","Water fellow","Watershed chief"],"skill":1}],
 "workplace":"Wetland field station","boss":"Reserve director, observant","clients":"Watershed councils","rhythm":"Low-tide walks then afternoon mapping","culture":"Respect nesting seasons","peers":["Sharp-eyed ranger","Practical hydrologist","Talkative botanist","Reserved cartographer"],"perk":"Seasonal access to a bird hide.","retirement":"The restored marsh carries your survey markers.","scene":"job",
 tasks:[
 ["Map reed beds","Outline seasonal cover","curiosity","The reeds spread north.","A pool reopened.","A nesting patch appeared."],
 ["Log salinity","Compare tidal readings","smarts","Fresh water returned.","The salt front moved.","One creek stayed brackish."],
 ["Survey seedlings","Count surviving plugs","happiness","Sedges took root.","Rushes filled gaps.","The slope held."],
 ["Review a trail","Trace wildlife crossings","charisma","The boardwalk moved.","A roost stayed quiet.","Walkers gained a hide."],
 ["Compare aerial maps","Measure bank retreat","energy","The bend stabilised.","A mudflat grew.","Erosion slowed."],
 ["Trace turbidity","Compare tributary records","smarts","The upper reach cleared.","Rain explained the spike.","A plume faded."],
 ["Plan replanting","Match species to elevation","reputation","Roots caught silt.","New cover survived tides.","The meadow bloomed."],
 ["Defend buffer zones","Present habitat evidence","happiness","The setback widened.","The council protected reeds.","A corridor stayed open."]],
 events:[
 ["A nesting pair blocks the survey route.","Observe from shore","Rent a distant scope"],
 ["A tide gauge goes silent before spring tides.","Read the staff gauge","Replace its logger"],
 ["A school offers volunteers for litter counts.","Brief the class","Buy field kits"],
 ["Heavy rain strands a sampling team.","Postpone the transect","Book safe transport"],
 ["A proposed path crosses a rare meadow.","Draw a diversion","Hire a botanical reviewer"],
 ["A farmer reports salt entering a pasture.","Compare creek logs","Fund a soil survey"],
 ["A bird count doubles after observers overlap.","Reconcile field sheets","Arrange a recount"],
 ["A marina plan threatens spawning grounds.","Draft seasonal limits","Commission habitat mapping"],
 ["A grant opens for restoring abandoned ponds.","Write a habitat plan","Order a feasibility study"],
 ["A drought pits grazing against marsh recovery.","Meet landholders","Fund temporary fencing"],
 ["A developer disputes your floodplain boundary.","Present historic maps","Hire an independent mapper"],
 ["Rising tides threaten the reserve headquarters.","Propose managed retreat","Commission relocation designs"]]
};
