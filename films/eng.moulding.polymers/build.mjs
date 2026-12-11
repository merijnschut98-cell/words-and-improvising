// Dev tool, not shipped. Builds the lesson film "Kluwen, kristal en krimp / Tangle, crystal and shrinkage" for the lesson
// eng.moulding.polymers (level 2 of the topic Kunststoffen of Spuitgieten). Film split (11 Dec 2026): the old film
// (id eng.moulding.materials) served four lessons and is retired. This film has a short opening, the old scenes on the
// two families and on shrinkage and the mould, and beats that carry the rest of the lesson (post-shrinkage and stress
// cracking, the cavity rule, the material swap). Its sister is films/eng.moulding.fillers; the press and the stage
// library are in films/eng.moulding.materials.
//
//   node films/eng.moulding.polymers/build.mjs            build the page
//   node films/eng.moulding.polymers/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.polymers.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.moulding.materials/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PO = 'eng.moulding.polymers';
const { WHOLE, BARREL_L } = FILM_CAMS;
const KEYS = [
  [BARREL_L], // s1 opening
  [WHOLE, WHOLE, WHOLE, WHOLE], // s2 tangle or crystal (full card)
  [WHOLE, WHOLE], // s3 post-shrinkage and stress cracking
  [WHOLE, WHOLE, WHOLE], // s4 shrinkage and the mould
];
const spec = {
  id: PO,
  title: { nl: 'Kluwen, kristal en krimp', en: 'Tangle, crystal and shrinkage' },
  lessons: [PO],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: PO, level: 2, still: 0.5, title: { nl: 'Twee families', en: 'Two families' },
      beats: [
        { nl: 'Elke kunststof hoort bij een van twee families.', en: 'Every plastic belongs to one of two families.', focus: null, points: ['t1.1'],
          say: { nl: 'Elke kunststof hoort bij een van twee families, en die familie vertelt de insteller hoe het materiaal zich gedraagt. Hoe het zacht wordt, hoe het stolt en hoe het krimpt.', en: 'Every plastic belongs to one of two families, and the family tells the setter how the material behaves. How it softens, how it sets and how it shrinks.' } },
      ],
    },
    {
      id: 's2', lesson: PO, level: 2, still: 0.5, title: { nl: 'Kluwen of kristal', en: 'Tangle or crystal' },
      beats: [
        { nl: 'Een {t:Amorf|amorfe} kunststof, zoals ABS, PC of PMMA: de moleculen blijven een kluwen.', en: 'An {t:Amorphous|amorphous} plastic, such as ABS, PC or PMMA: the molecules stay a tangle.', cue: { Amorf: 'amorf' }, focus: ['amorf'], points: ['t1.1'],
          say: { nl: 'In een {t:Amorf|amorf} materiaal zoals ABS, PC of acrylaat blijven de lange moleculen willekeurig in elkaar verstrengeld.', en: 'In an {t:Amorphous|amorphous} material such as ABS, PC or acrylic the long molecules stay randomly tangled together.' } },
        { nl: 'Boven de {t:Glasovergangstemperatuur|glasovergangstemperatuur} wordt het zacht, PC rond {n:145} °C.', en: 'Above the {t:Glass transition temperature|glass transition temperature} it softens, PC at about {n:145} °C.', cue: { Glasovergangstemperatuur: 'tg' }, focus: ['tg'], points: ['t1.2'],
          say: { nl: 'Het heeft geen scherp smeltpunt. Boven de {t:Glasovergangstemperatuur|glasovergangstemperatuur} wordt het geleidelijk zachter, van hard via rubberachtig naar vloeibaar, zoals warme toffee. Voor PC ligt die rond {n:145} graden. Daarom houdt PC zijn vorm in kokend water, en wordt ABS al veel eerder zacht.', en: 'It has no sharp melting point. Above the {t:Glass transition temperature|glass transition temperature} it softens gradually, from hard via rubbery to runny, like warm toffee. For PC that is around {n:145} degrees. That is why PC keeps its shape in boiling water, and ABS softens much earlier.' } },
        { nl: 'Semi-kristallijn, zoals PP, PA of POM: een scherp smeltpunt, voor PA6 zo’n {n:220} °C.', en: 'Semi-crystalline, such as PP, PA or POM: a sharp melting point, about {n:220} °C for PA6.', focus: ['semi'], points: ['t2.1'],
          say: { nl: 'Een semi-kristallijne kunststof zoals PP, PA of POM vormt bij afkoelen piepkleine geordende kristallen. Hij heeft een scherp smeltpunt, voor PA6 zo’n {n:220} graden, en stolt snel zodra hij daaronder zakt. Daarom moet hij snel ingespoten worden, met een aanspuitpunt dat niet te vroeg bevriest.', en: 'A semi-crystalline plastic such as PP, PA or POM forms tiny ordered crystals as it cools. It has a sharp melting point, about {n:220} degrees for PA6, and sets quickly once it drops below it. So it has to be injected fast, with a gate that does not freeze too early.' } },
        { nl: 'De {t:Kristalliniteit|kristalliniteit} is het deel dat kristalliseert, meer in een warmere matrijs.', en: 'The {t:Crystallinity|crystallinity} is the share that crystallises, more in a warmer mould.', cue: { Kristalliniteit: 'cryst' }, focus: ['cryst'], points: ['t2.2'],
          say: { nl: 'Het deel van de kunststof dat kristalliseert, heet de {t:Kristalliniteit|kristalliniteit}. Die bepaalt stijfheid, chemische bestendigheid en krimp. En ze hangt af van hoe langzaam het product afkoelt, want een warmere matrijs geeft meer kristallen.', en: 'The share of the plastic that crystallises is called the {t:Crystallinity|crystallinity}. It decides stiffness, chemical resistance and shrinkage. And it depends on how slowly the part cools, because a warmer mould gives more crystals.' } },
      ],
    },
    {
      id: 's3', lesson: PO, level: 2, still: 0.5, title: { nl: 'Nakrimp en scheuren', en: 'Post-shrinkage and cracks' },
      beats: [
        { nl: 'Te koude matrijs: de kristallen groeien dagen door, dat is {t:Nakrimp|nakrimp}.', en: 'Too cold a mould: the crystals keep growing for days, that is {t:Post-shrinkage|post-shrinkage}.', cue: { Nakrimp: 'post' }, focus: ['post'], points: ['t3.1'],
          say: { nl: 'Zo hangt de matrijstemperatuur samen met de maat. Een semi-kristallijn product uit een te koude matrijs heeft te weinig kristallen. Die vormen zich dagen tot weken later op kamertemperatuur alsnog. Door die {t:Nakrimp|nakrimp} passen producten bij de pers wel en bij de klant niet.', en: 'So the mould temperature is tied to the size. A semi-crystalline part from a too-cold mould has too few crystals. They form anyway, days to weeks later at room temperature. Because of that {t:Post-shrinkage|post-shrinkage}, parts fit at the press and not at the customer.' } },
        { nl: 'Amorf krimpt minder en gelijkmatiger, maar kent {t:Spanningsscheuren|spanningsscheuren}.', en: 'Amorphous shrinks less and more evenly, but is prone to {t:Stress cracking|stress cracking}.', cue: { Spanningsscheuren: 'crack' }, focus: ['crack'], points: ['t3.2'],
          say: { nl: 'Amorfe kunststoffen krimpen minder en gelijkmatiger. Daardoor halen ze makkelijker nauwe toleranties en kunnen ze helder zijn. Hun zwakke plek zijn {t:Spanningsscheuren|spanningsscheuren}. Ingevroren spanning plus een chemische stof, zoals een schoonmaakmiddel, geeft fijne scheurtjes.', en: 'Amorphous plastics shrink less and more evenly. So they meet tight tolerances more easily and can be clear. Their weak spot is {t:Stress cracking|stress cracking}. Frozen-in stress plus a chemical, such as a cleaning agent, gives fine cracks.' } },
      ],
    },
    {
      id: 's4', lesson: PO, level: 2, still: 0.5, title: { nl: 'Krimp en de matrijs', en: 'Shrinkage and the mould' },
      beats: [
        { nl: 'Holtemaat = productmaat × (1 + krimp): PP {n:1.5}%, dus {n:100} mm wordt {n:101.5} mm.', en: 'Cavity size = part size × (1 + shrinkage): PP {n:1.5}%, so {n:100} mm becomes {n:101.5} mm.', focus: ['cavity'], points: ['t4.1', 'ex.text.1'],
          say: { nl: 'De krimp bepaalt de matrijs. De matrijzenmaker freest de holte groter dan het product, met de geplande krimp. Een PP-product van {n:100} millimeter krimpt zo’n {n:1.5} procent, dus de holte wordt {n:101.5} millimeter en het product komt eruit op {n:100}. Een matrijs is dus gemaakt voor één kunststof, of een familie vergelijkbare typen.', en: 'The shrinkage decides the mould. The mouldmaker cuts the cavity larger than the part, by the planned shrinkage. A PP part of {n:100} millimetres shrinks about {n:1.5} percent, so the cavity becomes {n:101.5} millimetres and the part comes out at {n:100}. So a mould is made for one plastic, or a family of similar grades.' },
          read: { nl: 'PP {n:1.5}%: holte {n:101.5} mm, product {n:100} mm', en: 'PP {n:1.5}%: cavity {n:101.5} mm, part {n:100} mm' } },
        { nl: 'Nu ABS, {n:0.5}% krimp: uit {n:101.5} mm komt {n:101.0} mm, een millimeter te lang.', en: 'Now ABS, {n:0.5}% shrinkage: from {n:101.5} mm comes {n:101.0} mm, a millimetre too long.', focus: ['cavity'], points: ['ex.text.2'],
          say: { nl: 'Wil de klant hetzelfde product in ABS, dat zo’n {n:0.5} procent krimpt, dan komt er uit dezelfde holte ongeveer {n:101.0} millimeter. Dat is een millimeter te lang. Met een tolerantie van {n:0.2} millimeter moet de holte worden aangepast, of er komt een nieuwe matrijs.', en: 'If the customer wants the same part in ABS, which shrinks about {n:0.5} percent, the same cavity gives roughly {n:101.0} millimetres. That is a millimetre too long. With a tolerance of {n:0.2} millimetres the cavity has to be changed, or there is a new mould.' },
          read: { nl: 'ABS {n:0.5}%: uit {n:101.5} mm holte komt {n:101.0} mm', en: 'ABS {n:0.5}%: the {n:101.5} mm cavity gives {n:101.0} mm' } },
        { nl: 'PP in een matrijs voor ABS: zo’n {n:1}% kleiner, op {n:100} mm een millimeter.', en: 'PP in a mould for ABS: about {n:1}% smaller, on {n:100} mm a millimetre.', focus: null, points: ['t4.2'],
          say: { nl: 'Andersom gaat het net zo mis. PP draaien in een matrijs voor ABS geeft producten die zo’n {n:1} procent kleiner zijn, op een product van {n:100} millimeter een millimeter. Daarom vraagt een materiaalwissel een proef en metingen, nooit alleen een nieuwe zak in de trechter.', en: 'The other way round goes just as wrong. Running PP in a mould for ABS gives parts about {n:1} percent smaller, on a part of {n:100} millimetres a millimetre. That is why a material change needs a trial and measurements, never just a new bag in the hopper.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'De achterkant van een spuitgietpers met de cilinder en verwarmingsbanden. Daarover kaarten: twee vakken met een kluwen moleculen en met kristallen, de glasovergang van hard naar vloeibaar, de kristalliniteit bij een koude en een warme matrijs, een holte in staal met het product erin op een schaal in millimeters, nakrimp over een kalender, scheurtjes door een schoonmaakmiddel en de maat van PP in een matrijs voor ABS.',
  en: 'The rear of an injection moulding press with the barrel and heater bands. Over it cards: two panels with a tangle of molecules and with crystals, the glass transition from hard to runny, the crystallinity for a cold and a warm mould, a cavity in steel with the part in it on a scale in millimetres, post-shrinkage over a calendar, cracks from a cleaning agent and the size of PP in a mould for ABS.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
