# v18: Merijn's improvement points (18 Nov 2026 onwards), PRIORITY

Status (cleaned up 7 Dec): this file is the live plan. The queue below is the order of work; the sections after it are the decisions it comes from, oldest first.

## Queue (7 Dec)

After step 3, steps 4 to 7 alternate (Merijn, 7 Dec, "Afwisselen"): a few banks, then the UI task, a few banks, the Speaking design, a few banks, The World design, and so on; the banks keep running in between.

0. **Few calculations in Engineering** (Merijn, 7 Dec): "ik heb liever maar weinig rekenvragen. Mijn baan vraagt helemaal niet om kunnen rekenen... ik hoef niet te kunnen berekenen hoeveel gewicht er op een bepaald materiaal kan komen... Ik wil weten wat machining is en hoe het werkt, wellicht zelfs deels zodat ik kan meesparren met probleemoplossing, maar de uitwerking hoef ik niet te doen." Status 7 Dec: validator rule live with ratchet `tests/fixtures/bank-calc-pending.json`; gridbasics and gridops within the cap; still to rewrite: switchgear, transformers, power, fluids (then gridplanning, new under the cap). MC answers: **at most 2 calculation items per Engineering bank**, only basic one-step arithmetic (a percentage, a sum, a ratio); **Engineering only** (Projects keeps calculations that belong to a project lead, such as planning and budget, kept simple); **banks now, lessons later**. Steps: (a) a validator rule, test first, that counts calculation items (kind `num` and items whose answer needs a computation) per Engineering bank and fails above 2; (b) the five live Engineering banks (gridbasics, switchgear, transformers, power, fluids) are rewritten before gridplanning: calculation items become application questions for a non-engineer who works among engineers (what to ask, which explanation is right, what happens if, which option and why, what it means for planning, cost or customers), same topic and level; higher levels test judgement and trade-offs, not harder maths; one writer and one review per bank; (c) gridops is being fixed in its review; (d) lesson calculations are removed or turned into explanation when the lesson is split into micro lessons (queue 2), with the four levels still each teaching something new (what it is, what you do with it, what you decide, what a senior weighs).
1. **Practice-test banks for "Energie en het net"** (Merijn's rule, 6 Dec). Live: eng.gridbasics, eng.switchgear, eng.transformers, eng.power, eng.fluids, eng.gridops. Still to write: eng.gridplanning (after the calculation rewrites of step 0). One writer plus one review per module.
2. **Micro lessons** (6 Dec): opus design, one pilot module, Merijn looks, then the rest. **Question kinds come along** (Merijn, 7 Dec): the banks already use every kind (best, all, gap, order, match, num), but lesson questions are still multiple choice or best answer only (count 7 Dec: 46 best, 0 of the others). Every lesson that is split into micro lessons also gets a mix of kinds in its practice and recall questions, so this is done lesson by lesson with the split; the design names the mix per micro lesson.
3. **DMAIC live** (6 Dec): finish the pm.field.lifecycle render and the films' review on `claude/dmaic-backup`, merge the film-removal changes into it, then merge into main (DMAIC proposal section 10). The two DMAIC films get the flow check of step 10 before the render.
4. **Banks for the other modules**, under the same rule: 18 Engineering and 10 Projects modules still have no bank and so no practice test. Also rewrite the 4 Projects bank items on the copy list (`tests/fixtures/bank-copies-pending.json`: pm.close b4, pm.intake b42, pm.run b9, b19).
5. **Small UI task** (7 Dec points 1 and 2, plus the open points from the test-rule review): drop the doubled field list below "Ophalen"; "Your next step" directly below the Andon; test chips and topic-test stops of modules without a bank show "komt eraan" instead of looking open; a short test no longer says "check your connection"; gold for modules without a bank (Merijn to choose).
6. **Speaking as modules** with a voice module (7 Dec): opus design, Merijn approves, pilot "Hoe je het zegt".
7. **The World** (6 Dec): opus design, Merijn approves, pilot module plus the first "Wereld nu" pack.
8. **Performance management as its own subject** (Task 15 in `2026-11-13-v17-big-picture.md`; Merijn, 14 Nov: a fourth subject next to Spreken, Engineering and Projecten, with modules such as OGSM, KPIs, leading and lagging indicators, dashboards and decisions, the conversations; `pm.perform` moves into it with its progress kept). Not urgent (Merijn, 7 Dec), but it must come. Research with sources, MC decisions, an opus subject design, then content. Then **Task 16, the strategy module** (what a senior weighs strategically), lower still.
9. **Parked ideas, each with its own design when picked up:** mini-games on real concepts and other proven motivators (`2026-11-04-v12-motivation-later.md`; titles for real mastery are already built as medals and flair); "explain it back"; knowledge on the map.
10. **Films that jump** (Merijn, 7 Dec: "de lessen met tekst vind ik vaak veel beter beschreven dan de video lessen; daar gaan we van de hak op de tak"). Every film that stays gets a flow check before it is rendered again: its spoken script must read as one clear story when printed as plain text, every point must follow from the one before, and nothing the lesson text explains may be dropped. A script that fails is rewritten as one story, not patched with extra scenes.
11. Later: the remaining module passes, SAFe films S3 to S5 and the D4 intro films (only where a film earns its place, per the 6 Dec triage), the pm.run DMAIC-sentence follow-up, lesson questions that still have lint findings (ratchet `tests/fixtures/v18-lint-baseline.json`), and the known e2e failures (below).

## The points of 18 Nov, as Merijn wrote them (status 7 Dec)

- [~] Projecten met DMAIC ipv huidige structuur. Iets meer Lean-gericht. In ieder geval naar DMAIC en andere structuren refereren. *(Built on `claude/dmaic-backup`, not live: queue 3.)*
- [x] Grotere oefentoetsen om kennis te testen, zowel per (groter) onderwerp, als per totale module. *(T1, T2.)*
- [~] Oefentoetsen echt moeilijker maken. *(No lesson questions in tests since 6 Dec; banks per module: queue 1 and 4.)*
- [x] Extra oefentoetsen zijn door AI te genereren. Basis van tevoren vastleggen. *(T3.)*
- [x] Oefentoetsen zijn de basis om te blijven leren wanneer (een groot deel van) de modules zijn afgerond. Blijven trainen in alle onderwerpen. Ze komen beschikbaar per niveau wanneer het hele onderdeel is afgerond, zoals nu op de map te zien is. *(T2.)*
- [x] Mogelijkheid geven om terugkomende oefeningen te skippen wanneer het te veel worden. *(F3, v380.)*
- [x] Methode familie tekst klopt niet. Interpunctie mist, en er staan maar drie methoden. *(F4, v379.)*
- [x] DMAIC in de methode families is niet alleen voor Six Sigma! Het houdt juist zo mooi de projectstructuur vast. *(F4.)*
- [~] Vragen mogen een stuk lastiger. Zowel de vragen als meerdere antwoorden die lijken op een goed antwoord. Nu is vaak het antwoord duidelijk als je gewoon logisch leest. Vooral opties die nergens op slaan wil ik er veel gewoon uit hebben. Zeker in de moeilijkere modules, maar ook in de makkelijke moeten er geen opties zijn die nergens op slaan. *(Question standard and lint for all new questions; older lesson questions are on the lint ratchet: queue 8.)*
- [~] Vragen mogen ook meerdere goede antwoorden hebben, dat je alle goede moet aanvinken. *(Kind `all`, in the banks; lessons: queue 2.)*
- [x] Er mogen ook meerdere passende antwoorden staan, en dat je de BEST passende moet kiezen. Zo maken we het moeilijk. *(Kind `best`.)*
- [~] Er mogen ook andere vragen zijn dan alleen meerkeuze. Invulvragen waar een woord ontbreekt bijvoorbeeld, of een puzzelvorm. Daar leer je meer van. *(Kinds `gap`, `order`, `match`, `num` exist and are used in every bank; lessons still lack them: queue 2.)*
- [~] Vragen (vraagstellingen) en antwoorden moeten een extra review krijgen. Sommige vragen laten veel open voor eigen interpretatie, of kloppen überhaupt niet. De situatie moet soms echt duidelijker beschreven worden. *(Every bank and module pass gets a review; older lesson questions: queue 8.)*
- [x] We hebben besproken dat filmpjes niet nodig zijn als het visueel niks toevoegt, maar er blijven toch nog vrij veel filmpjes. Daarom toevoegen: als afbeeldingen volstaan mag dat ook in plaats van filmpjes. Belangrijk daarbij is wel dat er tekst is ter ondersteuning. Engineering-onderwerpen houden eigenlijk altijd filmpjes. *(G1 picture kit; film triage 6 Dec, which also trimmed Engineering on Merijn's word.)*

## History (compressed 7 Dec)

- 18 Nov: points recorded; the design pass grouped them into DMAIC and method families, question quality, practice tests, review load, films vs pictures. Built since: F3, F4, G1, T1 to T3, the question standard and lint.
- 25 Nov: SAFe (`pm.scaled`) content pass first (done: S1b, S2 bank); DMAIC proposal approved; DMAIC film re-renders only where relevant.
- Known e2e failures (also on the baseline since 25 Nov): three Today-card steps ("topics: where you are (fixture)", "module return… Today card", "breadth-first…") and the flair step (waits for `.check-btn`, which T2 replaced).

## Working mode (Merijn, 4 Dec)

- One agent at a time, because the usage limit ran out too fast with three. (The queue of that day is done; the current order is the Queue at the top.)
- graphify (integrator check, 4 Dec): not used. The repo has about 1,500 files, of which roughly 700 are docs, subtitles, film pages and images; a graph would send each of them through the model once, which costs more than it saves. The agents' cost is in reading and writing lesson text, which a graph does not shorten. Cheaper levers used instead: one agent, resume a stopped agent instead of a fresh one, short briefs that name the exact files.
- Decisions for Merijn are asked as multiple choice (Merijn, 6 Dec).
- Commits (Merijn, 4 Dec, "Altijd akkoord"): when the permission check refuses an agent's `git commit` and its checks are green, the integrator commits the agent's work itself. Pushing stays with the integrator after the full checks.

## New priorities (Merijn, 6 Dec)

Merijn: "I still see a lot of lessons with unfinished videos or context, when we were going to remove a lot of videos and favour text. Most videos don't add anything over text, unless it makes it incredibly more clear, like in the engineering section 'dingen maken'." And: lessons get "micro lessons" where possible (example: the Basis intake lesson becomes six small lessons instead of one), for quick wins like short reels, with progress saved so a learner never restarts at step 1.

Order (Merijn's choice):
1. **Films triage and clean-up (first).** Keep a film only where motion or a spatial picture makes it much clearer (like Engineering "Dingen maken"). Everywhere else the film comes off the lesson: text plus a picture (G1 kit) where a static structure helps. A triage agent (haiku or sonnet, read-only) lists every lesson film in Projects and Engineering with keep / remove and a one-line reason; Merijn approves the list; then the removals, with `textfirst.js`, SHELL, manifest and film tests updated. Also list lessons whose film or context is unfinished.
2. **Micro lessons (second).** Split per lesson where it breaks naturally (3 to 8 steps, the agent chooses per lesson); the levels Basis to Expert stay. Each micro lesson gives a small XP reward and is saved (local and cloud sync); a lesson and its level count as done only when all its micro lessons are done. Existing progress stays valid: a lesson already done counts as all its micro lessons done (a progress-keep test, as for the v13 fixtures). Design first (opus), then one pilot module, Merijn looks, then the rest.
3. **DMAIC live (third).** Finish the lifecycle render and the films' review on `claude/dmaic-backup`, then merge (section 10 of the DMAIC proposal). If the triage removes either film, drop it instead of rendering.
4. Then the remaining module passes, SAFe films (S3, S4, S5) and the D4 intro films, each only if the triage says a film earns its place.

## Practice tests too easy (Merijn, 6 Dec)

Merijn, doing the first practice test (Engineering, het elektriciteitsnet, Basis): "De oefentoets heb je gewoon simpelweg gemaakt uit de vragen die ook in de module staan. Dat maakt het wel heel makkelijk." Cause: `src/core/practicetest.js` tests a module without a bank on its lessons' recall questions alone, and only 8 of 43 modules have a bank (all Projects: plan, intake, approach, run, land, close, formats, scaled). Every Engineering module (25) and 10 Projects modules are tested on the questions the learner already saw. Even with a bank, about 40 percent of a test is recall.

To do (added to the plan, after micro lessons and DMAIC live unless Merijn reorders):
1. A bank of new questions for every module, written to the question standard and reviewed, Engineering included (about 40 items per language, the T1 pattern). Order: the modules Merijn uses first (eng grid first, since he is taking that test now), then the rest.
2. Lower the recall share once a module has a bank (proposal: about 20 percent instead of 40, so the test is mostly unseen questions); decide with Merijn.
3. Until a module has a bank, say so on the test screen ("deze toets gebruikt nog de vragen uit de lessen") so the learner knows why it feels familiar.

### Merijn's rule (6 Dec, replaces points 2 and 3 above)

- **0 percent repetition.** A practice test uses no question from the module's lessons (no recall, no pre, no term questions).
- **Variants allowed, at most 20 percent.** A bank item may be a lesson question with other numbers, so it must be recalculated, not remembered. Such "half repetitions" are at most 20 percent of a module's bank and of any one test; a new question is preferred over a variant. A variant carries `variant: '<lesson question id>'` and must change every number in the stem and the answer; the validator checks the share and that the numbers differ.
- **Without a bank there is no test.** Integrator choice: the test screen says the practice test for this module is coming, instead of falling back to lesson questions.
- **Order changed:** the banks for the field "Energie en het net" come first (eng.gridbasics, eng.switchgear, eng.transformers, eng.power, eng.fluids, eng.gridops, eng.gridplanning), one module per agent, starting with eng.gridbasics. Then micro lessons, then DMAIC live, then banks for the other modules.
- The 8 existing Projects banks are checked for items that copy a lesson question; copies are rewritten or turned into variants within the 20 percent.

## New subject "The World" (Merijn, 6 Dec)

Merijn: "een nieuwe module: 'The World'. Dit is algemene kennis over de wereld, met een aparte AI gestuurde module die recente dingen meeneemt. Dit kan over bedrijven gaan, politiek, geografisch, economisch, en nog veel meer. Het gaat erom dat een gebruiker op een speelse manier de wereld leert kennen. De overige modules kunnen over van alles gaan... hoe vuur werkt, maar ook macro-economische zaken. Verdere invulling laat ik aan jou, maar 1 ding is belangrijk: het doel is het wereldbeeld en wereldkennis van de gebruiker vergroten."

Integrator's filling-in (a starting point for the design, not final):
- **A third subject next to Projects and Engineering**, "De Wereld / The World", with its own map. Fields to start: *Hoe dingen werken* (fire, weather, the body, materials), *Aarde en kaart* (geography, climate, resources), *Geld en economie* (from household to macro: inflation, interest, trade), *Macht en bestuur* (states, elections, the EU, international bodies), *Bedrijven en markten* (how big companies earn money, supply chains), *Hoe we hier kwamen* (the turning points of history). Same rules as everywhere: four levels per topic, the level proposal before writing, the question standard, a bank per module, a review agent per piece.
- **"Wereld nu", the recent-events module.** No API key in the app and no live AI call from the learner's phone (no secrets, works offline). A scheduled session writes a dated pack every week or two: 8 to 12 short items on companies, politics, geography and economics, each tied to a lasting topic in the other modules ("this is why it matters"), with a source and date per fact, a review agent, then a commit like any other content. Items carry an expiry date and drop out of the practice pool after it. Playful forms: map pins, "higher or lower" numbers, which-country-is-this.
- **Order:** after the energy banks, micro lessons and DMAIC live. First an opus design (fields, modules, level proposal per topic, the pack format and its schedule), Merijn approves, then one pilot module plus the first "Wereld nu" pack.

## UI and Speaking (Merijn, 7 Dec; not high priority, but must be done)

Merijn: "These additions aren't high priority, but they do need to be picked up at some point."

1. **Less crowded below "Ophalen".** The Engineering home shows the fields twice: once as a list of field titles each with a "Watch the film" button, and once as field cards with module count and progress ("4 modules · 6/64 done"). Same information, so the list with film buttons goes. Field films stay reachable from inside the field (integrator choice; check the film triage keeps them). Check Projects and the other screens for the same doubling.
2. **"Your next step" at the top**, directly below the Andon, on every subject home, phone layout first (now it sits at the bottom on the phone).
3. **Speaking becomes modules like the other subjects**, with a visual map where the learner picks what to learn next, instead of one "All drills" list (Basics, Structure, Conversation and listening, Under pressure). Existing drills move into the new modules; progress is kept (a progress-keep test). Starting proposal for the fields (integrator's wording, to be designed):
   - **Wat je zegt.** Word choice and framing: say it short, assertive without being hard, calm a tense conversation, disagree respectfully, ask instead of tell, the words that weaken a message.
   - **Hoe je het zegt: je stem als instrument.** Breath and support, pitch range (high and low notes), intonation and melody, articulation and clear speaking, pace and the pause, volume and projection, resonance, warming up. The core is recording yourself and listening back (the recording stays on the device), with exercises to repeat and compare (before and after).
   - **Structuren.** The existing structure drills (opening, point, example, close and the like).
   - **Gesprek en luisteren.** The existing conversation drills.
   - **Onder druk.** The existing pressure drills.
   - Integrator ideas to weigh in the design: **Verhalen vertellen** (a short story with a point), **Presenteren** (to a group, with slides or without), **Presence and body language** as far as it affects the voice.
   - **AI coach listening to the voice.** What can run on the phone without a key or upload: pitch range and melody (pitch tracking with the Web Audio API), volume, pauses and talking pace, shown as a picture next to the listen-back. Feedback on content or articulation by an AI model needs sending audio to a server, so a secret and a privacy choice; that is a later decision for Merijn, not part of the first build.
   - Each topic keeps four levels; the level proposal comes before writing, as for every new module.
- **Order:** after the energy banks; UI points 1 and 2 are small and can go in one task; the Speaking redesign gets an opus design first, Merijn approves, then a pilot module ("Hoe je het zegt").
