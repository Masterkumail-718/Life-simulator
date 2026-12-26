import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const footballer:Profession={
 rules:{...professionRules.software,...jobRules.footballer},
 skills:["Ball control","Positioning","Finishing","Team captaincy"],
 paths:[{"name":"Attack","ranks":["Youth forward","Reserve striker","First striker","Leading scorer","Star forward"],"skill":2},{"name":"Captaincy","ranks":["Squad player","Regular starter","Vice captain","Club captain","Player coach"],"skill":3},{"name":"Midfield","ranks":["Academy midfielder","Reserve midfielder","Playmaker","Senior playmaker","Midfield general"],"skill":1}],
 "workplace":"Club pitch","boss":"Head coach, demanding","clients":"Home supporters","rhythm":"Training between league fixtures","culture":"Track back for teammates","peers":["Vocal keeper","Swift winger","Steady defender","Creative midfielder"],"perk":"Match tickets for family.","retirement":"Supporters unveil a banner at your testimonial.","scene":"job",
 tasks:[
 ["Dribble cones","Keep close touches","curiosity","Feet quickened.","Control tightened.","Turns flowed."],
 ["Study formation","Review passing lanes","smarts","Space opened.","Runs aligned.","Gaps closed."],
 ["Practise volleys","Time crosses","happiness","Nets shook.","Contact improved.","Corners found."],
 ["Lead huddles","Set match priorities","charisma","Focus returned.","Voices joined.","Nerves settled."],
 ["Trap passes","Cushion high balls","energy","Touches softened.","Possession held.","Teammates cheered."],
 ["Rehearse overlaps","Coordinate wing runs","smarts","Defenders turned.","Crosses arrived.","Space grew."],
 ["Take penalties","Practise under pressure","reputation","Shots settled.","Accuracy rose.","Confidence grew."],
 ["Captain derby","Calm heated moments","happiness","Cards fell.","Fans roared.","Unity held."]],
 events:[
 ["A muddy pitch cancels practice.","Review match footage","Rent indoor turf"],
 ["A teammate misreads your runs.","Discuss passing signals","Book paired coaching"],
 ["A youth side asks for autographs.","Meet the squad","Donate signed balls"],
 ["A minor knock raises fitness doubts.","Report to club staff","Arrange sports assessment"],
 ["A winger disputes set-piece duties.","Clarify team roles","Book technique coaching"],
 ["A fixture moves into recovery time.","Review playing minutes","Fund recovery support"],
 ["A scout requests recent performances.","Select match clips","Order a highlights reel"],
 ["A rival offers a midseason transfer.","Discuss with management","Seek agent advice"],
 ["A missed chance draws online criticism.","Speak with teammates","Hire media support"],
 ["A cup final clashes with family plans.","Agree travel dates","Arrange family transport"],
 ["A captaincy vote divides the squad.","Hold player discussions","Arrange team building"],
 ["A veteran contract includes coaching duties.","Review training schedules","Start coaching qualifications"]]
};
