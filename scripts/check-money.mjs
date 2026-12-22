import {createServer} from 'vite';
import {assets} from '../src/config.ts';
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
try{
 const {countries}=await server.ssrLoadModule('/src/data/countries.ts');
 const {costs}=await server.ssrLoadModule('/src/data/costs.ts');
 const {events}=await server.ssrLoadModule('/src/data/assets.ts');
 if(events.length<assets.limit)throw Error('Missing money events');
 for(const country of countries){
  const {currency,id,healthcare}=country,p=costs[id];
  if(!currency.code||!currency.symbol||!Number.isFinite(currency.perUSD)||currency.perUSD<=0||
    !['free','mixed','expensive'].includes(healthcare)||typeof p.gamblingAllowed!=='boolean'||
    ![country.costOfLivingIndex,p.index,...p.rent,p.food,p.utilities,p.transport].every(v=>Number.isFinite(v)&&v>0))throw Error(id);
  new Intl.NumberFormat('en',{style:'currency',currency:currency.code}).format(1);
 }
 console.log(countries.length,'countries,',new Set(countries.map(v=>v.currency.code)).size,'currencies,',events.length,'events');
}finally{await server.close()}
