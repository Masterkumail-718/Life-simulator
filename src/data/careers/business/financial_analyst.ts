import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const financial_analyst:Profession={
 rules:{...professionRules.software,...jobRules.financial_analyst},
 skills:["Cash flow analysis","Scenario modelling","Valuation","Capital planning"],
 paths:[{"name":"Research","ranks":["Research aide","Junior analyst","Equity analyst","Sector analyst","Senior analyst","Research lead","Research director"],"skill":2},{"name":"Corporate finance","ranks":["Finance trainee","Planning analyst","Treasury analyst","Planning manager","Finance partner","Treasurer","Finance director"],"skill":3},{"name":"Risk","ranks":["Risk assistant","Scenario analyst","Risk modeller","Risk specialist","Model lead","Risk manager","Risk chief"],"skill":1}],
 "workplace":"Investment research floor","boss":"Research chief, sceptical","clients":"Investment committees","rhythm":"Morning results and afternoon forecasts","culture":"Challenge the base case","peers":["Contrarian economist","Precise modeller","Reserved treasurer","Curious sector specialist"],"perk":"Research library membership.","retirement":"Your forecast archive teaches analysts humility.","scene":"job",
 tasks:[
 ["Trace cash","Compare profit with receipts","curiosity","Collections lagged.","Cash matched earnings.","Inventory absorbed funds."],
 ["Stress assumptions","Vary demand estimates","smarts","Margins narrowed.","A buffer held.","Losses appeared."],
 ["Compare peers","Normalise operating metrics","happiness","A premium vanished.","Scale mattered.","Peers converged."],
 ["Rank proposals","Review funding constraints","charisma","One bid led.","Capital stretched.","A project waited."],
 ["Review liquidity","Map upcoming commitments","energy","A gap emerged.","Reserves held.","Timing improved."],
 ["Model inflation","Adjust input assumptions","smarts","Costs outran prices.","The spread held.","Sensitivity rose."],
 ["Defend estimates","Explain valuation ranges","reputation","The panel engaged.","A caveat landed.","The range narrowed."],
 ["Chair allocation","Balance competing projects","happiness","Priorities shifted.","Funding aligned.","Reserves survived."]],
 events:[
 ["A results release revises last year's figures.","Restate comparisons","Buy revised data"],
 ["A spreadsheet mixes reporting currencies.","Standardise units","Request model review"],
 ["A supplier shares public demand forecasts.","Compare estimates","Order industry research"],
 ["A margin spike reflects a one-time sale.","Separate recurring income","Commission earnings analysis"],
 ["A forecast assumes impossible production volume.","Check capacity","Fund a plant visit"],
 ["A committee requests a recession case.","Model weaker sales","Purchase economic projections"],
 ["A peer company changes fiscal year.","Align quarters","Subscribe to harmonised figures"],
 ["A proposed expansion lacks maintenance estimates.","Review existing sites","Hire a cost estimator"],
 ["A presentation omits material uncertainty.","Restore the range","Commission independent validation"],
 ["A rate change alters debt projections.","Update financing scenarios","Seek treasury advice"],
 ["A division challenges its capital ceiling.","Compare project returns","Order a capital review"],
 ["A board vote hinges on conflicting valuations.","Explain sensitivities","Engage a valuation specialist"]]
};
