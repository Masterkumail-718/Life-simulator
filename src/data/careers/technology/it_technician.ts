import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const it_technician:Profession={
 rules:{...professionRules.software,...jobRules.it_technician},
 skills:["Ticket diagnosis","Device provisioning","Network support","Service coordination"],
 paths:[{"name":"Connectivity","ranks":["Cable aide","Network technician","Campus specialist","Network supervisor","Infrastructure manager"],"skill":2},{"name":"Support","ranks":["Desk trainee","Support technician","Shift lead","Service manager","Campus support director"],"skill":3},{"name":"Devices","ranks":["Stores aide","Deployment technician","Device specialist","Fleet lead","Endpoint manager"],"skill":1}],
 "workplace":"Campus help desk","boss":"Service manager, approachable","clients":"Students and lecturers","rhythm":"Lecture rush then workshop repairs","culture":"Explain fixes without jargon","peers":["Chatty dispatcher","Inventive repairer","Calm network admin","Patient trainer"],"perk":"Borrow spare devices between terms.","retirement":"Graduates remember your first-week laptop clinic.","scene":"job",
 tasks:[
 ["Read tickets","Group common symptoms","curiosity","A lab outage emerged.","Two calls shared a cause.","A printing fault stood out."],
 ["Prepare loaners","Check student settings","smarts","The laptops booted cleanly.","The keyboards matched.","A reader worked aloud."],
 ["Map coverage","Walk library floors","happiness","The stacks lost signal.","The lobby stayed connected.","A dead zone shrank."],
 ["Plan desk cover","Match shifts to classes","charisma","Queues eased.","Evening students got help.","Lunch stayed covered."],
 ["Recreate a fault","Try the classroom setup","energy","The adapter failed again.","A display woke up.","The cable was loose."],
 ["Refresh a lab","Schedule approved updates","smarts","The class started on time.","All seats worked.","A restart cleared errors."],
 ["Review capacity","Compare exam traffic","reputation","The hall had headroom.","A busy link stood out.","The stream stayed smooth."],
 ["Organise orientation","Train volunteer helpers","happiness","New arrivals signed in.","The clinic emptied early.","Tutors handled questions."]],
 events:[
 ["A projector fails before a guest lecture.","Move the class","Rent a projector"],
 ["A loan laptop returns without its charger.","Check returns","Buy a spare adapter"],
 ["A tutor offers to translate the setup guide.","Review the glossary","Pay for typesetting"],
 ["A printer queue stalls on thesis day.","Redirect students","Hire a print service"],
 ["A wheelchair user cannot reach a kiosk.","Arrange desk access","Buy an adjustable stand"],
 ["An exam room loses wireless coverage.","Reserve a wired lab","Book network support"],
 ["A delivery misses the lab refresh window.","Rotate loan stock","Expedite shipping"],
 ["Students request a weekend repair cafe.","Recruit helpers","Rent repair benches"],
 ["A lecture recording loses sound mid-class.","Recover lecture notes","Book a repeat recording"],
 ["Graduation streaming competes with exam traffic.","Stagger broadcasts","Rent extra bandwidth"],
 ["New enrolments exceed the device pool.","Plan shared sessions","Lease more tablets"],
 ["The campus merges two support desks before term.","Unify ticket categories","Fund cross-training"]]
};
