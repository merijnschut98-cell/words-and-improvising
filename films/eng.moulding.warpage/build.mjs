// Dev tool, not shipped. Builds the lesson film "Krimp en kromtrekken / Shrinkage and warpage" for the lesson
// eng.moulding.warpage (level 3 of the topic Fouten of Spuitgieten). Film split (11 Dec 2026): the old film served
// four lessons (defects, diagnose, warpage, defectdata); it is split. This one has a short opening, the old scene on
// shrinkage and size, and beats that carry the rest of the lesson (the three sources of uneven shrinkage, the corner
// effect and its fixes, the worked example with its question, process or steel). Its sister is
// films/eng.moulding.defects; the mould half and the stage library are in that folder (room.mjs, stage-lib.js).
//
//   node films/eng.moulding.warpage/build.mjs            build the page
//   node films/eng.moulding.warpage/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.warpage.html: one offline page.
import { buildFilm, FILM_CAMS } from '../eng.moulding.defects/room.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const WA = 'eng.moulding.warpage';
const { PARTV, PART_L, WHOLE } = FILM_CAMS;
const KEYS = [
  [WHOLE], // s1 opening
  [PARTV, PARTV, PARTV, PART_L], // s2 uneven shrinkage
  [PART_L, PART_L], // s3 the corner effect
  [PART_L, PART_L, PART_L, PART_L, PART_L], // s4 shrinkage and size
  [PARTV, PARTV], // s5 process or steel
];
const spec = {
  id: WA,
  title: { nl: 'Krimp en kromtrekken', en: 'Shrinkage and warpage' },
  lessons: [WA],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: WA, level: 3, still: 0.5, title: { nl: 'Kromtrekken', en: 'Warpage' },
      beats: [
        { nl: 'Een kap kromtrekt na het uitwerpen. Waarom krimpt het ene deel meer dan het andere?', en: 'A cover warps after ejection. Why does one region shrink more than another?', focus: ['warp'],
          say: { nl: 'Een kunststof kap buigt na het uitwerpen krom. Dit gaat over waarom het ene deel meer krimpt dan het andere, en wat je daaraan doet in het proces en in het staal.', en: 'A plastic cover bends after ejection. This is about why one part shrinks more than another, and what you do about it in the process and in the steel.' } },
      ],
    },
    {
      id: 's2', lesson: WA, level: 3, still: 0.5, title: { nl: 'Ongelijke krimp', en: 'Uneven shrinkage' },
      beats: [
        { nl: '{t:Ongelijke krimp|Ongelijke krimp}: het ene deel krimpt meer en het product buigt om dat op te vangen.', en: '{t:Differential shrinkage|Differential shrinkage}: one region shrinks more and the part bends to absorb it.', cue: { 'Ongelijke krimp': 'diff' }, focus: ['diff'], points: ['t1.1'],
          say: { nl: 'Kromtrekken is altijd {t:Ongelijke krimp|ongelijke krimp}. Het ene deel van het product krimpt meer dan het andere en het product buigt om dat verschil op te vangen. Daar zijn drie bronnen voor.', en: 'Warpage is always {t:Differential shrinkage|differential shrinkage}. One part of the product shrinks more than another and the product bends to absorb the difference. There are three sources.' } },
        { nl: 'Dikte: dikke delen blijven langer heet en krimpen meer.', en: 'Thickness: thick regions stay hot longer and shrink more.', focus: ['diff'], points: ['t1.2'],
          say: { nl: 'De eerste bron is dikte. Dikke delen blijven langer heet en krimpen meer.', en: 'The first source is thickness. Thick regions stay hot longer and shrink more.' } },
        { nl: 'Temperatuur: de kant die langzamer koelt krimpt meer; zo’n {n:10} °C verschil kan genoeg zijn.', en: 'Temperature: the side that cools more slowly shrinks more; about {n:10} °C difference can be enough.', focus: ['diff'], points: ['t1.2'],
          say: { nl: 'De tweede is temperatuur. De kant die langzamer afkoelt krimpt meer, dus het product buigt naar de warmere matrijshelft. Zo’n {n:10} graden verschil tussen de helften kan al genoeg zijn.', en: 'The second is temperature. The side that cools more slowly shrinks more, so the part bends towards the hotter mould half. About {n:10} degrees between the halves can already be enough.' } },
        { nl: 'Oriëntatie: glasvezels remmen de krimp in de vloeirichting; dwars krimpt het twee tot drie keer zoveel.', en: 'Orientation: glass fibres hold back shrinkage along the flow, so across it shrinks two to three times as much.', focus: ['diff'], points: ['t1.2'],
          say: { nl: 'De derde is oriëntatie. Glasvezels remmen de krimp in de vloeirichting. Dwars daarop krimpt het product dus twee tot drie keer zoveel.', en: 'The third is orientation. Glass fibres hold back the shrinkage along the flow. Across it, the part therefore shrinks two to three times as much.' } },
      ],
    },
    {
      id: 's3', lesson: WA, level: 3, still: 0.5, title: { nl: 'Het hoekeffect', en: 'The corner effect' },
      beats: [
        { nl: 'Het {t:Hoekeffect|hoekeffect}: warmte in de binnenhoek van de kern trekt de wanden naar binnen.', en: 'The {t:Corner effect|corner effect}: heat in the inside corner of the core pulls the walls in.', cue: { Hoekeffect: 'corner' }, focus: ['corner'], points: ['t2.1'],
          say: { nl: 'Bakken laten het {t:Hoekeffect|hoekeffect} zien. De binnenhoek van de stalen kern is moeilijk te koelen, dus de warmte hoopt zich daar op. De binnenkant van de hoek krimpt meer en trekt de wanden naar binnen. Een bak die op {n:90} graden is ontworpen, komt eruit met wanden die naar binnen hellen.', en: 'Boxes show the {t:Corner effect|corner effect}. The inside corner of the steel core is hard to cool, so heat builds up there. The inside of the corner shrinks more and pulls the walls inwards. A box designed at {n:90} degrees comes out with walls that lean in.' } },
        { nl: 'De oplossing zit in het staal: meer koeling in de kern, of de hoek iets open zetten.', en: 'The fix is in the steel: more cooling in the core, or set the corner slightly open.', focus: ['corner'], points: ['t2.2'],
          say: { nl: 'De oplossingen zitten in het staal. Meer koeling in de kern, bijvoorbeeld water dat erin op en neer wordt geleid. Of de matrijzenmaker zet de hoek iets open, zodat het product naar {n:90} graden krimpt.', en: 'The fixes are in the steel. More cooling in the core, for example water guided up and down inside it. Or the mouldmaker sets the corner slightly open, so the part shrinks to {n:90} degrees.' } },
      ],
    },
    {
      id: 's4', lesson: WA, level: 3, still: 0.5, title: { nl: 'Krimp en maat', en: 'Shrinkage and size' },
      beats: [
        { nl: 'De {t:Verwerkingskrimp|verwerkingskrimp}: het verschil tussen holte en afgekoeld product, meestal na {n:24} uur.', en: '{t:Mould shrinkage|Mould shrinkage}: the difference between cavity and cooled part, usually after {n:24} hours.', cue: { Verwerkingskrimp: 'shrink' }, focus: ['shrink'], points: ['t3.1'],
          say: { nl: 'De {t:Verwerkingskrimp|verwerkingskrimp} is het verschil tussen de holte en het product, gemeten als het product is afgekoeld, meestal na {n:24} uur. Nakrimp, het langzame krimpen dat nog dagen of weken doorgaat, komt daar bovenop. Dat is het meest bij semi-kristallijne kunststoffen in een koude matrijs.', en: '{t:Mould shrinkage|Mould shrinkage} is the difference between the cavity and the part, measured once the part has cooled, usually after {n:24} hours. Post-shrinkage, the slow shrinking that goes on for days or weeks, comes on top. That is most with semi-crystalline plastics in a cold mould.' } },
        { nl: 'Een PA6-kap met {n:30}% glasvezel, {n:200} × {n:100} mm: krimp {n:0.3}% langs en {n:0.7}% dwars.', en: 'A PA6 cover with {n:30}% glass fibre, {n:200} × {n:100} mm: shrinkage {n:0.3}% along and {n:0.7}% across.', focus: ['shrink'], points: ['ex.text.1', 'ex.ask'],
          say: { nl: 'Een kap van PA6 met {n:30} procent glasvezel meet {n:200} bij {n:100} millimeter. Hij is aan één korte kant aangespoten, dus de vezels liggen langs de {n:200} millimeter. De krimp is zo’n {n:0.3} procent langs en {n:0.7} procent dwars.', en: 'A cover of PA6 with {n:30} percent glass fibre measures {n:200} by {n:100} millimetres. It is gated at one short end, so the fibres lie along the {n:200} millimetres. The shrinkage is about {n:0.3} percent along and {n:0.7} percent across.' } },
        { nl: 'Staal met één factor, {n:0.5}%: {n:201.0} mm wordt {n:200.4} mm, dus {n:0.4} mm te lang.', en: 'Steel with one factor, {n:0.5}%: {n:201.0} mm becomes {n:200.4} mm, so {n:0.4} mm too long.', focus: ['shrink'], points: ['ex.text.2', 'ex.reveal.1'],
          say: { nl: 'De matrijzenmaker nam één gemiddelde factor van {n:0.5} procent voor beide richtingen. Het staal wordt {n:201.0} bij {n:100.5} millimeter. In de vloeirichting wordt het product {n:200.4} millimeter, {n:0.4} te lang.', en: 'The mouldmaker took one average factor of {n:0.5} percent for both directions. The steel becomes {n:201.0} by {n:100.5} millimetres. Along the flow the part becomes {n:200.4} millimetres, {n:0.4} too long.' } },
        { nl: 'Dwars wordt het {n:99.8} mm, {n:0.2} te smal. Per richting had het staal {n:200.6} × {n:100.7} mm moeten zijn.', en: 'Across it becomes {n:99.8} mm, {n:0.2} too narrow. Steel per direction should have been {n:200.6} × {n:100.7} mm.', focus: ['shrink'], points: ['ex.ask', 'ex.reveal.1'],
          say: { nl: 'Dwars op de vloeirichting wordt het product {n:99.8} millimeter, {n:0.2} te smal. Staal per richting had {n:200.6} bij {n:100.7} millimeter moeten zijn. Daarom vragen matrijzenmakers de krimp per richting.', en: 'Across the flow the part becomes {n:99.8} millimetres, {n:0.2} too narrow. Steel per direction should have been {n:200.6} by {n:100.7} millimetres. That is why mouldmakers ask for the shrinkage per direction.' } },
        { nl: '{t:Conditioneren|Conditioneren}: een vaste tijd in een vast klimaat, zoals {n:23} °C en {n:50}% vocht.', en: '{t:Conditioning|Conditioning}: a fixed time in a fixed climate, such as {n:23} °C and {n:50}% humidity.', cue: { Conditioneren: 'cond' }, focus: ['cond'], points: ['t3.2'],
          say: { nl: 'Polyamide neemt bovendien water op uit de lucht en zwelt. Daarom meet je na {t:Conditioneren|conditioneren}. Dat is de producten een vaste tijd in een vast klimaat bewaren, bijvoorbeeld {n:23} graden en {n:50} procent luchtvochtigheid. Zo begint elke meting vanuit dezelfde toestand.', en: 'Polyamide also takes up water from the air and swells. So you measure after {t:Conditioning|conditioning}. That means keeping the parts for a fixed time in a fixed climate, for example {n:23} degrees and {n:50} percent humidity. So every measurement starts from the same state.' } },
      ],
    },
    {
      id: 's5', lesson: WA, level: 3, still: 0.5, title: { nl: 'Proces of staal', en: 'Process or steel' },
      beats: [
        { nl: 'Wat los je in het proces op en wat in het staal? Proces kost cyclustijd, staal geld en een week.', en: 'What goes in the process and what in the steel? Process costs cycle time, steel costs money and a week.', focus: null, points: ['t4.1'],
          say: { nl: 'De procesengineer beslist wat hij in het proces oplost en wat in het staal. Proceshefbomen, zoals gelijke matrijstemperaturen of meer nadruk, kosten cyclustijd en gaan maar tot een grens. Staalwijzigingen, zoals betere koeling of een ander aanspuitpunt, zijn blijvend maar kosten geld en een week.', en: 'The process engineer decides what to solve in the process and what in the steel. Process levers, such as equal mould temperatures or more holding pressure, cost cycle time and only go so far. Steel changes, such as better cooling or another gate, are permanent but cost money and a week.' } },
        { nl: 'Eerst het proces stabiel, dan meten op een meetmal, dan één keer het staal corrigeren.', en: 'First a stable process, then measure on a fixture, then correct the steel once.', focus: ['warp'], points: ['t4.2'],
          say: { nl: 'Gangbaar is eerst het proces stabiel maken. Dan meet je geconditioneerde producten op een meetmal, een fixture. Daarna corrigeer je één keer het staal. Nieuwe holtes bouwt men staalveilig, afwijkend naar de kant waar corrigeren staal wegnemen betekent.', en: 'The usual way is to make the process stable first. Then you measure conditioned parts on a fixture. After that you correct the steel once. New cavities are built steel-safe, deviating to the side where correcting means taking steel away.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een open matrijshelft op de werkbank en ernaast een meetplaat waarop een kap van PA6 met glasvezel kromtrekt. Kaarten tonen het hoekeffect van een bak, de krimp per richting met de staalmaten en een klimaatkast voor het conditioneren.',
  en: 'An open mould half on the bench and beside it a measuring plate on which a glass-filled PA6 cover warps. Cards show the corner effect of a box, the shrinkage per direction with the steel sizes and a climate cabinet for conditioning.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
