import {b} from '../data/businessTypes';
import type {Firm} from '../business';

const causes=[
 'is considering leaving because of the workload',
 'has fallen behind on orders',
 'found a gap between the stock count and the inventory record',
 'reported a payment that does not match the receipt',
 'placed a duplicate order',
 'missed a handover because of a personal dispute',
 'raised concerns about how shifts are assigned',
 'disputed the weekend rota',
 'left closing duties unfinished'
];
export function staffReport(f:Firm){
 const i=f.issue,worker=f.staff[i],kind=b.issues.indexOf(f.problem);
 if(!worker)return '';
 const other=f.staff[(i+1)%f.staff.length];
 const cause=kind===7?('disagreed with '+(other===worker?'you':other.name)+' over who should cover the weekend shift'):causes[kind]||'reported a problem';
 return f.name+' · '+f.problem+' — '+worker.name+' '+cause+'. Leaving this open drains business cash each month. Ignoring it lowers staff morale.';
}
