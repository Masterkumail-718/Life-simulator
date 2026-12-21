import { describe, expect, test } from 'vitest';
import { childhood, life, task04 } from '../src/config';
import { babyAction, chooseMoment, momentDelay, momentRemaining, openMoment } from '../src/baby';
import { campusStatus, doCampus, friendshipChance, syncCampus } from '../src/campus';
import { enroll } from '../src/childhood';
import { schoolActions } from '../src/data/campus';
import { events } from '../src/data/events';
import { advanceMonth, createLife, record, resolveEvent, selectEvents } from '../src/life';
import { chooseLine, expandAtoms } from '../src/journal';
import { Lives } from '../src/lives';
import { setPaid } from '../src/entitlements';

function memory() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
    removeItem: (key: string) => { data.delete(key); },
  };
}

describe('baby moments', () => {
  test('uses the configured timing, respects manual cooldown and stops age advancing while a card awaits an answer', () => {
    const normal = task04.baby.frequency.Normal;
    expect(momentDelay('Normal', 0)).toBe(normal[0]);
    expect(momentDelay('Normal', 1)).toBe(normal[1]);
    expect(momentDelay('Off', 0.5)).toBeUndefined();
    const save = createLife(42, true);
    save.ageMonths = 19;
    const open = openMoment(save, 10000, true);
    expect(open.baby.card?.ids.length).toBeGreaterThanOrEqual(2);
    expect(open.baby.card?.ids.every((id) => babyAction(id)?.band === 5)).toBe(true);
    expect(advanceMonth(open)).toBe(open);
    expect(momentRemaining(open.baby.card!, 11000)).toBe(task04.baby.responseMs - 1000);
    expect(momentRemaining(open.baby.card!, 99000)).toBe(0);
    const next = chooseMoment(open);
    expect(next.feed.length).toBeGreaterThan(save.feed.length);
    expect(next.baby.card).toBeUndefined();
    expect(openMoment(next, 10001, true)).toBe(next);
  });

  test('applies a chosen outcome and makes a reproducible temperament-weighted auto-pick', () => {
    const original = createLife(22, true);
    const opened = openMoment(original, 10000);
    const chosen = chooseMoment(opened, opened.baby.card!.ids[0]);
    expect(chosen.stats).not.toEqual(original.stats);
    expect(chosen.ageMonths).toBe(original.ageMonths);
    expect(chooseMoment(opened)).toEqual(chooseMoment(opened));
    expect(chooseMoment(opened, 'unknown')).toBe(opened);
  });
});

describe('school life', () => {
  function enrolled() {
    const save = createLife(1337, true);
    save.ageMonths = 6 * life.monthsPerYear;
    enroll(save);
    save.child.school!.mode = 'school';
    if (!save.child.school!.campus!.classmates.some((id) => id.startsWith('school-peer'))) {
      save.child.school!.campus = undefined;
      syncCampus(save);
    }
    return save;
  }

  test('classmates can respond warmly or decline, and some will never click', () => {
    const save = enrolled();
    const classmate = save.people.find((person) => person.id === save.child.school!.campus!.classmates[0])!;
    classmate.schoolSocial!.never = true;
    expect(friendshipChance(save, classmate)).toBe(0);
    classmate.schoolSocial!.never = false;
    const chance = friendshipChance(save, classmate);
    expect(chance).toBeGreaterThan(0);
    expect(chance).toBeLessThan(1);
    const action = schoolActions.find((action) => action.id === 'talk')!;
    const all = Array.from({ length: 30 }, (_, randomIndex) =>
      doCampus({ ...save, randomIndex }, action, classmate.id).people.find((person) => person.id === classmate.id)!.closeness);
    expect(Math.max(...all)).toBeGreaterThan(Math.min(...all));
  });

  test('teacher interaction raises closeness and the next school year brings a different teacher and new classmates', () => {
    const save = enrolled();
    const school = save.child.school!;
    const teacher = save.people.find((person) => person.id === school.teacher)!;
    expect(campusStatus(save, teacher)).toBe('Stranger');
    const help = schoolActions.find((action) => action.id === 'ask')!;
    const next = doCampus(save, help, teacher.id);
    const taught = next.people.find((person) => person.id === teacher.id)!;
    expect(taught.closeness).toBeGreaterThan(teacher.closeness);
    expect(campusStatus(next, taught)).toBe('Student');
    expect(doCampus(next, help, teacher.id)).toBe(next);
    next.ageMonths += life.monthsPerYear;
    syncCampus(next);
    expect(next.child.school!.teacher).not.toBe(teacher.id);
    expect(next.child.school!.campus!.classmates.length).toBeGreaterThanOrEqual(task04.school.minimum);
    expect(next.child.school!.campus!.classmates.some((id) => !school.campus!.classmates.includes(id))).toBe(true);
  });
});

describe('journal', () => {
  test('assembles atoms and prefers an unseen line over an earlier one', () => {
    const save = createLife(20, false);
    const lines = expandAtoms(['You see {detail}.','You notice {detail}.'], ['a bead']);
    expect(lines).toEqual(['You see a bead.', 'You notice a bead.']);
    record(save, lines[0]);
    expect(chooseLine(save, lines, 0)).toBe(lines[1]);
    record(save, lines[0]);
    expect(save.feed.filter((entry) => entry.text === lines[0])).toHaveLength(1);
    for (let i = 0; i < task04.text.feed + 10; i++) record(save, 'Journal entry ' + i);
    expect(save.feed.length).toBe(task04.text.feed);
    expect(save.journal.archived).toBeGreaterThan(0);
  });

  test('a lost toy is followed by a search and a find, and recently seen events are excluded', () => {
    const save = createLife(20, false);
    save.ageMonths = 40;
    save.pending = ['lostToy'];
    const lost = events.find((event) => event.id === 'lostToy')!;
    let next = resolveEvent(save, lost, 0);
    expect(next.journal.chain[0].id).toBe('toySearch');
    next = advanceMonth(next);
    expect(next.pending[0]).toBe('toySearch');
    while (next.pending.length) {
      const event = events.find((item) => item.id === next.pending[0])!;
      next = resolveEvent(next, event, event.choices ? 0 : undefined);
    }
    expect(advanceMonth(next).pending[0]).toBe('toyFound');
    expect(selectEvents(next, 100, Array(100).fill(0)).includes('lostToy')).toBe(false);
  });
});

describe('multiple lives', () => {
  test('uses the paid ten-life cap, opens a slot after deletion and keeps saves separate across instances', () => {
    setPaid(true);
    const disk = memory();
    const first = new Lives(() => disk, () => 100);
    for (let i = 0; i < task04.saves.limit; i++) expect(first.create(createLife(i, true))).toBeDefined();
    expect(first.create(createLife(100, true))).toBeUndefined();
    const a = first.load('life-1')!;
    a.ageMonths = 41;
    first.save('life-1', a);
    first.writeSettings({ frequency: 'Rarely', autoplay: true });
    first.remove('life-2');
    expect(first.create(createLife(101, true))?.id).toBe('life-2');
    const reopened = new Lives(() => disk);
    expect(reopened.load('life-1')?.ageMonths).toBe(41);
    expect(reopened.load('life-2')?.seed).toBe(101);
    expect(reopened.load('life-3')?.ageMonths).toBe(0);
    expect(reopened.settings.frequency).toBe('Rarely');
    expect(reopened.settings.autoplay).toBe(true);
    setPaid(false);
  });

  test('migrates one old save into slot one and does not recreate it after deletion', () => {
    const disk = memory();
    const original = createLife(24, false);
    const { baby: _, journal: __, ...old } = original;
    const entries = Array.from({ length: task04.text.feed + 7 }, (_, i) => ({ month: 24, text: 'Old entry ' + i }));
    const { child: ____, ...withoutChild } = old;
    disk.setItem(life.storage, JSON.stringify({ ...withoutChild, version: 2, ageMonths: 40, feed: entries }));
    const lives = new Lives(() => disk);
    expect(lives.list().map((slot) => slot.id)).toEqual(['life-1']);
    expect(lives.load('life-1')?.ageMonths).toBe(40);
    expect(lives.load('life-1')?.feed).toHaveLength(task04.text.feed);
    expect(lives.load('life-1')?.journal.earlier[2].count).toBe(7);
    expect(lives.settings.sound).toBe(false);
    lives.remove('life-1');
    expect(new Lives(() => disk).size).toBe(0);
  });

  test('keeps a quota-limited active life in memory and can recover when space is freed', () => {
    const disk = memory();
    let quota = false;
    const access = { ...disk, setItem: (key: string, value: string) => {
      if (quota) throw new DOMException('Full', 'QuotaExceededError');
      disk.setItem(key, value);
    } };
    const lives = new Lives(() => access);
    lives.create(createLife(1, true));
    lives.create(createLife(2, true));
    const current = lives.load('life-2')!;
    quota = true;
    lives.save('life-2', { ...current, ageMonths: 11 });
    expect(lives.fault).toBe('quota');
    expect(lives.list().find((slot) => slot.id === 'life-2')?.save.ageMonths).toBe(11);
    quota = false;
    lives.remove('life-1');
    expect(new Lives(() => disk).load('life-2')?.ageMonths).toBe(11);
    expect(lives.fault).toBeUndefined();
  });
});
