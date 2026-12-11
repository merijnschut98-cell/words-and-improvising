// eng.power (NL): Motoren, aandrijvingen en perslucht: elektriciteit en energie in de fabriek, elektromotoren, aanlopen en aandrijvingen, perslucht en hydrauliek; 4 onderwerpen × 4 niveaus.
export default {
  lessons: [
    // Onderwerp: Elektriciteit en energie in de fabriek
    {
      id: 'eng.power.basics',
      gist: 'Vermogen (kW) en energie (kWh = kW × tijd) zijn niet hetzelfde; rendementen in een keten vermenigvuldigen zich.',
      title: 'Vermogen, energie en draaistroom',
      pre: [
        {
          q: 'Een motor trekt 8 uur lang constant 15 kW elektrisch vermogen. Hoeveel energie heeft hij verbruikt?',
          options: ['15 kWh', '1,9 kWh', '120 kW', '120 kWh'],
          answer: '120 kWh',
          why: 'Energie = vermogen × tijd = 15 kW × 8 uur = 120 kWh.',
        },
      ],
      parts: [
        {
          id: 'kwh',
          title: 'Vermogen en energie',
          teach: [
            'Vermogen (power) is hoe snel je energie verbruikt, in watt (W) of kilowatt (kW, 1.000 W). Energie is vermogen × tijd, in kWh (kilowattuur). Een motor die 8 uur 15 kW trekt, verbruikt 120 kWh.\n\nDe energierekening rekent in kWh; de netaansluiting en piekkosten gaan over kW. Die twee door elkaar halen is de meest gemaakte fout in energiegesprekken.',
          ],
          pictures: [{ id: 'eng.power.basics.kwh', alt: 'Tabel met vermogen in kW en energie in kWh: wat elk meet en waarvoor je ervoor betaalt.' }],
          ask: ['r0'],
        },
        {
          id: 'chain',
          title: 'Rendement in een keten',
          teach: [
            'Rendement is nuttige output gedeeld door input. Een motor met 93% rendement zet 93% van zijn elektrische input om in asvermogen; de rest wordt warmte. Verliezen vermenigvuldigen zich in een keten: motor 93%, tandwielkast 95%, pomp 70% geeft 0,93 × 0,95 × 0,70 = 62% van stopcontact tot water.\n\nDe zwakste schakel weegt dus het zwaarst: een slecht gekozen pomp verspilt meer dan een topmotor ooit kan besparen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpomp moet 11 kW hydraulisch vermogen (het vermogen dat echt in het water gaat) leveren zolang hij draait, 6.000 uur per jaar. De pomp haalt 70% rendement, de motor 92%.\n\nSamen is dat 0,70 × 0,92, zo’n 64%, dus de pomp neemt 17,1 kW elektrisch op: 102.600 kWh per jaar, zo’n €15.400 bij €0,15 per kWh, waarschijnlijk meer dan de pomp heeft gekost.\n\nEen pomp van 80% in plaats van 70% neemt zo’n 15 kW op: ongeveer 13.000 kWh en €2.000 per jaar minder. Rendement is een lopende kostenpost, geen detail op een datasheet.',
          },
          pictures: [{ id: 'eng.power.basics.chain', alt: 'Een keten van motor, tandwielkast en pomp met hun rendement, en het rendement van de hele keten van stopcontact tot water.' }],
          ask: ['r2'],
        },
        {
          id: 'phases',
          title: 'Draaistroom',
          teach: [
            'De industrie draait op draaistroom: drie draden, elk met een spanning die 50 keer per seconde heen en weer slingert (50 Hz), steeds een derde periode na de vorige. In Europa is dat 400 V tussen twee fasen en 230 V tussen een fase en de nul, de retourdraad.\n\nHet elektrisch vermogen van een driefasige belasting is √3 × spanning × stroom × arbeidsfactor (hierna uitgelegd). Een motor die 30 A trekt bij 400 V met een arbeidsfactor van 0,85 neemt zo’n 17,7 kW op.',
          ],
          ask: ['r1'],
        },
        {
          id: 'factor',
          title: 'De arbeidsfactor',
          teach: [
            'De arbeidsfactor (cos φ) zegt welk deel van de stroom nuttig werk doet; de rest gaat alleen heen en weer om het magnetisch veld van de motor op te bouwen. Een vol belaste motor haalt zo’n 0,8 à 0,9; een licht belaste zakt daar ver onder, met ook een lager rendement.\n\nEen lage arbeidsfactor betekent meer stroom voor hetzelfde werk, dus dikkere kabels en grotere transformatoren. Sommige netcontracten rekenen dat blindvermogen extra af; condensatoren die de veldstroom ter plekke leveren, lossen het op (niveau 3).',
          ],
          ask: ['r4'],
        },
        {
          id: 'plate',
          title: 'Het typeplaatje',
          teach: [
            'Op het typeplaatje, het metalen plaatje op de behuizing, staat het nominaal vermogen (rated power), en dat is het mechanisch vermogen aan de as, niet de elektrische input, plus spanning, stroom, toerental, arbeidsfactor en rendementsklasse.\n\nIn de praktijk draaien veel motoren ver onder hun nominaal vermogen, vaak op de helft of minder. Een stroomtang (clamp meter) om één kabel geeft in seconden de echte stroom. Noemt iemand “kW”, vraag dan: asvermogen of opgenomen vermogen, nominaal of gemeten?',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is een motor van vijftien kW, maar hij trekt er maar negen. Dat is negen kW, geen vijftien, en met een belabberde cos phi.”',
      recall: [
        {
          q: 'Een machine trekt 22 kW elektrisch vermogen zolang hij draait. Hij draait 4.000 uur per jaar op die belasting. Hoeveel energie verbruikt hij per jaar, in kWh?',
          number: 88000,
          tolerance: 100,
          unit: 'kWh/jaar',
          hint: 'Energie is vermogen maal tijd: vermenigvuldig de kW met de draaiuren.',
          why: '22 kW × 4.000 uur = 88.000 kWh per jaar.',
        },
        {
          q: 'Een driefasemotor trekt 50 A bij 400 V. Je wilt weten hoeveel kW hij opneemt. Wat heb je daarvoor nog nodig, naast de spanning en de stroom?',
          options: ['Het toerental en het aantal polen van de motor', 'Het rendement van de motor en de netfrequentie', 'De arbeidsfactor en de factor √3 voor drie fasen', 'Het nominaal vermogen van het typeplaatje en de omgevingstemperatuur'],
          answer: 'De arbeidsfactor en de factor √3 voor drie fasen',
          why: 'Het vermogen van een driefasige belasting is √3 × spanning × stroom × arbeidsfactor. Zonder arbeidsfactor weet je niet welk deel van de stroom nuttig werk doet.',
        },
        {
          q: 'Een aandrijfketen heeft een motor van 96%, een tandwielkast van 94% en een pomp van 65% rendement. Hoe verhoudt het rendement van de hele keten zich tot dat van de pomp?',
          options: ['Het is ongeveer gelijk, want de pomp is de zwakste schakel en bepaalt de keten', 'Het ligt hoger, want motor en tandwielkast maken het verlies van de pomp deels goed', 'Het ligt lager, want de verliezen van de drie onderdelen vermenigvuldigen zich', 'Het ligt midden tussen de drie, ongeveer op het gemiddelde'],
          answer: 'Het ligt lager, want de verliezen van de drie onderdelen vermenigvuldigen zich',
          why: 'Rendementen in een keten vermenigvuldigen zich, dus het geheel ligt altijd onder de zwakste schakel: hier zo’n 59% tegen 65% voor de pomp.',
        },
        {
          q: 'Op het typeplaatje van een motor staat 30 kW. Wat betekent dat getal?',
          options: ['Het elektrisch vermogen dat hij altijd opneemt', 'Het nominale mechanische vermogen aan de as', 'Het piekvermogen bij het aanlopen', 'Zijn jaarlijkse energieverbruik in kWh'],
          answer: 'Het nominale mechanische vermogen aan de as',
          why: 'Motoren worden opgegeven in asvermogen; het opgenomen elektrisch vermogen is hoger door de verliezen.',
        },
        {
          q: 'Welke uitspraken over de arbeidsfactor kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een hogere arbeidsfactor betekent dat de motor zelf minder energie verliest', 'Hij zegt welk deel van de stroom nuttig werk doet', 'Een licht belaste motor heeft meestal een lagere arbeidsfactor dan een vol belaste', 'Een lage arbeidsfactor verlaagt het toerental van de motor', 'Een lage arbeidsfactor betekent meer stroom voor hetzelfde nuttige werk'],
          answers: ['Hij zegt welk deel van de stroom nuttig werk doet', 'Een licht belaste motor heeft meestal een lagere arbeidsfactor dan een vol belaste', 'Een lage arbeidsfactor betekent meer stroom voor hetzelfde nuttige werk'],
          why: 'De arbeidsfactor gaat over de stroom, niet over het rendement of het toerental. Een lage factor betekent meer stroom, dus dikkere kabels en grotere transformatoren.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['kW', 'Hoe snel je energie verbruikt'],
            ['kWh', 'Hoeveel energie je in totaal verbruikt'],
            ['Rendement', 'Nuttige output gedeeld door input'],
            ['Typeplaatje', 'Toont het nominale asvermogen van de motor'],
          ],
          why: 'Vermogen en energie zijn niet hetzelfde; rendement en typeplaatje vertellen hoeveel van de input echt als asvermogen overblijft.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabriek. In een energieoverleg zegt iemand: “Onze drie compressoren zijn elk 75 kW, dus 225 kW keer 8.760 uur: bijna 2 miljoen kWh per jaar.”',
        ask: 'Wat vraag je?',
        model: 'Is die 75 kW het asvermogen op het typeplaatje, of het gemeten opgenomen vermogen? Draaien alle drie het hele jaar, en op vollast? Compressoren gaan in last en uit last; het echte verbruik hangt af van de uren per belasting. Kunnen we twee weken een meter op de compressorruimte zetten? Dan weten we de echte kWh, en zien we ook de basislast in het weekend.',
        rubric: [
          'Scheidt het kW op het typeplaatje van het gemeten opgenomen vermogen',
          'Zet vraagtekens bij de uren en de aangenomen belasting',
          'Stelt voor de kWh over een periode te meten',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden het verschil uit tussen kW en kWh, en waarom ze allebei op de rekening staan.',
      terms: [
        { term: 'kW', def: 'Kilowatt, 1.000 W: vermogen, hoe snel je energie gebruikt.' },
        { term: 'kWh', def: 'Kilowattuur: energie, vermogen × tijd; daar rekent de energierekening mee.' },
        { term: 'Rendement', def: 'Nuttige output gedeeld door input; verliezen in een keten vermenigvuldigen zich.' },
        { term: 'Draaistroom', def: 'De industriële voeding: drie wisselspanningen, in Europa 400 V tussen de fasen bij 50 Hz.' },
        { term: 'Arbeidsfactor', def: 'Cos φ: het deel van de stroom dat nuttig werk doet; laag bij licht belaste motoren.' },
        { term: 'Typeplaatje', def: 'Het plaatje op een motor met nominaal asvermogen, spanning, stroom, toerental, arbeidsfactor en IE-klasse.' },
      ],
    },
    {
      id: 'eng.power.energy',
      gist: 'Begin bij het belastingprofiel (basislast, pieken) en kWh per product; verklein eerst de vraag en koop pas dan nieuwe installaties.',
      title: 'Energie in de fabriek: basislast, pieken en kWh per product',
      pre: [
        {
          q: 'Een fabriek meet 900 kW tijdens productie en 350 kW op een zondag zonder enige productie. Wat laat die 350 kW vooral zien?',
          options: ['Een fout in de hoofdmeter voor elektriciteit', 'Alleen het vermogen van de kantoorverlichting', 'Verliezen in de kabels van de netbeheerder', 'Basislast: deels nodig, deels verspilling'],
          answer: 'Basislast: deels nodig, deels verspilling',
          why: 'Een deel van de basislast is nodig (koeling, IT, veiligheid); de rest zijn vaak compressoren, ventilatoren en machines die aan blijven staan.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'Het belastingprofiel',
          teach: [
            'Begin met het belastingprofiel: het elektriciteitsverbruik per kwartier over een paar weken, uit de meter van de aansluiting of de eigen meters. Drie dingen springen eruit: de basislast, het vermogen als er niks gemaakt wordt; de pieken; en hoe het verbruik met de output meebeweegt.\n\nDe basislast is vaak verrassend hoog, en een deel ervan is te vermijden: compressoren die lekken voeden, afzuiging, verwarming en machines die stationair draaien.',
          ],
          ask: ['r0'],
        },
        {
          id: 'peak',
          title: 'Piekvermogen en kWh',
          teach: [
            'Energie (kWh) en piekvermogen (kW) worden apart betaald. In Nederland betalen grotere aansluitingen de netbeheerder, het bedrijf dat de lokale kabels beheert, voor het gecontracteerd transportvermogen: het maximale aantal kW dat voor de aansluiting is afgesproken. Daarnaast betalen ze voor de maandpiek, het hoogste kwartier van elke maand.\n\nEén onhandig kwartier, maandagochtend alle grote machines tegelijk aan, kan die kosten voor de hele maand bepalen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'congestion',
          title: 'Netcongestie',
          teach: [
            'Netcongestie betekent dat het lokale net vol is: de netbeheerder kan op drukke momenten niet meer vermogen transporteren. In veel Nederlandse regio’s is extra kW soms jarenlang gewoon niet beschikbaar.\n\nGespreid opstarten, een batterij of grote verbruikers om beurten schakelen kan een fabriek binnen haar gecontracteerd vermogen houden. Netbeheerders bieden sommige klanten nu ook flexibele contracten: alleen capaciteit op bepaalde uren, tegen een lager tarief.',
          ],
          ask: ['r2'],
        },
        {
          id: 'intensity',
          title: 'kWh per product',
          teach: [
            'Meet de energie-intensiteit: energie per product, in kWh per ton, per stuk of per m³. Dan wordt energie van overhead een procesgetal waar teams op kunnen sturen.\n\nVergelijk ploegen, producten en lijnen; het verschil tussen de beste en de slechtste runs laat meestal de eerste besparingen zien. Een scherpe vraag: “Waarom gebruikte de nachtploeg 20% meer per ton?”',
          ],
          ask: ['r1'],
        },
        {
          id: 'order',
          title: 'De volgorde van aanpak',
          teach: [
            'De gebruikelijke volgorde: uitzetten wat niet nodig is (stationair draaien, weekenden), lekken en verliezen oplossen (perslucht, stoom), terugschroeven wat te hoog staat (druk, temperatuur, toerental), warmte terugwinnen, en pas dan nieuwe installaties kopen.\n\nWarmte elektrificeren met warmtepompen, die laagwaardige warmte opwaarderen tot een bruikbare temperatuur, of elektrische ketels is hét transitieonderwerp, en experts discussiëren over het tempo: het scheelt CO₂, maar vraagt kW die het net misschien niet heeft. Eerst de vraag verkleinen maakt de nieuwe installatie, en de aansluiting die ze nodig heeft, kleiner.',
          ],
          example: {
            kind: 'worked',
            text: 'Een fabriek trekt 1.200 kW tijdens productie, twee ploegen, vijf dagen per week: 80 uur. De andere 88 uur van de week trekt ze nog 400 kW zonder iets te maken. Dat is zo’n 96.000 kWh in productie-uren tegen 35.200 kWh zonder productie: 27% van alle energie gaat op terwijl er niks gemaakt wordt.\n\nEen nachtelijke ronde vindt compressoren, afzuiging en twee ovens op stand-by. Als de helft van die 400 kW uit kan, scheelt dat bij 50 weken zo’n 880.000 kWh per jaar, ruwweg €132.000 bij €0,15 per kWh, zonder enige investering.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we het over een warmtepomp hebben: kijk eens naar zondag. Vierhonderd kW en niemand in het gebouw.”',
      recall: [
        {
          q: 'Een fabriek draait in het weekend, als er niets gemaakt wordt, nog op een flinke basislast. Waar vind je het snelst een aanwijzing waar die vandaan komt?',
          options: ['In het gecontracteerd transportvermogen van de aansluiting', 'In de maandpiek van het hoogste kwartier van vorige maand', 'Bij een ronde buiten productietijd, om te zien wat nog aan staat', 'In de kWh per ton van de afgelopen maand'],
          answer: 'Bij een ronde buiten productietijd, om te zien wat nog aan staat',
          why: 'De basislast is vaak vermijdbaar: compressoren die lekken voeden, afzuiging en machines op stand-by. Een ronde buiten productietijd laat dat in een uur zien.',
        },
        {
          q: 'Een lijn verbruikt in één week 45.000 kWh en maakt die week 300 ton product. Wat is het energieverbruik per ton, in kWh per ton?',
          number: 150,
          tolerance: 1,
          unit: 'kWh/t',
          hint: 'Deel de energie van de week door het aantal ton van die week.',
          why: '45.000 / 300 = 150 kWh per ton.',
        },
        {
          q: 'Een Nederlandse fabriek in een gebied met netcongestie wil een grote elektrische ketel plaatsen. Wat is de eerste vraag?',
          options: ['Welk ketelmerk het beste rendementslabel heeft', 'Past het binnen het gecontracteerd vermogen', 'Hoeveel kWh hij in een jaar zal verbruiken', 'Welke leverancier hem het snelst kan leveren'],
          answer: 'Past het binnen het gecontracteerd vermogen',
          why: 'Bij congestie is de grens het vermogen in kW op de aansluiting, niet de energieprijs; past het niet, vraag dan of hij kan draaien als het net ruimte heeft.',
        },
        {
          q: 'Wat is de gebruikelijke volgorde om energie in een fabriek aan te pakken?',
          options: ['Allereerst nieuwe, zuinige installaties kopen', 'Uitzetten, verliezen oplossen, dan investeren', 'Beginnen met zonnepanelen op het dak', 'Eén keer per jaar meten en jaren vergelijken'],
          answer: 'Uitzetten, verliezen oplossen, dan investeren',
          why: 'Eerst uitzetten, verliezen oplossen, terugschroeven en warmte terugwinnen: de goedkope maatregelen verkleinen de vraag, zodat een latere investering kleiner kan.',
        },
        {
          q: 'Welke uitspraken over piekvermogen en kWh kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De piekkosten gaan over het hoogste kwartier van de maand, niet over het jaargemiddelde', 'Zonnepanelen op het dak verlagen het gecontracteerd transportvermogen vanzelf', 'Een onhandig kwartier met veel machines tegelijk kan de kosten van de hele maand bepalen', 'De netbeheerder rekent kWh af, het vermogen in kW speelt daarbij geen rol', 'Het gecontracteerd transportvermogen past zich aan het verbruik van de maand aan'],
          answers: ['De piekkosten gaan over het hoogste kwartier van de maand, niet over het jaargemiddelde', 'Een onhandig kwartier met veel machines tegelijk kan de kosten van de hele maand bepalen'],
          why: 'Energie in kWh en piekvermogen in kW worden apart betaald. Het hoogste kwartier bepaalt de piekkosten, en gespreid opstarten haalt die piek omlaag.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een energieonderzoek op volgorde.',
          kind: 'order',
          items: ['Het belastingprofiel van een paar weken ophalen', 'De basislast en de pieken benoemen', 'Een nachtronde doen en uitzetten wat niet nodig is', 'Pas daarna kijken of een investering nog nodig is'],
          why: 'Eerst meten en begrijpen, dan de goedkope maatregelen, en pas daarna investeren in nieuwe installaties.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsklant. Ze willen hun gasketel vervangen door een warmtepomp van 2 MW om CO₂ te besparen. De netbeheerder zegt dat er tot 2030 geen extra transportvermogen beschikbaar is.',
        ask: 'Wat vraag je?',
        model: 'Wat is ons huidige gecontracteerd vermogen en hoe dicht zit onze echte piek daaronder: is er ruimte als we pieken afvlakken of verbruik verschuiven? Hoeveel warmte hebben we echt nodig na het oplossen van verliezen en het terugwinnen van warmte uit koelmachines (chillers) en compressoren? Kan een kleinere warmtepomp met warmteopslag draaien als het net ruimte heeft, met de gasketel als back-up? En heeft de netbeheerder een flexibel of tijdgebonden contract aangeboden?',
        rubric: [
          'Vraagt naar het gecontracteerd vermogen tegenover het echte piekprofiel',
          'Verkleint eerst de warmtevraag: verliezen en warmteterugwinning',
          'Verkent flexibele opties: kleinere installatie, opslag, flexibel netcontract',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een belastingprofiel de eerste stap is in elk energieproject.',
      terms: [
        { term: 'Belastingprofiel', def: 'Het vermogen door de tijd, meestal per kwartier, met basislast en pieken.' },
        { term: 'Basislast', def: 'Het vermogen dat wordt opgenomen als er niks wordt gemaakt.' },
        { term: 'Gecontracteerd transportvermogen', def: 'Het maximale vermogen in kW dat de netbeheerder voor een aansluiting heeft afgesproken te transporteren.' },
        { term: 'Maandpiek', def: 'Het hoogste kwartiervermogen van een maand; grotere Nederlandse aansluitingen betalen ervoor.' },
        { term: 'Netcongestie', def: 'Het lokale net is vol: op drukke momenten geen extra transportvermogen, soms jarenlang.' },
        { term: 'Energie-intensiteit', def: 'Energie per eenheid product, zoals kWh per ton.' },
      ],
    },
    {
      id: 'eng.power.reactive',
      gist: 'Kabels en transformatoren dragen kVA, niet kW; een lage arbeidsfactor kost capaciteit, en een condensatorbank bij frequentieregelaars moet gesperd zijn.',
      title: 'Arbeidsfactor en blindvermogen',
      pre: [
        {
          q: 'Een motorgroep draait met een arbeidsfactor van 0,8. Hoeveel stroom loopt er door de kabels, vergeleken met hetzelfde nuttige vermogen bij een arbeidsfactor van 1,0?',
          options: ['Evenveel stroom', '20% minder stroom', '25% meer stroom', '80% meer stroom'],
          answer: '25% meer stroom',
          why: 'De stroom schaalt met 1 / arbeidsfactor: 1 / 0,8 = 1,25, dus 25% meer stroom voor hetzelfde nuttige vermogen.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Drie soorten vermogen',
          teach: [
            'Achter één meter zitten drie soorten vermogen. Werkelijk vermogen (active power), in kW, doet het werk. Blindvermogen, in kvar (kilovoltampère reactief), gaat alleen heen en weer om de magnetische velden van motoren en transformatoren op te bouwen. Schijnbaar vermogen (apparent power), in kVA, is wat kabels en transformatoren moeten dragen.\n\nSamen vormen ze een rechthoekige driehoek: kVA² = kW² + kvar². De arbeidsfactor is kW / kVA. Bij 0,8 vraagt 100 kW 125 kVA, waarvan 75 kvar blind.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'causes',
          title: 'Waar een lage factor vandaan komt',
          teach: [
            'Een lage arbeidsfactor komt van licht belaste asynchrone motoren, bijna lege transformatoren, lasapparaten en oudere verlichting. Een gewone frequentieregelaar trekt bij 50 Hz weinig blindstroom, maar zijn pulserende stroom verlaagt de totale arbeidsfactor via harmonischen, vervormde golven (het volgende niveau van het onderwerp aandrijvingen).\n\nWat je ziet: een fabriek waar de kVA op de hoofdmeter flink boven de kW ligt, en een transformator die warm loopt terwijl de kW bescheiden lijken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'code',
          title: 'Netcode en capaciteit',
          teach: [
            'In Nederland verwacht de netcode (sinds 21 februari 2026 de Systeemcode elektriciteit 2026, artikel 2.19) dat een aansluiting haar arbeidsfactor tussen 0,85 inductief en 1,0 houdt, tenzij de aansluitovereenkomst iets anders zegt. Daarbuiten rekent de netbeheerder het extra blindverbruik af per kvarh: het tarievenblad 2025 van Stedin noemde bijvoorbeeld €0,017 per kvarh.\n\nZie dat als voorbeeld en check het blad van je eigen netbeheerder. Vaak zit de grotere kostenpost verborgen: kVA vreet transformator- en kabelcapaciteit, en in een congestiegebied is die ruimte schaars.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bank',
          title: 'De condensatorbank',
          teach: [
            'De gebruikelijke oplossing is een condensatorbank (capacitor bank): condensatoren die de blindstroom ter plekke leveren, zodat het net dat niet hoeft te doen. Een automatische bank schakelt trappen bij en af als de belasting verandert; een vaste condensator bij één grote motor is de simpele variant.\n\nBereken hem met de tangens van de hoek (tan φ): benodigde kvar = kW × (tan φ nu − tan φ doel). Compenseer niet te veel: een capacitieve arbeidsfactor valt buiten die band, verhoogt de spanning en kan ook worden afgerekend.',
          ],
          ask: ['r2'],
        },
        {
          id: 'detune',
          title: 'Condensatoren en regelaars',
          teach: [
            'Condensatoren en frequentieregelaars bijten elkaar. De condensatoren en de transformator vormen een resonantiekring, en als die in de buurt van de 5e harmonische (250 Hz) van veel regelaars ligt, schieten de stromen op: zekeringen springen en condensatoren zwellen op.\n\nEen gesperde condensatorbank (detuned capacitor bank, ook verstemde compensatie) heeft per trap een smoorspoel (reactor) in serie, die hem afstemt onder 250 Hz, vaak op zo’n 189 Hz. De scherpe vraag voordat iemand koopt: welke harmonischen staan er op ons net, en is de bank gesperd?',
          ],
          example: {
            kind: 'faded',
            text: 'Een kunststoffabriek trekt gemiddeld 600 kW bij een arbeidsfactor van 0,78; haar transformator van 1.000 kVA loopt warm en er komt een nieuwe lijn. De netbeheerder rekent blindverbruik af. Het doel is 0,95. De transformator draagt nu zo’n 769 kVA; bij 0,95 zou dat zo’n 632 kVA zijn, dus zo’n 138 kVA ruimte voor de nieuwe lijn. Daarvoor is een bank van zo’n 280 kvar nodig. De helft van de belasting zit op frequentieregelaars.',
            ask: 'Wat voor bank specificeer je, en wat doe je eerst?',
            reveal: 'Een gesperde bank van zo’n 300 kvar in automatische trappen: met de helft van de belasting op regelaars is een gewone bank te riskant, want die kan met de harmonischen in resonantie raken.\n\nEerst komt een week netkwaliteitsmetingen, om te zien welke harmonischen er op het net staan. De winst zit niet alleen in de besparing op blindverbruik, maar vooral in de 138 kVA transformatorruimte voor de nieuwe lijn.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat elektriciens zeggen: “Zet daar niet zomaar een condensatorbank neer. Met al die regelaars gaat hij resoneren op de vijfde. Gesperd, en eerst meten.”',
      recall: [
        {
          q: 'Een transformator van 1.000 kVA loopt warm, terwijl de meter 640 kW toont. Wat verklaart dat het beste?',
          options: ['Hij draagt kVA, en bij een lage arbeidsfactor is dat veel meer dan de kW', 'De kW-meter loopt achter, dus de echte kW zijn hoger dan hij toont', 'Blindvermogen wordt in de wikkelingen omgezet in nuttige kW', 'Een transformator wordt vanzelf warm zodra hij boven 60% belast is'],
          answer: 'Hij draagt kVA, en bij een lage arbeidsfactor is dat veel meer dan de kW',
          why: 'Kabels en transformatoren dragen schijnbaar vermogen in kVA. Bij een lage arbeidsfactor is dat veel hoger dan de kW op de meter, en dat verwarmt de transformator.',
        },
        {
          q: 'Een fabriek betaalt maar weinig voor blindverbruik. Waarom kan haar lage arbeidsfactor in een congestiegebied toch tellen?',
          options: ['Hij vreet kVA-capaciteit in transformator en kabels', 'Hij verhoogt de prijs per kWh bij de energieleverancier', 'Hij laat elke asynchrone motor langzamer draaien', 'Hij voorkomt dat de meter de maandpiek registreert'],
          answer: 'Hij vreet kVA-capaciteit in transformator en kabels',
          why: 'Kabels en transformatoren dragen kVA, geen kW; blindstroom neemt ruimte in die het net misschien niet kan uitbreiden.',
        },
        {
          q: 'Een fabriek wil haar arbeidsfactor verbeteren van 0,75 naar 0,95. Waar hangt het benodigde condensatorvermogen vooral van af?',
          options: ['Van het toerental van de motoren en hun aantal polen', 'Van het aantal motoren en de leeftijd van de transformator', 'Van de netspanning en de lengte van de kabels', 'Van het werkelijk vermogen in kW en het verschil tussen de tan φ nu en die van het doel'],
          answer: 'Van het werkelijk vermogen in kW en het verschil tussen de tan φ nu en die van het doel',
          why: 'De benodigde kvar = kW × (tan φ nu − tan φ doel): het werkelijk vermogen en het gevraagde verschil in hoek bepalen de bank.',
        },
        {
          q: 'Een fabriek met veel frequentieregelaars heeft een condensatorbank waarvan steeds de zekeringen springen. Wat is de waarschijnlijkste oorzaak?',
          options: ['De bank is te klein voor de belasting van de fabriek', 'De netfrequentie verloopt in de loop van de dag', 'De motoren zijn overbelast in de nachtploeg', 'Resonantie met harmonischen: niet gesperd'],
          answer: 'Resonantie met harmonischen: niet gesperd',
          why: 'Condensatoren en transformator resoneren rond de 5e of 7e harmonische; een gesperde bank legt die resonantie eronder.',
        },
        {
          q: 'Welke van deze belastingen veroorzaken een lage arbeidsfactor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een dikkere kabel naar de hoofdverdeler', 'Licht belaste asynchrone motoren', 'Transformatoren die bijna leeg lopen', 'Een hoog rendement van de motoren', 'Lasapparaten', 'Oudere verlichting'],
          answers: ['Licht belaste asynchrone motoren', 'Transformatoren die bijna leeg lopen', 'Lasapparaten', 'Oudere verlichting'],
          why: 'Alles waarvan het magnetische veld veel stroom vraagt voor weinig nuttig werk drukt de arbeidsfactor: lichte motoren, lege transformatoren, lasapparaten en oudere verlichting.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke eenheid aan wat hij voorstelt.',
          kind: 'match',
          pairs: [
            ['kW', 'Werkelijk vermogen: doet het werk'],
            ['kvar', 'Blindvermogen: bouwt alleen magnetische velden op'],
            ['kVA', 'Schijnbaar vermogen: wat kabels en transformatoren dragen'],
          ],
          why: 'De drie vormen een driehoek: kVA² = kW² + kvar². De arbeidsfactor is kW / kVA.',
        },
      ],
      situation: {
        scene: 'Bij een voedingsfabriek laat de inkoopmanager je een energierekening zien met een regel “blindverbruik” van €1.400 per maand. Een leverancier biedt een condensatorbank van 400 kvar aan, en hij wil deze week tekenen.',
        ask: 'Wat vraag je voordat hij tekent?',
        model: 'Wat zeggen de meetgegevens: kW, kvar en arbeidsfactor per kwartier, niet één maandcijfer? Welke verbruikers veroorzaken het, en hoeveel frequentieregelaars staan er? Met regelaars moet de bank gesperd zijn, en een week netkwaliteitsmetingen geeft ons de grootte en de harmonischen. Is 400 kvar bemeten op zo’n 0,95, zonder capacitief te worden? En maakt het transformatorcapaciteit vrij die we toch nodig hebben?',
        rubric: [
          'Vraagt om kwartierdata van kW, kvar en arbeidsfactor in plaats van één rekening',
          'Noemt harmonischen van regelaars en de noodzaak van een gesperde bank',
          'Toetst de grootte aan een doelarbeidsfactor en de ruimte in de transformator',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit wat blindvermogen is, waarom de netbeheerder het afrekent en wat een condensatorbank doet.',
      terms: [
        { term: 'Werkelijk vermogen', def: 'Het deel van het vermogen dat werk doet, in kW.' },
        { term: 'Blindvermogen', def: 'Vermogen dat heen en weer gaat om magnetische velden op te bouwen, in kvar; het doet geen werk maar belast de kabels.' },
        { term: 'Schijnbaar vermogen', def: 'Wat kabels en transformatoren dragen, in kVA: kVA² = kW² + kvar².' },
        { term: 'Condensatorbank', def: 'Condensatoren die blindstroom ter plekke leveren, vaak in automatische trappen, om de arbeidsfactor te verhogen.' },
        { term: 'Gesperde condensatorbank', def: 'Een condensatorbank met per trap een smoorspoel in serie (ook verstemde compensatie), afgestemd onder de 5e harmonische zodat hij niet met regelaars kan resoneren.' },
      ],
    },
    {
      id: 'eng.power.baseline',
      gist: 'De besparing is wat de baseline (vast deel plus productie) voorspelt min het werkelijke verbruik; kWh per ton misleidt bij een basislast.',
      title: 'Energiebaselines en besparingen aantonen',
      pre: [
        {
          q: 'Na een compressorproject daalde het energieverbruik van een fabriek dit jaar met 10%. De productie daalde in hetzelfde jaar met 12%. Wat kun je zeggen over de besparing van het project?',
          options: ['Nog niets: eerst corrigeren voor de productie', 'Het project bespaarde 10% van de fabrieksenergie', 'Het project bespaarde 22% van de fabrieksenergie', 'Het project verhoogde het verbruik met zo’n 2%'],
          answer: 'Nog niets: eerst corrigeren voor de productie',
          why: 'Energie beweegt mee met de productie; zonder baseline die voor volume corrigeert, zegt die 10% niets over het project.',
        },
      ],
      parts: [
        {
          id: 'iso',
          title: 'ISO 50001',
          teach: [
            'ISO 50001 is de norm voor een energiemanagementsysteem: dezelfde plan-do-check-act-cirkel als ISO 9001, toegepast op energie. Het begint met een energiebeoordeling (energy review) die het significant energieverbruik (significant energy use) vindt: de paar gebruikers die domineren, zoals compressoren, ovens en koelmachines (chillers).\n\nPer gebruiker legt het indicatoren, een baseline, doelen en actieplannen vast. Het certificaat aan de muur zegt dat de cirkel bestaat; het bewijst niet dat het verbruik daalde.',
          ],
          ask: ['r4'],
        },
        {
          id: 'model',
          title: 'Een model, geen kWh per ton',
          teach: [
            'De kWh per ton uit de les over energie misleidt als een fabriek een basislast heeft. In een rustige maand wordt de basislast over minder ton verdeeld, dus stijgt de kWh per ton terwijl niemand slechter werkte.\n\nEen EnPI (energieprestatie-indicator) die als model is opgezet, werkt beter: energie = vast deel + helling × productie (de rechte lijn uit Pompen, stroming en warmte), met regressie gefit op bijvoorbeeld 12 maanden. ISO 50006 geeft richtlijnen. Voeg de buitentemperatuur als graaddagen (degree days) toe waar verwarmen of koelen meetelt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'baseline',
          title: 'De energiebaseline',
          teach: [
            'De energiebaseline is dat model voor een referentieperiode. Voor elke latere maand voorspelt het hoeveel energie de fabriek onder de omstandigheden van die maand zou hebben gebruikt. De besparing is het voorspelde verbruik min het werkelijke: vermeden energie.\n\nDat werkt alleen als het model past. Praktijkmensen kijken hoe goed het de referentiedata verklaart, en velen willen een R² (het deel van de variatie dat het model verklaart) van ruwweg 0,75 of meer voordat ze erop vertrouwen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mv',
          title: 'Meten en verifiëren',
          teach: [
            'Meten en verifiëren (M&V) is de methode om een besparing aan te tonen. Het IPMVP-protocol kent vier opties: A meet de belangrijkste parameter en schat de rest; B meet alles bij het project, met een eigen tussenmeter (submeter); C gebruikt de hoofdmeter van de locatie; D gebruikt een gekalibreerde simulatie.\n\nOptie C werkt alleen als de besparing boven de normale ruis van de meter uitsteekt, vaak genoemd: meer dan zo’n 10% van het verbruik. Verandert de fabriek, komt er een lijn bij, dan krijgt de baseline een vastgelegde correctie.',
          ],
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Valkuilen bij besparingen',
          teach: [
            'Valkuilen voor experts: twee projecten die dezelfde kWh claimen, een besparing uit de folder van de leverancier in plaats van van een meter, en besparingen die later opgaan aan meer gebruik.\n\nDe Nederlandse energiebesparingsplicht, uitgelegd in Pompen, stroming en warmte, vraagt dezelfde zorg: maatregelen die zich binnen vijf jaar terugverdienen, elke vier jaar gemeld. Een verruiming naar zeven jaar vanaf 2027 is voorgesteld, dus check RVO (Rijksdienst voor Ondernemend Nederland). Een scherpe vraag: “Tegen welke baseline, gecorrigeerd waarvoor, gemeten met welke meter?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek heeft warmteterugwinning geplaatst. Haar baseline, gefit op het jaar ervoor, voorspelt voor een maand met 1.400 ton zo’n 276.000 kWh. De fabriek verbruikte 255.000 kWh: een besparing van 21.000 kWh, zo’n 7,6%. Het verbruik per ton was in het referentiejaar zo’n 184 kWh en is nu zo’n 182 kWh, nog geen 1% beter.',
            ask: 'Wat zegt dit over het project, en welk cijfer gebruik je om het aan te tonen?',
            reveal: 'De baseline laat een echte besparing van zo’n 7,6% zien. De kWh per ton verbergt het grootste deel ervan, omdat de basislast over minder ton wordt verdeeld.\n\nGebruik dus de besparing volgens de baseline, voorspeld minus werkelijk, en laat zien dat het model de referentiedata goed verklaart.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat energiemanagers zeggen: “De kWh per ton ging omhoog, dus de directie denkt dat we gefaald hebben. Zet het tegen de baseline en we hebben acht procent bespaard.”',
      recall: [
        {
          q: 'Een fabriek wil de energiebesparing van een maand bepalen met een baseline. Wat voorspelt de baseline voor die maand?',
          options: ['Een vast deel plus een helling maal de productie van die maand', 'Het verbruik van dezelfde maand een jaar eerder', 'Het gemiddelde verbruik per ton van het referentiejaar maal de productie', 'De kWh van de maand ervoor, gecorrigeerd voor de buitentemperatuur'],
          answer: 'Een vast deel plus een helling maal de productie van die maand',
          why: 'Het model heeft een vast deel (de basislast) en een deel dat met de productie meegroeit. De besparing is dat voorspelde verbruik min het werkelijke.',
        },
        {
          q: 'In een maand met weinig productie steeg de kWh per ton, hoewel niemand de lijn slechter liet draaien. Wat is de waarschijnlijkste reden?',
          options: ['De meter meet te hoog bij lage productie', 'Het nettarief stijgt als de productie daalt', 'De basislast wordt over minder ton verdeeld', 'Operators verspillen meer op rustige dagen'],
          answer: 'De basislast wordt over minder ton verdeeld',
          why: 'Het vaste deel van de energie blijft, terwijl het aantal ton daalt, dus de verhouding stijgt vanzelf.',
        },
        {
          q: 'Eén compressorproject krijgt een eigen tussenmeter, die al zijn energie voor en na registreert. Welke IPMVP-optie is dat?',
          options: ['Optie A: één sleutelparameter meten, de rest schatten', 'Optie B: alles bij het project meten', 'Optie C: de hoofdmeter gebruiken', 'Optie D: een simulatiemodel kalibreren'],
          answer: 'Optie B: alles bij het project meten',
          why: 'Optie B isoleert het project en meet al zijn parameters; A schat een deel, C gebruikt de hoofdmeter, D een model.',
        },
        {
          q: 'Een leverancier belooft in zijn folder 12% energiebesparing van een nieuw regelsysteem. Wat is de beste reactie?',
          options: ['De 12% opnemen in het actieplan van de energiebeoordeling', 'Vragen tegen welke baseline, gecorrigeerd waarvoor en met welke meter dat is aangetoond', 'Een hoger percentage eisen, want een folder is meestal te voorzichtig', 'Het systeem plaatsen en de besparing afleiden uit de energierekening van het jaar erna'],
          answer: 'Vragen tegen welke baseline, gecorrigeerd waarvoor en met welke meter dat is aangetoond',
          why: 'Een besparing uit een folder is geen meting. Pas als baseline, correctie en meter bekend zijn, kun je haar vertrouwen of nameten.',
        },
        {
          q: 'Wat hoort er bij een energiemanagementsysteem volgens ISO 50001 thuis? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een energiebeoordeling die het significant energieverbruik vindt', 'Een garantie dat het verbruik daalt zodra het certificaat er hangt', 'Voor de grote gebruikers indicatoren, een baseline en doelen', 'Actieplannen en een plan-do-check-act-cirkel'],
          answers: ['Een energiebeoordeling die het significant energieverbruik vindt', 'Voor de grote gebruikers indicatoren, een baseline en doelen', 'Actieplannen en een plan-do-check-act-cirkel'],
          why: 'ISO 50001 legt de cirkel vast: beoordelen, meten, doelen stellen en actie nemen. Het certificaat bewijst niet dat het verbruik daalde.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om een besparing aan te tonen op volgorde.',
          kind: 'order',
          items: ['Een baseline fitten op een referentieperiode', 'De baseline het verbruik voor de nieuwe maand laten voorspellen', 'Het werkelijke verbruik meten met de gekozen meter', 'De besparing berekenen als voorspeld min werkelijk'],
          why: 'De baseline voorspelt wat er zonder project zou zijn verbruikt; het verschil met de meting is de vermeden energie.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsfabriek meldt het energieteam 15% besparing uit een programma voor verlichting en compressoren. De productie steeg 5% en de winter was zacht. De plantmanager wil het getal in het jaarverslag zetten.',
        ask: 'Wat vraag je voordat het getal in het verslag komt?',
        model: 'Hoe is die 15% berekend: van de hoofdmeter, of uit de ontwerpcijfers van de projecten? Is er een baseline die corrigeert voor productie en graaddagen, en hoe goed past die op het referentiejaar? Een zachte winter verlaagt het stookverbruik, wat we ook deden. Worden besparingen dubbel geteld tussen verlichting en compressoren? Laten we de besparing tegen de baseline melden, met de methode erbij, zodat ze een audit doorstaat.',
        rubric: [
          'Vraagt of de besparing gemeten is of uit ontwerpcijfers komt',
          'Corrigeert voor productie en weer met een baseline die past',
          'Checkt dubbeltellingen en vraagt de methode te vermelden',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom kWh per ton kan misleiden en hoe een energiebaseline een besparing aantoont.',
      terms: [
        { term: 'ISO 50001', def: 'De norm voor een energiemanagementsysteem: energiebeoordeling, indicatoren, baseline, doelen en een plan-do-check-act-cirkel.' },
        { term: 'Significant energieverbruik', def: 'Een van de paar gebruikers die het grootste deel van de energie van een locatie voor hun rekening nemen, zoals compressoren of ovens.' },
        { term: 'EnPI', def: 'Energieprestatie-indicator: een verhouding of model dat de energieprestatie volgt, het liefst gecorrigeerd voor productie en weer.' },
        { term: 'Energiebaseline', def: 'Een model van het energieverbruik in een referentieperiode, waarmee je voorspelt wat de fabriek later zou hebben gebruikt; het verschil is de besparing.' },
        { term: 'Meten en verifiëren', def: 'De methode om een energiebesparing met metingen aan te tonen; IPMVP kent vier opties, A tot D. Kort: M&V.' },
      ],
    },
    // Onderwerp: Elektromotoren
    {
      id: 'eng.power.motors',
      gist: 'Een asynchrone motor draait iets langzamer dan het synchrone toerental, 120 × frequentie / polen; het verschil heet slip, meestal 1 tot 5%.',
      film: 'eng.power.motors',
      title: 'Asynchrone motoren',
      pre: [
        {
          q: 'Een 4-polige motor draait op het 50 Hz-net. Op het typeplaatje staat 1.460 toeren, niet 1.500. Waarom?',
          options: ['Slip: de rotor blijft achter bij het veld', 'De motor is defect en moet worden nagekeken', 'De netfrequentie is net iets te laag', 'Het typeplaatje is verkeerd afgerond'],
          answer: 'Slip: de rotor blijft achter bij het veld',
          why: 'Een asynchrone motor heeft slip nodig om stroom in zijn rotor op te wekken en koppel te maken.',
        },
      ],
      parts: [
        {
          id: 'field',
          title: 'Draaiveld en synchroon toerental',
          teach: [
            'De driefasige asynchrone motor (ook kooiankermotor of inductiemotor) drijft de meeste pompen, ventilatoren, transportbanden en compressoren aan: robuust, goedkoop, weinig onderhoud. De stator, het vaste buitendeel met koperen wikkelingen, maakt een draaiend magnetisch veld.\n\nDe rotor, het draaiende deel binnenin op de as, wordt door dat veld meegesleept. Het toerental hangt af van de netfrequentie en het aantal polen: de magnetische polen die de wikkelingen vormen, 2, 4, 6 of meer.',
            'Synchroon toerental, de snelheid van het draaiende veld, = 120 × frequentie / aantal polen. Bij 50 Hz: 2 polen geven 3.000 toeren per minuut, 4 polen 1.500, 8 polen 750.',
          ],
          ask: ['r0'],
        },
        {
          id: 'slip',
          title: 'Slip',
          teach: [
            'De rotor draait altijd iets langzamer dan het synchrone toerental: dat verschil is de slip, meestal 1 tot 5%. Zonder slip zou het veld niet door de rotor snijden, en ontstaat er geen stroom en geen koppel. Een 4-polige motor draait zo’n 1.450 tot 1.480 toeren; meer belasting geeft iets meer slip.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'torque',
          title: 'Koppel en vermogen',
          teach: [
            'Koppel (torque) en vermogen hangen samen via het toerental: vermogen (kW) = koppel (Nm) × toerental (tpm) / 9.550. Een motor van 15 kW op 1.460 toeren levert zo’n 98 Nm. Een tandwielkast verlaagt het toerental en verhoogt het koppel met dezelfde verhouding, min zijn verliezen.\n\nEen motor die duidelijk langzamer draait dan het toerental op zijn typeplaatje, draagt meer dan zijn nominale belasting.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ie',
          title: 'Rendementsklassen',
          teach: [
            'Rendementsklassen lopen van IE1 tot IE5 (IEC 60034-30-1); de IE-klasse staat op het typeplaatje. EU-verordening 2019/1781 eist voor de meeste nieuwe motoren van 0,75 tot 1.000 kW minstens IE3 (sinds juli 2021), en IE4 voor de meeste motoren van 75 tot 200 kW (sinds juli 2023).\n\nEen hogere klasse levert het meest op bij motoren die veel uren draaien: 1% van 75 kW over 6.000 uur is 4.500 kWh per jaar. Het volgende niveau laat zien wanneer.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ventilatormotor: 4 polen, 50 Hz, 30 kW, typeplaatje 1.470 toeren. Dat geeft een slip van 2% en een nominaal koppel van zo’n 195 Nm.\n\nHet is een oude IE1-motor met zo’n 90% rendement, die 6.000 uur per jaar 25 kW asvermogen levert en daarvoor zo’n 27,8 kW opneemt. Een nieuwe IE3-motor met zo’n 93,6% neemt zo’n 26,7 kW op.\n\nDe besparing is zo’n 1,1 kW: zo’n 6.400 kWh en €960 per jaar bij €0,15. De moeite waard als de oude motor kapotgaat; zelden een reden om een gezonde motor alleen daarvoor te vervangen.',
          },
          ask: ['r4'],
        },
        {
          id: 'wear',
          title: 'Hoe motoren uitvallen',
          teach: [
            'De meeste motorstoringen zitten in lagers en wikkelisolatie. De isolatieklasse geeft de hoogste temperatuur waarvoor de isolatie van de wikkeling gemaakt is: klasse F, de meest gangbare, is 155 °C. Warmte sloopt isolatie: als vuistregel halveert elke 10 °C boven de toegestane temperatuur ruwweg de levensduur van de wikkeling.\n\nLagerproblemen hoor je als gerommel of gejank, warmte voel je aan de behuizing. Experts discussiëren of herwikkelen (rewinding) van een doorgebrande motor loont, of dat een nieuwe IE3 over zijn levensduur goedkoper is. Vraag naar temperatuur, trillingen en starts per uur.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een vierpolige, dus 1.500 synchroon, 1.470 op het plaatje. Draait hij 1.420, dan is hij waarschijnlijk overbelast.”',
      recall: [
        {
          q: 'Een asynchrone motor heeft 6 polen en draait op een net van 50 Hz. Wat is zijn synchrone toerental, in toeren per minuut?',
          number: 1000,
          tolerance: 1,
          unit: 'tpm',
          hint: 'Het synchrone toerental is 120 × frequentie, gedeeld door het aantal polen.',
          why: '120 × 50 / 6 = 1.000 toeren per minuut.',
        },
        {
          q: 'Een motor draait bij zwaardere belasting iets langzamer. Wat gebeurt er met zijn slip?',
          options: ['Die neemt af, omdat de rotor dichter bij het veld komt', 'Die blijft gelijk, want hij hangt van het aantal polen af', 'Die neemt toe, want meer koppel vraagt meer stroom in de rotor', 'Die wordt nul, want de motor loopt dan synchroon met het veld'],
          answer: 'Die neemt toe, want meer koppel vraagt meer stroom in de rotor',
          why: 'Meer belasting vraagt meer koppel. Daarvoor moet er meer stroom in de rotor lopen, en dat lukt alleen met een groter verschil tussen rotor en veld: meer slip.',
        },
        {
          q: 'Een tandwielkast van 10 : 1 zit achter een motor die 11 kW aan de as levert. Wat gebeurt er aan de uitgaande as van de kast?',
          options: ['Het toerental daalt tot ongeveer een tiende en het koppel stijgt ongeveer tien keer', 'Het toerental daalt tot een tiende en het koppel blijft gelijk', 'Het toerental en het koppel dalen allebei tot ongeveer een tiende', 'Het toerental daalt tot een tiende en het vermogen stijgt ongeveer tien keer'],
          answer: 'Het toerental daalt tot ongeveer een tiende en het koppel stijgt ongeveer tien keer',
          why: 'Vermogen is koppel maal toerental. Bij gelijk vermogen, min de verliezen van de kast, geeft een tien keer lager toerental ongeveer een tien keer hoger koppel.',
        },
        {
          q: 'Een motor draait continu 10 °C warmer dan zijn isolatieklasse toestaat. Wat gebeurt er volgens de gangbare vuistregel met de levensduur van de wikkelisolatie?',
          options: ['Geen effect', 'Die halveert ruwweg', 'Die verdubbelt ruwweg', 'Die daalt met zo’n 10%'],
          answer: 'Die halveert ruwweg',
          why: 'De veroudering van isolatie verdubbelt ruwweg bij elke 10 °C hogere temperatuur.',
        },
        {
          q: 'Welke uitspraken over rendementsklassen kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['IE1 is de zuinigste klasse en IE5 de minst zuinige', 'De IE-klasse staat op het typeplaatje van de motor', 'De IE-klasse bepaalt het toerental van de motor', 'Een hogere klasse levert het meest op bij motoren die veel uren draaien', 'Sinds 2021 mogen de meeste nieuwe motoren in de EU nog IE1 zijn'],
          answers: ['De IE-klasse staat op het typeplaatje van de motor', 'Een hogere klasse levert het meest op bij motoren die veel uren draaien'],
          why: 'De klasse staat op het typeplaatje; hoe hoger het getal, hoe zuiniger. De EU eist voor de meeste nieuwe motoren minstens IE3, en een hogere klasse loont bij veel draaiuren.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk onderdeel of begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Stator', 'Het vaste buitendeel met de wikkelingen'],
            ['Rotor', 'Het draaiende deel op de as'],
            ['Synchroon toerental', 'De snelheid van het draaiende veld'],
            ['Slip', 'Het toerenverschil tussen rotor en veld'],
          ],
          why: 'Het veld uit de stator sleept de rotor mee; de rotor loopt altijd iets achter, en dat verschil is de slip.',
        },
      ],
      situation: {
        scene: 'Je zit bij een distributiecentrum. Na het versnellen van de lijn branden de transportbandmotoren om de paar maanden door. Onderhoud koopt steeds dezelfde motoren opnieuw.',
        ask: 'Wat vraag je?',
        model: 'Hoe zwaar zijn de motoren nu belast ten opzichte van hun nominale waarde: gemeten stroom tegen het typeplaatje? Is door het versnellen de overbrenging of de belasting per motor veranderd? Hoe warm worden ze, en starten en stoppen ze nu veel vaker? Elke start verwarmt een motor flink. Dezelfde motor, meer belasting en meer starts geeft dezelfde storing, alleen sneller.',
        rubric: [
          'Vraagt om gemeten stroom of belasting tegen het typeplaatje',
          'Koppelt de versnelling aan belasting, overbrenging en starts per uur',
          'Noemt de motortemperatuur als oorzaak van het falen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe het toerental van een asynchrone motor tot stand komt en waarom hij slipt.',
      terms: [
        { term: 'Asynchrone motor', def: 'De standaard driefasemotor; de rotor wordt meegesleept door een draaiend magnetisch veld.' },
        { term: 'Rotor', def: 'Het draaiende deel van een motor, op de as, binnen in de vaste stator.' },
        { term: 'Synchroon toerental', def: '120 × frequentie / aantal polen; 1.500 toeren bij 4 polen op 50 Hz.' },
        { term: 'Slip', def: 'Hoeveel langzamer de rotor draait dan het veld, meestal 1 tot 5%.' },
        { term: 'IE-klasse', def: 'Rendementsklasse van een motor van IE1 tot IE5; IE3 is in de EU het minimum voor de meeste nieuwe motoren.' },
        { term: 'Isolatieklasse', def: 'De hoogste temperatuur waarvoor de wikkelisolatie gemaakt is; klasse F is 155 °C.' },
      ],
    },
    {
      id: 'eng.power.sizing',
      gist: 'Meet de motorbelasting; onder zo\'n 40% belasting is een kleinere motor bij vervanging een kandidaat, en een hogere IE-klasse loont bij veel draaiuren.',
      title: 'Motorbelasting, dimensionering en wanneer een betere motor loont',
      pre: [
        {
          q: 'Een motor van 55 kW levert gemeten 22 kW aan de as. Op welk deel van zijn nominaal vermogen, zijn belasting, draait hij?',
          options: ['22%', '55%', '33%', '40%'],
          answer: '40%',
          why: 'Belasting = werkelijk asvermogen / nominaal vermogen = 22 / 55 = 40%.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'De motorbelasting meten',
          teach: [
            'De motorbelasting (motor load) is het werkelijke asvermogen gedeeld door het nominaal vermogen op het typeplaatje. Een vermogensanalyser (power analyser) die kW meet, is het beste. Een stroomtang, de tangvormige meter die je om één kabel sluit, geeft snel de stroom, maar de stroom daalt niet gelijk op met de belasting: ook onbelast trekt een motor zijn magnetiseringsstroom.\n\nDe slip geeft een ruwe check: gemeten slip gedeeld door de slip op het typeplaatje is ruwweg de belasting.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oversize',
          title: 'Overdimensionering',
          teach: [
            'Overdimensionering (oversizing) komt veel voor. De ontwerper neemt marge, de machinebouwer rondt af naar het volgende bouwformaat, en inkoop koopt de maat die op de plank ligt. Veel motoren draaien op halve belasting of minder.\n\nHet rendement blijft bijna vlak van zo’n 50% tot 100% belasting en zakt onder zo’n 40%; de arbeidsfactor zakt sneller. Een motor onder zo’n 40% belasting is een kandidaat voor een kleinere bij vervanging, geen reden om een werkende motor eruit te slopen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ie',
          title: 'Een hogere IE-klasse',
          teach: [
            'De EU-regels uit de les over asynchrone motoren leggen de bodem: IE3 voor de meeste motoren, IE4 voor de meeste van 75 tot 200 kW. Eén klasse hoger dan de regel loont waar de uren hoog zijn.\n\nDe tabellen van IEC 60034-30-1 laten zien dat de winst kleiner wordt met de grootte: voor een 4-polige motor van 37 kW is IE2 92,7%, IE3 93,9% en IE4 95,2%. Een punt of twee klinkt weinig, maar bij een motor die 7.000 uur per jaar draait, zijn het duizenden kWh.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Terugverdientijd',
          teach: [
            'De terugverdientijd is de extra investering gedeeld door de jaarlijkse kasbesparing. Bespaarde kW = asvermogen × (1 / oud rendement − 1 / nieuw rendement).\n\nBij een storing telt alleen het prijsverschil tussen de klassen, en dan is de betere motor makkelijk te verantwoorden. Eén addertje: een premium motor slipt minder en draait dus iets sneller. Bij een ventilator of centrifugaalpomp verhoogt dat extra toerental het opgenomen vermogen, en dat kan de besparing opeten als je het toerental niet bijstelt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpompmotor: 37 kW, 4-polig, gemeten op 30 kW asbelasting, 7.000 uur per jaar. Het is een oude IE2-motor met 92,7% en hij is net kapotgegaan.\n\nOpgenomen vermogen: IE2 zo’n 32,4 kW, IE3 zo’n 31,9 kW en IE4 zo’n 31,5 kW. IE4 tegenover IE3 scheelt zo’n 0,44 kW: ruim 3.000 kWh en ruwweg €460 per jaar bij €0,15.\n\nAls de IE4-motor €900 meer kost dan de IE3, is dat in zo’n 2 jaar terugverdiend. Bij een storing is dat een makkelijke keuze; bij een gezonde motor telt de hele prijs.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'system',
          title: 'Kijk naar het systeem',
          teach: [
            'Experts waarschuwen dat de motor vaak het kleinste deel van het verlies is. De machine die hij aandrijft, de smoorklep en de overbrenging tellen zwaarder: versleten V-snaren slippen, en tandriemen of een directe koppeling verliezen minder.\n\nDe gebruikelijke fout is een oefening motor voor motor die het systeem negeert. Een scherpe vraag: “Wat drijft deze motor aan, hoeveel uur draait hij, en op welke belasting?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een vijfenvijftig op een klus van tweeëntwintig kilowatt. Als hij weer stukgaat, zetten we er een zevenendertig in, IE4.”',
      recall: [
        {
          q: 'Welke motor is de sterkste kandidaat voor een kleinere motor bij de volgende vervanging?',
          options: ['Een motor van 30 kW, gemeten op 9 kW', 'Een motor van 30 kW, gemeten op 24 kW', 'Een motor van 30 kW, gemeten op 30 kW', 'Een motor van 30 kW die 500 uur per jaar draait'],
          answer: 'Een motor van 30 kW, gemeten op 9 kW',
          why: 'Op 30% belasting is hij flink overgedimensioneerd; rendement en arbeidsfactor zijn slecht onder zo’n 40% belasting.',
        },
        {
          q: 'Een IE4-motor bespaart op papier ruim één kW tegenover een IE3-motor. Waar hangt de jaarlijkse besparing dan vooral nog van af?',
          options: ['Van het toerental op het typeplaatje en de netfrequentie', 'Van het aantal draaiuren en de belasting waarop de motor draait', 'Van de lengte van de kabel naar de motor', 'Van de spanning waarop de motor is aangesloten'],
          answer: 'Van het aantal draaiuren en de belasting waarop de motor draait',
          why: 'De bespaarde kW maal de draaiuren geeft de kWh. Een motor die weinig draait of op lage belasting werkt, verdient de meerprijs van een hogere klasse niet terug.',
        },
        {
          q: 'Een nieuwe premium motor op een ventilator bespaarde minder dan de rendementswinst beloofde. Wat is de waarschijnlijkste reden?',
          options: ['Zijn hogere IE-klasse verlaagt de arbeidsfactor', 'Hij heeft een dikkere kabel en grotere zekering nodig', 'Hij draait sneller, dus de ventilator trekt meer', 'Hij draait op een lagere voedingsspanning dan eerst'],
          answer: 'Hij draait sneller, dus de ventilator trekt meer',
          why: 'Het vermogen van een ventilator stijgt met de derde macht van het toerental, dus een paar toeren meer kan een deel van de winst tenietdoen.',
        },
        {
          q: 'Een afdeling wil een werkende motor vervangen door een IE4-motor, terwijl de pomp erachter het debiet smoort met een klep. Wat is de scherpste vraag?',
          options: ['Welk merk IE4-motor de laagste aanschafprijs heeft in deze maat', 'Hoeveel jaar de oude motor nog meegaat zonder extra onderhoud', 'Of de motor een hogere isolatieklasse nodig heeft bij die belasting', 'Wat de motor aandrijft, hoeveel uur hij draait en wat het systeem wegsmoort'],
          answer: 'Wat de motor aandrijft, hoeveel uur hij draait en wat het systeem wegsmoort',
          why: 'De motor is vaak het kleinste deel van het verlies: de machine, de smoorklep en de overbrenging tellen zwaarder dan een paar punten rendement.',
        },
        {
          q: 'Koppel elke meting aan wat die je vertelt over de motorbelasting.',
          kind: 'match',
          pairs: [
            ['Vermogensanalyser', 'Meet het werkelijke vermogen in kW, het beste'],
            ['Stroomtang', 'Geeft snel de stroom, die niet evenredig met de belasting daalt'],
            ['Gemeten slip gedeeld door typeplaatjeslip', 'Een ruwe schatting van de belasting'],
            ['Typeplaatje', 'Geeft het nominale asvermogen, geen meting'],
          ],
          why: 'Alleen een vermogensanalyser meet de echte belasting; stroom en slip geven een ruwe indruk en het typeplaatje is geen meting.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'De terugverdientijd is de extra investering gedeeld door de jaarlijkse ___.',
          accept: [
            'kasbesparing',
          ],
          choices: [
            'kasbesparing',
            'levensduur',
            'belasting',
            'spanning',
          ],
          why: 'De terugverdientijd zegt hoeveel jaar de besparing nodig heeft om de meerprijs terug te verdienen.',
        },
      ],
      situation: {
        scene: 'Bij een drankenfabriek stelt de energiecoördinator voor om alle 140 motoren boven 4 kW in één project te vervangen door IE4-motoren, “om 5% op motorenergie te besparen”.',
        ask: 'Wat vraag je?',
        model: 'Welke van die motoren draaien veel uren, en op welke gemeten belasting? Een motor op een pomp die 7.000 uur draait, is een ander verhaal dan een op een menger die 500 uur draait. Gezonde motoren verdienen zich zelden terug op rendement alleen, dus kunnen we een regel afspreken: bij een storing vervangen door IE4, en kleiner waar de belasting laag is? En waar zitten de grotere verliezen: smoorkleppen, snaren, pompen ver van hun beste punt?',
        rubric: [
          'Vraagt per motor naar uren en gemeten belasting voordat er besloten wordt',
          'Stelt een regel voor om bij storing te vervangen, inclusief kleiner kiezen',
          'Kijkt naar systeemverliezen buiten de motor zelf',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit hoe je ziet of een motor overgedimensioneerd is en wanneer een hogere IE-klasse loont.',
      terms: [
        { term: 'Motorbelasting', def: 'Het werkelijke asvermogen gedeeld door het nominaal vermogen op het typeplaatje.' },
        { term: 'Stroomtang', def: 'Een tangvormige meter die je om één kabel sluit en die de stroom laat zien zonder iets los te halen.' },
        { term: 'Overdimensionering', def: 'Een motor plaatsen die veel groter is dan de belasting vraagt, door opgestapelde veiligheidsmarges; hij draait op lage belasting.' },
        { term: 'Terugverdientijd', def: 'Investering gedeeld door de jaarlijkse kasbesparing.' },
      ],
    },
    {
      id: 'eng.power.protect',
      gist: 'Motorstoringen zitten vooral in lagers en wikkelingen; een thermisch relais beschermt tegen aanhoudende overstroom, en een kleine spanningsonbalans geeft een veel grotere stroomonbalans.',
      title: 'Motorbeveiliging en waarom motoren falen',
      pre: [
        {
          q: 'Het thermisch relais van een motor staat op 30 A, maar de nominale stroom op het typeplaatje is 22 A. Wat is het risico?',
          options: ['De motor valt bij elke start meteen uit', 'De contacten van het relais branden snel op', 'Oververhitting zonder dat het relais afschakelt', 'De motor draait duidelijk langzamer dan nominaal'],
          answer: 'Oververhitting zonder dat het relais afschakelt',
          why: 'Het relais hoort op de stroom van het typeplaatje te staan; 36% hoger laat het een schadelijke overbelasting doordraaien.',
        },
      ],
      parts: [
        {
          id: 'failures',
          title: 'Waar motoren op falen',
          teach: [
            'Onderzoeken van IEEE en EPRI leggen ruwweg 40% van de motorstoringen bij de lagers en ruwweg 30 tot 35% bij de statorwikkelingen; rotors en de rest delen het restant.\n\nDe oorzaken achter die cijfers: warmte, vuil en water, uitlijnfouten, slechte smering, een slechte voedingsspanning en te veel starts. Lagers bewaak je met trillingsanalyse, thermografie en ultrasoon, uitgelegd in Onderhoud; hoe isolatie veroudert staat in Betrouwbaarheid en assetstrategie. Deze les gaat over de elektrische kant.',
          ],
          ask: ['r4'],
        },
        {
          id: 'relay',
          title: 'Het thermisch relais',
          teach: [
            'Het thermisch relais (overload relay) beschermt de motor tegen te veel stroom gedurende te lange tijd. Het staat ingesteld op de nominale stroom van het typeplaatje. De uitschakelklasse (trip class) zegt hoe snel het reageert: klasse 10 schakelt binnen 10 seconden af bij 7,2 keer de ingestelde stroom (IEC 60947-4-1). Zware starts, een grote ventilator of een breker, vragen klasse 20 of 30.\n\nEen motorbeveiligingsschakelaar combineert overbelasting- en kortsluitbeveiliging in één apparaat. Een afschakeling steeds weer resetten zonder de oorzaak te vinden, verstopt het probleem alleen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'unbalance',
          title: 'Spanningsonbalans',
          teach: [
            'Spanningsonbalans (voltage unbalance) is een verschil tussen de drie fasespanningen. Een kleine spanningsonbalans geeft een veel grotere stroomonbalans, vaak genoemd: 6 tot 10 keer, en extra opwarming van ruwweg 2 × (onbalans in %)² procent, een vuistregel van NEMA: 3% onbalans, zo’n 18% meer opwarming.\n\nBoven 1% adviseert NEMA de motor lager te belasten. Eén fase kwijtraken is erger: de motor kan op twee fasen doordraaien en oververhit raken. Elektronische relais en thermistors, temperatuursensoren in de wikkeling, vangen op wat een simpel relais mist.',
          ],
          ask: ['r0'],
        },
        {
          id: 'megger',
          title: 'De isolatieweerstand meten',
          teach: [
            'Bij de isolatieweerstandsmeting (insulation resistance test) meet je de weerstand van de wikkeling naar het motorhuis met een gelijkspanning, meestal 500 V voor motoren onder 1 kV (IEEE 43). De meter heet vaak gewoon een megger. IEEE 43 adviseert minstens 5 MΩ voor de meeste moderne laagspanningswikkelingen.\n\nDe polarisatie-index (polarization index), de waarde na 10 minuten gedeeld door die na 1 minuut, hoort bij moderne isolatie 2 of meer te zijn. Een dalende trend zegt meer dan één waarde; een vochtige motor na maanden in het magazijn meet laag.',
          ],
          example: {
            kind: 'faded',
            text: 'Een transportbandmotor van 45 kW schakelt zo’n twee keer per week af. Het thermisch relais staat op 80 A; het typeplaatje zegt 81 A. Gemeten bij vollast: fasespanningen 400, 396 en 389 V, een spanningsonbalans van zo’n 1,5%; fasestromen 78, 84 en 71 A, een stroomonbalans van zo’n 8,6%. Isolatieweerstand 1.000 MΩ, polarisatie-index 2,6.',
            ask: 'Waar zoek je de oorzaak van de afschakelingen, en wat is in orde?',
            reveal: 'De stroomonbalans is bijna zes keer de spanningsonbalans. De fase van 84 A zit uur na uur 5% boven de instelling van 80 A, en onbalans verwarmt de wikkeling meer dan de stromen doen vermoeden; veel elektronische relais schakelen ook af op stroomonbalans zelf. Dat verklaart de afschakelingen.\n\nRelaisinstelling en isolatie zijn in orde; zoek een losse klem of een slecht contact op de lage fase, en kijk dan stroomopwaarts naar de voeding.',
          },
          ask: ['r2'],
        },
        {
          id: 'starts',
          title: 'Starts en afschakelingen',
          teach: [
            'Starts verwarmen een motor: bij direct inschakelen trekt hij 6 tot 8 keer de nominale stroom, dus elke start telt als minuten vollast. De fabrikant geeft een maximum aantal starts per uur.\n\nOp een frequentieregelaar bij laag toerental en vol koppel koelt de eigen ventilator van de motor, op de as, veel minder; niveau 4 van het onderwerp aandrijvingen laat de oplossing zien. Een scherpe vraag na elke afschakeling: wat schakelde af, hoe vaak, en is de oorzaak gevonden voor de reset?',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat elektriciens zeggen: “Meggeren is goed, het relais staat goed. Eén fase zit zes volt lager en de stroom is alle kanten op. Check de klemmen.”',
      recall: [
        {
          q: 'Een motor trekt in de drie fasen duidelijk verschillende stromen, terwijl het relais op de stroom van het typeplaatje staat. Wat is de eerste stap?',
          options: ['De motor een maat zwaarder kiezen zodat hij minder warm wordt', 'Het thermisch relais een uitschakelklasse hoger instellen', 'De lagers smeren en de motor daarna opnieuw starten', 'De drie fasespanningen meten: een kleine onbalans daar geeft veel meer stroomonbalans'],
          answer: 'De drie fasespanningen meten: een kleine onbalans daar geeft veel meer stroomonbalans',
          why: 'Een kleine spanningsonbalans geeft een veel grotere stroomonbalans en extra opwarming. Zoek eerst of de onbalans in de voeding zit voordat je aan het relais komt.',
        },
        {
          q: 'Een thermisch relais staat ingesteld op uitschakelklasse 10. Wat zegt dat over het afschakelgedrag bij een zware overstroom?',
          options: ['Het schakelt af bij 10% boven de instelstroom', 'Het staat tot tien starts per uur toe', 'Het schakelt af na tien minuten op nominale stroom', 'Het schakelt binnen 10 s af bij 7,2 × instelstroom'],
          answer: 'Het schakelt binnen 10 s af bij 7,2 × instelstroom',
          why: 'De uitschakelklasse is de maximale afschakeltijd in seconden bij 7,2 keer de ingestelde stroom (IEC 60947-4-1).',
        },
        {
          q: 'Een motor die maanden in een vochtig magazijn stond, gaat worden ingebouwd. Wat moet er eerst gebeuren?',
          options: ['De isolatieweerstand meten met een megger', 'Hem een uur op vollast laten draaien om te drogen', 'Zijn thermisch relais zo’n 20% hoger zetten', 'De lagers smeren en hem meteen starten'],
          answer: 'De isolatieweerstand meten met een megger',
          why: 'Vocht verlaagt de isolatieweerstand; een lage waarde betekent de wikkeling drogen voordat er spanning op komt.',
        },
        {
          q: 'Een motor schakelt af na de derde start binnen een uur. De fabrikant geeft een maximum aantal starts per uur. Wat doe je?',
          options: ['Het thermisch relais hoger zetten zodat hij niet meer afschakelt', 'Het aantal starts per uur terugbrengen: elke start telt als minuten vollast', 'De isolatieweerstand verhogen met een hogere meetspanning', 'De motor een klasse hoger beveiligen en de afschakeling laten'],
          answer: 'Het aantal starts per uur terugbrengen: elke start telt als minuten vollast',
          why: 'Starts verwarmen een motor: bij direct inschakelen trekt hij 6 tot 8 keer de nominale stroom. Een hoger relais verstopt het probleem alleen.',
        },
        {
          q: 'Een motorbeheerder zoekt de oorzaak van terugkerende motorstoringen in de fabriek. Welke oorzaken zijn gangbaar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een te lage netfrequentie op de motor', 'Slechte smering van de lagers', 'Een te dikke voedingskabel naar de motor', 'Een slechte voedingsspanning', 'Te veel starts per uur'],
          answers: ['Slechte smering van de lagers', 'Een slechte voedingsspanning', 'Te veel starts per uur'],
          why: 'Storingen zitten vooral in lagers en wikkelingen. De oorzaken zijn warmte, vuil en water, uitlijnfouten, slechte smering, een slechte voeding en te veel starts.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen na een afschakeling van een motor op volgorde.',
          kind: 'order',
          items: ['Vaststellen wat afschakelde en hoe vaak', 'De spanningen, stromen en isolatie meten', 'De oorzaak vinden en wegnemen', 'Pas daarna het relais resetten'],
          why: 'Een afschakeling steeds resetten zonder de oorzaak te vinden, verstopt het probleem alleen.',
        },
      ],
      situation: {
        scene: 'Bij een papierfabriek is een pompmotor van 132 kW deze maand vier keer afgeschakeld. Elke keer reset de nachtploeg het thermisch relais en start opnieuw. De onderhoudsmanager wil het relais nu 15% hoger zetten “om die onterechte afschakelingen te stoppen”.',
        ask: 'Wat vraag je?',
        model: 'Wat schakelde er precies elke keer af, overbelasting of iets anders, en bij welke stroom? De instelling verhogen haalt de beveiliging weg, niet de oorzaak. Kunnen we een week de drie fasestromen en -spanningen loggen, om onbalans en belasting te checken? Is de taak van de pomp veranderd, zodat de motor nu echt harder werkt? En wanneer is de isolatie voor het laatst gemeten? Tot we het weten, doet de afschakeling gewoon haar werk.',
        rubric: [
          'Verzet zich tegen een hogere instelling en vraagt wat afschakelde en bij welke stroom',
          'Stelt voor fasestromen en -spanningen te loggen voor onbalans en belasting',
          'Checkt procesveranderingen en de staat van de isolatie',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit waarom je een afgeschakelde motor niet steeds reset, en wat je in plaats daarvan checkt.',
      terms: [
        { term: 'Thermisch relais', def: 'Een apparaat, ingesteld op de nominale stroom van het typeplaatje, dat de motor afschakelt bij te veel stroom gedurende te lange tijd.' },
        { term: 'Uitschakelklasse', def: 'De langste tijd die een thermisch relais nodig heeft om af te schakelen bij 7,2 keer de ingestelde stroom: klasse 10 is 10 seconden.' },
        { term: 'Spanningsonbalans', def: 'De grootste afwijking van een fasespanning van het gemiddelde van de drie, als percentage van dat gemiddelde.' },
        { term: 'Isolatieweerstandsmeting', def: 'Een meting met gelijkspanning van de weerstand tussen een wikkeling en het motorhuis, meestal op 500 V bij laagspanningsmotoren.' },
        { term: 'Polarisatie-index', def: 'De isolatiewaarde na 10 minuten gedeeld door die na 1 minuut; 2 of meer bij moderne isolatie.' },
      ],
    },
    {
      id: 'eng.power.motorpolicy',
      gist: 'Bij een motor die veel draait domineert energie de levensduurkosten; beslis repareren of vervangen vooraf, op basis van een motorenbestand.',
      title: 'Een beleid voor repareren of vervangen',
      pre: [
        {
          q: 'Een motor draait 15 jaar lang het grootste deel van het jaar. Welke kostenpost is over zijn leven meestal het grootst?',
          options: ['Het stroomverbruik', 'Zijn aanschafprijs', 'Reparaties en herwikkelen', 'Installatie en bekabeling'],
          answer: 'Het stroomverbruik',
          why: 'Bij een motor die de meeste uren draait, wordt energie vaak op 90% of meer van de levensduurkosten geschat.',
        },
      ],
      parts: [
        {
          id: 'lcc',
          title: 'Levensduurkosten',
          teach: [
            'Levensduurkosten (life-cycle cost) zijn alle kosten van een asset over zijn leven (Betrouwbaarheid en assetstrategie laat zien hoe je ze verdisconteert). Bij een motor die het grootste deel van het jaar draait, domineert energie: vaak genoemd 90% of meer.\n\nEen motor van 75 kW op vollast, 95% rendement, 6.000 uur per jaar neemt zo’n 474.000 kWh op, ruwweg €71.000 per jaar bij €0,15. De motor zelf kost een paar duizend euro.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inventory',
          title: 'Het motorenbestand',
          teach: [
            'Een motorenbestand (motor inventory) is de lijst van de motoren in de fabriek, zeg alle boven 7,5 kW: vermogen, IE-klasse, uren, gemeten belasting, kritikaliteit, leeftijd en reparatiegeschiedenis. Sorteer op kWh per jaar en de paar motoren die ertoe doen, springen eruit.\n\nZonder dat bestand wordt elke storing op vrijdagnacht in haast beslist, en het antwoord is wat op de plank ligt of het snelst te repareren is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'policy',
          title: 'Repareren of vervangen',
          teach: [
            'Een beleid voor repareren of vervangen (repair-or-replace policy) beslist vooraf. Een gangbaar voorbeeld: kleine motoren altijd vervangen, door IE3 of IE4; grotere herwikkelen als de reparatie ruim onder de prijs van een nieuwe motor blijft, een grens die vaak rond de helft ligt, en het energieverlies klein is; anders vervangen, door IE4 waar de uren hoog zijn.\n\nHet beleid legt ook vast wie beslist, en welke motoren eerst een energiecheck krijgen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een ventilatormotor van 90 kW is doorgebrand. Hij draait 7.000 uur per jaar op 75 kW asbelasting. Herwikkelen kost €4.500 en het bedrijf verwacht daarna 94,2% rendement: de motor neemt dan zo’n 79,6 kW op. Een nieuwe IE4-motor kost €9.000 en haalt 96,1%, het IE4-minimum voor zijn grootte: hij neemt zo’n 78,0 kW op. Dat scheelt zo’n 11.000 kWh en ruwweg €1.650 per jaar bij €0,15 per kWh.',
            ask: 'Is de terugverdientijd van de extra €4.500 aanvaardbaar, en wat doe je met de oude motor?',
            reveal: 'De extra €4.500 is in zo’n 2,7 jaar terugverdiend, voor een motor die 15 jaar of langer draait. Vervangen dus, en de oude motor herwikkeld als reserve houden als hij kritiek is.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'rewind',
          title: 'Herwikkelen',
          teach: [
            'Herwikkelen is de verbrande wikkeling van een motor vervangen door nieuw koper. Volgens goede praktijk gedaan, met IEC 60034-23 en de bevindingen van EASA/AEMT, blijft het rendement dicht bij het origineel. Slechte praktijk, zoals de oude wikkeling uitbranden op een ongecontroleerd hoge temperatuur, kan het blikpakket (core) beschadigen en een procentpunt rendement of meer kosten.\n\nKies dus een herwikkelbedrijf dat het blikpakket test en de verliezen voor en na rapporteert.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'Standaardiseren en reserves',
          teach: [
            'Standaardiseer maten en bevestigingen zodat één reservemotor er meerdere dekt, en houd reserves voor de kritieke; hoeveel is een voorraadvraag voor Betrouwbaarheid en assetstrategie. Grote motoren kunnen weken of maanden levertijd hebben.\n\nExperts waarschuwen dat inkoop vaak alleen op prijs koopt, en dat een goed beleid sterft zonder eigenaar. Een scherpe vraag: “Als vannacht een motor van 90 kW doorbrandt, wie beslist dan over herwikkelen of vervangen, en volgens welke regel?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Herwikkelen is de halve prijs, maar het is een negentig die het hele jaar draait. De IE4 verdient het verschil in minder dan drie jaar terug. Vervangen, en schrijf de regel op zodat we er volgende keer niet over discussiëren.”',
      recall: [
        {
          q: 'Alle vier motoren zijn net kapotgegaan. Welke verdient als eerste een IE4-vervanger?',
          options: ['Een motor van 4 kW die 1.000 uur per jaar draait', 'Een motor van 110 kW die 6.500 uur per jaar draait', 'Een reservemotor van 90 kW die 200 uur per jaar draait', 'Een motor van 15 kW die 2.000 uur per jaar draait'],
          answer: 'Een motor van 110 kW die 6.500 uur per jaar draait',
          why: 'Besparingen schalen met de kWh: veel vermogen en veel uren. De reservemotor is groot maar draait bijna niet.',
        },
        {
          q: 'Een fabriek beslist elke motorstoring pas op het moment van de storing. Waarom is een motorenbestand met een beleid vooraf beter?',
          options: ['Omdat een doorgebrande motor in de meeste gevallen herwikkeld moet worden', 'Omdat de leverancier bij een storing korting geeft op een nieuwe motor', 'Omdat een herwikkelde motor een hoger rendement heeft dan een nieuwe', 'Omdat een storing op vrijdagnacht anders in haast wordt beslist, en dan wint wat op de plank ligt'],
          answer: 'Omdat een storing op vrijdagnacht anders in haast wordt beslist, en dan wint wat op de plank ligt',
          why: 'Zonder bestand en beleid wordt elke storing in haast beslist: het antwoord is wat op de plank ligt of het snelst te repareren is, niet wat over de levensduur het goedkoopst is.',
        },
        {
          q: 'Een herwikkelbedrijf biedt een goedkope reparatie: het verwijdert de oude wikkeling door die op hoge, ongecontroleerde temperatuur uit te branden. Waarom maak je je daar zorgen over?',
          options: ['De motor draait daarna de andere kant op', 'De motor verliest zijn IE-label en mag niet meer verkocht', 'Hitte kan het blikpakket en het rendement aantasten', 'Herwikkelen mag volgens de EU-regels niet meer'],
          answer: 'Hitte kan het blikpakket en het rendement aantasten',
          why: 'Een oververhit blikpakket krijgt hogere verliezen; de motor draait dan de rest van zijn leven minder zuinig.',
        },
        {
          q: 'Een grote ventilatormotor met veel draaiuren is doorgebrand en herwikkelen kost bijna de helft van een nieuwe IE4-motor. Wat weeg je volgens een goed beleid mee?',
          options: ['De reparatieprijs, want die ligt onder de prijs van een nieuwe motor', 'Wat het energieverlies na herwikkelen kost tegenover een nieuwe motor bij zoveel draaiuren', 'Welke leverancier de motor het eerst kan leveren, wat het verbruik ook is', 'Het merk van de oude motor, want een ander merk past niet op de fundering'],
          answer: 'Wat het energieverlies na herwikkelen kost tegenover een nieuwe motor bij zoveel draaiuren',
          why: 'Herwikkelen is alleen goedkoop als de reparatie ruim onder de nieuwprijs blijft én het energieverlies klein is. Bij veel draaiuren verdient de zuinigere motor zichzelf vaak terug.',
        },
        {
          q: 'Een fabriek wil minder lang stilstaan bij een motorstoring. Welke maatregelen helpen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Maten en bevestigingen standaardiseren zodat één reservemotor er meerdere dekt', 'De reserves voor kritieke motoren verkopen om voorraadkosten te besparen', 'Reserves aanhouden voor de kritieke motoren', 'Bij inkoop vooral op de laagste prijs sturen', 'Rekening houden met levertijden van weken of maanden bij grote motoren'],
          answers: ['Maten en bevestigingen standaardiseren zodat één reservemotor er meerdere dekt', 'Reserves aanhouden voor de kritieke motoren', 'Rekening houden met levertijden van weken of maanden bij grote motoren'],
          why: 'Standaardiseren, reserves voor de kritieke motoren en oog voor levertijden verkorten de stilstand. Alleen op prijs inkopen en reserves verkopen doen het tegendeel.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Levensduurkosten', 'Alle kosten over het leven; bij motoren domineert energie'],
            ['Motorenbestand', 'Lijst met vermogen, uren, belasting en kritikaliteit'],
            ['Herwikkelen', 'De wikkeling vervangen door nieuw koper'],
            ['Beleid repareren of vervangen', 'Een beslisregel die vooraf is vastgelegd'],
          ],
          why: 'Het bestand laat zien welke motoren ertoe doen, het beleid beslist vooraf, en herwikkelen is een van de keuzes.',
        },
      ],
      situation: {
        scene: 'Bij een cementfabriek herwikkelt het onderhoudsteam elke kapotte motor, hoe groot ook, omdat “herwikkelen goedkoper is”. Sommige motoren zijn vier of vijf keer herwikkeld. Niemand weet hoeveel motoren de fabriek heeft.',
        ask: 'Wat stel je voor?',
        model: 'Eerst een motorenbestand van de grotere motoren: vermogen, uren, belasting, IE-klasse en herwikkelgeschiedenis, gesorteerd op kWh. Dan samen met inkoop een geschreven beleid: onder een bepaalde maat altijd vervangen door IE3 of IE4; daarboven herwikkelen vergelijken met een nieuwe IE4 op de energie over de komende jaren, niet alleen op de reparatieprijs. Alleen herwikkelen bij bedrijven die het blikpakket testen. En standaardreserves voor de kritieke motoren.',
        rubric: [
          'Begint met een motorenbestand gesorteerd op energieverbruik',
          'Stelt een geschreven regel voor die energiekosten vergelijkt, niet alleen de reparatieprijs',
          'Regelt de kwaliteit van herwikkelen en reserves voor kritieke motoren',
        ],
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit waarom de goedkoopste reparatie vaak de duurste motor oplevert.',
      terms: [
        { term: 'Levensduurkosten', def: 'Alle kosten van een asset over zijn leven: aanschaf, energie, bediening, onderhoud, stilstand en afvoer. Kort: LCC.' },
        { term: 'Motorenbestand', def: 'De lijst van de motoren in een fabriek met vermogen, IE-klasse, uren, belasting, kritikaliteit en reparatiegeschiedenis.' },
        { term: 'Beleid voor repareren of vervangen', def: 'Een vooraf geschreven regel die bepaalt of een kapotte motor herwikkeld of vervangen wordt, en waardoor.' },
        { term: 'Herwikkelen', def: 'De verbrande wikkeling van een motor vervangen door nieuw koper; goed gedaan blijft het rendement dicht bij het origineel.' },
      ],
    },
    // Onderwerp: Aanlopen en aandrijvingen
    {
      id: 'eng.power.drives',
      gist: 'Kies de aandrijving naar de taak: direct inschakelen, softstarter, frequentieregelaar of servo; een softstarter beperkt de aanloopstroom maar geeft minder aanloopkoppel.',
      film: 'eng.power.drives',
      title: 'Motoren aanlopen en regelen',
      pre: [
        {
          q: 'Een motor wordt direct op het net geschakeld. Welke stroom trekt hij in de eerste momenten van het aanlopen?',
          options: ['Eerst ruim onder zijn nominale stroom', 'Vanaf het begin ongeveer zijn nominale stroom', 'Ongeveer 100 keer zijn nominale stroom', 'Ongeveer 6 tot 8 keer zijn nominale stroom'],
          answer: 'Ongeveer 6 tot 8 keer zijn nominale stroom',
          why: 'Een stilstaande rotor gedraagt zich bijna als een kortgesloten transformator, tot hij op toeren komt.',
        },
      ],
      parts: [
        {
          id: 'dol',
          title: 'Direct inschakelen',
          teach: [
            'Direct inschakelen (DOL): een magneetschakelaar, een elektrisch bediende zware schakelaar, zet de motor meteen op het net. Simpel en goedkoop, maar de aanloopstroom is 6 tot 8 keer de nominale stroom, de stroom op het typeplaatje, en het volle koppel klapt als een ruk op de mechaniek.\n\nPrima voor kleine motoren. Bij grote kan het de spanning in de fabriek laten dippen en snaren, koppelingen en tandwielkasten slijten.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'soft',
          title: 'Softstarter en ster-driehoek',
          teach: [
            'Een softstarter laat de motorspanning in een paar seconden oplopen; dat beperkt de inschakelstroom (inrush current), de stroompiek bij het inschakelen, en de ruk. Het toerental tijdens bedrijf verandert er niet door, en hij geeft minder aanloopkoppel, dus een machine die zwaar belast moet starten kan blijven hangen.\n\nEen ster-driehoekschakeling is de oudere, goedkopere manier: de motor start met zijn wikkelingen in ster, met zo’n een derde van de stroom en het koppel van direct inschakelen, en schakelt dan om naar driehoek. Geschikt voor motoren die zonder veel belasting starten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'vfd',
          title: 'De frequentieregelaar',
          teach: [
            'Een frequentieregelaar (VFD, ook omvormer) verandert de frequentie en daarmee het toerental, traploos. Hij laat de motor ook rustig aanlopen, met vol koppel vanaf een laag toerental en de stroom rond nominaal.\n\nToepassingen: pomp- en ventilatortoerental afstemmen op de vraag, bandsnelheid, procesregeling. Bij een centrifugaalpomp (het gangbare type met een draaiende waaier) of ventilator daalt het vermogen met ruwweg de derde macht van het toerental (de affiniteitswetten, affinity laws): op 80% toerental zo’n half vermogen, al valt de echte besparing lager uit.',
          ],
          example: {
            kind: 'worked',
            text: 'De motor van 90 kW van een breker (crusher), een machine die steen of schroot vergruist, wordt direct ingeschakeld. Zijn nominale stroom is zo’n 160 A bij 400 V, dus bij de start trekt hij een paar seconden ruwweg 1.000 tot 1.300 A. Elke start laat de spanning in de fabriek dippen: lampen knipperen en twee frequentieregelaars elders vallen uit op onderspanning.\n\nEen softstarter zou de aanloopstroom terugbrengen naar zo’n 3 à 4 keer nominaal, maar de breker moet vaak vol materiaal starten, en met het lagere koppel van een softstarter kan hij blijven hangen. Een frequentieregelaar houdt de stroom rond nominaal en geeft vol koppel vanuit stilstand. Hier past het duurdere apparaat.',
          },
          ask: ['r1'],
        },
        {
          id: 'side',
          title: 'Bijwerkingen van regelaars',
          teach: [
            'Een frequentieregelaar heeft bijwerkingen. Zijn elektronica trekt stroom in pulsen, en dat zet harmonischen (harmonics), vervormde golven, op de voeding van de fabriek. Het snelle schakelen geeft elektrische storing en kan stroom door de motorlagers jagen, die er putjes van krijgen.\n\nAfgeschermde kabels, filters en goede aarding vangen dat op, als ze in het ontwerp zitten. Een veelgemaakte fout: een regelaar die het hele jaar op 50 Hz, vol toeren, staat, en dus alleen een paar procent verlies toevoegt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'servo',
          title: 'Servo en de juiste keuze',
          teach: [
            'Een servoregelaar stuurt positie en snelheid precies aan, met een encoder, een sensor op de motoras, die vele keren per seconde de werkelijke positie terugmeldt: robots, pick-and-place, op lengte knippen, verpakkingsmachines. Het gaat om nauwkeurige beweging, niet om energiebesparing.\n\nVraag wat de aandrijving moet doen: alleen aanlopen, op wisselende snelheid draaien, of tot op een tiende millimeter positioneren. Dat antwoord kiest tussen direct inschakelen, softstarter, frequentieregelaar of servo.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke keer dat die breker direct inschakelt, dipt de hele hal. Een softstarter trekt hem vol niet, daar moet een regelaar op.”',
      recall: [
        {
          q: 'Een motor heeft een nominale stroom van 50 A. Bij direct inschakelen trekt hij bij de start 7 keer zijn nominale stroom. Wat is de aanloopstroom, in A?',
          number: 350,
          tolerance: 1,
          unit: 'A',
          hint: 'Vermenigvuldig de nominale stroom met de aanloopfactor.',
          why: '7 × 50 A = 350 A.',
        },
        {
          q: 'Met welk apparaat kun je een motor continu op een ander toerental laten draaien?',
          options: ['Een magneetschakelaar met thermisch relais', 'Een softstarter met een lange aanloop', 'Een frequentieregelaar', 'Een ster-driehoekschakeling met tijdrelais'],
          answer: 'Een frequentieregelaar',
          why: 'Alleen een frequentieregelaar verandert de voedingsfrequentie, en die bepaalt het toerental.',
        },
        {
          q: 'Een verpakkingsmachine moet een product vele keren per minuut op een exacte positie stoppen, tot op een tiende millimeter. Welke aandrijving past?',
          options: ['Een direct ingeschakelde motor met rem', 'Een softstarter met een stopramp', 'Een servo met positieterugmelding', 'Een ster-driehoekschakeling met tijdrelais'],
          answer: 'Een servo met positieterugmelding',
          why: 'Een servo regelt met een encoder de positie precies; de andere regelen de positie helemaal niet.',
        },
        {
          q: 'Een grote ventilator draait altijd op vol toerental. Als hij direct ingeschakeld wordt, dipt de spanning in de fabriek. Welk apparaat lost die dip het eenvoudigst en goedkoopst op?',
          options: ['Een softstarter', 'Een servoregelaar', 'Een grotere magneetschakelaar', 'Een grotere motor'],
          answer: 'Een softstarter',
          why: 'Een ventilator start met weinig belasting en heeft geen toerenregeling nodig, dus een softstarter beperkt de aanloopstroom tegen lage kosten.',
        },
        {
          q: 'Welke bijwerkingen kan een frequentieregelaar hebben? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij verhoogt de aanloopstroom tot 6 à 8 keer de nominale stroom', 'Zijn elektronica trekt stroom in pulsen en zet harmonischen op de voeding', 'Snel schakelen kan stroom door de motorlagers jagen, die er putjes van krijgen', 'Met een regelaar zijn afgeschermde kabels en filters niet meer nodig', 'Hij bespaart ook bij constant koppel evenveel als bij een ventilator'],
          answers: ['Zijn elektronica trekt stroom in pulsen en zet harmonischen op de voeding', 'Snel schakelen kan stroom door de motorlagers jagen, die er putjes van krijgen'],
          why: 'Een regelaar houdt de aanloopstroom juist rond nominaal. De bijwerkingen zijn harmonischen, elektrische storing en lagerstromen, en die vang je op met kabels, filters en aarding.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke startmethode aan wat typisch voor haar is.',
          kind: 'match',
          pairs: [
            ['Direct inschakelen', 'Simpel en goedkoop, maar 6 à 8 keer de nominale stroom'],
            ['Softstarter', 'Spanning loopt op, met minder aanloopkoppel'],
            ['Frequentieregelaar', 'Traploos toerental en vol koppel vanaf laag toerental'],
            ['Servo', 'Precieze positie met een encoder'],
          ],
          why: 'De vraag wat de aandrijving moet doen kiest de methode: alleen aanlopen, op wisselende snelheid draaien of nauwkeurig positioneren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsklant. Een machinebouwer stelt voor frequentieregelaars te zetten op alle 25 transportbandmotoren van een nieuwe lijn, “voor de flexibiliteit”, voor €40.000 extra op de offerte.',
        ask: 'Wat vraag je?',
        model: 'Welke banden moeten tijdens bedrijf echt van snelheid veranderen, bijvoorbeeld om de lijn te balanceren of voor verschillende producten, en welke draaien op één vaste snelheid? Voor de vaste kan direct inschakelen of een softstarter volstaan. Wat doen de harmonischen van 25 regelaars met onze voeding, en wie onderhoudt ze? Kan de offerte de regelaars per band als optie laten zien?',
        rubric: [
          'Vraagt welke banden echt een variabele snelheid nodig hebben',
          'Stelt eenvoudiger aanlopen voor bij banden met vaste snelheid',
          'Noemt bijwerkingen en onderhoud, en vraagt om een uitgesplitste optie',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen een softstarter, een frequentieregelaar en een servoregelaar.',
      terms: [
        { term: 'Direct inschakelen (DOL)', def: 'Een motor meteen op het net zetten; 6 tot 8 keer de nominale stroom bij de start.' },
        { term: 'Magneetschakelaar', def: 'Een elektrisch bediende zware schakelaar die een motor op de voeding zet.' },
        { term: 'Softstarter', def: 'Laat de spanning oplopen om aanloopstroom en ruk te beperken; verandert het toerental niet.' },
        { term: 'Ster-driehoekschakeling', def: 'Start een motor in ster met zo’n een derde van de stroom en het koppel van direct inschakelen, en schakelt dan naar driehoek.' },
        { term: 'Frequentieregelaar', def: 'Regelt het toerental van een motor door de frequentie van de voeding te veranderen; ook wel VFD of omvormer.' },
        { term: 'Servoregelaar', def: 'Een aandrijving met positieterugmelding via een encoder, die positie en snelheid precies regelt.' },
      ],
    },
    {
      id: 'eng.power.vfd',
      gist: 'Een frequentieregelaar bespaart bij een centrifugaalpomp of ventilator, waar het vermogen met ruwweg de derde macht van het toerental daalt, maar nauwelijks bij constant koppel.',
      title: 'Frequentieregelaars en energie: waar ze besparen',
      pre: [
        {
          q: 'Een frequentieregelaar brengt een ventilator van vol toerental naar 80% toerental. Welk deel van zijn vermogen op vol toerental heeft hij volgens de affiniteitswetten nu ruwweg nodig?',
          options: ['80%', '64%', '40%', '51%'],
          answer: '51%',
          why: 'Het vermogen schaalt met de derde macht van het toerental: 0,8 × 0,8 × 0,8 = 0,51.',
        },
      ],
      parts: [
        {
          id: 'loadtype',
          title: 'Kwadratisch of constant koppel',
          teach: [
            'Of een frequentieregelaar energie bespaart, hangt af van de belasting. Een belasting met kwadratisch koppel (variable torque load), een centrifugaalpomp of ventilator, vraagt bij laag toerental veel minder koppel, dus het vermogen daalt steil met het toerental.\n\nEen belasting met constant koppel (constant torque load), een transportband, een verdringerpomp, een menger of een schroefcompressor, vraagt bij elk toerental ongeveer hetzelfde koppel; het vermogen daalt alleen evenredig met het toerental. Langzamer draaien bespaart weinig, tenzij het werk zelf kleiner wordt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'affinity',
          title: 'De affiniteitswetten',
          teach: [
            'Voor een centrifugaalpomp of ventilator zeggen de affiniteitswetten: het debiet schaalt met het toerental, de opvoerhoogte met het toerental in het kwadraat, en het vermogen met het toerental tot de derde. Op 80% toerental krijg je 80% debiet, 64% opvoerhoogte en zo’n 51% vermogen.\n\nOpvoerhoogte (head) is de druk die de pomp maakt, uitgedrukt in meters vloeistof. Pompen die vloeistof moeten optillen of tegen een vaste druk in moeten, besparen minder; Pompen, stroming en warmte legt die statische opvoerhoogte uit en laat de pompkrommen zien.',
          ],
          ask: ['r0'],
        },
        {
          id: 'throttle',
          title: 'Smoren of regelen',
          teach: [
            'Het alternatief voor een frequentieregelaar is smoren: een afsluiter dichtknijpen, of een klep bij een ventilator, om het debiet te verlagen terwijl de motor op vol toerental blijft. De afsluiter verstookt de extra opvoerhoogte als verlies.\n\nVoor een besparingsschatting heb je een belastingprofiel nodig: hoeveel uur per jaar op welk debiet. Reken zo’n 3% verlies in de regelaar, en bedenk dat de derdemachtswet optimistisch is: bij laag toerental zakken ook de rendementen van motor en pomp.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ventilatieventilator trekt 45 kW bij vol debiet. Hij draait 3.000 uur per jaar op vol debiet en 3.000 uur op 70% debiet, ingesteld met een klep. Met de klep neemt hij op 70% nog zo’n 85% van het volle vermogen op: zo’n 38 kW. Met een frequentieregelaar zou hij daar zo’n 16 kW opnemen, inclusief regelaarverlies. Dat scheelt zo’n 67.000 kWh per jaar.\n\nOp vol debiet voegt de regelaar 3% verlies toe: zo’n 4.000 kWh. Netto is de besparing zo’n 63.000 kWh, ruwweg €9.450 per jaar bij €0,15. Een regelaar van €12.000 verdient zich terug in zo’n 1,3 jaar.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'constant',
          title: 'Constant koppel: andere winst',
          teach: [
            'Bij een belasting met constant koppel verdient een frequentieregelaar zijn plek op een andere manier: rustig aanlopen, snelheid afgestemd op de lijn, minder mechanische slijtage, minder vastlopers. Dat is echte winst, maar geen energie.\n\nBij perslucht volgt een toerengeregelde compressor de vraag in plaats van in nullast te draaien; niveau 3 van het onderwerp perslucht en hydrauliek behandelt dat. Experts discussiëren over het minimumtoerental: te hoog ingesteld bespaart de regelaar bijna niets; te laag kan een pomp ophouden met leveren.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mistakes',
          title: 'De bekende fouten',
          teach: [
            'De bekende fouten: een regelaar die het hele jaar op 50 Hz staat; een bypass die bij een storing is ingeschakeld en nooit teruggezet; een drukinstelling die “voor de zekerheid” hoog staat; en de oude smoorklep die nog half dicht voor de pomp zit.\n\nDe terugverdientijd bij een ventilator of pomp met wisselend debiet wordt vaak op een paar jaar of minder geschat, maar alleen met een gemeten belastingprofiel. Een scherpe vraag: “Laat me de toerentrend van een normale week zien.”',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Die ventilator hangt de halve dag op een klep. Zet er een regelaar op en haal die klep eruit. Op de transportband bespaar je er niks mee.”',
      recall: [
        {
          q: 'Een ventilator gaat van vol toerental naar 60% toerental. Wat gebeurt er ongeveer met zijn vermogen volgens de affiniteitswetten?',
          options: ['Het daalt tot 60%, evenredig met het toerental', 'Het daalt tot ongeveer 36%, met het kwadraat van het toerental', 'Het daalt tot ongeveer 22%, met de derde macht van het toerental', 'Het blijft gelijk, het debiet daalt wel'],
          answer: 'Het daalt tot ongeveer 22%, met de derde macht van het toerental',
          why: 'Het vermogen van een ventilator daalt met de derde macht van het toerental: bij 60% toerental blijft ruim een vijfde over.',
        },
        {
          q: 'Bij welke machine bespaart een frequentieregelaar meestal de meeste energie?',
          options: ['Een transportband die continu vol belast draait', 'Een verdringerpomp die vast doseert', 'Een ventilator met een wisselende luchtvraag', 'Een menger die op één vast toerental draait'],
          answer: 'Een ventilator met een wisselende luchtvraag',
          why: 'Een ventilator is een kwadratische belasting: het vermogen daalt met de derde macht van het toerental, en een wisselende vraag betekent uren op laag toerental.',
        },
        {
          q: 'Twee jaar geleden kreeg een pomp een frequentieregelaar, maar de energierekening veranderde niet. Wat check je eerst?',
          options: ['Of hij de hele tijd op 50 Hz draait', 'Of de motor de goede IE-klasse heeft', 'Of de waaier van de pomp versleten is', 'Of de kabel naar de regelaar afgeschermd is'],
          answer: 'Of hij de hele tijd op 50 Hz draait',
          why: 'Een regelaar op vol toerental bespaart niets en voegt zijn eigen verlies toe; de toerentrend laat het in minuten zien.',
        },
        {
          q: 'Een ventilator draait de helft van het jaar op 70% debiet. Waarom neemt hij met een smoorklep veel meer vermogen op dan met een frequentieregelaar?',
          options: ['De klep houdt de motor op 50 Hz en verstookt de overtollige druk; de regelaar verlaagt het toerental', 'De klep verhoogt het koppel van de motor, waardoor die minder stroom trekt', 'Een frequentieregelaar heeft geen verliezen, een klep wel', 'De klep verlaagt het debiet én de leidingweerstand, de regelaar het debiet maar niet de weerstand'],
          answer: 'De klep houdt de motor op 50 Hz en verstookt de overtollige druk; de regelaar verlaagt het toerental',
          why: 'Smoren laat de motor op vol toerental draaien en verstookt de extra opvoerhoogte als verlies. Een regelaar verlaagt het toerental, en het vermogen daalt met de derde macht.',
        },
        {
          q: 'Welke van deze belastingen hebben een constant koppel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een centrifugaalpomp', 'Een transportband', 'Een verdringerpomp', 'Een ventilator', 'Een menger', 'Een schroefcompressor'],
          answers: ['Een transportband', 'Een verdringerpomp', 'Een menger', 'Een schroefcompressor'],
          why: 'Een transportband, verdringerpomp, menger en schroefcompressor vragen bij elk toerental ongeveer hetzelfde koppel. Een centrifugaalpomp en ventilator hebben een kwadratisch koppel.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een besparingsschatting voor een frequentieregelaar op volgorde.',
          kind: 'order',
          items: ['Het belastingprofiel meten: uren per debiet', 'Het vermogen per debiet bepalen, met klep en met regelaar', 'Het regelaarverlies van zo’n 3% meetellen', 'De terugverdientijd van de regelaar vaststellen'],
          why: 'Zonder gemeten belastingprofiel is een besparingsschatting een gok; het regelaarverlies en de terugverdientijd komen daarna.',
        },
      ],
      situation: {
        scene: 'Bij een chemische fabriek wil het energieteam frequentieregelaars op 30 motoren. De lijst is een mix van koelwaterpompen, afzuigventilatoren, transportbanden en twee schroefcompressoren. Het budget is genoeg voor tien.',
        ask: 'Hoe help je ze de tien te kiezen?',
        model: 'Begin bij de belastingen met kwadratisch koppel, pompen en ventilatoren, waarvan het debiet wisselt of die nu gesmoord worden: vraag de stand van afsluiters of kleppen en de draaiuren. Transportbanden besparen weinig energie met een regelaar. Check bij de compressoren of er al een toerengeregeld is en hoe vaak ze in nullast draaien. Rangschik dan op gemeten kWh-besparing en terugverdientijd, en kijk bij pompen hoeveel van de opvoerhoogte statisch is.',
        rubric: [
          'Scheidt kwadratische belastingen van belastingen met constant koppel',
          'Vraagt naar klepstanden, uren en een belastingprofiel',
          'Rangschikt op gemeten besparing en noemt de statische opvoerhoogte bij pompen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een frequentieregelaar veel bespaart op een ventilator en bijna niets op een transportband.',
      terms: [
        { term: 'Belasting met kwadratisch koppel', def: 'Een belasting zoals een centrifugaalpomp of ventilator waarvan het koppel daalt met het toerental, zodat het vermogen steil daalt als hij langzamer draait.' },
        { term: 'Belasting met constant koppel', def: 'Een belasting zoals een transportband of verdringerpomp die bij elk toerental ongeveer hetzelfde koppel vraagt.' },
        { term: 'Affiniteitswetten', def: 'Debiet schaalt met het toerental, opvoerhoogte met het kwadraat, vermogen met de derde macht.' },
        { term: 'Smoren', def: 'Een afsluiter dichtknijpen om het debiet te verlagen; de pomp blijft op vol toerental en de afsluiter verstookt de extra opvoerhoogte.' },
      ],
    },
    {
      id: 'eng.power.harmonics',
      gist: 'Gewone frequentieregelaars trekken stroom in pulsen en zetten harmonischen op het net; meet de spannings-THD op de hoofdverdeler voordat je filters koopt.',
      title: 'Harmonischen en andere bijwerkingen van regelaars',
      pre: [
        {
          q: 'Wat zijn harmonischen op een net van 50 Hz?',
          options: ['Korte spanningsdips als grote motoren starten', 'Stromen op hele veelvouden van 50 Hz', 'Een langzaam verloop van de netfrequentie', 'Energie die een regelaar terugstuurt naar het net'],
          answer: 'Stromen op hele veelvouden van 50 Hz',
          why: 'Harmonischen zijn componenten op 2, 3, 5, 7 … keer de grondfrequentie; samen vervormen ze de zuivere golf.',
        },
      ],
      parts: [
        {
          id: 'source',
          title: 'Waar harmonischen vandaan komen',
          teach: [
            'Een gewone frequentieregelaar begint met een zespulsgelijkrichter met diodes, die wisselspanning omzet in gelijkspanning. Die trekt stroom in korte pulsen in plaats van een gladde golf. Die stroom bevat harmonischen: de 5e op 250 Hz, de 7e op 350 Hz, dan de 11e en 13e.\n\nTHD (totale harmonische vervorming) vat ze samen in één getal: het harmonische deel als percentage van het 50 Hz-deel. Een zespulsregelaar met smoorspoel trekt meestal stroom met ruwweg 30 tot 45% THD; zonder smoorspoel veel meer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'effects',
          title: 'Wat ze op het net doen',
          teach: [
            'Harmonische stromen door de transformator vervormen de spanning voor iedereen die erop zit. Transformatoren en kabels worden warmer, gevoelige besturingen vallen uit, en condensatorbanken kunnen resoneren, zoals de les over de arbeidsfactor liet zien.\n\nSpanningsgrenzen: EN 61000-2-4 legt voor industriële netten (klasse 2) een compatibiliteitsniveau van 8% spannings-THD vast, en IEEE 519 staat bij 1 kV of lager ook 8% toe, met 5% voor één afzonderlijke harmonische.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ieee',
          title: 'IEEE 519 en de oplossingen',
          teach: [
            'IEEE 519 beoordeelt de fabriek op het point of common coupling: waar de fabriek het net van de netbeheerder raakt, niet bij elke regelaar. De stroomgrenzen hangen af van hoe sterk het net daar is; een zwakke aansluiting krijgt de strengste: 5% van de maximale afnamestroom van de fabriek.\n\nOplossingen, oplopend in prijs: een netsmoorspoel (line reactor) of DC-smoorspoel, een spoel die de stroom gladder maakt; 12- of 18-pulsgelijkrichters; passieve of actieve filters; en een active front end (AFE), een ingang van transistors, meestal onder zo’n 5% stroom-THD.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cable',
          title: 'Kabelpieken en lagerstromen',
          teach: [
            'Snel schakelen geeft nog twee problemen. Met lange motorkabels kunnen de spanningspieken op de motorklemmen bijna verdubbelen, en dat belast de wikkelisolatie.\n\nEn lagerstromen: stromen die via de motorlagers hun weg naar aarde vinden en over de smeerfilm vonken, tot de loopbanen een wasbordpatroon vertonen, fluting genoemd. Oplossingen: een geïsoleerd lager aan de niet-aandrijfzijde, een asaardingsring, symmetrische afgeschermde kabel en goede aarding, zoals IEC TS 60034-25 over motoren op regelaars beschrijft.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Meten voor je filters koopt',
          teach: [
            'Experts zeggen: meet voordat je filters koopt. Een netkwaliteitsanalyser (power quality analyser) een week op de hoofdverdeler laat de echte spannings-THD zien; harmonischen van veel regelaars doven elkaar deels uit, en filters op typeplaatjesvermogen zijn vaak te groot.\n\nDe gebruikelijke fout: project na project regelaars erbij, tot de spanningsvervorming over de grens gaat en iets ongerelateerds begint uit te vallen. Een scherpe vraag: “Wat is de spannings-THD op onze hoofdverdeler nu, en wat voegt de nieuwe lijn toe?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een fabriek heeft een transformator van 1.600 kVA die 900 kW aan zespulsregelaars voedt. Een week meten geeft 6,8% spannings-THD op de hoofdverdeler. Een nieuwe lijn voegt 600 kW aan regelaars toe; ruw geschat brengt dat de spannings-THD naar zo’n 11%, boven het compatibiliteitsniveau van 8%. De condensatorbank van 400 kvar is niet gesperd en heeft dit jaar twee keer doorgeslagen zekeringen gehad.',
            ask: 'Wat specificeer je voor de nieuwe lijn en voor de bank, en wat doe je na de start?',
            reveal: 'De echte vervorming hangt af van uitdoving en het net, dus dat vraagt een studie, maar de richting is duidelijk.\n\nSpecificeer regelaars met weinig harmonischen (AFE of een actief filter) voor de nieuwe lijn, vervang of sper de condensatorbank (smoorspoelen afgestemd onder de 5e harmonische), en meet opnieuw na de start.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat elektriciens zeggen: “We zitten nu al op zeven procent THD op de hoofdverdeler. Nog een lijn met zespulsregelaars en we gaan erover. Die moeten een active front end hebben.”',
      recall: [
        {
          q: 'Een zespulsregelaar met smoorspoel heeft een stroom-THD van zo’n 40%. Wat betekent dat voor de stroom die hij uit het net trekt?',
          options: ['De stroom is glad en bijna sinusvormig, want 40% is een laag getal', 'De harmonische stroom is ruwweg 40% van de stroom op 50 Hz: een gepulste golf', 'De regelaar verliest 40% van zijn opgenomen vermogen als warmte', 'De arbeidsfactor van de regelaar is 0,40, dus de stroom doet 40% nuttig werk'],
          answer: 'De harmonische stroom is ruwweg 40% van de stroom op 50 Hz: een gepulste golf',
          why: 'THD is het harmonische deel als percentage van de stroom op 50 Hz. Zo’n 40% betekent een sterk vervormde, gepulste stroom, zoals een zespulsgelijkrichter die trekt.',
        },
        {
          q: 'Een fabriek met veel regelaars wil weten of ze aan IEEE 519 voldoet. Waar moet de harmonische vervorming dan worden beoordeeld?',
          options: ['Op de ingangsklemmen van een afzonderlijke regelaar', 'Waar de fabriek op het net van de netbeheerder aansluit', 'Op de klemmen van een afzonderlijke motor', 'Binnen in de tussenkring van een regelaar'],
          answer: 'Waar de fabriek op het net van de netbeheerder aansluit',
          why: 'IEEE 519 legt grenzen op het point of common coupling, waar andere klanten er last van kunnen krijgen, niet bij een regelaar of motor.',
        },
        {
          q: 'Een condensatorbank in een fabriek met veel regelaars resoneert rond 250 Hz. Waarom is dat gevaarlijk?',
          options: ['Dat is de 5e harmonische van veel regelaars, dus de stromen in de bank schieten op', 'Dat is de netfrequentie, dus de bank trekt daar zijn volle vermogen', 'Bij 250 Hz is de arbeidsfactor van de regelaars het laagst', 'Dat is de schakelfrequentie van de regelaars, die de isolatie belast'],
          answer: 'Dat is de 5e harmonische van veel regelaars, dus de stromen in de bank schieten op',
          why: 'De 5e harmonische ligt op 5 × 50 = 250 Hz. Valt de resonantie van bank en transformator daar, dan gaan de stromen omhoog: zekeringen springen en condensatoren zwellen op.',
        },
        {
          q: 'De lagers van motoren op frequentieregelaars vertonen een wasbordpatroon (fluting). Welke oplossing pakt de oorzaak aan?',
          options: ['De lagers twee keer zo vaak smeren', 'De schakelfrequentie van de regelaar maximaal zetten', 'Een motor van één bouwgrootte groter nemen', 'Een geïsoleerd lager of aardingsring plaatsen'],
          answer: 'Een geïsoleerd lager of aardingsring plaatsen',
          why: 'Fluting komt van stroom door het lager; isolatie of een aardingsring geeft die stroom een andere weg.',
        },
        {
          q: 'Een fabriek wil de harmonischen onder controle houden. Welke stappen zijn verstandig voordat ze filters koopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een netkwaliteitsanalyser een week op de hoofdverdeler zetten', 'De spannings-THD op de hoofdverdeler vastleggen', 'Filters kopen op het typeplaatjesvermogen van de regelaars samen', 'Nagaan wat een nieuwe lijn aan harmonischen toevoegt', 'Een condensatorbank plaatsen om de THD te verlagen'],
          answers: ['Een netkwaliteitsanalyser een week op de hoofdverdeler zetten', 'De spannings-THD op de hoofdverdeler vastleggen', 'Nagaan wat een nieuwe lijn aan harmonischen toevoegt'],
          why: 'Eerst meten: harmonischen van veel regelaars doven elkaar deels uit, dus filters op typeplaatjesvermogen zijn vaak te groot. Een condensatorbank verlaagt de THD niet en kan juist resoneren.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['THD', 'Het harmonische deel als percentage van het 50 Hz-deel'],
            ['Point of common coupling', 'Waar de fabriek het net van de netbeheerder raakt'],
            ['Active front end', 'Een ingang van transistors met weinig harmonischen'],
            ['Fluting', 'Wasbordpatroon in de lagerloopbaan door lagerstroom'],
          ],
          why: 'Deze vier begrippen volgen de keten van oorzaak naar oplossing: de vervorming, waar ze wordt beoordeeld, de dure oplossing en een bijwerking in de motor.',
        },
      ],
      situation: {
        scene: 'Bij een vleesverwerker resetten PLC’s en weegschalen willekeurig sinds een nieuwe vrieslijn met twaalf regelaars draait. De machinebouwer zegt dat de regelaars aan hun CE-eisen voldoen en dat het probleem “het net van de fabriek” is.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we een week een netkwaliteitsanalyser op de hoofdverdeler en de voeding van de vrieslijn zetten, met en zonder draaiende lijn? Welke spannings-THD zien we tegenover het niveau van 8%, en welke harmonischen? Zijn de kabels van de regelaars afgeschermd en geaard zoals hun handleiding zegt, en is er een condensatorbank die kan resoneren? CE gaat over de regelaar alleen; de installatie delen we. Spreek dan de oplossing af, smoorspoel, filter of AFE, op basis van data.',
        rubric: [
          'Stelt voor spannings-THD en harmonischen te meten op de hoofdverdeler en de voeding',
          'Checkt de installatie: afgeschermde kabels, aarding, resonantie van een condensatorbank',
          'Scheidt de CE-conformiteit van de regelaar van de installatie en beslist op data',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat harmonischen zijn, waarom regelaars ze maken en waarom ze elders in de fabriek apparatuur kunnen verstoren.',
      terms: [
        { term: 'Harmonischen', def: 'Stromen of spanningen op hele veelvouden van 50 Hz, zoals 250 en 350 Hz, die de golf vervormen; regelaars zijn een hoofdbron.' },
        { term: 'THD', def: 'Totale harmonische vervorming: het harmonische deel van een stroom of spanning als percentage van het 50 Hz-deel.' },
        { term: 'Point of common coupling', def: 'Waar een fabriek op het net van de netbeheerder aansluit; IEEE 519 beoordeelt daar de vervorming. Kort: PCC.' },
        { term: 'Netsmoorspoel', def: 'Een spoel vóór een regelaar, of een DC-smoorspoel erin, die de stroom gladder maakt en harmonischen verlaagt.' },
        { term: 'Active front end', def: 'Een regelaaringang van transistors in plaats van diodes; trekt een bijna sinusvormige stroom en kan energie terugleveren. Kort: AFE.' },
        { term: 'Lagerstromen', def: 'Stromen van een regelaar die via de motorlagers naar aarde lopen en de loopbanen beschadigen.' },
      ],
    },
    {
      id: 'eng.power.drivesystem',
      gist: 'Specificeer een aandrijfsysteem op koppel en bedrijfsvorm, niet alleen op kW; denk ook aan terugstromende energie, STO (geen scheiding) en de EMC-categorie.',
      title: 'Een aandrijfsysteem specificeren',
      pre: [
        {
          q: 'Een transportbandmotor op een frequentieregelaar draait urenlang op 25% toerental en vol koppel. Hij raakt oververhit. Wat is de waarschijnlijkste oorzaak?',
          options: ['De regelaar geeft hem een te hoge spanning', 'Harmonischen verhitten de rotorstaven te veel', 'Zijn ventilator, op de as, koelt veel minder', 'Het thermisch relais staat veel te laag'],
          answer: 'Zijn ventilator, op de as, koelt veel minder',
          why: 'Een standaardmotor koelt zichzelf met een ventilator op zijn eigen as; bij laag toerental en volle stroom krijgt hij te weinig lucht.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'Normen en regelaarrendement',
          teach: [
            'IEC 61800 is de normreeks voor toerenregelbare aandrijvingen. Deel 9-2 geeft rendementsklassen voor de regelaar alleen, IE0 tot IE2, en IES-klassen voor motor en regelaar samen, IES0 tot IES2.\n\nDe EU-motorenverordening (EU) 2019/1781 eist sinds juli 2021 dat regelaars van 0,12 tot 1.000 kW aan IE2 voldoen. Vraag leveranciers naar de verliezen op de werkpunten die de machine echt ziet, niet alleen bij vollast.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sizing',
          title: 'Regelaar kiezen op koppel',
          teach: [
            'Kies een regelaar op koppel en bedrijfsvorm, niet alleen op kW. Wat voor belasting is het, hoeveel overbelasting moet hij aankunnen, vaak zo’n 110% gedurende een minuut bij normal duty en 150% bij heavy duty, over welk toerenbereik, en hoe lang op laag toerental?\n\nEen motor die lang op laag toerental en vol koppel draait, heeft een apart gevoede koelventilator nodig. Bij lange kabels of hoge spanningen specificeer je motorisolatie die geschikt is voor regelaars (IEC TS 60034-25 geeft richtlijnen) of een filter bij de regelaar.',
          ],
          ask: ['r2'],
        },
        {
          id: 'regen',
          title: 'Remmen en terugleveren',
          teach: [
            'Als de last de motor aandrijft, een takel die zakt of een zwaar vliegwiel dat afremt, stroomt de energie terug de regelaar in. Een remweerstand (braking resistor) maakt er warmte van. Een terugleverende regelaar (regenerative drive), meestal een active front end, voedt haar terug naar het fabrieksnet.\n\nTerugleveren loont waar vaak en veel wordt geremd: takels, kranen, testbanken, lange dalende transportbanden. Voor een ventilator die één keer per dag uitloopt, is een weerstand prima.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sto',
          title: 'STO is geen scheiding',
          teach: [
            'Safe torque off (STO, IEC 61800-5-2) schakelt het vermogen af dat koppel maakt, zodat de motor de machine niet kan aandrijven. Machinebouwers gebruiken het in veiligheidsfuncties volgens ISO 13849 of IEC 62061.\n\nSTO is geen scheiding: de regelaar blijft aangesloten en de condensatoren in zijn tussenkring blijven na het uitschakelen minutenlang geladen; het label geeft de wachttijd. Voor werk aan motor of regelaar vergrendel je nog steeds en stel je spanningsloosheid vast, zoals Veilig werken op de vloer en in het station onder NEN 3140 beschrijft.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'emc',
          title: 'EMC-categorie en reserves',
          teach: [
            'De EMC-categorie in IEC 61800-3 zegt waar een regelaar mag worden gebruikt: C1 in woningen, C2 in de industrie met professionele installatie, C3 op industriële netten, C4 voor grote speciale systemen. Een C3-regelaar op een voeding die met kantoren wordt gedeeld, kan problemen geven.\n\nVoor de fabriek: standaardiseer op een paar regelaartypes voor reserves en kennis, en bewaar parameterback-ups. Een scherpe vraag: “Als deze regelaar om drie uur ’s nachts stukgaat, wie heeft dan de parameters en een reserve?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een machinebouwer biedt een nieuwe palletiseercel aan met 12 regelaars. Allemaal gekozen voor heavy duty op 150%, ook drie ventilatoren. Een takel van 15 kW laat zo’n 40% van zijn 4.000 draaiuren lasten zakken, met remweerstanden: dat verstookt hooguit zo’n 24.000 kWh per jaar, ruwweg €3.600. STO wordt niet genoemd. Eén motor staat 120 m van zijn regelaar.',
            ask: 'Waar vraag je naar in de offerte?',
            reveal: 'Genoeg voor een offerte voor een terugleverende regelaar op de takel; in de praktijk is het minder door verliezen en deellast.\n\nVraag ook: normal duty voor de ventilatoren; hoe de veiligheidsfuncties STO gebruiken en welk niveau volgens ISO 13849 ze halen; een filter of regelaarbestendige isolatie voor de kabel van 120 m; de regelaartypes, reserves en parameterback-ups.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Heavy duty op een ventilator? Dat is gewoon een grotere regelaar voor niks. Steek dat geld in terugleveren op de takel en een uitgangsfilter op die lange kabel.”',
      recall: [
        {
          q: 'Een machinebouwer bouwt STO (safe torque off) in een veiligheidsfunctie van de regelaar. Wat doet STO met de regelaar?',
          options: ['Hij scheidt de motor zodat het werk kan beginnen', 'Hij remt de motor af met vol koppel', 'Hij ontlaadt de condensatoren in de tussenkring', 'Hij schakelt het vermogen af dat koppel maakt'],
          answer: 'Hij schakelt het vermogen af dat koppel maakt',
          why: 'STO laat de regelaar geen koppel meer maken; het is geen scheiding, en de regelaar blijft onder spanning.',
        },
        {
          q: 'Een takelmotor van 22 kW levert vaak en veel vermogen terug tijdens het zakken. Wat is de logische keuze voor die energie?',
          options: ['Een remweerstand die er warmte van maakt', 'Een terugleverende regelaar die de energie naar het fabrieksnet voert', 'Een grotere motor die het remmen overneemt', 'Een softstarter die de last dempt'],
          answer: 'Een terugleverende regelaar die de energie naar het fabrieksnet voert',
          why: 'Waar vaak en veel wordt geremd, zoals bij takels en kranen, loont terugleveren. Een remweerstand is prima voor een ventilator die één keer per dag uitloopt.',
        },
        {
          q: 'Een machinebouwer kiest elke regelaar voor heavy duty op 150%, ook die van de koelwaterpompen. Wat vraag je?',
          options: ['Of de pompen met normal duty toe kunnen', 'Of de regelaars ook op 60 Hz kunnen draaien', 'Of de pompmotoren IE5 kunnen worden', 'Of de kabels naar de regelaars dik genoeg zijn'],
          answer: 'Of de pompen met normal duty toe kunnen',
          why: 'Pompen starten licht en worden zelden overbelast, dus normal duty volstaat; heavy duty betekent een grotere, duurdere regelaar.',
        },
        {
          q: 'Een leverancier noemt voor zijn regelaar alleen het rendement bij vollast. Waarom is dat te weinig volgens de rendementsklassen van IEC 61800-9-2?',
          options: ['De machine werkt zelden op vollast; de verliezen op de echte werkpunten tellen', 'Het rendement bij vollast is bij regelaars van verschillende merken gelijk, dus het zegt niets', 'Een regelaar heeft bij vollast geen verlies, dus de waarde is nul', 'IEC 61800-9-2 kent een rendement voor de motor en regelaar samen, niet voor de regelaar'],
          answer: 'De machine werkt zelden op vollast; de verliezen op de echte werkpunten tellen',
          why: 'De norm vraagt verliezen op de werkpunten die de machine echt ziet. Een regelaar die veel op deellast draait, heeft daar een heel ander rendement dan bij vollast.',
        },
        {
          q: 'Koppel elke EMC-categorie aan waar de regelaar mag worden gebruikt.',
          kind: 'match',
          pairs: [
            ['C1', 'In woningen'],
            ['C2', 'In de industrie met professionele installatie'],
            ['C3', 'Op industriële netten'],
            ['C4', 'Voor grote speciale systemen'],
          ],
          why: 'De categorie loopt van C1 voor woningen tot C4 voor grote speciale systemen; een C3-regelaar op een voeding die met kantoren wordt gedeeld, kan problemen geven.',
        },
      ],
      practice: [
        {
          q: 'Een machinebouwer gebruikt STO in een veiligheidsfunctie. Welke uitspraken over STO kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['STO schakelt het vermogen af dat koppel maakt', 'STO is een scheiding: de regelaar is daarna spanningsloos', 'De condensatoren in de tussenkring blijven na het uitschakelen minutenlang geladen', 'Na STO hoef je niet meer te vergrendelen en spanningsloosheid vast te stellen', 'Machinebouwers gebruiken het in veiligheidsfuncties volgens ISO 13849 of IEC 62061'],
          answers: ['STO schakelt het vermogen af dat koppel maakt', 'De condensatoren in de tussenkring blijven na het uitschakelen minutenlang geladen', 'Machinebouwers gebruiken het in veiligheidsfuncties volgens ISO 13849 of IEC 62061'],
          why: 'STO neemt het koppel weg maar scheidt niets: de regelaar blijft aangesloten en de tussenkring blijft geladen. Voor werk aan motor of regelaar blijft vergrendelen nodig.',
        },
      ],
      situation: {
        scene: 'Bij een staalservicecentrum staat het projectteam op het punt een order van €2 miljoen te tekenen voor een nieuwe knipdoorlooplijn. De specificatie van de aandrijvingen is één regel: “regelaars volgens fabrieksstandaard”.',
        ask: 'Wat wil je in de specificatie hebben voordat er getekend wordt?',
        model: 'Bedrijfsvorm en overbelasting per as, zodat niets te groot is; rendementsklasse IE2 zoals de wet eist, met verliezen op de echte werkpunten; remmen: weerstanden of terugleveren voor de afhaspel en de stapelaar, met de energie geschat; STO en de veiligheidsniveaus die het dient; EMC-categorie en kabellengtes met eventuele filters; en een korte lijst regelaartypes, reserves en parameterback-ups die bij de oplevering worden overgedragen.',
        rubric: [
          'Vraagt naar bedrijfsvorm, overbelasting en rendement op de echte werkpunten',
          'Behandelt remenergie en de keuze voor terugleveren',
          'Neemt STO en veiligheidsniveaus, EMC en kabels, reserves en parameterback-ups mee',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit wat er in een specificatie van aandrijvingen hoort, verder dan “fabrieksstandaard”.',
      terms: [
        { term: 'IES-klasse', def: 'Rendementsklasse van motor en regelaar samen (IES0 tot IES2), uit IEC 61800-9-2.' },
        { term: 'Remweerstand', def: 'Een weerstand die de energie die een last terugstuurt naar de regelaar omzet in warmte.' },
        { term: 'Terugleverende regelaar', def: 'Een regelaar die remenergie terugvoedt naar het fabrieksnet in plaats van haar te verstoken.' },
        { term: 'Safe torque off', def: 'Een veiligheidsfunctie van een regelaar die het vermogen afschakelt dat koppel maakt; het is geen scheiding. Kort: STO.' },
        { term: 'EMC-categorie', def: 'De klasse in IEC 61800-3, C1 tot C4, die zegt waar een regelaar mag worden gebruikt zonder andere apparatuur te storen.' },
      ],
    },
    // Onderwerp: Perslucht en hydrauliek
    {
      id: 'eng.power.air',
      gist: 'Perslucht is de duurste utility: zonder lekprogramma ontsnapt vaak 20 tot 30%, en elke bar extra kost ruwweg 7% energie.',
      film: 'eng.power.air',
      title: 'Perslucht: de dure utility',
      pre: [
        {
          q: 'Welk deel van de elektrische energie die een compressor opneemt, komt ruwweg als nuttig werk terecht bij het persluchtgereedschap en de cilinders?',
          options: ['Zo’n 10%', 'Zo’n 50%', 'Zo’n 90%', 'Bijna alles'],
          answer: 'Zo’n 10%',
          why: 'Het meeste wordt warmte in de compressor; lekken en drukverliezen nemen nog meer weg.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Waarom perslucht duur is',
          teach: [
            'Perslucht (compressed air) is schoon en handig, en daarom zit het overal: cilinders, blaaspistolen, gereedschap, ventielen. Het is ook de duurste manier om energie in een fabriek rond te brengen.\n\nEen compressor perst buitenlucht samen tot zo’n 7 bar boven de atmosferische druk. Het grootste deel van zijn stroom wordt warmte; maar zo’n 10% doet nuttig werk bij de gebruiker. Warmteterugwinning, die warmte gebruiken voor warm water of ruimteverwarming, haalt daar een deel van terug. Blaas nooit perslucht op je huid of kleding.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'leaks',
          title: 'Lekken vinden met de weekendtest',
          teach: [
            'Lekken zijn het grote verlies. In fabrieken zonder lekprogramma ontsnapt vaak 20 tot 30% van wat de compressor levert via koppelingen, slangen en ventielen.\n\nEen lektest laat het zien: kijk in het weekend, met de productie stil, hoeveel van de tijd de compressor nog in last draait, dus echt lucht samenperst. Dat deel van zijn levering is vooral lekkage. Ultrasone detectoren horen het sissen dat jij niet hoort; lekken labelen en repareren is een klassieke snelle winst.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'pressure',
          title: 'Druk kost energie',
          teach: [
            'Druk kost energie. De netdruk is de druk die de compressoren in de leidingen houden. Elke bar extra kost ruwweg 7% meer compressorenergie (schattingen lopen van zo’n 6 tot 8%), en elk lek wordt er groter door.\n\nVeel fabrieken draaien op 7 of 8 bar omdat één machine dat nodig heeft. Los die machine lokaal op (een booster, een kleine extra compressor voor die machine; een dikkere aanvoerleiding; een lokaal buffervat) en verlaag het hele net.',
          ],
          example: {
            kind: 'worked',
            text: 'Een weekendtest: de productie ligt stil, niks zou lucht moeten gebruiken. De compressor van 75 kW levert in last 10 m³ lucht per minuut en draait 40% van de tijd in last. De lekkage is dus zo’n 4 m³ per minuut, en de lekken lopen het hele jaar door, 8.760 uur: 75 kW × 40% × 8.760 uur is zo’n 263.000 kWh, ruwweg €39.000 per jaar bij €0,15 per kWh, en het vermogen in nullast tellen we nog niet eens mee. Een ronde lekken zoeken en repareren kost meestal een paar duizend euro.\n\nDe lekken eerst. Ze kosten zo’n €39.000 per jaar en de reparatie een paar duizend euro, dus dat verdient zich snel terug.\n\nZet daarna de druk 1 bar lager en bespaar nog eens ruwweg 7%.',
          },
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'quality',
          title: 'Schone en droge lucht',
          teach: [
            'Lucht moet schoon en droog zijn: water en olie beschadigen ventielen en cilinders. Een droger na de compressor haalt het water eruit, anders verzamelt condenswater zich in de leidingen; filters halen olie en stof eruit.\n\nVóór elke machine zit een verzorgingseenheid (FRL: filter, regelaar, olienevelaar): die filtert nog eens, zet de druk die de machine nodig heeft, en voegt een olienevel toe waar componenten erom vragen. Veel moderne componenten draaien zonder olienevelaar.',
          ],
          ask: ['r5'],
        },
        {
          id: 'misuse',
          title: 'Oneigenlijk gebruik',
          teach: [
            'Oneigenlijk gebruik is het derde verlies: open blaaspijpjes, koelen met lucht, vacuüm maken met perslucht, terwijl een elektrische ventilator, blower of vacuümpomp een fractie van de energie zou gebruiken. De juiste koppeling: een blower voor het blaaspijpje, een elektrische ventilator voor het koelen, een vacuümpomp voor het vacuüm.\n\nExperts discussiëren over de beste eerste stap: zuinigere compressoren met toerenregeling, of minder vraag. De vraag verlagen is meestal goedkoper. De scherpe vraag tijdens een rondgang: “Waarvoor is deze lucht, en wat kan dat zonder perslucht?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Zaterdag, alles stil, en de compressor zit nog veertig procent van de tijd in last. Dat is onze lekrekening.”',
      recall: [
        {
          q: 'De productie ligt stil, maar de compressor draait nog regelmatig in last. Wat vertelt dat je?',
          options: ['De compressor staat op een te hoge druk afgesteld', 'De droger vraagt in het weekend extra lucht', 'Er ontsnapt lucht door lekken, want niemand gebruikt hem', 'De compressor is te klein voor de fabriek'],
          answer: 'Er ontsnapt lucht door lekken, want niemand gebruikt hem',
          why: 'Als niets lucht gebruikt, is wat de compressor nog levert gelijk aan wat weglekt. Hoe vaker hij in last draait, hoe groter de lekkage.',
        },
        {
          q: 'De netdruk gaat omlaag van 8 naar 6 bar. Wat gebeurt er ruwweg met de compressorenergie?',
          options: ['Het daalt met zo’n 14%, en de lekken worden ook kleiner', 'Het blijft gelijk, want de compressor levert hetzelfde volume', 'Het stijgt, want de compressor moet langer draaien', 'Het daalt een paar procent, maar de lekken blijven even groot'],
          answer: 'Het daalt met zo’n 14%, en de lekken worden ook kleiner',
          why: 'Elke bar kost ruwweg 7% compressorenergie; twee bar lager is dus zo’n 14% minder, en bij lagere druk lekt er ook minder weg.',
        },
        {
          q: 'Wat is het duidelijkste teken van een groot lekprobleem?',
          options: ['De compressoren maken veel lawaai in de hal', 'Compressoren draaien door bij stilstand', 'Er zit water in de lucht bij de machines', 'De druk is op maandagochtend hoog'],
          answer: 'Compressoren draaien door bij stilstand',
          why: 'Zonder vraag gaat alle lucht die de compressoren nog leveren via lekken naar buiten.',
        },
        {
          q: 'Eén machine heeft 7,5 bar nodig; al het andere werkt op 6 bar. Het net draait op 8 bar. Wat is de beste aanpak?',
          options: ['Het hele net voor de zekerheid op 8 bar houden', 'Die machine lokaal boosten, de rest verlagen', 'Het net naar 9 bar zetten voor wat marge', 'Een tweede compressor zodat 8 bar blijft'],
          answer: 'Die machine lokaal boosten, de rest verlagen',
          why: 'Een booster of dikkere aanvoerleiding voor die ene machine laat het net zakken; één veeleisende gebruiker hoort niet de druk, en de energiekosten, van de hele fabriek te bepalen.',
        },
        {
          q: 'Perslucht is schoon en handig. Waarom kijkt een energiespecialist er toch kritisch naar?',
          options: ['De lucht is te vuil voor cilinders en gereedschap', 'Het vraagt veel meer ruimte dan elektrische aandrijving', 'Het is de duurste manier om energie in een fabriek rond te brengen', 'Cilinders slijten er sneller door dan door olie'],
          answer: 'Het is de duurste manier om energie in een fabriek rond te brengen',
          why: 'Veel van de energie wordt warmte en lekt weg, daarom is perslucht de duurste utility. Het gemak zit juist in het overal gebruiken.',
        },
        {
          q: 'Condenswater verzamelt zich in de leidingen en tast ventielen en cilinders aan. Wat helpt het meest?',
          options: ['Een grotere compressor die meer lucht levert', 'Een hogere netdruk zodat het water wegblaast', 'Een filter vóór de compressor op de aanzuigleiding', 'Een droger na de compressor'],
          answer: 'Een droger na de compressor',
          why: 'Een droger na de compressor haalt het water eruit; filters halen olie en stof eruit. Meer druk of een grotere compressor lost niets op.',
        },
        {
          q: 'Koppel elk oneigenlijk gebruik van perslucht aan het zuinigere alternatief.',
          kind: 'match',
          pairs: [
            ['Koelen met perslucht', 'Een elektrische ventilator'],
            ['Een open blaaspijpje', 'Een blower'],
            ['Vacuüm maken met perslucht', 'Een vacuümpomp'],
          ],
          why: 'Ventilator, blower en vacuümpomp gebruiken een fractie van de energie van dezelfde taak met perslucht.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om perslucht zuiniger te maken in de goede volgorde.',
          kind: 'order',
          items: ['Doe een weekendtest om de lekkage te meten', 'Zoek en repareer de lekken', 'Zet de netdruk een bar lager'],
          why: 'Meet eerst wat er weglekt, repareer dat en verlaag dan de druk. Lagere druk op een lekkend net is minder winst.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststoffabriek. Elke middag zakt de luchtdruk en vallen machines stil. De onderhoudsmanager wil een derde compressor kopen van €60.000.',
        ask: 'Wat vraag je?',
        model: 'Wat levert de compressorruimte in het weekend als de productie stilligt: hoeveel is lekkage? Wat gebruikt die extra lucht ’s middags: een ploeg met meer machines, blaaspistolen, schoonblazen met lucht? Zakt de druk al bij de compressoren of alleen aan het eind van het net? Dat laatste wijst op te dunne leidingen of verstopte filters. Een lekronde en een leidingcheck lossen het misschien op voor een fractie van €60.000.',
        rubric: [
          'Vraagt naar het lekniveau, bijvoorbeeld uit een weekendtest',
          'Vraagt wat de vraag ’s middags opdrijft en checkt oneigenlijk gebruik',
          'Scheidt een tekort aan aanbod van drukverlies in het net',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom perslucht zo duur is en waar je eerst kijkt.',
      terms: [
        { term: 'Warmteterugwinning', def: 'De restwarmte van de compressor gebruiken voor warm water of ruimteverwarming.' },
        { term: 'Lektest', def: 'De compressorbelasting meten terwijl de productie stilligt, om te schatten hoeveel lucht weglekt.' },
        { term: 'Netdruk', def: 'De druk die de compressoren in de leidingen houden; elke bar extra kost ruwweg 7% meer energie.' },
        { term: 'Droger', def: 'Haalt na de compressor het water uit de lucht, zodat er geen condenswater in de leidingen komt.' },
        { term: 'Verzorgingseenheid', def: 'Filter, regelaar en olienevelaar vóór een machine, voor schone lucht op de juiste druk.' },
        { term: 'Oneigenlijk gebruik', def: 'Perslucht gebruiken waar een goedkopere bron volstaat, zoals open blaaspijpjes of koelen met lucht.' },
      ],
    },
    {
      id: 'eng.power.hydraulics',
      gist: 'In hydrauliek is kracht druk × zuigeroppervlak en snelheid debiet / oppervlak; maak voor onderhoud ook de accumulator drukloos.',
      film: 'eng.power.hydraulics',
      title: 'Hydrauliek',
      pre: [
        {
          q: 'Een hydraulische cilinder heeft een zuigeroppervlak van 7.854 mm² (boring 100 mm) en werkt op 200 bar. 1 bar = 0,1 N/mm². Met welke kracht duwt hij ongeveer?',
          options: ['1,6 kN', '15,7 kN', '157 kN', '1.570 kN'],
          answer: '157 kN',
          why: '200 bar = 20 N/mm²; 20 × 7.854 = 157.080 N, ongeveer 157 kN.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'De kracht van druk',
          teach: [
            'Hydrauliek gebruikt olie onder hoge druk, meestal 100 tot 350 bar, om grote krachten te maken in een kleine ruimte: persen, spuitgietmachines, graafmachines, heftafels.\n\nKracht = druk × zuigeroppervlak. 1 bar is 0,1 N/mm², dus 200 bar op een zuiger met een boring van 100 mm, de binnendiameter van de cilinder (oppervlak 7.854 mm²), geeft zo’n 157 kN, het gewicht van 16 ton.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'pump',
          title: 'Pomp, ventielen en snelheid',
          teach: [
            'Een hydraulische pomp (tandwiel-, schoepen- of zuigerpomp) maakt het debiet (flow), de liters per minuut; de belasting maakt de druk. Ventielen sturen de olie. Een stuurventiel kiest waar de olie heen gaat: uit of terug. Een drukbegrenzingsventiel begrenst de druk door boven een ingestelde waarde naar de tank te openen. Smoorventielen bepalen de snelheid.\n\nCilindersnelheid = debiet / zuigeroppervlak. Een versleten pomp of een lekkend ventiel verliest debiet, en de cilinder wordt trager.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'accumulator',
          title: 'De accumulator',
          teach: [
            'Een accumulator is een vat met een blaas of zuiger met gas erin, dat olie onder druk opslaat: voor snelle bewegingen, of om druk te houden bij een stroomstoring. Hij blijft onder druk als de pomp stilstaat.\n\nEen machine veilig stellen voor onderhoud betekent dus ook de accumulator drukloos maken, en opgeheven lasten ondersteunen of laten zakken. Check dat de manometer op nul staat voordat je iets opendraait.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'dirt',
          title: 'Vervuiling in de olie',
          teach: [
            'Vervuiling is de grootste vijand: de meeste hydraulische storingen zijn terug te voeren op vuil, water of lucht in de olie. Reinheid wordt uitgedrukt volgens ISO 4406 met drie getallen, zoals 18/16/13: het aantal deeltjes per milliliter groter dan 4, 6 en 14 micrometer. Eén stap lager halveert dat aantal ruwweg, dus lager is schoner.\n\nGoede praktijk: filters gekozen op een streefcode, afgesloten ontluchters (breathers, de luchtopeningen op de tank), olieanalyse, en nooit bijvullen uit een open vat.',
          ],
          ask: ['r4'],
        },
        {
          id: 'heat',
          title: 'Warmte en olieleven',
          teach: [
            'Warmte is de tweede vijand. Elk drukverlies over een ventiel wordt warmte. Olie die steeds boven zo’n 60 °C draait, veroudert snel en afdichtingen verharden; een gangbare vuistregel zegt dat de levensduur van olie ruwweg halveert per 10 °C warmer.\n\nLekken zijn een veiligheidsrisico: een speldenprikstraal kan olie onder de huid spuiten, ook bij bescheiden druk. Zo’n injectieletsel lijkt een prikje, maar kan een vinger of hand kosten: altijd een medisch spoedgeval. Voel nooit met je hand naar lekken; gebruik een stuk karton.',
          ],
          example: {
            kind: 'worked',
            text: 'Een perscilinder met een boring van 125 mm moet snel uitschuiven, gevoed door een pomp van 60 liter per minuut. Dat zuigeroppervlak is zo’n 12.272 mm², oftewel 0,01227 m², en 60 liter per minuut is 0,001 m³ per seconde. De cilinder zou dus zo’n 81 mm/s moeten halen. Gemeten: 60 mm/s, en de olie is 70 °C.\n\nEen kwart van het debiet komt niet bij de cilinder aan. Waarschijnlijke oorzaken: een versleten pomp die inwendig lekt, of een drukbegrenzingsventiel dat te vroeg opent.\n\nAllebei maken ze van het verloren debiet warmte, en dat verklaart de hete olie.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De cilinder is traag en de olie is heet. Dat debiet gaat ergens heen: versleten pomp of een overdrukventiel dat doorlaat.”',
      recall: [
        {
          q: 'Waar hangt de kracht af die een hydraulische cilinder kan leveren?',
          options: ['Het debiet van de pomp en de viscositeit van de olie', 'De inhoud van de tank en het toerental van de pomp', 'De slaglengte van de cilinder en de olietemperatuur', 'De druk van de olie en het zuigeroppervlak'],
          answer: 'De druk van de olie en het zuigeroppervlak',
          why: 'Kracht is druk maal oppervlak: met 150 bar en 2.000 mm² krijg je 30 kN. Het debiet bepaalt de snelheid, niet de kracht.',
        },
        {
          q: 'Waar hangt de snelheid van de zuiger van een hydraulische cilinder vooral van af?',
          options: ['Het debiet dat erin gaat, gedeeld door het zuigeroppervlak', 'De druk waarop het drukbegrenzingsventiel is afgesteld', 'De viscositeit van de olie in de tank', 'Het gewicht van de last op de zuiger'],
          answer: 'Het debiet dat erin gaat, gedeeld door het zuigeroppervlak',
          why: 'Snelheid is debiet gedeeld door oppervlak: 0,0005 m³/s op 0,01 m² geeft 50 mm/s. De last bepaalt de druk, niet de snelheid.',
        },
        {
          q: 'Wat bepaalt in een hydraulisch systeem de druk?',
          options: ['Alleen de grootte en het toerental van de pomp', 'De belasting, tot de drukbegrenzing', 'Het volume van de olie in de tank', 'De viscositeitsklasse van de gebruikte olie'],
          answer: 'De belasting, tot de drukbegrenzing',
          why: 'De pomp maakt debiet; de druk loopt maar zo ver op als de belasting tegenhoudt, begrensd door het drukbegrenzingsventiel.',
        },
        {
          q: 'Een hydraulische machine heeft een accumulator. Voor onderhoud is de pomp uitgezet en vergrendeld. Wat moet er nog meer gebeuren?',
          options: ['Niks meer, het systeem is nu veilig', 'De accumulator drukloos maken', 'Eerst alle olie uit de tank aftappen', 'Eerst de retourfilters vervangen'],
          answer: 'De accumulator drukloos maken',
          why: 'Een accumulator houdt olie onder druk als de pomp stilstaat en kan delen laten bewegen of olie laten spuiten. Opgeheven lasten moet je ook ondersteunen of laten zakken.',
        },
        {
          q: 'Welke uitspraken over olievervuiling en de reinheidscode ISO 4406 kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een hoger getal in de code betekent schonere olie', 'De code bestaat uit drie getallen, zoals 18/16/13', 'Eén stap lager halveert het aantal deeltjes ruwweg', 'De code geeft de viscositeitsklasse van de olie', 'De meeste storingen komen van vuil, water of lucht in de olie'],
          answers: ['De code bestaat uit drie getallen, zoals 18/16/13', 'Eén stap lager halveert het aantal deeltjes ruwweg', 'De meeste storingen komen van vuil, water of lucht in de olie'],
          why: 'De drie getallen tellen deeltjes groter dan 4, 6 en 14 micrometer; lager is schoner. Vervuiling is de grootste vijand van een hydraulisch systeem.',
        },
        {
          q: 'Een hydraulische installatie gaat van olie op 45 °C naar olie op 65 °C. Wat zegt de vuistregel over de levensduur van de olie?',
          options: ['Hij verdubbelt, want de hydraulische olie wordt dunner', 'Hij blijft gelijk, ook de afdichtingen lijden niet', 'Hij wordt ruwweg een kwart', 'Hij halveert, want de olie wordt 20 °C warmer'],
          answer: 'Hij wordt ruwweg een kwart',
          why: 'De levensduur halveert ruwweg per 10 °C warmer; 20 °C erbij betekent twee keer halveren, dus een kwart. Warmte is de tweede vijand na vuil.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen voor veilig onderhoud aan een hydraulische machine in de goede volgorde.',
          kind: 'order',
          items: ['Zet de pomp uit en vergrendel hem', 'Laat de accumulator leeglopen en ondersteun verhoogde lasten', 'Stel vast dat de manometer op nul staat', 'Begin met het werk'],
          why: 'Een accumulator en een opgetilde last houden energie vast nadat de pomp stilstaat. Pas als alles is afgelaten en ondersteund, is het veilig.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de metaalvervorming. De hydraulische persen hebben om de paar maanden nieuwe ventielen nodig, en onderhoud is een duurder ventielmerk gaan kopen.',
        ask: 'Wat vraag je?',
        model: 'Hoe schoon is de olie: is er een streefcode volgens ISO 4406 en een olieanalyse? Hoe wordt er bijgevuld, en zijn de ontluchters afgesloten? Op welke temperatuur draait de olie? De meeste ventielstoringen komen door vuile of hete olie, dus een beter ventiel in vuile olie gaat op dezelfde manier stuk. Kunnen we een oliemonster laten analyseren en de filters checken voordat we meer ventielen kopen?',
        rubric: [
          'Vraagt om gegevens over oliereinheid en een streefcode',
          'Vraagt naar routes voor vervuiling: bijvullen, ontluchters, filters',
          'Noemt olietemperatuur en stelt een olieanalyse voor voordat er van merk wordt gewisseld',
        ],
      },
      sayIt: 'Leg een operationeel manager in 60 seconden uit hoe hydrauliek kracht maakt, en waar een hydraulisch systeem meestal aan doodgaat.',
      terms: [
        { term: 'Stuurventiel', def: 'Een ventiel dat kiest waar de olie heen gaat, bijvoorbeeld om een cilinder uit of in te laten schuiven.' },
        { term: 'Drukbegrenzingsventiel', def: 'Een ventiel dat de systeemdruk begrenst door boven een ingestelde waarde naar de tank te openen.' },
        { term: 'Cilindersnelheid', def: 'Oliedebiet gedeeld door het zuigeroppervlak.' },
        { term: 'Accumulator', def: 'Een vat dat olie onder gasdruk opslaat; het blijft onder druk als de pomp stilstaat.' },
        { term: 'ISO 4406', def: 'De code voor oliereinheid, drie getallen zoals 18/16/13; lager is schoner.' },
        { term: 'Injectieletsel', def: 'Olie die door een fijne straal onder hoge druk onder de huid wordt gespoten; altijd een medisch spoedgeval.' },
      ],
    },
    {
      id: 'eng.power.airsystem',
      gist: 'Meet het specifiek vermogen (kW per m³/min) van een persluchtsysteem; nullast verspilt energie, en droger dan nodig drogen kost elk uur energie.',
      title: 'Perslucht: compressoren, regeling en luchtkwaliteit',
      pre: [
        {
          q: 'De vraag is constant de helft van wat één compressor levert. Welke opstelling verspilt meestal de meeste energie?',
          options: ['Een vasttoerige compressor in last/nullast', 'Een toerengeregelde compressor passend bij de vraag', 'Een basiscompressor plus een toerengeregelde bijregelaar', 'Een toerengeregelde compressor met een masterregeling'],
          answer: 'Een vasttoerige compressor in last/nullast',
          why: 'In last/nullast draait de compressor een groot deel van de tijd in nullast, en trekt dan nog steeds een flink deel van zijn vermogen.',
        },
      ],
      parts: [
        {
          id: 'specific',
          title: 'Specifiek vermogen',
          teach: [
            'Specifiek vermogen (specific power) is het elektrisch vermogen per hoeveelheid geleverde lucht: kW per m³/min vrije lucht bij een opgegeven druk. Een goede schroefcompressor op zo’n 7 bar heeft ruwweg 6 tot 7 kW per m³/min nodig (Amerikaans DOE-materiaal rekent vaak met zo’n 18 kW per 100 cfm, hetzelfde). Hele systemen zitten vaak flink hoger.\n\nBij 6,5 kW per m³/min kost één kubieke meter 6,5 / 60 = zo’n 0,11 kWh, minder dan €0,02 bij €0,15. Weinig per m³, maar fabrieken gebruiken er miljoenen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'unloaded',
          title: 'Nullastbedrijf',
          teach: [
            'Nullastbedrijf (unloaded running) is een vasttoerige compressor die draait zonder samen te persen, wachtend tot de druk zakt. Hij trekt dan nog ruwweg 25 tot 35% van zijn vollastvermogen. Een compressor die de helft van zijn uren in nullast draait, verspilt veel.\n\nEen toerengeregelde compressor (VSD compressor), een met een frequentieregelaar, volgt in plaats daarvan de vraag. De gebruikelijke beste opstelling: vasttoerige compressoren vol belast voor de basis, één toerengeregelde compressor die daarbovenop bijregelt, en een masterregeling die ze aanstuurt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'receiver',
          title: 'Het persluchtvat',
          teach: [
            'Een persluchtvat (air receiver) is een opslagtank na de compressoren. Het vangt korte pieken op, laat de compressoren langere, rustigere cycli draaien en houdt de druk stabiel.\n\nDrukverlies is het andere systeemverlies: drogers, filters en dunne leidingen nemen elk een deel. Volgens DOE-richtlijnen hoort het verlies van compressor tot gebruiker ruim onder 10% van de compressordruk te blijven. Meet tegelijk bij de compressor en aan het eind van het net.',
          ],
          ask: ['r4'],
        },
        {
          id: 'quality',
          title: 'Luchtkwaliteit en drogers',
          teach: [
            'ISO 8573-1 deelt luchtkwaliteit in met drie getallen: vaste deeltjes, water en olie, geschreven als 1.4.1. Waterklasse 4 betekent een drukdauwpunt (pressure dew point) van +3 °C, typisch voor een koeldroger; klasse 2 betekent −40 °C, en daarvoor heb je een adsorptiedroger nodig die een deel van de lucht gebruikt om zichzelf te regenereren.\n\nSpecificeer wat elke gebruiker nodig heeft. De hele fabriek drogen tot −40 °C voor één gevoelige machine kost elk uur van het jaar energie.',
          ],
          ask: ['r2'],
        },
        {
          id: 'heat',
          title: 'Warmteterugwinning',
          teach: [
            'Het grootste deel van wat een compressor opneemt, wordt warmte. Verwarmt de warme lucht van een luchtgekoelde schroefcompressor een ruimte, dan noemt het DOE-factsheet terugwinning van 80 tot 90% van die warmte gangbaar; water verwarmen haalt meestal 50 tot 60%.\n\nISO 11011 beschrijft hoe je een persluchtsysteem beoordeelt. Experts zijn het eens over eerst meten: log vermogen, debiet en druk een of twee weken voor het vraagprofiel. Een scherpe vraag: “Wat is ons specifiek vermogen, en hoeveel uur draait elke compressor in nullast?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een compressorruimte heeft twee vasttoerige schroefcompressoren van 90 kW in last/nullast. Twee weken loggen: de vraag is gemiddeld 14 m³ per minuut, en samen trekken ze gemiddeld 140 kW. Dat is 10 kW per m³/min. Een goed geregeld systeem met een toerengeregelde bijregelaar haalt zo’n 7 kW per m³/min, dus 98 kW voor dezelfde lucht. Ze draaien zo’n 8.000 uur per jaar. Dat scheelt 42 kW: zo’n 336.000 kWh, ruwweg €50.000 per jaar bij €0,15 per kWh.',
            ask: 'Wat doe je eerst: de bijregelaar kiezen of de lekken aanpakken, en waarom?',
            reveal: 'Los eerst de lekken op. Dan krimpt die 14 m³/min, en de bijregelaar kies je op wat overblijft.\n\nAnders koop je een machine voor lucht die straks niet meer nodig is.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Tien kilowatt per kuub. De halve ruimte draait in nullast. Lekken eruit, dan één toerengeregelde als bijregelaar en een masterregeling.”',
      recall: [
        {
          q: 'Een compressorruimte meet als geheel 12 kW per m³/min, terwijl een goede schroefcompressor op 7 bar 6 tot 7 nodig heeft. Wat is de meest waarschijnlijke oorzaak van het gat?',
          options: ['Nullast, lekken en een slechte regeling kosten veel vermogen', 'Schroefcompressoren halen als hele ruimte nu eenmaal zo’n 12', 'De stroomprijs in de compressorruimte is hoog', 'Het kW per m³/min van een ruimte is niet te vergelijken met dat van een compressor'],
          answer: 'Nullast, lekken en een slechte regeling kosten veel vermogen',
          why: 'Een hele ruimte zit vaak flink boven de waarde van de compressor zelf. Het verschil zit in nullast, lekken, druk en regeling; de stroomprijs speelt geen rol in kW per m³/min.',
        },
        {
          q: 'Wat trekt een vasttoerige compressor terwijl hij in nullast draait?',
          options: ['Niets, want hij draait alleen maar rond', 'Ongeveer zijn volle vollastvermogen', 'Zo’n kwart tot een derde van vollast', 'Maar zo’n 5% van zijn vollastvermogen'],
          answer: 'Zo’n kwart tot een derde van vollast',
          why: 'In nullast drijft hij nog steeds motor en compressorelement aan: ruwweg 25 tot 35% van het vollastvermogen.',
        },
        {
          q: 'Eén verpakkingsmachine heeft heel droge lucht nodig. Een engineer stelt een adsorptiedroger met −40 °C dauwpunt voor de hele fabriek voor. Wat vraag je eerst?',
          options: ['Welk compressormerk het best bij de droger past', 'Of de droger buiten kan worden geplaatst', 'Of de fabrieksdruk een bar omhoog kan', 'Welke gebruikers echt zo droog nodig hebben'],
          answer: 'Welke gebruikers echt zo droog nodig hebben',
          why: 'Een adsorptiedroger gebruikt een deel van de lucht om te regenereren; alles drogen voor één gebruiker verspilt energie. Een lokale droger kan volstaan.',
        },
        {
          q: 'Systeem A levert lucht tegen 6 kW per m³/min, systeem B tegen 9. De stroomprijs is gelijk. Wat klopt?',
          options: ['Systeem B kost per m³ lucht ongeveer 9% meer', 'Systeem B kost per m³ lucht ongeveer de helft meer', 'Beide kosten evenveel, ze leveren dezelfde lucht', 'Systeem A kost meer, want het is zuiniger gebouwd'],
          answer: 'Systeem B kost per m³ lucht ongeveer de helft meer',
          why: 'De kosten per m³ volgen het specifiek vermogen: 9 / 6 = 1,5, dus de helft meer voor dezelfde lucht.',
        },
        {
          q: 'Welke uitspraken over een persluchtvat na de compressoren kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het maakt de lucht droog genoeg voor ISO-waterklasse 2', 'Het vangt korte pieken in de vraag op', 'Het vervangt de compressor als die uitvalt', 'Het laat de compressoren langere, rustigere cycli draaien', 'Het houdt de druk stabiel'],
          answers: ['Het vangt korte pieken in de vraag op', 'Het laat de compressoren langere, rustigere cycli draaien', 'Het houdt de druk stabiel'],
          why: 'Een persluchtvat is een opslagtank na de compressoren. Het droogt de lucht niet en maakt er ook geen lucht bij; het dempt pieken en houdt de druk stabiel.',
        },
        {
          q: 'Een bedrijf wil de warmte van een luchtgekoelde schroefcompressor gebruiken om water te verwarmen. Hoeveel van die warmte haalt dat gangbaar terug?',
          options: ['Zo’n 10 tot 20%', 'Zo’n 50 tot 60%', 'Zo’n 80 tot 90%', 'Zo’n 100%'],
          answer: 'Zo’n 50 tot 60%',
          why: 'Water verwarmen haalt meestal 50 tot 60% terug; de warme lucht zelf voor het verwarmen van een ruimte haalt 80 tot 90%. Het grootste deel van wat een compressor opneemt, wordt warmte.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen voor een compressorruimte in de goede volgorde.',
          kind: 'order',
          items: ['Log vraag en vermogen over een paar weken', 'Los de lekken op', 'Kies de toerengeregelde bijregelaar op wat overblijft', 'Kijk of de warmte terug te winnen is'],
          why: 'Eerst meten wat je hebt, dan de vraag verkleinen, dan pas de machine kiezen. Warmteterugwinning komt als laatste, op de uren die overblijven.',
        },
      ],
      situation: {
        scene: 'Bij een automotive toeleverancier moet de compressorruimte worden vernieuwd. De leverancier stelt drie nieuwe toerengeregelde compressoren van 110 kW voor, “voor redundantie en besparing”, op basis van de typeplaatjes van de oude.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we eerst twee weken debiet, vermogen en druk loggen, om het echte vraagprofiel te zien, weekenden inbegrepen? Hoeveel van de vraag is lekkage die we kunnen oplossen voordat we iets dimensioneren? Drie toerengeregelde compressoren die tegen elkaar in regelen, besparen weinig; een basiscompressor plus één toerengeregelde bijregelaar met masterregeling past misschien beter. Welk specifiek vermogen garandeert de leverancier bij onze druk, en zit warmteterugwinning in de offerte?',
        rubric: [
          'Vraagt om een gemeten vraagprofiel voordat er gedimensioneerd wordt',
          'Verlaagt eerst lekken en vraag',
          'Bevraagt de regelopzet en vraagt om gegarandeerd specifiek vermogen en warmteterugwinning',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat specifiek vermogen is en waarom een compressor in nullast geld verspilt.',
      terms: [
        { term: 'Specifiek vermogen', def: 'Elektrisch vermogen per hoeveelheid geleverde lucht, in kW per m³/min vrije lucht bij een opgegeven druk.' },
        { term: 'Nullastbedrijf', def: 'Een vasttoerige compressor die draait zonder samen te persen; hij trekt nog ruwweg 25 tot 35% van zijn vollastvermogen.' },
        { term: 'Toerengeregelde compressor', def: 'Een compressor met een frequentieregelaar die zijn levering afstemt op de vraag.' },
        { term: 'Persluchtvat', def: 'Een opslagtank in het persluchtsysteem die pieken opvangt en de druk stabiel houdt.' },
        { term: 'ISO 8573-1', def: 'De norm die persluchtkwaliteit indeelt naar deeltjes, water en olie, geschreven als 1.4.1.' },
      ],
    },
    {
      id: 'eng.power.fluidsafety',
      gist: 'Bij hydrauliek en pneumatiek moet opgeslagen energie na het scheiden weg of geblokkeerd zijn: accumulatoren ontladen, lasten vasthouden, nul druk aantonen.',
      title: 'Perslucht en hydrauliek: veilig ontwerpen en de juiste actuator kiezen',
      pre: [
        {
          q: 'Een pneumatische machine is uitgezet en de hoofdluchtkraan is dicht. Eén cilinder houdt een klem nog dicht. Waarom?',
          options: ['De PLC houdt de ventieluitgang nog aan', 'De compressor draait op de achtergrond door', 'Ingesloten lucht houdt de druk vast', 'De cilinder is met een veer open gezet'],
          answer: 'Ingesloten lucht houdt de druk vast',
          why: 'De toevoer dichtdraaien maakt leidingen en cilinders niet leeg; ingesloten lucht kan een last vasthouden, of plotseling laten bewegen.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Normen voor fluid power',
          teach: [
            'ISO 4413 (hydrauliek) en ISO 4414 (pneumatiek) geven de algemene regels en veiligheidseisen voor vloeistof- en luchtaandrijvingen (fluid power). Machinebouwers gebruiken ze om aan de EU-machineregels te voldoen: de Machinerichtlijn, die vanaf 20 januari 2027 wordt vervangen door de Machineverordening (EU) 2023/1230.\n\nDe kern: geen onverwachte beweging, een manier om elke drukbron te scheiden en af te laten, onderdelen die de hoogste druk aankunnen, en bescherming tegen falende slangen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stored',
          title: 'Opgeslagen energie',
          teach: [
            'Opgeslagen energie (stored energy) is wat na het scheiden overblijft. Bij hydrauliek en pneumatiek: accumulatoren, die zich volgens ISO 4413 bij uitschakelen automatisch moeten ontladen of veilig worden afgesloten; druk ingesloten in cilinders achter terugslagkleppen of dichte ventielen; lasten die door druk omhoog worden gehouden; veren.\n\nEen lasthoudventiel (load-holding valve) op een cilinder voorkomt dat een opgeheven last valt als een slang knapt. Vergrendelen en nul aantonen gaat zoals in Veilig werken op de vloer en in het station: manometers op nul, lasten geblokkeerd, dan een startpoging.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'dump',
          title: 'Afsluit- en ontluchtingsventiel',
          teach: [
            'Pneumatische machines hebben een afsluit- en ontluchtingsventiel (dump valve) nodig: een vergrendelbaar ventiel dat de toevoer afsluit en de lucht erachter laat ontsnappen. Na een stop bouwt een softstartventiel de druk langzaam op, zodat cilinders die tijdens de stop zijn verschoven bij het herstarten niet naar hun eindstand klappen.\n\nWat je ziet bij een goede machine: één vergrendelbaar ontluchtingsventiel per machine, duidelijk gemarkeerd, met een manometer erachter.',
          ],
          ask: ['r5'],
        },
        {
          id: 'whip',
          title: 'Rondslaande slangen',
          teach: [
            'Een rondslaande slang (hose whip) is het heftige zwiepen van een slang onder druk die knapt of uit zijn koppeling schiet. Slangbreukbeveiligingen, afschermingen en een goede routing beschermen ertegen.\n\nSlangen verouderen ook als ze er goed uitzien. De Duitse DGUV-regel 113-020 adviseert hydraulische slangleidingen na hooguit zes jaar gebruik te vervangen, tenzij de fabrikant iets anders zegt. Controleer op schuren, knikken, bulten en lekken bij de geperste uiteinden; voel nooit met je hand naar lekken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'De juiste actuator kiezen',
          teach: [
            'De actuator kiezen: pneumatiek is goedkoop in aanschaf en simpel, maar draait op de duurste energie in de fabriek. Elektrische actuatoren kosten meer, maar gebruiken veel minder energie voor frequente, precieze bewegingen. Hydrauliek wint bij zeer grote krachten.\n\nHydraulische aggregaten met een vaste pomp draaien vaak de hele ploeg voor korte stukjes werk; toerengeregelde pompaandrijvingen besparen daar volgens veel praktijkverhalen een derde of meer. Een scherpe vraag: “Wat vraagt deze beweging: kracht, snelheid, posities of vasthouden?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een dubbelwerkende pneumatische cilinder, boring 50 mm en slag 200 mm, werkt op 6 bar overdruk, 20 cycli per minuut, 4.000 uur per jaar. Hij verbruikt zo’n 26.000 m³ vrije lucht per jaar. Bij 0,11 kWh per m³ en €0,15 per kWh is dat zo’n 2.900 kWh, ruwweg €430 per jaar, nog zonder lekken.',
            ask: 'Wat betekent dit voor een lijn met 40 van zulke cilinders?',
            reveal: 'Dat is zo’n €17.000 per jaar aan lucht, nog zonder lekken.\n\nEen elektrische actuator voor de drukste cilinders is het bekijken waard.',
          },
          ask: ['r1', 'r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Hoofdschakelaar uit is niet genoeg. Lucht eraf, de stempel blokkeren, checken dat de manometer op nul staat, dan pas proberen. En die slang is negen jaar oud.”',
      recall: [
        {
          q: 'De stempel van een hydraulische pers staat omhoog en de pomp is vergrendeld. Wat maakt het veilig om onder de stempel te reiken?',
          options: ['De pompmotor uitschakelen in de kast', 'Stempel blokkeren, nul druk aantonen', 'Het stuurventiel met de hand dichtzetten', 'De noodstop indrukken en vergrendelen'],
          answer: 'Stempel blokkeren, nul druk aantonen',
          why: 'Een opgeheven stempel is opgeslagen energie: hij moet mechanisch geblokkeerd zijn en de druk aantoonbaar weg, voordat iemand eronder reikt.',
        },
        {
          q: 'Een verpakkingslijn maakt duizenden snelle, precieze slagen per dag met pneumatische cilinders en kleine lasten. Wat is het meest de moeite van het bekijken waard?',
          options: ['Of elektrische actuatoren het met veel minder energie kunnen', 'Of hydrauliek op 200 bar goedkoper is', 'Of de cilinders een grotere boring kunnen krijgen', 'Of de compressor een hogere druk kan leveren'],
          answer: 'Of elektrische actuatoren het met veel minder energie kunnen',
          why: 'Pneumatiek draait op de duurste energie in de fabriek. Voor frequente, precieze bewegingen gebruiken elektrische actuatoren veel minder energie; hydrauliek wint pas bij zeer grote krachten.',
        },
        {
          q: 'Welk onderdeel voorkomt bij een cilinder die een last omhoog houdt, dat de last valt als een slang knapt?',
          options: ['Een smoorventiel', 'Een groter oliefilter', 'Een manometer', 'Een lasthoudventiel'],
          answer: 'Een lasthoudventiel',
          why: 'Een lasthoudventiel zit op de cilinder en opent alleen op een stuursignaal, dus een geknapte slang kan hem niet leeg laten lopen.',
        },
        {
          q: 'Waarom kost een pneumatische cilinder meer energie dan zijn eigen volume doet vermoeden?',
          options: ['De zuiger moet bij elke slag de stang zelf ook verplaatsen', 'De cilinder lekt altijd meer dan een hydraulische cilinder', 'Elke vulling bevat lucht op meerdere bar, een veelvoud van het volume in vrije lucht', 'De lucht moet eerst worden gedroogd bij elke slag'],
          answer: 'Elke vulling bevat lucht op meerdere bar, een veelvoud van het volume in vrije lucht',
          why: 'Een vulling op 6 bar overdruk is zo’n 7 keer het cilindervolume aan vrije lucht, en die lucht moet de compressor eerst maken.',
        },
        {
          q: 'Koppel elke norm of regel aan waar hij over gaat.',
          kind: 'match',
          pairs: [
            ['ISO 4413', 'Veiligheidseisen voor hydrauliek'],
            ['ISO 4414', 'Veiligheidseisen voor pneumatiek'],
            ['Verordening (EU) 2023/1230', 'Vervangt de Machinerichtlijn vanaf 20 januari 2027'],
          ],
          why: 'ISO 4413 en 4414 geven de regels voor vloeistof- en luchtaandrijvingen; machinebouwers gebruiken ze voor de EU-machineregels.',
        },
        {
          q: 'Welke uitspraken over het afsluit- en ontluchtingsventiel en het softstartventiel kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het softstartventiel bouwt de druk meteen volledig op', 'Het afsluit- en ontluchtingsventiel is vergrendelbaar', 'Het laat de lucht achter het ventiel ontsnappen', 'Het softstartventiel beschermt de luchtdroger', 'Het softstartventiel voorkomt dat cilinders bij het herstarten naar hun eindstand klappen'],
          answers: ['Het afsluit- en ontluchtingsventiel is vergrendelbaar', 'Het laat de lucht achter het ventiel ontsnappen', 'Het softstartventiel voorkomt dat cilinders bij het herstarten naar hun eindstand klappen'],
          why: 'Het ventiel sluit de toevoer af en laat de lucht erachter ontsnappen. Na de stop bouwt het softstartventiel de druk langzaam op, zodat verschoven cilinders niet klappen.',
        },
      ],
      practice: [
        {
          q: 'Welke energie blijft na het scheiden van een hydraulische of pneumatische machine nog over? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De hoeveelheid olie in de tank van de machine', 'Accumulatoren die nog onder druk staan', 'Druk ingesloten in cilinders achter terugslagkleppen', 'Lasten die door druk omhoog worden gehouden', 'Veren die zijn opgespannen'],
          answers: ['Accumulatoren die nog onder druk staan', 'Druk ingesloten in cilinders achter terugslagkleppen', 'Lasten die door druk omhoog worden gehouden', 'Veren die zijn opgespannen'],
          why: 'Opgeslagen energie is wat na het scheiden overblijft: accumulatoren, ingesloten druk, lasten omhoog en veren. Het olieniveau is geen energie.',
        },
      ],
      situation: {
        scene: 'Bij een meubelfabriek werd een operator geraakt door een pneumatische klem die bewoog toen hij een storing verhielp. De machine was gestopt met de noodstop en de hoofdluchtkraan was dicht. Het management vraagt je mee te doen aan het onderzoek.',
        ask: 'Waar kijk je naar?',
        model: 'Waar kon lucht ingesloten blijven nadat de hoofdkraan dicht was: tussen ventielen en cilinders, in een lokaal vat? Is er een vergrendelbaar ontluchtingsventiel dat de machine leeg laat lopen, en een softstartventiel? Vroeg de procedure voor storingen verhelpen om vergrendelen en nul aantonen, zoals ISO 4414 en onze vergrendelregels verwachten, of leunde ze op de noodstop? Verbeter dan het ontwerp en de procedure, niet alleen de training van de operator.',
        rubric: [
          'Zoekt naar ingesloten lucht en opgeslagen energie nadat de toevoer dicht was',
          'Checkt een vergrendelbaar ontluchtingsventiel en softstart zoals ISO 4414 verwacht',
          'Bevraagt de procedure en het leunen op de noodstop, en verbetert het ontwerp voor de schuldvraag',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de lucht- of olietoevoer dichtdraaien een machine niet veilig maakt, en wat wel.',
      terms: [
        { term: 'ISO 4413', def: 'De norm met algemene regels en veiligheidseisen voor hydraulische systemen en hun onderdelen.' },
        { term: 'ISO 4414', def: 'De norm met algemene regels en veiligheidseisen voor pneumatische systemen en hun onderdelen.' },
        { term: 'Opgeslagen energie', def: 'Energie die na het scheiden achterblijft, zoals druk, veren, geladen elektronica of een opgeheven last.' },
        { term: 'Lasthoudventiel', def: 'Een ventiel op een cilinder dat een last op zijn plaats houdt als een slang faalt, en alleen opent op een stuursignaal.' },
        { term: 'Afsluit- en ontluchtingsventiel', def: 'Een vergrendelbaar ventiel dat de luchttoevoer naar een machine afsluit en de lucht erachter laat ontsnappen.' },
        { term: 'Rondslaande slang', def: 'Het heftige zwiepen van een slang onder druk die knapt of uit zijn koppeling schiet.' },
      ],
    },
  ],
};
