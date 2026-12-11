// Dev tool, not shipped. Builds the lesson film "Twee veren / Two springs" for the lesson eng.joining.jointdesign (level
// 4 of the topic Boutverbindingen of Lassen en verbinden). Film split (11 Dec 2026): the old film "Een bout aandraaien"
// served four lessons and is split; this lesson now has its own film: an engine mount as the opening, the old scene on
// the joint diagram (the load factor, the residual clamp load, the stress amplitude, the clamp length) and gap beats for
// the points the old scene missed (the external pull and how it is shared, a joint that opens, where a bolt breaks and
// that a stronger class hardly helps, VDI 2230 and what a manager weighs). The joint, its cards and the stage library
// are shared with eng.joining.bolting (room.mjs, stage-lib.js).
//
//   node films/eng.joining.jointdesign/build.mjs            build the page
//   node films/eng.joining.jointdesign/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.jointdesign.html: one offline page. The worked example of the lesson
// runs through it: an engine mount on four M10 bolts in 8.8 with at least 18,75 kN of preload each, a pull that swings
// between 0 and 10 kN and a load factor of 0,2 (2 kN into the bolt, 8 kN off the clamp, 10,75 kN left, 17 MPa).
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, WIDE, JOINT, JOINTL, css, stageScriptOf, k } from '../eng.joining.bolting/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.joining.jointdesign';
const L4 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Twee veren', en: 'Two springs' },
  lessons: [L4],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['cardsOf', 'crackSvg', 'classBars', 'render'] },
  scenes: [
    {
      id: 's1', lesson: L4, level: 4, still: 0.9, title: { nl: 'Twee veren', en: 'Two springs' },
      beats: [
        { nl: 'Een motorsteun aan vier M10-bouten: minstens {n:18.75} kN voorspanning, een trekkracht van {n:0} tot {n:10} kN.', en: 'An engine mount on four M10 bolts: at least {n:18.75} kN of preload, a pull of {n:0} to {n:10} kN.', focus: ['bolt', 'plates'], points: ['ex.text.1'],
          say: { nl: 'Een motorsteun hangt aan vier M10 bouten. Elke bout krijgt nominaal {n:25} kilonewton, min de spreiding blijft minstens {n:18.75} over. De trekkracht wisselt tussen nul en {n:10} kilonewton en de spanningsdoorsnede is {n:58} vierkante millimeter.', en: 'An engine mount hangs on four M10 bolts. Each bolt gets a nominal {n:25} kilonewtons, minus the scatter at least {n:18.75} is left. The pull swings between zero and {n:10} kilonewtons and the stress area is {n:58} square millimetres.' } },
        { nl: 'Een aangedraaide verbinding is een systeem van twee veren: de bout rekt, de delen worden samengedrukt.', en: 'A tightened joint is a system of two springs: the bolt stretches, the clamped parts are compressed.', focus: ['mbolt', 'mplates'], points: ['t1.1'],
          say: { nl: 'Een aangedraaide verbinding is een systeem van twee veren. De bout wordt uitgerekt en de geklemde delen worden samengedrukt.', en: 'A tightened joint is a system of two springs. The bolt is stretched and the clamped parts are compressed.' } },
        { nl: 'De {t:Verspanningsdriehoek|verspanningsdriehoek}: kracht tegen vervorming, steil voor de delen, vlak voor de bout.', en: 'The {t:Joint diagram|joint diagram}: force against deformation, steep for the parts, flat for the bolt.', cue: { Verspanningsdriehoek: 'diagram' }, focus: ['diagram'], points: ['t1.1'],
          say: { nl: 'De {t:Verspanningsdriehoek|verspanningsdriehoek} tekent dat. Kracht tegen vervorming, met een steile lijn voor de stijve delen en een vlakkere lijn voor de slankere bout.', en: 'The {t:Joint diagram|joint diagram} draws that. Force against deformation, with a steep line for the stiff parts and a flatter line for the slimmer bolt.' } },
        { nl: 'Een trekkracht van buiten rekt de bout iets verder en ontspant de delen iets.', en: 'A pull from outside stretches the bolt a little further and relaxes the parts a little.', focus: ['diagram'], points: ['t1.2'],
          say: { nl: 'Komt er van buiten een trekkracht bij, dan rekt de bout iets verder en ontspannen de delen iets. Hoeveel elk krijgt, hangt af van hun stijfheid.', en: 'If a pull comes in from outside, the bolt stretches a little further and the parts relax a little. How much each gets depends on its stiffness.' } },
      ],
    },
    {
      id: 's2', lesson: L4, level: 4, still: 0.9, title: { nl: 'Krachtfactor en restklemkracht', en: 'Load factor and residual clamp load' },
      beats: [
        { nl: '{t:Krachtfactor|Krachtfactor} Φ = {n:0.2}: van {n:10} kN trekkracht komt {n:2} kN extra in de bout.', en: '{t:Load factor|Load factor} Φ = {n:0.2}: of a {n:10} kN pull, {n:2} kN goes extra into the bolt.', cue: { Krachtfactor: 'phi' }, focus: ['phi'], points: ['t2.1', 't2.2', 'ex.reveal.1', 'ex.text.1'],
          say: { nl: 'Dat deel heet de {t:Krachtfactor|krachtfactor}. Dat is de stijfheid van de bout gedeeld door beide stijfheden samen. Bij {n:0.2} komt van {n:10} kilonewton trekkracht maar {n:2} kilonewton extra in de bout.', en: 'That share is the {t:Load factor|load factor}. It is the stiffness of the bolt divided by both stiffnesses together. At {n:0.2}, of {n:10} kilonewtons of pull only {n:2} kilonewtons goes extra into the bolt.' } },
        { nl: 'De andere {n:8} kN haalt klemkracht weg; er blijft {n:10.75} kN {t:Restklemkracht|restklemkracht}.', en: 'The other {n:8} kN takes clamp load away; {n:10.75} kN of {t:Residual clamp load|residual clamp load} is left.', cue: { Restklemkracht: 'resid' }, focus: ['resid'], points: ['t2.2', 'ex.ask', 'ex.reveal.1'],
          say: { nl: 'De andere {n:8} kilonewton haalt klemkracht weg. Van de {n:18.75} kilonewton voorspanning blijft de {t:Restklemkracht|restklemkracht} over, hier {n:10.75} kilonewton. Boven nul dus, en de verbinding blijft dicht.', en: 'The other {n:8} kilonewtons takes clamp load away. Of the {n:18.75} kilonewtons of preload the {t:Residual clamp load|residual clamp load} is left, here {n:10.75} kilonewtons. Above zero, so the joint stays closed.' } },
        { nl: 'Gaan de delen open, dan ziet de bout de volle wisselende kracht.', en: 'If the parts open, the bolt sees the full alternating force.', focus: ['list'], points: ['t2.2', 'ex.reveal.1'],
          say: { nl: 'Gaan de delen open, dan ziet de bout de volle wisselende kracht, en wordt de amplitude veel groter.', en: 'If the parts open, the bolt sees the full alternating force, and the amplitude becomes much larger.' } },
      ],
    },
    {
      id: 's3', lesson: L4, level: 4, still: 0.9, title: { nl: 'Vermoeiing', en: 'Fatigue' },
      beats: [
        { nl: 'Bouten breken bijna altijd door vermoeiing: een scheur in de eerste gedragen draadgang onder de moer.', en: 'Bolts almost always break by fatigue: a crack in the first loaded thread under the nut.', focus: ['nut'], points: ['t3.1'],
          say: { nl: 'Bouten breken bijna altijd door vermoeiing. Een wisselende belasting laat een scheurtje groeien in de eerste gedragen draadgang onder de moer.', en: 'Bolts almost always break by fatigue. An alternating load makes a small crack grow in the first loaded thread under the nut.' } },
        { nl: '{t:Spanningsamplitude|Spanningsamplitude}: de halve slag. Hier {n:17} MPa; de draad verdraagt zo’n {n:50}.', en: '{t:Stress amplitude|Stress amplitude}: half the swing. Here {n:17} MPa; the thread takes about {n:50}.', cue: { Spanningsamplitude: 'amp' }, focus: ['amp'], points: ['t3.1', 'ex.reveal.1', 'ex.text.1'],
          say: { nl: 'De {t:Spanningsamplitude|spanningsamplitude} is de helft van de slag tussen hoogste en laagste spanning. Een amplitude van {n:1000} newton over {n:58} vierkante millimeter is {n:17} megapascal, ruim onder de {n:50} die de draad verdraagt.', en: 'The {t:Stress amplitude|stress amplitude} is half the swing between the highest and lowest stress. An amplitude of {n:1000} newtons over {n:58} square millimetres is {n:17} megapascals, well below the {n:50} the thread takes.' } },
        { nl: 'Een sterkere klasse verdraagt nauwelijks meer amplitude.', en: 'A stronger class hardly takes a higher amplitude.', focus: ['list'], points: ['t3.1'],
          say: { nl: 'Die grens stijgt nauwelijks met de sterkteklasse, dus een sterkere bout helpt hier niet.', en: 'That limit hardly rises with the property class, so a stronger bolt does not help here.' } },
        { nl: 'Een lange, slanke bout met grote {t:Klemlengte|klemlengte}: lagere Φ, minder amplitude, minder zetting.', en: 'A long, slim bolt with a large {t:Clamp length|clamp length}: lower Φ, less amplitude, less settling.', cue: { Klemlengte: 'grip' }, focus: ['grip'], points: ['t3.2'],
          say: { nl: 'Daarom is een lage krachtfactor goud waard. Een lange slanke bout met een grote {t:Klemlengte|klemlengte} rekt makkelijk mee, krijgt minder wisselende kracht en verliest minder voorspanning door zetting.', en: 'That is why a low load factor is worth gold. A long slim bolt with a large {t:Clamp length|clamp length} stretches easily, takes less of the alternating force and loses less preload to settling.' } },
      ],
    },
    {
      id: 's4', lesson: L4, level: 4, still: 0.9, title: { nl: 'Ontwerpen en wegen', en: 'Designing and weighing' },
      beats: [
        { nl: 'VDI 2230 rekent dit stap voor stap uit, tot en met de vermoeiingscheck.', en: 'VDI 2230 works this out step by step, up to the fatigue check.', focus: ['vdi'], points: ['t4.1'],
          say: { nl: 'De Duitse rekenrichtlijn VDI 2230 werkt dit stap voor stap uit. Van de nodige klemkracht en zetting naar aanhaalfactor, krachtfactor, toelaatbare voorspanning en de vermoeiingscheck.', en: 'The German guideline VDI 2230 works this out step by step. From the clamp load needed and settling to tightening factor, load factor, allowable preload and the fatigue check.' } },
        { nl: 'Wat een manager weegt: betere aandraaimethode, grotere bout, sterkere klasse.', en: 'What a manager weighs: a better tightening method, a bigger bolt, a stronger class.', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Een manager weegt af. Een betere aandraaimethode kost gereedschap en validatie, een grotere bout kost gewicht en ruimte, en een sterkere klasse helpt niet tegen vermoeiing.', en: 'A manager weighs. A better tightening method costs tools and validation, a bigger bolt costs weight and space, and a stronger class does not help against fatigue.' } },
        { nl: 'Let op: 12.9 kan na galvanisch verzinken bros worden door waterstof.', en: 'Note: 12.9 can turn brittle after galvanising through hydrogen.', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Let op, klasse twaalf punt negen kan na galvanisch verzinken bros worden door waterstof.', en: 'Note that class twelve point nine can become brittle after galvanising, through hydrogen.' } },
        { nl: 'De vraag: welke restklemkracht hebben we nodig, en wat is de amplitude in de bout?', en: 'The question: what residual clamp load do we need, and what is the amplitude in the bolt?', focus: ['list'], points: ['t4.2'],
          say: { nl: 'De goede vraag is welke restklemkracht we nodig hebben, en wat de amplitude in de bout is.', en: 'The good question is what residual clamp load we need, and what the amplitude in the bolt is.' } },
      ],
    },
  ],
  skip: [],
};

// the scene lengths follow the words: the captions are readable, the narration fits (about 2.7 words a second)
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}

// ---------------------------------------------------------------- cameras: one framing per beat of every scene
const KEYS = [
  [JOINT, WIDE, WIDE, WIDE], // s1: the mount's joint, then the section, then the joint diagram
  [WIDE, WIDE, WIDE], // s2
  [JOINTL, WIDE, WIDE, JOINTL], // s3
  [WIDE, WIDE, WIDE, WIDE], // s4
];

// ---------------------------------------------------------------- page
const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });
const label = {
  nl: 'Een boutverbinding in doorsnede op een werkbank: een zeskantbout door twee stalen platen op twee steunblokken, met sluitringen en een moer; daarover kaarten met de bout en de platen als twee veren, de verspanningsdriehoek met de krachtfactor en de restklemkracht, de spanningsamplitude, de klemlengte en de stappen van VDI 2230.',
  en: 'A bolted joint in section on a workbench: a hex bolt through two steel plates on two support blocks, with washers and a nut; over it cards with the bolt and the plates as two springs, the joint diagram with the load factor and the residual clamp load, the stress amplitude, the clamp length and the steps of VDI 2230.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
