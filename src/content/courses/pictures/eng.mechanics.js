// Pictures of the Materials and strength module (film split step 6, 11 Dec 2026): the lesson eng.mechanics.forces lost
// the shared film "Kracht, moment en spanning" and became a text lesson; the film now belongs to eng.mechanics.stress.
// Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Two static structures: the worked example's weight and moment as a flow, and the kinds of
// load as a table.
const L = (en, nl) => ({ en, nl });

export default {
  // forces: the worked example, from weight to moment, and what moving the motor out does
  'eng.mechanics.forces.moment': {
    kind: 'flow',
    steps: [
      { label: L('Weight: 50 × 9.81 = 490 N', 'Gewicht: 50 × 9,81 = 490 N') },
      { label: L('turning moment at the wall: 490 N × 0.4 m = 196 Nm', 'moment bij de muur: 490 N × 0,4 m = 196 Nm') },
      { label: L('motor out to 0.8 m: the moment doubles to 392 Nm', 'motor naar 0,8 m: het moment verdubbelt naar 392 Nm') },
    ],
  },

  // forces: the three kinds of load
  'eng.mechanics.forces.loads': {
    kind: 'table',
    head: [L('Kind', 'Soort'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Static load', 'Statische belasting'), L('a tank on its legs', 'een tank op zijn poten')],
      [L('Dynamic load', 'Dynamische belasting'), L('a press stroke or a vibrating motor', 'een persslag of een trillende motor')],
      [L('Impact load', 'Stootbelasting'), L('a dropped load, an emergency stop', 'een vallende last, een noodstop')],
    ],
  },
};
