// Pictures of the Run module (v18 G2, in the pm.run pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Eight static structures: two tables of
// definitions, a tree of reserves, two flows of steps, a cascade of tolerances and
// two escalation ladders. The films of pm.run stay as they are; nothing is replaced.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.run.status: the three colours of a RAG status and what each means
  'pm.run.status.rag': {
    kind: 'table',
    head: [L('Colour', 'Kleur'), L('What it means', 'Wat het betekent')],
    rows: [
      [L('Green', 'Groen'), L('on track for the next milestone', 'op koers voor de volgende mijlpaal')],
      [L('Amber', 'Oranje'), L('at risk, but the team can recover with its own actions', 'risico, maar het team kan het met eigen acties herstellen')],
      [L('Red', 'Rood'), L('will miss unless the steering group acts', 'we halen het niet tenzij de stuurgroep ingrijpt')],
    ],
  },

  // pm.run.earned: the two indices, what they divide and what below 1 says
  'pm.run.earned.indices': {
    kind: 'table',
    head: [L('Index', 'Index'), L('EV divided by', 'EV gedeeld door')],
    rows: [
      [L('SPI', 'SPI'), [L('PV', 'PV'), L('below 1 you are behind schedule', 'onder 1 loop je achter op schema')]],
      [L('CPI', 'CPI'), [L('AC', 'AC'), L('below 1 the work costs more than budgeted', 'onder 1 kost het werk meer dan begroot')]],
    ],
  },

  // pm.run.exception: tolerances cascade from management to the work package
  'pm.run.exception.cascade': {
    kind: 'flow',
    steps: [
      { label: L('Management above the project', 'Het management boven het project'), note: L('project tolerance', 'projecttolerantie') },
      { label: L('Steering group', 'Stuurgroep'), note: L('a tolerance per stage', 'per fase een tolerantie') },
      { label: L('Project manager', 'Projectleider'), note: L('a smaller one per work package', 'per werkpakket een kleinere') },
    ],
  },

  // pm.run.change: the five steps of change control
  'pm.run.change.steps': {
    kind: 'flow',
    steps: [
      L('Capture', 'Vastleggen'),
      L('Analyse the impact', 'De impact analyseren'),
      L('Decide', 'Beslissen'),
      L('Implement', 'Uitvoeren'),
      L('Communicate', 'Communiceren'),
    ],
  },

  // pm.run.replan: the two reserves, what each is for, where it sits and who decides
  'pm.run.replan.reserves': {
    kind: 'tree',
    root: {
      label: L('two reserves', 'twee reserves'),
      children: [
        { label: L('Contingency reserve', 'Risicoreserve'), children: [
          { label: L('known risks that may not happen', 'bekende risico’s die misschien niet gebeuren') },
          { label: L('inside the cost baseline', 'in de kostenbasislijn') },
          { label: L('managed by the project manager', 'beheerd door de projectleider') },
        ] },
        { label: L('Management reserve', 'Managementreserve'), children: [
          { label: L('what nobody saw coming', 'wat niemand zag aankomen') },
          { label: L('outside the cost baseline', 'buiten de kostenbasislijn') },
          { label: L('the sponsor decides on it', 'de sponsor beslist erover') },
        ] },
      ],
    },
  },

  // pm.run.rhythm: the three meetings of a project
  'pm.run.rhythm.three': {
    kind: 'table',
    head: [L('Meeting', 'Overleg'), L('Minutes', 'Minuten')],
    rows: [
      [L('Stand-up', 'Stand-up'), [L('15 minutes', '15 minuten'), L('two or three times a week', 'twee of drie keer per week')]],
      [L('Weekly team meeting', 'Wekelijks teamoverleg'), [L('45 to 60 minutes', '45 tot 60 minuten'), L('progress, blockers, decisions needed', 'voortgang, blokkades, benodigde besluiten')]],
      [L('Steering group', 'Stuurgroep'), [L('60 to 90 minutes', '60 tot 90 minuten'), L('every four to six weeks', 'elke vier tot zes weken')]],
    ],
  },

  // pm.run.tiers: the three tiers an issue climbs
  'pm.run.tiers.escalation': {
    kind: 'flow',
    steps: [
      { label: L('Tier 1', 'Tier 1'), note: L('a workstream’s stand-up', 'de stand-up van een werkstroom') },
      { label: L('Tier 2', 'Tier 2'), note: L('the project manager’s meeting with the workstream leads', 'het overleg van de projectleider met de werkstroomleiders') },
      { label: L('Tier 3', 'Tier 3'), note: L('the sponsor or steering group', 'de sponsor of stuurgroep') },
    ],
  },

  // pm.run.multiparty: the escalation matrix between two companies
  'pm.run.multiparty.matrix': {
    kind: 'flow',
    steps: [
      { label: L('Project manager with project manager', 'Projectleider met projectleider'), note: L('five working days', 'vijf werkdagen') },
      { label: L('Account manager with sponsor', 'Accountmanager met sponsor') },
      { label: L('Director with director', 'Directeur met directeur') },
    ],
  },
};
