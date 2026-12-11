// Dev tool, not shipped. Builds the lesson film "Het bewerkingscentrum / The machining centre" for the lesson
// eng.machining.mill (level 1 of the milling topic of Verspanen). Film split (11 Dec 2026): the old film "Frezen"
// served four lessons; this lesson now has its own film from the old scenes 1 to 3 (the machine, the face mill, the
// pocket and the contour) and gap beats for the points the old scenes missed (the three axes, the horizontal machine
// with two pallets, the teeth of an end mill, the program of the example). The machine, its drawing and the stage
// library are shared with the other milling films (films/eng.machining.milling/room.mjs, stage-lib.js).
//
//   node films/eng.machining.mill/build.mjs            build the page
//   node films/eng.machining.mill/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.mill.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, css, label, stageScriptOf, k } from '../eng.machining.milling/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.mill';
const L1 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Het bewerkingscentrum', en: 'The machining centre' },
  lessons: [L1],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cardsOf', 'horizSvg'] },
  scenes: [
    {
      id: 's1', lesson: L1, level: 1, still: 0.85, title: { nl: 'Het bewerkingscentrum', en: 'The machining centre' },
      beats: [
        { nl: 'Een {t:Bewerkingscentrum|bewerkingscentrum} is een CNC-freesmachine die zelf gereedschap wisselt.', en: 'A {t:Machining centre|machining centre} is a CNC milling machine that changes its own tools.', cue: { Bewerkingscentrum: 'vmc' }, focus: ['vmc'], points: ['t1.1'],
          say: { nl: 'Dit is een {t:Bewerkingscentrum|bewerkingscentrum}. Het is een CNC-freesmachine die zelf van gereedschap wisselt. Achter een deur met een raam zit de tafel, met het werkstuk vast in een bankschroef of een mal. Boven de tafel zit de spil, die het gereedschap laat draaien.',
            en: 'This is a {t:Machining centre|machining centre}. It is a CNC milling machine that changes its own tools. Behind a door with a window sits the table, with the workpiece held in a vice or a fixture. Above the table sits the spindle, which turns the tool.' } },
        { nl: 'Opzij hangt het magazijn: het programma roept een gereedschap op en de wisselaar zet het in de spil.', en: 'At the side hangs the magazine: the program calls up a tool and the changer puts it in the spindle.', focus: ['vmc'], points: ['t1.2'],
          say: { nl: 'Opzij zit het magazijn, met tientallen gereedschappen in houders. Het programma roept een gereedschap op. De gereedschapswisselaar zet het in een paar seconden in de spil, en de volgende bewerking begint.',
            en: 'At the side sits the magazine, with dozens of tools in holders. The program calls up a tool. The tool changer puts it in the spindle in a few seconds, and the next operation begins.' } },
      ],
    },
    {
      id: 's2', lesson: L1, level: 1, still: 0.5, title: { nl: 'Assen en soorten', en: 'Axes and kinds' },
      beats: [
        { nl: 'Drie assen: X links-rechts, Y voor-achter, Z op-neer. De tafel gaat in X en Y, de spil in Z.', en: 'Three axes: X left-right, Y front-back, Z up-down. The table moves in X and Y, the spindle in Z.', focus: ['vmc'], points: ['t2.1'],
          say: { nl: 'Dit is een verticaal bewerkingscentrum, de meest voorkomende soort. De spil staat rechtop. Er zijn drie assen. X is links-rechts, Y is voor-achter en Z is op-neer. Meestal beweegt de tafel in X en Y, en de spil in Z.',
            en: 'This is a vertical machining centre, the most common kind. The spindle stands upright. There are three axes. X is left-right, Y is front-back and Z is up-down. Usually the table moves in X and Y, and the spindle in Z.' } },
        { nl: 'Een horizontaal centrum heeft een liggende spil en een draaiende tafel: vier kanten, twee pallets.', en: 'A horizontal centre has a flat spindle and a turning table: four sides, two pallets.', focus: ['trunnion'], points: ['t2.2'],
          say: { nl: 'Bij een horizontaal bewerkingscentrum ligt de spil plat en draait de tafel, zodat je vier kanten van een blok bereikt. Die zie je bij series en zwaar werk, vaak met twee pallets. De operator spant het ene werkstuk op terwijl het andere bewerkt wordt.',
            en: 'On a horizontal machining centre the spindle lies flat and the table turns, so you reach four sides of a block. You see those in series and heavy work, often with two pallets. The operator clamps one workpiece while the other is being machined.' } },
      ],
    },
    {
      id: 's3', lesson: L1, level: 1, still: 0.62, title: { nl: 'De vlakfrees', en: 'The face mill' },
      beats: [
        { nl: 'Een deksel voor een pomphuis uit een blok aluminium van {n:100} × {n:80} × {n:25} mm.', en: 'A cover for a pump housing from an aluminium block of {n:100} × {n:80} × {n:25} mm.', read: { nl: 'blok {n:100} × {n:80} × {n:25} mm', en: 'block {n:100} × {n:80} × {n:25} mm' }, focus: null, points: ['ex.text.1'],
          say: { nl: 'Als voorbeeld maken we het deksel van een pomphuis, uit een blok aluminium van {n:100} bij {n:80} bij {n:25} millimeter in een bankschroef. De CAM-software, het programma dat de route van het gereedschap plant, voorspelt de tijd van elke bewerking.',
            en: 'As an example we make the cover of a pump housing, from an aluminium block of {n:100} by {n:80} by {n:25} millimetres in a vice. The CAM software, the program that plans the route of the tool, predicts the time of every operation.' } },
        { nl: 'Er zijn twee soorten frezen. T1 is de {t:Vlakfrees|vlakfrees}: een brede schijf met wisselplaten rondom.', en: 'There are two kinds of cutters. T1 is the {t:Face mill|face mill}: a wide disc with inserts all around.', cue: { Vlakfrees: 'facemill' }, focus: ['facemill'], points: ['t3.1'],
          say: { nl: 'Er zijn twee soorten frezen. De eerste, T1, is de {t:Vlakfrees|vlakfrees}. Dat is een brede schijf met wisselplaten rondom.',
            en: 'There are two kinds of cutters. The first, T1, is the {t:Face mill|face mill}. That is a wide disc with inserts all around it.' } },
        { nl: 'In een paar banen maakt hij de bovenkant vlak, in {n:1} minuut.', en: 'In a few passes it makes the top flat, in {n:1} minute.', cues: ['facemill'], read: { nl: 'T1 vlakfrees · {n:1} min', en: 'T1 face mill · {n:1} min' }, focus: ['facemill'], points: ['t3.1', 'ex.text.2'],
          say: { nl: 'In een paar banen maakt hij de bovenkant van het blok vlak. Dat kost {n:1} minuut. Vanaf dat vlak tellen de maten die nog komen.',
            en: 'In a few passes it makes the top of the block flat. That takes {n:1} minute. The sizes still to come count from that face.' } },
      ],
    },
    {
      id: 's4', lesson: L1, level: 1, still: 0.9, title: { nl: 'De vingerfrees en de kamer', en: 'The end mill and the pocket' },
      beats: [
        { nl: 'Dan T2, een {t:Vingerfrees|vingerfrees} van Ø{n:10}: een smalle staaf met snijkanten op zijkant en punt.', en: 'Then T2, a Ø{n:10} {t:End mill|end mill}: a slim rod with cutting edges on its side and its tip.', cue: { Vingerfrees: 'endmill' }, focus: ['endmill'], points: ['t3.1'],
          say: { nl: 'Dan T2, een {t:Vingerfrees|vingerfrees} van {n:10} millimeter. Dat is een smalle staaf met snijkanten op de zijkant en de punt. Hij maakt sleuven, zijkanten en kamers.',
            en: 'Then T2, an {t:End mill|end mill} of {n:10} millimetres. That is a slim rod with cutting edges on its side and its tip. It makes slots, sides and pockets.' } },
        { nl: 'Hij freest een {t:Kamer|kamer} van {n:60} × {n:40} mm, {n:8} mm diep: een uitsparing met een bodem.', en: 'It mills a {t:Pocket|pocket} of {n:60} × {n:40} mm, {n:8} mm deep: a recess with a floor.', cue: { Kamer: 'pocket' }, read: { nl: 'T2 Ø{n:10} · kamer {n:60} × {n:40} × {n:8} · {n:3} min', en: 'T2 Ø{n:10} · pocket {n:60} × {n:40} × {n:8} · {n:3} min' }, focus: ['pocket'], points: ['t4.1', 'ex.text.2'],
          say: { nl: 'Hij freest een {t:Kamer|kamer} voor. Dat is een uitsparing met een bodem, als een bakje in het werkstuk. Hier {n:60} bij {n:40} millimeter en {n:8} millimeter diep. Dat kost {n:3} minuten.',
            en: 'It rough-mills a {t:Pocket|pocket}. That is a recess with a floor, like a small tray in the workpiece. Here {n:60} by {n:40} millimetres and {n:8} millimetres deep. That takes {n:3} minutes.' } },
        { nl: 'Vingerfrezen hebben een paar snijkanten, de tanden. Meer tanden: sneller voeden, minder ruimte voor spanen.', en: 'End mills have a few cutting edges, the teeth. More teeth: faster feeding, less room for chips.', focus: ['endmill'], points: ['t3.2'],
          say: { nl: 'Vingerfrezen zijn vaak van massief hardmetaal en hebben een paar snijkanten, die je tanden noemt. Hoe meer tanden, hoe sneller hij kan voeden. Maar hoe minder ruimte er is voor de spanen.',
            en: 'End mills are often made of solid carbide and have a few cutting edges, which you call teeth. The more teeth, the faster it can feed. But the less room there is for the chips.' } },
      ],
    },
    {
      id: 's5', lesson: L1, level: 1, still: 0.9, title: { nl: 'De contour', en: 'The contour' },
      beats: [
        { nl: 'T3, Ø{n:8}, volgt met zijn zijkant de vorm: de {t:Contour|contour}. De hoeken worden zo rond als de frees.', en: 'T3, Ø{n:8}, follows the shape with its side: the {t:Contour|contour}. The corners get as round as the cutter.', cue: { Contour: 'contour' }, read: { nl: 'T3 Ø{n:8} · hoekradius {n:4} mm · {n:2} min', en: 'T3 Ø{n:8} · corner radius {n:4} mm · {n:2} min' }, focus: ['contour'], points: ['t4.1', 'ex.text.2'],
          say: { nl: 'T3, een frees van {n:8} millimeter, maakt de kamer en de buitencontour af. De {t:Contour|contour} is de omtrek. De frees loopt met zijn zijkant langs de buitenkant of binnenkant van de vorm. Dat kost {n:2} minuten.',
            en: 'T3, a cutter of {n:8} millimetres, finishes the pocket and the outer contour. The {t:Contour|contour} is the outline. The cutter runs its side along the outside or the inside of the shape. That takes {n:2} minutes.' } },
        { nl: 'Een ronde frees maakt geen scherpe binnenhoek: de hoek is minstens zo rond als de frees.', en: 'A round cutter makes no sharp inside corner: the corner is at least as round as the cutter.', focus: ['contour'], points: ['t4.2', 'ex.text.3'],
          say: { nl: 'Een ronde frees maakt nooit een scherpe binnenhoek. De hoek wordt minstens zo rond als de straal van de frees. Een frees van {n:10} millimeter laat een radius van {n:5} millimeter achter, deze van {n:8} een radius van {n:4}. Wil de tekening het scherper, dan wordt het een kleinere en tragere frees. Of vonkeroderen, EDM.',
            en: 'A round cutter never makes a sharp inside corner. The corner gets at least as round as the cutter’s radius. A cutter of {n:10} millimetres leaves a radius of {n:5} millimetres, this one of {n:8} a radius of {n:4}. If the drawing wants it sharper, it becomes a smaller and slower cutter. Or spark erosion, EDM.' } },
      ],
    },
    {
      id: 's6', lesson: L1, level: 1, still: 0.9, title: { nl: 'Het programma', en: 'The program' },
      beats: [
        { nl: 'T4 en T5: vier gaten aanboren en boren, {n:1} minuut.', en: 'T4 and T5: spot and drill four holes, {n:1} minute.', read: { nl: 'T4 + T5 gaten · {n:1} min', en: 'T4 + T5 holes · {n:1} min' }, focus: null, points: ['ex.text.2'],
          say: { nl: 'T4 en T5 maken de vier gaten. Eerst aanboren, dus een kort startkuiltje maken, en dan boren. Dat kost {n:1} minuut.',
            en: 'T4 and T5 make the four holes. First spotting, which means making a short starting dimple, and then drilling. That takes {n:1} minute.' } },
        { nl: 'Samen {n:7} minuten, met laden en lossen {n:8} minuten per stuk.', en: 'Together {n:7} minutes, with loading and unloading {n:8} minutes per part.', focus: null, points: ['ex.text.3'],
          say: { nl: 'Samen komt het programma op {n:7} minuten. Met een minuut laden en lossen erbij is dat {n:8} minuten per stuk.',
            en: 'Together the program takes {n:7} minutes. With a minute for loading and unloading, that is {n:8} minutes per part.' } },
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
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.5));
}

// the room scenes this film draws: 1 the machining centre (twice: its motion, then held for the axes), 2 the face mill, 3 pocket and contour (in two parts, then held for the program)
const OLD = [0, 0, 1, 2, 2, 2];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
