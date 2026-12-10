# Micro lessons: design (10 Dec 2026)

Status: design for review. Queue item 2 of `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md`. No app code or content changes in this commit. Built on `claude/improvisation-practice-game-voon91` at 14a56f0.

Sources read: `CLAUDE.md`; the live plan (Queue 0 and 2, "New priorities (Merijn, 6 Dec)"); `src/core/course.js`, `src/ui/lesson.js`, `src/ui/quiz.js`, `src/ui/coursehome.js`, `src/ui/pathmap.js`, `src/ui/modulescreen.js`, `src/ui/flairui.js`, `src/core/sync.js`, `src/core/syncer.js`, `src/core/storage.js`, `src/core/xp.js`, `src/core/flair.js`, `src/core/testrules.js`, `src/core/sound.js`, `src/core/questionkinds.js`, `src/content/courses/index.js`, `validate.js`, `validatebank.js`, `pm/intake.*.js`, `eng/gridbasics.*.js`, `tests/progresskeep.test.js` and the `tests/fixtures/v13-*-recall-keys.json` pins, and the diff of `origin/claude/dmaic-backup` against its merge base.

## 0. Decisions already taken

Merijn, 6 and 7 Dec (binding):

- Each lesson is split where it breaks naturally into 3 to 8 micro lessons. The writer picks the number per lesson.
- XP is given per micro lesson. A lesson, and so its level, is done only when all its micro lessons are done.
- Progress is saved on the device and through cloud sync. A learner who was at micro lesson 7 never starts again at 1.
- Existing progress stays valid. A lesson already passed counts as all its micro lessons done. A progress-keep test proves this.
- The four levels (Basis, Werkkennis, Gevorderd, Expert) stay. Each level still teaches something the level below does not.
- Question kinds come along. A split lesson gets a mix of the kinds the banks use (best, all, gap, order, match; num only within the calculation rule). Tap answers come first, and a gap takes one short word.
- Engineering lessons have no advanced calculations. When a lesson is split, its calculations are removed or turned into explanation.

Merijn, 10 Dec (multiple choice, binding):

- **D1 XP.** The lesson's XP is split across its micro lessons, plus a small bonus when the whole lesson is done. The total stays about what a lesson gives today.
- **D2 Finish moment.** A little more festive than the usual calm style, like a reel: a short animation, with a sound if the learner wants one. It lasts well under 2 seconds, can be skipped, and respects `prefers-reduced-motion`. The sound follows the existing celebration-sound setting (`settings.cheer`, off by default).
- **D3 Pilot module.** `eng.gridbasics` (Het elektriciteitsnet), the module Merijn is working through now. Its practice-test bank was just rewritten and is left alone. The pilot also applies the lesson calculation rule and the question-kind mix.
- **D4 (context only, outside this design).** Gold stays tied to the final test. For a module without a bank, the medal says the test is coming.

Section 8 asks only about points that are still open after these.

## 1. The content shape

### 1.1 What a split lesson looks like

A lesson keeps its id and every field at lesson level that hangs on that id. The `teach` blocks and the `example` move into a new `parts` array. Questions stay in flat lists at lesson level, because their position is their id (`#r<n>`). A part names its questions with `ask`.

```js
{
  id: 'eng.gridbasics.basics',            // unchanged: progress, reviews, medals, openers and plans hang on it
  gist: 'Power is voltage × current …',  // the kernzin, unchanged
  film: 'eng.gridbasics.load',            // lesson level as today (manifest, VTT, SHELL, textfirst and film tests unchanged)
  title: 'Volts, amps, watts and kWh',
  pre: [ … ],                             // 1–2 guesses, shown at the start of part 1
  parts: [
    { id: 'push',  title: 'Push, flow and power',
      teach: ['Voltage is the electrical push … power = voltage × current. …'],
      ask: ['r3', 'c0'] },
    { id: 'kwh',   title: 'kW is not kWh',
      teach: ['Energy is power × time … the grid is built for kW …'],
      ask: ['r0', 'r4'] },
    { id: 'ac',    title: 'Why the grid uses AC',
      teach: ['The grid uses alternating current …'],
      ask: ['r5'] },
    { id: 'phases', title: 'Three phases',
      teach: ['Most of the grid is three-phase …'],
      pictures: [{ id: 'eng.gridbasics.phases', alt: '…' }],
      ask: ['r2', 'c1'] },
    { id: 'connection', title: 'What 3 × 25 A means',
      teach: ['A common Dutch house connection is 3 × 25 A …'],
      ask: ['r1'] },
    { id: 'peak',  title: 'The evening peak',
      example: { kind: 'worked', text: 'A family in Den Bosch …' },
      film: true,                          // the lesson film plays here; see 1.4
      ask: ['r6'] },
  ],
  said: '…',                               // shown at the end of the last part
  recall: [ … ],                           // spaced questions, '<lessonId>#r<n>', append-only
  practice: [ … ],                         // new: practice-only questions, '<lessonId>#c<n>', never spaced
  situation: { … }, sayIt: '…', terms: [ … ],
}
```

Part fields:

| Field | Required | Rule |
|---|---|---|
| `id` | yes | `^[a-z0-9]+$`, unique in the lesson, the same in en and nl. Never renamed or reused once live. |
| `title` | yes | At most 6 words. Shown on the part bar and the finish moment ("Next: Three phases"). |
| `teach` | yes, unless the part has `example` | 1 or 2 blocks, at most 90 words each (today's `MAX_BLOCK_WORDS`). |
| `example` | exactly one part per lesson | Today's example, unchanged: `worked` at levels 1–2, `faded` at levels 3–4. |
| `pictures` | optional | `[{ id, alt }]`, drawn after this part's teach (or after its example). At most `MAX_PICTURES` (2) per lesson, as today. |
| `film` | optional `true` | At most one part, and only when the lesson has `film`. |
| `ask` | yes | 1 to 3 refs: `r<n>` (recall) or `c<n>` (practice). |

A lesson that is not split yet has no `parts` and runs exactly as today. Both kinds of lesson live side by side for the whole rollout. Every function below branches on `lesson.parts` (or `meta.parts[lessonId]`).

### 1.2 Ids and what keeps working

| Id | Today | After the split |
|---|---|---|
| Lesson `'<moduleId>.<slug>'` | progress key | unchanged |
| Recall `'<lessonId>#r<n>'` | review key `lang|id`, bank `variant:` target, `meta.questions` count | unchanged. The list is **append-only**: pinned slots keep their position, kind and answer position; new questions take r4, r5 and up. |
| Pre `#p<n>`, term `#t<n>` | lesson quiz only | `#p` unchanged. Term questions are no longer generated in a split lesson (see 4.3). |
| Practice `#c<n>` | (new) | Practice in the lesson only. Never spaced, never in a test. |
| Part `'<partId>'` | (new) | Key inside the lesson record (`lessons[id].parts[partId]`), see 2.1. |
| Bank `#b<n>` | test only | unchanged |

This keeps reviews (`courseReviews`), medals and checks (per module, from `passed`), the kernzin (`gist`), films (`lesson.film`), level openers (`seenLevels`, `openerDue`), plans (`plans[].lessonId`), situations and say-it (lesson record) and bank variants (`variant: '<lesson>#r<n>'`, checked by `checkCopy` in `validatebank.js`) working with no migration.

### 1.3 The index carries the part ids

The course home and the module screen draw from the index alone, without loading lesson bodies (`topicsSection`, `pathModel`). To show "3/6" and to work out done-ness after a sync, the index gets the part ids next to `questions`:

```js
{ id: 'eng.gridbasics', …,
  questions: { 'eng.gridbasics.basics': 7, … },   // = recall.length, grows when recall is appended
  parts: { 'eng.gridbasics.basics': ['push', 'kwh', 'ac', 'phases', 'connection', 'peak'], … } }
```

Helpers in `src/content/courses/index.js`: `partsOf(meta, lessonId)` returns the list or `null` for an unsplit lesson, and `isSplit(meta, lessonId)`.

### 1.4 One normaliser, so old readers see the old fields

Several readers expect `lesson.teach`, `lesson.example` and `lesson.pictures[].after` (a block index). These are `lesson.js` (film "Lees mee" text), `questionlint.js` topic text, `testgen.js` lesson text, `validatebank.js` `lessonText` (the copy check) and `validate.js` `lessonText` (picture labels). If they were left alone, they would see an empty text without any error. So a pure `flatLesson(lesson)` in a new `src/core/micro.js` derives:

- `teach` = all parts' teach blocks in order;
- `example` = the one part's example;
- `pictures` = the parts' pictures with `after` set to the global block index (or `'example'`);
- `partOfBlock[i]` = the part index of block i, for the UI.

`loadModule` in `index.js` applies it, so every reader that goes through `loadModule` gets both `parts` and the flat fields. `validate.js` checks the raw `parts` first (section 5) and then runs today's checks on `flatLesson(l)`, with the teach-count rule replaced (5.1). Test: `tests/micro.test.js` "flatLesson gives teach, example and picture positions from the parts".

### 1.5 Films and pictures in a split lesson

- `lesson.film` keeps its id, so `films/manifest.json`, the VTTs, `textfirst.js`, SHELL and the film tests do not change. `part.film: true` says where it plays. A main film (`filmIsMain`) no longer replaces all the reading: it is the "watch" step of its own part, with its text as "Lees mee". A text-first film is offered at the start of that part.
- Film rule (6 Dec triage, and queue 10 of 8 Dec): a part shows a film only when the film is about that part's own point and motion makes it much clearer. A lesson that borrows another lesson's film loses it in the split and goes text-first, unless the triage keeps it with a reason. In the pilot this applies to `basics` (shows the `load` film), `levels` (`path`) and `roles` (`congestion`), see 6.1.
- Pictures (G1 kit) sit in the part whose structure they show. A part that needs a static structure gets a picture rather than a film. `eng.gridbasics` has no picture file yet; the pilot may add `src/content/courses/pictures/eng.gridbasics.js` (each picture listed in SHELL through the module file, as for `pm.intake`).

## 2. Progress and state

### 2.1 The new state shape

One new field inside the existing lesson record:

```js
state.courses.eng.lessons['eng.gridbasics.basics'] = {
  opened: 1765360000000,
  parts: {                      // new: partId -> first completion
    push: { ts: 1765360100000, ok: true },   // ok: every question right first time, without a hint
    kwh:  { ts: 1765360400000, ok: false },
  },
  // set once the last part is done, as today:
  read: …, passed: …, perfect: …, situation: { … }, sayIt: …,
}
```

Why inside the lesson record and not a subject-wide string list like `seenLevels`: about 44 modules × 16 lessons × up to 8 parts is about 5,600 keys. A capped, sorted union (as `sync.js` does for `seenLevels`) would cut real progress once the cap is reached, and `course.js` already warns about this. A per-lesson map has no cap and is bounded by the content. Worst case it adds about 150 KB of JSON to the localStorage value and to the Supabase `progress.state` row, well under the browser limit.

`passed` stays **the** done flag. All 15 or so readers (`levelsDone`, `topicRows`, `levelVisible`, `nextLesson`, `recommendedModule`, `breadthOrder` users, `medalFor`, `testOpen`, `prepQuestions`, `courseTodayPick`, `moduleMastery`, `openerDue`, the lesson rows in `coursehome.js`, `practicetest.js`) keep working unchanged. The new code only makes sure `passed` is set when the last part is done. That is the main safety choice of this design.

### 2.2 Functions (new or changed, all pure, in `src/core/course.js` unless named)

- `partDone(lessons, lessonId, partId)`: `!!(rec.passed || rec.parts?.[partId])`. A passed lesson counts every part as done, including parts added later.
- `partsDone(lessons, lessonId, partIds)`: the count, for "3/6".
- `nextPart(lessons, lessonId, partIds)`: the index of the first part not done, or `0` when the lesson is passed (a retake starts at the top).
- `applyPart(state, { subject, lessonId, partId, partIds, firstTry, sure, lang }, today, now)`:
  1. XP: `partXp(partIds.length, index)` the first time this part is done, else 0 (D1, 2.4).
  2. Streak and XP through a new `countPart(state, today, xp)`. It runs `reconcileStreak`, `creditXp` and `updateStreak` but does not add to `days[today]`, so `days` keeps meaning "rounds" (see 2.4).
  3. Spaced recall for that part's `#r` answers, with the same rules as `applyLesson` today (a hit before it is due does not climb a box).
  4. `parts[partId] = { ts: min(old, now), ok: old.ok || isPerfect(firstTry, sure) }`.
  5. When every id in `partIds` is now done and the lesson was not passed: it calls today's completion path (`completeLesson`, split out of `applyLesson`). That sets `read`, `passed`, and `perfect` when every part is `ok`, logs the `lesson` session, counts the round (`countRound`, so `days` +1) with the bonus XP, and runs `awardFlair`. It returns `{ state, xp, partXp, bonusXp, lessonDone, medals, titles, goalReached }`.
- `applyLesson` stays for unsplit lessons, unchanged.
- `settleParts(state, modules)`: for every split lesson that is not passed but has all its index part ids in `parts`, it sets `passed = read = max(part ts)` and `perfect` when all parts are `ok`, with no XP. This covers two devices that each did half a lesson. It is called in `afterSync` (`src/core/flair.js`) before `awardFlair`, and in `load()` after cleaning, so medals and unlocks follow at once.
- `lastTouched(p)` also counts the latest part ts, so `resumeLesson`, `nextLesson` and the Today card see a lesson he left halfway as the one to resume.
- `openerDue` also treats "any part done" as "been at this level", so the opener never pops up again before part 4.

### 2.3 Migrating old state

There is nothing to rewrite. Migration is lazy and comes from 2.2:

- A passed lesson: `partDone` is true for every part, so it shows 6/6, gives no XP when retaken, and its level, medal and tests are unchanged.
- A lesson opened but not passed under the old version: it has no `parts`, so it starts at part 1. The old app never saved a position inside a lesson, so nothing is lost.
- A passed lesson that gains a part later stays passed.
- A part id dropped from content: its entry is ignored, never deleted, and never reused (pinned in 5.3).
- `load()` in `storage.js`: `lessons` is kept as is today. A new `cleanLessonParts(rec)` drops malformed `parts` entries (not an object, `ts` not a finite number, `ok` not a boolean).

Progress-keep test, new in `tests/progresskeep.test.js`:

- "v19: a lesson passed before the split counts as every micro lesson done". It loads a v18 state (fixture `tests/fixtures/v18-state-before-micro.json`: `eng.gridbasics.basics` passed and perfect, `eng.gridbasics.load` opened only, reviews for `basics#r0..r3`, a bronze medal on `eng.gridbasics`, a topic test record) against an index where both lessons are split. It asserts: `partsDone` = all for `basics` and 0 for `load`; `nextPart(load) = 0`; `levelsDone`, `topicRows`, `medalFor`, `testOpen`, `moduleMastery` and `nextCourseLesson` give exactly what they gave before the split; replaying `basics` gives 0 XP; the reviews for `basics#r0..r3` are untouched.

### 2.4 XP (D1)

Today a lesson gives `LESSON_XP = 20` the first time it is passed, and a situation gives 10. New constants in `course.js`:

```js
export const LESSON_BONUS_XP = 5;                    // when the whole lesson is done
export const PARTS_XP = LESSON_XP - LESSON_BONUS_XP; // 15, shared by the parts
export const partXp = (n, i) => Math.floor(PARTS_XP / n) + (i < PARTS_XP % n ? 1 : 0);
```

| Parts | XP per part | Bonus | Lesson total |
|---|---|---|---|
| 3 | 5, 5, 5 | 5 | 20 |
| 4 | 4, 4, 4, 3 | 5 | 20 |
| 6 | 3, 3, 3, 2, 2, 2 | 5 | 20 |
| 8 | 2 ×7, 1 | 5 | 20 |

The total is exactly today's 20, so daily goals (20 / 30 / 50 in `xp.js`), titles and the weekly numbers keep their meaning, and old and new lessons are worth the same. The bonus only comes from `applyPart` completing the lesson. A lesson completed by `settleParts` after a sync gets no bonus: the parts' XP was already counted on each device, and inventing XP during a merge is worse than missing 5. Order (an index rule), not `ts`, decides which parts get the extra point, so the per-part XP is the same on every device.

Rounds and streak: one micro lesson keeps the streak alive (quick wins), but `days[today]`, the "rounds" counter read by the strip in `courseSummary`, weekly and quests, only goes up when a whole lesson is done, as today. That keeps quests like "do 2 rounds" from becoming 2 micro lessons.

### 2.5 Sync merge rule

In `src/core/sync.js`, `mergeLesson` gains:

```js
const pa = isObj(a.parts) ? a.parts : null, pb = isObj(b.parts) ? b.parts : null;
if (pa || pb) out.parts = perKey(cleanParts(pa), cleanParts(pb),
  (x, y) => ({ ts: Math.min(x.ts, y.ts), ok: !!(x.ok || y.ok) }));
```

This is a union by part id: a part done on either device stays done, it keeps its earliest ts, and `ok` if it was perfect anywhere. It is commutative and idempotent (tested). `clean(r)` filters the remote `parts` the same way. `passed`, `read` and `perfect` keep their min rule, and `settleParts` then completes lessons whose halves came from two devices.

XP keeps today's merge, `max(local, remote)`, which is not additive. Two devices that each earn part XP offline keep only the larger total. This is not new (it holds for whole lessons today). It is listed as a risk in section 7, not changed here.

### 2.6 Done-ness rules

| Thing | Done when | Code |
|---|---|---|
| Micro lesson | its questions are answered (the quiz loop runs until each is right once, as today) | `applyPart` |
| Lesson | every part in `meta.parts[id]` is done; then `passed` is set | `applyPart`, `settleParts` |
| Level (topic stop) | its lesson is passed | unchanged (`levelState`) |
| Next level visible | the level before it is passed | unchanged (`levelVisible`) |
| Bronze | every lesson passed | unchanged (`medalFor`) |
| Silver | bronze and `perfect` on ceil(75%) of the lessons; a split lesson is perfect when every part was `ok` | `perfect` set in `completeLesson` |
| Gold | silver and final test ≥ 90% or a perfect module check (D4 does not change this) | unchanged |
| Topic and level tests open | as today, from `passed` | unchanged (`testOpen`) |
| Situation, say-it, plan, explain-back | offered on the lesson finish card after the last part; Today picks them once passed | unchanged |
| Owned (`levelState`, `moduleMastery`) | every `#r` of the lesson at box ≥ 4; recall grows from 4 to 4–8, see Q2 | unchanged code |

## 3. The UI

### 3.1 Inside a lesson (`src/ui/lesson.js`)

A split lesson runs `runParts(lesson, …)` next to the current `run`. The flow:

1. **The part bar.** Instead of "Raden · Lezen · Voorbeeld · Check" there is a row of N short segments at the top, filled for done parts, with the current one marked. A done segment is a button back to that part (review, no XP). The bar is labelled ("Microles 4 van 6: Drie fases"). It is `partBar(t, parts, doneSet, current, onJump)`, which replaces `stepIndicator` for split lessons. The level line ("Het net · Basis") stays above it.
2. **Part 1 only**: the level opener when due (unchanged), then the guess (`pre`).
3. **Read**: the part's 1 or 2 blocks, its picture, its film step or film button, and the example when the part has one. A single "Verder" button: one screen per block on a phone, as today.
4. **Check**: `renderQuiz` with `partQuiz(lesson, i, …)` (4.3). The loop until each question is right once, the hint and the review screen stay as they are.
5. **Finish moment** (3.3), then the next part, or the lesson finish card after the last.

Opening a lesson goes straight to `nextPart(...)`. He never re-reads parts he has done unless he taps a segment. Leaving mid-part loses only that part's unsaved answers. Parts are one to three minutes long, so the part is the save point. No position inside a part is stored, which also keeps the synced state small.

### 3.2 Where micro progress shows

- **Module screen and course home path** (`pathModel` in `pathmap.js`, `topicPath`): a todo stop with progress gets `partial: { done: 3, total: 6 }`. It is drawn as a thin ring arc around the stop with "3/6" under the level label, class `s-partial`, and the aria label adds `t('partsDone', 3, 6)`. A stop with no progress or a passed stop looks as today.
- **Lesson rows** (non-topic modules, `coursehome.js`): "3/6" at the end of the row.
- **The Today card / "Je volgende stap"** (`todayCard` in `coursehome.js`, from `courseTodayPick`): `resumeLesson` already returns a lesson he opened and did not pass. The pick gets `part: { index: 3, total: 6, title }`, and the why line reads "Verder waar je was · Microles 4 van 6 · Drie fases". The go button opens the lesson at that part. The pick for a fresh lesson adds "6 microlessen" so he knows they are short.
- **Module count** "5/24 levels" stays lessons. Micro counts are not added there; they would turn the meta line into noise.

All of this comes from the index (`meta.parts`) and the state, with no module load, as the course home needs.

### 3.3 The finish moment per micro lesson (D2)

After the last question of a part, the card is replaced by a short finish moment, `partFinish(app, res, next)` in a new `src/ui/partfinish.js`:

- **What it shows**: the part bar's current segment fills with a quick sweep. A check mark pops into a ring that grows from the previous count to the new one ("4/6"). "+3 XP" rises and fades. One line, "Microles klaar", with the next title under it ("Volgende: Wat 3 × 25 A betekent").
- **Timing**: 900 ms in total (sweep 250 ms, pop 300 ms with a slight overshoot, XP rise 600 ms overlapping). Well under 2 s.
- **Skippable**: a tap anywhere, Enter or Space ends the animation at once and shows the final state. The buttons are live from the first frame: **Volgende microles** (primary) and **Later** (ghost, back to where he came from via `exitTarget`). See Q3 for whether it moves on by itself.
- **Reduced motion**: the global rule in `styles.css` (`@media (prefers-reduced-motion: reduce) { * { animation: none … } }`) already removes the CSS animation. `partFinish` also checks `matchMedia('(prefers-reduced-motion: reduce)')` and draws the final state at once, with no JS timers.
- **Sound**: a new short cue `part: [[660, 0.06], [990, 0.1]]` in `CUES` in `src/core/sound.js` (softer and shorter than `lesson`). It plays only when `cheerOn(settings)`, which is the existing celebration-sound setting: `settings.cheer === true` (off by default, the "cheer" toggle in Settings) and the main sound not muted (`settings.sound !== false`). There is no new setting.
- **Screen reader**: one polite live line, "Microles 4 van 6 klaar, plus 3 XP". The animation is `aria-hidden`.
- **Daily goal**: when this part reaches the daily goal, the goal ring from `celebration()` shows in the same moment (same 900 ms). Medals and titles only come at the lesson end.

After the **last** part, the existing lesson finish card follows (`done(res)` with `celebration()`, plan card, guess review, explain-back, situation, say-it, next level). It shows "+2 XP · +5 bonus" and keeps today's bigger celebration and `lesson` cue. The micro moment is the small win; the lesson card stays the big one.

### 3.4 Phone first

- One column at 360 px. The part bar has 3 to 8 segments of at least 24 px tap height. With 8 parts on a 320 px screen the segments are 32 px wide with 4 px gaps, which fits inside the 16 px gutters.
- Each read screen is one block of at most 90 words, so a phone shows it without scrolling in most cases.
- Question kinds (4.2): order at most 5 items and match at most 4 pairs, the sizes that fit a phone without scrolling in `quizkinds.js`. A gap uses its word bank (`choices`) where it can, so the keyboard rarely opens.
- The finish moment buttons sit low on the screen within thumb reach, as the existing `btn-big`.
- The e2e smoke (`e2e/smoke.mjs`, mobile viewport) runs the pilot lesson: part bar, resume after reload, finish moment skip, reduced motion.

## 4. The mix of question kinds

### 4.1 Recall and practice

- `recall` (spaced): 4 to 8 per split lesson (today 3 to 5). Every part asks at least one recall question, so every part feeds the review queue. Pinned slots r0 to r3 keep their kind and answer position. New slots use any kind within 4.2.
- `practice` (`#c<n>`): 0 to 6 per lesson. These are checks inside the part that are not worth spacing, such as a warm-up or a second angle on the same point. They are never scheduled, never in `prepQuestions`, and never in a test. The validator's copy rule covers them (5.1), so they cannot leak into a bank.

### 4.2 Kinds per micro lesson

| Part's point | Preferred kind |
|---|---|
| A concept or a distinction (kW vs kWh) | `mc` or `best` (best when two answers are defensible) |
| A sequence (a fault from detection to repair, the levels from 380 kV to the socket) | `order`, 3 to 5 items |
| Vocabulary, or roles to tasks (TenneT, DSO, supplier, ACM) | `match`, 3 or 4 pairs; this replaces the generated term questions |
| "Which of these apply" (what limits a connection) | `all`, with the number of right answers varied (the existing `checkSelectAllSpread`) |
| One key word (the unit, the name of the role) | `gap`, one word, with a word bank where possible; at most 1 per lesson |
| A basic one-step number | `num`, only within the calculation rule (5.2) |

Per lesson the rules are: at least 3 different kinds across recall and practice; at least 2 questions of `all`, `order`, `match` or `gap`; at least 80% tap answers (everything except `gap` and `num`). The writer chooses per part from the table. The validator checks only the lesson totals, so a part with one plain mc stays possible.

### 4.3 The questions of one part (`partQuiz`)

`partQuiz(lesson, i, { earlier, guesses })` in `course.js`, next to `lessonQuiz`:

- the part's `ask` refs resolved to `{ …q, id: '<lessonId>#r<n>' }` or `#c<n>`, in the written order;
- **last part only**: the guess-back (`#p`, as today) and one recall question from the level below in the same topic (`earlier`, nearest first), which keeps today's interleaving;
- no generated term questions. A `match` question covers the terms.

Unsplit lessons keep `lessonQuiz` unchanged.

### 4.4 How the review queue treats them

- Only `#r` ids are scheduled (the `startsWith(lessonId + '#r')` filter in `applyLesson` moves into `applyPart` unchanged). `#c`, `#p` and `#t` never enter `courseReviews`.
- `questionById` already resolves `#r` from `lesson.recall`, and `due.js` renders through `renderQuiz`, which already draws every kind (`quizkinds.js`, as the practice test uses). Nothing changes in `coursereview.js`.
- Judging stays in `questionkinds.js`: select-all counts only when fully right (`SELECT_ALL_PROGRESS = 'full'`), order and match only when fully right, and a gap accepts one typo from 6 letters on (`TYPO_MIN_LETTERS`). `sure` is still "no hint used", which feeds the box.
- The review load grows with recall (4 to up to 8 per lesson). The daily cap (`reviewCap`, 20 by default) and "Vandaag overslaan" already bound it. Q2 asks Merijn where the recall count should sit.
- `meta.questions` grows with the appended recall, so `moduleMastery`, `levelState`, `prepQuestions` and `applyQuestionId` see the new slots without code changes.

## 5. Validator rules (`src/content/courses/validate.js`)

### 5.1 New: `checkParts(l, meta, lang, errs, tier)`

It runs for every lesson with `parts`, before today's `checkLesson` on `flatLesson(l)`:

1. `parts` is an array of 3 to 8 parts.
2. Part ids match `^[a-z0-9]+$`, are unique, and equal `meta.parts[l.id]` in the same order. A lesson with `parts` must be in `meta.parts` and the other way round.
3. Each part has a `title` of at most 6 words, and 1 or 2 `teach` blocks of at most `MAX_BLOCK_WORDS` each. A part with `example` may have 0 teach blocks.
4. Exactly one part has `example` (kind by level, as today's rule). At most one part has `film: true`, and only when `l.film` is set. A lesson with `l.film` must have exactly one part with `film: true`, which keeps the film placement explicit.
5. Each part has an `ask` of 1 to 3 refs. Each ref resolves (`r<n>` < `recall.length`, `c<n>` < `practice.length`). Every recall and practice question is asked exactly once in the lesson. Every part asks at least one `r`.
6. `recall` has 4 to 8 questions and `practice` 0 to 6, with `meta.questions[l.id] === recall.length` (today's count rule, new range for split lessons).
7. Kinds mix (4.2): at least 3 kinds, at least 2 of `all`, `order`, `match` or `gap`, at least 80% tap answers, at most 1 `gap`. A gap answer is one word (no space) of at most 20 characters. `order` has at most 5 items and `match` at most 4 pairs.
8. Today's question checks (`checkQuestion`), en/nl parity (`checkKindParity`), select-all spread, `pre` 1–2, terms 2–6, situation and pushback, and "no < or >" all also cover `practice`. Part ids, the order of the parts, `ask` and `film: true` must be the same in en and nl (`validateModule` parity loop).
9. Today's "needs 3–5 teach blocks" is replaced, for split lessons, by rule 3 plus a total of 3 to 12 blocks.

`questionlint.js` `lintModule` and the lint ratchet `tests/fixtures/v18-lint-baseline.json` cover `practice` too: new questions start clean, and the ratchet never grows.

`validatebank.js` `lessonQuestions` adds `practice` (`#c`). A bank item that copies a practice question is a `copy:` error, as for recall. Writers must not lift bank items into lessons: the copy check runs both ways because it compares the bank stem with every lesson stem.

### 5.2 Calculations in Engineering lessons

`calcItems` (already exported from `validatebank.js`: kind `num`, or a gap with a number as answer) counted over `pre`, `recall` and `practice` of each `eng.*` lesson:

- a split Engineering lesson has at most `MAX_LESSON_CALC` calculation items (proposal: 1, see Q1), and a split Engineering module at most `MAX_MODULE_CALC` (proposal: 4);
- teach text has no worked multi-step arithmetic. A machine cannot judge this, so it goes on the review checklist (6.2), not into the validator;
- Projects (`pm.*`) is exempt, as for banks; simple project-lead sums stay;
- a ratchet `tests/fixtures/lesson-calc-pending.json` lists the unsplit Engineering lessons over the cap today. It only shrinks, and a split lesson may never be on it;
- a recall slot that a bank `variant:` points at must stay numeric. `checkCopy` already fails with "has no number to change" otherwise. In the pilot that is `eng.gridbasics.roles#r0` and `eng.gridbasics.balance#r2`, both basic one-step sums, so the bank needs no change (D3).

### 5.3 Progress-keep pins (`tests/progresskeep.test.js`)

- `assertKept` changes from "recall count equal" to: the index count and the recall length are **at least** the pinned count, and pinned slots 0..n−1 keep their kind and answer position as now. Appended slots are free.
- A pinned `num` slot whose calculation goes (5.2) may become `mc` or `best` only when listed in a new `tests/fixtures/micro-retyped-slots.json` (`{ "eng.gridbasics.basics#r1": "17.3 kVA multi-step sum, now: what limits a 3 × 25 A connection" }`). The review box carries over, because the slot asks about the same concept. The list may only grow during the split of that lesson, and each entry needs a reason.
- New `tests/fixtures/micro-parts-pins.json`: once a split lesson is live, its part ids are pinned (append only; a removed id stays as a tombstone in the pin so it is never reused). Test: "v19: live micro lessons keep their part ids".

## 6. Rollout

### 6.1 Pilot: `eng.gridbasics` (D3)

Why it works as a pilot besides being Merijn's choice: it is a Basis-level module (track grid, level 1) he is doing now, so he sees the result in his own route. It has the hardest calculation case (17 numeric recall questions in 16 lessons) and three borrowed films, so it tests every rule at once. Nothing open touches its lesson files: the last change was the kernzin review fa503e0, merged; the bank branches change only `banks/`; the DMAIC branch touches only Projects.

Calculations in `eng.gridbasics` today (recall), sorted by the rule:

| Kind | Questions | What happens |
|---|---|---|
| Advanced or multi-step | basics r1 (17.3 kVA), load r0 (300 kW), voltage r0 (10 V drop), levels r0 (0.25 loss factor), backbone (1,839 A with √3), contract (116 kW), scarcity (1 MW) | turned into explanation questions (what limits it, which way it moves, what you ask the engineer); the pinned ones (basics r1, load r0, levels r0) through `micro-retyped-slots.json` |
| Basic one-step | basics r0 (24 kWh), path r0 (200 homes), roles r0 (25 min, bank variant), congestion r0 (1.7%), balance (700 GWh, bank variant), profile ×2, regulation, options, transition | keep at most 4 for the module (proposal: roles r0 and balance because the bank needs them, plus basics r0 and path r0, which are pinned and the clearest); the rest become explanation questions. Pinned congestion r0 goes in `micro-retyped-slots.json` |
| Teach text with worked sums (basics block 5, voltage, backbone) | | the number stays as a fact ("about 17 kVA"); the derivation goes |

Films in the pilot (6 Dec triage plus queue 10): `load` and `congestion` keep their own film, each in the part that shows the curve or the filling grid. `basics`, `levels` and `roles` borrow a film and lose it in the split unless Merijn keeps it in the queue-10 list. `path` has no manifest entry (the triage notes "no manifest entry"), so it stays text-first until it is rendered after its flow check (queue 10). None of these changes touches the film files.

Pilot steps:

1. **Build** (`sonnet`, one worktree, test first): `src/core/micro.js` (`flatLesson`), the `course.js` functions in 2.2 and 4.3, `sync.js` and `storage.js` (2.3, 2.5), `index.js` (`partsOf`, `loadModule` normalising), `lesson.js` `runParts`, `partBar`, `partfinish.js`, `pathmap.js` and `coursehome.js` (3.2), the `part` cue, i18n strings (nl and en), and the validator and progress-keep changes (section 5) with a fake split lesson in `tests/fixtures/micro-sample.js`, no real content. CSS for `.part-bar`, `.s-partial` and `.part-finish`. The feature needs no flag: with no split lesson in content, nothing changes for the learner.
2. **Review** (`opus`: storage, sync and shared code, section 7), then the integrator's checks and merge.
3. **Content, per topic** (4 lessons, en and nl, one writer run each): `sonnet` writer, then a `sonnet` review, with an `opus` review for the first topic (the first of a new pattern). Each writer brief lists, per lesson: the parts with titles, what each part teaches, the kinds per part, the recall and practice ids (pinned slots named), the calculation decisions from the table above, and the film placement. The proposal for the four levels per topic stays as it is: the split does not change what a level teaches.
4. **Merijn looks** at the pilot on his phone, then the rest starts. Bump `CACHE` once per push; no new SHELL entries unless a picture file is added.

### 6.2 Writer and review pattern per lesson

Writer (`sonnet`), per lesson:

1. Read the lesson in both languages, its pinned slots and the module's bank (to avoid copies).
2. Mark the natural breaks; each part teaches one point. Aim for 4 to 6 parts; 3 for a short lesson, up to 8 only when there are really 8 points.
3. Move the text into parts. Remove or explain calculations (Engineering). Keep every point the lesson teaches: nothing the old text explained may be dropped.
4. Append questions to reach 4–8 recall with the kinds mix. Rewrite no pinned slot except a listed retype.
5. Write both languages in the same run, with parity of ids, kinds and key positions.
6. Run `node src/content/courses/validate.js`, `npm test`, and `node --test tests/progresskeep.test.js`.

Review (`sonnet`; `opus` for the first topic of the pilot and for the first module of each subject), checklist:

- Does each part teach one clear point, and does the lesson still teach everything it taught?
- Does each level still teach something the one below does not (design addendum 3)?
- Is no part padding, and is no part a wall of text?
- Do the questions meet the question standard: no options that make no sense, the situation clear?
- Are the kinds right for each point, and is a gap really one word?
- Is there no advanced calculation in text or questions (Engineering)?
- Is no question a copy of a bank item?
- Is a film in a part only when it shows that part's point?
- Do en and nl agree?

### 6.3 Order after the pilot

1. **The rest of field "Energie en het net"**: switchgear, transformers, power, fluids, gridops (all have banks, Merijn's current field). gridplanning follows once its bank is written (queue 1).
2. **Projects road** (all have banks): plan, run, land, close, formats, scaled. Then **intake and approach once DMAIC is merged** (6.4). Then measure and analyse, which arrive with DMAIC.
3. **Engineering Basis-level modules** (flow, quality, process, mechanics, machining, itbasics), then levels 2 to 4.
4. **Projects people and portfolio modules** (stuck, lead, perform, negotiate, outside, portfolio, consult, agile, devops, itproject). `pm.perform` waits for Task 15 if that moves it into its own subject first, so it is not done twice.

Modules without a bank are split like the others. Their new practice questions must not be lifted into a later bank, which the copy check enforces.

Estimate: 26 + 18 modules, plus 2 from DMAIC, is about 46 modules and about 730 lessons. Per module that is 4 writer runs and 4 review runs (one per topic). The ledger shows content runs of 10 to 15 minutes and 120k to 250k tokens. That is about 360 agent runs after the pilot. At one agent at a time (CLAUDE.md) and 6 to 8 runs a working day, it is roughly 45 to 60 working days, alternated with the other queue items (bank writing, the UI task, Speaking, The World, as the 7 Dec "Afwisselen" rule says). The pilot (build, review, 16 lessons) is about 12 runs.

### 6.4 The open DMAIC branch and the film rules

- `origin/claude/dmaic-backup` (aea7b36) adds `pm.measure` and `pm.analyse`, rewrites `pm/approach.*`, `maps/pm.js`, `openers.pm.js`, the field films and `modulescreen.js` (a phase pill), and inserts index entries right after the `pm.intake` entry. It does not touch `pm/intake.*` or the intake bank.
- The pilot does not touch Projects at all, so there is no content conflict. The infrastructure build touches `modulescreen.js` only through `pathModel` (no change in that file is needed) and `index.js` only by adding the `partsOf` helpers at the bottom. The `parts` maps go into Engineering entries only, so the pilot merges cleanly with DMAIC in either order.
- Later, splitting `pm.intake` (Merijn's 6 Dec example) changes the `questions` line of the intake entry. That line is directly next to the DMAIC insertion, so git would report a conflict. Rule: intake and approach are split only after DMAIC is merged (queue 3). measure and analyse are written under the old shape on the DMAIC branch and are split afterwards like the others.
- Films: every split follows the 6 Dec triage and queue 10. A film is placed in the part whose point it shows; a borrowed film goes; a film that stays gets the flow check before any re-render. A split changes no film file, so no render is needed and SHELL is unchanged. The film tests that read `lesson.film` keep passing, because the id stays at lesson level.

## 7. Risks and the opus-review points

| Risk | What could happen | Guard |
|---|---|---|
| **Data loss in sync** (opus) | Part progress lost when two devices merge | `parts` is a per-key union with min ts (2.5). Tests in `tests/sync.test.js`: "parts merge is a union", "merge is commutative and idempotent with parts", "a malformed remote parts entry is dropped, local kept". |
| **Old app version on a second device** (opus) | A device on the old service-worker cache merges with `{ ...remote, ...local }` inside a lesson record. Its stale `parts` copy wins whole and is pushed back, which drops parts done elsewhere. | The new device still holds its own parts and restores them on its next sync (union). Loss only if the new device's storage is also wiped before then. `CACHE` is bumped so old clients update on their next load. Test: "a record pushed by an old client is healed by the next new-client merge". |
| **Half a lesson on each device** | Every part done, but `passed` is never set: the next level stays hidden | `settleParts` in `afterSync` and `load()`. Test: "settleParts completes a lesson whose parts came from two devices, with no XP". |
| **Storage size** (opus) | A bigger localStorage value and Supabase row | Bounded by content, about 150 KB worst case. `save()` already returns false on quota errors. Test: "a full Engineering parts record stays under 200 KB". |
| **Readers of `teach`, `example`, `pictures`** | Lint, copy check or testgen silently read an empty text | `flatLesson` in `loadModule` (1.4). Test: "every split lesson loaded via loadModule has teach, example and picture positions". |
| **Pinned recall slots** (opus) | Review keys point at a different question; bank variants break | Append-only, the retype list with reasons, pin tests (5.3). `checkCopy` keeps variant targets numeric. |
| **XP not additive across devices** | Offline part XP on two devices: only the larger total survives | Already true for lessons today. Left alone; a note for a later `xpDays`-based merge. |
| **Review load** | Recall goes from 4 to up to 8 per lesson | The daily cap and skip already exist. Q2. |
| **The lesson finish card feels lost** | Situation, say-it and plan were the end of every lesson; now they are the end of every 6 parts | The lesson finish card stays as it is, with the bonus. The Today card still offers situations and say-it once passed. |
| **Content drift** | A writer drops a point while splitting | Review checklist item 1, and a teach-word ratio check in the review brief (new total within ±25% of old, beyond that it needs a reason). |
| **Pace of rollout** | 360 agent runs | The order in 6.3 puts Merijn's own route first; mixed shapes are fully supported in the meantime. |

Opus review points for the build: `sync.js` `mergeLesson` and `clean`; `storage.js` `load` with `cleanLessonParts`; `settleParts` placement in `afterSync` (it must run before `awardFlair` and must never lower anything); `applyPart` idempotence (the same part twice gives no XP and no second session); the progress-keep relaxation (only the listed retypes); no change to `courseReviews` keys.

## 8. Test plan

New file `tests/micro.test.js` (node:test, pure):

- `flatLesson gives teach, example and picture positions from the parts`
- `partXp splits 15 over n parts and the lesson totals 20 with the bonus` (n = 3 to 8)
- `applyPart gives part XP once; a second run of the same part gives 0`
- `applyPart schedules only the part's #r answers; #c never enters courseReviews`
- `the last part sets passed, read and perfect (all ok) and gives the bonus once`
- `applyPart does not add to days until the lesson is done; the streak moves with the first part`
- `nextPart resumes at the first part not done; a passed lesson resumes at 0`
- `partDone is true for every part of a passed lesson, also a part added later`
- `settleParts completes a lesson whose parts came from two devices, with no XP`
- `resumeLesson and courseTodayPick resume a half-done split lesson, with its part index`
- `openerDue is false once any part of the lesson is done`
- `partQuiz: the part's asks in order; the last part adds the guess and one earlier-level recall; no term questions`
- `unsplit lessons run through applyLesson and lessonQuiz unchanged` (snapshot of today's results)

`tests/sync.test.js`: `parts merge is a union with earliest ts and ok from either`, `merge with parts is commutative and idempotent`, `a malformed remote parts entry is dropped`, `a record pushed by an old client is healed by the next new-client merge`.

`tests/storage.test.js`: `load keeps valid parts and drops malformed entries`, `load runs settleParts`, `a full Engineering parts record stays under 200 KB`.

`tests/progresskeep.test.js`: `v19: a lesson passed before the split counts as every micro lesson done` (fixture `v18-state-before-micro.json`), `v19: pinned slots keep kind and key, appended slots are free`, `v19: a pinned num slot may become mc or best only via micro-retyped-slots.json`, `v19: live micro lessons keep their part ids` (`micro-parts-pins.json`).

`tests/coursecontent.test.js` or a new `tests/validateparts.test.js` (each rule of 5.1 and 5.2 with a failing and a passing sample from `tests/fixtures/micro-sample.js`): 3 to 8 parts; ids and index equal; one example; film placement; each ref asked once; every part asks an `r`; recall 4–8; the kinds mix; at most one one-word gap; order ≤ 5, match ≤ 4; en/nl parity of parts; practice in the copy check; `MAX_LESSON_CALC` and `MAX_MODULE_CALC` in `eng.*`, `pm.*` exempt; the lesson calc ratchet only shrinks.

`tests/pathmap.test.js` and `tests/coursehome.test.js`: `a half-done split lesson shows a partial stop 3/6 with its aria label`, `the Today card names the part to resume`, `a passed split lesson shows as passed with no partial`.

`tests/lesson.test.js` (fakedom): `a split lesson opens at nextPart`, `the part bar marks done parts and jumps back without XP`, `the finish moment shows +XP and the next title, a tap skips it, reduced motion shows the end state at once`, `the part cue plays only when cheerOn`.

`tests/flair.test.js`: `silver counts a split lesson as perfect only when every part was ok`.

e2e smoke (`e2e/smoke.mjs`, mobile viewport): the pilot lesson end to end, reload mid-lesson resumes at the right part, the finish moment, the course-home stop 3/6.

Before every push, as always: `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh`.

## 9. Open questions for Merijn (multiple choice)

Only the points still open after his 10 Dec choices.

**Q1. How many calculation questions may an Engineering lesson keep?**
- A. None: every calculation in a lesson becomes explanation (bank variants that need a number move to new bank items).
- B. At most 1 basic one-step sum per lesson, and at most 4 per module. *(recommended: keeps the two pinned bank variants valid without touching the just-rewritten bank, and matches "weinig rekenvragen")*
- C. At most 1 basic one-step sum per topic (so at most 4 per module, never two in a row).

**Q2. How many questions per lesson come back in your reviews?**
- A. All new questions are spaced: up to 8 per lesson come back over the weeks.
- B. 4 to 8 come back (at least one per micro lesson); the rest are practice inside the lesson only. *(recommended: every micro lesson leaves something to remember, without doubling the daily reviews)*
- C. Keep it at 4 per lesson as today; every new question is practice only.

**Q3. What happens after a micro lesson's finish moment?**
- A. The next micro lesson starts by itself after about 2 seconds unless you tap "Later" (like a reel).
- B. You tap "Volgende microles" to go on; "Later" takes you back. *(recommended: a quick win should be a moment you can stop at, and on a phone an auto-start that you did not ask for feels pushy)*
- C. After each micro lesson you go back to the module screen, and the next one is the highlighted stop.

## Decisions on the open questions (integrator, 10 Dec, while Merijn was away; he may overrule)

- Q1: B. At most 1 basic one-step sum per Engineering lesson and 4 per module.
- Q2: B. 4 to 8 spaced questions per lesson, at least one per micro lesson; the rest are practice inside the lesson only.
- Q3: B. After the finish moment he taps "Volgende microles" to go on; "Later" takes him back. No auto-start.
