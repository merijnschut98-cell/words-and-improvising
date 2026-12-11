// Dev tool, not shipped. Builds the lesson film "Boren / Drilling" for the lesson eng.machining.drill (level 1 of the
// drilling topic of Verspanen). Film split (11 Dec 2026): the old film "Boren" served four lessons; this lesson now has
// its own film from the old scenes 1 and 2 (spot first, then drill; the point angle and the blind hole) and gap beats
// for the points the old scenes missed (the spindle speed per material, what a hole can be, a drilled hole is not
// precise, the example of four holes in a plate). The drill press, its drawing and the stage library are shared with the
// other drilling films (films/eng.machining.drilling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.drill/build.mjs            build the page
//   node films/eng.machining.drill/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.drill.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.drilling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.drill';
const L1 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Boren', en: 'Drilling' },
  lessons: [L1],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L1, level: 1, still: 0.86, title: { nl: 'Aanboren, dan boren', en: 'Spot first, then drill' },
      beats: [
        { nl: 'Een {t:Spiraalboor|spiraalboor} op een vlak blok glijdt bij het aansnijden opzij: {t:Weglopen|weglopen}.', en: 'A {t:Twist drill|twist drill} on a flat block slides sideways as it starts: {t:Drill wander|drill wander}.', cue: { Spiraalboor: 'tool', Weglopen: 'wander' }, focus: ['tool'], points: ['t1.1', 't2.1'],
          say: { nl: 'Bijna elk onderdeel heeft gaten. Voor bouten, pennen, olie of kabels. Het standaardgereedschap is de {t:Spiraalboor|spiraalboor}. Dat is een staaf met twee snijkanten aan de punt en twee groeven die er als een spiraal omheen lopen. Op een vlak oppervlak glijdt hij een fractie opzij voordat hij grijpt. Dat heet {t:Weglopen|weglopen}.',
            en: 'Almost every part has holes. For bolts, pins, oil or cables. The standard tool is the {t:Twist drill|twist drill}. That is a rod with two cutting edges at the point and two grooves that run round it like a spiral. On a flat surface it slides a fraction sideways before it bites. That is called {t:Drill wander|drill wander}.' } },
        { nl: 'Daarom eerst een kuiltje met een {t:Centreerboor|centreerboor}: kort en stijf, met een brede punt.', en: 'So first a dimple with a {t:Centre drill|centre drill}: short and stiff, with a broad point.', cue: { Centreerboor: 'tool' }, focus: ['tool'], points: ['t2.1', 't2.2'],
          say: { nl: 'Daarom zet je eerst een kort kuiltje met een {t:Centreerboor|centreerboor}. Dat is een korte, stijve boor met een brede punt. Daarin vindt de spiraalboor meteen zijn plek. Op CNC-machines gebruiken ze daar vaak een NC-aanboorder voor, een spot drill. Het idee is hetzelfde.',
            en: 'So first you make a short dimple with a {t:Centre drill|centre drill}. That is a short, stiff drill with a broad point. In it, the twist drill finds its place straight away. On CNC machines they often use an NC spot drill for this. The idea is the same.' } },
      ],
    },
    {
      id: 's2', lesson: L1, level: 1, still: 0.86, title: { nl: 'De spiraalboor en het toerental', en: 'The twist drill and its speed' },
      beats: [
        { nl: 'Dan de spiraalboor. Langs elke {t:Spaangroef|spaangroef} draaien de spanen naar buiten.', en: 'Then the twist drill. Along each {t:Flute|flute} the chips turn their way out.', cue: { Spaangroef: 'flute' }, cues: ['chips'], focus: ['flute'], points: ['t1.1'],
          say: { nl: 'Dan de spiraalboor. Langs elke {t:Spaangroef|spaangroef} draaien de spanen naar buiten.',
            en: 'Then the twist drill. Along each {t:Flute|flute} the chips turn their way out.' } },
        { nl: 'Het toerental volgt uit Vc en de diameter. HSS in zacht staal {n:20} tot {n:30} m/min, hardmetaal {n:80} tot {n:120}.', en: 'The spindle speed follows from Vc and the diameter. HSS in mild steel {n:20} to {n:30} m/min, carbide {n:80} to {n:120}.', focus: null, read: { nl: 'n = Vc × {n:1000} / (π × D)', en: 'n = Vc × {n:1000} / (π × D)' }, points: ['t3.1'],
          say: { nl: 'Het toerental reken je als bij draaien. Het volgt uit de snijsnelheid, Vc in meter per minuut, en de diameter D in millimeter. Een HSS-boor loopt in gewoon zacht staal op zo’n {n:20} tot {n:30} meter per minuut. Een hardmetalen boor op zo’n {n:80} tot {n:120}.',
            en: 'You work out the spindle speed as in turning. It follows from the cutting speed, Vc in metres per minute, and the diameter D in millimetres. An HSS drill runs in ordinary mild steel at about {n:20} to {n:30} metres per minute. A carbide drill at about {n:80} to {n:120}.' } },
        { nl: 'Ø{n:8} HSS op {n:25} m/min: {n:995} omw/min. Eén toerental voor alle boren verbrandt de dikke.', en: 'Ø{n:8} HSS at {n:25} m/min: {n:995} rpm. One speed for all drills burns the thick ones.', focus: null, read: { nl: 'Ø{n:8} HSS · {n:25} m/min → {n:995} omw/min', en: 'Ø{n:8} HSS · {n:25} m/min → {n:995} rpm' }, points: ['t3.2'],
          say: { nl: 'Een HSS-boor van {n:8} millimeter op {n:25} meter per minuut draait {n:995} toeren per minuut. Wie één toerental voor alle boren laat staan, verbrandt de dikke en laat de dunne schrapen.',
            en: 'An HSS drill of {n:8} millimetres at {n:25} metres per minute turns at {n:995} revolutions per minute. Whoever leaves one speed for all drills burns the thick ones and lets the thin ones rub.' } },
      ],
    },
    {
      id: 's3', lesson: L1, level: 1, still: 0.85, title: { nl: 'Tophoek en blind gat', en: 'Point angle and blind hole' },
      beats: [
        { nl: 'De punt is een kegel. De {t:Tophoek|tophoek}, {n:118}° bij gewone HSS-boren, centreert de boor.', en: 'The point is a cone. The {t:Point angle|point angle}, {n:118}° on ordinary HSS drills, centres the drill.', cue: { Tophoek: 'point' }, focus: ['point'], points: ['t1.2'],
          say: { nl: 'De punt is een kegel. De hoek van die kegel heet de {t:Tophoek|tophoek}. Bij gewone boren van snelstaal, HSS, is dat {n:118} graden. Boren van hardmetaal zijn duurder, maar boren veel sneller. Hardmetaal is een veel harder gereedschapsmateriaal.',
            en: 'The point is a cone. The angle of that cone is the {t:Point angle|point angle}. On ordinary drills of high-speed steel, HSS, that is {n:118} degrees. Drills of carbide cost more, but drill much faster. Carbide is a much harder tool material.' } },
      ],
    },
    {
      id: 's4', lesson: L1, level: 1, still: 0.85, title: { nl: 'Het blinde gat', en: 'The blind hole' },
      beats: [
        { nl: 'Dit gat gaat er niet doorheen: een {t:Blind gat|blind gat}, met een kegelvormige bodem.', en: 'This hole does not go through the block: a {t:Blind hole|blind hole}, with a cone-shaped bottom.', cue: { 'Blind gat': 'rim' }, focus: ['rim'], points: ['t4.1'],
          say: { nl: 'Een gat is niet zomaar een gat. Op tekening kan het een doorgaand gat zijn of een {t:Blind gat|blind gat}, met een bodem. Het kan een gat voor schroefdraad zijn, of een passend gat voor een pen, met een tolerantie van een paar honderdsten.',
            en: 'A hole is not just a hole. On the drawing it can be a through hole or a {t:Blind hole|blind hole}, with a bottom. It can be a hole for a thread, or a fitted hole for a pin, with a tolerance of a few hundredths.' } },
        { nl: 'Een geboord gat is goedkoop, maar niet precies. Lees wat er bij het gat op tekening staat.', en: 'A drilled hole is cheap but not precise. Read what the drawing says at the hole.', focus: null, points: ['t4.2'],
          say: { nl: 'Een geboord gat is goedkoop maar niet precies. Het is een paar honderdsten te groot, en de plek schuift een beetje. Voor alles wat nauwer moet, komt er een tweede gereedschap achteraan. Lees dus altijd wat er bij het gat op tekening staat.',
            en: 'A drilled hole is cheap but not precise. It is a few hundredths too big, and the position shifts a little. For anything tighter, a second tool follows. So always read what the drawing says at the hole.' } },
      ],
    },
    {
      id: 's5', lesson: L1, level: 1, still: 0.85, title: { nl: 'Vier gaten in een plaat', en: 'Four holes in a plate' },
      beats: [
        { nl: 'Een stalen plaat krijgt vier doorgaande gaten Ø{n:8}, {n:20} mm diep, op een bewerkingscentrum.', en: 'A steel plate gets four through holes Ø{n:8}, {n:20} mm deep, on a machining centre.', focus: null, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld krijgt een stalen plaat vier doorgaande gaten voor bouten, van {n:8} millimeter en {n:20} millimeter diep, op een bewerkingscentrum.',
            en: 'In the example a steel plate gets four through holes for bolts, of {n:8} millimetres and {n:20} millimetres deep, on a machining centre.' } },
        { nl: 'Eerst aanboren, een paar seconden per gat. Dan HSS Ø{n:8} op {n:25} m/min, f {n:0.15}: {n:149} mm/min, zo’n {n:8} s per gat.', en: 'First spot, a few seconds per hole. Then HSS Ø{n:8} at {n:25} m/min, f {n:0.15}: {n:149} mm/min, about {n:8} s per hole.', focus: null, read: { nl: '{n:995} omw/min · f {n:0.15} · {n:149} mm/min · {n:8} s', en: '{n:995} rpm · f {n:0.15} · {n:149} mm/min · {n:8} s' }, points: ['ex.text.2'],
          say: { nl: 'Stap een is aanboren met een NC-aanboorder, een paar seconden per gat. Stap twee is boren met een HSS-spiraalboor van {n:8} millimeter op {n:25} meter per minuut. Dat is {n:995} toeren. De voeding is {n:0.15} millimeter per omwenteling, aangenomen uit de tabel van de boorleverancier. De voedingssnelheid is dan {n:149} millimeter per minuut. Dat is zo’n {n:8} seconden per gat.',
            en: 'Step one is spotting with an NC spot drill, a few seconds per hole. Step two is drilling with an HSS twist drill of {n:8} millimetres at {n:25} metres per minute. That is {n:995} revolutions. The feed is {n:0.15} millimetres per revolution, assumed from the drill supplier’s table. The feed rate is then {n:149} millimetres per minute. That is about {n:8} seconds per hole.' } },
        { nl: 'Hardmetaal op {n:100} m/min: {n:3980} omw/min, {n:597} mm/min, {n:2} s per gat. Vier keer sneller, maar duurder.', en: 'Carbide at {n:100} m/min: {n:3980} rpm, {n:597} mm/min, {n:2} s per hole. Four times faster, but dearer.', focus: null, read: { nl: '{n:100} m/min · {n:3980} omw/min · {n:597} mm/min · {n:2} s', en: '{n:100} m/min · {n:3980} rpm · {n:597} mm/min · {n:2} s' }, points: ['ex.text.3'],
          say: { nl: 'Met een hardmetalen boor op {n:100} meter per minuut en dezelfde voeding is het {n:3980} toeren en {n:597} millimeter per minuut. Dat is {n:2} seconden per gat. Vier keer sneller, maar de boor kost veel meer.',
            en: 'With a carbide drill at {n:100} metres per minute and the same feed it is {n:3980} revolutions and {n:597} millimetres per minute. That is {n:2} seconds per hole. Four times faster, but the drill costs a lot more.' } },
      ],
    },
  ],
  skip: [],
};

// the scene lengths follow the words: the captions are readable, the narration fits (about 2.5 words a second)
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.5));
}

// the room scenes this film draws: 1 spot first then drill (two parts), 2 the point angle and the blind hole (two parts); the example holds the end of 2 under cards
const OLD = [0, 0, 1, 1, 1];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
