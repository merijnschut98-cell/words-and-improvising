# Speaking as modules: design (10 Dec 2026)

Status: design for Merijn to approve. Queue item 6 of `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md` ("UI and Speaking (Merijn, 7 Dec)", point 3). No app code or content changes in this commit. Built on `claude/improvisation-practice-game-voon91` at 3fde3c7.

Sources read: `CLAUDE.md`; the live plan (Queue 6 and "UI and Speaking"); addendum 3 of `docs/superpowers/specs/2026-11-13-v17-big-picture-design.md` (the four levels); `docs/superpowers/specs/2026-12-10-micro-lessons-design.md`; the parked `docs/superpowers/plans/2026-11-12-v17-speaking-formats.md`; `src/ui/home.js`, `src/core/layout.js` (`SPEAK_BANDS`, `DRILL_GROUPS`), `src/core/progress.js` (`DRILLS`), `src/core/mastery.js`, `src/core/flair.js` (speaking medals and titles), `src/core/round.js`, `src/ui/round.js` (loudness meter), `src/core/voice.js`, `src/core/speech.js`, `src/core/micshare.js`, `src/core/recorder.js`, `src/core/recordings.js`, `src/ui/listenback.js`, `src/core/shadow.js`, `src/core/pressure.js`, `src/core/loudness.js`, `src/core/pauses.js`, `src/core/metrics.js`, `src/core/programme.js`, `src/core/today.js`, `src/core/sync.js`, `src/core/storage.js`, `src/ui/conversation.js`, `src/ui/situation.js`, `src/app.js` (`startSayIt`), `src/content/prompts.*.js`, `src/content/tips.js`, `src/content/courses/index.js`, `src/core/micro.js`.

Who it is for: Merijn, a Dutch junior Lean consultant who just became team captain. He wants more assertiveness and presence. He learns mostly on his phone.

## 0. Decisions already taken

Merijn, 7 Dec:

- Speaking becomes modules like Engineering and Projects, with a visual map where he picks what to learn next. It replaces the one "All drills" list.
- Existing drills move into the new modules. Progress is kept, and a progress-keep test proves it.
- There is a voice module: "Hoe je het zegt: je stem als instrument". It is the pilot.
- AI voice analysis runs on the device only at first. No audio leaves the phone. Feedback on content or articulation by a server model is a later decision.
- Every topic has four levels, and the level proposal comes before any writing.

Standing rules that apply here: micro lessons of 3 to 8 parts; tap answers first, typed text rare, a gap takes one short word; a practice test needs a bank, with no lesson questions in it; a film only where motion makes it much clearer; each piece of content gets a review.

Section 6 asks only about points that are still open.

## 1. How Speaking modules fit the app

### 1.1 Speaking becomes a course subject

Engineering and Projects are course subjects: a map of modules, each module 4 topics × 4 levels = 16 lessons, split into micro lessons, with a bank and a practice test. Speaking gets the same shape:

- `SUBJECTS` in `src/content/courses/index.js` becomes `['eng', 'pm', 'speak']`. The home subject id `speak` already exists in `today.js`, `storage.js` (`ui.subject`) and `flair.js` (titles), so nothing is renamed.
- Module ids are `speak.<slug>`. Lesson ids are `speak.<slug>.<lesson>`. Lesson progress lives in `state.courses.speak.lessons`, exactly as for the other subjects. It syncs through the existing course merge.
- One field ("Spreken") with three tracks on the map:

| Track | Modules | Map level |
|---|---|---|
| `core` (De basis) | `speak.words` Wat je zegt, `speak.voice` Hoe je het zegt | 1 |
| `use` (Toepassen) | `speak.structure` Structuren, `speak.talk` Gesprek en luisteren | 2 |
| `pressure` (Onder druk) | `speak.pressure` Onder druk | 3 |

- The map is a new `src/content/courses/maps/speak.js`, drawn with the same isometric kit as the Engineering and Projects maps. Each module is a tappable place.
- Modules are all open, as in the other subjects. The map recommends one (`recommendedModule`). It does not lock.

The build has to find the places that hard-code `['eng', 'pm']`. Known ones: `src/core/flair.js` (medal loops near lines 156 and 189), `src/core/storage.js` (`planDraft` check), `SUBJECTS` and `TRACKS` in `index.js`. The build agent greps for more.

### 1.2 The Speaking home

Top to bottom, phone first:

1. The Andon and "Your next step" (as on the other homes since the 10 Dec UI task). The next step is the next lesson part in the module he is doing, or the drill round `todayPick` picks today (event, review, weekly focus), whichever the existing priority rules say comes first.
2. The subject map, with progress per module on the cards below it ("2 modules · 9/32 done"), like the other subjects.
3. The bands that are not drills stay, in a calmer order: quests, boss round, the 4-week programme, My real week, conversation partner, situation finder, listen back ("Terugluisteren").
4. A quick round ("Snel oefenen") stays: one tap, one random drill round. Many days that is all he has time for.

What goes: the "All drills" fold with its four groups (`DRILL_GROUPS`). Whether a small "Alle oefeningen" link stays at the bottom is question Q1.

### 1.3 Drills inside the modules

A drill is still a drill: the same round screen, timer, transcript, ratings, XP, mastery (learn, practise, own) and spaced re-takes. Only where it lives changes.

- The module screen of a Speaking module gets a section "Oefeningen" below the topics, with the module's drills and their mastery badge.
- A lesson part can start a drill round with a fixed prompt, the way `startSayIt` already starts an `explain` round for a course lesson (`extra.course`). That round counts as a normal round: history, round XP, mastery.
- Each drill belongs to exactly one module (one home for its mastery), and may be used from lessons in other modules.

| Drill (`DRILLS`) | Today's group | New module | Topic it serves first |
|---|---|---|---|
| `real` (Echte situaties, captain situations) | structure | Wat je zegt | Assertief zonder hard |
| `minute` (Eén minuut) | basics | Hoe je het zegt | Tempo en de pauze |
| `pause` (Pauze, geen eh) | basics | Hoe je het zegt | Tempo en de pauze |
| `prep` (PREP) | structure | Structuren | Antwoord eerst |
| `frame` (Spreekstructuren) | structure | Structuren | Antwoord eerst |
| `explain` (Leg het uit) | basics | Structuren | Uitleggen |
| `story` (Verhalenketting) | basics | Structuren | Verhalen met een punt |
| `bridge` (Woordbrug) | structure | Structuren | Een korte presentatie |
| `listen` (Luister en antwoord) | conversation | Gesprek en luisteren | Actief luisteren |
| `followUp` (Doorvragen) | conversation | Gesprek en luisteren | Doorvragen |
| `smalltalk` | conversation | Gesprek en luisteren | Contact maken |
| `yesAnd` (Ja, en…) | conversation | Gesprek en luisteren | Spanning in een gesprek |
| `rapid` (Snelvuur) | pressure | Onder druk | Snel denken |
| `pressure` (Onder druk) | pressure | Onder druk | Onderbrekingen en lastige vragen |
| `expert` (Expertinterview) | pressure | Onder druk | Onderbrekingen en lastige vragen |
| `debate` (Debat) | pressure | Onder druk | Je standpunt verdedigen |
| `boss` (Eindbaas) | (check) | Speaking home | The spoken module check, see Q8 |

The conversation partner (`conversation.js`, needs his own API key) stays on the home. Lessons in Gesprek en luisteren point to it as an optional extra, never as a required step, because it needs a key.

The parked speaking-formats plan (12 Nov) extends the `frame` drill with more frames. It now belongs to Structuren, topic "Antwoord eerst", and is picked up when that module is written.

### 1.4 Nothing earned is lost

Nothing in the existing state is moved or rewritten. The new modules read it.

| What he has | Where it is | What happens |
|---|---|---|
| Round history (drill, metrics, rating, transcript) | `state.history` | Untouched. Mastery per drill is computed from it as today, and now also shown on the drill's module. |
| Drill levels 1–5 | `state.drillLevels` | Untouched. |
| Spaced re-takes of prompts | `state.reviews` | Untouched. Still due on the home. |
| Personal bests, milestones, quests, streak, XP, days | as today | Untouched. Lessons add XP on top, as in other subjects. |
| Speaking medals per drill group | `state.speakMedals` (`basics`, `structure`, `conversation`, `pressure`) | Kept and shown as earned. See below. |
| Speaking title | `state.titles.speak` | Stored ranks never drop. The title becomes the higher of today's drill formula and the course formula. |
| Programme, boss rounds, real week, recordings | as today | Untouched. Recordings stay in IndexedDB on the device. |
| Open folds on the home | `ui.speakOpen`, `ui.drillGroups` | Left in place and ignored once the fold is gone (the cleaners keep them valid). |

Speaking medals: three old groups map onto one module each (`structure` → Structuren, `conversation` → Gesprek en luisteren, `pressure` → Onder druk). That module shows the higher of its course medal and the old group medal. `basics` has no single new home (its drills went to two modules), so it stays as an earned badge on the progress screen under its own name. Question Q9 confirms this.

Progress-keep test, new in `tests/progresskeep.test.js`: "speaking modules: drill progress and medals survive". It loads a fixture `tests/fixtures/v19-state-before-speak-modules.json` with 40 history rounds over 12 drills, drill levels, two owned drills, a silver `structure` medal, a bronze `basics` medal, a speaking title of rank 2, three due reviews and two recordings' metadata. After the new index is loaded it asserts: `masteryOf` per drill is unchanged; the module screen model of Structuren shows the same owned and practised drills; Structuren shows silver; the `basics` badge is listed; the title rank is 2 or higher; total XP and the streak are unchanged; the due reviews are the same.

## 2. The modules

### 2.1 What the four levels mean in Speaking

Addendum 3 defines the levels for Projects. For Speaking they mean:

- **Basis** assumes nothing: what it is, how it sounds, the words people use, why it matters. A worked example, written out with marks (stress, pauses, arrows).
- **Werkkennis**: do it in one simple exercise, and hear or measure the result.
- **Gevorderd**: choose and adapt it in a real work moment (stand-up, 1-on-1, MT update, shop floor), with the trade-offs and exceptions. A faded example.
- **Expert**: what a strong senior speaker weighs: stakes, audience, culture, stamina, own style, and what to do when it goes wrong. A faded example.

The content review checks that no level repeats the one below with bigger words.

### 2.2 Practice kinds

| Kind | What he does | Measured by | Typed? |
|---|---|---|---|
| Tap questions | best, all, order, match, mc, a gap of one short word | the quiz engine | Only the one-word gap |
| Record and listen back | Says something, hears it back, sees the picture, ticks a self-check | voice analysis (section 3), self-check | No |
| Read aloud | Reads a marked text (stress in bold, `|` for pauses, ↘ ↗ for endings) | voice analysis | No |
| Hold and glide | A held sound or a siren up and down | phonation time, pitch range | No |
| Shadowing | Repeats a model line (see Q7 for what the model is) | `modelOverlap` (existing) where there is a transcript, else self-check | No |
| Timed answer | An existing drill round with its timer | the drill's own metrics and rating | Optional, as today |
| Before and after | The same text or prompt again, two pictures side by side | `beforeAfter` (existing) | No |
| Situation | A work situation, answered spoken or typed, rated against a rubric (existing `situation.js`) | self-rating, coach with a key | Spoken by default; typing allowed |

Typed text stays rare: the situation screen allows it, as today, but the lessons ask for a spoken answer first.

### 2.3 Module "Wat je zegt" (`speak.words`)

Word choice and framing for assertiveness. Practice: tap questions (which sentence is clearest or most assertive, tap the weakening words, order the parts of a request), spoken rounds with a new hedge count from the transcript (like the filler count), `real` drill rounds.

**Topic 1. Kort en helder** (`short`)

| Level | Teaches |
|---|---|
| Basis | What a core message is; answer first; cutting words that add nothing. |
| Werkkennis | Say a stand-up update in one core sentence plus at most three points. |
| Gevorderd | Choose what to leave out for this listener and channel (MT, operator, chat, mail). |
| Expert | Be short on a complex or sensitive point without hiding what matters; brevity against nuance. |

Practice: order (build a core sentence), best, a "say it in half the words" round (word count from the transcript, or self-check without one).

**Topic 2. Assertief zonder hard** (`assert`)

| Level | Teaches |
|---|---|
| Basis | Passive, aggressive and assertive; the ik-boodschap. |
| Werkkennis | A clear request (what, who, by when) and a no with a reason and an alternative. |
| Gevorderd | Hold a boundary when pushed (broken record, partial agreement), and match firmness to the stakes. |
| Expert | Assertive upwards and as captain over former peers; Dutch directness in an international team. |

Practice: best, match (sentence to style), `real` drill rounds with the `con_sbi` and captain constraints, record a "no" and listen back for the ending (does it fall?).

**Topic 3. Woorden die je boodschap verzwakken** (`hedges`)

| Level | Teaches |
|---|---|
| Basis | The weakening words: hedges, fillers with meaning, tag questions, needless sorry ("eigenlijk", "misschien", "een beetje", "toch?"). |
| Werkkennis | Spot them in your own sentences and replace or drop them. |
| Gevorderd | When a hedge is right: real uncertainty, inviting input, politeness; calibrated confidence. |
| Expert | Say uncertainty credibly to seniors (a range, a confidence level, what would change your mind) while staying strong. |

Practice: all (tap every weakening word in a sentence), gap (one word), a spoken round with the hedge count, before and after.

**Topic 4. Oneens zijn en feedback geven** (`disagree`)

| Level | Teaches |
|---|---|
| Basis | Disagree with respect: acknowledge, then your view; ask instead of tell. |
| Werkkennis | Feedback with SBI (situation, behaviour, impact) plus a request. |
| Gevorderd | Choose between asking and telling (coaching or directing) for this person and moment. |
| Expert | Bring bad news or a no to a client or the MT; framing and the reaction you can expect. |

Practice: order (SBI parts), best, situation screen, `real` drill rounds.

### 2.4 Module "Hoe je het zegt: je stem als instrument" (`speak.voice`)

The pilot. Breath, pitch, melody, pace, pause, volume, resonance, articulation and warming up, grouped into four topics so that each level teaches something new. The core is record, look, listen back, try again, compare. Full detail in section 4.

**Topic 1. Tempo en de pauze** (`pace`)

| Level | Teaches |
|---|---|
| Basis | What pace is, why nerves speed you up, what a pause does for the listener; measure your own pace. |
| Werkkennis | A pause instead of "eh"; pause before and after the key point. |
| Gevorderd | Vary the pace: slow for what counts, faster for context; speak in thought groups; wait after a question. |
| Expert | Silence as a tool after a hard question or a proposal; pace for non-native listeners and video calls. |

**Topic 2. Toonhoogte en melodie** (`pitch`)

| Level | Teaches |
|---|---|
| Basis | What pitch and melody are; your comfortable pitch; flat against lively. |
| Werkkennis | Stress the word that matters; widen your range on purpose. |
| Gevorderd | Sentence endings: fall for statements, decisions and requests; a rise sounds like a question or doubt. |
| Expert | Use melody on purpose: lower and slower for weight, more movement for energy; nerves raise pitch, and how to reset; Dutch and English melody. |

**Topic 3. Adem, steun en warming-up** (`breath`)

| Level | Teaches |
|---|---|
| Basis | How breath makes voice; low breathing against high breathing; a posture that helps; a two-minute warm-up. |
| Werkkennis | Breathe at the pauses; plan breath points in a text; a daily warm-up routine. |
| Gevorderd | Breath under tension: a slow exhale before a meeting, and a reset in the middle of a sentence. |
| Expert | Your voice for a whole day: workshops and kaizen weeks, rest, water, no shouting, warning signs and when to see a doctor or speech therapist (logopedist). |

**Topic 4. Volume, klank en articulatie** (`clarity`)

| Level | Teaches |
|---|---|
| Basis | Volume against projection; resonance (a forward hum); articulation with jaw, lips and consonants. |
| Werkkennis | Clear to the end: no trailing off; strong consonants; finish the last word. |
| Gevorderd | Adapt to the room: shop floor noise, meeting room, Teams and phone, hearing protection. |
| Expert | One voice for many settings: pace, pitch and volume together as presence; keep the energy in the third hour; your own voice profile over weeks. |

### 2.5 Module "Structuren" (`speak.structure`)

The existing structure drills, now with lessons that teach the structures first. Practice: order (put the steps of a frame in order), match (question to frame), best, drill rounds (`prep`, `frame`, `explain`, `story`, `bridge`), situation screen.

**Topic 1. Antwoord eerst** (`answer`)

| Level | Teaches |
|---|---|
| Basis | PREP and answer first: what they are and why listeners like them. |
| Werkkennis | Answer a question in 30 seconds with PREP. |
| Gevorderd | Pick the frame that fits the question (PREP, STAR, problem-solution-benefit, what-so what-now what). |
| Expert | An MT update with situation, complication, question (Minto); and when to drop a frame. |

**Topic 2. Uitleggen** (`explain`)

| Level | Teaches |
|---|---|
| Basis | Picture first, then the term: explain with an everyday comparison. |
| Werkkennis | Explain a Lean idea to an operator in 60 seconds. |
| Gevorderd | Adapt the explanation to what the listener knows, and check understanding without "is that clear?". |
| Expert | Explain a trade-off to decision makers: options, what each costs, your advice. |

**Topic 3. Verhalen met een punt** (`story`)

| Level | Teaches |
|---|---|
| Basis | A story in three steps: situation, turn, lesson. |
| Werkkennis | A work example with STAR. |
| Gevorderd | The spine of a story: one concrete detail, tension, a point the listener can use. |
| Expert | Choose and use a story to start a change or open a team kick-off as captain. |

**Topic 4. Een korte presentatie** (`present`)

| Level | Teaches |
|---|---|
| Basis | Opening, body, close; signposts ("first", "the key point is"). |
| Werkkennis | A two-minute stand-up or kick-off. |
| Gevorderd | A pitch with problem, solution and benefit; where questions go. |
| Expert | Structure for decision makers: the ask up front, smooth transitions, cutting live when time runs out. |

### 2.6 Module "Gesprek en luisteren" (`speak.talk`)

The existing conversation drills. Practice: best, order, match, drill rounds (`listen`, `followUp`, `smalltalk`, `yesAnd`), shadowing a good summary, the conversation partner as an extra.

**Topic 1. Actief luisteren** (`listen`)

| Level | Teaches |
|---|---|
| Basis | What active listening is: LSD (luisteren, samenvatten, doorvragen). |
| Werkkennis | Summarise and paraphrase in a 1-on-1. |
| Gevorderd | Hear the need behind the position, and the emotion behind the words. |
| Expert | Listen as captain in a team meeting: draw out the quiet ones, notice what is not said. |

**Topic 2. Doorvragen** (`ask`)

| Level | Teaches |
|---|---|
| Basis | Open and closed questions. |
| Werkkennis | Ask on from the last thing someone said. |
| Gevorderd | The funnel; a question to coach against a question to diagnose (gemba questions). |
| Expert | Ask hard questions of seniors with respect; humble inquiry. |

**Topic 3. Contact maken** (`contact`)

| Level | Teaches |
|---|---|
| Basis | Openers and safe subjects for small talk. |
| Werkkennis | Keep it going with hooks, and end it well. |
| Gevorderd | Rapport with operators and with managers: what differs. |
| Expert | From small talk to business with a client, without forcing it. |

**Topic 4. Spanning in een gesprek** (`tension`)

| Level | Teaches |
|---|---|
| Basis | Yes-and against yes-but; why it matters. |
| Werkkennis | Build on an idea in a brainstorm or kaizen session. |
| Gevorderd | Calm a tense conversation: name it, slow down, find the shared goal. |
| Expert | Steer a meeting back on track without shutting people down. |

### 2.7 Module "Onder druk" (`speak.pressure`)

The existing pressure drills. Practice: drill rounds (`rapid`, `pressure`, `expert`, `debate`), best, order, the pushback turns from `pushback.js`, record and listen back for pace and pitch under stress.

**Topic 1. Zenuwen en kalmte** (`nerves`)

| Level | Teaches |
|---|---|
| Basis | What nerves do to body and voice (faster, higher, thinner). |
| Werkkennis | A short routine before you speak: breath, first sentence ready, reframe nerves as energy. |
| Gevorderd | Recover from a blank: restate the question, a bridge sentence, a pause. |
| Expert | High stakes (MT, client), and staying steady through a long day of them. |

**Topic 2. Snel denken** (`quick`)

| Level | Teaches |
|---|---|
| Basis | Your first thought is fine; start talking, then shape it. |
| Werkkennis | Start an answer within three seconds with a holding sentence. |
| Gevorderd | Structure on the fly: a frame in the first five seconds. |
| Expert | A short talk when you are asked out of nowhere. |

**Topic 3. Onderbrekingen en lastige vragen** (`hard`)

| Level | Teaches |
|---|---|
| Basis | Acknowledge, answer, check back (what `pressureChecks` already measures). |
| Werkkennis | When interrupted: hold the floor politely, or yield on purpose. |
| Gevorderd | A hostile or loaded question: do not accept the premise, reframe, bridge. |
| Expert | "I don't know" said credibly, with a follow-up; an expert grilling you. |

**Topic 4. Je standpunt verdedigen** (`defend`)

| Level | Teaches |
|---|---|
| Basis | Claim, reason, evidence. |
| Werkkennis | Argue both sides of a point. |
| Gevorderd | Concede a point to keep credibility; stay firm under pushback. |
| Expert | Change a senior's mind, and know when to give in. |

### 2.8 Ideas weighed and not made modules now

- **Verhalen vertellen** is a topic in Structuren, not a module. Four topics of storytelling for a team captain would be thin at Expert level.
- **Presenteren** overlaps Structuren topic 4 and Hoe je het zegt. It may become a sixth module later (Q2).
- **Presence and body language** only where it affects the voice: posture and breath in Hoe je het zegt, nerves in Onder druk (Q10). No claims from weak research (no "power posing" hormone story, no "93% is non-verbal").

### 2.9 Banks and tests

Every Speaking module gets a bank and a review, under the same rules as the other subjects: no lesson question, at most 20 percent `variant:`, tap kinds first. No calculation items (the Engineering calculation cap does not apply; Speaking has none). A module without a bank has no test, and its medal shows that the test is coming (the rule of 10 Dec). Whether gold also needs a spoken check is Q8.

### 2.10 Films

None planned. The film triage rule asks for motion that makes things much clearer. In the voice module the moving picture is his own pitch line and volume trace, live and after the take. Static structures (the breath apparatus, mouth positions, a pitch line with a falling end) are pictures from the G1 kit.

## 3. The voice analysis

### 3.1 What runs where

Everything below runs in the browser, on the phone, with no key, no upload and no network. It works offline.

Capture: one `getUserMedia` stream. For voice exercises the app asks for `{ echoCancellation: false, noiseSuppression: false, autoGainControl: false }`, because automatic gain control flattens exactly the volume changes we want to see. Browsers may ignore these, so every number is relative (see 3.3). `MediaRecorder` keeps the take for listen-back. After the take, the audio is decoded (`OfflineAudioContext.decodeAudioData`, as `blobLevels` in `src/ui/round.js` already does) and analysed in 10 ms frames. Analysing after the take means: no live CPU load while he speaks, the same code for a fresh take and an old one, and the picture is ready about a second after he stops. A live pitch dot is only shown in the pitch exercises (glide, melody), where seeing it move is the point.

New pure module `src/core/voicestats.js` (no DOM, tested on synthetic signals):

| Measure | How | Shown as |
|---|---|---|
| Voiced and silent frames | Energy against an adaptive noise floor (the quietest 10 percent of frames) | The pause strip |
| Pauses | Silent stretches of 250 ms or more; 1 s or more counts as a deliberate pause | Count, longest, marks on the strip |
| Phrase length | Voiced stretches between pauses | Seconds per phrase (the breath-group proxy) |
| Pitch (F0) | YIN autocorrelation on voiced frames, 70 to 500 Hz, with a confidence cut and an octave-jump guard | The pitch line |
| Pitch level and range | Median F0; range from the 10th to the 90th percentile, in semitones | "Your range: 7 semitones" |
| Sentence endings | The pitch slope over the last 300 ms before each pause | ↘ fall, → flat, ↗ rise per phrase |
| Volume | RMS per frame in dB relative to the take's own median | The volume trace |
| Volume variety and trailing off | `loudnessStats` (existing: flat, ok, lively; trailing off) | One word each |
| Phrase-end drop | Volume of the last 300 ms of a phrase against the phrase mean | "Endings: clear" or "fading" |
| Syllable rate | Peaks in the smoothed energy envelope on voiced frames (de Jong and Wempe, 2009) | Syllables per second, and articulation rate without pauses |
| Phonation time | Longest single voiced stretch in a hold exercise | Seconds |

Pace in words per minute (`analyze`, `paceSeries`, `paceTrend` in `metrics.js`) is only shown when a transcript exists (3.4). Without one, the syllable rate stands in.

### 3.2 How reliable each measure is on a phone

| Measure | Reliable? | Why |
|---|---|---|
| Pauses, speaking time, phrase length | High | Silence against speech is easy in a quiet room. |
| Phonation time in a hold | High | One steady sound. |
| Relative volume within one take, trailing off | High | Same mic, same distance, same take. |
| Median pitch and range | Medium to high | YIN is robust in a quiet room; noise, laughter and creaky voice cause errors, which the confidence cut drops. |
| Sentence endings (fall or rise) | Medium | Good when sentences are separated by pauses; weak in fast run-on speech. |
| Syllable rate | Medium | Within about 10 to 15 percent of a hand count; good for his own trend, not as an absolute norm. |
| "Ehm" from sound alone | Low | A long, steady, voiced stretch next to a pause often is an "ehm", but not always. Shown as "maybe ehm" marks to listen to, never scored. |
| Fillers from a transcript | Low to medium | Lexical fillers ("dus", "eigenlijk", "zeg maar") are found well. Recognisers often leave out "eh" and "ehm". |

What it cannot measure, and the app does not pretend to:

- Absolute loudness in dB. Phone mics and their processing differ.
- Articulation and clarity, resonance, breath support itself, vocal health (jitter and shimmer are not trustworthy on compressed phone audio).
- Confidence, emotion, warmth, or whether the content was good.

These are taught through listen-back with a self-check (the existing `CHECKS` list plus voice items such as "ending clear", "breath at the pauses"), before and after comparisons, and the lesson text.

### 3.3 Relative, not judged

Phones differ, rooms differ, and the measures are not perfect. So:

- Every number is compared with his own earlier takes on the same text, and with his baseline, not with a norm.
- A part never fails on a measured number. It is done when he recorded a take with enough voiced sound, listened back and answered the self-check. A better number than last time earns a "personal best" mark, nothing more.
- A baseline take of a fixed passage ("De noordenwind en de zon", the standard Dutch phonetics passage; "The North Wind and the Sun" in English) is recorded in the first lesson and again every four weeks (Q11). It gives him a voice profile: median pitch, range, syllable rate, pauses per minute, phrase length. The trend is shown on the voice module screen.

### 3.4 Speech recognition and privacy

An important fact about today's app: the existing drills use the Web Speech API (`speech.js`). In Chrome this normally sends the audio to Google's servers to make the transcript. On iPhone it goes through Apple's recogniser, which may or may not run on the device. So today's drills do not meet "no audio leaves the phone", even though the recordings themselves stay on the device.

For the voice module:

- **Default: no speech recognition.** All measures in 3.1 work without a transcript. This keeps the promise fully.
- **On-device recognition where the browser confirms it.** Chrome has started to ship an on-device option for the Web Speech API (a `processLocally` setting with `available()` and `install()` checks for a language). Where it confirms on-device Dutch or English, the voice module may turn on the transcript for words per minute, lexical fillers and hedges. Whether this works for Dutch on Merijn's Android phone is tested in the pilot, not assumed.
- **Never silent cloud recognition** in the voice module. Whether there is an opt-in for it is Q4.
- Whisper-type models in the browser (WebGPU) are possible but large (40 to 150 MB), slow on mid-range phones, and trained to leave out "eh" and "ehm". Not in the pilot.

What stays where:

| Data | Where | Synced? |
|---|---|---|
| Audio of a take | IndexedDB on the device (the recordings store; voice takes keep their own last 20, baselines pinned, at most 3) | Never |
| Pitch line and volume trace | Recomputed from the audio when shown | Never |
| Summary numbers of a take (median pitch, range, syllable rate, pauses, phrase length, endings) | `state.voiceLog`, capped at 200 entries | Q6 (recommended: yes, like other round metrics) |
| Transcript (only with on-device recognition) | the take's metadata | Like today's history transcripts |

Settings get a short privacy line ("Your recordings never leave this phone") and a "Delete all recordings" button if the listen-back screen does not already cover it. Existing per-recording delete stays.

### 3.5 Fallbacks

The app checks what the phone can do once, when a voice part starts.

| Phone can | He gets |
|---|---|
| Mic, `MediaRecorder`, `AudioContext` with decoding | Everything: take, picture, listen back, compare. |
| Mic and `AudioContext`, no `MediaRecorder` | Live analysis, numbers and picture, no listen-back. |
| Mic and `MediaRecorder`, decoding fails | Listen-back and self-check, no picture. |
| No mic, mic denied, or no audio APIs | "Say it out loud, then answer the self-check." The lesson can still be finished. Tap questions are unchanged. |

Android: today's `micshare.js` route keeps the recogniser and the meter from fighting over the mic (`speech-only` when the recogniser cannot take a track). Voice exercises need no recogniser, so they open one stream for the recorder and the analysis, and never run into that conflict. Only when on-device recognition is on does the existing `track` route apply.

iPhone: `MediaRecorder` gives MP4/AAC, which Safari decodes. The constraint `autoGainControl: false` may be ignored, which 3.3 already absorbs. Microphone access in an installed PWA must be checked on a real iPhone (test plan).

Slow phones: analysis of a 60-second take is about a million samples at 16 kHz after resampling. It runs in chunks that yield to the UI, or in a worker if the first build shows it is slow.

## 4. Pilot: "Hoe je het zegt"

### 4.1 Lessons and parts

Each lesson is a micro-lesson lesson from the start (the 10 Dec design: `parts`, 3 to 8 each, XP per part, 5 bonus XP for the whole lesson). Each lesson has at least one voice part and a mix of question kinds. Voice parts are marked [voice] below; the kind follows in brackets.

**Topic 1. Tempo en de pauze**

| Lesson | Parts | Practice |
|---|---|---|
| `speak.voice.pace` Basis: Wat tempo is | 1 Tempo in woorden en lettergrepen · 2 Waarom zenuwen versnellen · 3 Wat een pauze doet · 4 [voice] Meet je tempo (read: the baseline passage) · 5 Luister terug | match (term to meaning), best; the baseline take |
| `speak.voice.pause` Werkkennis: Pauze in plaats van eh | 1 De pauze vervangt de opvuller · 2 Pauze voor en na je kernpunt · 3 [voice] Lezen met pauzestrepen (read, pauses at the marks) · 4 [voice] 45 seconden met pauzes (a `pause` drill round) · 5 Voor en na | order, best; before and after |
| `speak.voice.chunk` Gevorderd: Tempo afwisselen | 1 Denkgroepen · 2 Langzaam wat telt, sneller de context · 3 Wachten na een vraag · 4 [voice] Een stand-up met één trage kernzin (read; pace per segment) · 5 Uitgewerkt voorbeeld, half ingevuld | best, all (which parts to slow down); faded example |
| `speak.voice.silence` Expert: Stilte als instrument | 1 Stilte na een lastige vraag of een voorstel · 2 Tempo voor anderstaligen en online · 3 Je tempoprofiel (baseline trend) · 4 [voice] Antwoord op een lastige vraag met twee tellen stilte vooraf (free, timed) · 5 Voorbeeld: de captain kondigt een verandering aan | best, order; timed answer |

**Topic 2. Toonhoogte en melodie**

| Lesson | Parts | Practice |
|---|---|---|
| `speak.voice.pitch` Basis: Wat toonhoogte is | 1 Hoog, laag en melodie · 2 [voice] Je comfortabele toonhoogte (hold: "mm-hm") · 3 Vlak of levendig (picture of two pitch lines) · 4 [voice] Sirene op "oe" (glide: range in semitones) · 5 Luister terug | match, best |
| `speak.voice.stress` Werkkennis: Klemtoon op het woord dat telt | 1 Eén zin, vijf betekenissen · 2 Klemtoon met hoogte, lengte en volume · 3 [voice] Vlak en dan met melodie (read twice; compare range) · 4 [voice] Lezen met vetgedrukte kernwoorden (read) | best (where the stress goes for meaning X), gap of one word; before and after |
| `speak.voice.endings` Gevorderd: Zinseinden | 1 Dalen klinkt als een besluit · 2 Stijgen klinkt als een vraag of twijfel · 3 [voice] Vijf besluiten met een dalend einde (read; ↘ per phrase) · 4 Voorbeeld: een afspraak zetten bij de stand-up · 5 [voice] Hetzelfde verzoek, nu vrij (free) | best (which written version sounds most decisive), all; endings shown per phrase |
| `speak.voice.melody` Expert: Melodie bewust inzetten | 1 Zenuwen tillen je stem op, en terug naar je basis · 2 Lager en trager voor gewicht, meer beweging voor energie · 3 Nederlandse en Engelse melodie · 4 [voice] Eén boodschap in twee versies (read twice; compare) · 5 Je melodieprofiel | best, match; compare |

**Topic 3. Adem, steun en warming-up**

| Lesson | Parts | Practice |
|---|---|---|
| `speak.voice.breath` Basis: Adem maakt stem | 1 Longen, stembanden, mond (picture) · 2 Laag ademen, hoog ademen · 3 Een houding die helpt · 4 [voice] Een lange "sss", dan een lange "aaa" (hold: phonation time) · 5 Warming-up van twee minuten | order (warm-up steps), best |
| `speak.voice.phrasing` Werkkennis: Ademen op de pauze | 1 Ademgroepen · 2 Ademplekken in een tekst · 3 [voice] Een lange zin in ademgroepen (read; phrase length) · 4 Je dagelijkse warming-up | order, gap; phrase length |
| `speak.voice.nerves` Gevorderd: Adem onder spanning | 1 Wat stress met je adem doet · 2 Lang uitademen voor een overleg · 3 [voice] Herstart halverwege (read with a timer and a breath reset) · 4 Wat doe je vijf minuten voor een MT-update? | best, order; faded example |
| `speak.voice.stamina` Expert: Je stem een hele dag | 1 Een dag workshops: belasting, rust, water · 2 Waarschuwingssignalen en wanneer naar de huisarts of logopedist · 3 Niet schreeuwen op de vloer · 4 [voice] Ochtend en eind van de dag (hold and glide; compare) · 5 Voorbeeld: een kaizenweek begeleiden | all, best; compare |

**Topic 4. Volume, klank en articulatie**

| Lesson | Parts | Practice |
|---|---|---|
| `speak.voice.volume` Basis: Volume en projectie | 1 Volume is niet schreeuwen · 2 Klank: een neuriën naar voren · 3 Kaak, lippen, medeklinkers · 4 [voice] Dezelfde zin op drie afstanden (read three times; relative volume steps) · 5 Luister terug | match, best |
| `speak.voice.clear` Werkkennis: Helder tot het eind | 1 Wegzakkende zinseinden · 2 Overarticuleren als oefening · 3 [voice] Tongbrekers (read) · 4 [voice] Lezen met sterke einden (read; phrase-end drop) | best, order; before and after |
| `speak.voice.room` Gevorderd: Afstemmen op de ruimte | 1 Lawaai op de werkvloer · 2 De vergaderzaal · 3 Teams en telefoon · 4 [voice] Dezelfde boodschap voor zaal en vloer (read twice; volume and pace) | match (setting to adjustment), best |
| `speak.voice.presence` Expert: Eén stem, veel situaties | 1 Tempo, hoogte en volume samen · 2 Energie in het derde uur · 3 Je stemprofiel uit je opnames · 4 [voice] Een kick-off van 60 seconden als captain (free; all four pictures) · 5 Kies twee aandachtspunten | best, all; the two points are kept as his voice plan |

The writer may move a part or change the count within 3 to 8. The level separation in section 2.4 stays.

### 4.2 The voice part

New optional field on a part (it sits next to `teach`, `example`, `ask`):

```js
{ id: 'read', title: 'Lezen met pauzestrepen',
  teach: ['Lees de tekst. Bij elke streep houd je een tel stil. …'],
  voice: {
    kind: 'read',                    // read | hold | glide | free | shadow
    text: 'Vandaag drie punten. | Eén: de lijn stond gisteren twee uur stil. | …',  // read and shadow only
    seconds: 45,                     // the cap of the take
    measure: ['pauses', 'pace'],     // which pictures and numbers to show
    check: ['pauseAtMarks', 'calmPace'],  // self-check items (tap), from a fixed list in i18n
    compare: 'previous',             // previous | baseline | none
  },
  ask: ['c2'] }
```

A part may instead start a drill round: `drill: { id: 'pause', promptId: 'pz07' }`. That round is a normal round (history, round XP, mastery), as `startSayIt` does today.

Done and XP:

- A voice part is done when he made a take with at least 3 seconds of voiced sound (or chose "said it out loud" in the fallback) and answered the self-check. It then gets its part XP like any part. It never fails on a measured number.
- The take's summary goes to `state.voiceLog` (`{ ts, lessonId, partId, kind, lang, stats }`). A voice part is not a drill round: no round XP, no `days` increment, no effect on drill mastery. That keeps quests and rounds meaning what they mean today.
- `parts[partId].ok` follows the part's questions, as in the micro-lesson design; the voice step does not change it.

### 4.3 What gets built in the app

1. **Speaking as a course subject** (1.1 to 1.4): index, tracks, map, module screen with "Oefeningen", home layout, medals and titles, cleaners, sync of `courses.speak` and `voiceLog`, the progress-keep test.
2. **Voice analysis kit**: `src/core/voicestats.js` (pure) and its tests; a capture helper with the constraints and fallbacks of 3.5; analysis in chunks.
3. **Voice picture**: `src/ui/voicepic.js`, an SVG with three lanes (pitch line, volume trace, pause strip) and ↘ → ↗ marks at phrase ends. Colours from CSS tokens, both themes, readable at phone width, with a text summary for screen readers.
4. **Voice part flow** in `src/ui/lesson.js`: start, take with a timer, picture, listen back (the existing player with 1× and 1.25×), self-check, try again, compare with the previous take or the baseline.
5. **Listen-back**: voice takes appear in "Terugluisteren" grouped under "Stem", with the picture next to the player.
6. **Baseline and profile**: the baseline passage in nl and en, the four-week prompt, the trend on the voice module screen.
7. **Validator**: Speaking modules follow the 4 × 4 rule; `voice` fields are checked (kind, `text` for read and shadow, `seconds` 5 to 120, known `measure` and `check` items); every lesson in `speak.voice` has at least one voice part.
8. **Content**: the 16 lessons, en and nl, then the bank.

### 4.4 Test plan

Unit tests (`tests/voicestats.test.js`, synthetic signals generated in the test, no audio files):

- A 200 Hz sine gives a median F0 of 200 Hz within 2 Hz. A 100 Hz and a 300 Hz sine also pass (octave guard).
- A glide from 150 to 300 Hz gives a range of 12 semitones within 0.5.
- Tone, 600 ms silence, tone, 1.2 s silence, tone gives 2 pauses, one of them deliberate, and three phrases with the right lengths.
- Bursts at 4 per second give a syllable rate of 4 within 0.5.
- A phrase ending in a falling glide gives ↘; a rising one gives ↗; a flat one gives →.
- A tone that fades to 40 percent in its last third gives trailing off (and agrees with `loudnessStats`).
- The same signals with white noise at 20 dB SNR still pass, with wider margins.
- Unvoiced noise alone gives no pitch and no phrases (no false voice).
- Short or empty input returns `null`, never throws.

Other tests:

- `tests/progresskeep.test.js`: the speaking test of 1.4.
- `tests/speakmodules.test.js`: the drill-to-module table covers every id in `DRILLS` exactly once; medal mapping (higher of the two); the home has no drill-group fold.
- Validator tests for the `voice` field, as for `parts`.
- Fallback tests: the capability check picks the right tier for each row of 3.5 with stubbed `window` objects.
- Sync tests: `voiceLog` merges by `ts` with its cap, malformed entries dropped.
- e2e (`e2e/smoke.mjs`, Chrome with a fake mic: `--use-fake-device-for-media-stream` and `--use-file-for-fake-audio-capture` with a generated WAV): open the voice module from the map, do a voice part, see the picture, finish the part. The same step counts every network request during the voice part and expects zero, which proves no audio is sent. A second step denies the mic and finishes the part through the fallback.
- On Merijn's phone, by hand (a short checklist in the pilot hand-off): Android Chrome in the browser and as installed PWA; airplane mode during a voice part; does on-device Dutch recognition exist; do the pitch line and endings look right for his own voice; is a take of 60 seconds analysed within about 2 seconds. An iPhone check if one is at hand.

Review: the first build runs and the first topic get an opus review (new pattern, shared code, storage). The other topics get a sonnet content review that checks level separation and the voice part fields.

## 5. Rollout, estimate and risks

### 5.1 Order

1. Merijn answers section 6.
2. App: Speaking as a course subject (4.3 step 1). It ships with no new lessons: the map shows the five modules with their drills, the old progress intact, and "lessons coming" on each module.
3. App: voice analysis kit and picture (steps 2 and 3).
4. App: voice part flow, listen-back, baseline (steps 4 to 7).
5. Content: topic "Tempo en de pauze" (4 lessons). Merijn tries it on his phone; thresholds are tuned.
6. Content: the other three topics of the voice module, then its bank.
7. The other modules, one at a time, each with its level list re-checked, then a bank: **Wat je zegt** first (closest to his assertiveness goal; needs a small hedge-count addition next to the filler count), then Onder druk, Structuren, Gesprek en luisteren.

Steps 5 and 6 can run in parallel on the Max plan when the agents touch different files (one topic per lesson file pair).

### 5.2 Estimate in agent runs

| Step | Runs |
|---|---|
| Speaking subject: build and opus review | 2 to 3 |
| Voice kit and picture: build and opus review | 2 to 3 |
| Voice part flow, listen-back, baseline: build and opus review | 2 to 3 |
| Topic 1 content: write and opus review | 2 |
| Tuning after Merijn tries it | 1 |
| Topics 2 to 4: write and review | 6 |
| Voice bank: write and review | 2 |
| Spoken module check, if Q8 is B | 1 to 2 |
| **Pilot total** | **18 to 22** |
| Each further module: 4 topics write and review, plus bank | about 10 |
| Hedge count for Wat je zegt | 1 |
| **All five modules** | **about 60** |

### 5.3 Risks

| Risk | What we do |
|---|---|
| Measures are wrong or noisy on his phone (gain control, noise, mic) | Relative to his own takes; never pass or fail on a number; confidence cuts; tuning run after he tries it. |
| A number he trusts is wrong and teaches the wrong thing | Show only measures rated medium or better; label "maybe ehm" as a guess; the lesson text always says what to listen for, not what to chase. |
| Mic conflicts on Android | Voice parts never run the recogniser; the existing `micshare` route stays for drills. |
| iPhone quirks (installed PWA mic, ignored constraints) | Fallback tiers; a real-device check in the pilot. |
| Privacy promise broken by recognition | Off by default in the voice module; on-device only when the browser confirms it; the zero-request e2e step. The existing drills' cloud recognition is named in Q5. |
| Old progress lost in the move | Nothing is moved; the progress-keep test; medals and titles only go up. |
| Voice content based on myths | Sources per lesson; the review checks claims (no power-posing hormones, no 7-38-55 rule out of context); health advice stays general and points to a doctor or speech therapist. |
| Voice strain from the exercises | Short takes (cap 120 s), warm-up first, a "stop if it hurts or you get hoarse" line in the breath and stamina lessons. |
| Too much at once | The subject build ships first without new lessons; one topic before the rest; Merijn looks before the other three. |
| State size | `voiceLog` capped at 200 small entries; audio never in the state. |

## 6. Open questions for Merijn

Recommended options are marked ★.

**Q1. The drill list on the Speaking home.**
- A. Drills only inside their modules.
- B. ★ Drills inside their modules, plus one small "Alle oefeningen" link at the bottom of the home. Quick access stays without the crowded fold.
- C. Keep today's fold with the four groups below the map.

**Q2. Which modules.**
- A. The five as proposed, nothing more.
- B. ★ The five now; "Presenteren" as a sixth module later, after the five.
- C. The five plus "Verhalen vertellen" as its own module instead of a topic in Structuren.

**Q3. The first topic of the pilot.**
- A. ★ Tempo en de pauze: the most reliable measures (pauses, pace), and it builds on the existing `pause` and `minute` drills.
- B. Toonhoogte en melodie: the most new and visible (the pitch line), but less reliable at first.
- C. Adem, steun en warming-up: the foundation, but the least to measure.

**Q4. Speech recognition in the voice module.**
- A. ★ Off by default. Transcript features (words per minute, fillers, hedges) only where the browser confirms on-device recognition.
- B. As A, plus an opt-in switch for cloud recognition, with a clear line that the audio then goes to Google or Apple.
- C. Use the cloud recognition as the drills do today.

**Q5. The existing drills already send audio to the browser's recogniser (Google on Android).**
- A. ★ Use on-device recognition automatically where the browser offers it; otherwise as today, with one plain line in settings that says so.
- B. Leave it as it is.
- C. Make speech recognition in all drills an opt-in.

**Q6. Do the voice numbers sync between devices?**
- A. ★ Yes, only the summary numbers per take (pitch level, range, pace, pauses), like other round metrics. Audio never.
- B. No, the voice numbers stay on the phone too.

**Q7. What is the model for shadowing and melody exercises?**
- A. ★ A drawn target line and text marks (stress, pauses, ↘ ↗), plus his own best take as the model. No robot voice for melody.
- B. The phone's text-to-speech voice as the model.
- C. Real human recordings (Merijn records them, or a voice actor). Best sound, but costs time or money.

**Q8. What does gold need in a Speaking module?**
- A. The practice test on the bank only, as in the other subjects.
- B. ★ The practice test plus a spoken module check: one set piece recorded, the pictures shown, a self-rating of 4 or more. It never fails on a measured number.
- C. The spoken check only, no tap test.

**Q9. The four old speaking medals.**
- A. ★ Kept as earned. Structure, conversation and pressure map onto their modules, which show the higher medal; "basics" stays as its own badge on the progress screen.
- B. Kept only as badges on the progress screen; the modules start their own medals from zero.

**Q10. Presence and body language.**
- A. ★ Only where it affects the voice: posture and breath in Hoe je het zegt, nerves in Onder druk.
- B. A topic of its own in Onder druk.
- C. A module of its own later.

**Q11. The baseline passage ("De noordenwind en de zon").**
- A. ★ Recorded in the first lesson, then offered every four weeks to see the trend.
- B. Only when he asks for it.
- C. No baseline; compare each take only with the one before.

## Decisions (Merijn, 10 Dec, multiple choice)

- Q5 recognition in today's drills: use on-device recognition automatically where the browser offers it; otherwise as today, plus a line in Settings that says what happens. (A)
- Q4 recognition in the voice module: off, on-device only when the browser confirms it (follows from Q5). (A)
- Q3 first pilot topic: Tempo en de pauze. (A)
- Q8 gold: tap test plus a spoken module check that never fails on a number. (B)
- Q1 drills on the home: inside modules plus a small "Alle oefeningen" link. (B)
- The other questions (Q2, Q6, Q7, Q9, Q10, Q11) take the recommended option; Merijn may overrule: five modules now with Presenteren later; summary numbers sync, audio never; drawn target line, text marks and his own best take as the model; old medals kept (three map onto modules, basics a badge); body language only where it affects the voice; baseline passage in the first lesson, then every 4 weeks.
