import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const coach:Profession={
 rules:{...professionRules.software,...jobRules.coach},
 skills:["Player observation","Youth mentoring","Tactics","Squad management"],
 paths:[{"name":"Tactics","ranks":["Video aide","Match analyst","Tactics coach","Assistant coach","Head coach","Senior coach","National coach"],"skill":2},{"name":"Management","ranks":["Team helper","Team coordinator","Squad supervisor","Team manager","Club manager","Sporting lead","Sport director"],"skill":3},{"name":"Development","ranks":["Junior helper","Youth coach","Academy coach","Talent coach","Academy lead","Development head","Academy director"],"skill":1}],
 "workplace":"Training ground","boss":"Sport director, ambitious","clients":"Club squads","rhythm":"Video reviews before practice","culture":"Development over blame","peers":["Loyal assistant","Data-minded scout","Calm trainer","Motivated captain"],"perk":"Coaching conference pass.","retirement":"Your assistants form a coaching network.","scene":"job",
 tasks:[
 ["Watch drills","Identify strengths","curiosity","Talent surfaced.","Effort showed.","Roles clarified."],
 ["Encourage juniors","Set small goals","smarts","Smiles returned.","Skills grew.","Attendance rose."],
 ["Design practice","Test movement patterns","happiness","Spacing widened.","Play flowed.","Passes linked."],
 ["Choose lineups","Balance playing time","charisma","Morale improved.","Rotation worked.","Energy returned."],
 ["Review footage","Track team movement","energy","Weaknesses emerged.","Shape improved.","Trends showed."],
 ["Guide reserves","Offer development plans","smarts","Motivation grew.","Habits changed.","Players advanced."],
 ["Adjust tactics","Respond to opponents","reputation","Pressure eased.","Chances grew.","Control returned."],
 ["Direct staff","Delegate training blocks","happiness","Sessions aligned.","Workloads fell.","Quality rose."]],
 events:[
 ["Practice equipment goes missing.","Adapt group exercises","Replace training kits"],
 ["A junior loses confidence after defeat.","Set achievable goals","Arrange mentoring"],
 ["A parent offers transport support.","Check club policy","Fund approved transport"],
 ["A star player questions selection.","Explain performance criteria","Arrange coaching review"],
 ["A squad survey reports excessive workloads.","Reduce session demands","Hire conditioning advice"],
 ["A rival changes formation unexpectedly.","Review team shape","Commission match analysis"],
 ["A youth tournament overlaps exams.","Protect study schedules","Reschedule transport"],
 ["A talented reserve requests transfer.","Discuss opportunities","Fund development placement"],
 ["A club sponsor demands selection influence.","Defend independent decisions","Seek governance support"],
 ["An assistant receives a head coach offer.","Plan succession","Recruit replacement staff"],
 ["A losing streak threatens squad cohesion.","Reset team goals","Hire sports psychology support"],
 ["A federation invites a national programme proposal.","Design player pathways","Commission talent research"]]
};
