import {legacyResult} from "./ui/leisure";
import { childhood, life, task04, task05 } from './config';
import { activities } from './data/activities';
import { events } from './data/events';
import type { PersonId } from './data/family';
import {
  automaticChild, autoChoice, autoplayActivity, doParent, enroll, giveCare, homework, type ParentActivity, type Subject,
} from './childhood';
import { answerQuiz, finishQuiz, loadGrade, startQuiz } from './quiz';
import { CareerScreen, QuizScreen } from './careerScreens';
import { activityLock, advanceMonth, changeStats, createLife, doActivity, endingMonth, interact, monthsPerTurn, requiresEnding, resolveEvent, schoolDisplayName, syncPlannerSchedule, yearsAt, type Save } from './life';
import { actionPoints } from './sim/planner';
import { FirstRainScene, SceneManager, wait } from './manager';
import {
  BirthScene, EndCard, EventCard, MomentCard, MainScene, PersonProfile, RelationshipsScreen, StartScene,
  button, closeDialog, closeHeader, dialog, element, openDialog, type SettingsOptions, PlannerScreen, LifeLogScreen,
} from './screens';
import { chooseMoment, momentDelay, momentRemaining, openMoment } from './baby';
import { doCampus, syncCampus } from './campus';
import { Lives, applyAccessibilitySettings } from './lives';
import { LivesScreen, storageMessage } from './livesScreen';
import './style.css';
import { featureRegistry, markFeatureSeen, type FeatureId } from './sim/features';
import { isPaid, setPaid, slotLimit } from './entitlements';
import { countries } from './data/countries';
import { traits, traitLabels } from './data/traits';
import { worldUi } from './data/worldUi';
import { statNames } from './life';

const manager = new SceneManager();
const lives = new Lives();
let activeId: string | undefined;
let save: Save | undefined;
let { sound, autoplay, frequency } = lives.settings;
let busy = false;
let main: MainScene | undefined;
let timer: number | undefined;
let babyTimer: number | undefined;
let responseTimer: number | undefined;
let babyDue: number | undefined;
let paused = false;
let speed: number = childhood.speeds[0];
let versionTapCount = 0;

function tapVersion() {
  if (!import.meta.env.DEV) return;
  versionTapCount++;
  if (versionTapCount < 7) return;
  versionTapCount = 0;
  developerMenu();
}

function applyAccessibility() {
  document.documentElement.dataset.hints=lives.settings.hints?'on':'off';
  applyAccessibilitySettings(document.documentElement, lives.settings);
}
applyAccessibility();

function commit(next: Save) {
  save = next;
  if (activeId) lives.save(activeId, next);
  main?.updateStorage();
}

function schedule() {
  window.clearTimeout(timer);
  scheduleBaby();
  if (!main || !save || save.legacy.ending || busy || paused || save.baby.card || (!automaticChild(save) && !autoplay) || save.pending.length) return;
  timer = window.setTimeout(() => {
    if (document.hidden || manager.ui.querySelector('dialog[open]')) {
      schedule();
      return;
    }
    run(async () => {
      if (!save) return;
      await advance(monthsPerTurn(save), true);
    });
  }, childhood.interval / speed);
}

function scheduleBaby() {
  window.clearTimeout(babyTimer);
  if (!main || !save || save.legacy.ending || !automaticChild(save) || paused || busy || save.baby.card || save.pending.length) return;
  if (babyDue === undefined) {
    const delay = momentDelay(frequency, Math.random());
    if (delay === undefined) return;
    babyDue = Date.now() + delay;
  }
  babyTimer = window.setTimeout(() => {
    if (document.hidden || busy || manager.ui.querySelector('dialog[open]')) {
      babyDue = Date.now() + life.timing.month;
      scheduleBaby();
      return;
    }
    run(async () => showMoment(false));
  }, Math.max(0, babyDue - Date.now()));
}

function showMoment(manual: boolean) {
  if (!save || !main) return;
  const next = openMoment(save, Date.now(), manual);
  if (next !== save) commit(next);
  if (!save.baby.card) return;
  babyDue = undefined;
  presentMoment();
}

function presentMoment() {
  if (!save?.baby.card) return;
  const card = save.baby.card;
  let answered = false;
  const finish = (id?: string) => {
    if (answered || !save || save.baby.card !== card) return;
    answered = true;
    window.clearTimeout(responseTimer);
    closeDialog(panel, () => run(async () => {
      if (save) commit(chooseMoment(save, id));
      await resume();
    }));
  };
  const panel = new MomentCard(save, finish).open(manager.ui);
  const left = momentRemaining(card, Date.now());
  panel.style.setProperty('--moment-time', left + 'ms');
  responseTimer = window.setTimeout(() => finish(), left);
}

function run(task: () => Promise<void>) {
  if (busy) return;
  window.clearTimeout(timer);
  window.clearTimeout(babyTimer);
  busy = true;
  void task().catch(async (error) => {
    console.error('Life could not open a scene.', error);
    try {
      if(save&&activeId&&main&&!save.legacy.ending){
        paused=true;
        manager.ui.inert=false;
        main.monthBusy(false);
        const panel=dialog(manager.ui,helpText.recovery,'center-sheet');
        panel.append(element('p','',helpText.recovery),button(helpText.back,()=>panel.close()));
        openDialog(panel);
        return;
      }
      await showStart();
    } catch {
      const boot = document.querySelector<HTMLElement>('#boot')!;
      boot.textContent = 'Life Simulator could not load.';
      boot.hidden = false;
    }
  }).finally(() => { busy = false; schedule(); });
}

function downloadSave(){
 const data=save??lives.list()[0]?.save;if(!data)return;
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download=release.file;a.click();setTimeout(()=>URL.revokeObjectURL(url));
}
function settings(fromMain = false): SettingsOptions {
  return {
    exportSave:downloadSave,
    importSave:async file=>{
     if(lives.full)return release.full;
     try{
      const raw=JSON.parse(await file.text());
      if(!Number.isSafeInteger(raw.version)||raw.version===life.version&&(!raw.world||!raw.market||!raw.stats||!Number.isSafeInteger(raw.ageMonths)))return release.failed;
      const next=decodeSave(raw);
      if(!next||!next.market.quotes.every(q=>Number.isFinite(q.price)&&q.price>0&&Array.isArray(q.history))||!Array.isArray(next.extra.levels)||!Array.isArray(next.firms))return release.failed;
      const t=next.market,a=next.extra;
      if(t.states.length!==exchange.companies||t.quotes.length!==exchange.companies+exchange.safe.length+2||
       !Array.isArray(t.news)||!Array.isArray(t.recent)||!Array.isArray(t.trends)||
       !t.quotes.every(q=>Number.isSafeInteger(q.count)&&q.count>=0&&Number.isFinite(q.basis)&&q.history.length<=exchange.history&&q.history.every(n=>Number.isFinite(n)&&n>0))||
       a.levels.length!==newsCopy.skills.length||a.left&&!worldEvents[a.event]||
       next.firms.length>venture.limit||next.firms.some(f=>!Array.isArray(f.staff)||!Array.isArray(f.alerts)||!Number.isFinite(f.bank.balance)||!Number.isSafeInteger(f.id)||f.id<0||f.id>=venture.start.length*venture.split))return release.failed;
      if(!lives.create(next))return release.full;
      return storageMessage(lives)||release.success;
     }catch{return release.failed}
    },
    sound, hasSave: lives.size + lives.unavailableCount > 0, autoplay, frequency,
    accessibility: {
      textSize: lives.settings.textSize, highContrast: lives.settings.highContrast, colourBlindSafe: lives.settings.colourBlindSafe,
      reduceMotion: lives.settings.reduceMotion, reduceFlashing: lives.settings.reduceFlashing, hints: lives.settings.hints,
    },
    updateAccessibility: (changes) => { lives.writeSettings(changes); applyAccessibility(); },
    toggle: (value) => {
      sound = value;
      manager.mute(!sound);
      lives.writeSettings({ sound });
    },
    toggleAutoplay: (value) => {
      autoplay = value;
      paused = false;
      lives.writeSettings({ autoplay });
      main?.updateAuto();
      schedule();
    },
    setFrequency: (value) => {
      frequency = value;
      lives.writeSettings({ frequency });
      babyDue = undefined;
      schedule();
    },
    switchLife: fromMain || lives.size > 0 ? () => run(showLives) : undefined,
    menu: fromMain ? () => run(showStart) : undefined,
  };
}

function leave(scene: Parameters<SceneManager['show']>[0]) {
  window.clearTimeout(timer);
  window.clearTimeout(babyTimer);
  window.clearTimeout(responseTimer);
  babyDue = undefined;
  main = undefined;
  return manager.show(scene);
}

function showStart() {
  return leave(new StartScene({
    settings: () => settings(),
    begin: () => run(begin),
    full: () => lives.full,
    message: () => storageMessage(lives),
    versionTap: tapVersion,
    continue: () => run(async () => {
      const slots = lives.list();
      if (slots.length === 1&&!lives.unavailableCount) await playSlot(slots[0].id);
      else await showLives();
    }),
  }));
}

function showLives() {
  if (save && activeId) lives.save(activeId, save);
  activeId = undefined;
  save = undefined;
  return leave(new LivesScreen(lives, () => run(showStart), (id) => run(() => playSlot(id)), (id) => lives.remove(id)));
}

import {outOfCash,showMoneyHelp} from './moneyHelp';
import {helpText} from './data/money';
async function playSlot(id: string) {
  const next = lives.load(id);
  if (!next) return showLives();
  activeId = id;
  paused = false;
  speed = childhood.speeds[0];
  const adult=yearsAt(next.ageMonths)>=life.finalAge;
  if(!adult){
    enroll(next);
    syncCampus(next);
  }
  if(adult)save=next;
  else commit(next);
  if(adult&&!next.legacy.ending&&next.ageMonths<endingMonth){
    await ensureMain();
    if(outOfCash(next)&&!next.pending.length&&!next.baby.card){
      paused=true;
      showMoneyHelp(manager.ui,next,s=>{commit(s);main?.refresh(s)});
      return;
    }
  }
  await resume();
}

async function begin(replay?: Pick<Save, 'seed' | 'country' | 'wealthBand'>) {
  if (lives.full) return showLives();
  const [seed] = crypto.getRandomValues(new Uint32Array(1));
  const fresh = replay ? createLife(replay.seed, sound, { countryId: replay.country.id, wealthBand: replay.wealthBand }) : createLife(seed, sound);
  const slot = lives.create(fresh);
  if (!slot) return showLives();
  activeId = slot.id;
  speed = childhood.speeds[0];
  paused = false;
  save = fresh;
  await leave(new BirthScene(manager));
  await wait(life.timing.birth);
  await resume();
}

async function ensureMain() {
  if (main || !save) return;
  main = new MainScene(save, {
    settings: () => settings(true),
    storage: () => storageMessage(lives),
    manageLives: () => run(showLives),
    baby: () => run(async () => showMoment(true)),
    age: () => run(async () => {
      if (save && !automaticChild(save)) await advance(monthsPerTurn(save));
    }),
    relationships: () => openFeature('relationships', relationships),
    career: () => openFeature('career_school', () => career()),
    parent: (id, activity) => {
      if (!busy && save) parentAct(id, activity);
    },
    care: (index) => {
      if (!busy && save) {
        commit(giveCare(save, index));
        main?.refresh(save);
      }
    },
    auto: () => ({ paused, speed }),
    pause: () => {
      paused = !paused;
      main?.updateAuto();
      schedule();
    },
    speed: (value) => {
      speed = value;
      main?.updateAuto();
      schedule();
    },
    updateExtra:(s)=>{commit(s);main?.refresh(s);if(s.extra.card)run(resume)},
    activity: (activity) => {
      if (busy || !save) return;
      const previous=save;
      const next = doActivity(save, activity);
      if (next === save) return;
      commit(next);
      manager.play(activity.sound);
      legacyResult(previous,next,activity.label);
      main?.refresh(next);
    },
    health:()=>openFeature("health",()=>openHealth(false)),
    money:()=>openFeature("money",openMoney),
    planner: () => openFeature('planner', openPlanner),
    lifeLog: () => openFeature('life_log', openLifeLog),
    setTimeScale: (scale) => {
      if (!save) return;
      commit({ ...save, timeScale: scale });
      main?.refresh(save);
    },
    featureOpen,
    versionTap: tapVersion,
  });
  try { await manager.show(main); }
  catch(error){main=undefined;throw error}
}

function featureOpen(id: FeatureId) {
  if (!save || save.featureSeen[id]) return;
  commit({ ...save, featureSeen: markFeatureSeen(save.featureSeen, id) });
  main?.refresh(save);
  return lives.settings.hints ? featureRegistry[id].hint : undefined;
}

function openFeature(id: FeatureId, open: () => Promise<void>) {
  run(async () => {
    const hint = featureOpen(id);
    await open();
    if (hint) {
      const panel = dialog(manager.ui, worldUi.hints.title, 'center-sheet');
      panel.append(closeHeader(panel, worldUi.hints.title), element('p', 'feature-hint', hint));
      openDialog(panel);
    }
  });
}

import {careerTest as fixture} from './config';
import {byKey as careerByKey} from './data/careers';
import {jobCopy as jobText} from './data/professions';
import {hire as hireFixture} from './work';
import {tick as tickFixture} from './profession';
if(import.meta.env.DEV)window.addEventListener('keydown',e=>{
 if(e.altKey&&e.code==='KeyJ'&&!document.querySelector('dialog[open]'))developerMenu();
});
function developerMenu() {
  if (!import.meta.env.DEV) return;
  const panel = dialog(manager.ui, 'Developer tools');
  panel.append(closeHeader(panel, 'Developer tools'));
  const field = <T extends HTMLInputElement | HTMLSelectElement>(label: string, control: T): T => {
    const row = element('label', 'settings-row');
    row.append(element('span', '', label), control);
    panel.append(row);
    return control;
  };
  const select = (items: readonly { value: string; label: string }[], current: string) => {
    const node = element('select', 'input-select');
    for (const item of items) {
      const option = element('option', '', item.label);
      option.value = item.value;
      option.selected = item.value === current;
      node.append(option);
    }
    return node;
  };
  const number = (value: number, min: number, max: number, step = 1) => {
    const node = element('input', 'settings-input');
    node.type = 'number'; node.value = String(value); node.min = String(min); node.max = String(max); node.step = String(step);
    return node;
  };
  const status = element('p', 'menu-note');
  panel.append(status);
  for(const electric of [false,true])panel.append(button(electric?jobText.jump:jobText.plan,()=>{
    const next=createLife(fixture.seed,sound);
    next.ageMonths=(electric?fixture.age:fixture.start)*life.monthsPerYear;
    next.cash=fixture.reserve;next.university.mode='work';delete next.baby.card;
    next.pending=[];next.teen.score=life.points;
    if(electric){
      next.work.training.earned={electrician:Number.MAX_SAFE_INTEGER,lic_electrician:Number.MAX_SAFE_INTEGER};
      if(!hireFixture(next,careerByKey.electrician))return;
      tickFixture(next,next.work.job!);
    }
    syncPlannerSchedule(next,false);next.actionPoints=actionPoints(next.planner);
    closeDialog(panel,()=>run(async()=>{
      activeId='';save=next;paused=true;
      if(main)main.refresh(next);else await ensureMain();
    }));
  },'quiet-button'));

  const country = field('New life country', select(countries.map((item) => ({ value: item.id, label: item.name })), save?.country.id ?? countries[0].id) as HTMLSelectElement);
  const wealth = field('New life family spread', select(task05.wealthBands.map((value) => ({ value, label: value.replace('_', ' ') })), save?.wealthBand ?? 'middle') as HTMLSelectElement);
  panel.append(button('Start a new life with these settings', () => {
    if (lives.full) { status.textContent = 'There is no free life slot. Let a life go before creating another.'; return; }
    closeDialog(panel, () => run(async () => {
      const seed = crypto.getRandomValues(new Uint32Array(1))[0];
      const fresh = createLife(seed, sound, { countryId: country.value, wealthBand: wealth.value as Save['wealthBand'] });
      const slot = lives.create(fresh);
      if (!slot) return showLives();
      activeId = slot.id; save = fresh; speed = childhood.speeds[0]; paused = false;
      await leave(new BirthScene(manager));
      await wait(life.timing.birth);
      await resume();
    }));
  }, 'quiet-button'));

  const paid = button(`Paid slots: ${isPaid() ? 'on' : 'off'} · ${slotLimit()} slots`, () => {
    setPaid(!isPaid());
    paid.textContent = `Paid slots: ${isPaid() ? 'on' : 'off'} · ${slotLimit()} slots`;
  }, 'quiet-button');
  panel.append(paid);
  if (save) {
    const cash=field(release.cash,number(save.cash,0,Number.MAX_SAFE_INTEGER));
    const world=field(release.event,select(worldEvents.map((v,i)=>({value:String(i),label:v.title})),'0'));
    const cause=field(release.cause,select(Object.entries(legacyCopy.cause).map(([value,label])=>({value,label})),'test'));
    panel.append(button(release.cash,()=>{if(Number.isFinite(+cash.value))commit({...save!,cash:Math.max(0,+cash.value)})}),button(release.dump,downloadSave),
     button(release.event,()=>{triggerWorld(save!,+world.value);commit(save!);closeDialog(panel,()=>run(resume))}));
    panel.append(button(legacyCopy.end,()=>closeDialog(panel,()=>run(()=>endLife(cause.value as Cause,yearsAt(save!.ageMonths)))),'quiet-button'));
    const age = field('Jump to age', number(yearsAt(save.ageMonths), 0, task05.dataAgeCap) as HTMLInputElement);
    panel.append(button('Jump', () => {
      const nextAge = Math.max(0, Math.min(task05.dataAgeCap, Number(age.value)));
      const next = structuredClone(save!);
      next.ageMonths = nextAge * life.monthsPerYear;
      next.flags.keepPlaying = nextAge > task05.maxAge;
      next.pending = []; next.child.advanceRemaining = 0; next.child.enrollmentNotice = false; delete next.baby.card;
      enroll(next); syncCampus(next); syncPlannerSchedule(next, false);
      next.actionPoints = actionPoints(next.planner);
      commit(next);
      closeDialog(panel, () => run(resume));
    }, 'quiet-button'));

    const statId = field('Stat', select(statNames.map((id) => ({ value: id, label: id[0].toUpperCase() + id.slice(1) })), 'health') as HTMLSelectElement);
    const statValue = field('Stat value (0–100)', number(Math.round(save.stats.health * 100), 0, 100) as HTMLInputElement);
    panel.append(button('Set stat', () => {
      const id = statId.value as keyof Save['stats'];
      const value = Number(statValue.value) / 100;
      commit({ ...save!, stats: changeStats(save!.stats, { [id]: value - save!.stats[id] }) });
      main?.refresh(save!);
    }, 'quiet-button'));

    const traitId = field('Trait', select(traits.map((id) => ({ value: id, label: traitLabels[id] })), 'curious') as HTMLSelectElement);
    const traitValue = field('Trait score (0–100)', number(save.traits.curious.score, 0, 100));
    panel.append(button('Set trait', () => {
      const next = structuredClone(save!);
      const id = traitId.value as keyof Save['traits'];
      next.traits[id].score = Math.max(0, Math.min(100, Number(traitValue.value)));
      next.traits[id].reasons = ['developer edit', ...next.traits[id].reasons].slice(0, 5);
      commit(next); main?.refresh(next);
    }, 'quiet-button'));

    const eventId = field('Trigger event', select(events.map((event) => ({ value: event.id, label: event.title })), events[0].id) as HTMLSelectElement);
    panel.append(button('Trigger event', () => {
      const next = { ...save!, pending: [eventId.value] };
      commit(next); closeDialog(panel, () => run(resume));
    }, 'quiet-button'));

    const phase = field('Economy phase', select(['boom','normal','slowdown','recession'].map((value) => ({ value, label: value })), save.world.economies[save.country.id]?.phase ?? 'normal') as HTMLSelectElement);
    panel.append(button('Force local economy phase', () => {
      const id = save!.country.id;
      const prior = save!.world.economies[id];
      commit({ ...save!, world: { ...save!.world, economies: { ...save!.world.economies, [id]: { ...prior, phase: phase.value as 'boom' | 'normal' | 'slowdown' | 'recession' } } } });
      main?.refresh(save!);
    }, 'quiet-button'));

    const scale = field('Time scale', select([{ value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }], save.timeScale) as HTMLSelectElement);
    panel.append(button('Set time scale', () => { commit({ ...save!, timeScale: scale.value as Save['timeScale'] }); main?.refresh(save!); }, 'quiet-button'));

    panel.append(button('Export current save as JSON', () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' }));
      const link = element('a'); link.href = url; link.download = 'life-save.json'; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'quiet-button'));

    const months = field('Simulate months', number(12, 1, task05.dataAgeCap * life.monthsPerYear) as HTMLInputElement);
    panel.append(button('Simulate', () => {
      const count = Math.max(1, Math.min(task05.dataAgeCap * life.monthsPerYear, Number(months.value)));
      closeDialog(panel, () => run(async () => {
        let next = structuredClone(save!);
        const resumeAllowed = next.flags.keepPlaying;
        if (next.ageMonths >= endingMonth) next.flags.keepPlaying = true;
        for (let index = 0; index < count; index++) {
          if (next.baby.card) next = chooseMoment(next);
          while (next.pending.length) {
            const event = events.find((item) => item.id === next.pending[0]);
            if (!event) { next.pending.shift(); continue; }
            next = resolveEvent(next, event, event.choices ? autoChoice(next, event.choices.length) : undefined);
          }
          const advanced = advanceMonth(next);
          if (advanced === next) break;
          next = advanced;
        }
        next.flags.keepPlaying = resumeAllowed;
        commit(next);
        await resume();
      }));
    }, 'quiet-button'));
  }
  openDialog(panel);
}

function parentAct(id: PersonId, activity: ParentActivity) {
  if (!save) return;
  const next = doParent(save, id, activity);
  if (next === save) return;
  const wentToPark = activity.id === 'park' && next.stats.energy < save.stats.energy;
  commit(next);
  if (!wentToPark) manager.play('cuddle.wav');
  main?.refresh(next);
}

async function advance(months: number, automatic = false) {
  if (!save || save.pending.length || save.baby.card || requiresEnding(save)) return;
  commit({ ...save, child: { ...save.child, advanceRemaining: months, advanceAuto: automatic } });
  await resume();
}

import {endPanel,treePanel} from './legacyPanel';
import {closeLife,type Cause} from './legacy';
import {z as legacyCopy} from './data/legacy';
async function endLife(cause:Cause,age:number):Promise<void>{
 if(!save)return;
 const next=structuredClone(save);closeLife(next,cause,age);commit(next);await resume();
}
async function resume():Promise<void> {
  if (!save) return showStart();
  if(save.extra.card&&!save.legacy.ending){
   const s=save,panel=dialog(manager.ui,newsCopy.news,'teen-sheet');
   const done=()=>{s.extra.card='';s.extra.news=false;commit(s);closeDialog(panel,()=>run(resume))};
   panel.oncancel=e=>e.preventDefault();
   panel.append(element('p','',s.extra.card),button(newsCopy.next,done));
   if(s.extra.news&&yearsAt(s.ageMonths)>=life.finalAge&&!s.work.prison&&!s.work.criminalRecord)panel.append(button(newsCopy.move,()=>{moveAbroad(s);done()}));
   openDialog(panel);return;
  }
  if(!save.legacy.ending&&save.ageMonths>=endingMonth)return endLife('age',task05.maxAge);
  if(save.legacy.ending){
   await ensureMain();
   endPanel(manager.ui,save,commit,(next)=>run(async()=>{
    if(!next)return begin();
    main=undefined;paused=false;autoplay=false;speed=childhood.speeds[0];
    enroll(next);syncCampus(next);syncPlannerSchedule(next,false);next.actionPoints=actionPoints(next.planner);
    commit(next);await resume();
   }));
   return;
  }
  if (save.baby.card) {
    await ensureMain();
    presentMoment();
    return;
  }

  while (true) {
    if(save.legacy.ending)return resume();
    if(save.later.losses.length||save.later.final||save.later.help||save.later.notice){await openHealth(true);return}
    while (save.pending.length) {
      const event = events.find((event) => event.id === save!.pending[0])!;
      if (event.choices && !automaticChild(save)) {
        if (autoplay) paused = true;
        await ensureMain();
        main?.refresh(save);
        new EventCard(event, (choice) => run(async () => {
          if (!save) return;
          commit(resolveEvent(save, event, choice));
          await resume();
        })).open(manager.ui);
        return;
      }
      if (event.scene === 'first-rain' && !save.flags.firstRain) {
        await ensureMain();
        main?.refresh(save, 'month');
        await wait(life.timing.month);
        let complete!: () => void;
        const end = new Promise<void>((resolve) => { complete = resolve; });
        await leave(new FirstRainScene(complete));
        await end;
      }
      const next = event.choices ? structuredClone(save) : save;
      commit(resolveEvent(next, event, event.choices ? autoChoice(next, event.choices.length) : undefined));
    }

    if (save.child.enrollmentNotice) {
      await ensureMain();
      main?.refresh(save);
      const title = (save.child.school?.grade ?? -1) < 0 ? 'Starting preschool' : 'Starting school';
      const panel = dialog(manager.ui, title, 'center-sheet');
      panel.addEventListener('cancel', (event) => event.preventDefault());
      panel.append(element('h2', '', title),
        element('p', '', save.child.school?.mode === 'home' ? 'There is a new place for learning at home.' : 'A place is ready for you at ' + schoolDisplayName(save) + '.'),
        button('Continue', () => closeDialog(panel, () => run(async () => {
          if (!save) return;
          commit({ ...save, child: { ...save.child, enrollmentNotice: false } });
          await resume();
        })), 'button primary'));
      openDialog(panel);
      return;
    }

    if(save.teen.story>=0||save.teen.checkup||save.teen.notice){
      await ensureMain();
      teenPanel(manager.ui,save,commit,()=>run(resume));
      return;
    }
    if(save.wellness.notice||save.wellness.assessed){await openHealth(true);return}
    if(save.family.naming.length||save.family.notice||save.family.request>=0){
      await ensureMain();main?.refresh(save);
      if(save.family.naming.length)manager.play(life.audio.birthday);
      showChildren(-1);return;
    }
    if(save.relations.notice||save.relations.need||save.relations.problem||save.relations.proposal||save.relations.card){
      await ensureMain();main?.refresh(save);relationshipPanel(manager.ui,save,commit,()=>run(resume),true);return;
    }
    if(save.money.notice||save.money.story>=0||save.money.support){await openMoney();return}
    if (save.ageMonths>=life.finalAge*life.monthsPerYear && !save.flags.keepPlaying) {
      if ((!save.teen.graduation||save.university.mode==='choice'||save.university.mode==='graduate'||requiresEnding(save)) && save.child.advanceRemaining) commit({ ...save, child: { ...save.child, advanceRemaining: 0, advanceAuto: false } });
      if(!save.teen.finished){
        await ensureMain();
        teenPanel(manager.ui,save,commit,()=>run(async()=>{
          save!.teen.finished=true;commit(save!);await resume();
        }));
        return;
      }
      if(!save.teen.graduation){
        await ensureMain();
        main?.refresh(save);
        manager.play('window.wav');
        teenPanel(manager.ui,save,commit,()=>run(async()=>{
          save!.teen.graduation=true;commit(save!);await resume();
        }));
        return;
      }
      if(!requiresEnding(save)||save.university.queue.length||save.university.mode==='graduate'){
        if((save.university.mode==='work'&&(save.work.notice||save.work.offer||save.work.story>=0))||save.university.mode==='choice'||save.university.notice||save.university.queue.length||
           (save.university.mode==='study'&&save.university.houseDue)||save.university.mode==='graduate'){
          await ensureMain();main?.refresh(save);
          if(save.university.mode==='graduate')manager.play(life.audio.birthday);
          universityPanel(manager.ui,save,commit,()=>run(resume));return;
        }
      }else{
      const completed = save;
      await leave(new EndCard(() => run(() => begin(completed)), () => run(() => begin()), () => run(async () => {
        if (!save) return;
        commit({ ...save, flags: { ...save.flags, keepPlaying: true }, child: { ...save.child, advanceRemaining: 0 } });
        await resume();
      })));
      return;
      }
    }

    if (save.plannerNotice) {
      await ensureMain();
      main?.refresh(save);
      const panel = dialog(manager.ui, worldUi.planner.changed, 'center-sheet');
      panel.addEventListener('cancel', (event) => event.preventDefault());
      panel.append(element('h2', '', worldUi.planner.changed),
        element('p', '', worldUi.planner.changedMessage),
        button('Continue', () => closeDialog(panel, () => run(async () => {
          if (!save) return;
          commit({ ...save, plannerNotice: false });
          await resume();
        })), 'button primary'));
      openDialog(panel);
      return;
    }
    if (!save.child.advanceRemaining) break;
    if (save.child.advanceAuto && !automaticChild(save) && save.ageMonths < endingMonth) {
      const choice = autoplayActivity(save, activities.filter((activity) => !activityLock(save!, activity)));
      if (choice) commit(doActivity(save, choice));
    }
    const next = advanceMonth(save);
    if (next === save) {
      commit({ ...save, child: { ...save.child, advanceRemaining: 0, advanceAuto: false } });
      break;
    }
    next.child.advanceRemaining=Math.max(0,next.child.advanceRemaining-1);
    commit(next);
    await ensureMain();
    const birthday = next.ageMonths % life.monthsPerYear === 0 && next.ageMonths <= life.finalAge * life.monthsPerYear;
    main?.refresh(next, birthday ? 'birthday' : 'month');
    main?.monthBusy(true);
    if (birthday || !automaticChild(next)) manager.play(birthday ? life.audio.birthday : life.audio.month);
    if (birthday || next.child.advanceRemaining) {
      manager.ui.inert = true;
      await wait(birthday ? life.timing.birthday : life.timing.month);
      manager.ui.inert = false;
    }
  }

  await ensureMain();
  main?.refresh(save);
  main?.monthBusy(false);
}

import {relationshipPanel} from './relationshipPanel';
import {childPanel} from './childrenPanel';
function showChildren(id:number){if(save)childPanel(manager.ui,save,id,commit,()=>run(resume))}
async function relationships() {
  if (!save) return;
  await leave(new RelationshipsScreen(save, () => run(resume), (person) => run(() => profile(person.id)),()=>relationshipPanel(manager.ui,save!,commit,()=>run(resume),false,()=>manager.play(life.audio.birthday)),showChildren,()=>treePanel(manager.ui,save!,()=>run(resume))));
}

import {exchange,venture} from './config';
import {decodeSave} from './life';
import {triggerWorld} from './worldLife';
import {release,worldEvents,extra as newsCopy} from './data/worldEvents';
import {moveAbroad} from './money';


async function openHealth(auto:boolean){
 if(!save)return;
 const {healthPanel}=await import('./healthPanel');await ensureMain();healthPanel(manager.ui,save,commit,()=>run(resume),auto);
}
async function openMoney(){
  if(!save)return;
  await ensureMain();
  const {moneyPanel}=await import("./moneyScreen");moneyPanel(manager.ui,save,commit,()=>run(resume));
}
async function openPlanner() {
  if (!save || yearsAt(save.ageMonths) < task05.planner.unlockAge) return resume();
  await leave(new PlannerScreen(save, (next) => commit(next), () => run(resume)));
}

async function openLifeLog() {
  if (!save) return resume();
  await leave(new LifeLogScreen(save, () => run(resume)));
}

async function profile(id: PersonId) {
  const person = save?.people.find((person) => person.id === id);
  if (!save || !person) return;
  const update = () => {
    if (save) screen.refresh(save, save.people.find((person) => person.id === id)!, save.feed[0].text);
  };
  const screen = new PersonProfile(save, person, () => run(relationships), (action) => {
    if (busy || !save) return;
    const next = interact(save, id, action);
    if (next === save) return;
    commit(next);
    manager.play('cuddle.wav');
    update();
  }, (activity) => {
    if (!busy && save) { parentAct(id, activity); update(); }
  }, () => run(() => career(true, id)));
  await leave(screen);
}

import { universityPanel } from './universityScreen';
import { teenPanel } from './teenScreen';
async function career(school = false, person?: PersonId, campus=false) {
  if(save&&yearsAt(save.ageMonths)>=life.finalAge){
    await ensureMain();universityPanel(manager.ui,save,commit,()=>run(resume));return;
  }
  if(save && !campus && !person && yearsAt(save.ageMonths)>=task05.planner.unlockAge && yearsAt(save.ageMonths)<life.finalAge){
    teenPanel(manager.ui,save,commit,()=>run(resume),()=>run(()=>career(true,undefined,true)));
    return;
  }
  if (!save) return;
  const bank = await loadGrade(save.child.school?.grade ?? -1);
  const screen = new CareerScreen(save, bank, () => run(resume), (subject) => run(() => quiz(subject)), (subject) => {
    if (!save) return;
    commit(homework(save, subject));
    screen.refresh(save);
  }, () => run(quiz), (action, target, selection) => {
    if (busy || !save) return;
    const next = doCampus(save, action, target, selection);
    if (next === save) return;
    commit(next);
    manager.play('window.wav');
    screen.showResult(next);
  }, school, person);
  await leave(screen);
}

async function quiz(subject?: Subject) {
  if (!save) return;
  const bank = await loadGrade(save.child.attempt?.grade ?? save.child.school?.grade ?? -1);
  if (subject) commit(startQuiz(save, subject, bank));
  if (!save.child.attempt) return;
  const screen = new QuizScreen(save, bank, () => run(career), (answer) => {
    if (!save) return;
    commit(answerQuiz(save, answer));
    screen.refresh(save);
  }, () => run(async () => {
    if (save) commit(finishQuiz(save, bank));
    await career();
  }));
  await leave(screen);
}

for (const gesture of ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu']) {
  document.addEventListener(gesture, (event) => event.preventDefault(), { passive: false });
}

async function init() {
  manager.init();
  manager.mute(!sound);
  await showStart();
  document.querySelector<HTMLElement>('#boot')!.hidden = true;
}

void init().catch((error) => {
  console.error('Life could not start.', error);
  document.querySelector<HTMLElement>('#boot')!.textContent = 'Life Simulator could not load.';
});

if (import.meta.env.DEV) {
  Object.assign(window, {
    lifeDebug: async () => {
      const result = (await import('./textCheck')).simulateJournal();
      console.info(result.percent.toFixed(2) + '% repeated lines', result);
      return result;
    },
  });
}
