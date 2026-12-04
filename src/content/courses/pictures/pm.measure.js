// Pictures of the Measure module (D3a). Plain data, drawn by src/ui/picture.js; every label is
// { nl, en } and occurs in the text of the lesson that shows it (tests/picture.test.js). Four static
// structures (rule 5.2 of the v18 design): the eight wastes with an office example each, the seven
// steps of a connection request with their process time, the columns of a data collection plan and
// the three kinds of measure of a project. The film candidates (the queue that explodes, Little's law
// as the pile fills) are left for the film pass.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.measure.walk: the eight wastes, each with an office example
  'pm.measure.walk.wastes': {
    kind: 'table',
    head: [L('Waste', 'Verspilling'), L('Office', 'Kantoor')],
    rows: [
      [L('transport', 'transport'), L('a file passed between five people', 'een dossier dat langs vijf mensen gaat')],
      [L('inventory', 'voorraad'), L('a pile of open requests', 'een stapel openstaande aanvragen')],
      [L('motion', 'beweging'), L('searching for a document', 'zoeken naar een document')],
      [L('waiting', 'wachten'), L('a request lying in an inbox', 'een aanvraag die in een inbox ligt')],
      [L('overproduction', 'overproductie'), L('a report nobody reads', 'een rapport dat niemand leest')],
      [L('overprocessing', 'overbewerking'), L('the same data typed into two systems', 'dezelfde gegevens in twee systemen typen')],
      [L('defects', 'fouten'), L('a form sent back for a missing field', 'een formulier dat terugkomt om een ontbrekend veld')],
      [L('unused talent', 'onbenut talent'), L('a planner’s idea nobody asks for', 'een idee van een planner waar niemand om vraagt')],
    ],
  },

  // pm.measure.map: the seven steps of one connection request, with the process time of each
  'pm.measure.map.times': {
    kind: 'flow',
    steps: [
      { label: L('receive and log', 'ontvangen en registreren'), note: L('0.25 hours', '0,25 uur') },
      { label: L('check completeness', 'volledigheid controleren'), note: L('0.5 hours', '0,5 uur') },
      { label: L('design the connection', 'aansluiting ontwerpen'), note: L('1.5 hours', '1,5 uur') },
      { label: L('write the quote', 'offerte schrijven'), note: L('0.5 hours', '0,5 uur') },
      { label: L('customer accepts', 'klant accepteert'), note: L('0.25 hours', '0,25 uur') },
      { label: L('schedule the crew', 'monteurs inplannen'), note: L('0.25 hours', '0,25 uur') },
      { label: L('confirm the date', 'datum bevestigen'), note: L('0.25 hours', '0,25 uur') },
    ],
  },

  // pm.measure.plan: three rows of a data collection plan
  'pm.measure.plan.table': {
    kind: 'table',
    head: [L('What', 'Wat'), L('Source', 'Bron'), L('Who', 'Wie')],
    rows: [
      [L('lead time', 'doorlooptijd'), L('planning system stamps', 'stempels van het planningssysteem'), L('planner on duty', 'dienstdoende planner')],
      [L('request type', 'aanvraagtype'), L('request form', 'aanvraagformulier'), L('planner on duty', 'dienstdoende planner')],
      [L('region', 'regio'), L('postcode in the system', 'postcode in het systeem'), L('nobody', 'niemand')],
    ],
  },

  // pm.measure.metrics: the three kinds of measure of the quote project
  'pm.measure.metrics.set': {
    kind: 'table',
    head: [L('Measure', 'Maat'), L('Example', 'Voorbeeld')],
    rows: [
      [L('outcome measure', 'uitkomstmaat'), L('share of quotes sent within 10 working days', 'het aandeel offertes dat binnen 10 werkdagen is verstuurd')],
      [L('process measure', 'procesmaat'), L('% complete and accurate at the check', '% compleet en juist bij de controle')],
      [L('balancing measure', 'tegenmaat'), L('share of quotes revised after sending', 'het aandeel offertes dat na verzending is herzien')],
    ],
  },
};
