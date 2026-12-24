import { task04 } from './config';
import { ageLabel, button, confirm, dialog, element, openDialog, closeHeader, pageHeader, picture } from './screens';
import type { Lives } from './lives';
import type { Scene, SceneManager } from './manager';
import { endingMonth, schoolGradeName } from './life';
import { isPaid, slotLimit } from './entitlements';

export function storageMessage(lives: Lives) {
  if (lives.fault === 'quota') return 'Storage is full. This life is safe while this page is open. You can let a life go to make room.';
  if (lives.fault === 'session') return 'Storage is unavailable. This life stays with you while this page is open.';
  if (lives.unavailableCount) return 'Protected saves · '+lives.recoveryNotes.join(' / ');
  return '';
}

function relativeTime(time: number) {
  const ago = Math.max(0, Date.now() - time);
  const rule = task04.saves;
  if (ago < rule.relativeMinute) return 'Played just now';
  const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const [unit, span] = ago < rule.relativeHour ? ['minute', rule.relativeMinute] as const
    : ago < rule.relativeDay ? ['hour', rule.relativeHour] as const : ['day', rule.relativeDay] as const;
  return 'Played ' + relative.format(-Math.floor(ago / span), unit);
}

export class LivesScreen implements Scene {
  readonly name = 'lives';
  private list = element('div', 'lives-list scroll-area');

  constructor(private readonly lives: Lives, private readonly back: () => void, private readonly play: (id: string) => void,
    private readonly forget: (id: string) => void) {}

  enter(manager: SceneManager) {
    const page = element('section', 'subpage');
    page.append(pageHeader('Your lives', 'Back to start', this.back), this.list);
    manager.ui.append(page);
    this.refresh(manager.ui);
  }

  private refresh(ui: HTMLElement) {
    this.list.replaceChildren();
    const message = storageMessage(this.lives);
    if (message) this.list.append(element('p', 'storage-note', message));
    if (!this.lives.size) this.list.append(element('p', 'career-summary', 'There are no lives in this journal yet.'));
    for (const { id, save, lastPlayed } of this.lives.list()) {
      const card = element('article', 'life-card');
      const identity = element('div', 'life-identity');
      const portrait = element('span', 'life-portrait');
      const art = picture('life_portrait.png');
      art.addEventListener('error', () => { art.hidden = true; }, { once: true });
      portrait.append(art);
      const details = element('div', 'life-details');
      const stage = save.child.school ? schoolGradeName(save)
        : save.ageMonths < 36 ? 'Early childhood' : 'Childhood';
      details.append(element('h2', '', save.name), element('p', '', ageLabel(save.ageMonths) + ' · ' + stage));
      const season = ['winter','spring','summer','autumn'][Math.floor(save.ageMonths % 12 / 3)];
      const mark = element('span', 'season-symbol ' + season);
      mark.setAttribute('role', 'img');
      mark.setAttribute('aria-label', season);
      identity.append(portrait, details, mark);
      const times = element('div', 'life-meta');
      times.append(element('span', '', relativeTime(lastPlayed)));
      if (save.ageMonths >= endingMonth) times.append(element('span', 'complete-badge', 'Complete'));
      const actions = element('div', 'life-actions');
      const play = button('Play', () => this.play(id), 'button primary');
      play.setAttribute('aria-label', 'Play ' + save.name);
      const letGo = button('Let go', () => confirm(ui, 'Let go of ' + save.name + '?', 'Let go', () => {
        this.forget(id);
        this.refresh(ui);
      }));
      letGo.setAttribute('aria-label', 'Let go of ' + save.name);
      actions.append(play, letGo);
      card.append(identity, times, actions);
      this.list.append(card);
    }
    if (!isPaid()) {
      const existing = new Set(this.lives.list().map(({ id }) => Number(id.slice(5))));
      for (let number = 4; number <= task04.saves.limit; number++) {
        if (existing.has(number)) continue;
        const card = element('article', 'life-card locked-slot');
        const details = element('div', 'life-details');
        details.append(element('h2', '', 'Life slot ' + number), element('p', '', 'More save space'));
        const locked = button('Locked', () => {
          const panel = dialog(ui, 'Unlock more life slots');
          panel.append(closeHeader(panel, 'Unlock more life slots'), element('p', 'career-summary', 'A paid membership raises the life limit from 3 to 10. Purchases are not available in this preview.'));
          openDialog(panel);
        }, 'quiet-button');
        locked.setAttribute('aria-label', `Unlock life slot ${number}`);
        card.append(details, locked);
        this.list.append(card);
      }
    }
  }
}
