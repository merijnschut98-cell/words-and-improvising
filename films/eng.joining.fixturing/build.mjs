// Dev tool, not shipped. Builds the lesson film "Mal, naad en krimp / Fixture, seam and shrinkage" for the lesson
// eng.joining.fixturing (level 2 of the topic Lassen in productie of Lassen en verbinden). Film split (11 Dec 2026): the
// old family film "De lasrobotcel" served four lessons and is split and its page retired (it had no video); this lesson
// gets its own film: a short opening on the 2 metre beam from the worked example, the fixture and the blind robot, seam
// finding and seam tracking, tack welding, the welding sequence, the shrinkage of the example, presetting and what
// clamping costs. The cell, its cards and the stage library are shared with eng.joining.weldcell
// (../eng.joining.weldcell/room.mjs and stage-lib.js).
//
//   node films/eng.joining.fixturing/build.mjs            build the page
//   node films/eng.joining.fixturing/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.fixturing.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, WIDE, STATV, TORCHV, css, stageScriptOf, k, label } from '../eng.joining.weldcell/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const FI = 'eng.joining.fixturing';

const spec = {
  id: FI,
  title: { nl: 'Mal, naad en krimp', en: 'Fixture, seam and shrinkage' },
  lessons: [FI],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: ['cardsOf', 'render'] },
  scenes: [
    {
      id: 's1', lesson: FI, level: 2, still: 0.9, title: { nl: 'Eerst de mal', en: 'The fixture first' },
      beats: [
        { nl: 'Een ligger van {n:2} meter, zeven delen, {n:6} lassen. De eerste stukken zijn {n:3} mm te kort. Eerst de mal.', en: 'A beam of {n:2} metres, seven parts, {n:6} welds. The first pieces are {n:3} mm short. The fixture first.', focus: ['fixture'], points: ['ex.text.1'],
          say: { nl: 'Een ligger van {n:2} meter, opgebouwd uit zeven delen met {n:6} stompe lassen ertussen. De eerste stukken uit de mal zijn {n:3} mm te kort. Waarom, en wat doe je eraan? Eerst kijken we naar de mal.', en: 'A beam of {n:2} metres, built from seven parts with {n:6} butt welds between them. The first pieces from the fixture are {n:3} mm short. Why, and what do you do about it? First we look at the fixture.' } },
        { nl: 'Een robot last blind. Vuistregel: de naad binnen ±{n:0.6} mm bij draad van {n:1.2} mm.', en: 'A robot welds blind. Rule of thumb: the seam within ±{n:0.6} mm with {n:1.2} mm wire.', focus: ['torch', 'tol'], points: ['t1.1'],
          say: { nl: 'Een robot last blind. Hij gaat naar de geprogrammeerde punten, en ligt de naad ernaast, dan mist de boog. Een vuistregel is een halve draaddiameter, bij draad van {n:1.2} mm dus ±{n:0.6} mm.', en: 'A robot welds blind. It goes to the programmed points, and if the seam lies beside it, the arc misses. A rule of thumb is half a wire diameter, so with {n:1.2} mm wire that is ±{n:0.6} mm.' } },
        { nl: 'Daarom draait het om de mal: aanslagen volgens het 3-2-1-principe, en klemmen.', en: 'So it comes down to the fixture: stops by the 3-2-1 principle, and clamps.', focus: ['list'], points: ['t1.2'],
          say: { nl: 'Daarom draait robotlassen om de mal en om maatvaste onderdelen. De lasmal heeft aanslagen die elk deel op één plek leggen, volgens het 3-2-1-principe van zes steunpunten, en klemmen die het daar houden.', en: 'So robot welding comes down to the fixture and to parts of the right size. The welding fixture has stops that put each part in one place, by the 3-2-1 principle of six support points, and clamps that hold it there.' } },
      ],
    },
    {
      id: 's2', lesson: FI, level: 2, still: 0.9, title: { nl: 'De naad vinden', en: 'Finding the seam' },
      beats: [
        { nl: '{t:Naadzoeken|Naadzoeken}: vóór het lassen tikt de draad het werkstuk aan, en het programma schuift mee.', en: '{t:Seam finding|Seam finding}: before welding the wire touches the part, and the program shifts.', cue: { Naadzoeken: 'touch' }, focus: ['touch'], points: ['t2.1'],
          say: { nl: 'Wat de mal niet vangt, vangt de robot met sensoren. Bij {t:Naadzoeken|naadzoeken} tikt de draad het werkstuk vóór het lassen op een paar punten aan. De draad staat onder spanning en het programma schuift mee.', en: 'What the fixture does not catch, the robot catches with sensors. In {t:Seam finding|seam finding} the wire touches the workpiece at a few points before welding. The wire is under voltage and the program shifts along.' } },
        { nl: '{t:Naadvolgen|Naadvolgen}: de robot pendelt en leest aan de stroom waar de wanden zitten.', en: '{t:Seam tracking|Seam tracking}: the robot weaves and reads from the current where the walls are.', cue: { Naadvolgen: 'track' }, focus: ['track'], points: ['t2.1'],
          say: { nl: 'Bij {t:Naadvolgen|naadvolgen}, tijdens het lassen, pendelt de robot een beetje heen en weer. Aan de stroom leest hij of hij te dicht bij de ene of de andere wand zit.', en: 'In {t:Seam tracking|seam tracking}, during welding, the robot weaves a little back and forth. From the current it reads whether it is too close to one wall or the other.' } },
        { nl: 'Beide kosten cyclustijd op elk stuk. Een goede mal is bijna altijd goedkoper.', en: 'Both cost cycle time on every part. A good fixture is almost always cheaper.', focus: ['list'], points: ['t2.2'],
          say: { nl: 'Beide kosten cyclustijd op elk stuk. Een goede mal en goede onderdelen zijn bijna altijd goedkoper.', en: 'Both cost cycle time on every part. A good fixture and good parts are almost always cheaper.' } },
      ],
    },
    {
      id: 's3', lesson: FI, level: 2, still: 0.9, title: { nl: 'Krimp temmen', en: 'Taming shrinkage' },
      beats: [
        { nl: '{t:Hechten|Hechten}: korte lasjes zetten de delen vast en houden de spleet gelijk.', en: '{t:Tack welding|Tack welding}: short welds fix the parts and keep the gap even.', cue: { Hechten: 'tack' }, focus: ['tack'], points: ['t3.1'],
          say: { nl: 'Lassen vervormt, want het lasmetaal krimpt bij afkoelen en trekt de delen mee. {t:Hechten|Hechten} zet de delen vooraf vast met korte lasjes. Die houden de spleet gelijk en weerstaan een deel van de krimp.', en: 'Welding distorts, because the weld metal shrinks as it cools and pulls the parts along. {t:Tack welding|Tack welding} fixes the parts beforehand with short welds. They keep the gap even and resist part of the shrinkage.' } },
        { nl: 'De {t:Lasvolgorde|lasvolgorde}: symmetrisch, van het midden naar de uiteinden.', en: 'The {t:Welding sequence|welding sequence}: symmetrical, from the centre to the ends.', cue: { Lasvolgorde: 'seq' }, focus: ['seq'], points: ['t3.2'],
          say: { nl: 'De {t:Lasvolgorde|lasvolgorde} is de tweede knop. Last symmetrisch om het midden, van het midden naar de vrije uiteinden, in korte stukken. Bij terugstaplassen leg je korte stukken tegen de looprichting in. Zo heffen de krimpkrachten elkaar zoveel mogelijk op.', en: 'The {t:Welding sequence|welding sequence} is the second knob. Weld symmetrically around the centre, from the centre to the free ends, in short pieces. In back-step welding you lay short pieces against the direction of travel. That way the shrinkage forces cancel each other as much as possible.' } },
        { nl: 'Zes lassen, {n:3} mm te kort: {n:0.5} mm krimp per las.', en: 'Six welds, {n:3} mm short: {n:0.5} mm of shrinkage per weld.', focus: ['shrink'], points: ['ex.text.1'],
          say: { nl: 'Elke las krimpt dwars op de naad, dus in de lengte van de ligger. De procesengineer ziet dat dat {n:0.5} mm krimp per las is, samen die {n:3} mm.', en: 'Each weld shrinks across the seam, so along the length of the beam. The process engineer sees that this is {n:0.5} mm of shrinkage per weld, together those {n:3} mm.' } },
        { nl: 'De oplossing: mal en zaaglengtes {n:3} mm langer, en de lasvolgorde vastleggen.', en: 'The fix: fixture and saw lengths {n:3} mm longer, and fix the welding sequence.', focus: ['list'], points: ['ex.text.2'],
          say: { nl: 'De oplossing is de mal en de zaaglengtes zo aanpassen dat de ligger vóór het lassen {n:3} mm langer is. En de lasvolgorde vastleggen, van het midden naar de uiteinden, zodat de krimp elke keer gelijk is.', en: 'The fix is to adjust the fixture and the saw lengths so the beam is {n:3} mm longer before welding. And to fix the welding sequence, from the centre to the ends, so the shrinkage is the same every time.' } },
        { nl: '{t:Voorzetten|Voorzetten}: vooraf langer of scheef, zodat de krimp het recht trekt. Vijf liggers binnen ±{n:1} mm.', en: '{t:Presetting|Presetting}: longer or angled beforehand, so shrinkage pulls it true. Five beams within ±{n:1} mm.', cue: { Voorzetten: 'preset' }, focus: ['preset'], points: ['t4.1', 'ex.text.3'],
          say: { nl: '{t:Voorzetten|Voorzetten} is de derde knop. Je zet de delen vooraf scheef of langer, zodat de krimp ze recht trekt. Hoeveel, bepaal je met proefstukken. Na de aanpassing meet hij vijf liggers, allemaal binnen ±{n:1} mm.', en: '{t:Presetting|Presetting} is the third knob. You set the parts beforehand angled or longer, so the shrinkage pulls them true. How much, you decide with test pieces. After the adjustment he measures five beams, all within ±{n:1} mm.' } },
        { nl: 'Veel inklemmen houdt het recht, maar de spanning blijft erin.', en: 'Clamping hard keeps it straight, but the stress stays in.', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Veel inklemmen heeft een prijs. Het werkstuk blijft recht, maar de spanning blijft erin en kan later scheuren of vervormen bij het verspanen.', en: 'Clamping hard has a price. The workpiece stays straight, but the stress stays in and can crack or distort later when machining.' } },
        { nl: 'Bij vervorming vraag je: wat zeggen de eerste stukken, en ligt de volgorde vast?', en: 'With distortion you ask: what do the first pieces say, and is the sequence fixed?', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Bij vervorming vraag je dus wat de meting van de eerste stukken zegt. En of de volgorde is vastgelegd in het robotprogramma en de lasmethode.', en: 'With distortion you therefore ask what the measurement of the first pieces says. And whether the sequence is fixed in the robot program and the welding method.' } },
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
  [STATV, TORCHV, WIDE], // s1: the fixture, the blind robot, the stops
  [TORCHV, TORCHV, WIDE], // s2: finding the seam
  [WIDE, WIDE, WIDE, WIDE, WIDE, WIDE, WIDE], // s3: the beam
];

const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
