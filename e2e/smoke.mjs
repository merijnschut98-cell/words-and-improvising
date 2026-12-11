// End-to-end smoke test: fake speech + fake coach SDK, mobile viewport.
// Run: node e2e/smoke.mjs [outDir]
// Port: the script serves its own worktree (e2e/serve.mjs) on a free port the OS
// picks, and prints it, so parallel runs in several worktrees never collide.
// E2E_PORT=nnnn forces a port. The server closes on exit, failure and SIGINT;
// the script never kills a process it did not start.
import { startServer } from './serve.mjs';
import { microSections } from './micro.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { dayKey } from '../src/core/progress.js';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`);
}
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out';
fs.mkdirSync(out, { recursive: true });

const server = await startServer();
const BASE = server.base;

const FAKE_SPEECH = `
  window.__speechMode = 'ok';
  class FakeRec {
    start() {
      if (window.__speechMode === 'deny' || window.__speechMode === 'network') {
        window.__recStarts = (window.__recStarts || 0) + 1;
        const error = window.__speechMode === 'deny' ? 'not-allowed' : 'network';
        setTimeout(() => this.onerror && this.onerror({ error }), 50); setTimeout(() => this.onend && this.onend(), 80); return;
      }
      // 'silent': the engine runs but never hears anything (Android, when another
      // stream holds the mic): no result, no error.
      if (window.__speechMode === 'silent') return;
      // An automatic restart after a natural end (Android behaviour, no stop()
      // in between) stays silent: real speech would not replay the sentence.
      if (window.__autoRestart) return;
      const lines = ['Um so I think', 'Um so I think this is like a really good', 'Um so I think this is like a really good point about the bridge and the river'];
      let i = 0;
      this._t = setInterval(() => {
        if (i >= lines.length) { clearInterval(this._t); window.__autoRestart = true; this.onend && this.onend(); return; }
        const res = lines.slice(0, i + 1).map((l, k) => Object.assign([{ transcript: l }], { isFinal: k < i || i === lines.length - 1 }));
        this.onresult && this.onresult({ results: res });
        i++;
      }, 300);
    }
    stop() { window.__autoRestart = false; clearInterval(this._t); setTimeout(() => this.onend && this.onend(), 30); }
  }
  window.SpeechRecognition = FakeRec;
`;

const FAKE_SDK = `
  class APIError extends Error {}
  export default class Anthropic {
    static AuthenticationError = class extends APIError {};
    static RateLimitError = class extends APIError {};
    static APIConnectionError = class extends APIError {};
    constructor(o) { window.__coachOpts = o; this.models = { retrieve: async (m) => ({ id: m }) }; this.beta = { messages: { create: async (req) => {
      await new Promise((r) => setTimeout(r, 200));
      // v18 T3: the AI extra test. The generator answers with the items the test put on window.__extraItems; the checker
      // answers each of them correctly, from the same list (it is blind in the real app; the fake only knows the keys).
      if (req.output_config.format.schema.properties.items && req.output_config.format.schema.required.includes('items')) {
        window.__genReq = req;
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ items: window.__extraItems || [] }) }] };
      }
      if (req.output_config.format.schema.properties.verdicts) {
        window.__verifyReq = req;
        const keyOf = (it) => it.kind === 'all' ? { picks: it.answers } : it.kind === 'gap' ? { text: it.accept[0] } : it.kind === 'num' ? { number: it.number } : it.kind === 'order' ? { order: it.items } : it.kind === 'match' ? { pairs: it.pairs } : { pick: it.answer };
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ verdicts: (window.__extraItems || []).map((it, n) => ({ n, unambiguous: true, nonsenseOption: false, ...keyOf(it) })) }) }] };
      }
      if (req.output_config.format.schema.properties.drill) {
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ drill: 'bridge', focus: 'Minder eh, meer pauze', body: 'Je laatste teamuitje', audience: '', words: ['anker', 'fiets', 'storm'], setting: '' }) }] };
      }
      if (req.output_config.format.schema.properties.question) {
        window.__hqReq = req;
        window.__hqCount = (window.__hqCount || 0) + 1;
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ question: 'En wat als de plantmanager zegt dat er geen tijd voor is?' }) }] };
      }
      if (req.output_config.format.schema.properties.scene) {
        window.__sceneReq = req;
        const rubric = window.__sceneMode === 'bad' ? ['Alleen twee', 'regels'] : ['Vraagt naar de verliesverdeling', 'Vraagt welke ploeg het meest verliest', 'Noemt een concrete volgende stap'];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ scene: 'In het Enexis-depot staat de <i>OEE</i> van de montagecel op 61%. De teamleider wil een extra ploeg.', ask: 'Wat vraag je eerst?', model: 'Waar gaan de 39 punten heen, per verliessoort?', rubric }) }] };
      }
      if (req.output_config.format.schema.properties.end) {
        window.__pbReqs = [...(window.__pbReqs || []), req];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ reply: 'Mooi plan, maar <b>wie</b> gaat dat betalen?', end: false }) }] };
      }
      if (req.output_config.format.schema.properties.points && window.__fakeGrade) {
        window.__gradeReqs = [...(window.__gradeReqs || []), req];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ points: [1, 1, 0], missed: 'Je noemde geen concrete volgende stap.' }) }] };
      }
      if (req.output_config.format.schema.properties.reply) {
        window.__partnerReqs = (window.__partnerReqs || 0) + 1;
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ reply: 'Leuk! En hoe was dat?', end_conversation: false }) }] };
      }
      window.__coachReq = req;
      return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({
        scores: { clarity: 4, structure: 3, fluency: 4, vocabulary: 3 }, overall: 4,
        strength: 'Je begon meteen.', improvement: 'Begin met je punt.', stronger_version: 'Mijn punt is helder: de brug verbindt.',
        ...(window.__misheard ? { misheard: window.__misheard } : {}) }) }] };
    } } }; }
  }
`;

// v14b films: the public bucket's URL, and a tiny real MP4 to stand in for an
// uploaded film (made with ffmpeg; without it the stub is an empty 200).
const FILM_URL = /^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/films\//;
let STUB_MP4 = Buffer.alloc(0);
try {
  execSync(`ffmpeg -y -loglevel error -f lavfi -i color=c=0x0d252b:s=320x180:d=2 -f lavfi -i anullsrc=r=22050:cl=mono -t 2 -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart ${out}/stub-film.mp4`);
  STUB_MP4 = fs.readFileSync(`${out}/stub-film.mp4`);
} catch { /* no ffmpeg: the video stays empty */ }
const fulfillStub = (r) => r.fulfill({ status: 200, contentType: 'video/mp4', headers: { 'access-control-allow-origin': '*' }, body: STUB_MP4 });

const errors = [];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await ctx.addInitScript(FAKE_SPEECH);
// Most steps click drills on the speaking home directly: on every load, open on
// speaking (not the start screen) with "More practice", the quests and the practice fold open. The start screen
// itself is checked in its own context and by tapping Home.
await ctx.addInitScript(() => {
  try {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1') || 'null');
    const ui = (st && st.ui) || {};
    const subject = ui.subject && ui.subject !== 'start' ? ui.subject : 'speak';
    if (st) localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, ui: { ...ui, moreOpen: true, speakOpen: ui.speakOpen || ['quests', 'practice'], subject } }));
  } catch { /* first run */ }
});
await ctx.route('https://esm.sh/**', (route) => route.fulfill({ contentType: 'application/javascript', body: FAKE_SDK }));
await ctx.route(FILM_URL, fulfillStub);
const page = await ctx.newPage();
let currentStep = 'setup';
// Playwright's serviceWorkers: 'block' patches navigator.serviceWorker in every
// frame; in a sandboxed figure frame that read throws. The app's own frame is
// never sandboxed, so this exact message is the harness, not the app.
const HARNESS_SW = /Failed to read the 'serviceWorker' property from 'Navigator': Service worker is disabled because the context is sandboxed/;
function onPageError(e) { if (!HARNESS_SW.test(e.message)) errors.push(`[${currentStep}] ${e.message}`); }
page.on('pageerror', onPageError);
// Offline, a film video that was never cached fails to load: expected there, not an app error.
page.on('console', (m) => m.type() === 'error' && !(currentStep.startsWith('offline') && /^Failed to load resource: net::ERR_/.test(m.text())) && errors.push(m.text()));

// E2E_ONLY=<text>: run only the steps whose name contains it (setup still runs).
const step = async (name, fn) => {
  if (process.env.E2E_ONLY && !name.includes(process.env.E2E_ONLY)) return;
  currentStep = name;
  try { await fn(); console.log('ok  ', name); } catch (e) {
    console.log('FAIL', name, e.message.split('\n').slice(0, 3).join(' / ')); errors.push(`${name}: ${e.message}`);
    // What the screen showed when it failed.
    await page.screenshot({ path: `${out}/FAIL-${name.slice(0, 40).replace(/[^a-z0-9]+/gi, '-')}.png`, fullPage: true }).catch(() => {});
  }
};
// The next step opens its own track (breadth-first by level), so a module row in
// another track may sit in a closed fold: open it, then tap the row.
const clickModuleRow = async (p, text) => {
  await p.evaluate((t) => { const r = [...document.querySelectorAll('.module-row')].find((e) => e.textContent.includes(t)); const d = r && r.closest('details.track'); if (d) d.open = true; }, text);
  await p.locator('.module-row', { hasText: text }).click();
};
const shot = async (n) => {
  const text = await page.evaluate(() => document.body.innerText);
  // No word boundary on the right: "nullnull" must be caught too.
  if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
  await page.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
};

await page.goto(BASE);
await step('first run: three short screens (subjects, a day, start or look around), then the start screen', async () => {
  await page.getByRole('heading', { name: 'Drie vakken, één app' }).waitFor({ timeout: 5000 });
  for (const s of ['Spreken', 'Engineering', 'Projecten']) await page.locator('.welcome-list li', { hasText: s }).waitFor();
  await shot('00-welcome');
  await page.getByRole('button', { name: 'Volgende' }).click();
  await page.getByRole('heading', { name: 'Eén volgende stap per vak' }).waitFor();
  await shot('00b-welcome-day');
  await page.getByRole('button', { name: 'Volgende' }).click();
  await page.getByRole('heading', { name: 'Aan de slag, of eerst rondkijken?' }).waitFor();
  await page.getByRole('button', { name: 'Ik kijk rond' }).waitFor();
  await shot('00c-welcome-choice');
  await page.getByRole('button', { name: 'Aan de slag' }).click();
  await page.locator('.start-cards .start-card').nth(2).waitFor();
});
await page.evaluate(async () => {
  // Mark this week's focus as answered so seeded older rounds don't open the weekly screen.
  const { isoWeekKey } = await import('./src/core/boss.js');
  localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, settings: { apiKey: 'sk-test' }, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { moreOpen: true, subject: 'speak' } }));
});
await page.reload();
await step('home renders', async () => { await page.locator('.btn-hero').waitFor(); await shot('01-home'); });

// Exactly one filled button in view on a screen (the one next thing).
const onePrimary = async (pg, where) => {
  const n = await pg.locator('.btn-primary:visible').count();
  if (n !== 1) throw new Error(`${where}: ${n} visible .btn-primary, expected 1`);
};

await step('start screen: one card per subject with its reason, streak and level in one line; cards open each home', async () => {
  const c5 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p5 = await c5.newPage();
  p5.on('pageerror', onPageError);
  await c5.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, streak: { count: 0, lastDay: null } })); });
  const shot5 = async (n) => {
    const text = await p5.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p5.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  await p5.goto(BASE);
  // ui.subject absent: the app opens on the start screen.
  await p5.locator('.start-card').nth(2).waitFor({ timeout: 5000 });
  const subjects = await p5.locator('.start-subject').allInnerTexts();
  if (subjects.map((x) => x.trim()).join('|') !== 'SPREKEN|ENGINEERING|PROJECTEN' && subjects.map((x) => x.trim().toUpperCase()).join('|') !== 'SPREKEN|ENGINEERING|PROJECTEN') throw new Error(`cards: ${subjects}`);
  for (const i of [0, 1, 2]) if (!(await p5.locator('.start-card').nth(i).locator('.start-why').innerText()).trim()) throw new Error(`card ${i} has no reason`);
  await p5.locator('.start-card.start-eng .start-what', { hasText: 'Takt' }).waitFor();
  await p5.locator('.start-meta', { hasText: 'Level 1 · 40/100 XP' }).waitFor();
  await onePrimary(p5, 'start');
  // Every card readable at 390 px: nothing wider than the viewport.
  const wide = await p5.evaluate(() => [...document.querySelectorAll('.start-card')].some((c) => c.scrollWidth > c.clientWidth || c.getBoundingClientRect().right > 390));
  if (wide) throw new Error('a start card overflows at 390 px');
  await shot5('80-start');
  await p5.locator('.start-card.start-eng').click();
  await p5.locator('.course-home.course-eng').waitFor();
  if ((await p5.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.subject)) !== 'eng') throw new Error('subject not stored');
  await p5.getByRole('button', { name: 'Overzicht' }).click();
  await p5.locator('.start-card.start-speak').click();
  await p5.locator('.today-card .today-go').waitFor();
  // Four bands in order; the drill groups start closed.
  const bands = await p5.locator('.band-title').allInnerTexts();
  if (bands.map((x) => x.trim().toUpperCase()).join('|') !== 'VANDAAG|OEFENEN|UITDAGEN|ECHT EN TERUGKIJKEN') throw new Error(`bands: ${bands}`);
  if (await p5.locator('details.drill-group[open]').count()) throw new Error('drill groups should start closed');
  await p5.locator('details.practice-fold > summary').click();
  await p5.locator('details.group-basics > summary').click();
  await p5.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups || []).includes('basics'), null, { timeout: 3000 });
  for (const g of ['Basis', 'Structuur', 'Gesprek en luisteren', 'Onder druk']) await p5.locator('.group-name', { hasText: g }).waitFor();
  await p5.locator('.group-basics .drill-minute').waitFor();
  await onePrimary(p5, 'speaking home with a drill group open');
  await shot5('82-more-practice');
  await p5.reload();
  await p5.locator('details.practice-fold[open] details.group-basics[open]').waitFor();
  if (await p5.locator('details.group-pressure[open]').count()) throw new Error('only the opened group stays open');
  // Home in the bottom bar always returns to the overview, which stays the default after a reload.
  await p5.getByRole('button', { name: /Home/ }).click();
  await p5.locator('.start-card').first().waitFor();
  await p5.reload();
  await p5.locator('.start-card').first().waitFor();
  await p5.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p5.evaluate(() => window.__app.go('home'));
  await p5.locator('.start-card').first().waitFor();
  await shot5('81-start-dark');
  // One tap: "Begin vandaag" starts the recommended round directly.
  await p5.locator('.begin-btn').click();
  await p5.locator('.intro-card').waitFor({ timeout: 5000 });
  await c5.close();
});

await step('speaking home: one next round on top, quests and practice collapsed, opened state remembered after reload', async () => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const pg = await c.newPage();
  pg.on('pageerror', onPageError);
  await c.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, ui: { subject: 'speak' } })); });
  const snap = async (n) => { await pg.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' }); };
  await pg.goto(BASE);
  await pg.locator('.today-card .today-go').waitFor();
  // The next round is the first card and the only filled button.
  const first = await pg.evaluate(() => document.querySelector('.speak-home .band .card, .speak-home .band .btn').className);
  if (!/today-card/.test(first)) throw new Error(`first card is not the next round: ${first}`);
  await onePrimary(pg, 'speaking home, folds closed');
  if (await pg.locator('details.speak-fold[open]').count()) throw new Error('quests and practice should start closed');
  // Closed, each fold says what is inside in one line.
  const q = (await pg.locator('details.quest-card > summary').innerText()).replace(/\s+/g, ' ');
  if (!/0\/3 · alle 3 = een streak-bevriezer/.test(q)) throw new Error(`quest summary: ${q}`);
  const pr = (await pg.locator('details.practice-fold > summary').innerText()).replace(/\s+/g, ' ');
  if (!/16 oefeningen/.test(pr)) throw new Error(`practice summary: ${pr}`);
  // Nothing is hidden for good: one tap each.
  if (await pg.locator('.quest-card .quest:visible').count()) throw new Error('quests visible while closed');
  await snap('speak-home');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-dark');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'en' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 drills' }).waitFor();
  if (await pg.locator('details.speak-fold[open]').count()) throw new Error('en: folds should start closed');
  await snap('speak-home-en-dark');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-en');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'nl' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 oefeningen' }).waitFor();
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await pg.locator('.today-card .today-go').waitFor();
  // Both summaries are real 44 px targets.
  for (const sel of ['details.quest-card > summary', 'details.practice-fold > summary']) {
    const hgt = await pg.locator(sel).evaluate((el) => el.getBoundingClientRect().height);
    if (hgt < 44) throw new Error(`${sel} is ${hgt}px tall`);
  }
  // Keyboard: the quests open with Enter on the focused summary.
  await pg.locator('details.quest-card > summary').focus();
  await pg.keyboard.press('Enter');
  await pg.locator('.quest-card .quest').first().waitFor({ state: 'visible' });
  await pg.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).ui.speakOpen || []).includes('quests'), null, { timeout: 3000 });
  await onePrimary(pg, 'speaking home, quests open');
  await pg.reload();
  await pg.locator('details.quest-card[open]').waitFor();
  if (await pg.locator('details.practice-fold[open]').count()) throw new Error('practice should still be closed');
  await pg.locator('details.practice-fold > summary').click();
  await pg.locator('details.group-basics > summary').click();
  await pg.locator('.group-basics .drill-minute').waitFor({ state: 'visible' });
  await pg.reload();
  await pg.locator('details.practice-fold[open]').waitFor();
  const ui = await pg.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.speakOpen);
  if (ui.join() !== 'quests,practice') throw new Error(`speakOpen: ${ui}`);
  await onePrimary(pg, 'speaking home, quests and practice open');
  const wide = await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  if (wide) throw new Error('horizontal scroll with the folds open');
  await snap('speak-home-open');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-open-dark');
  await pg.evaluate(() => { window.__app.updateSettings({ theme: 'light', lang: 'en' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 drills' }).waitFor();
  await snap('speak-home-open-en');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'nl' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 oefeningen' }).waitFor();
  // A drill inside the opened folds starts its round.
  await pg.locator('.group-basics .drill-minute').click();
  await pg.getByRole('button', { name: 'Start' }).waitFor({ timeout: 5000 });
  await c.close();
});

await step('one filled button per screen: speaking home, course home, every lesson step, due and situation', async () => {
  await page.goto(BASE);
  // Later steps expect untouched course progress: put it back afterwards.
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.locator('.btn-hero').waitFor();
  await onePrimary(page, 'speaking home');
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').waitFor();
  await onePrimary(page, 'course home');
  await page.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.flow' }));
  await page.locator('.module-screen .module-continue').waitFor();
  await onePrimary(page, 'module screen');
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.steps [aria-current="step"]', { hasText: 'Raden' }).waitFor();
  const labels = (await page.locator('.steps .step').allInnerTexts()).map((x) => x.trim().toUpperCase());
  if (labels.join('|') !== 'RADEN|LEZEN|VOORBEELD|CHECK') throw new Error(`steps: ${labels}`);
  const oee = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.oee'));
  const oeeQuiz = await quizOf(page, 'eng', 'flow', 'eng.flow.oee');
  const recallOf = async () => { const q = (await page.locator('.quiz-card .quiz-q').innerText().catch(() => '')).trim(); return oeeQuiz.find((r) => r.q.trim() === q); };
  // Walk the lesson: each step that has a button has exactly one filled one.
  for (let guard = 0; guard < 40; guard++) {
    if (await page.locator('.lesson-done').count()) { await onePrimary(page, 'lesson done'); break; }
    const opts = page.locator('.screen.lesson .opt:visible');
    const step = (await page.locator('.steps [aria-current="step"]').innerText().catch(() => '')).trim();
    if (await opts.count()) {
      // A choice step: the options are the action; no competing filled button.
      if (await page.locator('.btn-primary:visible').count()) throw new Error(`${step}: filled button next to the options`);
      const r = await recallOf();
      await (r ? optExact(page, '.quiz-card', r.answer) : opts.first()).click();
      continue;
    }
    const num = page.locator('.screen.lesson .quiz-num:visible');
    if (await num.count()) { const r = await recallOf(); await num.fill(r ? String(r.number) : '1'); }
    await onePrimary(page, `lesson step ${step}`);
    await page.locator('.btn-primary:visible').click();
    await page.waitForTimeout(80);
  }
  await page.locator('.lesson-done').waitFor();
  await page.locator('.steps .step-done').nth(3).waitFor();
  await page.evaluate(() => window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.screen.situation .btn-primary').first().waitFor();
  await onePrimary(page, 'situation');
  await page.evaluate(() => {
    const st = window.__app.state;
    const y = window.__app.today();
    window.__app.setState({ ...st, courseReviews: { ...st.courseReviews, 'nl|eng.flow.oee#r0': { box: 2, due: y, lesson: 'eng.flow.oee', subject: 'eng' } } });
    window.__app.go('due', { subject: 'eng', questionIds: ['eng.flow.oee#r0'] });
  });
  await page.locator('.screen.due .quiz-card').waitFor();
  if (await page.locator('.screen.due .opt').count()) {
    if (await page.locator('.btn-primary:visible').count()) throw new Error('due: filled button next to the options');
    await page.locator('.screen.due .opt').first().click();
  } else {
    await onePrimary(page, 'due');
    await page.locator('.screen.due .quiz-num').fill('1');
    await page.locator('.screen.due .btn-primary').click();
  }
  await page.locator('.screen.due .quiz-review').waitFor();
  await onePrimary(page, 'due review');
  await page.evaluate((v) => localStorage.setItem('spraakwater:v1', v), saved);
  await page.goto(BASE);
  await page.locator('.btn-hero').waitFor();
});

await step('subject bar switches to Engineering and Projects and back; speaking home unchanged', async () => {
  await page.locator('.subject-bar .subject-tab[aria-pressed="true"]', { hasText: 'Spreken' }).waitFor();
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-home .track').first().waitFor();
  await page.locator('.course-today .today-what', { hasText: 'Takt' }).waitFor();
  await shot('60-course-home');
  await clickModuleRow(page, 'Capaciteit en flow'); // the tracks stay closed under the map
  await page.locator('.module-screen .topic-row').nth(3).waitFor();
  await shot('60b-module-open');
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-home .track').first().waitFor();
  await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await page.locator('.course-pm .track').first().waitFor();
  await page.reload();
  await page.locator('.course-pm').waitFor();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('Projects home: the map is the first thing; tapping Planning opens its module screen; the field film entry is there; Engineering has its map too', async () => {
  await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await page.locator('.course-pm .map-card .subject-map').waitFor();
  // "Your next step" is the first block, directly below the Andon; the map the second (12 Dec)
  const order = await page.evaluate(() => [...document.querySelector('.course-pm').children].map((e) => e.className.split(' ')[1] || e.className).slice(0, 3));
  if (!/course-today/.test(await page.locator('.course-pm > :nth-child(3)').getAttribute('class'))) throw new Error(`next step is not first: ${order}`);
  if (!/map-card/.test(await page.locator('.course-pm > :nth-child(4)').getAttribute('class'))) throw new Error(`the map is not second: ${order}`);
  // every place is a button, 44 px at 390, the next module marked, tracks closed, no sideways scroll
  const places = await page.locator('.course-pm .map-place').evaluateAll((gs) => gs.map((g) => {
    const r = g.querySelector('.map-hit').getBoundingClientRect();
    return { role: g.getAttribute('role'), tab: g.getAttribute('tabindex'), label: g.getAttribute('aria-label'), w: r.width, h: r.height };
  }));
  // one place per Projects module of the index (18 since pm.approach and pm.formats, 15 Nov)
  const pmModules = await page.evaluate(async () => (await import('/src/content/courses/index.js')).MODULES.filter((m) => m.subject === 'pm').length);
  if (places.length !== pmModules) throw new Error(`${places.length} places, ${pmModules} modules`);
  const bad = places.filter((p) => p.role !== 'button' || p.tab !== '0' || !p.label || p.w < 43.5 || p.h < 43.5);
  if (bad.length) throw new Error(`places not buttons of 44 px: ${JSON.stringify(bad.slice(0, 2))}`);
  if (await page.locator('.course-pm .map-place.is-next').count() !== 1) throw new Error('the next module is not marked once');
  if (await page.locator('.course-pm details.track[open]').count() !== 0) throw new Error('a track is open on a subject with a map');
  if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw new Error('sideways scroll');
  // the fields are listed once (the cards below); the list of field films is gone from the home
  if (await page.locator('.course-pm .field-film').count()) throw new Error('the home still lists field films');
  await shot('map-home-pm');
  // the field film lives inside the field: on the module screen of its modules, under the field name.
  await page.locator('.course-pm .map-place[data-module="pm.plan"]').click();
  await page.locator('.module-screen .module-head .field-film .film-btn').waitFor();
  if (await page.locator('.module-screen .module-head .field-film .film-btn').count() !== 1) throw new Error('not exactly one field film button on the module screen');
  await page.locator('.module-screen .module-head .field-film .film-btn').click();
  await page.locator('.module-head .field-film .film-step[data-mode="video"] video.film-video').waitFor();
  if (await page.locator('.module-head .field-film iframe.film-frame').count()) throw new Error('the field film opened the HTML film, not the video');
  if (await page.locator('.btn-primary:visible').count() !== 1) throw new Error('more than one filled button with the field film open');
  await page.locator('.module-head .field-film .film-btn').click();
  if (await page.locator('.module-head .field-film .film-step').count()) throw new Error('the field film did not close');
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-pm .map-card').waitFor();
  // dark
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('map-home-pm-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  // keyboard: Enter on a focused place opens its module; a tap on Planning does too
  await page.locator('.course-pm .map-place[data-module="pm.run"]').focus();
  await page.keyboard.press('Enter');
  await page.locator('.module-screen').waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-pm .map-card').waitFor();
  await page.locator('.course-pm .map-place[data-module="pm.plan"]').click();
  await page.locator('.module-screen').waitFor();
  await page.locator('.module-screen', { hasText: 'Plannen' }).waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-pm .map-card').waitFor();
  // Engineering (Task 13): the map first, 26 buttons, four zones, a field film entry per field that has one, the tracks closed; Enter and a tap open the module
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-eng .map-card .subject-map').waitFor();
  if (await page.locator('.course-eng .field-film').count()) throw new Error('Engineering home still lists field films');
  if (!/course-today/.test(await page.locator('.course-eng > :nth-child(3)').getAttribute('class'))) throw new Error('Engineering: the next step is not first');
  if (!/map-card/.test(await page.locator('.course-eng > :nth-child(4)').getAttribute('class'))) throw new Error('Engineering: the map is not second');
  if (await page.locator('.course-eng .map-place[role="button"]').count() !== 26) throw new Error('Engineering: not 26 places');
  if (await page.locator('.course-eng .map-zone').count() !== 5) throw new Error('Engineering: not 5 zones');
  if (await page.locator('.course-eng .map-place.is-next').count() !== 1) throw new Error('Engineering: the next place is not marked once');
  if (await page.locator('.course-eng details.track[open]').count() !== 0) throw new Error('Engineering: the tracks should be closed under a map');
  await page.locator('.course-eng .map-place[data-module="eng.machining"]').focus();
  await page.keyboard.press('Enter');
  await page.locator('.module-screen').waitFor();
  await page.locator('.module-screen', { hasText: 'Verspanen' }).waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-eng .map-card').waitFor();
  await page.locator('.course-eng .map-place[data-module="eng.flow"]').click();
  await page.locator('.module-screen', { hasText: 'Capaciteit en flow' }).waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-eng .map-card').waitFor();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

// Review (14 Nov): the field film falls back as the module intro does: no video,
// the HTML film; no video and no HTML film, the field's blurb. The entry used to
// wait for the HTML page and vanished without it, leaving its title alone.
await step('offline (video and page not cached): Projects home field film falls back to the HTML film, then to the blurb', async () => {
  const FIELD_PAGE = /\/films\/pm\.field\.lifecycle\.html/;
  const noVideo = (r) => r.abort();
  const noPage = (r) => r.abort();
  // Takes the page out of the worker's cache; returns what to put back after.
  const dropCached = () => page.evaluate(async () => {
    const gone = [];
    for (const k of await caches.keys()) {
      const c = await caches.open(k);
      for (const req of await c.keys()) if (/pm\.field\.lifecycle\.html/.test(req.url)) { await c.delete(req); gone.push([k, req.url]); }
    }
    return gone;
  });
  let dropped = [];
  // The lifecycle field film entry, by its title (other fields have films too).
  // (the field film is on the module screen now, 12 Dec: Planning is in the lifecycle field)
  const life = () => page.locator('.module-screen .module-head .field-film');
  // Opens the field film and waits for the mode it should fall back to (the
  // step shows "video" first, until the video fails); returns the mode it has.
  const openField = async (want) => {
    await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
    await page.locator('.course-pm .map-place[data-module="pm.plan"]').click();
    await life().locator('.film-btn').waitFor({ timeout: 4000 });
    await life().locator('.film-btn').click();
    await life().locator(`.film-step[data-mode="${want}"]`).waitFor({ timeout: 5000 }).catch(() => {});
    return life().locator('.film-step').getAttribute('data-mode');
  };
  const back = async () => {
    await page.locator('.module-screen .lesson-back').click();
    await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
    await page.locator('.btn-hero').waitFor();
  };
  try {
    await ctx.route(FILM_URL, noVideo);
    if (await openField('frame') !== 'frame') throw new Error('without the video the field film did not play the HTML film');
    await back();
    await ctx.route(FIELD_PAGE, noPage);
    dropped = await dropCached();
    const mode = await openField('text').catch((e) => { throw new Error(`without video and HTML film: ${e.message.split('\n')[0]}`); });
    if (mode !== 'text') throw new Error(`without video and HTML film the mode is ${mode}, not text`);
    await life().locator('.film-stage', { hasText: 'de weg die elk project loopt' }).waitFor({ timeout: 3000 });
    await back();
  } finally {
    await ctx.unroute(FIELD_PAGE, noPage);
    await ctx.unroute(FILM_URL, noVideo);
    await page.evaluate(async (list) => { for (const [k, url] of list) await (await caches.open(k)).add(url); }, dropped);
  }
});

// Answers a lesson's quiz from the module file; the first question wrong on purpose.
// The lesson quiz as the app builds it (v16): recall, term questions, earlier
// levels, then the guess back as the last question.
async function quizOf(pg, subject, slug, lessonId) {
  return pg.evaluate(async ([sub, sl, id]) => {
    const { quizFor } = await import('/src/ui/lesson.js');
    const { glossary } = await import('/src/core/course.js');
    const mod = await window.__app.openModuleTerms(sub, `${sub}.${sl}`);
    const lesson = mod.lessons.find((l) => l.id === id);
    return quizFor(window.__app.t, lesson, mod, glossary([{ ...mod, id: `${sub}.${sl}` }]), []);
  }, [subject, slug, lessonId]);
}
// An answer option by its exact text (term options can share a prefix).
function optExact(pg, scope, text) {
  const esc = String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return pg.locator(`${scope} .opt`).filter({ hasText: new RegExp(`^\\s*${esc}\\s*$`) }).first();
}

async function playLesson(pg, subject, slug, lessonId, { missFirst = true, reviewShot = null } = {}) {
  const lesson = await pg.evaluate(async ([sub, sl, id]) => (await import(`/src/content/courses/${sub}/${sl}.nl.js`)).default.lessons.find((l) => l.id === id), [subject, slug, lessonId]);
  const quiz = await quizOf(pg, subject, slug, lessonId);
  lesson.quiz = quiz;
  for (const q of lesson.pre) {
    if ('number' in q) { await pg.locator('.pre-card .quiz-num').fill('1'); await pg.locator('.lesson > .pre-next').click(); }
    else await pg.locator('.pre-card .opt').first().click();
    await pg.locator('.lesson > .pre-next', { hasText: 'Verder' }).click();
  }
  // A film lesson has a Film step instead of the reading and no Voorbeeld (Raden · Film · Check).
  const readSel = lesson.film ? '.film-card' : '.teach-card';
  // Always a way back: from the first read block to the last guess, which shows the guess kept, not a new question.
  await pg.locator(readSel).waitFor();
  // A term in the text explains itself on a tap, and closes again.
  if (lessonId === 'eng.flow.takt') {
    const term = pg.locator('.teach-card .term').first();
    await term.click();
    await pg.locator('.teach-card .term-def:not([hidden])', { hasText: 'Takttijd' }).waitFor();
    if (await term.getAttribute('aria-expanded') !== 'true') throw new Error('term not marked open');
    // In Dutch the English word is shown next to the term, and in its definition.
    if (!(await pg.locator('.teach-card .term-en[lang="en"]').count())) throw new Error('no English word next to the Dutch term');
    if (!(await pg.locator('.teach-card .term-def .term-en', { hasText: 'EN:' }).count())) throw new Error('no English word in the definition');
    await pg.screenshot({ path: `${out}/105-term-open.png` });
    await term.click();
    if (await pg.locator('.teach-card .term-def:not([hidden])').count()) throw new Error('term definition did not close');
  }
  await pg.locator('.lesson > .lesson-back').click();
  await pg.locator('.pre-card').waitFor();
  if (await pg.locator('.pre-card .opt').count()) throw new Error('going back asked the guess again');
  await pg.locator('.lesson > .pre-next', { hasText: 'Verder' }).click();
  await pg.locator(readSel).waitFor();
  if (lesson.film) await pg.locator('.lesson > .film-next').click();
  else for (let i = 0; i < lesson.teach.length; i++) await pg.locator('.lesson > .btn-primary', { hasText: 'Verder' }).click();
  if (lesson.film) { /* v16: the film shows the worked example; straight to the check */ }
  else if (lesson.example.kind === 'faded') { await pg.locator('.reveal-btn').click(); await pg.locator('.example-card .btn-primary').click(); }
  else await pg.locator('.lesson > .btn-primary', { hasText: 'Verder' }).click();
  const answer = async (q, wrong) => {
    if ('number' in q) {
      await pg.locator('.quiz-card .quiz-num').fill(String(wrong ? q.number + 1000 : q.number).replace('.', ','));
      await pg.locator('.quiz-card .btn-primary').click();
    } else {
      const pick = wrong ? q.options.find((o) => o !== q.answer) : q.answer;
      await optExact(pg, '.quiz-card', pick).click();
    }
  };
  // 5–8 questions by level, then the guess back as one extra (v16).
  await pg.locator('.quiz-card .quiz-progress', { hasText: `1/${quiz.length}` }).waitFor({ timeout: 5000 });
  for (let i = 0; i < quiz.length; i++) {
    if ('guess' in quiz[i]) await pg.locator('.quiz-card .quiz-guess', { hasText: 'Terug naar' }).waitFor();
    if (i === 1 && i < quiz.length - 1) {
      // An accidental wrong tap, taken back with 'Vorige vraag': it never counts as a miss.
      await answer(quiz[1], true);
      await pg.locator('.quiz-card .quiz-back').click();
      const prog = (await pg.locator('.quiz-card .quiz-progress').innerText()).trim();
      if (!prog.startsWith('2/')) throw new Error(`back did not return to question 2: ${prog}`);
      if (await pg.locator('.quiz-card .btn-primary, .quiz-card .opt').count() < 1) throw new Error('no answer controls after back');
    }
    await answer(quiz[i], missFirst && i === 0);
  }
  await pg.locator('.quiz-review').waitFor();
  // The guess back in the review: guess at the start, answer now, right answer.
  if (lesson.pre.length && (await pg.locator('.quiz-review .guess-row-back .guess-step').count()) !== 3) throw new Error('no guess → now → right answer in the review');
  if (reviewShot) await shot(reviewShot);
  if (missFirst) {
    if (await pg.locator('.review-row.miss').count() !== 1) throw new Error('expected one miss in review');
    await pg.locator('.quiz-review .btn-primary').click();
    await answer(quiz[0], false);
    await pg.locator('.quiz-review').waitFor();
  }
  await pg.locator('.quiz-review .btn-primary').click();
  await pg.locator('.lesson-done').waitFor();
  if (!(await pg.locator('.guess-review .review-row').count())) throw new Error('no feedback on the guesses');
  return lesson;
}

await step('where you left off: a lesson left before the end comes back on top of the course (v16)', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').waitFor();
  const title = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.bottleneck').title);
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.bottleneck' }));
  await page.locator('.pre-card').waitFor();
  await page.locator('.round-top .icon-btn').first().click();
  await page.locator('.course-today .today-what', { hasText: title }).waitFor();
  await page.locator('.course-today .today-why', { hasText: 'Ga verder waar je was' }).waitFor();
  await page.evaluate((s) => localStorage.setItem('spraakwater:v1', s), saved);
  await page.reload();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('a full lesson: guess, read, example, quiz with one miss, review, pass', async () => {
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').click();
  await page.locator('.pre-card').waitFor();
  await shot('61a-lesson-pre');
  const lesson = await playLesson(page, 'eng', 'flow', 'eng.flow.takt', { reviewShot: '61r-quiz-review' });
  if (!(await page.locator('.lesson-done').textContent()).includes('+20')) throw new Error('no +20 XP');
  await shot('61-lesson-done');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.courses.eng.lessons['eng.flow.takt'].passed) throw new Error('lesson not passed');
  if (st.courseReviews['nl|eng.flow.takt#r0'].box !== 1 || st.courseReviews['nl|eng.flow.takt#r1'].box !== 2) throw new Error('queue boxes wrong');
  if (lesson.recall.length !== Object.keys(st.courseReviews).length) throw new Error('not every question scheduled');
  await page.locator('.lesson-done ~ .btn', { hasText: 'Terug naar de cursus' }).click();
  await page.locator('.course-today .today-what', { hasText: /Lijnbalancering|De bottleneck/ }).waitFor();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('due session: 4 due questions, answered, XP and boxes move', async () => {
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const y = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.courseReviews = Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|eng.flow.takt#r${i}`, { box: 2, due: y, lesson: 'eng.flow.takt', subject: 'eng' }]));
    st.ui = { ...(st.ui || {}), subject: 'eng' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.due-card', { hasText: '4' }).click();
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons[0]);
  for (let i = 0; i < 4; i++) {
    const text = await page.locator('.quiz-card .quiz-q').textContent();
    const q = lesson.recall.find((x) => x.q === text);
    if ('number' in q) { await page.locator('.quiz-card .quiz-num').fill(String(q.number)); await page.locator('.quiz-card .btn-primary').click(); }
    else await page.locator('.quiz-card .opt', { hasText: q.answer }).first().click();
  }
  await page.locator('.quiz-review .btn-primary').click();
  await page.locator('.due-done').waitFor();
  await shot('62-due-done');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (![0, 1, 2, 3].every((i) => st.courseReviews[`nl|eng.flow.takt#r${i}`].box === 3)) throw new Error('boxes did not move to 3');
});

await step('situation without a key: answer, self-rate 2 of 3, 10 XP once; glossary search; course progress', async () => {
  await page.evaluate(() => window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt' }));
  await page.locator('.sit-answer').fill('Welke takt rekenen we, en hoeveel netto beschikbare tijd zit er per dienst in?');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.rubric-line input').nth(0).check();
  await page.locator('.rubric-line input').nth(2).check();
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.sit-result', { hasText: '2 van 3' }).waitFor();
  if (!(await page.locator('.sit-result').textContent()).includes('+10 XP')) throw new Error('no situation XP');
  await shot('63-situation');
  await page.evaluate(() => window.__app.go('glossary', { subject: 'eng' }));
  await page.locator('.glossary .term').first().waitFor();
  await page.locator('.glossary input[type=search]').fill('takt');
  await page.locator('.glossary .term', { hasText: /takt/i }).first().waitFor();
  await shot('65-glossary');
  await page.evaluate(() => window.__app.go('progress'));
  await page.locator('.course-progress .strip i.on').first().waitFor();
  await shot('64-progress-course');
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.screen.progress .stats').waitFor();
  await page.evaluate(() => window.__app.go('home'));
  await page.locator('.btn-hero').waitFor();
});

// Puts back a saved blob through the app too: the page writes its own state on the way out.
const restoreState = async (saved) => {
  await page.evaluate((v) => { window.__app.setState(JSON.parse(v)); localStorage.setItem('spraakwater:v1', v); }, saved);
  await page.goto(BASE);
  await page.locator('.btn-hero').waitFor();
};

await step('pushback without a key: two objections from the lesson, self-rate 2, the model reply; 0 XP', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => window.__app.updateSettings({ apiKey: '' }));
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/pm/intake.nl.js')).default.lessons.find((l) => l.id === 'pm.intake.ask'));
  // Opened as if from the module screen (v17 Task 6b): "Klaar" at the end returns there.
  await page.evaluate(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask', from: 'module' }));
  await page.locator('.sit-answer').fill('Waar gaan die 42 punten nu naartoe, en welke perslijn raakt jullie leveringen het meest?');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.rubric-line input').nth(1).check();
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.sit-result').waitFor();
  await onePrimary(page, 'situation result with pushback');
  const xp0 = await page.evaluate(() => window.__app.state.xp);
  await page.locator('.situation .pb-open').click();
  await page.locator('.pb-they', { hasText: lesson.situation.pushback.lines[0] }).waitFor();
  await onePrimary(page, 'pushback turn 1');
  await shot('96-pushback-turn');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('96-pushback-turn-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  // An empty reply is not sent.
  await page.locator('.situation > .btn-primary', { hasText: 'Antwoorden' }).click();
  await page.locator('.pb-they', { hasText: lesson.situation.pushback.lines[0] }).waitFor();
  await page.locator('.pb-answer').fill('Klopt, jij kent de persen beter. Laat me deze week de verliesverdeling zien.');
  await page.locator('.situation > .btn-primary', { hasText: 'Antwoorden' }).click();
  await page.locator('.pb-they', { hasText: lesson.situation.pushback.lines[1] }).waitFor();
  await onePrimary(page, 'pushback turn 2');
  await page.locator('.pb-answer').fill('Eén week kijken, maandag zet ik het team op het grootste verlies.');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.pb-card .rubric-line', { hasText: lesson.situation.pushback.rubric[0] }).waitFor();
  await onePrimary(page, 'pushback self-rating');
  await shot('97-pushback-grade');
  await page.locator('.pb-card .rubric-line input').nth(0).check();
  await page.locator('.pb-card .rubric-line input').nth(2).check();
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.pb-result', { hasText: '2 van 3' }).waitFor();
  await page.locator('.pb-result .said', { hasText: lesson.situation.pushback.model.slice(0, 40) }).waitFor();
  await onePrimary(page, 'pushback result');
  await shot('97b-pushback-model');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const pb = st.courses.pm.lessons['pm.intake.ask'].pushback;
  if (!pb || pb.pts !== 2 || typeof pb.ts !== 'number') throw new Error(`pushback not saved: ${JSON.stringify(pb)}`);
  if (st.xp !== xp0) throw new Error('pushback gave XP');
  if (st.courses.pm.sessions.some((x) => x.kind !== 'situation')) throw new Error('pushback logged a session');
  await page.locator('.situation > .btn-primary', { hasText: 'Klaar' }).click();
  await page.locator('.module-screen .module-screen-title', { hasText: 'Intake' }).waitFor();
  await restoreState(saved);
});

await step('pushback with a stubbed coach: the coach plays the other person, its text shows as text, then grades', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => { window.__fakeGrade = true; window.__pbReqs = []; window.__app.updateSettings({ apiKey: 'sk-test' }); });
  await page.evaluate(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }));
  await page.locator('.sit-answer').fill('Waar zit het verlies per perslijn?');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.sit-result').waitFor();
  await page.locator('.situation .pb-open').click();
  const they = page.locator('.pb-they', { hasText: 'wie' });
  await they.waitFor();
  if (await page.locator('.pb-they b').count()) throw new Error('coach reply rendered as html');
  if (!(await they.textContent()).includes('<b>wie</b>')) throw new Error('coach reply not shown as text');
  await onePrimary(page, 'pushback turn with coach');
  await page.locator('.pb-answer').fill('Dat betalen we uit de besparing op stilstand.');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.pb-they', { hasText: 'wie' }).waitFor();
  await page.locator('.pb-answer').fill('Twee weken proef op één lijn, dan beslis jij.');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.pb-result', { hasText: '2 van 3' }).waitFor();
  await page.locator('.pb-result .note', { hasText: 'concrete volgende stap' }).waitFor();
  await onePrimary(page, 'pushback coach result');
  const reqs = await page.evaluate(() => window.__pbReqs.map((r) => JSON.stringify(r)));
  if (reqs.length !== 2) throw new Error(`expected 2 pushback requests, got ${reqs.length}`);
  if (!reqs[1].includes('Waar zit het verlies per perslijn?') || !reqs[1].includes('Dat betalen we uit de besparing')) throw new Error('request lacks his answers');
  if (/work context/i.test(reqs[0])) throw new Error('empty context was sent');
  await page.evaluate(() => { window.__fakeGrade = false; });
  await restoreState(saved);
});

await step('coach context: saved in Settings, a fresh scene from a stubbed coach shows as text; a malformed one keeps the lesson scene', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => { window.__app.updateSettings({ apiKey: 'sk-test' }); window.__app.go('settings'); });
  const ctx = page.locator('.ctx-input');
  await ctx.fill('Ik plan MS-werk bij een netbeheerder en help maakbedrijven met hun OEE.');
  await ctx.blur();
  await page.waitForFunction(() => (window.__app.state.settings.context || '').startsWith('Ik plan MS-werk'));
  await ctx.scrollIntoViewIfNeeded();
  await shot('98-settings-context');
  const oee = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.oee'));
  await page.evaluate(() => { window.__sceneMode = 'good'; window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }); });
  await page.locator('.scene-new').waitFor();
  await onePrimary(page, 'situation with a fresh-scene button');
  await page.locator('.scene-new').click();
  const scene = page.locator('.sit-scene', { hasText: 'Enexis-depot' });
  await scene.waitFor();
  if (await page.locator('.sit-scene i').count()) throw new Error('fresh scene rendered as html');
  if (!(await scene.textContent()).includes('<i>OEE</i>')) throw new Error('fresh scene not shown as text');
  await onePrimary(page, 'fresh scene');
  const req = await page.evaluate(() => JSON.stringify(window.__sceneReq));
  if (!req.includes('Ik plan MS-werk')) throw new Error('scene request lacks his context');
  if (oee.teach.some((b) => req.includes(b.slice(0, 40)))) throw new Error('scene request carries teach text');
  await shot('99-fresh-scene');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('99-fresh-scene-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  await page.locator('.sit-answer').fill('Waar gaan de 39 punten heen, per verliessoort?');
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.rubric-line', { hasText: 'Vraagt naar de verliesverdeling' }).locator('input').check();
  await page.locator('.situation > .btn-primary').click();
  await page.locator('.sit-result', { hasText: '1 van 3' }).waitFor();
  if (await page.locator('.pb-open').count()) throw new Error('pushback offered on a generated scene');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (st.courses.eng.lessons['eng.flow.oee'].situation.pts !== 1) throw new Error('fresh scene points not saved under the lesson');
  await page.evaluate(() => { window.__sceneMode = 'bad'; window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }); });
  await page.locator('.scene-new').click();
  await page.locator('.scene-note').waitFor();
  if ((await page.locator('.sit-scene').textContent()).replace(/\s+/g, '') !== oee.situation.scene.replace(/\s+/g, '')) throw new Error('malformed scene did not keep the lesson scene');
  await onePrimary(page, 'scene note');
  await restoreState(saved);
});

await step('explain it back: one filled button on the last reading step with a key; without a key, a self-check of the terms on the done card', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => window.__app.updateSettings({ apiKey: 'sk-test', context: 'Ik plan MS-werk' }));
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.oee'));
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  for (const q of lesson.pre) {
    if ('number' in q) { await page.locator('.pre-card .quiz-num').fill('1'); await page.locator('.lesson > .pre-next').click(); }
    else await page.locator('.pre-card .opt').first().click();
    await page.locator('.lesson > .pre-next').click();
  }
  for (let i = 0; i < lesson.teach.length - 1; i++) await page.locator('.lesson > .btn-primary').click();
  await page.locator('.explain .btn-ghost', { hasText: 'Leg dit uit voor mijn situatie' }).click();
  await page.locator('.explain-ask input').waitFor();
  if ((await page.locator('.explain-ask input').inputValue()) !== 'Ik plan MS-werk') throw new Error('explain box not prefilled from his context');
  await onePrimary(page, 'last teach card with the explain box open');
  await page.evaluate(() => window.__app.updateSettings({ apiKey: '' }));
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor();
  await playLesson(page, 'eng', 'flow', 'eng.flow.oee', { missFirst: false });
  const xp0 = await page.evaluate(() => window.__app.state.xp);
  if (await page.locator('details.explain-back[open]').count()) throw new Error('explain-back open by default');
  await page.locator('details.explain-back > summary').click();
  await page.locator('.eb-text').fill('OEE is beschikbaarheid maal prestatie maal kwaliteit; zo zie je waar de tijd van een lijn heen gaat.');
  await page.locator('.explain-back .rubric-line input').nth(0).check();
  await page.locator('.explain-back .rubric-line input').nth(1).check();
  await page.locator('.eb-count', { hasText: `2 van ${lesson.terms.length}` }).waitFor();
  await onePrimary(page, 'lesson done with explain-back open');
  await page.locator('details.explain-back').scrollIntoViewIfNeeded();
  await shot('100-explain-back');
  if ((await page.evaluate(() => window.__app.state.xp)) !== xp0) throw new Error('explain-back gave XP');
  await restoreState(saved);
});

await step('a lesson with a figure shows it under the last reading block', async () => {
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.bottleneck' }));
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.bottleneck'));
  for (const q of lesson.pre) {
    if ('number' in q) { await page.locator('.pre-card .quiz-num').fill('1'); await page.locator('.lesson > .pre-next').click(); }
    else await page.locator('.pre-card .opt').first().click();
    await page.locator('.lesson > .pre-next').click();
  }
  for (let i = 0; i < lesson.teach.length - 1; i++) await page.locator('.lesson > .btn-primary').click();
  const frame = page.locator('.figure-wrap iframe.figure-frame');
  await frame.waitFor();
  // srcdoc with the parameters in the frame name: offline-safe, like the films
  if (await frame.getAttribute('src')) throw new Error('figure frame has a src: offline it would be empty');
  if (!(await frame.getAttribute('name')).startsWith('?theme=')) throw new Error('figure frame name');
  if (!(await frame.evaluate((f) => f.srcdoc.includes('id="vp-phone"')))) throw new Error('figure srcdoc');
  await page.frameLocator('.figure-frame').locator('svg').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(800);
  await shot('67-figure');
  await page.evaluate(() => window.__app.go('home'));
});

// v14b: in a lesson with a film the Film step replaces the reading. The video
// comes from the public Supabase bucket; the network is stubbed here: a tiny
// real MP4 for "uploaded", an aborted request for "not there". Its own context
// without the service worker, so the stubs see every request.
await step('films: a film lesson shows Raden · Film · Check, plays the video with captions, Lees mee opens, falls back to the HTML film', async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await cf.addInitScript(FAKE_SPEECH);
  let filmMode = 'ok';
  const asked = [];
  await cf.route(FILM_URL, (r) => { asked.push(r.request().url()); return filmMode === 'ok' ? fulfillStub(r) : r.abort('failed'); });
  const p = await cf.newPage();
  const bad = [];
  p.on('pageerror', onPageError);
  // the stubs fail on purpose: the aborted video (ERR_FAILED) and the missing film page (404)
  p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource: (net::ERR_FAILED|the server responded with a status of 404)/.test(m.text())) bad.push(m.text()); });
  const shotF = async (n) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  await p.goto(BASE);
  // the opener of this level is already seen (the opener has its own step)
  await p.evaluate(() => localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, courses: { eng: { lessons: {}, sessions: [], seenLevels: ['eng.machining/turning#2'] } } })));
  await p.reload();
  const open = async () => {
    await p.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.machining', lessonId: 'eng.machining.cutting' }));
    const lang = await p.evaluate(() => window.__app.lang);
    const lesson = await p.evaluate(async (l) => (await import(`/src/content/courses/eng/machining.${l}.js`)).default.lessons.find((x) => x.id === 'eng.machining.cutting'), lang);
    await p.locator('.pre-card').waitFor();
    for (const q of lesson.pre) {
      if ('number' in q) { await p.locator('.pre-card .quiz-num').fill('1'); await p.locator('.lesson > .pre-next').click(); }
      else await p.locator('.pre-card .opt').first().click();
      await p.locator('.lesson > .pre-next').click();
    }
    return lesson;
  };
  const lesson = await open();
  // the steps: Film instead of Lezen
  const stepsOf = async () => (await p.locator('.steps .step').allTextContents()).map((x) => x.trim()).join('|');
  if ((await stepsOf()) !== 'Raden|Film|Check') throw new Error(`steps: ${await stepsOf()}`);
  if (await p.locator('.teach-card').count()) throw new Error('the reading is shown in a film lesson');
  // the video, with a captions track in the app language and a poster
  const video = p.locator('.film-card video.film-video');
  await video.waitFor({ timeout: 5000 });
  const v = await video.evaluate((el) => ({ controls: el.controls, inline: el.hasAttribute('playsinline'), poster: el.getAttribute('poster'), src: el.src, track: el.querySelector('track') && { kind: el.querySelector('track').kind, lang: el.querySelector('track').srclang, src: el.querySelector('track').getAttribute('src') } }));
  if (!v.controls || !v.inline) throw new Error(`video attributes: ${JSON.stringify(v)}`);
  if (!/\/storage\/v1\/object\/public\/films\/eng\.machining\.cutting\/nl\.mp4\?v=\d+$/.test(v.src)) throw new Error(`video src ${v.src}`);
  if (!v.track || v.track.kind !== 'captions' || v.track.lang !== 'nl' || v.track.src !== 'src/content/courses/films/eng.machining.cutting.nl.vtt') throw new Error(`track ${JSON.stringify(v.track)}`);
  if (v.poster !== 'src/content/courses/films/eng.machining.cutting.jpg') throw new Error(`poster ${v.poster}`);
  if (STUB_MP4.length) await p.waitForFunction(() => document.querySelector('.film-video').readyState >= 1, null, { timeout: 8000 });
  if (await p.locator('.film-card .film-frame').count()) throw new Error('fallback frame while the video plays');
  // one primary; Lees mee is closed, opens, and holds the spoken script with terms
  if ((await p.locator('.lesson .btn-primary').count()) !== 1) throw new Error('not exactly one primary on the Film step');
  const read = p.locator('.film-card details.read-along');
  await read.locator('summary').waitFor({ timeout: 5000 });
  if ((await read.locator('summary').innerText()).trim() !== 'Lees mee') throw new Error('no Lees mee');
  if (await read.evaluate((d) => d.open)) throw new Error('Lees mee open by default');
  await read.locator('summary').click();
  await read.locator('.read-scene').first().waitFor();
  const script = await read.innerText();
  if (!/wisselplaat \(carbide insert\)/.test(script) || (await read.locator('.read-scene').count()) !== 5) throw new Error(`read along: ${script.slice(0, 200)}`);
  await p.waitForTimeout(400);
  await shotF('118-lesson-film-step');
  // forward to the check (no Voorbeeld after a film, v16) and back to the film
  await p.locator('.lesson > .film-next').click();
  await p.locator('.quiz-card').waitFor();
  if (await p.locator('.example-card').count()) throw new Error('a film lesson still shows the worked example');
  await p.locator('.quiz-card .lesson-back').click();
  await p.locator('.film-card video.film-video').waitFor({ timeout: 5000 });
  // the step indicator jumps back to it like any done step
  await p.locator('.lesson > .film-next').click();
  await p.locator('.quiz-card').waitFor();
  await p.locator('.steps .step-jump', { hasText: 'Film' }).click();
  await p.locator('.film-card').waitFor();
  // a lesson without a film keeps Lezen
  await p.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await p.locator('.pre-card').waitFor();
  if ((await stepsOf()) !== 'Raden|Lezen|Voorbeeld|Check') throw new Error(`a lesson without a film lost Lezen or Voorbeeld: ${await stepsOf()}`);
  // English: the video, captions and script in English
  await p.evaluate(() => window.__app.updateSettings({ lang: 'en' }));
  await open();
  await p.locator('.film-card video.film-video').waitFor({ timeout: 5000 });
  const en = await p.locator('.film-video').evaluate((el) => [el.src, el.querySelector('track').srclang, el.querySelector('track').label]);
  if (!/\/eng\.machining\.cutting\/en\.mp4\?v=\d+$/.test(en[0]) || en[1] !== 'en' || en[2] !== 'English captions') throw new Error(`en video ${en}`);
  await p.locator('details.read-along summary').waitFor({ timeout: 5000 });
  if ((await p.locator('details.read-along summary').innerText()).trim() !== 'Read along') throw new Error('no Read along');
  if ((await stepsOf()) !== 'Guess|Film|Check') throw new Error(`en steps ${await stepsOf()}`);
  await p.evaluate(() => window.__app.updateSettings({ lang: 'nl' }));
  // not uploaded (or offline and not cached): the HTML film plays in its sandboxed frame
  filmMode = 'fail';
  await open();
  const frame = p.locator('.film-card iframe.film-frame');
  await frame.waitFor({ timeout: 8000 });
  if ((await frame.getAttribute('sandbox')) !== 'allow-scripts') throw new Error('fallback frame not sandboxed');
  if (!/^\?theme=(light|dark)&lang=nl&level=2/.test(await frame.getAttribute('name'))) throw new Error(`fallback params ${await frame.getAttribute('name')}`);
  await p.frameLocator('.film-card .film-frame').locator('.fp-poster-go').waitFor({ timeout: 8000 });
  if (!(await p.locator('.film-note').innerText()).includes('geanimeerde versie')) throw new Error('no fallback note');
  if (!(await p.locator('details.read-along').count())) throw new Error('Lees mee gone in the fallback');
  if (await p.locator('.film-card video').count()) throw new Error('video still shown after it failed');
  // the fallback film narrates through the app: it says the narration script
  await p.evaluate(() => {
    window.__spoken = [];
    window.speechSynthesis.speak = (u) => { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 300); };
  });
  await p.frameLocator('.film-card .film-frame').locator('.fp-poster-go').click();
  await p.waitForFunction(() => window.__spoken.length >= 1, null, { timeout: 8000 });
  const said = await p.evaluate(() => window.__spoken[0]);
  if (!/^Een CNC-draaibank van dichtbij\./.test(said)) throw new Error(`fallback narration: ${said}`);
  await shotF('119-lesson-film-fallback');
  // leaving the step closes the frame
  await p.locator('.lesson > .film-next').click();
  if (await p.locator('.film-frame').count()) throw new Error('film frame left open on the next step');
  // no film page either: the lesson's own text, so he is never stuck
  await cf.route(/films\/eng\.machining\.cutting\.html/, (r) => r.fulfill({ status: 404, body: '' }));
  await open();
  await p.locator('.film-card .teach-text').waitFor({ timeout: 8000 });
  if (!(await p.locator('.film-card .teach-text').innerText()).includes(lesson.teach.at(-1).slice(-25))) throw new Error('text fallback without the lesson text');
  if (await p.locator('details.read-along:not([hidden])').count()) throw new Error('Lees mee without a script');
  if (!asked.length) throw new Error('the video URL was never asked for');
  await cf.close();
  if (bad.length) throw new Error(`console errors: ${bad.join(' | ')}`);
});

await step('sync: send a login link; a signed-in device merges the cloud state without losing local rounds', async () => {
  const FAKE_SUPABASE = `
    const store = JSON.parse(localStorage.getItem('__fakeCloud') || 'null') || { row: null };
    const save = () => localStorage.setItem('__fakeCloud', JSON.stringify(store));
    const user = { id: 'u1', email: 'merijn@example.com' };
    export function createClient() {
      return {
        auth: {
          getSession: async () => ({ data: { session: { user } } }),
          signInWithOtp: async ({ email }) => { localStorage.setItem('__otp', email); return { error: null }; },
          signOut: async () => ({ error: null }),
        },
        from: () => ({
          select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: store.row, error: null }) }) }),
          upsert: async (row) => { store.row = row; save(); return { error: null }; },
        }),
      };
    }`;
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.route('**/@supabase/supabase-js@*', (r) => r.fulfill({ contentType: 'application/javascript', body: FAKE_SUPABASE }));
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.sync-card input[type=email]').fill('merijn@example.com');
  await page.locator('.sync-card .btn', { hasText: 'Stuur inloglink' }).click();
  await page.locator('.sync-note', { hasText: 'Inloglink gestuurd' }).waitFor();
  if (await page.evaluate(() => localStorage.getItem('__otp')) !== 'merijn@example.com') throw new Error('no login request');
  await shot('68-sync-send');
  // The other device already uploaded a round this one never saw.
  const localTs = await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const remote = { ...st, settings: undefined, ui: undefined, xp: st.xp + 500, history: [{ ts: 42, drill: 'minute', promptId: 'topic:t01', lang: 'nl', mode: 'type', durationS: 40, transcript: 'x', metrics: { words: 60, wpm: 90, fillerCount: 1, fillerRate: 1.5, fillers: {} }, rating: 3, xp: 20 }] };
    localStorage.setItem('__fakeCloud', JSON.stringify({ row: { user_id: 'u1', state: remote } }));
    localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, settings: { ...st.settings, syncOn: true } }));
    return st.history.map((e) => e.ts);
  });
  await page.reload();
  await page.waitForFunction(() => window.__app.syncer && window.__app.syncer.status().lastSync);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.history.some((e) => e.ts === 42)) throw new Error('remote round not merged');
  if (!localTs.every((ts) => st.history.some((e) => e.ts === ts))) throw new Error('a local round was lost');
  const cloud = await page.evaluate(() => JSON.parse(localStorage.getItem('__fakeCloud')).row.state);
  if ('settings' in cloud) throw new Error('settings were uploaded');
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.sync-card', { hasText: 'Synchroniseren staat aan' }).waitFor();
  await shot('69-sync-on');
  await page.locator('.sync-card .btn', { hasText: 'Synchroniseren uitzetten' }).click();
  await page.locator('.sync-card input[type=email]').waitFor();
  await page.unroute('**/@supabase/supabase-js@*');
  // Leave the state as later steps expect it: no merged round, sync off.
  await page.evaluate((st) => { localStorage.removeItem('__fakeCloud'); localStorage.removeItem('__otp'); localStorage.setItem('spraakwater:v1', st); }, saved);
  await page.reload();
  await page.locator('.btn-hero').waitFor();
});

await step('changing a setting keeps the scroll position', async () => {
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.screen.settings').waitFor();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(200);
  const before = await page.evaluate(() => window.scrollY);
  if (before < 200) throw new Error(`settings page too short to test (${before})`);
  await page.evaluate(() => window.__app.updateSettings({ sound: false }));
  await page.evaluate(() => window.__app.go('settings'));
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => window.scrollY);
  if (Math.abs(after - before) > 40) throw new Error(`scroll jumped from ${before} to ${after}`);
  await page.evaluate(() => { window.__app.updateSettings({ sound: true }); window.__app.go('home'); });
});

await step('a lesson whose module fails to load shows a retry, then loads', async () => {
  const c4 = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await c4.addInitScript(() => localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'pm' } })));
  const p4 = await c4.newPage();
  let block = true;
  await c4.route(/courses\/pm\/intake\.nl\.js/, (r) => (block ? r.fulfill({ status: 404, body: '' }) : r.continue()));
  await p4.goto(BASE);
  await p4.locator('.course-pm').waitFor();
  await p4.evaluate(() => window.__app.go('lesson', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }));
  await p4.locator('.load-error').waitFor();
  await p4.screenshot({ path: `${out}/61b-load-error.png` });
  block = false;
  await p4.locator('.load-error .btn-primary').click();
  await p4.locator('.pre-card').waitFor();
  await c4.close();
});

await step('lesson: 3 rounds', async () => {
  await page.locator('.btn-hero').click();
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Start' }).click();
    const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
    if (await ready.isVisible().catch(() => false)) { if (i === 0) await shot('02-prep'); await ready.click(); }
    // Spoken-cue drills talk first; wait until it is his turn.
    await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
    await page.waitForTimeout(1300);
    if (i === 0) {
      await page.locator('.clean-chip', { hasText: 'schone reeks' }).waitFor();
      await shot('03-answer');
    }
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor();
    await page.locator('.coach-card .scores').waitFor({ timeout: 5000 });
    await page.locator('.rate-btn').nth(3).click();
    if (i === 0) await shot('04-feedback');
    await page.getByRole('button', { name: /Volgende|Afronden/ }).click();
  }
  await page.getByText('Les voltooid').waitFor();
  await shot('05-done');
});

await step('coach request is well-formed', async () => {
  const req = await page.evaluate(() => window.__coachReq);
  const opts = await page.evaluate(() => window.__coachOpts);
  if (req.model !== 'claude-opus-5-5' || req.fallbacks !== 'default' || !opts.dangerouslyAllowBrowser) throw new Error(JSON.stringify(req).slice(0, 200));
  if (!/Um so I think/.test(req.messages[0].content)) throw new Error('transcript missing');
});

await step('state persisted after reload', async () => {
  await page.getByRole('button', { name: 'Terug naar home' }).click();
  await page.reload();
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (st.history.length !== 3) throw new Error(`history ${st.history.length}`);
  if (st.streak.count !== 1) throw new Error('streak');
  if (!(st.xp > 0)) throw new Error('xp');
  const dup = st.history.find((h) => /(\bUm so I think\b.*){2}/.test(h.transcript));
  if (dup) throw new Error(`duplicated transcript in ${dup.drill} (${dup.durationS}s): ${dup.transcript}`);
  await shot('06-home-after');
});

await step('mic denied falls back to typing', async () => {
  await page.evaluate(() => { window.__speechMode = 'deny'; });
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').waitFor({ timeout: 3000 });
  await page.locator('textarea').fill('Dit is een getypt antwoord over het onderwerp met genoeg woorden erin');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await page.evaluate(() => { window.__speechMode = 'ok'; });
});

await step('network speech error falls back to typing without restart loop', async () => {
  await page.goto(BASE);
  await page.evaluate(() => { window.__speechMode = 'network'; window.__recStarts = 0; });
  await page.locator('.drill-prep').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').waitFor({ timeout: 3000 });
  await page.waitForTimeout(600);
  const starts = await page.evaluate(() => window.__recStarts);
  if (starts !== 1) throw new Error(`recognizer started ${starts} times`);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
});

await step('quitting mid-round stays home', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.waitForTimeout(2000);
  const screen = await page.evaluate(() => document.getElementById('app').dataset.screen);
  if (screen !== 'home') throw new Error(`ended on ${screen}`);
});

await step('live conversation: 4 turns then feedback with dialogue', async () => {
  await page.goto(BASE);
  await page.locator('.convo-card:not(.target-card)').click();
  await page.getByRole('button', { name: 'Start' }).click();
  for (let i = 0; i < 4; i++) {
    const mic = page.getByRole('button', { name: /Tik en praat/ });
    await mic.waitFor({ timeout: 15000 });
    await mic.click();
    await page.waitForTimeout(1100);
    if (i === 0) await shot('10-convo');
    await page.getByRole('button', { name: /Verstuur/ }).click();
  }
  await page.locator('.chat-controls .btn-primary', { hasText: 'Afronden' }).waitFor({ timeout: 15000 });
  await shot('11-convo-end');
  await page.locator('.chat-controls .btn-primary', { hasText: 'Afronden' }).click();
  await page.locator('.coach-card .scores').waitFor({ timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!/Them: /.test(req.messages[0].content) || !/Him: /.test(req.messages[0].content)) throw new Error('dialogue missing in coach request');
  const n = await page.evaluate(() => window.__partnerReqs);
  if (n !== 4) throw new Error(`partner called ${n} times`);
});

await step('story chain shows a twist and passes it to the coach', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.story = 5;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-story').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.twist:not([hidden])').waitFor({ timeout: 12000 });
  await shot('12-story');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.coach-card .scores').waitFor({ timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!/Twists that appeared, in order: (?!\(none\))/.test(req.messages[0].content)) throw new Error('twists missing in coach request');
});

await step('pause drill shows live counters and pause stats', async () => {
  await page.goto(BASE);
  await page.locator('.drill-pause').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.pause-counters .counter.bad').waitFor({ timeout: 5000 });
  await page.waitForTimeout(1000); // let the fake mic finish its sentence (under 5 words = too short)
  await shot('13-pause');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats.two').waitFor({ timeout: 5000 });
  await shot('14-pause-feedback');
});

await step('test my key reports success', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: /Test mijn sleutel/ }).click();
  await page.getByText('Sleutel werkt', { exact: false }).waitFor({ timeout: 5000 });
  await shot('15-testkey');
});

await step('targeted practice: AI exercise with focus line', async () => {
  await page.goto(BASE);
  await page.locator('.target-card').click();
  await page.locator('.focus', { hasText: 'Minder eh, meer pauze' }).waitFor({ timeout: 5000 });
  await page.getByRole('heading', { name: 'Woordbrug' }).waitFor();
  await shot('16-targeted');
});

await step('targeted practice without key falls back to the weekly focus', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings.apiKey = '';
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.target-card').click();
  await page.locator('.intro-card').waitFor({ timeout: 5000 });
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings.apiKey = 'sk-test';
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
});

await step('finish while recording keeps the last answer', async () => {
  await page.goto(BASE);
  await page.locator('.convo-card:not(.target-card)').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const mic = page.getByRole('button', { name: /Tik en praat/ });
  await mic.waitFor({ timeout: 15000 });
  await mic.click(); await page.waitForTimeout(1100);
  await page.getByRole('button', { name: /Verstuur/ }).click();
  await mic.waitFor({ timeout: 15000 });
  await mic.click(); await page.waitForTimeout(1100);
  await page.locator('.chat-controls .btn-ghost', { hasText: 'Afronden' }).click();
  await page.locator('.coach-card .scores').waitFor({ timeout: 8000 });
  const req = await page.evaluate(() => window.__coachReq);
  const hims = (req.messages[0].content.match(/^Him: /gm) || []).length;
  if (hims !== 2) throw new Error(`expected 2 user turns, got ${hims}`);
});

await step('leaving home while targeted practice loads stays where you went', async () => {
  await page.goto(BASE);
  await page.locator('.target-card').click();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.waitForTimeout(1200);
  const screen = await page.evaluate(() => document.getElementById('app').dataset.screen);
  if (screen !== 'progress') throw new Error(`ended on ${screen}`);
});

await step('say it again shows a before/after comparison', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: 'Start' }).click();
    const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
    if (await ready.isVisible().catch(() => false)) await ready.click();
    await page.waitForTimeout(1300);
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor();
    if (i === 0) await page.locator('main > .btn-ghost', { hasText: 'Zeg het nog eens' }).click();
  }
  await page.locator('.compare-card').waitFor({ timeout: 3000 });
  await shot('17-compare');
});

await step('coach checks recognition: misheard pairs show, and the transcript can be corrected and sent again', async () => {
  await page.goto(BASE);
  await page.evaluate(() => { window.__misheard = [{ heard: 'river', likely: 'rivier' }, { heard: 'like a', likely: 'echt een' }]; });
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  const card = page.locator('.coach-card');
  await card.locator('.scores').waitFor({ timeout: 5000 });
  // Card shots: the sticky header would cover the top of a tall card.
  await page.addStyleTag({ content: '.coach-shot header.top { visibility: hidden; }' });
  await page.evaluate(() => document.body.classList.add('coach-shot'));
  const mis = card.locator('.misheard');
  await mis.waitFor({ timeout: 3000 });
  const misText = await mis.innerText();
  if (!/Mogelijk verkeerd verstaan/i.test(misText) || !misText.includes('river') || !misText.includes('rivier') || !misText.includes('echt een')) throw new Error(`misheard block: ${misText}`);
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: `${out}/31-coach-misheard.png`, animations: 'disabled' });
  // Correct the recognised text, then ask the coach with it.
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  const area = card.locator('textarea.transcript-edit');
  const before = await area.inputValue();
  if (!before.includes('the bridge and the river')) throw new Error(`textarea not prefilled: ${before}`);
  await area.fill('Ik denk dat dit een heel goed punt is over de brug en de rivier');
  await card.screenshot({ path: `${out}/32-coach-edit.png`, animations: 'disabled' });
  await page.evaluate(() => { window.__coachReq = null; window.__misheard = []; });
  await card.getByRole('button', { name: 'Vraag de coach opnieuw' }).click();
  await page.waitForFunction(() => window.__coachReq);
  await card.locator('.scores').waitFor({ timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!req.messages[0].content.includes('over de brug en de rivier')) throw new Error('corrected text not sent');
  if (!/corrected the transcript by hand/.test(req.messages[0].content)) throw new Error('coach not told about the correction');
  if (!(await page.locator('.transcript').innerText()).includes('over de brug en de rivier')) throw new Error('transcript on screen not updated');
  if (await card.locator('.misheard').count()) throw new Error('empty misheard list still shows a block');
  // Dark theme: the same card with misheard items and the open editor.
  await page.evaluate(() => { window.__misheard = [{ heard: 'river', likely: 'rivier' }, { heard: 'like a', likely: 'echt een' }]; window.__app.updateSettings({ theme: 'dark' }); });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  await card.getByRole('button', { name: 'Vraag de coach opnieuw' }).click();
  await card.locator('.misheard').waitFor({ timeout: 5000 });
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: `${out}/33-coach-misheard-dark.png`, animations: 'disabled' });
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  await card.screenshot({ path: `${out}/34-coach-edit-dark.png`, animations: 'disabled' });
  await page.evaluate(() => document.body.classList.remove('coach-shot'));
  await shot('35-feedback-misheard-dark');
  await page.evaluate(() => { window.__misheard = undefined; window.__app.updateSettings({ theme: 'light' }); });
});

await step('debate flips sides at half time', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.debate = 1; // 30 s answer: flips at 15 s
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-debate').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.side-banner:not(.against)').waitFor({ timeout: 3000 });
  await page.locator('.side-banner.against').waitFor({ timeout: 20000 });
  await shot('18-debate');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('daily quests: cold start completes a quest with a toast', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(); const p = (n) => String(n).padStart(2, '0');
    const today = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    st.quests = { day: today, items: [{ id: 'coldStart', done: false }, { id: 'sayAgain', done: false }, { id: 'bridgeAll', done: false }] };
    st.drillLevels.minute = 1;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.quest-card .quest').first().waitFor();
  await shot('19-quests');
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await page.getByRole('button', { name: /Volgende|Afronden/ }).click();
  await page.locator('.toast', { hasText: 'Opdracht' }).waitFor({ timeout: 3000 });
  await page.locator('.quest.done').first().waitFor({ timeout: 3000 });
});

const dayAgo = (n) => page.evaluate((n) => {
  const d = new Date(); d.setDate(d.getDate() - n); const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}, n);
const patchState = (patch) => page.evaluate((patch) => {
  const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
  localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, ...patch }));
}, patch);

await step('streak freeze covers one missed day', async () => {
  await page.goto(BASE);
  await patchState({ streak: { count: 5, lastDay: await dayAgo(2) }, freezes: 1, freezeLog: [] });
  await page.reload();
  await page.locator('.toast', { hasText: 'bevriezer' }).waitFor({ timeout: 3000 });
  const head = await page.locator('.top .streak b').textContent();
  if (head !== '5') throw new Error(`streak shows ${head}`);
  await shot('20-freeze');
});

await step('broken streak shows a gentle banner once', async () => {
  await patchState({ streak: { count: 5, lastDay: await dayAgo(4) }, freezes: 0, ui: {} });
  await page.reload();
  // 10 s: on a loaded machine the reload itself (the service worker refreshes every file) can take longer than 3 s.
  await page.locator('.break-card').waitFor({ timeout: 10000 });
  await page.reload();
  await page.waitForTimeout(300);
  if (await page.locator('.break-card').count()) throw new Error('banner shown twice');
});

await step('quick round is a 60 second minute round', async () => {
  await page.goto(BASE);
  await page.locator('.quick-btn').click();
  await page.locator('.intro-card', { hasText: '1:00' }).waitFor({ timeout: 3000 });
});

await step('personal best card on a real-length round', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').fill(Array.from({ length: 40 }, (_, i) => `woord${i}`).join(' '));
  await page.waitForTimeout(5500);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.pb-card').waitFor({ timeout: 3000 });
  await shot('21-pb');
});

await step('make it harder adds a modifier with a feedback note', async () => {
  await page.goto(BASE);
  await page.locator('.drill-explain').click();
  const harder = page.getByRole('button', { name: /moeilijker|Normale ronde/ });
  if (!(await page.locator('.modifier-chip').count())) await harder.click();
  await page.locator('.modifier-chip').waitFor();
  await shot('22-modifier');
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.note', { hasText: '+5 XP' }).waitFor({ timeout: 3000 });
});

await step('boss card shows on a Friday', async () => {
  // Own context: Playwright's clock is context-wide and would leak into later steps.
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await c2.addInitScript(() => {
    if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', moreOpen: true } }));
  });
  const p2 = await c2.newPage();
  await p2.clock.setFixedTime(new Date(2026, 9, 30, 10, 0));
  await p2.goto(BASE);
  await p2.locator('.boss-card').waitFor({ timeout: 5000 });
  // The next round stays the only filled button: the boss card is outlined like the lesson card, in both themes.
  await onePrimary(p2, 'speaking home with the boss card');
  for (const theme of ['light', 'dark']) {
    await p2.evaluate((th) => window.__app.updateSettings({ theme: th }), theme);
    await p2.locator('.boss-card').waitFor();
    // Colours ease between themes: compare once they have settled.
    const bg = () => p2.evaluate(() => [getComputedStyle(document.querySelector('.boss-card')).backgroundColor, getComputedStyle(document.querySelector('.today-card')).backgroundColor]);
    let [boss, card] = await bg();
    for (let i = 0; i < 20 && boss !== card; i++) { await p2.waitForTimeout(100); [boss, card] = await bg(); }
    if (boss !== card) throw new Error(`${theme}: boss card is filled (${boss}), expected the card colour ${card}`);
  }
  await p2.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await p2.locator('.boss-card').waitFor();
  await p2.screenshot({ path: `${out}/23-boss-home.png`, fullPage: true });
  await c2.close();
});

await step('boss round combines words, sides and double XP framing', async () => {
  await page.goto(BASE);
  await page.waitForFunction(() => window.__app); // the app module may still be loading
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.go('round', { prompt: makePrompt('boss', nl, Math.random, {}), modifier: null });
  });
  await page.locator('.intro-card', { hasText: 'Dubbele XP' }).waitFor();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.locator('.side-banner:not(.against)').waitFor();
  if ((await page.locator('.chip.word').count()) !== 3) throw new Error('expected 3 word chips');
  await page.waitForTimeout(1300);
  await shot('24-boss');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('progress shows skill radar and calibration', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const fake = [3, 2, 3, 2].map((rating, i) => ({ ...base, ts: Date.now() - i * 60000, rating,
      coach: { overall: 4, scores: { clarity: 4, structure: 3, fluency: 4 - (i % 2), vocabulary: 3 }, strength: 's', improvement: 'i', stronger_version: 'v' } }));
    st.history = [...fake, ...st.history];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.skill-card .radar-shape').waitFor();
  await page.locator('.calib-card', { hasText: 'strenger' }).waitFor();
  await page.locator('.skill-card').scrollIntoViewIfNeeded();
  await shot('25-radar');
});

await step('4-week programme: start plays the baseline, Today shows the week, stop clears it', async () => {
  await page.goto(BASE);
  await page.locator('.band-challenge .programme-card').scrollIntoViewIfNeeded();
  await shot('25b-programme-off');
  await page.getByRole('button', { name: 'Start het programma' }).click();
  await page.getByText('Nulmeting: doe het gewoon', { exact: false }).waitFor();
  const prog = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).programme);
  if (!prog || !prog.baseline || !prog.baseline.promptId) throw new Error('baseline not stored');
  await page.goto(BASE);
  await page.locator('.today-label', { hasText: 'Week 1 van 4' }).waitFor();
  await page.locator('.programme-card', { hasText: 'helderheid en structuur' }).scrollIntoViewIfNeeded();
  await shot('25c-programme-on');
  await page.getByRole('button', { name: 'Stop het programma' }).click();
  await page.getByRole('button', { name: 'Start het programma' }).waitFor();
});

await step('journey path and the theme setting', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.milestones = ['firstWords', 'threeDays', 'weekOne'];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.journey-card .ms.next').waitFor();
  if ((await page.locator('.journey-card .ms.reached').count()) !== 3) throw new Error('expected 3 reached milestones');
  await page.locator('.journey-card').scrollIntoViewIfNeeded();
  await shot('26-journey');
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: 'Licht', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.getByRole('button', { name: 'Donker', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  if (bg !== 'rgb(11, 41, 27)') throw new Error(`dark canvas is ${bg}`);
  await page.getByRole('button', { name: 'Donker', exact: true }).scrollIntoViewIfNeeded();
  await shot('27-theme-dark');
  await page.getByRole('button', { name: 'Automatisch', exact: true }).click();
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.theme);
  if (st !== 'auto') throw new Error(`stored theme ${st}`);
});

await step('dark theme: home, course home and a lesson', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: 'Donker', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.getByRole('button', { name: /Home/ }).click();
  await page.locator('.start-card').first().waitFor();
  if (!(await page.locator('.brand .mark-dark').isVisible()) || (await page.locator('.brand .mark-light').isVisible())) throw new Error('wrong mark for dark');
  await page.locator('.start-card.start-speak').click();
  await page.locator('.btn-hero').waitFor();
  await shot('70-dark-home');
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-home .track').first().waitFor();
  await shot('71-dark-course');
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor();
  await shot('72-dark-lesson');
  await page.evaluate(() => { window.__app.setSubject('speak'); window.__app.go('progress'); });
  await page.locator('.week-card').waitFor();
  await shot('73-dark-progress');
  await page.evaluate(() => window.__app.go('settings'));
  await page.getByRole('button', { name: 'Automatisch', exact: true }).click();
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  await page.evaluate(() => { window.__app.setSubject('speak'); });
  await page.locator('.btn-hero').waitFor();
});

await step('yes-and speaks a line, then listens per item', async () => {
  await page.goto(BASE);
  await page.locator('.drill-yesAnd').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 12000 });
  const line = await page.locator('.cue-text').textContent();
  if (!line || line === '…') throw new Error('cue line not shown');
  await page.waitForTimeout(1300);
  await shot('28-yesand');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('listen & respond hides the statement and shows the question', async () => {
  await page.goto(BASE);
  await page.locator('.drill-listen').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 12000 });
  if (await page.locator('.listen-statement').isVisible()) throw new Error('statement should be hidden');
  const q = await page.locator('.cue-text').textContent();
  if (!q.trim().endsWith('?')) throw new Error(`expected a question, got ${q}`);
  await page.waitForTimeout(1300);
  await shot('29-listen');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('expert interview runs all five items and finishes by itself', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.go('round', { prompt: makePrompt('expert', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 2, questions: 5 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.rapid-dots i.on').nth(4).waitFor({ timeout: 45000 });
  await page.locator('.stats').first().waitFor({ timeout: 20000 });
  await shot('30-expert-feedback');
});

await step('challenge link opens the same prompt and offers a reply', async () => {
  await page.goto(`${BASE}?c=prep.opinion:o07.nl`);
  await page.locator('.note', { hasText: 'daagt je uit' }).waitFor();
  if (page.url().includes('?c=')) throw new Error('challenge query should be cleared');
  await page.getByRole('button', { name: 'Start' }).click();
  const go = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await go.isVisible().catch(() => false)) await go.click();
  await page.locator('.live').waitFor();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await page.getByRole('button', { name: /Antwoord met jouw resultaat/ }).click();
  await page.locator('.toast').first().waitFor({ timeout: 3000 });
  await shot('31-challenge-reply');
});

await step('share card renders as a PNG', async () => {
  const data = await page.evaluate(async () => {
    const { drawShareCard } = await import('./src/core/share.js');
    const blob = await drawShareCard({ title: 'Les klaar', rows: [['verdiend deze les', '+45 XP'], ['dagen op rij', 4], ['Langste schone reeks: 54 woorden zonder stopwoord', 54]], footer: 'Vantage Point' });
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = '';
    for (const b of buf) bin += String.fromCharCode(b);
    return btoa(bin);
  });
  const { writeFileSync } = await import('node:fs');
  writeFileSync(`${out}/32-share-card.png`, Buffer.from(data, 'base64'));
});

await step('spaced re-attempt: due prompt on home, compared with last time', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const yesterday = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.reviews = { 'opinion:o07': { box: 1, due: yesterday, drill: 'prep', lang: 'nl' } };
    const base = st.history[0];
    st.history.push({ ...base, ts: Date.now() - 2 * 86400000, drill: 'prep', promptId: 'opinion:o07', metrics: { ...base.metrics, fillerRate: 9.9, words: 40 } });
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.review-card').waitFor();
  await page.locator('.review-card').scrollIntoViewIfNeeded();
  await shot('33-review-home');
  await page.locator('.review-card').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.compare-card', { hasText: 'Vorige keer' }).waitFor();
  await page.locator('.compare-card').scrollIntoViewIfNeeded();
  await shot('34-review-compare');
});

await step('adaptive lesson leads with the weakest drill', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    st.history = [1, 2, 1].map((rating, i) => ({ ...base, ts: Date.now() - i * 1000, drill: 'debate', rating }))
      .concat(st.history.map((e) => ({ ...e, rating: 5 })));
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.btn-hero', { hasText: 'focus: Debat' }).waitFor();
  await page.locator('.btn-hero').click();
  await page.locator('.reason-chip', { hasText: 'zwakste' }).waitFor();
  await shot('35-adaptive-intro');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('frames drill: pick a frame at level 3, then see its steps', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.frame = 3;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-frame').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.frame-pick button').first().waitFor();
  if (await page.locator('.ring-wrap').count()) throw new Error('timer must not run while picking a frame');
  await shot('36-frame-pick');
  await page.locator('.frame-pick button').first().click();
  await page.locator('.frame-name').waitFor();
  if ((await page.locator('.prompt-card .scaffold .chip').count()) < 3) throw new Error('frame steps missing');
  await shot('37-frame-steps');
  // Level-3 prep is only 6 s; the full-page screenshot can use most of it.
  const ready3 = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready3.isVisible().catch(() => false)) await ready3.click().catch(() => {});
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('real-life drill shows a captain or work situation', async () => {
  await page.goto(BASE);
  await page.locator('.drill-real').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  await page.locator('.real-text').waitFor();
  await page.locator('.prompt-card .prompt-sub', { hasText: /Als aanvoerder|Op het werk/ }).waitFor();
  await shot('38-real');
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('follow-up drill speaks a line and checks question + detail', async () => {
  await page.goto(BASE);
  await page.locator('.drill-followUp').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.followup-card').waitFor();
  await page.locator('.followup-card').scrollIntoViewIfNeeded();
  await shot('39-followup');
});

await step('my real week: add, rehearse, reflect (text stays text)', async () => {
  await page.goto(BASE);
  await page.locator('.rw-invite').click();
  await page.locator('.realweek select').selectOption('presentation');
  await page.locator('.realweek .text-input').fill('<b>A3</b> review met de plantmanager');
  await page.getByRole('button', { name: /Toevoegen/ }).click();
  await page.locator('.rw-event .rw-text', { hasText: '<b>A3</b> review' }).waitFor();
  if (await page.locator('.rw-event .rw-text b').count()) throw new Error('event text was interpreted as HTML');
  await shot('40-realweek');
  await page.getByRole('button', { name: /Oefenen/ }).first().click();
  await page.locator('.intro-card .focus', { hasText: '60' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.rw-home').waitFor();
  await page.locator('.rw-home').scrollIntoViewIfNeeded();
  await shot('41-realweek-home');
  // A past event asks for a two-tap reflection, which shows up on Progress.
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.events = [{ id: 'old', type: 'teamtalk', date: '2026-01-05', text: 'Praatje voor de wedstrijd', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.rw-card').click();
  await page.locator('.rw-reflect .rate-btn').nth(3).click();
  await page.locator('.rw-reflect .text-input').fill('eerst mijn punt, dan de uitleg');
  await page.getByRole('button', { name: 'Opslaan' }).click();
  await page.getByRole('button', { name: /Voortgang/ }).click().catch(async () => { await page.goto(BASE); await page.getByRole('button', { name: /Voortgang/ }).click(); });
  await page.locator('.rw-learned', { hasText: 'eerst mijn punt' }).waitFor();
});

await step('pace over time and one fix carried to the next round', async () => {
  await page.goto(BASE);
  const open = () => page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await open();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.stats').first().waitFor({ timeout: 40000 });
  await page.locator('.pace-card .pace-bar').nth(1).waitFor();
  await page.locator('.fix-options button').first().click();
  await page.locator('.pace-card').scrollIntoViewIfNeeded();
  await shot('42-pace');
  await page.locator('.fix-card').scrollIntoViewIfNeeded();
  await shot('43-fix');
  await open();
  await page.locator('.intro-card .fix-chip').waitFor();
  await shot('44-fix-intro');
});

await step('too-short retry keeps the modifier and the chosen fix', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.ui = { ...(st.ui || {}), nextFix: { text: 'Noem mijn punt eerst' } };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: 'slow', timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.getByRole('button', { name: 'Opnieuw', exact: true }).click();
  await page.locator('.intro-card .fix-chip').waitFor();
  await page.locator('.intro-card .modifier-chip').waitFor();
});

await step('a past event can be deleted instead of reflected on', async () => {
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.events = [{ id: 'gone', type: 'client', date: '2026-01-06', text: 'Geannuleerd overleg', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-card').click();
  await page.locator('.rw-reflect .icon-btn').click();
  await page.locator('.realweek').waitFor();
  if (await page.locator('.rw-reflect').count()) throw new Error('past event should be gone');
});

await step('a fresh install opened from a challenge gets the welcome afterwards', async () => {
  const c3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await c3.addInitScript(FAKE_SPEECH);
  const p3 = await c3.newPage();
  await p3.goto(`${BASE}?c=minute.topic:t01.nl`);
  await p3.getByRole('button', { name: 'Start' }).click();
  const ready = p3.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await p3.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await p3.waitForTimeout(1300);
  await p3.getByRole('button', { name: 'Klaar' }).click();
  await p3.locator('.stats').first().waitFor();
  await p3.getByRole('button', { name: /Volgende|Afronden/ }).click();
  await p3.locator('.screen.welcome').waitFor();
  await c3.close();
});

await step('accessibility: focus moves to the screen heading, close button is labelled', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Voortgang/ }).click();
  const tag = await page.evaluate(() => document.activeElement && document.activeElement.className);
  if (!/round-title/.test(tag)) throw new Error(`focus is on "${tag}", expected the screen heading`);
  await page.locator('.drill-minute').click().catch(async () => { await page.goto(BASE); await page.locator('.drill-minute').click(); });
  await page.getByRole('button', { name: 'Sluiten' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('coach writes the hard question only after he shares the event line', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    st.events = [{ id: 'hq', type: 'presentation', date: '2099-01-01', text: 'A3 over omsteltijden', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-home').getByRole('button', { name: 'Alles' }).click();
  await page.locator('.rw-share input').check();
  await shot('45-rw-share');
  await page.getByRole('button', { name: /Oefenen/ }).first().click();
  await page.locator('.intro-card').waitFor();
  const hard = await page.evaluate(() => window.__app.session.prompts[1].body);
  if (!/geen tijd/.test(hard)) throw new Error(`hard question not from coach: ${hard}`);
  const sent = await page.evaluate(() => JSON.stringify(window.__hqReq));
  if (!sent.includes('A3 over omsteltijden')) throw new Error('shared line missing from request');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('import a backup: confirm replaces progress and keeps the old value', async () => {
  await page.goto(BASE);
  const exported = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  const st = JSON.parse(exported);
  st.xp = 4321;
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from('{oops') });
  await page.locator('.toast').filter({ hasText: 'Vantage Point' }).first().waitFor();
  if (await page.locator('.import-confirm').count()) throw new Error('bad file should not offer a confirm');
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(st)) });
  await page.locator('.import-confirm').getByText('4321 XP').waitFor();
  await shot('07b-import-confirm');
  await page.getByRole('button', { name: 'Vervang mijn voortgang' }).click();
  await page.locator('.btn-hero').waitFor();
  const after = await page.evaluate(() => ({ xp: JSON.parse(localStorage.getItem('spraakwater:v1')).xp, backup: localStorage.getItem('spraakwater:v1:backup') }));
  if (after.xp !== 4321) throw new Error(`xp after import: ${after.xp}`);
  if (after.backup !== exported) throw new Error('previous value not kept under spraakwater:v1:backup');
});

await step('weekly reset: new week asks for a focus, which then leads the lesson', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.weekly = { week: '2000-W01', focus: null };
    st.history.push({ ...st.history[0], ts: Date.now() - 9 * 86400000 });
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.screen.weekly .week-option').first().waitFor();
  await shot('46-weekly');
  await page.locator('.week-option', { hasText: 'Spreekstructuren' }).click();
  await page.locator('.btn-hero', { hasText: 'focus: Spreekstructuren' }).waitFor();
  await page.locator('.btn-hero').click();
  await page.locator('.reason-chip', { hasText: 'focus deze week' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('voice variety card after a spoken round (optional toggle)', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, voiceStats: true };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.waitForFunction(() => window.__app); // the app is up before we drive it
  await page.evaluate(async () => {
    // Fake mic + analyser: loud/soft alternation, fading in the last part.
    window.__meter = { gum: 0, stopped: 0, closed: 0, n: 0 };
    const track = { stop: () => { window.__meter.stopped += 1; } };
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: {
      getUserMedia: async () => { window.__meter.gum += 1; return { getTracks: () => [track] }; },
    } });
    class FakeAC {
      createAnalyser() {
        return {
          fftSize: 2048,
          getFloatTimeDomainData(buf) {
            const k = window.__meter.n++;
            const amp = (k % 2 ? 0.1 : 0.4) * (k > 150 ? 0.3 : 1);
            for (let i = 0; i < buf.length; i++) buf[i] = i % 2 ? amp : -amp;
          },
        };
      }
      createMediaStreamSource() { return { connect() {} }; }
      close() { window.__meter.closed += 1; return Promise.resolve(); }
    }
    window.AudioContext = FakeAC;
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.stats').first().waitFor({ timeout: 40000 });
  await page.locator('.voice-card').waitFor({ timeout: 3000 });
  await page.locator('.voice-card', { hasText: 'Levendige stem' }).waitFor({ timeout: 1000 });
  await page.locator('.voice-card', { hasText: 'zakte aan het eind weg' }).waitFor({ timeout: 1000 });
  const m = await page.evaluate(() => window.__meter);
  if (m.gum !== 1 || m.stopped !== 1 || m.closed !== 1) throw new Error(`meter not cleaned up: ${JSON.stringify(m)}`);
  await page.locator('.voice-card').scrollIntoViewIfNeeded();
  await shot('45b-voice');
  await page.evaluate(() => window.__app.updateSettings({ voiceStats: false }));
  const off = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.voiceStats);
  if (off !== false) throw new Error('voiceStats not switched back off');
});

await step('word budget counter turns red over the cap', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.minute = 3; // 45-word budget
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.waitForFunction(() => window.__app); // the app is up before we drive it
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: 'budget', timing: { prepS: 0, answerS: 60, questions: 1 } });
  });
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.budget-chip', { hasText: '0 / 45' }).waitFor();
  await page.locator('textarea').fill(Array.from({ length: 50 }, (_, i) => `woord${i}`).join(' '));
  await page.locator('.budget-chip.over', { hasText: '50 / 45' }).waitFor();
  await shot('47-budget');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.modifier-note, .stats').first().waitFor();
});

await step('voice variety switches itself off when recognition breaks', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, voiceStats: true };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
    window.AudioContext = class { createAnalyser() { return { fftSize: 2048, getFloatTimeDomainData() {} }; } createMediaStreamSource() { return { connect() {} }; } close() { return Promise.resolve(); } };
    window.__speechMode = 'network';
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.note', { hasText: 'Stemvariatie staat nu uit' }).waitFor({ timeout: 5000 });
  const on = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.voiceStats);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
  if (on !== false) throw new Error('voiceStats should have switched itself off');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

// Fake mic + MediaRecorder for the mic-clash steps: each recording is one
// second of WAV, a loud tone or silence (window.__mrTone), so it decodes.
const FAKE_RECORDER = () => {
  const wav = () => {
    const rate = 8000; const n = rate; const buf = new ArrayBuffer(44 + n * 2); const v = new DataView(buf);
    const str = (o, x) => { for (let i = 0; i < x.length; i++) v.setUint8(o + i, x.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, window.__mrTone ? Math.round(12000 * Math.sin(i / 3)) : 0, true);
    return new Blob([buf], { type: 'audio/wav' });
  };
  window.__mr = { starts: 0, stops: 0 };
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
  window.MediaRecorder = class {
    constructor() { this.state = 'inactive'; this.mimeType = 'audio/wav'; }
    start() { this.state = 'recording'; window.__mr.starts += 1; }
    stop() {
      this.state = 'inactive'; window.__mr.stops += 1;
      setTimeout(() => { if (this.ondataavailable) this.ondataavailable({ data: wav() }); if (this.onstop) this.onstop(); }, 20);
    }
  };
};

await step('mic clash: recognition hears nothing while recording, so recording goes off and the same prompt is retried unscored', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, record: true, voiceStats: false, mode: 'speak', lang: 'nl' };
    st.ui = { ...st.ui, nextModifier: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.waitForFunction(() => window.__app);
  await page.evaluate(FAKE_RECORDER);
  const go = () => page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__clashPrompt = window.__clashPrompt || makePrompt('minute', nl, Math.random, {});
    window.__app.session = null;
    window.__app.go('round', { prompt: window.__clashPrompt, modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  const saved = () => page.evaluate(() => { const st = JSON.parse(localStorage.getItem('spraakwater:v1')); return { xp: st.xp || 0, rounds: (st.history || []).length, record: st.settings.record }; });
  // 1. He was silent too (the recording is silence): the usual "too short", recording stays on.
  await page.evaluate(() => { window.__speechMode = 'silent'; window.__mrTone = false; });
  await go();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.card', { hasText: 'Te weinig verstaan' }).waitFor({ timeout: 6000 });
  if (!(await saved()).record) throw new Error('a silent speaker must not switch recording off');
  // 2. The recording has sound but recognition heard nothing: a clash.
  const before = await saved();
  await page.evaluate(() => { window.__mrTone = true; });
  await go();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.mic-clash', { hasText: 'Opnemen staat nu uit; probeer het nog een keer.' }).waitFor({ timeout: 6000 });
  await shot('45c-mic-clash');
  const after = await saved();
  if (after.record !== false) throw new Error('recording should have switched itself off');
  if (after.xp !== before.xp || after.rounds !== before.rounds) throw new Error(`the empty attempt was scored: ${JSON.stringify([before, after])}`);
  // 3. Retry: the same prompt, recognition works, no recorder this time.
  const starts = await page.evaluate(() => window.__mr.starts);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
  await page.getByRole('button', { name: 'Opnieuw' }).click();
  const body = await page.evaluate(() => window.__clashPrompt.body);
  await page.locator('.intro-card').waitFor();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.prompt-card', { hasText: body.slice(0, 20) }).waitFor();
  // The retry uses the drill's own timing: skip the thinking time first.
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar', exact: true }).click();
  await page.locator('.stats').first().waitFor({ timeout: 8000 });
  if ((await page.evaluate(() => window.__mr.starts)) !== starts) throw new Error('the recorder ran again after switching off');
});

await step('mic clash: on Android spoken rounds skip the recorder and Settings says why', async () => {
  const ca = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36' });
  await ca.addInitScript(FAKE_SPEECH);
  await ca.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, settings: { record: true, voiceStats: true, mode: 'speak', lang: 'nl' }, ui: { recordAsked: false, subject: 'speak' } })); });
  const pa = await ca.newPage();
  pa.on('pageerror', onPageError);
  await pa.goto(BASE);
  await pa.waitForFunction(() => window.__app);
  await pa.evaluate(FAKE_RECORDER);
  await pa.evaluate(() => { window.__gum = 0; const md = navigator.mediaDevices; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async (c) => { window.__gum += 1; return md.getUserMedia(c); } } }); });
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  await pa.waitForTimeout(1300);
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  // This Chrome ignores start(track) (the FAKE_SPEECH engine takes no argument):
  // the first round opens the mic once to test that, closes it again and
  // keeps the guard. No recorder ran; the transcript came through.
  const gum = await pa.evaluate(() => window.__gum);
  if (gum > 1) throw new Error(`more than the one test stream was opened on Android (${gum})`);
  if (await pa.evaluate(() => window.__mr.starts)) throw new Error('the recorder ran on Android without track input');
  if (await pa.locator('.record-ask').count()) throw new Error('Android should not be asked to turn recording on');
  const verdict = await pa.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:micTrack') || 'null'));
  if (!verdict || verdict.ok !== false) throw new Error(`the test result was not kept: ${JSON.stringify(verdict)}`);
  // The next round does not test again: no mic stream at all.
  await pa.evaluate(() => { window.__gum = 0; });
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  await pa.waitForTimeout(1300);
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  if ((await pa.evaluate(() => window.__gum)) !== 0) throw new Error('the second round opened the mic again');
  await pa.evaluate(() => window.__app.go('settings'));
  await pa.locator('.mic-share-note', { hasText: 'kan je stem niet opnemen terwijl de live spraakherkenning luistert' }).waitFor();
  if ((await pa.locator('.mic-share-note').count()) !== 1) throw new Error('the Android note should show once');
  await pa.screenshot({ path: `${out}/45d-android-note.png`, fullPage: true });
  await pa.evaluate(() => window.__app.go('listenback'));
  await pa.locator('.lb-android', { hasText: 'Chrome op Android' }).waitFor({ timeout: 3000 });
  await ca.close();
});

// A Chrome whose recogniser takes a MediaStreamTrack (the Web Speech API's
// start(audioTrack)): one getUserMedia stream, its track goes to the recogniser
// (every restart) and to the MediaRecorder; an ended track throws InvalidStateError.
const FAKE_TRACK_MIC = () => {
  window.__gum = 0; window.__recTracks = []; window.__mrStreams = [];
  const track = () => ({ kind: 'audio', readyState: 'live', stop() { this.readyState = 'ended'; }, clone() { return track(); } });
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => {
    window.__gum += 1;
    const t = track(); window.__micTrack = t;
    return { getTracks: () => [t], getAudioTracks: () => [t] };
  } } });
  const Rec = window.SpeechRecognition;
  window.SpeechRecognition = class extends Rec {
    start(t) {
      if (t !== undefined) {
        if (t.kind !== 'audio' || t.readyState !== 'live') throw new DOMException('track not live', 'InvalidStateError');
        window.__recTracks.push(t);
      }
      super.start();
    }
    abort() { this.stop(); }
  };
  const MR = window.MediaRecorder;
  window.MediaRecorder = class extends MR { constructor(s) { super(s); window.__mrStreams.push(s); } };
};

await step('mic clash: on Android with track input a spoken round records AND shows the live transcript', async () => {
  const ca = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Mobile Safari/537.36' });
  await ca.addInitScript(FAKE_SPEECH);
  // Before the app loads: speech.js picks up SpeechRecognition when it is imported.
  await ca.addInitScript(FAKE_RECORDER);
  await ca.addInitScript(FAKE_TRACK_MIC);
  await ca.addInitScript(() => { window.__mrTone = true; if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, settings: { record: true, voiceStats: false, mode: 'speak', lang: 'nl' }, ui: { recordAsked: true, subject: 'speak' } })); });
  const pa = await ca.newPage();
  pa.on('pageerror', onPageError);
  await pa.goto(BASE);
  await pa.waitForFunction(() => window.__app);
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  // The live transcript shows while the recorder runs.
  await pa.locator('.live', { hasText: 'Um so I think' }).waitFor({ timeout: 4000 });
  const mid = await pa.evaluate(() => ({ starts: window.__mr.starts, gum: window.__gum }));
  if (mid.starts !== 1) throw new Error(`the recorder did not run (${mid.starts})`);
  await pa.waitForTimeout(1300); // the fake session ends and the recogniser restarts
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  const r = await pa.evaluate(() => ({
    gum: window.__gum,
    tracks: window.__recTracks.length,
    same: window.__recTracks.every((t) => t === window.__micTrack),
    recorderStream: window.__mrStreams.length === 1 && window.__mrStreams[0].getAudioTracks()[0] === window.__micTrack,
    ended: window.__micTrack.readyState,
    verdict: JSON.parse(localStorage.getItem('spraakwater:micTrack') || 'null'),
    record: JSON.parse(localStorage.getItem('spraakwater:v1')).settings.record,
  }));
  if (r.gum !== 1) throw new Error(`expected one mic stream, got ${r.gum}`);
  if (r.tracks < 2 || !r.same) throw new Error(`the recogniser should get the same track on every (re)start: ${JSON.stringify(r)}`);
  if (!r.recorderStream) throw new Error('the recorder should record the same stream');
  if (r.ended !== 'ended') throw new Error('the mic should be released after the round');
  if (!r.verdict || r.verdict.ok !== true) throw new Error(`verdict ${JSON.stringify(r.verdict)}`);
  if (r.record !== true) throw new Error('recording should stay on');
  await pa.locator('audio').waitFor({ state: 'attached', timeout: 3000 });
  if (await pa.locator('.mic-clash').count()) throw new Error('no clash expected');
  await pa.screenshot({ path: `${out}/45e-android-track.png`, fullPage: true });
  await pa.evaluate(() => window.__app.go('settings'));
  await pa.locator('.toggle, label', { hasText: 'Audio opnemen' }).first().waitFor();
  if (await pa.locator('.mic-share-note').count()) throw new Error('no Android caveat where sharing works');
  await ca.close();
});

await step('a double tap on rehearse starts the rehearsal once', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    st.events = [{ id: 'dt', type: 'client', date: '2099-01-02', text: 'Dubbel getikt', reflection: null, shareWithCoach: true }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  const rounds = await page.evaluate(async () => {
    const { startRehearsal } = await import('./src/ui/realweek.js');
    let n = 0;
    const go = window.__app.go.bind(window.__app);
    window.__app.go = (screen, params) => { if (screen === 'round') n += 1; return go(screen, params); };
    const ev = window.__app.state.events[0];
    const before = window.__hqCount || 0;
    await Promise.all([startRehearsal(window.__app, ev), startRehearsal(window.__app, ev)]);
    window.__app.go = go;
    return { n, requests: (window.__hqCount || 0) - before };
  });
  if (rounds.n !== 1 || rounds.requests !== 1) throw new Error(`rehearsal: ${JSON.stringify(rounds)}`);
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('story frame shows Hook, Detail, Question back', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.frame = 1;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { challengePrompt } = await import('./src/core/share.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: challengePrompt({ drill: 'frame', promptId: 'frame:f37' }, nl), modifier: null });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.prompt-card .chip', { hasText: 'Vraag terug' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('under pressure: interruption, then a checklist on the reply', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    const p = makePrompt('pressure', nl, Math.random, {});
    p.extra.itemS = [3, 4];
    window.__app.session = null;
    window.__app.go('round', { prompt: p, modifier: null });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.cue-text.interrupt').waitFor({ timeout: 20000 });
  await shot('48-pressure');
  await page.locator('.pressure-card').waitFor({ timeout: 30000 });
  if ((await page.locator('.pressure-card p').count()) < 4) throw new Error('checklist missing');
  await page.locator('.pressure-card').scrollIntoViewIfNeeded();
  await shot('49-pressure-feedback');
});

await step('shadow the stronger version, then say it in your own words', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  // First his own fix, then the stronger version opens.
  await page.locator('.self-q input').fill('begin met mijn punt');
  await shot('51-self-fix');
  await page.getByRole('button', { name: 'Toon de sterkere versie' }).click();
  await page.locator('.self-fix', { hasText: 'begin met mijn punt' }).waitFor();
  await page.getByRole('button', { name: /Naspreken/ }).click();
  const fix = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).history[0].selfFix);
  if (fix !== 'begin met mijn punt') throw new Error(`selfFix not stored: ${fix}`);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.shadow-model').waitFor();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  if (await page.locator('.shadow-model').isVisible()) throw new Error('model should be hidden while he repeats it');
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.shadow-card').waitFor();
  if (await page.locator('.coach-card').count()) throw new Error('shadow rounds should not call the coach');
  await shot('50-shadow');
  await page.getByRole('button', { name: /Nu in je eigen woorden/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const readyOwn = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await readyOwn.isVisible().catch(() => false)) await readyOwn.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.compare-card', { hasText: 'Vorige → nu' }).waitFor();
});

await step('friend rates a round through links and it shows on Progress', async () => {
  // The friend: a fresh phone, no stored state, no onboarding.
  const c3 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p3 = await c3.newPage();
  p3.on('console', (m) => m.type() === 'error' && errors.push(`friend page: ${m.text()}`));
  await p3.goto(`${BASE}?r=prep.opinion:o07.nl.abc123`);
  await p3.locator('main.screen.friendrate').waitFor({ timeout: 5000 });
  if (p3.url().includes('?r=')) throw new Error('rate query should be cleared');
  const body = (await p3.locator('.friendrate .prompt-main').textContent()).trim();
  if (!body) throw new Error('friend page shows no prompt');
  if ((await p3.locator('.friend-row').count()) !== 3) throw new Error('expected three score rows');
  await p3.getByRole('button', { name: 'Duidelijk: 4 van 5' }).click();
  await p3.getByRole('button', { name: 'Gestructureerd: 3 van 5' }).click();
  await p3.getByRole('button', { name: 'Zelfverzekerd: 5 van 5' }).click();
  const line = '<img src=x onerror=alert(1)> Sterk begin — “top” 😅';
  await p3.getByLabel('Eén zin voor hem of haar (optioneel)').fill(line);
  await p3.getByRole('button', { name: 'Verstuur mijn beoordeling' }).click();
  const link = (await p3.locator('.friend-link').textContent()).trim();
  if (!link.includes('?rr=abc123.4.3.5.')) throw new Error(`answer link: ${link}`);
  const friendText = await p3.evaluate(() => document.body.innerText);
  if (/\b(null|undefined|NaN)\b/.test(friendText)) throw new Error('stray null/undefined/NaN on the friend page');
  const friendStored = await p3.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1') || '{}').onboarded === true);
  if (friendStored) throw new Error('the friend must not be marked onboarded');
  await p3.screenshot({ path: `${out}/48-friend-rate.png`, fullPage: true });
  await c3.close();

  // Back on his phone: a link that doesn't match a request is refused.
  await page.goto(`${BASE}?rr=zzz999.4.3.5.`);
  await page.locator('.toast', { hasText: 'hoort niet bij een verzoek' }).waitFor({ timeout: 3000 });
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.friendAsks = { abc123: { promptId: 'opinion:o07', drill: 'prep', ts: Date.now() } };
    st.friendRatings = {};
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(link);
  await page.locator('.toast', { hasText: 'Een vriend heeft je ronde beoordeeld' }).waitFor({ timeout: 3000 });
  if (page.url().includes('?rr=')) throw new Error('answer query should be cleared');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).friendRatings.abc123);
  if (!stored || stored.line !== line || stored.clear !== 4) throw new Error(`stored: ${JSON.stringify(stored)}`);
  if ((await page.locator('img[src="x"]').count()) !== 0) throw new Error('friend line must never become HTML');
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.calib-card', { hasText: 'Vrienden (1): duidelijk 4 · structuur 3 · zelfverzekerd 5' }).waitFor();
  // The friend's line is shown, as literal text: the <img> must not become an element.
  await page.locator('.friend-line', { hasText: '<img src=x onerror=alert(1)> Sterk begin' }).waitFor();
  if ((await page.locator('.calib-card img').count()) !== 0) throw new Error('friend line rendered as HTML');
  await page.locator('.calib-card').scrollIntoViewIfNeeded();
  await shot('49b-friend-calib');
});

await step('mastery: three good rounds on different days show "Beheerst"', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const good = [1, 2, 3].map((d) => ({ ...base, ts: Date.now() - d * 86400000, drill: 'explain', rating: 5, promptId: `concept:c0${d}` }));
    st.history = [...good, ...st.history];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.drill-explain .mastery.m-own', { hasText: 'Beheerst' }).waitFor();
  await page.locator('.drill-explain').scrollIntoViewIfNeeded();
  await shot('52-mastery');
});

await step('today card recommends one round; a drill group folds away and remembers it', async () => {
  await page.goto(BASE);
  await page.locator('.today-card .today-what').waitFor();
  await page.locator('details.group-basics > summary').click();
  // The toggle event fires just after the click: wait for the saved state.
  await page.waitForFunction(() => { const g = JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups; return Array.isArray(g) && !g.includes('basics'); }, null, { timeout: 3000 });
  if (await page.locator('.drill-minute').isVisible()) throw new Error('drills still visible with their group closed');
  if (!(await page.locator('.drill-prep').isVisible())) throw new Error('closing one group closed another');
  await shot('53-today');
  await page.locator('details.group-basics > summary').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups.includes('basics'), null, { timeout: 3000 });
  await page.locator('.today-go').click();
  await page.locator('.intro-card').waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('your words: filler movers and a vague-word swap on Progress, vague words marked in feedback', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const w = (n) => Array(n).fill('woord').join(' ');
    const mk = (days, transcript, fillers, lang = 'nl') => ({ ...base, ts: Date.now() - days * 86400000, lang, transcript,
      metrics: { ...base.metrics, words: transcript.split(' ').length, fillers } });
    st.history = [
      mk(1, `${w(96)} ding ding dingen heel`, { eh: 2, dus: 4, nou: 1 }),
      mk(20, w(100), { eh: 6, dus: 4, nou: 3 }),
      mk(2, 'the thing thing thing stuff', { um: 9 }, 'en'),
      ...st.history,
    ];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.getByRole('button', { name: /Voortgang/ }).click();
  const card = page.locator('.words-card');
  await card.waitFor();
  await card.locator('.week-row', { hasText: '“eh”' }).filter({ hasText: '▼' }).waitFor();
  await card.locator('.words-vague', { hasText: '“ding”' }).waitFor();
  await card.getByText('noem het ding').waitFor();
  await card.getByText('Spraakherkenning mist soms stopwoorden').waitFor();
  if (await card.getByText('thing').count()) throw new Error('English vague word shown on the Dutch card');
  await card.scrollIntoViewIfNeeded();
  await shot('53b-your-words');
  // A typed round with vague and repeated words.
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').fill('Het proces is een <b>ding</b>. Het proces moet sneller, eh, en het proces wordt dan sneller. Dat ding is best wel sneller, gewoon. Dingetje.');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.transcript').first().waitFor();
  const vague = await page.locator('.transcript .vague').allInnerTexts();
  if (vague.join('|') !== 'ding|ding|best wel') throw new Error(`vague marks: ${vague.join('|')}`);
  const marks = await page.locator('.transcript mark').allInnerTexts();
  if (marks.join('|') !== 'eh|gewoon') throw new Error(`filler marks: ${marks.join('|')}`);
  if (await page.locator('.transcript b').count()) throw new Error('transcript was interpreted as HTML');
  await page.locator('.leaning', { hasText: 'Je leunt op: proces ×3, sneller ×3' }).waitFor();
  await page.locator('.transcript').first().scrollIntoViewIfNeeded();
  await shot('54-vague-feedback');
});

await step('skills used in real life: chips on the reflection, counts on the weekly reset', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.events = [{ id: 'sk1', type: 'client', date: day, text: 'Klantgesprek over de 5S-audit', reflection: null }];
    // Only one skill-mapped round this week, so the card's top 3 does not depend on earlier steps.
    st.history = [{ ...st.history[0], drill: 'frame', ts: Date.now() - 3600000 }, ...st.history.filter((e) => !['frame', 'followUp', 'pressure', 'pause'].includes(e.drill))];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-card').click();
  await page.locator('.rw-reflect .rate-btn').nth(3).click();
  await page.locator('.skill-chip', { hasText: 'Spreekstructuren' }).click();
  await page.locator('.skill-chip', { hasText: 'Doorvragen' }).click();
  await page.locator('.skill-chip', { hasText: 'Doorvragen' }).click(); // tap again: off
  await page.locator('.skill-chip', { hasText: 'Iets anders' }).click();
  if (await page.locator('.skill-chip[aria-pressed="true"]').count() !== 2) throw new Error('chip toggle state');
  await shot('55-reflect-skills');
  await page.getByRole('button', { name: 'Opslaan' }).click();
  const skills = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).events.find((e) => e.id === 'sk1').reflection.skills);
  if (skills.join(',') !== 'frame,other') throw new Error(`stored skills: ${skills}`);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.weekly = { week: '2000-W01', focus: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  const card = page.locator('.screen.weekly .skill-use');
  await card.waitFor();
  await card.locator('.skill-use-line', { hasText: /Spreekstructuren: \d+× geoefend, 1× echt gebruikt/ }).waitFor();
  await card.locator('.skill-use-line', { hasText: 'Iets anders: 1× echt gebruikt' }).waitFor();
  if (await card.locator('.skill-use-line').count() > 3) throw new Error('more than three lines');
  await shot('56-weekly-skills');
  await page.getByRole('button', { name: /Laat het meebewegen/ }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('today card nudges toward a real-life skill not used lately', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const day = (n) => { const d = new Date(Date.now() - n * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const ev = (id, n, skills) => ({ id, type: 'team', date: day(n), text: 'x', reflection: { rating: 4, next: '', skills } });
    st.events = [ev('n1', 1, ['frame']), ev('n2', 3, ['pressure', 'pause'])];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.today-nudge', { hasText: 'Doorvragen' }).waitFor();
  await shot('57-today-nudge');
});

await step('situation finder and a first-time tip on the intro', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.ui = { ...(st.ui || {}), tipsSeen: {} };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('details.finder > summary').click();
  await page.locator('.finder-row', { hasText: 'Klant gaat tegen je idee in' }).waitFor();
  await shot('57-finder');
  await page.locator('.finder-row', { hasText: 'Klant gaat tegen je idee in' }).getByRole('button', { name: /PREP/ }).click();
  await page.locator('details.tip[open]').waitFor();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.locator('details.tip[open]').waitFor(); // stays open after the redraw
  await shot('58-tip');
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.drill-prep').click();
  if (await page.locator('details.tip[open]').count()) throw new Error('tip should be folded the second time');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('too-short answer offers retry', async () => {
  await page.goto(BASE);
  await page.locator('.drill-rapid').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('textarea').fill('ja');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.getByRole('button', { name: 'Opnieuw' }).waitFor();
  await shot('07-too-short');
});

await step('english + progress + settings', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: /English/ }).click();
  await page.getByText('Settings', { exact: false }).first().waitFor();
  await shot('08-settings');
  await page.getByRole('button', { name: /Progress/ }).click();
  await page.locator('.spark').first().waitFor();
  await shot('09-progress');
});

// v9: a separate context per feature, seeded from scratch, so the steps above keep their state.
async function v9Context(seed = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { subject: 'eng' }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  const dark = async (n, redraw) => {
    await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
    await redraw();
    await shotP(n);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  };
  return { c, p, shotP, dark };
}
const yesterdayKey = () => { const d = new Date(Date.now() - 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// Answers the visible quiz question correctly from the lesson file.
async function answerRight(pg, lesson, scope = '.quiz-card') {
  const text = (await pg.locator(`${scope} .quiz-q`).innerText()).trim();
  const q = (lesson.quiz || lesson.recall).find((x) => x.q.trim() === text);
  if (!q) throw new Error(`question not in lesson: ${text}`);
  if ('number' in q) { await pg.locator(`${scope} .quiz-num`).fill(String(q.number).replace('.', ',')); await pg.locator(`${scope} .btn-primary`).click(); }
  else await optExact(pg, scope, q.answer).click();
  return q;
}

// answerRight for the question kinds too: select all (tick every right option) and match pairs; the
// other kinds fall through to answerRight (a wrong answer would only repeat the question: "Nog een keer").
async function answerRightKind(pg, lesson, scope = '.quiz-card') {
  const text = (await pg.locator(`${scope} .quiz-q`).innerText()).trim();
  const q = (lesson.quiz || lesson.recall).find((x) => x.q.trim() === text);
  if (q && q.kind === 'all') {
    for (const a of q.answers) await pg.locator(`${scope} .opt-tick`, { hasText: a }).first().click();
    await pg.locator(`${scope} .quiz-check`).click();
    return q;
  }
  if (q && q.kind === 'match') {
    for (const [l, r] of q.pairs) {
      await pg.locator(`${scope} .match-col`).first().locator('.match-item:not(.paired)', { hasText: l }).first().click();
      await pg.locator(`${scope} .match-col`).last().locator('.match-item:not(.paired)', { hasText: r }).first().click();
    }
    await pg.locator(`${scope} .quiz-check`).click();
    return q;
  }
  return answerRight(pg, lesson, scope);
}

await step('use it this week: plan at lesson end, check back two days later', async () => {
  // A speaking round today, so the start screen suggests Engineering.
  const round = await page.evaluate(() => ((JSON.parse(localStorage.getItem('spraakwater:v1')) || {}).history || [])[0]);
  const r0 = round || { ts: Date.now(), drill: 'minute', promptId: 'topic:t1', metrics: { words: 50, fillerRate: 2 } };
  const { c, p, shotP, dark } = await v9Context();
  await p.locator('.course-today .today-go').waitFor();
  await p.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt' }));
  await p.locator('.pre-card').waitFor();
  const lesson = await playLesson(p, 'eng', 'flow', 'eng.flow.takt');
  await onePrimary(p, 'lesson done with the plan field');
  await p.locator('.plan-card .plan-input').fill('Als de planner maandag de takt noemt, dan vraag ik hoe die berekend is.');
  await shotP('90-plan-field');
  await p.locator('.lesson-done ~ .btn', { hasText: 'Terug naar de cursus' }).click();
  await p.locator('.course-home').waitFor();
  let st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.courses.eng.plans[0] || !st.courses.eng.plans[0].text.startsWith('Als de planner')) throw new Error('plan not saved');
  if (st.xp !== 20) throw new Error(`a plan gave XP: ${st.xp}`);
  // Four days later: the plan is due.
  await p.evaluate(([r, y]) => {
    const s = JSON.parse(localStorage.getItem('spraakwater:v1'));
    s.courses.eng.plans[0].due = y;
    s.courses.eng.sessions = s.courses.eng.sessions.map((x) => ({ ...x, day: y }));
    s.history = [{ ...r, ts: Date.now() }];
    s.ui = { ...s.ui, subject: 'start' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(s));
  }, [r0, yesterdayKey()]);
  await p.reload();
  await p.locator('.start-card.start-eng.suggested', { hasText: 'Je wilde dit gebruiken' }).waitFor();
  await p.locator('.begin-btn').click();
  await p.locator('.screen.apply .plan-text', { hasText: 'Als de planner' }).waitFor();
  if (await p.locator('.btn-primary:visible').count()) throw new Error('apply: filled button next to the choices');
  await shotP('91-apply');
  await dark('91-apply-dark', async () => {
    await p.evaluate(() => { const s = window.__app.state; window.__app.go('apply', { subject: 'eng', planId: s.courses.eng.plans[0].id }); });
    await p.locator('.screen.apply .plan-text').waitFor();
  });
  // Leaving the check-back without an answer counts as "ask me later", so it can't come back daily.
  const asked = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.plans[0].asked || 0);
  if (asked < 1) throw new Error('leaving the check-back unanswered did not count as asked');
  await p.locator('.screen.apply .opt', { hasText: 'Deels' }).click();
  await p.locator('.screen.apply .opt[aria-pressed="true"]', { hasText: 'Deels' }).waitFor();
  await onePrimary(p, 'apply after the choice');
  await p.locator('.apply-note').fill('Gevraagd, bleek bruto tijd.');
  await p.locator('.apply-save').click();
  await p.locator('.screen.apply .quiz-card').waitFor();
  if (await p.locator('.screen.apply .opt').count()) {
    if (await p.locator('.btn-primary:visible').count()) throw new Error('apply quiz: filled button next to the options');
  } else await onePrimary(p, 'apply quiz');
  await answerRight(p, lesson, '.screen.apply .quiz-card');
  await p.locator('.screen.apply .quiz-review').waitFor();
  await onePrimary(p, 'apply review');
  await p.locator('.screen.apply .quiz-review .btn-primary').click();
  await p.locator('.apply-done').waitFor();
  await onePrimary(p, 'apply done');
  await p.locator('.screen.apply .btn-primary').click();
  st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const plan = st.courses.eng.plans[0];
  if (!plan.outcome || plan.outcome.used !== 'partly' || plan.outcome.note !== 'Gevraagd, bleek bruto tijd.') throw new Error(`outcome: ${JSON.stringify(plan.outcome)}`);
  if (st.xp !== 20) throw new Error(`the check-back gave XP: ${st.xp}`);
  await p.evaluate(() => window.__app.setSubject('eng'));
  await p.locator('.course-today').waitFor();
  if ((await p.locator('.course-today').innerText()).includes('Je wilde dit gebruiken')) throw new Error('Today is still the plan');
  await c.close();
});

await step('before the meeting: event with a topic offers a refresh', async () => {
  const later = new Date(Date.now() + 9 * 86400000);
  const laterKey = `${later.getFullYear()}-${String(later.getMonth() + 1).padStart(2, '0')}-${String(later.getDate()).padStart(2, '0')}`;
  const lid = 'eng.gridbasics.basics';
  const { c, p, shotP, dark } = await v9Context({
    xp: 20,
    courses: { eng: { lessons: { [lid]: { read: 1, passed: 1 } }, sessions: [] }, pm: { lessons: {}, sessions: [] } },
    courseReviews: Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|${lid}#r${i}`, { box: 2, due: laterKey, lesson: lid, subject: 'eng' }])),
  });
  const lesson = await p.evaluate(async (id) => (await import('/src/content/courses/eng/gridbasics.nl.js')).default.lessons.find((l) => l.id === id), lid);
  await p.locator('.course-today').waitFor();
  await p.evaluate(() => window.__app.go('realweek'));
  await p.locator('.realweek .text-input').waitFor();
  await onePrimary(p, 'real week form');
  const tomorrow = new Date(Date.now() + 86400000);
  await p.locator('.realweek input[type="date"]').fill(`${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`);
  await p.locator('.realweek .text-input').fill('Netcongestie-overleg bij Enexis');
  await p.locator('details.rw-topic > summary').click();
  await p.locator('.rw-topic-select').selectOption('eng.gridbasics');
  await onePrimary(p, 'real week form with the topic open');
  await shotP('92-event-topic');
  await p.getByRole('button', { name: /Toevoegen/ }).click();
  await p.locator('.rw-refresh', { hasText: 'Het elektriciteitsnet' }).waitFor();
  await onePrimary(p, 'real week with an event');
  const st0 = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (JSON.stringify(st0.events[0].topics) !== '["eng.gridbasics"]') throw new Error(`topics: ${JSON.stringify(st0.events[0].topics)}`);
  await p.evaluate(() => window.__app.go('home'));
  await p.locator('.course-today', { hasText: 'Voor Netcongestie-overleg bij Enexis' }).waitFor();
  await shotP('93-prep-today');
  await dark('93-prep-today-dark', async () => {
    await p.evaluate(() => window.__app.go('home'));
    await p.locator('.course-today', { hasText: 'Voor Netcongestie' }).waitFor();
  });
  await p.locator('.course-today .today-go').click();
  await p.locator('.screen.due .quiz-card').waitFor();
  // The prep set is up to five questions (every recall question of the lesson counts, not just the four seeded ones).
  for (let i = 0; i < 5 && !(await p.locator('.screen.due .quiz-review').count()); i++) {
    await p.locator('.screen.due .quiz-card').waitFor();
    // The prep set draws from every recall question of the lesson, so it holds the new kinds (select all,
    // match pairs, ...) too: those have options AND a Controleer button by design (v18 F1). Only a plain
    // choice question must show no filled button next to its options.
    const kind = await p.locator('.screen.due .quiz-card [class*="kind-"]').count();
    if (!(await p.locator('.screen.due .opt').count()) || kind) await onePrimary(p, 'prep due screen');
    else if (await p.locator('.btn-primary:visible').count()) throw new Error('prep: filled button next to the options');
    await answerRightKind(p, lesson, '.screen.due .quiz-card');
  }
  await p.locator('.screen.due .quiz-review .btn-primary').click();
  await p.locator('.due-done').waitFor();
  await onePrimary(p, 'prep done');
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (JSON.stringify(st.courses.eng.prepped) !== JSON.stringify([st.events[0].id])) throw new Error(`prepped: ${JSON.stringify(st.courses.eng.prepped)}`);
  if (Object.values(st.days).reduce((a, b) => a + b, 0) !== 1) throw new Error('a prep session counts once');
  await p.locator('.due-done ~ .btn-primary').click();
  await p.locator('.course-today').waitFor();
  if ((await p.locator('.course-today').innerText()).includes('Voor Netcongestie')) throw new Error('Today still offers the refresh');
  await c.close();
});

await step('hint: the sure/guess control is gone; one hint per question; correct after a hint does not climb', async () => {
  const lid = 'eng.flow.changeover';
  const { c, p, shotP, dark } = await v9Context();
  const lesson = await p.evaluate(async (id) => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === id), lid);
  await p.locator('.course-today').waitFor();
  lesson.quiz = await quizOf(p, 'eng', 'flow', lid);
  await p.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: id }), lid);
  for (const q of lesson.pre) {
    if ('number' in q) { await p.locator('.pre-card .quiz-num').fill('1'); await p.locator('.lesson > .pre-next').click(); }
    else await p.locator('.pre-card .opt').first().click();
    await p.locator('.lesson > .pre-next').click();
  }
  for (let i = 0; i < lesson.teach.length; i++) await p.locator('.lesson > .btn-primary').click();
  await p.locator('.example-card').waitFor();
  await p.locator('.lesson > .btn-primary').click();
  // Q1 (a choice): no "Ik weet het / Ik gok" control; a secondary Hint button.
  await p.locator('.quiz-card .quiz-hint-btn', { hasText: 'Hint' }).waitFor();
  if (await p.locator('.guess-row, .guess-sure, .guess-toggle').count()) throw new Error('the sure/guess control is still there');
  if (await p.locator('.quiz-card .quiz-hint-btn.btn-primary').count()) throw new Error('Hint must not be the primary button');
  if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz: filled button next to the options and the hint');
  await p.locator('.quiz-card .quiz-hint-btn').click();
  await p.locator('.quiz-card .quiz-hint.on', { hasText: 'Deze valt af' }).waitFor();
  if (await p.locator('.quiz-card .quiz-hint-btn').count()) throw new Error('a hint can be used once: the button should be gone');
  const struck = p.locator('.quiz-card .opt.struck');
  if (await struck.count() !== 1) throw new Error(`expected one struck option, got ${await struck.count()}`);
  if (!(await struck.isDisabled())) throw new Error('the struck option can still be tapped');
  const q1 = lesson.recall[0];
  if ((await struck.innerText()).trim() === q1.answer) throw new Error('the hint struck the right answer');
  if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz with a hint: filled button next to the options');
  await shotP('94-quiz-hint');
  await dark('94-quiz-hint-dark', async () => { await p.locator('.quiz-card .quiz-hint.on').waitFor(); });
  await answerRight(p, lesson);
  // Q2 (a number): a fresh question has its own Hint again; one filled button; answer wrong without a hint.
  await p.locator('.quiz-card .quiz-progress', { hasText: '2/' }).waitFor();
  await p.locator('.quiz-card .quiz-hint-btn').waitFor();
  if (await p.locator('.quiz-card .quiz-hint.on').count()) throw new Error('the hint of Q1 carried over to Q2');
  await onePrimary(p, 'quiz card with the hint button');
  const q2 = lesson.recall[1];
  await p.locator('.quiz-card .quiz-num').fill(String(q2.number + 1000));
  await p.locator('.quiz-card .btn-primary').click();
  for (let i = 2; i < lesson.quiz.length; i++) await answerRight(p, lesson);
  await p.locator('.quiz-review').waitFor();
  if (await p.locator('.review-row.hinted').count() !== 1) throw new Error('expected one hinted question in the review');
  await p.locator('.review-row.hinted.ok .hint-mark', { hasText: 'Met een hint' }).waitFor();
  await onePrimary(p, 'quiz review with a hinted question');
  await shotP('95-hint-review');
  await dark('95-hint-review-dark', async () => { await p.locator('.quiz-review').waitFor(); });
  await p.locator('.quiz-review .btn-primary').click();
  await answerRight(p, lesson);
  await p.locator('.quiz-review .btn-primary').click();
  await p.locator('.lesson-done').waitFor();
  let st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const box = (i) => st.courseReviews[`nl|${lid}#r${i}`].box;
  // Correct after a hint: box 1 (no climb); wrong: box 1; correct without a hint: box 2.
  if (box(0) !== 1 || box(1) !== 1 || box(2) !== 2) throw new Error(`boxes: ${[0, 1, 2, 3].map(box)}`);
  // Back after a long break: a question due 90 days ago is still in the queue.
  const old = new Date(Date.now() - 90 * 86400000);
  const oldKey = `${old.getFullYear()}-${String(old.getMonth() + 1).padStart(2, '0')}-${String(old.getDate()).padStart(2, '0')}`;
  await p.evaluate(([k, d]) => {
    const s = JSON.parse(localStorage.getItem('spraakwater:v1'));
    s.courseReviews = { [k]: { box: 3, due: d, lesson: 'eng.flow.takt', subject: 'eng' } };
    localStorage.setItem('spraakwater:v1', JSON.stringify(s));
  }, ['nl|eng.flow.takt#r1', oldKey]);
  await p.reload();
  await p.locator('.due-card', { hasText: '1' }).click();
  const takt = await p.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.takt'));
  await p.locator('.screen.due .quiz-q', { hasText: takt.recall[1].q.trim().slice(0, 30) }).waitFor();
  await c.close();
});

await step('layout: each home at 390 px in light and dark, one primary, bands, tracks and the Spreken height', async () => {
  // The weekend boss card (Fri-Sun, one per week) adds about 100 px, so the Spreken height is measured with this week's
  // boss round done (the same on every weekday) and, separately, with the card showing when the day allows it.
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'start' }, history: [{ drill: 'boss', ts: Date.now() }] });
  const ready = { start: '.start-card', speak: '.band-today .today-go', eng: '.course-eng .track', pm: '.course-pm .track' };
  for (const sub of ['start', 'speak', 'eng', 'pm']) {
    const redraw = async () => { await p.evaluate((x) => window.__app.setSubject(x), sub); await p.locator(ready[sub]).first().waitFor(); };
    await redraw();
    await onePrimary(p, `${sub} home`);
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > 390);
    if (wide) throw new Error(`${sub} home scrolls sideways at 390 px`);
    await shotP(`98-home-${sub}`);
    await dark(`98-home-${sub}-dark`, redraw);
    await onePrimary(p, `${sub} home (dark)`);
  }
  // Spreken with every group closed: at most about 2.5 screens.
  await p.evaluate(() => window.__app.setSubject('speak'));
  await p.locator('.band-today .today-go').waitFor();
  if (await p.locator('details.drill-group[open]').count()) throw new Error('groups open by default');
  const tall = await p.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  if (tall > 2.6) throw new Error(`Spreken home is ${tall.toFixed(2)} screens tall`);
  // Fri-Sun with the boss card still open: that one extra card may add at most 0.2 screen.
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); s.history = []; localStorage.setItem('spraakwater:v1', JSON.stringify(s)); });
  await p.reload();
  await p.locator('.band-today .today-go').waitFor();
  const tallBoss = await p.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  if (tallBoss > 2.8) throw new Error(`Spreken home with the boss card is ${tallBoss.toFixed(2)} screens tall`);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); s.history = [{ drill: 'boss', ts: Date.now() }]; localStorage.setItem('spraakwater:v1', JSON.stringify(s)); });
  await p.reload();
  await p.locator('.band-today .today-go').waitFor();
  // The next round is on top, then the lesson; the quests fold comes last in Vandaag. Terugluisteren is in the last band.
  const order = await p.locator('.band-today > *').evaluateAll((els) => els.map((e) => e.className));
  if (!order[1].includes('today-card') || !order[2].includes('btn-hero') || !order[order.length - 1].includes('quest-card')) throw new Error(`Vandaag order: ${order.join(' | ')}`);
  await p.locator('.band-real .lb-entry').waitFor();
  // Course homes: exactly one track open, the one with the next step; Begrippen and the real week in one row.
  await p.evaluate(() => window.__app.setSubject('eng'));
  await p.locator('.course-eng .track').first().waitFor();
  // Engineering has a map now, like Projecten. UI phase 5 (F6): under the map one closed row, "Alle modules als lijst",
  // not a fold per zone; open, it lists the map's zones in the map's order, each with its field's modules.
  if (await p.locator('.course-eng details.track[open]').count() !== 0) throw new Error('expected no open track under the map');
  const zoneList = async (subject) => {
    const want = await p.evaluate(async (s) => { const [{ mapFor }, { FIELDS }] = await Promise.all([import('/src/content/courses/maps/index.js'), import('/src/content/courses/index.js')]);
      return mapFor(s).zones.map((z) => ({ name: z.label.nl, n: FIELDS.find((f) => f.id === z.field).modules.length })); }, subject);
    if (await p.locator(`.course-${subject} details.track`).count() !== 1 || await p.locator(`.course-${subject} details.track-zone`).count()) throw new Error(`${subject}: expected one list row under the map, no zone folds`);
    const row = p.locator(`.course-${subject} details.all-modules`);
    if (!/^Alle modules als lijst$/.test((await row.locator('summary h2').innerText()).trim())) throw new Error(`${subject}: list row title ${await row.locator('summary h2').innerText()}`);
    const got = await row.locator('.zone-list').evaluateAll((ss) => ss.map((z) => ({ name: z.querySelector('.topic-title').textContent, n: z.querySelectorAll('.module-row').length })));
    if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${subject} zone list ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
  };
  await zoneList('eng');
  await p.locator('.course-eng details.all-modules > summary').click();
  await p.locator('.course-eng details.all-modules[open] .module-row', { hasText: 'Capaciteit en flow' }).waitFor();
  await p.locator('.quick-row .glossary-entry').waitFor();
  await p.locator('.quick-row .rw-entry').waitFor();
  const tiers = await p.locator('.course-eng details.track[open] .module-meta .tier').allInnerTexts();
  if (!tiers.length || tiers.some((x) => !/^(INSTAP|VERDIEPING|SPECIALIST)$/i.test(x.trim()))) throw new Error(`module tiers: ${[...new Set(tiers)]}`);
  if (await p.locator('.course-eng .module-meta', { hasText: /Werkkennis|Gevorderd/i }).count()) throw new Error('a module label uses a topic level name');
  // Projecten: the map's zones too, a collapsed one opens on tap.
  await p.evaluate(() => window.__app.setSubject('pm'));
  await p.locator('.course-pm .track').first().waitFor();
  await zoneList('pm');
  await p.locator('.course-pm details.all-modules > summary').click();
  await p.locator('.course-pm details.all-modules[open] .zone-list').last().locator('.module-row').first().waitFor();
  await shotP('98-home-pm-agile-open');
  await c.close();
});

await step('polish: the real week from the start screen and course homes; welcome text; settings order; page language', async () => {
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'start' } });
  if (await p.evaluate(() => document.documentElement.lang) !== 'nl') throw new Error('html lang is not nl');
  await p.locator('.start-cards .start-card').nth(2).waitFor();
  await p.locator('.start .rw-entry', { hasText: 'Mijn echte week' }).waitFor();
  await onePrimary(p, 'start with the real-week entry');
  await shotP('96-start-realweek-entry');
  await dark('96-start-realweek-entry-dark', async () => { await p.evaluate(() => window.__app.go('home')); await p.locator('.start .rw-entry').waitFor(); });
  await p.locator('.start .rw-entry').click();
  await p.locator('main.screen.realweek').waitFor();
  for (const sub of ['eng', 'pm']) {
    await p.evaluate((x) => window.__app.setSubject(x), sub);
    await p.locator(`.course-${sub} .rw-entry`).waitFor();
    await onePrimary(p, `course home ${sub} with the real-week entry`);
  }
  await p.locator('.course-pm .rw-entry').scrollIntoViewIfNeeded();
  await shotP('97-course-realweek-entry');
  await dark('97-course-realweek-entry-dark', async () => { await p.evaluate(() => window.__app.go('home')); await p.locator('.course-pm .rw-entry').waitFor(); });
  await p.locator('.course-pm .rw-entry').click();
  await p.locator('main.screen.realweek').waitFor();
  // Settings: sync above the coach and the key.
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.settings-group').first().waitFor();
  const order = await p.locator('[data-section]').evaluateAll((els) => els.map((e) => e.dataset.section));
  if (order.indexOf('sync') < 0 || order.indexOf('sync') > order.indexOf('coach')) throw new Error(`settings order: ${order}`);
  await shotP('98a-settings-sync-first');
  await p.evaluate(() => window.__app.updateSettings({ lang: 'en' }));
  if (await p.evaluate(() => document.documentElement.lang) !== 'en') throw new Error('html lang did not follow the language');
  await p.evaluate(() => window.__app.updateSettings({ lang: 'nl' }));
  // Welcome: plain subject list, extras per subject, sync mentioned.
  await p.evaluate(() => window.__app.go('welcome'));
  await p.locator('.welcome-list li').first().waitFor();
  const look = await p.locator('.welcome-list li').first().evaluate((el) => { const cs = getComputedStyle(el); return `${cs.borderTopWidth}|${cs.backgroundColor}`; });
  if (!look.startsWith('0px|') || !/rgba\(0, 0, 0, 0\)|transparent/.test(look)) throw new Error(`welcome subjects still look like cards: ${look}`);
  await shotP('98-welcome-subjects');
  await dark('98-welcome-subjects-dark', async () => { await p.evaluate(() => window.__app.go('welcome')); await p.locator('.welcome-list li').first().waitFor(); });
  await p.evaluate(() => window.__app.go('welcome'));
  await p.getByRole('button', { name: 'Volgende' }).click();
  await p.locator('.welcome-slide', { hasText: 'Extra oefeningen staan per vak' }).waitFor();
  await p.getByRole('button', { name: 'Volgende' }).click();
  await p.locator('.welcome-slide', { hasText: 'eerst rondkijken' }).waitFor();
  await p.getByRole('button', { name: 'Ik kijk rond' }).click();
  await p.locator('main.screen.tour').waitFor();
  await c.close();
});

await step('polish: quiz back shows the earlier answer; Raden and Lezen buttons alike; spacing; plan saved under the done card', async () => {
  const lid = 'eng.flow.takt';
  const { c, p, shotP, dark } = await v9Context();
  const lesson = await p.evaluate(async (id) => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === id), lid);
  await p.locator('.course-today').waitFor();
  lesson.quiz = await quizOf(p, 'eng', 'flow', lid);
  await p.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: id }), lid);
  await p.locator('.pre-card').waitFor();
  const width = async (sel) => (await p.locator(sel).first().boundingBox()).width;
  for (const q of lesson.pre) {
    if ('number' in q) { await p.locator('.pre-card .quiz-num').fill('1'); await p.locator('.lesson > .pre-next').click(); }
    else await p.locator('.pre-card .opt').first().click();
    const w = await width('.lesson > .pre-next');
    if (w < 340) throw new Error(`Raden: Verder is not full width (${w})`);
    await shotP('104-pre-next-full-width');
    await p.locator('.lesson > .pre-next').click();
  }
  await p.locator('.teach-card').waitFor();
  const wRead = await width('.lesson > .btn-primary');
  if (wRead < 340) throw new Error(`Lezen: Verder is not full width (${wRead})`);
  for (let i = 0; i < lesson.teach.length; i++) await p.locator('.lesson > .btn-primary').click();
  if (lesson.example.kind === 'faded') { await p.locator('.reveal-btn').click(); await p.locator('.example-card .btn-primary').click(); }
  else await p.locator('.lesson > .btn-primary').click();
  await p.locator('.quiz-card').waitFor();
  // The first question: the back button sits apart from the answer controls.
  const backBox = await p.locator('.quiz-card .lesson-back').boundingBox();
  const above = await p.locator('.quiz-card .btn-primary, .quiz-card .opt').last().boundingBox();
  if (backBox.y - (above.y + above.height) < 8) throw new Error('first question: back touches the answer controls');
  await shotP('99-quiz-first-spacing');
  await dark('99-quiz-first-spacing-dark', async () => { await p.locator('.quiz-card').waitFor(); });
  // Answer the first question (with a hint, wrong), then go back: the pick and the hint are shown again.
  const q1 = lesson.recall[0];
  await p.locator('.quiz-card .quiz-hint-btn').click();
  await p.locator('.quiz-card .quiz-hint.on').waitFor();
  let mine;
  if ('number' in q1) { mine = String(q1.number + 7); await p.locator('.quiz-card .quiz-num').fill(mine); await p.locator('.quiz-card .btn-primary').click(); }
  else {
    // A wrong option the hint did not strike.
    const gone = (await p.locator('.quiz-card .opt.struck').innerText()).trim();
    mine = q1.options.find((o) => o !== q1.answer && o !== gone);
    await p.locator('.quiz-card .opt', { hasText: mine }).first().click();
  }
  await p.locator('.quiz-card .quiz-progress', { hasText: '2/' }).waitFor();
  await p.locator('.quiz-card .quiz-back').click();
  await p.locator('.quiz-card .quiz-picked', { hasText: 'Je koos:' }).waitFor();
  await p.locator('.quiz-card .quiz-hint.on').waitFor();
  if (await p.locator('.quiz-card .quiz-hint-btn').count()) throw new Error('quiz back: the hint was used, no second Hint button');
  if ('number' in q1) {
    if ((await p.locator('.quiz-card .quiz-num').inputValue()) !== mine) throw new Error('numeric answer not prefilled');
    await onePrimary(p, 'quiz back with the earlier answer');
  } else {
    await p.locator('.quiz-card .opt.chosen[aria-pressed="true"]', { hasText: mine }).waitFor();
    if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz back: filled button next to the options');
  }
  await shotP('100-quiz-back-picked');
  await dark('100-quiz-back-picked-dark', async () => { await p.locator('.quiz-card .quiz-picked').waitFor(); });
  for (let i = 0; i < lesson.quiz.length; i++) {
    await p.locator('.quiz-card').waitFor();
    await answerRight(p, lesson);
  }
  await p.locator('.quiz-review .btn-primary').click();
  await p.locator('.lesson-done').waitFor();
  // The plan field directly under the done card; a quiet "Bewaard" after typing.
  if (!(await p.locator('.lesson-done + .plan-card').count())) throw new Error('plan field is not right under the done card');
  await p.locator('.plan-card .plan-input').fill('Als de planner de takt noemt, vraag ik hoe die berekend is.');
  await p.locator('.plan-card .plan-saved[aria-live="polite"]', { hasText: 'Bewaard' }).waitFor({ timeout: 3000 });
  const draft = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.planDraft);
  if (!draft || !draft.text.startsWith('Als de planner')) throw new Error(`draft not kept: ${JSON.stringify(draft)}`);
  await onePrimary(p, 'lesson done with the plan saved');
  await shotP('101-plan-saved');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await shotP('101-plan-saved-dark');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // Closing the app on this screen: the next start turns the draft into the plan, once.
  await p.reload();
  await p.locator('.course-today').waitFor();
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if ('planDraft' in st.ui || !st.courses.eng.plans || st.courses.eng.plans.length !== 1) throw new Error(`draft not committed once: ${JSON.stringify(st.courses.eng.plans)}`);
  await c.close();
});

await step('polish: speaking intro shows Start without scrolling, labelled timing; the real week shows the linked topic', async () => {
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'speak' } });
  await p.locator('.btn-hero').waitFor();
  await p.evaluate(() => window.__app.startDrill('explain'));
  await p.locator('.intro-card .tip[open]').waitFor();
  await p.locator('.intro-card .timing-line', { hasText: 'Spreektijd' }).waitFor();
  const box = await p.getByRole('button', { name: 'Start' }).boundingBox();
  if (!box || box.y + box.height > 844) throw new Error(`Start is below the fold: ${JSON.stringify(box)}`);
  await onePrimary(p, 'speaking intro');
  await p.screenshot({ path: `${out}/102-intro-start-visible.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.screenshot({ path: `${out}/102-intro-start-visible-dark.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await shotP('102b-intro-full');
  // A saved event with a topic shows the module title.
  const tomorrow = new Date(Date.now() + 86400000);
  const tk = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  await p.evaluate((d) => { const s = window.__app.state; window.__app.setState({ ...s, events: [{ id: 'e1', type: 'client', date: d, text: 'Overleg met de netbeheerder', topics: ['eng.gridbasics'] }] }); window.__app.go('realweek'); }, tk);
  await p.locator('.rw-event .rw-topic-line', { hasText: 'Onderwerp: Het elektriciteitsnet' }).waitFor();
  await onePrimary(p, 'real week with a topic line');
  await shotP('103-realweek-topic');
  await dark('103-realweek-topic-dark', async () => { await p.evaluate(() => window.__app.go('realweek')); await p.locator('.rw-topic-line').waitFor(); });
  await c.close();
});

// v10: topic modules. Until real topic content lands, the index is served with
// the eng.machining entry replaced by a fixture: one topic (Draaien) whose four
// levels are lessons that exist today. Reusable: pass another entry text.
const MACHINING_TOPIC_FIXTURE = `{ id: 'eng.machining', subject: 'eng', track: 'discrete', level: 1, title: { en: 'Machining', nl: 'Verspanen' }, blurb: { en: 'Turning, milling, drilling and CNC.', nl: 'Draaien, frezen, boren en CNC.' },
    topics: [{ id: 'turning', title: { en: 'Turning', nl: 'Draaien' }, levels: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.tools', 'eng.machining.quality'] }],
    lessons: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.tools', 'eng.machining.quality'],
    questions: { 'eng.machining.processes': 4, 'eng.machining.cutting': 4, 'eng.machining.tools': 4, 'eng.machining.quality': 4 } },`;
async function routeModuleEntry(c, moduleId, entry) {
  await c.route(/\/src\/content\/courses\/index\.js(\?.*)?$/, async (route) => {
    const res = await route.fetch();
    const text = await res.text();
    const start = text.indexOf(`{ id: '${moduleId}',`);
    if (start < 0) throw new Error(`${moduleId} not in the index`);
    // The next module entry (two-space indent), not a topic inside this one.
    const after = text.slice(start + 1).search(/\n  \{ id: '|\n\];/);
    const end = start + 1 + after;
    await route.fulfill({ response: res, body: `${text.slice(0, start)}${entry}${text.slice(end)}` });
  });
}
// A context without the service worker (it would answer before the route) and
// with the fixture index; seeded like v9Context.
async function topicContext(seed = {}, { entry = MACHINING_TOPIC_FIXTURE, setup = null } = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await routeModuleEntry(c, 'eng.machining', entry);
  if (setup) await setup(c);
  await c.route(FILM_URL, fulfillStub);
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { subject: 'eng' }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n, opts = {}) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled', ...opts });
  };
  return { c, p, shotP };
}
// v9-style progress on the fixture topic: Basis passed, Werkkennis owned.
const topicSeed = () => {
  const lessons = { 'eng.machining.processes': { read: 1000, passed: 1000 }, 'eng.machining.cutting': { read: 2000, passed: 2000 } };
  const courseReviews = Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|eng.machining.cutting#r${i}`, { box: 4, due: '2099-01-01', lesson: 'eng.machining.cutting', subject: 'eng' }]));
  // Gevorderd and Expert openers of this topic are seen already (the opener step has its own seed);
  // Werkkennis is passed, which counts as seen without an entry.
  const seenLevels = [3, 4].map((n) => `eng.machining/turning#${n}`);
  return { courses: { eng: { lessons, sessions: [], seenLevels } }, courseReviews };
};
// Since the practice tests (v18 T2) "your next step" offers an open test he never took, between
// modules, once a day. The steps below that check the next LESSON turn that off: one test of the
// subject finished today (a record with lastDay today) is enough. The test offer has its own step.
const testedTodaySeed = (seed, subject) => ({ ...seed, courses: { ...seed.courses, [subject]: { ...seed.courses[subject], tests: { [`${subject === 'eng' ? 'eng.machining' : 'pm.intake'}/level/1`]: { best: 50, last: 50, attempts: 1, lastDay: dayKey() } } } } });
// v17: a topic module lives on its own screen; tap its row on the course home.
const openTopicModule = async (p) => {
  if (!(await p.locator('.module-screen').count())) {
    await p.locator('.course-home').waitFor();
    await clickModuleRow(p, 'Verspanen');
  }
  const mod = p.locator('.module-screen');
  await mod.locator('.path-stop').first().waitFor();
  return mod;
};

await step('topics: the path map in a module (fixture)', async () => {
  const { c, p, shotP } = await topicContext(topicSeed());
  // The row on the course home keeps its progress line; the topics are on the module screen.
  await p.locator('.course-home').waitFor();
  if (!(await p.locator('.module-row', { hasText: 'Verspanen' }).locator('.module-meta', { hasText: '2/4 niveaus' }).count())) throw new Error('no levels count in the module row');
  // v17 Task 12: the title is one line and the English name sits small under it, not inline.
  const rowGeo = await p.evaluate(() => [...document.querySelectorAll('.module-row')].map((r) => {
    const t = r.querySelector('.module-title').getBoundingClientRect();
    const e = r.querySelector('.module-en-line');
    const eb = e && e.getBoundingClientRect();
    const tEl = r.querySelector('.module-title');
    return { clipped: tEl.scrollWidth > tEl.clientWidth, h: t.height, lh: parseFloat(getComputedStyle(r.querySelector('.module-title')).lineHeight) || 24, under: eb ? eb.top >= t.bottom - 1 : null, enH: eb ? eb.height : 0, hasInline: !!r.querySelector('.module-en') };
  }));
  if (!rowGeo.length) throw new Error('no module rows');
  for (const g of rowGeo) {
    if (g.clipped) throw new Error(`a module title is cut off with an ellipsis at 390 px: ${JSON.stringify(g)}`);
    if (g.h > g.lh * 1.6) throw new Error(`a module title wraps: ${JSON.stringify(g)}`);
    if (g.under === false || g.hasInline) throw new Error(`English name not under the title: ${JSON.stringify(g)}`);
  }
  if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw new Error('module rows scroll sideways');
  if (await p.locator('.course-home .topic-row').count()) throw new Error('the course home still unfolds topics');
  const mod = await openTopicModule(p);
  const chips = mod.locator('.topic-row').first().locator('.path-stop');
  // v16: a level shows once the one before it is passed; Expert is hidden until Gevorderd is.
  if (await chips.count() !== 3) throw new Error(`expected 3 visible stops, got ${await chips.count()}`);
  const cls = await chips.evaluateAll((els) => els.map((e) => e.className));
  if (!cls[0].includes('s-passed') || !cls[1].includes('s-owned') || !cls[2].includes('s-next')) throw new Error(`stop states: ${cls.join(' | ')}`);
  // (An untouched topic showing only its first level is covered by tests/pathmap.test.js; this fixture has one topic.)
  if (!(await chips.nth(0).locator('.ico-check').count()) || !(await chips.nth(1).locator('.ico-check-check').count())) throw new Error('stop state icons missing');
  if ((await mod.locator('.topic-row').first().locator('.path-next').innerText()).trim() !== 'Volgende') throw new Error('next stop not labelled Volgende');
  if (await chips.nth(1).getAttribute('aria-label') !== 'Draaien, Werkkennis: beheerst') throw new Error(`aria: ${await chips.nth(1).getAttribute('aria-label')}`);
  if (await mod.locator('.path-stop.btn-primary').count()) throw new Error('a stop is a primary button');
  // The hidden level: a faint dashed stub that says what it counts (+1 niveau, UI phase 5), no name, not focusable.
  const stub = mod.locator('.topic-row').first().locator('.path-stub');
  if ((await stub.innerText()).trim() !== '+1 niveau') throw new Error(`stub: ${await stub.innerText()}`);
  if (await stub.evaluate((e) => e.tabIndex >= 0)) throw new Error('the stub is focusable');
  if (!(await mod.locator('.topic-count', { hasText: '2/4' }).count())) throw new Error('no topic count');
  if (!(await mod.locator('.module-continue', { hasText: 'Verder: Draaien · Gevorderd' }).count())) throw new Error('continue does not name the level');
  if (!(await mod.locator('.path-end .medal-none').count())) throw new Error('no empty medal ring at the module end');
  await onePrimary(p, 'module screen (the continue button is the one filled button)');
  // Every stop is a 44 px target and nothing on the path overflows the card at 390 px.
  const small = await mod.locator('.path-stop').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().width < 44 || e.getBoundingClientRect().height < 44).length);
  if (small) throw new Error(`${small} stops under 44 px`);
  const over = await mod.locator('.path').evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth + 1).length);
  if (over) throw new Error('a path overflows');
  // A one-word label is never broken inside the word.
  const broken = await mod.locator('.path-label').evaluateAll((els) => els.filter((e) => {
    if (/\s/.test(e.textContent.trim())) return false;
    const r = document.createRange(); r.selectNodeContents(e);
    return r.getClientRects().length > 1;
  }).map((e) => e.textContent));
  if (broken.length) throw new Error(`stop label broken mid-word: ${broken.join(', ')}`);
  await mod.scrollIntoViewIfNeeded();
  await shotP('110-topic-chips');
  await mod.screenshot({ path: `${out}/111-topic-chips-390.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await openTopicModule(p);
  await shotP('110-topic-chips-dark');
  await mod.screenshot({ path: `${out}/111-topic-chips-390-dark.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // A visible chip opens its lesson.
  const title = await p.evaluate(async () => (await import('/src/content/courses/eng/machining.nl.js')).default.lessons.find((l) => l.id === 'eng.machining.processes').title);
  await chips.nth(0).click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  if ((await p.locator('.round-title').innerText()).trim() !== title) throw new Error('Basis chip did not open eng.machining.processes');
  await p.locator('.round-top .icon-btn').first().click();
  await openTopicModule(p);
  await c.close();
});

// v18 T2: when the level just finished opens a practice test, "your next step" offers it (once, between
// modules) before the next lesson. The two steps below turn the offer off to check the lesson pick.
await step('topics: finishing a level offers its practice test as the next step (fixture)', async () => {
  const { c, p } = await topicContext(topicSeed());
  await p.locator('.course-today .today-why', { hasText: 'Net open: toets wat je weet' }).waitFor();
  await c.close();
});

await step('topics: where you are (fixture)', async () => {
  const { c, p, shotP } = await topicContext(testedTodaySeed(topicSeed(), 'eng'));
  const mod = await openTopicModule(p);
  // Chip 3 is Gevorderd: eng.machining.tools in the fixture.
  await mod.locator('.topic-row').first().locator('.path-stop').nth(2).click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await shotP('112-lesson-place');
  await playLesson(p, 'eng', 'machining', 'eng.machining.tools');
  const nextBtn = p.locator('.next-level');
  if ((await nextBtn.innerText()).trim() !== 'Volgende: Draaien · Expert') throw new Error(`next level: ${await nextBtn.innerText()}`);
  if (await p.locator('.next-level.btn-primary').count()) throw new Error('next level is a primary button');
  await onePrimary(p, 'lesson done with a next level');
  await shotP('113-done-next-level');
  // Dark through the system setting (theme Auto), so the done card stays.
  await p.emulateMedia({ colorScheme: 'dark' });
  await shotP('113-done-next-level-dark');
  await p.emulateMedia({ colorScheme: 'light' });
  await p.getByRole('button', { name: 'Terug naar de cursus' }).click();
  // v17 Task 6b: a lesson opened from the module screen returns to it; the course home is one tap away.
  await p.locator('.module-screen .module-continue').waitFor();
  await p.locator('.module-screen .lesson-back').click();
  await p.locator('.course-today .today-why', { hasText: 'Takt en lijnbalans · Basis' }).waitFor();
  await onePrimary(p, 'course home after a topic lesson');
  await shotP('114-today-topic');
  await p.getByRole('button', { name: 'Overzicht' }).click();
  await p.locator('.start-eng .start-why', { hasText: 'Takt en lijnbalans · Basis' }).waitFor();
  // The figure of a topic lesson gets its level: cutting is Werkkennis (2).
  await p.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.machining', lessonId: 'eng.machining.cutting' }));
  const lesson = await p.evaluate(async () => (await import('/src/content/courses/eng/machining.nl.js')).default.lessons.find((l) => l.id === 'eng.machining.cutting'));
  for (const q of lesson.pre) {
    if ('number' in q) { await p.locator('.pre-card .quiz-num').fill('1'); await p.locator('.lesson > .pre-next').click(); }
    else await p.locator('.pre-card .opt').first().click();
    await p.locator('.lesson > .pre-next').click();
  }
  // a film lesson: the figure sits in the Film step, under the film
  const src = await p.locator('.film-card .figure-frame').getAttribute('name', { timeout: 5000 });
  if (!/[?&]level=2(&|$)/.test(src)) throw new Error(`figure frame name without level=2: ${src}`);
  await c.close();
});

// v17 Task 6b: a lesson, check or situation opened from the module screen returns to it;
// opened from the course home's Today card it still returns to the course home.
await step('module return: a lesson opened from the module screen ends on the module screen (fixture)', async () => {
  const { c, p, shotP } = await topicContext(topicSeed());
  const mod = await openTopicModule(p);
  if (!(await mod.locator('.topic-count', { hasText: '2/4' }).count())) throw new Error('start: expected 2/4');
  await mod.locator('.topic-row').first().locator('.path-stop').nth(2).click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await playLesson(p, 'eng', 'machining', 'eng.machining.tools');
  await onePrimary(p, 'lesson done (module origin)');
  // The next-level button keeps the origin: play the Expert lesson it opens.
  await p.locator('.lesson-done ~ .next-level').click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Expert' }).waitFor();
  await playLesson(p, 'eng', 'machining', 'eng.machining.quality');
  // The done card's primary opens the situation; it still carries the origin, so its primary returns to the module screen.
  await p.locator('.lesson > .btn-primary', { hasText: 'Probeer het in een situatie' }).click();
  await p.locator('.sit-answer').fill('Welke maat valt buiten de tolerantie, en sinds wanneer?');
  await p.locator('.situation > .btn-primary').click();
  await p.locator('.rubric-line input').nth(0).check();
  await p.locator('.situation > .btn-primary').click();
  await p.locator('.sit-result').waitFor();
  await onePrimary(p, 'situation result (module origin)');
  await p.locator('.situation > .btn-primary').click();
  await p.locator('.module-screen .topic-count', { hasText: '4/4' }).waitFor();
  // Every level passed: no next lesson, so no continue button (and no filled button) on the module screen.
  if (await p.locator('.module-screen .btn-primary').count() > 1) throw new Error('more than one primary on the module screen');
  await shotP('115-module-after-lesson');
  // A lesson opened from a path stop and closed with x lands on the module screen too.
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').first().click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  await p.locator('.round-top .icon-btn').first().click();
  await p.locator('.module-screen .path-stop').first().waitFor();
  await c.close();
});

await step('module return: a lesson opened from the Today card still returns to the course home (fixture)', async () => {
  const { c, p } = await topicContext(testedTodaySeed(topicSeed(), 'eng'));
  await p.locator('.course-today .today-go').click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  await p.locator('.round-top .icon-btn').first().click();
  await p.locator('.course-today .today-go').waitFor();
  if (await p.locator('.module-screen').count()) throw new Error('Today lesson closed onto a module screen');
  await c.close();
});

// Breadth-first: Intake's last Basis lesson, opened from the Today card, ends
// with "next" pointing at the first Basis lesson of the next module on the road, as the start card
// does. Since 4 Dec that is Measure (DMAIC), no longer Plan: the road runs Intake, Measure, Analyse, Plan.
await step('breadth-first: the last Basis lesson of Intake leads to Measure\'s first Basis lesson', async () => {
  // Approach and tools (first on the road) has its four Basis lessons passed too, so Intake is next.
  const lessons = Object.fromEntries(['pm.approach.route', 'pm.approach.families', 'pm.approach.toolfamilies', 'pm.approach.systems', 'pm.intake.ask', 'pm.intake.stakeholders', 'pm.intake.done'].map((id, i) => [id, { read: 1000 + i, passed: 1000 + i }]));
  const { c, p, shotP } = await topicContext(testedTodaySeed({ courses: { pm: { lessons, sessions: [] } }, ui: { subject: 'pm', andonIntro: true } }, 'pm'));
  await p.locator('.course-pm .course-today .today-why', { hasText: 'Businesscase en voorstel · Basis' }).waitFor();
  if (await p.locator('.course-pm .map-place.is-next[data-module="pm.intake"]').count() !== 1) throw new Error('the map does not mark Intake');
  await p.locator('.course-today .today-go').click();
  await playLesson(p, 'pm', 'intake', 'pm.intake.value');
  const next = p.locator('.next-level');
  if ((await next.innerText()).trim() !== 'Volgende: Meten · Het huidige proces zien · Basis') throw new Error(`next: ${await next.innerText()}`);
  await shotP('116-breadth-next-module');
  await p.getByRole('button', { name: 'Terug naar de cursus' }).click();
  await p.locator('.course-pm .course-today .today-why', { hasText: 'Het huidige proces zien · Basis' }).waitFor();
  if (await p.locator('.course-pm .map-place.is-next[data-module="pm.measure"]').count() !== 1) throw new Error('the map does not mark Meten');
  if (!/Begin met Het huidige proces zien\.$/.test(await p.locator('.course-pm .guide-greeting .guide-say').innerText())) throw new Error('Andon does not name Meten\'s first topic');
  await c.close();
});

// v17: the module screen. The fixture machining module gets an intro film (a
// stub video and a stub film page), so the intro block is real; pm.stuck has
// none and shows its blurb where the film would be.
const MACHINING_INTRO_FIXTURE = MACHINING_TOPIC_FIXTURE.replace("track: 'discrete',", "track: 'discrete', intro: 'eng.machining.intro',");
const PNG_1PX = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const introSetup = async (c) => {
  await c.route(/\/src\/content\/courses\/films\/manifest\.json(\?.*)?$/, async (r) => {
    const res = await r.fetch();
    const m = await res.json();
    const one = { bytes: 1, vtt: 'stub-intro.vtt', dur: 2, scenes: [0] };
    m.films = { ...m.films, 'eng.machining.intro': { poster: 'stub-intro.png', nl: one, en: one } };
    await r.fulfill({ response: res, json: m });
  });
  await c.route(/\/stub-intro\.vtt$/, (r) => r.fulfill({ status: 200, contentType: 'text/vtt', body: 'WEBVTT\n\n' }));
  await c.route(/\/stub-intro\.png$/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PNG_1PX }));
  await c.route(/\/src\/content\/courses\/films\/eng\.machining\.intro\.html(\?.*)?$/, (r) => r.fulfill({
    status: 200, contentType: 'text/html',
    body: '<!doctype html><title>intro</title><script type="application/json" id="film-data">{"scenes":[{"title":{"nl":"Het plaatje","en":"The picture"},"beats":[{"say":{"nl":["Verspanen haalt metaal weg."],"en":["Machining removes metal."]}}]}]}</script>',
  }));
};

await step('module screen: open Verspanen from the Engineering list, the intro block is on top, topics below, continue opens the next lesson', async () => {
  const { c, p, shotP } = await topicContext(topicSeed(), { entry: MACHINING_INTRO_FIXTURE, setup: introSetup });
  await p.locator('.course-home').waitFor();
  // The row keeps its progress line and now opens the module screen; nothing unfolds.
  if (await p.locator('.course-home details.module').count()) throw new Error('a topic module still unfolds on the course home');
  await clickModuleRow(p, 'Verspanen');
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  if ((await ms.locator('h1').innerText()).trim() !== 'Verspanen') throw new Error(`title: ${await ms.locator('h1').innerText()}`);
  if ((await ms.locator('.module-en-line').innerText()).trim() !== 'Machining') throw new Error('no English name under the Dutch title');
  if (!/^dingen maken$/i.test((await ms.locator('.module-field').innerText()).trim())) throw new Error('an Engineering module shows its field (Dingen maken)');
  if ((await ms.locator('.module-intro-title').innerText()).trim() !== 'Begin hier: het grote plaatje') throw new Error('intro heading');
  const video = ms.locator('.module-intro video.film-video');
  await video.waitFor({ timeout: 8000 });
  // Order: title, intro block, continue, topics (UI phase 5, F8: the next step right under the intro).
  const tops = await ms.evaluate((el) => ['.module-screen-title', '.module-intro', '.module-continue', '.topics'].map((q) => el.querySelector(q).getBoundingClientRect().top));
  if (!(tops[0] < tops[1] && tops[1] < tops[2] && tops[2] < tops[3])) throw new Error(`order: ${tops}`);
  await onePrimary(p, 'module screen');
  const cont = ms.locator('.btn-primary.module-continue');
  if ((await cont.innerText()).trim() !== 'Verder: Draaien · Gevorderd') throw new Error(`continue: ${await cont.innerText()}`);
  if ((await cont.boundingBox()).height < 44) throw new Error('continue under 44 px');
  const over = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  if (over) throw new Error('module screen scrolls sideways');
  // The intro counts as seen only when the video ends.
  const seen = () => p.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenIntros || []));
  if ((await seen()).includes('eng.machining')) throw new Error('intro seen before it played');
  await video.evaluate((v) => v.dispatchEvent(new Event('ended')));
  await p.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenIntros || []).includes('eng.machining'));
  await shotP('ms-module-nl');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await ms.locator('.module-intro video').waitFor();
  await shotP('ms-module-dark');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // An unknown module goes to the course home.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.nope' }));
  await p.locator('.course-home').waitFor();
  await clickModuleRow(p, 'Verspanen');
  await ms.waitFor();
  // Back goes to the subject home; continue opens the next lesson.
  await ms.locator('.lesson-back').click();
  await p.locator('.course-home').waitFor();
  await clickModuleRow(p, 'Verspanen');
  await ms.locator('.module-continue').click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await c.close();

  // A module without an intro: its field, and the blurb where the film would be.
  const other = await topicContext({});
  const q = other.p;
  await q.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.perform' }));
  const pm = q.locator('.module-screen');
  await pm.waitFor();
  if (!(await pm.locator('.module-field', { hasText: 'Mensen en invloed' }).count())) throw new Error('no field label');
  // Film cleanup (10 Dec): no film, but the text introduction with its start line. UI phase 5 (F8): the first paragraph
  // shows, the rest and the start line sit behind "Lees meer", which opens them.
  if (await pm.locator('.film-step, .module-intro video').count()) throw new Error('a module without an intro shows a film');
  const start = pm.locator('.module-intro-text .module-intro-start');
  await start.waitFor({ state: 'attached', timeout: 5000 });
  if (await start.isVisible()) throw new Error('the start line shows before "Lees meer"');
  await pm.locator('.module-intro-text .intro-more > summary', { hasText: 'Lees meer' }).click();
  await start.waitFor();
  if (!(await pm.locator('.module-intro-text').innerText()).trim()) throw new Error('no blurb');
  if (!(await pm.locator('.topic-row').count())) throw new Error('no topics');
  await onePrimary(q, 'module screen without an intro');
  await other.shotP('ms-module-nointro-nl');
  await q.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await q.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await other.shotP('ms-module-nointro-dark');
  await other.c.close();
});
// v17 Task 19: the level opener before the first lesson at Werkkennis, Gevorderd or Expert of a topic,
// once; a slow load starts the lesson instead; a level passed before counts as seen; the module screen reads it again.
await step('level openers: the card before the first lesson at a level, once; info button on the module screen reads it again', async () => {
  const seed = { courses: { eng: { lessons: { 'eng.machining.processes': { read: 1000, passed: 1000 } }, sessions: [] } } };
  const { c, p, shotP } = await topicContext(seed);
  const seenLevels = () => p.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenLevels || []));
  const text = (lang, level) => p.evaluate(async ([l, n]) => (await import('./src/content/courses/openers.eng.js')).default['eng.machining/turning'][n][l], [lang, level]);
  // A slow load (here 5 s, the lesson waits 2.5 s) starts the lesson without the card, and the
  // late answer does not draw it over the lesson. The opener stays unseen for next time.
  await c.route('**/openers.eng.js*', async (r) => { await new Promise((res) => setTimeout(res, 5000)); await r.continue(); });
  const mod = await openTopicModule(p);
  const row = mod.locator('.topic-row').first();
  const slowStart = Date.now();
  await row.locator('.path-stop').nth(1).click();
  await p.locator('.lesson .steps').waitFor({ timeout: 4500 });
  if (await p.locator('.opener-card').count()) throw new Error('slow load: the card shows');
  await p.waitForTimeout(Math.max(0, 5600 - (Date.now() - slowStart)));
  if (await p.locator('.opener-card').count() || !(await p.locator('.lesson .steps').count())) throw new Error('slow load: the late openers replaced the lesson');
  if ((await seenLevels()).length) throw new Error('slow load: marked seen');
  await c.unroute('**/openers.eng.js*');
  await p.locator('.round-top .icon-btn').click();
  await p.locator('.module-screen').waitFor();
  // Level 1 has no info button; level 2 has one named "Wat verandert op Werkkennis (<topic>)".
  if (await row.locator('.path-info').count() !== 1) throw new Error(`info buttons: ${await row.locator('.path-info').count()}`);
  const info = row.locator('.path-info');
  if (!(await info.getAttribute('aria-label')).startsWith('Wat verandert op Werkkennis (')) throw new Error(`info name: ${await info.getAttribute('aria-label')}`);
  const ib = await info.boundingBox();
  if (ib.width < 44 || ib.height < 44) throw new Error(`info target ${ib.width}x${ib.height}`);
  // Opening a lesson at level 2 the first time: the opener card first, Andon says it.
  await row.locator('.path-stop').nth(1).click();
  const card = p.locator('.opener-card');
  await card.waitFor();
  if (await p.locator('.lesson .steps').count()) throw new Error('the lesson started before the opener');
  if (await card.locator('.guide').count() !== 1) throw new Error('Andon missing on the opener card');
  if ((await card.locator('.guide-say').innerText()).trim() !== await text('nl', 2)) throw new Error('opener text differs from the data');
  if ((await card.locator('.opener-title').innerText()).trim() !== 'Wat verandert op Werkkennis') throw new Error('opener title');
  await onePrimary(p, 'opener card');
  const begin = p.locator('.opener-begin');
  if ((await begin.innerText()).trim() !== 'Begin') throw new Error('begin label (nl: Begin)');
  if ((await begin.boundingBox()).height < 44) throw new Error('begin under 44 px');
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('opener card scrolls sideways');
  await shotP('opener-card-light-nl');
  // Focus is on the card's heading, so a screen reader starts there.
  if (!(await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('opener-title')))) throw new Error('focus not on the opener heading');
  await p.setViewportSize({ width: 320, height: 700 });
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('opener card scrolls sideways at 320');
  await p.setViewportSize({ width: 390, height: 844 });
  if ((await seenLevels()).length) throw new Error('marked seen before the button');
  // Leaving without pressing does not mark it: it shows again.
  await p.locator('.round-top .icon-btn').click();
  await p.locator('.module-screen').waitFor();
  if ((await seenLevels()).length) throw new Error('marked seen by leaving');
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').nth(1).click();
  await p.locator('.opener-card').waitFor();
  // Dark and English.
  await p.evaluate(() => { window.__app.updateSettings({ theme: 'dark', lang: 'en' }); window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }); });
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').nth(1).click();
  await p.locator('.opener-title', { hasText: 'What changes at Working knowledge' }).waitFor();
  if ((await p.locator('.opener-card .guide-say').innerText()).trim() !== await text('en', 2)) throw new Error('English opener text differs from the data');
  if ((await p.locator('.opener-begin').innerText()).trim() !== 'Start') throw new Error('English begin label (en: Start)');
  await shotP('opener-card-dark-en');
  await p.evaluate(() => { window.__app.updateSettings({ theme: 'light', lang: 'nl' }); window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }); });
  // Guide off: the card stays, without Andon.
  await p.evaluate(() => window.__app.updateSettings({ guide: false }));
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').nth(1).click();
  await p.locator('.opener-card').waitFor();
  if (await p.locator('.opener-card .guide, .opener-card .guide-name').count()) throw new Error('Andon shows with the guide off');
  if ((await p.locator('.opener-card .opener-text').innerText()).trim() !== await text('nl', 2)) throw new Error('guide off: text');
  await shotP('opener-card-noguide-nl');
  await p.evaluate(() => window.__app.updateSettings({ guide: true }));
  // Begin: marked seen, the first step starts.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').nth(1).click();
  await p.locator('.opener-begin').click();
  await p.locator('.lesson .steps').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('the card stays after Begin');
  const after = await seenLevels();
  if (JSON.stringify(after) !== JSON.stringify(['eng.machining/turning#2'])) throw new Error(`seenLevels: ${JSON.stringify(after)}`);
  // Second time: no card, straight to the lesson.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await p.locator('.module-screen .topic-row').first().locator('.path-stop').nth(1).click();
  await p.locator('.lesson .steps').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('the card shows a second time');
  // The module screen's info button reads it again, without touching what is seen.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  const btn = ms.locator('.topic-row').first().locator('.path-info');
  await btn.click();
  const inline = ms.locator('.opener-inline');
  await inline.waitFor();
  if ((await inline.locator('.opener-text').innerText()).trim() !== await text('nl', 2)) throw new Error('inline text');
  if ((await btn.getAttribute('aria-expanded')) !== 'true') throw new Error('aria-expanded not set');
  if (await ms.locator('.guide').count() > 1) throw new Error('more than one Andon on the module screen');
  if (!(await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('opener-title')))) throw new Error('focus did not move to the opener');
  if ((await inline.locator('.opener-close').boundingBox()).height < 44) throw new Error('close under 44 px');
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('module screen with opener scrolls sideways');
  await p.setViewportSize({ width: 320, height: 700 });
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('module screen with opener scrolls sideways at 320');
  await p.setViewportSize({ width: 390, height: 844 });
  if (JSON.stringify(await seenLevels()) !== JSON.stringify(['eng.machining/turning#2'])) throw new Error('the info button changed what is seen');
  await shotP('opener-module-info-nl');
  await inline.locator('.opener-close').click();
  if (await ms.locator('.opener-inline').count()) throw new Error('close did not put the card away');
  if (!(await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('path-info')))) throw new Error('focus did not return to the info button');
  await btn.click();
  await inline.waitFor();
  await btn.click(); // the same button again closes it
  if (await ms.locator('.opener-inline').count()) throw new Error('second tap did not close the card');
  // A level 1 lesson never shows an opener.
  await ms.locator('.topic-row').first().locator('.path-stop').first().click();
  await p.locator('.lesson .steps').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('an opener at level 1');
  await c.close();
  // A learner who passed Werkkennis before the openers existed has been at that level: no card.
  const old = await topicContext({ courses: { eng: { lessons: { 'eng.machining.processes': { read: 1000, passed: 1000 }, 'eng.machining.cutting': { read: 2000, passed: 2000 } }, sessions: [] } } });
  const oms = await openTopicModule(old.p);
  await oms.locator('.topic-row').first().locator('.path-stop').nth(1).click();
  await old.p.locator('.lesson .steps').waitFor();
  if (await old.p.locator('.opener-card').count()) throw new Error('an opener on a level passed before');
  await old.c.close();
});

// v17 Task 8: Andon is visible: he greets on the home screens (80 px plus his name, one line in a bubble), presents the intro on a
// module screen (72 px, one line, beside the heading), lights his top segment once the intro has been
// watched, and leaves no gap anywhere when the guide is off.
await step('Andon: greets on the home screens, presents the intro on a module screen, lights up after the intro, hidden when the guide is off', async () => {
  const { c, p, shotP } = await topicContext(topicSeed(), { entry: MACHINING_INTRO_FIXTURE, setup: introSetup });
  await p.locator('.course-home').waitFor();
  const sideways = () => p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  const greeting = async (where, main, { top = true } = {}) => {
    const g = p.locator(`${main} .guide-greeting`);
    if (await g.count() !== 1) throw new Error(`${where}: ${await g.count()} greetings`);
    const r = await g.locator('.guide').evaluate((e) => { const b = e.getBoundingClientRect(); return { h: b.height, w: b.width }; });
    if (Math.abs(r.h - 80) > 1) throw new Error(`${where}: Andon ${r.h}px, expected 80`);
    if (!/^Andon\b/.test(await g.locator('.guide-name').evaluate((e) => e.firstChild && e.firstChild.textContent))) throw new Error(`${where}: no name under the tower`);
    if (await g.locator('.guide-say').count() !== 1) throw new Error(`${where}: not exactly one line`);
    if (!(await g.locator('.guide-say').innerText()).trim()) throw new Error(`${where}: empty line`);
    if (await g.locator('button, a, [role="button"]').count()) throw new Error(`${where}: Andon is interactive`);
    // one status light always burns: the bottom one (on track) or the middle one (reviews due)
    if (await g.locator('.g-seg.g-low.on, .g-seg.g-mid.warn').count() !== 1) throw new Error(`${where}: not exactly one status light`);
    // he is the first thing under the header: above the first card
    const above = await p.evaluate(({ main }) => {
      const m = document.querySelector(main);
      const gr = m.querySelector('.guide-greeting').getBoundingClientRect().bottom;
      const others = [...m.children].filter((e) => !e.classList.contains('sr') && !e.classList.contains('guide-greeting') && e.getBoundingClientRect().height > 0);
      return others.every((e) => e.getBoundingClientRect().top >= gr - 1);
    }, { main });
    if (top && !above) throw new Error(`${where}: Andon is not above the first block`);
    if (await sideways()) throw new Error(`${where}: sideways scroll`);
  };
  // Engineering home (the map under Andon, then the next step).
  // Light, then dark, then back to light.
  const both = async (n) => {
    await shotP(n);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await shotP(`${n}-dark`);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  };
  await greeting('Engineering home', '.course-eng');
  // A fresh device: he introduces himself once; the next home has its day line.
  if ((await p.locator('.course-eng .guide-greeting .guide-say').innerText()).trim() !== 'Ik ben Andon. Ik wijs je de weg.') throw new Error('no introduction on a fresh device');
  await onePrimary(p, 'Engineering home with Andon');
  await both('andon-eng');
  // Speaking home: above the first band; the one filled button stays.
  await p.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await p.locator('.speak-home').waitFor();
  // Unslop phase 4: on the speaking home Andon speaks only with the goal line, small, with no bubble and no introduction.
  if (await p.locator('.speak-home .guide-greeting').count()) throw new Error('speaking home: Andon with nothing to say');
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: { ...a.state.xpDays, [a.today()]: 5 } }); a.go('home'); });
  await p.locator('.speak-home .guide-greeting .goal-line').waitFor();
  if (await p.locator('.speak-home .guide-say, .speak-home [data-line="intro"]').count()) throw new Error('speaking home: a bubble or an introduction');
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: {} }); a.go('home'); });
  await onePrimary(p, 'speaking home with Andon');
  await both('andon-home');
  // Projects home: above the map card, and "Your next step" is the first block under him (12 Dec).
  await p.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await p.locator('.course-pm .map-card').waitFor();
  await greeting('Projects home', '.course-pm');
  if (!/course-today/.test(await p.locator('.course-pm > :nth-child(3)').getAttribute('class'))) throw new Error('the next step is not the first block under Andon');
  await both('andon-pm');
  // One Andon and one guide line per screen: with the daily goal half done the
  // XP left is his line in the greeting, not a second line under the Today card.
  const guidesOn = (main) => p.evaluate((m) => {
    const el = document.querySelector(m);
    return { andons: el.querySelectorAll('.guide').length, lines: el.querySelectorAll('.guide-say, .guide-line').length };
  }, main);
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: { ...a.state.xpDays, [a.today()]: 5 } }); a.go('home'); });
  await p.locator('.course-pm .guide-greeting .goal-line').waitFor();
  const half = await guidesOn('.course-pm');
  if (half.andons !== 1 || half.lines !== 1) throw new Error(`Projects home with the goal half done: ${JSON.stringify(half)}`);
  if ((await p.locator('.course-pm .guide-greeting .goal-line').innerText()).trim() !== 'Nog 25 XP tot je dagdoel.') throw new Error('the goal line (XP left)');
  if (/XP/.test(await p.locator('.course-pm .guide-greeting .guide-say').innerText())) throw new Error('the greeting still carries the XP left');
  // Andon names the step instead of pointing below; the map marks one place.
  if (/hieronder/.test(await p.locator('.course-pm .guide-greeting .guide-say').innerText())) throw new Error('Andon points below');
  if (!/^Vandaag: één stap\. Begin met /.test(await p.locator('.course-pm .guide-greeting .guide-say').innerText())) throw new Error('Andon does not name the step');
  if (await p.locator('.course-pm .map-place.is-next').count() !== 1) throw new Error('the map does not mark the next step');
  // Start screen: Andon under the head, right above the one begin button (so
  // not above the first block: the head stays on top).
  await p.evaluate(() => window.__app.setSubject('start'));
  await p.locator('.home.start .begin-btn').waitFor();
  await greeting('start screen', '.home.start', { top: false });
  const startOrder = await p.evaluate(() => [...document.querySelector('.home.start').children].map((e) => e.className));
  const gi0 = startOrder.findIndex((c) => /guide-greeting/.test(c));
  if (!(gi0 > startOrder.findIndex((c) => /start-head-wrap/.test(c)) && gi0 === startOrder.findIndex((c) => /begin-btn/.test(c)) - 1)) throw new Error(`start screen order: ${startOrder}`);
  await onePrimary(p, 'start screen with Andon');
  const sc = await guidesOn('.home.start');
  if (sc.andons !== 1 || sc.lines !== 1) throw new Error(`start screen: ${JSON.stringify(sc)}`);
  await both('andon-start');
  await p.evaluate(() => window.__app.setSubject('pm'));
  await p.locator('.course-pm .map-card').waitFor();

  // Module screen with an intro: Andon beside the heading, idle, one line.
  await p.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await p.locator('.course-eng').waitFor();
  await clickModuleRow(p, 'Verspanen');
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  const gi = ms.locator('.guide-intro');
  if (await gi.count() !== 1) throw new Error('no Andon at the intro');
  const gh = await gi.locator('.guide').evaluate((e) => e.getBoundingClientRect().height);
  if (Math.abs(gh - 72) > 1) throw new Error(`Andon at the intro is ${gh}px, expected 72`);
  if ((await gi.locator('.guide-say').innerText()).trim() !== 'Eerst het grote plaatje, dan de details.') throw new Error('intro line');
  if (await gi.locator('.g-top.on').count()) throw new Error('top light on before the intro was seen');
  if (await gi.locator('.module-intro-title').count() !== 1) throw new Error('the heading is not beside Andon');
  const sideBySide = await gi.evaluate((e) => {
    const a = e.querySelector('.guide').getBoundingClientRect();
    const t = e.querySelector('.module-intro-title').getBoundingClientRect();
    return a.right <= t.left + 1 && t.top < a.bottom && t.bottom > a.top;
  });
  if (!sideBySide) throw new Error('Andon is not beside the heading');
  if (await gi.locator('button, a').count()) throw new Error('Andon at the intro is interactive');
  await ms.locator('video.film-video').waitFor({ timeout: 8000 });
  await both('andon-module'); // the theme change redraws the screen: mark the video after it
  await ms.locator('video.film-video').waitFor({ timeout: 8000 });
  await p.evaluate(() => { document.querySelector('.module-screen video.film-video').dataset.keep = '1'; });
  const before = await ms.evaluate((el) => ({ topics: el.querySelector('.topics').getBoundingClientRect().top, intro: el.querySelector('.module-intro').getBoundingClientRect().height }));
  await onePrimary(p, 'module screen with Andon');
  if (await sideways()) throw new Error('module screen scrolls sideways with Andon');
  // The video ends: his top light comes on in place, the line goes, nothing moves, the video is not re-rendered.
  await ms.locator('video.film-video').evaluate((v) => v.dispatchEvent(new Event('ended')));
  await ms.locator('.guide-intro .g-top.on').waitFor({ timeout: 4000 });
  if (await gi.locator('.guide-say').count()) throw new Error('the line stays after the intro was seen');
  if (!(await ms.locator('video.film-video').getAttribute('data-keep'))) throw new Error('the video was re-rendered');
  const after = await ms.evaluate((el) => ({ topics: el.querySelector('.topics').getBoundingClientRect().top, intro: el.querySelector('.module-intro').getBoundingClientRect().height }));
  if (Math.abs(after.topics - before.topics) > 1 || Math.abs(after.intro - before.intro) > 1) throw new Error(`layout jump when the light came on: ${JSON.stringify({ before, after })}`);
  await both('andon-module-seen');
  // A reload: seen from the start, lit, no line.
  await p.reload();
  await p.locator('.module-screen .guide-intro .g-top.on').waitFor({ timeout: 8000 }).catch(async () => {
    // a reload may land on the course home; open the module again
    await clickModuleRow(p, 'Verspanen');
    await p.locator('.module-screen .guide-intro .g-top.on').waitFor({ timeout: 8000 });
  });
  if (await p.locator('.module-screen .guide-intro .guide-say').count()) throw new Error('a seen intro shows a line');

  // A module without an intro: no Andon.
  await p.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.perform' }));
  await p.locator('.module-screen .module-intro-text').waitFor();
  if (await p.locator('.module-screen .guide, .module-screen .guide-intro').count()) throw new Error('Andon on a module without an intro');

  // The guide off: nothing where he stood, and no gap.
  await p.evaluate(() => window.__app.updateSettings({ guide: false }));
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await ms.waitFor();
  if (await ms.locator('.guide, .guide-intro, .guide-say').count()) throw new Error('Andon at the intro with the guide off');
  const gap = await ms.evaluate((el) => {
    const head = el.querySelector('.module-head').getBoundingClientRect().bottom;
    const intro = el.querySelector('.module-intro');
    const title = intro.querySelector('.module-intro-title').getBoundingClientRect().top;
    return { fromHead: intro.getBoundingClientRect().top - head, titleOffset: title - intro.getBoundingClientRect().top };
  });
  if (gap.fromHead > 20 || gap.titleOffset > 2) throw new Error(`a gap where Andon stood on the module screen: ${JSON.stringify(gap)}`);
  if (await ms.locator('.module-intro > .module-intro-title').count() !== 1) throw new Error('the heading is not directly in the intro block with the guide off');
  await onePrimary(p, 'module screen, guide off');
  await p.evaluate(() => window.__app.go('home'));
  await p.locator('.course-eng').waitFor();
  const off = await p.evaluate(() => {
    const m = document.querySelector('.course-eng');
    const first = [...m.children].find((e) => !e.classList.contains('sr'));
    return { n: m.querySelectorAll('.guide, .guide-greeting').length, firstClass: first.className, gap: first.getBoundingClientRect().top - m.getBoundingClientRect().top };
  });
  if (off.n) throw new Error('Andon on the Engineering home with the guide off');
  if (!/course-today/.test(off.firstClass)) throw new Error(`the next step is not first with the guide off: ${off.firstClass}`);
  if (off.gap > 40) throw new Error(`a gap of ${off.gap}px above the first card with the guide off`);
  await p.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await p.locator('.speak-home').waitFor();
  if (await p.locator('.speak-home .guide, .speak-home .guide-greeting').count()) throw new Error('Andon on the speaking home with the guide off');
  await p.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await p.locator('.course-pm .map-card').waitFor();
  if (await p.locator('.course-pm .guide, .course-pm .guide-greeting').count()) throw new Error('Andon on the Projects home with the guide off');
  if (!/course-today/.test(await p.locator('.course-pm > :nth-child(2)').getAttribute('class'))) throw new Error('the next step is not first with the guide off');
  await both('andon-home-off');
  await c.close();
});


await step('reminder meta is written for the service worker', async () => {
  const meta = await page.evaluate(async () => {
    const r = await (await caches.open('spraakwater-meta')).match('./__meta');
    return r ? r.json() : null;
  });
  if (!meta || !meta.lastDay || !meta.nudge || !meta.nudge.title) throw new Error(JSON.stringify(meta));
});

// Every lesson figure loads clean in the app's sandboxed frame: no console
// errors (an invalid SVG d attribute, a script error) at any level or theme.
await step('figures: every figure loads without console errors', async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pf = await cf.newPage();
  const bad = [];
  pf.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) bad.push(m.text()); });
  pf.on('pageerror', (e) => bad.push(e.message));
  await pf.goto(BASE);
  const ids = fs.readdirSync('src/content/courses/figures').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
  for (const id of ids) {
    for (const [lv, theme, lang] of [[1, 'light', 'nl'], [2, 'dark', 'en'], [3, 'light', 'nl'], [4, 'dark', 'nl']]) {
      const before = bad.length;
      await pf.evaluate((src) => { document.body.innerHTML = `<iframe sandbox="allow-scripts" width="390" height="600" src="${src}"></iframe>`; }, `src/content/courses/figures/${id}.html?theme=${theme}&lang=${lang}&level=${lv}`);
      await pf.waitForTimeout(700);
      if (bad.length > before) bad.splice(before, bad.length - before, `${id} L${lv} ${theme} ${lang}: ${bad.slice(before).join(' | ').slice(0, 200)}`);
    }
  }
  await cf.close();
  if (bad.length) throw new Error(bad.join('\n'));
});

// Every figure on a phone: loaded the way the app loads it (srcdoc, parameters in
// the frame name, the height the figure asks for), at the lesson's width on a
// 360 × 640 and a 390 × 844 screen, at every level. No sideways scroll, the
// drawing at least 60 % of the frame, no text under 11 px, no tap target under
// 44 px; and the corner button opens and closes full screen.
const PHONE_PROBE = () => {
  const W = innerWidth, H = innerHeight;
  const vis = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const inView = (r) => r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W;
  const out = [];
  const de = document.scrollingElement;
  if (de.scrollWidth > de.clientWidth + 1) out.push(`sideways scroll ${de.scrollWidth}/${de.clientWidth}`);
  if (!document.documentElement.classList.contains('vp-phone')) out.push('no phone layout');
  const svg = [...document.querySelectorAll('svg.iso-svg')].sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height - ra.width * ra.height; })[0];
  if (svg) {
    const box = svg.getBoundingClientRect();
    const b = svg.getBBox(), m = svg.getScreenCTM();
    const ys = [b.y, b.y + b.height].map((y) => m.d * y + m.f);
    const h = Math.min(Math.max(...ys), box.bottom, H) - Math.max(Math.min(...ys), box.top, 0);
    if (h < 0.6 * H) out.push(`drawing ${Math.round((h / H) * 100)} % of ${H} px`);
  } else out.push('no drawing');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!n.nodeValue.trim() || !el || !vis(el)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (!inView(r)) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement) { const t = el.getScreenCTM(); if (t) px *= Math.hypot(t.a, t.b); }
    if (px < 10.95) { out.push(`text ${px.toFixed(1)} px "${n.nodeValue.trim().slice(0, 16)}"`); break; }
  }
  for (const el of document.querySelectorAll('button,input:not([type=hidden]),select,a[href],[role=button]')) {
    const r = el.getBoundingClientRect();
    if (vis(el) && inView(r) && Math.min(r.width, r.height) < 43.5) { out.push(`tap target ${Math.round(r.width)}×${Math.round(r.height)} ${el.className || el.tagName}`); break; }
  }
  return out;
};
await step('figures: phone layout at 360×640 and 390×844, levels 1–4 (scroll, drawing share, text, tap targets)', async () => {
  const ids = fs.readdirSync('src/content/courses/figures').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
  const bad = [];
  for (const [vw, vh] of [[360, 640], [390, 844]]) {
    const cf = await browser.newContext({ viewport: { width: vw, height: vh }, isMobile: true, hasTouch: true });
    const jobs = ids.flatMap((id) => [1, 2, 3, 4].map((lv) => [id, lv]));
    // four pages side by side, so the sweep stays quick
    await Promise.all([0, 1, 2, 3].map(async (w) => {
      const pf = await cf.newPage();
      pf.on('pageerror', (e) => bad.push(`${vw}: ${e.message}`));
      await pf.goto(BASE);
      for (let j = w; j < jobs.length; j += 4) {
        const [id, lv] = jobs[j];
        await pf.evaluate(async ({ src, width }) => {
          document.body.innerHTML = '';
          document.body.style.margin = '0';
          const m = await import('/src/ui/figure.js');
          const wrap = document.createElement('figure');
          wrap.className = 'figure-wrap';
          wrap.style.cssText = `margin:0;width:${width}px`;
          const f = document.createElement('iframe');
          f.className = 'figure-frame';
          f.setAttribute('sandbox', 'allow-scripts');
          f.style.cssText = `display:block;border:0;width:${width}px;height:${Math.round(width * 1.05)}px`;
          if (window.__stopFig) window.__stopFig();
          if (!(await m.loadFigure(f, src))) throw new Error('not loaded');
          wrap.append(f);
          document.body.append(wrap);
          window.__stopFig = m.figureBridge(f, wrap, {});
        }, { src: `src/content/courses/figures/${id}.html?theme=${lv % 2 ? 'light' : 'dark'}&lang=${lv === 2 ? 'en' : 'nl'}&level=${lv}`, width: vw - 34 });
        const fr = pf.frames().find((f) => f !== pf.mainFrame());
        await fr.waitForSelector('html[data-vp-ready]', { timeout: 5000 });
        await pf.waitForTimeout(1300);
        const issues = await fr.evaluate(PHONE_PROBE);
        if (issues.length) bad.push(`${id} L${lv} ${vw}×${vh}: ${issues.join('; ')}`);
      }
      await pf.close();
    }));
    await cf.close();
  }
  if (bad.length) throw new Error(`${bad.length} problems:\n${bad.slice(0, 40).join('\n')}`);
});

await step('figures: the corner button asks the app for full screen, and back', async () => {
  const cf = await browser.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
  const pf = await cf.newPage();
  await pf.goto(BASE);
  await pf.evaluate(async () => {
    document.body.innerHTML = '<main class="screen"><section class="card teach-card"></section></main>';
    const m = await import('/src/ui/figure.js');
    const wrap = document.createElement('figure');
    wrap.className = 'figure-wrap';
    const f = document.createElement('iframe');
    f.className = 'figure-frame';
    f.setAttribute('sandbox', 'allow-scripts');
    await m.loadFigure(f, 'src/content/courses/figures/eng.lines.mixed.html?theme=light&lang=nl&level=3');
    wrap.append(f);
    document.querySelector('.teach-card').append(wrap);
    m.figureBridge(f, wrap, { label: 'Sluiten' });
  });
  const fr = pf.frameLocator('.figure-frame');
  await fr.locator('html[data-vp-ready]').waitFor({ state: 'attached', timeout: 5000 });
  const h0 = await pf.locator('.figure-frame').evaluate((f) => f.getBoundingClientRect().height);
  if (Math.abs(h0 - 326 * 1.05) < 2) throw new Error(`the frame kept its default height ${h0}`);
  await fr.locator('.vp-full').click();
  await pf.locator('.figure-wrap.figure-full').waitFor({ timeout: 3000 });
  const r = await pf.locator('.figure-frame').evaluate((f) => { const b = f.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; });
  if (r[2] < 359 || r[3] < 600) throw new Error(`full screen frame ${r.join(',')}`);
  await fr.locator('html[data-vp-full]').waitFor({ state: 'attached', timeout: 3000 });
  // "meer" opens the rest of the readout and the title
  await fr.locator('.vp-more').click();
  await fr.locator('.vp-sheet .vp-head').waitFor({ timeout: 3000 });
  await fr.locator('.vp-more').click();
  await pf.locator('.figure-close').click();
  await pf.locator('.figure-wrap.figure-full').waitFor({ state: 'detached', timeout: 3000 });
  await fr.locator('html:not([data-vp-full])').waitFor({ state: 'attached', timeout: 3000 });
  await cf.close();
});

// Every film page loads clean in a sandboxed frame, in both themes and languages
// and with reduced motion; English captions carry no Dutch term.
await step('films: every film loads without console errors (light/dark, nl/en, reduced motion)', async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pf = await cf.newPage();
  const bad = [];
  pf.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) bad.push(m.text()); });
  pf.on('pageerror', (e) => bad.push(e.message));
  await pf.goto(BASE);
  const ids = fs.readdirSync('src/content/courses/films').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
  for (const id of ids) {
    for (const [theme, lang, extra] of [['light', 'nl', '&level=2&muted=1'], ['dark', 'en', '&level=3'], ['dark', 'nl', '&motion=reduce'], ['light', 'en', '&motion=reduce&scene=5']]) {
      const before = bad.length;
      const where = `${id} ${theme} ${lang}${extra}`;
      await pf.evaluate((src) => { document.body.innerHTML = `<iframe sandbox="allow-scripts" width="390" height="700" src="${src}"></iframe>`; }, `src/content/courses/films/${id}.html?theme=${theme}&lang=${lang}${extra}`);
      const fr = pf.frameLocator('iframe');
      await fr.locator('.fp-poster-go').click({ timeout: 5000 });
      await pf.waitForTimeout(400);
      const data = JSON.parse(await fr.locator('#film-data').textContent());
      const caption = async () => (await fr.locator('.fp-cap').innerText()).trim();
      if (!(await caption())) bad.push(`${where}: caption empty after play`);
      // the last scene, then the end and replay
      await fr.locator('[data-act="scenes"]').click();
      await fr.locator('.fp-item').last().click();
      await pf.waitForTimeout(300);
      const n = await fr.locator('html').getAttribute('data-scene');
      if (n !== String(data.scenes.length)) bad.push(`${where}: last scene shows ${n}`);
      if (!(await caption())) bad.push(`${where}: caption empty in the last scene`);
      if (lang === 'en') {
        const dutch = data.scenes.flatMap((s) => s.terms).filter((t) => t.nl.toLowerCase() !== t.en.toLowerCase()).map((t) => t.nl.toLowerCase());
        for (let i = 0; i < data.scenes.length; i++) {
          await fr.locator('[data-act="scenes"]').click();
          await fr.locator('.fp-item').nth(i).click();
          await pf.waitForTimeout(120);
          const text = (await caption()).toLowerCase();
          const hit = dutch.find((w) => new RegExp(`(^|[^\\p{L}-])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}-])`, 'u').test(text));
          if (hit) bad.push(`${where}: Dutch "${hit}" in the English caption of scene ${i + 1}`);
        }
      }
      if (extra.includes('muted')) {
        // muted, the clock runs freely: to the end, the end card, replay
        await fr.locator('.fp-range').evaluate((r) => { r.value = r.max; r.dispatchEvent(new Event('input')); });
        const ds = await fr.locator('.fp').evaluate((m) => ({ ...m.dataset }));
        if (ds.ended !== '1' && ds.playing !== '1') await fr.locator('[data-act="play"]').click();
        await fr.locator('.fp[data-ended="1"]').waitFor({ state: 'attached', timeout: 3000 });
        await fr.locator('.fp-again').click();
        await pf.waitForTimeout(300);
        if ((await fr.locator('html').getAttribute('data-scene')) !== '1') bad.push(`${where}: replay did not start at scene 1`);
      } else if (extra.includes('reduce') && !(await fr.locator('[data-act="next"]').isVisible())) bad.push(`${where}: reduced motion has no Next button`);
      if (bad.length > before) bad.splice(before, bad.length - before, `${where}: ${bad.slice(before).join(' | ').slice(0, 300)}`);
    }
  }
  await cf.close();
  if (bad.length) throw new Error(bad.join('\n'));
});

await step('listen back: ask once, rounds kept, Terugluisteren plays at 1.25x, checklist, rating, one point for the next round', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    window.name = JSON.stringify({ lbLang: st.settings.lang }); // put back at the end
    st.settings = { ...st.settings, record: false, mode: 'speak', lang: 'nl' };
    st.ui = { ...st.ui, recordAsked: false, nextModifier: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    await new Promise((res) => { const r = indexedDB.deleteDatabase('vantage-recordings'); r.onsuccess = r.onerror = r.onblocked = () => res(); });
    // Fake mic and MediaRecorder: each recording is one second of real (silent) WAV, so it plays.
    const wav = () => {
      const rate = 8000; const n = rate; const buf = new ArrayBuffer(44 + n * 2); const v = new DataView(buf);
      const str = (o, x) => { for (let i = 0; i < x.length; i++) v.setUint8(o + i, x.charCodeAt(i)); };
      str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
      v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
      v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
      return new Blob([buf], { type: 'audio/wav' });
    };
    window.__mr = { starts: 0, stops: 0 };
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
    window.MediaRecorder = class {
      constructor() { this.state = 'inactive'; this.mimeType = 'audio/wav'; }
      start() { this.state = 'recording'; window.__mr.starts += 1; }
      stop() {
        this.state = 'inactive'; window.__mr.stops += 1;
        setTimeout(() => { if (this.ondataavailable) this.ondataavailable({ data: wav() }); if (this.onstop) this.onstop(); }, 20);
      }
    };
  });
  const round = async (rate) => {
    await page.evaluate(async () => {
      const { makePrompt } = await import('./src/core/lesson.js');
      const { default: nl } = await import('./src/content/prompts.nl.js');
      window.__lbPrompt = window.__lbPrompt || makePrompt('minute', nl, Math.random, {});
      window.__app.session = null;
      window.__app.go('round', { prompt: window.__lbPrompt, modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
    });
    await page.getByRole('button', { name: 'Start' }).click();
    await page.waitForTimeout(1300);
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor({ timeout: 8000 });
    if (rate) await page.locator('.rate-btn').nth(rate - 1).click();
  };
  // 1. Recording is off: the feedback asks once, with the Android caveat.
  await round(4);
  await page.locator('.record-ask', { hasText: 'Android' }).waitFor({ timeout: 3000 });
  await page.locator('.record-ask').scrollIntoViewIfNeeded();
  await shot('80-listen-ask');
  await page.getByRole('button', { name: 'Ja, opnemen' }).click();
  await page.locator('.record-ask', { hasText: 'Opnemen staat aan' }).waitFor();
  await page.getByRole('button', { name: 'Volgende' }).click();
  // 2. Two recorded rounds on the same prompt; no second question.
  for (const r of [4, 4]) {
    await round(r);
    if (await page.locator('.record-ask').count()) throw new Error('asked twice');
    await page.locator('audio').waitFor({ state: 'attached', timeout: 3000 });
    await page.getByRole('button', { name: 'Volgende' }).click();
    await page.locator('.btn-hero').waitFor();
  }
  const mr = await page.evaluate(() => window.__mr);
  if (mr.starts !== 2 || mr.stops !== 2) throw new Error(`recorder ${JSON.stringify(mr)}`);
  // 3. Terugluisteren from the Spreken home: grouped by exercise, newest first.
  await page.locator('.lb-entry', { hasText: '2 opnames' }).waitFor({ timeout: 3000 });
  await page.locator('.lb-entry').click();
  await page.locator('.lb-group .lb-item').nth(1).waitFor({ timeout: 3000 });
  if ((await page.locator('.lb-group').count()) !== 1) throw new Error('expected one exercise group');
  if ((await page.locator('main .btn-primary').count()) !== 1) throw new Error('one primary on the list');
  await page.locator('.lb-item .lb-play').first().click();
  await page.locator('.lb-item .lb-speed button', { hasText: '1,25×' }).click();
  await page.waitForFunction(() => { const a = document.querySelector('.lb-item audio'); return a && a.currentTime > 0 && a.playbackRate === 1.25; }, null, { timeout: 4000 });
  await shot('81-listen-list');
  // 4. The exercise: listen, the checklist, rate after listening, one point.
  await page.locator('.lb-start').click();
  await page.locator('.lb-checks').waitFor();
  if (!(await page.locator('.lb-after').isHidden())) throw new Error('rating after listening shown before listening');
  if ((await page.locator('.lb-check').count()) !== 5) throw new Error('checklist needs five points');
  await page.locator('.lb-listen .lb-speed button', { hasText: '1,25×' }).click();
  await page.locator('.lb-listen audio').evaluate((a) => a.play());
  await page.locator('.lb-after').waitFor({ state: 'visible', timeout: 4000 });
  await page.locator('.lb-check', { hasText: 'Opening in één zin' }).locator('input').check();
  await page.locator('.lb-check', { hasText: 'Rustig tempo' }).locator('input').check();
  await page.locator('.lb-after .rate-btn').nth(2).click();
  await page.locator('.lb-gap', { hasText: 'te hoog' }).waitFor();
  await page.locator('.lb-fix button.on', { hasText: 'Weinig stopwoorden' }).waitFor();
  await page.locator('.lb-compare .lb-col').nth(1).waitFor();
  if (!(await page.locator('.lb-compare mark').count())) throw new Error('fillers not marked in the transcripts');
  if ((await page.locator('main .btn-primary').count()) !== 1) throw new Error('one primary in the exercise');
  await page.locator('.toast').waitFor({ state: 'detached', timeout: 6000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot('82-listen-exercise');
  await page.locator('.lb-compare').scrollIntoViewIfNeeded();
  await shot('83-listen-compare');
  await page.evaluate(() => { window.__app.updateSettings({ theme: 'dark' }); window.scrollTo(0, 0); });
  await shot('84-listen-exercise-dark');
  await page.locator('.lb-save').click();
  await page.locator('.lb-item', { hasText: 'teruggeluisterd' }).waitFor({ timeout: 3000 });
  await page.locator('.toast').waitFor({ state: 'detached', timeout: 6000 }).catch(() => {});
  await shot('85-listen-list-dark');
  await page.evaluate(() => { window.__app.updateSettings({ theme: 'auto' }); });
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const listened = st.history.find((e) => e.listen);
  if (!listened || listened.listen.before !== 4 || listened.listen.after !== 3) throw new Error(`listen not in history: ${JSON.stringify(listened && listened.listen)}`);
  if (!st.ui.nextModifier || st.ui.nextModifier.id !== 'noFillers') throw new Error(`next modifier ${JSON.stringify(st.ui.nextModifier)}`);
  // 5. The point becomes the next round's modifier, once; the gap shows on Progress.
  await page.evaluate(() => window.__app.startDrill('minute'));
  await page.locator('.modifier-chip', { hasText: 'Geen stopwoorden' }).waitFor({ timeout: 3000 });
  await page.locator('.modifier-chip .mod-from').waitFor();
  await page.evaluate(() => window.__app.go('progress'));
  await page.locator('.listen-calib', { hasText: 'Na het terugluisteren' }).waitFor({ timeout: 3000 });
  // 6. Delete all from Settings.
  await page.evaluate(() => window.__app.go('settings'));
  page.once('dialog', (d) => d.accept());
  await page.locator('.rec-clear', { hasText: '(2)' }).click();
  await page.locator('.rec-clear').waitFor({ state: 'detached', timeout: 3000 });
  const left = await page.evaluate(async () => (await (await import('./src/core/recordings.js')).recordings().list()).length);
  if (left !== 0) throw new Error(`${left} recordings left`);
  await page.evaluate(() => {
    window.__app.setState({ ...window.__app.state, ui: { ...window.__app.state.ui, nextModifier: null } });
    let lang = 'nl';
    try { lang = JSON.parse(window.name).lbLang || 'nl'; } catch { /* default */ }
    window.name = '';
    window.__app.updateSettings({ record: false, lang });
  });
});

// ---- v16 flair: goal ring, path map, medals, the old check route, Andon ----
async function flairContext(seed = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c.route(FILM_URL, fulfillStub);
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    const { dayKey } = await import('./src/core/progress.js');
    const today = dayKey(new Date());
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, xp: 140, xpDays: { [today]: 18 }, streak: { count: 4, lastDay: today }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n, opts = {}) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled', ...opts });
  };
  const dark = async (on) => {
    await p.evaluate((on) => window.__app.updateSettings({ theme: on ? 'dark' : 'light' }), on);
    await p.waitForFunction((on) => document.documentElement.dataset.theme === (on ? 'dark' : 'light'), on);
  };
  return { c, p, shotP, dark };
}

await step('flair: start ring and title, path map with the bronze seal, an old check route lands on the module screen, Andon in a review, the goal setting', async () => {
  const flowIds = await page.evaluate(async () => (await import('/src/content/courses/index.js')).MODULES.find((m) => m.id === 'eng.flow').lessons);
  const lessons = Object.fromEntries(flowIds.map((id, i) => [id, { read: 1000 + i, passed: 1000 + i }]));
  const { c, p, shotP, dark } = await flairContext({ ui: { subject: 'start' }, courses: { eng: { lessons, sessions: [] } } });
  // Start screen: the ring beside the title (18/30 of the default goal), the flame beside it, level in the meta line.
  await p.locator('.start-head-row .goal-ring').waitFor();
  if (await p.locator('.start-head-row .goal-ring').getAttribute('aria-label') !== 'Dagdoel: 18 van 30 XP') throw new Error('start ring label');
  if ((await p.locator('.start-head-row .goal-num').innerText()).trim() !== '18/30') throw new Error('start ring number');
  if ((await p.locator('.start-flame b').innerText()).trim() !== '4') throw new Error('flame next to the ring');
  if (!(await p.locator('.start-meta', { hasText: 'Level 2' }).count())) throw new Error('level left the meta line');
  // The quiet backfill line, once: his earlier work earned bronze and a title.
  await p.locator('.flair-note', { hasText: 'medaille' }).waitFor();
  if (!(await p.locator('.start-eng .title-tag', { hasText: 'Leerling' }).count())) throw new Error('no title on the Engineering card');
  await onePrimary(p, 'start screen with the ring');
  await shotP('flair-01-start-390');
  await dark(true);
  await shotP('flair-01-start-390-dark');
  await dark(false);
  // Course home: the path map, the bronze seal on the module and at its end, the check flag.
  await p.locator('.start-eng').click();
  await p.locator('.course-home').waitFor();
  await p.locator('details.all-modules > summary').click(); // the list row stays closed under the map
  const row = p.locator('.module-row', { hasText: 'Capaciteit en flow' });
  await row.locator('.medal-bronze', { hasText: 'Brons' }).waitFor();
  await shotP('flair-02-course-home-390');
  await row.click();
  const mod = p.locator('.module-screen');
  await mod.locator('.path-end .medal-bronze').waitFor();
  if (!(await mod.locator('.topic-row').first().locator('.path-flag').count())) throw new Error('a finished topic has no flag');
  if (await mod.locator('.path-stub').count()) throw new Error('a finished module shows a stub');
  // v18 T2 replaced the check button on the module screen by the level tests (the Expert test is the final
  // test): the button is gone, the check screen stays reachable for old links and records.
  if (await mod.locator('.check-btn').count()) throw new Error('the module screen still has the check button (replaced by the level tests)');
  if (!(await mod.locator('.tests .test-chip').count())) throw new Error('the module screen shows no practice tests');
  await mod.scrollIntoViewIfNeeded();
  await mod.screenshot({ path: `${out}/flair-02-path-medal-390.png`, animations: 'disabled' });
  await dark(true);
  await mod.locator('.path-end .medal-bronze').waitFor();
  await mod.screenshot({ path: `${out}/flair-02-path-medal-390-dark.png`, animations: 'disabled' });
  await dark(false);
  // The module check is gone (11 Dec): an old 'check' route (old link, saved route) lands on the module screen.
  await p.evaluate(async () => window.__app.go('check', { subject: 'eng', moduleId: 'eng.flow', from: (await import('/src/core/moduleexit.js')).FROM_MODULE }));
  const mod2 = p.locator('.module-screen');
  await mod2.locator('.path-end').waitFor();
  if (await p.locator('.check-intro, .check-done, .check-start').count()) throw new Error('an old check route opened a check screen');
  if (await mod2.locator('.check-btn, .check-tomorrow').count()) throw new Error('the module screen offers the check again (replaced by the level tests)');
  // Without a module the old route lands on Today, not on a blank screen.
  await p.evaluate(() => window.__app.go('check', {}));
  await p.locator('main').first().waitFor();
  if (await p.evaluate(() => document.getElementById('app').dataset.screen) !== 'home') throw new Error('an old check route without a module did not land on home');
  // Andon in a review: a miss lights the middle ochre, with one line.
  await p.evaluate(() => window.__app.go('due', { subject: 'eng', questionIds: ['eng.flow.takt#r0', 'eng.flow.takt#r1'] }));
  const dueQs = await p.evaluate(async () => {
    const mod = await window.__app.openModule('eng', 'eng.flow');
    const l = mod.lessons.find((x) => x.id === 'eng.flow.takt');
    return [l.recall[0], l.recall[1]];
  });
  for (const [i, q] of dueQs.entries()) {
    await p.locator('.quiz-card .quiz-progress', { hasText: `${i + 1}/2` }).waitFor();
    if ('number' in q) { await p.locator('.quiz-card .quiz-num').fill(String(i === 0 ? q.number + 1000 : q.number).replace('.', ',')); await p.locator('.quiz-card .btn-primary').click(); }
    else await optExact(p, '.quiz-card', i === 0 ? q.options.find((o) => o !== q.answer) : q.answer).click();
  }
  await p.locator('.quiz-review .guide .g-mid.warn').waitFor();
  if (await p.locator('.quiz-review .guide-say').count() !== 1) throw new Error('Andon says one line on a miss');
  await shotP('flair-05-andon-review-390');
  await dark(true);
  await shotP('flair-05-andon-review-390-dark');
  await dark(false);
  // Settings: the goal to 20; the start ring reads x/20.
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.goal-picker button', { hasText: 'Licht (20 XP)' }).click();
  await p.locator('.goal-picker button.on', { hasText: 'Licht (20 XP)' }).waitFor();
  await p.evaluate(() => { window.__app.setSubject('start'); window.__app.go('home'); });
  await p.locator('.start-head-row .goal-num', { hasText: '/20' }).waitFor();
  await c.close();
});

// Gives some answer (right or wrong) to the visible question, whatever its kind: choice, number, select all, fill in
// the word, order, match. The tests draw from the bank, which holds every kind.
async function answerAnyKind(p) {
  const card = p.locator('.quiz-card');
  if (await card.locator('.quiz-num').count()) { await card.locator('.quiz-num').fill('1'); await card.locator('.quiz-actions .btn-primary').click(); return; }
  if (await card.locator('.kind-all').count()) { await card.locator('.opt-tick').first().click(); await card.locator('.quiz-check').click(); return; }
  if (await card.locator('.kind-gap').count()) {
    if (await card.locator('.gap-chip').count()) await card.locator('.gap-chip').first().click();
    else await card.locator('.gap-input').fill('x');
    await card.locator('.quiz-check').click();
    return;
  }
  if (await card.locator('.kind-order').count()) {
    while (await card.locator('.order-item').count()) await card.locator('.order-item').first().click();
    await card.locator('.quiz-check').click();
    return;
  }
  if (await card.locator('.kind-match').count()) {
    while (await card.locator('.match-col').first().locator('.match-item:not(.paired)').count()) {
      await card.locator('.match-col').first().locator('.match-item:not(.paired)').first().click();
      await card.locator('.match-col').last().locator('.match-item:not(.paired)').first().click();
    }
    await card.locator('.quiz-check').click();
    return;
  }
  await card.locator('.quiz-opts .opt').first().click();
}

// v18 T2: practice tests. Every pm.plan lesson passed: the module screen shows the topic test stops and the four
// level tests; a Basis level test is one pass (no hint, no back), scores, stores its record, and the screen shows the score.
await step('practice tests: module screen rows, one pass without hints, score and record, the screen shows the result', async () => {
  const ids = await (async () => { const c = await browser.newContext(); const pg = await c.newPage(); await pg.goto(BASE); const r = await pg.evaluate(async () => (await import('./src/content/courses/index.js')).MODULES.find((m) => m.id === 'pm.plan').lessons); await c.close(); return r; })();
  const lessons = Object.fromEntries(ids.map((id) => [id, { passed: 1, read: 1 }]));
  // One XP short of the daily goal, so passing the test is the big moment (the goal reached).
  const { c, p, shotP } = await topicContext({ ui: { subject: 'pm' }, xp: 29, xpDays: { [dayKey(new Date())]: 29 }, courses: { pm: { lessons, sessions: [] }, eng: { lessons: {}, sessions: [] } } });
  await p.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.plan' }));
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  if ((await ms.locator('.path-test').count()) !== 4) throw new Error('a topic test stop under every flag');
  if ((await ms.locator('button.test-chip').count()) !== 4) throw new Error('four level tests open');
  await shotP('tests-module-nl');
  await ms.locator('button.test-chip').first().click();
  await p.locator('.test-start').waitFor();
  await shotP('tests-intro-nl');
  await p.locator('.test-start').click();
  await p.locator('.quiz-card').waitFor();
  if (await p.locator('.quiz-hint-btn, .quiz-back').count()) throw new Error('a test has no hint and no back');
  for (let i = 0; i < 40 && !(await p.locator('.quiz-review').count()); i++) await answerAnyKind(p);
  await p.locator('.quiz-review').waitFor();
  // the score is stored once the last question is answered, before Finish (closing on the review loses nothing)
  if (!(await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).courses.pm.tests['pm.plan/level/1']))) throw new Error('no record on the review card');
  await p.locator('.quiz-review .btn-primary').click();
  await p.locator('.test-done').waitFor();
  await shotP('tests-done-nl');
  // UI phase 3: the score leads and Andon follows the result (random answers usually miss: a miss lights the middle
  // segment, ochre, and celebrates nothing; a pass celebrates). The goal is one quiet line with the small ring.
  const passed = await p.locator('.test-done.passed').count();
  if ((await p.locator('.test-done').first().evaluate((e) => e.firstElementChild.className)) !== 'result-score') throw new Error('the score does not lead the result');
  if (!(await p.locator('.test-done .result-figure', { hasText: '%' }).count())) throw new Error('no score figure');
  // A miss celebrates nothing; a pass has at most one big moment (a title or a medal, never the goal).
  if ((await p.locator('.test-done .celebrate-big').count()) > (passed ? 1 : 0)) throw new Error('a big moment on a missed test, or more than one');
  if (await p.locator('.test-done .celebrate-goal').count()) throw new Error('the goal is a big moment');
  if (!(await p.locator('.test-done .result-count .sr', { hasText: '%' }).count())) throw new Error('the score has no text after the heading');
  if (!(await p.locator('.test-done > .result-goal:last-child').count())) throw new Error('the goal line is not under the topic bars');
  if (passed) {
    if (!(await p.locator('.test-done .guide .g-top.on').count())) throw new Error('guide not lit on a pass');
  } else if (!(await p.locator('.test-done .guide .g-mid.warn').count()) || (await p.locator('.test-done .guide .g-top.on').count())) throw new Error('Andon does not show the miss');
  if ((await p.locator('.test-done .result-goal .goal-ring').count()) !== 1 || (await p.locator('.test-done .goal-ring').count()) !== 1) throw new Error('the goal is not one quiet line with the small ring');
  if (await p.locator('.test-done .result-goal .goal-ring').getAttribute('aria-label') !== 'Dagdoel: 30 van 30 XP') throw new Error('ring not at the new value');
  await shotP('flair-04-celebration-390');
  await p.emulateMedia({ colorScheme: 'dark' });
  await shotP('flair-04-celebration-390-dark');
  await p.emulateMedia({ colorScheme: 'light' });
  // Reduced motion: the end state is there at once.
  await p.emulateMedia({ reducedMotion: 'reduce' });
  const opacity = await p.locator('.test-done .guide .g-seg.on, .test-done .guide .g-seg.warn').first().evaluate((e) => getComputedStyle(e).opacity);
  if (opacity !== '1') throw new Error(`reduced motion: segment opacity ${opacity}`);
  await p.screenshot({ path: `${out}/flair-04-celebration-390-reduced.png`, fullPage: true });
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const rec = saved.courses.pm.tests['pm.plan/level/1'];
  if (!rec || rec.attempts !== 1 || rec.items.length < 4 || rec.items.some((id) => /#b\d+$/.test(id) && (saved.courseReviews || {})[`nl|${id}`])) throw new Error(`test record: ${JSON.stringify(rec)}`);
  await p.locator('.test-done ~ .btn:last-child').click();
  await ms.waitFor();
  if (!(await ms.locator('.test-chip').first().innerText()).includes(`${rec.best}%`)) throw new Error('the level test chip shows the score');
  await c.close();
});
// v18 T3: the AI extra test on a topic test. With a key: the button, a generated set that passed the checks, "Klopt niet"
// leaves a question out and puts it on the local list (Settings), the set is cached on the device. Without a key: no button.
const EXTRA_ITEMS_NL = [{"topic":"breakdown","level":1,"kind":"mc","source":{"lesson":"pm.plan.wbs","quote":"groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen"},"q":"Je plant een werkpakket van 150 uur voor één analist. Wat is het probleem hiervan?","options":["Het is te groot om te volgen en verbergt verrassingen","Het is te klein om te managen en kost te veel overleg","Het heeft geen werkwoord in de naam van het pakket","Het heeft een tweede analist nodig om te beginnen"],"answer":"Het is te groot om te volgen en verbergt verrassingen","why":"Een pakket groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen."},{"topic":"breakdown","level":1,"kind":"all","source":{"lesson":"pm.plan.wbs","quote":"Elk pakket krijgt een werkwoord, een eigenaar en een definition of done"},"q":"Wat krijgt elk werkpakket? Kies alles wat past.","options":["Een werkwoord","Een eigenaar","Een definition of done","Een eigen resultaat","Een tweede pakket als reserve"],"answers":["Een werkwoord","Een eigenaar","Een definition of done"],"why":"Elk pakket krijgt een werkwoord, een eigenaar en een definition of done."},{"topic":"breakdown","level":1,"kind":"gap","source":{"lesson":"pm.plan.wbs","quote":"Mensen committeren zich aan wat ze zelf hebben helpen opdelen"},"q":"Vul het ontbrekende woord in.","text":"Mensen ___ zich aan wat ze zelf hebben helpen opdelen.","accept":["committeren"],"choices":["committeren","verzetten","onderwerpen","verontschuldigen"],"why":"Mensen committeren zich aan wat ze zelf hebben helpen opdelen."},{"topic":"breakdown","level":1,"kind":"num","source":{"lesson":"pm.plan.wbs","quote":"groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen"},"q":"Een teamleider verdeelt een pakket van 240 uur in gelijke pakketten van 60 uur. Hoeveel pakketten krijgt hij?","number":4,"tolerance":0.1,"unit":"pakketten","why":"240 gedeeld door 60 is 4."},{"topic":"breakdown","level":1,"kind":"order","source":{"lesson":"pm.plan.wbs","quote":"Schrijf er vier tot zeven op. Activiteiten komen later, eronder"},"q":"Zet de stappen van een opdeling in de juiste volgorde.","items":["Vraag wat er is als het project klaar is","Schrijf vier tot zeven resultaten op","Deel elk resultaat op in werkpakketten","Geef elk pakket een eigenaar"],"why":"Eerst de resultaten, de activiteiten komen later, eronder."},{"topic":"breakdown","level":1,"kind":"match","source":{"lesson":"pm.plan.wbs","quote":"Samen dekken de takken al het werk, en niets buiten het project"},"q":"Koppel elke situatie aan wat die zegt over de opdeling.","pairs":[["Niemand regelt de toegang tot data","Er mist werk in de boom"],["Een pakket van 500 uur","Te groot om te volgen"],["Een pakket van 2 uur","Micromanagement"]],"why":"De takken dekken al het werk; de grootte van een pakket is aan twee kanten begrensd."}];
await step('extra test: button with a key, generated set, Klopt niet, cache, list in Settings; no button without a key', async () => {
  const ids = await (async () => { const c = await browser.newContext(); const pg = await c.newPage(); await pg.goto(BASE); const r = await pg.evaluate(async () => (await import('./src/content/courses/index.js')).MODULES.find((m) => m.id === 'pm.plan').lessons); await c.close(); return r; })();
  const lessons = Object.fromEntries(ids.map((id) => [id, { passed: 1, read: 1 }]));
  const seed = (settings) => ({ settings, ui: { subject: 'pm' }, courses: { pm: { lessons, sessions: [] }, eng: { lessons: {}, sessions: [] } } });
  const open = (p) => p.evaluate(() => window.__app.go('test', { subject: 'pm', moduleId: 'pm.plan', testId: 'pm.plan/topic/breakdown' }));
  const bare = await topicContext(seed({}));
  await open(bare.p);
  await bare.p.locator('.test-start').waitFor();
  if (await bare.p.locator('.test-extra').count()) throw new Error('no key: no extra test button');
  await bare.c.close();
  const { c, p, shotP } = await topicContext(seed({ apiKey: 'sk-test' }), { setup: (cx) => cx.route('https://esm.sh/**', (route) => route.fulfill({ contentType: 'application/javascript', body: FAKE_SDK })) });
  await p.evaluate((items) => { window.__extraItems = items; }, EXTRA_ITEMS_NL);
  await open(p);
  await p.locator('.test-extra-btn').waitFor();
  await shotP('tests-extra-intro-nl');
  await p.locator('.test-extra-btn').click();
  await p.locator('.quiz-card').waitFor();
  const gen = await p.evaluate(() => JSON.stringify(window.__genReq));
  if (/sk-test/.test(gen) || !gen.includes('pm.plan.wbs')) throw new Error('the request holds the lesson text and no key');
  if ((await p.evaluate(() => window.__coachOpts.apiKey)) !== 'sk-test') throw new Error('the key reaches the SDK');
  if (await p.locator('.quiz-hint-btn, .quiz-back').count()) throw new Error('an extra test has no hint and no back');
  // flag every generated question: each is left out and listed
  for (let i = 0; i < 12 && !(await p.locator('.quiz-review').count()); i++) await p.locator('.quiz-flag').first().click();
  await p.locator('.quiz-review').waitFor();
  await shotP('tests-extra-review-nl');
  // flagged questions are not misses: the review head says "all right", not "review your misses"
  const head = await p.locator('.quiz-review .card-title').innerText();
  if (head.trim().toLowerCase() !== (await p.evaluate(() => window.__app.t('quizClean'))).trim().toLowerCase()) throw new Error(`review head counts flagged questions as misses: ${head}`);
  // the result is applied at the last answer, like the bank tests: closing on the review card loses nothing
  const early = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).courses.pm.sessions.filter((x) => x.kind === 'extratest').length);
  if (early !== 1) throw new Error(`the extra test is logged at the last answer, not at Finish (sessions: ${early})`);
  await p.locator('.quiz-review .btn-primary').click();
  await p.locator('.test-extra-done').waitFor();
  const done = await p.locator('.test-extra-done').innerText();
  if (!/6 gemeld/.test(done)) throw new Error(`done screen: ${done}`);
  const st = await p.evaluate(() => ({ sets: JSON.parse(localStorage.getItem('vp:testgen:v1')), flags: JSON.parse(localStorage.getItem('vp:testgen:flags:v1')), app: JSON.parse(localStorage.getItem('spraakwater:v1')) }));
  if (Object.values(st.sets)[0].length !== 1 || st.flags.length !== 6) throw new Error('cache and flag list');
  if (JSON.stringify([st.sets, st.flags]).includes('sk-test')) throw new Error('the key is in the cache');
  if (st.app.courses.pm.sessions.filter((x) => x.kind === 'extratest').length !== 1) throw new Error('Finish logs no second session');
  if (Object.keys(st.app.courseReviews || {}).some((k) => /#g\d+$/.test(k))) throw new Error('generated questions in the reviews');
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.flag-item').first().waitFor();
  if ((await p.locator('.flag-item').count()) !== 6) throw new Error('six reported questions in Settings');
  await shotP('settings-flagged-nl');
  await c.close();
});
await step('offline after first load', async () => {
  await page.goto(BASE);
  await page.waitForFunction(() => navigator.serviceWorker.controller || navigator.serviceWorker.ready, null, { timeout: 5000 });
  await page.waitForTimeout(800);
  // the film stub stays online: offline the video request must really fail
  await ctx.unroute(FILM_URL);
  await ctx.setOffline(true);
  await page.reload();
  await page.locator('.btn-hero').waitFor({ timeout: 5000 });
  // Every screen works offline (all modules come from the service worker cache).
  for (const screen of ['progress', 'settings', 'realweek', 'weekly', 'glossary']) {
    await page.evaluate((sc) => window.__app.go(sc), screen);
    await page.locator(`main.screen.${screen}`).waitFor({ timeout: 5000 });
  }
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor({ timeout: 5000 });
  // A film lesson offline, the video never cached: the Film step plays the
  // HTML film instead. A sandboxed frame's own navigation skips the service
  // worker, so the page goes in as srcdoc from the cache, never an empty frame.
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.machining', lessonId: 'eng.machining.cutting' }));
  // The level opener comes from the service worker cache too: the card first, Start begins the lesson.
  await page.locator('.opener-card').waitFor({ timeout: 5000 });
  await page.locator('.opener-begin').click();
  await page.locator('.pre-card .opt').first().click();
  await page.locator('.lesson > .pre-next').click();
  await page.frameLocator('.film-card .film-frame').locator('.fp-poster-go').waitFor({ timeout: 8000 });
  await page.locator('details.read-along summary').click();
  await page.locator('details.read-along .read-scene').first().waitFor();
  // A lesson figure shows offline too: srcdoc from the service worker's cache.
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.bottleneck' }));
  const figLesson = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.bottleneck'));
  for (const q of figLesson.pre) {
    if ('number' in q) { await page.locator('.pre-card .quiz-num').fill('1'); await page.locator('.lesson > .pre-next').click(); }
    else await page.locator('.pre-card .opt').first().click();
    await page.locator('.lesson > .pre-next').click();
  }
  for (let i = 0; i < figLesson.teach.length - 1; i++) await page.locator('.lesson > .btn-primary').click();
  await page.frameLocator('.figure-frame').locator('svg.iso-svg').first().waitFor({ timeout: 8000 });
  await page.evaluate(() => window.__app.go('home'));
  await page.locator('.drill-frame').click();
  await page.locator('.intro-card').waitFor({ timeout: 5000 });
  await ctx.setOffline(false);
});

// The micro-lesson checks (e2e/micro.mjs, also runnable on its own): each section is one step here.
for (const sec of microSections) {
  await step(sec.name, async () => {
    const errs = await sec.run({ browser, server, out });
    if (errs.length) throw new Error(errs.join(' / '));
  });
}

await browser.close();
server.stop();
if (errors.length) { console.log('\nERRORS:\n' + errors.join('\n')); process.exit(1); }
console.log('\nall good');
