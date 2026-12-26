import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const gang_member:Profession={
 rules:{...professionRules.software,...jobRules.gang_member},
 skills:["Group pressure","Neighbourhood ties","Conflict avoidance","Faction politics"],
 paths:[{"name":"Truce","ranks":["Reluctant member","Dissenting voice","Peace advocate","Truce delegate","Community mediator"],"skill":2},{"name":"Faction","ranks":["Hangaround","Gang member","Crew regular","Lieutenant","Faction chief"],"skill":3},{"name":"Community","ranks":["Street kid","Local face","Neighbour contact","Block representative","Outreach mentor"],"skill":1}],
 "workplace":"Neglected clubhouse","boss":"Crew chief, controlling","clients":"Local families","rhythm":"Sudden demands interrupt home life","culture":"Loyalty is constantly questioned","peers":["Rival captain","Anxious recruit","Childhood friend","Patient mediator"],"perk":"A mentor offers a way back into sport.","retirement":"You turn the clubhouse into a meeting space.","scene":"job",
 tasks:[
 ["Refuse pressure","Reject a dangerous demand","curiosity","Friends paused.","Tempers eased.","You held firm."],
 ["Visit neighbours","Hear safety concerns","smarts","Families spoke.","Trust stirred.","Shame surfaced."],
 ["Call for calm","Avoid a confrontation","happiness","Voices lowered.","People left.","Peace held."],
 ["Debate loyalty","Question unfair expectations","charisma","Doubts spread.","Ranks shifted.","A friend agreed."],
 ["Set limits","Protect personal time","energy","Calls fell.","Rest returned.","Home improved."],
 ["Rejoin sport","Attend supervised practice","smarts","Energy rose.","Friends welcomed you.","Hope returned."],
 ["Support truces","Attend facilitated dialogue","reputation","Talks resumed.","Rivals listened.","Fear eased."],
 ["Step down","Give up influence","happiness","Status faded.","Pressure lifted.","Freedom grew."]],
 events:[
 ["A recruit fears group initiation.","Discourage participation","Fund safe transport"],
 ["A rival captain sends insults.","Ignore provocation","Arrange mediation"],
 ["A former coach invites you back.","Attend training","Replace sports gear"],
 ["A family avoids the clubhouse street.","Respect their concern","Support neighbourhood activities"],
 ["A leader questions your loyalty.","Set nonviolent boundaries","Seek exit counselling"],
 ["A friend wants peace between groups.","Support facilitated dialogue","Book neutral space"],
 ["A younger cousin admires gang life.","Describe the consequences","Sponsor youth activities"],
 ["A local shop closes after intimidation.","Acknowledge community harm","Support repairs"],
 ["A crew quarrel threatens a street festival.","Withdraw from conflict","Fund event support"],
 ["A court order limits association.","Follow contact restrictions","Arrange legal assistance"],
 ["A truce committee requests your presence.","Hear affected families","Sponsor dialogue services"],
 ["The clubhouse lease ends amid community objections.","Accept closure","Fund community restoration"]]
};
