import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const hacker_for_hire:Profession={
 rules:{...professionRules.software,...jobRules.hacker_for_hire},
 skills:["Digital ethics","Privacy awareness","Incident accountability","Client boundaries"],
 paths:[{"name":"Accountability","ranks":["Outsider","Dubious contractor","Hacker for hire","Known suspect","Incident witness","Accountability speaker","Digital mentor","Ethics advocate"],"skill":2},{"name":"Contracts","ranks":["Broker contact","Freelance recruit","Contract regular","Favoured contractor","Senior associate","Disputed partner","Broker figurehead","Former broker"],"skill":3},{"name":"Privacy","ranks":["Novice","Privacy offender","Named respondent","Hearing participant","Restitution volunteer","Awareness aide","Privacy educator","Rights campaigner"],"skill":1}],
 "workplace":"Isolated computer desk","boss":"Unethical broker, demanding","clients":"People affected by privacy breaches","rhythm":"Late calls and mounting scrutiny","culture":"Anonymous promises collapse quickly","peers":["Rival contractor","Worried friend","Privacy advocate","Former client"],"perk":"An invitation to legitimate computing classes.","retirement":"You volunteer at a digital rights centre.","scene":"job",
 tasks:[
 ["Question consent","Review ethical limits","curiosity","Doubts surfaced.","A request stopped.","Judgement improved."],
 ["Hear privacy concerns","Listen to affected people","smarts","Stories resonated.","Regret grew.","Trust mattered."],
 ["Report harm","Contact authorised support","happiness","Help arrived.","Claims clarified.","Recovery began."],
 ["Decline intrusion","Reject unlawful requests","charisma","Pressure fell.","The client left.","Boundaries held."],
 ["Study ethics","Discuss digital responsibility","energy","Perspective grew.","Consent clicked.","Choices shifted."],
 ["Support affected users","Respect privacy wishes","smarts","Worry eased.","Help connected.","Voices returned."],
 ["Attend inquiry","Answer authorised questions","reputation","Facts emerged.","Rumours faded.","Review advanced."],
 ["Reject the broker","Choose lawful employment","happiness","Calls ended.","A course opened.","Hope returned."]],
 events:[
 ["A client requests unauthorised access.","Refuse the contract","Seek ethics advice"],
 ["A friend worries about privacy harm.","Hear their concerns","Attend privacy training"],
 ["A college offers lawful computing study.","Attend orientation","Pay tuition"],
 ["A rival boasts about violating privacy.","Reject the boast","Support digital rights groups"],
 ["A user reports distress after exposure.","Respect their boundaries","Fund victim assistance"],
 ["A broker demands unlawful work overnight.","End the discussion","Arrange legal guidance"],
 ["A privacy complaint reaches your employer.","Respond through proper channels","Hire representation"],
 ["A former customer wants harmful involvement.","Decline further work","Seek employment support"],
 ["A breach inquiry requests cooperation.","Cooperate with authorised reviewers","Arrange independent counsel"],
 ["A compensation order covers affected users.","Review repayment commitments","Pay restitution"],
 ["A training centre asks about unethical pressure.","Describe personal consequences","Sponsor ethics materials"],
 ["An industry body offers supervised re-entry.","Accept conduct standards","Fund lawful qualifications"]]
};
