import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const carpenter:Profession={
 rules:{...professionRules.software,...jobRules.carpenter},
 skills:["Timber selection","Cabinetmaking","Joinery","Workshop planning"],
 paths:[{"name":"Joinery","ranks":["Bench apprentice","Joiner","Site joiner","Finish carpenter","Senior joiner","Master joiner","Guild tutor"],"skill":2},{"name":"Workshop","ranks":["Shop hand","Carpenter","Bench lead","Shop foreman","Production manager","Workshop partner","Workshop owner"],"skill":3},{"name":"Furniture","ranks":["Cabinet aide","Cabinetmaker","Furniture maker","Bespoke maker","Furniture designer","Design lead","Furniture master"],"skill":1}],
 "workplace":"Joinery shed","boss":"Master joiner, patient","clients":"Homeowners","rhythm":"Measure mornings and assembly afternoons","culture":"Respect the grain","peers":["Quiet turner","Careful finisher","Brisk installer","Curious apprentice"],"perk":"Offcuts for home projects.","retirement":"Your workbench passes to a new maker.","scene":"job",
 tasks:[
 ["Match boards","Compare grain","curiosity","Patterns flowed.","Colours blended.","Knots aligned."],
 ["Fit drawers","Check travel","smarts","Slides glided.","Gaps closed.","Handles aligned."],
 ["Test joints","Check sample fit","happiness","Edges met.","The frame held.","Corners squared."],
 ["Plan cuts","Reduce offcuts","charisma","Boards lasted.","Waste fell.","Costs eased."],
 ["Inspect stock","Check moisture records","energy","Warp surfaced.","Oak settled.","Pine passed."],
 ["Mock up shelving","Confirm useful heights","smarts","Books fit.","Reach improved.","Storage grew."],
 ["Restore trim","Match historic profiles","reputation","Seams vanished.","Details returned.","Owners smiled."],
 ["Lead installation","Coordinate room access","happiness","Doors swung.","Cabinets aligned.","Rooms opened."]],
 events:[
 ["A board twists before assembly.","Select straight stock","Buy seasoned timber"],
 ["A drawer catches on its frame.","Review the fit","Replace worn runners"],
 ["A client admires a sample joint.","Sketch matching pieces","Build a display sample"],
 ["A doorway is narrower than the wardrobe.","Plan modular delivery","Hire specialist movers"],
 ["A stain sample dries too dark.","Present lighter options","Order new finishes"],
 ["A wall slopes behind fitted shelves.","Remeasure the alcove","Make a custom template"],
 ["A heritage window lacks matching moulding.","Trace surviving trim","Commission a profile"],
 ["A timber shipment lacks origin records.","Verify the supplier","Source certified boards"],
 ["A table design needs wheelchair clearance.","Revise leg spacing","Prototype the base"],
 ["A school orders dozens of desks.","Plan batch assembly","Lease bench space"],
 ["A staircase proposal awaits structural approval.","Prepare measurements","Engage a structural reviewer"],
 ["A gallery invites a furniture collection.","Curate finished work","Ship exhibition pieces"]]
};
