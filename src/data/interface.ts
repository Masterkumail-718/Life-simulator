export const tabs={career:'Career',money:'Money',life:'Life',people:'People',activities:'Activities'};
export const copy={me:'Me',energy:'Energy',planner:'Daily plan',settings:'Settings',fresh:'New',feed:'Life feed',next:'›',empty:'More options will appear as you grow.'};

export const meTabs=['Stats','Skills','Traits','Health','Life Log'];
export const phrases={child:'Growing up',rank:'Rank',income:'In',out:'Out',worth:'Net worth',free:'free hours',people:'people',cash:'Cash',pocket:'Pocket money',study:'Studying',job:'Looking for work',salary:'Monthly salary',busy:'Attention',born:'Born',retired:'Retired',group:['Play','Learn','Body','Social','Hobbies','Trips','Pets']};
export const titles:Record<string,string>={
 school:'School',quiz:'Quizzes',university:'University',job:'Current job',job_search:'Job search',skills:'Skills',businesses:'Businesses',higher_study:'Higher study',retirement:'Retirement',
 pocket:'Pocket money',budget:'Budget',savings:'Savings',debts:'Debts and loans',home:'Home and housing',vehicles:'Vehicles',properties:'Properties',lifestyle:'Lifestyle',investments:'Investments',taxes_pension:'Taxes and pension',
 family:'Family',partner:'Partner',friends:'Friends',children:'Children',classmates_colleagues:'Classmates and colleagues',family_tree:'Family tree',dating:'Dating',
 daily_plan:'Daily plan',play_toys:'Toys',play_games:'Games',study_focus:'Study focus',practice:'Practice',exercise:'Exercise',diet:'Diet',doctor:'See a doctor',habits:'Habits',social_hangout:'Spend time together',trips:'Explore',pets:'Pets',rest:'Rest',taste:'Taste',parents:'Parents'
};
export const notes:Record<string,string>={
 school:'See your grades and teachers',quiz:'Study a subject and answer questions',university:'Explore programmes and campus life',job_search:'Browse openings and apply',skills:'See your strengths and progress',businesses:'Start or manage a business',higher_study:'Review your next qualification',retirement:'Plan your pension and free time',
 budget:'Review this month’s spending',debts:'Review loans and borrowing options',home:'Choose where to live',vehicles:'Buy a car or check running costs',properties:'Buy, rent or sell property',lifestyle:'Choose your spending level',investments:'Track shares, funds and dividends',taxes_pension:'Review the monthly statement',
 family:'Visit relatives and see your bonds',partner:'Make time for one another',friends:'Catch up or ask for support',children:'Spend time with your children',classmates_colleagues:'Meet people from school or work',family_tree:'See your family across generations',dating:'Meet someone new',
 daily_plan:'Divide your day between work and play',play_toys:'Pick a favourite toy',play_games:'Choose a playful activity',study_focus:'Build your knowledge',practice:'Develop a skill',exercise:'Plan physical activity',diet:'Choose your eating habits',doctor:'Check symptoms and care options',habits:'Review routines and support',social_hangout:'Visit someone close',trips:'Discover your surroundings',pets:'Adopt or look after a pet',rest:'Recharge your energy',taste:'Try new flavours',parents:'Choose an activity together'
};

export const settingsCopy={theme:'Dark mode',modes:['System','Light','Dark'],credits:'Credits',team:'Life · Kumail',time:'Time',money:'Money',risk:'Risk',stress:'Stress',energy:'Energy'};
export const categoriesBySource:Record<string,string>={
 school:'school',quiz:'school',degree:'school',exam:'school',admission:'school',study:'school',job:'work',career:'work',work:'work',fame:'work',
 borrowing:'money',money:'money',investment:'money',trading:'money',debt:'money',funding:'money',housing:'home',property:'home',move:'home',
 family:'family',birth:'family',loss:'family',parent:'family',legacy:'family',wedding:'love',relationship:'love',divorce:'love',friend:'friends',social:'friends',
 health:'health',illness:'health',recovery:'health',activity:'fun',play:'fun',toy:'fun',travel:'travel',business:'business',economy:'world',world:'world'
};
export const newsKeys:Record<string,string>={life:'tab_life',school:'school',work:'job',money:'tab_money',home:'home',family:'family',love:'partner',friends:'friends',health:'health',fun:'tab_activities',travel:'trips',business:'businesses',world:'news'};
export const newsTitles:Record<string,string>={life:'Life',school:'School',work:'Work',money:'Money',home:'Home',family:'Family',love:'Love',friends:'Friends',health:'Health',fun:'Activities',travel:'Travel',business:'Business',world:'World'};
export function categoryFor(keys:string[]){for(const k of keys){const id=Object.keys(categoriesBySource).find(n=>k.toLowerCase().includes(n));if(id)return categoriesBySource[id]}return 'life'}
