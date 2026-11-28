// Pictures of the Scaling module (v18 G1), topics safe and portfolio. Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). The running example is Maasveld Netbeheer, programme Digitaal Net.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.scaled.why: the train Digitaal Net and one PI of ten weeks
  'pm.scaled.why.train': {
    kind: 'tree',
    root: {
      label: L('Digitaal Net train', 'Trein Digitaal Net'),
      children: [
        { label: L('8 teams of 8 people', '8 teams van 8 mensen'), children: [{ label: L('Product Owner', 'Product Owner') }, { label: L('Scrum Master', 'Scrum Master') }] },
        { label: L('Product Management', 'Product Management') },
        { label: L('Release Train Engineer', 'Release Train Engineer') },
        { label: L('System Architect', 'System Architect') },
        { label: L('Business Owners', 'Business Owners') },
      ],
    },
  },
  'pm.scaled.why.pi': {
    kind: 'timeline',
    events: [
      { at: L('Weeks 1-2', 'Weken 1-2'), label: L('Iteration 1', 'Iteratie 1') },
      { at: L('Weeks 3-4', 'Weken 3-4'), label: L('Iteration 2', 'Iteratie 2') },
      { at: L('Weeks 5-6', 'Weken 5-6'), label: L('Iteration 3', 'Iteratie 3') },
      { at: L('Weeks 7-8', 'Weken 7-8'), label: L('Iteration 4', 'Iteratie 4') },
      { at: L('Weeks 9-10', 'Weken 9-10'), label: L('IP iteration', 'IP-iteratie') },
    ],
  },
  // pm.scaled.piplanning: the ART Planning Board, the chain of the capacity check
  'pm.scaled.piplanning.board': {
    kind: 'grid',
    cols: [L('Iteration 1', 'Iteratie 1'), L('Iteration 2', 'Iteratie 2'), L('Iteration 3', 'Iteratie 3'), L('Iteration 4', 'Iteratie 4')],
    rows: [L('Substation Data', 'Stationsdata'), L('Interfaces', 'Koppelvlakken'), L('Connection Portal', 'Aansluitportaal')],
    cells: [
      [L('Load data intake', 'Belastingdata inlezen'), L('Load data validation', 'Belastingdata valideren'), L('Load data validation', 'Belastingdata valideren'), L('Report for the regulator', 'Rapportage toezichthouder')],
      [L('Grid-model link', 'Koppeling netmodel'), L('Capacity API', 'Capaciteit-API'), L('Capacity API', 'Capaciteit-API'), L('Work-management link', 'Koppeling werkbeheer')],
      [L('Capacity-check screen', 'Scherm capaciteitscheck'), L('Follow application status', 'Aanvraagstatus volgen'), L('Follow application status', 'Aanvraagstatus volgen'), L('Capacity check for an address', 'Capaciteitscheck op adres')],
    ],
    tone: [[0, 0, 0, 0], [0, 2, 2, 0], [0, 0, 0, 3]],
  },
  // pm.scaled.roles: who decides what, and the PI rhythm
  'pm.scaled.roles.decides': {
    kind: 'table',
    head: [L('What', 'Wat'), L('Who decides', 'Wie beslist')],
    rows: [
      [L('Order of features', 'Volgorde van features'), L('Product Management', 'Product Management')],
      [L('Order of stories', 'Volgorde van stories'), L('Product Owner', 'Product Owner')],
      [L('How it is built', 'Hoe er gebouwd wordt'), L('The team', 'Het team')],
      [L('Value of an objective', 'Waarde van een objective'), L('Business Owners', 'Business Owners')],
      [L('Removing obstacles', 'Obstakels wegnemen'), L('Release Train Engineer', 'Release Train Engineer')],
    ],
  },
  'pm.scaled.roles.cycle': {
    kind: 'cycle',
    steps: [L('PI Planning', 'PI Planning'), L('Iterations with System Demo', 'Iteraties met System Demo'), L('Inspect and Adapt', 'Inspect and Adapt')],
  },
  // pm.scaled.configs: the four configurations as a ladder
  'pm.scaled.configs.ladder': {
    kind: 'table',
    head: [L('Configuration', 'Configuratie'), L('Layer', 'Laag'), L('Problem', 'Probleem')],
    rows: [
      [L('Essential SAFe', 'Essential SAFe'), L('The train with its roles, PI Planning and fixed events', 'De trein met zijn rollen, PI Planning en vaste events'), L('Teams on one product do not move in step', 'Teams op één product lopen niet in de pas')],
      [L('Large Solution SAFe', 'Large Solution SAFe'), L('Solution Train: several trains and suppliers', 'Solution Train: meerdere treinen en leveranciers'), L('One system is too big for one train', 'Één systeem is te groot voor één trein')],
      [L('Portfolio SAFe', 'Portfolio SAFe'), L('The portfolio layer with funding per value stream', 'De portfoliolaag met financiering per waardestroom'), L('Money and strategy run per project and per year', 'Geld en strategie lopen per project en per jaar')],
      [L('Full SAFe', 'Full SAFe'), L('All layers together', 'Alle lagen samen'), L('Fits when the system and the portfolio are both big', 'Past als het systeem en het portfolio allebei groot zijn')],
    ],
  },
  // pm.scaled.backlog: the ladder and the two routes from idea to work
  'pm.scaled.backlog.ladder': {
    kind: 'tree',
    root: {
      label: L('Epic (Epic Owner): Connecting in weeks, not months', 'Epic (Epic Owner): Aansluiten in weken, niet in maanden'),
      children: [{
        label: L('Feature (Product Management): Capacity check for an address', 'Feature (Product Management): Capaciteitscheck op adres'),
        children: [{ label: L('Story (Product Owner): Applicant sees capacity at their address', 'Story (Product Owner): Aanvrager ziet capaciteit bij zijn adres') }],
      }],
    },
  },
  'pm.scaled.backlog.routes': {
    kind: 'timeline',
    events: [
      { at: L('Month 0', 'Maand 0'), label: L('The idea comes in', 'Het idee komt binnen') },
      { at: L('Month 2', 'Maand 2'), label: L('PI Planning', 'PI Planning') },
      { at: L('Month 10', 'Maand 10'), label: L('Annual round', 'Jaarronde') },
      { at: L('Month 13', 'Maand 13'), label: L('The team is put together', 'Het team is samengesteld') },
    ],
  },
  // pm.scaled.wsjf: four features scored
  'pm.scaled.wsjf.scores': {
    kind: 'table',
    head: [L('Feature', 'Feature'), L('Cost of delay', 'Kosten van uitstel'), L('Size', 'Grootte'), L('WSJF', 'WSJF')],
    rows: [
      [L('Follow application status', 'Aanvraagstatus volgen'), L('11', '11'), L('1', '1'), L('11', '11')],
      [L('Report for the regulator', 'Rapportage toezichthouder'), L('21', '21'), L('3', '3'), L('7', '7')],
      [L('Capacity check for an address', 'Capaciteitscheck op adres'), L('18', '18'), L('8', '8'), L('2.3', '2,3')],
      [L('Substation data in the platform', 'Stationsdata in het platform'), L('15', '15'), L('13', '13'), L('1.2', '1,2')],
    ],
  },
  // pm.scaled.epics: the Portfolio Kanban
  'pm.scaled.epics.kanban': {
    kind: 'flow',
    steps: [
      L('Funnel', 'Funnel'), L('Reviewing', 'Reviewing'), L('Analyzing', 'Analyzing'), L('Portfolio Backlog', 'Portfolio Backlog'),
      { label: L('Implementing', 'Implementing'), note: L('MVP and Persevere', 'MVP en Persevere') },
      L('Done', 'Done'),
    ],
  },
  // pm.scaled.budgets: the four guardrails with an example at Digitaal Net
  'pm.scaled.budgets.guardrails': {
    kind: 'table',
    head: [L('Guardrail', 'Guardrail'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Investment horizons', 'Investeringshorizons'), L('improving, renewing and exploring', 'verbeteren, vernieuwen en verkennen')],
      [L('Capacity allocation', 'Capaciteitsverdeling'), L('55% features, 25% enablers and 20% maintenance and faults', '55% features, 25% enablers en 20% onderhoud en storingen')],
      [L('Threshold for large initiatives', 'Drempel voor grote initiatieven'), L('Above 500,000 euros or more than two PIs', 'Boven 500.000 euro of meer dan twee PI’s')],
      [L('Business Owner engagement', 'Betrokkenheid Business Owners'), L('Marloes, Kees and Anouk are at PI Planning and the demos every PI', 'Marloes, Kees en Anouk zijn elke PI bij PI Planning en de demo’s')],
    ],
  },
};
