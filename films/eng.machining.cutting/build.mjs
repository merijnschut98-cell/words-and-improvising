// Dev tool, not shipped. Builds the lesson film "Snijsnelheid, voeding en standtijd / Cutting speed, feed and tool life"
// for the lesson eng.machining.cutting (level 2 of the turning topic of Verspanen). Film split (11 Dec 2026): the old
// film "Draaien" served three lessons; this lesson now has its own film from the old scenes 1 to 4, and gap beats for
// the points the old scenes missed (the speeds per material, the feed per tooth, the volume per minute, the rule of
// raising feed and depth first, the sound and the chips, the question for the engineer). The lathe, its drawing and the
// stage library are shared with the other turning films (films/eng.machining.turning/room.mjs, stage-lib.js).
//
//   node films/eng.machining.cutting/build.mjs            build the page
//   node films/eng.machining.cutting/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.cutting.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, W, H, C, css, label, stageScriptOf, k } from '../eng.machining.turning/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.cutting';
const L2 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Snijsnelheid, voeding en standtijd', en: 'Cutting speed, feed and tool life' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.8, title: { nl: 'De snede', en: 'The cut' },
      beats: [
        { nl: 'Een hardmetalen {t:Wisselplaat|wisselplaat} snijdt de draaiende as.', en: 'A {t:Carbide insert|carbide insert} cuts the spinning shaft.', cue: { Wisselplaat: 'insert' }, focus: ['insert'], points: ['t1.2'],
          say: { nl: 'Een CNC-draaibank van dichtbij. De klauwplaat laat een stalen as draaien en de beitel staat stil. Hij snijdt met een kleine {t:Wisselplaat|wisselplaat}. Dat is een vervangbaar puntje van heel hard wolfraamcarbide, vastgeklemd in een houder.',
            en: 'A CNC lathe up close. The chuck spins a steel shaft and the tool stands still. It cuts with a small {t:Carbide insert|carbide insert}. That is a replaceable tip of very hard tungsten carbide, clamped in a holder.' } },
        { nl: 'De {t:Snijsnelheid|snijsnelheid} Vc is hoe snel het materiaal langs de snijkant gaat, in meter per minuut.', en: 'The {t:Cutting speed|cutting speed} Vc is how fast the material passes the cutting edge, in metres per minute.', cue: { Snijsnelheid: 'vc' }, focus: ['vc'], points: ['t1.1'],
          say: { nl: 'De {t:Snijsnelheid|snijsnelheid}, Vc, is hoe snel het materiaal langs de snijkant gaat. Dat meet je in meter per minuut. Gereedschap en materiaal bepalen hem.',
            en: 'The {t:Cutting speed|cutting speed}, Vc, is how fast the material passes the cutting edge. You measure it in metres per minute. The tool and the material decide it.' } },
        { nl: 'Hardmetaal in staal: {n:150} tot {n:300} m/min. Oud HSS: zo’n {n:30}.', en: 'Carbide in steel: {n:150} to {n:300} m/min. Old HSS: about {n:30}.', focus: ['vc'], points: ['t1.2'],
          say: { nl: 'Hardmetaal draait zo’n {n:150} tot {n:300} meter per minuut in staal, {n:100} tot {n:200} in rvs en {n:300} tot {n:1000} of meer in aluminium. Titanium blijft op {n:40} tot {n:80}. Ouder gereedschap van HSS, snelstaal, gaat zo’n {n:30} in staal.',
            en: 'Carbide runs at about {n:150} to {n:300} metres per minute in steel, {n:100} to {n:200} in stainless and {n:300} to {n:1000} or more in aluminium. Titanium stays at {n:40} to {n:80}. Older tools of HSS, high-speed steel, run at about {n:30} in steel.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.75, title: { nl: 'Het toerental', en: 'Spindle speed' },
      beats: [
        { nl: 'Het {t:Toerental|toerental} volgt uit de diameter: n = Vc × {n:1000} / (π × D).', en: 'The {t:Spindle speed|spindle speed} follows from the diameter: n = Vc × {n:1000} / (π × D).', cue: { Toerental: 'rpm' }, focus: ['rpm'], read: { nl: 'Ø{n:50} · {n:200} m/min → {n:200000} / {n:157} = {n:1273} omw/min', en: 'Ø{n:50} · {n:200} m/min → {n:200000} / {n:157} = {n:1273} rpm' }, points: ['t2.1'],
          say: { nl: 'Maar de spil draait in omwentelingen per minuut. Dat {t:Toerental|toerental} volgt uit de snijsnelheid en de diameter. Een werkstuk van {n:50} millimeter op {n:200} meter per minuut vraagt zo’n {n:1273} toeren per minuut.',
            en: 'But the spindle turns in revolutions per minute. That {t:Spindle speed|spindle speed} follows from the cutting speed and the diameter. A workpiece of {n:50} millimetres at {n:200} metres per minute needs about {n:1273} revolutions per minute.' } },
        { nl: 'Een kleinere diameter vraagt meer toeren: de besturing houdt Vc gelijk.', en: 'A smaller diameter needs more revolutions: the control holds Vc constant.', focus: ['rpm'], points: ['t2.2'],
          say: { nl: 'Hoe dunner het werkstuk, hoe sneller de spil moet draaien voor dezelfde snijsnelheid. Daarom hoor je een draaibank optoeren als de beitel naar het midden gaat. De besturing houdt Vc gelijk, tot een ingesteld maximumtoerental.',
            en: 'The thinner the workpiece, the faster the spindle has to turn for the same cutting speed. That is why you hear a lathe speed up when the tool moves towards the centre. The control holds Vc constant, up to a set maximum speed.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.55, title: { nl: 'Voeding en snedediepte', en: 'Feed and depth of cut' },
      beats: [
        { nl: 'De {t:Voeding|voeding} is hoe ver de beitel opschuift: draaien in mm per omwenteling, frezen per tand.', en: 'The {t:Feed|feed} is how far the tool advances: turning in mm per revolution, milling per tooth.', cue: { Voeding: 'feed' }, focus: ['feed'], points: ['t3.1'],
          say: { nl: 'Terwijl de as draait, schuift de beitel erlangs. De {t:Voeding|voeding} is hoe ver hij opschuift terwijl hij snijdt. Bij draaien meet je dat in millimeter per omwenteling, bijvoorbeeld {n:0.25}. Bij frezen reken je per tand van de frees, zeg {n:0.1}. De tafelvoeding volgt dan uit die voeding per tand, het aantal tanden en het toerental.',
            en: 'As the shaft turns, the tool slides along it. The {t:Feed|feed} is how far it advances while it cuts. In turning you measure that in millimetres per revolution, for example {n:0.25}. In milling you count per tooth of the cutter, say {n:0.1}. The table feed then follows from that feed per tooth, the number of teeth and the spindle speed.' } },
        { nl: 'De {t:Snedediepte|snedediepte} ap is hoe diep hij erin gaat: de stap in de as.', en: 'The {t:Depth of cut|depth of cut} ap is how deep it goes in: the step in the shaft.', cue: { Snedediepte: 'ap' }, focus: ['ap'], points: ['t3.2'],
          say: { nl: 'De {t:Snedediepte|snedediepte}, ap, is hoe diep het gereedschap erin gaat. Dat is de stap in de as, in millimeter.',
            en: 'The {t:Depth of cut|depth of cut}, ap, is how deep the tool goes in. That is the step in the shaft, in millimetres.' } },
        { nl: 'Metaal per minuut = Vc × ap × f. Alle drie tellen even zwaar.', en: 'Metal per minute = Vc × ap × f. All three count equally.', focus: ['ap', 'feed', 'vc'], points: ['t3.2'],
          say: { nl: 'Het metaal dat per minuut wegkomt volgt uit snijsnelheid, snedediepte en voeding. Alle drie verhogen dat volume even sterk. Maar de snijsnelheid bepaalt ook het meeste van de warmte en de slijtage.',
            en: 'The metal that comes off per minute follows from cutting speed, depth of cut and feed. All three raise that volume equally. But the cutting speed also decides most of the heat and the wear.' } },
        { nl: 'Voorbeeld Ø{n:60}: f {n:0.3} × {n:1167} = {n:350} mm/min, dus {n:200} mm duurt {n:34} seconden.', en: 'Example Ø{n:60}: f {n:0.3} × {n:1167} = {n:350} mm/min, so {n:200} mm takes {n:34} seconds.', focus: ['feed'], read: { nl: '{n:220000} / {n:188.5} = {n:1167} · {n:200} / {n:350} = {n:34} s', en: '{n:220000} / {n:188.5} = {n:1167} · {n:200} / {n:350} = {n:34} s' }, points: ['ex.text.1', 't4.1'],
          say: { nl: 'In het voorbeeld wordt een as van {n:60} millimeter voorgedraaid over {n:200} millimeter, met hardmetaal op {n:220} meter per minuut en een voeding van {n:0.3}. De spil draait dan {n:1167} toeren. De beitel komt {n:350} millimeter per minuut vooruit. Dat is de voedingssnelheid. Een snede duurt {n:34} seconden.',
            en: 'In the example a shaft of {n:60} millimetres is rough turned over {n:200} millimetres, with carbide at {n:220} metres per minute and a feed of {n:0.3}. The spindle then turns at {n:1167} revolutions. The tool advances {n:350} millimetres per minute. That is the feed rate. One cut takes {n:34} seconds.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.5, title: { nl: 'Standtijd', en: 'Tool life' },
      beats: [
        { nl: 'Sneller snijden: kortere cyclus, maar kortere {t:Standtijd|standtijd}. {n:20}% sneller halveert hem.', en: 'Cutting faster: a shorter cycle, but shorter {t:Tool life|tool life}. {n:20}% faster halves it.', cue: { Standtijd: 'wear' }, focus: ['wear'], points: ['t4.1'],
          say: { nl: 'Waarom niet gewoon sneller snijden? Dan wordt de cyclustijd korter, maar de snijkant wordt heter en slijt sneller. Hoe lang een snijkant meegaat heet de {t:Standtijd|standtijd}. Vuistregel bij hardmetaal. {n:20} procent sneller halveert die ruwweg.',
            en: 'Why not simply cut faster? The cycle time gets shorter, but the edge runs hotter and wears faster. How long a cutting edge lasts is its {t:Tool life|tool life}. Rule of thumb for carbide. {n:20} percent faster roughly halves it.' } },
        { nl: 'Meer voeding kost minder standtijd dan meer snelheid, maar geeft een ruwer oppervlak.', en: 'More feed costs less tool life than more speed, but gives a rougher surface.', focus: ['wear'], points: ['t4.1'],
          say: { nl: 'Meer voeding kost minder standtijd dan meer snelheid. Maar het oppervlak wordt er ruwer van.',
            en: 'More feed costs less tool life than more speed. But the surface gets rougher.' } },
        { nl: 'Dus eerst voeding en snedediepte omhoog, pas dan de snijsnelheid.', en: 'So raise feed and depth of cut first, and only then the cutting speed.', focus: ['wear'], points: ['t4.2'],
          say: { nl: 'Daarom verhogen engineers eerst de voeding en de snedediepte, en pas daarna de snijsnelheid. Voorbewerken haalt het meeste metaal weg. Een aparte, rustigere nabewerkingssnede geeft de eindmaat en het oppervlak.',
            en: 'That is why engineers raise the feed and the depth of cut first, and only then the cutting speed. Roughing removes most of the metal. A separate, calmer finishing cut gives the final size and the surface.' } },
        { nl: 'Voordraaien met f {n:0.4}: {n:467} mm/min, {n:26} seconden per snede, {n:8.6} seconden winst.', en: 'Roughing at f {n:0.4}: {n:467} mm/min, {n:26} seconds per cut, {n:8.6} seconds saved.', focus: ['feed'], read: { nl: 'f {n:0.4} · {n:467} mm/min · {n:26} s', en: 'f {n:0.4} · {n:467} mm/min · {n:26} s' }, points: ['ex.text.2'],
          say: { nl: 'In het voorbeeld gaat de voeding bij het voordraaien naar {n:0.4}. De beitel komt dan {n:467} millimeter per minuut vooruit en de snede duurt {n:26} seconden. Dat scheelt zo’n {n:8.6} seconden per snede.',
            en: 'In the example the feed goes up to {n:0.4} when roughing. The tool then advances {n:467} millimetres per minute and the cut takes {n:26} seconds. That saves about {n:8.6} seconds per cut.' } },
        { nl: '{n:3} sneden × {n:5000} stuks per jaar: zo’n {n:36} uur machinetijd. Nabewerken blijft op f {n:0.15}.', en: '{n:3} cuts × {n:5000} parts a year: about {n:36} hours of machine time. Finishing stays at f {n:0.15}.', focus: ['wear'], points: ['ex.text.2', 'ex.text.3'],
          say: { nl: 'Met {n:3} voorbewerkingssneden per stuk en {n:5000} stuks per jaar is dat zo’n {n:36} uur machinetijd per jaar. De nabewerkingssnede blijft op {n:0.15} voor het oppervlak.',
            en: 'With {n:3} roughing cuts per part and {n:5000} parts a year, that is about {n:36} hours of machine time a year. The finishing cut stays at {n:0.15} for the surface.' } },
      ],
    },
    {
      id: 's5', lesson: L2, level: 2, still: 0.3, title: { nl: 'Horen en zien', en: 'What you hear and see' },
      beats: [
        { nl: 'Een goede snede klinkt als gelijkmatig gesis. Gejank is chatter: trilling.', en: 'A good cut sounds like an even hiss. A high whine is chatter: vibration.', focus: ['insert'], points: ['t5.1'],
          say: { nl: 'Op de vloer klinkt een goede snede als een gelijkmatig gesis. Een hoog gejank of gegil is chatter. Dat is een trilling die een golvend oppervlak achterlaat.',
            en: 'On the floor a good cut sounds like an even hiss. A high whine or scream is chatter. That is a vibration that leaves a wavy surface.' } },
        { nl: 'Spanen horen te breken in korte krulletjes, als een {n:6} of {n:9}. Slierten wikkelen om het werkstuk.', en: 'Chips should break into short curls, like a {n:6} or {n:9}. Long strings wrap round the part.', focus: ['breaker'], points: ['t5.1'],
          say: { nl: 'Ook de spanen vertellen veel. Ze horen te breken in korte krulletjes, in de vorm van een {n:6} of een {n:9}. Lange slierten wikkelen zich om het werkstuk.',
            en: 'The chips tell you a lot too. They should break into short curls, in the shape of a {n:6} or a {n:9}. Long strings wrap themselves round the part.' } },
        { nl: 'Catalogus of “wat altijd werkte”? Wie bepaalde de waarden, en wanneer zijn ze getest?', en: 'Catalogue or “what always worked”? Who set the values, and when were they last tested?', focus: null, points: ['t5.2'],
          say: { nl: 'Engineers steggelen vaak over de waarden uit de catalogus van de gereedschapsleverancier tegenover wat altijd werkte. Een goede vraag is wie de huidige waarden heeft bepaald. En wanneer ze voor het laatst zijn getest.',
            en: 'Engineers often argue about the values from the tool supplier’s catalogue against what always worked. A good question is who set the current values. And when they were last tested.' } },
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

// the room scenes this film draws: 1 the cut, 2 facing, 3 a pass with feed marks, 4 tool wear, 5 the chip breaker
const OLD = [0, 1, 2, 3, 5];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
