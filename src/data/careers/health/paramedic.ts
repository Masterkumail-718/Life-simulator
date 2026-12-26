import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const paramedic:Profession={
 rules:{...professionRules.software,...jobRules.paramedic},
 skills:["Scene assessment","Emergency communication","Prehospital care","Dispatch leadership"],
 paths:[{"name":"Advanced practice","ranks":["New paramedic","Ambulance paramedic","Senior paramedic","Advanced practitioner","Consultant paramedic"],"skill":2},{"name":"Operations","ranks":["Response paramedic","Crew leader","Station supervisor","Duty manager","Operations chief"],"skill":3},{"name":"Training","ranks":["Field paramedic","Practice mentor","Clinical instructor","Simulation lead","Training commander"],"skill":1}],
 "workplace":"Ambulance station","boss":"Duty officer, decisive","clients":"Emergency callers","rhythm":"Unpredictable calls between readiness checks","culture":"Crew safety comes first","peers":["Alert driver","Measured dispatcher","Supportive technician","Resourceful responder"],"perk":"Protected recovery time after difficult calls.","retirement":"The station names a training exercise after you.","scene":"job",
 tasks:[
 ["Survey access","Identify safe entry points","curiosity","A gate opened.","The route cleared.","A hazard was marked."],
 ["Radio ahead","Summarise arrival needs","smarts","A bay opened.","The team acknowledged.","The destination changed."],
 ["Review a call","Compare care with protocol","happiness","A mentor approved.","A learning point emerged.","The notes held up."],
 ["Stage crews","Cover a busy district","charisma","Response improved.","A gap closed.","The reserve stayed free."],
 ["Inspect equipment","Confirm readiness seals","energy","A kit was renewed.","Everything checked out.","A fault was caught."],
 ["Coach handovers","Practise concise reports","smarts","Key facts came first.","Questions fell.","A trainee spoke clearly."],
 ["Run a simulation","Rehearse a complex transfer","reputation","Roles became clear.","The crew adapted.","The timing improved."],
 ["Plan festival cover","Coordinate response zones","happiness","The crowd moved safely.","Access stayed open.","Teams stayed connected."]],
 events:[
 ["A locked gate delays access to a caller.","Contact site security","Request specialist access"],
 ["A radio cuts out during a routine transfer.","Follow backup procedures","Arrange a replacement radio"],
 ["A family asks to thank the responding crew.","Relay their message","Host a station visit"],
 ["A crew member needs support after a distressing call.","Hold a private debrief","Book professional support"],
 ["An emergency department queue ties up vehicles.","Coordinate handovers","Activate reserve cover"],
 ["A storm closes the planned return road.","Ask dispatch to reroute","Arrange local accommodation"],
 ["A stretcher fault sidelines an ambulance.","Withdraw it for inspection","Lease certified equipment"],
 ["A marathon organiser changes the finish location.","Redraw coverage areas","Reserve another unit"],
 ["A rural caller reports confusing address markers.","Verify location with dispatch","Sponsor clearer signage"],
 ["Two districts request the last standby crew.","Review urgency centrally","Call in extra staff"],
 ["A heatwave strains the station roster.","Arrange mutual aid","Hire reserve crews"],
 ["A response review finds neighbourhood disparities.","Map deployment gaps","Fund a satellite post"]]
};
