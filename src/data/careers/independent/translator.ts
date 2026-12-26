import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const translator:Profession={
 rules:{...professionRules.software,...jobRules.translator},
 skills:["Terminology","Localisation","Literary translation","Language coordination"],
 paths:[{"name":"Literature","ranks":["Translation aide","Translator","Literary translator","Senior translator","Translation editor"],"skill":2},{"name":"Projects","ranks":["Project aide","Language coordinator","Project linguist","Translation manager","Bureau director"],"skill":3},{"name":"Localisation","ranks":["Language tester","Localiser","Locale specialist","Localisation lead","Language director"],"skill":1}],
 "workplace":"Language bureau","boss":"Language editor, exact","clients":"International publishers","rhythm":"Quiet translation and bilingual reviews","culture":"Preserve meaning and register","peers":["Native reviewer","Patient proofreader","Curious lexicographer","Precise typesetter"],"perk":"Multilingual dictionary access.","retirement":"Your bilingual editions reach new readers.","scene":"job",
 tasks:[
 ["Build glossaries","Align repeated terms","curiosity","Consistency rose.","Ambiguity faded.","Definitions settled."],
 ["Adapt dates","Check regional conventions","smarts","Formats matched.","Readers followed.","Confusion eased."],
 ["Translate dialogue","Preserve speaker tone","happiness","Voices differed.","Humour landed.","Rhythm held."],
 ["Assign chapters","Match linguistic expertise","charisma","Styles aligned.","Reviews flowed.","Deadlines held."],
 ["Compare sources","Resolve ambiguous phrases","energy","Context helped.","Nuance returned.","Errors fell."],
 ["Test layouts","Review translated labels","smarts","Words fit.","Buttons cleared.","Spacing grew."],
 ["Recreate imagery","Compare figurative readings","reputation","Metaphors sang.","Tone survived.","Readers smiled."],
 ["Coordinate review","Resolve translator queries","happiness","Terms matched.","Notes cleared.","Proofs passed."]],
 events:[
 ["A source phrase has two meanings.","Ask the author","Consult a language expert"],
 ["A glossary uses obsolete terminology.","Update preferred terms","Purchase current references"],
 ["A novelist praises your translated humour.","Discuss future chapters","Arrange a bilingual reading"],
 ["A translated label exceeds available space.","Find shorter wording","Book layout revision"],
 ["A certified document exceeds your credentials.","Refer a certified translator","Arrange authorised review"],
 ["An idiom sounds offensive locally.","Offer contextual alternatives","Seek cultural advice"],
 ["A poem loses rhythm in translation.","Compare alternate readings","Hire a poetry editor"],
 ["A manuscript switches regional dialects.","Document voice distinctions","Engage regional readers"],
 ["A publisher requests urgent parallel translation.","Split chapters carefully","Hire another linguist"],
 ["A legal term lacks direct equivalence.","Flag the ambiguity","Consult qualified counsel"],
 ["A multilingual release needs common names.","Align shared glossaries","Fund terminology management"],
 ["A classic edition needs extensive annotations.","Draft contextual notes","Commission historical research"]]
};
