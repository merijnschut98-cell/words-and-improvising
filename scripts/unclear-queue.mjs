// The rewrite queue from the "Snap ik niet" taps (help ladder design 2026-12-12, section 6).
//   node scripts/unclear-queue.mjs <taps.csv> [questions.csv] [--out file] [--learners N]
// taps.csv is the export of the saved SQL query "Snap ik niet per stuk": block,learners,after_simpler,first_tap
// (an optional column `opened` holds the learners who opened that lesson). questions.csv, when there is one:
// block,questions. No user ids anywhere. Writes docs/superpowers/plans/unclear-queue.md unless --out says otherwise.
// Column names are matched case-insensitively; a missing number column counts as 0, a row with a malformed key is skipped.
// --learners is the number of signed-in learners (select count(*) from public.progress). Without it the script takes
// the largest per-block count as the total, an underestimate, so the queue errs on letting a block in.
import fs from 'node:fs';
import { MODULES, loadModule } from '../src/content/courses/index.js';
import { unclearKey, UNCLEAR_KEY } from '../src/core/unclear.js';

// The one constant: up to this many signed-in learners, one learner is enough to enter the queue; above it a block
// enters at 10% of the learners who opened its lesson, at least 2.
export const SMALL_GROUP = 20;
export const SHARE = 0.1;
export const QUESTIONS_REWRITE = 3;
export const threshold = (totalLearners, opened) => (totalLearners > SMALL_GROUP ? Math.max(2, Math.ceil(SHARE * (opened || totalLearners))) : 1);

// A small CSV reader: a header line, quoted fields with "" for a quote.
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const s = String(text).replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x !== '')) rows.push(row);
  if (!rows.length) return [];
  const head = rows[0].map((x) => x.trim().toLowerCase());
  return rows.slice(1).map((r) => Object.fromEntries(head.map((k, i) => [k, (r[i] ?? '').trim()])));
}

export const parseKey = (key) => { const m = UNCLEAR_KEY.exec(key); return m ? { lang: m[1], lessonId: m[2], partId: m[3], k: Number(m[4]), version: m[5] } : null; };
const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
const firstWords = (s, n = 10) => String(s).trim().split(/\s+/).slice(0, n).join(' ');

// rows: parsed taps; questions: Map block -> count; find(lang, lessonId, partId, k) -> { text, simpler, lesson, part, module } | null.
export function buildQueue(rows, questions, find, { learners = 0 } = {}) {
  const total = learners || Math.max(0, ...rows.map((r) => num(r.learners)));
  const out = [];
  for (const r of rows) {
    const key = parseKey(r.block);
    if (!key) continue;
    const n = num(r.learners);
    const after = num(r.after_simpler);
    const asked = questions.get(r.block) || 0;
    const info = find(key.lang, key.lessonId, key.partId, key.k);
    const current = !!info && unclearKey(key.lang, key.lessonId, key.partId, key.k, info.text) === r.block;
    if (n < threshold(total, num(r.opened))) continue;
    let status = 'Watch';
    if (current && (after > 0 || asked >= QUESTIONS_REWRITE)) status = 'Rewrite block';
    else if (current && !info.simpler) status = 'Write simpler';
    out.push({ block: r.block, ...key, status, current, learners: n, after, asked, first: r.first_tap || '', words: info ? firstWords(info.text) : '(block no longer exists)', module: info ? info.module : '', lesson: info ? info.lesson : key.lessonId, part: info ? info.part : key.partId });
  }
  const rank = { 'Rewrite block': 0, 'Write simpler': 1, Watch: 2 };
  return out.sort((a, b) => rank[a.status] - rank[b.status] || b.learners - a.learners || a.first.localeCompare(b.first) || a.block.localeCompare(b.block));
}

export function renderQueue(items, { date = '' } = {}) {
  const cell = (s) => String(s).replace(/\|/g, '/').replace(/\s+/g, ' ');
  const lines = [`# Unclear queue${date ? ` (${date})` : ''}`, '', 'From the "Snap ik niet" taps. Write simpler: add `simpler` nl/en to the block. Rewrite block: rewrite the teach text (new version). Watch: nothing yet. Design: `docs/superpowers/specs/2026-12-12-help-ladder-design.md`, section 6.', ''];
  if (!items.length) return `${lines.join('\n')}No blocks in the queue.\n`;
  lines.push('| Status | Module | Lesson | Part | Block | Starts with | Learners | After simpler | AI questions | Current text |', '|---|---|---|---|---|---|---|---|---|---|');
  for (const i of items) lines.push(`| ${i.status} | ${cell(i.module)} | ${cell(i.lesson)} | ${cell(i.part)} | ${i.k + 1} | ${cell(i.words)} | ${i.learners} | ${i.after} | ${i.asked} | ${i.current ? 'yes' : 'no'} |`);
  return `${lines.join('\n')}\n`;
}

// Reads the real content once per module and language.
export async function contentFinder() {
  const cache = new Map();
  const loaded = new Map();
  for (const m of MODULES.filter((x) => !x.coming)) for (const l of m.lessons || []) loaded.set(l, m);
  const get = async (lang, meta) => {
    const id = `${lang}|${meta.id}`;
    if (!cache.has(id)) cache.set(id, loadModule(meta.subject, meta.id, lang));
    return cache.get(id);
  };
  const lessons = new Map();
  for (const [lessonId, meta] of loaded) for (const lang of ['nl', 'en']) lessons.set(`${lang}|${lessonId}`, [lang, meta]);
  const found = new Map();
  await Promise.all([...lessons.entries()].map(async ([k, [lang, meta]]) => { const mod = await get(lang, meta); const lesson = (mod.lessons || []).find((l) => `${lang}|${l.id}` === k); if (lesson) found.set(k, { lesson, meta }); }));
  return (lang, lessonId, partId, k) => {
    const hit = found.get(`${lang}|${lessonId}`);
    const part = hit && Array.isArray(hit.lesson.parts) ? hit.lesson.parts.find((p) => p && p.id === partId) : null;
    if (!part || !Array.isArray(part.teach) || typeof part.teach[k] !== 'string') return null;
    const s = Array.isArray(part.simpler) && typeof part.simpler[k] === 'string' && part.simpler[k].trim();
    const title = (x) => (x && typeof x === 'object' ? x[lang] || x.nl || '' : x || '');
    return { text: part.teach[k], simpler: !!s, module: title(hit.meta.title), lesson: hit.lesson.title, part: part.title };
  };
}

async function main(argv) {
  const args = argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const out = opt('--out') || 'docs/superpowers/plans/unclear-queue.md';
  const learners = num(opt('--learners'));
  const [tapsFile, questionsFile] = args;
  if (!tapsFile) { console.error('usage: node scripts/unclear-queue.mjs <taps.csv> [questions.csv] [--out file] [--learners N]'); process.exit(2); }
  const rows = parseCsv(fs.readFileSync(tapsFile, 'utf8'));
  const questions = new Map();
  if (questionsFile) for (const r of parseCsv(fs.readFileSync(questionsFile, 'utf8'))) questions.set(r.block, (questions.get(r.block) || 0) + num(r.questions));
  const items = buildQueue(rows, questions, await contentFinder(), { learners });
  fs.writeFileSync(out, renderQueue(items, { date: new Date().toISOString().slice(0, 10) }));
  console.log(`${items.length} block(s) in the queue -> ${out}`);
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) await main(process.argv);
