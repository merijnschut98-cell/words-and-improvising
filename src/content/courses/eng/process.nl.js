// eng.process (NL): Procestechniek: de basis: unit operations, procesgrootheden, massa- en energiebalans, batchcycli, opschalen.
export default {
  lessons: [
    {
      id: 'eng.process.types',
      gist: 'Batch past bij veel recepten en kleine volumes, continu bij grote volumes; verblijftijd is volume gedeeld door debiet.',
      title: 'Unit operations, batch en continu',
      pre: [
        {
          q: 'Een brouwerij brouwt in een ketel, één brouwsel tegelijk. Een raffinaderij laat haar destillatiekolom (een hoge toren die ruwe olie scheidt door te koken) jarenlang doordraaien. Wat is het belangrijkste verschil in hoe ze draaien?',
          options: [
            'De brouwerij gebruikt veel meer energie per liter product',
            'De raffinaderij werkt zonder recept of vaste instellingen',
            'Er is geen echt verschil in de manier waarop ze allebei draaien',
            'De brouwerij werkt in batches; de raffinaderij draait non-stop',
          ],
          answer: 'De brouwerij werkt in batches; de raffinaderij draait non-stop',
          why: 'Een batch is een vaste hoeveelheid die stap voor stap wordt bewerkt; in een continue installatie stroomt het product de hele tijd in en uit.',
        },
      ],
      parts: [
        {
          id: 'bricks',
          title: 'De bouwstenen',
          teach: [
            'Een procesfabriek is opgebouwd uit unit operations: een klein setje fysische stappen dat overal terugkomt. Pompen, verwarmen en koelen, mengen, scheiden, drogen en reageren. Elk daarvan is een unit operation.\n\nScheiden kan op veel manieren: filtreren (door een doek of zeef), centrifugeren (snel ronddraaien zodat zware delen naar buiten vliegen), destilleren (een mengsel koken en de damp opvangen) en indampen (water wegkoken om een vloeistof in te dikken). Een zuivelfabriek, een chemische fabriek en een waterbedrijf gebruiken dezelfde bouwstenen in een andere volgorde.',
          ],
          why: [
            'De natuurkunde kent weinig manieren om iets te verplaatsen, te verwarmen, te mengen of te scheiden. Elk product vraagt dus dezelfde handelingen, alleen met andere stoffen en instellingen.',
          ],
          simpler: [
            'Denk aan een gereedschapskist met een hamer, een zaag en een boor. Elke klus gebruikt dezelfde gereedschappen in een andere volgorde. Een fabriek werkt zo: pompen, verwarmen, mengen en scheiden komen overal terug, alleen de volgorde verschilt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'batch',
          title: 'Batch: één partij tegelijk',
          teach: [
            'In een batchproces gaat een vaste hoeveelheid een vat in (een tank die voor die klus is gebouwd), wordt stap voor stap bewerkt en komt eruit als één partij, met één batchnummer.\n\nDat is flexibel en makkelijk te traceren: één batch, één registratie van wat erin ging en wat er gebeurde. Het past bij veel recepten en kleine volumes: farma, specialistische chemie, veel voeding. Het nadeel: vullen, legen en reinigen leveren niks op, en elke batch is net iets anders.',
          ],
          why: [
            'In een batch zit alles in één vat tot de klus klaar is. Wat erin zat, is daarna één afgesloten partij, en die partij kun je terugvinden.',
          ],
          simpler: [
            'Denk aan een wasmachine. Je stopt de was erin, het programma loopt stap voor stap af, en daarna haal je alles eruit en maak je de trommel weer klaar. Elke wasbeurt is een aparte partij, en tussendoor produceert de machine niets.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'continuous',
          title: 'Continu: non-stop',
          teach: [
            'In een continu proces stroomt het product non-stop in en uit. Draait het eenmaal, dan zit de installatie in een stationaire toestand: overal dezelfde temperaturen, drukken en debieten, uur na uur. Dat is efficiënt bij grote volumes: raffinaderijen, papier, bulkchemie, melkpoeder.\n\nOpstarten en stoppen duurt uren en levert product buiten spec op (off-spec): het voldoet niet aan de specificatie en moet over of goedkoop weg. Zulke fabrieken stoppen dus liever niet. Veel locaties combineren: batchgewijs mengen dat een continue vullijn voedt.',
          ],
          why: [
            'Grote apparaten hebben veel massa en warmen langzaam op of koelen langzaam af. Tot ze hun vaste temperaturen en drukken hebben, komt er product uit dat niet klopt.',
          ],
          simpler: [
            'Denk aan de verwarming in huis die ’s ochtends aanslaat. De radiatoren beginnen koud en pas na een tijd is het echt behaaglijk. Een fabriek die non-stop draait, moet ook op temperatuur komen, en zolang dat duurt klopt het product niet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'residence',
          title: 'Verblijftijd',
          teach: [
            'Verblijftijd is hoe lang het product gemiddeld in een continue stap zit: het volume van die stap gedeeld door het debiet (flow), het volume dat er per uur doorheen gaat. Een tank van 6 m³ met 3 m³ per uur erdoorheen geeft 2 uur.\n\nVraag ernaar zodra de kwaliteit van tijd afhangt: verhitten, warmhouden, reageren, bezinken. Meer debiet betekent minder verblijftijd. Duw 50% meer door dezelfde tank en elke liter zit er een derde korter in.',
            'Verblijftijd is een gemiddelde. In een geroerde tank schiet een deel in een paar minuten van inlaat naar uitlaat, terwijl een ander deel urenlang in dode hoeken hangt. Moet product een minimale tijd ergens blijven, zoals bij pasteuriseren (kiemdodend verhitten), dan ontwerp je op het snelste deel, niet op het gemiddelde.\n\nExperts discussiëren of farma van batch naar continu moet: toezichthouders zoals de Amerikaanse FDA moedigen het aan, maar auditors kennen juist de batchregistratie. Scherpe vraag: “Welke stappen zijn hier batch, welke continu, en waar raken ze elkaar?”',
          ],
          why: [
            'Wat er per uur in een tank gaat, moet er ook weer uit. Hoe groter de tank ten opzichte van die stroom, hoe langer een deeltje er gemiddeld blijft.',
            'In een geroerde tank volgt elk deeltje zijn eigen route. Sommige gaan bijna rechtstreeks naar de uitlaat, andere blijven in een hoek hangen. Het gemiddelde zegt dus niets over het snelste deeltje.',
          ],
          simpler: [
            'Denk aan een badkuip met de kraan open en de afvoer open. Is de kuip groot en loopt er weinig water door, dan blijft een druppel er lang in. Loopt er veel water door dezelfde kuip, dan is de druppel er snel weer uit.',
            'Denk aan bezoekers die door een grote markthal naar de uitgang moeten. Sommigen lopen recht door, anderen slenteren langs de kraampjes. De gemiddelde tijd in de hal klopt, maar wie het snelst is, was al lang weg.',
          ],
          example: {
            kind: 'worked',
            text: 'Een sapfabriek pasteuriseert continu: ze verhit het sap om ziektekiemen te doden. Na het verhitten stroomt het sap door een heethoudbuis (holding tube), een buis waarin het een vaste tijd heet blijft: 0,1 m³ inhoud, met 12 m³ per uur erdoorheen. Verblijftijd = 0,1 / 12 uur = 0,00833 uur = 30 seconden. Het voedselveiligheidsplan eist minstens 20 seconden op temperatuur.\n\nProductie wil naar 18 m³ per uur om meer te maken. Dan wordt de verblijftijd 0,1 / 18 uur = 20 seconden: precies op het minimum, zonder marge.\n\nEn dat is nog het gemiddelde: in het midden van een buis stroomt het sap sneller dan gemiddeld, dus het snelste sap zit er korter dan 20 seconden in. Daarom ontwerp je een heethoudbuis op het snelste deeltje, niet op het gemiddelde. In een continu proces hangen doorzet (throughput, output per uur) en verblijftijd aan elkaar: meer output vraagt een langere heethoudbuis, niet alleen een snellere pomp.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “We kunnen naar 18 kuub per uur (18 m³ per uur), maar dan zitten we precies op de minimale heethoudtijd. Niet zonder langere buis.”',
      recall: [
        {
          q: 'Een continue buffertank (een tank die de stroom tussen twee stappen gelijkmatig maakt) bevat gemiddeld 8 m³ product. Er stroomt constant 2 m³ per uur doorheen. Wat is de gemiddelde verblijftijd in de tank, in uren?',
          number: 4,
          tolerance: 0.1,
          unit: 'uur',
          why: 'Verblijftijd = volume / debiet = 8 m³ / 2 m³ per uur = 4 uur.',
        },
        {
          q: 'Welke hiervan is een unit operation?',
          options: ['Productieplanning', 'Indampen', 'Een kwaliteitsaudit', 'Een batchregistratie controleren'],
          answer: 'Indampen',
          why: 'Unit operations zijn fysische processtappen; indampen kookt water weg om een vloeistof in te dikken. Planning, audits en het controleren van registraties zijn organisatie.',
        },
        {
          q: 'Waarom doen continue installaties er alles aan om niet te stoppen?',
          options: [
            'Opstarten en stoppen duurt uren en levert product buiten spec op',
            'Na een stop moet de toezichthouder de installatie opnieuw goedkeuren',
            'Bij een stop raakt het product zijn tijdsgebonden traceerbaarheid kwijt',
            'Een stop maakt de grondstoffen voor het volgende uur onbruikbaar',
          ],
          answer: 'Opstarten en stoppen duurt uren en levert product buiten spec op',
          why: 'Een continue installatie maakt alleen goed product in stationaire toestand; elke stop kost uren om daar terug te komen, en wat je in de tussentijd maakt voldoet niet aan de specificatie.',
        },
        {
          q: 'Een farmaceutisch bedrijf maakt 40 verschillende producten in kleine volumes en moet elke partij kunnen traceren. Welke manier van produceren past het best?',
          options: [
            'Continu, omdat het opstartverlies per ton dan klein blijft',
            'Batch, omdat één batch één traceerbare registratie geeft',
            'Continu, omdat een lijn die doordraait recepten sneller wisselt',
            'Batch, omdat een vat stationair draait zonder reinigingstijd',
          ],
          answer: 'Batch, omdat één batch één traceerbare registratie geeft',
          why: 'Batch kan veel recepten en kleine volumes aan, en één batch geeft één traceerbare registratie.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke unit operation aan wat er gebeurt.',
          kind: 'match',
          pairs: [
            ['Filtreren', 'Het mengsel door een doek of zeef laten gaan'],
            ['Centrifugeren', 'Snel rondraaien, zodat zware delen naar buiten vliegen'],
            ['Destilleren', 'Een mengsel koken en de damp opvangen'],
            ['Mengen', 'Stoffen goed door elkaar brengen'],
          ],
          why: 'Elke unit operation doet één fysische handeling: zeven, uitslingeren, koken en condenseren of door elkaar brengen.',
        },
        {
          q: 'Een recept wordt in een vat gemaakt. Welke dingen kloppen voor een batchproces? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een partij krijgt één batchnummer',
            'Vullen, legen en reinigen leveren niets op',
            'De installatie draait in stationaire toestand',
            'Het past bij veel recepten en kleine volumes',
            'Het product stroomt non-stop in en uit',
          ],
          answers: [
            'Een partij krijgt één batchnummer',
            'Vullen, legen en reinigen leveren niets op',
            'Het past bij veel recepten en kleine volumes',
          ],
          why: 'Een batch is een vaste hoeveelheid met één nummer, flexibel voor veel recepten, maar de tijd tussen twee partijen levert niets op. Stationair en non-stop zijn kenmerken van continu.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelklant. De plantmanager wil 30% meer uit de continue pasteur halen, de installatie die melk verhit om kiemen te doden: “We zetten de pomp gewoon hoger.”',
        ask: 'Wat vraag je voordat ze het debiet opvoeren?',
        model: 'Wat doet 30% meer debiet met de verblijftijd in de heethoudsectie: halen we dan nog de minimale tijd op temperatuur uit het voedselveiligheidsplan? Krijgt de warmtewisselaar (heat exchanger), waar heet water de melk via dunne platen opwarmt, 30% meer melk nog op temperatuur? En is de pasteur echt de bottleneck, de traagste stap, of beperkt de vuller erna de output toch al?',
        rubric: [
          'Koppelt meer debiet aan een kortere verblijftijd (heethoudtijd)',
          'Vraagt of de verwarmingscapaciteit het hogere debiet aankan',
          'Checkt of deze stap echt de bottleneck is',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden het verschil uit tussen batch en continu produceren.',
      terms: [
        {
          term: 'Unit operation',
          def: 'Een fysische basisstap in een proces, zoals pompen, verwarmen, mengen, scheiden, drogen of reageren.',
        },
        {
          term: 'Batchproces',
          def: 'Een vaste hoeveelheid die stap voor stap in een vat wordt bewerkt en als één partij wordt vrijgegeven.',
        },
        {
          term: 'Continu proces',
          def: 'Het product stroomt non-stop in en uit en de installatie draait in stationaire toestand.',
        },
        {
          term: 'Stationaire toestand',
          def: 'Bedrijfstoestand waarin temperaturen, drukken en debieten in de tijd gelijk blijven, zodat er niks ophoopt.',
        },
        {
          term: 'Verblijftijd',
          def: 'Gemiddelde tijd dat het product in een stap zit: volume gedeeld door debiet.',
        },
      ],
    },
    {
      id: 'eng.process.diagrams',
      gist: 'Blokschema, PFD en P&ID gaan van grof naar fijn; de stroomtabel is de ontwerpbelofte, en een schema klopt alleen als het as-built is.',
      title: 'Blokschema’s, PFD’s en P&ID’s',
      pre: [
        {
          q: 'Je wilt weten welke afsluiters (valves) en meters op het stuk pijp tussen een buffertank en een vuller zitten, elk met een eigen code. Welke tekening vraag je erbij?',
          options: [
            'Het blokschema met de stappen van de hele site',
            'De stroomtabel met de ontwerpdebieten per stroom',
            'Het processchema (PFD) met de hoofdapparatuur en de hoofdleidingen',
            'De P&ID, het leiding- en instrumentatieschema',
          ],
          answer: 'De P&ID, het leiding- en instrumentatieschema',
          why: 'Alleen de P&ID toont elke leiding, afsluiter en elk instrument met zijn code. Een blokschema toont stappen, een PFD de hoofdapparatuur en een stroomtabel getallen.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie soorten schema’s',
          teach: [
            'Procesfabrieken worden beschreven in drie soorten schema’s, van grof naar fijn.\n\nEen blokschema toont elke stap als een blok met de hoofdstromen ertussen: ontvangst, pasteuriseren, vullen. Een processchema (process flow diagram, PFD) toont de hoofdapparatuur als symbolen, de hoofdleidingen en de ontwerptemperaturen en -debieten. Een P&ID, het leiding- en instrumentatieschema, toont elke leiding, afsluiter en elk instrument. Je herkent ze aan symbolen en codes.',
          ],
          why: [
            'Een tekening kan niet alles tegelijk tonen. Hoe meer detail erop staat, hoe minder je nog van het geheel ziet. Daarom heeft elk detailniveau zijn eigen schema.',
          ],
          simpler: [
            'Denk aan een stad die je van dichterbij bekijkt. Vanaf een heuvel zie je de wijken, vanaf een dak de straten, en op de stoep elke voordeur. Processchema’s werken zo: elk toont de fabriek van een andere afstand, en hoe dichterbij je komt, hoe minder je van het geheel ziet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'streams',
          title: 'Stroomtabel en codes',
          teach: [
            'Bij een PFD hoort meestal een stroomtabel (stream table): elke genummerde stroom met debiet, temperatuur, druk en samenstelling bij ontwerp. Engineers noemen het ook de warmte- en massabalans.\n\nHet is de ontwerpbelofte van de fabriek. Leg de trend van vandaag ernaast: is stroom 4 ontworpen op 20.000 kg per uur en loopt hij op 16.000, vraag dan waarom. Die ene vergelijking laat vaak zien waar de capaciteit gebleven is.',
            'Het product stroomt grofweg van links naar rechts. Productleidingen zijn dik getekend, leidingen van utilities dun. Utilities (hulpsystemen) zijn de diensten die het proces nodig heeft maar niet verkoopt, zoals stoom, koelwater of perslucht.\n\nElk apparaat heeft een apparaatcode (equipment tag), vaak gewoon tagnummer genoemd: een letter voor het type en een nummer dat vaak met het fabrieksgebied begint, zoals P-101 voor een pomp of E-201 voor een warmtewisselaar. Instrumenten werken net zo: FT 201 is een debietmeter (flow transmitter) in gebied 2.',
          ],
          why: [
            'De stroomtabel legt vast wat de ontwerpers bedoelden, voordat de fabriek draait. Zo kun je later naast elkaar leggen wat er bedoeld was en wat er nu gebeurt, en zie je waar het verschil zit.',
            'Een schema volgt de weg van het product, dus de leidingen lopen van links naar rechts. De code geeft elk apparaat één vaste naam, zodat een pomp op elke tekening en in elke melding dezelfde pomp is.',
          ],
          simpler: [
            'Denk aan de dienstregeling van de trein. Daarin staat wanneer elke trein hoort aan te komen. Vergelijk je dat met wat er vandaag echt gebeurt, dan zie je direct waar de vertraging zit. De stroomtabel doet dat voor een fabriek.',
            'Denk aan een toneelstuk. De acteurs lopen van links naar rechts over het podium, en elke rol heeft een naam. Licht en geluid zijn nodig maar worden niet verkocht. Zo zijn de utilities in een fabriek, en elk apparaat heeft zijn eigen naam.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'asbuilt',
          title: 'Klopt de tekening nog?',
          teach: [
            'Een schema klopt alleen als het ‘as-built’ is: bijgewerkt na elke wijziging. Veel schema’s zijn dat niet: een bypass die in een nachtdienst is gelegd, een leiding die jaren geleden is verwijderd.\n\nZoek in voedingsbedrijven naar een dood leidingstuk (dead leg): een kort zijtakje waar het product stilstaat. Reinigingsvloeistof komt er nauwelijks in, dus kiemen kunnen er groeien. Ze verstoppen zich in oude aanpassingen. Ervaren engineers lopen de leiding na met de P&ID in de hand voordat ze erop vertrouwen.',
          ],
          why: [
            'Een wijziging wordt eerst in de fabriek gedaan en pas later, als er tijd is, op papier gezet. Daardoor loopt de tekening achter. In een zijtak zonder stroming komt de reinigingsvloeistof niet in beweging, dus blijven resten achter.',
          ],
          simpler: [
            'Denk aan een bedrijfstelefoonlijst die niemand ooit heeft bijgewerkt. Sommige mensen zijn verhuisd, sommigen weg, en een nieuwe afdeling staat er niet op. Wie de lijst gelooft, belt de verkeerde mensen. Loop dus eerst door het kantoor en controleer wie er echt zit.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'value',
          title: 'Waardestroom en PFD',
          teach: [
            'Een Lean-consultant tekent vaak een value stream map (waardestroomkaart): stappen, wachten, voorraad en informatie. Een PFD toont de fysica: debieten, temperaturen, apparatuur. Je hebt ze allebei nodig. De waardestroomkaart laat zien waar de tijd heen gaat; de PFD wat de stroom beperkt.\n\nTypische fout: een stap verbeteren op een tekening die niet meer klopt met de fabriek. Scherpe vraag: “Is deze P&ID as-built, welke revisie is het, en wie werkt hem bij na een wijziging?”',
          ],
          why: [
            'Een waardestroomkaart meet tijd en voorraad langs de stappen, een PFD de fysieke grenzen van de apparatuur. De kaart laat zien waar product wacht, de PFD waarom het niet sneller kan.',
          ],
          simpler: [
            'Denk aan een festival. Het dagboek van een bezoeker laat zien waar de tijd heen gaat, bijvoorbeeld wachten bij de eetkraampjes. De plattegrond laat zien wat de stroom begrenst, zoals een smalle toegangsweg. Voor een beter festival heb je allebei nodig.',
          ],
          example: {
            kind: 'worked',
            text: 'Een saplijn zou ‘capaciteit verliezen’. Je begint bij het blokschema: tankpark, pasteur, buffertank, vuller. De PFD voegt het detail toe: na de heethoudbuis zit een terugloopklep (divert valve) die sap terugstuurt naar de balanstank (het kleine voedingstankje vóór de pasteur) zodra het onder zijn streeftemperatuur zakt.\n\nDe stroomtabel geeft het ontwerpdebiet naar de vuller: 15.000 kg per uur. De trend laat zien dat de terugloopklep elk uur 5 minuten openstaat. Teruggestuurd sap gaat nog een rondje in plaats van naar de vuller.\n\nDe vuller krijgt dus 15.000 × 55 / 60 = 13.750 kg per uur: 1.250 kg per uur minder dan ontwerp, zonder dat er een machine traag is. De P&ID geeft je daarna de codes van de terugloopklep en de temperatuurtransmitter, zodat je de juiste engineer kunt vragen waarom de temperatuur zakt.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk eerst in de stroomtabel. Zit stroom 7 tien procent onder ontwerp, dan vertelt de PFD je waar je moet zoeken.”',
      recall: [
        {
          q: 'Een manager wil weten welke hoofdapparaten en hoofdleidingen een nieuwe lijn krijgt, met de ontwerpdebieten en -temperaturen, maar zonder de afsluiters. Welke tekening past daarbij?',
          why: 'Een PFD zit tussen het blokschema en de P&ID in: hoofdapparatuur, hoofdleidingen en ontwerpwaarden. Het blokschema is te grof en de P&ID te fijn.',
          options: [
            'Het blokschema, met de stappen en de hoofdstromen ertussen',
            'De P&ID, met de leidingen, afsluiters en instrumenten van de lijn',
            'Het processchema (PFD), met de hoofdapparatuur en hoofdleidingen',
            'De apparatenlijst, met de codes van de apparaten in de fabriek',
          ],
          answer: 'Het processchema (PFD), met de hoofdapparatuur en hoofdleidingen',
        },
        {
          q: 'Wat geeft de stroomtabel naast een PFD je?',
          options: [
            'De code en het type van elke afsluiter en elk instrument op de lijn',
            'Het ontwerpdebiet, de temperatuur, druk en samenstelling van elke stroom',
            'De onderhoudshistorie en alle reserveonderdelen van elke pomp in de fabriek',
            'De volgorde waarin operators elk apparaat starten en weer stoppen',
          ],
          answer: 'Het ontwerpdebiet, de temperatuur, druk en samenstelling van elke stroom',
          why: 'De stroomtabel is de ontwerpbalans van de fabriek. De codes van afsluiters en instrumenten staan op de P&ID.',
        },
        {
          q: 'Waarom hebben hygiëne-engineers in een voedingsbedrijf een hekel aan een dood leidingstuk?',
          options: [
            'Het product stroomt er te snel doorheen en slijt het zijtakje',
            'Het laat de debietmeter erachter te hoog aanwijzen',
            'Het product staat er stil en de reiniging komt er nauwelijks',
            'Het maakt de P&ID veel lastiger te lezen voor nieuwe operators',
          ],
          answer: 'Het product staat er stil en de reiniging komt er nauwelijks',
          why: 'In een zijtak zonder stroming komt reinigingsvloeistof nauwelijks, dus blijven productresten achter en kunnen kiemen groeien.',
        },
        {
          q: 'Operators vertellen je dat een bypass op de P&ID jaren geleden is verwijderd. Wat betekent dat voor je analyse?',
          options: [
            'Het schema is niet as-built, dus loop de leiding na voordat je erop vertrouwt',
            'De bypass zit er waarschijnlijk nog gewoon, dus de operators vergissen zich hier',
            'Niets: operators onthouden wijzigingen vaak verkeerd, dus de tekening wint',
            'De P&ID moet worden weggegooid en opnieuw getekend',
          ],
          answer: 'Het schema is niet as-built, dus loop de leiding na voordat je erop vertrouwt',
          why: 'Ontbreekt er één wijziging, dan ontbreken er misschien meer. Check de echte installatie voordat je conclusies op de tekening baseert.',
        },
        {
          q: 'Een Lean-collega laat een waardestroomkaart zien van een lijn waar het product veel wacht. Wat laat het processchema (PFD) zien dat die kaart niet laat zien?',
          options: [
            'Hoe lang het product tussen twee stappen in voorraad staat',
            'Welke informatie tussen planning en productie heen en weer gaat',
            'Welke operator welke stap op welke dienst uitvoert',
            'Welke apparatuur, debieten en temperaturen de stroom begrenzen',
          ],
          answer: 'Welke apparatuur, debieten en temperaturen de stroom begrenzen',
          why: 'De waardestroomkaart toont tijd, wachten en voorraad. De fysieke grenzen, zoals debiet en temperatuur van de apparaten, staan op de PFD.',
        },
      ],
      practice: [
        {
          q: 'Je leest een processchema. Koppel elk teken aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Een dikke lijn', 'Een productleiding'],
            ['Een dunne lijn', 'Een leiding voor utilities'],
            ['P-101', 'Een pomp'],
            ['E-201', 'Een warmtewisselaar'],
          ],
          why: 'Productleidingen tekent men dik, utilities dun. De letter van een apparaatcode zegt het type: P voor pomp, E voor warmtewisselaar.',
        },
        {
          q: 'Een saplijn zou capaciteit verliezen. Zet de tekeningen in de volgorde waarin je ze gebruikt, van overzicht naar detail.',
          kind: 'order',
          items: [
            'Blokschema: welke stappen zitten in de lijn',
            'Processchema: waar zit de apparatuur die erbij hoort',
            'Stroomtabel: wat zou het debiet moeten zijn',
            'P&ID: welke afsluiter en meter hoort bij het probleem',
          ],
          why: 'Je gaat van grof naar fijn: eerst de stappen, dan de apparatuur, dan de ontwerpwaarden en pas daarna de codes van afsluiters en meters.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelklant om naar de verliezen op de yoghurtlijn te kijken. De engineering manager geeft je een PFD uit 2014 en zegt: “Alles wat je nodig hebt staat erop.”',
        ask: 'Wat vraag je voordat je de tekening gebruikt?',
        model: 'Is deze PFD sinds 2014 bijgewerkt, en wat is er sindsdien aan de lijn veranderd? Is er een stroomtabel, zodat we ontwerpdebieten met de trends van nu kunnen vergelijken? En kunnen we samen de lijn nalopen met de P&ID, om te checken op nieuwe bypasses, verwijderde apparatuur en dode leidingstukken die niet op de tekening staan?',
        rubric: [
          'Vraagt of de tekening as-built is en welke wijzigingen ontbreken',
          'Wil de stroomtabel om ontwerp met werkelijke debieten te vergelijken',
          'Stelt voor de lijn na te lopen met de P&ID voordat je erop vertrouwt',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden het verschil uit tussen een blokschema, een PFD en een P&ID, en wanneer je welke gebruikt.',
      terms: [
        {
          term: 'Blokschema',
          def: 'Het grofste processchema: elke stap als blok met de hoofdstromen ertussen.',
        },
        {
          term: 'Processchema',
          def: 'PFD: de hoofdapparatuur als symbolen, de hoofdleidingen en de ontwerpdebieten en -temperaturen.',
        },
        {
          term: 'Stroomtabel',
          def: 'Tabel bij een PFD met ontwerpdebiet, temperatuur, druk en samenstelling van elke genummerde stroom.',
        },
        {
          term: 'Apparaatcode',
          def: 'De code van een apparaat: een typeletter plus een nummer dat vaak met het gebied begint, zoals P-101 voor een pomp.',
        },
        {
          term: 'Utilities',
          def: 'De hulpsystemen die het proces nodig heeft maar niet verkoopt, zoals stoom, koelwater of perslucht.',
        },
        {
          term: 'Dood leidingstuk',
          def: 'Een kort zijtakje van een leiding waar het product stilstaat en de reiniging nauwelijks komt.',
        },
      ],
    },
    {
      id: 'eng.process.buffers',
      gist: 'Een buffertank tussen batch en continu vangt het verschil op: gemiddeld moet de aanvoer minstens de afname halen, en het niveau mag schommelen.',
      title: 'Buffertanks tussen batch en continu',
      pre: [
        {
          q: 'Een batchmenger levert elke 2 uur 6 m³ in een tank. Een continue vuller haalt het product uit die tank. Wat is het hoogste constante debiet dat de vuller kan afnemen zonder dat de tank langzaam leegloopt?',
          options: ['6 m³ per uur', '12 m³ per uur', '2 m³ per uur', '3 m³ per uur'],
          answer: '3 m³ per uur',
          why: 'Gemiddeld levert de menger 6 m³ / 2 uur = 3 m³ per uur. Neem je meer af, dan verliest de tank elke cyclus volume.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Twee regels voor de buffer',
          teach: [
            'Veel fabrieken combineren batch- en continue stappen. Een batchmenger levert met horten en stoten, een hele batch tegelijk; een continue vuller of droger wil een gelijkmatige stroom. Een buffertank (surge tank) zit ertussen en vangt het verschil op.\n\nTwee regels. Gemiddeld moet de batchkant minstens leveren wat de continue kant afneemt: batchvolume / cyclustijd. En de tank moet de schommeling binnen één cyclus aankunnen, plus marge voor een batch die te laat is.',
          ],
          why: [
            'Een batchmenger levert in horten en stoten, een vuller wil een gelijkmatige stroom. Alleen als er gemiddeld evenveel in als uit gaat, blijft een tussentank op niveau, en dan vangt hij de schokken op.',
          ],
          simpler: [
            'Denk aan een regenton tussen de dakgoot en de gieter. Het regent in buien, maar je wilt je planten gelijkmatig water geven. Dat lukt alleen als er over een langere tijd gemiddeld evenveel water in de ton komt als je eruit haalt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'swing',
          title: 'De schommeling',
          teach: [
            'De schommeling is wat het niveau binnen één cyclus doet. Stel: een batch van 6 m³ wordt in 15 minuten ingepompt terwijl de vuller 4 m³ per uur afneemt. In die 15 minuten komt er 6 m³ in en gaat er 1 m³ uit: het niveau stijgt 5 m³. Daarna zakt het weer tot de volgende batch.\n\nAlleen het bruikbaar volume telt: het deel tussen het minimumniveau, waaronder de pomp lucht zou zuigen, en het maximumniveau, dat ruimte laat voor schuim.',
          ],
          why: [
            'Tijdens het overpompen komt er veel meer in dan er uitgaat, dus het niveau stijgt. Daarna gaat er alleen nog product uit, dus het zakt. De tank moet beide bewegingen kunnen volgen binnen zijn grenzen.',
          ],
          simpler: [
            'Denk aan een kopje koffie. Je schenkt niet tot de rand, want dan morst het, en je drinkt niet tot de laatste druppel, want daar zit het bezinksel. Bruikbaar is alleen wat tussen die grenzen zit.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'level',
          title: 'Niveauregeling die dempt',
          teach: [
            'De niveauregelaar op een buffertank moet het niveau niet strak vasthouden. Doet hij dat wel, dan gaat elke golf van de batchkant meteen door naar de uitstroom, en krijgt de vuller precies de schokken die de tank moest opvangen.\n\nMiddelende niveauregeling (averaging level control) doet het omgekeerde: ze laat het niveau tussen twee grenzen schommelen en verandert de uitstroom maar langzaam. Regeltechnici noemen dat de echte taak van de tank: schommelingen dempen.',
          ],
          why: [
            'Een regelaar die het niveau strak vasthoudt, past de uitstroom bij elke golf van de menger aan. Zo geeft hij de golf dóór aan de vuller. Laat je het niveau bewegen, dan neemt de tank de golf op.',
          ],
          simpler: [
            'Denk aan de schokdemper van een auto. Een kuil in de weg laat het wiel flink op en neer gaan, maar de inzittenden voelen er weinig van. De buffertank is een schokdemper voor de stroom: de golf blijft in de tank en gaat niet door.',
          ],
          ask: ['r2'],
        },
        {
          id: 'time',
          title: 'Buffer is ook wachttijd',
          teach: [
            'Een buffer is ook tijd. Bruikbaar volume gedeeld door het afnamedebiet zegt hoe lang de continue kant doordraait als de batchkant stopt: 12 m³ bruikbaar bij 4 m³ per uur geeft 3 uur.\n\nMaar product mag niet eeuwig staan. Veel voedingsbedrijven hanteren een maximale wachttijd (hold time limit): de langste tijd dat product mag wachten voordat het gebruikt, opnieuw gekoeld of opnieuw behandeld moet worden. Het voedselveiligheidsplan van de site legt dat getal vast. Een grotere tank betekent ook meer product dat bij het reinigen weg moet.',
            'Experts discussiëren over buffers. Lean zegt dat voorraad problemen verbergt: los de late batches op in plaats van een grotere tank te kopen. Procesengineers antwoorden dat sommige variatie ingebouwd is, omdat een batch in één keer binnenkomt, en dat een buffer de goedkoopste manier is om die op te vangen.\n\nBeide hebben deels gelijk: maak de buffer groot genoeg voor de ingebouwde schommeling en los de vertragingen op. Scherpe vraag: “Als de volgende batch een uur te laat is, hoe lang draait de vuller dan nog?”',
          ],
          why: [
            'Product dat in een tank wacht, veroudert, en bij stilstand kunnen kiemen groeien. Hoe groter de tank ten opzichte van de afname, hoe langer het gemiddelde product er staat.',
            'Een late batch is een verschuiving in tijd. Een buffer vangt die op door voorraad op te offeren, de oplossing van de vertraging zelf haalt de oorzaak weg. Beide kosten iets, op een andere plek.',
          ],
          simpler: [
            'Denk aan een zuivelschap in de supermarkt met een houdbaarheidsdatum. Staat er veel voorraad, dan staat een pak langer op het schap voordat het verkocht wordt. Zo is het met product in een grote tank: het wacht langer.',
            'Denk aan een wachtkamer bij de huisarts. Een ruime wachtkamer vangt het drukke uur op, maar lost niet op dat de arts steeds te laat begint. Een buffer en het oplossen van de vertraging doen allebei hun deel.',
          ],
          example: {
            kind: 'faded',
            text: 'Een sausmenger maakt elke 90 minuten 6 m³ en pompt dat in 15 minuten in een buffertank. Een continue vuller neemt constant 4 m³ per uur af. Gemiddelde aanvoer: 6 gedeeld door 1,5 uur is 4 m³ per uur, precies de afname.\n\nTijdens het overpompen van 15 minuten komt er 6 m³ in en gaat er 1 m³ uit, dus het niveau stijgt 5 m³. In de resterende 75 minuten haalt de vuller die 5 m³ er weer uit. De tank heeft 7 m³ bruikbaar volume.',
            ask: 'Is 7 m³ genoeg voor de schommeling plus een batch die een uur te laat komt? En wat betekent het dat aanvoer en afname precies gelijk zijn?',
            reveal: 'Nee. Een uur vertraging kost 4 m³ afname, dus de tank heeft 5 + 4 = 9 m³ bruikbaar volume nodig, boven het minimumniveau.\n\nOmdat aanvoer en afname gelijk zijn, haal je een late batch nooit meer in: na een vertraging blijft de tank voorgoed lager. De menger heeft reservecapaciteit nodig, bijvoorbeeld een kortere cyclus.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Regel die niveaukring niet strak af. De tank is er om te schommelen; laat hem.”',
      recall: [
        {
          q: 'Een fabriek ziet dat de continue vuller gemiddeld meer afneemt dan de batchmenger levert. Iemand stelt voor de buffertank groter te maken. Wat zeg je?',
          why: 'Een tank vangt schommelingen op, geen structureel tekort. Neemt de vuller gemiddeld meer af dan er binnenkomt, dan loopt ook een grotere tank uiteindelijk leeg.',
          options: [
            'Dat helpt voorgoed: een grote tank vangt ieder verschil tussen aanvoer en afname op',
            'Dat helpt maar een tijd: gemiddeld moet de aanvoer minstens de afname halen',
            'Dat helpt niet: een buffertank doet niets met het verschil in snelheid',
            'Dat helpt als de tank ook een snellere pomp krijgt voor de aanvoer',
          ],
          answer: 'Dat helpt maar een tijd: gemiddeld moet de aanvoer minstens de afname halen',
        },
        {
          q: 'Een buffertank bevat nu 14 m³, maar onder 2 m³ zou de pomp lucht zuigen. Een vuller neemt 3 m³ per uur af. Door welk volume deel je de afname om te weten hoe lang de vuller doordraait als de batchkant stilvalt?',
          options: [
            'De 14 m³ die er nu in zit',
            'De 12 m³ boven het minimumniveau',
            'De 2 m³ onder het minimumniveau',
            'De volledige inhoud van de tank tot het maximumniveau',
          ],
          answer: 'De 12 m³ boven het minimumniveau',
          why: 'Alleen het volume boven het minimumniveau telt: 14 − 2 = 12 m³. Gedeeld door de afname van 3 m³ per uur geeft dat 4 uur.',
        },
        {
          q: 'Waarom krijgt een buffertank tussen een batchmenger en een vuller middelende niveauregeling in plaats van strakke niveauregeling?',
          options: [
            'Middelende regeling houdt het niveau de hele tijd precies op het setpoint',
            'Strakke regeling zou een veel duurdere niveausensor nodig hebben',
            'Strakke regeling geeft elke golf van de menger meteen door aan de vuller',
            'Middelende regeling laat de tank tussen batches leeglopen zonder alarm',
          ],
          answer: 'Strakke regeling geeft elke golf van de menger meteen door aan de vuller',
          why: 'De tank is er om schommelingen op te vangen. Het niveau laten bewegen en de uitstroom langzaam aanpassen houdt de vuller rustig.',
        },
        {
          q: 'Een bedrijf wil een buffertank voor een gepasteuriseerd product ‘voor de zekerheid’ twee keer zo groot maken. Wat is het belangrijkste nadeel om op tafel te leggen?',
          options: [
            'Het product kan langer wachten dan de maximale wachttijd, en bij het reinigen moet er meer weg',
            'De vuller erachter krijgt een minder gelijkmatige stroom product, omdat een grote tank slechter dempt',
            'De vuller kan bij een storing aan de batchkant korter doordraaien dan met de kleinere tank',
            'Het bruikbaar volume wordt kleiner, omdat het minimumniveau van de pomp meegroeit',
          ],
          answer: 'Het product kan langer wachten dan de maximale wachttijd, en bij het reinigen moet er meer weg',
          why: 'Een buffer is ook wachttijd: product veroudert, kan de maximale wachttijd uit het voedselveiligheidsplan overschrijden, en bij het reinigen zit er meer product in de tank.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Schommeling', 'Wat het niveau doet binnen één cyclus'],
            ['Bruikbaar volume', 'Het deel tussen minimum- en maximumniveau'],
            ['Minimumniveau', 'Daaronder zuigt de pomp lucht'],
            ['Maximumniveau', 'Laat ruimte over voor schuim'],
          ],
          why: 'De schommeling is de beweging van het niveau, het bruikbare volume de ruimte tussen twee grenzen: onderaan voor de pomp, bovenaan voor schuim.',
        },
        {
          q: 'Je bepaalt hoe groot een buffertank moet zijn. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Check of de aanvoer gemiddeld de afname haalt',
            'Bepaal de schommeling binnen één cyclus',
            'Tel marge op voor een batch die te laat is',
            'Controleer dat het product niet langer wacht dan de maximale wachttijd',
          ],
          why: 'Eerst moet de aanvoer gemiddeld genoeg zijn, daarna de schommeling en de marge erbij, en tot slot controleer je of een grotere tank het product niet te lang laat wachten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een soepfabrikant. De continue vullijn stopt meerdere keren per dienst omdat de buffertank leegloopt. De productiemanager wil de tank van 8 m³ vervangen door een van 20 m³.',
        ask: 'Wat vraag je voordat de grotere tank besteld wordt?',
        model: 'Levert de mengkant gemiddeld genoeg: wat zijn de batchgrootte en de echte cyclustijd, inclusief wachten, tegenover de afname van de vuller? Loopt de tank leeg door een late batch of door de schommeling binnen de cyclus? Hoe wordt het niveau geregeld, strak of middelend? En wat is de maximale wachttijd van deze soep in de tank, die een tank van 20 m³ misschien overschrijdt?',
        rubric: [
          'Vergelijkt de gemiddelde batchaanvoer met de continue afname',
          'Scheidt schommeling binnen een cyclus van late batches',
          'Vraagt naar de niveauregeling en de maximale wachttijd',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe je een buffertank tussen een batchmenger en een continue vuller dimensioneert.',
      terms: [
        {
          term: 'Buffertank',
          def: 'Een tank tussen twee stappen die verschillen in debiet opvangt, bijvoorbeeld tussen een batchmenger en een continue vuller.',
        },
        {
          term: 'Bruikbaar volume',
          def: 'Het deel van een tank tussen het minimumniveau, waar de pomp lucht zou zuigen, en het maximumniveau.',
        },
        {
          term: 'Middelende niveauregeling',
          def: 'Niveauregeling die het niveau tussen grenzen laat schommelen en de uitstroom langzaam aanpast, om schommelingen te dempen.',
        },
        {
          term: 'Maximale wachttijd',
          def: 'De langste tijd dat product in een tank mag wachten voordat het gebruikt of opnieuw behandeld moet worden, vastgelegd in het voedselveiligheidsplan.',
        },
      ],
    },
    {
      id: 'eng.process.continuous',
      gist: 'Bij continu kosten wissels en opstarten product: de mengfase is vaak één tot twee keer de lijninhoud, en campagnes beperken het verlies.',
      title: 'Batch of continu: lijninhoud, opstarten en omstellen',
      pre: [
        {
          q: 'Een continue saplijn bevat 2.000 liter product tussen menger en vuller. Bij elke wissel naar een ander sap mengt een deel daarvan met het volgende sap. Waar komen de kosten van een omstelling vooral vandaan?',
          options: [
            'Het gemengde product dat afgewaardeerd of weggegooid moet worden',
            'De tijd die de operators nodig hebben om de etiketten op de vuller te wisselen',
            'Extra slijtage van pompen en afsluiters tijdens de wissel',
            'De energie die nodig is om de lijn tijdens de wissel op temperatuur te houden',
          ],
          answer: 'Het gemengde product dat afgewaardeerd of weggegooid moet worden',
          why: 'In een continue lijn mengt het product dat in de apparatuur zit bij een wissel met het volgende product; dat gemengde deel gaat verloren of wordt goedkoop verkocht.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Batch of continu kiezen',
          teach: [
            'Batch of continu is een keuze met getallen erachter. Continu past bij grote volumes, weinig producten en constante kwaliteit. Batch past bij veel recepten, kleine volumes en strenge traceerbaarheid per partij.\n\nEen sleutelgetal is de lijninhoud (hold-up): de hoeveelheid product die op elk moment in de apparatuur zit, in leidingen, tanks en warmtewisselaars. Een grote lijninhoud betekent veel product dat risico loopt bij elke start, stop of wissel. Procesintensivering (process intensification), kleinere continue apparatuur bouwen, draait deels om het verkleinen daarvan.',
          ],
          why: [
            'Een continue fabriek betaalt bij elke start, stop of wissel voor het product dat dan in de apparatuur zit. Hoe minder wissels en hoe minder lijninhoud, hoe kleiner dat verlies. Dat is waarom continu bij weinig producten past.',
          ],
          simpler: [
            'Denk aan een tuinslang vol water. Draai je de kraan dicht en wil je iets anders erdoor laten lopen, dan zit de slang nog vol met het oude. Hoe langer en dikker de slang, hoe meer er nog in zit en hoe meer er bij een wissel verloren gaat.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'interface',
          title: 'De mengfase bij een wissel',
          teach: [
            'Bij een productwissel op een continue lijn wordt het oude product weggedrukt door water of door het volgende product. Waar ze elkaar raken ontstaat een mengfase (product interface): een zone gemengd product dat het een noch het ander is. Het gaat naar een lagere kwaliteit, naar diervoer of naar afval.\n\nAls vuistregel is de mengfase vaak één tot twee keer de lijninhoud, afhankelijk van leidinglengte en debiet; de eigen registraties van de fabriek geven het echte getal.',
          ],
          why: [
            'Het product in de leiding stroomt als één kolom. Waar het nieuwe product het oude raakt, vermengen ze door de stroming zelf. Die zone is het niet het ene en niet het andere.',
          ],
          simpler: [
            'Denk aan een verfroller die eerst geel was en nu blauw moet verven. De stroken aan het begin worden groen, omdat geel en blauw door elkaar lopen. Pas na een tijd verft de roller zuiver blauw. Die groene zone is de mengfase.',
          ],
          ask: ['r0'],
        },
        {
          id: 'campaign',
          title: 'Opstarten en campagnes',
          teach: [
            'Opstarten kost ook. Een droger of indamper kan uren nodig hebben om in stationaire toestand te komen, en wat hij intussen maakt is buiten spec. Dat opstartverlies is vaak groter dan het verlies van een hele batch.\n\nDaarom groeperen continue fabrieken producten in een campagne: een reeks gelijke of verwante producten vóór de volgende wissel of stop. Langere campagnes geven minder verlies, maar meer voorraad per product.',
          ],
          why: [
            'Een droger of indamper heeft veel metaal en inhoud die eerst op temperatuur moeten komen. Daarna pas klopt het product. Elke start kost dus een vaste aanloop, en minder starts betekent minder aanloop.',
          ],
          simpler: [
            'Denk aan een bakoven. Opwarmen kost tijd en energie, en de broden aan het begin zijn niet goed. Bak je alles achter elkaar in dezelfde sessie, dan betaal je de aanloop niet telkens opnieuw. Zet je de oven steeds aan en uit, dan wel.',
          ],
          example: {
            kind: 'faded',
            text: 'Een continue saplijn heeft een lijninhoud van 2.000 liter. Volgens de registraties gaat bij elke productwissel ongeveer 1,5 keer de lijninhoud naar een lagere kwaliteit: 3.000 liter per omstelling. De huidige planning heeft 8 wissels per week: samen 24.000 liter per week.\n\nDe planning stelt campagnes voor: eerst alle sinaasappel, dan appel, dan multifruit, zodat er nog maar 3 wissels per week zijn.',
            ask: 'Waar zit de winst van het campagneplan, en wat moet de planning daar tegenover accepteren?',
            reveal: 'De winst zit in minder wissels: 3 × 3.000 = 9.000 liter per week gaat nog verloren in plaats van 24.000. Dat is 15.000 liter per week minder, en bij 48 productieweken 720.000 liter per jaar.\n\nDaar staat tegenover dat elk sap minder vaak gemaakt wordt, dus het magazijn moet meer voorraad van elk sap houden om de dagen ertussen te overbruggen, en spoedorders wachten langer op hun plek.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'trace',
          title: 'Traceren en de business case',
          teach: [
            'Traceren werkt ook anders. Een batch heeft één nummer. In een continue lijn wordt een partij vaak in tijd gedefinieerd: alles wat tussen 08:00 en 12:00 gemaakt is, bijvoorbeeld. Met de farmarichtlijn ICH Q13 (2022) mag een continu proces een batch definiëren met een hoeveelheid materiaal of met de looptijd bij een vast debiet.\n\nBij een verstoring rekenen engineers met de verblijftijd uit welk product op dat moment passeerde, en leiden ze alleen dat deel om.',
            'Experts discussiëren of omschakelen naar continu loont. Leveranciers wijzen op kleinere apparatuur en constantere kwaliteit; plantmanagers op opstartverliezen en de vaardigheden die nodig zijn. Het antwoord hangt af van het volume per product en het aantal wissels.\n\nTypische fout: een business case die de apparatuur telt maar niet de mengfase en het opstartverlies. Scherpe vraag: “Hoeveel kg verliezen we per opstart en per wissel, en hoeveel per jaar?”',
          ],
          why: [
            'Zonder vaste batch moet je zelf bepalen welk stuk product bij welke tijd hoort. Bij een verstoring zie je dan welk deel van de stroom geraakt is en keer je alleen dat deel af.',
            'Een business case telt wat je koopt, en dat is de apparatuur. Het verlies bij wissels en starts is verspreid over het jaar en staat op geen offerte, dus het wordt makkelijk vergeten.',
          ],
          simpler: [
            'Denk aan een rivier waar iemand vervuiling in gooit. Je weet wanneer het begon, en door de stroomsnelheid weet je waar de vervuiling nu zit. Daarom sluit je alleen dat stuk water af, en niet de hele rivier.',
            'Denk aan het kopen van een koelkast waarbij je alleen naar de prijs kijkt. Stroomverbruik en reparaties staan niet op de factuur, maar komen later wel. Een business case die alleen de apparatuur telt, maakt dezelfde fout.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke smaakwissel spoelt anderhalve lijninhoud door het putje. Plan in campagnes.”',
      recall: [
        {
          q: 'Een continue lijn met een lijninhoud van 1.200 liter wisselt van product. Hoeveel product gaat bij zo’n wissel ongeveer naar lagere kwaliteit?',
          why: 'Het oude product wordt weggeduwd, en waar oud en nieuw elkaar raken ontstaat een mengfase. Als vuistregel is die één tot twee keer de lijninhoud.',
          options: [
            'Bijna niets, want een goede wissel verliest geen product',
            'Ongeveer een tiende van de lijninhoud, dus 120 liter',
            'Zo’n één tot twee keer de lijninhoud: 1.200 tot 2.400 liter',
            'Ruim vijf keer de lijninhoud, want de hele lijn moet eerst leeg',
          ],
          answer: 'Zo’n één tot twee keer de lijninhoud: 1.200 tot 2.400 liter',
        },
        {
          q: 'Een continue sproeidroger heeft na elke start 2,5 uur nodig om stationair te draaien en maakt intussen poeder buiten spec. Welke ingreep verlaagt dit opstartverlies het meest?',
          options: [
            'De droger ’s nachts uitzetten om energie te besparen',
            'Een tweede, kleinere buffertank achter de droger plaatsen',
            'Langere campagnes, zodat de droger minder vaak start',
            'Vaker kleinere productwissels plannen om de voorraad laag te houden',
          ],
          answer: 'Langere campagnes, zodat de droger minder vaak start',
          why: 'Elke start kost ongeveer 2,5 uur poeder buiten spec, dus het aantal starts bepaalt het verlies. Een langere campagne betekent minder starts en wissels, tegen meer voorraad van elk product.',
        },
        {
          q: 'Hoe kan een continu farmaceutisch proces volgens de richtlijn ICH Q13 een batch definiëren?',
          options: [
            'Als de inhoud van één vat, net zoals dat bij batchproductie gaat',
            'Met de gemiddelde verblijftijd van het product in de installatie',
            'Dat kan niet: een continu proces heeft volgens de richtlijn geen batches',
            'Met een hoeveelheid materiaal of met looptijd bij vast debiet',
          ],
          answer: 'Met een hoeveelheid materiaal of met looptijd bij vast debiet',
          why: 'ICH Q13 laat een continu proces een batch definiëren met de hoeveelheid in- of uitgaand materiaal, of met de looptijd bij een vastgelegd massadebiet, zodat partijen toch te traceren en vrij te geven zijn.',
        },
        {
          q: 'Een fabriek overweegt een nieuwe continue lijn. Voor welk van deze producten zou je die eerder bouwen dan een batchlijn?',
          options: [
            'Eén melkpoeder van 30.000 ton per jaar, weinig receptwissels',
            'Veertig speciale coatings van maar een paar ton per stuk per jaar',
            'Een nieuw medicijn in klinische studies, in kleine partijen gemaakt',
            'Seizoenssauzen waarvan het recept na een paar weken verandert',
          ],
          answer: 'Eén melkpoeder van 30.000 ton per jaar, weinig receptwissels',
          why: 'Groot volume en weinig wissels houden het opstart- en mengfaseverlies per ton klein, en daar verdient continu zich terug.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek kiest tussen batch en continu. Welke dingen pleiten voor continu? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Strenge traceerbaarheid per partij',
            'Een groot volume van één product',
            'Veel verschillende recepten in kleine volumes',
            'Weinig productwissels',
            'Vaak starten en stoppen',
          ],
          answers: ['Een groot volume van één product', 'Weinig productwissels'],
          why: 'Continu loont bij groot volume en weinig wissels. Veel recepten en strenge partijtraceerbaarheid passen bij batch, en vaak starten en stoppen is voor een continue fabriek juist het duurste.',
        },
        {
          q: 'Maak de zin af.',
          kind: 'gap',
          text: 'Een reeks gelijke producten vóór de volgende wissel heet een ___.',
          accept: ['campagne'],
          choices: ['campagne', 'batch', 'cyclus', 'recept'],
          why: 'Een campagne is een reeks gelijke of verwante producten achter elkaar, zodat de lijn minder vaak wisselt of stopt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in zuivelingrediënten. Een leverancier stelt voor drie batchmengers te vervangen door één continue menglijn, en de business case toont 30% lagere apparatuurkosten.',
        ask: 'Wat vraag je voordat de case naar de directie gaat?',
        model: 'Hoeveel producten en wissels per week zou de continue lijn draaien, en hoe groot is de lijninhoud? Hoeveel product gaat er per wissel en per opstart naar een lagere kwaliteit, en zit dat in de case? Hoe definiëren en traceren we een partij? En kunnen campagnes het aantal wissels laag houden zonder dat onze voorraad uit de hand loopt?',
        rubric: [
          'Vraagt naar het aantal wissels en de lijninhoud van de nieuwe lijn',
          'Wil mengfase- en opstartverliezen in de business case',
          'Brengt de partijdefinitie en de afweging campagne tegen voorraad in',
        ],
      },
      sayIt: 'Leg een commercieel manager in 60 seconden uit waarom een continue lijn bij elke wissel en elke opstart product verliest.',
      terms: [
        {
          term: 'Lijninhoud',
          def: 'De hoeveelheid product die op elk moment in de apparatuur zit: in leidingen, tanks en warmtewisselaars.',
        },
        {
          term: 'Mengfase',
          def: 'De zone gemengd product waar het ene product het volgende raakt bij een wissel; die wordt afgewaardeerd of gaat verloren.',
        },
        {
          term: 'Opstartverlies',
          def: 'Product buiten spec dat een continue installatie maakt terwijl ze na een start naar stationaire toestand toewerkt.',
        },
        {
          term: 'Campagne',
          def: 'Een reeks gelijke of verwante producten vóór de volgende wissel of stop, om omstel- en opstartverlies te beperken.',
        },
      ],
    },
    {
      id: 'eng.process.variables',
      gist: 'Vraag bij elke meting wat de meter echt toont, zoals overdruk of absolute druk, volumedebiet of massadebiet.',
      title: 'Druk, debiet, niveau en temperatuur',
      pre: [
        {
          q: 'Een manometer (drukmeter) op een tank onder vacuüm wijst −0,4 bar aan. Zoals bijna alle manometers meet hij ten opzichte van de buitenlucht. De fabriek ligt op zeeniveau, waar de lucht zelf zo’n 1 bar drukt. Wat is ongeveer de absolute druk in de tank?',
          options: [
            '−0,4 bar, hetzelfde',
            'Ongeveer 0,4 bar',
            'Ongeveer 0,6 bar',
            'Ongeveer 1,4 bar',
          ],
          answer: 'Ongeveer 0,6 bar',
          why: 'Absolute druk = overdruk + ongeveer 1 bar atmosferische druk = −0,4 + 1 = ongeveer 0,6 bar. Een negatieve overdruk betekent onder de buitenlucht, niet onder nul.',
        },
      ],
      parts: [
        {
          id: 'pressure',
          title: 'Overdruk en absolute druk',
          teach: [
            'Vier grootheden sturen de meeste procesfabrieken: druk, temperatuur, debiet en niveau. Druk is kracht per oppervlak, in bar (of kPa; psi op Amerikaanse apparatuur). Overdruk (gauge pressure), geschreven als bar(g), meet je ten opzichte van de buitenlucht; absolute druk, bar(a), ten opzichte van volledig vacuüm.\n\nOp zeeniveau drukt de lucht zelf zo’n 1 bar, dus absoluut = overdruk + ongeveer 1 bar. Vacuüm zie je als negatieve overdruk of lage absolute druk. Noemt iemand een druk, vraag dan welke.',
          ],
          why: [
            'De meeste manometers vergelijken de druk in het vat met de lucht buiten het vat. Wat ze tonen is dus een verschil. Pas als je de luchtdruk erbij optelt, krijg je de absolute druk.',
          ],
          simpler: [
            'Denk aan een bandenspanningsmeter. Een lege band wijst nul aan, maar er zit gewoon lucht in, met de druk van de buitenlucht. De meter toont alleen het verschil met buiten. De echte druk is dat getal plus de luchtdruk.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'massflow',
          title: 'Volume of massa',
          teach: [
            'Debiet (flow) is volume per tijd (m³/h, liter per minuut) of massa per tijd (kg/h, ton per uur). Massadebiet = volumedebiet × dichtheid (density), de massa van één kubieke meter.\n\nWater is zo’n 1.000 kg/m³, dus 1 m³/h water is ongeveer 1.000 kg/h; een siroop van 1.250 kg/m³ geeft 1.250 kg/h. Recepten en balansen rekenen in kilo’s, dus vraag wat een meter echt toont: volume of massa.',
          ],
          why: [
            'Een meter kan alleen meten wat hij fysiek ziet langskomen: een volume per tijd, of een snelheid. Massa is volume maal het gewicht van één kubieke meter, dus zonder die dichtheid ken je de massa niet.',
          ],
          simpler: [
            'Denk aan een zak aardappels en een zak veren van dezelfde grootte. Het volume is gelijk, het gewicht niet. Wil je weten hoeveel kilo er in een zak zit, dan moet je weten hoe zwaar het spul per zak is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'meters',
          title: 'Welke debietmeter?',
          teach: [
            'Gangbare debietmeters. Een magnetisch-inductieve meter meet de snelheid van een vloeistof die stroom geleidt, dus hij faalt op heel zuiver water of olie. Een Coriolismeter laat een buis trillen en leest de verdraaiing die de stromende massa geeft: hij meet direct massa, op zo’n 0,1%, maar kost duizenden euro’s. Vortex- en drukverschilmeters lezen snelheid of drukverlies bij een vernauwing.\n\nEen meter is zo goed als zijn laatste kalibratie (calibration): de controle tegen een bekende referentie.',
          ],
          why: [
            'Elke debietmeter gebruikt een ander natuurverschijnsel. Een magnetische meter heeft een vloeistof nodig die stroom geleidt, een Coriolismeter voelt de massa aan de trilling. Het verschijnsel bepaalt wat de meter kan en waar hij faalt.',
          ],
          simpler: [
            'Denk aan een keukenweegschaal en een maatbeker. De weegschaal meet direct het gewicht, de maatbeker alleen het volume. Elke meter heeft zijn eigen manier en zijn eigen valkuil, en een weegschaal die niet is afgesteld, geeft een verkeerd getal.',
          ],
          ask: ['r2'],
        },
        {
          id: 'leveltemp',
          title: 'Niveau en temperatuur',
          teach: [
            'Niveau meet je met een druksensor onderin, een radar van bovenaf of een vlotter.\n\nEen druksensor meet eigenlijk het gewicht van de vloeistofkolom erboven. Wijkt de dichtheid af van waar hij op is ingesteld, dan klopt de hoogte niet, al klopt de massa die eruit volgt nog wel. Schuim kan een radar foppen, en kleverig product laat een vlotter vastlopen. Leest een niveau raar, vraag dan op welk principe de meter werkt.',
            'Temperatuur: een verschil van 1 °C is gelijk aan 1 K (kelvin, de schaal die bij het absolute nulpunt begint), dus warmtesommen met verschillen mogen in °C.\n\nDe meeste sensoren zijn een Pt100, een platina weerstand die bij gewone procestemperaturen op een paar tiende graad nauwkeurig is, of een thermokoppel, twee verschillende metalen die aan het uiteinde aan elkaar zitten: groter bereik, minder nauwkeurig. De sensor zit in een beschermhuls (thermowell). In een leiding met weinig stroming loopt hij minuten achter, dus de regeling reageert te laat.',
          ],
          why: [
            'Een druksensor onderin voelt hoe zwaar de kolom erboven is. Zwaardere vloeistof drukt harder bij dezelfde hoogte, dus de meter kan hoogte en gewicht niet uit elkaar houden zonder de dichtheid.',
            'Een sensor meet zijn eigen temperatuur, en die moet eerst die van het product worden. Dat gaat via de huls en kost tijd, zeker als er weinig product langskomt om warmte af te geven.',
          ],
          simpler: [
            'Denk aan een duiker die onder water de druk op de oren voelt. De druk zegt hoe diep de duiker zit, maar alleen als je weet hoe zwaar het water is. In zout water is dezelfde diepte zwaarder dan in zoet water.',
            'Denk aan een koortsthermometer onder je tong. Je moet even wachten voordat het getal klopt. Ligt de thermometer in koude lucht, dan duurt het langer. Een sensor in een leiding met weinig stroming doet er net zo lang over.',
          ],
          example: {
            kind: 'worked',
            text: 'Een tank heeft een niveaumeter die werkt op de druk onderin, ingesteld op water (1.000 kg/m³). Er staat nu siroop van 1.250 kg/m³ in, echt 2,0 m hoog.\n\nSiroop is 1,25 keer zo zwaar als water, dus het drukt 1,25 keer zo hard op de bodem. De meter denkt dat het water is en leest daardoor 1,25 × 2,0 = 2,5 m. Het scherm zegt 2,5 m terwijl het echt 2,0 m is, dus het hoog-niveaualarm kan te vroeg afgaan en de tank lijkt voller dan hij is.\n\nDe massa die de meter aangeeft klopt wel, want de druk onderin is het gewicht van de inhoud per vierkante meter. Oplossing: de juiste dichtheid invoeren, of de tank in kg aflezen.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die niveautransmitter (de niveaumeter die zijn waarde naar de controlekamer stuurt) staat op water. Met siroop leest hij een halve meter te hoog, dus vertrouw dat alarm niet.”',
      recall: [
        {
          q: 'Een manometer op een stoomleiding wijst 6 bar(g) aan, dus overdruk. De fabriek ligt op zeeniveau, waar de atmosferische druk ongeveer 1 bar is. Wat is de absolute druk, in bar(a)?',
          number: 7,
          tolerance: 0.1,
          unit: 'bar(a)',
          why: 'Absoluut = overdruk + atmosferisch = 6 + 1 = ongeveer 7 bar(a).',
        },
        {
          q: 'Een debietmeter toont 12 m³ per uur siroop. Het recept rekent in kilo’s per uur. Wat heb je nog nodig om het massadebiet te weten?',
          why: 'Massadebiet is volumedebiet maal dichtheid. Zonder de dichtheid blijft het een volume, en een recept rekent in kilo’s.',
          options: [
            'De druk in de leiding',
            'De viscositeit van de siroop',
            'De dichtheid van de siroop',
            'De diameter van de leiding',
          ],
          answer: 'De dichtheid van de siroop',
        },
        {
          q: 'Welk type debietmeter meet het massadebiet direct?',
          options: ['Een magnetisch-inductieve meter', 'Een Coriolismeter', 'Een vortexmeter', 'Een vlotter in een glazen buis'],
          answer: 'Een Coriolismeter',
          why: 'Een Coriolismeter leest de verdraaiing die stromende massa in een trillende buis geeft; de andere meten snelheid of volume en hebben de dichtheid nodig voor massa.',
        },
        {
          q: 'Een product wordt verwarmd van 20 °C naar 80 °C. Hoe groot is het temperatuurverschil, in kelvin?',
          options: ['60 K', '333 K', '353 K', '80 K'],
          answer: '60 K',
          why: 'Een verschil van 1 °C is 1 K, dus 60 °C erbij is 60 K erbij. (353 K is de eindtemperatuur zelf op de kelvinschaal.)',
        },
      ],
      practice: [
        {
          q: 'Een manometer meet overdruk. Welke uitspraken over druk kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Op zeeniveau is de absolute druk lager dan de overdruk',
            'Overdruk meet je ten opzichte van de buitenlucht',
            'Overdruk en absolute druk zijn op zeeniveau hetzelfde getal',
            'Absolute druk meet je ten opzichte van volledig vacuüm',
            'Vacuüm zie je als negatieve overdruk',
          ],
          answers: [
            'Overdruk meet je ten opzichte van de buitenlucht',
            'Absolute druk meet je ten opzichte van volledig vacuüm',
            'Vacuüm zie je als negatieve overdruk',
          ],
          why: 'Overdruk is het verschil met de buitenlucht, absolute druk het verschil met vacuüm. Onder de buitenlucht wordt de overdruk negatief. Op zeeniveau is de absolute druk ongeveer 1 bar hoger dan de overdruk.',
        },
        {
          q: 'Elke niveau- en temperatuurmeter heeft een zwakke plek. Koppel de meter aan zijn zwakke plek.',
          kind: 'match',
          pairs: [
            ['Druksensor onderin', 'Een andere dichtheid dan ingesteld geeft een verkeerde hoogte'],
            ['Radar van bovenaf', 'Schuim kan hem foppen'],
            ['Vlotter', 'Kleverig product laat hem vastlopen'],
            ['Sensor in een leiding met weinig stroming', 'De meting loopt minuten achter'],
          ],
          why: 'Elke meter heeft een eigen werkprincipe en dus een eigen fout: de druksensor voelt gewicht, de radar kaatst terug, de vlotter beweegt mee en de sensor moet eerst opwarmen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een frisdrankklant. Siroopbatches komen keer op keer zo’n 3% te laag uit op suikergehalte. Het recept doseert suiker op gewicht via een weegschaal en water via een debietmeter die kubieke meters optelt.',
        ask: 'Wat vraag je?',
        model: 'Wat voor debietmeter zit er op het water, en wanneer is die voor het laatst tegen een referentie gekalibreerd? Hij telt volume: staat het recept in volume of in kg, en hoe warm is het water? Komt er nog ander water in de batch, zoals spoelwater of een leiding die wordt nagespoeld? En hoe wordt het suikergehalte gemeten: steeds dezelfde labmethode en temperatuur?',
        rubric: [
          'Vraagt naar het type meter en de kalibratie',
          'Maakt onderscheid tussen volume en massa en checkt dichtheid of temperatuur',
          'Zoekt verborgen extra stromen en checkt de meting van het resultaat',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit waarom “bar” en “kuub per uur” altijd een tweede vraag nodig hebben.',
      terms: [
        {
          term: 'Overdruk',
          def: 'Druk ten opzichte van de buitenlucht, geschreven als bar(g); wat de meeste manometers tonen.',
        },
        {
          term: 'Absolute druk',
          def: 'Druk ten opzichte van volledig vacuüm, geschreven als bar(a); op zeeniveau zo’n 1 bar hoger dan de overdruk.',
        },
        {
          term: 'Massadebiet',
          def: 'Kilogram per tijdseenheid: volumedebiet × dichtheid.',
        },
        {
          term: 'Coriolismeter',
          def: 'Een debietmeter die direct massa meet uit de verdraaiing van een trillende buis; nauwkeurig en veel gebruikt voor dosering.',
        },
        {
          term: 'Pt100',
          def: 'Een veelgebruikte, nauwkeurige temperatuursensor: een platina weerstand van 100 ohm bij 0 °C.',
        },
      ],
    },
    {
      id: 'eng.process.loops',
      gist: 'Een regelkring met veel dode tijd reageert te laat en gaat slingeren, en dan zetten operators hem in handbediening; zoek de oorzaak, vaak hardware.',
      title: 'Regelkringen: snel, traag en te laat',
      pre: [
        {
          q: 'Een temperatuursensor zit 30 meter stroomafwaarts van de stoomklep die een product verwarmt. Wat is het belangrijkste effect op de regeling?',
          options: [
            'De sensor wijst de hele tijd een paar graden te hoog aan',
            'De stoomklep slijt een flink stuk sneller dan hij normaal zou doen',
            'De regelaar ziet elke verandering laat en gaat vaak overreageren',
            'Niets: de afstand maakt voor de regeling niet uit',
          ],
          answer: 'De regelaar ziet elke verandering laat en gaat vaak overreageren',
          why: 'Het product heeft tijd nodig om bij de sensor te komen. Tot het er is, ziet de regelaar geen effect en blijft hij duwen, dus schiet hij door.',
        },
      ],
      parts: [
        {
          id: 'loop',
          title: 'Een regelkring en zijn snelheid',
          teach: [
            'Procesfabrieken draaien op honderden regelkringen. Een regelkring meet een grootheid, vergelijkt die met het setpoint (de gewenste waarde) en verstelt een regelorgaan (final element) om bij te sturen: een regelklep, of het toerental van een pomp.\n\nDe regelaar die dit doet, is meestal een PID-regelaar: hij kijkt naar de afwijking, hoe lang die duurt en hoe snel ze verandert, en bepaalt hoeveel de klep verstelt. Deze les gaat over waarom kringen zo verschillend reageren, en wat dat betekent voor operators en output.',
            'Kringen verschillen in snelheid. Een debietkring reageert in seconden. Een drukkring is meestal ook snel. Een temperatuurkring op een groot vat met mantel duurt vele minuten, omdat er veel massa moet opwarmen.\n\nDe tijdconstante beschrijft dat: de tijd die een grootheid nodig heeft om na een stap ongeveer 63% van haar eindverandering te maken. Niveaukringen zijn een geval apart: op een buffertank moeten ze juist traag zijn.',
          ],
          why: [
            'Een regelkring is een terugkoppeling: meten, vergelijken, bijsturen. Hij kan alleen bijsturen op wat hij ziet, dus alles wat hij te laat of verkeerd ziet, werkt hij verkeerd weg.',
            'Een grootheid verandert pas als er genoeg energie of massa is verplaatst. Een groot vat met veel inhoud heeft veel warmte nodig voordat de temperatuur beweegt, een stroom is al veranderd zodra de klep beweegt.',
          ],
          simpler: [
            'Denk aan fietsen met een vaste snelheid. Je kijkt op de teller, ziet dat je te langzaam gaat en trapt harder. Je blijft kijken en bijsturen. Een regelkring doet hetzelfde: meten, vergelijken met het doel, en de klep bijstellen.',
            'Denk aan een emmer water en een zwembad. De emmer is zo opgewarmd, het zwembad kost dagen. Hoe meer water er moet opwarmen, hoe trager de temperatuur reageert. Een groot vat met mantel is zo’n zwembad, een debiet is de emmer.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'deadtime',
          title: 'Dode tijd',
          teach: [
            'Dode tijd is erger dan traagheid: de vertraging voordat de meting überhaupt iets ziet. In een leiding is het transportvertraging: leidingvolume tussen klep en sensor gedeeld door het debiet. Zestig liter leiding bij 1 liter per seconde geeft 60 seconden.\n\nIn die minuut ziet de regelaar niets en blijft hij duwen, en dan schiet hij door. Regeltechnici zeggen: is de dode tijd groot ten opzichte van de tijdconstante, dan moet een kring trager worden ingesteld; een vaste grens waarover iedereen het eens is, bestaat niet.',
          ],
          why: [
            'Zolang het effect van de klep nog onderweg is, ziet de sensor niets. De regelaar leest dat als: er gebeurt niets, dus duwt hij harder. Komt het effect dan aan, dan is het te veel.',
          ],
          simpler: [
            'Denk aan een douche met een lange leiding. Je draait de kraan open, maar het warme water komt pas na een tijd. Draai je ondertussen steeds verder, dan wordt het straks te heet. Zo schiet een regelaar door als de sensor ver weg zit.',
          ],
          example: {
            kind: 'worked',
            text: 'Een warmtewisselaar verwarmt een saus met stoom. De temperatuursensor zit 30 meter verder in een leiding met 2 liter inhoud per meter: 60 liter tussen wisselaar en sensor. Bij 3,6 m³ per uur, dat is 1 liter per seconde, is de dode tijd 60 / 1 = 60 seconden.\n\nDe regelaar opent de stoomklep en ziet een hele minuut niets, dus opent hij verder, en de temperatuur schiet door. Operators klagen dat de kring ‘pendelt’, op en neer slingert, en zetten hem in handbediening.\n\nDe sensor verplaatsen naar 2 meter na de wisselaar verkleint het leidingvolume tot 4 liter: een dode tijd van 4 seconden. ’s Nachts halveert het debiet naar 0,5 liter per seconde, en de oude dode tijd zou verdubbeld zijn tot 120 seconden. Daarom kan een kring die overdag goed is ingesteld ’s nachts pendelen.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'manual',
          title: 'Handbediening en hardware',
          teach: [
            'Gaat een kring slingeren, dan zetten operators hem in handbediening (manual mode): de regelaar grijpt niet meer in en de operator zet de klep met de hand. Dat werkt voor een dienst, en wordt dan blijvend.\n\nIn een onderzoek naar zo’n 26.000 PID-kringen (Desborough en Miller, Honeywell, 2002) werkte maar ongeveer een derde goed, en regelde 36% feitelijk niet: in handbediening of meer dan 30% van de tijd vast tegen een grens. Kringen in handbediening schuiven variatie door naar mensen.',
            'Veelvoorkomende oorzaken zijn fysiek, geen software: een klep die blijft hangen, een veel te grote klep die bijna dicht werkt, een sensor op de verkeerde plek, of een debiet dat ’s nachts halveert zodat de dode tijd verdubbelt.\n\nExperts discussiëren of je eerst opnieuw instelt of eerst de hardware repareert; de meesten beginnen bij de klep. Scherpe vraag: “Hoeveel kringen op dit scherm staan in handbediening, en waarom?”',
          ],
          why: [
            'In handbediening zit de regelaar niet meer in de lus, dus er is geen terugkoppeling. Elke verstoring gaat ongehinderd door tot een mens ingrijpt. De variatie verdwijnt niet, ze verschuift naar de operator.',
            'Een regelaar kan alleen sturen via wat de klep en de sensor doen. Een klep die hangt, beweegt in sprongen, en een te grote klep maakt van een kleine stap een grote verandering. Geen instelling maakt dat goed.',
          ],
          simpler: [
            'Denk aan een automatische deur die blijft haperen, dus iemand gaat ernaast staan om de deur met de hand te openen. Dat lost het vandaag op, maar voortaan moet er altijd iemand staan. Zo schuift handbediening het werk door naar mensen.',
            'Denk aan een gitaar die vals klinkt. Je kunt eindeloos aan de stemknoppen draaien, maar zit er een scheur in de klankkast, dan lukt het nooit. Bij een regelkring zit het probleem vaak ook in de hardware, niet in de instelling.',
          ],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die kring is niet slecht ingesteld, de sensor zit dertig meter verderop. Verplaats de sensor voordat je aan de PID zit.”',
      recall: [
        {
          q: 'De sensor van een temperatuurkring zit ver achter de stoomklep in de leiding. Wat is de dode tijd van die kring?',
          why: 'Dode tijd is de vertraging voordat de meting iets ziet, hier de reistijd van het product tussen klep en sensor. De tijdconstante is iets anders: de tijd om 63% van de verandering te maken.',
          options: [
            'De tijd die de stoomklep nodig heeft om helemaal open te gaan',
            'De tijd die het product nodig heeft om van de klep naar de sensor te stromen',
            'De tijd die de temperatuur nodig heeft om 63% van haar eindverandering te maken',
            'De tijd waarin de operator de kring in handbediening heeft staan',
          ],
          answer: 'De tijd die het product nodig heeft om van de klep naar de sensor te stromen',
        },
        {
          q: 'Een regeltechnicus zegt dat een kring een dode tijd heeft die groot is ten opzichte van zijn tijdconstante. Wat betekent dat voor hoe je hem instelt?',
          options: [
            'Hij kan net zo scherp worden ingesteld als een kring zonder dode tijd',
            'Hij heeft een grotere klep nodig, want het product reageert te traag',
            'Het maakt niet uit: dode tijd en tijdconstante zijn hetzelfde',
            'Hij moet trager worden ingesteld, anders schiet hij door',
          ],
          answer: 'Hij moet trager worden ingesteld, anders schiet hij door',
          why: 'Zolang het effect van een stap nog onderweg is, blijft een snelle regelaar duwen en schiet dan door. Trager instellen geeft de vertraging de tijd om zichtbaar te worden voordat de volgende stap komt.',
        },
        {
          q: 'Welke kring is meestal het traagst?',
          options: [
            'De debietkring op een doseerpomp voor een vloeistof',
            'De drukkring op een lange persluchtleiding',
            'De temperatuurkring van een groot vat met mantel',
            'De stoomdrukkring voor een kleine warmtewisselaar',
          ],
          answer: 'De temperatuurkring van een groot vat met mantel',
          why: 'Een grote massa via een mantel opwarmen duurt minuten, dus de tijdconstante is lang. Debiet en druk reageren in seconden.',
        },
        {
          q: 'Op een rondgang zie je dat een derde van de regelkringen op het scherm in handbediening staat. Wat vraag je eerst?',
          options: [
            'Waarom elke kring in hand ging: slingeren, een hangende klep, een slechte sensor',
            'Of de operators extra training nodig hebben in het met de hand bedienen van kleppen',
            'Of het hele besturingssysteem door een nieuwer merk vervangen kan worden',
            'Of de kringen gewoon in handbediening kunnen blijven zolang niemand klaagt',
          ],
          answer: 'Waarom elke kring in hand ging: slingeren, een hangende klep, een slechte sensor',
          why: 'Een kring gaat met een reden in handbediening, meestal hardware of instelling. Los je die oorzaak op, dan gaat hij terug naar automatisch en haal je de variatie bij de operators weg.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke kring aan hoe snel hij meestal reageert.',
          kind: 'match',
          pairs: [
            ['Debietkring', 'In seconden'],
            ['Drukkring', 'Meestal ook snel'],
            ['Temperatuurkring van een groot vat met mantel', 'In vele minuten'],
            ['Niveaukring op een buffertank', 'Juist traag, om schommelingen te dempen'],
          ],
          why: 'Hoe meer massa er moet opwarmen of vullen, hoe trager de kring. Een buffertank wil juist traag zijn, zodat hij schokken opvangt.',
        },
        {
          q: 'Een kring slingert en staat in handbediening. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Zie dat de kring in handbediening staat',
            'Vraag waarom hij in hand ging',
            'Controleer klep, sensorplek en dode tijd',
            'Stel pas daarna de regelaar opnieuw in',
          ],
          why: 'Eerst de oorzaak: een hangende klep, een te grote klep of een sensor op de verkeerde plek. Een nieuwe instelling op kapotte hardware lost niets op.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chocolademaker. De tempereerlijn, waar chocolade heel precies wordt afgekoeld en weer opgewarmd, maakt in de nachtdienst repen buiten spec. De dagdienst zegt dat de nachtdienst ‘aan de knoppen zit’.',
        ask: 'Wat vraag je voordat je de nachtdienst de schuld geeft?',
        model: 'Draaien we ’s nachts een ander debiet, en wat doet dat met de dode tijd tussen de verwarmer en de temperatuursensor? Staan er ’s nachts temperatuurkringen in handbediening, en waarom? Is er een klep die blijft hangen of een sensor die laat reageert? Kunnen we de trends van dag en nacht naast elkaar leggen?',
        rubric: [
          'Koppelt een lager nachtdebiet aan een langere dode tijd',
          'Vraagt welke kringen in handbediening staan en waarom',
          'Wil trends van dag en nacht naast elkaar voordat hij mensen beoordeelt',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een temperatuurkring met een sensor ver stroomafwaarts blijft slingeren.',
      terms: [
        {
          term: 'Regelkring',
          def: 'Een grootheid meten, vergelijken met het setpoint en een klep of pomptoerental verstellen om bij te sturen, steeds opnieuw.',
        },
        {
          term: 'Regelorgaan',
          def: 'Het deel van een kring dat op het proces ingrijpt: meestal een regelklep of een toerenregeling van een pomp.',
        },
        {
          term: 'Tijdconstante',
          def: 'De tijd die een grootheid nodig heeft om na een stap ongeveer 63% van haar eindverandering te maken.',
        },
        {
          term: 'Dode tijd',
          def: 'De vertraging voordat een meting enig effect laat zien; in een leiding het leidingvolume gedeeld door het debiet.',
        },
        {
          term: 'Handbediening',
          def: 'De regelaar grijpt niet meer in; een operator zet de klep of het toerental met de hand.',
        },
      ],
    },
    {
      id: 'eng.process.strategies',
      gist: 'Cascade en voorwaartskoppeling halen een verstoring weg voordat het product er last van heeft; een cascade met een binnenkring in handbediening doet niets.',
      title: 'Cascade-, verhoudings- en voorwaartsregeling',
      pre: [
        {
          q: 'Een frisdranklijn doseert siroop in water. Het waterdebiet varieert tot 10%. Wat houdt de drank het best op de juiste zoetheid?',
          options: [
            'Een vast siroopdebiet, ingesteld op het gemiddelde waterdebiet',
            'Een grotere siroopbuffer, zodat de dosering van de siroop zelf constant blijft',
            'Operators die de siroop met de hand bijstellen vanaf het scherm',
            'Een siroopdebiet dat het gemeten waterdebiet volgt',
          ],
          answer: 'Een siroopdebiet dat het gemeten waterdebiet volgt',
          why: 'Is het siroopsetpoint het waterdebiet maal de receptverhouding, dan blijft de mix goed wat het waterdebiet ook doet.',
        },
      ],
      parts: [
        {
          id: 'cascade',
          title: 'Cascade: twee kringen',
          teach: [
            'Eén kring per grootheid is vaak niet genoeg. Cascaderegeling stapelt twee kringen. De buitenste kring, bijvoorbeeld de producttemperatuur in een reactor, stuurt de klep niet zelf; hij geeft het setpoint aan een snelle binnenste kring, bijvoorbeeld de manteltemperatuur of het stoomdebiet.\n\nDe binnenste kring haalt verstoringen weg, zoals een dip in de stoomdruk, voordat ze het product bereiken. Een gangbare richtlijn is dat de binnenste kring een aantal keer sneller moet zijn dan de buitenste.',
          ],
          why: [
            'Een verstoring bij de stoom komt bij de binnenste kring eerder aan dan bij het product. Die snelle kring corrigeert haar dus al, voordat de trage buitenste kring er iets van merkt.',
          ],
          simpler: [
            'Denk aan een manager die een doel geeft aan een teamleider, die de details op de werkvloer regelt. Gaat er onderweg iets mis, dan grijpt de teamleider direct in. De manager merkt er niets van, want het probleem is al opgelost.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ratio',
          title: 'Verhoudingsregeling',
          teach: [
            'Verhoudingsregeling (ratio control) houdt twee stromen in een vaste verhouding: siroop op water, room op melk, een chemisch middel op afvalwater.\n\nDe hoofdstroom (wild flow) meet je wel maar regel je hier niet. De regelaar vermenigvuldigt hem met de receptverhouding en gebruikt de uitkomst als setpoint van het doseerdebiet. Zakt de hoofdstroom 10%, dan zakt de dosering ook 10%, vanzelf.',
            'Terugkoppeling (feedback) wacht op een afwijking voordat ze ingrijpt. Voorwaartskoppeling (feedforward) meet een verstoring en grijpt in voordat het product er last van heeft.\n\nVoorbeeld: het voedingsdebiet naar een verwarmer stijgt 20%. Voorwaartskoppeling verhoogt de stoom meteen met ongeveer 20%, in plaats van te wachten tot de temperatuur zakt. Ze heeft een model nodig van hoeveel er bijgestuurd moet worden, en wordt bijna altijd gecombineerd met terugkoppeling, die corrigeert wat het model mist.',
          ],
          why: [
            'Als de hoofdstroom verandert, verandert de benodigde dosering evenredig mee. Door het setpoint uit die stroom te rekenen, volgt de dosering direct, zonder dat het product eerst moet afwijken.',
            'Terugkoppeling weet pas dat er iets mis is als het product al afwijkt. Wie de verstoring zelf meet, kan corrigeren terwijl het product nog goed is. Daarvoor moet het model wel kloppen.',
          ],
          simpler: [
            'Denk aan het mengen van cement. Er hoort een vaste verhouding van zand en cement in. Schep je meer zand, dan moet je ook meer cement nemen. Met een verhoudingsregeling gaat dat vanzelf: de dosering volgt de stroom die je meet.',
            'Denk aan een jas aantrekken als je de wolken ziet aankomen, in plaats van pas als je nat bent. Voorwaartskoppeling grijpt in op wat eraan komt. Terugkoppeling is de jas aantrekken nadat het al regent.',
          ],
          example: {
            kind: 'faded',
            text: 'Een frisdranklijn mengt siroop en water in een verhouding van 1 : 5,5 in volume. Het water is de hoofdstroom, gemeten op 22 m³ per uur. De verhoudingsregeling zet het siroopsetpoint op 22 gedeeld door 5,5, dus 4 m³ per uur.\n\nDan start een andere lijn op dezelfde wateraanvoer, en het waterdebiet zakt 10% naar 19,8 m³ per uur. De verhoudingsregeling zet het siroopsetpoint daarop op 3,6 m³ per uur.',
            ask: 'Wat was er met de mix gebeurd als de siroop op een vaste 4 m³ per uur was gebleven? En waarom houdt de verhoudingsregeling de mix wel gelijk?',
            reveal: 'Een vaste 4 m³ per uur zou 19,8 / 4 = 4,95 delen water per deel siroop geven: een verhouding van 1 : 4,95. Dat is ongeveer 11% meer siroop per liter water dan het recept, dus de drank is te zoet en kost meer siroop, tot iemand het merkt.\n\nDe verhoudingsregeling rekent het setpoint steeds uit de gemeten hoofdstroom: 19,8 / 5,5 = 3,6 m³ per uur. Zo blijft de mix 1 : 5,5, vanzelf.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'split',
          title: 'Split-range: twee kleppen',
          teach: [
            'Met een split-range-regeling stuurt één regelaar twee kleppen, elk over een deel van zijn uitgang. Op een vat dat verwarmd en gekoeld moet worden, beweegt de uitgang van 0 tot 50% bijvoorbeeld de koelklep van helemaal open naar dicht, en van 50 tot 100% de stoomklep van dicht naar helemaal open.\n\nHet splitspunt moet zo staan dat beide kleppen nooit tegelijk open zijn; anders verwarm en koel je tegelijk en betaal je voor allebei.',
          ],
          why: [
            'Een thermostaatknop met nul in het midden bedient koelen en verwarmen met één beweging. Verdeel je de uitgang van de regelaar zo over twee kleppen, dan hoeft er maar één regelaar te zijn.',
          ],
          simpler: [
            'Denk aan een airco met één draaiknop: naar links koelen, naar rechts verwarmen, in het midden uit. Staan koelen en verwarmen tegelijk aan, dan werkt de installatie tegen zichzelf en betaal je voor allebei.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'fail',
          title: 'Waar het misgaat',
          teach: [
            'Deze structuren falen op typische manieren. Een cascade waarvan de binnenste kring in handbediening staat, doet helemaal niets. Voorwaartskoppeling met een verkeerd model maakt het erger dan terugkoppeling alleen. En soms bouwen engineers ingewikkelde regelingen om een probleem dat een betere klep zou oplossen.\n\nScherpe vraag bij elke regelstructuur: “Welke verstoring haalt dit weg, en staat elke binnenste kring echt in automatisch?”',
          ],
          why: [
            'Een cascade geeft zijn opdracht door aan de binnenste kring. Staat die in hand, dan luistert hij niet. Een model dat niet klopt, stuurt juist verkeerd bij, en dan is terugkoppeling alleen beter.',
          ],
          simpler: [
            'Denk aan een routeplanner met verouderde kaarten. De adviezen kloppen niet, en wie ze blindelings volgt, komt slechter uit dan wie zelf de borden volgt. Zo is voorwaartskoppeling met een verkeerd model slechter dan alleen terugkoppeling.',
          ],
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet de siroop in verhouding op het water. Dan komt een dip in de waterdruk niet in de fles terecht.”',
      recall: [
        {
          q: 'Een reactor heeft cascaderegeling op de producttemperatuur, maar de binnenste manteltemperatuurkring staat in handbediening. Wat doet de cascade dan?',
          why: 'De buitenste kring geeft alleen een setpoint aan de binnenste kring. Staat die in hand, dan luistert hij daar niet naar, en er verandert niets aan de klep.',
          options: [
            'Hij werkt gewoon door: de buitenste kring regelt het product rechtstreeks',
            'Hij doet niets: de opdracht van de buitenste kring komt nergens aan',
            'Hij werkt trager, maar het product blijft goed op temperatuur',
            'Hij schakelt zelf terug naar een gewone terugkoppeling',
          ],
          answer: 'Hij doet niets: de opdracht van de buitenste kring komt nergens aan',
        },
        {
          q: 'Een reactor met mantel gebruikt cascaderegeling op de producttemperatuur. Welke kring is de binnenste?',
          options: [
            'De producttemperatuurkring in de reactor zelf',
            'De drukkring op de ontluchtingsleiding van de reactor',
            'De manteltemperatuur- of stoomdebietkring',
            'De niveaukring van de reactor en zijn voedingstank',
          ],
          answer: 'De manteltemperatuur- of stoomdebietkring',
          why: 'De buitenste kring, de producttemperatuur, geeft het setpoint aan de snelle binnenste kring op de mantel of de stoom, die verstoringen als eerste opvangt.',
        },
        {
          q: 'Een operator vraagt waarom je voorwaartskoppeling toevoegt aan een kring die al terugkoppeling heeft. Wat is het belangrijkste voordeel?',
          options: [
            'Ze heeft geen model van het proces nodig, dus is ze eenvoudig in te stellen',
            'Ze maakt de terugkoppelkring overbodig, zodat die uit kan',
            'Ze blijft werken, ook als de sensor op de verstoring uitvalt',
            'Ze grijpt in op een verstoring voordat het product geraakt wordt',
          ],
          answer: 'Ze grijpt in op een verstoring voordat het product geraakt wordt',
          why: 'Voorwaartskoppeling meet de verstoring en corrigeert meteen; terugkoppeling wacht tot er een afwijking in het product zichtbaar is.',
        },
        {
          q: 'Een split-range-regelaar stuurt een koelklep met uitgang 0 tot 50% (open bij 0%, dicht bij 50%) en een stoomklep met uitgang 50 tot 100% (dicht bij 50%, helemaal open bij 100%). De uitgang staat op 80%. Wat gebeurt er?',
          options: [
            'De koelklep is dicht en de stoomklep staat deels open',
            'Beide kleppen staan tegelijk open, dus je verwarmt en koelt tegelijk',
            'De koelklep staat helemaal open en de stoomklep is dicht',
            'De stoomklep staat helemaal open en de koelklep deels open',
          ],
          answer: 'De koelklep is dicht en de stoomklep staat deels open',
          why: 'Van 0 tot 50% beweegt alleen de koelklep; van 50 tot 100% alleen de stoomklep. Bij 80% is de koelklep dicht en staat de stoomklep deels open.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke regelstructuur aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['Cascade', 'Een buitenste kring geeft het setpoint aan een snelle binnenste kring'],
            ['Verhoudingsregeling', 'Twee stromen in een vaste verhouding houden'],
            ['Voorwaartskoppeling', 'Een verstoring meten en ingrijpen voordat het product afwijkt'],
            ['Terugkoppeling', 'Wachten op een afwijking voordat je ingrijpt'],
          ],
          why: 'Cascade stapelt kringen, verhouding koppelt stromen, voorwaartskoppeling kijkt vooruit en terugkoppeling reageert achteraf.',
        },
        {
          q: 'Een vat wordt verwarmd en gekoeld door één regelaar. Welke uitspraken over split-range kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Eén regelaar stuurt twee kleppen',
            'Er zijn twee regelaars nodig, één per klep',
            'De uitgang wordt over de twee kleppen verdeeld',
            'Beide kleppen mogen tegelijk helemaal open staan',
            'Het splitspunt zorgt dat de kleppen niet tegelijk open zijn',
          ],
          answers: [
            'Eén regelaar stuurt twee kleppen',
            'De uitgang wordt over de twee kleppen verdeeld',
            'Het splitspunt zorgt dat de kleppen niet tegelijk open zijn',
          ],
          why: 'Bij split-range verdeelt één regelaar zijn uitgang over twee kleppen, en het splitspunt houdt ze uit elkaars weg. Tegelijk verwarmen en koelen is verspilling.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant. De reactortemperatuur slingert een paar graden zodra de stoomdruk op de site zakt, wat gebeurt als het ketelhuis van brander wisselt. De regeltechnicus stelt een duur geavanceerd regelpakket voor.',
        ask: 'Wat vraag je eerst?',
        model: 'Stuurt de temperatuurkring de stoomklep direct, of is er een binnenste kring op stoomdebiet of manteltemperatuur? Als er een cascade is: staat de binnenste kring in automatisch en is hij goed ingesteld? Kan een stoomdebietkring, of voorwaartskoppeling op de stoomdruk, de dips opvangen voordat het product ze ziet, voor een fractie van het geld? En is de stoomklep zelf in orde?',
        rubric: [
          'Vraagt of er een cascade met een binnenste stoom- of mantelkring is',
          'Checkt dat binnenste kringen in automatisch staan en goed zijn ingesteld',
          'Stelt de eenvoudigere structuur, cascade of voorwaartskoppeling, voor vóór het pakket',
        ],
      },
      sayIt: 'Leg een operationeel manager in 60 seconden uit wat cascade- en verhoudingsregeling doen, met van elk één voorbeeld.',
      terms: [
        {
          term: 'Cascaderegeling',
          def: 'Twee gestapelde kringen: de buitenste geeft het setpoint aan een snellere binnenste die verstoringen als eerste opvangt.',
        },
        {
          term: 'Verhoudingsregeling',
          def: 'Een debiet in vaste verhouding tot een ander houden door het gemeten debiet met een verhouding te vermenigvuldigen.',
        },
        {
          term: 'Hoofdstroom',
          def: 'Bij verhoudingsregeling het hoofddebiet dat wel gemeten maar niet door deze kring geregeld wordt.',
        },
        {
          term: 'Voorwaartskoppeling',
          def: 'Een verstoring meten en bijsturen voordat ze het product raakt, meestal gecombineerd met terugkoppeling.',
        },
        {
          term: 'Split-range-regeling',
          def: 'Eén regelaaruitgang die twee kleppen na elkaar stuurt, bijvoorbeeld koelen bij lage en verwarmen bij hoge uitgang.',
        },
      ],
    },
    {
      id: 'eng.process.variability',
      gist: 'Eerst de spreiding verkleinen, dan het setpoint dichter naar de grens schuiven (vaak grens − 3 × standaardafwijking); pas het verschuiven levert geld op.',
      title: 'Minder spreiding, dichter bij de grens',
      pre: [
        {
          q: 'Het product van een droger mag hooguit 4,0% vocht bevatten. Betere regeling halveert de spreiding van het vocht. Waar komt het geld vandaan?',
          options: [
            'Van het lagere energieverbruik van het nieuwe regelsysteem',
            'Van minder operators die de droger in de gaten moeten houden',
            'Van minder slijtage aan de droger, zijn ventilatoren en branders door de jaren',
            'Van dichter bij 4,0% mikken, zodat meer water als product verkocht wordt',
          ],
          answer: 'Van dichter bij 4,0% mikken, zodat meer water als product verkocht wordt',
          why: 'Met minder spreiding kun je dichter bij de grens mikken zonder hem te overschrijden. Het extra vocht verkoop je tegen de prijs van poeder.',
        },
      ],
      parts: [
        {
          id: 'squeeze',
          title: 'Eerst knijpen, dan schuiven',
          teach: [
            'Betere regeling betaalt zich pas terug als iemand het streefpunt verschuift. Eerst verklein je de spreiding (variability) rond het gemiddelde. Daarna schuif je het setpoint dichter naar de grens. In de praktijk heet dat squeeze and shift: eerst knijpen, dan opschuiven; regelspecialisten benadrukken dat het geld pas bij het verschuiven komt.\n\nHet streefpunt ligt op veilige afstand van de grens, vaak drie standaardafwijkingen: setpoint = grens − 3 × standaardafwijking. Kleinere spreiding betekent kleinere afstand.',
          ],
          why: [
            'Minder spreiding betekent dat het product dichter rond het gemiddelde blijft. Daardoor past het gemiddelde dichter bij de grens, zonder dat veel product erover valt. De ruimte komt van knijpen, het geld van schuiven.',
          ],
          simpler: [
            'Denk aan een schutter op een schietschijf. Hoe preciezer de schutter, hoe dichter bij de rand van de roos er gemikt kan worden zonder ernaast te schieten. Eerst preciezer worden, dan pas dichter bij de rand richten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'giveaway',
          title: 'Weggegeven product',
          teach: [
            'Weggegeven product (giveaway) geef je gratis weg: een zak die boven het etiketgewicht is gevuld, poeder dat droger is dan nodig, eiwit boven de specificatie. Het staat nooit in een afkeurrapport, want het product is goed.\n\nEen beetje overvulling moet: de EU-regels voor voorverpakte waren (het ℮-teken) eisen dat het gemiddelde minstens het etiketgewicht is. Voorbeeld: een vuller die gemiddeld 1.015 g vult op een etiket van 1.000 g geeft 15 g per zak weg. Bij 50.000 zakken per dag is dat 750 kg per dag.',
          ],
          why: [
            'Een zak die iets te vol is, voldoet aan de eisen en wordt dus nergens afgekeurd. Pas als je vergelijkt wat erin zit met wat erop staat, zie je dat er met elke zak iets verdwijnt.',
          ],
          simpler: [
            'Denk aan een barman die bier steeds iets te vol inschenkt. Elk glas is goed, dus niemand klaagt. Toch verdwijnt er elke avond bier in het glas dat je nooit in rekening brengt. Dat staat op geen enkel rapport.',
          ],
          ask: ['r1'],
        },
        {
          id: 'base',
          title: 'Basislaag en alarmen',
          teach: [
            'Waar komt de spreiding vandaan? Vaak uit de basislaag: kleppen, sensoren en instelling. In het Honeywell-onderzoek naar zo’n 26.000 PID-kringen (Desborough en Miller, 2002) werkte maar ongeveer een derde goed; 36% stond in handbediening of meer dan 30% van de tijd vast tegen een grens.\n\nEen audit van de regelkringen is daarom vaak het goedkoopste begin. Modelgebaseerde regeling (model predictive control, MPC), software die met een procesmodel meerdere grootheden tegelijk stuurt, komt pas als de basislaag werkt.',
            'Alarmen horen ook bij regelen. Een operator die elke minuut een alarm krijgt, leest ze niet meer. De richtlijn EEMUA 191 noemt ongeveer één alarm per 10 minuten per operator bij normaal bedrijf zeer waarschijnlijk acceptabel.\n\nEen alarmvloed (alarm flood) begint als er meer dan 10 alarmen in 10 minuten binnenkomen. In zo’n vloed verdrinkt het belangrijke alarm: vóór de explosie in de raffinaderij van Milford Haven in 1994 kregen twee operators 275 alarmen in de laatste 11 minuten.',
          ],
          why: [
            'Een regelaar kan niet beter werken dan de klep en de sensor die hij stuurt. Pas als die kloppen, kan een slimmer model iets toevoegen. Verbeter dus eerst de basis.',
            'De aandacht van een operator is beperkt. Komen er meer alarmen binnen dan de operator kan lezen, dan gaat die ze negeren. Eén storing geeft bovendien een reeks gevolgalarmen, waartussen het belangrijke alarm verdrinkt.',
          ],
          simpler: [
            'Denk aan een stereo-installatie met een dure versterker en een krakende luidsprekerkabel. Slimme instellingen halen het gekraak er niet uit. Vervang eerst de kabel, stel daarna af. Zo is het met regelkringen: eerst kleppen en sensoren, daarna slimme software.',
            'Denk aan een rookmelder die bij elke maaltijd afgaat. Na een tijd let niemand er meer op, ook niet als er echt brand is. Een operator met te veel alarmen reageert op dezelfde manier: het belangrijke alarm gaat verloren in het lawaai.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shift',
          title: 'Wie schuift het setpoint?',
          teach: [
            'Experts discussiëren over MPC: leveranciers melden grote winsten, maar die cijfers komen uit hun eigen praktijkvoorbeelden, en de winst verdwijnt als de basiskringen in handbediening staan. Anderen zeggen dat de grootste winst simpelweg zit in setpoints die operators ‘voor de zekerheid’ ver van de grens houden.\n\nTypische fout: de spreiding halveren en het streefpunt laten staan. Scherpe vraag: “Als we de variatie halveren, waar gaat het setpoint dan heen, en wie beslist dat?”',
          ],
          why: [
            'Wie het setpoint opschuift, neemt een risico: komt er een overschrijding, dan ligt de schuld daar. Een ruime marge kost niets zichtbaars. Daarom blijft het streefpunt vaak ver van de grens.',
          ],
          simpler: [
            'Denk aan iemand die de wekker ruim te vroeg zet voor de zekerheid. Het kost niets zichtbaars, maar elke ochtend gaat slaap verloren. Wie het tijdstip later wil zetten, moet het risico nemen dat het misgaat. Daarom blijft het zo.',
          ],
          example: {
            kind: 'faded',
            text: 'Een melkpoederdroger maakt 2.000 kg poeder per uur, met hooguit 4,0% vocht. De standaardafwijking van het vocht is 0,25 procentpunt, dus het streefpunt is 4,0 − 3 × 0,25 = 3,25%.\n\nNa het repareren van een hangende klep en voorwaartskoppeling op de voeding zakt de standaardafwijking naar 0,10. Het nieuwe streefpunt is 4,0 − 3 × 0,10 = 3,70%. Uit dezelfde droge stof komt dan zo’n 9,35 kg poeder per uur meer: ongeveer € 168.000 per jaar bij 6.000 draaiuren en € 3 per kg.',
            ask: 'De spreiding is kleiner, maar het geld is er nog niet. Wat moet er gebeuren voordat die € 168.000 echt wordt verdiend?',
            reveal: 'Het streefpunt moet echt naar 3,70%. Operators houden het vaak lager ‘voor de zekerheid’, en zonder besluit om te schuiven blijft de winst op papier staan.\n\nLaat dus iemand beslissen dat het setpoint omhoog gaat, en meet daarna of het product binnen de grens blijft. De reparatie van de klep was het begin; het opschuiven levert het geld.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben de spreiding maanden geleden verkleind, maar niemand heeft het setpoint verschoven. Tot nu toe hebben we niks verdiend.”',
      recall: [
        {
          q: 'Een droger mikt op 4,4% vocht bij een grens van 5,0%. Waarom mikt de fabriek niet gewoon op 5,0%?',
          why: 'Het vocht schommelt rond het gemiddelde. Mikt het gemiddelde op de grens, dan zit ongeveer de helft van het product erboven. De afstand van drie standaardafwijkingen voorkomt dat.',
          options: [
            'Omdat de droger dan meer energie verbruikt',
            'Omdat de meting van het vocht dan nauwkeuriger moet zijn',
            'Omdat de helft van het product dan boven de grens zou uitkomen',
            'Omdat klanten liever een droger product krijgen dan de grens zegt',
          ],
          answer: 'Omdat de helft van het product dan boven de grens zou uitkomen',
        },
        {
          q: 'Een vuller vult gemiddeld 1.015 g per zak op een etiket van 1.000 g. Waarom komt die extra 15 g per zak niet terug op het afkeurrapport van de fabriek?',
          options: [
            'Een afkeurrapport telt product dat bij het reinigen verloren gaat',
            'De zakken zijn goed product, dus de overvulling wordt ongezien weggegeven',
            'De overvulling is herwerk en wordt op een ander rapport geboekt',
            'De 15 g valt binnen de weegfout van de weegschaal, dus niemand telt hem mee',
          ],
          answer: 'De zakken zijn goed product, dus de overvulling wordt ongezien weggegeven',
          why: 'Weggeefproduct is goed product dat gratis de deur uitgaat, dus het komt nooit op een afkeurrapport. Bij 15 g per zak en 50.000 zakken per dag is dat 750 kg per dag.',
        },
        {
          q: 'Welk alarmtempo noemt de richtlijn EEMUA 191 zeer waarschijnlijk acceptabel voor één operator bij normaal bedrijf?',
          options: [
            'Ongeveer één alarm per minuut',
            'Ongeveer tien alarmen per minuut',
            'Ongeveer één alarm per 10 minuten',
            'Hooguit één alarm per hele dienst',
          ],
          answer: 'Ongeveer één alarm per 10 minuten',
          why: 'EEMUA 191 noemt ongeveer één alarm per 10 minuten zeer waarschijnlijk acceptabel; meer dan 10 in 10 minuten is een vloed.',
        },
        {
          q: 'Een leverancier biedt een pakket modelgebaseerde regeling aan en noemt grote winsten uit zijn eigen praktijkvoorbeelden. Op jouw locatie staan de meeste basiskringen in handbediening. Wat verwacht je?',
          options: [
            'Een groot deel van de winst blijft uit zolang de basiskringen in hand staan',
            'Het pakket zet de basiskringen zelf terug naar automatisch en levert de volle winst',
            'De winst wordt juist groter, want kringen in hand laten meer variatie over',
            'De winst hangt af van de praktijkvoorbeelden van de leverancier, niet van de fabriek',
          ],
          answer: 'Een groot deel van de winst blijft uit zolang de basiskringen in hand staan',
          why: 'Het pakket stuurt zijn bewegingen naar de basiskringen. Een kring in handbediening negeert ze, dus er komt weinig van de beloofde winst bij het product aan.',
        },
      ],
      practice: [
        {
          q: 'Een betere regeling moet geld opleveren. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Zoek waar de spreiding vandaan komt',
            'Verklein de spreiding',
            'Schuif het setpoint dichter naar de grens',
            'Controleer dat het product binnen de grens blijft',
          ],
          why: 'Eerst de spreiding verkleinen, want die geeft de ruimte. Daarna het setpoint opschuiven, want dat geeft het geld, en tot slot controleren of de grens veilig blijft.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Basislaag', 'Kleppen, sensoren en instelling van de kringen'],
            ['Modelgebaseerde regeling', 'Software die met een procesmodel meer grootheden tegelijk stuurt'],
            ['Alarmvloed', 'Zo veel alarmen in korte tijd dat het belangrijke verdrinkt'],
            ['Handbediening', 'De operator zet de klep zelf, zonder regelaar'],
          ],
          why: 'De basislaag moet kloppen voordat modelgebaseerde regeling iets toevoegt. Een alarmvloed en handbediening zijn tekenen dat operators al te veel zelf moeten doen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kaasmaker. De pekel- en droogstap levert kazen met sterk wisselend vocht, en de fabriek mikt ‘voor de zekerheid’ ver onder het wettelijk maximum. Een leverancier biedt een MPC-pakket aan voor € 400.000.',
        ask: 'Wat vraag je vóór het MPC-besluit?',
        model: 'Hoe groot is de spreiding van het vocht nu, en hoe ver ligt het streefpunt van de grens? Wat is een tiende procent vocht dichter bij de grens per jaar waard? Hebben we de basiskringen, kleppen en sensoren gecheckt, en hoeveel staan er in handbediening? En wie besluit het streefpunt te verschuiven als de spreiding kleiner is?',
        rubric: [
          'Vraagt naar de spreiding en de afstand tussen streefpunt en grens',
          'Zet een bedrag op het dichter bij de grens mikken',
          'Checkt de basislaag en wie eigenaar is van het setpoint voordat MPC gekocht wordt',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit waarom minder variatie pas loont als het setpoint verschuift.',
      terms: [
        {
          term: 'Spreiding',
          def: 'Hoe ver een procesgrootheid rond haar gemiddelde schommelt, vaak uitgedrukt als standaardafwijking.',
        },
        {
          term: 'Weggegeven product',
          def: 'Product dat je gratis weggeeft door boven de specificatie te draaien: overvulling, extra droog, extra eiwit.',
        },
        {
          term: 'Squeeze and shift',
          def: 'Eerst de spreiding verkleinen, dan het setpoint dichter naar de grens schuiven om de winst te pakken.',
        },
        {
          term: 'Modelgebaseerde regeling',
          def: 'MPC: software die met een model van het proces meerdere grootheden tegelijk stuurt.',
        },
        {
          term: 'Alarmvloed',
          def: 'Meer dan 10 alarmen in 10 minuten voor één operator, zodat belangrijke alarmen verdrinken (EEMUA 191).',
        },
      ],
    },
    {
      id: 'eng.process.mass',
      gist: 'Massa blijft behouden: in = uit + ophoping; een balans die niet sluit is een bevinding, en je rekent in massa, niet in volume.',
      title: 'Massabalans en opbrengst',
      pre: [
        {
          q: 'Een indamper (een installatie die water wegkookt) krijgt 1.000 kg sap met 12% droge stof binnen, alles wat geen water is. Hij haalt er water uit tot het concentraat 60% droge stof heeft. Er gaat geen droge stof verloren. Hoeveel concentraat komt eruit?',
          options: ['200 kg', '600 kg', '120 kg', '480 kg'],
          answer: '200 kg',
          why: 'De 120 kg droge stof (12% van 1.000 kg) gaat er onveranderd doorheen; 120 kg is 60% van 200 kg.',
        },
      ],
      parts: [
        {
          id: 'balance',
          title: 'Een balans om een kader',
          teach: [
            'Massa blijft behouden: wat erin gaat, komt eruit of blijft erin zitten. Als formule: in = uit + ophoping, waarbij ophoping is wat zich binnen opstapelt, zoals een tank die langzaam volloopt. In een continue installatie in stationaire toestand hoopt niks op, dus in = uit.\n\nEen massabalans is het eerste gereedschap van een procesengineer: teken een kader om een stap, zet elke stroom erin en eruit in kilo’s op een rij, en kijk of het sluit, dus of het optelt.',
            'Maak de balans ook per stof. Een componentbalans doet dezelfde som voor één component: water, suiker, zout of droge stof (dry matter, alles wat geen water is). Elk klopt apart, zolang er niks reageert.\n\nDe truc bij de meeste vraagstukken is de tie component: de stof die er onveranderd doorheen gaat. Engineers gebruiken daar meestal de Engelse term voor. Denk aan de droge stof in een indamper (evaporator), die water wegkookt om sap of melk in te dikken. Die legt de grootte van de andere stromen vast.',
          ],
          why: [
            'Massa kan zonder reactie niet verdwijnen of ontstaan, alleen verplaatsen. Wat erin gaat, moet er dus uit of binnen blijven liggen. Klopt de som niet, dan mist er een stroom of zit er een meetfout in.',
            'Elke stof houdt zijn eigen massa zolang er niets reageert. Water kan eruit terwijl de suiker blijft, dus de suiker is een vaste maat. Als je de suiker volgt, volg je de hele stroom.',
          ],
          simpler: [
            'Denk aan een spaarpot. Wat erin gaat, haal je er later weer uit of het blijft erin zitten. Als je de munten telt en de som klopt niet, dan is er geld terechtgekomen waar je niet keek.',
            'Denk aan het inkoken van appelsap tot stroop. Het water verdwijnt als damp, maar de suiker blijft in de pan. Wil je weten hoeveel stroop er overblijft, dan volg je de suiker.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'yield',
          title: 'Opbrengst',
          teach: [
            'Opbrengst is nuttige output gedeeld door input: kg goed product per kg grondstof. Een balans die niet sluit is een bevinding.\n\nMist er 2% van de massa, zoek dan een lek, een meetfout, product dat naar het riool gaat, of materiaal dat in tanks en leidingen blijft staan. Verliezen verstoppen zich in spoelwater, filterkoek (filter cake, de vaste stof die op een filter achterblijft), opstartproduct en labmonsters.',
          ],
          why: [
            'Massa die mist is niet verdwenen, maar terechtgekomen waar je niet keek: een afvoer, een filter, de wand van een leiding. Daarom zoek je de gaten bij de stromen die je niet meet.',
          ],
          simpler: [
            'Denk aan een zak sinaasappels die je uitperst. Je krijgt sap, en de rest is schil en pulp. Het sap in verhouding tot de zak is je opbrengst. Mist er iets, dan kijk je in het afval.',
          ],
          ask: ['r1'],
        },
        {
          id: 'volume',
          title: 'Massa, niet volume',
          teach: [
            'Vraag om balansen in massa, niet in volume. Volumes veranderen met temperatuur en menging: 1 liter water plus 1 liter ethanol geeft ongeveer 1,92 liter, geen 2. Massa telt altijd op.\n\nEn check of de voorraad in de tanks aan het begin en eind van de periode is meegenomen. Anders lijkt een tank die in de loop van de week volliep een verlies, en een tank die leegliep een winst.',
          ],
          why: [
            'Bij het mengen schuiven moleculen in elkaar, en door warmte zet een vloeistof uit. Het volume verandert dus, de massa niet. Daarom telt massa altijd op en volume niet.',
          ],
          simpler: [
            'Denk aan een pot knikkers waar je zand bij schept. Het zand zakt tussen de knikkers, dus de pot lijkt niet voller. Het gewicht klopt wel: weeg je de pot, dan telt alles op. Volume liegt, massa niet.',
          ],
          ask: ['r3'],
        },
        {
          id: 'close',
          title: 'Sluit de balans?',
          teach: [
            'In de praktijk sluit een weekbalans vaak maar op zo’n 1 à 2% (een vuistregel), omdat elke meter zijn eigen fout heeft. Experts verschillen over de grens: sommige locaties boeken 2% af als “onverklaard verlies”; goede vragen per meter de meetfout op en noemen een gat pas echt als het groter is dan die fouten samen.\n\nKlassieke valkuil: een opbrengst die er prachtig uitziet omdat de meter op de input te laag meet. Scherpe vraag: “Welke meter vertrouwen we het meest, en wanneer is die gecontroleerd?”',
          ],
          why: [
            'Elke meter heeft een eigen meetfout, en die fouten tellen in een balans bij elkaar op. Daarom sluit hij nooit helemaal. Een gat kleiner dan de meetfouten samen bewijst dus nog niets.',
          ],
          simpler: [
            'Denk aan je horloge en dat van een collega. Beide lopen een beetje fout, de ene voor en de andere achter. Het verschil tussen de horloges kan dus groter lijken dan elke fout. Pas als het groter is dan hun fouten samen, is er echt iets mis.',
          ],
          example: {
            kind: 'worked',
            text: 'Een siroopstap lost per batch 1.000 kg suiker op in 500 kg water: 1.500 kg erin. Eruit: 1.440 kg siroop op de weegcellen (load cells, weegsensoren onder het vat) en 30 kg filterkoek: 1.470 kg.\n\nEr mist 30 kg, 2% van de input. Opbrengst aan siroop: 1.440 / 1.500 = 96%.\n\nWaar blijft die 30 kg? De batch wordt in een open vat naar 85 °C verwarmd, dus er verdampt water.\n\nEen suikerbalans geeft uitsluitsel: zit alle 1.000 kg suiker in de siroop en de koek, dan is wat mist water, en is de siroop iets sterker dan het recept. Mist er ook suiker, zoek dan naar morsen of product dat in de leidingen blijft staan.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De balans sluit op 2% na. Voordat we het een verlies noemen, maken we hem eerst op droge stof.”',
      recall: [
        {
          q: 'Een droger krijgt nat poeder binnen en geeft gedroogd poeder af. Alle vaste stof gaat met het poeder mee. Welke grootheid volg je om de stroom gedroogd poeder uit te rekenen?',
          why: 'De vaste stof verandert niet in de droger, dus haar massa erin is gelijk aan haar massa eruit. Het water en het volume veranderen wel.',
          options: [
            'Het volume van het poeder: dat blijft gelijk tijdens het drogen',
            'Het water in het poeder: dat is erin en eruit hetzelfde',
            'De vaste stof in het poeder: die gaat onveranderd door de droger',
            'De temperatuur van het poeder: die bepaalt hoeveel water eruit gaat',
          ],
          answer: 'De vaste stof in het poeder: die gaat onveranderd door de droger',
        },
        {
          q: 'Eén batch gebruikt 2.000 kg grondstof en levert 1.700 kg goed product. Wat is de opbrengst, in procent?',
          number: 85,
          tolerance: 0.5,
          unit: '%',
          why: 'Opbrengst = goede output / input = 1.700 / 2.000 = 85%.',
        },
        {
          q: 'Over een week sluit de massabalans van een mengtank niet: 6% van de input mist. Wat is de juiste eerste stap?',
          options: [
            'De 6% boeken als normaal procesverlies en door naar het volgende onderwerp',
            'De meters, de voorraadverandering en kleine stromen zoals spoelwater controleren',
            'De tank vervangen, want zo’n gat wijst op een lek in de wand van de opslagtank',
            'De nachtdienst om uitleg vragen, want verliezen ontstaan meestal ’s nachts',
          ],
          answer: 'De meters, de voorraadverandering en kleine stromen zoals spoelwater controleren',
          why: 'De meeste gaten komen uit meten, voorraadverschillen of vergeten stromen; pas daarna is het echt verlies.',
        },
        {
          q: 'Waarom rekenen procesengineers balansen in massa en niet in volume?',
          options: [
            'Massa blijft behouden; volume verandert met temperatuur en menging',
            'Massa is makkelijker en goedkoper te meten dan volume',
            'Volume meten is in een procesfabriek te onnauwkeurig om bruikbaar te zijn',
            'Klanten betalen per kg product, dus de boeken moeten in kg',
          ],
          answer: 'Massa blijft behouden; volume verandert met temperatuur en menging',
          why: 'Alleen massa telt gegarandeerd op; volumes kunnen krimpen of uitzetten, zoals water plus ethanol laat zien.',
        },
      ],
      practice: [
        {
          q: 'Je maakt een massabalans voor één stap. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Teken een kader om de stap',
            'Zet elke stroom erin en eruit in kilo’s op een rij',
            'Kijk of erin gelijk is aan eruit plus ophoping',
            'Zoek de ontbrekende massa als het niet sluit',
          ],
          why: 'Je begint met het kader, want dat bepaalt welke stromen meetellen. Pas als alle stromen op een rij staan, kun je zien of het sluit en zo niet, waar je moet zoeken.',
        },
        {
          q: 'Een massabalans sluit niet. Waar kan de ontbrekende massa zitten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De prijs die voor de grondstof is betaald',
            'Water dat uit een open vat is verdampt',
            'Filterkoek en spoelwater',
            'Een meter die te laag meet',
            'Een tank die in de week volliep en niet is meegeteld',
          ],
          answers: [
            'Water dat uit een open vat is verdampt',
            'Filterkoek en spoelwater',
            'Een meter die te laag meet',
            'Een tank die in de week volliep en niet is meegeteld',
          ],
          why: 'Massa mist waar je niet kijkt: damp, afval, een foute meter of voorraad die je vergat. De prijs van de grondstof zegt niets over kilo’s.',
        },
      ],
      situation: {
        scene: 'Je zit bij een sausfabrikant. Finance zegt dat de lijn het afgelopen kwartaal 5% meer tomatenpuree verbruikte dan het recept. De productiemanager zegt dat het recept “maar theorie” is.',
        ask: 'Wat vraag je om die 5% te vinden?',
        model: 'Kunnen we een week lang een massabalans over de lijn maken: puree erin op gewicht, product eruit op gewicht, plus afkeur, opstart- en restproduct, spoelwater en monsters? Wordt de puree op gewicht of op volume gedoseerd, en wanneer is die meter gecontroleerd? Worden de tankvoorraden aan begin en eind van elke periode geteld? En verschilt die 5% per ploeg of product? Dan wijst het naar een werkwijze, niet naar het recept.',
        rubric: [
          'Stelt een massabalans over de lijn voor met alle stromen',
          'Checkt hoe de puree wordt gedoseerd en gemeten',
          'Vraagt naar voorraadverschillen en een uitsplitsing per ploeg of product',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat een massabalans is en waarom je er verliezen mee vindt.',
      terms: [
        {
          term: 'Massabalans',
          def: 'In = uit + ophoping, voor het totaal en per component.',
        },
        {
          term: 'Ophoping',
          def: 'Wat zich in de periode binnen het kader opstapelt, zoals een tank die volloopt; nul in stationaire toestand.',
        },
        {
          term: 'Componentbalans',
          def: 'Een massabalans voor één stof, zoals water, suiker of droge stof.',
        },
        {
          term: 'Tie component',
          def: 'Een component die er onveranderd doorheen gaat, zoals droge stof, en de andere stromen vastlegt.',
        },
        {
          term: 'Opbrengst',
          def: 'Nuttige output gedeeld door input, meestal in kg per kg.',
        },
      ],
    },
    {
      id: 'eng.process.energy',
      gist: 'Voelbare warmte is Q = m × cp × ΔT, verdampen vraagt veel meer latente warmte; warmteterugwinning bespaart meestal het meest.',
      title: 'Energiebalans: verwarmen, koelen, indampen',
      pre: [
        {
          q: 'Wat kost meer energie: 1 kg water verwarmen van 20 naar 100 °C, of 1 kg water van 100 °C laten verdampen?',
          options: [
            'Verwarmen van 20 naar 100 °C, ongeveer zeven keer zoveel',
            'Allebei ongeveer evenveel energie',
            'Verwarmen, omdat water moeilijk opwarmt',
            'Verdampen, ongeveer zeven keer zoveel',
          ],
          answer: 'Verdampen, ongeveer zeven keer zoveel',
          why: 'Verwarmen kost ongeveer 4,2 kJ per kg per °C × 80 °C = 336 kJ; verdampen ongeveer 2.260 kJ, bijna zeven keer zoveel.',
        },
      ],
      parts: [
        {
          id: 'sensible',
          title: 'Voelbare warmte',
          teach: [
            'Ook energie blijft behouden. Wat erin gaat als stoom, gas, elektriciteit of warm product, komt ergens weer uit: als warmte in het product, verlies naar de omgeving, of warm koelwater.\n\nEnergie tel je in kilojoule (kJ); 1 kWh, de eenheid op je stroomrekening, is 3.600 kJ. Een energiebalans (energy balance) vertelt hoeveel verwarming of koeling een stap nodig heeft, en waar de energie weglekt.',
            'Voelbare warmte is warmte die je voelt: ze verandert de temperatuur. Q = m × cp × ΔT: massa × soortelijke warmte × temperatuurverschil. Soortelijke warmte is de energie om 1 kg 1 °C op te warmen: zo’n 4,2 kJ voor water, 3,5 tot 4 voor de meeste waterige levensmiddelen, ongeveer 2 voor oliën.\n\n1.000 kg water 50 °C opwarmen kost 1.000 × 4,2 × 50 = 210.000 kJ. Gedeeld door 3.600 is dat ongeveer 58 kWh.',
          ],
          why: [
            'Energie verdwijnt niet maar verandert van vorm en plaats. Wat als stoom of stroom binnenkomt, eindigt als warmte in het product, als verlies naar buiten of in het koelwater. Zo vind je waar het lekt.',
            'Warmte laat deeltjes sneller bewegen, en dat is temperatuur. Meer massa betekent meer deeltjes die sneller moeten, en een grotere stijging vraagt meer duw per deeltje. Daarom schaalt de energie met massa en stijging.',
          ],
          simpler: [
            'Denk aan een waterkoker. De stroom die erin gaat, verdwijnt niet. Het water wordt warm, de buitenkant wordt warm en er komt wat stoom uit. Alles wat erin gaat, komt ergens weer uit.',
            'Denk aan een pan water op het fornuis. Meer water kost meer gas om warm te krijgen, en bijna koken kost meer dan lauw maken. Hoe meer water en hoe hoger de stijging, hoe meer energie.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'latent',
          title: 'Latente warmte',
          teach: [
            'Latente warmte verandert de fase, van vloeistof naar damp, bij gelijke temperatuur. 1 kg water van 100 °C verdampen kost ongeveer 2.260 kJ, bijna zeven keer zoveel als het opwarmen van 20 naar 100 °C.\n\nDaarom vreten indampers en drogers energie, en daarom is water eerst mechanisch eruit halen veel goedkoper dan het wegkoken: persen, centrifuges, of membranen, fijne filters die water doorlaten en de rest tegenhouden.',
          ],
          why: [
            'Bij verdampen gaat de energie niet naar snellere deeltjes maar naar het losmaken van de bindingen tussen de moleculen in de vloeistof. Daarom blijft de temperatuur gelijk terwijl er veel energie nodig is.',
          ],
          simpler: [
            'Denk aan ijsblokjes in een glas water. Zolang er ijs smelt, blijft het glas koud, hoeveel warmte het ook uit de kamer trekt. Die warmte gaat niet naar een hogere temperatuur, maar naar het smelten zelf.',
          ],
          ask: ['r2'],
        },
        {
          id: 'power',
          title: 'Vermogen en terugwinning',
          teach: [
            'Vermogen (power) is energie per tijd: 1 kW is 1 kJ per seconde. Om 2 kg per seconde 10 °C op te warmen heb je 2 × 4,2 × 10 = 84 kW nodig.\n\nZo zie je of een verwarmer, ketel of koelmachine (chiller) groot genoeg is. De klassieke besparing is warmteterugwinning: een warme uitgaande stroom gebruiken om de koude ingaande voor te warmen. In een pasteur gebeurt dat in de regeneratiesectie, waar warme en koude melk langs elkaar stromen.',
          ],
          why: [
            'Vermogen is energie per seconde, dus je deelt de energie door de tijd waarin ze geleverd moet worden. Een warme uitgaande stroom heeft die warmte al, dus een wisselaar hoeft haar niet opnieuw te maken.',
          ],
          simpler: [
            'Denk aan een ventilatiesysteem dat de warme lucht uit het huis langs de koude lucht van buiten laat stromen. De verse lucht is al warm voordat de verwarming erbij komt. Zo hoeft de verwarming minder te leveren.',
          ],
          example: {
            kind: 'worked',
            text: 'Een pasteur verwarmt 10.000 kg melk per uur (cp 3,9 kJ per kg per °C) van 4 naar 72 °C. Zonder terugwinning kost dat 10.000 × 3,9 × 68 / 3.600 = ongeveer 737 kW, helemaal uit heet water of stoom.\n\nIn de praktijk gebruikt de regeneratiesectie de hete gepasteuriseerde melk om de koude melk voor te warmen, zeg van 4 naar 65 °C, en koelt tegelijk de uitgaande melk af. De verwarmer hoeft dan alleen nog van 65 naar 72 °C: ongeveer 76 kW. Warmteterugwinning scheelt zo’n 90% van de verwarming.',
          },
          ask: ['r1', 'r3', 'c1'],
        },
        {
          id: 'evap',
          title: 'Indampers zuiniger maken',
          teach: [
            'Over indampers discussiëren experts graag. Een eenvoudige heeft zo’n 1,1 kg stoom nodig per kg weggekookt water. Meertraps indampers verwarmen de volgende trap met de damp: met drie trappen is het zo’n 0,4 kg. Mechanische damprecompressie (MVR) perst de damp elektrisch samen zodat hij opnieuw verwarmt: meestal 10 tot 30 kWh stroom per ton water. Gas- tegen stroomprijs bepaalt of dat loont.\n\nTypische valkuil: aanslag op hete oppervlakken laat het stoomverbruik langzaam stijgen. Scherpe vraag: “Hoeveel kg water haalt één kg stoom hier weg?”',
          ],
          why: [
            'Elke trap van een meertrapsindamper gebruikt de damp van de vorige als warmtebron, zodat dezelfde energie meer dan eenmaal water verdampt. Aanslag op de wand isoleert, dus de stoom moet harder werken.',
          ],
          simpler: [
            'Denk aan een rij waterraderen langs een helling. Het water dat het bovenste rad draaide, valt op het volgende en daarna op het rad eronder. Hetzelfde water doet zo telkens opnieuw werk. Een meertrapsindamper doet dat met damp.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk niet eerst naar de verwarmer. Kijk naar de regeneratie. Groeit die dicht met aanslag, dan moet de verwarmer het werk doen.”',
      recall: [
        {
          q: 'Je verwarmt 500 kg water met 60 °C. Verwaarloos verliezen. Wat gebeurt er met de benodigde energie als je 1.000 kg water met dezelfde 60 °C verwarmt?',
          why: 'Q = m × cp × ΔT: bij dezelfde cp en dezelfde stijging is de energie evenredig met de massa. Dubbel zoveel water kost dubbel zoveel energie.',
          options: [
            'Ze blijft gelijk, want de temperatuurstijging is gelijk',
            'Ze halveert, want de warmte wordt over meer water verdeeld',
            'Ze stijgt een beetje, want groter water warmt trager op',
            'Ze verdubbelt, want de energie schaalt mee met de massa',
          ],
          answer: 'Ze verdubbelt, want de energie schaalt mee met de massa',
        },
        {
          q: 'Een continue verwarmer warmt een productstroom op. De stroom wordt anderhalf keer zo groot, en het product moet nog steeds evenveel graden opwarmen. Wat gebeurt er met het benodigde vermogen?',
          why: 'Vermogen is energie per seconde. Per seconde moet er anderhalf keer zoveel massa evenveel graden op, dus de energie per seconde stijgt in gelijke mate.',
          options: [
            'Het stijgt ook anderhalf keer, want vermogen volgt het massadebiet',
            'Het blijft gelijk, want de temperatuurstijging is niet veranderd',
            'Het daalt, want het product blijft korter in de verwarmer zitten',
            'Het stijgt met het kwadraat van de stroom, zoals bij een pomp',
          ],
          answer: 'Het stijgt ook anderhalf keer, want vermogen volgt het massadebiet',
        },
        {
          q: 'Een zuivelfabriek wil de energie voor drogen verlagen. Waarom is water eerst persen of centrifugeren per kg veel goedkoper dan wegkoken?',
          options: [
            'Uitgeperst water is kouder, dus er is achteraf minder koeling nodig',
            'Het water gaat als vloeistof weg, dus latente warmte is niet nodig',
            'Persen draait op stroom, en stroom kost minder dan stoom',
            'Mechanisch scheiden haalt ook de opgeloste vaste stoffen eruit',
          ],
          answer: 'Het water gaat als vloeistof weg, dus latente warmte is niet nodig',
          why: 'Persen, centrifugeren en membranen verplaatsen het water als vloeistof. Alleen wegkoken moet de latente warmte leveren, zo’n 2.260 kJ per kg.',
        },
        {
          q: 'Een fabriek wil de verwarmingsenergie van een continue pasteur omlaag brengen. Welke maatregel bespaart meestal het meest?',
          options: [
            'Het temperatuursetpoint verhogen zodat de melk sneller opwarmt',
            'Het hete uitgaande product het koude ingaande laten voorwarmen',
            'Een grotere pomp plaatsen zodat de melk er sneller doorheen gaat',
            'Een snellere temperatuursensor zodat de stoomklep eerder reageert',
          ],
          answer: 'Het hete uitgaande product het koude ingaande laten voorwarmen',
          why: 'Warmteterugwinning kan zo’n 90% van de verwarming dekken, zoals in de regeneratiesectie van een pasteur.',
        },
        {
          q: 'Een fabriek wil het stoomverbruik van een indamper omlaag brengen. Hoe bespaart een meertrapsindamper stoom?',
          options: [
            'Hij koelt het binnenkomende sap, zodat er minder water te koken is',
            'Hij perst het meeste water eruit vóór de eerste trap',
            'Elke trap gebruikt de damp van de vorige trap als warmtebron',
            'Hij draait de trappen op hogere stoomdruk, zodat elk kg stoom meer doet',
          ],
          answer: 'Elke trap gebruikt de damp van de vorige trap als warmtebron',
          why: 'De damp uit de ene trap is warm genoeg om de volgende te verwarmen. Zo verdampt dezelfde energie meer dan één keer water.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke situatie aan het soort warmte.',
          kind: 'match',
          pairs: [
            ['Melk van 4 naar 72 °C verwarmen', 'Voelbare warmte: de temperatuur stijgt'],
            ['Water wegkoken in een indamper', 'Latente warmte: het water verandert van fase'],
            ['Een product in een koelmachine afkoelen', 'Voelbare warmte: de temperatuur daalt'],
            [
              'Stoom die condenseert op een heet oppervlak',
              'Latente warmte: de stoom geeft energie af bij gelijke temperatuur',
            ],
          ],
          why: 'Verandert de temperatuur, dan is het voelbare warmte. Verandert alleen de fase, dan is het latente warmte, en dan blijft de temperatuur gelijk.',
        },
        {
          q: 'Je wilt weten of een verwarmer groot genoeg is. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Bepaal hoeveel product er per seconde doorheen gaat',
            'Bepaal hoeveel graden het product moet opwarmen',
            'Vermenigvuldig met de soortelijke warmte: dat is het vermogen in kW',
            'Zoek een warme uitgaande stroom die een deel kan overnemen',
          ],
          why: 'Vermogen is energie per seconde, dus je begint bij de stroom per seconde en de temperatuurstijging. Daarna weet je wat de verwarmer moet leveren en of terugwinning een deel kan overnemen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabriek van zuivelingrediënten. De indamper, die melk indikt door water weg te koken, kan het niet bijbenen, en de engineeringmanager vraagt om een grotere ketel van €2 miljoen.',
        ask: 'Wat vraag je eerst?',
        model: 'Hoeveel stoom gebruikt de indamper per kg verdampt water, en hoe verhoudt dat zich tot het ontwerp en tot vorig jaar? Zit er aanslag in, en hoe vaak wordt hij gereinigd? Gaat het condensaat, het hete water dat van de stoom overblijft, terug naar de ketel? En kan er vóór de indamper meer water uit, met membranen, wat per kg veel minder energie kost dan wegkoken?',
        rubric: [
          'Vraagt naar stoomverbruik per kg verdampt water ten opzichte van het ontwerp',
          'Checkt vervuiling, reiniging en condensaatretour',
          'Brengt water mechanisch verwijderen vóór het indampen in',
        ],
      },
      sayIt: 'Leg een operationeel manager in 60 seconden uit waarom water verdampen zoveel meer energie kost dan het opwarmen.',
      terms: [
        {
          term: 'Voelbare warmte',
          def: 'Warmte die de temperatuur verandert: massa × soortelijke warmte × temperatuurverschil.',
        },
        {
          term: 'Soortelijke warmte',
          def: 'Energie om 1 kg 1 °C op te warmen, geschreven als cp; ongeveer 4,2 kJ voor water.',
        },
        {
          term: 'Latente warmte',
          def: 'Warmte die de fase verandert bij gelijke temperatuur; zo’n 2.260 kJ per kg om water te verdampen.',
        },
        {
          term: 'Warmteterugwinning',
          def: 'Een warme uitgaande stroom gebruiken om een koude ingaande op te warmen.',
        },
        {
          term: 'Regeneratiesectie',
          def: 'Het deel van een pasteur waar het warme uitgaande product het koude ingaande product voorverwarmt.',
        },
      ],
    },
    {
      id: 'eng.process.blending',
      gist: 'Mengen tot een streefwaarde is een totale balans plus een componentbalans; bij terugvoer krijgt de unit meer dan de verse voeding.',
      title: 'Mengen, standaardiseren en terugvoer',
      pre: [
        {
          q: 'Een zuivelfabriek mengt room met 40% vet en ondermelk (skim milk) met bijna geen vet tot melk met 3% vet. Welk hulpmiddel geeft het snelst de mengverhouding?',
          options: [
            'Een volumebalans in liters over de mengtank',
            'Een energiebalans over de separator en de koeler',
            'De verblijftijd van de room in de mengtank',
            'Een vetbalans samen met een totale massabalans',
          ],
          answer: 'Een vetbalans samen met een totale massabalans',
          why: 'Twee onbekenden, de hoeveelheid room en ondermelk, vragen twee vergelijkingen: één voor de totale massa en één voor het vet.',
        },
      ],
      parts: [
        {
          id: 'mix',
          title: 'Mengen tot een streefwaarde',
          teach: [
            'Twee stromen mengen tot een streefwaarde is een balans met twee onbekenden: hoeveel van A en hoeveel van B. Je hebt twee vergelijkingen nodig: de totale massabalans en een componentbalans voor de stof waarop je mikt.\n\nZuivelfabrieken doen dit de hele dag. Standaardiseren is melk of room op een exact vetgehalte brengen. De separator (centrifuge) splitst melk in room, vaak ingesteld op 35 tot 40% vet, en ondermelk met ongeveer 0,04 tot 0,07% vet (Tetra Pak, Dairy Processing Handbook).',
            'Het mengkruis (Pearson square) is de snelle route. Zet de streefwaarde in het midden, de gehaltes van de twee stromen links. Delen A = streefwaarde − gehalte B; delen B = gehalte A − streefwaarde.\n\nHet voorbeeld uit het handboek: room van 40% en ondermelk van 0,05% tot melk van 3%. Room: 3 − 0,05 = 2,95 delen; ondermelk: 40 − 3 = 37 delen. Dus 2,95 kg room met 37 kg ondermelk geeft 39,95 kg melk van 3%.',
          ],
          why: [
            'Twee onbekenden vragen om twee vergelijkingen. De massabalans geeft het totaal, en de componentbalans geeft hoeveel van de gezochte stof erin zit. Samen leggen ze de verhouding vast.',
            'Het gehalte van het mengsel ligt tussen dat van de twee stromen, en dichter bij de stroom waarvan je meer neemt. Het mengkruis leest dat af: de afstand tot het ene gehalte is het aandeel van het andere.',
          ],
          simpler: [
            'Denk aan limonade maken van siroop en water. Je wilt een bepaalde sterkte en een bepaalde hoeveelheid. Dat zijn twee eisen, en daarmee reken je uit hoeveel siroop en hoeveel water je nodig hebt.',
            'Denk aan een theemenger die soorten thee mengt tot een bepaalde smaak. Ligt de gewenste smaak dicht bij de ene soort, dan gaat daar veel van in en weinig van de andere. Het mengkruis rekent die verhouding uit.',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek heeft 10.000 kg volle melk met 4,2% vet en wil melk met 3,5% vet. Ze scheidt room af met 40% vet. De vetbalans geeft: er komt 191,8 kg room af en er blijft 9.808,2 kg melk van 3,5% over.\n\nVet erin: 420 kg. Vet eruit: 76,7 kg in de room en 343,3 kg in de melk.',
            ask: 'Is het vet in de room verloren, en wat gebeurt er met het vetgehalte van de melk als de fabriek meer room afschept dan 191,8 kg?',
            reveal: 'Nee, het vet is niet verloren: 76,7 + 343,3 = 420 kg, dus de balans sluit. Het vet zit alleen in de room.\n\nSchept de fabriek meer room af, dan blijft er minder vet in de melk en zakt die onder de 3,5%. Schept ze te weinig af, dan geeft ze vet weg, want de melk blijft boven de spec. Daarom regelen zuivelfabrieken de roomstroom zo precies; de room zelf gaat als room of boter de deur uit.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'recycle',
          title: 'Terugvoer',
          teach: [
            'Terugvoer (recycle) stuurt materiaal van verderop in het proces terug naar een eerder punt: product buiten spec dat in de volgende batch wordt verwerkt (rework), moederloog terug naar een kristallisator, condensaat terug naar de ketel.\n\nMet terugvoer krijgt de unit meer dan de verse voeding: voeding unit = verse voeding + terugvoer. Teken twee kaders: één om de hele fabriek, waar de terugvoer tegen elkaar wegvalt, en één om de unit, waar hij meetelt.',
          ],
          why: [
            'Wat van een later punt terugkomt, loopt opnieuw door de unit. De unit krijgt dus verse voeding plus terugvoer, terwijl om de hele fabriek heen alleen de verse voeding binnenkomt.',
          ],
          simpler: [
            'Denk aan een fontein die haar eigen water rondpompt. Het water dat van boven valt, gaat terug naar de pomp. De pomp krijgt dus meer water dan er vers bijkomt, want het water van de lus komt erbovenop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'purge',
          title: 'De spuistroom',
          teach: [
            'Een terugvoerlus verzamelt wat ze niet kan verwijderen. Zout in hergebruikt reinigingswater of een verontreiniging in een oplosmiddel hoopt zich elke ronde op. Een spuistroom (purge), een kleine stroom die continu wordt afgetapt, houdt dat in toom.\n\nIn stationaire toestand voert de spuistroom precies af wat er binnenkomt: spuidebiet × concentratie in de spui = verontreiniging erin. Een kleinere spuistroom spaart materiaal maar laat de concentratie stijgen.',
          ],
          why: [
            'Een stof die de lus niet kan verlaten, stapelt zich op bij iedere ronde. De concentratie stijgt tot de spuistroom net zoveel afvoert als er bijkomt. Bij een kleinere spuistroom ligt dat evenwicht hoger.',
          ],
          simpler: [
            'Denk aan een aquarium. Vuil en afval hopen zich op in het water, en een deel vervangen ruimt ze op. Een spuistroom is hetzelfde: je tapt telkens wat af, zodat het vuil niet blijft oplopen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'rework',
          title: 'Herbewerking verbergt verlies',
          teach: [
            'De totale opbrengst kan herbewerking verbergen. First time right (first-pass yield) telt alleen wat in één keer goed is. Een lijn die van 2.000 kg er 1.500 in één keer goed maakt, 400 kg met succes herbewerkt en 100 kg verliest, haalt 75% first time right maar 95% totale opbrengst.\n\nHerbewerken kost capaciteit, vaak op de bottleneck. Scherpe vraag: “Hoeveel van wat door deze unit gaat is herbewerking?”',
          ],
          why: [
            'Herbewerkt materiaal loopt opnieuw door de installatie en bezet capaciteit. Het eindresultaat ziet er dan goed uit, terwijl het verlies in de herbewerking verstopt zit. Alleen first time right laat dat zien.',
          ],
          simpler: [
            'Denk aan een toets met een herkansing. Het slagingspercentage na de herkansing ziet er mooier uit dan dat van de gewone toets. Kijk je alleen naar het eindresultaat, dan zie je niet hoeveel leerlingen opnieuw moesten.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Onze melk zit gemiddeld op 3,56% bij een spec van 3,5%. Dat is 0,06 procentpunt vet weggegeven op elke liter.”',
      recall: [
        {
          q: 'Een gemengde melk meet 3,8% vet, het doel is 3,5%. Je mengt room (veel vet) met ondermelk (bijna geen vet). Wat pas je aan in het mengsel?',
          why: 'Het vetgehalte van het mengsel ligt tussen dat van de twee stromen. Meer van de magere stroom trekt het gehalte omlaag, meer room trekt het omhoog.',
          options: [
            'Iets meer ondermelk erbij, want die bevat bijna geen vet',
            'Iets meer room erbij, want die bevat veel vet',
            'Het mengsel langer roeren zodat het vet zich verdeelt',
            'Het mengsel opwarmen zodat het overtollige vet smelt en eraf gaat',
          ],
          answer: 'Iets meer ondermelk erbij, want die bevat bijna geen vet',
        },
        {
          q: 'Een unit krijgt 5.000 kg per uur verse voeding. 8% van alles wat ze produceert is buiten spec en gaat direct terug in haar voeding. Wat klopt er in stationaire toestand voor de stroom door de unit?',
          options: [
            'Hij is 5.000 kg/h: de recycle is geen nieuw materiaal',
            'Hij is lager dan 5.000 kg/h: het deel buiten spec gaat eruit',
            'Hij is hoger dan 5.000 kg/h: de unit neemt ook de recycle op',
            'Hij is lager in de unit, omdat de recycle daar wegvalt',
          ],
          answer: 'Hij is hoger dan 5.000 kg/h: de unit neemt ook de recycle op',
          why: 'De unit ziet meer dan de verse voeding: voeding unit = verse voeding + recycle. Alleen in het vak rond de hele fabriek valt de recycle weg.',
        },
        {
          q: 'Een lus hergebruikt reinigingswater en tapt daar een kleine spuistroom van af. Waarom is die spuistroom nodig?',
          options: [
            'Om het verlies aan reinigingswater in de lus op te vangen',
            'Om het water tussen twee reinigingen af te koelen',
            'Om het reinigingswater in de lus op temperatuur te houden',
            'Omdat zouten en vuil zich anders elke ronde ophopen',
          ],
          answer: 'Omdat zouten en vuil zich anders elke ronde ophopen',
          why: 'Wat de lus niet kan verwijderen hoopt zich op; de spuistroom tapt zoveel af als er binnenkomt, zodat de concentratie niet blijft stijgen.',
        },
        {
          q: 'Een lijn maakt 1.000 kg. 900 kg is in één keer goed, 80 kg wordt herbewerkt tot goed product en 20 kg gaat verloren. Wat is het first-time-right-percentage?',
          options: ['90%', '98%', '92%', '80%'],
          answer: '90%',
          why: 'First time right telt alleen wat in één keer goed is: 900 / 1.000 = 90%. De totale opbrengst zou 980 / 1.000 = 98% zijn.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten hoeveel room en ondermelk er in een mengsel moeten. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Kies het vetgehalte waar je op mikt',
            'Schrijf de totale massabalans op',
            'Schrijf de vetbalans op',
            'Los op hoeveel van elke stroom je nodig hebt',
          ],
          why: 'Eerst het doel, dan de twee vergelijkingen die samen de twee onbekenden vastleggen. Pas daarna kun je de hoeveelheden uitrekenen.',
        },
        {
          q: 'Een lus hergebruikt water en tapt er een spuistroom van af. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een grotere spuistroom spaart meer materiaal',
            'Zonder spuistroom stijgt het vuil in de lus bij iedere ronde',
            'In stationaire toestand voert de spuistroom net zoveel af als er binnenkomt',
            'Een kleinere spuistroom laat het vuilniveau in de lus stijgen',
            'De spuistroom maakt het water schoner door het af te koelen',
          ],
          answers: [
            'Zonder spuistroom stijgt het vuil in de lus bij iedere ronde',
            'In stationaire toestand voert de spuistroom net zoveel af als er binnenkomt',
            'Een kleinere spuistroom laat het vuilniveau in de lus stijgen',
          ],
          why: 'De spuistroom is de enige uitgang voor wat de lus niet kan verwijderen. Een grotere spuistroom kost materiaal, een kleinere laat het vuil hoger oplopen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. De gestandaardiseerde melk zit gemiddeld op 3,56% vet bij een spec van minstens 3,5%. De plantmanager zegt: “Liever iets erboven dan eronder; niemand klaagt over extra vet.”',
        ask: 'Wat leg je op tafel?',
        model: 'Wat kost 0,06% extra vet per jaar op ons volume, gewaardeerd tegen de roomprijs? Hoe groot is de spreiding van de inline vetmeting, en kunnen we met strakker standaardiseren mikken op bijvoorbeeld 3,52%? En hoe wordt de vetanalyser tegen het lab gecontroleerd?',
        rubric: [
          'Zet een bedrag per jaar op het weggegeven vet',
          'Koppelt het streefpunt aan de spreiding van de meting',
          'Vraagt hoe de inline analyser wordt gecontroleerd',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe een zuivelfabriek melk op een exact vetgehalte standaardiseert.',
      terms: [
        {
          term: 'Standaardiseren',
          def: 'Melk of room op een exact vetgehalte brengen door room en ondermelk te scheiden en terug te mengen.',
        },
        {
          term: 'Mengkruis',
          def: 'Snelle route om twee stromen te mengen: delen A = streefwaarde − B, delen B = A − streefwaarde.',
        },
        {
          term: 'Terugvoer',
          def: 'Materiaal dat van verderop in het proces terug gaat naar een eerder punt, zoals herbewerkt product buiten spec.',
        },
        {
          term: 'Spuistroom',
          def: 'Een kleine stroom die uit een terugvoerlus wordt afgetapt, zodat verontreinigingen zich niet onbeperkt ophopen.',
        },
        {
          term: 'First time right',
          def: 'Het deel van de output dat in één keer goed is, zonder herbewerking.',
        },
      ],
    },
    {
      id: 'eng.process.pinch',
      gist: 'Pinch-analyse berekent hoeveel warmte je maximaal terugwint bij een gekozen ΔTmin: geen warmte over de pinch, geen stoomverwarming eronder, geen koelwater erboven.',
      title: 'Energie in de fabriek: Sankey, pinch en doelen',
      pre: [
        {
          q: 'Een zuivelfabriek loost afvalwater van 60 °C in het riool en verwarmt tegelijk inkomend water van 10 °C met stoom. Wat is het eerste idee van een procesengineer?',
          options: [
            'Het hete afvalwater gebruiken om het inkomende water voor te warmen',
            'De rioolleiding isoleren zodat de warmte er langer in blijft zitten',
            'Een grotere stoomketel kopen voor het extra verwarmen',
            'De temperatuur van de stoom in de ketel verlagen',
          ],
          answer: 'Het hete afvalwater gebruiken om het inkomende water voor te warmen',
          why: 'Een hete stroom die gekoeld moet worden en een koude stroom die verwarmd moet worden, op hetzelfde moment, zijn een match voor warmteterugwinning.',
        },
      ],
      parts: [
        {
          id: 'sankey',
          title: 'Energie per ton',
          teach: [
            'Op fabrieksniveau volgen engineers het specifiek energieverbruik: energie per ton product, in kWh per ton of GJ per ton. Zo kun je weken, producten en locaties vergelijken, als je de productmix kent.\n\nEen Sankey-diagram laat zien waar de energie heen gaat: pijlen zo breed als elke stroom, van gas en elektriciteit erin naar product, verliezen, rookgas en warm water eruit. Je ziet in één oogopslag welk verlies de moeite waard is.',
          ],
          why: [
            'Energie per ton product haalt de omvang van de productie uit het getal, zodat je periodes en fabrieken eerlijk kunt vergelijken. Een Sankey-diagram toont de grootte van elke stroom als de breedte van een pijl.',
          ],
          simpler: [
            'Denk aan je energierekening. Ze zegt niet alleen hoeveel je kwijt bent, je wilt ook weten waar het heen gaat: verwarming, verlichting of koken. Een Sankey-diagram tekent dat met brede en smalle pijlen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'target',
          title: 'Pinch en ΔTmin',
          teach: [
            'Pinch-analyse, vanaf eind jaren zeventig ontwikkeld door Bodo Linnhoff en collega’s, zet de hete stromen die gekoeld en de koude stromen die verwarmd moeten worden op een rij, en berekent hoeveel warmte je er maximaal tussen terugwint.\n\nDat hangt af van het minimaal temperatuurverschil dat je in elke wisselaar toestaat, ΔTmin: het kleinste verschil tussen de hete en de koude stroom. Een kleiner verschil wint meer terug maar vraagt meer oppervlak. 10 K is een gebruikelijke start (platenwisselaars gaan vaak lager); de juiste waarde is een economische keuze.',
            'Het simpelste geval: één hete en één koude stroom met hetzelfde debiet en dezelfde soortelijke warmte in een tegenstroomwisselaar (counterflow). Het temperatuurverschil is dan overal gelijk, dus de koude stroom kan worden opgewarmd tot de inlaattemperatuur van de hete stroom min ΔTmin.\n\nHier gaat het erom welke stromen je aan elkaar koppelt, niet om het ontwerp van de wisselaar zelf.',
          ],
          why: [
            'Warmte stroomt alleen van warm naar koud, en hoe kleiner het temperatuurverschil, hoe trager. Een kleiner minimaal verschil vraagt dus meer oppervlak om dezelfde warmte over te dragen.',
            'Bij gelijk debiet en gelijke soortelijke warmte stijgt de koude stroom precies zoveel als de hete daalt. Het verschil blijft daardoor overal gelijk, en de koude stroom komt tot ΔTmin onder de hete inlaat.',
          ],
          simpler: [
            'Denk aan carpoolen: wie dezelfde kant op moet, rijdt samen. Pinch-analyse zoekt zo uit welke hete stromen warmte aan welke koude stromen kunnen geven. Hoe kleiner het verschil dat je toestaat, hoe meer je deelt, maar de wisselaar wordt groter.',
            'Denk aan een warme leiding naast een koude leiding, met het water in tegengestelde richting. Overal is het verschil even groot. Daardoor kan het koude water bijna zo warm worden als het warme water begon, op dat verschil na.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rules',
          title: 'De pinchregels',
          teach: [
            'Pinch-analyse geeft simpele regels: geen warmte over de pinch heen (het punt waar de hete en koude curve elkaar het dichtst naderen), geen stoomverwarming eronder en geen koelwater erboven. Een regel breken kost altijd extra energie aan beide kanten.\n\nEen warmtepomp tilt restwarmte met elektriciteit naar een bruikbare temperatuur. Steeds meer voedings- en zuivelfabrieken kijken naar warmtepompen nu ze van het gas af gaan; of dat loont, hangt af van de gas- en stroomprijs.',
          ],
          why: [
            'Boven de pinch is er te weinig warmte, eronder te veel. Laat je warmte van boven naar beneden gaan, dan moet boven extra worden bijgestookt en onder extra worden gekoeld: je betaalt aan beide kanten.',
          ],
          simpler: [
            'Denk aan een kas waar de kachel aanstaat terwijl de dakramen openstaan. De warmte gaat meteen weer weg, dus je stookt extra voor niets. Een pinchregel breken is net zo: je betaalt voor energie die je verspilt.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'batch',
          title: 'Batchfabrieken en tijd',
          teach: [
            'Gepubliceerde pinch-studies melden vaak energiebesparingen tussen 10 en 35%, maar de uitkomst verschilt sterk per fabriek. In batchfabrieken zit de adder in de tijd: de hete en de koude stroom zijn er vaak niet op hetzelfde moment, dus je hebt warmteopslag nodig, zoals een heetwatertank.\n\nScherpe vraag: “Welke hete stromen gaan naar het riool of de koeltoren, en welke koude stromen verwarmen we tegelijk met stoom?”',
          ],
          why: [
            'Warmte kan alleen overgaan van een stroom die er nu is naar een stroom die nu iets vraagt. Zijn ze er op andere momenten, dan moet de warmte ertussen ergens liggen, bijvoorbeeld in een geïsoleerde tank.',
          ],
          simpler: [
            'Denk aan een thermoskan. De soep die je ’s ochtends inschenkt, is bij de lunch nog heet. Zo bewaar je warmte voor een moment waarop iemand haar nodig heeft. Een heetwatertank doet dat in een batchfabriek.',
          ],
          example: {
            kind: 'faded',
            text: 'Een kaasfabriek loost 10.000 kg afvalwater per uur van 60 °C in het riool. Tegelijk verwarmt ze 10.000 kg proceswater per uur van 10 naar 55 °C met stoom: 525 kW. Beide stromen zijn water.\n\nEen tegenstroom-platenwisselaar met ΔTmin = 10 K tussen de twee brengt het proceswater op 50 °C en laat het afvalwater vertrekken op 20 °C. Dat wint 466,7 kW terug, ongeveer 89% van de stoom. De stoom hoeft nog maar 58,3 kW te leveren.',
            ask: 'De fabriek overweegt ΔTmin te verlagen van 10 K naar 5 K, waarmee ook die laatste 58,3 kW terugkomt. Wat weeg je af?',
            reveal: 'Een kleiner ΔTmin wint meer terug, maar de wisselaar heeft dan veel meer oppervlak nodig: met 5 K verschil aan beide uiteinden in plaats van 10 K draagt hij zo’n 12% meer warmte over bij het halve temperatuurverschil, dus is er meer dan twee keer zoveel oppervlak nodig. Voor ongeveer 11% van de stoom wordt de wisselaar fors duurder.\n\nDe keuze is economisch: zet de extra kosten van de wisselaar naast de stoom die je per jaar bespaart. Het optimum ligt vaak bij een groter verschil dan het technisch minimum.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “We koelen de ene stroom met koeltorenwater en verwarmen de volgende met stoom, pal naast elkaar. Dat is geld dat over de pinch gaat.”',
      recall: [
        {
          q: 'Twee fabrieken maken hetzelfde product. Fabriek A gebruikte vorige maand 20% minder energie dan fabriek B. Wat moet je weten voordat je zegt dat A zuiniger is?',
          why: 'Een fabriek die minder maakt, gebruikt vanzelf minder energie. Pas de energie per ton product, bij dezelfde productmix, zegt iets over zuinigheid.',
          options: [
            'Hoeveel ton elke fabriek maakte: vergelijk de energie per ton',
            'Of beide fabrieken een Sankey-diagram van hun energie hebben',
            'Hoeveel stoom elke fabriek die maand apart gebruikte',
            'Hoe warm het koelwater van elke fabriek die maand was',
          ],
          answer: 'Hoeveel ton elke fabriek maakte: vergelijk de energie per ton',
        },
        {
          q: 'Een hete stroom komt een tegenstroomwisselaar binnen op 70 °C en een koude stroom met hetzelfde debiet en dezelfde soortelijke warmte op 15 °C. ΔTmin is 10 K. Wat kun je zeggen over de temperatuur waarmee de koude stroom vertrekt?',
          options: [
            'Hij kan de hete inlaattemperatuur halen in een tegenstroomwisselaar',
            'Hij kan tot op ΔTmin van de hete inlaattemperatuur komen',
            'Hij kan ongeveer ΔTmin boven zijn eigen inlaattemperatuur stijgen',
            'Hij kan boven de hete inlaattemperatuur uitkomen bij genoeg oppervlak',
          ],
          answer: 'Hij kan tot op ΔTmin van de hete inlaattemperatuur komen',
          why: 'Bij gelijk debiet en gelijke soortelijke warmte is het verschil overal hetzelfde, dus de koude uitlaat ontmoet de hete inlaat. Hij kan tot op ΔTmin komen (70 − 10 = 60 °C), niet dichterbij.',
        },
        {
          q: 'Een team ontwerpt een warmtewisselaarnetwerk opnieuw met pinch-analyse. Welke van deze regels geldt daarbij?',
          options: [
            'Kies de kleinste ΔTmin die je kunt kopen',
            'Koel boven de pinch met koelwater waar het kan',
            'Verwarm onder de pinch niet met stoom',
            'Verwarm de stromen met de heetste stoom die er is',
          ],
          answer: 'Verwarm onder de pinch niet met stoom',
          why: 'Onder de pinch is al een warmteoverschot; daar met stoom verwarmen betekent betalen voor warmte die je daarna weer moet wegkoelen.',
        },
        {
          q: 'Waarom is warmteterugwinning in een batchfabriek vaak lastiger dan in een continue fabriek?',
          options: [
            'Batchfabrieken draaien overal in het proces op lagere temperaturen',
            'Batchfabrieken mogen geen platenwarmtewisselaars gebruiken',
            'Batchstromen bevatten minder energie per kg product',
            'Hete en koude stromen zijn er vaak niet op hetzelfde moment',
          ],
          answer: 'Hete en koude stromen zijn er vaak niet op hetzelfde moment',
          why: 'Warmte kan alleen overgaan tussen stromen die op hetzelfde moment lopen, tenzij je haar opslaat, bijvoorbeeld in een heetwatertank.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Sankey-diagram', 'Pijlen zo breed als elke energiestroom'],
            ['Specifiek energieverbruik', 'Energie per ton product'],
            ['ΔTmin', 'Het kleinste temperatuurverschil in een wisselaar'],
            ['Pinch', 'Het punt waar de hete en koude curve elkaar het dichtst naderen'],
          ],
          why: 'Een Sankey-diagram toont waar de energie heen gaat. Het specifiek verbruik maakt fabrieken vergelijkbaar, ΔTmin begrenst de wisselaar en de pinch is het knelpunt van het netwerk.',
        },
        {
          q: 'Je ontwerpt een warmtewisselaarnetwerk met pinch-analyse. Welke acties volgen de pinchregels? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een stroom onder de pinch verwarmen met stoom',
            'Een stroom boven de pinch koelen met koelwater',
            'Warmte van een hete stroom boven de pinch naar een koude stroom ook boven de pinch',
            'Warmte van een hete stroom boven de pinch naar een koude stroom eronder',
            'Een stroom boven de pinch verwarmen met stoom',
          ],
          answers: [
            'Warmte van een hete stroom boven de pinch naar een koude stroom ook boven de pinch',
            'Een stroom boven de pinch verwarmen met stoom',
          ],
          why: 'Boven de pinch heb je warmte tekort, dus stoom is daar op zijn plaats. Stoom eronder, koelwater erboven en warmte over de pinch heen kosten extra energie aan beide kanten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een brouwerij. De gasprijs is verdubbeld en de energiemanager wil een nieuwe, zuinigere ketel. Wort, de suikerrijke vloeistof die in het brouwhuis wordt gekookt, geeft veel damp af die zo de schoorsteen in gaat.',
        ask: 'Wat vraag je vóór het besluit over de ketel?',
        model: 'Hebben we een Sankey-diagram of op zijn minst het specifiek energieverbruik per hectoliter, en hoe verhoudt dat zich tot vorig jaar? Welke hete stromen, zoals de damp van het wortkoken, gaan naar de lucht of het riool, en welke koude stromen verwarmen we tegelijk met stoom? Kan een dampcondensor of een warmtepomp die warmte terugwinnen, en hebben we heetwateropslag nodig omdat de timing verschilt?',
        rubric: [
          'Vraagt eerst om een Sankey-diagram of specifieke energiecijfers',
          'Zet verloren hete stromen en met stoom verwarmde koude stromen op een rij',
          'Brengt terugwinning of een warmtepomp in, en opslag voor de timing',
        ],
      },
      sayIt: 'Leg een energiemanager in 60 seconden uit wat pinch-analyse is en wat ΔTmin betekent.',
      terms: [
        {
          term: 'Specifiek energieverbruik',
          def: 'Energie per ton product, in kWh of GJ per ton.',
        },
        {
          term: 'Sankey-diagram',
          def: 'Een diagram van energiestromen met pijlen zo breed als elke stroom, van invoer naar producten en verliezen.',
        },
        {
          term: 'Pinch-analyse',
          def: 'Een methode die berekent hoeveel warmte je maximaal kunt terugwinnen tussen de hete en koude stromen van een fabriek.',
        },
        {
          term: 'Minimaal temperatuurverschil',
          def: 'ΔTmin: het kleinste verschil tussen hete en koude stromen dat je in een wisselaar toestaat; een keuze tussen energie en oppervlak.',
        },
        {
          term: 'Warmtepomp',
          def: 'Een machine die met elektriciteit restwarmte naar een hogere, bruikbare temperatuur tilt.',
        },
      ],
    },
    {
      id: 'eng.process.batch',
      gist: 'Capaciteit is batchgrootte / cyclustijd; de bottleneck is de stap met de langste tijd per batch, na deling door het aantal parallelle vaten.',
      film: 'eng.process.batch',
      title: 'Batchcycli en capaciteit',
      pre: [
        {
          q: 'De batchcyclus van een reactor: vullen 30 minuten, opwarmen 60, reageren 120, afkoelen 45, legen 15, reinigen 30. Welke besparing verhoogt de output per dag het meest?',
          options: [
            '20 minuten van het reageren af, want dat is de kernstap',
            '20 minuten van het reinigen af, want reinigen is pure verspilling',
            'Elke 20 minuten die je in de cyclus wint, levert hetzelfde op',
            'Winst op opwarmen telt het zwaarst, want opwarmen kost energie',
          ],
          answer: 'Elke 20 minuten die je in de cyclus wint, levert hetzelfde op',
          why: 'De output hangt af van de totale cyclustijd, hier 300 minuten; elke minuut telt even zwaar.',
        },
      ],
      parts: [
        {
          id: 'cycle',
          title: 'De batchcyclus',
          teach: [
            'Een batchvat produceert in cycli. De batchcyclustijd is alles tussen twee starts: vullen, opwarmen, reageren of mengen, afkoelen, legen, reinigen, en het wachten op een operator, een labuitslag of een vrije tank verderop.\n\nCapaciteit per vat = batchgrootte / cyclustijd. Een cyclus van 5 uur met 4 ton geeft 0,8 ton per uur, zo’n 19 ton per dag als hij dag en nacht draait.',
          ],
          why: [
            'Een vat start pas een nieuwe batch als de vorige klaar is en het vat leeg en schoon is. Ook wachten houdt het vat bezet. De lengte van het hele rondje bepaalt dus hoeveel batches er in een dag passen.',
          ],
          simpler: [
            'Denk aan een veerboot. De tijd van een rondje is niet alleen het varen, maar ook inladen, uitladen en wachten op de volgende afspraak. Per dag haalt de boot zoveel rondjes als er in de dag passen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          title: 'Waar je tijd wint',
          teach: [
            'Elke minuut in de cyclus telt even zwaar. Engineers willen graag de reactie korter maken, maar vullen, legen, reinigen en wachten nemen vaak een derde van de cyclus in en zijn makkelijker in te korten.\n\nTwee grote: QC-vrijgave, de goedkeuring van het lab voordat een batch door mag, en CIP, cleaning in place: tanks en leidingen spoelen met heet water en reinigingsmiddel zonder ze uit elkaar te halen. Snellere labtests, een inline meting in de leiding of een korter CIP-programma leveren capaciteit op.',
          ],
          why: [
            'Het vat levert alleen product tijdens het reageren, de rest van de cyclus staat het vol of leeg te wachten. Elke minuut die je daar wint, is een minuut extra voor de volgende batch, net zoals een minuut reactietijd.',
          ],
          simpler: [
            'Denk aan een bezorger. De rit zelf is zelden sneller te maken, maar parkeren, bellen en wachten op de klant wel. Elke minuut die je daar wint, telt even zwaar als een minuut op de weg.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bottleneck',
          title: 'De bottleneck in een keten',
          teach: [
            'Met meerdere vaten achter elkaar is de bottleneck de stap die de hele fabriek beperkt: die met de langste tijd per batch, als je de tijd van elke stap eerst deelt door het aantal parallelle vaten in die stap.\n\nEen reactor van 6 uur die een filter van 3 uur voedt, geeft één batch per 6 uur. Zet er een tweede reactor naast en de fabriek maakt elke 3 uur een batch, zolang het filter het bijhoudt.',
          ],
          why: [
            'Een batch kan niet sneller de fabriek uit dan de traagste stap hem doorlaat. Een extra vat in die stap laat er meer tegelijk doorheen, tot een andere stap de grens wordt.',
          ],
          simpler: [
            'Denk aan een keuken waar de koks de gerechten klaarmaken en een afwasser ze afwast. Hoe snel de koks ook zijn, het gaat net zo snel als de afwasser. Komt er een extra kok bij, dan blijft de afwasser de grens.',
          ],
          ask: ['r2'],
        },
        {
          id: 'reports',
          title: 'Echte tijden en campagnes',
          teach: [
            'Batchbesturing volgt vaak een standaard die ISA-88 heet: een recept is opgebouwd uit kleine stappen, die elk een fase heten (doseren, opwarmen, aanhouden, overpompen), met instelwaarden, uitgevoerd door het besturingssysteem.\n\nHet besturingssysteem legt elke fase vast in een batchrapport (batch report). Vraag naar de echte tijd per fase over de laatste 50 batches. Het verschil tussen de snelste en de traagste batches is vaak de grootste capaciteitswinst op de hele locatie.',
            'Experts discussiëren over reinigen: na elke batch, of eerst een campagne van meerdere batches van hetzelfde product? Campagnes sparen CIP-tijd, maar vragen bewijs dat het hygiënisch blijft en langere opslag.\n\nTypische valkuil: vaten die vol staan bij de ploegwissel of in pauzes, omdat niemand de volgende fase start. Scherpe vraag: “Hoeveel minuten per batch staat dit vat te wachten op een mens, het lab of een vrije tank?”',
          ],
          why: [
            'Een recept uit vaste fasen laat het besturingssysteem elke fase een tijd geven. Daardoor staat de echte duur per fase in het batchrapport, en zie je waar de ene batch tijd verliest ten opzichte van de andere.',
            'Bij een campagne blijft het vat tussen batches van hetzelfde product ongereinigd, dus de reinigingstijd vervalt. Het risico is dat er restproduct achterblijft, daarom is bewijs nodig. Een vat dat vol staat te wachten, maakt niets.',
          ],
          simpler: [
            'Denk aan een pitstop bij een race. Die bestaat uit kleine stappen: banden, brandstof, ruit. Meet de ploeg de tijd van elke stap, dan zie je na een tijdje waar de ene stop meer tijd verliest dan de andere.',
            'Denk aan een lunchtrommel waar dag in dag uit dezelfde boterhammen in gaan. Tussendoor hoeft hij amper gewassen. Pas als er iets anders in komt, moet hij worden geschrobd. Zo bespaart een campagne reiniging, maar je moet wel zeker weten dat er niets achterblijft.',
          ],
          example: {
            kind: 'worked',
            text: 'Een mengvat voor verf maakt 3.000 kg per batch. Cyclus: vullen 40 minuten, dispergeren 90 (het pigmentpoeder fijn verdelen in de vloeistof), wachten op het QC-monster 50, bijstellen 20, aftappen 60, reinigen 40: 300 minuten. Capaciteit: 3.000 kg / 5 uur = 600 kg per uur. Het wachten op QC duurt lang omdat het lab de hele locatie bedient.\n\nEen inline viscositeitsmeter (die meet in de leiding hoe dik de verf is) plus een vast spoedmoment voor monsters brengt het wachten terug naar 15 minuten. Nieuwe cyclus: 265 minuten, dus 3.000 / 4,417 uur = 679 kg per uur: 13% meer uit hetzelfde vat, zonder aan het dispergeren te komen.',
          },
          film: true,
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De reactor is niet traag. Hij staat elke batch 50 minuten op het lab te wachten.”',
      recall: [
        {
          q: 'Een vat maakt batches van 6.000 kg met een cyclus van 4 uur. De fabriek voegt aan elke cyclus een uur wachten op het lab toe. Wat gebeurt er met de output per dag?',
          why: 'Capaciteit is batchgrootte gedeeld door cyclustijd. Een langere cyclus betekent minder batches per dag, ook als het vat in die tijd alleen wacht.',
          options: [
            'Ze blijft gelijk, want de batchgrootte is gelijk',
            'Ze stijgt, want het product wordt beter gecontroleerd',
            'Ze daalt, want er passen minder batches in een dag',
            'Ze blijft gelijk, want het lab hoort niet bij het werk van de reactor',
          ],
          answer: 'Ze daalt, want er passen minder batches in een dag',
        },
        {
          q: 'Een vat wacht elke batch op een labuitslag. Wat versnelt de cyclus zonder de reactie aan te raken?',
          why: 'Het wachten op het lab zit in de cyclus maar is geen reactietijd. Een snellere test of inline meting haalt die wachttijd weg, en elke minuut daarvan is een minuut extra capaciteit.',
          options: [
            'Een kortere reactie door een hogere temperatuur',
            'Een langer CIP-programma voor schonere tanks',
            'Minder vaak monsters nemen, zodat het lab minder werk heeft',
            'Een snellere labtest of een meting direct in de leiding',
          ],
          answer: 'Een snellere labtest of een meting direct in de leiding',
        },
        {
          q: 'Twee stappen achter elkaar, zelfde batchgrootte: één reactor van 6 uur per batch, daarna één filter van 2,5 uur per batch. Er komt een tweede, identieke reactor bij; beide delen het filter. Hoe vaak verlaat er nu op z’n best een batch de fabriek?',
          options: ['Elke 2,5 uur', 'Elke 3 uur', 'Elke 6 uur', 'Elke 8,5 uur'],
          answer: 'Elke 3 uur',
          why: 'Twee reactoren geven één batch per 6 / 2 = 3 uur; het filter met 2,5 uur houdt dat bij, dus de reactorstap blijft de bottleneck.',
        },
        {
          q: 'Wat is de beste eerste databron om verborgen capaciteit in een batchfabriek te vinden?',
          options: [
            'De typeplaatjes van de vaten, met hun inhoud en drukklasse',
            'Batchrapporten met de echte fasetijden over veel batches',
            'De oorspronkelijke ontwerpstudie waarvoor de vaten zijn gekocht',
            'De onderhoudslogboeken van de vaten, met storingen en reparaties',
          ],
          answer: 'Batchrapporten met de echte fasetijden over veel batches',
          why: 'Die laten zien waar de tijd echt heen gaat en hoe ver de trage batches van de snelle af zitten.',
        },
      ],
      practice: [
        {
          q: 'Welke dingen horen bij de batchcyclustijd van een vat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het jaarlijkse overleg over het budget van de fabriek',
            'Wachten op een labuitslag',
            'Reinigen na de batch',
            'Wachten op een vrije tank verderop',
            'Vullen en opwarmen',
          ],
          answers: [
            'Wachten op een labuitslag',
            'Reinigen na de batch',
            'Wachten op een vrije tank verderop',
            'Vullen en opwarmen',
          ],
          why: 'De cyclustijd is alles tussen twee starts, ook het wachten. Een budgetoverleg houdt het vat niet bezet.',
        },
        {
          q: 'Koppel elke term aan wat het is.',
          kind: 'match',
          pairs: [
            ['QC-vrijgave', 'De goedkeuring van het lab voordat een batch door mag'],
            ['CIP', 'Tanks en leidingen spoelen zonder ze uit elkaar te halen'],
            ['Fase', 'Een kleine stap uit een recept, zoals doseren'],
            ['Batchrapport', 'Het vastgelegde tijdverloop van elke fase'],
          ],
          why: 'QC-vrijgave en CIP zijn twee grote tijdposten in de cyclus. Fasen en het batchrapport laten zien hoe lang elke stap echt duurt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de specialistische chemie. De locatie wil een derde reactor van €1,2 miljoen, omdat de twee bestaande reactoren “altijd vol zitten”.',
        ask: 'Wat vraag je voordat de investering naar de directie gaat?',
        model: 'Mogen we de batchrapporten van de afgelopen maanden zien, met de tijd per fase? Hoeveel van de cyclus is vullen, legen, reinigen en wachten op QC-vrijgave, en hoe groot is het verschil tussen de snelste en de traagste batches? Is de reactor echt de bottleneck, of houden filter, droger of afvullen de batches op? Minder wachten levert de extra capaciteit misschien voor een fractie van €1,2 miljoen.',
        rubric: [
          'Vraagt om echte fasetijden uit de batchrapporten',
          'Kijkt naar de tijd buiten de reactie: vullen, reinigen, wachten op vrijgave',
          'Checkt of een stap verderop de echte bottleneck is',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een batchfabriek vaak capaciteit verstopt heeft in wacht- en reinigingstijd.',
      terms: [
        {
          term: 'Batchcyclustijd',
          def: 'Tijd van de ene batchstart tot de volgende op hetzelfde vat, wachten meegerekend.',
        },
        {
          term: 'QC-vrijgave',
          def: 'De goedkeuring van het lab die een batch nodig heeft voordat hij door mag.',
        },
        {
          term: 'CIP',
          def: 'Cleaning in place: tanks en leidingen reinigen met spoelwater en reinigingsmiddel zonder ze uit elkaar te halen.',
        },
        {
          term: 'Bottleneck',
          def: 'De stap die de output van de hele fabriek beperkt: de langste tijd per batch per parallel vat.',
        },
        {
          term: 'Fase',
          def: 'Eén stap van een batchrecept, zoals doseren, opwarmen of overpompen (ISA-88-term).',
        },
      ],
    },
    {
      id: 'eng.process.scaleup',
      gist: 'Volume groeit met de maat tot de derde, oppervlak met het kwadraat: opgeschaald is er per kg product minder koeloppervlak, en menging duurt langer.',
      title: 'Van lab naar fabriek: opschalen',
      pre: [
        {
          q: 'Een geroerd vat wordt in elke maat twee keer zo groot gemaakt, met dezelfde vorm. Het volume wordt 8 keer zo groot. Hoeveel keer zo groot wordt het wandoppervlak, dat voor koeling wordt gebruikt?',
          options: ['2 keer', '4 keer', '8 keer', '16 keer'],
          answer: '4 keer',
          why: 'Oppervlak groeit met de maat in het kwadraat (2 × 2 = 4), volume met de maat tot de derde (2 × 2 × 2 = 8).',
        },
      ],
      parts: [
        {
          id: 'cube',
          title: 'Volume en oppervlak',
          teach: [
            'Een recept dat werkt in een glazen kolf van 2 liter gaat vaak mis in een reactor van 10 m³ (10.000 liter). Opschalen is de weg van lab via proeffabriek naar productie, en het gaat mis op wat niet evenredig meegroeit: warmteoverdracht (heat transfer), menging en tijd.\n\nEen proeffabriek is een kleine installatie die op de productie lijkt, vaak 50 tot 500 liter, om een proces te testen voordat het op volle schaal gaat.',
            'Volume groeit met de maat tot de derde, oppervlak met de maat in het kwadraat. Maak een vat in elke maat tien keer groter en het volume wordt 1.000 keer zo groot, het wandoppervlak maar 100 keer. De oppervlak-volumeverhouding, oppervlak per m³, wordt tien keer kleiner: per kg product is er tien keer minder koeloppervlak.\n\nDe meeste reactoren koel je via een mantel: een dubbele wand waar koelwater tussen de twee huiden stroomt.',
          ],
          why: [
            'Wat in een kolf werkt, werkt in een tank anders, omdat niet alles even snel meegroeit. De warmte, de menging en de tijd veranderen met de schaal, en juist daar zit het risico.',
            'Het volume groeit met de maat tot de derde macht, het oppervlak maar met het kwadraat. Per kilo product is er dus minder wand om warmte door af te voeren.',
          ],
          simpler: [
            'Denk aan een recept voor een gezin dat je opeens voor een hele school moet koken. Pan, vuur en roeren werken anders in het groot. Wat in de kleine keuken goed ging, loopt in de kantine mis op warmte en mengen.',
            'Denk aan een cupcake en een grote taart met dezelfde vorm. Een cupcake is snel gaar, want de warmte komt overal dichtbij. In de grote taart zit meer deeg per stukje korst, dus het midden blijft lang rauw.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'heat',
          title: 'Warmte en op hol slaan',
          teach: [
            'Een reactie die warmte afgeeft heet exotherm. In een kolf is die makkelijk te beheersen; in de fabriek kan hij oververhitten.\n\nHet gevaar is een runaway, een op hol geslagen reactie: warmer maakt de reactie sneller, sneller geeft meer warmte, tot de druk oploopt en een veiligheidsklep of breekplaat (een dunne plaat die bij een vaste druk openscheurt) opengaat. Fabrieken voorkomen dat met koelspiralen, externe koelers, of door een van de reagerende grondstoffen langzaam te doseren zodat hij reageert terwijl hij erin gaat.',
          ],
          why: [
            'Een exotherme reactie geeft warmte af, en warmte maakt de reactie sneller. Wordt de warmte niet snel genoeg afgevoerd, dan versnelt de reactie zichzelf. In de fabriek is er per kilo minder wand, dus gebeurt dat daar eerder.',
          ],
          simpler: [
            'Denk aan een microfoon die te dicht bij de speaker staat. Het geluid wordt luider, de microfoon vangt het op en dat maakt het weer luider. Zo versterkt een reactie die warmte afgeeft zichzelf als de warmte blijft hangen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'mixing',
          title: 'Mengen kost tijd',
          teach: [
            'Mengtijd groeit met de schaal. In een kolf is alles in een paar seconden gemengd; in een grote tank kan dat een minuut of langer duren.\n\nLoopt een reactie sneller dan de menging, dan krijg je plaatselijk hete plekken of een overmaat van een grondstof, en daarmee bijproducten (by-products): ongewenste stoffen die opbrengst en kwaliteit drukken. Waar je doseert, het type roerder en het toerental doen er in de fabriek meer toe dan in het lab.',
          ],
          why: [
            'Een mengstroom moet de hele tank rondgaan, en een grotere tank heeft een langere weg. Zolang het mengen nog loopt, zit er plaatselijk te veel grondstof, en die reageert tot bijproduct.',
          ],
          simpler: [
            'Denk aan een druppel kleurstof in een glas water. Met een lepel is het snel gemengd. In een grote ton water duurt het veel langer, en tot die tijd zijn er donkere plekken waar de kleurstof nog geconcentreerd zit.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stirrer',
          title: 'Een roerder opschalen',
          teach: [
            'Experts discussiëren over hoe je een roerder opschaalt: gelijk vermogen per m³ houden, of gelijke snelheid van de bladpunten (tipsnelheid)? Allebei kan niet, en de keuze verandert de menging en hoe hard het product wordt belast.\n\nOpschalen gaat dus in stappen, met proefbatches en extra monsters bij elke stap. Handige vragen: “Wat is hier de traagste stap: de reactie, de warmteafvoer of de menging?” en “Wat is er veranderd tussen de proeffabriek en de fabriek?”',
          ],
          why: [
            'Een groter vat vraagt grotere bladen. Houd je het vermogen per m³ gelijk, dan lopen de bladpunten sneller; houd je de snelheid gelijk, dan daalt het vermogen per m³. Allebei tegelijk kan niet.',
          ],
          simpler: [
            'Denk aan een draaimolen. Maak je de draaimolen groter en laat je haar net zo snel draaien, dan gaat de rand veel harder. Houd je de randsnelheid gelijk, dan moet de draaimolen trager draaien. Allebei hetzelfde houden kan niet.',
          ],
          example: {
            kind: 'worked',
            text: 'Een reactie gaat van een labreactor van 10 liter naar een fabrieksreactor van 10 m³ met dezelfde vorm: het volume wordt 1.000 keer zo groot en het wandoppervlak 100 keer. In het lab gaf een uur doseren 0,5 kW warmte, makkelijk af te voeren.\n\nStel dat de grondstof meteen reageert zodra hij erin gaat, zodat de warmteproductie het doseertempo volgt. In de fabriek geeft dezelfde doseertijd dan 500 kW. De mantel heeft 25 m² en voert hooguit 250 kW af.\n\nDe fabriek moet het doseren dus minstens twee keer zo lang laten duren, en met marge nog langer: in 2,5 uur is de warmte zo’n 200 kW. De batch duurt dan ongeveer anderhalf uur langer: een opschaalkost die in de capaciteitsplanning hoort.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “In het lab is menging hooguit de beperking. In de fabriek is het de warmte, dus de mantel bepaalt hoe snel we doseren.”',
      recall: [
        {
          q: 'Een vat wordt in elke maat 3 keer zo groot gemaakt, met dezelfde vorm. Met welke factor groeit het volume?',
          number: 27,
          tolerance: 0.1,
          unit: 'keer',
          hint: 'Volume groeit met de schaalfactor tot de derde macht.',
          why: 'Volume groeit met de maat tot de derde: 3 × 3 × 3 = 27.',
        },
        {
          q: 'Hetzelfde vat, in elke maat 3 keer zo groot: wat gebeurt er met het wandoppervlak per m³ volume?',
          options: ['Dat blijft gelijk', 'Dat wordt een derde', 'Dat verdrievoudigt', 'Dat wordt negen keer zo groot'],
          answer: 'Dat wordt een derde',
          why: 'Oppervlak × 9, volume × 27: oppervlak per volume = 9 / 27 = een derde.',
        },
        {
          q: 'Waarom kan een reactie die warmte afgeeft in het lab prima lopen en in de fabriek oververhitten?',
          options: [
            'De grondstoffen voor de fabriek zijn minder zuiver dan die voor het lab',
            'Het koeloppervlak per kg product daalt als het vat groter wordt',
            'Thermometers in een fabriek zijn minder nauwkeurig dan die in een lab',
            'Operators in de fabriek doseren meestal sneller dan labchemici',
          ],
          answer: 'Het koeloppervlak per kg product daalt als het vat groter wordt',
          why: 'De warmteproductie groeit met het volume, de koeling met het oppervlak; het gat wordt groter met de schaal.',
        },
        {
          q: 'In een grote tank loopt een reactie sneller dan de menging. Wat is het typische gevolg?',
          options: [
            'Een snellere en schonere reactie, omdat de grondstof geconcentreerd is',
            'Plaatselijk een overmaat grondstof en hete plekken, dus meer bijproducten',
            'Een tragere reactie, omdat de grondstof zich over de tank verdunt',
            'Minder energieverbruik, omdat de roerder langzamer kan draaien',
          ],
          answer: 'Plaatselijk een overmaat grondstof en hete plekken, dus meer bijproducten',
          why: 'Waar de grondstof binnenkomt, reageert die al voordat hij is verdeeld.',
        },
        {
          q: 'Een team schaalt een roerder op en wil zowel het vermogen per m³ als de snelheid van de bladpunten gelijk houden aan het lab. Wat merkt het?',
          options: [
            'Dat beide vanzelf gelijk blijven als het vat dezelfde vorm houdt',
            'Dat de bladpunten vanzelf even snel blijven maar het vermogen per m³ daalt',
            'Dat het met een grotere motor allebei lukt',
            'Dat beide niet tegelijk kunnen, dus het team kiest wat het behoudt',
          ],
          answer: 'Dat beide niet tegelijk kunnen, dus het team kiest wat het behoudt',
          why: 'Bij gelijk vermogen per m³ lopen de bladpunten sneller, bij gelijke tipsnelheid daalt het vermogen per m³. Het team moet dus kiezen.',
        },
      ],
      practice: [
        {
          q: 'Een vat wordt in elke maat groter, met dezelfde vorm. Koppel elke grootheid aan wat ermee gebeurt.',
          kind: 'match',
          pairs: [
            ['Volume', 'Groeit met de maat tot de derde'],
            ['Wandoppervlak', 'Groeit met de maat in het kwadraat'],
            ['Koeloppervlak per kg product', 'Wordt kleiner'],
            ['Mengtijd', 'Wordt langer'],
          ],
          why: 'Het volume groeit sneller dan het oppervlak, dus per kg product is er minder wand om te koelen. Een grotere tank heeft ook een langere weg om te mengen.',
        },
        {
          q: 'Een reactie die warmte afgeeft slaat in de fabriek op hol. Zet de gebeurtenissen in de volgorde waarin ze elkaar versterken.',
          kind: 'order',
          items: [
            'De reactie geeft warmte af',
            'De warmte wordt niet snel genoeg afgevoerd',
            'De temperatuur stijgt en de reactie gaat sneller',
            'Er komt nog meer warmte vrij',
            'De druk loopt op en een breekplaat gaat open',
          ],
          why: 'Warmte maakt de reactie sneller en meer reactie geeft meer warmte. Zonder genoeg koeling loopt dat uit op een drukstijging waar de veiligheidsvoorziening op let.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant die een nieuw product van de proeffabriek naar productie brengt. De eerste twee fabrieksbatches liepen warmer dan gepland en hebben twee keer zoveel bijproduct als de proefbatches.',
        ask: 'Wat vraag je de procesengineer?',
        model: 'Wat is er veranderd tussen proeffabriek en fabriek: de doseertijd, het doseerpunt, het type roerder en het toerental, de koelcapaciteit per kg? Is de doseersnelheid afgestemd op wat de mantel aan warmte kan afvoeren, of is die gelijk gehouden aan de proeffabriek? Waar is de temperatuur gemeten, en kunnen er hete plekken bij het doseerpunt zitten? Kunnen we de volgende batch langzamer doseren met extra monsters, om te zien of het bijproduct de temperatuur volgt?',
        rubric: [
          'Vraagt wat er tussen proeffabriek en fabriek is veranderd (doseren, mengen, koelen)',
          'Koppelt het oververhitten aan warmteafvoer die de warmteproductie niet bijhoudt',
          'Stelt een gecontroleerde proefbatch voor met langzamer doseren en extra monsters',
        ],
      },
      sayIt: 'Leg een commercieel manager in 60 seconden uit waarom je een labrecept niet gewoon met duizend kunt vermenigvuldigen.',
      terms: [
        {
          term: 'Opschalen',
          def: 'Een proces van lab via proeffabriek naar productieschaal brengen.',
        },
        {
          term: 'Proeffabriek',
          def: 'Een kleine productieachtige installatie om een proces te testen vóór de volle schaal; ook pilotplant genoemd.',
        },
        {
          term: 'Oppervlak-volumeverhouding',
          def: 'Oppervlak per eenheid volume; die daalt naarmate apparatuur groter wordt.',
        },
        {
          term: 'Mantel',
          def: 'Een dubbele wand om een vat waar koelwater of stoom doorheen stroomt.',
        },
        {
          term: 'Exotherm',
          def: 'Een reactie die warmte afgeeft en gekoeld moet worden.',
        },
      ],
    },
    {
      id: 'eng.process.scheduling',
      gist: 'Zet allergeenvrije producten eerst en groepeer allergeenproducten, zodat minder volledige reinigingen nodig zijn; een order die niet in het vat past, kost capaciteit.',
      title: 'Een batchfabriek met meerdere producten plannen',
      pre: [
        {
          q: 'Een mengvat maakt een gewone saus en een saus met noten. Van noten naar gewoon vraagt een lange gevalideerde reiniging; van gewoon naar noten alleen een spoeling. Hoe zet je de week op volgorde?',
          options: [
            'De twee sauzen afwisselen, zodat beide voorraden gelijk blijven',
            'Eerst de notensaus, de gewone saus aan het eind van de week',
            'Eerst de gewone saus, daarna de notensaus in één run',
            'De volgorde maakt voor de reinigingstijd niet uit',
          ],
          answer: 'Eerst de gewone saus, daarna de notensaus in één run',
          why: 'Draai je het allergeenproduct als laatste, in één run, dan heb je maar één lange reiniging nodig, aan het eind.',
        },
      ],
      parts: [
        {
          id: 'week',
          title: 'De week plannen',
          teach: [
            'De meeste batchfabrieken maken meerdere producten op gedeelde vaten, en de reiniging hangt af van wat ervoor kwam: de tijd die een wissel kost, hangt af van de volgorde. In voedingsbedrijven zijn allergenen het lastigste geval.\n\nEen allergeen is een stof die bij gevoelige mensen een reactie kan geven; EU-verordening 1169/2011 noemt er 14 die vermeld moeten worden, zoals noten, melk en granen met gluten. Van een product met allergeen naar een zonder vraagt een volledige reiniging.',
            'Planners tekenen de week als een Gantt-diagram (Gantt chart): één rij per vat, een balk voor elke batch en elke reiniging langs een tijdlijn. Je ziet meteen waar vaten op elkaar wachten.\n\nOverlap is de truc. Voorafwegen bereidt de grondstoffen voor de volgende batch voor terwijl de huidige nog in het vat zit. Dan duurt het vullen minuten in plaats van een uur, en wordt de cyclus korter.',
          ],
          why: [
            'Een rest allergeen kan bij een gevoelig mens een reactie geven. Na een allergeenproduct moet het vat dus volledig schoon voor een product zonder. De andere kant op is een spoeling genoeg.',
            'Op een Gantt-diagram ligt elke batch als balk op de tijdlijn, dus een gat of botsing tussen twee vaten is meteen zichtbaar. Voorafwegen haalt het wegen uit de cyclus, omdat het klaar is terwijl het vat nog bezet is.',
          ],
          simpler: [
            'Denk aan een feest waar iemand een notenallergie heeft. Dezelfde snijplank voor noten en voor fruit is niet veilig, tenzij je de plank grondig schoonmaakt. Zo is het ook voor een vat dat tussen producten wisselt.',
            'Denk aan een vliegtuig op het platform. Terwijl de passagiers uitstappen, staat het eten voor de volgende vlucht al klaar. Zo staat het toestel niet langer stil dan nodig. Voorafwegen werkt op dezelfde manier.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'volume',
          title: 'Past de order in het vat?',
          teach: [
            'Elk vat heeft een werkvolume: het bereik tussen de minimale vulling, waarbij de roerder onder staat en de sensoren werken, en de maximale vulling, die ruimte laat voor schuim en uitzetting. Het datablad van het vat geeft het.\n\nEen order die niet past, kost capaciteit. 20 m³ in een vat met hooguit 8 m³ per batch vraagt 3 batches, die samen 24 m³ hadden kunnen bevatten.',
          ],
          why: [
            'Onder de minimale vulling bereikt de roerder of de sensor het product niet, boven de maximale is er geen ruimte voor schuim en uitzetting. Een order die niet past, moet dus in delen, en elk deel bezet het vat volledig.',
          ],
          simpler: [
            'Denk aan een blenderkan. Is er te weinig in, dan raken de messen het niet. Is de kan te vol, dan spat het over. Past je hoeveelheid niet, dan moet je in delen blenden en dat kost extra rondes.',
          ],
          ask: ['r0'],
        },
        {
          id: 'order',
          title: 'Allergeenvolgorde',
          teach: [
            'Allergeenvolgorde zet allergeenvrije producten eerst en allergeenproducten als laatste, en groepeert de allergeenproducten in één run. Na de volledige reiniging controleert de site of die gewerkt heeft, bijvoorbeeld met een swabtest op allergeenresten.\n\nDezelfde logica werkt voor kleuren, smaken en koosjere of biologische productie: zet het gevoeligste product direct na de volledige reiniging.',
          ],
          why: [
            'Een allergeen dat in een vat achterblijft, besmet het volgende product. Wie allergeenvrij eerst doet en de allergeenproducten groepeert, hoeft maar eenmaal volledig te reinigen. De swabtest laat zien dat die reiniging werkte.',
          ],
          simpler: [
            'Denk aan schoonmaken met dezelfde doek: eerst de slaapkamer, dan de keuken, als laatste het toilet. Begin je bij het toilet, dan neem je het vuil overal mee naartoe. Zo gaat de vuilste klus altijd achteraan.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'plan',
          title: 'Waarom planningen uitlopen',
          teach: [
            'Experts discussiëren over planningssoftware tegenover het whiteboard van de planner. Software kan veel randvoorwaarden aan; het whiteboard is waar de dienst echt naar kijkt. Allebei falen ze als ze de vrijgavetijd van het lab of de echte reinigingstijden negeren.\n\nTypische fout: een planning die op papier vol zit maar elke dag uitloopt omdat de volledige reiniging 4 uur duurt, niet de geplande 3. Scherpe vraag: “Welke wissel in onze volgorde kost de meeste uren, en kunnen we die naar het eind van de week schuiven?”',
          ],
          why: [
            'Op papier heeft een reiniging een vaste lengte, in het vat duurt hij zo lang als het vuil vraagt. Een planning met een te korte tijd loopt elke dag uit. Software die dat niet weet, maakt dezelfde fout.',
          ],
          simpler: [
            'Denk aan een verhuisdag. Je plant te weinig tijd in voor het inpakken, dus elke klus erna schuift op. Aan het eind van de dag loopt alles uit, hoe vol de dag er op papier ook uitzag.',
          ],
          example: {
            kind: 'faded',
            text: 'Eén mengvat heeft 120 uur per week. Er moeten 8 batches gewone saus en 4 batches notensaus in, van 6 uur per batch: 72 uur mengen. Een wissel vraagt een spoeling van 0,5 uur, behalve van noten naar gewoon: dat vraagt een allergeenreiniging van 3 uur.\n\nWisselt de planner af, gewoon en noten, vier keer, dan zijn er 4 allergeenreinigingen en 7 spoelingen: 87,5 uur. Met een campagne van eerst alle gewone saus en dan alle notensaus is er één allergeenreiniging, na de laatste notenbatch: 80,5 uur.',
            ask: 'Een klant vraagt om één extra batch deze week. Maakt het uit of dat gewone saus of notensaus is, en waar zet je hem?',
            reveal: 'Zet hem bij zijn eigen groep: een extra gewone batch in de gewone run, een extra notenbatch in de notenrun. Dat kost zijn 6 uur mengen plus een spoeling van 0,5 uur: 6,5 uur, ruim binnen de 120 uur.\n\nZet je een gewone batch tussen de notenbatches, dan breek je de campagne en heb je een extra allergeenreiniging van 3 uur nodig: 6 + 3 = 9 uur. Daarom krijgen allergeenproducten één vaste plek in de week.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Noten gaan vrijdag als laatste. Eén grote reiniging per week in plaats van vier.”',
      recall: [
        {
          q: 'Een vat kan hooguit 8 m³ per batch aan en er komt een order van 20 m³ binnen. Wat doet die order met de capaciteit van het vat?',
          options: [
            'Er zijn twee batches nodig; de laatste 4 m³ gaat mee met de volgende order',
            'Er zijn 2,5 batches nodig, dus de capaciteit wordt naar verhouding benut',
            'Er zijn drie batches nodig, maar de laatste kost maar een deel van de cyclustijd',
            'Er zijn drie batches nodig, dus het vat is voor 24 m³ capaciteit bezet',
          ],
          answer: 'Er zijn drie batches nodig, dus het vat is voor 24 m³ capaciteit bezet',
          why: '20 m³ vraagt drie batches van hooguit 8 m³, die samen 24 m³ hadden kunnen bevatten. Een batch kost de volle cyclus, ook als de laatste maar half vol is, dus de half lege batch verspilt capaciteit.',
        },
        {
          q: 'Een plan brengt de allergeenreinigingen op een lijn terug van vijf per week naar één. Wat beschrijft het effect het best?',
          why: 'Een reiniging bezet het vat zonder dat er product uitkomt. Elke reiniging die je vermijdt, geeft dezelfde tijd terug aan productie.',
          options: [
            'De lijn draait sneller, want de reinigingen vertraagden de reactie',
            'Vier volledige reinigingen worden productietijd op dezelfde lijn',
            'Er verandert niets, want het reinigen moet toch een keer gebeuren',
            'De batches worden groter, want het vat is schoner',
          ],
          answer: 'Vier volledige reinigingen worden productietijd op dezelfde lijn',
        },
        {
          q: 'Een vat maakt in één week producten in verschillende kleuren, met en zonder allergenen. Welke volgorderegel past daar het best bij?',
          options: [
            'Licht vóór donker, allergeenvrij vóór allergeen',
            'Eerst donkere kleuren, dan lichte, dan allergenen',
            'De langste batches eerst, welk product het ook is',
            'Allergeenproducten eerst, nu het vat nog schoon is',
          ],
          answer: 'Licht vóór donker, allergeenvrij vóór allergeen',
          why: 'Van licht naar donker, of van allergeenvrij naar allergeen, vraagt alleen een spoeling; andersom een volledige reiniging.',
        },
        {
          q: 'Een batchvat staat vaak te wachten terwijl operators de grondstoffen afwegen. Wat verandert er als je voorafwegen invoert?',
          options: [
            'Het maakt de weging nauwkeuriger, zodat de batch minder vaak wordt afgekeurd',
            'Het vervangt de labcontrole die een batch nodig heeft voor vrijgave',
            'Het haalt de voorbereiding uit de cyclus van het vat, die korter wordt',
            'Het maakt een batch mogelijk die groter is dan het werkvolume van het vat',
          ],
          answer: 'Het haalt de voorbereiding uit de cyclus van het vat, die korter wordt',
          why: 'De grondstoffen staan klaar voordat het vat vrij is, dus het vullen duurt minuten en het vat besteedt minder tijd per batch.',
        },
        {
          q: 'Een planning ziet er op papier vol uit maar loopt elke dag uit. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'De operators werken te langzaam aan de batches zelf',
            'De planningssoftware kan geen reinigingen in het schema zetten',
            'De volledige reiniging duurt in het vat langer dan gepland',
            'Het werkvolume van het vat is te groot voor de orders',
          ],
          answer: 'De volledige reiniging duurt in het vat langer dan gepland',
          why: 'Een reiniging die in werkelijkheid langer duurt dan op papier, schuift alles erna op. Zo loopt de planning elke dag een stuk verder uit.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Gantt-diagram', 'Per vat de batches en reinigingen langs een tijdlijn'],
            ['Voorafwegen', 'Grondstoffen klaarzetten terwijl de vorige batch nog in het vat zit'],
            ['Werkvolume', 'Het bereik tussen de minimale en de maximale vulling'],
            ['Allergeen', 'Een stof die bij gevoelige mensen een reactie kan geven'],
          ],
          why: 'Het Gantt-diagram laat zien waar vaten wachten, voorafwegen haalt tijd uit de cyclus en het werkvolume begrenst de ordergrootte. Het allergeen bepaalt hoe streng de reiniging is.',
        },
        {
          q: 'Je plant een week met en zonder allergeen. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Alle sauzen zonder allergeen',
            'Daarna de sauzen met een allergeen, in één run',
            'Een volledige reiniging aan het eind van de run',
            'Een swabtest op allergeenresten',
          ],
          why: 'Allergeenvrij gaat eerst, zodat er niets besmet raakt. De allergeenproducten volgen in één groep, en na de volledige reiniging laat de swabtest zien of die gewerkt heeft.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in bakkerijgrondstoffen. De mengafdeling loopt ‘altijd achter’. De planner zet de week op volgorde van leverdatum, dus allergeen- en allergeenvrije mixen wisselen elkaar vele keren per dag af.',
        ask: 'Wat stel je de planner en de productiemanager voor?',
        model: 'Hoeveel uur per week gaat er nu naar volledige allergeenreinigingen, en hoeveel zou een volgorde met allergeenvrije mixen eerst en allergeenmixen als laatste besparen? Kunnen we per dag op allergeen groeperen en toch de leverdata halen? En kunnen we de volgende batch voorafwegen terwijl de huidige mengt? Laten we vorige week als Gantt-diagram tekenen en de uren tellen.',
        rubric: [
          'Telt de uren die in de huidige volgorde naar volledige reinigingen gaan',
          'Stelt allergeenvolgorde voor binnen de randvoorwaarden van de leverdata',
          'Voegt voorafwegen toe en een Gantt-diagram van de echte week',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit waarom de volgorde van producten in een batchfabriek de capaciteit verandert.',
      terms: [
        {
          term: 'Allergeenvolgorde',
          def: 'Allergeenvrije producten eerst en allergeenproducten als laatste draaien, gegroepeerd in één run, zodat er minder volledige reinigingen nodig zijn.',
        },
        {
          term: 'Allergeen',
          def: 'Een stof die bij gevoelige mensen een reactie kan geven; de EU-regels noemen er 14 die vermeld moeten worden.',
        },
        {
          term: 'Gantt-diagram',
          def: 'Een planning met één rij per vat en een balk per batch of reiniging langs een tijdlijn.',
        },
        {
          term: 'Voorafwegen',
          def: 'De grondstoffen voor de volgende batch klaarzetten terwijl het vat nog bezig is met de huidige.',
        },
        {
          term: 'Werkvolume',
          def: 'Het vulbereik van een vat tussen minimum (roerder onder) en maximum (ruimte voor schuim).',
        },
      ],
    },
    {
      id: 'eng.process.debottleneck',
      gist: 'De laagste stap in het capaciteitsprofiel, utilities meegeteld, is de bottleneck; los je hem op, dan duikt de volgende op.',
      title: 'Een procesfabriek debottlenecken',
      pre: [
        {
          q: 'Een batchfabriek heeft een reactor van 3 uur per batch, een filter van 5 uur en een droger van 4 uur. Het management wil een tweede reactor. Wat doet dat met de output?',
          options: [
            'Ze verdubbelt, want de reactorstap draait dan twee keer zo snel',
            'Ze stijgt met ongeveer een derde, want de reactor was de traagste stap',
            'Ze blijft gelijk, want het filter bepaalt nog steeds het tempo',
            'Ze daalt, want het filter moet nu twee reactoren bedienen',
          ],
          answer: 'Ze blijft gelijk, want het filter bepaalt nog steeds het tempo',
          why: 'Het filter heeft 5 uur per batch nodig, langer dan elke andere stap, dus het bepaalt het tempo. Een snellere reactorstap laat batches alleen langer op het filter wachten.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'Het capaciteitsprofiel',
          teach: [
            'Debottlenecken is de capaciteit van een bestaande fabriek stap voor stap verhogen. Begin met een capaciteitsprofiel: de capaciteit van elke stap, inclusief de utilities, in dezelfde eenheid, zoals uren per batch of ton per dag, naast de vraag.\n\nDe laagste is de bottleneck. Los je die op, dan duikt de volgende op, dus reken na elke stap uit waar de grens naartoe gaat.',
          ],
          why: [
            'Een fabriek kan niet sneller dan haar traagste stap, dus alleen die stap versnellen helpt. Zodra hij sneller is, is de volgende stap de grens. Daarom reken je na elke aanpassing opnieuw uit waar de grens naartoe gaat.',
          ],
          simpler: [
            'Denk aan een snelweg waar een stuk smaller is dan de rest. Verbreed je dat stuk, dan staat de file bij het volgende smalle stuk. Zo duikt na elke oplossing een nieuwe bottleneck op, en moet je opnieuw kijken.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'options',
          title: 'Goedkoop eerst, wijzigingsbeheer',
          teach: [
            'Werk de opties af van goedkoop naar duur. Eerst de tijd: wachten, reinigen en labvrijgave, te vinden in de batchrapporten (batch reports). Dan een grotere batch binnen het werkvolume, als warmteafvoer en menging het toelaten: een grotere batch koelt en mengt slechter. Dan een parallelle unit. Een nieuwe lijn komt als laatste.\n\nEen eerste filter is de kosten per extra ton: investering gedeeld door de extra tonnen per jaar. Terugverdientijd en risico komen daarna.',
            'In gereguleerde fabrieken is een wijziging niet alleen techniek. In de farma, en in een groot deel van de voeding, gaat een nieuwe batchgrootte of een nieuw apparaat door wijzigingsbeheer (change control): een formele beoordeling van het risico, de documenten en de testen die nodig zijn.\n\nIn de farma kan dat nieuwe validatiebatches vragen; de richtlijn van de Amerikaanse FDA uit 2011 over procesvalidatie noemt drie fasen: procesontwerp, proceskwalificatie en doorlopende procesverificatie. Dat kan maanden kosten, dus vraag vroeg wat een wijziging in gang zet.',
          ],
          why: [
            'Tijd winnen kost geen apparatuur, een grotere batch of parallelle unit wel, en een nieuwe lijn kost een nieuwe fabriek. Probeer het goedkope eerst, en betaal het dure pas als dat niet genoeg is.',
            'Een wijziging aan een gereguleerd proces moet bewijzen dat het product nog hetzelfde is. Dat bewijs, in documenten en testbatches, kost tijd, dus het moet vroeg meetellen in de planning.',
          ],
          simpler: [
            'Denk aan een tochtige werkplaats die te koud is. Eerst de kieren dichten, dan een betere kachel, en pas als laatste een nieuw gebouw neerzetten. Zo betaal je het dure pas als het goedkope niet genoeg was.',
            'Denk aan een lift die wordt aangepast. Voor de lift weer open mag, moet een keurder alles beoordelen. Dat kost tijd en hoort dus vroeg in je planning, anders staat de lift stil terwijl iedereen wacht.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'utilities',
          title: 'Verborgen bottlenecks',
          teach: [
            'Utilities zijn verborgen bottlenecks: stoom, koelwater, ijswater, perslucht, CIP-stations (reiniging ter plaatse), de afvalwaterzuivering. Een reactor die 20% sneller draait, heeft op zijn piek misschien 20% meer koeling nodig, en die heeft de koelmachine (chiller) misschien niet.\n\nGeef in een capaciteitsprofiel elke utility een eigen regel, met wat de pomp of de warmtewisselaar maximaal kan leveren.',
          ],
          why: [
            'Een utility moet op de piek genoeg leveren voor alle eenheden tegelijk. Maak je een eenheid sneller, dan vraagt hij op zijn piek meer, en de utility heeft die reserve vaak niet.',
          ],
          simpler: [
            'Denk aan een stekkerdoos waar je steeds meer apparaten in steekt. Elk apparaat werkt prima, maar samen trekken ze meer stroom dan de groep aankan, en dan klapt de stop. Een utility is zo’n stekkerdoos.',
          ],
          ask: ['r4'],
        },
        {
          id: 'proven',
          title: 'Aangetoonde capaciteit',
          teach: [
            'Experts discussiëren over welke capaciteit je gebruikt. Ontwerpcapaciteit is waarvoor de fabriek gebouwd is; aangetoonde capaciteit is het beste tempo dat ze werkelijk heeft volgehouden, bijvoorbeeld over een maand. Plannen op ontwerpcapaciteit vallen meestal tegen.\n\nTypische fout: een tweede unit kopen voor een stap die nooit de bottleneck was. Scherpe vraag: “Wat is onze aangetoonde capaciteit per stap, en welke stap is de volgende na deze oplossing?”',
          ],
          why: [
            'Een ontwerpcapaciteit gaat uit van ideale omstandigheden. Aangetoonde capaciteit bevat alle echte verstoringen, zoals wachten en storingen. Daarom valt een plan op ontwerpcapaciteit meestal tegen.',
          ],
          simpler: [
            'Denk aan een marathonloper. Het tempo waar de loper van droomt, is sneller dan het tempo dat in de laatste wedstrijden is volgehouden. Plan je op het droomtempo, dan kom je te laat.',
          ],
          example: {
            kind: 'faded',
            text: 'Een batchfabriek maakt 2 ton per batch en draait 8.000 uur per jaar. Stappen: twee reactoren van 8 uur (samen 4 uur per batch), één filter van 3,5 uur en één droger van 4,5 uur. De droger is de bottleneck: 3.556 ton per jaar.\n\nOptie A: een beter filterdoek laat minder water in de filterkoek (filter cake), waardoor drogen 3,8 uur kost. Kosten € 150.000. Dan beperken de reactoren met 4 uur per batch: 4.000 ton per jaar, 444 ton meer.\n\nOptie B: een tweede droger, dus 2,25 uur per batch. Kosten € 2,5 miljoen. Ook dan beperken de reactoren: dezelfde 4.000 ton.',
            ask: 'Welke optie kies je, en wat is je volgende vraag als de fabriek daarna nog meer wil halen?',
            reveal: 'Optie A: dezelfde extra 444 ton voor ongeveer € 340 per ton per jaar, tegen ongeveer € 5.600 bij optie B. De tweede droger koopt niets voorbij de grens van de reactoren.\n\nDe volgende vraag is wat de reactoren kunnen: kan hun cyclustijd korter (reinigen, wachten, labvrijgave), of is er een extra reactor nodig? Pas daarna loopt de volgende stap tegen zijn grens.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Een tweede droger schuift de bottleneck alleen naar de reactoren. Los eerst de filterkoek op.”',
      recall: [
        {
          q: 'Een batchfabriek heeft een menger, twee parallel werkende reactoren en een vuller. Eén reactor doet er per batch langer over dan elke andere eenheid, dus een collega noemt de reactoren de bottleneck. Wat check je eerst?',
          options: [
            'Of de reactoren de meeste storingen hebben in de batchrapporten',
            'Of beide reactoren samen per batch nog langer duren dan de andere stappen',
            'Of één reactor op zichzelf per batch langer duurt dan de andere stappen',
            'Of de reactoren de stap met de hoogste bedrijfskosten zijn',
          ],
          answer: 'Of beide reactoren samen per batch nog langer duren dan de andere stappen',
          why: 'Parallelle eenheden delen het werk: twee reactoren samen leveren een batch in de helft van de tijd van één. De bottleneck is de stap met de langste tijd per batch na het meetellen van parallelle eenheden, dus vergelijk dat getal, niet de tijd van één eenheid.',
        },
        {
          q: 'Een fabriek vergelijkt twee opties die voor een verschillend bedrag een verschillend aantal extra tonnen per jaar opleveren. Welk getal zet de twee als eerste naast elkaar?',
          why: 'Een optie die veel kost maar ook veel oplevert, kan goedkoper per ton zijn dan een kleine optie. Alleen de kosten per extra ton zetten ze op gelijke voet.',
          options: [
            'De totale investering van de duurste van de twee opties',
            'Het aantal operators dat een optie nodig heeft',
            'De investering gedeeld door de extra tonnen per jaar',
            'De afschrijvingsduur van de hele investering',
          ],
          answer: 'De investering gedeeld door de extra tonnen per jaar',
        },
        {
          q: 'Een manager wil weten hoeveel de fabriek echt kan halen voor een nieuwe order. Wat is de aangetoonde capaciteit?',
          options: [
            'De capaciteit die op de typeplaatjes van de apparatuur staat',
            'De capaciteit waarvoor de fabriek ooit oorspronkelijk ontworpen en gebouwd is',
            'De capaciteit die nodig is om het verkoopplan van volgend jaar te halen',
            'Het beste tempo dat de fabriek echt heeft volgehouden, zeg over een maand',
          ],
          answer: 'Het beste tempo dat de fabriek echt heeft volgehouden, zeg over een maand',
          why: 'Aangetoonde capaciteit is in de praktijk bewezen; ontwerp- en typeplaatjescijfers zijn beloftes.',
        },
        {
          q: 'Een team heeft net de bottleneck bij de reactoren weggenomen. Wat moet het capaciteitsprofiel hun nu vertellen?',
          options: [
            'Welke stap of utility nu de grens wordt, en bij welk tempo',
            'Dat de fabriek nu overal op haar volle ontwerpcapaciteit draait',
            'Dat de reactoren binnenkort een tweede investeringsronde nodig hebben',
            'Niets meer: een fabriek heeft één bottleneck en die is nu weg',
          ],
          answer: 'Welke stap of utility nu de grens wordt, en bij welk tempo',
          why: 'Is één bottleneck weg, dan bepaalt de volgende stap of utility de grens; weten welke en hoeveel vertelt je wat de oplossing echt waard is.',
        },
        {
          q: 'Een team maakt een reactor 30% sneller. Welke utility-vraag stel je voordat je blij bent?',
          options: [
            'Is er genoeg ruimte in het magazijn voor de extra hoeveelheid grondstof?',
            'Haalt de koelmachine op de piek genoeg warmte weg voor de reactie?',
            'Staat de reactor nog op de juiste plek in het blokschema van de fabriek?',
            'Moet de typeplaat van de reactor aangepast worden na deze verandering?',
          ],
          answer: 'Haalt de koelmachine op de piek genoeg warmte weg voor de reactie?',
          why: 'Een snellere reactor geeft in dezelfde tijd meer warmte af. Heeft de koeling geen reserve, dan wordt zij de nieuwe bottleneck.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt extra capaciteit in een bestaande fabriek. Zet de opties in de volgorde waarin je ze probeert, van goedkoop naar duur.',
          kind: 'order',
          items: [
            'Tijd winnen: wachten, reinigen en labvrijgave',
            'Een grotere batch binnen het werkvolume',
            'Een parallelle unit',
            'Een nieuwe lijn',
          ],
          why: 'Tijd winnen kost het minst en een nieuwe lijn het meest. Elke goedkopere stap die genoeg oplevert, maakt de duurdere onnodig.',
        },
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Ontwerpcapaciteit', 'Waarvoor de fabriek is gebouwd'],
            ['Aangetoonde capaciteit', 'Het beste tempo dat echt is volgehouden'],
            ['Wijzigingsbeheer', 'Een formele beoordeling van risico, documenten en testen'],
            ['Capaciteitsprofiel', 'De capaciteit van elke stap naast de vraag'],
          ],
          why: 'Ontwerp en aangetoond zijn twee verschillende getallen, en het profiel zet de stappen naast de vraag. Wijzigingsbeheer is het bewijs dat een aanpassing veilig is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een farmaklant. De vraag ligt 25% boven de capaciteit, en de site stelt een tweede granuleerlijn voor van € 8 miljoen. De batchrapporten laten lange wachttijden op QC-vrijgave zien, en niemand heeft een capaciteitsprofiel gemaakt.',
        ask: 'Wat vraag je voordat de € 8 miljoen naar de directie gaat?',
        model: 'Wat is de aangetoonde capaciteit van elke stap, inclusief utilities en QC, tegenover de vraag? Is granuleren echt de bottleneck, of is het het wachten op vrijgave? Welke goedkopere opties komen eerst, zoals kortere vrijgavetijd of beter gebruik van de lijn, en wat kost elke optie per extra ton? En wat zet elke optie in gang in wijzigingsbeheer en validatie, en hoe lang duurt dat?',
        rubric: [
          'Vraagt om een capaciteitsprofiel met aangetoonde capaciteit, utilities en QC',
          'Werkt van goedkope naar dure opties, met kosten per extra ton',
          'Vraagt wat elke wijziging in gang zet in wijzigingsbeheer en validatie',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit waarom een debottleneckstudie begint met een capaciteitsprofiel, niet met een nieuwe machine.',
      terms: [
        {
          term: 'Debottlenecken',
          def: 'De capaciteit van een bestaande fabriek stap voor stap verhogen door de ene grens na de andere weg te nemen.',
        },
        {
          term: 'Capaciteitsprofiel',
          def: 'De capaciteit van elke stap en utility in één eenheid, naast de vraag.',
        },
        {
          term: 'Wijzigingsbeheer',
          def: 'Een formele beoordeling van risico, documenten en testen voordat een gereguleerde fabriek iets wijzigt.',
        },
        {
          term: 'Aangetoonde capaciteit',
          def: 'Het beste tempo dat een fabriek werkelijk heeft volgehouden, bijvoorbeeld over een maand, in tegenstelling tot de ontwerpcapaciteit.',
        },
      ],
    },
  ],
};
