import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const musician:Profession={
 rules:{...professionRules.software,...jobRules.musician},
 skills:["Ear training","Ensemble direction","Stagecraft","Session arranging"],
 paths:[{"name":"Performance","ranks":["Opening player","Club musician","Supporting artist","Featured player","Soloist","Tour headliner","Resident artist","Festival headliner"],"skill":2},{"name":"Recording","ranks":["Studio runner","Session substitute","Session player","Studio musician","Arranger","Session leader","Record producer","Studio principal"],"skill":3},{"name":"Ensemble","ranks":["Section player","Section deputy","Section leader","Band captain","Ensemble coach","Bandleader","Musical director","Ensemble director"],"skill":1}],
 "workplace":"Rehearsal loft","boss":"Bandleader, exacting","clients":"Concert organisers","rhythm":"Late rehearsals and evening sets","culture":"Listen before taking the spotlight","peers":["Steady drummer","Soulful bassist","Fussy engineer","Upbeat singer"],"perk":"Spare rehearsal hours.","retirement":"Old bandmates reunite for your final encore.","scene":"job",
 tasks:[
 ["Check tuning","Listen for drift","curiosity","Strings settled.","The blend warmed.","A wobble stopped."],
 ["Cue entrances","Practise group timing","smarts","Everyone landed.","Silence held.","The pulse tightened."],
 ["Rehearse transitions","Connect stage moments","happiness","Cheers rose.","Pauses shortened.","Nerves eased."],
 ["Arrange parts","Balance player ranges","charisma","Voices opened.","Brass softened.","Bass carried."],
 ["Review playback","Spot uneven attacks","energy","A beat sharpened.","Tone improved.","Noise faded."],
 ["Coach dynamics","Shape ensemble volume","smarts","The room hushed.","Players listened.","The ending swelled."],
 ["Lead a concert","Read the audience","reputation","Seats emptied into aisles.","Fans stayed.","An encore followed."],
 ["Produce a session","Choose complementary takes","happiness","A record formed.","The groove held.","The mix breathed."]],
 events:[
 ["A broken stand delays soundcheck.","Rearrange equipment","Hire stage gear"],
 ["A rehearsal room echoes badly.","Move the ensemble","Rent acoustic screens"],
 ["A festival offers an opening slot.","Shorten the set","Hire tour transport"],
 ["A singer needs rest before recording.","Reorder sessions","Extend the booking"],
 ["A monitor fails during rehearsal.","Pause for checks","Hire a sound technician"],
 ["A venue changes its curfew.","Trim transitions","Negotiate extra venue time"],
 ["A bandmate disputes arrangement credit.","Review session notes","Seek rights mediation"],
 ["A local orchestra requests collaboration.","Plan joint rehearsals","Commission original parts"],
 ["A touring player becomes unavailable.","Adapt instrumentation","Hire a substitute player"],
 ["A recording contract restricts live releases.","Discuss usage rights","Hire music counsel"],
 ["A charity concert overlaps a studio booking.","Split rehearsal duties","Move the recording date"],
 ["An outdoor finale faces bad weather.","Plan a shorter set","Reserve an indoor stage"]]
};
