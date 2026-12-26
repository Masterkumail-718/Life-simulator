import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const electrical_engineer:Profession={
 rules:{...professionRules.software,...jobRules.electrical_engineer},
 skills:["Waveform analysis","Grid protection","Circuit design","Commissioning"],
 paths:[{"name":"Electronics","ranks":["Circuit trainee","Schematic drafter","Board designer","Controls engineer","Circuit lead","Principal designer","Hardware fellow","Chief electronics engineer"],"skill":2},{"name":"Delivery systems","ranks":["Test aide","Panel tester","Field verifier","Commissioning engineer","Station lead","Regional lead","Acceptance authority","Commissioning director"],"skill":3},{"name":"Protection","ranks":["Grid apprentice","Fault analyst","Protection associate","Relay engineer","Network specialist","Grid principal","System authority","Chief protection engineer"],"skill":1}],
 "workplace":"Substation design centre","boss":"Protection chief, unflappable","clients":"Regional grid operators","rhythm":"Dispatch briefing then simulator sessions","culture":"Two signatures on safety decisions","peers":["Quiet relay tester","Brisk dispatcher","Inquisitive panel builder","Strict safety adviser"],"perk":"Access to the grid training simulator.","retirement":"A relay training bay carries your name.","scene":"job",
 tasks:[
 ["Read a trace","Locate a voltage dip","curiosity","A short sag appeared.","The recorder clock drifted.","A distant trip showed up."],
 ["Review coordination","Compare relay curves","smarts","The margins matched.","A slow response stood out.","The model isolated one feeder."],
 ["Lay out a board","Separate sensitive signals","happiness","Noise dropped.","The connector fit.","The prototype ran clean."],
 ["Run a rehearsal","Assign handover duties","charisma","Dispatch heard every call.","A missing checklist surfaced.","The team finished together."],
 ["Analyse harmonics","Compare weekday peaks","energy","A drive distorted the trace.","The filter worked.","The peak moved to noon."],
 ["Study islanding","Simulate a network split","smarts","The model held frequency.","A weak tie emerged.","The reserve covered demand."],
 ["Approve a cabinet","Audit insulation clearances","reputation","The enclosure passed.","A barrier gained space.","The inspector signed off."],
 ["Chair energisation review","Confirm all approvals","happiness","The station entered service.","The hold points were clear.","The client accepted turnover."]],
 events:[
 ["A meter logs impossible peaks during training.","Check the dataset","Hire a calibrator"],
 ["A panel drawing reverses two labels before inspection.","Trace the revision","Reprint the panel"],
 ["A school invites a grid safety demonstration.","Build a paper model","Rent a teaching kit"],
 ["Solar exports upset yesterday's voltage forecast.","Model midday flows","Buy local demand data"],
 ["A storm delays a transformer and threatens cutover.","Adjust outage dates","Book secure storage"],
 ["A relay test certificate lacks a witness.","Arrange a repeat","Hire an examiner"],
 ["A hospital requests an extra continuity review.","Study standby records","Fund a simulator trial"],
 ["A supplier withdraws a control board during tender.","Compare substitutes","Buy a redesign study"],
 ["A maintenance window overlaps a stadium final.","Negotiate a new slot","Reserve temporary capacity"],
 ["Two stations report conflicting trip times.","Reconcile timestamps","Commission a recorder audit"],
 ["An offshore link adds unexpected reactive demand.","Lead a stability study","Contract grid specialists"],
 ["A regional blackout inquiry requests your findings.","Present the fault timeline","Fund independent verification"]]
};
