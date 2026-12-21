import { childhood, clamp, task05 } from './config';
import { schoolPride, type Subject } from './childhood';
import { changeStats, record, roll, yearsAt, type Save } from './life';
import { schoolCopy } from './data/childhood';

export type Question = {
  id: string; grade: number; subject: Subject; prompt: string; options: string[];
  correctIndex: number; explanation: string; difficulty: 'easy' | 'medium' | 'hard';
};

const banks = import.meta.glob<{ default: Question[] }>('./data/questions/*.json');
const loaded = new Map<number, Promise<Question[]>>();

export function loadGrade(grade: number) {
  if (grade < 0 || grade > task05.quizMaxGrade) return Promise.resolve([]);
  let questions = loaded.get(grade);
  if (!questions) {
    questions = Promise.all(Object.entries(banks).filter(([path]) => path.endsWith('-' + grade + '.json'))
      .map(([, load]) => load())).then((modules) => modules.flatMap((module) => module.default));
    loaded.set(grade, questions);
  }
  return questions;
}
const levels = ['easy', 'medium', 'hard'] as const;
const rules = childhood.school.quiz;

export const questionsFor = (ids: readonly string[], bank: readonly Question[]) => ids.map((id) => bank.find((question) => question.id === id)!);
const available = (save: Save, subject: Subject, bank: readonly Question[]) => bank.filter((question) =>
  question.grade === save.child.school?.grade && question.subject === subject && !save.child.quizHistory.includes(question.id));

export function quizLock(save: Save, subject: Subject, bank: readonly Question[]) {
  if ((save.child.school?.grade ?? -1) < 0) return 'Starts in kindergarten';
  if (save.child.attempt) return 'Finish current quiz';
  if (save.child.study.month === save.ageMonths && save.child.study.count >= rules.limit) return 'Monthly study limit reached';
  const adult = yearsAt(save.ageMonths) >= task05.planner.unlockAge;
  if (adult ? save.actionPoints.study < task05.planner.actionPointCost : save.stats.energy < rules.cost) return adult ? 'More time needed' : 'Low energy';
  if (available(save, subject, bank).length < rules.count) return 'Try another subject to see new questions';
  return '';
}

export function startQuiz(save: Save, subject: Subject, bank: readonly Question[]): Save {
  if (quizLock(save, subject, bank)) return save;
  const next = structuredClone(save);
  const recent = next.child.quizScores[subject];
  const preferred = recent === undefined ? 1 : recent >= rules.advanced ? 2 : recent < rules.easy ? 0 : 1;
  const ordered = available(save, subject, bank).map((question) => ({
    question, distance: Math.abs(levels.indexOf(question.difficulty) - preferred), roll: roll(next),
  })).sort((a, b) => a.distance - b.distance || a.roll - b.roll);
  const ids = ordered.slice(0, rules.count).map(({ question }) => question.id);
  next.child.quizHistory = [...next.child.quizHistory, ...ids].slice(-rules.history);
  next.child.study = { month: next.ageMonths, count: (next.child.study.month === next.ageMonths ? next.child.study.count : 0) + 1 };
  next.child.attempt = { grade: next.child.school!.grade, subject, month: next.ageMonths, ids, answers: [] };
  const adult = yearsAt(next.ageMonths) >= task05.planner.unlockAge;
  if (adult) {
    next.actionPoints.study = Math.max(0, next.actionPoints.study - task05.planner.actionPointCost);
    next.pendingCauses = [...new Set([...next.pendingCauses, 'planned_study_time'])].slice(0, 3);
  }
  next.stats = changeStats(next.stats, { energy: adult ? 0 : -rules.cost });
  return next;
}

export function answerQuiz(save: Save, option: number): Save {
  const attempt = save.child.attempt;
  if (!attempt || !Number.isInteger(option) || option < 0 || option >= rules.options || attempt.answers.length >= attempt.ids.length) return save;
  const next = structuredClone(save);
  next.child.attempt!.answers.push(option);
  return next;
}

export function quizResult(save: Save, bank: readonly Question[]) {
  const attempt = save.child.attempt;
  if (!attempt || attempt.answers.length !== attempt.ids.length || !save.child.school) return;
  const items = questionsFor(attempt.ids, bank);
  if (items.some((item) => !item)) return;
  const score = items.filter((item, index) => item.correctIndex === attempt.answers[index]).length;
  const weighted = items.reduce((sum, item, index) => sum + (item.correctIndex === attempt.answers[index]
    ? rules.difficulty[levels.indexOf(item.difficulty)] : 0), 0);
  const value = (rules.base + rules.gain * weighted / items.length) * (save.child.sick ? rules.illness : 1)
    * (save.stats.energy < rules.lowEnergy ? rules.tired : 1);
  const level = save.child.school.levels[attempt.subject];
  return { score, total: items.length, gain: clamp(level + value) - level, subject: attempt.subject };
}

export function finishQuiz(save: Save, bank: readonly Question[]): Save {
  const result = quizResult(save, bank);
  if (!result) return save;
  const next = structuredClone(save);
  const ratio = result.score / result.total;
  next.child.school!.levels[result.subject] += result.gain;
  next.child.quizScores[result.subject] = ratio;
  delete next.child.attempt;
  record(next, schoolCopy.quiz(result.subject, result.score, result.total));
  if (ratio >= rules.pride) {
    next.stats = changeStats(next.stats, rules.reward);
    schoolPride(next);
  }
  return next;
}
