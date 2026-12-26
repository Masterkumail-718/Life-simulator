import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const youth_worker:Profession={
 rules:{...professionRules.software,...jobRules.youth_worker},
 skills:["Youth engagement","Creative activities","Youth mentoring","Safeguarding coordination"],
 paths:[{"name":"Mentoring","ranks":["Youth aide","Youth worker","Key mentor","Senior mentor","Mentoring lead","Youth adviser"],"skill":2},{"name":"Leadership","ranks":["Club helper","Club worker","Session lead","Centre manager","Area head","Youth director"],"skill":3},{"name":"Arts","ranks":["Activity aide","Workshop assistant","Arts worker","Project facilitator","Arts lead","Programme producer"],"skill":1}],
 "workplace":"Youth clubhouse","boss":"Centre lead, approachable","clients":"Young people","rhythm":"After-school drop-ins and weekend groups","culture":"Young voices shape activities","peers":["Energetic sports aide","Creative artist","Patient mentor","Watchful safeguarding lead"],"perk":"Paid youth leadership training.","retirement":"Former members return to run the club.","scene":"job",
 tasks:[
 ["Welcome members","Learn chosen interests","curiosity","Names stuck.","Shyness eased.","Friends met."],
 ["Run crafts","Offer creative choices","smarts","Colours spread.","Projects grew.","Smiles returned."],
 ["Discuss goals","Support realistic steps","happiness","Plans formed.","Hope grew.","Choices opened."],
 ["Review attendance","Check safe collection","charisma","Records aligned.","Families replied.","Safety held."],
 ["Ask for feedback","Invite anonymous ideas","energy","Voices emerged.","Games changed.","Turnout rose."],
 ["Stage performances","Share backstage roles","smarts","Confidence grew.","Applause rose.","Teams bonded."],
 ["Coach youth leaders","Practise decision making","reputation","Members led.","Ideas flourished.","Trust deepened."],
 ["Plan camps","Review supervision needs","happiness","Permissions cleared.","Roles aligned.","Activities opened."]],
 events:[
 ["A new member sits alone.","Offer a gentle welcome","Provide cooperative games"],
 ["A craft session lacks supplies.","Adapt existing materials","Buy art packs"],
 ["Members propose a talent night.","Organise supervised rehearsals","Hire stage equipment"],
 ["A collection arrangement changes unexpectedly.","Verify approved contacts","Arrange supervised waiting"],
 ["A member reports bullying at the club.","Follow safeguarding policy","Arrange qualified support"],
 ["A photo permission is withdrawn.","Remove affected pictures","Print revised displays"],
 ["A volunteer lacks required youth checks.","Restrict duties pending clearance","Arrange formal checks"],
 ["A trip route excludes a wheelchair user.","Choose an inclusive route","Hire accessible coaches"],
 ["Members want a quiet homework corner.","Dedicate a study table","Buy reading lamps"],
 ["A weekend camp loses a supervisor.","Reduce group capacity","Hire screened staff"],
 ["A youth board requests real spending power.","Offer supervised budgeting","Fund youth-led projects"],
 ["A growing club outgrows safe room limits.","Divide meeting times","Lease additional facilities"]]
};
