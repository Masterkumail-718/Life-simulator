import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const event_planner:Profession={
 rules:{...professionRules.software,...jobRules.event_planner},
 skills:["Venue scouting","Guest logistics","Event styling","Vendor coordination"],
 paths:[{"name":"Design","ranks":["Decor aide","Event stylist","Theme designer","Creative lead","Event designer","Design partner"],"skill":2},{"name":"Production","ranks":["Event aide","Planner","Event coordinator","Producer","Senior producer","Agency principal"],"skill":3},{"name":"Guests","ranks":["Guest aide","Reception host","Guest coordinator","Hospitality lead","Guest manager","Hospitality director"],"skill":1}],
 "workplace":"Event planning suite","boss":"Client chair, ambitious","clients":"Celebration hosts","rhythm":"Walkthroughs and weekend events","culture":"Keep contingency plans ready","peers":["Imaginative florist","Calm caterer","Precise technician","Friendly usher"],"perk":"Venue tasting invitations.","retirement":"Your first clients invite you to their anniversary.","scene":"job",
 tasks:[
 ["Tour venues","Check guest capacity","curiosity","A hall fit.","Access worked.","Space widened."],
 ["Design seating charts","Balance guest groups","smarts","Families reunited.","Views improved.","Aisles cleared."],
 ["Design centrepieces","Match celebration themes","happiness","Colours glowed.","Flowers opened.","Tables shone."],
 ["Build schedules","Coordinate vendor arrivals","charisma","Trucks aligned.","Delays fell.","Setup flowed."],
 ["Check acoustics","Listen from distant seats","energy","Echo surfaced.","Speech carried.","Music softened."],
 ["Confirm attendance","Update guest totals","smarts","Counts matched.","Meals aligned.","Seats freed."],
 ["Style entrances","Plan first impressions","reputation","Guests paused.","Photos spread.","Lights sparkled."],
 ["Direct showtime","Manage transitions","happiness","Speeches landed.","Dinner arrived.","Guests cheered."]],
 events:[
 ["A venue changes its guest limit.","Revise invitations","Book a larger hall"],
 ["A florist runs short of requested blooms.","Approve seasonal alternatives","Source special flowers"],
 ["A host offers a rooftop ceremony.","Review weather options","Hire a canopy"],
 ["Rain threatens outdoor seating.","Move guests indoors","Rent sheltered tables"],
 ["A guest requests step-free stage access.","Rearrange the programme","Hire accessible staging"],
 ["A caterer miscounts vegetarian meals.","Verify dietary requests","Order extra meals"],
 ["A speaker cancels on event morning.","Rework the agenda","Hire a guest speaker"],
 ["A delivery overlaps wedding photographs.","Redirect supplier access","Book early unloading"],
 ["A dance floor arrives undersized.","Revise floor layout","Rent additional sections"],
 ["A sound permit limits evening festivities.","Move speeches earlier","Arrange an indoor finale"],
 ["A gala adds confidential donor meetings.","Reserve private rooms","Hire liaison staff"],
 ["A convention needs simultaneous interpretation.","Coordinate session languages","Book interpreter teams"]]
};
