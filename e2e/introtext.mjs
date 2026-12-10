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
const CASES = [['eng', 'eng.flow'], ['eng', 'eng.switchgear'], ['pm', 'pm.itproject'], ['pm', 'pm.measure'], ['eng', 'eng.machining']];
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
      if (!film) await page.locator('.module-intro-start').waitFor({ timeout: 5000 });
      const m = await page.evaluate(() => ({
        paras: document.querySelectorAll('.module-intro-p').length,
        film: !!document.querySelector('.module-intro:not(.module-intro-text)'),
        over: document.documentElement.scrollWidth - innerWidth,
      }));
      const tag = `${id} ${lang} ${width}`;
      if (film) { if (m.paras) problems.push(`${tag}: text paragraphs on a film module`); if (!m.film) problems.push(`${tag}: kept film not shown`); }
      else if (m.paras !== 3) problems.push(`${tag}: ${m.paras} paragraphs, want 3`);
      if (m.over > 0) problems.push(`${tag}: sideways scroll ${m.over}px`);
      if (width === 320 && id === 'eng.flow') await page.screenshot({ path: `${out}/${id}-${lang}-${width}.png` });
    }
    if (errs.length) problems.push(`${lang} ${width}: console errors ${errs.join('; ')}`);
    await ctx.close();
  }
} finally { await browser.close(); if (server.close) server.close(); }
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok   text introductions at 320 and 390 px, both languages');
process.exit(0);
