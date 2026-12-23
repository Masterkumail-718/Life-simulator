import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {exchange,venture} from '../src/config.ts';
const business=process.argv[2]==='business';
const file=business?'businessTypes':'market';
const source=readFileSync(new URL('../src/data/'+file+'.ts',import.meta.url),'utf8');
const moduleURL=new URL('../src/config.ts',import.meta.url).href;
const data=await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(source.replace('../config',moduleURL))).toString('base64'));
if(business){
 const {businessTypes:types,groups}=data;
 if(groups.length!==venture.start.length||types.length!==groups.length*venture.split||groups.some((_,i)=>types.filter(t=>t.group===i).length!==venture.split))throw Error(file);
}else{
 const {companies,funds,sectors}=data,all=[...companies,...funds];
 if(companies.length!==exchange.companies||sectors.length!==exchange.sectors||companies.some(v=>!sectors[v.sector])||new Set(all.map(v=>v.ticker)).size!==all.length)throw Error(file);
}
console.log(file+' ✓');
