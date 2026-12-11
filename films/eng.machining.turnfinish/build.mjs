// Dev tool, not shipped. Builds the lesson film "Nabewerken: ruwheid, spanen en slanke assen / Finishing: roughness,
// chips and slender shafts" for the lesson eng.machining.turnfinish (level 3 of the turning topic of Verspanen). Film
// split (11 Dec 2026): a short opening, then the old scenes 5 to 7, with gap beats for the points the old scenes missed
// (the groove as the feed, the roughness Ra, the rule of thumb with its worked example, the chip breaker window and
// what to do under it, the clamping of a slender shaft). The lathe and the stage library are shared with the other
// turning films (films/eng.machining.turning/room.mjs, stage-lib.js).
//
//   node films/eng.machining.turnfinish/build.mjs            build the page
//   node films/eng.machining.turnfinish/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.turnfinish.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, C, css, label, stageScriptOf, k } from '../eng.machining.turning/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.turnfinish';
const L3 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Nabewerken: ruwheid, spanen en slanke assen', en: 'Finishing: roughness, chips and slender shafts' },
  lessons: [L3],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'] },
  scenes: [
    {
      id: 's1', lesson: L3, level: 3, still: 0.8, title: { nl: 'Nabewerken', en: 'Finishing' },
      beats: [
        { nl: 'Na het voordraaien volgt de nabewerking: nu telt het oppervlak.', en: 'After roughing comes finishing: now the surface counts.', focus: ['insert'],
          say: { nl: 'De as is voorgedraaid. Nu volgt de laatste snede, de nabewerking. Daar telt niet hoeveel metaal eraf gaat, maar wat er op het oppervlak achterblijft.',
            en: 'The shaft has been rough turned. Now comes the last cut, the finishing pass. What counts there is not how much metal comes off, but what is left on the surface.' } },
      ],
    },
    {
      id: 's2', lesson: L3, level: 3, still: 0.3, title: { nl: 'Hoekradius en ruwheid', en: 'Nose radius and roughness' },
      beats: [
        { nl: 'De plaat laat een fijn spoor achter. De afstand tussen twee groeven is de voeding.', en: 'The insert leaves a fine track. The distance between two grooves is the feed.', focus: ['nose'], points: ['t1.1'],
          say: { nl: 'Bij nadraaien laat de wisselplaat een spoor achter, als de groef in een grammofoonplaat. Het is een fijne schroeflijn. De afstand tussen twee groeven is de voeding per omwenteling.',
            en: 'When finishing, the insert leaves a track like the groove in a gramophone record. It is a fine helix. The distance between two grooves is the feed per revolution.' } },
        { nl: 'De ronde punt is de {t:Hoekradius|hoekradius}: {n:0.4}, {n:0.8} of {n:1.2} mm. Groter is gladder.', en: 'The rounded tip is the {t:Nose radius|nose radius}: {n:0.4}, {n:0.8} or {n:1.2} mm. Larger is smoother.', cue: { Hoekradius: 'nose' }, focus: ['nose'], points: ['t1.2'],
          say: { nl: 'De punt van de wisselplaat is afgerond. Die ronding heet de {t:Hoekradius|hoekradius}, meestal {n:0.4}, {n:0.8} of {n:1.2} millimeter. Een grotere hoekradius maakt de groefjes ondieper, dus het oppervlak gladder. Meer voeding zet de groefjes verder uit elkaar en maakt ze dieper.',
            en: 'The tip of the insert is rounded. That rounding is the {t:Nose radius|nose radius}, usually {n:0.4}, {n:0.8} or {n:1.2} millimetres. A larger nose radius makes the grooves shallower, so the surface smoother. More feed spreads the grooves further apart and makes them deeper.' } },
        { nl: 'Ruwheid geef je op als Ra: de gemiddelde afwijking van de middellijn, in µm.', en: 'You give roughness as Ra: the average deviation from the centre line, in µm.', focus: ['nose'], points: ['t1.3'],
          say: { nl: 'Ruwheid geef je op als Ra. Dat is de gemiddelde afwijking van de middellijn van het oppervlak, in micrometer. Een micrometer is een duizendste van een millimeter.',
            en: 'You give roughness as Ra. That is the average deviation of the surface from its centre line, in micrometres. A micrometre is a thousandth of a millimetre.' } },
        { nl: 'Vuistregel: Ra ≈ f² / ({n:32} × r) × {n:1000}. Bij f {n:0.2} en r {n:0.8}: {n:1.56} µm.', en: 'Rule of thumb: Ra ≈ f² / ({n:32} × r) × {n:1000}. At f {n:0.2} and r {n:0.8}: {n:1.56} µm.', focus: ['nose'], read: { nl: '{n:0.04} / {n:25.6} × {n:1000} = {n:1.56} µm', en: '{n:0.04} / {n:25.6} × {n:1000} = {n:1.56} µm' }, points: ['t2.1'],
          say: { nl: 'Er is een vuistregel uit de vakliteratuur. De ruwheid volgt uit de voeding en de hoekradius. Bij een voeding van {n:0.2} en een radius van {n:0.8} is dat zo’n {n:1.56} micrometer.',
            en: 'There is a rule of thumb from the trade literature. The roughness follows from the feed and the nose radius. At a feed of {n:0.2} and a radius of {n:0.8} that is about {n:1.56} micrometres.' } },
        { nl: 'Let op het kwadraat: halveer de voeding en Ra wordt een kwart. In de praktijk tot twee keer hoger.', en: 'Mind the square: halve the feed and Ra becomes a quarter. In practice up to twice as high.', focus: ['nose'], points: ['t2.2'],
          say: { nl: 'Let op het kwadraat. Halveer je de voeding, dan wordt Ra een kwart. Dit is de theoretische waarde van een scherpe plaat in een stijve opspanning. In de praktijk meet je vaak hoger, tot zo’n twee keer, door slijtage en trilling.',
            en: 'Mind the square. Halve the feed and Ra becomes a quarter. This is the theoretical value of a sharp insert in a rigid set-up. In practice you often measure higher, up to about twice as much, because of wear and vibration.' } },
        { nl: 'Voorbeeld Ø{n:40}, Ra {n:1.6} µm: f {n:0.25} en r {n:0.8} geeft {n:2.4} µm. Te ruw.', en: 'Example Ø{n:40}, Ra {n:1.6} µm: f {n:0.25} and r {n:0.8} gives {n:2.4} µm. Too rough.', focus: ['nose'], read: { nl: '{n:0.25}² / ({n:32} × {n:0.8}) × {n:1000} = {n:0.0625} / {n:25.6} × {n:1000} = {n:2.4} µm', en: '{n:0.25}² / ({n:32} × {n:0.8}) × {n:1000} = {n:0.0625} / {n:25.6} × {n:1000} = {n:2.4} µm' }, points: ['ex.text.1', 'ex.text.2'],
          say: { nl: 'In het voorbeeld moet een as van {n:40} millimeter in C45 een Ra van {n:1.6} micrometer halen. C45 is een gangbaar middelhard staal. De insteller draait na met een radius van {n:0.8} en een voeding van {n:0.25}. Theoretisch geeft dat {n:2.4} micrometer. Dat is te ruw, nog voordat er slijtage bij komt. Het team mikt op de helft van de tekeningwaarde, {n:0.8} micrometer.',
            en: 'In the example a shaft of {n:40} millimetres in C45 has to reach an Ra of {n:1.6} micrometres. C45 is a common medium-hard steel. The setter finishes with a radius of {n:0.8} and a feed of {n:0.25}. Theoretically that gives {n:2.4} micrometres. That is too rough, even before wear is added. The team aims at half the drawing value, {n:0.8} micrometres.' } },
        { nl: 'Welke voeding geeft {n:0.8} µm? f ≈ {n:0.14}: {n:0.77} µm, maar de nabewerking duurt {n:1.8} keer zo lang.', en: 'Which feed gives {n:0.8} µm? f ≈ {n:0.14}: {n:0.77} µm, but finishing takes {n:1.8} times as long.', focus: ['nose'], read: { nl: '√{n:0.02048} = {n:0.143} → f {n:0.14} · {n:0.77} µm · {n:0.25} / {n:0.14} = {n:1.8}×', en: '√{n:0.02048} = {n:0.143} → f {n:0.14} · {n:0.77} µm · {n:0.25} / {n:0.14} = {n:1.8}×' }, points: ['ex.ask', 'ex.reveal.1'],
          say: { nl: 'Welke voeding geeft met deze hoekradius theoretisch {n:0.8} micrometer? Dat reken je terug uit de formule. Het antwoord is zo’n {n:0.14} millimeter per omwenteling. Dat geeft {n:0.77} micrometer. De nabewerking duurt daardoor {n:1.8} keer zo lang.',
            en: 'Which feed gives {n:0.8} micrometres theoretically with this nose radius? You work that back from the formula. The answer is about {n:0.14} millimetres per revolution. That gives {n:0.77} micrometres. Finishing therefore takes {n:1.8} times as long.' } },
        { nl: 'Alternatief: r {n:1.2} en f {n:0.18} geeft {n:0.84} µm. Maar een grotere radius duwt harder.', en: 'Alternative: r {n:1.2} and f {n:0.18} gives {n:0.84} µm. But a larger radius pushes harder.', focus: ['nose'], read: { nl: '{n:0.0324} / {n:38.4} × {n:1000} = {n:0.84} µm', en: '{n:0.0324} / {n:38.4} × {n:1000} = {n:0.84} µm' }, points: ['ex.reveal.2'],
          say: { nl: 'Een alternatief is een hoekradius van {n:1.2} met een voeding van {n:0.18}. Dat geeft {n:0.84} micrometer. Maar een grotere radius duwt harder tegen het werkstuk. Op deze stijve as kan dat. Op een slanke as vraag je om chatter.',
            en: 'An alternative is a nose radius of {n:1.2} with a feed of {n:0.18}. That gives {n:0.84} micrometres. But a larger radius pushes harder against the workpiece. On this stiff shaft that is fine. On a slender shaft you are asking for chatter.' } },
      ],
    },
    {
      id: 's3', lesson: L3, level: 3, still: 0.3, title: { nl: 'De spaan breken', en: 'Breaking the chip' },
      beats: [
        { nl: 'De {t:Spaanbreker|spaanbreker} krult de spaan tot hij breekt, in een venster van voeding en snede.', en: 'The {t:Chip breaker|chip breaker} curls the chip until it breaks, inside a window of feed and depth of cut.', cue: { Spaanbreker: 'breaker' }, focus: ['breaker'], points: ['t3.1'],
          say: { nl: 'Op de bovenkant van de wisselplaat zit een vormpje, de {t:Spaanbreker|spaanbreker}. Dat krult de spaan om tot hij breekt. Elke spaanbreker werkt in een venster van voeding en snedediepte. De catalogus tekent dat als een vlakje.',
            en: 'On top of the insert is a small shape, the {t:Chip breaker|chip breaker}. It curls the chip over until it breaks. Every chip breaker works inside a window of feed and depth of cut. The catalogue draws that as a small area.' } },
        { nl: 'Onder dat venster: slierten krassen het oppervlak. Andere plaat, meer snede of kleinere radius.', en: 'Below that window: strings scratch the surface. Another insert, more cut or a smaller radius.', focus: ['breaker'], points: ['t3.2'],
          say: { nl: 'Bij nadraaien zit je met weinig voeding en snedediepte vaak onder dat venster. Dan krijg je lange slierten die om het werkstuk draaien en het oppervlak krassen. Leveranciers raden een wisselplaat met een nabewerkingsspaanbreker aan, iets meer snedediepte of voeding, of een kleinere hoekradius.',
            en: 'When finishing, with little feed and depth of cut, you are often below that window. Then you get long strings that wind round the workpiece and scratch the surface. Suppliers advise an insert with a finishing chip breaker, a little more depth of cut or feed, or a smaller nose radius.' } },
      ],
    },
    {
      id: 's4', lesson: L3, level: 3, still: 0.92, title: { nl: 'Slanke assen', en: 'Slender shafts' },
      beats: [
        { nl: '{t:Slankheid|Slankheid} is de {t:Uitsteeklengte|uitsteeklengte} gedeeld door de diameter: {n:160} / {n:20} = {n:8} × D.', en: '{t:Slenderness|Slenderness} is the {t:Overhang|overhang} divided by the diameter: {n:160} / {n:20} = {n:8} × D.', cue: { Slankheid: 'ld', Uitsteeklengte: 'overhang' }, focus: ['ld', 'overhang'], read: { nl: 'L / D = {n:160} / {n:20} = {n:8} × D', en: 'L / D = {n:160} / {n:20} = {n:8} × D' }, points: ['t4.1'],
          say: { nl: 'Een as die ver uit de klauwplaat steekt, buigt weg onder de beitel of gaat trillen. De maat die telt is de {t:Slankheid|slankheid}. Dat is de {t:Uitsteeklengte|uitsteeklengte}, hoe ver het deel vrij uitsteekt, gedeeld door de diameter. Hier is dat {n:8} keer de diameter.',
            en: 'A shaft that sticks far out of the chuck bends away under the tool or starts to vibrate. The measure that counts is the {t:Slenderness|slenderness}. That is the {t:Overhang|overhang}, how far the part sticks out free, divided by the diameter. Here that is {n:8} times the diameter.' } },
        { nl: 'Tot zo’n {n:3} × D gaat het in de klauwplaat alleen. Daarboven steunt de {t:Losse kop|losse kop} het eind.', en: 'Up to about {n:3} × D the chuck holds it alone. Above that the {t:Tailstock|tailstock} supports the end.', cue: { 'Losse kop': 'tail' }, focus: ['tail'], points: ['t4.2'],
          say: { nl: 'Een vuistregel van machinebouwers. Tot zo’n {n:3} keer de diameter gaat het in de klauwplaat alleen. Daarboven steunt de {t:Losse kop|losse kop} het vrije eind met een center.',
            en: 'A rule of thumb from machine builders. Up to about {n:3} times the diameter the chuck manages alone. Above that the {t:Tailstock|tailstock} supports the free end with a centre.' } },
        { nl: 'Boven zo’n {n:6} × D komt er een {t:Bril|bril} bij: een steun met rollen halverwege.', en: 'Above about {n:6} × D a {t:Steady rest|steady rest} is added: a support with rollers halfway.', cue: { Bril: 'steady' }, focus: ['steady'], points: ['t4.2'],
          say: { nl: 'Boven zo’n {n:6} keer de diameter komt er een {t:Bril|bril} bij. Dat is een steun met rollen halverwege. Deze as heeft ze dus allebei nodig.',
            en: 'Above about {n:6} times the diameter a {t:Steady rest|steady rest} is added. That is a support with rollers halfway. So this shaft needs both.' } },
      ],
    },
  ],
  skip: [],
};

const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}

// the room scenes this film draws: the opening shows the cut (1), then the finishing pass with the magnifier (5), the chip breaker (6), the slender shaft (7)
const OLD = [0, 4, 5, 6];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
