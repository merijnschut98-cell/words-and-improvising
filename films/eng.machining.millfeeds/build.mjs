// Dev tool, not shipped. Builds the lesson film "Snijwaarden bij frezen / Cutting data in milling" for the lesson
// eng.machining.millfeeds (level 2 of the milling topic of Verspanen). Film split (11 Dec 2026): the old film "Frezen"
// served four lessons; this lesson now has its own film from the old scene 4 (the steel block, the Ø12 cutter, the
// feed per tooth, the table feed, the width of cut and the volume per minute), a short opening, and gap beats for
// the points the old scene missed (the depth of cut, what goes wrong on the shop floor, the questions, the example of
// the pocket in steel). The machine, its drawing and the stage library are shared with the other milling films
// (films/eng.machining.milling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.millfeeds/build.mjs            build the page
//   node films/eng.machining.millfeeds/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.millfeeds.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.milling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.millfeeds';
const L2 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Snijwaarden bij frezen', en: 'Cutting data in milling' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.5, title: { nl: 'Hoe hard werkt de frees', en: 'How hard the cutter works' },
      beats: [
        { nl: 'Een vingerfrees freest staal. Hoe snel draait hij, en hoe snel schuift het blok langs?', en: 'An end mill cuts steel. How fast does it turn, and how fast does the block slide past?', focus: null,
          say: { nl: 'Een vingerfrees freest een kamer in een stalen blok. De spil draait, en de tafel schuift het blok langs de frees. Hoe snel moet dat allebei gaan?',
            en: 'An end mill cuts a pocket in a steel block. The spindle turns, and the table slides the block past the cutter. How fast should each of them go?' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.5, title: { nl: 'Het toerental', en: 'Spindle speed' },
      beats: [
        { nl: 'Het toerental volgt uit de diameter van de frees: n = Vc × {n:1000} / (π × D), zoals bij draaien.', en: 'The spindle speed follows from the diameter of the cutter: n = Vc × {n:1000} / (π × D), as in turning.', focus: null, points: ['t1.1'],
          say: { nl: 'Bij frezen draait het gereedschap. Daarom volgt het toerental uit de diameter van de frees. Het is dezelfde formule als bij draaien. De snijsnelheid maal {n:1000}, gedeeld door pi maal de diameter.',
            en: 'In milling the tool turns. That is why the spindle speed follows from the diameter of the cutter. It is the same formula as in turning. The cutting speed times {n:1000}, divided by pi times the diameter.' } },
        { nl: 'Ø{n:12} in staal, Vc {n:150} m/min: {n:3980} omw/min.', en: 'Ø{n:12} in steel, Vc {n:150} m/min: {n:3980} rpm.', focus: null, read: { nl: 'Ø{n:12} · Vc {n:150} m/min → {n:3980} omw/min', en: 'Ø{n:12} · Vc {n:150} m/min → {n:3980} rpm' }, points: ['t1.2'],
          say: { nl: 'Neem een vingerfrees van {n:12} millimeter in staal. Een snijsnelheid van {n:150} meter per minuut is een gangbare startwaarde voor hardmetaal in staal. Dan draait de spil {n:3980} toeren per minuut. De echte snijsnelheid komt uit de catalogus van de gereedschapsleverancier, per materiaal en per frees.',
            en: 'Take an end mill of {n:12} millimetres in steel. A cutting speed of {n:150} metres per minute is a common start value for carbide in steel. Then the spindle turns at {n:3980} revolutions per minute. The real cutting speed comes from the tool supplier’s catalogue, per material and per cutter.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.7, title: { nl: 'Voeding per tand en tafelvoeding', en: 'Feed per tooth and table feed' },
      beats: [
        { nl: 'Elke tand neemt per omwenteling een hapje: de {t:Voeding per tand|voeding per tand}, fz {n:0.05} mm.', en: 'Each tooth takes one bite per revolution: the {t:Feed per tooth|feed per tooth}, fz {n:0.05} mm.', cue: { 'Voeding per tand': 'fz' }, focus: ['fz'], points: ['t2.1'],
          say: { nl: 'Elke snijkant schuift per omwenteling een stukje op. Dat is de {t:Voeding per tand|voeding per tand}, de dikte van het hapje dat hij neemt. Meestal is dat een paar honderdsten tot een tiende millimeter. Hier {n:0.05}.',
            en: 'Each cutting edge advances a little per revolution. That is the {t:Feed per tooth|feed per tooth}, the thickness of the bite it takes. Usually that is a few hundredths to a tenth of a millimetre. Here {n:0.05}.' } },
        { nl: 'fz × tanden × toeren is de {t:Tafelvoeding|tafelvoeding}: {n:597} mm/min. Dat getal is de F in het programma.', en: 'fz × teeth × speed is the {t:Table feed|table feed}: {n:597} mm/min. That number is the F in the program.', cue: { Tafelvoeding: 'vf' }, focus: ['vf'], read: { nl: 'fz {n:0.05} · {n:3} tanden · vf {n:597} mm/min', en: 'fz {n:0.05} · {n:3} teeth · vf {n:597} mm/min' }, points: ['t2.2'],
          say: { nl: 'De {t:Tafelvoeding|tafelvoeding} is de snelheid waarmee frees en werkstuk langs elkaar bewegen, in millimeter per minuut. Ze volgt uit de voeding per tand, het aantal tanden en het toerental. Met {n:0.05} millimeter, {n:3} tanden en {n:3980} toeren is dat {n:597} millimeter per minuut. Dat getal staat als F in het programma.',
            en: 'The {t:Table feed|table feed} is the speed at which cutter and workpiece move past each other, in millimetres per minute. It follows from the feed per tooth, the number of teeth and the spindle speed. With {n:0.05} millimetres, {n:3} teeth and {n:3980} revolutions that is {n:597} millimetres per minute. That number is the F in the program.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.7, title: { nl: 'Breedte, diepte en volume', en: 'Width, depth and volume' },
      beats: [
        { nl: 'Snedediepte {n:10} mm in de lengte van de frees. Hij zit {n:3} mm opzij in het blok: de {t:Snedebreedte|snedebreedte}.', en: 'Depth of cut {n:10} mm along the cutter. It sits {n:3} mm sideways in the block: the {t:Width of cut|width of cut}.', cue: { Snedebreedte: 'ae' }, focus: ['ae'], points: ['t3.1'],
          say: { nl: 'Hoeveel de frees aanpakt zit in twee maten. De snedediepte is hoe diep hij in de lengterichting van de frees snijdt, hier {n:10} millimeter. De {t:Snedebreedte|snedebreedte} is hoe ver hij opzij in het materiaal zit, hier {n:3} millimeter.',
            en: 'How much the cutter takes sits in two sizes. The depth of cut is how deep it cuts along the length of the cutter, here {n:10} millimetres. The {t:Width of cut|width of cut} is how far it sits sideways in the material, here {n:3} millimetres.' } },
        { nl: 'Er gaat {n:17.9} cm³ per minuut af: het {t:Verspaningsvolume|verspaningsvolume}.', en: 'It removes {n:17.9} cm³ a minute: the {t:Metal removal rate|metal removal rate}.', cue: { Verspaningsvolume: 'q' }, focus: ['q'], read: { nl: 'Q = {n:17.9} cm³/min', en: 'Q = {n:17.9} cm³/min' }, points: ['t3.2'],
          say: { nl: 'Het {t:Verspaningsvolume|verspaningsvolume} is de hoeveelheid metaal per minuut, in kubieke centimeter. Het volgt uit de diepte, de breedte en de tafelvoeding van {n:597}. Hier komt er {n:17.9} kubieke centimeter per minuut af. Met dat getal vergelijk je twee aanpakken eerlijk.',
            en: 'The {t:Metal removal rate|metal removal rate} is the amount of metal per minute, in cubic centimetres. It follows from the depth, the width and the table feed of {n:597}. Here {n:17.9} cubic centimetres come off a minute. With that number you compare two approaches fairly.' } },
      ],
    },
    {
      id: 's5', lesson: L2, level: 2, still: 0.9, title: { nl: 'Wat er op de vloer misgaat', en: 'What goes wrong on the shop floor' },
      beats: [
        { nl: 'Toerental omhoog en F laten staan: de voeding per tand zakt. De snijkant schraapt.', en: 'Spindle speed up and F left alone: the feed per tooth drops. The edge rubs.', focus: null, points: ['t4.1'],
          say: { nl: 'Op de vloer gaat het vaak hier mis. Wie het toerental verhoogt en de F in het programma laat staan, verlaagt de voeding per tand. De snijkant schraapt dan in plaats van te snijden. Dat geeft warmte, slijtage en soms trilling. Andersom kan een te grote voeding per tand de snijkant breken.',
            en: 'This is where it often goes wrong on the shop floor. Whoever raises the spindle speed and leaves the F in the program alone lowers the feed per tooth. The cutting edge then rubs instead of cutting. That causes heat, wear and sometimes chatter. The other way round, a feed per tooth that is too large can break the cutting edge.' } },
        { nl: 'Denk in fz en Vc, niet in F en S. Welke fz geeft de catalogus, en welke draaien jullie echt?', en: 'Think in fz and Vc, not in F and S. Which fz does the catalogue give, and which do you really run?', focus: null, points: ['t4.2'],
          say: { nl: 'Daarom denken engineers in voeding per tand en snijsnelheid, niet in F en S. Een goede vraag als iemand zegt dat een frees niet lang meegaat. Welke voeding per tand geeft de catalogus, en welke draaien jullie echt?',
            en: 'That is why engineers think in feed per tooth and cutting speed, not in F and S. A good question when someone says a cutter does not last long. Which feed per tooth does the catalogue give, and which do you really run?' } },
      ],
    },
    {
      id: 's6', lesson: L2, level: 2, still: 0.9, title: { nl: 'Een kamer in staal', en: 'A pocket in steel' },
      beats: [
        { nl: 'Een kamer van {n:60} × {n:40} mm en {n:10} mm diep in staal, vingerfrees Ø{n:12}, {n:3} tanden.', en: 'A pocket of {n:60} × {n:40} mm and {n:10} mm deep in steel, end mill Ø{n:12}, {n:3} teeth.', focus: null, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld frezen we een kamer van {n:60} bij {n:40} millimeter en {n:10} millimeter diep voor in staal, met een vingerfrees van {n:12} millimeter met {n:3} tanden. De catalogus geeft een snijsnelheid van {n:150} meter per minuut en een voeding per tand van {n:0.05} millimeter.',
            en: 'In the example we rough a pocket of {n:60} by {n:40} millimetres and {n:10} millimetres deep in steel, with an end mill of {n:12} millimetres with {n:3} teeth. The catalogue gives a cutting speed of {n:150} metres per minute and a feed per tooth of {n:0.05} millimetres.' } },
        { nl: 'Toerental {n:3980}, tafelvoeding {n:597}. Met ap {n:10} en ae {n:3}, een kwart van de frees: {n:17.9} cm³/min.', en: 'Spindle speed {n:3980}, table feed {n:597}. With ap {n:10} and ae {n:3}, a quarter of the cutter: {n:17.9} cm³/min.', focus: null, read: { nl: 'fz {n:0.05} · {n:3980} omw/min · {n:597} mm/min · Q {n:17.9}', en: 'fz {n:0.05} · {n:3980} rpm · {n:597} mm/min · Q {n:17.9}' }, points: ['ex.text.2'],
          say: { nl: 'Dat geeft {n:3980} toeren per minuut en een tafelvoeding van {n:597} millimeter per minuut. De snedediepte is de volle {n:10} millimeter, en de snedebreedte is {n:3} millimeter, een kwart van de frees. Daarmee komt er {n:17.9} kubieke centimeter per minuut af.',
            en: 'That gives {n:3980} revolutions per minute and a table feed of {n:597} millimetres per minute. The depth of cut is the full {n:10} millimetres, and the width of cut is {n:3} millimetres, a quarter of the cutter. With that, {n:17.9} cubic centimetres come off a minute.' } },
        { nl: 'De kamer is {n:24} cm³. Bij {n:17.9} cm³ per minuut is dat minstens {n:1.3} minuut verspanen.', en: 'The pocket is {n:24} cm³. At {n:17.9} cm³ a minute that is at least {n:1.3} minutes of cutting.', focus: null, points: ['ex.text.3'],
          say: { nl: 'De kamer is {n:24} kubieke centimeter groot. Bij {n:17.9} kubieke centimeter per minuut is dat dus minstens {n:1.3} minuut verspanen, plus het in- en uitlopen van de frees.',
            en: 'The pocket is {n:24} cubic centimetres. At {n:17.9} cubic centimetres a minute, that is at least {n:1.3} minutes of cutting, plus the cutter running in and out.' } },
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

// the room scenes this film draws: all from room scene 4 (the Ø12 cutter along the front of the steel block): the opening, the speed, the feed, the width and volume, and two held scenes under cards
const OLD = [3, 3, 3, 3, 3, 3];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
