# Vantage Point Academy

A learning app for people who work among engineers and project teams: learn how the technology works, how to run a project from intake to close, and how to say it clearly under pressure. Dutch and English, made for the phone, works offline.

**Open the app:** https://merijnschut98-cell.github.io/words-and-improvising/ (install it from the browser menu: *Add to Home screen*).

## Three subjects

**Engineering.** How things work and how to spar with engineers about them, not how to calculate them. Basics (capacity and flow, quality, materials, maintenance, drawings, safety, pumps, motors, problem solving, SPC, reliability), discrete manufacturing (machining, joining, moulding, lines, cost), the electricity grid (the grid, transformers and cables, switchgear and protection, grid operations, grid planning) and IT/OT (IT basics, IT/OT on the shop floor, cybersecurity, data).

**Projects.** One project from start to end: approach, intake, measure, analyse, plan, workshops, execute, land, close, and when you get stuck. Plus leading people, performance management, negotiating, leading outside your field, programmes and governance, consulting, and agile (Scrum, SAFe, DevOps, IT projects).

**Speaking.** Improvised speaking in modules: what you say, how you say it (your voice), structures, conversation and listening, and speaking under pressure. Timed rounds with live counters for words per minute, fillers and pauses, and an optional 4-week programme.

## How you learn

- **Modules, topics and four levels.** Every topic has Basis, Werkkennis, Gevorderd and Expert, and each level teaches something the one below does not.
- **Micro lessons.** Each lesson is split into 3 to 8 short steps with XP per step; you can stop anywhere and pick up where you left off.
- **Clear text first.** Every explanation starts with why it matters (see `docs/superpowers/specs/2026-12-12-clarity-standard.md`). Short films only where motion or a spatial picture makes it much clearer.
- **Questions you tap.** Multiple choice, best answer, select all, order and match; typing is rare. Spaced reviews bring back what you are about to forget.
- **Practice tests** per module, from a separate question bank (never the lesson questions).

## Your data

Progress is stored on your device. Signing in (email link) syncs it between devices via Supabase. An optional Anthropic API key in Settings enables the AI coach in the speaking drills; the key stays on your device and is only sent to Anthropic.

## Develop

No build step. Plain ES modules, a service worker for offline use.

```bash
npm test                                   # unit tests (node --test)
node src/content/courses/validate.js       # content checks
npm run serve                              # http://localhost:8080
node e2e/smoke.mjs                         # Playwright end-to-end smoke test
node e2e/micro.mjs                         # micro lessons at phone widths
```

When you ship changes to cached files, bump `CACHE` in `sw.js`. Every file the app loads must be listed in the `SHELL` array in `sw.js` (a test enforces this). Content is in `src/content/courses/`; films are in `src/content/courses/films/` with the videos on Supabase Storage.

Design, plans and decisions: `docs/superpowers/`.
