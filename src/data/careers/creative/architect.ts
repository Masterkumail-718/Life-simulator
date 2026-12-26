import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const architect:Profession={
 rules:{...professionRules.software,...jobRules.architect},
 skills:["Site analysis","Building detailing","Spatial design","Project delivery"],
 paths:[{"name":"Design","ranks":["Architectural assistant","Project architect","Design architect","Senior architect","Design lead","Design principal"],"skill":2},{"name":"Practice","ranks":["Project assistant","Job architect","Project lead","Associate architect","Studio partner","Managing principal"],"skill":3},{"name":"Technical","ranks":["Detail assistant","Technical architect","Envelope specialist","Technical lead","Technical associate","Technical principal"],"skill":1}],
 "workplace":"Architecture studio","boss":"Design principal, exacting","clients":"Civic building clients","rhythm":"Site walks followed by pinups","culture":"Design for everyday users","peers":["Precise drafter","Expressive modeller","Cost-conscious surveyor","Candid engineer"],"perk":"Annual architectural study tour.","retirement":"A public library displays your original model.","scene":"job",
 tasks:[
 ["Trace sunlight","Map seasonal shadows","curiosity","Courtyards brightened.","Glare emerged.","Shade shifted."],
 ["Draw junctions","Coordinate wall layers","smarts","Gaps closed.","Lines aligned.","Water paths cleared."],
 ["Model circulation","Explore visitor routes","happiness","The foyer opened.","Queues dispersed.","Entrances connected."],
 ["Review tender","Compare contractor proposals","charisma","Scope aligned.","Allowances clarified.","Costs settled."],
 ["Walk the site","Observe pedestrian approaches","energy","A shortcut emerged.","Views opened.","Noise receded."],
 ["Select finishes","Compare durable surfaces","smarts","Stone won.","Cleaning eased.","Texture warmed."],
 ["Present concepts","Explain spatial choices","reputation","Residents approved.","The atrium grew.","A vista survived."],
 ["Coordinate consultants","Resolve drawing conflicts","happiness","Services fit.","Ceilings cleared.","Plans converged."]],
 events:[
 ["A neighbour worries about afternoon shade.","Show shadow studies","Commission daylight analysis"],
 ["A doorway conflicts with shelving.","Replan storage","Build a room mockup"],
 ["A school asks for a courtyard reading nook.","Sketch seating","Commission a scale model"],
 ["A planning officer questions roof height.","Review sections","Order a measured survey"],
 ["A supplier drops the specified cladding.","Compare alternatives","Test replacement panels"],
 ["A visitor flags confusing entrance levels.","Trace accessible routes","Hire an access consultant"],
 ["A ventilation duct crosses a roof beam.","Coordinate revised drawings","Fund clash modelling"],
 ["A library needs quieter study areas.","Separate activity zones","Order acoustic modelling"],
 ["A heritage facade limits window changes.","Study original proportions","Engage a conservation architect"],
 ["A tender exceeds the civic budget.","Simplify nonessential finishes","Commission value analysis"],
 ["A contractor requests substitutions near completion.","Review design intent","Book independent inspection"],
 ["A city competition demands a low-energy landmark.","Lead passive design studies","Fund performance modelling"]]
};
