import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const machine_operator:Profession={
 rules:{...professionRules.software,...jobRules.machine_operator},
 skills:["Gauge reading","Machine setup","Precision machining","Cell management"],
 paths:[{"name":"Precision","ranks":["Machine aide","Operator","Turner","Machinist","Precision machinist","Senior machinist","Master machinist","Machining tutor"],"skill":2},{"name":"Cells","ranks":["Cell assistant","Production operator","Cell operator","Cell coordinator","Cell lead","Shift chief","Shop manager","Production director"],"skill":3},{"name":"Setup","ranks":["Setup helper","Setter trainee","Machine setter","Senior setter","Setup specialist","Tooling lead","Process supervisor","Process director"],"skill":1}],
 "workplace":"Precision turning shop","boss":"Production engineer, disciplined","clients":"Industrial parts buyers","rhythm":"First article checks then monitored runs","culture":"Guarding before output","peers":["Quiet setter","Keen apprentice","Strict gauger","Practical maintainer"],"perk":"Metrology course vouchers.","retirement":"Your sample shaft remains a training standard.","scene":"job",
 tasks:[
 ["Read gauges","Compare part diameters","curiosity","Sizes held.","Drift appeared.","Limits matched."],
 ["Check setup sheets","Verify approved tooling","smarts","Tools matched.","Errors stopped.","Revision cleared."],
 ["Review a trial","Compare first articles","happiness","Finish passed.","Bores aligned.","Scrap fell."],
 ["Plan cell loads","Match jobs to capacity","charisma","Queues balanced.","Machines rested.","Orders flowed."],
 ["Measure samples","Record dimensional trends","energy","Scatter fell.","A trend showed.","Quality held."],
 ["Coordinate tooling","Review tool availability","smarts","Spares arrived.","Delays eased.","Changes shortened."],
 ["Assess capability","Compare production variation","reputation","Limits held.","Rejects fell.","Patterns emerged."],
 ["Lead improvements","Review stoppage causes","happiness","Downtime shrank.","Output rose.","Noise eased."]],
 events:[
 ["A gauge sticker shows overdue inspection.","Remove the gauge","Rent verified instruments"],
 ["A job sheet names obsolete tooling.","Request current instructions","Order approved tooling"],
 ["A trial part beats finish expectations.","Record the benchmark","Commission surface analysis"],
 ["A machine guard reports a fault.","Keep the machine stopped","Call certified maintenance"],
 ["A sample diameter approaches its limit.","Pause for quality review","Arrange precision measurement"],
 ["A maintenance slot overlaps a rush job.","Move the job queue","Reserve outside capacity"],
 ["A drawing revision changes accepted dimensions.","Hold earlier pieces","Commission sorting"],
 ["A tooling shipment lacks matching holders.","Confirm compatibility","Order approved holders"],
 ["A machine alarm recurs after service.","Escalate maintenance","Book manufacturer support"],
 ["A cell change increases idle time.","Review task allocation","Fund workflow analysis"],
 ["A customer requests tighter tolerances.","Study process capability","Hire metrology specialists"],
 ["An automation plan changes operator duties.","Map retraining needs","Sponsor specialist instruction"]]
};
