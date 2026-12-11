// Dev tool, not shipped. Builds the lesson film "Elke nagel een curve / A curve for every rivet" for the lesson
// eng.joining.rivets (level 3 of the topic Lijmen en mechanisch verbinden of Lassen en verbinden). Film split (11 Dec
// 2026): the old family film served four lessons and is split; this lesson gets its own film: a short opening on the
// battery tray cell, the blind rivet and what its quality depends on, the self-piercing rivet in section (head height,
// interlock, residual thickness), the force-displacement curve and its window, the bottom thickness of a clinch point and
// the drifting mean of the worked example. The tray, its cards and the stage library are shared with eng.joining.bonding
// (../eng.joining.bonding/room.mjs and stage-lib.js).
//
//   node films/eng.joining.rivets/build.mjs            build the page
//   node films/eng.joining.rivets/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.rivets.html: one offline page. The worked example of the lesson runs
// through it: a cell setting self-piercing rivets in an aluminium tailgate, a window of 36 to 44 kN, a mean of 42,8 kN
// that climbs 0,4 kN per 1.000 rivets, and 3.000 rivets a shift.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, WIDE, JOINT, css, stageScriptOf, k, label } from '../eng.joining.bonding/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const RI = 'eng.joining.rivets';

const spec = {
  id: RI,
  title: { nl: 'Elke nagel een curve', en: 'A curve for every rivet' },
  lessons: [RI],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: ['cardsOf', 'render'] },
  scenes: [
    {
      id: 's1', lesson: RI, level: 3, still: 0.9, title: { nl: 'Twee soorten klinknagels', en: 'Two kinds of rivets' },
      beats: [
        { nl: 'Een cel zet zelfponsende klinknagels in een aluminium achterklep. Hoe zie je dat elke nagel goed zit?', en: 'A cell sets self-piercing rivets in an aluminium tailgate. How do you see that every rivet sits right?', focus: ['spr'], points: ['ex.text.1'],
          say: { nl: 'Een cel zet zelfponsende klinknagels in een aluminium achterklep. Hoe weet je dat elke nagel goed zit? Eerst kijken we naar de nagels zelf.', en: 'A cell sets self-piercing rivets in an aluminium tailgate. How do you know every rivet sits right? First we look at the rivets themselves.' } },
        { nl: 'Een {t:Blindklinknagel|blindklinknagel} zet je vanaf één kant: de doorn stuikt de kraag op en breekt af.', en: 'A {t:Blind rivet|blind rivet} is set from one side: the mandrel upsets the tail and snaps off.', cue: { Blindklinknagel: 'blind' }, focus: ['blind'], points: ['t1.1'],
          say: { nl: 'Een {t:Blindklinknagel|blindklinknagel} is een holle nagel met een doorn. Je steekt hem door een voorgeboord gat en trekt de doorn terug. De achterkant stuikt op tot een kraag en bij een vaste kracht breekt de doorn af. Ideaal als je maar bij één kant kunt.', en: 'A {t:Blind rivet|blind rivet} is a hollow rivet with a mandrel. You push it through a pre-drilled hole and pull the mandrel back. The far end upsets into a collar and at a set force the mandrel snaps. Ideal if you can only reach one side.' } },
        { nl: 'Kwaliteit: het gat, de maat, de braam, en een klemdikte binnen het bereik van de nagel.', en: 'Quality: the hole, the size, the burr, and a grip within the range of the rivet.', focus: ['list'], points: ['t1.2'],
          say: { nl: 'De kwaliteit hangt af van het gat, de maat en de braam, de scherpe boorrand. En van de klemdikte, de totale dikte van de platen. Die moet binnen het bereik van de nagel vallen, anders zit hij los.', en: 'The quality depends on the hole, the size and the burr, the sharp drilled edge. And on the grip, the total thickness of the sheets. It must fall within the range of the rivet, otherwise it sits loose.' } },
      ],
    },
    {
      id: 's2', lesson: RI, level: 3, still: 0.9, title: { nl: 'De doorsnede', en: 'The cross-section' },
      beats: [
        { nl: 'Een zelfponsende nagel snijdt door de bovenplaat en spreidt uit in de onderste, zonder die te doorboren.', en: 'A self-piercing rivet cuts through the top sheet and flares in the bottom one without piercing it.', focus: ['spr'], points: ['t2.1'],
          say: { nl: 'Een zelfponsende klinknagel snijdt door de bovenste plaat en spreidt uit in de onderste, zonder die te doorboren.', en: 'A self-piercing rivet cuts through the top sheet and flares out in the bottom one, without piercing it.' } },
        { nl: 'In de macroslijp meet je de {t:Kophoogte|kophoogte} en de {t:Insluiting|insluiting} van de poot.', en: 'In the cross-section you measure the {t:Head height|head height} and the {t:Interlock|interlock} of the leg.', cue: { Kophoogte: 'head', Insluiting: 'interlock' }, focus: ['head', 'interlock'], points: ['t2.1'],
          say: { nl: 'In een doorgezaagde en geëtste verbinding, een macroslijp, beoordeel je drie maten. De {t:Kophoogte|kophoogte} is hoe ver de kop boven of onder het plaatoppervlak ligt. De {t:Insluiting|insluiting} is hoe ver de uitgespreide poot in de onderste plaat haakt.', en: 'In a sawn and etched joint, a cross-section, you judge three measures. The {t:Head height|head height} is how far the head sits above or below the sheet surface. The {t:Interlock|interlock} is how far the flared leg hooks into the bottom sheet.' } },
        { nl: 'De derde maat is de restdikte van de onderste plaat onder de nagel.', en: 'The third measure is the residual thickness of the bottom sheet under the rivet.', focus: ['rest'], points: ['t2.1'],
          say: { nl: 'De derde maat is de restdikte van de onderste plaat onder de nagel.', en: 'The third measure is the residual thickness of the bottom sheet under the rivet.' } },
        { nl: 'De insluiting bepaalt vooral de sterkte; kophoogte en restdikte vooral de corrosie.', en: 'The interlock mainly decides the strength; head height and residual thickness mainly the corrosion.', focus: ['list'], points: ['t2.2'],
          say: { nl: 'De insluiting bepaalt vooral de sterkte. Kophoogte en restdikte bepalen vooral de corrosie.', en: 'The interlock mainly decides the strength. Head height and residual thickness mainly decide the corrosion.' } },
      ],
    },
    {
      id: 's3', lesson: RI, level: 3, still: 0.9, title: { nl: 'Elke nagel een curve', en: 'A curve for every rivet' },
      beats: [
        { nl: 'Zagen kan niet bij elke nagel. Het gereedschap legt de {t:Kracht-wegcurve|kracht-wegcurve} vast.', en: 'You cannot saw every rivet. The tool records the {t:Force-displacement curve|force-displacement curve}.', cue: { 'Kracht-wegcurve': 'curve' }, focus: ['curve'], points: ['t3.1'],
          say: { nl: 'Zagen kan maar een paar keer per ploeg. Daarom legt het gereedschap bij elke nagel de {t:Kracht-wegcurve|kracht-wegcurve} vast. Dat is de perskracht tegen de afgelegde weg van de stempel. Een goede verbinding heeft een vaste vorm met snijden, uitspreiden, het gevormde aambeeld en een steile stijging aan het eind.', en: 'You can only saw a few times a shift. So the tool records the {t:Force-displacement curve|force-displacement curve} for every rivet. That is the press force against the travel of the punch. A good joint has a fixed shape with cutting, flaring, the formed anvil and a steep rise at the end.' } },
        { nl: 'Elke curve ligt over een venster; erbuiten stopt de cel of gaat het deel naar herstel.', en: 'Every curve is laid over a window; outside it the cell stops or the part goes to repair.', focus: ['curve'], points: ['t3.2'],
          say: { nl: 'De besturing legt elke curve over een venster, een band rond de goede curves uit de validatie. Valt een curve erbuiten, dan stopt de cel of gaat het deel naar een herstelplek.', en: 'The controller lays every curve over a window, a band around the good curves from the validation. If a curve falls outside, the cell stops or the part goes to a repair spot.' } },
        { nl: 'Bij clinchen meet je ook de {t:Bodemdikte|bodemdikte}: hoe dun de knoop onderin is.', en: 'With clinching you also measure the {t:Bottom thickness|bottom thickness}: how thin the button is at the bottom.', cue: { Bodemdikte: 'bottom' }, focus: ['bottom'], points: ['t4.1'],
          say: { nl: 'Clinchen bewaak je net zo. Daarnaast meet je de {t:Bodemdikte|bodemdikte}. Dat is hoe dun de knoop onderin is geperst, de standaardcontrole van een clinchpunt zonder het te breken.', en: 'You monitor clinching in the same way. On top of that you measure the {t:Bottom thickness|bottom thickness}. That is how thin the button is pressed at the bottom, the standard check of a clinch point without breaking it.' } },
        { nl: 'Kruipt het gemiddelde weg: slijtage van stempel of matrijs, of een nieuwe plaatpartij.', en: 'If the mean creeps away: wear of punch or die, or a new sheet batch.', focus: ['drift'], points: ['t4.2'],
          say: { nl: 'Kruipt het gemiddelde langzaam weg, dan is dat meestal slijtage van stempel of matrijs, of een nieuwe partij plaat met een andere dikte of hardheid. Behandel die trend zoals een regelkaart in SPC.', en: 'If the mean slowly creeps away, that is usually wear of the punch or die, or a new batch of sheet with a different thickness or hardness. Treat that trend like a control chart in SPC.' } },
        { nl: 'Venster {n:36} tot {n:44} kN; het gemiddelde staat op {n:42.8} en stijgt {n:0.4} kN per {n:1000} nagels.', en: 'Window {n:36} to {n:44} kN; the mean stands at {n:42.8} and climbs {n:0.4} kN per {n:1000} rivets.', focus: ['drift'], points: ['ex.text.1', 'ex.reveal.1'],
          say: { nl: 'In het voorbeeld is het venster voor de eindkracht {n:36} tot {n:44} kilonewton. Na de laatste matrijswissel staat het gemiddelde op {n:42.8} en het stijgt {n:0.4} kilonewton per {n:1000} nagels.', en: 'In the example the window for the final force is {n:36} to {n:44} kilonewtons. Since the last die change the mean stands at {n:42.8} and climbs {n:0.4} kilonewtons per {n:1000} rivets.' } },
        { nl: 'Over {n:3000} nagels raakt het de grens: binnen één ploeg. Grijp nu in.', en: 'In {n:3000} rivets it hits the limit: within one shift. Act now.', focus: ['drift'], points: ['ex.text.1', 'ex.ask', 'ex.reveal.1'],
          say: { nl: 'Na {n:3000} nagels raakt het gemiddelde de bovengrens. De cel zet er {n:3000} per ploeg, dus dat is binnen één ploeg. En de losse curves spreiden rond het gemiddelde, dus de eerste afkeur komt nog eerder.', en: 'After {n:3000} rivets the mean hits the upper limit. The cell sets {n:3000} per shift, so that is within one shift. And the single curves scatter around the mean, so the first rejects come even earlier.' } },
        { nl: 'Nu: matrijs en stempel inspecteren, plaatpartij checken, macroslijp, wisselinterval vastleggen.', en: 'Now: inspect die and punch, check the sheet batch, a cross-section, record the change interval.', focus: ['list'], points: ['ex.reveal.1'],
          say: { nl: 'Wat je nu al doet is matrijs en stempel inspecteren en de plaatpartij en dikte checken. Maak een macroslijp om kophoogte en insluiting te zien. En leg vast na hoeveel nagels de matrijs gewisseld wordt.', en: 'What you do now is inspect the die and punch and check the sheet batch and thickness. Make a cross-section to see head height and interlock. And record after how many rivets the die gets changed.' } },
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
  [JOINT, WIDE, WIDE], // s1: the rivet setter at work, then cards
  [WIDE, WIDE, WIDE, WIDE], // s2
  [WIDE, WIDE, WIDE, WIDE, WIDE, WIDE, WIDE], // s3
];

const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
