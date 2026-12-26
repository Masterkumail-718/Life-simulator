import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const writer:Profession={
 rules:{...professionRules.software,...jobRules.writer},
 skills:["Observation","Dialogue","Narrative structure","Manuscript editing"],
 paths:[{"name":"Fiction","ranks":["Contributor","Story writer","Novelist","Established author","Lead author","Resident novelist","Literary fellow"],"skill":2},{"name":"Editing","ranks":["Reader","Editorial assistant","Manuscript editor","Story editor","Commissioning editor","Editorial lead","Publishing director"],"skill":3},{"name":"Drama","ranks":["Dialogue aide","Script reader","Scriptwriter","Dramatist","Lead playwright","Resident playwright","Dramaturg"],"skill":1}],
 "workplace":"Writers' collective","boss":"Literary editor, incisive","clients":"Fiction readers","rhythm":"Quiet drafting and evening readings","culture":"Respect each author's voice","peers":["Wry poet","Gentle critic","Restless novelist","Patient proofreader"],"perk":"A week in a writing cabin.","retirement":"Readers gather for your collected letters.","scene":"job",
 tasks:[
 ["Collect details","Describe a street","curiosity","Rain glistened.","Voices carried.","A setting formed."],
 ["Read aloud","Test conversation","smarts","Pauses worked.","Voices differed.","A joke survived."],
 ["Outline chapters","Trace character choices","happiness","Stakes rose.","The middle tightened.","A turn surprised."],
 ["Edit a draft","Cut redundant scenes","charisma","Pages flew.","The ending breathed.","Tension held."],
 ["Keep a journal","Capture passing impressions","energy","A memory surfaced.","A phrase stuck.","A narrator appeared."],
 ["Rewrite conflict","Add unspoken motives","smarts","Silence spoke.","Tension simmered.","Subtext landed."],
 ["Reshape an ending","Resolve earlier promises","reputation","Readers smiled.","Clues aligned.","The farewell hurt."],
 ["Guide revisions","Preserve narrative voice","happiness","A debut shone.","The author relaxed.","A book emerged."]],
 events:[
 ["A notebook vanishes before drafting.","Reconstruct impressions","Retrace the journey"],
 ["A reader confuses two narrators.","Differentiate voices","Book a reading group"],
 ["A journal accepts your shortest story.","Polish the ending","Arrange a release reading"],
 ["A manuscript exceeds the agreed length.","Remove a subplot","Hire structural editing"],
 ["A character resembles a living neighbour.","Rework identifying details","Seek publication advice"],
 ["A title matches a forthcoming novel.","Brainstorm alternatives","Commission title research"],
 ["A translation loses a running joke.","Explain the intent","Fund adaptation work"],
 ["A stage company requests dialogue changes.","Attend rehearsals","Book a script workshop"],
 ["A sequel contradicts the original timeline.","Create a chronology","Hire continuity editing"],
 ["A literary festival invites a keynote.","Write a personal essay","Arrange travel"],
 ["An anthology needs a missing final story.","Draft a coda","Commission a contributor"],
 ["A publisher proposes an abridged edition.","Mark essential scenes","Hire an adaptation editor"]]
};
