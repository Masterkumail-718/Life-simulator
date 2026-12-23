import {createServer} from 'vite';
import {existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {uni,life,relations} from '../src/config.ts';
const require=createRequire(import.meta.url),c=uni.sample;
const {chromium}=require(process.env.PLAYWRIGHT_PATH||join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>existsSync(p));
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
 await page.evaluate(async({seed,age,month})=>{
  const {createLife}=await import('/src/life.ts');
  const {Lives}=await import('/src/lives.ts');
  const {hire}=await import('/src/work.ts');
  const {byKey}=await import('/src/data/careers.ts');
  const {createPlanner}=await import('/src/sim/planner.ts');
  const s=createLife(seed,false,{countryId:'US'});s.ageMonths=age*month;s.timeScale='month';
  s.planner=createPlanner(age);s.teen.graduation=true;s.teen.finished=true;hire(s,byKey.barista);
  s.money.savings=s.country.medianIncomeUSD;
  const lives=new Lives();lives.writeSettings({hints:false,reduceMotion:true});lives.create(s);
 },{seed:relations.sim.seed,age:relations.sim.measure,month:life.monthsPerYear});
 await page.reload();
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 const until=Date.now()+c.timeout;
 let last='',done=false;const seen=new Set();
 while(Date.now()<until&&!errors.length){
  const step=await page.evaluate(({advance,asked})=>{
   const save=JSON.parse(localStorage.getItem('life.lives.v3.life-1'));
   const h=save.relations,p=h.partner;
   if(asked&&!h.problem&&p?.stage==='married')return 'done';
   const panel=[...document.querySelectorAll('dialog[open]')].at(-1);
   if(panel?.inert||(!panel&&document.querySelector('#ui[inert]')))return '';
   const root=panel||document;
   const buttons=[...root.querySelectorAll('button:enabled')].filter(v=>v.getClientRects().length);
   const find=name=>buttons.find(v=>v.textContent.trim()===name);
   function click(btn,result){if(!btn)return '';btn.click();return result||btn.textContent.trim()}
   if(panel){
    if(panel.querySelector('h2')?.textContent!=='Relationships')return click(find('Done')||find('Continue')||find('Pass')||buttons[0]);
    if(h.card)return click(find('Continue'),'wedding');
    if(h.problem&&p?.stage==='married')return click(find('Talk honestly')||find('Forgive'),'problem');
    if(find('Continue'))return click(find('Continue'));
    if(find('Accept introduction'))return click(find('Accept introduction'),'met');
    if(find('Listen and make time'))return click(find('Listen and make time'));
    if(find('Say yes'))return click(find('Say yes'),'engaged');
    if(find('Celebrate together'))return click(find('Celebrate together'));
    if(!p&&find('Meet through friends'))return click(find('Meet through friends'));
    if(p?.stage==='met')return click(find('Ask for more'),'dating');
    if(p?.stage==='partner'&&p.bond>=.56&&p.trust>=.56)return click(find('Propose'),'engaged');
    if(p?.stage==='engaged')return click(find('Plan wedding')||find('Plan commitment ceremony'));
    if(p?.stage==='married')return click(find('Talk through a problem'),'discuss');
    if(find('Spend time'))return click(find('Spend time'));
    if(p?.stage==='dating'&&p.bond>=.49)return click(find('Ask for more'),'partner');
    return click(find('Back to life')||buttons[0],'advance');
   }
   const list=document.querySelector('.person-list');
   if(list)return click(list.querySelector('button.primary'));
   if(advance===save.ageMonths||(!p&&h.met===save.ageMonths))return click(document.querySelector('.nav-age:not(.baby-action):enabled:not([hidden])'),'age');
   return click(find('Relationships'));
  },{advance:last==='advance'?await page.evaluate(()=>JSON.parse(localStorage.getItem('life.lives.v3.life-1')).ageMonths):-1,asked:seen.has('problem')});
  if(step==='done'){done=true;break}
  if(step){last=step;seen.add(step)}
  await page.waitForTimeout(c.poll);
 }
 if(!done||!['met','dating','engaged','wedding','problem'].every(key=>seen.has(key))||errors.length)throw Error(JSON.stringify({last,seen:[...seen],errors,screen:(await page.locator('body').innerText()).slice(-300)}));
 console.log('390×844 · meeting, dating, engagement, wedding and marriage discussion completed. Zero console errors.');
}finally{await browser?.close();await server.close()}
