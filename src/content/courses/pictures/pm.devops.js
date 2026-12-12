// Pictures of the DevOps module (film split, 11 Dec 2026): the DORA lesson lost the pipeline film it borrowed and
// became a text lesson. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of
// the lesson that shows it (tests/picture.test.js). Two static structures: the four keys in two groups, and the
// confectionery plant's four numbers as a small dashboard.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.devops.fourkeys: the four keys, two about speed and two about stability
  'pm.devops.fourkeys.keys': {
    kind: 'tree',
    root: {
      label: L('the four keys', 'de vier sleutels'),
      children: [
        { label: L('Speed', 'Snelheid'), children: [
          { label: L('Deployment frequency', 'Deployfrequentie') },
          { label: L('Change lead time', 'Doorlooptijd van een wijziging') },
        ] },
        { label: L('Stability', 'Stabiliteit'), children: [
          { label: L('Change fail rate', 'Faalpercentage van wijzigingen') },
          { label: L('Failed deployment recovery time', 'Hersteltijd na een mislukte deploy') },
        ] },
      ],
    },
  },

  // pm.devops.fourkeys: the four numbers of the confectionery plant, one row each
  'pm.devops.fourkeys.plant': {
    kind: 'table',
    head: [L('Metric', 'Meting'), L('Confectionery plant', 'Snoepfabriek')],
    rows: [
      [L('Deployment frequency', 'Deployfrequentie'), L('2 per week', '2 per week')],
      [L('Change lead time', 'Doorlooptijd van een wijziging'), L('6 working days', '6 werkdagen')],
      [L('Change fail rate', 'Faalpercentage van wijzigingen'), L('25%', '25%')],
      [L('Failed deployment recovery time', 'Hersteltijd na een mislukte deploy'), L('after 1 hour and after 3 hours', 'na 1 uur en na 3 uur')],
    ],
  },
};
