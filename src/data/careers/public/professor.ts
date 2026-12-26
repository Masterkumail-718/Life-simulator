import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const professor:Profession={
 rules:{...professionRules.software,...jobRules.professor},
 skills:["Seminar facilitation","Peer review","Scholarship","Academic governance"],
 paths:[{"name":"Scholarship","ranks":["Teaching associate","Lecturer","Assistant professor","Associate professor","Professor","Endowed chair"],"skill":2},{"name":"Governance","ranks":["Faculty tutor","Course convenor","Programme head","Department chair","Associate dean","Dean"],"skill":3},{"name":"Publishing","ranks":["Academic reader","Review editor","Journal editor","Senior editor","Series editor","Editorial chair"],"skill":1}],
 "workplace":"University faculty","boss":"Dean, analytical","clients":"Undergraduates and doctoral candidates","rhythm":"Lectures around research blocks","culture":"Defend academic freedom","peers":["Curious lecturer","Rigorous reviewer","Generous archivist","Practical administrator"],"perk":"Sabbatical research term.","retirement":"The faculty establishes an annual lecture in your honour.","scene":"job",
 tasks:[
 ["Lead seminars","Compare interpretations","curiosity","Debate grew.","Questions deepened.","Readings clicked."],
 ["Referee papers","Check arguments","smarts","A gap emerged.","Evidence held.","Revision helped."],
 ["Draft a chapter","Connect scholarly debates","happiness","A thesis formed.","Sources converged.","An argument sharpened."],
 ["Chair faculty","Set committee priorities","charisma","Motions passed.","Minutes clarified.","Workloads eased."],
 ["Hold office hours","Discuss dissertation plans","energy","Scope narrowed.","Students relaxed.","Proposals grew."],
 ["Edit abstracts","Clarify contributions","smarts","Reviewers understood.","Titles improved.","Word counts fell."],
 ["Supervise research","Interrogate assumptions","reputation","Methods strengthened.","Findings deepened.","A defence succeeded."],
 ["Renew programmes","Map module outcomes","happiness","Modules aligned.","Overlap faded.","Choices expanded."]],
 events:[
 ["A lecture hall fills beyond capacity.","Repeat the lecture","Book overflow space"],
 ["A reading list includes unavailable texts.","Find open alternatives","Purchase library licences"],
 ["A student wins a conference invitation.","Coach the talk","Fund travel bursaries"],
 ["A reviewer recognises an anonymous author.","Arrange recusal","Commission another review"],
 ["A dissertation lacks research approval.","Pause pending clearance","Arrange ethics training"],
 ["A seminar clashes with fieldwork.","Offer another session","Hire teaching cover"],
 ["An archive restricts access before submission.","Revise the chapter","Purchase authorised copies"],
 ["A doctoral candidate requests another supervisor.","Coordinate a transition","Arrange joint supervision"],
 ["A journal discovers a citation error.","Publish a correction","Fund bibliographic review"],
 ["A grant panel questions research impact.","Explain public benefits","Commission impact evaluation"],
 ["A department merger threatens niche courses.","Propose shared modules","Fund visiting lecturers"],
 ["A senate vote could change tenure criteria.","Present faculty concerns","Seek governance advice"]]
};
