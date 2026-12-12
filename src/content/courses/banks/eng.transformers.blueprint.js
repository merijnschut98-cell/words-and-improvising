// Blueprint eng.transformers: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch and European practice: 10 and 20 kV medium voltage, 400/230 V low voltage, EN 50160 (voltage band 230 V ±10%), IEC 60076 (power transformers; 60076-7 loading guide, 60076-1 routine tests), IEC 60599 (gas in oil), IEC 60287 (cable rating), Ecodesign Regulation (EU) 548/2014 as amended by 2019/1783 (Tier 2 since July 2021), vector group Dyn5, KLIC, NTA 8120, Utilities Directive 2014/25/EU. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.transformers',
  topics: {
    transformer: {
      1: L(
        ['Uitleggen waarom de stroom aan de LS-kant van een transformator zoveel groter is dan aan de MS-kant, en de kanten niet door elkaar halen.', 'Zien dat een onder spanning staande transformator zonder last toch energie verliest.'],
        ['Explain why the current on the LV side of a transformer is so much bigger than on the MV side, and keep the sides apart.', 'See that an energised transformer still loses energy without load.'],
        ['Zonder last is er geen verlies', 'Bij nullast zijn de verliezen even hoog als bij vollast', 'De LS-kant heeft de hoogste spanning en dus het dikste koper', 'De koeling van een ONAN-transformator draait op pompen'],
        ['There is no loss without load', 'At no load the losses are as high as at full load', 'The LV side has the higher voltage and so the thicker copper', 'The cooling of an ONAN transformer runs on pumps'],
      ),
      2: L(
        ['De schakelgroep, de kortsluitspanning en de koeling van een netstation toepassen op een situatie.', 'Beoordelen hoe belasting en luchttemperatuur de veroudering in een station beïnvloeden.'],
        ['Apply the vector group, the short-circuit impedance and the cooling of a secondary substation to a situation.', 'Judge how load and air temperature affect the ageing in a station.'],
        ['Twee transformatoren van gelijk vermogen en gelijke spanning kunnen altijd parallel', 'De nul die is uitgevoerd bepaalt de faseverschuiving', 'De luchttemperatuur in de kiosk verandert de kortsluitspanning', 'Veroudering hangt alleen van de belasting af'],
        ['Two transformers of equal rating and voltage can always run in parallel', 'The neutral that is brought out sets the phase shift', 'The air temperature in the kiosk changes the short-circuit impedance', 'Ageing depends on the load alone'],
      ),
      3: L(
        ['Verlieskapitalisatie toepassen: A en B, het omslagpunt tussen twee aanbiedingen en het verschil tussen nullast- en belastingverlies.', 'Uitleggen bij welke gemiddelde belasting nullast- of belastingverlies zwaarder weegt, en waarom B kleiner is dan A.'],
        ['Apply loss capitalisation: A and B, the break-even between two offers and the difference between no-load and load losses.', 'Explain at which average load no-load or load loss weighs more, and why B is smaller than A.'],
        ['B is even hoog als A', 'Belastingverliezen worden niet gekapitaliseerd', 'Meer koper verlaagt ook het nullastverlies', 'Het rendement is het hoogst bij vollast'],
        ['B is as high as A', 'Load losses are not capitalised', 'More copper also lowers the no-load loss', 'Efficiency is highest at full load'],
      ),
      4: L(
        ['Uitleggen waarom één vaste aftakking een zomerprobleem en een winterprobleem op verschillende kabels niet allebei oplost, en een oplossing kiezen.', 'Maatregelen tegen spanningsstijging beoordelen op wat ze wel en niet oplossen.'],
        ['Explain why one fixed tap does not solve a summer problem and a winter problem on different cables at the same time, and choose a solution.', 'Judge measures against voltage rise on what they do and do not solve.'],
        ['Eén stap lager lost het zomerprobleem op zonder gevolg voor de winter', 'Blindvermogen werkt op een LS-kabel net zo goed als op een MS-lijn', 'De aftakking hoger zetten verlaagt de spanning', 'Het netstation hoeft alleen aan het eind van de kabel gemeten te worden'],
        ['One step lower solves the summer problem without effect on the winter', 'Reactive power works on an LV cable as well as on an MV line', 'Raising the tap lowers the voltage', 'The station only needs to be measured at the end of the cable'],
      ),
    },
    condition: {
      1: L(
        ['Veroudering koppelen aan hotspottemperatuur en niet aan leeftijd of stilstand.', 'Maatregelen herkennen die de warmte in een transformator verlagen.'],
        ['Link ageing to the hot-spot temperature and not to age or idleness.', 'Recognise measures that lower the heat in a transformer.'],
        ['Twee transformatoren van dezelfde leeftijd zijn even oud', 'Een transformator op lage belasting veroudert vanzelf', 'Koude avonden maken warme kiosken goed', 'Monitoring of de aftakking verlaagt de warmte'],
        ['Two transformers of the same age have aged the same', 'A transformer at low load ages by itself', 'Cold evenings make up for a hot kiosk', 'Monitoring or the tap lowers the heat'],
      ),
      2: L(
        ['Beoordelen of een belasting boven het nominale vermogen toelaatbaar is, met hotspot en levensduurverbruik als maatstaf.', 'Belastingsituaties indelen volgens de grenzen van IEC 60076-7 en de gevolgen van warme lucht inschatten.'],
        ['Judge whether a load above the nameplate rating is acceptable, with hot spot and loss of life as the yardstick.', 'Classify loading situations by the limits of IEC 60076-7 and judge the effect of warm air.'],
        ['Onder 100% van het vermogen is er nooit extra veroudering', 'Het vermogen geldt bij elke luchttemperatuur', 'Noodbelasting mag elke dag', 'Alleen een transformator met ventilatoren mag boven zijn vermogen draaien'],
        ['Below 100% of the rating there is never extra ageing', 'The rating holds at any air temperature', 'Emergency loading is allowed every day', 'Only a transformer with fans may run above its rating'],
      ),
      3: L(
        ['Een DGA-uitslag samen met trend en omstandigheden lezen, zoals een lekkende regelschakelaar.', 'Uitleggen wat een papierconditie (DP) wel en niet zegt, en waarom olie behandelen het papier niet herstelt.'],
        ['Read a DGA result together with its trend and circumstances, such as a leaking tap changer.', 'Explain what a paper condition (DP) does and does not say, and why treating the oil does not restore the paper.'],
        ['Acetyleen betekent altijd een interne vlamboog en dus meteen uit bedrijf', 'Eén hoge waarde zegt weinig, dus wachten op het jaarmonster', 'De belasting halveren laat zien of het een hete verbinding is', 'Goede olie betekent goed papier'],
        ['Acetylene always means an internal arc, so out of service at once', 'One high value says little, so wait for the yearly sample', 'Halving the load shows whether it is a hot joint', 'Good oil means good paper'],
      ),
      4: L(
        ['Een health index toetsen met storingspercentages en met leeftijd als maatstaf.', 'Faalkans en gevolg samen tot een rangorde van risico brengen.'],
        ['Test a health index with failure rates and with age as the yardstick.', 'Combine failure probability and consequence into a ranking of risk.'],
        ['Aantallen storingen vergelijken in plaats van percentages', 'Een score boven 7 bewijst dat de index werkt', 'Een gelijke indexscore betekent een gelijke prioriteit', 'Een zorginstelling verhoogt de faalkans'],
        ['Comparing counts of failures instead of rates', 'A score above 7 proves that the index works', 'An equal index score means an equal priority', 'A care home raises the failure probability'],
      ),
    },
    cables: {
      1: L(
        ['Een storingsbeeld bij een kabel (waterbomen, verzakking) koppelen aan de oorzaak.', 'Uitleggen waarom meer moffen in een tracé meer zwakke plekken betekenen.'],
        ['Link a fault picture on a cable (water trees, settlement) to its cause.', 'Explain why more joints in a route mean more weak spots.'],
        ['Boomvormige kanaaltjes komen van graafschade', 'Een mof is net zo sterk als de kabel zelf', 'De haspellengte heeft geen invloed op de kans op storing', 'Een nieuw tracé hoeft niet getest'],
        ['Tree-shaped channels come from digging damage', 'A joint is as strong as the cable itself', 'The drum length has no effect on the chance of a fault', 'A new route need not be tested'],
      ),
      2: L(
        ['Uit de kortsluitverklikkers het gestoorde stuk bepalen en de schakelreeks kiezen die zo veel mogelijk klanten voedt.', 'Het effect van een tweede storing op een ring zonder reserve inschatten.'],
        ['Determine the faulty section from the fault indicators and choose the switching that feeds as many customers as possible.', 'Judge the effect of a second fault on a ring without backup.'],
        ['Het openpunt sluiten voordat de kabel is afgescheiden', 'De vermogensschakelaar meteen weer sluiten omdat de foutstroom stopt', 'De kabel tussen de verkeerde twee stations afscheiden', 'Een tweede storing treft alleen de klanten van die tweede storing'],
        ['Closing the open point before the cable is isolated', 'Closing the breaker again at once because the fault current has stopped', 'Isolating the cable between the wrong two stations', 'A second fault only affects the customers of that second fault'],
      ),
      3: L(
        ['De juiste test kiezen bij de vraag: een losse zwakke plek (PD) of de kabel als geheel (tan delta).', 'Een PD-locatie lezen: de nauwkeurigheid van de plaats en de dichtstbijzijnde mof bepalen waar de ploeg kijkt.'],
        ['Choose the right test for the question: a single weak spot (PD) or the cable as a whole (tan delta).', 'Read a PD location: the accuracy of the position and the nearest joint decide where the crew looks.'],
        ['PD vindt ook water treeing over het hele tracé', 'Een reflectiemeter meet de isolatiekwaliteit', 'Kortsluitverklikkers tonen zwakke plekken', 'Een kabel zonder storingen hoeft niet getest'],
        ['PD also finds water treeing along the whole route', 'A reflectometer measures the insulation quality', 'Fault indicators show weak spots', 'A cable without faults need not be tested'],
      ),
      4: L(
        ['Uitleggen waarom de belastbaarheid van een kabel daalt bij warmere of drogere grond, en waarom het slechtste stuk het hele tracé bepaalt.', 'Een piek boven de tabelwaarde beoordelen met bodemtemperatuur en piekduur.'],
        ['Explain why the rating of a cable falls in warmer or drier ground, and why the worst stretch sets the rating of the whole route.', 'Judge a peak above the table rating using soil temperature and peak duration.'],
        ['Het best gekoelde stuk bepaalt de belastbaarheid van het tracé', 'Een belasting boven de tabelwaarde is nooit toegestaan', 'Warmere grond geleidt de warmte beter', 'De tabelwaarde bevat een grote marge, dus extra stroom kan zonder berekening'],
        ['The best-cooled stretch sets the rating of the route', 'A load above the table rating is never allowed', 'Warmer ground conducts heat better', 'The table value has a large margin, so extra current needs no calculation'],
      ),
    },
    supply: {
      1: L(
        ['Een aansluitgrootte (3 × 63 A, 3 × 100 A, een paar honderd kVA) koppelen aan de route die erbij hoort.', 'Zien dat de doorlooptijd vooral uit wachten bestaat en niet uit werk op locatie, en vragen waar de weken blijven.'],
        ['Link a connection size (3 × 63 A, 3 × 100 A, a few hundred kVA) to the route that goes with it.', 'See that the lead time is mostly waiting and not work on site, and ask where the weeks go.'],
        ['Alles boven 3 × 63 A krijgt een eigen netstation', 'Alles boven 3 × 80 A krijgt een MS-aansluiting', 'De doorlooptijd bestaat vooral uit werk op locatie', 'Kleinverbruik loopt tot 3 × 100 A'],
        ['Anything above 3 × 63 A gets its own substation', 'Anything above 3 × 80 A gets an MV connection', 'The lead time consists mainly of work on site', 'Small consumption goes up to 3 × 100 A'],
      ),
      2: L(
        ['Voor een standaardcatalogus beslissen aan de hand van data over afwijkingen en het uitzonderingsproces.', 'Beoordelen met welke gegevens de waarde van een standaard blijkt, uitzonderingen meegerekend.'],
        ['Decide on a standard catalogue with data on deviations and the exception process.', 'Judge which data show the value of a standard, exceptions included.'],
        ['Eén type is het eenvoudigst en overdimensioneren is goedkoop', 'Voor elke afwijking een eigen type', 'Uitzonderingen niet meer vastleggen', 'Het aantal types zegt alles over de besparing'],
        ['One type is simplest and oversizing is cheap', 'A type of its own for every deviation', 'Stop recording exceptions', 'The number of types says everything about the saving'],
      ),
      3: L(
        ['Een fabrieksacceptatietest beoordelen tegen garantie, contract en Ecodesigngrens en de goede reactie kiezen.', 'Een materiaalindexclausule lezen: welke vragen aan de inkoper laten zien wat een metaalprijsstijging betekent.'],
        ['Judge a factory acceptance test against guarantee, contract and Ecodesign limit, and choose the right response.', 'Read a material index clause: which questions to the buyer show what a metal price rise means.'],
        ['Boven de garantie betekent altijd afkeur', 'Voldoen aan Ecodesign is de enige eis', 'De clausule geldt voor de hele prijs', 'Een indexclausule betekent dat de prijs nooit verandert'],
        ['Above the guarantee always means rejection', 'Meeting Ecodesign is the only requirement', 'The clause applies to the whole price', 'An index clause means that the price never changes'],
      ),
      4: L(
        ['Beoordelen wat het programma van vervanging en uitbreiding begrenst (ploegen, engineers, vergunningen, schakelmomenten) en wat bundelen wel en niet oplost.', 'Kiezen tussen vloeistoffen en tussen reviseren en vervangen aan de hand van locatie en papierconditie.'],
        ['Judge what limits the programme of replacement and build-out (crews, engineers, permits, switching slots) and what bundling does and does not solve.', 'Choose between liquids and between refurbishing and replacing from location and paper condition.'],
        ['Bundelen lost het capaciteitsprobleem op', 'Papier in ester veroudert sneller', 'Een DP van 700 betekent het einde van de levensduur', 'Wachten met reviseren tot de DP 200 is'],
        ['Bundling solves the capacity problem', 'Paper in ester ages faster', 'A DP of 700 means the end of life', 'Waiting to refurbish until the DP is 200'],
      ),
    },
  },
};
