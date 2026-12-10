// v19: the Speaking map. One zone, three rows that are the three tracks of the design
// (De basis, Toepassen, Onder druk): what you say and how you say it, the structures and the
// conversation, and the pressure module on its own. Four of the five places are `coming`
// (the pilot opens only "Hoe je het zegt"); they are on the map so the whole road shows.
// Plain data: the drawer is src/ui/subjectmap.js, the rules are checkMap in validate.js.
import { phoneLayout, wideLayout } from './layout.js';

const LABEL = { 'speak.field.speaking': { en: 'Speaking', nl: 'Spreken' } };
const sec = (field, rows) => ({ field, label: LABEL[field], rows });

const WIDE = wideLayout('speak', [
  sec('speak.field.speaking', [
    { h: 104, items: [['speak.words', 'whiteboard'], ['speak.voice', 'dashboard']] },
    { h: 104, items: [['speak.structure', 'board'], ['speak.talk', 'handshake']] },
    { h: 104, items: [['speak.pressure', 'gate']] }]),
]);

const PHONE = phoneLayout([
  sec('speak.field.speaking', [
    { cols: 2, h: 54, items: [['speak.words', 'whiteboard'], ['speak.voice', 'dashboard']] },
    { cols: 2, h: 54, items: [['speak.structure', 'board'], ['speak.talk', 'handshake']] },
    { cols: 1, h: 54, items: [['speak.pressure', 'gate']] }]),
]);

export default { ...WIDE, phone: PHONE };
