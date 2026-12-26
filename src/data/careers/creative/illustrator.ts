import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const illustrator:Profession={
 rules:{...professionRules.software,...jobRules.illustrator},
 skills:["Gesture drawing","Pigment mixing","Visual storytelling","Commission planning"],
 paths:[{"name":"Books","ranks":["Sketch aide","Spot illustrator","Book artist","Picture storyteller","Lead illustrator","Illustration laureate"],"skill":2},{"name":"Commissions","ranks":["Studio helper","Commission artist","Portfolio artist","Illustration producer","Studio partner","Atelier owner"],"skill":3},{"name":"Painting","ranks":["Paint assistant","Colour artist","Cover painter","Senior painter","Palette lead","Painting tutor"],"skill":1}],
 "workplace":"Attic atelier","boss":"Picture editor, imaginative","clients":"Children's publishers","rhythm":"Thumbnail sketches then long painting sessions","culture":"Leave room for imagination","peers":["Gentle colourist","Playful author","Sharp agent","Patient binder"],"perk":"A yearly sketchbook stipend.","retirement":"Children send drawings of your characters.","scene":"job",
 tasks:[
 ["Draw silhouettes","Capture animal gestures","curiosity","A fox leapt.","Ears perked.","A tail curled."],
 ["Mix washes","Layer transparent hues","smarts","Sky glowed.","Shadows cooled.","Gold warmed."],
 ["Plan spreads","Build a page turn","happiness","Suspense grew.","Children gasped.","The joke landed."],
 ["Quote artwork","Count required scenes","charisma","Scope held.","Fees matched.","Time opened."],
 ["Study expressions","Sketch quiet emotions","energy","A grin emerged.","Eyes softened.","Brows lifted."],
 ["Paint textures","Suggest fur and bark","smarts","Leaves rustled.","Fur shimmered.","Trees twisted."],
 ["Weave motifs","Repeat hidden objects","reputation","Readers hunted.","Clues connected.","The ending echoed."],
 ["Curate portfolios","Sequence finished plates","happiness","Editors called.","Themes emerged.","A commission landed."]],
 events:[
 ["A rabbit looks different across pages.","Draw a model sheet","Order reference prints"],
 ["Water warps a finished painting.","Rescan flat sections","Hire a paper restorer"],
 ["A librarian requests a drawing demonstration.","Sketch live","Bring art packs"],
 ["A story gains a surprise character.","Revise thumbnails","Reserve extra studio time"],
 ["A gutter hides the punchline.","Shift the composition","Order a bound sample"],
 ["A publisher wants wider reproduction rights.","Define usage limits","Consult an illustration agent"],
 ["A child reader spots a missing paw print.","Restore the trail","Repaint the spread"],
 ["A cover needs space for an award seal.","Extend the sky","Commission colour matching"],
 ["A gallery requests original watercolours.","Select sturdy pieces","Insure the shipment"],
 ["A sequel changes seasons halfway through.","Plan a palette transition","Buy winter references"],
 ["An overseas edition reverses reading direction.","Redesign visual flow","Hire layout support"],
 ["A publisher offers a wordless series.","Develop a visual arc","Fund a sample volume"]]
};
