import { automaticChild, guardians, manualMonths, parentLock, parentRule, type ParentActivity } from './childhood';
import { careActions, illnesses, parentActivities } from './data/childhood';
import { tokens } from './data/descriptions';
import { campusStatus, campusTeacher, schoolGroup } from './campus';
import { hints } from './data/campus';
import { babyAction } from './baby';
import type { Frequency } from './data/baby';
import { life, task04, task05 } from './config';
import { activities, categories, type Activity } from './data/activities';
import type { LifeEvent } from './data/events';
import { canTarget, roleFor, socialActions, type SocialAction } from './data/family';
import { activityLock, bond, displayMonth, endingMonth, personAge, points, socialLock, statNames, yearsAt, type Person, type Save } from './life';
import { actionPoints, plannerCategories, plannerMaximum, plannerTotal, plannerWarnings, setPlannerHours, applyPlannerPreset, constraintsHold } from './sim/planner';
import type { PlannerCategory } from './sim/planner';
import { traitLabels, definingTraits } from './data/traits';
import { skillLabels, skills } from './data/skills';
import { describeCause } from './data/causes';
import { languageName } from './data/culture';
import { worldUi } from './data/worldUi';
import { introduce,featureRegistry, type FeatureId } from './sim/features';
import { Landscape } from './landscape';
import { asset, type Scene, type SceneManager } from './manager';

export function element<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export function button(label: string, onClick: () => void, kind = 'button') {
  const node = element('button', kind, label);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

export function picture(file: string) {
  const node = element('img');
  node.src = asset('ui', file);
  node.alt = '';
  node.draggable = false;
  return node;
}

export function icon(label: string, file: string, onClick: () => void) {
  const node = button('', onClick, 'icon-button');
  node.setAttribute('aria-label', label);
  node.append(picture(file));
  return node;
}

export function dialog(ui: HTMLElement, title: string, kind = '') {
  const panel = element('dialog', 'sheet ' + kind);
  panel.setAttribute('aria-label', title);
  panel.addEventListener('close', () => panel.remove());
  ui.append(panel);
  return panel;
}

export function openDialog(panel: HTMLDialogElement) {
  panel.addEventListener('cancel', (event) => {
    if (event.defaultPrevented) return;
    event.preventDefault();
    closeDialog(panel);
  });
  panel.classList.add('sheet-entering');
  panel.showModal();
  // Resolve the starting styles while the dialog is in the top layer.
  void panel.offsetWidth;
  panel.classList.remove('sheet-entering');
}

export function closeDialog(panel: HTMLDialogElement, afterClose?: () => void) {
  if (!panel.open || panel.inert) return false;
  panel.inert = true;
  panel.classList.add('sheet-closing');
  const finish = () => {
    if (!panel.open || !panel.isConnected) return;
    panel.close();
    afterClose?.();
  };
  const transitions = panel.getAnimations();
  if (transitions.length) void Promise.allSettled(transitions.map((transition) => transition.finished)).then(finish);
  else finish();
  return true;
}

export function closeHeader(panel: HTMLDialogElement, title: string) {
  const header = element('header', 'sheet-header');
  header.append(element('h2', '', title), button('Done', () => closeDialog(panel), 'quiet-button'));
  return header;
}

import {release,extra as copy,worldEvents} from './data/worldEvents';
import {adoptPet,petAct,practice} from './worldLife';
import {finale} from './config';
import {format as displayMoney,wage as monthlyWage} from './money';
export type SettingsOptions = {
  sound: boolean;
  exportSave:()=>void;
  importSave:(file:File)=>Promise<string>;
  hasSave: boolean;
  toggle: (value: boolean) => void;
  menu?: () => void;
  autoplay: boolean;
  toggleAutoplay: (enabled: boolean) => void;
  frequency: Frequency;
  setFrequency: (frequency: Frequency) => void;
  switchLife?: () => void;
  accessibility: { textSize: 'small' | 'normal' | 'large' | 'extra-large'; highContrast: boolean; colourBlindSafe: boolean; reduceMotion: boolean; reduceFlashing: boolean; hints: boolean };
  updateAccessibility: (changes: Partial<SettingsOptions['accessibility']>) => void;
};

export function confirm(ui: HTMLElement, title: string, label: string, action: () => void) {
  const panel = dialog(ui, title, 'center-sheet');
  panel.append(element('h2', '', title), button('Cancel', () => closeDialog(panel)),
    button(label, () => closeDialog(panel, action), 'button primary'));
  openDialog(panel);
}

export function showSettings(ui: HTMLElement, options: SettingsOptions) {
  const panel = dialog(ui, 'Settings');
  const audio = button('', () => {
    options.sound = !options.sound;
    options.toggle(options.sound);
    updateAudio();
  });
  const updateAudio = () => {
    audio.textContent = options.sound ? 'Sound on' : 'Sound off';
    audio.setAttribute('aria-pressed', String(options.sound));
  };
  updateAudio();
  const autoplay = button('', () => {
    options.autoplay = !options.autoplay;
    options.toggleAutoplay(options.autoplay);
    updateAutoplay();
  });
  const updateAutoplay = () => {
    autoplay.textContent = options.autoplay ? 'Auto-play on' : 'Auto-play off';
    autoplay.setAttribute('aria-pressed', String(options.autoplay));
  };
  updateAutoplay();
  const promptLabel = element('label', 'choice-label', 'Prompt frequency');
  const prompt = element('select', 'input-select');
  for (const frequency of Object.keys(task04.baby.frequency) as Frequency[]) {
    const option = element('option', '', frequency);
    option.value = frequency;
    prompt.append(option);
  }
  prompt.value = options.frequency;
  prompt.addEventListener('change', () => options.setFrequency(prompt.value as Frequency));
  promptLabel.append(prompt);
  panel.append(closeHeader(panel, 'Settings'), audio, autoplay, promptLabel);
  const picker=element('input',''),status=element('p','');
  picker.type='file';picker.accept='.json,application/json';picker.hidden=true;status.role='status';
  picker.onchange=async()=>{if(picker.files?.length)status.textContent=await options.importSave(picker.files[0]);picker.value=''};
  if(options.hasSave)panel.append(button(release.export,options.exportSave));
  panel.append(picker,button(release.import,()=>picker.click()),status);
  if (options.switchLife) panel.append(button('Switch life', () => closeDialog(panel, options.switchLife)));
  if (options.menu) panel.append(button('Main menu', () => closeDialog(panel, options.menu)));
  const accessibility = element('section', 'settings-accessibility');
  accessibility.append(element('h3', '', worldUi.accessibility.title));
  const sizeLabel = element('label', 'choice-label', 'Text size');
  const size = element('select', 'input-select');
  for (const value of task05.accessibility.textSizes) size.append(element('option', '', value));
  size.value = options.accessibility.textSize;
  size.addEventListener('change', () => options.updateAccessibility({ textSize: size.value as SettingsOptions['accessibility']['textSize'] }));
  sizeLabel.append(size);
  accessibility.append(sizeLabel);
  const settingLabels: [keyof SettingsOptions['accessibility'], string][] = [
    ['highContrast', worldUi.accessibility.highContrast], ['colourBlindSafe', worldUi.accessibility.colourBlindSafe],
    ['reduceMotion', worldUi.accessibility.reduceMotion], ['reduceFlashing', worldUi.accessibility.reduceFlashing], ['hints', worldUi.accessibility.hints],
  ];
  for (const [key, label] of settingLabels) {
    const toggle = button('', () => {
      options.accessibility = { ...options.accessibility, [key]: !options.accessibility[key] };
      options.updateAccessibility({ [key]: options.accessibility[key] });
      toggle.textContent = label + (options.accessibility[key] ? ' on' : ' off');
      toggle.setAttribute('aria-pressed', String(options.accessibility[key]));
    });
    toggle.textContent = label + (options.accessibility[key] ? ' on' : ' off');
    toggle.setAttribute('aria-pressed', String(options.accessibility[key]));
    accessibility.append(toggle);
  }
  const mode=element('select','input-select');mode.ariaLabel=settingsCopy.theme;
  settingsCopy.modes.forEach(label=>{const item=element('option','',label);item.value=label.toLowerCase();mode.append(item)});
  mode.value=theme();mode.onchange=()=>theme(mode.value);
  const themeRow=element('label','settings-row',settingsCopy.theme);themeRow.append(mode);
  const credits=element('details','teen-section');credits.append(element('summary','',settingsCopy.credits),element('p','',settingsCopy.team));
  panel.append(themeRow,accessibility,credits);
  const decorate=(el:Element,key:string)=>{el.classList.add('settingsIcon');el.prepend(tile(key))};
  decorate(themeRow,'dark_mode');decorate(sizeLabel,'text_size');decorate(audio,'sound');
  accessibility.querySelectorAll('button').forEach((el,i)=>decorate(el,['contrast','contrast','motion','motion','news'][i]));
  for(const el of panel.querySelectorAll('button'))if(el.textContent===release.export||el.textContent===release.import)decorate(el,el.textContent===release.export?'save_export':'save_import');
  openDialog(panel);
}

type StartOptions = {
  settings: () => SettingsOptions;
  begin: () => void;
  continue: () => void;
  full: () => boolean;
  message: () => string;
  versionTap?: () => void;
};

export class StartScene implements Scene {
  readonly name = 'start';

  constructor(private readonly options: StartOptions) {}

  enter(manager: SceneManager) {
    const options = this.options;
    const logo = new Image();
    logo.src = import.meta.env.BASE_URL + 'life-logo.svg';
    logo.alt = 'Life';
    const page = illustratedPage('Life Simulator', logo);
    const controls = element('div', 'start-controls');
    const hasSave = options.settings().hasSave;
    const begin = button('Begin a life', options.begin, hasSave ? 'button' : 'button primary');
    begin.disabled = options.full();
    if (hasSave) controls.append(button('Continue', options.continue, 'button primary'));
    controls.append(begin);
    if (begin.disabled) controls.append(element('p', 'menu-note', 'Let a life go to make room for another.'));
    const message = options.message();
    if (message) controls.append(element('p', 'menu-note', message));
    controls.append(button('Settings', () => showSettings(manager.ui, options.settings()), 'button text-button'));
    if (import.meta.env.DEV && options.versionTap) controls.append(button('v0.1.0', options.versionTap, 'version-number'));

    page.append(controls);
    manager.ui.append(page);
  }
}

function illustratedPage(title: string, logo?: HTMLImageElement) {
  const page = element('section', 'start-page');
  const art = picture('start.png');
  art.className = 'start-art';
  const heading = element('div', 'start-title');
  if (logo) {
    const brand = element('h1', 'game-brand');
    brand.setAttribute('aria-label', title);
    brand.append(logo, element('span', '', 'Simulator'));
    heading.append(brand);
  } else heading.append(picture('sun.png'), element('h1', '', title));
  page.append(art, heading);
  return page;
}

export class BirthScene implements Scene {
  readonly name = 'birth';
  private breath?: number;
  private glow = element('div', 'birth-glow');

  constructor(private readonly manager: SceneManager) {}

  enter(manager: SceneManager) { manager.ui.append(this.glow); }
  activate() {
    this.glow.classList.add('breathe');
    this.manager.play(life.audio.heartbeat);
    this.breath = window.setTimeout(() => this.manager.play(life.audio.breath), life.timing.breath);
  }
  exit() { window.clearTimeout(this.breath); }
}

export function meter(label: string, value: number) {
  const row = element('div', 'meter');
  const caption = element('span', 'meter-label', label);
  const number = element('span', 'meter-value');
  const track = element('div', 'meter-track');
  track.setAttribute('role', 'meter');
  track.setAttribute('aria-label', label);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', String(life.points));
  track.append(element('span', 'meter-fill'));
  row.dataset.stat = label.toLowerCase();
  row.append(caption, number, track);
  updateMeter(row, value);
  return row;
}

function updateMeter(row: HTMLElement, value: number) {
  const level = String(points(value));
  const number = row.querySelector('.meter-value')!;
  if (number.textContent === level) return;
  number.textContent = level;
  row.querySelector('.meter-track')!.setAttribute('aria-valuenow', level);
  row.style.setProperty('--meter-level', level + '%');
}

export function ageLabel(month: number) {
  const shown = displayMonth(month);
  const years = yearsAt(shown);
  const months = shown % life.monthsPerYear;
  return years + (years === 1 ? ' year, ' : ' years, ') + months + (months === 1 ? ' month' : ' months');
}

function dateLabel(month: number) {
  if (month > endingMonth) return 'Month +' + (month - endingMonth);
  const rest = month % life.monthsPerYear;
  return rest ? 'Month ' + rest : (month ? 'Birthday' : 'Birth');
}

import {meTabs,phrases,copy as uiWords} from './data/interface';
import {detail} from './ui/detail';
import {childPanel} from './childrenPanel';
import {rows,jobTitle} from './ui/rows';
import {tile} from './ui/icons';
import {residence} from './money';
import {a as assetsCopy} from './data/assets';
import {m as marketCopy} from './data/market';
import {art,eventSeed,option} from './ui/events';
import {settingsCopy,categoryFor,newsTitles,newsKeys} from './data/interface';
import {shell,theme} from './ui/shell';
type MainOptions = {
  settings: () => SettingsOptions;
  age: () => void;
  relationships: () => void;
  career: () => void;
  parent: (id: Person['id'], activity: ParentActivity) => void;
  care: (index: number) => void;
  auto: () => { paused: boolean; speed: number };
  pause: () => void;
  speed: (speed: number) => void;
  baby: () => void;
  storage: () => string;
  manageLives: () => void;
  updateExtra:(s:Save)=>void;
  activity: (activity: Activity) => void;
  health: () => void;
  money: () => void;
  planner: () => void;
  lifeLog: () => void;
  setTimeScale: (scale: 'month' | 'year') => void;
  featureOpen: (id: FeatureId) => string | undefined;
  versionTap?: () => void;
};

export class MainScene implements Scene {
  readonly name = 'main';
  private art = new Landscape();
  private illustration = element('div', 'landscape');
  private age = element('p', 'age-label');
  private stats = element('div', 'stats');
  private readonly meters: HTMLDivElement[];
  private readonly bondMeter: HTMLDivElement;
  private readonly illnessIcon = icon('Illness details', 'icon_sick.png', () => this.openIllness());
  private feed = element('div', 'feed-scroll');
  private advance: HTMLButtonElement;
  private controls = element('div', 'auto-controls');
  private activityButton?: HTMLButtonElement;
  private relationshipButton?: HTMLButtonElement;
  private careerButton?: HTMLButtonElement;
  private babyButton?: HTMLButtonElement;
  private healthButton?:HTMLButtonElement;
  private moneyButton?: HTMLButtonElement;
  private plannerButton?: HTMLButtonElement;
  private redraw?:(s:Save)=>void;
  private timeScaleButton?: HTMLButtonElement;
  private ageLayers=element('span','age-layers');
  private moreStatsButton?: HTMLButtonElement;
  private lifeLogButton?: HTMLButtonElement;
  private notice = element('div', 'storage-note');
  private ui?: HTMLElement;

  constructor(private save: Save, private readonly options: MainOptions) {
    this.advance = button('AGE UP', options.age, 'nav-age');
    this.meters = statNames.slice(0, 4).map((name) => meter(name[0].toUpperCase() + name.slice(1), save.stats[name]));
    this.bondMeter = meter('Bond', bond(save));
    this.illnessIcon.classList.add('sick-icon');
    this.illnessIcon.querySelector('img')?.addEventListener('error', (event) => {
      (event.currentTarget as HTMLImageElement).hidden = true;
      this.illnessIcon.classList.add('sick-fallback');
    }, { once: true });
  }

  async enter(manager: SceneManager) {
    this.ui = manager.ui;
    const page = element('section', 'main-page');
    const header = element('header', 'main-header');
    const identity = element('div', 'identity');
    identity.append(element('h1', '', this.save.name), this.age,this.ageLayers);
    this.timeScaleButton = button(worldUi.time.month, () => {
      const next = this.save.timeScale === 'month' ? 'year' : 'month';
      const hint = this.options.featureOpen('time_scale');
      this.options.setTimeScale(next);
      if (hint) this.showHint(manager.ui, hint);
    }, 'quiet-button time-scale');
    const headerActions = element('div', 'main-header-actions');
    if (import.meta.env.DEV && this.options.versionTap) headerActions.append(button('v0.1.0', this.options.versionTap, 'version-number'));
    headerActions.append(this.timeScaleButton, icon('Settings', 'settings.png', () => showSettings(manager.ui, this.options.settings())));
    header.append(identity, headerActions);
    const stats = element('div', 'stats-panel');
    this.stats.replaceChildren(...this.meters, this.bondMeter);
    this.moreStatsButton = button('More', () => {
      const hint = this.options.featureOpen('stats_sheet');
      this.openStats(manager.ui);
      if (hint) this.showHint(manager.ui, hint);
    }, 'quiet-button more-stats');
    stats.append(this.stats, this.moreStatsButton,this.healthButton=button(healthText.title,this.options.health,'quiet-button more-stats'));
    const journal = element('section', 'journal');
    const journalHeader = element('header', 'journal-header');
    journalHeader.append(element('h2', '', 'Life feed'));
    this.lifeLogButton = button(worldUi.log.title, () => {
      this.options.lifeLog();
    }, 'quiet-button life-log-open');
    this.moneyButton=button(moneyText.title,()=>this.options.money(),'quiet-button life-log-open');
    journalHeader.append(this.moneyButton,this.lifeLogButton);
    this.feed.tabIndex = 0;
    this.feed.setAttribute('aria-label', 'Life feed entries');
    journal.append(journalHeader, this.notice, this.feed);
    const footer = element('nav', 'main-nav');
    footer.setAttribute('aria-label', 'Life actions');
    const activity = button('Activities', () => {
      const hint = this.options.featureOpen('activities');
      showActivities(manager.ui, this.save, this.options.activity, this.options.parent,this.options.updateExtra);
      if (hint) this.showHint(manager.ui, hint);
    }, 'nav-side');
    this.activityButton = activity;
    activity.prepend(picture('book.png'));
    const relationships = button('Relationships', () => {
      this.options.relationships();
    }, 'nav-side');
    relationships.prepend(picture('bond.png'));
    this.relationshipButton = relationships;
    this.careerButton = button(universityCopy.career, () => {
      this.options.career();
    }, 'nav-side');
    this.careerButton.prepend(picture('icon_school.png'));
    this.babyButton = button('Do something', this.options.baby, 'nav-age baby-action');
    this.plannerButton = button('Planner', () => {
      this.options.planner();
    }, 'nav-side planner-button');
    this.plannerButton.prepend(element('span', 'planner-symbol', '◷'));
    footer.append(activity, this.advance, this.babyButton, relationships, this.careerButton, this.plannerButton);
    this.illustration.setAttribute('aria-hidden', 'true');
    journalHeader.append(this.controls);
    const activityTab=(index:number,detail?:string)=>()=>{
      activity.click();
      const panel=manager.ui.querySelector('.activity-sheet');
      panel?.querySelectorAll<HTMLButtonElement>('button.category')[index]?.click();
      if(detail)for(const d of panel?.querySelectorAll('details')??[])if(d.querySelector('summary')?.textContent===detail){d.open=true;d.scrollIntoView({block:'start'})}
    };
    const moneySection=(name:string)=>()=>{
      const observer=new MutationObserver(()=>{
        const d=Array.from(manager.ui.querySelectorAll('details')).find(v=>v.dataset.asset===name);
        if(d){observer.disconnect();d.open=true;d.scrollIntoView({block:'start'})}
      });
      observer.observe(manager.ui,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),life.timing.birth);
      this.options.money();
    };
    const routes:Record<string,()=>void>={};
    for(const row of rows)routes['row:'+row.key]=()=>detail(manager.ui,this.save,row,{career:this.options.career,relationships:this.options.relationships,tree:this.options.relationships,partners:this.options.relationships,parents:activityTab(5)},this.options.updateExtra,this.options.activity,id=>childPanel(manager.ui,this.save,id,this.options.updateExtra,()=>this.refresh(this.save)));
    for(const label of ['Save','Withdraw','Borrow','Repay']){
      const key=['Save','Withdraw'].includes(label)?'savings':'debts';
      routes['quick:'+label]=()=>detail(manager.ui,this.save,{...rows.find(r=>r.key===key)!,title:label},{},this.options.updateExtra,this.options.activity,()=>{},label);
    }
    this.redraw=shell(page,[this.illustration,journal,this.advance,this.babyButton,this.controls,this.timeScaleButton,this.notice],{
      ...this.options,...routes,me:()=>this.openStats(manager.ui),skills:()=>this.openStats(manager.ui,1),
      settings:()=>{
        showSettings(manager.ui,this.options.settings());
        if(import.meta.env.DEV&&this.options.versionTap)manager.ui.querySelector('dialog[open]')?.append(button('v0.1.0',this.options.versionTap,'version-number'));
      },activities:()=>activity.click(),
      play_toys:activityTab(0),play_games:activityTab(0),trips:activityTab(1),taste:activityTab(2),rest:activityTab(3),
      practice:activityTab(4),study_focus:activityTab(4),parents:activityTab(5),pets:activityTab(0,copy.pets),hobbies:activityTab(4,copy.hobbies),
      partners:this.options.relationships,tree:this.options.relationships,social_hangout:this.options.relationships,
      classmates:()=>this.save.work.job||this.save.university.mode==='study'?this.options.career():this.options.relationships(),
      exercise:this.options.health,diet:this.options.health,doctor:this.options.health,habits:this.options.health,
      home:moneySection(assetsCopy.housing),properties:moneySection(assetsCopy.housing),vehicles:moneySection(assetsCopy.vehicles),
      investments:moneySection(marketCopy.title),lifestyle:moneySection(assetsCopy.lifestyle),debts:this.options.money,taxes_pension:this.options.money
    } as unknown as Record<string,()=>void>,ageLabel);
    manager.ui.append(page);
    this.refresh(this.save);

  }



  refresh(save: Save, transition?: 'month' | 'birthday') {
    this.save = save;
    this.age.textContent = ageLabel(save.ageMonths);
    statNames.slice(0, 4).forEach((name, index) => updateMeter(this.meters[index], save.stats[name]));
    updateMeter(this.bondMeter, bond(save));
    const health = this.meters[0];
    this.ageLayers.textContent=(save.extra.left?'⚠ '+worldEvents[save.extra.event].title+' ':'')+save.wellness.layers.map(i=>healthText.symbols[i]).join(' ');
    this.ageLayers.ariaLabel=save.wellness.layers.map(i=>healthText.layers[i]).join(', ');
    const sickness = save.child.sick??(save.wellness.conditions.length?{severity:save.wellness.conditions.some(v=>v.severity>=3)?'moderate':'mild'}:undefined);
    health.classList.toggle('has-sickness', Boolean(sickness));
    if (sickness) {
      this.illnessIcon.classList.toggle('moderate', sickness.severity === 'moderate');
      if (!this.illnessIcon.parentElement) health.append(this.illnessIcon);
    } else {
      this.illnessIcon.remove();
    }
    const infant = automaticChild(save);
    for (const button of [this.activityButton, this.relationshipButton, this.careerButton]) {
      if (button) button.disabled = infant;
    }
    this.advance.hidden = infant;
    if (this.babyButton) this.babyButton.hidden = !infant;
    if (this.timeScaleButton) {
      this.timeScaleButton.hidden = infant;
      this.timeScaleButton.textContent = worldUi.time[save.timeScale];
      this.timeScaleButton.setAttribute('aria-label', 'Time scale: ' + save.timeScale + '. Switch to ' + (save.timeScale === 'year' ? 'month' : 'year') + ' scale');
    }
    if(this.moneyButton)this.moneyButton.hidden=yearsAt(save.ageMonths)<finance.unlock;
    if (this.plannerButton) {
      this.plannerButton.hidden = yearsAt(save.ageMonths) < task05.planner.unlockAge;
      this.plannerButton.disabled = infant;
    }
    const label=this.careerButton?.lastChild;
    if(label?.nodeType===Node.TEXT_NODE)label.textContent=yearsAt(save.ageMonths)>=life.finalAge&&save.university.mode!=='work'?universityCopy.school:universityCopy.career;
    const targets = {
      health:this.healthButton,money:this.moneyButton,
      activities: this.activityButton, relationships: this.relationshipButton, career_school: this.careerButton,
      stats_sheet: this.moreStatsButton, life_log: this.lifeLogButton, time_scale: this.timeScaleButton, planner: this.plannerButton,
    };
    const hintsEnabled = this.options.settings().accessibility.hints;
    for (const id of Object.keys(targets) as (keyof typeof targets)[]) {
      targets[id]?.classList.toggle('feature-new', hintsEnabled && yearsAt(save.ageMonths) >= featureRegistry[id].minAge && !save.featureSeen[id]);
    }
    this.updateStorage();
    this.advance.setAttribute('aria-description', 'Advance ' + (save.timeScale === 'year' ? '12 months' : '1 month'));
    this.updateAuto();
    this.art.setMonth(save);
    if (transition) {
      this.illustration.classList.remove('season-change', 'birthday-change');
      void this.illustration.offsetWidth;
      this.illustration.classList.add(transition === 'birthday' ? 'birthday-change' : 'season-change');
    }
    const fragment = document.createDocumentFragment();
    const byAge = new Map<number, Save['feed']>();
    for (const entry of save.feed) {
      const age = yearsAt(displayMonth(entry.month));
      const list = byAge.get(age) ?? [];
      list.push(entry);
      byAge.set(age, list);
    }
    for (const key of [...Object.keys(save.yearSummaries),...Object.keys(save.journal.earlier)]) if (!byAge.has(Number(key))) byAge.set(Number(key), []);
    for (const [age, entries] of [...byAge].sort((a, b) => b[0] - a[0])) {
      const earlier=save.journal.earlier[age];
      if(!entries.length&&!earlier&&!save.yearSummaries[String(age)]?.milestones.length)continue;
      const group = element('section', 'feed-group');
      const heading = element('header', 'feed-age');
      heading.append(element('h3', '', save.timeScale === 'year' ? 'Age ' + age + ' · ' + worldUi.time.summary : 'Age ' + age));
      group.append(heading);
      if(!entries.length)group.append(element('p','',earlier?.glimpse||save.yearSummaries[String(age)]?.milestones.join(' · ')));
      if (save.timeScale === 'year') {
        const summary = save.yearSummaries[String(age)];
        if (summary) {
          const card = element('div', 'year-summary-card');
          const statLines = Object.entries(summary.stats).map(([id, direction]) => `${direction === 'up' ? '↑' : '↓'} ${statDisplay[id as keyof Save['stats']].replace(/^\S+\s/, '')}`);
          if (statLines.length) card.append(element('p', 'year-stat-change', statLines.join(' · ')));
          if (summary.closer.length) card.append(element('p', '', 'Closer with ' + summary.closer.join(', ')));
          if (summary.distant.length) card.append(element('p', '', 'More distant from ' + summary.distant.join(', ')));
          if (summary.milestones.length) card.append(element('p', '', 'Milestones: ' + summary.milestones.map((name) => name[0].toUpperCase() + name.slice(1)).join(', ')));
          if (!card.childElementCount) card.append(element('p', '', 'A steady year with room to grow.'));
          group.append(card);
        }
      }
      const visibleEntries = save.timeScale === 'year' ? notableEntries(entries).slice(0, task05.yearSummary.maxEvents) : entries;
      for (const entry of visibleEntries) group.append(this.feedRow(this.ui ?? document.body, entry));
      if (save.timeScale === 'year' && entries.length > visibleEntries.length) {
        const extra = element('details', 'year-extra');
        extra.append(element('summary', '', worldUi.time.more));
        for (const entry of entries.filter((item) => !visibleEntries.includes(item))) extra.append(this.feedRow(this.ui ?? document.body, entry));
        group.append(extra);
      }
      fragment.append(group);
    }
    if (save.journal.archived) {
      const archive = element('details', 'archived-note');
      archive.append(element('summary', '', 'Earlier journal · ' + save.journal.archived + ' entries'));
      for (const [age, group] of Object.entries(save.journal.earlier)) {
        archive.append(element('h3', '', 'Age ' + age + ' · ' + group.count + (group.count === 1 ? ' entry' : ' entries')),
          element('p', '', group.glimpse));
      }
      fragment.append(archive);
    }
    eventSeed(save);this.redraw?.(save);
    this.feed.replaceChildren(fragment);
    this.feed.scrollTop = 0;
    this.advance.disabled = Boolean(save.pending.length) || yearsAt(save.ageMonths) >= task05.dataAgeCap;
  }

  updateStorage() {
    const text = this.options.storage();
    this.notice.hidden = !text;
    if (text && this.notice.dataset.message !== text) {
      this.notice.dataset.message = text;
      this.notice.replaceChildren(element('p', '', text), button('Your lives', this.options.manageLives, 'quiet-button'));
    }
  }

  updateAuto() {
    const auto = this.options.auto();
    const infant=automaticChild(this.save);
    const settings=this.options.settings();
    const active=!auto.paused&&(infant||settings.autoplay);
    const control=button(active?'Auto':'Hold',()=>{
      if(infant)this.options.pause();
      else settings.toggleAutoplay(!active);
    },'auto-button');
    control.setAttribute('aria-pressed',String(active));
    this.controls.replaceChildren(control);
  }

  private openIllness() {
    if(!this.save.child.sick)return this.options.health();
    if (!this.save.child.sick || !this.ui) return;
    const [title, hint] = illnesses[this.save.child.sick.id];
    const panel = dialog(this.ui, title);
    panel.append(closeHeader(panel, title), element('p', 'illness-hint', hint));
    if (!automaticChild(this.save)) {
      careActions.forEach((care, index) => {
        panel.append(button(tokens(this.save, care.label), () => {
          if (closeDialog(panel)) this.options.care(index);
        }));
      });
    }
    openDialog(panel);
  }

  monthBusy(busy: boolean) {
    this.advance.disabled = busy || Boolean(this.save.pending.length) || yearsAt(this.save.ageMonths) >= task05.dataAgeCap;
  }

  resize(width: number, height: number) { this.art.resize(width, height); }

  exit() {
    return this.art.exit();
  }

  private feedRow(ui: HTMLElement, entry: Save['feed'][number]) {
    const category=(entry as {category?:string}).category||categoryFor(entry.causes?.map(c=>c.id)??[]);
    const card=element('details','newsCard'),heading=element('summary',''),body=element('span','');
    body.append(element('time','',dateLabel(entry.month)),element('strong','',newsTitles[category]),element('p','',entry.text));
    heading.append(tile(newsKeys[category]),body);card.append(heading);
    if(entry.causes?.length)card.append(button(worldUi.log.why,()=>showWhy(ui,entry.causes??[]),'why-button'));
    return card;
  }

  private openStats(ui: HTMLElement,initial=0) {
    const panel = dialog(ui,uiWords.me,'teen-sheet');
    panel.append(closeHeader(panel, worldUi.profile.stats));
    const statNamesList = statNames.map((name) => {
      const label = statDisplay[name];
      const row = meter(label, this.save.stats[name]);
      row.setAttribute('aria-label', label);
      return row;
    });
    const stats = element('section', 'stats-sheet-grid');
    stats.append(...statNamesList, meter('♡ Bond', bond(this.save)));
    panel.append(element('h3', '', 'Stats'), stats, element('h3', '', 'Skills'));
    const skillList = element('section', 'skill-list');
    for (const id of skills) {
      const row = meter(skillLabels[id], this.save.skills[id] / 100);
      skillList.append(row);
    }
    panel.append(skillList, element('h3', '', worldUi.profile.traits));
    panel.append(element('p', 'trait-words', definingTraits(this.save.traits).map((id) => traitLabels[id]).join(' · ')));
    panel.append(element('h3', '', worldUi.profile.languages));
    const languages = element('section', 'stats-sheet-grid');
    for (const language of this.save.languages) {
      languages.append(meter(languageName(language.id) + (language.role === 'mother' ? ' · ' + worldUi.profile.firstLanguage : ''), language.fluency / life.points));
    }
    const head=element('section','me-head'),photo=picture('life_portrait.png'),s=this.save;
    const month=s.world.calendarMonth-s.ageMonths;
    const date=new Date(s.world.gameYear,month,1).toLocaleDateString('en',{month:'long',year:'numeric'});
    head.append(photo,element('h2','',s.name),element('p','',[...new Set([s.country.name,residence(s).name])].join(' · ')),element('p','',[ageLabel(s.ageMonths),phrases.born+' '+date,jobTitle(s)].join(' · ')));
    const nav=element('div','me-tabs'),body=element('div','me-body');
    const traitsPanel=panel.querySelector('.trait-words')!;
    const choose=(i:number)=>{
      if(i>=3){closeDialog(panel,i===3?this.options.health:this.options.lifeLog);return}
      nav.querySelectorAll('button').forEach((b,j)=>b.ariaPressed=String(i===j));
      body.replaceChildren(...(i===0?[stats]:i===1?[skillList,element('h3','',worldUi.profile.languages),languages]:[traitsPanel]));
    };
    meTabs.forEach((label,i)=>{const b=button(label,()=>choose(i));if(i===3)b.prepend(tile(s.child.sick||s.wellness.conditions.length?'sickness':'health'));nav.append(b)});
    panel.replaceChildren(closeHeader(panel,uiWords.me),head,nav,body);
    choose(initial);
    openDialog(panel);
  }

  private showHint(ui: HTMLElement, hint: string) {
    const panel = dialog(ui, worldUi.hints.title);
    panel.append(closeHeader(panel, worldUi.hints.title), element('p', 'feature-hint', hint));
    openDialog(panel);
  }
}

const statDisplay: Record<keyof Save['stats'], string> = {
  health: '♥ Health', happiness: '☼ Happiness', energy: '◔ Energy', curiosity: '✦ Curiosity', smarts: '◇ Smarts',
  looks: '○ Looks', fitness: '△ Fitness', charisma: '✧ Charisma', stress: '〰 Stress', reputation: '⬡ Reputation', morals: '□ Morals',
};

function notableEntries(entries: Save['feed']) {
  const weights = [/turned \d+/, /school|class|teacher|exam/i, /sick|ill|doctor|fever/i, /friend|family|parent|sibling/i, /project|made|learned|festival/i];
  const selected: Save['feed'] = [];
  for (const pattern of weights) {
    const item = entries.find((entry) => pattern.test(entry.text) && !selected.includes(entry));
    if (item) selected.push(item);
  }
  for (const entry of entries) if (selected.length < 5 && !selected.includes(entry)) selected.push(entry);
  return selected;
}

function showWhy(ui: HTMLElement, causes: { id: string; person?: string }[]) {
  const panel = dialog(ui, worldUi.log.why);
  panel.append(closeHeader(panel, worldUi.log.why));
  for (const cause of causes.slice(0, 3)) panel.append(element('p', 'cause-line', describeCause(cause.id).replace('{person}', cause.person ?? 'someone close to you')));
  openDialog(panel);
}

export function actionCost(save: Save, energy: number) {
  return yearsAt(save.ageMonths) >= task05.planner.unlockAge ? task05.planner.actionPointCost + ' AP' : points(energy) + ' Energy';
}

export function actionRow(label: string, cost: string, reason: string, act: () => void) {
  const row = button('', act, 'action-row');
  row.disabled = Boolean(reason);
  row.append(element('span', 'action-label', label),
    element('span', 'action-cost', reason ? reason + ' · ' + cost : cost));
  return row;
}

class ActivitiesSheet {
  constructor(private readonly save: Save, private readonly apply: (activity: Activity) => void,
    private readonly parent: (id: Person['id'], activity: ParentActivity) => void,private update:(s:Save)=>void) {}

  open(ui: HTMLElement) {
    const panel = dialog(ui, 'Activities', 'activity-sheet');
    const menu = element('nav', 'category-list');
    menu.setAttribute('aria-label', 'Activity categories');
    const list = element('section', 'sheet-scroll');
    list.setAttribute('aria-label', 'Activity list');
    list.tabIndex = 0;
    const tabs = [...categories, 'Parents'] as const;
    let selectedIndex: number | undefined;

    const select = (index: number) => {
      if (index === selectedIndex) return;
      const content = element('div', 'activity-content');
      const s=this.save,p=s.extra.pet,age=yearsAt(s.ageMonths);
      const group=(name:string)=>{const d=element('details','activity-group');const title=element('summary','',name);d.append(title);introduce(title,s.featureSeen,name===copy.pets?'pets':'hobbies');content.append(d);return d};
      const act=(d:HTMLElement,label:string,fn:()=>void,disabled=false)=>{
       const btn=button(label,()=>{fn();closeDialog(panel);this.update(s)},'quiet-button');btn.disabled=disabled;d.append(btn)
      };
      if(p||age>=finale.adopt){
       const d=group(copy.pets);
       if(p){
        d.append(element('p','',[p.name,copy.types[p.type],yearsAt(p.age),copy.health,Math.round(p.health*life.points),copy.bond,Math.round(p.bond*life.points)].join(' · ')));
        copy.actions.forEach((v,i)=>act(d,v+(i===3?' · '+displayMoney(s,monthlyWage(s)*finale.vet):''),()=>petAct(s,i),p.lost||p.last===s.ageMonths||i===3&&s.cash<monthlyWage(s)*finale.vet));
       }else copy.types.forEach((v,i)=>act(d,copy.adopt+' · '+v,()=>adoptPet(s,i)));
      }
      if(age>=finale.practice){
       const d=group(copy.hobbies);copy.skills.forEach((v,i)=>act(d,v+' · '+s.extra.levels[i],()=>practice(s,i),s.extra.practice===s.ageMonths));
      }
      if (selectedIndex !== undefined) content.dataset.direction = index > selectedIndex ? 'forward' : 'backward';
      selectedIndex = index;
      buttons.forEach((item, position) => item.setAttribute('aria-pressed', String(position === index)));
      const category = tabs[index];

      if (category === 'Parents') {
        for (const person of guardians(this.save)) {
          const detail = element('details', 'activity-group');
          detail.append(element('summary', '', person.name));
          detail.append(...parentRows(this.save, person, (activity) => {
            if (closeDialog(panel)) this.parent(person.id, activity);
          }));
          content.append(detail);
        }
      } else {
        const groups = new Map<string, HTMLDetailsElement>();
        for (const activity of activities.filter((item) => item.category === category)) {
          const cost = actionCost(this.save, life.activity[activity.id].energyCost);
          const row = actionRow(activity.label, cost, activityLock(this.save, activity), () => {
            if (closeDialog(panel)) this.apply(activity);
          });
          if (!activity.group) {
            content.append(row);
            continue;
          }
          let group = groups.get(activity.group);
          if (!group) {
            group = element('details', 'activity-group');
            group.append(element('summary', '', activity.group));
            groups.set(activity.group, group);
            content.append(group);
          }
          group.append(row);
        }
      }

      list.replaceChildren(content);
      list.scrollTop = 0;
    };
    const buttons = tabs.map((category, index) => button(category, () => select(index), 'category'));
    menu.append(...buttons);
    panel.append(closeHeader(panel, 'Activities'), menu, list);
    select(0);
    openDialog(panel);
  }
}

function showActivities(ui: HTMLElement, save: Save, apply: (activity: Activity) => void,
  parent: (id: Person['id'], activity: ParentActivity) => void,update:(s:Save)=>void) {
  new ActivitiesSheet(save, apply, parent,update).open(ui);
}

function parentRows(save: Save, person: Person, apply: (activity: ParentActivity) => void) {
  return parentActivities.filter((activity) => activity.group !== 'infant')
    .map((activity) => actionRow(activity.label, actionCost(save, parentRule(activity).energyCost),
      parentLock(save, activity, person), () => apply(activity)));
}

export class MomentCard {
  constructor(private readonly save: Save, private readonly choose: (id?: string) => void) {}

  open(ui: HTMLElement) {
    const panel = dialog(ui, 'A little moment', 'center-sheet baby-moment');
    panel.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.choose();
    });
    panel.append(element('h2', '', 'A little moment'));
    const progress = element('div', 'moment-progress');
    progress.setAttribute('aria-hidden', 'true');
    panel.append(progress);
    for (const id of this.save.baby.card?.ids ?? []) {
      const action = babyAction(id);
      if (action) panel.append(button(tokens(this.save, action.label), () => this.choose(id), 'button primary'));
    }
    openDialog(panel);
    return panel;
  }
}

export class EventCard {
  constructor(private readonly event: LifeEvent, private readonly resolve: (choice: number) => void) {}

  open(ui: HTMLElement) {
    const panel = dialog(ui, this.event.title, 'event-card');
    panel.addEventListener('cancel', (event) => event.preventDefault());
    panel.append(art(this.event),element('h2', '', this.event.title), element('p', '', this.event.text));
    this.event.choices?.forEach((choice, index) => {
      const action=button(choice.label,()=>closeDialog(panel,()=>this.resolve(index)),'button primary');
      option(action,choice);panel.append(action);
    });
    openDialog(panel);
  }
}

export function pageHeader(title: string, backLabel: string, back: () => void) {
  const header = element('header', 'subpage-heading');
  header.append(icon(backLabel, 'back.png', back), element('h1', '', title));
  return header;
}

function mood(person: Person) {
  const label = person.closeness < life.lowCloseness ? 'Distant' : person.closeness >= life.closeMood ? 'Warm' : 'Calm';
  const node = element('span', 'person-mood');
  node.setAttribute('role', 'img');
  node.setAttribute('aria-label', label);
  node.append(picture('mood_' + label.toLowerCase() + '.png'));
  return node;
}

import {r as relationText} from './data/relationships';
import {relations as relationConfig} from './config';
import {z as legacyCopy} from './data/legacy';
import {h as healthText} from './data/conditions';
import {childRows} from './childrenPanel';
export class RelationshipsScreen implements Scene {
  readonly name = 'relationships';
  constructor(private readonly save: Save, private readonly back: () => void, private readonly open: (person: Person) => void, private readonly partners:()=>void, private readonly children:(id:number)=>void, private readonly tree:()=>void) {}

  enter(manager: SceneManager) {
    const page = element('section', 'subpage');
    const list = element('div', 'person-list scroll-area');
    if(yearsAt(this.save.ageMonths)>=relationConfig.age){
      const p=this.save.relations.partner;
      list.append(button(p?p.name+' · '+relationText.stages[p.stage]:relationText.meet,this.partners,'button primary'));
    }
    list.append(button(legacyCopy.tree,this.tree,'quiet-button'));
    if(this.save.legacy.guardian)list.append(element('p','',legacyCopy.guardian+' · '+this.save.legacy.guardian));
    childRows(this.save,list,this.children);
    const school = schoolGroup(this.save);
    const adults = guardians(this.save);
    const displayed=new Set<string>();
    const everyone = this.save.people.filter((person) => !school.includes(person) || adults.includes(person));
    for (const [heading, members] of [['Family and friends', everyone], ['School', school]] as const) {
      if (!members.length) continue;
      list.append(element('h2', 'relationship-section', heading));
      for (const person of members) {
        if(displayed.has(person.name))continue;displayed.add(person.name);
      const card = button('', () => this.open(person), 'person-card');
      card.setAttribute('aria-label', person.name + ', ' + roleFor(person.id).role);
      const portrait = picture(roleFor(person.id).portrait);
      portrait.className = 'portrait';
      const detail = element('div', 'person-details');
      const caption = element('div', 'person-caption');
      const text = element('div');
      text.append(element('h2', '', person.name), element('p', '', this.save.child.school?.bestFriend === person.id ? 'Best friend' : school.includes(person) ? campusStatus(this.save, person) : roleFor(person.id).role));
      caption.append(text, mood(person));
      detail.append(caption, meter('Closeness', person.closeness));
      card.append(portrait, detail);
      list.append(card);
    }
    }
    page.append(pageHeader('Relationships', 'Back to life', this.back), list);
    manager.ui.append(page);
  }
}

export class PersonProfile implements Scene {
  readonly name = 'person';
  private actions = element('div', 'profile-actions scroll-area');
  private details = element('div', 'profile-summary');
  private feedback = element('p', 'profile-feedback');
  constructor(private save: Save, private person: Person, private readonly back: () => void,
    private readonly apply: (action: SocialAction) => void, private readonly parent: (activity: ParentActivity) => void,
    private readonly visitSchool: () => void) {}

  enter(manager: SceneManager) {
    const page = element('section', 'subpage profile');
    this.feedback.setAttribute('role', 'status');
    page.append(pageHeader(this.person.name, 'Back to relationships', this.back), this.details, this.actions);
    manager.ui.append(page);
    this.refresh(this.save, this.person);
  }

  refresh(save: Save, person: Person, text = '') {
    this.save = save;
    this.person = person;
    const portrait = picture(roleFor(person.id).portrait);
    portrait.className = 'portrait';
    const overview = element('div', 'profile-overview');
    overview.append(element('p', 'profile-role', roleFor(person.id).role + ' · ' + personAge(person, save.ageMonths) + ' years old'),
      element('p', 'personality', person.schoolSocial ? hints[person.schoolSocial.personality] : person.personality), meter('Closeness', person.closeness));
    const summary = element('div', 'profile-identity');
    summary.append(portrait, overview, mood(person));
    this.feedback.textContent = text;
    this.feedback.hidden = !text;
    this.details.replaceChildren(summary, this.feedback);
    this.actions.replaceChildren(...socialActions.filter((action) => canTarget(action, person.id) && (person.id !== 'teacher' || action.id === 'teacherAsk'))
      .map((action) => actionRow(action.label, actionCost(save, life.social[action.id].energyCost), socialLock(save, person, action),
        () => this.apply(action))));
    if (person.schoolSocial || (campusTeacher(save, person) && !guardians(save).some((item) => item.id === person.id))) {
      this.actions.replaceChildren(button('School activities', this.visitSchool, 'button primary'));
    }
    if (guardians(save).some((item) => item.id === person.id)) {
      const together = element('details', 'activity-group parent-profile');
      together.open = Boolean(text);
      together.append(element('summary', '', 'Parent activities'), ...parentRows(save, person, this.parent));
      this.actions.prepend(together);
    }
  }
}

import {finance} from './config';
import {labels as moneyText} from './data/money';
import {u as universityCopy} from './data/university';
export class EndCard implements Scene {
  readonly name = 'end';
  constructor(private readonly replay: () => void, private readonly start: () => void, private readonly resume: () => void) {}
  enter(manager: SceneManager) {
    const page = illustratedPage(worldUi.chapter.title);
    page.append(element('p', 'end-card-copy', worldUi.chapter.message));
    const controls = element('div', 'start-controls');
    controls.append(button(worldUi.chapter.start, this.start, 'button primary'), button(worldUi.chapter.replay, this.replay), button(worldUi.chapter.stay, this.resume));
    page.append(controls);
    manager.ui.append(page);
  }
}

export class PlannerScreen implements Scene {
  readonly name = 'planner';
  private page = element('section', 'subpage');
  private content = element('div', 'planner-content scroll-area');
  private overview = element('div', 'planner-overview');
  private presets = element('div', 'planner-presets');
  private slots = new Map<PlannerCategory, { range: HTMLInputElement; amount: HTMLOutputElement }>();
  private pointEstimate = element('p', 'career-summary');
  constructor(private save: Save, private readonly update: (save: Save) => void, private readonly back: () => void) {}
  enter(manager: SceneManager) {
    this.page.append(pageHeader(uiWords.planner, 'Back to life', this.back), this.content);
    manager.ui.append(this.page);
    this.content.append(this.overview, this.presets);
    this.buildControls();
    this.render();
  }
  private render() {
    const save = this.save;
    const plan = save.planner;
    const age = yearsAt(save.ageMonths);
    const warning = plannerWarnings(plan, age);
    this.overview.replaceChildren();
    const dayBar = element('div', 'planner-day-bar');
    dayBar.setAttribute('role', 'img');
    dayBar.setAttribute('aria-label', '24-hour day plan. Pattern and label identify each category.');
    const segments = [
      { id: 'sleep', label: 'Sleep', hours: plan.hours.sleep },
      ...plan.fixedBlocks.map((block) => ({ id: 'fixed', label: '🔒 ' + block.label, hours: block.hours })),
      { id: 'daily', label: 'Daily tasks', hours: plan.hours.daily },
      { id: 'study', label: 'Study', hours: plan.hours.study },
      { id: 'family', label: 'Family', hours: plan.hours.family },
      { id: 'social', label: 'Social', hours: plan.hours.social },
      { id: 'hobbies', label: 'Hobbies', hours: plan.hours.hobbies },
      { id: 'rest', label: 'Free time', hours: plan.hours.rest },
      { id:'chores',label:worldUi.planner.hours.chores,hours:plan.hours.chores },
      { id: 'phone', label: worldUi.planner.hours.phone, hours: plan.hours.phone },
      { id: 'exercise', label: 'Exercise', hours: plan.hours.exercise },
    ];
    for (const segment of segments) {
      if (segment.hours <= 0) continue;
      const item = element('span', `planner-segment segment-${segment.id}`, `${segment.label} · ${segment.hours}h`);
      item.style.flexGrow = String(segment.hours);
      item.style.flexBasis = '0';
      item.setAttribute('aria-label', `${segment.label}, ${segment.hours} hours${segment.id === 'fixed' ? ', locked' : ''}`);
      dayBar.append(item);
    }
    this.overview.append(element('h2', '', 'A day of 24 hours'), dayBar);
    const fixed = element('section', 'planner-fixed');
    fixed.append(element('h2', '', worldUi.planner.fixed));
    for (const block of plan.fixedBlocks) {
      const row = element('p', 'fixed-block');
      row.append(element('span', 'lock-mark', '▣'), element('span', '', block.label), element('strong', '', block.hours + ' hours'));
      row.setAttribute('aria-label', `${block.label}, locked, ${block.hours} hours`);
      fixed.append(row);
    }
    if (!plan.fixedBlocks.length) fixed.append(element('p', 'career-summary', worldUi.planner.noBlocks));
    this.overview.append(fixed);
    const status = element('div', 'planner-status');
    status.append(element('span', 'planner-total', `Day total · ${plannerTotal(plan)} / 24 hours`));
    if (warning.underSlept) status.append(element('span', 'planner-warning', worldUi.planner.shortSleep));
    if (warning.dailyTasksLow) status.append(element('span', 'planner-warning', worldUi.planner.lowDailyTime));
    if (warning.overpacked) status.append(element('span', 'planner-warning', worldUi.planner.overpacked));
    if (!constraintsHold(plan)) status.append(element('span', 'planner-warning', worldUi.planner.invalid));
    this.overview.append(status);
    for (const preset of this.presets.querySelectorAll('button')) {
      preset.setAttribute('aria-pressed', String(preset.textContent === plan.preset));
    }
    for (const [category, { range, amount }] of this.slots) {
      range.max = String(plannerMaximum(plan, category));
      range.value = String(plan.hours[category]);
      amount.textContent = plan.hours[category] + ' h';
      range.setAttribute('aria-valuetext', plan.hours[category] + ' hours');
    }
    const points = actionPoints(plan);
    this.pointEstimate.textContent = `Estimated monthly action points · study ${points.study.toFixed(1)} · family ${points.family.toFixed(1)} · social ${points.social.toFixed(1)} · hobbies ${points.hobbies.toFixed(1)} · free ${points.free.toFixed(1)}`;
  }
  private buildControls() {
    for (const name of Object.keys(task05.planner.presets) as (keyof typeof task05.planner.presets)[]) {
      const preset = button(name, () => {
        this.updatePlan(applyPlannerPreset(this.save.planner, name));
      }, 'quiet-button');
      this.presets.append(preset);
    }
    const sliders = element('section', 'planner-sliders');
    const labels = worldUi.planner.hours;
    for (const category of plannerCategories) {
      const row = element('label', 'planner-slider-row');
      const name = element('span', 'planner-slider-name', labels[category]);
      const amount = element('output', 'planner-hours');
      const range = element('input', 'planner-range');
      range.type = 'range';
      range.min = String(category === 'sleep' ? task05.planner.sleepMinimum : category === 'daily' ? task05.planner.dailyMinimum : 0);
      range.step = String(task05.planner.hourStep);
      range.setAttribute('aria-label', labels[category] + ' hours per day');
      range.addEventListener('input', () => {
        this.updatePlan(setPlannerHours(this.save.planner, category, Number(range.value)));
      });
      row.append(name, amount, range);
      this.slots.set(category, { range, amount });
      sliders.append(row);
    }
    this.content.append(element('h2', '', worldUi.planner.flexible), sliders, this.pointEstimate);
  }
  private updatePlan(planner: Save['planner']) {
    this.save = { ...this.save, planner };
    this.update(this.save);
    this.render();
  }
}

export class LifeLogScreen implements Scene {
  readonly name = 'life-log';
  private page = element('section', 'subpage');
  private list = element('div', 'life-log-list scroll-area');
  private search = element('input', 'input-search');
  private filter = element('select', 'input-select');
  constructor(private readonly save: Save, private readonly back: () => void) {}
  enter(manager: SceneManager) {
    const heading = pageHeader(worldUi.log.title, 'Back to life', this.back);
    this.search.type = 'search';
    this.search.placeholder = 'Search entries or people';
    this.search.setAttribute('aria-label', 'Search entries by text or person');
    for (const [id, label] of Object.entries(worldUi.log.categories)) {
      const option = element('option', '', label);
      option.value = id;
      this.filter.append(option);
    }
    this.filter.setAttribute('aria-label', 'Filter life log category');
    this.search.addEventListener('input', () => this.render(manager.ui));
    this.filter.addEventListener('change', () => this.render(manager.ui));
    const tools = element('div', 'life-log-tools');
    tools.append(this.search, this.filter);
    this.page.append(heading, tools, this.list);
    manager.ui.append(this.page);
    this.render(manager.ui);
  }
  private render(ui: HTMLElement) {
    const query = this.search.value.trim().toLocaleLowerCase();
    const filter = this.filter.value;
    const entries = this.save.feed.filter((entry) => {
      const text = entry.text.toLocaleLowerCase() + ' ' + (entry.causes ?? []).map((cause) => cause.person ?? '').join(' ').toLocaleLowerCase();
      if (query && !text.includes(query)) return false;
      if (filter === 'all') return true;
      const causes = entry.causes?.map((cause) => cause.id).join(' ') ?? '';
      if (filter === 'family') return /parent|mother|father|sibling|family|friend|relative|grandparent|social_time/i.test(text + causes);
      if (filter === 'school') return /school|class|teacher|study|quiz|homework|project|exam|tutor/i.test(text + causes);
      if (filter === 'health') return /sick|illness|doctor|health|rest|fever|cold|sleep|stress|exercise/i.test(text + causes);
      if (filter === 'money') return /money|cost|income|job|pay|wage|afford/i.test(text + causes);
      return /world|festival|economy|country|weather|news|nowruz|carnival|eid|diwali|christmas|new year/i.test(text + causes);
    });
    this.list.replaceChildren();
    const birthYear = this.save.world.gameYear - yearsAt(this.save.ageMonths);
    const byYear = new Map<number, Save['feed']>();
    for (const entry of entries) {
      const year = birthYear + yearsAt(entry.month);
      const group = byYear.get(year) ?? [];
      group.push(entry);
      byYear.set(year, group);
    }
    const earlier = Object.entries(this.save.journal.earlier)
      .filter(([, group]) => filter === 'all' && (!query || group.glimpse.toLocaleLowerCase().includes(query)));
    const archived = new Map(earlier.map(([age, group]) => [birthYear + Number(age), group]));
    const years = [...new Set([...byYear.keys(), ...archived.keys()])].sort((a, b) => b - a);
    if (!years.length) this.list.append(element('p', 'career-summary', worldUi.log.empty));
    for (const year of years) {
      const group = byYear.get(year) ?? [];
      const section = element('section', 'log-year');
      section.append(element('h2', '', String(year)));
      for (const entry of group) {
        const row = element('article', 'log-entry');
        row.append(element('span', 'entry-date', 'Age ' + yearsAt(displayMonth(entry.month))), element('p', '', entry.text));
        if (entry.causes?.length) row.append(button(worldUi.log.why, () => showWhy(ui, entry.causes ?? []), 'why-button'));
        section.append(row);
      }
      const previous = archived.get(year);
      if (previous) {
        const excerpt = element('details', 'archived-note');
        excerpt.append(element('summary', '', `${previous.count} earlier ${previous.count === 1 ? 'entry' : 'entries'}`),
          element('p', '', previous.glimpse));
        section.append(excerpt);
      }
      this.list.append(section);
    }
  }
}
