// The voice part of the Speaking pilot in a real browser, with Chromium's fake microphone.
// Privacy: from opening the voice step to leaving it, the page makes zero network requests (every
// request is intercepted and counted; the app's own files are loaded before the count starts).
// Also: the take is drawn, one voiceLog entry with numbers only, the mic is released, the part can be
// finished; with the microphone refused the part finishes through "I said it out loud". The Speaking
// home and the voice module at 320, 360 and 390 px: no horizontal scroll, coming modules not openable.
// Run: node e2e/voice.mjs [outDir]
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`);
}
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

const LESSON = 'speak.voice.pace';
// The first three parts are done, so the lesson opens at part 4 ("Meet je tempo"), the voice part.
const SEED = (subject = 'speak') => `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({
  onboarded: true, ui: { subject: '${subject}' }, settings: { lang: 'nl' },
  courses: { speak: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { words: { ts: 1, ok: true }, nerves: { ts: 2, ok: true }, pause: { ts: 3, ok: true } } } } } } })); } catch {}`;

async function noOverflow(page, where) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}

// Walks the lesson until the voice step shows (answers the part's questions with the first option and goes on).
async function toVoiceStep(page) {
  for (let i = 0; i < 40; i++) {
    if (await page.locator('.voice-part').count()) return;
    const clicked = await page.evaluate(() => {
      const opt = document.querySelector('.screen.lesson .opt:not([disabled])');
      if (opt) { opt.click(); return 'opt'; }
      const b = [...document.querySelectorAll('.screen.lesson .btn-primary:not([disabled])')].at(-1);
      if (b) { b.click(); return 'next'; }
      return 'none';
    });
    if (clicked === 'none') await page.waitForTimeout(100);
    await page.waitForTimeout(80);
  }
  throw new Error('the voice step did not show');
}

async function openLesson(page) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), LESSON);
  await page.locator('.screen.lesson').waitFor();
}

const fakeMic = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });

// 1. Privacy and the whole voice part with the fake microphone.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', permissions: ['microphone'] });
  await ctx.addInitScript(SEED());
  await ctx.addInitScript(() => {
    // count live tracks, so the test can see that the mic is released
    window.__liveTracks = 0;
    const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      const s = await gum(c);
      for (const t of s.getTracks()) { window.__liveTracks++; const stop = t.stop.bind(t); t.stop = () => { if (t.readyState !== 'ended') window.__liveTracks--; stop(); }; }
      return s;
    };
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[voice] ${e.message}`));
  await page.goto(server.base);
  await openLesson(page);
  await toVoiceStep(page);
  // From here on every request counts.
  const requests = [];
  await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
  page.on('websocket', (ws) => requests.push(`ws:${ws.url()}`));
  await noOverflow(page, 'voice step');
  await page.screenshot({ path: `${out}/voice-360-start.png`, fullPage: true });
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.locator('.voice-timer').waitFor();
  await page.waitForTimeout(4500);
  await page.getByRole('button', { name: 'Stop' }).click();
  await page.locator('.take-strip, .voice-part .notice').first().waitFor({ timeout: 10000 });
  const drawn = await page.locator('.take-strip').count();
  check(drawn === 1, 'the take is drawn');
  check(await page.evaluate(() => window.__liveTracks) === 0, 'the microphone is released after the take');
  await noOverflow(page, 'voice step with a take');
  await page.screenshot({ path: `${out}/voice-360-take.png`, fullPage: true });
  const log = await page.evaluate(() => window.__app.state.voiceLog);
  check(log.length === 1, `one take in the voice log, got ${log.length}`);
  if (log.length) {
    check(Object.values(log[0].stats).every((v) => v === null || typeof v === 'number'), 'the voice log holds numbers only');
    check(!JSON.stringify(log).includes('blob:') && JSON.stringify(log).length < 800, 'no audio or URL in the voice log');
  }
  const src = await page.locator('audio.voice-audio').getAttribute('src');
  check(src && src.startsWith('blob:'), 'listen back plays a local blob');
  // the fake device beeps: too little voice to count, so the part says so and offers "I said it out loud"
  if (!(await page.locator('.voice-checks').count())) {
    check(await page.locator('.voice-part .notice').count() === 1, 'a quiet take says why the step cannot finish yet');
    await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  }
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  const next = page.locator('.screen.lesson .btn-primary', { hasText: 'Verder' });
  check(await yes.count() >= 1 && await next.isEnabled(), 'the part can go on after the take and the self-check');
  // leaving the step: the blob URL is revoked
  if (await next.isEnabled()) await next.click(); else await page.evaluate(() => window.__app.go('home'));
  await page.waitForTimeout(300);
  const revoked = await page.evaluate(async (u) => { try { await fetch(u); return false; } catch { return true; } }, src);
  check(revoked, 'the take is gone (its blob URL revoked) once the step is left');
  await page.unroute('**/*');
  const outside = requests.filter((u) => !u.startsWith('blob:'));
  check(outside.length === 0, `the voice part made network requests: ${outside.join(', ')}`);
  await ctx.close();
}

// 2. The microphone refused: the part finishes through "I said it out loud" and the self-check.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 320, height: 700 }, serviceWorkers: 'block' });
  await ctx.addInitScript(SEED());
  await ctx.addInitScript(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('denied', 'NotAllowedError')); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[denied] ${e.message}`));
  await page.goto(server.base);
  await openLesson(page);
  await toVoiceStep(page);
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.getByRole('button', { name: 'Ik zei het hardop' }).waitFor();
  check(await page.locator('.voice-part .notice').count() === 1, 'denied: a notice says the mic is not available');
  await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  check(await page.locator('.screen.lesson .btn-primary', { hasText: 'Verder' }).isEnabled(), 'denied: the part can be finished');
  await noOverflow(page, 'voice fallback at 320');
  await page.screenshot({ path: `${out}/voice-320-fallback.png`, fullPage: true });
  await ctx.close();
}

// 3. The Speaking home and the voice module at phone widths.
for (const width of [320, 360, 390]) {
  const ctx = await fakeMic.newContext({ viewport: { width, height: 760 }, serviceWorkers: 'block' });
  await ctx.addInitScript(SEED());
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate(() => window.__app.setSubject('speak'));
  await page.locator('.speak-modules').waitFor();
  await noOverflow(page, `${width} Speaking home`);
  check(await page.locator('.speak-modules .module-row').count() === 5, `${width}: five module rows`);
  check(await page.locator('.speak-modules button.module-row').count() === 1, `${width}: only the voice module is a button`);
  check(await page.locator('.speak-modules .module-coming button').count() === 0, `${width}: a coming module has no button`);
  // "Alle oefeningen" fold opens
  const fold = page.locator('details.practice-fold > summary');
  if (await fold.count()) { await fold.click(); await page.locator('.drill-groups').waitFor(); }
  else errors.push(`${width}: no "Alle oefeningen" fold`);
  await noOverflow(page, `${width} Speaking home, all drills open`);
  await page.screenshot({ path: `${out}/voice-${width}-home.png`, fullPage: true });
  // the quick round button is there
  check(await page.locator('.quick-btn').count() === 1, `${width}: quick round`);
  await page.locator('.speak-modules button.module-row').click();
  await page.locator('.screen').filter({ has: page.locator('.topic-title, .module-intro') }).first().waitFor();
  await noOverflow(page, `${width} voice module screen`);
  await page.screenshot({ path: `${out}/voice-${width}-module.png`, fullPage: true });
  // a coming module opened by id goes back to the Speaking home
  await page.evaluate(() => window.__app.go('module', { subject: 'speak', moduleId: 'speak.words' }));
  await page.locator('.speak-modules').waitFor();
  // the real-week topic picker offers only the voice module under Spreken
  await page.evaluate(() => window.__app.go('realweek'));
  await page.locator('details.rw-topic > summary').click();
  await page.locator('.rw-topic-select').waitFor();
  const speakOpts = await page.evaluate(() => [...document.querySelectorAll('.rw-topic-select option')].map((o) => o.value).filter((v) => v.startsWith('speak.')));
  check(JSON.stringify(speakOpts) === '["speak.voice"]', `${width}: real-week speak topics ${JSON.stringify(speakOpts)}`);
  await ctx.close();
}

// 4. Topic 2 (pitch): the hold exercise "Je comfortabele toonhoogte" in a real browser. Zero requests, a numbers-only
// log entry of kind hold, the mic released, and the part finishes. The module screen lists two written topics.
{
  const PITCH = 'speak.voice.pitch';
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', permissions: ['microphone'] });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({
    onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl' },
    courses: { speak: { lessons: { '${PITCH}': { opened: 1, pre: 1, parts: { melody: { ts: 1, ok: true } } } } } } })); } catch {}`);
  await ctx.addInitScript(() => {
    window.__liveTracks = 0;
    const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      const st = await gum(c);
      for (const t of st.getTracks()) { window.__liveTracks++; const stop = t.stop.bind(t); t.stop = () => { if (t.readyState !== 'ended') window.__liveTracks--; stop(); }; }
      return st;
    };
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[pitch] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate(() => window.__app.go('module', { subject: 'speak', moduleId: 'speak.voice' }));
  await page.locator('.screen').first().waitFor();
  const topicTitles = await page.evaluate(() => [...document.querySelectorAll('.topic-title')].map((e) => e.textContent.trim()));
  check(topicTitles.some((t) => /Toonhoogte en melodie/.test(t)), `module screen lists the pitch topic: ${JSON.stringify(topicTitles)}`);
  check(await page.locator('.topics-coming li').count() === 2, 'two topics are still coming');
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), PITCH);
  await page.locator('.screen.lesson').waitFor();
  await toVoiceStep(page);
  await noOverflow(page, 'pitch hold step');
  const requests = [];
  await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.locator('.voice-timer').waitFor();
  await page.waitForTimeout(4500);
  await page.getByRole('button', { name: 'Stop' }).click();
  await page.locator('.take-strip, .voice-part .notice').first().waitFor({ timeout: 10000 });
  check(await page.evaluate(() => window.__liveTracks) === 0, 'pitch: the microphone is released after the take');
  const log = await page.evaluate(() => window.__app.state.voiceLog);
  check(log.length === 1 && log[0].kind === 'hold' && log[0].partId === 'comfort' && log[0].lessonId === PITCH, `pitch: one hold take logged ${JSON.stringify(log.map((l) => [l.kind, l.partId]))}`);
  if (log.length) check(Object.values(log[0].stats).every((v) => v === null || typeof v === 'number'), 'pitch: numbers only in the voice log');
  if (!(await page.locator('.voice-checks').count())) await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  check(await page.locator('.screen.lesson .btn-primary', { hasText: 'Verder' }).isEnabled(), 'pitch: the hold part can be finished');
  await page.unroute('**/*');
  const outside = requests.filter((u) => !u.startsWith('blob:'));
  check(outside.length === 0, `pitch: network requests during the voice part: ${outside.join(', ')}`);
  await ctx.close();
}

await fakeMic.close();
server.stop();
if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
console.log('ok   voice part: zero requests with a fake mic, numbers-only log, mic released, take revoked; mic refused falls back; Speaking home and module at 320, 360, 390 px');
