// Dev tool, not shipped. Builds the lesson film "Frezen: de strategie / Milling: the strategy" for the lesson
// eng.machining.millstrategy (level 3 of the milling topic of Verspanen). Film split (11 Dec 2026): the old film "Frezen"
// served four lessons; this lesson now has its own film from the old scenes 5 and 6 (climb and conventional milling,
// chip thinning, the trochoidal tool path), a short opening, and gap beats for the points the old scenes missed (the
// formula behind the thinning, what the process engineer weighs, the questions, the example of the steel pocket). The
// machine, its drawing and the stage library are shared with the other milling films (films/eng.machining.milling/room.mjs,
// stage-lib.js).
//
//   node films/eng.machining.millstrategy/build.mjs            build the page
//   node films/eng.machining.millstrategy/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.millstrategy.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.milling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.millstrategy';
const L3 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Frezen: de strategie', en: 'Milling: the strategy' },
  lessons: [L3],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L3, level: 3, still: 0.5, title: { nl: 'Het hapje van de tand', en: 'The bite of the tooth' },
      beats: [
        { nl: 'Een vingerfrees snijdt staal. Hoe dik is het hapje van elke tand?', en: 'An end mill cuts steel. How thick is the bite of each tooth?', focus: null,
          say: { nl: 'Een vingerfrees draait door een stalen blok, en elke tand neemt een hapje spaan. Hoe dik dat hapje is, hangt af van hoe de tand het materiaal in gaat.',
            en: 'An end mill turns through a steel block, and each tooth takes a bite of chip. How thick that bite is depends on how the tooth enters the material.' } },
      ],
    },
    {
      id: 's2', lesson: L3, level: 3, still: 0.5, title: { nl: 'Meelopend of tegenlopend', en: 'Climb or conventional' },
      beats: [
        { nl: 'Bij {t:Meelopend frezen|meelopend frezen} gaat de tand dik het materiaal in en komt hij er dun uit.', en: 'In {t:Climb milling|climb milling} the tooth enters the material thick and leaves thin.', cue: { 'Meelopend frezen': 'climb' }, focus: ['climb'], points: ['t1.1'],
          say: { nl: 'Kijk naar één tand. Bij {t:Meelopend frezen|meelopend frezen} gaat hij dik het materiaal in en komt hij er dun uit.',
            en: 'Watch one tooth. In {t:Climb milling|climb milling} it enters the material thick and leaves it thin.' } },
        { nl: 'Bij {t:Tegenlopend frezen|tegenlopend frezen} begint hij op nul en schuurt hij. Op CNC is meelopend standaard.', en: 'In {t:Conventional milling|conventional milling} it starts at zero and rubs first. On CNC, climb is standard.', cue: { 'Tegenlopend frezen': 'conv' }, focus: ['conv'], points: ['t1.1', 't1.2'],
          say: { nl: 'Bij {t:Tegenlopend frezen|tegenlopend frezen} is het andersom. De tand begint op nul dikte, schuurt even over het oppervlak en eindigt dik. Op een moderne CNC-machine is meelopend de standaard, met minder warmte, een langere standtijd en een beter oppervlak. Tegenlopend kies je nog op een oude machine met speling in de aandrijving van de tafel. Meelopend kan die tafel naar voren rukken.',
            en: 'In {t:Conventional milling|conventional milling} it is the other way round. The tooth starts at zero thickness, rubs over the surface for a moment and ends thick. On a modern CNC machine climb is the standard, with less heat, a longer tool life and a better surface. You still choose conventional on an old machine with play in the table drive. Climb can jerk that table forward.' } },
      ],
    },
    {
      id: 's3', lesson: L3, level: 3, still: 0.85, title: { nl: 'Spaanverdunning', en: 'Chip thinning' },
      beats: [
        { nl: 'Zit de frees maar een stukje in het materiaal, dan is de spaan dunner dan fz: {t:Spaanverdunning|spaanverdunning}.', en: 'If the cutter sits only a little in the material, the chip is thinner than fz: {t:Chip thinning|chip thinning}.', cue: { Spaanverdunning: 'thin' }, focus: ['thin'], read: { nl: 'hex = 2 × fz × √(D × ae − ae²) / D', en: 'hex = 2 × fz × √(D × ae − ae²) / D' }, points: ['t2.1'],
          say: { nl: 'Zit de frees maar een klein stukje in het materiaal, dan wordt de spaan dunner dan de voeding per tand. Dat is {t:Spaanverdunning|spaanverdunning}. De maximale spaandikte volgt uit de voeding per tand, de diameter en de snedebreedte.',
            en: 'If the cutter sits only a small bit in the material, the chip gets thinner than the feed per tooth. That is {t:Chip thinning|chip thinning}. The maximum chip thickness follows from the feed per tooth, the diameter and the width of cut.' } },
        { nl: 'Ø{n:10}, ae {n:1} mm: de spaan is {n:0.6} × fz. Vul je de fz uit de catalogus in, dan schraapt de frees.', en: 'Ø{n:10}, ae {n:1} mm: the chip is {n:0.6} × fz. Enter the fz from the catalogue and the cutter rubs.', focus: ['thin'], read: { nl: 'Ø{n:10} · ae {n:1} mm → hex {n:0.6} × fz', en: 'Ø{n:10} · ae {n:1} mm → hex {n:0.6} × fz' }, points: ['t2.2'],
          say: { nl: 'Bij een frees van {n:10} millimeter en een snedebreedte van {n:1} millimeter is de spaan nog maar {n:0.6} keer de voeding per tand. Vul je de waarde uit de catalogus gewoon in, dan schraapt de frees. Dus verhoog je de voeding per tand, tot de echte spaan weer klopt.',
            en: 'With a cutter of {n:10} millimetres and a width of cut of {n:1} millimetre, the chip is only {n:0.6} times the feed per tooth. Simply enter the value from the catalogue and the cutter rubs. So you raise the feed per tooth until the real chip is right again.' } },
      ],
    },
    {
      id: 's4', lesson: L3, level: 3, still: 0.85, title: { nl: 'Trochoïdaal frezen', en: 'Trochoidal milling' },
      beats: [
        { nl: '{t:Trochoïdaal frezen|Trochoïdaal frezen}: kleine ronde banen, maar {n:5} tot {n:15}% van de diameter opzij.', en: '{t:Trochoidal milling|Trochoidal milling}: small round paths, only {n:5} to {n:15}% of the diameter sideways.', cue: { 'Trochoïdaal frezen': 'troch' }, focus: ['troch'], points: ['t3.1'],
          say: { nl: 'CAM-software, het programma dat de route van het gereedschap plant, kan een sleuf of kamer frezen met kleine ronde banen. Dat is {t:Trochoïdaal frezen|trochoïdaal frezen}. De frees zit maar zo’n {n:5} tot {n:15} procent van zijn diameter opzij in het materiaal, maar snijdt over bijna zijn hele lengte. Leveranciers noemen het ook adaptief of dynamisch frezen.',
            en: 'CAM software, the program that plans the route of the tool, can mill a slot or pocket with small round paths. That is {t:Trochoidal milling|trochoidal milling}. The cutter sits only about {n:5} to {n:15} percent of its diameter sideways in the material, but cuts along almost its whole length. Suppliers also call it adaptive or dynamic milling.' } },
        { nl: 'Elke tand snijdt kort: warmte en kracht blijven laag, bij een veel hogere tafelvoeding.', en: 'Each tooth cuts only briefly: heat and force stay low, at a much higher table feed.', focus: ['troch'], points: ['t3.2'],
          say: { nl: 'Omdat elke tand maar kort snijdt, blijven warmte en kracht laag. Zo gebruik je de hele snijkant in plaats van alleen de punt. Met een veel hogere tafelvoeding en een langere standtijd.',
            en: 'Because each tooth cuts only briefly, heat and force stay low. That way you use the whole cutting edge instead of only the tip. With a much higher table feed and a longer tool life.' } },
      ],
    },
    {
      id: 's5', lesson: L3, level: 3, still: 0.9, title: { nl: 'Wat de procesengineer afweegt', en: 'What the process engineer weighs' },
      beats: [
        { nl: 'Een volle sleuf belast de frees rondom. Trochoïdaal haalt meer volume, maar het programma wordt langer.', en: 'A full slot loads the cutter all round. Trochoidal gets more volume, but the program gets longer.', focus: null, points: ['t4.1'],
          say: { nl: 'Wat weegt de procesengineer af? Een volle sleuf in één keer belast de frees rondom en geeft makkelijk trilling. Trochoïdaal haalt vaak meer volume per minuut. Maar het programma wordt langer, en de machine moet snel kunnen versnellen in de bochten.',
            en: 'What does the process engineer weigh up? A full slot in one go loads the cutter all round and easily causes vibration. Trochoidal often gets more volume per minute. But the program gets longer, and the machine has to be able to accelerate fast in the bends.' } },
        { nl: 'Goede vragen: is fz gecorrigeerd voor ae? Hoeveel snijlengte? Wat zegt het volume?', en: 'Good questions: is fz corrected for ae? How much cutting length? What does the volume say?', focus: null, points: ['t4.2'],
          say: { nl: 'Goede vragen bij een strategiekeuze. Is de voeding gecorrigeerd voor de snedebreedte? Hoeveel van de snijlengte gebruiken we? En wat zegt het verspaningsvolume, niet de tafelvoeding, van de oude en de nieuwe aanpak?',
            en: 'Good questions when choosing a strategy. Is the feed corrected for the width of cut? How much of the cutting length do we use? And what does the metal removal rate, not the table feed, say about the old and the new approach?' } },
      ],
    },
    {
      id: 's6', lesson: L3, level: 3, still: 0.9, title: { nl: 'Een kamer in staal', en: 'A pocket in steel' },
      beats: [
        { nl: 'Kamer in staal, trochoïdaal: Ø{n:10}, {n:4} tanden, {n:6000} omw/min, ae {n:1} mm, fz {n:0.05}: {n:1200} mm/min.', en: 'Pocket in steel, trochoidal: Ø{n:10}, {n:4} teeth, {n:6000} rpm, ae {n:1} mm, fz {n:0.05}: {n:1200} mm/min.', focus: null, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld wordt een kamer in staal trochoïdaal gefreesd, met een vingerfrees van {n:10} millimeter met {n:4} tanden op {n:6000} toeren per minuut. De snedebreedte is {n:1} millimeter. De catalogus geeft een spaandikte van {n:0.05} millimeter, en de programmeur vult die als voeding per tand in. Dat geeft een tafelvoeding van {n:1200} millimeter per minuut.',
            en: 'In the example a pocket in steel is milled trochoidally, with an end mill of {n:10} millimetres with {n:4} teeth at {n:6000} revolutions per minute. The width of cut is {n:1} millimetre. The catalogue gives a chip thickness of {n:0.05} millimetres, and the programmer enters that as the feed per tooth. That gives a table feed of {n:1200} millimetres per minute.' } },
        { nl: 'Maar de echte spaan is {n:0.6} × fz, dus {n:0.03} mm. De frees schraapt en slijt snel.', en: 'But the real chip is {n:0.6} × fz, so {n:0.03} mm. The cutter rubs and wears fast.', focus: ['thin'], points: ['ex.text.2'],
          say: { nl: 'Maar bij een snedebreedte van {n:1} millimeter is de echte spaan {n:0.6} keer de voeding per tand, dus maar {n:0.03} millimeter. De frees schraapt en slijt snel.',
            en: 'But with a width of cut of {n:1} millimetre the real chip is {n:0.6} times the feed per tooth, so only {n:0.03} millimetres. The cutter rubs and wears fast.' } },
        { nl: 'Welke fz en welke tafelvoeding geven weer een spaan van {n:0.05} mm?', en: 'Which fz and which table feed give a chip of {n:0.05} mm again?', focus: null, points: ['ex.ask'],
          say: { nl: 'Welke voeding per tand en welke tafelvoeding horen hierbij, zodat de echte spaan weer {n:0.05} millimeter is?',
            en: 'Which feed per tooth and which table feed go with that, so that the real chip is {n:0.05} millimetres again?' } },
        { nl: 'fz {n:0.083} mm, tafelvoeding {n:2000} mm/min: zo’n {n:67}% sneller dan eerst.', en: 'fz {n:0.083} mm, table feed {n:2000} mm/min: about {n:67}% faster than before.', focus: null, points: ['ex.reveal.1'],
          say: { nl: 'De voeding per tand moet omhoog naar {n:0.083} millimeter. De tafelvoeding wordt dan {n:2000} millimeter per minuut, zo’n {n:67} procent sneller dan eerst.',
            en: 'The feed per tooth has to go up to {n:0.083} millimetres. The table feed then becomes {n:2000} millimetres per minute, about {n:67} percent faster than before.' } },
        { nl: 'Eng voor de operator, maar de frees snijdt nu echt en gaat langer mee. Probeer het op één kamer.', en: 'Scary for the operator, but the cutter now really cuts and lasts longer. Try it on one pocket.', focus: null, points: ['ex.reveal.2'],
          say: { nl: 'Dat voelt eng voor de operator. Maar de frees snijdt nu echt en gaat langer mee. Probeer het op één kamer, kijk naar de spanen en de spilbelasting, en leg de nieuwe waarden vast in de gereedschapsbibliotheek van de CAM-software. Dan gebruikt de volgende programmeur ze ook.',
            en: 'That feels scary to the operator. But the cutter now really cuts and lasts longer. Try it on one pocket, look at the chips and the spindle load, and record the new values in the tool library of the CAM software. Then the next programmer uses them too.' } },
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

// the room scenes this film draws: the opening and the two directions show room scene 5 (the two loupes), the rest room scene 6 (a light side cut, then the trochoidal slot); the last three scenes sit under cards
const OLD = [4, 4, 5, 5, 5, 5];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
