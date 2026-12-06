// v17: the Projects map; D2 (DMAIC road, docs/superpowers/plans/2026-11-21-dmaic-proposal.md 1.2):
// the project is a road through the DMAIC phases. The lifecycle field takes two rows that read like
// text: row 1 Start (Aanpak), D (Intake), M (Meten) and A (Analyseren); row 2 I (Plannen,
// Uitvoeren), C (Landen, Afsluiten) and, apart from the road, Werkvormen en overleggen as the
// toolbox for all phases (Q2 A). A labelled band sits over each phase (`phases`); on the phone
// each place carries the phase letter instead. The office (portfolio) sits above, the team room
// (people) below and the workshop (IT) at the bottom. Plain data: the drawer is
// src/ui/subjectmap.js, the rules are checkMap in validate.js.
// Coordinates are view units (640 x 693); every place is at least 44 px wide and high at 390 px
// (72.2 units). `draw` names an object mapSvg knows. Aanpak en gereedschap is 110 wide for the
// film kit's label fit; the lifecycle places are 104 high (two lines of label).

// The place of Meten (D3a) is filled; Analyseren stays a free slot on row 1 until its module exists
// (D3b: checkMap demands that every place is a module). A D3b agent adds, with its lessons:
//   places: { module: 'pm.analyse', ...SLOTS['pm.analyse'], draw: 'board' }
//   phases: { id: 'analyse', label: { en: 'Analyse', nl: 'Analyse' }, letter: 'A', modules: ['pm.analyse'] }
//     between measure and improve
//   routes: ['pm.measure', 'pm.analyse'] right after ['pm.intake', 'pm.measure']
//   phone: the { slot } item in the lifecycle rows becomes ['pm.analyse', 'board'], and the
//     phone routes gain ['pm.analyse', 'pm.plan'] (row 2)
//   the lifecycle field in index.js: the module after pm.measure, before pm.plan
export const SLOTS = {
  'pm.measure': { x: 246, y: 161, w: 96, h: 104 },
  'pm.analyse': { x: 354, y: 161, w: 96, h: 104 },
};

const zone = (y, h, x = 8, w = 624) => `M${x + 14} ${y} H${x + w - 14} Q${x + w} ${y} ${x + w} ${y + 14} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} V${y + 14} Q${x} ${y} ${x + 14} ${y} Z`;

// The phases in road order. The labels are the English phase names in both languages, as the
// lessons name them (proposal 1.2); Start has no letter.
const PHASES = [
  { id: 'start', label: { en: 'Start', nl: 'Start' }, letter: '', modules: ['pm.approach'] },
  { id: 'define', label: { en: 'Define', nl: 'Define' }, letter: 'D', modules: ['pm.intake'] },
  { id: 'measure', label: { en: 'Measure', nl: 'Measure' }, letter: 'M', modules: ['pm.measure'] },
  { id: 'improve', label: { en: 'Improve', nl: 'Improve' }, letter: 'I', modules: ['pm.plan', 'pm.run'] },
  { id: 'control', label: { en: 'Control', nl: 'Control' }, letter: 'C', modules: ['pm.land', 'pm.close'] },
];
// Off the road, for every phase: the same words as the module screen's pill (i18n phaseAll).
const TOOLBOX = { label: { en: 'All phases', nl: 'Alle fasen' }, modules: ['pm.formats'] };

const WIDE = {
  subject: 'pm',
  view: { w: 640, h: 693 },
  zones: [
    { field: 'pm.field.portfolio', label: { en: 'Portfolio and consulting', nl: 'Portfolio en advies' },
      path: 'M94 4 H546 Q560 4 560 18 V97 Q560 111 546 111 H94 Q80 111 80 97 V18 Q80 4 94 4 Z' },
    { field: 'pm.field.lifecycle', label: { en: 'A project from start to finish', nl: 'Een project van begin tot eind' },
      path: zone(117, 282) },
    { field: 'pm.field.people', label: { en: 'People and influence', nl: 'Mensen en invloed' },
      path: zone(405, 154) },
    { field: 'pm.field.it', label: { en: 'IT and agile', nl: 'IT en agile' },
      path: zone(565, 119) },
  ],
  places: [
    { module: 'pm.portfolio', x: 100, y: 24, w: 220, h: 79, draw: 'board' },
    { module: 'pm.consult', x: 320, y: 24, w: 220, h: 79, draw: 'contract' },
    { module: 'pm.approach', x: 16, y: 161, w: 110, h: 104, draw: 'road-stop' },
    { module: 'pm.intake', x: 138, y: 161, w: 96, h: 104, draw: 'gate' },
    { module: 'pm.measure', ...SLOTS['pm.measure'], draw: 'dashboard' },
    { module: 'pm.plan', x: 16, y: 291, w: 96, h: 104, draw: 'board' },
    { module: 'pm.run', x: 120, y: 291, w: 96, h: 104, draw: 'dashboard' },
    { module: 'pm.land', x: 228, y: 291, w: 96, h: 104, draw: 'road-stop' },
    { module: 'pm.close', x: 332, y: 291, w: 96, h: 104, draw: 'contract' },
    { module: 'pm.formats', x: 470, y: 291, w: 146, h: 104, draw: 'whiteboard' },
    { module: 'pm.stuck', x: 12, y: 425, w: 116, h: 130, draw: 'road-stop' },
    { module: 'pm.lead', x: 136, y: 425, w: 116, h: 130, draw: 'whiteboard' },
    { module: 'pm.negotiate', x: 260, y: 425, w: 116, h: 130, draw: 'handshake' },
    { module: 'pm.outside', x: 384, y: 425, w: 116, h: 130, draw: 'desk' },
    { module: 'pm.perform', x: 508, y: 425, w: 116, h: 130, draw: 'dashboard' },
    { module: 'pm.agile', x: 12, y: 585, w: 148, h: 96, draw: 'whiteboard' },
    { module: 'pm.scaled', x: 168, y: 585, w: 148, h: 96, draw: 'board' },
    { module: 'pm.devops', x: 324, y: 585, w: 148, h: 96, draw: 'server' },
    { module: 'pm.itproject', x: 480, y: 585, w: 148, h: 96, draw: 'desk' },
  ],
  // Each row is its own stretch of road, ended by an arrow; row 2 carries on from row 1, the way
  // text does. roadOrder reads the road from these legs in order.
  routes: [['pm.approach', 'pm.intake'], ['pm.intake', 'pm.measure'], ['pm.plan', 'pm.run'], ['pm.run', 'pm.land'], ['pm.land', 'pm.close']],
  phases: PHASES,
  toolbox: TOOLBOX,
  slots: SLOTS,
};

import { phoneLayout } from './layout.js';

const PHONE = phoneLayout([
  { field: 'pm.field.portfolio', label: WIDE.zones[0].label, rows: [
    { cols: 2, h: 54, items: [['pm.portfolio', 'board'], ['pm.consult', 'contract']] }] },
  { field: 'pm.field.lifecycle', label: WIDE.zones[1].label, rows: [
    { cols: 3, h: 54, items: [['pm.approach', 'road-stop'], ['pm.intake', 'gate'], ['pm.measure', 'dashboard']] },
    { cols: 3, h: 54, items: [{ slot: 'pm.analyse' }, ['pm.plan', 'board'], ['pm.run', 'dashboard']] },
    { cols: 3, h: 54, items: [['pm.land', 'road-stop'], ['pm.close', 'contract'], ['pm.formats', 'whiteboard']] }] },
  { field: 'pm.field.people', label: WIDE.zones[2].label, rows: [
    { cols: 3, h: 65, items: [['pm.stuck', 'road-stop'], ['pm.lead', 'whiteboard'], ['pm.negotiate', 'handshake']] },
    { cols: 2, h: 54, items: [['pm.outside', 'desk'], ['pm.perform', 'dashboard']] }] },
  { field: 'pm.field.it', label: WIDE.zones[3].label, rows: [
    { cols: 2, h: 54, items: [['pm.agile', 'whiteboard'], ['pm.scaled', 'board']] },
    { cols: 2, h: 54, items: [['pm.devops', 'server'], ['pm.itproject', 'desk']] }] },
]);
// Each row of the lifecycle is its own stretch of road, ended by an arrow; the
// next row carries on from it, the way text does. The phone shows the phase as a
// letter on each place instead of a band.
PHONE.routes = [['pm.approach', 'pm.intake'], ['pm.intake', 'pm.measure'], ['pm.plan', 'pm.run'], ['pm.land', 'pm.close']];
PHONE.phases = PHASES;
PHONE.toolbox = TOOLBOX;

export default { ...WIDE, phone: PHONE };
