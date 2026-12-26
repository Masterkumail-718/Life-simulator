import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const presenter:Profession={
 rules:{...professionRules.software,...jobRules.presenter},
 skills:["Script delivery","Guest interviewing","Live presentation","Programme development"],
 paths:[{"name":"Broadcast","ranks":["Continuity voice","Guest host","Presenter","Lead presenter","Anchor","Network host"],"skill":2},{"name":"Production","ranks":["Segment aide","Segment host","Associate producer","Format lead","Show producer","Executive host"],"skill":3},{"name":"Interviews","ranks":["Guest researcher","Field interviewer","Profile host","Talk presenter","Interview lead","Talk show host"],"skill":1}],
 "workplace":"Television studio","boss":"Executive producer, direct","clients":"Broadcast viewers","rhythm":"Script meetings and live airtime","culture":"Verify before speaking","peers":["Calm floor manager","Witty writer","Exact researcher","Energetic guest booker"],"perk":"Studio audience passes.","retirement":"Viewers vote for your best interview.","scene":"job",
 tasks:[
 ["Read autocue","Practise clear pacing","curiosity","Names landed.","Breath settled.","Words flowed."],
 ["Prepare questions","Research guest interests","smarts","Stories surfaced.","Rapport grew.","Guests relaxed."],
 ["Introduce segments","Hit broadcast timings","happiness","Cuts aligned.","Links flowed.","Time held."],
 ["Pitch formats","Describe weekly features","charisma","Producers listened.","Ideas clicked.","Pilots advanced."],
 ["Check pronunciations","Confirm unfamiliar names","energy","Guests smiled.","Errors fell.","Delivery steadied."],
 ["Follow answers","Explore unexpected details","smarts","Emotion surfaced.","Viewers stayed.","Trust deepened."],
 ["Host live debates","Balance speaking time","reputation","Voices carried.","Tempers eased.","Topics cleared."],
 ["Develop specials","Plan extended coverage","happiness","Bookings rose.","Themes connected.","Ratings grew."]],
 events:[
 ["A cue card carries an incorrect title.","Confirm the introduction","Order revised cards"],
 ["A guest arrives nervous before airtime.","Discuss interview topics","Arrange guest support"],
 ["Viewers request a returning segment.","Plan a follow-up","Book original contributors"],
 ["An autocue freezes during rehearsal.","Prepare written prompts","Rent backup equipment"],
 ["A breaking update contradicts the script.","Verify before announcing","Request newsroom assistance"],
 ["An interview runs over its allotted slot.","Summarise remaining points","Reserve online extras"],
 ["A caller raises a sensitive issue.","Follow editorial guidelines","Arrange qualified commentary"],
 ["A live link loses sound.","Return to studio discussion","Book satellite support"],
 ["A guest disputes a recorded introduction.","Review source material","Arrange a pickup recording"],
 ["A panel lacks contrasting perspectives.","Invite audience questions","Book another expert"],
 ["A broadcaster wants a morning edition.","Review presenter schedules","Test a pilot episode"],
 ["A long-running show needs reinvention.","Host audience discussions","Commission format research"]]
};
