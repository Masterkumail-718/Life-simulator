import {expansionRules as c,growthRules as g,venture,clamp} from './config';
import {site,sites} from './sites';
import {ex} from './data/expansion';
import type {Firm} from './business';
import {financeFirm} from './business';
import {type Save,roll,record} from './life';
import {wage,rounded,residence} from './money';
type Project={tier:number,kind:number,place:string,cost:number,budget:number,months:number,elapsed:number,sites:number,funding:number};
export function expansionState(){return {sites:[] as ReturnType<typeof site>[],project:null as Project|null,consistency:1,territories:[] as string[],changes:[] as string[],capacityBonus:0,franchises:0,overhead:0}}
export function news(s:Save,f:Firm,msg:string){
 if(f.changes[0]===msg)return;
 f.changes.unshift(msg);f.changes.length=Math.min(c.history,f.changes.length);
 record(s,f.name+' · '+msg,['business']);
}
export function plan(s:Save,f:Firm,kind:number,place:number,budget:number,funding:number):Project{
 const scale=f.stage>=g.regional?c.scale:1;
 const sites=Math.min(c.maxSites-f.size,c.sites[kind]*scale);
 return {kind,tier:place,place:kind===4?ex.codes[place]:ex.places[place],budget,funding,elapsed:0,months:c.months[kind],sites,
 cost:rounded(wage(s)*venture.tiers[place]*c.prices[kind]*c.budgets[budget]*Math.max(1,sites))};
}
export function begin(s:Save,f:Firm,p:Project){
 if(f.project||f.stage<c.stages[p.kind]||(!p.sites&&c.sites[p.kind])||p.kind===4&&(p.place===residence(s).id||f.territories.includes(p.place)))return false;
 if(p.funding===1&&!financeFirm(s,f,p.cost))return false;
 if(p.funding>=2){
  if((p.funding===3&&!f.listed)||f.stake+venture.units>=1)return false;
  f.stake+=venture.units;f.cash+=p.cost;
 }
 if(f.cash<p.cost)return false;
 f.cash=rounded(f.cash-p.cost);f.project=p;news(s,f,ex.plan+' · '+ex.types[p.kind]+' · '+p.place);return true;
}
export function buildMonth(s:Save,f:Firm){
 const p=f.project;if(!p)return;
 p.elapsed++;
 const line=ex.types[p.kind]+' · '+p.place+' · ';
 if(p.elapsed<p.months){news(s,f,line+ex.milestones[Math.floor((p.elapsed-1)*ex.milestones.length/p.months)]+' · '+p.elapsed);return}
 f.project=null;
 if(roll(s)<c.risk*(1+f.pressure)/(c.budgets[p.budget]*(1+f.systems))){
 news(s,f,line+ex.failed+' '+ex.delays[p.kind]);return}
 sites(f);
 for(let i=0;i<p.sites;i++)f.sites.push(site(p.tier??f.tier,p.place,p.kind===4?p.place:''));
 f.fixed+=p.cost*c.budgets[0];f.size+=p.sites;f.consistency=clamp(f.consistency-c.dilution*Math.max(1,p.sites)/(1+f.systems));
 f.pressure=clamp(f.pressure+c.pressure);
 if(p.kind===4){f.territories.push(p.place);f.international=true}
 if(p.kind===7)f.franchises+=p.sites;
 if(!p.sites)f.capacityBonus+=c.output;
 news(s,f,ex.complete+' · '+line+f.size);
}
