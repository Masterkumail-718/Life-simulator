import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { createServer } from 'vite';

const candidates = process.env.CHROME_PATH ? [process.env.CHROME_PATH] : process.platform === 'win32'
  ? ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']
  : process.platform === 'darwin' ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'] : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
const chromePath = candidates.find((candidate) => existsSync(candidate));
if (!chromePath) throw new Error('Set CHROME_PATH to a Chrome or Chromium executable.');

const vite = await createServer({
  configFile: resolve(process.cwd(), 'vite.config.ts'),
  server: { host: '127.0.0.1', port: 0, strictPort: false, watch: null, hmr: false },
});
let chrome;
let socket;
let nextId = 0;
const pending = new Map();
const errors = [];

try {
  await vite.listen();
  const address = vite.httpServer.address();
  const appUrl = `http://127.0.0.1:${address.port}/`;
  const debugPort = 20000 + Math.floor(Math.random() * 20000);
  const profile = await mkdtemp(join(tmpdir(), 'life-sim-headless-'));
  chrome = spawn(chromePath, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-extensions',
    '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required',
    `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore', windowsHide: true });

  let targets;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      if (targets.some((item) => item.type === 'page')) break;
    } catch {}
    await delay(100);
  }
  const target = targets?.find((item) => item.type === 'page');
  if (!target) throw new Error('Chrome did not expose a headless page target.');

  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, reject) => {
    socket.addEventListener('open', resolveOpen, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      errors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(' '));
    }
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text);
    if (message.id && pending.has(message.id)) {
      const { resolve: done, reject } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : done(message.result);
    }
  });

  function command(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolveCommand, rejectCommand) => {
      pending.set(id, { resolve: resolveCommand, reject: rejectCommand });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }

  async function waitFor(expression, description, timeout = 15000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (await evaluate(expression)) return;
      await delay(100);
    }
    const page = await evaluate(`document.body?.innerText.slice(-1800) ?? ''`);
    throw new Error(`Timed out waiting for ${description}. Page text: ${page}`);
  }

  async function clickButton(label) {
    const found = await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(label)} || x.textContent.trim().endsWith(${JSON.stringify(label)}) || x.getAttribute('aria-label')===${JSON.stringify(label)}); if(!b || b.disabled) return false; b.click(); return true; })()`);
    if (!found) throw new Error(`Could not click button “${label}”.`);
  }

  async function openDeveloperMenu() {
    const opened = await evaluate(`(() => { const b=document.querySelector('button.version-number'); if(!b) return false; for(let i=0;i<7;i++) b.click(); return true; })()`);
    if (!opened) throw new Error('Version button is missing.');
    await waitFor(`[...document.querySelectorAll('dialog[open]')].some(d=>d.innerText.includes('Developer tools'))`, 'developer tools');
  }

  async function dismissFeatureHint() {
    await waitFor(`!document.querySelector('#ui[inert]')`, 'feature screen to become interactive');
    const visible = await evaluate(`[...document.querySelectorAll('dialog[open]')].some(d=>d.innerText.includes('A new feature'))`);
    if (!visible) return;
    const closed = await evaluate(`(() => { const d=[...document.querySelectorAll('dialog[open]')].find(x=>x.innerText.includes('A new feature')); const b=[...d?.querySelectorAll('button')??[]].find(x=>x.textContent.trim()==='Done'); if(!b)return false; b.click(); return true; })()`);
    if (!closed) throw new Error('Could not dismiss the feature hint.');
    await waitFor(`[...document.querySelectorAll('dialog[open]')].every(d=>!d.innerText.includes('A new feature'))`, 'feature hint to close');
  }

  async function chooseCountry(country, wealth) {
    const changed = await evaluate(`(() => { const rows=[...document.querySelectorAll('dialog[open] label')]; const country=rows.find(x=>x.textContent.includes('New life country'))?.querySelector('select'); const band=rows.find(x=>x.textContent.includes('New life family spread'))?.querySelector('select'); if(!country||!band)return false; country.value=${JSON.stringify(country)}; band.value=${JSON.stringify(wealth)}; return country.value===${JSON.stringify(country)}; })()`);
    if (!changed) throw new Error(`Could not set new-life country to ${country}.`);
    await clickButton('Start a new life with these settings');
    await waitFor(`!document.querySelector('dialog[open]') && document.querySelector('.age-label')?.textContent.startsWith('0 years')`, `new life for ${country}`, 20000);
    await delay(650);
    const actual = await evaluate(`(() => { const index=JSON.parse(localStorage.getItem('life.slots.v3')||'[]'); const key=index[0]&&'life.lives.v3.'+index[0].id; return key ? JSON.parse(localStorage.getItem(key)).country.id : null; })()`);
    if (actual !== country) throw new Error(`Expected country ${country}; save contains ${actual}.`);
  }

  const readLife = `JSON.parse(localStorage.getItem('life.lives.v3.life-1') || '{}')`;
  async function finishTurn(targetMonth) {
    await waitFor(`(() => {
      const dialog = document.querySelector('dialog[open]:not([inert])');
      if (dialog) {
        const reply = dialog.querySelector('button.primary:not(:disabled)') || dialog.querySelector('button:not(:disabled)');
        reply?.click();
        return false;
      }
      const life = ${readLife};
      const interactive = !document.querySelector('#ui[inert]');
      return life.ageMonths >= ${targetMonth} && !life.child?.advanceRemaining
        && (interactive || document.querySelector('[data-scene="end"]'));
    })()`, `completed turn through month ${targetMonth}`, 110000);
  }

  async function advanceTo(targetMonth) {
    let month = await evaluate(`${readLife}.ageMonths`);
    while (month < targetMonth) {
      await waitFor(`!!document.querySelector('.nav-age:not([hidden]):not(:disabled)') && !document.querySelector('#ui[inert],dialog[open]')`, 'age button');
      const scale = await evaluate(`${readLife}.timeScale`);
      const expected = Math.min(216, month + (scale === 'year' ? 12 : 1));
      await clickButton('AGE UP');
      await finishTurn(expected);
      month = await evaluate(`${readLife}.ageMonths`);
      if (month !== expected) throw new Error(`Expected month ${expected}, got ${month}.`);
    }
  }

  await command('Runtime.enable');
  await command('Log.enable');
  await command('Page.enable');
  await command('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await command('Page.navigate', { url: appUrl });
  await waitFor(`document.body?.innerText.includes('Begin a life')`, 'start screen');
  await delay(650);
  const viewport = await evaluate(`({width:innerWidth,height:innerHeight})`);
  if (viewport.width !== 390 || viewport.height !== 844) throw new Error(`Unexpected viewport ${viewport.width}x${viewport.height}.`);

  const results = [];
  for (const [country, wealth, schoolStage] of [['US', 'middle', 'Middle school'], ['PK', 'lower_middle', 'Middle school'], ['JP', 'upper_middle', 'Lower secondary']]) {
    await openDeveloperMenu();
    await chooseCountry(country, wealth);
    await clickButton('4×');
    await finishTurn(36);
    await advanceTo(37);
    await clickButton('Month');
    await dismissFeatureHint();
    await advanceTo(157);
    await clickButton('Career');
    await waitFor(`document.querySelector('.career-summary h2')?.textContent.includes(${JSON.stringify(schoolStage)}) || document.querySelector('.career-summary h2')?.textContent === 'Homeschool'`, `school stage in ${country}`);
    await waitFor(`document.querySelector('dialog[open]')?.getAttribute('aria-label') === 'A new feature'`, 'first Career hint');
    await dismissFeatureHint();
    await clickButton('Back to life');
    await waitFor(`!!document.querySelector('.main-page') && !document.querySelector('#ui[inert]')`, 'return from Career');
    await clickButton('Planner');
    await waitFor(`!!document.querySelector('.planner-total')`, `planner in ${country}`);
    await waitFor(`document.querySelector('dialog[open]')?.getAttribute('aria-label') === 'A new feature'`, 'first Planner hint');
    await dismissFeatureHint();
    const planner = await evaluate(`({total:document.querySelector('.planner-total')?.textContent, sliders:document.querySelectorAll('.planner-range').length})`);
    if (!planner.total?.includes('24 / 24') || planner.sliders !== 8) throw new Error(`Planner check failed in ${country}: ${JSON.stringify(planner)}.`);
    const edit = await evaluate(`(() => {
      const slider = document.querySelector('.planner-range');
      slider.focus();
      slider.value = '5';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.value = '6';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      return slider.isConnected && document.activeElement === slider && slider.value === '6'
        && document.querySelector('.planner-total').textContent.includes('24 / 24');
    })()`);
    if (!edit) throw new Error(`Planner slider lost focus or its day total in ${country}.`);
    await delay(650);
    await clickButton('Back to life');
    await waitFor(`!document.querySelector('.subpage')`, `return to life in ${country}`);
    await delay(650);
    await advanceTo(216);
    await waitFor(`document.body?.innerText.includes('Chapter one complete')`, `age-cap chapter card in ${country}`);
    if (!(await evaluate(`!![...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Start a new life')`))) throw new Error(`New-life action is missing from the age-cap card in ${country}.`);
    results.push(`${country}: birth through age 18 via normal controls, school stage, month/year turns, and focused planner edits`);
    console.log(results.at(-1));
    if (country !== 'JP') {
      await evaluate(`(() => { localStorage.clear(); location.reload(); return true; })()`);
      await waitFor(`document.body?.innerText.includes('Begin a life')`, 'fresh start screen');
      await delay(650);
    }
  }

  await delay(400);
  if (errors.length) throw new Error(`Browser console errors:\n${[...new Set(errors)].join('\n')}`);
  console.log(`Headless Chrome ${viewport.width}x${viewport.height} passed:`);
  console.log(results.map((result) => `- ${result}`).join('\n'));
} finally {
  try { socket?.send(JSON.stringify({ id: ++nextId, method: 'Browser.close', params: {} })); } catch {}
  socket?.close();
  chrome?.kill();
  await vite.close();
}
