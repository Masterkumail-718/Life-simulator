import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const dj:Profession={
 rules:{...professionRules.software,...jobRules.dj},
 skills:["Beat matching","Crowd reading","Set arrangement","Event production"],
 paths:[{"name":"Performance","ranks":["Warmup DJ","Opening DJ","Resident DJ","Club headliner","Tour DJ","Festival DJ","Main stage DJ","Headline artist"],"skill":2},{"name":"Events","ranks":["Booth aide","Night assistant","Night host","Event DJ","Night curator","Club promoter","Festival producer","Event director"],"skill":3},{"name":"Curation","ranks":["Library aide","Selector","Radio mixer","Guest mixer","Music curator","Radio DJ","Radio host","Programme director"],"skill":1}],
 "workplace":"Club booth","boss":"Promoter, energetic","clients":"Dance floor crowds","rhythm":"Soundchecks before night sets","culture":"Respect volume limits","peers":["Sharp engineer","Charismatic host","Quiet selector","Alert floor manager"],"perk":"Guest list privileges.","retirement":"Your headphones hang over the old booth.","scene":"job",
 tasks:[
 ["Align tempos","Compare licensed tracks","curiosity","Beats locked.","Transitions flowed.","Timing improved."],
 ["Watch dancers","Gauge room energy","smarts","The floor filled.","Smiles spread.","Pacing eased."],
 ["Plan transitions","Group compatible moods","happiness","Energy built.","Changes softened.","Crowds stayed."],
 ["Coordinate lighting","Agree visual cues","charisma","Lights landed.","Mood deepened.","Signals matched."],
 ["Monitor booth volume","Review booth readings","energy","Peaks settled.","Sound cleared.","Ears rested."],
 ["Adapt requests","Balance audience tastes","smarts","Guests danced.","Styles blended.","Cheers rose."],
 ["Build a finale","Shape closing energy","reputation","Hands rose.","Applause swelled.","Fans returned."],
 ["Produce club nights","Coordinate performer slots","happiness","Doors opened.","Sets aligned.","Tickets moved."]],
 events:[
 ["A headphone channel fails before doors.","Check venue spares","Rent headphones"],
 ["A request lacks performance clearance.","Select cleared alternatives","Arrange licensing support"],
 ["A dance group offers a guest appearance.","Plan shared cues","Book rehearsal time"],
 ["A volume warning interrupts soundcheck.","Lower approved levels","Hire acoustic monitoring"],
 ["A late opener shortens your slot.","Reshape the set","Extend venue hire"],
 ["An outdoor booth faces rain.","Pause exposed equipment use","Rent covered staging"],
 ["A lighting effect worries guests.","Disable the effect","Hire accessible lighting"],
 ["A booking overlaps another city.","Negotiate set times","Arrange substitute talent"],
 ["A radio invitation requires a shorter mix.","Prepare a short programme","Book radio production"],
 ["A festival changes its stage layout.","Review technical requirements","Hire booth assistance"],
 ["A residency demands more weekend nights.","Limit consecutive bookings","Fund rotation partners"],
 ["A promoter proposes your own dance festival.","Curate a lineup","Commission venue planning"]]
};
