# Film triage: which lesson films stay (2026-12-06)

Read-only triage for Merijn (6 Dec). Decision rule: a lesson film stays only where motion or a spatial or three-dimensional picture makes the lesson much clearer than text. Keep it for a machine moving, a tool path, material flow, a growing queue, or a chart that changes over time, or where the lesson is hard to follow without it. Remove it where people talk, or where a list, table, document, formula or process is shown that a static picture shows as well. Lesson films listed in `src/content/courses/films/textfirst.js` lean to REMOVE. Where a film is removed, the lesson runs as text, with a static picture where a structure helps.

Scope: lesson films only (every `film:` in `src/content/courses/pm/*.nl.js` and `src/content/courses/eng/*.nl.js`), one row per lesson. Module intro films and field films are listed at the end. Decisions are judged from the film id, the lesson title and the film title in the build header of `films/<film id>/build.mjs`. Rows marked (borderline) are the ones to check first by watching the film.

"Unfinished" means the lesson names a film with no `src/content/courses/films/<id>.html` or no entry in `manifest.json` (no rendered video).

## Counts

| Subject | Lesson rows | KEEP | REMOVE | Unique films | Unfinished films |
|---|---|---|---|---|---|
| Projects | 82 | 12 | 70 | 38 | 18 |
| Engineering | 144 | 118 | 26 | 65 | 17 |
| Total | 226 | 130 | 96 | 103 | 35 |

## Projects

| lesson id | film id | KEEP/REMOVE | reason | unfinished? |
|---|---|---|---|---|
| `pm.agile.scrumbasics` | `pm.agile.scrum` | REMOVE | Sprint cycle is a static loop; text and a picture cover it | no |
| `pm.agile.events` | `pm.agile.scrum` | REMOVE | Sprint cycle is a static loop; text and a picture cover it | no |
| `pm.agile.artefacts` | `pm.agile.scrum` | REMOVE | Sprint cycle is a static loop; text and a picture cover it | no |
| `pm.agile.stories` | `pm.agile.backlog` | REMOVE | Backlog refinement is a list of cards; a static board covers it | no |
| `pm.agile.refine` | `pm.agile.backlog` | REMOVE | Backlog refinement is a list of cards; a static board covers it | no |
| `pm.agile.points` | `pm.agile.backlog` | REMOVE | Backlog refinement is a list of cards; a static board covers it | no |
| `pm.agile.forecast` | `pm.agile.forecast` | KEEP | Forecast and burndown chart changes over time | no |
| `pm.agile.board` | `pm.agile.kanban` | KEEP | Cards moving across columns show flow and bottlenecks | no |
| `pm.agile.wip` | `pm.agile.kanban` | KEEP | Cards moving across columns show flow and bottlenecks | no |
| `pm.agile.flowmetrics` | `pm.agile.kanban` | KEEP | Cards moving across columns show flow and bottlenecks | no |
| `pm.agile.flowsteer` | `pm.agile.forecast` | KEEP | Forecast and burndown chart changes over time | no |
| `pm.close.results` | `pm.close.results` | REMOVE | Before-and-after comparison is a static chart | no |
| `pm.close.acceptance` | `pm.land.handover` | REMOVE | Text-first film; a handover is a process and conversations | yes: no manifest entry |
| `pm.consult.proposal` | `pm.consult.proposal` | REMOVE | Text-first film; a proposal is a document | yes: no manifest entry |
| `pm.consult.pricing` | `pm.consult.proposal` | REMOVE | Text-first film; a proposal is a document | yes: no manifest entry |
| `pm.devops.pipeline` | `pm.devops.pipeline` | KEEP | A commit moving through pipeline stages; the flow is visible | no |
| `pm.devops.fourkeys` | `pm.devops.pipeline` | KEEP | A commit moving through pipeline stages; the flow is visible | no |
| `pm.devops.incident` | `pm.devops.incident` | REMOVE | Definitions of incident and problem; text covers them | no |
| `pm.devops.postmortem` | `pm.devops.postmortem` | REMOVE | Text-first film; a post-mortem is a document and discussion | yes: no manifest entry |
| `pm.intake.ask` | `pm.intake.firsttalk` | REMOVE | Text-first film; people talking in a first conversation | yes: no manifest entry |
| `pm.intake.firsttalk` | `pm.intake.firsttalk` | REMOVE | Text-first film; people talking in a first conversation | yes: no manifest entry |
| `pm.intake.stakeholders` | `pm.intake.stakeholders` | REMOVE | Stakeholder map is a static grid; a picture covers it | no |
| `pm.intake.start` | `pm.run.rhythm` | REMOVE | Text-first film; a meeting rhythm is a static cycle | yes: no manifest entry |
| `pm.intake.done` | `pm.plan.wbs` | REMOVE | Work breakdown is a static tree; a picture covers it | no |
| `pm.itproject.requirements` | `pm.itproject.mvp` | REMOVE | MoSCoW and MVP are lists; text and a table cover it | no |
| `pm.itproject.mvp` | `pm.itproject.mvp` | REMOVE | MoSCoW and MVP are lists; text and a table cover it | no |
| `pm.itproject.rollout` | `pm.itproject.migration` | KEEP | Records moving between systems show migration flow (borderline) | no |
| `pm.itproject.migration` | `pm.itproject.migration` | KEEP | Records moving between systems show migration flow (borderline) | no |
| `pm.itproject.cutover` | `pm.itproject.cutover` | REMOVE | Cutover weekend is a static timeline; a Gantt picture covers it (borderline) | no |
| `pm.itproject.uat` | `pm.itproject.uat` | REMOVE | Acceptance testing is people and a checklist; text covers it | no |
| `pm.itproject.defects` | `pm.itproject.uat` | REMOVE | Acceptance testing is people and a checklist; text covers it | no |
| `pm.land.training` | `pm.land.training` | REMOVE | Text-first film; on-the-job instruction is people talking | yes: no manifest entry |
| `pm.land.change` | `pm.land.adoption` | REMOVE | Text-first film; an adoption curve is a static chart | yes: no manifest entry |
| `pm.land.resistance` | `pm.land.adoption` | REMOVE | Text-first film; an adoption curve is a static chart | yes: no manifest entry |
| `pm.land.communication` | `pm.land.adoption` | REMOVE | Text-first film; an adoption curve is a static chart | yes: no manifest entry |
| `pm.land.handover` | `pm.land.handover` | REMOVE | Text-first film; a handover is a process and conversations | yes: no manifest entry |
| `pm.land.sustain` | `pm.land.handover` | REMOVE | Text-first film; a handover is a process and conversations | yes: no manifest entry |
| `pm.lead.influence` | `pm.intake.stakeholders` | REMOVE | Stakeholder map is a static grid; a picture covers it | no |
| `pm.lead.feedback` | `pm.lead.feedback` | REMOVE | Text-first film; feedback is people talking | yes: no manifest entry |
| `pm.lead.difficult` | `pm.lead.difficult` | REMOVE | Text-first film; three conversations, people talking | yes: no manifest entry |
| `pm.lead.listen` | `pm.intake.firsttalk#5` | REMOVE | Text-first film; people talking in a first conversation | yes: no manifest entry |
| `pm.negotiate.interests` | `pm.negotiate.batna` | REMOVE | BATNA and ZOPA are a static bar picture; text covers it | no |
| `pm.negotiate.batna` | `pm.negotiate.batna` | REMOVE | BATNA and ZOPA are a static bar picture; text covers it | no |
| `pm.negotiate.anchor` | `pm.negotiate.batna` | REMOVE | BATNA and ZOPA are a static bar picture; text covers it | no |
| `pm.negotiate.scope` | `pm.run.scope` | KEEP | Small requests pile up; the growing pile shows scope creep | no |
| `pm.negotiate.no` | `pm.negotiate.batna` | REMOVE | BATNA and ZOPA are a static bar picture; text covers it | no |
| `pm.negotiate.senior` | `pm.lead.feedback` | REMOVE | Text-first film; feedback is people talking | yes: no manifest entry |
| `pm.outside.phasequestions` | `pm.outside.questions` | REMOVE | Text-first film; asking questions is people talking | yes: no manifest entry |
| `pm.outside.fail` | `pm.outside.jargon` | REMOVE | Text-first film; checking plans and jargon is a list | yes: no manifest entry |
| `pm.outside.estimates` | `pm.outside.questions` | REMOVE | Text-first film; asking questions is people talking | yes: no manifest entry |
| `pm.outside.jargon` | `pm.outside.jargon` | REMOVE | Text-first film; checking plans and jargon is a list | yes: no manifest entry |
| `pm.outside.trust` | `pm.outside.experts` | REMOVE | Text-first film; working with experts is people talking | yes: no manifest entry |
| `pm.outside.disagree` | `pm.outside.disagree` | REMOVE | Text-first film; disagreement is people talking | yes: no manifest entry |
| `pm.outside.time` | `pm.outside.disagree` | REMOVE | Text-first film; disagreement is people talking | yes: no manifest entry |
| `pm.outside.redflags` | `pm.outside.experts` | REMOVE | Text-first film; working with experts is people talking | yes: no manifest entry |
| `pm.outside.progress` | `pm.outside.steering` | REMOVE | Text-first film; progress views are a static chart | yes: no manifest entry |
| `pm.outside.decide` | `pm.outside.steering` | REMOVE | Text-first film; progress views are a static chart | yes: no manifest entry |
| `pm.perform.kpis` | `pm.perform.tree` | REMOVE | Strategy-to-team tree is a static diagram | no |
| `pm.perform.tree` | `pm.perform.tree` | REMOVE | Strategy-to-team tree is a static diagram | no |
| `pm.perform.targets` | `pm.perform.tree` | REMOVE | Strategy-to-team tree is a static diagram | no |
| `pm.perform.dialogue` | `pm.lead.feedback` | REMOVE | Text-first film; feedback is people talking | yes: no manifest entry |
| `pm.perform.gaming` | `pm.perform.tree` | REMOVE | Strategy-to-team tree is a static diagram | no |
| `pm.perform.rhythm` | `pm.run.rhythm` | REMOVE | Text-first film; a meeting rhythm is a static cycle | yes: no manifest entry |
| `pm.plan.wbs` | `pm.plan.wbs` | REMOVE | Work breakdown is a static tree; a picture covers it | no |
| `pm.plan.schedule` | `pm.plan.schedule` | KEEP | Critical path visibly shifts when a task slips | no |
| `pm.plan.method` | `pm.plan.method` | REMOVE | Waterfall versus rounds is a static diagram (borderline) | no |
| `pm.plan.estimate` | `pm.plan.wbs` | REMOVE | Work breakdown is a static tree; a picture covers it | no |
| `pm.plan.risk` | `pm.plan.risk` | REMOVE | Pre-mortem is people imagining failure; text covers it | no |
| `pm.plan.raci` | `pm.intake.stakeholders` | REMOVE | Stakeholder map is a static grid; a picture covers it | no |
| `pm.portfolio.programme` | `pm.portfolio.prioritise` | REMOVE | Prioritising is a list and table; a static chart covers it | no |
| `pm.portfolio.prioritise` | `pm.portfolio.prioritise` | REMOVE | Prioritising is a list and table; a static chart covers it | no |
| `pm.portfolio.capacity` | `pm.portfolio.prioritise` | REMOVE | Prioritising is a list and table; a static chart covers it | no |
| `pm.portfolio.governance` | `pm.run.escalation` | REMOVE | Text-first film; a status colour and legend cover it | yes: no manifest entry |
| `pm.portfolio.benefits` | `pm.portfolio.benefits` | REMOVE | Text-first film; result-to-benefit is a chain of text | yes: no manifest entry |
| `pm.run.status` | `pm.run.escalation` | REMOVE | Text-first film; a status colour and legend cover it | yes: no manifest entry |
| `pm.run.scope` | `pm.run.scope` | KEEP | Small requests pile up; the growing pile shows scope creep | no |
| `pm.run.rhythm` | `pm.run.rhythm` | REMOVE | Text-first film; a meeting rhythm is a static cycle | yes: no manifest entry |
| `pm.run.conflict` | `pm.run.conflict` | REMOVE | Text-first film; conflict is people talking | yes: no manifest entry |
| `pm.run.decisions` | `pm.run.escalation` | REMOVE | Text-first film; a status colour and legend cover it | yes: no manifest entry |
| `pm.stuck.diagnose` | `pm.stuck.diagnose` | REMOVE | Text-first film; diagnosis is a decision tree a picture shows | yes: no manifest entry |
| `pm.stuck.experiment` | `pm.stuck.diagnose` | REMOVE | Text-first film; diagnosis is a decision tree a picture shows | yes: no manifest entry |
| `pm.stuck.reset` | `pm.stuck.diagnose` | REMOVE | Text-first film; diagnosis is a decision tree a picture shows | yes: no manifest entry |

## Engineering

| lesson id | film id | KEEP/REMOVE | reason | unfinished? |
|---|---|---|---|---|
| `eng.drawings.views` | `eng.drawings.reading` | REMOVE | A drawing is a static document; an annotated picture covers it | no |
| `eng.drawings.gdt` | `eng.drawings.reading` | REMOVE | A drawing is a static document; an annotated picture covers it | no |
| `eng.gridbasics.basics` | `eng.gridbasics.load` | KEEP | Evening load curve builds over time on a street | no |
| `eng.gridbasics.load` | `eng.gridbasics.load` | KEEP | Evening load curve builds over time on a street | no |
| `eng.gridbasics.levels` | `eng.gridbasics.path` | KEEP | Power flowing along a substation-to-home path; spatial flow | yes: no manifest entry |
| `eng.gridbasics.path` | `eng.gridbasics.path` | KEEP | Power flowing along a substation-to-home path; spatial flow | yes: no manifest entry |
| `eng.gridbasics.roles` | `eng.gridbasics.congestion` | KEEP | Grid fills and congests over time; the motion shows the bottleneck | no |
| `eng.gridbasics.congestion` | `eng.gridbasics.congestion` | KEEP | Grid fills and congests over time; the motion shows the bottleneck | no |
| `eng.gridops.switching` | `eng.switchgear.fiverules` | REMOVE | Five rules are a list; text and a static picture cover it | yes: no manifest entry |
| `eng.gridops.outage` | `eng.gridops.outage` | KEEP | Outage unfolds in steps across the grid; the sequence is the lesson | no |
| `eng.gridplanning.loadflow` | `eng.gridplanning.loadflow` | KEEP | Flows shift across the network under N-1; spatial and moving | no |
| `eng.gridplanning.redundancy` | `eng.gridplanning.loadflow` | KEEP | Flows shift across the network under N-1; spatial and moving | no |
| `eng.gridplanning.flex` | `eng.gridplanning.flex` | KEEP | Batteries and flex shift across a day; a changing picture | yes: no manifest entry |
| `eng.gridplanning.storage` | `eng.gridplanning.flex` | KEEP | Batteries and flex shift across a day; a changing picture | yes: no manifest entry |
| `eng.joining.arc` | `eng.joining.arc` | KEEP | Arc, torch and metal move; hard to follow in text | yes: no manifest entry |
| `eng.joining.weldparams` | `eng.joining.weldparams` | REMOVE | Parameter trade-offs read as a table; a static chart covers it | yes: no manifest entry |
| `eng.joining.wps` | `eng.joining.wps` | REMOVE | A welding procedure is a document; text and a table suffice | yes: no manifest entry |
| `eng.joining.metallurgy` | `eng.joining.metallurgy` | KEEP | Heat spreads through the steel over time (borderline) | yes: no manifest entry |
| `eng.joining.spot` | `eng.joining.spot` | KEEP | A 300 ms spot weld sequence; too fast to follow in text | no |
| `eng.joining.spotwear` | `eng.joining.spot` | KEEP | A 300 ms spot weld sequence; too fast to follow in text | no |
| `eng.joining.spotquality` | `eng.joining.spot` | KEEP | A 300 ms spot weld sequence; too fast to follow in text | no |
| `eng.joining.spotlobe` | `eng.joining.spot` | KEEP | A 300 ms spot weld sequence; too fast to follow in text | no |
| `eng.joining.defects` | `eng.joining.defects` | REMOVE | Defect types are pictures; a static photo set shows them | no |
| `eng.joining.inspection` | `eng.joining.defects` | REMOVE | Defect types are pictures; a static photo set shows them | no |
| `eng.joining.ndt` | `eng.joining.defects` | REMOVE | Defect types are pictures; a static photo set shows them | no |
| `eng.joining.weldrca` | `eng.joining.defects` | REMOVE | Defect types are pictures; a static photo set shows them | no |
| `eng.joining.bolts` | `eng.joining.bolting` | KEEP | Torque and clamp force build as the bolt turns | no |
| `eng.joining.bolting` | `eng.joining.bolting` | KEEP | Torque and clamp force build as the bolt turns | no |
| `eng.joining.tightening` | `eng.joining.bolting` | KEEP | Torque and clamp force build as the bolt turns | no |
| `eng.joining.jointdesign` | `eng.joining.bolting` | KEEP | Torque and clamp force build as the bolt turns | no |
| `eng.joining.bonding` | `eng.joining.bonding` | KEEP | Rivet and clinch tools form the joint; the motion is the point | no |
| `eng.joining.adhesives` | `eng.joining.bonding` | KEEP | Rivet and clinch tools form the joint; the motion is the point | no |
| `eng.joining.rivets` | `eng.joining.bonding` | KEEP | Rivet and clinch tools form the joint; the motion is the point | no |
| `eng.joining.choosejoint` | `eng.joining.bonding` | KEEP | Rivet and clinch tools form the joint; the motion is the point | no |
| `eng.joining.weldcell` | `eng.joining.production` | KEEP | A robot welding cell in motion; a machine moving | yes: no manifest entry |
| `eng.joining.fixturing` | `eng.joining.production` | KEEP | A robot welding cell in motion; a machine moving | yes: no manifest entry |
| `eng.joining.arcon` | `eng.joining.production` | KEEP | A robot welding cell in motion; a machine moving | yes: no manifest entry |
| `eng.joining.weldsystem` | `eng.joining.production` | KEEP | A robot welding cell in motion; a machine moving | yes: no manifest entry |
| `eng.lines.linebasics` | `eng.lines.design` | KEEP | Material flow through a line layout is a spatial picture | no |
| `eng.lines.layout` | `eng.lines.design` | KEEP | Material flow through a line layout is a spatial picture | no |
| `eng.lines.buffers` | `eng.lines.design` | KEEP | Material flow through a line layout is a spatial picture | no |
| `eng.lines.simulation` | `eng.lines.design` | KEEP | Material flow through a line layout is a spatial picture | no |
| `eng.lines.robotbasics` | `eng.lines.robots` | KEEP | Robot arm motion and reach; a 3D machine that moves | no |
| `eng.lines.robots` | `eng.lines.robots` | KEEP | Robot arm motion and reach; a 3D machine that moves | no |
| `eng.lines.robotcell` | `eng.lines.robots` | KEEP | Robot arm motion and reach; a 3D machine that moves | no |
| `eng.lines.vision` | `eng.lines.robots` | KEEP | Robot arm motion and reach; a 3D machine that moves | no |
| `eng.lines.errors` | `eng.lines.errorproof` | KEEP | A poka-yoke stop acting on a part; the motion explains it | no |
| `eng.lines.pokayoke` | `eng.lines.errorproof` | KEEP | A poka-yoke stop acting on a part; the motion explains it | no |
| `eng.lines.sensors` | `eng.lines.errorproof` | KEEP | A poka-yoke stop acting on a part; the motion explains it | no |
| `eng.lines.detection` | `eng.lines.errorproof` | KEEP | A poka-yoke stop acting on a part; the motion explains it | no |
| `eng.lines.variants` | `eng.lines.variants` | KEEP | Changeover steps over time; the sequence shows the gain | no |
| `eng.lines.linechange` | `eng.lines.variants` | KEEP | Changeover steps over time; the sequence shows the gain | no |
| `eng.lines.mixed` | `eng.lines.variants` | KEEP | Changeover steps over time; the sequence shows the gain | no |
| `eng.lines.sequencing` | `eng.lines.variants` | KEEP | Changeover steps over time; the sequence shows the gain | no |
| `eng.lines.plc` | `eng.lines.control` | KEEP | Signals and states change through a cycle; the sequence is visual (borderline) | no |
| `eng.lines.safety` | `eng.lines.control` | KEEP | Signals and states change through a cycle; the sequence is visual (borderline) | no |
| `eng.lines.oee_auto` | `eng.lines.control` | KEEP | Signals and states change through a cycle; the sequence is visual (borderline) | no |
| `eng.lines.stoppages` | `eng.lines.control` | KEEP | Signals and states change through a cycle; the sequence is visual (borderline) | no |
| `eng.machining.processes` | `eng.machining.overview` | KEEP | Bar becomes shaft through machining stages; a 3D part changing | no |
| `eng.machining.cutting` | `eng.machining.turning` | KEEP | Lathe turning in motion; a moving machine, the example case | no |
| `eng.machining.turnfinish` | `eng.machining.turning` | KEEP | Lathe turning in motion; a moving machine, the example case | no |
| `eng.machining.turncell` | `eng.machining.turning` | KEEP | Lathe turning in motion; a moving machine, the example case | no |
| `eng.machining.mill` | `eng.machining.milling` | KEEP | Milling cutter moving over the part; a cutting process | no |
| `eng.machining.millfeeds` | `eng.machining.milling` | KEEP | Milling cutter moving over the part; a cutting process | no |
| `eng.machining.millstrategy` | `eng.machining.milling` | KEEP | Milling cutter moving over the part; a cutting process | no |
| `eng.machining.fiveaxis` | `eng.machining.milling` | KEEP | Milling cutter moving over the part; a cutting process | no |
| `eng.machining.drill` | `eng.machining.drilling` | KEEP | Drill in motion; a cutting process you see move | no |
| `eng.machining.holes` | `eng.machining.drilling` | KEEP | Drill in motion; a cutting process you see move | no |
| `eng.machining.deephole` | `eng.machining.drilling` | KEEP | Drill in motion; a cutting process you see move | no |
| `eng.machining.holequality` | `eng.machining.drilling` | KEEP | Drill in motion; a cutting process you see move | no |
| `eng.machining.cnc` | `eng.machining.cnc` | KEEP | Machine axes moving; the machine is the lesson | no |
| `eng.machining.gcode` | `eng.machining.gcode` | KEEP | Tool path follows each code line; motion links code to cut (borderline) | no |
| `eng.machining.offsets` | `eng.machining.offsets` | KEEP | Tool position shifts with each offset; the correction is motion (borderline) | no |
| `eng.machining.cam` | `eng.machining.cam` | KEEP | Toolpath simulation and prove-out; a tool moving over the part | no |
| `eng.machining.toolbasics` | `eng.machining.tooling` | KEEP | Insert geometry and cutting edge in 3D; a spatial picture helps (borderline) | no |
| `eng.machining.tools` | `eng.machining.tooling` | KEEP | Insert geometry and cutting edge in 3D; a spatial picture helps (borderline) | no |
| `eng.machining.toollife` | `eng.machining.tooling` | KEEP | Insert geometry and cutting edge in 3D; a spatial picture helps (borderline) | no |
| `eng.machining.toolcost` | `eng.machining.tooling` | KEEP | Insert geometry and cutting edge in 3D; a spatial picture helps (borderline) | no |
| `eng.machining.fixtures` | `eng.machining.workholding` | REMOVE | Locating and clamping points are a static 3D picture | yes: no manifest entry |
| `eng.machining.quality` | `eng.machining.measuring` | REMOVE | Measurement and capability is a distribution chart; static chart covers it | no |
| `eng.machining.metrology` | `eng.machining.measuring` | REMOVE | Measurement and capability is a distribution chart; static chart covers it | no |
| `eng.machining.capable` | `eng.machining.measuring` | REMOVE | Measurement and capability is a distribution chart; static chart covers it | no |
| `eng.maintenance.strategies` | `eng.maintenance.failure` | KEEP | Wear grows over time until failure; a changing curve | no |
| `eng.maintenance.failure` | `eng.maintenance.failure` | KEEP | Wear grows over time until failure; a changing curve | no |
| `eng.maintenance.condition` | `eng.maintenance.failure` | KEEP | Wear grows over time until failure; a changing curve | no |
| `eng.maintenance.tpm` | `eng.maintenance.tpm` | REMOVE | Mostly steps and a checklist; a static picture covers it | no |
| `eng.mechanics.forces` | `eng.mechanics.load` | KEEP | A beam bends under load; the stress picture moves (borderline) | yes: no manifest entry |
| `eng.mechanics.stress` | `eng.mechanics.load` | KEEP | A beam bends under load; the stress picture moves (borderline) | yes: no manifest entry |
| `eng.mechanics.strength` | `eng.mechanics.tensile` | KEEP | Specimen stretches in the machine while the curve grows | no |
| `eng.mechanics.fatigue` | `eng.mechanics.fatigue` | KEEP | A crack grows over cycles until the shaft breaks; motion shows it | no |
| `eng.mechanics.heattreat` | `eng.mechanics.heattreat` | KEEP | Temperature and structure change over the treatment cycle (borderline) | no |
| `eng.moulding.machine` | `eng.moulding.machine` | KEEP | Moulding machine in 3D moving through its cycle | no |
| `eng.moulding.screw` | `eng.moulding.machine` | KEEP | Moulding machine in 3D moving through its cycle | no |
| `eng.moulding.clamp` | `eng.moulding.machine` | KEEP | Moulding machine in 3D moving through its cycle | no |
| `eng.moulding.electric` | `eng.moulding.machine` | KEEP | Moulding machine in 3D moving through its cycle | no |
| `eng.moulding.cycle` | `eng.moulding.cycle` | KEEP | Cycle timeline builds over time; output changes with it (borderline) | yes: no manifest entry |
| `eng.moulding.cooling` | `eng.moulding.cooling` | KEEP | Heat flow through the mould over time; spatial and moving | yes: no manifest entry |
| `eng.moulding.cavities` | `eng.moulding.cavities` | KEEP | Cavity fill and cycle timing are motion-based (borderline) | yes: no manifest entry |
| `eng.moulding.partcost` | `eng.moulding.partcost` | REMOVE | Cost breakdown is a static bar chart or table | yes: no manifest entry |
| `eng.moulding.materials` | `eng.moulding.materials` | KEEP | Pellet to melt is material flow through the machine | yes: no manifest entry |
| `eng.moulding.polymers` | `eng.moulding.materials` | KEEP | Pellet to melt is material flow through the machine | yes: no manifest entry |
| `eng.moulding.drying` | `eng.moulding.materials` | KEEP | Pellet to melt is material flow through the machine | yes: no manifest entry |
| `eng.moulding.fillers` | `eng.moulding.materials` | KEEP | Pellet to melt is material flow through the machine | yes: no manifest entry |
| `eng.moulding.defects` | `eng.moulding.defects` | KEEP | A defect forms as melt flows; the formation is motion | no |
| `eng.moulding.diagnose` | `eng.moulding.defects` | KEEP | A defect forms as melt flows; the formation is motion | no |
| `eng.moulding.warpage` | `eng.moulding.defects` | KEEP | A defect forms as melt flows; the formation is motion | no |
| `eng.moulding.defectdata` | `eng.moulding.defects` | KEEP | A defect forms as melt flows; the formation is motion | no |
| `eng.moulding.setup` | `eng.moulding.setting` | KEEP | Inside the mould during filling and cooling; motion-based | no |
| `eng.moulding.process` | `eng.moulding.setting` | KEEP | Inside the mould during filling and cooling; motion-based | no |
| `eng.moulding.scientific` | `eng.moulding.setting` | KEEP | Inside the mould during filling and cooling; motion-based | no |
| `eng.moulding.validation` | `eng.moulding.setting` | KEEP | Inside the mould during filling and cooling; motion-based | no |
| `eng.moulding.tooling` | `eng.moulding.moulds` | KEEP | Mould halves and parts in 3D; spatial and moving | no |
| `eng.moulding.mouldparts` | `eng.moulding.moulds` | KEEP | Mould halves and parts in 3D; spatial and moving | no |
| `eng.moulding.mouldcare` | `eng.moulding.moulds` | KEEP | Mould halves and parts in 3D; spatial and moving | no |
| `eng.moulding.newmould` | `eng.moulding.moulds` | KEEP | Mould halves and parts in 3D; spatial and moving | no |
| `eng.ot.levels` | `eng.ot.isa95` | REMOVE | Layered systems are a static diagram; arrows cover the flow | no |
| `eng.ot.purdue` | `eng.ot.isa95` | REMOVE | Layered systems are a static diagram; arrows cover the flow | no |
| `eng.ot.systems` | `eng.ot.isa95` | REMOVE | Layered systems are a static diagram; arrows cover the flow | no |
| `eng.ot.orderflow` | `eng.ot.orderflow` | REMOVE | Order and data flow reads as a static diagram with arrows (borderline) | no |
| `eng.power.basics` | `eng.power.motor` | KEEP | Rotating magnetic field; the motion is the core idea | no |
| `eng.power.motors` | `eng.power.motor` | KEEP | Rotating magnetic field; the motion is the core idea | no |
| `eng.power.drives` | `eng.power.drives` | KEEP | Motor start-up and speed ramp over time | no |
| `eng.power.air` | `eng.power.air` | KEEP | Air leaks are invisible; a flow picture shows the waste (borderline) | no |
| `eng.power.hydraulics` | `eng.power.hydraulics` | KEEP | Cylinder and pump moving; hydraulic motion is the lesson | no |
| `eng.process.types` | `eng.process.plant` | REMOVE | Plant building blocks are a static flow diagram (borderline) | no |
| `eng.process.variables` | `eng.process.measure` | REMOVE | Line measurement is a static chart and definitions (borderline) | no |
| `eng.process.batch` | `eng.process.batch` | KEEP | Batch steps unfold over 300 minutes; a timeline changing (borderline) | no |
| `eng.quality.tolerance` | `eng.quality.tolerance` | KEEP | Spread widens as parts are made; a distribution changing (borderline) | no |
| `eng.quality.variation` | `eng.quality.tolerance` | KEEP | Spread widens as parts are made; a distribution changing (borderline) | no |
| `eng.quality.capability` | `eng.quality.tolerance` | KEEP | Spread widens as parts are made; a distribution changing (borderline) | no |
| `eng.quality.spc` | `eng.quality.spc` | KEEP | A control chart alarms over time; a changing chart | no |
| `eng.safety.lmra` | `eng.safety.permit` | REMOVE | A permit is a document and a conversation; text covers it | no |
| `eng.safety.loto` | `eng.safety.loto` | REMOVE | Lock-out steps are a checklist; a static picture covers them | no |
| `eng.safety.nen3140` | `eng.switchgear.fiverules` | REMOVE | Five rules are a list; text and a static picture cover it | yes: no manifest entry |
| `eng.safety.permit` | `eng.safety.permit` | REMOVE | A permit is a document and a conversation; text covers it | no |
| `eng.spc.charts` | `eng.quality.spc` | KEEP | A control chart alarms over time; a changing chart | no |
| `eng.spc.tampering` | `eng.quality.spc` | KEEP | A control chart alarms over time; a changing chart | no |
| `eng.switchgear.devices` | `eng.switchgear.devices` | KEEP | Breaker parts and states show what the device does (borderline) | no |
| `eng.switchgear.installations` | `eng.switchgear.devices` | KEEP | Breaker parts and states show what the device does (borderline) | no |
| `eng.switchgear.automation` | `eng.switchgear.automation` | KEEP | Ring switches itself; switching states over time | no |
| `eng.switchgear.protection` | `eng.switchgear.protection` | KEEP | Fault current rises and trips over time; a moving curve | yes: no manifest entry |
| `eng.switchgear.selectivity` | `eng.switchgear.protection` | KEEP | Fault current rises and trips over time; a moving curve | yes: no manifest entry |
| `eng.switchgear.safety` | `eng.switchgear.fiverules` | REMOVE | Five rules are a list; text and a static picture cover it | yes: no manifest entry |
| `eng.transformers.principle` | `eng.transformers.principle` | KEEP | Magnetic flux moving through coils is hard to see in text | yes: no manifest entry |

## Unfinished films (no rendered video)

- `eng.gridbasics.path`: no manifest entry
- `eng.gridplanning.flex`: no manifest entry
- `eng.joining.arc`: no manifest entry
- `eng.joining.metallurgy`: no manifest entry
- `eng.joining.production`: no manifest entry
- `eng.joining.weldparams`: no manifest entry
- `eng.joining.wps`: no manifest entry
- `eng.machining.workholding`: no manifest entry
- `eng.mechanics.load`: no manifest entry
- `eng.moulding.cavities`: no manifest entry
- `eng.moulding.cooling`: no manifest entry
- `eng.moulding.cycle`: no manifest entry
- `eng.moulding.materials`: no manifest entry
- `eng.moulding.partcost`: no manifest entry
- `eng.switchgear.fiverules`: no manifest entry
- `eng.switchgear.protection`: no manifest entry
- `eng.transformers.principle`: no manifest entry
- `pm.consult.proposal`: no manifest entry
- `pm.devops.postmortem`: no manifest entry
- `pm.intake.firsttalk`: no manifest entry
- `pm.land.adoption`: no manifest entry
- `pm.land.handover`: no manifest entry
- `pm.land.training`: no manifest entry
- `pm.lead.difficult`: no manifest entry
- `pm.lead.feedback`: no manifest entry
- `pm.outside.disagree`: no manifest entry
- `pm.outside.experts`: no manifest entry
- `pm.outside.jargon`: no manifest entry
- `pm.outside.questions`: no manifest entry
- `pm.outside.steering`: no manifest entry
- `pm.portfolio.benefits`: no manifest entry
- `pm.run.conflict`: no manifest entry
- `pm.run.escalation`: no manifest entry
- `pm.run.rhythm`: no manifest entry
- `pm.stuck.diagnose`: no manifest entry

## Module intro films (not triaged)

- `eng.cost.intro`: rendered
- `eng.cyber.intro`: rendered
- `eng.drawings.intro`: rendered
- `eng.flow.intro`: rendered
- `eng.fluids.intro`: rendered
- `eng.gridbasics.intro`: rendered
- `eng.gridops.intro`: rendered
- `eng.gridplanning.intro`: rendered
- `eng.improve.intro`: rendered
- `eng.industry40.intro`: rendered
- `eng.itbasics.intro`: rendered
- `eng.joining.intro`: rendered
- `eng.lines.intro`: rendered
- `eng.machining.intro`: rendered
- `eng.maintenance.intro`: rendered
- `eng.mechanics.intro`: rendered
- `eng.moulding.intro`: rendered
- `eng.ot.intro`: rendered
- `eng.power.intro`: rendered
- `eng.process.intro`: rendered
- `eng.quality.intro`: rendered
- `eng.reliability.intro`: rendered
- `eng.safety.intro`: rendered
- `eng.spc.intro`: rendered
- `eng.switchgear.intro`: rendered
- `eng.transformers.intro`: rendered
- `pm.agile.intro`: rendered
- `pm.approach.intro`: rendered
- `pm.close.intro`: rendered
- `pm.consult.intro`: rendered
- `pm.devops.intro`: rendered
- `pm.formats.intro`: rendered
- `pm.intake.intro`: rendered
- `pm.itproject.intro`: rendered
- `pm.land.intro`: rendered
- `pm.lead.intro`: rendered
- `pm.negotiate.intro`: rendered
- `pm.outside.intro`: rendered
- `pm.plan.intro`: rendered
- `pm.portfolio.intro`: rendered
- `pm.run.intro`: rendered
- `pm.scaled.intro`: rendered
- `pm.stuck.intro`: rendered

## Field films (not triaged)

- `eng.field.better`: rendered
- `eng.field.digital`: rendered
- `eng.field.energy`: rendered
- `eng.field.making`: rendered
- `eng.field.run`: rendered
- `pm.field.it`: rendered
- `pm.field.lifecycle`: rendered
- `pm.field.people`: rendered
- `pm.field.portfolio`: rendered

## Decision (Merijn, 6 Dec)

- **Projects: stricter than the list.** Keep only the Kanban board (`pm.agile.kanban`), forecast and burndown (`pm.agile.forecast`), the DevOps pipeline (`pm.devops.pipeline`) and the critical path (`pm.plan.schedule`), on the lessons the table lists for them. Also remove `pm.itproject.migration` and `pm.run.scope`. Every other Projects lesson film comes off.
- **Engineering: as listed.** The 26 REMOVE rows come off; the rest stay.
- Next task (one agent, sonnet): remove the films from those lessons (lesson `film:` fields, `textfirst.js` entries no longer needed, film tests, SHELL and manifest only where a film is no longer used anywhere), make sure each lesson still reads well as text (the teach blocks carry what the film carried; add a picture where a static structure helps, rule 5.2), then a review. Keep the film folders and pages in git history; delete the built pages and VTTs from the app only if nothing references them. Unfinished films (no rendered video) that stay get rendered later; those that go need nothing.
- Done (6 Dec): removal merged into the main branch (CACHE v425). Open: the DMAIC branch `claude/dmaic-backup` still has `pm.field.lifecycle` and `pm.approach.intro` (both intro/field films, outside this triage) and will need a merge with this removal when it lands.

## Module intro films, triaged (10 Dec)

Storage was over its limit (Merijn, 10 Dec). Rule applied: an intro film stays only where a moving process is the core and one picture cannot show it. Most intros walk the topics and end on a map, which is a static structure, so they become a text introduction (`src/content/courses/introtext.js`, shown on the module screen). Field films (`*.field.*`) are out of scope and stay.

| intro film | decision | reason |
|---|---|---|
| `eng.cost.intro` | TEXT | cost build-up and investment appraisal are tables and a cash-flow picture; static |
| `eng.cyber.intro` | TEXT | zones, a guarded link, the law and an incident plan; a zone map is static |
| `eng.drawings.intro` | TEXT | reading a drawing is a still document; control loops are one block diagram |
| `eng.flow.intro` | TEXT | topics are four ideas (takt, bottleneck, OEE, changeover) and the closing map; a yamazumi and a loss tree are static pictures |
| `eng.fluids.intro` | TEXT | pump curve, heat exchanger and steam are curves and diagrams; the pipe layout fits one picture |
| `eng.gridbasics.intro` | TEXT | kWh to 380 kV, roles and money, congestion are a one-line grid picture plus text; static |
| `eng.gridops.intro` | TEXT | the connection process and outage handling are a sequence of steps; a numbered list does the job |
| `eng.gridplanning.intro` | TEXT | forecasts, N-1, investment plan and flexibility are charts and a decision; static |
| `eng.improve.intro` | TEXT | root cause tools, PDCA, A3 and kaizen are diagrams and a cycle; static |
| `eng.industry40.intro` | TEXT | data quality, dashboards, integration and AI are a pipeline diagram; static |
| `eng.itbasics.intro` | TEXT | network, server, database and API are a layered diagram; static |
| `eng.joining.intro` | TEXT | six ways of joining compared: a table of methods with a picture each; the moving arc and spot lessons carry their own films |
| `eng.lines.intro` | TEXT | line layout, robots, poka-yoke and a business case are structures and a calculation; static |
| `eng.machining.intro` | KEEP | a part being cut from a block by tools that move; chip, tool path and workpiece are a moving, three-dimensional picture a static map cannot give. |
| `eng.maintenance.intro` | TEXT | strategies, TPM, planning and KPIs are a list and a loop; static |
| `eng.mechanics.intro` | TEXT | forces, tests and fatigue are shown well by one picture each; the lessons that need motion have their own film |
| `eng.moulding.intro` | KEEP | one press cycle in time (close, inject, hold, cool, open, eject); plastic flowing into a mould and the order of the phases is the content. |
| `eng.ot.intro` | TEXT | ISA-95 and Purdue are layers of one map; static |
| `eng.power.intro` | TEXT | kW, motors, drives and air are formulas and a single-line picture; the rotating field has its own lesson film |
| `eng.process.intro` | TEXT | a process flow diagram and a mass balance are static structures; the flow through the plant fits in one diagram |
| `eng.quality.intro` | TEXT | tolerances, capability, control charts and risk are definitions and charts; nothing moves |
| `eng.reliability.intro` | TEXT | bathtub curve, FMECA table and RCM logic are static charts and tables |
| `eng.safety.intro` | TEXT | risk, lockout, machine safety and culture are rules and steps; a numbered list does the job |
| `eng.spc.intro` | TEXT | measurement systems, control charts and capability are charts; static |
| `eng.switchgear.intro` | TEXT | devices, installations, protection and the five rules are structures and steps; static |
| `eng.transformers.intro` | TEXT | transformer, loading, cable and connection: structure and condition, one picture each; static |
| `pm.agile.intro` | TEXT | mindset, Scrum, backlog and Kanban are a loop and a board; the moving board has its own lesson film |
| `pm.approach.intro` | TEXT | a route, a method choice and tools; a map and a table |
| `pm.close.intro` | TEXT | proving results, handover, retrospective are steps and documents; static |
| `pm.consult.intro` | TEXT | proposal, relationship, ethics and growth are a story and a list; people talking |
| `pm.devops.intro` | TEXT | a pipeline and DORA numbers are one diagram; the moving pipeline has its own lesson film |
| `pm.formats.intro` | TEXT | meeting formats are a table; people talking is not motion |
| `pm.intake.intro` | TEXT | question to proposal is a list of steps and documents; static |
| `pm.itproject.intro` | TEXT | requirements, vendor choice, go-live and adoption are lists and a timeline; static |
| `pm.land.intro` | TEXT | standard work, handover, sustaining and benefits are steps; static |
| `pm.lead.intro` | TEXT | influence, feedback and coaching are conversations; people talking |
| `pm.negotiate.intro` | TEXT | interests, alternatives, trades are a conversation; people talking |
| `pm.outside.intro` | TEXT | questions and working with experts are conversations; people talking |
| `pm.plan.intro` | TEXT | WBS, schedule, estimates and risk are four static pictures |
| `pm.portfolio.intro` | TEXT | programmes, priorities and gates are a table and a map; static |
| `pm.run.intro` | TEXT | steering, change control, meetings, escalation are routines and lists; static |
| `pm.scaled.intro` | TEXT | SAFe train and PI planning are a structure; static |
| `pm.stuck.intro` | TEXT | diagnosis, politics and restarting are a conversation and a checklist; people talking |

Count: 2 kept, 41 dropped (43 intro films before). The 24 Engineering and 17 Projects intros that go were 5 to 9 MB each. Pm.measure, pm.analyse and pm.perform never had an intro film; they get a text introduction as well, so every module opens the same way.
