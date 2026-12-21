import { expect, test } from 'vitest';
import { task04 } from '../src/config';
import { simulateJournal, validateText } from '../src/textCheck';

test('text data meets variety minimums and has no duplicate or near-duplicate lines', () => {
  const result = validateText();
  console.log(result.events + ' events, ' + result.observations.join('/') + ' childhood and ' + result.teenObservations.join('/') + ' teen quiet observations by age band, ' + result.teenEvents + ' teen events, ' + result.babyActions + ' baby actions');
  expect(result.errors).toEqual([]);
});

test('ten simulated lives stay below the journal repetition target', () => {
  const stats = simulateJournal();
  console.log(stats.repeats + ' repeated lines out of ' + stats.lines + ' across ' + stats.lives + ' lives (' + stats.percent.toFixed(2) + '%)');
  expect(stats.percent).toBeLessThan(task04.text.maxRepeatPercent);
}, 15000);
