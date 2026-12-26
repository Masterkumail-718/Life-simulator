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
 page.setDefaultTimeout(6500);mkdirSync('screenshots/activities',{recursive:true});
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(2400);
 const click=async (scope,name)=>scope.getByRole('button',{name,exact:true}).click();
 for(const age of [2,8,15,25,40])try{
 await page.goto(server.resolvedUrls.local[0]);
 await page.evaluate(async age=>{
  localStorage.clear();
  const {Lives}=await import('/src/lives.ts'),life=await import('/src/life.ts');
  const s=life.createLife(123,false,{countryId:'IN'});s.ageMonths=age*12;s.cash=84000;s.teen.money=500;
  if(age>=18){s.teen.finished=s.teen.graduation=true;s.university.mode='work'}
  s.stats.energy=.8;s.stats.happiness=.5;s.stats.fitness=.4;s.stats.curiosity=.5;
  life.syncPlannerSchedule(s,false);s.plannerNotice=false;
  const l=new Lives();l.writeSettings({hints:false,sound:false,reduceMotion:true});l.create(s);
 },age);
 await page.reload();await click(page,'Continue');
 const dock=page.locator('.dock');await dock.waitFor();
 await page.locator('.slim button').last().click();
 await page.locator('.version-number:visible').last().evaluate(v=>{for(let i=0;i<7;i++)v.click()});
 await page.getByLabel('Jump to age').fill(String(age));await click(page,'Jump');
 await page.waitForTimeout(350);
 await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
 await click(dock,'Activities');
 const d=page.locator('.detail-page[open]');
 const wrong=await page.evaluate(async age=>{
 const {catalog}=await import('/src/data/activities/catalog.ts');
 const titles=Array.from(document.querySelectorAll('.topic'),v=>v.ariaLabel);
 return titles.filter(t=>catalog.some(e=>e.title===t)&&!catalog.some(e=>e.title===t&&age>=e.minAge&&age<=e.maxAge))
 },age);
 if(wrong.length)throw Error(wrong.join());
 await page.screenshot({path:'screenshots/activities/'+age+'.png'});
 const choices=age===2?['Tummy time','Shake a rattle','Splash in the bath']:age===8?['Ride a bike','Kick a ball','Fly a kite']:age<30?['Go jogging','Yoga','Swimming']:['Morning run','Swim','Golf'];
 for(const title of choices){
 await click(page.locator('.topics'),title);
 await d.getByRole('button',{name:/Go solo/}).click();
 const card=page.locator('.activity-result');await card.waitFor();
 const chips=await card.locator('span.gain,span.loss').evaluateAll(ns=>ns.map(v=>v.querySelector('img')&&/[↑↓].*[+\-]\d/.test(v.textContent)?v.textContent:''));
 if(!chips.every(Boolean)||!chips.some(v=>v.includes('Energy'))||!chips.some(v=>v.includes(age===2?'Happiness':age===8&&title==='Fly a kite'?'Curiosity':'Fitness')))throw Error(title+JSON.stringify(chips));
 await card.click();
 }
 await click(dock,'People');await click(page.locator('.topics'),'Family');
 await d.locator('.together summary').first().click();
 console.log(age,'OK',await d.locator('.together details[open] button').count())
 }catch(e){console.log(age,String(e).slice(0,205));process.exitCode=1}
 console.log('errors',errors.length,errors.join().slice(0,150))
}finally{await browser?.close();await server.close()}
