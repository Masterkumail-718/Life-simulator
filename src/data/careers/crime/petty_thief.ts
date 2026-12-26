import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const petty_thief:Profession={
 rules:{...professionRules.software,...jobRules.petty_thief},
 skills:["Impulse awareness","Street reputation","Conscience","Restitution"],
 paths:[{"name":"Notoriety","ranks":["Drifter","Petty thief","Market regular","Local nuisance","Town warning"],"skill":2},{"name":"Restitution","ranks":["Regretful newcomer","Apology writer","Debt payer","Market helper","Restored neighbour"],"skill":3},{"name":"Street life","ranks":["Outsider","Tagalong","Street regular","Familiar face","Local legend"],"skill":1}],
 "workplace":"Market square","boss":"Older thief, unreliable","clients":"Market traders","rhythm":"Restless afternoons","culture":"Rumours travel fast","peers":["Jealous rival","Worried friend","Angry vendor","Hopeful mentor"],"perk":"A community repair invitation.","retirement":"You return to the market with nothing to hide.","scene":"job",
 tasks:[
 ["Resist temptation","Consider a trinket","curiosity","You walked on.","Pride returned.","The urge passed."],
 ["Hear gossip","Learn what vendors think","smarts","A rumour faded.","Eyes softened.","Warnings spread."],
 ["Face remorse","Remember the owner","happiness","Sleep returned.","Resolve grew.","Shame eased."],
 ["Return a keepsake","Arrange safe restitution","charisma","A ring returned.","Tears eased.","Peace grew."],
 ["Count losses","Review personal costs","energy","Lunch cost more.","Fines mounted.","Perspective grew."],
 ["Challenge bragging","Reject a rival tale","smarts","Boasting stopped.","Friends listened.","Pressure fell."],
 ["Visit mediation","Hear a vendor speak","reputation","Harm became real.","A bridge formed.","Anger cooled."],
 ["Repay damage","Honour a market pledge","happiness","Debt shrank.","Trust stirred.","Doors reopened."]],
 events:[
 ["A vendor recognises a missing scarf.","Offer its return","Cover its value"],
 ["A rival mocks your empty pockets.","Leave the square","Take a ride home"],
 ["A stallholder offers honest weekend work.","Discuss the offer","Buy work shoes"],
 ["A market ban threatens your friendships.","Respect the boundary","Seek mediation"],
 ["A child's missing charm stirs remorse.","Arrange its return","Fund a replacement"],
 ["A fine arrives before rent day.","Request payment guidance","Pay the instalment"],
 ["A friend refuses to excuse the theft.","Hear them out","Arrange counselling"],
 ["A rival blames you for another loss.","Give a truthful account","Seek legal advice"],
 ["A trader invites a restorative meeting.","Prepare an apology","Fund a facilitator"],
 ["A newspaper recalls the market trouble.","Decline attention","Get representation"],
 ["A court requests a repayment update.","Gather payment records","Settle the balance"],
 ["A merchant offers a fresh start.","Discuss honest duties","Fund vocational study"]]
};
