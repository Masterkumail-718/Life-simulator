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

profiles.splice(4,4,
"Haircut|Colour|Styling;Shampoo|Dyes;Dryer|Wash basin;Sanitation|Patch tests;Stylist|Colourist|Receptionist|Assistant|Trainer;Bridal|Mobile styling|Luxury salons|Training schools;appointments overlap|a dye shipment leaked|the dryer failed|a stylist missed a booking",
"Diagnostics|Parts fitting|Servicing;Spares|Lubricants;Lift|Scanner;Workshop safety|Disposal;Technician|Mechanic|Estimator|Fitter|Inspector;Fleet repairs|Mobile service|Restoration|Service network;a repair came back|a part does not fit|the lift failed inspection|a service quote expired",
"Home clean|Office clean|Deep clean;Detergent|Cloths;Vacuum|Scrubber;Chemical storage|Access control;Cleaner|Supervisor|Dispatcher|Driver|Inspector;Office contracts|Home visits|Eco care|Industrial cleaning;a client reported streaks|a detergent was recalled|the scrubber broke|the crew missed a floor",
"Maths lesson|Language class|Exam support;Books|Learning kits;Projector|Tablets;Child safety|Records;Tutor|Teacher|Coordinator|Mentor|Counsellor;Exam prep|Language school|Virtual classes|School contracts;a lesson was double booked|workbooks have errors|the projector failed|families challenged the timetable");

profiles.splice(8,4,
"Mobile app|Subscription|Support;Hosting|Libraries;Build server|Test devices;Privacy|Accessibility;Developer|Designer|Tester|Analyst|Support agent;Consumer apps|Enterprise tools|Subscriptions|White label;an update crashes|hosting slowed down|test devices went offline|a renewal failed",
"Brand kit|Illustration|Layout;Fonts|Print stock;Workstation|Proof printer;Usage rights|Client signoff;Designer|Illustrator|Writer|Producer|Art director;Branding|Editorial|Motion|Packaging;a proof has wrong colours|a type licence expired|the printer smeared ink|a brief changed overnight",
"Gift box|Custom order|Subscription box;Packaging|Fulfilment;Label printer|Sorting belt;Returns|Privacy;Merchandiser|Picker|Packer|Courier|Support agent;Marketplace|Direct sales|Curated boxes|Wholesale portal;a parcel went missing|boxes arrived crushed|labels are unreadable|the checkout stalled",
"Puzzle game|Adventure|Expansion pack;Game engine|Audio library;Render farm|Dev kits;Age rating|Licensing;Programmer|Artist|Animator|Producer|Playtester;Indie releases|Publishing|Co-development|Live service;a save failed to load|players found a broken level|rendering stalled|a release slipped");

profiles.splice(12,4,
"Components|Assemblies|Custom tooling;Steel|Fasteners;Press line|Lathe;Worker safety|Emissions;Foreman|Machinist|Welder|Engineer|Inspector;Precision parts|Assembly lines|Contract production|Export plant;a tolerance drifted|steel arrived warped|the line stopped|a batch needs recall",
"Grain|Vegetables|Fruit;Seed|Fertiliser;Tractor|Irrigation;Water use|Traceability;Grower|Agronomist|Picker|Driver|Mechanic;Organic crops|Farm shops|Processing|Cooperative;a crop wilted|seed germination fell|irrigation failed|the harvest truck is late",
"Listing|Valuation|Management;Listing feeds|Survey reports;Camera|Viewing vehicle;Disclosure|Agency licence;Agent|Valuer|Surveyor|Photographer|Negotiator;Commercial|Residential|Property management|Luxury homes;a viewing fell through|a survey has gaps|the camera failed|a seller disputed a valuation",
"Freight|Customs service|Warehousing;Containers|Shipping slots;Forklift|Tracking system;Customs declarations|Trade permits;Broker|Dispatcher|Dock clerk|Driver|Auditor;Ocean freight|Air cargo|Regional trade|Bonded storage;a vessel was delayed|a declaration is incomplete|the forklift stopped|a port changed its fees");
