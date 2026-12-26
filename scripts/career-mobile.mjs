import {createServer} from 'vite';
import {existsSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {careerTest as c} from '../src/config.ts';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const executablePath=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>existsSync(p));
const server=await createServer({server:{host:'127.0.0.1',port:0,hmr:false,watch:null}});
let browser,page;
const errors=[];
try{
 await server.listen();browser=await chromium.launch({headless:true,executablePath});
 page=await browser.newPage({viewport:{width:c.width,height:c.height}});
 page.setDefaultTimeout(8000);
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(server.resolvedUrls.local[0]);
 const label=text=>page.getByText(text,{exact:true}).first();
 const click=text=>label(text).click();
 const shot=async key=>{
  const path='screenshots/careers/'+key+'.png';mkdirSync('screenshots/careers',{recursive:true});
  await page.screenshot({path});
 };
 const dev=async name=>{await page.keyboard.press('Alt+j');await click(name);await page.locator('dialog[open]').waitFor({state:'hidden'})};
 await label('Begin a life').waitFor();
 await dev('Plan doctor route');
 await click('Career');
 await click('Career guide');
 await click('Medicine, health and care');
 await click('Doctor');await page.locator('dialog[open] button').filter({hasText:/Start.*Medicine/i}).first().waitFor();

 await page.locator('summary').filter({hasText:/^Doctor$/}).first().scrollIntoViewIfNeeded();
 const info=await page.locator('summary').filter({hasText:/^Doctor$/}).first().evaluate(el=>el.parentElement.innerText);
 if(!/internship/i.test(info)||!/licence/i.test(info))throw Error(info);
 await shot('doctor');
 await page.locator('dialog[open] button').filter({hasText:/Start.*Medicine/i}).first().click();
 await page.locator('dialog[open]').getByText(/Enrolled|In progress/).first().waitFor();
 await page.locator('dialog[open] .backRow').first().click();
 await dev('Jump to qualified electrician');
 if(!await page.locator('.career-task').count())await click('Career');
 const task=page.locator('.career-task').first();await task.waitFor();await task.scrollIntoViewIfNeeded();
 if(!await task.evaluate(el=>getComputedStyle(el.parentNode).gridTemplateColumns.split(' ').length===2&&el.scrollWidth<=el.clientWidth+1))throw Error('Task grid overflow');
 await shot('tasks');
 await click('Career path');await label('Installation').waitFor();await shot('ladder');
 await page.locator('dialog[open] .backRow').first().click();
 await click('Workplace decision');await page.locator('dialog[open] button').nth(1).waitFor();await shot('event');
 await page.locator('dialog[open] button').nth(1).click();
 if(errors.length)throw Error(errors.join(' '));
 console.log('390x844 guide, enrolment, electrician grid, rank ladder and decision passed. Zero console errors.');
}catch(e){console.error(errors,(await page?.locator('body').innerText())?.slice(-850));throw e}
finally{await browser?.close();await server.close()}
