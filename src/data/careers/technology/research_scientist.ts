import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const research_scientist:Profession={
 rules:{...professionRules.software,...jobRules.research_scientist},
 skills:["Literature synthesis","Statistical inference","Experimental physics","Grant writing"],
 paths:[{"name":"Discovery","ranks":["Physics assistant","Research associate","Optics scientist","Senior physicist","Research fellow","Distinguished scientist"],"skill":2},{"name":"Leadership","ranks":["Project assistant","Study coordinator","Project scientist","Group leader","Principal investigator","Institute director"],"skill":3},{"name":"Methods","ranks":["Data assistant","Methods associate","Inference scientist","Methods lead","Statistical fellow","Methods chair"],"skill":1}],
 "workplace":"Optics institute","boss":"Principal investigator, questioning","clients":"Scientific collaborators","rhythm":"Morning alignment checks and weekly seminars","culture":"Publish null findings","peers":["Inventive postdoc","Sceptical theorist","Precise optician","Generous visiting scholar"],"perk":"A visiting fellowship at a mountain observatory.","retirement":"Your notebooks join the institute library.","scene":"job",
 tasks:[
 ["Read preprints","Compare lens theories","curiosity","A prediction conflicted.","Two models agreed.","A citation filled a gap."],
 ["Fit a curve","Estimate fringe spacing","smarts","Residuals flattened.","An outlier mattered.","The slope held."],
 ["Test a mirror","Compare reflected patterns","happiness","The beam sharpened.","A faint ring appeared.","The image centred."],
 ["Draft an abstract","Explain the optical question","charisma","A panel invited you.","The premise clicked.","A partner replied."],
 ["Review replication","Trace competing results","energy","A unit differed.","A method matched.","A discrepancy vanished."],
 ["Estimate power","Size the next study","smarts","Fewer runs sufficed.","A small effect mattered.","The estimate stabilised."],
 ["Design a trial","Separate two predictions","reputation","One model survived.","The signal returned.","A new question arose."],
 ["Pitch a consortium","Unite optical labs","happiness","Partners shared equipment.","The bid advanced.","A student gained funding."]],
 events:[
 ["A preprint contradicts the lens model before seminar.","Present both predictions","Invite the author"],
 ["A scratched mirror spoils a baseline.","Exclude that run","Buy a fresh mirror"],
 ["A student finds an uncited early experiment.","Revise the bibliography","Order archive copies"],
 ["Building vibrations obscure a faint pattern.","Reschedule observations","Rent isolation equipment"],
 ["A reviewer asks for raw fringe counts.","Prepare an appendix","Pay for data curation"],
 ["A null result jeopardises a conference talk.","Explain the upper bound","Arrange a replication"],
 ["A partner proposes sharing telescope time.","Coordinate observing nights","Fund travel"],
 ["An authorship dispute holds up submission.","Document contributions","Engage a mediator"],
 ["A fellowship shortlist requires a public lecture.","Rehearse with students","Book a demonstration hall"],
 ["A competing lab publishes first on the same effect.","Emphasise independent evidence","Fund a follow-up"],
 ["A grant cut threatens doctoral stipends.","Reallocate project time","Provide bridge funding"],
 ["The institute offers a new optics centre if partners agree.","Negotiate shared leadership","Commission a facilities plan"]]
};
