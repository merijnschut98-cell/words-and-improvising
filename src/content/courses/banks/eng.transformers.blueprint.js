// Blueprint eng.transformers: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch and European practice: 10 and 20 kV medium voltage, 400/230 V low voltage, EN 50160 (voltage band 230 V ±10%), IEC 60076 (power transformers; 60076-7 loading guide, 60076-1 routine tests), IEC 60599 (gas in oil), IEC 60287 (cable rating), Ecodesign Regulation (EU) 548/2014 as amended by 2019/1783 (Tier 2 since July 2021), vector group Dyn5, KLIC, NTA 8120, Utilities Directive 2014/25/EU. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.transformers',
  topics: {
    transformer: {
      1: L(
        ['Uit spanning en vermogen de stroom aan beide kanten van een transformator afleiden en de kanten niet door elkaar halen.', 'Zien dat een onder spanning staande transformator zonder last toch energie verliest.'],
        ['Derive the current on both sides of a transformer from voltage and power, and keep the sides apart.', 'See that an energised transformer still loses energy without load.'],
        ['Zonder last is er geen verlies', 'Bij nullast zijn de verliezen even hoog als bij vollast', 'De stroom aan de 10 kV-kant is even groot als aan de 400 V-kant', 'De koeling van een ONAN-transformator draait op pompen'],
        ['There is no loss without load', 'At no load the losses are as high as at full load', 'The current on the 10 kV side is as big as on the 400 V side', 'The cooling of an ONAN transformer runs on pumps'],
      ),
      2: L(
        ['De schakelgroep, de kortsluitspanning en de koeling van een netstation toepassen op een situatie.', 'De kortsluitstroom bij het LS-rek van meerdere transformatoren vergelijken.'],
        ['Apply the vector group, the short-circuit impedance and the cooling of a secondary substation to a situation.', 'Compare the fault current at the LV rack of several transformers.'],
        ['Twee transformatoren van gelijk vermogen en gelijke spanning kunnen altijd parallel', 'De nul die is uitgevoerd bepaalt de faseverschuiving', 'Een hogere kortsluitspanning betekent altijd een lagere kortsluitstroom, ook bij een veel groter vermogen', 'De luchttemperatuur in de kiosk verandert de kortsluitspanning'],
        ['Two transformers of equal rating and voltage can always run in parallel', 'The neutral that is brought out sets the phase shift', 'A higher short-circuit impedance always means a lower fault current, also for a much bigger unit', 'The air temperature in the kiosk changes the short-circuit impedance'],
      ),
      3: L(
        ['Verlieskapitalisatie toepassen: A en B, het omslagpunt tussen twee aanbiedingen en het verschil tussen nullast- en belastingverlies.', 'Berekenen bij welke belasting twee uitvoeringen met verschillend nullast- en belastingverlies evenveel jaarenergie verliezen.'],
        ['Apply loss capitalisation: A and B, the break-even between two offers and the difference between no-load and load losses.', 'Calculate at which load two designs with different no-load and load losses lose the same yearly energy.'],
        ['B is even hoog als A', 'Belastingverliezen worden niet gekapitaliseerd', 'Meer koper verlaagt ook het nullastverlies', 'Het rendement is het hoogst bij vollast'],
        ['B is as high as A', 'Load losses are not capitalised', 'More copper also lowers the no-load loss', 'Efficiency is highest at full load'],
      ),
      4: L(
        ['De spanning aan het eind van twee kabels bij één station doorrekenen voor zomer en winter en een oplossing kiezen.', 'Maatregelen tegen spanningsstijging beoordelen op wat ze wel en niet oplossen.'],
        ['Work out the voltage at the end of two cables at one station for summer and winter, and choose a solution.', 'Judge measures against voltage rise on what they do and do not solve.'],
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
        ['Het levensduurverbruik per dag uit verouderingssnelheid en uren omrekenen, ook omgekeerd.', 'Belastingsituaties indelen volgens de grenzen van IEC 60076-7 en de gevolgen van warme lucht inschatten.'],
        ['Calculate the daily loss of life from ageing rate and hours, also the other way round.', 'Classify loading situations by the limits of IEC 60076-7 and judge the effect of warm air.'],
        ['Drie stappen van 6 °C zijn drie keer zo snel', 'Het vermogen geldt bij elke luchttemperatuur', 'Noodbelasting mag elke dag', 'Boven 120 °C is er nog niets aan de hand'],
        ['Three steps of 6 °C are three times as fast', 'The rating holds at any air temperature', 'Emergency loading is allowed every day', 'Above 120 °C nothing is wrong yet'],
      ),
      3: L(
        ['Een DGA-uitslag samen met trend en omstandigheden lezen, zoals een lekkende regelschakelaar.', 'Een groeisnelheid van een gas of van de papierconditie doorrekenen en de grenzen ervan kennen.'],
        ['Read a DGA result together with its trend and circumstances, such as a leaking tap changer.', 'Project a growth rate of a gas or of the paper condition, and know its limits.'],
        ['Acetyleen betekent altijd een interne vlamboog en dus meteen uit bedrijf', 'Eén hoge waarde zegt weinig, dus wachten op het jaarmonster', 'De belasting halveren laat zien of het een hete verbinding is', 'De DP valt lineair en voorspelt het einde precies'],
        ['Acetylene always means an internal arc, so out of service at once', 'One high value says little, so wait for the yearly sample', 'Halving the load shows whether it is a hot joint', 'The DP falls in a straight line and predicts the end exactly'],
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
        ['Een storingsbeeld bij een kabel (waterbomen, verzakking) koppelen aan de oorzaak.', 'Het aantal moffen in een tracé uitrekenen uit lengte en haspellengte, inclusief een afgerond deel.'],
        ['Link a fault picture on a cable (water trees, settlement) to its cause.', 'Calculate the number of joints in a route from length and drum length, including a part drum.'],
        ['Boomvormige kanaaltjes komen van graafschade', 'Een mof is net zo sterk als de kabel zelf', 'Het aantal moffen is het aantal lengtes', 'Een deel van een haspel telt niet mee'],
        ['Tree-shaped channels come from digging damage', 'A joint is as strong as the cable itself', 'The number of joints is the number of lengths', 'A part of a drum does not count'],
      ),
      2: L(
        ['Uit de kortsluitverklikkers het gestoorde stuk bepalen en de schakelreeks kiezen die zo veel mogelijk klanten voedt.', 'Het effect van een tweede storing op een ring zonder reserve inschatten.'],
        ['Determine the faulty section from the fault indicators and choose the switching that feeds as many customers as possible.', 'Judge the effect of a second fault on a ring without backup.'],
        ['Het openpunt sluiten voordat de kabel is afgescheiden', 'De vermogensschakelaar meteen weer sluiten omdat de foutstroom stopt', 'De kabel tussen de verkeerde twee stations afscheiden', 'Een tweede storing treft alleen de klanten van die tweede storing'],
        ['Closing the open point before the cable is isolated', 'Closing the breaker again at once because the fault current has stopped', 'Isolating the cable between the wrong two stations', 'A second fault only affects the customers of that second fault'],
      ),
      3: L(
        ['De juiste test kiezen bij de vraag: een losse zwakke plek (PD) of de kabel als geheel (tan delta).', 'De nauwkeurigheid van de aankomsttijden van een PD-puls vertalen naar de nauwkeurigheid van de plaats van de bron.'],
        ['Choose the right test for the question: a single weak spot (PD) or the cable as a whole (tan delta).', 'Translate the accuracy of the arrival times of a PD pulse into the accuracy of the position of the source.'],
        ['PD vindt ook water treeing over het hele tracé', 'Een reflectiemeter meet de isolatiekwaliteit', 'Kortsluitverklikkers tonen zwakke plekken', 'Een kabel zonder storingen hoeft niet getest'],
        ['PD also finds water treeing along the whole route', 'A reflectometer measures the insulation quality', 'Fault indicators show weak spots', 'A cable without faults need not be tested'],
      ),
      4: L(
        ['De belastbaarheid van een kabel omrekenen bij een andere bodemweerstand of bodemtemperatuur, met het kwadraat en de wortel op de goede plek.', 'Een piek boven de tabelwaarde beoordelen met bodemtemperatuur en piekduur.'],
        ['Convert the rating of a cable for another soil resistivity or soil temperature, with the square and the root in the right place.', 'Judge a peak above the table rating using soil temperature and peak duration.'],
        ['De belastbaarheid schaalt lineair met de toegestane stijging', 'Een belasting boven de tabelwaarde is nooit toegestaan', 'Warmere grond geleidt de warmte beter', 'De tabelwaarde bevat een grote marge, dus extra stroom kan zonder berekening'],
        ['The rating scales linearly with the allowed rise', 'A load above the table rating is never allowed', 'Warmer ground conducts heat better', 'The table value has a large margin, so extra current needs no calculation'],
      ),
    },
    supply: {
      1: L(
        ['Een aansluitgrootte (3 × 63 A, 3 × 100 A, een paar honderd kVA) koppelen aan de route die erbij hoort.', 'Uitrekenen hoeveel doorlooptijd twee maatregelen opleveren, en zien dat het wachten telt en niet het werk op locatie.'],
        ['Link a connection size (3 × 63 A, 3 × 100 A, a few hundred kVA) to the route that goes with it.', 'Calculate how much lead time two measures save, and see that the waiting counts and not the work on site.'],
        ['Alles boven 3 × 63 A krijgt een eigen netstation', 'Alles boven 3 × 80 A krijgt een MS-aansluiting', 'De doorlooptijd bestaat vooral uit werk op locatie', 'Kleinverbruik loopt tot 3 × 100 A'],
        ['Anything above 3 × 63 A gets its own substation', 'Anything above 3 × 80 A gets an MV connection', 'The lead time consists mainly of work on site', 'Small consumption goes up to 3 × 100 A'],
      ),
      2: L(
        ['Voor een standaardcatalogus beslissen aan de hand van data over afwijkingen en het uitzonderingsproces.', 'De bespaarde engineeringuren van een standaard uitrekenen, uitzonderingen meegerekend.'],
        ['Decide on a standard catalogue with data on deviations and the exception process.', 'Calculate the engineering hours saved by a standard, exceptions included.'],
        ['Eén type is het eenvoudigst en overdimensioneren is goedkoop', 'Voor elke afwijking een eigen type', 'Uitzonderingen niet meer vastleggen', 'Een uitzondering kost maar een deel van de ontwerpuren'],
        ['One type is simplest and oversizing is cheap', 'A type of its own for every deviation', 'Stop recording exceptions', 'An exception costs only part of the design hours'],
      ),
      3: L(
        ['Een fabrieksacceptatietest beoordelen tegen garantie, contract en Ecodesigngrens en de goede reactie kiezen.', 'Een materiaalindexclausule met gewichten doorrekenen.'],
        ['Judge a factory acceptance test against guarantee, contract and Ecodesign limit, and choose the right response.', 'Work out a material index clause with weights.'],
        ['Boven de garantie betekent altijd afkeur', 'Voldoen aan Ecodesign is de enige eis', 'De A-waarde verlagen bij een leverancier die de garantie mist', 'Het staal optellen in plaats van aftrekken'],
        ['Above the guarantee always means rejection', 'Meeting Ecodesign is the only requirement', 'Lowering A for a supplier that misses the guarantee', 'Adding the steel instead of subtracting it'],
      ),
      4: L(
        ['Het programma van vervanging en uitbreiding toetsen aan de capaciteit van de ploegen, met bundelen.', 'Kiezen tussen vloeistoffen en tussen reviseren en vervangen aan de hand van locatie en papierconditie.'],
        ['Test the programme of replacement and build-out against the capacity of the crews, with bundling.', 'Choose between liquids and between refurbishing and replacing from location and paper condition.'],
        ['Bundelen lost het capaciteitsprobleem op', 'Papier in ester veroudert sneller', 'Een DP van 700 betekent het einde van de levensduur', 'Wachten met reviseren tot de DP 200 is'],
        ['Bundling solves the capacity problem', 'Paper in ester ages faster', 'A DP of 700 means the end of life', 'Waiting to refurbish until the DP is 200'],
      ),
    },
  },
};
