// Dev tool, not shipped. Builds the lesson film "Vijfassig frezen / Five-axis milling" for the lesson
// eng.machining.fiveaxis (level 4 of the milling topic of Verspanen). Film split (11 Dec 2026): the old film "Frezen"
// served four lessons; this lesson now has its own film from the old scene 7 (the trunnion table, 3+2 machining, the
// simultaneous path), a short opening, and gap beats for the points the old scene missed (the sides a block gives, why
// shops use it, what simultaneous machining costs, when it pays back, the questions, the example of four setups against
// one). The machine, its drawing and the stage library are shared with the other milling films
// (films/eng.machining.milling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.fiveaxis/build.mjs            build the page
//   node films/eng.machining.fiveaxis/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.fiveaxis.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.milling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.fiveaxis';
const L4 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Vijfassig frezen', en: 'Five-axis milling' },
  lessons: [L4],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L4, level: 4, still: 0.5, title: { nl: 'Kenmerken op vijf kanten', en: 'Features on five sides' },
      beats: [
        { nl: 'Een behuizing met kenmerken op vijf kanten. Hoe maak je die in één keer?', en: 'A housing with features on five sides. How do you make it in one go?', focus: null,
          say: { nl: 'Een aluminium behuizing heeft kenmerken op vijf kanten. Op een gewone freesmachine span je haar steeds opnieuw op. Kan dat ook in één keer?',
            en: 'An aluminium housing has features on five sides. On an ordinary milling machine you clamp it again and again. Can it be done in one go?' } },
      ],
    },
    {
      id: 's2', lesson: L4, level: 4, still: 0.5, title: { nl: 'De draai-kanteltafel', en: 'The trunnion table' },
      beats: [
        { nl: 'Een {t:Draai-kanteltafel|draai-kanteltafel} kantelt en draait: naast X, Y en Z twee draaiassen.', en: 'A {t:Trunnion table|trunnion table} tilts and turns: besides X, Y and Z two rotary axes.', cue: { 'Draai-kanteltafel': 'trunnion' }, focus: ['trunnion'], points: ['t1.1'],
          say: { nl: 'Een vijfassige machine heeft naast X, Y en Z twee draaiassen. Meestal zit het werkstuk op een {t:Draai-kanteltafel|draai-kanteltafel}. Dat is een tafel die kantelt en ronddraait. Bij grote machines kantelt de spilkop in plaats van de tafel.',
            en: 'A five-axis machine has two rotary axes besides X, Y and Z. Usually the workpiece sits on a {t:Trunnion table|trunnion table}. That is a table that tilts and turns. On large machines the spindle head tilts instead of the table.' } },
        { nl: 'Vijf kanten in één opspanning. Alleen de onderkant blijft over.', en: 'Five sides in one setup. Only the underside is left.', focus: ['trunnion'], points: ['t1.2'],
          say: { nl: 'Zo bereikt de frees vijf kanten van een blok in één opspanning. Alleen de onderkant, waar het op vastzit, blijft over.',
            en: 'That way the cutter reaches five sides of a block in one setup. Only the underside, where it is clamped, is left.' } },
      ],
    },
    {
      id: 's3', lesson: L4, level: 4, still: 0.85, title: { nl: '3+2-bewerking', en: '3+2 machining' },
      beats: [
        { nl: '{t:3+2-bewerking|3+2-bewerking}: kantelen, vastzetten, dan frezen met X, Y en Z.', en: '{t:3+2 machining|3+2 machining}: tilt, lock, then mill with X, Y and Z.', cue: { '3+2-bewerking': 'lock' }, focus: ['lock'], points: ['t2.1'],
          say: { nl: 'Bij {t:3+2-bewerking|3+2-bewerking} kantelt de machine het werkstuk naar een vaste hoek en zet hij de draaiassen vast. Dan freest hij gewoon met X, Y en Z. Daarna komt de volgende hoek. Het programmeren lijkt op drieassig werk, en de vastgezette assen houden de machine stijf.',
            en: 'In {t:3+2 machining|3+2 machining} the machine tilts the workpiece to a fixed angle and locks the rotary axes. Then it simply mills with X, Y and Z. After that comes the next angle. The programming resembles three-axis work, and the locked axes keep the machine stiff.' } },
        { nl: 'Dit doen de meeste toeleveranciers: minder opspanningen, kortere gereedschappen.', en: 'Most subcontractors do this: fewer setups, shorter tools.', focus: ['trunnion'], points: ['t2.2'],
          say: { nl: 'Dit doen de meeste toeleveranciers met een vijfassige machine, bij blokken, behuizingen en mallen. De winst zit in minder opspanningen en kortere gereedschappen. Je kantelt het werkstuk naar de frees toe, in plaats van een lange frees met een grote uitsteeklengte diep in te steken.',
            en: 'Most subcontractors do this with a five-axis machine, on blocks, housings and moulds. The gain lies in fewer setups and shorter tools. You tilt the workpiece towards the cutter, instead of plunging a long cutter with a large overhang deep into it.' } },
      ],
    },
    {
      id: 's4', lesson: L4, level: 4, still: 0.9, title: { nl: 'Simultaan vijfassig', en: 'Simultaneous five-axis' },
      beats: [
        { nl: '{t:Simultaan vijfassig|Simultaan vijfassig}: alle assen tegelijk, de frees blijft schuin op het gekromde vlak.', en: '{t:Simultaneous 5-axis|Simultaneous 5-axis}: all axes move at once, the cutter keeps its angle to the curved face.', cue: { 'Simultaan vijfassig': 'simul' }, focus: ['simul'], points: ['t3.1'],
          say: { nl: 'Bij {t:Simultaan vijfassig|simultaan vijfassig} bewegen alle vijf de assen tegelijk. Zo blijft de frees steeds schuin op een gekromd oppervlak staan. Dat is nodig voor vrije vormen, zoals de schoepen van een pompwaaier. Dat is het draaiende schoepenwiel in een pomp. Ook turbinebladen en sommige matrijzen vragen erom.',
            en: 'In {t:Simultaneous 5-axis|simultaneous 5-axis} machining all five axes move at once. That keeps the cutter at a slant to a curved surface the whole time. That is needed for free forms, such as the vanes of a pump impeller. That is the rotating vaned wheel in a pump. Turbine blades and some dies ask for it too.' } },
        { nl: 'Duurdere CAM, ervaren programmeurs, simulatie, een nauwkeurige machine. Voor schuine gaten is het overkill.', en: 'Dearer CAM, experienced programmers, simulation, an accurate machine. For a few slanted holes it is overkill.', focus: ['simul'], points: ['t3.2'],
          say: { nl: 'Het vraagt duurdere CAM-software, ervaren programmeurs, een simulatie die botsingen vooraf vindt en een nauwkeurige machine. Voor een blok met een paar schuine gaten is het overkill.',
            en: 'It calls for dearer CAM software, experienced programmers, a simulation that finds collisions in advance and an accurate machine. For a block with a few slanted holes it is overkill.' } },
      ],
    },
    {
      id: 's5', lesson: L4, level: 4, still: 0.9, title: { nl: 'Wanneer betaalt het zich terug', en: 'When it pays back' },
      beats: [
        { nl: 'Elke opspanning die wegvalt scheelt ombouwtijd en positiefouten. Daar staat een duurdere machine tegenover.', en: 'Every setup that goes saves changeover time and position errors. Against that stands a dearer machine.', focus: null, points: ['t4.1'],
          say: { nl: 'Wanneer betaalt het zich terug? Elke opspanning die wegvalt scheelt ombouwtijd, handelingen per stuk en een kans op positiefouten tussen kenmerken op verschillende kanten. Daar staan een duurdere machine en duurder programmeerwerk tegenover. En vaak een kleiner werkbereik dan een even grote drieassige machine.',
            en: 'When does it pay back? Every setup that goes saves changeover time, handling per part and a chance of position errors between features on different sides. Against that stand a dearer machine and dearer programming work. And often a smaller working range than an equally large three-axis machine.' } },
        { nl: 'Goede vragen: hoeveel opspanningen? Hoeveel afkeur tussen twee kanten? Simultaan, of alleen 3+2?', en: 'Good questions: how many setups? How much scrap between two sides? Simultaneous, or only 3+2?', focus: null, points: ['t4.2'],
          say: { nl: 'Goede vragen. Hoeveel opspanningen hebben onze werkstukken gemiddeld? Hoeveel afkeur zit er op maten tussen twee kanten? En gebruiken we de machine simultaan, of eigenlijk alleen 3+2?',
            en: 'Good questions. How many setups do our workpieces have on average? How much scrap is there on sizes between two sides? And do we use the machine simultaneously, or really only 3+2?' } },
      ],
    },
    {
      id: 's6', lesson: L4, level: 4, still: 0.9, title: { nl: 'Vier opspanningen of één', en: 'Four setups or one' },
      beats: [
        { nl: 'Drieassig {n:4} opspanningen, vijfassig {n:1}. Series van {n:50}, {n:40} series per jaar.', en: 'Three-axis {n:4} setups, five-axis {n:1}. Batches of {n:50}, {n:40} batches a year.', focus: null, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld heeft een aluminium behuizing kenmerken op vijf kanten. Op een drieassige machine kost hij {n:4} opspanningen, op een vijfassige {n:1}. We rekenen met series van {n:50} stuks en {n:40} series per jaar. Elke extra opspanning kost per serie {n:30} minuten ombouwen en inmeten, plus {n:3} minuten per stuk om om te spannen.',
            en: 'In the example an aluminium housing has features on five sides. On a three-axis machine it takes {n:4} setups, on a five-axis machine {n:1}. We assume batches of {n:50} parts and {n:40} batches a year. Each extra setup costs {n:30} minutes of changeover and measuring per batch, plus {n:3} minutes per part to re-clamp.' } },
        { nl: 'Per serie scheelt dat {n:90} minuten ombouwen en {n:450} minuten omspannen.', en: 'Per batch that saves {n:90} minutes of changeover and {n:450} minutes of re-clamping.', focus: null, points: ['ex.text.2'],
          say: { nl: 'Per serie scheelt dat {n:90} minuten ombouwen en {n:450} minuten omspannen.',
            en: 'Per batch that saves {n:90} minutes of changeover and {n:450} minutes of re-clamping.' } },
        { nl: 'Hoeveel uur per jaar scheelt dat? Wat wil je nog meer weten?', en: 'How many hours a year is that? What else do you want to know?', focus: null, points: ['ex.ask'],
          say: { nl: 'Hoeveel uur per jaar scheelt dat, en wat wil je nog meer weten voordat je de investering steunt?',
            en: 'How many hours a year is that, and what else do you want to know before you back the investment?' } },
        { nl: '{n:540} minuten is {n:9} uur per serie: {n:360} uur per jaar, een vijfde van één ploeg.', en: '{n:540} minutes is {n:9} hours per batch: {n:360} hours a year, a fifth of one shift.', focus: null, points: ['ex.reveal.1'],
          say: { nl: 'Samen is dat {n:540} minuten, dus {n:9} uur per serie. Bij {n:40} series is dat {n:360} uur per jaar. Dat is ongeveer een vijfde van de uren van één ploeg van {n:8} uur, in een jaar van {n:220} werkdagen. Zo’n ploeg draait {n:1760} uur.',
            en: 'Together that is {n:540} minutes, so {n:9} hours per batch. With {n:40} batches that is {n:360} hours a year. That is roughly a fifth of the hours of one shift of {n:8} hours, in a year of {n:220} working days. Such a shift runs {n:1760} hours.' } },
        { nl: 'Vraag ook naar afkeur op maten tussen twee kanten en of de machine de vrijgekomen uren kan vullen.', en: 'Also ask about scrap on sizes between two sides and whether the machine can fill the freed hours.', focus: null, points: ['ex.reveal.2'],
          say: { nl: 'Vraag daarnaast naar de afkeur op maten tussen twee kanten, die bij één opspanning grotendeels verdwijnt, en naar de bezetting. Kan de vijfassige machine de vrijgekomen uren vullen? Zet het naast het verschil in machineprijs en uurtarief.',
            en: 'Also ask about the scrap on sizes between two sides, which largely disappears with one setup, and about the load. Can the five-axis machine fill the freed hours? Put it next to the difference in machine price and hourly rate.' } },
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

// the room scenes this film draws: all from room scene 7 (the trunnion table): the opening, the table, 3+2, the simultaneous path, and two scenes under cards
const OLD = [6, 6, 6, 6, 6, 6];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
