import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const electrician:Profession={
 rules:{...professionRules.software,...jobRules.electrician},
 skills:["Fault diagnosis","Electrical testing","Installation planning","Crew supervision"],
 paths:[{"name":"Installation","ranks":["Junior electrician","Installation electrician","Project electrician","Master electrician","Electrical contractor"],"skill":2},{"name":"Leadership","ranks":["Site electrician","Chargehand","Electrical foreman","Contracts manager","Operations partner"],"skill":3},{"name":"Inspection","ranks":["Testing assistant","Test electrician","Electrical inspector","Compliance lead","Testing director"],"skill":1}],
 "workplace":"Electrical contractor yard","boss":"Master electrician, safety-minded","clients":"Property owners","rhythm":"Van checks then site visits","culture":"Never rush isolation checks","peers":["Curious apprentice","Steady tester","Direct estimator","Strict inspector"],"perk":"Annual tool allowance.","retirement":"Your apprentice inherits your labelled tool chest.","scene":"job",
 tasks:[
 ["Read fault reports","Compare symptoms","curiosity","A pattern surfaced.","The timeline helped.","A room stood out."],
 ["Review test sheets","Check recorded readings","smarts","Figures matched.","An anomaly surfaced.","The report cleared."],
 ["Plan lighting","Map customer needs","happiness","Glare eased.","Corners brightened.","Controls suited users."],
 ["Brief apprentices","Review safety boundaries","charisma","Questions came.","Roles settled.","Work paused safely."],
 ["Survey a property","Document existing fittings","energy","A label was missing.","Plans aligned.","Scope expanded."],
 ["Prepare certification","Collate verified results","smarts","Records passed.","Dates aligned.","Handover cleared."],
 ["Quote a refit","Estimate materials","reputation","Waste shrank.","Costs held.","The bid succeeded."],
 ["Schedule contractors","Coordinate site access","happiness","Delays fell.","Teams rotated.","Rooms reopened."]],
 events:[
 ["A tester lacks current calibration.","Withdraw the tester","Hire certified equipment"],
 ["A tenant reports intermittent lighting.","Arrange safe inspection","Book specialist diagnostics"],
 ["An apprentice spots a missing safety notice.","Review site signage","Order durable notices"],
 ["A customer requests uncertified changes.","Explain approval requirements","Arrange independent inspection"],
 ["A lighting order arrives with incompatible fittings.","Revise the order","Source correct fittings"],
 ["An isolation window clashes with shop hours.","Reschedule with tenants","Book evening cover"],
 ["A damaged enclosure delays handover.","Suspend affected work","Order replacement housing"],
 ["A builder moves a planned partition.","Review the layout","Commission revised plans"],
 ["A school wants lower lighting costs.","Survey existing fixtures","Arrange energy modelling"],
 ["An inspector queries missing circuit records.","Trace signed paperwork","Commission retesting"],
 ["A commercial refit requires extra qualified staff.","Rephase the work","Hire licensed colleagues"],
 ["A housing contract demands accessible controls.","Consult residents","Build a demonstration panel"]]
};
