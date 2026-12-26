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
 page.setDefaultTimeout(6500);mkdirSync('screenshots/business',{recursive:true});
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(server.resolvedUrls.local[0]);
 await page.evaluate(async()=>{
  const {Lives}=await import('/src/lives.ts'),life=await import('/src/life.ts');
  const s=life.createLife(123,false,{countryId:'IN'});s.ageMonths=360;s.cash=100000000;s.teen.score=82;
  s.teen.finished=s.teen.graduation=true;s.university.mode='work';life.syncPlannerSchedule(s,false);s.plannerNotice=false;
  const l=new Lives();l.writeSettings({hints:false,sound:false,reduceMotion:true});l.create(s);
 });
 await page.reload();
 const d=page.locator('.detail-page[open]');
 const click=async(name,scope=d)=>{
  const toast=d.locator('.activity-result');if(await toast.count())await toast.first().evaluate(b=>b.click());
  const item=scope.getByRole('button',{name,exact:typeof name==='string'}).first();
  await item.evaluate(el=>el.scrollIntoView({block:'center'}));
  await item.click();
 };
 const snap=async name=>{await page.waitForTimeout(160);await page.screenshot({path:'screenshots/business/'+name+'.png'})};
 await click('Continue',page);await click('Career',page.locator('.dock'));
 await click('Businesses',page.locator('.topics'));await click('Start a business');
 await click(/^Restaurant ·/);await d.locator('input').fill('Garden Table');await click(/^Own cash/);
 await snap('idea');
 for(let i=0;i<3;i++)await click(/Advance business stage/);
 await d.locator('.firm-summary').filter({hasText:'Established'}).waitFor();
 await snap('established');
 for(const name of ['Products','Suppliers','Staff','Equipment','Marketing','Accounts','Compliance','Expansion']){
  await click(name,d.locator('.shortcuts'));await d.getByRole('heading',{name,exact:true}).waitFor();
  if(name==='Accounts')for(let i=0;i<12;i++)await click(/^Add cash/);
  if(name==='Expansion'){
   await click('Start project');
   if(await d.getByRole('button',{name:'Start project'}).count())throw Error('project not funded');
  }
  console.log(name);await snap(name);await click('Back');
 }
 console.log('console errors',errors.length,errors.slice(0,2));if(errors.length)process.exitCode=1;
}catch(e){console.log(String(e).slice(0,420));process.exitCode=1}finally{await browser?.close();await server.close()}
