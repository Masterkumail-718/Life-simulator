import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const tutor:Profession={
 rules:{...professionRules.software,...jobRules.tutor},
 skills:["Learning diagnosis","Exam practice","Individual instruction","Group tuition"],
 paths:[{"name":"Individual","ranks":["Study helper","Private tutor","Subject tutor","Specialist tutor","Advanced tutor","Learning consultant","Master tutor"],"skill":2},{"name":"Groups","ranks":["Homework aide","Group tutor","Course tutor","Senior tutor","Centre lead","Centre manager","Tuition owner"],"skill":3},{"name":"Exams","ranks":["Revision aide","Practice tutor","Exam coach","Senior coach","Revision lead","Exam specialist","Assessment tutor"],"skill":1}],
 "workplace":"Quiet study room","boss":"Learning coordinator, patient","clients":"Private learners","rhythm":"After-school tutorials","culture":"Praise specific progress","peers":["Gentle mentor","Organised scheduler","Creative resource author","Careful marker"],"perk":"Choose school-break availability.","retirement":"Former learners return as tutors.","scene":"job",
 tasks:[
 ["Check understanding","Ask learners to explain","curiosity","A gap showed.","Confidence grew.","Methods emerged."],
 ["Time practice","Compare question pacing","smarts","Finishes improved.","Stress eased.","Focus sharpened."],
 ["Explain concepts","Use familiar examples","happiness","A method clicked.","Doubts faded.","Hands moved."],
 ["Pair learners","Match study goals","charisma","Partners listened.","Answers grew.","Sessions flowed."],
 ["Analyse mistakes","Find recurring errors","energy","Patterns emerged.","Accuracy grew.","Gaps narrowed."],
 ["Mark mock exams","Discuss partial credit","smarts","Scores rose.","Working improved.","Timing held."],
 ["Adapt lessons","Build individual challenges","reputation","Interest returned.","Skills stuck.","Progress showed."],
 ["Run revision groups","Rotate peer explanations","happiness","Learners taught.","Attendance grew.","Results improved."]],
 events:[
 ["A learner forgets a workbook.","Use oral practice","Print a spare workbook"],
 ["A parent expects guaranteed marks.","Explain realistic goals","Provide baseline testing"],
 ["A student solves a longstanding difficulty.","Celebrate the method","Send a practice pack"],
 ["A lesson overlaps school rehearsal.","Arrange another slot","Book weekend space"],
 ["A learner finds written notes overwhelming.","Try visual examples","Buy interactive resources"],
 ["A trial exam reveals timing anxiety.","Practise shorter sections","Arrange learning support"],
 ["A guardian asks you to complete homework.","Explain academic boundaries","Offer guided practice"],
 ["A group spans several ability levels.","Differentiate exercises","Hire a second tutor"],
 ["A syllabus revision changes question styles.","Read updated guidance","Purchase new examples"],
 ["A waiting list grows before finals.","Organise revision circles","Rent a classroom"],
 ["A tutoring centre requests your worksheets.","Define permitted uses","Seek licensing support"],
 ["A scholarship programme needs weekend tutors.","Coordinate volunteer sessions","Sponsor learning materials"]]
};
