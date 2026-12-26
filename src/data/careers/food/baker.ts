import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const baker:Profession={
 rules:{...professionRules.software,...jobRules.baker},
 skills:["Dough assessment","Decoration","Bread production","Bake scheduling"],
 paths:[{"name":"Bread","ranks":["Bakery helper","Bread baker","Artisan baker","Head baker","Master baker"],"skill":2},{"name":"Bakery","ranks":["Oven aide","Batch baker","Bake supervisor","Production baker","Bakery owner"],"skill":3},{"name":"Cakes","ranks":["Icing aide","Cake baker","Decorator","Cake designer","Cake studio owner"],"skill":1}],
 "workplace":"Neighbourhood bakery","boss":"Head baker, early riser","clients":"Breakfast shoppers","rhythm":"Predawn batches and midday cooling","culture":"Share fresh ends","peers":["Floury apprentice","Calm mixer","Artistic decorator","Quick packer"],"perk":"Take home a warm loaf.","retirement":"Your starter passes to the next baker.","scene":"job",
 tasks:[
 ["Check dough","Compare rise","curiosity","Bubbles formed.","Texture softened.","Volume grew."],
 ["Pipe borders","Practise even spacing","smarts","Swirls matched.","Edges gleamed.","Petals formed."],
 ["Shape loaves","Match basket sizes","happiness","Crusts opened.","Loaves stood.","Slices matched."],
 ["Plan batches","Sequence oven use","charisma","Trays flowed.","Waste fell.","Shelves filled."],
 ["Review crumb","Compare cooled slices","energy","Holes evened.","Crumb softened.","Structure held."],
 ["Design cakes","Sketch celebration themes","smarts","Colours clicked.","Tiers aligned.","Guests cheered."],
 ["Trial grains","Compare flour blends","reputation","Rye shone.","Seeds crunched.","Aroma deepened."],
 ["Coordinate wholesale","Time morning collections","happiness","Cafes opened.","Orders matched.","Drivers smiled."]],
 events:[
 ["A flour delivery is damp.","Reject affected sacks","Buy dry stock"],
 ["A cake inscription changes overnight.","Redesign lettering","Order a plaque"],
 ["A cafe requests sample rolls.","Share a tasting batch","Prepare sample boxes"],
 ["A dough batch rises slowly.","Reorder the bake","Reserve another oven"],
 ["A label misses an allergen declaration.","Hold affected goods","Reprint verified labels"],
 ["An oven fault threatens morning orders.","Pause affected baking","Rent bakery space"],
 ["A wedding cake needs safer transport.","Review delivery timing","Hire cake transport"],
 ["A grain supplier changes milling grade.","Compare trial loaves","Order familiar flour"],
 ["A charity requests surplus bread.","Coordinate safe collection","Supply bread bags"],
 ["A festival triples pastry demand.","Limit preorders","Hire another baker"],
 ["A wholesale customer requests uniform weights.","Review batch consistency","Buy calibrated scales"],
 ["A second bakery wants your house loaf.","Train partner bakers","Arrange production trials"]]
};
