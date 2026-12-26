import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const shop_assistant:Profession={
 rules:{...professionRules.software,...jobRules.shop_assistant},
 skills:["Shelf stocking","Checkout","Visual merchandising","Customer assistance"],
 paths:[{"name":"Display","ranks":["Stock aide","Display assistant","Dresser","Merchandiser","Window stylist","Display lead","Visual director"],"skill":2},{"name":"Sales","ranks":["Shop helper","Sales assistant","Sales adviser","Section lead","Floor lead","Duty manager","Shop manager"],"skill":3},{"name":"Checkout","ranks":["Bagging aide","Cashier","Returns clerk","Till captain","Cash supervisor","Checkout manager","Payments lead"],"skill":1}],
 "workplace":"Clothing shop","boss":"Floor lead, energetic","clients":"High street shoppers","rhythm":"Delivery sorting and afternoon sales","culture":"Welcome every size","peers":["Stylish dresser","Quick cashier","Kind fitter","Orderly stocker"],"perk":"Seasonal clothing allowance.","retirement":"Your first window photo stays in the staffroom.","scene":"job",
 tasks:[
 ["Fold stock","Organise sizes","curiosity","Stacks aligned.","Sizes surfaced.","Racks cleared."],
 ["Scan purchases","Check offers","smarts","Discounts matched.","Queues moved.","Receipts printed."],
 ["Dress windows","Group seasonal colours","happiness","Heads turned.","Footfall grew.","Scarves sold."],
 ["Advise shoppers","Find preferred fits","charisma","A jacket fit.","Shoes matched.","Guests smiled."],
 ["Count returns","Review saleable items","energy","Pairs reunited.","Tags matched.","Waste fell."],
 ["Handle exchanges","Confirm return terms","smarts","Sizes changed.","Customers relaxed.","Credit cleared."],
 ["Style outfits","Combine new arrivals","reputation","Looks clicked.","Accessories moved.","Photos spread."],
 ["Practise fitting-room service","Help without pressure","happiness","Browsers stayed.","Requests rose.","Reviews improved."]],
 events:[
 ["A shirt loses its price tag.","Check the catalogue","Print new tags"],
 ["A shopper leaves a bag in fitting.","Log the item","Arrange verified delivery"],
 ["A window outfit sells immediately.","Restyle the mannequin","Order matching pieces"],
 ["A sale sign confuses bundle pricing.","Clarify the offer","Replace sale signage"],
 ["A customer requests a quieter fitting time.","Arrange early access","Hire fitting support"],
 ["A delivery mixes seasonal ranges.","Resort the racks","Add sorting hours"],
 ["A returns queue blocks fitting rooms.","Redirect the queue","Open another till"],
 ["A display stand becomes unstable.","Remove the stand","Buy secure fixtures"],
 ["A promotion excludes popular sizes.","Notify the buyer","Transfer branch stock"],
 ["A school group requests outfit advice.","Prepare coordinated options","Book a stylist"],
 ["An online return lacks a local code.","Consult returns policy","Request support cover"],
 ["A holiday rush overwhelms gift wrapping.","Simplify wrapping options","Hire gift wrappers"]]
};
