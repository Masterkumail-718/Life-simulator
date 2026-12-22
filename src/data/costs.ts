import {countries} from './countries';
import {finance as c,life} from '../config';
const blocked=new Set('AF SA IR PK BD KW QA AE OM BH YE BN MV ID MY SD SO LY MR SY KP PS'.split(' '));
export const costs=Object.fromEntries(countries.map(country=>{
 const index=c.overrides[country.id]??(c.indexFloor+country.costOfLivingIndex*c.indexScale);
 const unit=country.medianIncomeUSD*country.currency.perUSD/life.monthsPerYear*index;
 return [country.id,{index,unit,rent:c.city.map(v=>unit*v),food:unit*c.food,utilities:unit*c.utilities,
 transport:unit*c.transport,health:unit*c.health[country.healthcare],healthcare:country.healthcare,gamblingAllowed:!blocked.has(country.id)}];
}));
