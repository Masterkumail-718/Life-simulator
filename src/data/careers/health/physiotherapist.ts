import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const physiotherapist:Profession={
 rules:{...professionRules.software,...jobRules.physiotherapist},
 skills:["Movement screening","Exercise coaching","Rehabilitation design","Clinic supervision"],
 paths:[{"name":"Rehabilitation","ranks":["Junior therapist","Physiotherapist","Rehab specialist","Advanced therapist","Clinical lead","Consultant therapist"],"skill":2},{"name":"Clinic","ranks":["Rotating therapist","Clinic therapist","Session supervisor","Clinic manager","Practice partner","Rehab director"],"skill":3},{"name":"Sport","ranks":["Team assistant therapist","Club physiotherapist","Squad specialist","Performance therapist","Head team therapist","Sports rehab chief"],"skill":1}],
 "workplace":"Rehabilitation gym","boss":"Therapy lead, encouraging","clients":"People rebuilding mobility","rhythm":"Individual assessments and group classes","culture":"Celebrate functional milestones","peers":["Energetic assistant","Observant occupational therapist","Cheery trainer","Pragmatic orthotist"],"perk":"Quiet access to the therapy pool.","retirement":"Your walking group keeps meeting every Friday.","scene":"job",
 tasks:[
 ["Observe walking","Record stride changes","curiosity","Steps evened out.","A hesitation showed.","Turns grew smoother."],
 ["Demonstrate movement","Agree a comfortable pace","smarts","Confidence rose.","The rhythm settled.","The group followed."],
 ["Set recovery goals","Choose a meaningful activity","happiness","Stairs became a target.","Progress felt real.","A hobby returned."],
 ["Organise stations","Plan accessible circuits","charisma","Queues disappeared.","Everyone joined.","Equipment stayed clear."],
 ["Measure progress","Repeat a functional assessment","energy","Reach improved.","Balance held.","The score stabilised."],
 ["Teach pacing","Discuss sustainable routines","smarts","Rest became easier.","Attendance grew.","The class finished comfortably."],
 ["Plan a return","Coordinate with a sports team","reputation","Training resumed gradually.","A coach understood.","Expectations aligned."],
 ["Build a referral service","Connect community clinics","happiness","Waiting shortened.","A village joined.","Transfers flowed."]],
 events:[
 ["A patient fears the stairs after a fall.","Discuss confidence goals","Reserve a supported session"],
 ["A resistance band splits before class.","Remove damaged stock","Buy fresh sets"],
 ["A walker reaches the garden for the first time.","Record the milestone","Arrange a garden session"],
 ["A pool closure interrupts aquatic therapy.","Review land alternatives","Rent another pool"],
 ["A coach pressures an early return to competition.","Explain readiness criteria","Arrange independent assessment"],
 ["A patient misses sessions because of transport.","Plan remote check-ins","Provide travel support"],
 ["Two classes need the same parallel bars.","Stagger guided practice","Lease a second set"],
 ["A home doorway blocks a mobility aid.","Coordinate a home review","Commission an access survey"],
 ["A dance school requests injury prevention workshops.","Plan movement seminars","Hire a dance specialist"],
 ["A waiting list grows after a local race.","Review referral priority","Fund weekend clinics"],
 ["A hospital proposes a shared recovery pathway.","Design referral criteria","Pilot joint appointments"],
 ["A sports centre offers space for inclusive exercise.","Recruit class leaders","Install adaptive machines"]]
};
