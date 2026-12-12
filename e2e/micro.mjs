// Micro lessons in a real browser at phone widths (320, 360 and 390 px): the sample split lesson
// (tests/fixtures/micro-sample.js) is handed to the lesson screen, since no real lesson is split yet.
// Checks: no horizontal scroll, part bar segments fit and are tappable, the finish moment shows with
// its two buttons and does not move on by itself, a reload resumes at the next part, reduced motion
// shows the end state at once.
// Run: node e2e/micro.mjs [outDir]. e2e/smoke.mjs runs the same sections as steps (microSections).
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const SKIP_WELCOME = `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' } })); } catch {}`;

async function openSample(page) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate(async () => {
    const { sampleModule } = await import('/tests/fixtures/micro-sample.js');
    const { normaliseModule } = await import('/src/content/courses/index.js');
    const mod = normaliseModule(sampleModule('nl'));
    window.__app.openModuleTerms = () => Promise.resolve(mod);
    window.__app.openModule = () => Promise.resolve(mod);
    window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.sample', lessonId: 'eng.sample.grid' });
  });
  await page.locator('.part-bar').waitFor();
}

async function noOverflow(page, where, check) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}

// Answers whatever screen is up with the right answer (the sample's questions are mc/best/order/match/gap/all).
async function playPart(page) {
  for (let i = 0; i < 60; i++) {
    if (await page.locator('.part-finish, .lesson-done').count()) return;
    const step = await page.evaluate(async () => {
      const { sampleLesson } = await import('/tests/fixtures/micro-sample.js');
      const l = sampleLesson('nl');
      const all = [...l.recall, ...l.practice, ...l.pre];
      const qEl = document.querySelector('.quiz-card .quiz-q, .pre-card .quiz-q');
      if (document.querySelector('.quiz-review')) { document.querySelector('.quiz-review .btn-primary').click(); return 'review'; }
      if (qEl) {
        const q = all.find((x) => x.q === qEl.textContent);
        const opts = [...document.querySelectorAll('.opt')];
        if (q && q.answer && opts.length) { const o = opts.find((b) => b.textContent === q.answer) || opts[0]; o.click(); return 'mc'; }
        return 'other:' + (q ? (q.kind || 'mc') : '?');
      }
      const btns = [...document.querySelectorAll('.screen.lesson .btn-primary')];
      if (btns.length) { btns.at(-1).click(); return 'next'; }
      return 'none';
    });
    if (step.startsWith('other')) {
      // a puzzle kind: the quiz has a "skip"/"give up" path? use the show-answer route via Verder
      const next = page.locator('.screen.lesson .btn-primary').last();
      if (await next.count()) await next.click(); else throw new Error(`cannot answer ${step}`);
    }
    await page.waitForTimeout(60);
  }
  throw new Error('part did not finish');
}

const widthSection = (width) => async ({ browser, server, out }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(msg); };
  const ctx = await browser.newContext({ viewport: { width, height: 700 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(server.base);
  await openSample(page);
  await noOverflow(page, `${width} first screen`, check);
  const segs = await page.locator('.part-bar li').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, right: r.right }; }));
  check(segs.length === 4, `${width}: ${segs.length} segments`);
  check(segs.every((s) => s.h >= 24 && s.right <= width - 8), `${width}: segments ${JSON.stringify(segs)}`);
  await page.screenshot({ path: `${out}/micro-${width}-start.png`, fullPage: true });
  try {
    await playPart(page);
  } catch (e) { errors.push(`${width}: ${e.message}`); await page.screenshot({ path: `${out}/micro-${width}-FAIL.png`, fullPage: true }); await ctx.close(); return errors; }
  await page.locator('.part-finish').waitFor();
  check(!/(?<![A-Za-z])(null|undefined|NaN)/.test(await page.locator('.part-finish').innerText()), `${width}: stray null/undefined/NaN on the finish moment`);
  await noOverflow(page, `${width} finish moment`, check);
  check(await page.locator('.part-next-btn').count() === 1 && await page.locator('.part-later-btn').count() === 1, `${width}: finish buttons`);
  const box = await page.locator('.part-next-btn').boundingBox();
  check(box && box.height >= 44 && box.x >= 0 && box.x + box.width <= width, `${width}: next button ${JSON.stringify(box)}`);
  await page.waitForTimeout(1300);
  check(await page.locator('.part-finish.settled').count() === 1, `${width}: settles by itself`);
  check(await page.locator('.part-finish').count() === 1, `${width}: nothing starts by itself`);
  await page.screenshot({ path: `${out}/micro-${width}-finish.png`, fullPage: true });
  // the bar now shows part 1 done; a reload opens at part 2
  await page.reload();
  await openSample(page);
  const lab = await page.locator('.part-bar-label').textContent();
  check(/2 van 4|2\/4|2 of 4/.test(lab), `${width}: after reload the label says part 2, got "${lab}"`);
  check(await page.locator('.part-bar .part-done').count() === 1, `${width}: one done segment after reload`);
  await ctx.close();
  return errors;
};

const reducedSection = async ({ browser, server, out }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(msg); };
  const ctx = await browser.newContext({ viewport: { width: 360, height: 700 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[reduced] ${e.message}`));
  await page.goto(server.base);
  await openSample(page);
  await playPart(page);
  check(await page.locator('.part-finish.settled').count() === 1, 'reduced motion: settled at once');
  await ctx.close();
  return errors;
};

// The why (design 2026-12-12-why-design.md): the real eng.gridbasics.voltage lesson, opened at its band part (the
// first part is recorded as done). The why is a fold under the explanation (above "Snap ik niet"), closed at first; it unfolds with aria,
// by tap and by keyboard; no horizontal scroll with the depth open; under reduced motion the panel does not animate.
const whySection = (width, { scheme = 'light', reduced = false } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[why ${width}${scheme === 'dark' ? ' dark' : ''}${reduced ? ' reduced' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.voltage';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, parts: { drop: { ts: 100, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.part-bar').waitFor();
  await page.locator('.teach-card').waitFor();
  const why = page.locator('.teach-card .why');
  check(await why.count() === 1 && await why.isVisible(), 'the why fold is visible on the voltage band part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); const w = kids.indexOf('why'); return w > kids.indexOf('teach-text') && (kids.indexOf('help') < 0 || w < kids.indexOf('help')); });
  check(order, 'the why fold stands after the explanation and before "Snap ik niet"');
  const btn = page.locator('.why-btn');
  check(await btn.count() === 1, 'the band part has a why button');
  check((await btn.textContent()).trim() === 'Waarom werkt het zo?', 'the button says "Waarom werkt het zo?"');
  const panelId = await btn.getAttribute('aria-controls');
  const panel = page.locator(`[id="${panelId}"]`);
  const box = await btn.boundingBox();
  check(box && box.height >= 44, `the button is a 44 px target (${box && box.height})`);
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'the why is closed at first');
  await noOverflow(page, 'voltage band, closed', check);
  // the unfold adds height below the why only: the explanation moves down, nothing moves sideways
  const textX = async () => (await page.locator('.teach-card .teach-text').first().boundingBox()).x;
  const x0 = await textX();
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'a tap unfolds the why');
  check(await textX() === x0, 'the explanation does not shift sideways when the why opens');
  await noOverflow(page, 'voltage band, unfolded', check);
  if (reduced) {
    const running = await page.evaluate((id) => document.getElementById(id).getAnimations().length, panelId);
    check(running === 0, `reduced motion: the panel does not animate (${running} running)`);
  }
  await page.waitForTimeout(400);
  const name = `why-voltage-band-${width}${scheme === 'dark' ? '-dark' : ''}${reduced ? '-reduced' : ''}.png`;
  await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'a second tap folds it again');
  // keyboard: Enter opens, focus stays on the button, Space closes
  await btn.focus();
  await page.keyboard.press('Enter');
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'Enter unfolds the why');
  check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('why-btn')), 'focus stays on the button');
  await page.keyboard.press('Space');
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'Space folds it again');
  await ctx.close();
  return errors;
};

// "Snap ik niet" (help ladder step 2): the real eng.gridbasics.voltage lesson at its band part. Block 1 has a simpler text,
// block 2 has one too (every pilot block has since 12 Dec). A tap shows the simpler text (or a plain "not yet") and records the flag at once, even offline; a second
// tap folds the panel and keeps the flag; 44 px; no horizontal scroll with the panel open; reduced motion; dark mode.
const helpSection = (width, { scheme = 'light', reduced = false, shot = false } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[help ${width}${scheme === 'dark' ? ' dark' : ''}${reduced ? ' reduced' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.voltage';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, parts: { drop: { ts: 100, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.teach-card').waitFor();
  const flags = () => page.evaluate(() => window.__app.state.unclear);
  check(Object.keys(await flags()).length === 0, 'no flag before a tap');
  // block 1 of the band part: a simpler text
  const btn = page.locator('.help-btn');
  check(await btn.count() === 1, 'the teach screen has one "Snap ik niet" button');
  check((await btn.textContent()).trim() === 'Snap ik niet', 'the label says Snap ik niet');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); return kids.indexOf('help') > kids.indexOf('teach-text'); });
  check(order, 'the help stands under the teach text');
  const box = await btn.boundingBox();
  check(box && box.height >= 44 && box.width >= 44, `the button is a 44 px target (${box && box.width}x${box && box.height})`);
  const panelId = await btn.getAttribute('aria-controls');
  const panel = page.locator(`[id="${panelId}"]`);
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'closed at first');
  await noOverflow(page, 'band block 1, closed', check);
  await ctx.setOffline(true);
  await btn.click();
  await ctx.setOffline(false);
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'a tap opens the panel');
  const text = await panel.textContent();
  check(text.includes('Eenvoudiger gezegd') && text.includes('bandenspanning van je auto'), 'the simpler text is shown');
  check(!text.includes('Genoteerd') && !text.includes('schrijvers'), 'no note that the tap was passed on');
  let f = await flags();
  check(Object.keys(f).length === 1 && Object.values(f)[0].s === 1 && /^nl\|eng\.gridbasics\.voltage\|band\|0\|[0-9a-f]{8}$/.test(Object.keys(f)[0]), `the flag is recorded at once, offline, with s = 1 (${JSON.stringify(f)})`);
  await noOverflow(page, 'band block 1, open', check);
  if (reduced) {
    const running = await page.evaluate((id) => [...document.getElementById(id).querySelectorAll('*'), document.getElementById(id)].reduce((n, e) => n + e.getAnimations().length, 0), panelId);
    check(running === 0, `reduced motion: the panel does not animate (${running} running)`);
  }
  await page.waitForTimeout(400);
  if (shot) await page.screenshot({ path: `${out}/help-voltage-band-${width}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'a second tap folds the panel');
  check(JSON.stringify(await flags()) === JSON.stringify(f), 'and keeps the flag');
  await btn.focus();
  await page.keyboard.press('Enter');
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'Enter opens it');
  check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('help-btn')), 'focus stays on the button');
  await page.keyboard.press('Space');
  check(await btn.getAttribute('aria-expanded') === 'false', 'Space folds it');
  // block 2 of the band part
  await page.locator('.teach-card ~ .btn-primary').click();
  await page.waitForTimeout(100);
  const btn2 = page.locator('.help-btn');
  const panel2 = page.locator(`[id="${await btn2.getAttribute('aria-controls')}"]`);
  check(await btn2.count() === 1 && await panel2.getAttribute('id') !== panelId, 'the next block has its own button and panel');
  await btn2.click();
  const t2 = await panel2.textContent();
  // since 12 Dec every block of the pilot has a simpler text, so block 2 shows one too
  check(t2.includes('Eenvoudiger gezegd') && t2.includes('gedeelde taart'), 'block 2 of the band part also shows its simpler text');
  check(!t2.includes('onderstreept woord'), 'the underlined-words line belongs to the no-simpler path and is absent here');
  f = await flags();
  check(Object.keys(f).length === 2 && Object.values(f).map((e) => e.s).sort().join() === '1,1', `the second flag has s = 1 (${JSON.stringify(f)})`);
  await noOverflow(page, 'band block 2, open', check);
  if (shot) await page.screenshot({ path: `${out}/help-voltage-band-nosimpler-${width}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).unclear);
  check(persisted && Object.keys(persisted).length === 2, 'the flags are saved on the device');
  await ctx.close();
  return errors;
};

// Each section returns its list of errors; smoke.mjs turns every section into one step.
// Topic 2 of the speaking module (pitch), the real lesson "Wat toonhoogte is": two parts are recorded as done, so it
// resumes at the third (a teach part with its why). Five segments, two done, the why fold after the explanation and closed, no
// horizontal scroll, and a tap on "Verder" after the questions moves on without losing the done parts.
const pitchSection = (width) => async ({ browser, server }) => {
  const errors = [];
  const tag = `[pitch ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'speak.voice.pitch';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl' }, courses: { speak: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { melody: { ts: 100, ok: true }, comfort: { ts: 101, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), LESSON);
  await page.locator('.part-bar').waitFor();
  check(await page.locator('.part-bar li').count() === 5, 'five parts in the bar');
  check(await page.locator('.part-bar .part-done').count() === 2, 'two parts are done');
  await page.locator('.teach-card').waitFor();
  check(await page.locator('.teach-card .why').count() === 1 && await page.locator('.teach-card .why').isVisible(), 'the why fold is visible on the "Vlak of levendig" part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); return kids.indexOf('why') > kids.indexOf('teach-text'); });
  check(order, 'the why fold stands after the explanation');
  const wbtn = page.locator('.why-btn');
  const wpanel = page.locator(`[id="${await wbtn.getAttribute('aria-controls')}"]`);
  check(await wbtn.getAttribute('aria-expanded') === 'false' && !(await wpanel.isVisible()), 'the why fold is closed at first');
  await noOverflow(page, 'pitch lesson at the third part', check);
  await ctx.close();
  return errors;
};

export const microSections = [
  ...[320, 360, 390].map((w) => ({ name: `micro lessons at ${w} px: split lesson, finish moment, reload resumes`, run: widthSection(w) })),
  { name: 'micro lessons: reduced motion shows the finish moment settled', run: reducedSection },
  ...[320, 390].map((w) => ({ name: `speaking topic 2 (pitch) at ${w} px: five parts, two done, the why fold after the text, no horizontal scroll`, run: pitchSection(w) })),
  ...[320, 390].map((w) => ({ name: `the why at ${w} px: visible on the voltage band part, unfolds by tap and keyboard, no horizontal scroll`, run: whySection(w) })),
  { name: 'the why in dark mode with reduced motion: the depth opens without animating', run: whySection(390, { scheme: 'dark', reduced: true }) },
  ...[320, 390].map((w) => ({ name: `Snap ik niet at ${w} px: a tap shows the simpler text or a plain "not yet" and records the flag, offline too`, run: helpSection(w, { shot: true }) })),
  { name: 'Snap ik niet in dark mode with reduced motion', run: helpSection(390, { scheme: 'dark', reduced: true, shot: true }) },
];

// Run on its own: node e2e/micro.mjs [outDir]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const require = createRequire(import.meta.url);
  let playwright;
  try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
  const out = process.argv[2] || 'e2e/out';
  fs.mkdirSync(out, { recursive: true });
  const server = await startServer();
  const browser = await playwright.chromium.launch();
  const errors = [];
  for (const s of microSections) {
    const e = await s.run({ browser, server, out });
    console.log(e.length ? 'FAIL' : 'ok  ', s.name);
    errors.push(...e);
  }
  await browser.close();
  server.stop();
  if (errors.length) { console.log('\n' + errors.join('\n')); process.exit(1); }
  console.log('ok   micro lessons at 320, 360 and 390 px; reload resumes; reduced motion');
}
