import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const grocer:Profession={
 rules:{...professionRules.software,...jobRules.grocer},
 skills:["Produce grading","Local sourcing","Fresh stock control","Grocery operations"],
 paths:[{"name":"Produce","ranks":["Produce aide","Greengrocer","Fresh lead","Produce buyer","Fresh manager","Market owner"],"skill":2},{"name":"Shop","ranks":["Grocery clerk","Grocer","Duty grocer","Shop supervisor","Grocery manager","Independent proprietor"],"skill":3},{"name":"Supply","ranks":["Market runner","Supply assistant","Farm liaison","Local buyer","Sourcing lead","Supply director"],"skill":1}],
 "workplace":"Market grocery","boss":"Proprietor, thrifty","clients":"Neighbourhood households","rhythm":"Dawn deliveries and evening markdowns","culture":"Sell ripe produce honestly","peers":["Early porter","Chatty fruit seller","Tidy cashier","Careful buyer"],"perk":"Weekly fruit basket.","retirement":"The grocer keeps your handwritten seasonal calendar.","scene":"job",
 tasks:[
 ["Grade fruit","Check ripeness","curiosity","Peaches softened.","Bruises showed.","Melons sold."],
 ["Visit growers","Compare harvest dates","smarts","Beans arrived.","Prices eased.","Berries followed."],
 ["Rotate greens","Prioritise fresh lots","happiness","Leaves stayed crisp.","Waste shrank.","Shoppers returned."],
 ["Set markdowns","Review evening surplus","charisma","Baskets filled.","Stock cleared.","Margins held."],
 ["Inspect crates","Check transport damage","energy","Pears survived.","Split crates surfaced.","Losses fell."],
 ["Choose varieties","Sample local harvests","smarts","Apples won.","Plums delighted.","Tomatoes shone."],
 ["Plan cold space","Separate storage needs","reputation","Quality rose.","Shelves balanced.","Turnover improved."],
 ["Build subscriptions","Plan seasonal boxes","happiness","Families joined.","Orders grew.","Farmers smiled."]],
 events:[
 ["A banana shipment ripens early.","Feature ripe fruit","Arrange same-day distribution"],
 ["A shelf price differs from checkout.","Correct the listing","Print price cards"],
 ["A grower offers unusual heritage pears.","Host a tasting","Reserve a trial crate"],
 ["A chilled shipment arrives warm.","Hold for safety review","Order verified replacements"],
 ["A scale seal needs renewal.","Withdraw the scale","Hire certified scales"],
 ["A rainy market leaves excess greens.","Coordinate donations","Fund local deliveries"],
 ["A farm misses promised strawberry volumes.","Adjust fruit boxes","Source alternate berries"],
 ["A customer asks where carrots grew.","Trace the delivery","Install origin signage"],
 ["A reusable crate pool runs low.","Coordinate returns","Rent produce crates"],
 ["A street closure reduces grocery visits.","Offer collection slots","Hire a delivery rider"],
 ["A supplier requests guaranteed weekly purchases.","Compare seasonal demand","Commission supply projections"],
 ["A community kitchen proposes regular orders.","Plan produce allocations","Fund refrigerated delivery"]]
};
