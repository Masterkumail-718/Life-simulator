import {teens as c} from '../config';
const {early,mid,driving}=c.social;
export const licenceAge=(country:string)=>['US','CA','NZ'].includes(country)?early:['GB','IE','IL'].includes(country)?mid:driving;
export const sports=(country:string)=>['PK','IN','BD','LK'].includes(country)?'Cricket':['US','PH'].includes(country)?'Basketball':['JP','KR'].includes(country)?'Baseball':'Football';
export const clubs=[
 ['Sport','fitness_sport','fitness','the last match'],['Drama','performance','charisma','opening night'],
 ['Debate','education','smarts','the final rebuttal'],['Band','performance','charisma','the winter concert'],
 ['Art','creative','curiosity','the gallery show'],['Robotics','education','smarts','the robot trial'],
 ['Chess','education','smarts','the tournament'],['Volunteering','performance','reputation','the neighbourhood drive']
] as const;
export const jobs=['Help at a café','Shelve books','Walk dogs','Tutor younger pupils'];
export const circles=['Makers','Athletes','Performers','Scholars'];
export const words={
 clubs:'Clubs and teams',leave:'Leave club',join:'Try out',joined:'You made the team',declined:'No space this time. Try again next month.',
 season:'Season highlight',won:'You earned a special mention at ',learned:'Your practice showed at ',none:'No club season yet',
 circle:'Friend group',pop:'Popularity',money:'Pocket money',job:'After school work',quit:'Leave job',first:'First date',heart:'First heartbreak',
 notice:'Notice a crush',talk:'Talk after school',ask:'Ask out',end:'Break up',steady:'Go steady',rejected:'They prefer to stay friends. You respect their answer.',
 date:'You share a snack on a park bench. Neither of you wants the walk home to end.',
 family:['Your family asks how it went.','Your family reminds you to make time for each other and school.'],
 ache:'You part kindly. It still hurts. A friend stays with you on the walk home.',
 stages:['Crush','Dating','Steady','Parted'],meet:'A new crush',friends:'You spent time together',goodbye:'You decided to go your separate ways.',
 graduate:'Graduation day',finish:'School years',best:'Best subject',closest:'Closest friend',independent:'You found your own way',
 help:'A school counsellor offers a check-up. Would you like to talk about how you learn?',accept:'Have the check-up',later:'Maybe later',
 means:'What this means',support:'Ask for extra exam time',quiet:'Plan quiet study breaks',decline:'Decide later',
 diagnosis:{adhd:'ADHD · Short tasks can help you direct your attention.',autistic:'Autism · Predictable routines can help you feel ready.',
 ocd:'OCD · Support is available for intrusive thoughts and urges.',sensorySensitive:'Sensory sensitivity · A quiet space can help you focus.',typical:''},
 log:['You chose','You decided to','Your next step was to','You made time to'],
 };
export const socialRows=[
 ['bullying','Someone keeps mocking your accent.','Tell a trusted adult','Stay with friends'],
 ['witness','A classmate is being pushed out of the lunch line.','Get help','Invite them to sit with you'],
 ['repair','You joined a joke that hurt someone.','Apologise openly','Check in privately'],
 ['pressure','Friends dare you to sneak out.','Say no','Suggest a movie instead'],
 ['rumour','A rumour spreads about your friend.','Correct it','Offer a quiet ear'],
 ['fight','Your closest friend says you never listen.','Hear them out','Take time to cool off'],
 ['project','The group project is a week behind.','Organise a catch-up','Do your part alone'],
 ['friend','A friend saves you a seat every morning.','Make a best friend','Include the whole table']
];
const groups=[
 ['family','Talk it through','Take a breather','A curfew argument spills into breakfast.|Chores interrupt your practice.|A relative reads your private notes.|Your family disagrees about your plans.'],
 ['move','Meet the neighbours','Call an old friend','Your family moves across town.|Unpacked boxes surround your desk.|A new bus route cuts through a park.|Your old street feels different now.'],
 ['money','Save it','Share a treat','You get pocket money for errands.|A neighbour pays for plant care.|You sell an old book.|A relative sends a small gift.'],
 ['talent','Practise with others','Experiment alone','You pick out a tune by ear.|Your first sketch draws a crowd.|A puzzle takes over your weekend.|Someone asks you to design a poster.'],
 ['failure','Ask for feedback','Start again quietly','Your first big audition falls flat.|A contest entry misses the deadline.|Your invention breaks on stage.|A prize goes to someone else.'],
 ['growth','Talk to family','Adjust your routine','Your shoes suddenly pinch.|Your sleeves barely reach your wrists.|A growth spurt changes your balance.|Your reflection looks older.'],
 ['injury','Get help','Rest with family','You twist an ankle on the stairs.|A blister interrupts practice.|You scrape a knee cycling.|Your wrist aches after a fall.'],
 ['sleep','Put the phone away','Try a slower morning','Late messages keep you awake.|A noisy night leaves you tired.|You wake before dawn again.|Tomorrow’s plans keep you up.'],
 ['kindness','Pass it on','Keep a little aside','A community prize brings a windfall.|A stranger pays your fare.|A surprise bursary arrives.|A neighbour gives you a bicycle.'],
 ['work','Look for work','Keep evenings free','A café posts a weekend vacancy.|The library needs help.|A neighbour needs a dog walker.|A younger pupil asks for tutoring.']
];
export const stories=[...socialRows,...groups.flatMap(([key,a,b,lines])=>lines.split('|').map(line=>[key,line,a,b])),
 ['licence','You can apply for a driving licence.','Complete driving lessons and the test','Wait a year']]
 .map(([key,prompt,a,b],id)=>({key,prompt,a,b,id,age:key==='work'?c.senior:c.start}));
