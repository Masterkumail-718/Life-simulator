import { describe, expect, it } from 'vitest';
import { life } from '../src/config';
import { activities } from '../src/data/activities';
import { events } from '../src/data/events';
import { socialActions } from '../src/data/family';
import { advanceMonth, changeStats, createLife, doActivity, endingMonth, interact, readSave, requiresEnding, resolveEvent, saveLife, selectEvents } from '../src/life';

describe('monthly life simulation', () => {
  it('advances one month, refills energy and records birthdays without mutating the previous state', () => {
    const save = createLife(42, true);
    save.ageMonths = life.monthsPerYear - 1;
    save.stats.energy = 0.1;
    const next = advanceMonth(save);
    expect(next.ageMonths).toBe(life.monthsPerYear);
    expect(next.stats.energy).toBeGreaterThan(save.stats.energy);
    expect(next.feed.some((entry) => entry.text === 'You turned 1.')).toBe(true);
    expect(save.ageMonths).toBe(life.monthsPerYear - 1);
  });

  it('pauses at age five and allows another month after choosing to keep playing', () => {
    const save = createLife(43, true);
    save.ageMonths = endingMonth;
    expect(requiresEnding(save)).toBe(true);
    expect(advanceMonth(save)).toBe(save);
    save.flags.keepPlaying = true;
    expect(advanceMonth(save).ageMonths).toBe(endingMonth + 1);
  });

  it('clamps changed stats at both ends', () => {
    expect(changeStats(life.initial, { health: 1, energy: -1 })).toEqual({
      ...life.initial, health: 1, energy: 0,
    });
  });

  it('applies relationship neglect after the grace period and prevents the same action from being spammed', () => {
    const save = createLife(50, true);
    const person = save.people[0];
    save.ageMonths = 3 * life.monthsPerYear + life.neglectGrace;
    const next = advanceMonth(save);
    expect(next.people[0].closeness).toBeCloseTo(person.closeness - life.relationshipDecay);
    const cuddle = socialActions.find((item) => item.id === 'cuddle')!;
    const caredFor = interact(save, person.id, cuddle);
    expect(caredFor.people[0].closeness).toBeGreaterThan(person.closeness);
    expect(interact(caredFor, person.id, cuddle)).toBe(caredFor);
    expect(advanceMonth(caredFor).people[0].closeness).toBe(caredFor.people[0].closeness);
  });

  it('selects weighted, eligible events once per month and keeps choices pending until resolved', () => {
    const save = createLife(60, true);
    expect(selectEvents(save, 2, [0, 0])).toEqual(['late', 'tired']);
    save.ageMonths = life.monthsPerYear;
    const selected = selectEvents(save, 2, [0, 0]);
    expect(selected).not.toContain('visitor');
    expect(selectEvents(save, 2, [0, 0])[0]).toBe('rain');
    expect(new Set(selected).size).toBe(2);
    save.pending = ['lostToy'];
    const event = events.find((item) => item.id === 'lostToy')!;
    expect(advanceMonth(save)).toBe(save);
    expect(resolveEvent(save, event)).toBe(save);
    const next = resolveEvent(save, event, 0);
    expect(next.pending).toEqual([]);
    expect(next.journal.chain[0]?.id).toBe('toySearch');
  });

  it('awards the First Rain boost once and uses the familiar-rain entry on repeat', () => {
    const save = createLife(70, true);
    save.pending = ['rain'];
    const rain = events.find((item) => item.id === 'rain')!;
    const first = resolveEvent(save, rain);
    expect(first.flags.firstRain).toBe(true);
    expect(first.stats.happiness - save.stats.happiness).toBeCloseTo(life.events.rain.changes.happiness);
    const later = resolveEvent({ ...first, pending: ['rain'] }, rain);
    expect(later.feed[0].text).toContain('familiar drops');
  });

  it('lets resting restore energy without spending a month', () => {
    const save = createLife(71, false);
    save.stats.energy = 0;
    const nap = activities.find((activity) => activity.id === 'nap')!;
    const rested = doActivity(save, nap);
    expect(rested.stats.energy).toBeGreaterThan(0);
    expect(rested.ageMonths).toBe(save.ageMonths);
  });
});

describe('save storage', () => {
  const memoryStorage = () => {
    const data = new Map<string, string>();
    return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
  };

  it('round trips pending events and tolerates invalid or disabled storage', () => {
    const storage = memoryStorage();
    const save = createLife(80, false);
    save.pending = ['rain'];
    expect(readSave(storage)).toBeUndefined();
    saveLife(save, storage);
    expect(readSave(storage)).toEqual(save);
    storage.setItem(life.storage, '{bad');
    expect(readSave(storage)).toBeUndefined();
    const disabled = { getItem() { throw Error('disabled'); }, setItem() { throw Error('disabled'); } };
    expect(readSave(disabled)).toBeUndefined();
    expect(() => saveLife(save, disabled)).not.toThrow();
  });

  it('migrates the earlier moments save and preserves its rain flag', () => {
    const storage = memoryStorage();
    storage.setItem(life.storage, JSON.stringify({
      version: 1, seed: 6, age: 2, momentsLeft: 4, temperament: 'calm', mind: 'typical',
      stats: { happiness: 0.71, energy: 0.4, curiosity: 0.52, bond: 0.45 },
      memories: [{ id: 'first-rain' }], settings: { sound: false },
    }));
    const migrated = readSave(storage)!;
    expect(migrated.ageMonths).toBe(30);
    expect(migrated.flags.firstRain).toBe(true);
    expect(migrated.people[0].closeness).toBe(0.45);
    expect(migrated.settings.sound).toBe(false);
  });
});
