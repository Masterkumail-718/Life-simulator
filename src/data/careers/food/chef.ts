import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const chef:Profession={
 rules:{...professionRules.software,...jobRules.chef},
 skills:["Mise en place","Pastry","Menu design","Kitchen command"],
 paths:[{"name":"Cuisine","ranks":["Kitchen aide","Commis","Line cook","Station chef","Sous chef","Head chef","Culinary director"],"skill":2},{"name":"Operations","ranks":["Prep cook","Service cook","Shift cook","Kitchen lead","Kitchen manager","Chef partner","Restaurateur"],"skill":3},{"name":"Pastry","ranks":["Pastry aide","Pastry cook","Dessert specialist","Pastry chef","Pastry lead","Executive pastry chef","Pastry master"],"skill":1}],
 "workplace":"Restaurant kitchen","boss":"Executive chef, demanding","clients":"Dinner guests","rhythm":"Prep before two service rushes","culture":"Call out allergens","peers":["Swift commis","Creative saucier","Exact pastry cook","Vocal expediter"],"perk":"Staff tasting menu.","retirement":"Your signature dish stays on the menu.","scene":"job",
 tasks:[
 ["Organise prep","Group service ingredients","curiosity","Benches cleared.","Portions matched.","Orders flew."],
 ["Plate desserts","Balance textures","smarts","Crunch held.","Cream shone.","Guests smiled."],
 ["Pair courses","Contrast seasonal flavours","happiness","Citrus sang.","Herbs lifted.","Richness balanced."],
 ["Call orders","Time table service","charisma","Plates met.","Delays fell.","Servers cheered."],
 ["Review waste","Weigh unused portions","energy","Scraps shrank.","Costs eased.","Prep improved."],
 ["Trial fillings","Compare fruit varieties","smarts","Tartness worked.","Colour held.","Apple won."],
 ["Write specials","Use market arrivals","reputation","Guests reordered.","Sales climbed.","Produce moved."],
 ["Lead banquet","Coordinate stations","happiness","Courses flowed.","Guests applauded.","Timing held."]],
 events:[
 ["Herbs arrive wilted before service.","Revise the garnish","Buy fresh herbs"],
 ["A guest flags an allergy.","Verify kitchen safeguards","Source verified alternatives"],
 ["A critic praises a seasonal soup.","Record the recipe","Print seasonal menus"],
 ["A fridge alarm disrupts lunch prep.","Hold affected ingredients","Rent safe refrigeration"],
 ["A dessert collapses before plating.","Offer another dessert","Order replacement pastries"],
 ["A line cook leaves during dinner.","Reduce the menu","Call a relief cook"],
 ["A wedding party changes dietary needs.","Review banquet options","Hire specialist catering"],
 ["A supplier doubles shellfish prices.","Feature seasonal vegetables","Source another supplier"],
 ["A tasting menu runs too long.","Simplify courses","Add service staff"],
 ["A hygiene review finds incomplete logs.","Retrain station leads","Commission compliance checks"],
 ["A second dining room stretches the brigade.","Stagger reservations","Expand kitchen staffing"],
 ["An investor wants a flagship dish.","Host a tasting","Fund recipe development"]]
};
