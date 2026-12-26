import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const content_creator:Profession={
 rules:{...professionRules.software,...jobRules.content_creator},
 skills:["Topic research","Tutorial recording","Series development","Publishing strategy"],
 paths:[{"name":"Series","ranks":["Contributor","Video author","Series creator","Format designer","Series producer","Creative publisher"],"skill":2},{"name":"Publishing","ranks":["Post author","Channel creator","Editorial planner","Publishing lead","Channel owner","Media founder"],"skill":3},{"name":"Tutorials","ranks":["Demo aide","Tutorial maker","Explainer","Course creator","Master educator","Course publisher"],"skill":1}],
 "workplace":"Home tutorial room","boss":"Commissioning editor, curious","clients":"Online learners","rhythm":"Research blocks and weekly releases","culture":"Credit original sources","peers":["Critical fact checker","Creative editor","Helpful narrator","Patient illustrator"],"perk":"Access to preview educational tools.","retirement":"Your evergreen tutorials stay in the learning library.","scene":"job",
 tasks:[
 ["Collect questions","Read learner feedback","curiosity","Confusion surfaced.","Ideas grew.","A theme emerged."],
 ["Record lessons","Demonstrate one concept","smarts","Examples clicked.","Steps flowed.","Viewers followed."],
 ["Storyboard episodes","Link learning goals","happiness","Topics connected.","Pacing held.","Interest grew."],
 ["Plan releases","Coordinate weekly topics","charisma","Subscribers returned.","Work steadied.","Deadlines held."],
 ["Verify examples","Check source accuracy","energy","Facts matched.","Corrections came.","Trust rose."],
 ["Record narration","Clarify difficult terms","smarts","Voices cleared.","Pauses helped.","Meaning landed."],
 ["Develop a series","Sequence related lessons","reputation","Completion rose.","Learners shared.","Comments grew."],
 ["Audit archives","Refresh old tutorials","happiness","Errors fell.","Traffic returned.","Links worked."]],
 events:[
 ["A tutorial assumes unfamiliar vocabulary.","Add definitions","Commission a glossary"],
 ["A screen recording misses important text.","Rerecord the section","Hire animation support"],
 ["A teacher shares your explainer in class.","Offer discussion prompts","Fund learning sheets"],
 ["A source withdraws an example.","Replace the example","License fresh material"],
 ["A viewer requests slower demonstrations.","Add chapter markers","Produce a paced version"],
 ["A microphone hum spoils narration.","Record a clean take","Rent a voice booth"],
 ["A popular lesson becomes outdated.","Publish revision notes","Fund a remake"],
 ["A collaborator needs clear credit.","Update contributor details","Commission credits artwork"],
 ["A course launch overlaps holiday travel.","Schedule releases early","Book editorial cover"],
 ["A sponsor wants a biased tutorial.","Protect editorial judgement","Seek alternative funding"],
 ["A learning platform requests exclusive episodes.","Review audience access","Arrange distribution advice"],
 ["A library proposes an accessible archive.","Organise lesson indexes","Fund audio descriptions"]]
};
