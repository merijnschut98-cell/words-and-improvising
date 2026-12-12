# Model ledger

One line per finished subagent, added by the integrator. Rules and the table to adjust: `2026-11-14-model-routing.md`. Review after about 30 lines.

Outcome: accepted (merged as delivered), sent back N times, redone.

| Date | Task | Model | Tool uses | Duration | Tokens | Outcome |
|---|---|---|---|---|---|---|
| 14 Nov | Fetch Anthropic subagent docs | haiku | 3 | 26 s | 27,020 | accepted, but its summary said a section was missing; its report quoted the verbatim page, which was right |
| 14 Nov | Fetch model-per-role guide | haiku | 2 | 21 s | 23,461 | accepted |
| 14 Nov | Fetch review-cost data (Mesa, Arize) | haiku | 3 | 18 s | 28,102 | accepted |
| 14 Nov | Projects map: model and drawing (v17 task 3) | sonnet (inherited from the session, no explicit parameter) | 46 | 7 min | 174,853 | accepted as delivered; merged v250 |
| 14 Nov | Review pilot module intro pm.plan.intro | sonnet (inherited) | 101 | 20 min | 235,983 | accepted; found a broken sw.js and a generic room, so an improvement round followed |
| 14 Nov | Pilot module intro pm.plan.intro, second segment after a resume | unknown (resumed with SendMessage, no model parameter) | 58 | 12 min | 324,052 | sent back once by its review (room, kit checks) |
| 14 Nov | Review forecast film, second segment after a resume | unknown (resumed) | 26 | 7 min | 221,563 | accepted; merged v249 |
| 14 Nov | Build module screen (v17 task 6) | sonnet (inherited) | 85 | 39 min | 202,161 | in review (opus); e2e only partly verified by the author |
| 14 Nov | Render PM-9: migration and forecast (resumed) | unknown (resumed) | 52 | 59 min | 128,009 | accepted; merged v252, two narration lines split |
| 14 Nov | Improve pilot intro: room, kit, shared map scene | sonnet (inherited) | 103 | 25 min | 382,415 | sent back once: its review found label widths guessed, silent map failures |
| 14 Nov | Review improved pilot intro and kit | opus | 110 | 24 min | 274,803 | accepted with six kit fixes and a trim; merged v253 |
| 14 Nov | Film length review pm1 (11 films, dossiers lacked example answers) | sonnet | 14 | 4 min | 189,991 | accepted |
| 14 Nov | Film length review one1 (13 films, same dossier gap) | sonnet | 17 | 2 min | 166,590 | accepted |
| 14 Nov | Film length review one2 (12 films, same dossier gap) | sonnet | 12 | 3 min | 165,007 | accepted |
| 14 Nov | Film length review two1 (11 films) | sonnet | 15 | 3 min | 185,212 | accepted; re-checked after the dossier fix, no verdict changed |
| 14 Nov | Film length review two2 (10 films) | sonnet | 15 | 2 min | 174,105 | accepted |
| 14 Nov | Review module screen (v17 task 6) | opus | 75+ (report lost in a container restart, read back from its log) | about 20 min+ | 181,396+ | accepted with three navigation fixes; merged v254 |
| 14 Nov | Film length review many1, many2, many3 (40 films) | sonnet | 19, 19, 17 | 5, 4, 3 min | 254,407, 243,647, 214,224 | accepted |
| 14 Nov | Trim four films (Task 18) | sonnet | 78 | 14 min | 258,725 | accepted with three small fixes by its review |
| 14 Nov | Review four trimmed films | sonnet | 82 | 8 min | 258,354 | accepted; found a TPM over-claim, a confusing fuse drawing, a broken fiverules assert |
| 14 Nov | Render PM-10: pm.plan.intro | sonnet | 70 | 23 min | 129,634 | accepted; no pipeline change needed; merged v255 |
| 14 Nov | Build: back to module screen after a lesson (6b) | sonnet | 18 | 3 min | 120,151 | sent back once: its review added the missing red runs and fixed the subject choice; merged v257 |
| 14 Nov | Build field film 1 pm.field.lifecycle and field kit | opus | 156 | 34 min | 421,376 | accepted with fixes by its review; merged v256 |
| 14 Nov | Review field film 1 and field kit | opus | 110 | 22 min | 268,193 | accepted; fixed a kit rule that would have blocked 6 of 11 module titles |
| 14 Nov | Review: back to module screen (6b) | opus | n/a | n/a | n/a | accepted with one fix, wiring tests and e2e steps through real buttons |
| 14 Nov | Render PM-12: pm.field.lifecycle | sonnet | n/a | n/a | n/a | accepted; one narration line padded with 'itself/zelf' to fix a cue; merged v258 |
| 14 Nov | Render PM-11: four trimmed films | sonnet | n/a | n/a | n/a | accepted; ran two renders at once and one overwrote a manifest entry, which it rebuilt (sizes verified); merged v259 |
| 14 Nov | Build: Projects map on subject home (Task 7) | sonnet | n/a | n/a | n/a | accepted with fixes by two opus review runs; merged v262 |
| 14 Nov | Build: calmer speaking home (Task 12 part 1) | sonnet | 21 | 4 min | 127,489 | accepted with fixes by two opus review runs; merged v260 |
| 14 Nov | Kit: short films (Task 4a) | sonnet | 29 | 4 min | 118,631 | accepted with one fix by its review |
| 14 Nov | Review: short films (4a) | opus | 47 | 11 min | 146,005 | accepted; found the video floor too high for the Dutch voice; ran a 30 s film through the real guard |
| 14 Nov | Add tool names to the two overview films | sonnet | 94 | 14 min | 248,878 | accepted with changes by its review (an Expert term swapped, lists of three cut to two) |
| 14 Nov | Review: Projects map on home (first run) | opus | n/a | 53 min | n/a | stopped by an accidental interruption after committing two fixes; finished by a fresh opus agent |
| 14 Nov | Review: calmer speaking home (first run) | opus | 77 | 48 min | 167,331 | stopped by an accidental interruption after committing fixes; finished by a fresh opus agent |
| 14 Nov | Review: tool names in two films (first run) | sonnet | n/a | 10 min | n/a | stopped by an accidental interruption; restarted fresh on sonnet |
| 14 Nov | Review: tool names in two films (restart) | sonnet | n/a | n/a | n/a | accepted; merged into the render branch |
| 14 Nov | Review: calmer speaking home (finish) | opus | n/a | n/a | n/a | accepted; one test gap closed; found a leftover test server serving an old worktree |
| 14 Nov | Build field film 2 pm.field.people | sonnet | 90 | 14 min | 264,708 | accepted with fixes by its review (three non-tools replaced); merged v261 |
| 14 Nov | Review field film 2 | sonnet | n/a | n/a | n/a | accepted |
| 14 Nov | Review: Projects map on home (finish) | opus | 98 | 45 min | 204,881 | accepted; fixed the field film fallback; found that the two rendered videos need a re-render (dark theme, low label contrast); merged v262 |
| 14 Nov | Build field film 3 pm.field.portfolio | sonnet | 89 | 12 min | 290,551 | accepted with fixes by its review; merged v263 |
| 14 Nov | Build: Andon visible (Task 8) | sonnet | 44 | 6 min | 152,599 | accepted with fixes by its review; merged v266 |
| 14 Nov | Review field film 3 | sonnet | 77 | 12 min | 201,498 | accepted |
| 14 Nov | Build field film 4 pm.field.it | sonnet | 99 | 15 min | 349,413 | accepted with two cosmetic fixes; merged v264 |
| 14 Nov | Review field film 4 | sonnet | n/a | n/a | n/a | accepted |
| 14 Nov | Render PM-13: four overview films | sonnet | 66 | 89 min | 136,625 | accepted; every guard passed first time; merged v265 |
| 14 Nov | Review: Andon visible | opus | 91 | 47 min | 193,328 | accepted; added the start-screen greeting, fixed two guide lines on one screen, fixed two e2e steps for several field films |
| 14 Nov | DevOps pronunciation (Task 20) | sonnet | 38 | 6 min | 111,168 | accepted; no separate review (spoken text only, checked by the render's listen guard); merged v266 |
| 14 Nov | Build module intro pm.run.intro (Task 11) | sonnet | 144 | 23 min | 331,227 | accepted with fixes by its review (two tool picks, a map fade bug) |
| 14 Nov | Build module intro pm.intake.intro (Task 11) | sonnet | 150 | 27 min | 379,094 | in review (opus, kit: optional tileUnits; clashes with the run intro's TILE_UNITS 130) |
| 14 Nov | Review module intro pm.run.intro | opus | 76 | 17 min | 208,568 | accepted with four fixes; TILE_UNITS 130 measured safe; found the same map fade bug in the pilot |
| 14 Nov | Render PM-14: pipeline (DevOps voice) and pm.field.it | sonnet | 38 | 45 min | 118,124 | accepted; one narration line rewritten to remove a colon pause; merged v269 |
| 14 Nov | Review module intro pm.intake.intro | opus | 73 | 18 min | 222,687 | accepted with fixes (kit tileUnits hardened, two story reasons added); advised per-film tileUnits over a raised default |
| 14 Nov | Build module intro pm.close.intro (Task 11) | sonnet | 114 | 17 min | 339,315 | accepted with fixes by its review |
| 14 Nov | Build module intro pm.land.intro (Task 11) | sonnet | 147 | 25 min | 342,531 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.close.intro | sonnet | 73 | 9 min | 220,029 | accepted with six small fixes (goal wording after the move, chip spacing, s7 trimmed to its captions) |
| 14 Nov | Review module intro pm.land.intro | sonnet | n/a (report read back from its log after a container restart) | n/a | n/a | accepted with four fixes (s7 to its captions, three SAY rules made unneeded by rewording) |
| 14 Nov | Render PM-15: intake, run and plan intros | sonnet | n/a (read back from its log) | n/a | n/a | accepted; every guard passed first time; disk ran full mid-batch; merged v271 |
| 14 Nov | Fix: subject map spilled out of its card | sonnet | n/a (read back) | n/a | n/a | accepted; cause a deliberate phone bleed in styles.css; labels smaller (7.6 px at 390), Merijn chose a phone layout next; merged v271 |
| 14 Nov | Render PM-16: land and close intros | sonnet | 38 | 30 min | 123,964 | accepted; every guard passed first time; merged v272 |
| 14 Nov | Build: phone layout for the subject map | sonnet | 68 | 18 min | 151,639 | sent back once by Merijn: two per row made the map 3.5 times taller; asked for three per row |
| 14 Nov | Build module intro pm.agile.intro (Task 11) | sonnet | 154 | 23 min | 387,975 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.agile.intro | sonnet | n/a | n/a | n/a | accepted with two fixes (mindset tools from the Expert lesson replaced by the Agile Manifesto; level grid no longer repeats scene content) |
| 14 Nov | Fix: Pages deploy found no artifact (integrator) | opus (session) | n/a | n/a | n/a | build and deploy split into two jobs; v273 deployed |
| 14 Nov | Build: map phone layout, three per row | sonnet | 29 | 8 min | 121,683 | accepted with three fixes by its review |
| 14 Nov | Review: map phone layout | opus | n/a | n/a | n/a | accepted with three fixes (ResizeObserver loop error, observer leak, tap margin at 320); merged v275 |
| 14 Nov | Build module intro pm.devops.intro (Task 11) | sonnet | 104 | 20 min | 366,441 | accepted with fixes by its review (two non-tools replaced, s7 and length trimmed) |
| 14 Nov | Review module intro pm.devops.intro | sonnet | n/a | n/a | n/a | accepted with seven fixes; merged v276 |
| 14 Nov | Build module intro pm.scaled.intro (Task 11) | sonnet | 91 | 16 min | 336,195 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.scaled.intro | sonnet | n/a | n/a | n/a | accepted with seven fixes (WSJF out of the scene, SAY rules 8 to 4, scales made visible); merged v277 |
| 14 Nov | Build module intro pm.itproject.intro (Task 11) | sonnet | 111 | 16 min | 341,975 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.itproject.intro | sonnet | n/a | n/a | n/a | accepted with fixes (story aligned: bought package, our IT team builds on it; selection beat removed); merged v278 |
| 14 Nov | Render PM-17: agile and devops intros | sonnet | 37 | 33 min | 105,516 | accepted; every guard passed first time; found English IT words the Dutch voice blurs (Agile, Daily Scrum, WIP, feature flag); merged v280 |
| 14 Nov | Build module intro pm.stuck.intro (Task 11) | sonnet | 115 | 19 min | 357,493 | accepted with fixes by its review |
| 14 Nov | Audit: calculations at Basis (Task 21 step 1) | sonnet | 73 | 11 min | 333,217 | accepted; Merijn then withdrew the task (simple examples stay); report kept |
| 14 Nov | Review module intro pm.stuck.intro | sonnet | 63 | 8 min | 188,597 | accepted with fixes (two non-tools out, a reason for the team lead's resistance); merged v282 |
| 14 Nov | Build module intro pm.lead.intro (Task 11) | sonnet | 100 | 16 min | 329,090 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.lead.intro | sonnet | 71 | 10 min | 205,834 | accepted with fixes (Cialdini principles out, stakeholder map in; Werkkennis tools moved to the grid); merged v284 |
| 14 Nov | Build: Andon recognisable (status light, name, bubble, introduction) | sonnet | 52 | 11 min | 162,655 | accepted with fixes by its review |
| 14 Nov | Review: Andon recognisable | opus | n/a | about 45 min | n/a | accepted with three fixes (intro swallowed by the sync redraw, true green from the brand's success colour, layout jump); merged v286 |
| 14 Nov | Research: two new Projects modules (Task 14 step 1) | sonnet | n/a | n/a | n/a | accepted; 12 MC decisions kept for Merijn's round the next day |
| 14 Nov | Task 22: English IT words in the Dutch voice | sonnet | 82 | 49 min | 198,550 | accepted; Agile, Daily Scrum, WIP, rollback, versiebeheer fixed; 13 rendered films need a re-render; merged v288 |
| 14 Nov | Render PM-18: stuck and lead intros | sonnet | 45 | 37 min | 108,839 | accepted; every guard passed first time; Redikal Kander and MORE PIES only roughly heard; merged v289 |
| 14 Nov | Build module intro pm.negotiate.intro (Task 11) | sonnet | 91 | 16 min | 325,762 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.negotiate.intro | sonnet | n/a | n/a | n/a | accepted with fixes (a move and a repeated tool swapped, a reason for skipping the inspection); merged v290 |
| 14 Nov | Build module intro pm.outside.intro (Task 11) | sonnet | 114 | 15 min | 325,295 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.outside.intro | sonnet | n/a | n/a | n/a | accepted with fixes (duplicate decision memo out, FAT given the switchboard as reason, map label workaround); merged v291 |
| 14 Nov | Build: UI round (goal line, map highlight, named step, quests, 320 px bar, breadth-first next step) | sonnet | 129 | 67 min | 259,640 | accepted with fixes by its review |
| 14 Nov | Review: UI round and breadth-first next step | opus | 134 | 42 min | 238,182 | accepted with seven fixes (module order after the road, lesson-end next agrees, no async name swap, goal line wording); merged v292 |
| 15 Nov | Task 17 design: complete films (inventory, split rule, kit check, batches) | opus | n/a | n/a | n/a | accepted; 64 films change (27 splits), about 138 renders; six MC decisions kept for Merijn's round |
| 15 Nov | Build module intro pm.portfolio.intro (Task 11) | sonnet | 120 | 20 min | 363,981 | accepted with fixes by its review |
| 15 Nov | Review module intro pm.portfolio.intro | sonnet | n/a | n/a | n/a | accepted with fixes (Werkkennis tools moved to the grid, Basis tools in scenes, a causal error fixed); merged v295 |
| 15 Nov | Build module intro pm.consult.intro (Task 11) | sonnet | 121 | 15 min | 330,894 | accepted with fixes by its review |
| 15 Nov | Review module intro pm.consult.intro | sonnet | 72 | 9 min | 231,228 | accepted with fixes (client problem aligned with portfolio intro, two non-tools replaced, a SAY rule made unneeded); merged v296 |
| 15 Nov | Task 19 step 1: level opener texts (528) | sonnet | 43 | 14 min | 270,606 | accepted with fixes by its review |
| 15 Nov | Review: level opener texts | sonnet | n/a | n/a | n/a | accepted with fixes (68 content or term fixes, all openings varied); found that node validate.js did nothing from the command line and made it run every check; merged v297 |
| 15 Nov | Render PM-20: negotiate, outside, portfolio, consult intros | sonnet | 63 | 63 min | 128,531 | accepted; every guard passed first time; procesingenieurs still unclear; merged v298 |
| 15 Nov | Render PM-19: Dutch re-render after the voice fix (13 films) and scaled and IT-project intros | sonnet | 110 | 3 h 18 min | 207,686 | accepted; three lines reworded to pass the guard; 'IT en agile' still heard as HL by Whisper; merged v299 |
| 15 Nov | Kit: label fit for long map labels in mapScene | sonnet | 62 | 12 min | 185,448 | accepted with fixes by its review |
| 15 Nov | Review: kit label fit | opus | n/a | n/a | n/a | accepted with four fixes (halo clip on descenders, markup guards, $ in replace, generic for every map); 11 films need a re-render; merged v300 |
| 15 Nov | Task 19 step 2: level openers in the app | sonnet | 106 | 53 min | 219,150 | accepted with fixes by its review |
| 15 Nov | Review: level openers in the app | opus | n/a | n/a | n/a | accepted with fixes (cap 1200, passed levels count as seen, 2.5 s load timeout, button labels, unique accessible names); full e2e 111/111; merged v301 |
| 15 Nov | Task 12 part 2: module titles on one line | sonnet | 37 | 14 min | 140,292 | accepted with fixes by its review |
| 15 Nov | Review: module titles | sonnet | n/a | n/a | n/a | accepted with a fix (no title cut off: smaller title below 480 px, two balanced lines below 375 px); full e2e 111/111; it killed a server on port 8123 that may have belonged to another agent; merged v302 |
| 15 Nov | Task 13 step 1: Engineering subject map (four zones) | sonnet | 108 | 86 min | 257,564 | accepted with fixes by its review |
| 15 Nov | Review: Engineering map | opus | n/a | n/a | n/a | accepted with fixes (label-fit test generic, phone map 840 to 741 px); merged v303 |
| 15 Nov | Render PM-21: 11 films re-rendered for the map-label fit; procesingenieurs fixed | sonnet | 86 | 2 h | 170,737 | accepted; every guard passed first time; merged v304 |
| 15 Nov | Build: Engineering field film eng.field.making | sonnet | 150 | 29 min | 449,586 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.making | opus | n/a | n/a | n/a | accepted with fixes (person-scale drawing, a reason for the cartons, mass balance instead of a shared tool, how the stations connect); merged v305 |
| 15 Nov | e2e: free port per run (in-process server) | sonnet | 35 | 90 min | 104,068 | accepted without a separate review (test infrastructure; two parallel mapfit runs and a full smoke 111/111 passed); merged v306 |
| 15 Nov | Render PM-22: eng.field.making | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; merged v307 |
| 15 Nov | Build: Engineering field film eng.field.digital | sonnet | 180 | 28 min | 465,519 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.digital | sonnet | n/a | n/a | n/a | accepted with fixes (map scene trimmed, verbs that fit the tools, MES story aligned); merged v308 |
| 15 Nov | Render PM-23: eng.field.digital | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; tags and gateway heard poorly; merged v309 |
| 15 Nov | Build: Engineering field film eng.field.energy (with kit station labels) | sonnet | 218 | 45 min | 529,863 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.energy | opus | 144 | 20 min | 311,286 | accepted with fixes (station label must shorten its own title, two non-tools replaced, trimmed to ~3:05); merged v310 |
| 15 Nov | Build: first Engineering module intro eng.machining.intro | sonnet | 149 | 36 min | 446,105 | accepted with fixes by its review |
| 15 Nov | Review: eng.machining.intro | opus | 89 | 15 min | 239,841 | accepted with fixes (the map first, a real tool instead of a material, machinists not office staff, trimmed to ~3:05); wrote the rules for the next 25 intros; merged v311 |
| 15 Nov | PM-24: tags/gateway voice and Dutch re-render of eng.field.digital | sonnet | 69 | 30 min | 147,934 | accepted; tags fixed, gateway close; merged v313 |
| 15 Nov | Render PM-25: eng.field.energy and eng.machining.intro | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; lektest, G-code, werkstuknulpunt heard poorly; merged v314 |
| 15 Nov | Build: Engineering intro eng.joining.intro | sonnet | 119 | 24 min | 403,659 | accepted with fixes by its review |
| 15 Nov | Review: eng.joining.intro | sonnet | n/a | n/a | n/a | accepted with fixes (three groups in module order, a real tool instead of a control and a result, the guard drawn with its reason); merged v315 |
| 15 Nov | Build: Engineering intro eng.moulding.intro | sonnet | 124 | 27 min | 429,398 | accepted with fixes by its review |
| 15 Nov | Review: eng.moulding.intro | sonnet | n/a | n/a | n/a | accepted with small fixes (reasons for lit details, cover at field-film scale, trimmed); merged v316 |
| 15 Nov | Build: Engineering intro eng.mechanics.intro | sonnet | 109 | 20 min | 319,204 | accepted with fixes by its review |
| 15 Nov | Review: eng.mechanics.intro | sonnet | n/a | n/a | n/a | accepted with fixes (sling with a reason, rigger no longer hides lit parts, steel rack in view); merged v317 |
| 15 Nov | Build: Engineering intro eng.process.intro | sonnet | 95 | 17 min | 332,941 | accepted with fixes by its review |
| 15 Nov | Voice fix PM-26: G-code, werkstuknulpunt, centreerboor, lektest; re-render two Dutch tracks | sonnet | n/a | n/a | n/a | accepted; listen guard passed; merged v318 |
| 15 Nov | Review: eng.process.intro | sonnet | 55 | 7.5 min | 193,840 | accepted with fixes (processchema replaces apparaatcode as tool, unit operations named, sacks given a reason); merged v318 |
| 15 Nov | Build: Engineering intro eng.drawings.intro | sonnet | 144 | 25 min | 367,315 | accepted with fixes by its review |
| 15 Nov | Review: eng.drawings.intro | sonnet | 61 | 9.5 min | 209,918 | accepted with fixes (tags shown only when named, PID-regelaar "gebruiken", start line); merged v320 |
| 15 Nov | Build: Engineering intro eng.gridbasics.intro | sonnet | 120 | 17 min | 344,365 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridbasics.intro | sonnet | 75 | 9.6 min | 203,161 | accepted with fixes (inverter and panels dropped for kVA, one tool per topic 2 and 3, hedges, operator up to the meter); merged v321 |
| 15 Nov | Build: Engineering intro eng.transformers.intro | sonnet | 98 | 14 min | 317,868 | accepted with fixes by its review |
| 15 Nov | Review: eng.transformers.intro | sonnet | 73 | 8.8 min | 221,564 | accepted with fixes (scene 5 camera, opening group words, reason for cooling ribs, Expert line to lesson titles); merged v322 |
| 15 Nov | Render PM-27: joining, moulding, mechanics, process intros | sonnet | 69 | 63 min | 150,374 | accepted; two Dutch comma pauses reworded; several words heard poorly (vuleenheid, MIG, spuitgieten, unit operations, hardheidsmeting, FEM-plot); merged v323 |
| 15 Nov | Build: Engineering intro eng.switchgear.intro | sonnet | 91 | 17 min | 286,880 | accepted with fixes by its review |
| 15 Nov | Review: eng.switchgear.intro | sonnet | 72 | 13 min | 221,025 | accepted with fixes (hall B agrees with field film and transformers intro, RMU said of a netstation, installer tests the relay, you touch nothing); merged v323 |
| 15 Nov | Build: Engineering intro eng.power.intro | sonnet | 68 | 12 min | 291,182 | accepted with fixes by its review |
| 15 Nov | Review: eng.power.intro | sonnet | 62 | 9.3 min | 176,121 | accepted with one fix (the drawn 10 % label now said in the narration); merged v324 |
| 15 Nov | Build: Engineering intro eng.fluids.intro | sonnet | 113 | 19 min | 370,127 | accepted with fixes by its review |
| 15 Nov | Review: eng.fluids.intro | sonnet | ~75 | n/a | n/a | accepted with fixes (exchanger moved off the motor and hose so hall B agrees, Moody gives the friction factor, hedges, curves cross at the duty point); merged v326 |
| 15 Nov | Build: Engineering intro eng.gridops.intro | sonnet | 85 | 16 min | 329,591 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridops.intro | sonnet | ~45 | n/a | n/a | accepted with fixes (Gevorderd risk beat cut, planner renamed werkvoorbereider, dark hall hedged, drawn labels named); merged v327 |
| 15 Nov | Build: Engineering intro eng.gridplanning.intro | sonnet | 97 | 17 min | 354,264 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridplanning.intro | sonnet | ~60 | n/a | n/a | accepted with fixes (dashed cable given a reason, design topic one tool, CSC chip with full word, labels named, camera); merged v328 |
| 15 Nov | Build: Engineering intro eng.itbasics.intro | sonnet | 115 | 17 min | 326,712 | accepted with fixes by its review |
| 15 Nov | Review: eng.itbasics.intro | sonnet | 85 | 10.6 min | 204,465 | accepted with fixes (seven tools to four, firewall left to cyber, virtuele machine and query, two SAY rules dropped, you at the field-film spot); merged v329 |
| 15 Nov | Voice fix PM-28: vuleenheid, frame, spuitgieten, spuit/sluitunit, hardheidsmeting; eight Dutch tracks re-rendered | sonnet | 115 | 83 min | 241,358 | accepted; all guards passed; MIG, FEM-plot, positioner, Spuitgieten still misheard by Whisper (left, Merijn 15 Nov); merged v330 |
| 15 Nov | Build: Engineering intro eng.ot.intro | sonnet | 98 | 16 min | 359,992 | accepted with fixes by its review |
| 15 Nov | Review: eng.ot.intro | sonnet | 61 | 8.7 min | 214,442 | accepted with fixes (eight tools to four, patching left to cyber, 203 to 182 s, labels only when named, three SAY rules dropped); merged v331 |
| 15 Nov | Build: Engineering intro eng.cyber.intro | sonnet | 102 | 18 min | 377,465 | accepted with fixes by its review |
| 15 Nov | Review: eng.cyber.intro | sonnet | 72 | 9.5 min | 195,743 | accepted with fixes (ways-in beat and board sentence cut, 191 to 181 s, law card as narrated, usb rule dropped); merged v332 |
| 15 Nov | Proposal: Task 14 two Projects modules (pm.approach, pm.formats) | opus | 46 | 8.3 min | 207,331 | proposal written; seven questions to Merijn |
| 15 Nov | Build: Engineering intro eng.lines.intro | sonnet | 45 | 8 min (after resume) | 304,429 | commit blocked by the permission check; committed by the integrator with Merijn's OK; accepted with fixes by its review |
| 15 Nov | Review: eng.lines.intro | sonnet | ~60 | ~25 min | n/a | accepted with fixes (signaalzuil replaces transportband, 198 to 191 s, labels named); merged v335 |
| 15 Nov | Render PM-29: nine Engineering intros (drawings, seven energy, itbasics) | sonnet | 78+ | 2 h 15 min incl. limit pause | 182,923 | accepted; 18 guards passed; one gridplanning line shortened for a cue split; 9 of 37 tool words heard poorly (not chased); merged v336 |
| 15 Nov | Build: Engineering intro eng.industry40.intro | sonnet | 83 | 13 min | 309,448 | accepted with fixes by its review |
| 15 Nov | Review: eng.industry40.intro | sonnet | ~75 | n/a | n/a | accepted with small fixes (unit lit with its card, wèrhaus spelling, en wording, Expert title); merged v337 |
| 15 Nov | Build: Task 14 module pm.approach | sonnet | 116 | 28 min | 447,090 | accepted with fixes by its review |
| 15 Nov | Review: pm.approach | opus | 112 | 15 min | 314,632 | accepted with fixes (PMBOK, Microsoft and ASQ facts corrected to sources, shared definitions identical, eight giveaway answers rebalanced, Dutch); merged v338 |
| 15 Nov | Voice PM-30: Radical Candor (Rèddikal Kender), MORE PIES (More paiz) in pm.lead.intro; Dutch track re-rendered | sonnet | 54 | 36 min | 160,917 | accepted; guard passed; same MORE PIES fix for pm.intake.firsttalk and pm.outside.jargon left for the next Projects render batch (integrator decision); merged v339 |
| 15 Nov | Build: Task 14 module pm.formats | sonnet | 130 | 31 min | 445,001 | accepted with fixes by its review |
| 15 Nov | Review: pm.formats | opus | ~80 | ~15 min | n/a | accepted with fixes (IAF names fetched, works council consent, Diehl & Stroebe, shared definitions, 13 giveaway answers rebalanced, Dutch); uneven seven-tile row kept; merged v340 |
| 15 Nov | Build: Engineering map plant-zone split + zone track list | sonnet | 52 | 11 min | 170,367 | done except MAP_H in 20 film builds (blocked by its brief); accepted with fixes by its review |
| 15 Nov | Review: Engineering map plant-zone split | opus | 125 | 67 min | 219,474 | accepted with fixes (own terracotta zone token, film builds read the sheet from engMap.view, e2e zone list, field films say five zones); merged v341 |
| 15 Nov | Build: Projects intro pm.approach.intro | sonnet | 155 | 22 min | 415,025 | accepted with fixes by its review |
| 15 Nov | Review: pm.approach.intro | sonnet | ~48 | ~25 min | n/a | accepted with fixes (recap scene cut, 184 to 165 s, hedges, sticky notes, spreadsheet rule dropped); merged v342 |
| 15 Nov | Task 17 step K: points kit | opus | 82 | 26 min | 291,167 | accepted with fixes by its review |
| 15 Nov | Review: Task 17 step K | opus | ~75 | ~45 min | n/a | accepted with fixes (one MAX_TOTAL 360, size allowance for all extended films, stronger point check, unit/acronym labels exempt, checkScope 1000x faster); merged v344 |
| 15 Nov | Build: Projects intro pm.formats.intro | sonnet | 113 | 22 min | 326,204 | accepted with fixes by its review |
| 15 Nov | Review: pm.formats.intro | sonnet | ~60 | n/a | n/a | accepted with small trims (171 to 169 s); merged v345 |
| 15 Nov | Build: Engineering field film eng.field.run | sonnet | 128 | 18 min | 371,720 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.run | sonnet | ~45 | ~25 min | n/a | accepted with small fixes (takt is worked out, je watches, hedges, the switch named); merged v346 |
| 15 Nov | Render PM-31: ot, cyber, lines, industry40 intros | sonnet | 84 | 59 min | 151,811 | accepted; all guards passed; two closing lines split for a cue break; 6 tool words heard poorly (not chased); merged v347 |
| 15 Nov | Build: Engineering intro eng.flow.intro | sonnet | 95 | 13 min | 302,109 | accepted with fixes by its review |
| 15 Nov | Review: eng.flow.intro | sonnet | ~40 | ~25 min | n/a | accepted with two small fixes (labels only when named); merged v348 |
| 15 Nov | Build: Engineering field film eng.field.better | sonnet | 120 | 19 min | 378,398 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.better | sonnet | 51 | 7.4 min | 206,952 | accepted with fixes (np-chart story made a pass/fail count, 192 to 186 s, you at the run film position); merged v349 |
| 15 Nov | Build: Engineering intro eng.quality.intro | sonnet | 78 | 11 min | 281,581 | accepted with fixes by its review |
| 15 Nov | Review: eng.quality.intro | sonnet | ~40 | n/a | n/a | accepted with fixes (X-bar/R-kaart replaces turflijst for SPC, Cpk wording, quarantine mark visible); merged v351 |
| 15 Nov | Build: Engineering intro eng.maintenance.intro | sonnet | 98 | 12 min | 294,440 | accepted with fixes by its review |
| 15 Nov | Review: eng.maintenance.intro | sonnet | ~75 | ~25 min | n/a | accepted with two small fixes (operators stress rule, map zoom keeps the zone name); merged v352 |
| 15 Nov | Build: Engineering intro eng.safety.intro | sonnet | 96 | 15 min | 302,610 | accepted with fixes by its review |
| 15 Nov | Review: eng.safety.intro | sonnet | ~75 | ~40 min | n/a | accepted with fixes (LMRA tied to the plan, electrical work and permit pointer beat, start advice corrected); merged v353 |
| 15 Nov | Build: Engineering intro eng.improve.intro | sonnet | 103 | 18 min | 315,670 | accepted with fixes by its review |
| 15 Nov | Review: eng.improve.intro | sonnet | ~75 | n/a | n/a | accepted with fixes (187 to 171 s, proef replaces PDCA as tool, andon cord said, operators rule test added); merged v354 |
| 15 Nov | Build: Engineering intro eng.cost.intro | sonnet | 92 | 13 min | 323,668 | accepted with fixes by its review |
| 15 Nov | Review: eng.cost.intro | sonnet | ~40 | n/a | n/a | accepted with fixes (179 to 173 s, payback dropped as story word, unsupported claim replaced); merged v355 |
| 15 Nov | Build: Engineering intro eng.spc.intro | sonnet | 114 | 17 min | 319,167 | accepted with fixes by its review |
| 15 Nov | Review: eng.spc.intro | sonnet | ~95 | incl. limit pause | n/a | accepted with fixes (capability from weighed values, kepeibiliti rule, signal hedged, 177 to 172 s); merged v356 |
| 15 Nov | Build: Engineering intro eng.reliability.intro | sonnet | 136 | 19 min | 343,541 | accepted with fixes by its review |
| 15 Nov | Review: eng.reliability.intro | sonnet | ~33 | n/a | n/a | accepted with fixes (vormparameter replaces non-term Weibull-fit, failure-finding verb, hedge); merged v357 — last Engineering intro |
| 15 Nov | Voice fix PM-28: poorly heard words in four intros | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Build: pm.field.lifecycle with seven stations + ordinal fixes in four pm intros | sonnet | 106 | 31 min | 330,619 | in review (sonnet) |
| 15 Nov | Review: pm.field.lifecycle (7 stations) | sonnet | 108 | 19 min | 242,738 | accepted with fixes (261 to 242 s, page 298.6 to 283 KB via flatter figures, desk reads as a desk); to merge with render PM-32 |
| 15 Nov | Render PM-32: Projects batch (lifecycle, four ordinal intros, two new intros, MORE PIES in two lesson films) | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Render PM-33: plant zones (two field films, seven intros) | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Task 17 pilot P1: split eng.machining.cnc into four films | sonnet | 211 | 39 min | 550,774 | in review (opus) |
| 15 Nov | Review: pilot P1 cnc split | opus | stopped on the usage limit, work saved | | | |
| 16 Nov | Build: visitor tour page + welcome choice (+ zone-list fix) | sonnet | 76 | 14 min | 194,981 | accepted after one fix round (map crops replaced by zone lists); checked by the integrator; merged v360 |
| 16 Nov | Build: wider desktop layout (>=1024 px) + subject names prominent on the start cards | sonnet | 68 | 14 min | 202,074 | accepted; checked by the integrator; merged v361 |
| 15 Nov | Task 17 pilot P1: split eng.machining.cnc into four films | sonnet | 211 | 39 min | 550,774 | accepted with fixes by its review |
| 16 Nov | Review: pilot P1 cnc split | opus | ~110 | ~2.5 h active (paused overnight) | n/a | pass with 7 fixes (staging truth, repetition, highlights, readout overlap, G91 picture, label sizes, nl/en); tree shake moved into films/_kit/shake.mjs; merged v363 |
| 2026-11-16 | PM-32 render: pm.field.lifecycle, approach/formats intros, intake/plan/run/land intros, MORE PIES nl re-renders | sonnet | ~190 | ~5 h (incl. usage-limit pause) | 213k | done; 16 MP4s guard PASS, merged v364 |
| 2026-11-16 | PM-33 render: eng.field.run, eng.field.better, flow/quality/maintenance/safety/improve/cost/spc/reliability intros | sonnet | 45 | ~69 min | 145k | done; 20 MP4s guard PASS, merged v366 |
| 2026-11-17 | Triage of the 40 Projects lesson films (keep film or text-first) | sonnet | 14 | 2 min | 129k | done; 21 keep, 19 text; integrator flipped pm.plan.risk to keep |
| 2026-11-17 | Task 17 pilot B: extend eng.moulding.cycle | sonnet | 35 | 8 min | 248k | stopped, rightly: 46 points (1,780 words) cannot fit 360 s; ruling: split per D3 (forced); tool counts undercount ~4x, check words vs ~790 budget before each extend |
| 2026-11-17 | Task 17 B1 #2: split eng.joining.arc into four one-lesson films | sonnet | 161 | 26 min | 512k | done (7007748); 49 points claimed, 193-228 s; SAY list for review |
| 2026-11-17 | Task 17 pilot B: split eng.moulding.cycle into four one-lesson films | sonnet | ~120 | ~3.5 h | - | done (f5c7e02); 45 points claimed, 1 reading (pointer); 169-246 s designed |
| 2026-11-17 | Review of the eng.joining.arc split | sonnet | 146 | 22 min | 359k | approved (36d6d02); 6 small fixes; SAY rules for welding standards added by the integrator |
| 2026-11-17 | Review of Task 17 pilot B (eng.moulding.cycle split) | opus | 106 | 20 min | 292k | approved (ee692d7); 8 fixes incl. card rows a beat late, blank displays, empty stage, scrap truth, padded tour cut (246 to 224 s); integrator added the PA6 rule and dropped the size allowance |
| 2026-11-17 | Kernzin batch 1: pm.intake, plan, run, land, lead (80 lessons) | sonnet | 49 | 5 min | 158k | done (75a3acf); review dispatched |
| 2026-11-17 | Review of kernzin batch 1 (pm.intake, plan, run, land, lead) | sonnet | 35 | - | - | done (6641155); 32 of 80 changed, ~8 claimed what the lesson does not say |
| 2026-11-17 | Kernzin batch 2: pm.agile, approach, close, consult, devops, formats (96 lessons) | sonnet | 46 | 4 min | 188k | done (2d85685); review dispatched |
| 2026-11-17 | Review of kernzin batch 2 (pm.agile, approach, close, consult, devops, formats) | sonnet | 55 | 25 min | - | done (53ec0d8); 13 lessons changed, mostly nl/en mismatches and overstated claims |
| 2026-11-17 | Kernzin batch 3: pm.itproject, negotiate, outside, perform, portfolio, scaled, stuck (112 lessons) | sonnet | ~95 | ~45 min | - | done (36fabb2); review dispatched |
| 2026-11-21 | Render of the four cnc pilot films (Task 17 P1) | sonnet | ~146 | ~3 h render (plus usage-limit pause) | 173k | done (94472ba); 8 guard PASS; integrator re-encoded to CRF 34 before upload |
| 2026-11-21 | Review of kernzin batch 3 (pm.itproject … pm.stuck) | sonnet | ~60 | - | 292k | done (5ae9ff2); 16 lessons changed (hedges, conditions, core) |
| 2026-11-21 | Design pass for Merijn's v18 points | opus | 41 | 13 min | 233k | done (fd85259); docs/superpowers/specs/2026-11-21-v18-design.md, 10 MC questions |
| 2026-11-21 | v18 F2: question standard and lint | sonnet | ~30 | 20 min | - | done (ad51e0e); 5,498 findings, ratchet baseline; review dispatched |
| 2026-11-21 | v18 F4: method families and DMAIC fix (pm.approach + intro film) | sonnet | ~45 | 20 min | - | done (08099a8); 14 methods in 4 families + hybrid, DMAIC as project structure; review dispatched, render after |
| 2026-11-21 | v18 F1: question kinds engine (best, all, gap, order, match) | sonnet | ~45 | - | - | done (9b47ec0); 1187 tests; opus review dispatched |
| 2026-11-21 | Review of v18 F2 (question standard and lint) | sonnet | ~45 | ~30 min | - | done (04fda51); lint moved to scripts/, tuned, new nobody rule; 5,609 findings baseline |
| 2026-11-21 | Review of v18 F4 (method families, approach intro film) | sonnet | 47 | 7 min | 146k | approved (cbf7fd0); 3 small fixes (choose line, 8D scope); integrator added SAY rules; render dispatched |
| 2026-11-21 | Review of v18 F1 (question kinds engine) | opus | ~40 | 7 min | - | approved (855db1f); 6 fixes: word-bank typo, digits, ij and spacing, number guard, best pre parity, focus |
| 2026-11-21 | v18 D1: DMAIC proposal (road, pm.measure, pm.analyse) | opus | ~40 | 11 min | - | done (4c3e002); 5 MC questions for Merijn |
| 2026-11-21 | v18 F3: skip recurring reviews (option A, three controls) | sonnet | ~45 | ~8 min | - | done (0c5339e); opus review dispatched (storage, sync) |
| 2026-11-21 | v18 T1: bank and blueprint schema and validator | sonnet | ~50 | ~30 min | - | done (3b92ab0); opus review dispatched |
| 2026-11-21 | Render of pm.approach.intro (v18 F4) | sonnet | ~37 | 14 min | - | done (fa59852); both guard PASS, DMAIC heard as letters |
| 2026-11-21 | Review of v18 F3 (review skip) | opus | 38 | 4 min | 136k | approved (b5e3505); 4 fixes (guide light after skip, settings order, double button, wording) |
| 2026-11-21 | Kernzin batch 4: eng.cost, cyber, drawings, fluids, gridbasics, gridops (96 lessons) | sonnet | ~90 | two sessions (usage-limit pause) | - | done (8835625); review dispatched |
| 2026-11-21 | Review of v18 T1 (bank schema and validator) | opus | ~40 | 6 min | - | approved (8572f90); fixes: banklist.js so a failed load throws, gap-free ids, bank id helpers, quote rules (6 words, gist allowed) |
| 2026-11-21 | Review of kernzin batch 4 (eng.cost … eng.gridops) | sonnet | ~60 | two sessions (usage-limit pause) | - | done (8caec5d); 26 of 96 changed (hedges, units, five rules, narrowed claims) |
| 2026-11-21 | v18 G1: picture kit and lesson pictures field | sonnet | - | two sessions (usage-limit pause) | - | done (52e7cac); families table in pm.approach; review dispatched |
| 2026-11-21 | Review of v18 G1 (picture kit) | sonnet | - | - | - | approved (912f1e6); 4 fixes (grid labels, cycle overlap, hyphenation, tone bars) |
| 2026-11-21 | v18 T2: practice test engine and screen | sonnet | ~95 | ~1 h 50 min | - | done (c8c9ba9); opus review dispatched with three rulings (earlier pick, score on last answer, smoke count) |
| 2026-11-21 | Kernzin batch 5: eng.gridplanning, improve, industry40, itbasics, joining, lines (112 lessons) | sonnet | ~70 | - | - | done (5ee2961); review dispatched |
| 2026-11-21 | v18 P0: pilot module pass on pm.plan (questions, bank, blueprint) | sonnet | ~85 | 25 min | - | done (7c2df77); 160 questions rewritten, 43-item bank, lint 157 to 0; opus review dispatched |
| 2026-11-22 | Review of kernzin batch 5 (eng.gridplanning … eng.lines) | sonnet | ~53 | ~45 min | 329k | done (a5bfd33); 17 lessons changed (hedges, wider claims, partial lists, recall focus) |
| 2026-11-22 | Review of v18 T2 (practice tests) | opus | ~80 | ~1.5 h active (plus usage-limit pause) | - | approved (69ff752); rulings built (test pick between modules, score at last answer, smoke count); fixes: order-independent sync merge, result focus and scroll, gold wording; test answers not counted against the review cap |
| 2026-11-22 | Kernzin batch 6: eng.maintenance, mechanics, ot, power, process, quality (97 lessons) | sonnet | 71 | 10 min | 330k | done (b229bea); review dispatched |
| 2026-11-22 | Review of v18 P0 (pm.plan pilot pass) | opus | ~95 | ~1.5-2 h active (plus usage-limit pause) | - | approved (af0a3ab); 17 nobody-options replaced, 1 untaught key, 8 best whys, ~25 length tells; key-longest 2.7 % nl / 8 % en; screen test made kind-aware |
| 2026-11-22 | v18 T3: AI extra practice tests | sonnet | ~67 | 12 min | 271k | done (c5fc1a8); lint rules moved to src/core/questionlint.js; opus review dispatched |
| 2026-11-22 | Review of kernzin batch 6 (eng.maintenance … eng.quality) | sonnet | ~55 | ~35 min | - | done (49e7f83); 32 lessons changed (wider claims, hedges, units, full lists) |
| 2026-11-24 | Kernzin batch 8: eng.safety, spc, switchgear, transformers (64 lessons) | sonnet | 37 | 7 min | 217k | done (7565318); worktree started stale, reset to head; review dispatched |
| 2026-11-24 | Review of kernzin batch 8 (eng.safety … eng.transformers) | sonnet | 26 | 5 min | 222k | approved with fixes (3fd8d03); 21 lessons changed (wider claims, hedges, missing limits, a false DGA claim, grammar) |
| 2026-11-24 | Kernzin batch 7: eng.machining, moulding, reliability (64 lessons) | sonnet | 57 | 6.5 min | 214k | partly committed (3e16094 reliability); machining and moulding commits refused by the permission check, waiting on Merijn |
| 2026-11-24 | v18 T3 rebuild: AI extra practice tests (first build lost, never pushed) | sonnet | 67 | 25 min | 252k | done (2be0867); 39 new tests; opus review dispatched with seven rulings |
| 2026-11-24 | Review of v18 T3 (AI extra tests) | opus | 98 | ~45 min (mostly e2e) | 229k | approved with fixes (5c22c4a); output caps, cache budget, apply at last answer, flagged not counted as misses, T2 e2e answer loop for all kinds, e2e/out untracked; 3 Today-card e2e and flair step fail on baseline too |
| 2026-11-25 | Review of kernzin batch 7 (eng.machining, moulding, reliability) | sonnet | 24 | 4.5 min | 190k | approved with fixes (753e07a); 17 lessons changed (wider claims, hedges, attribution, grammar); moulding.machine "zes stappen" not named in the lesson |
| 2026-11-28 | pm.scaled clarity audit and rewrite proposal | opus | - | - | - | done (d6f9b7d); five worst problems, Hoogveld running example, build cut S1a-S4, five questions for Merijn |
| 2026-11-27 | v18 P-n: module pass pm.approach (questions, bank, blueprint, DMAIC, pictures) | sonnet | - | - | - | done (ea45476); 160 questions, 40-item bank, lint 131 to 0, 4 pictures; review dispatched (results recovered after a container restart) |
| 2026-11-27 | v18 P-n: module pass pm.intake (questions, bank, blueprint, DMAIC, Measure plan in charter, pictures) | sonnet | - | - | - | done (a834fcc); 160 questions, 44-item bank, lint 156 to 0, 4 pictures; review dispatched |
| 2026-11-28 | Review of module pass pm.intake | sonnet | 48 | 9 min | 297k | approved with fixes (b6f5e3b); ~45 edits: key-longest 41 % to 17 %, 6 weak options, 6 stem/key mismatches, b28 level |
| 2026-11-28 | Review of module pass pm.approach | sonnet | 63 | 11 min | 293k | approved with fixes (3205164); 17 lesson slots and 16 bank items fixed (two answers open, nobody-options, give-aways, length), 3 blueprint traps; D2b notes in the DMAIC proposal section 7 |
| 2026-11-28 | pm.scaled S1a: topics safe and portfolio rewritten (Maasveld Netbeheer example), 11 pictures, lpm retired | sonnet | 90 | 25 min | 376k | done (4b65c67); film removed from why/roles, old film data patched as stopgap; opus review dispatched |
| 2026-11-28 | v18 P-n: module pass pm.run (first agent) | sonnet | - | - | - | stopped on the 5-hour limit after questions, bank, openers (c54f206) |
| 2026-12-03 | Finish module pass pm.run (pictures wired, DMAIC sentences) | sonnet | 41 | 4 min | 167k | done (2b6417f) |
| 2026-12-03 | Review of module pass pm.run | sonnet | 42 | 9 min | 282k | approved with fixes (8c4009a); distractors, 3 two-answer items incl. b36, key-longest 24 % to 12 %, DMAIC tautology fixed |
| 2026-11-28 | v18 P-n: module pass pm.land (first agent) | sonnet | - | - | - | stopped on the 5-hour limit after questions, DMAIC, 9 pictures (3ab85eb) |
| 2026-12-03 | Finish module pass pm.land (bank, blueprint, key lengths) | sonnet | 74 | 16 min | 309k | done (eaa7267); 40-item bank, key-longest 24 % to 12 %; review dispatched |
| 2026-12-03 | Opus review of pm.scaled S1a (after a usage-limit restart) | opus | ~162 | 17 min | 312k | approved with fixes (a019fa6); old PI film off piplanning, Kanban 'Ready', predictability rule, horizons, example consistency, key-longest 66 % to 23 %, nonsense options; take-along in proposal section 7 |
| 2026-12-03 | Review of module pass pm.land | sonnet | 57 | 12 min | 283k | approved with fixes (548f4ae); 3 soft spots ruled, ~15 nobody-options and a second defensible answer replaced, b6/b37 best items, DMAIC sentence in each topic's Basis lesson, savings picture added |
| 2026-12-03 | pm.scaled S1b, pm.close pass, pm.formats pass (first agents) | sonnet | - | - | - | all three stopped on the 5-hour limit; WIP saved as commits (aa01b9c, d7b6b0b, d455cd2) |
| 2026-12-04 | Finish pm.scaled S1b (hybrid, alternatives; nexus/spotify retired) | sonnet | 97 | 16 min | 290k | done (386b6a9); hybrid film taken off stagegate/longlead (orphaned); opus review dispatched |
| 2026-12-04 | Finish module pass pm.close | sonnet | 125 | 19 min | 106k | done (3a5dc01); bank 40/lang, 8 pictures, DMAIC sentences, lint 0; review dispatched |
| 2026-12-04 | Review of module pass pm.close | sonnet | 48 | 6 min | 273k | approved with fixes (9616fbe); v13 fixture verified against pre-pass files, nobody-options and an unclear key fixed, b10/b17 meaning restored, key tells lengthened, two openers aligned |
| 2026-12-04 | Review of pm.scaled S1b (hybrid, alternatives) | opus | 85 | 14 min | 298k | pass after fixes (56238c4); one hybrid timeline, LeSS timebox cut, Cooper and Solution Train introduced, partly-true distractors replaced, facts checked against sources |
| 2026-12-04 | Finish pm.formats pass; D2 map mechanism | sonnet; opus | - | - | - | both stopped on the 5-hour limit; formats WIP saved as 2183219 (pass-formats-3), D2 had no commits |
| 2026-12-04 | Finish module pass pm.formats (resumed after limit) | sonnet | - | - | - | done (eb7c7a9); bank 40/lang, 8 pictures, DMAIC toolbox sentences, lint 170 to 0; review dispatched |
| 2026-12-04 | Review of module pass pm.formats | sonnet | 53 | 9 min | 259k | approved with fixes (b17f37d, committed by the integrator with Merijn's OK); fixture verified, contradicting key, nobody-options, best items without runner-up fixed |
| 2026-12-04 | pm.scaled S2 bank and blueprint | sonnet | - | - | - | built, checks green, not committed (git commit refused by the permission check); waits for Merijn |
| 2026-12-04 | Review of pm.scaled S2 bank | sonnet | 29 | 4 min | 161k | sound with fixes (a56d52d); b19 best to mc, b27 parallel options, b33 gap wording, NL b32 key shortened |
| 2026-12-04 | D2 DMAIC map mechanism (resumed after limit) | opus | ~75 | - | - | done (fce52ef on dmaic-d2), 16 tests added, held until D3; opus review next |
| 2026-12-04 | Opus review of D2 map mechanism | opus | - | - | - | passed after two fixes (4655f80); other maps byte-identical, D3 simulated; held until D-int |
| 2026-12-04 | D2b route lessons for the DMAIC road | sonnet | - | - | - | done (044a3c1 on dmaic-d2b); 2 film tests red (pm.approach.intro asserts old terms), held; review next |
| 2026-12-04 | Review of D2b route lessons | sonnet | 25 | 2.5 min | 138k | passed after fixes (5345e7b); b6 and two lesson keys shortened, leftover "stage" wording; D2 and D2b merged on dmaic-int (8edbe12) |
| 2026-12-04 | D3a build pm.measure | sonnet | 147 | 42 min | 99k | done (d879024 on dmaic-d3a); field film needs a Measure station; opus review next |
| 2026-12-04 | Opus review of pm.measure (D3a) | opus | 88 | 16 min | 331k | passes after fixes (53a524b); Little, GRR, Cpk, percentile, run rule facts fixed, running example aligned; caught that Q4 B (delivery lesson) was not built |
| 2026-12-06 | pm.measure delivery lesson per Q4 B (resumed after limit) | sonnet | - | - | - | done (4fd218c on d3a-delivery); enough content moved to plan and people, 5 bank items added; review next |
| 2026-12-06 | Review of pm.measure delivery lesson | sonnet | 25 | 2 min | 121k | sound (69324d1); b42/b43 sources fixed; D3a merged into dmaic-int (6a4f60d) |
| 2026-12-06 | D3b build pm.analyse | sonnet | 155 | 38 min | 293k | built (7ca6a3b on dmaic-d3b, committed by the integrator after the permission check refused the agent); review next |
| 2026-12-06 | Review of pm.analyse (D3b) | sonnet | 97 | 15 min | 360k | passed after fixes (e7f1bd4); running example reconciled (3.6 days = 2.5 + 1.1), numbers, p-value wording, Dutch titles and house terms, key positions spread; merged into dmaic-int (545ee34) |
| 2026-12-06 | Rebuild and render pm.approach.intro and pm.field.lifecycle | sonnet | - | - | - | stopped at the pause (Merijn); WIP aea7b36 on dmaic-films, tests green, lifecycle render and film review open |
| 2026-12-06 | Film triage list (read-only) | haiku | 16 | 3 min | 146k | done: Projects 12 keep / 70 remove, Engineering 118 keep / 26 remove (lesson rows); 35 films without a rendered video; awaiting Merijn |
| 2026-12-06 | Remove films per triage | sonnet | 45 | 6 min | 122k | done: 74 Projects and 26 Engineering lesson films off, 51 unused film pages dropped; Engineering commit (8e6f30f) by the integrator after the permission check refused it; focused review next |
| 2026-12-06 | Focused review of film removal | sonnet | 11 | 1 min | 103k | sound, no fixes; borderline lessons checked in en, six-lesson spot-check skipped (film asserts already pin the points in the text); merged |
| 2026-12-06 | Practice test no-repetition rule (resumed after limit) | sonnet | 13 | 2 min | 151k | done, 1350 pass; no copies found in the 8 Projects banks; opus review next |
| 2026-12-06 | Review of practice test no-repetition rule (shared code) | opus | 52 | 7 min | 167k | fix first: 6 bugs fixed (openTests offered bankless tests, variant cap on real size, AI top-up, number-stripped copy check found 4 copies, variant ids, real-bank test); merged |
| 2026-12-06 | Bank eng.gridbasics (40 items per language, 3 variants) | sonnet | 71 | 17 min | 304k | done, 1356 pass; b16 load-shedding order flagged; review next |
| 2026-12-06 | Review of bank eng.gridbasics | sonnet | 39 | 9 min | 250k | fix first: 10 items rewritten (b16 load shedding, b3/b22/b32/b14/b17/b9/b34/b13 too close to lessons, b23 variant numbers); merged |
| 2026-12-06 | Bank eng.switchgear (40 items per language, 0 variants) | sonnet | 51 | 18 min | 325k | done, 1357 pass; F-gas and NEN 3840 facts flagged; review next |
| 2026-12-06 | Review of bank eng.switchgear | sonnet | 47 | 9 min | 258k | fix first: 7 items too close to lessons rewritten, F-gas checked on EUR-Lex (putting into operation), b10/b11/b28 assumptions stated; merged |
| 2026-12-06 | Bank eng.transformers (40 items per language, 0 variants) | sonnet | 57 | 19 min | 351k | done, 1358 pass; listed lesson items first; review next |
| 2026-12-06 | Review of bank eng.transformers | sonnet | 41 | 9 min | 231k | fix first: 10 items too close to lesson sums rewritten, lesson numbers changed in 4, real Tier 2 limits in b36, nl units; merged |
| 2026-12-07 | Bank eng.power (40 items per language, 0 variants; resumed after limit) | sonnet | 23 (resume) | 8 min | 318k | done, 1359 pass; review next |
| 2026-12-07 | Review of bank eng.power | sonnet | 45 | 16 min | 314k | fix first: 15 items rewritten (lesson copies), 2 factual errors (b37 dew point, b38 incoherent stem), 6 smaller fixes; merged |
| 2026-12-07 | Bank eng.fluids (40 items per language, 0 variants) | sonnet | 60 | 24 min | 104k | done, 1360 pass; review next |
| 2026-12-07 | Review of bank eng.fluids (resumed after limit) | sonnet | 19 (resume) | 3 min | 200k | pass with fixes: 3 lesson echoes rewritten (b5, b23, b32), b22 wording; steam values confirmed; merged |
| 2026-12-07 | Bank eng.gridops (40 items per language, 0 variants) | sonnet | 63 | 22 min | 360k | done, 1361 pass; flagged a possible lesson error on compensation; review next |
| 2026-12-07 | Review of bank eng.gridops (with the new calculation cap) | sonnet | 61 | 14 min | 298k | fix first: 18 items rewritten, 3 changed; calculation items down to 2; compensation lesson checked against Netcode 8.8, correct (13 h is EUR 55); unconfirmed lesson facts no longer carry an item; merged |
| 2026-12-07 | Calculation cap validator (ratchet) + eng.gridbasics rewrite to 2 calculation items | sonnet | 51 | 9 min | 200k | done, 1364 pass; 9 items replaced; validator checked by the integrator |
| 2026-12-07 | Review of the gridbasics calculation rewrite (9 items) | sonnet | 21 | 3 min | 131k | 2 items reworked (b12 re-skin of a recall, b29 unconfirmed 2027 tariff claim); merged |
| 2026-12-09 | eng.switchgear bank rewrite to 2 calculation items | sonnet | 38 | 11 min | 253k | done, 1364 pass; 14 items replaced, removed from the calc pending list |
| 2026-12-09 | Review of the switchgear calculation rewrite | sonnet | 30 | 6 min | 174k | sound with fixes: b5 defensible distractor, b9 and b33 lesson echoes, b20 GWP basis, b39 premise; merged |
| 2026-12-10 | Micro-lessons design | opus | ? | ? | ? | done: parts in lessons, append-only recall ids, union sync of parts, XP 15 shared + 5 bonus, 900 ms finish, kinds mix rules, pilot eng.gridbasics; merged |
| 2026-12-10 | Calc rewrite eng.transformers bank | sonnet | 50 | 12 min | 224k | done: 24 calc items to 2, 21 items replaced; review next |
| 2026-12-10 | Micro-lessons design (fill-in) | opus | 51 | 9 min | 249k | see line above |
| 2026-12-10 | Calc rewrite eng.power bank | sonnet | 70 | 16 min | 317k | done: 15 counted (+11 hidden) calc items to 2; review next |
| 2026-12-10 | Calc rewrite eng.fluids bank | sonnet | 63 | 18 min | 331k | done: 17 counted (+13 hidden) calc items to 2; review next |
| 2026-12-10 | Review transformers calc rewrite | sonnet | 41 | 9 min | 201k | merge after fixes: 5 items too close to lessons rewritten, distractors fixed; calc 1; merged |
| 2026-12-10 | Review power calc rewrite | sonnet | 39 | 6 min | 184k | merge after fixes: b13 stem was 'undefined', b22 made one-step, b15/b27 too close to lessons, b12/b24/b39 facts; calc 2; merged |
| 2026-12-10 | Review fluids calc rewrite | sonnet | 53 | 10 min | 182k | approved after fixes: b13 one step, b39 no sum, b9 lesson example replaced, distractors and key lengths; calc 1; merged. All Engineering banks within the calc cap |
| 2026-12-10 | Write eng.gridplanning bank | sonnet | 45 | 17 min | 336k | done: 40 items, 1 calc, 0 variants; review running |
| 2026-12-10 | Build micro-lessons mechanism | sonnet | 94 | 18 min | 102k | done: micro.js, partfinish, applyPart/settleParts, union sync, checkParts, 70 tests; opus review running |
| 2026-12-10 | Small UI task (home tidy, coming chips, gold note) | sonnet | 69 | 27 min | 209k | done: 5 points, e2e updated; review running |
| 2026-12-10 | Review eng.gridplanning bank | sonnet | 36 | 9 min | 217k | merge after fixes: 11 items rewritten (7 too close to lessons, b5 MV/LV, b24 years, b40 claim); merged |
| 2026-12-10 | Review UI home tidy | sonnet | 45 | 15 min | 127k | approve with fix: 320 px sideways scroll on topic path, shorter coming labels; merged. Stale e2e step 'flair: perfect module check' (checkEntry has no caller) noted |
| 2026-12-10 | Opus review micro-lessons build | opus | 112 | 30 min | 260k | merge after fixes: "null" text in finish moment, part pins now a real guard, split lessons may not keep lesson-level teach, fixture leak; old-client and 3-device merge property tests; e2e/micro.mjs; merged |
| 2026-12-10 | Split gridbasics topic power (micro pilot) | sonnet | 55 | 10 min | 260k | done: 4 lessons in 5-6 parts, 2 retypes, 1 calc kept; opus review running |
| 2026-12-10 | Write eng.flow bank | sonnet | 47 | 15 min | 273k | done: 40 items, 1 calc, 0 variants; review running |
| 2026-12-10 | Review eng.flow bank | sonnet | 51 | 12 min | 254k | rework: 21 of 40 rewritten (echoed lessons); merged |
| 2026-12-10 | Opus review power topic split | opus | 94 | 16 min | 258k | merge after fixes: derivations removed, load film starts at scene 5, questions moved to the part that teaches them, openers, offline film-part bug in lesson.js; merged |
| 2026-12-10 | Split gridbasics topic grid | sonnet | 44 | 10 min | 253k | done: 4 lessons in 4-5 parts, module calc at cap 4; review running |
| 2026-12-10 | Review grid topic split | sonnet | 37 | 5 min | 177k | approve with 3 fixes (path teach gave r0 answer, backbone distractor, nl wording); merged |
| 2026-12-10 | Write eng.quality bank | sonnet | 53 | 19 min | 320k | done: 40 items, 1 calc, per-item difference list; review running |
| 2026-12-10 | Speaking modules design | opus | 29 | 9 min | 194k | done: design, 11 MC questions for Merijn; merged |
| 2026-12-10 | Review eng.quality bank | sonnet | 41 | 11 min | 251k | rework: 12 rewritten, 9 partial (echoed lessons); b20 now tap; merged |
| 2026-12-10 | Split gridbasics topic rules | sonnet | 57 | 13 min | 276k | done: 4 lessons in 5 parts, no retypes, roles film dropped; review running |
| 2026-12-10 | DMAIC live: merge, flow check, renders | sonnet | 86 | 27 min | 208k | done: conflicts resolved, both films flow-checked and rendered; 6 bank copies left (brief forbade bank edits) |
| 2026-12-10 | Fix DMAIC bank copies | sonnet | 31 | 5 min | 148k | done: 6 flagged + 12 number-swaps rewritten; many became num sums, opus review checks calc load |
| 2026-12-10 | Review rules topic split | sonnet | ? | ? | ? | approve with 8 fixes (teach answers in stems, weak distractors, arguable order); merged |
| 2026-12-10 | Opus review DMAIC branch | opus | 143 | 18 min | 348k | merge after fixes: bank sums 12→4 and 10→2, paraphrases, phase pill; merged on local dmaic-ready, waits for film storage decision |
| 2026-12-10 | Build Speaking modules pilot (step 1) | sonnet | ? | ? | 216k | done: speak subject, voicestats, Tempo en de pauze, on-device recognition; opus review running |
| 2026-12-10 | Split + review gridbasics topic congestion | sonnet | 49+? | 15 min+? | 319k+? | sound after fixes: silly distractors, stems echoing teach, scarcity r6 rewritten; merged. Unpinned slots changed kind (scarcity r0, options r0/r1, transition r1): accepted, low risk |
| 2026-12-10 | Opus review Speaking pilot speak.voice topic 1 | opus | 148 | 30 min | 296k | ready after 8 fix commits (voiceLog sync loss, mic races, boot recognition check, medal loop, lint, content); merged |
| 2026-12-10 | Bank pm.agile | sonnet | 27 | 10 min | 252k | 40 items per language, 0 variants, checks green; to review |
| 2026-12-10 | Film cleanup: intros to text, delete list | sonnet | 24+? | 10 min+? | 222k+? | 41 intros to text, 2 kept; delete list 69 films 548 MiB; to opus review |
| 2026-12-10 | Review pm.agile bank | sonnet | 29 | 5 min | 168k | 4 rewritten (echoes), 2 sharpened; merged |
| 2026-12-10 | Bank pm.lead | sonnet | 34 | 12 min | 240k | 40 items per language, 0 variants; to review |
| 2026-12-10 | Review pm.lead bank | sonnet | 52 | 12 min | 252k | 9 echoes rewritten, typed num to tap, option lengths evened (correct longest 0 of 21); merged |
| 2026-12-10 | Opus review film cleanup (first run) | opus | 91 | 12 min | 227k | stopped by Merijn's interrupt; restarted fresh |
| 2026-12-10 | Bank pm.stuck (first run) | sonnet | ? | ? | ? | stopped by interrupt; restarted fresh |
| 2026-12-10 | Bank pm.stuck | sonnet | 40 | 12 min | 275k | 40 items, 4 variants; to review |
| 2026-12-10 | Review pm.stuck bank | sonnet | 30 | 9 min | 226k | 26 of 40 rewritten (echoes of lesson text/examples); merged |
| 2026-12-10 | Bank pm.negotiate | sonnet | 43 | 16 min | 308k | 40 items, 0 variants; to review |
| 2026-12-10 | Bank eng.process | sonnet | 45 | 18 min | 310k | 42 items, 0 calc; to review |
| 2026-12-10 | Review pm.negotiate bank | sonnet | 40 | 15 min | 315k | 30 of 40 rewritten (echoes, option lengths); merged |
| 2026-12-10 | Review eng.process bank | sonnet | 48 | 16 min | 305k | 31 of 42 rewritten (echoes, length cues, trivial order items); 1 calc item; merged |
| 2026-12-10 | Opus review film cleanup (restart) | opus | 89 | 41 min | 202k | ready after fixes: speak.voice intro, Dutch intro fixes, fallback and race e2e, stray null on test start screen; merged with DMAIC |
| 2026-12-10 | Bank pm.outside | sonnet | ? | ? | ? | 42 items; to review |
| 2026-12-10 | Bank eng.maintenance | sonnet | ? | ? | ? | 42 items; to review |
| 2026-12-10 | Review pm.outside bank | sonnet | 34 | 11 min | 235k | 17 rewritten, 6 tidied (fewer echoes than before with the echo definition in the brief); merged |
| 2026-12-10 | Review eng.maintenance bank | sonnet | 45 | 11 min | 259k | 21 rewritten, 7 tidied; merged |
| 2026-12-10 | Bank pm.consult | sonnet | 42 | 16 min | 275k | 42 items; to review |
| 2026-12-10 | Review pm.consult bank | sonnet | 37 | 10 min | 285k | 21 rewritten, 11 tuned, Dutch fixes; merged |
| 2026-12-10 | Bank eng.safety | sonnet | 49 | 18 min | 309k | 40 items; to review |
| 2026-12-10 | Bank eng.mechanics | sonnet | 42 | 22 min | 92k | 40 items; to review |
| 2026-12-10 | Review eng.safety bank | sonnet | 36 | 10 min | 243k | 19 rewritten, length cues removed, testgen test made robust; merged |
| 2026-12-10 | Review eng.mechanics bank | sonnet | ? | ? | ? | 7 rewritten, 6 edited, PMI fact fixed; merged |
| 2026-12-10 | Bank eng.drawings | sonnet | 32 | 13 min | 280k | 40 items; to review |
| 2026-12-10 | Bank eng.improve | sonnet | 65 | 18 min | 332k | 40 items; to review |
| 2026-12-10 | Bank pm.portfolio | sonnet | 41 | 19 min | 341k | 40 items; to review |
| 2026-12-10 | Review pm.portfolio bank | sonnet | ? | ? | ? | 8 rewritten (fewest so far), 2 nl fixes; merged |
| 2026-12-10 | Review eng.drawings bank | sonnet | ? | ? | ? | 31 rewritten (echoes, silly distractors, calc item dropped); merged |
| 2026-12-10 | Review eng.improve bank | sonnet | ? | ? | ? | 10 rewritten, 9 correctness fixes; merged |
| 2026-12-10 | Bank pm.devops (writer) | sonnet | 31 | 13.5 min | 286k | 40 items, checks green, sent to review |
| 2026-12-10 | Review pm.devops bank | sonnet | 13+ (resumed) | 5 min (last run) | 238k | 18 rewritten (echo, select-all from lesson lists, silly distractors); merged |
| 2026-12-10 | Review eng.reliability bank | sonnet | 11+ (resumed) | 6 min (last run) | 298k | 19 rewritten, 9 tidied; merged |
| 2026-12-10 | Review eng.spc bank | sonnet | 20+ (resumed) | 7 min (last run) | 291k | 25 of 42 rewritten, blueprint aligned; merged |
| 2026-12-10 | Bank pm.itproject (writer) | sonnet | 47 | 15.6 min | 295k | 40 items, 3 tap calc items, checks green, sent to review |
| 2026-12-10 | Review pm.itproject bank | sonnet | 46 | 9.5 min | 269k | 14 rewritten (lesson examples, re-asked questions, pitfall distractors); merged |
| 2026-12-10 | Bank eng.lines (writer) | sonnet | 45 | 21.6 min | 340k | 48 items, checks green, sent to review |
| 2026-12-10 | Bank eng.cost (writer) | sonnet | 57 | 22.1 min | 358k | 42 items, 1 calc item, checks green, sent to review |
| 2026-12-10 | Review eng.lines bank | sonnet | 62 | 17.6 min | 329k | 30 of 48 rewritten, blueprint aligned; merged |
| 2026-12-10 | Review eng.cost bank | sonnet | 50 | 17.3 min | 331k | 27 of 42 rewritten; blueprint traps for b20, b21, b34 still to align; merged |
| 2026-12-10 | Bank pm.perform (writer) | sonnet | 38 | 20.2 min | 338k | 40 items, checks green, sent to review |
| 2026-12-10 | Review pm.perform bank | sonnet | 31 | 8.3 min | 255k | 15 rewritten, blueprint aligned; merged |
| 2026-12-10 | Bank eng.itbasics (writer) | sonnet | 57 | 16.6 min | 330k | 40 items, checks green, sent to review |
| 2026-12-10 | Bank eng.joining (writer) | sonnet | 72 | 25.8 min | 162k | 48 items, checks green, sent to review |
| 2026-12-10 | Review eng.itbasics bank | sonnet | 56 | 12.9 min | 284k | 17 rewritten, length cues and key positions fixed, blueprint aligned; merged |
| 2026-12-10 | Bank eng.ot (writer) | sonnet | 40 | 15.5 min | 299k | 42 items, checks green, sent to review |
| 2026-12-10 | Review eng.joining bank | sonnet | 66 | 19.4 min | 91k | 16 rewritten, 11 reworded, 4 kind conversions, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Bank eng.cyber (writer) | sonnet | 51 | 17 min | 337k | 42 items, checks green, sent to review |
| 2026-12-10 | Review eng.ot bank | sonnet | 60 | 19.6 min | 355k | 16 rewritten, ~15 reworded, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Bank eng.industry40 (writer) | sonnet | 47 | 15.7 min | 305k | 40 items, checks green, sent to review |
| 2026-12-10 | Review eng.cyber bank | sonnet | 71 | 15.6 min | 313k | 23 of 42 rewritten, b22/b30 legal items checked against lesson, blueprint aligned; merged |
| 2026-12-10 | Bank eng.machining (writer) | sonnet | 65 | 27.1 min | 171k | 48 items, checks green, sent to review |
| 2026-12-10 | Review eng.industry40 bank | sonnet | 46 | 20 min | 367k | ~30 rewritten, b29 calc order replaced, key positions balanced, lint cleared; merged |
| 2026-12-10 | Bank eng.moulding (writer) | sonnet | 46 | 22.8 min | 98k | 48 items, checks green, sent to review |
| 2026-12-10 | Align eng.cost blueprint | sonnet | 17 | 3.6 min | 133k | all 16 cells aligned to reviewed items; merged |
| 2026-12-10 | Borrowed-film audit (read-only) | haiku | 21 | 5.7 min | 167k | 84 borrowed, 75 keep, 9 drop; list for Merijn |
| 2026-12-10 | Review eng.machining bank | sonnet | 84 | 16.9 min | 350k | 19 rewritten, 9 reworded, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Review eng.moulding bank | sonnet | 56 | 18.2 min | 103k | 15 rewritten, ~20 reworded, length cues fixed in ~35 items, kinds rebalanced; merged |
| 2026-12-10 | Fix stale smoke e2e steps | sonnet | 115 | 42 min | 199k | 5 stale steps fixed (test only), smoke 114 ok; check-screen decision parked; merged |
| 2026-12-11 | Design: split shared films per lesson | opus | 64 | 13.4 min | 259k | design doc, pilot eng.joining.spot, 7 open questions; merged |
| 2026-12-11 | Remove the old module check; micro.mjs in smoke (+ review fixes) | sonnet | 36 | 25.3 min | 166k | merged; smoke ok except the known Spreken height step |
| 2026-12-11 | Review: module check removal | opus | 23 | 2.6 min | 136k | merge; 1 medium (celebration e2e), 2 low; fixed |
| 2026-12-11 | Review: film split step 0 (validator ratchets) | opus | 14 | 2.6 min | 120k | merge after fixes: 2 medium, 3 low |
| 2026-12-11 | Film split step 0: validator ratchets (+ review fixes) | sonnet | 24 | 5.1 min | 157k | merged; 84 lessons, 35 films, 2 start scenes, 3 stale lessons on ratchets; 12 render-pending |
| 2026-12-11 | Debug: Spreken home height smoke step | sonnet | 19 | 5.9 min | 106k | date-dependent (weekend boss card +102 px); smoke step seeded per weekday; merged |
| 2026-12-11 | Film split pilot eng.joining.spot: room, 2 own films, 2 text lessons (+ review fixes) | sonnet | 130 | 30 min | 190k | merged; L1 ~244 s, L2 ~160 s (kit estimate); render next |
| 2026-12-11 | Review: film split pilot | opus | 45 | 6.2 min | 211k | merge after fixes: 2 high (L2 numbers on L1 chart; spoken arithmetic), 3 medium; fixed |
| 2026-12-11 | Render batch: eng.joining.spot, eng.joining.spotwear (nl, en) | sonnet | 23 | 19.7 min | 119k | listen guard PASS x4 (WER 2.6-9.4 %); nl 238 s and 148 s; uploaded, bytes verified |
| 2026-12-11 | Lesson question lint: eng.safety, eng.ot | sonnet | 29 | 8.3 min | 211k | 308 → 69 findings; ~95 questions; merged after review |
| 2026-12-11 | Review: lint eng.safety, eng.ot | sonnet | 21 | 3.9 min | 170k | merge after 6 fixes (two defensible answers, echo, parity) |
| 2026-12-11 | Lesson question lint: eng.cyber, eng.improve | sonnet | 28 | 10 min | 225k | 272 → 2 findings; ~107 questions; merged after review |
| 2026-12-11 | Review: lint eng.cyber, eng.improve | sonnet | 27 | 4.4 min | 170k | merge after 8 fixes (second defensible answers, forced distractors, catchball stem) |
| 2026-12-11 | Lesson question lint: pm.stuck, pm.outside | sonnet | 35 | 10 min | 201k | 286 → 69 findings; ~95 questions; merged after review |
| 2026-12-11 | Review: lint pm.stuck, pm.outside | sonnet | 29 | 6.8 min | 179k | merge after 15 fixes (defensible distractors, nl/en stem mismatch, giveaways) |
| 2026-12-11 | Lesson calc items to reasoning: eng.flow, eng.cost | sonnet | 31 | 10.3 min | 163k | 20 of 30 lessons within the cap; 10 pinned slots wait for the micro split; merged after review |
| 2026-12-11 | Review: calc rewrite eng.flow, eng.cost | sonnet | 27 | 8.3 min | 188k | merge after fixes: keys spread over positions, lengths evened, 2 setups anchored in the lesson, defensible distractors replaced |
| 2026-12-11 | Lesson question lint: pm.consult, pm.negotiate | sonnet | 46 | 15.9 min | 274k | 311 → 1 findings; 108 questions; merged after review |
| 2026-12-11 | Review: lint pm.consult, pm.negotiate | sonnet | 29 | 4.3 min | 211k | merge after 7 fixes (defensible distractors, key length, nl/en term) |
| 2026-12-11 | Lesson question lint: pm.lead, pm.portfolio | sonnet | 27 | 10.1 min | 225k | 310 → 41 findings; 59 questions; merged after review |
| 2026-12-11 | Review: lint pm.lead, pm.portfolio | sonnet | 27 | 4.6 min | 165k | merge after 8 fixes (defensible distractors, nl/en parity) |
| 2026-12-11 | Lesson calc items to reasoning: eng.process, eng.fluids | sonnet | 30 | 6.8 min | 197k | 19 lessons within the cap; 7 pinned wait for the micro split; merged after review |
| 2026-12-11 | Lesson question lint: eng.itbasics, eng.industry40 | sonnet | 30 | 11.7 min | 233k | all findings cleared; 50 questions; merged after review |
| 2026-12-11 | Review: calc rewrite eng.process, eng.fluids | sonnet | 19 | 5.8 min | 154k | merge after 12 fixes (arithmetic made reasoning, key positions, defensible distractors) |
| 2026-12-11 | Review: lint eng.itbasics, eng.industry40 | sonnet | 30 | 7.6 min | 188k | merge after 14 fixes (true statements as distractors, giveaways, stem changes) |
| 2026-12-11 | Lesson question lint: eng.drawings, eng.reliability | sonnet | 36 | 12.4 min | 253k | 189 → 0 findings; ~55 questions; merged after review |
| 2026-12-11 | Review: lint eng.drawings, eng.reliability | sonnet | 24 | 5 min | 162k | merge after 4 fixes (defensible distractors, nl grammar) |
| 2026-12-11 | Lesson calc items to reasoning: eng.transformers, eng.spc | sonnet | 31 | 8.7 min | 188k | 13 lessons within the cap; transformers.principle pinned; merged after review |
| 2026-12-11 | Review: calc rewrite eng.transformers, eng.spc | sonnet | 9 | 1.8 min | 118k | merge after fixes (key positions spread, a number not in the lesson removed, a silly distractor) |
| 2026-12-11 | Lesson question lint: pm.itproject, eng.gridops | sonnet | 41 | 12.2 min | 278k | 237 → 22 findings; 87 questions; merged after review |
| 2026-12-11 | Review: lint pm.itproject, eng.gridops | sonnet | 33 | 6 min | 163k | merge after 10 fixes (defensible distractors, nonsense options, key length) |
| 2026-12-11 | Lesson question lint: eng.process, eng.fluids | sonnet | 32 | 10.7 min | 259k | 136 → 0 findings; 71 questions; merged after review |
| 2026-12-11 | Review: lint eng.process, eng.fluids | sonnet | 23 | 5.7 min | 173k | merge after 6 fixes (defensible distractors, odd-one-out key, stem made specific) |
| 2026-12-11 | Lesson question lint: eng.flow, eng.cost | sonnet | 32 | 8.9 min | 190k | 140 → 0 findings; merged after review |
| 2026-12-11 | Review: lint eng.flow, eng.cost | sonnet | 18 | 4.8 min | 147k | merge after 6 fixes (stem copied a bank item, defensible distractors, key length, nl/en gap) |
| 2026-12-11 | Lesson question lint: eng.transformers, eng.spc | sonnet | 30 | 9.4 min | 195k | 167 → 39 findings (offtopic heuristics left); ~61 questions; merged after review |
| 2026-12-11 | Review: lint eng.transformers, eng.spc | sonnet | 13 | 2.7 min | 120k | merge after 2 fixes (one-sided ppm figure as near-key, a defensible tan delta distractor) |
| 2026-12-11 | Unslop UI/UX audit and plan (plan only, no code) | opus | 71 | 10.1 min | 208k | light slop; 6 phases, 7 decisions for Merijn; plan merged |
| 2026-12-11 | Lesson calc items to reasoning: eng.drawings, eng.reliability | sonnet | 29 | 6.5 min | 196k | 18 lessons cleared; reliability.rcm pinned; merged after review |
| 2026-12-11 | Review: calc rewrite eng.drawings, eng.reliability | sonnet | 15 | 2.3 min | 139k | merge after 3 fixes (missing trigger figure, key echoing stem, a distractor that also proved conformity) |
| 2026-12-11 | Lesson question lint: pm.perform (+ pm.outside, pm.stuck leftovers) | sonnet | 36 | 8.5 min | 213k | pm.perform 105 → 0; outside/stuck leftovers false positives; merged after review |
| 2026-12-11 | Review: lint pm.perform, pm.stuck | sonnet | 13 | 3.9 min | 124k | merge after 4 distractor fixes and 2 nl/en mismatches |
| 2026-12-11 | Second-pass lint: eng.safety, eng.ot, pm.portfolio, pm.lead | sonnet | 23 | 4.8 min | 136k | 16 questions; mostly false positives left; merged after review |
| 2026-12-11 | Review: second-pass lint eng.safety, eng.ot, pm.lead | sonnet | 13 | 5.8 min | 107k | merge after 2 fixes (absolute word in a distractor, an arguably correct pre distractor) |
| 2026-12-11 | Dutch decimal comma in UI numbers (numfmt) | sonnet | 18 | 3.5 min | 113k | shared formatter, i18n args; merged after opus review |
| 2026-12-11 | Head check (read-only) | haiku | 1 | 0.1 min | 84k | done; not needed |
| 2026-12-11 | Review: decimal comma (shared i18n) | opus | 36 | 28 min | 145k | approve with fixes (en calib_fair regression, 4 missed nl spots); full smoke all good |
| 2026-12-11 | Fix practice test intro count (spec.size vs drawn) | sonnet | 31 | 24 min | 120k | draw moved to intro, test added; smoke cut off by time limit; merged after review |
| 2026-12-11 | Review: practice test intro count | sonnet | 17 | 32 min | 104k | merge after 1 fix (failed intro load needed two taps); full smoke all good |
| 2026-12-11 | Film split: pm.devops.pipeline (own film) + fourkeys (text, 2 pictures) | sonnet | 50 | 6 min | 261k | merged after review |
| 2026-12-11 | Review: film split pm.devops | sonnet | 20 | 2 min | 130k | approve after 1 fix (beat s5.4 now says its claim) |
| 2026-12-11 | Film split: pm.agile (forecast, flowsteer, board, wip, flowmetrics own films) | sonnet | 93 | 17 min | 133k | merged after review |
| 2026-12-11 | Review: film split pm.agile | sonnet | 59 | 9 min | 203k | approve after small fixes (unclear antecedents, panel overflow, one point added to wip) |
| 2026-12-11 | Render: pm.devops.pipeline (nl 180 s, en 189 s) | sonnet | 18 | 18.5 min | 98k | guards passed; uploaded and verified by integrator |
| 2026-12-11 | Film split: eng.machining part 1 (processes, cutting, turnfinish, turncell) | sonnet | 104 | 19 min | 107k | partial (milling, drilling, tooling left); merged after review |
| 2026-12-11 | Review: film split eng.machining part 1 | sonnet | 82 | 12.5 min | 300k | approve after fixes (narration matched to scenes, arithmetic removed from readouts, gap-beat cards, card overlap) |
| 2026-12-11 | Micro split: eng.transformers (16 lessons, 4 topics) | sonnet | 73 | 24 min | 357k | 5 parts per lesson, mixed kinds, principle off calc list; merged after opus review |
| 2026-12-11 | Review: micro split eng.transformers | opus | 60 | 17.7 min | 279k | merge after fixes (a wrong percentage, faded examples still asking sums, Duval example giving the answer away, 13 practice checks added, a part moved) |
| 2026-12-11 | UI phase 1 quick wins (quiet buttons, button variants, icons, glosses, scaleX bars, empty chart) | sonnet | 52 | 27 min | 163k | smoke all good; merged after opus review |
| 2026-12-11 | Review: UI phase 1 | opus | 44 | 29 min | 161k | approve; 2 layout fixes (welcome dot spacing, test-screen back button width); full smoke all good |
| 2026-12-11 | Film split: eng.moulding (9 own films, 11 text, 3 ids retired) | sonnet | 194 | 43 min | 230k | merged after review |
| 2026-12-11 | Review: film split eng.moulding | sonnet | 126 | 15 min | 358k | approve after fixes per family (working steps off readouts, gap-beat cards, close-up camera, dead stage code trimmed) |
| 2026-12-11 | Micro split: eng.gridops (16 lessons, 4 topics) | sonnet | 61 | 25 min | 369k | merged after opus review |
| 2026-12-11 | Review: micro split eng.gridops | opus | 49 | 10 min | 245k | pass after small fixes (select-all options spread, recall using example numbers, sums as facts, wording) |
| 2026-12-11 | Film split: eng.machining part 2 (milling, drilling, tooling: 8 films, 4 text) | sonnet | 169 | 34 min | 250k | reviewed, merged |
| 2026-12-11 | Review: eng.machining part 2 film split | sonnet | 117 | 14 min | 353k | spoken sums removed, gap beats fixed, table to 2 cols |
| 2026-12-11 | Micro split: eng.fluids (16 lessons, 4 topics) | sonnet | 61 | 32 min | 113k | reviewed, merged |
| 2026-12-11 | Review: eng.fluids micro split | sonnet | 39 | 15 min | 268k | 15 select-all reordered, fillers rewritten, 2 teach numbers changed |
| 2026-12-11 | Render: pm.agile forecast, flowsteer, board, flowmetrics, wip | sonnet | 33 | 61 min | 110k | 4 rendered and uploaded; wip failed nl listen guard |
| 2026-12-11 | Select-all order rule (validator, ratchet) and lesson fixes in 4 modules | sonnet | 55 | 11 min | 140k | reviewed, merged; 79 bank items on the ratchet |
| 2026-12-11 | Review: select-all order rule | opus | 22 | 7 min | 140k | approved; message language and stale-key test fixed |
| 2026-12-11 | Fix and render pm.agile.wip (nl sentence split) | sonnet | 17 | 22 min | 103k | guards pass, uploaded, bytes verified |
| 2026-12-11 | Film split: eng.joining (bolting, bonding, production: 6 films, 6 text) | sonnet | 194 | 42 min | 355k | reviewed, merged |
| 2026-12-11 | Review: eng.joining film split | sonnet | 40 | 9 min | 309k | spoken sums cut, gap beats fixed, rivets scene 3 trimmed |
| 2026-12-11 | Render: eng.moulding tooling, mouldparts, polymers, fillers | sonnet | 6+ | 19 min after resume | 131k | 3 rendered and uploaded; fillers failed nl listen guard |
| 2026-12-11 | Film split: eng.lines (5 families: 13 films, 9 text) | sonnet | 162 | 46 min | 325k | reviewed, merged |
| 2026-12-11 | Review: eng.lines film split | opus | 135 | 22 min | 96k | note panels drawn, oee_auto beat map fixed, working steps cut |
| 2026-12-11 | Render: eng.moulding machine, screw, warpage, setup, defects | sonnet | 7+ | 63 min after resume | 123k | 4 rendered and uploaded; defects failed nl listen guard |
| 2026-12-11 | Fix and render eng.moulding.fillers and defects | sonnet | 31 | 42 min | 119k | both guards pass, uploaded, bytes verified |
| 2026-12-11 | UI phase 2: type and spacing | sonnet | 14+ | 35 min after resume | 154k | reviewed, merged |
| 2026-12-11 | Review: UI phase 2 | opus | 103 | 58 min | 233k | fold titles sentence case, option padding, test holes closed; smoke same as base |
| 2026-12-11 | Render: 12 eng.machining films | sonnet | 26 | 112 min (incl. limit break) | 138k | all guards pass, uploaded, bytes verified; 2 narration lines reworded |
| 2026-12-11 | Render: 6 eng.joining films | sonnet | 40 | 92 min | 121k | all guards pass (2 nl sentences split), uploaded, bytes verified |
| 2026-12-11 | UI phase 3: result moments | sonnet | 76 | 46 min | 212k | reviewed, merged |
| 2026-12-11 | Review: UI phase 3 | opus | 46 | 36 min | 163k | goal line last, medal on a miss shown quietly, screen-reader score, smoke tightened |
| 2026-12-11 | UI phase 5: map homes and module screen | sonnet | 85 | 23 min | 268k | reviewed, merged |
| 2026-12-11 | Review: UI phase 5 | opus | 79 | 47 min | 211k | bars placed off the drawings, done colour contrast, 5 smoke steps updated |
| 2026-12-11 | UI phase 4: speaking home | sonnet | 73 | 64 min | 225k | reviewed, merged |
| 2026-12-11 | Review: UI phase 4 | sonnet | 22 | 24 min | 126k | course-today style restored; no other loss |
| 2026-12-11 | Render: 13 eng.lines films | sonnet | 47 | 158 min | 134k | all guards pass (plc sentence split), uploaded, bytes verified; kit id regex allows underscore |
| 2026-12-11 | Micro split eng.switchgear | sonnet | 56 | 18 min | 93k | 16 lessons in 4-5 parts, 6 num slots retyped, 0 calc; sonnet review running |
| 2026-12-11 | Review: micro split eng.switchgear | sonnet | 41 | 7 min | 211k | merge after small fixes: a check moved to the part that teaches it, 2 examples ahead of their part, 3 level openers; recall kinds mc+match only (mix lives in checks) |
| 2026-12-11 | UI phase 6: film and match | sonnet | 79 | 34 min | 192k | built; stale smoke film step fixed; reviewed, merged |
| 2026-12-11 | Review: UI phase 6 | opus | 39 | 15 min | 144k | merge after fix: figure give-up race at 9-10 s and leaked bridge listeners; smoke film step fix confirmed correct |
| 2026-12-11 | Micro split eng.power | sonnet | 81 | 30 min | 148k | 16 lessons x 5 parts, 9 slots retyped, 4 calc, lesson-calc-pending cleared for power; reviewed, merged |
| 2026-12-11 | Review: micro split eng.power | sonnet | 44 | 10 min | 240k | merge after fixes: 4 examples/checks ahead of their part, 2 examples repeating a recall question, sync-speed formula moved, 2 order checks, opener |
| 2026-12-11 | Micro split eng.gridplanning | sonnet | 76 | 20 min | 113k | 16 lessons x 5 parts, 4 slots retyped, 4 num, 11 lessons cleared from lesson-calc-pending; reviewed, merged |
| 2026-12-11 | Review: micro split eng.gridplanning | sonnet | 36 | 6 min | 252k | merge after fixes: 2 asks ahead of their part, 3 order checks with swappable steps, key spread, 2 openers; lint unchanged (script counts bank too) |
| 2026-12-11 | Film split step 6b: eng.power.motor, eng.mechanics | sonnet | 139 | 22 min | 254k | 3 own films, 2 text lessons with pictures; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 6b | sonnet | 61 | 6 min | 238k | pass with fixes: spoken sums and repeats cut (stress 182→162 s, strength 289→246 s), motors film moved to part field, opener frame filled, picture heads |
| 2026-12-11 | Film split step 7: energy families | sonnet | 163 | 31 min | 320k | 10 own films (incl. 3 gridbasics trims), installations to text; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 7 | sonnet | 60 | 7 min | 223k | approve with small fixes: 2 spoken number runs, redundancy connector, ATR85 reading, a weakened assert restored |
| 2026-12-11 | Film split step 6a: eng.maintenance.failure, eng.quality.tolerance, eng.quality.spc | sonnet | 132 | 29 min | 347k | 5 own films, 4 text lessons with pictures; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 6a | sonnet | 95 | 11 min | 338k | approved with fixes: spoken sums cut, 15 card overlaps fixed; condition film still ~2x the design length |
| 2026-12-12 | Trim film eng.maintenance.condition | sonnet | 35 | 7 min | 180k | 237 s to 186 s, all 14 points kept, 2 overlaps fixed; merged |
| 2026-12-12 | Render: eng.power.motors, eng.mechanics.stress, strength | sonnet | 23 | 57 min | 116k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.maintenance.condition, eng.quality.variation, capability | sonnet | 33 | 62 min | 120k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.quality.spc, eng.spc.tampering, eng.switchgear.devices | sonnet | 34 | 71 min | 113k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.switchgear.protection, selectivity, eng.gridbasics.load | sonnet | 23 | 55 min | 105k | all guards pass (1 selectivity sentence split); uploaded, bytes verified |
| 2026-12-12 | Render: 4 eng.gridplanning films (loadflow, redundancy, flex, storage) | sonnet | 76 | 171 min | 141k | all guards pass (2 nl sentences split); 2 container restarts, renders redone; uploaded, bytes verified |
| 2026-12-12 | Render: eng.gridbasics.path, congestion | sonnet | 25 | 51 min | 108k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.joining.arc, metallurgy (transformers.principle skipped: stale build assert) | sonnet | 44 | 36 min | 132k | guards pass (1 arc nl sentence split); uploaded, bytes verified |
| 2026-12-12 | Render: eng.moulding.cavities, cooling, cycle | sonnet | 33 | 39 min | 124k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Fix stale film eng.transformers.principle | sonnet | 23 | 3 min | 122k | s4 formula replaced by the micro-split wording, asserts updated; reviewed, merged; render next |
| 2026-12-12 | Review: eng.transformers.principle fix | sonnet | 24 | 4 min | 137k | sound; spoken sums in s7 and s9 removed, s4 repeat reworded, s5 sentence split |
| 2026-12-12 | Render: eng.transformers.principle | sonnet | 15 | 18 min | 102k | guards pass, no sentence changed; uploaded, bytes verified; render-pending now empty |
| 2026-12-12 | Clarity standard + rewrite eng.gridbasics topic power | opus | 63 | 17 min | 284k | done: standard, dangling-ref validator rule, 3 of 4 lessons rewritten (load film-frozen) |
| 2026-12-12 | Review clarity standard + power topic | sonnet | 14 | - | - | ready; fixed typo, grammar, an order step, rule 1 and rule 6 slips (ae2b731) |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic congestion | sonnet | 39 | 9 min | 213k | done; congestion lesson film-frozen (questions and terms only) |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic grid | sonnet | 40 | 13 min | 235k | done; path film-frozen (questions and terms only); lint baseline lowered |
| 2026-12-12 | Why design (unslop) with mockups | opus | 26 | 5 min | 163k | done; recommends B (why as lead line + optional unfold) |
| 2026-12-12 | Review clarity topic congestion | sonnet | 30 | 6 min | 168k | ready; fixed Netcode→Systeemcode, solar growth figure, faded example logic; film-pinned congestion text left for rebuild |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic rules | sonnet | 39 | 13 min | 246k | done; no film, lint lowered |
| 2026-12-12 | Review clarity topic rules | sonnet | 29 | 4 min | 161k | ready; removed unverified outage minutes, fixed tariff date, GOTORK claim, dangling text |
| 2026-12-12 | Review clarity topic grid | sonnet | 27 | 9 min | 162k | path film-pinned (not ready there); levels, balance, backbone fixed and fact-checked |
| 2026-12-12 | Help ladder design ('Snap ik niet' andon + AI ask) | opus | 30 | - | - | done; doc + 9 mockups, 8 decisions for Merijn |
| 2026-12-12 | Build why lead line (B) + power topic whys | sonnet | 35 | 8 min | 199k | done; checkWhy, ratchet 112 lessons |
| 2026-12-12 | Review why build | opus | 22 | - | - | ready; content fixes (jargon, repeats, whyMore trimmed), ratchet cap test, e2e widened |
| 2026-12-12 | Build AI ask backend (edge function, migration; not deployed) | sonnet | 30 | 6 min | 217k | built; opus security review running |
| 2026-12-12 | Build 'Snap ik niet' andon + simpler texts (voltage) | sonnet | 43 | 7 min | 198k | done |
| 2026-12-12 | Review 'Snap ik niet' andon (storage, sync) | opus | 33 | - | - | approved after fixes: taps lost on ids with underscores, cap tie order, two simpler texts corrected |
| 2026-12-12 | Security review AI ask backend | opus | 42 | 8 min | 228k | safe behind kill switch after fixes: errors that cost money now count, worst-case bound, pending expiry, UTC cap month, scoped revoke, delete rules, no account link in usage |
| 2026-12-12 | Build AI ask client control | sonnet | 31 | 6 min | 184k | built on ask-client; held until deploy (Merijn: tomorrow) |
| 2026-12-12 | Speaking items: bankless test rows, module drills + coming topics, speak reviews in dueFor | sonnet | 39 | 7 min | 158k | done |
| 2026-12-12 | Review speaking items | sonnet | 15 | - | - | approved after fix: speak home reviews row now starts the due course questions |
| 2026-12-12 | Why moved under the text as a fold 'Waarom werkt het zo?' | sonnet | 13 | 2 min | 120k | done; gist bold again, cap 40 words / 3 sentences |
| 2026-12-12 | Power topic: whys as mechanism, simpler for every block (basics, load, voltage, profile) | sonnet | 29 | 12 min | 177k | done; beer-foam picture replaced |
| 2026-12-12 | Simpler texts for 12 gridbasics lessons (110 blocks) | sonnet | 18 | 11 min | 200k | done; review running |
| 2026-12-12 | Voice topic 2 (Toonhoogte en melodie) build | sonnet | 52 | 15 min | 260k | done |
| 2026-12-12 | Review voice topic 2 + whys as mechanism, fact-check | sonnet | 22 | 5 min | 163k | ready after fixes; merged v630 |
| 2026-12-12 | Review simpler texts for 12 gridbasics lessons | sonnet | 19 | 9 min | 189k | 38 texts fixed per language (wrong-way pictures, overclaims, terms); merged v632 |
| 2026-12-12 | Mechanism whys for 12 gridbasics lessons | sonnet | 17 | 10 min | 180k | done; review running |
| 2026-12-12 | Review gridbasics mechanism whys | sonnet | 20 | 7 min | 147k | 22 whys fixed (sea-cable capacitance, public ownership, hospital exemption); integrator softened teach 'are exempt' to 'can be exempt' |
| 2026-12-12 | pm.consult as micro lessons (clarity, why, simpler) | sonnet | 76 | 34 min | 123k | done; review running |
| 2026-12-12 | pm.portfolio as micro lessons (clarity, why, simpler) | sonnet | 78 | 36 min | 165k | done; review running |
| 2026-12-12 | Review pm.consult micro lessons | sonnet | 39 | 11 min | 214k | fixes: 2 wrong answer keys, a wrong-way simpler, pronouns, distractors; integrator corrected the payment-term date to 1 July 2022 (older contracts 2023) |
| 2026-12-12 | Review pm.portfolio micro lessons | sonnet | 41 | 9 min | 208k | fixes: CD3 plumber picture pointed the wrong way, saturation picture, CD3 example date, pronouns |
| 2026-12-12 | pm.approach as micro lessons (clarity, why, simpler) | sonnet | 93 | 46 min | 242k | done; review running |
| 2026-12-12 | pm.intake as micro lessons (clarity, why, simpler) | sonnet | 96 | 44 min | 181k | done; review running |
| 2026-12-12 | Review pm.intake micro lessons | sonnet | 32 | 8 min | 221k | 7 simpler pictures and 10 whys fixed, pronouns; MORE PIES wording not verifiable online (Merijn's source: Order Out of Chaos) |
| 2026-12-12 | Review pm.approach micro lessons | sonnet | 39 | 10 min | 247k | 8 simpler pictures, 2 whys, 4 facts (PRINCE2 stages, Lean phases), pronouns |
| 2026-12-12 | pm.analyse as micro lessons (clarity, why, simpler) | sonnet | 79 | 39 min | 195k | done; review running |
| 2026-12-12 | pm.measure as micro lessons (clarity, why, simpler) | sonnet | 96 | 42 min | 160k | done; review running |
| 2026-12-12 | Review pm.analyse micro lessons | sonnet | 26 | 10 min | 170k | 7 whys, 6 simpler pictures, 5 facts (p-value wording, pilot cost, fte), pronouns |
| 2026-12-12 | Review pm.measure micro lessons | sonnet | 28 | 10 min | 189k | 8 simpler pictures, 3 whys, Hawthorne softened (Levitt and List), 1.5 sigma shift as convention, AIAG wording |
| 2026-12-12 | pm.run as micro lessons (clarity, why, simpler) | sonnet | 94 | 42 min | 190k | done; review running |
| 2026-12-12 | pm.plan as micro lessons (clarity, why, simpler) | sonnet | 99 | 46 min | 211k | done; review running |
| 2026-12-12 | Review pm.run micro lessons | sonnet | 60 | - | - | 36 simpler pictures (16 duplicates), 11 whys, faded examples no longer give away pinned recall answers, Arkes and Blumer corrected, pronouns |
| 2026-12-12 | Review pm.plan micro lessons | sonnet | 44 | 13 min | 285k | 81 simpler pictures rewritten (duplicates, number words, wrong-way 100% rule picture), 3 whys, spread r0 retyped |
| 2026-12-12 | pm.land as micro lessons | sonnet | 94 | 43 min | 193k | 16 lessons, 57 parts, whys and simpler texts, 2 new recall items; review started |
| 2026-12-12 | pm.close as micro lessons | sonnet | 98 | 54 min | 247k | 16 lessons, 67 parts, whys and simpler texts, appended recalls; review started |
| 2026-12-12 | Review pm.land micro lessons | sonnet | 43 | 14 min | 285k | 41 simpler pictures rewritten (duplicates, number words), 4 whys, Kotter verified, Mann and AAR splits softened, Ohno quote hedged |
| 2026-12-12 | pm.formats as micro lessons | sonnet | 94 | 45 min | 256k | 16 lessons, 76 parts, 96 whys and simpler texts, 4 examples no longer reveal recall answers; review started |
| 2026-12-12 | Review pm.close micro lessons | sonnet | 76 | 21 min | 352k | 22 simpler number words, 8 duplicate pictures, 9 questions that repeated examples, 2 recall/pre duplicates, facts checked (run-chart rules, NPS, DiD) |
| 2026-12-12 | eng.mechanics as micro lessons | sonnet | 110 | 50 min | 249k | 16 lessons, 85 parts, whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review pm.formats micro lessons | sonnet | 43 | 13 min | 258k | 32 simpler pictures rewritten (duplicates, quantities), 6 whys, 1-2-4-All timing to 12 min, consent distractor, match duplicate |
| 2026-12-12 | Review eng.mechanics micro lessons | sonnet | 45 | 14 min | 276k | 17 duplicate pictures, 5 recalls that repeated teach or examples, 5 long keys evened, Marin surface factor to 10-30%, derived sums stated as facts |
| 2026-12-12 | eng.machining as micro lessons | sonnet | 112 | 49 min | 356k | 24 lessons, 115 parts, 103 whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.machining micro lessons | sonnet | 70 | 27 min | 195k | ~70 long keys evened, ~45 weak distractors, ~25 recalls that repeated pre or examples, 5 non-pinned examples turned from sums to judgements, pictures and generic hij |
| 2026-12-12 | eng.process as micro lessons | sonnet | 82 | 45 min | 261k | 16 lessons, 63 parts, 80 whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.process micro lessons | sonnet | 44 | 17 min | 346k | 5 repeated recall/pre, ~12 long keys, 9 duplicate pictures, 7 facts (pinch dTmin, scheduling 9 h, milk powder rate) |
| 2026-12-12 | eng.drawings as micro lessons | sonnet | 87 | 51 min | 258k | 16 lessons, ~75 parts, 80 whys and simpler texts, 2 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.drawings micro lessons | sonnet | 60 | 17 min | 353k | 16 long keys, 11 simpler texts (8 duplicates, reversed cistern and Fahrenheit pictures), 6 repeated questions, MOC defined, facts checked |
