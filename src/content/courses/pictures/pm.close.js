// Pictures of the Close module (v18 G2, in the pm.close pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Eight static structures: a table of the run chart
// rules, a flow of the difference-in-differences steps, a table of retention rules, a
// tree of what to do with an open risk, a flow of the five retrospective phases, a table
// of a sign-off page, the pyramid of a closing report and the NPS table. The film
// of pm.close.results stays as it is; nothing is replaced.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.close.runchart: the three rules that rarely happen by chance
  'pm.close.runchart.rules': {
    kind: 'table',
    head: [L('Rule', 'Regel'), L('Points', 'Punten')],
    rows: [
      [L('Shift', 'Verschuiving'), L('six or more points in a row on the same side of the median', 'zes of meer punten op rij aan dezelfde kant van de mediaan')],
      [L('Trend', 'Trend'), L('five or more points in a row that all rise or all fall', 'vijf of meer punten op rij die allemaal stijgen of allemaal dalen')],
      [L('Astronomical point', 'Uitschieter'), L('a point so clearly different that everyone looking at the chart agrees', 'een punt dat zo duidelijk afwijkt dat iedereen die naar de grafiek kijkt het ermee eens is')],
    ],
  },

  // pm.close.attribution: the three steps of difference-in-differences
  'pm.close.attribution.did': {
    kind: 'flow',
    steps: [
      { label: L('the change on your line', 'de verandering op jouw lijn') },
      { label: L('the change on a comparable line without the project', 'de verandering op een vergelijkbare lijn zonder project') },
      { label: L('the difference between the two', 'het verschil tussen die twee'), note: L('your estimated effect', 'je geschatte effect') },
    ],
  },

  // pm.close.acceptance: the one page of a sign-off meeting
  'pm.close.acceptance.page': {
    kind: 'table',
    head: [L('Criterion', 'Criterium'), L('Evidence', 'Bewijs')],
    rows: [
      [L('on-time delivery', 'leverbetrouwbaarheid'), [L('91 to 94% for nine weeks', '91 tot 94% gedurende negen weken'), L('met', 'gehaald')]],
      [L('planning manager chairs', 'planningsmanager zit voor'), [L('since week 7', 'sinds week 7'), L('met', 'gehaald')]],
      [L('model documented', 'model gedocumenteerd'), [L('not yet explained to the second planner', 'nog niet uitgelegd aan de tweede planner'), L('partly met', 'deels gehaald')]],
    ],
  },

  // pm.close.closeout: how long records are kept
  'pm.close.closeout.retention': {
    kind: 'table',
    head: [L('Records', 'Stukken'), L('Retention period', 'Bewaartermijn')],
    rows: [
      [L('financial records such as invoices', 'Financiële stukken zoals facturen'), L('seven years', 'zeven jaar')],
      [L('Personal data', 'Persoonsgegevens'), [L('delete or anonymise', 'verwijder je of maak je anoniem'), L('the totals you keep', 'de opgetelde cijfers bewaar je')]],
    ],
  },

  // pm.close.registers: the three ways out for an open risk
  'pm.close.registers.risk': {
    kind: 'tree',
    root: {
      label: L('every open risk', 'elk open risico'),
      children: [
        { label: L('does it lapse', 'vervalt het') },
        { label: L('does it become an item on the open points list', 'wordt het een punt op de openpuntenlijst') },
        { label: L('does it go to the line’s risk register, with an owner', 'gaat het naar het risicoregister van de lijn, met een eigenaar') },
      ],
    },
  },

  // pm.close.formats: the five phases and their minutes in a 90-minute retrospective
  'pm.close.formats.phases': {
    kind: 'flow',
    steps: [
      { label: L('set the stage', 'de toon zetten'), note: L('10', '10') },
      { label: L('gather data', 'gegevens verzamelen'), note: L('25', '25') },
      { label: L('generate insights', 'inzichten zoeken'), note: L('25', '25') },
      { label: L('decide what to do', 'besluiten wat je gaat doen'), note: L('20', '20') },
      { label: L('close the retrospective', 'afsluiten'), note: L('10', '10') },
    ],
  },

  // pm.close.report: the pyramid principle
  'pm.close.report.pyramid': {
    kind: 'tree',
    root: {
      label: L('the main message', 'de hoofdboodschap'),
      children: [
        { label: L('about three supporting points', 'een stuk of drie onderbouwende punten'), children: [{ label: L('the evidence', 'het bewijs') }] },
      ],
    },
  },

  // pm.close.evaluation: the three groups of the Net Promoter Score
  'pm.close.evaluation.nps': {
    kind: 'table',
    head: [L('Score', 'Score'), L('NPS', 'NPS')],
    rows: [
      [L('9 or 10', '9 of 10'), L('promoter', 'promotor')],
      [L('7 or 8', '7 of 8'), L('passive', 'passief')],
      [L('0 to 6', '0 tot en met 6'), L('detractor', 'criticus')],
    ],
  },
};
