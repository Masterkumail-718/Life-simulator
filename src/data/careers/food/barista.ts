import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const barista:Profession={
 rules:{...professionRules.software,...jobRules.barista},
 skills:["Espresso tasting","Milk texturing","Roast selection","Cafe service"],
 paths:[{"name":"Coffee","ranks":["Bar aide","Barista","Brew specialist","Roaster","Head roaster","Coffee buyer"],"skill":2},{"name":"Cafe","ranks":["Counter aide","Service barista","Shift captain","Cafe supervisor","Cafe manager","Cafe owner"],"skill":3},{"name":"Training","ranks":["Milk assistant","Latte artist","Senior barista","Bar trainer","Training lead","Coffee educator"],"skill":1}],
 "workplace":"Corner coffee bar","boss":"Roaster, curious","clients":"Morning commuters","rhythm":"Opening brews and afternoon clean-down","culture":"Taste before service","peers":["Chatty cashier","Precise roaster","Swift baker","Artful trainer"],"perk":"A bag of beans each month.","retirement":"Regulars toast you with a final house blend.","scene":"job",
 tasks:[
 ["Taste espresso","Compare morning shots","curiosity","Sweetness emerged.","Bitterness faded.","Balance returned."],
 ["Practise pours","Shape foam patterns","smarts","Hearts formed.","Rosettes opened.","Foam held."],
 ["Sample roasts","Compare aromas","happiness","Berry notes shone.","Chocolate lingered.","Citrus popped."],
 ["Organise pickup","Separate drink queues","charisma","Names matched.","Spills fell.","Lines moved."],
 ["Adjust brew cards","Record tasting notes","energy","Flavour steadied.","Waste eased.","Orders matched."],
 ["Teach steaming","Demonstrate texture goals","smarts","Bubbles shrank.","Silk returned.","Pours improved."],
 ["Blend beans","Balance roast profiles","reputation","Body grew.","Acidity softened.","Fans returned."],
 ["Plan morning rush","Rotate bar stations","happiness","Tickets cleared.","Breaks held.","Sales rose."]],
 events:[
 ["A grinder sounds unusual before opening.","Pause grinding","Call equipment service"],
 ["A takeaway lid does not fit.","Withdraw mismatched cups","Buy matching lids"],
 ["A regular sketches a new cup design.","Display the sketch","Print a trial sleeve"],
 ["A dairy allergy question halts an order.","Explain cross-contact limits","Source sealed alternatives"],
 ["A roast tastes different this morning.","Compare batch notes","Order sample beans"],
 ["A commuter collects the wrong coffee.","Clarify pickup names","Remake both drinks"],
 ["A machine service clashes with opening.","Offer alternate brews","Rent a backup machine"],
 ["A latte competition invites apprentices.","Coach practice pours","Fund entry fees"],
 ["A supplier runs out of decaf.","Update drink choices","Order another roast"],
 ["A tasting evening oversells seats.","Run smaller groups","Hire a tasting room"],
 ["A new cafe requests bar training.","Prepare brew guides","Fund trainer cover"],
 ["A cooperative offers a seasonal lot.","Review harvest samples","Reserve the shipment"]]
};
