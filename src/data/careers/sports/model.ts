import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const model:Profession={
 rules:{...professionRules.software,...jobRules.model},
 skills:["Posture","Runway rhythm","Editorial posing","Booking management"],
 paths:[{"name":"Editorial","ranks":["Fit model","Catalogue model","Editorial model","Cover model","Campaign lead"],"skill":2},{"name":"Bookings","ranks":["Agency newcomer","Booked model","Model mentor","Casting coordinator","Agency director"],"skill":3},{"name":"Runway","ranks":["Showroom model","Runway model","Show opener","Runway lead","Walk coach"],"skill":1}],
 "workplace":"Fashion showroom","boss":"Casting lead, precise","clients":"Clothing designers","rhythm":"Fittings before castings","culture":"Respect comfort and consent","peers":["Kind stylist","Quiet photographer","Efficient booker","Supportive dresser"],"perk":"Professional portfolio prints.","retirement":"Your runway archive inspires design students.","scene":"job",
 tasks:[
 ["Hold poses","Practise comfortable alignment","curiosity","Lines softened.","Balance improved.","Tension eased."],
 ["Walk marks","Match show pacing","smarts","Steps flowed.","Turns landed.","Spacing held."],
 ["Interpret briefs","Express garment character","happiness","Fabric moved.","Mood emerged.","Editors smiled."],
 ["Organise castings","Protect preparation time","charisma","Travel eased.","Slots aligned.","Bookings grew."],
 ["Review contact sheets","Study body language","energy","Hands relaxed.","Expression opened.","Angles improved."],
 ["Rehearse finales","Coordinate group walks","smarts","Lines aligned.","Timing clicked.","Applause grew."],
 ["Direct test shoots","Explore visual concepts","reputation","Looks varied.","Textures shone.","Covers landed."],
 ["Mentor newcomers","Discuss safe bookings","happiness","Confidence grew.","Boundaries held.","Trust rose."]],
 events:[
 ["A garment pinches during fitting.","Ask for adjustment","Arrange tailoring"],
 ["A casting lacks a clear brief.","Request written details","Book agency review"],
 ["A designer chooses you to open.","Rehearse the entrance","Hire runway coaching"],
 ["A shoot changes agreed wardrobe.","Reassert boundaries","Arrange agent attendance"],
 ["A runway surface feels slippery.","Delay the walk","Request flooring repairs"],
 ["A portfolio image is heavily altered.","Request faithful edits","Commission new portraits"],
 ["A call sheet leaves no rest breaks.","Renegotiate timing","Arrange schedule support"],
 ["A campaign expands image usage.","Confirm consent scope","Seek licensing counsel"],
 ["A show overlaps a fitting abroad.","Coordinate remote measurements","Rebook transport"],
 ["A junior model reports uncomfortable treatment.","Raise safeguarding concerns","Arrange professional support"],
 ["A label requests exclusive seasonal appearances.","Compare commitments","Hire negotiation help"],
 ["A casting agency invites you to lead.","Develop respectful standards","Fund agency training"]]
};
