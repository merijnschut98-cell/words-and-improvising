// Pictures of the Analyse module (D3b). Plain data, drawn by src/ui/picture.js; every label is
// { nl, en } and occurs in the text of the lesson that shows it (tests/picture.test.js). Four static
// structures (rule 5.2 of the v18 design): the fishbone headings of the late requests as a tree, the
// cause-and-effect matrix with three candidates, the pareto of 200 late requests as a table and the
// seven steps of a request sorted by value. The film candidates (the queue that explodes as utilisation
// rises) are left for the film pass.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.analyse.funnel: the four service headings of the fishbone, one possible cause each
  'pm.analyse.funnel.tree': {
    kind: 'tree',
    root: {
      label: L('waiting before design', 'wachten voor ontwerp'),
      children: [
        { label: L('people', 'mensen'), children: [{ label: L('two vacancies in design', 'twee vacatures bij ontwerp') }] },
        { label: L('policies', 'beleid'), children: [{ label: L('large projects go first', 'grote projecten gaan voor') }] },
        { label: L('procedures', 'procedures'), children: [{ label: L('forms are typed again', 'formulieren worden opnieuw getypt') }] },
        { label: L('place', 'plaats'), children: [{ label: L('files go by courier to the second office', 'dossiers gaan per koerier naar het tweede kantoor') }] },
      ],
    },
  },

  // pm.analyse.choose: three candidate causes scored on two outputs (weights 10 and 5)
  'pm.analyse.choose.matrix': {
    kind: 'table',
    head: [L('Cause', 'Oorzaak'), L('Lead time', 'Doorlooptijd'), L('Complaints', 'Klachten'), L('Total', 'Totaal')],
    rows: [
      [L('incomplete paper forms', 'onvolledige papieren formulieren'), L('9', '9'), L('3', '3'), L('105', '105')],
      [L('understaffed design team', 'onderbezet ontwerpteam'), L('9', '9'), L('1', '1'), L('95', '95')],
      [L('wording of the quote template', 'woordkeus in de offertesjabloon'), L('1', '1'), L('3', '3'), L('25', '25')],
    ],
  },

  // pm.analyse.split: the pareto of 200 late requests of family A
  'pm.analyse.split.pareto': {
    kind: 'table',
    head: [L('Category', 'Categorie'), L('Count', 'Telling'), L('Cumulative', 'Opgeteld')],
    rows: [
      [L('incomplete data', 'onvolledige gegevens'), L('68', '68'), L('34%', '34%')],
      [L('design capacity', 'ontwerpcapaciteit'), L('54', '54'), L('61%', '61%')],
      [L('municipality permit', 'vergunning gemeente'), L('30', '30'), L('76%', '76%')],
      [L('crew planning', 'planning monteurs'), L('22', '22'), L('87%', '87%')],
      [L('quote revised', 'offerte herzien'), L('12', '12'), L('93%', '93%')],
      [L('customer slow to respond', 'klant reageert traag'), L('8', '8'), L('97%', '97%')],
      [L('other', 'overig'), L('6', '6'), L('100%', '100%')],
    ],
  },

  // pm.analyse.valueadd: the seven steps of one request, each with its class and process time
  'pm.analyse.valueadd.strip': {
    kind: 'flow',
    steps: [
      { label: L('receive and log', 'ontvangen en registreren'), note: L('waste, 0.25 hours', 'verspilling, 0,25 uur') },
      { label: L('check completeness', 'volledigheid controleren'), note: L('waste, 0.5 hours', 'verspilling, 0,5 uur') },
      { label: L('design the connection', 'aansluiting ontwerpen'), note: L('value-adding, 1.5 hours', 'waarde toevoegend, 1,5 uur') },
      { label: L('write the quote', 'offerte schrijven'), note: L('necessary, 0.5 hours', 'noodzakelijk, 0,5 uur') },
      { label: L('customer accepts', 'klant accepteert'), note: L('necessary, 0.25 hours', 'noodzakelijk, 0,25 uur') },
      { label: L('schedule the crew', 'monteurs inplannen'), note: L('necessary, 0.25 hours', 'noodzakelijk, 0,25 uur') },
      { label: L('confirm the date', 'datum bevestigen'), note: L('necessary, 0.25 hours', 'noodzakelijk, 0,25 uur') },
    ],
  },
};
