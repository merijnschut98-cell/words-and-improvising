// pm.analyse (NL): Analyseren, de A van DMAIC: van symptoom naar oorzaak, pareto en uitsplitsen, oorzaken toetsen met data, en verspilling, flow en de bottleneck.
export default {
  "lessons": [
    {
      "id": "pm.analyse.funnel",
      "gist": "Analyse brengt veel mogelijke oorzaken terug tot een paar waarschijnlijke en daarna tot aangetoonde grondoorzaken, met de data uit Measure.",
      "title": "De trechter van Analyseren",
      "pre": [
        {
          "q": "Measure liet zien dat 3,6 van de 9 dagen van een aansluitaanvraag wachten is in de overdracht naar ontwerp. Het team bedenkt in een sessie 30 mogelijke redenen. Wat is nu het doel van de fase Analyse?",
          "options": [
            "De 30 redenen in de projectopdracht zetten zodat Define en Analyse hetzelfde zeggen",
            "De 30 redenen sorteren op populariteit en voor de drie favorieten oplossingen bedenken",
            "De nulmeting met een grotere steekproef herhalen zodat de 3,6 dagen kunnen worden getekend",
            "Met data de 30 mogelijke oorzaken terugbrengen tot de paar die echt de wachttijd veroorzaken"
          ],
          "answer": "Met data de 30 mogelijke oorzaken terugbrengen tot de paar die echt de wachttijd veroorzaken",
          "why": "Analyse zoekt met data uit naar het waarom. Oplossingen horen bij Improve, populariteit is geen bewijs en de nulmeting en de projectopdracht zijn al af."
        }
      ],
      "parts": [
        {
          "id": "phase",
          "title": "Wat Analyse doet",
          "teach": [
            "Een aansluitaanvraag duurt negen dagen, en 3,6 daarvan ligt stil in de overdracht naar ontwerp. Gemeten is dat al. Nu wil het team weten waarom. In een sessie komen dertig mogelijke redenen op tafel. Welke klopt? Dat uitzoeken is Analyse, de derde fase van DMAIC: Define, Measure, Analyse, Improve, Control.",
            "Het resultaat is een korte lijst aangetoonde grondoorzaken. Een grondoorzaak is de diepste oorzaak waar je nog iets aan kunt doen. De sponsor (de manager die het project betaalt) en de proceseigenaar (de manager van het proces) accepteren de lijst bij de fasepoort, het moment waarop wordt besloten of het project verder mag. Zonder lijst begint Improve met een vermoeden."
          ],
          "why": [
            "Een reden kan logisch klinken en toch niet de oorzaak zijn. Alleen data uit Measure laten zien welke van de dertig redenen bij het gemeten wachten past.",
            "Improve bouwt een oplossing op een oorzaak. Klopt die oorzaak niet, dan werkt de oplossing niet en ben je geld kwijt. Daarom tekent de sponsor eerst voor oorzaken die bewezen zijn."
          ],
          "simpler": [
            "Denk aan een huisarts bij hoofdpijn. Er zijn dertig mogelijke verklaringen. Hij onderzoekt eerst wat de klachten laten zien en schrijft pas daarna iets voor. Analyse is dat onderzoek, vóór de behandeling.",
            "Denk aan een aannemer die water in huis ziet. Legt hij meteen nieuwe dakpannen, dan repareert hij misschien een dak dat nooit lekte, terwijl het lek bij de afvoer zat. Eerst de lekplek vinden, dan pas repareren."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "funnel",
          "title": "De trechter",
          "teach": [
            "Denk aan een trechter met drie lagen. Bovenin staan de mogelijke oorzaken: alles wat het team bedenkt, zonder te oordelen. In het midden de waarschijnlijke oorzaken: ze blijven staan omdat de data uit Measure ernaar wijzen, bijvoorbeeld naar de stap waar het wachten zit. Onderin de aangetoonde oorzaken: daarvan heb je laten zien dat het effect de oorzaak volgt.",
            "Een voorbeeld: “ontwerp is onderbezet” staat op de lijst. De data wijzen naar ontwerp, want daar wacht het werk het langst. Dat maakt het waarschijnlijk. Aangetoond is het pas als blijkt dat de wachttijd langer wordt als de rij groter wordt. Een tegenmaatregel, zoals mensen aannemen, is wat je tegen een oorzaak doet. Die kies je pas daarna, in Improve."
          ],
          "why": [
            "Data sluiten oorzaken uit voordat je er tijd in steekt. Zo blijven er van dertig mogelijke oorzaken een paar over die je echt toetst.",
            "Dat het wachten op een plek zit, bewijst niet dat de oorzaak die je daar vermoedt het wachten veroorzaakt. Op dezelfde plek kan iets anders spelen."
          ],
          "simpler": [
            "Denk aan een sollicitatieronde. Veel mensen sturen een brief. Een check van de cv’s houdt er een paar over, en pas een proefdag, waarop iemand het werk echt doet, laat zien wie de baan krijgt.",
            "Denk aan een brandweerman die rook uit één huis ziet komen. Dat huis is verdacht, maar pas als hij daar het vuur vindt, weet hij het zeker. Pas daarna kiest hij het blusmiddel."
          ],
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "fishbone",
          "title": "Het visgraatdiagram",
          "teach": [
            "Hoe vul je de bovenkant van de trechter? Met een visgraatdiagram (Ishikawa, in het Engels fishbone). Het probleem staat in de kop van een vis, de mogelijke oorzaken staan op graten, per categorie. Het diagram ordent ideeën. Het zegt niet welk idee waar is.",
            "Welke categorieën kies je? Voor productie de 6M: mens, machine, methode, materiaal, meting en milieu. Voor dienstverlening, zoals een kantoor dat aanvragen behandelt, werken mensen, beleid, procedures en plaats beter. Beleid zijn de regels van de organisatie, procedures de vaste werkwijzen, plaats de locatie en route van het werk."
          ],
          "why": [
            "Een leeg vel nodigt uit tot het eerste idee dat opkomt. De graten dwingen het team per categorie na te denken, zodat minder oorzaken worden vergeten.",
            "Een fabriek en een kantoor gaan op andere plekken mis. Categorieën die bij het werk passen sturen het team naar de hoeken waar echt iets kan zitten."
          ],
          "simpler": [
            "Denk aan een boodschappenlijst die je per gang van de supermarkt indeelt. Zonder indeling vergeet je de zuivel, met indeling loop je elke gang langs. De indeling zegt niet wat je koopt, wel waar je nog niet keek.",
            "Denk aan een verhuizer die dozen per kamer merkt. De kamers van een kantoor zijn anders dan die van een fabriek. Je kiest dus de indeling die bij het huis past, niet de indeling die je toevallig kent."
          ],
          "pictures": [
            {
              "id": "pm.analyse.funnel.tree",
              "alt": "Boom met het probleem, de wachttijd voor ontwerp, en vier koppen van een visgraatdiagram, elk met één mogelijke oorzaak: mensen, beleid, procedures en plaats."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Het team zoekt de oorzaak van de 3,6 dagen wachten voor ontwerp. Op een visgraatdiagram met vier koppen voor dienstverlening komen onder meer: mensen: twee vacatures bij ontwerp; beleid: grote projecten gaan voor; procedures: formulieren worden opnieuw getypt; plaats: dossiers gaan per koerier naar het tweede kantoor. Dat zijn mogelijke oorzaken.\n\nDe data uit Measure laten zien dat 30% van de aanvragen onvolledig bij ontwerp aankomt en dat de wachtrij na een volle week groeit. Die twee blijven als waarschijnlijk staan. Het team toetst ze in de volgende lessen; pas als de data het bevestigen, is een oorzaak aangetoond."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "whys",
          "title": "5 keer waarom",
          "teach": [
            "Een printer geeft een foutmelding. Waarom? Het papier zit vast. Waarom? De rol is vuil. Waarom? Niemand maakt hem schoon. Zo werkt 5 keer waarom: bij elk antwoord vraag je opnieuw waarom, tot je een oorzaak bereikt waar je iets aan kunt doen. Ohno gebruikte het bij Toyota.",
            "Vijf is een vuistregel, geen wet. De methode werkt goed voor één keten van oorzaak en gevolg, zoals een kapot onderdeel. Bij een procesprobleem werken vaak meer oorzaken samen, en dan is één keten te smal. Ook hangt het antwoord af van wie de vragen stelt."
          ],
          "why": [
            "Elk antwoord is zelf weer het gevolg van iets anders. Door te blijven vragen loop je de keten terug van wat je ziet naar wat het veroorzaakt, tot iets wat je kunt veranderen.",
            "Een keten volgt het eerste antwoord dat de vrager bedenkt, dus een andere vrager loopt een ander pad. En een keten kent één pad, terwijl een proces er meerdere kan hebben."
          ],
          "simpler": [
            "Denk aan een kind dat bij elk antwoord opnieuw “waarom?” vraagt. Elk antwoord blijkt zelf weer een gevolg te zijn. Je graaft zo door tot je op de plek komt waar je iets kunt veranderen.",
            "Denk aan een rivier die je stroomopwaarts volgt naar de bron. Heeft de rivier meer zijrivieren, dan brengt één pad je niet bij alles. Een proces met meer oorzaken tegelijk is zo’n rivier."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We weten wat de oorzaak is, laten we meteen oplossen.”",
      "recall": [
        {
          "q": "Een team zet op het visgraatdiagram “ontwerp is onderbezet”. De data uit Measure laten zien dat de langste wachttijd voor ontwerp zit, maar niemand heeft getoetst of bezetting dat verklaart. Waar staat deze oorzaak nu in de trechter?",
          "options": [
            "Aangetoond: de langste wachttijd zit voor ontwerp, dus de oorzaak staat vast en kan worden aangepakt",
            "Waarschijnlijk: de data wijzen erheen, maar dat het de wachttijd veroorzaakt is nog niet getoond",
            "Grondoorzaak: het is de diepste oorzaak waar het team iets aan kan doen",
            "Tegenmaatregel: het team kan er meteen mensen voor aannemen"
          ],
          "answer": "Waarschijnlijk: de data wijzen erheen, maar dat het de wachttijd veroorzaakt is nog niet getoond",
          "why": "De data uit Measure maken van een mogelijke een waarschijnlijke oorzaak. Aangetoond is ze pas als is laten zien dat het effect de oorzaak volgt."
        },
        {
          "q": "Je maakt een visgraatdiagram voor te late aanvragen bij een kantoor van een netbeheerder. Welke koppen passen het best bij dienstverlening?",
          "options": [
            "Mensen, beleid, procedures en plaats",
            "Probleem, oorzaak, gevolg en oplossing, zoals op een A3",
            "Mens, machine, methode, materiaal, meting en milieu, de 6M van productie",
            "Define, Measure, Analyse, Improve en Control, de fasen van het project"
          ],
          "answer": "Mensen, beleid, procedures en plaats",
          "why": "Voor dienstverlening zijn mensen, beleid, procedures en plaats de gangbare koppen. De 6M horen bij productie; de fasen en de A3-onderdelen zijn geen oorzaakcategorieën."
        },
        {
          "q": "Wat doe je met het antwoord op elke “waarom”-vraag in een 5 keer waarom?",
          "options": [
            "Je vraagt vijf keer waarom en stopt bij het vijfde antwoord, wat dat ook is",
            "Je vraagt wie het antwoord verantwoordelijk is en noteert de naam bij de oorzaak",
            "Je vraagt opnieuw waarom, tot je een oorzaak bereikt waar je iets aan kunt doen",
            "Je vraagt wat de beste oplossing is en toetst die in een kleine proef"
          ],
          "answer": "Je vraagt opnieuw waarom, tot je een oorzaak bereikt waar je iets aan kunt doen",
          "why": "De keten stopt bij een oorzaak waar je iets aan kunt doen; vijf is een vuistregel. Namen noteren maakt van het proces een zoektocht naar schuld, en oplossingen toetsen komt later."
        },
        {
          "q": "Welke omschrijving past het best bij een grondoorzaak?",
          "options": [
            "De oorzaak waar de meeste teamleden op hebben gestemd",
            "De oorzaak met het grootste effect, ook als niemand er iets aan kan doen",
            "De eerste oorzaak waar de data uit Measure naar wijzen",
            "De diepste oorzaak waar je nog iets aan kunt doen"
          ],
          "answer": "De diepste oorzaak waar je nog iets aan kunt doen",
          "why": "Een grondoorzaak is de diepste oorzaak waar je iets aan kunt doen. Populariteit en de eerste aanwijzing zeggen daar niets over; een oorzaak waar niemand iets aan kan doen, is geen aangrijpingspunt voor Improve."
        }
      ],
      "practice": [
        {
          "q": "Je legt aan een collega uit waar Analyse mee bezig is. Welke dingen horen bij Analyse? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een tegenmaatregel invoeren en meten of die werkt",
            "Mogelijke oorzaken ordenen, bijvoorbeeld op een visgraatdiagram",
            "Met data laten zien welke oorzaken waarschijnlijk zijn",
            "De nulmeting uit Measure opnieuw maken, met meer metingen",
            "De lijst terugbrengen tot aangetoonde grondoorzaken die de sponsor accepteert"
          ],
          "answers": [
            "Mogelijke oorzaken ordenen, bijvoorbeeld op een visgraatdiagram",
            "Met data laten zien welke oorzaken waarschijnlijk zijn",
            "De lijst terugbrengen tot aangetoonde grondoorzaken die de sponsor accepteert"
          ],
          "why": "Analyse ordent de mogelijke oorzaken, toetst ze met data en eindigt met aangetoonde grondoorzaken. Een tegenmaatregel invoeren hoort bij Improve en de nulmeting is al klaar in Measure."
        },
        {
          "q": "Zet de lagen van de trechter op volgorde, van boven naar beneden.",
          "kind": "order",
          "items": [
            "Alles wat het team kan bedenken, zonder oordeel",
            "Oorzaken waar de data uit Measure naar wijzen",
            "Oorzaken waarvan je liet zien dat het effect ze volgt",
            "Een tegenmaatregel kiezen, in Improve"
          ],
          "why": "De trechter gaat van mogelijk naar waarschijnlijk naar aangetoond. Pas daarna kies je een tegenmaatregel, en dat doe je in Improve."
        }
      ],
      "situation": {
        "scene": "Je bent projectleider bij een netbeheerder. De Measure-fasepoort is gehaald. De teamleider zegt: “We weten waar het aan ligt: ontwerp is onderbezet. Laten we twee mensen aannemen en de rest overslaan.”",
        "ask": "Wat zeg je?",
        "model": "“Dat kan zo zijn, en het staat bovenaan mijn lijst. Maar twee mensen kosten twee jaarsalarissen en het wachten zit ook in onvolledige aanvragen. Geef me twee weken om de mogelijke oorzaken met de data uit Measure te toetsen. Dan nemen we aan wat we kunnen laten zien, en hoeven we niet te gokken.”",
        "rubric": [
          "Neemt het vermoeden serieus als waarschijnlijke oorzaak",
          "Noemt wat een fout kost (twee salarissen)",
          "Vraagt een korte, begrensde toets met data"
        ],
        "pushback": {
          "lines": [
            "“Twee weken is te lang. De klanten wachten nu.”",
            "“Ik werk al twintig jaar met dit proces, ik weet wat het is.”"
          ],
          "model": "“Dan kijk ik eerst waar twintig jaar ervaring en de data het eens zijn, en dat is een snelle start. Voor de klant die nu wacht, bekijk ik of een kleine, omkeerbare maatregel kan, zonder te gokken op twee vaste banen.”",
          "rubric": [
            "Erkent de haast en de ervaring",
            "Begint waar ervaring en data samenvallen",
            "Stelt een kleine, omkeerbare stap voor"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom je mogelijke oorzaken eerst toetst voordat het team een oplossing kiest.",
      "terms": [
        {
          "term": "Mogelijke oorzaken",
          "def": "Alles wat het team als oorzaak kan bedenken, nog zonder data of oordeel."
        },
        {
          "term": "Aangetoonde oorzaken",
          "def": "Een oorzaak waarvan de data laten zien dat het effect haar volgt."
        },
        {
          "term": "Grondoorzaak",
          "def": "De diepste oorzaak waar je nog iets aan kunt doen, zodat het probleem niet terugkomt."
        },
        {
          "term": "Visgraatdiagram",
          "def": "Een diagram van Ishikawa dat mogelijke oorzaken per categorie op graten rond het probleem ordent."
        }
      ]
    },
    {
      "id": "pm.analyse.choose",
      "gist": "Van 30 notities naar drie oorzaken om te toetsen: scoor ze in een oorzaak-gevolgmatrix, kies de diepgang en zet een tijdsbox om Analyse.",
      "title": "Welke oorzaken je gaat toetsen",
      "pre": [
        {
          "q": "Een visgraatsessie levert 30 notities op de muur. Wat is de verstandige volgende stap, nog voordat je data verzamelt?",
          "options": [
            "De 30 notities parallel laten toetsen zodat er niets gemist wordt",
            "Met stippen stemmen, zodat het hele team achter de drie winnaars staat",
            "De notities groeperen en per kandidaat scoren hoe sterk die de Y kan bewegen, en een paar kiezen",
            "De oorzaak nemen die de sponsor het eerst noemde, want zijn betrokkenheid bij het project telt zwaar"
          ],
          "answer": "De notities groeperen en per kandidaat scoren hoe sterk die de Y kan bewegen, en een paar kiezen",
          "why": "Scoren op effect op de Y maakt de keuze controleerbaar. Stemmen meet populariteit, 30 oorzaken toetsen past niet in de tijd en de keuze van de sponsor is nog geen data."
        }
      ],
      "parts": [
        {
          "id": "notes",
          "title": "Van dertig notities naar kandidaten",
          "teach": [
            "Een visgraatsessie levert dertig notities op de muur. Die kun je niet allemaal toetsen. Groepeer eerst de dubbelingen en haal weg wat geen oorzaak is, zoals een oplossing in vermomming (“twee mensen erbij”). Dan moet je kiezen uit wat overblijft.",
            "Stemmen met stippen voelt eerlijk, maar meet hoe populair een idee is en wie het hardst praat. Het meet niet hoe sterk een oorzaak de uitkomst kan bewegen die je wilt verbeteren. In de taal van Six Sigma heet die uitkomst de Y, hier de doorlooptijd."
          ],
          "why": [
            "Dertig oorzaken toetsen kost meer tijd dan het team heeft. Eerst opruimen maakt de lijst kort genoeg om uit te kiezen.",
            "Een stem hangt af van wie er in de zaal zit en wie overtuigt. Hoeveel een oorzaak de uitkomst beweegt, heeft daar niets mee te maken."
          ],
          "simpler": [
            "Denk aan een kast die vol staat voordat je gaat verhuizen. Je kunt niet alles meenemen, dus eerst haal je dubbele spullen en afval eruit. Pas dan kijk je wat de moeite van het meenemen waard is.",
            "Denk aan een talentenjacht waar het publiek stemt. De winnaar is de populairste deelnemer, niet de beste zanger. Een stem meet hoeveel mensen iets leuk vinden, niet hoe goed het is."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "matrix",
          "title": "De oorzaak-gevolgmatrix",
          "teach": [
            "Een oorzaak-gevolgmatrix is een tabel die elke kandidaat scoort tegen wat de klant belangrijk vindt. Zet die uitkomsten bovenaan, elk met een gewicht van 1 tot 10. Geef elke kandidaat per uitkomst een score voor hoe sterk hij die uitkomst kan bewegen: 0 niet, 1 zwak, 3 matig, 9 sterk. Vermenigvuldig score en gewicht, en tel op per kandidaat. Dat is zijn totaal.",
            "Wees eerlijk over wat de matrix is: geordende mening. De data uit Measure moeten de scores voeden: de stap met 3,6 dagen wachten scoort hoger. De matrix kiest wat je toetst, ze bewijst nooit een oorzaak. Schrijf bij elke score de reden, zodat een criticus haar kan nalopen. Overal een 9 betekent dat niemand heeft nagedacht."
          ],
          "why": [
            "Door per uitkomst te scoren en met het gewicht te vermenigvuldigen telt een kandidaat zwaarder mee als hij een belangrijke uitkomst sterk beweegt.",
            "De scores komen uit het hoofd van mensen, niet uit een meting. Een reden erbij maakt ze controleerbaar, en daardoor is een mening beter na te lopen dan een stem."
          ],
          "simpler": [
            "Denk aan een vergelijking van drie auto’s met een puntenlijst. Je geeft punten per eigenschap, laat de eigenschappen die jij belangrijk vindt zwaarder wegen en telt op. De lijst helpt kiezen wat je gaat proefrijden, hij rijdt de auto niet voor je.",
            "Denk aan een jurylid dat een cijfer geeft en erbij schrijft waarom. Een ander jurylid kan dat cijfer nalopen en erover discussiëren. Zonder de reden is het alleen een gevoel."
          ],
          "pictures": [
            {
              "id": "pm.analyse.choose.matrix",
              "alt": "Tabel van een oorzaak-gevolgmatrix met drie kandidaten, hun scores voor doorlooptijd en klachten en het totaal."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Het team heeft drie kandidaten over voor aanvragen die te laat zijn. Uitkomst 1: doorlooptijd binnen 10 werkdagen, gewicht 10. Uitkomst 2: klachten, gewicht 5.\n\nOnvolledige papieren formulieren: 9 op doorlooptijd, 3 op klachten: 90 + 15 = 105. Onderbezet ontwerpteam: 9 en 1: 90 + 5 = 95. Woordkeus in de offertesjabloon: 1 en 3: 10 + 15 = 25.\n\nDe sjabloon valt af. Het team toetst de formulieren en de bezetting."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "depth",
          "title": "Hoe diep ga je?",
          "teach": [
            "Niet elk probleem vraagt een grondoorzaak. Een partij facturen ging met een verkeerd btw-percentage de deur uit en klanten bellen boos. Dan haal je eerst de facturen terug en bel je de klanten. Dat heet indammen. De indamming is een tijdelijke maatregel die de klant beschermt terwijl je de oorzaak nog zoekt.",
            "Is de oorzaak duidelijk en de oplossing goedkoop en omkeerbaar, dan doe je een snelle fix (quick fix) en meet je of het werkt. Zoek een grondoorzaak als het probleem terugkomt of de oplossing duur of onomkeerbaar is. Kies dus naar de schade voor de klant en wat een fout kost."
          ],
          "why": [
            "Een klant die nu schade lijdt kan niet wachten tot de oorzaak gevonden is. Daarom komt bescherming vóór onderzoek.",
            "Een goedkope, omkeerbare fix kost weinig als hij mislukt, dus uitproberen is sneller dan uitzoeken. Een dure of onomkeerbare fix kun je niet terugdraaien, dus eerst de oorzaak."
          ],
          "simpler": [
            "Denk aan een lekkende kraan in je keuken. Eerst zet je een emmer neer en draai je de hoofdkraan dicht, zodat het water geen schade meer doet. Pas daarna zoek je uit waarom hij lekt.",
            "Denk aan een gloeilamp die doorbrandt. Een nieuwe erin draaien is goedkoop en je ziet meteen of het helpt. Brandt hij steeds weer door, dan zoek je de oorzaak in de fitting of de bedrading."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "timebox",
          "title": "Indammen en de tijdsbox",
          "teach": [
            "Indammen is geen genezing: de oorzaak blijft, en het symptoom blijft alleen weg zolang de maatregel er is. Noteer daarom wat tijdelijk is en wie het weer weghaalt.",
            "Zet daarnaast een tijdsbox: een vooraf afgesproken tijdslimiet voor Analyse, bijvoorbeeld drie weken, zodat het niet maanden duurt. Binnen de box toets je de bovenste kandidaten van de matrix en bewaar je de rest op een lijst, voor als de top tegenvalt."
          ],
          "why": [
            "Een tijdelijke maatregel verbergt het symptoom zonder de oorzaak weg te nemen. Wordt hij vergeten, dan lijkt het probleem opgelost terwijl het alleen wordt afgedekt.",
            "Zonder grens vindt er altijd nog een kandidaat de moeite waard om te toetsen. Een box dwingt tot kiezen, en de lijst houdt de rest bereikbaar."
          ],
          "simpler": [
            "Denk aan een pleister op een wond die ontsteekt. De pleister houdt het zicht weg, maar de ontsteking gaat door. Je moet weten dat het een pleister is, en wie hem weer eraf haalt.",
            "Denk aan een examen met een vaste tijd. Je beantwoordt eerst de vragen die het meeste opleveren en laat de rest liggen. Zonder klok zou je eindeloos doorgaan met het laatste detail."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laten we gewoon stemmen, dan weten we wat het team denkt.”",
      "recall": [
        {
          "q": "Twee uitkomsten: doorlooptijd (gewicht 10) en klachten (gewicht 5). Een kandidaat scoort 3 op doorlooptijd en 9 op klachten. Wat is zijn totaal?",
          "number": 75,
          "tolerance": 0.5,
          "unit": "",
          "why": "3 × 10 + 9 × 5 = 30 + 45 = 75. Per uitkomst vermenigvuldig je de score met het gewicht en daarna tel je op.",
          "hint": "Vermenigvuldig per uitkomst en tel op."
        },
        {
          "q": "Na de visgraatsessie stemt het team met drie stippen per persoon. De oorzaak van de manager ontwerp krijgt de meeste stippen. Wat zegt die stemming?",
          "options": [
            "Hoe populair elke oorzaak is in de zaal; hoe sterk hij de Y beweegt, zegt het niet",
            "Welke oorzaken het team het eerst kan wegnemen, omdat de eigenaar meestemde in de groep",
            "Dat het een grondoorzaak is, want het team staat het dichtst bij het werk",
            "Welke oorzaak de data uit Measure het sterkst steunen"
          ],
          "answer": "Hoe populair elke oorzaak is in de zaal; hoe sterk hij de Y beweegt, zegt het niet",
          "why": "Een stemming meet populariteit en invloed in de zaal. Of een oorzaak de Y beweegt, volgt uit scores met redenen en later uit data."
        },
        {
          "q": "Een partij van 40 offertes ging met een verkeerd tarief de deur uit en klanten bellen boos. De grondoorzaak is nog onduidelijk. Wat doe je eerst?",
          "options": [
            "Een visgraatsessie houden, zodat de oplossing in één keer goed is",
            "De 40 offertes terughalen, de klanten bellen en daarna de oorzaak zoeken",
            "Het verkeerde tarief aanpassen in de tarieftabel en een maand meten of de klachten dalen",
            "De matrix invullen met de 30 kandidaten en de beste drie toetsen"
          ],
          "answer": "De 40 offertes terughalen, de klanten bellen en daarna de oorzaak zoeken",
          "why": "De klant lijdt nu schade, dus eerst indammen. De tabel aanpassen kan later als snelle fix, en een sessie of matrix komt pas als de klant beschermd is."
        },
        {
          "q": "Je hebt drie weken voor Analyse. Na groeperen blijven 12 kandidaten over, met totalen van 105, 95, 60, 45, 30 en de rest onder 20. Wat doe je?",
          "options": [
            "Die 12 toetsen, want een lage score kan een verrassing zijn",
            "De 105 toetsen en de rest laten liggen, want de ranglijst beslist en dat bespaart de hele groep veel tijd",
            "De bovenste drie of vier toetsen binnen de tijdsbox en de rest op een lijst bewaren",
            "De tijdsbox verlengen tot de laatste kandidaat is getoetst"
          ],
          "answer": "De bovenste drie of vier toetsen binnen de tijdsbox en de rest op een lijst bewaren",
          "why": "Een tijdsbox dwingt tot kiezen: de top toets je, de rest blijft op de lijst voor als de top tegenvalt. Alles toetsen of de box rekken maakt van Analyse een eindeloos project, en één kandidaat is te smal."
        }
      ],
      "practice": [
        {
          "q": "Je gebruikt een oorzaak-gevolgmatrix voor je team. Wat klopt daarvan? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een hoge totaalscore bewijst dat de oorzaak echt is",
            "Bij een score staat een reden, zodat een criticus hem kan nalopen",
            "Het gewicht zegt hoe sterk een oorzaak de uitkomst beweegt",
            "De data uit Measure helpen bij het geven van de scores",
            "De matrix kiest welke oorzaken je gaat toetsen"
          ],
          "answers": [
            "Bij een score staat een reden, zodat een criticus hem kan nalopen",
            "De data uit Measure helpen bij het geven van de scores",
            "De matrix kiest welke oorzaken je gaat toetsen"
          ],
          "why": "De matrix is geordende mening: scores met reden, gevoed door data, om te kiezen wat je toetst. Een hoge score bewijst niets, en het gewicht hoort bij de uitkomst, niet bij de oorzaak."
        },
        {
          "q": "Zet de stappen op een verstandige volgorde, van het eerste naar het laatste.",
          "kind": "order",
          "items": [
            "Dubbelingen groeperen en oplossingen in vermomming weghalen",
            "Kandidaten scoren in de matrix, met een reden per score",
            "De bovenste drie of vier kiezen",
            "Die kandidaten toetsen met data, binnen de tijdsbox"
          ],
          "why": "Eerst maak je de lijst kort, dan scoor je, dan kies je de top en pas dan toets je met data, binnen de afgesproken tijd."
        }
      ],
      "situation": {
        "scene": "Het team heeft een visgraat met 30 notities. De sponsor wil na de sessie meteen drie oorzaken kiezen: “Laat het team stemmen, dat geeft draagvlak.” Je hebt drie weken voor Analyse.",
        "ask": "Wat stel je voor?",
        "model": "“Stemmen geeft draagvlak, maar het zegt niet welke oorzaak de doorlooptijd het sterkst raakt. Laat me de notities groeperen en met het team scoren op doorlooptijd en klachten, met een reden per score. Dan staan de drie kandidaten er morgen en kan iedereen zien waarom.”",
        "rubric": [
          "Erkent het draagvlak van stemmen",
          "Zegt wat een stemming niet laat zien",
          "Biedt scoren met redenen binnen korte tijd aan"
        ],
        "pushback": {
          "lines": [
            "“Een matrix is ook maar meningen. Wat is het verschil met stemmen?”",
            "“We hebben maar drie weken. Laten we gewoon het eerste aanpakken.”"
          ],
          "model": "“Klopt, het blijven meningen. Het verschil is dat elke score een reden heeft die je kunt nalopen, en dat de data uit Measure erin zitten. Drie weken is genoeg als we drie oorzaken kiezen, en het eerste dat ons invalt toetsen we zeker mee.”",
          "rubric": [
            "Geeft toe dat het meningen blijven",
            "Noemt het verschil: reden per score en data",
            "Houdt de tijdsbox haalbaar"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je van 30 notities op een visgraat bij drie oorzaken komt om te toetsen, en waarom stemmen niet genoeg is.",
      "terms": [
        {
          "term": "Oorzaak-gevolgmatrix",
          "def": "Een tabel die elke kandidaat-oorzaak scoort op hoe sterk hij de uitkomsten bewegt, met een gewicht per uitkomst."
        },
        {
          "term": "Indammen",
          "def": "Een tijdelijke maatregel die de klant beschermt terwijl de oorzaak nog wordt gezocht."
        },
        {
          "term": "Tijdsbox",
          "def": "Een vooraf afgesproken tijdslimiet voor een stap, zodat Analyse niet eindeloos doorloopt."
        }
      ]
    },
    {
      "id": "pm.analyse.delivery",
      "gist": "Bij een opleverproject betekent Analyse risico’s, afhankelijkheden en een fit-gap, licht maar apart, met een fasepoort die daarvoor tekent.",
      "title": "Analyseren bij een opleverproject",
      "pre": [
        {
          "q": "De fabrieksdirecteur verhuist een productielijn naar een nieuwe hal en zegt: “Er valt niets te analyseren, het is geen probleem.” Wat is Analyse in zo’n opleverproject?",
          "options": [
            "Beoordelen wat de verhuizing kan tegenhouden en waar de nieuwe opstelling niet past bij het huidige proces",
            "Met een visgraat zoeken naar de oorzaak van het verlies aan opbrengst op de productielijn",
            "Het draaiboek van de verhuisdag, met een risico per uur uitschrijven en laten goedkeuren",
            "Een nieuwe nulmeting maken van de opbrengst op de nieuwe lijn na de verhuizing"
          ],
          "answer": "Beoordelen wat de verhuizing kan tegenhouden en waar de nieuwe opstelling niet past bij het huidige proces",
          "why": "Bij opleveren onderzoekt Analyse risico’s, afhankelijkheden en de fit tussen nieuw en huidig. Een oorzaakzoektocht hoort bij een verbeterproject, het draaiboek bij Improve en een nulmeting achteraf bij Control."
        }
      ],
      "parts": [
        {
          "id": "light",
          "title": "Analyse bij opleveren",
          "teach": [
            "Een fabriek verhuist een productielijn naar een nieuwe hal. Dat verbetert geen lopend proces: het is een opleverproject, iets nieuws neerzetten en in gebruik nemen. Een nieuw ERP-systeem (het systeem voor planning en administratie) of een nieuw onderstation is zo’n project. Het doorloopt dezelfde vijf fasen van DMAIC.",
            "Analyse blijft licht en stelt een andere vraag. Niet “waarom faalt het proces?”, maar “wat kan ons beletten op te leveren, en waar past de nieuwe oplossing niet op het werk dat ze moet dragen?”. Licht is korter, niet afwezig."
          ],
          "why": [
            "Bij opleveren is er geen lopend verlies om te verklaren. Wat misgaat, zit in wat nog moet gebeuren: dingen die tegenhouden en delen die niet passen.",
            "Bij een oplevering valt de prijs van een fout op de go-live, als mensen er de volgende dag mee moeten werken. Een korte check vooraf vindt blokkades terwijl ze nog goedkoop te verplaatsen zijn."
          ],
          "simpler": [
            "Denk aan een verhuizing naar een nieuw huis. Je zoekt niet uit waarom het oude huis kapot is. Je kijkt wat de verhuizing kan tegenhouden en of je bank door de deur past.",
            "Denk aan een kort bezoek van de keurder voor je een auto koopt. Het kost weinig tijd en je weet daarna wat er mis kan gaan. Geen bezoek betekent dat je het pas op de weg merkt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "risks",
          "title": "Risico’s en afhankelijkheden",
          "teach": [
            "Een risico is iets wat kan misgaan. Je scoort het als kans maal gevolg, allebei op een schaal van 1 tot 5. Een kans van 2 en een gevolg van 5 geeft 10. Hoe hoger het getal, hoe eerder het aandacht krijgt. De top krijgt een eigenaar en een actie.",
            "Afhankelijkheden zijn dingen die klaar moeten zijn voordat iets anders kan beginnen: een koppeling die de leverancier bouwt, een vergunning, de datamigratie (gegevens overzetten naar het nieuwe systeem). Zoek de keten die de datum bepaalt. Daar zit het echte risico op uitloop."
          ],
          "why": [
            "Een grote kans met een klein gevolg en een kleine kans met een groot gevolg zijn allebei minder erg dan beide groot. Vermenigvuldigen geeft die volgorde.",
            "Een taak die moet wachten op een andere schuift mee als die andere uitloopt. De langste keten van wachten bepaalt dus wanneer je klaar bent."
          ],
          "simpler": [
            "Denk aan een bruiloft. Regen op de dag zelf is een kleine kans met groot gevolg, een dronken oom een grote kans met klein gevolg. Je regelt eerst een tent voor het eerste, want dat telt zwaarder.",
            "Denk aan een rij dominostenen. Eén steen kan pas vallen als die ervoor valt. De totale tijd hangt dus af van de lange rij, niet van een losse steen aan de zijkant."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fitgap",
          "title": "Fit-gap",
          "teach": [
            "Bij fit-gap leg je de nieuwe oplossing naast de eisen en het huidige proces uit Measure. Elke eis past zoals geleverd, past na een aanpassing, of past niet. Dat laatste is het gat (gap). Stel dat 30 van 40 eisen passen zoals geleverd: dat is 75%. De overige tien vragen een besluit.",
            "De gebruikelijke keuzes bij een gat: de oplossing instellen (configureren), de manier van werken veranderen, maatwerk laten bouwen, het gat accepteren met een noodgreep (workaround) of de eis laten vallen met toestemming van de sponsor. Maatwerk is het duurst, want het moet worden gebouwd, getest en onderhouden."
          ],
          "why": [
            "Een eis die niet past komt pas aan het licht als je de oplossing naast het echte werk legt. Daarom vergelijk je met het huidige proces en niet alleen met de brochure.",
            "Elke keuze verplaatst de kosten naar een andere plek: geld, werkwijze, tijd of risico. Daarom moet iemand kiezen, met een datum."
          ],
          "simpler": [
            "Denk aan een nieuwe bank die je naast je oude bank en je woonkamer legt. De meeste meubels passen, een paar na een andere opstelling, één niet. Voor die ene moet je kiezen: een andere bank, een andere kamer, of een extra tafeltje.",
            "Denk aan een kleermaker. Een jas passen kan met een andere knoop, een nieuwe voering of een nieuw patroon, en het patroon is het duurst. Je kiest de goedkoopste die het probleem oplost."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "gate",
          "title": "Licht maar apart",
          "teach": [
            "Een gat vraagt een besluit, geen notitie. Leg bij elk besluit een eigenaar en een datum vast. Een paar dagen werk, op papier, is genoeg. Bij de fasepoort (het moment waarop de sponsor beslist of het project verder mag) vraag je de sponsor de topgevaren met eigenaren te accepteren, de fit-gap met een besluit per gat en de voorwaarden voor go-live, de dag dat het in gebruik gaat.",
            "Heeft het huidige proces zelf een groot probleem, bijvoorbeeld 20% retouren, dan neem je dat mee: anders automatiseert de oplevering het probleem. En ontwerp je iets heel nieuws, dan past DMADV (Define, Measure, Analyse, Design, Verify) of een stage-gate beter dan DMAIC."
          ],
          "why": [
            "Een notitie legt niets vast, dus niemand handelt. Een besluit met eigenaar en datum maakt van een gat een taak waarop iemand wordt aangesproken.",
            "Een nieuw systeem kopieert wat het huidige proces doet. Zit daar een fout in, dan loopt hij mee in de nieuwe omgeving, alleen sneller."
          ],
          "simpler": [
            "Denk aan een aannemer die zegt: “De vloer is scheef.” Een notitie op de lijst lost dat niet op. Pas als iemand opdracht krijgt, met een datum, wordt de vloer recht.",
            "Denk aan een verhuizer die ook de rommel van de oude kamers meeneemt. In de nieuwe woning is de rommel er nog steeds, alleen op een nieuwe plek."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie C stapt over op een nieuw aanvraagsysteem, over zes weken. De acceptatielijst heeft 40 criteria, waaronder die uit Measure. Na de demo en een workshop met twee planners: 31 passen zoals geleverd, 6 passen na configuratie of een andere werkwijze, 3 zijn niet beschikbaar, onder meer het tweede weekrapport. Er zijn 120 openstaande aanvragen te migreren, de interface met het planningssysteem komt van de leverancier in week 4, en één planner kent als enige de postcoderegels. De sponsor zegt: “Analyse is voor verbeterprojecten. We hebben een plan.”",
            "ask": "Wat analyseer je in die week, en wat neem je mee naar de fasepoort?",
            "reveal": "Je analyseert in één week de risico’s, de afhankelijkheden en de fit-gap, licht. Fit-gap: 31 van de 40 (77,5%) passen. De 6 gedeeltelijke passingen krijgen elk een besluit (configureren of werkwijze) met eigenaar en datum. De 3 gaten krijgen accepteren, noodgreep of een wijziging bij de leverancier; het tweede weekrapport gebruiken de planners elke dag, dus dat wordt een go-live-voorwaarde.\n\nAfhankelijkheden: de interface in week 4 laat twee weken om te testen en is de kritieke keten; de postcoderegels in één hoofd zijn een sleutelpersoon-risico. Risico’s, kans maal gevolg: migratie van 120 aanvragen 3 × 5 = 15, getrainde planners 4 × 3 = 12, interface te laat 2 × 4 = 8. Sponsor en proceseigenaar tekenen de drie risico’s met eigenaren, de besluiten per gat en de go-live-voorwaarden. Een visgraat is hier niet nodig."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Analyse is voor verbeterprojecten. Wij leveren een systeem op.”",
      "recall": [
        {
          "q": "De sponsor van een systeemovergang over zes weken vindt Analyse overbodig. Het huidige proces heeft 20% retouren. Je hebt één week. Wat is het beste antwoord?",
          "kind": "best",
          "options": [
            "Training plannen en daarmee klaar zijn, want het plan is al afgesproken",
            "Een pareto van de retouren van het afgelopen kwartaal maken, zodat de sponsor cijfers ziet",
            "De grondoorzaak van de 20% retouren zoeken, zodat het nieuwe systeem op de goede oplossing is gebouwd en niet op een symptoom",
            "Een week besteden aan risico’s, afhankelijkheden en de fit-gap tegen de acceptatielijst en daarvoor een fasepoort vragen"
          ],
          "answer": "Een week besteden aan risico’s, afhankelijkheden en de fit-gap tegen de acceptatielijst en daarvoor een fasepoort vragen",
          "close": "De grondoorzaak van de 20% retouren zoeken, zodat het nieuwe systeem op de goede oplossing is gebouwd en niet op een symptoom",
          "why": "Voor een overgang zijn risico’s, afhankelijkheden en fit-gap het goede werk. De retouren-oorzaak is dichtbij en wint als de 20% retouren de reden van de overgang is; het pareto en het trainingsplan beantwoorden de vraag niet."
        },
        {
          "q": "De acceptatielijst heeft 40 criteria: 31 passen zoals geleverd, 6 passen na een aanpassing en 3 niet. Welk percentage past zoals geleverd?",
          "number": 77.5,
          "tolerance": 0.1,
          "unit": "%",
          "why": "31 ÷ 40 = 0,775, dus 77,5%. De 6 en de 3 vragen elk een besluit; ze tellen niet mee als “past”.",
          "hint": "Deel 31 door 40."
        },
        {
          "q": "Risico’s: migratie van 120 aanvragen (kans 3, gevolg 5), planners niet getraind (kans 4, gevolg 3), interface te laat (kans 2, gevolg 4). In welke volgorde krijgen ze aandacht?",
          "options": [
            "Training, migratie, interface: eerst de grootste kans",
            "Migratie (15), training (12), interface (8): kans maal gevolg",
            "Migratie, interface, training: eerst het grootste gevolg",
            "Interface, training, migratie: zoals ze op de kalender staan"
          ],
          "answer": "Migratie (15), training (12), interface (8): kans maal gevolg",
          "why": "Kans maal gevolg geeft 15, 12 en 8. Alleen op kans of alleen op gevolg sorteren geeft een andere volgorde en de kalender zegt niets over het risico."
        },
        {
          "q": "Het tweede weekrapport bestaat niet in het nieuwe systeem en de planners gebruiken het dagelijks. Wat neem je mee naar de fasepoort?",
          "options": [
            "Een besluit met eigenaar en datum: een noodgreep bij go-live, een wijziging bij de leverancier daarna",
            "Een notitie op de gatenlijst dat de planners weten dat het rapport ontbreekt",
            "Maatwerk in het nieuwe systeem nu, omdat de planners het rapport dagelijks gebruiken en de leverancier dat toch moet bouwen",
            "De eis laten vallen, omdat het nieuwe systeem toch betere inzichten geeft"
          ],
          "answer": "Een besluit met eigenaar en datum: een noodgreep bij go-live, een wijziging bij de leverancier daarna",
          "why": "Een gat krijgt een besluit met eigenaar en datum. Een notitie beslist niets, maatwerk nu is het duurste antwoord en de eis laten vallen zonder de gebruikers is niet aan het projectteam."
        }
      ],
      "practice": [
        {
          "q": "Je team zet een nieuw systeem neer en de sponsor vraagt wat Analyse hier oplevert. Welke dingen leg je voor aan de fasepoort? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De risico’s, gescoord op kans en gevolg, met een eigenaar voor de top",
            "Een besluit per gat uit de fit-gap, met eigenaar en datum",
            "De voorwaarden voor go-live",
            "Een visgraatdiagram van de fouten in het oude proces",
            "De afhankelijkheden, met de keten die de datum bepaalt"
          ],
          "answers": [
            "De risico’s, gescoord op kans en gevolg, met een eigenaar voor de top",
            "Een besluit per gat uit de fit-gap, met eigenaar en datum",
            "De voorwaarden voor go-live",
            "De afhankelijkheden, met de keten die de datum bepaalt"
          ],
          "why": "Bij opleveren tekent de sponsor voor risico’s, afhankelijkheden, besluiten per gat en de go-live-voorwaarden. Een visgraat over het oude proces hoort niet bij deze lichte Analyse."
        },
        {
          "q": "Een collega zegt woorden uit de opleverfase die je niet kent. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Risico",
              "Wat kan misgaan, gescoord als kans maal gevolg"
            ],
            [
              "Afhankelijkheid",
              "Wat klaar moet zijn voordat iets anders kan beginnen"
            ],
            [
              "Fit-gap",
              "De nieuwe oplossing naast de eisen en het huidige proces"
            ],
            [
              "Gat",
              "Een eis waar de nieuwe oplossing niet aan voldoet zoals geleverd"
            ]
          ],
          "why": "Een risico is iets wat kan misgaan en een afhankelijkheid is iets wat eerst klaar moet zijn. Fit-gap is de vergelijking, en een gat is de eis die daarbij niet past."
        }
      ],
      "situation": {
        "scene": "Het is dinsdag. De overgang van familie C is over zes weken. De sponsor zegt: “Analyse is voor verbeterprojecten, schrijf liever het draaiboek.” De fasepoort van Analyse staat vrijdag.",
        "ask": "Wat zeg je?",
        "model": "“Het draaiboek schrijf ik, maar het steunt op drie dingen die we nu niet weten: wat de overgang kan tegenhouden, welke eisen het systeem niet haalt en welke afhankelijkheid de datum bepaalt. Dat zijn drie dagen werk. Vrijdag leg ik de top-risico’s, de fit-gap met besluiten en de go-live-voorwaarden voor.”",
        "rubric": [
          "Verbindt het draaiboek met wat nu onbekend is",
          "Noemt risico’s, fit-gap en afhankelijkheden",
          "Begrenst het in dagen en tot de fasepoort"
        ],
        "pushback": {
          "lines": [
            "“Drie dagen is te veel. Het team zit al vol.”",
            "“Als de leverancier zegt dat het past, dan past het.”"
          ],
          "model": "“Dan beginnen we met één dag op de 3 gaten en de interface: dat zijn de dingen die de datum kunnen breken. De leverancier zegt wat in de demo past; wij moeten laten zien dat het past op onze planners. Dat is een uurtje per planner.”",
          "rubric": [
            "Begint met het kleinste nuttige deel",
            "Scheidt demo van de werkelijkheid van de planners",
            "Geeft een haalbare inspanning"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit wat Analyse betekent bij een systeemovergang en wat je bij de fasepoort vraagt.",
      "terms": [
        {
          "term": "Fit-gap",
          "def": "De vergelijking van een nieuwe oplossing met de eisen en het huidige proces: past, past na aanpassing, of past niet."
        },
        {
          "term": "Afhankelijkheden",
          "def": "Iets dat klaar moet zijn voordat iets anders kan beginnen, zoals een interface van de leverancier."
        },
        {
          "term": "Opleverproject",
          "def": "Een project dat iets nieuws oplevert, zoals een lijnverhuizing of een ERP-uitrol, en geen lopend proces verbetert."
        }
      ]
    },
    {
      "id": "pm.analyse.outside",
      "gist": "Een aangetoonde oorzaak kan buiten je scope liggen; breng haar met bewijs en opties bij de sponsor, en zoek meer dan één oorzaak.",
      "title": "Oorzaken buiten je scope",
      "pre": [
        {
          "q": "Deming schatte dat ongeveer 94% van de problemen bij het systeem hoort en niet bij de mensen. Wat volgt daaruit voor de vraag wie de fout maakte?",
          "options": [
            "Je zoekt de persoon met de meeste fouten, want de 6% rest blijft bij de mensen",
            "Je vraagt eerst wat in het systeem de fout waarschijnlijk maakte, voordat je naar de persoon kijkt",
            "Je laat de vraag vallen, want fouten zijn onvermijdelijk in een systeem met mensen",
            "Je rapporteert de fout aan de leidinggevende van de persoon zodat die kan bijsturen"
          ],
          "answer": "Je vraagt eerst wat in het systeem de fout waarschijnlijk maakte, voordat je naar de persoon kijkt",
          "why": "Als de meeste problemen bij het systeem horen, ligt de kans op een oorzaak in het systeem hoger. De 94% is een schatting van Deming, geen gemeten wet; het is een reden om eerst naar het systeem te kijken."
        }
      ],
      "parts": [
        {
          "id": "system",
          "title": "Het systeem, niet de persoon",
          "teach": [
            "De derde aanvraag deze week heeft een verkeerd adres. “Menselijke fout”, zegt de ontwerpmanager. Dat is geen grondoorzaak: de zoektocht stopt bij de persoon, voordat je iets hebt gevonden wat je kunt veranderen. Just culture (Dekker) vraagt iets anders: wat maakte de fout waarschijnlijk? Een onduidelijk formulier, tijdsdruk, een scherm dat een veld verbergt. Noem de omstandigheid, niet de persoon.",
            "Deming schatte dat ongeveer 94% van de problemen bij het systeem hoort: de regels, indeling en middelen waarin mensen werken, die het management beheert. Zo’n 6% komt van bijzondere oorzaken. Lees dat als zijn oordeel, niet als meting. Het is een reden om eerst naar het systeem te kijken. Mensen delen geen feiten meer als Analyse een zoektocht naar een schuldige wordt."
          ],
          "why": [
            "Dezelfde omstandigheid maakt dezelfde fout bij de volgende persoon weer waarschijnlijk. Wie alleen de persoon aanpakt, laat de omstandigheid staan.",
            "Mensen werken binnen het systeem dat anderen voor hen hebben ingericht. Een fout die steeds opnieuw voorkomt, wijst daarom eerder op dat systeem dan op de mensen."
          ],
          "simpler": [
            "Denk aan een drukke kruising waar steeds botsingen gebeuren. Je kunt elke bestuurder verwijten dat hij niet oplette. Of je vraagt waarom de borden ontbreken en wie een rotonde kan bouwen.",
            "Denk aan een trap waar steeds iemand struikelt. De ene mensen noemen dat pech, de andere kijken naar de tree die te smal is. De tree repareren helpt iedereen die de trap neemt."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "several",
          "title": "Meer dan één oorzaak",
          "teach": [
            "Bij de te late aanvragen zijn onvolledige formulieren en te weinig ontwerpcapaciteit allebei bijdragende oorzaken: ze werken samen. Los je de ene op, dan blijft de andere staan. Een keten van 5 keer waarom eindigt bij “te weinig planners”, maar komen aanvragen ook te laat in weken met volledige bezetting? Dan miste de keten minstens één oorzaak.",
            "Card (2017) bekritiseerde 5 keer waarom precies daarom: het antwoord hangt af van wie vraagt, de keten stopt waar de vrager iets kan doen, en oorzaken die samenwerken blijven buiten beeld. Gebruik 5 keer waarom voor een eenvoudige keten, en het visgraatdiagram met data voor de rest."
          ],
          "why": [
            "Een proces heeft meer onderdelen die vertraging geven. Haal je er één weg, dan blijft de vertraging van de andere onderdelen.",
            "Een keten laat maar één pad zien. Draagt een tweede pad bij, dan staat het niet op de keten, en dan is het beeld te klein."
          ],
          "simpler": [
            "Denk aan een auto die moeilijk start. Als de accu zwak is én de bougies versleten zijn, lost een nieuwe accu het probleem maar half op. Pas als je beide weet, start hij weer goed.",
            "Denk aan een kaart met maar één route. Zit er een tweede weg naar het dorp die ook druk is, dan zie je die nooit. Kijk dus altijd of de kaart meer wegen laat zien."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "outside",
          "title": "Een oorzaak buiten je scope",
          "teach": [
            "Soms ligt de aangetoonde oorzaak buiten wat jouw project mag veranderen: bij een andere afdeling, in beleid, of in een besluit van de sponsor. Verberg haar niet en verras de sponsor niet. Ga eerst met het bewijs naar de eigenaar, onder vier ogen, met de vraag: “van wie is dit getal?”.",
            "Ga dan naar de sponsor, vóór de fasepoort, onder vier ogen. Breng de oorzaak en haar omvang, wat binnen je scope valt en opties met de kosten van elk: de scope wijzigen, de eigenaar vragen te handelen, of de grens accepteren. Werk intussen door aan wat binnen je scope valt. Zo houd je de sponsor."
          ],
          "why": [
            "Wie voor het eerst in een vergadering hoort dat zijn eigen regel kosten veroorzaakt, verdedigt zich in plaats van mee te denken. Vooraf en in privé blijft er ruimte om te kiezen.",
            "Opties met kosten geven de sponsor iets om uit te kiezen. Een verwijt geeft hem alleen iets om af te wijzen."
          ],
          "simpler": [
            "Denk aan een collega die een fout in jouw werk ontdekt. Roept hij het in de teamvergadering, dan voel je je betrapt. Komt hij eerst bij je langs met een voorstel, dan werk je samen aan de oplossing.",
            "Denk aan een kok die een fout in het menu van de chef ziet. Hij zegt het niet voor de volle zaal, maar bespreekt het in de keuken, met een alternatief erbij."
          ],
          "example": {
            "kind": "faded",
            "text": "De 3,6 dagen wachten voor ontwerp blijken uit twee oorzaken te komen: 2,5 dagen door de regel dat ontwerp aanvragen alleen op maandag oppakt, ingevoerd door het managementteam, en 1,1 dag rij die groeit door onvolledige aanvragen die op ontbrekende gegevens wachten. De ontwerpmanager zegt: “planners voeren onvolledige gegevens in, dat is hun fout.” Je scope is het aanvraagproces van familie A. De sponsor is het hoofd van de eenheid, die de regel twee jaar geleden invoerde.",
            "ask": "Wat neem je mee naar de fasepoort, en met wie praat je in welke volgorde?",
            "reveal": "Twee oorzaken, niet één: de maandagregel is 2,5 van de 3,6 dagen (69%), de rij door onvolledige aanvragen 1,1 dag (31%). De tweede ligt binnen je scope: pas het formulier en de controle bij binnenkomst aan, zodat een aanvraag zonder tekening niet doorgaat. De regel is van de sponsor.\n\nVolgorde: eerst de ontwerpmanager onder vier ogen, met de getallen en de vraag wat zijn team nodig heeft. Dan de sponsor vóór de fasepoort, onder vier ogen, met drie opties: de regel wijzigen naar dagelijks oppakken, volledige aanvragen dagelijks overdragen naast de regel, of 2,5 dagen accepteren en in de businesscase zetten. Schrijf niet “planners voeren onvolledige gegevens in” maar “het formulier laat een aanvraag zonder tekening door”."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "accept",
          "title": "Wat je laat staan",
          "teach": [
            "Niet elke oorzaak buiten de scope pak je aan. Een wettelijke regel, zoals de termijn die de gemeente voor een vergunning hanteert, blijft. Dan plan je eromheen: je vraagt de vergunning eerder aan en laat de termijn eerlijk zien in de doorlooptijd.",
            "Vragen van een senior bij elke oorzaak buiten de scope: wie is eigenaar? Wat laten de data zien en hoe zeker zijn we? Wat kunnen we binnen onze scope doen dat de uitkomst toch beweegt? Wat verliest de sponsor als we het zeggen? Is het beleid er met reden, bijvoorbeeld een regel van de toezichthouder?"
          ],
          "why": [
            "Een wet verander je niet met een project. Je kunt wel de gevolgen verkleinen door vroeger te beginnen en de wachttijd mee te nemen in de planning.",
            "Deze vragen scheiden wat je kunt veranderen van wat je moet accepteren. Zo besteed je je tijd aan oorzaken die je echt kunt aanpakken."
          ],
          "simpler": [
            "Denk aan een rivier waar je geen brug over mag bouwen. De rivier blijft, dus plan je de route eromheen en reken je de omweg mee in je reistijd. Doe je dat niet, dan kom je steeds te laat.",
            "Denk aan een pakketdienst die in de buurt de bezorgtijden niet kan veranderen. Je bestelt eerder en houdt rekening met de levertijd, in plaats van te klagen dat het te lang duurt."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dit is een menselijke fout. Train de mensen en het is opgelost.”",
      "recall": [
        {
          "q": "Aangetoond: de maandagregel van de sponsor, waardoor ontwerp aanvragen eens per week oppakt, kost 2,5 van de 3,6 dagen wachten. De sponsor overlegt wekelijks met je. Wat is de beste manier om dit bij de fasepoort te brengen?",
          "kind": "best",
          "options": [
            "Het bij de fasepoort samen met de andere bevindingen presenteren, zodat de stuurgroep met de volledige informatie kan beslissen",
            "De regel buiten het rapport laten, want de sponsor heeft hem zelf ingevoerd",
            "Het bewijs en drie opties met kosten vooraf onder vier ogen laten zien, en intussen werken aan wat binnen de scope valt",
            "Het eerst aan de ontwerpmanager laten voorleggen, want die kent het effect het best"
          ],
          "answer": "Het bewijs en drie opties met kosten vooraf onder vier ogen laten zien, en intussen werken aan wat binnen de scope valt",
          "close": "Het bij de fasepoort samen met de andere bevindingen presenteren, zodat de stuurgroep met de volledige informatie kan beslissen",
          "why": "Vooraf onder vier ogen met opties laat de sponsor zijn gezicht houden en laat het project doorlopen. De stuurgroep eerst is het naaste alternatief en wint als de sponsor zelf wil dat alles in de groep komt of de beslissing bij de groep ligt."
        },
        {
          "q": "Een pareto in het rapport laat “menselijke fout” bovenaan staan, met 38% van de retouren. Welke vraag stel je het eerst?",
          "options": [
            "Welke medewerkers de meeste fouten maken, zodat ze gecoacht kunnen worden",
            "Hoeveel fouten per medewerker acceptabel zijn, als doel voor Improve",
            "Of de trainingsmaterialen actueel zijn, want fouten wijzen op een trainingsgat",
            "Wat de fout waarschijnlijk maakte: het formulier, het scherm of de tijdsdruk"
          ],
          "answer": "Wat de fout waarschijnlijk maakte: het formulier, het scherm of de tijdsdruk",
          "why": "Menselijke fout is een beschrijving, geen oorzaak. De vraag naar de omstandigheden vindt iets wat je kunt veranderen. Coachen, training en een norm per persoon laten het systeem ongemoeid."
        },
        {
          "q": "Een keten van 5 keer waarom van het team eindigt bij “te weinig planners”. De data laten zien dat aanvragen ook te laat zijn in weken met volledige bezetting. Wat betekent dat?",
          "options": [
            "Dat de ketens en de data elkaar tegenspreken, dus de data zijn onbetrouwbaar",
            "Dat het team het vijfde waarom nog niet heeft gesteld",
            "Dat bezetting geen rol speelt en uit de lijst kan",
            "Dat er meer bijdragende oorzaken zijn en de keten er minstens één miste"
          ],
          "answer": "Dat er meer bijdragende oorzaken zijn en de keten er minstens één miste",
          "why": "Te late aanvragen bij volledige bezetting laten zien dat bezetting niet alles verklaart: meer oorzaken werken samen. Bezetting kan nog steeds meedoen, dus van de lijst halen gaat te ver."
        },
        {
          "q": "Een aangetoonde oorzaak is de wettelijke termijn van 12 werkdagen voor de vergunning van de gemeente, 30 aanvragen per half jaar. Je project kan haar niet veranderen. Wat doe je?",
          "options": [
            "Je plant eromheen: je vraagt de vergunning eerder aan en toont haar in de doorlooptijd",
            "Je laat de oorzaak uit het rapport, want het project kan er niets aan doen",
            "Je vergroot de scope tot de gemeente, zodat het project de oorzaak zelf kan wegnemen en de sponsor het niet hoeft te doen",
            "Je vraagt de gemeente de termijn te verkorten en neemt dat op als projectdoel"
          ],
          "answer": "Je plant eromheen: je vraagt de vergunning eerder aan en toont haar in de doorlooptijd",
          "why": "Een wettelijke termijn blijft; je kunt wel eerder aanvragen en eerlijk rapporteren. De gemeente vragen, de oorzaak verzwijgen of de scope oprekken zijn pogingen om iets te veranderen wat het project niet beheert."
        }
      ],
      "practice": [
        {
          "q": "Je analyse laat een oorzaak zien die buiten je scope ligt. Wat doe je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De oorzaak uit het rapport laten, want het project kan er niets aan doen",
            "Eerst met het bewijs naar de eigenaar van het getal, onder vier ogen",
            "Voor de fasepoort met de sponsor praten, met opties en kosten",
            "Binnen je scope doorwerken aan wat de uitkomst toch beweegt",
            "De scope stilzwijgend vergroten, zodat het project de oorzaak zelf aanpakt"
          ],
          "answers": [
            "Eerst met het bewijs naar de eigenaar van het getal, onder vier ogen",
            "Voor de fasepoort met de sponsor praten, met opties en kosten",
            "Binnen je scope doorwerken aan wat de uitkomst toch beweegt"
          ],
          "why": "Eerst de eigenaar, dan de sponsor met opties, en intussen doorwerken binnen je scope. De oorzaak weglaten of de scope stilzwijgend oprekken verbergt iets voor de mensen die voor het rapport tekenen."
        },
        {
          "q": "Een nieuwe collega vraagt wat de begrippen betekenen die je vandaag gebruikte. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Menselijke fout",
              "Een beschrijving waar de zoektocht stopt, geen oorzaak"
            ],
            [
              "Just culture",
              "Vragen wat de fout waarschijnlijk maakte, niet wie"
            ],
            [
              "Bijdragende oorzaken",
              "Meerdere oorzaken die samen het probleem veroorzaken"
            ],
            [
              "Systeem",
              "Regels, indeling en middelen die het management beheert"
            ]
          ],
          "why": "Menselijke fout beschrijft alleen, en just culture vraagt naar de omstandigheden. Bijdragende oorzaken werken samen, en het systeem is wat het management beheert."
        }
      ],
      "situation": {
        "scene": "Je analyse toont dat de regel die het hoofd van de eenheid twee jaar geleden invoerde (ontwerp pakt aanvragen alleen op maandag op), 2,5 van de 3,6 dagen wachten veroorzaakt. Dat hoofd is je sponsor. De fasepoort is volgende week.",
        "ask": "Wat zeg je tegen de sponsor, en wanneer?",
        "model": "“Ik wil je vóór donderdag iets laten zien, onder vier ogen. De regel kost 2,5 dagen voor familie A; ik heb de getallen. Er zijn drie opties: de regel aanpassen naar dagelijks, volledige aanvragen er dagelijks naast overdragen, of het accepteren en in de businesscase zetten. Wat past bij wat je wilt bereiken?”",
        "rubric": [
          "Kiest het moment en de plek zelf, vóór de fasepoort",
          "Brengt het getal en drie opties met de sponsor",
          "Vraagt wat de sponsor wil bereiken"
        ],
        "pushback": {
          "lines": [
            "“Die regel is er met een reden. Je valt mijn beleid aan.”",
            "“Laat dit uit het rapport. We lossen het zelf op.”"
          ],
          "model": "“Dat de regel een reden heeft, geloof ik, en die wil ik horen. Ik val het beleid niet aan, ik toon wat het kost. Uit het rapport laten kan ik niet, want de fasepoort tekent voor wat we weten. Wel kunnen we samen bepalen hoe we het brengen.”",
          "rubric": [
            "Vraagt naar de reden van de regel",
            "Scheidt het beleid van wat het kost",
            "Blijft eerlijk en biedt samen formuleren aan"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een oorzaak die bij de sponsor ligt bij de fasepoort brengt zonder de sponsor te verliezen.",
      "terms": [
        {
          "term": "Systeem",
          "def": "Het geheel van beleid, indeling en middelen waarin mensen werken; het management beheert het, niet de individuele medewerker."
        },
        {
          "term": "Bijdragende oorzaken",
          "def": "Meerdere oorzaken die samen het probleem veroorzaken, zodat het oplossen van één niet genoeg is."
        },
        {
          "term": "Just culture",
          "def": "Een aanpak waarin je vraagt wat een fout waarschijnlijk maakte, en niet wie haar maakte, zodat mensen feiten blijven delen."
        }
      ]
    },
    {
      "id": "pm.analyse.pareto",
      "gist": "Een paretodiagram sorteert de categorieën van groot naar klein en telt de aandelen op, zodat je ziet waar het grootste deel van het probleem zit.",
      "title": "Het paretodiagram lezen",
      "pre": [
        {
          "q": "Een team telde bij 200 te late aanvragen de reden: 68, 54, 30, 22, 12, 8 en 6 stuks voor zeven redenen. Welke grafiek laat in één oogopslag zien waar het meeste van het probleem zit?",
          "options": [
            "Een lijngrafiek van het aantal te late aanvragen per week",
            "Een taartdiagram van de zeven redenen, met het percentage in de punten",
            "Een paretodiagram: staven van groot naar klein met een opgetelde lijn",
            "Een spreidingsdiagram van reden tegen doorlooptijd"
          ],
          "answer": "Een paretodiagram: staven van groot naar klein met een opgetelde lijn",
          "why": "Gesorteerde staven met een opgetelde lijn tonen direct waar het grootste deel zit. Een taart laat de aandelen zien maar geen volgorde of opgetelde lijn, en een lijn per week of een spreidingsdiagram beantwoorden een andere vraag."
        }
      ],
      "parts": [
        {
          "id": "chart",
          "title": "Wat een pareto laat zien",
          "teach": [
            "Bij 200 te late aanvragen is bij elke aanvraag de reden genoteerd. Welke reden pak je eerst aan? Een paretodiagram laat dat in één oogopslag zien. In DMAIC hoort het bij Analyse: het neemt de tellingen uit Measure en toont waar het grootste deel van het probleem zit.",
            "Het is een staafdiagram met de staven van groot naar klein. Daarbovenop loopt een lijn die de aandelen optelt, op een rechteras van 0 tot 100%. De staven geven het aantal per categorie, hier per reden. De lijn geeft het opgetelde percentage, van links naar rechts."
          ],
          "why": [
            "Wie de redenen sorteert, ziet de grote meteen en hoeft niet in een lijst te zoeken. De volgorde doet het werk: de grootste staaf staat vooraan.",
            "Door de aandelen op te tellen zie je niet alleen hoe groot een staaf is, maar ook hoeveel van het hele probleem je gedekt hebt na twee, drie of vier staven."
          ],
          "simpler": [
            "Denk aan een stapel was die je sorteert op kleur. De grote hoop wit ligt vooraan, de kleine hoopjes erachter. Je ziet in één blik waar de meeste was zit, zonder elk stuk te tellen.",
            "Denk aan een spaarpot waar je elke dag een bedrag in doet. Elke dag is een staaf, de stand van de pot is de lijn die steeds hoger komt. Je ziet hoeveel er al in zit, niet alleen wat vandaag erbij kwam."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Optellen tot 100%",
          "teach": [
            "Zo bouw je de lijn. Tel per reden, sorteer van groot naar klein en zet “overig” achteraan. Onvolledige gegevens staat met 68 van de 200 vooraan: dat is 34%. Voor de volgende staaf tel je de aantallen bij elkaar op en deel je door 200. De lijn eindigt altijd op 100%.",
            "Elke staaf is kleiner dan de vorige, want ze staan van groot naar klein. De lijn stijgt dus snel bij de eerste staven en met steeds kleinere stappen daarna. Lees je de lijn bij een staaf af, dan weet je hoeveel van het hele probleem je tot en met die staaf hebt gedekt."
          ],
          "why": [
            "De lijn is een lopend totaal: elke staaf telt zijn eigen aandeel op bij de aandelen ervoor. De staven samen zijn alle registraties, dus het totaal komt op 100% uit.",
            "Omdat de staven afnemen, voegt elke volgende staaf minder toe aan het totaal. Daardoor stijgt de lijn in steeds kleinere stappen."
          ],
          "simpler": [
            "Denk aan een taart die je in stukken snijdt. De eerste punt is het grootste stuk, daarna volgen steeds kleinere stukken. Eet je ze op van groot naar klein, dan weet je na elk stuk hoeveel van de taart al op is.",
            "Denk aan een vrachtwagen die je leeghaalt, met de grote dozen eerst. De eerste dozen halen veel lading weg, de laatste bijna niets meer. Het uitgeladen deel groeit dus snel en daarna steeds langzamer."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vital",
          "title": "De vitale weinigen",
          "teach": [
            "Bij de 200 aanvragen veroorzaken drie van de zeven redenen samen 76% van het probleem. Juran noemde de weinige categorieën die het meeste verlies veroorzaken “de vitale weinigen” (the vital few) en de rest de triviale velen. De naam komt van Pareto, die zag dat ongeveer 80% van het land in Italië van 20% van de eigenaren was.",
            "De 80/20-regel is een vuistregel, geen wet: soms maken twee categorieën 90%, soms vijf maar 60%. Je kiest de vitale weinigen dus op wat de data laten zien, niet op een vast percentage."
          ],
          "why": [
            "Oorzaken werken los van elkaar en verschillen in omvang: de ene raakt elke aanvraag, de andere maar een paar. Gesorteerd staan de oorzaken die veel gevallen raken vooraan, dus een paar staven dragen het meeste verlies.",
            "De verdeling hangt af van het proces dat je meet. Daarom is er geen vast getal dat voor elk probleem geldt: de data zelf laten zien waar de grens ligt."
          ],
          "simpler": [
            "Denk aan een winkel waar een handvol klanten het grootste deel van de omzet brengt. Wie die weinige goed kent, bereikt het meeste met het minste werk. De vele kleine klanten tellen samen mee, maar los bijna niet.",
            "Denk aan een tuin vol onkruid, waar een paar soorten de meeste grond bedekken. Je begint bij die soorten. Of het er twee of vijf zijn, hangt af van de tuin, niet van een regel."
          ],
          "example": {
            "kind": "worked",
            "text": "Je bekijkt het logboek van de planners: bij 200 te late aanvragen van familie A is de reden genoteerd. Je telt, sorteert en telt op: 68, 122, 152, 174, 186, 194 en 200. Als percentage: 34%, 61%, 76%, 87%, 93%, 97% en 100%.\n\nJe leest: drie van de zeven redenen veroorzaken 76% van de te late aanvragen. Die drie zijn de vitale weinigen voor Analyse. De overige vier samen zijn 24%. Je weet nu waar je moet zoeken, maar niet waarom: dat vraagt de volgende stap."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "knee",
          "title": "De knik en de grenzen",
          "teach": [
            "Lees de knik: het punt waar de lijn afvlakt. Hier staat de lijn na twee staven op 61% en na drie op 76%, daarna voegt een staaf minder dan 12 procentpunt toe. De knik zit dus rond de derde en vierde staaf. Daar stop je met kiezen, en je zegt erbij waarom.",
            "Wat het diagram niet zegt. Aantal is niet belang: een staaf van weinig dure gevallen kan zwaarder wegen dan een lange staaf kleine. Het zegt waar het probleem zit, niet waarom. En een vlak diagram, zonder duidelijke knik, zegt dat er geen vitale weinigen zijn."
          ],
          "why": [
            "De lijn stijgt steil zolang de staven groot zijn en vlakt af zodra ze klein worden. Het afvlakpunt is dus de plek waar extra werk steeds minder oplevert.",
            "Een telling kijkt naar hoe vaak iets gebeurt, niet naar wat het kost of waarom het gebeurt. Daarvoor heb je andere gegevens of een volgende stap nodig."
          ],
          "simpler": [
            "Denk aan een bad dat je vult met een kraan die langzaam dichtdraait. Eerst stijgt het water snel, later voegt een minuut nauwelijks een centimeter toe. Waar het afvlakt, levert langer wachten weinig op.",
            "Denk aan een lijst van gestolen spullen, geteld op aantal. Er staan veel fietsbellen bovenaan, maar één gestolen auto kost meer. De lijst zegt wat vaak gebeurt, niet wat het zwaarst weegt."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het zijn allemaal losse oorzaken. Alles is even belangrijk.”",
      "recall": [
        {
          "q": "De staven van een pareto zijn 68, 54, 30, 22, 12, 8 en 6 (totaal 200). Op welk opgeteld percentage zit de lijn na de tweede staaf?",
          "number": 61,
          "tolerance": 0.5,
          "unit": "%",
          "why": "68 + 54 = 122 en 122 ÷ 200 = 0,61, dus 61%. De lijn telt de staven van links naar rechts op.",
          "hint": "Tel de eerste twee staven op en deel door het totaal."
        },
        {
          "q": "Wat toont de lijn in een paretodiagram?",
          "options": [
            "De trend van het aantal per categorie over de tijd, om te zien of het verbetert",
            "Het opgetelde aandeel van het totaal na elke staaf, van links naar rechts",
            "Het gemiddelde aantal per categorie",
            "Het doel dat elke categorie moet halen"
          ],
          "answer": "Het opgetelde aandeel van het totaal na elke staaf, van links naar rechts",
          "why": "De lijn is het opgetelde percentage. Een trend over de tijd hoort bij een run chart; een gemiddelde of doel staat niet in een pareto."
        },
        {
          "q": "Wat bedoelde Juran met “de vitale weinigen” in een paretodiagram?",
          "options": [
            "De weinige eerste categorieën die samen het grootste deel van het verlies veroorzaken",
            "De categorieën die het goedkoopst op te lossen zijn, ongeacht hun aandeel in het verlies",
            "De categorieën boven de 80%-lijn, wat ze ook kosten",
            "De categorieën waar klanten het meest over klagen"
          ],
          "answer": "De weinige eerste categorieën die samen het grootste deel van het verlies veroorzaken",
          "why": "De vitale weinigen zijn de eerste categorieën die samen het meeste verlies maken. Klachten, kosten van oplossen en een vaste 80%-grens zijn andere vragen."
        },
        {
          "q": "De opgetelde percentages zijn 34, 61, 76, 87, 93, 97 en 100. Waar zit de knik?",
          "options": [
            "Bij de tweede staaf, waar de lijn voor het eerst boven de 50% komt",
            "Bij de eerste staaf, want die is het grootst",
            "Bij de laatste staaf, want daar komt de lijn op 100%",
            "Rond de derde en vierde staaf, waar de lijn 76% en 87% passeert en afvlakt"
          ],
          "answer": "Rond de derde en vierde staaf, waar de lijn 76% en 87% passeert en afvlakt",
          "why": "De lijn stijgt snel tot 76% en 87% en gaat daarna met kleine stappen naar 100%: daar zit de knik. De eerste staaf is groot, maar dat is geen knik, en bij 50% stijgt de lijn nog steil."
        }
      ],
      "practice": [
        {
          "q": "Je kijkt naar een paretodiagram van te late aanvragen. Wat kun je er direct uit lezen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Waarom een categorie zo vaak voorkomt",
            "Welke categorie in euro’s het zwaarst weegt",
            "Of het probleem de laatste weken kleiner wordt",
            "Welke weinige categorieën samen het grootste deel van het probleem dragen",
            "In welke volgorde de categorieën van groot naar klein staan"
          ],
          "answers": [
            "Welke weinige categorieën samen het grootste deel van het probleem dragen",
            "In welke volgorde de categorieën van groot naar klein staan"
          ],
          "why": "Een pareto toont de volgorde en het opgetelde aandeel, dus waar het probleem zit. Waarom, de kosten in euro’s en de ontwikkeling in de tijd staan er niet in."
        },
        {
          "q": "Zet de stappen om een pareto te lezen op een verstandige volgorde.",
          "kind": "order",
          "items": [
            "Kijk welke staven links het grootst zijn",
            "Lees op de lijn het opgetelde percentage af",
            "Zoek waar de lijn afvlakt, de knik",
            "Kies de staven vóór de knik als vitale weinigen"
          ],
          "why": "Eerst zie je de grote staven, dan lees je hoeveel ze samen dekken, dan zoek je de knik en pas dan kies je de vitale weinigen."
        }
      ],
      "situation": {
        "scene": "Je laat de planners het paretodiagram van de 200 te late aanvragen zien. Een planner zegt: “Dat zijn zeven losse oorzaken. We moeten ze allemaal oplossen, anders blijft het probleem.”",
        "ask": "Wat zeg je?",
        "model": "“Zeven oorzaken, ja, maar ze wegen niet evenveel. Drie samen zijn 76% van de te late aanvragen. Als we die drie aanpakken, verdwijnt het grootste deel. De rest bewaren we op een lijst voor later. We hebben maar drie weken, en zo zetten we ze daar in waar het het meeste oplevert.”",
        "rubric": [
          "Erkent dat er zeven zijn",
          "Noemt het gewicht: drie samen 76%",
          "Koppelt het aan beperkte tijd"
        ],
        "pushback": {
          "lines": [
            "“Maar de overige 24% blijft dan liggen. Is dat niet slordig?”",
            "“Mijn oorzaak staat niet bij de eerste drie. Dus mijn werk telt niet mee.”"
          ],
          "model": "“Het blijft op de lijst, niet in de prullenbak: als de drie zijn aangepakt, tellen we opnieuw en kijken we wat bovenaan komt. Jouw oorzaak telt mee; ze is nu kleiner dan de eerste drie, en daarom pakken we haar later aan.”",
          "rubric": [
            "Houdt de rest zichtbaar op een lijst",
            "Belooft opnieuw tellen",
            "Neemt het gevoel van de planner serieus"
          ]
        }
      },
      "sayIt": "Leg een planner in 60 seconden uit hoe je in een paretodiagram de vitale weinigen vindt en waarom je niet alles tegelijk oplost.",
      "terms": [
        {
          "term": "Paretodiagram",
          "def": "Een staafdiagram met de categorieën van groot naar klein en een lijn die de aandelen optelt."
        },
        {
          "term": "Vitale weinigen",
          "def": "De weinige categorieën die samen het grootste deel van het verlies veroorzaken (Juran)."
        },
        {
          "term": "80/20-regel",
          "def": "De vuistregel dat ongeveer 80% van het effect uit 20% van de oorzaken komt; geen wet."
        }
      ]
    },
    {
      "id": "pm.analyse.split",
      "gist": "Een pareto bouw je uit het dataplan: categorieën vastleggen, tellen, sorteren, optellen, daarna uitsplitsen naar de factoren uit Measure.",
      "title": "Een pareto maken en uitsplitsen",
      "pre": [
        {
          "q": "Je hebt een spreadsheet met 200 records van te late aanvragen en een kolom met de reden als vrije tekst. Je wilt een pareto maken. Wat doe je eerst?",
          "options": [
            "De records sorteren op reden en de langste groep als eerste staaf nemen",
            "Een lijst van categorieën vastleggen en elk record aan precies één categorie koppelen",
            "De opgetelde percentages berekenen op de vrije tekst",
            "De records per regio uitsplitsen om te zien welke regio het slechtst scoort, voordat je de categorieën vastlegt"
          ],
          "answer": "Een lijst van categorieën vastleggen en elk record aan precies één categorie koppelen",
          "why": "Zonder vaste categorieën tel je losse zinnen. Eerst categorieën, dan tellen, sorteren en optellen; uitsplitsen komt daarna."
        }
      ],
      "parts": [
        {
          "id": "categories",
          "title": "Categorieën bepalen",
          "teach": [
            "Je hebt 200 records van te late aanvragen en bij elk staat de reden in vrije tekst. Zo kun je nog niet tellen. Leg eerst de categorieën vast: elk record hoort bij precies één, ze overlappen niet en “overig” blijft klein. Pas dan tel je, met een turflijst (een lijst waarop je per categorie streepjes zet) of uit het systeem.",
            "Bij vrije tekst lees je eerst een steekproef van 30 records en bouw je de categorieën uit wat je ziet. Deel daarna in. Laat een tweede persoon tien records indelen om te controleren dat jullie het eens zijn. Zo kan iemand anders je pareto narekenen."
          ],
          "why": [
            "Wie tegelijk telt en categorieën bedenkt, telt hetzelfde record soms onder twee namen. Eerst vaste categorieën zorgen dat elk record één keer meetelt.",
            "Een indeling die maar één persoon begrijpt, geeft bij een ander een ander resultaat. Een tweede indeler laat zien of de categorieën echt duidelijk zijn."
          ],
          "simpler": [
            "Denk aan een kast waarin je sokken, shirts en broeken sorteert. Je bepaalt eerst de laden en legt dan alles in één lade. Zonder vaste laden ligt een sok soms bij de shirts en soms bij de broeken, en klopt je telling niet.",
            "Denk aan twee juryleden die dezelfde oefeningen beoordelen. Geven ze bijna dezelfde cijfers, dan is de beoordelingslijst duidelijk. Lopen de cijfers uiteen, dan moet de lijst scherper."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "build",
          "title": "Tellen, sorteren, optellen",
          "teach": [
            "Sorteer van groot naar klein, met “overig” altijd laatst, ook als de telling groter is dan die van een kleine categorie. Overig is geen oorzaak maar een restgroep. Midden tussen de staven zou ze op één echte oorzaak lijken.",
            "Bereken per staaf het cumulatief percentage, dus het opgetelde: 68 van 200 is 34%, met 54 erbij is dat 122 of 61%, met 30 erbij 152 of 76%. Kies de vitale weinigen waar de lijn afbuigt, rond 70 tot 80%, en zeg erbij waarom je daar stopt."
          ],
          "why": [
            "Een restgroep die tussen de oorzaken staat, trekt de aandacht en wordt als oorzaak gelezen. Achteraan blijft duidelijk dat het een verzameling is.",
            "Je deelt door het totaal, zodat elk percentage zegt hoeveel van het hele probleem de staven tot dan toe dekken. Waar de lijn afbuigt, voegt een staaf weinig meer toe."
          ],
          "simpler": [
            "Denk aan een bak met losse spullen aan het eind van een opruimdag. Die bak zet je niet tussen de nette dozen met een duidelijk etiket, want dan lijkt hij er een van de soort. Hij staat achteraan, als bak met de rest.",
            "Denk aan de tussenstand van een bekerrace. Na de eerste rondes zijn al veel deelnemers gepasseerd, daarna druppelen er steeds minder binnen. Waar de stand afvlakt, kies je je grens."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "stratify",
          "title": "Uitsplitsen",
          "teach": [
            "Daarna splits je uit. Stratificeren is de gegevens opdelen naar een factor, om te zien of het probleem zich ophoopt in één groep. Gebruik de factoren die je in Measure verzamelde: dienst, regio, aanvraagtype, kanaal. Van de 68 onvolledige aanvragen komen er 50 (74%) via papier of e-mail, terwijl dat kanaal 40% van alle aanvragen is. Dat is een ophoping.",
            "Een ophoping is een aanwijzing, geen bewijs: ze wijst waar je verder zoekt. Staan de factoren niet in het dataplan van Measure, dan kun je niet uitsplitsen. Zijn er te weinig records per groep, dan zegt een uitsplitsing niets. Zet bij een grafiek altijd de bron en de periode: zonder die twee is hij niet na te lopen."
          ],
          "why": [
            "Draagt één groep veel meer bij dan haar aandeel in het werk, dan werkt daar iets anders dan elders. In dat verschil kan een oorzaak zitten.",
            "Een klein aantal records kan door toeval een ophoping tonen. En een grafiek zonder bron of periode kun je niet controleren of herhalen."
          ],
          "simpler": [
            "Denk aan een school waar veel kinderen te laat komen. Splits je de lijst naar buurt en blijkt dat de meeste uit één dorp komen, dan weet je waar je moet kijken, bijvoorbeeld bij de bus. Dat is nog geen bewijs, wel een spoor.",
            "Denk aan een weerbericht zonder datum of plek. Je kunt het niet nalopen en dus ook niet vertrouwen. Pas met bron en periode kan iemand anders controleren of het klopt."
          ],
          "pictures": [
            {
              "id": "pm.analyse.split.pareto",
              "alt": "Tabel van de pareto van 200 te late aanvragen: per reden het aantal en het opgetelde percentage, van 34% tot 100%."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Je bouwt de pareto uit het logboek van 200 te late aanvragen van familie A. Categorieën: onvolledige gegevens 68, ontwerpcapaciteit 54, vergunning gemeente 30, planning monteurs 22, offerte herzien 12, klant reageert traag 8, overig 6. Totaal 200.\n\nOpgeteld: 34%, 61%, 76%, 87%, 93%, 97%, 100%. De vitale weinigen zijn de eerste drie, 76%. Je splitst de grootste staaf op kanaal: 50 van de 68 onvolledige aanvragen komen via papier of e-mail, 74% terwijl dat kanaal 40% van de aanvragen is. Je noteert de bron (planningslogboek) en de periode (zes maanden)."
          },
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We hebben de cijfers al, het scheelt gewoon een paar procent per regio.”",
      "recall": [
        {
          "q": "Een team telde 120 geretourneerde offertes: verkeerd tarief 42, ontbrekende locatiegegevens 30, verkeerde klantgegevens 24, korting niet goedgekeurd 12, sjabloon 8, overig 4. Welk opgeteld percentage hebben de eerste drie samen?",
          "number": 80,
          "tolerance": 0.5,
          "unit": "%",
          "why": "42 + 30 + 24 = 96 en 96 ÷ 120 = 0,80, dus 80%. Eerst optellen, dan delen door het totaal van 120.",
          "hint": "Tel de eerste drie op en deel door 120."
        },
        {
          "q": "Van de 30 offertes met ontbrekende locatiegegevens komen er 24 uit regio Noord, dat 25% van alle aanvragen levert. Wat lees je daaruit?",
          "options": [
            "Dat regio Noord de oorzaak is en dat de medewerkers daar extra training nodig hebben",
            "Dat de uitsplitsing te klein is om iets over te zeggen, want 24 is een klein aantal",
            "Een ophoping: 80% komt uit een regio met 25% van het volume, dus kijk wat Noord anders doet",
            "Dat de pareto fout is, want een regio met 25% van het volume kan geen 80% veroorzaken, dus de data moeten opnieuw"
          ],
          "answer": "Een ophoping: 80% komt uit een regio met 25% van het volume, dus kijk wat Noord anders doet",
          "why": "24 van 30 is 80%, bij 25% van het volume: een duidelijke ophoping. Het is een aanwijzing voor waar je zoekt, geen bewijs van een oorzaak of een training; 24 records is genoeg voor zo’n verschil."
        },
        {
          "q": "Waarom zet je de categorie “overig” in een pareto altijd als laatste staaf, ook als haar telling groter is dan die van een kleine categorie?",
          "options": [
            "Omdat de opgetelde percentages anders niet op 100% uitkomen",
            "Omdat het een verzameling kleine gevallen is; midden tussen de staven zou ze één echte oorzaak lijken",
            "Omdat overig geen records bevat die de moeite waard zijn om te tellen",
            "Omdat de grafiek van links naar rechts van belangrijk naar onbelangrijk moet lopen, en dat geldt ook voor overig"
          ],
          "answer": "Omdat het een verzameling kleine gevallen is; midden tussen de staven zou ze één echte oorzaak lijken",
          "why": "“Overig” is geen oorzaak maar een restgroep. Op de laatste plek wekt ze geen schijn van één oorzaak. De percentages kloppen ook als ze elders staat, en onbelangrijk is ze niet per se: ze moet klein blijven."
        },
        {
          "q": "Je hebt vrije tekst als reden bij 200 records en nog geen categorieën. Wat is de verstandigste volgorde?",
          "options": [
            "Tellen, categorieën bedenken, sorteren en dan een tweede persoon laten controleren, en dan de percentages optellen",
            "Het aan de meest ervaren planner laten indelen, want die kent het werk",
            "De woorden tellen die het vaakst voorkomen en een staaf per woord maken",
            "Categorieën uit een steekproef opbouwen, indelen, tien laten controleren, dan tellen en optellen"
          ],
          "answer": "Categorieën uit een steekproef opbouwen, indelen, tien laten controleren, dan tellen en optellen",
          "why": "Categorieën uit de data, indelen en een controle door een tweede persoon geven een pareto die anderen kunnen nalopen. Woorden tellen of één ervaren planner laten oordelen is niet reproduceerbaar."
        }
      ],
      "practice": [
        {
          "q": "Je bouwt een pareto uit 200 records met vrije tekst als reden. Wat doe je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een steekproef lezen en daaruit de categorieën bouwen",
            "“Overig” als grootste staaf vooraan zetten",
            "Een tweede persoon tien records laten indelen om te controleren",
            "De bron en de periode bij de grafiek zetten",
            "De woorden tellen die het vaakst voorkomen en per woord een staaf maken"
          ],
          "answers": [
            "Een steekproef lezen en daaruit de categorieën bouwen",
            "Een tweede persoon tien records laten indelen om te controleren",
            "De bron en de periode bij de grafiek zetten"
          ],
          "why": "Een steekproef, een controle door een tweede persoon en de bron met periode maken de pareto narekenbaar. Overig hoort achteraan, en woorden tellen geeft geen categorieën."
        },
        {
          "q": "Een collega zegt woorden uit dit onderwerp die je niet kent. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Uitsplitsen",
              "De gegevens opdelen naar een factor, zoals kanaal of regio"
            ],
            [
              "Turflijst",
              "Een lijst waarop je per categorie streepjes zet"
            ],
            [
              "Cumulatief percentage",
              "Het opgetelde aandeel van het totaal tot en met die staaf"
            ],
            [
              "Ophoping",
              "Een groep die veel meer bijdraagt dan haar aandeel"
            ]
          ],
          "why": "Uitsplitsen is opdelen naar een factor, en een ophoping is wat je daarbij ziet. Een turflijst is het tellen met streepjes, en het cumulatieve percentage is de opgetelde lijn."
        }
      ],
      "situation": {
        "scene": "Je laat de pareto van 200 records zien. De ontwerpmanager zegt: “Dit is gebaseerd op het logboek van de planners, en die schrijven op wat hen uitkomt. Ik vertrouw het niet.”",
        "ask": "Wat zeg je?",
        "model": "“Terecht dat u het vraagt. Ik laat de bron en de categorieën zien, en een tweede persoon heeft tien records los ingedeeld: acht keer dezelfde uitkomst. Wilt u zelf vijf records nakijken? Als het logboek een fout heeft, tel ik opnieuw voordat we iets besluiten.”",
        "rubric": [
          "Neemt de twijfel serieus",
          "Laat bron en een controle zien",
          "Biedt aan opnieuw te tellen bij een fout"
        ],
        "pushback": {
          "lines": [
            "“Acht van tien is toch niet goed genoeg? Twee verschillen is veel.”",
            "“Ik wil de uitsplitsing per planner zien, dan zien we wie slordig is.”"
          ],
          "model": "“Eens: acht van tien is net genoeg, dus ik maak de twee verschillende categorieën scherper en laat een derde nakijken. Per planner splits ik niet: het gaat om het proces, en de gegevens zijn per team en kanaal.”",
          "rubric": [
            "Erkent dat acht van tien krap is",
            "Verbetert de definities, niet de aantallen",
            "Weigert uitsplitsing naar persoon, met reden"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een pareto bouwt uit 200 records en waarom je daarna uitsplitst.",
      "terms": [
        {
          "term": "Uitsplitsen",
          "def": "De gegevens opdelen naar een factor, zoals regio of kanaal, om te zien of het probleem zich in één groep ophoopt."
        },
        {
          "term": "Turflijst",
          "def": "Een eenvoudig formulier waarop je per categorie een streepje zet, zodat de telling meteen klaar is."
        },
        {
          "term": "Cumulatief percentage",
          "def": "Het aandeel van het totaal dat de staven tot en met de huidige staaf samen hebben."
        }
      ]
    },
    {
      "id": "pm.analyse.weighted",
      "gist": "Een pareto op dagen kan de volgorde van een pareto op aantal omdraaien; tweede niveau, grote overig-staaf en vlak diagram vragen een ander plan.",
      "title": "Pareto op wat telt",
      "pre": [
        {
          "q": "Een pareto op aantal zet “onvolledige gegevens” bovenaan van de te late aanvragen. De sponsor vindt de verloren dagen belangrijker dan het aantal. Wat is de verstandigste reactie?",
          "options": [
            "Een tweede pareto maken waarin je elke staaf weegt met de gemiddelde verloren dagen",
            "De staaf van onvolledige gegevens aanpakken, want die is het grootst",
            "De pareto laten zoals hij is, want aantallen zijn objectief en dagen een schatting van de planner",
            "Alle staven samenvoegen tot één staaf, zodat het over het totaal gaat"
          ],
          "answer": "Een tweede pareto maken waarin je elke staaf weegt met de gemiddelde verloren dagen",
          "why": "Aantal, kosten en tijd beantwoorden verschillende vragen. Weeg met de eenheid die de sponsor telt. Het eerste pareto laten staan negeert de vraag en samenvoegen levert geen keuze."
        }
      ],
      "parts": [
        {
          "id": "unit",
          "title": "Aantal, kosten of tijd",
          "teach": [
            "Een pareto op aantal toont wat het vaakst misgaat. Een pareto op kosten of verloren dagen toont wat het meest kost. Dat zijn twee verschillende vragen, en ze kunnen een andere volgorde geven. Kies de eenheid die het doel uit Define telt: wil de sponsor een kortere doorlooptijd, dan tellen dagen.",
            "Ligt de grootste staaf op dagen buiten je scope, bijvoorbeeld bij een vergunning van de gemeente, dan pak je die niet aan. Je kiest de grootste staaf binnen je scope en je plant rond de rest. Zo blijft je advies uitvoerbaar."
          ],
          "why": [
            "Een zeldzame, dure oorzaak kan meer verlies geven dan een vaak voorkomende, goedkope. Daarom hangt de volgorde af van wat je meet.",
            "Een project kan alleen veranderen wat binnen zijn bereik ligt. Een advies voor iets buiten je scope blijft op papier staan."
          ],
          "simpler": [
            "Denk aan een lijst van redenen waarom je te laat komt. Op aantal staat de lekke fietsband bovenaan, maar dat kost telkens maar een paar minuten. Eén keer de trein missen kost een uur. Wat je telt, bepaalt waar je het eerst aan werkt.",
            "Denk aan een fietser die een kortere route zoekt. De grootste omweg zit bij een afgesloten brug. Die kan hij niet veranderen, dus kiest hij het grootste stuk waar hij wél iets aan kan doen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "weigh",
          "title": "Een gewogen pareto",
          "teach": [
            "Een gewogen pareto vermenigvuldigt het aantal met het gemiddelde gewicht per geval, in dagen of euro’s. Onvolledige gegevens: 68 aanvragen × 2 dagen = 136 dagen. Doe dat per staaf, tel de dagen op en sorteer opnieuw. Voor de 200 aanvragen komt het totaal op 924 verloren dagen.",
            "Op dagen verschuift de volgorde: de vergunning staat bovenaan (39%), dan ontwerp (68% opgeteld), dan onvolledig (83%). Gemiddelden komen uit een steekproef. Zeg dat erbij, anders klinkt een schatting als een meting."
          ],
          "why": [
            "Een staaf met weinig zware gevallen levert na vermenigvuldigen met het gewicht evenveel op als een staaf met veel lichte. Daardoor kan de volgorde omdraaien.",
            "Een gemiddelde uit een steekproef kan afwijken van het gemiddelde van alle gevallen. Wie dat verzwijgt, laat het getal zekerder lijken dan het is."
          ],
          "simpler": [
            "Denk aan een kassabon. Veel kleine artikelen tellen op tot een bedrag, maar één dure fles kan evenveel kosten. Pas als je aantal maal prijs rekent, zie je wat het zwaarst weegt.",
            "Denk aan een weerbericht dat zegt dat het gemiddeld zeventien graden wordt, op grond van een paar metingen. Het blijft een schatting. Een eerlijk bericht zegt erbij op hoeveel metingen het steunt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "second",
          "title": "Binnen een staaf kijken",
          "teach": [
            "Kijk binnen de bovenste staaf: een tweede niveau. Van de 68 onvolledige aanvragen mist 29 de kabeltekening, 17 de identiteitsgegevens, 12 de foto van de meterkast en 10 iets anders. Een tekening in het formulier verplicht maken pakt 43% van die staaf aan. Zo kom je van “onvolledig” naar iets wat je kunt veranderen.",
            "Let op twee valkuilen. Is de “overig”-staaf groter dan 10%, dan verbergt hij categorieën: lees de records, benoem wat terugkomt en tel opnieuw. Veranderen categorieën halverwege, bijvoorbeeld door een nieuw formulier, markeer dan de datum en tel de twee perioden apart."
          ],
          "why": [
            "“Onvolledig” zegt dat er iets mist, niet wat. Pas als je weet welk stuk mist, kun je het formulier daarop aanpassen.",
            "Een grote restgroep betekent dat de indeling te grof is. En twee perioden met verschillende categorieën mag je niet optellen, want ze tellen niet hetzelfde."
          ],
          "simpler": [
            "Denk aan een arts die hoort: “De patiënt is ziek.” Dat is te algemeen om iets mee te doen. Pas als hij weet of het om koorts, hoest of buikpijn gaat, kan hij een behandeling kiezen.",
            "Denk aan een overzicht van uitgaven waarvan een derde onder “diversen” valt. Je kunt dan niet zien waar het geld heen gaat. Pas als je de diversen uitsplitst, zie je het grootste lek."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "flat",
          "title": "Een vlak diagram",
          "teach": [
            "Soms heeft een pareto geen knik. Zeven staven van 11 tot 17% is een vlak diagram: er zijn geen vitale weinigen. Geen oorzaak springt eruit, dus één of twee staven aanpakken haalt maar een klein deel van het probleem weg.",
            "Splits het probleem dan naar waar, wanneer en wie: op welke locatie, in welke periode en bij welke groep komt het wel voor en bij welke niet? Of kijk naar het proces als geheel. Meer records verzamelen maakt een vlak diagram niet anders."
          ],
          "why": [
            "Als het verlies gelijk over veel oorzaken is verdeeld, haal je met één oorzaak weinig weg. Dan zit het probleem in iets wat ze delen.",
            "Meer records geven een scherper beeld van dezelfde verdeling, maar veranderen die niet. Een vlakke verdeling blijft vlak."
          ],
          "simpler": [
            "Denk aan een lekke emmer met zeven kleine gaatjes, allemaal even groot. Eén gaatje dichten helpt nauwelijks. Dan is de emmer zelf het probleem, niet één gaatje.",
            "Denk aan een klas waar niemand opvallend slecht scoort, maar iedereen een beetje te laag. Een extra uur voor één leerling lost niets op. Dan moet je naar de les zelf kijken."
          ],
          "example": {
            "kind": "faded",
            "text": "De planners tellen de 200 te late aanvragen op aantal: onvolledige gegevens 68 (34%), ontwerpcapaciteit 54, vergunning 30, planning 22, herziene offerte 12, klant traag 8, overig 6. De gemiddelde vertraging per geval is 2, 5, 12, 4, 3, 2 en 3 dagen. De sponsor wil de doorlooptijd verkorten. Je scope is het aanvraagproces van de eenheid; de vergunning is van de gemeente.",
            "ask": "Welk pareto laat je de sponsor zien, en wat doe je met de bovenste staaf?",
            "reveal": "Je toont beide, want de sponsor wil de doorlooptijd korter: op dagen verloren (totaal 924) staat de vergunning bovenaan met 360 (39%), ontwerp 270 (29%, opgeteld 68%), onvolledig 136 (15%, opgeteld 83%). Op aantal staat onvolledig bovenaan. De vergunning is niet van jou; binnen je scope is ontwerpcapaciteit de grootste staaf op dagen, onvolledig de grootste op aantal en de goedkoopste om aan te pakken.\n\nJe splitst de staaf met 68 onvolledige aanvragen op wat ontbreekt: kabeltekening 29, identiteitsgegevens 17, foto meterkast 12 en overig 10. Een verplichte tekening in het formulier pakt 29 van de 68 aan (43%). Eerlijk erbij: dagen zijn gemiddelden uit een steekproef van 20 aanvragen."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het grootste staafje is het grootste probleem. Pak dat aan.”",
      "recall": [
        {
          "q": "De sponsor wil de doorlooptijd van familie A verkorten. Een pareto op aantal zet onvolledige gegevens bovenaan, een op verloren dagen de vergunning van de gemeente. Je scope is het aanvraagproces. Wat is de beste keuze?",
          "kind": "best",
          "options": [
            "De pareto op aantal gebruiken en onvolledige gegevens aanpakken, want die ligt binnen je scope en daar ben jij verantwoordelijk voor",
            "Beide pareto’s samenvoegen tot één lijst en de sponsor laten kiezen welke staven hij wil",
            "De pareto op dagen gebruiken en binnen je scope de grootste staaf op dagen kiezen, met de vergunning als plan eromheen",
            "De vergunning als eerste aanpakken, want die kost de meeste dagen"
          ],
          "answer": "De pareto op dagen gebruiken en binnen je scope de grootste staaf op dagen kiezen, met de vergunning als plan eromheen",
          "close": "De pareto op aantal gebruiken en onvolledige gegevens aanpakken, want die ligt binnen je scope en daar ben jij verantwoordelijk voor",
          "why": "De sponsor telt doorlooptijd, dus dagen; binnen je scope ontwerpcapaciteit, met een plan rond de vergunning. Op aantal is het naaste alternatief en wint als het doel het aantal klachten of herwerk telt."
        },
        {
          "q": "Ontwerpcapaciteit veroorzaakt 54 te late aanvragen met gemiddeld 5 dagen vertraging; het totaal is 924 verloren dagen. Welk percentage van de verloren dagen is dat?",
          "number": 29.2,
          "tolerance": 0.3,
          "unit": "%",
          "why": "54 × 5 = 270 dagen en 270 ÷ 924 = 0,292, dus 29,2%. Eerst vermenigvuldigen met de vertraging, dan delen door het totaal.",
          "hint": "Vermenigvuldig 54 met 5 en deel door 924."
        },
        {
          "q": "In een pareto is de “overig”-staaf 30%, groter dan de eerste benoemde staaf. Wat doe je?",
          "options": [
            "Laten staan: “overig” staat laatst en de eerste drie staven zijn helder",
            "Uit de pareto halen, want het is ruis",
            "Naar voren halen, zodat de sponsor de grootste staaf direct ziet",
            "De records van “overig” lezen, terugkerende redenen benoemen en opnieuw tellen"
          ],
          "answer": "De records van “overig” lezen, terugkerende redenen benoemen en opnieuw tellen",
          "why": "Een overig-staaf van 30% verbergt categorieën; lezen, benoemen en hertellen maakt het diagram bruikbaar. Laten staan laat 30% van het probleem onbenoemd, naar voren halen suggereert één oorzaak en weglaten vervalst de totalen."
        },
        {
          "q": "Zeven categorieën zijn 17%, 16%, 15%, 15%, 14%, 12% en 11% van de te late aanvragen. Wat doe je?",
          "options": [
            "De eerste twee staven nemen, want de grafiek sorteert ze naar links en samen geven ze 33%",
            "Splitsen naar waar, wanneer en wie of het hele proces bekijken, want niets springt eruit",
            "Meer records verzamelen tot een staaf eruit springt",
            "De drie kleinste samenvoegen tot een staaf van 37%"
          ],
          "answer": "Splitsen naar waar, wanneer en wie of het hele proces bekijken, want niets springt eruit",
          "why": "Een vlak diagram heeft geen vitale weinigen: splits anders of kijk naar het proces. De eerste twee nemen is toeval, meer records maken een echte vlakheid niet anders, en samenvoegen verzint een staaf."
        }
      ],
      "practice": [
        {
          "q": "Je maakt een gewogen pareto voor de sponsor. Welke uitspraken kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De volgorde van de staven blijft gelijk aan die op aantal",
            "De grootste staaf is automatisch het grootste probleem om aan te pakken",
            "Je vermenigvuldigt het aantal met het gemiddelde gewicht per geval",
            "Je kiest de eenheid die het doel uit Define telt",
            "Je zegt erbij dat gemiddelden uit een steekproef komen"
          ],
          "answers": [
            "Je vermenigvuldigt het aantal met het gemiddelde gewicht per geval",
            "Je kiest de eenheid die het doel uit Define telt",
            "Je zegt erbij dat gemiddelden uit een steekproef komen"
          ],
          "why": "Een gewogen pareto vermenigvuldigt aantal met gewicht, volgt het doel en noemt de steekproef. De volgorde kan omdraaien, en de grootste staaf kan buiten je scope liggen."
        },
        {
          "q": "Zet de stappen van een uitsplitsing binnen de grootste staaf op volgorde.",
          "kind": "order",
          "items": [
            "Neem de grootste staaf die binnen je scope ligt",
            "Splits hem op wat er ontbreekt of misgaat",
            "Zoek het grootste onderdeel in die splitsing",
            "Kies een maatregel die dat onderdeel aanpakt"
          ],
          "why": "Je begint bij de staaf binnen je scope, splitst hem op, ziet wat het grootste deel is en kiest dan pas een maatregel."
        }
      ],
      "situation": {
        "scene": "De ontwerpmanager ziet de pareto op dagen: ontwerpcapaciteit is de tweede staaf met 29%. Hij zegt: “Je hebt de eenheid gekozen waarin mijn team slecht scoort. Op aantal sta ik op twee.”",
        "ask": "Wat zeg je?",
        "model": "“Ik laat beide zien, naast elkaar. De sponsor wil de doorlooptijd korter, dus dagen: dat is de reden voor de keuze, niet uw team. Op aantal staat onvolledig eerst, en dat ligt bij binnenkomst. Als u een andere weging beter vindt, laat ik die zien.”",
        "rubric": [
          "Laat beide pareto’s zien",
          "Geeft de reden voor de eenheid, uit het doel",
          "Staat open voor een andere weging"
        ],
        "pushback": {
          "lines": [
            "“De dagen zijn gemiddelden. Een gemiddelde van vijf voor ontwerp is te hoog.”",
            "“Dit maakt mijn team het probleem. Het ligt aan de aanvragen.”"
          ],
          "model": "“Dat kan: het gemiddelde komt uit 20 aanvragen. Laten we er samen tien tijdig natrekken; geeft dat 4 dagen, dan zakt de staaf naar ongeveer 25%. Het is niet uw team maar de wachtrij, en die wordt groter door onvolledige aanvragen.”",
          "rubric": [
            "Bevestigt dat het een steekproef is",
            "Stelt samen natrekken voor met een getal",
            "Scheidt team van wachtrij"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom een pareto op aantal en een op verloren dagen een andere staaf bovenaan kunnen zetten.",
      "terms": [
        {
          "term": "Gewogen pareto",
          "def": "Een pareto waarin elke staaf het aantal maal het gemiddelde gewicht per geval is, zoals dagen of euro’s."
        },
        {
          "term": "Tweede niveau",
          "def": "Een pareto binnen de bovenste staaf, om te zien welk deel van de categorie je kunt veranderen."
        },
        {
          "term": "Vlak diagram",
          "def": "Een pareto zonder duidelijke knik, waarin geen categorie eruit springt."
        }
      ]
    },
    {
      "id": "pm.analyse.rescope",
      "gist": "De pareto is een reden om de scope te versmallen bij de fasepoort; een vlak diagram wijst op het systeem en vraagt herontwerp.",
      "title": "Wat de pareto met je scope doet",
      "pre": [
        {
          "q": "Bij de fasepoort van Analyse laat de pareto zien dat twee van de zeven categorieën 61% van de te late aanvragen veroorzaken. De sponsor wil de scope van het project ongewijzigd houden “voor de zekerheid”. Wat is het grootste risico daarvan?",
          "options": [
            "De vergunning van de gemeente valt buiten de scope en komt dus niet in het rapport",
            "De sponsor zal later minder tevreden zijn omdat het project meer kost dan gepland",
            "De inzet verspreidt zich over categorieën die samen 39% zijn, en de twee grootste krijgen te weinig",
            "De pareto verliest zijn betekenis, omdat een brede scope nieuwe categorieën toevoegt"
          ],
          "answer": "De inzet verspreidt zich over categorieën die samen 39% zijn, en de twee grootste krijgen te weinig",
          "why": "De pareto zegt waar het verlies zit; een brede scope verdeelt de inzet over de rest. Kosten, de vergunning en nieuwe categorieën zijn bijzaken bij deze vraag."
        }
      ],
      "parts": [
        {
          "id": "narrow",
          "title": "Versmallen bij de fasepoort",
          "teach": [
            "Aan het eind van Analyse blijkt vaak dat de scope uit Define breder was dan het verlies. In ons voorbeeld dragen twee van de zeven categorieën samen 61% van de te late aanvragen. Dat is een reden om te versmallen: de inzet gaat naar de categorieën die het meeste van het probleem dragen.",
            "Dat gaat via de sponsor, bij de fasepoort, als bewuste herscoping: de scope opnieuw bepalen, met doel en plan op papier aangepast. Leg de directie uit wat die 61% betekent. Vraag de sponsor waarom hij de brede scope wilde. Soms is er een reden, zoals een toezegging aan de directie, en die neem je in het plan op."
          ],
          "why": [
            "Inzet is beperkt. Verdeel je haar over alle categorieën, dan krijgen de twee grote staven maar een deel, terwijl ze samen het meeste van het probleem dragen.",
            "Een scope die stilzwijgend verandert, ontneemt de sponsor de keuze en geeft de directie later een verrassing. Op papier met de sponsor blijft iedereen op één lijn."
          ],
          "simpler": [
            "Denk aan een tuinman met één middag en een tuin vol onkruid. Drie hoeken zijn de helft van het probleem. Spreidt hij zijn tijd over de hele tuin, dan blijven de ergste hoeken half onaangeroerd.",
            "Denk aan een verhuizer die een kleinere ruimte afspreekt, maar dat niet aan de klant meldt. Dan staat de klant straks met een halve verhuizing. Samen aanpassen op papier voorkomt dat."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "goal",
          "title": "Het doel naast de pareto",
          "teach": [
            "Toets het doel aan de pareto. Het doel was van 33% naar 15% te late aanvragen, bij 600 aanvragen per half jaar: van 200 naar 90 te late. Er moeten dus 110 van de 200 verdwijnen. De twee grootste categorieën hebben samen 122. De twee oplossingen moeten dus samen 110 van de 122 wegnemen, ongeveer 90%.",
            "Zeg dat hardop bij de fasepoort. Óf het doel is in gevaar, óf de scope groeit, óf het doel verschuift. Bij een doel van 20% te late aanvragen (120) gaat het om 80 van de 200, dus ongeveer 66% van die twee."
          ],
          "why": [
            "Het doel is een getal dat je moet halen. De pareto laat zien hoeveel je maximaal kunt halen in de gekozen staven. Past dat niet, dan klopt het plan niet.",
            "Een sponsor die onderweg ontdekt dat het doel niet haalbaar is, verliest vertrouwen. Een eerlijk gesprek vooraf kost minder."
          ],
          "simpler": [
            "Denk aan een spaardoel voor een vakantie. Je rekent uit wat je per maand moet sparen en kijkt of dat kan met wat er op je rekening binnenkomt. Past het niet, dan verleng je de tijd of pas je het doel aan.",
            "Denk aan een kok die voor veel gasten moet koken en ziet dat de oven maar plaats heeft voor een deel. Hij zegt het vooraf: kleinere menukaart, meer tijd of een tweede oven. Pas op de avond zelf is te laat."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "people",
          "title": "Politiek en namen",
          "teach": [
            "Wie bovenaan een staaf staat, voelt zich aangewezen. Noem de categorie daarom een stap in het proces (“wachten op ontwerpcapaciteit”), niet een afdeling (“ontwerp”). De staaf verwijst dan naar de stroom, niet naar de mensen die daar werken.",
            "Laat de getallen eerst zien aan wie ze raken, onder vier ogen, en vraag hen mee te denken over de oplossing. Leest iemand pas in de presentatie dat zijn afdeling bovenaan staat, dan gaat hij zich verdedigen in plaats van meedenken."
          ],
          "why": [
            "Een afdelingsnaam wijst naar mensen, een stapnaam wijst naar het proces. Wie zich aangesproken voelt, gaat zichzelf verdedigen.",
            "Wie het vooraf onder vier ogen hoort, heeft tijd om te reageren zonder publiek. Zo wordt hij een bondgenoot in plaats van een tegenstander."
          ],
          "simpler": [
            "Denk aan een rapport over een file bij de tunnel. “De tunnel is te smal” maakt niemand boos. “De tunnelbeheerder doet het slecht” wel. Noem je het ding, dan werken mensen mee, noem je de persoon, dan verdedigt die zich.",
            "Denk aan een ouder die ziet dat een kind slecht scoort. Zegt hij dat eerst onder vier ogen, dan kan het kind reageren. Staat het cijfer hardop in de klas, dan voelt het zich betrapt."
          ],
          "example": {
            "kind": "faded",
            "text": "De projectopdracht: de te late aanvragen van familie A van 33% naar 15%. Bij 600 aanvragen per half jaar zijn dat 200 te late nu. Na Analyse: onvolledige gegevens 68 en ontwerpcapaciteit 54, samen 122; vergunning 30, planning 22, de rest 26. De sponsor wil de scope houden. De ontwerpmanager zegt: “Waarom sta ik bij de bovenste twee? We zijn de enige afdeling die altijd op tijd is.”",
            "ask": "Wat stel je bij de fasepoort voor, en hoe ga je met de ontwerpmanager om?",
            "reveal": "Je stelt voor de scope te versmallen tot de twee categorieën die 122 van de 200 dragen (61%). Het doel van 15% betekent 90 te late, dus 110 minder; de twee oplossingen moeten 110 van de 122 wegnemen, 90%. Dat is krap. Je legt de keuze neer: doel houden met kans op missen, het doel verschuiven naar 20% (80 minder, 66% van de twee) of de scope vergroten.\n\nMet de ontwerpmanager praat je eerst, onder vier ogen, en je noemt de staaf “wachten op ontwerpcapaciteit”: een stap in de stroom, die ontstaat uit onvolledige aanvragen en vaste weken. Zijn team presteert; de wachtrij niet. Je vraagt hem mee te denken over de oplossing."
          },
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flat",
          "title": "Een vlak diagram betekent systeem",
          "teach": [
            "Een pareto zonder vitale weinigen, zeven staven van 10 tot 18%, wijst op het systeem: het proces als geheel, niet op een fout op één plek. Het antwoord is dan een herontwerp van de stroom, geen zeven reparaties. Een verbetering die aan zeven kleine staven trekt, kost veel en levert weinig.",
            "Zeg dat bij de fasepoort en laat de sponsor kiezen: herontwerp, een kleiner doel of stoppen. Terug naar Measure is meestal niet nodig: de data zijn goed, ze wijzen alleen een andere kant op dan de sponsor hoopte."
          ],
          "why": [
            "Zonder een grote staaf is er geen plek waar een reparatie veel wegneemt. Het verlies komt uit de manier waarop de stappen samenwerken, en die verander je door de stroom te herontwerpen.",
            "Een eerlijke keuze voor de sponsor voorkomt dat het project geld besteedt aan zeven reparaties die samen nauwelijks het doel halen."
          ],
          "simpler": [
            "Denk aan een tuinslang die op zeven plekken een beetje lekt. Zeven keer plakken kost veel tijd en het meeste water lekt nog steeds. Een nieuwe slang is dan slimmer.",
            "Denk aan een team dat elke week een kleine vertraging ervaart, steeds op een andere plek. Dan is er geen schuldige, maar werkt het hele schema niet. Je moet het schema zelf herzien."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laat de scope zoals hij is. Als we later iets nieuws vinden, hebben we het gedekt.”",
      "recall": [
        {
          "q": "Na Analyse dragen twee categorieën 122 van de 200 te late aanvragen. De sponsor wil de brede scope houden uit angst voor kritiek van de directie. Wat is de beste reactie?",
          "kind": "best",
          "options": [
            "Vragen om de scope te versmallen, met een eerlijke uitleg aan de directie wat 61% van het probleem betekent",
            "De brede scope houden en de twee categorieën als prioriteit in het plan zetten, zodat niemand iets verliest",
            "De scope stilzwijgend versmallen en pas bij de eindrapportage melden",
            "Een tweede project starten voor de andere vijf categorieën, zodat de brede scope blijft"
          ],
          "answer": "Vragen om de scope te versmallen, met een eerlijke uitleg aan de directie wat 61% van het probleem betekent",
          "close": "De brede scope houden en de twee categorieën als prioriteit in het plan zetten, zodat niemand iets verliest",
          "why": "Versmallen met uitleg aan de directie is eerlijk en geeft de twee categorieën de inzet. Brede scope met prioriteit is het naaste alternatief en wint als de directie de brede scope als eis heeft en de inzet toch wordt gesplitst."
        },
        {
          "q": "Het doel is van 33% naar 15% te late aanvragen, bij 600 aanvragen per half jaar. Nu zijn er 200 te laat. Hoeveel te late aanvragen moeten verdwijnen?",
          "number": 110,
          "tolerance": 1,
          "unit": "",
          "why": "15% van 600 is 90, dus 200 − 90 = 110. Dat is 55% van de huidige te late aanvragen.",
          "hint": "Bereken 15% van 600 en trek af van 200."
        },
        {
          "q": "Een pareto toont zeven staven van 10 tot 18% en geen knik. De sponsor vraagt een verbeterplan per staaf. Wat zeg je?",
          "options": [
            "Dat doen we, maar de grootste drie krijgen meer tijd",
            "Dat het probleem in de stroom zit: herontwerp, een kleiner doel of stoppen",
            "Dat de pareto niet werkt en dat we terug moeten naar Measure",
            "Dat het plan per staaf kan, maar dat het doel dan lager wordt en de sponsor teleurgesteld is"
          ],
          "answer": "Dat het probleem in de stroom zit: herontwerp, een kleiner doel of stoppen",
          "why": "Zonder vitale weinigen helpt trekken aan afzonderlijke staven weinig; het systeem moet anders. Terug naar Measure is overdreven en een plan per staaf, met een lager doel, is nog steeds zeven reparaties."
        },
        {
          "q": "Een van de twee grootste staven is “ontwerp”, met 27%. De ontwerpmanager is bij de presentatie aanwezig. Hoe noem je de staaf het best?",
          "options": [
            "“Wachten op ontwerpcapaciteit”, een stap in de stroom, nadat je het hem onder vier ogen liet zien",
            "“Ontwerp”, want zo staat het in het logboek en wijzigen van de naam lijkt op het verbloemen van de cijfers",
            "“Overig”, zodat niemand zich aangewezen voelt",
            "“Ontwerp, onderbezet”, zodat de oorzaak direct duidelijk is"
          ],
          "answer": "“Wachten op ontwerpcapaciteit”, een stap in de stroom, nadat je het hem onder vier ogen liet zien",
          "why": "Een stap in de stroom noemen en eerst onder vier ogen tonen respecteert de manager en blijft eerlijk. “Overig” vervalst de pareto, “onderbezet” is een aanname over de oorzaak en “ontwerp” wijst de afdeling aan."
        }
      ],
      "practice": [
        {
          "q": "Twee staven van de pareto dragen 61% van het probleem, en de sponsor wil de scope houden. Wat kun je bij de fasepoort voorleggen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De scope versmallen tot die twee staven",
            "Het doel houden en eerlijk noemen dat het kan missen",
            "De scope stilzwijgend versmallen en het later melden",
            "Het doel verschuiven naar een haalbaar getal",
            "De scope vergroten, zodat meer categorieën meedoen"
          ],
          "answers": [
            "De scope versmallen tot die twee staven",
            "Het doel houden en eerlijk noemen dat het kan missen",
            "Het doel verschuiven naar een haalbaar getal",
            "De scope vergroten, zodat meer categorieën meedoen"
          ],
          "why": "De sponsor kiest uit versmallen, het doel houden met een risico, het doel verschuiven of de scope vergroten. Stilzwijgend versmallen ontneemt hem die keuze."
        },
        {
          "q": "Je gebruikt woorden uit dit onderwerp met een nieuwe collega. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Herscoping",
              "Scope, doel en plan bewust op papier aanpassen, via de sponsor"
            ],
            [
              "Vitale weinigen",
              "De paar staven die het meeste van het probleem dragen"
            ],
            [
              "Vlak diagram",
              "Geen knik: het probleem zit in het proces als geheel"
            ],
            [
              "Een staaf als stap noemen",
              "“Wachten op ontwerpcapaciteit” in plaats van “ontwerp”"
            ]
          ],
          "why": "Herscoping is het bewust aanpassen van de scope, en vitale weinigen zijn de grote staven. Een vlak diagram wijst op het systeem, en een stapnaam verwijst naar de stroom en niet naar mensen."
        }
      ],
      "situation": {
        "scene": "De fasepoort van Analyse is morgen. De sponsor zegt: “Laat de scope staan, de directie wil geen kleiner project. En laat ‘ontwerp’ er niet uitspringen: de ontwerpmanager zit in de stuurgroep.”",
        "ask": "Wat zeg je?",
        "model": "“Ik laat de pareto zoals hij is, anders tekent de stuurgroep voor een beeld dat niet klopt. De staaf noem ik ‘wachten op ontwerpcapaciteit’ en de manager zie ik vanmiddag eerst. Voor de scope leg ik drie keuzes voor met de kosten, zodat de directie ziet dat versmallen het doel haalbaar houdt.”",
        "rubric": [
          "Weigt de pareto aan te passen, met reden",
          "Noemt de staaf als stap en laat hem eerst de manager zien",
          "Legt drie scope-keuzes met kosten voor"
        ],
        "pushback": {
          "lines": [
            "“Dan is mijn eigen projectopdracht dus fout. Dat moet de directie niet horen.”",
            "“Je maakt het project kleiner en mijn rol ook.”"
          ],
          "model": "“De opdracht was goed met wat we toen wisten; nu weten we meer, en dat is het doel van Analyse. Uw rol wordt niet kleiner: u beslist over een scherper project dat zijn doel kan halen. Ik help u het woord voor de directie vinden.”",
          "rubric": [
            "Plaatst de opdracht in wat toen bekend was",
            "Herformuleert de rol van de sponsor positief",
            "Biedt hulp bij de boodschap"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom een pareto bij de fasepoort een reden is om de scope te versmallen en wat dat voor het doel betekent.",
      "terms": [
        {
          "term": "Herscoping",
          "def": "Het bewust en schriftelijk wijzigen van scope, doel en plan met de sponsor, bijvoorbeeld bij een fasepoort."
        },
        {
          "term": "Fasepoort",
          "def": "Het besluitmoment aan het eind van een fase waarop de sponsor tekent voor wat de fase opleverde."
        }
      ]
    },
    {
      "id": "pm.analyse.hypothesis",
      "gist": "Een oorzaak is een hypothese tot data haar steunen; vraag wat je ziet als ze waar is en wat als niet.",
      "title": "Een oorzaak is een hypothese",
      "pre": [
        {
          "q": "Een planner zegt: “De aanvragen zijn te laat omdat papieren formulieren onvolledig binnenkomen.” Er is nog niets geteld. Wat is die uitspraak?",
          "options": [
            "Een feit, want de planner werkt dagelijks met de formulieren en ziet het zelf gebeuren",
            "Een grondoorzaak, want ze noemt een concrete oorzaak",
            "Een hypothese: een toetsbare uitspraak die data kunnen bevestigen of weerleggen",
            "Een open vraag, want niemand heeft hem nog gemeten"
          ],
          "answer": "Een hypothese: een toetsbare uitspraak die data kunnen bevestigen of weerleggen",
          "why": "Een concrete, toetsbare uitspraak zonder data is een hypothese. Ervaring maakt haar geen feit; een open vraag is een vraag zonder uitspraak."
        }
      ],
      "parts": [
        {
          "id": "hypothesis",
          "title": "Een oorzaak is een hypothese",
          "teach": [
            "Een planner zegt: “De aanvragen zijn te laat omdat papieren formulieren onvolledig binnenkomen.” Er is nog niets geteld. In DMAIC is zo’n oorzaak in Analyse een hypothese: een uitspraak die je kunt toetsen, geen uitkomst. Dat is geen kritiek op het team. Het voorkomt dat Improve wordt gebouwd op een uitspraak die niemand heeft nagekeken.",
            "Toetsbaar betekent dat data haar kunnen bevestigen of weerleggen. Dat kan als de uitspraak een groep, een maat en een richting noemt: papieraanvragen zijn vaker te laat dan online. “Ontwerp heeft meer mensen nodig” is een oplossing. “Mensen geven er niet om” is een oordeel. “Te late aanvragen zijn een probleem” is een vaststelling zonder oorzaak."
          ],
          "why": [
            "Zolang niemand de uitspraak heeft getoetst, kan ze waar zijn of niet. Door haar hypothese te noemen blijft duidelijk dat het toetsen nog moet gebeuren.",
            "Data kunnen alleen iets bevestigen of weerleggen als de uitspraak zegt wat je moet tellen en welke kant het op gaat. Zonder dat past elke uitkomst bij de uitspraak."
          ],
          "simpler": [
            "Denk aan een weerman die zegt: “Morgen regent het.” Dat is een voorspelling die morgen kan uitkomen of niet. Tot dan is het een voorstel, geen feit. Zo behandel je een oorzaak die nog niemand heeft nagemeten.",
            "Denk aan een vriend die zegt: “Het wordt een leuke avond.” Daar kun je niets mee toetsen. Zegt hij: “De meeste gasten blijven tot middernacht”, dan kun je tellen en zien of hij gelijk had."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "two",
          "title": "Twee vragen vooraf",
          "teach": [
            "Stel twee vragen voordat je naar data kijkt: wat zien we als dit waar is, en wat zien we als het niet waar is? Schrijf beide op. Kun je niets noemen dat je van mening zou doen veranderen, dan is het een overtuiging en geen hypothese. Zo voorkom je dat je achteraf de data bij je idee buigt."
          ],
          "why": [
            "Wie pas na het zien van de data bedenkt wat die betekenen, vindt bijna altijd een reden waarom ze bij zijn idee passen. Vooraf opschrijven legt de maatstaf vast."
          ],
          "simpler": [
            "Denk aan een trainer die vooraf zegt: “Als het oefenen werkt, haalt de ploeg zaterdag meer doelpunten.” Na afloop kan hij het controleren. Zegt hij pas na de wedstrijd wat hij had verwacht, dan klopt het altijd."
          ],
          "example": {
            "kind": "worked",
            "text": "Het team heeft drie theorieën over te late aanvragen. A: papieren en e-mailformulieren komen vaker onvolledig binnen. B: ontwerp is onderbezet, dus de wachttijd groeit met de rij. C: de offertesjabloon verwart klanten, die dan traag accepteren.\n\nA: als waar, dan een groter aandeel te laat bij papier dan online en meer teruggestuurde aanvragen; als niet waar, een gelijk aandeel. B: als waar, een langere wachttijd bij een langere rij; als niet waar, geen verband. C: als waar, een lange wachttijd bij “klant accepteert”; als niet waar, een korte. Uit de proceskaart van Measure weten we dat de wachttijd bij “klant accepteert” 1 dag van de 9 is: C kan hooguit een klein deel verklaren."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "proof",
          "title": "Wat telt als bewijs",
          "teach": [
            "Bewijs is een meting of telling uit het proces, met dezelfde definities als de nulmeting, die ook anders had kunnen uitpakken. Een mening, hoe senior ook, een verhaal over één geval of een gevoel van “we zien het vaak” is een aanwijzing, geen bewijs. Vraag bij elk stuk: had dit het tegendeel kunnen laten zien?",
            "Aanwijzingen zijn wel waardevol: ervaring is een goede bron voor theorieën. Zegt het hoofd planning: “In twintig jaar is het altijd de formulieren geweest”, dan schrijf je dat op als theorie, met een toets erbij, tot data laten zien dat het klopt. Je noteert het niet als feit en je laat het niet weg."
          ],
          "why": [
            "Een meting die alleen het ene antwoord kon geven, bewijst niets. Alleen een meting die ook het tegendeel had kunnen tonen, kan een idee echt onderscheiden van een gok.",
            "Ervaring wijst vaak de goede richting op, maar ze is gekleurd door wat iemand zich herinnert. Een toets haalt het uit het hoofd van één persoon en maakt het controleerbaar."
          ],
          "simpler": [
            "Denk aan een rechter. Een getuige die zegt “ik weet het zeker” is een aanwijzing. Camerabeelden die ook hadden kunnen laten zien dat de verdachte er niet was, zijn bewijs.",
            "Denk aan een oude monteur die zegt dat het altijd de bougies zijn. Dat is een goede reden om de bougies als eerste te controleren. Pas als de meter het bevestigt, gaat het in het dossier als feit."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "lists",
          "title": "Drie lijsten",
          "teach": [
            "Houd drie lijsten bij, op de muur of in het verslag. Feiten: gemeten, met bron erbij. Theorieën: hypothesen met hun toets. Open vragen: wat nog onbekend is. Zet bij elke bewering in welke lijst ze staat.",
            "Teams halen de lijsten door elkaar: een theorie die driemaal in een vergadering wordt herhaald, begint op een feit te lijken. “Van de 300 aanvragen vorig kwartaal waren er 100 te laat” (bron: stempels van het systeem) is een feit. “Papier is vaker te laat” is een theorie."
          ],
          "why": [
            "Door elke bewering een vaste plek te geven, blijft zichtbaar wat is aangetoond en wat nog moet worden getoetst. Een herhaalde mening kan dan niet stilletjes een feit worden.",
            "Herhaling maakt een uitspraak vertrouwd, niet waar. Pas een bron of een toets verandert haar status."
          ],
          "simpler": [
            "Denk aan een detective met een prikbord. Aan de ene kant hangen de bewezen dingen, zoals een vingerafdruk. Aan de andere kant de vermoedens, en daaronder wat hij nog niet weet. Zo verwart hij een vermoeden niet met een feit.",
            "Denk aan een gerucht dat iedereen op kantoor herhaalt. Hoe vaker je het hoort, hoe waarder het lijkt. Maar tot iemand het nagaat, blijft het een gerucht."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dit is de oorzaak, dat weet iedereen hier.”",
      "recall": [
        {
          "q": "Welke uitspraak is een toetsbare hypothese?",
          "options": [
            "Ontwerp heeft meer mensen nodig",
            "Het proces is traag omdat mensen er niet genoeg om geven en de motivatie in het hele team ontbreekt",
            "Te late aanvragen zijn een probleem voor de klant",
            "Papier- en e-mailaanvragen zijn vaker te laat dan online, doordat ze onvolledig binnenkomen"
          ],
          "answer": "Papier- en e-mailaanvragen zijn vaker te laat dan online, doordat ze onvolledig binnenkomen",
          "why": "Alleen de eerste noemt een groep, een maat en een richting die data kunnen bevestigen of weerleggen. De andere drie zijn een oordeel, een vaststelling zonder oorzaak en een oplossing."
        },
        {
          "q": "De theorie is: ontwerp is onderbezet, dus de wachttijd groeit met de rij. Wat zou je zien als dit niet waar is?",
          "options": [
            "De doorlooptijd van aanvragen is gemiddeld langer dan de beloofde tien dagen",
            "De wachttijd voor ontwerp verandert niet met het aantal openstaande aanvragen in de rij",
            "De ontwerpmanager zegt dat zijn team onderbezet is",
            "Het aantal teruggestuurde aanvragen is hoger in drukke weken"
          ],
          "answer": "De wachttijd voor ontwerp verandert niet met het aantal openstaande aanvragen in de rij",
          "why": "Als de wachttijd niet met de rij meebeweegt, steunt dat de theorie niet. Een doorlooptijd boven tien dagen of een uitspraak van de manager zegt daar niets over, en teruggestuurde aanvragen horen bij een andere theorie."
        },
        {
          "q": "In de vergadering zegt het hoofd planning: “In twintig jaar is het altijd de formulieren geweest.” Hoe noteer je dat?",
          "options": [
            "Als feit, want hij heeft de meeste ervaring met het proces en kent de klant",
            "Niet, want meningen horen niet in Analyse",
            "Als theorie met een toets erbij, tot data laten zien dat het klopt",
            "Als feit, zodra twee anderen in de zaal het beamen"
          ],
          "answer": "Als theorie met een toets erbij, tot data laten zien dat het klopt",
          "why": "Ervaring is een goede bron voor theorieën. Een theorie met een toets houdt de uitspraak serieus en toetsbaar. Als feit noteren zonder data kan niet, en weglaten verspilt kennis."
        },
        {
          "q": "“Van de 300 aanvragen vorig kwartaal waren er 100 te laat” (bron: stempels van het systeem). In welke lijst hoort dit?",
          "options": [
            "Feiten: het is gemeten en de bron staat erbij",
            "Theorieën: het is een uitspraak over het proces",
            "Open vragen: de stempels kunnen onjuist zijn",
            "Geen lijst: het is een resultaat van Measure en hoort bij Analyse niet"
          ],
          "answer": "Feiten: het is gemeten en de bron staat erbij",
          "why": "Een gemeten getal met bron is een feit. Dat de stempels onjuist kunnen zijn is een controle uit Measure, en de nulmeting hoort juist in Analyse als uitgangspunt."
        }
      ],
      "practice": [
        {
          "q": "Je team wil weten of een theorie bewezen is. Wat telt als bewijs? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een mening van de meest ervaren planner in de zaal",
            "Een verhaal over één opvallende aanvraag",
            "Een telling uit het proces, met dezelfde definities als de nulmeting",
            "Het gevoel dat je het vaak ziet",
            "Een meting die ook het tegendeel had kunnen tonen"
          ],
          "answers": [
            "Een telling uit het proces, met dezelfde definities als de nulmeting",
            "Een meting die ook het tegendeel had kunnen tonen"
          ],
          "why": "Bewijs is een meting of telling die ook anders had kunnen uitpakken. Een mening, een verhaal over één geval en een gevoel zijn aanwijzingen en geen bewijs."
        },
        {
          "q": "Je zet uitspraken van de muur in de goede lijst. Koppel elke lijst aan wat erin hoort.",
          "kind": "match",
          "pairs": [
            [
              "Feit",
              "Gemeten, met bron erbij"
            ],
            [
              "Theorie",
              "Een hypothese met een toets erbij"
            ],
            [
              "Open vraag",
              "Nog onbekend, nog niet gemeten"
            ],
            [
              "Aanwijzing",
              "Een mening of verhaal: nuttig, maar geen bewijs"
            ]
          ],
          "why": "Een feit is gemeten met een bron, een theorie heeft een toets en een open vraag is nog onbekend. Een aanwijzing is nuttig voor een theorie, maar bewijst niets."
        }
      ],
      "situation": {
        "scene": "In de teamvergadering zegt een ervaren planner voor de derde keer dat het aan de formulieren ligt. Anderen knikken. Jij wilt het eerst toetsen, en de teamleider zegt: “Dit weet iedereen, ga niet moeilijk doen.”",
        "ask": "Wat zeg je?",
        "model": "“Ik denk dat de planner gelijk heeft en ik wil het kunnen laten zien. Wat zouden we zien als het waar is? Papieren aanvragen zijn vaker te laat dan online. En als niet? Dan zijn ze even vaak te laat. Dat tellen kost een middag, en dan weet de directie het ook.”",
        "rubric": [
          "Erkent dat de planner gelijk kan hebben",
          "Zegt wat je zou zien als het waar is en als het niet waar is",
          "Houdt de toets klein"
        ],
        "pushback": {
          "lines": [
            "“Als we elke theorie moeten toetsen, doen we nooit iets.”",
            "“En als de data het tegendeel laten zien? Dan heb ik me drie keer vergist.”"
          ],
          "model": "“Niet elke theorie, alleen de paar waarvoor Improve veel gaat kosten; dit is er één. En als de data het anders zeggen, heeft u iets waardevols gevonden: een oorzaak die we niet moeten aanpakken, of een die we moeten aanvullen.”",
          "rubric": [
            "Beperkt het toetsen tot wat veel kost",
            "Haalt de schaamte weg uit een weerlegging",
            "Blijft respectvol"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een oorzaak een hypothese is tot data haar steunen, en welke twee vragen je stelt.",
      "terms": [
        {
          "term": "Hypothese",
          "def": "Een toetsbare uitspraak over een oorzaak, waarvan data kunnen laten zien dat ze klopt of niet."
        },
        {
          "term": "Bewijs",
          "def": "Een meting of telling uit het proces, met dezelfde definities als de nulmeting, die ook anders had kunnen uitpakken."
        },
        {
          "term": "Drie lijsten",
          "def": "Drie aparte lijsten: wat gemeten is, wat nog getoetst moet worden en wat nog onbekend is."
        }
      ]
    },
    {
      "id": "pm.analyse.evidence",
      "gist": "Drie eenvoudige toetsen met eenvoudige getallen: een uitgesplitste vergelijking, een spreidingsdiagram en een voor-en-na op een run chart.",
      "title": "Eenvoudig bewijs",
      "pre": [
        {
          "q": "De theorie is: papieren en e-mailaanvragen zijn vaker te laat dan online aanvragen. Je hebt voor het laatste kwartaal van elke aanvraag het kanaal en of ze te laat was. Wat is de eenvoudigste toets?",
          "options": [
            "De grootste en kleinste week vergelijken",
            "Het gemiddelde aantal te late aanvragen van het hele kwartaal berekenen",
            "Een run chart van het wekelijkse aantal te late aanvragen maken",
            "Het aandeel te late aanvragen per kanaal naast elkaar zetten"
          ],
          "answer": "Het aandeel te late aanvragen per kanaal naast elkaar zetten",
          "why": "De theorie vergelijkt twee groepen, dus zet je de aandelen per groep naast elkaar. Het gemiddelde, een run chart over de tijd en twee losse weken beantwoorden een andere vraag."
        }
      ],
      "parts": [
        {
          "id": "compare",
          "title": "Groepen naast elkaar",
          "teach": [
            "Je wilt weten of papier- en e-mailaanvragen vaker te laat zijn dan online. Zet het aandeel te late aanvragen per groep naast elkaar, met dezelfde definitie van “te laat”. Vorig kwartaal: online 180 aanvragen, 40 te laat, dus 22%. Papier en e-mail 120 aanvragen, 60 te laat, dus 50%.",
            "Je deelt het aantal te late aanvragen door het aantal aanvragen van die groep, niet door het totaal van allebei. Het verschil is 28 procentpunt, meer dan het dubbele. Dat steunt de hypothese, maar zegt niet waarom papier achterblijft."
          ],
          "why": [
            "Een aantal groeit mee met de grootte van de groep: een grotere groep heeft meer te late aanvragen bij hetzelfde aandeel. Delen door de eigen groepsgrootte haalt dat weg en laat het aandeel over.",
            "Delen door het totaal van alle aanvragen zou de groepen door elkaar halen. Alleen het aandeel binnen de eigen groep zegt hoe vaak het daar misgaat."
          ],
          "simpler": [
            "Denk aan twee basketballers. De ene gooit veel ballen en scoort er veel, de andere gooit er weinig en scoort er ook weinig. Vergelijk je alleen de aantallen, dan wint de eerste. Het percentage laat zien wie beter mikt.",
            "Denk aan twee klassen waarin leerlingen te laat komen. In de grote klas zijn het er meer, simpelweg omdat er meer leerlingen zijn. Pas als je per klas het aandeel bekijkt, zie je welke klas echt een probleem heeft."
          ],
          "example": {
            "kind": "worked",
            "text": "Je toetst theorie A: papieren en e-mailformulieren zijn vaker te laat. Het logboek van vorig kwartaal heeft 300 aanvragen van familie A: online 180, papier of e-mail 120. Van de online aanvragen zijn er 40 te laat (22%), van papier en e-mail 60 (50%). Dezelfde definitie van te laat, dezelfde bron, hetzelfde kwartaal.\n\nJe noteert: “steunt de theorie: 50% tegen 22%; zegt niet waarom, en kanaal kan samenhangen met aanvraagtype”. Je plant een uitsplitsing naar aanvraagtype en daarna een kleine proef met een controle bij het formulier."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "scatter",
          "title": "Het spreidingsdiagram",
          "teach": [
            "Een spreidingsdiagram toont twee dingen tegelijk. Elke stip is een week: op de ene as de vermoedelijke oorzaak (openstaande aanvragen bij ontwerp), op de andere het effect (wachttijd in dagen). Je leest richting en sterkte, zonder formules.",
            "Stijgt de wolk van linksonder naar rechtsboven en ligt ze dicht rond een lijn, dan is er een sterk positief verband: meer van het ene gaat samen met meer van het andere. Een brede wolk is een zwak verband. Een wolk zonder richting is geen verband. Stijgt de rij van 10 naar 40 aanvragen en de wachttijd van 1 naar 4 dagen, met stippen dicht om een lijn, dan is dat sterk en positief."
          ],
          "why": [
            "Twee metingen per week laten zien of ze samen bewegen. Als de ene stijgt wanneer de andere stijgt, vormen de stippen een stijgende lijn.",
            "Hoe dichter de stippen bij een lijn liggen, hoe beter je het ene getal uit het andere kunt voorspellen. Een brede wolk betekent dat er meer meespeelt."
          ],
          "simpler": [
            "Denk aan het gewicht van mensen tegen hun lengte. Langere mensen wegen meestal meer, dus de stippen stijgen. Er zijn uitzonderingen, maar de wolk heeft een duidelijke richting.",
            "Denk aan het aantal letters van een achternaam tegen salaris. De stippen vormen een wolk zonder richting: een langere naam betekent niet meer salaris. Er is dus geen verband."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "median",
          "title": "De mediaan en de run chart",
          "teach": [
            "Een run chart is een lijn van een getal over de tijd, bijvoorbeeld het aantal te late aanvragen per week. De mediaan is het middelste getal als je ze op volgorde zet. Bij weken met 4, 9 en 7 te late aanvragen is dat gesorteerd 4, 7, 9, dus de mediaan is 7. Bij een even aantal neem je het gemiddelde van de twee middelste.",
            "Neem de mediaan van de nulmeting, de meting van vóór je ingreep uit Measure, en teken hem als een rechte lijn. Zo heb je een vaste maat om later tegen te kijken of er iets verandert."
          ],
          "why": [
            "De mediaan kijkt alleen naar de volgorde, niet naar hoe groot de uitschieters zijn. Eén uitschieter schuift het midden hooguit één plaats op, terwijl hij het gemiddelde volledig meetrekt.",
            "Een lijn met een vaste maat laat zien of nieuwe punten structureel hoger of lager liggen dan wat normaal was. Zonder die maat is een punt maar een punt."
          ],
          "simpler": [
            "Denk aan een rij mensen op volgorde van lengte. De middelste persoon is de mediaan. Staat er één reus aan het eind, dan blijft de middelste persoon dezelfde. Een gemiddelde zou wel stijgen.",
            "Denk aan een streep in de deurpost die laat zien hoe groot een kind was. Later zie je aan die streep of het kind gegroeid is. Zonder streep weet je het niet."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "shift",
          "title": "Een verschuiving herkennen",
          "teach": [
            "Na een ingreep teken je de nieuwe weken op dezelfde run chart. Zes of meer punten op rij onder de mediaan is een verschuiving: het proces ligt echt lager. Punten die precies op de mediaan liggen tel je niet mee en ze onderbreken de reeks niet.",
            "Deze drie toetsen (uitgesplitste vergelijking, spreidingsdiagram en run chart) tonen een patroon dat het uitzoeken waard is, geen bewijs dat de oorzaak werkt. Een verband tussen twee dingen kan van een derde komen, en een voor-en-na kan een ander effect missen. Gebruik ze als eerste stap en noem de beperking erbij."
          ],
          "why": [
            "Een toevallige reeks van zes punten aan dezelfde kant van de mediaan is zeldzaam. Zo’n reeks wijst dus eerder op een echte verandering dan op toeval.",
            "Een voor-en-na vergelijkt twee periodes, maar de wereld kan in die tijd ook veranderd zijn. Daarom blijft de oorzaak een vermoeden tot je ze gericht test."
          ],
          "simpler": [
            "Denk aan een munt die je werpt. Zes keer kop achter elkaar kan, maar het is zeldzaam. Zo ontstaan ook zes weken achter elkaar onder de gewone lijn niet vaak zomaar: er is waarschijnlijk iets veranderd.",
            "Denk aan iemand die na een nieuw dieet afvalt en denkt dat het dieet werkt. Misschien ging hij ook meer sporten. Een voor-en-na laat zien dát er iets veranderde, niet waardoor."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Zet het in een grafiek, dan zien we het wel.”",
      "recall": [
        {
          "q": "Papier en e-mail: 120 aanvragen, 60 te laat. Online: 180 aanvragen, 40 te laat. Welk percentage van de online aanvragen is te laat?",
          "number": 22.2,
          "tolerance": 0.2,
          "unit": "%",
          "why": "40 ÷ 180 = 0,222, dus 22,2%. Je deelt het aantal te late aanvragen door het aantal aanvragen van die groep, niet door het totaal van 300.",
          "hint": "Deel 40 door 180."
        },
        {
          "q": "Een spreidingsdiagram van 10 weken laat de wachttijd bij ontwerp stijgen van 1,5 naar 6,4 dagen naarmate de rij groeit van 20 naar 65 aanvragen, met stippen dicht om een lijn. Wat lees je?",
          "options": [
            "Een zwak positief verband: de stippen vormen een wolk zonder duidelijke lijn",
            "Een sterk positief verband: een langere rij gaat samen met een langere wachttijd",
            "Een sterk negatief verband: een langere rij gaat samen met een kortere wachttijd",
            "Geen verband: bij een gegeven rij komen verschillende wachttijden voor"
          ],
          "answer": "Een sterk positief verband: een langere rij gaat samen met een langere wachttijd",
          "why": "De stippen stijgen en liggen dicht om een lijn: sterk en positief. Negatief zou dalen betekenen, zwak een brede wolk, en geen verband een vlakke wolk."
        },
        {
          "q": "De mediaan van de nulmeting is 8 te late aanvragen per week. Na een controle bij het formulier zijn de weken 6, 5, 7, 8, 5, 6 en 4. Is er een verschuiving?",
          "options": [
            "Nee: de 8 ligt op de mediaan en onderbreekt de reeks onder de mediaan, dus er zijn maar vijf punten",
            "Nee: een verschuiving vraagt minstens tien punten",
            "Ja, maar pas als de waarden minstens twee onder de mediaan liggen",
            "Ja: zes punten op rij onder de mediaan; de 8 op de mediaan telt niet mee en onderbreekt niet"
          ],
          "answer": "Ja: zes punten op rij onder de mediaan; de 8 op de mediaan telt niet mee en onderbreekt niet",
          "why": "Punten op de mediaan worden overgeslagen. Zonder de 8 blijven zes punten onder de mediaan: een verschuiving. De onderbreking en het minimum van tien zijn gangbare misverstanden, en een marge van twee is geen regel."
        },
        {
          "q": "De nulmeting heeft per week 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 en 7 te late aanvragen. Wat is de mediaan?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "answer": "8",
          "why": "Gesorteerd: 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 11. Het midden zijn de zesde en zevende waarde, 8 en 8, dus de mediaan is 8."
        }
      ],
      "practice": [
        {
          "q": "Je vergelijkt de aandelen te late aanvragen van twee groepen. Wat doe je goed? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Je gebruikt voor beide groepen dezelfde definitie van “te laat”",
            "Je deelt het aantal te late aanvragen door het aantal aanvragen van die groep",
            "Je vergelijkt de aantallen te late aanvragen zonder te delen",
            "Je neemt dezelfde bron en hetzelfde kwartaal",
            "Je vergelijkt de beste week van de ene groep met de slechtste van de andere"
          ],
          "answers": [
            "Je gebruikt voor beide groepen dezelfde definitie van “te laat”",
            "Je deelt het aantal te late aanvragen door het aantal aanvragen van die groep",
            "Je neemt dezelfde bron en hetzelfde kwartaal"
          ],
          "why": "Een eerlijke vergelijking gebruikt dezelfde definitie, bron en periode, en deelt per groep. Aantallen zonder delen en uitgekozen weken vertekenen het beeld."
        },
        {
          "q": "Je legt een collega drie hulpmiddelen uit. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Spreidingsdiagram",
              "Elke stip is een week, met oorzaak en effect op de twee assen"
            ],
            [
              "Mediaan",
              "Het middelste getal als je de waarden op volgorde zet"
            ],
            [
              "Run chart",
              "Een getal over de tijd, met de mediaan als lijn"
            ],
            [
              "Verschuiving",
              "Zes of meer punten op rij aan dezelfde kant van de mediaan"
            ]
          ],
          "why": "Een spreidingsdiagram toont oorzaak en effect per week, en de run chart toont een getal in de tijd. De mediaan is de middelste waarde, en een verschuiving is een reeks aan één kant ervan."
        }
      ],
      "situation": {
        "scene": "Je toont de planningsmanager de vergelijking: 22% te laat online, 50% bij papier en e-mail. Hij zegt: “Dus papieren formulieren zijn het probleem. Verbied ze.”",
        "ask": "Wat zeg je?",
        "model": "“De getallen steunen de theorie, en het verschil is groot. Maar ze zeggen niet waarom papier achterblijft: het kan aan het formulier liggen, of aan de klanten die papier kiezen. Ik wil eerst de verdeling naar aanvraagtype zien en vier weken een controle bij het formulier proberen. Verbieden kan dan later, met bewijs.”",
        "rubric": [
          "Erkent wat het getal steunt",
          "Zegt wat het niet bewijst",
          "Stelt een kleine proef voor vóór verbieden"
        ],
        "pushback": {
          "lines": [
            "“Een proef van vier weken is te lang. Ik wil nu resultaat.”",
            "“50% tegen 22% is toch duidelijk? Waarom nog meer onderzoek?”"
          ],
          "model": "“Binnen de proef hebt u na twee weken al een eerste beeld. Het verschil is duidelijk, maar het zegt niet dat verbieden helpt: klanten die papier kiezen sturen misschien ook ingewikkelder aanvragen. Dat laat de proef zien, voordat u klanten kwijt bent.”",
          "rubric": [
            "Geeft een eerste resultaat na twee weken",
            "Legt uit dat een verschil geen oorzaak is",
            "Noemt wat verbieden kan kosten"
          ]
        }
      },
      "sayIt": "Leg een manager in 60 seconden uit hoe je met een uitgesplitste vergelijking een hypothese toetst en wat het resultaat niet bewijst.",
      "terms": [
        {
          "term": "Uitgesplitste vergelijking",
          "def": "Het aandeel of gemiddelde per groep naast elkaar zetten, met dezelfde definitie en bron."
        },
        {
          "term": "Spreidingsdiagram",
          "def": "Een diagram waarin elke stip een geval is (hier een week), met de vermoede oorzaak op de ene en het effect op de andere as."
        },
        {
          "term": "Verschuiving",
          "def": "Zes of meer punten op rij aan dezelfde kant van de mediaan; punten op de mediaan tellen niet mee."
        }
      ]
    },
    {
      "id": "pm.analyse.traps",
      "gist": "Een verband is geen oorzaak: let op een derde factor, weinig punten en gekozen weken, en toets door de oorzaak aan en uit te zetten.",
      "title": "Valkuilen in bewijs",
      "pre": [
        {
          "q": "In weken met meer onvolledige formulieren is de wachttijd voor ontwerp langer. Een collega zegt: “Dus onvolledige formulieren veroorzaken de wachttijd.” Wat is het eerste punt van twijfel?",
          "options": [
            "Dat een derde factor, zoals het aantal aanvragen per week, beide kan laten stijgen",
            "Dat de data uit het logboek komen, en logboeken zijn niet betrouwbaar genoeg om iets mee te bewijzen",
            "Dat de wachttijd een gemiddelde is, en gemiddelden zijn misleidend",
            "Dat het verband niet groot genoeg is om in een grafiek te zien"
          ],
          "answer": "Dat een derde factor, zoals het aantal aanvragen per week, beide kan laten stijgen",
          "why": "Twee dingen die samen stijgen kunnen een gemeenschappelijke oorzaak hebben, zoals volume. De bron, het gemiddelde en de zichtbaarheid zijn geen kern van de twijfel."
        }
      ],
      "parts": [
        {
          "id": "third",
          "title": "Een derde factor en andere valkuilen",
          "teach": [
            "In drukke weken zijn er meer onvolledige formulieren én een langere wachttijd. Lijkt het dan alsof formulieren de wachttijd veroorzaken? Niet per se: een derde factor, de drukte, kan beide laten stijgen. Een verband is geen oorzaak. Vraag altijd: wat zou beide kunnen laten stijgen, zoals volume, seizoen of personeel? Splits de weken naar die factor en kijk of het verband blijft.",
            "Drie andere valkuilen. Te weinig punten: vier weken laten toeval nauwelijks van een patroon scheiden. Weken uitkiezen: wie begint bij de week waarin het goed uitkwam, ziet altijd wat hij zoekt, dus leg vooraf vast welke periode je gebruikt. Terugval naar het gemiddelde: na een extreem slechte week volgt meestal een betere, ook zonder ingreep. Meet het effect dus niet op alleen de slechtste week."
          ],
          "why": [
            "Als de drukte tegelijk twee dingen omhoog duwt, bewegen die twee samen zonder dat het ene het andere veroorzaakt. Een verband laat alleen zien dat ze samen gaan.",
            "Een extreme week is vaak deels toeval. Toeval herhaalt zich meestal niet, dus de volgende week valt gewoner uit, ook als je niets doet."
          ],
          "simpler": [
            "Denk aan ijsverkoop en zwemongelukken: ze stijgen allebei in de zomer. De ijsjes veroorzaken niets, de warmte duwt beide omhoog. Zoek altijd naar zo’n derde factor voordat je een oorzaak uitroept.",
            "Denk aan een voetballer die een topseizoen heeft. Het volgende seizoen scoort hij meestal minder, ook als er niets veranderd is. Wie zijn nieuwe schoenen de eer geeft, verwart toeval met een oorzaak."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "onoff",
          "title": "Aan en uit zetten",
          "teach": [
            "De sterkste toets is de oorzaak aan en uit zetten, met een voorspelling vooraf. Zet de controle bij het formulier vier weken aan, dan uit, dan aan. Voorspel van tevoren dat de wachttijd bij gelijk volume een halve dag zakt en weer stijgt. Volgt het effect de schakelaar elke keer, dan is de oorzaak sterk aangetoond.",
            "Een kleine proef met een voorspelling is meer waard dan veel passieve data uit een logboek, want jij bepaalt wanneer de oorzaak er is. Vergelijk daarom bij gelijk volume. Een spreidingsdiagram uit het logboek is wel een goedkope eerste blik als je niet kunt ingrijpen."
          ],
          "why": [
            "Volgt het effect de schakelaar terwijl al het andere gelijk blijft, dan kan een derde factor het niet zijn. Die zou niet meebewegen met jouw keuze.",
            "In een logboek bepalen toeval en omstandigheden wanneer de oorzaak er is. In een proef bepaal jij dat zelf, en dat sluit de derde factor uit."
          ],
          "simpler": [
            "Denk aan een lamp die niet brandt. Je zet zelf de schakelaar aan en uit, en elke keer volgt het licht. Omdat jij de momenten kiest, kan niets anders het verklaren: de schakelaar doet het.",
            "Denk aan een kok die twee weken zout in de soep doet en twee weken niet. Zegt de klant elke keer dat de soep beter was met zout, dan is dat overtuigender dan een enquête over de soep."
          ],
          "example": {
            "kind": "faded",
            "text": "Acht weken lang noteert het team het aantal aanvragen per week, het aantal onvolledige en de wachttijd voor ontwerp. Aanvragen: 20, 22, 25, 25, 30, 32, 35, 38. Onvolledig: 4, 4, 5, 5, 6, 6, 7, 8. Wachttijd in dagen: 2,0, 2,2, 2,6, 2,8, 3,4, 3,7, 4,1, 4,5. Het team: “Hoe meer onvolledige formulieren, hoe langer de wachttijd. Verbeter de formulieren en de wachttijd gaat omlaag.”",
            "ask": "Wat klopt er niet aan deze conclusie, en wat doe je?",
            "reveal": "Het aandeel onvolledig is elke week ongeveer 20% (4 van 20, 5 van 25, 8 van 38 is 21%). Het aantal onvolledige formulieren stijgt dus mee met het volume, en de wachttijd ook: beide volgen de derde factor. Het verband laat niet zien dat onvolledige formulieren de wachttijd veroorzaken. Acht punten zijn bovendien weinig.\n\nJe toetst door aan en uit te zetten: vier weken een controle bij het formulier, met de voorspelling dat het aandeel onvolledig onder 10% komt en de wachttijd bij gelijk volume een halve dag zakt, daarna vier weken uit. Pas als het effect de schakelaar volgt, is de oorzaak aangetoond. Voor een duur besluit, zoals vaste mensen, vraag je een statisticus of Black Belt de proef te beoordelen."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pvalue",
          "title": "De p-waarde",
          "teach": [
            "Soms laat een statisticus een p-waarde zien. Een p-waarde is de kans op een verschil van deze grootte of groter als er niets aan de hand is. Is ze klein, bijvoorbeeld onder 5%, dan komt zo’n verschil zelden alleen door toeval voor.",
            "Maar 5% is een afspraak, geen wet, en de p-waarde zegt niets over het belang van het verschil. Ze voorspelt ook niet of het verschil terugkomt. Vraag daarom altijd twee dingen: wat is de p-waarde en hoeveel dagen scheelt het?"
          ],
          "why": [
            "De p-waarde gaat uit van “er is niets aan de hand” en kijkt hoe vreemd de gemeten uitkomst dan zou zijn. Hoe vreemder, hoe minder waarschijnlijk dat toeval alleen het verklaart.",
            "Een kleine p-waarde zegt dat een verschil waarschijnlijk niet toevallig is, niet dat het groot is. Met veel data kan een klein verschil toch een kleine p-waarde geven."
          ],
          "simpler": [
            "Denk aan iemand die zes keer achter elkaar kop gooit. Bij een eerlijke munt is dat zeldzaam. De p-waarde is de zeldzaamheid van wat je zag, aangenomen dat er niets bijzonders aan de hand is.",
            "Denk aan een rookmelder die afgaat. Dat zegt dat er vermoedelijk iets is, niet hoe groot de brand is. De p-waarde zegt dat er een verschil is, niet hoe belangrijk het is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "Wanneer haal je een expert erbij",
          "teach": [
            "Haal een statisticus of Black Belt (een Lean Six Sigma-expert) erbij als het besluit duur of onomkeerbaar is, het effect klein is tegen de weekschommeling, er weinig of scheve data zijn, of meer factoren elkaar beïnvloeden. Jij beslist dat. Een eenvoudig bewijs met een duidelijk patroon kun je zelf aan.",
            "Vraag de expert: welke toets, waarom die, wat is de p-waarde en wat betekent het verschil in dagen? Dan houd je de regie en begrijp je wat je aan de fasepoort vertelt."
          ],
          "why": [
            "Hoe duurder een fout, hoe zekerder je moet zijn. Bij een klein effect of weinig data is bewijs snel schijn, en daar kost een slecht besluit het meest.",
            "Je hoeft niet te kunnen rekenen om de uitkomst te beoordelen. Met de juiste vragen controleer je de expert en blijf je verantwoordelijk."
          ],
          "simpler": [
            "Denk aan een schutting die je zelf zet. Voor een brug laat je een constructeur rekenen. Hoe groter de gevolgen van een fout, hoe eerder je een expert vraagt.",
            "Denk aan een klant die een advies van een accountant krijgt. Hij hoeft de berekening niet te maken, maar vraagt wel waarop het advies steunt en hoe zeker het is."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “De grafiek is duidelijk: het hangt samen, dus het is de oorzaak.”",
      "recall": [
        {
          "q": "Je wilt toetsen of een controle bij het formulier de wachttijd voor ontwerp verkort. Je mag de controle een kwartaal lang proberen. Wat is de beste toets?",
          "kind": "best",
          "options": [
            "Een spreidingsdiagram van het wekelijkse aandeel onvolledig tegen de wachttijd over twintig weken uit het logboek halen",
            "De drie ervaren planners vragen of de controle bij het formulier helpt",
            "De controle vier weken aanzetten met een voorspelling vooraf, dan uit en weer aan, en vergelijken bij gelijk volume",
            "De beste en de slechtste week vergelijken om het verschil te zien"
          ],
          "answer": "De controle vier weken aanzetten met een voorspelling vooraf, dan uit en weer aan, en vergelijken bij gelijk volume",
          "close": "Een spreidingsdiagram van het wekelijkse aandeel onvolledig tegen de wachttijd over twintig weken uit het logboek halen",
          "why": "Aan- en uitzetten met een voorspelling toont of het effect de schakelaar volgt. Het spreidingsdiagram is het naaste alternatief en wint als je niet kunt ingrijpen of eerst goedkoop wilt kijken; de rest is mening of twee losse punten."
        },
        {
          "q": "De mediaan is 8 te late aanvragen per week. Vorige week was de slechtste van het jaar met 14. Je voert nu een oplossing in; volgende week zijn het er 9. Wat concludeer je?",
          "options": [
            "De mediaan van 8 klopt niet, want de laatste weken liggen hoger",
            "De oplossing werkt: een daling van 14 naar 9 is meer dan een derde",
            "De oplossing werkt half: vijf van de zes extra te late aanvragen verdwenen in de week erna",
            "Nog niets: na een extreme week keren waarden meestal terug naar de mediaan"
          ],
          "answer": "Nog niets: na een extreme week keren waarden meestal terug naar de mediaan",
          "why": "Een extreme week wordt meestal gevolgd door een gewonere, dus 14 naar 9 bewijst weinig. Meet over meer weken en vergelijk met de mediaan."
        },
        {
          "q": "Een test van 22% te laat online tegen 50% bij papier geeft p kleiner dan 0,001. Wat betekent dat?",
          "options": [
            "Dat papier met meer dan 99,9% zekerheid de oorzaak is van de te late aanvragen en dat het effect groot is",
            "Dat het verschil van 28 punten groot genoeg is om belangrijk te zijn",
            "Dat zo’n groot verschil door toeval bijna nooit voorkomt; het zegt niets over de omvang",
            "Dat het verschil zeker terugkomt, want de p-waarde geeft de kans op herhaling"
          ],
          "answer": "Dat zo’n groot verschil door toeval bijna nooit voorkomt; het zegt niets over de omvang",
          "why": "De p-waarde is de kans op zo’n verschil bij toeval alleen. Ze bewijst geen oorzaak en meet geen belang. Ze voorspelt ook niet of het verschil terugkomt."
        },
        {
          "q": "Welke situatie vraagt het meest om een statisticus of Black Belt?",
          "options": [
            "Een besluit voor drie vaste ontwerpers, op basis van twaalf weken met een klein effect",
            "Een run chart met zeven punten onder de oude mediaan na een nieuwe controle bij het formulier",
            "Een pareto van 200 records met een duidelijke knik na drie staven",
            "Een vergelijking van 22% en 50% te laat op 300 aanvragen"
          ],
          "answer": "Een besluit voor drie vaste ontwerpers, op basis van twaalf weken met een klein effect",
          "why": "Een duur, onomkeerbaar besluit met een klein effect en weinig data vraagt om hulp. De andere drie zijn eenvoudig bewijs met een duidelijk patroon."
        }
      ],
      "practice": [
        {
          "q": "Twee grafieken lijken samen te stijgen, maar dat hoeft geen oorzaak te zijn. Wat kan het verband verklaren zonder dat het ene het andere veroorzaakt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een derde factor, zoals het volume, die beide laat stijgen",
            "Een trendlijn die in de grafiek is getekend",
            "Toeval, omdat er maar weinig punten zijn",
            "Terugval naar het gemiddelde na een extreme week",
            "Een gekozen periode waarin het toevallig goed uitkwam"
          ],
          "answers": [
            "Een derde factor, zoals het volume, die beide laat stijgen",
            "Toeval, omdat er maar weinig punten zijn",
            "Terugval naar het gemiddelde na een extreme week",
            "Een gekozen periode waarin het toevallig goed uitkwam"
          ],
          "why": "Een derde factor, toeval bij weinig punten, terugval naar het gemiddelde en een uitgekozen periode kunnen alle vier een verband geven zonder oorzaak. Een getekende lijn verandert de data niet."
        },
        {
          "q": "Je gebruikt woorden uit dit onderwerp in een gesprek met een expert. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Derde factor",
              "Iets wat twee dingen tegelijk laat stijgen, zoals drukte"
            ],
            [
              "Terugval naar het gemiddelde",
              "Na een extreme week volgt vaak een gewonere, ook zonder ingreep"
            ],
            [
              "P-waarde",
              "De kans op zo’n verschil als er niets aan de hand is"
            ],
            [
              "Aan en uit zetten",
              "De oorzaak met een voorspelling vooraf afwisselend toepassen"
            ]
          ],
          "why": "Een derde factor duwt twee dingen tegelijk omhoog, en terugval naar het gemiddelde volgt op een extreme week. De p-waarde meet de kans bij toeval, en aan en uit zetten is de sterkste toets."
        }
      ],
      "situation": {
        "scene": "Het team toont een grafiek: in 8 weken stijgen onvolledige formulieren en wachttijd samen. De sponsor zegt: “Duidelijk. Neem er twee mensen bij die formulieren controleren.”",
        "ask": "Wat zeg je?",
        "model": "“Ze stijgen samen, maar ze volgen allebei het volume: het aandeel onvolledig blijft elke week rond 20%. Twee mensen kosten twee jaarsalarissen. Geef me vier weken om de controle aan te zetten en te kijken of de wachttijd bij gelijk volume zakt. Dan weten we of het de formulieren zijn.”",
        "rubric": [
          "Wijst op de derde factor volume",
          "Noemt de kosten van ongelijk hebben",
          "Stelt een aan-uit-proef voor met een duur"
        ],
        "pushback": {
          "lines": [
            "“Vier weken is te lang. De klanten wachten.”",
            "“Het verband is toch duidelijk? Een grafiek liegt niet.”"
          ],
          "model": "“Een tijdelijke controle zonder nieuwe mensen kunnen we morgen aanzetten, dan wachten klanten niet langer. De grafiek liegt niet, maar ze zegt alleen dat beide met het volume meegaan. Daarom toets ik het vóór u salarissen vastlegt.”",
          "rubric": [
            "Biedt een snelle, goedkope stap",
            "Zegt wat de grafiek wel en niet toont",
            "Koppelt toets aan het besluit"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom twee dingen die samen stijgen nog geen oorzaak bewijzen en hoe je de oorzaak wel toetst.",
      "terms": [
        {
          "term": "Derde factor",
          "def": "Een factor, zoals volume of seizoen, die twee dingen tegelijk laat stijgen en zo een schijnverband maakt."
        },
        {
          "term": "Terugval naar het gemiddelde",
          "def": "Het verschijnsel dat na een extreme waarde meestal een gewonere volgt, ook zonder ingreep."
        },
        {
          "term": "P-waarde",
          "def": "De kans op een verschil van deze grootte of groter door toeval alleen; zegt niets over de omvang of het belang."
        }
      ]
    },
    {
      "id": "pm.analyse.tollgate",
      "gist": "Bij de fasepoort van Analyse past de bewijslast bij de kosten van het besluit; je toont onzekerheid eerlijk en vraagt de sponsor vijf besluiten.",
      "title": "De analyse verdedigen aan de fasepoort",
      "pre": [
        {
          "q": "Dezelfde analyse leidt tot twee besluiten: een controle bij het formulier (twee dagen werk, in een dag terug te draaien) en drie vaste ontwerpers (€ 285.000 per jaar). Wat is het verstandige uitgangspunt voor het bewijs?",
          "options": [
            "Voor beide dezelfde standaard, zodat het rapport consistent is",
            "Een lichte standaard voor de omkeerbare controle en een zwaardere voor de vaste mensen",
            "Voor beide de strengste bewijslast, want fouten zijn te voorkomen en de sponsor wil geen risico",
            "Geen standaard: de sponsor beslist en de data zijn ondersteunend"
          ],
          "answer": "Een lichte standaard voor de omkeerbare controle en een zwaardere voor de vaste mensen",
          "why": "Het bewijs hoort bij wat een fout kost en of je kunt terugdraaien. Gelijke of strengste standaard verspilt tijd bij de controle; zonder standaard wordt het besluit een mening."
        }
      ],
      "parts": [
        {
          "id": "burden",
          "title": "Bewijs naar kosten van het besluit",
          "teach": [
            "Dezelfde analyse kan tot twee besluiten leiden: een controle bij het formulier (twee dagen werk, in een dag terug te draaien) en drie vaste ontwerpers (€ 285.000 per jaar). Bij de fasepoort past de bewijslast bij wat een fout kost. Bewijslast is hoeveel bewijs je nodig hebt voordat je mag besluiten.",
            "Een omkeerbare stap die weinig kost, zoals de controle, verdient een kleine proef met een voorspelling: een vergelijking en een run chart zijn genoeg. Een onomkeerbaar besluit, zoals drie vaste ontwerpers, vraagt meer: een proef met tijdelijke mensen, een tweede mening, soms een statisticus."
          ],
          "why": [
            "Bewijs kost tijd en geld. Voor een besluit dat je morgen kunt terugdraaien is veel bewijs verspilling, voor een besluit dat je niet kunt terugdraaien is weinig bewijs een gok.",
            "Een fout in een omkeerbaar besluit herstel je met een dag werk. Een fout in een onomkeerbaar besluit kost een jaar salarissen."
          ],
          "simpler": [
            "Denk aan een nieuwe jas kopen. Je past hem even en kunt hem terugbrengen, dus je hoeft niet lang te twijfelen. Een huis koop je niet zonder keuring, want dat draai je niet zomaar terug.",
            "Denk aan een proefrit tegenover een aankoop. Een proefrit kost een uur en kan niets kapotmaken. Een auto kopen zonder proefrit is een besluit dat je niet kunt terugdraaien."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trial",
          "title": "Een proef met tijdelijke mensen",
          "teach": [
            "Voor een duur besluit is een proef de goedkope tussenstap. Stel dat een ontwerper € 95.000 per jaar kost, en een tijdelijke evenveel voor de weken dat die werkt. Een proef van vier weken met één tijdelijke kost dan 95.000 × 4/52, ongeveer € 7.300. Zet dat naast de € 95.000 per jaar van één vaste ontwerper: minder dan 8% van een jaar.",
            "Je leert er twee dingen van: of het effect de bezetting volgt, en hoe groot het effect is. Pas als dat blijkt, vraag je de sponsor om de vaste mensen. Komt het effect niet, dan heb je een klein bedrag uitgegeven en een groot besluit voorkomen."
          ],
          "why": [
            "Een proef kost een klein deel van een jaarsalaris. Zo koop je informatie voor een fractie van wat een verkeerd besluit zou kosten.",
            "Een proef toont wat er gebeurt als er meer capaciteit is, en dat is precies de vraag achter het besluit. Daarmee wordt een aanname een meting."
          ],
          "simpler": [
            "Denk aan huren voordat je koopt. Je woont een paar maanden in het huis en merkt of het bevalt. Het kost een klein deel van de koopsom en voorkomt dat je een verkeerde aankoop doet.",
            "Denk aan een tijdelijke kok in een restaurant voor een seizoen. Merk je dat de gasten vaker terugkomen, dan neem je hem vast aan. Zo niet, dan heb je weinig verloren."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "uncertainty",
          "title": "Onzekerheid eerlijk tonen",
          "teach": [
            "Zeg wat je weet (gemeten, met bron), hoe zeker je bent, wat je niet weet en wat je van mening zou doen veranderen. Een telling met de uitzondering werkt goed: “De rij verklaart de wachttijd in acht van tien weken; in twee weken niet, we weten nog niet waarom.”",
            "Een bereik is eerlijker dan een puntschatting. Zekerheid die je niet hebt, kost je geloofwaardigheid zodra een getal niet blijkt te kloppen. Twijfel die je niet hebt, ook. Een schijnprecisie zoals “80% zekerheid” klinkt hard, maar is zelden gemeten."
          ],
          "why": [
            "Een uitzondering die je zelf noemt, laat zien dat je de data hebt bekeken en niets verbergt. Vindt een toehoorder de uitzondering zelf, dan lijkt ze verzwegen.",
            "Een precies getal wekt de indruk dat het gemeten is. Is het gegokt, dan breekt je geloofwaardigheid zodra iemand ernaar vraagt."
          ],
          "simpler": [
            "Denk aan een weerbericht dat zegt: “Morgen is het droog, behalve rond de middag een bui in het oosten.” Daardoor vertrouw je het meer dan een bericht dat alleen zegt dat het morgen droog is.",
            "Denk aan een dokter die zegt: “Dit werkt bij de meeste patiënten, maar niet bij iedereen.” Hij laat zien wat hij weet en wat niet. Dat is geloofwaardiger dan “dit werkt altijd”."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "hippo",
          "title": "De HiPPO en de vijf besluiten",
          "teach": [
            "De mening van de best betaalde in de zaal (HiPPO, highest-paid person’s opinion) weegt vaak zwaarder dan de data. Vang dat op: laat de hypothesen en hun toetsen vooraf vastleggen, toon eerst de data en vraag dan pas het oordeel, en spreek de HiPPO vooraf onder vier ogen. Zijn ervaring is je beste hypothese, dus toets ze.",
            "Wat moet de sponsor aan het eind van Analyse besluiten? Eén: welke oorzaken Improve gaat aanpakken. Twee: of scope en doel nog kloppen. Drie: welk geld en welke mensen Improve krijgt. Vier: wie de oorzaken buiten het project beheert. Vijf: doorgaan, in welke vorm, of stoppen. Leg die vijf op één pagina voor, met je aanbeveling. Op een A3 is dit de linkerhelft: het verhaal van Define tot Analyse."
          ],
          "why": [
            "Mensen geven meer gewicht aan wie hoger in de organisatie staat. Een vooraf vastgelegde toets verplaatst de discussie van wie spreekt naar wat de data laten zien.",
            "Zonder vaste lijst drijft een fasepoort af naar wat het hardst klinkt. Een vaste lijst dwingt elke open vraag in een van vijf besluiten, zodat niets zonder eigenaar blijft."
          ],
          "simpler": [
            "Denk aan een vergadering waar de directeur als eerste zegt wat hij denkt. De rest knikt. Laat je eerst de cijfers zien en vraag dan pas wat hij denkt, dan toetst hij zijn mening aan de cijfers in plaats van ze te overstemmen.",
            "Denk aan een checklist voor het opstijgen met een vaste reeks punten. Omdat de punten vastliggen, wordt niets overgeslagen en hoeft de gezagvoerder niet op het geheugen te vertrouwen. Vijf vaste besluiten doen hetzelfde voor de sponsor."
          ],
          "example": {
            "kind": "faded",
            "text": "Je analyse geeft twee mogelijke besluiten. A: een verplichte tekening in het formulier, twee dagen werk, in een dag terug te draaien; bewijs: 22% tegen 50% te laat per kanaal en een kleine proef. B: drie vaste ontwerpers, 3 × € 95.000 = € 285.000 per jaar; bewijs: in acht van tien weken volgt de wachttijd de rij. Het hoofd van de eenheid zegt: “Het ligt aan de bezetting, dat weet ik al jaren. Neem drie mensen aan.”",
            "ask": "Welke bewijslast vraag je voor elk besluit, en wat leg je de sponsor voor?",
            "reveal": "A is licht, omkeerbaar en goedkoop: het bewijs is genoeg; je doet het als proef met een voorspelling en meet vier weken. B is duur en onomkeerbaar: acht van tien weken is sterk, maar niet zeker, en twee weken vielen erbuiten. Je stelt een proef voor van zes weken met twee tijdelijke ontwerpers: 2 × € 95.000 × 6/52 = € 21.923, ongeveer 8% van een jaar van de drie.\n\nTegenover het hoofd van de eenheid vooraf, onder vier ogen: “Uw ervaring is mijn beste hypothese; ik toets haar tegen data voor we vastleggen.” Op de pagina voor de fasepoort: aanbeveling A direct, B na de proef, en de vijf besluiten met de onzekerheid in woorden (“acht van tien weken, twee afwijkend”)."
          },
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We hebben genoeg bewijs. Laten we nu beslissen.”",
      "recall": [
        {
          "q": "Je analyse steunt twee besluiten: een verplichte tekening in het formulier (twee dagen, in een dag terug te draaien) en drie vaste ontwerpers (€ 285.000 per jaar). De sponsor wil één bewijsniveau voor het rapport. Wat is de beste reactie?",
          "kind": "best",
          "options": [
            "Twee niveaus: de tekening als proef met een voorspelling, de vaste mensen na een proef met tijdelijke mensen",
            "Het hoogste niveau voor beide, zodat niemand later kritiek kan leveren op het rapport en de sponsor gerust is",
            "Het laagste niveau voor beide, want het bewijs wijst dezelfde kant op",
            "De tekening onderbouwen en de vaste mensen aan de sponsor laten"
          ],
          "answer": "Twee niveaus: de tekening als proef met een voorspelling, de vaste mensen na een proef met tijdelijke mensen",
          "close": "Het hoogste niveau voor beide, zodat niemand later kritiek kan leveren op het rapport en de sponsor gerust is",
          "why": "Twee niveaus laten kosten en omkeerbaarheid bepalen wat je moet laten zien. Het hoogste niveau voor beide is het naaste alternatief en wint als de organisatie één auditregel voor alle besluiten heeft; de rest laat de duurste keuze zonder toets."
        },
        {
          "q": "Een proef van zes weken met twee tijdelijke ontwerpers kost 2 × € 95.000 × 6/52. Hoeveel is dat in euro’s, afgerond op honderd?",
          "number": 21900,
          "tolerance": 100,
          "unit": "€",
          "why": "2 × 95.000 = 190.000 per jaar; × 6/52 = 21.923, afgerond € 21.900. Dat is ongeveer 8% van € 285.000, de kosten van een jaar voor de drie vaste mensen.",
          "hint": "Reken 190.000 maal 6 gedeeld door 52."
        },
        {
          "q": "De ontwerpdirecteur, de best betaalde in de zaal, zegt vooraf dat de oorzaak de bezetting is. Hoe ga je ermee om?",
          "options": [
            "Je neemt zijn oordeel over en toetst het pas als iemand erom vraagt",
            "Je laat zijn uitspraak buiten het rapport, zodat de data zelf spreken",
            "Je legt vooraf de hypothese en haar toets vast, toont eerst de data en spreekt hem tevoren onder vier ogen",
            "Je laat hem als eerste spreken, zodat de zaal weet waar de grens van het onderzoek ligt en hij zich gehoord voelt"
          ],
          "answer": "Je legt vooraf de hypothese en haar toets vast, toont eerst de data en spreekt hem tevoren onder vier ogen",
          "why": "Zijn ervaring is een hypothese met een toets; eerst data tonen en vooraf spreken beschermt hem en het onderzoek. Overnemen laat de toets vallen, weglaten maakt hem een tegenstander en eerst laten spreken verankert de zaal."
        },
        {
          "q": "Je moet bij de fasepoort de onzekerheid over de rij en de wachttijd tonen. Welke formulering is het best?",
          "options": [
            "“De rij verklaart de wachttijd.”",
            "“De rij verklaart de wachttijd met 80% zekerheid.”",
            "“Er is enige aanwijzing dat de rij de wachttijd beïnvloedt, maar meer onderzoek is nodig voordat we iets zeggen.”",
            "“De rij verklaart de wachttijd in acht van tien weken; in twee weken niet, we weten nog niet waarom.”"
          ],
          "answer": "“De rij verklaart de wachttijd in acht van tien weken; in twee weken niet, we weten nog niet waarom.”",
          "why": "Een telling met de uitzondering en wat je niet weet is eerlijk en toetsbaar. De stelligste zin verbergt twee weken, de vaagste zin is niet te gebruiken en “80% zekerheid” is een schijnprecisie."
        }
      ],
      "practice": [
        {
          "q": "Je bereidt de pagina voor de fasepoort van Analyse voor. Welke besluiten leg je de sponsor voor? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Welke oorzaken Improve gaat aanpakken",
            "Welk besluit over de oorzaken je zonder sponsor neemt",
            "Welke fouten de sponsor in Define heeft gemaakt",
            "Welk geld en welke mensen Improve krijgt",
            "Doorgaan, in welke vorm, of stoppen"
          ],
          "answers": [
            "Welke oorzaken Improve gaat aanpakken",
            "Welk geld en welke mensen Improve krijgt",
            "Doorgaan, in welke vorm, of stoppen"
          ],
          "why": "De sponsor besluit over de oorzaken, het geld en de mensen en doorgaan of stoppen. De uitvoering op de werkvloer hoort bij Improve en een schuldige zoeken past niet bij just culture."
        },
        {
          "q": "Je gebruikt woorden uit de fasepoort met een nieuwe collega. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Bewijslast",
              "Hoeveel bewijs je nodig hebt, naar wat een fout kost"
            ],
            [
              "HiPPO",
              "De mening van de best betaalde in de zaal"
            ],
            [
              "Linkerhelft van de A3",
              "Het verhaal van Define tot Analyse: situatie, doel, oorzaak"
            ],
            [
              "Proef met voorspelling",
              "Een kleine, omkeerbare stap met vooraf gezegd wat je verwacht"
            ]
          ],
          "why": "Bewijslast hangt aan de kosten van een fout, en de HiPPO is de mening van de best betaalde. De linkerhelft van de A3 is het verhaal tot en met Analyse, en een proef met voorspelling is de kleine, omkeerbare stap."
        }
      ],
      "situation": {
        "scene": "Morgen is de fasepoort van Analyse. De sponsor mailt: “Zet alleen de goede nieuws op de pagina, de stuurgroep wil geen twijfel horen.” Je hebt twee weken afwijkend en een oorzaak buiten je scope.",
        "ask": "Wat antwoord je?",
        "model": "“Ik leg de aanbevelingen voorop, helder en kort. De twee afwijkende weken en de oorzaak buiten onze scope zet ik in één regel eronder, zodat niemand later zegt dat we het wisten. Als de stuurgroep op twijfel afknapt, kan ze op dit besluit niet vertrouwen. Zullen we samen de formulering lezen?”",
        "rubric": [
          "Begint met de aanbevelingen",
          "Houdt de onzekerheid zichtbaar, in één regel",
          "Biedt aan de formulering samen te lezen"
        ],
        "pushback": {
          "lines": [
            "“Twijfel brengt de stuurgroep in de war en we verliezen ons momentum.”",
            "“Als je het niet noemt, komt het ook niet aan de orde. Waarom jezelf kwetsbaar maken?”"
          ],
          "model": "“Eén regel verwart niemand, en een verrassing later kost meer momentum dan twijfel nu. Ik maak me niet kwetsbaar maar betrouwbaar: de stuurgroep weet dan waar we zeker van zijn en waar we nog toetsen.”",
          "rubric": [
            "Weegt eerlijkheid tegen momentum",
            "Noemt de kosten van een verrassing later",
            "Kiest betrouwbaarheid"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoeveel bewijs je per besluit vraagt en waarom je onzekerheid in woorden toont.",
      "terms": [
        {
          "term": "Bewijslast",
          "def": "Het bewijs dat je vraagt voor een besluit; groter als het besluit duur of onomkeerbaar is."
        },
        {
          "term": "HiPPO",
          "def": "De mening van de best betaalde persoon in de zaal (highest-paid person’s opinion), die vaak zwaarder weegt dan data."
        },
        {
          "term": "Linkerhelft",
          "def": "Het verhaal van Define tot Analyse op één blad: achtergrond, huidige situatie, doel en oorzaakanalyse."
        }
      ]
    },
    {
      "id": "pm.analyse.valueadd",
      "gist": "Sorteer elke stap van de kaart: waarde toevoegend, noodzakelijk maar niet waarde toevoegend, of verspilling uit de acht van Measure.",
      "title": "Waarde toevoegend of niet",
      "pre": [
        {
          "q": "Je hebt de kaart van een aanvraag met zeven stappen en 3,5 uur werk. Hoe besluit je of een stap waarde toevoegt?",
          "options": [
            "Je kijkt of de stap lang duurt, want lange stappen zijn meestal de zware en dus de stappen die de klant het meest kosten",
            "Je vraagt of de klant ervoor zou betalen, of de stap het item verandert en of hij in één keer goed gaat",
            "Je vraagt de medewerker of de stap belangrijk is, want die kent het werk",
            "Je kijkt of de stap in de procedure staat, want wat staat is afgesproken"
          ],
          "answer": "Je vraagt of de klant ervoor zou betalen, of de stap het item verandert en of hij in één keer goed gaat",
          "why": "Waarde toevoegend is gedefinieerd vanuit de klant: bereid te betalen, verandert het item, goed in één keer. Duur, belangrijkheid in de ogen van de medewerker en een plek in de procedure zeggen daar niets over."
        }
      ],
      "parts": [
        {
          "id": "classes",
          "title": "Drie klassen voor elke stap",
          "teach": [
            "In DMAIC vraagt Analyse ook aan het proces zelf waar de tijd blijft. Neem elke stap van de kaart uit Measure en sorteer hem in een van drie klassen. Waarde toevoegend (VA): de klant zou ervoor betalen, de stap verandert het item of de dienst en hij gaat in één keer goed. Noodzakelijk maar niet waarde toevoegend: de klant zou niet betalen, maar het is vereist, door wet, veiligheid of contract. Verspilling: de rest, zoals wachten, herwerk of overbewerking, terug te voeren op de acht verspillingen uit Measure.",
            "Stel per stap drie vragen. Zou de klant ervoor betalen als hij het zag? Verandert het het item? Gaat het in één keer goed? Drie keer ja is waarde toevoegend. “Nee, maar het moet” is noodzakelijk. “Nee” is verspilling: benoem welke van de acht. Doe het met de mensen die het werk doen, niet aan een bureau. De indeling is een oordeel, dus bespreek haar; de uitkomst is een gesprek, geen meting."
          ],
          "why": [
            "De klant betaalt voor wat zijn aanvraag verandert, dus daar begint de definitie. Wat hij niet ziet of niet wil, kost tijd zonder dat het hem iets oplevert.",
            "Wie het werk doet, weet wat een stap in de praktijk doet en waarom hij bestaat. Een indeling aan een bureau mist dat, en dan voelt niemand zich er eigenaar van."
          ],
          "simpler": [
            "Denk aan een restaurantbezoek. De gast betaalt voor het eten. Het afwassen moet gebeuren omdat de hygiëne dat eist, maar niemand betaalt ervoor. Een bord dat opnieuw gemaakt moet worden omdat het mislukte, is pure verspilling.",
            "Denk aan het opruimen van een zolder met het hele gezin. Samen beslis je wat bewaard wordt, wat moet blijven en wat weg kan. Iedereen kent de spullen uit zijn eigen hoek, dus de keuzes kloppen en worden gedragen."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "calc",
          "title": "Hoeveel van de tijd telt",
          "teach": [
            "Reken uit. Procestijd is de uren werk zelf; doorlooptijd is de tijd van aanvraag tot klaar, wachten inbegrepen. Tel de uren van elke klasse op en deel door de procestijd: dat is het aandeel van het werk. Deel ook door de doorlooptijd: dat aandeel van de tijd heet flow efficiency (stroomrendement), en op kantoor is het vaak maar een paar procent. Houd de twee getallen naast elkaar, want een hoog aandeel van het werk en een klein aandeel van de tijd zeggen elk iets anders."
          ],
          "why": [
            "Het werk zelf is maar een deel van de tijd die een aanvraag onderweg is. Twee noemers geven twee verhalen: hoe nuttig het werk is, en hoe weinig van de tijd eraan besteed wordt."
          ],
          "simpler": [
            "Denk aan een reis van huis naar een vakantiebestemming. Het rijden zelf is maar een klein deel van de hele dag, want je staat ook in de file en wacht bij de grens. Tel je alleen het rijden, dan lijkt de reis veel korter dan hij voelde."
          ],
          "pictures": [
            {
              "id": "pm.analyse.valueadd.strip",
              "alt": "Stroom van de zeven stappen van een aanvraag, elk met zijn klasse en tijd: verspilling, waarde toevoegend of noodzakelijk."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "Je sorteert de kaart van een aanvraag bij de netbeheerder met de mensen die het werk doen. Ontvangen en registreren: verspilling, 0,25 uur (dezelfde gegevens opnieuw typen is overbewerking). Volledigheid controleren: verspilling, 0,5 uur (inspectie omdat 3 van de 10 aanvragen onvolledig zijn). Aansluiting ontwerpen: waarde toevoegend, 1,5 uur. Offerte schrijven: noodzakelijk, 0,5 uur (de netbeheerder moet een prijs geven). Klant accepteert: noodzakelijk, 0,25 uur. Monteurs inplannen: noodzakelijk, 0,25 uur. Datum bevestigen: noodzakelijk, 0,25 uur.\n\nVan de 3,5 uur is 1,5 uur waarde toevoegend (43%), 1,25 uur noodzakelijk (36%) en 0,75 uur verspilling (21%). Van de 72 uur doorlooptijd is 1,5 uur waarde toevoegend: 2,1%."
          },
          "ask": [
            "r0",
            "r1",
            "c1"
          ]
        },
        {
          "id": "care",
          "title": "Twee valkuilen bij het sorteren",
          "teach": [
            "Let op twee dingen. Verspilling zit in het ontwerp van de stap, niet in de persoon: zeg wat in de weg zit, niet wie het doet. En noodzakelijk is niet voor altijd: vraag of de eis van de eigenaar kan veranderen. Een controle die bestaat omdat er fouten zijn, is verspilling die je pas kunt schrappen als de oorzaak van de fouten weg is; tot dan blijft ze staan."
          ],
          "why": [
            "Een stap is zelden zomaar zinloos; hij is meestal een antwoord op een fout of een eis. Haal je hem weg zonder de oorzaak, dan komt het probleem terug."
          ],
          "simpler": [
            "Denk aan een emmer onder een lekkend dak. De emmer is eigenlijk verspilling, maar je haalt hem pas weg als het dak is gerepareerd. Eerst de oorzaak, dan pas weg met wat het gevolg opvangt."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Elke stap is nodig, anders stond hij er niet.”",
      "recall": [
        {
          "q": "Van de 3,5 uur werk is 1,5 uur waarde toevoegend. Welk percentage van de procestijd is dat?",
          "number": 42.9,
          "tolerance": 0.2,
          "unit": "%",
          "why": "1,5 ÷ 3,5 = 0,429, dus 42,9%. Dat is het aandeel van het werk, niet van de tijd.",
          "hint": "Deel 1,5 door 3,5."
        },
        {
          "q": "De doorlooptijd is 72 uur, waarvan 1,5 uur waarde toevoegend. Welk percentage van de doorlooptijd is dat, op één decimaal?",
          "options": [
            "0,2%",
            "2,1%",
            "21%",
            "43%"
          ],
          "answer": "2,1%",
          "why": "1,5 ÷ 72 = 0,0208, dus 2,1%. Dat getal toont hoe weinig van de tijd de klant iets krijgt waarvoor hij zou betalen."
        },
        {
          "q": "Een wettelijke veiligheidscontrole bij een aansluiting kost 0,5 uur en de klant betaalt er niet apart voor. Hoe sorteer je haar?",
          "options": [
            "Als waarde toevoegend, want de klant is er veiliger door",
            "Als verspilling, want de klant betaalt er niet voor en het kost de organisatie tijd",
            "Als noodzakelijk maar niet waarde toevoegend, want de wet vereist haar",
            "Als wachttijd, want de aansluiting ligt stil tot de controle klaar is"
          ],
          "answer": "Als noodzakelijk maar niet waarde toevoegend, want de wet vereist haar",
          "why": "Een wettelijke eis maakt een stap noodzakelijk, ook als de klant er niet apart voor betaalt. Verspilling zou kunnen als de wet verandert; tot dan blijft ze. Wachttijd is iets anders dan werk."
        },
        {
          "q": "Stap 2, de volledigheidscontrole, vangt elke week 30% onvolledige aanvragen af. Hoe sorteer je hem, en wat is het lange-termijnantwoord?",
          "options": [
            "Als verspilling die door fouten bestaat: haal eerst de oorzaak weg, dan kan de controle verdwijnen",
            "Als noodzakelijk, want zonder de controle komen onvolledige aanvragen in het ontwerp terecht en dat kost meer",
            "Als waarde toevoegend, want de klant is beschermd tegen een verkeerd ontwerp",
            "Als verspilling: schrap de controle nu, zodat de doorlooptijd korter wordt"
          ],
          "answer": "Als verspilling die door fouten bestaat: haal eerst de oorzaak weg, dan kan de controle verdwijnen",
          "why": "De controle bestaat omdat er onvolledige aanvragen zijn; ze is verspilling, maar blijft tot de oorzaak weg is. Meteen schrappen stuurt fouten door naar het ontwerp."
        }
      ],
      "practice": [
        {
          "q": "Welke vragen stel je om een stap uit de kaart te sorteren? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Zou de klant ervoor betalen als hij het zag?",
            "Staat de stap in de procedure?",
            "Verandert de stap het item of de dienst?",
            "Gaat de stap in één keer goed?",
            "Vindt de medewerker de stap belangrijk?"
          ],
          "answers": [
            "Zou de klant ervoor betalen als hij het zag?",
            "Verandert de stap het item of de dienst?",
            "Gaat de stap in één keer goed?"
          ],
          "why": "Deze drie vragen vormen samen de definitie van waarde toevoegend. Een plek in de procedure en het oordeel van de medewerker zeggen niets over wat de klant krijgt."
        },
        {
          "q": "Een collega gebruikt woorden uit de kaart die je niet kent. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Waarde toevoegend",
              "De klant zou ervoor betalen en het gaat in één keer goed"
            ],
            [
              "Noodzakelijk maar niet waarde toevoegend",
              "De klant betaalt er niet voor, maar wet of contract eist het"
            ],
            [
              "Verspilling",
              "Niet nodig voor de klant en niet vereist"
            ],
            [
              "Doorlooptijd",
              "De tijd van aanvraag tot klaar, wachten inbegrepen"
            ]
          ],
          "why": "Waarde toevoegend is wat de klant wil, noodzakelijk is wat een eis oplegt en verspilling is de rest. De doorlooptijd is de hele tijd, ook het wachten."
        }
      ],
      "situation": {
        "scene": "Je sorteert de kaart met de planners. De planner van stap 1 zegt: “Mijn stap is verspilling, zegt je lijst? Ik doe dit al twintig jaar. Wil je dat ik ontslag neem?”",
        "ask": "Wat zeg je?",
        "model": "“Nee, het gaat niet over jou. De stap, dezelfde gegevens opnieuw typen, kost tijd waar de klant niets van merkt; dat zit in het ontwerp van het proces. Jouw werk blijft nodig. Ik wil met jou kijken hoe we het typen weghalen zodat je tijd overhoudt voor wat de klant wel waardeert.”",
        "rubric": [
          "Scheidt de stap van de persoon",
          "Zegt wat de klant er niet van merkt",
          "Biedt aan samen te verbeteren"
        ],
        "pushback": {
          "lines": [
            "“Maar mijn stap is wel nodig, anders hebben we geen dossier.”",
            "“Jullie meten alleen wat de klant ziet. Het intern werk telt dan niet.”"
          ],
          "model": "“Het dossier is nodig, het typen is dat niet: gaan de gegevens uit het formulier rechtstreeks het systeem in, dan blijft het dossier. En intern werk telt: het is noodzakelijk als het vereist is. We schrappen niets zonder te vragen wat het nodig maakt.”",
          "rubric": [
            "Scheidt dossier van typen",
            "Erkent noodzakelijk intern werk",
            "Belooft vragen te stellen vóór schrappen"
          ]
        }
      },
      "sayIt": "Leg een planner in 60 seconden uit hoe je een stap als waarde toevoegend, noodzakelijk of verspilling sorteert, zonder dat het over de persoon gaat.",
      "terms": [
        {
          "term": "Waarde toevoegend",
          "def": "Een stap waarvoor de klant zou betalen, die het item of de dienst verandert en in één keer goed gaat."
        },
        {
          "term": "Noodzakelijk maar niet waarde toevoegend",
          "def": "Een stap die de klant niet zou betalen maar die vereist is door wet, veiligheid of contract."
        }
      ]
    },
    {
      "id": "pm.analyse.waiting",
      "gist": "Het werk wacht waar het sneller aankomt dan het vertrekt of tot een batch vol is; een WIP-limiet alleen verplaatst de wachttijd.",
      "title": "Waar het werk wacht",
      "pre": [
        {
          "q": "In de overdracht naar ontwerp wacht een aanvraag gemiddeld 28,8 uur. Ontwerp pakt nieuwe aanvragen één keer per week, op maandag, op. Wat verklaart een deel van die wachttijd?",
          "options": [
            "Het aantal stappen in de kaart, want iedere stap kost een dag",
            "Het feit dat ontwerp nieuwe aanvragen niet graag oppakt",
            "De klant die te traag reageert, want de aanvraag ligt stil tot de klant antwoordt",
            "Het batchen: bij een wekelijkse overdracht wacht een aanvraag gemiddeld een halve week"
          ],
          "answer": "Het batchen: bij een wekelijkse overdracht wacht een aanvraag gemiddeld een halve week",
          "why": "Bij een wekelijkse batch wacht een aanvraag gemiddeld de helft van de tussentijd. Een trage klant hoort bij een andere stap, het aantal stappen zegt niets over wachten, en motivatie is een gok."
        }
      ],
      "parts": [
        {
          "id": "mostly",
          "title": "Doorlooptijd is vooral wachten",
          "teach": [
            "Doorlooptijd is de tijd van aanvraag tot klaar, wachten inbegrepen. De bewerkingstijd is alleen het werk zelf. In de kaart van zeven stappen uit Measure is de doorlooptijd 72 uur en de bewerkingstijd 3,5 uur. Dat laat 68,5 uur wachten over: 95% van de doorlooptijd. Het proces werkt dus maar een klein deel van de tijd; de rest ligt stil."
          ],
          "why": [
            "Een aanvraag wordt maar een klein deel van de tijd bewerkt en ligt de rest stil. Wachten verkorten levert daarom veel meer op dan het werk zelf sneller doen."
          ],
          "simpler": [
            "Denk aan een pakket dat per post komt. Onderweg wordt het maar kort gesorteerd en bezorgd, en de meeste dagen ligt het in een depot of een wagen. De reis duurt lang door het wachten, niet door het werk."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rank",
          "title": "Waar wacht het langst",
          "teach": [
            "Zet de wachttijden per stap op een rij en rangschik ze van groot naar klein, zoals in een pareto (de grafiek met de grootste oorzaak eerst): 28,8 uur voor ontwerp, 16 uur voor de controle, en de overige vier samen 23,7 uur. De twee grootste, 44,8 uur, zijn 65% van het wachten. Begin daar."
          ],
          "why": [
            "Wachttijden verschillen sterk in grootte, en de tijd die je wint is de wachttijd die je weghaalt. Eén ingreep bij een grote wachttijd haalt veel uren weg, dezelfde moeite bij een kleine maar weinig."
          ],
          "simpler": [
            "Denk aan een verhuizing met een volle auto. Je pakt eerst de grootste kasten, niet de kleine doosjes. Zo is de auto het snelst leeg, en de kleine dingen bewaar je voor het eind."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "batch",
          "title": "Rijen en batches",
          "teach": [
            "Werk wacht om twee redenen: het komt sneller aan dan het vertrekt, of het wordt vastgehouden tot een batch vol is. Een batch is een groep werk die samen wordt doorgegeven. Elke overdracht is een rij: het werk ligt bij de een en wacht tot de ander eraan toe is. Meer overdrachten betekent meer rijen. Kijk bij elke grote wachttijd naar twee dingen: hoe het werk wordt overgedragen en of de volgende stap genoeg capaciteit heeft.",
            "Batchen rekent eenvoudig. Komen aanvragen gelijkmatig binnen en pakt ontwerp ze eens per week op, dan wacht een aanvraag gemiddeld de helft van vijf werkdagen: 2,5 dagen, 20 uur. Bij een dagelijkse overdracht is het een halve dag, 4 uur. In een wachttijd van 28,8 uur zit dus 20 uur batch; de overige 8,8 uur is echte rij. Dagelijks overdragen scheelt 16 uur."
          ],
          "why": [
            "Werk dat sneller aankomt dan het vertrekt, hoopt zich op. Werk dat op een groep wacht, ligt stil terwijl de volgende stap misschien al vrij is.",
            "Bij een vaste overdrachtsdag komen aanvragen verspreid over de week binnen. Wie vlak ervoor komt, wacht kort, wie er net na komt de hele week, dus gemiddeld de helft."
          ],
          "simpler": [
            "Denk aan een wasstraat met een rij auto’s. De auto’s staan stil, niet omdat het wassen lang duurt, maar omdat er maar één tegelijk naar binnen kan. Een rij ontstaat waar werk sneller aankomt dan het kan vertrekken.",
            "Denk aan een bus die één keer per dag rijdt. Wie net na vertrek aankomt, wacht de hele dag, wie net ervoor komt wacht bijna niet. Gemiddeld wacht iedereen dus de helft van de tussentijd."
          ],
          "example": {
            "kind": "worked",
            "text": "In de kaart van zeven stappen is de wachttijd voor ontwerp 28,8 uur: de 3,6 dagen uit Measure, omgerekend in uren van acht, 3,6 × 8 = 28,8. Ontwerp pakt aanvragen op maandag op. Een wekelijkse overdracht geeft 2,5 dagen of 20 uur batchwachttijd; de overige 8,8 uur is rij.\n\nDagelijks overdragen laat gemiddeld 4 uur batchwachttijd over: 8,8 + 4 = 12,8 uur. Dat is 16 uur minder en de doorlooptijd gaat van 72 naar 56 uur, 7 dagen. Het kost een afspraak, geen mensen."
          },
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "cap",
          "title": "Een limiet verplaatst de rij",
          "teach": [
            "Een limiet op het werk in uitvoering (WIP-limiet, van work in progress) alleen verplaatst de wachttijd. Little’s wet zegt: doorlooptijd = werk in uitvoering gedeeld door doorvoer, het aantal aanvragen dat per week klaar komt. Bij familie C (een groep gelijksoortige aanvragen): 120 open aanvragen en 30 per week is 4 weken. Begrens je ontwerp op 60 open aanvragen en blijft de doorvoer 30, dan wachten de andere 60 vóór de begrenzing: de klant wacht nog steeds 4 weken.",
            "Een limiet maakt de rij zichtbaar en dwingt tot een keuze. De doorlooptijd daalt pas als de doorvoer stijgt of de instroom daalt."
          ],
          "why": [
            "Little’s wet zegt dat wachttijd volgt uit hoeveel er open staat en hoeveel er per week klaar komt. Verplaats je werk naar vóór de limiet, dan blijft het open staan en verandert er voor de klant niets.",
            "Een limiet verandert niet hoeveel er binnenkomt of klaar komt. Alleen die twee bepalen de totale wachttijd."
          ],
          "simpler": [
            "Denk aan een winkel met een paar kassa’s. De rij staat buiten of binnen, maar de klanten wachten even lang, want de kassa’s verwerken evenveel mensen. Pas als er een kassa bij komt of minder klanten binnenkomen, wordt het wachten korter.",
            "Denk aan een bad dat vol loopt terwijl de afvoer traag werkt. Een hekje in het bad houdt het water niet weg, het staat gewoon aan een andere kant. Alleen een snellere afvoer of een kleinere kraan helpt."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Zet een limiet op het aantal open aanvragen, dan is de doorlooptijd vanzelf korter.”",
      "recall": [
        {
          "q": "De doorlooptijd is 72 uur, de bewerkingstijd 3,5 uur. Welk percentage van de doorlooptijd is wachten, op één decimaal?",
          "number": 95.1,
          "tolerance": 0.2,
          "unit": "%",
          "why": "72 − 3,5 = 68,5 uur wachten en 68,5 ÷ 72 = 0,951, dus 95,1%. Het is het complement van het aandeel werk.",
          "hint": "Trek de bewerkingstijd af van 72 en deel door 72."
        },
        {
          "q": "Aanvragen komen gelijkmatig binnen en ontwerp pakt ze één keer per week op, over vijf werkdagen. Hoeveel werkdagen wacht een aanvraag gemiddeld op de batch?",
          "options": [
            "1 werkdag",
            "2,5 werkdagen",
            "4 werkdagen",
            "5 werkdagen"
          ],
          "answer": "2,5 werkdagen",
          "why": "De helft van vijf werkdagen is 2,5 werkdagen. Wie net na de overdracht binnenkomt wacht vijf dagen, wie er net voor komt bijna niets."
        },
        {
          "q": "Familie C heeft 120 open aanvragen en een doorvoer van 30 per week. Je begrenst ontwerp op 60 open aanvragen; de doorvoer blijft 30 en de rest wacht vóór de begrenzing. Wat gebeurt er met de doorlooptijd voor de klant?",
          "options": [
            "Hij daalt naar 2 weken, want ontwerp heeft nog maar de helft",
            "Hij blijft ongeveer 4 weken: de rij in ontwerp halveert, maar 60 aanvragen wachten ervoor",
            "Hij stijgt, want ontwerp werkt met minder aanvragen tegelijk",
            "Hij daalt naar 3 weken, het gemiddelde van de oude en nieuwe rij, omdat de rij in ontwerp halveert"
          ],
          "answer": "Hij blijft ongeveer 4 weken: de rij in ontwerp halveert, maar 60 aanvragen wachten ervoor",
          "why": "Little’s wet: 120 ÷ 30 = 4 weken. De begrenzing verplaatst 60 aanvragen naar vóór ontwerp en de doorvoer is gelijk, dus de klant wacht nog steeds 4 weken. Alleen hogere doorvoer of lagere instroom verkort de tijd."
        },
        {
          "q": "De wachttijden vóór de stappen zijn 16 uur (controle), 28,8 uur (ontwerp), 6 uur (offerte), 8 uur (akkoord), 6 uur (inplannen) en 3,7 uur (bevestigen). Welke twee analyseer je eerst, en waarom?",
          "options": [
            "De twee kleinste, want die zijn het snelst op te lossen",
            "Het akkoord van de klant en de offerte, want die zijn buiten het team",
            "De zes wachttijden in de volgorde van het proces, zodat niets wordt gemist",
            "Ontwerp en controle: samen 44,8 van de 68,5 uur wachten, dus 65%"
          ],
          "answer": "Ontwerp en controle: samen 44,8 van de 68,5 uur wachten, dus 65%",
          "why": "Zoals in een pareto: de twee grootste wachttijden dragen 65% van het wachten. De kleinste eerst levert weinig, wat buiten het team ligt is niet de eerste keus en zes tegelijk verspreidt de inzet."
        }
      ],
      "practice": [
        {
          "q": "Waarom wacht werk in een proces? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het komt sneller aan dan het vertrekt",
            "Het werk wordt te langzaam gedaan",
            "Er zijn te weinig stappen in de kaart",
            "De klant bestelt te vaak",
            "Het wordt vastgehouden tot een batch vol is"
          ],
          "answers": [
            "Het komt sneller aan dan het vertrekt",
            "Het wordt vastgehouden tot een batch vol is"
          ],
          "why": "Werk wacht omdat het sneller aankomt dan het vertrekt of omdat het op een batch wacht. Een trage uitvoering, het aantal stappen of de bestelfrequentie verklaren het wachten niet."
        },
        {
          "q": "Zet de stappen om een grote wachttijd te onderzoeken op een verstandige volgorde.",
          "kind": "order",
          "items": [
            "Zet de wachttijden per stap op een rij",
            "Rangschik ze van groot naar klein",
            "Kies de grootste of de twee grootste",
            "Kijk hoe het werk daar wordt overgedragen en of de volgende stap capaciteit heeft"
          ],
          "why": "Eerst zet je de wachttijden op een rij, dan rangschik je ze, dan kies je de grootste en pas daarna zoek je de oorzaak."
        }
      ],
      "situation": {
        "scene": "Het team ziet de wachtrij voor ontwerp en wil een limiet: “Maximaal 20 open aanvragen in ontwerp, dan is het opgelost.” Het ontwerpteam heeft dezelfde capaciteit als nu.",
        "ask": "Wat zeg je?",
        "model": "“Een limiet maakt de rij zichtbaar, en dat is al iets. Maar met dezelfde capaciteit gaat de doorvoer niet omhoog, dus de aanvragen wachten dan vóór de limiet; de klant merkt niets. Laten we naast de limiet kijken naar de wekelijkse overdracht en de onvolledige aanvragen, want die kosten wel tijd.”",
        "rubric": [
          "Erkent wat de limiet wel doet",
          "Legt uit dat de wachttijd verplaatst",
          "Wijst op batch en onvolledig als echte oorzaken"
        ],
        "pushback": {
          "lines": [
            "“Zonder limiet loopt ontwerp over. We moeten ergens beginnen.”",
            "“De klanten merken er toch niets van als de rij verplaatst? Dan is het alleen mijn probleem.”"
          ],
          "model": "“Beginnen met een limiet kan, mits we erbij zeggen dat de klant er nog niets van merkt, en we de dagelijkse overdracht binnen twee weken proberen. Dan haalt het team het probleem uit de rij, niet alleen uit uw zicht.”",
          "rubric": [
            "Accepteert de limiet als begin",
            "Zegt eerlijk dat de klant er niets van merkt",
            "Plant de echte maatregel binnen twee weken"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een limiet op het aantal open aanvragen alleen de wachttijd verplaatst, en wat de doorlooptijd wel korter maakt.",
      "terms": [
        {
          "term": "Batchen",
          "def": "Werk vasthouden tot er genoeg is om het samen over te dragen of te verwerken, bijvoorbeeld eens per week."
        },
        {
          "term": "WIP-limiet",
          "def": "Een bovengrens aan het aantal open items in een stap; hij maakt de rij zichtbaar maar verkort de doorlooptijd niet zelf."
        },
        {
          "term": "Overdracht",
          "def": "Het moment waarop werk van de ene persoon of afdeling naar de volgende gaat, elke keer een rij."
        }
      ]
    },
    {
      "id": "pm.analyse.constraint",
      "gist": "De bottleneck in een proces met mensen herken je aan de rij ervoor; boven 80 tot 85% bezetting wachten werk en mensen snel veel langer.",
      "title": "De bottleneck in een proces met mensen",
      "pre": [
        {
          "q": "Het ontwerpteam heeft 84 uur capaciteit per week en een vraag van 75 uur. Een teamlid zegt: “Dan zit er 9 uur lucht in, dus het loopt prima.” Wat is de beste reactie?",
          "options": [
            "Dat klopt: zolang de vraag onder de capaciteit blijft, komt er geen rij",
            "Dat de capaciteit moet worden verhoogd tot 100% van de vraag",
            "Dat bij een bezetting van 89% en wisselende aanvragen de wachttijd al fors oploopt",
            "Dat 9 uur lucht te weinig is omdat ontwerp wekelijks uitvalt"
          ],
          "answer": "Dat bij een bezetting van 89% en wisselende aanvragen de wachttijd al fors oploopt",
          "why": "Bij wisselende aanvragen en aankomsten loopt de wachttijd vóór 100% al fors op. Capaciteit gelijk aan de vraag is niet het doel, en een wekelijkse uitval is niet gegeven."
        }
      ],
      "parts": [
        {
          "id": "find",
          "title": "De bottleneck vinden",
          "teach": [
            "In een proces met mensen is de bottleneck de stap met de minste capaciteit ten opzichte van de vraag. Je herkent hem aan de rij ervoor, een hoge bezetting en stappen erna die op hem wachten. Capaciteit is mensen maal productieve uren per week; bezetting is de vraag in uren gedeeld door de capaciteit. Familie C ontwerp (een groep gelijksoortige aanvragen): drie ontwerpers met 28 productieve uren geven 84 uur; 30 aanvragen per week van 2,5 uur is 75 uur; bezetting 89%."
          ],
          "why": [
            "De stap met de minste capaciteit bepaalt hoeveel het hele proces kan afleveren. Alles ervoor hoopt zich op, en alles erna wacht op wat hij doorgeeft."
          ],
          "simpler": [
            "Denk aan een trechter in de keuken. Het smalste stuk bepaalt hoeveel er per minuut doorheen gaat. Boven de smalle plek staat de vloeistof te wachten, eronder druppelt het."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "kingman",
          "title": "Waarom een rij explodeert",
          "teach": [
            "Waarom groeit een rij al ruim vóór 100% bezetting? Kingman, een onderzoeker van wachtrijen, zegt het in woorden: de gemiddelde wachttijd groeit met bezetting gedeeld door (1 − bezetting), maal de variatie, maal de bewerkingstijd. Variatie is hoe sterk aanvragen verschillen en in golven komen. Die eerste factor is 1 bij 50%, 4 bij 80%, 9 bij 90% en 19 bij 95%.",
            "Van 80 naar 90% wordt de wachttijd dus 9 ÷ 4 = 2,25 keer zo lang. Veel mensen merken problemen vanaf 80 tot 85%; het is een vuistregel."
          ],
          "why": [
            "Hoe voller een proces, hoe kleiner de ruimte om een piek op te vangen. Daarom neemt de wachttijd steeds sneller toe naarmate de bezetting 100% nadert.",
            "Bij 80% is er nog speling om een golf op te vangen, bij 90% bijna niet meer. Dat verschil zie je in de factor, die ruim verdubbelt."
          ],
          "simpler": [
            "Denk aan een snelweg. Is hij halfvol, dan rijdt het verkeer door. Zit hij bijna vol, dan veroorzaakt één remlicht een file die lang blijft staan. Hoe voller, hoe minder ruimte om een verstoring op te vangen.",
            "Denk aan een agenda. Met een paar lege uren per dag past een onverwachte afspraak. Is hij tot de rand gevuld, dan schuift elk extra ding alles door, en het inhalen duurt lang."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "lift",
          "title": "Drie wegen naar meer doorvoer",
          "teach": [
            "Wat doe je met de bottleneck? Drie wegen. Hem verhogen, met de vijf focusstappen van Goldratt: vind hem, benut hem, richt de rest erop in, vergroot hem, begin opnieuw. Benut hem betekent: laat hem geen tijd besteden aan werk dat een ander kan doen. Verspilling eromheen weghalen, zoals herwerk dat zijn tijd opeet. Of de variatie verlagen, bijvoorbeeld met een snelle baan voor standaardaanvragen. Kies op kosten en snelheid: eerst verspilling en variatie, capaciteit toevoegen als laatste, tenzij de vraag boven de capaciteit ligt."
          ],
          "why": [
            "Een uur verloren bij de bottleneck is een uur verloren voor het hele proces. Zijn tijd vrijmaken met minder verspilling en variatie verhoogt de output meteen. Capaciteit toevoegen doet hetzelfde, maar kost geld en maanden."
          ],
          "simpler": [
            "Denk aan een volle afwas voordat je een tweede vaatwasser koopt. Eerst haal je de vuile pannen weg die niet in de machine hoeven en laad je slimmer in. Pas als het dan nog niet past, koop je een extra machine."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "Eén expert als bottleneck",
          "teach": [
            "Een uitzondering: de bottleneck is één expert. Capaciteit aannemen kost zes maanden. Benut hem dan: haal alles bij hem weg wat anderen kunnen doen, bescherm zijn tijd tegen overleg, laat alleen volledige dossiers bij hem aankomen. Zet de rest van het proces in dienst van zijn ritme. Leg zijn kennis vast en leid een tweede op; en erken het risico dat hij ziek of weg is. Dat is verhogen via training, niet via de werving."
          ],
          "why": [
            "Een expert aannemen duurt maanden, en zijn tijd bepaalt wat het proces aflevert. Elk uur dat hij aan iets anders besteedt, gaat rechtstreeks van de doorvoer af."
          ],
          "simpler": [
            "Denk aan een chirurg in een ziekenhuis. Hij vult niet de dossiers in die een assistent kan doen. Zijn tijd is het schaarse, en alles eromheen wordt ingericht zodat hij kan opereren."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie B, nieuwe woonwijken: 90 aanvragen per jaar, doorlooptijd 120 dagen, elk project anders. Alle ontwerpen worden getekend door één senior ingenieur, gemiddeld 12 uur per project. Hij heeft 1.000 productieve uren per jaar. De sponsor wil een tweede ingenieur aannemen, wat zes maanden duurt: “Dan lossen we het op.”",
            "ask": "Wat is de bezetting van de ingenieur, en wat doe je in de zes maanden?",
            "reveal": "Vraag: 90 × 12 = 1.080 uur; capaciteit 1.000 uur. Bezetting 1.080 ÷ 1.000 = 108%: de vraag ligt boven de capaciteit, dus de rij groeit zonder grens, en dat past bij 120 dagen en stijgend. Hij is de bottleneck.\n\nIn de zes maanden benut je hem: haal 2 uur routinecontrole per project bij hem weg (naar de ontwerpers), dan is het 10 uur per project en 900 uur, 90%. Bescherm 150 uur van zijn jaar tegen overleg en bijkomend werk: capaciteit 1.150, bezetting 900 ÷ 1.150 = 78%. Dat is nog steeds hoog voor wisselende projecten, dus de tweede ingenieur blijft nodig. Je leidt een ontwerper op als reserve. Wachten op de werving laat de rij groeien."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We zitten op 90%, dat is toch efficiënt?”",
      "recall": [
        {
          "q": "Drie ontwerpers met 28 productieve uren geven 84 uur capaciteit. De vraag is 30 aanvragen van 2,5 uur. Welke bezetting is dat, in procenten op één decimaal?",
          "number": 89.3,
          "tolerance": 0.2,
          "unit": "%",
          "why": "30 × 2,5 = 75 uur en 75 ÷ 84 = 0,893, dus 89,3%. Vraag gedeeld door capaciteit.",
          "hint": "Bereken eerst de vraag in uren en deel door 84."
        },
        {
          "q": "De bezetting van het ontwerpteam stijgt van 80% naar 90%, bij gelijke variatie. Wat gebeurt er ruwweg met de gemiddelde wachttijd?",
          "options": [
            "Hij stijgt met een achtste, evenredig met de bezetting",
            "Hij wordt ruim twee keer zo lang: de factor gaat van 4 naar 9",
            "Hij blijft stabiel tot de bezetting 100% bereikt",
            "Hij stijgt met 10%, evenveel als de bezetting"
          ],
          "answer": "Hij wordt ruim twee keer zo lang: de factor gaat van 4 naar 9",
          "why": "De factor bezetting ÷ (1 − bezetting) gaat van 0,8 ÷ 0,2 = 4 naar 0,9 ÷ 0,1 = 9: 2,25 keer. Evenredig of stabiel tot 100% is de intuïtie die Kingman corrigeert."
        },
        {
          "q": "Ontwerp is de bottleneck op 89%. Een op de vijf aanvragen komt terug en kost zes uur ontwerptijd per week. Een extra ontwerper duurt zes maanden. Wat is de beste eerste stap?",
          "kind": "best",
          "options": [
            "De terugkomers bij binnenkomst tegenhouden: dat geeft zes uur vrij en brengt de bezetting naar 82% binnen weken",
            "Een snelle baan voor standaardaanvragen opzetten om de variatie te verlagen",
            "Een limiet van 20 open aanvragen op ontwerp zetten om de rij te beperken",
            "Wachten op de extra ontwerper, want capaciteit lost een bottleneck definitief op, ook al duurt het zes maanden"
          ],
          "answer": "De terugkomers bij binnenkomst tegenhouden: dat geeft zes uur vrij en brengt de bezetting naar 82% binnen weken",
          "close": "Een snelle baan voor standaardaanvragen opzetten om de variatie te verlagen",
          "why": "Terugkomers weghalen kost weinig, werkt binnen weken en haalt de bezetting van 89% naar 82%. De snelle baan is het naaste alternatief en wint als de variatie de hoofdoorzaak is en de terugkomers klein; een limiet verplaatst de wachttijd en wachten verspilt zes maanden."
        },
        {
          "q": "Eén senior ingenieur is de bottleneck voor familie B: 108% bezet. De sponsor wil wachten op de nieuwe werving. Wat is de eerste stap?",
          "options": [
            "Alle aanvragen sneller laten doorlopen zodat er minder bij hem blijft liggen en zijn rij korter wordt",
            "De projecten van familie B tijdelijk stoppen tot de nieuwe ingenieur er is",
            "Hem meer uren laten werken, want de vraag ligt boven zijn capaciteit",
            "Zijn tijd beschermen en alles wegnemen wat anderen kunnen doen, terwijl een tweede wordt opgeleid"
          ],
          "answer": "Zijn tijd beschermen en alles wegnemen wat anderen kunnen doen, terwijl een tweede wordt opgeleid",
          "why": "Benutten en inrichten op zijn ritme is de eerste stap bij een bottleneck van één persoon. Stoppen veroorzaakt schade, extra uren zijn niet houdbaar en sneller doorsturen vergroot zijn rij."
        }
      ],
      "practice": [
        {
          "q": "Je zoekt in een proces met mensen naar de stap die de doorvoer bepaalt. Waaraan herken je die bottleneck? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een rij van werk ervoor",
            "Een hoge bezetting",
            "De stap die het langst duurt",
            "Stappen erna die op hem wachten",
            "De minste capaciteit ten opzichte van de vraag"
          ],
          "answers": [
            "Een rij van werk ervoor",
            "Een hoge bezetting",
            "Stappen erna die op hem wachten",
            "De minste capaciteit ten opzichte van de vraag"
          ],
          "why": "Een bottleneck herken je aan de rij ervoor, de hoge bezetting, wachtende stappen erna en de laagste capaciteit voor de vraag. Een stap kan lang duren zonder dat er een rij staat."
        },
        {
          "q": "Een collega gebruikt woorden over rijen die je niet kent. Koppel elk begrip aan zijn omschrijving.",
          "kind": "match",
          "pairs": [
            [
              "Bezetting",
              "De vraag in uren gedeeld door de capaciteit"
            ],
            [
              "Capaciteit",
              "Mensen maal productieve uren per week"
            ],
            [
              "Bottleneck",
              "De stap met de minste capaciteit ten opzichte van de vraag"
            ],
            [
              "Variatie",
              "Hoe sterk aanvragen verschillen en in golven komen"
            ]
          ],
          "why": "Bezetting is vraag gedeeld door capaciteit, en capaciteit is mensen maal uren. De bottleneck is de smalste stap en variatie is de ongelijkheid van de aanvragen."
        }
      ],
      "situation": {
        "scene": "De teamleider ontwerp zegt trots: “Mijn team zit op 90% bezetting. Dat is efficiënt.” De doorlooptijd voor familie C is 20 dagen en klanten klagen over wachten.",
        "ask": "Wat zeg je?",
        "model": "“Het team doet zijn best, en 90% laat zien dat niemand stilzit. Maar bij 90% is de factor in wachttijd 9 tegen 4 bij 80%: meer dan twee keer zo veel wachten. Laten we kijken welke 6 uur herwerk we uit het team kunnen halen, dan komt het onder de 85% zonder dat iemand extra hoeft te werken.”",
        "rubric": [
          "Waardeert de inzet van het team",
          "Noemt het getal 9 tegen 4",
          "Biedt een weg zonder extra werk"
        ],
        "pushback": {
          "lines": [
            "“Mensen die niet bezet zijn, kosten geld. De directie wil hoge bezetting.”",
            "“Die formule is theorie. In de praktijk loopt het prima.”"
          ],
          "model": "“Ruimte kost geld, dat klopt, maar wachten kost de klant dagen en ons klachten. Laten we beide getallen naast elkaar leggen voor de directie. En het is een vuistregel: kijk naar de rij die u nu ziet, dat is de formule in de praktijk.”",
          "rubric": [
            "Erkent dat ruimte geld kost",
            "Legt de kosten van wachten ernaast",
            "Wijst op de rij als bewijs"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom een bezetting van 90% een lange wachttijd geeft en wat je daaraan doet.",
      "terms": [
        {
          "term": "Bottleneck",
          "def": "De stap met de minste capaciteit ten opzichte van de vraag; hij bepaalt hoeveel het hele proces aflevert."
        },
        {
          "term": "Bezetting",
          "def": "De vraag gedeeld door de capaciteit van een stap, als percentage."
        },
        {
          "term": "Vijf focusstappen",
          "def": "Goldratts volgorde voor een bottleneck: vinden, benutten, de rest eraan onderschikken, verhogen, opnieuw beginnen."
        }
      ]
    },
    {
      "id": "pm.analyse.future",
      "gist": "Voor Improve kies je weinig grote stappen die de hele stroom raken; ruimte kost geld en koopt doorlooptijd, en de businesscase wordt eerst bijgewerkt.",
      "title": "Van analyse naar toekomstbeeld",
      "pre": [
        {
          "q": "Crewplanning is 11% van de te late aanvragen en de planners willen die stap 10% sneller maken. Ontwerp is de bottleneck en ligt ervoor. Wat is het probleem met dit voorstel?",
          "options": [
            "Een stap die 11% van het probleem is, is te klein om aan te pakken",
            "Planners hebben er geen tijd voor omdat ze al vol zitten",
            "Een snellere stap na de bottleneck verbetert een lokaal getal maar niet de doorlooptijd voor de klant",
            "Het levert te weinig geld op om een business case te rechtvaardigen, en het besluit is toch al door de directie genomen"
          ],
          "answer": "Een snellere stap na de bottleneck verbetert een lokaal getal maar niet de doorlooptijd voor de klant",
          "why": "De doorvoer wordt door de bottleneck bepaald; sneller werken erna laat de klant niet sneller bedienen. Tijd, grootte en geld zijn bijzaken bij deze vraag."
        }
      ],
      "parts": [
        {
          "id": "local",
          "title": "Weinig grote stappen",
          "teach": [
            "Analyse eindigt met de keuze wat Improve gaat aanpakken. Valkuil: lokaal optimaliseren, een stap sneller maken die de stroom niet begrenst. Dat verbetert een getal van een afdeling en de doorlooptijd niet. Kijk naar de hele stroom van aanvraag tot afleveren en kies weinig grote stappen: een paar die de stroom veranderen, in plaats van veel kleine, want elke actie kost afstemming en het team heeft maar een beperkte aandacht.",
            "Vragen voor de toekomstige situatie, het ontwerp van hoe het proces straks loopt (naar Rother en Shook): in welk tempo vraagt de klant (takt, het ritme van de vraag)? Waar kun je een doorlopende stroom maken, zonder wachten tussen stappen, bijvoorbeeld door twee overdrachten te schrappen? Waar heb je trekken nodig, met een signaal dat de volgende stap ruimte heeft, in plaats van duwen? Op welk ene punt plan je het werk (de pacemaker)?"
          ],
          "why": [
            "Verbeter je een stap die de stroom niet begrenst, dan verandert er voor de klant niets. De doorlooptijd wordt bepaald door waar het werk het langst wacht.",
            "Overdrachten, rijen en duwen zijn de plekken waar werk wacht. Door daar de stroom te veranderen pak je de oorzaak aan en niet een symptoom."
          ],
          "simpler": [
            "Denk aan een tolweg met één geopend loket. Een snellere betaalautomaat verderop in de straat helpt niet: de rij staat bij het loket. Verbeter dus wat de stroom echt begrenst.",
            "Denk aan een verkeersplein. Een rotonde laat het verkeer doorstromen, waar een kruispunt met stoplichten het steeds laat stoppen. Het ontwerp van de kruising bepaalt hoe vaak je moet wachten."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "space",
          "title": "Ruimte kost geld",
          "teach": [
            "Ruimte kost geld en koopt doorlooptijd. Het ontwerpteam heeft 75 uur vraag. Op 89% bezetting (84 uur) is de wachtfactor, hoe sterk de wachttijd met de bezetting oploopt, 8,3; op 80% (93,75 uur nodig) is hij 4: ongeveer de helft. Dat zijn 9,75 uur extra, 0,35 fte (fulltime-equivalent: één voltijdmedewerker is 1 fte) bij 28 uur per fte: bij € 95.000 per fte ongeveer € 33.000 per jaar. Leg beide getallen aan de sponsor voor: wat de ruimte kost en wat de klant wint."
          ],
          "why": [
            "Extra ruimte betekent extra mensen of uren, en die kosten geld. Daar staat tegenover dat de wachttijd bij lagere bezetting sterk daalt, dus de sponsor weegt twee getallen."
          ],
          "simpler": [
            "Denk aan een restaurant met een paar lege tafels. Ze kosten huur, maar gasten staan niet in de rij en blijven terugkomen. Een bomvol restaurant levert meer per stoel, maar wie moet wachten loopt weg. De eigenaar kent beide kanten."
          ],
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "De businesscase bijwerken",
          "teach": [
            "Werk de businesscase bij vóór Improve begint. Een businesscase zet op een rij wat Improve oplevert en kost: de winst per oorzaak (dagen maal volume maal waarde), de kosten van Improve, de risico’s en de gevoeligheid (wat er gebeurt als een aanname minder uitpakt). Houdt de case niet meer, zeg dat dan nu, voor geld is uitgegeven: een eerlijke stop bij de fasepoort kost veel minder dan een mislukt Improve."
          ],
          "why": [
            "Na Analyse weet je meer dan bij Define: de oorzaken en hun omvang zijn gemeten. Daarom klopt de oude case waarschijnlijk niet meer."
          ],
          "simpler": [
            "Denk aan een verbouwing waarvan je de offerte laat herzien nadat de aannemer de muren heeft opengemaakt. Nu zie je wat er echt zit, en het budget van daarvoor klopt niet meer."
          ],
          "example": {
            "kind": "faded",
            "text": "Familie C heeft een doorlooptijd van 20 werkdagen. Improve heeft 60 dagen werk en maximaal € 40.000 per jaar. Vier kandidaten: 1. Controle en verplichte tekening bij binnenkomst: 10 dagen werk, doorlooptijd ongeveer 1,0 dag korter. 2. Dagelijkse in plaats van wekelijkse overdracht aan ontwerp: 3 dagen werk, 2,0 dagen korter. 3. Crewplanning 10% sneller: 30 dagen werk, 0,2 dag korter. 4. 0,35 fte extra ontwerp: € 33.000 per jaar, 0,6 dag korter.",
            "ask": "Wat beveel je aan dat Improve doet, en wat zet je in de bijgewerkte businesscase?",
            "reveal": "Kies 2 en 1: samen 13 dagen werk en geen terugkerende kosten, en 3,0 dagen korter, van 20 naar 17 dagen. Dat zijn twee grote stappen die de stroom veranderen. Kandidaat 3 is lokale optimalisatie: crewplanning ligt na de bottleneck en kost 30 dagen voor 0,2 dag. Kandidaat 4 bewaar je als vervolgstap: € 33.000 per jaar voor 0,6 dag.\n\nIn de businesscase: doorlooptijd van 20 naar 17 dagen voor 13 dagen werk (van de 60), met de aannames erbij (het effect per maatregel komt uit schattingen en wordt in de pilot gemeten) en de gevoeligheid: als maatregel 1 maar 0,5 dag levert, is het 17,5 dag. Kandidaat 4 staat erin als optie met zijn kosten, ter beslissing."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Pak alles aan, elke verbetering telt.”",
      "recall": [
        {
          "q": "Improve heeft 60 dagen werk en maximaal € 40.000 per jaar. Kandidaten: controle bij binnenkomst (10 dagen, −1,0 dag), dagelijkse overdracht (3 dagen, −2,0 dagen), crewplanning sneller (30 dagen, −0,2 dag), extra ontwerp (€ 33.000, −0,6 dag). Wat is het beste voorstel?",
          "kind": "best",
          "options": [
            "De vier doen, want het budget laat het toe en een dag telt",
            "De dagelijkse overdracht en de controle bij binnenkomst: 13 dagen werk, 3,0 dagen korter",
            "Het extra ontwerp, want de bottleneck bepaalt de doorvoer",
            "Crewplanning sneller en controle: samen 40 dagen en 1,2 dag korter, binnen het budget van € 40.000 per jaar"
          ],
          "answer": "De dagelijkse overdracht en de controle bij binnenkomst: 13 dagen werk, 3,0 dagen korter",
          "close": "Het extra ontwerp, want de bottleneck bepaalt de doorvoer",
          "why": "Twee goedkope stappen leveren 3,0 dagen en veranderen de stroom. Extra ontwerp is het naaste alternatief en wint als de bottleneck na de eerste twee nog begrenst en de sponsor de € 33.000 wil betalen; alle vier doen spreidt de aandacht, crewplanning is lokaal."
        },
        {
          "q": "Ontwerp heeft 75 uur vraag per week. Hoeveel uur capaciteit is nodig voor een bezetting van 80%?",
          "number": 93.75,
          "tolerance": 0.3,
          "unit": "hours",
          "why": "75 ÷ 0,8 = 93,75 uur. Dat is 9,75 uur meer dan de huidige 84 uur, ongeveer 0,35 fte bij 28 uur.",
          "hint": "Deel de vraag door 0,8."
        },
        {
          "q": "De directie beoordeelt planners op een bezetting van 95%. Jij wilt in de toekomstige situatie ontwerp op 80% plannen. Wat zeg je tegen de sponsor?",
          "options": [
            "Dat ruimte ongeveer 0,35 fte of € 33.000 per jaar kost en de wachtfactor halveert; laat hem kiezen",
            "Dat bezetting een slechte maat is en moet worden afgeschaft",
            "Dat een bezetting van 80% genoeg is, dus de directienorm van 95% moet dalen",
            "Dat je de bezetting in de toekomst niet meer meet, want de doorlooptijd telt en bezetting een intern getal is"
          ],
          "answer": "Dat ruimte ongeveer 0,35 fte of € 33.000 per jaar kost en de wachtfactor halveert; laat hem kiezen",
          "why": "Een bezetting van 80% is een keuze met een prijs en een opbrengst; de sponsor beslist met beide getallen. Een maat afschaffen of een norm eisen loopt vooruit op dat besluit."
        },
        {
          "q": "Ontwerp is de bottleneck van de hele stroom van aanvragen. Welk van deze voorstellen is lokale optimalisatie?",
          "options": [
            "Terugkomende aanvragen bij binnenkomst tegenhouden, vóór ontwerp",
            "De monteurplanning 10% sneller maken, een stap na ontwerp",
            "Dagelijks in plaats van wekelijks overdragen aan ontwerp",
            "Standaardaanvragen via een snelle baan door ontwerp laten lopen"
          ],
          "answer": "De monteurplanning 10% sneller maken, een stap na ontwerp",
          "why": "Een snellere stap na de bottleneck verbetert een lokaal getal; de doorvoer blijft die van ontwerp. De drie andere raken de stroom bij of vóór de bottleneck."
        }
      ],
      "practice": [
        {
          "q": "Je ontwerpt de toekomstige situatie voor het aanvraagproces. Welke vragen helpen je de stroom te ontwerpen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "In welk tempo de klant vraagt",
            "Welke afdeling het hardst wil verbeteren",
            "Welke stap het snelst sneller kan",
            "Waar een doorlopende stroom mogelijk is",
            "Waar een signaal van de volgende stap nodig is"
          ],
          "answers": [
            "In welk tempo de klant vraagt",
            "Waar een doorlopende stroom mogelijk is",
            "Waar een signaal van de volgende stap nodig is"
          ],
          "why": "Het tempo van de klant, een doorlopende stroom en trekken met een signaal ontwerpen de stroom. Welke afdeling wil verbeteren of welke stap snel sneller kan, leidt tot lokaal optimaliseren."
        },
        {
          "q": "Zet de stappen om de ruimte aan de sponsor voor te leggen op een verstandige volgorde.",
          "kind": "order",
          "items": [
            "Bepaal de capaciteit die bij 80% bezetting past",
            "Reken uit wat die extra capaciteit per jaar kost",
            "Zet de daling van de wachtfactor ernaast",
            "Leg beide getallen aan de sponsor voor"
          ],
          "why": "Eerst bepaal je de benodigde capaciteit, dan de kosten, dan wat de klant wint, en pas dan leg je beide getallen voor zodat de sponsor kan kiezen."
        }
      ],
      "situation": {
        "scene": "Het team heeft twaalf verbeterideeën voor Improve. De sponsor zegt: “Alles wat de doorlooptijd korter maakt, mag. Doe ze allemaal.” Je hebt 60 dagen werk en één projectteam van vier mensen.",
        "ask": "Wat zeg je?",
        "model": "“Allemaal kunnen we niet: twaalf ideeën in 60 dagen betekent vijf dagen per idee en geen aandacht voor de vragen die erbij komen. Ik stel twee grote stappen voor die de stroom bij de bottleneck veranderen, met 13 dagen werk en 3 dagen korter. De rest bewaar ik op een lijst, en we beslissen na de pilot.”",
        "rubric": [
          "Rekent de inzet per idee voor",
          "Stelt twee grote stappen met een getal voor",
          "Houdt de rest zichtbaar op een lijst"
        ],
        "pushback": {
          "lines": [
            "“Als we er maar twee doen, vindt de directie dat we te weinig doen.”",
            "“Het idee van de planners staat niet bij de twee. Dan haken ze af.”"
          ],
          "model": "“We laten de directie zien dat de doorlooptijd 3 van de 20 dagen korter wordt: dat is een korter proces, geen kleiner project. En het idee van de planners krijgt een plek op de lijst, met een reden en een datum waarop we het opnieuw bekijken.”",
          "rubric": [
            "Vertaalt twee stappen naar resultaat",
            "Geeft het idee van de planners een plek en een reden",
            "Noemt een datum voor herbezien"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom Improve twee grote stappen kiest in plaats van twaalf kleine, en wat ruimte in capaciteit kost.",
      "terms": [
        {
          "term": "Lokaal optimaliseren",
          "def": "Een stap sneller maken die de stroom niet begrenst, zodat een lokaal getal verbetert en de doorlooptijd niet."
        },
        {
          "term": "Toekomstige situatie",
          "def": "Het ontwerp van hoe het proces na Improve zal lopen, met tempo, stroom, trekken en een plek om te plannen."
        },
        {
          "term": "Trekken",
          "def": "Werk pas starten als de volgende stap ruimte heeft en dat signaleert, in plaats van het door te duwen."
        }
      ]
    }
  ]
};
