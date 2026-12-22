export const stages=['met','dating','partner','engaged','married','ended'] as const;
export type Stage=typeof stages[number];
export const transitions:Record<Stage,Stage[]>={met:['dating','ended'],dating:['partner','ended'],partner:['engaged','ended'],engaged:['married','ended'],married:['ended'],ended:[]};
export const orientations=['Different gender','Same gender','More than one gender','Romantic connection without a gender preference'];
export const r={
 title:'Relationships',meet:'Meet someone',love:'Partner',history:'Relationship history',orientation:'Attraction',discover:'You have a clearer sense of who you feel drawn to.',noticed:'You notice who makes you feel at ease.',
 familyReactions:['Your family listens and gives you time.','A relative asks how to support you.','Someone close reminds you that you belong.'],
 traits:['Thoughtful','Curious','Reserved','Adventurous','Practical','Affectionate'],values:['Stability','Adventure','Community','Creativity'],
 moods:['Calm','Hopeful','Tired','Worried'],needs:['A little time together','A listening ear','Help with a busy day','Some quiet time'],
 stages:{met:'Getting acquainted',dating:'Dating',partner:'Committed partners',engaged:'Engaged',married:'Married',ended:'Ended'},
 routes:{school:'Meet at school',campus:'Meet at university',work:'Meet at work',friends:'Meet through friends',app:'Dating event',family:'Family introduction',chance:'Neighbourhood or hobby meetup'},
 actions:{time:'Spend time',talk:'Talk',gift:'Give a gift',help:'Help out',argue:'Argue',sorry:'Apologise',family:'Meet family',date:'Date night',together:'Family time',plan:'Plan together'},
 intro:'Would you like to get to know each other?',accept:'Accept introduction',later:'Ask for more time',no:'Decline',respect:'Your family respects your choice.',wait:'Your family gives you space to decide.',
 missed:'No mutual match this month. Take your time.',unavailable:'There is no mutual spark. You part on friendly terms.',cost:'You need more cash for this.',
 more:'Ask for more',end:'End relationship',trusted:'You both want to be partners.',first:'You both agreed to a first date.',slow:'They would like more time.',apart:'You chose to part ways.',left:'Your partner decided to move on.',apartAge:'You agreed to pause dating as your lives changed.',
 age:'Age',bond:'Bond',trust:'Trust',mood:'Mood',need:'Needs',month:'Monthly action',continue:'Continue',back:'Back to life',listen:'Listen and make time',space:'Offer space',
 remembering:'You picked up your earlier relationship.',dating:'A quiet first date leaves you both smiling.',support:'They want to talk about something on their mind.',single:'No current partner',family:'Family',laws:'In-laws',parent:'Parent',sibling:'Sibling',closed:'You can meet someone else when you feel ready.'
};
