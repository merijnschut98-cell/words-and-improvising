import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Phase 2 of the UI cleanup: one type scale, weights 400 to 600, spacing on the
// 4 px grid, uppercase mono labels kept for eyebrows and data only.
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
// SVG text (the map, the radar, the picture figures) has its own legibility rules.
const svgSel = /\.subject-map|\.radar-label|\.pic-|::cue/;
const decls = (prop) => rules.filter((r) => !svgSel.test(r.sel))
  .flatMap((r) => [...r.body.matchAll(new RegExp(`(?:^|[;\\s])${prop}\\s*:\\s*([^;]+)`, 'g'))].map((m) => ({ sel: r.sel, value: m[1].trim() })));

const SCALE = /^var\(--text-(xs|sm|base|md|lg|xl|2xl|3xl|4xl)(, [0-9.]+(rem|px))?\)$/;

test('every font-size is a token of the type scale', () => {
  const bad = decls('font-size').filter((d) => !SCALE.test(d.value) && d.value !== 'inherit');
  assert.deepEqual(bad.map((d) => `${d.sel}: ${d.value}`), []);
});

test('the shorthand font keeps to the scale and weights too', () => {
  for (const d of decls('font')) {
    if (d.value === 'inherit') continue;
    assert.match(d.value, /var\(--text-/, `${d.sel}: ${d.value}`);
  }
});

test('font weights are 400 to 600', () => {
  const bad = decls('font-weight').filter((d) => !/^(400|500|600|normal|inherit)$/.test(d.value));
  assert.deepEqual(bad.map((d) => `${d.sel}: ${d.value}`), []);
  for (const d of decls('font')) assert.doesNotMatch(d.value, /^(650|700|800|bold)/, `${d.sel}: ${d.value}`);
});

test('spacing is on the 4 px grid', () => {
  const bad = [];
  for (const prop of ['padding', 'padding-top', 'padding-bottom', 'padding-left', 'padding-right', 'margin', 'margin-top', 'margin-bottom', 'margin-left', 'margin-right', 'gap', 'row-gap', 'column-gap']) {
    for (const d of decls(prop)) {
      const flat = d.value.replace(/var\([^)]*\)/g, '').replace(/calc\([^)]*\)/g, '');
      for (const m of flat.matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)) {
        const n = Math.abs(Number(m[1])) * (m[2] === 'rem' ? 16 : 1);
        if (n > 1 && n % 4 !== 0) bad.push(`${d.sel} ${prop}: ${d.value}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('uppercase mono is for eyebrows and data, not for section headings or stage tabs', () => {
  // Section headings, fold titles (the zone and track folds, the Speaking folds), stage tabs and the module field line.
  const plain = ['.band-title', '.track-head .card-title', '.speak-fold > .fold-head .card-title', '.step', '.module-field'];
  const has = (r, sel) => r.sel.split(',').map((x) => x.trim()).includes(sel);
  for (const sel of plain) {
    const own = rules.filter((r) => has(r, sel));
    assert.ok(own.length, `a rule for ${sel}`);
    // Nothing may set them uppercase, also not through a longer selector that ends in them.
    const tail = new RegExp(`${sel.replace(/[.>]/g, (c) => (c === '.' ? '\\.' : '>'))}(?![\\w-])\\s*$`);
    const upper = rules.filter((r) => /text-transform:\s*uppercase/.test(r.body) && r.sel.split(',').some((x) => tail.test(x.trim())));
    assert.deepEqual(upper.map((r) => r.sel), [], sel);
  }
  // The fold titles override the uppercase eyebrow of .card-title: text-transform none, Fraunces.
  for (const sel of ['.track-head .card-title', '.speak-fold > .fold-head .card-title']) {
    const r = rules.find((x) => has(x, sel));
    assert.match(r.body, /text-transform:\s*none/, sel);
    assert.match(r.body, /font-family:\s*var\(--font-display\)/, sel);
  }
  const upper = rules.filter((r) => /text-transform:\s*uppercase/.test(r.body));
  assert.ok(upper.length <= 12, `${upper.length} uppercase rules`);
});

test('buttons and questions are not bold', () => {
  for (const sel of ['.btn', '.quiz-q']) {
    const r = rules.find((x) => x.sel.split(',').map((y) => y.trim()).includes(sel));
    assert.ok(r, sel);
    assert.match(r.body, /font-weight:\s*500/, sel);
  }
});
