// Testbank pm.analyse (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Ids b1, b2, ... worden nooit hergebruikt; een vervallen item gaat naar retired.
export default {
  "items": [
    {
      "id": "b1",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Een grondoorzaak is de diepste oorzaak waar je nog iets aan kunt doen."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De diepste oorzaak waar je nog iets aan kunt doen is de ___.",
      "accept": [
        "grondoorzaak"
      ],
      "choices": [
        "grondoorzaak",
        "tegenmaatregel",
        "symptoom",
        "hypothese",
        "nulmeting"
      ],
      "why": "De diepste oorzaak waar je iets aan kunt doen is de grondoorzaak. Een tegenmaatregel is de actie ertegen en hoort bij Improve, een symptoom is wat je ziet."
    },
    {
      "id": "b2",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Onderin staan de aangetoonde oorzaken: daarvan heb je laten zien dat het effect de oorzaak volgt."
      },
      "kind": "match",
      "q": "Verbind elke stap van de trechter met zijn omschrijving.",
      "pairs": [
        [
          "Mogelijke oorzaken",
          "Alles wat het team kan bedenken, zonder data"
        ],
        [
          "Waarschijnlijke oorzaak",
          "Blijft staan omdat de data uit Measure ernaar wijzen"
        ],
        [
          "Aangetoonde oorzaken",
          "Het effect volgt de oorzaak, laten de data zien"
        ],
        [
          "Tegenmaatregel",
          "De actie tegen de oorzaak, in Improve"
        ]
      ],
      "why": "De trechter gaat van mogelijk naar waarschijnlijk naar aangetoond; de tegenmaatregel komt daarna in Improve."
    },
    {
      "id": "b3",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Het visgraatdiagram (Ishikawa) zet het probleem in de kop en de mogelijke oorzaken op graten per categorie."
      },
      "q": "Welk gereedschap ordent mogelijke oorzaken per categorie rond het probleem?",
      "options": [
        "De SIPOC met de leveranciers en klanten van het probleem",
        "Het paretodiagram met een opgetelde lijn over de oorzaken",
        "Het visgraatdiagram van Ishikawa",
        "De 5 keer waarom met een keten van vragen"
      ],
      "answer": "Het visgraatdiagram van Ishikawa",
      "why": "Het visgraatdiagram ordent mogelijke oorzaken per kop. Het pareto telt categorieën, de SIPOC tekent grenzen en 5 keer waarom volgt één keten."
    },
    {
      "id": "b4",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Vermenigvuldig score en gewicht en tel op per kandidaat."
      },
      "q": "Twee uitkomsten scoren de kandidaat-oorzaken van late leveringen: leverbetrouwbaarheid (gewicht 6) en kosten van herwerk (gewicht 2). “Late ophaling” scoort 7 en 2, “fout adres” scoort 4 en 9. Welke kandidaat staat bovenaan?",
      "options": [
        "Fout adres: 13 punten tegen 9 voor late ophaling",
        "Late ophaling: 46 punten tegen 42 voor fout adres",
        "Fout adres: 62 punten tegen 26 voor late ophaling",
        "Geen van beide: met het gewicht erbij zijn de totalen gelijk"
      ],
      "answer": "Late ophaling: 46 punten tegen 42 voor fout adres",
      "why": "Vermenigvuldig elke score met zijn gewicht en tel op: late ophaling 7 × 6 + 2 × 2 = 46, fout adres 4 × 6 + 9 × 2 = 42. De kale scores optellen (13 tegen 9) of de gewichten omdraaien keert de volgorde om."
    },
    {
      "id": "b5",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Groepeer dubbelingen en haal weg wat geen oorzaak is, zoals een oplossing in vermomming (“twee mensen erbij”)."
      },
      "kind": "order",
      "q": "Zet de stappen van 30 notities naar een keuze in de goede volgorde.",
      "items": [
        "Dubbelingen groeperen en oplossingen in vermomming weghalen",
        "Elke kandidaat scoren per uitkomst, met een reden",
        "Score maal gewicht per kandidaat optellen",
        "De hoogste totalen toetsen binnen de tijdsbox"
      ],
      "why": "Eerst opschonen, dan scoren, dan optellen en pas daarna toetsen. De matrix kiest wat je toetst; ze bewijst niets."
    },
    {
      "id": "b6",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Snelle fix: als de oorzaak duidelijk is en de oplossing goedkoop en omkeerbaar, doe je haar en meet je."
      },
      "q": "Een kwartaaloverzicht gaat naar de klant met een verkeerde datumkolom. Niemand heeft er schade van, de oorzaak is bekend en de fix is een kleine, omkeerbare wijziging in het sjabloon. Wat kies je?",
      "options": [
        "Een onderzoek naar de oorzaak met een visgraat, om herhaling uit te sluiten",
        "Een tijdsbox van drie weken instellen voor een gedegen analyse",
        "De verstuurde overzichten terughalen en opnieuw versturen als indamming",
        "Het sjabloon meteen aanpassen en meten of de fout wegblijft"
      ],
      "answer": "Het sjabloon meteen aanpassen en meten of de fout wegblijft",
      "why": "Een duidelijke oorzaak met een goedkope, omkeerbare fix is een snelle fix: doen en meten. Een groot onderzoek of terughalen is hier meer dan de zaak vraagt."
    },
    {
      "id": "b7",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "In DMAIC blijft Analyse licht en krijgt een andere vraag: niet “waarom faalt het proces”, maar “wat kan ons beletten op te leveren, en waar past de nieuwe oplossing niet op het proces dat ze moet dragen”."
      },
      "kind": "best",
      "q": "Een productielijn verhuist over acht weken naar een nieuwe hal. De fabrieksdirecteur wil Analyse overslaan. Wat is het beste antwoord?",
      "options": [
        "Een paar dagen besteden aan risico’s, afhankelijkheden en een fit-gap, met een besluit van de fasepoort",
        "Een 5 keer waarom doen op de storingen van de oude lijn, zodat het probleem niet meeverhuist naar de nieuwe hal",
        "Analyse overslaan en de dagen in het draaiboek van de verhuizing steken",
        "Een volledige oorzaakanalyse van de oude lijn doen voordat er iets verhuist"
      ],
      "answer": "Een paar dagen besteden aan risico’s, afhankelijkheden en een fit-gap, met een besluit van de fasepoort",
      "close": "Een 5 keer waarom doen op de storingen van de oude lijn, zodat het probleem niet meeverhuist naar de nieuwe hal",
      "why": "Bij opleveren is Analyse licht: risico’s, afhankelijkheden en fit-gap, met een besluit van de fasepoort. De 5 keer waarom op de oude lijn is het naaste alternatief en wint als de storingen de reden voor de verhuizing zijn."
    },
    {
      "id": "b8",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "Fit-gap: de nieuwe oplossing tegen de eisen en het huidige proces uit Measure: past, past na een aanpassing, of past niet."
      },
      "kind": "all",
      "q": "Welke dingen analyseer je bij een opleverproject, zoals een systeemovergang of verhuizing? Kies alle juiste.",
      "options": [
        "Risico’s met kans maal gevolg en een eigenaar",
        "De keten van afhankelijkheden die de datum bepaalt",
        "Een fit-gap van de oplossing tegen de eisen",
        "Het draaiboek van de verhuisdag, met een risico per uur",
        "Het testrapport na go-live"
      ],
      "answers": [
        "Risico’s met kans maal gevolg en een eigenaar",
        "De keten van afhankelijkheden die de datum bepaalt",
        "Een fit-gap van de oplossing tegen de eisen"
      ],
      "why": "Risico’s, afhankelijkheden en fit-gap horen bij Analyse. Het draaiboek hoort bij Improve en het rapport na go-live bij Control."
    },
    {
      "id": "b9",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Just culture (Dekker) vraagt wat de fout waarschijnlijk maakte: een onduidelijk formulier, tijdsdruk, een scherm dat een veld verbergt."
      },
      "q": "Een retour wordt in het rapport toegeschreven aan “vergissing van de planner”. Wat is volgens just culture de goede vervolgvraag?",
      "options": [
        "Wat de vergissing waarschijnlijk maakte, zoals een scherm of tijdsdruk",
        "Wie van de planners deze vergissing vaker maakt, om hem te coachen en te trainen",
        "Of de planner de procedure heeft gelezen en getekend",
        "Hoeveel vergissingen per planner acceptabel zijn als norm"
      ],
      "answer": "Wat de vergissing waarschijnlijk maakte, zoals een scherm of tijdsdruk",
      "why": "Just culture zoekt de omstandigheid die de fout waarschijnlijk maakte. Coachen, een handtekening en een norm per persoon laten het systeem ongemoeid."
    },
    {
      "id": "b10",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Ga eerst met het bewijs naar de eigenaar, onder vier ogen, met een vraag: “van wie is dit getal?” Dan naar de sponsor vóór de fasepoort, met de oorzaak en haar omvang, wat binnen de scope valt en opties met de kosten van elk: de scope wijzigen, de eigenaar vragen te handelen, of de grens accepteren."
      },
      "kind": "best",
      "q": "Een aangetoonde oorzaak ligt in het beleid van een collega-manager van je sponsor. Wat is de beste eerste stap?",
      "options": [
        "De oorzaak in het rapport zetten en de stuurgroep laten beslissen",
        "De sponsor vragen die manager te instrueren, want zij heeft het gezag",
        "Het bewijs onder vier ogen aan die manager tonen en vragen van wie het getal is",
        "De oorzaak buiten het rapport laten, want ze valt buiten de scope"
      ],
      "answer": "Het bewijs onder vier ogen aan die manager tonen en vragen van wie het getal is",
      "close": "De sponsor vragen die manager te instrueren, want zij heeft het gezag",
      "why": "Eerst de eigenaar onder vier ogen met de vraag van wie het getal is, geeft hem de kans te corrigeren. Eerst de sponsor is het naaste alternatief en wint als de eigenaar eerder heeft geweigerd of het gezag van de sponsor nodig is."
    },
    {
      "id": "b11",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "De staven geven het aantal per categorie; de lijn geeft het opgetelde percentage van links naar rechts, op een rechteras van 0 tot 100%."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De lijn in een paretodiagram toont het ___ percentage.",
      "accept": [
        "opgetelde"
      ],
      "choices": [
        "opgetelde",
        "gemiddelde",
        "verwachte",
        "gewogen",
        "laagste"
      ],
      "why": "De lijn telt de aandelen van links naar rechts op. Een gemiddelde of een gewogen percentage hoort niet bij de lijn."
    },
    {
      "id": "b12",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Juran noemde de weinige categorieën die het meeste verlies veroorzaken “de vitale weinigen”, en de rest de triviale velen."
      },
      "kind": "match",
      "q": "Verbind elk begrip van de pareto met zijn betekenis.",
      "pairs": [
        [
          "Vitale weinigen",
          "De weinige categorieën die het meeste verlies maken"
        ],
        [
          "80/20-regel",
          "Een vuistregel, geen wet"
        ],
        [
          "Knik in de lijn",
          "Daar voegen de volgende staven weinig toe"
        ],
        [
          "Vlak diagram",
          "Er zijn geen duidelijke vitale weinigen"
        ]
      ],
      "why": "Elke term heeft een eigen betekenis: de vitale weinigen zijn de eerste categorieën, de 80/20-regel een vuistregel, de knik het afvlakken en een vlak diagram het ontbreken ervan."
    },
    {
      "id": "b13",
      "topic": "pareto",
      "level": 1,
      "variant": "pm.analyse.pareto#r0",
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Na twee staven zit de lijn op 61%, na drie op 76%: daar buigt ze af, want de volgende staven voegen minder dan 12 procentpunt toe."
      },
      "q": "Een pareto van 80 klachten: de eerste twee staven, late levering en beschadigde goederen, hebben samen 56 klachten. Waar staat de opgetelde lijn na de tweede staaf, in procent?",
      "number": 70,
      "tolerance": 0.5,
      "unit": "%",
      "why": "56 ÷ 80 = 0,70, dus 70%. De lijn telt de staven van links naar rechts op en deelt door het totaal.",
      "hint": "Deel de klachten van de eerste twee staven door het totaal."
    },
    {
      "id": "b14",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Leg eerst de categorieën vast: elk record hoort bij precies één, ze overlappen niet en “overig” blijft klein."
      },
      "kind": "order",
      "q": "Zet de stappen van een pareto-bouw in de goede volgorde.",
      "items": [
        "De categorieën vastleggen, elk record bij één categorie",
        "Tellen met een turflijst of uit het systeem",
        "Sorteren van groot naar klein, overig laatst",
        "De opgetelde percentages berekenen",
        "De grootste staaf uitsplitsen naar een factor"
      ],
      "why": "Zonder vaste categorieën is er niets om te tellen; sorteren komt voor optellen en uitsplitsen komt als laatste, op de grootste staaf."
    },
    {
      "id": "b15",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Stratificeren is de gegevens opdelen naar een factor, om te zien of het probleem zich ophoopt in één groep."
      },
      "q": "Van 50 retouren komen er 35 uit de nachtdienst, die 20% van alle orders verwerkt. Welk percentage van de retouren komt uit de nachtdienst?",
      "number": 75,
      "tolerance": 0.5,
      "unit": "%",
      "why": "35 ÷ 50 = 0,70, dus 70% van de retouren komt uit 20% van de orders: een concentratie die om uitleg vraagt.",
      "hint": "Deel 30 door 40."
    },
    {
      "id": "b16",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Heb je vrije tekst, lees dan een steekproef van 30 records en bouw de categorieën uit wat je ziet; laat een tweede persoon tien records indelen om te controleren dat het eens is."
      },
      "q": "Je bouwde zes categorieën voor een pareto uit een steekproef van 30 records met vrije tekst. Een tweede persoon deelt tien records in en zet er vier in een andere categorie dan jij. Wat doe je nu?",
      "options": [
        "Toch tellen: tien records zijn te weinig om de categorieën te beoordelen",
        "De keuzes van de tweede persoon nemen, want een frisse blik is objectiever",
        "De vier betwiste records in een staaf “overig” zetten en doorgaan",
        "De definities scherper maken waar jullie verschillen, en opnieuw toetsen"
      ],
      "answer": "De definities scherper maken waar jullie verschillen, en opnieuw toetsen",
      "why": "Vier van de tien verschillend betekent dat de categorieën nog niet helder genoeg zijn om te tellen. Maak de definities scherper waar jullie verschillen en toets opnieuw op nieuwe records. Nu tellen, het oordeel van één persoon nemen of de onenigheid in “overig” verstoppen geeft een onbetrouwbare pareto."
    },
    {
      "id": "b17",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "Een gewogen pareto vermenigvuldigt het aantal met het gemiddelde gewicht per geval (dagen, euro’s)."
      },
      "kind": "best",
      "q": "De sponsor wil minder herwerk in de uren van het team. Een pareto op aantal zet “verkeerd tarief” bovenaan, een op verloren uren “ontbrekende locatiegegevens”. Wat is de beste keuze?",
      "options": [
        "De pareto op aantal gebruiken, want aantallen zijn objectiever dan uren",
        "De pareto op uren gebruiken, want het doel telt uren",
        "Beide staven aanpakken, want ze staan allebei bovenaan",
        "Een derde pareto op kosten maken en daarop beslissen"
      ],
      "answer": "De pareto op uren gebruiken, want het doel telt uren",
      "close": "De pareto op aantal gebruiken, want aantallen zijn objectiever dan uren",
      "why": "Het doel telt uren, dus je weegt met uren. Op aantal is het naaste alternatief en wint als het doel het aantal fouten of klachten telt; beide aanpakken verspreidt de inzet en een derde pareto beantwoordt een andere vraag."
    },
    {
      "id": "b18",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "Een “overig”-staaf boven de 10% verbergt categorieën: lees de records, benoem de terugkerende en tel opnieuw."
      },
      "kind": "all",
      "q": "Welke signalen laten je aan een pareto twijfelen? Kies alle juiste.",
      "options": [
        "De overig-staaf is 25%",
        "De categorieën zijn halverwege de periode veranderd",
        "De grafiek heeft geen bron of periode",
        "De eerste staaf is de grootste",
        "De staven staan van groot naar klein"
      ],
      "answers": [
        "De overig-staaf is 25%",
        "De categorieën zijn halverwege de periode veranderd",
        "De grafiek heeft geen bron of periode"
      ],
      "why": "Een grote overig-staaf, categorieën die halverwege veranderden en een ontbrekende bron zijn reden voor twijfel. Een grootste eerste staaf en een gesorteerde volgorde horen bij elke pareto."
    },
    {
      "id": "b19",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "Toets het doel aan de pareto."
      },
      "q": "Het doel is het herwerk terug te brengen van 60 uur per week naar 30. De pareto van het herwerk zet de grootste oorzaak op 22% van de uren en de tweede op 14%. Wat betekent dit voor het doel?",
      "options": [
        "Het doel wordt gehaald: samen zijn de twee oorzaken meer dan de helft van het gat",
        "Het doel wordt gehaald zolang beide oorzaken binnen de timebox weg zijn",
        "Er valt niets te zeggen tot de pareto opnieuw gemeten is",
        "Er blijft zo’n 38 uur over, boven 30: neem meer oorzaken of verschuif het doel"
      ],
      "answer": "Er blijft zo’n 38 uur over, boven 30: neem meer oorzaken of verschuif het doel",
      "why": "22% + 14% = 36% van 60 uur is zo’n 22 uur, dus ook met beide oorzaken weg blijft er zo’n 38 uur over, boven het doel van 30. Neem dat mee naar de tollgate: pak meer oorzaken aan of stel het doel bij."
    },
    {
      "id": "b20",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "Een vlakke pareto, zonder vitale weinigen, wijst op het systeem: het proces als geheel, niet op een fout op een plek."
      },
      "q": "Na Analyse zijn zes staven 14 tot 20% en is geen knik te zien. Wat adviseer je de sponsor?",
      "options": [
        "Zes verbeterplannen maken, één voor iedere staaf van de pareto, zodat ieder team een taak heeft",
        "De twee grootste staven kiezen, want die geven samen 40%",
        "De pareto verwerpen en terug naar Measure gaan",
        "De stroom als geheel herontwerpen, het doel verkleinen of stoppen"
      ],
      "answer": "De stroom als geheel herontwerpen, het doel verkleinen of stoppen",
      "why": "Een vlakke pareto wijst op het systeem; herontwerp, een kleiner doel of stoppen zijn de keuzes. Zes plannen blijven zes reparaties, terug naar Measure is te veel en 40% is te weinig voor een versmalling."
    },
    {
      "id": "b21",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "In DMAIC is een oorzaak in Analyse een hypothese zolang data haar niet steunen."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Een oorzaak is een ___ tot data haar steunen.",
      "accept": [
        "hypothese"
      ],
      "choices": [
        "hypothese",
        "feit",
        "grondoorzaak",
        "tegenmaatregel",
        "conclusie"
      ],
      "why": "Zonder data is een oorzaak een hypothese: een voorstel dat je kunt toetsen. Een feit of conclusie volgt pas uit data."
    },
    {
      "id": "b22",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "Houd drie lijsten bij: feiten (gemeten, met bron), theorieën (hypothesen met hun toets) en open vragen (nog onbekend)."
      },
      "kind": "match",
      "q": "Verbind elke uitspraak met de lijst waar ze hoort.",
      "pairs": [
        [
          "Van de 300 aanvragen waren er 100 te laat (stempels)",
          "Feit"
        ],
        [
          "Papieren formulieren veroorzaken de te late aanvragen",
          "Theorie"
        ],
        [
          "Waarom is de wachttijd op maandag langer?",
          "Open vraag"
        ]
      ],
      "why": "Een gemeten getal met bron is een feit, een oorzaakuitspraak zonder data een theorie en iets wat niemand weet een open vraag."
    },
    {
      "id": "b23",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "Teams halen ze door elkaar: een theorie die driemaal in een vergadering is herhaald, begint op een feit te lijken."
      },
      "q": "Een collega zegt voor de derde keer in de vergadering dat de formulieren de oorzaak zijn. Wat is het gevaar?",
      "options": [
        "Dat de theorie door herhaling op een feit gaat lijken terwijl niemand haar heeft getoetst",
        "Dat de collega geen gelijk heeft en het team het formulier dus moet laten vallen",
        "Dat de data uit Measure door herhaling verouderen",
        "Dat de vergadering te lang duurt en de planning uitloopt"
      ],
      "answer": "Dat de theorie door herhaling op een feit gaat lijken terwijl niemand haar heeft getoetst",
      "why": "Herhaling maakt een theorie niet waar maar wel overtuigend. De collega kan gelijk hebben; het gevaar is dat het niet is getoetst."
    },
    {
      "id": "b24",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Zet het aandeel te late aanvragen per groep naast elkaar, met dezelfde definitie van “te laat”."
      },
      "q": "De dagploeg handelde 300 orders af met 30 fouten. De nachtploeg handelde 80 orders af met 12 fouten. Wat laat de vergelijking zien?",
      "options": [
        "Nacht 15% tegen dag 10%: 5 punten hoger per order",
        "Dag is slechter: 30 fouten tegen 12 voor de nachtploeg",
        "De ploegen zijn gelijk: beide maken bij een deel van hun orders fouten",
        "Nacht 12% tegen dag 30%: de nacht maakt minder fouten"
      ],
      "answer": "Nacht 15% tegen dag 10%: 5 punten hoger per order",
      "why": "Vergelijk percentages, geen aantallen: dag 30 ÷ 300 = 10%, nacht 12 ÷ 80 = 15%. Per afgehandelde order maakt de nachtploeg meer fouten, al is het aantal lager omdat die minder orders afhandelt."
    },
    {
      "id": "b25",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Neem de mediaan van de nulmeting, bijvoorbeeld 12 weken met 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 en 7 te late aanvragen."
      },
      "kind": "order",
      "q": "Zet de stappen van een voor-en-na op een run chart in de goede volgorde.",
      "items": [
        "De mediaan van de nulmeting berekenen",
        "De verandering doorvoeren",
        "De weekwaarden daarna in een run chart zetten",
        "Kijken of zes of meer punten op rij aan één kant van de mediaan liggen"
      ],
      "why": "Je legt de mediaan vast vóór de verandering, voert door, plot de nieuwe weken en toetst dan op een verschuiving. De mediaan achteraf kiezen buigt de uitkomst."
    },
    {
      "id": "b26",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Stijgt de wolk van linksonder naar rechtsboven en ligt ze dicht rond een lijn, dan is er een sterk positief verband."
      },
      "q": "Een spreidingsdiagram van 15 diensten zet de overuren af tegen het aantal fouten. De stippen stijgen van linksonder naar rechtsboven, maar in een brede wolk. Wat lees je?",
      "options": [
        "Een sterk positief verband",
        "Geen verband",
        "Een zwak positief verband",
        "Een sterk negatief verband"
      ],
      "answer": "Een zwak positief verband",
      "why": "Stijgend is positief en een brede wolk is zwak. Sterk zou dicht rond een lijn betekenen, negatief dalend en geen verband een vlakke wolk."
    },
    {
      "id": "b27",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "De sterkste toets is de oorzaak aan en uit zetten, met een voorspelling vooraf."
      },
      "kind": "best",
      "q": "Een nieuw intakeformulier ging drie weken aan, één week uit en weer aan, met de voorspelling dat de retouren zouden dalen. De retouren gingen van 20% naar 12%, terug naar 19% in de week zonder en weer naar 11%, bij gelijk volume. Het formulier is goedkoop te veranderen. Wat is de beste conclusie?",
      "options": [
        "Enig bewijs: herhaal het aan en uit zetten nog een keer voordat je iets besluit",
        "Goed bewijs: de retouren volgden de schakelaar bij gelijk volume; maak het standaard",
        "Geen bewijs: de planners is niet gevraagd of het formulier hen helpt",
        "Nog geen bewijs: drie weken is te kort, verzamel eerst een jaar data voordat je besluit"
      ],
      "answer": "Goed bewijs: de retouren volgden de schakelaar bij gelijk volume; maak het standaard",
      "close": "Enig bewijs: herhaal het aan en uit zetten nog een keer voordat je iets besluit",
      "why": "Het effect volgde de schakelaar twee keer, zoals voorspeld, bij gelijk volume: dat is de sterkste eenvoudige toets. Herhalen is het naaste alternatief en wint als het besluit duur of moeilijk terug te draaien is; een goedkoop formulier kan standaard worden terwijl je blijft meten. Meningen of een jaar passieve data voegen weinig toe."
    },
    {
      "id": "b28",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "Twee dingen kunnen samen stijgen doordat een derde factor ze beide duwt: in drukke weken zijn er meer onvolledige formulieren én een langere wachttijd, allebei door het volume."
      },
      "q": "Het aantal klachten en het aantal aanvragen stijgen samen. Een collega zegt dat meer aanvragen dus meer klachten veroorzaken. Welke vraag helpt het meest?",
      "options": [
        "Is de steekproef groot genoeg om een p-waarde te berekenen?",
        "Wat zou beide kunnen laten stijgen, zoals seizoen of een campagne?",
        "Welke afdeling heeft de gegevens over de aanvragen aangeleverd?",
        "Is de grafiek in kleur gemaakt, voor de leesbaarheid?"
      ],
      "answer": "Wat zou beide kunnen laten stijgen, zoals seizoen of een campagne?",
      "why": "De vraag naar een derde factor onthult schijnverbanden. Een p-waarde en de afdeling zijn bijzaken, en kleur doet niets aan het verband."
    },
    {
      "id": "b29",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Bij de fasepoort van Analyse past de bewijslast bij de kosten van het besluit; je toont onzekerheid eerlijk en vraagt de sponsor vijf besluiten."
      },
      "q": "Een proef van tien weken met twee tijdelijke planners kost zo’n € 24.300. Hij onderbouwt het aannemen van drie vaste planners, zo’n € 285.000 per jaar en moeilijk terug te draaien. De sponsor wil de proef overslaan om het geld te besparen. Wat antwoord je?",
      "options": [
        "Overslaan: € 24.300 is veel geld voor een project van deze omvang",
        "Doen als de analyse tot nu toe nauwelijks data heeft",
        "Doen: minder dan een tiende van een jaar koopt bewijs voor een blijvende keuze",
        "Overslaan: een proef verandert zelden een besluit dat de sponsor toch al wil nemen"
      ],
      "answer": "Doen: minder dan een tiende van een jaar koopt bewijs voor een blijvende keuze",
      "why": "De bewijslast volgt de kosten van het besluit. € 24.300 is minder dan een tiende van één jaar van de vaste krachten, en dat besluit is moeilijk terug te draaien, dus de proef is een goedkope verzekering, ook als de analyse al die kant op wijst."
    },
    {
      "id": "b30",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Zeg wat je weet (gemeten, met bron), hoe zeker je bent (“de rij verklaart de wachttijd in acht van tien weken”), wat je niet weet en wat je van mening zou doen veranderen."
      },
      "q": "Een proef met het nieuwe intakeformulier liep in één regio en de retouren daalden in alle zes weken. Welke formulering is bij de fasepoort het best?",
      "options": [
        "“Het nieuwe intakeformulier verlaagt de retouren in de hele afdeling.”",
        "“Het formulier is bewezen effectief, want alle zes weken verbeterden.”",
        "“Er is een kleine aanwijzing dat het formulier helpt, maar meer onderzoek is nodig.”",
        "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”"
      ],
      "answer": "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”",
      "why": "Een telling met haar grens en wat je niet getest hebt is eerlijk en bruikbaar. De eerste twee beweren meer dan één regio kan laten zien en de derde zegt te weinig om op te besluiten."
    },
    {
      "id": "b31",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Noodzakelijk maar niet waarde toevoegend: de klant zou niet betalen, maar het is vereist, door wet, veiligheid of contract."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Een stap die de klant niet zou betalen maar die de wet eist, is ___ maar niet waarde toevoegend.",
      "accept": [
        "noodzakelijk"
      ],
      "choices": [
        "noodzakelijk",
        "verspild",
        "optioneel",
        "overbodig",
        "extern"
      ],
      "why": "Wat de wet vereist is noodzakelijk, ook zonder dat de klant ervoor betaalt. Verspild of overbodig zou het pas zijn als de eis wegvalt."
    },
    {
      "id": "b32",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Een controle die bestaat omdat er fouten zijn, is verspilling die je pas kunt schrappen als de oorzaak van de fouten weg is; tot dan blijft ze staan."
      },
      "kind": "match",
      "q": "Verbind elke stap met de klasse waar hij bij hoort.",
      "pairs": [
        [
          "Dezelfde gegevens opnieuw typen",
          "Verspilling"
        ],
        [
          "Een wettelijke veiligheidscontrole",
          "Noodzakelijk maar niet waarde toevoegend"
        ],
        [
          "Een aansluiting ontwerpen waarvoor de klant betaalt",
          "Waarde toevoegend"
        ]
      ],
      "why": "Overbewerking is verspilling, een wettelijke eis is noodzakelijk en het werk waarvoor de klant betaalt voegt waarde toe."
    },
    {
      "id": "b33",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Deel ook door de doorlooptijd: dat is meestal een klein getal."
      },
      "q": "Een intake heeft vier stappen van 10, 5, 20 en 15 minuten werk, en de doorlooptijd is twee werkdagen. Alleen de stap van 20 minuten voegt waarde toe voor de klant. Welke uitspraak klopt?",
      "options": [
        "25% van het werk voegt waarde toe, want één stap van de vier doet dat",
        "40% van het werk voegt waarde toe, en een veel kleiner deel van de doorlooptijd",
        "40% van de doorlooptijd voegt waarde toe, want de wachttijd telt niet mee als tijd",
        "Geen stap voegt waarde toe tot het wachten is weggenomen"
      ],
      "answer": "40% van het werk voegt waarde toe, en een veel kleiner deel van de doorlooptijd",
      "why": "Het werk is 10 + 5 + 20 + 15 = 50 minuten, en 20 daarvan voegen waarde toe: 40% van het werk. Afgezet tegen twee werkdagen doorlooptijd is het waarde toevoegende deel maar een paar procent. Tel minuten, geen stappen."
    },
    {
      "id": "b34",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Komen aanvragen gelijkmatig binnen en pakt ontwerp ze eens per week op, dan wacht een aanvraag gemiddeld de helft van vijf werkdagen: 2,5 dagen, 20 uur."
      },
      "q": "Een koerier haalt pakketten om de 3 uur op bij een depot en de pakketten komen gelijkmatig binnen. Wat gebeurt er met de gemiddelde wachttijd op de ophaling als de koerier om de 90 minuten komt?",
      "options": [
        "Die halveert, van 90 naar 45 minuten",
        "Die blijft 90 minuten: de pakketten komen nog even snel binnen",
        "Die daalt met 90 minuten, tot helemaal geen wachttijd",
        "Die verdubbelt, omdat de koerier twee keer zo vaak komt"
      ],
      "answer": "Die halveert, van 90 naar 45 minuten",
      "why": "Bij gelijkmatige aankomst wacht een pakket gemiddeld de helft van de tussentijd: de helft van 180 minuten is 90, de helft van 90 is 45. Halveer je de tussentijd, dan halveer je het wachten op de batch."
    },
    {
      "id": "b35",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Zet de wachttijden per stap op een rij en rangschik ze, zoals in een pareto: 28,8 uur voor ontwerp, 16 uur voor de controle, en de overige vier samen 23,7 uur."
      },
      "kind": "order",
      "q": "Zet de stappen om te onderzoeken waar het werk wacht in de goede volgorde.",
      "items": [
        "De kaart met tijden per stap maken",
        "De wachttijden per stap rangschikken",
        "Bij de grootste wachttijd batch of capaciteit onderzoeken",
        "Een maatregel kiezen voor de grootste oorzaak"
      ],
      "why": "Eerst de kaart, dan rangschikken, dan de oorzaak van het grootste wachten zoeken en pas daarna een maatregel kiezen."
    },
    {
      "id": "b36",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Werk wacht om twee redenen: het komt sneller aan dan het vertrekt, of het wordt vastgehouden tot een batch vol is."
      },
      "q": "Een stap wacht gemiddeld 2,5 dagen, ook in weken dat de volgende stap niets te doen heeft. Wat wijst dat aan?",
      "options": [
        "Een tekort aan capaciteit bij de volgende stap in de keten, want de rij groeit met de drukte",
        "Een hoge bewerkingstijd van de volgende stap",
        "Een batch: werk wordt vastgehouden tot de overdracht, bijvoorbeeld eens per week",
        "Een slecht gevulde nulmeting van de wachttijd"
      ],
      "answer": "Een batch: werk wordt vastgehouden tot de overdracht, bijvoorbeeld eens per week",
      "why": "Wachten terwijl de volgende stap stilstaat wijst op batchen, niet op capaciteit. Een rij door capaciteit groeit met de drukte; de bewerkingstijd en de nulmeting zeggen hier niets."
    },
    {
      "id": "b37",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Die eerste factor is 1 bij 50%, 4 bij 80%, 9 bij 90% en 19 bij 95%."
      },
      "q": "Een planningsmanager zegt: “We draaien op 85% bezetting, dus we hebben nog 15% speling. De wachtrij kan het probleem niet zijn.” Welk antwoord past bij de factor bezetting ÷ (1 − bezetting)?",
      "options": [
        "Bij 85% is de factor 0,85, dus het wachten ligt onder de bewerkingstijd",
        "Bij 85% is de factor zo’n 5,7, tegen 1 bij 50%: de wachtrij is lang",
        "De factor telt pas boven 100%, als de vraag de capaciteit overstijgt",
        "Bij 85% is de factor 15, de speling in procent, dus de rij is kort"
      ],
      "answer": "Bij 85% is de factor zo’n 5,7, tegen 1 bij 50%: de wachtrij is lang",
      "why": "0,85 ÷ 0,15 ≈ 5,7, tussen 4 bij 80% en 9 bij 90%. Het gemiddelde wachten is al een veelvoud van dat bij 50%, dus 15% speling is geen reden om de wachtrij uit te sluiten."
    },
    {
      "id": "b38",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Hem verhogen, met de vijf focusstappen van Goldratt: vind hem, benut hem, richt de rest erop in, vergroot hem, begin opnieuw (zie De vijf focusstappen en drum-buffer-rope in Capaciteit en flow)."
      },
      "kind": "all",
      "q": "Welke maatregelen verlichten een bottleneck in een proces met mensen? Kies alle juiste.",
      "options": [
        "Herwerk wegnemen dat zijn tijd opeet",
        "Zijn tijd beschermen tegen overleg en bijwerk",
        "Een snelle baan voor standaardaanvragen opzetten",
        "Capaciteit toevoegen",
        "Het werk sneller naar de bottleneck sturen",
        "De stap na de bottleneck sneller laten werken"
      ],
      "answers": [
        "Herwerk wegnemen dat zijn tijd opeet",
        "Zijn tijd beschermen tegen overleg en bijwerk",
        "Een snelle baan voor standaardaanvragen opzetten",
        "Capaciteit toevoegen"
      ],
      "why": "Herwerk wegnemen, tijd beschermen, variatie verlagen en capaciteit toevoegen vergroten wat de bottleneck aflevert. Sneller werken vóór hem vergroot de rij, en erna verbetert een lokaal getal."
    },
    {
      "id": "b39",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Werk de businesscase bij vóór Improve begint."
      },
      "kind": "best",
      "q": "Analyse is klaar en de fasepoort is over twee weken. Het team wil direct een proef starten met een snellere overdracht. Wat is de beste volgende stap?",
      "options": [
        "De businesscase bijwerken met de pareto en de bottleneck, en de proef na de fasepoort starten",
        "De proef nu starten, want hij is goedkoop en omkeerbaar",
        "Een nieuw toekomstbeeld tekenen met de twaalf ideeën erin",
        "Wachten op het besluit van de stuurgroep over de proef en tot dan niets doen met de nieuwe overdracht"
      ],
      "answer": "De businesscase bijwerken met de pareto en de bottleneck, en de proef na de fasepoort starten",
      "close": "De proef nu starten, want hij is goedkoop en omkeerbaar",
      "why": "De case eerst bijwerken laat de fasepoort beslissen op de nieuwe feiten. De proef nu starten is het naaste alternatief en wint als hij echt goedkoop en omkeerbaar is en de sponsor akkoord is; twaalf ideeën of wachten helpt niet."
    },
    {
      "id": "b40",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Ruimte kost geld en koopt doorlooptijd."
      },
      "q": "Bij een bezetting van 90% heeft een stap een gemiddelde wachttijd van 6 dagen. De wachttijd groeit met de factor bezetting ÷ (1 − bezetting), die 9 is bij 90% en 3 bij 75%. Wat verwacht je bij 75%, voor hetzelfde werk?",
      "options": [
        "Zo’n 5 dagen: de bezetting daalt een zesde, het wachten dus ook",
        "6 dagen: onder 100% bezetting hangt het wachten er niet van af",
        "Zo’n 3 dagen: het wachten halveert als de bezetting 15 punten daalt",
        "Zo’n 2 dagen: de factor daalt tot een derde, betaald met lege uren"
      ],
      "answer": "Zo’n 2 dagen: de factor daalt tot een derde, betaald met lege uren",
      "why": "De factor daalt van 9 naar 3, tot een derde, en het wachten daalt mee: 6 ÷ 3 = 2 dagen. Dat koopt reservecapaciteit, tegen de prijs van uren die onbenut blijven, dus leg beide aan de sponsor voor."
    }
  ]
};
