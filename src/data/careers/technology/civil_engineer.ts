import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const civil_engineer:Profession={
 rules:{...professionRules.software,...jobRules.civil_engineer},
 skills:["Site surveying","Drainage modelling","Structural analysis","Works supervision"],
 paths:[{"name":"Structures","ranks":["Bridge trainee","Load analyst","Span designer","Bridge engineer","Structures lead","Principal bridge engineer","County bridge authority"],"skill":2},{"name":"Delivery","ranks":["Field assistant","Works inspector","Site engineer","Section manager","Resident engineer","Programme manager","Infrastructure director"],"skill":3},{"name":"Water","ranks":["Catchment trainee","Flood modeller","Drainage designer","River engineer","Flood lead","Water principal","Head of resilience"],"skill":1}],
 "workplace":"River crossing site","boss":"Resident engineer, pragmatic","clients":"County councils","rhythm":"Dawn inspections followed by permit meetings","culture":"Stop work when drawings disagree","peers":["Careful surveyor","Outspoken foreman","Diplomatic planner","Sceptical soil specialist"],"perk":"A guided walk inside the completed bridge.","retirement":"You return for the crossing's silver jubilee.","scene":"job",
 tasks:[
 ["Check levels","Compare benchmark readings","curiosity","The datum held.","A stake had shifted.","The approach lined up."],
 ["Trace runoff","Follow rain from the deck","smarts","A blocked inlet surfaced.","The ditch drained freely.","The outlet cleared the trail."],
 ["Review a span","Compare load cases","happiness","The bus load governed.","Deflection stayed low.","A lighter beam passed."],
 ["Brief the excavation crew","Mark protected boundaries","charisma","The roots stayed intact.","The trench missed a cable.","The dig stayed on plan."],
 ["Survey settlement","Revisit the pier markers","energy","The readings stabilised.","One bank had sunk.","The pier stayed plumb."],
 ["Model a flood","Raise the upstream boundary","smarts","The path stayed dry.","The model found a bottleneck.","A side channel helped."],
 ["Assess fatigue","Study repeated axle loads","reputation","A weld needed monitoring.","The deck earned more years.","The joint passed review."],
 ["Stage the opening","Coordinate lane handovers","happiness","Cyclists crossed first.","Buses resumed on time.","The barriers came down early."]],
 events:[
 ["A missing survey peg delays the ramp.","Recover the baseline","Book a survey crew"],
 ["Heavy rain clouds a stream near the dig.","Inspect runoff controls","Hire a water lab"],
 ["Residents want a safer school detour during works.","Walk the route","Fund crossing stewards"],
 ["Soft clay appears beneath a planned footing.","Review soil logs","Commission boreholes"],
 ["A heritage wall blocks crane access.","Redraw the route","Rent a compact crane"],
 ["A flood map puts the west landing underwater.","Recheck freeboard","Order a hydraulic study"],
 ["A concrete test falls short before deck loading.","Hold the pour sequence","Buy independent tests"],
 ["A cycling group offers to review the approach.","Host a ride-through","Build a mock junction"],
 ["Winter salt threatens exposed steel.","Revise inspection intervals","Specify extra coating"],
 ["A rail closure shrinks the lifting window.","Restage the lift plan","Reserve another shift"],
 ["A new freight route alters expected axle loads.","Recalculate capacity","Commission peer review"],
 ["Two towns dispute responsibility for future repairs.","Convene both councils","Fund joint arbitration"]]
};
