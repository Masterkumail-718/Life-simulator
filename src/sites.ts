import {siteRules as c,growthRules as g,clamp,life,venture} from './config';
import {countryById} from './data/countries';
import {branch as x,ex} from './data/expansion';
import {type Firm,hours} from './business';
import {residence,format,rounded} from './money';
import type {Save} from './life';
export const site=(tier:number,place=ex.places[tier],country='')=>({place,country,manager:false,quality:1,tier});
export function sites(f:Firm){
 while(f.sites.length<f.size)f.sites.push(site(f.tier));
 return f.sites;
}
export function network(f:Firm,unit:number){
 const locations=sites(f),attention=hours(f)/f.size;
 let total=0,expense=0;
 for(const v of locations){
  const relief=f.systems*c.freight+(v.manager?c.manager:0)+attention*c.attention;
  v.quality=clamp(v.quality+relief-c.wear*(1+f.ignored));
  total+=v.quality;
  expense+=(v.manager?c.manager:0)+Math.max(0,venture.tiers[v.tier]-1)*c.cost;
 }
 return {expense:expense*unit/f.size,quality:total/f.size};
}
export function sitePanel(s:Save,f:Firm,unit:number,row:(...v:(string|number)[])=>void,add:(label:string,fn:()=>void)=>HTMLButtonElement){
 if(f.stage<g.multi)return;
 row(x.current,f.size,x.attention,rounded(hours(f)/f.size));
 const home=residence(s),local=unit/f.size;
 for(const [i,v] of sites(f).entries()){
  const market=countryById(v.country)??home;
  const fx=market.currency.perUSD/home.currency.perUSD;
  row(x.site,i+1,v.place,x.standing,Math.round(v.quality*life.points)+'%',x.margin,market.currency.code,rounded(f.revenue*fx/f.size));
  if(!v.manager)add(x.appoint+' · '+format(s,local*c.manager)+' '+x.perMonth,()=>v.manager=true);
  else row(x.manager);
  if(v.quality<1)add(x.review+' · '+format(s,local*c.visit),()=>{v.quality=clamp(v.quality+c.remedy);f.cash-=local*c.visit}).disabled=f.cash<local*c.visit;
 }
}
