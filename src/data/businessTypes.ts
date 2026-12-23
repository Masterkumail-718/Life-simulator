import {venture as c} from '../config';
export const groups=['Food and retail','Services and trades','Tech and creative','Large industries'];
const names=['Cafe','Restaurant','Grocery shop','Clothing shop','Salon','Repair workshop','Cleaning service','Tutoring centre','App studio','Design agency','Online shop','Game studio','Factory','Farm','Real estate agency','Import and export firm'];
const skills=['performance','education','creative','fitness_sport'] as const;
export const businessTypes=names.map((name,i)=>{
 const group=Math.floor(i/c.split),scale=1+i%c.split*c.step;
 return {name,group,start:c.start[group]*scale,fixed:c.fixed[group]*scale,demand:c.demand[group]*scale,margin:c.margin[group],slots:c.slots[group],risk:c.risk[group]*scale,supply:c.supply[group],skill:skills[group]};
});
export const b={
 title:'Businesses',start:'Start a business',founder:'Founder',tiers:['Town','City','Metropolis'],fund:['Own cash','Bank loan','Investors'],prefix:['Willow','Sunrise','Copper','North','Blue','Bright','Meadow','Cloud','Oak','Pearl'],
 staff:['Ari','Jae','Sam','Kim','Neel','Maya','Alex','Bo','Lee','Kai','Rae','Noor'],traits:['Patient','Curious','Precise','Friendly'],
 back:'Back',open:'Open',cost:'Startup cost',wait:'Months to open',name:'Business name',denied:'Funding unavailable. Check your cash and credit.',started:'Opened a new venture',money:'Cash',profit:'Profit',sales:'Sales',rent:'Rent',power:'Utilities',pay:'Wages',stock:'Supply',goods:'Supplies',debt:'Bank balance owed',payment:'Payment',rep:'Reputation',mood:'Satisfaction',alerts:'Alerts',staffIssue:'Staff trouble',poor:'Low cash',angry:'Unhappy customers',empty:'Low stock',
 price:'Price',hire:'Hire',manager:'Appoint manager',systems:'Upgrade systems',ads:'Marketing',restock:'Restock',expand:'Expand',loan:'Borrow',draw:'Owner draw',sell:'Sell',share:'Investor share',payout:'Investor payout',team:'Staff',stats:'Skill / loyalty / performance',responses:['Warn','Coach','Fire','Promote','Ignore'],issues:['Plans to quit','Poor performance','Missing stock','Fraud concern','Costly mistake','Personal drama','Favouritism','Staff conflict','Missed duties'],quit:'A staff member left',fail:['The doors closed. Outstanding debts followed you home.','The last shift ended in bankruptcy.','The business closed after running out of cash.'],sold:'Sold the business',hours:'Hours per day',level:'Locations',auto:'Systems',inject:'Add cash',veto:'Investors want a stronger offer.',invest:'Accept a bigger investor stake for cash',partner:'Take the partnership offer',trend:['↘','→','↗']
};
const general=['Rent increased','A review went viral','A supplier failed','An inspection slowed work','A big order arrived','A competitor opened','A star employee left','Investors want a larger stake','A robbery scare disrupted trade','A flood damaged equipment','A partnership offer arrived','A buyer made an offer','Sales hit a low','A record month','Local demand grew','A competitor closed'];
const stories=[
 'A fresh menu|A lunch rush|A late delivery|A sold-out weekend|A freezer fault|A food fair|A packaging shortage|A local award|A seasonal queue',
 'A repeat client|A booking surge|A tool broke|A referral|A cancellation|A glowing testimonial|A missed appointment|A training day|A new contract',
 'A new release|A design prize|A service outage|A successful demo|A delayed project|A licensing deal|A failed update|A featured launch|A subscription surge',
 'A supply contract|A new distributor|A freight delay|A strong harvest season|An equipment fault|A bulk shipment|A warehouse leak|A new site|A major tender'
];
export const businessEvents=[...general.map((text,i)=>({text,group:-1,good:[1,4,10,11,13,14,15].includes(i)})),...stories.flatMap((row,group)=>row.split('|').map((text,i)=>({text,group,good:![2,4,6].includes(i)})))].map((v,id)=>({...v,id}));
