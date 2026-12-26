import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const graphic_designer:Profession={
 rules:{...professionRules.software,...jobRules.graphic_designer},
 skills:["Typography","Colour management","Identity design","Art direction"],
 paths:[{"name":"Identity","ranks":["Design assistant","Graphic designer","Identity designer","Brand lead","Design principal"],"skill":2},{"name":"Direction","ranks":["Studio junior","Visual designer","Senior designer","Art director","Creative director"],"skill":3},{"name":"Print","ranks":["Artwork trainee","Production artist","Print designer","Prepress lead","Print director"],"skill":1}],
 "workplace":"Print studio","boss":"Creative chief, minimalist","clients":"Independent publishers","rhythm":"Sketch mornings and afternoon proofs","culture":"Critique the work kindly","peers":["Fussy typesetter","Bold illustrator","Patient printer","Tactful producer"],"perk":"Personal print allowance.","retirement":"Your first poster joins a design archive.","scene":"job",
 tasks:[
 ["Pair typefaces","Balance headings and body","curiosity","Reading flowed.","Titles sang.","Spacing settled."],
 ["Proof colours","Compare paper stocks","smarts","Blue deepened.","Cream warmed.","Contrast held."],
 ["Sketch a mark","Reduce shapes","happiness","A symbol emerged.","Corners softened.","Recognition grew."],
 ["Direct a cover","Brief the illustrator","charisma","Art arrived.","The spine popped.","Editors cheered."],
 ["Adjust kerning","Refine awkward gaps","energy","Letters breathed.","Words balanced.","The title fit."],
 ["Check separations","Preview ink plates","smarts","Black aligned.","Bleed cleared.","Ink dropped."],
 ["Build an identity","Link print and signage","reputation","Signs matched.","Recognition spread.","Stationery unified."],
 ["Lead critique","Explain hierarchy","happiness","Focus sharpened.","Clutter faded.","Ideas blossomed."]],
 events:[
 ["A font lacks accented letters.","Change the family","License extended glyphs"],
 ["A poster loses contrast on recycled stock.","Adjust tones","Buy another proof"],
 ["A festival requests a bold programme cover.","Pitch thumbnails","Hire a lettering artist"],
 ["A fold cuts across the headline.","Move the grid","Order a folded dummy"],
 ["A logo resembles another publisher's mark.","Explore new silhouettes","Commission clearance"],
 ["A printer flags excess ink coverage.","Revise separations","Book press assistance"],
 ["A translated title doubles in length.","Rework hierarchy","Commission condensed lettering"],
 ["A client wants tiny legal text.","Demonstrate readable sizes","Print enlarged samples"],
 ["A campaign needs accessible colour variants.","Develop contrast pairs","Book accessibility testing"],
 ["A late trim change affects every spread.","Rebuild margins","Hire production assistance"],
 ["Two imprints need a shared identity.","Design linked marks","Commission reader testing"],
 ["A retrospective requests original proofs.","Curate the archive","Frame the collection"]]
};
