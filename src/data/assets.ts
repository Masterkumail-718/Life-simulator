export const a={
 housing:'Housing',home:['Family home','Dorm','Rented home','Owned home'],tier:['Small city','Regional centre','Major city'],
 family:'Move in with family',rent:'Rent a home',buy:'Buy a home',investment:'Buy a rental property',sell:'Sell your home',sellRental:'Sell rental property',moved:'You moved into',sold:'Property sold',
 deposit:'Deposit',costs:'Purchase costs',monthly:'Monthly payment',term:'months',property:'Rental property',value:'Value',mortgage:'Mortgage',rate:'Annual rate',
 vehicles:'Vehicles',cars:['No vehicle','Bike','Used car','New car','Luxury car'],carLoan:'Finance',cash:'Buy outright',sellCar:'Sell vehicle',upkeep:'Running costs',
 lifestyle:'Lifestyle',levels:['Frugal','Normal','Comfortable','Lavish'],trips:'Travel',destinations:['Lakeside weekend','Nearby city','Coastal stay','Mountain retreat','Island holiday','Overseas tour'],
 hobby:'Take a creative class',luxury:'Buy a luxury item',charity:'Give to charity',karma:'Karma',locked:'Markets coming soon',markets:'Stocks and company shares',
 shortage:'You need more cash for this purchase.',refused:'Your application was declined. You can try again next month.',trip:'A detour leads to an unexpected friendship.',
 empty:'The rental stands empty this month.',repair:'A repair used part of your rental income.',breakdown:'Your vehicle needs repairs.',accident:'A minor accident brings an unexpected expense.',
 risk:'Gambling risk',gamble:'Risk losing money',warning:'Losses are more likely than gains. Repeated gambling can strain relationships and create debt.',
 lost:'You lost money gambling.',won:'A temporary gain leaves the same risk next time.',harm:'Someone close to you is worried about the pattern.',seek:'Ask for support and stop',pause:'Take a break',healing:'You reached out for support. The urge is easing.',recovered:'You are keeping your recovery plan.',
 advice:'Ask for help',pay:'Cover the cost',decline:'Set a boundary',share:'Offer financial help',stay:'Keep your budget',bonus:'Accept the payment',report:'Report and block',ignore:'Ignore the request',
 hit:'Household costs',income:'Extra income',title:'Money decision',opening:['At home','On a call','This week','Over breakfast'],room:'Home',insurance:'Emergency savings helped',continue:'Continue',
 used:'Your gambling losses added credit card debt.',spend:'One-off spending',secured:'A lender recovered an asset.',noAsset:'You have no assets to surrender. The balance is still due.'
};
const groups=[
 ['bill','A repair invoice arrives early.|A utility bill is higher than expected.|A forgotten subscription renews.'],
 ['cut','Your employer cuts a paid shift.|Temporary salary reductions begin.|An allowance is removed.'],
 ['bonus','A project earns a small bonus.|Your employer shares a surplus.|A performance payment arrives.'],
 ['scam','A suspicious refund message arrives.|A stranger demands an urgent payment.|An unfamiliar account requests money.'],
 ['windfall','An old deposit is refunded.|A savings certificate matures.|You receive a small inheritance.'],
 ['friend','A friend needs help with rent.|An old classmate needs a short loan.|A friend asks for help replacing a laptop.'],
 ['family','A relative needs travel money.|A family member asks for grocery help.|Someone back home needs a repair.'],
 ['audit','A tax review notice arrives.|A missing receipt worries you.|The tax office requests clarification.'],
 ['phone','Your phone is stolen on a busy street.|Your phone disappears from a café.|You lose your phone on a train.'],
 ['price','Groceries suddenly cost more.|Transport fares jump.|Energy prices rise unexpectedly.'],
 ['housing','A leak stains the ceiling.|A noisy neighbour disrupts your sleep.|The landlord wants more rent.'],
 ['recession','A recession erodes your savings.|A slowdown reduces your emergency fund.|Your savings lose purchasing power.'],
 ['find','You find cash in an old coat.|A shop returns an overpayment.|An unclaimed refund reaches you.'],
 ['gift','A relative sends a generous gift.|A neighbour leaves a thank-you envelope.|A friend repays an old favour.'],
 ['medical','You need a costly health check.|An unexpected clinic visit disrupts your plans.|A treatment brings extra expenses.']
];
export const events=groups.flatMap(([key,lines])=>lines.split('|').map((text,i)=>({key,text,older:i===2})));
