# Vantage Point: rules for every session

## Subagents: always pass a model

Every `Agent` call carries an explicit `model` (`haiku`, `sonnet`, `opus` or `fable`). Without it the subagent inherits the session model, which silently makes every task as expensive as the session. Evidence and sources: `docs/superpowers/plans/2026-11-14-model-routing.md`.

| Role | Model |
|---|---|
| Fetch, search, read, summarise, triage (read-only) | `haiku` |
| Mechanical single-file change with full text in the brief and a check that must pass | `haiku` |
| Build a film, build an app feature, content with a brief | `sonnet` |
| Render batch (render, guard, manifest and SHELL merges) | `sonnet` |
| Review of a film, a content piece or a feature | `sonnet` |
| Review that touches the film kit, shared code, sync or storage; the first film of a new pattern; security or data loss | `opus` |
| Design, architecture, plans, builder check, kit changes others depend on | `opus` |
| Final review of a whole branch | `opus` |
| A stuck round (third time the same item is sent back) | one tier above the model that got stuck |

- Pick by what happens when the agent is wrong, then by size and risk. Haiku never writes without a check that must pass.
- Fable is not used for subagents unless Merijn asks.
- Resuming with SendMessage has no model parameter; if the model matters, start a fresh agent with `model`.
- Agents at once: on the Max plan 3 to 4 agents at once (Merijn, 11 Dec, after six hit the 5-hour limit; earlier "several", 10 Dec), as long as they touch different files; on the Pro plan one at a time (Merijn, 4 Dec: the usage limit ran out too fast with three). Each agent works in its own worktree. When an agent stops on the limit, resume it with SendMessage instead of starting a fresh one, so it does not re-read everything.
- Safety net: `.claude/settings.json` sets `CLAUDE_CODE_SUBAGENT_MODEL=sonnet`, so a forgotten model falls back to Sonnet. It does not replace passing `model`.
- When an agent finishes, add one line to `docs/superpowers/plans/model-ledger.md` (date, task, model, tool uses, duration, tokens, outcome).

## Standing rules for this repo

- Work on branch `claude/improvisation-practice-game-voon91`; draft PR #1 is never merged.
- Test first. Every film or content piece gets a review agent before merge; render a film right after its review.
- Bump `CACHE` in `sw.js` once per push; every new page, VTT and poster is in the `SHELL` list (`tests/swshell.test.js`).
- Before every push: `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` (it checks HEAD, so commit first).
- No model names in commit message bodies.
- Never ask for or show secrets.
- Content: every topic has four levels (Basis, Werkkennis, Gevorderd, Expert) and each level teaches something the lower one does not. A new module's proposal lists what each level teaches per topic before anything is written. Definitions: design addendum 3 in `docs/superpowers/specs/2026-11-13-v17-big-picture-design.md`.
- Practice tests (Merijn, 6 Dec): no lesson question (recall, pre, term) ever appears in a practice test. A bank item may be a lesson question with every number changed (`variant:`), at most 20 percent; a new question is preferred. A module without a bank has no test. The validator enforces this; every new module gets a bank and a review.
- Calculations (Merijn, 7 Dec): Merijn is not an engineer but works among engineers. Engineering content teaches how things work and how to spar on problems, not how to calculate them: at most 2 basic one-step calculation items per Engineering bank, no advanced calculations in lessons. Projects keeps simple project-lead calculations.
- Open questions (Merijn, 8 Dec): most learners use a phone, so questions that need typed text are rare. Prefer tap answers (multiple choice, best, all, order, match); a gap takes one short word or number at most.
- Films (Merijn, 6 Dec): a film only where motion or a spatial picture makes it much clearer; otherwise text, with a picture where a static structure helps (`docs/superpowers/plans/2026-12-06-film-triage.md`).
- Micro lessons (Merijn, 6 Dec): once the design is live, every new or reworked lesson is split into 3 to 8 micro lessons, with XP per micro lesson and progress kept.
- Decisions for Merijn are asked as multiple choice. When the permission check refuses an agent's commit and its checks are green, the integrator commits it (Merijn, 4 Dec); the integrator always pushes, after the checks.
- The live plan and its queue: `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md`.
- Film length (Merijn, 14 Nov): a video is as long as its content needs. A minute, or even half a minute, is enough when that says it; do not pad a film to reach a length. Every film brief gives the length as "what the content needs", not a target to fill.
- Film rules and the integrator notes: `docs/superpowers/plans/2026-11-11-v16-notes.md`. Background plan: `docs/superpowers/plans/2026-11-13-v17-big-picture.md`.
