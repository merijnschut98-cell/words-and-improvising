// Dev tool, not shipped. Builds the lesson film "Passende gaten en schroefdraad / Fitted holes and threads" for the lesson
// eng.machining.holes (level 2 of the drilling topic of Verspanen). Film split (11 Dec 2026): the old film "Boren" served
// four lessons; this lesson now has its own film from the old scenes 3 and 4 (reaming to H7, tapping and boring), a short
// opening, and gap beats for the points the old scenes missed (the H7 band and the fits, the go/no-go gauge, why taps
// break, how a boring head is set, the example of a plate with dowel holes and threads). The drill press, its drawing and
// the stage library are shared with the other drilling films (films/eng.machining.drilling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.holes/build.mjs            build the page
//   node films/eng.machining.holes/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.holes.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.drilling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.holes';
const L2 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Passende gaten en schroefdraad', en: 'Fitted holes and threads' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.9, title: { nl: 'Nauwer dan een boor', en: 'Tighter than a drill' },
      beats: [
        { nl: 'Een geboord gat is niet precies. Een pen of een schroef vraagt een tweede gereedschap.', en: 'A drilled hole is not precise. A pin or a screw asks for a second tool.', focus: null,
          say: { nl: 'Een geboord gat is een paar honderdsten te groot. Moet er een pen precies in passen, of een schroef, dan komt er een tweede gereedschap achteraan.',
            en: 'A drilled hole is a few hundredths too big. If a pin has to fit it exactly, or a screw, a second tool follows.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.9, title: { nl: 'Ruimen', en: 'Reaming' },
      beats: [
        { nl: 'Voor Ø{n:10} {t:H7|H7} boor je eerst Ø{n:9.8}. De ruimer haalt de laatste {n:0.2} mm weg.', en: 'For Ø{n:10} {t:H7|H7} you first drill Ø{n:9.8}. The reamer takes off the last {n:0.2} mm.', cue: { H7: 'rim' }, focus: ['rim'], points: ['t3.1'],
          say: { nl: 'Voor een passend gat boor je iets te klein. Een ruimer haalt dan de laatste {n:0.1} tot {n:0.3} millimeter op de diameter weg. Voor {n:10} millimeter in {t:H7|H7} boor je op {n:9.8} en ruim je op {n:10}.',
            en: 'For a fitted hole you drill slightly too small. A reamer then takes off the last {n:0.1} to {n:0.3} millimetres on the diameter. For {n:10} millimetres in {t:H7|H7} you drill at {n:9.8} and ream at {n:10}.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.9, title: { nl: 'De H7-band', en: 'The H7 band' },
      beats: [
        { nl: 'H7 volgens ISO 286: de H zegt nooit kleiner dan de maat, de 7 hoe breed de band is.', en: 'H7 under ISO 286: the H says never smaller than the size, the 7 how wide the band is.', cue: { H7: 'rim' }, focus: ['rim'], read: { nl: 'Ø{n:10} H7 = {n:10.000} … {n:10.015} mm', en: 'Ø{n:10} H7 = {n:10.000} … {n:10.015} mm' }, points: ['t1.1'],
          say: { nl: 'Een passend gat krijgt een tolerantie als een letter met een cijfer, volgens de norm ISO 286. H7 is de meest gebruikte voor gaten. De H zegt dat het gat nooit kleiner mag zijn dan de nominale maat, de kale maat op tekening. Het cijfer 7 zegt hoe breed de band is. Bij {n:10} millimeter is dat {n:0} tot plus {n:0.015}, bij {n:40} millimeter {n:0} tot plus {n:0.025}. Dit gat meet dus tussen {n:10.000} en {n:10.015} millimeter.',
            en: 'A fitted hole gets a tolerance like a letter with a number, under the standard ISO 286. H7 is the most used for holes. The H says that the hole may never be smaller than the nominal size, the bare size on the drawing. The number 7 says how wide the band is. At {n:10} millimetres that is {n:0} to plus {n:0.015}, at {n:40} millimetres {n:0} to plus {n:0.025}. So this hole measures between {n:10.000} and {n:10.015} millimetres.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.9, title: { nl: 'De passing', en: 'The fit' },
      beats: [
        { nl: 'Gat en pen samen heten de {t:Passing|passing}. H7/g6: de pen schuift erin.', en: 'Hole and pin together are called the {t:Fit|fit}. H7/g6: the pin slides in.', cue: { Passing: 'pin' }, focus: ['pin'], points: ['t1.2', 't2.1'],
          say: { nl: 'De as of pen die erin gaat heeft ook zo’n code. Samen heten ze een {t:Passing|passing}. De passing bepaalt hoe het aanvoelt. Bij H7 over g6 schuift de pen erin. Dat is een spelingspassing. Bij H7 over p6 is de pen iets dikker dan het gat. Hij moet erin geperst worden en zit dan vast. Dat is een perspassing.',
            en: 'The shaft or pin that goes in also has such a code. Together they are called a {t:Fit|fit}. The fit decides how it feels. With H7 over g6 the pin slides in. That is a clearance fit. With H7 over p6 the pin is slightly thicker than the hole. It has to be pressed in and then stays put. That is an interference fit.' } },
        { nl: 'Een H7-gat controleer je met een gaat/gaat-niet-kaliber: de ene pen erin, de andere niet.', en: 'You check an H7 hole with a go/no-go gauge: one pin goes in, the other does not.', focus: null, points: ['t2.2'],
          say: { nl: 'Bij de machine controleer je een H7-gat vaak met een gaat gaat-niet-kaliber. De ene pen moet erin, de andere niet. Je leest geen getal af, dus het is snel en moeilijk fout te doen.',
            en: 'At the machine you often check an H7 hole with a go no-go gauge. One pin has to go in, the other not. You read off no number, so it is quick and hard to get wrong.' } },
      ],
    },
    {
      id: 's5', lesson: L2, level: 2, still: 0.97, title: { nl: 'Tappen', en: 'Tapping' },
      beats: [
        { nl: 'Voor M{n:8} boor je eerst een {t:Kerngat|kerngat} van Ø{n:6.8}: de maat min de spoed van {n:1.25} mm.', en: 'For M{n:8} you first drill a {t:Tap drill hole|tap drill hole} of Ø{n:6.8}: the size minus the pitch of {n:1.25} mm.', cue: { Kerngat: 'rim' }, focus: ['rim'], points: ['t4.1'],
          say: { nl: 'Voor schroefdraad boor je eerst het {t:Kerngat|kerngat}. Dat is de maat van de schroef min de spoed, de afstand tussen twee gangen. Voor M{n:8}, met een spoed van {n:1.25} millimeter, komt dat op {n:6.75}. In de praktijk is het een boor van {n:6.8}.',
            en: 'For a thread you first drill the {t:Tap drill hole|tap drill hole}. That is the size of the screw minus the pitch, the distance between two turns. For M{n:8}, with a pitch of {n:1.25} millimetres, that comes to {n:6.75}. In practice it is a {n:6.8} drill.' } },
        { nl: 'Daarna snijdt de tap de schroefdraad: {t:Tappen|tappen}. Taps breken makkelijk.', en: 'Then the tap cuts the thread: {t:Tapping|tapping}. Taps break easily.', cue: { Tappen: 'tool' }, focus: ['tool'], points: ['t4.2'],
          say: { nl: 'Daarna snijdt een tap de draad. Dat heet {t:Tappen|tappen}. Taps breken makkelijk, vooral in een blind gat waar de spanen niet weg kunnen. Een gebroken tap in een bijna klaar werkstuk betekent vaak afkeur.',
            en: 'Then a tap cuts the thread. That is called {t:Tapping|tapping}. Taps break easily, above all in a blind hole where the chips cannot get away. A broken tap in an almost finished workpiece often means scrap.' } },
      ],
    },
    {
      id: 's6', lesson: L2, level: 2, still: 0.97, title: { nl: 'Kotteren', en: 'Boring' },
      beats: [
        { nl: 'Een groot passend gat, zoals Ø{n:40} H7, draait een kotterkop uit: {t:Kotteren|kotteren}.', en: 'A large fitted hole, such as Ø{n:40} H7, is opened up by a boring head: {t:Boring|boring}.', cue: { Kotteren: 'tool' }, focus: ['tool'], read: { nl: 'Ø{n:40} H7: tolerantie {n:0} tot +{n:0.025} mm', en: 'Ø{n:40} H7: tolerance {n:0} to +{n:0.025} mm' }, points: ['t3.2'],
          say: { nl: 'Grotere passende gaten, zoals {n:40} H7 voor een lager, maak je met een kotterkop. Dat heet {t:Kotteren|kotteren}. Een kotterkop heeft één verstelbare snijkant, die het voorgeboorde gat uitdraait. Die snijkant is op een paar micron in te stellen. Een micron is een duizendste van een millimeter.',
            en: 'Larger fitted holes, such as {n:40} H7 for a bearing, you make with a boring head. That is called {t:Boring|boring}. A boring head has one adjustable cutting edge, which turns out the pre-drilled hole. That cutting edge can be set to a few microns. A micron is a thousandth of a millimetre.' } },
      ],
    },
    {
      id: 's7', lesson: L2, level: 2, still: 0.97, title: { nl: 'Een plaat met pasgaten en draad', en: 'A plate with dowel holes and threads' },
      beats: [
        { nl: 'Een stalen plaat: twee paspengaten Ø{n:10} H7 en vier draadgaten M{n:8}.', en: 'A steel plate: two dowel holes Ø{n:10} H7 and four threaded holes M{n:8}.', focus: null, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld krijgt een stalen plaat twee paspengaten van {n:10} millimeter H7, voor pennen die de plaat precies op zijn plek zetten, en vier draadgaten M{n:8}.',
            en: 'In the example a steel plate gets two dowel holes of {n:10} millimetres H7, for pins that set the plate exactly in place, and four threaded holes M{n:8}.' } },
        { nl: 'Paspengaten: aanboren, boren Ø{n:9.8}, ruimen Ø{n:10} H7. Tussen {n:10.000} en {n:10.015} mm.', en: 'Dowel holes: spot, drill Ø{n:9.8}, ream Ø{n:10} H7. Between {n:10.000} and {n:10.015} mm.', focus: null, read: { nl: 'Ø{n:9.8} → Ø{n:10} H7 · {n:10.000} … {n:10.015} mm', en: 'Ø{n:9.8} → Ø{n:10} H7 · {n:10.000} … {n:10.015} mm' }, points: ['ex.text.2'],
          say: { nl: 'Bij de paspengaten eerst aanboren, dan boren op {n:9.8} en ruimen op {n:10} H7. Het gat moet dan tussen {n:10.000} en {n:10.015} millimeter meten. De ruimer haalt {n:0.2} millimeter op de diameter weg. Dat blijft binnen de {n:0.1} tot {n:0.3} die leveranciers aanraden.',
            en: 'For the dowel holes first spot, then drill at {n:9.8} and ream at {n:10} H7. The hole must then measure between {n:10.000} and {n:10.015} millimetres. The reamer takes {n:0.2} millimetres off the diameter. That stays within the {n:0.1} to {n:0.3} that suppliers recommend.' } },
        { nl: 'Draadgaten: aanboren, kerngat Ø{n:6.8}, tappen M{n:8}. Vijf gereedschappen voor zes gaten.', en: 'Threaded holes: spot, tap drill hole Ø{n:6.8}, tap M{n:8}. Five tools for six holes.', focus: null, points: ['ex.text.3'],
          say: { nl: 'Bij de draadgaten eerst aanboren, dan het kerngat op {n:6.8} en tappen met M{n:8}. Controle gaat met een gaat gaat-niet-pen van {n:10} H7 voor de paspengaten en een draadkaliber, een thread gauge, voor de M{n:8}. Dat zijn vijf gereedschappen voor zes gaten.',
            en: 'For the threaded holes first spot, then the tap drill hole at {n:6.8} and tap with M{n:8}. The check uses a go no-go pin of {n:10} H7 for the dowel holes and a thread gauge for the M{n:8}. That is five tools for six holes.' } },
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

// the room scenes this film draws: the opening, reaming and the H7 band show room scene 3 (reaming to H7, in parts), the fit holds its end; tapping and boring room scene 4 (two parts); the example holds the end of 4 under cards
const OLD = [2, 2, 2, 2, 3, 3, 3];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
