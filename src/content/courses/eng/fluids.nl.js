// eng.fluids (NL): Pompen, stroming en warmte als 4 onderwerpen × 4 niveaus: stroming en druk in leidingen, pompen, warmteoverdracht en warmtewisselaars, stoom en utilities.
export default {
  lessons: [
    // Onderwerp: Stroming en druk in leidingen
    {
      id: 'eng.fluids.flow',
      gist: 'Wrijving verbruikt de druk die de pomp maakt; bij turbulente stroming groeit de drukval ongeveer met het kwadraat van het debiet.',
      title: 'Druk, debiet en drukval',
      pre: [
        {
          q: 'Het debiet door een bestaande leiding verdubbelt. De stroming is turbulent (wervelend), zoals in de meeste procesleidingen. Wat gebeurt er ongeveer met de druk die in de leiding verloren gaat aan wrijving?',
          options: ['Die verdubbelt ongeveer, net als het debiet', 'Die blijft gelijk, want de leiding is hetzelfde', 'Die wordt ongeveer vier keer zo groot', 'Die halveert, want de vloeistof stroomt sneller'],
          answer: 'Die wordt ongeveer vier keer zo groot',
          why: 'Bij turbulente stroming groeit de wrijvingsdrukval ongeveer met de snelheid in het kwadraat: 2 × 2 = 4.',
        },
      ],
      parts: [
        {
          id: 'head',
          title: 'Druk en opvoerhoogte',
          teach: [
            'Vloeistof stroomt van hoge naar lage druk. Een pomp maakt de druk; leidingen, bochten, afsluiters (valves), filters en warmtewisselaars (die warmte van de ene vloeistof aan de andere geven) verbruiken die door wrijving.\n\nPompmensen praten in opvoerhoogte: de hoogte in meters tot waar de pomp de vloeistof zou kunnen opstuwen. 10 m water is ongeveer 1 bar. Een centrifugaalpomp, een pomp met een draaiend wiel erin, geeft met elke dunne vloeistof dezelfde opvoerhoogte; de druk die dat oplevert schaalt met de dichtheid (density), de massa per m³.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'drop',
          title: 'Drukval en debiet',
          teach: [
            'De drukval is de druk die tussen twee punten verloren gaat aan wrijving. Bij turbulente stroming, de wervelende stroming in de meeste procesleidingen, groeit die ongeveer met de snelheid in het kwadraat. Verdubbel het debiet (flow) in dezelfde leiding en de drukval wordt ongeveer vier keer zo groot.\n\nDaarom lukt meer door een bestaande leiding duwen vaak niet: de pomp kan die extra druk niet leveren. Eén maat grotere leiding verlaagt de snelheid, en de drukval zakt flink.',
          ],
          ask: ['r0'],
        },
        {
          id: 'speed',
          title: 'Snelheid en leidingmaat',
          teach: [
            'Snelheid = debiet / doorsnede van de leiding, het oppervlak van de binnencirkel. Gangbare ontwerpsnelheden voor waterachtige vloeistoffen zijn 1 tot 3 m/s. Daarboven nemen erosie (de vloeistof slijt de leiding weg), geluid en drukval toe; daaronder kunnen vaste deeltjes bezinken.\n\nLeidingmaat wordt gegeven als DN, de nominale diameter in mm: DN50 is ongeveer 50 mm inwendig. De echte binnenmaat hangt af van de wanddikte, dus vraag ernaar als het krap wordt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'laminar',
          title: 'Laminair of turbulent',
          teach: [
            'Langzame, dikke stroming is laminair: lagen schuiven netjes langs elkaar, het snelst in het midden. De meeste stroming van dunne vloeistoffen is turbulent.\n\nHet getal van Reynolds zegt welke: dichtheid × snelheid × diameter / viscositeit (hoe dik de vloeistof is). Onder ongeveer 2.300 laminair, boven ongeveer 4.000 turbulent. Water met 1,4 m/s in een buis van 50 mm geeft zo’n 70.000; een dikke siroop in dezelfde buis kan onder de 100 zakken. Turbulentie mengt goed en draagt warmte goed over; laminaire stroming warmt traag op.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'fittings',
          title: 'Bochten, filters en leidingkeuze',
          teach: [
            'In de praktijk geeft elke bocht, afsluiter en filter zijn eigen drukval; engineers tellen elk als een stuk rechte leiding dat evenveel verliest. Een verstopt vuilfilter (strainer), een grof filter dat vuil opvangt, kan een paar keer zoveel druk kosten als een schoon.\n\nExperts discussiëren over leidingmaat: een dikkere leiding kost meer bij aanschaf, een dunnere kost twintig jaar pompenergie. Scherpe vraag als een leiding niet levert: “Wat is nu de druk vóór en na elk filter en elke afsluiter?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwatercircuit pompt 10 m³ per uur door een DN50-leiding. De snelheid is dan zo’n 1,4 m/s en de wrijvingsdrukval 0,8 bar.\n\nEen nieuwe machine vraagt het dubbele debiet, 20 m³ per uur. De snelheid wordt 2,8 m/s en de drukval ongeveer vier keer zo groot, zo’n 3,2 bar. De pomp kan bij dat debiet maar 2 bar leveren, dus dat gaat niet. Met een DN80-leiding zakt de snelheid naar zo’n 1,1 m/s en de drukval naar zo’n 0,3 bar: de leiding was het probleem, niet de pomp.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Verdubbel het debiet in die leiding en je hebt vier keer de druk nodig. Dat trekt de pomp niet, dus we gaan een maat groter.”',
      recall: [
        {
          q: 'Een leiding heeft een wrijvingsdrukval van 0,5 bar bij 12 m³ per uur, turbulente stroming. Het debiet gaat naar 18 m³ per uur in dezelfde leiding. Wat gebeurt er ongeveer met de drukval?',
          options: ['Hij stijgt evenredig met het debiet, naar zo’n 0,75 bar', 'Hij stijgt met het kwadraat van het debiet, naar zo’n 1,1 bar', 'Hij blijft ongeveer gelijk, want de leiding is niet veranderd', 'Hij wordt ongeveer drie keer zo groot, naar zo’n 1,5 bar'],
          answer: 'Hij stijgt met het kwadraat van het debiet, naar zo’n 1,1 bar',
          why: 'Bij turbulente stroming groeit de drukval ongeveer met het debiet in het kwadraat: anderhalf keer zoveel debiet geeft ongeveer 2,25 keer zoveel drukval, dus zo’n 1,1 bar.',
        },
        {
          q: 'Een pomp levert 30 m opvoerhoogte met water. Reken met 10 m water ≈ 1 bar. Hoeveel druk voegt hij toe, in bar?',
          number: 3,
          tolerance: 0.1,
          unit: 'bar',
          hint: 'Deel de opvoerhoogte in meters door het aantal meters water dat één bar geeft.',
          why: '30 m / 10 m per bar = 3 bar.',
        },
        {
          q: 'Dezelfde centrifugaalpomp, bij hetzelfde debiet en toerental, pompt nu een dunne vloeistof met een dichtheid van 1.200 kg/m³ in plaats van water (1.000 kg/m³). Wat verandert er?',
          options: ['De opvoerhoogte zakt zo’n 20%, de druk in bar blijft gelijk', 'Zelfde opvoerhoogte in meters, zo’n 20% meer druk in bar', 'Opvoerhoogte en druk blijven allebei gelijk aan die met water', 'Het debiet verdubbelt ongeveer omdat de vloeistof zwaarder is'],
          answer: 'Zelfde opvoerhoogte in meters, zo’n 20% meer druk in bar',
          why: 'Een centrifugaalpomp geeft voor elke dunne vloeistof dezelfde opvoerhoogte; druk = dichtheid × g × opvoerhoogte, dus die stijgt mee met de dichtheid: 1.200 / 1.000 = 20% meer.',
        },
        {
          q: 'Waarom warmt een dikke saus traag op in een buizenwarmtewisselaar?',
          options: ['Hij stroomt laminair, met weinig menging bij de wand', 'Een dikke saus heeft een lagere soortelijke warmte, dus hij warmt trager op', 'De stroming is te snel, waardoor de saus te kort in de buis blijft', 'De buiswand geleidt de warmte te slecht naar de saus'],
          answer: 'Hij stroomt laminair, met weinig menging bij de wand',
          why: 'Laminaire stroming heeft een trage laag langs de wand en weinig menging, dus de warmte komt er langzaam in.',
        },
        {
          q: 'Welke uitspraken over leidingmaat en snelheid kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Voor waterachtige vloeistoffen mikken ontwerpers vaak op 1 tot 3 m/s', 'DN50 betekent een binnenmaat van 50 mm, welke wanddikte ook', 'Een te hoge snelheid geeft meer erosie, geluid en drukval', 'Bij een te lage snelheid kunnen vaste deeltjes bezinken', 'Hoe sneller de stroming, hoe minder wrijving er is'],
          answers: ['Voor waterachtige vloeistoffen mikken ontwerpers vaak op 1 tot 3 m/s', 'Een te hoge snelheid geeft meer erosie, geluid en drukval', 'Bij een te lage snelheid kunnen vaste deeltjes bezinken'],
          why: 'Zowel te snel als te langzaam heeft een prijs, en daarom is 1 tot 3 m/s de gangbare ontwerpsnelheid. DN is een nominale maat: de echte binnenmaat hangt af van de wanddikte. Meer snelheid geeft juist meer wrijving.',
        },
        {
          q: 'Een leiding levert niet het verwachte debiet. Zet de stappen van de aanpak in de goede volgorde.',
          kind: 'order',
          items: ['Meet bij het echte debiet de druk vóór en na elk filter en elke afsluiter', 'Vergelijk elke drukval met het datablad of de verwachting', 'Zoek het onderdeel met de grootste afwijking, bijvoorbeeld een verstopt filter', 'Pas dat onderdeel aan voordat je een grotere pomp of leiding bestelt'],
          why: 'Eerst meten, dan vergelijken, dan het echte knelpunt vinden en pas daarna oplossen. Een verstopt filter of een dichtgeknepen afsluiter is veel goedkoper te verhelpen dan een grotere pomp.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Opvoerhoogte', 'Pompdruk uitgedrukt in meters vloeistofkolom'],
            ['DN', 'Nominale leidingdiameter in mm'],
            ['Laminair', 'Rustige stroming in lagen, met weinig menging'],
            ['Turbulent', 'Wervelende stroming die goed mengt en warmte goed overdraagt'],
          ],
          why: 'Opvoerhoogte en DN zijn maten voor pomp en leiding; laminair en turbulent zijn de twee soorten stroming.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststofklant. Ze willen het debiet in een koelwatercircuit met 40% verhogen om een nieuwe machine te koelen, met de bestaande leidingen en pomp.',
        ask: 'Wat vraag je?',
        model: 'Wat is de drukval in het circuit nu, en wat doet 40% meer debiet daarmee: ongeveer 1,4² = 2 keer de wrijvingsdrukval? Waar op zijn karakteristiek, de grafiek van opvoerhoogte tegen debiet, draait de pomp, en haalt hij die opvoerhoogte bij het hogere debiet? Welk leidingdeel heeft de hoogste snelheid? Misschien is één te krap stuk of een verstopt filter de echte beperking.',
        rubric: [
          'Verwacht dat de wrijvingsdrukval met het debiet in het kwadraat stijgt',
          'Checkt de pompkarakteristiek bij het nieuwe debiet',
          'Zoekt het nauwste stuk of een vernauwing zoals een filter',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom je niet zomaar twee keer zoveel door dezelfde leiding kunt duwen.',
      terms: [
        { term: 'Opvoerhoogte', def: 'Pompdruk uitgedrukt in meters vloeistofkolom; 10 m water is ongeveer 1 bar.' },
        { term: 'Drukval', def: 'Druk die verloren gaat aan wrijving in leidingen, afsluiters en apparatuur; groeit bij turbulente stroming met de snelheid in het kwadraat.' },
        { term: 'DN', def: 'Nominale leidingdiameter in mm; de echte binnenmaat hangt af van de wanddikte.' },
        { term: 'Laminair', def: 'Rustige stroming in lagen, typisch voor langzame of dikke vloeistoffen; weinig menging.' },
        { term: 'Turbulent', def: 'Wervelende stroming, typisch voor dunne vloeistoffen in procesleidingen; mengt en draagt warmte goed over.' },
        { term: 'Getal van Reynolds', def: 'Getal dat laminair (onder ongeveer 2.300) van turbulent (boven ongeveer 4.000) onderscheidt.' },
      ],
    },
    {
      id: 'eng.fluids.friction',
      gist: 'Drukval = f × (L / D) × ρ × v² / 2, met wrijvingsfactor f uit het Moody-diagram bij turbulente stroming.',
      title: 'Leidingwrijving: Darcy–Weisbach en het Moody-diagram',
      pre: [
        {
          q: 'Een oude koolstofstalen koelwaterleiding levert duidelijk minder debiet dan toen hij nieuw was, met dezelfde pomp op hetzelfde toerental. Wat is de meest waarschijnlijke reden?',
          options: ['Het water is in de loop der jaren merkbaar dikker geworden', 'Pompen verliezen na vijf jaar de helft van hun opvoerhoogte', 'Oude leidingen lekken zo erg dat de debietmeter veel te laag aanwijst', 'Roest en aanslag maakten de wand ruwer en de binnenmaat nauwer'],
          answer: 'Roest en aanslag maakten de wand ruwer en de binnenmaat nauwer',
          why: 'Corrosie en afzettingen verhogen de wandruwheid en verkleinen de binnendiameter; allebei verhogen ze de wrijvingsdrukval, dus het werkpunt schuift naar minder debiet.',
        },
      ],
      parts: [
        {
          id: 'equation',
          title: 'De Darcy–Weisbach-vergelijking',
          teach: [
            'Engineers rekenen leidingwrijving uit met de Darcy–Weisbach-vergelijking: drukval = f × (L / D) × ρ × v² / 2. L is de leidinglengte, D de binnendiameter, ρ (rho) de dichtheid en v de snelheid.\n\nHet laatste stuk, ρ × v² / 2, is de snelheidshoogte (velocity head) uitgedrukt als druk: voor water met 2 m/s is dat 2.000 Pa, 0,02 bar. Twee keer zo lang verdubbelt de drukval; twee keer zo snel maakt hem vier keer zo groot.',
          ],
          ask: ['r0'],
        },
        {
          id: 'factor',
          title: 'De wrijvingsfactor en het Moody-diagram',
          teach: [
            'f is de wrijvingsfactor (friction factor), een getal zonder eenheid. Hij hangt af van het getal van Reynolds uit de vorige les, en de ruwheid van de wand vergeleken met de diameter.\n\nBij laminaire stroming is hij gewoon 64 / getal van Reynolds. Bij turbulente stroming lezen engineers hem af uit het Moody-diagram (Moody chart), in 1944 gepubliceerd door Lewis Moody: een grafiek van f tegen het getal van Reynolds, met één lijn per relatieve ruwheid. Voor gewone stalen leidingen met turbulent water is f meestal 0,015 tot 0,03.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'rough',
          title: 'Ruwheid, roest en aanslag',
          teach: [
            'Wandruwheid (roughness) is de hoogte van de oneffenheden op de binnenwand. Nieuw getrokken rvs, zoals in voedingsfabrieken, zit rond 0,0015 mm; nieuw koolstofstaal rond 0,045 mm. Roest en aanslag (scale) maken oude leidingen veel ruwer en ook nauwer.\n\nDat is het klassieke sluipende verlies: dezelfde pomp levert elk jaar een beetje minder, en niemand merkt het tot er een nieuwe gebruiker bijkomt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'minor',
          title: 'Bochten, afsluiters en filters',
          teach: [
            'Bochten, T-stukken, afsluiters en vuilfilters geven een lokale weerstand (minor loss): K × ρ × v² / 2, met K een getal per onderdeel uit tabellen. Een open schuifafsluiter (gate valve) heeft een K van zo’n 0,2; een bocht van 90° ruwweg 0,2 tot 1,5, afhankelijk van type en maat; een volledig open klepafsluiter (globe valve), waar de stroming door een zitting draait, zo’n 5 tot 10.\n\nIn een compacte installatie met veel onderdelen kunnen de lokale weerstanden net zo groot zijn als de rechte leiding.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek pompt spoelwater met 2 m/s door 100 m rvs-leiding met een binnenmaat van 80 mm. Het getal van Reynolds is zo’n 160.000, dus turbulent; voor glad rvs geeft het Moody-diagram zo’n 0,017, hier afgerond naar f ≈ 0,02 voor lassen en wat veroudering.\n\nDe rechte leiding verliest dan zo’n 0,5 bar. Tien bochten met K = 0,5 kosten samen zo’n 0,1 bar en één open klepafsluiter met K = 8 nog eens 0,16 bar.\n\nSamen zo’n 0,76 bar, en een derde daarvan zit in de onderdelen. De klepafsluiter vervangen door een afsluiter met weinig weerstand scheelt bij elke run 0,16 bar.',
          },
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Schatting of meting',
          teach: [
            'Experts weten dat deze getallen schattingen zijn. Leerboeken stromingsleer rekenen wrijvingsfactoren uit het Moody-diagram nauwkeurig tot ruwweg 15%, en de echte ruwheid na tien jaar is gokwerk.\n\nEen berekende drukval is dus een begin, geen feit. Levert een leiding niet, dan wint een gemeten drukval van elke berekening. Scherpe vraag: “Is die drukval berekend, of heeft iemand hem bij dit debiet gemeten?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De helft van de drukval in dat skid zit in de onderdelen. Tel eerst de bochten en kijk naar die klepafsluiter voordat je een grotere pomp koopt.”',
      recall: [
        {
          q: 'Water stroomt door een leiding en de snelheid verdubbelt, met dezelfde leiding en dezelfde wrijvingsfactor. Wat gebeurt er met de wrijvingsdrukval?',
          options: ['Hij verdubbelt', 'Hij wordt vier keer zo groot', 'Hij wordt acht keer zo groot', 'Hij stijgt met de helft'],
          answer: 'Hij wordt vier keer zo groot',
          why: 'De drukval bevat v², dus een verdubbelde snelheid maakt hem vier keer zo groot. Een verdubbelde lengte zou hem maar verdubbelen.',
        },
        {
          q: 'Een glucosestroop stroomt laminair door een leiding. Waar hangt de wrijvingsfactor f dan van af?',
          options: ['Alleen van het getal van Reynolds: f = 64 / Re', 'Vooral van de ruwheid van de wand, zoals bij turbulente stroming', 'Van het pomptoerental en de leidinglengte', 'Van het materiaal van de pomp en het aantal bochten'],
          answer: 'Alleen van het getal van Reynolds: f = 64 / Re',
          why: 'Bij laminaire stroming is f gewoon 64 gedeeld door het getal van Reynolds; de wandruwheid doet dan nauwelijks mee. Pas bij turbulente stroming lees je f af uit het Moody-diagram.',
        },
        {
          q: 'Welke twee dingen heb je nodig om in het Moody-diagram de wrijvingsfactor bij turbulente stroming af te lezen?',
          options: ['Het getal van Reynolds en de relatieve ruwheid', 'Het pomptoerental en de leidinglengte', 'De temperatuur van de vloeistof en het aantal bochten', 'Het debiet in m³ per uur en de prijs van de leiding'],
          answer: 'Het getal van Reynolds en de relatieve ruwheid',
          why: 'Het Moody-diagram zet f uit tegen het getal van Reynolds, met één lijn per relatieve ruwheid: wandruwheid gedeeld door diameter.',
        },
        {
          q: 'Een volledig open klepafsluiter zit in een leiding naast een volledig open schuifafsluiter van dezelfde maat. Welke verliest meer druk, en waarom?',
          options: ['De schuifafsluiter, want zijn schuif hangt half in de stroming', 'Ze verliezen allebei evenveel druk als ze helemaal open staan', 'De klepafsluiter, want de stroming moet door zijn zitting draaien', 'Geen van beide verliest druk als hij helemaal open staat'],
          answer: 'De klepafsluiter, want de stroming moet door zijn zitting draaien',
          why: 'Een open schuifafsluiter laat een bijna rechte doorgang (K zo’n 0,2); een klepafsluiter dwingt de stroming omhoog en om een zitting heen (K zo’n 5 tot 10).',
        },
        {
          q: 'Welke uitspraken over wandruwheid en oude leidingen kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Nieuw rvs is ruwer dan nieuw koolstofstaal', 'Roest en aanslag maken de wand ruwer', 'Bij hetzelfde debiet heeft een oude leiding dezelfde drukval als een nieuwe', 'Aanslag maakt de leiding ook nauwer', 'Ruwheid bepaalt vooral de wrijving bij laminaire stroming'],
          answers: ['Roest en aanslag maken de wand ruwer', 'Aanslag maakt de leiding ook nauwer'],
          why: 'Roest en aanslag verhogen de ruwheid en verkleinen de binnenmaat, en allebei verhogen ze de drukval. Nieuw getrokken rvs is juist gladder dan nieuw koolstofstaal, en ruwheid telt vooral bij turbulente stroming.',
        },
        {
          q: 'Een berekening geeft 0,5 bar drukval voor een leiding; een meting bij hetzelfde debiet geeft 0,9 bar. Wat is de beste reactie?',
          kind: 'best',
          options: ['De berekening aanhouden: het Moody-diagram is nauwkeurig genoeg', 'De meting vertrouwen en uitzoeken waar het extra verlies zit, bijvoorbeeld in aanslag of een filter', 'Het gemiddelde van beide nemen, 0,7 bar, als drukval', 'Een grotere pomp bestellen voor het verschil'],
          answer: 'De meting vertrouwen en uitzoeken waar het extra verlies zit, bijvoorbeeld in aanslag of een filter',
          close: 'Het gemiddelde van beide nemen, 0,7 bar, als drukval',
          why: 'Een gemeten drukval wint van elke berekening: de wrijvingsfactoren zijn schattingen en de echte ruwheid na jaren is gokwerk. Een verschil van bijna het dubbele wijst op een verlies dat je kunt vinden en verhelpen, voordat je geld uitgeeft aan een pomp.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk symbool aan wat het betekent in de wrijvingsformules.',
          kind: 'match',
          pairs: [
            ['f', 'Wrijvingsfactor, een getal zonder eenheid'],
            ['L / D', 'Leidinglengte gedeeld door binnendiameter'],
            ['ρ × v² / 2', 'Snelheidshoogte, uitgedrukt als druk'],
            ['K', 'Getal per onderdeel voor de lokale weerstand'],
          ],
          why: 'Samen vormen ze de vergelijkingen voor de rechte leiding en voor bochten, afsluiters en filters.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. Het CIP-systeem, dat tanks en leidingen reinigt zonder ze uit elkaar te halen, haalt in de langste leiding zijn reinigingssnelheid niet. Reinigingsrichtlijnen vragen vaak zo’n 1,5 m/s of meer. De projectengineer wil een grotere CIP-aanvoerpomp.',
        ask: 'Wat vraag je voordat de pomp besteld wordt?',
        model: 'Welke snelheid halen we in die leiding echt, gemeten, en welke drukval ziet de pomp daar? Hoe lang is hij, welke binnenmaat, en hoeveel bochten, afsluiters en vuilfilters zitten erin? Vreet een onderdeel zoals een klepafsluiter of een half verstopt filter de druk op? Is de leiding in de loop der jaren verlengd? Een grotere pomp vecht tegen de onderdelen; een paar grote weerstanden weghalen is misschien goedkoper.',
        rubric: [
          'Vraagt naar gemeten snelheid en drukval in die leiding',
          'Kijkt naar lengte, binnenmaat en de lokale weerstanden van onderdelen',
          'Overweegt grote weerstanden weg te halen voordat er een grotere pomp komt',
        ],
      },
      sayIt: 'Leg een projectengineer in 60 seconden uit wat de wrijvingsfactor is en waarom onderdelen ertoe doen.',
      terms: [
        { term: 'Darcy–Weisbach-vergelijking', def: 'Drukval = wrijvingsfactor × (lengte / diameter) × dichtheid × snelheid² / 2; de standaardformule voor leidingwrijving.' },
        { term: 'Wrijvingsfactor', def: 'Het getal f in Darcy–Weisbach; hangt af van het getal van Reynolds en de relatieve ruwheid van de wand.' },
        { term: 'Moody-diagram', def: 'Grafiek van de wrijvingsfactor tegen het getal van Reynolds, één lijn per relatieve ruwheid (Moody, 1944).' },
        { term: 'Wandruwheid', def: 'Hoogte van de oneffenheden op de binnenwand van een leiding; stijgt door roest en aanslag en verhoogt de wrijving.' },
        { term: 'Lokale weerstand', def: 'Drukval in een onderdeel zoals een bocht of afsluiter: K × dichtheid × snelheid² / 2.' },
      ],
    },
    {
      id: 'eng.fluids.valves',
      gist: 'Een regelklep regelt het debiet met drukval: voor water is debiet = Kv × √(drukval in bar); elke bar in de klep is verstookte pompenergie.',
      title: 'Regelkleppen, Kv en drukstoten',
      pre: [
        {
          q: 'Een regelklep in een koelwaterleiding staat bijna het hele jaar op 15% open. Wat zegt dat waarschijnlijk?',
          options: ['De klep is goed gekozen voor dit werk en hoeft niet te veranderen', 'De debietmeter in de leiding is kapot en wijst veel te hoog aan', 'De leiding is te klein voor het debiet, dus de klep gaat nauwelijks open', 'Klep en pomp zijn te groot, dus de klep verstookt de overtollige pompdruk'],
          answer: 'Klep en pomp zijn te groot, dus de klep verstookt de overtollige pompdruk',
          why: 'Een klep die nauwelijks opengaat, smoort druk weg die de pomp voor niks maakt, en regelt slecht vlak bij zijn zitting.',
        },
      ],
      parts: [
        {
          id: 'kv',
          title: 'Kv: de maat van een klep',
          teach: [
            'Een regelklep verandert het debiet door drukval toe te voegen. Het is het gebruikelijke eindorgaan (final element) van een regelkring (zie Procestechniek: de basis).\n\nDe maat van een klep is de Kv-waarde: het debiet water in m³ per uur door de open klep bij 1 bar drukval. Voor water geldt: debiet = Kv × √(drukval in bar); deel bij andere vloeistoffen de drukval eerst door de relatieve dichtheid. Amerikanen gebruiken Cv, in US gallons per minuut bij 1 psi: Cv ≈ 1,16 × Kv.',
          ],
          ask: ['r0'],
        },
        {
          id: 'authority',
          title: 'Klepautoriteit en overdimensionering',
          teach: [
            'Klepautoriteit (valve authority) is het deel van de drukval in het circuit dat de klep voor zijn rekening neemt. Te weinig, en de klep verandert het debiet nauwelijks tot hij bijna dicht is; ontwerpers mikken vaak op ruwweg 0,3 tot 0,5.\n\nMaar elke bar in een klep is verstookte pompenergie. Een handboek (sourcebook) van het Amerikaanse DOE en het Hydraulic Institute noemt dat veel regelkleppen normaal minder dan 50% open staan: een teken van overdimensionering. Een klep die onder 20% of boven 80% open leeft, is het bekijken waard.',
          ],
          ask: ['r4'],
        },
        {
          id: 'survey',
          title: 'Het drukprofiel',
          teach: [
            'Een drukprofiel (pressure survey) laat zien waar de druk blijft. Meet bij het echte debiet de druk aan de zuig- en perskant van de pomp en vóór en na elke wisselaar, elk vuilfilter en elke klep. Vergelijk elke drukval met het datablad.\n\nJe vindt snel de verrassing: een vuilfilter dat 1,2 bar verliest waar 0,3 normaal is, een regelklep die 3 bar verstookt, een warmtewisselaar die dichtgeslibd is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een drukprofiel op de koelwateraanvoer naar een chemische reactor, bij het normale debiet van 20 m³ per uur: pers van de pomp 5,2 bar, na de warmtewisselaar 4,6 bar, vóór de regelklep 4,4 bar, na de klep 1,4 bar, retour naar de koeltoren 1,0 bar. De klep heeft een nominale Kv van 40. Bij dit debiet werkt hij met een Kv van zo’n 11,5, ongeveer 29% van zijn nominale waarde, en hij neemt 3,0 van de 4,2 bar drukval in het circuit: zo’n 71%.',
            ask: 'Wat zegt dit over de klep, en wat stel je voor?',
            reveal: 'De klep is veel groter dan deze taak vraagt en leeft op bijna een derde van zijn bereik, terwijl hij het grootste deel van de pompdruk verstookt. Zo’n 2 bar daarvan is overbodig: dat is zo’n 1,1 kW hydraulisch vermogen dat het hele jaar verloren gaat, nog vóór pomp- en motorverliezen.\n\nDraai de waaier af of zet er een toerenregeling op, zodat de klep zo’n 1 bar neemt en nog steeds regelt.',
          },
          ask: ['r2'],
        },
        {
          id: 'hammer',
          title: 'Drukstoten en waterslag',
          teach: [
            'Een drukstoot, waterslag in een vloeistofleiding, volgt op een klep die snel dichtgaat. De vergelijking van Joukowsky geeft de grootte: stijging = dichtheid × golfsnelheid × snelheidsverandering. In een stalen leiding vol water loopt de drukgolf met ruwweg 1.000 tot 1.400 m/s; in kunststof leiding veel langzamer.\n\nWater van 1 m/s stilzetten bij een golfsnelheid van 1.200 m/s geeft een stoot van zo’n 12 bar. Dat blaast pakkingen eruit en schudt leidingsteunen los.',
            'Tegen drukstoten: kleppen langzaam sluiten, ruim langer dan de tijd die de golf nodig heeft om de leiding op en neer te lopen, en windketels (surge vessels) op lange leidingen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'choice',
          title: 'Klep of toerenregeling',
          teach: [
            'Experts discussiëren over het eindorgaan: een klep regelt snel en fijn; een toerenregeling (volgend onderwerp) verspilt minder. Veel fabrieken combineren ze: de frequentieregelaar zet de druk, de klep regelt fijn bij.\n\nScherpe vraag: “Wat zijn de stand en de drukval van deze klep bij normaal debiet?”',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die klep staat op vijftien procent en pakt drie bar. We betalen de pomp om tegen de klep te vechten.”',
      recall: [
        {
          q: 'De drukval over een open regelklep in een waterleiding wordt vier keer zo groot. Wat gebeurt er met het debiet door de klep?',
          options: ['Het debiet verdubbelt', 'Het debiet wordt vier keer zo groot', 'Het debiet blijft gelijk', 'Het debiet halveert'],
          answer: 'Het debiet verdubbelt',
          why: 'Voor water geldt debiet = Kv × √(drukval): vier keer zoveel drukval geeft √4 = 2 keer zoveel debiet.',
        },
        {
          q: 'Een snel sluitende klep zet water stil in een lange stalen leiding. Wat maakt de drukstoot volgens de vergelijking van Joukowsky groter?',
          options: ['De klep langzaam in plaats van snel sluiten', 'Van een stalen naar een kunststof leiding overstappen', 'Water stilzetten dat met een hogere snelheid stroomt', 'Een lichtere vloeistof dan water stilzetten'],
          answer: 'Water stilzetten dat met een hogere snelheid stroomt',
          why: 'Drukstoot = dichtheid × golfsnelheid × snelheidsverandering, dus een grotere snelheidsverandering geeft een grotere stoot. Kunststof leiding heeft een tragere golf, een lichtere vloeistof een lagere dichtheid, en langzaam sluiten dempt de stoot.',
        },
        {
          q: 'In een drukprofiel geeft een vuilfilter 0,9 bar drukval bij ontwerpdebiet. Het datablad geeft 0,2 bar als het schoon is. Wat concludeer je?',
          options: ['Het filter zit dicht: reinig het en bewaak voortaan het drukverschil', 'Het datablad klopt niet; vuilfilters verliezen in de praktijk zo’n 1 bar aan druk', 'De pomp is te klein voor dit circuit en moet eerst vervangen worden', 'Het filter werkt prima: meer drukval betekent dat het meer vuil vangt'],
          answer: 'Het filter zit dicht: reinig het en bewaak voortaan het drukverschil',
          why: 'Meer dan vier keer de schone drukval bij hetzelfde debiet betekent vuil; een drukverschilmeter erover vertelt operators wanneer ze moeten reinigen.',
        },
        {
          q: 'Een operator wil een klep in een lange vloeistofleiding in een seconde laten dichtgaan. Waarom laten engineers zulke kleppen juist langzaam sluiten?',
          options: ['Om de zitting van de klep te sparen, die sneller slijt als hij dichtklapt', 'Omdat snelle kleppen veel duurder zijn in aanschaf', 'Om de debietmeter in de leiding genoeg tijd te geven om te stabiliseren', 'Om een drukstoot te voorkomen die pakkingen en steunen sloopt'],
          answer: 'Om een drukstoot te voorkomen die pakkingen en steunen sloopt',
          why: 'Snel sluiten zet de vloeistof plotseling stil; de drukstoot volgens Joukowsky kan tientallen bar halen.',
        },
        {
          q: 'Welke uitspraken over regelkleppen in een koelwatercircuit met een centrifugaalpomp kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Een klep die bijna het hele jaar onder 50% open staat, is vaak te groot gekozen', 'Klepautoriteit zegt hoe snel de klep dichtgaat', 'Een klep die op 85% open leeft, is te groot gekozen', 'Een bar drukval in een klep is pompenergie die als warmte verloren gaat', 'De Kv-waarde is de hoogste druk die de klep aankan'],
          answers: ['Een klep die bijna het hele jaar onder 50% open staat, is vaak te groot gekozen', 'Een bar drukval in een klep is pompenergie die als warmte verloren gaat'],
          why: 'Volgens het DOE-handboek staan veel regelkleppen normaal minder dan de helft open: een teken van overdimensionering. De drukval over de klep is verstookte pompenergie. Klepautoriteit is het deel van de drukval in het circuit dat de klep neemt, Kv is een debietmaat, en een klep die bijna helemaal open staat is eerder te klein dan te groot.',
        },
        {
          q: 'Een regelklep staat vrijwel het hele jaar op 20% open, terwijl de pomp op vol toerental draait. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Hoeveel druk verstookt die klep, en kan een lager pomptoerental dat werk doen?', 'Kan de klep langzamer sluiten, zodat er geen drukstoot komt?', 'Kan de pomp een maat groter, zodat de klep meer te regelen heeft?', 'Welke Kv staat op het typeplaatje, en past er een grotere klep?'],
          answer: 'Hoeveel druk verstookt die klep, en kan een lager pomptoerental dat werk doen?',
          close: 'Kan de klep langzamer sluiten, zodat er geen drukstoot komt?',
          why: 'Een klep die vrijwel altijd bijna dicht staat, verstookt veel pompenergie. Een toerenregeling zet de druk waar die nodig is en laat de klep alleen fijn bijregelen. Een grotere pomp of klep maakt het verlies groter, en het sluitgedrag van de klep gaat over drukstoten, een ander probleem.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Kv', 'Debiet water in m³ per uur door de open klep bij 1 bar drukval'],
            ['Klepautoriteit', 'Het deel van de drukval in het circuit dat de klep neemt'],
            ['Drukstoot', 'Plotselinge drukstijging als een klep snel dichtgaat'],
            ['Windketel', 'Vat op een lange leiding dat een drukstoot opvangt'],
          ],
          why: 'Kv en klepautoriteit gaan over het regelen van het debiet; drukstoot en windketel over wat er gebeurt als een klep snel sluit.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. Operators klagen over harde klappen in de heetwaterleiding elke keer dat een vulmachine stopt, en dit kwartaal zijn er twee pakkingen gesprongen. Onderhoud wil sterkere pakkingen.',
        ask: 'Wat vraag je?',
        model: 'Wat gebeurt er als de vuller stopt: klapt er een automatische klep dicht, en hoe snel? Hoe lang is de leiding, en wat is de snelheid erin? Snel sluiten geeft een drukstoot van dichtheid × golfsnelheid × snelheidsverandering, makkelijk meer dan 10 bar. Kan de klep langzamer dicht, of kunnen we een windketel plaatsen? Sterkere pakkingen verschuiven de storing naar het volgende zwakke punt.',
        rubric: [
          'Koppelt de klappen aan een snel sluitende klep en een drukstoot',
          'Vraagt naar sluittijd, leidinglengte en snelheid',
          'Stelt langzamer sluiten of een windketel voor in plaats van sterkere pakkingen',
        ],
      },
      sayIt: 'Leg een onderhoudsleider in 60 seconden uit wat een Kv-waarde is en waarom een klep op 15% open energie verspilt.',
      terms: [
        { term: 'Regelklep', def: 'Klep met een aandrijving die een regelaar open en dicht stuurt om het proces bij te sturen.' },
        { term: 'Kv-waarde', def: 'Debiet water in m³ per uur door een open klep bij 1 bar drukval; Cv ≈ 1,16 × Kv.' },
        { term: 'Klepautoriteit', def: 'Het deel van de drukval in een circuit dat de regelklep neemt; vaak gemikt op ruwweg 0,3 tot 0,5.' },
        { term: 'Drukprofiel', def: 'De druk vóór en na elk onderdeel meten bij het echte debiet, om te zien waar de druk blijft.' },
        { term: 'Drukstoot', def: 'Waterslag in een vloeistofleiding: een drukpiek als de stroming snel stopt; dichtheid × golfsnelheid × snelheidsverandering.' },
      ],
    },
    {
      id: 'eng.fluids.sizing',
      gist: 'De wrijvingsdrukval schaalt ongeveer met 1 / D⁵, dus leidingmaat is een economische keuze: de economische diameter heeft de laagste levensduurkosten.',
      title: 'Leidingmaat en levensduurkosten',
      pre: [
        {
          q: 'Bij hetzelfde debiet verdubbelt de binnendiameter van een leiding. De stroming blijft turbulent met dezelfde wrijvingsfactor. Wat gebeurt er ongeveer met de wrijvingsdrukval?',
          options: ['Die halveert ongeveer', 'Die zakt naar ongeveer een kwart', 'Die zakt naar ongeveer een dertigste', 'Die blijft ongeveer gelijk'],
          answer: 'Die zakt naar ongeveer een dertigste',
          why: 'Bij hetzelfde debiet schaalt de drukval met 1 / D⁵: 1 / 2⁵ = 1 / 32.',
        },
      ],
      parts: [
        {
          id: 'fifth',
          title: 'Eén maat groter: de vijfde macht',
          teach: [
            'Bij hetzelfde debiet schaalt de snelheid met 1 / D², en Darcy–Weisbach deelt v² nog een keer door D. De wrijvingsdrukval schaalt dus met ongeveer 1 / D⁵.\n\nEén maat groter, van 80 naar 100 mm binnenmaat: de drukval zakt met twee derde. In een rekenvoorbeeld uit het pomphandboek van het DOE en het Hydraulic Institute ging een leiding van 6 naar 8 inch, en de jaarlijkse pompkosten voor wrijving werden zo’n vier keer kleiner.',
          ],
          ask: ['r0'],
        },
        {
          id: 'economic',
          title: 'De economische leidingdiameter',
          teach: [
            'Leidingmaat is dus een economische keuze. Een dikkere leiding kost meer aan aanschaf, ondersteuning en isolatie; een dunnere kost elk uur pompenergie, tientallen jaren lang. De economische leidingdiameter (economic pipe diameter) is waar die twee samen het laagst zijn: de laagste levensduurkosten.\n\nDe gebruikelijke ontwerpsnelheden van 1 tot 3 m/s zijn een vuistregel voor die optelsom. Wordt energie duurder, dan schuift het optimum naar dikkere leidingen en lagere snelheden.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'power',
          title: 'Wat een leiding aan energie kost',
          teach: [
            'Wrijvingsvermogen is het vermogen dat een leiding kost: drukval in Pa × debiet in m³ per seconde geeft watt hydraulisch vermogen. Deel door het rendement van net tot water, vaak maar 50 tot 70%, en je hebt het elektrisch vermogen.\n\nVoorbeeld: 0,5 bar extra bij 100 m³ per uur is zo’n 1,4 kW hydraulisch, zo’n 2,1 kW elektrisch bij 65%, zo’n 17.000 kWh per jaar bij 8.000 uur.',
          ],
          ask: ['r1'],
        },
        {
          id: 'thick',
          title: 'Dikke voedingsproducten',
          teach: [
            'Dikke voedingsproducten breken de simpele regels. Yoghurt, sauzen en chocolade zijn vaak afschuifverdunnend (shear-thinning): ze worden dunner naarmate ze sneller geschoven worden, dus de viscositeit is niet één getal. Ze stromen meestal laminair, waar de wrijving ruwweg evenredig met de snelheid stijgt, niet met het kwadraat.\n\nVoor het dimensioneren heb je reologiedata (rheology data) nodig, metingen van hoe de dikte met de afschuiving verandert, en meestal verdringerpompen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'retrofit',
          title: 'Een bestaande leiding ontknellen',
          teach: [
            'Experts in bestaande fabrieken discussiëren over het ontknellen van een leiding. Vervangen door een dikkere legt de productie stil; een parallelle leiding ernaast verdeelt het debiet, en twee gelijke leidingen dragen elk de helft, dus de drukval zakt naar zo’n kwart.\n\nTypische fout: een project kiest de goedkoopste leiding en geeft de productie een pomprekening mee. Scherpe vraag: “Wat kost deze leiding per jaar aan pompenergie, vergeleken met één maat groter?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek plant een nieuwe weileiding van 300 m voor 60 m³ per uur, 6.000 uur per jaar. Met f = 0,02: een binnenmaat van 80 mm geeft 3,3 m/s en 4,1 bar wrijvingsdrukval; 100 mm geeft 2,1 m/s en 1,35 bar. De grotere rvs-leiding kost geïnstalleerd zo’n €18.000 meer. Het rendement van net tot water is 65%; stroom kost €0,15 per kWh. Het drukverschil van zo’n 2,8 bar kost bij dat rendement ruwweg 7 kW elektrisch: zo’n 42.600 kWh en €6.400 per jaar.',
            ask: 'Welke leiding kies je, en wat controleer je nog voor je besluit?',
            reveal: 'De grotere leiding: de meerprijs verdient zich in zo’n 2,8 jaar terug en de leiding gaat tientallen jaren mee. De kleine leiding zit met 3,3 m/s bovendien boven het gebruikelijke snelheidsbereik.\n\nControleer nog de pompkarakteristiek, want de kleinere leiding vraagt ook een grotere pomp, en toets de stroomprijs: bij goedkopere stroom duurt de terugverdientijd langer.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De dunne leiding is goedkoper op de inkooporder en daarna elke maand duurder. Laat me het getal over twintig jaar zien.”',
      recall: [
        {
          q: 'Bij hetzelfde debiet gaat de binnenmaat van een leiding van 50 naar 65 mm. Wat gebeurt er ongeveer met de wrijvingsdrukval?',
          options: ['Hij zakt tot ruwweg een kwart', 'Hij zakt tot ongeveer driekwart, evenredig met de diameter', 'Hij halveert, want de snelheid zakt met de diameter', 'Hij blijft gelijk: het debiet bepaalt de drukval, niet de leidingmaat'],
          answer: 'Hij zakt tot ruwweg een kwart',
          why: 'De drukval schaalt met ongeveer 1 / D⁵. Een leiding die 30% wijder is, houdt daarom nog maar zo’n een kwart van de drukval over: de snelheid zakt met het kwadraat van de diameter en de formule deelt nog eens door D.',
        },
        {
          q: 'Een leiding heeft 0,8 bar meer wrijvingsdrukval dan nodig bij 50 m³ per uur. Welke twee dingen heb je naast de drukval en het debiet nodig om de jaarlijkse elektriciteitskosten van die extra drukval in te schatten?',
          options: ['Het rendement van net tot water en de uren per jaar', 'De leidinglengte en de wrijvingsfactor van de leiding', 'Het getal van Reynolds en de ruwheid van de leidingwand', 'De aanschafprijs van de leiding en van de pomp'],
          answer: 'Het rendement van net tot water en de uren per jaar',
          why: 'Drukval × debiet geeft hydraulische watt. Delen door het rendement van net tot water (vaak 50 tot 70%) geeft elektrische watt, en vermenigvuldigen met de bedrijfsuren geeft kWh per jaar.',
        },
        {
          q: 'Een fabriek verwacht dat de stroomprijs fors stijgt. Waarom verschuift dat de economische leidingdiameter bij een nieuw project?',
          options: ['Staalprijzen stijgen mee met de stroomprijs, dus dunnere leidingen worden goedkoper', 'Duurdere stroom maakt een hogere stroomsnelheid in de leiding lonend', 'Pompenergie weegt zwaarder, dus dikkere leidingen lonen', 'Dat doet hij niet: de maat volgt uit het debiet en de vaste ontwerpsnelheid'],
          answer: 'Pompenergie weegt zwaarder, dus dikkere leidingen lonen',
          why: 'Het optimum weegt aanschafkosten af tegen pompkosten over de levensduur; duurdere energie kantelt het naar grotere diameters.',
        },
        {
          q: 'Een dikke saus stroomt laminair door een leiding. Het debiet gaat 20% omhoog. Behandel hem als een gewone vloeistof met vaste viscositeit. Wat gebeurt er ongeveer met de wrijvingsdrukval?',
          options: ['Die stijgt zo’n 44%', 'Die verdubbelt ongeveer', 'Die blijft gelijk', 'Die stijgt zo’n 20%'],
          answer: 'Die stijgt zo’n 20%',
          why: 'Bij laminaire stroming stijgt de wrijvingsdrukval ruwweg evenredig met de snelheid: 20% meer debiet, zo’n 20% meer drukval. De 44% (1,2²) geldt voor turbulente stroming.',
        },
        {
          q: 'Welke uitspraken over het ontknellen van een te krappe leiding kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Twee gelijke parallelle leidingen verlagen de drukval niet, want het totale debiet blijft gelijk', 'Een parallelle leiding naast de bestaande verdeelt het debiet en verlaagt de drukval', 'Vervangen door een dikkere leiding verlaagt de drukval, maar legt de productie stil', 'Een dunnere leiding kost minder pompenergie', 'Eerst de drukval per leidingdeel meten, zodat je het echte knelpunt aanpakt'],
          answers: ['Een parallelle leiding naast de bestaande verdeelt het debiet en verlaagt de drukval', 'Vervangen door een dikkere leiding verlaagt de drukval, maar legt de productie stil', 'Eerst de drukval per leidingdeel meten, zodat je het echte knelpunt aanpakt'],
          why: 'Twee gelijke leidingen dragen elk de helft van het debiet, dus de drukval zakt naar zo’n een kwart. Een dikkere leiding doet hetzelfde, maar vraagt stilstand. Een dunnere leiding kost juist meer pompenergie.',
        },
        {
          q: 'Een project kiest tussen een goedkopere dunne en een duurdere dikke leiding. Wat is de beste vraag?',
          kind: 'best',
          options: ['Wat kost elke variant over de levensduur, pompenergie meegerekend?', 'Welke variant is het goedkoopst in aanschaf?', 'Welke variant houdt de snelheid tussen 1 en 3 m/s?', 'Welke variant vraagt de minste ondersteuning?'],
          answer: 'Wat kost elke variant over de levensduur, pompenergie meegerekend?',
          close: 'Welke variant houdt de snelheid tussen 1 en 3 m/s?',
          why: 'De economische diameter is waar aanschaf en pompenergie samen het laagst zijn. De ontwerpsnelheid is een vuistregel voor die optelsom, en de aanschafprijs alleen is de typische fout: het project kiest de goedkoopste leiding en geeft de productie een pomprekening mee.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Economische diameter', 'De diameter met de laagste levensduurkosten'],
            ['Afschuifverdunnend', 'Dunner worden naarmate het sneller geschoven wordt'],
            ['Reologiedata', 'Metingen van hoe de dikte met de afschuiving verandert'],
            ['Wrijvingsvermogen', 'Drukval maal debiet: het vermogen dat een leiding kost'],
          ],
          why: 'De eerste en de laatste term horen bij de keuze van de leidingmaat; de middelste twee bij dikke voedingsproducten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant. Een project voor een tweede reactor stelt een nieuwe transportleiding van 400 m voor in de kleinste maat die “het debiet aankan”, om binnen budget te blijven. De energiemanager zit niet in het projectteam.',
        ask: 'Wat vraag je het projectteam?',
        model: 'Welke snelheid en wrijvingsdrukval geeft de gekozen maat, en wat geeft één maat groter? Hoeveel uur per jaar gaat hij draaien, en wat kost de pompenergie per jaar bij elke optie? Wat zijn de extra aanschafkosten, en de terugverdientijd? Dwingt de kleinere leiding een grotere pomp af? Laten we de levensduurkosten van beide opties op één blad zetten voordat het budget beslist.',
        rubric: [
          'Vraagt naar snelheid en drukval bij de gekozen en de volgende maat',
          'Rekent de drukval om naar pompenergie en kosten per jaar',
          'Vergelijkt levensduurkosten, niet alleen de aanschafprijs',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom de goedkoopste leiding vaak de duurste is.',
      terms: [
        { term: 'Economische leidingdiameter', def: 'De leidingmaat waarbij aanschafkosten plus pompenergie over de levensduur het laagst zijn.' },
        { term: 'Levensduurkosten', def: 'Alle kosten van een asset over zijn leven: aanschaf, energie, bediening, onderhoud, stilstand en afvoer. Kort: LCC.' },
        { term: 'Wrijvingsvermogen', def: 'Drukval × debiet: het hydraulisch vermogen dat in een leiding aan wrijving verloren gaat, in watt.' },
        { term: 'Afschuifverdunnend', def: 'Dunner worden naarmate het sneller geschoven wordt, zoals yoghurt en veel sauzen; de viscositeit is niet één getal.' },
      ],
    },
    // Onderwerp: Pompen
    {
      id: 'eng.fluids.pumps',
      gist: 'Het werkpunt van een centrifugaalpomp ligt waar pompkarakteristiek en leidingkarakteristiek elkaar snijden; een verdringerpomp heeft een overdrukventiel nodig.',
      title: 'Pompkarakteristiek, leidingkarakteristiek en werkpunt',
      pre: [
        {
          q: 'Een centrifugaalpomp, een pomp met een draaiend wiel erin, draait met de persafsluiter (de afsluiter op zijn uitlaat) helemaal dicht. Wat gebeurt er?',
          options: ['De druk stijgt wat, het debiet is nul en de vloeistof warmt op', 'De druk loopt op tot de leiding ten slotte knapt', 'De pomp slaat vanzelf af zodra het debiet op nul komt', 'Niks bijzonders: dat is gewoon een normaal werkpunt'],
          answer: 'De druk stijgt wat, het debiet is nul en de vloeistof warmt op',
          why: 'Een centrifugaalpomp heeft zijn hoogste opvoerhoogte bij nul debiet; al zijn vermogen wordt dan warmte in de ingesloten vloeistof.',
        },
      ],
      parts: [
        {
          id: 'centrifugal',
          title: 'De centrifugaalpomp',
          teach: [
            'Twee pompfamilies. Een centrifugaalpomp draait een waaier (impeller) rond, een wiel met gebogen schoepen, en slingert de vloeistof naar buiten. Hij is eenvoudig, goedkoop en ideaal voor dunne vloeistoffen en grote debieten.\n\nZijn debiet zakt als de tegendruk stijgt, en tegen een dichte afsluiter roert hij alleen maar: de druk bereikt zijn maximum, het debiet is nul en de ingesloten vloeistof warmt op.',
          ],
          ask: ['r4'],
        },
        {
          id: 'displacement',
          title: 'De verdringerpomp en het overdrukventiel',
          teach: [
            'Een verdringerpomp (tandwiel, lob, schroef, zuiger, membraan) duwt per omwenteling een vast volume, dus zijn debiet verandert nauwelijks met de druk. Geschikt voor dikke vloeistoffen, doseren en hoge druk.\n\nMaar tegen een dichte afsluiter loopt de druk op tot er iets breekt. Daarom heeft hij een overdrukventiel (relief valve) nodig: een veerbelaste klep die bij een ingestelde druk opengaat en de vloeistof terugstuurt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curves',
          title: 'Pomp- en leidingkarakteristiek',
          teach: [
            'Een centrifugaalpomp heeft een pompkarakteristiek: opvoerhoogte tegen debiet, hoog bij weinig debiet en dalend naarmate het debiet stijgt. Het leidingwerk heeft een leidingkarakteristiek: statische opvoerhoogte (hoogteverschil en vatdruk die overwonnen moeten worden) plus wrijving, die met het debiet in het kwadraat groeit.\n\nWaar de twee lijnen elkaar snijden ligt het werkpunt: het debiet en de opvoerhoogte die je echt krijgt. Verander het leidingwerk en het werkpunt schuift over de pompkarakteristiek.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'bep',
          title: 'Het best efficiency point',
          teach: [
            'Elke pomp heeft een best efficiency point (BEP), het debiet waarbij hij het zuinigst en rustigst draait. Ver ervan af, grofweg onder 70% of boven 120% van het BEP-debiet, krijg je trillingen, opwarming en slijtage van afdichtingen en lagers.\n\nDe mechanische afdichting (mechanical seal), waar de draaiende as het pomphuis uit gaat, begeeft het meestal als eerste; trillingsmetingen staan in de module Onderhoud. Veel “slechte pompen” zijn goede pompen op de verkeerde plek op hun karakteristiek.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'throttle',
          title: 'Smoren en te grote pompen',
          teach: [
            'Smoren, een afsluiter dichtknijpen om het debiet te verlagen, verschuift het werkpunt door extra wrijving: het werkt, maar je verstookt energie over de afsluiter. Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte; de motor moet dat leveren gedeeld door het pomprendement.\n\nWaarom zijn zoveel pompen te groot? Elke ontwerper telt een veiligheidsmarge op debiet en opvoerhoogte, en die marges stapelen zich op. Scherpe vraag: “Wat zijn nu het echte debiet en de opvoerhoogte, vergeleken met het BEP?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpomp is gekozen met zijn best efficiency point (BEP) bij 100 m³ per uur, maar de fabriek heeft er maar 60 nodig, dus een afsluiter staat half dicht. Bij 60 m³ per uur maakt de pomp 45 m opvoerhoogte, terwijl het leidingwerk maar 25 m nodig heeft: de andere 20 m gaan op in de afsluiter.\n\nHet hydraulisch vermogen van de pomp is dan zo’n 7,4 kW, terwijl er maar 4,1 kW nodig is. Zo’n 3,3 kW gaat verloren in de afsluiter: ruim 26.000 kWh per jaar bij 8.000 uur, nog vóór motor- en pompverliezen.\n\nEn op 60% van het BEP-debiet trilt de pomp: afdichtingen houden vier maanden. De waaier afdraaien (op de draaibank kleiner maken) of een toerenregeling lost allebei op.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Die pomp is niet slecht, hij is dichtgeknepen tot 60% van zijn BEP. Draai de waaier af en ik durf te wedden dat het afdichtingsprobleem weg is.”',
      recall: [
        {
          q: 'Een tandwielpomp, een verdringerpomp, draait en iemand draait de persafsluiter dicht. Wat beschermt pomp en leiding?',
          options: ['Een terugslagklep in de persleiding van de pomp', 'Een overdrukventiel', 'Een vuilfilter aan de zuigzijde van de pomp', 'Niks: het debiet stopt gewoon'],
          answer: 'Een overdrukventiel',
          why: 'Een verdringerpomp blijft volume duwen, dus de druk loopt op tot een overdrukventiel opent of er iets breekt. Een terugslagklep houdt alleen terugstroming tegen.',
        },
        {
          q: 'Wat is het werkpunt van een centrifugaalpomp?',
          options: ['Het debiet dat de fabrikant op het typeplaatje heeft gezet', 'Het snijpunt van pomp- en leidingkarakteristiek', 'Het punt op zijn karakteristiek met de hoogste opvoerhoogte', 'Het debiet waarbij de pomp begint te caviteren'],
          answer: 'Het snijpunt van pomp- en leidingkarakteristiek',
          why: 'Alleen daar is wat de pomp levert gelijk aan wat het systeem vraagt.',
        },
        {
          q: 'Een pomp moet hetzelfde debiet blijven leveren, maar nu tegen twee keer zoveel opvoerhoogte. Wat gebeurt er met het hydraulisch vermogen dat hij aan het water afgeeft?',
          options: ['Het blijft gelijk, want het debiet verandert niet', 'Het wordt vier keer zo groot', 'Het halveert', 'Het verdubbelt, want het vermogen schaalt met de opvoerhoogte'],
          answer: 'Het verdubbelt, want het vermogen schaalt met de opvoerhoogte',
          why: 'Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte. Bij gelijk debiet en dichtheid verdubbelt het vermogen dus met de opvoerhoogte: het is geen kwadraat.',
        },
        {
          q: 'Een centrifugaalpomp draait het hele jaar op 40% van zijn BEP-debiet. Wat is het waarschijnlijke gevolg?',
          options: ['Hij draait op zijn zuinigste punt', 'Meer trillingen, opwarming en slijtage van afdichtingen en lagers', 'Minder slijtage, want hij pompt veel minder dan waarvoor hij gebouwd is', 'Geen merkbaar gevolg voor de pomp'],
          answer: 'Meer trillingen, opwarming en slijtage van afdichtingen en lagers',
          why: 'Ver links van het BEP wordt de stroming in de pomp onrustig en belast die as, afdichtingen en lagers.',
        },
        {
          q: 'Welke uitspraken over een centrifugaalpomp kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Zijn debiet zakt als de tegendruk stijgt', 'Tegen een dichte afsluiter roert hij slechts rond en warmt de ingesloten vloeistof op', 'Zijn debiet verandert nauwelijks met de druk', 'Hij is eenvoudig en geschikt voor dunne vloeistoffen en grote debieten', 'Tegen een dichte afsluiter heeft hij een overdrukventiel nodig'],
          answers: ['Zijn debiet zakt als de tegendruk stijgt', 'Tegen een dichte afsluiter roert hij slechts rond en warmt de ingesloten vloeistof op', 'Hij is eenvoudig en geschikt voor dunne vloeistoffen en grote debieten'],
          why: 'Een centrifugaalpomp slingert de vloeistof naar buiten, dus het debiet zakt als de tegendruk stijgt, en tegen een dichte afsluiter loopt de druk niet verder op. Een vast debiet en een overdrukventiel horen bij de verdringerpomp.',
        },
        {
          q: 'Zet de stappen om het werkpunt van een centrifugaalpomp te bepalen in de goede volgorde.',
          kind: 'order',
          items: ['Neem de pompkarakteristiek: opvoerhoogte tegen debiet', 'Teken de leidingkarakteristiek: statische opvoerhoogte plus wrijving die met het debiet in het kwadraat groeit', 'Zoek het snijpunt van de twee lijnen: het werkpunt', 'Vergelijk het werkpunt met het BEP van de pomp'],
          why: 'Het werkpunt is waar wat de pomp levert gelijk is aan wat het systeem vraagt. Pas daarna zie je of de pomp dicht genoeg bij zijn BEP draait.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Waaier', 'Draaiend wiel met gebogen schoepen dat de vloeistof naar buiten slingert'],
            ['Overdrukventiel', 'Veerbelaste klep die bij een ingestelde druk opengaat'],
            ['BEP', 'Het debiet waarbij de pomp het zuinigst en rustigst draait'],
            ['Mechanische afdichting', 'Afdichting waar de draaiende as het pomphuis uitgaat'],
          ],
          why: 'De waaier en het overdrukventiel horen bij het type pomp; het BEP en de mechanische afdichting bij hoe lang een pomp meegaat.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant. De onderhoudsleider zegt dat pomp P-204 “mechanical seals vreet”, de afdichtingen waar de as de pomp uit gaat, en wil overstappen op een duurder merk.',
        ask: 'Wat vraag je voordat ze dat kopen?',
        model: 'Waar op zijn karakteristiek draait P-204 echt: wat zijn het werkelijke debiet en de opvoerhoogte ten opzichte van zijn BEP? Wordt hij met een afsluiter gesmoord? Zijn er tekenen van cavitatie, koken bij de pompinlaat, zoals een grindgeluid of een lage zuigtank? En past het type afdichting bij deze vloeistof en temperatuur? Een pomp die ver van zijn BEP draait, vreet elk merk afdichting.',
        rubric: [
          'Vraagt naar het werkelijke werkpunt ten opzichte van het BEP',
          'Checkt op smoren of een te grote pomp',
          'Denkt aan cavitatie en de keuze van de afdichting voordat het merk de schuld krijgt',
        ],
      },
      sayIt: 'Leg een onderhoudsplanner in 60 seconden uit wat een pompkarakteristiek, een leidingkarakteristiek en het werkpunt zijn.',
      terms: [
        { term: 'Centrifugaalpomp', def: 'Pomp met een draaiende waaier; het debiet zakt als de tegendruk stijgt.' },
        { term: 'Verdringerpomp', def: 'Pomp die per omwenteling een vast volume verplaatst; heeft een overdrukventiel nodig.' },
        { term: 'Pompkarakteristiek', def: 'De grafiek van de fabrikant met opvoerhoogte tegen debiet, bij een bepaald toerental.' },
        { term: 'Leidingkarakteristiek', def: 'De opvoerhoogte die het leidingwerk bij elk debiet vraagt: statische opvoerhoogte plus wrijving.' },
        { term: 'Werkpunt', def: 'Snijpunt van pomp- en leidingkarakteristiek: het echte debiet en de echte opvoerhoogte.' },
        { term: 'BEP', def: 'Best efficiency point: het debiet waarbij een pomp het zuinigst en rustigst draait.' },
      ],
    },
    {
      id: 'eng.fluids.speed',
      gist: 'Bij een centrifugaalpomp schaalt het vermogen met het toerental tot de derde macht, dus toerenregeling bespaart veel in wrijvingssystemen en minder bij veel statische opvoerhoogte.',
      title: 'Toerenregeling en de affiniteitswetten',
      pre: [
        {
          q: 'Een pomp laat water rondgaan in een gesloten circuit zonder hoogteverschil, dus al zijn opvoerhoogte gaat op aan wrijving. Hij gaat terug naar 80% toerental. Wat gebeurt er ongeveer met zijn vermogen?',
          options: ['Dat zakt naar 80%, net als het toerental', 'Dat zakt naar 64%, met het toerental in het kwadraat', 'Dat zakt naar ongeveer de helft', 'Dat blijft gelijk, want het circuit is hetzelfde'],
          answer: 'Dat zakt naar ongeveer de helft',
          why: 'Vermogen schaalt met het toerental tot de derde: 0,8 × 0,8 × 0,8 = 0,51.',
        },
      ],
      parts: [
        {
          id: 'laws',
          title: 'De affiniteitswetten',
          teach: [
            'Een frequentieregelaar verandert het toerental van een motor door de frequentie te veranderen van de stroom die hij de motor geeft: 50 Hz is vol toerental op het Europese net, 40 Hz is 80%.\n\nVoor een centrifugaalpomp of ventilator zeggen de affiniteitswetten: het debiet schaalt met het toerental, de opvoerhoogte met het toerental in het kwadraat, en het vermogen met het toerental tot de derde. Op 80% toerental krijg je 80% debiet, 64% opvoerhoogte en zo’n 51% vermogen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'throttle',
          title: 'Smoren of toerenregeling',
          teach: [
            'Vergelijk dat met smoren: een afsluiter verder dichtdraaien om het debiet te verlagen. Wil je zo 80% debiet, dan blijft de pomp op vol toerental draaien en zakt zijn vermogen maar een beetje, want de afsluiter verstookt de extra opvoerhoogte.\n\nBij systemen die vooral wrijving zijn, zoals circulatiecircuits, ventilatie en koelcircuits, bespaart toerenregeling meestal veel meer.',
          ],
          ask: ['r4'],
        },
        {
          id: 'static',
          title: 'Statische opvoerhoogte',
          teach: [
            'Het addertje is de statische opvoerhoogte: de hoogte of druk die de pomp ook bij nul debiet moet overwinnen. Moet de pomp vloeistof 30 m omhoog brengen of in een vat van 5 bar duwen, dan moet hij die hoogte eerst halen voordat er überhaupt iets stroomt. Zet je het toerental te ver terug, dan zakt het debiet in tot nul.\n\nIn zulke systemen is de besparing kleiner dan de derdemachtswet suggereert: vraag hoeveel van de opvoerhoogte statisch is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'extras',
          title: 'Voordelen en kosten van de regelaar',
          teach: [
            'Andere voordelen: rustig opstarten, geen waterslag (de klap als de stroming plots stopt), en druk of debiet direct regelen vanaf een sensor in plaats van met een afsluiter.\n\nKosten: de regelaar zelf, zo’n 3% verlies in de regelaar, harmonischen (harmonics: vervorming van de netspanning die transformatoren kan opwarmen en andere apparatuur kan storen), en lagerstromen: kleine stroompjes door de motorlagers die er putjes in branden. Motoren en regelaars uitgebreid: module Motoren, aandrijvingen en perslucht.',
          ],
          ask: ['r5'],
        },
        {
          id: 'profile',
          title: 'Het belastingprofiel',
          teach: [
            'Experts waarschuwen dat de derdemachtswet te rooskleurig is: bij laag toerental zakt ook het rendement van motor en pomp, dus de echte besparing is kleiner. Veelvoorkomende valkuil: een regelaar die erop zit maar op 50 Hz blijft staan, met de oude afsluiter nog steeds gesmoord.\n\nDaarom rekenen engineers de case door met een belastingprofiel: hoeveel uur per jaar bij welk debiet. Scherpe vraag: “Laat me het toerental en de klepstand over een normale week zien.”',
          ],
          example: {
            kind: 'worked',
            text: 'Een circulatiepomp trekt op vol toerental 30 kW in een circuit met alleen wrijving. Hij draait 8.000 uur per jaar: 2.000 uur op vol debiet en 6.000 uur op 70% debiet.\n\nSmoort een afsluiter hem terug naar 70% debiet, dan trekt hij volgens de pompkarakteristiek nog steeds zo’n 25,5 kW: samen zo’n 213.000 kWh per jaar. Met een frequentieregelaar op 70% toerental zakt het vermogen naar zo’n 10 kW, met 3% verlies in de regelaar erbij: samen zo’n 125.000 kWh per jaar.\n\nDat scheelt zo’n 88.000 kWh per jaar, ruwweg €13.000 bij €0,15 per kWh, voor een regelaar die een fractie daarvan kost.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is een gesloten circuit, alleen wrijving. Zet er een regelaar op, regel op drukverschil (het verschil in druk over het circuit), en die afsluiter kan gewoon open.”',
      recall: [
        {
          q: 'Een pomp in een circuit met alleen wrijving gaat terug naar 50% toerental, zonder verliezen in de regelaar. Wat gebeurt er ongeveer met zijn vermogen?',
          options: ['Het halveert ongeveer', 'Het zakt tot ongeveer een kwart', 'Het zakt tot ongeveer een achtste', 'Het zakt tot ongeveer 70%'],
          answer: 'Het zakt tot ongeveer een achtste',
          why: 'Het vermogen schaalt met het toerental tot de derde macht, dus een half toerental geeft ongeveer een achtste van het vermogen. Het debiet halveert, de opvoerhoogte zakt tot een kwart.',
        },
        {
          q: 'Een centrifugaalpomp levert op vol toerental 200 m³ per uur in een circuit met alleen wrijving. Hij gaat naar 75% toerental. Welk debiet levert hij volgens de affiniteitswetten, in m³ per uur?',
          number: 150,
          tolerance: 1,
          unit: 'm³/h',
          hint: 'Het debiet schaalt recht evenredig met het toerental.',
          why: 'Debiet schaalt met het toerental: 0,75 × 200 = 150 m³ per uur.',
        },
        {
          q: 'Waar bespaart een frequentieregelaar op een pomp meestal het minst?',
          options: ['Op een gesloten circulatiecircuit zonder hoogteverschil', 'Op een pomp die vooral water tegen een groot vast hoogteverschil oppompt', 'Op een ventilator die het grootste deel van de dag op deellast blijft draaien', 'Op een circulatiepomp met veel wrijving en een regelklep die bijna dicht staat'],
          answer: 'Op een pomp die vooral water tegen een groot vast hoogteverschil oppompt',
          why: 'Bij veel statische opvoerhoogte kan het toerental maar een beetje omlaag voordat het debiet stopt, dus de winst volgens de derdemachtswet blijft klein.',
        },
        {
          q: 'Wat is de belangrijkste invoer om de jaarlijkse besparing van een frequentieregelaar op een pomp te schatten?',
          options: ['Het vermogen op het typeplaatje van de motor en de energieprijs', 'Een belastingprofiel: uren per jaar per debiet', 'De aanschafprijs van de pomp zelf', 'De ontwerpopvoerhoogte en het ontwerpdebiet van de pomp'],
          answer: 'Een belastingprofiel: uren per jaar per debiet',
          why: 'De besparing hangt af van hoe lang de pomp op lager debiet draait; op vol debiet bespaart een regelaar niks.',
        },
        {
          q: 'Een circulatiepomp in een circuit met alleen wrijving moet voortaan 70% van het debiet leveren. Wat is de beste reactie?',
          kind: 'best',
          options: ['Het toerental verlagen: het vermogen zakt dan veel sterker dan bij smoren', 'De afsluiter dichtknijpen: dat is snel en goedkoop, en de pomp neemt dan ook minder op', 'Een tweede pomp parallel zetten en allebei op vol toerental laten draaien', 'Een kleinere motor plaatsen en verder niets veranderen'],
          answer: 'Het toerental verlagen: het vermogen zakt dan veel sterker dan bij smoren',
          close: 'De afsluiter dichtknijpen: dat is snel en goedkoop, en de pomp neemt dan ook minder op',
          why: 'Smoren verlaagt het vermogen maar een beetje, omdat de afsluiter de extra opvoerhoogte verstookt. Toerenregeling volgt de derdemachtswet en bespaart in een wrijvingscircuit veel meer.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Frequentieregelaar', 'Verandert het motortoerental door de frequentie aan te passen'],
            ['Harmonischen', 'Vervorming van de netspanning die transformatoren kan opwarmen'],
            ['Lagerstromen', 'Kleine stroompjes door de motorlagers die er putjes in branden'],
            ['Waterslag', 'De klap als de stroming plots stopt'],
          ],
          why: 'De frequentieregelaar is de oplossing; de harmonischen en lagerstromen zijn zijn bijwerkingen en de waterslag is iets wat hij met een rustige start voorkomt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om de besparing van een toerenregeling te onderbouwen in de goede volgorde.',
          kind: 'order',
          items: ['Leg vast hoeveel uur per jaar de pomp op welk debiet draait', 'Bepaal bij elk debiet het vermogen met afsluiter en met toerenregeling', 'Reken het verschil om naar kWh en euro’s per jaar', 'Controleer na de installatie toerental en klepstand over een normale week'],
          why: 'Zonder belastingprofiel is er geen besparing te rekenen, en zonder controle achteraf blijft de afsluiter soms gewoon smoren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de voedingsmiddelenindustrie. Een leverancier wil frequentieregelaars op alle 40 pompen zetten, met “50% energiebesparing gegarandeerd”.',
        ask: 'Wat vraag je voordat iemand tekent?',
        model: 'Welke van deze pompen draaien echt lang op lager debiet, en welke staan vol open? Hoeveel van de opvoerhoogte is per pomp statisch? Een pomp die naar een hoge tank pompt, bespaart weinig. Kunnen we op de tien grootste twee weken debiet of klepstand loggen voor een belastingprofiel? En wat betekent “gegarandeerd” precies: hoe gemeten, tegen welke nulmeting (baseline), het verbruik van vóór de verandering?',
        rubric: [
          'Vraagt welke pompen op deellast draaien en hoe lang',
          'Noemt statische opvoerhoogte als grens aan de besparing',
          'Vraagt om metingen: belastingprofiel en een nulmeting voor de garantie',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden de affiniteitswetten uit, en waarom een frequentieregelaar niet op elke pomp bespaart.',
      terms: [
        { term: 'Frequentieregelaar', def: 'Regelt het toerental van een motor door de frequentie van de voeding te veranderen; ook wel VFD of omvormer.' },
        { term: 'Affiniteitswetten', def: 'Debiet schaalt met het toerental, opvoerhoogte met het kwadraat, vermogen met de derde macht.' },
        { term: 'Smoren', def: 'Een afsluiter dichtknijpen om het debiet te verlagen; de pomp blijft op vol toerental en de afsluiter verstookt de extra opvoerhoogte.' },
        { term: 'Statische opvoerhoogte', def: 'Hoogte- en drukverschil dat de pomp ook bij nul debiet moet overwinnen.' },
        { term: 'Belastingprofiel', def: 'Uren per jaar bij elk debiet of elke belasting; de basis van elke besparingsschatting.' },
      ],
    },
    {
      id: 'eng.fluids.cavitation',
      gist: 'Een pomp cavitateert als de druk bij de inlaat onder de dampspanning zakt; houd NPSHa boven NPSHr, met marge.',
      title: 'Cavitatie en NPSH',
      pre: [
        {
          q: 'Een pomp klinkt alsof hij grind verpompt. Zijn zuigtank, de tank waar hij uit zuigt, is bijna leeg en de vloeistof is heet. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Een losse koppeling tussen de motor en de pomp', 'Te veel weerstand aan de perskant van de pomp', 'Een verstopte koelopening van de motor van de pomp', 'Cavitatie door te weinig zuigmarge'],
          answer: 'Cavitatie door te weinig zuigmarge',
          why: 'Een laag tankniveau en hete vloeistof verkleinen allebei de marge tegen koken bij de pompinlaat; de bellen die ontstaan en imploderen klinken als grind.',
        },
      ],
      parts: [
        {
          id: 'boiling',
          title: 'Koken door lage druk',
          teach: [
            'Een vloeistof kookt als de druk erop onder zijn dampspanning zakt, en die stijgt met de temperatuur. Water van 20 °C kookt bij ongeveer 0,023 bar absoluut (gemeten vanaf vacuüm); bij 80 °C al bij zo’n 0,47 bar absoluut.\n\nKoken gaat dus niet alleen over warmte. Verlaag de druk genoeg en koud water kookt ook.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bubbles',
          title: 'Cavitatie in de pomp',
          teach: [
            'Bij de pompinlaat is de druk het laagst. Zakt die onder de dampspanning, dan ontstaan daar dampbellen die verderop in de waaier, het draaiende wiel, met geweld imploderen. Dat is cavitatie.\n\nKenmerken: een knetterend geluid alsof er grind doorheen gaat, trillingen, dalend debiet en opvoerhoogte, en een aangevreten, sponsachtige waaier. Ook afdichtingen en lagers lijden eronder. Flinke cavitatie kan een waaier in een paar weken slopen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'npsh',
          title: 'NPSHa en NPSHr',
          teach: [
            'Engineers checken dit met NPSH, net positive suction head, in meters. NPSHr (required, benodigd) komt van de karakteristiek van de pompfabrikant en stijgt met het debiet.\n\nNPSHa (available, beschikbaar) volgt uit de installatie: de druk op het vloeistofoppervlak als opvoerhoogte, plus de vloeistofhoogte boven de pompinlaat, min de wrijving in de zuigleiding (de leiding van tank naar pomp), min de dampspanning als opvoerhoogte. De regel: NPSHa moet boven NPSHr blijven, met marge.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'fixes',
          title: 'Wat NPSHa verlaagt',
          teach: [
            'Wat NPSHa verlaagt: een laag tankniveau, hete vloeistof, een lange of nauwe zuigleiding, een verstopt zuigfilter (suction strainer), een half dichte zuigafsluiter, een vat onder vacuüm.\n\nOplossingen: de tank hoger of de pomp lager, een wijdere en kortere zuigleiding, koelere vloeistof, een schoon filter, en nooit aan de zuigkant knijpen. Boven het ontwerpdebiet draaien verhoogt NPSHr.',
          ],
          ask: ['r3'],
        },
        {
          id: 'margin',
          title: 'Hoeveel marge is genoeg',
          teach: [
            'Een detail dat velen missen: fabrikanten meten NPSHr op het punt waar de opvoerhoogte al 3% is gezakt door cavitatie. Bij NPSHa = NPSHr caviteert de pomp dus al.\n\nExperts verschillen over hoeveel marge genoeg is. De richtlijn van het Hydraulic Institute, de Amerikaanse pompvereniging, adviseert een NPSHa van grofweg 1,1 tot 2 keer NPSHr, afhankelijk van de toepassing: meer voor grote, snelle pompen. Scherpe vraag: “Wat is NPSHa bij het laagste tankniveau en op de heetste dag, niet bij ontwerp?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een condensaatpomp haalt water van 95 °C uit een tank die open staat naar de buitenlucht. Druk op het oppervlak: 1,01 bar absoluut; dampspanning bij 95 °C: 0,85 bar. Het verschil, 0,16 bar, is zo’n 1,7 m water.\n\nHet vloeistofniveau staat 1,5 m boven de pompinlaat; de wrijving in de zuigleiding is 0,5 m. Daarmee is NPSHa zo’n 2,7 m. Volgens de karakteristiek is NPSHr bij dit debiet 3,0 m, en de waaier is aangevreten.',
            ask: 'Wat zegt dit, en wat is de oplossing?',
            reveal: 'NPSHa ligt onder de 3,0 m NPSHr, dus de pomp caviteert, en de waaier laat het zien.\n\nDe tank 1 m hoger zetten geeft NPSHa van zo’n 3,7 m: een marge van 0,7 m, zo’n 1,2 keer NPSHr. Dat is aan de lage kant van wat gebruikelijk is, dus check het bij de pompleverancier. Dát is de oplossing, niet een ander pompmerk.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Heet condensaat met anderhalve meter vloeistof boven de pomp. Natuurlijk caviteert die. Zet die tank hoger.”',
      recall: [
        {
          q: 'Een pomp zuigt uit een open tank en begint te caviteren. Welke verandering verlaagt de beschikbare NPSH nog verder?',
          options: ['Een hoger vloeistofniveau in de zuigtank', 'Hetere vloeistof in de zuigtank', 'Een wijdere, kortere zuigleiding vanaf de tank', 'De pomp op een lager toerental laten draaien'],
          answer: 'Hetere vloeistof in de zuigtank',
          why: 'Hetere vloeistof heeft een hogere dampspanning, en die gaat er bij NPSHa af.',
        },
        {
          q: 'Een installatie met een pomp onder een open tank wordt gecontroleerd op cavitatie. Aan welke voorwaarde moet je voldoen?',
          options: ['De dampspanning van de vloeistof moet boven de druk bij de pompinlaat blijven', 'NPSHa boven NPSHr, met marge', 'NPSHr moet boven NPSHa blijven', 'De zuigleiding moet zo nauw mogelijk zijn, zodat de vloeistof sneller binnenkomt'],
          answer: 'NPSHa boven NPSHr, met marge',
          why: 'De installatie moet meer zuigmarge bieden dan de pomp bij dat debiet nodig heeft, en NPSHr zit al op 3% verlies aan opvoerhoogte.',
        },
        {
          q: 'Een pomp zuigt water uit een open tank. Uitgedrukt als opvoerhoogte: de druk op het vloeistofoppervlak is 10,3 m, de dampspanning 0,4 m, het vloeistofniveau staat 2 m boven de pompinlaat en de wrijving in de zuigleiding is 1,5 m. Wat is de beschikbare NPSH, in m?',
          number: 10.4,
          tolerance: 0.1,
          unit: 'm',
          hint: 'Tel de druk op het oppervlak en de vloeistofhoogte op, en trek de wrijving in de zuigleiding en de dampspanning eraf.',
          why: 'NPSHa = druk op het oppervlak + hoogte − wrijving − dampspanning = 10,3 + 2 − 1,5 − 0,4 = 10,4 m.',
        },
        {
          q: 'Een operator draait de zuigafsluiter van een centrifugaalpomp half dicht om het debiet te verlagen. Wat doet dat?',
          options: ['Dat is de aanbevolen manier om het debiet van een pomp te verlagen', 'Meer kans op cavitatie; knijp liever aan de perskant', 'Het verhoogt de NPSHa, omdat er minder vloeistof naar de pomp stroomt', 'Het heeft geen merkbaar effect op de pomp, de afdichting of de lagers'],
          answer: 'Meer kans op cavitatie; knijp liever aan de perskant',
          why: 'Knijpen aan de zuigkant geeft extra wrijving vóór de pomp, en dat verlaagt NPSHa.',
        },
        {
          q: 'Welke verschijnselen horen bij cavitatie in een centrifugaalpomp waarvan de waaier is aangevreten? Kies alles wat past.',
          kind: 'all',
          options: ['Een stijgende opvoerhoogte naarmate de bellen groeien', 'Een knetterend geluid alsof er grind doorheen gaat', 'Een pomp die tegen een dichte afsluiter rondroert', 'Trillingen en een dalend debiet', 'Putjes in de waaier, die er sponsachtig uitziet'],
          answers: ['Een knetterend geluid alsof er grind doorheen gaat', 'Trillingen en een dalend debiet', 'Putjes in de waaier, die er sponsachtig uitziet'],
          why: 'De dampbellen imploderen verderop in de waaier: dat geeft geluid, trillingen, dalend debiet en dalende opvoerhoogte, en uiteindelijk putjes in het metaal. De opvoerhoogte stijgt niet, en rondroeren tegen een dichte afsluiter is een ander verschijnsel.',
        },
        {
          q: 'Een pomp heeft bij het ontwerpdebiet een NPSHr van 4,0 m en bij ontwerp een NPSHa van 4,3 m. Wat is de beste conclusie?',
          kind: 'best',
          options: ['De pomp is veilig, want NPSHa ligt boven NPSHr', 'De pomp heeft meteen een grotere waaier nodig', 'Er is geen risico zolang de pomp niet knettert', 'De marge is krap: toets NPSHa ook bij het laagste niveau en de heetste dag'],
          answer: 'De marge is krap: toets NPSHa ook bij het laagste niveau en de heetste dag',
          close: 'De pomp is veilig, want NPSHa ligt boven NPSHr',
          why: 'NPSHr is gemeten op het punt waar de opvoerhoogte al 3% is gezakt, dus een marge van enkele procenten is te weinig. Het Hydraulic Institute adviseert grofweg 1,1 tot 2 keer NPSHr, en NPSHa moet gelden voor het slechtste geval, niet voor het ontwerp.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['NPSHr', 'Benodigde zuigdruk volgens de karakteristiek van de fabrikant, stijgt met het debiet'],
            ['NPSHa', 'Beschikbare zuigdruk uit de installatie'],
            ['Dampspanning', 'Druk waaronder een vloeistof kookt, stijgt met de temperatuur'],
            ['Zuigfilter', 'Grof filter vóór de pomp dat NPSHa verlaagt als het dichtslibt'],
          ],
          why: 'NPSHr komt van de pomp en NPSHa van de installatie; de dampspanning en het zuigfilter bepalen mee hoeveel NPSHa er overblijft.',
        },
      ],
      situation: {
        scene: 'Je zit bij een brouwerij. De CIP-retourpomp, die de reinigingsvloeistof terugpompt na het reinigen van tanks en leidingen zonder demontage, heeft dit jaar al drie keer een nieuwe waaier nodig gehad; de oude zijn aangevreten als een spons. Onderhoud geeft de leverancier de schuld.',
        ask: 'Wat vraag je?',
        model: 'Dat aanvreten lijkt op cavitatie. Hoe heet is de reinigingsvloeistof bij de pomp, en hoe hoog staat het niveau boven de pompinlaat? Hoe lang en nauw is de zuigleiding, en zit er een filter of een half dichte afsluiter vóór de pomp? Wat is NPSHr bij het echte debiet, en draait hij boven het ontwerpdebiet? Laten we NPSHa en NPSHr naast elkaar leggen voordat we van leverancier wisselen.',
        rubric: [
          'Herkent het aanvreten als waarschijnlijk teken van cavitatie',
          'Vraagt naar temperatuur, vloeistofniveau en vernauwingen in de zuigleiding',
          'Stelt voor NPSHa met NPSHr te vergelijken bij het echte debiet',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit wat cavitatie is, en wat het erger maakt.',
      terms: [
        { term: 'Dampspanning', def: 'De druk waarbij een vloeistof bij een bepaalde temperatuur kookt; stijgt met de temperatuur.' },
        { term: 'Cavitatie', def: 'Dampbellen die in een pomp ontstaan en imploderen omdat de inlaatdruk te laag is.' },
        { term: 'Zuigleiding', def: 'De leiding van de tank naar de pompinlaat; de wrijving erin verlaagt NPSHa.' },
        { term: 'NPSHa', def: 'Beschikbare NPSH: de zuigmarge die de installatie biedt, in meters.' },
        { term: 'NPSHr', def: 'Benodigde NPSH: wat de pomp bij een bepaald debiet nodig heeft, volgens de fabrikant (gemeten bij 3% verlies aan opvoerhoogte).' },
      ],
    },
    {
      id: 'eng.fluids.pumpsystem',
      gist: 'Het systeemrendement van net tot water is motor × frequentieregelaar × pomp; bespaar ruwweg in deze volgorde: uitzetten, verliezen weghalen, dimensioneren, toerenregeling, revisie.',
      title: 'Pompsystemen: van net tot water',
      pre: [
        {
          q: 'Een koelsysteem draait het hele jaar twee identieke pompen parallel, allebei gesmoord. Eén pomp bij zijn BEP kan het grootste deel van het jaar de vraag aan. Wat is de eerste stap?',
          options: ['Beide pompen vervangen door grotere en zuinigere modellen', 'Beide smoorkleppen helemaal openzetten en het extra debiet accepteren', 'Op beide pompen een frequentieregelaar zetten en ze laten draaien', 'Meten, dan één pomp draaien en de tweede pas bij vraag bijzetten'],
          answer: 'Meten, dan één pomp draaien en de tweede pas bij vraag bijzetten',
          why: 'Eerst uitzetten wat niet nodig is, op basis van metingen; pas daarna kijken naar toerenregeling of nieuwe pompen.',
        },
      ],
      parts: [
        {
          id: 'efficiency',
          title: 'Rendement van net tot water',
          teach: [
            'Het systeemrendement (wire-to-water efficiency) is het hydraulisch vermogen dat het water bereikt, gedeeld door de elektriciteit uit het net: motor × frequentieregelaar × pomp. Met 95%, 97% en 70% is dat samen zo’n 64%.\n\nEen handboek (sourcebook) van het Amerikaanse DOE en het Hydraulic Institute noemt pomprendementen van 50 tot 60% of lager gewoon in fabrieken, en zegt dat een pomp 10 tot 25% van zijn rendement kan verliezen voordat hij vervangen wordt, door versleten slijtringen en waaiers.',
          ],
          ask: ['r0'],
        },
        {
          id: 'specific',
          title: 'Specifiek pompenergieverbruik',
          teach: [
            'Een handig fabrieksgetal is het specifiek pompenergieverbruik: kWh per verpompte m³. Het laat afwijkingen over maanden zien, en vergelijkt pompen die hetzelfde werk doen.\n\nHetzelfde handboek noemt twee alarmsignalen: een pomp die 30% of meer van zijn BEP-debiet af draait, en een systeemonbalans boven 20%, waarbij het geleverde hydraulisch vermogen meer dan een vijfde hoger is dan wat de gebruikers nodig hebben.',
          ],
          ask: ['r1'],
        },
        {
          id: 'options',
          title: 'De besparingsopties in volgorde',
          teach: [
            'De opties, ruwweg op volgorde: uitzetten wat niet nodig is (pompen voor niks, open bypassleidingen); systeemverliezen weghalen (kleppen open, filters schoon); goed dimensioneren (waaier afdraaien, kleinere pomp); toerenregeling; rendement herstellen door revisie.\n\nDe waaier afdraaien (impeller trimming) volgt de affiniteitswetten voor de diameter: debiet met de diameter, opvoerhoogte met het kwadraat, vermogen ruwweg met de derde macht. 2% afdraaien geeft zo’n 2% minder debiet, 4% minder opvoerhoogte en 6 tot 8% minder vermogen (het handboek noemt 8%). Waaiers gaan zelden onder zo’n 70% van hun oorspronkelijke maat.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'parallel',
          title: 'Pompen parallel',
          teach: [
            'Parallelle pompen zijn gewoon in koel- en watersystemen. Een tweede identieke pomp bijzetten verdubbelt het debiet niet als het systeem veel wrijving heeft: de leidingkarakteristiek wordt steiler, dus de tweede pomp voegt veel minder toe.\n\nCascaderegeling (staging) betekent zo weinig mogelijk pompen laten draaien, elk dicht bij zijn BEP. Met toerenregeling kunnen twee pompen op lager toerental zuiniger zijn dan één op vol toerental; de karakteristieken beslissen, niet de gewoonte.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Meten voordat je koopt',
          teach: [
            'Experts meten voordat ze kopen: een opklembare debietmeter (clamp-on), twee drukmeters en een vermogensmeter geven in een dag het echte werkpunt en rendement. In de Amerikaanse maakindustrie gebruiken pompen volgens dezelfde bron zo’n 27% van de elektriciteit van industriële systemen, dus dit telt.\n\nEnergie is meestal de grootste kostenpost over het leven van een pomp die veel uren draait. Scherpe vraag: “Wat is de kWh per m³ van deze pomp, en wat zou die moeten zijn?”',
          ],
          example: {
            kind: 'faded',
            text: 'Twee pompen van 55 kW leveren parallel koelwater bij een chemische fabriek, allebei gesmoord. Gemeten: samen 300 m³ per uur bij 42 m opvoerhoogte; elektrisch opgenomen 2 × 40 = 80 kW. De gebruikers hebben 300 m³ per uur bij 28 m nodig. De fabriek draait 8.000 uur per jaar bij €0,15 per kWh. De pompen leveren samen zo’n 34 kW hydraulisch, een systeemrendement van zo’n 43%; nodig is zo’n 23 kW, dus de systeemonbalans is zo’n 50%. Eén pomp met frequentieregelaar die 23 kW levert bij 70% van net tot water, neemt zo’n 33 kW op.',
            ask: 'Wat zegt dit, en wat stel je voor?',
            reveal: 'Een systeemrendement van 43% en een onbalans van 50% liggen ver van wat een goed systeem haalt: de onbalans hoort onder de 20%. Eén pomp met frequentieregelaar die levert wat nodig is, bespaart zo’n 47 kW: ruwweg 378.000 kWh en €57.000 per jaar.\n\nCheck welke reserve de fabriek nodig heeft voordat de tweede pomp eruit gaat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Drieënveertig procent van net tot water en de helft meer opvoerhoogte dan iemand nodig heeft. Dat pomphuis is een kachel.”',
      recall: [
        {
          q: 'Hoe bereken je het rendement van net tot water van een pompsysteem met motor, frequentieregelaar en pomp?',
          options: ['Het gemiddelde van de rendementen van motor, regelaar en pomp', 'Het rendement van de pomp, want motor en regelaar verliezen weinig', 'Het product van de rendementen van motor, regelaar en pomp', 'Het laagste van de drie rendementen'],
          answer: 'Het product van de rendementen van motor, regelaar en pomp',
          why: 'Elke schakel verliest een deel van wat de vorige doorgeeft, dus de rendementen worden met elkaar vermenigvuldigd. Met 95%, 97% en 70% blijft er maar zo’n 64% over: lager dan elke schakel apart.',
        },
        {
          q: 'Een pomp draait al jaren op 30 kW en 150 m³ per uur. Nu neemt hij nog steeds 30 kW op, maar levert hij maar 120 m³ per uur. Wat laat zijn specifiek pompenergieverbruik (kWh per m³) zien?',
          options: ['Het is gedaald: de pomp gebruikt minder energie per uur', 'Het is gestegen: dezelfde energie verplaatst nu minder water', 'Het is gelijk gebleven, omdat het opgenomen vermogen gelijk is', 'Het is gedaald: het lagere debiet geeft minder wrijving in het systeem'],
          answer: 'Het is gestegen: dezelfde energie verplaatst nu minder water',
          why: 'Specifiek pompenergieverbruik is de energie van een uur gedeeld door het volume dat in dat uur verpompt wordt. Dezelfde 30 kWh verplaatst nu 120 in plaats van 150 m³, dus het stijgt van 0,20 naar 0,25 kWh per m³: een afwijking om uit te zoeken.',
        },
        {
          q: 'Een waaier wordt 5% kleiner afgedraaid. Met de vuistregels (vermogen schaalt bij kleine stappen met de diameter tot de derde): met hoeveel zakt het vermogen ongeveer?',
          options: ['Zo’n 5%', 'Zo’n 10%', 'Zo’n 14%', 'Zo’n 25%'],
          answer: 'Zo’n 14%',
          why: '0,95³ = 0,857, dus het vermogen zakt met zo’n 14%.',
        },
        {
          q: 'Een koelcircuit met veel wrijving draait op één pomp. Een tweede identieke pomp wordt parallel bijgezet. Wat gebeurt er met het debiet?',
          options: ['Dat stijgt, maar veel minder dan het dubbele', 'Dat verdubbelt, want de pompen zijn gelijk', 'Dat daalt, want de pompen werken elkaar tegen', 'Dat blijft gelijk, want de leiding laat niet meer door'],
          answer: 'Dat stijgt, maar veel minder dan het dubbele',
          why: 'Meer debiet betekent meer wrijving: de leidingkarakteristiek wordt steiler, dus het werkpunt schuift naar een hogere opvoerhoogte en de tweede pomp voegt veel minder toe.',
        },
        {
          q: 'Zet de besparingsopties voor een pompsysteem in de volgorde waarin je ze meestal aanpakt.',
          kind: 'order',
          items: ['Zet uit wat niet nodig is, zoals pompen voor niks en open bypassleidingen', 'Haal systeemverliezen weg: kleppen open, filters schoon', 'Dimensioneer goed: waaier afdraaien of een kleinere pomp', 'Voeg toerenregeling toe', 'Herstel het rendement door revisie'],
          why: 'Eerst voorkom je dat je energie verspilt, dan maak je wat blijft zuiniger. Een toerenregeling op een pomp die te groot is of door een dichte klep smoort, verbergt het probleem in plaats van het op te lossen.',
        },
        {
          q: 'Een fabriek denkt dat haar grote koelwaterpomp te veel stroom gebruikt. Wat is de beste eerste stap?',
          kind: 'best',
          options: ['Een zuinigere pomp bestellen en de oude weghalen', 'De waaier laten afdraaien, want pompen zijn vaak te groot', 'Een toerenregelaar bestellen op basis van het vermogen op het typeplaatje', 'Debiet, druk en vermogen meten, zodat je kWh per m³ en het echte werkpunt kent'],
          answer: 'Debiet, druk en vermogen meten, zodat je kWh per m³ en het echte werkpunt kent',
          close: 'De waaier laten afdraaien, want pompen zijn vaak te groot',
          why: 'Met een opklembare debietmeter, twee drukmeters en een vermogensmeter ken je in een dag het echte werkpunt en rendement. Pas dan weet je of afdraaien, toerenregeling of niets de goede keuze is.',
        },
      ],
      practice: [
        {
          q: 'Welke signalen zeggen dat een pompsysteem aandacht verdient? Kies alles wat past.',
          kind: 'all',
          options: ['De pomp draait 30% of meer van zijn BEP-debiet af', 'Twee parallelle pompen draaien allebei dicht bij hun BEP', 'Het geleverde hydraulisch vermogen ligt ruim een vijfde boven de vraag', 'Het specifiek verbruik is al jaren gelijk', 'De klep achter de pomp staat vol open', 'Het specifiek pompenergieverbruik stijgt maand na maand'],
          answers: ['De pomp draait 30% of meer van zijn BEP-debiet af', 'Het geleverde hydraulisch vermogen ligt ruim een vijfde boven de vraag', 'Het specifiek pompenergieverbruik stijgt maand na maand'],
          why: 'Het DOE-handboek noemt een pomp die 30% of meer van zijn BEP af draait en een onbalans boven 20% als alarmsignalen, en een stijgend specifiek verbruik laat afwijkingen over maanden zien. De andere drie wijzen juist op een gezond systeem.',
        },
      ],
      situation: {
        scene: 'Je zit bij een grote zuivelfabriek. Op de energierekening is het koelwaterpomphuis een van de grootste stroomverbruikers. Niemand kent het echte debiet; de pompen zijn vijftien jaar geleden geplaatst voor een uitbreiding die er nooit kwam.',
        ask: 'Wat vraag je, en wat stel je voor te meten?',
        model: 'Hoeveel pompen draaien er, op welke klepstanden, en hoeveel uur? Kunnen we per pomp een week debiet, zuig- en persdruk en elektrisch vermogen meten? Dan kennen we het werkpunt, het systeemrendement en de systeemonbalans. Zijn de pompen gekozen voor een uitbreiding die nooit kwam, dan kan één pomp uitzetten, waaiers afdraaien of een toerenregeling elk veel opleveren. Welke pompen zijn nodig als reserve?',
        rubric: [
          'Vraagt naar echt debiet, opvoerhoogte, vermogen en draaiuren',
          'Rekent systeemrendement en systeemonbalans uit',
          'Overweegt uitzetten, afdraaien en toerenregeling, met oog voor reserve',
        ],
      },
      sayIt: 'Leg een energiemanager in 60 seconden uit wat systeemrendement is en hoe je verspilling in een pomphuis vindt.',
      terms: [
        { term: 'Systeemrendement', def: 'Hydraulisch vermogen dat het water bereikt gedeeld door de opgenomen elektriciteit: motor × frequentieregelaar × pomp.' },
        { term: 'Specifiek pompenergieverbruik', def: 'Elektriciteit per verpompte m³, in kWh per m³; volgt de prestatie van een pomp in de tijd.' },
        { term: 'Systeemonbalans', def: 'Hoeveel het geleverde hydraulisch vermogen hoger is dan wat de gebruikers nodig hebben; boven 20% wijst op verspilling (DOE).' },
        { term: 'Waaier afdraaien', def: 'Een waaier kleiner draaien om debiet, opvoerhoogte en vermogen blijvend te verlagen.' },
        { term: 'Parallelle pompen', def: 'Twee of meer pompen op één verzamelleiding; de tweede voegt minder debiet toe naarmate de wrijving groeit.' },
        { term: 'Cascaderegeling', def: 'Zo weinig mogelijk pompen laten draaien, elk dicht bij zijn BEP, en er pas meer bijzetten bij vraag.' },
      ],
    },
    // Onderwerp: Warmteoverdracht en warmtewisselaars
    {
      id: 'eng.fluids.transfer',
      gist: 'Warmte gaat door geleiding, convectie en straling; warmtestroom Q = U × A × ΔT, en het zwakste laagje bepaalt U.',
      title: 'Hoe warmte beweegt: geleiding, convectie, isolatie',
      pre: [
        {
          q: 'Warmte stroomt door de wand van een leiding van de hete stoom binnen naar de koude lucht buiten. Welke verandering laat meer warmte stromen?',
          options: ['Een dikkere laag isolatie eromheen', 'Koudere stoom in de leiding', 'Een groter temperatuurverschil', 'Stilstaande lucht rond de leiding in plaats van tocht'],
          answer: 'Een groter temperatuurverschil',
          why: 'Warmtestroom = U × oppervlak × temperatuurverschil: een groter verschil drijft meer warmte. Isolatie en stilstaande lucht remmen hem af.',
        },
      ],
      parts: [
        {
          id: 'modes',
          title: 'Drie manieren van warmtetransport',
          teach: [
            'Warmte stroomt op drie manieren van warm naar koud. Geleiding (conduction): door een vaste stof of een stilstaande laag, van molecuul naar molecuul. Convectie (convection): een stromende vloeistof of gas voert de warmte mee. Straling (radiation): hete oppervlakken stralen warmte uit, zichtbaar of niet.\n\nVoor wanden en leidingen combineren engineers ze: warmtestroom Q = U × A × ΔT. A is het oppervlak, ΔT het temperatuurverschil en U de U-waarde, in W per m² per °C: hoe makkelijk warmte erdoor gaat.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'conduct',
          title: 'Geleiding en isolatie',
          teach: [
            'De warmtegeleidingscoëfficiënt (λ, thermal conductivity) zegt hoe goed een materiaal warmte geleidt, in W per meter per °C. Koper zo’n 400, koolstofstaal zo’n 50, rvs zo’n 16, water 0,6, minerale wol zo’n 0,04.\n\nIsolatie werkt omdat ze stilstaande lucht vasthoudt in vezels of schuim. 50 mm minerale wol houdt de warmte ongeveer zo goed tegen als een stalen wand van zo’n 60 m dik zou doen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'films',
          title: 'Laagjes en weerstanden',
          teach: [
            'Op elk oppervlak kleeft een dun laagje vloeistof of gas dat de warmte tegenhoudt. Stilstaande lucht buiten een leiding voert slecht af, zo’n 10 W per m² per °C inclusief straling; turbulent water binnenin voert duizenden af.\n\nEngineers tellen de weerstanden op als schakels in een ketting: 1 / U = de som van alle laag- en wandweerstanden. Het zwakste laagje bepaalt U, dus verbeter eerst die kant.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bare',
          title: 'Kale leidingen en afsluiters',
          teach: [
            'Kale hete oppervlakken zijn verspilling die je kunt zien. Een tipblad (tip sheet) over stoom van het Amerikaanse DOE schat het verlies van een kale stoomleiding van 2 inch (zo’n DN50) op ongeveer 10 bar(g) op ruwweg 500 W per meter, het hele jaar door, en zegt dat isolatie zulke verliezen meestal met 90% verlaagt. Het DOE adviseert elk oppervlak boven zo’n 50 °C te isoleren.\n\nEen kale DN100-afsluiter van 150 °C verliest ruwweg 0,7 kW. Afsluiters en flenzen worden vaak gestript voor onderhoud en nooit meer ingepakt.',
          ],
          example: {
            kind: 'worked',
            text: 'Op een rondgang door een voedingsfabriek tel je 40 m kale DN50-stoomleiding op zo’n 10 bar(g) en 6 kale afsluiters. Met zo’n 530 W per meter en zo’n 0,9 kW per afsluiter met zijn flenzen verlies je samen zo’n 27 kW.\n\nOver 8.000 uur is dat zo’n 213.000 kWh warmte. Bij een ketelrendement van 85% is dat ruwweg 250.000 kWh gas, en bij €0,045 per kWh gas zo’n €11.300 per jaar.\n\nIsolatie die 90% bespaart, is zo’n €10.100 per jaar waard. Afneembare isolatiekussens voor de afsluiters en nieuwe isolatie op de leiding verdienen zich vaak binnen een jaar of zo terug.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'insulate',
          title: 'Isolatiedikte en onderhoud',
          teach: [
            'Experts discussiëren over isolatiedikte: dikker bespaart warmte maar kost meer en neemt ruimte; gratis software zoals 3E Plus zoekt het optimum. Natte isolatie isoleert slecht, en water onder de beplating veroorzaakt corrosie onder isolatie (corrosion under insulation).\n\nIsolatie beschermt mensen ook tegen brandwonden. Scherpe vraag op een rondgang: “Welke hete afsluiters en flenzen zijn bij onderhoud opengemaakt en nooit opnieuw geïsoleerd?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke kale afsluiter op die stoomverdeler is een kachel die het hele jaar aanstaat. Zet er kussens op.”',
      recall: [
        {
          q: 'Een heetwatertank verliest warmte via zijn wand. Het temperatuurverschil met de hal verdubbelt, de rest blijft gelijk. Wat gebeurt er met het warmteverlies?',
          options: ['Het warmteverlies blijft gelijk, want de isolatie verandert niet', 'Het warmteverlies wordt vier keer zo groot', 'Het warmteverlies verdubbelt', 'Het warmteverlies halveert'],
          answer: 'Het warmteverlies verdubbelt',
          why: 'Q = U × A × ΔT: het warmteverlies is evenredig met het temperatuurverschil. Dubbel verschil geeft dubbel verlies; het kwadraat hoort bij de stroming in leidingen, niet bij warmte.',
        },
        {
          q: 'Een kale stoomleiding verliest zo’n 500 W per meter zolang hij heet is, en isolatie verlaagt dat verlies met ongeveer 90%. De leiding draait nu 4.000 uur per jaar in plaats van 8.000. Wat gebeurt er met de jaarlijkse warmtebesparing door isolatie?',
          options: ['Ze halveert: de besparing is het vermeden vermogen maal de bedrijfsuren', 'Ze blijft gelijk, want het verlies per meter is gelijk', 'Ze daalt met ongeveer 90%, het deel dat isolatie weghaalt', 'Ze stijgt, want een leiding die uit staat koelt en warmt vaker op'],
          answer: 'Ze halveert: de besparing is het vermeden vermogen maal de bedrijfsuren',
          why: 'Bespaarde energie = vermeden vermogen × bedrijfsuren. Half zoveel uren geeft de helft van de besparing, wat het verlies per meter ook is.',
        },
        {
          q: 'Welk van deze materialen geleidt warmte het slechtst?',
          options: ['Koolstofstaal', 'Rvs', 'Water', 'Minerale wol'],
          answer: 'Minerale wol',
          why: 'Minerale wol, zo’n 0,04 W per m per °C, houdt stilstaande lucht vast; water is 0,6, rvs zo’n 16, koolstofstaal zo’n 50.',
        },
        {
          q: 'In een buizenverwarmer verwarmt heet water aan de ene kant een dikke, trage saus aan de andere kant. Waar verbeter je U het eerst?',
          options: ['Aan de heetwaterkant, door meer water te laten stromen', 'In de buiswand, door over te stappen op koperen buizen', 'Aan de sauskant, waar het traagste laagje het meest remt', 'Nergens: U wordt bepaald door het materiaal van de wand'],
          answer: 'Aan de sauskant, waar het traagste laagje het meest remt',
          why: 'De weerstanden tellen op en de grootste, het trage sauslaagje, beperkt U; betere menging aan die kant helpt het meest.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Geleiding', 'Warmte die door een vaste stof of stilstaande laag gaat, van molecuul naar molecuul'],
            ['Convectie', 'Een stromende vloeistof of gas voert de warmte mee'],
            ['Straling', 'Een heet oppervlak straalt warmte uit, ook zonder aanraking'],
            ['U-waarde', 'Hoe makkelijk warmte door een wand gaat, in W per m² per °C'],
          ],
          why: 'Geleiding, convectie en straling zijn de drie manieren; de U-waarde vat ze voor een wand samen in één getal.',
        },
        {
          q: 'Welke uitspraken over isolatie kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Het DOE adviseert oppervlakken boven zo’n 50 °C te isoleren', 'Isolatie werkt doordat ze straling terugkaatst en geen lucht vasthoudt', 'Natte isolatie isoleert slecht en geeft corrosie onder de beplating', 'Isolatie is bedoeld om warmte te besparen, niet om mensen tegen brandwonden te beschermen', 'Afsluiters en flenzen worden bij onderhoud vaak gestript en niet opnieuw ingepakt'],
          answers: ['Het DOE adviseert oppervlakken boven zo’n 50 °C te isoleren', 'Natte isolatie isoleert slecht en geeft corrosie onder de beplating', 'Afsluiters en flenzen worden bij onderhoud vaak gestript en niet opnieuw ingepakt'],
          why: 'Isolatie werkt doordat ze stilstaande lucht vasthoudt in vezels of schuim, en ze beschermt mensen ook tegen brandwonden. De andere drie zijn de dingen die je op een rondgang tegenkomt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om het warmteverlies van kale leidingen op een rondgang te schatten in de goede volgorde.',
          kind: 'order',
          items: ['Tel de meters kale leiding en het aantal kale afsluiters', 'Neem een verlies van zo’n 500 W per meter en ruwweg 0,7 tot 0,9 kW per afsluiter', 'Vermenigvuldig met de bedrijfsuren voor de kWh warmte per jaar', 'Reken het om naar gas en euro’s en stel isolatie voor'],
          why: 'Tellen en schatten kost tien minuten en geeft een bedrag waarmee je de isolatie kunt verdedigen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemische fabriek op een Gemba-walk, een rondgang om het werk te zien waar het gebeurt. In het ketelhuis en langs de stoomverdeler zie je kale afsluiters, flenzen zonder kap en een stuk leiding waar de beplating gedeukt en nat is.',
        ask: 'Wat vraag je, en wat stel je voor?',
        model: 'Hoeveel kaal oppervlak is er, op welke temperatuur, en hoeveel uur per jaar is het heet? Wie isoleert opnieuw na onderhoud, en hoort dat bij het afsluiten van de werkorder? Waarom is die beplating nat: een lekkende afsluiter of regen? Met ruwe getallen per meter en per afsluiter zetten we er een jaarverlies op en plannen we afneembare kussens, plus een controle op corrosie onder het natte stuk.',
        rubric: [
          'Vraagt naar het kale oppervlak, de temperatuur en de uren dat het heet is',
          'Koppelt ontbrekende isolatie aan hoe onderhoud zijn werk afsluit',
          'Noemt de natte isolatie als verlies en als corrosierisico',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit waarom kale afsluiters en flenzen geld kosten en wat U betekent.',
      terms: [
        { term: 'Geleiding', def: 'Warmte die door een vaste stof of stilstaande laag gaat, van molecuul naar molecuul.' },
        { term: 'Convectie', def: 'Warmte die wordt meegevoerd door een stromende vloeistof of gas.' },
        { term: 'U-waarde', def: 'Hoe makkelijk warmte door een wand en de laagjes erop gaat, in W per m² per °C; Q = U × A × ΔT.' },
        { term: 'Warmtegeleidingscoëfficiënt', def: 'Hoe goed een materiaal warmte geleidt, in W per m per °C; koper zo’n 400, minerale wol zo’n 0,04.' },
        { term: 'Isolatie', def: 'Een laag die stilstaande lucht vasthoudt om de warmtestroom te remmen; verlaagt het verlies van een kale leiding meestal met zo’n 90%.' },
      ],
    },
    {
      id: 'eng.fluids.heat',
      gist: 'De warmtelast Q = m × cp × ΔT volgt uit elke stroom; tegenstroom draagt de meeste warmte over per oppervlak.',
      title: 'Warmtewisselaars',
      pre: [
        {
          q: 'In een tegenstroomwarmtewisselaar stromen de warme en de koude stroom in tegengestelde richting. Kan de koude stroom er warmer uitkomen dan de warme stroom eruit komt?',
          options: ['Nee, warmte stroomt van warm naar koud, dus de koude uitlaat blijft onder de warme uitlaat', 'Nee, dat gebeurt bij meestroom, waar beide stromen aan hetzelfde einde binnenkomen', 'Nee, tenzij stoom het verwarmingsmedium is', 'Ja: bij tegenstroom verlaat de koude stroom de wisselaar aan het einde waar de warme stroom binnenkomt'],
          answer: 'Ja: bij tegenstroom verlaat de koude stroom de wisselaar aan het einde waar de warme stroom binnenkomt',
          why: 'De koude stroom gaat eruit aan de kant waar de warme stroom binnenkomt, dus hij kan de inlaattemperatuur van de warme kant benaderen.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Platen- en pijpenbundelwisselaars',
          teach: [
            'Een warmtewisselaar brengt warmte van een warme stroom naar een koude via een wand, zonder dat ze mengen.\n\nEen platenwarmtewisselaar is een pakket dunne, geprofileerde platen met rubberen pakkingen: compact, efficiënt, makkelijk open te maken en te reinigen; veel in voeding en installatietechniek, maar beperkt in druk en gevoelig voor deeltjes. Een pijpenbundelwarmtewisselaar heeft een bundel buizen in een grote mantel: hij kan hoge druk, hoge temperatuur en vuile stromen aan; veel in chemie en raffinaderijen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duty',
          title: 'De warmtelast',
          teach: [
            'De warmtelast is de warmte die per seconde wordt overgedragen, in kW. Die volgt uit elk van beide stromen: Q = m × cp × ΔT (massadebiet × soortelijke warmte × temperatuurverschil). In stationaire toestand geeft de warme kant af wat de koude kant opneemt, min kleine verliezen.\n\nWat een wisselaar kán overdragen is Q = U × A × ΔT gemiddeld: U is hoe goed warmte door de wand en de vloeistoflaagjes erop gaat, A het oppervlak, en ΔT gemiddeld het gemiddelde temperatuurverschil tussen de stromen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een productkoeler: 5.000 kg per uur, cp 3,8 kJ per kg per °C, gekoeld van 70 naar 30 °C. De warmtelast is zo’n 211 kW. Het koelwater komt binnen op 15 °C en mag eruit op 25 °C: daarvoor is zo’n 18 m³ per uur nodig.\n\nIn de zomer komt het water binnen op 20 °C. Om op 25 °C eruit te blijven mag het maar 5 °C opwarmen, dus is er twee keer zoveel water nodig, zo’n 36 m³ per uur, en door het kleinere temperatuurverschil is het oppervlak misschien helemaal niet genoeg. Daarom hebben koelers het in juli moeilijk.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'flow',
          title: 'Tegenstroom en meestroom',
          teach: [
            'Bij tegenstroom, met de stromen in tegengestelde richting, houd je over de hele lengte een temperatuurverschil. Dat geeft de meeste warmteoverdracht per oppervlak, en de koude stroom kan er warmer uitkomen dan de warme stroom eruit komt.\n\nBij meestroom (parallel flow), beide stromen dezelfde kant op, kan de koude uitlaat nooit boven de warme uitlaat komen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'approach',
          title: 'De nadering en waarom het stokt',
          teach: [
            'De naderingstemperatuur (approach) is het kleinste temperatuurverschil tussen de twee stromen. Een krappe nadering van 2 tot 5 °C wint veel warmte terug maar vraagt veel oppervlak.\n\nHaalt een wisselaar zijn temperatuur niet meer, vraag dan wat er veranderd is: hoger debiet, vervuiling (fouling) op de wand (aanslag die U verlaagt), een warmer koelmedium, of lucht of condensaat (gecondenseerde stoom) dat een deel van het oppervlak blokkeert.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'clean',
          title: 'Reinigen en een lekveilige kant',
          teach: [
            'Experts discussiëren over reinigen: op een vast schema, of zodra U een afgesproken stuk is gezakt? Te vroeg kost productietijd, te laat kost energie.\n\nKlassieke valkuil in de voeding: een gaatje in een plaat laat rauw product in gepasteuriseerd product lekken. Daarom houd je de gepasteuriseerde kant op hogere druk: een lek stroomt dan de veilige kant op. Scherpe vraag: “Wat is U nu, vergeleken met U vlak na reinigen?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zelfde debieten, zelfde ingangstemperaturen, vier graden warmer eruit dan vorige maand. Dat is hoogstwaarschijnlijk vervuiling. Plan een reiniging in.”',
      recall: [
        {
          q: 'Een productstroom van 2 kg per seconde met cp 4,0 kJ per kg per °C wordt gekoeld van 60 naar 20 °C. Verwaarloos verliezen. Hoeveel warmte wordt er afgevoerd, in kW?',
          number: 320,
          tolerance: 2,
          unit: 'kW',
          hint: 'Vermenigvuldig massadebiet, soortelijke warmte en temperatuurdaling; kJ per seconde is kW.',
          why: '2 kg/s × 4,0 kJ per kg per °C × 40 °C = 320 kJ per seconde = 320 kW.',
        },
        {
          q: 'Een koeler moet een vaste warmtelast afvoeren. Het koelwater mag nu 15 °C opwarmen in plaats van 5 °C. Wat gebeurt er met het benodigde waterdebiet?',
          options: ['Het waterdebiet wordt ongeveer drie keer zo groot', 'Het waterdebiet zakt tot ongeveer een derde', 'Het waterdebiet zakt tot ongeveer de helft', 'Het waterdebiet blijft gelijk, want de warmtelast is gelijk'],
          answer: 'Het waterdebiet zakt tot ongeveer een derde',
          why: 'De warmtelast is massadebiet × soortelijke warmte × temperatuurstijging. Bij dezelfde warmtelast en een drie keer zo grote stijging is een derde van het water genoeg.',
        },
        {
          q: 'Bij welke stromingsrichting draagt een wisselaar de meeste warmte over per m² oppervlak?',
          options: ['Meestroom, beide stromen in dezelfde richting', 'Tegenstroom, de stromen in tegengestelde richting', 'Kruisstroom, de stromen haaks op elkaar', 'Dat maakt niet uit: bij gelijk oppervlak dragen ze evenveel over'],
          answer: 'Tegenstroom, de stromen in tegengestelde richting',
          why: 'Tegenstroom houdt over de hele lengte een groter gemiddeld temperatuurverschil.',
        },
        {
          q: 'Een platenkoeler draait met dezelfde debieten en dezelfde ingangstemperaturen als vorige maand, maar het product komt er nu 4 °C warmer uit. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Vervuiling op de platen, waardoor U daalt', 'Een hoger productdebiet dan vorige maand', 'Kouder koelwater bij de ingang', 'Er is sindsdien een grotere wisselaar bij'],
          answer: 'Vervuiling op de platen, waardoor U daalt',
          why: 'Bij gelijke debieten en ingangstemperaturen kan alleen U of het werkzame oppervlak gedaald zijn; vervuiling verlaagt U.',
        },
        {
          q: 'Welke uitspraken over een platenwarmtewisselaar en een pijpenbundelwarmtewisselaar kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Een platenwisselaar is compact en makkelijk te openen en te reinigen', 'Een platenwisselaar heeft een bundel buizen in een grote mantel', 'Een pijpenbundelwisselaar kan hoge druk en vuile stromen aan', 'Een platenwisselaar is beperkt in druk en gevoelig voor deeltjes', 'Een pijpenbundelwisselaar is compact en makkelijk te reinigen'],
          answers: ['Een platenwisselaar is compact en makkelijk te openen en te reinigen', 'Een pijpenbundelwisselaar kan hoge druk en vuile stromen aan', 'Een platenwisselaar is beperkt in druk en gevoelig voor deeltjes'],
          why: 'De platenwisselaar is een pakket dunne platen met pakkingen: compact, maar beperkt in druk. De pijpenbundelwisselaar met zijn buizen in een mantel is robuuster en hoort bij chemie en raffinaderijen.',
        },
        {
          q: 'Een wisselaar haalt zijn temperatuur niet meer. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Kunnen we meteen een grotere wisselaar bestellen?', 'Hoeveel platen of buizen zitten er volgens de tekening in?', 'Is het koelmedium kouder dan waarvoor hij ontworpen is?', 'Wat is U nu, vergeleken met U vlak na reinigen?'],
          answer: 'Wat is U nu, vergeleken met U vlak na reinigen?',
          close: 'Kunnen we meteen een grotere wisselaar bestellen?',
          why: 'U vertelt of de wand vervuild is. Zakt U, dan kost reinigen minder dan een nieuwe wisselaar; zakt U niet, zoek dan bij het debiet, het koelmedium of lucht of condensaat die oppervlak blokkeren.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Warmtelast', 'De warmte die per seconde wordt overgedragen, in kW'],
            ['Naderingstemperatuur', 'Het kleinste temperatuurverschil tussen de twee stromen'],
            ['Vervuiling', 'Aanslag op de wand die U verlaagt'],
            ['Condensaat', 'Gecondenseerde stoom'],
          ],
          why: 'Warmtelast en nadering beschrijven wat de wisselaar doet; vervuiling en condensaat zijn de redenen waarom hij dat niet meer haalt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een brouwerij. In de zomer krijgt de wortkoeler het wort, de zoete vloeistof waar bier van wordt, niet naar 12 °C, en de brouwmeester wil een grotere koelmachine (chiller), die het koude water maakt.',
        ask: 'Wat vraag je?',
        model: 'Wat zijn de temperaturen in en uit aan beide kanten in de zomer, vergeleken met de winter? Komt het koelmedium warmer binnen, dan krimpt het temperatuurverschil en draagt dezelfde wisselaar minder over. Wanneer is hij voor het laatst gereinigd, en zakt U in de loop van de tijd? Zit het probleem in de capaciteit van de koelmachine, het oppervlak van de wisselaar of het debiet van het koelmedium? Elk vraagt een andere oplossing.',
        rubric: [
          'Vraagt naar in- en uitgaande temperaturen aan beide kanten, zomer tegen winter',
          'Checkt vervuiling en het verloop van de prestatie',
          'Maakt onderscheid tussen koelcapaciteit, wisselaaroppervlak en debiet',
        ],
      },
      sayIt: 'Leg een nieuwe procesoperator in 60 seconden uit waardoor een warmtewisselaar beter of slechter werkt.',
      terms: [
        { term: 'Platenwarmtewisselaar', def: 'Compacte wisselaar van gestapelde, geprofileerde platen; makkelijk te reinigen, beperkt in druk.' },
        { term: 'Pijpenbundelwarmtewisselaar', def: 'Wisselaar met een buizenbundel in een mantel; robuust bij hoge druk en vuile stromen.' },
        { term: 'Warmtelast', def: 'De warmte die een wisselaar per seconde overdraagt, in kW: massadebiet × soortelijke warmte × temperatuurverschil.' },
        { term: 'Tegenstroom', def: 'Stromen in tegengestelde richting; de effectiefste opstelling.' },
        { term: 'Naderingstemperatuur', def: 'Het kleinste temperatuurverschil tussen de warme en de koude stroom in een wisselaar.' },
        { term: 'Vervuiling', def: 'Afzetting op het warmteoverdragend oppervlak, waardoor U en dus de overgedragen warmte daalt.' },
      ],
    },
    {
      id: 'eng.fluids.lmtd',
      gist: 'Q = U × A × LMTD, het gemiddelde temperatuurverschil: vervuiling verlaagt U en een krappe nadering verkleint de LMTD, dus het oppervlak moet groeien.',
      title: 'LMTD, U en waarom wisselaars tekortschieten',
      pre: [
        {
          q: 'Waarom gebruiken engineers voor een warmtewisselaar het logaritmisch gemiddeld temperatuurverschil (LMTD) in plaats van het gewone gemiddelde van de twee eindverschillen?',
          options: ['Het gewone gemiddelde is bij turbulente stroming te laag', 'De LMTD is een gewoonte uit oude stoomtabellen', 'Het temperatuurverschil verloopt niet lineair langs de wisselaar', 'Het gewone gemiddelde negeert welke vloeistof aan welke kant zit'],
          answer: 'Het temperatuurverschil verloopt niet lineair langs de wisselaar',
          why: 'Het temperatuurverschil verandert langs een kromme; het logaritmisch gemiddelde is het echte gemiddelde voor tegenstroom of meestroom, en ligt onder het gewone gemiddelde als de eindverschillen uiteenlopen.',
        },
      ],
      parts: [
        {
          id: 'lmtd',
          title: 'Het logaritmisch gemiddelde',
          teach: [
            'De rekenformule is Q = U × A × LMTD. De LMTD, het logaritmisch gemiddeld temperatuurverschil, is het echte gemiddelde verschil: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), met ΔT1 en ΔT2 de verschillen aan de twee uiteinden.\n\nBij tegenstroom koppelt het ene eind warm-in aan koud-uit, het andere warm-uit aan koud-in. Verschillen van 30 en 10 °C geven een LMTD van zo’n 18,2 °C, niet het gewone gemiddelde van 20.',
          ],
          ask: ['r0'],
        },
        {
          id: 'uvalues',
          title: 'U-waarden en de nadering',
          teach: [
            'Typische U-waarden, als grove ordegrootte: een platenwisselaar water-water zo’n 3.000 tot 7.000 W per m² per °C; pijpenbundel water-water zo’n 800 tot 1.500; alles met een gaskant veel lager.\n\nEen krappe naderingstemperatuur verkleint de LMTD, dus het oppervlak moet groeien. Dragen beide stromen ongeveer evenveel warmte per graad, dan verdubbelt een halvering van de nadering ruwweg het oppervlak. Dat is de afweging energie tegen oppervlak achter ΔTmin bij pinch-analyse (Procestechniek: de basis).',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'fouling',
          title: 'Vervuilingsweerstand en marge',
          teach: [
            'Vervuiling (fouling) voegt een weerstand toe, de vervuilingsweerstand (fouling resistance): 1 / U vuil = 1 / U schoon + vervuilingsweerstand, in m² °C per W. Ontwerpers geven extra oppervlak als vervuilingsmarge (fouling margin), vaak 10 tot 25%, uit tabellen zoals die van TEMA, de Amerikaanse vereniging van pijpenbundelbouwers.\n\nVervuiling gaat sneller bij lage snelheid en hoge wandtemperatuur; melkeiwit bijvoorbeeld brandt aan op hete platen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Een controleberekening uit eigen data',
          teach: [
            'Een controleberekening (rating) gaat na wat een bestaande wisselaar levert: U = Q / (A × LMTD), uitgerekend uit de eigen debieten en temperaturen van de fabriek. Zet die dagelijks in een trend en je ziet de vervuiling groeien en het effect van elke reiniging.\n\nWaarom koelers het in de zomer moeilijk hebben: warmer koelwater verkleint de LMTD, en verder verandert er niks. Minder debiet aan één kant verlaagt ook de warmteoverdracht van dat laagje, dus U zakt mee.',
          ],
          example: {
            kind: 'faded',
            text: 'De platenkoeler van een zuivelfabriek koelt 5 kg per seconde product (cp 3,9 kJ per kg per °C) van 60 naar 20 °C, in tegenstroom met koelwater van 12 naar 32 °C. De warmtelast is 780 kW en het oppervlak 12 m². Vlak na reinigen was U 5.000 W per m² per °C. De eindverschillen zijn 28 en 8 °C: een LMTD van zo’n 16 °C. Uit de huidige data volgt een U van zo’n 4.070 W per m² per °C.',
            ask: 'Wat zegt dit over de koeler, en wat doe je?',
            reveal: 'U zit zo’n 19% onder de schone 5.000: een vervuilingsweerstand van zo’n 0,000046 m² °C per W verklaart dat. Zet U in een trend: zakt hij verder, plan de reiniging dan rond de productie, niet pas als het product buiten spec gaat.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'traps',
          title: 'Valkuilen in de data',
          teach: [
            'Experts kennen de valkuilen. Temperatuursensoren zitten vaak 0,5 °C ernaast; bij een nadering van 2 °C laat dat alleen al de berekende U een kwart schommelen. Meergangs- en kruisstroomwisselaars hebben een correctiefactor onder 1 op de LMTD nodig.\n\nAls de uitlaattemperaturen onbekend zijn, gebruiken engineers de effectiviteitsmethode (effectiveness method). Scherpe vraag: “Laat me U over de afgelopen zes maanden zien, uit onze eigen temperaturen.”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “U is een vijfde gezakt sinds de laatste reiniging, en het is hetzelfde platenpakket. Koop geen koelmachine, plan een CIP.”',
      recall: [
        {
          q: 'Een tegenstroomwisselaar heeft een temperatuurverschil van 40 °C aan het ene eind en 10 °C aan het andere. Hoe verhoudt zijn LMTD zich tot het gewone gemiddelde van 25 °C?',
          options: ['Hoger dan 25 °C: het logaritmisch gemiddelde leunt naar het grote verschil', 'Lager dan 25 °C: het logaritmisch gemiddelde leunt naar het kleine verschil', 'Gelijk aan 25 °C: het logaritmisch gemiddelde is het gewone gemiddelde', 'Gelijk aan 10 °C: het logaritmisch gemiddelde volgt het kleinste verschil'],
          answer: 'Lager dan 25 °C: het logaritmisch gemiddelde leunt naar het kleine verschil',
          why: 'De LMTD is hier zo’n 21,6 °C. Hij ligt onder het gewone gemiddelde van 25 °C, net als in het voorbeeld van de les (18,2 tegenover 20).',
        },
        {
          q: 'Welke veranderingen vergroten het benodigde oppervlak van een warmtewisselaar bij dezelfde warmtelast? Kies alles wat past.',
          kind: 'all',
          options: ['Kouder koelwater, waardoor de LMTD groter wordt', 'Een hogere U door minder vervuiling', 'Een lagere U door vervuiling op de wand', 'De vervuilingsmarge uit het ontwerp schrappen', 'Een krappere naderingstemperatuur'],
          answers: ['Een lagere U door vervuiling op de wand', 'Een krappere naderingstemperatuur'],
          why: 'Q = U × A × LMTD: bij dezelfde warmtelast vraagt een lagere U of een kleinere LMTD een groter oppervlak. Kouder water, een hogere U en het schrappen van de marge verkleinen het benodigde oppervlak.',
        },
        {
          q: 'De U uit fabrieksdata is in drie maanden van 4.000 naar 3.000 W per m² per °C gezakt, bij dezelfde debieten. Wat is de beste reactie?',
          options: ['Vervang de sensoren, want U is een vaste waarde van de wisselaar', 'Verhoog het productdebiet om de platen schoon te spoelen', 'Bestel meteen een grotere wisselaar', 'Zie het als vervuiling en plan de reiniging op de trend'],
          answer: 'Zie het als vervuiling en plan de reiniging op de trend',
          why: 'Een gestage daling van U bij gelijke debieten is het kenmerk van vervuiling; met de trend reinig je voordat het de productie raakt.',
        },
        {
          q: 'Waarom heeft een koeler die ontworpen is voor 2 °C nadering veel meer oppervlak nodig dan een voor 8 °C?',
          options: ['Het gemiddelde verschil dat de warmte drijft is kleiner', 'Krappe naderingen vragen platen van roestvast staal', 'Het koelwater moet dan vier keer zo snel stromen', 'U is bij een krappe nadering veel lager'],
          answer: 'Het gemiddelde verschil dat de warmte drijft is kleiner',
          why: 'Q = U × A × LMTD: een kleinere LMTD vraagt een groter A voor dezelfde warmtelast.',
        },
        {
          q: 'Koppel elke grootheid of term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['U', 'Warmteoverdrachtscoëfficiënt in W per m² per °C'],
            ['LMTD', 'Logaritmisch gemiddeld temperatuurverschil tussen de stromen'],
            ['Vervuilingsweerstand', 'Extra weerstand door aanslag, in m² °C per W'],
            ['TEMA', 'Amerikaanse vereniging van pijpenbundelbouwers met tabellen voor de vervuilingsmarge'],
          ],
          why: 'U en LMTD staan in Q = U × A × LMTD; de vervuilingsweerstand en de TEMA-tabellen bepalen hoeveel oppervlak een ontwerper extra meegeeft.',
        },
        {
          q: 'Een controleberekening geeft bij een nadering van 2 °C een U die van dag tot dag sterk schommelt. Wat is de beste verklaring?',
          kind: 'best',
          options: ['De vervuiling wisselt sterk van dag tot dag, dus U schommelt mee met het product', 'Een correctiefactor boven 1 op de LMTD, die van dag tot dag met de stroming verandert', 'Sensoren die 0,5 °C ernaast zitten: bij zo’n krappe nadering laat dat U sterk schommelen', 'De U van een wisselaar is van nature niet constant, dus schommelen is normaal'],
          answer: 'Sensoren die 0,5 °C ernaast zitten: bij zo’n krappe nadering laat dat U sterk schommelen',
          close: 'De vervuiling wisselt sterk van dag tot dag, dus U schommelt mee met het product',
          why: 'Bij een nadering van 2 °C is een fout van 0,5 °C een kwart van het verschil, en dat werkt rechtstreeks door in de berekende U. Vervuiling verandert langzaam, over weken, niet van dag tot dag.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een controleberekening van een bestaande wisselaar in de goede volgorde.',
          kind: 'order',
          items: ['Meet debieten en temperaturen aan beide kanten', 'Reken de warmtelast uit het debiet en de temperatuurverandering van één stroom', 'Reken de LMTD uit de vier temperaturen', 'Deel de warmtelast door oppervlak en LMTD voor U en zet die in een trend'],
          why: 'Je rekent met je eigen debieten en temperaturen, dus je ziet de vervuiling groeien en het effect van elke reiniging.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. De koelsectie van de pasteur haalt in de zomer elke middag zijn uitlaattemperatuur niet. De engineeringmanager wil voor €40.000 platen bijplaatsen.',
        ask: 'Wat vraag je voordat de platen besteld worden?',
        model: 'Kunnen we U uitrekenen uit de eigen data van de fabriek, ochtend tegen middag, en sinds de laatste reiniging? Is het U die zakt, wat op vervuiling wijst, of alleen de LMTD, omdat het ijswater ’s middags warmer binnenkomt? Hoe nauwkeurig zijn de temperatuursensoren? Als de koelmachine zijn aanvoertemperatuur niet houdt, lossen meer platen het niet op.',
        rubric: [
          'Vraagt om U uit fabrieksdata in de tijd uit te rekenen',
          'Maakt onderscheid tussen een dalende U en een krimpende LMTD',
          'Checkt sensornauwkeurigheid en de koelaanvoer voordat er oppervlak bijkomt',
        ],
      },
      sayIt: 'Leg een engineeringmanager in 60 seconden uit wat de LMTD is en hoe een U-trend vervuiling laat zien.',
      terms: [
        { term: 'LMTD', def: 'Logaritmisch gemiddeld temperatuurverschil: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), het echte gemiddelde verschil in een wisselaar.' },
        { term: 'Vervuilingsweerstand', def: 'De extra warmteweerstand van een aanslaglaag: 1 / U vuil = 1 / U schoon + vervuilingsweerstand.' },
        { term: 'Vervuilingsmarge', def: 'Extra oppervlak bij het ontwerp, zodat een wisselaar vervuild nog zijn warmtelast haalt; vaak 10 tot 25%.' },
        { term: 'Controleberekening', def: 'Nagaan wat een bestaande wisselaar levert, of welke U hij haalt, uit echte debieten en temperaturen.' },
      ],
    },
    {
      id: 'eng.fluids.recovery',
      gist: 'Regeneratie wint warmte terug maar kost platen en drukval; reinig op het interval waar energieverlies plus reinigingskosten per productie-uur het laagst zijn.',
      title: 'Warmteterugwinning en de economie van reinigen',
      pre: [
        {
          q: 'De regeneratie van een melkpasteur draait op 85%. De leverancier biedt extra platen om 93% te halen. Wat koop je daar vooral mee?',
          options: ['Minder verwarmen en koelen, voor meer oppervlak en drukval', 'Een kortere reinigingstijd tussen productieruns', 'Een hogere pasteurisatietemperatuur voor dezelfde melk', 'Minder product in de installatie dat bij de reiniging verloren gaat'],
          answer: 'Minder verwarmen en koelen, voor meer oppervlak en drukval',
          why: 'Meer regeneratie betekent dat de ingaande melk warmer bij de verwarmer komt en de uitgaande melk kouder bij de koeler; de prijs is plaatoppervlak, drukval en product in de installatie.',
        },
      ],
      parts: [
        {
          id: 'regen',
          title: 'Regeneratie in de pasteur',
          teach: [
            'Een pasteur wint warmte terug in zijn regeneratiesectie: de hete gepasteuriseerde melk warmt de koude rauwe melk voor. Regeneratierendement = temperatuurwinst in de regeneratie / totale stijging van rauw naar pasteurisatietemperatuur.\n\nHet Dairy Processing Handbook van Tetra Pak gebruikt 90 tot 94% in zijn ontwerpvoorbeeld voor een melkpasteur. Elk extra procent bespaart twee keer: minder verwarmen aan de warme kant en minder koelen aan de koude kant.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'Wat extra platen kosten',
          teach: [
            'Meer regeneratie is niet gratis. Meer platen betekent meer oppervlak, meer drukval, dus een sterkere boosterpomp, en meer product dat in de installatie staat.\n\nDe veiligheidsregel uit de les over warmtewisselaars blijft gelden: de gepasteuriseerde kant moet op de hogere druk blijven, zodat een gaatje de veilige kant op lekt. Daarom worden platenpakketten regelmatig op druk getest.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cleaning',
          title: 'Het goedkoopste reinigingsinterval',
          teach: [
            'Vervuiling maakt reinigen een kostenafweging. Tussen twee reinigingen zakt U, dus stijgt het verbruik van stoom en ijswater, of zakt de doorzet; een reiniging kost stilstand, water en chemicaliën.\n\nHet reinigingsinterval dat het minst kost, ligt waar de gemiddelde kosten per productie-uur, energieverlies plus reinigen, het laagst zijn. Fabrieken die “elke vrijdag” reinigen, weten zelden waar dat punt ligt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sources',
          title: 'Andere bronnen van restwarmte',
          teach: [
            'Verder dan één machine: koppel hete stromen die gekoeld moeten worden aan koude stromen die verwarmd moeten worden, zoals pinch-analyse doet in Procestechniek: de basis. In batchfabrieken past de timing zelden, dus overbrugt warmteopslag, zoals een buffertank met heet water, het gat.\n\nAndere bronnen: rookgas van de ketel via een economiser, een warmtewisselaar die het ketelvoedingswater voorverwarmt en meestal een paar procent brandstof bespaart; compressorwarmte (module Motoren, aandrijvingen en perslucht); warmtepompen voor warmte op lage temperatuur.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'loops',
          title: 'Complexiteit van terugwinlussen',
          teach: [
            'Experts discussiëren over complexiteit: elke terugwinlus voegt pompen, regelingen en een afhankelijkheid tussen twee processtappen toe. Stopt de ene, dan moet de andere nog steeds op stoom of koelwater kunnen draaien.\n\nTypische fout: een terugwinwisselaar die jaren geleden is dichtgeslibd en nu gebypasst wordt, terwijl iedereen denkt dat hij werkt. Scherpe vraag: “Welke terugwinwisselaars zijn echt in bedrijf, en welke temperatuur halen ze vandaag?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek pasteuriseert 5,7 kg melk per seconde (cp 3,9 kJ per kg per °C) van 4 °C rauw naar 74 °C, 4.000 uur per jaar. De regeneratie is 85%; de leverancier biedt 93%. Warmte kost zo’n €0,05 per kWh; koeling komt van ijswater uit een koelmachine met een COP van 3 (3 kWh koude per kWh stroom) bij €0,15 per kWh. Bij 85% moet de verwarmer zo’n 233 kW leveren, bij 93% nog zo’n 109 kW: zo’n 124 kW minder, en de koeler spaart even veel.',
            ask: 'Wat is de extra regeneratie per jaar waard, en wat zet je ertegenover?',
            reveal: 'Dat is zo’n €25.000 per jaar aan warmte en nog eens zo’n €25.000 aan koeling: samen zo’n €50.000 per jaar, vóór de kosten van extra platen en pompenergie.\n\nZet daar de extra drukval, het productvolume in de installatie en de reinigingsfrequentie tegenover voordat je 93% bestelt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elk procent regeneratie betaalt zich twee keer uit: één keer bij de verwarmer, één keer bij de koelmachine.”',
      recall: [
        {
          q: 'Koppel elke bron of maatregel aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['Regeneratie', 'Hete gepasteuriseerde melk verwarmt de koude rauwe melk voor'],
            ['Economiser', 'Rookgas verwarmt het ketelvoedingswater voor'],
            ['Warmteopslag', 'Een buffertank bewaart heet water tot het nodig is'],
            ['Warmtepomp', 'Haalt warmte op lage temperatuur naar een hogere temperatuur'],
          ],
          why: 'Alle vier winnen warmte terug die anders verloren zou gaan. Opslag is nodig wanneer de warme en de koude stroom niet tegelijk beschikbaar zijn.',
        },
        {
          q: 'Een pasteur heeft 90% regeneratie, rauwe melk van 5 °C en een pasteurisatietemperatuur van 75 °C. Welk deel van de temperatuurstijging moet de verwarmer nog leveren?',
          options: ['De eerste 10% van de stijging, van 5 tot 12 °C', 'De laatste 10% van de stijging, van 68 tot 75 °C', '90% van de stijging, van 5 tot 68 °C', 'De hele stijging van 5 tot 75 °C: regeneratie verandert de verwarmerslast niet'],
          answer: 'De laatste 10% van de stijging, van 68 tot 75 °C',
          why: '90% regeneratie dekt 90% van de stijging van 70 °C, van 5 tot 68 °C. De verwarmer levert alleen de laatste 10%, van 68 tot 75 °C.',
        },
        {
          q: 'Een plantmanager wil de verwarmer van de pasteur zo zelden mogelijk reinigen, om productietijd te sparen. Waarom is dat niet het goedkoopste?',
          options: ['Vervuiling vertraagt de doorzet, maar kost geen extra energie', 'De platen slijten sneller als ze vaak gereinigd worden', 'De voedselwet schrijft voor een verwarmer een vast aantal reinigingen per week voor', 'Energie- en doorzetverlies tussen reinigingen kost dan meer dan reinigen'],
          answer: 'Energie- en doorzetverlies tussen reinigingen kost dan meer dan reinigen',
          why: 'Het goedkoopste interval weegt het groeiende energie- en doorzetverlies af tegen de kosten van elke reiniging.',
        },
        {
          q: 'In een batchfabriek komt het hete afvalwater ’s middags en heeft het proces ’s ochtends warm water nodig. Wat maakt warmteterugwinning mogelijk?',
          options: ['Een grotere stoomketel voor de ochtend', 'Een snellere pomp op de afvalwaterleiding', 'Warmteopslag, bijvoorbeeld een buffertank', 'Het afvalwater door het product mengen'],
          answer: 'Warmteopslag, bijvoorbeeld een buffertank',
          why: 'Opslag bewaart de warmte tot de koude stroom haar nodig heeft; zonder opslag komen de stromen elkaar nooit tegen.',
        },
        {
          q: 'Welke uitspraken over extra regeneratie in een melkpasteur met een platenwisselaar kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Meer platen betekent meer oppervlak en meer drukval', 'Meer regeneratie verkleint het product dat in de installatie staat', 'Een sterkere boosterpomp kan nodig zijn', 'Een extra procent regeneratie bespaart zowel verwarming als koeling', 'Met genoeg platen komt het rendement boven 100%', 'De gepasteuriseerde kant blijft op hogere druk, zodat een gaatje de veilige kant op lekt'],
          answers: ['Meer platen betekent meer oppervlak en meer drukval', 'Een sterkere boosterpomp kan nodig zijn', 'Een extra procent regeneratie bespaart zowel verwarming als koeling', 'De gepasteuriseerde kant blijft op hogere druk, zodat een gaatje de veilige kant op lekt'],
          why: 'Extra regeneratie bespaart op twee kanten, maar kost platen, drukval en meer product in de installatie, en de veiligheidsregel over de druk blijft gelden. Een rendement boven 100% bestaat niet.',
        },
        {
          q: 'Een fabriek heeft vier terugwinlussen. Wat is de beste eerste vraag bij een rondgang?',
          kind: 'best',
          options: ['Hoeveel platen zitten er per wisselaar, volgens de tekening?', 'Kunnen de lussen nog een wisselaar extra krijgen, zodat er meer terugkomt?', 'Welke lus heeft op papier het laagste regeneratierendement?', 'Welke terugwinwisselaars zijn echt in bedrijf, en welke temperatuur halen ze vandaag?'],
          answer: 'Welke terugwinwisselaars zijn echt in bedrijf, en welke temperatuur halen ze vandaag?',
          close: 'Welke lus heeft op papier het laagste regeneratierendement?',
          why: 'Een typische fout is een terugwinwisselaar die jaren geleden dichtsloeg en nu gebypasst wordt, terwijl iedereen denkt dat hij werkt. Metingen van vandaag vertellen meer dan tekeningen en ontwerpwaarden.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om het goedkoopste reinigingsinterval te vinden in de goede volgorde.',
          kind: 'order',
          items: ['Meet hoe U en het verbruik van stoom en ijswater tussen twee reinigingen veranderen', 'Reken de energie- en doorzetkosten per productie-uur uit voor elk interval', 'Tel de kosten van een reiniging erbij: stilstand, water en chemicaliën', 'Kies het interval met de laagste gemiddelde kosten per productie-uur'],
          why: 'Het goedkoopste interval weegt het groeiende verlies tussen reinigingen af tegen wat elke reiniging kost; een vaste dag in de week weet daar niets van.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kaasfabriek. Zes jaar geleden is er een terugwinwisselaar tussen wei en ingaande melk geplaatst. Het energierapport telt zijn besparing nog steeds mee, maar het stoomverbruik per ton is weer opgelopen.',
        ask: 'Wat vraag je?',
        model: 'Is die wisselaar echt in bedrijf, of wordt hij gebypasst? Welke temperaturen haalt hij vandaag vergeleken met de oplevering, en hoe loopt zijn U? Hoe vaak wordt hij gereinigd, en wie is eigenaar? Lopen wei en melk nog steeds tegelijk sinds de planning veranderde? De besparing in het rapport staat misschien alleen op papier.',
        rubric: [
          'Checkt of de terugwinwisselaar echt in bedrijf is',
          'Vergelijkt temperaturen en U van vandaag met de oplevering',
          'Vraagt naar reinigen, eigenaarschap en of de stromen nog samenvallen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom regeneratie zich twee keer terugbetaalt en hoe je een reinigingsinterval kiest.',
      terms: [
        { term: 'Regeneratiesectie', def: 'Het deel van een pasteur waar het warme uitgaande product het koude ingaande product voorverwarmt.' },
        { term: 'Regeneratierendement', def: 'Temperatuurwinst in de regeneratie gedeeld door de totale stijging van rauw naar pasteurisatietemperatuur.' },
        { term: 'Reinigingsinterval', def: 'Tijd tussen twee reinigingen; het goedkoopste weegt groeiend vervuilingsverlies af tegen de kosten van elke reiniging.' },
        { term: 'Warmteopslag', def: 'Een voorraad warmte, zoals een heetwatertank, die de tijd tussen een hete en een koude stroom overbrugt.' },
        { term: 'Economiser', def: 'Een warmtewisselaar die het ketelvoedingswater voorverwarmt met het rookgas en zo brandstof bespaart.' },
      ],
    },
    // Onderwerp: Stoom en utilities
    {
      id: 'eng.fluids.steam',
      gist: 'Stoom geeft zijn warmte vooral bij het condenseren; een condenspot laat condensaat door en houdt stoom tegen, en gaat stilletjes stuk.',
      title: 'Stoom en condensaat',
      pre: [
        {
          q: 'Waarom verwarmen veel fabrieken met stoom in plaats van met heet water?',
          options: ['Stoom kost helemaal niks meer zodra de ketel zelf is afbetaald', 'Stoom heeft geen leidingen, kleppen of isolatie nodig', 'Heet water kun je niet boven 60 °C pompen', 'Condenserende stoom geeft veel warmte op vaste temperatuur'],
          answer: 'Condenserende stoom geeft veel warmte op vaste temperatuur',
          why: 'De meeste warmte in stoom is latente warmte, die vrijkomt als de stoom weer water wordt, bij de condensatietemperatuur die bij de druk hoort.',
        },
      ],
      parts: [
        {
          id: 'latent',
          title: 'Stoom en latente warmte',
          teach: [
            'Fabrieken gebruiken meestal verzadigde stoom: stoom op het kookpunt dat bij zijn druk hoort. Die draagt zijn warmte vooral als latente warmte (latent heat), de warmte die vrijkomt als hij weer water wordt. Condenseert 1 kg van ongeveer 7 bar(g), dan komt er zo’n 2.050 kJ vrij, bij een vaste temperatuur van ongeveer 170 °C.\n\nDaardoor is stoom compact te verdelen en makkelijk te regelen: de stoomdruk bepaalt de verwarmingstemperatuur. Druk omhoog, temperatuur omhoog.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trap',
          title: 'De condenspot',
          teach: [
            'Na het condenseren moet het water, het condensaat, de warmtewisselaar uit, anders loopt het oppervlak onder en zakt de verwarming. Daar is een condenspot (steam trap) voor: een automatische klep die condensaat doorlaat en stoom tegenhoudt.\n\nEen condenspot die openstaat blaast verse stoom de condensaatleiding in. Een die dicht zit laat de wisselaar vollopen en kan waterslag geven: stoom slingert proppen water door de leidingen, met klappen die leidingen en pakkingen kapotmaken.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fail',
          title: 'Condenspotten gaan stilletjes stuk',
          teach: [
            'Condenspotten gaan stilletjes stuk. In systemen zonder testprogramma kan 15 tot 30% van de potten defect zijn: het Amerikaanse DOE noemt die marge voor systemen die drie tot vijf jaar niet onderhouden zijn. Goede fabrieken testen elke pot regelmatig door te luisteren met een ultrasoon tester of de temperatuur aan beide kanten te meten.\n\nCondensaat is heet, schoon water: terug naar de ketel scheelt brandstof, water en chemicaliën voor de waterbehandeling. Het bevat nog zo’n tiende van de warmte die de ketel in de stoom stopte.',
          ],
          ask: ['r2'],
        },
        {
          id: 'flash',
          title: 'Flashstoom en echte lekken',
          teach: [
            'Niet elke pluim is een lek. Zakt heet condensaat naar een lagere druk, dan kookt een deel ervan op als flashstoom (ook wel nastoom genoemd): van 7 bar(g) naar de buitenlucht zo’n 13% van het condensaat. Een ontluchting (een open pijp naar buiten) op een condensaattank laat altijd wat zien.\n\nExperts zien het verschil aan de vorm: verse stoom uit een kapotte pot is de eerste centimeters helder; flashstoom is meteen wit, lui en nat.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'numbers',
          title: 'De getallen om naar te vragen',
          teach: [
            'Stoomlekken en ongeïsoleerde leidingen en afsluiters zijn zichtbaar geld. De getallen om naar te vragen: ketelrendement, het aandeel condensaat dat terugkomt, en stoomverbruik per ton product.\n\nVervuiling in stoomverwarmde wisselaars, zoals ketelsteen (scale, harde kalkaanslag) of aangebrand product, verlaagt de warmteoverdracht net als in elke wisselaar. Scherpe vraag: “Wanneer is elke condenspot voor het laatst getest, en welk deel was stuk?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een inspectie van condenspotten bij een voedingsfabriek vindt 30 van de 200 potten die openstaan. Eén openstaande pot verliest naar schatting 15 kg stoom per uur: zo’n 120 ton stoom per jaar bij 8.000 uur.\n\nBij een aangenomen €40 per ton stoom (afhankelijk van de gasprijs) is dat €4.800 per jaar per pot, en €144.000 voor alle 30, als ze elk zoveel lekken. Een nieuwe pot kost een paar honderd euro. Zelfs als het echte gemiddelde verlies de helft is, verdient de reparatie zich binnen een paar maanden terug.\n\nVervang potten alleen met de leiding afgesloten, drukloos en afgekoeld. Zet daarna een vaste test op, zodat het niet terugsluipt.',
          },
          ask: ['r0', 'r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we het over een nieuwe ketel hebben: eerst de condenspotten doorlopen. Elke pot die openstaat is een lekje dat je het hele jaar betaalt.”',
      recall: [
        {
          q: 'Een verwarmer krijgt een twee keer zo grote warmtelast uit condenserende stoom, op dezelfde stoomdruk. Wat gebeurt er ongeveer met zijn stoomverbruik in kg per uur?',
          options: ['Het blijft gelijk, want de stoomdruk bepaalt het verbruik', 'Het wordt ongeveer vier keer zo groot', 'Het halveert ongeveer', 'Het verdubbelt ongeveer, want elke kg stoom geeft evenveel warmte af'],
          answer: 'Het verdubbelt ongeveer, want elke kg stoom geeft evenveel warmte af',
          why: 'Bij een vaste druk geeft elke kg stoom bij condenseren evenveel warmte af, dus het stoomverbruik volgt de warmtelast: dubbele warmtelast, dubbel zoveel kg stoom per uur.',
        },
        {
          q: 'De condenspot van een warmtewisselaar zit dicht. Wat gebeurt er?',
          options: ['Verse stoom blaast recht door naar de afvoer', 'Condensaat hoopt op, verwarming zakt, waterslag dreigt', 'De wisselaar verwarmt beter omdat er geen stoom ontsnapt', 'Weinig: condenspotten zijn bij de meeste wisselaars optioneel'],
          answer: 'Condensaat hoopt op, verwarming zakt, waterslag dreigt',
          why: 'Het condensaat kan er niet uit, loopt het verwarmend oppervlak onder en kan door de stoom door de leidingen worden geslagen.',
        },
        {
          q: 'Waarom sturen fabrieken het condensaat terug naar de ketel?',
          options: ['De wet verplicht fabrieken om hun condensaat terug te sturen', 'Heet, schoon water: scheelt brandstof, water en chemicaliën', 'Condensaat is te vuil om in de ketel te gebruiken, dus het wordt opgewerkt', 'Teruggestuurd condensaat verhoogt de stoomdruk in de ketel'],
          answer: 'Heet, schoon water: scheelt brandstof, water en chemicaliën',
          why: 'Teruggestuurd condensaat bevat al warmte en hoeft nauwelijks behandeld te worden.',
        },
        {
          q: 'De stoomdruk in een verwarmer gaat van 3 naar 6 bar(g). Wat gebeurt er met de verwarmingstemperatuur?',
          options: ['Die stijgt: verzadigde stoom condenseert heter bij hogere druk', 'Die daalt, want dichtere stoom draagt minder warmte per kilogram', 'Die blijft gelijk, want stoom is 100 °C', 'Dat hangt af van het type condenspot dat erop zit'],
          answer: 'Die stijgt: verzadigde stoom condenseert heter bij hogere druk',
          why: 'Verzadigde stoom condenseert bij hogere druk op een hogere temperatuur (ongeveer 144 °C bij 3 bar(g), 165 °C bij 6 bar(g)).',
        },
        {
          q: 'Welke uitspraken over flashstoom kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Flashstoom betekent dat een condenspot openstaat', 'Het ontstaat als heet condensaat naar een lagere druk zakt en deels kookt', 'Flashstoom is helder tot een paar centimeter van de uitlaat', 'Flashstoom ontstaat bij stoom boven 20 bar', 'Een ontluchting op een condensaattank laat vaak wat zien'],
          answers: ['Het ontstaat als heet condensaat naar een lagere druk zakt en deels kookt', 'Een ontluchting op een condensaattank laat vaak wat zien'],
          why: 'Van 7 bar(g) naar de buitenlucht kookt zo’n 13% van het condensaat op. Experts zien het verschil aan de vorm: verse stoom uit een kapotte pot is eerst helder, flashstoom is meteen wit, lui en nat.',
        },
        {
          q: 'Zet de stappen van een aanpak voor kapotte condenspotten in de goede volgorde.',
          kind: 'order',
          items: ['Test elke pot met een ultrasoon apparaat of door de temperatuur aan beide kanten te meten', 'Schat het verlies van elke openstaande pot in kg stoom per uur', 'Reken het om naar ton stoom en euro’s per jaar', 'Vervang de kapotte potten met de leiding afgesloten, drukloos en afgekoeld', 'Zet een vaste test op, zodat het niet terugsluipt'],
          why: 'Eerst vind je de kapotte potten, dan weet je wat ze kosten, dan repareer je ze veilig, en pas een vaste test houdt de winst vast.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Condenspot', 'Automatische klep die condensaat doorlaat en stoom tegenhoudt'],
            ['Latente warmte', 'Warmte die vrijkomt als stoom weer water wordt'],
            ['Flashstoom', 'Stoom die ontstaat als heet condensaat naar lagere druk zakt'],
            ['Waterslag', 'Stoom die proppen water met een klap door de leidingen slingert'],
          ],
          why: 'De condenspot en de latente warmte horen bij hoe een stoomverwarmer werkt; flashstoom en waterslag bij wat je ziet en hoort als het misgaat.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. De gasrekening is flink gestegen en de plantmanager wil de 20 jaar oude ketel vervangen door een hoogrendementsketel.',
        ask: 'Wat vraag je voor het besluit over de ketel?',
        model: 'Hoeveel stoom gebruiken we per ton product, en hoe is dat verlopen? Welk deel van het condensaat komt terug naar de ketel? Wanneer zijn de condenspotten voor het laatst gecontroleerd, en hoeveel waren er stuk? Zijn er lekken en ongeïsoleerde afsluiters? En wat is het gemeten rendement van de huidige ketel? Een nieuwe ketel lost alleen dat laatste op.',
        rubric: [
          'Vraagt naar stoomverbruik per ton product en het verloop',
          'Brengt condenspotten, lekken, isolatie en condensaatretour in',
          'Vraagt naar het gemeten ketelrendement voordat de ketel vervangen wordt',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit wat een condenspot doet en waarom kapotte potten geld kosten.',
      terms: [
        { term: 'Verzadigde stoom', def: 'Stoom op zijn kookpunt; de druk legt de temperatuur vast.' },
        { term: 'Condensaat', def: 'Het hete water dat overblijft als stoom zijn latente warmte heeft afgegeven.' },
        { term: 'Condenspot', def: 'Een automatische klep die condensaat uit stoomapparatuur laat en stoom tegenhoudt.' },
        { term: 'Waterslag', def: 'Harde drukstoten als condensaat door stoomleidingen wordt geslagen.' },
        { term: 'Flashstoom', def: 'Stoom die ontstaat als heet condensaat naar een lagere druk gaat; normaal, geen lek.' },
      ],
    },
    {
      id: 'eng.fluids.cooling',
      gist: 'Een koeltoren koelt door verdamping richting de natteboltemperatuur; de spui is verdamping / (indikkingsfactor − 1).',
      title: 'Koelwater, koeltorens en koelmachines',
      pre: [
        {
          q: 'Hoe wordt in een open koeltoren de meeste warmte uit het water gehaald?',
          options: ['Door een klein deel van het water in de lucht te laten verdampen', 'Door het water door vinnenbuizen te laten stromen waar lucht overheen blaast', 'Door een koelmachine in de toren die met elektriciteit koude maakt', 'Door koude buitenlucht die het water afkoelt zonder dat er water verdampt'],
          answer: 'Door een klein deel van het water in de lucht te laten verdampen',
          why: 'Water verdampen kost veel warmte, dus een klein deel dat verdampt koelt de rest.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Vier manieren om te koelen',
          teach: [
            'Fabrieken koelen op vier manieren. Doorstroomkoeling (once-through) gebruikt leidingwater of grondwater één keer en loost het: simpel en verspillend. Een open koeltoren koelt door verdamping. Een droge koeler (dry cooler) blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur. Een koelmachine maakt water kouder dan de buitenlucht, ten koste van elektriciteit.\n\nHet zijn allemaal utilities: hulpsystemen die het proces nodig heeft maar niet verkoopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'evaporation',
          title: 'Verdamping en natteboltemperatuur',
          teach: [
            'Water verdampen kost zo’n 2.400 kJ per kg. Een koeltoren verliest daardoor ruwweg 1% van zijn circulerende water per 6 °C afkoeling. Het koelbereik (range) is de daling van warm water in naar koud water uit.\n\nEen toren kan alleen koelen richting de natteboltemperatuur: de laagste temperatuur die verdamping in de buitenlucht kan halen. Het verschil tussen koud water uit en natteboltemperatuur is de naderingstemperatuur van de toren, net als bij wisselaars, vaak een paar graden.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'blowdown',
          title: 'Indikking en spui',
          teach: [
            'Verdamping laat de zouten achter. De indikkingsfactor (cycles of concentration) zegt hoeveel keer geconcentreerder het torenwater is dan het suppletiewater (make-up water), gemeten via de geleidbaarheid. Om de zouten onder een grens te houden, wordt een deel van het water afgelaten: de spui (blowdown).\n\nSpui = verdamping / (indikkingsfactor − 1). Het Amerikaanse Federal Energy Management Program noemt dat veel systemen op 2 tot 4 draaien, terwijl 6 of meer kan met goede waterbehandeling.',
          ],
          example: {
            kind: 'worked',
            text: 'De koeltoren van een voedingsfabriek laat 200 m³ per uur rondgaan en koelt dat van 35 naar 29 °C, een koelbereik van 6 °C. Dat vraagt een verdamping van zo’n 2,1 m³ per uur.\n\nBij indikkingsfactor 3 is de spui zo’n 1,05 m³ per uur en de suppletie 3,15 m³ per uur. Bij factor 5 zakt de spui naar zo’n 0,53 en de suppletie naar 2,63 m³ per uur.\n\nDe besparing, zo’n 0,53 m³ per uur over 6.000 uur, is ruwweg 3.150 m³ per jaar: bij een aangenomen €2 per m³ voor water plus lozing zo’n €6.300, als de waterbehandeling indikking 5 aankan.',
          },
          ask: ['r1'],
        },
        {
          id: 'chiller',
          title: 'Koelmachines en legionella',
          teach: [
            'De COP (coefficient of performance) van een koelmachine is de geleverde koude per eenheid elektriciteit, vaak zo’n 3 tot 6 voor watergekoelde machines. Elke graad warmer ijswater bespaart meestal een paar procent.\n\nIn Nederland vraagt een natte koeltoren ook een legionella-risicoanalyse, een beheersplan en een logboek, volgens het Besluit activiteiten leefomgeving (Bal). Legionellabacteriën groeien in warm water en verspreiden zich met de nevel.',
          ],
          ask: ['r5'],
        },
        {
          id: 'waste',
          title: 'Verspilling in koelwater',
          teach: [
            'Typische verspilling die een Lean-oog ziet: leidingwater dat een vacuümpomp één keer koelt en dan het riool in gaat; ijswater van 7 °C waar torenwater van 28 °C zou volstaan; koelmachines die in de winter draaien terwijl buitenlucht gratis kan koelen (free cooling); torenventilatoren het hele jaar op vol toeren.\n\nExperts discussiëren over de indikking: hoger spaart water, maar kalkaanslag en corrosie vragen betere behandeling. Scherpe vraag: “Welke temperatuur heeft deze gebruiker echt nodig, en waar komt zijn koude vandaan?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die vacuümpomp draait op leidingwater recht het riool in. Hang hem aan het torencircuit en stop met dubbel betalen.”',
      recall: [
        {
          q: 'Een koeltoren koelt zijn circulatiewater 12 °C af in plaats van 6 °C, bij hetzelfde debiet. Wat gebeurt er met de verdamping?',
          options: ['Ze blijft gelijk: ze volgt het debiet, niet de afkoeling', 'Ze verdubbelt: dubbele afkoeling, dubbele verdamping', 'Ze halveert: een groter bereik heeft minder water nodig', 'Ze stijgt een beetje: de meeste warmte gaat met de lucht mee'],
          answer: 'Ze verdubbelt: dubbele afkoeling, dubbele verdamping',
          why: 'Een kg verdampen kost ongeveer 2.400 kJ, en een toren verliest ruwweg 1% van zijn water per 6 °C afkoeling. Een dubbel bereik voert dubbel zoveel warmte af, dus verdampt er dubbel zoveel water.',
        },
        {
          q: 'Een koeltoren draait op een indikkingsfactor van 2 en gaat naar 4, bij dezelfde verdamping. Wat gebeurt er ongeveer met de spui?',
          options: ['Hij halveert', 'Hij zakt tot ongeveer een derde', 'Hij blijft gelijk, want de verdamping blijft gelijk', 'Hij verdubbelt'],
          answer: 'Hij zakt tot ongeveer een derde',
          why: 'Spui = verdamping / (indikkingsfactor − 1). Bij 2 is de spui gelijk aan de verdamping, bij 4 nog maar een derde ervan: een hogere indikking spaart dus veel water, mits de waterbehandeling het aankan.',
        },
        {
          q: 'Een toren levert koud water van 30 °C terwijl de natteboltemperatuur 21 °C is. Zijn ontwerpnadering is 4 °C. Wat concludeer je?',
          options: ['Normaal voor een koeltoren op een warme dag', 'De toren is prima, maar de indikkingsfactor is te hoog ingesteld', 'De waterbehandeling doseert veel te veel chemicaliën', 'Slechte toren: check vulling, ventilatoren en sproeiers'],
          answer: 'Slechte toren: check vulling, ventilatoren en sproeiers',
          why: 'Een nadering van 9 °C tegen een ontwerp van 4 °C betekent dat de toren zijn werk niet doet: vervuilde vulling, een kapotte ventilator of slechte waterverdeling zijn typische oorzaken.',
        },
        {
          q: 'Een proces heeft koelwater van zo’n 30 °C nodig maar wordt gekoeld met ijswater van 6 °C. Waar zit de verspilling?',
          options: ['Nergens: kouder is voor het proces de veiligste keus', 'De pompenergie voor het extra debiet aan ijswater', 'Koelmachinestroom voor koude die een toren goedkoper levert', 'De isolatie die de ijswaterleidingen nodig hebben'],
          answer: 'Koelmachinestroom voor koude die een toren goedkoper levert',
          why: 'Een koelmachine maakt koude met elektriciteit; torenwater van 30 °C kost alleen ventilator- en pompenergie.',
        },
        {
          q: 'Koppel elke koelmethode aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['Doorstroomkoeling', 'Gebruikt water één keer en loost het'],
            ['Open koeltoren', 'Koelt door verdamping'],
            ['Droge koeler', 'Blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur'],
            ['Koelmachine', 'Maakt water kouder dan de buitenlucht, met elektriciteit'],
          ],
          why: 'Elke methode heeft zijn eigen prijs: water, verdamping, een hogere eindtemperatuur of stroom.',
        },
        {
          q: 'Welke uitspraken over koelmachines, koeltorens en legionella kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Legionella groeit vooral in koud water', 'De COP van een koelmachine is de geleverde koude per eenheid elektriciteit', 'Een graad warmer ijswater bespaart meestal een paar procent', 'Een koelmachine maakt koude zonder elektriciteit te gebruiken', 'Een natte koeltoren vraagt een legionella-risicoanalyse, een beheersplan en een logboek', 'Een droge koeler koelt niet onder de luchttemperatuur'],
          answers: ['De COP van een koelmachine is de geleverde koude per eenheid elektriciteit', 'Een graad warmer ijswater bespaart meestal een paar procent', 'Een natte koeltoren vraagt een legionella-risicoanalyse, een beheersplan en een logboek', 'Een droge koeler koelt niet onder de luchttemperatuur'],
          why: 'Legionella groeit juist in warm water en verspreidt zich met de nevel, en een koelmachine maakt koude alleen met elektriciteit. De andere vier staan zo in de les.',
        },
      ],
      practice: [
        {
          q: 'Een vacuümpomp wordt gekoeld met leidingwater dat daarna het riool in gaat. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Wat kost het leidingwater plus lozing per jaar?', 'Welke temperatuur heeft de pomp echt nodig, en kan koeltorenwater die leveren?', 'Kan het leidingwater nog kouder, zodat de pomp zuiniger draait?', 'Kan de vacuümpomp zonder koeling draaien?'],
          answer: 'Welke temperatuur heeft de pomp echt nodig, en kan koeltorenwater die leveren?',
          close: 'Wat kost het leidingwater plus lozing per jaar?',
          why: 'De scherpe vraag is welke temperatuur de gebruiker echt nodig heeft en waar zijn koude vandaan komt. De kosten per jaar zijn nuttig om de verbetering te onderbouwen, maar komen na die vraag.',
        },
      ],
      situation: {
        scene: 'Je zit in januari bij een chemische fabriek. Op je rondgang hoor je de koelmachines draaien en zie je de koeltorenventilatoren op vol toeren; een rij vacuümpompen wordt gekoeld met leidingwater dat het riool in loopt.',
        ask: 'Wat vraag je?',
        model: 'Welke gebruikers hebben echt ijswater nodig, op welke temperatuur, en kan buitenlucht ze in de winter koelen (free cooling)? Hoe worden de torenventilatoren geregeld, op temperatuur of altijd aan? Hoeveel leidingwater gebruiken die vacuümpompen per jaar, en kunnen ze op het torencircuit? Op welke indikkingsfactor draait de toren? Elk hiervan is verspilling zonder productieverlies.',
        rubric: [
          'Vraagt welke gebruikers echt ijswater nodig hebben en denkt aan free cooling',
          'Stelt vragen over ventilatorregeling en doorstroomkoeling met leidingwater',
          'Vraagt naar de indikkingsfactor en het waterverbruik',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe een koeltoren werkt en waar koelwater verspild wordt.',
      terms: [
        { term: 'Utilities', def: 'De hulpsystemen die het proces nodig heeft maar niet verkoopt, zoals stoom, koelwater of perslucht.' },
        { term: 'Koeltoren', def: 'Een toren die water koelt door een klein deel ervan in de lucht te laten verdampen.' },
        { term: 'Natteboltemperatuur', def: 'De laagste temperatuur die verdamping in de buitenlucht kan halen; de grens voor een koeltoren.' },
        { term: 'Indikkingsfactor', def: 'Hoeveel keer geconcentreerder het circulerende water is dan het suppletiewater.' },
        { term: 'Spui', def: 'Een deel van het water aflaten om opgeloste zouten onder een grens te houden; bij koeltorens en ketels.' },
        { term: 'COP', def: 'Coefficient of performance: geleverde koude (of warmte) per eenheid verbruikte elektriciteit.' },
      ],
    },
    {
      id: 'eng.fluids.steamloss',
      gist: 'De stoomprijs volgt uit stoomwarmte min voedingswarmte, ketelrendement en brandstofprijs; verliezen zitten in het ketelhuis (rookgas, spui) en in de distributie.',
      title: 'Verliezen in het stoomsysteem, van ketel tot condenspot',
      pre: [
        {
          q: 'Waar verliest een gewone gasgestookte stoomketel de meeste warmte?',
          options: ['Met het hete rookgas de schoorsteen uit', 'Via de buitenmantel en de deuren van de ketel', 'In de waterbehandeling voor het voedingswater', 'Via de spui, het aflaten van ingedikt ketelwater'],
          answer: 'Met het hete rookgas de schoorsteen uit',
          why: 'Het rookgasverlies, warmte die met de uitlaatgassen weggaat, is meestal het grootste ketelverlies; mantel- en spuiverliezen zijn kleiner.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'Wat een ton stoom kost',
          teach: [
            'Wat een ton stoom kost, volgt uit drie getallen: de warmte in de stoom min de warmte die al in het voedingswater zit, het ketelrendement en de brandstofprijs. Stoom van 10 bar(g) bevat zo’n 2.780 kJ per kg; voedingswater van 80 °C zo’n 335.\n\nElke ton vraagt dus zo’n 2.445 MJ; bij 88% rendement 2.780 MJ gas, zo’n 88 m³ Nederlands aardgas (31,65 MJ per m³). Bij €0,45 per m³ is dat zo’n €40 per ton.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boilerhouse',
          title: 'Verliezen in het ketelhuis',
          teach: [
            'In het ketelhuis is het rookgasverlies het grootst: warmte die met de uitlaatgassen weggaat. Een economiser wint daar een deel van terug. De spui, het aflaten van ingedikt ketelwater, kost nog een paar procent.\n\nEen ketel die bij lage last aan en uit pendelt, verspilt ook: bij elke herstart spoelt koude lucht de hete vuurhaard door, en de mantelverliezen blijven bij elke last gelijk. Het ketelrendement is het deel van de brandstofenergie dat in de stoom terechtkomt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'distribution',
          title: 'Verliezen in de distributie',
          teach: [
            'In de distributie: lekken, kapotte condenspotten, kale leidingen en afsluiters (les Hoe warmte beweegt), en dode einden (dead legs), ongebruikte aftakkingen die nog warm gehouden worden. Het DOE adviseert condenspotten wekelijks tot maandelijks te testen bij hoge druk, maandelijks tot per kwartaal bij middeldruk en minstens jaarlijks bij lage druk.\n\nHeet condensaat van hoge druk kan naar een flashvat: een tank op lagere druk waar de flashstoom wordt afgescheiden en gebruikt, bijvoorbeeld voor verwarming op lage druk.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'return',
          title: 'Condensaatretour',
          teach: [
            'De condensaatretour is het deel van het condensaat dat terugkomt bij de ketel. Elke ton die naar het riool gaat, verliest zijn warmte, zo’n 335 MJ bij 90 °C vergeleken met suppletiewater van 10 °C, plus het water, de chemicaliën voor de behandeling en de lozingsheffing.\n\nSommig condensaat wordt geloosd omdat er product in zou kunnen zitten. Een geleidbaarheids- of troebelheidsmeter kan dan alleen de slechte partijen afvoeren in plaats van alles.',
          ],
          example: {
            kind: 'faded',
            text: 'Een voedingsfabriek maakt 20.000 ton stoom per jaar. 45% van het condensaat komt terug op 90 °C; suppletiewater komt binnen op 10 °C. Een project kan de retour naar 75% brengen. Ketelrendement 88%, gas 31,65 MJ per m³ voor €0,45, water plus behandeling plus lozing zo’n €3 per ton. Warmte in water: 4,19 kJ per kg per °C. De extra retour is zo’n 6.000 ton per jaar; elke ton komt 80 °C warmer binnen dan suppletiewater, wat zo’n 12 m³ gas scheelt.',
            ask: 'Wat is het project per jaar waard, en wat zet je ertegenover?',
            reveal: 'Gas: zo’n 72.000 m³ per jaar, ruwweg €32.500. Water en behandeling: 6.000 × €3 is zo’n €18.000. Samen zo’n €50.000 per jaar, af te wegen tegen leidingen, pompen en een meter tegen vervuiling.',
          },
          ask: ['r2'],
        },
        {
          id: 'balance',
          title: 'De stoombalans',
          teach: [
            'Experts maken een stoombalans: geproduceerde stoom tegen verbruikte stoom per afdeling, gemeten, met het gat als verlies. Het onverklaarde gat is vaak groter dan iemand dacht. Nederlandse fabrieken wegen nu ook e-boilers en warmtepompen af tegen gas; de gas- en stroomprijs beslissen.\n\nScherpe vraag: “Wat kost een ton van onze stoom, en hoeveel daarvan bereikt een product?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We lozen de helft van ons condensaat omdat er in één leiding product zou kunnen zitten. Zet op die leiding een geleidbaarheidsmeter en haal de rest naar huis.”',
      recall: [
        {
          q: 'Welke drie getallen bepalen de gaskosten van een ton stoom uit een gasgestookte ketel?',
          options: ['Stoomdruk, leidinglengte en het aantal condenspotten', 'Toegevoegde warmte per kg, ketelrendement en brandstofprijs', 'Waterprijs, de gebruikte chemicaliën en lozingskosten', 'Ketelgrootte, bedrijfsuren en het aantal ketels'],
          answer: 'Toegevoegde warmte per kg, ketelrendement en brandstofprijs',
          why: 'De kosten volgen uit de warmte die het water moet opnemen (warmte in de stoom min warmte in het voedingswater), het ketelrendement en de brandstofprijs: zo’n 2.445 MJ per ton, ofwel 2.780 MJ gas bij 88%.',
        },
        {
          q: 'Een fabriek heeft 400 condenspotten die al vier jaar niemand heeft getest. Wat verwacht je ongeveer aan defecte potten?',
          options: ['Waarschijnlijk is er niets mis, want condenspotten zijn robuust', 'Waarschijnlijk is zo’n 15 tot 30% defect: een flink aantal dat testen waard is', 'Waarschijnlijk is zo’n 1 tot 2% defect: een enkele pot', 'Waarschijnlijk is meer dan de helft defect'],
          answer: 'Waarschijnlijk is zo’n 15 tot 30% defect: een flink aantal dat testen waard is',
          why: 'Het Amerikaanse DOE noemt 15 tot 30% defecte potten voor systemen die drie tot vijf jaar niet onderhouden zijn. Condenspotten gaan stilletjes stuk, dus zonder testprogramma merkt niemand het.',
        },
        {
          q: 'Maar 30% van het condensaat komt terug bij het ketelhuis; de rest wordt geloosd omdat er product in zou kunnen zitten. Wat is de scherpe volgende stap?',
          options: ['Het condensaat terugsturen en het risico op product accepteren', 'De keteldruk verhogen om de verloren warmte te compenseren', 'De schone stromen terugsturen en alleen de riskante bewaken', 'Een grotere waterbehandeling kopen voor het suppletiewater'],
          answer: 'De schone stromen terugsturen en alleen de riskante bewaken',
          why: 'Het meeste condensaat is schoon; een geleidbaarheids- of troebelheidsmeter voert alleen het vervuilde deel af.',
        },
        {
          q: 'Een ketel op 25% last start en stopt om de paar minuten. Waarom is dat een verlies?',
          options: ['De brander gebruikt per start meer gas dan in een heel uur draaien', 'Stoom die bij lage last gemaakt wordt is altijd nat', 'De veiligheidsklep gaat bij elke start open', 'Elke herstart spoelt warmte weg; mantelverlies blijft gelijk'],
          answer: 'Elke herstart spoelt warmte weg; mantelverlies blijft gelijk',
          why: 'Spoelcycli blazen warmte uit de vuurhaard, en vaste verliezen wegen bij lage last zwaarder, dus het rendement zakt.',
        },
        {
          q: 'Welke uitspraken over de stoomdistributie en de condensaatafvoer kloppen? Kies alles wat past.',
          kind: 'all',
          options: ['Dode einden zijn ongebruikte aftakkingen die toch warm gehouden worden', 'Heet condensaat van hoge druk kan naar een flashvat, waar de flashstoom nuttig gebruikt wordt', 'Kale leidingen verliezen pas warmte als de stoom nat is', 'Bij hoge druk worden condenspotten vaker getest dan bij lage druk', 'Lekken, kapotte potten, kale leidingen en kale afsluiters horen bij de distributieverliezen'],
          answers: ['Dode einden zijn ongebruikte aftakkingen die toch warm gehouden worden', 'Heet condensaat van hoge druk kan naar een flashvat, waar de flashstoom nuttig gebruikt wordt', 'Bij hoge druk worden condenspotten vaker getest dan bij lage druk', 'Lekken, kapotte potten, kale leidingen en kale afsluiters horen bij de distributieverliezen'],
          why: 'Het DOE adviseert wekelijks tot maandelijks testen bij hoge druk en minstens jaarlijks bij lage druk. Kale leidingen verliezen warmte zolang ze heet zijn, ook bij droge stoom.',
        },
        {
          q: 'Een fabriek wil weten waar haar stoom blijft: er wordt veel meer geproduceerd dan er bij de afdelingen aankomt. Wat is de beste aanpak?',
          kind: 'best',
          options: ['Het ketelrendement van het typeplaatje aannemen en de rest als stoomverbruik zien', 'Stoom per afdeling meten en tegen de productie zetten: het onverklaarde gat is het verlies', 'Een grotere ketel plaatsen, zodat het stoomgat bij de afdelingen niet opvalt', 'De stoomdruk verlagen zodat er minder stoom verloren kan gaan'],
          answer: 'Stoom per afdeling meten en tegen de productie zetten: het onverklaarde gat is het verlies',
          close: 'Het ketelrendement van het typeplaatje aannemen en de rest als stoomverbruik zien',
          why: 'Een stoombalans zet de geproduceerde stoom tegen de gemeten stoom per afdeling, en het onverklaarde gat is vaak groter dan iemand dacht. Aannames over het rendement verstoppen dat gat in plaats van het te tonen.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om de gaskosten van een ton stoom op te bouwen in de goede volgorde.',
          kind: 'order',
          items: ['Neem de warmte in de stoom en trek de warmte in het voedingswater af', 'Deel door het ketelrendement voor de brandstofenergie', 'Reken de brandstofenergie om naar m³ gas', 'Vermenigvuldig met de gasprijs voor de kosten per ton'],
          why: 'De volgorde volgt de drie getallen die de stoomprijs bepalen: toegevoegde warmte, ketelrendement en brandstofprijs.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. Het stoomverbruik per ton product is in twee jaar 15% gestegen terwijl de productie gelijk bleef. De utilitiesmanager zegt dat de ketel prima is, want hij is door zijn rendementstest gekomen.',
        ask: 'Wat vraag je?',
        model: 'Als de ketel prima is, waar gaat de extra stoom dan heen? Is er een stoombalans per afdeling, met meters? Welk deel van het condensaat komt nu terug, vergeleken met twee jaar geleden? Wanneer zijn de condenspotten voor het laatst doorgelopen, en welk deel was stuk? Zijn er nieuwe dode einden, kale afsluiters of lekken uit recente projecten? Ketelrendement gaat alleen over het ketelhuis; de verliezen zitten misschien verderop.',
        rubric: [
          'Scheidt ketelrendement van verliezen in distributie en gebruik',
          'Vraagt naar een stoombalans, de condensaatretour en de uitkomst van de condenspotronde',
          'Zoekt naar recente veranderingen zoals dode einden, kale afsluiters en lekken',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit wat een ton stoom kost en waar die weglekt.',
      terms: [
        { term: 'Ketelrendement', def: 'Het deel van de brandstofenergie dat in de stoom terechtkomt.' },
        { term: 'Rookgasverlies', def: 'Warmte die met de uitlaatgassen uit een ketel weggaat; meestal het grootste verlies.' },
        { term: 'Flashvat', def: 'Een tank op lagere druk waar flashstoom uit heet condensaat wordt afgescheiden en opnieuw gebruikt.' },
        { term: 'Condensaatretour', def: 'Het deel van het condensaat dat terugkomt bij het ketelhuis.' },
        { term: 'Stoombalans', def: 'Geproduceerde tegen verbruikte stoom per afdeling, gemeten; het gat laat de verliezen zien.' },
      ],
    },
    {
      id: 'eng.fluids.audit',
      gist: 'Zoek verspilling in utilities met de weekendtest, bewijs besparing tegen een energiebaseline, en werk in volgorde: vraag verlagen, opwekking verbeteren, bron veranderen.',
      title: 'De rondgang langs de utilities en de energiecase',
      pre: [
        {
          q: 'Op een zaterdag met de productie stil: welke meting zegt het meest over verspilling in de utilities?',
          options: ['Het vermogen op het typeplaatje van de ketel', 'Hoeveel stoom en koeling er op een gewone werkdag worden gebruikt', 'De totale energierekening van de utilities vorig jaar', 'Wat de utilities nog leveren terwijl niks draait'],
          answer: 'Wat de utilities nog leveren terwijl niks draait',
          why: 'Wat utilities nog leveren zonder productie, is vooral lekkage, verlies en dingen die zijn blijven aanstaan.',
        },
      ],
      parts: [
        {
          id: 'weekend',
          title: 'De weekendtest',
          teach: [
            'Verspilling in de utilities verstopt zich omdat niemand er eigenaar van is. Behandel het als elke verspilling: ga kijken. De weekendtest laat de basislast zien: compressoren die nog laden (lekken, vaak 20 tot 30% van de output in fabrieken zonder lekprogramma; zie Motoren, aandrijvingen en perslucht), stoom die nog stroomt, koelmachines en torenventilatoren die draaien, pompen die voor niks rondpompen.\n\nSchrijf elke vondst op met een schatting van kW en uren.',
          ],
          ask: ['r4'],
        },
        {
          id: 'baseline',
          title: 'De energiebaseline',
          teach: [
            'Besparingen vragen een energiebaseline (Motoren, aandrijvingen en perslucht laat zien hoe je er besparingen mee bewijst): de energie die een fabriek zonder de verandering had gebruikt, gecorrigeerd voor de productie. Een gangbare vorm is een rechte lijn door maanddata: energie = vast deel + variabel deel × tonnen.\n\nHet vaste deel is de basislast, het variabele deel de kWh per ton. Zakt het vaste deel na een lekcampagne, dan zie je dat; een daling die door een drukkere maand wordt gemaskeerd, zie je niet.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'priority',
          title: 'Prioriteren en terugverdientijd',
          teach: [
            'Prioriteer op geld en moeite, en in de goede volgorde: eerst de vraag verlagen (uitzetten, lekken dichten, drukken en temperaturen omlaag), dan de opwekking efficiënt maken, dan de bron veranderen.\n\nDe terugverdientijd, investering gedeeld door de jaarlijkse kasbesparing, is de gangbare eerste zeef; Kostprijs en investeringen behandelt NPV en de rest. Dicht lekken voordat je een nieuwe compressor of ketel dimensioneert, anders koop je capaciteit voor verliezen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een weekendronde bij een zuivelfabriek levert vier maatregelen op, elk met een investering en een jaarlijkse kasbesparing: luchtlekken repareren, €4.000 voor €30.000; kapotte condenspotten vervangen, €6.000 voor €25.000; toerenregeling op de koeltorenpompen, €25.000 voor €9.000; een warmtepomp voor het CIP-water, €400.000 voor €60.000. De terugverdientijden zijn zo’n zeven weken, zo’n 0,24 jaar, zo’n 2,8 jaar en zo’n 6,7 jaar. De locatie gebruikt ruim meer dan 25.000 m³ gas per jaar.',
            ask: 'Welke maatregelen halen een eerste check op vijf jaar, en in welke volgorde pak je ze aan?',
            reveal: 'De eerste drie halen een check op vijf jaar, dus vallen waarschijnlijk onder de energiebesparingsplicht; bevestig dat met de wettelijke methode en prijzen. Doe lekken en condenspotten eerst: die verkleinen ook de warmte- en luchtvraag waarop de warmtepomp en de regelingen gedimensioneerd worden.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'law',
          title: 'De energiebesparingsplicht',
          teach: [
            'In Nederland geldt de energiebesparingsplicht voor locaties die per jaar 50.000 kWh elektriciteit of 25.000 m³ aardgas (of het equivalent) of meer gebruiken. Zij moeten alle maatregelen nemen met een terugverdientijd van vijf jaar of minder, berekend met een wettelijk vastgelegde methode en prijzen. Een verruiming naar zeven jaar vanaf 2027 is voorgesteld, dus check RVO (Rijksdienst voor Ondernemend Nederland).\n\nZe rapporteren elke vier jaar, met de Erkende maatregelenlijst van RVO met geaccepteerde maatregelen per sector.',
            'Locaties vanaf 10 miljoen kWh of 170.000 m³ gas per jaar hebben mogelijk ook een aparte onderzoeksplicht: een energieonderzoek naar hun processen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stick',
          title: 'Besparingen laten blijven',
          teach: [
            'Experts weten dat besparingen wegzakken: een gedicht lek komt terug, een klep gaat weer dicht. Besparingen blijven met een eigenaar, een dagelijkse of wekelijkse kWh per ton op het bord, en een controle in de routine.\n\nVoorkom dubbeltellingen tussen projecten die dezelfde kWh claimen. Scherpe vraag: “Wie kijkt elke week naar het getal van deze utility, en wat doet die als het stijgt?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zaterdagochtend, niks draait, en de fabriek trekt nog een derde van haar doordeweekse last. Dat is onze eerste projectenlijst.”',
      recall: [
        {
          q: 'Een toerenregeling kost €18.000 en bespaart €9.000 per jaar aan stroom. Hoe bereken je de terugverdientijd van die maatregel?',
          options: ['De jaarlijkse kasbesparing gedeeld door de investering', 'De investering vermenigvuldigd met de levensduur van de maatregel', 'De investering gedeeld door de jaarlijkse kasbesparing', 'De besparing in kWh gedeeld door het aantal bedrijfsuren'],
          answer: 'De investering gedeeld door de jaarlijkse kasbesparing',
          why: 'Terugverdientijd is de investering gedeeld door de jaarlijkse kasbesparing, en is de gangbare eerste zeef. Kostprijs en investeringen laat zien hoe je daarna NPV en de rest gebruikt.',
        },
        {
          q: 'Een fabriek legt haar energiebaseline vast als energie = vast deel + variabel deel × ton. Een lekcampagne haalt persluchtlekken weg die de hele dag liepen, ongeacht de productie. Welk deel van de baseline moet dalen?',
          options: ['Het variabele deel, de kWh per ton', 'Het vaste deel, de basislast', 'Het vaste en het variabele deel, met hetzelfde aandeel', 'Geen van beide: de besparing zie je in het totale verbruik'],
          answer: 'Het vaste deel, de basislast',
          why: 'Lekken lopen ongeacht de productie, dus ze zitten in het vaste deel, de basislast. Een daling daar is zichtbaar; een daling in het totale verbruik kan door een drukkere maand verborgen raken.',
        },
        {
          q: 'Een bedrijf vraagt of zijn locatie onder de Nederlandse energiebesparingsplicht valt. Welke van deze locaties valt eronder?',
          options: ['Een locatie met 40.000 kWh elektriciteit en 30.000 m³ gas per jaar', 'Een locatie met 30.000 kWh elektriciteit en 15.000 m³ gas per jaar', 'Een locatie met 45.000 kWh elektriciteit en 20.000 m³ gas per jaar', 'Een locatie met 20.000 kWh elektriciteit en 10.000 m³ gas per jaar'],
          answer: 'Een locatie met 40.000 kWh elektriciteit en 30.000 m³ gas per jaar',
          why: 'De grenzen zijn 50.000 kWh elektriciteit of 25.000 m³ gas per jaar; 30.000 m³ gas gaat over de gasgrens.',
        },
        {
          q: 'Een fabriek wil de energie van haar utilities omlaag. In welke volgorde werk je?',
          options: ['Eerst nieuwe opwekking, dan efficiëntie, en de vraag pas helemaal aan het eind', 'Eerst efficiëntie, dan een nieuwe bron, en de vraag pas aan het eind', 'Eerst de vraag omlaag, dan de opwekking efficiënter, dan de bron', 'Begin met de maatregel die de grootste investering vraagt'],
          answer: 'Eerst de vraag omlaag, dan de opwekking efficiënter, dan de bron',
          why: 'Eerst de vraag verlagen voorkomt dat je opwekcapaciteit koopt voor verliezen, en het is meestal het goedkoopst.',
        },
        {
          q: 'Een fabriek meet op zaterdag, met de productie stil, haar verbruik. Welke bevindingen wijzen op verspilling die de weekendtest zichtbaar maakt? Kies alles wat past.',
          kind: 'all',
          options: ['Het verbruik per ton product bij volle productie', 'Persluchtcompressoren die nog laden door lekken', 'Stoom die nog stroomt, bijvoorbeeld door lekken of kapotte potten', 'De terugverdientijd van een maatregel', 'Koelmachines en torenventilatoren die nog draaien'],
          answers: ['Persluchtcompressoren die nog laden door lekken', 'Stoom die nog stroomt, bijvoorbeeld door lekken of kapotte potten', 'Koelmachines en torenventilatoren die nog draaien'],
          why: 'De weekendtest laat de basislast zien: wat draait terwijl er niets gemaakt wordt. Het verbruik per ton en de terugverdientijd vragen productie of een berekening, en volgen later.',
        },
        {
          q: 'Een lekcampagne bespaarde vorig jaar veel perslucht, maar dit jaar loopt het verbruik weer op. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Moeten we een nieuwe lekdetectiecampagne starten?', 'Wie kijkt wekelijks naar dit getal, en wat doet die als het stijgt?', 'Welke maatregel heeft de langste terugverdientijd?', 'Hoeveel kost de volgende compressor?'],
          answer: 'Wie kijkt wekelijks naar dit getal, en wat doet die als het stijgt?',
          close: 'Moeten we een nieuwe lekdetectiecampagne starten?',
          why: 'Besparingen zakken weg: een gedicht lek komt terug. Ze blijven alleen met een eigenaar, een getal op het bord en een controle in de routine. Een nieuwe campagne zonder die borging levert hetzelfde verval.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Energiebaseline', 'De energie die zonder de verandering was gebruikt, gecorrigeerd voor productie'],
            ['Basislast', 'Het vaste deel van het verbruik, ook bij stilstand'],
            ['Terugverdientijd', 'Investering gedeeld door de jaarlijkse kasbesparing'],
            ['Weekendtest', 'Meting bij stilstaande productie die verborgen verbruik laat zien'],
          ],
          why: 'De baseline en de basislast bewijzen een besparing; de weekendtest vindt de verspilling en de terugverdientijd rangschikt de maatregelen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf dat volgend jaar moet rapporteren voor de energiebesparingsplicht. De vestigingsmanager vraagt je om in twee dagen “de quick wins te vinden”.',
        ask: 'Hoe pak je die twee dagen aan, en waar vraag je om?',
        model: 'Mag ik de maandelijkse energie- en productiedata van twee jaar zien, om een baseline te trekken en de basislast te zien? Kunnen we zaterdag een ronde doen met de productie stil, en daarbij perslucht, stoom en stroom meten? Welke utilities hebben meters en eigenaars? Ik zet elke vondst op een lijst met kW, uren, investering en terugverdientijd, check die tegen de Erkende maatregelenlijst, en zet vraagverlaging zoals lekken en condenspotten vooraan.',
        rubric: [
          'Vraagt om energie- en productiedata voor een baseline en de basislast',
          'Plant een weekendronde langs perslucht, stoom, koeling en stroom',
          'Rangschikt vondsten op terugverdientijd en checkt de plicht en de maatregelenlijst',
        ],
      },
      sayIt: 'Leg een vestigingsmanager in 60 seconden uit wat de Nederlandse energiebesparingsplicht vraagt en hoe een weekendronde verspilling in de utilities vindt.',
      terms: [
        { term: 'Basislast', def: 'Het vermogen dat wordt opgenomen als er niks wordt gemaakt.' },
        { term: 'Energiebaseline', def: 'Een model van het energieverbruik in een referentieperiode, waarmee je voorspelt wat de fabriek later zou hebben gebruikt; het verschil is de besparing.' },
        { term: 'Terugverdientijd', def: 'Investering gedeeld door de jaarlijkse kasbesparing.' },
        { term: 'Energiebesparingsplicht', def: 'Nederlandse regel: locaties vanaf 50.000 kWh elektriciteit of 25.000 m³ gas per jaar moeten alle maatregelen nemen die zich in vijf jaar of minder terugverdienen (zeven jaar vanaf 2027 is voorgesteld), en elke vier jaar rapporteren.' },
        { term: 'Erkende maatregelenlijst', def: 'De lijst van RVO met geaccepteerde energiebesparende maatregelen per sector, gebruikt voor de plicht.' },
      ],
    },
  ],
};
