// The DMAIC phase pill on the module screen ("Measure · Meten") at phone widths: the pill sits inside the
// viewport, on one line or wrapped inside the header, and the screen has no sideways scroll, in both languages.
// Run: node e2e/phasepill.mjs [outDir]   (free port, see e2e/serve.mjs)
import { startServer } from './serve.mjs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out-phasepill';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await chromium.launch();
const problems = [];
const MODULES = ['pm.approach', 'pm.intake', 'pm.measure', 'pm.analyse', 'pm.plan', 'pm.run', 'pm.close', 'pm.formats'];
try {
  for (const lang of ['nl', 'en']) for (const width of [320, 360, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
    await ctx.addInitScript((l) => {
      localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, settings: { lang: l }, ui: { subject: 'pm' } }));
    }, lang);
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    for (const id of MODULES) {
      await page.evaluate((m) => window.__app.go('module', { subject: 'pm', moduleId: m }), id);
      await page.locator('.module-screen-title').waitFor();
      const m = await page.evaluate(() => {
        const pill = document.querySelector('.module-phase');
        const head = document.querySelector('.module-head').getBoundingClientRect();
        const r = pill && pill.getBoundingClientRect();
        return { text: pill && pill.textContent, left: r && r.left, right: r && r.right, headR: head.right, over: document.documentElement.scrollWidth - innerWidth, lines: r ? Math.round(r.height / parseFloat(getComputedStyle(pill).lineHeight)) : 0 };
      });
      const tag = `${id} ${lang} ${width}`;
      if (!m.text) problems.push(`${tag}: no phase pill`);
      else if (m.left < 0 || m.right > m.headR + 0.5) problems.push(`${tag}: pill ${m.left}..${m.right} outside the header (right ${m.headR})`);
      if (m.over > 0) problems.push(`${tag}: ${m.over}px sideways scroll`);
      console.log(`${tag}: "${m.text}" ${m.lines} line(s), scroll ${m.over}`);
      if (width === 320 && ['pm.measure', 'pm.formats'].includes(id)) await page.screenshot({ path: `${out}/${id}-${lang}-${width}.png` });
    }
    if (errs.length) problems.push(`${lang} ${width}: page errors ${errs.join('; ')}`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.stop();
}
if (problems.length) { console.log(`\nFAIL (${problems.length}):\n${problems.join('\n')}`); process.exit(1); }
console.log('\nphasepill ok');
