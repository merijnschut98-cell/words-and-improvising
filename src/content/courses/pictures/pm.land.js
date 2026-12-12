// Pictures of the Land module (v18 G2, in the pm.land pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Ten static structures: four outlines, six
// short flows. Wording and conversation lessons (communication) stay text;
// nothing here replaces a film.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.land.standardwork: the three elements of standardised work
  'pm.land.standardwork.elements': {
    kind: 'tree',
    root: {
      label: L('Standardised work', 'Standaardwerk'),
      children: [
        { label: L('takt time', 'takttijd') },
        { label: L('work sequence', 'werkvolgorde') },
        { label: L('standard work-in-process', 'standaard onderhanden werk') },
      ],
    },
  },
  // pm.land.skills: the ILUO scale, from learning to teaching
  'pm.land.skills.iluo': {
    kind: 'flow',
    steps: [
      { label: L('I', 'I'), note: L('in training, only under supervision', 'in opleiding, alleen onder begeleiding') },
      { label: L('L', 'L'), note: L('does it alone to the standard', 'doet het zelfstandig volgens de standaard') },
      { label: L('U', 'U'), note: L('also meets the standard time and solves normal problems', 'haalt ook de standaardtijd en lost gewone problemen op') },
      { label: L('O', 'O'), note: L('can teach it to others', 'kan het anderen leren') },
    ],
  },
  // pm.land.change: the five ADKAR steps of one person
  'pm.land.change.adkar': {
    kind: 'flow',
    steps: [
      { label: L('Awareness', 'Awareness'), note: L('I know it changes', 'ik weet dat het verandert') },
      { label: L('Desire', 'Desire'), note: L('I want to', 'ik wil het') },
      { label: L('Knowledge', 'Knowledge'), note: L('I know how', 'ik weet hoe') },
      { label: L('Ability', 'Ability'), note: L('I can do it in practice', 'ik kan het in de praktijk') },
      { label: L('Reinforcement', 'Reinforcement'), note: L('it keeps being rewarded', 'het blijft beloond worden') },
    ],
  },
  // pm.land.resistance: three forms of resistance, each with how it shows
  'pm.land.resistance.forms': {
    kind: 'tree',
    root: {
      label: L('Resistance', 'Weerstand'),
      children: [
        { label: L('Open resistance', 'Open weerstand'), children: [{ label: L('arguments, anger', 'argumenten, boosheid') }] },
        { label: L('Passive resistance', 'Passieve weerstand'), children: [{ label: L('yes in the meeting, nothing after', 'ja in het overleg, daarna niks') }] },
        { label: L('Hidden resistance', 'Verborgen weerstand'), children: [{ label: L('the old spreadsheet kept alive', 'de oude spreadsheet stiekem bijhouden') }] },
      ],
    },
  },
  // pm.land.handover: the owner takes over in three steps
  'pm.land.handover.steps': {
    kind: 'flow',
    steps: [
      { label: L('First the owner watches you run it', 'Eerst kijkt de eigenaar hoe jij het doet') },
      { label: L('Then the owner runs it while you sit beside them', 'Dan doet de eigenaar het terwijl jij ernaast zit') },
      { label: L('Then they run it alone', 'Dan doet hij het alleen'), note: L('you only hear about it', 'en hoor jij er alleen nog over') },
    ],
  },
  // pm.land.lsw: Mann's four elements of a lean management system
  'pm.land.lsw.mann': {
    kind: 'tree',
    root: {
      label: L('lean management system', 'Lean-managementsysteem'),
      children: [
        { label: L('leader standard work', 'leiderstandaardwerk') },
        { label: L('visual controls', 'visuele sturing') },
        { label: L('daily accountability', 'dagelijkse verantwoording') },
        { label: L('leadership discipline', 'leiderschapsdiscipline') },
      ],
    },
  },
  // pm.land.tiered: the three tiers and who sits in each
  'pm.land.tiered.tiers': {
    kind: 'flow',
    steps: [
      { label: L('Tier 1', 'Tier 1'), note: L('the team at its board at the start of the shift', 'het team bij zijn bord aan het begin van de dienst') },
      { label: L('Tier 2', 'Tier 2'), note: L('the team leaders with their supervisor', 'de teamleiders met hun afdelingsleider') },
      { label: L('Tier 3', 'Tier 3'), note: L('the supervisors with the plant manager', 'de afdelingsleiders met de plantmanager') },
    ],
  },
  // pm.land.savings: hard savings against the two soft kinds
  'pm.land.savings.kinds': {
    kind: 'tree',
    root: {
      label: L('Savings', 'Besparingen'),
      children: [
        { label: L('Hard savings', 'Harde besparing'), children: [{ label: L('in the profit and loss account', 'in de winst-en-verliesrekening') }] },
        { label: L('Soft savings', 'Zachte besparing'), children: [{ label: L('Cost avoidance', 'Vermeden kosten') }, { label: L('Freed capacity', 'Vrijgespeelde capaciteit') }] },
      ],
    },
  },
  // pm.land.benefits: output, outcome, benefit, each with its example
  'pm.land.benefits.chain': {
    kind: 'flow',
    steps: [
      { label: L('Output', 'Output'), note: L('a standard, a board, a training', 'een standaard, een bord, een training') },
      { label: L('Outcome', 'Uitkomst'), note: L('people work differently', 'mensen werken anders') },
      { label: L('Benefit', 'Baat'), note: L('the measurable improvement', 'de meetbare verbetering') },
    ],
  },
  // pm.land.hansei: the four questions of the after-action review
  'pm.land.hansei.review': {
    kind: 'flow',
    steps: [
      L('What was supposed to happen?', 'Wat moest er gebeuren?'),
      L('What actually happened?', 'Wat gebeurde er echt?'),
      L('Why was there a difference?', 'Waarom was er verschil?'),
      L('What do we keep and what do we do differently?', 'Wat houden we vast en wat doen we anders?'),
    ],
  },
};
