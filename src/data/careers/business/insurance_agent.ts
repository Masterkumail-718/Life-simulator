import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const insurance_agent:Profession={
 rules:{...professionRules.software,...jobRules.insurance_agent},
 skills:["Needs analysis","Policy explanation","Risk placement","Agency management"],
 paths:[{"name":"Commercial","ranks":["Account aide","Commercial agent","Business broker","Senior broker","Placement lead","Commercial partner"],"skill":2},{"name":"Agency","ranks":["Agency assistant","Licensed agent","Team leader","Branch principal","Agency partner","Agency owner"],"skill":3},{"name":"Personal","ranks":["Service agent","Personal adviser","Household broker","Client specialist","Advice manager","Personal lines head"],"skill":1}],
 "workplace":"Insurance brokerage","boss":"Principal broker, cautious","clients":"Households and small firms","rhythm":"Renewal calls and property visits","culture":"Disclose exclusions clearly","peers":["Patient underwriter","Helpful claims liaison","Precise administrator","Sociable broker"],"perk":"Professional insurance society membership.","retirement":"Families return to your successor for renewals.","scene":"job",
 tasks:[
 ["Review needs","Discuss changed circumstances","curiosity","A move mattered.","New equipment surfaced.","Priorities shifted."],
 ["Explain exclusions","Walk through policy limits","smarts","A gap became clear.","Questions resolved.","Expectations aligned."],
 ["Compare quotes","Match equivalent cover","happiness","Limits differed.","A clause stood out.","Options narrowed."],
 ["Schedule renewals","Review upcoming expiries","charisma","Reminders arrived.","Lapses fell.","Work spread evenly."],
 ["Verify declarations","Confirm property details","energy","A roof date changed.","Values matched.","Records improved."],
 ["Coach claim reporting","Explain notification steps","smarts","Documents arrived.","A deadline held.","The client relaxed."],
 ["Negotiate placement","Discuss unusual exposure","reputation","Terms improved.","An insurer replied.","Cover aligned."],
 ["Audit advice","Check disclosure records","happiness","Notes improved.","Reviews passed.","Gaps closed."]],
 events:[
 ["A homeowner adds a garden office.","Revisit declared use","Arrange a property survey"],
 ["A renewal notice reaches an old address.","Verify contact details","Arrange tracked delivery"],
 ["A new shop requests cover before opening.","Gather business details","Book an urgent assessment"],
 ["A quote excludes seasonal inventory.","Clarify stock peaks","Seek specialist placement"],
 ["A family confuses excess with premium.","Walk through an example","Provide illustrated guidance"],
 ["A renovation changes the declared building value.","Request updated figures","Order rebuilding estimates"],
 ["An insurer withdraws a product before renewal.","Compare replacements","Engage a wholesale broker"],
 ["A client disputes an exclusion after a loss.","Review advice records","Arrange complaints support"],
 ["A fleet adds unfamiliar vehicles.","Update the schedule","Commission fleet assessment"],
 ["A storm produces simultaneous claim enquiries.","Prioritise urgent contacts","Hire trained call staff"],
 ["A commission arrangement risks biased advice.","Review disclosure practice","Seek compliance counsel"],
 ["A local agency sale puts renewals at risk.","Plan client introductions","Fund transition services"]]
};
