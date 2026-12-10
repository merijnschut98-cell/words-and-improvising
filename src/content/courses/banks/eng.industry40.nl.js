// Test bank eng.industry40 (Nederlands): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      "id": "b1",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Validiteit: past elke waarde in het afgesproken formaat en bereik?"
      },
      "kind": "match",
      "q": "Koppel elke situatie aan de datakwaliteitsdimensie die erdoor wordt geschaad.",
      "pairs": [
        [
          "In een goederenontvangstbestand staat in een gewichtsveld de tekst ‘n.v.t.’ waar een getal hoort",
          "Validiteit"
        ],
        [
          "Dezelfde klantklacht is twee keer ingevoerd, door verkoop en door service, onder twee ticketnummers",
          "Uniciteit"
        ],
        [
          "Het hardheidsresultaat van het lab staat pas de ochtend nadat de partij verzonden is in het systeem",
          "Tijdigheid"
        ],
        [
          "Een tankniveau is 40 in het besturingssysteem en 55 in het rapport dat op diezelfde tank is gebouwd",
          "Consistentie"
        ]
      ],
      "why": "Tekst waar een getal hoort, past niet in het afgesproken formaat: validiteit. Eén klacht die twee keer is opgeslagen, schaadt de uniciteit. Een resultaat dat komt nadat de beslissing is genomen, is een probleem van tijdigheid. Twee systemen die over hetzelfde feit verschillen, zijn inconsistent, ook als één van de twee klopt."
    },
    {
      "id": "b2",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Hetzelfde stoplog kan goed genoeg zijn voor een pareto-diagram per maand en te slecht voor een live scherm."
      },
      "kind": "mc",
      "q": "Het logboek van een pasteurisator komt vier uur na elke run in de database. Voor welk gebruik is die vertraging een datakwaliteitsprobleem?",
      "options": [
        "De jaarlijkse energie per liter melk uitrekenen",
        "De reinigingscycli van dit kwartaal vergelijken met hetzelfde kwartaal vorig jaar",
        "Direct na een run beslissen of de melk naar de vullijn mag",
        "Uitzoeken welke leverancier vorig jaar de meeste geblokkeerde partijen veroorzaakte"
      ],
      "answer": "Direct na een run beslissen of de melk naar de vullijn mag",
      "why": "Datakwaliteit betekent geschikt zijn voor het gebruik. Vier uur vertraging maakt voor een jaar- of kwartaalanalyse niets uit, maar is te laat voor een vrijgavebeslissing die direct na de run valt."
    },
    {
      "id": "b3",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Oudere machines spreken vaak alleen Modbus, een simpel protocol uit de jaren zeventig, of iets eigens."
      },
      "kind": "mc",
      "q": "Een vuller uit 1998 en een etiketteermachine uit 2022 voeden allebei een nieuw dataplatform. De etiketteermachine biedt OPC UA; de vuller spreekt alleen Modbus. Welk extra werk vraagt de vuller?",
      "options": [
        "Iemand moet per register vastleggen wat het betekent: de naam, de eenheid en de schaalfactor ervan",
        "Er is een tweede edge gateway nodig, want één gateway kan geen twee verschillende protocollen lezen",
        "De waarden moeten met de hand worden ingevoerd, want Modbus is niet automatisch uit te lezen",
        "De waarden moeten tien keer sneller worden bemonsterd, om het simpelere protocol te compenseren"
      ],
      "answer": "Iemand moet per register vastleggen wat het betekent: de naam, de eenheid en de schaalfactor ervan",
      "why": "Modbus levert kale registerwaarden: een 1450 zegt niets zonder naam, eenheid en schaalfactor, terwijl OPC UA die meelevert. Eén edge gateway leest beide protocollen, Modbus is prima automatisch uit te lezen, en de samplefrequentie hangt van het signaal af, niet van het protocol."
    },
    {
      "id": "b4",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Daarna volgt contextualisering: toevoegen welke order, welk product en welke dienst draaide, want een stroom tagwaarden, de benoemde datapunten in een PLC, betekent zonder die context niets."
      },
      "kind": "best",
      "q": "In de historian van een verpakkingslijn staan 40 tags met tijdstempel: snelheden, temperaturen en tellers, maar nergens staat welke folie er geladen was. Een kwaliteitsengineer vraagt of de hoge afkeur van dinsdag van de nieuwe folieleverancier kwam. Wat is de beste volgende stap?",
      "options": [
        "De leverancier om zijn eigen kwaliteitsgegevens van de geleverde foliepartij vragen",
        "Context toevoegen: welke order, welk product en welke foliepartij in elk tijdvenster liep",
        "Op de 40 tags een model bouwen dat afkeur voorspelt en kijken welke tag het zwaarst weegt",
        "Eerst alle tags opschonen: klokverschillen en eenheden moeten kloppen voordat je iets vergelijkt"
      ],
      "answer": "Context toevoegen: welke order, welk product en welke foliepartij in elk tijdvenster liep",
      "close": "De leverancier om zijn eigen kwaliteitsgegevens van de geleverde foliepartij vragen",
      "why": "Een stroom tagwaarden betekent weinig zonder context. Als je elk tijdvenster koppelt aan order, product en foliepartij, kun je de nieuwe leverancier met de oude vergelijken. De data van de leverancier, een model of meer opschonen laten niet zien welke folie er wanneer draaide."
    },
    {
      "id": "b5",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Sample je te traag, dan verdwijnen korte stops; sample je alles te snel, dan loopt de opslag vol met ruis."
      },
      "kind": "mc",
      "q": "Een gateway leest de status van een afdopmachine één keer per minuut uit. De machine staat meerdere keren per uur 20 tot 40 seconden stil, en operators zeggen dat de lijn veel slechter draait dan de 98% beschikbaarheid in de data. Wat is de waarschijnlijkste oorzaak?",
      "options": [
        "De klok van de machine loopt voor op die van de gateway, waardoor elke stop korter lijkt",
        "Een teller is overgelopen en naar nul gesprongen, waardoor de stopduren te klein uitkomen",
        "De gateway buffert data bij netwerkuitval en verliest een deel daarvan bij het doorsturen",
        "De meeste stops beginnen en eindigen tussen twee uitlezingen in en komen niet in de data"
      ],
      "answer": "De meeste stops beginnen en eindigen tussen twee uitlezingen in en komen niet in de data",
      "why": "Eén keer per minuut uitlezen kan elke stop missen die korter is dan een minuut. Leg je de status vast als event, op het moment dat hij verandert, dan staat elke stop erin, hoe kort ook. Een klokverschil verschuift tijden maar haalt geen stops weg, een telleroverloop raakt tellingen, en een buffer speelt alleen bij netwerkuitval."
    },
    {
      "id": "b6",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Daarom kijk je eerst in de stamdata als een KPI te mooi of te slecht lijkt."
      },
      "kind": "all",
      "q": "Nadat een nieuw product in het MES is vrijgegeven, springt de OEE van lijn 2 binnen een week van 61% naar 74%, terwijl de operators zeggen dat er op de lijn niets veranderd is. Welke controles zijn zinvol? Selecteer alles wat past.",
      "options": [
        "Kijk naar de ideale cyclustijd die in de routing van het nieuwe product is ingevoerd",
        "Ga na of de definitie van geplande tijd in dezelfde release is veranderd",
        "Vergelijk het aantal goede stuks in het MES met de eigen teller van de machine over dezelfde week",
        "Neem het nieuwe niveau over als nulmeting, want het MES is het leidende systeem",
        "Controleer het aantal stuks per cyclus in de routing van het nieuwe product",
        "Laat operators de stops van vorige week met de hand opnieuw invoeren om te zien of het cijfer klopt"
      ],
      "answers": [
        "Kijk naar de ideale cyclustijd die in de routing van het nieuwe product is ingevoerd",
        "Ga na of de definitie van geplande tijd in dezelfde release is veranderd",
        "Vergelijk het aantal goede stuks in het MES met de eigen teller van de machine over dezelfde week",
        "Controleer het aantal stuks per cyclus in de routing van het nieuwe product"
      ],
      "why": "Een sprong zonder verandering op de vloer wijst op instellingen, niet op de lijn. Stamdata zoals de ideale cyclustijd, het aantal stuks per cyclus en de definitie van geplande tijd veranderen de OEE zonder dat er iets aan het werk verandert, en de eigen teller van de machine laat zien of de output echt steeg. Dat het MES het leidende systeem is, maakt zijn instellingen niet juist, en stops opnieuw intypen brengt de menselijke fouten terug die automatisch vastleggen juist wegneemt."
    },
    {
      "id": "b7",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Veel MES-projecten lopen vast omdat die te laat worden opgeschoond, of omdat operators extra moeten typen en er niets voor terugkrijgen."
      },
      "kind": "best",
      "q": "Drie maanden na de MES-uitrol op lijn 4 typen operators de hele dienst redencodes en scannen ze partijen, maar de schermen laten hun niets terug zien, en planners vinden steeds foute cyclustijden in de routings. Wat is de beste manier vooruit?",
      "options": [
        "Bij elke stop, hoe kort ook, een redencode verplicht stellen, zodat de data volledig worden",
        "Het pakket vervangen door zelfgebouwde software, die beter op de lijn kan worden afgestemd",
        "Het scannen en de redencodes pauzeren tot de routings volledig zijn gecorrigeerd",
        "Operators een beeld van hun eigen uur en stops geven en iemand de routings laten herstellen"
      ],
      "answer": "Operators een beeld van hun eigen uur en stops geven en iemand de routings laten herstellen",
      "close": "Bij elke stop, hoe kort ook, een redencode verplicht stellen, zodat de data volledig worden",
      "why": "Dit zijn de twee klassieke redenen dat een MES vastloopt: operators krijgen extra typwerk en niets terug, en de stamdata worden niet op orde gehouden. De werkvloer iets teruggeven en een eigenaar op de stamdata zetten pakt beide aan. Meer verplicht typen maakt het eerste probleem erger, en noch herbouwen noch pauzeren lost een van de oorzaken op."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceerbaarheid (traceability), of genealogie, legt vast welke grondstofpartijen in welke eindpartijen of serienummers zijn gegaan, terug en vooruit."
      },
      "kind": "mc",
      "q": "Een pigmentleverancier waarschuwt dat partij 4471 mogelijk verontreinigd is. Welke MES-gegevens laten de fabriek precies zien welke geleverde producten zijn geraakt?",
      "options": [
        "De OEE-geschiedenis van elke lijn over alle weken waarin partij 4471 op voorraad lag bij de fabriek",
        "Genealogie: de koppeling van grondstofpartijen aan de eindpartijen waarin ze zijn verwerkt",
        "De redencodes van de stops die zijn voorgekomen op de lijnen die pigment gebruikten",
        "De routing, met de productiestappen en de cyclustijd per product"
      ],
      "answer": "Genealogie: de koppeling van grondstofpartijen aan de eindpartijen waarin ze zijn verwerkt",
      "why": "Genealogie koppelt grondstofpartijen vooruit aan de eindpartijen en serienummers, zodat de terugroepactie beperkt blijft tot wat echt partij 4471 bevat. OEE-historie, stopredenen en routings zeggen niets over welke partij in welk product zat."
    },
    {
      "id": "b9",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Een versheidscontrole (is deze tag het afgelopen uur veranderd?) en een volumecontrole (bracht de laadronde van vannacht het gebruikelijke aantal rijen?) vangen wat bereikregels missen."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De laadronde van vannacht bracht 3.100 rijen in plaats van de gebruikelijke 48.000, en elke waarde erin is geldig. Een bereikregel laat dat door; een ___controle zou het melden.",
      "accept": [
        "volume"
      ],
      "choices": [
        "volume",
        "versheid",
        "formaat",
        "uniciteit"
      ],
      "why": "Een laadronde met veel minder rijen dan gebruikelijk kan toch alleen geldige waarden bevatten, dus bereikregels laten haar door. Een volumecontrole vergelijkt het aantal rijen met het gebruikelijke aantal en meldt het verschil. Een versheidscontrole vraagt of waarden veranderen, een formaatcontrole kijkt naar hoe een waarde is geschreven, en een uniciteitscontrole zoekt dubbelen."
    },
    {
      "id": "b10",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Los het op bij de bron, niet in het rapport."
      },
      "kind": "all",
      "q": "Een scorekaart datakwaliteit toont dat de regel ‘elke afgewerkte pallet heeft een partijnummer uit het MES’ op lijn 2 binnen drie weken van 99% naar 91% zakte. Welke reacties passen bij datakwaliteit managen, en niet alleen bij het rapport schoonmaken? Selecteer alles wat past.",
      "options": [
        "Een stap aan het Power BI-rapport toevoegen die de pallets zonder partijnummer weglaat",
        "Naar lijn 2 gaan en uitzoeken waarom pallets de lijn verlaten zonder dat hun partijnummer is gescand",
        "De drempel van de regel verlagen naar 90%, zodat hij weer slaagt",
        "De persoon aanwijzen die bericht krijgt als deze regel zakt en die bepaalt wat er gebeurt",
        "Nagaan welke KPI’s op het partijnummer leunen, om te weten hoeveel je ze in de tussentijd kunt vertrouwen"
      ],
      "answers": [
        "Naar lijn 2 gaan en uitzoeken waarom pallets de lijn verlaten zonder dat hun partijnummer is gescand",
        "De persoon aanwijzen die bericht krijgt als deze regel zakt en die bepaalt wat er gebeurt",
        "Nagaan welke KPI’s op het partijnummer leunen, om te weten hoeveel je ze in de tussentijd kunt vertrouwen"
      ],
      "why": "Managen betekent uitzoeken waarom de foute records ontstaan, de regel een eigenaar geven die handelt als het slagingspercentage zakt, en gebruikers vertellen hoeveel ze een rapport in de tussentijd kunnen vertrouwen. Records in het rapport weglaten verstopt de oorzaak, en de drempel verlagen maakt het probleem alleen onzichtbaar."
    },
    // ---- dashboards: dashboards and visual management ----
    {
      "id": "b11",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "In de praktijk: een simpele staaf of lijn met het doel als dunne lijn wint van een meter (gauge), die veel ruimte kost voor één getal."
      },
      "kind": "best",
      "q": "Het kwaliteitsteam wil het first pass yield van de afgelopen acht weken per dag tonen, tegen een doel van 96%. Welke weergave is de beste?",
      "options": [
        "Een lijngrafiek met de dagwaarden van acht weken en het doel als lijn",
        "Een meter met de waarde van vandaag en een groene, gele en rode zone",
        "Een 3D-kolommengrafiek met een kolom per dag en een gearceerde achtergrond",
        "Een tabel met de 56 dagwaarden waarin de dagen onder het doel rood zijn"
      ],
      "answer": "Een lijngrafiek met de dagwaarden van acht weken en het doel als lijn",
      "close": "Een meter met de waarde van vandaag en een groene, gele en rode zone",
      "why": "Een simpele lijn met een dunne doellijn laat niveau, trend en afstand tot het doel in één oogopslag zien. Een meter toont één waarde op veel ruimte en geen trend, 3D en arcering voegen inkt zonder data toe, en bij een tabel moet de lezer het patroon zelf zien."
    },
    {
      "id": "b12",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "Een voorlopende indicator beweegt vóór het resultaat, zoals het aandeel omstellingen volgens de standaard, of het aantal openstaande onderhoudsacties."
      },
      "kind": "mc",
      "q": "Een fabriek wil een voorlopende indicator voor te late leveringen. Welk getal past het best?",
      "options": [
        "Het percentage orders dat vorige maand op tijd is geleverd aan de klant",
        "Het aantal klachten van klanten over te late leveringen dat dit kwartaal binnenkwam",
        "Het aandeel orders dat met alle materiaal op voorraad aan de lijn is vrijgegeven",
        "De gemiddelde doorlooptijd van de orders die vorige week zijn geleverd"
      ],
      "answer": "Het aandeel orders dat met alle materiaal op voorraad aan de lijn is vrijgegeven",
      "why": "Een voorlopende indicator beweegt vóór het resultaat: orders die zonder hun materiaal worden vrijgegeven, komen te laat. Leverbetrouwbaarheid, klachten en doorlooptijd van geleverde orders melden alle drie wat al gebeurd is."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "En het is om te volgen, niet om te graven; graven hoort in een apart rapport."
      },
      "kind": "best",
      "q": "In een ontwerpreview vraagt de plantmanager om de stopredenen van elke machine over de afgelopen twaalf maanden toe te voegen aan het dashboard voor het ochtendoverleg. Wat is de beste plek voor die informatie?",
      "options": [
        "Een tweede dashboardscherm waar het overleg na de kerngetallen naartoe scrolt",
        "Een tegel op het eerste scherm, met een grafiek die klein genoeg is gemaakt om te passen",
        "Een apart rapport dat mensen vanuit het dashboard openen als ze dieper willen graven",
        "Een wekelijkse mail met de volledige tabel van stopredenen als bijlage"
      ],
      "answer": "Een apart rapport dat mensen vanuit het dashboard openen als ze dieper willen graven",
      "close": "Een tweede dashboardscherm waar het overleg na de kerngetallen naartoe scrolt",
      "why": "Een dashboard is om de kerngetallen in één oogopslag te volgen; graven hoort in een apart rapport dat een klik verder zit. Een tweede scherm of een volle tegel haalt het overleg nog steeds weg bij de paar getallen die het nodig heeft, en een gemailde tabel is niet meer aan het dashboard gekoppeld."
    },
    {
      "id": "b14",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "Data van servers in de fabriek gaan via een on-premises data gateway."
      },
      "kind": "mc",
      "q": "Een analist publiceert een rapport naar de Power BI-service. Op zijn laptop werkt het, maar de geplande vernieuwing mislukt elke ochtend, omdat de data op een SQL-server in de fabriek staan. Wat ontbreekt er?",
      "options": [
        "Een on-premises data gateway tussen de service en de server in de fabriek",
        "Een Premium-licentie, want een Pro-werkruimte kan geen data van een SQL-server vernieuwen",
        "Een berekende kolom die de data van de server in de fabriek ophaalt",
        "Een stermodel, want een vernieuwing heeft een feitentabel en dimensietabellen nodig"
      ],
      "answer": "Een on-premises data gateway tussen de service en de server in de fabriek",
      "why": "De service draait in de cloud en komt zelf niet bij een server in de fabriek; de gateway is de gecontroleerde route naar binnen. De licentie bepaalt alleen hoe vaak per dag er vernieuwd mag worden, een berekende kolom werkt op data die al geladen zijn, en een stermodel gaat over modelontwerp, niet over verbinden."
    },
    {
      "id": "b15",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "Verhoudingen zoals OEE, afkeurpercentage en leverbetrouwbaarheid moeten metingen zijn die sommen delen, in DAX: DIVIDE(som van de volledig productieve tijd, som van de geplande tijd)."
      },
      "kind": "best",
      "q": "Een tegel ‘afkeurpercentage’ moet de slicers voor datum, lijn en dienst volgen. Wat is de beste manier om hem te bouwen?",
      "options": [
        "Een berekende kolom met afkeur gedeeld door gemaakt per rij, samengevat als gemiddelde",
        "Een meting die de som van de afgekeurde stuks deelt door de som van de gemaakte stuks",
        "Een Power Query-stap die het percentage per dag en lijn uitrekent vóór het laden van de data",
        "Een aparte tabel per dienst, elk met een eigen afkeurpercentage"
      ],
      "answer": "Een meting die de som van de afgekeurde stuks deelt door de som van de gemaakte stuks",
      "close": "Een berekende kolom met afkeur gedeeld door gemaakt per rij, samengevat als gemiddelde",
      "why": "Een meting rekent voor het filter dat actief is, en sommen delen geeft op elk niveau het goede percentage. Een kolom legt per rij één percentage vast, en die middelen negeert hoeveel stuks elke rij vertegenwoordigt. Een Power Query-stap legt de groepering vast voordat de gebruiker filtert, en een tabel per dienst kan de slicers niet volgen."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Veel Lean-fabrieken werken met getrapt overleg (tiered meetings): tier 1 bij de lijn aan het begin van elke dienst, tier 2 voor de afdeling, tier 3 voor de fabriek, waarbij elke laag doorgeeft wat hij zelf niet kan oplossen."
      },
      "kind": "mc",
      "q": "Op het tier 1-bord van lijn 5 loopt het team al drie dagen achter op plan, omdat een ingekocht onderdeel steeds te laat komt, wat het team niet kan beïnvloeden. Wat is de juiste volgende stap in een getrapt overleg?",
      "options": [
        "Het op het tier 1-bord laten staan tot het team het zelf heeft opgelost",
        "Wachten op het tier 3-fabrieksoverleg, dat naar trends over weken kijkt",
        "Het uur-per-uurbord op het lijnscherm vervangen door een wekelijks pareto-diagram",
        "Het probleem doorgeven aan het tier 2-overleg, dat op de toelevering kan sturen"
      ],
      "answer": "Het probleem doorgeven aan het tier 2-overleg, dat op de toelevering kan sturen",
      "why": "Elke laag geeft door wat hij zelf niet kan oplossen. Het team kan de toelevering niet beïnvloeden, dus gaat het naar het afdelingsniveau, waar iemand met inkoop kan praten. Het op de lijn laten staan houdt het vast, wachten op tier 3 is te traag, en het lijnscherm aanpassen doet niets aan het late onderdeel."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Elke laag heeft een eigen beeld nodig."
      },
      "kind": "mc",
      "q": "Een plantmanager bereidt het maandelijkse tier 3-overleg voor. Welk materiaal past daar het best bij?",
      "options": [
        "Het uur-per-uurbord van de dienst van vandaag met plan, werkelijk en verschil voor elke lijn",
        "Een pareto-diagram van de verliezen over twaalf weken, met de stand van de acties",
        "Een live scherm met de stop die nu loopt en de duur ervan voor elke lijn",
        "Plan tegen werkelijk van gisteren per uur voor de afdeling"
      ],
      "answer": "Een pareto-diagram van de verliezen over twaalf weken, met de stand van de acties",
      "why": "Tier 3 kijkt naar de fabriek over weken: waar de structurele verliezen zitten en of de acties ertegen werken. Dienst, uur en gisteren horen bij de lagere lagen, die beslissen wat er vandaag moet gebeuren."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Leg de alertdrempel, de waarde waarbij hij afgaat, op de eigen variatie van het proces, niet op het doel."
      },
      "kind": "best",
      "q": "De uurwaarde van de uitlaattemperatuur van een koelmachine varieert al maanden tussen 3,1 en 3,9 °C. Het doel is 3,5 °C en de klantspecificatie staat tot 4,5 °C toe. Welke alertregel is het beste voor de technicus van dienst?",
      "options": [
        "Alarmeren als de waarde boven 4,5 °C komt, de grens van de klant, zodat technici niet eerder worden lastiggevallen",
        "Alarmeren zodra een uurwaarde boven het doel van 3,5 °C ligt",
        "Alarmeren als een uurwaarde meer dan 0,2 °C van de vorige afwijkt",
        "Alarmeren als uurwaarden twee uur achter elkaar buiten de regelgrenzen uit de historie vallen"
      ],
      "answer": "Alarmeren als uurwaarden twee uur achter elkaar buiten de regelgrenzen uit de historie vallen",
      "close": "Alarmeren als de waarde boven 4,5 °C komt, de grens van de klant, zodat technici niet eerder worden lastiggevallen",
      "why": "Een drempel op de eigen variatie van het proces meldt wanneer er echt iets veranderd is, en een korte persistentie voorkomt dat één vreemd uur iemand wakker maakt. Een alert op het doel gaat ongeveer de helft van de tijd af, een stap van 0,2 °C valt binnen de normale spreiding, en wachten op de klantgrens waarschuwt te laat om nog iets te doen."
    },
    {
      "id": "b19",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Voeg bij snelle sensorwaarden persistentie toe: alleen alarmeren als de waarde bijvoorbeeld drie aflezingen achter elkaar buiten de grens blijft, zodat één ruizige aflezing niemand wakker maakt."
      },
      "kind": "best",
      "q": "Een trillingssensor op een ventilator stuurt elke seconde een waarde. Zo’n drie keer per week piekt één aflezing zonder duidelijke reden, en wordt de technicus van dienst wakker gebeld. Wat is de beste aanpassing?",
      "options": [
        "De alert laten afgaan als de waarde een paar aflezingen achter elkaar buiten de grens ligt",
        "De alertgrens met 20% verhogen, zodat pieken hem niet meer halen",
        "De alert naar het hele onderhoudsteam sturen, zodat de nachtdienst de last met anderen deelt",
        "De alert tussen 22:00 en 06:00 uitzetten"
      ],
      "answer": "De alert laten afgaan als de waarde een paar aflezingen achter elkaar buiten de grens ligt",
      "close": "De alertgrens met 20% verhogen, zodat pieken hem niet meer halen",
      "why": "Eén aflezing buiten de grens is ruis; een waarde die buiten blijft, is een signaal. Een paar aflezingen achter elkaar eisen houdt de bescherming en haalt de valse nachtelijke oproepen weg. Een grens die 20% hoger ligt, verbergt ook echte, kleinere afwijkingen, een groter publiek verdeelt de ruis in plaats van hem weg te halen, en een nachtelijke uitschakeling laat de ventilator onbeschermd."
    },
    {
      "id": "b20",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Als niemand erop zou handelen, is het informatie."
      },
      "kind": "match",
      "q": "Koppel elk signaal aan de beste route ervoor.",
      "pairs": [
        [
          "Een metaaldetector bij een voedingslijn keurt tien minuten lang veel meer verpakkingen af dan normaal",
          "Een telefoontje naar de kwaliteitstechnicus van dienst, met escalatie naar de chef als niemand reageert"
        ],
        [
          "De afkeur op lijn 3 ligt voor de derde week achter elkaar boven het doel",
          "Een punt op het dashboard en op de agenda van het weekoverleg, met een eigenaar voor de actie"
        ],
        [
          "De nachtelijke vernieuwing van het OEE-rapport is mislukt",
          "Een bericht aan de rapporteigenaar, vóór het eerste overleg dat het rapport gebruikt"
        ],
        [
          "De OEE van lijn 6 is 72% tegen een doel van 75%",
          "Een getal op het dashboard, zonder alert"
        ]
      ],
      "why": "Een alert is voor iets waar iemand nu iets mee kan en moet doen, dus een mogelijke verontreiniging gaat telefonisch met escalatie. Een langzame trend is informatie voor het weekoverleg, een mislukte vernieuwing heeft de eigenaar nodig vóór het rapport gebruikt wordt, en een getal dat slechts onder het doel zit, hoort op het dashboard en niet in een bericht."
    },
    // ---- integration: integration ----
    {
      "id": "b21",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "Zonder die afspraak begint elk overleg met een discussie over wiens cijfer klopt."
      },
      "kind": "best",
      "q": "Productie meldt 10.200 stuks voor vorige week en financiën 9.850. Elk maandagoverleg begint met discussie over welk cijfer klopt. Wat is de beste structurele oplossing?",
      "options": [
        "De twee cijfers elke vrijdag met de hand afstemmen, zodat het maandagoverleg met één getal begint",
        "Het cijfer van financiën vervangen door de PLC-telling, want de PLC zit het dichtst bij de machine",
        "Per KPI afspreken welk systeem als bron van waarheid telt en wie er eigenaar van is, en dat tonen",
        "Elke afdeling haar eigen cijfer laten houden en er een voetnoot met haar definitie bij zetten"
      ],
      "answer": "Per KPI afspreken welk systeem als bron van waarheid telt en wie er eigenaar van is, en dat tonen",
      "close": "De twee cijfers elke vrijdag met de hand afstemmen, zodat het maandagoverleg met één getal begint",
      "why": "PLC, MES en ERP tellen elk iets anders en elk klopt voor zijn eigen doel. De oplossing is een besluit per KPI: welke waarde telt en wie is eigenaar. Met de hand afstemmen herhaalt het werk elke week, de PLC-telling bevat cycli die nooit goede stuks waren, en voetnoten houden de discussie in leven."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "OT zet beschikbaarheid en veiligheid voorop en patcht (installeert beveiligingsupdates) zelden en pas na testen, want een herstart kan een lijn stilleggen."
      },
      "kind": "best",
      "q": "Het securityteam vraagt dat alle servers binnen zeven dagen zijn gepatcht. De SCADA-server van een vullijn heeft een patch nodig die een herstart vraagt, en de lijn draait drie diensten. Wat is de beste aanpak?",
      "options": [
        "Hem bij de volgende ploegwissel zonder testen installeren, om binnen de zeven dagen te blijven",
        "De patch testen en installeren in een geplande stop, afgesproken met de besturingsengineer",
        "Hem uitstellen tot de volgende jaarlijkse stilstand, ongeacht hoe ernstig de kwetsbaarheid is",
        "De server van het netwerk halen tot de lijn de volgende keer stilstaat"
      ],
      "answer": "De patch testen en installeren in een geplande stop, afgesproken met de besturingsengineer",
      "close": "Hem bij de volgende ploegwissel zonder testen installeren, om binnen de zeven dagen te blijven",
      "why": "In OT gaan beschikbaarheid en veiligheid voor, dus patches worden getest en tijdens een geplande stop geïnstalleerd; een herstart kan de lijn stilleggen of het besturingssysteem van slag brengen. Blind patchen bij de ploegwissel riskeert precies dat, een jaar wachten negeert een ernstige kwetsbaarheid, en de server loskoppelen snijdt de data af waar de fabriek op leunt."
    },
    {
      "id": "b23",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Incrementeel laden (incremental load) haalt alleen op wat nieuw of gewijzigd is sinds de vorige run; dat is sneller, maar mist correcties op oude records als het daar niet voor ontworpen is."
      },
      "kind": "mc",
      "q": "Het kwaliteitslab corrigeert in het MES een meting van afgelopen dinsdag. De nachtelijke job van het platform laadt alleen de rijen die sinds de vorige run zijn aangemaakt, en het rapport toont nog de oude waarde. Wat verklaart dit?",
      "options": [
        "Het platform transformeert de data vóór het laden, waardoor latere correcties worden geblokkeerd",
        "Data lineage overschrijft elke latere correctie met de oorspronkelijke waarde",
        "De laadronde pakt rijen op aanmaakdatum, dus een gecorrigeerde oude rij komt er niet meer in",
        "Het rapport vernieuwt vaker dan de dataload, dus het toont steeds een oude kopie"
      ],
      "answer": "De laadronde pakt rijen op aanmaakdatum, dus een gecorrigeerde oude rij komt er niet meer in",
      "why": "Incrementeel laden is snel doordat het alleen ophaalt wat nieuw is, maar een correctie op een oud record is niet nieuw en wordt gemist als de load er niet voor ontworpen is, bijvoorbeeld met een laatst-gewijzigd-tijdstip. Transformeren vóór het laden, lineage en de vernieuwfrequentie verklaren niet waarom een oude rij onveranderd blijft."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Veel platforms noemen hun lagen brons (ruw), zilver (opgeschoond) en goud (klaar voor rapporten), de zogeheten medallion-architectuur; de namen verschillen."
      },
      "kind": "mc",
      "q": "Een platform bewaart data in een brons-, zilver- en goudlaag. Een nieuw Power BI-rapport heeft afkeur per product per dag nodig. Uit welke laag moet het semantisch model lezen?",
      "options": [
        "Goud: opgeschoonde data, gecombineerd en klaargemaakt voor rapporten, zoals afkeur per product",
        "Brons, want de ruwe data bevatten het meeste detail voor het afkeurrapport van dit product",
        "Brons en zilver samen, zodat het rapport de opschoonstappen zelf kan herhalen en controleren",
        "Geen laag: Power BI hoort rechtstreeks uit de bronsystemen te lezen, zonder platform of model ertussen"
      ],
      "answer": "Goud: opgeschoonde data, gecombineerd en klaargemaakt voor rapporten, zoals afkeur per product",
      "why": "De goudlaag bevat data die opgeschoond, gecombineerd en klaar voor rapporten zijn, zodat het rapport één afgesproken definitie van afkeur krijgt. Uit ruwe of half opgeschoonde lagen lezen laat elk rapport het opschonen herhalen, en naar de bronsystemen gaan omzeilt het platform en zijn lineage."
    },
    {
      "id": "b25",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt."
      },
      "kind": "best",
      "q": "Een historian bevat secondewaarden van 3.000 tags. Een team wil ze allemaal naar de cloud kopiëren ‘voor toekomstige AI’. Wat is het beste advies?",
      "options": [
        "Nu alles kopiëren, want een latere AI-toepassing wil waarschijnlijk de volledige historie van elke tag",
        "De data in de historian laten en de rapporten eraan koppelen, want de cloud voegt vertraging toe",
        "Enkel de tags van de bottleneckmachine kopiëren, maar dan op de volle snelheid van één waarde per seconde",
        "Aggregaten kopiëren, zoals minuten per machinestatus per uur, en de ruwe data in de historian laten"
      ],
      "answer": "Aggregaten kopiëren, zoals minuten per machinestatus per uur, en de ruwe data in de historian laten",
      "close": "Nu alles kopiëren, want een latere AI-toepassing wil waarschijnlijk de volledige historie van elke tag",
      "why": "Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt. Aggregaten beantwoorden de vragen van vandaag met een fractie van het volume, terwijl de historian het detail bewaart voor de dag dat een vraag het nodig heeft. De rapporten direct aan de historian koppelen negeert het platform, en een secondekopie van één machine betaalt nog steeds voor detail waar niemand om vroeg."
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "IT houdt de database draaiend; het kan niet bepalen wat “geplande tijd” betekent."
      },
      "kind": "mc",
      "q": "Financiën wil omstellingen als geplande stilstand boeken; productie wil ze als verlies tellen. Beide bouwen OEE uit dezelfde MES-feed. Wie moet beslissen wat de stilstandcategorieën betekenen?",
      "options": [
        "De MES-leverancier, die de software heeft gebouwd en weet hoe de categorieën erin werken",
        "IT, als technisch databeheerder van de systemen die de data opslaan en verplaatsen",
        "De rapportmaker, die de visuals bouwt en de DAX-formules schrijft",
        "De data-eigenaar voor stilstand, meestal de productiemanager, in overleg met financiën"
      ],
      "answer": "De data-eigenaar voor stilstand, meestal de productiemanager, in overleg met financiën",
      "why": "Wat een categorie betekent is een besluit van de business, genomen door de data-eigenaar van dat domein, hier de productiemanager, die financiën hoort en het antwoord in de definitie vastlegt. IT houdt de systemen draaiend maar kan niet bepalen wat geplande tijd betekent, en een leverancier of rapportmaker heeft geen zeggenschap over de betekenis van de data van de fabriek."
    },
    {
      "id": "b27",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Rolgebaseerde toegang (role-based access) geeft rechten per rol, niet per persoon: teamleiders zien hun lijn, controllers de kosten."
      },
      "kind": "mc",
      "q": "Bij elke reorganisatie past het BI-team de toegangslijst van 40 teamleiders met de hand aan, en voormalige lijnleiders blijven hun oude lijn zien. Welke aanpak lost dit op?",
      "options": [
        "Elke teamleider vragen het bij het BI-team te melden zodra hij naar een andere lijn gaat",
        "Rechten aan een rol per lijn geven en mensen eraan toewijzen, zodat een overstap één wijziging is",
        "De dashboards afsluiten en het BI-team elke week een pdf van zijn lijn aan elke teamleider laten sturen",
        "Elke teamleider toegang tot alle lijnen geven en erop vertrouwen dat hij naar zijn eigen lijn kijkt"
      ],
      "answer": "Rechten aan een rol per lijn geven en mensen eraan toewijzen, zodat een overstap één wijziging is",
      "why": "Bij rolgebaseerde toegang horen de rechten bij de rol, bijvoorbeeld teamleider van lijn 3, en worden mensen eraan toegewezen. Een reorganisatie verandert dan één toewijzing en de oude toegang verdwijnt vanzelf mee. Mensen vragen het te melden, pdf’s sturen en alles openzetten laten het probleem bij mensen liggen of geven data weg."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Het bruikbare deel is het principe dat wie data maakt, ook eigenaar is van de kwaliteit voor anderen."
      },
      "kind": "best",
      "q": "Een adviseur raadt een enkele fabriek van 120 medewerkers aan een volledige data mesh in te voeren, met vijf domeinteams die elk dataproducten publiceren. Wat is de beste reactie?",
      "options": [
        "Het principe houden dat datamakers de kwaliteit bezitten, in een lichte opzet voor één locatie",
        "De volledige opzet accepteren, want een mesh geeft elk domein een eigen datateam en dus betere data",
        "Het idee afwijzen, want eigenaarschap van data hoort bij IT als de partij die de systemen draait",
        "Elk besluit over eigenaarschap uitstellen tot er een centraal datateam is aangenomen"
      ],
      "answer": "Het principe houden dat datamakers de kwaliteit bezitten, in een lichte opzet voor één locatie",
      "close": "De volledige opzet accepteren, want een mesh geeft elk domein een eigen datateam en dus betere data",
      "why": "Een volledige mesh kan voor één fabriek te zwaar zijn, maar het kernidee is bruikbaar: wie de data maakt, is ook verantwoordelijk voor de kwaliteit ervan richting anderen. Een lichte versie daarvan, met benoemde eigenaren per domein, geeft het meeste voordeel. Eigenaarschap bij IT legt de verantwoordelijkheid weg bij de mensen die de betekenis kennen."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Baten tellen alleen als ze geld worden: vrijgespeelde uren tellen als je meer verkoopt, of diensten of overuren schrapt."
      },
      "kind": "order",
      "q": "Zet deze jaarlijkse winsten op volgorde van de hoogste naar de laagste geldelijke baat.",
      "items": [
        "40 extra draaiuren op de bottleneck tegen €1.000 marge per uur",
        "10 extra draaiuren op de bottleneck tegen €2.000 marge per uur",
        "60 bespaarde overuren tegen €50 per uur",
        "250 uur vrijgespeeld op een machine met overcapaciteit en zonder extra orders"
      ],
      "why": "Extra uren op de bottleneck zijn de marge van de hele lijn waard: 40 uur à €1.000 is €40.000 en 10 uur à €2.000 is €20.000. Bespaarde overuren zijn echt geld: 60 uur à €50 is €3.000. Uren die vrijkomen op een machine met overcapaciteit en zonder extra orders leveren helemaal geen geld op."
    },
    {
      "id": "b30",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Bouw hem op de architectuur waarmee je zou opschalen, met goedgekeurde beveiliging."
      },
      "kind": "mc",
      "q": "Een pilot voor machinedata draaide een jaar op een testopstelling, met de laptop van een leveranciersengineer en een tijdelijke netwerkkabel. Hij werkte goed, maar is niet uitgerold. Wat is de waarschijnlijkste oorzaak?",
      "options": [
        "De pilot was te kort om enig voordeel van de data in de cijfers te laten zien",
        "De machines in de pilot waren te nieuw om representatief te zijn voor de oudere machines in de fabriek",
        "Hij was niet gebouwd op de architectuur en beveiligingsopzet die op schaal gebruikt zouden worden",
        "De pilot verzamelde te weinig datapunten per machine voor een betrouwbaar resultaat"
      ],
      "answer": "Hij was niet gebouwd op de architectuur en beveiligingsopzet die op schaal gebruikt zouden worden",
      "why": "Een pilot op een tijdelijke opstelling moet opnieuw worden gebouwd, met integratie en beveiligingsgoedkeuring, voordat hij kan opschalen; daar lopen pilots vast, bekend als pilot purgatory. Een jaar is lang genoeg, en de andere oorzaken verklaren niet waarom een pilot die werkte toch een pilot blijft."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Een regel: “afkeuren als de diameter boven 10,05 mm komt.” Machine learning: laat de computer duizenden oude batches zien met hun instellingen en uitkomst, en laat hem zoeken welke instellingen samengaan met afkeur."
      },
      "kind": "mc",
      "q": "Welk van deze problemen vraagt om machine learning in plaats van een vaste regel?",
      "options": [
        "Uitzoeken welke mix van lijnsnelheid, lijmtemperatuur en vochtigheid bij slechte kartonnaden hoort",
        "Een vuller stoppen zodra de lijndruk zijn machinegrens van 6,5 bar overschrijdt tijdens het draaien",
        "Een temperatuur in graden Celsius op het scherm tonen terwijl de sensor in Fahrenheit meldt",
        "Een batch markeren waarvan het gewicht buiten de tolerantie op de tekening valt"
      ],
      "answer": "Uitzoeken welke mix van lijnsnelheid, lijmtemperatuur en vochtigheid bij slechte kartonnaden hoort",
      "why": "Machine learning is voor patronen die niemand als regel kan opschrijven: hier een onbekende combinatie van veel instellingen die samengaat met slechte naden, die een model uit duizenden oude runs kan halen. Een drukgrens, een eenhedenomrekening en een tolerantiecontrole zijn gewone regels die iedereen kan opschrijven."
    },
    {
      "id": "b32",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Je hebt genoeg voorbeelden nodig van wat je wilt voorspellen, labels die je kunt vertrouwen, en data die de normale variatie dekken: diensten, materialen, seizoenen."
      },
      "kind": "all",
      "q": "Een afkeurmodel is getraind op acht weken data, allemaal van dagdiensten en één materiaalleverancier, en scoort 93% op een testset uit dezelfde periode. Welke stappen zijn zinvol voordat het op alle diensten wordt gebruikt? Selecteer alles wat past.",
      "options": [
        "Blijven trainen tot de score op de trainingsdata 100% haalt",
        "Het testen op data uit een latere periode, met nachtdiensten en de tweede leverancier erbij",
        "De score vergelijken met een triviale basislijn, zoals elke keer de meest voorkomende uitkomst voorspellen",
        "De moeilijkste batches uit de testset halen, zodat de score eerlijk oogt",
        "Data van nachtdiensten en van beide leveranciers toevoegen en opnieuw trainen"
      ],
      "answers": [
        "Het testen op data uit een latere periode, met nachtdiensten en de tweede leverancier erbij",
        "De score vergelijken met een triviale basislijn, zoals elke keer de meest voorkomende uitkomst voorspellen",
        "Data van nachtdiensten en van beide leveranciers toevoegen en opnieuw trainen"
      ],
      "why": "De trainingsdata dekken de variatie niet die het model tegenkomt, dus het moet getest worden op latere data die dat wel doet, en opnieuw getraind met data van nachtdiensten en beide leveranciers. Een triviale basislijn laat zien of 93% iets waard is als de meeste batches goed zijn. De trainingsscore naar 100% duwen nodigt overfitting uit, en moeilijke batches weghalen maakt de test oneerlijk."
    },
    {
      "id": "b33",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Gesuperviseerd leren leert van voorbeelden waar het antwoord bij staat, het label: deze batch was goed, die afkeur; dit lager faalde na 400 uur."
      },
      "kind": "best",
      "q": "Een fabriek wil een model trainen dat de oorzaak van elke stop herkent uit machinesignalen. De enige labels zijn de redenen die operators op de terminal kozen, en zo’n derde daarvan is ‘overig’ of het eerste item uit de lijst. Wat is de beste eerste stap?",
      "options": [
        "De redenlijst verbeteren en een steekproef op de vloer controleren, want het model leert wat de labels zeggen",
        "Een ongesuperviseerde methode de stops zelf laten groeperen en de groepen achteraf samen met de operators een naam geven",
        "Trainen op de labels zoals ze zijn en op de testset vertrouwen om de problemen te laten zien",
        "De stops met ‘overig’ weglaten en de resterende twee derde als juist beschouwen"
      ],
      "answer": "De redenlijst verbeteren en een steekproef op de vloer controleren, want het model leert wat de labels zeggen",
      "close": "Een ongesuperviseerde methode de stops zelf laten groeperen en de groepen achteraf samen met de operators een naam geven",
      "why": "Een gesuperviseerd model kopieert zijn labels, fouten inbegrepen, en een testset met dezelfde slechte labels laat het niet zien. Betere labels komen eerst. Ongesuperviseerd groeperen kan later helpen maar geeft de oorzaken geen naam, en ‘overig’ weglaten laat de eerste-item-keuzes nog in de data zitten."
    },
    {
      "id": "b34",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "Een model dat alles markeert, heeft een perfecte detectiegraad en een belabberde precisie."
      },
      "kind": "mc",
      "q": "Een anomaliemodel op 20 compressoren geeft zoveel meldingen dat monteurs het zijn gaan negeren; negen op de tien zijn vals. Wat gebeurt er als de drempel strenger wordt gezet?",
      "options": [
        "Zowel de detectiegraad als de precisie verbeteren, omdat het model selectiever wordt in wat het meldt",
        "De detectiegraad blijft gelijk en de precisie verbetert vanzelf",
        "Het model leert van de strengere drempel en wordt na verloop van tijd nauwkeuriger",
        "Minder valse meldingen, maar een deel van de echte storingen wordt gemist, dus de detectiegraad daalt"
      ],
      "answer": "Minder valse meldingen, maar een deel van de echte storingen wordt gemist, dus de detectiegraad daalt",
      "why": "De drempel verschuiven ruilt het ene getal tegen het andere: een strengere drempel verhoogt de precisie maar laat een deel van de echte storingen door. In het uiterste geval heeft een model dat alles markeert een perfecte detectiegraad en een belabberde precisie. De kosten van een gemiste storing tegenover die van een controle bepalen waar je hem legt."
    },
    {
      "id": "b35",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "De keerzijde: een anomalie betekent “anders”, niet “kapot”."
      },
      "kind": "mc",
      "q": "Bij een mixermotor geeft een anomaliemodel een melding de ochtend nadat de fabriek op een zwaarder recept is overgestapt. Wat is de verstandige eerste stap?",
      "options": [
        "Het lager van de motor bij de eerstvolgende stop vervangen, want het model heeft abnormale trilling gezien",
        "Nagaan of de veranderde bedrijfsomstandigheden de afwijking verklaren, voor je van storing uitgaat",
        "Het model opnieuw trainen op de data van het nieuwe recept en de oude data weggooien",
        "Een week wachten of de melding terugkomt voordat je iemand van onderhoud inlicht"
      ],
      "answer": "Nagaan of de veranderde bedrijfsomstandigheden de afwijking verklaren, voor je van storing uitgaat",
      "why": "Een anomalie betekent ‘anders’, niet ‘kapot’. Een zwaarder recept verandert de belasting, dus de motor ziet er anders uit zonder dat er iets mis is. Controleer eerst de verklaring en bepaal dan of het model het nieuwe recept als normaal moet leren. Onderdelen vervangen, historie weggooien of zwijgend wachten slaat die controle over."
    },
    {
      "id": "b36",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Vision ziet niet wat de camera niet ziet: verborgen vlakken, inwendige fouten, of gebreken kleiner dan de resolutie."
      },
      "kind": "match",
      "q": "Koppel elke inspectietaak aan de aanpak die erbij past.",
      "pairs": [
        [
          "De datamatrixcode op een doos lezen",
          "Regelgebaseerde vision"
        ],
        [
          "Wisselende krassen en watervlekken op een geborsteld roestvrijstalen paneel vinden",
          "AI-vision die op gelabelde beelden is getraind"
        ],
        [
          "Krimpholtes in een gegoten behuizing vinden",
          "Een techniek die naar binnen kijkt, zoals röntgen; een camera ziet het niet"
        ]
      ],
      "why": "Een code heeft een vast, meetbaar patroon, dat regelgebaseerde vision precies leest. Krassen en watervlekken wisselen te veel voor vaste regels, en een deep-learningmodel kan ze uit gelabelde voorbeelden leren. Holtes in het metaal ziet een camera niet, welke software er ook achter zit, dus daar is een andere techniek voor nodig."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Vergelijk die twee wekenlang, over partijen en diensten heen."
      },
      "kind": "mc",
      "q": "Een AI-systeem dat gegoten behuizingen inspecteert, draaide vier weken in shadow mode, alleen op dagdiensten, en komt goed overeen met de keurders. De fabriek wil het aanzetten voor alle drie de diensten en twee harsleveranciers. Wat ontbreekt er nog?",
      "options": [
        "Verdere controles zijn niet nodig: vier weken goede overeenkomst bewijst het ook voor de andere diensten en leveranciers",
        "Een hoger nauwkeurigheidscijfer van de leverancier, gemeten op een nieuwe set van zijn eigen demobeelden",
        "Shadow-resultaten over de andere diensten en de tweede leverancier, want licht en materiaal verschillen",
        "Een tweede camera op dezelfde lijn, om het systeem met zichzelf te vergelijken"
      ],
      "answer": "Shadow-resultaten over de andere diensten en de tweede leverancier, want licht en materiaal verschillen",
      "why": "Een systeem kan wegdrijven als het beelden krijgt die anders zijn dan zijn trainingsset: ander licht ’s nachts, een andere harskleur. Shadow mode moet de diensten en partijen beslaan die het in het echt tegenkomt, voordat iemand op zijn oordeel handelt. Het demo-cijfer van de leverancier en een tweede camera testen dat niet."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Bouw eerst de huidige lijn en check dat die de output van vandaag binnen een paar procent geeft."
      },
      "kind": "best",
      "q": "Een klant wil een simulatie van een assemblagelijn die nog wordt ontworpen, om de buffergroottes te bepalen. Wat is de beste manier om de uitkomst geloofwaardig te maken?",
      "options": [
        "Het model van de nieuwe lijn honderd keer draaien met gemiddelde cyclustijden en storingspercentages en het gemiddelde rapporteren",
        "Eerst de aanpak valideren op een bestaande vergelijkbare lijn met echte data, en dan de nieuwe lijn op dezelfde manier modelleren",
        "De 3D-animatie van de integrator als model gebruiken, want de lay-outtekeningen zijn exact en volledig",
        "De leveranciers om een gegarandeerde output vragen en dat getal als doel in het model invoeren"
      ],
      "answer": "Eerst de aanpak valideren op een bestaande vergelijkbare lijn met echte data, en dan de nieuwe lijn op dezelfde manier modelleren",
      "close": "Het model van de nieuwe lijn honderd keer draaien met gemiddelde cyclustijden en storingspercentages en het gemiddelde rapporteren",
      "why": "Een model wordt pas voor morgen vertrouwd als het heeft laten zien dat het vandaag reproduceert. De aanpak valideren op een vergelijkbare bestaande lijn, met echte verdelingen, geeft dat bewijs. Honderd runs met gemiddelden herhalen dezelfde fout honderd keer, een animatie bewijst niets over output, en een garantie van een leverancier is een invoer om te controleren, geen uitkomst."
    },
    {
      "id": "b39",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Een model is speelgoed als er geen beslissing van afhangt, als een spreadsheet het antwoord al geeft, als de data om het te voeden niet bestaan, of als het een mooie 3D-animatie is die niemand bijwerkt."
      },
      "kind": "mc",
      "q": "Welk model is waarschijnlijk speelgoed in plaats van een beslissingsinstrument?",
      "options": [
        "Een gedetailleerd model van één losstaande machine met vaste cyclustijd en zonder storingen, waar een spreadsheet dezelfde output geeft",
        "Een stroommodel van de nieuwe verpakkingslijn met haar storingsdata, gebruikt om de buffergrootte te kiezen voordat de transporteurs worden besteld",
        "Een model voor virtuele inbedrijfstelling, gebruikt om de PLC-code te testen voordat de machine wordt geleverd",
        "Een model van de bottleneckcel, gevalideerd tegen de output van vorige maand, gebruikt om een tweede robot te dimensioneren"
      ],
      "answer": "Een gedetailleerd model van één losstaande machine met vaste cyclustijd en zonder storingen, waar een spreadsheet dezelfde output geeft",
      "why": "Een model is speelgoed als er geen beslissing van afhangt of als een spreadsheet het antwoord al geeft. Eén machine zonder variatie is precies dat geval. De andere drie dienen elk een beslissing die genomen wordt voordat het geld is uitgegeven: een buffergrootte, code die op dag één moet werken en een aantal robots."
    },
    {
      "id": "b40",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Voed het met echte verdelingen van cyclustijden en storingen, niet met gemiddelden: een machine die gemiddeld 30 seconden doet maar soms 90, gedraagt zich heel anders dan een die altijd 30 doet."
      },
      "kind": "mc",
      "q": "Een vuller staat tussen een mixer en een afdopmachine met een kleine buffer. In een model krijgt hij de gemiddelde cyclustijd van 14,4 seconden, maar in het echt duren de meeste cycli 12 seconden en één op de twintig 60 seconden door een storing. Wat doet alleen het gemiddelde met de uitkomst?",
      "options": [
        "Het maakt de output lager dan in het echt, omdat de trage cycli dubbel worden geteld in het model",
        "Het maakt voor de output geen verschil, want de gemiddelde cyclustijd van de vuller is gelijk",
        "Het model gaat er trager van draaien, omdat gemiddelden meer rekentijd kosten dan losse waarden",
        "Het verbergt het blokkeren en leeglopen door trage cycli, dus de output lijkt hoger dan hij is"
      ],
      "answer": "Het verbergt het blokkeren en leeglopen door trage cycli, dus de output lijkt hoger dan hij is",
      "why": "Met alleen het gemiddelde krijgt de vuller nooit de lange storing die de buffer leegmaakt en zijn buren stilzet, dus blokkeren en leeglopen verdwijnen en lijkt de output te mooi. Het model heeft de echte verdeling van cyclustijden en storingen nodig om zich als de lijn te gedragen."
    },
  ],
};
