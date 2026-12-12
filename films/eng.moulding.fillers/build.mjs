// Dev tool, not shipped. Builds the lesson film "Vulstoffen en recyclaat / Fillers and recyclate" for the lesson
// eng.moulding.fillers (level 4 of the topic Kunststoffen of Spuitgieten). Film split (11 Dec 2026): the old film
// (id eng.moulding.materials) served four lessons and is retired. This film has a short opening, the old scene on glass
// fibre and recyclate, and beats that carry the rest of the lesson (fillers and wear, the fill simulation, the choice per
// part, the worked example and its question). Its sister is films/eng.moulding.polymers; the press and the stage library
// are in films/eng.moulding.materials.
//
//   node films/eng.moulding.fillers/build.mjs            build the page
//   node films/eng.moulding.fillers/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.fillers.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.moulding.materials/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const FI = 'eng.moulding.fillers';
const { WHOLE, BARREL_L, PRESS_L } = FILM_CAMS;
const KEYS = [
  [BARREL_L], // s1 opening
  [BARREL_L, BARREL_L], // s2 glass fibre and wear
  [WHOLE, WHOLE, WHOLE], // s3 fibres in the flow (full card)
  [PRESS_L, PRESS_L], // s4 recyclate
  [PRESS_L, PRESS_L, PRESS_L, PRESS_L, PRESS_L, PRESS_L, PRESS_L], // s5 choosing per part
];
const spec = {
  id: FI,
  title: { nl: 'Vulstoffen en recyclaat', en: 'Fillers and recyclate' },
  lessons: [FI],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: FI, level: 4, still: 0.5, title: { nl: 'Wat een vulstof doet', en: 'What a filler does' },
      beats: [
        { nl: 'Vulstoffen veranderen een kunststof.', en: 'Fillers change a plastic.', focus: null,
          say: { nl: 'Vulstoffen veranderen de eigenschappen van een kunststof. Glasvezel is de bekendste, en die maakt het materiaal sterker en stijver. Maar dat heeft een prijs.', en: 'Fillers change the properties of a plastic. Glass fibre is the best known, and it makes the material stronger and stiffer. But that has a price.' } },
      ],
    },
    {
      id: 's2', lesson: FI, level: 4, still: 0.5, title: { nl: 'Glasvezel en slijtage', en: 'Glass fibre and wear' },
      beats: [
        { nl: 'Korte glasvezels, {n:15} tot {n:50}% van het gewicht: GF30 is {n:30}% glas.', en: 'Short glass fibres, {n:15} to {n:50}% of the weight: GF30 is {n:30}% glass.', focus: null, points: ['t1.1'],
          say: { nl: 'Korte glasvezels maken kunststoffen als PA en PP veel stijver en sterker. Daardoor kunnen ze metalen beugels vervangen. Vaak is dat {n:15} tot {n:50} procent van het gewicht, en GF30 betekent {n:30} procent glas. Talk en andere minerale vulstoffen maken PP goedkoop stijver en maatvaster.', en: 'Short glass fibres make plastics like PA and PP much stiffer and stronger. So they can replace metal brackets. Often that is {n:15} to {n:50} percent of the weight, and GF30 means {n:30} percent glass. Talc and other mineral fillers make PP cheaply stiffer and more stable in size.' } },
        { nl: 'De prijs is {t:Abrasie|abrasie}: glasvezel slijpt schroef, cilinder en matrijs.', en: 'The price is {t:Abrasion|abrasion}: glass fibre grinds screw, barrel and mould.', cue: { Abrasie: 'abr' }, focus: ['abr', 'barrel'], points: ['t1.2'],
          say: { nl: 'De prijs is {t:Abrasie|abrasie}. Glasvezel slijpt schroeven, cilinders en matrijzen als schuurpapier. Spuitgieters draaien deze typen op geharde cilinders en plannen vaker matrijsonderhoud.', en: 'The price is {t:Abrasion|abrasion}. Glass fibre grinds screws, barrels and moulds like sandpaper. Moulders run these grades on hardened barrels and plan mould maintenance more often.' } },
      ],
    },
    {
      id: 's3', lesson: FI, level: 4, still: 0.5, title: { nl: 'Vezels in de stroming', en: 'Fibres in the flow' },
      beats: [
        { nl: '{t:Vezeloriëntatie|Vezeloriëntatie}: de vezels gaan in de vloeirichting liggen.', en: '{t:Fibre orientation|Fibre orientation}: the fibres line up with the flow.', cue: { Vezeloriëntatie: 'fibre' }, focus: ['fibre'], points: ['t2.1'],
          say: { nl: 'Vezels richten zich naar de stroming. Die {t:Vezeloriëntatie|vezeloriëntatie} zie je hier. Vanaf het aanspuitpunt gaan de vezels in de vloeirichting liggen.', en: 'Fibres line up with the flow. You see that {t:Fibre orientation|fibre orientation} here. From the gate on, the fibres lie in the flow direction.' } },
        { nl: '{t:Anisotrope krimp|Anisotrope krimp}: zo’n {n:0.3}% in de lengte, {n:0.7}% dwars.', en: '{t:Anisotropic shrinkage|Anisotropic shrinkage}: about {n:0.3}% along, {n:0.7}% across.', cue: { 'Anisotrope krimp': 'aniso' }, focus: ['aniso'], points: ['t2.1'],
          say: { nl: 'Daardoor krimpt een glasgevuld product in de vloeirichting veel minder dan dwars erop. Voor een PA6-type met glasvezel is dat zo’n {n:0.3} procent in de lengte en {n:0.7} procent dwars. Deze {t:Anisotrope krimp|anisotrope krimp}, verschillend per richting, is de hoofdoorzaak van kromtrekken bij glasgevulde producten.', en: 'So a glass-filled part shrinks much less in the flow direction than across it. For a PA6 grade with glass fibre that is about {n:0.3} percent along and {n:0.7} percent across. This {t:Anisotropic shrinkage|anisotropic shrinkage}, different per direction, is the main cause of warpage in glass-filled parts.' } },
        { nl: 'Het aanspuitpunt bepaalt hoe het kromtrekt; een vulsimulatie toont het vooraf.', en: 'The gate decides how it warps; a fill simulation shows it in advance.', focus: ['fibre'], points: ['t2.2'],
          say: { nl: 'De plek van het aanspuitpunt bepaalt dus hoe het product kromtrekt. Een vulsimulatie, een computermodel van hoe de kunststof de matrijs vult, laat de vezeloriëntatie zien voordat het staal gefreesd wordt.', en: 'So the position of the gate decides how the part warps. A fill simulation, a computer model of how the plastic fills the mould, shows the fibre orientation before the steel is cut.' } },
      ],
    },
    {
      id: 's4', lesson: FI, level: 4, still: 0.5, title: { nl: 'Recyclaat', en: 'Recyclate' },
      beats: [
        { nl: '{t:Recyclaat|Recyclaat}: kunststof uit afval, gereinigd en weer tot korrels gemaakt.', en: '{t:Recyclate|Recyclate}: plastic from waste, cleaned and made into pellets again.', cue: { Recyclaat: 'recy' }, focus: ['recy'], points: ['t3.1'],
          say: { nl: '{t:Recyclaat|Recyclaat} is kunststof uit gebruikte producten of uit productieafval, gereinigd en opnieuw tot korrels gemaakt. Klanten vragen er steeds vaker een aandeel van.', en: '{t:Recyclate|Recyclate} is plastic from used products or from production waste, cleaned and made into pellets again. Customers increasingly ask for a share of it.' } },
        { nl: 'De uitdaging is spreiding: de {t:Smeltindex|smeltindex} verschilt per batch.', en: 'The challenge is spread: the {t:Melt flow index|melt flow index} differs per batch.', cue: { Smeltindex: 'mfi' }, focus: ['mfi'], points: ['t3.2'],
          say: { nl: 'De {t:Smeltindex|smeltindex} is een standaardtest voor hoe makkelijk de smelt vloeit. Hij kan per batch verschillen, net als kleur, geur en vervuiling. Een proces dat op nieuw materiaal is ingesteld, kan buiten zijn venster raken. Specificeer dus de spreiding van de smeltindex per batch, niet alleen het gemiddelde.', en: 'The {t:Melt flow index|melt flow index} is a standard test for how easily the melt flows. It can differ per batch, as can colour, smell and contamination. A process set up on new material can drift out of its window. So specify the spread of the melt flow index per batch, not just the average.' } },
      ],
    },
    {
      id: 's5', lesson: FI, level: 4, still: 0.5, title: { nl: 'Kiezen per stuk', en: 'Choosing per part' },
      beats: [
        { nl: 'Materiaalkeuze is kosten en risico: vergelijk per stuk, niet per kilo.', en: 'Choosing a material is cost and risk: compare per part, not per kilo.', focus: null, points: ['t4.1'],
          say: { nl: 'Materiaalkeuze is een beslissing over kosten en risico. Vergelijk de prijs per stuk en niet per kilo. Dat is volume, maal dichtheid, maal prijs. Een type dat per kilo goedkoper is maar zwaarder, kan per stuk toch duurder zijn.', en: 'Choosing a material is a decision about cost and risk. Compare the price per part and not per kilo. That is volume, times density, times price. A grade that is cheaper per kilo but heavier can still cost more per part.' } },
        { nl: 'Een expert weegt ook stijfheid bij temperatuur, kromtrekken en leverzekerheid.', en: 'An expert also weighs stiffness at temperature, warpage and security of supply.', focus: null, points: ['t4.2'],
          say: { nl: 'Een expert weegt ook stijfheid bij temperatuur en kromtrekken. Daarbij komen matrijsslijtage, leverzekerheid en recyclebaarheid. Glasgevulde typen zijn lastiger te recyclen. Een geloofwaardige vraag is wat er met product en proces gebeurt als dit type drie maanden niet leverbaar is.', en: 'An expert also weighs stiffness at temperature and warpage. Added to that come mould wear, security of supply and recyclability. Glass-filled grades are harder to recycle. A credible question is what happens to product and process if this grade is not available for three months.' } },
        { nl: 'Beugel van {n:50} cm³: PA66 GF30 € {n:4.00} per kg, {n:1.36} g/cm³; PP GF30 € {n:2.20}, {n:1.12} g/cm³.', en: 'Bracket of {n:50} cm³: PA66 GF30 € {n:4.00} per kg, {n:1.36} g/cm³; PP GF30 € {n:2.20}, {n:1.12} g/cm³.', focus: null, points: ['ex.text.1'],
          say: { nl: 'Een beugel van {n:50} kubieke centimeter kan in PA66 of in PP, allebei met {n:30} procent glasvezel. PA66 kost {n:4.00} euro per kilo bij een dichtheid van {n:1.36}. PP kost {n:2.20} euro per kilo bij {n:1.12}. De dichtheden komen uit databladen en de prijzen zijn aannames.', en: 'A bracket of {n:50} cubic centimetres can be made in PA66 or in PP, both with {n:30} percent glass fibre. PA66 costs {n:4.00} euros per kilo at a density of {n:1.36}. PP costs {n:2.20} euros per kilo at {n:1.12}. The densities come from data sheets and the prices are assumptions.' } },
        { nl: 'PA66: {n:68} g à € {n:4.00} per kg, ongeveer € {n:0.272} per stuk.', en: 'PA66: {n:68} g at € {n:4.00} per kg, about € {n:0.272} per part.', focus: null, points: ['ex.text.2'],
          say: { nl: 'De beugel van PA66 weegt {n:68} gram. Bij {n:4.00} euro per kilo is dat ongeveer {n:0.272} euro per stuk.', en: 'The PA66 bracket weighs {n:68} grams. At {n:4.00} euros per kilo that is about {n:0.272} euros per part.' } },
        { nl: 'Wat kost de beugel in PP GF30, en wat checken de engineers voor de overstap?', en: 'What does the bracket cost in PP GF30, and what do the engineers check before switching?', focus: null, points: ['ex.ask'],
          say: { nl: 'En wat kost dezelfde beugel in PP? En wat moeten de engineers checken voordat ze overstappen?', en: 'And what does the same bracket cost in PP? And what must the engineers check before they switch?' } },
        { nl: 'PP: {n:56} g à € {n:2.20} per kg, ongeveer € {n:0.123} per stuk: minder dan de helft.', en: 'PP: {n:56} g at € {n:2.20} per kg, about € {n:0.123} per part: less than half.', focus: null, points: ['ex.reveal.1'],
          say: { nl: 'De beugel van PP weegt {n:56} gram en kost bij {n:2.20} euro per kilo ongeveer {n:0.123} euro per stuk. Dat is minder dan de helft.', en: 'The PP bracket weighs {n:56} grams and at {n:2.20} euros per kilo costs about {n:0.123} euros per part. That is less than half.' } },
        { nl: 'Check eerst stijfheid en kruip bij gebruikstemperatuur, kromtrekken, holtemaat en vrijgave.', en: 'First check stiffness and creep at use temperature, warpage, cavity size and release.', focus: null, points: ['ex.reveal.1'],
          say: { nl: 'Voor de overstap checken ze de stijfheid en de kruip bij de gebruikstemperatuur, want PP wordt veel eerder zacht dan PA. Dan het kromtrekken, de holtemaat voor de andere krimp, en de vrijgave door de klant.', en: 'Before switching they check stiffness and creep at the use temperature, because PP softens much sooner than PA. Then the warpage, the cavity size for the other shrinkage, and release by the customer.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'De achterkant van een spuitgietpers met de cilinder en verwarmingsbanden. Daarover kaarten: een schaal van glasvezel in procent van het gewicht, een schroefgang nieuw en versleten, een plaat die vanuit een aanspuitpunt vult met vezels in de stroomrichting en de krimp langs en dwars, zakken recyclaat met de smeltindex per batch, een lijst van wat een expert weegt en de prijs per stuk van een beugel in PA66 en in PP.',
  en: 'The rear of an injection moulding press with the barrel and heater bands. Over it cards: a scale of glass fibre as a percentage of the weight, a screw flight new and worn, a plate filling from a gate with fibres in the flow direction and the shrinkage along and across, bags of recyclate with the melt flow index per batch, a list of what an expert weighs and the price per part of a bracket in PA66 and in PP.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
