// The finish moment after a micro lesson (design 2026-12-10, 3.3; Merijn 10 Dec: a little more
// festive than the usual calm style, like a reel). A ring grows from the old count to the new one,
// "+3 XP" rises, one line says what is done and what comes next. 900 ms in all, skippable with a
// tap, Enter or Space, and the buttons are live from the first frame. After it: "Volgende microles"
// (he taps; nothing starts by itself) or "Later". Reduced motion draws the end state at once and
// sets no timer. The sound is the `part` cue, only when the celebration sound is on (settings.cheer).
import { h } from './dom.js';
import { cheerOn, play as playCue } from '../core/sound.js';
import { goalProgress } from '../core/flair.js';
import { goalRing } from './flairui.js';

export const PART_FINISH_MS = 900;

const rnd = (n) => Math.round(n * 100) / 100;
function ringSvg(after, before) {
  const off = rnd(100 - Math.min(1, after) * 100);
  const grow = before < after;
  const from = rnd(100 - Math.min(1, before) * 100);
  return `<svg class="part-ring-svg" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle class="ring-track" cx="20" cy="20" r="17" />`
    + `<circle class="ring-arc${grow ? ' grow' : ''}" cx="20" cy="20" r="17" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${off}" transform="rotate(-90 20 20)"${grow ? ` style="--draw-from:${from}"` : ''} /></svg>`;
}

const reducedMotion = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !!window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// res: { index (0-based), total, doneBefore, doneAfter, xp, goalReached, next: { title } | null, onNext, onLater }.
// opts: { play, ms } for tests. Returns the section; the caller puts it on the screen.
export function partFinish(app, { index, total, doneBefore, doneAfter, xp = 0, goalReached = false, next = null, onNext, onLater }, { play = playCue, ms = PART_FINISH_MS } = {}) {
  const t = app.t;
  const reduced = reducedMotion();
  let timer = null;
  const el = h('section', { class: `card part-finish ${reduced ? 'settled' : 'animating'}`, tabindex: '-1', 'data-part': String(index) });
  const settle = () => {
    if (timer) { clearTimeout(timer); timer = null; }
    el.classList.remove('animating');
    el.classList.add('settled');
  };
  const live = t('partDoneLive', index + 1, total, xp);
  const goal = goalReached ? goalProgress(app.state, app.today()) : null;
  el.append(...[ // the native append writes a null child as the text "null": left-out lines are filtered
    h('div', { class: 'part-ring', 'aria-hidden': 'true' },
      h('span', { class: 'part-ring-wrap', html: ringSvg(doneAfter / total, doneBefore / total) }),
      h('span', { class: 'part-count mono' }, `${doneAfter}/${total}`)),
    h('h2', { class: 'card-title part-title' }, t('partFinishTitle')),
    xp > 0 ? h('p', { class: 'xp-line part-xp' }, `+${xp} XP`) : null,
    next ? h('p', { class: 'muted part-next' }, t('partNextUp', next.title)) : null,
    goal ? h('p', { class: 'part-goal quiet-line small', 'aria-hidden': 'true' }, goalRing(t, goal, { small: true }), h('span', {}, t('goalReached'))) : null,
    h('p', { class: 'sr', 'aria-live': 'polite' }, live),
    h('div', { class: 'quiz-actions part-actions' },
      next ? h('button', { class: 'btn btn-primary btn-big part-next-btn', onclick: () => { settle(); onNext(); } }, t('partNextBtn')) : null,
      h('button', { class: `btn ${next ? 'btn-ghost' : 'btn-primary btn-big'} part-later-btn`, onclick: () => { settle(); onLater(); } }, next ? t('partLater') : t('backToCourse')))].filter(Boolean));
  // A tap anywhere, Enter or Space: the end state at once. The buttons keep their own action.
  el.addEventListener('click', settle);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') settle(); });
  if (!reduced) timer = setTimeout(settle, ms);
  if (cheerOn(app.state.settings)) play('part', app.state.settings);
  return el;
}
