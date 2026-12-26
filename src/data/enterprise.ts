export const profiles:string[]=[];
export function profile(id:number){
 const [items,inputs,tools,rules,roles,paths,issues]=profiles[id].split(';').map(v=>v.split('|'));
 return {items,inputs,tools,rules,roles,paths,issues};
}
export const op={
 products:'Products',suppliers:'Suppliers',staff:'Staff',equipment:'Equipment',marketing:'Marketing',accounts:'Accounts',compliance:'Compliance',
 add:'Add',remove:'Retire',price:'Price',quality:'Quality',popular:'Popularity',stock:'Stock',cost:'Cost',delivery:'Delivery days',reliable:'Reliability',contract:'Contract',bulk:'Bulk orders',loss:'Inventory loss',hours:['Morning','Daytime','Extended'],channel:['Local','Social','National'],customer:['Budget','Regular','Premium'],lift:'Campaign sales',break:'Equipment failure reduced capacity.',short:'A supplier missed a delivery.',waste:'Stock was written off.',review:'Customer rating',complaint:'A customer reported a quality problem.',refund:'Offer refund',listen:'Investigate',repair:'Service',upgrade:'Upgrade',capacity:'Capacity',buy:'Buy premises',renovate:'Renovate',license:'Renew permits',insured:'Insurance',fine:'Inspection failed. Operations paused for one month.',ok:'Active',off:'Off',train:'Train',candidate:'Candidate',condition:'Condition',risk:'Operating expenses',next:'Next candidate',pay:'Monthly pay',shifts:'Shift pattern',segment:'Customers',months:'months',inspect:'Inspection due',staffing:'Founder oversight still required',available:'Available',owned:'Owned',leased:'Leased'
};

for(let i=0;i<16;i++)profiles.push('Standard|Premium;Local|Wholesale;Tools;Permit;Associate|Supervisor;Growth;Delay');

profiles.splice(0,4,
"Espresso|Cold brew|Pastry;Coffee beans|Milk;Roaster|Grinder;Food safety|Allergens;Barista|Baker|Roaster|Cashier|Buyer;Specialty roastery|Coffee carts|Study cafés|Subscription beans;the espresso tastes burnt|milk arrived warm|a grinder jammed|the morning queue blocks the door",
"Set lunch|Tasting menu|Catering;Produce|Meat;Oven|Cold room;Kitchen hygiene|Food storage;Chef|Server|Porter|Host|Dishwasher|Driver;Fine dining|Fast casual|Catering empire|Franchise;the lunch service ran late|produce spoiled|the oven failed|a wedding order was missed",
"Fresh fruit|Pantry staples|Meal kits;Farm crates|Dry goods;Chiller|Scales;Weights|Expiry checks;Cashier|Stocker|Butcher|Buyer|Packer;Organic markets|Neighbourhood stores|Wholesale|Delivery;fruit arrived bruised|a shelf label is wrong|the chiller stopped|a batch passed its expiry date",
"Jackets|Basics|Tailoring;Cotton|Trims;Sewing machine|Press;Fibre labels|Returns;Tailor|Stylist|Buyer|Cutter|Clerk;Boutique|Streetwear|Uniform supply|Resale;a seam split|sizes were mislabeled|the press damaged fabric|a seasonal collection is late");
