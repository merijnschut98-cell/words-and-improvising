# Unslop UI plan (11 Dec 2026)

Merijn asked for a UI/UX check of the app, with the unslop method, and a plan first. Nothing in the app is changed by this document.

Method: the unslop skill (audit, then direction), checked against the Vantage brand (`brand/tokens.css`, the vantage-design skill README), `tests/brand.test.js` and the design specs (v16 flair, v17 big picture, v18, micro lessons). Screens were served the way `e2e/smoke.mjs` does it (`e2e/serve.mjs`, seeded `spraakwater:v1` state, `window.__app.go`), and shot with Playwright at 360 and 390 px, light and dark, nl. 116 shots were looked at; 15 are kept in `unslop-shots/` (JPEG, all under 100 KB).

Note on the shots: they are full-page captures, so the fixed tab bar shows up halfway down long pages. That is the capture, not the app.

## 0. Verdict

**Light slop. Polish mode.** The app already has a real brand and tests that guard it: no gradients, no emoji, no exclamation marks, no pills, radii up to 10 px, earthy semantic colours, one accent (petrol), a fine-lined icon set. Nothing glows. So this plan keeps the palette, the three typefaces, the map, the isometric figures and Andon. The work is about hierarchy, density and consistency: too many equal-weight things per screen, too many type sizes and weights, too many uppercase labels, and a few places where the screen says two things at once.

## 1. Direction

- **Product.** A daily practice app for one professional who works among engineers and project people: a few minutes a day of speaking, engineering and project knowledge, on a phone.
- **Character.** Calm, exact, a little literary. (From the brand: "earned confidence, not hustle".)
- **World.** The factory floor seen from the office: andon lights, line maps, instrument panels, a beige notebook. This already sets the beige canvas, the deep green, the petrol light and the mono labels.
- **Moments.** Two per subject, no more: the isometric map on the subject home (the big picture), and the result moment (a passed level, a test score, the micro lesson finish) where Andon lights and the ring closes. Everything around them stays quiet.
- **Signature.** The lit andon segment. Petrol light in one place on a screen means "this is the one thing". Today it competes with petrol icons, petrol borders and petrol labels; the plan gives the light back its meaning.

What this means in practice: on every screen there is one next action, one moment, and quiet chrome. The accent marks the next step, the selection and the lit segment, and nothing else.

## 2. Findings, ranked by impact on the learner

Effort: S (under half a day for one agent), M (one agent session), L (more than one session). Risk lists what could break.

### F1. The speaking home is a long list with no shape
- **Screen:** Spreken home. `b-home-speak-390-light.jpg` (2288 px tall at 390).
- **What is wrong:** about 15 cards in at least six treatments: card with eyebrow and filled button; plain card; fold with chevron and mono subtitle; beige filled button with border ("Maar een minuut? Snelle ronde"); centered two-line button ("Komt er deze week iets aan? Oefen het hier"); row card with left icon ("Live gesprek"); a darker bordered card with a bold grey subtitle ("Terugluisteren"). Four mono section labels. The next round is clear at the top, but everything below has the same weight.
- **Why it matters:** on a phone the learner scrolls past things they cannot tell apart. Choice costs attention; the daily habit needs one obvious step and a short, sorted list of the rest.
- **Fix:** keep the order of sections. Use two card types only: an action card (title, one line, one button) and a row (icon, label, meta, chevron). "Vandaag" holds the next round and the lesson of today. "Oefenen" shows the modules as rows. "Uitdagen" and "Echt en terugkijken" become rows with one line each. The quick round becomes a row, not a third button style. The quests fold stays a fold.
- **Effort:** M. **Risk:** smoke steps that open `speakOpen` folds and click drills by text; `.band` selectors; `tests/desktoplayout.test.js` (two columns on desktop); `tests/layout.test.js`. No SHELL change.

### F2. The test result contradicts itself
- **Screen:** practice test done. `g05-test-done-celebration-390-light.jpg`, test intro `g02-test-intro-390-light.jpg`.
- **What is wrong:** the card says "Nog niet gehaald, 3 van 12 goed (25%)", and next to it a checked ring "30/30", a fully lit Andon, "+20 XP" in petrol and "Dagdoel gehaald". The daily goal moment wins over the test result. Also, the intro promised "16 vragen" and the test had 12 (`practicetest.js` shows `spec.size`, not the number of questions actually drawn).
- **Why it matters:** a learner who failed sees a celebration and does not know what happened. The 16/12 mismatch makes the test feel broken.
- **Fix:** the score leads: one large mono figure ("25%") with a thin bar that marks 80%, and "Nog niet gehaald" under it. The goal reached becomes one quiet line under the topic bars, with the small ring. Andon follows the result (middle segment, ochre, as the flair spec defines a miss) when the test is not passed; it celebrates only when it is. The intro uses the drawn count (or says "tot 16 vragen").
- **Effort:** S for the count, M for the result card. **Risk:** smoke "practice tests" step asserts `.test-done .guide .g-top.on` and one `.celebrate-big` after a run that answers at random (it usually fails), so the assertion must follow the decision in D2; `tests/flairui.test.js`, `tests/flair.test.js` (priority order: title, medal, goal, lesson).

### F3. Three equal buttons under every question
- **Screens:** lesson check, lesson read, test intro. `d05-lesson-quiz-390-light.jpg`, `d03-lesson-teach-390-light.jpg`.
- **What is wrong:** "Verder", "Hint" and "Terug" (or "Vorige vraag") are three full-width bordered boxes inside the card. Under a reading block, "Verder" and "Terug" are two full-width buttons. Back and hint look as heavy as the answer.
- **Why it matters:** on a 360 px phone the buttons push the options down and invite the wrong tap. The next step should be the only big target.
- **Fix:** one primary button full width. Hint and back sit in one row below it as quiet text buttons (accent-dark text, no border, at least 44 px tall). Same rule on test intro ("Terug naar de cursus" becomes quiet).
- **Effort:** S. **Risk:** smoke `onePrimary` checks stay green; selectors `.quiz-hint-btn`, `.quiz-back`, `.lesson-back` must keep their classes; `tests/a11y.test.js` (tap size, labels).

### F4. Too many type sizes and too much bold
- **Where:** `styles.css`. About 30 distinct font sizes (0.66rem, 0.7rem, 0.72rem, 0.75rem, 0.8rem, 0.85rem, 0.875rem, 0.9rem, 0.95rem, 1.05rem, 1.1rem, 1.15rem, 10.6px and more) next to a token scale of 12/14/16/18/22/28/36. Weights: 600 used 46 times, 650 three times, 700 twice. Question text, buttons and card titles are all semibold, so bold no longer marks anything. Visible in `d05-lesson-quiz-390-light.jpg` (question at 600) and `b-home-start-390-light.jpg` ("Begin vandaag" heavier than the heading).
- **Why it matters:** hierarchy comes from size and colour; when everything is semibold the eye has no place to start. Long Dutch questions in semibold read slower.
- **Fix:** map every size to the token scale (`--text-xs` to `--text-xl`); questions at 18 px weight 500; buttons 500; Fraunces headings stay 500 to 600. Drop 650 and 700. Exception: SVG text inside the map and figures, which have their own legibility rules (12 px floor).
- **Effort:** M (wide but mechanical). **Risk:** visual change everywhere; `tests/mapphone.test.js`, `tests/maplabels.test.js` (map font sizes, keep out of scope); line wraps that smoke checks at 320 (horizontal scroll checks in `e2e/micro.mjs`, `e2e/mapfit.mjs`).

### F5. Uppercase mono labels everywhere
- **Screens:** Engineering home (7 labels: JOUW VOLGENDE STAP, HET GROTE PLAATJE, five group folds), Voortgang (8), lesson stage tabs (RADEN, LEZEN, VOORBEELD, CHECK), micro finish (MICROLES KLAAR), test result (NOG NIET GEHAALD). `b-home-pm-390-light.jpg`, `h01-progress-390-light.jpg`.
- **What is wrong:** the brand keeps uppercase mono as "instrument panel texture, not a general casing rule". Here it has become the casing for section headings, fold titles, tabs and results. One card ("Opdrachten van vandaag") has two levels of it.
- **Why it matters:** uppercase is slower to read, and when every block has an eyebrow none of them signals anything. A test result in small caps is too quiet for the most important line.
- **Fix:** keep uppercase mono for at most one eyebrow per card and for data labels. Section headings and fold titles become Fraunces sentence case (like "Begin hier: het grote plaatje" already is). Stage tabs become sentence case Inter 14 px. Results are a sentence, not a label.
- **Effort:** S. **Risk:** Playwright `innerText` returns transformed text, so any smoke check that compares uppercase text may change; `hasText` is case-insensitive and stays fine. Brand test does not cover this.

### F6. The map is repeated by a list, and gets tiny at 360
- **Screens:** Engineering and Projecten home. `b-home-eng-360-dark.jpg`, `b-home-pm-390-light.jpg`.
- **What is wrong:** under the map, five folds repeat the five zone names with "0/64 klaar" bars. At 360 px the map labels render at about 10 px ("Kostprijs en investeringen", "Netplanning en de energietransitie"). The map is the moment of the screen and the most branded thing in the app; the list below dilutes it.
- **Why it matters:** the big picture is the reason the map exists. Duplicate navigation doubles the scroll; 10 px labels fail the app's own 12 px floor on most phones.
- **Fix:** keep the map as the one moment. Replace the five folds by one row "Alle modules als lijst" that opens the same list (for accessibility and for people who prefer a list). Show progress on the map itself (the v17 idea "knowledge on the map"), or as a small "3/16" per zone label. At 360 the phone layout sets a 12 px label floor (shorter labels or two columns per zone).
- **Effort:** M. **Risk:** `tests/mapphone.test.js`, `tests/maplabels.test.js`, `tests/mapdark.test.js`, `tests/engmap.test.js`, `e2e/mapfit.mjs`; smoke step "Projects home: the map is the first thing"; `tests/coursehome.test.js`.

### F7. The film step looks broken on a phone
- **Screen:** film lesson, Film step. `f02-film-video-390-light.jpg`.
- **What is wrong:** on purpose the video runs edge to edge (`margin: -33px`), but it sits inside a card, so it cuts the card in two and the card border stops at the video. Under "Lees mee" there is an empty white area of about 300 px with "Probeer het: tik, sleep..." at its foot (the interactive figure had not drawn after 3 s, with and without the service worker; check on a device whether it is lazy or failing).
- **Why it matters:** the film is a moment; a cut card and an empty box read as a fault.
- **Fix:** on phones the Film step has no card frame: the summary line, the full-bleed video, the tools and "Lees mee" sit directly on the canvas. The figure reserves its space with its poster or a quiet "Laden" line, and collapses if it cannot load.
- **Effort:** S (frame), S to M (figure, after the device check). **Risk:** `tests/film.test.js`, `tests/filmvideo.test.js`, `tests/figurephone.test.js`; smoke "films" steps (video, captions, Lees mee, fallback); offline fallback steps.

### F8. The module screen hides its next step
- **Screen:** module screen. `c-module-eng-flow-390-light.jpg`.
- **What is wrong:** three paragraphs of intro come before the path. The primary "Verder: Bottleneck en capaciteit · Basis" is the last thing on the page, after four locked test chips with dashed borders and "(op slot)". The level track shows "+2" and "+3" without saying what they count.
- **Why it matters:** a returning learner wants to continue; on a phone the button is 1.5 screens down.
- **Fix:** first intro paragraph visible, the rest behind "Lees meer". The continue button sits right under the intro. Locked tests become one muted line ("Oefentoetsen gaan open per niveau") until one opens. "+3" becomes "+3 niveaus".
- **Effort:** M. **Risk:** `e2e/introtext.mjs`, `e2e/phasepill.mjs`, smoke module-screen steps (path stops, `.path-test`, `button.test-chip` counts).

### F9. Icons are doubled, coloured and of many sizes
- **Screens:** start screen subject cards, subject homes. `b-home-start-390-light.jpg`.
- **What is wrong:** each subject card has an icon in the title (sized 1.15em of a Fraunces heading, so about 26 px) and another in the subtitle (about 16 px), both petrol. Icons in petrol appear on most cards, so petrol no longer marks the next step.
- **Fix:** one icon per row, fixed 18 px, 1.5 stroke as now, in the text colour of its role (muted or heading). Petrol only on the next step and the selection.
- **Effort:** S. **Risk:** none in tests found; check `tests/brand.test.js` contrast rule for icons (3:1 for lit marks) stays met.

### F10. Four kinds of secondary button
- **Screens:** welcome (`a03-welcome-choice-360-light.jpg`, "Ik kijk rond" tinted fill), lesson (outline "Terug"), speaking home (beige filled "Snelle ronde"), module (dashed locked chips).
- **Fix:** three variants only: primary (filled), secondary (hairline outline), quiet (text). Locked items are not buttons. Write them down in `styles.css` next to `.btn`.
- **Effort:** S. **Risk:** smoke selectors by class (`.btn-ghost`, `.btn-primary`), `onePrimary`.

### F11. Progress: empty charts, mixed number formats
- **Screen:** Voortgang. `h01-progress-390-light.jpg`, `h03-progress-empty-390-light.jpg`.
- **What is wrong:** empty charts show only a dashed line under an uppercase title. The four stat tiles clip "minuten gesproken" at 390. Numbers mix "2.5" with Dutch text (should be "2,5" in nl). Eight cards in a row, with a 20-row level list, make this the longest screen. (A "NaN" appeared only with test data that had no `wpm`; real rounds always have it, but a guard is cheap.)
- **Fix:** an empty chart says what will appear ("Na drie rondes zie je hier je lijn"). Tiles go 2 by 2 under 400 px. Numbers use `Intl.NumberFormat(lang)`. The level list folds after five rows.
- **Effort:** S to M. **Risk:** `tests/progress.test.js`, smoke "09-progress" (`.spark` must exist), number checks in `tests/i18n.test.js`.

### F12. Italic used as a label
- **Where:** English glosses under Dutch names ("Capacity and flow", module rows, `term-en`). Fraunces italic for quotes ("Wat engineers zeggen") is right; Inter italic for glosses is not.
- **Fix:** glosses upright, muted, 14 px, `lang="en"` kept.
- **Effort:** S. **Risk:** smoke checks `.term-en[lang="en"]` exists only.

### F13. Match questions break words at 360
- **Screen:** test question. `g03-test-question-360-light.jpg`.
- **What is wrong:** the right column is half width, so definitions hyphenate ("onderschat-ten", "on-der- en een bovengrens").
- **Fix:** columns 40/60, or under 380 px the right column below the left with the pairing kept by tap order. No hyphenation in options.
- **Effort:** S. **Risk:** smoke match helpers (`.match-col` first/last, `.match-item:not(.paired)`).

### F14. Andon introduces itself on every home
- **Screens:** all four homes in a first session. `b-home-speak-390-light.jpg`.
- **What is wrong:** "Ik ben Andon. Ik wijs je de weg." takes about 100 px above the fold on the start screen and again on each subject home until the learner leaves the homes.
- **Fix:** the introduction only on the start screen. On subject homes Andon speaks only when there is something to say (the goal line).
- **Effort:** S. **Risk:** `tests/guide.test.js`, smoke "flair" step (Andon in a review), `leaveAndonIntro`.

### F15. Spacing off the 4 px grid
- **Where:** `styles.css`: 10 px (90 times), 6 px (87), 14 px (29), 18 px (9) and single 5, 9, 11, 13, 15, 19, 21, 33 px values.
- **Fix:** 6 to 8 (or 4 in tight controls), 10 to 8 or 12, 14 to 12 or 16, 18 to 16 or 20; use the `--space-*` tokens. One padding per card type (16 on phone).
- **Effort:** M. **Risk:** visual shifts; horizontal scroll at 320 (`e2e/micro.mjs`, `e2e/mapfit.mjs`); the film full-bleed calc (-33 px = 16 + 1 + 16) must follow any card padding change.

### F16. Two width animations
- **Where:** progress bars use `transition: width`. **Fix:** `transform: scaleX` from the left. **Effort:** S. **Risk:** reduced-motion end state (already zeroed by tokens).

### Out of scope, seen in passing
- The OEE lesson check ("Beschikbaarheid 80%, performance 90%, kwaliteit 95%"; "400 minuten, 30 seconden per stuk, 600 goede stuks") has several multi-step calculations. The 7 Dec rule allows no advanced calculations in Engineering lessons. A content review, not a UI change.
- Dark theme holds up well: contrast is good, the petrol primary reads as the one bright thing.

## 3. Phased plan

Each phase is one build agent plus a review agent, on its own worktree, test first. Before every push: `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` (after the commit), and `node e2e/smoke.mjs`; plus `node e2e/micro.mjs` and `node e2e/mapfit.mjs`, which cover 320, 360 and 390. For phases that change the look, the review agent compares before/after shots at 360 and 390, light and dark. No new files go into SHELL unless named; bump `CACHE` once per push.

| Phase | Content | Findings | Effort | Build / review |
|---|---|---|---|---|
| 1. Quick wins | Test intro count; nl number format and NaN guard; empty chart line; secondary actions as a quiet row; three button variants; one icon per row at 18 px; glosses upright; width to scaleX | F2 (count), F3, F9, F10, F11 (part), F12, F16 | S to M | sonnet / sonnet |
| 2. Type and spacing | Sizes to the token scale, weights 400 to 600, uppercase labels reduced, spacing to 4 px | F4, F5, F15 | M | sonnet / opus (shared CSS) |
| 3. Result moments | Test result led by the score; Andon follows pass or miss; goal as a quiet line; same rules on lesson done and micro finish | F2 | M | sonnet / opus (flair kit) |
| 4. Speaking home | Two card types, sections kept, Andon intro only on start | F1, F14 | M | sonnet / sonnet |
| 5. Map homes and module screen | One list row under the map, progress on the map, 12 px floor at 360; module intro fold, continue button up, locked tests as a line | F6, F8 | M to L | sonnet / opus (map kit) |
| 6. Film and match | Film step without card on phones; figure placeholder after a device check; match layout at 360; progress tiles 2 by 2 | F7, F13, F11 (rest) | S to M | sonnet / sonnet |

Order: 1 and 2 first (they make every later screen cheaper to review). 3 to 6 can run in parallel on the Max plan, since they touch different UI modules, but all touch `styles.css`; merge them one at a time.

## 4. Decisions for Merijn

**D1. How far should this go?**
- A. Polish only: phases 1 and 2 (look the same, calmer and more consistent).
- B. Polish plus the result moments and the speaking home: phases 1 to 4. **(recommended)**
- C. All six phases.

**D2. A failed practice test that also reaches the daily goal: what does Andon do?**
- A. Andon shows the miss (middle segment, ochre); the goal is one quiet line with the small ring. **(recommended)**
- B. Andon celebrates the goal as now; the score is made larger above it.
- C. Two moments one after the other: first the score, then the goal.

**D3. The uppercase mono labels (the "instrument panel" look).**
- A. Keep, but at most one per card; headings and folds in sentence case. **(recommended)**
- B. Keep as now.
- C. Remove them everywhere except data labels.

**D4. The list of zones under the map on Engineering and Projecten.**
- A. Replace by one row "Alle modules als lijst" and show progress on the map. **(recommended)**
- B. Keep the list, collapsed into one fold.
- C. Keep as now.

**D5. Hint and back under a question.**
- A. Quiet text buttons in one row under "Verder". **(recommended)**
- B. Keep as bordered buttons, but smaller and side by side.
- C. Keep as now.

**D6. Andon's introduction.**
- A. Only on the start screen. **(recommended)**
- B. On every home in the first session, as now.

**D7. The film on a phone.**
- A. Edge to edge without a card around it. **(recommended)**
- B. Inside the card at card width (smaller video, captions a bit smaller).
- C. Keep as now.

## Shots kept

`unslop-shots/`: a03-welcome-choice-360-light, b-home-start-390-light, b-home-speak-390-light, b-home-pm-390-light, b-home-eng-360-dark, c-module-eng-flow-390-light, d03-lesson-teach-390-light, d05-lesson-quiz-390-light, e02-micro-finish-390-light, f02-film-video-390-light, g02-test-intro-390-light, g03-test-question-360-light, g05-test-done-celebration-390-light, h01-progress-390-light, h03-progress-empty-390-light.

The audit method is unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.

## Merijn's decisions (11 Dec)

D1 b (all 6 phases), D2 a, D3 a, D4 a, D5 a, D6 a, D7 a. Build starts only when Merijn says so.
