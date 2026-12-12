// The text introduction of a module without an intro film, at phone widths: heading, the paragraphs,
// the start line, no sideways scroll, no console errors, both languages; a kept film module still shows its film.
// Run: node e2e/introtext.mjs [outDir]   (free port, see e2e/serve.mjs)
import { startServer } from './serve.mjs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out-introtext';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await chromium.launch();
const problems = [];
const CASES = [['speak', 'speak.voice'], ['eng', 'eng.flow'], ['eng', 'eng.switchgear'], ['pm', 'pm.itproject'], ['pm', 'pm.measure'], ['eng', 'eng.machining']];
try {
  for (const lang of ['nl', 'en']) for (const width of [320, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
    await ctx.addInitScript((l) => {
      localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, settings: { lang: l }, ui: { subject: 'pm' } }));
    }, lang);
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    for (const [subject, id] of CASES) {
      await page.evaluate(([s, m]) => window.__app.go('module', { subject: s, moduleId: m }), [subject, id]);
      await page.locator('.module-screen-title').waitFor();
      const film = id === 'eng.machining';
      if (!film) await page.locator('.module-intro-start').waitFor({ state: 'attached', timeout: 5000 });
      const m = await page.evaluate(() => ({
        paras: document.querySelectorAll('.module-intro-p').length,
        film: !!document.querySelector('.module-intro:not(.module-intro-text)'),
        over: document.documentElement.scrollWidth - innerWidth,
        // UI phase 5 (F8): one paragraph open, the rest behind "Read more"; the continue button right under the intro and on the first screen
        fold: (() => { const d = document.querySelector('.intro-more'); const ps = [...document.querySelectorAll('.module-intro-p')]; return d ? { closed: !d.open, firstShown: ps[0].getBoundingClientRect().height > 0, restHidden: ps.slice(1).every((p) => !p.checkVisibility()) } : null; })(),
        cont: (() => { const c = document.querySelector('.module-continue'); const t = document.querySelector('.module-screen .topics'); return c ? { bottom: c.getBoundingClientRect().bottom, beforeTopics: !!(c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) } : null; })(),
      }));
      const tag = `${id} ${lang} ${width}`;
      if (film) { if (m.paras) problems.push(`${tag}: text paragraphs on a film module`); if (!m.film) problems.push(`${tag}: kept film not shown`); }
      else if (m.paras !== 3) problems.push(`${tag}: ${m.paras} paragraphs, want 3`);
      if (!film && !(m.fold && m.fold.closed && m.fold.firstShown && m.fold.restHidden)) problems.push(`${tag}: the intro does not fold after its first paragraph: ${JSON.stringify(m.fold)}`);
      if (!film && !(m.cont && m.cont.beforeTopics && m.cont.bottom <= 800)) problems.push(`${tag}: the continue button is not up under the intro: ${JSON.stringify(m.cont)}`);
      if (m.over > 0) problems.push(`${tag}: sideways scroll ${m.over}px`);
      if (width === 320 && id === 'eng.flow') await page.screenshot({ path: `${out}/${id}-${lang}-${width}.png` });
    }
    if (errs.length) problems.push(`${lang} ${width}: console errors ${errs.join('; ')}`);
    await ctx.close();
  }
  // The text file fails to load: the blurb stays, with no start line and no error. Leaving the
  // screen before a slow file arrives: no error, and the next screen is not touched.
  {
    const ctx = await browser.newContext({ viewport: { width: 320, height: 800 }, serviceWorkers: 'block' });
    await ctx.addInitScript(() => {
      localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, settings: { lang: 'nl' }, ui: { subject: 'pm' } }));
    });
    let mode = 'abort';
    await ctx.route(/introtext\.js/, async (route) => {
      if (mode === 'abort') return route.abort();
      await new Promise((r) => setTimeout(r, 800));
      return route.continue();
    });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await page.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.flow' }));
    await page.locator('.module-screen-title').waitFor();
    await page.waitForTimeout(600);
    const failed = await page.evaluate(() => ({ blurb: !!document.querySelector('.module-intro-text .module-blurb-text'), start: !!document.querySelector('.module-intro-start') }));
    if (!failed.blurb || failed.start) problems.push(`failed load: blurb ${failed.blurb}, start line ${failed.start}`);
    // A fresh page, so the module loader is not holding the failed import.
    mode = 'slow';
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await page.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.plan' }));
    await page.locator('.module-screen-title').waitFor();
    await page.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
    await page.waitForTimeout(1500);
    const raced = await page.evaluate(() => ({ title: document.querySelector('.module-screen-title').textContent, paras: document.querySelectorAll('.module-intro-p').length }));
    if (raced.paras) problems.push(`race: ${raced.paras} text paragraphs on ${raced.title} after leaving pm.plan early`);
    if (errs.length) problems.push(`fallback and race: console errors ${errs.join('; ')}`);
    await ctx.close();
  }
} finally { await browser.close(); if (server.close) server.close(); }
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok   text introductions at 320 and 390 px, both languages; failed load keeps the blurb; leaving early is safe');
process.exit(0);
