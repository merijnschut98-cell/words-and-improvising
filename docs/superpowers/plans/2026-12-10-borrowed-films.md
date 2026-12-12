# Borrowed films: step 1 list (10 Dec)

Plan item 10, step 1. Read-only audit; nothing in the app changed. Merijn approves the keep/drop list before the change and the validator rule (`filmShared: true` with a reason) are built.

## Counts

- 123 lessons have a film (nl and en identical). 39 show their own film, 84 a borrowed one.
- Parts never borrow: a part's `film` must be `true` (own film), enforced by the validator.
- 73 borrowed rows point at a film in the manifest. 11 rows point at 5 films that only exist as HTML films (eng.gridplanning.flex, eng.joining.production, eng.mechanics.load, eng.moulding.materials, eng.switchgear.protection); they still play via the HTML fallback.
- The shared films were built on purpose as topic films for a family of lessons: each film's glossary links point at all lessons that borrow it.

## Suggested drops (9): the film only touches the lesson's point

| Lesson | Lesson's point | Film shown | Note |
|---|---|---|---|
| eng.joining.spotwear | Tip wear, dressing, stepper | eng.joining.spot | tips get one line |
| eng.joining.spotlobe | Weld lobe, difficult materials | eng.joining.spot | no lobe concept in film |
| eng.joining.arcon | Arc-on time, cost per metre | eng.joining.production | low confidence |
| eng.joining.weldsystem | ISO 3834, EN 1090, IWE | eng.joining.production | standards not the film's subject |
| eng.lines.detection | Error-proofing strategy, PFMEA, escapes | eng.lines.errorproof | PFMEA named once |
| eng.lines.oee_auto | OEE on automated lines | eng.lines.control | OEE named twice, not explained |
| eng.machining.turncell | Turn-mill centres | eng.machining.turning | lathe film; low confidence |
| eng.machining.deephole | Deep-hole drilling | eng.machining.drilling | not covered |
| eng.moulding.newmould | New mould, design to release | eng.moulding.moulds | not covered |

A dropped lesson goes text-first (picture where a structure helps), unless the film triage says its own point needs motion.

## Suggested keeps (75): the film covers the lesson's point

- eng.gridplanning: redundancy (loadflow), storage (flex)
- eng.joining: spotquality (spot); bolts, tightening, jointdesign (bolting); adhesives, rivets, choosejoint (bonding); weldcell, fixturing (production)
- eng.lines: linebasics, layout, buffers, simulation (design); robotbasics, robotcell, vision (robots); errors, pokayoke, sensors (errorproof); linechange, mixed, sequencing (variants); plc, safety, stoppages (control)
- eng.machining: processes (overview); cutting, turnfinish (turning); mill, millfeeds, millstrategy, fiveaxis (milling); drill, holes, holequality (drilling); toolbasics, tools, toollife, toolcost (tooling)
- eng.maintenance: strategies, condition (failure; condition is weak)
- eng.mechanics: forces, stress (load); strength (tensile)
- eng.moulding: screw, clamp, electric (machine); polymers, drying, fillers (materials); diagnose, warpage, defectdata (defects); setup, process, scientific, validation (setting); tooling, mouldparts, mouldcare (moulds)
- eng.power: basics, motors (motor; basics is weak)
- eng.quality: variation, capability (tolerance)
- eng.spc: charts, tampering (quality.spc)
- eng.switchgear: installations (devices); selectivity (protection)
- pm.agile: board, wip, flowmetrics (kanban); flowsteer (forecast; weak)
- pm.devops: fourkeys (pipeline)

"Weak" keeps (condition, electric, fillers, setup, validation, power.basics, flowsteer) are the first to reconsider if Merijn wants a stricter line.

## Not verified

Judged from captions, film HTML text and glossary links, not by watching the films. Five borrowed films have no captions and were judged from their HTML text only. Full data: the audit's borrowed.json (session scratchpad, not kept).
