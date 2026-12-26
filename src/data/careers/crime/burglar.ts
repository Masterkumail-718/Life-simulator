import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const burglar:Profession={
 rules:{...professionRules.software,...jobRules.burglar},
 skills:["Property remorse","Restoration","Victim awareness","Accomplice disputes"],
 paths:[{"name":"Accountability","ranks":["Trespasser","Housebreaker","Burglar","Identified offender","Restorative participant","Former offender"],"skill":2},{"name":"Partnership","ranks":["Outsider","Accomplice","Regular partner","Senior associate","Disputed leader","Isolated principal"],"skill":3},{"name":"Restoration","ranks":["Reluctant helper","Return volunteer","Repair apprentice","Restitution assistant","Repair mentor","Restoration advocate"],"skill":1}],
 "workplace":"Empty rented room","boss":"Older accomplice, resentful","clients":"Affected households","rhythm":"Sleepless nights after break-ins","culture":"Possessions carry memories","peers":["Proud rival","Former partner","Restitution worker","Concerned sibling"],"perk":"A repair workshop offers honest work.","retirement":"You spend retirement restoring damaged furniture.","scene":"job",
 tasks:[
 ["Consider belongings","Reflect on sentimental value","curiosity","A photo mattered.","Regret grew.","Greed faded."],
 ["Arrange returns","Use authorised channels","smarts","Keys returned.","Owners sighed.","A memory survived."],
 ["Hear victim statements","Respect household privacy","happiness","Loss felt real.","Fear registered.","Silence held."],
 ["Reject blame games","Accept personal choices","charisma","Excuses ended.","Tempers cooled.","Truth emerged."],
 ["Face sleeplessness","Discuss guilt honestly","energy","Rest returned.","Words came.","Anxiety eased."],
 ["Repair losses","Support approved repairs","smarts","Windows closed.","Locks restored.","Bills fell."],
 ["Attend victim panels","Hear long-term effects","reputation","Perspective changed.","Pride faded.","Resolve grew."],
 ["End complicity","Refuse further break-ins","happiness","A partnership ended.","Pressure lifted.","Home called."]],
 events:[
 ["A missing photo album makes the local news.","Arrange authorised return","Pay restoration costs"],
 ["An accomplice jokes about frightened owners.","Challenge the remark","Support victim services"],
 ["A furniture restorer offers an apprenticeship.","Discuss honest work","Pay workshop fees"],
 ["A household reports lasting anxiety.","Respect no-contact wishes","Contribute support funds"],
 ["A damaged door appears on a repair bill.","Acknowledge the cost","Cover repairs"],
 ["A rival claims you owe a share.","Decline the dispute","Seek qualified mediation"],
 ["An heirloom is identified by its owner.","Notify authorities","Fund secure return"],
 ["A court requests a property inventory.","Cooperate honestly","Obtain legal guidance"],
 ["A family rejects your apology.","Respect their choice","Contribute through restitution"],
 ["A repair programme offers supervised work.","Attend the briefing","Buy protective clothing"],
 ["An old partner wants another break-in.","Refuse involvement","Arrange support leaving"],
 ["A homeowner panel discusses rebuilding trust.","Listen without interruption","Sponsor repair grants"]]
};
