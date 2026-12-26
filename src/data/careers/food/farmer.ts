import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const farmer:Profession={
 rules:{...professionRules.software,...jobRules.farmer},
 skills:["Soil reading","Crop rotation","Harvest planning","Farm accounts"],
 paths:[{"name":"Harvest","ranks":["Farmhand","Grower","Harvest lead","Field manager","Farm owner"],"skill":2},{"name":"Business","ranks":["Farm clerk","Farm planner","Farm steward","Farm partner","Cooperative chair"],"skill":3},{"name":"Crops","ranks":["Field aide","Crop worker","Crop specialist","Head grower","Agronomy adviser"],"skill":1}],
 "workplace":"Mixed farm","boss":"Farm owner, weather-wise","clients":"Produce cooperatives","rhythm":"Daybreak field walks and seasonal harvests","culture":"Leave healthy soil","peers":["Patient grower","Cheery picker","Practical driver","Quiet agronomist"],"perk":"Seasonal vegetable share.","retirement":"You plant a retirement orchard.","scene":"job",
 tasks:[
 ["Inspect fields","Compare soil texture","curiosity","Clay softened.","Moisture held.","Cracks appeared."],
 ["Plan rotation","Alternate crop families","smarts","Soil recovered.","Weeds eased.","Yields rose."],
 ["Time harvest","Check maturity","happiness","Fruit sweetened.","Grain dried.","Losses fell."],
 ["Review margins","Compare field returns","charisma","Costs eased.","Beans led.","Waste surfaced."],
 ["Map drainage","Trace wet corners","energy","Puddles shrank.","Roots recovered.","Rows dried."],
 ["Choose cover crops","Protect bare ground","smarts","Erosion slowed.","Bees returned.","Soil held."],
 ["Coordinate picking","Match crews to ripeness","reputation","Crates filled.","Fruit shipped.","Bruising fell."],
 ["Negotiate contracts","Match expected yields","happiness","Prices held.","Buyers agreed.","Risk eased."]],
 events:[
 ["Frost threatens early blossoms.","Review field priorities","Hire crop protection"],
 ["A seed delivery carries different labels.","Confirm variety","Order verified seed"],
 ["A school requests a harvest visit.","Plan a field walk","Rent visitor facilities"],
 ["A dry spell limits irrigation.","Review allocation","Fund water monitoring"],
 ["A wet field delays planting.","Switch planting order","Rent suitable equipment"],
 ["A buyer rejects uneven carrots.","Find processing buyers","Hire sorting support"],
 ["An orchard path floods before picking.","Redirect workers","Repair field drainage"],
 ["A neighbouring farm offers shared machinery.","Agree usage dates","Lease shared storage"],
 ["A crop report predicts oversupply.","Explore alternate markets","Reserve cold storage"],
 ["A harvest crew needs accommodation.","Coordinate local hosts","Rent seasonal housing"],
 ["A cooperative offers a long supply agreement.","Review yield history","Seek farm contract advice"],
 ["A soil survey warns of declining fertility.","Extend crop rotation","Commission field trials"]]
};
