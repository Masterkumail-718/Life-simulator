import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const shoplifter_ring_runner:Profession={
 rules:{...professionRules.software,...jobRules.shoplifter_ring_runner},
 skills:["Peer pressure","Retail awareness","Group loyalty","Exit planning"],
 paths:[{"name":"Ring","ranks":["Tagalong","Runner","Regular runner","Veteran runner","Ring insider","Ring figurehead"],"skill":2},{"name":"Exit","ranks":["Doubter","Dissenter","Former runner","Recovery buddy","Peer mentor","Exit advocate"],"skill":3},{"name":"Reputation","ranks":["Precinct stranger","Known visitor","Shop nuisance","Banned regular","Precinct outcast","Cautionary speaker"],"skill":1}],
 "workplace":"Shopping precinct","boss":"Ring leader, manipulative","clients":"Affected shop workers","rhythm":"Unpredictable group demands","culture":"Belonging comes at a cost","peers":["Boastful rival","Nervous runner","Former member","Concerned clerk"],"perk":"A former runner offers support.","retirement":"Your last reunion becomes a warning about peer pressure.","scene":"job",
 tasks:[
 ["Question dares","Assess group pressure","curiosity","You declined.","Laughter faded.","Resolve held."],
 ["Hear shop staff","Learn about shrinkage","smarts","Prices made sense.","Losses hurt.","Clerks spoke."],
 ["Test loyalty","Ask who accepts blame","happiness","Excuses flew.","Masks fell.","Truth surfaced."],
 ["Seek alternatives","Explore legitimate roles","charisma","Shifts opened.","Help arrived.","Options grew."],
 ["Reject a demand","Set a firm boundary","energy","Pressure eased.","A friend joined.","Calls stopped."],
 ["Attend a hearing","Hear store concerns","smarts","Costs emerged.","Limits clarified.","Rules stuck."],
 ["Break a pact","Refuse shared excuses","reputation","Silence broke.","Blame ended.","Friends reconsidered."],
 ["Counsel recruits","Describe retail penalties","happiness","A recruit left.","Families thanked you.","The group shrank."]],
 events:[
 ["A runner pressures you into another outing.","Refuse the outing","Book a support session"],
 ["A shop posts a formal exclusion notice.","Acknowledge the restriction","Request legal guidance"],
 ["A former member shares a job opening.","Apply honestly","Pay for training"],
 ["A rival boasts about unpaid merchandise.","Challenge the story","Replace missing goods"],
 ["A clerk describes reduced shifts after losses.","Listen to staff","Contribute restitution"],
 ["The ring demands loyalty after a detention.","Reject the demand","Seek professional advice"],
 ["A relative finds a pile of unpaid clothes.","Arrange returns","Cover shop losses"],
 ["A precinct complaint names several friends.","Respond truthfully","Hire representation"],
 ["A worker requests an apology through mediation.","Write a statement","Support the meeting"],
 ["A court order restricts group contact.","Follow the order","Arrange compliance advice"],
 ["A former runner needs help leaving.","Share exit resources","Fund safe travel"],
 ["A retail panel asks about recruitment pressure.","Give testimony","Sponsor prevention materials"]]
};
