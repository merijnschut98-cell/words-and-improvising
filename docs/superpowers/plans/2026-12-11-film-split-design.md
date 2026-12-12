# Film split: one short film per lesson (design, 11 Dec)

Plan item 10 (`2026-11-18-v18-merijn-improvements.md`), shared films. Design only; nothing in the app, the films or the content changed. Merijn approves the open questions (section 6) before step 0 starts.

**Merijn, 11 Dec:** "Ik heb liever dat de films opgesplitst worden in de relevante context voor die les. Dan maar kortere films. Sterker nog, dat is juist positief."

**Rules that stay:** a film is as long as its content needs, and half a minute is fine (14 Nov). A film stays only where motion or a spatial picture makes the point much clearer; otherwise the lesson is text, with a picture where a static structure helps (triage, 6 Dec). Every film that stays gets a flow check: its spoken script, printed as plain text, reads as one story (item 10).

Sources: `2026-11-11-v16-notes.md` (film rules, the Task 17 split pattern and the lessons of pilots P1 and B), `2026-12-06-film-triage.md`, `2026-12-10-borrowed-films.md`, `2026-11-15-task17-complete-films.md`, the code (`src/ui/film.js`, `src/core/course.js`, `src/content/courses/validate.js`, `films/_kit/*`, `tests/filmcontent.test.js`, `tests/filmvideo.test.js`) and the manifest. Scene maps come from each family's `build.mjs` (`lesson:` and `level:` per scene); scene seconds are the Dutch scene starts in `manifest.json`.

## Summary

- **Scope:** 32 shared family films serve 101 lessons (84 borrowers plus 17 head lessons whose id is the film id), and 3 gridbasics films still carry scenes of a lesson that no longer shows them. 104 lessons in all.
- **Result:** 66 lessons get their own film (id = lesson id), 38 become text lessons with a picture where it helps. Every film then serves exactly one lesson.
- **Length:** the rendered own films run 52 to 315 s in Dutch, median about 100 s (5 under a minute, 31 between one and two minutes, 20 longer). The ten not yet rendered come out at about 60 to 170 s.
- **Build pattern (recommended):** the Task 17 split pattern that P1 (eng.machining.cnc) proved. The family folder becomes a shared room; each lesson gets its own small build that imports the room, takes its own scenes, adds a short opening and is re-narrated and rendered. No kit change and no app change.
- **Storage:** from 508.7 MiB in 106 objects to about 470 MiB in 180 objects, once Merijn deletes 32 objects (16 retired ids, 174.0 MiB). The peak before that deletion is about 650 MiB, under the 1 GB of the free plan.
- **Pilot:** `eng.joining.spot`: a shorter head film, a 53-second film for spotwear and two lessons that become text. All three outcomes in one small family.

## 1. Per family: who gets a film, from which scenes

How to read the tables. *Scenes of the shared film* lists the scenes the family's build gives to that lesson, with their Dutch length in seconds. *FILM + opening*: the lesson's scenes do not start the family film, so its own film needs a short opening of about 30 words (Task 17 rule: it sets the scene without re-teaching the lower level). The scripts show why. Mid-family scenes open with "Tot slot het draaifreescentrum", "Nu de hele wijk" and "Nu een bottellijn", which only make sense after the scenes before them. *(+ sX as opening)*: a scene of a lesson that becomes text is reused as the opening. *Own film, nl*: the lesson's scenes plus 12 s for an opening, before the flow rewrite and before gap beats. Lengths marked "est." are for films without a video, at about 2.6 words a second.

"≠ borrowed list" marks the four lessons where this design keeps a film that the 10 Dec list suggested to drop (spotwear, oee_auto, turncell, deephole). That list was judged from captions, not from the builds. Each of these four has its own scenes in the family film about its point (41 to 72 s), and each point is a machine or a line in motion. "Borderline" marks the keeps to drop first if Merijn wants a stricter line (question 1).

**New scenes.** Each own film must carry every point of its lesson (Task 17 points rule, below) and show every term of its lesson. A term that used to be shown in another lesson's scene, or a point the family film left out, becomes a new beat or scene in the film's own room. Spot checks of the scripts found two gaps already: `eng.lines.robots` has no beat on the real cycle against the datasheet time, and `eng.lines.layout` has none on inspecting before an expensive step. The builder runs `node films/_kit/points-draft.mjs <id>` and the review finds the rest. Gap beats add length, about 17 s a point (P1 measure).

### Tables per family

#### eng.gridplanning.loadflow (346 s nl, 13.2 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| gridplanning.loadflow | 2 | s1 Wat een loadflow rekent (24); s2 Belastbaarheid (35); s3 Station en streng (24); s4 Spanning en de slechtste momenten (54); s5 Voorbeeld: de fabriek (51) | FILM | ~187 s | flows and voltages change over the day on one feeder |
| gridplanning.redundancy | 3 | s6 N-1 (50); s7 Vaste capaciteit (24); s8 De vluchtstrook (41); s9 Voorbeeld: 46 MVA op 40 (44) | FILM + opening | ~172 s | a component trips and the load moves over; the switch-over is the point |

#### eng.gridplanning.flex (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| gridplanning.flex | 2 | s1 Een piek van drie uur; s2 Congestiemanagement; s3 GOPACS en terugregelen; s4 Contracten; s5 Voorbeeld: het koelhuis; s6 De grenzen van flex | FILM | ~140 s (est.) | a three-hour peak shifted under the limit; a curve that moves |
| gridplanning.storage | 3 | s7 Een batterij: kraan en tank; s8 Het net of de markt; s9 Voorbeeld: de buurtbatterij | FILM + opening | ~165 s (est.) | a battery filling and emptying against the local peak |

#### eng.joining.spot (285 s nl, 9.6 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| joining.spot | 1 | s0 Hoe puntlassen werkt (40); s1 Duizenden punten (17); s2 Knijpen, stroom, vasthouden (28); s3 Te veel, te weinig (23); s4 Kappen slijten (35) | FILM | ~143 s | squeeze, current, hold: a machine cycle in motion |
| joining.spotwear | 2 | s5 De kappen in de praktijk (41) | FILM + opening | ~53 s | the tip face grows, the dresser cuts it back, the stepper raises the current (borderline; ≠ borrowed list) |
| joining.spotquality | 3 | s6 Is het punt goed? (51) | TEXT | - | a peeled button and an ultrasound trace are still pictures |
| joining.spotlobe | 4 | s7 Het lasvenster (50) | TEXT | - | the weld lobe is one chart; zinc makes it narrower (= borrowed list) |

#### eng.joining.bolting (340 s nl, 9.2 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| joining.bolts | 1 | s1 Hoe een bout klemt (27); s2 Wat er op de bout staat (41); s3 Waar hij breekt, en borgen (35) | TEXT | - | head marking, grade and stress area are static |
| joining.bolting | 2 | s4 Aandraaien (29); s5 Waar het moment heen gaat (24); s6 Hoek, audit en zetting (49) | FILM (+ s1 as opening) | ~129 s | the nut turns, the bolt stretches, 90 percent of the torque goes into friction |
| joining.tightening | 3 | s7 Spreiding en aanhaalfactor (47); s8 Nauwkeuriger aandraaien (27) | TEXT | - | preload scatter per method is a bar chart |
| joining.jointdesign | 4 | s9 Twee veren (63) | FILM + opening | ~75 s | bolt and plates as two springs under an external load |

#### eng.joining.bonding (318 s nl, 8.7 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| joining.bonding | 1 | s1 Waarom niet lassen (35); s2 Afschuiven of afpellen (39); s3 Klinken en clinchen (45) | FILM | ~119 s | peel against shear, and a clinch punch, are motion |
| joining.adhesives | 2 | s4 Voorbehandelen en mengen (40); s5 De rups en de breuk (42) | TEXT | - | cleaning, open time and failure modes are steps and still pictures |
| joining.rivets | 3 | s6 Blindklinken en de doorsnede (26); s7 Elke nagel een curve (38) | FILM + opening | ~75 s | a self-piercing rivet flares while the force-stroke curve is drawn |
| joining.choosejoint | 4 | s8 Een verbinding kiezen (54) | TEXT | - | a choice table: corrosion, demounting, cost |

#### eng.joining.production (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| joining.weldcell | 1 | s1 Wat er in de cel staat; s2 Twee stations; s3 Schoon, afgezogen, veilig | FILM | ~95 s (est.) | the turntable: the operator loads while the robot welds |
| joining.fixturing | 2 | s4 De naad vinden; s5 Krimp temmen | FILM + opening | ~85 s (est.) | the part distorts as the weld sequence runs; tacking holds it |
| joining.arcon | 3 | s6 Boogbrandtijd; s7 Wat een meter las kost | TEXT | - | a cost build-up per metre (= borrowed list) |
| joining.weldsystem | 4 | s8 Laskwaliteit als systeem | TEXT | - | standards and roles (= borrowed list) |

#### eng.lines.design (304 s nl, 10.9 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| lines.linebasics | 1 | s1 Langs de lijn (31); s2 Mens of machine (32); s3 Klok elk station (40) | FILM | ~103 s | parts move along stations; the slowest one sets the pace |
| lines.layout | 2 | s4 Getakt, vrij of cel (27); s5 Star gekoppeld (43) | FILM + opening | ~82 s | one stop on a rigidly coupled line stops the others (borderline) |
| lines.buffers | 3 | s6 Blocked en starved (28); s7 Weer vol lopen (36) | FILM + opening | ~76 s | a buffer empties and must refill: blocked and starved in motion |
| lines.simulation | 4 | s8 Simuleren (41); s9 De wet van Little (27) | TEXT | - | Little's law is a formula; simulation advice is text |

#### eng.lines.robots (312 s nl, 14 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| lines.robotbasics | 1 | s1 Hoe een robotcel werkt (31); s2 Zes assen en het TCP (35); s3 Inleren met de pendant (35) | FILM | ~100 s | six axes and the TCP moving |
| lines.robots | 2 | s4 Flens, grijper en payload (28); s5 Robottypes en afscherming (36) | FILM + opening | ~76 s | robot types move differently; payload and real cycle (borderline) |
| lines.robotcell | 3 | s6 De cel rond zijn cyclus (37); s7 Lichtscherm en veiligheidsafstand (44) | FILM + opening | ~93 s | the cell's cycle and a hand through the light curtain while the robot stops |
| lines.vision | 4 | s8 Vision en offline programmeren (26); s9 Wanneer een cobot past (41) | TEXT | - | how to judge a demo and a cobot cycle: advice, not motion |

#### eng.lines.errorproof (294 s nl, 11.1 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| lines.errors | 1 | s1 Een montageplek (24); s2 Een vergissing (40); s3 Poka-yoke (35) | FILM | ~98 s | a mistake made at a station and a fixture that blocks it |
| lines.pokayoke | 2 | s4 Sensoren en de PLC (22); s5 Pas na 8 schroeven (49) | FILM + opening | ~82 s | the interlock releases only after the eighth screw |
| lines.sensors | 3 | s6 De goede sensor kiezen (27); s7 Bewaken en bewijzen (25) | TEXT | - | choosing and validating a sensor: a decision table |
| lines.detection | 4 | s8 PFMEA en escapes (36); s9 De red rabbit (39) | TEXT | - | PFMEA, escapes and the red rabbit are routines (= borrowed list) |

#### eng.lines.variants (325 s nl, 14.4 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| lines.variants | 1 | s1 Eén lijn, meerdere varianten (42); s2 Omstellen kost output (43) | TEXT | - | output lost in a changeover is one still curve |
| lines.linechange | 2 | s3 Recept en formaatdelen (39); s4 SMED: de omstelling gefilmd (38) | FILM + opening | ~88 s | SMED: work moves out of the stop, filmed changeover |
| lines.mixed | 3 | s5 Station 5 en de mix (40); s6 Zware varianten spreiden (33) | FILM + opening | ~85 s | heavy variants in a row overload station 5 |
| lines.sequencing | 4 | s7 Heijunka (55); s8 Volgorde vast, lijn flexibel (36) | FILM + opening | ~103 s | a levelled sequence flowing through the station |

#### eng.lines.control (327 s nl, 11.1 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| lines.plc | 1 | s1 Ogen, brein en handen (37); s2 De scancyclus (34); s3 Stap 3: wacht op klem dicht (39) | FILM | ~110 s | the scan cycle and a machine waiting on one input |
| lines.safety | 2 | s4 De noodstop (34); s5 Hoe betrouwbaar? (42) | TEXT | - | rules and performance levels |
| lines.oee_auto | 3 | s6 Zes machines, één lijn (32); s7 De verborgen bottleneck (40) | FILM + opening | ~84 s | micro-stops flicker and the hidden bottleneck appears in the states (≠ borrowed list: s6 and s7 are about it) |
| lines.stoppages | 4 | s8 De alarmlog (30); s9 Van pareto naar actie (40) | TEXT | - | an alarm log and a pareto are still pictures |

#### eng.machining.overview (213 s nl, 7.4 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| machining.processes | 1 | all 8 scenes | FILM | ~213 s | a block becomes a shaft through four processes (whole film; renamed) |

#### eng.machining.turning (227 s nl, 10.6 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| machining.cutting | 2 | s1 De snede (22); s2 Het toerental (27); s3 Voeding en snedediepte (28); s4 Standtijd (28) | FILM | ~105 s | the cut, spindle speed, feed and depth |
| machining.turnfinish | 3 | s5 Hoekradius en ruwheid (37); s6 De spaan breken (18); s7 Slanke assen (28) | FILM + opening | ~95 s | feed marks, chip breaking, a slender shaft that bends |
| machining.turncell | 4 | s8 Het draaifreescentrum (40) | FILM + opening | ~52 s | live tools and a sub-spindle hand-over in one machine (borderline; ≠ borrowed list) |

#### eng.machining.milling (232 s nl, 10.3 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| machining.mill | 1 | s1 Het bewerkingscentrum (31); s2 De vlakfrees (14); s3 Kamer en contour (32) | FILM | ~76 s | the machining centre changes tools and cuts a pocket |
| machining.millfeeds | 2 | s4 Snijwaarden (52) | FILM + opening | ~64 s | chip load per tooth on a turning cutter |
| machining.millstrategy | 3 | s5 Meelopend of tegenlopend (24); s6 Spaanverdunning en trochoïdaal (38) | FILM + opening | ~74 s | climb against conventional, a trochoidal tool path |
| machining.fiveaxis | 4 | s7 Vijfassig (41) | FILM + opening | ~53 s | tilting axes around a part: spatial |

#### eng.machining.drilling (233 s nl, 9.3 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| machining.drill | 1 | s1 Aanboren, dan boren (40); s2 Tophoek en blind gat (19) | FILM | ~58 s | spot drill, then drill; point angle in a blind hole |
| machining.holes | 2 | s3 Ruimen tot H7 (30); s4 Tappen en kotteren (30) | FILM + opening | ~73 s | reaming, tapping and boring in motion |
| machining.deephole | 3 | s5 Diep boren (44); s6 De kanonboor (14) | FILM + opening | ~70 s | pecking and chips flushed out; the gun drill (≠ borrowed list: s5 and s6 cover it) |
| machining.holequality | 4 | s7 Positie meten (36); s8 Haaks en functioneel (20) | TEXT | - | a position tolerance zone is a still drawing |

#### eng.machining.tooling (289 s nl, 12.2 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| machining.toolbasics | 1 | s1 Een snijkant schilt een spaan (23); s2 HSS of hardmetaal (27); s3 De ISO-code op de doos (47); s4 De soort en de materiaalgroep (23) | TEXT | - | tool materials and the ISO code are a table |
| machining.tools | 2 | s5 Hoe een snijkant slijt (28); s6 Koeling, voorinstellen en de zuster (28) | FILM + opening | ~68 s | the wear land grows and the spindle load rises (borderline) |
| machining.toollife | 3 | s7 De Taylorvergelijking (43) | TEXT | - | the Taylor curve is one chart |
| machining.toolcost | 4 | s8 De goedkoopste snelheid (54); s9 Minder soorten (16) | TEXT | - | the cost curve with its minimum is one chart |

#### eng.maintenance.failure (301 s nl, 8.4 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| maintenance.strategies | 1 | s1 Eén lager, vier strategieën (54); s2 Kies per machine (42) | TEXT | - | four strategies side by side: a table |
| maintenance.failure | 2 | s3 De badkuipkromme (36); s4 Onderhoud dat storingen maakt (32); s5 Wat de bèta zegt (38) | TEXT | - | failure patterns and the bathtub are still curves |
| maintenance.condition | 3 | s6 Het venster tussen P en F (28); s7 Vijf manieren om te kijken (33); s8 Plan het nu (39) | FILM + opening | ~112 s | inspections march along the P-F curve and miss the window when too far apart (borderline) |

#### eng.mechanics.load (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| mechanics.forces | 1 | s1 Kracht en gewicht; s2 Het moment; s3 Evenwicht; s4 Hoe wordt het belast? | TEXT | - | weight and moment fit one free-body picture |
| mechanics.stress | 2 | s5 Spanning; s6 Rek en stijfheid van het materiaal; s7 Stijf of sterk? | FILM + opening | ~140 s (est.) | a stiff and a strong beam bend the same under load (borderline) |

#### eng.mechanics.tensile (315 s nl, 9.9 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| mechanics.strength | 1 | s1 Trekken tot hij breekt (56); s2 De vloeigrens (45); s3 Treksterkte, insnoeren, breken (36); s4 De klasse op een bout (32); s5 Taai of bros (65); s6 Veiligheidsfactor tegen wat? (81) | FILM | ~315 s | the tensile test pulls a bar to fracture (whole film; renamed) |

#### eng.moulding.machine (338 s nl, 11.6 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| moulding.machine | 1 | s1 Hoe de pers werkt (40); s2 Eén shot (33); s3 Sluitkracht (53) | FILM | ~125 s | the press: injection unit and clamp in one shot |
| moulding.screw | 2 | s4 De schroef (34); s5 Doseren en verblijftijd (39) | FILM + opening | ~85 s | the screw melts by friction and doses one shot |
| moulding.clamp | 3 | s6 De juiste pers kiezen (71) | TEXT | - | four checks to choose a press: a checklist |
| moulding.electric | 4 | s7 Hydraulisch of elektrisch (48); s8 Speciale persen (20) | TEXT | - | hydraulic against electric: a comparison |

#### eng.moulding.materials (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| moulding.materials | 1 | s1 Van korrel tot product; s2 Vocht in de korrel; s3 Splay, maalgoed en kleur; s4 Twee families | TEXT | - | granule, moisture and regrind are steps and still pictures |
| moulding.polymers | 2 | s5 Kluwen of kristal; s6 Krimp en de matrijs | FILM + opening | ~73 s (est.) | chains stay tangled or form crystals while cooling |
| moulding.drying | 3 | s7 Wat water aanricht; s8 Meten en de droger | TEXT | - | residual moisture and dew point are values and a dryer diagram |
| moulding.fillers | 4 | s9 Glasvezel en recyclaat | FILM + opening | ~58 s (est.) | fibres orient in the flow and the part warps (borderline) |

#### eng.moulding.defects (316 s nl, 9.9 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| moulding.defects | 1 | s1 Hoe de holte vol loopt (36); s2 Short shot en brandplekken (29); s3 Braam (30); s4 Inzakplek en bindnaad (33); s5 Kromtrekken (27) | FILM | ~155 s | the cavity fills; short shot, flash, sink and weld line appear |
| moulding.diagnose | 2 | s6 Eerst kijken (39); s7 Eén ding tegelijk (20) | TEXT | - | four questions and one change at a time: a method |
| moulding.warpage | 3 | s8 Krimp en maat (46) | FILM + opening | ~58 s | the part shrinks unevenly and bends |
| moulding.defectdata | 4 | s9 Blijvend oplossen (57) | TEXT | - | root cause with data, DOE and sensors: a method |

#### eng.moulding.setting (265 s nl, 10.2 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| moulding.setup | 1 | s0 Hoe spuitgieten werkt (42); s1 De instelkaart (23); s2 Inspuiten (29); s3 Omschakelen (15); s4 Nadruk en koelen (25) | FILM | ~134 s | inject, switch over, hold, cool: the settings drive the cycle |
| moulding.process | 2 | s5 Doseren en het restkussen (25); s6 Het procesvenster (15) | TEXT | - | the process window is one chart |
| moulding.scientific | 3 | s7 Drie studies (52) | TEXT | - | three studies are three curves |
| moulding.validation | 4 | s8 Valideren en bewaken (39) | TEXT | - | IQ, OQ and PQ are steps |

#### eng.moulding.moulds (312 s nl, 10.4 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| moulding.tooling | 1 | s1 Hoe een matrijs werkt (50); s2 Koud of heet kanaal (26); s3 Kopen, onderhouden, wisselen (48) | FILM | ~124 s | how a mould opens, ejects and runs hot or cold |
| moulding.mouldparts | 2 | s4 Aanspuiting en koeling (32); s5 Lossen (36) | FILM + opening | ~79 s | melt through sprue and gate; a slide frees an undercut |
| moulding.mouldcare | 3 | s6 Onderhoud plannen (46); s7 Sneller wisselen (26) | TEXT | - | a maintenance calendar and a logbook |
| moulding.newmould | 4 | s8 Van ontwerp tot vrijgave (49) | TEXT | - | a project timeline and a DFM review (= borrowed list) |

#### eng.power.motor (318 s nl, 11.9 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| power.basics | 1 | s1 Een motor aan het werk (40); s2 Van stopcontact tot water (35); s3 Drie fasen (26); s4 Nuttige stroom (31); s8 Het typeplaatje (36) | TEXT | - | kW against kWh and a chain of efficiencies fit one picture |
| power.motors | 1 | s5 Het draaiveld (35); s6 De rotor blijft achter (31); s7 1.500 tegen 1.470 (40); s9 De IE-klasse (45) | FILM + opening | ~162 s | the rotating field and the rotor that lags behind |

#### eng.quality.tolerance (339 s nl, 11.2 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| quality.tolerance | 1 | s1 Maat en grenzen (40); s2 De stempel (36); s3 Buiten spec (40) | TEXT | - | limits and a cost rule are a still picture |
| quality.variation | 1 | s4 Spreiding (41); s5 Gewoon of speciaal (37); s6 Bijsturen op ruis (29) | FILM + opening | ~119 s | points arrive over time; adjusting on noise widens the spread |
| quality.capability | 2 | s7 Past het? (38); s8 Waar het nu zit (40); s9 Over dagen (38) | FILM + opening | ~128 s | the distribution shifts inside the tolerance over days (borderline) |

#### eng.quality.spc (303 s nl, 9.8 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| quality.spc | 1 | s1 Elk uur vijf assen (34); s2 Gemiddelde en range (42); s3 Zeven keer omhoog (46); s4 Stoppen en kijken (28) | FILM | ~150 s | points arrive on the chart and a run of seven rises |
| spc.charts | 2 | s8 Tellen in plaats van meten (34); s9 Wat zit er in één subgroep? (33) | TEXT | - | choosing a chart: a decision table |
| spc.tampering | 2 | s5 Bijsturen op ruis (26); s6 De trechter (29); s7 Alleen op een signaal (31) | FILM + opening | ~98 s | the funnel: adjusting on every point makes it worse |

#### eng.switchgear.devices (291 s nl, 8.7 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| switchgear.devices | 1 | s2 De vermogensschakelaar (30); s3 Het kortsluitvermogen (32); s4 Lastscheider en zekering (38); s5 Scheiden en aarden (44); s8 Wat kan hij? (20) | FILM (+ s1 as opening) | ~200 s | a breaker interrupts an arc, a disconnector only opens dead |
| switchgear.installations | 1 | s1 Een netstation (37); s6 Lucht of gas (42); s7 SF6 eruit (49) | TEXT | - | installation types and the SF6 rule are static |

#### eng.switchgear.protection (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| switchgear.protection | 1 | s1 Een fout op de streng; s2 Meten; s3 Het relais besluit; s4 Overstroom in twee trappen; s5 Voorbeeld: de instellingen; s6 Aardfout; s7 Wie is eigenaar? | FILM | ~170 s (est.) | a fault, the CT measures, the relay decides, the breaker trips |
| switchgear.selectivity | 2 | s8 Selectiviteit; s9 Eén verkeerde zekering | FILM + opening | ~133 s (est.) | only the device nearest the fault trips, in time order |

#### pm.agile.forecast (314 s nl, 11.7 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| agile.forecast | 4 | s1 De onzekerheidskegel (28); s2 Een kans, geen datum (24); s3 Monte Carlo (25); s4 NoEstimates en Goodhart (39); s5 Voorbeeld: een livegangdatum (59) | FILM | ~175 s | the forecast range narrows as data comes in |
| agile.flowsteer | 4 | s6 Service level expectation (24); s7 Leeftijd en stroomdiagram (36); s8 Bezetting en wachttijd (41); s9 Voorbeeld: een SLE afspreken (38) | FILM + opening | ~150 s | item age grows and waiting time explodes near full utilisation |

#### pm.agile.kanban (339 s nl, 14.7 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| agile.board | 1 | s1 Van Toyota naar kenniswerk (29); s2 Het bord (42); s3 Voorbeeld: de machinebouwer (44) | FILM | ~114 s | cards move across the board |
| agile.wip | 2 | s4 WIP en de limiet (32); s5 Kolom vol: help afmaken (43); s6 Voorbeeld: de zuivelfabriek (29) | FILM + opening | ~116 s | a full column stops new work; people swarm |
| agile.flowmetrics | 3 | s7 Vier flowmaten (35); s8 De wet van Little (49); s9 Voorbeeld: de meubelfabriek (37) | FILM + opening | ~133 s | WIP, throughput and cycle time change together |

#### pm.devops.pipeline (331 s nl, 11.6 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| devops.pipeline | 1 | s1 Twee kampen, één team (28); s2 De lopende band (22); s3 Vier stappen, en stop bij rood (32); s4 Lean-blik, en de fabriek (52); s5 Voorbeeld: het etiket (39) | FILM | ~173 s | a change moving through the pipeline, stopping at red |
| devops.fourkeys | 1 | s6 DORA en snelheid (45); s7 Stabiliteit, en de vier samen (41); s8 Lean-blik en de praktijk (32); s9 Voorbeeld: de snoepfabriek (39) | TEXT | - | four numbers on a dashboard (Merijn kept it on 6 Dec: see question 3) |

#### eng.gridbasics.load (323 s nl, 12.1 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| gridbasics.load | 2 | s5 Niet iedereen tegelijk (43); s6 kVA en kW (31); s7 Een koude avond (41); s8 Een zonnige middag (33); s9 De scherpe vraag (30) | FILM + opening | ~190 s | trim: only the load scenes; the basics scenes are no longer shown to anyone |

#### eng.gridbasics.path (HTML only, no video)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| gridbasics.path | 2 | s5 Het onderstation; s6 De ring en het openpunt; s7 In het netstation; s8 Tot en met de meter; s9 Wat je in het veld ziet | FILM + opening | ~172 s (est.) | trim: only the path scenes |

#### eng.gridbasics.congestion (339 s nl, 12 MiB)

| Lesson | L | Scenes of the shared film | Decision | Own film, nl | Why |
|---|---|---|---|---|---|
| gridbasics.congestion | 1 | s1 Een vol net (31); s2 De wachtrij (37); s3 Bouwen duurt jaren (40); s4 Maar 180 uur (23); s5 Betaald schuiven (40); s6 Wie gaat voor? (38) | FILM | ~209 s | trim: only the congestion scenes; the roles scenes are no longer shown to anyone |

### Totals

| | Lessons | Own film | Text | Rendered today | Not yet rendered |
|---|---|---|---|---|---|
| 32 family films | 101 | 63 | 38 | 27 films | 5 (flex, production, mechanics.load, moulding.materials, switchgear.protection) |
| 3 gridbasics trims | 3 | 3 | 0 | 2 | 1 (path) |
| **All** | **104** | **66** | **38** | | |

Head lessons that keep their id and get a shorter film (16): gridplanning.loadflow, gridplanning.flex, joining.spot, joining.bolting, joining.bonding, lines.robots, moulding.machine, moulding.defects, quality.spc, switchgear.devices, switchgear.protection, agile.forecast, devops.pipeline, gridbasics.load, gridbasics.path, gridbasics.congestion. Two single-lesson films get the lesson's id and no other change except the flow check: `eng.machining.overview` becomes `eng.machining.processes` and `eng.mechanics.tensile` becomes `eng.mechanics.strength`.

**Text lessons (38).** The lesson loses `film` (nl and en) and runs Raden · Lezen · Voorbeeld · Check. Its teach blocks and worked example are already there; the Film step skipped them. The family's build agent checks that the text carries what the film carried, and adds a picture (`pictures`, rule 5.2) where a static structure helps, such as the weld lobe, the bathtub curve, the process window or the Taylor curve. Same work as the 6 Dec removal.

## 2. Build pattern

### Options

**A. One HTML film per lesson, built on the family's shared room (the Task 17 split pattern).** `films/<family id>/room.mjs` keeps the model (asserted against each lesson's worked example), the static drawing, the HUD pieces, `stageScriptOf`, `beatTimes` and the css. `stage-lib.js` keeps the stage library. Each kept lesson gets `films/<lesson id>/build.mjs` and `stage.js`, which import the room and never copy it. Its scenes are moved from the family build, and it gets an opening, the flow rewrite and gap beats. `lessons: [<lesson id>]`, and every scene and stage function goes in `checkScope`, so the narration guard and the label fit run on the whole film. The film is re-narrated and rendered whole. The family's own page, VTTs, poster and manifest entry go when its last lesson is split, unless a head lesson keeps the id.
- For: one film = one lesson everywhere: page, manifest, Supabase path, captions, poster, glossary links and read-along. The checks already know this shape: served lessons, the term check, the points gate, `wiredBy`. Each film gets its own story, which the flow check needs. P1 and pilot B proved and reviewed the pattern, and the kit needs no change.
- Against: one build agent per family and a full render per film (about 20 to 25 hours of render time over all 66; section 3). Each page inlines the kit, so the offline SHELL grows by about 6 MB (31 more pages; section 3).

**B. A scene range on the shared film.** `film: 'eng.joining.spot#6-7'`, and the app plays only that time range of the shared video, or an ffmpeg cut of it.
- For: no new pages, no TTS and no render. Playing a range of the existing video needs no new storage at all.
- Against: the cut keeps the family's story fragments ("Tot slot ...", "Nu ..."), so it has no opening and fails the flow check. There is no place to add a lesson's missing point. With a range on the shared file, the scrub bar and the offline download are still the whole family film: the same video Merijn objected to. The HTML fallback, read-along, VTT offsets, `videoOf`, posters and the validator all need range support (kit and app code). The film page carries no scene-to-lesson map today, so the validator could not check a range.

**C. One build per family that writes all its lesson pages in one run.** The same output as A, with less boilerplate.
- Against: one review gates two to four films, and one failing film blocks its siblings. It also leaves the reviewed P1 shape for no real gain.

### Recommendation: A

It is the only option that gives each lesson its own story and keeps one film = one lesson simple for the validator and the SHELL: one page, two VTTs, one poster and one manifest entry per lesson, all named by the lesson id. Shared drawing and model code is reused through the room import, so cutting costs no duplicated drawing work.

Details for the build brief (the v16 notes' Task 17 bullets and the P1 and B lessons apply in full):
- The room is extracted first, in the same build as the first film of the family. Pages that are not yet split must stay byte-identical, which the P1 review checked.
- Terms: a film may only cue terms of its own lesson (`checkFilm` refuses a term of a lesson the film does not serve). A Basis term in an opening is said in plain words without `{t:}`, or the lesson lists it as its own term.
- Points: the film claims every point of its lesson with `points:` and leaves the film from `tests/fixtures/points-pending.json`. These 35 pages are all still pending, so the split completes Task 17 for them. A point may stay with the reading only as a pointer or a word-for-word duplicate (D4).
- Openings: about 30 words, naming only what the next scene needs. Not a machine tour that repeats another lesson's film (pilot B lesson).
- A head lesson that keeps the id follows the "split that keeps the old id" rule. Its build removes the old manifest entry, VTTs and poster from the manifest and the SHELL, so the new page plays as an HTML film until the render, never the old long video under new captions.
- Interleaved families: `eng.power.motor` (basics s1 to s4 and s8, motors s5 to s7 and s9) and `eng.switchgear.devices` (installations s1, s6 and s7) are taken apart scene by scene. s9, the IE class, is static and may move to the motors text at the flow check.
- Flow check (item 10): the reviewer prints the spoken script as plain text (the read-along of the built page) and checks that it reads as one story, that each point follows from the one before, and that nothing the lesson text explains is dropped. A script that fails is rewritten as one story, not patched.

## 3. Rendering and storage

Measured from the manifest: the uploaded videos (re-encoded at CRF 34 before upload, ledger 21 Nov) average 17.3 KB per second of video per language. English runs about 8 percent longer than Dutch.

| | Films | Objects | MiB |
|---|---|---|---|
| Bucket today (verified 10 Dec) | 53 | 106 | 508.7 |
| Films not touched by the split | 24 | 48 | about 192.6 |
| Family and gridbasics films that are replaced | 29 | 58 | 316.1 |
| of which a head keeps the id (overwritten in place) | 13 | 26 | 142.1 |
| of which the id retires (Merijn deletes) | 16 | 32 | 174.0 |
| New own films, rendered from today's scenes | 56 | 112 | about 236 |
| New own films not rendered today | 10 | 20 | about 44 |
| **Bucket after the split and Merijn's deletion** | **90** | **180** | **about 472** |
| Peak, all uploaded, nothing deleted yet | | | about 650 |

- To render: 66 films, two languages each, 132 renders, about 7,700 s of Dutch and 8,300 s of English video. At the P1 render rate (8 renders of about 250 s in about 3 hours) that is about 20 to 25 hours, in render batches of 3 to 4 films (about 18 batches). Every render runs the listen guard. A film cannot be cut from the old video, because its opening, flow edits and gap beats are new narration.
- Upload, as today: the integrator re-encodes, uploads `<id>/<lang>.mp4` with the service key the proxy injects, checks Content-Range against the manifest bytes, merges the manifest, adds the VTTs and poster to the SHELL, bumps `CACHE` once per push and pushes. A head's video is overwritten at the same path; the `?v=<bytes>` in the URL makes devices fetch the new file.
- **Becoming unused (Merijn deletes in the dashboard; an agent never deletes):** 16 ids, 32 objects (`<id>/nl.mp4` and `<id>/en.mp4`), 174.0 MiB in all: eng.lines.design 10.9, eng.lines.errorproof 11.1, eng.lines.variants 14.4, eng.lines.control 11.1, eng.machining.overview 7.4, eng.machining.turning 10.6, eng.machining.milling 10.3, eng.machining.drilling 9.3, eng.machining.tooling 12.2, eng.maintenance.failure 8.4, eng.mechanics.tensile 9.9, eng.moulding.setting 10.2, eng.moulding.moulds 10.4, eng.power.motor 11.9, eng.quality.tolerance 11.2, pm.agile.kanban 14.7 (MiB, nl plus en). Each goes on a list for Merijn once all lessons of its family are live with their own film or text. Three more ids retire with no video in storage: eng.joining.production, eng.mechanics.load and eng.moulding.materials. Their pages, VTTs and posters leave the repo and the SHELL in the same change.
- Devices keep a downloaded old film in the `vantage-films` cache when it leaves the manifest (the known follow-up from 10 Dec). That costs space on the phone, but nobody sees it.
- **Offline SHELL:** film pages go from 65 to 96 (19 retire, 50 are new). The 35 pages in scope weigh about 9.3 MB today. The 66 own pages will weigh about 15 MB, because the kit and stage inlined in every page, 160 to 310 KB, dominate the size. So the SHELL grows by about 6 MB. VTTs go from 106 to 180 and posters from 53 to 90, about 0.6 MB more (question 5).

## 4. Validator and test changes (test first)

Written and failing before any film moves, with ratchet lists that only shrink, so every step is a visible diff.

1. **Own film rule** (`validate.js`, unit test in `tests/filmcontent.test.js`). A lesson's film id, without the start scene, equals the lesson id, unless the lesson has `filmShared: '<reason>'`, a non-empty reason string (plan item 10 asked for `filmShared: true` with a reason; one field holds both). `filmShared` on a lesson without a film, or on one that shows its own film, fails. Ratchet `tests/fixtures/film-split-pending.json` → `lessons`: the 84 borrowers today, never a new entry.
2. **One film = one lesson** (`tests/filmcontent.test.js`, on the built page). A lesson film page serves exactly one lesson (`data.lessons` equals `[its id]`), the lesson that wires it, unless every lesson that wires it has `filmShared`. Ratchet `film-split-pending.json` → `films`: the 35 multi-lesson pages today.
3. **No start scene on a lesson film.** `#n` is only allowed with `filmShared`, because an own film starts at its beginning. Ratchet: eng.gridbasics.load#5 and eng.gridbasics.congestion#3 until their trims. `parseFilmRef` keeps `#n` for now; it goes once the ratchet is empty.
4. **Every referenced film exists:** page, SHELL entry, and either a manifest entry (nl and en, VTTs on disk and in the SHELL, poster in the SHELL) or an entry in `tests/fixtures/render-pending.json`. An entry is there exactly when the film has no video, so an unrendered film is visible and a forgotten render cannot hide. The first half extends the existing test "every film a lesson wires exists, is in the shell, and lists that lesson".
5. **No orphans:** every page in `src/content/courses/films/*.html` and every manifest entry is wired by a lesson, a module intro or a field. A retired id is gone from the repo, the SHELL, the manifest and `points-pending.json`.
6. **Points:** unchanged rule; a new own film page has points and is never added to `points-pending.json`. `READING_ENTRIES` changes by the reviewed number per film.
7. **Text lessons:** a lesson without a film keeps teach blocks and a worked example (already validated); the 38 are checked by the existing content tests.
8. Nothing changes in the kit's limits. An own film has at least 2 scenes (the opening plus its own) and at least 25 s, which every planned film meets. The video sanity floor stays at 15 s.

At the end both ratchets are empty and their files go. `filmShared` stays as the escape hatch, with zero uses expected.

## 5. Pilot and order

**Pilot: `eng.joining.spot`.** Four lessons. It is rendered, it shows a machine in motion, and it has every outcome. joining.spot is a head lesson whose film drops from 285 to about 143 s. spotwear gets a 53-second film (opening plus its one scene), the short-film case Merijn asked for. spotquality and spotlobe become text with a picture (peel button and A-scan; the weld lobe chart). One room extraction, two films and two renders. Merijn looks on his phone at the three lesson types before the rest starts. Runner-up: `pm.agile.forecast` (Merijn's own example, flowsteer), which goes first after the pilot.

Order after the pilot, one family per build agent. On the Max plan agents run in parallel on different modules (different lesson files). Each family's agent also does its text lessons.

| Step | Families | Own films | Text |
|---|---|---|---|
| 0 | Validator and tests, ratchet lists (section 4) | - | - |
| P | eng.joining.spot (pilot) | 2 | 2 |
| 1 | pm.agile.forecast, pm.agile.kanban, pm.devops.pipeline | 6 | 1 |
| 2 | eng.machining: overview → processes, turning, milling, drilling, tooling | 12 | 4 |
| 3 | eng.moulding: machine, defects, setting, moulds, materials | 9 | 11 |
| 4 | eng.lines: design, robots, errorproof, variants, control | 13 | 7 |
| 5 | eng.joining: bolting, bonding, production | 6 | 6 |
| 6 | eng.quality.tolerance, eng.quality.spc, eng.maintenance.failure, eng.power.motor, eng.mechanics.load, tensile → strength | 8 | 6 |
| 7 | eng.gridplanning.loadflow and flex, eng.switchgear.devices and protection, the three gridbasics trims (after Merijn's verdict on the gridbasics micro pilot) | 10 | 1 |

Projects goes first after the pilot because it is the subject of Merijn's complaint, its films are short to build (simple figures), and it has three families. Machining and moulding come next because they have the most borrowers per family and the motion films earn the most there. Energy comes last because of the micro pilot.

Model routing per step (CLAUDE.md):

| Work | Model |
|---|---|
| Step 0: validator and tests | build `sonnet`; review `opus` (shared code and validator) |
| Pilot film builds and text lessons | build `sonnet`; review `opus` (first film of a new pattern) |
| Each later family: room extraction, own films, text lessons | build `sonnet`; review `sonnet`; `opus` if a review touches `films/_kit` or shared code |
| Render batches (render, guard, manifest and SHELL merges) | `sonnet`, 3 to 4 films per batch, right after the review |
| Scene-map and gap inventories (read-only), ledger lines | `haiku` |
| A stuck round (third time the same item is sent back) | one tier above the model that got stuck |
| Final review of the whole branch | `opus` |

After each family: merge, checks (`npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` after the commit), CACHE bump, push, a ledger line, render, upload, verify, push. After each module: the list of retired objects for Merijn.

## 6. Open questions for Merijn

1. **How strict is the triage inside the families?**
   - A. This design: 66 films, 38 text. **(recommended)** It keeps a film where the point is a machine, a line or a curve in motion, and drops the decision tables, standards, checklists and single charts.
   - B. Only the 9 drops of the 10 Dec list: 95 films, 9 text. Less text work, but 30 more films to render and about 100 MiB more storage, and many of them would show a still chart.
   - C. Stricter: also drop the 9 borderline keeps (spotwear, layout, robots, turncell, tools, condition, stress, fillers, capability): 57 films, 47 text.
2. **What does a lesson's own film carry?**
   - A. Every point of its own lesson. The film stays the lesson's main step, as today, and replaces the reading. **(recommended)** It needs no app change, the Task 17 checks hold it, and the films still come out short (median about 100 s) because each one carries only one lesson.
   - B. Only the part that moves. The lesson keeps its text and offers the film inside the reading. The films get even shorter, but every Engineering film lesson changes how it runs.
   - C. Wait for the micro split per module and put the film on the one micro lesson whose point moves.
3. **pm.devops.fourkeys (DORA, the four measures):** on 6 Dec it stayed on the pipeline film.
   - A. Text with a picture (four numbers on a dashboard; nothing moves). **(recommended)**
   - B. Its own short film.
4. **When do you delete the old videos?**
   - A. Per module: once a module's films and text lessons are live, you get its short list. **(recommended)** The storage peak stays well under 1 GB either way.
   - B. One list at the very end.
5. **The offline download grows by about 6 MB** (31 more film pages, because each page carries the drawing kit):
   - A. Accept it. **(recommended)**
   - B. Store only the film pages without a video for offline use; a page with a video loads the first time it is opened. The download stays the same size, but the fallback film and "Lees mee" need a connection the first time.
6. **Order with the micro split:**
   - A. Film split now, family by family; when a module is micro-split later, its film goes on the micro lesson it fits. **(recommended)**
   - B. Per module together with its micro split, after your verdict on the gridbasics pilot.
   - C. Micro split first, films after.
7. **The pilot:**
   - A. `eng.joining.spot`. **(recommended)**
   - B. `pm.agile.forecast` (your example).
   - C. Both at once.
