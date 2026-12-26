import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const sales_rep:Profession={
 rules:{...professionRules.software,...jobRules.sales_rep},
 skills:["Prospecting","Demonstration","Account development","Territory management"],
 paths:[{"name":"Accounts","ranks":["Sales trainee","Sales representative","Account executive","Account manager","Key account lead","Client director"],"skill":2},{"name":"Territory","ranks":["Field assistant","Field rep","Area rep","Territory manager","Regional manager","Sales director"],"skill":3},{"name":"Solutions","ranks":["Demo assistant","Product rep","Solutions adviser","Solutions consultant","Demo lead","Solutions director"],"skill":1}],
 "workplace":"Wholesale showroom","boss":"Sales chief, competitive","clients":"Independent retailers","rhythm":"Calls before afternoon visits","culture":"Keep every delivery promise","peers":["Outgoing rep","Helpful demonstrator","Direct buyer","Reliable scheduler"],"perk":"Travel allowance for trade fairs.","retirement":"Longstanding customers send postcards.","scene":"job",
 tasks:[
 ["Qualify enquiries","Check buying needs","curiosity","A lead warmed.","Timing clarified.","A referral came."],
 ["Show samples","Compare product sizes","smarts","The buyer chose.","A sample fit.","Questions flowed."],
 ["Review orders","Discuss repeat demand","happiness","A reorder landed.","Returns eased.","Volume rose."],
 ["Route visits","Cluster nearby stores","charisma","Miles fell.","Visits doubled.","Time opened."],
 ["Follow referrals","Call interested owners","energy","A meeting formed.","A shop replied.","Trust carried."],
 ["Train retailers","Explain display options","smarts","Shelves improved.","Staff engaged.","Sales lifted."],
 ["Negotiate renewal","Balance volume and terms","reputation","The account stayed.","Terms improved.","Volume held."],
 ["Coach field reps","Observe client visits","happiness","Listening improved.","Promises narrowed.","Confidence grew."]],
 events:[
 ["A sample case goes missing before a pitch.","Use catalogue photos","Courier a spare"],
 ["A buyer requests unavailable colours.","Show alternatives","Commission samples"],
 ["A customer introduces another shop owner.","Arrange coffee","Host a showroom evening"],
 ["A quote expires before purchasing approval.","Reconfirm pricing","Extend the reservation"],
 ["A delivery delay threatens a store opening.","Agree split delivery","Book express freight"],
 ["A prospect demands an unsupported guarantee.","Clarify warranty limits","Arrange technical review"],
 ["Two reps claim the same account.","Check contact history","Arrange mediation"],
 ["A retailer struggles with minimum orders.","Review smaller ranges","Fund a trial pack"],
 ["A trade fair moves to another city.","Schedule virtual meetings","Book a booth"],
 ["A chain requests exclusive territory.","Assess existing commitments","Seek contract review"],
 ["A key buyer announces retirement.","Meet the successor","Organise a handover visit"],
 ["A region misses targets despite rising orders.","Review margins","Commission territory analysis"]]
};
