import {createServer} from 'vite';
import {existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {uni,life,work,assets,finance} from '../src/config.ts';
const require=createRequire(import.meta.url),c=uni.sample;
const {chromium}=require(process.env.PLAYWRIGHT_PATH||join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>existsSync(p));
const money=process.argv.includes('--money'),careers=money||process.argv.includes('--careers');
const server=await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null}});
let browser;
try{
 await server.listen();
 browser=await chromium.launch({headless:true,executablePath});
 const page=await browser.newPage({viewport:{width:c.width,height:c.height}});
 const errors=[];
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(server.resolvedUrls.local[0]);
 await page.getByText('Begin a life',{exact:true}).waitFor();
 await page.evaluate(async({seed,age,month,money})=>{
  const {createLife,syncPlannerSchedule}=await import('/src/life.ts');
  const {Lives}=await import('/src/lives.ts');
  const {enroll}=await import('/src/childhood.ts');
  const {syncCampus}=await import('/src/campus.ts');
  const {createPlanner}=await import('/src/sim/planner.ts');
  const s=createLife(seed,false,{countryId:'US'});s.ageMonths=age*month;s.timeScale='year';
  s.planner=createPlanner(age,'Study hard');enroll(s);syncCampus(s);syncPlannerSchedule(s,false);
  s.child.enrollmentNotice=false;
  if(money){s.teen.finished=true;s.teen.graduation=true;s.teen.score=75;s.teen.eligibility=3;s.timeScale='month'}
  const lives=new Lives();lives.writeSettings({hints:false,reduceMotion:true});lives.create(s);
 },{seed:money?assets.sim.seed:c.seed,age:money?life.finalAge:c.start,month:life.monthsPerYear,money});
 await page.reload();
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 const until=Date.now()+c.timeout;
 let last='',done=false,grad=false;
 while(Date.now()<until&&!errors.length){
  const state=await page.evaluate(({careers,months,money,vehicle})=>{
   const save=JSON.parse(localStorage.getItem('life.lives.v3.life-1')||'{}');
   const working=careers&&save.university?.mode==='work';
   if(!money&&working&&(save.work.job?.months??0)+save.work.history.reduce((n,v)=>n+v.to-v.from,0)>=months)return 'done';
   const panel=[...document.querySelectorAll('dialog[open]')].at(-1);
   if(panel){
    if(panel.inert)return '';
    const buttons=[...panel.querySelectorAll('button:enabled')].filter(v=>v.getClientRects().length);
    const find=name=>buttons.find(b=>b.textContent.trim().startsWith(name));
    const text=panel.innerText;
    if(money&&find('Start working')){find('Start working').click();return 'working'}
    if(money&&panel.querySelector('h2')?.textContent==='Money'){
     const m=save.money;
     if(m.housing==='rented'&&m.loans.bank.balance>0&&m.vehicle===vehicle&&save.work.job)return 'done';
     for(const box of panel.querySelectorAll('details'))box.open=true;
     const available=[...panel.querySelectorAll('button:enabled')];
     const get=name=>available.find(v=>v.textContent.startsWith(name));
     const action=get('Continue')||(m.loanMonth!==save.ageMonths&&(
        m.housing!=='rented'?get('Rent a home · Small city'):!m.loans.bank.balance?get('Take a loan · Bank loan'):get('Buy outright · Used car')));
     const chosen=action||get('Back to life')||available[0];chosen?.click();return chosen?.textContent;
    }
    if(careers&&text.includes('Higher study')&&find('Start working')){
     find('Start working').click();return 'working';
    }
    if(working){
     const list=buttons.filter(v=>v.innerText.includes('hours/week')&&!/thief|ring runner|scammer|smuggler|gang member|burglar|fraudster|hacker for hire|enforcer|crime boss/i.test(v.innerText));
     const b=find('Ask for guidance')||find('Continue')||find('Pass')||find('Done')||list[0]||find('Back to life')||buttons[0];
     b?.click();return b?.innerText;
    }
    const b=find('University or college')||find('Plan your funding')||find('Check waiting list')||
      find('Student loan · Off')||find('Enrol')||find('Retake entrance assessment')||find('History ·')||
      find('Stay with family')||find('Ask for help and spend energy')||find('Done')||find('Continue')||
      panel.querySelector('button.primary:enabled')||buttons[0];
    if(text.includes('Higher study')&&text.includes('After school'))return 'done';
    b?.click();
    return text.includes('Best course')?'degree':b?.textContent?.trim();
   }
   if(document.querySelector('#ui[inert]'))return '';
   if(money&&working&&save.work.job?.months>0&&!save.child.advanceRemaining&&save.money.loanMonth!==save.ageMonths){
    const tab=[...document.querySelectorAll('button')].find(v=>v.textContent.trim()==='Money');
    if(tab){tab.click();return 'money'}
   }
   if(working&&!save.work.job&&!save.work.prison&&!save.child.advanceRemaining){
    const tab=[...document.querySelectorAll('button')].find(v=>v.textContent.trim()==='Career');
    if(tab){tab.click();return 'search'}
   }
   const age=document.querySelector('.nav-age:not(.baby-action):enabled:not([hidden])');
   if(age){age.click();return 'age'}
   return '';
  },{money,vehicle:finance.sim.vehicle,careers,months:work.sim.workYears*life.monthsPerYear});
  if(state==='degree')grad=true;
  if(state==='done'){done=true;break}
  if(state)last=state;
  await page.waitForTimeout(c.poll);
 }
 if(!done||(!money&&!grad)||errors.length)throw Error(JSON.stringify({last,grad,errors,screen:(await page.locator('body').innerText()).slice(-380)}));
 if(money)console.log("Passed first job, first rent, bank loan and used car at 390×844, zero console errors.");
 else if(careers)console.log('Passed graduation and five years of employment at 390×844, zero console errors.');
 else console.log('Passed 17 through degree and higher study choice at 390×844. No console errors.');
}finally{await browser?.close();await server.close()}
