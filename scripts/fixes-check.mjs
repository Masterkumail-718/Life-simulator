import {createServer} from 'vite';
import {existsSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {homedir} from 'node:os';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const server=await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null}});
let browser;
try{
 await server.listen();browser=await chromium.launch({headless:true,executablePath});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
 page.setDefaultTimeout(6500);mkdirSync('screenshots/fixes',{recursive:true});
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));

 const seen=new Set(),expected=new Set();
 for(const age of [52,17,26,70]){
 await page.goto(server.resolvedUrls.local[0]);
 await page.evaluate(async age=>{
  localStorage.clear();
  const {Lives}=await import('/src/lives.ts'),life=await import('/src/life.ts'),{enroll}=await import('/src/childhood.ts');
  const s=life.createLife(123,false,{countryId:'IN'});s.ageMonths=age*12;s.cash=84000;s.money.savings=65340;
  s.money.lines.salary=50000;s.money.lines.rent=12000;s.money.lines.food=5600;s.teen.score=82;
  if(age===17){enroll(s);s.child.enrollmentNotice=false}
  else{
   s.teen.finished=s.teen.graduation=true;s.university.mode='work';
   if(age===52){
    const {hire}=await import('/src/work.ts'),{careers}=await import('/src/data/careers.ts');
    careers.some(r=>!r.illegal&&r.key!=='founder'&&hire(s,r));s.work.notice='';
    s.degree={major:'civil',track:'bachelor',gpa:80};
    s.relations.partner=(await import('/src/relationships.ts')).profile(s,'friends',{name:'Ari',age});
   }
  }
  life.syncPlannerSchedule(s,false);s.plannerNotice=false;
  life.record(s,'A friend stopped by after work.',['friend']);life.record(s,'You received interest on savings.',['money']);
  const l=new Lives();l.writeSettings({hints:false,sound:false,reduceMotion:true});l.create(s);
 },age);
 await page.reload();await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.locator('.dock').waitFor();
 for(const title of await page.evaluate(async()=> (await import('/src/ui/rows.ts')).rows.map(r=>r.title)))expected.add(title);
 for(const tab of ['Life','Career','Money','People','Activities']){
  await page.locator('.dock').getByRole('button',{name:tab}).click();
  if(age===52&&['Life','Career','Money'].includes(tab)){
   await page.waitForTimeout(300);await page.screenshot({path:'screenshots/fixes/'+tab+'.png'});
  }
  for(const name of await page.locator('.topic:visible').evaluateAll(bs=>bs.map(b=>b.ariaLabel))){
   if(seen.has(name))continue;
   console.log(age,tab,name);
   const row=page.locator('.topics').getByRole('button',{name,exact:true});
   await row.evaluate(el=>el.scrollIntoView({block:'center'}));await row.click();
   if(name==='Daily plan'){
    await page.getByRole('heading',{name,exact:true}).waitFor();await page.getByRole('button',{name:'Back to life'}).click();await page.locator('.dock').waitFor();
   }else{
    const d=page.locator('.detail-page[open]');
    await d.getByRole('heading',{name,exact:true}).first().waitFor();await d.locator('.backRow').click()
   }
   seen.add(name)
  }
 }
 if(age===52)for(let i=0;i<10;i++){
  await page.locator('.portrait').click();await page.locator('.me-head').waitFor();await page.keyboard.press('Escape');
  await page.locator('.me-head').waitFor({state:'hidden'});
  if(await page.locator('.time-scale').count()!==1||await page.locator('.time-scale img').count()!==1)throw Error('toggle count');
 }
 await page.evaluate(()=>document.documentElement.dataset.theme='dark');
 if(!await page.locator('.tile img').first().evaluate(v=>v.naturalWidth>0))throw Error('icon');
 }
 const missing=[...expected].filter(v=>!seen.has(v));console.log('Checked',seen.size,'missing',missing,'errors',errors);
 if(errors.length||missing.length)process.exitCode=1;
}catch(e){console.error(String(e).slice(0,600));process.exitCode=1}finally{await browser?.close();await server.close()}
