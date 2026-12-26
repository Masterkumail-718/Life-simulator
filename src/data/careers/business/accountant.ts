import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const accountant:Profession={
 rules:{...professionRules.software,...jobRules.accountant},
 skills:["Ledger control","Costing","Financial reporting","Audit planning"],
 paths:[{"name":"Reporting","ranks":["Accounts assistant","Accountant","Senior accountant","Controller","Chief accounting officer"],"skill":2},{"name":"Assurance","ranks":["Audit junior","Audit associate","Audit senior","Audit manager","Audit partner"],"skill":3},{"name":"Costing","ranks":["Cost clerk","Cost accountant","Plant analyst","Cost controller","Cost director"],"skill":1}],
 "workplace":"Accounts practice","boss":"Partner, scrupulous","clients":"Family businesses","rhythm":"Client mornings and month-end closes","culture":"Document every adjustment","peers":["Tidy bookkeeper","Curious auditor","Blunt controller","Patient payroll clerk"],"perk":"Study leave during exam season.","retirement":"Your first client brings the original ledger to your farewell.","scene":"job",
 tasks:[
 ["Match receipts","Trace cash entries","curiosity","The till balanced.","A duplicate surfaced.","A refund matched."],
 ["Allocate overheads","Compare cost drivers","smarts","Waste became visible.","Margins shifted.","A quote improved."],
 ["Close a period","Review cutoffs","happiness","Accruals matched.","Revenue moved back.","The close held."],
 ["Scope an audit","Identify material balances","charisma","Sampling narrowed.","A risk stood out.","Partners agreed."],
 ["Reconcile accounts","Check outstanding items","energy","A deposit cleared.","Fees were found.","The books tied."],
 ["Explain variances","Compare actual spending","smarts","Overtime explained it.","Freight rose.","Waste fell."],
 ["Consolidate reports","Remove internal transfers","reputation","Sales reconciled.","Balances cancelled.","Totals aligned."],
 ["Review assurance files","Check evidence quality","happiness","A gap closed.","Signoff followed.","Testing held."]],
 events:[
 ["A cash receipt lacks a date.","Trace the deposit","Order bank copies"],
 ["A supplier sends two identical invoices.","Confirm the reference","Buy document matching"],
 ["A retailer brings immaculate books early.","Fast-track review","Offer a reporting workshop"],
 ["A prepaid lease distorts monthly expenses.","Review allocation","Request technical advice"],
 ["A stock count differs from the ledger.","Reconcile movements","Arrange a recount"],
 ["A director wants premature revenue recognition.","Document objections","Seek ethics review"],
 ["A payroll report misses holiday accruals.","Recompute balances","Fund payroll support"],
 ["A factory changes its overhead basis.","Compare both methods","Commission costing advice"],
 ["A merger brings different closing dates.","Align reporting periods","Hire consolidation help"],
 ["An auditor challenges asset lives.","Review usage records","Order an appraisal"],
 ["A client requests assurance despite a conflict.","Decline the engagement","Arrange independent referral"],
 ["A reporting deadline collides with a system change.","Stage the close","Contract temporary accountants"]]
};
