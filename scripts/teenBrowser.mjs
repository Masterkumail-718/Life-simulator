import {createServer} from 'vite';
import {existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {homedir} from 'node:os';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>existsSync(p));
const server=await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null}});
let browser;
try{
 await server.listen();
 browser=await chromium.launch({headless:true,executablePath});
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(server.resolvedUrls.local[0]);
 await page.getByText('Begin a life',{exact:true}).waitFor();
 await page.evaluate(async()=>{
  const {createLife,syncPlannerSchedule}=await import('/src/life.ts');
  const {Lives}=await import('/src/lives.ts');
  const {enroll}=await import('/src/childhood.ts');
  const {syncCampus}=await import('/src/campus.ts');
  const {createPlanner}=await import('/src/sim/planner.ts');
  const s=createLife(42,false,{countryId:'US'});s.ageMonths=156;s.timeScale='year';
  s.planner=createPlanner(13,'Study hard');enroll(s);syncCampus(s);syncPlannerSchedule(s,false);
  s.child.enrollmentNotice=false;
  const lives=new Lives();lives.writeSettings({hints:false,reduceMotion:true});lives.create(s);
 });
 await page.reload();
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 const until=Date.now()+180000;
 let grades=false,graduated=false,opened=false;
 while(Date.now()<until){
  const state=await page.evaluate(()=>{
   const modal=[...document.querySelectorAll('dialog[open]')].at(-1);
   if(modal){
    if(modal.inert)return '';
    const buttons=[...modal.querySelectorAll('button:enabled')];
    const school=modal.querySelectorAll('progress').length===8;
    const graduation=modal.innerText.includes('Best subject');
    const b=buttons.find(v=>v.innerText==='Done'||v.innerText==='Back to life')||modal.querySelector('button.primary:enabled')||buttons[0];
    b?.click();return school?'grades':graduation?'graduated':'';
   }
   if(document.querySelector('.end-card-copy'))return 'end';
   if(document.querySelector('#ui[inert]'))return '';
   return document.querySelector('.nav-age:not(.baby-action):enabled:not([hidden])')?'main':'';
  });
  if(state==='end')break;
  if(state==='grades')grades=true;
  if(state==='graduated')graduated=true;
  if(state==='main'){
   if(!opened){await page.getByText('Career',{exact:true}).first().click();opened=true}
   else if(grades)await page.locator('.nav-age:not(.baby-action):visible').click();
  }
  if(errors.length)break;
  await page.waitForTimeout(180);
 }
 if(!grades||!graduated||errors.length||!(await page.locator('.end-card-copy').count()))throw Error(JSON.stringify({grades,graduated,errors,screen:(await page.locator('body').innerText()).slice(-280)}));
 console.log('390×844 • 13–18 • grades and graduation • zero console errors');
}finally{await browser?.close();await server.close()}
