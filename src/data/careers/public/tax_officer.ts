import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const tax_officer:Profession={
 rules:{...professionRules.software,...jobRules.tax_officer},
 skills:["Return processing","Taxpayer assistance","Assessment review","Revenue administration"],
 paths:[{"name":"Assessment","ranks":["Return clerk","Tax officer","Examiner","Senior assessor","Assessment lead","Chief assessor"],"skill":2},{"name":"Administration","ranks":["Revenue aide","Revenue officer","Team leader","District manager","Revenue director","Commissioner"],"skill":3},{"name":"Assistance","ranks":["Filing assistant","Tax adviser","Service officer","Appeals liaison","Service lead","Ombudsman liaison"],"skill":1}],
 "workplace":"Revenue office","boss":"District assessor, impartial","clients":"Tax filers","rhythm":"Filing queues and confidential reviews","culture":"Explain appeal rights","peers":["Precise examiner","Patient adviser","Firm reviewer","Discreet cashier"],"perk":"Public finance study days.","retirement":"Your filing checklist becomes an induction exercise.","scene":"job",
 tasks:[
 ["Check returns","Compare declared totals","curiosity","Figures tied.","Omissions surfaced.","A refund advanced."],
 ["Explain notices","Translate official terms","smarts","Anxiety eased.","Dates clarified.","Questions stopped."],
 ["Review assessments","Check supporting records","happiness","Evidence aligned.","An error reversed.","The basis held."],
 ["Allocate reviews","Balance filing workloads","charisma","Queues fell.","Teams aligned.","Cases moved."],
 ["Reconcile credits","Trace posted amounts","energy","Credits matched.","Duplicates cleared.","Accounts settled."],
 ["Hold filing clinics","Guide first filers","smarts","Confidence grew.","Forms improved.","Visitors returned."],
 ["Hear objections","Review disputed findings","reputation","Reasons emerged.","A correction followed.","The decision stood."],
 ["Plan filing season","Forecast service demand","happiness","Lines shortened.","Deadlines held.","Support expanded."]],
 events:[
 ["A return arrives with an unreadable page.","Request a legible copy","Arrange secure scanning"],
 ["A filer receives duplicate notices.","Reconcile correspondence","Arrange tracked confirmation"],
 ["A community centre offers filing space.","Plan appointments","Rent private booths"],
 ["A refund query reveals outdated contact details.","Follow verification policy","Arrange assisted service"],
 ["A payment reference fails to match.","Review posting records","Commission reconciliation"],
 ["A business requests accessible guidance.","Prepare plain explanations","Commission translated materials"],
 ["An appeal arrives near the closing date.","Confirm receipt time","Request procedural advice"],
 ["A flood disrupts filing appointments.","Rebook affected filers","Open temporary counters"],
 ["Two districts interpret guidance differently.","Request central clarification","Sponsor joint training"],
 ["A reviewer knows the applicant personally.","Reassign the case","Arrange outside review"],
 ["A portal outage creates a filing backlog.","Prioritise delayed submissions","Fund support shifts"],
 ["A revenue report confuses collections with assessments.","Separate the measures","Commission reporting review"]]
};
