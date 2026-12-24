import type {Save} from '../life';
import {residence} from '../money';
export function jobMoney(s:Save,n:number){
 const local=s.country.currency;
 return new Intl.NumberFormat('en',{style:'currency',currency:local.code}).format(n*local.perUSD/residence(s).currency.perUSD);
}
