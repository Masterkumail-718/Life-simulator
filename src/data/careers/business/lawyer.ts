import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const lawyer:Profession={
 rules:{...professionRules.software,...jobRules.lawyer},
 skills:["Case research","Negotiation","Advocacy","Practice oversight"],
 paths:[{"name":"Litigation","ranks":["Junior counsel","Associate advocate","Litigator","Senior advocate","Trial lead","Litigation partner","Head of disputes"],"skill":2},{"name":"Practice","ranks":["Associate lawyer","Senior associate","Supervising counsel","Practice lead","Partner","Managing partner","Firm chair"],"skill":3},{"name":"Resolution","ranks":["Claims lawyer","Settlement counsel","Negotiator","Resolution specialist","Mediator","Mediation partner","Resolution director"],"skill":1}],
 "workplace":"Civil chambers","boss":"Senior partner, incisive","clients":"Clients in civil disputes","rhythm":"Court mornings and drafting evenings","culture":"Client confidence is paramount","peers":["Witty advocate","Careful clerk","Calm mediator","Persistent researcher"],"perk":"Chambers library privileges.","retirement":"Your moot prize supports new advocates.","scene":"job",
 tasks:[
 ["Read judgments","Compare relevant reasoning","curiosity","A distinction mattered.","Precedent helped.","A point narrowed."],
 ["Draft terms","Reflect client priorities","smarts","Language softened.","A gap closed.","Talks resumed."],
 ["Prepare submissions","Organise disputed issues","happiness","Arguments sharpened.","Evidence aligned.","A claim narrowed."],
 ["Review conflicts","Check prospective matters","charisma","A conflict surfaced.","Clearance came.","A referral followed."],
 ["Index evidence","Trace exhibit references","energy","Dates aligned.","A document resurfaced.","The bundle shrank."],
 ["Host negotiations","Explore common ground","smarts","An offer emerged.","Positions shifted.","Costs fell."],
 ["Address court","Answer judicial questions","reputation","The point landed.","Time remained.","The record clarified."],
 ["Supervise files","Check procedural deadlines","happiness","Filings arrived.","Deadlines held.","Clients heard back."]],
 events:[
 ["A witness changes availability before hearing.","Review the timetable","Arrange remote attendance"],
 ["A client cannot understand a draft agreement.","Explain key terms","Hire an interpreter"],
 ["A judge commends a concise written argument.","Share drafting notes","Run a writing seminar"],
 ["A filing receipt carries the wrong matter number.","Contact the registry","Engage filing support"],
 ["A proposed settlement excludes a client priority.","Seek fresh instructions","Arrange facilitated talks"],
 ["A new client has ties to opposing counsel.","Run conflict checks","Seek independent guidance"],
 ["An expert report arrives after bundle preparation.","Review filing options","Hire bundle support"],
 ["A confidential document reaches the wrong team.","Activate incident procedures","Request privacy advice"],
 ["A hearing moves forward during leave.","Reassign preparation","Brief alternate counsel"],
 ["A client disputes the scope of fees.","Review engagement terms","Seek costs assessment"],
 ["A major trial conflicts with pro bono commitments.","Rebalance caseloads","Fund extra representation"],
 ["Partners disagree about accepting a sensitive brief.","Convene ethics discussion","Commission external opinion"]]
};
