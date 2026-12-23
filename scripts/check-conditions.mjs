import {createServer} from 'vite';
import {healthRules,task05} from '../src/config.ts';
const app=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,ws:false,watch:null}});
try{
 const {conditions}=await app.ssrLoadModule('/src/data/conditions.ts');
 if(new Set(conditions.map(v=>v.key)).size!==conditions.length)throw Error('Duplicate condition key');
 for(const v of conditions)if(!v.key||v.severity<1||v.severity>healthRules.limit||v.weights.length!==task05.lifeStages.length||v.weights.some(n=>!Number.isFinite(n)||n<0))throw Error(v.key);
 console.log(conditions.length,'conditions');
}finally{await app.close()}
