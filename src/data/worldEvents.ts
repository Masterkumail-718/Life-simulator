import {finale as c} from '../config';
const subjects=['Recession','Pandemic','Regional conflict','Natural disaster','Tech boom','Cost spike'];
export const worldEvents=[
 'Hiring slows|Factories cut shifts|Retail demand slips|Exports fall|Credit tightens',
 'Clinics fill up|A new outbreak spreads|Public spaces close|Travel slows|Schools adjust schedules',
 'War disrupts shipping|Border routes close|Fuel deliveries stall|Supplies are delayed|Families relocate',
 'Flooding closes roads|Storms interrupt power|Wildfires force closures|An earthquake damages homes|Drought hits farms',
 'New tools launch|Research funding jumps|Startups expand|Data centres open|Automation orders rise',
 'Rent climbs|Food bills rise|Energy costs jump|Transport gets dearer|Materials run short'
].flatMap((row,type)=>row.split('|').map((line,i)=>({type,title:subjects[type]+' · '+line,months:c.duration[type]+i})));
export const extra={
 news:'World news',move:'Move abroad',next:'Continue',months:'months',eras:['Digital services','Robotics','Orbital services','Adaptive cities'],jobs:['Web support','Robotics technician','Orbital scheduler','City systems designer'],
 fame:['Live stream','Creator post','Film premiere','Tournament','Concert'],beats:['A clip found a new audience','A brand deal came through','A rumour spread','Privacy became scarce','A break eased burnout','An honest response rebuilt trust','A comeback drew a crowd','Fans organised a tribute'],
 pets:'Pets',types:['Dog','Cat','Bird','Fish','Rabbit'],names:['Pip','Bean','Nori','Sunny','Poppy','Miso'],adopt:'Adopt',actions:['Play','Feed','Walk','Visit vet'],passes:'passed peacefully. You remember the good days.',lost:'wandered off. Neighbours are helping you search.',ill:'needs extra care.',found:'is home again.',old:'is slowing down with age.',health:'Health',bond:'Bond',
 hobbies:'Hobbies',skills:['Music','Sports','Art','Cooking','Coding','Languages','Writing','Gaming'],milestone:'You can now earn from your skill.',friend:'A friend joined your practice.',followers:'Followers',travel:'Extra travel paperwork is required.',risk:'A risky job looks tempting while work is scarce.'
};
export const release={export:'Export save',import:'Import save',failed:'Invalid or unsupported save file.',full:'All life slots are full. Free a slot before importing.',success:'Imported into a new slot. Open Switch life to play.',cash:'Set cash',event:'Start world event',cause:'Cause of death',dump:'Dump state',file:'life.json',health:'Check conditions and choose care for this month.',money:'Review cash, spending and investments here.'};
export const guidance={pets:'Spend time with a pet or arrange care once per month.',hobbies:'Practise each month to unlock paid work.',investments:'Select a security to view prices and trade.',founder:'Pick a business type, location and funding source.'};
