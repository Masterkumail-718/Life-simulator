import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const care_worker:Profession={
 rules:{...professionRules.software,...jobRules.care_worker},
 skills:["Personal support","Reminiscence","Independent living","Care coordination"],
 paths:[{"name":"Home care","ranks":["Home aide","Support worker","Key worker","Senior carer","Home mentor","Support lead","Home supervisor","Home care manager"],"skill":2},{"name":"Coordination","ranks":["Care assistant","Care worker","Shift buddy","Shift leader","House deputy","House manager","Area coordinator","Service manager"],"skill":3},{"name":"Activities","ranks":["Activity helper","Activity worker","Group facilitator","Activity planner","Wellbeing mentor","Programme lead","Wellbeing manager","Activities director"],"skill":1}],
 "workplace":"Supported living house","boss":"House manager, gentle","clients":"Residents needing everyday support","rhythm":"Breakfast visits and evening routines","culture":"Ask before helping","peers":["Kind key worker","Musical activity aide","Practical cook","Quiet night carer"],"perk":"Bring a hobby into paid activity time.","retirement":"Residents plant a rose outside the lounge for you.","scene":"job",
 tasks:[
 ["Offer breakfast choices","Respect morning preferences","curiosity","Tea came first.","A favourite returned.","Breakfast felt unhurried."],
 ["Share old photos","Invite a favourite memory","smarts","A story unfolded.","Friends joined in.","A name came back."],
 ["Plan an outing","Let residents choose","happiness","The park won.","A museum beckoned.","The bus trip delighted."],
 ["Arrange visits","Protect family time","charisma","A reunion happened.","Calls fit the day.","Privacy improved."],
 ["Check the lounge","Clear walking routes","energy","A rug moved.","Chairs became reachable.","The path widened."],
 ["Make a songbook","Collect familiar tunes","smarts","Voices joined.","Someone danced.","A chorus returned."],
 ["Support shopping","Practise a chosen routine","reputation","The list worked.","A resident led.","Confidence returned."],
 ["Review routines","Gather resident preferences","happiness","Later mornings helped.","Visitors stayed longer.","Residents felt heard."]],
 events:[
 ["A resident declines the planned activity.","Offer quiet time","Buy alternative craft materials"],
 ["A misplaced cardigan causes distress.","Check named laundry","Arrange a replacement"],
 ["A resident volunteers to teach knitting.","Organise a circle","Supply wool"],
 ["A visitor arrives during private care.","Agree a later visit","Prepare a visitor lounge"],
 ["A broken lift limits garden access.","Arrange accessible activities","Book accessible transport"],
 ["A resident wants familiar festival food.","Plan with the cook","Hire a guest cook"],
 ["A handover misses a preferred bedtime.","Ask the resident","Refresh preference booklets"],
 ["An outing loses its volunteer escort.","Adjust the trip","Book trained cover"],
 ["Residents ask for a pet visit.","Check preferences and policies","Arrange a therapy animal visit"],
 ["A rota change disrupts familiar support.","Restore regular pairings","Fund shadow shifts"],
 ["A family worries about a move between houses.","Plan introductory visits","Arrange transition support"],
 ["A new house needs resident-led routines.","Hold house meetings","Fund a resident council"]]
};
