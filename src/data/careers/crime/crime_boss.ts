import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const crime_boss:Profession={
 rules:{...professionRules.software,...jobRules.crime_boss},
 skills:["Power dynamics","Community harm","Reckoning","Succession pressure"],
 paths:[{"name":"Reckoning","ranks":["Crew associate","Lieutenant","Underboss","Crime boss","Disgraced chief","Public witness"],"skill":2},{"name":"Succession","ranks":["Heir apparent","Deputy","Faction head","Syndicate leader","Retiring boss","Former patriarch"],"skill":3},{"name":"Influence","ranks":["Local insider","District figure","Power broker","Notorious chief","Isolated leader","Fallen figurehead"],"skill":1}],
 "workplace":"Lavish but lonely office","boss":"Syndicate elder, suspicious","clients":"Communities facing organised crime","rhythm":"Constant demands and public scrutiny","culture":"Influence erodes personal trust","peers":["Ambitious rival","Resentful deputy","Estranged sibling","Disillusioned adviser"],"perk":"A chance to end a destructive legacy.","retirement":"Your empire dissolves and your family chooses another future.","scene":"job",
 tasks:[
 ["Question power","Consider personal isolation","curiosity","Silence hurt.","Doubt grew.","Family mattered."],
 ["Hear residents","Recognise neighbourhood loss","smarts","Voices carried.","Shame returned.","Denial broke."],
 ["Accept responsibility","Address public accusations","happiness","Excuses ended.","Claims surfaced.","Truth emerged."],
 ["Reject succession","Discourage a family heir","charisma","Relief showed.","Plans changed.","Pressure eased."],
 ["Examine loyalty","Reflect on bought friendships","energy","Masks slipped.","Distance grew.","Priorities shifted."],
 ["Support repair","Acknowledge community debts","smarts","Funds returned.","Families spoke.","Repairs began."],
 ["Attend tribunal","Face organised crime charges","reputation","Judgement came.","Victims spoke.","Status faded."],
 ["Dissolve leadership","Give up unlawful control","happiness","Power ended.","Fear eased.","Hope stirred."]],
 events:[
 ["An extravagant celebration attracts public anger.","Cancel the celebration","Support neighbourhood repairs"],
 ["A deputy demands loyalty from relatives.","Reject family pressure","Arrange independent support"],
 ["An estranged sibling offers a conversation.","Listen privately","Book family mediation"],
 ["A rival challenges your public image.","Decline the feud","Hire lawful representation"],
 ["A community petition names your organisation.","Acknowledge grievances","Contribute to restitution"],
 ["A child wants to inherit your influence.","Discourage criminal ambition","Fund lawful study"],
 ["An asset hearing examines disputed wealth.","Cooperate with proceedings","Hire qualified counsel"],
 ["An adviser refuses another unlawful demand.","Respect the refusal","Support their departure"],
 ["A family gathering exposes deep mistrust.","Accept personal boundaries","Fund family counselling"],
 ["A compensation tribunal hears business losses.","Attend testimony","Pay verified claims"],
 ["A leadership dispute threatens community peace.","Relinquish authority","Fund neutral dialogue"],
 ["A final judgement ends the organisation.","Accept lawful consequences","Support long-term recovery"]]
};
