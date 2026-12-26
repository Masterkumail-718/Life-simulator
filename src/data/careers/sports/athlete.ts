import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const athlete:Profession={
 rules:{...professionRules.software,...jobRules.athlete},
 skills:["Running form","Relay exchanges","Race pacing","Competition planning"],
 paths:[{"name":"Individual","ranks":["Club runner","County runner","Regional finalist","National runner","International runner","Championship medallist"],"skill":2},{"name":"Leadership","ranks":["Meet entrant","Squad athlete","Team delegate","Squad leader","Track captain","Athlete representative"],"skill":3},{"name":"Relay","ranks":["Relay reserve","Relay starter","Relay regular","Anchor runner","Relay captain","Relay coach"],"skill":1}],
 "workplace":"Track stadium","boss":"Sprint coach, exacting","clients":"Meet organisers","rhythm":"Morning track work and recovery","culture":"Respect personal limits","peers":["Explosive starter","Quiet pacer","Precise timekeeper","Encouraging physio"],"perk":"Sponsored running kit.","retirement":"The club hosts an annual race in your honour.","scene":"job",
 tasks:[
 ["Review stride","Compare running footage","curiosity","Posture eased.","Steps flowed.","Rhythm improved."],
 ["Pass batons","Coordinate exchanges","smarts","Hands matched.","Transfers smoothed.","Seconds fell."],
 ["Plan splits","Compare lap targets","happiness","Pace held.","Finish strengthened.","Timing clicked."],
 ["Choose meets","Protect recovery windows","charisma","Travel eased.","Focus grew.","Rest held."],
 ["Practise starts","Review reaction times","energy","Hesitation faded.","Starts sharpened.","Confidence rose."],
 ["Rotate legs","Compare relay orders","smarts","The anchor surged.","Teams balanced.","Exchanges clicked."],
 ["Race heats","Manage qualifying effort","reputation","You advanced.","Energy remained.","Crowds cheered."],
 ["Lead season planning","Coordinate squad calendars","happiness","Peaks aligned.","Conflicts eased.","Entries cleared."]],
 events:[
 ["A track closure interrupts practice.","Adjust training plans","Hire track time"],
 ["A timing gate gives inconsistent readings.","Compare official results","Rent timing equipment"],
 ["A personal best earns a meet invitation.","Review entry standards","Reserve travel"],
 ["A sore ankle threatens qualification.","Consult team clinicians","Book sports care"],
 ["A relay reserve misses rehearsal.","Rotate available athletes","Arrange extra track access"],
 ["A race schedule compresses recovery.","Choose priority events","Arrange recovery facilities"],
 ["A sponsor requests a publicity run.","Protect training dates","Hire event support"],
 ["A false start ruling draws questions.","Review official procedure","Request footage assessment"],
 ["A qualifying meet moves abroad.","Consider local alternatives","Fund overseas entry"],
 ["A heat advisory changes race timings.","Follow organiser guidance","Arrange cool accommodation"],
 ["A relay selection dispute divides runners.","Review trial results","Arrange supervised trials"],
 ["A championship bid requires a season abroad.","Plan training blocks","Book a training camp"]]
};
