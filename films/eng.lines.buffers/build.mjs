// Dev tool, not shipped. Builds the lesson film "Buffers: blocked en starved / Buffers: blocked and starved" for the
// lesson eng.lines.buffers (level 3 of the topic Lijnontwerp of Lijnen en automatisering). Film split (11 Dec 2026):
// the old film (id eng.lines.design) served four lessons and is retired; this film carries every point of the buffers
// lesson (blocked and starved, a buffer that decouples, its size and the stop it is sized on, refilling and spare
// capacity with both worked numbers, protecting the bottleneck, WIP and the diminishing return of extra places). It
// opens with the line of the worked example, reuses the old scenes on blocked and starved and on refilling, and adds
// the beats on sizing. Its sisters are films/eng.lines.linebasics and films/eng.lines.layout; simulation became a
// text lesson. The line and the stage library are in films/eng.lines.design (room.mjs, stage-lib.js).
//
//   node films/eng.lines.buffers/build.mjs            build the page
//   node films/eng.lines.buffers/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.buffers.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.lines.design/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const BU = 'eng.lines.buffers';
const { WHOLE, LEFT, LEFT_N, FIRST, BC } = FILM_CAMS;
const CYC3 = [28, 30, 36, 32];
const PLACES3 = 5;
const KEYS = [
  [WHOLE], // s1 the line of the example
  [BC, BC, FIRST, BC, BC], // s2 blocked and starved, size and stop
  [LEFT, LEFT, LEFT, LEFT_N, BC, LEFT], // s3 filling up again
];
const SC = [
  [{ b0: 0, b1: 0, cyc: CYC3, cap: [2, PLACES3, 2], init: [1, PLACES3, 0], stops: [[], [], [], []], T: [0, 90] }],
  [{ b0: 0, b1: 4, cyc: CYC3, cap: [2, PLACES3, 2], init: [1, PLACES3, 0], stops: [[], [[12, 230]], [], []], T: [0, 70, 150, 250, 330, 420] }],
  [{ b0: 0, b1: 5, cyc: CYC3, cap: [2, PLACES3, 2], init: [2, 0, 0], stops: [], T: [0, 100, 200, 520, 640, 700, 760] }],
];
const spec = {
  id: BU,
  title: { nl: 'Buffers: blocked en starved', en: 'Buffers: blocked and starved' },
  lessons: [BU],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: BU, level: 3, still: 0.5, title: { nl: 'De lijn van het voorbeeld', en: 'The line of the example' },
      beats: [
        { nl: 'Pers B: {n:30} seconden, stops onder {n:3} minuten, elke {n:20} minuten. Lektester C: {n:36} seconden.', en: 'Press B: {n:30} seconds, stops under {n:3} minutes, every {n:20} minutes. Leak tester C: {n:36} seconds.', focus: ['fC'], points: ['ex.text.1'],
          say: { nl: 'Dit is een lijn voor tandwielkasten. Pers B, station B, doet {n:30} seconden per product. Zijn stops duren meestal minder dan {n:3} minuten en komen ongeveer elke {n:20} minuten. Lektester C erna is de bottleneck, op {n:36} seconden.', en: 'This is a line for gearboxes. Press B, station B, takes {n:30} seconds a product. Its stops mostly last less than {n:3} minutes and come about every {n:20} minutes. Leak tester C after it is the bottleneck, at {n:36} seconds.' } },
      ],
    },
    {
      id: 's2', lesson: BU, level: 3, still: 0.5, title: { nl: 'Blocked en starved', en: 'Blocked and starved' },
      beats: [
        { nl: 'Pers B valt stil. C werkt door uit de buffer van {n:5} plekken.', en: 'Press B stops. C works on from the buffer of {n:5} places.', focus: ['bufC'], points: ['t1.2', 'ex.text.2'],
          say: { nl: 'Pers B valt stil. Een buffer ontkoppelt twee stations, elk kan even doorwerken als de ander stilstaat. C werkt door uit de buffer ervoor. Een stop van {n:3} minuten is {n:180} seconden. C doet {n:36} seconden over een product, dus die buffer moet {n:5} producten bevatten en vol zijn als B stopt.', en: 'Press B stops. A buffer decouples two stations, each can work on for a while when the other stands still. C works on from the buffer before it. A stop of {n:3} minutes is {n:180} seconds. C takes {n:36} seconds for a product, so that buffer must hold {n:5} products and be full when B stops.' } },
        { nl: 'Station A raakt {t:Blocked|blocked}: het heeft een product af, maar de plek erna is vol.', en: 'Station A gets {t:Blocked|blocked}: it has a product done, but the place after it is full.', cue: { Blocked: 'fA' }, focus: ['fA'], points: ['t1.1', 't1.2'],
          say: { nl: 'Station A heeft een product af, maar kan het niet kwijt, omdat de plek erna vol is. Dan is A {t:Blocked|blocked}. Zo raken de stations voor een stilstaand station al snel blocked.', en: 'Station A has a product done but cannot get rid of it, because the place after it is full. Then A is {t:Blocked|blocked}. So the stations before a stopped station soon get blocked.' } },
        { nl: 'Duurt de stop langer dan {n:3} minuten, dan is de buffer leeg en staat C {t:Starved|starved}.', en: 'If the stop lasts longer than {n:3} minutes, the buffer is empty and C is {t:Starved|starved}.', cue: { Starved: 'fC' }, focus: ['fC'], points: ['t1.1', 't1.2'],
          say: { nl: 'Duurt de stop langer dan {n:3} minuten, dan is de buffer leeg. C is klaar om te werken, maar er komt niks aan. Dan is C {t:Starved|starved}, en het station erna raakt het ook.', en: 'If the stop lasts longer than {n:3} minutes, the buffer is empty. C is ready to work, but nothing arrives. Then C is {t:Starved|starved}, and the station after it soon is too.' } },
        { nl: 'De grootte volgt uit de stop: {n:4} minuten bij {n:30} seconden per product vraagt {n:8} plekken.', en: 'The size follows from the stop: {n:4} minutes at {n:30} seconds a product needs {n:8} places.', focus: ['bufC'], points: ['t2.1'],
          say: { nl: 'De grootte van een buffer volgt uit de stop die je wilt overbruggen en uit de cyclustijd van het station dat doorwerkt. Een stop van {n:4} minuten bij een cyclus van {n:30} seconden vraagt plek voor {n:8} producten.', en: 'The size of a buffer follows from the stop you want to bridge and from the cycle time of the station that keeps working. A stop of {n:4} minutes at a cycle of {n:30} seconds needs room for {n:8} products.' } },
        { nl: 'Reken niet op de langste storing: neem een stopduur waar {n:80} tot {n:90}% van de stops onder blijft.', en: 'Do not size on the longest failure: take a stop duration that {n:80} to {n:90}% of the stops stay under.', focus: ['bufC'], points: ['t2.2'],
          say: { nl: 'Reken niet op de langste storing. Gebruikelijk is een stopduur waar de meeste stops onder blijven, zeg {n:80} tot {n:90} procent ervan, uit de machinedata. Een storing van twee uur vraagt om een reparatie, niet om een buffer van {n:240} stuks.', en: 'Do not size on the longest failure. Usual is a stop duration that most stops stay under, say {n:80} to {n:90} percent of them, from machine data. A failure of two hours calls for a repair, not for a buffer of {n:240} pieces.' } },
      ],
    },
    {
      id: 's3', lesson: BU, level: 3, still: 0.5, title: { nl: 'Weer vol lopen', en: 'Filling up again' },
      beats: [
        { nl: 'Een buffer moet weer vol kunnen lopen: dat kan door {t:Overcapaciteit|overcapaciteit} van het station ervoor.', en: 'A buffer must be able to fill up again: that takes {t:Spare capacity|spare capacity} in the station before it.', cue: { Overcapaciteit: 'spare' }, focus: ['spare'], points: ['t3.1'],
          say: { nl: 'Een buffer werkt alleen als hij weer vol kan lopen. Na een stop moet het station ervoor sneller draaien dan het station erna, anders herstelt de buffer nooit. Dat verschil in output is de {t:Overcapaciteit|overcapaciteit}.', en: 'A buffer only works if it can fill up again. After a stop the station before it must run faster than the station after it, or the buffer never recovers. That difference in output is the {t:Spare capacity|spare capacity}.' } },
        { nl: '{n:25} s is {n:144} per uur, {n:30} s is {n:120}: {n:24} per uur erbij, {n:12} plekken in een half uur.', en: '{n:25} s is {n:144} an hour, {n:30} s is {n:120}: {n:24} an hour extra, {n:12} places in half an hour.', focus: ['bufC'], points: ['t3.2'],
          say: { nl: 'Een voorbeeld. Stroomopwaarts op {n:25} seconden maakt {n:144} per uur, stroomafwaarts op {n:30} seconden {n:120} per uur. De buffer loopt vol met {n:24} per uur, dus {n:12} plekken kosten een half uur. Een tweede stop binnen dat half uur wordt niet helemaal opgevangen.', en: 'An example. Upstream at {n:25} seconds makes {n:144} an hour, downstream at {n:30} seconds {n:120} an hour. The buffer fills at {n:24} an hour, so {n:12} places take half an hour. A second stop within that half hour is not fully absorbed.' } },
        { nl: 'B maakt {n:120} per uur, C {n:100}: {n:20} per uur erbij, {n:5} plekken in {n:15} minuten.', en: 'B makes {n:120} an hour, C {n:100}: {n:20} an hour extra, {n:5} places in {n:15} minutes.', focus: ['spare'], points: ['ex.ask', 'ex.reveal.1'],
          say: { nl: 'Terug naar de tandwielkasten. Hoe lang duurt het voordat die buffer na een stop weer vol is, en is dat snel genoeg? B maakt {n:120} per uur, C {n:100}. De buffer loopt vol met {n:20} per uur, dus {n:5} plekken kosten {n:15} minuten.', en: 'Back to the gearboxes. How long before that buffer is full again after a stop, and is that fast enough? B makes {n:120} an hour, C {n:100}. The buffer fills at {n:20} an hour, so {n:5} places take {n:15} minutes.' } },
        { nl: 'Een stop elke {n:20} minuten: net op tijd. Elke {n:10} minuten: pak de stops bij B aan.', en: 'A stop every {n:20} minutes: just in time. Every {n:10} minutes: tackle the stops at B.', focus: ['spare'], points: ['ex.reveal.2'],
          say: { nl: 'Een stop elke {n:20} minuten laat zo’n {n:17} minuten draaien tussen de stops. De buffer is dus net op tijd weer vol, met zo’n {n:2} minuten over. Komen de stops elke {n:10} minuten, dan helpt een grotere buffer weinig, want die raakt nooit vol. Pak dan de stops bij B aan.', en: 'A stop every {n:20} minutes leaves about {n:17} minutes of running between stops. So the buffer is full again just in time, with about {n:2} minutes to spare. If the stops come every {n:10} minutes, a bigger buffer helps little, because it never fills. Then tackle the stops at B.' } },
        { nl: 'Bescherm eerst de bottleneck: de buffer ervoor vol, de buffer erna bijna leeg.', en: 'Protect the bottleneck first: the buffer before it full, the buffer after it nearly empty.', focus: ['fC', 'bufC'], points: ['t4.1'],
          say: { nl: 'Bescherm eerst de bottleneck. Elke minuut dat die stilstaat, is verloren voor de hele lijn. Houd de buffer ervoor dus vol, dan wordt hij niet starved. Houd de buffer erna bijna leeg, dan wordt hij niet blocked. Een stop van de bottleneck zelf is verloren, wat je ook aan buffers hebt.', en: 'Protect the bottleneck first. Every minute it stands still is lost for the whole line. So keep the buffer before it full, then it is never starved. Keep the buffer after it nearly empty, then it is never blocked. A stop of the bottleneck itself is lost, whatever buffers you have.' } },
        { nl: 'Alle producten in stations en buffers: het {t:Onderhanden werk|onderhanden werk}. De eerste plekken leveren het meest op.', en: 'All products in stations and buffers: the {t:WIP|WIP}. The first places yield the most.', cue: { 'Onderhanden werk': 'wip' }, focus: ['wip'], points: ['t4.2'],
          say: { nl: 'De eerste plekken van een buffer leveren het meest op. Elke extra plek geeft minder output, maar evenveel vloerruimte en evenveel {t:Onderhanden werk|onderhanden werk}. Dat zijn alle producten die in de lijn zitten, in stations en buffers.', en: 'The first places of a buffer yield the most. Every extra place gives less output but just as much floor space and just as much {t:WIP|WIP}. That is all the products in the line, in stations and buffers.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een assemblagelijn met vier stations boven één transportband: A, pers B, lektester C en D. Tussen de stations staan buffers, plekken op de band waar producten wachten. De signaalzuilen tonen draaien, wachten of storing. Kaarten tonen het vullen van de buffer voor C over veertig minuten en het onderhanden werk in de lijn.',
  en: 'An assembly line with four stations over one belt conveyor: A, press B, leak tester C and D. Between the stations are buffers, places on the belt where products wait. The stack lights show running, waiting or fault. Cards show the buffer before C filling over forty minutes and the work in progress in the line.',
};
await buildFilm(spec, { keys: KEYS, sc: SC, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
