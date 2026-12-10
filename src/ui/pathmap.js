// The learning path as a map (v16 flair): per topic, its levels are stops on
// a short line. Which levels show comes from the course engine's topicRows
// (a level appears once the one before it is passed); this file only draws
// it. After the open stop, a faint dashed stub says how many levels are
// still to come (no names); a finished topic ends in a flag.
import { h } from './dom.js';
import { ico } from './icons.js';
import { topicRows, nextLesson, partsDone } from '../core/course.js';
import { topicsOf, partsOf } from '../content/courses/index.js';

// Micro lessons: a level not passed with some, but not all, of its parts done is partial, { done, total }.
// From the index and the state alone. A passed, untouched or unsplit level has none.
function partial(state, meta, lv) {
  const ids = partsOf(meta, lv.lessonId);
  if (!ids || lv.state !== 'todo') return {};
  const done = partsDone((((state.courses || {})[meta.subject]) || {}).lessons || {}, lv.lessonId, ids);
  return done > 0 && done < ids.length ? { partial: { done, total: ids.length } } : {};
}

// Per topic: the visible stops (passed, owned, todo; one of them the next
// step of the module), how many levels are still hidden, and whether done.
export function pathModel(state, meta, lang) {
  const rows = topicRows(state, meta, lang) || [];
  const topics = topicsOf(meta) || [];
  const next = nextLesson(state, meta);
  return {
    next,
    topics: rows.map((row, i) => {
      const total = topics[i].levels.length;
      return {
        id: row.id,
        title: row.title,
        passed: row.passed,
        total,
        stops: row.levels.map((lv) => ({ ...lv, next: lv.lessonId === next, ...partial(state, meta, lv) })),
        hidden: total - row.levels.length,
        done: row.passed === total,
      };
    }),
  };
}

const STOP_ICON = { passed: 'check', owned: 'check-check' };

// The thin ring around a partial stop: the share of its micro lessons done.
function partArc({ done, total }) {
  const off = Math.round((100 - (done / total) * 100) * 100) / 100;
  return h('span', {
    class: 'part-arc', 'aria-hidden': 'true',
    html: `<svg viewBox="0 0 44 44" focusable="false"><circle class="arc-track" cx="22" cy="22" r="19" /><circle class="arc-fill" cx="22" cy="22" r="19" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${off}" transform="rotate(-90 22 22)" /></svg>`,
  });
}

// One topic's path: stop buttons joined by lines; the stub or the flag at the end.
// test (v18 T2): { pct, passed, onOpen } puts the topic test's stop under the flag of a finished topic.
export function topicPath(t, topicTitle, topic, go, onInfo = null, test = null) {
  const cells = [];
  topic.stops.forEach((s, i) => {
    if (i > 0) cells.push(h('span', { class: `path-line${topic.stops[i - 1].state !== 'todo' && s.state !== 'todo' ? ' on' : ''}`, 'aria-hidden': 'true' }));
    const label = t(`level_${s.level}`);
    const aria0 = t('chipLabel', topicTitle, label, t(`chipState_${s.state}`));
    const aria = s.partial ? `${aria0}, ${t('partsDone', s.partial.done, s.partial.total)}` : aria0;
    cells.push(h('span', { class: 'path-cell' },
      h('button', {
        class: `path-stop s-${s.state}${s.next ? ' s-next' : ''}${s.partial ? ' s-partial' : ''}`,
        'aria-label': s.next ? `${aria} (${t('chipNext')})` : aria,
        onclick: () => go(s.lessonId),
      }, s.partial ? partArc(s.partial) : null, STOP_ICON[s.state] ? ico(STOP_ICON[s.state]) : null),
      h('span', { class: 'path-label' }, label),
      s.partial ? h('span', { class: 'path-partial mono', 'aria-hidden': 'true' }, `${s.partial.done}/${s.partial.total}`) : null,
      s.next ? h('span', { class: 'path-next' }, t('chipNext')) : null,
      // v17 Task 19: read what changes at this level again (levels 2 to 4 only).
      onInfo && s.level >= 2 ? h('button', {
        type: 'button', class: 'path-info', 'aria-label': `${t('openerChanges', label)} (${topicTitle})`, 'aria-expanded': 'false',
        'data-level': String(s.level), onclick: (e) => onInfo(s.level, e.currentTarget),
      }, ico('info')) : null));
  });
  if (topic.hidden > 0) {
    cells.push(h('span', { class: 'path-line path-line-more', 'aria-hidden': 'true' }));
    cells.push(h('span', { class: 'path-stub mono', role: 'img', 'aria-label': t('pathMore', topic.hidden) }, t('pathMoreShort', topic.hidden)));
  } else if (topic.done) {
    cells.push(h('span', { class: 'path-line on', 'aria-hidden': 'true' }));
    const flag = h('span', { class: 'path-flag', role: 'img', 'aria-label': t('pathTopicDone') }, ico('flag'), ico('check'));
    cells.push(test ? h('span', { class: 'path-end-cell' }, flag, testStop(t, topicTitle, test)) : flag);
  }
  return h('div', { class: 'path' }, cells);
}

// The topic test's stop, under the flag: a small button with its score once tried.
function testStop(t, topicTitle, test) {
  // test.coming: the module has no bank yet, so the stop says "coming" (muted) and may still open the coming screen.
  if (test.coming) {
    return h('button', {
      type: 'button',
      class: 'path-test coming',
      'aria-label': t('testChipAria', t('testTopicName', topicTitle), t('testChipComing')),
      onclick: test.onOpen,
    }, ico('notebook-pen'), h('span', { class: 'path-test-label' }, t('testStopComing')));
  }
  const state = test.passed ? t('testStatePassed') : test.pct != null ? t('testStateTried') : t('testStateNew');
  return h('button', {
    type: 'button',
    class: `path-test${test.passed ? ' passed' : ''}`,
    'aria-label': t('testChipAria', t('testTopicName', topicTitle), test.pct != null ? `${state}, ${test.pct}%` : state),
    onclick: test.onOpen,
  }, ico('notebook-pen'), h('span', { class: 'path-test-label' }, test.pct != null ? `${test.pct}%` : t('testStopLabel')));
}
