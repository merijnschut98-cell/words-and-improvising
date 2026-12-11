// Dev tool, not shipped. Builds the lesson film "Diep boren / Deep drilling" for the lesson eng.machining.deephole (level 3
// of the drilling topic of Verspanen). Film split (11 Dec 2026): the old film "Boren" served four lessons; this lesson now has
// its own film from the old scenes 5 and 6 (pecking and coolant through the spindle, the gun drill), a short opening, and gap
// beats for the points the old scenes missed (the L/D number and the limit of a twist drill, the choice between pecking and
// coolant, the chip bin, the worked example under cards). The drill press, its drawing and the stage library are shared with
// the other drilling films (films/eng.machining.drilling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.deephole/build.mjs            build the page
//   node films/eng.machining.deephole/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.deephole.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.drilling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.deephole';
const L3 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Diep boren', en: 'Deep drilling' },
  lessons: [L3],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L3, level: 3, still: 0.5, title: { nl: 'Hoe diep is diep', en: 'How deep is deep' },
      beats: [
        { nl: 'Een gat van Ø{n:6} en {n:90} mm diep: dat is {n:15} × D. Dit getal, L/D, bepaalt alles.', en: 'A hole of Ø{n:6} and {n:90} mm deep: that is {n:15} × D. This number, L/D, decides everything.', focus: null, read: { nl: 'L/D = {n:15} × D', en: 'L/D = {n:15} × D' }, points: ['t1.1'],
          say: { nl: 'Bij diepe gaten bepaalt één getal alles. Dat is de diepte gedeeld door de diameter, L gedeeld door D. Een gat van {n:6} millimeter en {n:90} millimeter diep is vijftien keer D.',
            en: 'With deep holes one number decides everything. That is the depth divided by the diameter, L divided by D. A hole of {n:6} millimetres and {n:90} millimetres deep is fifteen times D.' } },
      ],
    },
    {
      id: 's2', lesson: L3, level: 3, still: 0.5, title: { nl: 'De grens van de spiraalboor', en: 'The limit of the twist drill' },
      beats: [
        { nl: 'Een spiraalboor boort tot {n:3} à {n:5} × D in één keer. Daarboven lopen de spaangroeven vol en breekt de boor.', en: 'A twist drill drills {n:3} to {n:5} × D in one go. Above that the flutes fill up and the drill breaks.', focus: ['tool'], read: { nl: '{n:3} … {n:5} × D in één keer · boven {n:10} × D diepboren', en: '{n:3} … {n:5} × D in one go · above {n:10} × D deep drilling' }, points: ['t1.2'],
          say: { nl: 'Tot drie à vijf keer D boort een gewone spiraalboor in één keer door. Daarboven raakt elke spaangroef vol, de spanen lopen vast en de punt wordt heet. De boor breekt of loopt scheef. Boven tien keer D spreken leveranciers van diepboren, met eigen technieken.',
            en: 'Up to three to five times D an ordinary twist drill goes through in one go. Above that every chip flute fills up, the chips jam and the tip gets hot. The drill breaks or runs off line. Above ten times D suppliers speak of deep drilling, with their own techniques.' } },
      ],
    },
    {
      id: 's3', lesson: L3, level: 3, still: 0.55, title: { nl: 'Pikboren', en: 'Peck drilling' },
      beats: [
        { nl: '{t:Pikboren|Pikboren}: een stukje in, terug om de spanen te lossen, weer verder. In G-code is dat G{n:83}.', en: '{t:Peck drilling|Peck drilling}: a bit in, back to clear the chips, on again. In G-code that is G{n:83}.', cue: { Pikboren: 'tool' }, focus: ['tool'], read: { nl: 'G{n:83}: pikken in stappen van {n:6} mm', en: 'G{n:83}: pecking in steps of {n:6} mm' }, points: ['t2.1'],
          say: { nl: 'Bij {t:Pikboren|pikboren} gaat de boor een stukje in en trekt zich terug om de spanen te lossen. Dan gaat hij weer verder. In G-code, de taal van het CNC-programma, is dat de boorcyclus G{n:83}. Het werkt met gewone boren, maar elke terugtrekking kost tijd.',
            en: 'With {t:Peck drilling|peck drilling} the drill goes in a little way and pulls back to clear the chips. Then it goes on again. In G-code, the language of the CNC program, that is the drilling cycle G{n:83}. It works with ordinary drills, but every retraction costs time.' } },
      ],
    },
    {
      id: 's4', lesson: L3, level: 3, still: 0.5, title: { nl: 'Koeling door de spil', en: 'Coolant through the spindle' },
      beats: [
        { nl: '{t:Koeling door de spil|Koeling door de spil}: vloeistof onder hoge druk door de boor. Vaak zonder pikken.', en: '{t:Through-spindle coolant|Through-spindle coolant}: fluid at high pressure through the drill. Often no pecking.', cue: { 'Koeling door de spil': 'tool' }, focus: ['tool'], points: ['t2.2'],
          say: { nl: 'Bij {t:Koeling door de spil|koeling door de spil} krijgt een hardmetalen boor met koelkanalen koelvloeistof onder hoge druk door de spil en de boor heen. De vloeistof koelt de punt en spoelt de spanen langs de groeven naar buiten. Vaak kan het zonder te pikken.',
            en: 'With {t:Through-spindle coolant|through-spindle coolant} a carbide drill with coolant channels gets coolant at high pressure through the spindle and the drill. The fluid cools the tip and flushes the chips out along the flutes. Often it can be done without pecking.' } },
      ],
    },
    {
      id: 's5', lesson: L3, level: 3, still: 0.5, title: { nl: 'De kanonboor', en: 'The gun drill' },
      beats: [
        { nl: 'Zulke boren halen {n:12} tot {n:30} × D, na een geleidegat. Dieper: een {t:Kanonboor|kanonboor}.', en: 'Such drills reach {n:12} to {n:30} × D, with a short pilot hole first. Deeper still it becomes a {t:Gun drill|gun drill}.', cue: { Kanonboor: 'tool' }, focus: ['tool'], read: { nl: '{n:12} … {n:30} × D met geleidegat', en: '{n:12} … {n:30} × D with pilot hole' }, points: ['t3.1'],
          say: { nl: 'Zulke boren halen volgens leveranciers zo\u2019n {n:12} tot {n:30} keer D, met eerst een korte boor voor een geleidegat. Dat heet in het Engels een pilot hole. Nog dieper, of extreem recht, wordt het een {t:Kanonboor|kanonboor}. Die heeft één snijkant en een holle schacht. De koelvloeistof gaat met hoge druk door de schacht en neemt de spanen mee via een groef aan de buitenkant.',
            en: 'Such drills reach some {n:12} to {n:30} times D according to suppliers, with a short drill first for a pilot hole. Deeper still, or extremely straight, it becomes a {t:Gun drill|gun drill}. That has one cutting edge and a hollow shank. The coolant goes through the shank at high pressure and takes the chips along through a groove on the outside.' } },
        { nl: 'Diep boren draait om {t:Spaanafvoer|spaanafvoer}: spanen eruit voor ze vastlopen. Niet om de snede.', en: 'Deep drilling is about {t:Chip evacuation|chip evacuation}: get the chips out before they jam. The cut is not the problem.', cue: { Spaanafvoer: 'tool' }, focus: ['tool'], points: ['t3.2'],
          say: { nl: 'Diep boren draait dus om {t:Spaanafvoer|spaanafvoer}. De spanen eruit krijgen voordat ze vastlopen. De snede zelf is het probleem niet.',
            en: 'So deep drilling is about {t:Chip evacuation|chip evacuation}. Getting the chips out before they jam. The cut itself is not the problem.' } },
      ],
    },
    {
      id: 's6', lesson: L3, level: 3, still: 0.5, title: { nl: 'Wat weeg je af', en: 'What you weigh up' },
      beats: [
        { nl: 'Goedkope boor pikken, of dure hardmetalen boor met koeling. Paar stuks: pikken. Series: koeling.', en: 'Peck with a cheap drill, or a dear carbide drill with coolant. A few pieces: pecking. Series: coolant.', focus: null, read: { nl: 'paar stuks: pikken · series: koeling', en: 'few pieces: pecking · series: coolant' }, points: ['t4.1'],
          say: { nl: 'Dit weegt de procesengineer af. Pikken met een goedkope boor op een machine zonder koeling door de spil. Of een dure hardmetalen boor die in één keer doorboort, maar een machine met hogedrukkoeling vraagt. Bij een paar stuks wint vaak pikken. Bij series meestal koeling door de spil.',
            en: 'This is what the process engineer weighs up. Pecking with a cheap drill on a machine without coolant through the spindle. Or an expensive carbide drill that drills through in one go, but asks for a machine with high-pressure coolant. For a few pieces pecking often wins. For series usually coolant through the spindle.' } },
        { nl: 'Spanenbak: lange slierten of blauwe spanen: afvoer of koeling schiet tekort.', en: 'Chip bin: long strings or blue chips mean evacuation or cooling falls short.', focus: null, read: { nl: 'slierten of blauw: afvoer of koeling', en: 'strings or blue: evacuation or cooling' }, points: ['t4.2'],
          say: { nl: 'Kijk ook in de spanenbak. Lange slierten of blauw verkleurde spanen betekenen dat de afvoer of de koeling tekortschiet.',
            en: 'Also look in the chip bin. Long strings or chips discoloured blue mean that the evacuation or the cooling falls short.' } },
      ],
    },
    {
      id: 's7', lesson: L3, level: 3, still: 0.5, title: { nl: 'Pikken tegen koeling', en: 'Pecking against coolant' },
      beats: [
        { nl: 'Blok: Ø{n:6}, {n:90} mm diep, {n:10000} per jaar. A: HSS, pikken per {n:6} mm, {n:100} mm/min.', en: 'Block: Ø{n:6}, {n:90} mm deep, {n:10000} a year. A: HSS, pecking per {n:6} mm, {n:100} mm/min.', focus: null, read: { nl: 'A: snijden {n:54} s · terugtrekken {n:30} s · totaal {n:84} s', en: 'A: cutting {n:54} s · retracting {n:30} s · total {n:84} s' }, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld krijgt een hydraulisch blok per stuk één gat van {n:6} millimeter en {n:90} millimeter diep, vijftien keer D. Er zijn {n:10000} stuks per jaar. Optie A is een HSS-boor die pikt in stappen van {n:6} millimeter, op een aangenomen voedingssnelheid van {n:100} millimeter per minuut. Dat is {n:54} seconden snijden. Vijftien keer terugtrekken en weer insteken kost zo\u2019n {n:30} seconden. Samen {n:84} seconden.',
            en: 'In the example a hydraulic block gets one hole per piece of {n:6} millimetres and {n:90} millimetres deep, fifteen times D. There are {n:10000} pieces a year. Option A is an HSS drill that pecks in steps of {n:6} millimetres, at an assumed feed rate of {n:100} millimetres per minute. That is {n:54} seconds of cutting. Fifteen times retracting and plunging again costs some {n:30} seconds. Together {n:84} seconds.' } },
        { nl: 'B: hardmetaal, koeling, {n:400} mm/min, niet pikken. Tijd per gat, uren per jaar?', en: 'B: carbide, coolant, {n:400} mm/min, no pecking. Time per hole, hours a year?', focus: null, read: { nl: 'B: {n:400} mm/min, geen pikken', en: 'B: {n:400} mm/min, no pecking' }, points: ['ex.text.2', 'ex.ask'],
          say: { nl: 'Optie B is een hardmetalen boor met koeling door de spil, op een aangenomen {n:400} millimeter per minuut en zonder pikken. Het korte geleidegat laten we buiten beschouwing. Hoe lang duurt optie B per gat, en hoeveel uur per jaar scheelt het?',
            en: 'Option B is a carbide drill with coolant through the spindle, at an assumed {n:400} millimetres per minute and without pecking. We leave the short pilot hole out of consideration. How long does option B take per hole, and how many hours a year does it save?' } },
        { nl: 'B: {n:13.5} s per gat, {n:70.5} s minder, {n:705000} s per jaar, dus {n:196} uur.', en: 'B: {n:13.5} s per hole, {n:70.5} s less, {n:705000} s a year, so {n:196} hours.', focus: null, read: { nl: 'B {n:13.5} s · {n:70.5} s minder · {n:196} uur', en: 'B {n:13.5} s · {n:70.5} s less · {n:196} hours' }, points: ['ex.reveal.1'],
          say: { nl: 'Optie B kost {n:13.5} seconden per gat, een kwart minuut. Het verschil is {n:70.5} seconden per gat. Over {n:10000} stuks is dat {n:705000} seconden, en dat zijn {n:196} uur per jaar.',
            en: 'Option B takes {n:13.5} seconds per hole, a quarter of a minute. The difference is {n:70.5} seconds per hole. Over {n:10000} pieces that is {n:705000} seconds, and that is {n:196} hours a year.' } },
        { nl: 'Tegenover: duurdere boor, machine met koeling, geleidegat. Haalt de machine de druk? Gefilterd?', en: 'Against it: dearer drill, machine with coolant, pilot hole. Is the pressure reached? Filtered?', focus: null, read: { nl: '{n:196} uur per jaar', en: '{n:196} hours a year' }, points: ['ex.reveal.2'],
          say: { nl: 'Daar staan tegenover een duurdere boor, een machine met koeling door de spil of een ombouw, en het geleidegat. Bij {n:196} uur per jaar is dat meestal snel terugverdiend. Vraag wel of de machine die druk echt haalt aan de boor, en of de koelvloeistof goed gefilterd wordt.',
            en: 'Against that stand a dearer drill, a machine with coolant through the spindle or a conversion, and the pilot hole. At {n:196} hours a year that usually pays back quickly. Do ask whether the machine really delivers that pressure at the drill, and whether the coolant is well filtered.' } },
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

// the room scenes this film draws: the opening and pecking show room scene 5 (pecking), coolant its second half, the gun drill room scene 6; the weighing and the example hold the end of 5 under cards
const OLD = [4, 4, 4, 4, 5, 4, 4];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
