# Film storage cleanup (2026-12-10)

Merijn's Supabase free plan is over 1 GB: bucket `films` holds 122 films (244 objects, nl.mp4 and en.mp4 each), 1,107,832,544 bytes = 1,056.5 MiB (measured from `storage.objects`, read-only). Two decisions (10 Dec): module intro films stay only where motion is the core (rule in the triage doc, section "Module intro films, triaged"), and every lesson film the 6 Dec triage marked REMOVE leaves the app.

**Nothing has been deleted in Supabase.** This is the list to delete. The bucket holds only `.mp4` objects (no `.vtt` or `.jpg`; those ship in the app, not in the bucket).

## What changed in the app

- 41 intro films dropped: `intro` reference, film page, both VTTs, poster, manifest entry and SHELL entries removed; each module opens with a text introduction. Kept: `eng.machining.intro`, `eng.moulding.intro`.
- Lesson films marked REMOVE on 6 Dec: nothing was still wired in. The 6 Dec removal (CACHE v425) took every such `film:` out of the lessons and out of the manifest, and no shipped page references them, but their 28 objects were never deleted from the bucket. They are on the list below.
- After the change every shipped page is referenced by a lesson, a field or a kept intro (checked with a script over `src/content/courses`).

## Totals

| | films | objects | MiB |
|---|---|---|---|
| Bucket now | 122 | 244 | 1,056.5 |
| A. Dropped intro films | 41 | 82 | 262.9 |
| B. Earlier-removed lesson films still in the bucket | 28 | 56 | 285.3 |
| **Delete (A + B)** | **69** | **138** | **548.3** |
| **Remaining** | **53** | **106** | **508.3** |

The remaining 508 MiB is under the 1,024 MiB (1 GB) limit by 516 MiB. Deleting A alone leaves 794 MiB (still over); B is needed too, or both together give the headroom. Sizes are bytes / 1,048,576. Dashboards that count 1 GB as 1,000 MB show 1,107.8 MB now and 533.0 MB after.

## A. Dropped intro films (text introduction instead)

Delete `<film-id>/nl.mp4` and `<film-id>/en.mp4` for each.

| film id | MiB | reason |
|---|---|---|
| `eng.cost.intro` | 5.2 | cost build-up and investment appraisal are tables and a cash-flow picture; static |
| `eng.cyber.intro` | 5.9 | zones, a guarded link, the law and an incident plan; a zone map is static |
| `eng.drawings.intro` | 6.7 | reading a drawing is a still document; control loops are one block diagram |
| `eng.flow.intro` | 5.0 | topics are four ideas (takt, bottleneck, OEE, changeover) and the closing map; a yamazumi and a loss tree are static pictures |
| `eng.fluids.intro` | 5.6 | pump curve, heat exchanger and steam are curves and diagrams; the pipe layout fits one picture |
| `eng.gridbasics.intro` | 5.3 | kWh to 380 kV, roles and money, congestion are a one-line grid picture plus text; static |
| `eng.gridops.intro` | 5.6 | the connection process and outage handling are a sequence of steps; a numbered list does the job |
| `eng.gridplanning.intro` | 5.2 | forecasts, N-1, investment plan and flexibility are charts and a decision; static |
| `eng.improve.intro` | 5.1 | root cause tools, PDCA, A3 and kaizen are diagrams and a cycle; static |
| `eng.industry40.intro` | 4.8 | data quality, dashboards, integration and AI are a pipeline diagram; static |
| `eng.itbasics.intro` | 5.1 | network, server, database and API are a layered diagram; static |
| `eng.joining.intro` | 7.7 | six ways of joining compared: a table of methods with a picture each; the moving arc and spot lessons carry their own films |
| `eng.lines.intro` | 5.9 | line layout, robots, poka-yoke and a business case are structures and a calculation; static |
| `eng.maintenance.intro` | 5.1 | strategies, TPM, planning and KPIs are a list and a loop; static |
| `eng.mechanics.intro` | 6.1 | forces, tests and fatigue are shown well by one picture each; the lessons that need motion have their own film |
| `eng.ot.intro` | 5.8 | ISA-95 and Purdue are layers of one map; static |
| `eng.power.intro` | 6.1 | kW, motors, drives and air are formulas and a single-line picture; the rotating field has its own lesson film |
| `eng.process.intro` | 5.9 | a process flow diagram and a mass balance are static structures; the flow through the plant fits in one diagram |
| `eng.quality.intro` | 4.9 | tolerances, capability, control charts and risk are definitions and charts; nothing moves |
| `eng.reliability.intro` | 5.2 | bathtub curve, FMECA table and RCM logic are static charts and tables |
| `eng.safety.intro` | 5.4 | risk, lockout, machine safety and culture are rules and steps; a numbered list does the job |
| `eng.spc.intro` | 5.1 | measurement systems, control charts and capability are charts; static |
| `eng.switchgear.intro` | 6.1 | devices, installations, protection and the five rules are structures and steps; static |
| `eng.transformers.intro` | 5.9 | transformer, loading, cable and connection: structure and condition, one picture each; static |
| `pm.agile.intro` | 7.1 | mindset, Scrum, backlog and Kanban are a loop and a board; the moving board has its own lesson film |
| `pm.approach.intro` | 7.1 | a route, a method choice and tools; a map and a table |
| `pm.close.intro` | 7.6 | proving results, handover, retrospective are steps and documents; static |
| `pm.consult.intro` | 7.0 | proposal, relationship, ethics and growth are a story and a list; people talking |
| `pm.devops.intro` | 8.4 | a pipeline and DORA numbers are one diagram; the moving pipeline has its own lesson film |
| `pm.formats.intro` | 6.5 | meeting formats are a table; people talking is not motion |
| `pm.intake.intro` | 7.7 | question to proposal is a list of steps and documents; static |
| `pm.itproject.intro` | 7.4 | requirements, vendor choice, go-live and adoption are lists and a timeline; static |
| `pm.land.intro` | 7.5 | standard work, handover, sustaining and benefits are steps; static |
| `pm.lead.intro` | 7.7 | influence, feedback and coaching are conversations; people talking |
| `pm.negotiate.intro` | 7.8 | interests, alternatives, trades are a conversation; people talking |
| `pm.outside.intro` | 7.8 | questions and working with experts are conversations; people talking |
| `pm.plan.intro` | 9.0 | WBS, schedule, estimates and risk are four static pictures |
| `pm.portfolio.intro` | 7.7 | programmes, priorities and gates are a table and a map; static |
| `pm.run.intro` | 7.0 | steering, change control, meetings, escalation are routines and lists; static |
| `pm.scaled.intro` | 7.5 | SAFe train and PI planning are a structure; static |
| `pm.stuck.intro` | 7.3 | diagnosis, politics and restarting are a conversation and a checklist; people talking |

## B. Lesson films removed from the app on 6 Dec, still in the bucket

Delete `<film-id>/nl.mp4` and `<film-id>/en.mp4` for each. Triage reasons are in the lesson tables of `2026-12-06-film-triage.md` (Projects: all but four; Engineering: the 26 REMOVE rows; plus `pm.itproject.migration` and `pm.run.scope` by Merijn's decision).

| film id | MiB |
|---|---|
| `eng.drawings.reading` | 9.0 |
| `eng.joining.defects` | 9.6 |
| `eng.machining.measuring` | 10.4 |
| `eng.maintenance.tpm` | 8.2 |
| `eng.ot.isa95` | 11.3 |
| `eng.ot.orderflow` | 7.9 |
| `eng.process.measure` | 9.8 |
| `eng.process.plant` | 11.3 |
| `eng.safety.loto` | 10.0 |
| `eng.safety.permit` | 10.4 |
| `pm.agile.backlog` | 12.4 |
| `pm.agile.scrum` | 12.1 |
| `pm.close.results` | 7.6 |
| `pm.devops.incident` | 7.2 |
| `pm.intake.stakeholders` | 9.9 |
| `pm.itproject.cutover` | 9.0 |
| `pm.itproject.migration` | 11.5 |
| `pm.itproject.mvp` | 11.9 |
| `pm.itproject.uat` | 11.5 |
| `pm.negotiate.batna` | 11.2 |
| `pm.perform.tree` | 12.0 |
| `pm.plan.method` | 6.9 |
| `pm.plan.risk` | 7.7 |
| `pm.plan.wbs` | 10.3 |
| `pm.portfolio.prioritise` | 11.6 |
| `pm.run.scope` | 9.6 |
| `pm.scaled.hybrid` | 11.4 |
| `pm.scaled.pi` | 13.8 |

## Exact object paths

One path per object, 138 in all:

```
eng.cost.intro/nl.mp4
eng.cost.intro/en.mp4
eng.cyber.intro/nl.mp4
eng.cyber.intro/en.mp4
eng.drawings.intro/nl.mp4
eng.drawings.intro/en.mp4
eng.drawings.reading/nl.mp4
eng.drawings.reading/en.mp4
eng.flow.intro/nl.mp4
eng.flow.intro/en.mp4
eng.fluids.intro/nl.mp4
eng.fluids.intro/en.mp4
eng.gridbasics.intro/nl.mp4
eng.gridbasics.intro/en.mp4
eng.gridops.intro/nl.mp4
eng.gridops.intro/en.mp4
eng.gridplanning.intro/nl.mp4
eng.gridplanning.intro/en.mp4
eng.improve.intro/nl.mp4
eng.improve.intro/en.mp4
eng.industry40.intro/nl.mp4
eng.industry40.intro/en.mp4
eng.itbasics.intro/nl.mp4
eng.itbasics.intro/en.mp4
eng.joining.defects/nl.mp4
eng.joining.defects/en.mp4
eng.joining.intro/nl.mp4
eng.joining.intro/en.mp4
eng.lines.intro/nl.mp4
eng.lines.intro/en.mp4
eng.machining.measuring/nl.mp4
eng.machining.measuring/en.mp4
eng.maintenance.intro/nl.mp4
eng.maintenance.intro/en.mp4
eng.maintenance.tpm/nl.mp4
eng.maintenance.tpm/en.mp4
eng.mechanics.intro/nl.mp4
eng.mechanics.intro/en.mp4
eng.ot.intro/nl.mp4
eng.ot.intro/en.mp4
eng.ot.isa95/nl.mp4
eng.ot.isa95/en.mp4
eng.ot.orderflow/nl.mp4
eng.ot.orderflow/en.mp4
eng.power.intro/nl.mp4
eng.power.intro/en.mp4
eng.process.intro/nl.mp4
eng.process.intro/en.mp4
eng.process.measure/nl.mp4
eng.process.measure/en.mp4
eng.process.plant/nl.mp4
eng.process.plant/en.mp4
eng.quality.intro/nl.mp4
eng.quality.intro/en.mp4
eng.reliability.intro/nl.mp4
eng.reliability.intro/en.mp4
eng.safety.intro/nl.mp4
eng.safety.intro/en.mp4
eng.safety.loto/nl.mp4
eng.safety.loto/en.mp4
eng.safety.permit/nl.mp4
eng.safety.permit/en.mp4
eng.spc.intro/nl.mp4
eng.spc.intro/en.mp4
eng.switchgear.intro/nl.mp4
eng.switchgear.intro/en.mp4
eng.transformers.intro/nl.mp4
eng.transformers.intro/en.mp4
pm.agile.backlog/nl.mp4
pm.agile.backlog/en.mp4
pm.agile.intro/nl.mp4
pm.agile.intro/en.mp4
pm.agile.scrum/nl.mp4
pm.agile.scrum/en.mp4
pm.approach.intro/nl.mp4
pm.approach.intro/en.mp4
pm.close.intro/nl.mp4
pm.close.intro/en.mp4
pm.close.results/nl.mp4
pm.close.results/en.mp4
pm.consult.intro/nl.mp4
pm.consult.intro/en.mp4
pm.devops.incident/nl.mp4
pm.devops.incident/en.mp4
pm.devops.intro/nl.mp4
pm.devops.intro/en.mp4
pm.formats.intro/nl.mp4
pm.formats.intro/en.mp4
pm.intake.intro/nl.mp4
pm.intake.intro/en.mp4
pm.intake.stakeholders/nl.mp4
pm.intake.stakeholders/en.mp4
pm.itproject.cutover/nl.mp4
pm.itproject.cutover/en.mp4
pm.itproject.intro/nl.mp4
pm.itproject.intro/en.mp4
pm.itproject.migration/nl.mp4
pm.itproject.migration/en.mp4
pm.itproject.mvp/nl.mp4
pm.itproject.mvp/en.mp4
pm.itproject.uat/nl.mp4
pm.itproject.uat/en.mp4
pm.land.intro/nl.mp4
pm.land.intro/en.mp4
pm.lead.intro/nl.mp4
pm.lead.intro/en.mp4
pm.negotiate.batna/nl.mp4
pm.negotiate.batna/en.mp4
pm.negotiate.intro/nl.mp4
pm.negotiate.intro/en.mp4
pm.outside.intro/nl.mp4
pm.outside.intro/en.mp4
pm.perform.tree/nl.mp4
pm.perform.tree/en.mp4
pm.plan.intro/nl.mp4
pm.plan.intro/en.mp4
pm.plan.method/nl.mp4
pm.plan.method/en.mp4
pm.plan.risk/nl.mp4
pm.plan.risk/en.mp4
pm.plan.wbs/nl.mp4
pm.plan.wbs/en.mp4
pm.portfolio.intro/nl.mp4
pm.portfolio.intro/en.mp4
pm.portfolio.prioritise/nl.mp4
pm.portfolio.prioritise/en.mp4
pm.run.intro/nl.mp4
pm.run.intro/en.mp4
pm.run.scope/nl.mp4
pm.run.scope/en.mp4
pm.scaled.hybrid/nl.mp4
pm.scaled.hybrid/en.mp4
pm.scaled.intro/nl.mp4
pm.scaled.intro/en.mp4
pm.scaled.pi/nl.mp4
pm.scaled.pi/en.mp4
pm.stuck.intro/nl.mp4
pm.stuck.intro/en.mp4
```

## Not on the list (kept)

- The 5 Engineering and 4 Projects field films, the two kept intros, and every lesson film a lesson still uses (the KEEP rows of the triage).
- Unfinished films (page but no video yet, for example `eng.joining.arc`) have no bucket objects; nothing to delete.

## Safety notes

- Delete only after the branch with this change is deployed: an old installed app still lists the dropped intros in its cached manifest and may try to play a video that is gone until its service worker updates. Deleting after the deploy has gone out avoids that.
- The films can be rebuilt from `films/<id>/build.mjs` (kept in git) if one is wanted back.
