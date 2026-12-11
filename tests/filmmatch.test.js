// UI phase 6 (F7, F13, F11): the film step without a card on phones, the figure's
// placeholder, the match question layout, the progress tiles 2 by 2, and the two
// jump controls at 44 px.
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { STRINGS } from '../src/i18n.js';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { figureBridge, figureFrame, FIGURE_SETTLE_MS, FIGURE_GIVE_UP_MS } = await import('../src/ui/figure.js');

const CSS = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const BLOCK = CSS.slice(CSS.indexOf('UI phase 6'));
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = (css) => [...strip(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
const has = (css, sel, prop) => rules(css).some((r) => r.sel.split(',').map((s) => s.trim()).includes(sel) && new RegExp(`(^|[;\\s])${prop}\\s*:`).test(r.body));
const val = (css, sel, prop) => {
  const hit = rules(css).filter((r) => r.sel.split(',').map((s) => s.trim()).includes(sel)).map((r) => new RegExp(`(?:^|[;\\s])${prop}\\s*:\\s*([^;]+)`).exec(r.body)).filter(Boolean).pop();
  return hit ? hit[1].trim() : null;
};

test('the phase 6 block exists, at the end of styles.css', () => {
  assert.ok(CSS.includes('UI phase 6'));
  assert.ok(CSS.indexOf('UI phase 6') > CSS.indexOf('UI phase 5'));
});

test('F7: on a phone the film step has no card frame, and the video runs edge to edge from the screen gutter', () => {
  const phone = /@media \(max-width: 479px\) \{([\s\S]*?)\n\}/.exec(BLOCK);
  assert.ok(phone, 'a phone media block');
  const css = phone[1];
  assert.equal(val(css, '.card.film-card', 'border'), '0');
  assert.equal(val(css, '.card.film-card', 'padding'), '0');
  assert.match(val(css, '.card.film-card', 'background'), /^(none|transparent)$/);
  assert.equal(val(css, '.card.film-card', 'box-shadow'), 'none');
  assert.match(val(css, '.card.film-card .film-video-wrap', 'margin-left'), /var\(--space-4\)/);
  assert.doesNotMatch(val(css, '.card.film-card .film-video-wrap', 'margin-left'), /1px/);
});

test('F7: the figure keeps its place while it draws: a "Laden" line, the frame hidden, then it shows', () => {
  assert.ok(has(BLOCK, '.figure-wrap.is-loading .figure-frame', 'visibility'));
  assert.equal(val(BLOCK, '.figure-wrap.is-loading .figure-frame', 'visibility'), 'hidden');
  assert.ok(has(BLOCK, '.figure-loading', 'position'));
  for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang].figureLoading && STRINGS[lang].figureLoading.length > 3, lang);
});

test('figureBridge: the first height message from the frame says the figure has drawn', () => {
  const listeners = {};
  const win = { innerHeight: 640, addEventListener: (n, f) => { listeners[n] = f; }, removeEventListener: () => {} };
  const doc = { documentElement: { classList: { toggle() {} } }, addEventListener() {}, removeEventListener() {} };
  const frameWindow = {};
  const frame = { isConnected: true, contentWindow: frameWindow, style: {} };
  const wrap = document.createElement('figure');
  let drawn = 0;
  figureBridge(frame, wrap, { win, doc, onSize: () => { drawn += 1; } });
  listeners.message({ source: {}, data: { type: 'vp-figure', op: 'size', height: 400 } });
  assert.equal(drawn, 0, 'a message from another window is ignored');
  listeners.message({ source: frameWindow, data: { type: 'vp-figure', op: 'size', height: 400 } });
  assert.equal(drawn, 1);
  assert.equal(frame.style.height, '400px');
});

// figureFrame with a fake page, fake timers and a window that counts its listeners.
async function framed() {
  const added = new Set();
  window.addEventListener = (n, f) => added.add(f);
  window.removeEventListener = (n, f) => added.delete(f);
  document.addEventListener = () => {};
  document.removeEventListener = () => {};
  globalThis.fetch = async () => ({ ok: true, text: async () => '<p>fig</p>' });
  const app = { t: (k) => STRINGS.nl[k], lang: 'nl', state: { settings: { theme: 'light' } } };
  const host = document.createElement('div');
  const wrap = figureFrame(app, 'x', 2);
  host.append(wrap);
  for (let i = 0; i < 5; i++) await Promise.resolve();
  const frame = wrap.querySelector('iframe');
  assert.ok(frame, 'the frame is in once the page is there');
  return { host, wrap, frame, added };
}

test('figureFrame: a frame that loads late (just before the give-up) still shows, it is not taken out', async (t) => {
  mock.timers.enable({ apis: ['setTimeout'] });
  t.after(() => mock.timers.reset());
  const { host, wrap, frame } = await framed();
  assert.ok(wrap.classList.contains('is-loading'));
  mock.timers.tick(FIGURE_GIVE_UP_MS - 500);
  frame.dispatch('load');
  mock.timers.tick(500);
  assert.equal(wrap.parentNode, host, 'a loaded frame is not removed while it settles');
  mock.timers.tick(FIGURE_SETTLE_MS);
  assert.equal(wrap.classList.contains('is-loading'), false);
  assert.equal(wrap.querySelector('.figure-loading'), null);
});

test('figureFrame: a frame that never loads is taken out after the give-up, and its bridge stops listening', async (t) => {
  mock.timers.enable({ apis: ['setTimeout'] });
  t.after(() => mock.timers.reset());
  const { host, wrap, added } = await framed();
  assert.ok(added.size > 0, 'the bridge listens');
  mock.timers.tick(FIGURE_GIVE_UP_MS);
  assert.equal(wrap.parentNode, null);
  assert.equal(host.childNodes.length, 0);
  assert.equal(added.size, 0, 'no window listeners left behind');
});

test('F13: match terms and definitions never hyphenate or break inside a word', () => {
  assert.notEqual(val(CSS, '.match-item', 'hyphens'), 'auto');
  assert.equal(val(BLOCK, '.match-item', 'hyphens'), 'none');
  assert.equal(val(BLOCK, '.match-item', 'overflow-wrap'), 'break-word');
});

test('F13: under 480 px the terms sit above the definitions, full width; wider, the term column fits its words', () => {
  const phone = /@media \(max-width: 479px\) \{([\s\S]*?)\n\}/g;
  const blocks = [...BLOCK.matchAll(phone)].map((m) => m[1]);
  const css = blocks.join('\n');
  assert.equal(val(css, '.match-cols', 'grid-template-columns'), '1fr');
  assert.match(val(css, '.match-cols .match-col:first-child', 'flex-direction'), /row/);
  assert.match(val(css, '.match-cols .match-col:first-child', 'flex-wrap'), /wrap/);
  assert.match(BLOCK, /\.match-cols \{ grid-template-columns: fit-content\(45%\) 1fr; \}/);
});

test('F11: the progress tiles go 2 by 2 under 400 px', () => {
  const m = /@media \(max-width: 399px\) \{([\s\S]*?)\n\}/.exec(BLOCK);
  assert.ok(m, 'a media block under 400 px');
  assert.equal(val(m[1], '.screen.progress .stats', 'grid-template-columns'), '1fr 1fr');
});

test('the step and part jumps reach 44 px', () => {
  assert.equal(val(CSS, '.step-jump', 'min-height'), '44px');
  assert.equal(val(BLOCK, '.step-done', 'padding-block'), '0', 'the done step has no padding of its own: the button fills it');
  // the part bar keeps its thin segments: the button grows a hit area, 32 px plus 6 px above and below (44 px)
  assert.equal(val(CSS, '.part-jump', 'min-height'), '32px');
  assert.equal(val(BLOCK, '.part-jump', 'position'), 'relative');
  assert.equal(val(BLOCK, '.part-jump::before', 'inset'), '-6px 0');
});
