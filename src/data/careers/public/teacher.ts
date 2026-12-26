import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const teacher:Profession={
 rules:{...professionRules.software,...jobRules.teacher},
 skills:["Lesson planning","Classroom discussion","Assessment","Staff mentoring"],
 paths:[{"name":"Subject","ranks":["New teacher","Class teacher","Subject specialist","Department head","Master teacher"],"skill":2},{"name":"Leadership","ranks":["Form tutor","Year leader","Assistant head","Deputy head","Headteacher"],"skill":3},{"name":"Pedagogy","ranks":["Teaching fellow","Discussion coach","Learning mentor","Curriculum lead","Teaching director"],"skill":1}],
 "workplace":"Secondary school","boss":"Headteacher, supportive","clients":"Pupils and guardians","rhythm":"Morning registration to after-school marking","culture":"Every learner gets a voice","peers":["Patient aide","Lively tutor","Stern examiner","Warm pastoral lead"],"perk":"School holiday reading budget.","retirement":"Former pupils fill your last assembly.","scene":"job",
 tasks:[
 ["Plan a starter","Recall prior learning","curiosity","Hands rose.","Memories stirred.","Gaps showed."],
 ["Circle discussion","Invite quieter pupils","smarts","Voices joined.","Respect grew.","Ideas connected."],
 ["Mark portfolios","Apply shared criteria","happiness","Growth showed.","Grades aligned.","Effort counted."],
 ["Observe teaching","Offer specific feedback","charisma","Questions improved.","Confidence returned.","Pacing settled."],
 ["Differentiate worksheets","Vary reading demands","energy","More finished.","Support worked.","Challenge remained."],
 ["Run debates","Rotate speaking roles","smarts","Listeners engaged.","Arguments sharpened.","Shy pupils spoke."],
 ["Moderate grades","Compare anonymous scripts","reputation","Standards matched.","Outliers surfaced.","Fairness improved."],
 ["Train tutors","Model constructive feedback","happiness","Praise sharpened.","Goals clarified.","Learners noticed."]],
 events:[
 ["A pupil forgets materials for group work.","Pair classmates","Buy spare supplies"],
 ["A lesson overruns before lunch.","Set a recap","Print summary sheets"],
 ["A class asks to exhibit its projects.","Clear display space","Order display boards"],
 ["A guardian questions a low mark.","Explain criteria","Arrange external moderation"],
 ["A trip excludes pupils with mobility needs.","Redesign the itinerary","Book accessible coaches"],
 ["A debate leaves one pupil upset.","Facilitate reflection","Arrange pastoral support"],
 ["A new syllabus drops a favourite unit.","Adapt the lesson","Order updated resources"],
 ["An exam timetable overlaps rehearsal.","Negotiate room changes","Hire rehearsal space"],
 ["A trainee struggles with classroom routines.","Model transitions","Fund mentor cover"],
 ["Attendance dips before assessments.","Contact families","Run catch-up sessions"],
 ["A department loses shared planning time.","Rebuild the timetable","Fund planning relief"],
 ["A school review finds uneven feedback.","Lead peer observations","Sponsor assessment training"]]
};
