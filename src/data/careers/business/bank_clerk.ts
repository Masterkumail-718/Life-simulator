import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const bank_clerk:Profession={
 rules:{...professionRules.software,...jobRules.bank_clerk},
 skills:["Till balancing","Customer service","Payment processing","Branch operations"],
 paths:[{"name":"Payments","ranks":["Counter clerk","Payments clerk","Clearing officer","Settlement supervisor","Payments manager","Clearing head"],"skill":2},{"name":"Branch","ranks":["Teller","Senior teller","Head cashier","Assistant manager","Branch manager","District manager"],"skill":3},{"name":"Service","ranks":["Lobby host","Service clerk","Personal banker","Service coach","Customer manager","Service director"],"skill":1}],
 "workplace":"Neighbourhood bank","boss":"Branch manager, formal","clients":"Local depositors","rhythm":"Opening counts and lunchtime queues","culture":"Discretion at the counter","peers":["Methodical teller","Warm greeter","Vigilant cashier","Efficient adviser"],"perk":"Staff banking fee waiver.","retirement":"Regular savers sign your farewell book.","scene":"job",
 tasks:[
 ["Count the drawer","Compare till totals","curiosity","Coins matched.","A slip surfaced.","The drawer balanced."],
 ["Guide a saver","Explain statement headings","smarts","Fees made sense.","A date was clarified.","The saver smiled."],
 ["Review transfers","Check approval status","happiness","A hold cleared.","A return matched.","Settlement arrived."],
 ["Plan counter cover","Forecast payday queues","charisma","Lines shortened.","Breaks held.","Doors closed promptly."],
 ["Trace a deposit","Review signed slips","energy","The entry surfaced.","A receipt matched.","A discrepancy closed."],
 ["Coach greetings","Practise discreet service","smarts","Voices softened.","Visitors relaxed.","Privacy improved."],
 ["Review returns","Group payment exceptions","reputation","A delay cleared.","Errors declined.","A pattern surfaced."],
 ["Lead opening checks","Coordinate branch readiness","happiness","Counters opened together.","Supplies arrived.","Queues flowed."]],
 events:[
 ["A customer leaves a passbook behind.","Log lost property","Arrange secure return"],
 ["A coin counter jams before opening.","Count manually","Call maintenance"],
 ["A regular requests help reading statements.","Explain the layout","Order large print statements"],
 ["A transfer remains pending past payday.","Trace settlement status","Request expedited review"],
 ["A queue spills into the accessible entrance.","Move waiting chairs","Hire a lobby host"],
 ["A customer disputes a service charge.","Review the tariff","Arrange specialist review"],
 ["A receipt printer fails during pension day.","Use approved alternatives","Rent a terminal"],
 ["A new clerk needs help closing the drawer.","Observe closing duties","Add training hours"],
 ["Market day brings extra cash deposits.","Adjust counter shifts","Book extra collection"],
 ["A power cut interrupts branch service.","Direct visitors elsewhere","Hire temporary facilities"],
 ["A branch closure displaces elderly customers.","Organise introductions","Fund a mobile counter"],
 ["District leaders propose shorter opening hours.","Analyse foot traffic","Trial Saturday cover"]]
};
