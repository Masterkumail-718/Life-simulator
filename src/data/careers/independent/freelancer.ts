import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const freelancer:Profession={
 rules:{...professionRules.software,...jobRules.freelancer},
 skills:["Proposal writing","Remote delivery","Client retention","Contract management"],
 paths:[{"name":"Retainers","ranks":["Gig worker","Freelancer","Preferred vendor","Retained specialist","Independent partner"],"skill":2},{"name":"Contracts","ranks":["Solo supplier","Subcontractor","Project contractor","Contract lead","Agency owner"],"skill":3},{"name":"Remote","ranks":["Task assistant","Remote provider","Delivery specialist","Remote lead","Distributed director"],"skill":1}],
 "workplace":"Coworking desk","boss":"Anchor client, exacting","clients":"Small organisations","rhythm":"Prospecting between deadlines","culture":"Agree scope in writing","peers":["Practical bookkeeper","Flexible contractor","Helpful referrer","Wary reviewer"],"perk":"Choose your working location.","retirement":"Long-term clients refer work to your successor.","scene":"job",
 tasks:[
 ["Read briefs","Check deliverables","curiosity","Scope clarified.","A fit emerged.","Risks surfaced."],
 ["Package files","Label handoffs","smarts","Files opened.","Versions matched.","Feedback came."],
 ["Call clients","Check satisfaction","happiness","Renewals landed.","Trust grew.","Referrals arrived."],
 ["Price milestones","Estimate effort","charisma","Fees aligned.","Time held.","Margins improved."],
 ["Pitch projects","Explain relevant experience","energy","Shortlists grew.","Replies came.","Work landed."],
 ["Demo progress","Walk through drafts","smarts","Changes shrank.","Ideas aligned.","Approval came."],
 ["Offer retainers","Reserve recurring time","reputation","Income steadied.","Gaps closed.","Clients stayed."],
 ["Coordinate contractors","Define ownership","happiness","Tasks aligned.","Capacity grew.","Delivery held."]],
 events:[
 ["A brief omits the delivery format.","Confirm acceptance criteria","Prepare sample exports"],
 ["An invoice exceeds its payment date.","Send a reminder","Hire bookkeeping support"],
 ["A former client recommends your services.","Arrange introductions","Prepare a showcase"],
 ["A buyer requests endless revisions.","Refer to agreed scope","Arrange contract mediation"],
 ["Two milestones fall on one morning.","Agree staggered delivery","Hire approved help"],
 ["A prospect wants unpaid trial work.","Show prior samples","Produce a portfolio demo"],
 ["A client portal rejects your files.","Confirm supported formats","Purchase conversion tools"],
 ["A contract requests permanent availability.","Negotiate response windows","Hire backup support"],
 ["A regular customer cuts monthly hours.","Reopen prospecting","Buy directory placement"],
 ["An overseas project needs unusual invoicing.","Confirm billing requirements","Seek accounting advice"],
 ["A large proposal needs multiple disciplines.","Invite collaborators","Hire proposal support"],
 ["A retainer portfolio fills every weekday.","Limit new enquiries","Add subcontractor capacity"]]
};
