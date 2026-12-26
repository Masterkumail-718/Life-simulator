import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const journalist:Profession={
 rules:{...professionRules.software,...jobRules.journalist},
 skills:["Source verification","Interview craft","Investigative reporting","News judgement"],
 paths:[{"name":"Reporting","ranks":["Cub reporter","Reporter","Beat reporter","Senior reporter","Investigator","Special correspondent","Investigations lead","Chief correspondent"],"skill":2},{"name":"Desk","ranks":["News assistant","Copy editor","Subeditor","Desk editor","News editor","Managing editor","Executive editor","Editor in chief"],"skill":3},{"name":"Broadcast","ranks":["Interview aide","Field producer","Radio reporter","Interviewer","Host","Senior presenter","Programme editor","Broadcast chief"],"skill":1}],
 "workplace":"City newsroom","boss":"Desk editor, relentless","clients":"Local readers","rhythm":"Morning pitches and deadline scrambles","culture":"Correct errors publicly","peers":["Dogged reporter","Sceptical checker","Quick subeditor","Quiet correspondent"],"perk":"Press gallery admission.","retirement":"The newsroom preserves your annotated clippings.","scene":"job",
 tasks:[
 ["Confirm names","Check public records","curiosity","Spelling matched.","A title changed.","A mix-up cleared."],
 ["Interview residents","Ask open questions","smarts","Voices differed.","A lead emerged.","A witness spoke."],
 ["Read minutes","Trace council decisions","happiness","A vote mattered.","Dates connected.","Costs surfaced."],
 ["Choose headlines","Represent findings fairly","charisma","Context held.","Readers understood.","Clicks rose."],
 ["Corroborate claims","Seek independent evidence","energy","Records agreed.","A claim faded.","Two accounts matched."],
 ["Record testimony","Confirm quotation consent","smarts","A voice carried.","Permission came.","A detail changed."],
 ["Build a series","Connect reported findings","reputation","Tips arrived.","Debate grew.","Officials responded."],
 ["Lead coverage","Assign distinct angles","happiness","Stories complemented.","Updates flowed.","The edition landed."]],
 events:[
 ["A source disputes a quotation.","Review recorded notes","Order transcription"],
 ["A rumour spreads before confirmation.","Hold publication","Dispatch another reporter"],
 ["A reader offers historic council papers.","Verify provenance","Digitise the collection"],
 ["An interviewee requests anonymity.","Review protection policy","Seek editorial counsel"],
 ["A published map mislabels a district.","Issue a correction","Commission revised graphics"],
 ["A press briefing excludes local outlets.","Request a transcript","Share pool costs"],
 ["A public record request stalls.","Follow the appeal process","Hire records assistance"],
 ["A sponsor objects to critical coverage.","Defend editorial independence","Arrange external review"],
 ["A whistleblower fears identification.","Reassess necessary details","Seek specialist advice"],
 ["An election result changes during printing.","Update digital coverage","Run a revised edition"],
 ["A major investigation draws a legal challenge.","Review reporting evidence","Retain media counsel"],
 ["A newsroom merger threatens local beats.","Redesign assignments","Fund district correspondents"]]
};
