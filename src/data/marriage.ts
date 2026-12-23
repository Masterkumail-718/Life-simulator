import {countries} from './countries';
import {relations as c} from '../config';
import type {Stage} from './relationships';
const equal=new Set('AD AR AU AT BE BR CA CL CO CR CU DK EC EE FI FR DE GR IS IE LI LU MT MX NL NZ NO PT SI ZA ES SE CH TW TH GB US UY'.split(' '));
export const rules=Object.fromEntries(countries.map(v=>{
 const same=equal.has(v.id);
 return [v.id,{minimum:Math.max(c.adult,v.legal.marriageAgeMin),orientation:same,types:same?['different','same']:['different'],
 split:v.norms.householdStyle==='extended_common'?c.marriage.split-c.marriage.weight:c.marriage.split}];
}));
const themes:Record<string,string>={
 us_style:'Garden vows|Family reception|Courthouse gathering|Lakeside picnic',
 british_style:'Registry gathering|Village hall supper|Garden reception|Afternoon tea',
 continental_europe_style:'Town hall vows|Courtyard dinner|Family toast|Dancing under lights',
 south_asia_style:'Flower garlands|Family blessing|Music evening|Shared feast',
 east_asia_style:'Family tea|Seasonal flowers|Formal banquet|Exchange of letters',
 middle_east_north_africa_style:'Family procession|Courtyard celebration|Shared sweets|Music and dancing',
 sub_saharan_africa_style:'Family welcome|Community feast|Celebration dance|Exchange of keepsakes',
 latin_america_style:'Family toast|Evening dance|Garden ceremony|Community supper'
};
export const traditions=Object.fromEntries(Object.entries(themes).map(([k,v])=>[k,v.split('|')]));
export const b={
 propose:'Propose',offered:'Would you like to build a life together?',yes:'Say yes',later:'Not yet',engaged:'You both said yes.',bad:'The proposal caught them by surprise. They need time to talk.',
 wedding:'Plan wedding',commitment:'Plan commitment ceremony',size:['Small','Medium','Large'],fund:['Savings','Family help','Bank loan'],
 price:'Ceremony cost',pay:'Your share',vows:'Celebrate together',day:'Together at last',trouble:'A late delivery changed the seating plan. Friends helped put everything right.',
 ceremony:'Commitment ceremony',legal:'Marriage',limited:'Your commitment is celebrated. Automatic spousal housing and inheritance rights are unavailable in this region.',
 summary:'Your families gather close as you exchange promises.',fail:'You need more funds or an available loan. Try a smaller celebration.',move:'Move in together',home:'Shared home',
 join:'Join finances',separateMoney:'Keep separate accounts',joint:'Joint accounts',separate:'Separate accounts',contribution:'Partner earnings',fair:'Chore fairness',
 nearby:'In-laws nearby',underRoof:'In-laws at home',income:'Monthly earnings',family:'In-laws',status:'Household',widow:'Bereavement',break:'Separate',divorce:'Divorce',dissolve:'End commitment',
 split:'Settlement and costs',reconcile:'Reconcile',reunited:'You chose to rebuild trust together.',separated:'You agreed to live apart for now.',counsel:'Counselling',unwilling:'Counselling needs agreement, time and funds.',
 session:'You set aside time to see a counsellor together.',problem:'Talk through a problem',talk:'Talk honestly',forgive:'Forgive',confront:'Confront',leave:'Leave',harm:'Broken trust has strained your family.',
 friends:'Friend circles',close:'Close friend',rival:'Rival',friend:'Friend',group:['Neighbours','Old classmates','Hobby group','Mutual friends'],
 visit:'Catch up',newFriend:'Make a friend',stay:'Ask for a place to stay',loan:'Ask for a small loan',tip:'Ask for a job tip',tipResult:'A friend put in a good word.',help:'Help out',decline:'Decline kindly',
 offeredRoom:'A friend offered a spare room.',lent:'A friend offered a short loan.',returned:'You returned the loan.',after:'You make time for yourself after the break-up.',
 check:'Year together',checkText:'What would make the next year kinder to you both?',proposal:'A question for you',friendEvent:'Among friends',firstFight:'A first disagreement about chores fills the kitchen.',
 names:['Met','Dating','Partner','Engagement','Marriage','End'],options:'Relationships and home',back:'Return to relationships',history:'Recent changes',
};
const groups:[string,Stage[],string][]=[
 ['nerves',['met','dating'],'First-date nerves leave you both quiet.|You arrive early and wait by the door.|Neither of you knows who should call first.'],
 ['parents',['dating','partner'],'A parent asks about your plans.|Dinner with the family runs late.|An invitation to meet the parents arrives.'],
 ['culture',['dating','partner','engaged'],'Two holiday traditions overlap.|You have different expectations about gifts.|Your families greet guests differently.'],
 ['proposal',['partner','engaged'],'A surprise proposal plan goes wrong.|A friend lets slip a secret.|A family gathering interrupts a private moment.'],
 ['wedding',['engaged'],'The venue changes its schedule.|A guest list has gone missing.|Two relatives disagree about the wedding meal.'],
 ['time',['partner','married'],'Busy mornings leave no time to talk.|You both miss quiet evenings.|A cancelled plan causes a disagreement.'],
 ['money',['married'],'A bill raises questions about priorities.|A purchase strains the budget.|Your savings goals have drifted apart.'],
 ['distance',['partner','married'],'A job offer could mean time apart.|Travel makes evenings lonely.|Missed calls leave you feeling distant.'],
 ['health',['married'],'Your partner needs time to recover.|A health appointment changes your plans.|An illness interrupts the week.'],
 ['laws',['married'],'Your in-laws arrive with a meal.|A visiting relative stays longer than expected.|Family pressure makes a decision harder.'],
 ['jealousy',['partner','married'],'A friendship prompts a difficult question.|A misunderstanding leaves someone jealous.|A party leaves you feeling overlooked.'],
 ['layoff',['married'],'Your partner loses a job.|Your partner’s contract ends.|A department closure puts your partner out of work.'],
 ['promotion',['married'],'Your partner is offered a promotion.|Your partner starts a new role.|A change of field brings a pay rise.'],
 ['gift',['dating','partner','married'],'A surprise gift waits at home.|Your partner makes you a keepsake.|A handwritten note brightens your day.'],
 ['betrayal',['partner','engaged','married'],'Your partner admits to infidelity.|You admit breaking a promise of exclusivity.|A hidden relationship comes to light.'],
 ['friends',[],'A friend invites you to their wedding.|A reunion brings back an old friendship.|A quiet weekend leaves you lonely.'],
 ['gossip',[],'A friend repeats a private story.|A rumour spreads through your group.|A friend breaks your confidence.'],
 ['request',[],'A friend needs help moving.|A friend asks you to cover a bill.|An old friend needs a place to stay.'],
 ['ending',['ended'],'A familiar song recalls the break-up.|A mutual friend checks in after the split.|You return a box of old keepsakes.']
];
export const stories=groups.flatMap(([key,stages,raw])=>raw.split('|').map(text=>({key,stages,text,age:stages.includes('married')||key==='betrayal'?c.adult:c.age})));
