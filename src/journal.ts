import { childhood, life, task04, task05 } from './config';
import type { Save } from './life';
import { tokens } from './data/descriptions';
import { eventOpeners, favouriteThings, quietDetails, quietOpeners, techObservations, worldObservations } from './data/journal';
import { cityForCountry, festivalName, foodForCountry, languageName } from './data/culture';
import { teenQuietBands } from './data/teen';

export type Journal = {
  used: string[];
  archived: number;
  earlier: Record<string, { count: number; glimpse: string }>;
  repeats: number;
  total: number;
  events: Record<string, number>;
  chain: { id: string; month: number }[];
  favourites: { year: number; toy?: string; food?: string; song?: string };
};
export const freshJournal = (): Journal => ({
  used: [], archived: 0, earlier: {}, repeats: 0, total: 0, events: {}, chain: [], favourites: { year: -1 },
});

export function lineId(line: string) {
  let hash = 0x811c9dc5;
  for (const char of line.normalize('NFC').trim().toLowerCase()) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193);
  return (hash >>> 0).toString(36);
}

import {tags} from './data/legacy';
import {legacy as legacyConfig} from './config';
import {categoryFor} from './data/interface';
export function appendLine(save: Save, text: string, id = lineId(text), causes: string[] = []) {
  const recent = save.feed.slice(0, task04.text.recent);
  if (recent.some((entry) => (entry.id ?? lineId(entry.text)) === id || entry.text === text)) return false;
  if (save.journal.used.includes(id)) save.journal.repeats++;
  else {
    save.journal.used.push(id);
    if (save.journal.used.length > task04.text.used) save.journal.used.shift();
  }
  save.journal.total++;
  const milestone=causes.find(key=>Object.hasOwn(tags,key));
  if(milestone&&save.legacy&&!(milestone==='job'&&save.legacy.firstJob)){
   if(milestone==='job')save.legacy.firstJob=true;
   save.legacy.timeline.push({month:save.ageMonths,text,tag:tags[milestone]});
   if(save.legacy.timeline.length>legacyConfig.history)save.legacy.timeline.splice(1,1);
  }
  save.feed.unshift({ ...{category:categoryFor(causes)}, month: save.ageMonths, text, id, ...(causes.length ? { causes: [...new Set(causes)].slice(0, 3).map((cause) => ({ id: cause })) } : {}) });
  if (save.feed.length > task04.text.feed) archiveLines(save.journal, save.feed.splice(task04.text.feed));
  return true;
}

export function archiveLines(journal: Journal, entries: Save['feed']) {
  for (const entry of entries) {
    const age = Math.min(task05.dataAgeCap, Math.floor(entry.month / life.monthsPerYear));
    const group = journal.earlier[age] ??= { count: 0, glimpse: entry.text };
    group.count++;
    journal.archived++;
  }
}

export function ageBand(month: number) {
  return childhood.bands.filter((age) => month >= age * life.monthsPerYear).length - 1;
}

export function expandAtoms(openers: readonly string[], details: readonly string[]) {
  return details.flatMap((detail) => openers.map((opening) => opening.replace('{detail}', detail)));
}

export const quietBands = quietDetails.map((details) => expandAtoms(quietOpeners, details));
export const eventVariants = (detail: string) => expandAtoms(eventOpeners, [detail]);

export function chooseLine(save: Save, options: readonly string[], roll: number, extra: Record<string, string> = {}, allowRepeat = true) {
  const recent = new Set(save.feed.slice(0, task04.text.recent).map((entry) => entry.id ?? lineId(entry.text)));
  const used = new Set(save.journal.used);
  const candidates = options.map((text) => contextualize(save, text, extra))
    .map((text) => ({ text, id: lineId(text) })).filter((item) => !recent.has(item.id));
  const newLines = candidates.filter((item) => !used.has(item.id));
  const pool = newLines.length || !allowRepeat ? newLines : candidates;
  return pool[Math.floor(roll * pool.length)]?.text;
}

export function contextualize(save: Save, text: string, extra: Record<string, string> = {}) {
  if (!text.includes('{')) return text;
  const year = save.ageMonths % life.monthsPerYear;
  const seasons = ['winter', 'spring', 'summer', 'autumn'];
  const days = ['morning', 'afternoon', 'dusk', 'night'];
  const data: Record<string, string> = {
    season: seasons[Math.floor(year / (life.monthsPerYear / seasons.length))],
    weather: save.child.weather?.month === save.ageMonths ? save.child.weather.kind : 'clear air',
    time: days[save.ageMonths % days.length],
    comfort: save.child.sick ? 'your rest blanket' : 'the rug by the window',
    habit: { calm: 'after waiting a little', curious: 'after taking a closer look', spirited: 'after running back for a look' }[save.temperament],
    toy: save.journal.favourites.toy ?? favouriteThings.toy[0],
    food: text.includes('{food}') ? save.favoriteFood ?? foodForCountry(save.country.id, (save.seed % 1000) / 1000) : '',
    song: save.journal.favourites.song ?? favouriteThings.song[0],
    festival: text.includes('{festival}') ? festivalName(save.country.festivals.at(-1) ?? 'new_year') : '',
    language: text.includes('{language}') ? languageName(save.languages[0]?.id ?? 'en') : '',
    currency: save.country.currency.symbol,
    city: cityForCountry(save.country.id),
    ...extra,
  };
  return tokens(save, text.replace(/\{(\w+)\}/g, (whole, key: string) => data[key] ?? whole));
}

export function updateFavourites(save: Save, random: () => number) {
  const year = Math.floor(save.ageMonths / life.monthsPerYear);
  if (save.journal.favourites.year === year) return;
  const favourites: Journal['favourites'] = { year };
  const categories = Object.keys(favouriteThings) as (keyof typeof favouriteThings)[];
  const count = task04.text.favouriteMin + Math.floor(random() * (task04.text.favouriteMax - task04.text.favouriteMin + 1));
  for (let i = 0; i < count; i++) {
    const [type] = categories.splice(Math.floor(random() * categories.length), 1);
    favourites[type] = favouriteThings[type][Math.floor(random() * favouriteThings[type].length)];
  }
  save.journal.favourites = favourites;
}

export function quietLine(save: Save, value: number) {
  const age = Math.floor(save.ageMonths / life.monthsPerYear);
  const teenBand = age >= 16 ? 2 : age >= 13 ? 1 : age >= 10 ? 0 : -1;
  const lines = [
    ...(teenBand >= 0 ? teenQuietBands[teenBand] : quietBands[ageBand(save.ageMonths)]),
    ...worldObservations,
    ...(age >= 4 ? save.world.techEras.flatMap((id) => techObservations[id] ? [techObservations[id]] : []) : []),
    'You recognise {song} in the {time}.',
    'You put {toy} beside {comfort} so it will be there later.',
    'You see the {season} light reach farther onto the floor.',
    'Outside, you notice {weather} {habit}.',
  ];
  const line = chooseLine(save, lines, value);
  if (line && appendLine(save, line, undefined, save.pendingCauses)) save.pendingCauses = [];
}

export function appeared(save: Save, id: string, month = save.ageMonths) {
  const last = save.journal.events[id];
  return last !== undefined && month - last < task04.text.eventGap;
}

export function queueNext(save: Save, event: string) {
  const follow = event === 'lostToy' ? 'toySearch' : event === 'toySearch' ? 'toyFound' : undefined;
  if (follow) save.journal.chain.push({ id: follow, month: save.ageMonths + task04.text.chainDelay });
}
