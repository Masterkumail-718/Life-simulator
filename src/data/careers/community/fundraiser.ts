import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const fundraiser:Profession={
 rules:{...professionRules.software,...jobRules.fundraiser},
 skills:["Donor research","Grant writing","Donor stewardship","Campaign leadership"],
 paths:[{"name":"Giving","ranks":["Appeals aide","Fundraiser","Donor officer","Major gifts officer","Giving lead","Patron manager","Giving head","Development director"],"skill":2},{"name":"Campaigns","ranks":["Campaign helper","Appeals officer","Campaign coordinator","Campaign lead","Appeals manager","Regional head","Campaign chief","Fundraising director"],"skill":3},{"name":"Grants","ranks":["Research aide","Grant assistant","Grant writer","Proposal specialist","Bid lead","Grants manager","Trusts head","Foundation director"],"skill":1}],
 "workplace":"Giving office","boss":"Development director, optimistic","clients":"Charitable donors","rhythm":"Thank-you calls before proposal deadlines","culture":"Respect donor intent","peers":["Warm caller","Critical evaluator","Organised treasurer","Creative event host"],"perk":"Fundraising conference bursary.","retirement":"Your final appeal establishes a legacy fund.","scene":"job",
 tasks:[
 ["Research trusts","Compare public criteria","curiosity","A match surfaced.","Deadlines aligned.","Scope narrowed."],
 ["Write proposals","Connect goals with costs","smarts","Reviewers understood.","Budgets matched.","Bids advanced."],
 ["Thank donors","Personalise acknowledgements","happiness","Replies came.","Trust grew.","Gifts renewed."],
 ["Launch appeals","Coordinate supporter messages","charisma","Pledges rose.","Partners shared.","Goals neared."],
 ["Review preferences","Confirm contact consent","energy","Records cleared.","Complaints fell.","Mail aligned."],
 ["Draft outcomes","Specify measurable benefits","smarts","Targets sharpened.","Evidence grew.","Panels agreed."],
 ["Host patrons","Discuss programme results","reputation","Questions flowed.","Gifts grew.","Support continued."],
 ["Lead pledge drives","Monitor promised funds","happiness","Collections improved.","Milestones passed.","Services expanded."]],
 events:[
 ["A donor requests anonymity.","Update recognition preferences","Reprint donor boards"],
 ["A funding form changes its word limit.","Tighten project wording","Hire bid editing"],
 ["A family offers matching donations.","Confirm match terms","Fund campaign materials"],
 ["A pledge arrives without allocation instructions.","Ask donor preferences","Arrange gift administration"],
 ["A trust rejects operating costs.","Review eligible expenses","Seek grant consultancy"],
 ["A supporter receives duplicate appeals.","Merge consent records","Commission list cleanup"],
 ["An auction item lacks valuation details.","Contact the contributor","Obtain appraisal"],
 ["A sponsor wants influence over beneficiaries.","Protect selection independence","Consult charity counsel"],
 ["A legacy gift includes complex restrictions.","Review donor intentions","Hire estate advice"],
 ["A gala sells fewer seats than expected.","Invite partner groups","Purchase local publicity"],
 ["A capital appeal exceeds its target.","Explain surplus options","Fund donor consultation"],
 ["A major benefactor requests a lasting memorial.","Consult programme leaders","Commission memorial designs"]]
};
