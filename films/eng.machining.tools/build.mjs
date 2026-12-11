// Dev tool, not shipped. Builds the lesson film "Slijtage, koeling en gereedschapsbeheer / Wear, coolant and tool management"
// for the lesson eng.machining.tools (level 2 of the tooling topic of Verspanen). Film split (11 Dec 2026): the old film "De
// wisselplaat en zijn slijtage" served four lessons; this lesson now has its own film from the old scenes 5 and 6 (how an edge
// wears, coolant, presetting and the sister tool), a short opening, and gap beats for the points the old scenes missed (crater
// wear and chipping, the causes, the signs of wear, the tool life limit, a lean or fat emulsion and 70 bar, kitting, the
// questions about the limit, the worked example). The lathe, the bench and the stage library are shared with the other
// tooling films (films/eng.machining.tooling/room.mjs, stage-lib.js). The other three lessons of the family are text.
//
//   node films/eng.machining.tools/build.mjs            build the page
//   node films/eng.machining.tools/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.tools.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.tooling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.tools';
const L2 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Slijtage, koeling en gereedschapsbeheer', en: 'Wear, coolant and tool management' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.5, title: { nl: 'Hoe een snijkant slijt', en: 'How an edge wears' },
      beats: [
        { nl: 'Een snijkant slijt altijd. Hoe, en wanneer je wisselt, bepaalt hoeveel de machine echt snijdt.', en: 'A cutting edge always wears. How, and when you change it, decides how much the machine really cuts.', focus: null,
          say: { nl: 'Een snijkant slijt altijd. Hoe hij slijt, hoe je dat ziet en wanneer je hem wisselt, bepaalt hoeveel de machine echt kan snijden. Daar gaat dit filmpje over.',
            en: 'A cutting edge always wears. How it wears, how you see that and when you change it decides how much the machine can really cut. That is what this film is about.' } },
        { nl: '{t:Vrijloopslijtage|Vrijloopslijtage}: een dof randje langs de kant. Kolkslijtage: een kuiltje bovenop.', en: '{t:Flank wear|Flank wear}: a dull band along the edge. Crater wear: a hollow on top.', cue: { Vrijloopslijtage: 'wear' }, focus: ['wear'], points: ['t1.1'],
          say: { nl: 'Gereedschap slijt op verschillende manieren. Bij {t:Vrijloopslijtage|vrijloopslijtage} slijt de snijkant zelf weg. Je ziet een dof randje langs de kant, in de vergroting rechtsboven. Bij kolkslijtage ontstaat er een kuiltje bovenop, waar de hete spaan overheen schuurt.',
            en: 'Tools wear in different ways. With {t:Flank wear|flank wear} the cutting edge itself wears away. You see a dull band along the edge, in the magnifier at the top right. With crater wear a hollow forms on top, where the hot chip scrapes over it.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.5, title: { nl: 'Uitbrokkelen en opbouwsnede', en: 'Chipping and built-up edge' },
      beats: [
        { nl: 'Uitbrokkelen: stukjes springen uit de kant. Een {t:Opbouwsnede|opbouwsnede}: materiaal last zich vast.', en: 'Chipping: pieces break out of the edge. A {t:Built-up edge|built-up edge}: material welds on.', cue: { Opbouwsnede: 'bue' }, focus: ['bue'], points: ['t1.2'],
          say: { nl: 'Bij uitbrokkelen springen er stukjes uit de snijkant. Bij een {t:Opbouwsnede|opbouwsnede} last materiaal van het werkstuk zich vast op de snijkant, vaak bij aluminium en zacht staal. Elk type wijst naar een andere oorzaak. Snelheid, warmte, trilling of plakken.',
            en: 'With chipping, small pieces break out of the cutting edge. With a {t:Built-up edge|built-up edge} material of the workpiece welds onto the cutting edge, often with aluminium and soft steel. Each type points to a different cause. Speed, heat, vibration or sticking.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.5, title: { nl: 'Zien en horen', en: 'Seeing and hearing' },
      beats: [
        { nl: 'Slijtage groeit eerst langzaam, dan snel. Maatverloop, bramen en een stijgende {t:Spilbelasting|spilbelasting}.', en: 'Wear grows slowly at first, then fast. Drifting sizes, burrs and a rising {t:Spindle load|spindle load}.', cue: { Spilbelasting: 'load' }, focus: ['load'], points: ['t2.1'],
          say: { nl: 'Slijtage groeit eerst langzaam, dan snel. Je ziet het aan maatverloop, een slechter oppervlak, bramen en een stijgende {t:Spilbelasting|spilbelasting}. Bramen zijn scherpe randjes aan de kanten. De motor moet harder werken, en de besturing toont dat als percentage.',
            en: 'Wear grows slowly at first, then fast. You see it in drifting sizes, a worse surface, burrs and a rising {t:Spindle load|spindle load}. Burrs are sharp little edges on the sides. The motor has to work harder, and the control shows that as a percentage.' } },
        { nl: 'Vaak hoor je het eerst: de snede klinkt harder of piept. Daarna breekt het gereedschap.', en: 'You often hear it first: the cut sounds louder or squeals. Then the tool breaks.', focus: null, points: ['t2.2'],
          say: { nl: 'Vaak hoor je het eerst. De snede klinkt harder of gaat piepen. Daarna breekt het gereedschap, en dat kan het stuk afkeuren en de machine beschadigen.',
            en: 'You often hear it first. The cut sounds louder or starts to squeal. Then the tool breaks, and that can scrap the part and damage the machine.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.5, title: { nl: 'De standtijdgrens en de zuster', en: 'The tool life limit and the sister' },
      beats: [
        { nl: 'Standtijd in snijminuten of stuks, bijv. {n:15} min of {n:120} stuks. Op de grens: {t:Zustergereedschap|zustergereedschap}.', en: 'Tool life in cutting minutes or parts, e.g. {n:15} min or {n:120} parts. At the limit: {t:Sister tool|sister tool}.', cue: { Zustergereedschap: 'sister' }, focus: ['sister'], points: ['t3.1'],
          say: { nl: 'De standtijd zet je in snijminuten of in stuks per snijkant, bijvoorbeeld {n:15} minuten of {n:120} stuks. De besturing telt mee. Op de grens roept hij een {t:Zustergereedschap|zustergereedschap} op, een identiek reservegereedschap in het magazijn, de gereedschapsopslag van de machine. Of hij stopt voor een wissel.',
            en: 'You set the tool life in cutting minutes or in parts per cutting edge, for example {n:15} minutes or {n:120} parts. The control counts along. At the limit it calls up a {t:Sister tool|sister tool}, an identical spare tool in the magazine, the tool storage of the machine. Or it stops for a change.' } },
      ],
    },
    {
      id: 's5', lesson: L2, level: 2, still: 0.5, title: { nl: 'Te laat, te vroeg', en: 'Too late, too early' },
      beats: [
        { nl: 'Te laat is afkeur, te vroeg verspilt snijkanten. Plaat €{n:12}, {n:4} kanten: €{n:3} per kant.', en: 'Too late is scrap, too early wastes edges. Insert €{n:12}, {n:4} edges: €{n:3} per edge.', focus: null, points: ['t3.2'],
          say: { nl: 'Te laat wisselen betekent afkeur. Te vroeg wisselen verspilt snijkanten, maar die zijn goedkoop. Een wisselplaat van {n:12} euro met {n:4} snijkanten komt neer op {n:3} euro per kant.',
            en: 'Changing too late means scrap. Changing too early wastes cutting edges, but those are cheap. An insert of {n:12} euros with {n:4} cutting edges comes to {n:3} euros per edge.' } },
      ],
    },
    {
      id: 's6', lesson: L2, level: 2, still: 0.5, title: { nl: 'Koelsmeermiddel', en: 'Cutting fluid' },
      beats: [
        { nl: '{t:Emulsie|Emulsie} koelt, smeert en spoelt spanen weg: olie in water, meestal {n:5} tot {n:8}% olie.', en: '{t:Emulsion|Emulsion} cools, lubricates and flushes chips away: oil in water, usually {n:5} to {n:8}% oil.', cue: { Emulsie: 'coolant' }, focus: ['coolant'], points: ['t4.1'],
          say: { nl: 'Koelsmeermiddel koelt, smeert en spoelt de spanen weg. De meeste bedrijven gebruiken {t:Emulsie|emulsie}. Dat is olie gemengd met water, meestal {n:5} tot {n:8} procent olie.',
            en: 'Cutting fluid cools, lubricates and flushes the chips away. Most companies use {t:Emulsion|emulsion}. That is oil mixed with water, usually {n:5} to {n:8} percent oil.' } },
        { nl: 'Het oliepercentage meet je met een refractometer: een druppel is genoeg.', en: 'You measure the oil percentage with a refractometer: one drop is enough.', focus: null, points: ['t4.1'],
          say: { nl: 'Dat meet je met een refractometer. Dat is een klein handmeetapparaatje dat het olieaandeel uit een druppel afleest.',
            en: 'You measure that with a refractometer. That is a small handheld instrument that reads the oil share from a single drop.' } },
      ],
    },
    {
      id: 's7', lesson: L2, level: 2, still: 0.5, title: { nl: 'Te mager, te vet, hoge druk', en: 'Too lean, too fat, high pressure' },
      beats: [
        { nl: 'Te mager: roest, korte standtijd, bacteriën. Te vet: schuim en huidproblemen. {n:70} bar breekt spanen.', en: 'Too lean: rust, short tool life, bacteria. Too fat: foam and skin problems. {n:70} bar breaks chips.', focus: null, read: { nl: 'hogedrukkoeling {n:70} bar', en: 'high-pressure coolant {n:70} bar' }, points: ['t4.2'],
          say: { nl: 'Is de emulsie te mager, dan krijg je roest, een korte standtijd en bacteriën. Na een weekend stilstand kan de tank naar rotte eieren stinken. Te vet geeft schuim en huidproblemen. Hogedrukkoeling van zo’n {n:70} bar, door het gereedschap gepompt, breekt de spanen in diepe gaten.',
            en: 'If the emulsion is too lean you get rust, a short tool life and bacteria. After a weekend standing still the tank can smell of rotten eggs. Too fat gives foam and skin problems. High-pressure coolant of some {n:70} bar, pumped through the tool, breaks the chips in deep holes.' } },
      ],
    },
    {
      id: 's8', lesson: L2, level: 2, still: 0.5, title: { nl: 'Voorinstellen en klaarzetten', en: 'Presetting and kitting' },
      beats: [
        { nl: 'Bij {t:Voorinstellen|voorinstellen} meet je lengte en radius buiten de machine. Zo blijft de machine snijden.', en: 'With {t:Presetting|presetting} you measure length and radius outside the machine. So the machine keeps cutting.', cue: { Voorinstellen: 'preset' }, focus: ['preset'], points: ['t5.1'],
          say: { nl: 'Gereedschapsbeheer bepaalt hoeveel tijd de machine echt kan verspanen. Bij {t:Voorinstellen|voorinstellen} meet je lengte en radius van elk gereedschap op een apart apparaat, voordat het de machine in gaat. De machine staat dan niet stil terwijl de insteller meet.',
            en: 'Tool management decides how much time the machine can really cut. With {t:Presetting|presetting} you measure the length and radius of every tool on a separate device before it goes into the machine. The machine does not stand still while the presetter measures.' } },
        { nl: 'Klaarzetten: alle gereedschap voor de volgende order vooraf verzamelen.', en: 'Kitting: collect all the tools for the next order beforehand.', focus: null, points: ['t5.1'],
          say: { nl: 'Klaarzetten betekent alle gereedschap voor de volgende order vooraf verzamelen.',
            en: 'Kitting means collecting all the tools for the next order beforehand.' } },
        { nl: 'Operators en engineers steggelen over standtijd oprekken. Hoe is de grens bepaald?', en: 'Operators and engineers argue about stretching tool life. How was the limit set?', focus: null, points: ['t5.2'],
          say: { nl: 'Operators en engineers steggelen vaak over standtijd oprekken. Een goede vraag is hoe de standtijdgrens is bepaald, en hoe vaak een gereedschap breekt voor die grens.',
            en: 'Operators and engineers often argue about stretching tool life. A good question is how the tool life limit was set, and how often a tool breaks before that limit.' } },
      ],
    },
    {
      id: 's9', lesson: L2, level: 2, still: 0.5, title: { nl: 'Oprekken of wisselen', en: 'Stretch it or change it' },
      beats: [
        { nl: 'Plaat €{n:12}, {n:4} kanten: €{n:3} per kant. {n:80} stuks per kant: €{n:0.0375} per stuk.', en: 'Insert €{n:12}, {n:4} edges: €{n:3} per edge. {n:80} parts per edge: €{n:0.0375} per part.', focus: null, read: { nl: '€{n:3} per kant · €{n:0.0375} per stuk', en: '€{n:3} per edge · €{n:0.0375} per part' }, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld kost een wisselplaat {n:12} euro en heeft {n:4} snijkanten. Dat is {n:3} euro per snijkant. Elke kant doet {n:80} stuks, ruim drie en driekwart cent aan wisselplaat per stuk. Oprekken naar {n:100} stuks bespaart driekwart cent per stuk, zeven euro vijftig per {n:1000} stuks.',
            en: 'In the example an insert costs {n:12} euros and has {n:4} cutting edges. That is {n:3} euros per edge. Each edge does {n:80} parts, a little over three and three quarter cents of insert per part. Stretching to {n:100} parts saves three quarters of a cent per part, seven euros fifty per {n:1000} parts.' } },
        { nl: 'Oprekken naar {n:100}: €{n:0.0075} per stuk, €{n:7.50} per {n:1000}. Een breuk per {n:1000} stuks kost €{n:90}.', en: 'Stretching to {n:100}: €{n:0.0075} per part, €{n:7.50} per {n:1000}. One break per {n:1000} parts costs €{n:90}.', focus: null, read: { nl: 'bespaard €{n:7.50} · risico €{n:90}', en: 'saved €{n:7.50} · risk €{n:90}' }, points: ['ex.text.2'],
          say: { nl: 'Maar een opgerekte snijkant breekt zo’n keer per {n:1000} stuks. Elke breuk keurt een stuk van {n:45} euro af, en zet de machine {n:30} minuten stil à {n:90} euro per uur. Dat is nog eens {n:45} euro. Je bespaart zeven euro vijftig en riskeert negentig euro. Wisselen op {n:80} is goedkoper.',
            en: 'But a stretched cutting edge breaks about once per {n:1000} parts. Every break scraps a part of {n:45} euros, and stops the machine for {n:30} minutes at {n:90} euros an hour. That is another {n:45} euros. You save seven euros fifty and risk ninety euros. Changing at {n:80} is cheaper.' } },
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

// the room scenes this film draws: room scene 5 (how an edge wears) in three parts, room scene 6 (coolant, presetting and the sister tool) in its beats; the cards sit over held frames
const OLD = [4, 4, 4, 5, 5, 5, 5, 5, 5];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
