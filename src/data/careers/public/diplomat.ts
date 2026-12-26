import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const diplomat:Profession={
 rules:{...professionRules.software,...jobRules.diplomat},
 skills:["Protocol","Consular service","Treaty negotiation","Mission leadership"],
 paths:[{"name":"Diplomacy","ranks":["Attaché","Third secretary","Second secretary","First secretary","Counsellor","Minister counsellor","Ambassador"],"skill":2},{"name":"Mission","ranks":["Desk officer","Political officer","Section deputy","Section head","Deputy chief","Mission chief","Foreign secretary"],"skill":3},{"name":"Consular","ranks":["Consular aide","Vice consul","Consul","Senior consul","Consul general","Regional consul","Consular director"],"skill":1}],
 "workplace":"Embassy chancery","boss":"Ambassador, tactful","clients":"Citizens abroad and host officials","rhythm":"Dispatches before formal receptions","culture":"Choose every word carefully","peers":["Multilingual interpreter","Polished attaché","Calm consul","Observant analyst"],"perk":"Language immersion postings.","retirement":"The foreign service invites your memoirs.","scene":"job",
 tasks:[
 ["Arrange seating","Check precedence","curiosity","Guests relaxed.","Titles matched.","Talks began."],
 ["Assist travellers","Explain consular options","smarts","Documents arrived.","Plans resumed.","Families reconnected."],
 ["Draft clauses","Compare treaty wording","happiness","Meaning aligned.","Reservations eased.","Consensus grew."],
 ["Brief delegates","Share local context","charisma","Visitors adapted.","Missteps faded.","Meetings flowed."],
 ["Review invitations","Verify honorifics","energy","Names matched.","Replies came.","Protocol held."],
 ["Host citizens","Hear overseas concerns","smarts","Questions cleared.","Trust rose.","Services improved."],
 ["Broker agreement","Find shared interests","reputation","A clause survived.","Talks resumed.","Hands shook."],
 ["Direct a summit","Coordinate delegations","happiness","Sessions aligned.","Leaders met.","Statements issued."]],
 events:[
 ["A visitor loses travel documents abroad.","Explain official assistance","Arrange translation support"],
 ["A reception invitation uses an outdated title.","Contact protocol staff","Reprint invitations"],
 ["A cultural centre offers exhibition space.","Coordinate artists","Fund exhibit transport"],
 ["A mistranslated phrase alarms delegates.","Clarify the wording","Hire another interpreter"],
 ["A storm strands citizens overseas.","Coordinate consular calls","Open emergency lines"],
 ["Two delegations request identical speaking slots.","Negotiate speaking order","Book parallel rooms"],
 ["A visiting delegation needs dietary accommodations.","Review menus","Hire specialist catering"],
 ["A draft communique omits a shared commitment.","Restore agreed language","Fund legal translation"],
 ["A student exchange faces visa delays.","Liaise with officials","Arrange remote orientation"],
 ["A summit venue cannot host all observers.","Rotate attendance","Hire overflow facilities"],
 ["Treaty partners disagree on implementation dates.","Propose phased milestones","Commission feasibility advice"],
 ["A diplomatic anniversary coincides with tense negotiations.","Host quiet consultations","Arrange neutral facilitation"]]
};
