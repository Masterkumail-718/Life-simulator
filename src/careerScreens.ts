import { childhood, life, task04, task05 } from './config';
import { homeworkAvailable, letter, overall, subjects, type Subject } from './childhood';
import { personAge, points, schoolDisplayName, schoolGradeName, type Person, type Save } from './life';
import { schoolTemplates } from './data/schoolTemplates';
import { questionsFor, quizLock, quizResult, type Question } from './quiz';
import type { Scene, SceneManager } from './manager';
import { actionCost, button, element, meter, pageHeader, picture } from './screens';
import { campusLock, campusStatus } from './campus';
import { clubs, games, hints, homeTimetable, schoolActions, timetable, type CampusAction } from './data/campus';
import { roleFor, type PersonId } from './data/family';

export class CareerScreen implements Scene {
  readonly name = 'career';
  private content = element('div', 'career-content scroll-area');
  private tabs = element('div', 'career-tabs');
  private tab: 'Learning' | 'School';
  private target?: PersonId;
  private feedback = element('p', 'campus-feedback');
  private scroll = 0;

  constructor(private save: Save, private bank: readonly Question[], private back: () => void, private study: (subject: Subject) => void,
    private homework: (subject: Subject) => void, private resume: () => void,
    private onCampus: (action: CampusAction, id?: PersonId, choice?: string) => void, school = false, person?: PersonId) {
    this.tab = school ? 'School' : 'Learning';
    this.target = person;
  }

  enter(manager: SceneManager) {
    const page = element('section', 'subpage career-page');
    this.tabs.setAttribute('role', 'tablist');
    for (const name of ['Learning', 'School'] as const) {
      const tab = button(name, () => {
        this.tab = name;
        this.scroll = 0;
        this.refresh(this.save);
      }, 'career-tab');
      tab.setAttribute('role', 'tab');
      this.tabs.append(tab);
    }
    this.content.setAttribute('role', 'tabpanel');
    this.feedback.setAttribute('role', 'status');
    page.append(pageHeader('Career', 'Back to life', this.back), this.tabs, this.content);
    manager.ui.append(page);
    this.refresh(this.save);
  }

  refresh(save: Save) {
    this.save = save;
    for (const tab of this.tabs.querySelectorAll('button')) tab.setAttribute('aria-selected', String(tab.textContent === this.tab));
    this.content.setAttribute('aria-label', this.tab);
    if (this.tab === 'School') { this.renderSchool(); return; }
    const school = save.child.school;
    if (!school) {
      this.content.replaceChildren(element('p', 'career-summary', 'Preschool starts at age ' + childhood.school.firstAge + '.'));
      return;
    }
    const teacher = save.people.find((person) => person.id === school.teacher);
    const summary = element('section', 'career-summary');
    const terms = schoolTemplates[save.country.schoolTemplate].terms;
    const months = life.monthsPerYear;
    const calendarOffset = (save.world.calendarMonth - (terms.startMonth - 1) + months) % months;
    const term = Math.floor(calendarOffset * terms.count / months) + 1;
    summary.append(element('h2', '', schoolDisplayName(save)), element('p', '', schoolGradeName(save)),
      element('p', '', 'Teacher · ' + (teacher?.name ?? 'Parent')),
      element('p', '', `Term ${term} of ${terms.count} · Overall grade ${letter(overall(school))}`));
    if (save.child.attempt) summary.append(button('Resume quiz', this.resume, 'button primary'));
    this.content.replaceChildren(summary);
    for (const subject of subjects) {
      const card = element('section', 'subject-card');
      card.append(element('p', 'subject-grade', 'Grade ' + letter(school.levels[subject])), meter(subject, school.levels[subject]));
      if (school.grade >= 0) {
        const controls = element('div', 'subject-actions');
        const lock = quizLock(save, subject, this.bank);
        const study = school.grade <= task05.quizMaxGrade ? button('Study', () => this.study(subject), 'button primary') : undefined;
        study?.setAttribute('aria-label', 'Study ' + subject);
        if (study) study.disabled = Boolean(lock);
        const work = button('Homework', () => this.homework(subject));
        work.setAttribute('aria-label', subject + ' homework');
        work.disabled = !homeworkAvailable(save, subject);
        if (study) controls.append(study);
        controls.append(work);
        card.append(controls);
        if (school.grade > task05.quizMaxGrade) card.append(element('p', 'subject-reason', 'More study options arrive later.'));
        else if (lock) card.append(element('p', 'subject-reason', lock));
      }
      this.content.append(card);
    }
  }

  showResult(save: Save) {
    this.scroll = this.content.scrollTop;
    this.feedback.textContent = save.feed[0]?.text ?? '';
    this.refresh(save);
  }

  private renderSchool() {
    const save = this.save;
    const school = save.child.school;
    const campus = school?.campus;
    if (!school || !campus) {
      this.content.replaceChildren(element('p', 'career-summary', 'School begins with preschool at age ' + childhood.school.firstAge + '.'));
      return;
    }
    const teacher = save.people.find((person) => person.id === school.teacher);
    const classmates = campus.classmates.map((id) => save.people.find((person) => person.id === id)).filter((person): person is Person => Boolean(person));
    const friends = classmates.filter((person) => ['Friend', 'Close friend'].includes(campusStatus(save, person)));
    const summary = element('section', 'career-summary campus-summary');
    summary.append(element('h2', '', schoolDisplayName(save)), element('p', '', schoolGradeName(save)));
    summary.append(element('p', '', 'Your interest · ' + campus.interest));
    if (school.bestFriend) summary.append(element('p', '', 'Best friend · ' + (save.people.find((person) => person.id === school.bestFriend)?.name ?? '')));
    if (friends.length >= task04.school.groupSize) summary.append(element('p', '', 'Your group · ' + friends.map((person) => person.name).join(', ')));
    if (campus.clubs.length) summary.append(element('p', '', 'Clubs · ' + campus.clubs.join(', ')));
    if (campus.game) summary.append(element('p', '', 'Playground game · ' + campus.game));
    summary.append(button('School actions', () => this.content.querySelector('.campus-actions')?.scrollIntoView({ block: 'start' })));
    const time = element('details', 'campus-timetable');
    time.append(element('summary', '', 'Timetable'));
    for (const [part, lesson] of school.mode === 'home' ? homeTimetable : timetable) time.append(element('p', '', part + ' · ' + lesson));
    const roster = element('section', 'campus-roster');
    roster.append(element('h2', '', 'Classmates'));
    if (!classmates.length) roster.append(element('p', '', 'It’s just you and your parent for lessons.'));
    classmates.forEach((person) => roster.append(this.member(person, false)));
    const teacherSection = element('section', 'campus-roster');
    if (teacher) teacherSection.append(element('h2', '', 'Teacher'), this.member(teacher, true));
    const actionArea = element('section', 'campus-actions');
    actionArea.append(element('h2', '', 'School actions'));
    this.feedback.hidden = !this.feedback.textContent;
    actionArea.append(this.feedback);
    const select = element('select', 'input-select');
    const placeholder = element('option', '', 'Choose a classmate');
    placeholder.value = '';
    select.append(placeholder);
    for (const person of classmates) {
      const option = element('option', '', person.name);
      option.value = person.id;
      select.append(option);
    }
    select.value = classmates.some((person) => person.id === this.target) ? this.target! : '';
    const controls = element('div', 'campus-action-list');
    const update = () => {
      this.target = select.value as PersonId || undefined;
      controls.replaceChildren();
      for (const action of schoolActions) {
        const target = action.target === 'peer' ? classmates.find((person) => person.id === this.target)
          : action.target === 'teacher' ? teacher : undefined;
        const reason = campusLock(save, action, target);
        const cost = actionCost(save, task04.school.interaction[action.rule].cost);
        if (action.id === 'club' || action.id === 'playground') {
          const label = element('label', 'campus-option choice-label', action.label);
          const choices = element('select', 'input-select');
          for (const choice of action.id === 'club' ? clubs : games) choices.append(element('option', '', choice));
          label.append(choices);
          const tap = button(reason || 'Choose · ' + cost, () => this.onCampus(action, undefined, choices.value), 'button');
          tap.disabled = Boolean(reason);
          controls.append(label, tap);
          continue;
        }
        const tap = button('', () => this.onCampus(action, target?.id), 'action-row');
        tap.disabled = Boolean(reason);
        tap.append(element('span', 'action-label', action.label), element('span', 'action-cost', reason || cost));
        controls.append(tap);
      }
    };
    select.setAttribute('aria-label', 'Choose a classmate');
    select.addEventListener('change', update);
    update();
    actionArea.append(select, controls);
    this.content.replaceChildren(summary, time, teacherSection, roster, actionArea);
    this.content.scrollTop = this.scroll;
  }

  private member(person: Person, teacher: boolean) {
    const card = element('article', 'campus-member');
    const photo = picture(roleFor(person.id).portrait);
    const detail = element('div');
    const social = person.schoolSocial;
    detail.append(element('h3', '', person.name),
      element('p', '', personAge(person, this.save.ageMonths) + ' years · ' + (social ? hints[social.personality] : person.personality)),
      element('p', '', campusStatus(this.save, person) + (social ? ' · Likes ' + social.interest : '')));
    if (!teacher) {
      const talk = button('Choose ' + person.name, () => {
        this.target = person.id;
        this.refresh(this.save);
        this.content.querySelector('.campus-actions')?.scrollIntoView({ block: 'nearest' });
      }, 'quiet-button');
      detail.append(talk);
    }
    card.append(photo,detail);
    return card;
  }

}

export class QuizScreen implements Scene {
  readonly name = 'quiz';
  private content = element('div', 'quiz-content scroll-area');
  private index: number;
  private manager?: SceneManager;

  constructor(private save: Save, private bank: readonly Question[], private back: () => void, private submit: (answer: number) => void,
    private finish: () => void) {
    this.index = save.child.attempt?.answers.length ?? 0;
  }

  enter(manager: SceneManager) {
    this.manager = manager;
    const page = element('section', 'subpage');
    page.append(pageHeader(this.save.child.attempt?.subject ?? 'Study', 'Back to Career', this.back), this.content);
    manager.ui.append(page);
    this.refresh(this.save);
  }

  refresh(save: Save) {
    this.save = save;
    const attempt = save.child.attempt;
    if (!attempt) return;
    const current = questionsFor(attempt.ids, this.bank)[this.index];
    if (!current) {
      const result = quizResult(save, this.bank);
      if (!result) return;
      const summary = element('section', 'career-summary quiz-score');
      summary.append(element('h2', '', 'Study complete'),
        element('p', '', result.score + ' out of ' + result.total + ' correct'),
        element('p', '', '+' + points(result.gain) + ' learning points'),
        button('Done', this.finish, 'button primary'));
      this.content.replaceChildren(summary);
      return;
    }
    const progress = element('div', 'quiz-progress');
    progress.setAttribute('aria-label', 'Question ' + (this.index + 1) + ' of ' + attempt.ids.length);
    attempt.ids.forEach((_, i) => progress.append(element('span', i <= this.index ? 'active' : '')));
    const selected = attempt.answers[this.index];
    const prompt = element('h2', 'quiz-prompt', current.prompt);
    this.content.replaceChildren(progress, prompt);
    current.options.forEach((text, index) => {
      const choice = button(text, () => this.submit(index));
      choice.disabled = selected !== undefined;
      if (selected !== undefined && index === current.correctIndex) choice.classList.add('answer-right');
      if (selected === index && index !== current.correctIndex) choice.classList.add('answer-try');
      this.content.append(choice);
    });
    if (selected !== undefined) {
      const feedback = element('div', 'answer-feedback');
      feedback.setAttribute('role', 'status');
      feedback.append(element('strong', '', selected === current.correctIndex ? 'That’s right.' : 'A different answer.'),
        element('p', '', current.explanation));
      const next = button(this.index === attempt.ids.length - 1 ? 'See score' : 'Next question', () => {
        this.index++;
        this.refresh(this.save);
      }, 'button primary');
      this.content.append(feedback, next);
      this.manager?.play('quiz_chime.wav');
    }
  }
}
