import {createServer} from 'vite';
import {relations as c} from '../src/config.ts';
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
try{
 const {countries}=await server.ssrLoadModule('/src/data/countries.ts');
 const {rules,stories,traditions}=await server.ssrLoadModule('/src/data/marriage.ts');
 const {transitions,stages}=await server.ssrLoadModule('/src/data/relationships.ts');
 const {schoolTemplates}=await server.ssrLoadModule('/src/data/schoolTemplates.ts');
 for(const country of countries){
  const v=rules[country.id];if(!v?.types.includes('different')||v.minimum<c.adult||!Number.isFinite(v.minimum)||v.types.includes('same')!==v.orientation)throw Error(country.id);
 }
 for(const template of Object.keys(schoolTemplates)){
  const list=traditions[template];if(!list||new Set(list).size<3||list.length>5)throw Error(template);
 }
 stages.forEach((stage,i)=>{
  const valid=transitions[stage];
  if(stage==='ended'?valid.length:!valid.includes('ended')||!valid.includes(stages[i+1])||valid.some(v=>v!=='ended'&&v!==stages[i+1]))throw Error(stage);
 });
 if(stories.length<c.sim.minimum||stories.some(v=>v.stages.some(k=>!stages.includes(k))))throw Error('Relationship stories');
 console.log(countries.length,'rules,',Object.keys(traditions).length,'traditions lists,',stories.length,'stories');
}finally{await server.close()}
