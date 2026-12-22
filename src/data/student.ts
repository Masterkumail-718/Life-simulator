import {clubs} from './teenLife';
export const societies=[...clubs,['Campus press','creative','curiosity','the annual issue'],['Running','fitness_sport','fitness','the relay']] as const;
export const studentJobs=[['Library assistant','education'],['Gallery attendant','creative'],['Café server','performance'],['Pool attendant','fitness_sport']] as const;
export const d={
 housing:['Stay with family','Dorm','Share with roommates','Rent alone'],room:'Choose this year’s housing',traits:['Curious','Patient','Practical','Outgoing'],
 courses:['Foundations','Methods','Studio','Research','Practice','Ethics','Design','Seminar','Fieldwork','Analysis','Applications','Capstone'],
 year:'Year',term:'Term',focus:'Study focus',bond:'Bond',advice:'Office hours',grade:'Average',probation:'Academic probation · talk to a professor before your next exams.',
 people:'People and dating',meet:'Meet on campus',friends:'Meet through friends',time:'Spend time together',society:'Societies and teams',leave:'Leave society',
 funding:'Housing and funding',academics:'Courses',intern:'Apply for summer internship',accepted:'Your summer placement came with a reference.',declined:'No placement this year. Your application is ready for next time.',
 jobOff:'Stop working',drop:'Leave university',return:'Return to your studies',out:'You paused your degree.',back:'You resumed your degree.',switch:'Change major',
 exam:'Exam week',examChoices:['Cram and take on stress','Skip the exam and rest','Ask for help and spend energy'],
 result:'Term average',team:'Your group needs a project plan.',present:'The group is ready to present.',lead:'Coordinate the team',assist:'Support a teammate',
 win:'You earned a distinction at ',practice:'You took part in ',season:'Season',none:'Independent study',attend:'Attend class',miss:'Skip the next lectures',
 honest:'Submit your own work',copy:'Use the copied notes',caught:'The copied work was flagged.',escaped:'The shortcut went unnoticed.',
 talk:'Talk it through',rest:'Take a quiet evening',story:['After class','On the way home','Before lunch','At the end of the week'],
 labels:['GPA','Honours','ECTS','%'],honours:['Below pass','Third','Lower second','Upper second','First'],ects:['F','E','C','B','A'],
 noJob:'No student job',joined:'Joined',salary:'Monthly pay',foreign:'Exchange student',student:'Classmate',skip:'Attendance',balance:'Balance',
};
const situations=[
 ['home','You miss the sound of your street.|A family recipe brings back memories.|Everyone goes home for the break.'],
 ['failure','A mock exam comes back below pass.|Your lab assessment needs another try.|You freeze during a practice oral.'],
 ['professor','A favourite lecturer remembers your idea.|A mentor shares a reading list.|A tutor invites you to a seminar.'],
 ['burnout','You fall asleep over your notes.|Every deadline lands on Friday.|You have forgotten your last day off.'],
 ['money','A book bill surprises you.|A replacement laptop costs more than planned.|The rent increase arrives early.'],
 ['party','A party gets too loud and ends early.|A celebration leaves a mess in the hall.|A neighbour asks everyone to leave.'],
 ['win','Your project wins a prize.|Your essay is selected for publication.|Your team receives a standing ovation.'],
 ['cheating','Someone offers you an answer sheet.|A classmate shares a copied report.|An old answer key circulates.'],
 ['departure','A friend drops out.|A study partner leaves for work.|Your lab partner takes a year away.'],
 ['pressure','Your family questions your major.|A relative insists you switch fields.|Home calls turn into debates about work.'],
 ['change','Another department offers you a place.|A guest lecture makes you reconsider.|Your elective feels like a better fit.'],
 ['friend','A friend waits after a difficult class.|Your study group promises to stay in touch.|A classmate shares a family tradition.'],
 ['heart','A friend confides in you after a first heartbreak.|A break-up changes your social circle.|A friend asks how to say goodbye.'],
 ['family','A family emergency interrupts revision.|Someone back home needs help moving.|An unexpected repair worries your family.']
];
export const stories=situations.flatMap(([key,text])=>text.split('|').map(prompt=>({key,prompt})));

export const grad={
 title:'Graduation day',degree:'Degree',best:'Best course',friend:'Closest friend',highlight:'Society highlight',debt:'Debt left',higher:'Higher study',
 tracks:{bachelor:'Bachelor’s',master:'Master’s',phd:'PhD',medicine:'Clinical training',law:'Legal practice',education:'Teacher training'},
 classes:['Pass with support','Pass','Merit','Distinction','High distinction'],awarded:'You graduated in',summary:'Your qualification',
 };
