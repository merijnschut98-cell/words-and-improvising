// Pictures of the Motors, drives and compressed air module (film split step 6, 11 Dec 2026): the lesson eng.power.basics
// lost the shared film "Het draaiveld" and became a text lesson. Plain data, drawn by src/ui/picture.js; every label is
// { nl, en } and occurs in the text of the lesson that shows it (tests/picture.test.js). Two static structures: kW against
// kWh as a table, and the losses of a drive chain as a flow.
const L = (en, nl) => ({ en, nl });

export default {
  // basics: power against energy, and what each one is charged for
  'eng.power.basics.kwh': {
    kind: 'table',
    head: [L('Power', 'Vermogen'), L('Energy', 'Energie')],
    rows: [
      [L('kW', 'kW'), L('kWh', 'kWh')],
      [L('the rate of using energy', 'hoe snel je energie verbruikt'), L('power × time', 'vermogen × tijd')],
      [L('the grid connection and peak charges', 'de netaansluiting en piekkosten'), L('the energy bill', 'de energierekening')],
    ],
  },

  // basics: the losses multiply along the chain from the plug to the water
  'eng.power.basics.chain': {
    kind: 'flow',
    steps: [
      { label: L('motor 93%', 'motor 93%') },
      { label: L('gearbox 95%', 'tandwielkast 95%') },
      { label: L('pump 70%', 'pomp 70%') },
      { label: L('62% from the plug to the water', '62% van stopcontact tot water') },
    ],
  },
};
