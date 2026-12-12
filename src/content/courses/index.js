// Course index: subjects, tracks and module metadata, without lesson bodies,
// so the course home renders without loading content. Ids are stable:
// progress hangs on them. Module id '<subject>.<slug>', lesson id
// '<moduleId>.<slug>', question id '<lessonId>#r<n>' (recall) or '#p<n>' (pre),
// or '<lessonId>#b<n>' for a practice-test bank item (v18).
import { BANKS } from './banklist.js';
import { flatLesson, partIdsOf } from '../../core/micro.js';

export const SUBJECTS = ['eng', 'pm', 'speak'];
export const TRACKS = { eng: ['basics', 'discrete', 'grid', 'it'], pm: ['project', 'agile'], speak: ['core', 'use', 'pressure'] };

export const MODULES = [
  { id: 'eng.flow', subject: 'eng', track: 'basics', level: 1, title: { en: 'Capacity and flow', nl: 'Capaciteit en flow' }, blurb: { en: 'Takt, bottlenecks, OEE: how much a line can make and why it doesn’t.', nl: 'Takt, bottlenecks, OEE: hoeveel een lijn kan maken en waarom dat niet lukt.' },
    topics: [
      { id: 'takt', title: { en: 'Takt and line balance', nl: 'Takt en lijnbalans' }, levels: ['eng.flow.takt', 'eng.flow.balance', 'eng.flow.precedence', 'eng.flow.staffing'] },
      { id: 'bottleneck', title: { en: 'Bottleneck and capacity', nl: 'Bottleneck en capaciteit' }, levels: ['eng.flow.bottleneck', 'eng.flow.capacity', 'eng.flow.toc', 'eng.flow.throughput'] },
      { id: 'oee', title: { en: 'OEE and losses', nl: 'OEE en verliezen' }, levels: ['eng.flow.oee', 'eng.flow.downtime', 'eng.flow.teep', 'eng.flow.oeecase'] },
      { id: 'changeover', title: { en: 'Changeover and batch size', nl: 'Omstellen en seriegrootte' }, levels: ['eng.flow.changeover', 'eng.flow.smed', 'eng.flow.batch', 'eng.flow.wheel'] },
    ],
    lessons: ['eng.flow.takt', 'eng.flow.balance', 'eng.flow.precedence', 'eng.flow.staffing', 'eng.flow.bottleneck', 'eng.flow.capacity', 'eng.flow.toc', 'eng.flow.throughput', 'eng.flow.oee', 'eng.flow.downtime', 'eng.flow.teep', 'eng.flow.oeecase', 'eng.flow.changeover', 'eng.flow.smed', 'eng.flow.batch', 'eng.flow.wheel'],
    questions: { 'eng.flow.takt': 4, 'eng.flow.balance': 4, 'eng.flow.precedence': 4, 'eng.flow.staffing': 4, 'eng.flow.bottleneck': 4, 'eng.flow.capacity': 4, 'eng.flow.toc': 4, 'eng.flow.throughput': 4, 'eng.flow.oee': 4, 'eng.flow.downtime': 4, 'eng.flow.teep': 4, 'eng.flow.oeecase': 4, 'eng.flow.changeover': 4, 'eng.flow.smed': 4, 'eng.flow.batch': 4, 'eng.flow.wheel': 4 } },
  { id: 'eng.quality', subject: 'eng', track: 'basics', level: 1, title: { en: 'Quality basics', nl: 'Kwaliteit: de basis' }, blurb: { en: 'Tolerances, capability, control charts and root cause: how engineers talk about good parts.', nl: 'Toleranties, procesgeschiktheid, regelkaarten en oorzaakanalyse: hoe engineers over goede onderdelen praten.' },
    topics: [
      { id: 'tolerances', title: { en: 'Tolerances and measuring', nl: 'Toleranties en meten' }, levels: ['eng.quality.tolerance', 'eng.quality.gauges', 'eng.quality.gdt', 'eng.quality.stackup'] },
      { id: 'capability', title: { en: 'Variation and capability', nl: 'Spreiding en procesgeschiktheid' }, levels: ['eng.quality.variation', 'eng.quality.capability', 'eng.quality.capstudy', 'eng.quality.sigma'] },
      { id: 'spc', title: { en: 'SPC and control charts', nl: 'SPC en regelkaarten' }, levels: ['eng.quality.datatools', 'eng.quality.spc', 'eng.quality.chartchoice', 'eng.quality.spcpractice'] },
      { id: 'risk', title: { en: 'Risk and control', nl: 'Risico en beheersing' }, levels: ['eng.quality.nonconform', 'eng.quality.fmea', 'eng.quality.controlplan', 'eng.quality.eightd'] },
    ],
    lessons: ['eng.quality.tolerance', 'eng.quality.gauges', 'eng.quality.gdt', 'eng.quality.stackup', 'eng.quality.variation', 'eng.quality.capability', 'eng.quality.capstudy', 'eng.quality.sigma', 'eng.quality.datatools', 'eng.quality.spc', 'eng.quality.chartchoice', 'eng.quality.spcpractice', 'eng.quality.nonconform', 'eng.quality.fmea', 'eng.quality.controlplan', 'eng.quality.eightd'],
    questions: { 'eng.quality.tolerance': 4, 'eng.quality.gauges': 4, 'eng.quality.gdt': 4, 'eng.quality.stackup': 4, 'eng.quality.variation': 4, 'eng.quality.capability': 4, 'eng.quality.capstudy': 4, 'eng.quality.sigma': 4, 'eng.quality.datatools': 4, 'eng.quality.spc': 4, 'eng.quality.chartchoice': 4, 'eng.quality.spcpractice': 4, 'eng.quality.nonconform': 4, 'eng.quality.fmea': 4, 'eng.quality.controlplan': 4, 'eng.quality.eightd': 4 } },
  { id: 'eng.process', subject: 'eng', track: 'basics', level: 1, title: { en: 'Process engineering basics', nl: 'Procestechniek: de basis' }, blurb: { en: 'Batch or continuous, process diagrams, control loops, mass and energy balances, batch capacity and scale-up: how process plants think.', nl: 'Batch of continu, processchema’s, regelkringen, massa- en energiebalans, batchcapaciteit en opschalen: hoe procesfabrieken denken.' },
    topics: [
      { id: 'types', title: { en: 'Process types and diagrams', nl: 'Procestypen en processchema’s' }, levels: ['eng.process.types', 'eng.process.diagrams', 'eng.process.buffers', 'eng.process.continuous'] },
      { id: 'control', title: { en: 'Process variables and control', nl: 'Procesgrootheden en regelen' }, levels: ['eng.process.variables', 'eng.process.loops', 'eng.process.strategies', 'eng.process.variability'] },
      { id: 'balances', title: { en: 'Mass and energy balances', nl: 'Massa- en energiebalans' }, levels: ['eng.process.mass', 'eng.process.energy', 'eng.process.blending', 'eng.process.pinch'] },
      { id: 'capacity', title: { en: 'Batch capacity and scale-up', nl: 'Batchcapaciteit en opschalen' }, levels: ['eng.process.batch', 'eng.process.scaleup', 'eng.process.scheduling', 'eng.process.debottleneck'] },
    ],
    lessons: ['eng.process.types', 'eng.process.diagrams', 'eng.process.buffers', 'eng.process.continuous', 'eng.process.variables', 'eng.process.loops', 'eng.process.strategies', 'eng.process.variability', 'eng.process.mass', 'eng.process.energy', 'eng.process.blending', 'eng.process.pinch', 'eng.process.batch', 'eng.process.scaleup', 'eng.process.scheduling', 'eng.process.debottleneck'],
    questions: { 'eng.process.types': 4, 'eng.process.diagrams': 4, 'eng.process.buffers': 4, 'eng.process.continuous': 4, 'eng.process.variables': 4, 'eng.process.loops': 4, 'eng.process.strategies': 4, 'eng.process.variability': 4, 'eng.process.mass': 4, 'eng.process.energy': 4, 'eng.process.blending': 4, 'eng.process.pinch': 4, 'eng.process.batch': 4, 'eng.process.scaleup': 4, 'eng.process.scheduling': 4, 'eng.process.debottleneck': 4 } },
  { id: 'eng.mechanics', subject: 'eng', track: 'basics', level: 1, title: { en: 'Materials and strength', nl: 'Materialen en sterkte' }, blurb: { en: 'Forces, bending and stress; tensile and hardness tests, toughness and certificates; fatigue and how parts break; heat treatment, steel names and material choice.', nl: 'Krachten, buiging en spanning; trek- en hardheidsproeven, taaiheid en certificaten; vermoeiing en hoe onderdelen breken; warmtebehandeling, staalnamen en materiaalkeuze.' },
    topics: [
      { id: 'load', title: { en: 'Forces, moments and stress', nl: 'Krachten, momenten en spanning' }, levels: ['eng.mechanics.forces', 'eng.mechanics.stress', 'eng.mechanics.bending', 'eng.mechanics.calccheck'] },
      { id: 'strength', title: { en: 'Material strength and testing', nl: 'Materiaalsterkte en beproeving' }, levels: ['eng.mechanics.strength', 'eng.mechanics.testing', 'eng.mechanics.toughness', 'eng.mechanics.traceability'] },
      { id: 'failure', title: { en: 'Fatigue and failure', nl: 'Vermoeiing en breuk' }, levels: ['eng.mechanics.fatigue', 'eng.mechanics.fracture', 'eng.mechanics.snlife', 'eng.mechanics.weldfatigue'] },
      { id: 'choice', title: { en: 'Heat treatment and material choice', nl: 'Warmtebehandeling en materiaalkeuze' }, levels: ['eng.mechanics.materials', 'eng.mechanics.heattreat', 'eng.mechanics.designation', 'eng.mechanics.selection'] },
    ],
    lessons: ['eng.mechanics.forces', 'eng.mechanics.stress', 'eng.mechanics.bending', 'eng.mechanics.calccheck', 'eng.mechanics.strength', 'eng.mechanics.testing', 'eng.mechanics.toughness', 'eng.mechanics.traceability', 'eng.mechanics.fatigue', 'eng.mechanics.fracture', 'eng.mechanics.snlife', 'eng.mechanics.weldfatigue', 'eng.mechanics.materials', 'eng.mechanics.heattreat', 'eng.mechanics.designation', 'eng.mechanics.selection'],
    questions: { 'eng.mechanics.forces': 4, 'eng.mechanics.stress': 4, 'eng.mechanics.bending': 4, 'eng.mechanics.calccheck': 4, 'eng.mechanics.strength': 4, 'eng.mechanics.testing': 4, 'eng.mechanics.toughness': 4, 'eng.mechanics.traceability': 4, 'eng.mechanics.fatigue': 4, 'eng.mechanics.fracture': 4, 'eng.mechanics.snlife': 4, 'eng.mechanics.weldfatigue': 4, 'eng.mechanics.materials': 4, 'eng.mechanics.heattreat': 4, 'eng.mechanics.designation': 4, 'eng.mechanics.selection': 4 } },
  { id: 'eng.maintenance', subject: 'eng', track: 'basics', level: 2, title: { en: 'Maintenance', nl: 'Onderhoud' }, blurb: { en: 'From breakdown to predictive: strategies, TPM, planning and spare parts, and the numbers that show whether maintenance works.', nl: 'Van storing tot voorspellend: strategieën, TPM, werkvoorbereiding en reservedelen, en de cijfers die laten zien of onderhoud werkt.' },
    topics: [
      { id: 'strategy', title: { en: 'Maintenance strategies', nl: 'Onderhoudsstrategieën' }, levels: ['eng.maintenance.strategies', 'eng.maintenance.failure', 'eng.maintenance.condition', 'eng.maintenance.pmreview'] },
      { id: 'tpm', title: { en: 'TPM and autonomous maintenance', nl: 'TPM en autonoom onderhoud' }, levels: ['eng.maintenance.tpm', 'eng.maintenance.cilt', 'eng.maintenance.amsteps', 'eng.maintenance.pillars'] },
      { id: 'planning', title: { en: 'Planning, scheduling and spare parts', nl: 'Werkvoorbereiding, planning en reservedelen' }, levels: ['eng.maintenance.cmms', 'eng.maintenance.planning', 'eng.maintenance.stores', 'eng.maintenance.shutdown'] },
      { id: 'measure', title: { en: 'Measuring maintenance', nl: 'Onderhoud meten' }, levels: ['eng.maintenance.metrics', 'eng.maintenance.workmix', 'eng.maintenance.kpiset', 'eng.maintenance.cost'] },
    ],
    lessons: ['eng.maintenance.strategies', 'eng.maintenance.failure', 'eng.maintenance.condition', 'eng.maintenance.pmreview', 'eng.maintenance.tpm', 'eng.maintenance.cilt', 'eng.maintenance.amsteps', 'eng.maintenance.pillars', 'eng.maintenance.cmms', 'eng.maintenance.planning', 'eng.maintenance.stores', 'eng.maintenance.shutdown', 'eng.maintenance.metrics', 'eng.maintenance.workmix', 'eng.maintenance.kpiset', 'eng.maintenance.cost'],
    questions: { 'eng.maintenance.strategies': 4, 'eng.maintenance.failure': 4, 'eng.maintenance.condition': 4, 'eng.maintenance.pmreview': 4, 'eng.maintenance.tpm': 4, 'eng.maintenance.cilt': 4, 'eng.maintenance.amsteps': 4, 'eng.maintenance.pillars': 4, 'eng.maintenance.cmms': 4, 'eng.maintenance.planning': 4, 'eng.maintenance.stores': 4, 'eng.maintenance.shutdown': 4, 'eng.maintenance.metrics': 4, 'eng.maintenance.workmix': 4, 'eng.maintenance.kpiset': 4, 'eng.maintenance.cost': 4 } },
  { id: 'eng.drawings', subject: 'eng', track: 'basics', level: 2, title: { en: 'Drawings and control', nl: 'Tekeningen en regeling' }, blurb: { en: 'Read technical drawings, tolerances and GD&T, P&IDs and electrical schematics, and understand how control loops are built, tuned and kept healthy.', nl: 'Technische tekeningen, toleranties en GD&T, P&ID’s en elektrische schema’s lezen, en snappen hoe regelkringen worden opgebouwd, ingeregeld en gezond gehouden.' },
    topics: [
      { id: 'draw', title: { en: 'Reading a technical drawing', nl: 'Een technische tekening lezen' }, levels: ['eng.drawings.views', 'eng.drawings.assembly', 'eng.drawings.callouts', 'eng.drawings.change'] },
      { id: 'tol', title: { en: 'Tolerances and GD&T', nl: 'Toleranties en GD&T' }, levels: ['eng.drawings.dims', 'eng.drawings.gdt', 'eng.drawings.gdtsymbols', 'eng.drawings.gps'] },
      { id: 'schematics', title: { en: 'P&IDs, schematics and the control system', nl: 'P&ID’s, schema’s en het besturingssysteem' }, levels: ['eng.drawings.pid', 'eng.drawings.plc', 'eng.drawings.electrical', 'eng.drawings.sis'] },
      { id: 'control', title: { en: 'Control loops and PID', nl: 'Regelkringen en PID' }, levels: ['eng.drawings.loop', 'eng.drawings.pid_control', 'eng.drawings.tuning', 'eng.drawings.loopaudit'] },
    ],
    lessons: ['eng.drawings.views', 'eng.drawings.assembly', 'eng.drawings.callouts', 'eng.drawings.change', 'eng.drawings.dims', 'eng.drawings.gdt', 'eng.drawings.gdtsymbols', 'eng.drawings.gps', 'eng.drawings.pid', 'eng.drawings.plc', 'eng.drawings.electrical', 'eng.drawings.sis', 'eng.drawings.loop', 'eng.drawings.pid_control', 'eng.drawings.tuning', 'eng.drawings.loopaudit'],
    questions: { 'eng.drawings.views': 4, 'eng.drawings.assembly': 4, 'eng.drawings.callouts': 4, 'eng.drawings.change': 4, 'eng.drawings.dims': 4, 'eng.drawings.gdt': 4, 'eng.drawings.gdtsymbols': 4, 'eng.drawings.gps': 4, 'eng.drawings.pid': 4, 'eng.drawings.plc': 4, 'eng.drawings.electrical': 4, 'eng.drawings.sis': 4, 'eng.drawings.loop': 4, 'eng.drawings.pid_control': 4, 'eng.drawings.tuning': 4, 'eng.drawings.loopaudit': 4 } },
  { id: 'eng.safety', subject: 'eng', track: 'basics', level: 2, title: { en: 'Safety on the floor and in the substation', nl: 'Veilig werken op de vloer en in het station' }, blurb: { en: 'Risk and controls from the RI&E to barriers and change, lockout, NEN 3140 roles, permits and arc flash, machine safety and the 2027 Machinery Regulation, and a safety culture that learns.', nl: 'Risico’s en maatregelen van RI&E tot barrières en wijzigingen, vergrendelen, rollen volgens NEN 3140, werkvergunningen en vlambogen, machineveiligheid en de Machineverordening van 2027, en een veiligheidscultuur die leert.' },
    topics: [
      { id: 'risk', title: { en: 'Risk and controls', nl: 'Risico’s en maatregelen' }, levels: ['eng.safety.risk', 'eng.safety.lmra', 'eng.safety.bowtie', 'eng.safety.change'] },
      { id: 'energy', title: { en: 'Isolation, electrical work and permits', nl: 'Scheiden, elektrisch werk en vergunningen' }, levels: ['eng.safety.loto', 'eng.safety.nen3140', 'eng.safety.permit', 'eng.safety.arcflash'] },
      { id: 'machine', title: { en: 'Machine safety', nl: 'Machineveiligheid' }, levels: ['eng.safety.guarding', 'eng.safety.machinerisk', 'eng.safety.safetyfunction', 'eng.safety.modify'] },
      { id: 'culture', title: { en: 'Incidents and safety culture', nl: 'Incidenten en veiligheidscultuur' }, levels: ['eng.safety.incidents', 'eng.safety.investigate', 'eng.safety.indicators', 'eng.safety.culture'] },
    ],
    lessons: ['eng.safety.risk', 'eng.safety.lmra', 'eng.safety.bowtie', 'eng.safety.change', 'eng.safety.loto', 'eng.safety.nen3140', 'eng.safety.permit', 'eng.safety.arcflash', 'eng.safety.guarding', 'eng.safety.machinerisk', 'eng.safety.safetyfunction', 'eng.safety.modify', 'eng.safety.incidents', 'eng.safety.investigate', 'eng.safety.indicators', 'eng.safety.culture'],
    questions: { 'eng.safety.risk': 4, 'eng.safety.lmra': 4, 'eng.safety.bowtie': 4, 'eng.safety.change': 4, 'eng.safety.loto': 4, 'eng.safety.nen3140': 4, 'eng.safety.permit': 4, 'eng.safety.arcflash': 4, 'eng.safety.guarding': 4, 'eng.safety.machinerisk': 4, 'eng.safety.safetyfunction': 4, 'eng.safety.modify': 4, 'eng.safety.incidents': 4, 'eng.safety.investigate': 4, 'eng.safety.indicators': 4, 'eng.safety.culture': 4 } },
  { id: 'eng.fluids', subject: 'eng', track: 'basics', level: 2, title: { en: 'Pumps, flow and heat', nl: 'Pompen, stroming en warmte' }, blurb: { en: 'Pipe friction and valves, pump curves, speed control and cavitation, heat exchangers, steam and cooling water: the utilities behind every process plant, and where they waste energy.', nl: 'Leidingwrijving en kleppen, pompkarakteristieken, toerenregeling en cavitatie, warmtewisselaars, stoom en koelwater: de utilities achter elke procesfabriek, en waar ze energie verspillen.' },
    topics: [
      { id: 'pipes', title: { en: 'Flow and pressure in pipes', nl: 'Stroming en druk in leidingen' }, levels: ['eng.fluids.flow', 'eng.fluids.friction', 'eng.fluids.valves', 'eng.fluids.sizing'] },
      { id: 'pumps', title: { en: 'Pumps', nl: 'Pompen' }, levels: ['eng.fluids.pumps', 'eng.fluids.speed', 'eng.fluids.cavitation', 'eng.fluids.pumpsystem'] },
      { id: 'heat', title: { en: 'Heat transfer and heat exchangers', nl: 'Warmteoverdracht en warmtewisselaars' }, levels: ['eng.fluids.transfer', 'eng.fluids.heat', 'eng.fluids.lmtd', 'eng.fluids.recovery'] },
      { id: 'utilities', title: { en: 'Steam and utilities', nl: 'Stoom en utilities' }, levels: ['eng.fluids.steam', 'eng.fluids.cooling', 'eng.fluids.steamloss', 'eng.fluids.audit'] },
    ],
    lessons: ['eng.fluids.flow', 'eng.fluids.friction', 'eng.fluids.valves', 'eng.fluids.sizing', 'eng.fluids.pumps', 'eng.fluids.speed', 'eng.fluids.cavitation', 'eng.fluids.pumpsystem', 'eng.fluids.transfer', 'eng.fluids.heat', 'eng.fluids.lmtd', 'eng.fluids.recovery', 'eng.fluids.steam', 'eng.fluids.cooling', 'eng.fluids.steamloss', 'eng.fluids.audit'],
    questions: { 'eng.fluids.flow': 6, 'eng.fluids.friction': 6, 'eng.fluids.valves': 6, 'eng.fluids.sizing': 6, 'eng.fluids.pumps': 6, 'eng.fluids.speed': 6, 'eng.fluids.cavitation': 6, 'eng.fluids.pumpsystem': 6, 'eng.fluids.transfer': 6, 'eng.fluids.heat': 6, 'eng.fluids.lmtd': 6, 'eng.fluids.recovery': 6, 'eng.fluids.steam': 6, 'eng.fluids.cooling': 6, 'eng.fluids.steamloss': 6, 'eng.fluids.audit': 6 },
    parts: { 'eng.fluids.flow': ['head', 'drop', 'speed', 'laminar', 'fittings'], 'eng.fluids.friction': ['equation', 'factor', 'rough', 'minor', 'measure'], 'eng.fluids.valves': ['kv', 'authority', 'survey', 'hammer', 'choice'], 'eng.fluids.sizing': ['fifth', 'economic', 'power', 'thick', 'retrofit'], 'eng.fluids.pumps': ['centrifugal', 'displacement', 'curves', 'bep', 'throttle'], 'eng.fluids.speed': ['laws', 'throttle', 'static', 'extras', 'profile'], 'eng.fluids.cavitation': ['boiling', 'bubbles', 'npsh', 'fixes', 'margin'], 'eng.fluids.pumpsystem': ['efficiency', 'specific', 'options', 'parallel', 'measure'], 'eng.fluids.transfer': ['modes', 'conduct', 'films', 'bare', 'insulate'], 'eng.fluids.heat': ['types', 'duty', 'flow', 'approach', 'clean'], 'eng.fluids.lmtd': ['lmtd', 'uvalues', 'fouling', 'rating', 'traps'], 'eng.fluids.recovery': ['regen', 'cost', 'cleaning', 'sources', 'loops'], 'eng.fluids.steam': ['latent', 'trap', 'fail', 'flash', 'numbers'], 'eng.fluids.cooling': ['ways', 'evaporation', 'blowdown', 'chiller', 'waste'], 'eng.fluids.steamloss': ['price', 'boilerhouse', 'distribution', 'return', 'balance'], 'eng.fluids.audit': ['weekend', 'baseline', 'priority', 'law', 'stick'] } },
  { id: 'eng.power', subject: 'eng', track: 'basics', level: 2, title: { en: 'Motors, drives and fluid power', nl: 'Motoren, aandrijvingen en perslucht' }, blurb: { en: 'kW and kWh, power factor and energy baselines, induction motors and their protection, starters, VFDs and harmonics, compressed air and hydraulics.', nl: 'kW en kWh, arbeidsfactor en energiebaselines, asynchrone motoren en hun beveiliging, aanloop, frequentieregelaars en harmonischen, perslucht en hydrauliek.' },
    topics: [
      { id: 'electric', title: { en: 'Electricity and energy in the plant', nl: 'Elektriciteit en energie in de fabriek' }, levels: ['eng.power.basics', 'eng.power.energy', 'eng.power.reactive', 'eng.power.baseline'] },
      { id: 'motors', title: { en: 'Electric motors', nl: 'Elektromotoren' }, levels: ['eng.power.motors', 'eng.power.sizing', 'eng.power.protect', 'eng.power.motorpolicy'] },
      { id: 'drives', title: { en: 'Starting and drives', nl: 'Aanlopen en aandrijvingen' }, levels: ['eng.power.drives', 'eng.power.vfd', 'eng.power.harmonics', 'eng.power.drivesystem'] },
      { id: 'fluid', title: { en: 'Compressed air and hydraulics', nl: 'Perslucht en hydrauliek' }, levels: ['eng.power.air', 'eng.power.hydraulics', 'eng.power.airsystem', 'eng.power.fluidsafety'] },
    ],
    lessons: ['eng.power.basics', 'eng.power.energy', 'eng.power.reactive', 'eng.power.baseline', 'eng.power.motors', 'eng.power.sizing', 'eng.power.protect', 'eng.power.motorpolicy', 'eng.power.drives', 'eng.power.vfd', 'eng.power.harmonics', 'eng.power.drivesystem', 'eng.power.air', 'eng.power.hydraulics', 'eng.power.airsystem', 'eng.power.fluidsafety'],
    questions: { 'eng.power.basics': 5, 'eng.power.energy': 5, 'eng.power.reactive': 5, 'eng.power.baseline': 5, 'eng.power.motors': 5, 'eng.power.sizing': 5, 'eng.power.protect': 5, 'eng.power.motorpolicy': 5, 'eng.power.drives': 5, 'eng.power.vfd': 5, 'eng.power.harmonics': 5, 'eng.power.drivesystem': 5, 'eng.power.air': 7, 'eng.power.hydraulics': 6, 'eng.power.airsystem': 6, 'eng.power.fluidsafety': 6 },
    parts: { 'eng.power.basics': ['kwh', 'chain', 'phases', 'factor', 'plate'], 'eng.power.energy': ['profile', 'peak', 'congestion', 'intensity', 'order'], 'eng.power.reactive': ['triangle', 'causes', 'code', 'bank', 'detune'], 'eng.power.baseline': ['iso', 'model', 'baseline', 'mv', 'traps'], 'eng.power.motors': ['field', 'slip', 'torque', 'ie', 'wear'], 'eng.power.sizing': ['load', 'oversize', 'ie', 'payback', 'system'], 'eng.power.protect': ['failures', 'relay', 'unbalance', 'megger', 'starts'], 'eng.power.motorpolicy': ['lcc', 'inventory', 'policy', 'rewind', 'standard'], 'eng.power.drives': ['dol', 'soft', 'vfd', 'side', 'servo'], 'eng.power.vfd': ['loadtype', 'affinity', 'throttle', 'constant', 'mistakes'], 'eng.power.harmonics': ['source', 'effects', 'ieee', 'cable', 'measure'], 'eng.power.drivesystem': ['standard', 'sizing', 'regen', 'sto', 'emc'], 'eng.power.air': ['cost', 'leaks', 'pressure', 'quality', 'misuse'], 'eng.power.hydraulics': ['force', 'pump', 'accumulator', 'dirt', 'heat'], 'eng.power.airsystem': ['specific', 'unloaded', 'receiver', 'quality', 'heat'], 'eng.power.fluidsafety': ['rules', 'stored', 'dump', 'whip', 'choice'] } },
  { id: 'eng.improve', subject: 'eng', track: 'basics', level: 3, title: { en: 'Engineering problem solving', nl: 'Technisch probleemoplossen' }, blurb: { en: 'How plants find root causes and improve: 5 whys and Ishikawa, going to see, data and experiments, PDCA and the A3, 8D, kaizen and value stream mapping.', nl: 'Hoe fabrieken grondoorzaken vinden en verbeteren: 5 keer waarom en Ishikawa, gaan kijken, data en experimenten, PDCA en de A3, 8D, kaizen en waardestroomanalyse.' },
    topics: [
      { id: 'cause', title: { en: 'Finding the root cause', nl: 'De grondoorzaak vinden' }, levels: ['eng.improve.whys', 'eng.improve.fishbone', 'eng.improve.isisnot', 'eng.improve.verify'] },
      { id: 'facts', title: { en: 'Facts, data and experiments', nl: 'Feiten, data en experimenten' }, levels: ['eng.improve.gemba', 'eng.improve.breakdown', 'eng.improve.data', 'eng.improve.doe'] },
      { id: 'a3', title: { en: 'PDCA and the A3', nl: 'PDCA en de A3' }, levels: ['eng.improve.pdca', 'eng.improve.a3', 'eng.improve.8d', 'eng.improve.a3review'] },
      { id: 'kaizen', title: { en: 'Kaizen and the value stream', nl: 'Kaizen en de waardestroom' }, levels: ['eng.improve.kaizen', 'eng.improve.vsm', 'eng.improve.facilitate', 'eng.improve.system'] },
    ],
    lessons: ['eng.improve.whys', 'eng.improve.fishbone', 'eng.improve.isisnot', 'eng.improve.verify', 'eng.improve.gemba', 'eng.improve.breakdown', 'eng.improve.data', 'eng.improve.doe', 'eng.improve.pdca', 'eng.improve.a3', 'eng.improve.8d', 'eng.improve.a3review', 'eng.improve.kaizen', 'eng.improve.vsm', 'eng.improve.facilitate', 'eng.improve.system'],
    questions: { 'eng.improve.whys': 4, 'eng.improve.fishbone': 4, 'eng.improve.isisnot': 4, 'eng.improve.verify': 4, 'eng.improve.gemba': 4, 'eng.improve.breakdown': 4, 'eng.improve.data': 4, 'eng.improve.doe': 4, 'eng.improve.pdca': 4, 'eng.improve.a3': 4, 'eng.improve.8d': 4, 'eng.improve.a3review': 4, 'eng.improve.kaizen': 4, 'eng.improve.vsm': 4, 'eng.improve.facilitate': 4, 'eng.improve.system': 4 } },
  { id: 'eng.spc', subject: 'eng', track: 'basics', level: 3, title: { en: 'Measurement and SPC in depth', nl: 'Meten en SPC verdiept' }, blurb: { en: 'Beyond the basics: measurement systems and uncertainty, control charts from XmR to CUSUM, capability you can trust, and SPC that works on the floor.', nl: 'Voorbij de basis: meetsystemen en meetonzekerheid, regelkaarten van XmR tot CUSUM, geschiktheid waarop je kunt bouwen, en SPC die op de werkvloer werkt.' },
    topics: [
      { id: 'msa', title: { en: 'Measurement systems', nl: 'Meetsystemen' }, levels: ['eng.spc.measerror', 'eng.spc.msa', 'eng.spc.attribute', 'eng.spc.uncertainty'] },
      { id: 'charts', title: { en: 'Control charts', nl: 'Regelkaarten' }, levels: ['eng.spc.limits', 'eng.spc.charts', 'eng.spc.smallshift', 'eng.spc.shortrun'] },
      { id: 'capability', title: { en: 'Capability', nl: 'Procesgeschiktheid' }, levels: ['eng.spc.capread', 'eng.spc.ppk', 'eng.spc.nonnormal', 'eng.spc.capspec'] },
      { id: 'practice', title: { en: 'SPC on the shop floor', nl: 'SPC op de werkvloer' }, levels: ['eng.spc.floor', 'eng.spc.tampering', 'eng.spc.patterns', 'eng.spc.programme'] },
    ],
    lessons: ['eng.spc.measerror', 'eng.spc.msa', 'eng.spc.attribute', 'eng.spc.uncertainty', 'eng.spc.limits', 'eng.spc.charts', 'eng.spc.smallshift', 'eng.spc.shortrun', 'eng.spc.capread', 'eng.spc.ppk', 'eng.spc.nonnormal', 'eng.spc.capspec', 'eng.spc.floor', 'eng.spc.tampering', 'eng.spc.patterns', 'eng.spc.programme'],
    questions: { 'eng.spc.measerror': 4, 'eng.spc.msa': 4, 'eng.spc.attribute': 4, 'eng.spc.uncertainty': 4, 'eng.spc.limits': 4, 'eng.spc.charts': 4, 'eng.spc.smallshift': 4, 'eng.spc.shortrun': 4, 'eng.spc.capread': 4, 'eng.spc.ppk': 4, 'eng.spc.nonnormal': 4, 'eng.spc.capspec': 4, 'eng.spc.floor': 4, 'eng.spc.tampering': 4, 'eng.spc.patterns': 4, 'eng.spc.programme': 4 } },
  { id: 'eng.reliability', subject: 'eng', track: 'basics', level: 4, title: { en: 'Reliability and asset strategy', nl: 'Betrouwbaarheid en assetstrategie' }, blurb: { en: 'Expert level: how parts fail and Weibull, FMECA and criticality, RCM and ISO 55001, MTBF and availability, spare parts and life-cycle cost.', nl: 'Expertniveau: hoe onderdelen falen en Weibull, FMECA en kritikaliteit, RCM en ISO 55001, MTBF en beschikbaarheid, reservedelen en levensduurkosten.' },
    topics: [
      { id: 'failure', title: { en: 'Failure and its patterns', nl: 'Falen en faalpatronen' }, levels: ['eng.reliability.mechanisms', 'eng.reliability.weibull', 'eng.reliability.rca', 'eng.reliability.lifedata'] },
      { id: 'risk', title: { en: 'FMEA and criticality', nl: 'FMEA en kritikaliteit' }, levels: ['eng.reliability.criticality', 'eng.reliability.fmeca', 'eng.reliability.redundancy', 'eng.reliability.riskbased'] },
      { id: 'strategy', title: { en: 'RCM and asset strategy', nl: 'RCM en assetstrategie' }, levels: ['eng.reliability.functions', 'eng.reliability.rcm', 'eng.reliability.program', 'eng.reliability.assetmgmt'] },
      { id: 'decide', title: { en: 'Reliability data and decisions', nl: 'Betrouwbaarheidsdata en besluiten' }, levels: ['eng.reliability.mtbf', 'eng.reliability.availability', 'eng.reliability.spares', 'eng.reliability.lcc'] },
    ],
    lessons: ['eng.reliability.mechanisms', 'eng.reliability.weibull', 'eng.reliability.rca', 'eng.reliability.lifedata', 'eng.reliability.criticality', 'eng.reliability.fmeca', 'eng.reliability.redundancy', 'eng.reliability.riskbased', 'eng.reliability.functions', 'eng.reliability.rcm', 'eng.reliability.program', 'eng.reliability.assetmgmt', 'eng.reliability.mtbf', 'eng.reliability.availability', 'eng.reliability.spares', 'eng.reliability.lcc'],
    questions: { 'eng.reliability.mechanisms': 4, 'eng.reliability.weibull': 4, 'eng.reliability.rca': 4, 'eng.reliability.lifedata': 4, 'eng.reliability.criticality': 4, 'eng.reliability.fmeca': 4, 'eng.reliability.redundancy': 4, 'eng.reliability.riskbased': 4, 'eng.reliability.functions': 4, 'eng.reliability.rcm': 5, 'eng.reliability.program': 4, 'eng.reliability.assetmgmt': 4, 'eng.reliability.mtbf': 4, 'eng.reliability.availability': 4, 'eng.reliability.spares': 4, 'eng.reliability.lcc': 4 } },
  { id: 'eng.machining', subject: 'eng', track: 'discrete', level: 1, intro: 'eng.machining.intro', title: { en: 'Machining', nl: 'Verspanen' }, blurb: { en: 'Turning, milling, drilling and CNC: how metal parts are cut and what makes them slow or scrap.', nl: 'Draaien, frezen, boren en CNC: hoe metalen onderdelen worden gemaakt en wat ze traag of afkeur maakt.' },
    topics: [
      { id: 'turning', title: { en: 'Turning', nl: 'Draaien' }, levels: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.turnfinish', 'eng.machining.turncell'] },
      { id: 'milling', title: { en: 'Milling', nl: 'Frezen' }, levels: ['eng.machining.mill', 'eng.machining.millfeeds', 'eng.machining.millstrategy', 'eng.machining.fiveaxis'] },
      { id: 'drilling', title: { en: 'Drilling', nl: 'Boren' }, levels: ['eng.machining.drill', 'eng.machining.holes', 'eng.machining.deephole', 'eng.machining.holequality'] },
      { id: 'cnc', title: { en: 'CNC programming', nl: 'CNC-programma' }, levels: ['eng.machining.cnc', 'eng.machining.gcode', 'eng.machining.offsets', 'eng.machining.cam'] },
      { id: 'tooling', title: { en: 'Tooling', nl: 'Gereedschap' }, levels: ['eng.machining.toolbasics', 'eng.machining.tools', 'eng.machining.toollife', 'eng.machining.toolcost'] },
      { id: 'workholding', title: { en: 'Workholding and measuring', nl: 'Opspanning en meten' }, levels: ['eng.machining.fixtures', 'eng.machining.quality', 'eng.machining.metrology', 'eng.machining.capable'] },
    ],
    lessons: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.turnfinish', 'eng.machining.turncell', 'eng.machining.mill', 'eng.machining.millfeeds', 'eng.machining.millstrategy', 'eng.machining.fiveaxis', 'eng.machining.drill', 'eng.machining.holes', 'eng.machining.deephole', 'eng.machining.holequality', 'eng.machining.cnc', 'eng.machining.gcode', 'eng.machining.offsets', 'eng.machining.cam', 'eng.machining.toolbasics', 'eng.machining.tools', 'eng.machining.toollife', 'eng.machining.toolcost', 'eng.machining.fixtures', 'eng.machining.quality', 'eng.machining.metrology', 'eng.machining.capable'],
    questions: { 'eng.machining.processes': 4, 'eng.machining.cutting': 4, 'eng.machining.turnfinish': 4, 'eng.machining.turncell': 4, 'eng.machining.mill': 4, 'eng.machining.millfeeds': 4, 'eng.machining.millstrategy': 4, 'eng.machining.fiveaxis': 4, 'eng.machining.drill': 4, 'eng.machining.holes': 4, 'eng.machining.deephole': 4, 'eng.machining.holequality': 4, 'eng.machining.cnc': 4, 'eng.machining.gcode': 4, 'eng.machining.offsets': 4, 'eng.machining.cam': 4, 'eng.machining.toolbasics': 4, 'eng.machining.tools': 4, 'eng.machining.toollife': 4, 'eng.machining.toolcost': 4, 'eng.machining.fixtures': 4, 'eng.machining.quality': 4, 'eng.machining.metrology': 4, 'eng.machining.capable': 4 } },
  { id: 'eng.joining', subject: 'eng', track: 'discrete', level: 2, title: { en: 'Welding and joining', nl: 'Lassen en verbinden' }, blurb: { en: 'MIG, TIG, spot welding, bolting and bonding: how parts are joined and how joints fail.', nl: 'MIG, TIG, puntlassen, bouten en lijmen: hoe onderdelen worden verbonden en hoe verbindingen falen.' },
    topics: [
      { id: 'arc', title: { en: 'Arc welding', nl: 'Booglassen' }, levels: ['eng.joining.arc', 'eng.joining.weldparams', 'eng.joining.wps', 'eng.joining.metallurgy'] },
      { id: 'spot', title: { en: 'Spot welding', nl: 'Puntlassen' }, levels: ['eng.joining.spot', 'eng.joining.spotwear', 'eng.joining.spotquality', 'eng.joining.spotlobe'] },
      { id: 'defects', title: { en: 'Weld defects and inspection', nl: 'Lasfouten en inspectie' }, levels: ['eng.joining.defects', 'eng.joining.inspection', 'eng.joining.ndt', 'eng.joining.weldrca'] },
      { id: 'bolting', title: { en: 'Bolted joints', nl: 'Boutverbindingen' }, levels: ['eng.joining.bolts', 'eng.joining.bolting', 'eng.joining.tightening', 'eng.joining.jointdesign'] },
      { id: 'bonding', title: { en: 'Bonding and mechanical joining', nl: 'Lijmen en mechanisch verbinden' }, levels: ['eng.joining.bonding', 'eng.joining.adhesives', 'eng.joining.rivets', 'eng.joining.choosejoint'] },
      { id: 'production', title: { en: 'Welding in production', nl: 'Lassen in productie' }, levels: ['eng.joining.weldcell', 'eng.joining.fixturing', 'eng.joining.arcon', 'eng.joining.weldsystem'] },
    ],
    lessons: ['eng.joining.arc', 'eng.joining.weldparams', 'eng.joining.wps', 'eng.joining.metallurgy', 'eng.joining.spot', 'eng.joining.spotwear', 'eng.joining.spotquality', 'eng.joining.spotlobe', 'eng.joining.defects', 'eng.joining.inspection', 'eng.joining.ndt', 'eng.joining.weldrca', 'eng.joining.bolts', 'eng.joining.bolting', 'eng.joining.tightening', 'eng.joining.jointdesign', 'eng.joining.bonding', 'eng.joining.adhesives', 'eng.joining.rivets', 'eng.joining.choosejoint', 'eng.joining.weldcell', 'eng.joining.fixturing', 'eng.joining.arcon', 'eng.joining.weldsystem'],
    questions: { 'eng.joining.arc': 4, 'eng.joining.weldparams': 4, 'eng.joining.wps': 4, 'eng.joining.metallurgy': 4, 'eng.joining.spot': 4, 'eng.joining.spotwear': 4, 'eng.joining.spotquality': 4, 'eng.joining.spotlobe': 4, 'eng.joining.defects': 4, 'eng.joining.inspection': 4, 'eng.joining.ndt': 4, 'eng.joining.weldrca': 4, 'eng.joining.bolts': 4, 'eng.joining.bolting': 4, 'eng.joining.tightening': 4, 'eng.joining.jointdesign': 4, 'eng.joining.bonding': 4, 'eng.joining.adhesives': 4, 'eng.joining.rivets': 4, 'eng.joining.choosejoint': 4, 'eng.joining.weldcell': 4, 'eng.joining.fixturing': 4, 'eng.joining.arcon': 4, 'eng.joining.weldsystem': 4 } },
  { id: 'eng.moulding', subject: 'eng', track: 'discrete', level: 2, intro: 'eng.moulding.intro', title: { en: 'Injection moulding', nl: 'Spuitgieten' }, blurb: { en: 'How plastic parts are made, what drives cycle time and why parts warp, sink or flash.', nl: 'Hoe kunststof onderdelen worden gemaakt, wat de cyclustijd bepaalt en waarom delen kromtrekken, inzakken of braam hebben.' },
    topics: [
      { id: 'machine', title: { en: 'The machine', nl: 'De machine' }, levels: ['eng.moulding.machine', 'eng.moulding.screw', 'eng.moulding.clamp', 'eng.moulding.electric'] },
      { id: 'cycle', title: { en: 'Cycle and output', nl: 'Cyclus en output' }, levels: ['eng.moulding.cycle', 'eng.moulding.cooling', 'eng.moulding.cavities', 'eng.moulding.partcost'] },
      { id: 'materials', title: { en: 'Plastics', nl: 'Kunststoffen' }, levels: ['eng.moulding.materials', 'eng.moulding.polymers', 'eng.moulding.drying', 'eng.moulding.fillers'] },
      { id: 'defects', title: { en: 'Defects', nl: 'Fouten' }, levels: ['eng.moulding.defects', 'eng.moulding.diagnose', 'eng.moulding.warpage', 'eng.moulding.defectdata'] },
      { id: 'setting', title: { en: 'Process setting', nl: 'Procesinstelling' }, levels: ['eng.moulding.setup', 'eng.moulding.process', 'eng.moulding.scientific', 'eng.moulding.validation'] },
      { id: 'moulds', title: { en: 'Moulds', nl: 'Matrijzen' }, levels: ['eng.moulding.tooling', 'eng.moulding.mouldparts', 'eng.moulding.mouldcare', 'eng.moulding.newmould'] },
    ],
    lessons: ['eng.moulding.machine', 'eng.moulding.screw', 'eng.moulding.clamp', 'eng.moulding.electric', 'eng.moulding.cycle', 'eng.moulding.cooling', 'eng.moulding.cavities', 'eng.moulding.partcost', 'eng.moulding.materials', 'eng.moulding.polymers', 'eng.moulding.drying', 'eng.moulding.fillers', 'eng.moulding.defects', 'eng.moulding.diagnose', 'eng.moulding.warpage', 'eng.moulding.defectdata', 'eng.moulding.setup', 'eng.moulding.process', 'eng.moulding.scientific', 'eng.moulding.validation', 'eng.moulding.tooling', 'eng.moulding.mouldparts', 'eng.moulding.mouldcare', 'eng.moulding.newmould'],
    questions: { 'eng.moulding.machine': 4, 'eng.moulding.screw': 4, 'eng.moulding.clamp': 4, 'eng.moulding.electric': 4, 'eng.moulding.cycle': 4, 'eng.moulding.cooling': 4, 'eng.moulding.cavities': 4, 'eng.moulding.partcost': 4, 'eng.moulding.materials': 4, 'eng.moulding.polymers': 4, 'eng.moulding.drying': 4, 'eng.moulding.fillers': 4, 'eng.moulding.defects': 4, 'eng.moulding.diagnose': 4, 'eng.moulding.warpage': 4, 'eng.moulding.defectdata': 4, 'eng.moulding.setup': 4, 'eng.moulding.process': 4, 'eng.moulding.scientific': 4, 'eng.moulding.validation': 4, 'eng.moulding.tooling': 4, 'eng.moulding.mouldparts': 4, 'eng.moulding.mouldcare': 4, 'eng.moulding.newmould': 4 } },
  { id: 'eng.lines', subject: 'eng', track: 'discrete', level: 3, title: { en: 'Lines and automation', nl: 'Lijnen en automatisering' }, blurb: { en: 'Designing and improving assembly lines with automation: robots, poka-yoke, changeover and the business case.', nl: 'Assemblagelijnen ontwerpen en verbeteren met automatisering: robots, poka-yoke, omstellen en de businesscase.' },
    topics: [
      { id: 'design', title: { en: 'Line design', nl: 'Lijnontwerp' }, levels: ['eng.lines.linebasics', 'eng.lines.layout', 'eng.lines.buffers', 'eng.lines.simulation'] },
      { id: 'robots', title: { en: 'Robots', nl: 'Robots' }, levels: ['eng.lines.robotbasics', 'eng.lines.robots', 'eng.lines.robotcell', 'eng.lines.vision'] },
      { id: 'errorproof', title: { en: 'Error-proofing', nl: 'Foutvrij maken' }, levels: ['eng.lines.errors', 'eng.lines.pokayoke', 'eng.lines.sensors', 'eng.lines.detection'] },
      { id: 'variants', title: { en: 'Variants and changeover', nl: 'Varianten en omstellen' }, levels: ['eng.lines.variants', 'eng.lines.linechange', 'eng.lines.mixed', 'eng.lines.sequencing'] },
      { id: 'control', title: { en: 'Control and data', nl: 'Besturing en data' }, levels: ['eng.lines.plc', 'eng.lines.safety', 'eng.lines.oee_auto', 'eng.lines.stoppages'] },
      { id: 'business', title: { en: 'Business case', nl: 'Businesscase' }, levels: ['eng.lines.autobasics', 'eng.lines.payback', 'eng.lines.business', 'eng.lines.risk'] },
    ],
    lessons: ['eng.lines.linebasics', 'eng.lines.layout', 'eng.lines.buffers', 'eng.lines.simulation', 'eng.lines.robotbasics', 'eng.lines.robots', 'eng.lines.robotcell', 'eng.lines.vision', 'eng.lines.errors', 'eng.lines.pokayoke', 'eng.lines.sensors', 'eng.lines.detection', 'eng.lines.variants', 'eng.lines.linechange', 'eng.lines.mixed', 'eng.lines.sequencing', 'eng.lines.plc', 'eng.lines.safety', 'eng.lines.oee_auto', 'eng.lines.stoppages', 'eng.lines.autobasics', 'eng.lines.payback', 'eng.lines.business', 'eng.lines.risk'],
    questions: { 'eng.lines.linebasics': 4, 'eng.lines.layout': 4, 'eng.lines.buffers': 4, 'eng.lines.simulation': 4, 'eng.lines.robotbasics': 4, 'eng.lines.robots': 4, 'eng.lines.robotcell': 4, 'eng.lines.vision': 4, 'eng.lines.errors': 4, 'eng.lines.pokayoke': 4, 'eng.lines.sensors': 4, 'eng.lines.detection': 4, 'eng.lines.variants': 4, 'eng.lines.linechange': 4, 'eng.lines.mixed': 4, 'eng.lines.sequencing': 4, 'eng.lines.plc': 4, 'eng.lines.safety': 4, 'eng.lines.oee_auto': 4, 'eng.lines.stoppages': 4, 'eng.lines.autobasics': 4, 'eng.lines.payback': 4, 'eng.lines.business': 4, 'eng.lines.risk': 4 } },
  { id: 'eng.cost', subject: 'eng', track: 'discrete', level: 3, title: { en: 'Cost engineering', nl: 'Kostprijs en investeringen' }, blurb: { en: 'What a part really costs, which decisions and prices follow, how to judge an investment, and how to make Lean savings credible to a controller.', nl: 'Wat een onderdeel echt kost, welke beslissingen en prijzen daaruit volgen, hoe je een investering beoordeelt, en hoe je Lean-besparingen geloofwaardig maakt voor de controller.' },
    topics: [
      { id: 'costprice', title: { en: 'Cost price and hour rates', nl: 'Kostprijs en uurtarieven' }, levels: ['eng.cost.costprice', 'eng.cost.hourrate', 'eng.cost.abc', 'eng.cost.shouldcost'] },
      { id: 'decisions', title: { en: 'Relevant costs and pricing', nl: 'Relevante kosten en prijzen' }, levels: ['eng.cost.contribution', 'eng.cost.makebuy', 'eng.cost.pricing', 'eng.cost.profitability'] },
      { id: 'invest', title: { en: 'Investment appraisal', nl: 'Investeringen beoordelen' }, levels: ['eng.cost.cashflow', 'eng.cost.capex', 'eng.cost.appraisal', 'eng.cost.capexboard'] },
      { id: 'lean', title: { en: 'Lean accounting and savings', nl: 'Lean accounting en besparingen' }, levels: ['eng.cost.inventory', 'eng.cost.waste', 'eng.cost.vsc', 'eng.cost.savings'] },
    ],
    lessons: ['eng.cost.costprice', 'eng.cost.hourrate', 'eng.cost.abc', 'eng.cost.shouldcost', 'eng.cost.contribution', 'eng.cost.makebuy', 'eng.cost.pricing', 'eng.cost.profitability', 'eng.cost.cashflow', 'eng.cost.capex', 'eng.cost.appraisal', 'eng.cost.capexboard', 'eng.cost.inventory', 'eng.cost.waste', 'eng.cost.vsc', 'eng.cost.savings'],
    questions: { 'eng.cost.costprice': 4, 'eng.cost.hourrate': 4, 'eng.cost.abc': 4, 'eng.cost.shouldcost': 4, 'eng.cost.contribution': 4, 'eng.cost.makebuy': 4, 'eng.cost.pricing': 4, 'eng.cost.profitability': 4, 'eng.cost.cashflow': 4, 'eng.cost.capex': 4, 'eng.cost.appraisal': 4, 'eng.cost.capexboard': 4, 'eng.cost.inventory': 4, 'eng.cost.waste': 4, 'eng.cost.vsc': 4, 'eng.cost.savings': 4 } },
  { id: 'eng.itbasics', subject: 'eng', track: 'it', level: 1, title: { en: 'IT fundamentals', nl: 'IT-fundamenten' }, blurb: { en: 'Networks, servers and cloud, databases and SQL, software and APIs: enough to talk with IT about MES, ERP and the plant network.', nl: 'Netwerken, servers en cloud, databases en SQL, software en API’s: genoeg om met IT te praten over MES, ERP en het fabrieksnetwerk.' },
    topics: [
      { id: 'network', title: { en: 'Networks', nl: 'Netwerken' }, levels: ['eng.itbasics.ipaddress', 'eng.itbasics.vlan', 'eng.itbasics.segment', 'eng.itbasics.netdesign'] },
      { id: 'cloud', title: { en: 'Servers and cloud', nl: 'Servers en cloud' }, levels: ['eng.itbasics.server', 'eng.itbasics.saas', 'eng.itbasics.backup', 'eng.itbasics.availability'] },
      { id: 'data', title: { en: 'Databases and SQL', nl: 'Databases en SQL' }, levels: ['eng.itbasics.tables', 'eng.itbasics.sql', 'eng.itbasics.reports', 'eng.itbasics.datamodel'] },
      { id: 'software', title: { en: 'Software and APIs', nl: 'Software en API’s' }, levels: ['eng.itbasics.clientserver', 'eng.itbasics.api', 'eng.itbasics.integration', 'eng.itbasics.releases'] },
    ],
    lessons: ['eng.itbasics.ipaddress', 'eng.itbasics.vlan', 'eng.itbasics.segment', 'eng.itbasics.netdesign', 'eng.itbasics.server', 'eng.itbasics.saas', 'eng.itbasics.backup', 'eng.itbasics.availability', 'eng.itbasics.tables', 'eng.itbasics.sql', 'eng.itbasics.reports', 'eng.itbasics.datamodel', 'eng.itbasics.clientserver', 'eng.itbasics.api', 'eng.itbasics.integration', 'eng.itbasics.releases'],
    questions: { 'eng.itbasics.ipaddress': 4, 'eng.itbasics.vlan': 4, 'eng.itbasics.segment': 4, 'eng.itbasics.netdesign': 4, 'eng.itbasics.server': 4, 'eng.itbasics.saas': 4, 'eng.itbasics.backup': 4, 'eng.itbasics.availability': 4, 'eng.itbasics.tables': 4, 'eng.itbasics.sql': 4, 'eng.itbasics.reports': 4, 'eng.itbasics.datamodel': 4, 'eng.itbasics.clientserver': 4, 'eng.itbasics.api': 4, 'eng.itbasics.integration': 4, 'eng.itbasics.releases': 4 } },
  { id: 'eng.ot', subject: 'eng', track: 'it', level: 2, title: { en: 'IT/OT on the shop floor', nl: 'IT/OT op de fabrieksvloer' }, blurb: { en: 'ISA-95 and Purdue, how PLC, SCADA, MES and ERP exchange data, OPC UA, MQTT and the historian, and who owns, patches and changes what on the floor.', nl: 'ISA-95 en Purdue, hoe PLC, SCADA, MES en ERP data uitwisselen, OPC UA, MQTT en de historian, en wie op de vloer wat beheert, patcht en wijzigt.' },
    topics: [
      { id: 'levels', title: { en: 'ISA-95 and the Purdue model', nl: 'ISA-95 en het Purdue-model' }, levels: ['eng.ot.levels', 'eng.ot.purdue', 'eng.ot.hierarchy', 'eng.ot.beyond'] },
      { id: 'stack', title: { en: 'PLC, SCADA, MES and ERP', nl: 'PLC, SCADA, MES en ERP' }, levels: ['eng.ot.systems', 'eng.ot.orderflow', 'eng.ot.handshake', 'eng.ot.integration'] },
      { id: 'protocols', title: { en: 'OPC UA, MQTT and the historian', nl: 'OPC UA, MQTT en de historian' }, levels: ['eng.ot.historian', 'eng.ot.opcua', 'eng.ot.mqtt', 'eng.ot.uns'] },
      { id: 'convergence', title: { en: 'IT/OT convergence', nl: 'IT/OT-convergentie' }, levels: ['eng.ot.ownership', 'eng.ot.patching', 'eng.ot.change', 'eng.ot.governance'] },
    ],
    lessons: ['eng.ot.levels', 'eng.ot.purdue', 'eng.ot.hierarchy', 'eng.ot.beyond', 'eng.ot.systems', 'eng.ot.orderflow', 'eng.ot.handshake', 'eng.ot.integration', 'eng.ot.historian', 'eng.ot.opcua', 'eng.ot.mqtt', 'eng.ot.uns', 'eng.ot.ownership', 'eng.ot.patching', 'eng.ot.change', 'eng.ot.governance'],
    questions: { 'eng.ot.levels': 4, 'eng.ot.purdue': 4, 'eng.ot.hierarchy': 4, 'eng.ot.beyond': 4, 'eng.ot.systems': 4, 'eng.ot.orderflow': 4, 'eng.ot.handshake': 4, 'eng.ot.integration': 4, 'eng.ot.historian': 4, 'eng.ot.opcua': 4, 'eng.ot.mqtt': 4, 'eng.ot.uns': 4, 'eng.ot.ownership': 4, 'eng.ot.patching': 4, 'eng.ot.change': 4, 'eng.ot.governance': 4 } },
  { id: 'eng.cyber', subject: 'eng', track: 'it', level: 2, title: { en: 'Cybersecurity', nl: 'Cybersecurity' }, blurb: { en: 'Security basics, OT security with IEC 62443, NIS2 and the Dutch Cybersecurity Act, and incident response: what a plant must arrange and how to talk about it.', nl: 'De basis van beveiliging, OT-beveiliging met IEC 62443, NIS2 en de Cyberbeveiligingswet, en incidentrespons: wat een fabriek moet regelen en hoe je erover praat.' },
    topics: [
      { id: 'basics', title: { en: 'Basics', nl: 'De basis' }, levels: ['eng.cyber.cia', 'eng.cyber.phishing', 'eng.cyber.mfa', 'eng.cyber.leastpriv'] },
      { id: 'ot', title: { en: 'OT security with IEC 62443', nl: 'OT-beveiliging met IEC 62443' }, levels: ['eng.cyber.iec62443', 'eng.cyber.zones', 'eng.cyber.seclevels', 'eng.cyber.otpatch'] },
      { id: 'rules', title: { en: 'NIS2 and the law', nl: 'NIS2 en de wet' }, levels: ['eng.cyber.nis2', 'eng.cyber.scope', 'eng.cyber.dutyofcare', 'eng.cyber.reporting'] },
      { id: 'response', title: { en: 'Incident response', nl: 'Incidentrespons' }, levels: ['eng.cyber.ircycle', 'eng.cyber.prepare', 'eng.cyber.contain', 'eng.cyber.recover'] },
    ],
    lessons: ['eng.cyber.cia', 'eng.cyber.phishing', 'eng.cyber.mfa', 'eng.cyber.leastpriv', 'eng.cyber.iec62443', 'eng.cyber.zones', 'eng.cyber.seclevels', 'eng.cyber.otpatch', 'eng.cyber.nis2', 'eng.cyber.scope', 'eng.cyber.dutyofcare', 'eng.cyber.reporting', 'eng.cyber.ircycle', 'eng.cyber.prepare', 'eng.cyber.contain', 'eng.cyber.recover'],
    questions: { 'eng.cyber.cia': 4, 'eng.cyber.phishing': 4, 'eng.cyber.mfa': 4, 'eng.cyber.leastpriv': 4, 'eng.cyber.iec62443': 4, 'eng.cyber.zones': 4, 'eng.cyber.seclevels': 4, 'eng.cyber.otpatch': 4, 'eng.cyber.nis2': 4, 'eng.cyber.scope': 4, 'eng.cyber.dutyofcare': 4, 'eng.cyber.reporting': 4, 'eng.cyber.ircycle': 4, 'eng.cyber.prepare': 4, 'eng.cyber.contain': 4, 'eng.cyber.recover': 4 } },
  { id: 'eng.industry40', subject: 'eng', track: 'it', level: 4, title: { en: 'Data and digital manufacturing', nl: 'Data en digitale productie' }, blurb: { en: 'Data quality, KPI dashboards and Power BI, how plant data reach a data platform, and AI: machine learning, predictive maintenance, vision and digital twins.', nl: 'Datakwaliteit, KPI-dashboards en Power BI, hoe fabrieksdata in een dataplatform komen, en AI: machine learning, voorspellend onderhoud, vision en digital twins.' },
    topics: [
      { id: 'quality', title: { en: 'Data quality', nl: 'Datakwaliteit' }, levels: ['eng.industry40.dimensions', 'eng.industry40.machinedata', 'eng.industry40.mes', 'eng.industry40.dqrules'] },
      { id: 'dashboards', title: { en: 'Dashboards and visual management', nl: 'Dashboards en visueel sturen' }, levels: ['eng.industry40.kpi', 'eng.industry40.powerbi', 'eng.industry40.floor', 'eng.industry40.alerts'] },
      { id: 'integration', title: { en: 'Integration', nl: 'Integratie' }, levels: ['eng.industry40.stack', 'eng.industry40.pipeline', 'eng.industry40.ownership', 'eng.industry40.case'] },
      { id: 'ai', title: { en: 'AI and models', nl: 'AI en modellen' }, levels: ['eng.industry40.ml', 'eng.industry40.predictive', 'eng.industry40.vision', 'eng.industry40.twin'] },
    ],
    lessons: ['eng.industry40.dimensions', 'eng.industry40.machinedata', 'eng.industry40.mes', 'eng.industry40.dqrules', 'eng.industry40.kpi', 'eng.industry40.powerbi', 'eng.industry40.floor', 'eng.industry40.alerts', 'eng.industry40.stack', 'eng.industry40.pipeline', 'eng.industry40.ownership', 'eng.industry40.case', 'eng.industry40.ml', 'eng.industry40.predictive', 'eng.industry40.vision', 'eng.industry40.twin'],
    questions: { 'eng.industry40.dimensions': 4, 'eng.industry40.machinedata': 4, 'eng.industry40.mes': 4, 'eng.industry40.dqrules': 4, 'eng.industry40.kpi': 4, 'eng.industry40.powerbi': 4, 'eng.industry40.floor': 4, 'eng.industry40.alerts': 4, 'eng.industry40.stack': 4, 'eng.industry40.pipeline': 4, 'eng.industry40.ownership': 4, 'eng.industry40.case': 4, 'eng.industry40.ml': 4, 'eng.industry40.predictive': 4, 'eng.industry40.vision': 4, 'eng.industry40.twin': 4 } },
  { id: 'eng.gridbasics', subject: 'eng', track: 'grid', level: 1, title: { en: 'The electricity grid', nl: 'Het elektriciteitsnet' }, blurb: { en: 'Power, load and voltage from kWh to the voltage band, the grid from socket to 380 kV and the sea, who does what under the Energy Act and how operators earn their money, and why the grid is full and what customers can do.', nl: 'Vermogen, belasting en spanning van kWh tot spanningsband, het net van stopcontact tot 380 kV en de zee, wie wat doet onder de Energiewet en hoe netbeheerders hun geld verdienen, en waarom het net vol zit en wat klanten kunnen doen.' },
    topics: [
      { id: 'power', title: { en: 'Power, load and voltage', nl: 'Vermogen, belasting en spanning' }, levels: ['eng.gridbasics.basics', 'eng.gridbasics.load', 'eng.gridbasics.voltage', 'eng.gridbasics.profile'] },
      { id: 'grid', title: { en: 'The grid from high to low', nl: 'Het net van hoog naar laag' }, levels: ['eng.gridbasics.levels', 'eng.gridbasics.path', 'eng.gridbasics.balance', 'eng.gridbasics.backbone'] },
      { id: 'rules', title: { en: 'Roles, rules and money', nl: 'Rollen, regels en geld' }, levels: ['eng.gridbasics.roles', 'eng.gridbasics.law', 'eng.gridbasics.contract', 'eng.gridbasics.regulation'] },
      { id: 'congestion', title: { en: 'Congestion and the energy transition', nl: 'Netcongestie en de energietransitie' }, levels: ['eng.gridbasics.congestion', 'eng.gridbasics.scarcity', 'eng.gridbasics.options', 'eng.gridbasics.transition'] },
    ],
    lessons: ['eng.gridbasics.basics', 'eng.gridbasics.load', 'eng.gridbasics.voltage', 'eng.gridbasics.profile', 'eng.gridbasics.levels', 'eng.gridbasics.path', 'eng.gridbasics.balance', 'eng.gridbasics.backbone', 'eng.gridbasics.roles', 'eng.gridbasics.law', 'eng.gridbasics.contract', 'eng.gridbasics.regulation', 'eng.gridbasics.congestion', 'eng.gridbasics.scarcity', 'eng.gridbasics.options', 'eng.gridbasics.transition'],
    questions: { 'eng.gridbasics.basics': 6, 'eng.gridbasics.load': 7, 'eng.gridbasics.voltage': 6, 'eng.gridbasics.profile': 7, 'eng.gridbasics.levels': 7, 'eng.gridbasics.path': 6, 'eng.gridbasics.balance': 7, 'eng.gridbasics.backbone': 7, 'eng.gridbasics.roles': 6, 'eng.gridbasics.law': 5, 'eng.gridbasics.contract': 6, 'eng.gridbasics.regulation': 6, 'eng.gridbasics.congestion': 7, 'eng.gridbasics.scarcity': 7, 'eng.gridbasics.options': 5, 'eng.gridbasics.transition': 6 },
    parts: { 'eng.gridbasics.basics': ['push', 'kwh', 'ac', 'phases', 'connection', 'peak'], 'eng.gridbasics.load': ['kva', 'simul', 'heatpump', 'solar', 'argue', 'station'], 'eng.gridbasics.voltage': ['drop', 'band', 'rise', 'levers', 'field'], 'eng.gridbasics.profile': ['quarter', 'curve', 'numbers', 'traps', 'future'], 'eng.gridbasics.levels': ['why', 'levels', 'dso', 'border'], 'eng.gridbasics.path': ['substation', 'ring', 'street', 'connection', 'field'], 'eng.gridbasics.balance': ['frequency', 'reserves', 'brp', 'disturb', 'local'], 'eng.gridbasics.backbone': ['ring', 'offshore', 'dc', 'abroad', 'higher'], 'eng.gridbasics.roles': ['tasks', 'outage', 'monopoly', 'owners', 'work'], 'eng.gridbasics.law': ['act', 'codes', 'duties', 'unbundling', 'codechange'], 'eng.gridbasics.contract': ['link', 'tariff', 'waitlist', 'need', 'price'], 'eng.gridbasics.regulation': ['revenue', 'method', 'invest', 'efficiency', 'saving'], 'eng.gridbasics.congestion': ['what', 'waiting', 'slow', 'hours', 'flex', 'first'], 'eng.gridbasics.scarcity': ['future', 'map', 'study', 'queue', 'check'], 'eng.gridbasics.options': ['profile', 'battery', 'hub', 'pooling', 'together'], 'eng.gridbasics.transition': ['peak', 'solar', 'plan', 'dilemma', 'workload'] } },
  { id: 'eng.transformers', subject: 'eng', track: 'grid', level: 2, title: { en: 'Transformers and cables', nl: 'Transformatoren en kabels' }, blurb: { en: 'The transformer and its station, loading and condition, MV and LV cables, and connections and supply: how they work, age, fail and get bought and built.', nl: 'De transformator en zijn station, belasting en conditie, MS- en LS-kabels, en aansluitingen en levering: hoe ze werken, verouderen, falen en worden ingekocht en gebouwd.' },
    topics: [
      { id: 'transformer', title: { en: 'The transformer and its station', nl: 'De transformator en zijn station' }, levels: ['eng.transformers.principle', 'eng.transformers.station', 'eng.transformers.losses', 'eng.transformers.voltage'] },
      { id: 'condition', title: { en: 'Loading, ageing and condition', nl: 'Belasting, veroudering en conditie' }, levels: ['eng.transformers.ageing', 'eng.transformers.loading', 'eng.transformers.dga', 'eng.transformers.health'] },
      { id: 'cables', title: { en: 'Cables and cable faults', nl: 'Kabels en kabelstoringen' }, levels: ['eng.transformers.cables', 'eng.transformers.faults', 'eng.transformers.diagnostics', 'eng.transformers.rating'] },
      { id: 'supply', title: { en: 'Connections, standards and supply', nl: 'Aansluitingen, standaarden en levering' }, levels: ['eng.transformers.connections', 'eng.transformers.standard', 'eng.transformers.procurement', 'eng.transformers.wave'] },
    ],
    lessons: ['eng.transformers.principle', 'eng.transformers.station', 'eng.transformers.losses', 'eng.transformers.voltage', 'eng.transformers.ageing', 'eng.transformers.loading', 'eng.transformers.dga', 'eng.transformers.health', 'eng.transformers.cables', 'eng.transformers.faults', 'eng.transformers.diagnostics', 'eng.transformers.rating', 'eng.transformers.connections', 'eng.transformers.standard', 'eng.transformers.procurement', 'eng.transformers.wave'],
    questions: { 'eng.transformers.principle': 6, 'eng.transformers.station': 6, 'eng.transformers.losses': 6, 'eng.transformers.voltage': 7, 'eng.transformers.ageing': 6, 'eng.transformers.loading': 7, 'eng.transformers.dga': 6, 'eng.transformers.health': 7, 'eng.transformers.cables': 7, 'eng.transformers.faults': 7, 'eng.transformers.diagnostics': 7, 'eng.transformers.rating': 6, 'eng.transformers.connections': 6, 'eng.transformers.standard': 7, 'eng.transformers.procurement': 6, 'eng.transformers.wave': 6 },
    parts: { 'eng.transformers.principle': ['ratio', 'rating', 'losses', 'nameplate', 'taps'], 'eng.transformers.station': ['kiosk', 'sizing', 'impedance', 'vector', 'trouble'], 'eng.transformers.losses': ['balance', 'ecodesign', 'capital', 'amorphous', 'tenders'], 'eng.transformers.voltage': ['band', 'taps', 'inverters', 'remedies', 'field'], 'eng.transformers.ageing': ['paper', 'inertia', 'profile', 'oil', 'sealed'], 'eng.transformers.loading': ['rating', 'rate', 'limits', 'data', 'traps'], 'eng.transformers.dga': ['gases', 'duval', 'paper', 'practice', 'debate'], 'eng.transformers.health': ['index', 'score', 'methods', 'choices', 'data'], 'eng.transformers.cables': ['families', 'joints', 'weak', 'causes', 'debate'], 'eng.transformers.faults': ['rings', 'switch', 'locate', 'repair', 'digging'], 'eng.transformers.diagnostics': ['pd', 'tandelta', 'online', 'rates', 'traps'], 'eng.transformers.rating': ['rating', 'square', 'drying', 'dynamic', 'weak'], 'eng.transformers.connections': ['steps', 'size', 'wait', 'terms', 'improve'], 'eng.transformers.standard': ['catalogue', 'sizes', 'buying', 'cost', 'discipline'], 'eng.transformers.procurement': ['spec', 'criteria', 'fat', 'delivery', 'prices'], 'eng.transformers.wave': ['waves', 'bundling', 'capacity', 'materials', 'speed'] } },
  { id: 'eng.switchgear', subject: 'eng', track: 'grid', level: 2, title: { en: 'Switchgear and protection', nl: 'Schakelinstallaties en beveiliging' }, blurb: { en: 'Switching devices from breaker to nameplate and fault level, MV installations from ring main unit and automation to the substation and the SF6 phase-out, protection from relay and selectivity to short-circuit calculation and solar parks, and switching safely from the five rules to the customer’s own MV installation.', nl: 'Schakelapparaten van vermogensschakelaar tot typeplaat en kortsluitvermogen, MS-installaties van RMU en automatisering tot onderstation en het uitfaseren van SF6, beveiliging van relais en selectiviteit tot kortsluitberekening en zonneparken, en veilig schakelen van de vijf regels tot de eigen MS-installatie van de klant.' },
    topics: [
      { id: 'devices', title: { en: 'Switching devices', nl: 'Schakelapparaten' }, levels: ['eng.switchgear.devices', 'eng.switchgear.ratings', 'eng.switchgear.interruption', 'eng.switchgear.faultlevel'] },
      { id: 'stations', title: { en: 'MV installations and stations', nl: 'MS-installaties en stations' }, levels: ['eng.switchgear.installations', 'eng.switchgear.automation', 'eng.switchgear.substation', 'eng.switchgear.sf6'] },
      { id: 'protection', title: { en: 'Protection and short circuits', nl: 'Beveiliging en kortsluiting' }, levels: ['eng.switchgear.protection', 'eng.switchgear.selectivity', 'eng.switchgear.shortcircuit', 'eng.switchgear.studies'] },
      { id: 'switching', title: { en: 'Switching safely', nl: 'Veilig schakelen' }, levels: ['eng.switchgear.safety', 'eng.switchgear.earthing', 'eng.switchgear.bei', 'eng.switchgear.customer'] },
    ],
    lessons: ['eng.switchgear.devices', 'eng.switchgear.ratings', 'eng.switchgear.interruption', 'eng.switchgear.faultlevel', 'eng.switchgear.installations', 'eng.switchgear.automation', 'eng.switchgear.substation', 'eng.switchgear.sf6', 'eng.switchgear.protection', 'eng.switchgear.selectivity', 'eng.switchgear.shortcircuit', 'eng.switchgear.studies', 'eng.switchgear.safety', 'eng.switchgear.earthing', 'eng.switchgear.bei', 'eng.switchgear.customer'],
    questions: { 'eng.switchgear.devices': 6, 'eng.switchgear.ratings': 5, 'eng.switchgear.interruption': 6, 'eng.switchgear.faultlevel': 5, 'eng.switchgear.installations': 6, 'eng.switchgear.automation': 5, 'eng.switchgear.substation': 6, 'eng.switchgear.sf6': 6, 'eng.switchgear.protection': 5, 'eng.switchgear.selectivity': 6, 'eng.switchgear.shortcircuit': 6, 'eng.switchgear.studies': 5, 'eng.switchgear.safety': 5, 'eng.switchgear.earthing': 6, 'eng.switchgear.bei': 5, 'eng.switchgear.customer': 6 },
    parts: { 'eng.switchgear.devices': ['breaker', 'faultlevel', 'loadbreak', 'disconnector', 'capability'], 'eng.switchgear.ratings': ['basics', 'faultvalues', 'making', 'rule', 'practice'], 'eng.switchgear.interruption': ['arc', 'dc', 'life', 'practice'], 'eng.switchgear.faultlevel': ['sources', 'typetest', 'knobs', 'retrofit', 'practice'], 'eng.switchgear.installations': ['fields', 'rmu', 'sf6', 'arc', 'practice'], 'eng.switchgear.automation': ['remote', 'indicators', 'selfheal', 'keystations', 'practice'], 'eng.switchgear.substation': ['rails', 'couplers', 'battery', 'tripcircuit', 'practice'], 'eng.switchgear.sf6': ['dates', 'exceptions', 'installed', 'mixed', 'register'], 'eng.switchgear.protection': ['chain', 'overcurrent', 'earthfault', 'settings', 'practice'], 'eng.switchgear.selectivity': ['nearest', 'grading', 'backup', 'fuses'], 'eng.switchgear.shortcircuit': ['ohm', 'factor', 'impedance', 'sources', 'customers'], 'eng.switchgear.studies': ['blinding', 'island', 'ridethrough', 'practice'], 'eng.switchgear.safety': ['rules', 'why', 'standards', 'skilled', 'practice'], 'eng.switchgear.earthing': ['indicator', 'detector', 'earthing', 'rating', 'practice'], 'eng.switchgear.bei': ['sector', 'actions', 'handover', 'repeat', 'practice'], 'eng.switchgear.customer': ['station', 'protection', 'inspection', 'old', 'practice'] } },
  { id: 'eng.gridops', subject: 'eng', track: 'grid', level: 3, title: { en: 'Grid operations and assets', nl: 'Netbedrijf en assetmanagement' }, blurb: { en: 'The connection process from request to energised, field work and switching, outages and asset risk, and running congestion management day to day at a grid operator.', nl: 'Het aansluitproces van aanvraag tot inbedrijfname, werk in het veld en schakelen, storingen en assetrisico, en congestiemanagement in de dagelijkse bedrijfsvoering van een netbeheerder.' },
    topics: [
      { id: 'connect', title: { en: 'From request to connection', nl: 'Van aanvraag tot aansluiting' }, levels: ['eng.gridops.request', 'eng.gridops.chain', 'eng.gridops.data', 'eng.gridops.promise'] },
      { id: 'field', title: { en: 'Field work', nl: 'Werk in het veld' }, levels: ['eng.gridops.workload', 'eng.gridops.switching', 'eng.gridops.crews', 'eng.gridops.fieldlean'] },
      { id: 'outage', title: { en: 'Outages and asset risk', nl: 'Storingen en assetrisico' }, levels: ['eng.gridops.outage', 'eng.gridops.control', 'eng.gridops.assets', 'eng.gridops.learn'] },
      { id: 'congestion', title: { en: 'Congestion management in operations', nl: 'Congestiemanagement in de bedrijfsvoering' }, levels: ['eng.gridops.cmbasics', 'eng.gridops.cmstudy', 'eng.gridops.cmdesk', 'eng.gridops.cmvalue'] },
    ],
    lessons: ['eng.gridops.request', 'eng.gridops.chain', 'eng.gridops.data', 'eng.gridops.promise', 'eng.gridops.workload', 'eng.gridops.switching', 'eng.gridops.crews', 'eng.gridops.fieldlean', 'eng.gridops.outage', 'eng.gridops.control', 'eng.gridops.assets', 'eng.gridops.learn', 'eng.gridops.cmbasics', 'eng.gridops.cmstudy', 'eng.gridops.cmdesk', 'eng.gridops.cmvalue'],
    questions: { 'eng.gridops.request': 6, 'eng.gridops.chain': 5, 'eng.gridops.data': 5, 'eng.gridops.promise': 6, 'eng.gridops.workload': 5, 'eng.gridops.switching': 5, 'eng.gridops.crews': 5, 'eng.gridops.fieldlean': 5, 'eng.gridops.outage': 6, 'eng.gridops.control': 6, 'eng.gridops.assets': 6, 'eng.gridops.learn': 5, 'eng.gridops.cmbasics': 6, 'eng.gridops.cmstudy': 6, 'eng.gridops.cmdesk': 6, 'eng.gridops.cmvalue': 5 },
    parts: { 'eng.gridops.request': ['size', 'offer', 'term', 'large', 'capacity'], 'eng.gridops.chain': ['chain', 'wait', 'ready', 'commission'], 'eng.gridops.data': ['kinds', 'errors', 'asbuilt', 'twin', 'clean'], 'eng.gridops.promise': ['queues', 'little', 'date', 'failure', 'sequence'], 'eng.gridops.workload': ['scale', 'priority', 'bundling', 'standard'], 'eng.gridops.switching': ['script', 'rules', 'roles', 'approval', 'bottleneck'], 'eng.gridops.crews': ['layers', 'notice', 'breakin', 'compliance', 'traps'], 'eng.gridops.fieldlean': ['wrench', 'sampling', 'waste', 'contractors', 'start'], 'eng.gridops.outage': ['detect', 'lv', 'ring', 'restore', 'numbers'], 'eng.gridops.control': ['incoming', 'triage', 'phases', 'message', 'compensation'], 'eng.gridops.assets': ['risk', 'matrix', 'standard', 'effect', 'replace'], 'eng.gridops.learn': ['register', 'pareto', 'repeat', 'planned', 'review'], 'eng.gridops.cmbasics': ['what', 'redispatch', 'contract', 'regulated', 'cycle'], 'eng.gridops.cmstudy': ['shortage', 'voluntary', 'mandatory', 'outcome', 'reliable'], 'eng.gridops.cmdesk': ['forecast', 'deploy', 'baseline', 'incdec', 'link'], 'eng.gridops.cmvalue': ['bridge', 'reliable', 'contract', 'reserve', 'kpi'] } },
  { id: 'eng.gridplanning', subject: 'eng', track: 'grid', level: 4, title: { en: 'Grid planning and the transition', nl: 'Netplanning en de energietransitie' }, blurb: { en: 'Expert level: simultaneity, load flow and forecasts, network design and N-1, the investment plan and prioritising, and flexibility as an alternative to building.', nl: 'Expertniveau: gelijktijdigheid, loadflow en prognoses, netontwerp en N-1, het investeringsplan en prioriteren, en flexibiliteit als alternatief voor verzwaren.' },
    topics: [
      { id: 'load', title: { en: 'Load and forecasting', nl: 'Belasting en prognose' }, levels: ['eng.gridplanning.demand', 'eng.gridplanning.loadflow', 'eng.gridplanning.forecast', 'eng.gridplanning.timeseries'] },
      { id: 'design', title: { en: 'Network design and redundancy', nl: 'Netontwerp en redundantie' }, levels: ['eng.gridplanning.criteria', 'eng.gridplanning.structures', 'eng.gridplanning.redundancy', 'eng.gridplanning.riskdesign'] },
      { id: 'invest', title: { en: 'Investment planning', nl: 'Investeringsplanning' }, levels: ['eng.gridplanning.plan', 'eng.gridplanning.investment', 'eng.gridplanning.prioritise', 'eng.gridplanning.execution'] },
      { id: 'flex', title: { en: 'Flexibility and alternatives to building', nl: 'Flexibiliteit en alternatieven voor verzwaren' }, levels: ['eng.gridplanning.alternatives', 'eng.gridplanning.flex', 'eng.gridplanning.storage', 'eng.gridplanning.deferral'] },
    ],
    lessons: ['eng.gridplanning.demand', 'eng.gridplanning.loadflow', 'eng.gridplanning.forecast', 'eng.gridplanning.timeseries', 'eng.gridplanning.criteria', 'eng.gridplanning.structures', 'eng.gridplanning.redundancy', 'eng.gridplanning.riskdesign', 'eng.gridplanning.plan', 'eng.gridplanning.investment', 'eng.gridplanning.prioritise', 'eng.gridplanning.execution', 'eng.gridplanning.alternatives', 'eng.gridplanning.flex', 'eng.gridplanning.storage', 'eng.gridplanning.deferral'],
    questions: { 'eng.gridplanning.demand': 6, 'eng.gridplanning.loadflow': 6, 'eng.gridplanning.forecast': 5, 'eng.gridplanning.timeseries': 6, 'eng.gridplanning.criteria': 6, 'eng.gridplanning.structures': 6, 'eng.gridplanning.redundancy': 6, 'eng.gridplanning.riskdesign': 6, 'eng.gridplanning.plan': 6, 'eng.gridplanning.investment': 6, 'eng.gridplanning.prioritise': 6, 'eng.gridplanning.execution': 6, 'eng.gridplanning.alternatives': 6, 'eng.gridplanning.flex': 6, 'eng.gridplanning.storage': 6, 'eng.gridplanning.deferral': 6 },
    parts: { 'eng.gridplanning.demand': ['factor', 'group', 'categories', 'levels', 'pitfalls'], 'eng.gridplanning.loadflow': ['question', 'rating', 'voltage', 'feeder', 'moments'], 'eng.gridplanning.forecast': ['layers', 'scenarios', 'promises', 'exceedance', 'pitfalls'], 'eng.gridplanning.timeseries': ['series', 'draws', 'hosting', 'value', 'risk'], 'eng.gridplanning.criteria': ['checks', 'structure', 'voltage', 'shortcircuit', 'pitfalls'], 'eng.gridplanning.structures': ['ring', 'reserve', 'openpoint', 'restoration', 'pitfall'], 'eng.gridplanning.redundancy': ['n1', 'firm', 'levels', 'nonfirm', 'pitfalls'], 'eng.gridplanning.riskdesign': ['risk', 'voll', 'sum', 'limits', 'debate'], 'eng.gridplanning.plan': ['plan', 'review', 'april', 'money', 'pitfall'], 'eng.gridplanning.investment': ['scenarios', 'bottlenecks', 'queue', 'leadtime', 'noregret'], 'eng.gridplanning.prioritise': ['criteria', 'npv', 'bundling', 'scarcity', 'pitfalls'], 'eng.gridplanning.execution': ['chain', 'standard', 'contractors', 'permits', 'rework'], 'eng.gridplanning.alternatives': ['why', 'clipping', 'rights', 'groups', 'limits'], 'eng.gridplanning.flex': ['hours', 'market', 'curtail', 'contracts', 'limits'], 'eng.gridplanning.storage': ['units', 'helps', 'worse', 'contracts', 'control'], 'eng.gridplanning.deferral': ['value', 'cost', 'risk', 'regulation', 'start'] } },
  { id: 'pm.approach', subject: 'pm', track: 'project', level: 1, title: { en: 'Approach and tools', nl: 'Aanpak en gereedschap' }, blurb: { en: 'Your project’s route, the method that fits it, and the tools you choose or find at the client.', nl: 'De route van je project, de methode die erbij past en de tools die je kiest of bij de klant aantreft.' },
    topics: [
      { id: 'route', title: { en: 'The route: what first, what next', nl: 'De route: wat eerst, wat daarna' }, levels: ['pm.approach.route', 'pm.approach.takeover', 'pm.approach.tailor', 'pm.approach.clientroute'] },
      { id: 'method', title: { en: 'Choosing an approach', nl: 'Een aanpak kiezen' }, levels: ['pm.approach.families', 'pm.approach.dmaic', 'pm.approach.choose', 'pm.approach.translate'] },
      { id: 'tools', title: { en: 'Choosing tools', nl: 'Gereedschap kiezen' }, levels: ['pm.approach.toolfamilies', 'pm.approach.board', 'pm.approach.toolchoice', 'pm.approach.toolcost'] },
      { id: 'enterprise', title: { en: 'Tools at large organisations', nl: 'Gereedschap bij grote organisaties' }, levels: ['pm.approach.systems', 'pm.approach.guest', 'pm.approach.recordof', 'pm.approach.landscape'] },
    ],
    lessons: ['pm.approach.route', 'pm.approach.takeover', 'pm.approach.tailor', 'pm.approach.clientroute', 'pm.approach.families', 'pm.approach.dmaic', 'pm.approach.choose', 'pm.approach.translate', 'pm.approach.toolfamilies', 'pm.approach.board', 'pm.approach.toolchoice', 'pm.approach.toolcost', 'pm.approach.systems', 'pm.approach.guest', 'pm.approach.recordof', 'pm.approach.landscape'],
    questions: { 'pm.approach.route': 4, 'pm.approach.takeover': 4, 'pm.approach.tailor': 4, 'pm.approach.clientroute': 4, 'pm.approach.families': 4, 'pm.approach.dmaic': 4, 'pm.approach.choose': 4, 'pm.approach.translate': 4, 'pm.approach.toolfamilies': 4, 'pm.approach.board': 4, 'pm.approach.toolchoice': 4, 'pm.approach.toolcost': 4, 'pm.approach.systems': 4, 'pm.approach.guest': 4, 'pm.approach.recordof': 4, 'pm.approach.landscape': 4 } },
  { id: 'pm.intake', subject: 'pm', track: 'project', level: 1, title: { en: 'Intake', nl: 'Intake' }, blurb: { en: 'From the client’s question to a project worth doing.', nl: 'Van de vraag van de klant naar een project dat het waard is.' },
    topics: [
      { id: 'problem', title: { en: 'From question to problem', nl: 'Van vraag naar probleem' }, levels: ['pm.intake.ask', 'pm.intake.firsttalk', 'pm.intake.problemstatement', 'pm.intake.issuetree'] },
      { id: 'people', title: { en: 'Stakeholders and trust', nl: 'Stakeholders en vertrouwen' }, levels: ['pm.intake.stakeholders', 'pm.intake.start', 'pm.intake.contracting', 'pm.intake.coalition'] },
      { id: 'scope', title: { en: 'Scope and charter', nl: 'Scope en projectopdracht' }, levels: ['pm.intake.done', 'pm.intake.charter', 'pm.intake.sipoc', 'pm.intake.phasing'] },
      { id: 'case', title: { en: 'Business case and proposal', nl: 'Businesscase en voorstel' }, levels: ['pm.intake.value', 'pm.intake.proposal', 'pm.intake.no', 'pm.intake.sensitivity'] },
    ],
    lessons: ['pm.intake.ask', 'pm.intake.firsttalk', 'pm.intake.problemstatement', 'pm.intake.issuetree', 'pm.intake.stakeholders', 'pm.intake.start', 'pm.intake.contracting', 'pm.intake.coalition', 'pm.intake.done', 'pm.intake.charter', 'pm.intake.sipoc', 'pm.intake.phasing', 'pm.intake.value', 'pm.intake.proposal', 'pm.intake.no', 'pm.intake.sensitivity'],
    questions: { 'pm.intake.ask': 6, 'pm.intake.firsttalk': 6, 'pm.intake.problemstatement': 6, 'pm.intake.issuetree': 6, 'pm.intake.stakeholders': 6, 'pm.intake.start': 6, 'pm.intake.contracting': 6, 'pm.intake.coalition': 6, 'pm.intake.done': 6, 'pm.intake.charter': 6, 'pm.intake.sipoc': 6, 'pm.intake.phasing': 6, 'pm.intake.value': 8, 'pm.intake.proposal': 6, 'pm.intake.no': 6, 'pm.intake.sensitivity': 7 },
    parts: { 'pm.intake.ask': ['layers', 'dig', 'cost', 'kpi', 'people', 'hypo'], 'pm.intake.firsttalk': ['shape', 'morepies', 'talk', 'resist', 'leave'], 'pm.intake.problemstatement': ['statement', 'strict', 'gemba', 'isisnot', 'traps'], 'pm.intake.issuetree': ['hypo', 'tree', 'pick', 'request', 'bias'], 'pm.intake.stakeholders': ['roles', 'map', 'ask', 'resist', 'blind'], 'pm.intake.start': ['twotracks', 'kickoff', 'floor', 'rhythm', 'resist'], 'pm.intake.contracting': ['meaning', 'wants', 'half', 'hard', 'limits'], 'pm.intake.coalition': ['core', 'informal', 'or', 'approach', 'debate'], 'pm.intake.done': ['goal', 'baseline', 'scope', 'creep', 'accept'], 'pm.intake.charter': ['what', 'layout', 'a3', 'assume', 'test'], 'pm.intake.sipoc': ['whatis', 'build', 'needs', 'handover', 'trap'], 'pm.intake.phasing': ['stages', 'gonogo', 'tolerance', 'change', 'trap'], 'pm.intake.value': ['what', 'costs', 'benefits', 'payback', 'trap'], 'pm.intake.proposal': ['what', 'scq', 'approach', 'price', 'trap'], 'pm.intake.no': ['flags', 'hidden', 'reshape', 'pushback', 'checkpoint'], 'pm.intake.sensitivity': ['sens', 'correct', 'npv', 'tell', 'range'] } },
  // D3a: Measure, the M of DMAIC. Text introduction only (introtext.js), no intro film.
  { id: 'pm.measure', subject: 'pm', track: 'project', level: 2, title: { en: 'Measure', nl: 'Meten' }, blurb: { en: 'The current state in a picture and in numbers: seeing the process, a baseline that holds, counting flow and waste, and data you can build on.', nl: 'De huidige situatie in beeld en in getallen: het proces zien, een nulmeting die standhoudt, flow en verspilling tellen, en data waarop je kunt bouwen.' },
    topics: [
      { id: 'current', title: { en: 'Seeing the current process', nl: 'Het huidige proces zien' }, levels: ['pm.measure.walk', 'pm.measure.map', 'pm.measure.vsm', 'pm.measure.exposes'] },
      { id: 'baseline', title: { en: 'Baseline and data plan', nl: 'Nulmeting en dataplan' }, levels: ['pm.measure.baseline', 'pm.measure.plan', 'pm.measure.delivery', 'pm.measure.people'] },
      { id: 'flow', title: { en: 'Flow and waste in numbers', nl: 'Flow en verspilling in getallen' }, levels: ['pm.measure.flowbasics', 'pm.measure.little', 'pm.measure.metrics', 'pm.measure.money'] },
      { id: 'trust', title: { en: 'Data you can trust', nl: 'Data waarop je kunt bouwen' }, levels: ['pm.measure.trust', 'pm.measure.agree', 'pm.measure.capability', 'pm.measure.challenge'] },
    ],
    lessons: ['pm.measure.walk', 'pm.measure.map', 'pm.measure.vsm', 'pm.measure.exposes', 'pm.measure.baseline', 'pm.measure.plan', 'pm.measure.delivery', 'pm.measure.people', 'pm.measure.flowbasics', 'pm.measure.little', 'pm.measure.metrics', 'pm.measure.money', 'pm.measure.trust', 'pm.measure.agree', 'pm.measure.capability', 'pm.measure.challenge'],
    questions: { 'pm.measure.walk': 4, 'pm.measure.map': 4, 'pm.measure.vsm': 4, 'pm.measure.exposes': 4, 'pm.measure.baseline': 4, 'pm.measure.plan': 4, 'pm.measure.delivery': 4, 'pm.measure.people': 4, 'pm.measure.flowbasics': 4, 'pm.measure.little': 4, 'pm.measure.metrics': 4, 'pm.measure.money': 4, 'pm.measure.trust': 4, 'pm.measure.agree': 4, 'pm.measure.capability': 4, 'pm.measure.challenge': 4 } },
  // D3b: Analyse, the A of DMAIC. Text introduction only (introtext.js), no intro film.
  { id: 'pm.analyse', subject: 'pm', track: 'project', level: 2, title: { en: 'Analyse', nl: 'Analyseren' }, blurb: { en: 'From where the loss is to why: finding and choosing causes, pareto and stratifying, testing causes with data, and waste and the constraint.', nl: 'Van waar het verlies zit naar waarom: oorzaken zoeken en kiezen, pareto en uitsplitsen, oorzaken toetsen met data, en verspilling en de bottleneck.' },
    topics: [
      { id: 'cause', title: { en: 'From symptom to cause', nl: 'Van symptoom naar oorzaak' }, levels: ['pm.analyse.funnel', 'pm.analyse.choose', 'pm.analyse.delivery', 'pm.analyse.outside'] },
      { id: 'pareto', title: { en: 'Pareto and stratification', nl: 'Pareto en uitsplitsen' }, levels: ['pm.analyse.pareto', 'pm.analyse.split', 'pm.analyse.weighted', 'pm.analyse.rescope'] },
      { id: 'verify', title: { en: 'Testing causes with data', nl: 'Oorzaken toetsen met data' }, levels: ['pm.analyse.hypothesis', 'pm.analyse.evidence', 'pm.analyse.traps', 'pm.analyse.tollgate'] },
      { id: 'flow', title: { en: 'Waste, flow and the constraint', nl: 'Verspilling, flow en de bottleneck' }, levels: ['pm.analyse.valueadd', 'pm.analyse.waiting', 'pm.analyse.constraint', 'pm.analyse.future'] },
    ],
    lessons: ['pm.analyse.funnel', 'pm.analyse.choose', 'pm.analyse.delivery', 'pm.analyse.outside', 'pm.analyse.pareto', 'pm.analyse.split', 'pm.analyse.weighted', 'pm.analyse.rescope', 'pm.analyse.hypothesis', 'pm.analyse.evidence', 'pm.analyse.traps', 'pm.analyse.tollgate', 'pm.analyse.valueadd', 'pm.analyse.waiting', 'pm.analyse.constraint', 'pm.analyse.future'],
    questions: { 'pm.analyse.funnel': 4, 'pm.analyse.choose': 4, 'pm.analyse.delivery': 4, 'pm.analyse.outside': 4, 'pm.analyse.pareto': 4, 'pm.analyse.split': 4, 'pm.analyse.weighted': 4, 'pm.analyse.rescope': 4, 'pm.analyse.hypothesis': 4, 'pm.analyse.evidence': 4, 'pm.analyse.traps': 4, 'pm.analyse.tollgate': 4, 'pm.analyse.valueadd': 4, 'pm.analyse.waiting': 4, 'pm.analyse.constraint': 4, 'pm.analyse.future': 4 } },
  { id: 'pm.plan', subject: 'pm', track: 'project', level: 1, title: { en: 'Plan', nl: 'Plannen' }, blurb: { en: 'Turn a goal into a plan people believe: scope, steps, estimates, risks and a rhythm.', nl: 'Van een doel naar een plan waar mensen in geloven: scope, stappen, schattingen, risico’s en ritme.' },
    topics: [
      { id: 'breakdown', title: { en: 'Breakdown and scope', nl: 'Opdeling en scope' }, levels: ['pm.plan.wbs', 'pm.plan.scope', 'pm.plan.products', 'pm.plan.control'] },
      { id: 'schedule', title: { en: 'Schedule and critical path', nl: 'Planning en kritiek pad' }, levels: ['pm.plan.schedule', 'pm.plan.method', 'pm.plan.network', 'pm.plan.compress'] },
      { id: 'estimate', title: { en: 'Estimating and buffers', nl: 'Schatten en buffers' }, levels: ['pm.plan.estimate', 'pm.plan.techniques', 'pm.plan.spread', 'pm.plan.chain'] },
      { id: 'resources', title: { en: 'Risk and resources', nl: 'Risico’s en mensen' }, levels: ['pm.plan.risk', 'pm.plan.raci', 'pm.plan.capacity', 'pm.plan.riskvalue'] },
    ],
    lessons: ['pm.plan.wbs', 'pm.plan.scope', 'pm.plan.products', 'pm.plan.control', 'pm.plan.schedule', 'pm.plan.method', 'pm.plan.network', 'pm.plan.compress', 'pm.plan.estimate', 'pm.plan.techniques', 'pm.plan.spread', 'pm.plan.chain', 'pm.plan.risk', 'pm.plan.raci', 'pm.plan.capacity', 'pm.plan.riskvalue'],
    questions: { 'pm.plan.wbs': 4, 'pm.plan.scope': 4, 'pm.plan.products': 4, 'pm.plan.control': 4, 'pm.plan.schedule': 4, 'pm.plan.method': 4, 'pm.plan.network': 4, 'pm.plan.compress': 4, 'pm.plan.estimate': 4, 'pm.plan.techniques': 4, 'pm.plan.spread': 4, 'pm.plan.chain': 4, 'pm.plan.risk': 4, 'pm.plan.raci': 4, 'pm.plan.capacity': 4, 'pm.plan.riskvalue': 4 } },
  { id: 'pm.formats', subject: 'pm', track: 'project', level: 2, title: { en: 'Formats and meetings', nl: 'Werkvormen en overleggen' }, blurb: { en: 'Kick-off, workshop, brown paper, brainstorm and the shop floor: which format when, and how to prepare and lead it.', nl: 'Kick-off, werksessie, brown paper, brainstorm en de vloer op: welk format wanneer, en hoe je het voorbereidt en leidt.' },
    topics: [
      { id: 'meetings', title: { en: 'Which meeting when', nl: 'Welk overleg wanneer' }, levels: ['pm.formats.catalogue', 'pm.formats.kickoff', 'pm.formats.system', 'pm.formats.governance'] },
      { id: 'workshop', title: { en: 'Designing and leading a workshop', nl: 'Een werksessie ontwerpen en leiden' }, levels: ['pm.formats.workshop', 'pm.formats.brownpaper', 'pm.formats.design', 'pm.formats.facilitation'] },
      { id: 'ideas', title: { en: 'Ideas and decisions in a group', nl: 'Ideeën en besluiten in de groep' }, levels: ['pm.formats.diverge', 'pm.formats.session', 'pm.formats.decide', 'pm.formats.legitimacy'] },
      { id: 'floor', title: { en: 'Formats on the floor', nl: 'Werkvormen op de vloer' }, levels: ['pm.formats.floor', 'pm.formats.interviews', 'pm.formats.demo', 'pm.formats.kaizenevent'] },
    ],
    lessons: ['pm.formats.catalogue', 'pm.formats.kickoff', 'pm.formats.system', 'pm.formats.governance', 'pm.formats.workshop', 'pm.formats.brownpaper', 'pm.formats.design', 'pm.formats.facilitation', 'pm.formats.diverge', 'pm.formats.session', 'pm.formats.decide', 'pm.formats.legitimacy', 'pm.formats.floor', 'pm.formats.interviews', 'pm.formats.demo', 'pm.formats.kaizenevent'],
    questions: { 'pm.formats.catalogue': 4, 'pm.formats.kickoff': 4, 'pm.formats.system': 4, 'pm.formats.governance': 4, 'pm.formats.workshop': 4, 'pm.formats.brownpaper': 4, 'pm.formats.design': 4, 'pm.formats.facilitation': 4, 'pm.formats.diverge': 4, 'pm.formats.session': 4, 'pm.formats.decide': 4, 'pm.formats.legitimacy': 4, 'pm.formats.floor': 4, 'pm.formats.interviews': 4, 'pm.formats.demo': 4, 'pm.formats.kaizenevent': 4 } },
  { id: 'pm.run', subject: 'pm', track: 'project', level: 2, title: { en: 'Run', nl: 'Uitvoeren' }, blurb: { en: 'Keep a project moving: steering and status, scope and change, the team and its meetings, issues and escalation.', nl: 'Een project in beweging houden: sturen en status, scope en wijzigingen, het team en zijn overleggen, issues en escalatie.' },
    topics: [
      { id: 'steer', title: { en: 'Steering and reporting', nl: 'Sturen en rapporteren' }, levels: ['pm.run.status', 'pm.run.steerco', 'pm.run.earned', 'pm.run.exception'] },
      { id: 'scope', title: { en: 'Scope and change control', nl: 'Scope en wijzigingen' }, levels: ['pm.run.scope', 'pm.run.change', 'pm.run.replan', 'pm.run.rescope'] },
      { id: 'team', title: { en: 'Team and meetings', nl: 'Team en overleg' }, levels: ['pm.run.rhythm', 'pm.run.team', 'pm.run.conflict', 'pm.run.workstreams'] },
      { id: 'issues', title: { en: 'Issues and escalation', nl: 'Issues en escalatie' }, levels: ['pm.run.issues', 'pm.run.decisions', 'pm.run.tiers', 'pm.run.multiparty'] },
    ],
    lessons: ['pm.run.status', 'pm.run.steerco', 'pm.run.earned', 'pm.run.exception', 'pm.run.scope', 'pm.run.change', 'pm.run.replan', 'pm.run.rescope', 'pm.run.rhythm', 'pm.run.team', 'pm.run.conflict', 'pm.run.workstreams', 'pm.run.issues', 'pm.run.decisions', 'pm.run.tiers', 'pm.run.multiparty'],
    questions: { 'pm.run.status': 4, 'pm.run.steerco': 4, 'pm.run.earned': 4, 'pm.run.exception': 4, 'pm.run.scope': 4, 'pm.run.change': 4, 'pm.run.replan': 4, 'pm.run.rescope': 4, 'pm.run.rhythm': 4, 'pm.run.team': 4, 'pm.run.conflict': 4, 'pm.run.workstreams': 4, 'pm.run.issues': 4, 'pm.run.decisions': 4, 'pm.run.tiers': 4, 'pm.run.multiparty': 4 } },
  { id: 'pm.land', subject: 'pm', track: 'project', level: 2, title: { en: 'Land', nl: 'Landen' }, blurb: { en: 'Make the change stick: standardised work and training, handover to the line, sustaining with lean routines, and realising the benefits.', nl: 'De verandering laten beklijven: standaardwerk en training, overdracht aan de lijn, borgen met Lean-routines en de baten binnenhalen.' },
    topics: [
      { id: 'standard', title: { en: 'Standardised work and training', nl: 'Standaardwerk en training' }, levels: ['pm.land.training', 'pm.land.standardwork', 'pm.land.skills', 'pm.land.sdca'] },
      { id: 'handover', title: { en: 'Adoption and handover', nl: 'Adoptie en overdracht' }, levels: ['pm.land.change', 'pm.land.resistance', 'pm.land.communication', 'pm.land.handover'] },
      { id: 'sustain', title: { en: 'Sustaining', nl: 'Borgen' }, levels: ['pm.land.sustain', 'pm.land.lsw', 'pm.land.tiered', 'pm.land.audits'] },
      { id: 'benefits', title: { en: 'Benefits and reflection', nl: 'Baten en reflectie' }, levels: ['pm.land.benefits', 'pm.land.savings', 'pm.land.hansei', 'pm.land.yokoten'] },
    ],
    lessons: ['pm.land.training', 'pm.land.standardwork', 'pm.land.skills', 'pm.land.sdca', 'pm.land.change', 'pm.land.resistance', 'pm.land.communication', 'pm.land.handover', 'pm.land.sustain', 'pm.land.lsw', 'pm.land.tiered', 'pm.land.audits', 'pm.land.benefits', 'pm.land.savings', 'pm.land.hansei', 'pm.land.yokoten'], questions: { 'pm.land.training': 4, 'pm.land.standardwork': 4, 'pm.land.skills': 4, 'pm.land.sdca': 4, 'pm.land.change': 4, 'pm.land.resistance': 4, 'pm.land.communication': 4, 'pm.land.handover': 4, 'pm.land.sustain': 4, 'pm.land.lsw': 4, 'pm.land.tiered': 4, 'pm.land.audits': 4, 'pm.land.benefits': 4, 'pm.land.savings': 4, 'pm.land.hansei': 4, 'pm.land.yokoten': 4 } },
  { id: 'pm.close', subject: 'pm', track: 'project', level: 2, title: { en: 'Close', nl: 'Afsluiten' }, blurb: { en: 'Finish well: prove results, close loose ends, learn, and leave the client stronger.', nl: 'Goed afronden: resultaat aantonen, losse eindjes sluiten, leren, en de klant sterker achterlaten.' },
    topics: [
      { id: 'proof', title: { en: 'Proving results', nl: 'Resultaat aantonen' }, levels: ['pm.close.results', 'pm.close.runchart', 'pm.close.attribution', 'pm.close.claim'] },
      { id: 'closure', title: { en: 'Handover and closure', nl: 'Overdracht en afsluiting' }, levels: ['pm.close.acceptance', 'pm.close.closeout', 'pm.close.stop', 'pm.close.registers'] },
      { id: 'learn', title: { en: 'Retrospective and lessons learned', nl: 'Terugblik en lessen' }, levels: ['pm.close.retro', 'pm.close.yourself', 'pm.close.formats', 'pm.close.lessonbank'] },
      { id: 'client', title: { en: 'Client relationship and follow-up', nl: 'Klantrelatie en vervolg' }, levels: ['pm.close.report', 'pm.close.followup', 'pm.close.evaluation', 'pm.close.exit'] },
    ],
    lessons: ['pm.close.results', 'pm.close.runchart', 'pm.close.attribution', 'pm.close.claim', 'pm.close.acceptance', 'pm.close.closeout', 'pm.close.stop', 'pm.close.registers', 'pm.close.retro', 'pm.close.yourself', 'pm.close.formats', 'pm.close.lessonbank', 'pm.close.report', 'pm.close.followup', 'pm.close.evaluation', 'pm.close.exit'],
    questions: { 'pm.close.results': 4, 'pm.close.runchart': 4, 'pm.close.attribution': 4, 'pm.close.claim': 4, 'pm.close.acceptance': 4, 'pm.close.closeout': 4, 'pm.close.stop': 4, 'pm.close.registers': 4, 'pm.close.retro': 4, 'pm.close.yourself': 4, 'pm.close.formats': 4, 'pm.close.lessonbank': 4, 'pm.close.report': 4, 'pm.close.followup': 4, 'pm.close.evaluation': 4, 'pm.close.exit': 4 } },
  { id: 'pm.stuck', subject: 'pm', track: 'project', level: 3, title: { en: 'When you’re stuck', nl: 'Als je vastzit' }, blurb: { en: 'Getting a stuck project moving: diagnosis, when you don’t know, resistance and politics, and restarting with the sponsor.', nl: 'Een vastgelopen project weer in beweging krijgen: diagnose, als je het niet weet, weerstand en politiek, en herstarten met de sponsor.' },
    topics: [
      { id: 'diagnose', title: { en: 'Diagnosing why it’s stuck', nl: 'Diagnose: waarom het vastzit' }, levels: ['pm.stuck.diagnose', 'pm.stuck.facts', 'pm.stuck.rootcause', 'pm.stuck.healthcheck'] },
      { id: 'unknown', title: { en: 'When you don’t know', nl: 'Als je het niet weet' }, levels: ['pm.stuck.buytime', 'pm.stuck.askhelp', 'pm.stuck.experiment', 'pm.stuck.cynefin'] },
      { id: 'politics', title: { en: 'Resistance and politics', nl: 'Weerstand en politiek' }, levels: ['pm.stuck.blocker', 'pm.stuck.pressure', 'pm.stuck.hidden', 'pm.stuck.turf'] },
      { id: 'restart', title: { en: 'Restarting with the sponsor', nl: 'Herstarten met de sponsor' }, levels: ['pm.stuck.sponsor', 'pm.stuck.smallwins', 'pm.stuck.reset', 'pm.stuck.recovery'] },
    ],
    lessons: ['pm.stuck.diagnose', 'pm.stuck.facts', 'pm.stuck.rootcause', 'pm.stuck.healthcheck', 'pm.stuck.buytime', 'pm.stuck.askhelp', 'pm.stuck.experiment', 'pm.stuck.cynefin', 'pm.stuck.blocker', 'pm.stuck.pressure', 'pm.stuck.hidden', 'pm.stuck.turf', 'pm.stuck.sponsor', 'pm.stuck.smallwins', 'pm.stuck.reset', 'pm.stuck.recovery'],
    questions: { 'pm.stuck.diagnose': 4, 'pm.stuck.facts': 4, 'pm.stuck.rootcause': 4, 'pm.stuck.healthcheck': 4, 'pm.stuck.buytime': 4, 'pm.stuck.askhelp': 4, 'pm.stuck.experiment': 4, 'pm.stuck.cynefin': 4, 'pm.stuck.blocker': 4, 'pm.stuck.pressure': 4, 'pm.stuck.hidden': 4, 'pm.stuck.turf': 4, 'pm.stuck.sponsor': 4, 'pm.stuck.smallwins': 4, 'pm.stuck.reset': 4, 'pm.stuck.recovery': 4 } },
  { id: 'pm.lead', subject: 'pm', track: 'project', level: 3, title: { en: 'Leading people', nl: 'Mensen leiden' }, blurb: { en: 'Influence without authority, feedback and difficult conversations, listening and coaching with Toyota Kata, and leading teams and yourself.', nl: 'Invloed zonder macht, feedback en moeilijke gesprekken, luisteren en coachen met Toyota Kata, en teams en jezelf leiden.' },
    topics: [
      { id: 'influence', title: { en: 'Influence without authority', nl: 'Invloed zonder macht' }, levels: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition'] },
      { id: 'feedback', title: { en: 'Feedback and difficult conversations', nl: 'Feedback en moeilijke gesprekken' }, levels: ['pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers'] },
      { id: 'coaching', title: { en: 'Listening and coaching', nl: 'Luisteren en coachen' }, levels: ['pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational'] },
      { id: 'teams', title: { en: 'Leading teams and yourself', nl: 'Teams en jezelf leiden' }, levels: ['pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'] },
    ],
    lessons: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition', 'pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers', 'pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational', 'pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'],
    questions: { 'pm.lead.power': 4, 'pm.lead.persuade': 4, 'pm.lead.influence': 4, 'pm.lead.coalition': 4, 'pm.lead.feedback': 4, 'pm.lead.candor': 4, 'pm.lead.difficult': 4, 'pm.lead.triggers': 4, 'pm.lead.listen': 4, 'pm.lead.kata': 4, 'pm.lead.cycle': 4, 'pm.lead.situational': 4, 'pm.lead.self': 4, 'pm.lead.stages': 4, 'pm.lead.teams': 4, 'pm.lead.safety': 4 } },
  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'Indicators that steer, goals and targets, the performance conversation and behaviour, and a rhythm of boards and reviews that lasts.', nl: 'Indicatoren die sturen, doelen en targets, het prestatiegesprek en gedrag, en een ritme van borden en overleggen dat blijft.' },
    topics: [
      { id: 'indicators', title: { en: 'Indicators that steer', nl: 'Indicatoren die sturen' }, levels: ['pm.perform.kpis', 'pm.perform.tree', 'pm.perform.kpicard', 'pm.perform.strategymap'] },
      { id: 'targets', title: { en: 'Goals and targets', nl: 'Doelen en targets' }, levels: ['pm.perform.smart', 'pm.perform.targets', 'pm.perform.hoshin', 'pm.perform.deming'] },
      { id: 'behaviour', title: { en: 'The performance conversation and behaviour', nl: 'Het prestatiegesprek en gedrag' }, levels: ['pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach'] },
      { id: 'rhythm', title: { en: 'Rhythm and system', nl: 'Ritme en systeem' }, levels: ['pm.perform.board', 'pm.perform.rhythm', 'pm.perform.monthly', 'pm.perform.signals'] },
    ],
    lessons: ['pm.perform.kpis', 'pm.perform.tree', 'pm.perform.kpicard', 'pm.perform.strategymap', 'pm.perform.smart', 'pm.perform.targets', 'pm.perform.hoshin', 'pm.perform.deming', 'pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach', 'pm.perform.board', 'pm.perform.rhythm', 'pm.perform.monthly', 'pm.perform.signals'],
    questions: { 'pm.perform.kpis': 4, 'pm.perform.tree': 4, 'pm.perform.kpicard': 4, 'pm.perform.strategymap': 4, 'pm.perform.smart': 4, 'pm.perform.targets': 4, 'pm.perform.hoshin': 4, 'pm.perform.deming': 4, 'pm.perform.dialogue': 4, 'pm.perform.gaming': 4, 'pm.perform.campbell': 4, 'pm.perform.coach': 4, 'pm.perform.board': 4, 'pm.perform.rhythm': 4, 'pm.perform.monthly': 4, 'pm.perform.signals': 4 } },
  { id: 'pm.negotiate', subject: 'pm', track: 'project', level: 3, title: { en: 'Negotiating and holding your ground', nl: 'Onderhandelen en voet bij stuk houden' }, blurb: { en: 'Preparing with interests and alternatives, offers and trades at the table, scope and fees with clients, and holding your ground with seniors.', nl: 'Voorbereiden met belangen en alternatieven, bieden en ruilen aan tafel, scope en tarief met klanten, en voet bij stuk houden tegenover senioren.' },
    topics: [
      { id: 'prepare', title: { en: 'Preparing: interests and alternatives', nl: 'Voorbereiden: belangen en alternatieven' }, levels: ['pm.negotiate.interests', 'pm.negotiate.batna', 'pm.negotiate.prepare', 'pm.negotiate.leverage'] },
      { id: 'trade', title: { en: 'At the table: offers and trades', nl: 'Aan tafel: bieden en ruilen' }, levels: ['pm.negotiate.anchor', 'pm.negotiate.concede', 'pm.negotiate.package', 'pm.negotiate.tactics'] },
      { id: 'clients', title: { en: 'Scope, fees and clients', nl: 'Scope, tarief en klanten' }, levels: ['pm.negotiate.scope', 'pm.negotiate.price', 'pm.negotiate.terms', 'pm.negotiate.renegotiate'] },
      { id: 'ground', title: { en: 'Holding your ground', nl: 'Voet bij stuk houden' }, levels: ['pm.negotiate.no', 'pm.negotiate.assert', 'pm.negotiate.senior', 'pm.negotiate.escalate'] },
    ],
    lessons: ['pm.negotiate.interests', 'pm.negotiate.batna', 'pm.negotiate.prepare', 'pm.negotiate.leverage', 'pm.negotiate.anchor', 'pm.negotiate.concede', 'pm.negotiate.package', 'pm.negotiate.tactics', 'pm.negotiate.scope', 'pm.negotiate.price', 'pm.negotiate.terms', 'pm.negotiate.renegotiate', 'pm.negotiate.no', 'pm.negotiate.assert', 'pm.negotiate.senior', 'pm.negotiate.escalate'],
    questions: { 'pm.negotiate.interests': 4, 'pm.negotiate.batna': 4, 'pm.negotiate.prepare': 4, 'pm.negotiate.leverage': 4, 'pm.negotiate.anchor': 4, 'pm.negotiate.concede': 4, 'pm.negotiate.package': 4, 'pm.negotiate.tactics': 4, 'pm.negotiate.scope': 4, 'pm.negotiate.price': 4, 'pm.negotiate.terms': 4, 'pm.negotiate.renegotiate': 4, 'pm.negotiate.no': 4, 'pm.negotiate.assert': 4, 'pm.negotiate.senior': 4, 'pm.negotiate.escalate': 4 } },
  { id: 'pm.outside', subject: 'pm', track: 'project', level: 3, title: { en: 'Leading projects outside your field', nl: 'Projecten leiden buiten je vakgebied' }, blurb: { en: 'When the content is too deep to judge: your role, the questions that test a plan, working with experts, and steering on evidence.', nl: 'Als de inhoud te diep is om te beoordelen: je rol, de vragen die een plan toetsen, werken met experts, en sturen op bewijs.' },
    topics: [
      { id: 'mindset', title: { en: 'Mindset', nl: 'Instelling' }, levels: ['pm.outside.director', 'pm.outside.humility', 'pm.outside.credibility', 'pm.outside.keep'] },
      { id: 'questions', title: { en: 'Asking questions', nl: 'Vragen stellen' }, levels: ['pm.outside.phasequestions', 'pm.outside.fail', 'pm.outside.estimates', 'pm.outside.jargon'] },
      { id: 'experts', title: { en: 'Working with experts', nl: 'Werken met experts' }, levels: ['pm.outside.trust', 'pm.outside.disagree', 'pm.outside.time', 'pm.outside.redflags'] },
      { id: 'steer', title: { en: 'Steering and deciding', nl: 'Sturen en besluiten' }, levels: ['pm.outside.progress', 'pm.outside.decide', 'pm.outside.stakeholders', 'pm.outside.learnfast'] },
    ],
    lessons: ['pm.outside.director', 'pm.outside.humility', 'pm.outside.credibility', 'pm.outside.keep', 'pm.outside.phasequestions', 'pm.outside.fail', 'pm.outside.estimates', 'pm.outside.jargon', 'pm.outside.trust', 'pm.outside.disagree', 'pm.outside.time', 'pm.outside.redflags', 'pm.outside.progress', 'pm.outside.decide', 'pm.outside.stakeholders', 'pm.outside.learnfast'], questions: { 'pm.outside.director': 4, 'pm.outside.humility': 4, 'pm.outside.credibility': 4, 'pm.outside.keep': 4, 'pm.outside.phasequestions': 4, 'pm.outside.fail': 4, 'pm.outside.estimates': 4, 'pm.outside.jargon': 4, 'pm.outside.trust': 4, 'pm.outside.disagree': 4, 'pm.outside.time': 4, 'pm.outside.redflags': 4, 'pm.outside.progress': 4, 'pm.outside.decide': 4, 'pm.outside.stakeholders': 4, 'pm.outside.learnfast': 4 } },
  { id: 'pm.portfolio', subject: 'pm', track: 'project', level: 4, title: { en: 'Programmes and governance', nl: 'Programma’s en governance' }, blurb: { en: 'Running several projects as one: programmes and tranches, hard priorities and the cost of waiting, gates and governance that decide, and benefits that really arrive.', nl: 'Meerdere projecten als één sturen: programma’s en tranches, harde prioriteiten en wat wachten kost, gates en governance die beslist, en baten die echt binnenkomen.' },
    topics: [
      { id: 'programmes', title: { en: 'Programmes', nl: 'Programma’s' }, levels: ['pm.portfolio.programme', 'pm.portfolio.msp', 'pm.portfolio.dependencies', 'pm.portfolio.tranches'] },
      { id: 'priorities', title: { en: 'Prioritising and capacity', nl: 'Prioriteren en capaciteit' }, levels: ['pm.portfolio.prioritise', 'pm.portfolio.capacity', 'pm.portfolio.costofdelay', 'pm.portfolio.balance'] },
      { id: 'governance', title: { en: 'Governance and steering', nl: 'Governance en sturen' }, levels: ['pm.portfolio.governance', 'pm.portfolio.gates', 'pm.portfolio.boardroom', 'pm.portfolio.assurance'] },
      { id: 'benefits', title: { en: 'Benefits', nl: 'Baten' }, levels: ['pm.portfolio.benefits', 'pm.portfolio.benefitsmap', 'pm.portfolio.tracking', 'pm.portfolio.realism'] },
    ],
    lessons: ['pm.portfolio.programme', 'pm.portfolio.msp', 'pm.portfolio.dependencies', 'pm.portfolio.tranches', 'pm.portfolio.prioritise', 'pm.portfolio.capacity', 'pm.portfolio.costofdelay', 'pm.portfolio.balance', 'pm.portfolio.governance', 'pm.portfolio.gates', 'pm.portfolio.boardroom', 'pm.portfolio.assurance', 'pm.portfolio.benefits', 'pm.portfolio.benefitsmap', 'pm.portfolio.tracking', 'pm.portfolio.realism'],
    questions: { 'pm.portfolio.programme': 4, 'pm.portfolio.msp': 4, 'pm.portfolio.dependencies': 4, 'pm.portfolio.tranches': 4, 'pm.portfolio.prioritise': 4, 'pm.portfolio.capacity': 4, 'pm.portfolio.costofdelay': 4, 'pm.portfolio.balance': 4, 'pm.portfolio.governance': 4, 'pm.portfolio.gates': 4, 'pm.portfolio.boardroom': 4, 'pm.portfolio.assurance': 4, 'pm.portfolio.benefits': 4, 'pm.portfolio.benefitsmap': 4, 'pm.portfolio.tracking': 4, 'pm.portfolio.realism': 4 },
    parts: { 'pm.portfolio.programme': ['seams', 'dependencies', 'board'], 'pm.portfolio.msp': ['roles', 'vision', 'tranches', 'benefits'], 'pm.portfolio.dependencies': ['register', 'merge', 'interfaces'], 'pm.portfolio.tranches': ['saturation', 'review', 'closure'], 'pm.portfolio.prioritise': ['value', 'line', 'saynot'], 'pm.portfolio.capacity': ['matrix', 'availability', 'switching', 'conflicts'], 'pm.portfolio.costofdelay': ['cod', 'cd3', 'limits'], 'pm.portfolio.balance': ['mandatory', 'buckets', 'zombies'], 'pm.portfolio.governance': ['authority', 'meeting', 'escalate', 'mandate'], 'pm.portfolio.gates': ['stagegate', 'authority', 'criteria', 'people'], 'pm.portfolio.boardroom': ['a4', 'prewire', 'questions'], 'pm.portfolio.assurance': ['independent', 'gateway', 'pmo'], 'pm.portfolio.benefits': ['levels', 'owner', 'follow'], 'pm.portfolio.benefitsmap': ['read', 'backwards', 'negative', 'phases'], 'pm.portfolio.tracking': ['register', 'rampup', 'pnl'], 'pm.portfolio.realism': ['iron', 'outside', 'review'] } },
  { id: 'pm.consult', subject: 'pm', track: 'project', level: 4, title: { en: 'The consulting craft', nl: 'Het adviesvak' }, blurb: { en: 'Proposals and pricing, the trusted-advisor relationship, ethics and independence, and growing the client and your practice.', nl: 'Offertes en prijs, de relatie als vertrouwde adviseur, ethiek en onafhankelijkheid, en je klant en je praktijk laten groeien.' },
    topics: [
      { id: 'offer', title: { en: 'Proposal and price', nl: 'Offerte en prijs' }, levels: ['pm.consult.proposal', 'pm.consult.pricing', 'pm.consult.valuefee', 'pm.consult.bid'] },
      { id: 'advisor', title: { en: 'The trusted-advisor relationship', nl: 'De relatie als vertrouwde adviseur' }, levels: ['pm.consult.trust', 'pm.consult.roles', 'pm.consult.resistance', 'pm.consult.humble'] },
      { id: 'ethics', title: { en: 'Ethics and independence', nl: 'Ethiek en onafhankelijkheid' }, levels: ['pm.consult.independence', 'pm.consult.data', 'pm.consult.dilemmas', 'pm.consult.walkaway'] },
      { id: 'grow', title: { en: 'Growing the client and the practice', nl: 'Klant en praktijk laten groeien' }, levels: ['pm.consult.account', 'pm.consult.practice', 'pm.consult.thought', 'pm.consult.scale'] },
    ],
    lessons: ['pm.consult.proposal', 'pm.consult.pricing', 'pm.consult.valuefee', 'pm.consult.bid', 'pm.consult.trust', 'pm.consult.roles', 'pm.consult.resistance', 'pm.consult.humble', 'pm.consult.independence', 'pm.consult.data', 'pm.consult.dilemmas', 'pm.consult.walkaway', 'pm.consult.account', 'pm.consult.practice', 'pm.consult.thought', 'pm.consult.scale'],
    questions: { 'pm.consult.proposal': 7, 'pm.consult.pricing': 6, 'pm.consult.valuefee': 6, 'pm.consult.bid': 6, 'pm.consult.trust': 6, 'pm.consult.roles': 7, 'pm.consult.resistance': 6, 'pm.consult.humble': 6, 'pm.consult.independence': 6, 'pm.consult.data': 6, 'pm.consult.dilemmas': 6, 'pm.consult.walkaway': 6, 'pm.consult.account': 6, 'pm.consult.practice': 6, 'pm.consult.thought': 6, 'pm.consult.scale': 6 },
    parts: { 'pm.consult.proposal': ['first', 'phase', 'needs', 'options'], 'pm.consult.pricing': ['forms', 'fixed', 'extra', 'discount', 'case'], 'pm.consult.valuefee': ['worth', 'talk', 'share', 'critique', 'case'], 'pm.consult.bid': ['risk', 'shift', 'terms', 'floor', 'case'], 'pm.consult.trust': ['equation', 'reliable', 'intimacy', 'self', 'case'], 'pm.consult.roles': ['block', 'schein', 'offered', 'case'], 'pm.consult.resistance': ['what', 'forms', 'steps', 'case'], 'pm.consult.humble': ['mess', 'levels', 'how', 'limits'], 'pm.consult.independence': ['independent', 'badnews', 'conflict', 'secret'], 'pm.consult.data': ['personal', 'minimum', 'works', 'share'], 'pm.consult.dilemmas': ['what', 'steps', 'cases', 'peer'], 'pm.consult.walkaway': ['when', 'steps', 'leave', 'codes', 'protect'], 'pm.consult.account': ['source', 'followup', 'adjacent', 'broaden'], 'pm.consult.practice': ['capacity', 'position', 'cases', 'network', 'no'], 'pm.consult.thought': ['pov', 'build', 'cost', 'case'], 'pm.consult.scale': ['maister', 'leverage', 'concentration', 'fake', 'choice'] } },
  { id: 'pm.agile', subject: 'pm', track: 'agile', level: 2, title: { en: 'Agile and Scrum', nl: 'Agile en Scrum' }, blurb: { en: 'The agile mindset, Scrum done properly, backlogs and honest estimates, and Kanban flow, with the Lean links and the differences.', nl: 'Agile denken, Scrum zoals het bedoeld is, backlog en eerlijk schatten, en flow met Kanban, met de link naar Lean en de verschillen.' },
    topics: [
      { id: 'mindset', title: { en: 'The agile mindset', nl: 'Agile denken' }, levels: ['pm.agile.whyagile', 'pm.agile.principles', 'pm.agile.leanroots', 'pm.agile.fit'] },
      { id: 'scrum', title: { en: 'Scrum: roles, events and artefacts', nl: 'Scrum: rollen, events en artefacten' }, levels: ['pm.agile.scrumbasics', 'pm.agile.events', 'pm.agile.artefacts', 'pm.agile.scrumfail'] },
      { id: 'backlog', title: { en: 'Backlog and estimating', nl: 'Backlog en schatten' }, levels: ['pm.agile.stories', 'pm.agile.refine', 'pm.agile.points', 'pm.agile.forecast'] },
      { id: 'kanban', title: { en: 'Kanban and flow', nl: 'Kanban en flow' }, levels: ['pm.agile.board', 'pm.agile.wip', 'pm.agile.flowmetrics', 'pm.agile.flowsteer'] },
    ],
    lessons: ['pm.agile.whyagile', 'pm.agile.principles', 'pm.agile.leanroots', 'pm.agile.fit', 'pm.agile.scrumbasics', 'pm.agile.events', 'pm.agile.artefacts', 'pm.agile.scrumfail', 'pm.agile.stories', 'pm.agile.refine', 'pm.agile.points', 'pm.agile.forecast', 'pm.agile.board', 'pm.agile.wip', 'pm.agile.flowmetrics', 'pm.agile.flowsteer'],
    questions: { 'pm.agile.whyagile': 4, 'pm.agile.principles': 4, 'pm.agile.leanroots': 4, 'pm.agile.fit': 4, 'pm.agile.scrumbasics': 4, 'pm.agile.events': 4, 'pm.agile.artefacts': 4, 'pm.agile.scrumfail': 4, 'pm.agile.stories': 4, 'pm.agile.refine': 4, 'pm.agile.points': 4, 'pm.agile.forecast': 4, 'pm.agile.board': 4, 'pm.agile.wip': 4, 'pm.agile.flowmetrics': 4, 'pm.agile.flowsteer': 4 } },
  { id: 'pm.scaled', subject: 'pm', track: 'agile', level: 3, title: { en: 'Scaling: SAFe and beyond', nl: 'Opschalen: SAFe en verder' }, blurb: { en: 'Many teams on one product: SAFe’s train and PI Planning, portfolio and Lean budgets, stage-gate plus agile for hardware, and the other ways to scale (LeSS, Nexus, the Spotify myth) with the criticism.', nl: 'Veel teams op één product: de trein en PI Planning van SAFe, portfolio en Lean budgets, stage-gate plus agile voor hardware, en de andere wegen om op te schalen (LeSS, Nexus, de Spotify-mythe) met de kritiek.' },
    topics: [
      { id: 'safe', title: { en: 'SAFe basics', nl: 'SAFe-basis' }, levels: ['pm.scaled.why', 'pm.scaled.piplanning', 'pm.scaled.roles', 'pm.scaled.configs'] },
      { id: 'portfolio', title: { en: 'Portfolio and Lean budgets', nl: 'Portfolio en Lean budgets' }, levels: ['pm.scaled.backlog', 'pm.scaled.wsjf', 'pm.scaled.epics', 'pm.scaled.budgets'] },
      { id: 'hybrid', title: { en: 'Hardware and software together', nl: 'Hardware en software samen' }, levels: ['pm.scaled.stagegate', 'pm.scaled.longlead', 'pm.scaled.integration', 'pm.scaled.hybridgov'] },
      { id: 'alternatives', title: { en: 'Other ways, and criticism', nl: 'Andere wegen, en kritiek' }, levels: ['pm.scaled.options', 'pm.scaled.less', 'pm.scaled.descale', 'pm.scaled.critique'] },
    ],
    lessons: ['pm.scaled.why', 'pm.scaled.piplanning', 'pm.scaled.roles', 'pm.scaled.configs', 'pm.scaled.backlog', 'pm.scaled.wsjf', 'pm.scaled.epics', 'pm.scaled.budgets', 'pm.scaled.stagegate', 'pm.scaled.longlead', 'pm.scaled.integration', 'pm.scaled.hybridgov', 'pm.scaled.options', 'pm.scaled.less', 'pm.scaled.descale', 'pm.scaled.critique'],
    questions: { 'pm.scaled.why': 4, 'pm.scaled.piplanning': 4, 'pm.scaled.roles': 4, 'pm.scaled.configs': 4, 'pm.scaled.backlog': 4, 'pm.scaled.epics': 4, 'pm.scaled.wsjf': 4, 'pm.scaled.budgets': 4, 'pm.scaled.stagegate': 4, 'pm.scaled.longlead': 4, 'pm.scaled.integration': 4, 'pm.scaled.hybridgov': 4, 'pm.scaled.options': 4, 'pm.scaled.less': 4, 'pm.scaled.descale': 4, 'pm.scaled.critique': 4 } },
  { id: 'pm.devops', subject: 'pm', track: 'agile', level: 2, title: { en: 'DevOps and delivery', nl: 'DevOps en levering' }, blurb: { en: 'The CI/CD pipeline and tests, DORA metrics used honestly, safe releases and rollback, and incidents in plain ITIL, with the Lean links.', nl: 'De CI/CD-pipeline en tests, DORA-metingen eerlijk gebruikt, veilig releasen en terugdraaien, en incidenten in gewone ITIL-taal, met de link naar Lean.' },
    topics: [
      { id: 'pipeline', title: { en: 'CI/CD pipeline and test automation', nl: 'CI/CD-pipeline en testautomatisering' }, levels: ['pm.devops.pipeline', 'pm.devops.tests', 'pm.devops.trunk', 'pm.devops.cdflow'] },
      { id: 'dora', title: { en: 'DORA metrics', nl: 'DORA-metingen' }, levels: ['pm.devops.fourkeys', 'pm.devops.measure', 'pm.devops.benchmark', 'pm.devops.metricsuse'] },
      { id: 'release', title: { en: 'Release and environment management', nl: 'Release- en omgevingsbeheer' }, levels: ['pm.devops.environments', 'pm.devops.flags', 'pm.devops.strategies', 'pm.devops.rollback'] },
      { id: 'itsm', title: { en: 'IT service management and incidents', nl: 'IT-servicemanagement en incidenten' }, levels: ['pm.devops.incident', 'pm.devops.sla', 'pm.devops.postmortem', 'pm.devops.leanops'] },
    ],
    lessons: ['pm.devops.pipeline', 'pm.devops.tests', 'pm.devops.trunk', 'pm.devops.cdflow', 'pm.devops.fourkeys', 'pm.devops.measure', 'pm.devops.benchmark', 'pm.devops.metricsuse', 'pm.devops.environments', 'pm.devops.flags', 'pm.devops.strategies', 'pm.devops.rollback', 'pm.devops.incident', 'pm.devops.sla', 'pm.devops.postmortem', 'pm.devops.leanops'],
    questions: { 'pm.devops.pipeline': 4, 'pm.devops.tests': 4, 'pm.devops.trunk': 4, 'pm.devops.cdflow': 4, 'pm.devops.fourkeys': 4, 'pm.devops.measure': 4, 'pm.devops.benchmark': 4, 'pm.devops.metricsuse': 4, 'pm.devops.environments': 4, 'pm.devops.flags': 4, 'pm.devops.strategies': 4, 'pm.devops.rollback': 4, 'pm.devops.incident': 4, 'pm.devops.sla': 4, 'pm.devops.postmortem': 4, 'pm.devops.leanops': 4 } },
  { id: 'pm.itproject', subject: 'pm', track: 'agile', level: 3, title: { en: 'Leading IT projects', nl: 'IT-projecten leiden' }, blurb: { en: 'Requirements with MoSCoW and an MVP, choosing a vendor and a SaaS contract, the ERP/MES go-live from data migration to hypercare, and from UAT to real use.', nl: 'Requirements met MoSCoW en een MVP, een leverancier en SaaS-contract kiezen, de ERP/MES-go-live van datamigratie tot hypercare, en van UAT tot echt gebruik.' },
    topics: [
      { id: 'scope', title: { en: 'Requirements and scope', nl: 'Requirements en scope' }, levels: ['pm.itproject.requirements', 'pm.itproject.mvp', 'pm.itproject.fitgap', 'pm.itproject.scopegov'] },
      { id: 'vendor', title: { en: 'Choosing a vendor, SaaS and contracts', nl: 'Leverancier, SaaS en contract kiezen' }, levels: ['pm.itproject.saas', 'pm.itproject.selection', 'pm.itproject.tco', 'pm.itproject.contract'] },
      { id: 'golive', title: { en: 'ERP/MES implementation: from migration to hypercare', nl: 'ERP/MES invoeren: van migratie tot hypercare' }, levels: ['pm.itproject.rollout', 'pm.itproject.migration', 'pm.itproject.cutover', 'pm.itproject.hypercare'] },
      { id: 'adoption', title: { en: 'Testing and adoption', nl: 'Testen en adoptie' }, levels: ['pm.itproject.uat', 'pm.itproject.defects', 'pm.itproject.roles', 'pm.itproject.change'] },
    ],
    lessons: ['pm.itproject.requirements', 'pm.itproject.mvp', 'pm.itproject.fitgap', 'pm.itproject.scopegov', 'pm.itproject.saas', 'pm.itproject.selection', 'pm.itproject.tco', 'pm.itproject.contract', 'pm.itproject.rollout', 'pm.itproject.migration', 'pm.itproject.cutover', 'pm.itproject.hypercare', 'pm.itproject.uat', 'pm.itproject.defects', 'pm.itproject.roles', 'pm.itproject.change'],
    questions: { 'pm.itproject.requirements': 4, 'pm.itproject.mvp': 4, 'pm.itproject.fitgap': 4, 'pm.itproject.scopegov': 4, 'pm.itproject.saas': 4, 'pm.itproject.selection': 4, 'pm.itproject.tco': 4, 'pm.itproject.contract': 4, 'pm.itproject.rollout': 4, 'pm.itproject.migration': 4, 'pm.itproject.cutover': 4, 'pm.itproject.hypercare': 4, 'pm.itproject.uat': 4, 'pm.itproject.defects': 4, 'pm.itproject.roles': 4, 'pm.itproject.change': 4 } },
  // Speaking (v19 pilot): the five modules of the design (2026-12-10-speaking-modules). Only speak.voice is open and only
  // its first topic is written; the other topics and modules are `coming`: listed on the map and on the module screen,
  // with comingTopics for what is still to be written. Their lessons will be added to `topics` one topic at a time.
  { id: 'speak.words', subject: 'speak', track: 'core', level: 1, coming: true, title: { en: 'What you say', nl: 'Wat je zegt' }, blurb: { en: 'Word choice and framing for assertiveness: short and clear, firm without being hard, no weakening words, disagreeing and giving feedback.', nl: 'Woordkeuze en formulering voor assertiviteit: kort en helder, stevig zonder hard te zijn, geen verzwakkende woorden, oneens zijn en feedback geven.' },
    comingTopics: [
      { id: 'short', title: { en: 'Short and clear', nl: 'Kort en helder' } },
      { id: 'assert', title: { en: 'Assertive without being hard', nl: 'Assertief zonder hard' } },
      { id: 'hedges', title: { en: 'Words that weaken your message', nl: 'Woorden die je boodschap verzwakken' } },
      { id: 'disagree', title: { en: 'Disagreeing and giving feedback', nl: 'Oneens zijn en feedback geven' } },
    ],
    topics: [], lessons: [], questions: {} },
  { id: 'speak.voice', subject: 'speak', track: 'core', level: 1, title: { en: 'How you say it: your voice as an instrument', nl: 'Hoe je het zegt: je stem als instrument' }, blurb: { en: 'Pace and the pause first, then pitch and melody, breath and warming up, volume and articulation. You record, look, listen back and try again, and compare with your own earlier takes. Your recordings never leave your phone.', nl: 'Eerst tempo en de pauze, dan toonhoogte en melodie, adem en warming-up, volume en articulatie. Je neemt op, kijkt, luistert terug en probeert opnieuw, en vergelijkt met je eigen eerdere opnames. Je opnames verlaten je telefoon niet.' },
    topics: [
      { id: 'pace', title: { en: 'Pace and the pause', nl: 'Tempo en de pauze' }, levels: ['speak.voice.pace', 'speak.voice.pause', 'speak.voice.chunk', 'speak.voice.silence'] },
      { id: 'pitch', title: { en: 'Pitch and melody', nl: 'Toonhoogte en melodie' }, levels: ['speak.voice.pitch', 'speak.voice.stress', 'speak.voice.endings', 'speak.voice.melody'] },
    ],
    comingTopics: [
      { id: 'breath', title: { en: 'Breath, support and warming up', nl: 'Adem, steun en warming-up' } },
      { id: 'clarity', title: { en: 'Volume, resonance and articulation', nl: 'Volume, klank en articulatie' } },
    ],
    lessons: ['speak.voice.pace', 'speak.voice.pause', 'speak.voice.chunk', 'speak.voice.silence', 'speak.voice.pitch', 'speak.voice.stress', 'speak.voice.endings', 'speak.voice.melody'],
    questions: { 'speak.voice.pace': 5, 'speak.voice.pause': 5, 'speak.voice.chunk': 5, 'speak.voice.silence': 5, 'speak.voice.pitch': 5, 'speak.voice.stress': 5, 'speak.voice.endings': 5, 'speak.voice.melody': 5 },
    parts: { 'speak.voice.pace': ['words', 'nerves', 'pause', 'measure', 'listen'], 'speak.voice.pause': ['swap', 'keypoint', 'read', 'free', 'compare'], 'speak.voice.chunk': ['groups', 'vary', 'wait', 'standup', 'example'], 'speak.voice.silence': ['silence', 'online', 'profile', 'answer', 'announce'], 'speak.voice.pitch': ['melody', 'comfort', 'flat', 'siren', 'listen'], 'speak.voice.stress': ['meaning', 'how', 'twice', 'bold', 'compare'], 'speak.voice.endings': ['fall', 'rise', 'five', 'standup', 'request'], 'speak.voice.melody': ['nerves', 'weight', 'dutch', 'two', 'profile'] } },
  { id: 'speak.structure', subject: 'speak', track: 'use', level: 2, coming: true, title: { en: 'Structures', nl: 'Structuren' }, blurb: { en: 'Answer first, explain simply, tell a story with a point and give a short talk: the structures behind a clear spoken message.', nl: 'Antwoord eerst, eenvoudig uitleggen, een verhaal met een punt en een korte presentatie: de structuren achter een helder gesproken boodschap.' },
    comingTopics: [
      { id: 'answer', title: { en: 'Answer first', nl: 'Antwoord eerst' } },
      { id: 'explain', title: { en: 'Explaining', nl: 'Uitleggen' } },
      { id: 'story', title: { en: 'Stories with a point', nl: 'Verhalen met een punt' } },
      { id: 'present', title: { en: 'A short talk', nl: 'Een korte presentatie' } },
    ],
    topics: [], lessons: [], questions: {} },
  { id: 'speak.talk', subject: 'speak', track: 'use', level: 2, coming: true, title: { en: 'Conversation and listening', nl: 'Gesprek en luisteren' }, blurb: { en: 'Listen actively, ask on, make contact and keep tension in a conversation useful.', nl: 'Actief luisteren, doorvragen, contact maken en spanning in een gesprek bruikbaar houden.' },
    comingTopics: [
      { id: 'listen', title: { en: 'Active listening', nl: 'Actief luisteren' } },
      { id: 'ask', title: { en: 'Asking on', nl: 'Doorvragen' } },
      { id: 'contact', title: { en: 'Making contact', nl: 'Contact maken' } },
      { id: 'tension', title: { en: 'Tension in a conversation', nl: 'Spanning in een gesprek' } },
    ],
    topics: [], lessons: [], questions: {} },
  { id: 'speak.pressure', subject: 'speak', track: 'pressure', level: 3, coming: true, title: { en: 'Under pressure', nl: 'Onder druk' }, blurb: { en: 'Nerves and calm, thinking fast, interruptions and hard questions, and defending your point.', nl: 'Zenuwen en kalmte, snel denken, onderbrekingen en lastige vragen, en je standpunt verdedigen.' },
    comingTopics: [
      { id: 'nerves', title: { en: 'Nerves and calm', nl: 'Zenuwen en kalmte' } },
      { id: 'quick', title: { en: 'Thinking fast', nl: 'Snel denken' } },
      { id: 'hard', title: { en: 'Interruptions and hard questions', nl: 'Onderbrekingen en lastige vragen' } },
      { id: 'defend', title: { en: 'Defending your point', nl: 'Je standpunt verdedigen' } },
    ],
    topics: [], lessons: [], questions: {} },
];

// Speaking pilot: a module with `coming: true` has no lessons yet (a place on the map, nothing to open);
// `comingTopics` lists the topics still to be written, four lessons each. A module is also unfinished
// while it has comingTopics: its lesson total counts those, so a half-written module earns no medal.
export const isComing = (meta) => !!(meta && meta.coming === true);
export const lessonTotal = (meta) => ((meta && meta.lessons) || []).length + 4 * ((meta && Array.isArray(meta.comingTopics)) ? meta.comingTopics.length : 0);
export const unfinished = (meta) => !!(meta && Array.isArray(meta.comingTopics) && meta.comingTopics.length);

export const subjectOf = (id) => String(id).split('.')[0];
export const moduleOf = (id) => String(id).split('#')[0].split('.').slice(0, 2).join('.');
export const lessonOf = (questionId) => String(questionId).split('#')[0];
export const metaOf = (moduleId) => MODULES.find((m) => m.id === moduleId) || null;
export const trackOf = (moduleId) => (metaOf(moduleId) || {}).track || null;

// Topic modules: meta.topics lists topics, each with exactly four lessons as
// levels 1–4 (Basis, Werkkennis, Gevorderd, Expert). Not to be confused with
// events[].topics in My real week, which holds module ids.
export const LEVELS = [1, 2, 3, 4];
export const topicsOf = (meta) => (meta && Array.isArray(meta.topics) ? meta.topics : null);

// Where a lesson sits in its topic module; null for non-topic modules and unknown ids.
export function placeOf(lessonId, modules = MODULES) {
  const meta = modules.find((m) => m.id === moduleOf(lessonId));
  for (const topic of topicsOf(meta) || []) {
    const i = (topic.levels || []).indexOf(lessonId);
    if (i >= 0) return { moduleId: meta.id, topicId: topic.id, topic, level: i + 1 };
  }
  return null;
}

// v17: fields group a subject's modules under one field film, the big picture
// above the modules ("a project from start to finish"). A subject with fields
// has every module in exactly one; `film`, when set, is the field's own id.
// Engineering's five fields (15 Nov: the plant zone became run and better; two fields have a film so far); each
// lists its modules by level, which is also the reading order of the map.
export const FIELDS = [
  { id: 'pm.field.lifecycle', subject: 'pm',
    title: { en: 'A project from start to finish', nl: 'Een project van begin tot eind' },
    blurb: { en: 'Approach, intake, measure, analyse, plan, run, land and close: the road every project walks, with formats and meetings as the toolbox for all phases.', nl: 'Aanpak, intake, meten, analyseren, plannen, uitvoeren, landen en afsluiten: de weg die elk project loopt, met werkvormen en overleggen als gereedschapskist voor alle fasen.' },
    modules: ['pm.approach', 'pm.intake', 'pm.measure', 'pm.analyse', 'pm.plan', 'pm.run', 'pm.land', 'pm.close', 'pm.formats'], film: 'pm.field.lifecycle' },
  { id: 'pm.field.people', subject: 'pm',
    title: { en: 'People and influence', nl: 'Mensen en invloed' },
    blurb: { en: 'When it is stuck, how you lead, negotiate, work outside your field and steer on performance.', nl: 'Als het vastloopt, hoe je leidt, onderhandelt, buiten je vak werkt en op prestaties stuurt.' },
    modules: ['pm.stuck', 'pm.lead', 'pm.negotiate', 'pm.outside', 'pm.perform'], film: 'pm.field.people' },
  { id: 'pm.field.portfolio', subject: 'pm',
    title: { en: 'Portfolio and consulting', nl: 'Portfolio en advies' },
    blurb: { en: 'Choosing which projects to do, and advising the people who pay for them.', nl: 'Kiezen welke projecten je doet, en adviseren wie ze betaalt.' },
    modules: ['pm.portfolio', 'pm.consult'], film: 'pm.field.portfolio' },
  { id: 'pm.field.it', subject: 'pm',
    title: { en: 'IT and agile', nl: 'IT en agile' },
    blurb: { en: 'Agile, scaling it, DevOps and the IT project from requirements to go-live.', nl: 'Agile, opschalen, DevOps en het IT-project van eisen tot go-live.' },
    modules: ['pm.agile', 'pm.scaled', 'pm.devops', 'pm.itproject'], film: 'pm.field.it' },
  { id: 'eng.field.run', subject: 'eng',
    title: { en: 'Keeping the plant running', nl: 'De fabriek draaiend houden' },
    blurb: { en: 'Flow, quality, maintenance and safety: keeping a plant making good parts, safely, shift after shift.', nl: 'Flow, kwaliteit, onderhoud en veiligheid: een fabriek die dag na dag goede producten maakt, veilig.' },
    modules: ['eng.flow', 'eng.quality', 'eng.maintenance', 'eng.safety'], film: 'eng.field.run' },
  { id: 'eng.field.better', subject: 'eng',
    title: { en: 'Making the plant better', nl: 'De fabriek beter maken' },
    blurb: { en: 'Problem solving, SPC, cost and reliability: finding what holds a plant back and making it better, for less.', nl: 'Probleemoplossen, SPC, kostprijs en betrouwbaarheid: vinden wat een fabriek tegenhoudt en haar beter maken, voor minder geld.' },
    modules: ['eng.improve', 'eng.spc', 'eng.cost', 'eng.reliability'], film: 'eng.field.better' },
  { id: 'eng.field.making', subject: 'eng',
    title: { en: 'Making things', nl: 'Dingen maken' },
    blurb: { en: 'Materials and strength, machining, process plants, drawings, welding and moulding: how a part or a product is designed, read and made.', nl: 'Materialen en sterkte, verspanen, procesfabrieken, tekeningen, lassen en spuitgieten: hoe een onderdeel of product wordt ontworpen, gelezen en gemaakt.' },
    modules: ['eng.mechanics', 'eng.machining', 'eng.process', 'eng.drawings', 'eng.joining', 'eng.moulding'], film: 'eng.field.making' },
  { id: 'eng.field.energy', subject: 'eng',
    title: { en: 'Energy and the grid', nl: 'Energie en het net' },
    blurb: { en: 'The grid and its transformers, switchgear and operations, up to planning the transition, with the pumps, heat and motors that use the energy in a plant.', nl: 'Het net met zijn transformatoren, schakelinstallaties en bedrijfsvoering, tot netplanning en energietransitie, met de pompen, warmte en motoren die de energie in een fabriek gebruiken.' },
    modules: ['eng.gridbasics', 'eng.switchgear', 'eng.transformers', 'eng.power', 'eng.fluids', 'eng.gridops', 'eng.gridplanning'], film: 'eng.field.energy' },
  { id: 'eng.field.digital', subject: 'eng',
    title: { en: 'Automation and IT', nl: 'Automatisering en IT' },
    blurb: { en: 'IT fundamentals, IT and OT on the shop floor, cybersecurity, lines and automation, and data for digital manufacturing.', nl: 'IT-fundamenten, IT en OT op de fabrieksvloer, cybersecurity, lijnen en automatisering, en data voor digitale productie.' },
    modules: ['eng.itbasics', 'eng.ot', 'eng.cyber', 'eng.lines', 'eng.industry40'], film: 'eng.field.digital' },
  { id: 'speak.field.speaking', subject: 'speak',
    title: { en: 'Speaking', nl: 'Spreken' },
    blurb: { en: 'What you say, how you say it, how you structure it and how you hold up under pressure.', nl: 'Wat je zegt, hoe je het zegt, hoe je het opbouwt en hoe je standhoudt onder druk.' },
    modules: ['speak.words', 'speak.voice', 'speak.structure', 'speak.talk', 'speak.pressure'] },
];
export const fieldOf = (moduleId, fields = FIELDS) => fields.find((f) => f.modules.includes(moduleId)) || null;

// One module file per language; rejects when the file can't be loaded. A
// browser remembers a failed import, so a retry asks for a fresh URL.
export async function loadModule(subject, moduleId, lang, attempt = 0) {
  // A module that is only a place on the map (Speaking pilot) has no file: an empty one, so nothing breaks on it.
  if (isComing(metaOf(moduleId))) return { lessons: [] };
  const slug = String(moduleId).split('.')[1];
  const mod = await import(`./${subject}/${slug}.${lang === 'en' ? 'en' : 'nl'}.js${attempt ? `?retry=${attempt}` : ''}`);
  return normaliseModule(mod.default);
}

// Micro lessons (design 1.4): a split lesson also gets the flat fields the older readers
// expect (teach, example, pictures with `after`), derived from its parts. A module
// without split lessons comes back as it is (the same object).
export function normaliseModule(mod) {
  if (!mod || !Array.isArray(mod.lessons) || !mod.lessons.some((l) => l && Array.isArray(l.parts))) return mod;
  return { ...mod, lessons: mod.lessons.map(flatLesson) };
}

// The part ids of a split lesson from the index (meta.parts, next to `questions`), in
// order, or null for a lesson that is not split. The course home draws "3/6" from this
// without loading a lesson body.
export const partsOf = (meta, lessonId) => partIdsOf(meta, lessonId);
export const isSplit = (meta, lessonId) => partIdsOf(meta, lessonId) !== null;

// v17 Task 19: the level openers of a subject, { '<moduleId>/<topicId>': { 2|3|4: { nl, en } } }.
// One file per subject, loaded when a lesson at level 2 to 4 opens or the module screen needs it.
// v18 G1: the pictures of a module, { [pictureId]: { kind, ... } }. Loaded only for
// a lesson that lists pictures; the file is named after the module.
export async function loadPictures(moduleId, attempt = 0) {
  const mod = await import(`./pictures/${moduleId}.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

export async function loadOpeners(subject, attempt = 0) {
  if (!SUBJECTS.includes(subject)) throw new Error(`no openers for ${subject}`);
  const mod = await import(`./openers.${subject}.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

// Film cleanup (10 Dec): the text introductions of the modules without an intro film,
// { '<moduleId>': { nl: [paragraph, ...], en: [...] } }. One file, loaded when a module screen opens.
export async function loadIntroTexts(attempt = 0) {
  const mod = await import(`./introtext.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

// v18 T1: the practice-test bank and blueprint of a module (design 3.2). One file per
// module and language, banks/<moduleId>.<lang>.js, and one blueprint per module.
// Resolves null when the module has no bank (it is not in BANKS; the banks arrive
// module by module). For a module with a bank a failed load throws, like loadModule,
// so a practice test never quietly runs without its bank; retry with attempt + 1.
export { BANKS };
export const hasBank = (moduleId) => BANKS.includes(moduleId);

export async function loadBank(moduleId, lang, attempt = 0) {
  if (!hasBank(moduleId)) return null;
  const mod = await import(`./banks/${moduleId}.${lang === 'en' ? 'en' : 'nl'}.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

export async function loadBlueprint(moduleId, attempt = 0) {
  if (!hasBank(moduleId)) return null;
  const mod = await import(`./banks/${moduleId}.blueprint.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

// The full id of a bank item, <lessonId>#b<n>: lessonOf and moduleOf work on it, and
// questionById (recall only, #r<n>) never finds it, so a bank item cannot land in the
// review pile. isBankQuestion tells the two apart where answers are recorded.
export const bankQuestionId = (item) => `${item.source.lesson}#${item.id}`;
export const isBankQuestion = (questionId) => /#b[1-9]\d*$/.test(String(questionId));
