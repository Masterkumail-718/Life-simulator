import {createServer} from 'vite';
const v=await createServer({server:{middlewareMode:true,hmr:false,watch:null}});
try{
 const load=name=>v.ssrLoadModule('/src/'+name+'.ts');
 const {enterpriseTest:c,venture,growthRules:g,life,operations:o}=await load('config');
 const {createLife,decodeSave}=await load('life'),{businessTypes:types}=await load('data/businessTypes');
 const {businessMonth,start,hireStaff,respond,restockCost,sell}=await load('business');
 const {plan,begin}=await load('expansion'),{wage}=await load('money');
 const {accounts}=await load('accounts'),{ac}=await load('data/accounts');
 const {handover}=await load('council'),{choices}=await load('firmStories'),{stories}=await load('data/firmStories');
 const peaks=types.map(()=>0),reached=new Set();let failures=0,multi=0,invalid=0,dangling=0,repeat=0,lines=0;
 function choose(render,label){
  const buttons=[];render((text,fn)=>{const b={text,fn};buttons.push(b);return b});
  buttons.find(b=>!b.disabled&&b.text.startsWith(label))?.fn();
 }
 for(let i=0;i<c.count;i++){
  const id=i%types.length,s=createLife(i+1,false,{countryId:'US'});s.ageMonths=life.monthsPerYear*c.progressAge;
  const w=wage(s),capital=w*(i%venture.split===0?c.small:c.capital);
  s.cash=capital+w*c.siteGoal;s.skills[types[id].skill]=life.points;
  if(!start(s,id,c.high,types[id].name,0))throw Error('startup');
  let f=s.firms[0],peak=f.stage;
  if(i===0){
   const old=JSON.parse(JSON.stringify(s));old.version=life.version-1;
   for(const key of ['stage','items','ledger','changes','council','recent'])delete old.firms[0][key];
   const migrated=decodeSave(old)?.firms[0];if(!migrated?.items.length||migrated.cash!==f.cash)throw Error('migration');
  }
  f.planned=f.tested=true;f.cash+=capital;s.cash-=capital;
  const recent=[];reached.add(f.stage);
  for(let m=0;m<c.years*life.monthsPerYear;m++){
   s.ageMonths++;s.world.calendarMonth=m%life.monthsPerYear;
   const unit=w*venture.tiers[f.tier]*f.size;
   function spend(cost,apply){if(f.cash>=cost){f.cash-=cost;apply()}}
   if(f.stage>=g.startup){
    f.ads=true;f.shift=c.high;f.channel=c.high;f.segment=venture.normal;
    while(f.staff.length<Math.ceil(f.size*c.staffRatio))hireStaff(s,f);
    if(f.issue>=0)respond(f,f.issue,1);
    spend(restockCost(f,unit),()=>f.supply=1);
    if(f.stage>=g.small){
     if(f.systems<venture.levels)spend(unit*venture.system,()=>f.systems++);
     f.contracts=[0,0];f.bulk=true;
     choose(add=>choices(s,f,unit,()=>{},add),stories.choose);
    }
    if(f.incident)choose(add=>choices(s,f,unit,()=>{},add),stories.answers[0]);
    if(f.rep<c.practice)choose(add=>choices(s,f,unit,()=>{},add),stories.approved);
    if(f.stage>=g.established){
     if(f.equipment<c.practice)spend(unit*o.repair,()=>f.equipment=1);
     if(f.permit<=1)spend(unit*o.permit,()=>f.permit=life.monthsPerYear);
     for(const worker of f.staff)if(worker.skill<c.practice)spend(w*o.training,()=>worker.skill=Math.min(1,worker.skill+venture.training));
     if(!f.project&&(f.size<c.siteGoal||f.stage===g.national&&!f.international))begin(s,f,plan(s,f,f.stage>=g.national&&!f.international?4:0,c.market,venture.normal,0));
    }
    if(f.stage>=g.international&&!f.listed)choose(add=>accounts(s,f,()=>{},add,()=>{}),ac.ipo);
    if(f.stage===g.listed&&!f.handedOver){
     f.ceo=true;s.firms=[];handover(s,f,c.heirAge);f=s.firms[0];
    }
   }
   const previous=s.feed[0];businessMonth(s);
   if(!s.firms.includes(f)){failures++;break}
   for(const entry of s.feed){
    if(entry===previous)break;
    lines++;if(recent.includes(entry.text))repeat++;
    recent.unshift(entry.text);recent.length=Math.min(recent.length,c.repeatWindow);
   }
   reached.add(f.stage);peak=Math.max(peak,f.stage);
   if([f.cash,f.bank.balance,f.revenue,f.profit,f.complexity,f.stageProgress,f.rep].some(n=>!Number.isFinite(n))||f.cash<0&&!f.bank.balance)invalid++;
   if(f.issue>=f.staff.length||f.size<1||f.stage>g.idea&&f.sites.length!==f.size||f.project?.elapsed>=f.project?.months) dangling++;
  }
  if(s.firms.length){sell(s,f);if(s.firms.includes(f))dangling++}
  peaks[id]=Math.max(peaks[id],peak);if(peak>=g.multi)multi++;
 }
 console.table(types.map((t,i)=>[t.name,peaks[i]]));
 console.log(JSON.stringify({peaks,stages:[...reached],failures,multi,invalid,dangling,lines,repeat,rate:repeat/(lines||1)}));
 if(invalid||dangling||reached.size<g.dynasty||repeat/lines>=.03)process.exitCode=1;
}finally{await v.close()}
