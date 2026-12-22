import {life,work as c} from './config';
import type {Save} from './life';
import {byKey,type Career} from './data/careers';
export const wage=(s:Save)=>s.country.medianIncomeUSD*s.country.currency.perUSD/life.monthsPerYear;
export const pay=(s:Save,role:Career,rank=0,raise=0)=>Math.round(wage(s)*role.curve[rank]*(1+raise));
export function tax(s:Save,gross:number){
 const unit=s.country.currency.perUSD/life.monthsPerYear;
 let floor=0,total=0;
 for(const bracket of s.country.taxBrackets){
  const high=bracket.upTo===null?gross:Math.min(gross,bracket.upTo*unit);
  total+=Math.max(0,high-floor)*bracket.rate;floor=high;
  if(high>=gross)break;
 }
 return Math.round(total);
}
export function settle(s:Save){
 const t=s.work,j=t.job,role=j&&byKey[j.key];
 const gross=(j&&role?pay(s,role,j.rank,j.raise):0)+t.gig+t.media;
 const withheld=tax(s,role?.illegal?t.gig:gross),net=gross-withheld;
 const living=t.prison?0:Math.round(c.finance.living*s.country.costOfLivingIndex*s.country.currency.perUSD);
 const repayment=Math.min(s.debtTotal,Math.round(net*c.finance.repay));
 const delta=net-living-repayment;
 s.debtTotal-=repayment;s.cash+=delta;t.statement={gross,net,withheld,living,repayment,delta};
}
