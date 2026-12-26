import {createServer} from 'vite';
import {work as c,uni} from '../src/config.ts';
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
try{
 const {careers,fields,titles}=await server.ssrLoadModule('/src/data/careers.ts');
 const {majors}=await server.ssrLoadModule('/src/data/majors.ts');
 const {stories}=await server.ssrLoadModule('/src/data/workStories.ts');
 const {professions}=await server.ssrLoadModule('/src/data/professions.ts');
 const seen=new Set();
 for(const [key,p] of Object.entries(professions)){
  const role=careers.find(x=>x.key===key),n=role?.ranks.length;
  if(!role||n<5||n>8||p.tasks.length!==8||p.events.length!==12||p.paths.length!==3||
    p.paths.some(a=>a.ranks.length!==n||!p.skills[a.skill])||p.rules.multipliers.length!==n||p.rules.gates.length!==n||
    p.skills.length<4||p.skills.length>6||!p.workplace||p.peers.length<4||p.peers.length>6)throw Error(key);
  for(const row of [...p.tasks,...p.events]){
   if(row.some(x=>!x?.trim())||seen.has(row[0]))throw Error(key+' '+row[0]);
   seen.add(row[0]);
  }
  p.tasks.forEach((t,i)=>{if(t.length<6||new Set(t.slice(3)).size<3||!p.skills[p.rules.skill[i]]||p.rules.rank[i]>=n)throw Error(key+' '+t[0])});
 }
 console.log(Object.keys(professions).length,'professional profiles verified');
 const ids=new Set(majors.flatMap(m=>[m.key,m.field]));
 if(careers.length!==c.count||new Set(careers.map(v=>v.key)).size!==c.count||new Set(fields).size!==c.fields||stories.length<c.event.min)throw Error('Catalogue counts');
 fields.forEach((field,i)=>{
  if(careers.filter(v=>v.field===field).length!==c.perField||stories.filter(v=>v.group===i).length<3)throw Error(field);
 });
 for(const v of careers){
  const r=v.requirements;
  if(!/^[a-z]+(_[a-z]+)*$/.test(v.key)||!['school','none','degree','higher'].includes(r.education)||
   !['education','fitness_sport','performance','creative'].includes(v.skill)||!r.majors.every(key=>ids.has(key))||
   (r.education==='higher'&&!Object.hasOwn(uni.higher,r.track))||!(r.minSkill>=0&&r.minAge>=c.age)||
   v.ranks.length<c.minRanks||v.ranks.length>c.maxRanks||!v.ranks.every(k=>Object.hasOwn(titles,k))||
   v.ranks.length!==v.curve.length||!v.curve.every(n=>n>0)||!(v.hours>0)||!Object.values(v.risk).every(n=>n>=0))throw Error(v.key);
 }
 console.log(careers.length,'careers,',fields.length,'fields,',stories.length,'events');
}finally{await server.close()}
