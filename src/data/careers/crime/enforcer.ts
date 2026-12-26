import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const enforcer:Profession={
 rules:{...professionRules.software,...jobRules.enforcer},
 skills:["Restraint","Intimidation consequences","De-escalation","Authority disputes"],
 paths:[{"name":"Restraint","ranks":["Lookout","Enforcer","Known intimidator","Reluctant veteran","Peace mentor"],"skill":2},{"name":"Rank","ranks":["Crew aide","Boss favourite","Senior enforcer","Crew lieutenant","Isolated chief"],"skill":3},{"name":"Consequences","ranks":["Unwelcome face","Named aggressor","Restricted offender","Reform participant","Accountability mentor"],"skill":1}],
 "workplace":"Tense back office","boss":"Crew boss, domineering","clients":"Frightened business owners","rhythm":"Unwanted calls at odd hours","culture":"Fear creates isolation","peers":["Rival strongman","Uneasy driver","Dissenting associate","Former boxer"],"perk":"A noncompetitive sports club welcomes you.","retirement":"You teach younger players restraint.","scene":"job",
 tasks:[
 ["Walk away","Reject an angry order","curiosity","Tempers fell.","Silence returned.","No one followed."],
 ["Hear merchants","Recognise intimidation costs","smarts","Fear showed.","Shame surfaced.","Trust mattered."],
 ["Request mediation","Choose neutral dialogue","happiness","Conflict eased.","Voices lowered.","Agreement grew."],
 ["Refuse coercion","Question abusive authority","charisma","Orders stopped.","A friend agreed.","Power shifted."],
 ["Practise composure","Notice personal triggers","energy","Breathing settled.","Anger passed.","Focus returned."],
 ["Read impact letters","Reflect on fear","smarts","Regret deepened.","Perspective grew.","Pride faded."],
 ["Encourage withdrawal","Support peaceful exits","reputation","A recruit left.","Pressure lifted.","Families relaxed."],
 ["Relinquish status","Decline crew demands","happiness","Titles vanished.","Friends returned.","Threats eased."]],
 events:[
 ["A shopkeeper closes early out of fear.","Respect their space","Contribute lost wages"],
 ["A boss demands intimidation.","Refuse the demand","Seek professional support"],
 ["A boxing mentor offers supervised training.","Discuss self-control","Pay club dues"],
 ["A rival challenges your reputation.","Avoid the confrontation","Arrange neutral support"],
 ["A frightened neighbour requests distance.","Respect the request","Arrange alternate travel"],
 ["A younger associate imitates aggressive behaviour.","Discourage intimidation","Fund mentoring"],
 ["A complaint alleges abusive conduct.","Accept formal review","Seek representation"],
 ["A former colleague wants to leave peacefully.","Share support contacts","Fund transition help"],
 ["A restraint order limits your movements.","Follow the restrictions","Book legal advice"],
 ["An apology request comes through a facilitator.","Prepare a sincere response","Support facilitated dialogue"],
 ["A boss offers status for renewed pressure.","Decline advancement","Arrange career counselling"],
 ["A community panel discusses fear after intimidation.","Listen to testimony","Sponsor recovery services"]]
};
