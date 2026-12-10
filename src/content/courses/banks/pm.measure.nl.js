// Test bank pm.measure (Dutch): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      "id": "b1",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Kijk door de bril van verspilling (muda), in Lean: werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "In Lean is ___ werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt.",
      "accept": [
        "verspilling",
        "muda"
      ],
      "choices": [
        "verspilling",
        "doorlooptijd",
        "throughput",
        "scope",
        "nulmeting"
      ],
      "why": "Verspilling, in Lean muda genoemd, is werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt. Doorlooptijd en throughput zijn maten voor flow, geen vormen van verspilling."
    },
    {
      "id": "b2",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Op kantoor zien ze er zo uit: een dossier dat langs vijf mensen gaat, een stapel openstaande aanvragen, zoeken naar een document, een aanvraag die in een inbox ligt, een rapport dat niemand leest, dezelfde gegevens in twee systemen typen, een formulier dat terugkomt om een ontbrekend veld, een idee van een planner waar niemand om vraagt."
      },
      "kind": "match",
      "q": "Koppel elk kantoorvoorbeeld aan de verspilling die erin zit.",
      "pairs": [
        [
          "Een dossier dat langs vijf mensen gaat",
          "Transport"
        ],
        [
          "Een stapel openstaande aanvragen",
          "Voorraad"
        ],
        [
          "Een aanvraag die in een inbox ligt",
          "Wachten"
        ],
        [
          "Een formulier dat terugkomt om een ontbrekend veld",
          "Fouten"
        ]
      ],
      "why": "Een dossier rondbrengen is transport, een stapel open aanvragen is voorraad, een aanvraag die stilligt is wachten en een formulier dat terugkomt is een fout."
    },
    {
      "id": "b3",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Een procedure laat zien hoe het proces hoort te lopen; de wandeling laat zien hoe het loopt."
      },
      "q": "Een collega zegt dat de geschreven procedure genoeg is om te weten hoe een aanvraag wordt behandeld. Wat laat het volgen van één echt item zien dat de procedure niet laat zien?",
      "options": [
        "De verantwoordelijkheden van de afdelingen zoals de procedure ze beschrijft",
        "Hoe het echt loopt, met de wachttijden en het herwerk dat de procedure weglaat",
        "De verbeteringen die het team in de fase Improve gaat kiezen, met de volgorde van invoering",
        "De gemiddelde doorlooptijd van het proces over het afgelopen jaar"
      ],
      "answer": "Hoe het echt loopt, met de wachttijden en het herwerk dat de procedure weglaat",
      "why": "Een procedure laat zien hoe het proces hoort te lopen, de wandeling laat zien hoe het loopt. De verbeteringen komen in Improve, en een jaargemiddelde zegt niets over de wachttijden erachter."
    },
    {
      "id": "b4",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Doorlooptijd is de verstreken tijd van begin tot eind, wachttijd inbegrepen."
      },
      "q": "Een claim doorloopt vier stappen met bewerkingstijden van 10, 25, 5 en 20 minuten. Tussen de stappen wacht hij 30, 90 en 55 minuten. Wat is de doorlooptijd van de claim, in minuten?",
      "number": 235,
      "tolerance": 0.5,
      "unit": "minuten",
      "why": "De bewerkingstijden zijn samen 10 + 25 + 5 + 20 = 60 minuten en het wachten is 30 + 90 + 55 = 175 minuten. Doorlooptijd is inclusief wachttijd, dus 60 + 175 = 235 minuten, waarvan maar 60 werk is.",
      "hint": "Tel de bewerkingstijden en de wachttijden op."
    },
    {
      "id": "b5",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Uit de wandeling teken je een swimlane-kaart: één baan per persoon of afdeling, een vak per stap en pijlen voor de overdrachten."
      },
      "kind": "order",
      "q": "Zet de stappen voor het maken van een proceskaart met tijden in de goede volgorde.",
      "items": [
        "Volg één echt item van de eerste tot de laatste stap",
        "Teken de swimlane-kaart op papier met de mensen die het werk doen",
        "Zet bewerkingstijd, wachttijd en %C&A onder elk vakje",
        "Tel de doorlooptijd en de bewerkingstijd op"
      ],
      "why": "Je loopt eerst mee, tekent dan de kaart met de mensen die het werk doen en zet daarna de data onder elk vakje. De totalen komen als laatste, want het zijn sommen van die getallen."
    },
    {
      "id": "b6",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Het aantal overdrachten, want elke overdracht is een kans om te wachten of iets kwijt te raken."
      },
      "kind": "all",
      "q": "Welke getallen zet je onder elk vakje van de kaart? Kies alle juiste antwoorden.",
      "options": [
        "Bewerkingstijd",
        "Wachttijd voor de volgende stap",
        "Het aantal overdrachten",
        "% compleet en juist",
        "De streeftijd uit de procedure",
        "De naam van de langzaamste medewerker bij de stap"
      ],
      "answers": [
        "Bewerkingstijd",
        "Wachttijd voor de volgende stap",
        "Het aantal overdrachten",
        "% compleet en juist"
      ],
      "why": "Onder elk vakje horen bewerkingstijd, wachttijd, de overdrachten en het %C&A. Een streeftijd laat zien hoe het hoort te lopen en een naam maakt van de kaart een oordeel over een persoon."
    },
    {
      "id": "b7",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Kies de lichtste kaart die de vraag van de projectopdracht beantwoordt: een VSM kost dagen, een swimlane-kaart uren."
      },
      "kind": "best",
      "q": "De stuurgroep komt over drie dagen bijeen en wil voor één aanvraagfamilie zien wie wat doet, waar werk een grens oversteekt en wat de tijden per stap zijn. Welke kaart is de beste keuze?",
      "options": [
        "Een SIPOC van het hele proces, omdat die op één pagina past",
        "Een swimlane-kaart met tijden van getimede items, getekend met de mensen die het werk doen",
        "Een waardestroomkaart met de informatiestroom, omdat die het meeste laat zien",
        "Een lijst met de stappen per aanvraagfamilie uit de procedure, met de streeftijden"
      ],
      "answer": "Een swimlane-kaart met tijden van getimede items, getekend met de mensen die het werk doen",
      "close": "Een waardestroomkaart met de informatiestroom, omdat die het meeste laat zien",
      "why": "Een swimlane-kaart beantwoordt de vraag in uren, niet in dagen. De waardestroomkaart is dichtbij en wint als de informatiestroom tussen systemen deel van het probleem is en er tijd is voor dagen tekenwerk."
    },
    {
      "id": "b8",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Volume maal doorlooptijd laat zien waar klanten het meest wachten."
      },
      "q": "Familie D heeft 520 aanvragen per jaar met een doorlooptijd van 14 werkdagen. Hoeveel aanvraagdagen klantwachten is dat?",
      "number": 7280,
      "tolerance": 10,
      "unit": "aanvraagdagen",
      "why": "520 × 14 = 7.280 aanvraagdagen. Vergelijk dat getal tussen families om te zien waar klanten het meest wachten.",
      "hint": "Vermenigvuldig het volume met de doorlooptijd."
    },
    {
      "id": "b9",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Vraag elke eigenaar: “Wie doet deze stap en heeft deze kaart gezien?” en “Van wie is dit getal voor de wachttijd?” Correcties die je aanneemt maken de kaart sterker."
      },
      "q": "De manager van Ontwerp zegt dat je kaart oneerlijk is en dat zijn baan niet traag is, maar hij laat geen data zien. Welke reactie houdt de kaart het sterkst?",
      "options": [
        "De wachttijd uit zijn baan halen totdat Analyse de oorzaak heeft gevonden",
        "De kaart eerst aan de sponsor laten zien, omdat die beslist",
        "De correcties accepteren die hij met data kan laten zien en de rest laten staan",
        "Zijn baan hernoemen naar gedeeld, zodat niemand eruit springt"
      ],
      "answer": "De correcties accepteren die hij met data kan laten zien en de rest laten staan",
      "why": "Een correctie die met data te laten zien is maakt de kaart sterker en geeft hem inspraak. De wachttijd weghalen verbergt hem, eerst naar de sponsor gaan neemt zijn inspraak weg en hernoemen verbergt alleen wie wacht."
    },
    {
      "id": "b10",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Gebruik de kaart als fasepoortakkoord van Measure: sponsor en baaneigenaren tekenen dat dit is hoe het proces nu loopt."
      },
      "kind": "all",
      "q": "Wat staat er op de pagina die sponsor en baaneigenaren bij de fasepoort van Measure tekenen? Kies alle juiste antwoorden.",
      "options": [
        "De kaart van het huidige proces",
        "Wat de kaart weglaat",
        "De handtekeningen van sponsor en baaneigenaren",
        "De verbeteringen die het team gaat doorvoeren",
        "Een ranglijst van de banen naar wachttijd",
        "De oplossing die de sponsor het liefst heeft"
      ],
      "answers": [
        "De kaart van het huidige proces",
        "Wat de kaart weglaat",
        "De handtekeningen van sponsor en baaneigenaren"
      ],
      "why": "De handtekening is akkoord op het startpunt: de kaart, wat die weglaat en wie getekend heeft. Verbeteringen horen bij Analyse en Improve, en een ranglijst van banen maakt van de kaart een schuldvraag."
    },
    {
      "id": "b11",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Measure zoekt uit wat de waarde van vandaag echt is: de nulmeting, de huidige waarde van de projectmaat, gemeten voordat je iets verandert."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De ___ is de huidige waarde van de projectmaat, gemeten voordat je iets verandert.",
      "accept": [
        "nulmeting"
      ],
      "choices": [
        "nulmeting",
        "streefwaarde",
        "mediaan",
        "projectopdracht",
        "scope"
      ],
      "why": "De nulmeting is de huidige waarde van de projectmaat, gemeten vóór elke verandering. De streefwaarde is waar de projectopdracht naartoe wil."
    },
    {
      "id": "b12",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Maak het exact met een operationele definitie: wat telt mee, hoe wordt het gemeten, wanneer en uit welke bron."
      },
      "kind": "match",
      "q": "Koppel elke term aan wat hij betekent.",
      "pairs": [
        [
          "Projectmaat",
          "De ene maat in het doel van de projectopdracht"
        ],
        [
          "Nulmeting",
          "De huidige waarde, gemeten vóór elke verandering"
        ],
        [
          "Operationele definitie",
          "Wat meetelt, hoe, wanneer en uit welke bron"
        ],
        [
          "Meetperiode",
          "De periode die de normale schommeling laat zien"
        ]
      ],
      "why": "De projectmaat is waar het doel over gaat en de nulmeting is de waarde van vandaag. De definitie maakt het herhaalbaar en de meetperiode maakt het representatief."
    },
    {
      "id": "b13",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Een nulmeting meet je zoals je later weer meet, over een periode die lang genoeg is om de normale schommeling te laten zien, niet één goede of slechte week."
      },
      "q": "Define stelde als doel een kortere doorlooptijd van offertes. Hoe moet de nulmeting worden gemeten?",
      "options": [
        "Met het nauwkeurigste instrument dat er is, wat er later ook wordt gebruikt",
        "Als schatting van de proceseigenaar over de doorlooptijd, afgesproken bij de kick-off",
        "Over de beste week, zodat het doel haalbaar lijkt",
        "Op dezelfde manier als je na de verandering gaat meten"
      ],
      "answer": "Op dezelfde manier als je na de verandering gaat meten",
      "why": "Het resultaat is het verschil tussen voor en na, dus beide moeten op dezelfde manier worden gemeten. Een schatting of een uitgekozen week is niet te herhalen, en een beter instrument helpt alleen als je het ook aan het eind gebruikt."
    },
    {
      "id": "b14",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "De kolommen: wat precies, met de definitie; bron; wie verzamelt; hoe lang en hoeveel; en hoe vastgelegd, op een turflijst met de hand of als export."
      },
      "kind": "match",
      "q": "Koppel elke kolom van het dataverzamelplan aan wat erin staat.",
      "pairs": [
        [
          "Wat precies",
          "De definitie van de maat"
        ],
        [
          "Bron",
          "Het systeem of formulier waaruit de data komen"
        ],
        [
          "Wie verzamelt",
          "De persoon die het vastlegt"
        ],
        [
          "Hoe vastgelegd",
          "Een turflijst met de hand of een export uit een systeem"
        ]
      ],
      "why": "Eén rij per maat, met de definitie, de bron, de verzamelaar en de manier van vastleggen. Als er een kolom ontbreekt, moeten verzamelaars gokken."
    },
    {
      "id": "b15",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "20 werkdagen met zo’n 10 aanvragen per dag geven 200 records, genoeg voor twee of drie uitsplitsingen, niet voor tien."
      },
      "q": "Een plan loopt 20 werkdagen met 9 aanvragen per dag, gelijk verdeeld over 3 aanvraagtypen. Hoeveel records krijgt elk aanvraagtype?",
      "number": 60,
      "tolerance": 1,
      "unit": "records",
      "why": "9 × 20 = 180 records en 180 ÷ 3 = 60 per type. Dat is genoeg om de typen te vergelijken, maar niet om op tien factoren uit te splitsen.",
      "hint": "Reken eerst alle records uit en deel dan door het aantal typen."
    },
    {
      "id": "b16",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Draai het een dag of twee met de persoon die gaat verzamelen."
      },
      "kind": "order",
      "q": "Zet de stappen voordat een nulmeting van vier weken begint in de goede volgorde.",
      "items": [
        "Schrijf het plan op één pagina met een definitie per maat",
        "Draai het een dag of twee met degene die gaat verzamelen",
        "Herstel de definitie of het formulier waar het niet werkt",
        "Start de vier weken verzamelen"
      ],
      "why": "Je schrijft het plan, test het op echte items, herstelt wat misgaat en begint dan pas. Vier weken data zijn niet over te doen als de turflijst onduidelijk was."
    },
    {
      "id": "b17",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Een drift, een sprong of een eenmalige week, zoals een storing, een vakantie of een storm, maakt er twee nulmetingen van in plaats van één."
      },
      "kind": "best",
      "q": "Je run chart van 24 wekelijkse doorlooptijden toont een mediaan van 8 dagen in week 1 tot 12 en 5 dagen in week 13 tot 24. In week 13 begon een nieuw offertesjabloon en de sponsor wil de nulmeting volgende week laten tekenen. Wat is de beste manier om de nulmeting vast te stellen?",
      "options": [
        "Het als twee nulmetingen behandelen en de weken sinds de verandering als huidige situatie nemen",
        "De 24 weken middelen tot één nulmeting van 6,5 dagen, zodat beide periodes erin zitten",
        "De eerste 12 weken nemen, omdat het projectdoel op die weken is gebaseerd en daarom de norm blijft",
        "Eerst nog vier weken meten om te zien of het niveau van 5 dagen standhoudt"
      ],
      "answer": "Het als twee nulmetingen behandelen en de weken sinds de verandering als huidige situatie nemen",
      "close": "Eerst nog vier weken meten om te zien of het niveau van 5 dagen standhoudt",
      "why": "Een sprong maakt er twee nulmetingen van en het sjabloon verklaart hem, dus de huidige situatie zijn de weken sindsdien. Nog vier weken meten is dichtbij en wint als je niet kunt zeggen of het sjabloon of iets anders de sprong veroorzaakte."
    },
    {
      "id": "b18",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Veel praktijkmensen willen minstens 20 gebeurtenissen in de nulmeting; het is een vuistregel, geen wet."
      },
      "q": "Een fout komt voor bij ongeveer 1 op de 250 items, dat is 0,4%. Je wilt minstens 20 fouten in de nulmeting en de lijn maakt 1.000 items per dag. Hoeveel werkdagen heb je nodig?",
      "number": 5,
      "tolerance": 0.1,
      "unit": "werkdagen",
      "why": "20 ÷ 0,004 = 5.000 items en 5.000 ÷ 1.000 = 5 werkdagen.",
      "hint": "Reken eerst uit hoeveel items je moet inspecteren."
    },
    {
      "id": "b19",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Een notitie van één pagina met definitie, periode, bron, bekende problemen en de handtekeningen van sponsor en proceseigenaar beschermt het project en de mensen."
      },
      "kind": "all",
      "q": "Wat hoort op de nulmetingsnotitie van één pagina die sponsor en proceseigenaar tekenen? Kies alle juiste antwoorden.",
      "options": [
        "De definitie van de maat",
        "Bekende problemen en eenmalige weken",
        "De handtekeningen van sponsor en proceseigenaar",
        "Een ranglijst van de planners naar snelheid",
        "De veranderingen die het team als eerste doorvoert"
      ],
      "answers": [
        "De definitie van de maat",
        "Bekende problemen en eenmalige weken",
        "De handtekeningen van sponsor en proceseigenaar"
      ],
      "why": "De notitie bevat de definitie, de periode, de bron, de bekende problemen en de handtekeningen. Ze beschermt mensen, dus een ranglijst van planners hoort er niet op, en veranderingen komen na de nulmeting."
    },
    {
      "id": "b20",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Mensen veranderen wat ze doen als ze weten dat ze bekeken worden: het waarnemingseffect, bekend van de Hawthorne-studies."
      },
      "q": "De sponsor wil twee geobserveerde weken, waarin het team 17% meer aanvragen afsloot dan het systeemgemiddelde, als nulmeting gebruiken. Wat is het sterkste bezwaar?",
      "options": [
        "De waarnemer kende het werk niet goed genoeg om de stappen juist te timen",
        "Mensen werkten anders doordat ze bekeken werden, dus de weken overschatten normaal",
        "Twee weken is korter dan een meetperiode moet zijn om de normale schommeling te tonen",
        "De stopwatchtijden van de nulmeting moeten eerst met het systeem worden vergeleken"
      ],
      "answer": "Mensen werkten anders doordat ze bekeken werden, dus de weken overschatten normaal",
      "why": "Een bekeken week is vaak beter dan normaal, dus de latere winst zou kleiner lijken of worden betwist. De andere punten zijn zwakker: waarnemer en stopwatch zijn te herstellen en de lengte is niet de reden dat deze weken te goed zijn."
    },
    {
      "id": "b41",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Zet bij elke maat het getal, de bron en wie het meet."
      },
      "kind": "all",
      "q": "Wat hoort bij elke maat in de lijst acceptatiecriteria van een opleverproject die sponsor en proceseigenaar tekenen? Kies alle juiste antwoorden.",
      "options": [
        "Het getal van de huidige situatie",
        "De bron en de definitie waarmee het gemeten is",
        "Wie het na de overgang meet",
        "Een streefwaarde die beter is dan nu",
        "De verwachte besparing van het nieuwe systeem"
      ],
      "answers": [
        "Het getal van de huidige situatie",
        "De bron en de definitie waarmee het gemeten is",
        "Wie het na de overgang meet"
      ],
      "why": "Een criterium is de stand van nu met een bron, een definitie en een meter, zodat het na de overgang herhaald kan worden. Een betere streefwaarde is een verbeterdoel en een besparing is de business case, geen acceptatiecriterium."
    },
    {
      "id": "b42",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Is iets niet te meten, zeg dat dan bij de fasepoort: het project wordt dan later getoetst op een afgesproken schatting, niet op een getal dat er nooit was."
      },
      "q": "Het oude proces heeft geen tijdstempel voor “klaar”, dus de doorlooptijd is niet te meten voor de overgang. Wat zeg je bij de fasepoort van Measure?",
      "options": [
        "Dat het project later op een getekende, afgesproken schatting wordt getoetst",
        "Dat Measure is mislukt en het project terug moet naar Define om de opdracht te herzien",
        "Dat de eerste maand van het nieuwe systeem de nulmeting wordt, zodat er toch een getal is",
        "Dat het criterium vervalt, want wat niet te meten is hoeft ook niet te worden aangetoond"
      ],
      "answer": "Dat het project later op een getekende, afgesproken schatting wordt getoetst",
      "why": "Een onmeetbare stand zeg je bij de fasepoort, met een schatting die sponsor en proceseigenaar tekenen, zodat de oplevering later aan iets is te toetsen. Terug naar Define lost de ontbrekende stempel niet op, de eerste maand van het nieuwe systeem meet het nieuwe, en een vervallen criterium laat “minstens zo goed” leeg."
    },
    {
      "id": "b43",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Staan er na de overgang bij dezelfde doorvoer 150 open, dan is de doorlooptijd 5 weken en dus slechter."
      },
      "q": "De schadedienst heeft 60 openstaande claims en sluit er 20 per week af. Na de overgang naar een nieuw systeem staan er nog steeds 60 open, maar worden er maar 15 per week afgesloten. Met hoeveel weken stijgt de doorlooptijd?",
      "number": 1,
      "tolerance": 0.1,
      "unit": "weken",
      "why": "60 ÷ 20 = 3 weken ervoor en 60 ÷ 15 = 4 weken erna, dus de doorlooptijd stijgt met 1 week. De overgang moet aan het criterium worden getoetst, ook al is het openstaande werk niet gegroeid.",
      "hint": "Reken de doorlooptijd voor en na uit met openstaand werk ÷ doorvoer."
    },
    {
      "id": "b44",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Gebruik systeemdata als de definitie overeenkomt met de jouwe en tien items die je controleerde ermee kloppen."
      },
      "kind": "best",
      "q": "De ERP bevat 18 maanden offertedata, maar “offerte verstuurd” wordt geboekt als de offerte wordt gearchiveerd, vaak twee dagen te laat. Met de hand verzamelen kost drie weken van een planner. Wat is de beste aanpak voor het dataplan?",
      "options": [
        "Vier weken met de hand nieuwe data verzamelen, want dan is de definitie van jou",
        "De ERP-data gebruiken zoals ze zijn en de vertraging in het nulmetingsrapport voor de sponsor noemen",
        "Tien items controleren, de boekingsvertraging bepalen en de systeemdata met die vertraging gebruiken",
        "De ERP-data gebruiken en twee dagen van de systeemdatums aftrekken"
      ],
      "answer": "Tien items controleren, de boekingsvertraging bepalen en de systeemdata met die vertraging gebruiken",
      "close": "Vier weken met de hand nieuwe data verzamelen, want dan is de definitie van jou",
      "why": "Tien gecontroleerde items kosten weinig en laten zien of de vertraging stabiel is, waardoor 18 maanden data bruikbaar blijven. Nieuw verzamelen ligt dichtbij en wint als de tien items een vertraging laten zien die tussen nul en een week schommelt. Twee dagen aftrekken neemt een vertraging aan die niemand heeft gecontroleerd."
    },
    {
      "id": "b45",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Markeer eenmalige weken met hun reden en beslis met de proceseigenaar: weglaten met een notitie, tonen met en zonder, of langer meten."
      },
      "q": "Je run chart van 20 weekpunten toont een gelijkmatig niveau, behalve week 7: een storm legde het buitenwerk vier dagen stil en de doorlooptijd was drie keer zo hoog. De proceseigenaar wil week 7 weglaten, de sponsor wil hem laten staan, en de nulmeting wordt volgende week getekend. Wat leg je vast?",
      "options": [
        "Week 7 weglaten, want de proceseigenaar kent het werk het best",
        "Week 7 laten staan, want de sponsor betaalt voor de nulmeting en wil zijn data niet kwijt",
        "Week 7 markeren als eenmalig met de reden en beide versies in de getekende notitie opnemen",
        "Week 7 vervangen door het gemiddelde van week 6 en 8, zodat beiden een glad getal krijgen"
      ],
      "answer": "Week 7 markeren als eenmalig met de reden en beide versies in de getekende notitie opnemen",
      "why": "Met beide versies in de getekende notitie kan niemand aan het eind zeggen dat de nulmeting is gladgestreken, en het besluit blijft zichtbaar. Weglaten of laten staan laat één partij winnen, en gladstrijken verbergt een feit."
    },
    {
      "id": "b21",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Throughput is het aantal items dat per periode klaar komt, zoals 30 aanvragen per week."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Het aantal items dat per periode klaar komt, zoals per week, heet de ___.",
      "accept": [
        "throughput",
        "doorvoer"
      ],
      "choices": [
        "throughput",
        "doorlooptijd",
        "onderhanden werk",
        "takttijd",
        "bewerkingstijd"
      ],
      "why": "Throughput is wat er per periode klaar komt. Onderhanden werk is wat gestart is en nog niet klaar, en doorlooptijd is hoe lang een item duurt."
    },
    {
      "id": "b22",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Doorlooptijd is de verstreken tijd vanaf het moment dat een item binnenkomt tot het vertrekt."
      },
      "kind": "match",
      "q": "Koppel elke flowmaat aan wat hij zegt.",
      "pairs": [
        [
          "Doorlooptijd",
          "Verstreken tijd van binnenkomst tot vertrek, wachten inbegrepen"
        ],
        [
          "Bewerkingstijd",
          "De tijd dat iemand echt aan het item werkt"
        ],
        [
          "Onderhanden werk",
          "Items die gestart zijn en nog niet klaar"
        ],
        [
          "First pass yield",
          "Het aandeel dat een stap de eerste keer goed doorkomt"
        ]
      ],
      "why": "Doorlooptijd bevat het wachten en bewerkingstijd niet. Onderhanden werk telt de stapel en first pass yield telt hoeveel de eerste keer goed gaat."
    },
    {
      "id": "b23",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Als 90 van de 100 aanvragen de controle meteen halen, is de FPY van die stap 90%."
      },
      "q": "Een inpakbalie maakt 200 pakketten klaar. Bij 30 ervan moet het etiket of de inhoud worden gecorrigeerd voordat ze weg kunnen. Wat is de first pass yield van het inpakken, in procent?",
      "number": 85,
      "tolerance": 0.1,
      "unit": "%",
      "why": "200 − 30 = 170 pakketten waren meteen goed en 170 ÷ 200 = 0,85, dus 85%. De 30 gecorrigeerde pakketten zijn het verborgen herwerk.",
      "hint": "Tel de pakketten die de eerste keer goed waren en deel door alle pakketten."
    },
    {
      "id": "b24",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Met 120 openstaande aanvragen en 30 afgerond per week is de doorlooptijd 120 ÷ 30 = 4 weken."
      },
      "q": "Een team heeft 90 openstaande aanvragen en maakt er 15 per week af. Wat is volgens de wet van Little de gemiddelde doorlooptijd, in weken?",
      "number": 6,
      "tolerance": 0.05,
      "unit": "weken",
      "why": "Doorlooptijd = onderhanden werk ÷ throughput = 90 ÷ 15 = 6 weken.",
      "hint": "Deel de openstaande aanvragen door de wekelijkse throughput."
    },
    {
      "id": "b25",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Stappen van 95%, 90% en 98% geven 0,95 × 0,90 × 0,98 = 0,838, dus 83,8%: zo’n 16 van de 100 items heeft ergens herwerk nodig."
      },
      "q": "Drie stappen laten 96%, 92% en 90% van hun items de eerste keer goed door. Wat is het ketenrendement, in procent?",
      "number": 79.5,
      "tolerance": 0.2,
      "unit": "%",
      "why": "Je vermenigvuldigt: 0,96 × 0,92 × 0,90 = 0,7949, dus ongeveer 79,5%. Ongeveer 1 op de 5 items heeft ergens herwerk nodig.",
      "hint": "Vermenigvuldig de drie rendementen als breuken."
    },
    {
      "id": "b26",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Procesefficiëntie (PCE) is bewerkingstijd ÷ doorlooptijd."
      },
      "q": "Een aanvraagtype heeft een procesefficiëntie van 5%. Wat leert de sponsor daarvan?",
      "options": [
        "Dat 5% van de items de stappen de eerste keer goed doorloopt",
        "Dat het team per week 5% van zijn openstaande aanvragen afrondt",
        "Dat er in 5% van de tijd gewerkt wordt en de rest wachten is",
        "Dat 5% van de tijd van de planners aan herwerk verloren gaat"
      ],
      "answer": "Dat er in 5% van de tijd gewerkt wordt en de rest wachten is",
      "why": "PCE is bewerkingstijd gedeeld door doorlooptijd, dus 5% betekent dat er maar in 5% van de tijd gewerkt wordt. De eerste optie beschrijft het ketenrendement en de andere meet PCE niet."
    },
    {
      "id": "b27",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "Een tegenmaat is wat slechter kan worden door de verandering, zoals het aandeel offertes dat na verzending is herzien."
      },
      "kind": "all",
      "q": "Welke van deze zijn tegenmaten voor een project dat de wachttijd op een terugbelverzoek bij de servicedesk verkort? Kies alle juiste antwoorden.",
      "options": [
        "Het aandeel klanten dat voor hetzelfde probleem opnieuw moet bellen",
        "De overuren van de medewerkers van de servicedesk",
        "Het aandeel klachten van klanten over het gegeven advies",
        "Het aandeel terugbelverzoeken dat binnen 4 werkuur is afgehandeld",
        "Het % gesprekken dat met een compleet klantnummer is vastgelegd",
        "Het aantal gesprekken dat per dag binnenkomt"
      ],
      "answers": [
        "Het aandeel klanten dat voor hetzelfde probleem opnieuw moet bellen",
        "De overuren van de medewerkers van de servicedesk",
        "Het aandeel klachten van klanten over het gegeven advies"
      ],
      "why": "Een tegenmaat bewaakt wat slechter kan worden: herhaalde telefoontjes, overuren en klachten over het advies. Het aandeel binnen 4 uur is de uitkomstmaat, het complete klantnummer is een procesmaat en het aantal gesprekken is volume."
    },
    {
      "id": "b28",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "Met 20 offertes gesorteerd van laag naar hoog is het 85e percentiel de 17e waarde (0,85 × 20 = 17, de nearest-rank-methode)."
      },
      "q": "De sponsor wil een offertetijd beloven die 85% van de orders haalt. In de nulmeting van 60 doorlooptijden van orders, gesorteerd van laag naar hoog, is het 85e percentiel volgens nearest rank de 51e waarde: 14 werkdagen. Geen twee doorlooptijden zijn gelijk. Hoeveel van de 60 orders duurden langer dan 14 werkdagen?",
      "number": 9,
      "tolerance": 0.1,
      "unit": "orders",
      "why": "De 51e waarde is de laatste binnen de belofte, dus 60 − 51 = 9 orders zijn langer. Dat is 15%, het aandeel dat het 85e percentiel buiten beschouwing laat.",
      "hint": "Tel de waarden na de 51e."
    },
    {
      "id": "b29",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Bij constante throughput zegt de wet van Little dat een kortere doorlooptijd het onderhanden werk met hetzelfde aandeel verkleint, en de voorraad die je niet meer houdt is eenmalig vrijgekomen geld."
      },
      "q": "Een factuurteam rondt 40 facturen per dag af en elke openstaande factuur houdt 150 euro aan onbetaald geld vast. Een project verkort de doorlooptijd van 10 naar 7 dagen bij dezelfde output. Hoeveel euro cash komt er eenmalig vrij?",
      "number": 18000,
      "tolerance": 100,
      "unit": "euro",
      "why": "Onderhanden werk is output × doorlooptijd: 40 × 10 = 400 facturen ervoor en 40 × 7 = 280 erna. Dat zijn er 120 minder en 120 × 150 = 18.000 euro, eenmalig vrijgekomen en niet elk jaar.",
      "hint": "Vermenigvuldig output en doorlooptijd voor het onderhanden werk ervoor en erna en waardeer dan het verschil."
    },
    {
      "id": "b30",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Vragen aan finance en sponsor: “Welke van deze effecten accepteer je als besparing?”, “Tegen welk tarief waardeer je vastgelegd kapitaal?”, “Wie tekent de waarde van de voorraad?” en “Welke KPI van welke afdeling kan dit getal schaden?” Schrijf de antwoorden op de pagina voor de fasepoort naast de nulmeting, getekend door de controller."
      },
      "q": "De sponsor wil de voorraadvermindering als besparing in de businesscase opnemen. Welke vraag aan de controller komt eerst, voordat de nulmeting wordt bevroren?",
      "options": [
        "Hoeveel extra planners het project volgend kwartaal mag aannemen om de doorlooptijd te halen",
        "Of het project de besparingen in het eigen budget mag houden",
        "Of de belofte aan de klant met een dag verlengd mag worden",
        "Welke effecten als besparing tellen en tegen welk tarief kapitaal wordt gewaardeerd"
      ],
      "answer": "Welke effecten als besparing tellen en tegen welk tarief kapitaal wordt gewaardeerd",
      "why": "De controller beslist wat als besparing telt en tegen welk tarief vastgezet kapitaal wordt gewaardeerd, dus dat spreek je af vóór de nulmeting wordt bevroren. De andere vragen komen later of horen bij anderen."
    },
    {
      "id": "b31",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Data kunnen liegen door hoe en wanneer mensen boeken; volg tien records terug naar wat echt gebeurde voordat je erop bouwt."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De basiscontrole op data is om tien ___ terug te volgen naar wat er echt gebeurde.",
      "accept": [
        "records",
        "items"
      ],
      "choices": [
        "records",
        "leveranciers",
        "planners",
        "systemen",
        "klanten"
      ],
      "why": "Je neemt tien records uit de data en volgt ze terug naar de mensen of de documenten. Dat vertelt je meer dan een week data opschonen."
    },
    {
      "id": "b32",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Typische manieren waarop data misgaan: handmatige boekingen die later of in bulk gebeuren; een status die aan het eind van de dag of week wordt gezet in plaats van als het werk klaar was; een definitie die veranderde met een nieuw systeem of een nieuwe manager; ontbrekende records, zoals werk buiten het systeem; een redencode die gekozen wordt omdat hij bovenaan de lijst staat."
      },
      "kind": "match",
      "q": "Koppel elke manier waarop data fout gaan aan het teken dat je zou zien.",
      "pairs": [
        [
          "Handmatig boeken in bulk",
          "Tientallen aanvragen krijgen “verstuurd” om 17:00 op één vrijdag"
        ],
        [
          "Een definitie die met een nieuw systeem veranderde",
          "De getallen springen op de dag van de overstap"
        ],
        [
          "Werk buiten het systeem",
          "Afgeronde items zonder record"
        ],
        [
          "Een redencode die bovenaan de lijst staat",
          "Eén code op veel meer records dan een controle met de hand rechtvaardigt"
        ]
      ],
      "why": "Elke manier laat zijn eigen spoor na: dezelfde tijdstippen, een sprong bij een overstap, ontbrekende records en een code die zonder reden domineert. Een terugvolgcontrole vindt ze."
    },
    {
      "id": "b33",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Wijzen ze allemaal één kant op, zoals een sluitdatum die te laat is gezet, corrigeer dan of neem een ander veld."
      },
      "q": "Je hebt tien records teruggevolgd en elke fout ligt in dezelfde richting: de afsluitdatum staat te laat. Wat doe je?",
      "options": [
        "Corrigeren voor de verschuiving, of een veld gebruiken dat de echte datum bevat",
        "De fouten als toevallig noteren en doorgaan met de systeemdata zoals die is, ongewijzigd",
        "De tien records verwijderen en de rest van de data gebruiken zoals die is",
        "Het systeemgemiddelde rapporteren en een voetnoot over de data toevoegen"
      ],
      "answer": "Corrigeren voor de verschuiving, of een veld gebruiken dat de echte datum bevat",
      "why": "Fouten die allemaal één kant op wijzen zijn niet toevallig, dus corrigeer je ervoor of neem je een ander veld. Ze als toeval noteren, de steekproef verwijderen of een voetnoot laat de nulmeting te mooi."
    },
    {
      "id": "b34",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Tel de overeenstemming: 17 van de 20 gelijk is 85%."
      },
      "q": "Twee inspecteurs beoordelen 50 foto’s van beschadigde pakketten als licht of zwaar en geven bij 7 ervan een verschillend oordeel. Wat is de overeenstemming, in procent?",
      "number": 86,
      "tolerance": 0.1,
      "unit": "%",
      "why": "Ze zijn het eens over 50 − 7 = 43 foto’s en 43 ÷ 50 = 0,86, dus 86%.",
      "hint": "Trek de foto’s af waarop ze verschillen en deel door alle foto’s."
    },
    {
      "id": "b35",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Scherp de definitie aan met een voorbeeld per code en een regel voor grensgevallen, laat codes weg die niemand gebruikt en voeg “overig” toe met een notitie."
      },
      "kind": "order",
      "q": "Zet de stappen van het controleren of mensen dezelfde codes gebruiken in de goede volgorde.",
      "items": [
        "Laat twee of drie mensen dezelfde 20 items indelen zonder te overleggen",
        "Tel hoe vaak ze dezelfde code geven",
        "Kijk naar de items waar ze verschillen en scherp de definities aan",
        "Test opnieuw met nieuwe items"
      ],
      "why": "Eerst de indeling, dan de telling, dan de items waar ze verschillen en de scherpere definities. De nieuwe test met nieuwe items laat zien of het geholpen heeft."
    },
    {
      "id": "b36",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Geven twee mensen verschillende codes aan hetzelfde item, dan zeggen de data meer over de mensen dan over het proces."
      },
      "q": "Twee planners geven in 8 van de 20 gevallen verschillende vertragingscodes aan dezelfde aanvraag. Waarom is dat belangrijk voor de analyse?",
      "options": [
        "De codes zeggen meer over wie ze koos dan over het proces",
        "De planners hebben meer tijd per aanvraag nodig om zorgvuldig een code te kiezen",
        "Twintig aanvragen zijn te weinig om hier iets over vertragingen te zeggen",
        "De codes zijn in grote lijnen goed; de 8 afwijkende aanvragen moeten nog eens bekeken worden"
      ],
      "answer": "De codes zeggen meer over wie ze koos dan over het proces",
      "why": "Als twee mensen hetzelfde item verschillend coderen, beschrijft de data de mensen en niet het proces. Een pareto op die codes stuurt je naar de verkeerde oorzaak. Alleen de 8 opnieuw bekijken laat de onduidelijke codes staan voor elke volgende aanvraag."
    },
    {
      "id": "b37",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "Met 40 offertes en 75% binnen kan het echte aandeel overal tussen ongeveer 62% en 88% liggen."
      },
      "kind": "best",
      "q": "De nulmeting van 40 offertes toont 34 binnen 10 werkdagen, het proces is stabiel en de doelstelling is 95% binnen 10 dagen. Wat is de beste uitspraak voor de directie?",
      "options": [
        "De meeste offertes zijn op tijd, dus het proces is geschikt en er valt weinig te verbeteren",
        "De Cpk is 1,0, dus het proces voldoet aan de eis bij de dichtstbijzijnde grens",
        "Ongeveer 85% binnen 10 dagen tegen een doel van 95%, met enkele punten marge bij 40 offertes",
        "Ongeveer 85% binnen 10 dagen tegen een doel van 95%, met het sigmaniveau erbij als vertaling"
      ],
      "answer": "Ongeveer 85% binnen 10 dagen tegen een doel van 95%, met enkele punten marge bij 40 offertes",
      "close": "Ongeveer 85% binnen 10 dagen tegen een doel van 95%, met het sigmaniveau erbij als vertaling",
      "why": "Het percentage is bruikbaar en de onzekerheid van 40 offertes hoort bij de boodschap. De sigmavertaling is dichtbij en wint als de directie alleen sigmaniveaus leest, maar de onzekerheid moet je dan nog steeds noemen."
    },
    {
      "id": "b38",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "Zijn 30 van de 40 offertes binnen, dan is dat 75%, dus 25% defecten: 250.000 per miljoen."
      },
      "q": "Een nulmeting van 250 schadebeslissingen laat 40.000 defecten per miljoen kansen zien ten opzichte van de eis van een beslissing binnen 5 werkdagen. Hoeveel van de 250 beslissingen waren te laat?",
      "number": 10,
      "tolerance": 0.5,
      "unit": "beslissingen",
      "why": "40.000 per miljoen is 4%, en 4% van 250 is 10 beslissingen. DPMO is het aandeel items dat de eis mist, omgerekend naar een miljoen.",
      "hint": "Reken 40.000 per miljoen eerst terug naar een percentage."
    },
    {
      "id": "b39",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Weeg wat een verkeerde beslissing kost tegen de kosten van de studie."
      },
      "q": "Je leidt Measure van een project dat 300.000 euro investeert op basis van een klein verschil in één meetwaarde. De studie kost twee dagen lijntijd. Wat bepaalt of het de moeite waard is?",
      "options": [
        "De meter is voor het laatst langer dan twaalf maanden geleden gekalibreerd, dus is achterstallig",
        "De studie is pas nodig als de data van een leverancier buiten het bedrijf komen",
        "De sponsor vraagt om een grondige aanpak voordat hij met de investering instemt",
        "Een verkeerde beslissing kost veel meer dan de studie en het verschil is klein"
      ],
      "answer": "Een verkeerde beslissing kost veel meer dan de studie en het verschil is klein",
      "why": "Je weegt de kosten van een verkeerde beslissing tegen de kosten van de studie: een grote investering op een klein verschil verdient de studie terug. Kalibratie, de bron en de wens van de sponsor beantwoorden dat niet."
    },
    {
      "id": "b40",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Houd een audit trail bij zodat de eindclaim overeind blijft: waar elk getal vandaan kwam, wie het controleerde, welke versie en wat er gecorrigeerd is."
      },
      "kind": "all",
      "q": "Wat hoort in een audit trail voor een getal uit de nulmeting? Kies alle juiste antwoorden.",
      "options": [
        "Waar het getal vandaan kwam",
        "Wie het controleerde",
        "Wat er gecorrigeerd is",
        "Een ranglijst van de mensen die de getallen maakten",
        "De oplossingen die het project gaat testen"
      ],
      "answers": [
        "Waar het getal vandaan kwam",
        "Wie het controleerde",
        "Wat er gecorrigeerd is"
      ],
      "why": "De trail laat zien waar elk getal vandaan kwam, wie het controleerde, welke versie het is en wat er gecorrigeerd is, zodat een sceptisch iemand het kan volgen. Ranglijsten van mensen en oplossingen horen er niet bij."
    }
  ],
};
