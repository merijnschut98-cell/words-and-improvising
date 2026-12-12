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
      "q": "Het mengloggboek van een verffabriek komt vier uur na elke batch in de database. Voor welk gebruik is die vertraging een datakwaliteitsprobleem?",
      "options": [
        "De energie per batch over een heel jaar uitrekenen",
        "De reinigingscycli van dit kwartaal vergelijken met hetzelfde kwartaal vorig jaar",
        "Direct na een batch beslissen of hij naar de vullijn mag",
        "Uitzoeken welke leverancier van oplosmiddel vorig jaar de meeste geblokkeerde batches veroorzaakte"
      ],
      "answer": "Direct na een batch beslissen of hij naar de vullijn mag",
      "why": "Datakwaliteit betekent geschikt voor het gebruik. Een vertraging van vier uur doet er niet toe voor een analyse over een jaar of een kwartaal, maar is te laat voor een vrijgavebeslissing die direct na de batch wordt genomen."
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
        "Er is een tweede edge gateway nodig, want één gateway kan geen twee verschillende protocollen lezen",
        "Iemand moet per register vastleggen wat het betekent: de naam, de eenheid en de schaalfactor ervan",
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
        "Vastleggen welke foliepartij in elk tijdvenster op de lijn lag en dat aan de tagdata koppelen",
        "Op de 40 tags een model bouwen dat afkeur voorspelt en kijken welke tag het zwaarst weegt",
        "Eerst alle tags opschonen: klokverschillen en eenheden moeten kloppen voordat je iets vergelijkt"
      ],
      "answer": "Vastleggen welke foliepartij in elk tijdvenster op de lijn lag en dat aan de tagdata koppelen",
      "close": "De leverancier om zijn eigen kwaliteitsgegevens van de geleverde foliepartij vragen",
      "why": "Een stroom tagwaarden zegt weinig zonder context. Als je elk tijdvenster koppelt aan de foliepartij die liep, kun je de nieuwe leverancier met de oude vergelijken. De gegevens van de leverancier, een model of meer opschonen vertellen niet welke folie wanneer liep."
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
        "De klok van de machine loopt voor op die van de gateway, waardoor de stops korter lijken",
        "Operators hebben voor de korte stops geen redencode ingevoerd, dus het systeem laat ze weg",
        "De gateway buffert data bij netwerkuitval en verliest een deel daarvan bij het doorsturen",
        "De meeste stops beginnen en eindigen tussen twee uitlezingen in en komen niet in de data"
      ],
      "answer": "De meeste stops beginnen en eindigen tussen twee uitlezingen in en komen niet in de data",
      "why": "Eén keer per minuut uitlezen kan elke stop missen die korter is dan een minuut. Als je de status als gebeurtenis vastlegt, op het moment dat hij verandert, staat elke stop erin, hoe kort ook. Een klokverschil verschuift tijden maar haalt geen stops weg, ontbrekende redencodes halen stops niet uit machinedata, en een buffer doet er alleen toe als het netwerk wegvalt."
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
      "q": "Nadat een nieuw bottelproduct in het MES is vrijgegeven, springt de output per uur van lijn 2 binnen een week 30% omhoog, terwijl de pallets die de lijn verlaten gelijk zijn aan voorheen. Welke controles zijn zinvol? Selecteer alles wat past.",
      "options": [
        "Het aantal flessen per cyclus in de routing van het nieuwe product controleren",
        "Het nieuwe niveau overnemen als nulmeting, want het MES is het leidende systeem",
        "Nagaan of de productgegevens het nieuwe product in flessen tellen, terwijl de oude producten in dozen werden geteld",
        "De lijst met redencodes uitbreiden zodat de stops beter worden verklaard",
        "De MES-telling over de week vergelijken met de pallets die de lijn hebben verlaten",
        "Operators vanaf nu aan het eind van hun dienst de output met de hand laten tellen"
      ],
      "answers": [
        "Het aantal flessen per cyclus in de routing van het nieuwe product controleren",
        "Nagaan of de productgegevens het nieuwe product in flessen tellen, terwijl de oude producten in dozen werden geteld",
        "De MES-telling over de week vergelijken met de pallets die de lijn hebben verlaten"
      ],
      "why": "Een output die in het systeem stijgt terwijl de pallets gelijk blijven, wijst op instellingen en niet op de lijn. De flessen per cyclus en de eenheid in de productgegevens bepalen hoe een machinesignaal een telling wordt, en de pallets laten zien wat er echt uitkwam. Het nieuwe niveau als nulmeting nemen accepteert de fout, een snellere teller herstelt een verkeerde omrekening niet, en met de hand tellen vervangt de fout door extra werk."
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
      "q": "Een fabriek introduceert zo’n vier nieuwe producten per maand. In het MES voert een planner de routing en cyclustijd van een nieuw product in na de eerste run, als de cijfers vreemd lijken. Welke verandering is het beste?",
      "options": [
        "Operators de cyclustijd op de terminal laten aanpassen als ze denken dat hij niet klopt of te traag is",
        "Nog een analist aannemen die de cyclustijden van de nieuwe producten aan het einde van de maand corrigeert",
        "Een complete routing en een afgesproken ideale cyclustijd, met een eigenaar, eisen voordat de eerste order wordt vrijgegeven",
        "De OEE van nieuwe producten de eerste maand uit de managementrapporten weglaten, totdat de cijfers zich hebben gestabiliseerd"
      ],
      "answer": "Een complete routing en een afgesproken ideale cyclustijd, met een eigenaar, eisen voordat de eerste order wordt vrijgegeven",
      "close": "Nog een analist aannemen die de cyclustijden van de nieuwe producten aan het einde van de maand corrigeert",
      "why": "Een foute stamdatawaarde werkt door in elk rapport dat hem gebruikt, dus de controle hoort vóór de eerste order, waar de fout goedkoop is, en met een eigenaar die ervoor instaat. Corrigeren aan het einde van de maand is te laat, vrije wijzigingen op de terminal scheppen nieuwe waarden zonder eigenaar, en cijfers weglaten verbergt het probleem."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceerbaarheid (traceability), of genealogie, legt vast welke grondstofpartijen in welke eindpartijen of serienummers zijn gegaan, terug en vooruit."
      },
      "kind": "order",
      "q": "Een klant stuurt een tandwielkast met serienummer 88213 terug met een gescheurde behuizing. Je wilt weten welke andere klanten behuizingen uit dezelfde harspartij kregen. Zet de stappen in de goede volgorde.",
      "items": [
        "Opzoeken welke harspartij in de behuizing van serienummer 88213 is gegaan",
        "De andere eindpartijen en serienummers opsommen die uit die harspartij zijn gemaakt",
        "Nagaan welke daarvan al zijn verzonden, en naar wie",
        "Die klanten inlichten en afspreken wat er met de geraakte exemplaren gebeurt"
      ],
      "why": "Genealogie loopt eerst terug, van het eindproduct naar de grondstofpartij, en dan vooruit, van die partij naar elke andere eindpartij waarin ze is gegaan. Pas dan zie je wat de fabriek heeft verlaten en wie het heeft."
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
      "text": "De nachtelijke laadronde van de weegstations brengt normaal zo’n 48.000 rijen. Vannacht stopte de job halverwege en laadde 21.000 rijen. Elke rij is geldig en uniek, en de nieuwste rij is van vanochtend 03:10. Een bereikregel laat de lading door; een ___controle zou hem melden.",
      "accept": [
        "volume"
      ],
      "choices": [
        "volume",
        "versheid",
        "formaat",
        "uniciteit"
      ],
      "why": "Een lading die halverwege stopte, kan toch alleen geldige, unieke en recente waarden bevatten, dus bereikregels laten haar door. Een volumecontrole vergelijkt het aantal rijen met het gebruikelijke aantal en meldt het gat. Een versheidscontrole vraagt of de data recent zijn veranderd, en dat zijn ze, een formaatcontrole kijkt naar hoe een waarde is geschreven, en een uniciteitscontrole zoekt dubbelen."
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
        "Nagaan wat er op lijn 2 is veranderd rond het moment dat het slagingspercentage begon te dalen, zoals een nieuwe scanner, etiket of pallettype",
        "De drempel van de regel verlagen naar 90%, zodat hij weer slaagt",
        "Kijken of de ontbrekende partijnummers zich concentreren in één dienst, één product of één scanpunt",
        "Het kwaliteitsteam de ontbrekende partijnummers eens per week uit de papieren laten aanvullen",
        "De mensen die op partijnummers vertrouwen, zoals bij recalls, waarschuwen dat het slagingspercentage is gezakt"
      ],
      "answers": [
        "Nagaan wat er op lijn 2 is veranderd rond het moment dat het slagingspercentage begon te dalen, zoals een nieuwe scanner, etiket of pallettype",
        "Kijken of de ontbrekende partijnummers zich concentreren in één dienst, één product of één scanpunt",
        "De mensen die op partijnummers vertrouwen, zoals bij recalls, waarschuwen dat het slagingspercentage is gezakt"
      ],
      "why": "Datakwaliteit managen betekent uitzoeken waarom de records fout worden gemaakt: wat er rond het begin van de daling is veranderd, en of de ontbrekende nummers zich concentreren, wijst naar de oorzaak zodat je die bij de bron kunt oplossen. De mensen die partijnummers gebruiken moeten weten hoeveel ze die tussentijds kunnen vertrouwen. De pallets in het rapport weglaten, de drempel verlagen of nummers met de hand aanvullen verbergt de daling in plaats van haar te stoppen."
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
        "Een tabel met de 56 dagwaarden waarin de dagen onder het doel rood zijn",
        "Een meter met de waarde van vandaag en een groene, gele en rode zone",
        "Een 3D-kolommengrafiek met een kolom per dag en een gearceerde achtergrond",
        "Een lijngrafiek met de dagwaarden en het doel van 96% als referentielijn"
      ],
      "answer": "Een lijngrafiek met de dagwaarden en het doel van 96% als referentielijn",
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
      "kind": "all",
      "q": "Een fabriek wil getallen die waarschuwen voor te late leveringen voordat die gebeuren. Welke van deze zijn voorlopende indicatoren? Selecteer alles wat past.",
      "options": [
        "Het percentage orders dat vorige maand op tijd is geleverd",
        "Het aandeel orders dat met zijn materiaal op voorraad aan de lijn is vrijgegeven",
        "Het aantal klachten van klanten over te late leveringen dit kwartaal",
        "Het aantal inkoopregels voor de komende week dat bij de leverancier al te laat is",
        "De gemiddelde doorlooptijd van de orders die vorige week zijn geleverd"
      ],
      "answers": [
        "Het aandeel orders dat met zijn materiaal op voorraad aan de lijn is vrijgegeven",
        "Het aantal inkoopregels voor de komende week dat bij de leverancier al te laat is"
      ],
      "why": "Een voorlopende indicator beweegt vóór het resultaat. Orders die zonder hun materiaal zijn vrijgegeven, en inkoopregels die bij de leverancier al te laat zijn, leiden tot te late leveringen tenzij iemand nu ingrijpt. Het op-tijd-percentage, de klachten en de doorlooptijd van geleverde orders melden wat al gebeurd is."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "En het is om te volgen, niet om te graven; graven hoort in een apart rapport."
      },
      "kind": "all",
      "q": "Een ochtendoverleg van 15 minuten beslist welke orders met voorrang moeten en waar mensen naartoe verplaatst worden. Het dashboard voor dat overleg heeft ruimte voor een handvol getallen. Welke verzoeken horen erop thuis? Selecteer alles wat past.",
      "options": [
        "First pass yield per lijn van gisteren, tegen het doel, met de trend van de afgelopen weken",
        "Een gedetailleerd rapport met de stopredenen per machine over de afgelopen twaalf maanden",
        "Een filterpaneel op het dashboard om een willekeurige machine, product en periode te kiezen",
        "Het aantal orders dat zijn verzenddatum dreigt te missen, per klant",
        "De lijst met openstaande onderhoudsorders met hun onderdelenlijsten",
        "Leveringen van leveranciers die de komende twee dagen verwacht worden en nog niet binnen zijn"
      ],
      "answers": [
        "First pass yield per lijn van gisteren, tegen het doel, met de trend van de afgelopen weken",
        "Het aantal orders dat zijn verzenddatum dreigt te missen, per klant",
        "Leveringen van leveranciers die de komende twee dagen verwacht worden en nog niet binnen zijn"
      ],
      "why": "Het overleg heeft één doel, beslissen wat vandaag met voorrang moet, en een dashboard is om de weinige getallen te volgen die die beslissing steunen. Graven hoort in een apart rapport: stopredenen over een jaar, een paneel om mee te verkennen en onderhoudsdetails dienen andere beslissingen."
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
        "quote": "IT-fundamenten (eng.itbasics) legt het stermodel uit en waarom slordige koppelingen dubbel tellen."
      },
      "kind": "mc",
      "q": "Een analist koppelt in het model de stoptabel aan de ordertabel, en de koppeling geeft elke stop één rij per orderregel. De stilstandsuren in het rapport zijn nu 1,8 keer het MES-totaal. Waar moet hij het eerst kijken?",
      "options": [
        "Bij het vernieuwingsschema: het rapport toont een mix van oude en nieuwe data",
        "Bij de rapportpagina: het soort grafiek bepaalt hoe uren worden opgeteld",
        "Bij de relatie tussen de twee tabellen: een stop komt er nu meerdere keren in voor",
        "Bij de licentie: een Pro-werkruimte telt uren anders op dan een Premium-werkruimte"
      ],
      "answer": "Bij de relatie tussen de twee tabellen: een stop komt er nu meerdere keren in voor",
      "why": "Een koppeling die een stop herhaalt voor elke orderregel laat zijn uren meerdere keren meetellen. Dat is een modelleerfout in de tweede laag, die een zuiver stermodel voorkomt. Het soort grafiek, het vernieuwmoment en de licentie vermenigvuldigen geen uren."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Veel Lean-fabrieken werken met getrapt overleg (tiered meetings): tier 1 bij de lijn aan het begin van elke dienst, tier 2 voor de afdeling, tier 3 voor de fabriek, waarbij elke laag doorgeeft wat hij zelf niet kan oplossen."
      },
      "kind": "best",
      "q": "Op het tier 1-bord van lijn 5 loopt het team al drie dagen achter op plan, omdat een ingekocht onderdeel steeds te laat komt, wat het team niet kan beïnvloeden. Wat is de beste volgende stap in een getrapt overleg?",
      "options": [
        "Het probleem doorgeven aan het tier 2-overleg, dat op de toelevering kan sturen",
        "Wachten op het tier 3-overleg van de fabriek, dat naar trends over weken kijkt",
        "Het uur-per-uurbord op het lijnscherm vervangen door een wekelijks pareto-diagram",
        "Het op het tier 1-bord laten staan tot het team het zelf heeft opgelost"
      ],
      "answer": "Het probleem doorgeven aan het tier 2-overleg, dat op de toelevering kan sturen",
      "close": "Wachten op het tier 3-overleg van de fabriek, dat naar trends over weken kijkt",
      "why": "Elke laag geeft door wat hij zelf niet kan oplossen. Het team kan de toelevering niet beïnvloeden, dus gaat het naar het afdelingsniveau, waar iemand met inkoop kan praten. Het op de lijn laten staan houdt het vast, wachten op tier 3 is te traag, en het lijnscherm aanpassen doet niets aan het late onderdeel."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Een scherm kan andon-oproepen tonen, maar vervangt de oproep zelf niet."
      },
      "kind": "best",
      "q": "Op lijn 6 toont een nieuw scherm andon-oproepen in rood. Sindsdien drukken operators op de knop en gaan ze door, in de veronderstelling dat de supervisor het scherm ziet, en de tijd tot er hulp komt is verdubbeld. Wat is de beste manier vooruit?",
      "options": [
        "De andon-oproepen op het scherm uitzetten en voor de hele lijn weer naar het whiteboard gaan",
        "Het scherm op een groter display boven de lijn hangen, zodat de supervisors op de werkvloer geen oproep kunnen missen",
        "Operators twee keer op de knop laten drukken, zodat de oproep in het rood op het scherm opvalt",
        "Het licht of geluid bij de lijn als de oproep zelf houden en het scherm de oproepen alleen laten tonen en vastleggen"
      ],
      "answer": "Het licht of geluid bij de lijn als de oproep zelf houden en het scherm de oproepen alleen laten tonen en vastleggen",
      "close": "Het scherm op een groter display boven de lijn hangen, zodat de supervisors op de werkvloer geen oproep kunnen missen",
      "why": "Een scherm is een goede weergave en vastlegging, maar vervangt de oproep zelf niet: een licht of geluid bij de lijn brengt hulp op gang. Een groter scherm hangt nog steeds af van iemand die kijkt, twee keer drukken is een omweg, en terug naar het whiteboard gooit de vastlegging weg."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Veel locaties lopen elke maand alle alerts na en schrappen die waar niemand op handelde."
      },
      "kind": "best",
      "q": "Een fabriek laat elke engineer alerts aanmaken in zijn dataplatform. Na een jaar zijn er 400 regels, en de onderhoudsleider zegt dat hij op ongeveer één op de twintig alerts handelt. De directie wil dat een centraal team elke nieuwe alert goedkeurt, maar engineers zeggen dat nuttige alerts er dan nooit komen. Wat is de beste manier vooruit?",
      "options": [
        "Het aanmaken naar het centrale team verplaatsen, zodat de regels onderling consistent blijven en het aantal alerts laag blijft",
        "Het aanmaken open houden, maar bij elke alert een eigenaar en een actie eisen en ongebruikte alerts maandelijks schrappen",
        "De regels laten zoals ze zijn en de regels dempen die vaker dan tien keer per week afgaan, om de ruis te beperken",
        "De alerts naar een gedeelde mailbox sturen die de onderhoudsleider dagelijks leest, vóór zijn eerste overleg"
      ],
      "answer": "Het aanmaken open houden, maar bij elke alert een eigenaar en een actie eisen en ongebruikte alerts maandelijks schrappen",
      "close": "Het aanmaken naar het centrale team verplaatsen, zodat de regels onderling consistent blijven en het aantal alerts laag blijft",
      "why": "Open aanmaken laat alerts vermenigvuldigen en een centrale poort houdt nuttige tegen. Een lichte afspraak, een eigenaar en een benoemde actie per alert, plus een maandelijkse controle die schrapt waar niemand op handelde, houdt de voordelen van beide. Aanmaken bij een centraal team brengt de flessenhals terug, dempen op aantal kan een echte storing het zwijgen opleggen, en een gedeelde mailbox leidt tot alertmoeheid."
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
      "q": "Een sensor in een koelcel leest de temperatuur één keer per minuut. Als de deur openstaat, ligt de aflezing 2 tot 4 minuten boven de grens, wat onschuldig is; voedsel loopt pas risico na zo’n 30 minuten boven de grens. De alert gaat nu af bij de eerste aflezing boven de grens. Wat is de beste aanpassing?",
      "options": [
        "De alert laten afgaan na twee aflezingen achter elkaar boven de grens",
        "De alert laten afgaan na 30 minuten boven de grens, als het voedsel risico loopt",
        "De alert laten afgaan als de aflezing zo’n 10 minuten boven de grens is gebleven",
        "De grens met 2 °C verhogen, zodat deuropeningen hem niet meer halen"
      ],
      "answer": "De alert laten afgaan als de aflezing zo’n 10 minuten boven de grens is gebleven",
      "close": "De alert laten afgaan na 30 minuten boven de grens, als het voedsel risico loopt",
      "why": "Persistentie betekent alleen alarmeren als een waarde buiten de grens blijft. De wachttijd moet langer zijn dan de onschuldige uitschieters van maximaal 4 minuten en kort genoeg om tijd te laten voor actie voordat het voedsel bij 30 minuten risico loopt: zo’n 10 minuten doet beide. Twee aflezingen gaan nog steeds af bij een deuropening, 30 minuten wachten laat geen tijd om te handelen, en een hogere grens verbergt echte, kleinere afwijkingen."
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
          "Verpakkingslijn 2 zat op drie van de laatste vijf dagen onder het opbrengstdoel",
          "Een punt op het dashboard en op de agenda van het weekoverleg, met een eigenaar voor de actie"
        ],
        [
          "De nachtelijke vernieuwing van het OEE-rapport is mislukt",
          "Een bericht aan de rapporteigenaar, vóór het eerste overleg dat het rapport gebruikt"
        ],
        [
          "De first pass yield van vandaag is 97,1% tegen een doel van 97,5%",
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
        "quote": "Dezelfde productie is vaak drie verschillende getallen."
      },
      "kind": "best",
      "q": "De MES-tegel voor lijn 3 toont voor vorige week een OEE van 78%, terwijl het SCADA-scherm 84% toont. De plantmanager vraagt welke klopt. Wat is de beste eerste vraag?",
      "options": [
        "Wat telt elk systeem, en hoe definieert elk systeem geplande tijd en goede stuks?",
        "Welk van de twee getallen zit het dichtst bij de machine, want dat is de waarheid?",
        "Wat is het gemiddelde van de twee getallen, zodat beide systemen recht wordt gedaan?",
        "Welk van de twee vernieuwt het vaakst, want het nieuwste getal is het beste?"
      ],
      "answer": "Wat telt elk systeem, en hoe definieert elk systeem geplande tijd en goede stuks?",
      "close": "Welk van de twee getallen zit het dichtst bij de machine, want dat is de waarheid?",
      "why": "Dezelfde productie wordt vaak op verschillende manieren geteld, en elk systeem klopt voor zijn eigen doel. Een OEE hangt af van wat er geteld wordt en hoe tijd en goede stuks zijn gedefinieerd, dus dat komt eerst; pas daarna kun je afspreken welk systeem de bron van waarheid voor de KPI is. Het getal dat het dichtst bij de machine zit kiezen, middelen of het nieuwste nemen slaat die stap over."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "De PLC zit het dichtst bij de werkelijkheid; bestaande systemen zijn sneller en veiliger aan te tappen."
      },
      "kind": "best",
      "q": "Een team heeft de ovenwaarde van lijn 4 elke minuut nodig voor een rapport. De historian bewaart de temperatuur al om de 5 seconden. Een ontwikkelaar stelt voor de PLC rechtstreeks met een script uit te lezen. Wat is het beste advies?",
      "options": [
        "Het MES de ovenwaarde laten leveren, want dat kent de orders",
        "De PLC rechtstreeks uitlezen, want de PLC zit het dichtst bij de werkelijkheid en de historian kan achterlopen",
        "De PLC rechtstreeks uitlezen zodra IT de poort in het kantoornetwerk heeft geopend",
        "Eerst uit de historian lezen; het signaal wordt daar al verzameld en de PLC krijgt er geen extra belasting bij"
      ],
      "answer": "Eerst uit de historian lezen; het signaal wordt daar al verzameld en de PLC krijgt er geen extra belasting bij",
      "close": "De PLC rechtstreeks uitlezen, want de PLC zit het dichtst bij de werkelijkheid en de historian kan achterlopen",
      "why": "Bestaande systemen zoals de historian zijn sneller en veiliger aan te tappen, en een waarde om de 5 seconden is ruim genoeg voor een rapport per minuut. De PLC rechtstreeks uitlezen geeft extra belasting en risico en vraagt eerst de besturingsengineer en OT-security, IT alleen kan dat niet goedkeuren, en het MES bewaart geen procesdata op dit detailniveau."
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
        "De nachtelijke job draait vóór het lab de correcties van de dag invoert, dus hij mist die van dezelfde dag",
        "De laadronde pakt rijen op aanmaakdatum, dus een gecorrigeerde oude rij komt er niet meer in",
        "Het rapport vernieuwt vaker dan de dataload, dus het toont een oude kopie"
      ],
      "answer": "De laadronde pakt rijen op aanmaakdatum, dus een gecorrigeerde oude rij komt er niet meer in",
      "why": "Een incrementele load is snel omdat hij alleen ophaalt wat nieuw is, maar een correctie op een oud record is niet nieuw en wordt gemist als de load daar niet voor is ontworpen, bijvoorbeeld met een tijdstip van laatste wijziging. Een nachtelijke job die vóór de correcties van dezelfde dag draait verklaart alleen gemiste correcties van dezelfde dag, en transformeren vóór het laden of de vernieuwfrequentie verklaren niet waarom een oude rij onveranderd blijft."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Veel platforms noemen hun lagen brons (ruw), zilver (opgeschoond) en goud (klaar voor rapporten), de zogeheten medallion-architectuur; de namen verschillen."
      },
      "kind": "best",
      "q": "Een platform bewaart data in een brons-, zilver- en goudlaag. Een nieuw Power BI-rapport heeft afkeur per product per dag nodig. Welke laag is de beste bron voor het semantisch model?",
      "options": [
        "Brons, want de ruwe data bevatten het meeste detail voor het afkeurrapport van dit product",
        "Goud: opgeschoonde data, gecombineerd en klaargemaakt voor rapporten, zoals afkeur per product",
        "Brons en zilver samen, zodat het rapport de opschoonstappen zelf kan herhalen en controleren",
        "Geen laag: Power BI hoort rechtstreeks uit de bronsystemen te lezen, zonder platform of model ertussen"
      ],
      "answer": "Goud: opgeschoonde data, gecombineerd en klaargemaakt voor rapporten, zoals afkeur per product",
      "close": "Brons, want de ruwe data bevatten het meeste detail voor het afkeurrapport van dit product",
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
      "q": "Een historian bevat secondewaarden van 3.000 tags. Een team wil ze allemaal naar de cloud kopiëren ‘voor toekomstige AI’, terwijl de eerste toepassing een wekelijks energierapport per lijn is. Wat is het beste advies?",
      "options": [
        "De energietotalen per lijn en dienst voor het rapport kopiëren en de ruwe seconden in de historian laten",
        "De data in de historian laten en het rapport eraan koppelen, want de cloud voegt vertraging toe",
        "De tags van de grootste energieverbruikers kopiëren, maar dan op de volle snelheid van één waarde per seconde",
        "Het nu kopiëren, want opslag in de cloud is goedkoop en een latere AI-toepassing wil misschien het volledige detail"
      ],
      "answer": "De energietotalen per lijn en dienst voor het rapport kopiëren en de ruwe seconden in de historian laten",
      "close": "Het nu kopiëren, want opslag in de cloud is goedkoop en een latere AI-toepassing wil misschien het volledige detail",
      "why": "Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt. Totalen per dienst beantwoorden de vraag van vandaag met een fractie van het volume, terwijl de historian het detail bewaart voor de dag dat een vraag het nodig heeft. Het rapport rechtstreeks aan de historian koppelen negeert het platform, en een kopie per seconde van de grootste verbruikers betaalt nog steeds voor detail waar niemand om vroeg."
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Typische fout: een data-eigenaar die op papier staat maar nooit iets beslist."
      },
      "kind": "best",
      "q": "De plantmanager is op papier de data-eigenaar voor stilstand. Het afgelopen jaar heeft IT de redenlijst drie keer aangepast op verzoek van wie er maar om vroeg, en elke keer ging er een rapport kapot. Wat is de beste oplossing?",
      "options": [
        "De redenlijst een jaar bevriezen, zodat er in de rapporten niets meer kan kapotgaan",
        "Het eigenaarschap naar IT verplaatsen, want IT voert de wijzigingen toch al door en beheert de lijst",
        "De eigenaar elke wijziging laten beslissen, met een steward die haar voorbereidt en de rapporteigenaren vooraf informeren",
        "Elke rapporteigenaar een privékopie van de lijst laten houden, zodat wijzigingen elders zijn rapport niet bereiken, ook niet bij een nieuwe versie"
      ],
      "answer": "De eigenaar elke wijziging laten beslissen, met een steward die haar voorbereidt en de rapporteigenaren vooraf informeren",
      "close": "Het eigenaarschap naar IT verplaatsen, want IT voert de wijzigingen toch al door en beheert de lijst",
      "why": "Een eigenaar die alleen op papier bestaat is een typische fout: iemand moet over wijzigingen beslissen, en de gebruikers van de data moeten het horen voordat het live gaat. De steward doet het dagelijkse werk, de eigenaar beslist. IT houdt de systemen draaiend maar kan niet bepalen wat een categorie betekent, een bevroren lijst houdt de fabriek van leren af, en privékopieën splitsen één betekenis in meerdere."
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
        "De teamleiders vragen het bij het BI-team te melden zodra ze naar een andere lijn gaan",
        "De rechten aan een rol per lijn koppelen en mensen tussen rollen verplaatsen, zodat een overstap één wijziging is",
        "De dashboards afsluiten en het BI-team wekelijks een pdf van hun lijn naar de teamleiders laten sturen",
        "De teamleiders toegang geven tot de gegevens van de hele fabriek en erop vertrouwen dat ze naar hun eigen lijn kijken"
      ],
      "answer": "De rechten aan een rol per lijn koppelen en mensen tussen rollen verplaatsen, zodat een overstap één wijziging is",
      "why": "Bij rolgebaseerde toegang horen de rechten bij de rol, bijvoorbeeld teamleider van lijn 3, en worden mensen eraan toegewezen. Bij een reorganisatie verandert dan één toewijzing en verdwijnt de oude toegang vanzelf mee. Mensen vragen het te melden, pdf’s sturen en alles openzetten laten het probleem bij mensen liggen of geven meer weg dan nodig."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "elk domein, zoals productie, onderhoud of kwaliteit, publiceert zijn data als product, met een eigenaar, documentatie en kwaliteitsbeloften, op een gedeeld platform"
      },
      "kind": "mc",
      "q": "Een adviseur zegt dat productie zijn stilstandsdata als ‘dataproduct’ moet publiceren. Welke van deze telt als dataproduct in de zin van data mesh?",
      "options": [
        "Een gedeelde map met de Excel-exports die de afdelingen zelf van de stilstandsdata hebben gemaakt, per afdeling",
        "Een kopie van de MES-stilstandstabel die IT ’s nachts in het platform laadt, voor gebruik door de rapporten",
        "Een Power BI-rapport met de stilstands-KPI’s, gebouwd en onderhouden door het BI-team voor de managers",
        "De stilstandstabel, met een benoemde eigenaar, veldbeschrijvingen, een beloofde versheid en een contactpersoon"
      ],
      "answer": "De stilstandstabel, met een benoemde eigenaar, veldbeschrijvingen, een beloofde versheid en een contactpersoon",
      "why": "Data mesh vraagt dat elk domein zijn data als product publiceert: met een eigenaar, documentatie en kwaliteitsbeloften, op een gedeeld platform. Een kopie die IT laadt, een rapport van iemand anders en een map met exports hebben geen eigenaar die de gebruikers kwaliteit belooft."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Baten tellen alleen als ze geld worden: vrijgespeelde uren tellen als je meer verkoopt, of diensten of overuren schrapt."
      },
      "kind": "all",
      "q": "Een pilotrapport claimt de onderstaande baten. Welke daarvan mogen in de businesscase als geld meetellen? Selecteer alles wat past.",
      "options": [
        "Minder storingen op de bottleneck laten de fabriek 3% meer verzenden uit een orderachterstand waar klanten op wachten",
        "Planners besteden vier uur per week minder aan het zoeken naar data, en hun werkdruk per week blijft gelijk",
        "Snellere omstellingen laten een lijn haar zaterdagse overwerkdienst laten vervallen",
        "De OEE stijgt 4 punten op een lijn die al meer maakt dan de fabriek kan verkopen",
        "Minder afkeur op de bottleneck betekent dat het bespaarde materiaal niet meer wordt ingekocht"
      ],
      "answers": [
        "Minder storingen op de bottleneck laten de fabriek 3% meer verzenden uit een orderachterstand waar klanten op wachten",
        "Snellere omstellingen laten een lijn haar zaterdagse overwerkdienst laten vervallen",
        "Minder afkeur op de bottleneck betekent dat het bespaarde materiaal niet meer wordt ingekocht"
      ],
      "why": "Baten tellen alleen als ze geld worden: extra verkoop die op de bottleneck wachtte, overwerk dat niet meer wordt betaald, en materiaal dat niet meer wordt ingekocht. Uren die vrijkomen voor mensen wier werkdruk gelijk blijft, en extra output zonder koper, veranderen niets aan wat de fabriek verdient of uitgeeft."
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
        "Hij draaide op een eenmalige opstelling, dus integratie en goedkeuring van de beveiliging moesten nog gebeuren",
        "De machines in de pilot waren te nieuw om representatief te zijn voor de oudere machines in de rest van de fabriek",
        "De pilot was te kort om enig voordeel van de data in de cijfers van de fabriek te laten zien",
        "De pilot verzamelde te weinig datapunten per machine voor een betrouwbaar resultaat op de lijn"
      ],
      "answer": "Hij draaide op een eenmalige opstelling, dus integratie en goedkeuring van de beveiliging moesten nog gebeuren",
      "why": "Een pilot op een tijdelijke opstelling moet worden herbouwd, met integratie en goedkeuring van de beveiliging, voordat hij kan opschalen; in dat gat lopen pilots vast, bekend als pilot purgatory. Een jaar is lang genoeg, en de andere oorzaken verklaren niet waarom een pilot die werkte toch een pilot blijft."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Ongesuperviseerd leren krijgt geen labels. Het vindt zelf structuur: groepen vergelijkbare producten, of datapunten die niet in het gewone patroon passen."
      },
      "kind": "match",
      "q": "Koppel elke taak aan de aanpak die erbij past.",
      "pairs": [
        [
          "Een pomp stoppen zodra de druk boven 8 bar komt",
          "Een vaste regel"
        ],
        [
          "Uit de instellingen voorspellen of een batch goed zal zijn, met 5.000 eerdere batches die als goed of afkeur zijn gemarkeerd",
          "Gesuperviseerd leren"
        ],
        [
          "Twee jaar lijnstops groeperen in terugkerende patronen, zonder labels",
          "Ongesuperviseerd leren"
        ]
      ],
      "why": "Een grens die iedereen kan opschrijven is een regel. Leren van voorbeelden waar het antwoord bij staat, hier goed of afkeur, is gesuperviseerd leren. Groepen of vreemde punten vinden in data zonder labels is ongesuperviseerd leren."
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
        "Nagaan hoe het model scoort op een latere periode, met nachtdiensten en de tweede leverancier erbij",
        "Blijven trainen tot de score op de trainingsdata zo hoog mogelijk is",
        "Mensen van de nachtdienst vragen wat er ’s nachts anders is, zoals materialen en snelheden, om te beoordelen of de dagpatronen standhouden",
        "De 93% ook voor de andere diensten als nauwkeurigheid melden, omdat de testset apart is gehouden",
        "De moeilijkste batches uit de testset halen, zodat de score eerlijk oogt",
        "Data van nachtdiensten en van beide leveranciers toevoegen en opnieuw trainen"
      ],
      "answers": [
        "Nagaan hoe het model scoort op een latere periode, met nachtdiensten en de tweede leverancier erbij",
        "Mensen van de nachtdienst vragen wat er ’s nachts anders is, zoals materialen en snelheden, om te beoordelen of de dagpatronen standhouden",
        "Data van nachtdiensten en van beide leveranciers toevoegen en opnieuw trainen"
      ],
      "why": "De trainingsdata dekken niet de variatie die het model zal tegenkomen. Test het op een latere periode die dat wel doet, vraag de mensen die weten hoe nachten verschillen, en train opnieuw met data van nachten en beide leveranciers. Een testset uit dezelfde smalle periode zegt niets over andere diensten, de trainingsscore opdrijven nodigt uit tot overfitting, en moeilijke batches weghalen maakt de test oneerlijk."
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
      "q": "Een fabriek wil een model dat afkeur per batch voorspelt. De enige labels zijn de afkeurhoeveelheden die in het ERP zijn geboekt, maar operators boeken afkeur vaak op welke order openstaat, dus een groot deel staat op de verkeerde batch. Wat is de beste eerste stap?",
      "options": [
        "Een ongesuperviseerde methode de batches zelf laten groeperen en de groepen achteraf samen met de operators een naam geven",
        "Voor een steekproef op de vloer nagaan hoe goed de geboekte afkeur klopt met wat er echt gebeurde",
        "Trainen op de labels zoals ze zijn en op de testset vertrouwen om de problemen te laten zien",
        "De batches zonder geboekte afkeur weglaten en de overige als juist beschouwen"
      ],
      "answer": "Voor een steekproef op de vloer nagaan hoe goed de geboekte afkeur klopt met wat er echt gebeurde",
      "close": "Een ongesuperviseerde methode de batches zelf laten groeperen en de groepen achteraf samen met de operators een naam geven",
      "why": "Een gesuperviseerd model kopieert zijn labels, fouten inbegrepen, en een testset uit dezelfde boekingen laat ze niet zien. Betere labels komen eerst. Ongesuperviseerd groeperen kan later helpen maar zegt niet welke batches echt zijn afgekeurd, en de batches zonder afkeur weglaten gooit de goede voorbeelden weg."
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
      "q": "Een anomaliemodel op 12 transportbandreductoren geeft zoveel meldingen dat monteurs het zijn gaan negeren; negen op de tien zijn vals. Wat gebeurt er als de drempel strenger wordt gezet?",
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
      "kind": "best",
      "q": "Bij een mixermotor geeft een anomaliemodel een melding de ochtend nadat de fabriek in een geplande wijziging het toerental van de motor van 1.200 naar 1.500 omw/min heeft verhoogd. Wat is de beste eerste stap?",
      "options": [
        "Het lager van de motor bij de eerstvolgende stop vervangen, want het model heeft abnormale trilling gezien",
        "Nagaan of de geplande toerentalwijziging de afwijking verklaart, voor je van storing uitgaat",
        "Het model opnieuw trainen op de data bij het nieuwe toerental en de oude data weggooien",
        "Een week wachten of de melding terugkomt voordat je iemand van onderhoud inlicht"
      ],
      "answer": "Nagaan of de geplande toerentalwijziging de afwijking verklaart, voor je van storing uitgaat",
      "close": "Het lager van de motor bij de eerstvolgende stop vervangen, want het model heeft abnormale trilling gezien",
      "why": "Een anomalie betekent “anders”, niet “kapot”. Een hoger toerental verandert de trilling van een gezonde motor, dus hij valt op zonder dat er iets stuk is. Ga eerst de verklaring na en beslis dan of het model het nieuwe toerental als normaal moet leren. Onderdelen vervangen, historie weggooien of in stilte wachten slaat die controle over."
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
          "De breedte van een rubberen afdichtingsprofiel meten tegen zijn tolerantie",
          "Regelgebaseerde vision"
        ],
        [
          "Leren huiden sorteren op zichtbare fouten zoals littekens en insectenbeten, die op elke huid anders eruitzien",
          "AI-vision die op gelabelde beelden is getraind"
        ],
        [
          "Een losse schroef in een afgesloten reductorhuis vinden",
          "Een techniek die naar binnen kijkt, zoals röntgen; een camera ziet het niet"
        ]
      ],
      "why": "Een breedte heeft een vast, meetbaar patroon, en dat meet regelgebaseerde vision nauwkeurig. Fouten die op elke huid anders eruitzien zijn niet in vaste regels te vatten, maar een deep-learningmodel kan ze leren van gelabelde voorbeelden. Een schroef in een afgesloten huis is voor elke camera onzichtbaar, welke software er ook draait, dus daar is een andere techniek voor nodig."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Keurders zijn het bij twijfelgevallen vaak oneens, en het model leert die onenigheid mee."
      },
      "kind": "best",
      "q": "Om een AI-systeem op gelakte panelen te trainen, labelen twee keurders 500 beelden als goed of fout. Ze zijn het over ongeveer één beeld op de zes oneens, meestal over kleine plekjes bij de rand. Wat is de beste manier om verder te gaan?",
      "options": [
        "Nog 2.000 beelden op dezelfde manier laten labelen door dezelfde keurders, zodat de onenigheid uitmiddelt",
        "Trainen op de beelden waarover beide keurders het eens zijn en de betwiste beelden weglaten uit de trainingsset",
        "Een derde keurder de meningsverschillen over de 500 beelden laten beslechten en het model op zijn oordelen trainen",
        "De keurders eerst afspreken wat bij de rand als fout telt, met beelden, en de betwiste beelden opnieuw labelen"
      ],
      "answer": "De keurders eerst afspreken wat bij de rand als fout telt, met beelden, en de betwiste beelden opnieuw labelen",
      "close": "Een derde keurder de meningsverschillen over de 500 beelden laten beslechten en het model op zijn oordelen trainen",
      "why": "Het model leert de onenigheid van de keurders mee, dus het eerste probleem is de onuitgesproken grens tussen goed en fout. Die grens afspreken met voorbeeldbeelden en de betwiste beelden opnieuw labelen geeft consistente labels. Een derde keurder beslecht losse gevallen zonder het criterium vast te leggen, betwiste beelden weglaten haalt precies de twijfelgevallen weg die het systeem zal tegenkomen, en meer beelden op dezelfde manier labelen voegt meer onenigheid toe."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Validatie betekent nagaan of het model de huidige werkelijkheid nabootst, voordat je zijn antwoorden over morgen vertrouwt."
      },
      "kind": "best",
      "q": "Een simulatie van een bestaande vullijn geeft 1.240 stuks per uur, terwijl de lijn in het echt 1.020 maakt. Het team wil het model toch gebruiken om de buffers van een geplande tweede lijn te dimensioneren. Wat is de beste reactie?",
      "options": [
        "Het model gebruiken om buffergroottes onderling te rangschikken, want de fout werkt dan op de groottes even sterk door",
        "Het model gebruiken, maar de uitkomsten met 18% verlagen zodat ze met de werkelijkheid van de bestaande lijn kloppen",
        "Eerst uitzoeken wat het model weglaat, zoals korte stops, dat met metingen toevoegen en opnieuw met 1.020 vergelijken",
        "Het model boven het gemeten getal vertrouwen, want het model zelf bevat geen meetfouten, anders dan het gemeten getal"
      ],
      "answer": "Eerst uitzoeken wat het model weglaat, zoals korte stops, dat met metingen toevoegen en opnieuw met 1.020 vergelijken",
      "close": "Het model gebruiken om buffergroottes onderling te rangschikken, want de fout werkt dan op de groottes even sterk door",
      "why": "Een model moet de output van vandaag nabootsen voordat zijn antwoorden over morgen te vertrouwen zijn. Een verschil van 18% betekent dat het verliezen weglaat, en de ontbrekende korte stops en het leeglopen bepalen juist hoe groot een buffer moet zijn, dus de uitkomst terugschalen of groottes vergelijken herstelt dat niet. Het gemeten getal is de werkelijkheid waartegen het model wordt gecontroleerd."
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
      "q": "Een plantmanager vraagt welke van vier voorgestelde modellen je als eerste zou financieren. Welke is waarschijnlijk speelgoed in plaats van een beslissingsinstrument?",
      "options": [
        "Een model van de bottleneckcel, gevalideerd tegen de output van vorige maand, gebruikt om een tweede robot te dimensioneren",
        "Een stroommodel van de geplande verpakkingslijn, gebouwd met gemeten storingsdata, om tussen twee lay-outs te kiezen",
        "Een model voor virtuele inbedrijfstelling van de nieuwe machine, gebruikt om de PLC-code te testen voordat de machine wordt geleverd",
        "Een live twin van de hele fabriek met realtimedata van elke machine, gestart zonder dat iemand een beslissing benoemde"
      ],
      "answer": "Een live twin van de hele fabriek met realtimedata van elke machine, gestart zonder dat iemand een beslissing benoemde",
      "why": "Een model is speelgoed als er geen beslissing van afhangt. Een live twin van alles kost maanden en voortdurend onderhoud, en zonder benoemde beslissing kan niemand zeggen waarvoor hij dient. De andere drie steunen elk een beslissing voordat er geld wordt uitgegeven: een lay-out, code die op dag één moet werken, en een aantal robots."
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
        "Het verbergt het blokkeren en leeglopen door trage cycli, dus de output lijkt hoger dan hij is",
        "Het maakt voor de output geen verschil, want de gemiddelde cyclustijd van de vuller is gelijk",
        "Het model gaat er trager van draaien, omdat gemiddelden meer rekentijd kosten dan losse waarden",
        "Het maakt de output lager dan in het echt, omdat de trage cycli dubbel worden geteld in het model"
      ],
      "answer": "Het verbergt het blokkeren en leeglopen door trage cycli, dus de output lijkt hoger dan hij is",
      "why": "Met alleen het gemiddelde krijgt de vuller nooit de lange storing die de buffer leegmaakt en zijn buren stilzet, dus blokkeren en leeglopen verdwijnen en lijkt de output te mooi. Het model heeft de echte verdeling van cyclustijden en storingen nodig om zich als de lijn te gedragen."
    },
  ],
};
