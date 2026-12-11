// eng.transformers (NL): Transformatoren en kabels, als 4 onderwerpen × 4 niveaus: de transformator (werking, netstation, verliezen, spanning), belasting en conditie (veroudering, belasten, DGA, health index), kabels (soorten, storingen, diagnose, belastbaarheid), aansluitingen en levering (aansluitproces, standaardisatie, inkoop, de vervangingsgolf).
export default {
  lessons: [
    // Onderwerp: De transformator
    {
      id: 'eng.transformers.principle',
      gist: 'Een transformator zet spanning om via de wikkelverhouding; het vermogen blijft bijna gelijk, dus bij lagere spanning loopt evenredig meer stroom.',
      figure: 'eng.transformers.load',
      film: 'eng.transformers.principle',
      title: 'Hoe een transformator werkt',
      pre: [
        {
          q: 'Een distributietransformator van 630 kVA zet 10 kV om naar 400 V (driefasig). Hoeveel stroom loopt er ongeveer aan de 400 V-kant bij vollast?',
          options: ['Zo’n 63 A', 'Zo’n 36 A', 'Zo’n 1.575 A', 'Zo’n 900 A'],
          answer: 'Zo’n 900 A',
          why: 'Driefasig deel je het vermogen door 1,73 × de spanning: bij 400 V geeft 630 kVA zo’n 900 A. Aan de 10 kV-kant, 25 keer hogere spanning, is het 25 keer minder: zo’n 36 A.',
        },
      ],
      parts: [
        {
          id: 'ratio',
          title: 'Wikkelingen en wikkelverhouding',
          film: true,
          teach: [
            'Een transformator zet de ene wisselspanning om in een andere. Hij heeft twee spoelen van draad, de wikkelingen (windings), van koper of aluminium, om een ijzeren kern. Wisselstroom in de eerste wikkeling maakt een wisselend magnetisch veld in de kern, dat een spanning opwekt in de tweede wikkeling.\n\nDe wikkelverhouding, het aantal windingen van de ene wikkeling gedeeld door dat van de andere, bepaalt de spanningsverhouding. Het vermogen blijft bijna gelijk, dus bij een 10 kV/400 V-transformator gaat de spanning 25 keer omlaag en de stroom 25 keer omhoog.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rating',
          title: 'Waarom kVA, en welke stroom',
          teach: [
            'Het vermogen van een transformator staat in kVA, kilovoltampère: spanning maal stroom. Een netstation (secondary substation), het kleine station dat het middenspanningsnet (MS, 10 kV) omzet naar 400 V laagspanning (LS) voor een paar straten, heeft meestal 250, 400 of 630 kVA. Een transformator van 150 kV naar 10 of 20 kV is tientallen MVA.\n\nHet vermogen blijft gelijk, dus lage spanning betekent grote stroom: 400 kVA is zo’n 577 A op 400 V maar 23 A op 10 kV. Daarom dikke LS-kabels.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'losses',
          title: 'Verliezen die nooit stoppen',
          teach: [
            'De verliezen zijn klein, maar stoppen nooit. Nullastverliezen gaan verloren in de ijzeren kern zodra de transformator onder spanning staat, dag en nacht, ook als niemand stroom gebruikt. Belastingverliezen gaan verloren in de wikkelingen en groeien met het kwadraat van de belasting: bij halve last een kwart.\n\nEen nieuwe 630 kVA-transformator mag hoogstens 0,54 kW verliezen bij nullast en 4,6 kW bij vollast: een rendement (efficiency) van zo’n 99%. Over duizenden stations telt dat op, dus Europese ecodesign-regels begrenzen die verliezen (zie de les over verliezen).',
          ],
          ask: ['r3'],
        },
        {
          id: 'nameplate',
          title: 'Olie, koeling en typeplaatje',
          teach: [
            'De meeste distributietransformatoren bevatten minerale olie, die isoleert en warmte afvoert. Koelklasse ONAN betekent oil natural, air natural: warme olie stijgt op, koelt af in de koelribben (fins) en zakt weer, zonder pompen of ventilatoren.\n\nTer plaatse hoor je een brom van 100 Hz, twee keer de netfrequentie. Code Dyn5 op het typeplaatje betekent: 10 kV-spoelen in driehoek (elk tussen twee fasen), 400 V-spoelen in ster (elk van een fase naar een gezamenlijke nul, dus 230 V). Zo is de wikkelverhouding per spoel 10.000 / 230 ≈ 43, niet 25.',
          ],
          ask: ['r2'],
        },
        {
          id: 'taps',
          title: 'De aftakschakelaar',
          teach: [
            'Een aftakschakelaar (tap changer) schakelt tussen aftakkingen, extra aansluitpunten op de wikkeling, om de verhouding te veranderen in stappen van meestal 2,5%, vaak over vijf standen. Bij een netstationtransformator mag dat alleen spanningsloos. Transformatoren in onderstations hebben een regelschakelaar die de MS-spanning automatisch regelt, onder belasting.\n\nTypische fouten: een aftakking die jaren verkeerd staat, oververhitting door overbelasting, vocht in de olie. Een scherpe vraag: “Op welke stand staat hij, en wanneer is dat voor het laatst gecontroleerd?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een netstation van 400 kVA in een straat vol zonnepanelen. Op zonnige dagen loopt de spanning aan het eind van de LS-kabels op tot 252 V, vlak bij de grens van 253 V (230 V + 10%), en vallen omvormers uit, de kastjes die de gelijkstroom van de panelen omzetten in wisselstroom. De aftakschakelaar staat in de middenstand.\n\nDe netbeheerder zet hem één stap, 2,5%, lager: de LS-spanning daalt zo’n 6 V (2,5% van 230 V), naar rond de 246 V aan het eind van de kabels. Daarvoor moet de transformator een paar minuten spanningsloos, dus alle klanten op het station krijgen een geplande korte onderbreking en vooraf een brief.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet die trafo één aftakking lager. Met al die panelen zit hij ’s zomers te hoog.”',
      recall: [
        {
          q: 'Een transformator zet 10 kV om naar 400 V en draait op vollast. Hoe verhouden de stromen aan beide kanten zich?',
          options: ['De 400 V-kant voert zo’n 25 keer de stroom van de 10 kV-kant', 'Beide kanten voeren dezelfde stroom, de spanning verschilt', 'De 10 kV-kant voert zo’n 25 keer de stroom van de 400 V-kant', 'De 400 V-kant voert zo’n 625 keer de stroom, omdat de verhouding gekwadrateerd wordt'],
          answer: 'De 400 V-kant voert zo’n 25 keer de stroom van de 10 kV-kant',
          hint: 'Het vermogen blijft bijna gelijk, dus een lagere spanning betekent evenredig meer stroom.',
          why: 'Het vermogen blijft bijna gelijk, dus een spanning die 25 keer lager is geeft een stroom die zo’n 25 keer hoger is: ruwweg 577 A op 400 V voor een transformator van 400 kVA, tegen ongeveer 23 A op 10 kV.',
        },
        {
          q: 'Een transformator zet 20 kV om naar 400 V. Neem aan dat beide wikkelingen op dezelfde manier geschakeld zijn, zodat de wikkelverhouding gelijk is aan de spanningsverhouding. Hoeveel keer meer windingen heeft de 20 kV-wikkeling dan de 400 V-wikkeling?',
          number: 50,
          tolerance: 0.5,
          unit: '',
          hint: 'Deel de hoge spanning door de lage spanning, allebei in volt.',
          why: '20.000 / 400 = 50: de MS-wikkeling heeft 50 keer zoveel windingen.',
        },
        {
          q: 'Wat betekent ONAN?',
          options: ['Olie rondgepompt, lucht met ventilatoren over de ribben', 'Oil natural, air natural: geen pompen of ventilatoren', 'Helemaal geen olie: een droge transformator met luchtkoeling', 'De code van een aftakschakelaar die onder belasting werkt'],
          answer: 'Oil natural, air natural: geen pompen of ventilatoren',
          why: 'Warme olie stijgt vanzelf op en koelt af in de koelribben; geen pompen, geen ventilatoren.',
        },
        {
          q: 'Een transformator draait op de helft van zijn nominale belasting. Hoe verhouden zijn belastingverliezen zich tot vollast?',
          options: ['Gelijk, net als de nullastverliezen', 'De helft, in de pas met de last', 'Een kwart van de waarde bij vollast', 'Twee keer zo hoog, door extra warmte'],
          answer: 'Een kwart van de waarde bij vollast',
          why: 'Belastingverliezen schalen met het kwadraat van de belasting: 0,5² = 0,25. De nullastverliezen blijven gelijk.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Dyn5', 'MS-kant in driehoek, LS-kant in ster met nul'],
            ['Nullastverliezen', 'Verloren in de kern zolang de transformator onder spanning staat'],
            ['Belastingverliezen', 'Verloren in de wikkelingen, groeiend met het kwadraat van de last'],
            ['Aftakschakelaar', 'Stapt de wikkelverhouding bij, meestal 2,5% per stap'],
          ],
          why: 'Dyn5 zegt hoe de wikkelingen geschakeld zijn. De nullastverliezen lopen het hele jaar, de belastingverliezen volgen het kwadraat van de last en de aftakschakelaar corrigeert de spanning in kleine stappen.',
        },
        {
          q: 'Welke uitspraken over een distributietransformator van 10 kV/400 V kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['De stroom aan de 400 V-kant is veel groter dan aan de 10 kV-kant', 'Het vermogen dat eruit komt is bijna gelijk aan het vermogen dat erin gaat', 'Hij bromt op 100 Hz, twee keer de netfrequentie', 'De kern verliest geen energie als niemand stroom gebruikt', 'Zijn kern is van koper, niet van ijzer'],
          answers: ['De stroom aan de 400 V-kant is veel groter dan aan de 10 kV-kant', 'Het vermogen dat eruit komt is bijna gelijk aan het vermogen dat erin gaat', 'Hij bromt op 100 Hz, twee keer de netfrequentie'],
          why: 'Het vermogen blijft bijna gelijk, dus de lagere spanning voert de grotere stroom, en de brom zit op twee keer de netfrequentie. De kern is van ijzer en blijft energie verliezen zolang de transformator onder spanning staat, dus de kernverliezen stoppen ook ’s nachts niet.',
        },
      ],
      practice: [
        {
          q: 'Klanten aan het eind van een lange LS-kabel melden op winteravonden een te lage spanning. De aftakschakelaar van het station staat in de middenstand. Wat is de beste eerste stap?',
          kind: 'best',
          options: ['De winterspanning aan het verre eind meten en daarna één stap hoger plannen, met bericht aan de klanten van het station', 'De aftakking nu één stap verzetten: het is een klus van twee minuten en klanten merken het niet', 'De transformator vervangen door de volgende maat groter, zodat de spanning stijgt', 'De klanten vragen op winteravonden minder stroom te gebruiken'],
          answer: 'De winterspanning aan het verre eind meten en daarna één stap hoger plannen, met bericht aan de klanten van het station',
          close: 'De aftakking nu één stap verzetten: het is een klus van twee minuten en klanten merken het niet',
          why: 'Een aftakking zonder belasting (off-load) kan alleen verzet worden als de transformator uit staat, dus elke klant van het station krijgt een korte geplande onderbreking. Meet eerst, zodat de stap omhoog geen zomerprobleem veroorzaakt, en plan het werk met bericht vooraf.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een teamleider klaagt dat het omzetten van de aftakschakelaar van netstationtransformatoren “een heel planningsproces” kost, voor een klus van twee minuten.',
        ask: 'Wat vraag je om te begrijpen waarom?',
        model: 'Moet de transformator spanningsloos om de aftakking om te zetten? Zo ja, dan krijgt elke klant op het station een korte onderbreking. Die moet aangekondigd worden, en misschien moet je een deel van de belasting naar een ander station omschakelen. Dan is de echte vraag hoe we die klussen bundelen, bijvoorbeeld met ander gepland werk op hetzelfde station, en niet of de planning te traag is.',
        rubric: [
          'Vraagt of de transformator spanningsloos moet voor het omzetten',
          'Koppelt het aan onderbrekingen en aankondigingen voor klanten',
          'Stelt voor te bundelen met ander gepland werk',
        ],
      },
      sayIt: 'Leg een nieuw projectlid in 60 seconden uit wat een transformator doet en waarom zijn vermogen in kVA wordt opgegeven.',
      terms: [
        { term: 'Wikkelverhouding', def: 'Aantal windingen van de ene wikkeling gedeeld door dat van de andere; bepaalt de spanningsverhouding.' },
        { term: 'Nullastverliezen', def: 'IJzerverliezen die er zijn zodra de transformator onder spanning staat, ook zonder belasting.' },
        { term: 'Belastingverliezen', def: 'Koperverliezen die groeien met het kwadraat van de belasting.' },
        { term: 'ONAN', def: 'Oil natural, air natural: passieve koeling van een oliegevulde transformator.' },
        { term: 'Aftakschakelaar', def: 'Schakelaar die de wikkelverhouding in kleine stappen (meestal 2,5%) aanpast om de spanning te corrigeren; bij distributietransformatoren alleen spanningsloos.' },
        { term: 'Regelschakelaar', def: 'Aftakschakelaar op een onderstationtransformator die de spanning automatisch regelt, onder belasting.' },
      ],
    },
    {
      id: 'eng.transformers.station',
      gist: 'Een netstation bestaat uit MS-installatie, transformator en LS-rek, en je dimensioneert op de avondpiek met gelijktijdigheid, niet op de som van alle hoofdzekeringen.',
      title: 'Binnen in een netstation',
      pre: [
        {
          q: 'Een nieuwe wijk van 180 woningen vraagt bij de avondpiek zo’n 3 kVA per woning, al gerekend met het feit dat niet alle woningen tegelijk pieken. Welke standaardtransformator past het best?',
          options: ['250 kVA', '400 kVA', '1.000 kVA', '630 kVA'],
          answer: '630 kVA',
          why: '180 × 3 = 540 kVA. Een 400 kVA-transformator zou op 135% draaien; 630 kVA draait op zo’n 86% en houdt wat ruimte over. 1.000 kVA is meer dan nodig.',
        },
      ],
      parts: [
        {
          id: 'kiosk',
          title: 'Wat er in de kiosk zit',
          teach: [
            'Een netstation is het kleine gebouwtje of de kiosk waar de 10 kV-MS-ring wordt omgezet naar 400 V voor een paar straten. Erin zitten drie delen: de MS-installatie, meestal een RMU (ring main unit) met twee ringvelden en een transformatorveld (zie Schakelinstallaties en beveiliging); de transformator; en het LS-rek, het frame met een zekering voor elke uitgaande straatkabel.\n\nNederlandse netbeheerders hebben er tienduizenden, meestal van 400 of 630 kVA, en steeds vaker 1.000 kVA.',
            'Ter plaatse zie je een grijze kiosk met ventilatieroosters (louvres), die lucht doorlaten om de kiosk te koelen, en vaak een kastje dat de belasting meet: netstationmonitoring.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sizing',
          title: 'Dimensioneren op de avondpiek',
          teach: [
            'Dimensioneren begint bij de avondpiek, niet bij de som van alle hoofdzekeringen: woningen pieken niet tegelijk (gelijktijdigheid, zie Het elektriciteitsnet). Planners rekenen met een piek per woning na die correctie, zeg 1,5 tot 2 kVA voor een woning met cv-ketel, meer met een warmtepomp of elektrische auto.\n\n150 woningen van 2 kVA vragen 300 kVA: 400 kVA past. Met warmtepompen vraagt dezelfde straat bij 3,5 kVA al 525 kVA. Daarom krijgen standaardstations 630 kVA waar 400 zou volstaan.',
          ],
          example: {
            kind: 'worked',
            text: 'Er komt een nieuwe straat van 220 woningen met warmtepompen en laadpalen. De planner rekent met zo’n 2,5 kVA per woning na gelijktijdigheid: 220 × 2,5 = 550 kVA. Een 400 kVA-transformator zou op koude avonden op zo’n 138% draaien; een 630 kVA-transformator op zo’n 87%, dus het wordt het standaardstation van 630 kVA.\n\nDe nominale LS-stroom is zo’n 909 A, verdeeld over zes straatkabels. Met uk = 4% is de kortsluitstroom bij het LS-rek zo’n 23 kA, dus rek en zekeringen worden daarop gecontroleerd.',
          },
          ask: ['r3', 'r0', 'c0'],
        },
        {
          id: 'impedance',
          title: 'Kortsluitspanning',
          teach: [
            'Op het typeplaatje staat de kortsluitspanning, uk (short-circuit impedance): de spanning, als deel van de nominale spanning, die vollaststroom door de transformator drijft als de LS-kant kortgesloten is. Gangbaar is 4% tot 630 kVA en 6% daarboven. Ze begrenst de kortsluitstroom aan de LS-kant op ruwweg de nominale stroom gedeeld door uk, dus bij 4% zo’n 25 keer de nominale stroom.\n\nEen 630 kVA-transformator met 4% geeft zo’n 23 kA op zijn klemmen, nog zonder kabelweerstand. Het LS-rek en de zekeringen moeten dat kunnen afschakelen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vector',
          title: 'Schakelgroep en parallel draaien',
          teach: [
            'De schakelgroep (vector group), zoals Dyn5, zegt hoe de wikkelingen geschakeld zijn: D voor de MS-kant in driehoek, y voor de LS-kant in ster, n voor de uitgevoerde nul (neutral), 5 voor een faseverschuiving van 5 × 30° = 150°. Door die nul krijgt elke woning 230 V tussen fase en nul. Twee transformatoren kunnen alleen parallel als schakelgroep en verhouding gelijk zijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trouble',
          title: 'Typische fouten en scherpe vragen',
          teach: [
            'Typische fouten: een kiosk die ’s zomers te heet wordt omdat de roosters dichtzitten, een LS-zekering die op een koude avond doorslaat omdat het station te klein is, water in de kabelkelder. Experts zijn het oneens of je overal naar grotere transformatoren gaat, of naar meer, kleinere stations dicht bij de woningen: kortere LS-kabels geven minder spanningsval.\n\nEen scherpe vraag: “Wat was de piek van dit station afgelopen winter, als deel van zijn vermogen?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet er een 630 in, Dyn5, vier procent. Het LS-rek neemt zes kabels.”',
      recall: [
        {
          q: 'Een station krijgt een transformator van 1.000 kVA in plaats van 400 kVA, allebei op 400 V. Wat verandert er voor het LS-rek?',
          options: ['De nominale LS-stroom is zo’n tweeënhalf keer zo hoog, dus kabels en zekeringen moeten meer aankunnen', 'Niets, want het rek wordt gekozen aan de MS-kant', 'De LS-spanning is tweeënhalf keer zo hoog', 'Het rek voert minder stroom, omdat het vermogen over meer straatkabels wordt verdeeld'],
          answer: 'De nominale LS-stroom is zo’n tweeënhalf keer zo hoog, dus kabels en zekeringen moeten meer aankunnen',
          hint: 'Zelfde spanning, meer vermogen: de stroom stijgt evenredig met het vermogen.',
          why: 'Bij dezelfde spanning volgt de stroom het vermogen: 1.000 kVA geeft zo’n 1.440 A aan de LS-kant, ruim twee keer zoveel als een transformator van 400 kVA (zo’n 577 A).',
        },
        {
          q: 'De transformator van 400 kVA van een station wordt vervangen door een van 630 kVA, beide met 4% kortsluitspanning. Wat gebeurt er met de kortsluitstroom op de LS-klemmen?',
          options: ['Hij blijft gelijk, want de kortsluitspanning is niet veranderd', 'Hij daalt, want een grotere transformator heeft meer impedantie', 'Hij stijgt aan de MS-kant; het LS-rek merkt er niets van', 'Hij stijgt, ruwweg evenredig met het vermogen'],
          answer: 'Hij stijgt, ruwweg evenredig met het vermogen',
          why: 'De kortsluitstroom is ongeveer de nominale stroom gedeeld door uk. Bij dezelfde 4% heeft de transformator van 630 kVA de hogere nominale stroom: zo’n 23 kA op de klemmen, en het LS-rek moet dat kunnen onderbreken.',
        },
        {
          q: 'Wat vertelt de “n” in schakelgroep Dyn5?',
          options: ['De MS-wikkeling is via een weerstand geaard', 'Het LS-sterpunt is uitgevoerd als nul', 'De transformator heeft geen aftakschakelaar', 'De transformator is gevuld met natuurlijke ester'],
          answer: 'Het LS-sterpunt is uitgevoerd als nul',
          why: 'D: MS in driehoek; y: LS in ster; n: het sterpunt is uitgevoerd als nul, zodat woningen 230 V krijgen; 5: faseverschuiving van 150°.',
        },
        {
          q: 'Waarom dimensioneren planners een station op een piek per woning na gelijktijdigheid, en niet op de som van alle hoofdzekeringen?',
          options: ['Omdat een woning niet meer dan 1 kVA gebruikt', 'Omdat hoofdzekeringen wettelijk te groot zijn', 'Omdat de transformator dagen op 200% kan draaien', 'Omdat woningen niet allemaal tegelijk pieken'],
          answer: 'Omdat woningen niet allemaal tegelijk pieken',
          why: 'Het station ziet de gezamenlijke piek, en die ligt ver onder de som van wat elke woning zou kunnen trekken.',
        },
        {
          q: 'Koppel elk deel van een netstation aan zijn taak.',
          kind: 'match',
          pairs: [
            ['RMU (ring main unit)', 'Schakelt de MS-ring en voedt de transformator'],
            ['Transformator', 'Zet 10 kV om naar 400 V'],
            ['LS-rek', 'Heeft een zekering voor elke uitgaande straatkabel'],
            ['Roosters', 'Laten lucht door om de kiosk te koelen'],
          ],
          why: 'Een netstation is drie delen in een kiosk: MS-installatie, transformator en LS-rek. De roosters houden de kiosk koel, daarom zijn dichtgezette roosters een typische fout.',
        },
        {
          q: 'Welke van deze dingen wijzen op een station in problemen? Kies alles wat past.',
          kind: 'all',
          options: ['Dichtgezette roosters, waardoor de kiosk ’s zomers te heet wordt', 'LS-zekeringen die op koude avonden doorslaan omdat het station te klein is', 'Een gelijkmatige brom van 100 Hz van de transformator', 'Een grijze kiosk met roosters op de straathoek'],
          answers: ['Dichtgezette roosters, waardoor de kiosk ’s zomers te heet wordt', 'LS-zekeringen die op koude avonden doorslaan omdat het station te klein is'],
          why: 'Dichte roosters en een te klein station zijn typische fouten. De brom van 100 Hz en de grijze kiosk met roosters zijn gewoon hoe een werkend station eruitziet en klinkt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van het dimensioneren van een nieuw station op volgorde.',
          kind: 'order',
          items: [
            'Schat de piek per woning na gelijktijdigheid',
            'Vermenigvuldig met het aantal woningen',
            'Vergelijk de uitkomst met de standaardmaten van 400 en 630 kVA',
            'Kies de maat die ruimte laat en controleer daarna de kortsluitstroom bij het LS-rek',
          ],
          why: 'Je dimensioneert op de gezamenlijke avondpiek, niet op de som van de hoofdzekeringen. Daarna kies je een standaardtransformator met wat reserve en controleer je of het LS-rek de kortsluitstroom van die maat aankan.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een gemeente vraagt waarom een nieuwe wijk van 220 woningen een station van 630 kVA krijgt, “terwijl jullie eigen vuistregel zegt dat 400 kVA genoeg is voor 200 woningen”.',
        ask: 'Hoe leg je het uit, en wat controleer je?',
        model: 'Die oude vuistregel gold voor woningen met gas. Met warmtepompen en laadpalen verdubbelt de piek per woning ruwweg, dus 220 woningen komen op zo’n 550 kVA. Een 400 kVA-transformator zou op koude avonden ruim boven zijn vermogen draaien en snel verouderen. Ik controleer welke piek per woning de planner gebruikte, of die uit gemeten stations met warmtepompen komt, en of het standaardstation van 630 kVA op de kavel past.',
        rubric: [
          'Koppelt de grootte aan de piek per woning na gelijktijdigheid',
          'Legt uit dat warmtepompen en auto’s die piek verhogen',
          'Toetst de aanname aan gemeten data',
        ],
      },
      sayIt: 'Leg een gemeentelijk projectleider in 60 seconden uit wat er in een netstation zit en hoe de grootte gekozen wordt.',
      terms: [
        { term: 'Netstation', def: 'Het kleine station in de straat (wijktrafo) dat MS omzet naar 400/230 V voor de straatkabels.' },
        { term: 'Kortsluitspanning', def: 'uk: de spanning, als % van de nominale, die vollaststroom door een kortgesloten transformator drijft; meestal 4 tot 6%; begrenst de LS-kortsluitstroom.' },
        { term: 'Schakelgroep', def: 'Code zoals Dyn5 voor hoe de wikkelingen geschakeld zijn en de faseverschuiving tussen MS en LS.' },
        { term: 'LS-rek', def: 'Frame in het station met een zekering voor elke uitgaande LS-straatkabel.' },
      ],
    },
    {
      id: 'eng.transformers.losses',
      gist: 'Nullastverliezen lopen 8.760 uur per jaar, dus de totale kosten van een transformator, met verlieskapitalisatie, kunnen een duurdere, zuinigere kern rechtvaardigen.',
      title: 'Verliezen, Ecodesign en wat een verlies waard is',
      pre: [
        {
          q: 'Een transformator van 630 kVA draait het grootste deel van het jaar op zo’n 25% van zijn vermogen. Welke verliezen bepalen dan vooral het energieverlies per jaar?',
          options: ['De verliezen in de aftakschakelaar', 'De belastingverliezen in de wikkeling', 'De verliezen in de koelventilatoren', 'De nullastverliezen in de kern'],
          answer: 'De nullastverliezen in de kern',
          why: 'Bij 25% last zijn de belastingverliezen 0,25² = 6% van hun waarde bij vollast: zo’n 0,3 kW bij een Tier 2-transformator, tegen het hele jaar 0,54 kW nullastverlies.',
        },
      ],
      parts: [
        {
          id: 'balance',
          title: 'Nullast tegen belastingverlies',
          teach: [
            'Hoe een transformator werkt liet twee soorten verlies zien. Nullastverliezen lopen 8.760 uur per jaar, wat de belasting ook is. Belastingverliezen groeien met het kwadraat van de belasting. Veel netstationtransformatoren draaien gemiddeld maar op 20 tot 35% van hun vermogen, dus over een jaar zijn de nullastverliezen vaak even groot als de belastingverliezen, of groter.\n\nHet rendement is maximaal waar beide gelijk zijn. Voor een Tier 2-transformator van 630 kVA is dat bij ruwweg een derde van zijn vermogen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ecodesign',
          title: 'De Ecodesign-grenzen',
          teach: [
            'Omdat Europa miljoenen van deze transformatoren heeft, begrenst de EU hun verliezen. De Ecodesignverordening voor transformatoren, (EU) 548/2014, gewijzigd door 2019/1783, legde grenzen vast in twee stappen: Tier 1 vanaf juli 2015 en Tier 2 vanaf juli 2021.\n\nVoor een distributietransformator van 630 kVA tot 24 kV staat Tier 2 hoogstens 540 W nullast- en 4.600 W belastingverlies toe; Tier 1 stond 600 W en 6.500 W toe. De wijziging gaf uitzonderingen, bijvoorbeeld als een Tier 2-transformator niet redelijk in een bestaand station past.',
          ],
          ask: ['r3'],
        },
        {
          id: 'capital',
          title: 'Een prijs op verliezen zetten',
          teach: [
            'Inkopers gaan verder dan de wettelijke grens door elke kilowatt verlies een prijs te geven: verlieskapitalisatie (loss capitalisation). Aanbiedingen worden vergeleken op totale kosten = prijs + A × P0 + B × Pk, met A en B in euro per kW. A is de waarde vandaag van een kilowatt die het hele jaar, de hele levensduur verloren gaat. B is kleiner, omdat belastingverliezen alleen bij vollast volledig optreden: ruwweg A maal de gemiddelde belasting in het kwadraat.\n\nContante waarde en discontovoet staan in Kostprijs en investeringen.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'amorphous',
          title: 'Wat een bespaarde kilowatt waard is',
          teach: [
            'Met A rond €10.000 tot €14.000 per kW (energie van €0,06 tot €0,08 per kWh over 40 jaar tegen 4%) is 300 W minder nullastverlies €3.000 tot €4.000 waard: vaak meer dan de meerprijs van een betere kern.\n\nEen amorfe kern (amorphous core), van een dun glasachtig metaallint in plaats van korrelgeoriënteerd staal (grain-oriented steel), kan het nullastverlies meer dan halveren. Hij is duurder, zwaarder en iets luidruchtiger. Experts zijn het oneens over hoe ver onder Tier 2 het loont.',
          ],
          example: {
            kind: 'faded',
            text: 'Twee aanbiedingen voor een 630 kVA-transformator, allebei volgens Tier 2, allebei met 4,6 kW belastingverlies. Aanbieding X: €14.000, nullastverlies 0,54 kW (kern van korrelgeoriënteerd staal). Aanbieding Y: €16.500, nullastverlies 0,25 kW (amorfe kern). De netbeheerder rekent met A = €12.000 per kW en B = €2.000 per kW: dan komt X op totale kosten van zo’n €29.700 en Y op zo’n €28.700. Halveert de energieprijs, en dus A en B, dan komt X op zo’n €21.800 en Y op zo’n €22.600.',
            ask: 'Welke aanbieding kies je, en wat zegt die omslag over hoe je de keuze onderbouwt?',
            reveal: 'Nu wint Y met zo’n €1.000: de €2.500 meerprijs van de amorfe kern wordt terugverdiend door het lagere nullastverlies, dat elk uur van het jaar telt.\n\nBij de halve energieprijs wint X. De keuze hangt dus aan de energieprijs over de levensduur: leg vast op welke prijs A en B gebaseerd zijn, en toets de rangorde beide kanten op voordat je gunt.',
          },
          ask: ['r0'],
        },
        {
          id: 'tenders',
          title: 'Waar aanbestedingen misgaan',
          teach: [
            'Typische fouten: gunnen op aanschafprijs alleen, een A-waarde die niemand heeft bijgewerkt sinds energie goedkoop was, of B even hoog als A, waardoor belastingverliezen te zwaar tellen. De netbeheerder koopt de energie voor zijn eigen netverliezen in, en die kosten komen in de gereguleerde tarieven terecht.\n\nEen scherpe vraag: “Welke A en B gebruiken we, op welke energieprijs en gemiddelde belasting zijn ze gebaseerd, en wanneer hebben we ze voor het laatst gecontroleerd?”',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Op prijs wint de staalkern. Reken de verliezen mee met onze A en B en de amorfe komt goedkoper uit.”',
      recall: [
        {
          q: 'Een Tier 2-transformator van 400 kVA heeft 0,387 kW nullastverlies. Welke uitspraak over zijn kernverlies in een jaar klopt?',
          options: ['Het is enkele duizenden kWh, omdat de kern 8.760 uur per jaar verliest', 'Het is een paar honderd kWh, omdat de kern vooral bij de avondpiek verliest', 'Het is nul in een station zonder belasting', 'Het halveert in de zomer, als de belasting lager is'],
          answer: 'Het is enkele duizenden kWh, omdat de kern 8.760 uur per jaar verliest',
          hint: 'De kern verliest energie zolang de transformator onder spanning staat.',
          why: 'Nullastverlies loopt 8.760 uur per jaar, wat de belasting ook is: 0,387 kW geeft zo’n 3.390 kWh per jaar.',
        },
        {
          q: 'De belastingstroom van een transformator verdubbelt. Wat gebeurt er met de verliezen?',
          options: ['Nullast blijft gelijk, belastingverlies wordt viermaal zo groot', 'Nullastverlies en belastingverlies verdubbelen allebei', 'Nullastverlies verdubbelt, belastingverlies blijft gelijk', 'Beide blijven gelijk, de wikkeling wordt wat warmer'],
          answer: 'Nullast blijft gelijk, belastingverlies wordt viermaal zo groot',
          why: 'Nullastverlies loopt het hele jaar, wat de belasting ook is; belastingverlies groeit met de belasting in het kwadraat, dus bij dubbele stroom is het vier keer zo groot.',
        },
        {
          q: 'Een inkoper vergelijkt twee offertes met verlieskapitalisatie en ziet in de formule een A-waarde staan. Waar staat die A-waarde voor?',
          options: ['De prijs van één kW transformatorvermogen', 'De waarde vandaag van één kW nullastverlies over de levensduur', 'De jaarlijkse energierekening van één heel netstation', 'De boete per kW die een leverancier boven de Ecodesigngrens betaalt'],
          answer: 'De waarde vandaag van één kW nullastverlies over de levensduur',
          why: 'A prijst een kilowatt die het hele jaar en de hele levensduur verloren gaat, teruggerekend naar vandaag; B doet hetzelfde voor belastingverliezen, bij de gemiddelde belasting.',
        },
        {
          q: 'Welke grens geldt sinds juli 2021 voor de verliezen van een nieuwe distributietransformator van 630 kVA die in de EU verkocht wordt?',
          options: ['Tier 2 van de Ecodesignverordening', 'Tier 1 van de Ecodesignverordening', 'Geen grens, maar wel een verplicht energielabel', 'De eigen A- en B-waarden van de netbeheerder'],
          answer: 'Tier 2 van de Ecodesignverordening',
          why: 'Tier 2 van Verordening 548/2014 (gewijzigd door 2019/1783) geldt vanaf 1 juli 2021: voor 630 kVA hoogstens 540 W nullast- en 4.600 W belastingverlies.',
        },
        {
          q: 'Zet de stappen van het vergelijken van twee transformatoraanbiedingen op volgorde.',
          kind: 'order',
          items: [
            'Controleer dat beide aanbiedingen aan de Tier 2-grenzen voldoen',
            'Reken het nullastverlies door met A en het belastingverlies met B',
            'Tel beide op bij de aanschafprijs voor de totale kosten',
            'Toets de rangorde opnieuw bij een lagere energieprijs',
          ],
          why: 'Tier 2 is de ondergrens. De vergelijking is de prijs plus de gekapitaliseerde verliezen, en omdat A en B van de energieprijs afhangen toets je de rangorde beide kanten op.',
        },
        {
          q: 'Welke van deze dingen zijn typische fouten bij het vergelijken van transformatoraanbiedingen? Kies alles wat past.',
          kind: 'all',
          options: ['Gunnen op de aanschafprijs, zonder naar de verliezen te kijken', 'Een A-waarde gebruiken die niemand heeft bijgewerkt sinds energie goedkoop was', 'B even hoog zetten als A, waardoor belastingverliezen te zwaar tellen', 'Het nullastverlies doorrekenen over de 8.760 uur van een jaar', 'De rangorde toetsen bij een tweede energieprijs'],
          answers: ['Gunnen op de aanschafprijs, zonder naar de verliezen te kijken', 'Een A-waarde gebruiken die niemand heeft bijgewerkt sinds energie goedkoop was', 'B even hoog zetten als A, waardoor belastingverliezen te zwaar tellen'],
          why: 'Gunnen op prijs alleen, een oude A-waarde en een B even hoog als A zijn de typische fouten. Het nullastverlies over het hele jaar doorrekenen klopt, en de rangorde toetsen bij een tweede energieprijs is goede praktijk.',
        },
      ],
      practice: [
        {
          q: 'Een inkoper wil de A-waarde verlagen omdat de energieprijs dit jaar tijdelijk is gedaald. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Laat A weg en gun op de aanschafprijs, want de energieprijs schommelt toch', 'Verlaag A, want de verliezen kosten nu minder en een lagere A drukt de totale kosten', 'Baseer A op de verwachte prijs over de levensduur en toets de keuze bij een hoge en een lage prijs', 'Zet B gelijk aan A, zodat de schommeling in de energieprijs uitmiddelt'],
          answer: 'Baseer A op de verwachte prijs over de levensduur en toets de keuze bij een hoge en een lage prijs',
          close: 'Verlaag A, want de verliezen kosten nu minder en een lagere A drukt de totale kosten',
          why: 'A is de waarde vandaag van een kilowatt die veertig jaar lang verloren gaat, dus één goedkoop jaar zegt er weinig over. Wie A meebeweegt met de prijs van dit jaar, koopt transformatoren die tientallen jaren te veel verliezen. Toets de rangorde bij een hoge en een lage prijs.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in de beoordeling van een aanbesteding voor een paar honderd distributietransformatoren per jaar. Inkoop wil op prijs gunnen, want “alle aanbiedingen halen Tier 2 toch”.',
        ask: 'Wat zeg je?',
        model: 'Tier 2 is de ondergrens, niet de vergelijking. Over 40 jaar kunnen de verliezen meer kosten dan de transformator zelf, dus we vergelijken prijs plus de gekapitaliseerde verliezen tegen onze A en B. Welke waarden gebruiken we, en zijn die gebaseerd op de energieprijs van nu en de echte gemiddelde belasting? Laten we de aanbiedingen op beide manieren rangschikken en kijken of de winnaar verandert.',
        rubric: [
          'Legt uit dat Tier 2 een minimum is, geen gelijkspel',
          'Stelt voor prijs plus gekapitaliseerde verliezen te vergelijken',
          'Controleert de aannames achter A en B en toetst de rangorde',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom de goedkoopste transformator vaak niet de goedkoopste is om te bezitten.',
      terms: [
        { term: 'Ecodesignverordening', def: 'EU-verordening 548/2014, gewijzigd door 2019/1783, die de nullast- en belastingverliezen van nieuwe transformatoren begrenst.' },
        { term: 'Tier 2', def: 'De strengere Ecodesign-verliesgrenzen, van kracht sinds juli 2021; voor 630 kVA hoogstens 540 W nullast- en 4.600 W belastingverlies.' },
        { term: 'Verlieskapitalisatie', def: 'Aanbiedingen vergelijken op prijs plus A × nullastverlies plus B × belastingverlies, met A en B in euro per kW.' },
        { term: 'Amorfe kern', def: 'Transformatorkern van dun glasachtig metaallint, met veel lagere nullastverliezen dan korrelgeoriënteerd staal.' },
      ],
    },
    {
      id: 'eng.transformers.voltage',
      gist: 'De spanning moet binnen 230 V ±10% blijven terwijl hij ’s winters zakt en ’s zomers stijgt; elk middel lost een ander deel op.',
      title: 'De spanning binnen de band houden',
      pre: [
        {
          q: 'Op een zonnige middag leveren 40 woningen met zonnepanelen op één LS-kabel terug aan het net. Wat gebeurt er met de spanning aan het verre eind van die kabel?',
          options: ['Die daalt, zoals op een winteravond', 'Die blijft 230 V, vastgehouden door de trafo', 'Die stijgt, omdat de stroom naar buiten gaat', 'Die schommelt tussen de fasen met 100 Hz'],
          answer: 'Die stijgt, omdat de stroom naar buiten gaat',
          why: 'Stroom die van de woningen terug naar het station loopt, verhoogt de spanning langs de kabel met stroom × weerstand; het verre eind krijgt de hoogste spanning.',
        },
      ],
      parts: [
        {
          id: 'band',
          title: 'De band en de spanningsstijging',
          teach: [
            'Klanten moeten een spanning krijgen binnen de spanningsband: 230 V ±10%, dus 207 tot 253 V (EN 50160; de basis staat in Het elektriciteitsnet). Langs een LS-kabel verandert de spanning met stroom maal weerstand. Op een winteravond loopt de stroom naar de woningen en daalt de spanning naar het eind toe. Op een zonnige middag duwen omvormers stroom terug en stijgt de spanning: spanningsstijging.\n\nDaarom staan distributietransformatoren zo ingesteld dat ze iets meer dan 230 V uitsturen, vaak zo’n 240 V bij nullast.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'taps',
          title: 'Aftakstappen en regelbare units',
          teach: [
            'Een aftakschakelaar verschuift die instelling in stappen van 2,5%, zo’n 6 V. Als de daling in de winter en de stijging in de zomer allebei groot zijn, past één vaste stand soms niet meer: zet je hem lager voor de zomer, dan zakt de winteravond onder 207 V.\n\nEen regelbare distributietransformator (regulated distribution transformer) heeft een eigen regelschakelaar, vaak met elektronische of vacuümschakeling, en past de LS-spanning automatisch aan, meerdere keren per dag. Hij is duurder en heeft meer onderdelen die stuk kunnen. Nederlandse netbeheerders draaiden pilots en eerste series.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inverters',
          title: 'Wat omvormers kunnen doen',
          teach: [
            'Omvormers kunnen helpen. Met Q(U)-regeling neemt een omvormer blindvermogen op, het deel van de wisselstroom dat heen en weer pendelt zonder energie te leveren, als de spanning hoog wordt. Dat verlaagt de spanning via de reactantie (reactance) van het net.\n\nHet addertje: LS-kabels zijn vooral weerstand, dus blindvermogen helpt daar veel minder dan op MS-lijnen, en het geeft extra stroom en verliezen. Veel omvormers schakelen gewoon af als de spanning boven 253 V blijft, en de klant ziet dat als gemiste opbrengst.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'remedies',
          title: 'Concurrerende oplossingen',
          teach: [
            'De oplossingen concurreren: een zwaardere of extra LS-kabel, een nieuw station dichter bij de woningen (kortere kabels), een regelbare transformator, omvormerinstellingen of batterijen. Elk lost een ander deel op. Kabelwerk verlaagt de weerstand; een nieuw station halveert de afstand; een regelbare transformator verschuift het hele niveau, maar lost geen groot verschil op tussen twee kabels op hetzelfde station.\n\nExperts zijn het oneens of regelbare transformatoren een goedkope brug zijn of een dure omweg vóór kabelwerk dat toch komt.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'field',
          title: 'Meet voordat je een aftakking verzet',
          teach: [
            'Typische fouten: een klacht over uitvallende omvormers beantwoord met een aftakwissel die in de winter te lage spanning geeft; alleen meten in het station, niet aan het verre eind; één fase vol panelen terwijl de andere leeg zijn.\n\nEen scherpe vraag: “Wat zijn de hoogste en laagste spanning aan het verre eind, gemeten over een heel jaar, en op welke fase?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een station van 630 kVA voedt zes LS-kabels. De transformator stuurt 240 V uit, met de aftakking in de middenstand. Op een winteravond daalt de langste kabel 20 V naar zijn eind toe; op een zonnige junimiddag stijgt hij 14 V. De band is 207 tot 253 V; één aftakstap is zo’n 6 V. De netbeheerder verwacht dat de winterdaling op die kabel groeit naar 30 V zodra er warmtepompen komen.',
            ask: 'Lost één stap lager het zomerprobleem nu op, en werkt het nog als de warmtepompen er zijn?',
            reveal: 'Nu: in de zomer komt het kabeleinde op 254 V, net boven 253 V. Eén stap lager geeft zo’n 248 V in de zomer en 214 V in de winter: allebei binnen de band, dus ja, voorlopig.\n\nMet warmtepompen zakt de winterwaarde naar zo’n 204 V, onder 207 V, terwijl terugzetten het zomerprobleem terugbrengt. De vaste aftakking zit klem tussen beide grenzen. Echte opties: een zwaardere kabel of extra station voor die lange kabel, of een regelbare transformator als de andere kabels hetzelfde patroon hebben.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Er is geen aftakking meer die in januari én juni werkt. Die kabel moet aangepakt worden, of het station krijgt een regelbare trafo.”',
      recall: [
        {
          q: 'Welke twee dingen bepalen hoeveel de spanning verandert over een stuk LS-kabel?',
          options: ['De stroom en de weerstand van dat stuk', 'Het vermogen van de transformator en het aantal aftakkingen', 'De leeftijd van de kabel en het type isolatie', 'Het aantal woningen en het type omvormer'],
          answer: 'De stroom en de weerstand van dat stuk',
          hint: 'Denk aan stroom maal weerstand.',
          why: 'De spanningsverandering langs een geleider is stroom maal weerstand: meer stroom, of een langere en dunnere kabel, geeft een grotere daling of stijging.',
        },
        {
          q: 'Om de zomerse spanningsstijging te stoppen, wordt de aftakschakelaar van een station een stap lager gezet. Wat is het risico?',
          options: ['Op zonnige middagen stijgt de spanning nog verder', 'Op winteravonden kan het kabeleind onder 207 V zakken', 'Het nullastverlies van de transformator gaat een stap omhoog', 'De faseverschuiving van de schakelgroep verandert met 30°'],
          answer: 'Op winteravonden kan het kabeleind onder 207 V zakken',
          why: 'De stand staat het hele jaar vast: zet je hem lager voor de zomer, dan kan de winteravond, met zijn grote daling langs de kabel, onder 207 V komen.',
        },
        {
          q: 'Waarom helpt blindvermogen van omvormers op LS-kabels minder tegen spanningsstijging dan op MS-lijnen?',
          options: ['LS-kabels voeren helemaal geen blindstroom', 'In LS-kabels overheerst de weerstand, niet de reactantie', 'Omvormers kunnen op laagspanning helemaal geen blindvermogen maken', 'De Systeemcode verbiedt blindvermogen op laagspanning helemaal'],
          answer: 'In LS-kabels overheerst de weerstand, niet de reactantie',
          why: 'Blindvermogen verschuift de spanning via reactantie; LS-kabels hebben daar weinig van vergeleken met hun weerstand.',
        },
        {
          q: 'Welk probleem kan een regelbare distributietransformator NIET in zijn eentje oplossen?',
          options: ['Spanningsstijging in de zomer op het hele station', 'Spanningsdaling in de winter op het hele station', 'Eén lange kabel te hoog terwijl de andere goed zitten', 'Een dagelijkse slinger tussen zomerpiek en winterdal'],
          answer: 'Eén lange kabel te hoog terwijl de andere goed zitten',
          why: 'Hij schuift de spanning van het hele station omhoog of omlaag; een verschil tussen kabels vraagt kabelwerk of een nieuw station.',
        },
        {
          q: 'Koppel elke oplossing aan wat ze doet.',
          kind: 'match',
          pairs: [
            ['Zwaardere of extra LS-kabel', 'Verlaagt de weerstand van het tracé'],
            ['Nieuw station dichter bij de woningen', 'Halveert de afstand, dus kortere kabels'],
            ['Regelbare transformator', 'Verschuift de spanning van het hele station automatisch'],
            ['Q(U)-instelling van de omvormer', 'Neemt blindvermogen op als de spanning stijgt'],
          ],
          why: 'Elke oplossing lost een ander deel op: kabelwerk verlaagt de weerstand, een nieuw station verkort de afstand, een regelbare transformator verschuift het hele niveau, en Q(U)-regeling laat de omvormers meehelpen.',
        },
        {
          q: 'Welke uitspraken over de spanning langs een LS-kabel kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Op een winteravond daalt de spanning naar het eind van de kabel toe', 'Terugleveren door zonnepanelen laat de spanning langs de kabel stijgen', 'In de zomer heeft het verre eind de laagste spanning van de straat', 'De spanningsband is 230 V ±20%', 'Transformatoren sturen zonder belasting zo’n 230 V uit, zonder marge'],
          answers: ['Op een winteravond daalt de spanning naar het eind van de kabel toe', 'Terugleveren door zonnepanelen laat de spanning langs de kabel stijgen'],
          why: 'Op een winteravond loopt er stroom naar de woningen en daalt de spanning; op een zonnige middag laat terugleveren hem stijgen. De band is 230 V ±10%, en transformatoren sturen zonder belasting zo’n 240 V uit om ruimte te laten voor de daling.',
        },
        {
          q: 'Op één straat vallen omvormers uit. Welke meting helpt het meest voordat iemand een aftakking verzet?',
          options: ['De spanning aan het verre eind van de kabels over een heel jaar, per fase', 'De spanning op de rail van het station op één zonnige middag', 'Het vermogen op het typeplaatje van de omvormers', 'Het jaarverbruik van de straat'],
          answer: 'De spanning aan het verre eind van de kabels over een heel jaar, per fase',
          why: 'De aftakking geldt het hele jaar, dus je hebt de hoogste en laagste spanning aan het verre eind over een heel jaar nodig, en op welke fase, voordat je hem verzet.',
        },
      ],
      practice: [
        {
          q: 'Een collega stelt voor om op een lange LS-kabel vol zonnepanelen alle omvormers op Q(U)-regeling te zetten in plaats van de kabel te verzwaren. Wat is de beste reactie?',
          kind: 'best',
          options: ['Het dempt een deel, maar op LS-kabels helpt blindvermogen weinig; reken het na voor je de verzwaring schrapt', 'Doe het meteen en kijk na één zomer of de spanning binnen de band bleef', 'Niet doen: omvormers mogen op laagspanning geen blindvermogen opnemen', 'Zet liever de aftakschakelaar van het station twee stappen lager'],
          answer: 'Het dempt een deel, maar op LS-kabels helpt blindvermogen weinig; reken het na voor je de verzwaring schrapt',
          close: 'Doe het meteen en kijk na één zomer of de spanning binnen de band bleef',
          why: 'Q(U) helpt wat, maar LS-kabels zijn vooral weerstand, dus blindvermogen verlaagt de spanning daar maar beperkt en geeft extra stroom en verliezen. Een zomer afwachten kan, maar zonder berekening weet je niet of het genoeg is. Twee aftakstappen lager brengt de winteravond onder de band.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Twaalf huishoudens in één straat klagen dat hun omvormers uitvallen op zonnige dagen. Een teamleider stelt voor de aftakking in het station lager te zetten, “zoals we vorig jaar elders deden”.',
        ask: 'Wat vraag je voordat de aftakking omgaat?',
        model: 'Wat weten we van de spanning aan het verre eind over een heel jaar, niet alleen op zonnige dagen? Zitten de winteravonden al dicht bij 207 V, dan verplaatst een lagere aftakking het probleem naar januari. Zijn de panelen over de drie fasen verdeeld, of zit één fase vol? En welke kabels op dit station hebben hetzelfde patroon: is het één lange kabel, dan moet die kabel aangepakt worden; zijn het ze allemaal, dan is een regelbare transformator misschien beter.',
        rubric: [
          'Vraagt om spanningsdata aan het verre eind over het hele jaar',
          'Checkt het winterdal voordat de aftakking lager gaat',
          'Kijkt naar de fasebalans en of één kabel of het hele station het probleem heeft',
        ],
      },
      sayIt: 'Leg een boze zonnepaneleneigenaar in 60 seconden uit waarom zijn omvormer uitvalt op zonnige dagen en wat de netbeheerder kan doen.',
      terms: [
        { term: 'Spanningsband', def: 'Het toegestane bereik bij de klant: 230 V ±10% op LS, dus 207 tot 253 V.' },
        { term: 'Spanningsstijging', def: 'De spanning aan het eind van een kabel komt boven die van het netstation doordat klanten terugleveren.' },
        { term: 'Regelbare distributietransformator', def: 'Distributietransformator met een eigen regelschakelaar die de LS-spanning automatisch bijstelt.' },
        { term: 'Blindvermogen', def: 'Vermogen dat heen en weer gaat om magnetische velden op te bouwen, in kvar; het doet geen werk maar belast de kabels.' },
        { term: 'Q(U)-regeling', def: 'Omvormerinstelling die meer blindvermogen opneemt naarmate de spanning stijgt, om die te drukken.' },
      ],
    },
    // Onderwerp: Belasting, veroudering en conditie
    {
      id: 'eng.transformers.ageing',
      gist: 'Warmte laat het papier verouderen: boven een hotspot van 98 °C verdubbelt het tempo ruwweg per 6 °C, dus kijk naar het hele belastingprofiel.',
      title: 'Belasting, temperatuur en veroudering',
      pre: [
        {
          q: 'Wat bepaalt vooral hoe snel een transformator veroudert?',
          options: ['Het aantal schakelhandelingen dat hij maakte', 'Zijn leeftijd in kalenderjaren', 'De temperatuur van de papierisolatie', 'Het aantal jaren sinds het laatste onderhoud'],
          answer: 'De temperatuur van de papierisolatie',
          why: 'Warmte breekt het cellulosepapier rond de wikkelingen af; heter betekent sneller verouderen.',
        },
      ],
      parts: [
        {
          id: 'paper',
          title: 'Papier, warmte en de hotspot',
          teach: [
            'In een transformator zijn de wikkelingen omwikkeld met papier dat in olie gedrenkt is. Dat papier is de isolatie (insulation), de laag die de stroom in het koper houdt. Warmte breekt het langzaam af, en je kunt het niet vervangen zonder de wikkelingen opnieuw te maken.\n\nDe hotspottemperatuur, de temperatuur op het heetste punt van de wikkeling, bepaalt het tempo. Standaardpapier is ontworpen voor een hotspot van 98 °C. Als vuistregel uit IEC 60076-7 verdubbelt elke 6 °C daarboven ruwweg de verouderingssnelheid (zoals in Betrouwbaarheid en assetstrategie).',
          ],
          ask: ['r0'],
        },
        {
          id: 'inertia',
          title: 'Thermische traagheid en het belastingprofiel',
          teach: [
            'Daarom kan een koel draaiende transformator 40 tot 60 jaar meegaan, terwijl een die jarenlang te warm draait tientallen jaren kan verliezen.\n\nThermische traagheid helpt: olie en staal warmen langzaam op, met een tijdconstante van zo’n drie uur. Een avondpiek van een uur op 120% doet dus weinig kwaad, weken op 120% heel veel. Engineers kijken daarom naar het belastingprofiel, de belasting uur voor uur over een dag en een jaar, niet alleen naar de piek.',
          ],
          ask: ['r2'],
        },
        {
          id: 'profile',
          title: 'Nieuwe belasting, warmere stations',
          teach: [
            'Warmtepompen, elektrische auto’s en zonnepanelen veranderen dat profiel. Veel netstations draaien nu warmer en langer dan waar ze voor ontworpen zijn: op winteravonden en op zonnige zomermiddagen.\n\nExperts zijn het oneens over hoe ver je ze kunt belasten. Sommige netbeheerders accepteren regelmatige overbelasting om tijd te kopen tot het net verzwaard is; anderen waarschuwen dat dit de restlevensduur van duizenden transformatoren tegelijk opeet, zodat de storingen later in een golf komen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oil',
          title: 'De olie als gezondheidscheck',
          teach: [
            'Bij grote transformatoren in onderstations is de olie een gezondheidscheck. Gas-in-olie-analyse, DGA (dissolved gas analysis), meet de gassen die in een oliemonster zijn opgelost.\n\nWaterstof wijst op partiële ontlading: kleine vonkjes in de isolatie die er nog niet doorheen slaan. Acetyleen wijst op vlambogen (arcing), etheen op oververhitting, en koolmonoxide op papier dat afbreekt. De trend in de tijd zegt meer dan één waarde. Grote transformatoren hebben vaak een online DGA-monitor die om de paar uur meet.',
          ],
          example: {
            kind: 'worked',
            text: 'Een 150/10 kV-transformator van 40 MVA laat in de oliemonsters per kwartaal een stijgend acetyleengehalte zien: van 0 naar 3 naar 9 ppm (deeltjes per miljoen) in een jaar. Acetyleen betekent vlambogen binnenin.\n\nDe assetmanager laat maandelijks bemonsteren, plaatst een online monitor en laat de regelschakelaar inspecteren: die schakelt onder belasting, en een lek van zijn eigen oliecompartiment naar de hoofdtank is een bekende bron. Het eerstvolgende onderhoudsvenster wordt binnen zes weken gepland. Zonder DGA was het eerste signaal misschien een storing geweest die het hele onderstation platlegt.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'sealed',
          title: 'Gesloten units en wat je vraagt',
          teach: [
            'Netstationtransformatoren zijn anders: er zijn er tienduizenden, meestal hermetisch gesloten (luchtdicht dicht, zonder makkelijke plek om olie af te tappen), dus ze worden zelden bemonsterd. Netbeheerders bepalen wat vervangen moet worden aan de hand van leeftijd, gemeten belasting en storingsdata. Slimme meters en netstationmonitoring geven nu veel betere belastingdata dan een paar jaar geleden.\n\nTypische fout: een vervangingslijst alleen op leeftijd. Een scherpe vraag: “Hoeveel uur per jaar draaide deze transformator boven zijn vermogen?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De DGA laat acetyleen oplopen. Dat zijn vlambogen; we moeten erin voordat hij het begeeft.”',
      recall: [
        {
          q: 'Een transformator draait 12 °C boven de ontwerp-hotspottemperatuur. Hoeveel keer sneller veroudert hij volgens de vuistregel dat elke 6 °C de verouderingssnelheid verdubbelt?',
          number: 4,
          tolerance: 0.2,
          unit: '×',
          hint: 'Tel hoeveel stappen van 6 °C de temperatuur steeg; elke stap verdubbelt de verouderingssnelheid.',
          why: '12 / 6 = 2 verdubbelingen: 2 × 2 = 4 keer zo snel.',
        },
        {
          q: 'Welk gas in de DGA wijst op vlambogen?',
          options: ['Kooldioxide', 'Zuurstof', 'Stikstof', 'Acetyleen'],
          answer: 'Acetyleen',
          why: 'Acetyleen ontstaat bij de zeer hoge temperaturen van een vlamboog.',
        },
        {
          q: 'Waarom is een piek van een uur op 120% meestal minder schadelijk dan weken op 120%?',
          options: ['De olie koelt sneller bij korte pieken', 'Een transformator warmt langzaam op, over uren', 'Pieken vallen vooral ’s nachts, als het koel is', 'De aftakschakelaar vangt de extra stroom op'],
          answer: 'Een transformator warmt langzaam op, over uren',
          why: 'Door zijn thermische traagheid haalt een korte piek de volle temperatuur niet.',
        },
        {
          q: 'Waarom worden netstationtransformatoren zelden op olie bemonsterd?',
          options: ['Hun olie veroudert niet, dus bemonsteren hoeft niet', 'Bemonsteren is verboden door de toezichthouder', 'Er zijn er tienduizenden, meestal hermetisch dicht', 'Het zijn droge transformatoren zonder olie'],
          answer: 'Er zijn er tienduizenden, meestal hermetisch dicht',
          why: 'Netbeheerders gebruiken daar leeftijd, belasting en storingsdata.',
        },
        {
          q: 'Welke van deze dingen laten een netstation warmer en langer draaien dan waarvoor het ontworpen is? Kies alles wat past.',
          kind: 'all',
          options: ['Warmtepompen op koude winteravonden', 'Zonnepanelen die terugleveren op zonnige zomermiddagen', 'Elektrische auto’s die ’s avonds laden', 'Het langzaam opwarmen van de olie en het staal', 'Een grotere transformator die in het netstation geplaatst wordt'],
          answers: ['Warmtepompen op koude winteravonden', 'Zonnepanelen die terugleveren op zonnige zomermiddagen', 'Elektrische auto’s die ’s avonds laden'],
          why: 'Warmtepompen, zonnepanelen en elektrische auto’s veranderen het belastingprofiel, dus stations draaien warmer en langer op winteravonden en zonnige zomermiddagen. Het langzaam opwarmen van de olie helpt juist, en een grotere transformator draait koeler, niet warmer.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Isolatiepapier', 'Cellulose om de wikkelingen die door warmte langzaam afbreekt'],
            ['Hotspottemperatuur', 'De temperatuur op het heetste punt van de wikkeling'],
            ['Thermische traagheid', 'Olie en staal warmen langzaam op, in uren'],
            ['Belastingprofiel', 'De belasting uur voor uur over een dag en een jaar'],
          ],
          why: 'Het papier is het deel dat veroudert, en de hotspot bepaalt het tempo. Thermische traagheid verklaart waarom een korte piek weinig schade doet, en het belastingprofiel is waar engineers naar kijken in plaats van alleen naar de piek.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder wil 30.000 gesloten netstationtransformatoren op vervanging rangschikken. Olie bemonsteren is niet praktisch. Wat is de beste basis voor de ranglijst?',
          kind: 'best',
          options: ['Leeftijd, de uren boven het vermogen uit gemeten belasting en storingsdata van hetzelfde type', 'De leeftijd van de transformator, want de oudste faalt het eerst', 'De kleur van de olie in het kijkglas', 'Het jaar waarin het station voor het laatst geverfd is'],
          answer: 'Leeftijd, de uren boven het vermogen uit gemeten belasting en storingsdata van hetzelfde type',
          close: 'De leeftijd van de transformator, want de oudste faalt het eerst',
          why: 'Gesloten units worden zelden bemonsterd, dus netbeheerders beslissen op leeftijd, gemeten belasting en storingsdata. Leeftijd alleen is de typische fout: ze negeert hoe heet de transformator echt gedraaid heeft.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het vervangen van netstationtransformatoren. Het plan is alles ouder dan 45 jaar te vervangen. Een engineer zegt: “Sommige van 30 jaar zijn er slechter aan toe.”',
        ask: 'Wat vraag je?',
        model: 'Welke data hebben we per transformator naast de leeftijd: belastingmetingen, hoe vaak hij boven zijn vermogen draaide, storingshistorie? Veroudering hangt af van temperatuur, dus een zwaar belaste van 30 jaar kan dichter bij het einde zitten dan een licht belaste van 45. Kunnen we de lijst rangschikken op belasting en conditie, niet alleen op leeftijd?',
        rubric: [
          'Zet vraagtekens bij leeftijd als enige criterium',
          'Koppelt veroudering aan belasting en temperatuur',
          'Stelt voor te rangschikken op belasting- en conditiedata',
        ],
      },
      sayIt: 'Leg een assetmanager uit een andere sector in 60 seconden uit waardoor een transformator veroudert en hoe je dat kunt zien.',
      terms: [
        { term: 'Hotspottemperatuur', def: 'Temperatuur op het heetste punt van de wikkeling, die de verouderingssnelheid bepaalt; ontwerpwaarde 98 °C voor standaardpapier.' },
        { term: 'Thermische traagheid', def: 'Een transformator warmt langzaam op en koelt langzaam af, over uren, dus korte pieken doen weinig kwaad.' },
        { term: 'Belastingprofiel', def: 'Het vermogen door de tijd, meestal per kwartier, met basislast en pieken.' },
        { term: 'DGA', def: 'Gas-in-olie-analyse: gassen in de olie die interne fouten verraden.' },
        { term: 'Partiële ontlading', def: 'Kleine vonkjes in isolatie die er nog niet doorheen slaan; een vroeg teken van schade.' },
      ],
    },
    {
      id: 'eng.transformers.loading',
      gist: 'Boven het typeplaatvermogen belasten kan binnen de grenzen van IEC 60076-7, als je temperatuur en levensduurverbruik bijhoudt; de koele nacht betaalt de hete avond.',
      title: 'Hoe ver kun je een transformator belasten?',
      pre: [
        {
          q: 'Een transformator draait op een koude avond twee uur op 120% van zijn vermogen en de rest van de dag op 60%. Wat zegt de IEC-belastingsgids daarover?',
          options: ['Dat kan prima, als de hotspot binnen de grenzen blijft', 'Nee: 100% van het vermogen is een harde grens, ook kortstondig', 'Dat mag, zolang de olie maar vers is', 'Dat mogen transformatoren jonger dan tien jaar'],
          answer: 'Dat kan prima, als de hotspot binnen de grenzen blijft',
          why: 'IEC 60076-7 staat belasting boven het vermogen toe zolang hotspot, topolie en dagelijkse veroudering binnen de grenzen blijven. Een koude avond helpt.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Vermogen en de belastingsgids',
          teach: [
            'Het vermogen op het typeplaatje is een continue belasting bij een referentietemperatuur van de omgeving, voor IEC-transformatoren gemiddeld 20 °C, waarbij de hotspot 98 °C haalt. Echte belasting is nooit continu: ze volgt het belastingprofiel, en de lucht is vaak kouder.\n\nDe belastingsgids (loading guide), IEC 60076-7, laat je boven het vermogen gaan zolang je temperatuur en veroudering bijhoudt. Een koude winteravond is het makkelijke geval: koude lucht koelt goed, precies als de warmtepomppiek komt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'rate',
          title: 'De relatieve verouderingssnelheid',
          teach: [
            'De gids werkt met de relatieve verouderingssnelheid (relative ageing rate): 1 bij een hotspot van 98 °C, verdubbeld per 6 °C warmer en gehalveerd per 6 °C kouder. Tel snelheid × uren op over een dag en je krijgt het levensduurverbruik (loss of life) in “normale uren”.\n\nEen dag met een hete avond en een lange koele nacht kan minder dan 24 normale uren verbruiken: de hete avond wordt betaald door de koele nacht. Een dag die lang heet blijft, verbruikt meer dan 24.',
          ],
          example: {
            kind: 'worked',
            text: 'Een station van 400 kVA voedt een straat waar warmtepompen zijn gekomen. De monitoring laat op koude avonden 4 uur per dag een hotspot van 110 °C zien en 20 uur rond 80 °C.\n\nBij 110 °C veroudert de transformator ongeveer vier keer zo snel als bij 98 °C; bij 80 °C ongeveer een achtste. Samen is dat zo’n 18 normale uren levensduur voor die dag, onder de 24. De hotspot blijft onder 120 °C, dus de planner laat de transformator staan en zet het station op de lijst voor een transformator van 630 kVA over twee jaar.',
          },
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Grenzen naast veroudering',
          teach: [
            'Er zijn grenzen naast veroudering. Voor distributietransformatoren geeft de gids bij normale cyclische belasting (normal cyclic loading) hoogstens 1,5 keer de nominale stroom, een hotspot van 120 °C en een topolietemperatuur (top-oil temperature), de temperatuur van de olie bovenin de tank, van 105 °C. Bij noodbelasting (emergency loading), na een storing elders, mag het tijdelijk tot 1,8 keer de nominale stroom en een hotspot van 140 °C.\n\nBoven zo’n 140 °C kunnen er gasbellen ontstaan in papier en olie, die meteen een doorslag kunnen geven.',
          ],
          ask: ['r1', 'r3', 'r4'],
        },
        {
          id: 'data',
          title: 'De data die je nodig hebt',
          teach: [
            'Daarvoor heb je data nodig: de belasting per kwartier, de omgevingstemperatuur, liefst de topolietemperatuur. Netstationmonitoring en slimme meters leveren dat nu voor veel netstations. Een thermisch model, zoals in de figuur bij Hoe een transformator werkt, rekent belasting om naar hotspot en veroudering.\n\nExperts zijn het oneens over marges: hoe zeker zijn we van de gemeten belasting, van de koeling van een kiosk in een hete zomer, van de echte staat van 40 jaar oud papier?',
          ],
          ask: ['r6'],
        },
        {
          id: 'traps',
          title: 'Typische fouten',
          teach: [
            'Typische fouten: een station alleen op zijn piek beoordelen; het vermogen bij 20 °C gebruiken op een zomerdag van 32 °C in een kiosk in de zon; vergeten dat een lange zonnepiek in warme lucht zwaarder is dan een korte winterpiek.\n\nEen scherpe vraag: “Hoeveel uur zat de hotspot vorig jaar boven 98 °C, en hoeveel levensduur kostte dat?”',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij piekt op 115%, maar alleen drie uur op koude avonden. Qua veroudering prima; let op bij een hittegolf.”',
      recall: [
        {
          q: 'Een transformator draait een paar uur per dag op een hotspot ruim boven 98 °C en de rest van de dag ruim eronder. Hoe beoordeel je die dag?',
          options: ['Tel per periode de verouderingssnelheid maal de uren op en vergelijk het totaal met 24 normale uren', 'Neem de hoogste hotspot van de dag en gebruik de verouderingssnelheid daarvan voor de hele dag', 'Neem het gemiddelde van de twee temperaturen en negeer de uren', 'Lees de topolietemperatuur om twaalf uur af en gebruik die voor de dag'],
          answer: 'Tel per periode de verouderingssnelheid maal de uren op en vergelijk het totaal met 24 normale uren',
          hint: 'Elke periode telt voor zijn eigen uren.',
          why: 'De gids telt snelheid × uren per periode op. Een korte hete periode kan betaald worden door een lange koele, dus het dagtotaal kan onder of boven 24 normale uren uitkomen.',
        },
        {
          q: 'Wat is in IEC 60076-7 de hotspotgrens bij normale cyclische belasting van een distributietransformator?',
          options: ['98 °C', '110 °C', '120 °C', '140 °C'],
          answer: '120 °C',
          why: '98 °C is de ontwerpwaarde bij nominale belasting; 120 °C is de grens bij normale cyclische belasting; 140 °C geldt bij noodbelasting.',
        },
        {
          q: 'Waarom is een lange zonnepiek op een hete zomermiddag vaak zwaarder voor een station dan een korte winterpiek van dezelfde grootte?',
          options: ['Zonnestroom is gelijkstroom, die de wikkelingen meer verwarmt', 'Warme lucht, en een piek lang genoeg om de olie op te warmen', 'De aftakschakelaar staat ’s zomers in een heel andere stand', 'Zomerlucht bevat meer vocht, wat de isolatie sneller aantast'],
          answer: 'Warme lucht, en een piek lang genoeg om de olie op te warmen',
          why: 'Warme lucht koelt slechter, en een piek van uren laat de olie op volle temperatuur komen; een korte winterpiek in koude lucht niet.',
        },
        {
          q: 'Wat kan er gebeuren boven een hotspot van zo’n 140 °C, ook kortstondig?',
          options: ['Er ontstaan gasbellen die een doorslag kunnen geven', 'De aftakschakelaar blokkeert vast in zijn huidige stand', 'De nullastverliezen stijgen blijvend', 'De olie wordt stroperig en stroomt niet meer naar de ribben'],
          answer: 'Er ontstaan gasbellen die een doorslag kunnen geven',
          why: 'Bij die temperaturen kan vocht in het papier gasbellen vormen, die de isolatie meteen verzwakken.',
        },
        {
          q: 'Koppel elke waarde uit de belastingsgids aan wat ze betekent.',
          kind: 'match',
          pairs: [
            ['Hotspot 98 °C', 'Ontwerpwaarde bij nominale belasting, verouderingssnelheid 1'],
            ['Hotspot 120 °C', 'Grens bij normale cyclische belasting'],
            ['1,8 keer de nominale stroom', 'Bovengrens bij noodbelasting'],
            ['Hotspot 140 °C', 'Er kunnen gasbellen ontstaan die een doorslag geven'],
          ],
          why: '98 °C is het ontwerppunt, 120 °C de normale grens voor distributietransformatoren, 1,8 keer de nominale stroom het plafond bij noodbelasting, en rond 140 °C kunnen bellen in papier en olie meteen een doorslag geven.',
        },
        {
          q: 'Welke uitspraken over het vermogen en de belasting van een transformator kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Het vermogen op het typeplaatje is een continue belasting bij een referentietemperatuur', 'Een koude winteravond is het makkelijke geval om boven het vermogen te belasten', 'Een belasting boven het vermogen maakt de transformator meteen kapot', 'De belastingsgids laat je boven het vermogen gaan zolang je temperatuur en veroudering bijhoudt', 'In het vermogen zit de extra warmte van een lange zomerpiek al verwerkt'],
          answers: ['Het vermogen op het typeplaatje is een continue belasting bij een referentietemperatuur', 'Een koude winteravond is het makkelijke geval om boven het vermogen te belasten', 'De belastingsgids laat je boven het vermogen gaan zolang je temperatuur en veroudering bijhoudt'],
          why: 'Het vermogen is een continue belasting bij een referentietemperatuur; echte belasting is meestal lager en de lucht vaak kouder. De gids staat toe daarboven te gaan zolang je temperatuur en veroudering bijhoudt, dus overbelasting is geen plotselinge storing.',
        },
        {
          q: 'Welke data heb je nodig om een belastingprofiel om te rekenen naar hotspot en veroudering?',
          options: ['De belasting per kwartier en de omgevingstemperatuur, liefst ook de topolietemperatuur', 'De aanschafprijs en het bouwjaar van de transformator', 'Het aantal klanten op het station en hun hoofdzekeringen', 'De schakelgroep en de kortsluitspanning op het typeplaatje'],
          answer: 'De belasting per kwartier en de omgevingstemperatuur, liefst ook de topolietemperatuur',
          why: 'Een thermisch model heeft de belasting per kwartier, de omgevingstemperatuur en liefst de topolietemperatuur nodig. Netstationmonitoring en slimme meters leveren dat nu voor veel stations.',
        },
      ],
      practice: [
        {
          q: 'Een planner wil een station van 400 kVA dat op koude avonden 125% piekt meteen vervangen. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Hoe oud is de transformator, en wanneer is hij voor het laatst geïnspecteerd?', 'Welke transformator van 630 kVA is het snelst leverbaar?', 'Mag de aftakschakelaar een stap hoger, zodat de stroom daalt?', 'Hoe lang duurt die piek, en wat doet de hotspot dan, gemeten over een heel jaar?'],
          answer: 'Hoe lang duurt die piek, en wat doet de hotspot dan, gemeten over een heel jaar?',
          close: 'Hoe oud is de transformator, en wanneer is hij voor het laatst geïnspecteerd?',
          why: 'Een korte piek op een koude avond kan de belastingsgids prima doorstaan; het gaat om hoe lang hij duurt en wat de hotspot en de veroudering doen. De leeftijd telt mee, maar zegt niet of deze piek kwaad doet. Een aftakstap verandert de spanning, niet de belasting.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een planner zegt dat 300 netstations in een regio “overbelast” zijn omdat hun winterpiek boven 100% van het vermogen komt, en wil ze binnen drie jaar allemaal vervangen.',
        ask: 'Wat vraag je?',
        model: 'Overbelast volgens welke maat? Een piek boven 100% gedurende een paar koude uren kan binnen de belastingsgids vallen. Kunnen we per station uit de monitoringdata en de buitentemperatuur de uren met een hotspot boven 98 °C, het dagelijkse levensduurverbruik en de hoogste hotspot berekenen? Dan vervangen we eerst de stations die echt snel verouderen of de grenzen raken, en houden we de rest in de gaten.',
        rubric: [
          'Zet vraagtekens bij een piek boven 100% als enige criterium',
          'Vraagt om hotspot-uren en levensduurverbruik uit echte data',
          'Stelt voor te rangschikken op veroudering en grenzen, niet op piek',
        ],
      },
      sayIt: 'Leg een manager in 60 seconden uit waarom een transformator op 115% niet altijd overbelast is.',
      terms: [
        { term: 'Relatieve verouderingssnelheid', def: 'Verouderingstempo vergeleken met een hotspot van 98 °C: daar 1, verdubbeld per 6 °C warmer.' },
        { term: 'Levensduurverbruik', def: 'De veroudering in een periode, in normale uren: de som van verouderingssnelheid × uren.' },
        { term: 'Normale cyclische belasting', def: 'Een dagelijkse belastingcyclus die boven het vermogen mag komen zolang dagelijkse veroudering en grenzen (hotspot 120 °C) gehaald worden.' },
        { term: 'Noodbelasting', def: 'Belasting boven de normale grenzen na een storing elders, tijdelijk, met snellere veroudering op de koop toe.' },
        { term: 'Topolietemperatuur', def: 'Temperatuur van de olie bovenin de tank; makkelijker te meten dan de hotspot.' },
      ],
    },
    {
      id: 'eng.transformers.dga',
      gist: 'Sleutelgassen wijzen op bepaalde soorten fout, maar één waarde zegt weinig: kijk naar niveaus, verhoudingen en toenamesnelheid.',
      title: 'De olie lezen: DGA en papiertests',
      pre: [
        {
          q: 'Een oliemonster van een onderstationtransformator van 40 MVA laat stijgend etheen zien, weinig acetyleen en iets meer koolmonoxide dan vorig jaar. Wat is het meest waarschijnlijke verhaal?',
          options: ['Vlambogen in het eigen compartiment van de regelschakelaar', 'Partiële ontlading door vocht in de olie', 'Een normaal monster: gassen zeggen verder niets', 'Oververhitting, mogelijk met papier erbij'],
          answer: 'Oververhitting, mogelijk met papier erbij',
          why: 'Etheen wijst op oververhitting, koolmonoxide op papier; weinig acetyleen pleit tegen vlambogen.',
        },
      ],
      parts: [
        {
          id: 'gases',
          title: 'Sleutelgassen en drie controles',
          teach: [
            'De verouderingsles noemde de gassen al. Een sleutelgas (key gas) is het gas dat op één soort fout wijst: waterstof op partiële ontlading, methaan en ethaan op oververhitting bij lage temperatuur, etheen op hetere oververhitting, acetyleen op vlambogen, koolmonoxide en kooldioxide op verhit papier.\n\nEén waarde zegt weinig. IEC 60599 en IEEE C57.104 kijken naar drie dingen: niveaus tegenover typische waarden voor dat type transformator, verhoudingen tussen gassen, en de toenamesnelheid (rate of change), hoe snel een gas groeit tussen monsters.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duval',
          title: 'De Duvaldriehoek',
          teach: [
            'De Duvaldriehoek (Duval triangle) is de bekendste verhoudingsmethode. Neem methaan, etheen en acetyleen, druk elk uit als deel van hun som, en zet het punt in een driehoek met zones: PD (partiële ontlading), D1 en D2 (vlambogen met lage en hoge energie), T1, T2 en T3 (oververhitting onder 300 °C, 300 tot 700 °C, boven 700 °C) en DT (een mengvorm).\n\nVoorbeeld: 300, 190 en 10 ppm geven 60%, 38% en 2%: weinig acetyleen, een middelgroot aandeel etheen: zone T2, oververhitting van 300 tot 700 °C.',
          ],
          ask: ['r0'],
        },
        {
          id: 'paper',
          title: 'Furanen en het papier',
          teach: [
            'Over het papier vertelt de olie minder, en papier kun je niet bemonsteren zonder de transformator te openen. Furaananalyse (furan analysis) meet furanen, stoffen die alleen ontstaan als papier afbreekt. Ze hangen samen met de polymerisatiegraad (degree of polymerisation, DP), de lengte van de cellulose­ketens: zo’n 1.000 tot 1.200 voor nieuw papier, rond 200 tegen het einde, als het papier bros wordt en kan scheuren onder de krachten van een kortsluiting.\n\nVocht in het papier versnelt de veroudering een paar keer en verlaagt de doorslagsterkte.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'practice',
          title: 'Bemonsteren in de praktijk',
          teach: [
            'In de praktijk worden grote transformatoren een of twee keer per jaar bemonsterd, met online monitors op kritieke exemplaren. Het labrapport geeft niveaus; de assetengineer leest trends samen met de historie, de belasting en recente gebeurtenissen, zoals een kortsluiting vlakbij of onderhoud aan de regelschakelaar.\n\nEen bekende valkuil: een regelschakelaar waarvan de eigen olie naar de hoofdtank lekt, zodat normale schakelgassen op een interne vlamboog lijken. Olieanalyse voor tandwielkasten en hydrauliek staat in Onderhoud.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'debate',
          title: 'Grenswaarden en scherpe vragen',
          teach: [
            'Experts zijn het oneens over grenswaarden: de IEEE- en IEC-waarden zijn algemeen, en netbeheerders met grote bestanden zetten hun eigen grenzen uit statistiek. Een ander debat: wanneer rechtvaardigt een stijgend gas het uit bedrijf nemen van een 150/10 kV-transformator, met al het schakelwerk en risico dat dat meebrengt?\n\nEen scherpe vraag: “Is dit een hoog niveau of een snelle stijging? Wat veranderde er tussen de laatste twee monsters?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een 150/20 kV-transformator van 63 MVA, 35 jaar oud. De laatste twee monsters, zes maanden uit elkaar: methaan 80 → 120 ppm, etheen 150 → 260 ppm, acetyleen 15 → 20 ppm, koolmonoxide 400 → 450 ppm. De belasting was normaal. Furanen zijn gematigd, passend bij een DP van zo’n 500. In de Duvaldriehoek is het laatste monster 30% methaan, 65% etheen en 5% acetyleen.',
            ask: 'Op welk soort fout wijst de driehoek, hoe dringend is het, en wat doe je nu?',
            reveal: 'Vooral etheen en weinig acetyleen: de hete thermische zone T3, waarschijnlijk een slecht contact, een hete verbinding of circulerende stroom in de kern, geen vlamboog. Etheen groeide van 150 naar 260 ppm in zes maanden: een echte trend.\n\nKoolmonoxide bewoog nauwelijks, dus het papier doet nog niet duidelijk mee. Volgende stappen: maandelijks bemonsteren of een online monitor plaatsen, verbindingen en doorvoeringen (bushings) met thermografie controleren, een inspectie plannen in het volgende onderhoudsvenster, en noodbelasting intussen beperken.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is T3 in de driehoek: heet metaal, geen vlamboog. Etheen zeventig procent omhoog in zes maanden, dus we bemonsteren nu maandelijks.”',
      recall: [
        {
          q: 'Een punt in de Duvaldriehoek heeft methaan 30%, etheen 65% en acetyleen 5% van hun som. Welke foutzone is dat?',
          options: ['Partiële ontlading, zone PD', 'Vlambogen met hoge energie, zone D2', 'Oververhitting boven 700 °C, zone T3', 'Oververhitting bij lage temperatuur, zone T1'],
          answer: 'Oververhitting boven 700 °C, zone T3',
          why: 'Vooral etheen met weinig acetyleen is de zone van hete thermische fouten, T3; bij vlambogen zou het aandeel acetyleen groot zijn.',
        },
        {
          q: 'Acetyleen in de olie van een transformator stijgt in twee maanden van 2 naar 8 ppm. Hoe beoordeel je dat?',
          options: ['Als een snelle stijging voor acetyleen, reden om in actie te komen ook al is het niveau nog laag', 'Als normaal, want 8 ppm ligt onder het alarmniveau', 'Als een bemonsteringsfout, want niveaus kunnen niet zo snel stijgen', 'Als verouderend papier, want acetyleen komt van cellulose'],
          answer: 'Als een snelle stijging voor acetyleen, reden om in actie te komen ook al is het niveau nog laag',
          hint: 'Denk aan hoe snel het stijgt, niet alleen hoe hoog het is.',
          why: 'De toenamesnelheid telt net zo zwaar als het niveau: een verviervoudiging in twee maanden laat een actieve fout zien, en acetyleen wijst op vlambogen.',
        },
        {
          q: 'Bij een transformator van 35 jaar wil de beheerder de restlevensduur schatten uit een olieanalyse. Wat vertelt de furaanuitkomst hem?',
          options: ['Hoe ver het papier is afgebroken', 'Of de regelschakelaar op dit moment vlambogen maakt', 'Hoeveel water de olie nog kan opnemen', 'Het brandpunt van de olie in de tank'],
          answer: 'Hoe ver het papier is afgebroken',
          why: 'Furanen ontstaan alleen als cellulose afbreekt, dus ze zijn een venster op het papier en zijn DP.',
        },
        {
          q: 'Waarom is de trend tussen monsters vaak belangrijker dan één hoge waarde?',
          options: ['Labs verwisselen vaak monsters van verschillende transformatoren', 'Gasniveaus dalen vanzelf na het bemonsteren', 'Een snelle stijging wijst op een fout die nu actief is', 'IEC 60599 verbiedt het gebruik van één monster'],
          answer: 'Een snelle stijging wijst op een fout die nu actief is',
          why: 'Normale niveaus verschillen per transformator en type; een snelle stijging laat een proces zien dat nu gaande is.',
        },
        {
          q: 'Koppel elk gas in de olie aan waar het op wijst.',
          kind: 'match',
          pairs: [
            ['Waterstof', 'Partiële ontlading, kleine vonkjes in de isolatie'],
            ['Methaan en ethaan', 'Oververhitting bij lage temperatuur'],
            ['Etheen', 'Oververhitting bij hogere temperatuur'],
            ['Koolmonoxide en kooldioxide', 'Verhit papier'],
          ],
          why: 'Elk sleutelgas wijst op één soort fout, dus de mix van gassen vertelt wat er gebeurt. Acetyleen, voor vlambogen, maakt de set compleet.',
        },
        {
          q: 'Zet de stappen op volgorde voor een transformator waarvan het gasniveau stijgt.',
          kind: 'order',
          items: [
            'Vergelijk de niveaus met typische waarden en de trend tussen monsters',
            'Zet de gasaandelen in de Duvaldriehoek om het type fout te zien',
            'Controleer recente gebeurtenissen, zoals een kortsluiting vlakbij of onderhoud aan de regelschakelaar',
            'Beslis over maandelijks bemonsteren, een online monitor of een inspectie',
          ],
          why: 'Eén waarde zegt weinig: je leest eerst niveaus en trend, dan het type fout, dan de historie die het kan verklaren, en pas daarna beslis je wat je doet.',
        },
      ],
      practice: [
        {
          q: 'Een transformator van 40 jaar heeft schone gaswaarden, maar de furaananalyse wijst op een DP van zo’n 250. Wat is de beste conclusie voor de beheerder?',
          kind: 'best',
          options: ['Blijf jaarlijks bemonsteren: zonder stijgende gassen is er nog niets aan de hand', 'Het papier is bijna op: plan vervanging en beperk zware belasting, want een kortsluiting kan het brosse papier laten scheuren', 'Droog de olie, dan herstelt het papier zich vanzelf', 'Vertrouw op de Duvaldriehoek, want furanen zeggen weinig over de restlevensduur'],
          answer: 'Het papier is bijna op: plan vervanging en beperk zware belasting, want een kortsluiting kan het brosse papier laten scheuren',
          close: 'Blijf jaarlijks bemonsteren: zonder stijgende gassen is er nog niets aan de hand',
          why: 'Een DP rond 250 ligt dicht bij het einde, rond 200, waar papier bros wordt. Gassen zeggen iets over actieve fouten, niet over hoe ver het papier is afgebroken. Olie drogen remt de veroudering, maar maakt de ketens in het papier niet weer lang.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Het lab markeert een 150/10 kV-transformator als “actie vereist” omdat waterstof boven de typische waarde zit. De assetengineer wil volgende week een spoeduitschakeling; de bedrijfsvoering zegt dat 20.000 klanten dan twee dagen op één voeding zitten.',
        ask: 'Wat vraag je voordat er besloten wordt?',
        model: 'Is waterstof hoog, of stijgt het? Wat laten eerdere monsters en de andere gassen zien: waterstof alleen, met weinig anders, wijst op partiële ontlading of zelfs op gasvorming door de olie zelf (stray gassing), niet op een dringende vlamboog. Kunnen we nu een tweede monster nemen, op een lek van de regelschakelaar controleren en een online monitor plaatsen? Stijgt het snel, dan plannen we de uitschakeling; is het stabiel, dan wachten we op een gepland venster met minder risico.',
        rubric: [
          'Vraagt naar de trend en de andere gassen, niet één niveau',
          'Denkt aan verklaringen als stray gassing of een lekkende regelschakelaar',
          'Weegt het risico van uitschakelen af tegen het conditierisico, met een snel tweede monster',
        ],
      },
      sayIt: 'Leg een manager bedrijfsvoering in 60 seconden uit wat DGA wel en niet vertelt over een transformator.',
      terms: [
        { term: 'Sleutelgas', def: 'Het gas dat op één soort interne fout wijst, zoals acetyleen op vlambogen.' },
        { term: 'Toenamesnelheid', def: 'Hoe snel een gas groeit tussen monsters, in ppm per maand of jaar; zegt vaak meer dan het niveau.' },
        { term: 'Duvaldriehoek', def: 'Diagnosemethode die de aandelen methaan, etheen en acetyleen in een driehoek met foutzones zet.' },
        { term: 'Furaananalyse', def: 'Olietest op stoffen die alleen ontstaan als papier afbreekt; een venster op de staat van het papier.' },
        { term: 'Polymerisatiegraad', def: 'DP: de lengte van de celluloseketens in papier; zo’n 1.000 tot 1.200 nieuw, rond 200 aan het einde van de levensduur.' },
      ],
    },
    {
      id: 'eng.transformers.health',
      gist: 'Een health index zegt welke transformatoren waarschijnlijk het eerst falen, maar zonder kalibratie is hij een mening met decimalen.',
      title: 'Het hele bestand: health index en vervangingskeuzes',
      pre: [
        {
          q: 'Een netbeheerder heeft 12.000 distributietransformatoren en registreert zo’n 60 storingen per jaar. Wat is de faalkans per transformator per jaar?',
          options: ['0,05%', '5%', '0,5%', '20%'],
          answer: '0,5%',
          why: '60 / 12.000 = 0,005, dus 0,5% per jaar.',
        },
      ],
      parts: [
        {
          id: 'index',
          title: 'Wat een health index doet',
          teach: [
            'Bij een bestand van duizenden netstationtransformatoren kan niemand elke transformator testen. Een health index, de score uit Betrouwbaarheid en assetstrategie, combineert wat je wel weet: leeftijd, gemeten belasting en levensduurverbruik, type en fabrikant, inspectiebevindingen zoals lekkage en roest, en de storingshistorie van hetzelfde type.\n\nHij beantwoordt één vraag: welke transformatoren falen waarschijnlijk het eerst? Het gevolg, hoeveel klanten of welk ziekenhuis, is een aparte invoer; samen geven ze het risico (zie risico in euro’s in die module).',
          ],
          ask: ['r0'],
        },
        {
          id: 'score',
          title: 'Scoren en kalibreren',
          teach: [
            'Een eenvoudige index geeft elke invoer een score en een gewicht. Leeftijd 8 van 10, belasting 6 en conditie 3, gewogen met 40%, 30% en 30%, geven een score van zo’n 6.\n\nDat getal betekent niets tot je het kalibreert: kijk aan de hand van echte storingen of transformatoren met een hoge score echt vaker faalden. Kalibratie maakt van een score een faalkans per jaar. Zonder kalibratie is een index een mening met decimalen.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'methods',
          title: 'CNAIM, NTA 8120 en Nestor',
          teach: [
            'In Groot-Brittannië gebruiken alle distributienetbeheerders CNAIM, een gezamenlijke methode die de toezichthouder Ofgem vaststelt, om per asset gezondheid, faalkans en risico in geld te berekenen. Nederlandse netbeheerders hebben elk hun eigen methoden binnen hun assetmanagementsysteem onder NTA 8120, de Nederlandse norm voor assetmanagement van netbeheerders.\n\nDe Nederlandse storingsregistratie Nestor, die de netbeheerders samen bijhouden, geeft storingscijfers over het hele bestand om tegen te kalibreren.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'choices',
          title: 'Verder dan vervangen of laten staan',
          teach: [
            'De index stuurt keuzes die verder gaan dan vervangen of laten staan. Omwisselen (swap): een zwaar en een licht belaste transformator tussen twee stations verwisselen, zodat de oude een rustig leven krijgt. Opwaarderen bij verzwaring: waar een straat toch capaciteit nodig heeft, eerst de oudste vervangen. Reviseren (refurbishment), dus opknappen: olie drogen of regenereren, pakkingen (gaskets) vervangen.\n\nBij hermetische distributietransformatoren is reviseren zeldzaam; bij grote onderstationtransformatoren kan het jaren toevoegen.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'data',
          title: 'Discussies over data en fouten',
          teach: [
            'Experts zijn het oneens over data: veel transformatoren hebben geen belastingdata van vóór de slimme meter, inspecties staan in vrije tekst, en storingsoorzaken worden wisselend gecodeerd. Een gedetailleerde index op slechte data geeft schijnprecisie.\n\nTypische fout: een mooi dashboard dat op leeftijd rangschikt, met extra stappen. Een scherpe vraag: “Als we leeftijd uit de index halen, voorspelt de rangorde dan nog de storingen van vorig jaar?”',
          ],
          example: {
            kind: 'faded',
            text: 'Het budget laat dit jaar 150 vervangingen toe uit een bestand van 12.000. De index geeft 400 transformatoren met een score boven 7. Daarvan staan er 120 in straten die binnen drie jaar toch verzwaard moeten worden; 90 zijn licht belaste exemplaren van een type met een bekend pakkingprobleem; de rest is oud maar licht belast, met schone inspecties.',
            ask: 'Hoe vul je de 150 plekken, en wat controleer je eerst aan de index?',
            reveal: 'Eerst de kalibratie: faalden transformatoren boven 7 de afgelopen vijf jaar echt vaker? Zo ja, begin met de 120 in verzwaringsstraten, vervangen door grotere, zodat capaciteit en conditie in één keer opgelost zijn. De 90 met het pakkingprobleem vragen misschien een goedkopere oplossing: een pakkingcampagne, geen nieuwe transformatoren.\n\nDan blijven 30 plekken over voor de oude transformatoren met het hoogste risico, gerangschikt op gevolg, zoals die voor zorginstellingen. De oude, licht belaste, schone kunnen wachten: leeftijd alleen is zwak bewijs.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “De index zegt: vervang er 400. De helft is gewoon oud. Laat me de oude zien die heet draaien en een historie hebben.”',
      recall: [
        {
          q: 'Hoe achterhaal je of een health index meer toevoegt dan alleen de ouderdom?',
          options: ['Leeftijd weglaten en kijken of de ranglijst de storingen van vorig jaar nog voorspelt', 'Meer invoer toevoegen tot de scores gelijkmatig over de schaal verdeeld zijn', 'De fabrikant vragen de score van de transformatoren in het park te bevestigen', 'Nagaan of de gewichten van de invoer in het rekenblad samen 100% zijn'],
          answer: 'Leeftijd weglaten en kijken of de ranglijst de storingen van vorig jaar nog voorspelt',
          why: 'Een index die units alleen op leeftijd ordent, voegt niets toe. Voorspelt de ranglijst zonder leeftijd nog echte storingen, dan dragen de andere invoer informatie.',
        },
        {
          q: 'Een bestand van 8.000 transformatoren heeft 36 storingen in een jaar. Hoe druk je de faalkans uit zodat ze vergelijkbaar is met een ander bestand?',
          options: ['Als aandeel van de transformatoren per jaar, bijna een half procent', 'Als aantal storingen per jaar, 36', 'Als aantal transformatoren per storing, 8.000', 'Als aandeel van de storingen dat door leeftijd komt'],
          answer: 'Als aandeel van de transformatoren per jaar, bijna een half procent',
          hint: 'Zet de storingen af tegen het aantal transformatoren.',
          why: '36 van 8.000 is zo’n 0,45% per jaar. Een kans per transformator per jaar maakt bestanden van verschillende grootte vergelijkbaar, een kaal aantal niet.',
        },
        {
          q: 'Een health-indexscore van 0 tot 100 zegt op zich weinig over hoe vaak een station faalt. Wat maakt er een faalkans van?',
          options: ['Kalibreren tegen echte storingen', 'Meer invoer met kleinere gewichten', 'De score afronden op hele getallen', 'Goedkeuring van de index door de ACM'],
          answer: 'Kalibreren tegen echte storingen',
          why: 'Alleen een vergelijking met echte storingen laat zien hoe vaak transformatoren met een bepaalde score echt falen.',
        },
        {
          q: 'Een oude transformator is licht belast; een jongere in een ander station draait elke avond heet. Wat is omwisselen?',
          options: ['Beide vervangen door één grotere transformator', 'De oude terugverkopen aan zijn fabrikant', 'Beide stations samen op één gedeelde ring zetten', 'Ze verwisselen zodat de oude koeler draait'],
          answer: 'Ze verwisselen zodat de oude koeler draait',
          why: 'De oude gaat naar de lichte belasting en veroudert langzaam; de jongere neemt de zware belasting over.',
        },
        {
          q: 'Koppel elke naam aan wat het is.',
          kind: 'match',
          pairs: [
            ['Health index', 'Score die rangschikt welke units het eerst waarschijnlijk falen'],
            ['CNAIM', 'Britse methode voor conditie, faalkans en gemonetariseerd risico'],
            ['NTA 8120', 'Nederlandse norm voor assetmanagement van netbeheerders'],
            ['Nestor', 'Storingsregistratie die de Nederlandse netbeheerders samen bijhouden'],
          ],
          why: 'De index rangschikt units, CNAIM is de gezamenlijke Britse manier om hem uit te rekenen, NTA 8120 geeft het kader voor assetmanagement in Nederland, en Nestor levert de storingscijfers van het hele bestand om tegen te kalibreren.',
        },
        {
          q: 'Welke van deze dingen zijn manieren om de index te gebruiken naast vervangen of laten staan? Kies alles wat past.',
          kind: 'all',
          options: ['Een zwaar belaste en een licht belaste transformator verwisselen', 'Waar een straat toch verzwaard wordt, eerst de oudste transformatoren vervangen', 'Een grote onderstationtransformator reviseren: de olie drogen en pakkingen vernieuwen', 'Bij een score boven 5 een nieuwe transformator bestellen', 'De belastingdata weglaten, omdat de index al leeftijd heeft'],
          answers: ['Een zwaar belaste en een licht belaste transformator verwisselen', 'Waar een straat toch verzwaard wordt, eerst de oudste transformatoren vervangen', 'Een grote onderstationtransformator reviseren: de olie drogen en pakkingen vernieuwen'],
          why: 'Omwisselen, de oudste units vervangen bij verzwaring en grote units reviseren zijn gebruiken van de index naast vervangen of laten staan. Bestellen op een score zonder kalibratie, of de belastingdata weglaten, maakt de index zwakker.',
        },
        {
          q: 'Een heel gedetailleerde health index is gebouwd op gebrekkige data. Wat is het typische risico?',
          options: ['Schijnprecisie: scores met decimalen die meer zeggen dan de data dragen', 'De ranglijst zet de jongste transformatoren vooraan', 'De index kan niet tegen storingen gekalibreerd worden', 'De index wordt afgekeurd door de Nederlandse norm voor assetmanagement'],
          answer: 'Schijnprecisie: scores met decimalen die meer zeggen dan de data dragen',
          why: 'Veel transformatoren hebben geen belastingdata van vóór de slimme meter en storingsoorzaken worden wisselend gecodeerd, dus een gedetailleerde index op slechte data geeft schijnprecisie.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder wil zijn health index kalibreren, maar ziet per transformatortype maar een paar storingen per jaar. Wat is de beste bron om erbij te nemen?',
          kind: 'best',
          options: ['De Britse CNAIM-methode overnemen, met de Britse gewichten erbij', 'De leeftijd zwaarder laten wegen, zodat er geen storingen nodig zijn', 'De fabrikant om een faalkans per type vragen', 'De gezamenlijke storingscijfers uit Nestor, over het hele Nederlandse bestand'],
          answer: 'De gezamenlijke storingscijfers uit Nestor, over het hele Nederlandse bestand',
          close: 'De Britse CNAIM-methode overnemen, met de Britse gewichten erbij',
          why: 'Nestor bundelt de storingen van alle Nederlandse netbeheerders, dus er zijn genoeg gevallen om tegen te kalibreren. CNAIM is een goede methode, maar gewichten uit een ander land en net vervangen de eigen kalibratie niet. Leeftijd zwaarder laten wegen maakt van de index een leeftijdslijst.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een adviseur presenteert een nieuwe health index voor 30.000 netstations, met een kleur per station. Het bestuur is onder de indruk. De index gebruikt 14 invoerwaarden, de meeste geschat.',
        ask: 'Wat vraag je?',
        model: 'Hoe is hij gekalibreerd: voorspelt de rangorde de storingen van de afgelopen vijf jaar beter dan leeftijd alleen? Welke van de 14 invoerwaarden zijn gemeten en welke geschat, en hoeveel verschuift de rangorde als de schattingen fout zijn? En hoe verandert de index onze besluiten: welke vervangingen, omwisselingen of campagnes zouden we anders doen dan nu?',
        rubric: [
          'Vraagt naar kalibratie tegen eerdere storingen en tegen leeftijd alleen',
          'Scheidt gemeten van geschatte invoer en toetst de gevoeligheid',
          'Koppelt de index aan concrete besluiten',
        ],
      },
      sayIt: 'Leg een bestuurslid in 60 seconden uit waar een health index goed voor is en hoe hij kan misleiden.',
      terms: [
        { term: 'Health index', def: 'Een score van de conditie van een asset uit leeftijd, inspecties, tests en historie, waarmee je de kans op falen schat.' },
        { term: 'CNAIM', def: 'Common Network Asset Indices Methodology: de gezamenlijke Britse methode van de toezichthouder voor assetgezondheid en risico.' },
        { term: 'Kalibratie', def: 'Scores toetsen aan echte storingen, zodat een score een faalkans wordt.' },
        { term: 'Omwisselen', def: 'Twee transformatoren tussen stations verwisselen, zodat de oudste de lichtste belasting krijgt.' },
      ],
    },
    // Onderwerp: Kabels en kabelstoringen
    {
      id: 'eng.transformers.cables',
      gist: 'In Nederland loopt bijna alle MS- en LS-stroom ondergronds, bij MS vooral door GPLK of XLPE, en de handgemaakte moffen zijn het zwakke punt.',
      title: 'MS- en LS-kabels',
      pre: [
        {
          q: 'Welk onderdeel veroorzaakt in een MS-kabelnet meestal de meeste interne storingen (graafschade niet meegeteld)?',
          options: ['De kabel zelf, midden in een kabellengte', 'De koperen geleider binnen in de kabel', 'De moffen die kabellengtes verbinden', 'De eindsluitingen in de stations'],
          answer: 'De moffen die kabellengtes verbinden',
          why: 'Moffen worden in het veld met de hand gemaakt; vakmanschap, vocht en grondbeweging maken ze het zwakke punt.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'GPLK- en XLPE-kabels',
          teach: [
            'In Nederland loopt bijna alle MS- en LS-stroom door ondergrondse kabels. Twee families MS-kabels domineren. De oudere is GPLK: gepantserde papier-loodkabel, met in olie gedrenkt papier rond de geleiders, een loodmantel tegen vocht en een stalen pantser tegen beschadiging. Veel daarvan ligt al 40 tot 60 jaar in de grond en werkt nog prima.\n\nSinds de jaren tachtig en negentig zijn nieuwe kabels meestal XLPE, in het Nederlands ook VPE: vernet polyetheen, een taaie kunststof isolatie die lichter en droog is en makkelijker te verwerken.',
          ],
          ask: ['r4', 'r1'],
        },
        {
          id: 'joints',
          title: 'Haspels, moffen en eindsluitingen',
          teach: [
            'LS-kabels gingen dezelfde kant op: oude netten hebben papiergeïsoleerde kabels, nieuwere kunststof isolatie met aluminium geleiders.\n\nKabel komt op haspels (drums) van een paar honderd meter tot zo’n kilometer, dus een langer tracé (route) heeft moffen nodig. Een mof is een met de hand gemaakte verbinding tussen twee kabellengtes. Aan elk eind verbindt een eindsluiting de kabel met de schakelinstallatie (switchgear), de schakelaars in het station, of de transformator, en beheerst die het elektrische veld waar de kabelisolatie ophoudt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwe 10 kV-aansluiting vraagt een kabeltracé van 2,4 km. De kabel komt op haspels van 600 m, dus er zijn 4 lengtes en 3 moffen nodig, plus aan elk eind een eindsluiting. Aan de oude kant komt de nieuwe XLPE-kabel op een bestaande GPLK-kabel, dus één van die moffen is een overgangsmof.\n\nDe werkvoorbereider plant een monteur met een geldig certificaat voor overgangsmoffen en een droge, overdekte sleuf, want een vochtige overgangsmof is een klassieke storing een paar jaar later.',
          },
          ask: ['r0'],
        },
        {
          id: 'weak',
          title: 'Waarom moffen het zwakke punt zijn',
          teach: [
            'Moffen zijn het zwakke punt. Ze worden met de hand gemaakt, in een sleuf, vaak in de regen. Slordig werk, vocht en verzakking van de grond die aan de kabel trekt geven allemaal storingen, soms jaren later.\n\nEen overgangsmof, tussen oude papierkabel en nieuwe XLPE, is extra gevoelig, omdat in olie gedrenkt papier en droge kunststof andere materialen vragen. Een goede MS-mof is uren werk voor een opgeleide monteur.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Andere oorzaken van storingen',
          teach: [
            'Andere oorzaken: graafschade is de meest voorkomende externe oorzaak. Overbelasting maakt een kabel warm en versnelt de veroudering. Vroege XLPE-kabels kunnen last hebben van water treeing: piepkleine boomvormige kanaaltjes die in de isolatie groeien waar vocht binnenkomt, tot die doorslaat.\n\nTer plaatse zie je een tentje boven de sleuf, een monteur die krimpkousen, kunststof hulzen die strak om de mof krimpen, verwarmt met een brander, en vaak een meetwagen die de kabel test voordat hij weer in bedrijf gaat.',
          ],
          ask: ['r5', 'r2'],
        },
        {
          id: 'debate',
          title: 'Eerder vervangen of laten liggen',
          teach: [
            'Experts zijn het oneens over vervangen: oude GPLK-tracés vervangen voordat ze falen, of laten liggen tot de storingsdata iets anders zeggen? Sommige netbeheerders meten partiële ontlading, kleine vonkjes in de isolatie, op kabels om te beslissen (meer in Kabels testen voordat ze falen).\n\nTypische fout: een mof gemaakt in een natte sleuf onder tijdsdruk. Een scherpe vraag: “Wie heeft de moffen gemaakt die faalden, onder welke omstandigheden, en leggen we dat vast?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Daar gaat het van GPLK naar XLPE, dus je hebt een overgangsmof nodig. Zorg dat iemand die bevoegd is hem maakt.”',
      recall: [
        {
          q: 'Een lang kabeltracé komt op haspels van een paar honderd meter. Wat betekent dat voor het werk?',
          options: ['Een mof tussen elk paar lengtes, plus een eindsluiting aan elk eind', 'Een mof per haspel, en geen aan de uiteinden', 'Geen moffen, want de kabel wordt in één stuk gelegd', 'Een overgangsmof waar een nieuwe haspel begint'],
          answer: 'Een mof tussen elk paar lengtes, plus een eindsluiting aan elk eind',
          hint: 'Tel de plekken waar de ene lengte ophoudt en de volgende begint.',
          why: 'Moffen zitten alleen tussen lengtes, dus een tracé van N lengtes heeft N − 1 moffen, plus een eindsluiting aan elk eind. Bij de moffen beginnen de meeste storingen.',
        },
        {
          q: 'Wat is GPLK?',
          options: ['Papiergeïsoleerde MS-kabel met loodmantel', 'Kunststof MS-kabel met een mantel van pvc', 'Een mof tussen twee stukken kunststofkabel', 'Een meetapparaat dat kabelfouten opspoort'],
          answer: 'Papiergeïsoleerde MS-kabel met loodmantel',
          why: 'Het oudere kabeltype: gepantserde papier-loodkabel, met papierisolatie, loodmantel en stalen pantser.',
        },
        {
          q: 'Wat is de meest voorkomende externe oorzaak van kabelschade?',
          options: ['Blikseminslag op bovengrondse delen', 'Vorst die de grond in de winter optilt', 'Knaagdieren die door de mantel knagen', 'Graafwerk door graafmachines'],
          answer: 'Graafwerk door graafmachines',
          why: 'Graafmachines die kabels raken veroorzaken veel storingen, ondanks de verplichte KLIC-melding, de aanvraag van kabelkaarten vóór het graven.',
        },
        {
          q: 'Waarom zijn overgangsmoffen gevoelig?',
          options: ['Ze voeren meer stroom dan andere moffen', 'Ze verbinden twee verschillende kabeltypes', 'Ze komen vooral voor in oude LS-netten', 'Ze worden in een fabriek gemaakt, niet ter plaatse'],
          answer: 'Ze verbinden twee verschillende kabeltypes',
          why: 'Papierkabel en XLPE aan elkaar maken vraagt andere materialen, extra vakmanschap en zorg.',
        },
        {
          q: 'Koppel elke kabelterm aan wat het is.',
          kind: 'match',
          pairs: [
            ['GPLK', 'Oude MS-kabel: in olie gedrenkt papier, loodmantel, stalen pantser'],
            ['XLPE', 'Nieuwere kabel met droge, taaie kunststof isolatie'],
            ['Mof', 'Met de hand gemaakte verbinding tussen twee kabellengtes'],
            ['Eindsluiting', 'Verbindt het kabeleinde met schakelinstallatie of transformator'],
          ],
          why: 'GPLK is de oudere papier-loodkabel, XLPE de nieuwere kunststofkabel. Een mof verbindt twee lengtes in de sleuf, en een eindsluiting sluit de kabel af op het materieel.',
        },
        {
          q: 'Welke van deze dingen veroorzaken kabelstoringen? Kies alles wat past.',
          kind: 'all',
          options: ['Graafschade door grondroerders', 'Een mof gemaakt in een natte sleuf onder tijdsdruk', 'Overbelasting, die de kabel verwarmt en de veroudering versnelt', 'Water treeing in vroege XLPE-kabel', 'Een tentje boven de sleuf terwijl de mof gemaakt wordt'],
          answers: ['Graafschade door grondroerders', 'Een mof gemaakt in een natte sleuf onder tijdsdruk', 'Overbelasting, die de kabel verwarmt en de veroudering versnelt', 'Water treeing in vroege XLPE-kabel'],
          why: 'Graafschade, slecht gemaakte moffen, overbelasting en water treeing veroorzaken storingen. Een tentje boven de sleuf is goede praktijk: het houdt de mof droog.',
        },
        {
          q: 'Een mof faalde een paar jaar nadat hij gemaakt was. Welke vraag brengt je het verst?',
          options: ['Wie heeft hem gemaakt, onder welke omstandigheden, en leggen we dat vast?', 'Welke leverancier heeft de moffen geleverd?', 'Hoeveel klanten zaten zonder stroom door de mof?', 'Hoe lang lag de kabel in de grond vóór de mof faalde?'],
          answer: 'Wie heeft hem gemaakt, onder welke omstandigheden, en leggen we dat vast?',
          why: 'Moffen worden met de hand gemaakt, vaak in de regen, dus de nuttige vraag is wie de gefaalde moffen maakte, onder welke omstandigheden, en of dat vastgelegd is.',
        },
      ],
      practice: [
        {
          q: 'Een aannemer wil een MS-mof in de regen afmaken, omdat de ploeg morgen elders ingepland staat. Wat is de beste reactie van de werkvoorbereider?',
          kind: 'best',
          options: ['Doorwerken, maar de mof na afloop extra lang laten testen', 'Stoppen en de sleuf eerst overdekken en droog maken, ook als dat een dag kost', 'Doorwerken: een mof is waterdicht zodra de krimpkousen zitten', 'Een andere monteur laten afmaken, zodat de ploeg op tijd weg kan'],
          answer: 'Stoppen en de sleuf eerst overdekken en droog maken, ook als dat een dag kost',
          close: 'Doorwerken, maar de mof na afloop extra lang laten testen',
          why: 'Vocht in een mof geeft vaak pas jaren later een storing, en een test na afloop vangt dat meestal niet. Een dag uitstel is goedkoper dan een storing met een gat, twee moffen en uren onderbreking. De krimpkousen sluiten het vocht juist in.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. De storingsdata laten zien dat MS-moffen van de afgelopen drie jaar vaker falen dan oudere. Een manager wil van moffenleverancier wisselen.',
        ask: 'Wat vraag je voordat er gewisseld wordt?',
        model: 'Clusteren de storingen per leverancier, of per ploeg, type mof en omstandigheden? Als er in dezelfde periode veel nieuwe monteurs zijn bijgekomen, of als er onder meer tijdsdruk wordt gewerkt, helpt een andere leverancier niks. Kunnen we de gefaalde moffen uitsplitsen naar type, ploeg, weer en leeftijd, en een paar van die moffen zelf bekijken?',
        rubric: [
          'Vraagt of de oorzaak bij het product, het vakmanschap of de omstandigheden ligt',
          'Denkt aan veranderingen in ploegen en tijdsdruk',
          'Stelt voor de storingsdata en de gefaalde moffen te analyseren',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom moffen het zwakke punt zijn in een kabelnet.',
      terms: [
        { term: 'GPLK', def: 'Gepantserde papier-loodkabel: de oudere MS-kabel met in olie gedrenkt papier, loodmantel en stalen pantser.' },
        { term: 'XLPE', def: 'Vernet polyetheen (ook VPE), de moderne kunststof kabelisolatie.' },
        { term: 'Mof', def: 'Verbinding tussen twee kabellengtes, met de hand gemaakt in het veld.' },
        { term: 'Overgangsmof', def: 'Mof tussen een papiergeïsoleerde kabel en een XLPE-kabel; extra gevoelig.' },
        { term: 'Eindsluiting', def: 'Afsluiting die een kabel verbindt met een installatie of transformator.' },
        { term: 'Water treeing', def: 'Piepkleine boomvormige kanaaltjes die in vochtige XLPE-isolatie groeien tot die faalt.' },
      ],
    },
    {
      id: 'eng.transformers.faults',
      gist: 'Bij een kabelfout herstel je eerst de stroom voor de rest door het defecte stuk vrij te schakelen; pas daarna zoek je de precieze plek.',
      title: 'Kabelstoringen en herstel',
      pre: [
        {
          q: 'Een MS-kabel valt uit en 2.000 klanten zitten zonder stroom. Wat brengt de meesten van hen meestal als eerste terug?',
          options: ['Omschakelen, zodat ze van de andere kant gevoed worden', 'Het beschadigde stuk kabel meteen repareren', 'Mobiele aggregaten bij de getroffen straten neerzetten', 'De fout eerst opsporen met een stootgenerator, daarna pas omschakelen'],
          answer: 'Omschakelen, zodat ze van de andere kant gevoed worden',
          why: 'Omschakelen kost minuten tot een paar uur; de kabel repareren duurt veel langer.',
        },
      ],
      parts: [
        {
          id: 'rings',
          title: 'Ringen en het openpunt',
          teach: [
            'Het MS-net is in ringen aangelegd. Elke streng, een uitgaande MS-kabel vanuit het onderstation, loopt langs een rij netstations, vaak 10 tot 20, en weer terug. Ergens in de ring zit een normaal openpunt: een schakelaar die open blijft staan, zodat elke helft van één kant gevoed wordt.\n\nAls een kabel uitvalt, schakelt de vermogensschakelaar (circuit breaker) in het onderstation, de schakelaar die een kortsluiting kan onderbreken, de streng af, en iedereen op die helft zit zonder stroom. Het bedrijfsvoeringscentrum (control room) ziet het meteen.',
          ],
          ask: ['r6'],
        },
        {
          id: 'switch',
          title: 'Het stuk vinden, de levering herstellen',
          teach: [
            'Monteurs rijden naar de stations en lezen kortsluitverklikkers af, kastjes die laten zien of er foutstroom langs is gekomen. De fout zit tussen de laatste verklikker die hem zag en de eerste die niks zag.\n\nZe openen de schakelaars aan beide kanten van dat stuk en sluiten het normaal openpunt, zodat het gezonde deel van de andere kant gevoed wordt. De meeste klanten hebben binnen één à twee uur weer stroom, sneller waar op afstand geschakeld kan worden.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 14:10 valt een 10 kV-streng uit: 1.800 klanten zonder stroom. Om 14:40 zijn monteurs bij station 4 en 5; de kortsluitverklikkers laten zien dat de foutstroom wel langs station 4 ging, maar niet langs station 5. Ze openen de schakelaars tussen 4 en 5 en sluiten het openpunt: om 15:30 heeft iedereen weer stroom.\n\nDe reflectiemeter zet de fout op 320 m van station 4. De stootgenerator vindt hem onder een net bestrate oprit: graafschade van vorige week. Een ploeg repareert hem de volgende dag met twee moffen; om 17:00 is de ring weer compleet.',
          },
          ask: ['r4'],
        },
        {
          id: 'locate',
          title: 'De exacte plek vinden',
          teach: [
            'Dan de precieze plek. Eerst de voorlokalisatie: een reflectiemeter, ook echometer genoemd, stuurt een puls de kabel in en meet hoe lang de echo van de fout erover doet. In een gewone MS-kabel gaat de puls zo’n 160 m per microseconde; de echotijd is heen en terug, dus die deel je door twee.\n\nDan het nalokaliseren (pinpointing): een stootgenerator stuurt hoogspanningspulsen die de fout met een klap laten doorslaan: er springt een vonk over. Een monteur loopt het tracé af met een bodemmicrofoon om hem te vinden.',
          ],
          ask: ['r0', 'r1', 'r5'],
        },
        {
          id: 'repair',
          title: 'Herstel en het risico erna',
          teach: [
            'Herstel: een gat graven, het beschadigde stuk eruit, een nieuw stuk kabel met twee moffen erin, testen en terugschakelen. Dat is vaak een volle werkdag of meer, afhankelijk van de plek, vergunningen en diepte.\n\nIn de tussentijd draait de ring zonder reserve, dus een tweede storing geeft een langere onderbreking. LS-storingen zijn anders: vaak slaat een zekering (fuse) in het station door, een smeltveiligheid die bij te veel stroom doorbrandt, of brandt een LS-kabel door.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'digging',
          title: 'Graafschade en KLIC',
          teach: [
            'Graafschade is een groot deel van alle storingen. Vóór mechanisch graven verplicht de wet een KLIC-melding: de grondroerder (excavator) vraagt bij het Kadaster de kaarten op van alle kabels en leidingen in het gebied. Toch worden er dagelijks kabels geraakt, omdat kaarten niet kloppen of niemand eerst met de hand een proefsleuf graaft.\n\nEen scherpe vraag na een storing: “Hoeveel van die minuten gingen naar zoeken, en hoeveel naar rijden?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De klanten zijn terug, het defecte stuk is vrijgeschakeld. Morgen gaan we stoten en maken we hem.”',
      recall: [
        {
          q: 'Een reflectiemeter stuurt een puls de foute kabel in en meet de echotijd. Waarom is de afstand tot de fout niet gewoon snelheid maal echotijd?',
          options: ['De puls gaat heen en terug, dus de afstand is de helft daarvan', 'De puls vertraagt in de moffen, dus de tijd overschat de afstand', 'De echo komt van het verre eind van de kabel, niet van de fout', 'De puls gaat sneller in de tweede helft van de kabel'],
          answer: 'De puls gaat heen en terug, dus de afstand is de helft daarvan',
          hint: 'Denk aan de weg die de puls heeft afgelegd als de echo aankomt.',
          why: 'De echotijd is heen en terug, dus je deelt door twee: een echo na 10 microseconden bij zo’n 160 m per microseconde zet de fout op ongeveer 800 m.',
        },
        {
          q: 'Wat doet een stootgenerator bij het zoeken naar een kabelfout?',
          options: ['Hij schakelt de klanten om naar de andere helft van de ring', 'Hij meet de lengte van de kabel van begin tot eind', 'Hij laat de fout doorslaan, zodat je hem hoort', 'Hij droogt vochtige isolatie vóór de reparatie'],
          answer: 'Hij laat de fout doorslaan, zodat je hem hoort',
          why: 'Hoogspanningspulsen geven een klap op de foutplek die je met een bodemmicrofoon precies kunt vinden.',
        },
        {
          q: 'Waarom is de periode na het omschakelen maar vóór de reparatie een risico?',
          options: ['Zonder reserve duurt een tweede storing langer', 'Klanten op de gesloten ring krijgen een hogere spanning', 'Het gerepareerde stuk wordt warm terwijl het nog open ligt', 'Slimme meters sturen geen standen tot de reparatie klaar is'],
          answer: 'Zonder reserve duurt een tweede storing langer',
          why: 'Met het openpunt gesloten is er voor die ring geen tweede voeding meer.',
        },
        {
          q: 'Wat is in Nederland verplicht vóór mechanisch graven?',
          options: ['Een vergunning van TenneT, de landelijke netbeheerder', 'Een telefoontje naar de energieleverancier van de klant vooraf', 'Kabels in de buurt vooraf uitschakelen', 'Een KLIC-melding voor de kaarten van kabels en leidingen'],
          answer: 'Een KLIC-melding voor de kaarten van kabels en leidingen',
          why: 'Via de KLIC-melding krijgt de grondroerder de kaarten van ondergrondse kabels en leidingen.',
        },
        {
          q: 'Zet de stappen van een MS-kabelstoring op volgorde, van de uitval tot het herstel.',
          kind: 'order',
          items: [
            'De vermogensschakelaar schakelt de streng af en het bedrijfsvoeringscentrum ziet het',
            'Monteurs lezen kortsluitverklikkers af en vinden het foute stuk',
            'Ze openen de schakelaars rond het stuk en sluiten het normaal openpunt',
            'Een reflectiemeter en een stootgenerator vinden de exacte plek',
            'Het beschadigde stuk wordt eruit gehaald, gemoft en getest',
          ],
          why: 'Eerst valt de streng uit, dan vind je het stuk en geef je de meeste klanten stroom van de andere kant, en pas daarna zoek je de exacte plek en repareer je.',
        },
        {
          q: 'Koppel elk apparaat aan zijn taak bij een kabelstoring.',
          kind: 'match',
          pairs: [
            ['Vermogensschakelaar in het onderstation', 'Onderbreekt de kortsluiting en schakelt de streng af'],
            ['Kortsluitverklikker', 'Laat zien of er foutstroom langs is gekomen'],
            ['Reflectiemeter', 'Meet een echo om te schatten hoe ver de fout zit'],
            ['Bodemmicrofoon', 'Luistert naar de klap op de exacte plek'],
          ],
          why: 'De schakelaar ruimt de fout op, verklikkers beperken het stuk, de reflectiemeter schat de afstand, en de microfoon vindt de exacte plek nadat de stootgenerator de fout laat doorslaan.',
        },
        {
          q: 'Waarvoor dient het normaal openpunt in een MS-ring?',
          options: ['Na een storing kan het gezonde deel van de andere kant gevoed worden', 'De ring voert in normaal bedrijf twee keer zoveel stroom', 'De kortsluitverklikkers kunnen maandelijks getest worden', 'Klanten aan de ring krijgen een hogere spanning'],
          answer: 'Na een storing kan het gezonde deel van de andere kant gevoed worden',
          why: 'De ring is als lus gebouwd maar wordt open bedreven, dus elke helft wordt van één kant gevoed. Na een storing voedt het sluiten van het openpunt het gezonde deel van de andere kant.',
        },
      ],
      practice: [
        {
          q: 'Een MS-ring draait na een storing al drie dagen zonder reserve, omdat de reparatie wacht op een vergunning. Wat is de beste stap voor de bedrijfsvoering?',
          kind: 'best',
          options: ['Wachten: de klanten hebben weer stroom, dus er is geen haast', 'De ring weer sluiten via het beschadigde stuk, zodat er weer reserve is', 'De reparatie voorrang geven en gepland werk op die ring uitstellen, met een plan klaar voor een tweede storing', 'De klanten op die ring een brief sturen over mogelijke onderbrekingen'],
          answer: 'De reparatie voorrang geven en gepland werk op die ring uitstellen, met een plan klaar voor een tweede storing',
          close: 'Wachten: de klanten hebben weer stroom, dus er is geen haast',
          why: 'Zonder reserve geeft een tweede storing een lange onderbreking, dus de reparatie verdient voorrang en extra schakelwerk op die ring kan beter wachten. Klanten hebben weer stroom, maar het risico is hoger dan normaal. Een beschadigd stuk inschakelen kan meteen een nieuwe kortsluiting geven.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder in een project over storingsduur. In de ene regio duurt het gemiddeld 95 minuten om klanten terug te schakelen; in een andere 40 minuten. De manager van de trage regio zegt: “Ons gebied is groter.”',
        ask: 'Wat vraag je?',
        model: 'Laten we die 95 minuten opknippen in stappen: tijd tot de melding, tot het uitsturen, reistijd, het defecte stuk vinden, schakelen. Waar zit het verschil met de andere regio? Als reistijd het grootste deel is, helpen schakelen op afstand of kortsluitverklikkers in belangrijke netstations misschien meer dan extra ploegen. Duurt het vinden van het stuk lang, dan ontbreken er misschien verklikkers.',
        rubric: [
          'Knipt de hersteltijd op in stappen',
          'Vergelijkt de stappen tussen de regio’s',
          'Koppelt de grootste stap aan een concrete oplossing zoals schakelen op afstand of verklikkers',
        ],
      },
      sayIt: 'Leg een manager klantenservice in 60 seconden uit wat er gebeurt tussen een storing in een MS-kabel en de reparatie.',
      terms: [
        { term: 'Streng', def: 'Eén uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop.' },
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Kortsluitverklikker', def: 'Indicator die laat zien of meldt dat er foutstroom langs is gekomen.' },
        { term: 'Reflectiemeter', def: 'Meetapparaat (ook echometer) dat een puls de kabel in stuurt en de echo van de fout timet.' },
        { term: 'Stootgenerator', def: 'Apparaat dat de fout laat doorslaan zodat je hem precies kunt vinden.' },
        { term: 'KLIC-melding', def: 'Verplichte melding voor je gaat graven, om de ligging van kabels en leidingen op te vragen.' },
      ],
    },
    {
      id: 'eng.transformers.diagnostics',
      gist: 'Partiële ontlading verraadt zwakke plekken vaak maanden tot jaren voor een doorslag; PD vindt losse zwakke plekken, tan delta beoordeelt de hele kabel.',
      title: 'Kabels testen voordat ze falen',
      pre: [
        {
          q: 'Een netbeheerder wil weten welke oude GPLK-kabelstukken het dichtst bij falen zitten, zonder te graven. Welke meting geeft de meest directe informatie?',
          options: ['Een visuele controle van het tracé vanaf de straat', 'De leeftijd van het kabelstuk in de administratie opzoeken', 'De koperweerstand van de geleider meten', 'Een meting van partiële ontlading op de kabel'],
          answer: 'Een meting van partiële ontlading op de kabel',
          why: 'Partiële ontlading laat zwakke plekken in de isolatie zien, vaak lang vóór een doorslag; de andere zeggen weinig over de isolatie.',
        },
      ],
      parts: [
        {
          id: 'pd',
          title: 'Partiële ontlading en offline tests',
          teach: [
            'Kabelstoringen zijn duur: uren onderbreking, een gat, twee moffen. Daarom zoeken netbeheerders de zwakke plekken liever vooraf. Het belangrijkste signaal is partiële ontlading (PD), de kleine vonkjes in de isolatie uit de verouderingsles: ze verraden holtes, vocht of een slecht gemaakte mof, vaak maanden tot jaren vóór een doorslag.\n\nOffline tests koppelen de kabel los en zetten er spanning op vanuit een meetwagen. Een VLF-test gebruikt een zeer lage frequentie, 0,1 Hz, zodat een kleine testset een lange kabel aankan; gedempte wisselspanning (damped AC) is een alternatief.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tandelta',
          title: 'Tan delta: de hele isolatie',
          teach: [
            'Tan delta, gemeten tijdens zo’n test, laat de diëlektrische verliezen van de hele isolatie zien: een hoge of stijgende waarde wijst op vocht of water treeing verspreid over de kabel, niet op één slechte plek. PD-metingen vinden en lokaliseren losse zwakke plekken; tan delta beoordeelt de kabel als geheel.\n\nOffline tests vragen een onderbreking en een ploeg, en een test op verhoogde spanning kan een zwakke mof over de rand duwen. Experts zijn het oneens over hoe hard je oude GPLK moet testen.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'online',
          title: 'Online PD-monitoring',
          teach: [
            'Online PD-monitoring luistert terwijl de kabel in bedrijf is. Smart Cable Guard, ontwikkeld door KEMA (nu DNV) en gebruikt door Nederlandse netbeheerders, zet een sensor aan elk eind van een kabelverbinding. Een ontlading stuurt een puls beide kanten op; uit het verschil in aankomsttijd berekent het systeem waar hij begon.\n\nKomt de puls eerst aan bij eind A, met een tijdsverschil Δt, dan ligt de bron op (L − v × Δt) / 2 van eind A; L is de kabellengte, v zo’n 160 m per microseconde.',
          ],
          example: {
            kind: 'faded',
            text: 'Smart Cable Guard op een 10 kV-kabel van 1.800 m tussen station A en B meldt PD-clusters die drie weken lang groeien. Pulsen komen 3 microseconden eerder bij A aan dan bij B, en het systeem plaatst de bron op zo’n 660 m van A. De GIS-kaart toont een mof op 650 m van A, gemaakt in 2008, van een type met vijf eerdere storingen in de regio.',
            ask: 'Wat maak je van deze melding, en wat doe je?',
            reveal: 'De bron ligt zo’n 10 m van de mof uit 2008, binnen de nauwkeurigheid van het systeem. Een groeiend PD-cluster bij een mof van een type met storingshistorie is een sterk signaal.\n\nPlan binnen weken een graafklus en een nieuwe mof, met het stuk omgeschakeld naar de andere kant van de ring, en zoek uit waar dit moftype nog meer ligt voor een campagne.',
          },
          ask: ['r0', 'r5'],
        },
        {
          id: 'rates',
          title: 'Storingsfrequentie en moftypes',
          teach: [
            'Metingen en de storingsregistratie samen geven de storingsfrequentie: storingen per 100 km kabel per jaar, per kabeltype, moftype en leeftijd. Moffen domineren meestal. Sommige moftypes uit bepaalde jaren duiken steeds weer op: een typeprobleem, dat je als campagne aanpakt, niet één voor één.\n\nTer plaatse zie je een meetwagen bij het station, kabels losgekoppeld van de RMU, en een telefoontje naar het bedrijfsvoeringscentrum voordat de testspanning erop gaat.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'traps',
          title: 'Typische fouten',
          teach: [
            'Typische fouten: één keer PD meten en het archiveren, zonder trend; een waarschuwingsplek die niemand opgraaft om te controleren; hele tracés vervangen terwijl één moftype het probleem is.\n\nEen scherpe vraag: “Van de PD-waarschuwingen die we vorig jaar opvolgden, hoeveel lieten echte schade zien toen we groeven?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “De monitor zet de PD op 660 meter. Op 650 zit een mof uit 2008. Dat is onze kandidaat; die halen we eruit voordat hij gaat.”',
      recall: [
        {
          q: 'Bij een kabel met PD-sensoren aan beide uiteinden bereikt een ontladingspuls eind A eerder dan eind B. Wat zegt dat?',
          options: ['De bron zit dichter bij eind B, het eind dat hem het laatst hoort', 'De bron zit dichter bij eind A, sterker bij een groter verschil', 'De bron zit in het midden en het verschil is een meetfout', 'De puls is een schakelverschijnsel in het net, geen ontlading'],
          answer: 'De bron zit dichter bij eind A, sterker bij een groter verschil',
          why: 'Een ontlading stuurt een puls twee kanten op, en het eind dat hem het eerst hoort zit het dichtstbij. Een groter tijdsverschil zet de bron dichter bij eind A.',
        },
        {
          q: 'Waarom tellen netbeheerders kabelstoringen per 100 km per jaar, uitgesplitst naar kabeltype, moftype en leeftijd?',
          options: ['Zodat kabeltypes en bestanden van verschillende lengte eerlijk te vergelijken zijn', 'Omdat de kabelhaspels 100 km lang zijn', 'Omdat de ACM de eenheid voor kabelstoringen op 100 km vastlegt', 'Zodat een storing bij het dichtstbijzijnde station wordt geteld'],
          answer: 'Zodat kabeltypes en bestanden van verschillende lengte eerlijk te vergelijken zijn',
          hint: 'Denk aan het vergelijken van een kort en een lang net.',
          why: 'Een frequentie per lengte en per jaar maakt bestanden van verschillende grootte vergelijkbaar. Uitgesplitst naar type, moftype en leeftijd laat ze zien welke moftypes steeds weer falen, zodat je een campagne kunt starten.',
        },
        {
          q: 'Een kabelstuk laat bij een test een hoge tan delta zien. Waar wijst dat vooral op?',
          options: ['Er zit één slechte mof op een bekende plek', 'De isolatie als geheel is nat of aangetast', 'Een eindsluiting is slecht gemonteerd', 'Het kabelstuk is overbelast en wordt te warm'],
          answer: 'De isolatie als geheel is nat of aangetast',
          why: 'Tan delta meet verliezen over de hele isolatie; losse zwakke plekken vind je met PD.',
        },
        {
          q: 'Waarom kan een offline test op verhoogde spanning omstreden zijn bij oude GPLK-kabel?',
          options: ['Hij kan een zwakke mof laten falen', 'Hij verdrijft vocht en maakt de kabel beter', 'Hij werkt wel op XLPE, maar niet op papier', 'Hij vraagt een langere onderbreking dan de reparatie zelf'],
          answer: 'Hij kan een zwakke mof laten falen',
          why: 'De verhoogde testspanning belast de isolatie; een mof aan het eind van zijn leven kan tijdens de test doorslaan.',
        },
        {
          q: 'Koppel elke test aan wat hij je vertelt.',
          kind: 'match',
          pairs: [
            ['Test op partiële ontlading', 'Vindt en lokaliseert losse zwakke plekken'],
            ['Tan delta', 'Beoordeelt de isolatie als geheel'],
            ['VLF-test', 'Zet een lange kabel offline onder spanning met een kleine testset'],
            ['Online PD-monitoring', 'Luistert terwijl de kabel in bedrijf is'],
          ],
          why: 'PD vindt losse zwakke plekken en tan delta beoordeelt de hele isolatie. VLF is de manier om een lange kabel offline onder spanning te zetten, en online monitoring luistert tijdens bedrijf.',
        },
        {
          q: 'Zet de stappen op volgorde nadat een online monitor een groeiend PD-cluster meldt.',
          kind: 'order',
          items: [
            'Lokaliseer de bron aan de hand van de aankomsttijden aan beide eind',
            'Kijk op de kaart of er op die plek een mof zit en wat de storingshistorie van dat type is',
            'Schakel het stuk om naar de andere kant van de ring',
            'Graaf en vervang de mof binnen weken',
          ],
          why: 'Je lokaliseert eerst de bron, kijkt dan wat daar zit en of dat type eerder faalde, en plant daarna het omschakelen en de graafklus voordat het doorslaat.',
        },
        {
          q: 'Een netbeheerder meet jaarlijks partiële ontlading op zijn oude kabels. Welke van deze dingen is een typische fout in zo’n programma?',
          options: ['PD eenmalig meten en opbergen, zonder trend', 'Kabels testen terwijl ze in bedrijf zijn', 'Een kabel opgraven na een waarschuwing om te controleren', 'Een moftype met veel storingen als campagne aanpakken'],
          answer: 'PD eenmalig meten en opbergen, zonder trend',
          why: 'PD die eenmaal gemeten en opgeborgen wordt zegt weinig: de trend en de opvolging tellen. Graven na een waarschuwing en een campagne voor een slecht moftype zijn juist de goede zetten.',
        },
      ],
      practice: [
        {
          q: 'De storingscijfers laten zien dat één moftype uit 2005 tot 2009 drie keer zo vaak faalt als de rest. Wat is de beste aanpak?',
          kind: 'best',
          options: ['De moffen van dat type vervangen zodra er een faalt', 'Uitzoeken waar dat moftype ligt en het als campagne aanpakken, op volgorde van PD-metingen', 'De kabels uit die jaren vervangen, te beginnen bij de oudste', 'Wachten tot de storingsfrequentie van het hele net stijgt'],
          answer: 'Uitzoeken waar dat moftype ligt en het als campagne aanpakken, op volgorde van PD-metingen',
          close: 'De moffen van dat type vervangen zodra er een faalt',
          why: 'Een moftype dat steeds terugkomt is een typeprobleem, dus je zoekt alle exemplaren op en pakt ze in één campagne aan, op volgorde van risico. Wachten tot er een faalt kost elke keer een onderbreking en een spoedklus. Hele kabels vervangen is duur terwijl de mof het probleem is.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een leverancier van kabeldiagnose biedt aan alle 3.000 km oude GPLK-kabel in de regio in vijf jaar te testen, voor €15 miljoen. De assetmanager vraagt of dat het waard is.',
        ask: 'Wat vraag je?',
        model: 'Wat gaan we met de uitkomsten doen: hoeveel waarschuwingen verwachten we, en hebben we ploegen om erop te reageren? Wat vonden eerdere tests toen we groeven: echte schade of loos alarm? Waar komen onze storingen echt vandaan, bepaalde moftypes of de kabel zelf? Kunnen we beginnen met de stukken met de meeste klanten en de slechtste storingsfrequentie, en de uitkomst vergelijken met niet-geteste stukken voordat we opschalen?',
        rubric: [
          'Vraagt welke besluiten volgen en of er capaciteit is om te handelen',
          'Vraagt naar de resultaten van eerdere tests',
          'Stelt een gerichte start voor op basis van storingsdata en gevolg',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit hoe netbeheerders zwakke plekken in kabels vinden voordat ze falen.',
      terms: [
        { term: 'VLF-test', def: 'Offline kabeltest op zeer lage frequentie (0,1 Hz), zodat een kleine testset een lange kabel aankan.' },
        { term: 'Tan delta', def: 'Maat voor de diëlektrische verliezen van de kabelisolatie als geheel; hoog betekent nat of aangetast.' },
        { term: 'Online PD-monitoring', def: 'Partiële ontlading meten terwijl de kabel in bedrijf is, met sensoren die de bron lokaliseren.' },
        { term: 'Storingsfrequentie', def: 'Storingen per 100 km kabel per jaar, per kabeltype, moftype of leeftijd.' },
      ],
    },
    {
      id: 'eng.transformers.rating',
      gist: 'De belastbaarheid van een kabel is geen eigenschap van de kabel alleen: ze hangt af van diepte, grond, naburige kabels en belastingpatroon.',
      title: 'Hoeveel stroom een kabel aankan',
      pre: [
        {
          q: 'Twee identieke 10 kV-kabels voeren dezelfde stroom. De ene ligt alleen in vochtige klei, de andere in droog zand naast drie andere belaste kabels. Welke wordt warmer?',
          options: ['Die in de vochtige klei, want water maakt een kabel warmer', 'Allebei even warm: zelfde kabel, zelfde stroom', 'Die in droog zand naast andere kabels', 'Die in klei, omdat klei warmte vasthoudt'],
          answer: 'Die in droog zand naast andere kabels',
          why: 'Droog zand geleidt warmte slecht en de buren voegen warmte toe; vochtige grond voert warmte goed af.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Belastbaarheid is meer dan de kabel',
          teach: [
            'De stroombelastbaarheid (current rating) van een kabel is de stroom die hij continu kan voeren zonder dat de geleider te heet wordt: 90 °C voor XLPE, lager voor GPLK, ruwweg 65 °C afhankelijk van de uitvoering. De warmte uit de geleider, I²R, moet via de isolatie en de grond naar het oppervlak.\n\nDe belastbaarheid is dus geen eigenschap van de kabel alleen. Ze hangt af van diepte, grond, naburige kabels en het belastingpatroon. IEC 60287 geeft de berekening; netbeheerders gebruiken tabellen die daarop gebaseerd zijn.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'square',
          title: 'Temperatuurstijging en grond',
          teach: [
            'De temperatuurstijging groeit met het kwadraat van de stroom. Haalt een kabel 90 °C bij zijn belastbaarheid met de grond op 15 °C, dan is de stijging 75 K; bij 80% van de stroom is de stijging nog maar 64% daarvan, zo’n 48 K.\n\nDe grond is meestal de grootste thermische weerstand. De thermische bodemweerstand (soil thermal resistivity), hoe slecht de grond warmte geleidt, wordt vaak op zo’n 1 K·m/W gezet voor vochtige grond; droog zand kan 2,5 of meer halen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drying',
          title: 'Uitdroging en reductiefactoren',
          teach: [
            'Hete kabels duwen vocht van zich af: uitdroging (drying out). De grond rond de kabel wordt droger, geleidt warmte slechter, en de kabel wordt nog heter. Daarom rekenen ontwerpen met een slechtere bodemwaarde vlak bij de kabel.\n\nAls de grond overheerst, schaalt de belastbaarheid ruwweg met de wortel uit 1 / bodemweerstand: van 1,0 naar 1,5 K·m/W kost zo’n 18%. Elke kruising met een andere kabel of een warmteleiding, of een stuk dat dieper ligt, krijgt een reductiefactor (derating factor).',
          ],
          example: {
            kind: 'faded',
            text: 'Een 10 kV-XLPE-kabel heeft in de standaardtabel een belastbaarheid van 300 A, uitgaande van grond met 1,0 K·m/W. Over 120 m loopt hij door een droog zanddijkje naast een stadsverwarmingsleiding; bodemonderzoek vindt daar zo’n 1,5 K·m/W, en de warmteleiding geeft een reductiefactor van 0,9. Op dat stuk brengt de drogere grond de tabelwaarde terug naar zo’n 245 A, en de warmteleiding daarbovenop naar zo’n 220 A. Een klant vraagt 30 A extra op deze streng, die al piekt op 230 A.',
            ask: 'Kan die 30 A erbij, en wat stel je voor?',
            reveal: 'Die zwakste 120 m bepalen de belastbaarheid op zo’n 220 A, terwijl de streng al op 230 A piekt: hij wordt bij de piek misschien al te warm.\n\nDus geen 30 A extra zonder maatregel. Opties: betere aanvulgrond of een nieuw stuk kabel op dat traject, een DTS-glasvezel om te kijken of de aannames te somber zijn, of een non-firm aanbod aan de klant.',
          },
          ask: ['r2', 'r4'],
        },
        {
          id: 'dynamic',
          title: 'Dynamische belastbaarheid en DTS',
          teach: [
            'Een kabel warmt ook langzaam op en koelt langzaam af, net als een transformator, dus korte pieken kunnen. Dynamische belastbaarheid (dynamic rating) gebruikt echte belasting en temperatuur om meestal meer toe te staan dan de vaste tabelwaarde. DTS, distributed temperature sensing, stuurt laserlicht door een glasvezel die met de kabel meeloopt en meet de temperatuur elke meter.\n\nExperts zijn het oneens: dynamische belastbaarheid koopt goedkoop capaciteit waar congestie knelt, maar vraagt monitoring, vertrouwen in modellen en een bedrijfsvoering die ingrijpt als grenzen naderen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'weak',
          title: 'De zwakste meter',
          teach: [
            'Typische fouten: een kabel die 30 jaar goed ging, faalt nadat er een stadsverwarmingsleiding naast is gelegd; een kruising die niemand heeft doorgerekend; een tracé onder nieuw asfalt waar de grond uitdroogt. De zwakste meter bepaalt de belastbaarheid van het hele tracé.\n\nEen scherpe vraag: “Waar op dit tracé zit het hete punt, en is dat gemeten of aangenomen?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De tabel zegt 300 ampère, maar dat stuk bij de warmteleiding is de echte grens. Leg er een glasvezel bij, of vervang die 120 meter.”',
      recall: [
        {
          q: 'Welke van deze dingen verlaagt de belastbaarheid van een kabeltracé NIET?',
          options: ['Vochtige grond met een lage thermische bodemweerstand', 'Een stadsverwarmingsleiding naast het tracé', 'De grond rond de kabel die uitdroogt', 'Een stuk dat dieper ligt dan de rest van het tracé'],
          answer: 'Vochtige grond met een lage thermische bodemweerstand',
          why: 'Vochtige grond, zo’n 1 K·m/W, voert warmte beter af dan droog zand met 2,5 of meer. Een warmteleiding, uitdroging en een dieper stuk verlagen de belastbaarheid wel.',
        },
        {
          q: 'Een kabel draait op 70% van zijn nominale stroom. Hoe verhoudt zijn temperatuurstijging boven de grond zich tot de stijging bij volle nominale stroom?',
          options: ['Ongeveer de helft, omdat de stijging met het kwadraat van de stroom meegaat', 'Ongeveer 70%, omdat de stijging met de stroom meegaat', 'Ongeveer 30%, omdat de grond de rest opneemt', 'Gelijk, omdat de grond de temperatuur bepaalt'],
          answer: 'Ongeveer de helft, omdat de stijging met het kwadraat van de stroom meegaat',
          hint: 'De stijging gaat mee met het kwadraat van de stroom.',
          why: 'De temperatuurstijging groeit met het kwadraat van de stroom, en 0,7 in het kwadraat is ongeveer 0,5, dus 70% van de stroom geeft ongeveer de helft van de stijging.',
        },
        {
          q: 'Een zwaar belaste kabel ligt in zand. In een lange droge zomer ontstaat uitdroging rond de kabel. Wat is dat?',
          options: ['Vocht dat uit de eigen isolatie van de kabel trekt', 'Warmte die vocht van de kabel weg duwt', 'Water dat wegloopt nadat de sleuf is gedicht', 'Olie die uit een oude GPLK-kabel lekt'],
          answer: 'Warmte die vocht van de kabel weg duwt',
          why: 'De uitgedroogde grond geleidt warmte slechter, dus de kabel wordt nog heter.',
        },
        {
          q: 'Een netbeheerder laat naast een zwaar belast MS-tracé een glasvezel voor DTS meelopen. Wat voegt DTS toe aan het tracé?',
          options: ['Elke meter een temperatuurmeting', 'Een meting van partiële ontlading langs het tracé', 'Automatisch afschakelen bij oververhitting', 'Een tweede, parallelle kabel als reserve'],
          answer: 'Elke meter een temperatuurmeting',
          why: 'Een glasvezel langs de kabel meet de temperatuur over de hele lengte, zodat je het echte hete punt kent.',
        },
        {
          q: 'Koppel elke factor aan het effect op de belastbaarheid van een kabel.',
          kind: 'match',
          pairs: [
            ['Droge zandgrond', 'Geleidt warmte slecht, dus een lagere belastbaarheid'],
            ['Vochtige grond', 'Voert warmte af, dus een hogere belastbaarheid'],
            ['Warmteleiding of kabel ernaast', 'Vraagt een reductiefactor'],
            ['DTS-glasvezel', 'Laat de temperatuur elke meter zien'],
          ],
          why: 'Grond en buren bepalen hoe goed de warmte de kabel verlaat. Een DTS-glasvezel verandert de belastbaarheid zelf niet, maar laat de echte temperatuur zien zodat je de aannames kunt toetsen.',
        },
        {
          q: 'Maak de zin af.',
          kind: 'gap',
          text: 'De ___ meter bepaalt de belastbaarheid van het hele tracé.',
          accept: ['zwakste'],
          choices: ['zwakste', 'diepste', 'nieuwste', 'langste'],
          why: 'Het heetste stuk begrenst het tracé: één droog stuk, een kruising of een warmteleiding verlaagt de belastbaarheid van het hele tracé.',
        },
      ],
      practice: [
        {
          q: 'Een klant vraagt of een kabel “van 300 A” op zijn nieuwe tracé ook 300 A kan voeren. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Ja, zolang de geleider niet boven 90 °C komt', 'Ja, de belastbaarheid hoort bij de kabel en is overal gelijk', 'Nee, een kabel voert in de praktijk hooguit de helft van zijn tabelwaarde', 'Dat hangt af van de ligging: diepte, grond en naburige kabels bepalen de belastbaarheid'],
          answer: 'Dat hangt af van de ligging: diepte, grond en naburige kabels bepalen de belastbaarheid',
          close: 'Ja, zolang de geleider niet boven 90 °C komt',
          why: 'De 300 A geldt voor de aannames van de tabel. Op het echte tracé bepalen diepte, grond en naburige kabels hoe goed de warmte weg kan, en dus bij welke stroom de geleider 90 °C haalt. De grens van 90 °C klopt, maar zegt nog niet welke stroom daarbij hoort.',
        },
      ],
      situation: {
        scene: 'Je zit in een congestieteam bij een regionale netbeheerder. Een engineer stelt voor dynamische belastbaarheid met DTS toe te passen op tien MS-kabeltracés met congestie, om 10 tot 15% capaciteit vrij te spelen, in plaats van nieuwe kabels te leggen die vier jaar kosten.',
        ask: 'Wat vraag je?',
        model: 'Waar zit op elk tracé het hete punt, en is dat gemeten of aangenomen? Hoeveel capaciteit speelt DTS in de praktijk vrij, ’s zomers en ’s winters? Wie in het bedrijfsvoeringscentrum grijpt in als een kabel zijn grens nadert, en hoe: omschakelen, of flexibele klanten terugregelen? En vertraagt dit de nieuwe kabels, of overbrugt het de vier jaar tot ze er zijn?',
        rubric: [
          'Vraagt naar de hete punten en de basis van de belastbaarheid',
          'Vraagt wie op de metingen ingrijpt en hoe',
          'Ziet dynamische belastbaarheid als brug, niet als vervanging van verzwaring',
        ],
      },
      sayIt: 'Leg een congestiemanager in 60 seconden uit waarom dezelfde kabel op de ene plek meer stroom aankan dan op de andere.',
      terms: [
        { term: 'Stroombelastbaarheid', def: 'De stroom die een kabel continu kan voeren zonder dat de geleider te heet wordt; hangt af van grond, diepte en buren.' },
        { term: 'Thermische bodemweerstand', def: 'Hoe slecht de grond warmte geleidt, in K·m/W; zo’n 1 voor vochtige grond, 2,5 of meer voor droog zand.' },
        { term: 'Uitdroging', def: 'Een hete kabel die vocht uit de grond eromheen duwt, zodat de grond meer isoleert en de kabel heter wordt.' },
        { term: 'Reductiefactor', def: 'Factor onder 1 op de belastbaarheid voor warmte van kruisingen, naburige kabels of extra diepte.' },
        { term: 'Dynamische belastbaarheid', def: 'Belasting toestaan op basis van echte temperatuur- en belastingdata in plaats van een vaste tabelwaarde.' },
        { term: 'DTS', def: 'Distributed temperature sensing: een glasvezel langs de kabel die elke meter de temperatuur meet.' },
      ],
    },
    // Onderwerp: Aansluitingen, standaarden en levering
    {
      id: 'eng.transformers.connections',
      gist: 'Een nieuwe aansluiting kent vijf stappen en de doorlooptijd is vooral wachten, niet het werk zelf, vaak maar één of twee dagen op locatie.',
      title: 'Wat een nieuwe aansluiting vraagt',
      pre: [
        {
          q: 'Welke fase duurt bij een gewone nieuwe zakelijke aansluiting meestal het langst?',
          options: ['Het graven, kabel leggen en aansluiten op locatie', 'De aanvraag behandelen en de papieren controleren', 'De werkvoorbereiding: vergunningen, materiaal, planning', 'De meter plaatsen, testen en officieel in bedrijf nemen bij de klant'],
          answer: 'De werkvoorbereiding: vergunningen, materiaal, planning',
          why: 'Het werk in de straat kost vaak dagen; vergunningen, afstemming en materiaal kunnen maanden kosten.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Vijf stappen naar een aansluiting',
          teach: [
            'Een nieuwe aansluiting gaat door vijf stappen. Aanvraag: de klant vraagt aan, voor kleine aansluitingen meestal online. Capaciteitscheck: de netbeheerder kijkt of er ruimte is in het net; in congestiegebieden, waar het net vol zit, kan de aanvraag in een wachtrij komen.\n\nOntwerp: het tracé, de kabel, en of er een nieuw netstation of een MS-aansluiting nodig is. Werkvoorbereiding: vergunningen, KLIC, materiaal, ploegplanning. Uitvoering: graven, kabel leggen, moffen, aansluiten, meter, en in bedrijf nemen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'size',
          title: 'De grootte bepaalt de route',
          teach: [
            'De grootte bepaalt de route. Kleinverbruik, aansluitingen tot 3 × 80 A (drie fasen van 80 A, zo’n 55 kVA), komt op de LS-kabel in de straat. Grotere aansluitingen krijgen een zware LS-kabel rechtstreeks uit het netstation.\n\nBoven ruwweg een paar honderd kVA krijgt de klant meestal een MS-aansluiting met een MS-ruimte: een ruimte in of naast het gebouw van de klant met de MS-installatie (switchgear) van de netbeheerder. Dat vraagt veel meer ontwerp en afstemming.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'wait',
          title: 'Waar de doorlooptijd blijft',
          teach: [
            'Het werk zelf is kort, vaak één of twee dagen op locatie. De doorlooptijd, de kalendertijd van aanvraag tot werkende aansluiting, is vooral wachten: op de capaciteitscheck, een graafvergunning van de gemeente, materiaal of een vrije ploeg. Herstelwerk, als het ontwerp niet klopt met de straat, kost weken extra.\n\nIn de werkvoorbereiding zit vaak een groot deel van die doorlooptijd. Eén ontbrekende vergunning of een transformator die niet op voorraad is, en het werk ligt stil (zie Transformatoren inkopen voor levertijden).',
          ],
          example: {
            kind: 'worked',
            text: 'Een supermarkt vraagt een aansluiting van 3 × 250 A aan. Aanvraag behandelen: 2 weken. Capaciteitscheck: 1 week, er is ruimte in het netstation.\n\nOntwerp: 3 weken, een nieuwe LS-kabel van 180 m vanaf het netstation. Werkvoorbereiding: 8 weken, vooral de gemeentelijke vergunning om onder een fietspad door te graven.\n\nUitvoering: ingepland over 4 weken, 2 dagen op locatie. Totaal: 2 + 1 + 3 + 8 + 4 = 18 weken, voor 2 dagen werk in de straat. De vergunning tijdens het ontwerp aanvragen had tot 3 weken gescheeld.',
          },
          ask: ['r0'],
        },
        {
          id: 'terms',
          title: 'Aansluittermijnen',
          teach: [
            'De aansluittermijn is de tijd die de netbeheerder heeft om te leveren. De vaste wettelijke termijn van 18 weken is in februari 2025 geschrapt; ook de Energiewet, die op 1 januari 2026 de Elektriciteitswet 1998 verving, vraagt alleen een “redelijke termijn”, en bij congestie mag het langer duren.\n\nVoor grote aansluitingen gelden sinds 1 januari 2025 termijnen van de ACM, nu in de Systeemcode elektriciteit (tot 21 februari 2026 de Netcode): 26 weken voor eenvoudige klussen, 52 voor middelzware, plus een begrensde regionale wachttijd; complexe krijgen maatwerk.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'improve',
          title: 'Wat je eerst verbetert',
          teach: [
            'Daarom is de werkvoorbereiding een logisch verbeterdoel: standaardpakketten, vergunningen aanvragen tijdens het ontwerp, en de locatie checken voordat de ploeg komt.\n\nTypische fouten: een ontwerp op oude kaarten, een vergunning die pas wordt aangevraagd als al het andere klaar is, een ploeg die het tracé geblokkeerd vindt. Een scherpe vraag: “Van alle weken die deze aansluiting duurde, in hoeveel werkte er echt iemand aan?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De ploeg staat er twee dagen. Het gaat om de achttien weken eromheen.”',
      recall: [
        {
          q: 'Aanvraag 2 weken, ontwerp 3 weken, werkvoorbereiding 8 weken, wachten op een ploeg 4 weken, na elkaar. Wat is de totale doorlooptijd, in weken?',
          number: 17,
          tolerance: 0.5,
          unit: 'weken',
          hint: 'De stappen lopen na elkaar, dus tel hun weken op.',
          why: '2 + 3 + 8 + 4 = 17 weken.',
        },
        {
          q: 'Hoe wordt een kleine aansluiting tot 3 × 80 A meestal aangesloten?',
          options: ['Rechtstreeks op de MS-ring in de straat', 'Op de LS-kabel in de straat', 'Op een eigen kleine transformator ter plaatse', 'Op het hoogspanningsnet van TenneT'],
          answer: 'Op de LS-kabel in de straat',
          why: 'Kleine aansluitingen hangen aan het lokale LS-net.',
        },
        {
          q: 'Wat krijgt een grote klant van een paar honderd kVA of meer meestal?',
          options: ['Een gewone huisaansluiting van 3 × 25 A, als een woning', 'Twee of drie aansluitingen van 3 × 80 A naast elkaar', 'Een directe aansluiting op het 150 kV-net van TenneT', 'Een MS-aansluiting met een eigen station of MS-ruimte'],
          answer: 'Een MS-aansluiting met een eigen station of MS-ruimte',
          why: 'Boven een paar honderd kVA worden LS-kabels onpraktisch.',
        },
        {
          q: 'Welke maatregel maakt de doorlooptijd van aansluitingen het vaakst korter?',
          options: ['Vergunningen eerder aanvragen, parallel aan het ontwerp', 'Meer veldploegen aannemen om sneller te graven en kabel te leggen', 'Een dikkere kabel gebruiken dan het ontwerp vraagt', 'De klant vragen een latere datum te accepteren'],
          answer: 'Vergunningen eerder aanvragen, parallel aan het ontwerp',
          why: 'Wachten op vergunningen is vaak de langste stap; parallel werken scheelt weken.',
        },
        {
          q: 'Zet de vijf stappen van een nieuwe aansluiting op volgorde.',
          kind: 'order',
          items: [
            'Aanvraag',
            'Capaciteitscheck',
            'Ontwerp',
            'Werkvoorbereiding',
            'Uitvoering',
          ],
          why: 'De klant vraagt aan, de netbeheerder checkt de capaciteit, ontwerpt het tracé, bereidt het werk voor met vergunningen en materiaal, en daarna voert de ploeg het uit.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Aansluittermijn', 'De tijd die de netbeheerder heeft om te leveren'],
            ['Doorlooptijd', 'Kalendertijd van aanvraag tot werkende aansluiting'],
            ['26 weken', 'ACM-termijn voor een eenvoudige grote aansluiting'],
            ['52 weken', 'ACM-termijn voor een middelzware grote aansluiting'],
          ],
          why: 'De termijn is wat de netbeheerder heeft, de doorlooptijd wat de klant ziet. Grote aansluitingen hebben ACM-termijnen van 26 weken voor eenvoudige klussen en 52 voor middelzware, plus een begrensde regionale wachttijd.',
        },
      ],
      practice: [
        {
          q: 'Een klant met een kleine zakelijke aansluiting zegt dat de netbeheerder wettelijk binnen 18 weken moet leveren. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Dat geldt nog voor kleine aansluitingen; grote aansluitingen hebben nu ACM-termijnen', 'Die vaste termijn is in 2025 geschrapt; de wet vraagt nu een redelijke termijn, en bij congestie mag het langer duren', 'Dat klopt: 18 weken geldt voor kleine en grote aansluitingen', 'Er geldt helemaal geen termijn meer voor de netbeheerder'],
          answer: 'Die vaste termijn is in 2025 geschrapt; de wet vraagt nu een redelijke termijn, en bij congestie mag het langer duren',
          close: 'Dat geldt nog voor kleine aansluitingen; grote aansluitingen hebben nu ACM-termijnen',
          why: 'De vaste wettelijke termijn van 18 weken is in februari 2025 geschrapt. Voor kleine aansluitingen vraagt de wet nu een redelijke termijn; grote aansluitingen hebben de ACM-termijnen van 26 en 52 weken. Een termijn is er dus nog wel, alleen geen vaste.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een manager wil de doorlooptijd van aansluitingen verkorten en stelt voor 20 extra monteurs aan te nemen.',
        ask: 'Wat vraag je?',
        model: 'Waar zit de doorlooptijd eigenlijk? Als een aansluiting 20 weken duurt en de ploeg twee dagen op locatie staat, verkorten extra monteurs alleen het wachten op een ploeg. Kunnen we 30 recente klussen nemen en per stap de weken in kaart brengen: aanvraag, capaciteitscheck, ontwerp, werkvoorbereiding, uitvoering? Dan weten we of de bottleneck in het veld zit of op kantoor.',
        rubric: [
          'Zet de tijd op locatie naast de totale doorlooptijd',
          'Stelt voor de weken per stap in kaart te brengen op echte klussen',
          'Checkt of de bottleneck veldcapaciteit of voorbereiding is',
        ],
      },
      sayIt: 'Leg een zakelijke klant in 60 seconden uit waarom zijn aansluiting maanden duurt terwijl het werk twee dagen is.',
      terms: [
        { term: 'Capaciteitscheck', def: 'Toets of het net ruimte heeft voor een nieuwe aansluiting; in congestiegebieden kan de aanvraag wachten.' },
        { term: 'Werkvoorbereiding', def: 'Vergunningen, kaarten, materiaal en planning vóór de uitvoering.' },
        { term: 'Doorlooptijd', def: 'Kalendertijd van aanvraag tot werkende aansluiting, inclusief wachten.' },
        { term: 'Aansluittermijn', def: 'De tijd die een netbeheerder heeft om een aansluiting te leveren: wettelijk een “redelijke termijn”; de vaste 18 weken is in 2025 geschrapt.' },
        { term: 'Kleinverbruik', def: 'Aansluitingen tot 3 × 80 A, op de LS-kabel in de straat.' },
        { term: 'MS-ruimte', def: 'Een ruimte met MS-apparatuur, vaak in een gebouw of bij een grote klant.' },
      ],
    },
    {
      id: 'eng.transformers.standard',
      gist: 'Netbeheerders standaardiseren stations, aansluitingen en inkoop om met minder engineering meer klussen te doen; de prijs is soms overdimensionering.',
      title: 'Standaardisatie',
      pre: [
        {
          q: 'Een netbeheerder stapt over van netstations op maat naar een paar standaardtypes. Wat is meestal de grootste winst?',
          options: ['Sneller ontwerpen, inkopen en bouwen bij volume', 'Het station past beter bij zijn eigen specifieke locatie', 'Minder klanten hebben nog een aansluiting nodig', 'Transformatoren gaan langer mee doordat ze koeler draaien'],
          answer: 'Sneller ontwerpen, inkopen en bouwen bij volume',
          why: 'Standaardontwerpen schrappen ontwerpuren, maken grote bestellingen mogelijk en maken het werk routine.',
        },
      ],
      parts: [
        {
          id: 'catalogue',
          title: 'Catalogus in plaats van ontwerp',
          teach: [
            'Met meer werk dan mensen gaan netbeheerders als Enexis, Liander en Stedin standaardiseren. Een standaard netstation is een prefab kiosk, een kleine behuizing van beton of staal, met een vaste MS-installatie, een transformator van 400 of 630 kVA en een standaard LS-rek, het frame met de zekeringen voor de straatkabels.\n\nIn plaats van elk station te ontwerpen kiest de ontwerper een type uit een catalogus.',
          ],
          ask: ['r6'],
        },
        {
          id: 'sizes',
          title: 'Standaardaansluitingen',
          teach: [
            'Ook aansluitingen zijn gestandaardiseerd: een vaste set groottes voor kleine aansluitingen (3 × 25 A, 3 × 35 A, tot 3 × 80 A) en standaardontwerpen voor MS-klantaansluitingen.\n\nHoe meer klussen een standaard volgen, hoe minder engineering elke klus vraagt en hoe minder verrassingen er op locatie zijn. Monteurs leren één manier van werken, en reservedelen passen overal.',
          ],
          ask: ['r5'],
        },
        {
          id: 'buying',
          title: 'Raamovereenkomsten en series',
          teach: [
            'De inkoop verandert mee. Netbeheerders sluiten een raamovereenkomst: een contract voor meerdere jaren met vaste specificaties en prijzen, waaronder ze volumes afroepen als dat nodig is.\n\nNetbeheerders stemmen ook onderling specificaties af, zodat leveranciers kunnen overstappen op serieproductie: hetzelfde product in grote series maken. Dat verkort de levertijd (delivery time) en scheelt fouten. Sinds zo’n 2021 lopen levertijden van transformatoren vaak op tot een jaar of meer, dus voorspelbare volumes tellen.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'cost',
          title: 'De prijs van een standaard',
          teach: [
            'De prijs is overdimensionering: een standaard is op een bepaalde plek soms groter of duurder dan een ontwerp op maat, bijvoorbeeld 630 kVA waar vandaag 400 genoeg is. Over honderden klussen is dat meestal de moeite waard, en de extra ruimte wordt vaak gebruikt zodra warmtepompen en auto’s komen.\n\nExperts zijn het oneens over hoe weinig types genoeg is: te weinig en je overdimensioneert overal, te veel en de standaard is geen standaard meer.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder bouwt 300 nieuwe netstations per jaar. Een ontwerp op maat kost zo’n 40 engineeringuren; met een standaardtype kost kiezen en aanpassen zo’n 8 uur. De besparing is zo’n 9.600 uur per jaar, ruwweg zes fulltime ontwerpers.\n\nStandaardtransformatoren die per jaar besteld worden, komen ook sneller binnen. De keerzijde: op sommige plekken komt een standaardstation van 630 kVA waar 400 kVA genoeg was geweest, maar dat laat ook ruimte voor toekomstige warmtepompen en auto’s.',
          },
          ask: ['r1', 'r0'],
        },
        {
          id: 'discipline',
          title: 'Discipline en uitzonderingen',
          teach: [
            'Het lastige is discipline. Elke uitzondering (“dit geval is bijzonder”) brengt ontwerpuren en voorraadproblemen terug. Een goede standaard heeft een uitzonderingsproces: een vaste manier om een afwijking aan te vragen, goed te keuren en vast te leggen, met de reden erbij.\n\nEen scherpe vraag: “Welk deel van de klussen van vorig jaar volgde de standaard zonder aanpassingen?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet er gewoon een standaard 630 neer. Bouwt sneller, en over vijf jaar heb je hem toch nodig.”',
      recall: [
        {
          q: 'Een netbeheerder ontwerpt 250 stations per jaar. Een standaard bespaart 30 ontwerpuren per station. Hoeveel ontwerpuren per jaar wordt er bespaard?',
          number: 7500,
          tolerance: 10,
          unit: 'uur',
          hint: 'Vermenigvuldig het aantal stations met de bespaarde uren per station.',
          why: '250 × 30 = 7.500 uur.',
        },
        {
          q: 'Wat is het grootste nadeel van standaardstations?',
          options: ['Ze zijn duurder in onderhoud dan stations op maat', 'Hier en daar zijn ze groter dan nodig', 'Ze vragen meer ontwerpuren per station', 'De ACM, de toezichthouder, staat ze niet toe'],
          answer: 'Hier en daar zijn ze groter dan nodig',
          why: 'Een standaard past de meeste gevallen goed, maar niet elk geval perfect; sommige plekken krijgen meer capaciteit dan ze vandaag nodig hebben.',
        },
        {
          q: 'Waarom stemmen netbeheerders specificaties met elkaar af?',
          options: ['Omdat de wet één leverancier verplicht stelt', 'Omdat de toezichthouder gelijke specificaties voorschrijft', 'Zodat leveranciers in serie en sneller maken', 'Zodat ze monteurs en busjes kunnen delen'],
          answer: 'Zodat leveranciers in serie en sneller maken',
          why: 'Gedeelde specificaties geven leveranciers grotere, voorspelbare volumes.',
        },
        {
          q: 'Wat ondermijnt een standaard het vaakst?',
          options: ['Te weinig types in de catalogus om uit te kiezen', 'Leveranciers die hun product zonder bericht wijzigen', 'Slecht weer dat het bouwen op locatie vertraagt', 'Veel uitzonderingen zonder helder proces'],
          answer: 'Veel uitzonderingen zonder helder proces',
          why: 'Elke uitzondering brengt maatwerk en voorraadproblemen terug.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Prefab kiosk', 'Kleine behuizing van beton of staal als standaardtype'],
            ['Raamovereenkomst', 'Contract voor meerdere jaren met vaste specificaties en prijzen'],
            ['Serieproductie', 'Hetzelfde product in grote series maken'],
            ['Uitzonderingsproces', 'Vaste manier om een afwijking aan te vragen, goed te keuren en vast te leggen'],
          ],
          why: 'Een standaard werkt via een catalogus van prefab kiosken, raamovereenkomsten die leveranciers voorspelbare volumes geven voor serieproductie, en een uitzonderingsproces dat afwijkingen onder controle houdt.',
        },
        {
          q: 'Wat levert een standaard op? Kies alles wat past.',
          kind: 'all',
          options: ['Minder engineering per klus', 'Minder verrassingen op locatie', 'Monteurs die één manier van werken leren', 'Reservedelen die op veel plekken passen', 'Geen uitzonderingsregels meer nodig'],
          answers: ['Minder engineering per klus', 'Minder verrassingen op locatie', 'Monteurs die één manier van werken leren', 'Reservedelen die op veel plekken passen'],
          why: 'Hoe meer klussen een standaard volgen, hoe minder engineering elke klus vraagt en hoe minder verrassingen er op locatie zijn. Monteurs leren één manier van werken en onderdelen passen. De standaard heeft nog steeds een uitzonderingsproces nodig.',
        },
        {
          q: 'Een ontwerper begint aan een nieuw netstation. Wat verandert een standaard voor hem?',
          options: ['Hij kiest een type uit een catalogus in plaats van het station te ontwerpen', 'Hij ontwerpt het station maar gebruikt een standaardkabel', 'Hij bestelt eerst de transformator en ontwerpt daarna', 'Hij kopieert het dichtstbijzijnde bestaande station op de kaart'],
          answer: 'Hij kiest een type uit een catalogus in plaats van het station te ontwerpen',
          why: 'Met een standaard kiest de ontwerper een prefab type uit een catalogus, dus elk station kost uren om te kiezen en aan te passen in plaats van een volledig ontwerp.',
        },
      ],
      practice: [
        {
          q: 'Een projectleider vraagt voor een krappe binnenstadslocatie een kleiner station dan de standaard. Wat is de beste reactie?',
          kind: 'best',
          options: ['Goedkeuren: binnensteden zijn bijzonder, dus daar geldt de standaard niet', 'Weigeren: een standaard staat geen afwijkingen toe', 'De afwijking laten aanvragen via het uitzonderingsproces, met de reden, zodat ze wordt goedgekeurd en vastgelegd', 'De monteurs ter plaatse een passende oplossing laten bedenken'],
          answer: 'De afwijking laten aanvragen via het uitzonderingsproces, met de reden, zodat ze wordt goedgekeurd en vastgelegd',
          close: 'Goedkeuren: binnensteden zijn bijzonder, dus daar geldt de standaard niet',
          why: 'Een krappe locatie kan een echte uitzondering zijn, maar die loopt via het proces: aanvragen, goedkeuren en vastleggen met de reden. Zo blijft zichtbaar hoe vaak de standaard niet past. Zonder proces wordt elke binnenstad een ontwerp op maat.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder in een project om MS-klantaansluitingen te standaardiseren. Ontwerpers zeggen: “Elke klant is anders, een standaard werkt niet.”',
        ask: 'Hoe reageer je?',
        model: 'Laten we naar de laatste 50 MS-aansluitingen kijken: hoeveel waren echt anders, en hoeveel waren varianten van drie of vier types? Als 80% in een paar standaarden past, ontwerpen we die één keer en gebruiken we de tijd van de ontwerpers voor de 20% die echt bijzonder is. Kunnen we een eenvoudig uitzonderingsproces opzetten, zodat “deze is anders” een keuze met een reden wordt?',
        rubric: [
          'Toetst de bewering met data van recente klussen',
          'Richt de standaard op het grootste deel van de gevallen',
          'Stelt een helder uitzonderingsproces voor',
        ],
      },
      sayIt: 'Leg een ontwerper in 60 seconden uit waarom standaardiseren tijd bespaart, ook al is niet elke standaard perfect voor elk geval.',
      terms: [
        { term: 'Standaard netstation', def: 'Een prefab type netstation met vaste MS-installatie, transformatorgrootte en LS-rek, gekozen uit een catalogus.' },
        { term: 'Raamovereenkomst', def: 'Contract voor meerdere jaren met vaste specificaties en prijzen, waaronder volumes worden afgeroepen.' },
        { term: 'Serieproductie', def: 'Hetzelfde product in grote series maken, wat de levertijd van leveranciers verkort.' },
        { term: 'Overdimensionering', def: 'Meer capaciteit plaatsen dan een plek vandaag nodig heeft: de prijs van een standaard.' },
        { term: 'Uitzonderingsproces', def: 'Een vaste manier om afwijkingen van de standaard aan te vragen, goed te keuren en vast te leggen.' },
      ],
    },
    {
      id: 'eng.transformers.procurement',
      gist: 'Netbeheerders als Enexis wegen bij transformatorinkoop meer dan prijs, onder meer verliezen, leveringsketen en total cost of ownership, en spreiden leverrisico over meerdere leveranciers.',
      title: 'Transformatoren inkopen: specificatie, aanbesteding en levering',
      pre: [
        {
          q: 'In 2026 koos Enexis vijf leveranciers uit verschillende landen voor zijn jaarlijkse behoefte van zo’n 2.700 distributietransformatoren. Wat is de belangrijkste reden om meerdere leveranciers te gebruiken in plaats van alleen de goedkoopste?',
          options: ['De EU verbiedt één leverancier voor netbeheerders', 'Meerdere leveranciers drukken de prijs vanzelf', 'Geen leverancier maakt het hele assortiment transformatoren', 'Het spreidt het risico van late leveringen'],
          answer: 'Het spreidt het risico van late leveringen',
          why: 'Met meerdere fabrieken in meerdere landen legt een probleem bij één leverancier niet alle projecten stil; Enexis noemde leveringszekerheid als reden.',
        },
      ],
      parts: [
        {
          id: 'spec',
          title: 'Specificatie en Europese aanbesteding',
          teach: [
            'Netbeheerders kopen distributietransformatoren per duizend in; Enexis alleen verwacht er zo’n 2.700 per jaar bij te plaatsen. Het begint met een technische specificatie: vermogens, spanningen, verliezen, geluid, tank, olie, tests en documenten, vaak afgestemd tussen Nederlandse netbeheerders zodat leveranciers in serie kunnen bouwen.\n\nNetbeheerders vallen onder de speciale sectoren, dus inkoop boven de Europese drempel gaat via een Europese aanbesteding (tender) onder de Speciale-sectorenrichtlijn (Utilities Directive, 2014/25/EU), in Nederland uitgewerkt in de Aanbestedingswet 2012.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Gunningscriteria en multi-sourcing',
          teach: [
            'De gunningscriteria gaan verder dan prijs. In zijn aanbesteding van 2026 woog Enexis energieverliezen, duurzaamheid en materiaalgebruik, de leveringsketen (supply chain), beheersing en traceerbaarheid, en total cost of ownership. Van 17 partijen die zich meldden, koos het vijf leveranciers in verschillende landen: multi-sourcing, om het risico van late of mislukte leveringen te spreiden.\n\nDe verliezen worden geprijsd met A- en B-waarden zoals in de les over verliezen; materialen en recyclebaarheid zijn een nieuwer criterium.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'fat',
          title: 'Fabriekstests en de FAT',
          teach: [
            'Vóór levering doorloopt elke transformator in de fabriek de routinetests van IEC 60076-1: wikkelweerstand, verhouding en schakelgroep, kortsluitspanning en belastingverliezen, nullastverliezen en -stroom, en diëlektrische tests. Bij een fabrieksacceptatietest (factory acceptance test, FAT) is de koper bij zulke tests, voor een eerste exemplaar of een steekproef. Typetests, zoals de opwarmproef, gebeuren één keer per ontwerp.\n\nGemeten verliezen boven de gegarandeerde waarden kunnen een boete opleveren, of afkeur als de Ecodesigngrenzen niet gehaald worden.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'delivery',
          title: 'Levertijden',
          teach: [
            'De levertijd, van bestelling tot transformator op locatie, liep na 2021 hard op: op het hoogtepunt in 2023–2024 vaak een jaar of meer voor distributietransformatoren, en twee tot vier jaar voor grote vermogenstransformatoren. Elektrisch staal, koper en testcapaciteit waren de knelpunten. De cijfers verschuiven elk jaar, dus vraag het leveranciers, niet oude rapporten.\n\nHet werkt als de levertijd van een reservedeel in Betrouwbaarheid en assetstrategie: hoe langer hij is, hoe meer transformatoren er in de pijplijn zitten en hoe eerder je moet bestellen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder plaatst zo’n 50 distributietransformatoren per week. De bevestigde levertijd is 52 weken. Eén van zijn vier leveranciers, die normaal een kwart van het volume levert, meldt dat zijn fabriek na een brand 10 weken niets levert. Het magazijn heeft 300 transformatoren. Om bij te blijven staan er steeds zo’n 2.600 in bestelling, 52 weken verbruik; het gat door de brand is zo’n 125 stuks.',
            ask: 'Is de voorraad genoeg, en wat kan de netbeheerder doen?',
            reveal: 'De 300 op voorraad dekken het gat van zo’n 125, maar laten weinig over voor storingen. Opties: extra afroepen bij de andere drie leveranciers onder hun raamovereenkomsten, niet-dringende vervangingen uitstellen ten gunste van nieuwe aansluitingen, en transformatoren tussen regio’s poolen. Toets daarna of vier leveranciers en 300 stuks genoeg buffer zijn.',
          },
          ask: ['r0'],
        },
        {
          id: 'prices',
          title: 'Prijsclausules en fouten',
          teach: [
            'Ook prijsclausules tellen: koper- en staalprijzen bewegen, dus contracten indexeren ze vaak (zie materiaalindexclausules in Kostprijs en investeringen). Experts zijn het oneens: één groot contract voor een lage prijs, of meerdere kleinere voor weerbaarheid.\n\nTypische fouten: een specificatie die per regio net anders is, wat serieproductie doodt; geen capaciteit gereserveerd bij de leverancier; een FAT overgeslagen onder tijdsdruk. Een scherpe vraag: “Hoeveel transformatoren staan er nu in bestelling, en wat zijn hun bevestigde leverdata?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Het ontwerp is klaar, de ploeg is geboekt, en de transformator komt over 40 weken. We hadden hem vorig voorjaar moeten afroepen.”',
      recall: [
        {
          q: 'De levertijd loopt op van 30 naar 52 weken terwijl het weekverbruik gelijk blijft. Wat gebeurt er met het aantal transformatoren dat in bestelling moet staan?',
          options: ['Het stijgt in de pas met de levertijd: er staan meer weken verbruik in bestelling', 'Het blijft gelijk, omdat het verbruik per week niet verandert', 'Het daalt, omdat leveranciers bij een lange levertijd beter plannen', 'Het stijgt met het kwadraat van de levertijd'],
          answer: 'Het stijgt in de pas met de levertijd: er staan meer weken verbruik in bestelling',
          hint: 'De pijplijn bevat evenveel weken verbruik als de levertijd.',
          why: 'Het aantal transformatoren in de pijplijn is het weekverbruik maal de levertijd, dus een langere levertijd betekent evenredig meer in bestelling, en eerder bestellen.',
        },
        {
          q: 'Een netbeheerder wil vóór de levering zelf zien dat een geproduceerde transformator aan het contract voldoet. Welke test is de fabrieksacceptatietest (FAT)?',
          options: ['Tests in de fabriek, bijgewoond door de koper', 'Een typetest die één keer per ontwerp gebeurt', 'Een veldtest nadat de transformator op locatie staat', 'De controle dat een aanbesteding aan de EU-regels voldoet'],
          answer: 'Tests in de fabriek, bijgewoond door de koper',
          why: 'De koper is bij routinetests, zoals verliezen en verhouding, voordat de transformator de fabriek verlaat.',
        },
        {
          q: 'Welke EU-regels gelden als een Nederlandse netbeheerder transformatoren boven de drempel aanbesteedt?',
          options: ['De Speciale-sectorenrichtlijn (2014/25/EU)', 'De Ecodesignverordening voor verliezen', 'Geen: netbeheerders kopen vrij in', 'De Machineverordening voor technische apparatuur'],
          answer: 'De Speciale-sectorenrichtlijn (2014/25/EU)',
          why: 'Netbeheerders vallen onder de speciale sectoren; boven de drempel moeten ze volgens die richtlijn aanbesteden. Ecodesign stelt de verliesgrenzen, niet de procedure.',
        },
        {
          q: 'Waarom indexeren kopers in een raamcontract vaak de koper- en staalprijzen?',
          options: ['De wet eist een vaste prijs voor metalen', 'Die bewegen veel over een contract van jaren', 'Het maakt de transformatoren zuiniger in gebruik', 'De leverancier moet dan sneller leveren'],
          answer: 'Die bewegen veel over een contract van jaren',
          why: 'Een indexclausule deelt het prijsrisico, zodat leveranciers er geen grote marge voor hoeven op te tellen.',
        },
        {
          q: 'Zet de fasen van het inkopen van distributietransformatoren op volgorde.',
          kind: 'order',
          items: [
            'Technische specificatie, afgestemd tussen netbeheerders',
            'Europese aanbesteding en gunning op meerdere criteria',
            'Raamovereenkomst en bestellingen in volumes',
            'Fabrieksacceptatietest, bijgewoond door de koper',
            'Levering op locatie',
          ],
          why: 'De specificatie komt eerst en wordt afgestemd zodat leveranciers in serie kunnen bouwen. De aanbesteding gunt op meer dan prijs, de raamovereenkomst regelt de bestellingen, en de fabriekstests komen voordat de transformator vertrekt.',
        },
        {
          q: 'Koppel elke test aan wat het is.',
          kind: 'match',
          pairs: [
            ['Routinetest', 'Gebeurt bij elke transformator in de fabriek, zoals verliezen en verhouding'],
            ['Typetest', 'Gebeurt één keer per ontwerp, zoals de opwarmproef'],
            ['FAT', 'Routinetests die de koper bijwoont, voor een eerste exemplaar of een steekproef'],
            ['Verliezen boven de garantie', 'Kunnen een boete geven, of afkeur boven de Ecodesigngrenzen'],
          ],
          why: 'Routinetests gebeuren bij elke transformator, typetests één keer per ontwerp, en bij een FAT is de koper erbij. Gemeten verliezen boven de gegarandeerde waarden hebben gevolgen in het contract.',
        },
      ],
      practice: [
        {
          q: 'Bij een aanbesteding is één leverancier 8% goedkoper dan de rest en kan hij het hele volume leveren. Wat is de beste keuze?',
          kind: 'best',
          options: ['Gunnen aan meerdere leveranciers, ook als dat iets duurder is, zodat één late fabriek niet al het werk stillegt', 'Gunnen aan de goedkoopste, met een stevige boeteclausule voor late levering', 'Gunnen aan de goedkoopste leverancier, want 8% op duizenden transformatoren scheelt miljoenen', 'Opnieuw aanbesteden tot de prijzen van de leveranciers dichter bij elkaar liggen'],
          answer: 'Gunnen aan meerdere leveranciers, ook als dat iets duurder is, zodat één late fabriek niet al het werk stillegt',
          close: 'Gunnen aan de goedkoopste, met een stevige boeteclausule voor late levering',
          why: 'Met levertijden van een jaar of meer kan één brand of staking bij een enkele leverancier honderden aansluitingen ophouden. Een boeteclausule geeft geld terug, maar geen transformatoren. Multi-sourcing kost iets meer en spreidt dat risico.',
        },
      ],
      situation: {
        scene: 'Je zit in een stuurgroep bij een regionale netbeheerder. Aansluitprojecten lopen vast omdat transformatoren te laat komen. Een manager stelt voor alle bestellingen naar de ene leverancier te verplaatsen die nu de kortste levertijd opgeeft.',
        ask: 'Wat zeg je?',
        model: 'De kortste offerte van vandaag houdt misschien geen stand als al ons volume daarheen gaat, en één leverancier zet elk project op het spel als die fabriek een probleem heeft. Kunnen we per leverancier bevestigde en echte leverdata vergelijken, onze pijplijn naast onze weekbehoefte zetten, en kijken of we vroeg genoeg bestellen? Extra afroepen bij de beste leveranciers binnen onze raamovereenkomsten en een gedeelde buffer helpen misschien meer dan alles in één mand.',
        rubric: [
          'Wijst op het risico van één leverancier',
          'Vraagt naar leverbetrouwbaarheid en pijplijn tegenover behoefte',
          'Stelt eerder bestellen, afroepen en een buffer voor',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom een transformator een jaar onderweg kan zijn en wat de netbeheerder eraan doet.',
      terms: [
        { term: 'Technische specificatie', def: 'Het document van de koper met vermogens, verliezen, tests en andere eisen waaraan elke aanbieding moet voldoen.' },
        { term: 'Speciale-sectorenrichtlijn', def: 'EU-richtlijn 2014/25/EU voor inkoop door nutsbedrijven zoals netbeheerders; boven een drempel is een Europese aanbesteding verplicht.' },
        { term: 'Fabrieksacceptatietest', def: 'FAT: de koper woont vóór levering tests in de fabriek bij.' },
        { term: 'Multi-sourcing', def: 'Hetzelfde product bij meerdere leveranciers kopen om het leverrisico te spreiden.' },
        { term: 'Levertijd', def: 'De tijd van bestellen tot de onderdelen er zijn; een langere levertijd vraagt meer voorraad.' },
      ],
    },
    {
      id: 'eng.transformers.wave',
      gist: 'Vervangingsgolf en uitbreiding komen tegelijk; spreid het werk op risico in plaats van alleen leeftijd, en bundel waar één klus beide oplost.',
      title: 'De vervangingsgolf en de uitbreiding',
      pre: [
        {
          q: 'Veel Nederlandse netstations zijn in de jaren zestig en zeventig gebouwd. Waarom is dat nu een planningsprobleem, los van de leeftijd zelf?',
          options: ['Hun vergunningen lopen in dezelfde jaren af', 'Ze zijn toen met een andere netspanning gebouwd', 'Hun transformatoren bevatten geen olie', 'Veel bereiken in dezelfde jaren hun einde'],
          answer: 'Veel bereiken in dezelfde jaren hun einde',
          why: 'Een bult in de leeftijdsopbouw betekent een bult vervangingen, bovenop de uitbreiding voor de energietransitie.',
        },
      ],
      parts: [
        {
          id: 'waves',
          title: 'Twee golven tegelijk',
          teach: [
            'Nederlandse netbeheerders hebben twee golven tegelijk. De vervangingsgolf (replacement wave): veel van het net is in de jaren zestig en zeventig gebouwd, dus de leeftijdsopbouw (age profile), hoeveel assets er per jaar geplaatst zijn, heeft een grote bult die nu 50 tot 60 jaar oud is. En de uitbreiding: de gezamenlijke Integrale Infrastructuurverkenning van de netbeheerders uit 2023 (II3050) schatte dat er tot 2050 zo’n 50.000 nieuwe transformatorstations en 100.000 km kabel nodig zijn, afhankelijk van het scenario.\n\nBeide trekken aan dezelfde mensen, transformatoren en ruimte in de straat.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen en hergebruik',
          teach: [
            'Alleen op leeftijd vervangen zou duizenden stations in dezelfde paar jaar betekenen. Health index en belastingdata (zie het onderwerp conditie) spreiden het werk op risico. De grootste hefboom is bundelen: waar een straat toch verzwaard moet worden, vervang je het oudste station door een groter standaardstation, zodat één klus beide oplost.\n\nHet werkt ook andersom: een transformator die bij opwaarderen weggaat en nog gezond is, kan elders opnieuw dienen, en dat kan tot een jaar levertijd schelen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder heeft 40.000 netstations. Hij wil er zo’n 600 per jaar op conditie vervangen, en moet zo’n 1.800 nieuwe of opgewaardeerde stations per jaar bouwen voor verzwaring en nieuwe aansluitingen. Eén ploeg bouwt of vervangt zo’n drie stations per week, over 46 werkweken. Samen zijn dat zo’n 2.400 klussen per jaar; één ploeg doet er zo’n 138, dus het plan vraagt ruwweg 18 ploegen. Uit een studie blijkt dat 30% van de te vervangen stations in straten staat die binnen vijf jaar ook verzwaard moeten worden.',
            ask: 'Wat levert bundelen op, en wat is de moeilijkere vraag achter dit plan?',
            reveal: 'Bundelen: 30% van de 600 vervangingen, zo’n 180, kan mee in verzwaringsklussen. Dat schrapt zo’n 180 klussen, ruim één ploeg, en die straten krijgen één keer een groter station in plaats van twee keer werk. De moeilijkere vraag is of die 18 ploegen er wel zijn, dus standaardontwerpen en opleiden tellen net zo zwaar als het budget.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'capacity',
          title: 'Capaciteit is de echte grens',
          teach: [
            'Capaciteit is de echte grens: ploegen, engineers, vergunningen en schakelmomenten, niet alleen geld. De toezichthouder ACM heeft gewaarschuwd dat netbeheerders niet alle geplande investeringen op tijd zullen uitvoeren.\n\nNetbeheerders antwoorden met standaardstations en -aansluitingen, raamovereenkomsten, prefab en modulaire bouw, eigen monteurs opleiden, en digitaal plannen. Maatschappelijk prioriteren, de regels over welke aansluitaanvragen voorgaan, staat in Netbedrijf en assetmanagement.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'materials',
          title: 'Ester en revisie',
          teach: [
            'Ook materiaalkeuzes veranderen. Natuurlijke ester, een transformatorvloeistof van plantaardige olie, is biologisch afbreekbaar en heeft een brandpunt (fire point) boven 300 °C, dus veiliger bij gebouwen, en papier in ester veroudert langzamer. Het is duurder en gedraagt zich anders in de kou.\n\nReviseren van een grote onderstationtransformator, drogen, nieuwe pakkingen en oliebehandeling, kan tien jaar of meer toevoegen als het papier nog goed is (check de DP); bij hermetische distributietransformatoren loont het zelden.',
          ],
          ask: ['r3'],
        },
        {
          id: 'speed',
          title: 'Snelheid tegen kwaliteit',
          teach: [
            'Experts zijn het oneens over snelheid tegenover kwaliteit: snel bouwen met minder ervaren ploegen kan de mof- en stationsstoringen van 2040 opleveren. Een ander debat: bouwen vóór de vraag uit, of wachten op vaste aanvragen en nieuwe congestie riskeren.\n\nEen scherpe vraag: “Welk deel van de vervangingen van volgend jaar is gebundeld met verzwaring, en wat zegt dat getal over onze planning?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Vervang dat station uit 1972 niet één op één. De straat moet over drie jaar verzwaard worden; zet er nu die 630 in.”',
      recall: [
        {
          q: 'Een netbeheerder heeft duizenden netstations uit de jaren zestig en zeventig. Waarom is elk jaar het aantal stations gedeeld door de gemiddelde levensduur vervangen niet genoeg?',
          options: ['De leeftijdsopbouw heeft een bult, dus veel stations komen in dezelfde paar jaar aan de beurt', 'Stations uit de jaren zestig en zeventig gaan langer mee dan nieuwere', 'De wet dwingt vervanging van een station af na 50 jaar', 'Nieuwe stations gaan korter mee, dus de gemiddelde levensduur daalt'],
          answer: 'De leeftijdsopbouw heeft een bult, dus veel stations komen in dezelfde paar jaar aan de beurt',
          hint: 'Kijk naar hoeveel assets er per jaar geplaatst zijn.',
          why: 'In een evenwichtssituatie vervang je per jaar het aantal stations gedeeld door de gemiddelde levensduur, maar de leeftijdsopbouw heeft een grote bult uit de jaren zestig en zeventig, dus in sommige jaren komen veel meer stations aan de beurt dan het gemiddelde.',
        },
        {
          q: 'Wat remt een programma voor vervanging en uitbreiding van netten in de praktijk meestal het sterkst?',
          options: ['Het ontbreken van standaardontwerpen voor stations en aansluitingen', 'De snelheid waarmee transformatoren in het veld slijten', 'De weigering van de toezichthouder om de investeringen goed te keuren', 'Ploegen, engineers, vergunningen en schakelmomenten'],
          answer: 'Ploegen, engineers, vergunningen en schakelmomenten',
          why: 'Capaciteit is de echte grens: ploegen, engineers, vergunningen en schakelmomenten, niet alleen geld. Netbeheerders werken al met standaardstations en standaardaansluitingen.',
        },
        {
          q: 'Een netbeheerder wil zijn vervangingsprogramma voor oude stations goedkoper maken door te bundelen. Wat is bundelen in zo’n programma?',
          options: ['Transformatoren per tien tegelijk bestellen', 'Vervangen en verzwaren in één en dezelfde klus', 'Stations van één leeftijdsgroep in één jaar vervangen', 'Onderbrekingen groeperen zodat klanten één brief krijgen'],
          answer: 'Vervangen en verzwaren in één en dezelfde klus',
          why: 'Waar een straat verzwaard moet worden, gaat het oude station er in dezelfde klus uit voor een groter: één keer graven, één onderbreking.',
        },
        {
          q: 'Bij een transformator in of naast een gebouw kiest een netbeheerder voor natuurlijke ester in plaats van minerale olie. Waarom?',
          options: ['Brandt minder snel en breekt af in de bodem', 'Het is goedkoper dan minerale olie', 'Er is geen stalen tank om de wikkelingen heen nodig', 'Het geleidt warmte slechter dan minerale olie'],
          answer: 'Brandt minder snel en breekt af in de bodem',
          why: 'Het brandpunt ligt boven 300 °C en het breekt af in de bodem, wat brand- en vervuilingsrisico verlaagt.',
        },
        {
          q: 'Koppel elke maatregel aan hoe hij de uitbreiding helpt.',
          kind: 'match',
          pairs: [
            ['Standaardstations en -aansluitingen', 'Minder engineering per klus'],
            ['Raamovereenkomsten', 'Voorspelbare volumes voor leveranciers'],
            ['Prefab en modulaire bouw', 'Minder werk in de straat'],
            ['Eigen monteurs opleiden', 'Meer ploegen om het werk te doen'],
          ],
          why: 'Capaciteit is de echte grens, dus elke maatregel pakt één deel aan: minder engineering, stabielere levering, minder werk op locatie en meer ploegen.',
        },
        {
          q: 'Welke van deze dingen zijn echte risico’s in het debat over snelheid tegen kwaliteit? Kies alles wat past.',
          kind: 'all',
          options: ['Snel bouwen met minder ervaren ploegen kan de mof- en stationsstoringen van 2040 opleveren', 'Wachten op vaste aanvragen kan nieuwe congestie in het net geven', 'Bundelen maakt vergunningen overbodig', 'Een vervangingsgolf vlakt zichzelf met de jaren uit', 'Standaardontwerpen maken opleiden overbodig'],
          answers: ['Snel bouwen met minder ervaren ploegen kan de mof- en stationsstoringen van 2040 opleveren', 'Wachten op vaste aanvragen kan nieuwe congestie in het net geven'],
          why: 'Snel bouwen met minder ervaren ploegen kan de storingen van morgen veroorzaken, en wachten op vaste aanvragen kan nieuwe congestie geven. Bundelen schrapt geen vergunningen, de golf vlakt zichzelf niet uit, en standaarden vervangen opleiden niet.',
        },
      ],
      practice: [
        {
          q: 'Bij het verzwaren van een straat gaat een transformator van 400 kVA uit 2015 eruit voor een van 630 kVA. Wat is de beste bestemming voor de oude?',
          kind: 'best',
          options: ['Als reserve in het magazijn leggen, voor storingen aan transformatoren', 'Afvoeren voor recycling: hij is al tien jaar oud', 'De transformator terugverkopen aan de fabrikant voor de nieuwprijs', 'Laten keuren en elders opnieuw plaatsen, waar 400 kVA genoeg is'],
          answer: 'Laten keuren en elders opnieuw plaatsen, waar 400 kVA genoeg is',
          close: 'Als reserve in het magazijn leggen, voor storingen aan transformatoren',
          why: 'Een gezonde transformator van tien jaar heeft nog decennia te gaan, en opnieuw plaatsen kan tot een jaar levertijd schelen. Een paar als storingsreserve houden kan ook, maar een hele golf aan uitgaande transformatoren hoort weer aan het werk. Afvoeren gooit levensduur weg.',
        },
      ],
      situation: {
        scene: 'Je zit op de planningsafdeling van een regionale netbeheerder. Het vervangingsplan noemt 3.000 stations voor de komende vijf jaar, gekozen op leeftijd. Het verzwaringsplan, van een ander team, noemt 6.000 stations. Niemand heeft de twee lijsten naast elkaar gelegd.',
        ask: 'Wat stel je voor?',
        model: 'Laten we de twee lijsten over elkaar leggen: waar een station op allebei staat, vervangt één klus met een groter standaardstation er twee. Rangschik daarna de overige vervangingen op conditie en belasting, niet alleen op leeftijd, en toets het totaal aan de ploegen en de transformatorpijplijn die we echt hebben. Kan één planner vanaf nu eigenaar zijn van beide lijsten?',
        rubric: [
          'Stelt voor vervangings- en verzwaringslijst over elkaar te leggen',
          'Rangschikt de overige vervangingen op conditie en belasting',
          'Toetst het plan aan ploegen en levering, met één eigenaar',
        ],
      },
      sayIt: 'Leg een nieuw bestuurslid in 60 seconden uit waarom Nederlandse netbeheerders tegelijk moeten vervangen en uitbreiden, en wat dat haalbaar maakt.',
      terms: [
        { term: 'Vervangingsgolf', def: 'Veel assets die in dezelfde jaren het einde van hun levensduur bereiken, omdat ze in dezelfde periode zijn gebouwd.' },
        { term: 'Leeftijdsopbouw', def: 'Hoeveel assets er in elk jaar geplaatst zijn; de bulten laten toekomstige vervangingspieken zien.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Natuurlijke ester', def: 'Biologisch afbreekbare transformatorvloeistof van plantaardige olie, met een brandpunt boven 300 °C.' },
        { term: 'Reviseren', def: 'Een transformator grondig opknappen, zoals drogen, nieuwe pakkingen en oliebehandeling, om zijn leven te verlengen.' },
      ],
    },
  ],
};
