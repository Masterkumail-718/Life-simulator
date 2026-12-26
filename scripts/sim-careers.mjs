import {createServer} from 'vite';
import {life,careerTest as c,qualificationRules as q} from '../src/config.ts';
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
try{
 const load=name=>server.ssrLoadModule('/src/'+name+'.ts');
 const {careers}=await load('data/careers'),{professions}=await load('data/professions');
 const {countries}=await load('data/countries'),{createLife,roll}=await load('life');
 const {options,enrollCourse,trainingMonth}=await load('training'),{routes,earned,rankGates}=await load('data/requirements');
 const {hire,eligible,workMonth}=await load('work'),{wage,pay}=await load('money'),{respond,perform}=await load('profession');
 const ordered=countries.slice().sort((a,b)=>a.medianIncomeUSD-b.medianIncomeUSD);
 const tiers=[ordered[0],ordered[Math.floor(ordered.length/2)],ordered.at(-1)];
 const seen=new Map(),rows=[],year=life.monthsPerYear;
 for(const [index,country] of tiers.entries()){
  let reach=0,time=0,peak=0,invalid=0,stuck=0,repeats=0,lines=0,paths=[0,0,0];
  for(const [id,r] of careers.entries()){
   const s=createLife(c.seed+index*careers.length+id,false,{countryId:country.id}),t=s.work,v=professions[r.key],a=t.training;
   s.ageMonths=c.start*year;s.teen.score=life.points;s.university.mode='work';s.cash=wage(s)*c.reserve;
   s.stats.health=s.stats.fitness=s.stats.smarts=1;s.planner.hours.study=q.fullHours;
   const initial=s.ageMonths;
   const cost=g=>{
    if(earned(s,g))return 0;
    if(g.kind==='experience')return Infinity;
    const choices=options(g);if(!choices.length)return 0;
    return Math.min(...choices.map(p=>p.months*(p.rate-(p.paid?q.apprentice:0))+(p.base?cost(p.base):0)));
   };
   const estimate=gates=>{
    const chosen=new Set();
    const visit=g=>{
     if(earned(s,g))return 0;
     if(g.kind==='experience')return Infinity;
     const p=options(g).sort((a,b)=>costOf(a)-costOf(b))[0];
     if(!p||chosen.has(p))return 0;
     chosen.add(p);return p.months*(p.rate-(p.paid?q.apprentice:0))+(p.base?visit(p.base):0);
    };
    return gates.reduce((sum,g)=>sum+visit(g),0);
   };
   const costOf=p=>p.months*(p.rate-(p.paid?q.apprentice:0))+(p.base?cost(p.base):0);
   const route=routes(r).sort((a,b)=>estimate(a)-estimate(b))[0];
   const study=g=>{
    const p=options(g).sort((a,b)=>costOf(a)-costOf(b))[0];
    if(p){if(p.base&&!earned(s,p.base))study(p.base);else enrollCourse(s,p);return}
    if(g.kind==='skill')s.skills[g.key]=Math.min(life.points,s.skills[g.key]+q.practice);
    if(g.kind==='contacts')t.contacts++;
    if(g.kind==='portfolio')a.portfolio[g.key]=(a.portfolio[g.key]??0)+1;
    if(g.kind==='audience')s.extra.followers+=q.following;
   };
   const learn=gates=>{
    if(!a.course){
     const g=gates.find(g=>!earned(s,g)&&!['age','experience','health','flight','record'].includes(g.kind));
     if(g)study(g);
    }
    trainingMonth(s);
   };
   while(!eligible(s,r)&&s.ageMonths-initial<c.limit){learn(route);s.ageMonths++}
   if(!hire(s,r)){stuck++;console.error('Unreachable',r.key,country.id,route.filter(g=>!earned(s,g)));continue}
   reach++;time+=(s.ageMonths-initial)/year;t.job.branch=index;paths[t.job.branch]++;
   if(!seen.has(r.key))seen.set(r.key,new Set());
   let months=0,highest=0;
   const start=s.ageMonths;
   while(months<c.years*year&&s.ageMonths-start<c.limit*life.monthsPerYear){
    s.ageMonths++;s.actionPoints.free=c.action;
    if(t.prison){workMonth(s);continue}
    if(!t.job){learn(route);if(!hire(s,r))continue;t.job.branch=index}
    const j=t.job;
    s.planner.hours.study=q.fullHours;
    if(j.rank+1<r.ranks.length)learn([...route,...rankGates(r,j.rank+1)]);
    if(j.decision>=0){seen.get(r.key).add(j.decision);respond(s,roll(s)<.5)}
    const choices=v.tasks.map((_,i)=>i).filter(i=>j.rank>=v.rules.rank[i]&&j.expertise[v.rules.skill[i]]>=v.rules.need[i]);
    if(!perform(s,choices[Math.floor(roll(s)*choices.length)])){stuck++;break}
    workMonth(s);months++;highest=Math.max(highest,j.rank+1);
    if([s.cash,j.performance,...j.expertise,...Object.values(s.stats),pay(s,r,j.rank,j.raise),t.prison].some(n=>!Number.isFinite(n)||n<0)){invalid++;console.error('Invalid',r.key);break}
   }
   if(months<c.years*year){stuck++;console.error('Stuck',r.key,country.id,months)}
   peak+=highest;repeats+=s.journal.repeats;lines+=s.journal.total;
  }
  rows.push({country:country.id,reach,years:(time/reach).toFixed(2),peak:(peak/reach).toFixed(2),firstPath:paths.join('/'),invalid,stuck,repeatPct:(repeats*life.points/lines).toFixed(2)});
 }
 const low=careers.filter(r=>(seen.get(r.key)?.size??0)<professions[r.key].events.length*c.coverage);
 console.table(rows);console.log('Under 80% event coverage:',low.length,low.map(r=>r.key).join(', '));
 if(low.length||rows.some(r=>r.invalid||r.stuck||r.reach!==careers.length||Number(r.repeatPct)>=c.repeatLimit*life.points))process.exitCode=1;
}finally{await server.close()}
