import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const tailor:Profession={
 rules:{...professionRules.software,...jobRules.tailor},
 skills:["Measuring","Alterations","Pattern cutting","Fitting management"],
 paths:[{"name":"Patterns","ranks":["Cutting aide","Pattern assistant","Cutter","Pattern designer","Master cutter"],"skill":2},{"name":"Fittings","ranks":["Tailoring apprentice","Tailor","Fitting lead","Head tailor","Atelier proprietor"],"skill":3},{"name":"Repair","ranks":["Mending aide","Alteration tailor","Restoration tailor","Alterations lead","Textile restorer"],"skill":1}],
 "workplace":"Bespoke fitting room","boss":"Master cutter, elegant","clients":"Wedding parties","rhythm":"Morning fittings then quiet stitching","culture":"Respect body privacy","peers":["Patient stitcher","Bold stylist","Exact cutter","Gentle fitter"],"perk":"Remnant fabrics for personal designs.","retirement":"Your dress form stands in the window.","scene":"job",
 tasks:[
 ["Take measurements","Confirm preferred fit","curiosity","Comfort improved.","Lengths matched.","Shoulders settled."],
 ["Pin hems","Check walking length","smarts","Shoes cleared.","Edges levelled.","Fabric swung."],
 ["Draft patterns","Allow easy movement","happiness","Sleeves moved.","Lapels lay flat.","Waists eased."],
 ["Arrange fittings","Group wedding orders","charisma","Dates aligned.","Guests arrived.","Outfits matched."],
 ["Assess drape","Compare fabric weights","energy","Silk flowed.","Wool held.","Pleats softened."],
 ["Mend seams","Preserve garment shape","smarts","Repairs vanished.","Pockets held.","Lining settled."],
 ["Cut samples","Align repeating motifs","reputation","Stripes met.","Flowers centred.","Checks matched."],
 ["Lead collection fittings","Coordinate final adjustments","happiness","Models smiled.","Looks aligned.","Garments shipped."]],
 events:[
 ["A hem drags with different shoes.","Repin the hem","Add removable trim"],
 ["A customer wants a roomier jacket.","Review seam allowances","Order matching panels"],
 ["A bride brings heirloom lace.","Sketch placement","Hire lace restoration"],
 ["A zipper breaks before collection.","Fit available fastenings","Courier matching hardware"],
 ["A fabric roll shows uneven dye.","Replan pattern placement","Order another bolt"],
 ["A fitting room lacks privacy.","Stagger bookings","Install full curtains"],
 ["A coat lining pulls during movement.","Review the cut","Replace the lining"],
 ["A vintage dress needs delicate repairs.","Assess original stitching","Book textile conservation"],
 ["A uniform order includes unusual sizing.","Schedule individual measurements","Produce extra samples"],
 ["A wedding date moves forward.","Reorder fitting slots","Hire another stitcher"],
 ["A client requests matching family outfits.","Coordinate fabric choices","Reserve a dye lot"],
 ["A theatre needs rapid costume changes.","Design adaptable closures","Fund dress rehearsals"]]
};
