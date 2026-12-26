import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const video_editor:Profession={
 rules:{...professionRules.software,...jobRules.video_editor},
 skills:["Media logging","Colour grading","Continuity editing","Post production"],
 paths:[{"name":"Cutting","ranks":["Edit aide","Assistant editor","Video editor","Senior editor","Supervising editor"],"skill":2},{"name":"Production","ranks":["Post runner","Post coordinator","Post producer","Post manager","Post director"],"skill":3},{"name":"Finishing","ranks":["Conform aide","Finishing artist","Colourist","Lead colourist","Finishing director"],"skill":1}],
 "workplace":"Edit suite","boss":"Post supervisor, detail-driven","clients":"Documentary directors","rhythm":"Long assemblies punctuated by screenings","culture":"Keep reversible edits","peers":["Patient assistant editor","Musical mixer","Critical colourist","Organised producer"],"perk":"Private screening room bookings.","retirement":"Your edit reels illustrate a film course.","scene":"job",
 tasks:[
 ["Tag footage","Label camera angles","curiosity","Shots surfaced.","Bins aligned.","Takes matched."],
 ["Balance shots","Compare skin tones","smarts","Faces matched.","Warmth returned.","Shadows softened."],
 ["Cut a conversation","Preserve eyelines","happiness","Looks connected.","Pauses held.","Dialogue flowed."],
 ["Plan exports","Review delivery specs","charisma","Files passed.","Versions aligned.","Deadlines held."],
 ["Sync rushes","Match reference audio","energy","Claps aligned.","Drift vanished.","Voices matched."],
 ["Grade dusk","Protect fading highlights","smarts","Sunset glowed.","Blue deepened.","Clouds returned."],
 ["Reshape a scene","Try reaction cuts","reputation","Emotion surfaced.","A laugh landed.","Pacing lifted."],
 ["Supervise delivery","Check final masters","happiness","Captions aligned.","Broadcasters approved.","Archives closed."]],
 events:[
 ["A camera card has ambiguous labels.","Compare slate notes","Hire logging support"],
 ["An interview drifts out of sync.","Review timecodes","Book audio repair"],
 ["A director loves a candid reaction.","Extend the moment","License extra footage"],
 ["A cutaway reverses screen direction.","Find a neutral angle","Order pickup shots"],
 ["A preview export drops captions.","Check subtitle settings","Book a caption pass"],
 ["A colour shift appears between cameras.","Match reference frames","Hire a grading suite"],
 ["A rough cut loses viewers halfway.","Reorder interviews","Host a test screening"],
 ["A clip lacks distribution clearance.","Replace the segment","Purchase usage rights"],
 ["A festival asks for a shorter version.","Cut secondary scenes","Book another edit day"],
 ["A final mix arrives after picture lock.","Recheck sync","Reserve finishing time"],
 ["A broadcaster changes technical standards.","Revise delivery plans","Commission conversion"],
 ["A director requests three regional endings.","Organise alternate timelines","Fund localisation"]]
};
