import { describe as suite, expect, it } from 'vitest';
import { childhood, life, task05 } from '../src/config';
import { automaticChild, connections, doParent, enroll, giveCare, growLearning, manualMonths, sicknessChance, tickIllness } from '../src/childhood';
import { routineLines } from '../src/data/journal';
import { parentActivities } from '../src/data/childhood';
import { describe as line } from '../src/data/descriptions';
import { events } from '../src/data/events';
import { advanceMonth, createLife, readSave, resolveEvent, requiresEnding } from '../src/life';
import { answerQuiz, finishQuiz, loadGrade, questionsFor, quizResult, startQuiz } from '../src/quiz';
import { readBanks, validateBank } from '../scripts/check-questions.mjs';
import { mathBank, mathProblem } from '../scripts/math-questions.mjs';

suite('childhood progression', () => {
  it('advances automatically through the ten seeded milestones and hands over at three', () => {
    let save = createLife(1337, true);
    expect(automaticChild(save)).toBe(true);
    while (save.ageMonths < 36) {
      save = advanceMonth(save);
      while (save.pending.length) {
        const event = events.find((item) => item.id === save.pending[0])!;
        save = resolveEvent(save, event, event.choices ? 0 : undefined);
      }
    }
    expect(automaticChild(save)).toBe(false);
    expect(Object.keys(save.child.milestones)).toHaveLength(10);
    for (const [id, month] of Object.entries(save.child.milestones)) {
      const [min, max] = childhood.milestones[id as keyof typeof childhood.milestones];
      expect(month).toBeGreaterThanOrEqual(min);
      expect(month).toBeLessThanOrEqual(max);
    }
  });

  it('uses 1, 2 and 3 monthly manual steps without overshooting a transition', () => {
    const save = createLife(1, true);
    for (const [month, step] of [[36, 1], [47, 1], [48, 2], [71, 1], [72, 3], [119, 1], [120, 3]]) {
      save.ageMonths = month;
      expect(manualMonths(save)).toBe(step);
    }
    save.ageMonths = life.finalAge * life.monthsPerYear;
    expect(requiresEnding(save)).toBe(false);
    save.ageMonths = task05.maxAge * life.monthsPerYear;
    expect(requiresEnding(save)).toBe(true);
  });

  it('raises connection when playing with a parent and enforces cooldown', () => {
    const save = createLife(1337, true);
    save.ageMonths = 42;
    save.people[0].personality = 'loving';
    const story = parentActivities.find((item) => item.id === 'story')!;
    const next = doParent(save, save.people[0].id, story);
    expect(connections(next)).toBeGreaterThan(connections(save));
    expect(doParent(next, save.people[0].id, story)).toBe(next);
    expect(parentActivities.length).toBeGreaterThanOrEqual(40);
  });

  it('uses age-aware variants without repeating a recent line', () => {
    const save = createLife(1337, true);
    const lines = Array.from({ length: 13 }, () => line(save, 'test', [], 0, 'the loose button'));
    expect(new Set(lines).size).toBe(13);
    save.ageMonths = 90;
    expect(line(save, 'test', [], 0, 'the loose button')).not.toBe(lines[0]);
  });
});

suite('health and schooling', () => {
  it('raises illness risk with low health, tiredness and winter, then recovers through care', () => {
    const save = createLife(1, true);
    save.ageMonths = 42;
    const baseline = sicknessChance(save);
    save.ageMonths = 48;
    save.stats.health = 0.2;
    expect(sicknessChance(save)).toBeGreaterThan(baseline);
    tickIllness(save, 0, 0, 0);
    expect(save.child.sick?.remaining).toBe(2);
    const treated = giveCare(giveCare(giveCare(save, 0), 1), 2);
    expect(treated.child.sick).toBeUndefined();
    expect(routineLines.recover).toContain(treated.feed[0].text);
  });

  it('enrols at preschool, grows learning, and promotes at kindergarten', () => {
    const save = createLife(3, true);
    save.ageMonths = 47;
    enroll(save);
    expect(save.child.school).toBeUndefined();
    save.ageMonths++;
    enroll(save);
    const school = save.child.school!;
    expect(school.grade).toBe(-1);
    expect(school.teacher).toBeDefined();
    const start = school.levels.Math;
    growLearning(save);
    expect(school.levels.Math).toBeGreaterThan(start);
    save.ageMonths = 60;
    growLearning(save);
    expect(school.grade).toBe(0);
    expect(save.feed.some((entry) => entry.text.includes('report card'))).toBe(true);
  });

  it('records repeated care with a different line while the earlier one is recent', () => {
    const save = createLife(1, true);
    save.ageMonths = 48;
    tickIllness(save, 0, 0, 0);
    const first = giveCare(save, 3);
    const second = giveCare(first, 3);
    const warmLines = second.feed.filter((entry) => entry.text.includes('warm cup'));
    expect(warmLines).toHaveLength(2);
    expect(warmLines[0].text).not.toBe(warmLines[1].text);
  });

  it('scores five answers, stores the learning gain and reserves recent questions', async () => {
    let save = createLife(3, true);
    save.ageMonths = 60;
    enroll(save);
    const bank = await loadGrade(0);
    save = startQuiz(save, 'Math', bank);
    expect(save.child.attempt?.ids).toHaveLength(5);
    const first = save.child.attempt!.ids;
    for (const question of questionsFor(first, bank)) save = answerQuiz(save, question.correctIndex);
    expect(quizResult(save, bank)?.score).toBe(5);
    const done = finishQuiz(save, bank);
    expect(done.child.school!.levels.Math).toBeGreaterThan(save.child.school!.levels.Math);
    expect(startQuiz(done, 'Math', bank).child.attempt?.ids.some((id) => first.includes(id))).toBe(false);
  });

  it('accounts for a homeschool teacher being away that month', () => {
    const home = createLife(11, true);
    home.ageMonths = 48;
    enroll(home);
    home.child.school!.mode = 'home';
    home.child.school!.teacher = home.people[0].id;
    const away = structuredClone(home);
    away.child.parentAway = away.ageMonths;
    growLearning(home);
    growLearning(away);
    expect(home.child.school!.levels.Math - away.child.school!.levels.Math).toBeCloseTo(childhood.school.homeschoolAbsence);
  });

  it('migrates a version-two save without dropping its age or keep-playing state', () => {
    const old = createLife(2, false);
    old.ageMonths = 87;
    old.flags.keepPlaying = true;
    const { child: _, journal: __, baby: ___, ...legacy } = old;
    legacy.version = 2;
    const saved = readSave({ getItem: () => JSON.stringify(legacy), setItem: () => {} })!;
    expect(saved.version).toBe(life.version);
    expect(saved.ageMonths).toBe(87);
    expect(saved.flags.keepPlaying).toBe(true);
    expect(saved.child.quizHistory).toEqual([]);
  });
});

suite('question bank', () => {
  it('validates all 30 banks and rejects duplicate options and invalid correct indexes', () => {
    const banks = readBanks();
    expect(banks).toHaveLength(30);
    expect(validateBank(banks).errors).toEqual([]);
    const malformed = structuredClone(banks[0]);
    malformed.questions[0].options = ['same', 'same', 'x', 'y'];
    malformed.questions[0].correctIndex = 6;
    expect(validateBank([malformed]).errors).toHaveLength(2);
  });

  it('computes math answers and keeps the correct index on the computed answer', () => {
    expect(mathProblem('count', 3, 0)[1]).toBe(5);
    expect(mathProblem('fractionMix', 4, 5)[1]).toBe(9);
    expect(mathProblem('divide', 0, 5)[1]).toBe(62);
    expect(mathProblem('perimeter', 0, 4)[1]).toBe(104);
    for (let grade = 0; grade <= 5; grade++) {
      for (const question of mathBank(grade).filter((question) => !question.id.endsWith('hand'))) {
        const [, , kind, n] = question.id.split('-');
        expect(question.options[question.correctIndex]).toBe(String(mathProblem(kind, Number(n), grade)[1]));
      }
    }
  });
});
