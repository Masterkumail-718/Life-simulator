import {professionRules,jobRules} from '../../../config';
import type {Profession} from '../../professions';
export const streamer:Profession={
 rules:{...professionRules.software,...jobRules.streamer},
 skills:["Live commentary","Chat moderation","Broadcast production","Channel strategy"],
 paths:[{"name":"Production","ranks":["Live beginner","Regular streamer","Featured streamer","Show host","Live producer","Broadcast partner"],"skill":2},{"name":"Strategy","ranks":["Channel aide","Channel host","Community lead","Channel manager","Network partner","Network owner"],"skill":3},{"name":"Community","ranks":["Chat helper","Moderator","Senior moderator","Moderation lead","Safety manager","Community director"],"skill":1}],
 "workplace":"Home broadcast desk","boss":"Channel producer, responsive","clients":"Live viewers","rhythm":"Evening streams and morning recaps","culture":"Protect chat boundaries","peers":["Vigilant moderator","Funny cohost","Precise clipper","Quiet technician"],"perk":"Subscriber-funded studio upgrades.","retirement":"Old viewers host a farewell stream.","scene":"job",
 tasks:[
 ["Narrate play","Explain live choices","curiosity","Viewers followed.","Questions rose.","Clips spread."],
 ["Review chat","Apply community rules","smarts","Noise fell.","Newcomers stayed.","Trust grew."],
 ["Test overlays","Check live readability","happiness","Text cleared.","Frames aligned.","Alerts softened."],
 ["Schedule streams","Compare viewer hours","charisma","Attendance grew.","Rest improved.","Regulars returned."],
 ["Practise banter","Respond to comments","energy","Chat laughed.","Stories grew.","Silence faded."],
 ["Train moderators","Discuss boundary cases","smarts","Decisions aligned.","Reports eased.","Support improved."],
 ["Produce a live show","Coordinate guests","reputation","Cues landed.","Viewership peaked.","Subscribers joined."],
 ["Plan collaborations","Match channel audiences","happiness","Fans crossed.","Hosts connected.","Reach widened."]],
 events:[
 ["A microphone echoes during stream.","Pause for checks","Replace faulty audio gear"],
 ["A viewer shares private details in chat.","Remove exposed information","Arrange safety support"],
 ["A subscriber creates a community badge.","Request usage permission","Commission badge variants"],
 ["A guest disconnects during live questions.","Switch to solo discussion","Arrange rescheduling support"],
 ["A chat dispute overwhelms one moderator.","Slow the conversation","Hire extra moderation"],
 ["A marathon stream clashes with sleep.","Shorten broadcast hours","Book cohost cover"],
 ["A sponsor asks for unclear disclosure.","Insist on clear labels","Seek advertising advice"],
 ["A caption delay frustrates viewers.","Pause between segments","Fund live captioning"],
 ["A charity stream exceeds donation goals.","Thank contributors","Extend event production"],
 ["A collaboration attracts hostile chat.","Coordinate moderation teams","Contract safety specialists"],
 ["A platform change cuts viewer notifications.","Publish consistent schedules","Fund community updates"],
 ["A network offers exclusive live rights.","Review creator commitments","Hire contract counsel"]]
};
