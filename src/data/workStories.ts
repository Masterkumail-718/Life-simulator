import {famous} from './careers';
import {work as c} from '../config';
const fieldLines=[
 'A prototype fails its first demonstration.|A design review brings a surprising suggestion.|A research team invites you to present.',
 'A worried family needs a patient explanation.|A shift change leaves the team short.|A former patient sends a thank-you card.',
 'A client challenges your figures.|A contract deadline moves forward.|A junior colleague questions an assumption.',
 'A commission comes with an unusual brief.|A critic singles out your work.|An exhibition offers a last-minute space.',
 'A public meeting runs late.|A new policy divides your department.|A visitor praises your patience.',
 'A delivery delays the project.|An apprentice asks to shadow you.|A safety inspection interrupts the shift.',
 'An unexpected rush fills the queue.|A regular customer brings a gift.|A supplier changes the delivery date.',
 'Bad weather disrupts the schedule.|A training exercise runs over time.|A passenger thanks your team.',
 'A performance draws a bigger crowd.|A coach offers a difficult critique.|A sponsor wants an extra appearance.',
 'A client asks for another revision.|Two bookings overlap.|A former client recommends you.',
 'A neighbour needs a listening ear.|A local fundraiser falls short.|A community meal brings new faces.',
 'A friend questions the path you chose.|Guilt follows you home.|Someone you trust urges you to leave.'
];
const shared=[
 ['boss','Your manager criticises you in front of the team.|Your boss changes direction after you finish.'],
 ['deadline','A deadline moves up a week.|Two urgent requests compete for your evening.'],
 ['scare','A budget meeting sparks layoff rumours.|A nearby office closes without warning.'],
 ['headhunter','A headhunter asks about your plans.|A recruiter leaves a message.'],
 ['credit','Someone claims your idea.|Your name disappears from a project report.'],
 ['win','Your team wins an important award.|Your work gets a standing ovation.'],
 ['burnout','You struggle to switch off after work.|A full weekend barely restores your energy.'],
 ['mistake','A mistake slips through your review.|You send the wrong draft to a meeting.'],
 ['mentor','A mentor offers a regular meeting.|An experienced colleague offers coaching.'],
 ['scandal','Your employer faces public criticism.|A workplace dispute makes the news.'],
 ['injury','A workplace accident leaves you sore.|A strain makes your usual duties difficult.'],
 ['transfer','A new office abroad needs help.|An overseas assignment opens up.'],
 ['pay','Your pay review has been delayed.|Two similar roles carry different salaries.']
];
export const stories=[...fieldLines.flatMap((text,group)=>text.split('|').map((prompt,i)=>({
 key:'field',group,prompt,age:i===2?c.event.senior:c.age,rank:i}))),
 ...shared.flatMap(([key,text])=>text.split('|').map(prompt=>({key,prompt,group:-1,age:c.age,rank:0}))),
 ...famous.flatMap(role=>['viral','scandal','burnout'].map((key,i)=>({key,group:-1,role,age:c.age,rank:0,
 prompt:role+' · '+['A clip goes viral overnight.','An old post provokes a backlash.','Constant public attention wears you down.'][i]})))];
export const w={
 returnJob:'You joined a new team as',review:'Your manager recognised your work',tenure:'Months in this role',reportsTo:'Reporting to',
 boss:'Manager',peer:'Colleague',friend:'Friend',rival:'Rival',traits:['Patient','Ambitious','Reserved','Practical','Outgoing','Direct'],
 chat:'Get to know',date:'Notice a crush',break:'Part ways',rivalry:'A disagreement has strained your working relationship.',
 help:'Ask the team for support',rest:'Take time to regroup',accept:'Accept the transfer',decline:'Stay here',talk:'Take the call',ignore:'Decline politely',
 visa:'The visa was not approved.',abroad:'Overseas office',resolve:'Discuss it privately',dispute:'Request a salary review',recover:'Take recovery time',
 heat:'Heat',record:'Criminal record',sentence:'You were caught and sentenced.',release:'Your sentence ended. You can look for work again.',
 prison:'Time remaining',months:'months',fame:'Fame',gig:'Freelance income',media:'Audience income',bond:'Bond',raise:'Salary adjustment',
 prisonLines:['A letter from home brightens your week.','You spend an afternoon reading.','A quiet routine helps the days pass.','You write down plans for release.'],
 actions:'Choose one work action',idle:'No action selected',applied:'Interview completed',title:'At work',current:'Current position',team:'People at work',
 criminal:'Illegal work',found:'Another opening is available.',offer:'A new role is available.',work:'Work',local:'Local team',intro:'Meet your colleagues',recruit:'Recruiter',
};

