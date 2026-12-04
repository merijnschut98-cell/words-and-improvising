// Pictures of the Formats module (v18 G2, in the pm.formats pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Eight static structures: five tables, a tree
// and a flow. The module has no lesson films, so nothing here replaces one; the lessons
// about wording and conversation (brown paper, design, facilitation, interviews, demo)
// stay text.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.formats.catalogue: the meetings every project has, with duration and output
  'pm.formats.catalogue.meetings': {
    kind: 'table',
    head: [L('Meeting', 'Overleg'), L('Duration', 'Duur')],
    rows: [
      [L('Kick-off', 'Kick-off'), [L('60 to 90 minutes', '60 tot 90 minuten'), L('goal, roles and first steps', 'doel, rollen en eerste stappen')]],
      [L('Stand-up', 'Stand-up'), [L('15 minutes', '15 minuten'), L('daily at the board', 'bij het bord')]],
      [L('Weekly', 'Weekoverleg'), [L('30 to 60 minutes', '30 tot 60 minuten'), L('the team’s progress and problems', 'de voortgang en problemen van het team')]],
      [L('Steering group', 'Stuurgroep'), [L('every few weeks', 'elke paar weken'), L('the sponsor takes decisions', 'de sponsor neemt besluiten')]],
      [L('Sponsor check-in', 'Sponsorgesprek'), [L('20 to 30 minutes', '20 tot 30 minuten'), L('every two to four weeks', 'om de twee tot vier weken')]],
    ],
  },

  // pm.formats.kickoff: the 60-minute agenda in five blocks
  'pm.formats.kickoff.agenda': {
    kind: 'table',
    head: [L('Block', 'Blok'), L('Minutes', 'Minuten')],
    rows: [
      [L('Why, by the sponsor', 'Waarom, door de sponsor'), L('10', '10')],
      [L('Goal and scope, by you', 'Doel en scope, door jou'), L('15', '15')],
      [L('Roles', 'Rollen'), L('10', '10')],
      [L('How do we work together', 'Hoe werken we samen'), L('10', '10')],
      [L('First steps', 'Eerste stappen'), L('15', '15')],
    ],
  },

  // pm.formats.system: the three jobs a meeting system must cover
  'pm.formats.system.tasks': {
    kind: 'tree',
    root: {
      label: L('meeting system', 'overlegsysteem'),
      children: [
        { label: L('Decide', 'Besluiten'), children: [{ label: L('steering group', 'stuurgroep') }, { label: L('sponsor check-in', 'sponsorgesprek') }] },
        { label: L('coordinate', 'afstemmen'), children: [{ label: L('stand-up', 'stand-up') }, { label: L('weekly', 'weekoverleg') }] },
        { label: L('learn', 'leren'), children: [{ label: L('demo', 'demo') }, { label: L('retrospective', 'terugblik') }] },
      ],
    },
  },

  // pm.formats.workshop: the arc of every session
  'pm.formats.workshop.arc': {
    kind: 'flow',
    steps: [
      { label: L('Open', 'Openen'), note: L('purpose, rules and a short check-in', 'doel, regels en een korte check-in') },
      { label: L('Diverge', 'Divergeren'), note: L('collect widely without judging', 'breed verzamelen zonder te oordelen') },
      { label: L('Converge', 'Convergeren'), note: L('order, choose and work out', 'ordenen, kiezen en uitwerken') },
      { label: L('Close', 'Afsluiten'), note: L('who does what by when', 'wie doet wat voor wanneer') },
    ],
  },

  // pm.formats.session: a 30-minute idea session on an online whiteboard
  'pm.formats.session.steps': {
    kind: 'table',
    head: [L('Step', 'Stap'), L('Minutes', 'Minuten')],
    rows: [
      [L('Welcome and rules', 'Welkom en regels'), L('3', '3')],
      [L('Silent writing', 'Stil schrijven'), L('5', '5')],
      [L('Reading', 'Lezen'), L('5', '5')],
      [L('Clustering', 'Clusteren'), L('7', '7')],
      [L('A voting round with three dots per person', 'Stemronde'), L('3', '3')],
      [L('The top three get an owner and a date', 'De top drie krijgen een eigenaar en een datum'), L('5', '5')],
      [L('Closing', 'Afsluiten'), L('2', '2')],
    ],
  },

  // pm.formats.decide: the four decision rules
  'pm.formats.decide.forms': {
    kind: 'table',
    head: [L('Decision rule', 'Besluitvorm'), L('Decision', 'Besluit')],
    rows: [
      [L('Advice process', 'Adviesbesluit'), L('the owner asks advice from those it affects and those who know, and then decides alone', 'de eigenaar vraagt advies aan wie het raakt en wie er verstand van heeft, en besluit dan zelf')],
      [L('Consent', 'Consent'), L('nobody has a reasoned objection', 'niemand een beargumenteerd bezwaar heeft')],
      [L('Majority', 'Meerderheid'), L('more than half choose', 'meer dan de helft kiest')],
      [L('Consensus', 'Consensus'), L('everyone can live with it', 'iedereen kan ermee leven')],
    ],
  },

  // pm.formats.legitimacy: the three mandates of a session
  'pm.formats.legitimacy.mandate': {
    kind: 'table',
    head: [L('Session mandate', 'Mandaat van de sessie'), L('The group may', 'De groep mag')],
    rows: [
      [L('information', 'informatie'), L('only hear', 'alleen horen')],
      [L('advice to X', 'advies aan X'), L('advise on', 'adviseren')],
      [L('decision by the group', 'besluit door de groep'), L('decide', 'besluiten')],
    ],
  },

  // pm.formats.floor: the four formats outside the meeting room and what each produces
  'pm.formats.floor.four': {
    kind: 'table',
    head: [L('Format', 'Werkvorm'), L('Output', 'Opbrengst')],
    rows: [
      [L('Gemba walk', 'Gembawalk'), L('notes and a list of questions', 'notities en een lijst vragen')],
      [L('Interview round', 'Interviewronde'), L('themes and quotes', 'thema’s en citaten')],
      [L('Demo', 'Demo'), L('a list of reactions', 'een lijst met reacties')],
      [L('Kaizen event', 'Kaizen-event'), L('a changed area and a follow-up list', 'een veranderd gebied en een opvolglijst')],
    ],
  },
};
