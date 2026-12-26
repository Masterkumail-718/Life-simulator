import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const mechanic:Profession={
 rules:{...professionRules.software,...jobRules.mechanic},
 skills:["Vehicle inspection","Diagnostics","Engine repair","Garage management"],
 paths:[{"name":"Repair","ranks":["Garage helper","Mechanic","Engine technician","Senior mechanic","Master technician"],"skill":2},{"name":"Garage","ranks":["Service aide","Service adviser","Workshop lead","Garage manager","Garage proprietor"],"skill":3},{"name":"Diagnostics","ranks":["Test aide","Diagnostic technician","Vehicle analyst","Diagnostic lead","Technical trainer"],"skill":1}],
 "workplace":"Vehicle garage","boss":"Workshop controller, direct","clients":"Drivers","rhythm":"Morning drop-offs and afternoon repairs","culture":"Explain work before charging","peers":["Witty tyre fitter","Methodical tester","Friendly receptionist","Careful parts clerk"],"perk":"Personal vehicle service allowance.","retirement":"Your restored car leads the club parade.","scene":"job",
 tasks:[
 ["Inspect tyres","Review wear patterns","curiosity","Wear matched.","A split surfaced.","Alignment mattered."],
 ["Read fault logs","Compare symptoms","smarts","A clue emerged.","Codes aligned.","A fault returned."],
 ["Estimate engine work","Assess repair scope","happiness","A rebuild waited.","Parts fit.","Costs held."],
 ["Book service bays","Plan vehicle flow","charisma","Lifts cleared.","Keys returned.","Queues shortened."],
 ["Review service history","Identify overdue checks","energy","A gap showed.","History aligned.","Recalls surfaced."],
 ["Confirm repairs","Review test results","smarts","Noise faded.","Readings settled.","Warnings cleared."],
 ["Oversee rebuilds","Verify signed checks","reputation","Compression held.","Leaks stopped.","Power returned."],
 ["Manage fleet service","Stagger maintenance","happiness","Vans returned.","Downtime fell.","Contracts renewed."]],
 events:[
 ["A customer describes a mysterious rattle.","Record driving conditions","Book advanced diagnosis"],
 ["A replacement filter does not fit.","Verify part numbers","Order correct stock"],
 ["A driver praises a clear estimate.","Share the format","Print service guides"],
 ["A lift inspection expires at noon.","Close the bay","Book an inspector"],
 ["A safety recall appears during service.","Notify the owner","Arrange approved transport"],
 ["A repair exceeds authorised costs.","Seek revised approval","Offer a loan vehicle"],
 ["A battery warning needs specialist assessment.","Refer the vehicle","Hire qualified diagnostics"],
 ["A warranty claim lacks service evidence.","Retrieve job cards","Order archived records"],
 ["A classic engine needs rare components.","Search parts catalogues","Commission reproduction parts"],
 ["A fleet requests overnight servicing.","Design split shifts","Hire night mechanics"],
 ["A repair comeback damages customer trust.","Investigate previous work","Fund independent inspection"],
 ["A new vehicle type requires specialist training.","Limit accepted jobs","Sponsor technician courses"]]
};
