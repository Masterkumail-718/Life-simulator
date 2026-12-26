import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const fraudster:Profession={
 rules:{...professionRules.software,...jobRules.fraudster},
 skills:["Financial accountability","Restitution planning","Disclosure","Partnership conflict"],
 paths:[{"name":"Disclosure","ranks":["Office recruit","False claimant","Fraudster","Named suspect","Respondent","State witness","Reform advocate"],"skill":2},{"name":"Partnership","ranks":["Junior associate","Venture associate","Partner","Senior partner","Promoter","Figurehead","Disgraced founder"],"skill":3},{"name":"Repayment","ranks":["Debtor","Claim respondent","Restitution participant","Repayment organiser","Settlement delegate","Reparation speaker","Ethics lecturer"],"skill":1}],
 "workplace":"Discredited venture office","boss":"Promoter, extravagant","clients":"Misled investors","rhythm":"Audits interrupt lavish meetings","culture":"Paper wealth creates real victims","peers":["Rival promoter","Disillusioned partner","Wary clerk","Independent examiner"],"perk":"A chance to testify at a public inquiry.","retirement":"Your former venture becomes an ethics case study.","scene":"job",
 tasks:[
 ["Admit losses","Acknowledge missing funds","curiosity","Claims surfaced.","Truth mattered.","Denial ended."],
 ["Review repayments","List verified obligations","smarts","Debt clarified.","Goals emerged.","Payments resumed."],
 ["Correct statements","Withdraw deceptive reports","happiness","Totals changed.","Warnings spread.","Readers understood."],
 ["Challenge partners","Reject false assurances","charisma","Tempers rose.","A partner left.","Claims stopped."],
 ["Hear investors","Consider lost savings","energy","Pride fell.","Stories hurt.","Resolve grew."],
 ["Attend settlement","Discuss verified claims","smarts","Terms formed.","Voices softened.","Losses acknowledged."],
 ["Provide evidence","Support independent review","reputation","Records cleared.","Facts emerged.","Questions narrowed."],
 ["Close the venture","Withdraw from management","happiness","Meetings ended.","Pressure eased.","Authority passed."]],
 events:[
 ["An investor asks about missing dividends.","Acknowledge the shortfall","Return available funds"],
 ["A clerk refuses misleading paperwork.","Support the refusal","Fund independent advice"],
 ["A former partner invites full disclosure.","Agree to cooperate","Arrange representation"],
 ["A promotional award rests on false numbers.","Return the award","Publish corrected notices"],
 ["A rival blames a junior employee.","Correct the accusation","Support independent inquiry"],
 ["A pension fund reports heavy losses.","Attend the hearing","Contribute compensation"],
 ["An auditor questions your public claims.","Withdraw inaccurate claims","Commission verified figures"],
 ["A civil claim threatens the venture.","Cooperate with proceedings","Hire civil counsel"],
 ["A partner requests another false announcement.","Decline the request","Arrange a resignation review"],
 ["A repayment agreement needs revision.","Report changed circumstances","Pay additional restitution"],
 ["A receiver requests leadership records.","Provide requested information","Fund records assistance"],
 ["A public inquiry invites final testimony.","Explain the harm","Support financial education"]]
};
