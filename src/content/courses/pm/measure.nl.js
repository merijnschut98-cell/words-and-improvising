// pm.measure (NL): Measure, the M of DMAIC: seeing the current process, the baseline and its data plan, flow and waste in numbers, and data you can trust.
export default {
  lessons: [
    {
      id: 'pm.measure.walk',
      gist: 'Measure maakt van het afgesproken probleem een beeld en een getal; je begint met één item door het proces te volgen en verspilling te zien.',
      title: 'Het proces lopen',
      pre: [
        {
          q: 'Define leverde je een getekende projectopdracht met doel, scope en SIPOC van een aansluitproces. Een manager vindt dat het team direct aan oplossingen kan beginnen. Wat voegt de fase Measure toe dat je nog niet hebt?',
          options: ['Een beeld van hoe het proces nu loopt en een getal om later mee te vergelijken', 'Een lijst met grondoorzaken, getoetst aan data uit het proces', 'Een shortlist met oplossingen die het team kan gaan proberen', 'Een stakeholderlijst met de mensen die zich tegen de verandering gaan verzetten'],
          answer: 'Een beeld van hoe het proces nu loopt en een getal om later mee te vergelijken',
          why: 'Measure laat de huidige situatie zien: een beeld en een getal. Grondoorzaken horen bij Analyse en oplossingen bij Improve. De projectopdracht en de stakeholders kwamen uit Define, dus die ontbreken niet.',
        },
      ],
      parts: [
        {
          id: 'walk',
          title: 'Eerst zien, dan meten',
          teach: ['In de procedure loopt een aansluitaanvraag in vijf rechte stappen. Loop je één echte aanvraag mee, dan zie je het formulier uitgeprint worden, twee dagen in een bak liggen en worden overgetypt. Een procedure laat zien hoe het proces hoort te lopen; de wandeling laat zien hoe het loopt.\n\nBegin Measure daarom te voet: volg één item, zoals een aanvraag, van de eerste tot de laatste stap van de SIPOC uit Define, de pagina die het proces op één vel zet. Praat met de mensen die het doen.', 'Measure is de tweede fase van DMAIC: Define, Measure, Analyse, Improve, Control. Define legde het probleem, het doel en de scope vast, dus wat wel en niet in het project zit. Measure levert de huidige situatie: hoe het proces vandaag echt loopt, in een beeld (de proceskaart) en in getallen (de nulmeting, met een plan voor de data). Zonder die startlijn kun je later niet laten zien dat er iets beter is geworden.'],
          why: ['Een procedure beschrijft hoe het werk hoort te lopen. Omwegen, wachten en overtypen ontstaan pas in de praktijk en staan nergens op papier, dus je ziet ze alleen door een echt item te volgen.', 'Een verbetering is het verschil tussen voor en na. Heb je het voor niet vastgelegd voordat je iets verandert, dan is het later niet meer te reconstrueren.'],
          simpler: ['Denk aan een route op de kaart. Op de kaart loopt de weg recht, maar pas als je zelf loopt merk je de omleiding, de dichte brug en het modderige stuk.', 'Denk aan afvallen. Wie zich niet weegt voordat hij begint, kan na drie maanden niet zeggen hoeveel er af is. De eerste weging is de startlijn waar elke latere weging mee vergeleken wordt.'],
          ask: ['r2'],
        },
        {
          id: 'eight',
          title: 'De acht verspillingen',
          teach: ['Kijk tijdens de wandeling door de bril van verspilling, in Lean het woord muda: werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt. Op een bottelarij rijdt een pallet met eindproduct naar het magazijn, terug naar de inpakhal en dan naar de laaddock. De klant krijgt niets van die ritjes. Dat is transport: dingen verplaatsen zonder dat het iets oplevert.', 'Er zijn acht verspillingen: transport, voorraad (te veel liggend), beweging (mensen die lopen of reiken), wachten, overproductie (meer of eerder maken dan nodig), overbewerking (iets twee keer of te uitgebreid doen), fouten en onbenut talent. De eerste zeven zijn de lijst van Ohno, de man die het productiesysteem van Toyota bedacht. De achtste, de ideeën en vaardigheden van mensen waar niemand om vraagt, kwam later in het Westen erbij.'],
          why: ['De klant is de maatstaf. Een stap telt als waarde als de klant hem zou missen als hij wegviel. Wat niemand wil betalen, kost tijd en geld zonder iets op te leveren.', 'Ohno keek naar materiaal en machines in een fabriek, dus zijn lijst gaat daarover. Dat mensen ideeën hebben die ongebruikt blijven, werd later als aparte verspilling toegevoegd.'],
          simpler: ['Denk aan een restaurantrekening. Je betaalt voor het eten dat je kreeg, niet voor het bord dat in de keuken viel of het gerecht dat twee keer werd klaargemaakt. Alles wat je niet had willen betalen, is verspilling.', 'Denk aan een keukenbrigade. Je kunt tellen hoeveel eten er in de prullenbak ging, maar ook hoeveel goede ideeën van de afwasser nooit zijn gehoord. Het tweede is onzichtbaarder, maar kost net zo goed.'],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'office',
          title: 'Verspilling op kantoor',
          teach: ['Op kantoor zie je verspilling zelden als een stapel op de vloer. Het ziet er zo uit: een dossier dat langs vijf mensen gaat (transport), een stapel openstaande aanvragen (voorraad), zoeken naar een document (beweging), een aanvraag die in een inbox ligt (wachten), een rapport dat niemand leest (overproductie), dezelfde gegevens in twee systemen typen (overbewerking), een formulier dat terugkomt om een ontbrekend veld (fouten) en een idee van een planner waar niemand om vraagt (onbenut talent).'],
          why: ['In een fabriek ligt verspilling als stapels in het zicht. Kantoorwerk bestaat uit informatie in systemen en inboxen, dus wachten en overtypen laten geen spoor achter dat je ziet.'],
          simpler: ['Denk aan een file en een volle inbox. De file zie je meteen, van de weg af. De inbox ziet alleen de eigenaar, terwijl er ook mensen op antwoord wachten.'],
          pictures: [
            {
              id: 'pm.measure.walk.wastes',
              alt: 'Tabel met de acht verspillingen en bij elk een voorbeeld op kantoor: transport, voorraad, beweging, wachten, overproductie, overbewerking, fouten en onbenut talent.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder loop je één aansluitaanvraag van een kleine zakelijke klant, van het online formulier tot de bevestiging van de aansluitdatum. Het formulier wordt uitgeprint en naar het planningsbureau gebracht (transport). Het ligt twee dagen in een bak (wachten). Een planner typt de gegevens opnieuw in het ontwerpsysteem (overbewerking). De klant krijgt drie e-mails over een ontbrekende kabeltekening (fouten). Een senior ontwerper die een sluiproute voor zulke aanvragen kent, wordt nooit gevraagd (onbenut talent).\n\nVijf verspillingen in één aanvraag, en geen ervan staat in de procedure.',
          },
          ask: ['r1'],
        },
        {
          id: 'system',
          title: 'Het systeem, niet de persoon',
          teach: ['In de fabriek ziet het er zo uit: kratten die twee keer verplaatst worden, een volle buffer (een tussenvoorraad naast de machine), lopen naar de gereedschapskamer, een machine die op materiaal wacht, onderdelen die vooruit gemaakt worden, extra polijsten, afval, een operator die nooit gevraagd wordt hoe de omstelling beter kan. Een deel van het werk dat niets toevoegt moet blijven, zoals een wettelijke veiligheidscontrole.', 'Verspilling zit in het systeem, niet in de persoon. Wie wacht of overtypt, doet wat de inrichting van het werk hem laat doen. Zeg daarom tegen het team wat in de weg zit, niet wie verspilt, en laat je aantekeningen eerst aan hen zien.'],
          why: ['Een wettelijke eis hangt niet af van wat de klant wil betalen. De wet dwingt de stap af, dus hij blijft ook al voegt hij voor de klant niets toe.', 'Mensen volgen de volgorde, de systemen en de overdrachten die ze hebben gekregen. De oorzaak van het wachten ligt dus in die inrichting, en een verwijt verandert die niet.'],
          simpler: ['Denk aan het gordeltje in de auto. Het brengt je niet sneller thuis, maar je laat het zitten omdat de regel het eist. Zo blijft een controle staan die voor de klant niets toevoegt.', 'Denk aan een file. De automobilist in de file is niet de oorzaak: de weg is te smal voor de drukte. Je lost het op door de weg aan te passen, niet door de chauffeurs te straffen.'],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “We kennen dit proces uit ons hoofd. Waarom zouden we het lopen?”',
      recall: [
        {
          q: 'Bij een bottelarij wordt een pallet met eindproduct naar het magazijn gereden, dan terug naar de inpakhal en dan naar de laaddock. De klant krijgt niets van deze ritjes. Welke verspilling is dit?',
          options: ['Beweging: mensen lopen meer dan het werk nodig heeft', 'Transport: de pallet wordt verplaatst zonder dat het iets oplevert', 'Voorraad: eindproduct hoopt zich op voordat het door de klant gevraagd wordt', 'Wachten: de pallet staat stil voor de volgende stap'],
          answer: 'Transport: de pallet wordt verplaatst zonder dat het iets oplevert',
          why: 'Dingen van plek naar plek brengen is transport. Beweging gaat over mensen die lopen of reiken, dus dat past bij een monteur die een sleutel gaat halen, niet bij een pallet op een truck.',
        },
        {
          q: 'Een planner typt de gegevens van een aanvraag in het ontwerpsysteem, terwijl dezelfde gegevens al in het formuliersysteem staan. Wat is dit volgens de acht verspillingen?',
          options: ['Overproductie: meer gegevens dan de klant vroeg', 'Fouten: het eerste systeem bevat verkeerde gegevens', 'Onbenut talent: de planner had een koppeling kunnen bouwen', 'Overbewerking: dezelfde gegevens in twee systemen typen'],
          answer: 'Overbewerking: dezelfde gegevens in twee systemen typen',
          why: 'Een stap twee keer doen die de klant niet waardeert is overbewerking. Er is niets mis met de gegevens, dus het is geen fout, en er wordt geen extra product gemaakt.',
        },
        {
          q: 'Je bent nieuw in een project en wilt Measure goed beginnen. Wat doe je als eerste tijdens de wandeling?',
          options: ['De proceseigenaar interviewen en de procedure tekenen zoals die in het handboek is opgeschreven', 'De gemiddelde doorlooptijd uit het systeem halen en op de SIPOC zetten', 'Eén echt item volgen van de eerste tot de laatste SIPOC-stap en opschrijven wat je ziet', 'Het team het nieuwe ontwerp laten zien en hun reacties ophalen'],
          answer: 'Eén echt item volgen van de eerste tot de laatste SIPOC-stap en opschrijven wat je ziet',
          why: 'De wandeling laat zien hoe het proces loopt, niet hoe het hoort te lopen. De procedure en het gemiddelde uit het systeem verbergen de wachttijd en het herwerk, en een nieuw ontwerp hoort bij Improve.',
        },
        {
          q: 'Ohno noemde bij Toyota zeven verspillingen. Welke kwam er later als achtste bij?',
          options: ['Ongelijkmatigheid: werk dat schommelt tussen piek en stilstand', 'Onbenut talent: ideeën en vaardigheden van mensen waar niemand om vraagt', 'Overbelasting: mensen of machines meer vragen dan ze kunnen volhouden', 'Overproductie: meer of eerder maken dan de volgende stap nodig heeft'],
          answer: 'Onbenut talent: ideeën en vaardigheden van mensen waar niemand om vraagt',
          why: 'Ongelijkmatigheid (mura) en overbelasting (muri) zijn twee andere Lean-begrippen, geen verspillingen uit de lijst van acht. Overproductie is een van de oorspronkelijke zeven van Ohno.',
        },
        {
          q: 'Bij een fabriek zie je een wettelijke veiligheidscontrole die niets aan het product toevoegt. Een collega wil hem schrappen, “want de klant betaalt er niet voor”. Wat zeg je?',
          options: ['Dat klopt: wat de klant niet betaalt, gaat eruit', 'Hij voegt voor de klant niets toe, maar hij moet blijven omdat de wet hem eist', 'Hij blijft staan tot de operator zelf zegt dat hij overbodig is', 'Hij blijft staan als het team hem zelf goed vindt'],
          answer: 'Hij voegt voor de klant niets toe, maar hij moet blijven omdat de wet hem eist',
          why: 'Een wettelijke eis blijft, ook als de klant er niet voor betaalt. Niet elke stap zonder klantwaarde is te schrappen; je zoekt eerst wat in de weg zit.',
        },
      ],
      practice: [
        {
          q: 'Je loopt een aanvraag mee en legt de verspillingen uit aan een collega. Koppel elke situatie aan de soort verspilling.',
          kind: 'match',
          pairs: [
            ['Een formulier wordt uitgeprint en naar een andere afdeling gebracht', 'Transport'],
            ['Een aanvraag ligt twee dagen in een inbox', 'Wachten'],
            ['Een rapport dat niemand leest', 'Overproductie'],
            ['Een idee van een planner waar niemand om vraagt', 'Onbenut talent'],
          ],
          why: 'Verplaatsen zonder winst is transport en stilliggen is wachten. Maken wat niemand gebruikt is overproductie, en ideeën waar niemand om vraagt zijn onbenut talent.',
        },
        {
          q: 'Je volgt een aansluitaanvraag van het formulier tot de bevestiging. Wat van wat je ziet is verspilling? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een ontwerper rekent de aansluiting door', 'Dezelfde gegevens worden in twee systemen getypt', 'Een planner bevestigt de datum aan de klant', 'Het formulier gaat terug naar de klant voor een ontbrekend veld', 'De klant krijgt de bevestiging van de aansluitdatum'],
          answers: ['Dezelfde gegevens worden in twee systemen getypt', 'Het formulier gaat terug naar de klant voor een ontbrekend veld'],
          why: 'Overtypen is overbewerking en een formulier terugsturen is een fout. Doorrekenen en de datum bevestigen is werk waarvoor de klant betaalt.',
        },
      ],
      situation: {
        scene: 'Je bent de nieuwe projectleider bij een netbeheerder en de projectopdracht is getekend. De teamleider aansluitaanvragen zegt: “We kennen dit proces uit ons hoofd, een wandeling is een verloren dag. Haal gewoon de cijfers uit het systeem.”',
        ask: 'Wat zeg je?',
        model: '“Het systeem vertelt ons hoe lang een aanvraag duurt, niet waarom. Laat me drie aanvragen volgen van het formulier tot de bevestiging, samen met de mensen die eraan werken, en opschrijven wat ik zie. Dat is een halve dag, en dan kijken we allemaal naar hetzelfde beeld. Daarna kiezen we welke getallen we meten.”',
        rubric: ['Zegt wat systeemdata niet kunnen laten zien', 'Vraagt om echte items te volgen met de mensen die eraan werken', 'Biedt een klein plan met een tijdslimiet'],
        pushback: {
          lines: ['“Als je alle verspilling opschrijft die je ziet, voelen mensen zich beschuldigd.”', '“Drie aanvragen bewijzen niets. Het probleem is het gemiddelde.”'],
          model: '“Terecht. Ik schrijf op wat in de weg zit, niet wie het doet, en laat je de aantekeningen eerst zien. Drie aanvragen geven geen gemiddelde, ze geven de redenen erachter: daarna kiezen we de getallen die laten zien hoe vaak elke reden voorkomt.”',
          rubric: ['Neemt de zorg over beschuldigen serieus', 'Scheidt verspilling in het systeem van mensen', 'Legt uit wat een paar items toevoegen aan een gemiddelde'],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom je het proces loopt voordat je iets meet.',
      terms: [
        {
          term: 'Huidige situatie',
          def: 'Hoe het proces vandaag echt loopt, in een beeld en in getallen, vóór enige verandering.',
        },
        {
          term: 'Verspilling',
          def: 'Werk dat tijd of geld kost en niets toevoegt waarvoor de klant betaalt (in Lean: muda).',
        },
        {
          term: 'Acht verspillingen',
          def: 'Transport, voorraad, beweging, wachten, overproductie, overbewerking, fouten en onbenut talent.',
        },
      ],
    },
    {
      id: 'pm.measure.map',
      gist: 'Een proceskaart met tijden per stap laat doorlooptijd, bewerkingstijd en het aandeel werk dat compleet en juist aankomt zien.',
      title: 'Een proceskaart met tijden',
      pre: [
        {
          q: 'In een proces met zeven stappen kost elke stap minder dan een uur werk, maar een aanvraag heeft van begin tot eind negen werkdagen nodig. Wat laat een kaart met tijden per stap je als eerste zien?',
          options: ['Welke medewerker het langzaamst is bij zijn stap', 'Dat de stappen naast elkaar uitgevoerd moeten worden om de wachttijd te verkorten', 'Dat het grootste deel van de negen dagen wachten tussen de stappen is', 'Welke stap de meeste mensen nodig heeft'],
          answer: 'Dat het grootste deel van de negen dagen wachten tussen de stappen is',
          why: 'Als elke stap minder dan een uur kost, kunnen zeven stappen geen negen dagen werk zijn. De rest is wachten tussen de stappen. Wie langzaam is of welke stap de meeste mensen heeft zegt daar niets over.',
        },
      ],
      parts: [
        {
          id: 'lanes',
          title: 'De kaart met banen',
          teach: ['Een aansluitaanvraag gaat bij een netbeheerder langs de klantenservice, het planbureau, ontwerp en de monteurs. Teken dat als een swimlane-kaart (zwembaankaart): één baan per persoon of afdeling, een vak per stap en pijlen voor de overdrachten. Een overdracht is het moment waarop werk van de ene baan naar de volgende gaat. Teken op papier, met de mensen die het werk doen. Een kaart aan een bureau laat de procedure zien, niet het proces.', 'Onder elk vak zet je gegevens. Bewerkingstijd: de uren echt werk in de stap. Wachttijd: hoe lang het item ligt voor de volgende stap. Het aantal overdrachten, want elke overdracht is een kans om te wachten of iets kwijt te raken. En % compleet en juist (%C&A): het aandeel items dat bruikbaar bij de volgende stap aankomt, zonder herstel of retour. Komen 7 van de 10 aanvragen compleet aan, dan is dat 70%.'],
          why: ['Elke baan is een persoon of afdeling met eigen prioriteiten. Wat tussen twee banen gebeurt, hoort bij niemand, dus de wachttijd zit vaak op de pijlen tussen de banen.', 'Een stap kan snel zijn en toch veel kosten, als een deel van de items terugkomt. Bewerkingstijd telt alleen de uren in de stap, %C&A telt hoeveel werk later opnieuw moet.'],
          simpler: ['Denk aan een estafette. Elke loper rent zijn stuk snel, maar de tijd gaat zitten in het doorgeven van het stokje: wie wacht er op wie? Die momenten zie je pas op de plek van de wissel.', 'Denk aan een bakker die taarten maakt. Hij is er elk uur een kwijt, maar de vulling ontbrak bij een deel van de taarten en die gaan terug de oven in. De klok van de bakker laat dat extra werk niet zien.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'totals',
          title: 'Doorlooptijd en bewerkingstijd',
          teach: ['Tel dan op. Doorlooptijd is de verstreken tijd van begin tot eind, wachttijd inbegrepen. Bewerkingstijd is de som van het werk. Neem zeven stappen met een doorlooptijd van 9 werkdagen (72 uur) en 3,5 uur werk: 3,5 ÷ 72 is 4,9%. Het werk is minder dan 5% van de tijd; de overige 95% is wachten.', 'Over meerdere stappen vermenigvuldig je het %C&A. Geeft stap 1 90% en stap 2 80%, dan komt 0,9 × 0,8 = 72% van de items zonder herstel door allebei. Optellen of middelen zou verbergen dat meer dan een kwart van de items ergens herwerk nodig heeft.'],
          why: ['Een stap begint pas als iemand vrij is, dus een item staat het grootste deel van zijn tijd stil tussen de stappen. Het werk zelf blijft kort, het wachten loopt op.', 'Wat stap 2 ziet, is alleen wat stap 1 goed doorliet. Daarom deel je het aandeel van stap 2 van wat overbleef: de aandelen vermenigvuldig je, ze tellen niet op.'],
          simpler: ['Denk aan een pakketje per post. Het ligt maar even in de sorteermachine en toch duurt de reis dagen. De rest van de tijd staat het in een bak of rijdt het rond. De tijd zit tussen de handelingen.', 'Denk aan twee zeven na elkaar. De eerste laat het grootste deel van het zand door, de tweede ook. Maar de tweede ziet alleen wat de eerste doorliet, dus het deel dat helemaal doorkomt is kleiner dan elk deel apart.'],
          pictures: [
            {
              id: 'pm.measure.map.times',
              alt: 'Stroom van de zeven stappen van een aansluitaanvraag, elk met zijn bewerkingstijd, van ontvangen en registreren tot de datum bevestigen.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Je brengt één aansluitaanvraag bij een netbeheerder in kaart. Zeven stappen, met bewerkingstijd in uren: ontvangen en registreren (0,25 uur), volledigheid controleren (0,5 uur), aansluiting ontwerpen (1,5 uur), offerte schrijven (0,5 uur), klant accepteert (0,25 uur), monteurs inplannen (0,25 uur), datum bevestigen (0,25 uur). Samen 3,5 uur.\n\nDe aanvraag heeft 9 werkdagen nodig van formulier tot bevestiging. De langste wachttijd, 3,6 dagen, zit in de overdracht naar ontwerp; nog eens 2 dagen gaan voorbij voor de controle. Bij de controle komen maar 7 van de 10 aanvragen compleet aan: de andere 3 gaan terug naar de klant. Dat herwerk zit in geen van de 3,5 uur.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'source',
          title: 'Waar komen de tijden vandaan?',
          teach: ['Neem liever een paar echte items, getimed met tijdstempels uit het systeem of door de mensen aan het bureau, dan een schatting van de manager. Een tijd uit het hoofd is meestal te mooi. Schrijf de bron naast elk getal en markeer een schatting als schatting. Dan kan iedereen je kaart controleren.'],
          why: ['Mensen onthouden het werk dat ze deden en vergeten het wachten en herstellen. Een tijd uit het hoofd telt dus vooral de mooie momenten, een getimed item telt alles.'],
          simpler: ['Denk aan je reistijd naar je werk. Uit je hoofd zeg je een half uur, maar met een stopwatch komen het stoplicht, de file en het parkeren erbij. Pas wat je meet, geeft het echte getal.'],
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Elke stap is snel. Het geheel duurt alleen eindeloos.”',
      recall: [
        {
          q: 'Een aanvraag heeft een doorlooptijd van 80 werkuren en een bewerkingstijd van 4 uur. Welk deel van de doorlooptijd is bewerkingstijd, in procent?',
          number: 5,
          tolerance: 0.1,
          unit: '%',
          why: '4 ÷ 80 = 0,05, dus 5%. De overige 95% is wachten, en daar begint verbeteren meestal.',
          hint: 'Deel de bewerkingstijd door de doorlooptijd.',
        },
        {
          q: 'Drie opeenvolgende stappen geven 90%, 80% en 95% van hun items compleet en juist door. Welk deel van de items komt zonder herstel of retour door alle drie?',
          options: ['Zo’n 88%: het gemiddelde van de drie aandelen', 'Zo’n 80%: de zwakste stap bepaalt het geheel', 'Zo’n 68%: je vermenigvuldigt de drie aandelen', 'Zo’n 95%: de beste stap bepaalt wat er aan het eind overblijft'],
          answer: 'Zo’n 68%: je vermenigvuldigt de drie aandelen',
          why: 'Je vermenigvuldigt: 0,90 × 0,80 × 0,95 = 0,684, dus 68,4%. Het gemiddelde of de zwakste stap laat niet zien dat bijna een derde van de items ergens herwerk nodig heeft.',
        },
        {
          q: 'Je wilt de tijden voor je kaart. Een manager biedt aan om vanmiddag de bewerkingstijden uit zijn hoofd te geven. Wat doe je?',
          options: ['Een paar echte items timen en bij elk getal de bron noteren', 'Ze aannemen en de manager vragen de getallen te tekenen', 'De streeftijden uit de procedure gebruiken, want die zijn afgesproken', 'Wachten op het gemiddelde uit het systeem en er een marge voor wachten bij optellen'],
          answer: 'Een paar echte items timen en bij elk getal de bron noteren',
          why: 'Tijden uit het hoofd zijn meestal te mooi, en streeftijden beschrijven hoe het hoort te lopen. Een paar echte items met bron kan iedereen controleren; een getekende gok blijft een gok.',
        },
        {
          q: 'Op je kaart heeft stap 2 een bewerkingstijd van 0,5 uur en een %C&A van 70%. Wat vertelt die 70% je dat de 0,5 uur niet vertelt?',
          options: ['Dat stap 2 op 70% van zijn capaciteit draait, dus er is nog ruimte voor extra aanvragen', 'Dat 70% van de bewerkingstijd in stap 2 echt werk is', 'Dat de stap bij 30% van de items een tweede persoon nodig heeft', 'Dat 3 van de 10 items stap 2 incompleet verlaten en extra werk of een retour kosten'],
          answer: 'Dat 3 van de 10 items stap 2 incompleet verlaten en extra werk of een retour kosten',
          why: '%C&A is het aandeel dat bruikbaar bij de volgende stap aankomt. De ontbrekende 30% is herwerk of een retour die de bewerkingstijd van 0,5 uur niet laat zien.',
        },
      ],
      practice: [
        {
          q: 'Je legt een nieuwe collega uit wat er onder elk vak van de kaart staat. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Bewerkingstijd', 'De uren echt werk in een stap'],
            ['Wachttijd', 'Hoe lang een item ligt voor de volgende stap'],
            ['Overdracht', 'Het moment waarop werk naar de volgende baan gaat'],
            ['% compleet en juist', 'Het aandeel items dat bruikbaar bij de volgende stap aankomt'],
          ],
          why: 'Bewerkingstijd telt het werk en wachttijd het liggen, een overdracht is de wissel tussen twee banen en %C&A zegt hoeveel items zonder herstel doorkomen.',
        },
        {
          q: 'Je kaart laat 9 werkdagen doorlooptijd zien, 3,5 uur bewerkingstijd en een %C&A van 70% bij de controle. Wat mag je daaruit concluderen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De mensen in de stappen werken te langzaam', 'Het werk zelf is minder dan 5% van de doorlooptijd', 'Het meeste van de tijd gaat naar wachten tussen de stappen', 'De controle duurt het langst, want daar is het %C&A het laagst', 'Een deel van de aanvragen komt bij de controle terug voor herstel'],
          answers: ['Het werk zelf is minder dan 5% van de doorlooptijd', 'Het meeste van de tijd gaat naar wachten tussen de stappen', 'Een deel van de aanvragen komt bij de controle terug voor herstel'],
          why: 'Met 3,5 uur werk in 72 uur is het werk minder dan 5% en de rest wachten. Een %C&A van 70% betekent dat 3 van de 10 terugkomen. Over trage mensen of de langste stap zegt de kaart hier niets.',
        },
      ],
      situation: {
        scene: 'Je laat je eerste kaart zien aan de teamleider aansluitaanvragen. Ze zegt: “Zeven stappen, 3,5 uur werk: dat is snel. De kaart moet fout zijn, want onze klanten klagen over weken.”',
        ask: 'Wat zeg je?',
        model: '“De stappen zijn snel, daar ben ik het mee eens, en dat is precies wat de kaart laat zien. De 3,5 uur is het werk; de 9 dagen zijn het wachten tussen de stappen en de aanvragen die terug naar de klant gaan. Laten we het controleren op vijf aanvragen van vorige maand, met de tijdstempels in het systeem, en kijken waar ze stil lagen.”',
        rubric: ['Scheidt bewerkingstijd van doorlooptijd', 'Wijst wachten en herwerk aan als het gat', 'Stelt voor het samen op echte items te controleren'],
        pushback: {
          lines: ['“Wachten is niet onze schuld. De andere afdeling is traag.”', '“Moeten we echt het %C&A meten? Niemand telt dat.”'],
          model: '“De kaart laat zien waar het wacht, niet wie schuldig is; de andere afdeling hoort bij dezelfde aanvraag. En daarom telt %C&A: niemand telt het, maar dat 3 van de 10 aanvragen terugkomen, verklaart veel van de dagen. We kunnen het deze week op een steekproef tellen.”',
          rubric: ['Houdt de kaart neutraal over schuld', 'Legt uit waarom %C&A het tellen waard is', 'Biedt een kleine steekproef aan om het te tellen'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat een proceskaart met tijden laat zien dat het gemiddelde uit het systeem niet laat zien.',
      terms: [
        {
          term: 'Swimlane-kaart',
          def: 'Een proceskaart met één baan per persoon of afdeling, die laat zien wie welke stap doet en waar werk van hand wisselt.',
        },
        {
          term: 'Overdracht',
          def: 'Het moment waarop werk van de ene persoon of afdeling naar de volgende gaat, een kans om te wachten of iets kwijt te raken.',
        },
        {
          term: '% compleet en juist',
          def: 'Het aandeel items dat bruikbaar bij de volgende stap aankomt, zonder herstel of retour (%C&A).',
        },
      ],
    },
    {
      id: 'pm.measure.vsm',
      gist: 'Kies kaarttype, aanvraagfamilie en breedte van de kaart op basis van volume en pijn, en zeg wat de kaart buiten beeld laat.',
      title: 'Welke kaart, hoe breed',
      pre: [
        {
          q: 'Je projectopdracht dekt alle aansluitaanvragen, maar één aanvraagfamilie heeft de meeste klantklachten en de rest niet. Wat beslis je eerst, voordat je iets tekent?',
          options: ['Welke aanvraagfamilie je in kaart brengt, zodat de kaart één proces blijft', 'Welke afdeling de meeste stappen heeft, zodat je het grootste deel eerst in kaart brengt', 'Welke stap je als eerste verbetert, zodat de wandeling daarmee kan beginnen', 'Welke klachten je eerst beantwoordt, zodat klanten een snelle reactie zien'],
          answer: 'Welke aanvraagfamilie je in kaart brengt, zodat de kaart één proces blijft',
          why: 'Eén kaart laat één stroom zien, dus kies je een familie die dezelfde stappen volgt. Een stap verbeteren komt na Analyse, afdelingsgrootte bepaalt niet wat je in kaart brengt, en klachten beantwoorden is geen kaart tekenen.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Welke kaart, welke familie',
          teach: ['Een sponsor zegt: “breng het proces in kaart.” Dat kan op drie manieren. Een SIPOC, uit Define, zet het proces op één pagina. Een swimlane-kaart laat zien wie wat doet en waar werk over een grens gaat. Een waardestroomkaart (value stream map, VSM) voegt de stroom van informatie toe en, in fabrieken, van materiaal, met een tijdlijn eronder. Kies de lichtste kaart die de vraag van de projectopdracht beantwoordt: een VSM kost dagen, een swimlane-kaart uren.', 'Kies ook één aanvraagfamilie, niet het proces in het algemeen. Een familie is een groep items die dezelfde stappen volgt, zoals zakelijke aansluitingen of warmtepompaansluitingen. Neem de familie waar klanten het meest wachten: volume maal doorlooptijd. Een kaart van alles wordt een tekening van uitzonderingen.'],
          why: ['Een kaart kost tijd in verhouding tot zijn detail. Met de lichtste kaart die de vraag beantwoordt, houd je tijd over voor de meting zelf.', 'Een kaart laat één stroom zien. Verschillen items in hun stappen, dan staan er zoveel varianten door elkaar dat je niets meer ziet, dus je kiest één familie.'],
          simpler: ['Denk aan een routeplanner. Voor de weg naar de buren heb je geen kaart van heel Europa nodig. Je pakt de kaart met net genoeg detail om je vraag te beantwoorden, niet meer.', 'Denk aan een boekenkast waar alle boeken door elkaar staan. Je ziet pas orde als je één plank bekijkt, bijvoorbeeld alleen de kookboeken. Zo is één familie van aanvragen één plank.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'width',
          title: 'Hoe breed kijk je',
          teach: ['Een aansluitaanvraag duurt binnen jouw eenheid 10 werkdagen, maar de klant wacht 20, omdat de gemeente 10 dagen over een vergunning doet. Dat verschil is de breedte van de kaart. Deur tot deur volgt het werk binnen je eigen eenheid. End to end volgt het van de aanvraag van de klant tot de klant het resultaat heeft, over afdelingen en soms bedrijven heen.', 'End to end laat zien waar de tijd blijft, maar je bezit er minder van. Te breed en niemand is eigenaar van de kaart; te smal en de grootste wachttijd ligt misschien erbuiten. Ook het %C&A kijkt breed anders. Het gerolde %C&A is het product van alle stappen: 90%, 95% en 95% geeft zo’n 81%, maar met stappen van 80% en 85% erbij is het nog 55%.'],
          why: ['De klant wacht op de hele keten, niet op jouw eenheid. Wat buiten jouw eenheid wacht, telt voor de klant even zwaar mee.', 'Elke stap die erbij komt, haalt een deel weg van wat doorkomt. Daarom zakt het gerolde getal sneller dan je aan één stap kunt zien.'],
          simpler: ['Denk aan een pakket dat je bestelt. De winkel verstuurt het binnen een dag, maar de bezorger doet er een week over. Meet je alleen tot de winkeldeur, dan mis je de week die jij als klant voelt.', 'Denk aan een ploeg lopers die het stokje bijna altijd goed doorgeven. Met elke loper erbij is er een wissel meer waar het mis kan gaan. De kans dat het stokje goed aankomt, daalt met elke loper.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'data',
          title: 'Welke data',
          teach: ['Tijd opnemen op echte items is langzaam, maar nauwkeurig. Systeemdata uit een ERP (het bedrijfssysteem voor orders en voorraad) of een ticketsysteem is snel en dekt duizenden items, maar legt vast wanneer iemand boekte, niet wanneer het werk gedaan werd. Gebruik systeemdata voor de doorlooptijd en een paar getimede items om die te controleren. Zijn ze het niet eens, dan is de stempel niet te vertrouwen.'],
          why: ['Een systeem noteert het moment van boeken. Mensen boeken vaak later, in een bundel of bij het afronden, dus de stempel loopt achter op het werk.'],
          simpler: ['Denk aan een urenlijst die je vrijdagmiddag invult voor de hele week. De lijst zegt vrijdag, maar het werk gebeurde maandag. Een systeemstempel zegt wanneer iemand schreef, niet wanneer hij werkte.'],
          ask: ['r1'],
        },
        {
          id: 'exceptions',
          title: 'Als het geen stroom is',
          teach: ['Laag volume met veel variatie, zoals 90 woonwijkprojecten per jaar die allemaal verschillen, geeft geen stroom. Breng dan de gemeenschappelijke kern in kaart en lijst de varianten op.', 'Werk dat bedrijven overschrijdt, zoals een vergunning van een gemeente, vraagt hun medewerking om van binnen in kaart te komen. Breng jouw kant in kaart, teken hun stap als één vak met de wachttijd die je ziet en zeg dat het niet van jou is.'],
          why: ['Een stroom ontstaat als veel items dezelfde stappen volgen. Bij 90 verschillende projecten is elk een eigen route, dus er is geen gemeenschappelijk pad om te tekenen.', 'Zonder toestemming weet je niet wat er achter de gemeentebalie gebeurt. Tekenen wat je alleen kunt gokken, geeft schijndetail; één vak met de gemeten wachttijd is eerlijk.'],
          simpler: ['Denk aan een tuinhuis dat elke keer anders gebouwd wordt. Je kunt er geen standaard bouwtekening van maken. Wel kun je opschrijven wat elk tuinhuis nodig heeft, zoals een fundering en een dak.', 'Denk aan een pakket dat via de buurman gaat. Wat de buurman doet, weet je niet. Je tekent geen gokken over zijn werk; je schrijft op hoe lang het bij hem blijft liggen.'],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder heeft drie aanvraagfamilies. A: zakelijk klein, 1.200 aanvragen per jaar, doorlooptijd 9 werkdagen. B: nieuwe woonwijken, 90 per jaar, doorlooptijd 120 dagen, elk project anders. C: warmtepompen en teruglevering van zonne-energie, 1.500 per jaar, doorlooptijd 20 dagen en 40% van alle klachten. Je sponsor wil het hele proces in twee weken in kaart.',
            ask: 'Welke familie breng je in kaart, hoe breed, en met welke data?',
            reveal: 'Wachttijd van klanten is volume maal doorlooptijd: A is 1.200 × 9 = 10.800 aanvraagdagen, B is 90 × 120 = 10.800, C is 1.500 × 20 = 30.000. C heeft de meeste wachttijd en de meeste klachten, dus je neemt C. B is even groot in aanvraagdagen, maar 90 verschillende projecten zijn geen enkele stroom, dus je zet B als latere vraag op de lijst.\n\nGa end to end voor C, van het formulier van de klant tot de aansluitdatum, want de vergunning van de gemeente hoort bij het wachten. Haal de doorlooptijd van de laatste 1.500 aanvragen uit het systeem en neem van tien items met de hand de tijd op om die te controleren.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Breng gewoon alles in kaart, dan zien we wel wat telt.”',
      recall: [
        {
          q: 'Je bent projectleider en hebt twee analisten voor drie weken. De sponsor wil alle vier de aanvraagfamilies als swimlane-kaart met tijden. Wat is het beste antwoord?',
          kind: 'best',
          options: ['De vier families op één SIPOC, want dat is snel en laat het hele proces zien', 'De familie met de meeste wachttijd en klachten, en de rest als latere vragen noteren', 'De grootste familie deur tot deur, want jouw eenheid is er helemaal eigenaar van', 'Twee families naast elkaar, want een vergelijking is het sterkste bewijs'],
          answer: 'De familie met de meeste wachttijd en klachten, en de rest als latere vragen noteren',
          close: 'De vier families op één SIPOC, want dat is snel en laat het hele proces zien',
          why: 'Twee analisten en drie weken geven één kaart met tijden waar je achter kunt staan. De SIPOC voor alle vier ligt dichtbij, want hij is snel; hij wint als de sponsor eerst wil zien hoe de families verschillen, maar hij heeft geen tijden, dus het is geen nulmeting.',
        },
        {
          q: 'Systeemstempels geven een doorlooptijd van 9 dagen voor familie A, maar op de afdeling zeggen ze “het duurt weken”. Systemen leggen vast wanneer mensen boeken. Wat beslecht het best?',
          options: ['De systeemdata gebruiken, want duizenden items wegen zwaarder dan een paar', 'De schatting van de afdeling gebruiken, want mensen kennen het werk', 'Beide kanten in de volgende vergadering één getal laten afspreken', 'Tien recente items met de hand timen en vergelijken met hun stempels'],
          answer: 'Tien recente items met de hand timen en vergelijken met hun stempels',
          why: 'Tien getimede items laten zien of de boekingen het echte werk volgen. Een grote steekproef van een twijfelachtige stempel blijft twijfelachtig, en een afgesproken getal beslecht meningen, geen feiten.',
        },
        {
          q: 'Deur tot deur geven de drie stappen van jouw eenheid 90%, 95% en 95% compleet en juist door. End to end komen er twee stappen buiten jouw eenheid bij, met 80% en 85%. De sponsor wil de kaart die laat zien waarom klanten onvolledig werk krijgen. Welke breedte kies je, en waarom?',
          options: ['Deur tot deur: die 81% is van jouw eenheid, dus dat getal kun je veranderen', 'End to end: het gerolde %C&A zakt van zo’n 81% naar 55%, en die daling ligt buiten jouw eenheid', 'Deur tot deur: de stappen erbuiten halen gemiddeld 82,5%, dicht bij die van jou, dus ze voegen weinig toe', 'Allebei: een gerold %C&A is een product, dus volgorde en breedte van de stappen doen er niet toe'],
          answer: 'End to end: het gerolde %C&A zakt van zo’n 81% naar 55%, en die daling ligt buiten jouw eenheid',
          why: 'Deur tot deur is 0,90 × 0,95 × 0,95 = 0,81; end to end vermenigvuldigt daar 0,80 × 0,85 mee en geeft 0,55. De vraag is wat klanten krijgen, dus de kaart moet tonen waar het verlies ontstaat. Wat van jouw eenheid is komt pas nadat je het gezien hebt, een gemiddelde verbergt de vermenigvuldiging, en de volgorde van de stappen doet er niet toe, hun aantal wel.',
        },
        {
          q: 'De vergunningstap van de gemeente kost 10 van de 20 dagen van familie C. De gemeente heeft niet toegestemd om in kaart te komen. Hoe toon je de stap op een end-to-end-kaart?',
          options: ['Weglaten, want je kunt niet veranderen wat je niet bezit', 'Hun stappen tekenen op basis van wat medewerkers vertellen, om de kaart compleet te maken', 'Tekenen als één vak met zijn wachttijd, gemarkeerd als buiten het bedrijf', 'Je eigen stappen tekenen en de vergunningswachttijd in een voetnoot zetten'],
          answer: 'Tekenen als één vak met zijn wachttijd, gemarkeerd als buiten het bedrijf',
          why: 'De sponsor moet zien dat 10 van de 20 dagen hier zitten, dus het hoort als vak op de kaart. Hun stappen tekenen zonder toestemming verzint detail, en een voetnoot verbergt de grootste wachttijd.',
        },
      ],
      practice: [
        {
          q: 'Een collega vraagt je wat de drie kaarten en de familie betekenen. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['SIPOC', 'Het hele proces op één pagina'],
            ['Swimlane-kaart', 'Wie wat doet en waar werk over een grens gaat'],
            ['Waardestroomkaart (VSM)', 'Ook de stroom van informatie en materiaal, met een tijdlijn'],
            ['Aanvraagfamilie', 'Een groep items die dezelfde stappen volgt'],
          ],
          why: 'Een SIPOC is de pagina, de swimlane-kaart toont wie wat doet en de VSM voegt informatie, materiaal en tijdlijn toe. De familie is de groep items waarvoor je één kaart tekent.',
        },
        {
          q: 'Je kiest hoe breed je de kaart van familie C maakt. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['End to end laat zien waar de klant wacht, ook buiten je eigen eenheid', 'Bij deur tot deur bezit je meer van wat je in kaart brengt', 'Een kaart die te breed is, heeft vaak geen eigenaar', 'Deur tot deur laat de wachttijd bij de gemeente zien', 'Een te smalle kaart kan de grootste wachttijd missen'],
          answers: ['End to end laat zien waar de klant wacht, ook buiten je eigen eenheid', 'Bij deur tot deur bezit je meer van wat je in kaart brengt', 'Een kaart die te breed is, heeft vaak geen eigenaar', 'Een te smalle kaart kan de grootste wachttijd missen'],
          why: 'End to end toont het hele wachten maar je bezit er minder van, deur tot deur is van jou maar kan het grootste wachten missen. De gemeente zit buiten je eigen eenheid, dus deur tot deur ziet haar niet.',
        },
      ],
      situation: {
        scene: 'Bij de start van Measure zegt de sponsor, een afdelingshoofd: “Breng alles in kaart van het formulier van de klant tot de aansluiting, alle aanvraagtypen, voor aanstaande vrijdag.” Je hebt twee analisten voor een week.',
        ask: 'Wat zeg je?',
        model: '“Een kaart van alles wordt een tekening van uitzonderingen, en we hebben getallen nodig waar we achter kunnen staan. Geef me een week voor de familie met de meeste wachttijd en klachten, end to end, met tijden van echte items. Dan beslissen we samen welke familie volgt. Waarover klagen jullie klanten het meest?”',
        rubric: ['Legt uit waarom één familie beter is dan alles', 'Biedt een kaart met tijden in de beschikbare tijd', 'Vraagt de sponsor naar de pijn en spreekt de volgende familie af'],
        pushback: {
          lines: ['“Als ik maar één familie in kaart breng, zeggen de andere managers dat ik dat team voortrek.”', '“Een volledige kaart is wat de directie verwacht.”'],
          model: '“Dan kiezen we de familie met een regel die we benoemen: volume maal doorlooptijd, plus de klachten. Ik zet die som voor elke familie op pagina één van de kaart, zodat de anderen zien waarom. Voor de directie kadert een SIPOC van alle families het probleem en volgt de volledige kaart voor de eerste familie.”',
          rubric: ['Noemt een neutrale regel voor de keuze', 'Toont de som voor elke familie', 'Biedt de directie een kader en de eerste volledige kaart'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je één aanvraagfamilie end to end in kaart brengt en niet alles.',
      terms: [
        {
          term: 'Waardestroomkaart',
          def: 'Een kaart van de stroom van werk en informatie met een tijdlijn eronder, die doorlooptijd en bewerkingstijd per stap laat zien (VSM).',
        },
        {
          term: 'Aanvraagfamilie',
          def: 'Een groep items die dezelfde stappen volgt, zoals zakelijke kleinaansluitingen, die je samen in kaart brengt.',
        },
        {
          term: 'End to end',
          def: 'In kaart brengen van de aanvraag van de klant tot de klant het resultaat heeft, over afdelingen en soms bedrijven heen.',
        },
        {
          term: 'Gerolde %C&A',
          def: 'Het product van het %C&A van alle stappen: het aandeel items dat zonder herstel of retour door het hele proces komt.',
        },
      ],
    },
    {
      id: 'pm.measure.exposes',
      gist: 'Een kaart van de huidige situatie maakt verspilling en eigenaarschap zichtbaar, dus is hij politiek; spreek af wie hem eerder ziet dan de sponsor.',
      title: 'Wat de kaart blootlegt',
      pre: [
        {
          q: 'Je end-to-end-kaart toont 40% van de wachttijd in de overdracht naar de ontwerpafdeling, waarvan de manager in de stuurgroep zit. Wanneer ziet die manager de kaart voor het eerst?',
          options: ['In de stuurgroep, zodat iedereen hem op hetzelfde moment ziet', 'Na de stuurgroep, zodra de sponsor heeft besloten wat er gebeurt', 'Niet voordat de fase Analyse de oorzaak van het wachten heeft gevonden', 'Vóór de stuurgroep, onder vier ogen, met de getallen en de bron'],
          answer: 'Vóór de stuurgroep, onder vier ogen, met de getallen en de bron',
          why: 'Een manager die voor zijn collega’s verrast wordt, verdedigt zich in plaats van te luisteren. Onder vier ogen eerst laat hem de getallen controleren. Na het besluit van de sponsor of nooit nemen zijn inbreng weg.',
        },
      ],
      parts: [
        {
          id: 'political',
          title: 'Waarom een kaart gevoelig ligt',
          teach: ['Je kaart toont 3,6 van de 9 dagen wachten in de overdracht naar de ontwerpafdeling. De ontwerpmanager leest: ontwerp is traag. Zo werkt een kaart over afdelingen heen: hij laat zien wie op wie wacht, dus hij is niet neutraal. De gegevens gaan over het systeem, maar mensen lezen ze als een oordeel over hun team.', 'De wachttijd in de ene baan is vaak het werk van een andere baan. Komt 30% van de aanvragen incompleet uit de intake, dan is een deel van het wachten bij ontwerp herwerk dat elders begon. Teken dat als een lus tussen intake en ontwerp: beide banen krijgen hun deel van de wachttijd en niemand wordt onterecht beschuldigd.'],
          why: ['Een getal bij een baan leest als een beoordeling van de mensen in die baan. Mensen verdedigen wat ze als een verwijt zien, ook als niemand het zo bedoelt.', 'Werk blijft liggen waar het zich opstapelt, maar de oorzaak zit vaak eerder in de keten. Pas als je de terugkeer tekent, zie je waar het wachten begon.'],
          simpler: ['Denk aan een trein met vertraging die bij een station op het bord staat. Het station lijkt de schuldige, ook al vertrok de trein al te laat. Een getal bij een plek leest als een verwijt aan die plek.', 'Denk aan een file bij een afrit. De afrit lijkt de oorzaak, maar de stroom komt van een ongeluk een eind terug. Pas als je de hele weg tekent, zie je waar het echt begon.'],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'Eigenaar en volgorde',
          teach: ['Bepaal wie de kaarteigenaar is. Een kaart van de projectleider is het beeld van de adviseur; een kaart die de baaneigenaren (de managers van de banen) hebben gecontroleerd is ook van hen. Vraag elke eigenaar: “Wie doet deze stap en heeft deze kaart gezien?” en “Van wie is dit getal voor de wachttijd?” Correcties die je aanneemt maken de kaart sterker.', 'Bepaal ook de volgorde van tonen. De mensen in de kaart zien hem eerder dan de sponsor, onder vier ogen, met de getallen en waar ze vandaan komen. In de stuurgroep, het overleg waar de sponsor en de managers de voortgang bespreken, mag niets een verrassing zijn. Een kaart die eerst aan de sponsor wordt getoond leert de lijn dat je over hen rapporteert.'],
          why: ['Een kaart die alleen jij hebt gecontroleerd, blijft jouw beeld. Pas als de mensen die het werk doen hem hebben nagelopen, herkennen ze hem als de hunne.', 'Wie voor zijn collega’s met een getal wordt verrast, gaat zich verdedigen. Onder vier ogen kan hij de getallen rustig toetsen en komt hij met inhoud.'],
          simpler: ['Denk aan een routebeschrijving die jij schrijft voor je buren. Pas als zij hem hebben gelopen en gecorrigeerd, is het ook hun route. Zonder hen blijft het jouw verhaal.', 'Denk aan een slecht cijfer dat je pas in de klas, voor iedereen, ziet. Je gaat je verdedigen. Zie je het eerst thuis, dan kun je het rustig bekijken en reageren.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'detail',
          title: 'Kaarten als uitstel',
          teach: ['Let op kaarten maken als manier om niet te beslissen. Een derde kaart van hetzelfde proces, of de wens naar meer detail, kan een keuze uitstellen die al duidelijk is. De offertestap kost 0,5 uur van 72: een fijnere kaart daarvan verandert niets aan wat je gaat doen. Vraag: “welke beslissing zou een fijnere kaart veranderen?” Is het antwoord geen, stop dan.'],
          why: ['Een kaart is een middel om een keuze te onderbouwen. Verandert extra detail de keuze niet, dan kost het alleen dagen en houdt het de beslissing op.'],
          simpler: ['Denk aan een winkel waar je al weet dat je de rode jas neemt. Nog tien jassen passen verandert niets, het kost alleen tijd. Je stelt je keuze uit door te blijven zoeken.'],
          ask: ['r1'],
        },
        {
          id: 'signoff',
          title: 'De handtekening bij de fasepoort',
          teach: ['Een fasepoort (gate) is het moment waarop de sponsor beslist of de fase klaar is en het project door mag. Gebruik de kaart als fasepoortakkoord van Measure: sponsor en baaneigenaren tekenen dat dit is hoe het proces nu loopt. Schrijf op dezelfde pagina wat de kaart buiten beeld laat.', 'De handtekening betekent: dit is het uitgangspunt. Hij betekent niet dat de kaart perfect is en niet dat een oplossing is goedgekeurd. Een getekende kaart kan aan het eind van het project niet meer betwist worden als “niet hoe het was”.'],
          why: ['Een fase mag pas dicht als iemand met gezag erkent dat het resultaat klopt. Zonder die erkenning is elke volgende fase gebouwd op een beeld dat nog betwist kan worden.', 'Een handtekening legt vast wat nu waar is. Wat je later vergelijkt, hoeft dan niet opnieuw bewezen te worden.'],
          simpler: ['Denk aan een overdrachtsformulier bij een huurwoning. Huurder en verhuurder tekenen dat de staat bij aankomst zo is. Wat het formulier niet beschrijft, schrijf je er apart bij.', 'Denk aan een foto van de woning voordat de verbouwing begint, door beide partijen getekend. Straks is er geen discussie over hoe de keuken eruitzag. De foto zegt niet dat hij mooi was, alleen hoe hij was.'],
          example: {
            kind: 'faded',
            text: 'Je kaart van aansluitaanvragen toont 9 dagen doorlooptijd, waarvan 3,6 dagen (40%) wachten in de overdracht naar de ontwerpafdeling. De ontwerpmanager zit in de stuurgroep, die donderdag vergadert. Vorig kwartaal zei hij tegen de sponsor dat zijn team “de enige afdeling is die altijd op tijd is”. Maandag heb je een concept.',
            ask: 'Wie ziet de kaart in welke volgorde, en wat neem je mee?',
            reveal: 'Eerst de ontwerpmanager, dinsdag, onder vier ogen, met de 3,6 van de 9 dagen en de tien getimede items erachter. Vraag “van wie is dit getal voor de wachttijd?” en laat hem corrigeren wat hij kan aantonen. Daarna de andere baaneigenaren, zodat geen baan verrast wordt. Dan de sponsor, vóór donderdag, met de gecorrigeerde kaart en dezelfde vraag.\n\nIn de stuurgroep is de kaart geen verrassing meer, en je vraagt de handtekening voor de fasepoort van Measure. Laat de ontwerpmanager zien dat een deel van het wachten aanvragen is die incompleet binnenkomen, dan teken je dat: het wachten wordt gedeeld, en dat is nauwkeuriger en eerlijker.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Waarom zie ik deze kaart voor het eerst in de stuurgroep?”',
      recall: [
        {
          q: 'Je kaart toont 3,6 van de 9 dagen wachten in de overdracht naar ontwerp. De ontwerpmanager zegt: “Dat zijn incomplete aanvragen vanuit de intake, niet ons wachten.” Jij kunt laten zien dat 30% incompleet binnenkomt. Hoe teken je het?',
          options: ['De wachttijd in de ontwerpbaan laten staan en een opmerking over incomplete aanvragen toevoegen', 'De wachttijd splitsen: de terugkeer van incomplete aanvragen als lus tussen intake en ontwerp tekenen', 'De wachttijd van de kaart halen tot het geschil is opgelost', 'De wachttijd in de intakebaan tekenen, want daar komt het vandaan'],
          answer: 'De wachttijd splitsen: de terugkeer van incomplete aanvragen als lus tussen intake en ontwerp tekenen',
          why: 'De lus laat zien wat echt gebeurt en geeft beide banen hun deel. Een opmerking laat het getal bij ontwerp staan, weghalen verbergt een wachttijd van 3,6 dagen en verplaatsen naar intake schuift de schuld alleen door.',
        },
        {
          q: 'De sponsor vraagt om een gedetailleerdere kaart van de offertestap, “voor de zekerheid”, maar de stap kost 0,5 uur van 72. Wat vraag je als eerste?',
          options: ['Hoeveel dagen het tekenen van de gedetailleerdere kaart mag kosten', 'Of de baaneigenaar van de offerte tijd heeft om mee te doen', 'Welke beslissing een gedetailleerdere kaart van deze stap zou veranderen', 'Of het detail uit het systeem gehaald kan worden'],
          answer: 'Welke beslissing een gedetailleerdere kaart van deze stap zou veranderen',
          why: 'Een fijnere kaart is zijn dagen alleen waard als hij een keuze kan veranderen. De stap is minder dan 1% van de doorlooptijd, dus het eerlijke antwoord is waarschijnlijk geen. Inspanning, beschikbaarheid en databron komen daarna.',
        },
        {
          q: 'Het is dinsdag. Je kaart gaat donderdag naar de stuurgroep. Welke volgorde van tonen is de beste keuze?',
          kind: 'best',
          options: ['De baaneigenaren onder vier ogen, dan de sponsor, dan de stuurgroep', 'Eerst de sponsor, dan de stuurgroep, want de sponsor beslist', 'De baaneigenaren en de sponsor samen in één sessie op woensdag', 'De stuurgroep zelf, met de opmerking dat baaneigenaren achteraf kunnen reageren'],
          answer: 'De baaneigenaren onder vier ogen, dan de sponsor, dan de stuurgroep',
          close: 'De baaneigenaren en de sponsor samen in één sessie op woensdag',
          why: 'Onder vier ogen laat elke eigenaar de getallen controleren zonder gezichtsverlies, zodat niemand donderdag verrast wordt. Een gezamenlijke sessie op woensdag ligt dichtbij en wint als de eigenaren al goed samenwerken en er geen geschiedenis van schuld is.',
        },
        {
          q: 'Je zit bij de fasepoort van Measure. De sponsor vraagt wat de handtekening op de kaart van de huidige situatie voor het project betekent. Welk antwoord klopt?',
          options: ['Dat de kaart perfect is en het proces niet meer ter discussie staat', 'Dat de verbeteringen op de kaart zijn goedgekeurd en in de volgende fase worden doorgevoerd door de sponsor', 'Dat de kaart eigendom van de sponsor is en naar de directie gaat', 'Dat de baaneigenaren hem accepteren als hoe het proces nu loopt, met genoteerd wat hij weglaat'],
          answer: 'Dat de baaneigenaren hem accepteren als hoe het proces nu loopt, met genoteerd wat hij weglaat',
          why: 'De handtekening is akkoord over het uitgangspunt, niet over een oplossing en niet over perfectie. Daarom noteer je wat de kaart buiten beeld laat. Verbeteringen goedkeuren hoort bij Analyse en Improve.',
        },
      ],
      practice: [
        {
          q: 'Je kaart gaat donderdag naar de stuurgroep. Welke stappen zet je ervoor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De kaart eerst naar de stuurgroep sturen met de vraag om opmerkingen', 'De manager van de baan met de meeste wachttijd de getallen en de bron onder vier ogen laten zien', 'Correcties van die manager aannemen als hij ze kan aantonen', 'De andere baaneigenaren de kaart laten zien, zodat geen baan verrast wordt', 'De kaart aanpassen zodat de baan met de meeste wachttijd er beter op staat'],
          answers: ['De manager van de baan met de meeste wachttijd de getallen en de bron onder vier ogen laten zien', 'Correcties van die manager aannemen als hij ze kan aantonen', 'De andere baaneigenaren de kaart laten zien, zodat geen baan verrast wordt'],
          why: 'De mensen in de kaart zien hem eerst, onder vier ogen, en corrigeren wat ze kunnen aantonen. De stuurgroep krijgt hem pas daarna, en de kaart bijbuigen om iemand te sparen maakt hem onbetrouwbaar.',
        },
        {
          q: 'Je werkt aan de kaart van de huidige situatie. Koppel elke situatie aan wat je doet.',
          kind: 'match',
          pairs: [
            ['De manager zegt dat het wachten incomplete aanvragen uit de intake zijn', 'De terugkeer als lus tussen intake en ontwerp tekenen'],
            ['De sponsor wil een fijnere kaart van een stap die weinig tijd kost', 'Vragen welke beslissing de kaart zou veranderen'],
            ['De kaart gaat donderdag naar de stuurgroep', 'De betrokken managers hem eerder onder vier ogen laten zien'],
            ['Je sluit de fase Measure af', 'Sponsor en baaneigenaren laten tekenen dat dit is hoe het nu loopt'],
          ],
          why: 'Elke situatie heeft een eigen zet: de lus verdeelt het wachten, de vraag naar de beslissing stopt overbodig detail, eerst onder vier ogen voorkomt een verrassing en de handtekening legt het uitgangspunt vast.',
        },
      ],
      situation: {
        scene: 'De stuurgroep van donderdag is over twee dagen. De sponsor zegt: “Stuur me de kaart vandaag, dan presenteer ik hem zelf. Dat is netter.” De ontwerpmanager heeft hem nog niet gezien.',
        ask: 'Wat zeg je?',
        model: '“Ik zou graag willen dat de ontwerpmanager hem eerst ziet, morgen onder vier ogen, met de getallen erachter. Dan kan hij corrigeren wat hij kan aantonen en wordt niemand in de zaal verrast. Daarna stuur ik je morgenavond de definitieve versie, met een pagina over wat de kaart buiten beeld laat. Is dat goed?”',
        rubric: ['Neemt de wens van de sponsor serieus', 'Stelt voor dat de eigenaar hem eerst ziet, met de getallen', 'Houdt de sponsor op tijd en met een duidelijke pagina'],
        pushback: {
          lines: ['“Als ik op zijn opmerkingen wacht, wordt de kaart uitgekleed.”', '“Hij gaat alleen over de getallen vechten. Laat hem dat in de vergadering doen.”'],
          model: '“Correcties worden alleen aangenomen als hij de data kan tonen, en ik beslis welke geldig zijn. Een gevecht in de zaal kost meer dan een op de gang, en een getal dat hij gecontroleerd heeft is later moeilijker te betwisten. Ik laat je morgenavond weten wat er veranderd is en waarom.”',
          rubric: ['Stelt een regel voor het aannemen van correcties', 'Vergelijkt een gevecht in de zaal met een gesprek vooraf', 'Belooft de sponsor de wijzigingen met redenen'],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom een kaart van de huidige situatie over afdelingen heen politiek is en hoe je ermee omgaat.',
      terms: [
        {
          term: 'Kaarteigenaar',
          def: 'De persoon die een baan van de kaart heeft gecontroleerd en kan zeggen wie de stap doet en van wie een wachttijd is.',
        },
        {
          term: 'Fasepoortakkoord',
          def: 'De handtekening van sponsor en baaneigenaren dat de kaart laat zien hoe het proces nu loopt, met genoteerd wat hij buiten beeld laat.',
        },
      ],
    },
    {
      id: 'pm.measure.baseline',
      gist: 'Een nulmeting is de huidige waarde van de projectmaat, gemeten zoals je later weer meet, met een definitie die iedereen kan herhalen.',
      title: 'Wat een nulmeting is',
      pre: [
        {
          q: 'Je projectopdracht zegt dat de tijd tot een aansluitofferte moet dalen naar een streefwaarde. Een collega wil in week 1 met de veranderingen beginnen en aan het eind “meten hoeveel beter het is geworden”. Wat is het probleem?',
          options: ['Zonder nulmeting vooraf is er niets om het eindresultaat mee te vergelijken', 'De maat moet na de veranderingen gekozen worden, als je weet wat er het meest verbetert', 'Een nulmeting is nodig als de sponsor erom vraagt', 'De veranderingen moeten wachten tot Analyse de oorzaken heeft gevonden'],
          answer: 'Zonder nulmeting vooraf is er niets om het eindresultaat mee te vergelijken',
          why: 'Het resultaat is het verschil tussen voor en na, dus het voor moet eerst gemeten zijn, op dezelfde manier. De maat achteraf kiezen nodigt uit tot kiezen wat er het beste uitziet, en de oorzaken horen bij Analyse, niet bij het begin van de nulmeting.',
        },
      ],
      teach: ['In DMAIC gaf Define je een doel: van de waarde van vandaag naar een streefwaarde voor één maat, de projectmaat. In Six Sigma heet die maat vaak Y. Measure zoekt uit wat de waarde van vandaag echt is: de nulmeting, de huidige waarde van de projectmaat, gemeten voordat je iets verandert. Zonder nulmeting heeft de verbetering geen startlijn.', 'Een nulmeting meet je zoals je later weer meet, over een periode die lang genoeg is om de normale schommeling te laten zien, niet één goede of slechte week. Het zijn een paar getallen met hun omstandigheden, zoals “mediaan 8 werkdagen, bereik 3 tot 21, over vier weken en 40 offertes”; de mediaan is de middelste waarde als je ze sorteert. Die periode is de meetperiode.', 'Maak het exact met een operationele definitie: wat telt mee, hoe wordt het gemeten, wanneer en uit welke bron. “Doorlooptijd van een offerte” kan beginnen bij de eerste mail van de klant of bij het moment dat de aanvraag compleet is, en eindigen als de offerte is verstuurd of als de klant hem heeft. Schrijf één zin waarmee twee mensen hetzelfde getal krijgen.', 'Meet voordat je iets verandert en blijf op dezelfde manier meten. Een nulmeting na de eerste veranderingen beschrijft een ander proces. Verandert een definitie tijdens het project, bijvoorbeeld met een nieuw systeem, meet dan een paar weken oud en nieuw naast elkaar, zodat je de twee lijnen kunt koppelen. In Control bewijs je het resultaat tegen dit getal.'],
      example: {
        kind: 'worked',
        text: 'Define stelde het doel: de doorlooptijd van een aansluitofferte moet naar 5 werkdagen. In Measure schrijf je de definitie: doorlooptijd is het aantal werkdagen vanaf het moment dat de aanvraag compleet is, met alle documenten ontvangen, tot het moment dat de offerte naar de klant is verstuurd, genomen uit de tijdstempels in het planningssysteem.\n\nJe meet de 40 offertes die in vier weken zijn verstuurd. De nulmeting is een mediaan van 8 werkdagen, bereik 3 tot 21. Nu heeft het doel een startlijn: van 8 naar 5 werkdagen, aan het eind op dezelfde manier gemeten.',
      },
      said: 'Wat je hoort in projecten: “We weten allemaal dat het traag is. Laten we beginnen met veranderen en later naar het resultaat kijken.”',
      recall: [
        {
          q: 'Welke van deze is een operationele definitie van de projectmaat “tijd tot offerte”?',
          options: ['Hoe snel klanten vinden dat ze hun offerte krijgen nadat ze erom vragen', 'De uren die een planner nodig heeft om een offerte in het offertesysteem te schrijven, van de eerste toetsaanslag tot de laatste klik', 'De werkdagen van een complete aanvraag tot de verstuurde offerte, uit de tijdstempels van het planningssysteem', 'De maandelijkse schatting van de teamleiders voor de tijd tot offerte'],
          answer: 'De werkdagen van een complete aanvraag tot de verstuurde offerte, uit de tijdstempels van het planningssysteem',
          why: 'Een operationele definitie zegt wat meetelt, hoe, wanneer en uit welke bron. Een gevoel en een schatting zijn niet te herhalen, en de uren om een offerte te schrijven zijn bewerkingstijd, niet de tijd tot de offerte.',
        },
        {
          q: 'Een collega wil de nulmeting nemen na de eerste snelle verbeteringen, “want dan zijn de getallen schoner”. Wat is daar mis mee?',
          options: ['Niets, zolang de snelle verbeteringen bij de nulmeting worden genoemd', 'Je meet een proces dat al veranderd is, dus de startlijn is beter dan de echte', 'De nulmeting zou gedaan worden door iemand anders dan de mensen die het werk doen', 'Snelle verbeteringen zijn niet toegestaan tijdens Measure, dus de getallen worden afgewezen'],
          answer: 'Je meet een proces dat al veranderd is, dus de startlijn is beter dan de echte',
          why: 'Een nulmeting beschrijft het proces voor elke verandering. De verbeteringen opsommen maakt ze niet ongedaan, en ze zijn niet verboden, ze komen alleen na de nulmeting.',
        },
        {
          q: 'Je mat de doorlooptijd van zeven offertes: 4, 8, 6, 12, 5, 9 en 7 werkdagen. Wat is de mediaan?',
          number: 7,
          tolerance: 0.1,
          unit: 'werkdagen',
          why: 'Gesorteerd: 4, 5, 6, 7, 8, 9, 12. Bij zeven waarden is de vierde de middelste.',
          hint: 'Sorteer de waarden en neem de middelste.',
        },
        {
          q: 'Twee analisten meten “doorlooptijd van een offerte” uit dezelfde data en krijgen 6 dagen en 11 dagen. Wat is de meest waarschijnlijke reden?',
          options: ['Ze telden vanaf een ander beginmoment, omdat er geen operationele definitie is', 'De steekproef van offertes was te klein om voor een van beiden te kloppen', 'Een van hen gebruikte het verkeerde systeem voor de data', 'Doorlooptijd varieert te veel om te kunnen meten'],
          answer: 'Ze telden vanaf een ander beginmoment, omdat er geen operationele definitie is',
          why: 'Uit dezelfde data komt zo’n verschil van een ander begin- of eindpunt. Steekproefgrootte en een verkeerd systeem geven andere verschijnselen, en doorlooptijd is te meten als hij gedefinieerd is.',
        },
      ],
      situation: {
        scene: 'De sponsor zegt: “We weten al dat het traag is. Begin deze week met de veranderingen, en aan het eind meten we hoeveel beter het is geworden.” Je weet dat er nog geen nulmeting is.',
        ask: 'Wat zeg je?',
        model: '“Ik ben het eens dat het traag is, en ik wil kunnen bewijzen dat het beter werd. Laat me eerst vier weken meten zoals we aan het eind meten, van de complete aanvraag tot de verstuurde offerte. Ondertussen bereid ik de veranderingen voor, zodat we geen tijd verliezen, en die starten we zodra de nulmeting klaar is.”',
        rubric: ['Is het eens met de urgentie en houdt de sponsor aan boord', 'Legt uit dat het eindresultaat een startlijn nodig heeft die op dezelfde manier gemeten is', 'Biedt aan de veranderingen ondertussen voor te bereiden'],
        pushback: {
          lines: ['“Vier weken wachten kost me vier weken resultaat.”', '“Het systeem geeft al een doorlooptijd. Waarom hebben we een eigen definitie nodig?”'],
          model: '“De voorbereiding gaat niet verloren: de veranderingen staan klaar op dag één. En de doorlooptijd uit het systeem kan tellen vanaf de eerste mail, en daar wachten klanten niet op. Geef me deze week tien items om met het systeem te vergelijken, en als het klopt, gebruiken we die data en korten we de vier weken in.”',
          rubric: ['Laat zien dat de tijd niet verloren is', 'Bevraagt de systeemdefinitie met een concrete controle', 'Biedt een snellere route als de controle slaagt'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je een nulmeting doet voordat je iets verandert.',
      terms: [
        {
          term: 'Projectmaat',
          def: 'De ene maat in het doel van de projectopdracht, van de waarde van vandaag naar een streefwaarde; in Six Sigma vaak Y genoemd.',
        },
        {
          term: 'Nulmeting',
          def: 'De huidige waarde van de projectmaat, gemeten vóór elke verandering en op de manier waarop er later weer gemeten wordt.',
        },
        {
          term: 'Operationele definitie',
          def: 'Wat meetelt, hoe het wordt gemeten, wanneer en uit welke bron, in een zin die twee mensen met hetzelfde resultaat kunnen volgen.',
        },
        {
          term: 'Meetperiode',
          def: 'De periode die de nulmeting beslaat, lang genoeg om de normale schommeling te laten zien.',
        },
      ],
    },
    {
      id: 'pm.measure.plan',
      gist: 'Een dataverzamelplan zegt per maat wat je telt, uit welke bron, door wie, hoe lang en hoeveel, en welke uitsplitsingen je nu al vastlegt.',
      title: 'Een dataverzamelplan maken',
      pre: [
        {
          q: 'Je gaat nulmetingsdata verzamelen over de doorlooptijd van offertes. Analyse wil de data waarschijnlijk uitsplitsen naar aanvraagtype en regio. Wanneer leg je aanvraagtype en regio vast?',
          options: ['In Improve, als je weet welke uitsplitsing telt', 'Alleen bij de traagste offertes, om verzamelwerk te besparen en de oorzaken te vinden', 'Nu, naast elke doorlooptijd, omdat je ze achteraf niet kunt toevoegen', 'Later, als Analyse erom vraagt, uit het systeem'],
          answer: 'Nu, naast elke doorlooptijd, omdat je ze achteraf niet kunt toevoegen',
          why: 'Een uitsplitsing die niet is vastgelegd krijg je niet terug, en dan moet de nulmeting opnieuw. Het systeem heeft ze misschien niet, en alleen bij de traagste offertes vastleggen vertekent de vergelijking.',
        },
      ],
      teach: ['Een dataverzamelplan is een tabel van één pagina, één rij per maat. De kolommen: wat precies, met de definitie; bron; wie verzamelt; hoe lang en hoeveel; en hoe vastgelegd, op een turflijst met de hand of als export. Leg naast de projectmaat de uitsplitsingen nu vast, zoals aanvraagtype, regio, ploeg of product: achteraf krijg je ze niet terug en moet de nulmeting opnieuw. Kies ze uit je wandeling en uit de theorieën van de mensen die het werk doen.', 'Bestaande data of met de hand verzamelen? Systeemdata is goedkoop en dekt veel items, maar legt vast wat mensen boekten, met de definities van dat systeem. Met de hand verzamelen kost dagen maar volgt jouw definitie. Gebruik systeemdata als de definitie overeenkomt met de jouwe en tien items die je controleerde ermee kloppen. Een mengvorm is gebruikelijk: het systeem voor de maat, met de hand voor de redenen erachter.', 'Hoeveel en hoe lang? Tel wat je aankunt: 20 werkdagen met zo’n 10 aanvragen per dag geven 200 records, genoeg voor twee of drie uitsplitsingen, niet voor tien. Voor een run chart is 20 tot 30 punten in tijdvolgorde een werkbaar minimum. Zeldzame gebeurtenissen vragen veel meer: veel praktijkmensen willen minstens 20 gebeurtenissen in de nulmeting; het is een vuistregel, geen wet. Blijven de aantallen klein, verleng dan de periode in plaats van de eis te verlagen.', 'Seizoenen en eenmalige weken. Zomerweken zeggen weinig over de winterpiek: plan de periode zo dat ze een normale tijd dekt, of zeg welk seizoen ze mist. Een storing, een vakantie of een storm ken je bij het plannen vaak al. Schrijf in het plan hoe je zo’n week markeert, met de reden, zodat je niet achteraf hoeft te gokken. Of de week meetelt, beoordeel je wanneer je de nulmeting laat tekenen.', 'Test het plan. Draai het een dag of twee met de persoon die gaat verzamelen. Werkt de definitie op echte items? Past de turflijst op één pagina? Heeft de bron de tijdstempels waarop je rekende? Test eerst en begin dan aan de vier weken. Een onleesbaar plan geeft onbruikbare data, en vier weken kun je niet overdoen.'],
      pictures: [
        {
          id: 'pm.measure.plan.table',
          after: 'example',
          alt: 'Tabel van een dataverzamelplan met drie rijen: doorlooptijd, aanvraagtype en regio, elk met zijn bron en wie het vastlegt.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Het plan voor de doorlooptijd van offertes bij de netbeheerder. De doorlooptijd in werkdagen komt uit de tijdstempels van het planningssysteem, op tien items met de hand gecontroleerd, en wordt vastgelegd door de dienstdoende planner. Het aanvraagtype komt van het aanvraagformulier en wordt vastgelegd door de dienstdoende planner. De regio komt van de postcode in het systeem en heeft niemand nodig.\n\nHoe lang: 20 werkdagen. Hoeveel: zo’n 10 aanvragen per dag, dus ongeveer 200 records, geteld per team en niet per persoon. Hoe vastgelegd: één regel per aanvraag op een turflijst en elke vrijdag een export.',
      },
      said: 'Wat je hoort in projecten: “We hebben het systeem. Haal gewoon alles eruit en zoek het achteraf uit.”',
      recall: [
        {
          q: 'Een plan verzamelt 12 aanvragen per dag gedurende 15 werkdagen. De sponsor vraagt hoeveel records de nulmeting krijgt, zodat je kunt beslissen of je naar regio en type uitsplitst. Hoeveel records?',
          number: 180,
          tolerance: 0.1,
          unit: 'records',
          why: '12 × 15 = 180 records. Dat is genoeg om naar twee of drie factoren uit te splitsen, niet naar tien.',
          hint: 'Vermenigvuldig de aanvragen per dag met het aantal werkdagen.',
        },
        {
          q: 'Het plan zegt: “Bron: het systeem”. Een verzamelaar vraagt welke tijdstempel hij moet nemen. Wat ontbreekt er in het plan?',
          options: ['De naam van de persoon die de verzamelaar controleert', 'Een definitie die zegt welke stempel de doorlooptijd begint en welke hem eindigt', 'Een langere meetperiode, zodat de stempels uitmiddelen', 'Een tweede bron, zodat de getallen twee keer gemeten worden en je ze kunt vergelijken'],
          answer: 'Een definitie die zegt welke stempel de doorlooptijd begint en welke hem eindigt',
          why: 'Zonder definitie kiest elke verzamelaar een stempel. Een controleur, een langere periode of een tweede bron nemen die keuze niet weg.',
        },
        {
          q: 'Je plant vier weken verzamelen met één turflijst per planner. Wat doe je voordat je begint?',
          options: ['Beginnen met het hele team en de turflijst na de eerste week aanpassen', 'Het plan voor ondertekening naar de sponsor sturen voordat iemand het probeert', 'De planners om eigen suggesties vragen en het plan daarmee vervangen', 'Het plan een dag of twee met één planner draaien en repareren wat niet werkt'],
          answer: 'Het plan een dag of twee met één planner draaien en repareren wat niet werkt',
          why: 'Een korte proef vindt onduidelijke definities en turflijsten die niet passen voordat vier weken data ervan afhangen. Na een week aanpassen mengt twee manieren van vastleggen, en een handtekening test niets.',
        },
        {
          q: 'Na twee weken heb je maar 60 records in plaats van 100, omdat het team het druk had met een andere deadline. Wat doe je?',
          options: ['De eis verlagen tot 60 records en met de analyse beginnen', 'Langer verzamelen tot je het geplande aantal records hebt', 'De ontbrekende records vullen met de gemiddelden van de andere weken', 'De planners de ontbrekende records uit hun hoofd laten maken'],
          answer: 'Langer verzamelen tot je het geplande aantal records hebt',
          why: 'Het aantal records volgt uit wat je wilt kunnen zien, dus je verlengt de periode. Gemiddelden en geheugen verzinnen data, en 60 records zijn misschien te weinig om uit te splitsen.',
        },
      ],
      situation: {
        scene: 'De teamleider van de planners zegt: “We hebben geen tijd voor turflijsten. IT kan je een export van alles geven, en jij zoekt het uit.” In de export staat geen aanvraagtype.',
        ask: 'Wat zeg je?',
        model: '“Een export is prima voor de doorlooptijd, en ik controleer tien items met de hand. Maar aanvraagtype zit er niet in en we willen later daarop uitsplitsen, dus ik heb het nu nodig. Het is één extra kolom op een turflijst van één pagina. Kost de lijst meer dan een minuut per aanvraag, dan passen we de lijst aan, niet het plan.”',
        rubric: ['Accepteert de export voor wat die bevat', 'Legt uit waarom de ontbrekende factor nu vastgelegd moet worden', 'Beperkt de inspanning en biedt aan de lijst aan te passen'],
        pushback: {
          lines: ['“Een minuut per aanvraag is 10 minuten per dag per planner. Die hebben we niet.”', '“Kun je het aanvraagtype niet achteraf uit de postcode raden?”'],
          model: '“Dan test ik het morgen met één planner, en we tellen de echte seconden. Is het te lang, dan brengt een vinkje in plaats van tekst het omlaag. Een gok op de postcode zet bij een deel van de records het verkeerde type, en dan splitsen we de nulmeting uit op een gok.”',
          rubric: ['Neemt de tijdsdruk serieus en test het', 'Biedt een lichtere manier van vastleggen', 'Legt uit waarom een gok de uitsplitsing zou beschadigen'],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit wat er in een dataverzamelplan staat en waarom je de uitsplitsingen nu vastlegt.',
      terms: [
        {
          term: 'Dataverzamelplan',
          def: 'Een tabel van één pagina met per maat de definitie, bron, wie verzamelt, hoe lang, hoeveel en hoe vastgelegd.',
        },
        {
          term: 'Turflijst',
          def: 'Een eenvoudige lijst waarop een verzamelaar tijdens het werk per item een regel afvinkt of schrijft (check sheet).',
        },
        {
          term: 'Uitsplitsing',
          def: 'Een factor die naast de maat wordt vastgelegd, zoals aanvraagtype of regio, zodat Analyse de data erop kan snijden.',
        },
      ],
    },
    {
      id: 'pm.measure.delivery',
      gist: 'Bij een opleverproject meet je de huidige situatie die je niet mag verliezen en maak je er acceptatiecriteria van voor de fasepoort.',
      title: 'Meten bij een opleverproject',
      pre: [
        {
          q: 'Je leidt de overgang van familie C, de warmtepompaanvragen, naar een nieuw aanvraagsysteem. De sponsor zegt dat dit geen verbeterproject is en Measure dus kan vervallen. Wat meet je toch, voordat het oude systeem uitgaat?',
          options: ['De huidige doorlooptijd, het aandeel terugkomers en de rapporten waar planners op leunen', 'De verwachte winst van het nieuwe systeem, zodat de business case de fasepoort overleeft', 'De wensen van de gebruikers, zodat de eisen aan het nieuwe systeem vastliggen vóór het ontwerp', 'De oorzaken van de huidige vertragingen, zodat het nieuwe systeem ze niet overneemt'],
          answer: 'De huidige doorlooptijd, het aandeel terugkomers en de rapporten waar planners op leunen',
          why: 'Zodra het oude systeem uitgaat, is de huidige stand niet meer te meten, en “minstens zo goed als eerst” heeft dan geen getal. De business case hoort bij Define, eisen bij het ontwerp en oorzaken bij Analyse.',
        },
      ],
      teach: ['Niet elk project verbetert een lopend proces. Een opleverproject, zoals een lijnverhuizing, een ERP-uitrol of een nieuw onderstation, levert iets nieuws op en loopt toch langs de vijf fasen van DMAIC. In Measure verandert dan de vraag: niet “wat is het probleem in getallen”, maar “wat doet het huidige proces dat het nieuwe niet mag verliezen”.', 'Meet de huidige situatie die je niet mag verliezen. Bij een lijnverhuizing zijn dat doorvoer en kwaliteit vóór de verhuizing, bij een ERP-overgang doorlooptijd, servicegraad en de rapporten en koppelingen waarop mensen leunen, bij een omschakeling de capaciteit. Meet met de definities en het systeem van nu, vóór het project iets verandert. Daarna is er geen oud getal meer om aan te toetsen.', 'Maak er acceptatiecriteria van. “Minstens zo goed als eerst” is pas toetsbaar met een getal: haalt familie C nu 20 werkdagen, dan is het criterium ten hoogste 20 werkdagen, gemeten met dezelfde definitie. Zet bij elke maat het getal, de bron en wie het meet. Sponsor en proceseigenaar tekenen. Wat bewust slechter mag worden, schrijf je er ook bij.', 'Houd Measure licht, maar apart. Je hebt geen kaart van alles en geen maanden data nodig: kies de paar maten die de klant of de werkvloer voelt, haal ze uit het oude systeem en controleer tien items met de hand. Vraag de planners wat ze naast het systeem doen, zoals een eigen spreadsheet. Dat is vaak wat het nieuwe systeem vergeet.', 'Wanneer kom je door de fasepoort? Als elke maat een getal heeft met definitie en bron, elk getal een acceptatiecriterium is geworden en sponsor en proceseigenaar de lijst hebben getekend. Is iets niet te meten, zeg dat dan bij de fasepoort: het project wordt dan later getoetst op een afgesproken schatting, niet op een getal dat er nooit was.'],
      example: {
        kind: 'faded',
        text: 'De netbeheerder zet familie C over op een nieuw aanvraagsysteem, over zes weken. Nu: 1.500 aanvragen per jaar, zo’n 30 per week, doorlooptijd 20 werkdagen, 1 op de 5 aanvragen komt terug voor ontbrekende gegevens en de planners gebruiken twee weekrapporten. De sponsor zegt: “Het oude systeem gaat uit, meten heeft geen zin. Het nieuwe is beter.”',
        ask: 'Wat meet je in Measure, en welke acceptatiecriteria zet je erop?',
        reveal: 'Haal uit het oude systeem de doorlooptijd (20 werkdagen), het aandeel terugkomers (20%) en de doorvoer (30 per week), met de definities van nu, en controleer tien items met de hand. Bij 30 per week en 4 weken doorlooptijd staan er zo’n 120 aanvragen open. Staan er na de overgang bij dezelfde doorvoer 150 open, dan is de doorlooptijd 5 weken en dus slechter.\n\nZet elke maat om in een criterium: doorlooptijd ten hoogste 20 werkdagen, terugkomers ten hoogste 20%, doorvoer minstens 30 per week, beide weekrapporten bruikbaar. Sponsor en proceseigenaar tekenen. Vier dagen werk is genoeg, want je hoeft alleen de stand van nu vast te leggen.',
      },
      said: 'Wat je hoort in projecten: “Dit is geen verbeterproject, dus we meten niets en zien straks wel of het beter is.”',
      recall: [
        {
          q: 'Familie C heeft nu 20 werkdagen doorlooptijd en 1 op de 5 aanvragen komt terug. De sponsor vraagt om een acceptatiecriterium voor de overgang. Welke formulering is toetsbaar en past bij een opleverproject?',
          options: ['Doorlooptijd van C ten hoogste 20 werkdagen en terugkomers ten hoogste 20%, gemeten met de definities van nu', 'Doorlooptijd en terugkomers van C zijn lager dan nu, zodat het nieuwe systeem aantoonbaar beter is en de sponsor tevreden', 'Doorlooptijd van C ten hoogste 15 werkdagen, zodat het nieuwe systeem de klant iets oplevert', 'De planners melden na een maand dat het nieuwe systeem minstens zo prettig werkt als het oude'],
          answer: 'Doorlooptijd van C ten hoogste 20 werkdagen en terugkomers ten hoogste 20%, gemeten met de definities van nu',
          why: 'Het criterium is de stand van nu als getal met dezelfde definitie. “Lager dan nu” heeft geen grens, 15 dagen is een verbeterdoel dat niet bij deze opdracht hoort en een gevoel is geen getal.',
        },
        {
          q: 'Het oude systeem toont voor familie C 120 openstaande aanvragen bij 30 afgeronde aanvragen per week. Na de overgang staan er bij dezelfde doorvoer 150 open. Hoeveel werkdagen is de doorlooptijd dan, bij 5 werkdagen per week?',
          number: 25,
          tolerance: 0.5,
          unit: 'werkdagen',
          why: '150 ÷ 30 = 5 weken, dus 25 werkdagen. De oude 120 ÷ 30 = 4 weken is 20 werkdagen, dus de overgang is 5 werkdagen slechter en haalt het criterium niet.',
          hint: 'Deel de openstaande aanvragen door de doorvoer per week.',
        },
        {
          q: 'Je hebt vier dagen voor Measure bij de overgang van familie C, en het oude systeem gaat over zes weken uit. Wat is de beste aanpak?',
          kind: 'best',
          options: ['Maten uit het oude systeem halen, tien items met de hand controleren en als criteria laten tekenen', 'De eerste weken oud en nieuw naast elkaar draaien en de maten van beide daarna vergelijken', 'Een waardestroomkaart van familie C tekenen, zodat de verspilling in het huidige proces in beeld is', 'De doorlooptijden uit het plan van de leverancier overnemen als maatstaf voor de oplevering'],
          answer: 'Maten uit het oude systeem halen, tien items met de hand controleren en als criteria laten tekenen',
          close: 'De eerste weken oud en nieuw naast elkaar draaien en de maten van beide daarna vergelijken',
          why: 'Vier dagen en een vaste einddatum vragen een lichte nulmeting uit het oude systeem, getekend voor de overgang. Naast elkaar draaien ligt dichtbij en wint als beide systemen een tijd tegelijk live kunnen en dezelfde definitie tellen.',
        },
        {
          q: 'De planners van familie C houden naast het oude systeem een eigen spreadsheet bij met wachtrijen per aanvraagtype. Het staat nergens in de nulmeting. Wat doe je?',
          options: ['Met de planners nagaan wat de spreadsheet doet dat het systeem niet doet, en dat als eis voor de oplevering opnemen', 'De spreadsheet laten vervallen bij de overgang, zodat het team in het nieuwe systeem werkt en er één bron van waarheid is', 'De systeemgetallen gebruiken en de spreadsheet laten liggen, omdat die niet door de proceseigenaar is goedgekeurd', 'De spreadsheet naar de leverancier sturen, zodat die hem in het nieuwe systeem nabouwt'],
          answer: 'Met de planners nagaan wat de spreadsheet doet dat het systeem niet doet, en dat als eis voor de oplevering opnemen',
          why: 'Wat mensen naast het systeem doen is de huidige situatie die je niet mag verliezen. Eerst begrijpen wat hij doet, dan beslissen. Laten vervallen of nabouwen zonder dat begrip verliest of verdubbelt het werk.',
        },
      ],
      situation: {
        scene: 'De projectmanager van de ERP-overgang zegt: “Dit is geen verbeterproject. Measure kost twee weken die we niet hebben, en het nieuwe systeem is sneller, dat zien we vanzelf.” De overgang van familie C is over zes weken en het oude systeem gaat daarna uit.',
        ask: 'Wat zeg je?',
        model: '“Juist omdat het oude systeem uitgaat, is dit de laatste kans op het getal van nu. Ik heb geen twee weken nodig maar vier dagen: doorlooptijd, terugkomers en doorvoer van familie C uit het oude systeem, met tien items met de hand gecontroleerd. Dan kunnen we na de overgang laten zien dat het minstens zo goed is, en anders staat mijn mening tegenover die van de planners.”',
        rubric: ['Erkent dat dit geen verbeterproject is', 'Noemt dat de huidige stand na de overgang niet meer te meten is', 'Biedt een korte, begrensde Measure met concrete maten'],
        pushback: {
          lines: ['“Het nieuwe systeem meet toch alles zelf? Dan hebben we straks cijfers genoeg.”', '“Als de oude cijfers slecht zijn, kijkt de stuurgroep straks naar ons.”'],
          model: '“Het nieuwe systeem telt met zijn eigen definitie, dus dan vergelijken we twee verschillende linialen. Zijn de oude cijfers slecht, dan zetten we ze als ondergrens in het criterium: dat beschermt het project, want we leveren dan wat is afgesproken, en de stuurgroep hoort het nu van ons.”',
          rubric: ['Legt uit dat het nieuwe systeem met een andere definitie telt', 'Zet de oude stand als afgesproken ondergrens', 'Beschermt het project in plaats van het getal te verbergen'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom je bij een opleverproject de huidige situatie meet voordat het oude systeem uitgaat.',
      terms: [
        {
          term: 'Opleverproject',
          def: 'Een project dat iets nieuws oplevert, zoals een lijnverhuizing of een ERP-uitrol, in plaats van een lopend proces te verbeteren.',
        },
        {
          term: 'Huidige situatie die je niet mag verliezen',
          def: 'Bij een opleverproject de prestatie van wat er nu is, waar de nieuwe situatie minstens aan moet voldoen.',
        },
        {
          term: 'Acceptatiecriterium',
          def: 'Een afgesproken getal met definitie, bron en meetmethode waaraan de oplevering moet voldoen, afgeleid uit de huidige situatie.',
        },
      ],
    },
    {
      id: 'pm.measure.people',
      gist: 'Meten aan het werk van mensen vraagt de ondernemingsraad, dataminimalisatie en een nulmeting die beide kanten accepteren, want mensen veranderen gedrag als ze bekeken worden.',
      title: 'Meten aan het werk van mensen',
      pre: [
        {
          q: 'Je plan registreert per planner hoe lang elke aanvraag op zijn bureau ligt, voor de nulmeting. Het bedrijf heeft een ondernemingsraad. Wat doe je als eerste?',
          options: ['De sponsor en HR vragen of de ondernemingsraad moet instemmen voordat je iets verzamelt', 'Zonder namen beginnen met verzamelen en de ondernemingsraad inlichten bij de presentatie van de nulmeting', 'Per planner verzamelen, want individuele data zijn het nauwkeurigst', 'De planners om toestemming vragen, waarmee de zaak geregeld is'],
          answer: 'De sponsor en HR vragen of de ondernemingsraad moet instemmen voordat je iets verzamelt',
          why: 'Een systeem dat de prestaties van medewerkers kan controleren heeft mogelijk de instemming van de ondernemingsraad nodig, en die komt vóór het verzamelen. Toestemming van losse planners vervangt dat niet, en de raad achteraf inlichten is te laat.',
        },
      ],
      teach: ['Raakt een meting het werk van mensen, dan verandert de vraag van “wat meten we” in “wat mogen we meten, en wat doet het met de mensen”. In Nederland vraagt artikel 27 lid 1 onder l van de Wet op de ondernemingsraden (WOR) instemming van de ondernemingsraad voor systemen die aanwezigheid, gedrag of prestaties van medewerkers kunnen waarnemen of controleren. Vraag het vroeg aan sponsor en HR; een ondernemingsraad heeft tijd nodig. Dit is geen juridisch advies: check het bij de jurist van het bedrijf.', 'De AVG vraagt om dataminimalisatie: verzamel alleen de persoonsgegevens die je voor het doel nodig hebt. Voor een procesnulmeting heb je zelden een naam nodig. Team, ploeg of aanvraagtype is genoeg. Tel per team in plaats van per persoon, bewaar de ruwe data in een beschermde projectmap en verwijder of anonimiseer ze bij afsluiting. Dat maakt instemming van de ondernemingsraad ook makkelijker te krijgen.', 'Mensen veranderen wat ze doen als ze weten dat ze bekeken worden: het waarnemingseffect, bekend van de Hawthorne-studies. Een bekeken nulmeting is vaak beter dan normaal, waardoor de latere winst kleiner lijkt of wordt betwist. Meet lang genoeg tot de aandacht wegvalt en vergelijk met systeemdata van vroeger. Mensen kunnen ook aan de getallen sleutelen, zoals een taak eerder als af boeken. Vertel waar de data voor zijn: het proces verbeteren, niet individuen beoordelen.', 'Is de nulmeting stabiel? Zet de punten in tijdvolgorde uit voordat je ertegen vergelijkt. Een drift, een sprong of een eenmalige week, zoals een storing, een vakantie of een storm, maakt er twee nulmetingen van in plaats van één. Markeer eenmalige weken met hun reden en beslis met de proceseigenaar: weglaten met een notitie, tonen met en zonder, of langer meten. Goed genoeg voor de fasepoort is: definitie opgeschreven, bron gecontroleerd, normale schommeling zichtbaar, eenmalige weken verklaard en een startlijn waar sponsor en proceseigenaar het over eens zijn.', 'Leg de nulmeting schriftelijk vast bij de fasepoort. Een nulmeting die niet is afgetekend wordt aan het eind betwist: “dat was een ongewone periode”, “zo telden we niet”. Een notitie van één pagina met definitie, periode, bron, bekende problemen en de handtekeningen van sponsor en proceseigenaar beschermt het project en de mensen. Vraag: “Wie mag data per persoon zien?” en “Wat verwijderen we bij afsluiting?”'],
      example: {
        kind: 'faded',
        text: 'Een planningsteam van 8 sluit ongeveer 40 aanvragen per week af, het systeemgemiddelde van de laatste 12 weken. Je plant twee weken observatie met een stopwatch naast elke planner. In die twee weken sluit het team 46 en 48 aanvragen af. De sponsor wil deze twee weken als nulmeting gebruiken, “omdat de data zo goed zijn”. De ondernemingsraad is niet op de hoogte van de stopwatch.',
        ask: 'Wat is er mis met dit plan, en wat doe je?',
        reveal: 'De geobserveerde weken liggen 17,5% boven het systeemgemiddelde: (47 − 40) ÷ 40 = 0,175. Mensen werkten anders omdat ze bekeken werden, dus deze nulmeting is te hoog, en de echte winst aan het eind zou 7 aanvragen per week kleiner lijken, of worden betwist. Gebruik de 12 weken systeemdata als nulmeting en de observatie alleen om het werk te begrijpen.\n\nVraag vóór alles met een stopwatch of data per persoon aan sponsor en HR of de ondernemingsraad moet instemmen. Observeer per team, vertel het team waar de data voor zijn en verwijder de notities bij afsluiting. Zet de nulmeting op één pagina en laat sponsor en proceseigenaar tekenen.',
      },
      said: 'Wat je hoort in projecten: “Zet gewoon de namen naast de getallen, dan zien we wie traag is.”',
      recall: [
        {
          q: 'De ondernemingsraad vraagt waarom de nulmeting data per planner nodig heeft. Wat is het sterkste antwoord?',
          options: ['Omdat individuele data het nauwkeurigst zijn, en we beloven ze eerlijk te gebruiken voor het project', 'Omdat de sponsor het al goedkeurde in de projectopdracht', 'Dat hoeft niet: teamtellingen beantwoorden de projectvraag en de ruwe notities worden bij afsluiting verwijderd', 'Omdat anonieme data door de sponsor niet vertrouwd worden'],
          answer: 'Dat hoeft niet: teamtellingen beantwoorden de projectvraag en de ruwe notities worden bij afsluiting verwijderd',
          why: 'Dataminimalisatie zegt dat je alleen verzamelt wat het doel nodig heeft, en een teamtelling is genoeg voor een procesnulmeting. Eerlijk gebruik van persoonsgegevens beloven of naar de sponsor wijzen beantwoordt de vraag van de raad niet.',
        },
        {
          q: 'Het systeem toont een gemiddelde van 40 afgesloten aanvragen per week over 12 weken. Tijdens twee geobserveerde weken sloot het team er 46 en 48 af. Hoeveel procent ligt het geobserveerde gemiddelde boven het systeemgemiddelde?',
          number: 17.5,
          tolerance: 0.2,
          unit: '%',
          why: 'Het geobserveerde gemiddelde is (46 + 48) ÷ 2 = 47. Het verschil is 7, en 7 ÷ 40 = 0,175, dus 17,5%.',
          hint: 'Neem eerst het gemiddelde van 46 en 48 en vergelijk dat met 40.',
        },
        {
          q: 'De sponsor wil de nulmeting bij de fasepoort laten tekenen. De proceseigenaar weigert omdat de periode een ongewone maand bevatte. Wat is de beste stap?',
          kind: 'best',
          options: ['Vier weken langer meten, tot de proceseigenaar de periode accepteert', 'Afspreken wat de maand ongewoon maakt, hem markeren en de nulmeting met en zonder die maand tekenen', 'Zonder de proceseigenaar tekenen en zijn bezwaar in het rapport noteren voor de stuurgroep en de sponsor', 'De handtekening laten vallen, want data zijn wat ze zijn'],
          answer: 'Afspreken wat de maand ongewoon maakt, hem markeren en de nulmeting met en zonder die maand tekenen',
          close: 'Vier weken langer meten, tot de proceseigenaar de periode accepteert',
          why: 'De maand markeren bespaart tijd en houdt beide getallen zichtbaar, zodat het bezwaar met een feit wordt opgelost. Langer meten ligt dichtbij en wint als de ongewone maand niet in de data aan te tonen is en vier weken weinig kosten.',
        },
        {
          q: 'Hoe beperk je het waarnemingseffect het best in de nulmeting van je project?',
          options: ['Mensen observeren die zich aanmelden, zodat ze zich op hun gemak voelen', 'De beste geobserveerde week als nulmeting nemen, want die laat zien wat mogelijk is', 'Mensen vertellen dat de observatie slechts voor de nulmeting is, zodat ze normaal doen', 'Lang genoeg meten tot de aandacht wegvalt, en vergelijken met systeemdata van eerder'],
          answer: 'Lang genoeg meten tot de aandacht wegvalt, en vergelijken met systeemdata van eerder',
          why: 'Aandacht neemt met de tijd af en systeemdata van eerder geven een onbekeken referentie. Vrijwilligers zijn niet typisch, de beste week overschat normaal en mensen vertellen dat ze normaal moeten doen maakt dat niet zo.',
        },
      ],
      situation: {
        scene: 'De teamleider van de planners wil dat je de tijd per aanvraag per planner registreert, “zodat we eindelijk weten wie traag is”. De ondernemingsraad is er niet bij betrokken, en de nulmeting begint maandag.',
        ask: 'Wat zeg je?',
        model: '“Ik snap dat je wilt zien waar het misgaat. Voor de nulmeting geven teamtellingen het antwoord zonder namen, en registreren per persoon kan instemming van de ondernemingsraad vragen. Laat me vandaag HR vragen. Beginnen we maandag per team, dan verliezen we niets en vermijden we een conflict dat het hele project kan stilzetten.”',
        rubric: ['Erkent de wens om de oorzaak te vinden', 'Noemt de ondernemingsraad en het alternatief op teamniveau', 'Houdt de start op maandag'],
        pushback: {
          lines: ['“Als we op de ondernemingsraad wachten, gebeurt er nooit iets.”', '“Trage mensen zijn het probleem. De teamtellingen verbergen ze.”'],
          model: '“De teamtellingen beginnen maandag, dus er wacht niets. En laten de data zien dat de vertraging bij een paar mensen zit, dan bespreken we dat met feiten met de raad. Ik wil niet dat het het eerste is wat ze over dit project horen.”',
          rubric: ['Laat zien dat het werk toch begint', 'Biedt later een route voor individuele data met feiten', 'Beschermt de relatie met de raad'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat je controleert voordat je aan het werk van mensen meet, en waarom.',
      terms: [
        {
          term: 'Instemming van de ondernemingsraad',
          def: 'Het recht van de ondernemingsraad om in te stemmen met systemen die aanwezigheid, gedrag of prestaties van medewerkers kunnen waarnemen of controleren (WOR art. 27).',
        },
        {
          term: 'Dataminimalisatie',
          def: 'Alleen de persoonsgegevens verzamelen die je voor het doel nodig hebt, zoals de AVG vraagt.',
        },
        {
          term: 'Waarnemingseffect',
          def: 'Mensen veranderen wat ze doen als ze weten dat ze bekeken worden, dus een bekeken nulmeting is vaak beter dan normaal.',
        },
      ],
    },
    {
      id: 'pm.measure.flowbasics',
      gist: 'Doorlooptijd, bewerkingstijd, onderhanden werk, throughput en first pass yield zijn de paar flowmaten die een project gebruikt.',
      title: 'Doorlooptijd, bewerkingstijd en onderhanden werk',
      pre: [
        {
          q: 'Een aanvraagtype heeft een doorlooptijd van 20 werkdagen, en het echte werk van een planner aan één aanvraag telt op tot 8 uur. Wat vertelt dat je?',
          options: ['De planners werken te langzaam en het team heeft meer mensen nodig om de doorlooptijd omlaag te brengen', 'Bijna de hele doorlooptijd is wachten, dus het werk zelf is niet de plek om eerst te kijken', 'De 8 uur moeten een kwart korter om het doel te halen', 'De doorlooptijd klopt niet, want werk kan geen 20 dagen duren'],
          answer: 'Bijna de hele doorlooptijd is wachten, dus het werk zelf is niet de plek om eerst te kijken',
          why: '20 werkdagen zijn 160 uur, dus 8 uur werk is maar 5% van de tijd. De rest is wachten. Mensen toevoegen of de 8 uur inkorten verandert de doorlooptijd nauwelijks.',
        },
      ],
      teach: ['In DMAIC telt Measure ook hoe werk stroomt, want de meeste projectdoelen zijn flowmaten: hoe lang, hoeveel, hoe vaak goed. Doorlooptijd is de verstreken tijd vanaf het moment dat een item binnenkomt tot het vertrekt. Bewerkingstijd, of aanraaktijd, is de tijd dat iemand er echt aan werkt. Voor een warmtepompaansluiting: 20 werkdagen doorlooptijd en 8 uur bewerkingstijd.', 'Op kantoor is de doorlooptijd vaak tien keer de bewerkingstijd of meer: 8 uur in 160 uur is een factor 20. Werk duurt niet lang, het ligt stil. Daarom verkort een snellere medewerker de doorlooptijd zelden, terwijl het wegnemen van een wachttijd dat wel doet.', 'Onderhanden werk (WIP) is het aantal items dat is gestart en nog niet klaar, zoals 120 openstaande aanvragen. Throughput is het aantal items dat per periode klaar komt, zoals 30 aanvragen per week. Ze hangen samen: meer WIP bij dezelfde throughput betekent langer wachten. De volgende les rekent het uit.', 'First pass yield (FPY) is het aandeel items dat een stap de eerste keer goed doorkomt, zonder herwerk of retour. Als 90 van de 100 aanvragen de controle meteen halen, is de FPY van die stap 90%. Het laat het verborgen werk zien van dingen twee keer doen.', 'Takttijd is het tempo dat de klant vraagt: de beschikbare werktijd gedeeld door het aantal gevraagde items. Met 480 minuten en 60 orders om te leveren is de takt 8 minuten. Je komt hem tegen in de module Engineering over flow; hier is hij een referentie: levert het proces in het tempo van de vraag?'],
      example: {
        kind: 'worked',
        text: 'Warmtepompaanvragen bij de netbeheerder. Een aanvraag komt op een maandag binnen en de klant krijgt de aansluitdatum vier weken later: een doorlooptijd van 20 werkdagen. Het echte werk van een planner aan de aanvraag telt op tot 8 uur, dus de bewerkingstijd is 8 uur, 5% van de 160 uur.\n\nHet team heeft 120 openstaande aanvragen (onderhanden werk) en rondt er 30 per week af (throughput). Bij de volledigheidscontrole komen 18 van 20 aanvragen meteen door: een first pass yield van 90%. Vijf getallen, één beeld van de flow.',
      },
      said: 'Wat je hoort in projecten: “Waarom dat allemaal tellen? Zeg me gewoon hoeveel dagen het duurt.”',
      recall: [
        {
          q: 'Een team heeft 45 aanvragen gestart en niet klaar, en rondt er 9 per week af. Welk getal is de throughput?',
          options: ['45 aanvragen', '5 weken', '9 aanvragen per week', '9 van de 45 aanvragen'],
          answer: '9 aanvragen per week',
          why: 'Throughput is wat er per periode klaar komt. 45 is het onderhanden werk, 5 weken is wat 45 ÷ 9 suggereert voor de doorlooptijd, en 9 van de 45 is helemaal geen maat.',
        },
        {
          q: 'Een planner heeft 480 werkminuten per dag en klanten vragen 60 offertes per dag. Wat is de takttijd, in minuten per offerte?',
          number: 8,
          tolerance: 0.1,
          unit: 'minuten',
          why: 'Takt is beschikbare tijd gedeeld door vraag: 480 ÷ 60 = 8 minuten per offerte.',
          hint: 'Deel de werktijd door het aantal gevraagde offertes.',
        },
        {
          q: 'Van 50 aanvragen komen er 40 meteen door de volledigheidscontrole en gaan er 10 terug naar de klant. Wat is de first pass yield van de controle, in procent?',
          number: 80,
          tolerance: 0.1,
          unit: '%',
          why: '40 ÷ 50 = 0,80, dus 80%. De 10 aanvragen die terugkomen zijn het verborgen herwerk.',
          hint: 'Deel de items die meteen doorkomen door alle items.',
        },
        {
          q: 'Een aanvraag wordt 8 uur bewerkt maar heeft 20 werkdagen nodig van begin tot eind. Een manager zegt: “Neem twee snellere planners aan.” Waarom verkort dat de doorlooptijd nauwelijks?',
          options: ['Het grootste deel van de 20 dagen is wachten, en sneller werken verkleint alleen de 8 uur', 'Snellere planners maken meer fouten, dus de first pass yield daalt', 'De doorlooptijd wordt bepaald door de wensen van de klant, niet door het team zelf of door zijn werkwijze', 'Het onderhanden werk stijgt als de planners sneller werken'],
          answer: 'Het grootste deel van de 20 dagen is wachten, en sneller werken verkleint alleen de 8 uur',
          why: 'Van 160 uur zijn er maar 8 werk, dus een planner die 25% minder tijd nodig heeft, bespaart 2 uur. De wachttijd tussen de stappen is waar de dagen zitten.',
        },
      ],
      situation: {
        scene: 'De sponsor zegt: “Waarom hebben we vijf verschillende getallen nodig? Zeg me gewoon hoeveel dagen een aanvraag duurt.”',
        ask: 'Wat zeg je?',
        model: '“De dagen zijn de doorlooptijd, en die geef ik je. Maar op zichzelf zegt het niet waarom. Voeg ik de uren echt werk, het aantal openstaande aanvragen en hoeveel er de eerste keer door de controle komen toe, dan zie je dat de meeste dagen wachten zijn en niet werken. Dan weten we waar we moeten kijken en wat we kunnen beloven.”',
        rubric: ['Geeft de sponsor het getal waar hij om vroeg', 'Legt uit wat de andere getallen toevoegen', 'Koppelt de getallen aan waar je kijkt en wat je belooft'],
        pushback: {
          lines: ['“Vijf getallen is veel om aan de directie uit te leggen.”', '“Planners zeggen dat ze druk zijn, dus jouw wachten klopt niet.”'],
          model: '“Dan laten we er twee op de voorpagina zien: doorlooptijd en het deel van de tijd waarin er gewerkt wordt. De rest gaat in de bijlage. Planners kunnen druk zijn en aanvragen kunnen toch wachten: drukke mensen werken aan andere aanvragen, en het wachtende item ligt in een stapel. Laten we samen één aanvraag bekijken.”',
          rubric: ['Biedt een korte versie voor de directie', 'Scheidt drukke mensen van wachtende items', 'Biedt aan samen één aanvraag te bekijken'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden het verschil tussen doorlooptijd en bewerkingstijd uit, en waarom het ertoe doet.',
      terms: [
        {
          term: 'Doorlooptijd',
          def: 'De verstreken tijd vanaf het moment dat een item binnenkomt tot het vertrekt, wachten inbegrepen.',
        },
        {
          term: 'Bewerkingstijd',
          def: 'De tijd dat iemand echt aan een item werkt, ook aanraaktijd genoemd.',
        },
        {
          term: 'Onderhanden werk (WIP)',
          def: 'Het aantal items dat is gestart en nog niet klaar.',
        },
        {
          term: 'Throughput',
          def: 'Het aantal items dat per periode klaar komt, zoals per week.',
        },
        {
          term: 'First pass yield',
          def: 'Het aandeel items dat een stap de eerste keer goed doorkomt, zonder herwerk of retour (FPY).',
        },
        {
          term: 'Takttijd',
          def: 'Het tempo dat de klant vraagt: beschikbare werktijd gedeeld door het aantal gevraagde items.',
        },
      ],
    },
    {
      id: 'pm.measure.little',
      gist: 'De wet van Little koppelt doorlooptijd, onderhanden werk en throughput; met procesefficiëntie en ketenrendement maak je van een kaart drie zinnen.',
      title: 'Rekenen met flow',
      pre: [
        {
          q: 'Een team verdubbelt het aantal openstaande aanvragen dat het aanneemt en rondt dezelfde 30 aanvragen per week af. Wat gebeurt er met de doorlooptijd?',
          options: ['Hij blijft gelijk, want het team werkt in hetzelfde tempo', 'Hij daalt, want het team is drukker en verspilt daardoor minder tijd aan wachten op nieuw werk', 'Hij stijgt een beetje, want er komen meer aanvragen binnen', 'Hij verdubbelt, want doorlooptijd is het onderhanden werk gedeeld door de throughput'],
          answer: 'Hij verdubbelt, want doorlooptijd is het onderhanden werk gedeeld door de throughput',
          why: 'Bij dezelfde throughput betekent een dubbele stapel dubbel zo lang wachten. Het tempo van het team is niet veranderd, dus een grotere stapel kan het niet korter maken.',
        },
      ],
      teach: ['De wet van Little, naar John Little (1961): gemiddeld is doorlooptijd = onderhanden werk ÷ throughput. Met 120 openstaande aanvragen en 30 afgerond per week is de doorlooptijd 120 ÷ 30 = 4 weken. Het geldt voor elk stabiel proces: een werkplaats, een wachtrij, een kantoor, een Kanbanbord. Het zegt dat je, om de doorlooptijd bij dezelfde throughput te verkorten, het onderhanden werk moet verlagen.', 'De voorwaarden: het proces is stabiel, je gebruikt gemiddelden over dezelfde periode, en WIP en throughput tellen dezelfde items. Het is een verband tussen gemiddelden, geen belofte voor één aanvraag: de ene kan 2 weken duren en de andere 8. Ken je twee van de drie getallen, dan kun je het derde berekenen en als controle op je data gebruiken.', 'Procesefficiëntie (PCE) is bewerkingstijd ÷ doorlooptijd. Een aanvraag met 8 uur werk in 160 uur doorlooptijd heeft een PCE van 5%. Lean-literatuur noemt 25% of meer vaak goed voor een proces, en kantoren zitten meestal veel lager; zie het als gevoel, niet als doel. Voor een sponsor: “in maar 5% van de tijd gebeurt er werk”.', 'Het ketenrendement (rolled throughput yield, RTY) is het aandeel items dat alle stappen de eerste keer goed doorkomt: vermenigvuldig de first pass yields. Stappen van 95%, 90% en 98% geven 0,95 × 0,90 × 0,98 = 0,838, dus 83,8%: zo’n 16 van de 100 items heeft ergens herwerk nodig. Het is hetzelfde idee als het %C&A van de stappen op de kaart vermenigvuldigen.', 'Wat elk de sponsor vertelt. Little: de doorlooptijd volgt uit de stapel, dus verklein de stapel, geteld vanaf het moment dat de klant gaat wachten, anders verschuif je het wachten alleen naar de deur. PCE: hoeveel van de tijd werk is. RTY: hoeveel werk dubbel wordt gedaan. Kies er een of twee voor de nulmeting, niet alle drie, en meet ze achteraf met dezelfde definitie.'],
      example: {
        kind: 'worked',
        text: 'Eén aanvraagtype bij de netbeheerder: 60 openstaande aanvragen en 20 afgerond per week. Volgens Little is de doorlooptijd 60 ÷ 20 = 3 weken, oftewel 15 werkdagen van 8 uur, 120 uur. Het werk aan één aanvraag telt op tot 6 uur, dus de PCE is 6 ÷ 120 = 5%.\n\nDrie stappen laten 95%, 90% en 98% van hun items de eerste keer door. Het RTY is 0,95 × 0,90 × 0,98 = 83,8%. Van elke 100 aanvragen gaan er zo’n 84 de eerste keer goed door en hebben er 16 ergens herwerk nodig. Drie zinnen voor de sponsor: 3 weken, 5% werk, 16% herwerk.',
      },
      said: 'Wat je hoort in projecten: “We zijn de hele dag druk, hoe kan de stapel dan het probleem zijn?”',
      recall: [
        {
          q: 'Een lijn heeft 600 kratten onderhanden werk en rondt 150 kratten per dag af. Wat is de doorlooptijd, in dagen?',
          number: 4,
          tolerance: 0.05,
          unit: 'dagen',
          why: 'Doorlooptijd = WIP ÷ throughput = 600 ÷ 150 = 4 dagen.',
          hint: 'Deel het onderhanden werk door de throughput.',
        },
        {
          q: 'Een sponsor wil een kortere doorlooptijd zonder meer mensen. Wat suggereert de wet van Little?',
          options: ['Het onderhanden werk verlagen: minder items starten tot de stapel kleiner wordt', 'Het onderhanden werk verhogen, zodat niemand op werk hoeft te wachten en de planners bezig blijven', 'De stappen 10% versnellen, want de doorlooptijd volgt de snelheid', 'Buffers tussen de stappen toevoegen, zodat wachten wordt opgevangen'],
          answer: 'Het onderhanden werk verlagen: minder items starten tot de stapel kleiner wordt',
          why: 'Bij dezelfde throughput daalt de doorlooptijd alleen als de stapel daalt. Een grotere stapel of meer buffers verlengen het wachten, en een stap die 10% sneller is verkort de bewerkingstijd maar niet de stapel.',
        },
        {
          q: 'Een aanvraag heeft 6 uur bewerkingstijd en een doorlooptijd van 15 werkdagen van 8 uur. Wat is de procesefficiëntie, in procent?',
          number: 5,
          tolerance: 0.1,
          unit: '%',
          why: '15 dagen × 8 uur = 120 uur; 6 ÷ 120 = 0,05, dus 5%.',
          hint: 'Reken de doorlooptijd eerst om naar uren en deel dan.',
        },
        {
          q: 'Vier stappen hebben een first pass yield van 98%, 95%, 90% en 99%. Welke uitspraak over het ketenrendement klopt?',
          options: ['Ongeveer 95% van de items komt door, het gemiddelde van de vier stappen', 'Ongeveer 90% van de items komt door, het rendement van de zwakste stap', 'Ongeveer 83% van de items komt alle vier de stappen de eerste keer goed door', 'Ongeveer 99% van de items komt door, want de laatste stap controleert alles'],
          answer: 'Ongeveer 83% van de items komt alle vier de stappen de eerste keer goed door',
          why: 'Je vermenigvuldigt: 0,98 × 0,95 × 0,90 × 0,99 = 0,83. Een gemiddelde of de zwakste stap verbergt dat elke stap zijn deel verliest, en een laatste controle maakt eerder herwerk niet ongedaan.',
        },
      ],
      situation: {
        scene: 'De sponsor wil de doorlooptijd van de warmtepompfamilie dit kwartaal van 4 naar 2 weken en vraagt om twee extra planners. Het team heeft 120 openstaande aanvragen en rondt er 30 per week af.',
        ask: 'Wat zeg je?',
        model: '“Volgens Little is 120 ÷ 30 gelijk aan 4 weken. Voor 2 weken bij 30 per week moet de stapel naar 60 aanvragen. De stapel krimpt alleen zolang we meer afronden dan er binnenkomt, dus de extra planners kunnen tijdelijk zijn: de stapel één keer naar 60 brengen en daarna begrenzen wat we starten, zodat hij daar blijft. Laat me eerst de instroom en uitstroom van vorig kwartaal bekijken, dan besluiten we met die cijfers over personeel.”',
        rubric: ['Gebruikt de wet van Little met de gegeven getallen', 'Legt uit dat alleen meer afronden dan er binnenkomt de stapel verkleint', 'Bekijkt de instroom vóór een besluit over personeel'],
        pushback: {
          lines: ['“Als we begrenzen wat we starten, gaan de klanten die buiten wachten klagen.”', '“Een wet uit 1961? Wij zijn een kantoor, geen fabriek.”'],
          model: '“Alleen begrenzen zou hun wachten naar de deur verschuiven, daarom brengen we de stapel eerst omlaag; daarna voorkomt de grens dat hij weer groeit. De wet van Little is rekenwerk over elke wachtrij, kantoren inbegrepen: doorlooptijd is de stapel gedeeld door wat we afronden. We kunnen het nu op de cijfers van vorig kwartaal controleren.”',
          rubric: ['Erkent dat alleen begrenzen het wachten verschuift', 'Legt uit dat de wet voor elke stabiele wachtrij geldt', 'Biedt aan het op echte cijfers te controleren'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat de wet van Little zegt en wat dat betekent voor het verkorten van de doorlooptijd.',
      terms: [
        {
          term: 'Wet van Little',
          def: 'Gemiddeld is de doorlooptijd gelijk aan onderhanden werk gedeeld door throughput, voor een stabiel proces.',
        },
        {
          term: 'Procesefficiëntie',
          def: 'Bewerkingstijd gedeeld door doorlooptijd: het aandeel van de tijd waarin echt gewerkt wordt (PCE).',
        },
        {
          term: 'Ketenrendement',
          def: 'Het product van de first pass yields van alle stappen: het aandeel items dat de eerste keer goed doorkomt (RTY).',
        },
      ],
    },
    {
      id: 'pm.measure.metrics',
      gist: 'Kies één hoofdmaat gekoppeld aan de klanteis, voeg tegenmaten toe en rapporteer naast het gemiddelde een percentiel.',
      title: 'De hoofdmaat en de tegenmaten',
      pre: [
        {
          q: 'Het projectdoel is een kortere doorlooptijd van offertes. Het team vervangt de volledige controle door een snelle, en de doorlooptijd verbetert. Wat wil je naast de hoofdmaat hebben?',
          options: ['Een tweede hoofdmaat, zoals het aantal ontvangen aanvragen', 'Een tegenmaat, zoals het aandeel offertes dat na verzending is herzien', 'Een grotere steekproef, omdat de doorlooptijd te gemakkelijk verbeterde', 'Een doel per stap, zodat de stappen verbeteren'],
          answer: 'Een tegenmaat, zoals het aandeel offertes dat na verzending is herzien',
          why: 'Een tegenmaat bewaakt wat slechter kan worden door de verandering. Een tweede hoofdmaat verwatert het doel, een grotere steekproef laat geen kwaliteit zien, en doelen per stap laten elke stap voor zichzelf optimaliseren.',
        },
      ],
      teach: ['Eén hoofdmaat. Die komt uit wat de klant vraagt, de eis die kritisch voor kwaliteit (CTQ) is, uit Define, en het is het ene getal waarop het project wordt beoordeeld: bijvoorbeeld het aandeel offertes dat binnen 10 werkdagen is verstuurd. Weersta vijf hoofdmaten; een project dat alles verbetert bewijst niets.', 'Voeg tegenmaten toe. Langley en collega’s en Provost en Murray onderscheiden drie soorten: de uitkomstmaat is wat de klant voelt, zoals het aandeel offertes dat binnen 10 werkdagen is verstuurd. Een procesmaat laat zien of de stappen lopen zoals gepland, bijvoorbeeld % compleet en juist bij de controle. Een tegenmaat is wat slechter kan worden door de verandering, zoals het aandeel offertes dat na verzending is herzien. Kies er een of twee en geef ze een nulmeting in hetzelfde plan.', 'Gemiddelde of percentiel? Een klant voelt de langzame staart: een klant die 23 dagen wacht heeft niets aan een gemiddelde van 9. Rapporteer het 85e percentiel naast het gemiddelde, de waarde die 85% van de items niet overschrijdt. Met 20 offertes gesorteerd van laag naar hoog is het 85e percentiel de 17e waarde (0,85 × 20 = 17, de nearest-rank-methode).', 'Uitzonderingen. Rapporteert de klant al een maat op een andere manier, zoals een gemiddelde per maand, vervang die dan niet stilletjes. Toon beide voor de nulmetingsperiode en spreek vóór de fasepoort af op welke het project wordt beoordeeld. De maat aan het eind veranderen is de snelste manier om een resultaat kwijt te raken.'],
      pictures: [
        {
          id: 'pm.measure.metrics.set',
          after: 1,
          alt: 'Tabel met drie soorten maat en een voorbeeld van elk: uitkomst, proces en tegenmaat, voor het offerteproject.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'De doorlooptijden van 20 offertes in de nulmeting, in werkdagen en gesorteerd: 3, 4, 4, 5, 5, 6, 6, 6, 7, 7, 8, 8, 9, 9, 10, 11, 14, 17, 19, 23. Het gemiddelde is 9,05 en de mediaan 7,5. De belofte in de offertebrief is 10 werkdagen. De sponsor wil rapporteren: “Gemiddeld 9 dagen, dus we zitten binnen de belofte.”',
        ask: 'Wat rapporteer je als nulmeting, en welke tegenmaat voeg je toe?',
        reveal: 'Het gemiddelde verbergt de staart. Binnen de belofte: 15 van de 20 offertes zitten op 10 dagen of minder, dus 75%. Het 85e percentiel is de 17e waarde, 14 dagen. Rapporteer het aandeel binnen 10 dagen als hoofdmaat (75%), met het gemiddelde van 9 en het 85e percentiel van 14 ernaast.\n\nVoeg een tegenmaat toe: het aandeel offertes dat na verzending is herzien, en de overuren van de planners. Spreek beide af met de sponsor vóór de fasepoort, zodat een snellere offerte niet met meer herzieningen kan worden gekocht.',
      },
      said: 'Wat je hoort in projecten: “Het gemiddelde is negen dagen. Dat is binnen de belofte, dus wat is het probleem?”',
      recall: [
        {
          q: 'Je kiest de hoofdmaat voor het offerteproject. De klanteis is “een offerte binnen 10 werkdagen”. Welke maat past het best?',
          options: ['De gemiddelde doorlooptijd van de offertes', 'Het aantal offertes dat per week wordt verstuurd', 'De gemiddelde bewerkingstijd van de planners per offerte', 'Het aandeel offertes dat binnen 10 werkdagen is verstuurd'],
          answer: 'Het aandeel offertes dat binnen 10 werkdagen is verstuurd',
          why: 'De hoofdmaat volgt de klanteis, en dat is een grens. Een gemiddelde verbergt de late, volume zegt niets over het wachten, en bewerkingstijd is alleen het werk, niet de wachttijd die de klant voelt.',
        },
        {
          q: 'Een nulmeting heeft 40 doorlooptijden, gesorteerd van laag naar hoog. Volgens de nearest-rank-methode is het 85e percentiel de waarde op welke positie?',
          number: 34,
          tolerance: 0.1,
          unit: 'positie',
          why: '0,85 × 40 = 34, dus de 34e waarde als je van laag naar hoog sorteert.',
          hint: 'Vermenigvuldig 0,85 met het aantal waarden.',
        },
        {
          q: 'Welke van deze is een tegenmaat voor een project dat de doorlooptijd van offertes verkort?',
          options: ['Het aandeel offertes dat binnen 10 werkdagen is verstuurd', 'Het aandeel offertes dat na verzending is herzien', 'Het % compleet en juist bij de volledigheidscontrole', 'Het aantal offertes dat per week wordt verstuurd'],
          answer: 'Het aandeel offertes dat na verzending is herzien',
          why: 'Een tegenmaat bewaakt wat slechter kan worden door de verandering: kwaliteit die met snelheid wordt gekocht. Het aandeel binnen 10 dagen is de primaire uitkomstmaat, het %C&A is een procesmaat en het aantal verstuurde offertes per week is volume.',
        },
        {
          q: 'De klant rapporteert al “gemiddelde offertetijd per maand” aan zijn toezichthouder. Jouw hoofdmaat is het aandeel binnen 10 dagen. Wat is de beste manier om daarmee om te gaan?',
          kind: 'best',
          options: ['Het gemiddelde van de toezichthouder als hoofdmaat gebruiken, zodat het resultaat past bij wat de klant rapporteert', 'Slechts je eigen maat rapporteren, want het gemiddelde verbergt de late offertes', 'Beide tonen voor de nulmetingsperiode en met de sponsor afspreken op welke het project wordt beoordeeld vóór de fasepoort', 'Het aandeel binnen 10 dagen laten vallen, want twee maten verwarren de directie'],
          answer: 'Beide tonen voor de nulmetingsperiode en met de sponsor afspreken op welke het project wordt beoordeeld vóór de fasepoort',
          close: 'Het gemiddelde van de toezichthouder als hoofdmaat gebruiken, zodat het resultaat past bij wat de klant rapporteert',
          why: 'Beide tonen met een afgesproken keuze voorkomt een geschil aan het eind. Het gemiddelde van de toezichthouder ligt dichtbij en wint als de sponsor bevestigt dat het de contractuele maat is die niet te veranderen is.',
        },
      ],
      situation: {
        scene: 'Bij de fasepoort wil de sponsor rapporteren “gemiddeld 9 dagen, binnen de belofte van 10”. Je weet dat 5 van de 20 offertes in de nulmeting langer dan 10 dagen duurden.',
        ask: 'Wat zeg je?',
        model: '“Het gemiddelde is 9, dat klopt. Maar een kwart van de offertes, 5 van de 20, duurde langer dan de 10 die we beloven, en 4 van de 20 duurden 14 dagen of meer. Rapporteren we het aandeel binnen 10 dagen, 75%, samen met het gemiddelde, dan kan niemand later verrast worden. Ik zou ook herzieningen volgen, zodat sneller niet slordiger wordt.”',
        rubric: ['Bevestigt dat het gemiddelde klopt', 'Toont de staart met getallen', 'Stelt de hoofdmaat met een tegenmaat voor'],
        pushback: {
          lines: ['“Een 75% ziet er slechter uit dan een gemiddelde van negen dagen. De directie houdt van het gemiddelde.”', '“Elke extra maat is meer werk voor de planners.”'],
          model: '“Het ziet er vandaag slechter uit en aan het eind beter, want 75% kan stijgen naar 95%, en de directie ziet echte vooruitgang. Voor de directie blijft het gemiddelde op de pagina. Voor de planners: het aandeel binnen 10 dagen komt uit de doorlooptijden die we al verzamelen, en herzieningen staan al in het offertesysteem, dus er is geen extra werk voor hen.”',
          rubric: ['Presenteert het lagere getal als de betere startlijn', 'Houdt het gemiddelde voor de directie', 'Laat zien dat de extra maten geen extra werk kosten'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom een project één hoofdmaat, een tegenmaat en een percentiel nodig heeft.',
      terms: [
        {
          term: 'Hoofdmaat',
          def: 'De ene maat waarop het project wordt beoordeeld, gekoppeld aan de klanteis.',
        },
        {
          term: 'Kritisch voor kwaliteit (CTQ)',
          def: 'Een meetbare eis van de klant, waaruit de hoofdmaat volgt.',
        },
        {
          term: 'Tegenmaat',
          def: 'Een maat voor wat slechter kan worden door de verandering, bewaakt naast de hoofdmaat.',
        },
        {
          term: 'Percentiel',
          def: 'De waarde die een bepaald aandeel van de items niet overschrijdt, zoals het 85e percentiel van de doorlooptijd.',
        },
      ],
    },
    {
      id: 'pm.measure.money',
      gist: 'Spreek met de controller aan het begin af hoe een flowwinst geld wordt en wat de klantbelofte is, voordat de nulmeting wordt bevroren.',
      title: 'Van flow naar geld en klantbelofte',
      pre: [
        {
          q: 'Een project verkort de doorlooptijd van een inpaklijn van 4 naar 2,5 dagen. Wie spreekt vóór het bevriezen van de nulmeting met de sponsor af hoe die winst geld wordt?',
          options: ['De controller van de klant, samen met de sponsor', 'Het projectteam, want die kent de inpaklijn het best', 'De lijnmanager, die de voorraad beheert', 'De sponsor zelf, want die beheert het budget'],
          answer: 'De controller van de klant, samen met de sponsor',
          why: 'De controller beheert de cijfers en tekent voor wat als besparing telt. Het team en de lijnmanager kennen het proces maar zijn niet neutraal over de waarde, en een sponsor alleen nodigt uit tot een geschil aan het eind.',
        },
      ],
      teach: ['Een flowwinst is niet vanzelf geld. Een senior spreekt aan het begin met de controller af hoe het geld wordt en welke getallen tellen. Anders is de eindclaim een discussie over definities. De gebruikelijke routes: werkkapitaal dat uit voorraad vrijkomt, capaciteit voor extra output, minder overuren of tijdelijk personeel, en een klantbelofte die je kunt waarmaken.', 'Onderhanden werk legt geld vast. Bij constante throughput zegt de wet van Little dat een kortere doorlooptijd het onderhanden werk met hetzelfde aandeel verkleint, en de voorraad die je niet meer houdt is eenmalig vrijgekomen geld. Het is een eenmalige vrijval plus de jaarlijkse kapitaalkosten daarover; het is geen jaarlijkse besparing. Tel de twee apart, zoals de module Afsluiten doet voor claims.', 'Capaciteit en overuren: een kortere doorlooptijd bij dezelfde vraag betekent vaak minder achter dingen aan zitten, minder statusvragen en minder herwerk. Die uren zijn alleen geld als overwerk of inhuur verandert, of als extra output verkocht kan worden. Spreek vooraf af welke van deze effecten de klant als besparing accepteert, en wie de waarde van een uur tekent.', 'De klantbelofte: een doorlooptijd die je kunt waarmaken, getoond door het 85e percentiel, is meer waard dan een sneller gemiddelde. Spreek af wat de belofte is, bijvoorbeeld 95% binnen 10 dagen, en wat een misser kost. Check ook dat jouw maat niet botst met de eigen KPI van een afdeling: een planningsteam dat op bezetting wordt beoordeeld, verzet zich tegen een plan dat de stapel verlaagt door mensen stil te laten staan. De module Als je vastzit heeft een les over territoriumstrijd.', 'Vragen aan finance en sponsor: “Welke van deze effecten accepteer je als besparing?”, “Tegen welk tarief waardeer je vastgelegd kapitaal?”, “Wie tekent de waarde van de voorraad?” en “Welke KPI van welke afdeling kan dit getal schaden?” Schrijf de antwoorden op de pagina voor de fasepoort naast de nulmeting, getekend door de controller.'],
      example: {
        kind: 'faded',
        text: 'Een inpaklijn maakt 150 kratten per dag. Het onderhanden werk telt 600 kratten van elk 85 euro aan materiaal en tot nu toe gedaan werk, dus de doorlooptijd is 600 ÷ 150 = 4 dagen. Het project mikt op 2,5 dagen bij dezelfde output. De controller waardeert vastgelegd kapitaal op 8% per jaar. De sponsor wil rapporteren: “51.000 euro ligt vast, het project bespaart 19.125 euro per jaar.”',
        ask: 'Wat spreek je af met de controller, en hoe formuleer je de claim opnieuw?',
        reveal: 'Bij 150 kratten per dag betekent een doorlooptijd van 2,5 dagen 150 × 2,5 = 375 kratten onderhanden werk, dus 600 − 375 = 225 kratten minder, en 225 × 85 = 19.125 euro eenmalig vrijgekomen geld. Het jaarlijkse effect zijn de kosten van dat kapitaal: 19.125 × 0,08 = 1.530 euro per jaar.\n\nDe claim is twee regels: eenmalig 19.125 euro minder voorraad, en ongeveer 1.530 euro per jaar aan kapitaalkosten, niet 19.125 per jaar. Spreek deze twee regels, de waardering van 85 euro en het tarief van 8% af met de controller voordat de nulmeting wordt bevroren. Vraag de productiemanager of zijn bezettings-KPI de lagere voorraad zou straffen, en spreek zo nodig een aangepaste af.',
      },
      said: 'Wat je hoort in projecten: “Voorraad is geld. Verlaag het en het geld is van ons.”',
      recall: [
        {
          q: 'Een lijn heeft 800 stuks onderhanden werk van elk 50 euro en rondt 200 stuks per dag af. Een project verkort de doorlooptijd met 25% bij dezelfde output. Hoeveel euro komt eenmalig vrij?',
          number: 10000,
          tolerance: 100,
          unit: 'euro',
          why: 'De doorlooptijd is 800 ÷ 200 = 4 dagen; 25% minder is 3 dagen, dus het onderhanden werk is 200 × 3 = 600 stuks. 200 stuks minder × 50 = 10.000 euro.',
          hint: 'Bereken eerst het nieuwe onderhanden werk bij dezelfde output en waardeer dan de stuks die je niet meer houdt.',
        },
        {
          q: 'De sponsor meldt “bespaart 19.125 euro per jaar” omdat de voorraad met 19.125 euro daalt. Wat is de beste correctie?',
          kind: 'best',
          options: ['Slechts de jaarlijkse kapitaalkosten melden, want dat is het enige terugkerende getal', 'Een eenmalige vrijval en jaarlijkse kapitaalkosten melden als twee regels die de controller tekent', 'De volle 19.125 euro als eenmalig melden en de kapitaalkosten weglaten', 'Niets melden over voorraad tot de controller het magazijn heeft gecontroleerd en de voorraad heeft geteld'],
          answer: 'Een eenmalige vrijval en jaarlijkse kapitaalkosten melden als twee regels die de controller tekent',
          close: 'Slechts de jaarlijkse kapitaalkosten melden, want dat is het enige terugkerende getal',
          why: 'Twee regels tonen beide effecten eerlijk en de controller kan ze tekenen. Alleen de jaarlijkse kosten ligt dichtbij en wint als de directie in businesscases alleen terugkerende besparingen telt.',
        },
        {
          q: 'Een planningsteam wordt beoordeeld op bezetting, het percentage bezette uren. Jouw plan verlaagt de stapel, dus planners zullen soms stilstaan. Wat doe je voordat de nulmeting wordt bevroren?',
          options: ['De sponsor vragen de KPI van het team voor het project terzijde te schuiven en het team dat te laten accepteren', 'De KPI buiten de nulmeting laten, want het project gaat over flow', 'Een bezettingsdoel aan het plan toevoegen, zodat het team zijn score houdt', 'Met de manager van het team en de controller praten over een aangepaste KPI voor de projectperiode'],
          answer: 'Met de manager van het team en de controller praten over een aangepaste KPI voor de projectperiode',
          why: 'Een KPI die de verandering straft wordt door het team verdedigd, dus regel je het vooraf met de eigenaar en finance. Terzijde schuiven wekt verzet, negeren stelt de botsing alleen uit, en een bezettingsdoel werkt de lagere stapel tegen.',
        },
        {
          q: 'De klantbelofte is “95% binnen 10 dagen”. Je nulmeting laat een gemiddelde van 9 dagen zien en een 85e percentiel van 14 dagen. Wat vertelt dat je?',
          options: ['De belofte wordt gemist: 85% heeft tot 14 dagen nodig, dus hooguit 85% zit binnen 10', 'De belofte wordt gehaald, want het gemiddelde van 9 dagen ligt onder de grens van 10', 'Er blijft een klein gat, want 85% ligt dicht bij de beloofde 95%', 'Er valt niets te zeggen zonder het 95e percentiel van de doorlooptijden'],
          answer: 'De belofte wordt gemist: 85% heeft tot 14 dagen nodig, dus hooguit 85% zit binnen 10',
          why: 'Als 85% van de items binnen 14 dagen klaar is, is hooguit 85% binnen 10 dagen klaar. Het gemiddelde verbergt dit, en die 85% is een percentage items binnen 14 dagen, niet binnen de belofte.',
        },
      ],
      situation: {
        scene: 'De controller zegt: “Ik teken geen besparing op voorraad. Voorraad is geld, geen winst, en de vorige keer dat een project het claimde, veranderde er niets in de boeken.” Je sponsor wil het voorraadeffect in de businesscase.',
        ask: 'Wat zeg je?',
        model: '“U heeft gelijk dat een eenmalige vrijval geen jaarlijkse besparing is. Ik stel twee regels voor: een eenmalige geldvrijval van 19.125 euro die u waardeert en tekent, en de kapitaalkosten daarover, zo’n 1.530 euro per jaar tegen uw 8%. Telt u liever alleen de tweede regel, dan doen we dat, en staat de case op capaciteit en de belofte.”',
        rubric: ['Is het eens met het punt van de controller', 'Scheidt de eenmalige vrijval van het jaarlijkse effect', 'Laat de controller bepalen wat telt'],
        pushback: {
          lines: ['“Waarom zou ik iets tekenen voordat u me heeft laten zien dat de voorraad echt daalt?”', '“Kapitaalkosten van 8% is niets. De sponsor denkt dan dat het project het niet waard is.”'],
          model: '“U tekent de regel, niet het resultaat: hoe voorraad wordt gewaardeerd en tegen welk tarief. Wat er ook gebeurt, we meten het achteraf. En 1.530 euro per jaar is klein, u heeft gelijk: de case rust op het eenmalige geld en op een doorlooptijd die we kunnen blijven beloven. Dat zeg ik liever nu dan dat ik later uw vertrouwen in de claim kwijtraak.”',
          rubric: ['Scheidt de regel afspreken van het resultaat bewijzen', 'Is eerlijk dat het jaarlijkse getal klein is', 'Zet vertrouwen boven een groot getal'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit hoe een winst in doorlooptijd geld wordt, en wat je eerst met de controller afspreekt.',
      terms: [
        {
          term: 'Eenmalige vrijval',
          def: 'Geld dat eenmalig vrijkomt doordat er minder voorraad wordt gehouden, in tegenstelling tot een besparing die elk jaar terugkomt.',
        },
        {
          term: 'Kapitaalkosten',
          def: 'De jaarlijkse kosten van het geld dat in voorraad vastzit, tegen een tarief dat de controller goedkeurt.',
        },
        {
          term: 'Klantbelofte',
          def: 'De doorlooptijd waaraan je je committeert, zoals 95% binnen 10 dagen, en de prijs van een misser.',
        },
      ],
    },
    {
      id: 'pm.measure.trust',
      gist: 'Data kunnen liegen door hoe en wanneer mensen boeken; volg tien records terug naar wat echt gebeurde voordat je erop bouwt.',
      title: 'Waarom data kunnen liegen',
      pre: [
        {
          q: 'Het systeem zegt dat een offerte vrijdag om 17:00 is afgesloten. De planner zegt dat hij woensdag is vertrokken. Welke verklaring is het meest waarschijnlijk?',
          options: ['De planner herinnert zich de verkeerde dag', 'Het systeem heeft een afrondingsfout in zijn datums, waardoor vrijdag twee dagen te laat staat', 'De status wordt aan het eind van de week in één keer gezet, niet als het werk klaar is', 'De klant ontving de offerte op vrijdag'],
          answer: 'De status wordt aan het eind van de week in één keer gezet, niet als het werk klaar is',
          why: 'Een status die later geboekt wordt dan het werk is de klassieke reden dat een systeemdatum verschilt van de echte. Een afrondingsfout verschuift een datum niet twee dagen, en de ontvangst door de klant is een andere gebeurtenis.',
        },
      ],
      teach: ['In DMAIC bouwt Measure op data, dus je controleert eerst of de data de waarheid vertellen. Data worden gemaakt door mensen en systemen, en ze kunnen liegen zonder dat iemand liegt. Het systeem legt vast wat er geboekt is, wanneer het geboekt is, met de definities van die dag.', 'Typische manieren waarop data misgaan: handmatige boekingen die later of in bulk gebeuren; een status die aan het eind van de dag of week wordt gezet in plaats van als het werk klaar was; een definitie die veranderde met een nieuw systeem of een nieuwe manager; ontbrekende records, zoals werk buiten het systeem; een redencode die gekozen wordt omdat hij bovenaan de lijst staat.', 'De basiscontrole is de terugvolgcontrole: tien records terugvolgen naar wat echt gebeurde. Neem tien items uit de data, ga naar de mensen of de documenten en kijk wanneer het werk gedaan werd en waarom. Tel hoeveel records fout zijn, in welke richting en met hoeveel. Tien items kosten een middag en vertellen je meer dan een week data opschonen.', 'Wat je met de uitkomst doet. Zijn de fouten klein en willekeurig, noteer ze en ga door. Wijzen ze allemaal één kant op, zoals een sluitdatum die te laat is gezet, corrigeer dan of neem een ander veld. Zijn de data niet bruikbaar, verzamel dan nieuwe data met de hand, zoals in het dataverzamelplan. Bouw de nulmeting nooit op data die je niet gecontroleerd hebt.'],
      example: {
        kind: 'worked',
        text: 'Het planningssysteem geeft een gemiddelde doorlooptijd van 9 werkdagen voor de laatste tien offertes, een totaal van 90 dagen. Je volgt de tien terug via de mailbox. Bij drie van de tien is de offerte als “verstuurd” gemarkeerd toen hij klaar was, en hij verliet het gebouw 3, 4 en 2 dagen later, omdat hij op een handtekening wachtte.\n\nHet echte totaal is 90 + 9 = 99 dagen, een gemiddelde van 9,9 dagen. Het systeem is 0,9 dag, ongeveer 9%, te kort, en steeds in dezelfde richting. Je corrigeert met een regel, of je gebruikt de datum van de mailbox.',
      },
      said: 'Wat je hoort in projecten: “Het systeem zegt het, en het systeem liegt niet.”',
      recall: [
        {
          q: 'Je gaat de nulmeting bouwen op 18 maanden systeemdata. Wat is de eerste controle?',
          options: ['Tien records terugvolgen naar wat echt gebeurde', 'De hoogste en laagste 5% van de records weghalen', 'IT vragen hoeveel records het systeem bevat', 'Het gemiddelde vergelijken met het rapport van vorig jaar'],
          answer: 'Tien records terugvolgen naar wat echt gebeurde',
          why: 'Alleen terugvolgen naar het echte werk laat zien of de data de waarheid vertellen. De uitersten weghalen haalt echte gevallen weg, een aantal records zegt niets over juistheid en het rapport van vorig jaar kan dezelfde fout hebben.',
        },
        {
          q: 'Tien records tellen in het systeem op tot 90 dagen. Bij drie ervan zijn de echte waarden 3, 4 en 2 dagen langer. Wat is de echte gemiddelde doorlooptijd, in dagen?',
          number: 9.9,
          tolerance: 0.05,
          unit: 'dagen',
          why: 'Het echte totaal is 90 + 3 + 4 + 2 = 99 dagen, en 99 ÷ 10 = 9,9 dagen.',
          hint: 'Tel de drie verschillen bij het totaal op en deel dan door tien.',
        },
        {
          q: 'Een keuzelijst met vertragingsredenen zet “Wachten op klant” bovenaan. Van 100 vertraagde aanvragen hebben er 70 die code, maar van tien die je met de hand controleerde, veroorzaakte de klant de vertraging in drie. Wat suggereert dit?',
          options: ['De klanten zijn traag, en je tien items zijn pech', 'De 70% klopt, want tien items zijn te weinig om eraan te twijfelen bij een cijfer uit het hele systeem', 'De code wordt gekozen omdat hij bovenaan staat, dus de 70% is niet te vertrouwen', 'Het aandeel klopt ongeveer, maar de code moet in subredenen worden gesplitst'],
          answer: 'De code wordt gekozen omdat hij bovenaan staat, dus de 70% is niet te vertrouwen',
          why: 'Drie van de tien is ver van 70%, en een code die bovenaan staat is een bekende gewoonte. Tien items bewijzen een percentage niet precies, maar zijn genoeg om eraan te twijfelen. De code splitsen verandert niets aan de gewoonte om de bovenste te kiezen.',
        },
        {
          q: 'Welk patroon in de data is de sterkste aanwijzing dat een status in bulk wordt geboekt?',
          options: ['De gemiddelde doorlooptijd steeg deze maand een beetje, wat vele oorzaken in het proces kan hebben', 'Tientallen aanvragen krijgen de status “verstuurd” om 17:00 op dezelfde vrijdag', 'De meeste aanvragen worden op een werkdag verstuurd', 'De doorlooptijden lopen uiteen van twee tot twintig dagen'],
          answer: 'Tientallen aanvragen krijgen de status “verstuurd” om 17:00 op dezelfde vrijdag',
          why: 'Veel records met dezelfde datum en tijd wijzen op een bulkboeking, niet op werk dat allemaal tegelijk klaar was. De andere patronen zijn normaal voor elk proces.',
        },
      ],
      situation: {
        scene: 'Je sponsor geeft je een dashboard: “Offertes op tijd: 96%.” Je vermoedt dat de status op vrijdag in bulk wordt gezet. De analist die het maakte zegt dat het is geaudit.',
        ask: 'Wat zeg je?',
        model: '“Dat geloof ik graag, en ik wil begrijpen wat de audit dekte. Mag ik vanmiddag tien offertes van het dashboard terugvolgen naar de mailbox? Komen de datums overeen, dan gebruiken we het dashboard met meer vertrouwen. Zo niet, dan kennen we de grootte van het gat voordat we de nulmeting bouwen.”',
        rubric: ['Respecteert de audit', 'Vraagt om tien items terug te volgen', 'Legt uit wat elke uitkomst oplevert'],
        pushback: {
          lines: ['“Tien offertes is niets. Het dashboard dekt er 4.000.”', '“Als je het dashboard betwijfelt, gaat de directie aan al het andere twijfelen.”'],
          model: '“Tien is niet bedoeld om een percentage te geven, het laat zien of de datums het echte werk volgen. Doen ze dat, dan kunnen we op de 4.000 vertrouwen. En ik vind een gat liever nu, samen met jou, dan dat de directie het aan het eind van het project vindt.”',
          rubric: ['Legt uit wat tien items wel en niet kunnen laten zien', 'Koppelt de controle aan het vertrouwen in de 4.000', 'Vindt liever vroeg een gat samen met de sponsor'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit hoe je controleert of data te vertrouwen zijn voordat je er een nulmeting op bouwt.',
      terms: [
        {
          term: 'Terugvolgcontrole',
          def: 'Een steekproef van records terugvolgen naar wat echt gebeurde, om te zien of de data de waarheid vertellen.',
        },
        {
          term: 'Redencode',
          def: 'Een categorie die uit een lijst wordt gekozen om te zeggen waarom iets gebeurde, zoals een vertraging.',
        },
      ],
    },
    {
      id: 'pm.measure.agree',
      gist: 'Laat bij categorieën zoals vertragingsredenen twee of drie mensen dezelfde 20 items indelen en tel hoe vaak ze het eens zijn.',
      title: 'Zeggen twee mensen hetzelfde?',
      pre: [
        {
          q: 'Drie planners geven dezelfde 20 aanvragen een vertragingsreden. Ze zijn het eens over 12. Wat doe je?',
          options: ['De meerderheidscode per aanvraag gebruiken en doorgaan met de analyse op die codes', 'De planners die afwijken vervangen door anderen', 'Vijf codes toevoegen, zodat iedereen een passende vindt', 'De definities van de redencodes aanscherpen waar ze verschillen, en opnieuw testen'],
          answer: 'De definities van de redencodes aanscherpen waar ze verschillen, en opnieuw testen',
          why: 'Overeenstemming over 12 van de 20 is 60%, dus de codes betekenen voor verschillende mensen iets anders. Een meerderheidsstem verbergt dat, planners vervangen geeft mensen de schuld, en meer codes voegen meer overlap toe.',
        },
      ],
      teach: ['Een categorie zoals een vertragingsreden, een foutsoort of een stilstandscode is een meting door een mens. Geven twee mensen verschillende codes aan hetzelfde item, dan zeggen de data meer over de mensen dan over het proces. Controleer dit voordat je op reden analyseert.', 'De overeenstemmingscontrole: neem 20 items. Laat twee of drie mensen ze apart indelen, en een paar dagen later nog eens. Tel de overeenstemming: 17 van de 20 gelijk is 85%. Tussen mensen heet het reproduceerbaarheid, bij zichzelf herhaalbaarheid. Veel teams willen 90% of meer voordat ze categorieën vertrouwen, en onder ongeveer 80% scherpen ze eerst de definities aan; dat zijn vuistregels. Bij weinig categorieën komt een deel van de overeenstemming door toeval, en kappa corrigeert daarvoor: dat staat in Engineering.', 'Waar ze verschillen, kijk je naar de items, niet naar de mensen. Meestal overlappen twee codes, zoals “wachten op klant” en “wachten op informatie”, of betekent één woord twee dingen. Scherp de definitie aan met een voorbeeld per code en een regel voor grensgevallen, laat codes weg die niemand gebruikt en voeg “overig” toe met een notitie. Test dan opnieuw met nieuwe items.', 'Voor gemeten waarden, zoals een lengte, een tijd of een gewicht, is de controle een gauge R&R-studie: die scheidt de variatie van het meten van de variatie van het proces. Jij vraagt erom en beoordeelt de uitkomst; de berekening staat in de module Engineering over SPC. De gangbare AIAG-regel: een %GRR onder 10% is goed, 10 tot 30% kan afhankelijk van het gebruik, boven 30% is niet acceptabel.'],
      example: {
        kind: 'worked',
        text: 'Drie planners geven de vertragingsreden van dezelfde 20 aanvragen, uit vijf codes. Planners A en B zijn het eens over 17 aanvragen: 85%. A en C zijn het eens over 12 van de 20: 60%. Kijkend naar de 8 aanvragen waar A en C verschillen, zie je dat C “wachten op informatie” gebruikt waar A “wachten op klant” gebruikt.\n\nJe schrijft beide definities op met een voorbeeld. De volgende test, op 20 nieuwe aanvragen, geeft 18 van de 20 tussen A en C: 90%.',
      },
      said: 'Wat je hoort in projecten: “Onze vertragingscodes zijn prima. Iedereen weet wat ze betekenen.”',
      recall: [
        {
          q: 'Twee mensen delen 20 items in en zijn het eens over 17. Wat is de overeenstemming, in procent?',
          number: 85,
          tolerance: 0.1,
          unit: '%',
          why: '17 ÷ 20 = 0,85, dus 85%.',
          hint: 'Deel de items waarover ze het eens zijn door alle items.',
        },
        {
          q: 'Planners A en C waren het eens over 12 van de 20 items. Na het aanscherpen van de definities zijn ze het eens over 18 van de 20 nieuwe items. Hoeveel procentpunt steeg de overeenstemming?',
          number: 30,
          tolerance: 0.1,
          unit: 'procentpunt',
          why: '12 ÷ 20 = 60% en 18 ÷ 20 = 90%. De stijging is 90 − 60 = 30 procentpunt.',
          hint: 'Reken eerst beide overeenstemmingen om naar procenten.',
        },
        {
          q: 'De overeenstemming tussen twee mensen is 60%. Wat is de beste volgende stap?',
          options: ['Kijken naar de items waar ze verschilden en de definities van de codes aanscherpen', 'De code nemen die de meer ervaren persoon koos', 'De analyse toch uitvoeren, want de pareto laat de belangrijkste redenen wel zien', 'De steekproef naar 100 items verhogen, zodat het percentage preciezer wordt'],
          answer: 'Kijken naar de items waar ze verschilden en de definities van de codes aanscherpen',
          why: 'De verschillen laten zien welke codes overlappen, en scherpere definities nemen de oorzaak weg. De code van de expert nemen of een grotere steekproef verandert niet wat de codes betekenen, en een pareto op onbetrouwbare codes misleidt.',
        },
        {
          q: 'Een team wil de meting van kabellengte in millimeters controleren met een overeenstemmingscontrole op 20 kabels. Wat adviseer je?',
          options: ['Dezelfde overeenstemmingscontrole: het percentage kabels met dezelfde gemeten waarde', 'Geen controle, want gemeten waarden zijn objectief', 'Een gauge R&R, want gemeten waarden vragen een andere studie dan categorieën', 'Het gemiddelde van de drie meters nemen en dat gebruiken'],
          answer: 'Een gauge R&R, want gemeten waarden vragen een andere studie dan categorieën',
          why: 'Twee metingen van dezelfde kabel zijn zelden tot op de millimeter gelijk, dus een percentage gelijke waarden zegt weinig. Een gauge R&R scheidt de meetfout van de echte variatie. Gemeten waarden zijn niet automatisch objectief.',
        },
      ],
      situation: {
        scene: 'Een teamleider zegt: “Onze vertragingscodes zijn prima, iedereen weet wat ze betekenen.” Je ziet dat “overig” 35% van alle vertragingen in de data is.',
        ask: 'Wat zeg je?',
        model: '“Misschien heb je gelijk. Maar met een derde van de vertragingen in ‘overig’ wil ik het testen: geef me 20 vertraagde aanvragen en laat drie planners ze apart indelen. Het kost een uur, en dan zien we dat ze het eens zijn, of we ontdekken welke codes overlappen voordat we er een pareto op bouwen.”',
        rubric: ['Wuift de teamleider niet weg', 'Noemt waar de data op wijzen', 'Stelt een kleine, concrete test voor'],
        pushback: {
          lines: ['“Mijn planners voelen zich getest.”', '“We gebruiken deze codes al jaren. Waarom nu?”'],
          model: '“Het test de codes, niet de planners: als ze verschillen, zijn de definities onduidelijk, en dat is meestal zo. En we gebruiken ze nu om te beslissen waar we verbeteren. Zijn de codes fout, dan verbeteren we het verkeerde. Laat me de eerste ronde zelf doen, en zij kiezen de steekproef.”',
          rubric: ['Scheidt het testen van codes van het testen van mensen', 'Koppelt de test aan de beslissing die hij beschermt', 'Doet mee aan de eerste ronde'],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je controleert of mensen dezelfde codes gebruiken.',
      terms: [
        {
          term: 'Overeenstemmingscontrole',
          def: 'Twee of drie mensen dezelfde items laten indelen en tellen hoe vaak ze dezelfde code geven.',
        },
        {
          term: 'Gauge R&R',
          def: 'Een studie die de variatie van het meten zelf scheidt van de variatie van het proces (herhaalbaarheid en reproduceerbaarheid).',
        },
      ],
    },
    {
      id: 'pm.measure.capability',
      gist: 'Druk de nulmeting uit als hoe vaak het proces aan de klanteis voldoet, in de vorm die de sponsor begrijpt, zodra het proces stabiel is.',
      title: 'Geschiktheid als projectmaat',
      pre: [
        {
          q: 'Een run chart van doorlooptijden van offertes toont over 12 weken een duidelijke stijgende drift. Een collega wil het sigmaniveau van het proces rapporteren. Wat zeg je?',
          options: ['Rapporteren, want een sigmaniveau is voor elke dataset te berekenen', 'Eerst uitzoeken waarom het drift: een niet-stabiel proces heeft geen enkel sigmaniveau', 'Rapporteren voor alleen de laatste vier weken, want die zijn het meest recent en dus het meest relevant', 'Rapporteren na het weglaten van de eerste weken, zodat de lijn vlak lijkt'],
          answer: 'Eerst uitzoeken waarom het drift: een niet-stabiel proces heeft geen enkel sigmaniveau',
          why: 'Een geschiktheidscijfer beschrijft een stabiel proces, en drift betekent dat het niveau per week verandert. Weken kiezen om de lijn vlak te maken is cherry-picking.',
        },
      ],
      teach: ['Een nulmeting kan zeggen hoe vaak het proces aan de klanteis voldoet. Neem een eis, zoals een offerte binnen 10 werkdagen, en tel: het percentage binnen de eis en het omgekeerde, defecten per miljoen kansen (DPMO). Zijn 30 van de 40 offertes binnen, dan is dat 75%, dus 25% defecten: 250.000 per miljoen.', 'Het sigmaniveau leest hetzelfde getal af op een schaal. Met de gebruikelijke afspraak van een verschuiving van 1,5 sigma is 66.807 DPMO 3 sigma en 6.210 4 sigma; 250.000 is ongeveer 2,2 sigma. Als zin voor de sponsor: “drie van de vier offertes zijn op tijd, wat ongeveer 2,2 sigma is”.', 'Cpk leest een stabiel gemeten proces af tegen zijn grenzen: een Cpk van 1,0 betekent dat de dichtstbijzijnde grens drie standaardafwijkingen van het gemiddelde ligt, 1,33 betekent vier. Gebruik het voor gemeten waarden met een ongeveer klokvormige spreiding, zoals lengtes en gewichten, en gebruik het percentage binnen en DPMO voor getelde. De formules staan in de modules Engineering over kwaliteit en SPC.', 'Eerst stabiel, dan geschikt. Geschiktheid gaat ervan uit dat het proces stabiel is. Als de run chart drift of springt, dan beschrijft het cijfer niets. De projectleider beslist twee dingen: welke vorm de sponsor begrijpt, meestal het percentage binnen, en of de meting goed genoeg is om er überhaupt tegen te vergelijken.', 'Kleine steekproeven maken het cijfer wankel. Met 40 offertes en 75% binnen kan het echte aandeel overal tussen ongeveer 62% en 88% liggen. Zeg dat in het rapport. Een doel als 95% binnen is duidelijk; een sigmaniveau met twee decimalen suggereert een precisie die de data niet hebben.'],
      example: {
        kind: 'faded',
        text: 'De nulmeting: 40 offertes in vier weken, 30 ervan binnen 10 werkdagen verstuurd, en de run chart is stabiel. De sponsor vraagt: “Wat is ons sigmaniveau, zodat ik kan vergelijken met de fabriek?” Een collega van de fabriek zegt dat hun standaard een Cpk van 1,33 is.',
        ask: 'Hoe druk je de nulmeting uit, en wat zeg je over vergelijken?',
        reveal: 'Het percentage binnen is 30 ÷ 40 = 75%. De defecten zijn 25%, oftewel 250.000 per miljoen, wat met de afspraak van 1,5 verschuiving ongeveer 2,2 sigma is.\n\nCpk 1,33 is een schaal voor ongeveer klokvormig verdeelde gemeten waarden, en een doorlooptijd met een lange staart past slecht, dus vergelijk de twee niet. Zeg tegen de sponsor: “Drie van de vier offertes zijn op tijd, ongeveer 2,2 sigma. Met 40 offertes ligt het echte aandeel tussen ongeveer 62% en 88%. Ons doel is 95%.” Toon eerst het percentage en het sigmaniveau als vertaling.',
      },
      said: 'Wat je hoort in projecten: “In de fabriek praten we in Cpk. Wat is die van jou?”',
      recall: [
        {
          q: 'In een nulmeting duurden 8 van de 40 offertes langer dan 10 dagen. Hoeveel defecten per miljoen kansen is dat?',
          number: 200000,
          tolerance: 1000,
          unit: 'DPMO',
          why: '8 ÷ 40 = 0,20, dus 20% defecten, en dat is 200.000 per miljoen.',
          hint: 'Bereken het aandeel late offertes en reken dat om naar een miljoen.',
        },
        {
          q: 'Welke vorm van de nulmeting begrijpt de sponsor het makkelijkst, en waar kan hij het best op handelen?',
          options: ['Een Cpk van 0,4', 'Een DPMO van 250.000', 'Een sigmaniveau van 2,2 op de schaal met 1,5 verschuiving', 'Drie van de vier offertes zijn binnen 10 dagen, 75%'],
          answer: 'Drie van de vier offertes zijn binnen 10 dagen, 75%',
          why: 'Een aandeel binnen de eis is een zin waar iedereen op kan handelen. DPMO, sigma en Cpk zijn vertalingen van hetzelfde getal die eerst uitleg nodig hebben.',
        },
        {
          q: 'De run chart van de nulmeting heeft 12 weekpunten, en de laatste zes liggen allemaal onder de mediaan. Wat doe je voordat je een geschiktheid noemt?',
          options: ['Uitzoeken wat er na week 6 veranderde: het proces verschoof waarschijnlijk, dus er zijn twee nulmetingen', 'De 12 weken middelen tot één geschiktheidscijfer', 'De eerste zes weken gebruiken, want die kwamen eerst', 'De geschiktheid van de laatste zes weken noemen, want die zijn het beste en het meest recent, dus het eerlijkst voor de sponsor'],
          answer: 'Uitzoeken wat er na week 6 veranderde: het proces verschoof waarschijnlijk, dus er zijn twee nulmetingen',
          why: 'Zes punten op rij aan één kant van de mediaan is een verschuiving, wat twee niveaus betekent. Middelen beschrijft geen van beide, en de beste of eerste helft kiezen verbergt de knik.',
        },
        {
          q: 'De sponsor vraagt een sigmaniveau omdat de fabriek in sigma rapporteert. Je nulmeting is 30 van de 40 offertes binnen 10 dagen, en stabiel. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Slechts het sigmaniveau geven, want de sponsor vroeg erom en de fabriek gebruikt het', 'Slechts het percentage geven, want sigmaniveaus verwarren mensen in de directie en ook bij de sponsor', 'Ook een Cpk geven, zodat de fabriek de nulmeting kan vergelijken', 'Eerst het percentage geven, het sigmaniveau van ongeveer 2,2 toevoegen en zeggen hoe onzeker 40 offertes zijn'],
          answer: 'Eerst het percentage geven, het sigmaniveau van ongeveer 2,2 toevoegen en zeggen hoe onzeker 40 offertes zijn',
          close: 'Slechts het sigmaniveau geven, want de sponsor vroeg erom en de fabriek gebruikt het',
          why: 'Het percentage is bruikbaar en het sigmaniveau beantwoordt de vraag van de fabriek, met de onzekerheid erbij. Alleen het sigmaniveau ligt dichtbij en wint als de sponsor een vast rapportformat heeft dat alleen dat getal accepteert.',
        },
      ],
      situation: {
        scene: 'Een manager van de fabriek zegt dat je 75% binnen de belofte “geen geschiktheid is, geef me een Cpk”. De doorlooptijdgegevens zijn scheef, met een lange staart en alleen een bovengrens van 10 dagen.',
        ask: 'Wat zeg je?',
        model: '“Een Cpk gaat uit van een ongeveer klokvormige spreiding, en offertetijden hebben een lange staart, dus hij zou misleiden. Wat ik je kan geven is 75% binnen 10 dagen, ongeveer 2,2 sigma op jullie schaal. Heb je een Cpk nodig voor het rapport van de fabriek, dan bespreken we welke data hij moet beschrijven.”',
        rubric: ['Legt uit waarom Cpk hier slecht past', 'Biedt de vergelijkbare cijfers die wel passen', 'Laat ruimte om het rapport van de fabriek te bespreken'],
        pushback: {
          lines: ['“Elk proces in deze fabriek krijgt een Cpk. Waarom zou het jouwe bijzonder zijn?”', '“75% klinkt amateuristisch naast een sigmaniveau.”'],
          model: '“Het is niet bijzonder, het heeft alleen een andere vorm: wachttijd kan niet onder nul komen en heeft een staart. Het sigmaniveau van 2,2 staat in hetzelfde rapport, dus je krijgt beide. En 75% zegt de directie in één zin dat een op de vier offertes te laat is.”',
          rubric: ['Legt de vorm van doorlooptijddata uit', 'Biedt beide cijfers', 'Verdedigt de zinvorm voor de directie'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit hoe je een nulmeting uitdrukt als hoe vaak het proces aan de eis voldoet.',
      terms: [
        {
          term: 'Geschiktheid',
          def: 'Hoe goed een stabiel proces aan de klanteis voldoet, getoond als percentage binnen, DPMO, sigmaniveau of Cpk.',
        },
        {
          term: 'DPMO',
          def: 'Defecten per miljoen kansen: het aandeel items dat de eis mist, omgerekend naar een miljoen.',
        },
        {
          term: 'Sigmaniveau',
          def: 'Een schaal voor DPMO; met de gebruikelijke verschuiving van 1,5 is 66.807 DPMO 3 sigma en 6.210 4 sigma.',
        },
        {
          term: 'Cpk',
          def: 'Een geschiktheidsindex voor gemeten waarden: 1,0 betekent dat de dichtstbijzijnde grens drie standaardafwijkingen van het gemiddelde ligt, 1,33 betekent vier.',
        },
      ],
    },
    {
      id: 'pm.measure.challenge',
      gist: 'Toets de cijfers van anderen voordat je erop bouwt, weeg de kosten van een meetstudie en behandel slechte metingen als bevinding.',
      title: 'Cijfers van anderen toetsen',
      pre: [
        {
          q: 'Een leveranciersdashboard toont 98% leverbetrouwbaarheid. Je terugvolgcontrole van 20 leveringen toont 15 op tijd ten opzichte van jouw gevraagde datum. Wat doe je eerst?',
          options: ['De sponsor vertellen dat het cijfer van de leverancier onwaar is', 'Jouw 75% gebruiken, want het zijn je eigen data', 'Vragen hoe de leverancier op tijd definieert en de definities vergelijken op dezelfde 20 leveringen', 'De leverancier om een grotere steekproef leveringen vragen om het verschil tussen de twee cijfers te beslechten'],
          answer: 'Vragen hoe de leverancier op tijd definieert en de definities vergelijken op dezelfde 20 leveringen',
          why: 'Zo’n verschil komt meestal van een andere definitie, zoals de gevraagde datum tegen een herbevestigde datum. Het cijfer onwaar noemen of alleen je eigen data vertrouwen beëindigt het gesprek, en een grotere steekproef repareert geen definitie.',
        },
      ],
      teach: ['De meeste getallen in een project komen van iemand anders: een leverancier, een systeem, een dashboard. Ze zien er officieel uit en zijn vaak voor een ander doel gemaakt. Een senior accepteert ze niet en wijst ze niet af: hij toetst ze. Typische verschillen zijn een andere definitie (op tijd tegen de bevestigde of de gevraagde datum), een andere populatie (alleen afgeronde orders) of een andere periode.', 'Toets in drie stappen. Vraag de definitie en de bron schriftelijk. Volg een steekproef terug, zoals in de basisles over data: 20 items zijn vaak genoeg om een gat te zien. Vergelijk de definities op dezelfde items. Doe het in de geest van “help me begrijpen”, niet “je hebt ongelijk”: de eigenaar van het getal is vaak de bondgenoot die je nodig hebt.', 'Wanneer is een volledige meetsysteemanalyse (MSA) het waard? Weeg wat een verkeerde beslissing kost tegen de kosten van de studie. Een meetmiddelstudie kan dagen lijntijd kosten. Rust de beslissing op een klein verschil of leidt hij tot een grote investering, dan loont de studie; is het effect groot en makkelijk terug te draaien, dan niet. Schrijf de redenering op.', 'Soms is het meetsysteem de bevinding. Verschillen twee systemen 20 punten, of kan niemand definiëren wat op tijd is, dan wordt het project een datakwaliteitsproject. Dat is een fasepoortbesluit voor de sponsor: Measure voortzetten met slechtere data en bredere foutmarges, of eerst de meting repareren en de fasepoort verschuiven. Presenteer de opties met hun kosten; beslis niet alleen.', 'Houd een audit trail bij zodat de eindclaim overeind blijft: waar elk getal vandaan kwam, wie het controleerde, welke versie en wat er gecorrigeerd is. In Control zal een sceptische controller erom vragen. Een getal zonder trail is een mening.'],
      example: {
        kind: 'faded',
        text: 'Een leveranciersdashboard meldt 98% leverbetrouwbaarheid van kabelhaspels. Je volgt 20 leveringen van de laatste twee maanden terug met de ontvangstbonnen: 15 kwamen op of voor de datum die jij vroeg. Je sponsor staat op het punt “98% op tijd, geen probleem” in de businesscase te schrijven. Een verkeerde beslissing hier, zoals niet van leverancier wisselen, kost ongeveer 60.000 euro per jaar aan spoedkosten. Een gezamenlijke controle van 50 leveringen kost twee dagen van een inkoper, zo’n 800 euro.',
        ask: 'Wat doe je, en is de gezamenlijke controle het waard?',
        reveal: '15 van de 20 is 75%. Het dashboard telt waarschijnlijk tegen de datum die de leverancier na de order bevestigde, niet tegen jouw gevraagde datum: vraag om de definitie en vergelijk op dezelfde 20. Een gezamenlijke steekproef van 50 leveringen kost 800 euro tegen een beslissing van zo’n 60.000 euro per jaar, dus het loont.\n\nVertel de sponsor beide getallen, 98% en 75%, met de twee definities, en wat dat voor de businesscase betekent. Bewaar de trail: de 20 ontvangstbonnen, de export van het dashboard en de definities in de map voor de fasepoort. Verschillen de definities blijvend, spreek dan één maat af met de leverancier, want dit is een databevinding, geen ruzie.',
      },
      said: 'Wat je hoort in projecten: “Het eigen dashboard van de leverancier zegt 98%. Waarom zouden we dat niet gebruiken?”',
      recall: [
        {
          q: 'Een meetmiddel controleren kost twee dagen lijntijd, zo’n 4.000 euro. De beslissing die erop rust zou bij een fout 200.000 euro kosten, en het twijfelachtige meetmiddel kan 10% afwijken. Wat adviseer je?',
          options: ['Overslaan, want meetmiddelen worden jaarlijks gekalibreerd en zijn te vertrouwen voor een beslissing van deze omvang', 'De studie doen: de kosten zijn klein tegenover de kosten van een verkeerde beslissing met 10% twijfel', 'Een volledige studie doen op de meetmiddelen van de hele fabriek', 'Overslaan tenzij de sponsor erop staat'],
          answer: 'De studie doen: de kosten zijn klein tegenover de kosten van een verkeerde beslissing met 10% twijfel',
          why: '4.000 euro tegenover een mogelijk verlies van 200.000 euro pleit voor de studie. Kalibratie zegt dat het meetmiddel goed is afgesteld, niet dat het dit onderdeel goed meet, en een studie voor de hele fabriek gaat ver voorbij de beslissing die voorligt.',
        },
        {
          q: 'Een dashboard meldt 98% op tijd. Je terugvolgcontrole toont 15 van de 20 leveringen op tijd tegen de gevraagde datum. Hoeveel procentpunt liggen de twee cijfers uit elkaar?',
          number: 23,
          tolerance: 0.1,
          unit: 'procentpunt',
          why: '15 ÷ 20 = 75%. Het verschil is 98 − 75 = 23 procentpunt.',
          hint: 'Reken je eigen trace eerst om naar een percentage.',
        },
        {
          q: 'Twee systemen verschillen 20 punten over dezelfde maat, en niemand kan hem definiëren. De fasepoort van Measure is over twee weken. Wat is het beste voorstel aan de sponsor?',
          kind: 'best',
          options: ['Eerst de meting repareren en de fasepoort verschuiven, want een nulmeting op twijfelachtige data wordt later betwist en dan valt de claim', 'Doorgaan met het systeem dat het betere resultaat geeft, zodat het project zijn planning houdt', 'De systeemeigenaren een getal laten afspreken en dat voor de nulmeting gebruiken', 'Twee opties met kosten en datums tonen: doorgaan met brede foutmarges, of eerst de meting repareren en de fasepoort verschuiven'],
          answer: 'Twee opties met kosten en datums tonen: doorgaan met brede foutmarges, of eerst de meting repareren en de fasepoort verschuiven',
          close: 'Eerst de meting repareren en de fasepoort verschuiven, want een nulmeting op twijfelachtige data wordt later betwist en dan valt de claim',
          why: 'Een fasepoort verschuiven is het besluit van de sponsor, dus je brengt de opties en hun prijs. Eerst repareren ligt dichtbij en wint als het resultaat in geld geclaimd wordt, want een betwiste nulmeting kost dan de hele claim.',
        },
        {
          q: 'Je schreef op waar elk nulmetingsgetal vandaan kwam, wie het controleerde en wat je corrigeerde. Maanden later trekt de controller het resultaat in twijfel. Wat geeft de trail je?',
          options: ['Bewijs dat de claim klopt, waarmee de discussie met de controller is gesloten en niemand er meer aan kan twijfelen', 'Een manier om te laten zien hoe de getallen zijn gemaakt en gecorrigeerd, zodat de claim gecontroleerd kan worden', 'Een reden om correcties op de getallen te weigeren, ook eerlijke', 'De instemming van de controller vooraf, zodat niets betwist kan worden'],
          answer: 'Een manier om te laten zien hoe de getallen zijn gemaakt en gecorrigeerd, zodat de claim gecontroleerd kan worden',
          why: 'Een trail maakt het werk herhaalbaar, zodat een scepticus het kan volgen. Het bewijst niet dat de nulmeting juist is, het sluit de nulmeting niet af voor eerlijke correcties en het is geen instemming.',
        },
      ],
      situation: {
        scene: 'De sponsor zegt: “Het dashboard van de leverancier zegt 98%. Onze eigen steekproef zegt 75%. Maak er geen drukte van, gebruik gewoon het getal van de leverancier, dat is officieel.”',
        ask: 'Wat zeg je?',
        model: '“Ik wil ook geen drukte. Een verschil van 23 punten komt meestal van een andere definitie, niet doordat iemand ongelijk heeft. Laat me de leverancier vragen hoe ze op tijd tellen en het vergelijken op onze 20 leveringen. Gebruiken we 98% en is dat gemeten tegen hun bevestigde datum, dan beloven we klanten iets wat de leverancier niet levert.”',
        rubric: ['Vermijdt een confrontatie', 'Wijst de definitie aan als waarschijnlijke oorzaak', 'Noemt het risico van het getal gebruiken zoals het is'],
        pushback: {
          lines: ['“De leverancier is een strategische partner. Ik wil hun getallen niet aanvechten.”', '“Onze steekproef van 20 is te klein om mee te argumenteren.”'],
          model: '“Ik zou vragen, niet aanvechten: help me begrijpen hoe jullie tellen. En je hebt gelijk dat 20 klein is, daarom zou ik ook geen 75% claimen. Ik zou het verschil tonen en een gezamenlijke steekproef van 50 voorstellen, zodat het getal dat we gebruiken er een is die beide kanten hebben gezien.”',
          rubric: ['Formuleert het als vraag aan de leverancier', 'Erkent de beperkingen van de kleine steekproef', 'Stelt een gezamenlijke steekproef voor'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit hoe je de cijfers van een leverancier toetst voordat het project erop bouwt.',
      terms: [
        {
          term: 'Meetsysteemanalyse (MSA)',
          def: 'Een studie naar hoeveel van de variatie in de data uit het meten zelf komt, de moeite waard als een verkeerde beslissing duur is.',
        },
        {
          term: 'Audit trail',
          def: 'Een vastlegging van waar elk getal vandaan kwam, wie het controleerde, welke versie het is en wat er gecorrigeerd is.',
        },
      ],
    },
  ],
};
