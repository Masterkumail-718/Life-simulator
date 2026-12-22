import { life, task04 } from './config';
import { activities } from './data/activities';
import { parentActivities, schoolCopy } from './data/childhood';
import { teenEvents, teenQuietBands } from './data/teen';
import { babyActions, babyBands, babyOutcomes } from './data/baby';
import { campusArrivalLines, schoolActions } from './data/campus';
import { events } from './data/events';
import { eventOpeners, quietDetails, quietOpeners, routineLines } from './data/journal';
import { automaticChild, autoplayActivity } from './childhood';
import { chooseMoment, openMoment } from './baby';
import { campusLines, campusLock, doCampus } from './campus';
import { activityLock, advanceMonth, createLife, doActivity, resolveEvent } from './life';
import { eventVariants, expandAtoms, quietBands } from './journal';

const normalized = (line: string) => line.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
const grams = (line: string) => {
  const text = normalized(line);
  return new Set(Array.from({ length: Math.max(1, text.length - 3) }, (_, index) => text.slice(index, index + 4)));
};

export function validateText() {
  const errors: string[] = [];
  const limits = task04.text;
  function check(lines: readonly string[], label: string, similar = true) {
    const seen = new Map<string, { line: string; parts: Set<string> }>();
    for (const line of lines) {
      const key = normalized(line);
      if (!key) errors.push(label + ' has an empty line');
      if (seen.has(key)) { errors.push(label + ' duplicates “' + line + '”'); continue; }
      const current = grams(line);
      if (similar) {
        for (const other of seen.values()) {
          const match = [...current].filter((part) => other.parts.has(part)).length;
          const score = match / (current.size + other.parts.size - match);
          if (score >= limits.similarity) errors.push(label + ' has closely matching lines: “' + line + '” / “' + other.line + '”');
        }
      }
      seen.set(key, { line, parts: current });
    }
  }

  check([...quietOpeners, ...eventOpeners, ...babyOutcomes], 'Openings');
  check([...quietDetails.flat(), ...babyActions.map(action => action.detail), ...schoolActions.map(action => action.detail),
    ...events.flatMap(event => [event.detail ?? event.text, ...event.choices?.map(choice => choice.detail ?? choice.text) ?? []])], 'Authored details');
  check(parentActivities.map((item) => item.detail), 'Parent details');
  check(Object.values(routineLines).flat(), 'Recurring journal lines');
  check(schoolCopy.tutor, 'Tutor lines');
  check(campusArrivalLines, 'Campus arrival lines');
  check(activities.flatMap((item) => [...item.texts, ...item.discovery ? [item.discovery] : []]), 'Activity copy');
  check(events.flatMap((event) => [event.text, ...event.choices?.map((choice) => choice.text) ?? []]), 'Event card and choice copy');
  check(quietBands.flat(), 'Quiet observations', false);
  quietBands.forEach((lines, band) => {
    if (lines.length < limits.quietMinimum) errors.push('Quiet age band ' + band + ' is under the minimum');
    check(lines, 'Quiet age band ' + band);
  });
  teenQuietBands.forEach((lines, band) => {
    if (lines.length < limits.quietMinimum) errors.push('Teen quiet age band ' + band + ' is under the minimum');
    check(lines, 'Teen quiet age band ' + band);
  });
  if (teenEvents.length < 25) errors.push('Only ' + teenEvents.length + ' teen events');
  babyBands.forEach((actions, band) => {
    if (actions.length < task04.baby.minimumActions) errors.push('Baby age band ' + band + ' is short on actions');
    check(actions.map(([label]) => label), 'Baby labels ' + band);
  });
  const ids = new Set<string>();
  const eventLines: string[] = [];
  for (const event of events) {
    if (ids.has(event.id)) errors.push('Duplicate event ID ' + event.id);
    ids.add(event.id);
    if (event.arrivalVariants) {
      if (event.arrivalVariants.length < limits.variantMinimum) errors.push('Not enough arrival variants for ' + event.id);
      check(event.arrivalVariants, 'Arrival variants for ' + event.id);
    }
    if (event.festivalId) {
      if (event.ageVariants?.length !== 4 || event.ageVariants.some((band) => band.length < 4)) errors.push('Missing festival age variants for ' + event.id);
      for (const band of event.ageVariants ?? []) check(band, 'Festival lines for ' + event.id);
    }
    for (const item of [event, ...event.choices ?? []]) {
      const lines = eventVariants(item.detail ?? item.text);
      if (lines.length < limits.variantMinimum) errors.push('Not enough variants for ' + event.id);
      check(lines, 'Variants for ' + event.id);
      eventLines.push(...lines);
    }
  }
  if (ids.size < limits.eventMinimum) errors.push('Only ' + ids.size + ' events');
  check(eventLines, 'Event output', false);
  check(babyActions.flatMap((action) => expandAtoms(babyOutcomes, [action.detail])), 'Baby outcomes', false);
  for (const action of schoolActions) {
    for (let band = 0; band < quietBands.length; band++) {
      const lines = campusLines(action, band);
      if (lines.length < task04.school.minimumActionVariants) errors.push('Not enough variants for ' + action.id);
      check(lines, 'School ' + action.id + ' age band ' + band);
    }
  }
  return { errors, events: ids.size, observations: quietBands.map((band) => band.length), teenObservations: teenQuietBands.map((band) => band.length), teenEvents: teenEvents.length, babyActions: babyActions.length };
}

export function simulateJournal() {
  let repeats = 0, lines = 0;
  for (let seed = 1; seed <= task04.text.debugLives; seed++) {
    let save = createLife(seed, false);
    for (let month = 0; month < life.finalAge * life.monthsPerYear; month++) {
      if (automaticChild(save)) {
        save = chooseMoment(openMoment(save, month * task04.baby.responseMs));
      } else {
        const action = autoplayActivity(save, activities.filter((activity) => !activityLock(save, activity)));
        if (action) save = doActivity(save, action);
        const school = save.child.school;
        const target = save.people.find((person) => person.id === school?.campus?.classmates[month % (school?.campus?.classmates.length || 1)]);
        const candidates = schoolActions.filter((activity) => activity.target === 'peer' && !campusLock(save, activity, target));
        const campusAction = candidates[month % candidates.length];
        if (campusAction) save = doCampus(save, campusAction, target?.id);
      }
      save = advanceMonth(save);
      while (save.pending.length) {
        const event = events.find((item) => item.id === save.pending[0])!;
        save = resolveEvent(save, event, event.choices ? month % event.choices.length : undefined);
      }
    }
    repeats += save.journal.repeats;
    lines += save.journal.total;
  }
  return { lives: task04.text.debugLives, lines, repeats, percent: lines ? 100 * repeats / lines : 0 };
}
