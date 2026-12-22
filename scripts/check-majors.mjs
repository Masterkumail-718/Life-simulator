import {createServer} from 'vite';
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
const {majors}=await server.ssrLoadModule('/src/data/majors.ts').finally(()=>server.close());
import {uni} from '../src/config.ts';
const valid=k=>/^[a-z]+(_[a-z]+)*$/.test(k);
if(majors.length!==uni.count||new Set(majors.map(m=>m.key)).size!==uni.count)throw Error('Major count or duplicate key');
for(const m of majors)if(!m.name||!valid(m.key)||!m.field||majors.filter(v=>v.field===m.field).length!==uni.perField||
 ![m.difficulty,m.minTier].every(v=>Number.isInteger(v)&&v>=1&&v<=uni.maxTier)||!(m.weight>0&&m.weight<=1)||
 !m.years.length||!m.years.every(y=>Number.isInteger(y)&&y>=uni.minYears&&y<=uni.maxYears)||
 ![m.skills,m.careers].every(a=>a.length&&a.every(valid)))throw Error(m.key);
console.log('Validated',majors.length,'majors');
