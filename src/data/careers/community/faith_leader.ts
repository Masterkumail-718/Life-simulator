import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const faith_leader:Profession={
 rules:{...professionRules.software,...jobRules.faith_leader},
 skills:["Sacred study","Interfaith dialogue","Spiritual teaching","Congregational leadership"],
 paths:[{"name":"Teaching","ranks":["Study helper","Reader","Teacher","Senior teacher","Spiritual mentor"],"skill":2},{"name":"Leadership","ranks":["Gathering aide","Assistant leader","Faith leader","Senior leader","Council elder"],"skill":3},{"name":"Dialogue","ranks":["Forum aide","Faith liaison","Dialogue facilitator","Interfaith lead","Peace advocate"],"skill":1}],
 "workplace":"Worship hall","boss":"Elder, reflective","clients":"Congregants","rhythm":"Gatherings and pastoral visits","culture":"Respect individual belief","peers":["Gentle reader","Lively musician","Patient elder","Quiet steward"],"perk":"Annual retreat leave.","retirement":"Your reflections remain in the community library.","scene":"job",
 tasks:[
 ["Study readings","Compare commentaries","curiosity","Context grew.","Questions formed.","Meaning deepened."],
 ["Meet neighbours","Share traditions","smarts","Respect grew.","Fears eased.","Friendships formed."],
 ["Offer reflections","Connect values to life","happiness","Listeners paused.","Stories flowed.","Hope returned."],
 ["Lead gatherings","Invite participation","charisma","Voices joined.","Visitors stayed.","Silence settled."],
 ["Prepare readings","Check historical context","energy","Details emerged.","Themes linked.","Clarity grew."],
 ["Host dialogue","Hear differing beliefs","smarts","Trust grew.","Assumptions shifted.","Guests returned."],
 ["Teach values","Explore ethical choices","reputation","Debate opened.","Compassion grew.","Lessons stuck."],
 ["Guide elders","Discuss common needs","happiness","Care widened.","Priorities aligned.","Service grew."]],
 events:[
 ["A newcomer feels unsure during worship.","Explain participation choices","Print welcome guides"],
 ["A reading lacks an accessible version.","Read aloud","Order large type"],
 ["A neighbouring group invites shared service.","Plan a joint visit","Fund communal meals"],
 ["A ceremony overlaps another observance.","Discuss timing","Reserve another space"],
 ["A bereaved member requests quiet support.","Offer a listening visit","Arrange grief support"],
 ["A family prefers a different tradition.","Respect their wishes","Arrange visiting leadership"],
 ["A community meal needs dietary accommodations.","Review dietary needs","Hire inclusive catering"],
 ["A gathering attracts unexpected visitors.","Organise overflow seating","Rent additional space"],
 ["Two elders disagree about teaching priorities.","Host reflective dialogue","Invite a facilitator"],
 ["A heritage celebration needs translation.","Recruit bilingual readers","Fund simultaneous interpretation"],
 ["A council requests youth representation.","Invite young delegates","Support youth travel"],
 ["A congregation debates leadership succession.","Consult all members","Arrange transition guidance"]]
};
