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
 page.setDefaultTimeout(6500);mkdirSync('screenshots/ui',{recursive:true});
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 const click=name=>page.getByRole('button',{name,exact:true}).last().click();
 const shot=async name=>{
  await page.waitForTimeout(420);
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).filter(v=>v.clientWidth).map(v=>v.decode().catch(()=>{})))});
  await page.screenshot({path:'screenshots/ui/'+name+'.png'});
  console.log(name);
 };
 try{
 await page.goto(server.resolvedUrls.local[0]);
 await page.evaluate(async()=>{
  const {Lives}=await import('/src/lives.ts'),life=await import('/src/life.ts'),{enroll}=await import('/src/childhood.ts');
  const s=life.createLife(42,false,{countryId:'GB'});s.ageMonths=300;s.cash=4120;s.teen.finished=s.teen.graduation=true;s.university.mode='work';
  s.money.savings=730;s.money.lines.salary=3200;s.money.lines.rent=900;
  life.syncPlannerSchedule(s,false);s.plannerNotice=false;
  for(const text of ['An old friend stopped by after work.','The savings account earned interest.','You spent the afternoon sketching at the park.'])life.record(s,text,[text.startsWith('An')?'friend':text.startsWith('The')?'money':'activity']);
  const slots=new Lives();slots.writeSettings({hints:false,sound:false});slots.create(s);
 });
 await page.reload();await click('Continue');
 for(const tab of ['Career','Money','People','Activities','Life']){
  await page.locator('.dock').getByRole('button',{name:tab,exact:true}).click();
  if(tab!=='Life')await page.locator('.topic').first().waitFor();
  await shot(tab.toLowerCase());
 }
 await click('Me');await page.locator('.me-head').waitFor();await shot('me');await page.keyboard.press('Escape');
 await page.locator('.ring').click();await page.locator('.planner-content').waitFor();await shot('planner');await click('Back to life');
 await page.locator('.float .time-scale').click();await page.locator('.time-scale').filter({hasText:'Year'}).waitFor();await shot('year');
 await click('Settings');await shot('settings');await page.getByLabel('Dark mode',{exact:true}).selectOption('dark');
 await page.keyboard.press('Escape');await page.locator('html[data-theme=dark]').waitFor();await shot('dark');
 await click('Settings');for(let i=0;i<7;i++)await page.locator('dialog[open] .version-number').click();
 const dev=page.getByRole('dialog',{name:'Developer tools'});
 await dev.getByLabel('Trigger event').selectOption('toyTaken');await dev.getByRole('button',{name:'Trigger event'}).click();
 await page.locator('.event-card[open] .storyArt img').waitFor();await shot('event');
 }finally{if(errors.length)throw Error(errors.join(' | '))}
 console.log('No console errors');
}finally{await browser?.close();await server.close()}
