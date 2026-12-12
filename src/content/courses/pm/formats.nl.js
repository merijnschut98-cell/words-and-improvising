// pm.formats (Nederlands): werkvormen en overleggen: welk overleg wanneer, een werksessie ontwerpen en leiden, ideeën en besluiten in de groep en werkvormen op de vloer.
export default {
  lessons: [
    {
      id: 'pm.formats.catalogue',
      gist: 'Elk overleg heeft een doel, deelnemers, een duur en een opbrengst; kun je de opbrengst niet noemen, schrap het overleg.',
      title: 'De overleggen van een project',
      pre: [
        {
          q: 'Een sponsor wil elke week een overleg van een uur met alle twaalf teamleden, om hen betrokken te houden. Welke vraag stel je jezelf eerst?',
          options: [
            'Welke dag het minst botst met de agenda’s van het team',
            'Of twaalf mensen een uur lang in dezelfde zaal passen',
            'Wat dit overleg oplevert dat een bericht niet geeft',
            'Wie de besluiten vastlegt en de afspraken bijhoudt',
          ],
          answer: 'Wat dit overleg oplevert dat een bericht niet geeft',
          why: 'Een overleg bestaat bij gratie van wat het oplevert. Dagen, zalen en notulen zijn praktisch, maar zonder opbrengst is een bericht goedkoper.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Overleg of werksessie',
          teach: [
            'Een project kent verschillende overlegvormen (meeting formats). Elke vorm heeft een doel, deelnemers, een duur en een opbrengst (output). Een overleg is bedoeld om te delen of te besluiten; een werksessie (workshop) is bedoeld om samen iets te maken, zoals een lijst, een kaart of een plan.\n\nHet verschil zie je aan het eind: na een overleg liggen er besluiten en afspraken, na een werksessie ligt er iets dat de groep gemaakt heeft.',
          ],
          why: [
            'Praten en besluiten verplaatst informatie tussen mensen, dus de uitkomst zit in hun hoofd en in afspraken. Samen iets maken bouwt een voorwerp, dus de uitkomst ligt er na afloop.',
          ],
          simpler: [
            'Denk aan een gezin aan tafel. Bespreken wie de boodschappen doet, is overleggen. Samen een muurschildering maken tot er een geschilderde muur staat die je kunt aanwijzen, is een werksessie.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'regular',
          title: 'De vaste overleggen',
          teach: [
            'Kick-off: het project start, 60 tot 90 minuten, met doel, rollen en eerste stappen als opbrengst. De stand-up is de dagelijkse afstemming: 15 minuten bij het bord, waar het werk zichtbaar hangt, zodat iedereen ziet wie waaraan werkt en waar iemand vastzit.',
            'Het weekoverleg duurt 30 tot 60 minuten en behandelt de voortgang en problemen van het team. De stuurgroep komt elke paar weken bij elkaar. Daar zit de sponsor, de manager die het project betaalt, en de sponsor neemt besluiten die het team zelf niet kan nemen, zoals over extra geld of een andere scope.',
          ],
          why: [
            'Hoe vaker het werk verandert, hoe vaker je moet afstemmen. Werk verschuift elke dag, dus die afstemming is kort en dagelijks. Een start gebeurt één keer, dus die mag langer duren.',
            'Het team lost kleine problemen zelf op, maar sommige besluiten zijn niet van het team: geld, scope, mensen. Die moeten naar wie erover gaat, op vaste momenten, zodat ze niet blijven liggen.',
          ],
          simpler: [
            'Denk aan een voetbalteam. Voor het seizoen spreek je af wie waar speelt en hoe je samenwerkt: dat is de start. Tijdens elke wedstrijd roep je elkaar langs de lijn kort iets toe: dat is de dagelijkse afstemming.',
            'Denk aan een ploeg die een weg herstraatt. De voorman bespreekt op vaste momenten met de ploeg wat klaar is en wat tegenzit. Wil de ploeg de hele route veranderen, dan beslist de gemeente dat, op een vast moment.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'planned',
          title: 'Laten zien en terugkijken',
          teach: [
            'Een review of demo laat het werkende resultaat zien aan de mensen die het gaan gebruiken, zodra er iets te laten zien is. Een terugblik (retrospective) kijkt niet naar het resultaat maar naar de manier van werken: wat ging goed, en wat doen we de volgende keer anders?',
            'Een sponsorgesprek (sponsor check-in) is een kort, vast gesprek tussen jou en de sponsor: 20 tot 30 minuten, om de twee tot vier weken. Je bespreekt wat goed gaat, waar het vastzit en wat je nodig hebt. Zo hoort de sponsor tegenvallers van jou, niet van iemand anders.',
          ],
          why: [
            'Gebruikers merken pas of iets in hun werk past als ze het zien of proberen. Terugkijken op de werkwijze helpt alleen als het team zelf vertelt wat er speelde.',
            'Een sponsor die regelmatig wordt bijgepraat, kent het project en kan snel helpen. Wordt hij pas na maanden verrast, dan is de tegenvaller groot en zijn de opties weg.',
          ],
          simpler: [
            'Denk aan een brouwer die vaste klanten een proefbrouwsel laat proeven voor hij het bottelt. Na afloop praat de brouwploeg over hoe de brouwdag verliep, niet over het bier.',
            'Denk aan een ouder die geregeld met de mentor van zijn kind praat. Hij hoort vroeg dat het wat minder gaat en kan nog bijsturen, in plaats van pas bij het rapport.',
          ],
          pictures: [
            {
              id: 'pm.formats.catalogue.meetings',
              alt: 'Tabel van vijf overleggen met hun duur en wat ze opleveren: kick-off, stand-up, weekoverleg, stuurgroep en sponsorgesprek.',
            },
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'workshop',
          title: 'De werksessie',
          teach: [
            'De werksessie is de vorm die het meest wordt onderschat. Ze duurt twee tot drie uur, heeft één doel en levert één zichtbare uitkomst op. Kun je de uitkomst aanwijzen, dan zie je meteen of de sessie gelukt is.',
          ],
          why: [
            'De aandacht van een groep is beperkt. Met meer doelen komt er geen enkel af. Eén doel met een zichtbare uitkomst geeft de groep iets om naartoe te werken en jou iets om achteraf aan te toetsen.',
          ],
          simpler: [
            'Denk aan vrienden die samen een puzzel leggen. Ze hebben één plaatje voor ogen en na een middag ligt het er. Beginnen ze er ook nog andere puzzels bij, dan is aan het eind geen plaatje af.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'output',
          title: 'Elk overleg een opbrengst',
          teach: [
            'Elk overleg heeft een opbrengst van een overleg (meeting output) die je kunt aanwijzen: een besluit, een lijst, een kaart of een afspraak. Kun je de opbrengst niet noemen, dan is het overleg een kandidaat om te schrappen of te vervangen door een bericht.',
          ],
          why: [
            'Een overleg kost de tijd van alle aanwezigen tegelijk. Levert het niets op wat een bericht ook geeft, dan betaal je die tijd voor niets.',
          ],
          simpler: [
            'Denk aan een abonnement waar je voor betaalt maar dat je nooit gebruikt. Zolang niemand kijkt wat het oplevert, loopt het door. Zeg je het op, dan houd je geld over zonder iets te missen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een project van zes maanden (24 weken) bij een maakbedrijf: de werkvoorbereiding van een assemblagelijn verbeteren. De overlegkalender per maand.\n\nMaand 1: kick-off in week 1 (60 minuten, opbrengst: doel, rollen, eerste stappen), werksessie over de huidige situatie in week 3 (3 uur, opbrengst: een kaart), vanaf week 1 elke week een weekoverleg van 30 minuten en om de twee weken een sponsorgesprek.\nMaand 2 en 3: eerste stuurgroep in week 8, demo van de pilot in week 10.\nMaand 4 en 5: stuurgroep in week 16, tweede demo in week 18, werksessie over de overdracht aan de beheerder in week 19.\nMaand 6: terugblik in week 23, laatste stuurgroep in week 24.\nElke regel heeft een opbrengst; het weekoverleg en het sponsorgesprek lopen door.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Zullen we gewoon even een overleg plannen?”',
      recall: [
        {
          q: 'Een collega noemt een middag met de planners “een werksessie”. Waaraan merk je dat het er echt een is?',
          options: [
            'De sponsor neemt in de zaal de besluiten over de planning',
            'De groep maakt samen iets dat na afloop zichtbaar is',
            'De middag duurt langer dan twee uur en heeft meer dan tien mensen',
            'Het team deelt de voortgang van de week met de teamleider',
          ],
          answer: 'De groep maakt samen iets dat na afloop zichtbaar is',
          why: 'Een werksessie levert iets op dat de groep zelf gemaakt heeft, zoals een lijst of een kaart. Besluiten nemen en voortgang delen is wat een overleg doet; de duur zegt niets.',
        },
        {
          q: 'Het team heeft een werkend prototype van de nieuwe planningstool. Welke overlegvorm gebruik je om het te laten zien aan de planners die ermee gaan werken?',
          options: [
            'Een kick-off met het hele team',
            'Een sponsorgesprek met de opdrachtgever',
            'Een stuurgroep met het management',
            'Een demo of review met de gebruikers',
          ],
          answer: 'Een demo of review met de gebruikers',
          why: 'Een demo of review laat het werkende resultaat zien aan wie het gaat gebruiken. Sponsorgesprek en stuurgroep zijn voor besluiten, en daar zitten de planners niet bij.',
        },
        {
          q: 'De sponsor vraagt hoeveel van zijn tijd de stuurgroep kost. Het project duurt 20 weken en heeft elke vier weken een stuurgroep van 90 minuten. Hoeveel uur stuurgroep is dat in totaal?',
          number: 7.5,
          tolerance: 0.2,
          unit: 'uur',
          hint: 'Bereken eerst hoeveel stuurgroepen er in het project passen en reken dan de duur om naar uren.',
          why: '20 / 4 = 5 stuurgroepen. 5 × 1,5 uur = 7,5 uur.',
        },
        {
          q: 'Na vier weken kun je bij het weekoverleg nog steeds geen besluit, lijst of afspraak aanwijzen die het heeft opgeleverd. Wat doe je?',
          options: [
            'Het overleg schrappen of vervangen door een schriftelijke update',
            'Het overleg inkorten van een uur naar een half uur en het blijven houden',
            'Meer mensen uitnodigen zodat het overleg belangrijker aanvoelt',
            'Het overleg laten staan omdat het al in de agenda’s van het team staat',
          ],
          answer: 'Het overleg schrappen of vervangen door een schriftelijke update',
          why: 'Zonder aanwijsbare opbrengst is het overleg een kandidaat om te schrappen of door een bericht te vervangen. Inkorten houdt de kosten in stand zonder dat er iets bij komt.',
        },
        {
          q: 'Koppel elk overleg aan waar het voor dient.',
          kind: 'match',
          pairs: [
            [
              'Kick-off',
              'Het project start, met doel, rollen en eerste stappen',
            ],
            [
              'Stand-up',
              'Dagelijks kort afstemmen bij het bord',
            ],
            [
              'Stuurgroep',
              'De sponsor neemt besluiten die het team niet kan nemen',
            ],
            [
              'Terugblik',
              'Kijken naar de manier van werken',
            ],
          ],
          why: 'Elke vorm heeft één taak: de kick-off start, de stand-up stemt dagelijks af, de stuurgroep besluit en de terugblik kijkt naar de werkwijze.',
        },
        {
          q: 'Welke kenmerken horen bij een werksessie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze draait vooral om voortgang melden aan de sponsor',
            'Ze heeft één doel',
            'Ze levert een uitkomst op die je kunt fotograferen',
            'Ze eindigt met besluiten die de sponsor namens de groep neemt',
            'Ze duurt zo’n twee tot drie uur',
          ],
          answers: [
            'Ze heeft één doel',
            'Ze levert een uitkomst op die je kunt fotograferen',
            'Ze duurt zo’n twee tot drie uur',
          ],
          why: 'Eén doel, een zichtbare uitkomst en twee tot drie uur zijn de kenmerken. Voortgang melden en besluiten door de sponsor horen bij een overleg.',
        },
      ],
      practice: [
        {
          q: 'Je team van acht wil elke ochtend vijf minuten afstemmen over wie waaraan werkt en waar iemand vastzit. Welke vorm past het best?',
          options: [
            'Een weekoverleg van een uur',
            'Een stand-up bij het bord',
            'Een stuurgroep met de sponsor',
            'Een kick-off met het hele team',
          ],
          answer: 'Een stand-up bij het bord',
          why: 'Dagelijks korte afstemming is de taak van de stand-up. Weekoverleg en stuurgroep zijn te zeldzaam en te zwaar voor dit doel.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een netbeheerder. De sponsor zegt: “Plan maar een wekelijks overleg met het hele team van twaalf mensen, anders voelen ze zich niet betrokken.”',
        ask: 'Wat stel je voor?',
        model: '“Betrokkenheid vind ik ook belangrijk. Ik stel een weekoverleg van 30 minuten voor met het kernteam, een stuurgroep elke vier weken voor u en een korte maandelijkse sessie met iedereen waarin we de resultaten laten zien. Zo hoort iedereen wat er gebeurt en blijft het overleg kort.”',
        rubric: [
          'Erkent het belang van betrokkenheid',
          'Stelt verschillende vormen voor met een eigen doel',
          'Houdt de tijdskosten voor het team beperkt',
        ],
        pushback: {
          lines: [
            '“Als ik niet elke week iedereen zie, weet ik niet hoe het gaat.”',
            '“Een maandelijkse sessie is te weinig, dan horen mensen het te laat.”',
          ],
          model: '“Ik begrijp dat u het wilt zien. U krijgt elke week een korte schriftelijke update en elke twee weken een sponsorgesprek van een half uur. Als de sessie na twee maanden te weinig blijkt, maken we haar vaker. We toetsen het na de eerste stuurgroep.”',
          rubric: [
            'Neemt de zorg om zicht serieus',
            'Biedt een alternatief met minder vergadertijd',
            'Stelt een moment voor om bij te sturen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke overleggen een project nodig heeft en wat elk oplevert.',
      terms: [
        {
          term: 'Overlegvorm',
          def: 'Een soort overleg met een eigen doel, deelnemers, duur en opbrengst.',
        },
        {
          term: 'Kick-off',
          def: 'Het overleg waarmee het project officieel start: doel, scope, rollen en eerste stappen.',
        },
        {
          term: 'Sponsorgesprek',
          def: 'Een kort, vast gesprek met de sponsor, bijvoorbeeld twintig minuten om de twee weken: wat gaat goed, waar zit het vast, wat is nodig.',
        },
        {
          term: 'Werksessie',
          def: 'Een bijeenkomst waarin een groep samen één zichtbare uitkomst maakt, zoals een lijst, een kaart of een plan.',
        },
        {
          term: 'Opbrengst van een overleg',
          def: 'Wat er na afloop ligt dat er daarvoor niet was: een besluit, een lijst, een kaart of een afspraak.',
        },
      ],
    },
    {
      id: 'pm.formats.kickoff',
      gist: 'Een kick-off van zo’n 60 minuten in vijf blokken, met een voorleesstuk vooraf, legt doel, rollen, ritme, werkafspraken en eerste acties vast.',
      title: 'Een kick-off voorbereiden en leiden',
      pre: [
        {
          q: 'Je organiseert een kick-off voor tien mensen. De agenda is 90 minuten omdat dat zo gebruikelijk is. Wat is de betere ontwerpvraag?',
          options: [
            'Hoe krijgen we de presentaties in negentig minuten zonder te schrappen',
            'Wat moet iedereen aan het eind weten en met elkaar afgesproken hebben',
            'Welke zaal is negentig minuten vrij en groot genoeg voor tien mensen',
            'Hoe houden we de deelnemers wakker tijdens een agenda van anderhalf uur',
          ],
          answer: 'Wat moet iedereen aan het eind weten en met elkaar afgesproken hebben',
          why: 'De duur volgt uit wat er aan het eind afgesproken moet zijn, niet andersom. Presentaties, zaal en energie zijn uitvoering van een agenda die nog niet is ontworpen.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Twee soorten kick-off',
          teach: [
            'Er zijn twee soorten kick-off. De stakeholderkick-off (stakeholder kick-off) is voor de sponsor en de belangrijkste belanghebbenden: mensen die het project raakt of beïnvloeden. De teamkick-off (team kick-off) is voor de mensen die het werk doen. Bij grotere projecten doe je eerst de eerste en daarna de tweede.',
          ],
          why: [
            'Stakeholders beslissen of het project doorgaat en geven steun. Het team moet nog uitzoeken hoe het gaat samenwerken. Dat zijn twee vragen met andere mensen en een andere agenda.',
          ],
          simpler: [
            'Denk aan een bruiloft. Eerst praten de families over wat er gevierd wordt en wie wat betaalt. Daarna komen de vrienden die het feest regelen bij elkaar om af te spreken wie wat doet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'agenda',
          title: 'De agenda en wie spreekt',
          teach: [
            'Een agenda van 60 minuten in vijf blokken. Waarom, door de sponsor: 10 minuten. Doel en scope, door jou: 15. Rollen: 10. Hoe werken we samen: 10. Eerste stappen: 15.\n\nElk blok beantwoordt één vraag: waarom doen we dit, wat leveren we wel en niet op (de scope), wie doet wat, hoe gaan we met elkaar om en wat gebeurt er morgen?',
            'De uitnodiging gaat naar wie moet instemmen of meedoen, niet naar iedereen die het leuk vindt. Wie spreekt, staat vooraf vast: de sponsor opent, jij leidt, de anderen reageren kort.',
          ],
          why: [
            'In een uur gaat de groep van niet weten naar weten. Elk blok bouwt voort op het vorige: waarom, wat, wie, hoe, wat nu. Mist er een, dan blijft er een gat.',
            'Elke extra deelnemer kost een uur van zijn tijd en maakt het gesprek trager. Staat vooraf vast wie spreekt, dan hoeft niemand te raden wie het woord heeft.',
          ],
          simpler: [
            'Denk aan de checklist van een piloot voor het opstijgen: waarheen de vlucht gaat, wat er aan boord is, wie wat doet en in welke volgorde. Sla je een stap over, dan loopt de vlucht niet zoals gepland.',
            'Denk aan een theatervoorstelling. De regisseur bepaalt wie wanneer op het podium staat en wie spreekt. Een toeschouwer die ook wil meespelen, maakt het alleen maar rommeliger.',
          ],
          pictures: [
            {
              id: 'pm.formats.kickoff.agenda',
              alt: 'Tabel van de kick-off van 60 minuten in vijf blokken, met de minuten per blok: waarom, doel en scope, rollen, hoe werken we samen en eerste stappen.',
            },
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'preread',
          title: 'Het voorleesstuk',
          teach: [
            'Stuur twee dagen vooraf een voorleesstuk (pre-read) van één pagina: het doel in één zin, de scope, wie er is uitgenodigd en waarom, en de agenda. Wie het leest, hoeft in de zaal niet meer te horen wat er al staat. Zo kun je blokken korter maken: het voorleesstuk vervangt de uitleg, de kick-off is voor afspraken.',
          ],
          why: [
            'Lezen gaat sneller dan luisteren, en iedereen leest in zijn eigen tempo zonder dat de groep wacht. De tijd in de zaal is dan vrij voor wat alleen samen kan: afspreken.',
          ],
          simpler: [
            'Denk aan een restaurant dat de menukaart vooraf op de website zet. Gasten komen binnen en weten al wat ze willen, zodat de avond over het eten en het gesprek gaat in plaats van over het uitleggen van gerechten.',
          ],
          ask: [
            'r0',
            'r2',
            'c0',
          ],
        },
        {
          id: 'result',
          title: 'Wat er aan het eind ligt',
          teach: [
            'Aan het eind liggen er vijf dingen vast. Een doelzin waar iedereen het mee eens is. De rollen. Het overlegritme. De werkafspraken (working agreements): een paar afspraken over samenwerken, zoals binnen een dag reageren en besluiten in één lijst zetten. De eerste drie acties, elk met een eigenaar en een datum.',
            'Stuur dit verslag binnen 24 uur naar iedereen, in dezelfde woorden als in de zaal. Het is het eerste bewijs dat de kick-off iets heeft opgeleverd, en het voorkomt dat iedereen het anders onthoudt.',
          ],
          why: [
            'Een kick-off is geslaagd als mensen de volgende dag weten wat ze moeten doen. Elk van deze vijf haalt een reden weg om te blijven wachten: wat, wie, wanneer, hoe en wat nu.',
            'Mensen vergeten snel en onthouden elk een eigen versie. Een verslag op dezelfde dag legt vast wat echt is afgesproken, voordat de versies uit elkaar lopen.',
          ],
          simpler: [
            'Denk aan een verhuisdag. Pas als iedereen weet naar welke kamer de dozen gaan, wie wat draagt en wanneer de bus terugkomt, kun je beginnen. Ontbreekt zo’n afspraak, dan staat iemand rond te kijken.',
            'Denk aan een koor na de repetitie waarin iedereen een andere datum voor het concert onthoudt. Een appje dezelfde avond met de afspraken voorkomt discussie over wat er gezegd is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een kick-off voor een project dat de werkvoorbereiding bij een netbeheerder verbetert. Tien mensen, oorspronkelijk gepland voor 90 minuten: 10 × 1,5 = 15 uur.\n\nJe ontwerpt opnieuw. Het voorleesstuk (doel, scope, wie en waarom) gaat twee dagen vooraf; daardoor vervalt het uitlegblok. Agenda van 60 minuten: waarom (sponsor) 10, doel en scope 10, rollen 10, werkafspraken 10, eerste stappen 15, afronden 5. Tien mensen × 1 uur = 10 uur: 5 uur bespaard.\n\nEinde: een doelzin, vijf rollen, wekelijks overleg op dinsdag, twee werkafspraken, drie acties met naam en datum. Dezelfde dag verstuurd.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “De kick-off was prima, maar daarna wist niemand wat er nou was afgesproken.”',
      recall: [
        {
          q: 'Je stuurt twee dagen voor de kick-off één pagina rond met het doel, de scope, wie er komt en waarom, en de agenda. Wat is daarvan het belangrijkste doel?',
          options: [
            'Deelnemers kunnen vooraf bezwaar maken tegen het doel en de scope',
            'De sponsor hoeft in de zaal niets meer over het waarom te zeggen',
            'De zaal besteedt de tijd aan afspraken in plaats van aan uitleg',
            'Het verslag van de kick-off is daardoor na afloop niet meer nodig',
          ],
          answer: 'De zaal besteedt de tijd aan afspraken in plaats van aan uitleg',
          why: 'Het voorleesstuk neemt de uitleg over, zodat de kick-off tijd heeft voor afspraken. De sponsor opent nog steeds, en het verslag met afspraken gaat binnen 24 uur de deur uit.',
        },
        {
          q: 'Het eind van je kick-off van 60 minuten komt in zicht. Welke vijf dingen moeten nu vastliggen?',
          options: [
            'Een doelzin, de rollen, het overlegritme, de werkafspraken en de eerste drie acties',
            'Het projectplan, de planning, de begroting, de risicolijst en de eerste rapportage',
            'De scope, de mijlpalen, de stuurgroepleden, de budgetverdeling en het communicatieplan',
            'Het doel, de kosten, de kwaliteitseisen, de planning en een eindrapport voor de sponsor',
          ],
          answer: 'Een doelzin, de rollen, het overlegritme, de werkafspraken en de eerste drie acties',
          why: 'Deze vijf maken van een bijeenkomst een start: iedereen kent doel, rol, ritme, regels en wat er morgen gebeurt. Plannen en begroten zijn werk voor ná de kick-off.',
        },
        {
          q: 'Door een voorleesstuk kan de kick-off voor 12 mensen van 75 naar 45 minuten. Hoeveel uur bespaar je daarmee in totaal, over alle deelnemers samen?',
          number: 6,
          tolerance: 0.2,
          unit: 'uur',
          hint: 'Bereken eerst hoeveel minuten er per persoon wegvallen en vermenigvuldig dan met het aantal mensen.',
          why: '75 − 45 = 30 minuten, dus 0,5 uur per persoon. 12 × 0,5 = 6 uur.',
        },
        {
          q: 'Je hebt een stakeholderkick-off gehouden voor de sponsor en de belangrijkste belanghebbenden. Wanneer houd je daarna ook een teamkick-off?',
          options: [
            'Als de scope bij de eerste kick-off nog niet is goedgekeurd door de belanghebbenden',
            'Als de stakeholders voor de eerste kick-off geen voorleesstuk hadden gekregen',
            'Als de sponsor bij de eerste kick-off niet kon vertellen waarom het project er is',
            'Als de mensen die het werk uitvoeren nog rollen en werkafspraken moeten maken',
          ],
          answer: 'Als de mensen die het werk uitvoeren nog rollen en werkafspraken moeten maken',
          why: 'De stakeholders besluiten over het waarom en geven steun; het team moet nog afspreken hoe het werkt. Een ontbrekend voorleesstuk of een scope die nog moet worden goedgekeurd los je bij de stakeholders op, niet met een teamkick-off.',
        },
        {
          q: 'Koppel elk blok van de kick-off aan de vraag die het beantwoordt.',
          kind: 'match',
          pairs: [
            [
              'Waarom, door de sponsor',
              'Waarom doen we dit?',
            ],
            [
              'Doel en scope, door jou',
              'Wat leveren we wel en niet op?',
            ],
            [
              'Rollen',
              'Wie doet wat?',
            ],
            [
              'Eerste stappen',
              'Wat gebeurt er morgen?',
            ],
          ],
          why: 'Elk blok heeft één vraag: de sponsor geeft het waarom, jij het doel en de scope, de rollen zeggen wie wat doet en de eerste stappen wat er morgen gebeurt.',
        },
        {
          q: 'Je rondt je kick-off af. Welke dingen leg je vast en stuur je binnen 24 uur rond? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De doelzin',
            'De volledige begroting van het project',
            'De werkafspraken',
            'De eerste drie acties met eigenaar en datum',
            'Het overlegritme',
          ],
          answers: [
            'De doelzin',
            'De werkafspraken',
            'De eerste drie acties met eigenaar en datum',
            'Het overlegritme',
          ],
          why: 'De doelzin, de rollen, het ritme, de werkafspraken en de eerste acties liggen vast. Een volledige begroting hoort niet bij een kick-off van een uur.',
        },
      ],
      practice: [
        {
          q: 'Je wilt dat iedereen in de kick-off alleen nog hoeft af te spreken en niets meer hoeft te horen wat er al op papier staat. Wat doe je?',
          options: [
            'De kick-off verlengen zodat de uitleg erbij past',
            'De sponsor de uitleg laten herhalen aan het eind',
            'Het doel pas in de zaal uitschrijven',
            'Twee dagen vooraf een voorleesstuk van één pagina sturen',
          ],
          answer: 'Twee dagen vooraf een voorleesstuk van één pagina sturen',
          why: 'Een voorleesstuk neemt de uitleg over, zodat de zaal tijd heeft voor afspraken. Verlengen of herhalen kost juist meer zaaltijd.',
        },
      ],
      situation: {
        scene: 'Je bereidt een kick-off voor bij een maakbedrijf. De sponsor wil dat alle vijf afdelingshoofden elk een kwartier presenteren. Daarmee is de kick-off al 75 minuten voordat jij iets hebt gezegd.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: '“Ik snap dat u alle afdelingen wilt laten horen. Wat als elk hoofd één pagina schrijft die we vooraf rondsturen, en we in de kick-off alleen bespreken waar het elkaar raakt? Dan houden we 60 minuten voor doel, rollen en afspraken en iedereen heeft zijn zegje gedaan.”',
        rubric: [
          'Erkent de wens dat elke afdeling gehoord wordt',
          'Stelt een voorleesstuk voor in plaats van presentaties',
          'Houdt tijd voor afspraken vrij',
        ],
        pushback: {
          lines: [
            '“Een pagina lezen doet niemand. Ze moeten het horen.”',
            '“Als ik het zelf niet mag zeggen, voelt mijn afdeling zich genegeerd.”',
          ],
          model: '“Dat kan ook: elk hoofd krijgt twee minuten om het belangrijkste punt van de pagina te noemen. Dat is tien minuten in plaats van 75. Wie het wil lezen, heeft het; wie het wil horen, hoort het. U opent en zegt waarom dit voor iedereen telt.”',
          rubric: [
            'Neemt het gevoel genegeerd te worden serieus',
            'Biedt een korte spreektijd als alternatief',
            'Geeft de sponsor een zichtbare rol',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een kick-off van een uur indeelt en wat er aan het eind vastligt.',
      terms: [
        {
          term: 'Werkafspraken',
          def: 'Een paar afspraken over hoe het team samenwerkt, zoals reactietijd en waar besluiten staan.',
        },
        {
          term: 'Voorleesstuk',
          def: 'Een korte tekst die deelnemers vóór het overleg lezen, zodat de tijd in de zaal naar afspraken gaat.',
        },
        {
          term: 'Teamkick-off',
          def: 'De kick-off voor de mensen die het werk doen: rollen, werkafspraken en eerste stappen.',
        },
        {
          term: 'Stakeholderkick-off',
          def: 'De kick-off voor de sponsor en belangrijkste belanghebbenden: waarom het project er is en wat ze ervan verwachten.',
        },
      ],
    },
    {
      id: 'pm.formats.system',
      gist: 'Bouw een overlegsysteem dat besluit, afstemt en leert, met een cadans die de snelheid van het werk volgt.',
      title: 'Het overlegsysteem van één project',
      pre: [
        {
          kind: 'best',
          q: 'Een project heeft negen vaste overleggen en niemand komt meer toe aan werken. Wat is de beste eerste stap?',
          options: [
            'De overleggen een kwartier korter maken, zodat er in de week tijd vrijkomt',
            'De overleggen bundelen op twee vaste dagen, zodat de rest van de week vrij blijft',
            'Het team laten stemmen welk overleg het minst nuttig is en dat schrappen',
            'Per overleg nagaan of het een besluit, een afstemming of een les oplevert',
          ],
          answer: 'Per overleg nagaan of het een besluit, een afstemming of een les oplevert',
          close: 'De overleggen bundelen op twee vaste dagen, zodat de rest van de week vrij blijft',
          why: 'Pas als je weet wat elk overleg oplevert, zie je wat dubbel is of ontbreekt. Bundelen is een goede tweede stap, maar je bundelt dan nog overleggen waarvan je de opbrengst niet kent.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'Drie taken, geen dubbelingen',
          teach: [
            'Een project heeft een overlegsysteem: de verzameling overleggen die samen drie dingen moeten doen. Besluiten (stuurgroep, sponsorgesprek), afstemmen (stand-up, weekoverleg) en leren (demo, terugblik). Elke taak moet door minstens één overleg gedekt zijn en bij voorkeur niet door drie.',
            'Lijst per overleg op wat het oplevert. Wat dubbel is, voeg je samen. Wat ontbreekt, voeg je toe. Zo wordt het systeem kleiner of vuller, zonder dat een taak onbedekt blijft.',
          ],
          why: [
            'Een taak zonder overleg blijft liggen: niemand besluit, stemt af of leert. Een taak met te veel overleggen kost tijd zonder dat er iets bij komt. Dekking en zuinigheid trekken zo allebei aan het systeem.',
            'Alleen als je per overleg de opbrengst naast de taak legt, zie je waar twee dezelfde taak doen en waar een taak niemand heeft. Dat vind je niet door te kijken naar de agenda.',
          ],
          simpler: [
            'Denk aan een huishouden. Boodschappen doen, koken en afwassen moeten alle drie gebeuren. Als drie mensen alle drie tegelijk koken, is de keuken vol en blijft de afwas liggen.',
            'Denk aan een kast die je opruimt. Eerst haal je alles eruit en leg je het op groepen: wat is dubbel, wat is kapot, wat mis je. Pas daarna weet je wat erin hoort.',
          ],
          pictures: [
            {
              id: 'pm.formats.system.tasks',
              alt: 'Boomoverzicht van het overlegsysteem met drie taken: besluiten (stuurgroep, sponsorgesprek), afstemmen (stand-up, weekoverleg) en leren (demo, terugblik).',
            },
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'cadence',
          title: 'Het ritme van elk overleg',
          teach: [
            'De cadans (cadence) is het ritme van een overleg. Als vuistregel volgt hij de snelheid waarmee het werk verandert: dagelijks of wekelijks voor afstemming, maandelijks voor besluiten, bij mijlpalen voor leren. Een mijlpaal is een controlepunt met een datum, zoals “pilot klaar”.',
          ],
          why: [
            'Afstemming raakt snel verouderd, want het werk verschuift elke dag. Besluiten komen pas als er iets is om over te beslissen. Leren heeft een afgerond stuk werk nodig om op terug te kijken.',
          ],
          simpler: [
            'Denk aan een auto. Tanken doe je vaak, onderhoud laat je er af en toe aan doen, en pas als hij op is, vervang je hem. Elk onderdeel slijt in zijn eigen tempo en krijgt daarom zijn eigen ritme.',
          ],
          ask: [
            'r7',
          ],
        },
        {
          id: 'replace',
          title: 'Soms is een bericht genoeg',
          teach: [
            'Niet elk overleg hoeft een overleg te blijven. Een schriftelijke update (written update) van één pagina vervangt een statusrondje. Een asynchroon overleg (asynchronous update) laat mensen binnen een afgesproken termijn, bijvoorbeeld 48 uur, reageren in hun eigen tijd. Het werkt voor informatie en eenvoudige keuzes, niet voor een conflict.',
          ],
          why: [
            'Informatie hoeft niet tegelijk bij iedereen aan te komen. Een bericht kan iedereen op een eigen moment lezen. Een conflict leeft van toon en reactie, en die vang je niet op met tekst die dagen onderweg is.',
          ],
          simpler: [
            'Denk aan een bord in de gang waar je een mededeling ophangt. Iedereen leest het als hij langskomt, zonder dat het werk stopt. Een ruzie los je niet op met een briefje op een bord.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'hybrid',
          title: 'Hybride, zaal of scherm',
          teach: [
            'Eén regel voor een hybride overleg (hybrid meeting): als één persoon op afstand zit, gaat iedereen op een eigen scherm in het gesprek, ook als ze samen in een zaal zitten. Dan is niemand tweederangs, en de kamermicrofoon maakt geen onderscheid.',
            'Kies voor een overleg met een gesprek of conflict liever de zaal; voor afstemming volstaat een scherm. In de zaal zie je toon en reacties direct, en dat heb je nodig als het schuurt.',
          ],
          why: [
            'In een zaal praten mensen onderling, en wie op afstand zit hoort de helft en reageert te laat. Op een eigen scherm horen en zien alle mensen hetzelfde en krijgen ze even makkelijk het woord.',
            'Bij een conflict gaat het om wat mensen voelen, en dat zie je aan gezicht en houding. Op een scherm zie je dat deels, in de zaal helemaal. Voor het bijpraten over taken is die rijkdom niet nodig.',
          ],
          simpler: [
            'Denk aan een telefoongesprek waarbij één persoon belt en de rest samen aan tafel zit en elkaar hoort praten. Wie aan de lijn zit, mist de blikken en de gemurmelde opmerkingen. Als iedereen belt, zit niemand in het voordeel.',
            'Denk aan een lastig gesprek met een vriend: dat voer je liever aan tafel dan via berichtjes. Een afspraak voor het weekend regel je prima met een appje.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'exceptions',
          title: 'Als het niet past',
          teach: [
            'Drie uitzonderingen. De sponsor die steeds afzegt: maak er een vast kwartier en een schriftelijke update van, en leg besluiten vast in een lijst. Een klantcultuur van lange overleggen: spreek een eindtijd af en een agenda vooraf. Ploegendienst: een korte stand-up bij de overdracht tussen ploegen en een schriftelijke update, in plaats van een overleg waar de nachtploeg nooit bij kan.',
          ],
          why: [
            'Een goed systeem past zich aan wie er niet kan, niet andersom. Een sponsor met weinig tijd krijgt een korter moment, een ploeg die ’s nachts werkt krijgt iets op papier. Het doel, besluiten en afstemmen, blijft hetzelfde.',
          ],
          simpler: [
            'Denk aan een bus die niet bij iedereen langskomt. Voor wie ver weg woont, hangt een briefje met de dienstregeling op de halte. De bestemming blijft hetzelfde, alleen de manier om er te komen verschilt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een project bij een maakbedrijf heeft negen vaste overleggen:\n1. dagelijks stand-up, 15 minuten\n2. wekelijks teamoverleg, 60 minuten\n3. wekelijks planningsoverleg, 60 minuten\n4. wekelijks statusoverleg met de manager, 45 minuten\n5. wekelijks klantgesprek, 30 minuten\n6. maandelijks stuurgroep, 90 minuten\n7. maandelijks sponsorgesprek, 45 minuten\n8. om de week demo, 60 minuten\n9. om de week terugblik, 60 minuten\nEen maand telt vier weken en twintig werkdagen. Samen is dat ongeveer 24 uur overleg per maand.',
            ask: 'Welke voeg je samen, welke vervang je door een schriftelijke update en welke houd je? Controleer dat besluiten, afstemmen en leren gedekt blijven.',
            reveal: 'Teamoverleg en planningsoverleg worden één wekelijks overleg van 60 minuten. Het statusoverleg met de manager wordt een schriftelijke update uit hetzelfde bord. Het klantgesprek en de demo wisselen elkaar af in plaats van beide te lopen. De terugblik wordt maandelijks. De stand-up, het sponsorgesprek en de stuurgroep blijven.\n\nBesluiten: stuurgroep en sponsorgesprek. Afstemmen: stand-up en wekelijks overleg plus de update. Leren: demo en terugblik. Alles is nog gedekt. Het totaal gaat van ongeveer 24 naar ongeveer 15 uur per maand.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik zit de hele dag in overleg en kom niet toe aan mijn werk.”',
      recall: [
        {
          q: 'Je controleert het overlegsysteem van een project: stuurgroep, sponsorgesprekken, stand-up en weekoverleg, maar geen demo of terugblik. Welke taak is niet gedekt?',
          options: [
            'Besluiten: nergens kiest de sponsor tussen opties',
            'Leren: niets kijkt terug op het resultaat of op de werkwijze',
            'Afstemmen: niemand stemt het dagelijkse werk onderling af',
            'Rapporteren: er gaat geen voortgang naar de sponsor',
          ],
          answer: 'Leren: niets kijkt terug op het resultaat of op de werkwijze',
          why: 'Besluiten loopt via stuurgroep en sponsorgesprek, afstemmen via stand-up en weekoverleg. Leren (demo, terugblik) ontbreekt. Rapporteren is geen van de drie taken.',
        },
        {
          q: 'In een hybride weekoverleg zitten vijf mensen samen in de zaal en één collega is aangesloten op afstand. Wat is de regel uit deze les?',
          options: [
            'Wie op afstand zit, krijgt als eerste het woord bij het openen van een agendapunt',
            'De zaal gebruikt één camera en één microfoon, zodat de collega het gesprek volgt',
            'Ook de mensen in de zaal sluiten aan op een eigen scherm in het gesprek',
            'De collega op afstand krijgt achteraf de besluiten en kan dan reageren',
          ],
          answer: 'Ook de mensen in de zaal sluiten aan op een eigen scherm in het gesprek',
          why: 'Als één persoon op afstand zit, doet iedereen op een eigen scherm mee. Dan is niemand tweederangs; een kamermicrofoon maakt dat verschil niet weg.',
        },
        {
          q: 'Je voegt het teamoverleg van 60 minuten en het planningsoverleg van 45 minuten samen tot één wekelijks overleg van 60 minuten. Hoeveel uur bespaar je daarmee in vier weken?',
          number: 3,
          tolerance: 0.1,
          unit: 'uur',
          hint: 'Tel eerst de minuten per week voor en na het samenvoegen op en reken het verschil om naar uren.',
          why: 'Per week 105 − 60 = 45 minuten. In vier weken 4 × 45 = 180 minuten = 3 uur.',
        },
        {
          kind: 'best',
          q: 'Twee teamleiders zijn het oneens over wie de overdracht tussen ploegen betaalt en het gesprek wordt scherp. Welke vorm is de beste om dit op te lossen?',
          options: [
            'Een overleg in de zaal, waar je toon en reacties direct ziet',
            'Asynchroon overleg: een ronde via berichten met 48 uur reactietijd',
            'Een schriftelijke update aan beiden met jouw oordeel erin',
            'Een hybride overleg waarin iedereen thuis op een eigen scherm zit',
          ],
          answer: 'Een overleg in de zaal, waar je toon en reacties direct ziet',
          close: 'Een hybride overleg waarin iedereen thuis op een eigen scherm zit',
          why: 'Bij een conflict kies je liever de zaal: je ziet toon en reactie. Een scherm volstaat voor afstemming en asynchroon werkt voor informatie en eenvoudige keuzes, niet voor een conflict.',
        },
        {
          q: 'Koppel elk overleg aan wat het in het systeem doet.',
          kind: 'match',
          pairs: [
            [
              'Stuurgroep',
              'Besluiten die het team niet zelf kan nemen',
            ],
            [
              'Stand-up',
              'Dagelijks afstemmen',
            ],
            [
              'Demo',
              'Leren van het resultaat',
            ],
            [
              'Sponsorgesprek',
              'Kort bijpraten en vroeg tegenvallers melden',
            ],
          ],
          why: 'De stuurgroep besluit, de stand-up stemt dagelijks af, de demo leert van het resultaat en het sponsorgesprek houdt de sponsor bij.',
        },
        {
          q: 'Voor welke berichten past een asynchroon overleg met 48 uur reactietijd? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Informatie delen die niet urgent is',
            'Een scherp conflict tussen twee teamleiders',
            'Een gesprek waarin toon en reactie ertoe doen',
            'Een eenvoudige keuze tussen twee opties',
          ],
          answers: [
            'Informatie delen die niet urgent is',
            'Een eenvoudige keuze tussen twee opties',
          ],
          why: 'Informatie en eenvoudige keuzes kun je in eigen tijd lezen en beantwoorden. Een conflict vraagt om toon en directe reactie, en die mis je in tekst.',
        },
        {
          q: 'De sponsor van je project zegt steeds af voor de stuurgroep. Wat is volgens de les de beste aanpak?',
          options: [
            'Een vast kwartier plus een schriftelijke update, en besluiten vastleggen in een lijst',
            'De stuurgroep afschaffen, want hij komt toch niet',
            'De stuurgroep verplaatsen tot hij weer tijd heeft',
            'Een plaatsvervanger laten besluiten zonder de sponsor',
          ],
          answer: 'Een vast kwartier plus een schriftelijke update, en besluiten vastleggen in een lijst',
          why: 'Een korter vast moment met een update past bij zijn agenda en houdt besluiten vast. Afschaffen of uitstellen laat besluiten liggen, en een plaatsvervanger mist het mandaat.',
        },
        {
          q: 'Een projectteam schakelt elke dag tussen taken, maar stemt alleen maandelijks af. Wat is het probleem volgens de vuistregel voor de cadans?',
          options: [
            'Besluiten horen dagelijks, dus de stuurgroep moet vaker',
            'Leren hoort maandelijks, dus de demo ontbreekt',
            'Afstemming kan niet vaker dan maandelijks zonder tijdverlies',
            'Afstemming veroudert snel en past bij een dagelijks of wekelijks ritme',
          ],
          answer: 'Afstemming veroudert snel en past bij een dagelijks of wekelijks ritme',
          why: 'Het werk verschuift elke dag, dus een maandelijkse afstemming loopt altijd achter. Besluiten en leren hebben een eigen, langzamer ritme.',
        },
      ],
      practice: [
        {
          q: 'Een nachtploeg kan nooit bij het weekoverleg van de dagploeg zijn. Wat past het best?',
          options: [
            'Een korte stand-up bij de overdracht en een schriftelijke update',
            'Het weekoverleg naar de nacht verplaatsen voor iedereen',
            'De nachtploeg uitsluiten van het systeem',
            'Besluiten pas na afloop aan de nachtploeg melden',
          ],
          answer: 'Een korte stand-up bij de overdracht en een schriftelijke update',
          why: 'Het systeem past zich aan wie er niet kan: een korte afstemming bij de overdracht en iets op papier. De rest sluit de nachtploeg uit of belast de dagploeg.',
        },
      ],
      situation: {
        scene: 'De sponsor van je project annuleert voor de derde keer in een maand de stuurgroep. Er liggen twee besluiten klaar die het team niet zelf kan nemen.',
        ask: 'Wat stel je voor?',
        model: '“Ik weet dat uw agenda vol zit. Wat als de stuurgroep voortaan 30 minuten duurt, met het besluitstuk twee dagen vooraf, en we een besluit dat u niet in de zaal wilt nemen schriftelijk kunnen afdoen? Dan staat de lijst van besluiten altijd bij u en blijft het project in beweging.”',
        rubric: [
          'Erkent de volle agenda van de sponsor',
          'Stelt een lichtere vorm voor met een schriftelijk alternatief',
          'Koppelt het aan de besluiten die wachten',
        ],
        pushback: {
          lines: [
            '“Ik heb jullie vertrouwen, besluiten kunnen gewoon zonder mij.”',
            '“Stuur me maar een mail, ik zie wel.”',
          ],
          model: '“Dank voor het vertrouwen. Bij deze twee besluiten gaat het om budget en om een afspraak met de klant; dat kan ik niet zelf beslissen en ik wil niet dat u het later anders had gewild. Een mail met de twee opties en mijn advies kost u vijf minuten. Wilt u uiterlijk vrijdag antwoorden?”',
          rubric: [
            'Dankt voor het vertrouwen en blijft rustig',
            'Legt uit waarom deze besluiten niet bij het team liggen',
            'Vraagt om een concreet antwoord met een datum',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de overleggen van één project snoeit zonder de besluiten, afstemming en lessen te verliezen.',
      terms: [
        {
          term: 'Cadans',
          def: 'Het ritme waarin een overleg terugkomt, passend bij hoe snel het werk verandert.',
        },
        {
          term: 'Schriftelijke update',
          def: 'Een korte tekst op een vast moment die een overleg vervangt als niemand hoeft te praten.',
        },
        {
          term: 'Asynchroon overleg',
          def: 'Overleg waarin mensen binnen een afgesproken termijn in hun eigen tijd reageren.',
        },
        {
          term: 'Hybride overleg',
          def: 'Een overleg waarin sommigen samen in een zaal zitten en anderen op afstand meedoen.',
        },
      ],
    },
    {
      id: 'pm.formats.governance',
      gist: 'De uitnodigingslijst is een machtsbesluit, besluiten bereid je vooraf voor, en elk overleg dat je toevoegt kost schaarse tijd; draag het voorzitterschap over.',
      title: 'Het overleg als governance',
      pre: [
        {
          kind: 'best',
          q: 'Een besluit over een nieuwe lijnindeling staat donderdag op de stuurgroep, en twee leden hebben er groot belang bij. Wat is de beste manier om hen het voorstel te laten zien?',
          options: [
            'In de stuurgroep zelf, zodat de bespreking vers en open begint',
            'Via de sponsor, die het voorstel namens jou bij beide leden toelicht',
            'Een paar dagen eerder, één-op-één, en open zeggen dat je dit doet',
            'In het stuurgroepstuk dat twee dagen vooraf naar de leden gaat',
          ],
          answer: 'Een paar dagen eerder, één-op-één, en open zeggen dat je dit doet',
          close: 'In het stuurgroepstuk dat twee dagen vooraf naar de leden gaat',
          why: 'Bezwaren hoor je liever vooraf en rustig. Het stuk aan alle leden is goed en genoeg als niemand groot belang heeft, maar het geeft geen gesprek; de sponsor als tussenpersoon haalt je zelf uit het gesprek met mensen die er belang bij hebben.',
        },
      ],
      parts: [
        {
          id: 'invite',
          title: 'De uitnodigingslijst is macht',
          teach: [
            'Wie er in de zaal zit, bepaalt het besluit. Een uitnodigingslijst is een machtsbesluit: wie erbij zit telt, wie er niet bij zit kan het later blokkeren. Vraag bij elk overleg: wie moet erbij zitten, wie zit er nu, en wie had er moeten zitten?\n\nZo’n overleg is dan governance: de afspraak wie wat besluit en hoe dat wordt afgedaan.',
          ],
          why: [
            'Wie bij een besluit niet gehoord is, voelt zich er niet aan gebonden. Hij kan het later heropenen, ook als het formeel klopte. Wie erbij zat, heeft het meegemaakt en staat er dus achter.',
          ],
          simpler: [
            'Denk aan een buurt die vergadert over een nieuwe speeltuin zonder de bewoners die er naast wonen. Zij tekenen later bezwaar aan, ook als het plan netjes is goedgekeurd.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'prewire',
          title: 'Besluiten vooraf voorbereiden',
          teach: [
            'Besluiten bereid je vooraf voor, ze vallen niet in de zaal. Dat heet voorsorteren (pre-wiring): je loopt voor het overleg langs de sleutelfiguren, laat ze je voorstel zien en hoort hun bezwaren. Zo zit je voorstel al aangepast in de zaal en verrast niemand iemand.',
            'Voorsorteren kost tijd en kan eruitzien als achterkamertjespolitiek. Doe het open: zeg dat je met sleutelfiguren apart spreekt en waarom. Verrassingen in de zaal kosten vertrouwen. Een besluit dat de zaal verrast, wordt vaak later heropend.',
          ],
          why: [
            'Bezwaren komen minder hard aan als iemand ze onder vier ogen kan uiten. Iemand die zich in de zaal publiekelijk moet verdedigen, houdt vast aan zijn eerste standpunt.',
            'Mensen die iets verborgen vermoeden, gaan zoeken naar de reden en vertrouwen het resultaat minder. Zeg je het zelf, dan valt er niets te ontdekken.',
          ],
          simpler: [
            'Denk aan een burgemeester die een plan eerst met de fractievoorzitters bespreekt, voordat de raad vergadert. Zo hoort niemand het voor het eerst tijdens de raadsvergadering.',
            'Denk aan een buurman die zegt: ik heb alvast met de rest van de straat gepraat over de boom. Dat klinkt eerlijk. Hoor je het pas van een ander, dan voelt het alsof het achter je rug is gebeurd.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'load',
          title: 'Overleglast',
          teach: [
            'Overleglast (meeting load) is de tijd die overleggen vragen van de mensen die ze het minst missen kunnen. Elk overleg dat jij toevoegt, kost uren schaarse tijd van drukke klantmensen. Vraag daarom bij elk nieuw overleg wat het vervangt.',
          ],
          why: [
            'Tijd is niet uit te rekken. Wat je toevoegt, gaat af van werk, en bij mensen met een volle agenda is dat meestal het stille denkwerk. Dat valt niet op, tot het project achterloopt.',
          ],
          simpler: [
            'Denk aan een volle koffer. Wat erbij moet, past alleen als er iets uit gaat. Wie steeds iets toevoegt, kan het slot straks niet meer dichtkrijgen.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'audit',
          title: 'De overlegaudit',
          teach: [
            'Vragen voor een overlegaudit (meeting audit): hoeveel uur per week zit dit team in overleg, wat levert elk overleg op, wie zit erin zonder rol, en wat gebeurt er als het vier weken stopt? Voeg toe: wie is de eigenaar?',
          ],
          why: [
            'Wat er gebeurt als het overleg stopt, toetst het aan de werkelijkheid. Gebeurt er niets, dan was het niet nodig. Gebeurt er wel iets, dan weet je precies wat het overleg echt doet.',
          ],
          simpler: [
            'Denk aan een lamp in de gang die je een tijdje uitlaat. Merkt niemand het, dan hoefde hij niet te branden. Struikelt iemand over een trap, dan weet je waarom hij er hing.',
          ],
          example: {
            kind: 'faded',
            text: 'Het managementteam van een maakbedrijf (acht mensen) zit elk 22 uur per week in overleg, van een werkweek van 40 uur. Je ziet: een dagelijks productieoverleg, een wekelijks afdelingsoverleg, een wekelijks statusoverleg over een verbeterprogramma, en twee overleggen waar niemand weet wie ze begonnen is. De directeur zegt: “Het is druk, maar we hebben het nodig.”',
            ask: 'Schrijf de vragen voor een overlegaudit en doe een eerste voorstel. Wie zit voor, en wat meet je?',
            reveal: 'Vragen per overleg: wat is de opbrengst in de laatste vier weken (welke besluiten), wie zit erin zonder rol, wie is de eigenaar, wat gebeurt er als het vier weken stopt, en wat ligt er dubbel? Eerste voorstel voor een proef van vier weken: de twee overleggen zonder eigenaar of opbrengst stoppen, het statusoverleg vervangen door een schriftelijke update, en een middag per week zonder overleg.\n\nDe directeur kiest een voorzitter en een eigenaar van de proef; jij coacht. Je meet vergaderuren per week en het aantal besluiten. Als de besluiten niet dalen, is het overleg blijkbaar niet nodig geweest.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'chair',
          title: 'Het voorzitterschap overdragen',
          teach: [
            'Het voorzitterschap (chairing) houdt het ritme vast, maar het overleg sterft als jij weggaat. Geef na twee of drie keer het voorzitterschap aan een eigenaar bij de klant, met jou als coach. Het besluitenlijstje blijft bij de klant: dat is het teken dat het ritme jouw vertrek overleeft.',
            'Houd het voorzitterschap zelf bij een conflict of als de eigenaar zelf partij is. Een partij kan geen neutraal voorzitter zijn. Neem het dus tijdelijk terug en geef het daarna weer terug.',
          ],
          why: [
            'Een ritme dat aan één persoon hangt, valt weg als die persoon verdwijnt. Door het over te dragen, heeft de klant er zelf iets aan en zit het in de organisatie.',
            'Een voorzitter die zelf belang heeft bij de uitkomst, stuurt zonder het te merken, en de ander ziet dat. Dan gelooft niemand het proces meer.',
          ],
          simpler: [
            'Denk aan een fietsles. Je houdt het zadel vast tot het kind zelf trapt. Dan laat je los en loop je alleen nog naast hem.',
            'Denk aan een scheidsrechter die ook meespeelt voor een van de teams. Zelfs als hij eerlijk fluit, gelooft de tegenstander hem niet meer.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit overleg bestaat al jaren. Niemand weet meer waarom, maar je kunt er niet uit.”',
      recall: [
        {
          q: 'De sponsor wil de uitnodigingslijst van het ritmeoverleg klein houden en laat twee afdelingshoofden weg. Wat is het risico van die keuze, volgens deze les?',
          options: [
            'Het overleg wordt te kort en levert daardoor minder besluiten op',
            'De twee hoofden kunnen het besluit later blokkeren, want ze zaten er niet bij',
            'De twee hoofden verliezen hun rol zodra de lijst formeel is vastgesteld',
            'Een kleine lijst maakt het besluit zwakker, want er staan minder stemmen onder',
          ],
          answer: 'De twee hoofden kunnen het besluit later blokkeren, want ze zaten er niet bij',
          why: 'Een uitnodigingslijst is een machtsbesluit: wie er niet bij zit, kan het later blokkeren. Het gaat niet om stemmen tellen of om de duur van het overleg.',
        },
        {
          q: 'Je spreekt voor de stuurgroep apart met drie sleutelfiguren over je voorstel. Hoe voorkom je dat dit op achterkamertjespolitiek lijkt?',
          options: [
            'Je beperkt de gesprekken tot de sponsor, zodat niemand een voorsprong krijgt',
            'Je deelt na de stuurgroep een verslag van het voorsorteren met de leden',
            'Je laat het voorsorteren achterwege en brengt het voorstel pas in de zaal',
            'Je zegt open dat je met een paar sleutelfiguren apart spreekt, en ook waarom',
          ],
          answer: 'Je zegt open dat je met een paar sleutelfiguren apart spreekt, en ook waarom',
          why: 'Open zijn over het voorbespreken neemt de achterkamerschijn weg. Een verslag achteraf komt te laat, en pas in de zaal beginnen levert de verrassing op die later het besluit heropent.',
        },
        {
          q: 'Het managementteam van een klant zit 18 uur per week in overleg, bij een werkweek van 40 uur. Voor je overlegaudit reken je uit hoeveel procent van de werkweek dat is.',
          number: 45,
          tolerance: 1,
          unit: '%',
          hint: 'Deel de uren in overleg door de uren van de werkweek.',
          why: '18 / 40 = 0,45, dus 45%.',
        },
        {
          kind: 'best',
          q: 'Je coacht de eigenaar van het weekoverleg bij de klant, die na drie keer het voorzitterschap overnam. Nu loopt het overleg vast op een conflict tussen hem en een collega. Wat is de beste reactie?',
          options: [
            'Je laat de eigenaar voorzitten en coacht hem achteraf, zodat het ritme bij de klant blijft',
            'Je stopt het overleg en plant een apart gesprek, het ritme van de week vervalt',
            'Je neemt het voorzitterschap voor dit punt zelf terug, want de eigenaar is partij',
            'Je laat de sponsor voorzitten, want een conflict vraagt gezag van boven',
          ],
          answer: 'Je neemt het voorzitterschap voor dit punt zelf terug, want de eigenaar is partij',
          close: 'Je laat de eigenaar voorzitten en coacht hem achteraf, zodat het ritme bij de klant blijft',
          why: 'Een partij kan geen neutraal voorzitter zijn, dus bij een conflict waar de eigenaar partij is houd jij het even. De eigenaar laten voorzitten en achteraf coachen wint zodra hij zelf geen partij is, maar nu zit hij midden in het conflict; de sponsor erbij halen maakt het conflict groter.',
        },
        {
          q: 'Koppel elke situatie aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            [
              'Een belangrijk besluit komt volgende week op de stuurgroep',
              'Je spreekt vooraf open met de sleutelfiguren',
            ],
            [
              'Een overleg lijkt nergens toe te leiden',
              'Je stelt de vijf vragen van de overlegaudit',
            ],
            [
              'Het weekoverleg loopt twee keer goed zonder jou',
              'Je geeft het voorzitterschap aan een eigenaar',
            ],
            [
              'De eigenaar zit zelf midden in het conflict',
              'Je neemt het voorzitterschap tijdelijk terug',
            ],
          ],
          why: 'Voorsorteren hoort bij een naderend besluit, de audit bij onduidelijke opbrengst, overdracht bij een stabiel ritme en terugnemen bij een voorzitter die partij is.',
        },
        {
          q: 'Welke vragen horen bij een overlegaudit van het managementteam van een klant? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Welke zaal is groot genoeg voor het overleg?',
            'Wie zit erin zonder rol?',
            'Wat gebeurt er als het overleg vier weken stopt?',
            'Wie heeft het langst gesproken in het laatste overleg?',
            'Hoeveel uur per week zit het team in overleg?',
          ],
          answers: [
            'Wie zit erin zonder rol?',
            'Wat gebeurt er als het overleg vier weken stopt?',
            'Hoeveel uur per week zit het team in overleg?',
          ],
          why: 'De audit kijkt naar uren, opbrengst, rollen, eigenaar en wat er zonder overleg gebeurt. De zaal en spreektijd zeggen niets over nut.',
        },
      ],
      practice: [
        {
          q: 'De sponsor wil een extra wekelijks overleg met het team van de klant toevoegen. Wat vraag je als eerste?',
          options: [
            'Welke dag het minst botst met de agenda’s voor dit overleg',
            'Wie het overleg gaat voorzitten en notuleren',
            'Welk bestaand overleg dit vervangt',
            'Of de zaal groot genoeg is voor dit overleg',
          ],
          answer: 'Welk bestaand overleg dit vervangt',
          why: 'Elk extra overleg kost schaarse tijd, dus de eerste vraag is wat eraf gaat. Dag, notulen en zaal zijn uitvoering.',
        },
      ],
      situation: {
        scene: 'Je leidt een project bij een maakbedrijf. Het managementteam zit zo vol overleg dat besluiten blijven liggen. De directeur zegt: “Voeg jij een extra wekelijks projectoverleg toe? Dan weet ik tenminste wat er speelt.”',
        ask: 'Wat zeg je?',
        model: '“Ik kan dat doen, maar dan vraag ik u eerst welk overleg ervoor in de plaats komt, want de agenda’s zitten vol. Mijn voorstel is om het statusoverleg over het verbeterprogramma te vervangen door een schriftelijke update en daar een kwartier projectoverleg voor in de plaats te zetten.”',
        rubric: [
          'Vraagt welk overleg vervangen wordt',
          'Stelt een concrete vervanging voor',
          'Maakt de overleglast van de klant bespreekbaar',
        ],
        pushback: {
          lines: [
            '“Mijn mensen zijn het gewend. Ik ga geen overleg schrappen.”',
            '“Ik wil gewoon een extra moment waarop ik jou kan spreken.”',
          ],
          model: '“Prima, dan houden we het bij het bestaande statusoverleg. Mag ik dan de eerste tien minuten voor het project? Dan krijgt u mij wekelijks te spreken zonder dat er een overleg bijkomt. Over twee maanden kijken we of het volstaat.”',
          rubric: [
            'Respecteert de bestaande gewoonte',
            'Biedt een oplossing zonder extra overleg',
            'Plant een moment om te toetsen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een overleg macht is en hoe je de overleglast van een klant onderzoekt.',
      terms: [
        {
          term: 'Voorzitterschap',
          def: 'De rol van wie een overleg leidt, het ritme bewaakt en zorgt dat het besluiten oplevert.',
        },
        {
          term: 'Voorsorteren',
          def: 'Sleutelfiguren vóór het overleg één-op-één door een voorstel heen nemen.',
        },
        {
          term: 'Overleglast',
          def: 'De tijd die overleggen vragen van de mensen die ze het minst kunnen missen.',
        },
        {
          term: 'Overlegaudit',
          def: 'Een korte reeks vragen waarmee je nagaat wat de overleggen van een team kosten en opleveren.',
        },
      ],
    },
    {
      id: 'pm.formats.workshop',
      gist: 'Een werksessie heeft één doel, levert een zichtbare uitkomst op en haalt de juiste mensen erbij; je ontwerpt haar met doel, uitkomst, deelnemers en agenda.',
      title: 'Wat een werksessie is',
      pre: [
        {
          q: 'Een manager wil “een sessie” met twaalf mensen om de planning te verbeteren. Welke vraag heb je eerst nodig?',
          options: [
            'Hoe lang de sessie mag duren en of ze in de zaal of online is',
            'Welke werkvorm het best past: brainstorm, brown paper of een stemronde',
            'Wat er aan het eind moet liggen en wie dat kan maken',
            'Wie van de twaalf de sessie gaat voorzitten',
          ],
          answer: 'Wat er aan het eind moet liggen en wie dat kan maken',
          why: 'Een sessie begint bij de uitkomst en de mensen die haar kunnen maken. Duur, werkvorm en voorzitter volgen daaruit; wie met de werkvorm begint, kiest zonder te weten waarvoor.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie kenmerken van een werksessie',
          teach: [
            'Een werksessie (workshop) verschilt van een overleg op drie punten. Ze heeft één doel, ze levert een zichtbare uitkomst op die je kunt fotograferen, en ze haalt de mensen erbij die de kennis hebben. Ligt er na afloop niets zichtbaars, dan was het een overleg.\n\nUitkomsten zijn bijvoorbeeld een lijst met problemen, een kaart van een proces, een plan of een gekozen volgorde.',
          ],
          why: [
            'Eén doel houdt de aandacht bij één vraag. Een zichtbare uitkomst dwingt de groep iets af te maken. En wie de kennis heeft, kan iets maken dat klopt; zonder hen komt er iets uit waar de praktijk later aan voorbijgaat.',
          ],
          simpler: [
            'Denk aan een buurtklus: je wilt een bankje bouwen, je vraagt de buren die kunnen timmeren, en na de middag staat er een bankje dat je kunt aanraken. Iedereen kan zien dat er iets is gebeurd.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'design',
          title: 'Vier vragen voor het ontwerp',
          teach: [
            'Een sessie ontwerp je met vier vragen. Doel: waarom nu, en wat verandert er door de sessie? Uitkomst: wat ligt er aan het eind? Deelnemers: wie heeft de kennis of moet het straks accepteren? Agenda: blokken met minuten.\n\nBeantwoord ze in die volgorde. Wie met de agenda begint, kiest werkvormen zonder te weten waarvoor.',
          ],
          why: [
            'De vragen sluiten op elkaar aan. Het doel bepaalt de uitkomst, de uitkomst bepaalt wie nodig is, en pas dan weet je hoeveel tijd waarvoor nodig is. Draai je de volgorde om, dan vul je tijd zonder reden.',
          ],
          simpler: [
            'Denk aan een reis plannen. Eerst weet je waar je heen wilt, dan wie er meegaat, en pas dan boek je het vervoer. Boek je eerst de trein, dan reis je misschien naar de verkeerde plek.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'arc',
          title: 'De boog van elke sessie',
          teach: [
            'Elke sessie heeft dezelfde boog. Openen: doel, regels en een korte check-in. Divergeren (diverge): breed verzamelen zonder te oordelen. Convergeren (converge): ordenen, kiezen en uitwerken. Afsluiten: wie doet wat voor wanneer, en een slotronde.',
          ],
          why: [
            'Een groep kan niet tegelijk breed denken en kiezen: oordelen remt nieuwe ideeën. Daarom komt eerst breed verzamelen en dan pas kiezen, met openen en afsluiten eromheen om het te omlijsten.',
          ],
          simpler: [
            'Denk aan koken voor gasten. Eerst leg je alle ingrediënten op het aanrecht zonder te kiezen. Dan bepaal je wat in het gerecht gaat. Aan het eind dek je de tafel en vertel je wie wat doet.',
          ],
          pictures: [
            {
              id: 'pm.formats.workshop.arc',
              alt: 'De boog van elke sessie in vier stappen: openen, divergeren, convergeren en afsluiten, elk met wat er dan gebeurt.',
            },
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'roles',
          title: 'Drie rollen in de zaal',
          teach: [
            'Drie rollen. De facilitator leidt het proces en stuurt niet op de inhoud. De eigenaar van de uitkomst (outcome owner) is wie de uitkomst straks gebruikt en erover beslist; die is bij de opening en het slot aanwezig. De scribent (scribe) schrijft zichtbaar op en fotografeert het resultaat.',
            'Eén persoon kan de rollen van facilitator en scribent combineren bij een kleine groep. Facilitator en eigenaar zijn nooit dezelfde persoon.',
          ],
          why: [
            'Wie het proces leidt en wie het resultaat gebruikt, willen iets anders: de een wil vooruitgang, de ander een bruikbaar antwoord. Door de rollen te scheiden blijft het proces eerlijk en de uitkomst bruikbaar.',
            'Leiden en opschrijven kan één persoon aan als de groep klein is. Maar wie leidt én beslist, kan het proces naar zijn eigen antwoord buigen, dus die twee rollen blijven gescheiden.',
          ],
          simpler: [
            'Denk aan een bandrepetitie. De drummer houdt iedereen in de maat, maar kiest niet welk nummer het wordt. De bandleider beslist dat, en iemand neemt de repetitie op zodat de ideeën niet verloren gaan.',
            'Denk aan een klein café waar een medewerker koffie zet en ook afrekent. Dat gaat goed. Maar de eigenaar die ook de gasten laat stemmen op de menukaart, krijgt vanzelf zijn zin.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'agenda',
          title: 'De agenda met minuten',
          teach: [
            'De agenda maak je als laatste: blokken met minuten die samen de lengte van de sessie vormen. Tel ze op en vergeet de pauze niet. Laat ruimte voor afsluiten, want daar spreek je eigenaren en data af.',
          ],
          why: [
            'Afsluiten is het blok dat het eerst sneuvelt als divergeren uitloopt. Zonder tijd voor eigenaren en data verdwijnt de uitkomst, dus je rekent het afsluiten vooraf in.',
          ],
          simpler: [
            'Denk aan een uitje plannen met de laatste trein terug. Je rekent van achteren: eerst de terugreis, dan wat er overblijft voor het uitje. Zo voorkom je dat je de trein mist.',
          ],
          example: {
            kind: 'worked',
            text: 'Een werksessie van twee uur bij een netbeheerder over een nieuwe weekroutine voor de werkvoorbereiding.\n\nDoel: een routine afspreken voor de planning van de week. Uitkomst: één pagina met de stappen en per stap een eigenaar. Deelnemers: zes, vier planners, de teamleider en iemand uit het veld. Eigenaar van de uitkomst: de teamleider.\n\nAgenda: 10 minuten openen (doel, regels, check-in); 35 minuten divergeren (wat heeft een goede planningsweek nodig, stil schrijven); 5 minuten pauze; 40 minuten convergeren (clusteren, stappen kiezen en ordenen); 15 minuten afsluiten (een eigenaar per stap, de eerste week afspreken); 15 minuten slotronde. Samen 120 minuten.',
          },
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “We houden een sessie. Wat precies, dat zien we dan wel.”',
      recall: [
        {
          q: 'Welke vier vragen gebruik je om een sessie te ontwerpen, in volgorde?',
          options: [
            'Agenda, deelnemers, doel en uitkomst',
            'Deelnemers, agenda, uitkomst en doel',
            'Doel, uitkomst, deelnemers en agenda',
            'Datum, zaal, deelnemers en agenda',
          ],
          answer: 'Doel, uitkomst, deelnemers en agenda',
          why: 'Doel en uitkomst eerst: die bepalen wie er moet zijn en wat er op de agenda hoort. Dezelfde vier in een andere volgorde laten je werkvormen kiezen zonder te weten waarvoor.',
        },
        {
          q: 'In een werksessie over de weekroutine van planners is de teamleider degene die de uitkomst straks gebruikt en erover beslist. Welke rol heeft hij in de sessie?',
          options: [
            'Facilitator: hij leidt de sessie en bewaakt de tijd',
            'Scribent: hij schrijft op en fotografeert het resultaat',
            'Deelnemer die meepraat maar het besluit aan de groep laat',
            'Eigenaar van de uitkomst, aanwezig bij opening en slot',
          ],
          answer: 'Eigenaar van de uitkomst, aanwezig bij opening en slot',
          why: 'De eigenaar gebruikt de uitkomst en beslist erover, en is daarom bij opening en slot. Facilitator en eigenaar zijn nooit dezelfde persoon, en de scribent schrijft alleen op.',
        },
        {
          q: 'Je ontwerpt een sessie van 90 minuten: 10 minuten openen, 25 minuten divergeren en 35 minuten convergeren. Hoeveel minuten blijven er over voor afsluiten?',
          number: 20,
          tolerance: 1,
          unit: 'minuten',
          hint: 'Tel de drie blokken op en trek het totaal af van de lengte van de sessie.',
          why: '10 + 25 + 35 = 70 minuten. 90 − 70 = 20 minuten.',
        },
        {
          q: 'In een werksessie schrijft elk van de zes deelnemers vijf minuten stil ideeën op geeltjes, zonder dat iemand ze beoordeelt. In welk deel van de sessie zit je?',
          options: [
            'Convergeren: de ideeën ordenen en er een kiezen',
            'Divergeren: breed verzamelen, zonder meteen te oordelen',
            'Openen: doel, regels en een korte check-in',
            'Afsluiten: wie doet wat voor wanneer',
          ],
          answer: 'Divergeren: breed verzamelen, zonder meteen te oordelen',
          why: 'Breed verzamelen zonder te oordelen is divergeren; het vergroot het aanbod. Pas daarna ordenen en kiezen (convergeren), en afsluiten met eigenaren en data.',
        },
        {
          q: 'Koppel elk deel van de boog aan wat er dan gebeurt.',
          kind: 'match',
          pairs: [
            [
              'Openen',
              'Doel, regels en een korte check-in',
            ],
            [
              'Divergeren',
              'Breed verzamelen zonder te oordelen',
            ],
            [
              'Convergeren',
              'Ordenen, kiezen en uitwerken',
            ],
            [
              'Afsluiten',
              'Wie doet wat voor wanneer',
            ],
          ],
          why: 'De boog loopt van openen via breed verzamelen en kiezen naar afspraken maken. Elk deel heeft een eigen taak.',
        },
        {
          q: 'Welke drie kenmerken horen bij een werksessie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze draait om het delen van de voortgang van de week',
            'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
            'Ze haalt de mensen erbij die de kennis hebben',
            'Ze eindigt met een agenda voor het volgende overleg',
            'Ze heeft één doel',
          ],
          answers: [
            'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
            'Ze haalt de mensen erbij die de kennis hebben',
            'Ze heeft één doel',
          ],
          why: 'Een zichtbare uitkomst, de mensen met de kennis en één doel zijn de drie kenmerken. Voortgang delen is een overleg, en de duur zegt niets.',
        },
      ],
      practice: [
        {
          q: 'Een collega begint het ontwerp van een sessie met de agenda: welke werkvorm in welk blok. Wat zeg je?',
          options: [
            'Begin bij de zaal; de rest past daar wel in',
            'Begin bij de deelnemers; het doel stellen ze zelf',
            'Begin bij het doel en de uitkomst; de agenda volgt daaruit',
            'Begin bij de agenda, dat is het meest praktisch',
          ],
          answer: 'Begin bij het doel en de uitkomst; de agenda volgt daaruit',
          why: 'Doel en uitkomst bepalen wie nodig is en wat er op de agenda hoort. Met de agenda beginnen kiest werkvormen zonder te weten waarvoor.',
        },
      ],
      situation: {
        scene: 'Je werkt bij een maakbedrijf. De afdelingsmanager zegt: “Plan een sessie van twee uur met de hele afdeling, twintig mensen, om het te hebben over de planning.” Je hebt geen doel, geen uitkomst en geen eigenaar.',
        ask: 'Wat zeg je?',
        model: '“Graag. Om er een goede sessie van te maken, wil ik eerst weten wat er na afloop moet liggen, zodat we de goede mensen vragen. Als het een gekozen routine is, passen zes tot acht mensen beter dan twintig. Kunnen we een kwartier bellen om doel en uitkomst op te schrijven?”',
        rubric: [
          'Zegt ja en houdt de vaart erin',
          'Vraagt naar doel en uitkomst voor de deelnemerslijst',
          'Stelt een korte, concrete volgende stap voor',
        ],
        pushback: {
          lines: [
            '“Iedereen moet erbij zijn, anders voelt een deel zich buitengesloten.”',
            '“Ik wil niet dat jij het straks voor mij bepaalt.”',
          ],
          model: '“Dat begrijp ik. We kunnen de uitkomst vooraf aan de hele afdeling sturen en na afloop terugkoppelen, zodat niemand buitengesloten is. U blijft de eigenaar van de uitkomst en beslist erover; ik leid alleen het proces. Zullen we dat zo noteren?”',
          rubric: [
            'Erkent de zorg om buitensluiting',
            'Legt de rolverdeling tussen eigenaar en facilitator uit',
            'Stelt voor dit vast te leggen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een werksessie is, welke vier ontwerpvragen je stelt en welke rollen er zijn.',
      terms: [
        {
          term: 'Facilitator',
          def: 'Degene die een sessie leidt en het proces bewaakt, zonder de inhoud te sturen.',
        },
        {
          term: 'Eigenaar van de uitkomst',
          def: 'Wie de uitkomst van de sessie straks gebruikt en erover beslist.',
        },
        {
          term: 'Scribent',
          def: 'Degene die tijdens de sessie zichtbaar opschrijft en het resultaat fotografeert.',
        },
        {
          term: 'Divergeren',
          def: 'Breed verzamelen van ideeën of punten, zonder ze al te beoordelen.',
        },
        {
          term: 'Convergeren',
          def: 'Ordenen, kiezen en uitwerken van wat bij het divergeren is verzameld.',
        },
      ],
    },
    {
      id: 'pm.formats.brownpaper',
      gist: 'Op een brown paper tekent een groep van zes tot twaalf het proces van links naar rechts, met een zwembaan per rol.',
      title: 'Een brown-papersessie houden',
      pre: [
        {
          q: 'Je wilt met een groep een proces in kaart brengen. Wie nodig je uit?',
          options: [
            'De managers van de betrokken afdelingen, die kennen het proces het best',
            'Iedereen die iets met het proces te maken heeft, ook van andere afdelingen',
            'Eén persoon per rol die het werk in het proces doet, ook wie overdraagt',
            'De planners, want zij voeren het grootste deel van de stappen uit',
          ],
          answer: 'Eén persoon per rol die het werk in het proces doet, ook wie overdraagt',
          why: 'Eén per rol dekt het hele proces, ook de overdrachten, zonder dat de groep te groot wordt. Managers en alleen de planners missen rollen; iedereen uitnodigen maakt de groep te groot voor één muur.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Een brown paper',
          teach: [
            'Een brown paper is een lang vel papier van drie tot vijf meter op de muur. De groep tekent met geeltjes het proces van links naar rechts. Eerst de huidige situatie (as-is), later pas de gewenste situatie (to-be). Het is een gangbare werkwijze; er bestaat geen enkele norm voor.',
          ],
          why: [
            'Niemand kent het hele proces, iedereen alleen zijn eigen stuk. Pas als alle stukken op de muur hangen, zie je het geheel. En de gewenste situatie ontwerp je daarna, anders verbeter je een proces dat je nog niet kent.',
          ],
          simpler: [
            'Denk aan een plattegrond van een stad op de muur met stickers. Pas als iedereen zijn eigen buurt erop heeft gezet, zie je hoe de straten samenhangen. Daarna kun je nadenken over een snellere route.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'bounds',
          title: 'Begin en eind vastleggen',
          teach: [
            'Een proces loopt in het echt door in een ander proces. Daarom leg je vooraf vast waar het begint en eindigt, bijvoorbeeld met de grenzen uit Grenzen trekken met SIPOC in Intake. SIPOC is een tabel die laat zien wat er het proces in- en uitgaat.',
          ],
          why: [
            'Zonder vaste grenzen volgt iedere deelnemer zijn eigen grens. De een plakt stappen van het proces ervoor, de ander van het proces erna, en de kaart wordt eindeloos.',
          ],
          simpler: [
            'Denk aan een bos op papier tekenen zonder af te spreken waar het bos ophoudt. De een tekent de weide erbij, de ander het dorp. Pas met een grens weet iedereen wat erop hoort.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'prep',
          title: 'De voorbereiding',
          teach: [
            'Nodig één persoon per rol uit, bij elkaar zes tot twaalf mensen, ook degene die het werk krijgt en wie het overdraagt. Zorg voor drie tot vijf meter papier, geeltjes in afgesproken kleuren, stiften en tape, en een lege muur. Reserveer drie uur.',
            'Leg uit: we tekenen hoe het nu echt gaat, niet hoe het volgens de procedure hoort.',
          ],
          why: [
            'Elke rol kent alleen zijn eigen stap. Alleen als alle rollen er zijn, sluit de kaart aan op de werkelijkheid; mist een rol, dan blijft er een wit gat. Boven twaalf mensen bereikt niet iedereen meer de muur.',
            'Mensen beschrijven uit gewoonte de procedure, omdat die goed klinkt. Zeg je vooraf dat je de werkelijkheid wilt zien, dan krijgen ze de ruimte om te laten zien wat er echt gebeurt.',
          ],
          simpler: [
            'Denk aan een groep die samen een lange feesttafel dekt: iemand van de keuken, iemand van de zaal, iemand van de bar. Mist een van hen, dan ontbreken de glazen of het bestek.',
            'Denk aan een fotograaf die zegt: lach niet, doe gewoon zoals je normaal doet. Dan zie je hoe iemand er echt uitziet in plaats van hoe hij erbij hoort te staan.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'draw',
          title: 'Het proces tekenen',
          teach: [
            'Loop het proces van links naar rechts. Eén kleur voor stappen, een andere voor problemen en vragen. Geef elke rol een eigen zwembaan (swim lane): een rij per afdeling of rol, onder elkaar. Laat de groep praten en de stappen zelf plakken; jij bewaakt het proces en de volgorde.',
            'Markeer elke overdracht (handover) en elke wachttijd (waiting time), want daar zit vaak het verlies. Een overdracht is het moment waarop werk van de ene rol naar de andere gaat. Een wachttijd is de tijd dat het werk stilligt tot iemand het oppakt.',
          ],
          why: [
            'Met een eigen baan per rol zie je meteen waar het werk de grens tussen twee mensen oversteekt. Kleuren scheiden wat er gebeurt van wat er misgaat, zodat problemen niet tussen de stappen verdwijnen.',
            'Bij een overdracht weet de ontvanger niet alles wat de afzender weet, en het werk ligt stil tot iemand het oppakt. Daar ontstaan fouten en wachttijd, terwijl de stap zelf weinig tijd kost.',
          ],
          simpler: [
            'Denk aan een zwembad met banen: iedereen zwemt in een eigen baan, dus je ziet in één oogopslag wie waar is. Zet je een boei in een andere kleur neer, dan valt meteen op waar het rommelig is.',
            'Denk aan een estafette: het stokje wisselt van hand, en bij de wissel gaat tijd verloren of valt het stokje. De lopers zelf rennen prima. Wie sneller wil, kijkt naar de wissel.',
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'validate',
          title: 'Controleren en vastleggen',
          teach: [
            'Valideer met de groep door de hele kaart nog een keer van links naar rechts te lopen: klopt het, mist er iets? Fotografeer de kaart.',
            'Teken de kaart de volgende dag schoon en stuur haar rond; de gewenste situatie volgt in een tweede sessie. Heb je cijfers nodig over doorlooptijd en voorraden, dan komt daarna een waardestroomanalyse: een kaart met meetgetallen per stap.',
          ],
          why: [
            'Wie zijn eigen stap ziet, merkt vaak dat een ander een stap anders beschrijft. Een tweede doorloop laat die verschillen zien zolang iedereen er nog is.',
            'De kaart op de muur is rommelig en blijft in de zaal. Een schone, gedeelde versie maakt van de sessie een bron die ook mensen buiten de zaal kunnen lezen, en je ontwerpt de gewenste situatie met een frisse blik.',
          ],
          simpler: [
            'Denk aan een schrijver die een proefdruk door de redactie laat lezen voor het boek naar de drukker gaat. Iedereen leest het van voor naar achter, en opeens valt een fout of een gat op.',
            'Denk aan een kladblok vol aantekeningen na een bespreking. Pas als je ze overtypt en rondstuurt, kan ook de collega die er niet bij was ermee verder.',
          ],
          example: {
            kind: 'worked',
            text: 'Een brown-papersessie bij een netbeheerder over de werkvoorbereiding van storingsherstel. Tien mensen: vier planners, twee monteurs, een werkvoorbereider, een inkoper, de teamleider en iemand van de klantenservice. Vier meter papier, gele geeltjes voor stappen, roze voor problemen.\n\nAgenda van 180 minuten: 15 openen, 15 grenzen en regels, 70 stappen plakken, 10 pauze, 30 problemen en vragen, 25 valideren, 15 afsluiten.\n\nResultaat: 23 stappen, 7 overdrachten en 4 plekken waar het werk wacht op een handtekening. Je tekent het de volgende dag schoon, stuurt het rond, en plant de sessie over de gewenste situatie.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Zo gaat het nooit in de praktijk. Dit is hoe het in de procedure staat.”',
      recall: [
        {
          q: 'Op de brown paper van je sessie staan 24 stappen in zwembanen. Waar markeer je extra, omdat het verlies daar vaak zit?',
          options: [
            'Bij de eerste en de laatste stap van het proces',
            'Bij overdrachten tussen zwembanen en bij wachttijden',
            'Bij de stappen die het langst duren om uit te voeren',
            'Bij de stappen met de meeste problemen op roze geeltjes',
          ],
          answer: 'Bij overdrachten tussen zwembanen en bij wachttijden',
          why: 'Op overdrachten en wachttijden blijft het werk liggen of gaat informatie verloren. De langste stap is vaak werk dat nodig is; de roze geeltjes noteer je al apart.',
        },
        {
          q: 'Je brown-papersessie van drie uur loopt af en de huidige situatie hangt op de muur. Wat doe je als laatste, nog in de sessie zelf?',
          options: [
            'De kaart van links naar rechts samen nog eens doorlopen en daarna fotograferen',
            'Meteen de gewenste situatie tekenen, terwijl iedereen er nog is',
            'De kaart schoontekenen en direct aan de sponsor laten zien',
            'De kaart opgerold meegeven aan de teamleider als eigenaar van het proces',
          ],
          answer: 'De kaart van links naar rechts samen nog eens doorlopen en daarna fotograferen',
          why: 'Valideren met de groep voorkomt dat de kaart straks door één persoon bestreden wordt. Schoontekenen doe je de volgende dag, en de gewenste situatie volgt in een tweede sessie.',
        },
        {
          q: 'Op een kaart staan 24 stappen, waarvan 6 een overdracht zijn. Hoeveel procent van de stappen is een overdracht?',
          number: 25,
          tolerance: 1,
          unit: '%',
          hint: 'Deel het aantal overdrachten door het totaal aantal stappen.',
          why: '6 / 24 = 0,25, dus 25%.',
        },
        {
          q: 'Je plant een brown-papersessie voor de werkvoorbereiding. Het proces heeft zeven rollen. Hoeveel mensen nodig je ongeveer uit?',
          options: [
            'Drie of vier, de teamleiders van de afdelingen',
            'Vijftien tot twintig, zodat ook de randafdelingen meepraten',
            'Twee, de planner en de teamleider, voor een snelle eerste kaart',
            'Zes tot twaalf mensen, met per rol één persoon erbij',
          ],
          answer: 'Zes tot twaalf mensen, met per rol één persoon erbij',
          why: 'Zes tot twaalf past rond één muur en dekt de rollen in het proces. Met drie of vier mis je rollen, met vijftien of meer valt de groep uit elkaar.',
        },
        {
          q: 'Koppel elk begrip van de brown paper aan wat het betekent.',
          kind: 'match',
          pairs: [
            [
              'Zwembaan',
              'Een rij op de kaart per afdeling of rol',
            ],
            [
              'Overdracht',
              'Het moment waarop werk van de ene rol naar de andere gaat',
            ],
            [
              'Wachttijd',
              'De tijd dat het werk stilligt tot iemand het oppakt',
            ],
            [
              'Huidige situatie',
              'Hoe het proces nu echt verloopt',
            ],
          ],
          why: 'De zwembaan scheidt de rollen, een overdracht is de grens tussen twee rollen, een wachttijd is stilstand en de huidige situatie is de werkelijkheid.',
        },
        {
          q: 'Welke uitspraken over een brown-papersessie kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je tekent eerst hoe het nu gaat, de gewenste situatie volgt later',
            'Je begint met de ideale situatie, zodat de groep gemotiveerd is',
            'Er bestaat geen vaste norm voor deze werkwijze',
            'De groep tekent het proces van links naar rechts',
            'De facilitator plakt de stappen om het tempo hoog te houden',
          ],
          answers: [
            'Je tekent eerst hoe het nu gaat, de gewenste situatie volgt later',
            'Er bestaat geen vaste norm voor deze werkwijze',
            'De groep tekent het proces van links naar rechts',
          ],
          why: 'Eerst de huidige situatie, geen vaste norm en van links naar rechts kloppen. De groep plakt de stappen zelf; jij bewaakt het proces.',
        },
        {
          q: 'Tijdens een brown-papersessie tekent iedereen een andere beginstap, en de kaart loopt door in het proces ervoor. Wat had je vooraf moeten doen?',
          options: [
            'Het begin en het eind van het proces vastleggen',
            'Meer geeltjes in verschillende kleuren bestellen',
            'Een tweede facilitator vragen die het tempo bewaakt',
            'De gewenste situatie als eerste laten tekenen',
          ],
          answer: 'Het begin en het eind van het proces vastleggen',
          why: 'Zonder vaste grenzen volgt iedereen zijn eigen grens. Het begin en het eind leg je vooraf vast, bijvoorbeeld met SIPOC.',
        },
      ],
      practice: [
        {
          q: 'Een deelnemer wil meteen de ideale situatie op de muur plakken, want de huidige is toch niet goed. Wat zeg je?',
          options: [
            'Plak maar, dan kan de groep daar meteen mee aan de slag',
            'We tekenen beide tegelijk op twee muren om tijd te winnen',
            'Eerst tekenen we hoe het nu echt gaat; de gewenste situatie volgt in een tweede sessie',
            'We slaan de huidige situatie over, want die is bekend genoeg',
          ],
          answer: 'Eerst tekenen we hoe het nu echt gaat; de gewenste situatie volgt in een tweede sessie',
          why: 'Pas als de huidige situatie op de muur hangt, zie je wat er te verbeteren valt. Beide tegelijk of overslaan bouwt op een proces dat nog niemand compleet kent.',
        },
      ],
      situation: {
        scene: 'Je leidt een brown-papersessie bij een maakbedrijf. Na een uur zegt de teamleider: “Zo gaat het niet echt. Dat stuk van de planning wordt anders gedaan.” Een planner antwoordt dat het wel zo gaat.',
        ask: 'Wat doe je op dat moment?',
        model: '“Het lijkt erop dat jullie het verschillend zien. Mag ik beide versies op de kaart zetten, de ene met geel en de andere met een tweede kleur, met erbij wie het zo doet? Dan kijken we straks hoe vaak elk voorkomt, en waar het verschil zit.”',
        rubric: [
          'Maakt het verschil zichtbaar zonder te kiezen',
          'Zet beide versies op de kaart',
          'Stelt voor te kijken hoe vaak elk voorkomt',
        ],
        pushback: {
          lines: [
            '“Dit kost tijd. Wij moeten gewoon één versie hebben.”',
            '“Als het niet klopt, is dat jullie fout, niet de mijne.”',
          ],
          model: '“Ik neem dat serieus. We werken de twee versies nu niet uit; ze erop zetten kost twee minuten. Het gaat niet om schuld, maar om zien wat er echt gebeurt. Als we één versie kiezen terwijl er twee zijn, mist de verbetering later de helft van het werk.”',
          rubric: [
            'Neemt de tijdsdruk serieus',
            'Haalt de schuldvraag weg',
            'Legt het risico uit van één versie kiezen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een brown-papersessie voorbereidt en leidt.',
      terms: [
        {
          term: 'Brown paper',
          def: 'Een lang vel papier op de muur waarop een groep met geeltjes een proces van links naar rechts tekent.',
        },
        {
          term: 'Huidige situatie',
          def: 'Hoe het proces nu echt loopt, ook waar dat afwijkt van de procedure.',
        },
        {
          term: 'Gewenste situatie',
          def: 'Hoe het proces na de verbetering moet lopen; volgt na de huidige situatie.',
        },
        {
          term: 'Overdracht',
          def: 'Het moment waarop werk van de ene afdeling of persoon naar de andere gaat.',
        },
        {
          term: 'Zwembaan',
          def: 'Een rij op de kaart voor één afdeling of rol, zodat je ziet wie wat doet.',
        },
        {
          term: 'Wachttijd',
          def: 'De tijd dat werk ligt te wachten tot iemand het oppakt, bijvoorbeeld op een handtekening.',
        },
      ],
    },
    {
      id: 'pm.formats.design',
      gist: 'Een sessie ontwerp je met afwegingen over groepsgrootte, duur en zaal of online, en je lost het tweerollenprobleem op door iemand anders te laten faciliteren.',
      title: 'Ontwerpkeuzes voor een sessie',
      pre: [
        {
          q: 'Een proces wordt door 18 mensen op drie vestigingen uitgevoerd, twee uur reizen van elkaar. De sponsor wil één brown-papersessie in één zaal. Wat is het grootste probleem?',
          options: [
            'Het papier van drie tot vijf meter is te kort voor drie vestigingen',
            'Eén muur trekt zes tot twaalf mensen en de groep moet ervoor reizen',
            'De sponsor kan bij één vestiging de opening doen, niet bij de rest',
            'Er is te weinig tijd om de kaart dezelfde dag schoon te tekenen',
          ],
          answer: 'Eén muur trekt zes tot twaalf mensen en de groep moet ervoor reizen',
          why: 'Eén muur trekt zes tot twaalf mensen; een grotere groep valt in subgroepen of in stilte, en de reistijd komt erbij. Papierlengte en schoontekenen zijn geen knelpunt.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Groepsgrootte, duur en voorwerk',
          teach: [
            'Een sessie is een reeks afwegingen. Groepsgrootte: zes tot twaalf werkt rond één muur; meer mensen betekent subgroepen of twee sessies. Duur: houd één blok tot ongeveer drie uur; beter twee korte sessies dan één van zes uur. De kosten reken je in persoonsuren: deelnemers maal uren.',
            'Voorwerk (pre-work): een korte taak vooraf, bijvoorbeeld elk de eigen stappen op geeltjes, scheelt tijd in de zaal maar wordt niet door iedereen gedaan.',
          ],
          why: [
            'Rond een muur bereikt iedereen het papier en hoort iedereen elkaar. Bij een grotere groep praten sommigen niet meer mee. Na enkele uren neemt de concentratie af, en werk dat dan nog volgt, wordt minder goed.',
            'Wat iedereen alleen kan, hoeft niet in de zaal. Maar voorwerk dat niet iedereen doet, geeft een ongelijk startpunt, dus reken er in je planning niet blind op.',
          ],
          simpler: [
            'Denk aan een gezelschapsspel: aan een gewone tafel doet iedereen mee, bij een veel te grote groep zwijgen sommigen. En na een hele dag spelen is iedereen moe, twee kortere avonden werken beter.',
            'Denk aan een leesclub waar iedereen het hoofdstuk thuis leest. Op de avond kan het gesprek meteen beginnen. Maar heeft een deel het niet gelezen, dan moet er toch iets worden uitgelegd.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'remote',
          title: 'Zaal, online of hybride',
          teach: [
            'Een online sessie (remote session) draait op een digitaal whiteboard met timer en stemmen, bijvoorbeeld Miro of Mural (geen aanbeveling), in blokken van hooguit 90 minuten. Je hebt dan iemand nodig die de tool bedient. Bij een hybride sessie zit iedereen op een eigen scherm.',
            'De sponsor in de zaal toont belang en versnelt besluiten; erbuiten praten mensen vrijer. Laat de sponsor openen en bij het slot terugkomen.',
          ],
          why: [
            'Achter een scherm verslapt de aandacht sneller dan in een zaal, en een tool bedienen vraagt zelf aandacht. Korte blokken en een aparte bediener houden de sessie op gang.',
            'Een sponsor die aanwezig is, laat zien dat het ertoe doet en kan meteen beslissen. Maar mensen zwijgen vaak over wat de baas niet wil horen, dus zijn aanwezigheid kan de eerlijkheid dempen.',
          ],
          simpler: [
            'Denk aan een online les van een hele dag: na een tijdje kijkt iedereen weg. Een korte les met een hulpje dat het scherm deelt en de chat bijhoudt, houdt de groep erbij.',
            'Denk aan een familiediner waar opa een toost uitbrengt en dan weggaat. Iedereen weet dat het ertoe doet, en praat daarna vrijer zonder dat hij meeluistert.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'tworole',
          title: 'Facilitator en deskundige tegelijk',
          teach: [
            'Het tweerollenprobleem (two-role problem): je bent facilitator én inhoudelijk deskundige, en stuurt dan zonder het te merken. Los het op door iemand anders te laten faciliteren, of door hardop te zeggen wanneer je even uit de rol stapt om inhoud in te brengen. Gebruik het niet om je eigen antwoord door te drukken.',
          ],
          why: [
            'Wie veel weet, heeft een mening en laat die ongemerkt doorklinken in vragen en volgorde. De groep volgt een deskundige dan eerder dan het eigen idee. Hardop benoemen maakt zichtbaar wanneer je als deskundige spreekt.',
          ],
          simpler: [
            'Denk aan een gids die ook zelf wil kiezen waar de wandeling heen gaat. Hij stuurt de groep naar zijn favoriete pad zonder dat iemand het ziet. Zegt hij: nu loop ik even als gewone wandelaar mee, dan weet iedereen waar hij staat.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'format',
          title: 'Het juiste sessieformat',
          teach: [
            'Het sessieformat (session format) kies je voor de situatie. Brown paper past niet bij te veel mensen, een proces van vijf stappen, een groep die alleen online kan, of gevoelige gegevens over personen. Gebruik dan een digitaal bord, een gesprek of anonieme cijfers.',
            'Beschrijven twee mensen een ander proces? Kies niet wie gelijk heeft. Zet beide versies op de kaart in twee kleuren, vraag hoe vaak elke voorkomt en ga zo nodig kijken op de vloer.',
          ],
          why: [
            'Een brown paper werkt dankzij de muur, de geeltjes en een groep van het juiste formaat. Ontbreekt een van die voorwaarden, dan werkt het middel niet en kies je een ander.',
            'Wie kiest, maakt de verliezer onzichtbaar en de kaart armer. Beide versies tonen en tellen hoe vaak ze voorkomen laat de werkelijkheid beslissen, niet de hoogste of de luidste stem.',
          ],
          simpler: [
            'Denk aan een klusser die niet elke klus met een hamer doet. Voor een kleine schroef pakt hij de schroevendraaier. Past het gereedschap niet bij het werk, dan gaat er iets stuk.',
            'Denk aan twee strandwachten die het oneens zijn over welk stuk strand het drukst is. Je kiest niet wie gelijk heeft: je telt de badgasten per stuk en loopt zo nodig zelf over het strand.',
          ],
          example: {
            kind: 'faded',
            text: 'Een proces voor het plannen van onderhoud wordt uitgevoerd door 18 mensen op drie vestigingen, zes per vestiging. De sponsor wil “een sessie waarin we het proces vastleggen en verbeteren”. Reistijd tussen de vestigingen is twee uur. Een van de vestigingen werkt in ploegen. Je bent zelf ook deskundige over het systeem waarin het onderhoud wordt vastgelegd.',
            ask: 'Kies groepsgrootte, vorm, aantal sessies en rollen. Wat doe je met jezelf als deskundige?',
            reveal: 'Niet één grote sessie. Drie lokale brown-papersessies van zes mensen op de eigen vestiging, op een tijdstip dat bij de ploegen past, elk drie uur. Daarna één online sessie van 90 minuten met twee of drie vertegenwoordigers per vestiging om de drie kaarten op een digitaal bord naast elkaar te leggen en de verschillen te bespreken.\n\nRollen: iemand van elke vestiging scribent; jij faciliteert de online sessie en laat de lokale sessies door de teamleiders leiden na een korte instructie, zodat je niet je eigen antwoord stuurt. De sponsor opent de online sessie en komt voor het slot terug.',
          },
          ask: [
            'r3',
            'r4',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dan houden we gewoon één grote sessie met iedereen.”',
      recall: [
        {
          q: 'Je faciliteert een sessie over het onderhoudsproces en kent het systeem daarvan beter dan iedereen in de zaal. Waar loop je risico op?',
          options: [
            'Dat de deelnemers jou als neutraal ervaren en daardoor te weinig zeggen',
            'Dat de sponsor en jij een eigen doel met de sessie hebben',
            'Dat je de groep naar jouw antwoord stuurt, zonder het te merken',
            'Dat twee deelnemers tegelijk het woord willen en de rest zwijgt',
          ],
          answer: 'Dat je de groep naar jouw antwoord stuurt, zonder het te merken',
          why: 'Wie facilitator en deskundige is, voegt onbedoeld eigen antwoorden toe in plaats van het proces te leiden: het tweerollenprobleem. Laat iemand anders faciliteren of zeg hardop wanneer je uit de rol stapt.',
        },
        {
          q: 'Tien collega’s werken in drie landen en kunnen alleen online samenkomen. Hoe breng je het proces van hun werk het best in kaart?',
          options: [
            'Op een digitaal bord met zwembanen, in blokken van hooguit 90 minuten',
            'Brown paper op één vestiging, met de rest via een camera in de zaal',
            'Met een vragenlijst per afdeling, waarna jij zelf de kaart tekent',
            'Met tien losse interviews, waarna jij één kaart opstelt',
          ],
          answer: 'Op een digitaal bord met zwembanen, in blokken van hooguit 90 minuten',
          why: 'Brown paper vraagt een muur en een groep in één ruimte; online gebruik je een digitaal bord. Een camera in de zaal maakt de anderen tweederangs, en vragenlijsten of interviews laten de groep het zelf niet zien.',
        },
        {
          q: 'De sponsor wil een sessie van 3 uur met 14 deelnemers. Hoeveel persoonsuren kost die sessie?',
          number: 42,
          tolerance: 1,
          unit: 'uur',
          hint: 'Vermenigvuldig het aantal deelnemers met de duur van de sessie in uren.',
          why: '14 × 3 = 42 persoonsuren.',
        },
        {
          q: 'In de brown-papersessie beschrijven een planner en een werkvoorbereider dezelfde stap verschillend en geen van beiden geeft toe. Wat doe je?',
          options: [
            'Je laat de hoogste in rang kiezen, dan is het meteen duidelijk',
            'Je laat de groep stemmen en volgt de meerderheid',
            'Je stopt de sessie tot de twee het onderling eens zijn',
            'Je zet beide versies op de kaart en vraagt hoe vaak elke voorkomt',
          ],
          answer: 'Je zet beide versies op de kaart en vraagt hoe vaak elke voorkomt',
          why: 'Beide versies zichtbaar maken laat zien waar het verschil zit, zonder dat iemand gezichtsverlies lijdt. Kies je zelf een winnaar, dan beslis je over inhoud die jij niet kent.',
        },
        {
          q: 'Je overweegt een brown paper voor een groep. Wanneer past dat format niet? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De sponsor wil de sessie openen',
            'Er komen veel meer mensen dan rond een muur passen',
            'Het proces heeft vijf stappen',
            'Het proces heeft zeven rollen',
            'De groep werkt op afstand en komt online samen',
          ],
          answers: [
            'Er komen veel meer mensen dan rond een muur passen',
            'Het proces heeft vijf stappen',
            'De groep werkt op afstand en komt online samen',
          ],
          why: 'Te veel mensen, een heel kort proces en een groep die online werkt passen niet bij een brown paper. Een sponsor die opent of zeven rollen zijn geen bezwaar.',
        },
        {
          q: 'Koppel elke situatie aan de keuze die je als ontwerper maakt.',
          kind: 'match',
          pairs: [
            [
              'Een groep van veertien mensen',
              'Subgroepen of twee sessies',
            ],
            [
              'Een sessie die zes uur zou duren',
              'Twee korte sessies',
            ],
            [
              'Deelnemers in drie landen',
              'Een online sessie op een digitaal bord',
            ],
            [
              'Jij bent ook de deskundige',
              'Iemand anders laten faciliteren',
            ],
          ],
          why: 'Elke situatie heeft een afweging: te grote groepen splits je, te lange sessies verdeel je, verspreide deelnemers gaan online en de deskundige geeft het faciliteren uit handen.',
        },
      ],
      practice: [
        {
          q: 'Je plant een online sessie van vier uur voor tien mensen op een digitaal bord. Wat doe je het best?',
          options: [
            'Je laat hem in één blok lopen met een korte pauze',
            'Je doet de sessie zelf en bedient ook de tool',
            'Je kort hem in tot twee blokken zonder pauze',
            'Je verdeelt hem in blokken van hooguit 90 minuten en vraagt iemand de tool te bedienen',
          ],
          answer: 'Je verdeelt hem in blokken van hooguit 90 minuten en vraagt iemand de tool te bedienen',
          why: 'Online werk je in blokken van hooguit 90 minuten, met iemand die de tool bedient. Eén lang blok of alles zelf doen laat aandacht wegvallen.',
        },
      ],
      situation: {
        scene: 'Je wordt gevraagd een proces te laten vastleggen waarbij de sponsor zelf in de zaal wil zitten. Je weet dat de medewerkers dan minder vrij praten, omdat hun afdeling vaak de schuld krijgt van vertragingen.',
        ask: 'Wat stel je de sponsor voor?',
        model: '“Uw aanwezigheid laat zien dat dit belangrijk is. Mag ik voorstellen dat u de sessie opent met wat u wilt bereiken en daarna vertrekt? U komt terug voor het slot, als de groep laat zien wat ze gevonden heeft. Dan praten de mensen vrij en hoort u het resultaat meteen.”',
        rubric: [
          'Erkent de waarde van de aanwezigheid van de sponsor',
          'Stelt een rol voor bij opening en slot',
          'Beschermt de openheid van de groep',
        ],
        pushback: {
          lines: [
            '“Ik wil weten wat ze echt zeggen. Ik ga niet weg.”',
            '“Als ze iets te verbergen hebben, wil ik dat weten.”',
          ],
          model: '“Dat begrijp ik. Wat ze zeggen laat ik u zien als geordende kaart, zonder namen; dat is meer dan u hoort als u erbij zit, want dan houden ze zich in. Als u toch wilt blijven, zou ik u vragen alleen te luisteren en niet te reageren. Welke van de twee wilt u?”',
          rubric: [
            'Neemt de behoefte aan inzicht serieus',
            'Biedt twee concrete opties',
            'Legt het effect op openheid uit',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je voor een situatie de groepsgrootte, de vorm en de rollen van een sessie kiest.',
      terms: [
        {
          term: 'Tweerollenprobleem',
          def: 'Facilitator en inhoudelijk deskundige tegelijk zijn, waardoor je de groep onbedoeld stuurt.',
        },
        {
          term: 'Voorwerk',
          def: 'Een korte taak die deelnemers vóór de sessie doen, zodat er in de zaal tijd overblijft.',
        },
        {
          term: 'Online sessie',
          def: 'Een sessie op afstand, meestal op een digitaal bord met timer en stemfunctie.',
        },
        {
          term: 'Sessieformat',
          def: 'De vorm van een sessie die je kiest voor de situatie, zoals brown paper, digitaal bord of gesprek.',
        },
      ],
    },
    {
      id: 'pm.formats.facilitation',
      gist: 'Faciliteren begint met het contracteren van de uitkomst met de sponsor; je blijft neutraal over het antwoord en zorgt dat de uitkomst een eigenaar heeft.',
      title: 'Faciliteren als vak',
      pre: [
        {
          q: 'Een sponsor vraagt: “Kun je een sessie leiden waarin iedereen het eens wordt met mijn plan?” Wat doe je eerst?',
          options: [
            'Je zegt ja en ontwerpt de sessie zo dat de groep naar het plan toe werkt',
            'Je zegt meteen nee: een plan dat vaststaat verdient geen sessie',
            'Je zegt ja en bereidt een sterke presentatie voor die het plan verkoopt',
            'Je vraagt eerst wat er echt open staat en wat de sessie moet opleveren',
          ],
          answer: 'Je vraagt eerst wat er echt open staat en wat de sessie moet opleveren',
          why: 'Zonder te weten wat open is, weet je niet of er iets te faciliteren valt. Staat alles vast, dan noem je het een presentatie; nee zeggen kan, maar pas na die vraag.',
        },
      ],
      parts: [
        {
          id: 'contract',
          title: 'Eerst een contract',
          teach: [
            'Faciliteren begint voor de sessie met een contract. Spreek met de sponsor af waar de sessie over gaat; dat heet uitkomst contracteren (contracting the outcome): wat staat vast, wat is open, wat gebeurt er met de uitkomst en wie beslist. Leg het op een pagina vast. Staat alles vast, dan is het geen werksessie maar een presentatie, en noem je het zo.',
          ],
          why: [
            'Een groep die denkt mee te beslissen terwijl alles al vaststaat, voelt zich bedrogen en haakt af. Vooraf vastleggen wat open is, geeft de sponsor en de groep dezelfde verwachting.',
          ],
          simpler: [
            'Denk aan een stel dat de keuken laat verbouwen en de kinderen om hun mening vraagt. Zijn de kastjes al besteld, zeg dat dan. Mogen ze nog de kleur kiezen, vraag dat dan, en zeg wie het laatste woord heeft.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'neutral',
          title: 'Neutraal blijven',
          teach: [
            'Neutraliteit (neutrality) betekent dat je het proces leidt en het antwoord niet stuurt. Je kunt dat breken met een sturende vraag, een eigen geeltje, of de volgorde waarin je mensen aan het woord laat. Heb je een belang, zeg het of draag de sessie over.',
          ],
          why: [
            'Een groep leest elk signaal van de leider. Een vraag met een voorkeur erin of de volgorde van de sprekers geeft het antwoord weg, en dan volgt de groep jou in plaats van het eigen idee.',
          ],
          simpler: [
            'Denk aan een quizmaster die bij een vraag net iets te lang naar het juiste antwoord kijkt. De kandidaten merken het en kiezen dat antwoord. Het spel is niet meer eerlijk, zonder dat iemand het zegt.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'iaf',
          title: 'Een kader voor je vak',
          teach: [
            'De IAF-competenties van de International Association of Facilitators noemen zes gebieden: samenwerkende klantrelaties opbouwen, passende groepsprocessen plannen, een deelnemende omgeving scheppen en vasthouden, de groep naar passende en bruikbare uitkomsten leiden, vakkennis opbouwen en onderhouden, en een positieve professionele houding voorleven. Gebruik ze als checklist voor je eigen praktijk.',
          ],
          why: [
            'Met een lijst gebieden kun je per gebied nagaan of je het doet, in plaats van op gevoel te oordelen. Zo zie je ook waar je zelf blinde vlekken hebt, zonder dat een ander je beoordeelt.',
          ],
          simpler: [
            'Denk aan een rij-instructeur met een lijst waarop staat wat je moet kunnen: invoegen, parkeren, remmen. Aan zo’n lijst controleer je jezelf, ook als de examinator niet naast je zit.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'safety',
          title: 'Veiligheid bij een eerlijke kaart',
          teach: [
            'Een eerlijke procesbeschrijving maakt teams kwetsbaar: overdrachten, wachttijden en omwegen wijzen snel naar mensen. Weeg wie voor de eerlijkheid betaalt. Zorg voor psychologische veiligheid (psychological safety): het gevoel dat je risico mag nemen zonder afgestraft te worden. Dat doe je met regels: het gaat over het proces, niet over personen, er staan geen namen in de uitkomst en vooraf is afgesproken wie het papier straks ziet.',
          ],
          why: [
            'Wie vreest dat een fout aan zijn naam blijft hangen, laat die liever weg. Regels die personen buiten de kaart houden, halen die angst weg, en dan komt het echte proces op tafel.',
          ],
          simpler: [
            'Denk aan een klas waar niemand durft te vertellen wat er misgaat, omdat de namen in het verslag komen. Zeg je vooraf dat het over de klas gaat en niet over wie, dan komt er opeens veel op tafel.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'owner',
          title: 'Wie bezit de uitkomst',
          teach: [
            'Wie bezit de uitkomst erna? Een uitkomst zonder eigenaar sterft. Noem de eigenaar vooraf en spreek af wanneer die terugkomt met een antwoord.',
            'Wanneer haal je een externe facilitator? Als jij zelf deel van het probleem bent, als je de inhoud te goed kent om neutraal te blijven, of als de hiërarchie of de spanning (een reorganisatie, een conflict) te hoog is. Dan is een buitenstaander veiliger voor iedereen.',
          ],
          why: [
            'Een uitkomst is pas klaar als iemand er iets mee doet. Zonder eigenaar is niemand verantwoordelijk, en verwatert elk idee in de drukte van het werk.',
            'Wie zelf bij het probleem hoort of de inhoud te goed kent, kan niet neutraal blijven, hoe goed hij het ook bedoelt. Een buitenstaander heeft geen belang en wordt makkelijker vertrouwd.',
          ],
          simpler: [
            'Denk aan een plant die je bij je buren achterlaat tijdens de vakantie. Zonder duidelijke afspraak wie hem water geeft, staat hij straks dor in de zon.',
            'Denk aan een ruzie tussen buren waar je zelf ook belang bij hebt. Hoe eerlijk je ook bent, ze vertrouwen je niet. Een buitenstaander zonder belang kan wel de ruzie beoordelen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een sponsor bij een maakbedrijf vraagt je een workshop te leiden die “het nieuwe organogram bevestigt”. De directie heeft het organogram al vastgesteld. Er zijn 25 medewerkers uitgenodigd. De sponsor zegt: “Het moet vooral het gevoel geven dat ze er deel van waren.”',
            ask: 'Wat spreek je af voordat je ja zegt?',
            reveal: 'Vraag wat nog open is. Het organogram staat vast; dat noem je dan ook zo. Wat wel open kan zijn is de invoering: de overgang, de taakverdeling in de teams, wat mensen nodig hebben. Voorstel: een sessie over “hoe voeren we de nieuwe indeling in”, met een uitkomst en een eigenaar, in plaats van een workshop die bevestigt.\n\nLeg vast wat er met de uitkomst gebeurt, wie beslist en wanneer de sponsor terugkoppelt. Als de sponsor volhoudt dat alleen bevestiging gewenst is, bied je een informatiebijeenkomst aan en weiger je de naam workshop. Zo voorkom je schijninspraak: mensen om meningen vragen terwijl de uitkomst al vaststaat.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Doe maar een sessie, dan komt er vanzelf draagvlak.”',
      recall: [
        {
          q: 'Je krijgt een sessie voor 25 medewerkers en de sponsor wil “vooral dat ze erbij betrokken zijn”. Wat leg je met de sponsor vast voordat je ja zegt?',
          options: [
            'Wat vaststaat en wat open is, wat er met de uitkomst gebeurt, wie beslist',
            'De opbouw van de dag, de werkvorm per blok en wie de sessie leidt',
            'Wie er komen, hoe lang de sessie duurt en wie de uitnodiging verstuurt',
            'Welke uitkomst de sponsor wil en hoe jij de groep daarheen leidt',
          ],
          answer: 'Wat vaststaat en wat open is, wat er met de uitkomst gebeurt, wie beslist',
          why: 'Het contract zegt waar de groep invloed op heeft en waar niet. De agenda en de uitnodiging komen daarna; en een gewenste uitkomst vooraf afspreken maakt van de sessie een voorstelling.',
        },
        {
          q: 'Je bent facilitator en hebt een voorkeur voor één van de drie opties op het bord. Wat doe je?',
          options: [
            'Je houdt je voorkeur voor je en vraagt gericht door op de opties die je zelf aanspreken',
            'Je plakt je voorkeur als geeltje bij de rest, dan is het even zichtbaar als de rest',
            'Je zegt dat je een voorkeur hebt, of draagt de sessie over aan iemand anders',
            'Je laat de groep stemmen en noemt je voorkeur als eerste, zodat het open is',
          ],
          answer: 'Je zegt dat je een voorkeur hebt, of draagt de sessie over aan iemand anders',
          why: 'Neutraliteit breek je met een eigen geeltje, een sturende vraag of de volgorde van sprekers. Heb je een belang, zeg het dan hardop of draag de sessie over.',
        },
        {
          kind: 'best',
          q: 'Bij een reorganisatie moeten twee teams in één sessie elkaars beslissingen vertrouwen, en jij schreef het ontwerp van de nieuwe indeling zelf. Wat is de beste keuze?',
          options: [
            'Zelf faciliteren en de rollen vooraf hardop benoemen',
            'Een externe facilitator vragen, want je bent deel van het probleem',
            'De sponsor laten faciliteren, want zijn gezag houdt de spanning laag',
            'Een collega-projectleider laten faciliteren die het project ook kent',
          ],
          answer: 'Een externe facilitator vragen, want je bent deel van het probleem',
          close: 'Zelf faciliteren en de rollen vooraf hardop benoemen',
          why: 'Ben je zelf deel van het probleem en is de spanning hoog, dan is een buitenstaander veiliger voor iedereen. Zelf faciliteren met hardop benoemde rollen kan bij lagere spanning, maar niet hier.',
        },
        {
          q: 'Je wilt je eigen praktijk als facilitator naast een professioneel kader leggen, ook als niemand je sessie observeert. Wat gebruik je daarvoor volgens deze les?',
          options: [
            'Het contract met de sponsor, dat vastlegt wat de sessie moet opleveren',
            'Het onderzoek van Edmondson naar psychologische veiligheid in teams',
            'De rollen uit de werksessie: facilitator, eigenaar en scribent',
            'De zes competentiegebieden van de IAF, als checklist voor je praktijk',
          ],
          answer: 'De zes competentiegebieden van de IAF, als checklist voor je praktijk',
          why: 'De IAF is de beroepsvereniging van facilitators en haar zes competentiegebieden zijn bedoeld als checklist voor je eigen praktijk. Het contract regelt de sessie zelf, Edmondson gaat over teams en de rollen over wie wat doet in één sessie; geen van de drie toetst je eigen vak.',
        },
        {
          q: 'Koppel elke situatie aan wat je als facilitator doet.',
          kind: 'match',
          pairs: [
            [
              'Alles staat al vast',
              'Je noemt het een presentatie',
            ],
            [
              'Je hebt zelf een voorkeur voor een optie',
              'Je zegt het hardop of draagt de sessie over',
            ],
            [
              'Jij bent deel van het probleem',
              'Je haalt een externe facilitator',
            ],
            [
              'De kaart wijst snel naar mensen',
              'Je spreekt regels voor veiligheid af',
            ],
          ],
          why: 'Elke situatie heeft een eigen antwoord: vaststaande uitkomsten noem je presentatie, een eigen belang meld je, deel zijn van het probleem vraagt een buitenstaander en kwetsbaarheid vraagt regels.',
        },
        {
          q: 'Je spreekt het contract voor een sessie af met de sponsor. Wat leg je vast? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat vaststaat en wat open is',
            'Welke geeltjes de groep gebruikt',
            'Wat er met de uitkomst gebeurt',
            'Wie er beslist',
            'Hoeveel mensen de sponsor uitnodigt voor de sessie',
          ],
          answers: [
            'Wat vaststaat en wat open is',
            'Wat er met de uitkomst gebeurt',
            'Wie er beslist',
          ],
          why: 'Het contract legt vast wat vaststaat en wat open is, wat er met de uitkomst gebeurt en wie beslist. Geeltjes en aantallen uitgenodigden zijn uitvoering.',
        },
        {
          q: 'Je gaat een procesbeschrijving maken met een team waar fouten snel aan namen blijven hangen. Wat spreek je vooraf af?',
          options: [
            'Deelnemers noemen hun eigen fouten hardop in de groep',
            'De manager bepaalt achteraf wie welke stap fout deed',
            'Het papier blijft in de zaal hangen voor iedereen die langsloopt',
            'Het gaat over het proces, er staan geen namen in de uitkomst en vooraf is duidelijk wie het papier ziet',
          ],
          answer: 'Het gaat over het proces, er staan geen namen in de uitkomst en vooraf is duidelijk wie het papier ziet',
          why: 'Psychologische veiligheid bouw je met regels: proces in plaats van personen, geen namen in de uitkomst en vooraf afspraken over wie het papier ziet. De andere opties maken het juist onveiliger.',
        },
      ],
      practice: [
        {
          q: 'Je zegt midden in een sessie: “Ik denk dat optie B het sterkst is, wat vinden jullie?” Wat gaat hier mis?',
          options: [
            'Je vraagt te weinig mensen om hun mening over optie B',
            'Je stuurt het antwoord, want de groep volgt de leider in plaats van het eigen idee',
            'Je geeft de groep te weinig tijd om over optie B na te denken',
            'Je maakt de sessie langer dan de agenda toestaat',
          ],
          answer: 'Je stuurt het antwoord, want de groep volgt de leider in plaats van het eigen idee',
          why: 'Een vraag met jouw voorkeur erin geeft het antwoord weg. Neutraal blijven betekent het proces leiden zonder het antwoord te sturen.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder vraagt je een sessie te leiden over “ideeën voor de nieuwe werkwijze”. Je vermoedt dat de nieuwe werkwijze al is gekozen en dat de sessie vooral draagvlak moet scheppen.',
        ask: 'Wat zeg je tegen de directeur?',
        model: '“Graag. Om het goed te doen, wil ik weten welk deel nog open is, zodat we de mensen alleen over dat deel om ideeën vragen. Wat is al besloten, en wat gebeurt er met wat zij zeggen? Als de keuze vaststaat, noemen we het een toelichting met ruimte voor vragen, en laten we de sessie over de invoering gaan.”',
        rubric: [
          'Vraagt wat open is en wat vaststaat',
          'Vraagt wat er met de uitkomst gebeurt',
          'Biedt een eerlijke naam en inhoud voor de sessie',
        ],
        pushback: {
          lines: [
            '“Laat de naam maar. Ik wil gewoon dat ze meepraten.”',
            '“Dit gaat te veel gedoe worden. Ik wil het eenvoudig.”',
          ],
          model: '“Meepraten werkt alleen als ze merken dat het telt. Als we vragen om ideeën over iets dat al vaststaat, merken ze dat en haken ze af, ook voor een volgende keer. Een duidelijke naam en één open vraag kost een kwartier voorbereiding en voorkomt dat u het vertrouwen kwijtraakt.”',
          rubric: [
            'Erkent het doel van meepraten',
            'Legt het effect op vertrouwen uit',
            'Houdt de extra inspanning klein',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je met een sponsor afspreekt voordat je een sessie accepteert en wanneer je een externe facilitator inschakelt.',
      terms: [
        {
          term: 'Uitkomst contracteren',
          def: 'Met de sponsor vooraf afspreken wat vaststaat, wat open is, wat er met de uitkomst gebeurt en wie beslist.',
        },
        {
          term: 'Neutraliteit',
          def: 'Het proces leiden zonder het antwoord te sturen; een belang meld je of draag je over.',
        },
        {
          term: 'IAF-competenties',
          def: 'De zes competentiegebieden van de International Association of Facilitators, bruikbaar als checklist.',
        },
        {
          term: 'Psychologische veiligheid',
          def: 'Het gedeelde gevoel dat je fouten kunt toegeven en het oneens kunt zijn zonder daarvoor gestraft te worden (Edmondson).',
        },
      ],
    },
    {
      id: 'pm.formats.diverge',
      gist: 'Houd verzamelen en kiezen gescheiden: schrijf eerst stil om productieblokkade te voorkomen, kies daarna, of laat de eigenaar beslissen als het antwoord bekend is.',
      title: 'Eerst veel ideeën, dan kiezen',
      pre: [
        {
          q: 'Een team van acht zoekt ideeën om de wachttijd aan een klantenbalie te verkorten. Wat werkt vaak beter dan iedereen om de beurt een idee laten noemen?',
          options: [
            'Eén ervaren collega laten opschrijven wat hij denkt dat werkt',
            'Eerst een paar minuten ieder voor zich opschrijven, dan delen',
            'De groep een uur laten discussiëren over de beste oplossing',
            'Een idee beoordelen zodra het is genoemd, zodat zwakke ideeën snel afvallen',
          ],
          answer: 'Eerst een paar minuten ieder voor zich opschrijven, dan delen',
          why: 'Eerst alleen schrijven houdt ideeën vast die anders tijdens het wachten op je beurt verdwijnen. Meteen beoordelen snijdt ideeën af voordat ze zijn uitgewerkt.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Eerst verzamelen, dan kiezen',
          teach: [
            'Creatief groepswerk heeft twee slagen, die je gescheiden houdt: eerst divergeren (breed verzamelen), dan convergeren (kiezen). Wie al tijdens het verzamelen oordeelt, snijdt ideeën af voordat ze zijn uitgewerkt. Osborn (Applied Imagination, 1953) gaf twee principes: oordeel uitstellen (deferring judgment) en streven naar veel ideeën. Soms zie je een lijst van vier regels; die wordt verschillend verwoord, dus houd het bij deze twee.',
          ],
          why: [
            'Een half uitgewerkt idee overleeft een oordeel zelden: de bedenker houdt het dan voor zich. Hoe meer ideeën er liggen, hoe groter de kans dat er een sterk idee tussen zit.',
          ],
          simpler: [
            'Denk aan een tuinman die eerst zaait en pas later wiedt. Wie al tijdens het zaaien elk zaadje beoordeelt en weggooit, houdt bijna niets over dat kan groeien. Zaai dus ruim, en kies pas daarna welke planten blijven staan.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'blocking',
          title: 'Waarom een open ronde faalt',
          teach: [
            'Een open brainstorm heeft een probleem: er praat er maar één tegelijk. De anderen wachten op hun beurt, houden hun idee vast, vergeten het of laten het varen. Dat heet productieblokkade (production blocking). Diehl en Stroebe (1987) vonden in hun experimenten dat dit het grootste deel verklaarde van waarom groepen minder ideeën opleveren dan even veel mensen die apart werken. Angst voor een oordeel en meeliften speelden een kleinere rol. Zeg toch “vaak” en niet “altijd”: het hangt af van de groep en de taak.',
          ],
          why: [
            'Praten kan maar één voor één. Een idee dat moet wachten, is bij de beurt vergeten of lijkt niet meer de moeite waard.',
          ],
          simpler: [
            'Denk aan een winkel met één kassa. Alle klanten staan klaar met hun mandje, maar er kan er maar één tegelijk afrekenen. De rest staat te wachten, ook al waren ze zo klaar.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'silent',
          title: 'Stil schrijven en clusteren',
          teach: [
            'Stil schrijven (silent writing, ook brainwriting) lost dat op. Iedereen schrijft vijf minuten alleen ideeën op geeltjes. Daarna deel je ze, groepeer je gelijke ideeën en geef je de groepen een naam: clusteren (affinity grouping). Stille mensen tellen mee en een hoge functie stuurt minder.',
          ],
          why: [
            'Omdat iedereen tegelijk schrijft, hoeft niemand op een beurt te wachten. De ideeën staan op papier voordat iemand praat, dus een hoge functie kan ze niet meer sturen.',
          ],
          simpler: [
            'Denk aan een groepsuitje waar iedereen eerst zijn eigen wens op een briefje zet, voordat de groep gaat kiezen. Het briefje ligt er dan al, ook van wie zacht praat. Daarna leg je gelijke wensen bij elkaar.',
          ],
          example: {
            kind: 'worked',
            text: 'Een team van acht bij een netbeheerder zoekt ideeën om de wachttijd aan de klantenbalie te verkorten. De cijfers zijn voorbeeldcijfers.\n\nEerst een open ronde van 20 minuten: iedereen noemt om de beurt een idee, de manager zit erbij. Resultaat: 11 ideeën, vooral van drie mensen. Twee ideeën worden meteen afgeschoten.\n\nDaarna stil schrijven: 5 minuten, ieder alleen. Resultaat: 32 geeltjes, van alle acht mensen. Je clustert ze in zes groepen. Wat anders is: meer ideeën in minder tijd, ook van de stille mensen, en geen oordeel tijdens het verzamelen.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'when',
          title: 'Wanneer een groep, wanneer niet',
          teach: [
            'Een groepsmethode helpt als je veel invalshoeken of kennis nodig hebt, of als mensen het resultaat moeten dragen. Laat één persoon gewoon beslissen als het antwoord al bekend is, het besluit van die persoon is, of de vraag eenvoudig of dringend is. Vraag je een groep om ideeën terwijl het besluit al genomen is, dan is dat nep: mensen merken het.',
          ],
          why: [
            'Een groep kost de tijd van veel mensen tegelijk. Dat loont als de groep iets toevoegt: kennis, of steun die een besluit van één persoon niet geeft.',
          ],
          simpler: [
            'Denk aan een huisbaas die de huurders vraagt welke kleur de hal moet krijgen, terwijl de verf al op de muur zit. De huurders voelen dat meteen. Een vraag is alleen eerlijk als het antwoord nog open ligt.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Laten we even brainstormen, roep maar wat.”',
      recall: [
        {
          q: 'Een open ronde levert minder ideeën op dan acht mensen die apart werken. Wat verklaart dat volgens Diehl en Stroebe het grootste deel?',
          options: [
            'Angst voor een oordeel: mensen houden ideeën in uit vrees voor kritiek',
            'Meeliften: sommigen laten het denken aan anderen over',
            'Te veel ideeën tegelijk: de groep kan ze niet meer verwerken',
            'Productieblokkade: wie wacht op zijn beurt raakt zijn idee kwijt',
          ],
          answer: 'Productieblokkade: wie wacht op zijn beurt raakt zijn idee kwijt',
          why: 'In een open ronde praat er één tegelijk; wie wacht, vergeet of laat zijn idee vallen. Angst voor een oordeel en meeliften speelden een kleinere rol.',
        },
        {
          q: 'Osborn gaf twee principes voor het verzamelen van ideeën die deze les aanhoudt. Welke twee zijn dat?',
          options: [
            'Oordeel uitstellen en streven naar zo veel mogelijk ideeën',
            'Ideeën meteen beoordelen en de zwakste direct schrappen',
            'Eerst stemmen op de beste ideeën en daarna uitwerken',
            'Eén idee tegelijk bespreken en de groep laten reageren voor het volgende',
          ],
          answer: 'Oordeel uitstellen en streven naar zo veel mogelijk ideeën',
          why: 'Oordeel uitstellen en veel ideeën nastreven houden de verzamelfase open. Direct beoordelen sluit die juist af. De vier regels die je soms ziet worden verschillend verwoord, dus houd het bij deze twee.',
        },
        {
          q: 'Een open ronde levert in 20 minuten 12 ideeën op, stil schrijven in 5 minuten 30. Hoeveel ideeën per minuut levert stil schrijven op?',
          number: 6,
          tolerance: 0.1,
          unit: 'ideeën per minuut',
          hint: 'Deel het aantal geschreven ideeën door de duur van het stille schrijven in minuten.',
          why: '30 ideeën / 5 minuten = 6 ideeën per minuut.',
        },
        {
          q: 'De afdelingsmanager vraagt of hij een sessie moet houden om te kiezen op welke dag het weekoverleg is. Het is zijn besluit en het antwoord ligt voor de hand. Wat zeg je?',
          options: [
            'Ja, om de betrokkenheid van het team te vergroten',
            'Ja, want zonder groepssessie draagt niemand het besluit',
            'Nee: het antwoord ligt voor de hand en het besluit is van hem',
            'Nee, want een groep levert slechtere besluiten dan één ervaren persoon',
          ],
          answer: 'Nee: het antwoord ligt voor de hand en het besluit is van hem',
          why: 'Een groepsmethode kost tijd; is het antwoord bekend en het besluit van één persoon, dan beslist die gewoon. Dat groepen slechter beslissen is niet wat de les zegt.',
        },
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            [
              'Productieblokkade',
              'Wie op zijn beurt wacht, verliest zijn idee',
            ],
            [
              'Stil schrijven',
              'Ieder schrijft tegelijk ideeën op geeltjes, zonder te praten',
            ],
            [
              'Clusteren',
              'Gelijke ideeën groeperen en de groep een naam geven',
            ],
            [
              'Oordeel uitstellen',
              'Ideeën pas beoordelen als het verzamelen klaar is',
            ],
          ],
          why: 'Elk begrip beschrijft een stap in het verzamelen: wat het bremst, wat het oplost en hoe je het daarna ordent.',
        },
        {
          q: 'Wanneer is een groepsmethode de moeite waard? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het antwoord is al bekend bij de eigenaar',
            'Je hebt veel invalshoeken of veel kennis nodig',
            'Mensen moeten het resultaat straks zelf dragen',
            'De vraag is eenvoudig of dringend',
            'Het besluit is nog niet genomen en de uitkomst ligt open',
          ],
          answers: [
            'Je hebt veel invalshoeken of veel kennis nodig',
            'Mensen moeten het resultaat straks zelf dragen',
            'Het besluit is nog niet genomen en de uitkomst ligt open',
          ],
          why: 'Een groep loont bij veel kennis, bij draagvlak en bij een open uitkomst. Is het antwoord bekend, of de vraag eenvoudig of dringend, dan beslist één persoon.',
        },
      ],
      practice: [
        {
          q: 'Tijdens het verzamelen van ideeën zegt een manager bij elk voorstel: “Dat werkt hier nooit.” Wat doe je als facilitator?',
          options: [
            'Je laat de kritiek staan, want een idee dat dit niet overleeft is toch zwak',
            'Je vraagt de manager het oordeel te bewaren tot het kiezen, en je verzamelt verder',
            'Je sluit het verzamelen af en gaat meteen kiezen',
            'Je bespreekt het idee eerst met de manager voor het volgende aan bod komt',
          ],
          answer: 'Je vraagt de manager het oordeel te bewaren tot het kiezen, en je verzamelt verder',
          why: 'Oordelen tijdens het verzamelen snijdt ideeën af voordat ze zijn uitgewerkt. Het oordeel hoort bij het kiezen, dus verzamel je eerst verder.',
        },
      ],
      situation: {
        scene: 'Je leidt een korte ideeënsessie bij een maakbedrijf. De afdelingsmanager begint al na twee minuten commentaar te geven: “Dat hebben we geprobeerd, dat werkt niet.” De anderen worden stil.',
        ask: 'Wat doe je?',
        model: '“Dank voor uw ervaring; die heb ik straks nodig. Voor nu vraag ik iedereen om vijf minuten stil ideeën op te schrijven, zonder ze te beoordelen. Daarna kiezen we samen en kijken we naar wat al geprobeerd is. Zo verliezen we geen ideeën die misschien met een kleine wijziging wel werken.”',
        rubric: [
          'Erkent de ervaring van de manager',
          'Zet de twee slagen van divergeren en convergeren in',
          'Biedt een concrete werkwijze met tijd',
        ],
        pushback: {
          lines: [
            '“We hebben hier geen tijd voor geeltjes. Zeg maar wat je wilt weten.”',
            '“Jullie verspillen mijn tijd met dit gedoe.”',
          ],
          model: '“Ik begrijp dat u weinig tijd hebt. Vijf minuten stil schrijven kost minder dan een open ronde, en u krijgt meer ideeën. Daarna hoort u alles in een kwartier, geordend op thema. U hoeft alleen straks te kiezen.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Laat zien dat de methode tijd bespaart',
            'Geeft de manager een duidelijke taak',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je ideeën eerst stil laat schrijven en pas daarna kiest.',
      terms: [
        {
          term: 'Brainstorm',
          def: 'Een groepsronde om veel ideeën te verzamelen, zonder ze meteen te beoordelen.',
        },
        {
          term: 'Stil schrijven',
          def: 'Ideeën eerst alleen opschrijven en pas daarna delen, ook wel brainwriting genoemd.',
        },
        {
          term: 'Clusteren',
          def: 'Gelijke ideeën bij elkaar leggen en de groepen een naam geven.',
        },
        {
          term: 'Oordeel uitstellen',
          def: 'Ideeën niet beoordelen terwijl je ze nog verzamelt, zodat ze kunnen groeien.',
        },
        {
          term: 'Productieblokkade',
          def: 'Het verlies aan ideeën doordat mensen in een open ronde op hun beurt wachten.',
        },
      ],
    },
    {
      id: 'pm.formats.session',
      gist: 'Een ideeënsessie op een digitaal bord loopt van stil schrijven in verborgen modus naar stemmen; de top drie komt binnen een dag in het plan.',
      title: 'Een ideeënsessie op een digitaal bord',
      pre: [
        {
          q: 'Je leidt morgen een ideeënsessie van een half uur op een digitaal whiteboard met acht mensen. Wat bereid je vooraf voor?',
          options: [
            'Een presentatie van tien minuten over wat de afdeling al geprobeerd heeft',
            'Een lijst met eigen ideeën, voor als de groep vastloopt',
            'Eén vraag, een kader met vakken en de check dat iedereen kan bewerken',
            'Een agenda van een uur, omdat een online sessie meestal uitloopt',
          ],
          answer: 'Eén vraag, een kader met vakken en de check dat iedereen kan bewerken',
          why: 'Een voorbereid kader met één vraag houdt het tempo en laat de groep meteen werken; de dag van tevoren test je of iedereen kan bewerken. Eigen ideeën en een lange inleiding sturen de groep.',
        },
      ],
      parts: [
        {
          id: 'board',
          title: 'Het digitale bord klaarzetten',
          teach: [
            'Een digitaal whiteboard (online whiteboard) is een gedeeld bord waarop iedereen tegelijk geeltjes plakt. Veel tools, zoals Miro en Mural (geen aanbeveling), hebben een timer die de tijd per stap laat zien, een verborgen modus (private mode) die geeltjes voor de anderen verbergt en een stemfunctie die de stippen telt; de namen verschillen per tool.',
            'Voorbereiding: één vraag in de vorm “hoe kunnen we...?”, een kader met een vak per stap en korte instructies, en de dag van tevoren testen of iedereen kan bewerken en niet alleen kijken.',
          ],
          why: [
            'Alle geeltjes staan op één bord, dus niemand hoeft te wachten of door elkaar te praten. De timer houdt de tijd voor iedereen gelijk, en de verborgen modus bepaalt wanneer anderen jouw geeltjes zien.',
            'Een vak per stap en korte instructies geven iedereen dezelfde weg over het bord. Wie niet kan bewerken, merkt dat pas als de timer loopt en verliest dan zijn schrijftijd.',
          ],
          simpler: [
            'Denk aan een grote muurkrant in een klaslokaal waar iedereen tegelijk iets op plakt. Een wekker boven de deur laat iedereen zien hoe lang er nog is, en een scherm houdt een stukje verborgen tot de wekker gaat.',
            'Denk aan een vlieger oplaten met een groep kinderen. Je controleert vooraf of de touwtjes aan alle vliegers zitten en niet verward zijn. Dan kunnen de kinderen meteen rennen, en hoeft niemand te wachten terwijl jij knopen losmaakt.',
          ],
          ask: [
            'r4',
            'c0',
          ],
        },
        {
          id: 'steps',
          title: 'De sessie stap voor stap',
          teach: [
            'Een sessie van 30 minuten, stap voor stap. Welkom en regels, 3 minuten. Stil schrijven, 5 minuten, met de verborgen modus (private mode) aan: niemand ziet elkaars geeltjes tot de timer afloopt, zodat een eerste idee de rest niet stuurt. Lezen, 5. Clusteren, 7. Stemronde (voting round) met drie stippen per persoon, 3. De top drie krijgen een eigenaar en een datum, 5. Afsluiten, 2.',
          ],
          why: [
            'Elke stap is kort en heeft één taak, zodat de groep in beweging blijft. Het schrijven staat voor het lezen en stemmen, dus de ideeën zijn er voordat iemand ze kan sturen.',
          ],
          simpler: [
            'Denk aan een bakkerij die in een vaste volgorde werkt: kneden, laten rijzen, bakken, verpakken. Elke stap heeft zijn eigen tijd, en pas als de ene klaar is, begint de volgende.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ideeënsessie van 30 minuten bij een maakbedrijf: “hoe kunnen we de omsteltijd van lijn 3 verkorten?” Acht mensen, een digitaal bord.\n\nMinuut 0 tot 3: welkom, vraag, regels. 3 tot 8: stil schrijven met verborgen modus, 46 geeltjes. 8 tot 13: ieder leest zijn eigen geeltjes voor. 13 tot 20: clusteren in 9 groepen. 20 tot 23: stemronde, 8 × 3 = 24 stippen. 23 tot 28: de top drie krijgt een eigenaar en een datum. 28 tot 30: slotronde.\n\nNa de sessie gaan de top drie als acties in het plan.',
          },
          pictures: [
            {
              id: 'pm.formats.session.steps',
              alt: 'Tabel van een ideeënsessie van 30 minuten in zeven stappen, van welkom en regels tot afsluiten, met de minuten per stap.',
            },
          ],
          ask: [
            'r0',
            'r1',
            'r5',
          ],
        },
        {
          id: 'after',
          title: 'Binnen een dag in het plan',
          teach: [
            'Na afloop zet je de uitkomst binnen een dag in het plan: de top drie als acties met eigenaar en datum, de rest als lijst voor later. Bewaar een afbeelding van het bord. Een idee zonder eigenaar of datum raakt snel vergeten.',
          ],
          why: [
            'Een idee blijft leven zolang iemand er verantwoordelijk voor is. Een eigenaar en een datum zetten het in een agenda, terwijl de sessie nog vers is.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje op de koelkast. Staat er niet bij wie het haalt en wanneer, dan blijft het hangen. Zet je er een naam en een dag bij, dan komt het in iemands week.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'room',
          title: 'Zonder tool: 1-2-4-All',
          teach: [
            'Als je geen tool hebt, werkt 1-2-4-All uit Liberating Structures in een zaal: eerst alleen, dan in tweetallen, in viertallen en met de hele groep, in ongeveer 12 minuten.',
          ],
          why: [
            'Eerst denkt ieder alleen, dan wisselen twee mensen uit, dan vier, dan de hele groep. Zo groeit elk idee mee in steeds grotere groepen voordat één stem de rest kan sturen.',
          ],
          simpler: [
            'Denk aan een sneeuwbal die je door de sneeuw rolt: hij begint klein en wordt bij elke ronde groter. Zo groeit een idee mee, van één persoon tot de hele groep.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Na de sessie hadden we een mooi bord, maar niemand deed er iets mee.”',
      recall: [
        {
          q: 'Tijdens het stille schrijven van vijf minuten staat de verborgen modus aan. Wat voorkom je daarmee?',
          options: [
            'Dat een deelnemer per ongeluk het geeltje van een ander verwijdert',
            'Dat een eerste zichtbaar idee de ideeën van de anderen stuurt',
            'Dat de facilitator de geeltjes beoordeelt voordat de groep ze leest',
            'Dat de sponsor ziet wie de meeste ideeën heeft ingebracht',
          ],
          answer: 'Dat een eerste zichtbaar idee de ideeën van de anderen stuurt',
          why: 'Zonder verborgen modus kopieert of stuurt een eerste zichtbaar idee de anderen. De modus gaat niet over rang, maar over de volgorde van denken.',
        },
        {
          q: 'In je sessie krijgen tien deelnemers elk 3 stippen voor de stemronde. Hoeveel stippen deel je in totaal uit?',
          number: 30,
          tolerance: 1,
          unit: 'stippen',
          hint: 'Vermenigvuldig het aantal mensen met het aantal stippen per persoon.',
          why: '10 × 3 = 30 stippen.',
        },
        {
          q: 'De sessie is om half drie afgelopen en de top drie staat op het bord. Wat gebeurt er daarna met die drie?',
          options: [
            'Ze blijven als lijst op het bord staan en het team kiest in de volgende sessie wie ze oppakt',
            'Ze krijgen in de sessie een eigenaar, maar het plan wordt na de volgende stuurgroep bijgewerkt',
            'Ze worden eerst in een tweede sessie uitgewerkt en gaan daarna naar het plan',
            'Ze komen binnen een dag in het plan, met eigenaar en datum',
          ],
          answer: 'Ze komen binnen een dag in het plan, met eigenaar en datum',
          why: 'Binnen een dag gaat de top drie als acties met eigenaar en datum in het plan; de rest wordt een lijst voor later. Een idee zonder eigenaar of datum raakt snel vergeten.',
        },
        {
          q: 'Je hebt geen tool en moet in een zaal in ongeveer twaalf minuten ideeën verzamelen van twaalf mensen, zonder dat één stem de rest stuurt. Welke werkvorm past?',
          options: [
            '1-2-4-All: eerst alleen, dan in paren, viertallen en met de hele groep',
            'Een open ronde waarin ieder om de beurt een idee noemt en jij opschrijft',
            'Een stille schrijfronde van twintig minuten, waarna jij alle ideeën voorleest',
            'Een stemming met handopsteken na een korte inleiding',
          ],
          answer: '1-2-4-All: eerst alleen, dan in paren, viertallen en met de hele groep',
          why: '1-2-4-All laat mensen eerst alleen en in kleine groepjes denken voordat de hele groep praat, in ongeveer een kwartier. De open ronde brengt de productieblokkade terug; een stemming verzamelt geen ideeën.',
        },
        {
          q: 'Koppel elk onderdeel van het digitale bord aan wat het doet.',
          kind: 'match',
          pairs: [
            [
              'Timer',
              'Laat voor iedereen zien hoeveel tijd een stap duurt',
            ],
            [
              'Verborgen modus',
              'Houdt geeltjes onzichtbaar voor de anderen',
            ],
            [
              'Stemfunctie',
              'Telt de stippen van de deelnemers',
            ],
            [
              'Kader met vakken',
              'Geeft elke stap een eigen plek op het bord',
            ],
          ],
          why: 'Elk onderdeel regelt iets anders: de tijd, wie wat ziet, het tellen en de plek van elke stap.',
        },
        {
          q: 'Zet de stappen van de sessie in de goede volgorde, na de welkomstronde.',
          kind: 'order',
          items: [
            'Stil schrijven',
            'Lezen',
            'Clusteren',
            'Stemronde',
            'De top drie krijgen een eigenaar en een datum',
          ],
          why: 'Eerst komen de ideeën, dan het ordenen, dan het kiezen en als laatste de afspraken.',
        },
      ],
      practice: [
        {
          q: 'De dag voor de sessie blijkt dat een deelnemer het bord kan zien maar er niets op kan plakken. Wat doe je?',
          options: [
            'Je laat hem in de sessie meekijken en zijn ideeën achteraf mailen',
            'Je schrapt hem van de uitnodiging, want het bord is voor bewerkers',
            'Je wacht tot de sessie begint, want de timer geeft hem de tijd er wel bij',
            'Je laat zijn rechten aanpassen en test het opnieuw met hem',
          ],
          answer: 'Je laat zijn rechten aanpassen en test het opnieuw met hem',
          why: 'Wie niet kan bewerken, merkt dat pas als de timer loopt en verliest dan zijn schrijftijd. Testen vooraf voorkomt dat.',
        },
      ],
      situation: {
        scene: 'Je leidt een online ideeënsessie. Na de stemronde staan er twee ideeën bovenaan die door een senior manager zijn bedacht. Een van de deelnemers zegt in de chat: “Natuurlijk, die kozen ze al.”',
        ask: 'Wat doe je?',
        model: '“Dank voor die opmerking. Dit zijn de uitkomsten van de stemronde, anoniem. Ik laat nu zien hoeveel stippen elk idee kreeg en welke ideeën uit het stille schrijven kwamen. Als iemand vindt dat iets onderbelicht blijft, zet ik het nu terug op het bord voordat we eigenaren kiezen.”',
        rubric: [
          'Neemt de opmerking serieus zonder defensief te worden',
          'Maakt de stemuitslag transparant',
          'Biedt ruimte om te herstellen voor de keuze',
        ],
        pushback: {
          lines: [
            '“De stemming is toch niet anoniem; je ziet wie waar stemt.”',
            '“Ik stem niet meer mee als het toch al vaststaat.”',
          ],
          model: '“Goed dat je dit zegt. Ik zet de stemmen om naar een anonieme weergave en doe de ronde opnieuw als je dat wilt. Er staat niets vast; de top drie krijgen vandaag eigenaren, maar de sponsor besluit pas na deze sessie wat ze met de uitkomst doen.”',
          rubric: [
            'Erkent de zorg over anonimiteit',
            'Biedt een oplossing in de tool',
            'Is eerlijk over wat vaststaat en wat niet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een ideeënsessie van 30 minuten op een digitaal bord inricht.',
      terms: [
        {
          term: 'Digitaal whiteboard',
          def: 'Een gedeeld online bord waarop meerdere mensen tegelijk geeltjes plakken en groeperen.',
        },
        {
          term: 'Verborgen modus',
          def: 'Een stand waarin je eigen geeltjes voor anderen verborgen blijven tot de facilitator ze toont.',
        },
        {
          term: 'Timer',
          def: 'Een zichtbare klok op het bord die elk blok begrenst, zodat de sessie op tempo blijft.',
        },
        {
          term: 'Stemronde',
          def: 'Een ronde waarin iedereen een vast aantal stippen krijgt om de beste ideeën te kiezen.',
        },
        {
          term: '1-2-4-All',
          def: 'Een werkvorm uit Liberating Structures: alleen, in tweetallen, in viertallen en met de hele groep, in ongeveer 12 minuten.',
        },
      ],
    },
    {
      id: 'pm.formats.decide',
      gist: 'Kies het besluitformat naar wie het besluit bezit, en naar gewicht en tempo; vraag niet om ideeën als de keuze al vaststaat.',
      title: 'Wie beslist, en hoe',
      pre: [
        {
          q: 'Een groep van negen heeft met stippen tien ideeën gerangschikt. Wie beslist welk idee wordt uitgevoerd?',
          options: [
            'De groep, want de meeste stippen laten zien wat de groep wil',
            'De facilitator, omdat die de sessie leidde en de stippen telde',
            'De besluiteigenaar, volgens de besluitvorm die de groep vooraf heeft afgesproken',
            'Het idee met de meeste stippen, anders was stemmen niet nodig geweest',
          ],
          answer: 'De besluiteigenaar, volgens de besluitvorm die de groep vooraf heeft afgesproken',
          why: 'Het besluitrecht ligt bij een eigenaar; de groep adviseert of besluit alleen als de eigenaar dat vooraf heeft gezegd. Stippen tonen een voorkeur, geen besluit, en de facilitator beslist niet over de inhoud.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Vier besluitvormen',
          teach: [
            'Kies het besluitformat naar wie het besluit bezit. Vier vormen. Adviesbesluit (advice process): de eigenaar vraagt advies aan wie het raakt en wie er verstand van heeft, en besluit dan zelf; de eigenaar moet luisteren, niet volgen. Consent: het besluit gaat door als niemand een beargumenteerd bezwaar heeft; de term komt uit de sociocratie. Meerderheid (majority): meer dan de helft kiest. Consensus: iedereen kan ermee leven.',
          ],
          why: [
            'Elke vorm legt het besluit ergens anders neer: bij de eigenaar, bij de groep zonder bezwaar, bij meer dan de helft of bij iedereen. Hoe breder de steun die je eist, hoe meer tijd het kost.',
          ],
          simpler: [
            'Denk aan een groep die een pizza bestelt. Degene die de bestelling doet, luistert naar ieders smaak en kiest zelf. Of de pizza wordt besteld als niemand echt bezwaar heeft. Of de meeste stemmen winnen. Of ze praten door tot iedereen blij is.',
          ],
          pictures: [
            {
              id: 'pm.formats.decide.forms',
              alt: 'Tabel van vier besluitvormen: adviesbesluit, consent, meerderheid en consensus, met hoe het besluit in elke vorm valt.',
            },
          ],
          ask: [
            'r0',
            'r1',
            'c0',
          ],
        },
        {
          id: 'weight',
          title: 'Kiezen naar gewicht en tempo',
          teach: [
            'Kies naar gewicht en tempo. Klein en terug te draaien: de eigenaar beslist na een snelle vraag. Groter, maar nog terug te draaien: consent of een meerderheid. Moeilijk terug te draaien en raakt veel mensen: consent van wie het raakt, of een adviesbesluit met echte inbreng. Consensus is het traagst; reserveer het voor besluiten waar steun echt nodig is. Een besluitvorm (decision rule) zeg je vóór het gesprek, niet erna.',
          ],
          why: [
            'Een besluit kost meer naarmate het moeilijker terug te draaien is en meer mensen raakt, dus eis je dan meer inbreng. De regel vooraf voorkomt dat de groep achteraf ruzie krijgt over de regel zelf.',
          ],
          simpler: [
            'Denk aan een pen kiezen en een auto kopen. Een pen kies je zelf, snel, want een verkeerde keuze kost weinig. Een auto kies je pas na overleg met wie erin gaat rijden.',
          ],
          example: {
            kind: 'faded',
            text: 'Vier besluiten in één project bij een maakbedrijf:\n1. Op welke dag houdt het team het weekoverleg?\n2. Welke kleuren krijgt het planbord?\n3. Welke werkinstructie gebruikt het team voor het verpakken van orders, die elke maand kan worden bijgesteld?\n4. Gaat een afdeling over op ploegendienst?',
            ask: 'Kies per besluit een besluitformat en zeg wie in de zaal moet zitten.',
            reveal: '1. De teamleider beslist na een snelle peiling in de chat; klein en terug te draaien. 2. Een meerderheid via stippen door het team, twee minuten; het raakt hun dagelijks werk en is makkelijk te herzien. 3. Consent van het team: de teamleider legt een voorstel voor en vraagt wie een beargumenteerd bezwaar heeft. Het raakt ieders dagelijks werk, maar de instructie is goed bij te stellen. 4. Dit besluit ligt niet bij de groep: de directie beslist, na inbreng van de medewerkers, en de ondernemingsraad heeft bij werktijden een formele rol; vraag na wat wettelijk geldt.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'crowd',
          title: 'Dominante stemmen en besluitnotities',
          teach: [
            'Een dominante stem en hiërarchie in de zaal vragen om een aanpak. Laat eerst stil schrijven en simultaan stemmen, zodat niemand de anderen volgt. Laat de hoogste in rang als laatste spreken. Nodig stille mensen bij naam uit. Anonieme stemmen helpen als mensen afhankelijk zijn van elkaars oordeel.',
            'Neem een besluit buiten de zaal in een besluitnotitie: een korte tekst met wat er is besloten, door wie en waarom.',
          ],
          why: [
            'Wie als laatste spreekt, kan niet meer sturen wat de anderen zeggen. En stemmen op hetzelfde moment haalt het kijken naar de ander weg: wat je kiest, kies je zelf.',
            'Een opgeschreven besluit staat vast, ook als mensen zich het gesprek anders herinneren. Zo kan niemand later zeggen dat het anders was besproken.',
          ],
          simpler: [
            'Denk aan een spel waarbij iedereen op een signaal tegelijk naar iemand wijst. Niemand kan nog afkijken naar de luidste of belangrijkste in de zaal.',
            'Denk aan het logboek van een schip. De kapitein schrijft kort op wat er is besloten en waarom. Later kan iedereen teruglezen wat er is gekozen.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'fixed',
          title: 'Als het besluit al vaststaat',
          teach: [
            'Houd geen sessie als het besluit al genomen is. Om ideeën vragen terwijl de keuze vaststaat, is nep: mensen merken het. Zeg dan wat vaststaat en wat open is, en maak het een toelichting of een vraag over de invoering. Als je advies vraagt, zeg dan ook dat het advies is en wie beslist. Zo houd je het vertrouwen.',
          ],
          why: [
            'Mensen vergelijken de uitkomst met wat ze zelf zagen aankomen. Zien ze dat hun inbreng niets veranderde, dan geloven ze een volgende vraag niet meer.',
          ],
          simpler: [
            'Denk aan een kind dat mag kiezen tussen broccoli en spruitjes, terwijl het gerecht al op tafel staat. Het kind merkt dat de keuze nep is. Zeg liever wat vaststaat en vraag alleen naar wat nog open ligt.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “We stemmen er gewoon over, dan is het eerlijk.”',
      recall: [
        {
          q: 'Een team van zeven kiest tussen twee roosters. Eén collega zegt: “Ik zou het niet kiezen, maar ik heb geen bezwaar dat het werk hindert.” Telt dat bij consent als instemming?',
          options: [
            'Nee: bij consent moet iedereen het voorstel zijn eerste keus noemen',
            'Ja: consent vraagt geen beargumenteerd bezwaar, geen enthousiasme',
            'Nee: bij consent moeten twee derde van de aanwezigen het voorstel steunen',
            'Ja, maar dan beslist de eigenaar zelf, want consent is een adviesbesluit',
          ],
          answer: 'Ja: consent vraagt geen beargumenteerd bezwaar, geen enthousiasme',
          why: 'Consent vraagt dat niemand een beargumenteerd bezwaar heeft, dat is minder dan consensus (iedereen kan ermee leven) en iets anders dan een meerderheid of een adviesbesluit.',
        },
        {
          q: 'Een groep van 9 teamleden kiest met een meerderheid tussen twee indelingen van het planbord. Hoeveel stemmen heb je minimaal nodig voor een meerderheid?',
          number: 5,
          tolerance: 0.1,
          unit: 'stemmen',
          hint: 'Een meerderheid is meer dan de helft; bepaal de helft en ga naar het eerstvolgende hele getal erboven.',
          why: 'Meer dan de helft van 9 is meer dan 4,5. Dus minimaal 5.',
        },
        {
          q: 'De directie heeft de verhuizing van de afdeling al besloten, maar wil de medewerkers laten meedenken over de invoering. Wat zeg je aan het begin van de sessie?',
          options: [
            'Dat het nog bespreekbaar is, zodat mensen vrij durven te denken',
            'Niets over het besluit, zodat de sessie over ideeën kan gaan',
            'Dat hun ideeën in de notulen komen, zodat er niets verloren gaat',
            'Wat vaststaat, wat open is en wie over de invoering beslist',
          ],
          answer: 'Wat vaststaat, wat open is en wie over de invoering beslist',
          why: 'Zo weet de groep waar haar inbreng telt, en dat bewaart het vertrouwen. Alles open noemen of zwijgen over het besluit levert schijninspraak op, notulen alleen geven geen invloed.',
        },
        {
          kind: 'best',
          q: 'Als directeur beslis je over de leverancier van een machine die tien jaar meegaat. Onderhoud, inkoop, financiën en operators raken het allemaal. Welke besluitvorm is hier de beste?',
          options: [
            'Een adviesbesluit: je vraagt de vier afdelingen om advies en besluit zelf',
            'Een meerderheid onder de vier afdelingen, zodat het snel is afgehandeld',
            'Een eigen besluit na een snelle vraag in de chat, zoals bij het weekoverleg',
            'Consensus: het besluit wacht tot de vier afdelingen erachter staan',
          ],
          answer: 'Een adviesbesluit: je vraagt de vier afdelingen om advies en besluit zelf',
          close: 'Consensus: het besluit wacht tot de vier afdelingen erachter staan',
          why: 'Moeilijk terug te draaien en met veel betrokkenen vraagt echte inbreng, en jij bent de eigenaar: een adviesbesluit waarbij je luistert en dan zelf beslist. Consensus is het traagst en bewaar je voor besluiten waar steun van iedereen echt nodig is; hier beslist de directeur, dus past een adviesbesluit beter. Een meerderheid of een snelle vraag is te licht.',
        },
        {
          q: 'Koppel elke situatie aan de besluitvorm die erbij past.',
          kind: 'match',
          pairs: [
            [
              'Klein en terug te draaien',
              'De eigenaar beslist na een snelle vraag',
            ],
            [
              'Groter, maar nog terug te draaien',
              'Consent of een meerderheid',
            ],
            [
              'Moeilijk terug te draaien en veel mensen geraakt',
              'Consent van wie het raakt, of een adviesbesluit',
            ],
            [
              'Steun is echt nodig',
              'Consensus',
            ],
          ],
          why: 'Hoe zwaarder en moeilijker terug te draaien het besluit is, hoe meer inbreng de vorm vraagt.',
        },
        {
          q: 'Welke maatregelen helpen als een dominante stem de zaal stuurt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Laat eerst stil schrijven',
            'Laat de dominante stem het gesprek openen',
            'Laat de hoogste in rang als laatste spreken',
            'Nodig stille mensen bij naam uit',
            'Vraag om handopsteken, zodat iedereen kan zien wie wat kiest',
          ],
          answers: [
            'Laat eerst stil schrijven',
            'Laat de hoogste in rang als laatste spreken',
            'Nodig stille mensen bij naam uit',
          ],
          why: 'Stil schrijven, de hoogste als laatste en stille mensen uitnodigen halen de sturing weg. Handopsteken laat mensen de ander volgen.',
        },
      ],
      practice: [
        {
          q: 'Een afdelingshoofd vraagt het team om advies over een nieuwe opstelling en zegt: “Ik hoor jullie, en daarna besluit ik.” Wat voor besluitvorm is dat?',
          options: [
            'Een adviesbesluit: ze moet het advies van de meerderheid volgen',
            'Een adviesbesluit: ze moet luisteren, maar hoeft het advies niet te volgen',
            'Consent: het besluit gaat door als niemand een bezwaar heeft',
            'Consensus: het besluit gaat door als iedereen het eens is',
          ],
          answer: 'Een adviesbesluit: ze moet luisteren, maar hoeft het advies niet te volgen',
          why: 'Bij een adviesbesluit vraagt de eigenaar advies en besluit zelf. Luisteren is verplicht, volgen niet.',
        },
      ],
      situation: {
        scene: 'Je werkt met een team bij een netbeheerder aan een keuze tussen twee systemen. Na een uur discussie dringt een senior engineer aan op een stemming. Twee teamleden zijn nog niet overtuigd.',
        ask: 'Wat stel je voor?',
        model: '“Voordat we stemmen, wil ik weten wie dit besluit mag nemen en hoe. Als het een besluit van de teamleider is, doen we een adviesronde en besluit hij. Als het de groep is, vraag ik de twee die nog twijfelen wat hun bezwaar is en of dat beargumenteerd is. Dan weten we of consent kan.”',
        rubric: [
          'Vraagt eerst wie beslist',
          'Biedt twee besluitvormen aan',
          'Neemt het bezwaar van de twijfelaars serieus',
        ],
        pushback: {
          lines: [
            '“Dit duurt te lang. Stemmen is eerlijk, een meerderheid beslist.”',
            '“Als we niet snel kiezen, kost het de planning.”',
          ],
          model: '“Een meerderheid kan prima, maar dan wel met een besluitvorm die we vooraf afspreken. Dat kost twee minuten. Als de twee twijfelaars straks de uitvoering moeten dragen, kost een afgedwongen keuze later meer tijd dan nu twee minuten naar hun bezwaar luisteren.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Houdt de meerderheid als optie open',
            'Koppelt het bezwaar aan de uitvoering',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je het besluitformat kiest naar wie het besluit bezit en hoe zwaar het is.',
      terms: [
        {
          term: 'Consent',
          def: 'Een besluit gaat door als niemand een beargumenteerd bezwaar heeft; de term komt uit de sociocratie.',
        },
        {
          term: 'Consensus',
          def: 'Een besluit waar iedereen mee kan leven, ook wie het niet de eerste keus vindt.',
        },
        {
          term: 'Adviesbesluit',
          def: 'De eigenaar vraagt advies aan wie het raakt en wie ervan weet, en besluit dan zelf.',
        },
        {
          term: 'Meerderheid',
          def: 'Meer dan de helft van de stemmen kiest; snel, maar de minderheid kan zich niet gehoord voelen.',
        },
        {
          term: 'Besluitvorm',
          def: 'De regel waarmee een groep besluit, vooraf afgesproken: eigenaar, consent, meerderheid of consensus.',
        },
      ],
    },
    {
      id: 'pm.formats.legitimacy',
      gist: 'Vermijd schijninspraak met een mandaat in de uitnodiging en terugkoppeling aan de groep; vraag steeds: wie beslist, en heeft die dat in deze zaal gezegd?',
      title: 'Legitimiteit en schijninspraak',
      pre: [
        {
          q: 'De directie heeft al gekozen voor een nieuwe organisatie, maar wil “het team laten meedenken”. Wat is het grootste risico?',
          options: [
            'Dat de directie de keuze moet heropenen en daardoor tijd verliest',
            'Dat mensen merken dat de uitkomst vaststond en minder gaan bijdragen',
            'Dat de sessie meer tijd kost dan de directie ervoor heeft uitgetrokken',
            'Dat de ondernemingsraad de sessies als formele inspraak telt',
          ],
          answer: 'Dat mensen merken dat de uitkomst vaststond en minder gaan bijdragen',
          why: 'Mensen zien snel of hun inbreng iets doet; zo niet, dan blijft de volgende uitnodiging onbeantwoord. Dat vertrouwen is het kapitaal dat een nepsessie opmaakt, ook voor de volgende projectleider.',
        },
      ],
      parts: [
        {
          id: 'theatre',
          title: 'Wat schijninspraak is',
          teach: [
            'Schijninspraak (consultation theatre) is om meningen vragen terwijl de uitkomst vaststaat. Mensen merken het: de uitkomst komt overeen met het plan van vóór de sessie en hun inbreng is nergens terug te zien. De prijs is groot. Ze gaan minder bijdragen en geloven een volgende uitnodiging niet meer. Vertrouwen is kapitaal; elke nepsessie neemt er een stuk van weg, ook voor de volgende projectleider.',
          ],
          why: [
            'Mensen leggen de uitkomst naast hun eigen inbreng. Komt er niets van terug, dan trekken ze de conclusie dat meepraten geen zin heeft, en dat nemen ze mee naar de volgende keer.',
          ],
          simpler: [
            'Denk aan een rechter die het vonnis al heeft opgeschreven terwijl de getuigen nog praten. De getuigen merken dat hun verhaal niets verandert, en komen een volgende keer niet meer.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'mandate',
          title: 'Het mandaat in de uitnodiging',
          teach: [
            'Voorkom het met een mandaat van de sessie (session mandate): wat de groep mag besluiten, adviseren of alleen horen. Zet dat in de uitnodiging: “advies aan X”, “besluit door de groep” of “informatie”.',
          ],
          why: [
            'Het mandaat zegt vooraf waar de inbreng van de groep terechtkomt. Wie dat weet, kan zelf inschatten hoeveel moeite het waard is, en voelt zich later niet bedrogen.',
          ],
          simpler: [
            'Denk aan een polsbandje bij een festival waarop staat wat je mag: in de zaal komen, ook backstage of zelfs de show regelen. Zo weet iedereen vooraf wat hij mag.',
          ],
          pictures: [
            {
              id: 'pm.formats.legitimacy.mandate',
              alt: 'Tabel van drie mandaten voor een sessie: informatie, advies aan X en besluit door de groep, met wat de groep dan mag.',
            },
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'prewire',
          title: 'De besluiteigenaar voorsorteren',
          teach: [
            'Sorteer de besluiteigenaar voor: spreek vooraf met die persoon af wat er met de uitkomst gebeurt, en laat die persoon de opening bijwonen. Voorsorteren is een belangrijke persoon vooraf bijpraten, zodat niemand in de zaal wordt verrast. Zeker bij een senior geldt: de eigenaar moet het in de zaal zelf zeggen, niet jij namens die persoon.',
          ],
          why: [
            'Zegt de eigenaar het zelf in de zaal, dan hoort de groep het van de enige die het kan beloven. Een boodschap van jou is een belofte van iemand anders, en die weegt minder.',
          ],
          simpler: [
            'Denk aan een gastheer die een belangrijke gast vooraf belt om te vragen wat die van de avond verwacht, en hem vraagt de avond zelf kort te openen. Zo weet iedereen wie er namens wie spreekt.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'loop',
          title: 'Terugkoppeling na de sessie',
          teach: [
            'Zorg voor terugkoppeling (closing the loop): de uitkomst bereikt de eigenaar binnen een afgesproken tijd en die komt binnen bijvoorbeeld twee weken terug met een antwoord. Wat is overgenomen, wat niet en waarom? Niet overnemen mag, mits uitgelegd. Zonder terugkoppeling heeft de sessie wel veel tijd gekost en geen vertrouwen opgeleverd.',
          ],
          why: [
            'Een uitleg laat zien dat de inbreng is gelezen en gewogen, ook als het antwoord nee is. Zonder die uitleg lijkt de inbreng verdwenen en vullen mensen zelf in waarom.',
          ],
          simpler: [
            'Denk aan een bestelling bij een webshop. Pas als je bericht krijgt dat het pakket onderweg is, weet je dat je bestelling gelezen is. Blijft het stil, dan vertrouw je de winkel de volgende keer minder.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'question',
          title: 'De vraag voor elke sessie',
          teach: [
            'De geloofwaardige vraag voor elke sessie: “Wie beslist, en heeft die dat in deze zaal gezegd?” Stel haar zelf, en laat haar stellen door wie je adviseert.',
            'Een formele rol voor medezeggenschap, zoals een ondernemingsraad, is iets anders dan een sessie; vraag na wat voor jouw situatie wettelijk geldt en reken sessies niet als vervanging.',
          ],
          why: [
            'Als je niet weet wie beslist, weet je ook niet wat de sessie kan opleveren. Wie het in de zaal heeft gezegd, heeft het ook echt toegezegd.',
            'Een formele rol rust op de wet en heeft eigen rechten en procedures. Een sessie geeft die rechten niet, dus kan ze ze ook niet vervangen.',
          ],
          simpler: [
            'Denk aan een timmerman die vraagt: wie bepaalt waar de kast komt te hangen, en heeft die dat hier gezegd? Zonder dat antwoord boor je gaten op de verkeerde plek.',
            'Denk aan een klachtenbrief naar de gemeente en een officiële bezwaarprocedure. Een brief kan waardevol zijn, maar vervangt de procedure niet die haar eigen rechten heeft.',
          ],
          example: {
            kind: 'faded',
            text: 'Een ondernemingsraad hoort dat een reorganisatie bij een maakbedrijf “samen met medewerkers is bedacht” in vier sessies. De raad ontdekt dat de directie de nieuwe indeling al had gekozen vóór de eerste sessie. Medewerkers die hebben meegedaan voelen zich gebruikt. Jij leidde de sessies.',
            ask: 'Wat had de projectleider moeten doen? En wat doe je nu?',
            reveal: 'Vooraf had je gevraagd wat nog open was. Stond de indeling vast, dan had je de sessies geen co-creatie genoemd maar informatie en invoering, en alleen open delen, zoals de overgang en de taakverdeling in de teams, aan de groep voorgelegd. Je had het mandaat in de uitnodiging gezet, de directie bij de opening laten zeggen wat er met de uitkomst gebeurt en binnen twee weken terugkoppelen.\n\nNu: erken het, leg feitelijk uit wat vast stond en wat open was, corrigeer het woord co-creatie en vraag wat nu nog open is. Meld het eerst aan de ondernemingsraad en aan de medewerkers die meededen, voordat zij het van anderen horen.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ze vragen onze mening, maar het is toch al besloten.”',
      recall: [
        {
          q: 'De uitkomst van een sessie met 30 medewerkers blijkt het plan van de directie van vóór de sessie, en hun inbreng is nergens terug te vinden. Wat is hier gebeurd?',
          options: [
            'Voorsorteren: de besluiteigenaar is vooraf bijgepraat over het voorstel',
            'Een mandaat: de groep mocht adviseren en de eigenaar heeft besloten',
            'Schijninspraak: om meningen gevraagd terwijl de uitkomst vaststond',
            'Terugkoppeling: de eigenaar kwam binnen twee weken met een antwoord terug',
          ],
          answer: 'Schijninspraak: om meningen gevraagd terwijl de uitkomst vaststond',
          why: 'Schijninspraak is om meningen vragen terwijl de uitkomst vaststaat: het plan van vóór de sessie komt eruit en de inbreng is niet terug te zien. Met een eerlijk mandaat en terugkoppeling was het advies zichtbaar geweest.',
        },
        {
          q: 'Je nodigt 20 medewerkers uit voor een sessie over een nieuw rooster, waarvan de directie de uitkomst als advies gebruikt. Wat zet je over het mandaat in de uitnodiging?',
          options: [
            'Dat de uitkomst advies is aan de directie, die er daarna over beslist',
            'Dat de groep samen het besluit neemt, zodat mensen zich gehoord voelen',
            'Dat de uitnodiging naar de hele afdeling gaat en de sessie een agenda heeft',
            'Dat de uitkomst informatie is, zodat de directie niets hoeft toe te zeggen',
          ],
          answer: 'Dat de uitkomst advies is aan de directie, die er daarna over beslist',
          why: 'Het mandaat zegt vooraf wat de groep mag besluiten, adviseren of alleen horen, hier: advies aan X. Het besluit aan de groep noemen terwijl de directie beslist, is precies wat schijninspraak maakt; alleen informatie zegt te weinig, want de directie gebruikt de uitkomst als advies.',
        },
        {
          q: 'Twee weken na de sessie heeft de directeur 12 van de 30 ideeën overgenomen. Wat doet hij volgens deze les het best om het vertrouwen te houden?',
          options: [
            'Hij stuurt de lijst met overgenomen ideeën rond, de rest is niet relevant',
            'Hij houdt een nieuwe sessie om de afgewezen ideeën opnieuw te bespreken',
            'Hij bedankt de deelnemers voor hun tijd en zegt dat de sessie waardevol was',
            'Hij laat de deelnemers weten wat is overgenomen, wat niet en waarom',
          ],
          answer: 'Hij laat de deelnemers weten wat is overgenomen, wat niet en waarom',
          why: 'Terugkoppeling laat zien dat de inbreng telde, ook als niet alles is overgenomen; niet overnemen mag, mits uitgelegd. Alleen de lijst of een bedankje laat de afgewezen ideeën zonder antwoord.',
        },
        {
          q: 'Een collega vraagt je een “meedenksessie” te leiden over een nieuwe indeling van het magazijn. Welke vraag stel je als eerste, voordat je de uitnodiging schrijft?',
          options: [
            'Hoeveel mensen komen er en past de sessie in de agenda’s van het team?',
            'Wie beslist hierover, en heeft die dat in deze zaal gezegd?',
            'Welk mandaat past, advies of besluit door de groep?',
            'Welke ideeën zijn al bedacht, zodat we daarop kunnen voortbouwen?',
          ],
          answer: 'Wie beslist hierover, en heeft die dat in deze zaal gezegd?',
          why: 'Deze vraag toetst of de sessie echt invloed heeft op een besluit; het besluitformat kiezen kan pas als je weet wie beslist. Opkomst en eerdere ideeën zijn uitvoering.',
        },
        {
          q: 'Koppel elk mandaat aan wat de groep dan mag.',
          kind: 'match',
          pairs: [
            [
              'Informatie',
              'De groep hoort wat er is besloten',
            ],
            [
              'Advies aan X',
              'De groep adviseert, X beslist',
            ],
            [
              'Besluit door de groep',
              'De groep beslist zelf',
            ],
          ],
          why: 'Het mandaat loopt van horen via adviseren naar besluiten. Het zegt wie beslist.',
        },
        {
          q: 'Wat doe je vooraf met de besluiteigenaar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Afspreken wat er met de uitkomst gebeurt',
            'Vooraf al laten instemmen met de uitkomst',
            'Vragen de opening bij te wonen',
            'Het mandaat zelf in de zaal laten noemen',
            'In de zaal namens die persoon vertellen wat die besluit',
          ],
          answers: [
            'Afspreken wat er met de uitkomst gebeurt',
            'Vragen de opening bij te wonen',
            'Het mandaat zelf in de zaal laten noemen',
          ],
          why: 'Afspraken vooraf en het zelf zeggen in de zaal maken het mandaat echt. De uitkomst vooraf laten goedkeuren is juist schijninspraak.',
        },
      ],
      practice: [
        {
          q: 'De eigenaar heeft besloten geen van de ideeën over te nemen en wil dat niet melden om gedoe te voorkomen. Wat adviseer je?',
          options: [
            'Zwijg over de uitkomst tot iemand ernaar vraagt, dan is er geen onrust',
            'Bedank de deelnemers en zeg dat de sessie waardevol was',
            'Meld het toch, met uitleg waarom; niet overnemen mag als je het uitlegt',
            'Houd een nieuwe sessie om dezelfde vraag nog eens te stellen',
          ],
          answer: 'Meld het toch, met uitleg waarom; niet overnemen mag als je het uitlegt',
          why: 'Niet overnemen mag, mits uitgelegd. Zonder uitleg blijft de inbreng zonder antwoord en vullen mensen zelf in waarom.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder vraagt je een sessie te leiden over “de nieuwe werkplekindeling”. Je hoort van de facilitymanager dat de indeling al is besteld. De directeur zegt: “Ik wil vooral dat het draagvlak krijgt.”',
        ask: 'Wat zeg je tegen de directeur?',
        model: '“Ik begrijp dat u draagvlak wilt, en dat maken we het best niet met een sessie waarvan de uitkomst al vaststaat; mensen merken dat. Wat is nog open, zoals de inrichting per afdeling of de overgang? Daarover vragen we hun advies. De rest leggen we uit. Wilt u zelf bij de opening zeggen wat er met hun inbreng gebeurt?”',
        rubric: [
          'Erkent het doel van draagvlak',
          'Scheidt wat vaststaat van wat open is',
          'Vraagt de eigenaar om het zelf te zeggen',
        ],
        pushback: {
          lines: [
            '“Als ik zeg dat het vaststaat, haken ze af.”',
            '“Doe maar gewoon een sessie, dan voelen ze zich gehoord.”',
          ],
          model: '“Eerlijk zeggen wat vaststaat kost u kortetermijnenthousiasme, maar wie later ontdekt dat het nep was, haakt voorgoed af. Als ik de open delen aan ze voorleg en binnen twee weken laat zien wat u ermee gedaan hebt, voelen ze zich echt gehoord. Mag ik dat zo opzetten?”',
          rubric: [
            'Neemt de angst voor afhaken serieus',
            'Zet kortetermijn tegenover langetermijnvertrouwen',
            'Stelt een concrete opzet voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat schijninspraak kost en hoe je een sessie een eerlijk mandaat geeft.',
      terms: [
        {
          term: 'Schijninspraak',
          def: 'Om meningen vragen terwijl de uitkomst al vaststaat, zodat mensen merken dat hun inbreng niet telt.',
        },
        {
          term: 'Terugkoppeling',
          def: 'De eigenaar komt binnen een afgesproken tijd terug met wat is overgenomen en wat niet, en waarom.',
        },
        {
          term: 'Mandaat van de sessie',
          def: 'Wat de groep mag besluiten, adviseren of alleen horen, vooraf in de uitnodiging gezet.',
        },
        {
          term: 'Besluiteigenaar',
          def: 'De persoon die het besluit neemt waar de sessie input voor levert.',
        },
      ],
    },
    {
      id: 'pm.formats.floor',
      gist: 'Buiten de vergaderzaal zie je wat er gebeurt: gembawalk en interviews in Define en Measure, demo in Improve, kaizen-event voor één gebied.',
      title: 'Vier werkvormen buiten de vergaderzaal',
      pre: [
        {
          q: 'Je start een verbeterproject op een productieafdeling die je niet kent. Wat helpt het meest om te zien wat er echt gebeurt?',
          options: [
            'Meelopen op de vloer, goed kijken naar het werk en daar vragen stellen',
            'De rapporten van het afgelopen jaar doornemen met de afdelingsmanager',
            'Een overleg met de medewerkers beleggen en laten vertellen wat er misgaat',
            'De afdelingsmanager in de vergaderzaal zijn knelpunten laten presenteren',
          ],
          answer: 'Meelopen op de vloer, goed kijken naar het werk en daar vragen stellen',
          why: 'Rapporten en overleg laten zien wat mensen zeggen; de vloer laat zien wat er gebeurt. Een overleg met medewerkers geeft wel inzicht, maar uit de tweede hand.',
        },
      ],
      parts: [
        {
          id: 'walk',
          title: 'De vloer en de gembawalk',
          teach: [
            'Rapporten en overleg laten zien wat mensen zeggen; de werkvloer laat zien wat er gebeurt. Een projectleider heeft vier werkvormen buiten de vergaderzaal: de gembawalk, de interviewronde, de demo en het kaizen-event. Elk heeft een doel, deelnemers, een duur en een opbrengst, en elk past bij een ander moment in de route.',
            'De gembawalk (gemba walk) is de vaste ronde van een leidinggevende over de vloer. Als projectleider loop je er een mee: kijken en vragen waar het werk gebeurt, voordat je iets doet. Het Lean Enterprise Institute omschrijft het als direct kijken en vragen om de huidige situatie te begrijpen vóór je handelt. Duur: 30 tot 60 minuten. Opbrengst: notities en een lijst vragen.',
          ],
          why: [
            'Wat mensen zeggen komt uit hun geheugen en gewoontes, en daar zitten gaten in. Op de vloer zie je het werk zelf, met alle omwegen die niemand meer noemt.',
            'Je ziet het werk zoals het is, voordat iemand het voor jou netjes maakt. Een vraag ter plekke krijgt meteen een antwoord waar je naar kunt wijzen.',
          ],
          simpler: [
            'Denk aan een routebeschrijving naar een huis en daarna zelf de straat inlopen. De beschrijving zegt rechtsaf, maar op straat zie je dat de weg is opengebroken. Alleen lopen laat dat zien.',
            'Denk aan een conservator die een museum beoordeelt door zelf door de zalen te lopen en bezoekers vragen te stellen, voordat een zaal wordt verbouwd. Eerst kijken, dan pas iets veranderen.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'talk',
          title: 'Gesprekken en de demo',
          teach: [
            'De interviewronde (interview round): losse gesprekken met mensen uit verschillende lagen. Acht tot tien gesprekken van 45 minuten; opbrengst: thema’s en citaten.',
            'De demo: het werkende resultaat laten zien aan de mensen die ermee gaan werken, op de plek waar ze het gebruiken; 30 tot 60 minuten; opbrengst: een lijst met reacties.',
          ],
          why: [
            'In een apart gesprek zegt iemand dingen die hij in een groep inslikt. Door verschillende lagen te spreken zie je waar het beeld van de een afwijkt van dat van de ander.',
            'Op de plek zie je meteen of iets werkt in de echte omstandigheden: de ruimte, het tempo en de handen die het gebruiken. Mensen reageren dan op het echte ding in plaats van op een plaatje.',
          ],
          simpler: [
            'Denk aan een journalist die voor een artikel losse mensen spreekt: een bakker, een leraar, een agent. Elk vertelt hetzelfde stuk straat anders, en samen krijg je het hele verhaal.',
            'Denk aan een pianostemmer die een piano in de concertzaal uitprobeert in plaats van in de werkplaats. In de werkplaats klinkt hij prima; in de zaal blijkt het geluid dun.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'event',
          title: 'Het kaizen-event en de opbrengsten',
          teach: [
            'Het kaizen-event: een team verbetert een paar dagen, vaak drie tot vijf, één gebied; opbrengst: een veranderd gebied en een opvolglijst. Het team probeert dingen ter plekke uit en past het gebied direct aan. Wat aan het eind nog niet af is, komt als actie op de opvolglijst.',
          ],
          why: [
            'Alle mensen die het gebied kennen en kunnen veranderen zijn erbij. Zo probeer je een idee ter plekke en stel je het bij, zonder op een volgende overlegronde te wachten. Wat niet af komt, krijgt op de opvolglijst een eigenaar.',
          ],
          simpler: [
            'Denk aan een verbouwdag in een buurthuis: een paar dagen lang werkt iedereen aan één kamer. Op het eind ziet de kamer er anders uit, en er hangt een lijstje met wat nog moet.',
          ],
          pictures: [
            {
              id: 'pm.formats.floor.four',
              alt: 'Tabel van de vier werkvormen buiten de vergaderzaal, gembawalk, interviewronde, demo en kaizen-event, met wat elk oplevert.',
            },
          ],
          ask: [
            'r2',
            'r4',
            'r5',
          ],
        },
        {
          id: 'when',
          title: 'Welke werkvorm wanneer',
          teach: [
            'Wanneer past welke werkvorm? Gembawalk en interviewronde aan het begin, in Define en Measure: leren wat er is. De demo in Improve: laten zien wat er gebouwd is. Het kaizen-event als een gebied begrepen is en een team het kan veranderen. Ze vullen elkaar aan: eerst kijken, dan vragen, dan bouwen en laten zien, dan met een team verbeteren.',
          ],
          why: [
            'Je kunt pas iets laten zien als het gebouwd is, en pas iets verbeteren als je het gebied begrijpt. Dus leer je eerst, dan bouw je, dan verbeter je met een team.',
          ],
          simpler: [
            'Denk aan een reisgids schrijven: je loopt eerst door de stad en praat met mensen, dan schrijf je een hoofdstuk, dan laat je het lezers lezen, en pas daarna verbeter je het samen met de redactie.',
          ],
          example: {
            kind: 'worked',
            text: 'De eerste tien weken van een verbeterproject bij een maakbedrijf met de vier werkvormen in volgorde.\n\nWeek 1: gembawalk van 45 minuten op twee ploegen met de ploegleider; opbrengst: een lijst met negen vragen. Week 2 en 3: interviewronde, negen gesprekken van 45 minuten. Week 4: terugkoppeling van de thema’s aan het team. Week 6 en 8: demo van het nieuwe planbord bij de lijn, voor de operators en de ploegleider; opbrengst: twaalf reacties, vijf aanpassingen. Week 9 en 10: een kaizen-event van vier dagen op de verpakkingsafdeling; opbrengst: een nieuwe opstelling en een opvolglijst van elf acties.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Kom het zelf eens kijken, dan snap je het.”',
      recall: [
        {
          q: 'In je eerste week loop je 45 minuten met de ploegleider over de vloer, je bekijkt het proces ter plekke, praat even met mensen en noteert zonder iets te veranderen. Welke werkvorm is dit?',
          options: [
            'Een demo: het werkende resultaat laten zien aan gebruikers',
            'Een gembawalk: ter plekke kijken en vragen waar het werk gebeurt',
            'Een interviewronde: losse gesprekken met mensen uit meerdere lagen',
            'Een kaizen-event: een team verbetert een paar dagen één gebied',
          ],
          answer: 'Een gembawalk: ter plekke kijken en vragen waar het werk gebeurt',
          why: 'Kijken en vragen waar het werk gebeurt, vóór je iets doet, is de gembawalk. Een interviewronde bestaat uit gesprekken en een demo of kaizen-event verandert al iets.',
        },
        {
          q: 'Je start op een afdeling die je niet kent en je weet nog niet wat de mensen vinden. Wanneer plan je de interviewronde?',
          options: [
            'Na de demo, om de reacties van de gebruikers te verzamelen',
            'Aan het eind, om te toetsen of het resultaat is overgekomen',
            'Vlak voor het kaizen-event, om het gebied te kiezen',
            'Aan het begin, om te leren wat er speelt',
          ],
          answer: 'Aan het begin, om te leren wat er speelt',
          why: 'Een interviewronde hoort bij het begin: je leert wat er speelt, voordat je iets bouwt of verbetert. Reacties op een resultaat verzamel je met een demo.',
        },
        {
          q: 'Een kaizen-event van vier dagen is afgelopen. Wat mag de sponsor verwachten dat er ligt?',
          options: [
            'Een rapport met aanbevelingen, dat de directie nog moet beoordelen',
            'Een nieuwe werkprocedure voor het hele bedrijf, die meteen geldt',
            'Een veranderd gebied en een opvolglijst met acties',
            'Een verbeterplan voor het volgende kwartaal, dat het team nog uitvoert',
          ],
          answer: 'Een veranderd gebied en een opvolglijst met acties',
          why: 'Een event verandert een gebied en laat acties achter voor na het event. Een rapport of plan is het resultaat van een overleg, niet van een event.',
        },
        {
          q: 'Het nieuwe planbord hangt klaar in een pilotcel. Waar laat je de operators het eerst zien?',
          options: [
            'Op de plek waar de gebruikers het resultaat gebruiken',
            'In de vergaderzaal op kantoor, met beamer en dia’s',
            'In de kantine tijdens de lunch, met een presentatie van het planbord',
            'Bij de sponsor op de afdeling, voordat de operators het zien',
          ],
          answer: 'Op de plek waar de gebruikers het resultaat gebruiken',
          why: 'Op de plek zie je meteen of het werkt voor de mensen die het gebruiken. Op kantoor of in de kantine reageren mensen op een plaatje, niet op het bord.',
        },
        {
          q: 'Koppel elke werkvorm buiten de vergaderzaal aan hoe die verloopt.',
          kind: 'match',
          pairs: [
            [
              'Gembawalk',
              'Je kijkt en vraagt ter plekke, voordat je iets verandert',
            ],
            [
              'Interviewronde',
              'Je spreekt mensen uit verschillende lagen apart',
            ],
            [
              'Demo',
              'Gebruikers proberen het werkende resultaat uit',
            ],
            [
              'Kaizen-event',
              'Een team verandert een paar dagen één gebied',
            ],
          ],
          why: 'Elke werkvorm heeft een eigen verloop: kijken, spreken, uitproberen of met een team veranderen.',
        },
        {
          q: 'Welke dingen horen bij een kaizen-event? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een team verbetert een paar dagen één gebied',
            'Het bestaat uit losse gesprekken met mensen uit verschillende lagen',
            'Het levert een veranderd gebied op',
            'Het levert een opvolglijst op',
            'Het laat een werkend resultaat zien aan gebruikers',
          ],
          answers: [
            'Een team verbetert een paar dagen één gebied',
            'Het levert een veranderd gebied op',
            'Het levert een opvolglijst op',
          ],
          why: 'Een event is een team dat een paar dagen één gebied verbetert, met een veranderd gebied en een opvolglijst als opbrengst. Losse gesprekken zijn een interviewronde, een resultaat laten zien is een demo.',
        },
      ],
      practice: [
        {
          q: 'Een collega zegt: “De cijfers in het rapport zijn duidelijk, een gembawalk voegt niets toe.” Wat antwoord je?',
          options: [
            'Je hebt gelijk, een rapport is nauwkeuriger dan kijken',
            'Cijfers laten zien wat er gemeld wordt; op de vloer zie je wat er echt gebeurt',
            'Een gembawalk is voor leidinggevenden; een projectleider loopt niet mee',
            'Cijfers en een gembawalk laten hetzelfde zien, dus het maakt niet uit',
          ],
          answer: 'Cijfers laten zien wat er gemeld wordt; op de vloer zie je wat er echt gebeurt',
          why: 'Rapporten laten zien wat mensen melden, de vloer laat zien wat er gebeurt. Als projectleider loop je een gembawalk mee voordat je iets doet.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een maakbedrijf. De manager zegt: “Ik regel een zaal voor een kick-off en een workshop. Op de vloer heb je niets te zoeken, daar werken ze hard.”',
        ask: 'Wat zeg je?',
        model: '“Die twee bijeenkomsten zijn goed. Mag ik daarnaast een uur met de ploegleider meelopen, zonder iets te vragen of te veranderen? Dan weet ik wat er echt gebeurt en maak ik de workshop beter. Ik kom buiten de piektijden en zeg tegen de operators dat ik leer, niet beoordeel.”',
        rubric: [
          'Erkent de geplande bijeenkomsten',
          'Vraagt een kleine, concrete tijd op de vloer',
          'Beperkt de verstoring voor de operators',
        ],
        pushback: {
          lines: [
            '“Als jij rondloopt, denken ze dat ze beoordeeld worden.”',
            '“We hebben net veiligheidsregels aangescherpt; je mag niet zomaar de lijn op.”',
          ],
          model: '“Dat is een goed punt. Ik kom met de ploegleider mee, die kan uitleggen waarvoor ik er ben. Ik volg de veiligheidsregels, haal de juiste beschermingsmiddelen en blijf op de looppaden. Kunnen we samen een tijd afspreken en de operators vooraf informeren?”',
          rubric: [
            'Erkent de zorg om beoordeling',
            'Neemt de veiligheidsregels serieus',
            'Stelt een afspraak en voorinformatie voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vier werkvormen buiten de vergaderzaal een projectleider kan organiseren en wanneer elk past.',
      terms: [
        {
          term: 'Gembawalk',
          def: 'Een vaste ronde van een leidinggevende over de vloer om het proces te zien en vragen te stellen.',
        },
        {
          term: 'Interviewronde',
          def: 'Losse gesprekken met mensen uit verschillende lagen om vroeg te leren wat er speelt.',
        },
        {
          term: 'Demo',
          def: 'Het werkende resultaat laten zien aan de mensen die ermee gaan werken, op de plek waar ze het gebruiken.',
        },
        {
          term: 'Kaizen-event',
          def: 'Een team dat een paar dagen fulltime, vaak drie tot vijf, aan één gebied werkt; ook kaizen blitz genoemd.',
        },
      ],
    },
    {
      id: 'pm.formats.interviews',
      gist: 'Houd acht tot tien interviews over alle lagen met vijf open vragen, schrijf op in de woorden van de ander en maak er thema’s van.',
      title: 'Een interviewronde houden',
      pre: [
        {
          q: 'Je gaat negen mensen van een planningsafdeling interviewen over hun werk. Hoe kies je wie?',
          options: [
            'De negen met de meeste jaren ervaring, want zij kennen het werk het best',
            'De lijst van de manager, zonder iets toe te voegen',
            'Een spreiding over lagen en rollen, met twee namen die je er zelf aan toevoegt',
            'Mensen die zichzelf melden, want die praten het vrijst',
          ],
          answer: 'Een spreiding over lagen en rollen, met twee namen die je er zelf aan toevoegt',
          why: 'Een spreiding over lagen en rollen voorkomt dat je één kant van het verhaal hoort; de lijst van de sponsor vul je zelf met twee namen aan.',
        },
      ],
      parts: [
        {
          id: 'who',
          title: 'Wie je interviewt',
          teach: [
            'Een interviewronde aan het begin van een project levert thema’s op die je nergens in documenten vindt. Kies acht tot tien mensen over lagen en rollen heen, een steekproef over lagen (sample across levels): uitvoerders, planners, een teamleider, een manager, iemand uit het proces ervoor of erna. Vraag de sponsor om een lijst en voeg er twee zelf aan toe. Een gangbare werkwijze in adviesopdrachten; er is geen vaste norm. Een interviewronde hoort in Define en Measure.',
          ],
          why: [
            'Een lijst van de sponsor laat vooral zien wie die kent. Door er zelf namen en andere lagen aan toe te voegen, hoor je ook wat de sponsor niet te zien krijgt.',
          ],
          simpler: [
            'Denk aan een pan soep proeven: je roert eerst goed door en neemt dan een lepel uit het midden, niet alleen van de rand. Zo proef je wat er echt in zit.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'guide',
          title: 'De interviewleidraad',
          teach: [
            'Maak een interviewleidraad (interview guide) met vijf open vragen. Bijvoorbeeld: Hoe ziet een gewone week eruit? Waar loop je tegenaan? Wat gaat goed en moet blijven? Wat zou je als eerste veranderen? Met wie moet ik nog praten? Duur: 45 minuten. Luister, stel vervolgvragen en stel zelf geen oplossingen voor.',
          ],
          why: [
            'Een open vraag laat de ander bepalen wat er gezegd wordt. Een eigen oplossing stuurt het gesprek naar jouw idee, terwijl je juist wilt horen wat zij zien.',
          ],
          simpler: [
            'Denk aan een sollicitatiegesprek waarin de interviewer vijf vragen klaar heeft, maar daarna nieuwsgierig doorvraagt op wat de kandidaat zegt. De vragen geven houvast, het doorvragen levert het verhaal.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'notes',
          title: 'Opschrijven en anonimiteit',
          teach: [
            'Schrijf op in de woorden van de ander, niet in je eigen interpretatie. Spreek vooraf af hoe anoniem het is: je rapporteert thema’s en citaten zonder namen, en alleen jij leest de notities. Plan na elk gesprek 30 minuten om de notities af te maken.',
            'Zeg het eerlijk als je iets niet kunt beloven, bijvoorbeeld dat je bij strafbare feiten of een veiligheidsrisico iets moet melden.',
          ],
          why: [
            'Een interpretatie is jouw conclusie, en die kun je later niet meer terugbrengen naar wat er echt is gezegd. De woorden zelf blijven controleerbaar, en direct afmaken voorkomt dat de details vervagen.',
            'Een belofte die je later breekt, kost meer vertrouwen dan een grens die je vooraf noemt. Wie vooraf weet waar de vertrouwelijkheid ophoudt, kan zelf kiezen wat hij vertelt.',
          ],
          simpler: [
            'Denk aan een secretaresse die een dictee opschrijft: ze schrijft de woorden op, niet wat ze er zelf van vindt. Pas als alles op papier staat, kan iemand nalezen of het klopt.',
            'Denk aan een huisarts die vertrouwelijkheid belooft, maar vooraf zegt dat ze bij acuut gevaar toch hulp moet inschakelen. Zo weet de patiënt vooraf waar het vertrouwen ophoudt.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'theme',
          title: 'Thematiseren',
          teach: [
            'Daarna thematiseren (theming): zet elk punt op een geeltje, groepeer ze in ongeveer vijf thema’s, tel hoeveel mensen elk thema noemden en kies bij elk thema één citaat.',
          ],
          why: [
            'Groeperen maakt van losse punten een patroon. Het aantal mensen laat zien wat vaak voorkomt, en een citaat geeft het thema een stem die de groep herkent.',
          ],
          simpler: [
            'Denk aan wasgoed sorteren: eerst alles op de vloer, dan stapels per soort, dan tellen hoeveel er in elke stapel zit, en bij elke stapel pak je één sprekend stuk om te laten zien.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'playback',
          title: 'De terugkoppelsessie',
          teach: [
            'Presenteer dit in één terugkoppelsessie (playback session) van een uur aan de hele groep: thema’s, aantallen, citaten. Vraag: wat herkennen jullie, wat missen jullie? Doe nog geen oplossingen.',
          ],
          why: [
            'Eerst herkennen houdt de groep bij wat er is gezegd, en laat zien of je het goed hebt begrepen. Een oplossing erbovenop zou de groep al laten kiezen voordat iedereen hetzelfde beeld heeft.',
          ],
          simpler: [
            'Denk aan een wijkavond waar het wijkteam laat zien wat het in de buurt heeft opgehaald en dan vraagt: herkennen jullie dit, missen jullie iets? Pas daarna wordt er over oplossingen gepraat.',
          ],
          example: {
            kind: 'worked',
            text: 'Een interviewronde bij de afdeling planning van een netbeheerder: negen interviews.\n\nSteekproef: twee planners, twee werkvoorbereiders, een monteur, een inkoper, een teamleider, een manager, een collega van klantenservice. Leidraad met vijf vragen, 45 minuten per gesprek. Tijd: 9 × 45 + 9 × 30 minuten notities = 675 minuten, ongeveer 11 uur.\n\nThematiseren geeft vijf thema’s. Het grootste: “we horen te laat over wijzigingen in de opdracht”, genoemd door 7 van de 9. De terugkoppelsessie duurt een uur; de groep herkent vier van de vijf thema’s en voegt er een toe.',
          },
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit hebben we nooit eerder aan iemand verteld.”',
      recall: [
        {
          q: 'In een interview zegt een planner: “De wijzigingen komen bij ons binnen als het werk al is ingepland.” Je noteert: “Slechte communicatie vanuit de opdrachtgever.” Wat is hier mis?',
          options: [
            'Je noteert je eigen interpretatie in plaats van de woorden van de planner',
            'Je noteert te kort: de volledige zin had er letterlijk bij gemoeten',
            'Je noteert te negatief: een interview hoort positieve punten voorop te zetten',
            'Je noteert iets dat de planner misschien niet gelezen wil hebben',
          ],
          answer: 'Je noteert je eigen interpretatie in plaats van de woorden van de planner',
          why: 'Schrijf op in de woorden van de ander: een interpretatie kleurt later het beeld en je kunt haar niet meer terugleggen bij de bron.',
        },
        {
          q: 'Na negen interviews liggen er 54 geeltjes. Wat doe je om er thema’s van te maken?',
          options: [
            'Je sorteert ze op hoe vaak een woord voorkomt en rapporteert de top tien woorden',
            'Je kiest de punten die jij het belangrijkst vindt en werkt daar oplossingen voor uit',
            'Je typt de gesprekken woordelijk uit en bewaart ze in een map voor later',
            'Je groepeert ze in ongeveer vijf thema’s, telt hoeveel mensen elk noemden en kiest een citaat',
          ],
          answer: 'Je groepeert ze in ongeveer vijf thema’s, telt hoeveel mensen elk noemden en kiest een citaat',
          why: 'Thematiseren is groeperen, tellen en één citaat per thema kiezen: zo maak je van losse gesprekken een ordening met aantallen. Zelf kiezen of woorden tellen laat de aantallen weg of mist de thema’s.',
        },
        {
          q: 'Je houdt 8 interviews van 45 minuten en besteedt na elk gesprek 30 minuten aan notities. Hoeveel uur is dat in totaal?',
          number: 10,
          tolerance: 0.2,
          unit: 'uur',
          hint: 'Tel de duur van gesprek en notities op, vermenigvuldig met het aantal gesprekken en reken om naar uren.',
          why: '45 + 30 = 75 minuten per interview. 8 × 75 = 600 minuten = 10 uur.',
        },
        {
          q: 'In de terugkoppelsessie van een uur stelt een manager voor meteen de drie belangrijkste thema’s op te lossen. Wat doe je?',
          options: [
            'Je gaat mee in het voorstel, want de groep is bij elkaar en het momentum is er',
            'Je noteert zijn idee en vraagt eerst wat de groep herkent en mist',
            'Je vraagt de manager het voorstel schriftelijk naar de sponsor te sturen',
            'Je laat de groep eerst stemmen over de thema’s die zij het belangrijkst vindt',
          ],
          answer: 'Je noteert zijn idee en vraagt eerst wat de groep herkent en mist',
          why: 'Eerst herkennen, dan oplossen: in de terugkoppelsessie laat je thema’s, aantallen en citaten zien en vraag je wat de groep herkent of mist, zonder oplossingen. Stemmen is al kiezen.',
        },
        {
          q: 'Wie kies je voor een interviewronde? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Uitvoerders aan de vloer',
            'Een teamleider en een manager',
            'Een lijst van de sponsor, aangevuld met namen die je zelf toevoegt',
            'Iemand uit het proces ervoor of erna',
            'Twintig mensen uit dezelfde laag, want dat is sneller',
          ],
          answers: [
            'Uitvoerders aan de vloer',
            'Een teamleider en een manager',
            'Iemand uit het proces ervoor of erna',
          ],
          why: 'Je kiest over lagen en rollen heen, ook iemand uit het proces ervoor of erna, en je voegt zelf namen toe aan de lijst van de sponsor.',
        },
        {
          q: 'Welke vraag past het best in een interviewleidraad met open vragen?',
          options: [
            'Waar loop je in je werk tegenaan?',
            'Vind je dat de planning beter moet?',
            'Zou een andere indeling van de week jou helpen?',
            'Ben je tevreden over de planning?',
          ],
          answer: 'Waar loop je in je werk tegenaan?',
          why: 'Een open vraag laat de ander vertellen. De andere drie sturen naar ja of nee, of naar jouw eigen oplossing.',
        },
        {
          q: 'Koppel wat je presenteert in de terugkoppelsessie aan wat het laat zien.',
          kind: 'match',
          pairs: [
            [
              'Thema’s',
              'Waar de gesprekken over gingen',
            ],
            [
              'Aantallen',
              'Hoeveel mensen het noemden',
            ],
            [
              'Citaten',
              'Wat mensen in hun eigen woorden zeiden',
            ],
          ],
          why: 'Thema’s, aantallen en citaten laten samen zien waarover het ging, hoe vaak en hoe mensen het zelf zeiden.',
        },
      ],
      practice: [
        {
          q: 'Een planner zegt halverwege het gesprek dat de planning gewoon moet worden vervangen. Wat doe je als interviewer?',
          options: [
            'Je valt de planner bij en noteert dat de planning moet worden vervangen',
            'Je vraagt door waar de planner nu tegenaan loopt en wat die ervan merkt',
            'Je legt uit waarom de planning niet zomaar vervangen kan worden',
            'Je gaat door naar de volgende vraag uit de leidraad',
          ],
          answer: 'Je vraagt door waar de planner nu tegenaan loopt en wat die ervan merkt',
          why: 'Je luistert en stelt vervolgvragen, zonder zelf oplossingen te bespreken. Het gaat om wat de planner ziet, niet om de oplossing.',
        },
      ],
      situation: {
        scene: 'Je doet een interviewronde bij een maakbedrijf. Een operator zegt halverwege: “Ik vertel het je, maar zeg het alsjeblieft niet tegen mijn teamleider.” Je weet dat de teamleider de lijst met namen van de geïnterviewden heeft.',
        ask: 'Wat doe je?',
        model: '“Goed dat je het zegt. Ik rapporteer alleen thema’s en citaten zonder namen, en ik laat niets bij je teamleider achter dat naar jou terug te leiden is. Als een citaat te herkenbaar zou zijn, laat ik het weg of vraag ik eerst je toestemming. Is dat goed zo?”',
        rubric: [
          'Erkent de zorg over vertrouwelijkheid',
          'Legt uit hoe je anoniem rapporteert',
          'Biedt controle over te herkenbare citaten',
        ],
        pushback: {
          lines: [
            '“Maar je laat toch wel zien wie wat zei als de manager erom vraagt?”',
            '“Anonimiteit is nep, want iedereen kent elkaars woorden.”',
          ],
          model: '“Nee, dat heb ik vooraf met de manager afgesproken: alleen thema’s en citaten zonder namen. Is een citaat te herkenbaar, dan laat ik het weg of vraag ik toestemming. Mocht de manager erop aandringen, dan zeg ik dat ik het niet kan geven, en ik vertel jou dat.”',
          rubric: [
            'Maakt de afspraak met de manager duidelijk',
            'Erkent dat citaten herkenbaar kunnen zijn',
            'Belooft transparant te zijn over druk',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een interviewronde van negen gesprekken opzet en terugkoppelt.',
      terms: [
        {
          term: 'Interviewleidraad',
          def: 'Een korte lijst open vragen die je in elk gesprek gebruikt, zodat de gesprekken vergelijkbaar zijn.',
        },
        {
          term: 'Steekproef over lagen',
          def: 'Een keuze van mensen uit verschillende niveaus en rollen, zodat je niet één kant van het verhaal hoort.',
        },
        {
          term: 'Thematiseren',
          def: 'Punten uit gesprekken groeperen in thema’s en tellen hoeveel mensen elk thema noemden.',
        },
        {
          term: 'Terugkoppelsessie',
          def: 'Eén sessie waarin je de thema’s, aantallen en citaten teruggeeft aan de groep, zonder oplossingen.',
        },
      ],
    },
    {
      id: 'pm.formats.demo',
      gist: 'Laat een demo op de vloer zien waar het gebruikt wordt, vraag om feedback in plaats van goedkeuring, en kies de werkvorm naar de vraag.',
      title: 'Een demo op de vloer en de juiste werkvorm kiezen',
      pre: [
        {
          q: 'Het nieuwe planbord hangt sinds een week in een pilotcel waar twee ploegen werken. Wat is de beste manier om het aan de operators te laten zien?',
          options: [
            'Een presentatie in de kantine, waar beide ploegen tijdens de lunch kunnen komen',
            'Bij het bord zelf, tijdens de ploegwissel, met de operators aan het bord',
            'Een e-mail met een beschrijving van het bord, zodat de operators het zelf kunnen lezen',
            'Een demonstratie door de projectleider aan de dagploeg, de nachtploeg hoort het later',
          ],
          answer: 'Bij het bord zelf, tijdens de ploegwissel, met de operators aan het bord',
          why: 'Op de plek en met de handen aan het bord merk je wat werkt en wat niet, en bij de ploegwissel bereik je beide ploegen. Een presentatie, een mail of één ploeg laat het gebruik buiten beeld.',
        },
      ],
      parts: [
        {
          id: 'review',
          title: 'Een review buiten software',
          teach: [
            'Een review buiten software laat een werkend resultaat zien waar het gebruikt wordt, bijvoorbeeld een pilotcel, een nieuw bord of een nieuw formulier. Nodig de gebruikers en de beslisser uit, 30 tot 45 minuten, en laat een gebruiker het echt proberen. Opbrengst: een lijst met reacties. De Scrum Guide (2020) zegt dat de Sprint Review een werksessie is en nooit een poort om waarde vrij te geven; dat uitgangspunt geldt ook hier.',
          ],
          why: [
            'Een gebruiker die het echt probeert, loopt tegen dingen aan die geen plaatje laat zien. Is de review een werksessie, dan levert ze aanpassingen op; is ze een poort, dan levert ze alleen een ja of nee.',
          ],
          simpler: [
            'Denk aan schoenen kopen: op de foto zien ze er goed uit, maar pas als je erop loopt merk je dat ze knellen. Een foto zegt dat niet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'feedback',
          title: 'Feedback versus goedkeuring',
          teach: [
            'Het verschil is feedback versus goedkeuring (feedback versus approval). Vraag om feedback, niet om goedkeuring. “Wat zou je tegenhouden dit te gebruiken?” levert meer op dan “Is dit goed?”. Goedkeuring is een beslissing die ergens anders valt, bij de sponsor of een gate. De demo vraagt wat er beter kan. Schrijf binnen een week op wat je aanpast en wat niet, en waarom, en stuur het terug aan de deelnemers.',
          ],
          why: [
            'Op “Is dit goed?” kun je ja knikken zonder iets te zeggen. “Wat zou je tegenhouden?” vraagt om een concrete drempel, en die kun je weghalen.',
          ],
          simpler: [
            'Denk aan een kapper die vraagt: “Zit het goed?” Iedereen zegt ja. Vraagt hij: “Wat zou je anders willen?”, dan hoort hij dat de pony te kort is.',
          ],
          ask: [
            'r0',
            'r4',
            'c0',
          ],
        },
        {
          id: 'choose',
          title: 'De werkvorm kiezen naar de vraag',
          teach: [
            'Kies de werkvorm naar de vraag en de fase. Wat gebeurt hier eigenlijk? Gembawalk. Wat vinden en missen mensen? Interviewronde. Werkt dit voor jou? Demo. Kan dit gebied nu door een team beter worden? Kaizen-event. In de vroege fase leer je (gembawalk, interviews), in het midden laat je zien (demo), als een gebied begrepen is verbeter je met een team.',
          ],
          why: [
            'Elke vraag heeft een eigen bron van antwoord: je ogen, de mensen zelf, een proefversie of een team dat het gebied verandert. Een werkvorm die bij een andere vraag hoort, geeft een antwoord op de verkeerde vraag.',
          ],
          simpler: [
            'Denk aan een bibliotheek waar je bij elke vraag naar een andere afdeling gaat: de kaartenzaal voor een route, het archief voor een jaartal, de kookboeken voor een recept. De afdeling volgt de vraag.',
          ],
          example: {
            kind: 'faded',
            text: 'Drie momenten in één project bij een maakbedrijf.\n\nA. Week 2: je weet niet wat de planners, ploegleiders en operators van het huidige overleg vinden en missen.\nB. Week 7: een nieuw formulier voor storingsmeldingen wordt in een pilotcel van lijn 3 gebruikt door één ploeg.\nC. Week 12: de verpakkingsafdeling is vol wachttijd en het team wil dat zelf verbeteren.',
            ask: 'Kies voor elk moment de werkvorm en ontwerp de demo voor B: waar, wie, hoe lang en wat laat je de gebruiker doen?',
            reveal: 'A: een interviewronde: losse gesprekken met mensen uit verschillende lagen; de vraag is wat mensen vinden en missen. B: een demo bij het formulier in de pilotcel, voor de operators, de ploegleider en de productiemanager, 30 minuten. Je laat een operator het formulier echt invullen en schrijft de reacties op. Je meldt het vooraf aan de ondernemingsraad als het de meting van mensen raakt. C: een kaizen-event, mits er een eigenaar is voor de verbeteringen; zonder eigenaar eerst die afspraak maken.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'floor',
          title: 'Uitzonderingen op de vloer',
          teach: [
            'Uitzonderingen op de vloer. Ploegendienst: doe de demo bij elke ploeg of bij de ploegwissel; één keer is niet genoeg en de nachtploeg telt mee. Veiligheidsregels: spreek met de leidinggevende wat mag en wat niet, zoals beschermingsmiddelen en verboden zones.',
            'Een ondernemingsraad die geïnformeerd moet worden: meld het vooraf als iets het werk of de meting van mensen verandert. Locaties op afstand: laat een lokale leider de demo doen of doe haar via beeld met iemand ter plekke.',
          ],
          why: [
            'Elke ploeg gebruikt het resultaat, dus elke ploeg moet erop kunnen reageren. De leidinggevende kent de gevaren van de plek en kan zeggen wat er veilig kan.',
            'Wie vooraf niet hoort dat zijn werk of meting verandert, voelt zich overvallen. En iemand ter plekke kan het ding aanwijzen en laten gebruiken, wat via beeld alleen niet lukt.',
          ],
          simpler: [
            'Denk aan een ontruimingsoefening in een kantoor: je houdt haar voor de vroege én de late dienst, en je overlegt met de conciërge welke trappen veilig zijn.',
            'Denk aan een brief aan huurders: je laat vooraf weten dat de lift tijdelijk uitvalt en wat dat voor hen betekent. Woont de eigenaar in het buitenland, dan laat je een buurman de sleutel overhandigen.',
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Mooi dat jullie het laten zien. Maar nu mogen we het niet meer veranderen?”',
      recall: [
        {
          q: 'Je sluit de demo bij het planbord af met “Is dit goed?” De operators knikken, maar een week later gebruikt niemand het bord. Welke vraag had meer opgeleverd?',
          options: [
            'Hoe tevreden ben je over het bord, op een schaal van een tot tien?',
            'Kunnen we dit bord definitief invoeren voor beide ploegen?',
            'Wat zou jou nog tegenhouden om dit bord echt te gebruiken?',
            'Wie van jullie heeft het bord het vaakst gebruikt?',
          ],
          answer: 'Wat zou jou nog tegenhouden om dit bord echt te gebruiken?',
          why: 'Feedback vraagt wat er beter kan; “Is dit goed?” en “kunnen we invoeren?” vragen om goedkeuring, en die beslissing valt elders. Een cijfer zegt niet wat mensen tegenhoudt.',
        },
        {
          kind: 'best',
          q: 'Niemand is het eens over wat er op lijn 3 echt gebeurt dat de uitval laat stijgen; iedereen heeft een mening. Welke werkvorm is de beste eerste keuze?',
          options: [
            'Een gembawalk bij lijn 3, op beide ploegen',
            'Een interviewronde onder de operators en ploegleiders',
            'Een kaizen-event van vier dagen op lijn 3',
            'Een demo van een mogelijke oplossing bij de lijn',
          ],
          answer: 'Een gembawalk bij lijn 3, op beide ploegen',
          close: 'Een interviewronde onder de operators en ploegleiders',
          why: 'De vraag is wat er gebeurt, niet wat mensen vinden: kijk eerst op de vloer, op beide ploegen. Een interviewronde wint als de vraag is wat mensen vinden of missen; hier kan ze daarna komen. Een event of demo is te vroeg zolang het gebied niet begrepen is.',
        },
        {
          q: 'Het nieuwe bord wordt gebruikt door een dag-, avond- en nachtploeg. Je hebt één demo van 30 minuten gepland in de ochtend. Wat doe je?',
          options: [
            'Je laat de dagploeg de demo bijwonen en vraagt hen de rest te informeren',
            'Je stuurt de avond- en nachtploeg een opname van de demo met de vraag om reacties',
            'Je vraagt de ploegleiders de demo namens jou te doen en de reacties door te geven',
            'Je herhaalt de demo bij elke ploeg, bijvoorbeeld bij de ploegwissel',
          ],
          answer: 'Je herhaalt de demo bij elke ploeg, bijvoorbeeld bij de ploegwissel',
          why: 'Elke ploeg gebruikt het resultaat, dus elke ploeg moet erop kunnen reageren; één keer is niet genoeg en de nachtploeg telt mee. Doorvertellen of een opname geeft geen reactie van de gebruiker zelf.',
        },
        {
          q: 'Een manager wil de demo bij het bord laten goedkeuren door de sponsor, “zoals de review in de Scrum Guide”. Welk uitgangspunt van de Scrum Guide neemt deze les over?',
          options: [
            'Dat een review een poort is waarin de sponsor het resultaat vrijgeeft',
            'Dat een review een werksessie is en geen poort om waarde vrij te geven',
            'Dat een review voor software geldt en niet op de vloer',
            'Dat een review in een vaste zaal moet met de belanghebbenden erbij',
          ],
          answer: 'Dat een review een werksessie is en geen poort om waarde vrij te geven',
          why: 'De Scrum Guide (2020) noemt de review een werksessie en geen poort om waarde vrij te geven; dat uitgangspunt nemen we hier over, als uitgangspunt en niet als voorschrift.',
        },
        {
          q: 'Koppel elke vraag aan wat die vraag volgens deze les van de deelnemers vraagt.',
          kind: 'match',
          pairs: [
            [
              'Wat zou je tegenhouden dit te gebruiken?',
              'Feedback: wat kan er beter?',
            ],
            [
              'Is dit goed?',
              'Goedkeuring: een ja of een nee',
            ],
            [
              'Kunnen we dit invoeren?',
              'Goedkeuring: een besluit dat elders valt',
            ],
          ],
          why: 'Feedback vraagt wat er beter kan. Goedkeuring vraagt om een ja of nee, en die beslissing valt bij de sponsor of een gate.',
        },
        {
          q: 'Koppel elke vraag uit de les aan de werkvorm die bij die vraag past.',
          kind: 'match',
          pairs: [
            [
              'Wat gebeurt hier eigenlijk?',
              'Gembawalk',
            ],
            [
              'Wat vinden en missen mensen?',
              'Interviewronde',
            ],
            [
              'Werkt dit voor jou?',
              'Demo',
            ],
            [
              'Kan dit gebied nu door een team beter worden?',
              'Kaizen-event',
            ],
          ],
          why: 'De werkvorm volgt de vraag: kijken, vragen, laten zien of met een team verbeteren.',
        },
        {
          q: 'Welke stappen neem je vooraf voor een demo op de vloer? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Met de leidinggevende afspreken welke beschermingsmiddelen verplicht zijn',
            'De demo één keer houden, want de nachtploeg leest de uitkomst wel',
            'De ondernemingsraad melden als de demo de meting van mensen verandert',
            'Bij een locatie op afstand een lokale leider laten helpen',
            'Het veiligheidsgesprek overslaan, want een demo is maar een kort bezoek',
          ],
          answers: [
            'Met de leidinggevende afspreken welke beschermingsmiddelen verplicht zijn',
            'De ondernemingsraad melden als de demo de meting van mensen verandert',
            'Bij een locatie op afstand een lokale leider laten helpen',
          ],
          why: 'Veiligheid, de ondernemingsraad en een lokale leider horen bij de voorbereiding. Eén keer demonstreren laat een ploeg buiten, en ook een kort bezoek heeft veiligheidsafspraken nodig.',
        },
      ],
      practice: [
        {
          q: 'Een sponsor wil de demo laten eindigen met een handtekening voor akkoord van de gebruikers. Wat zeg je?',
          options: [
            'Prima, een handtekening laat zien dat het resultaat is aanvaard',
            'Dat kan als de gebruikers ook de reacties tekenen',
            'De demo vraagt om feedback; goedkeuring is een besluit dat elders valt',
            'Een handtekening is niet nodig omdat een demo geen resultaat oplevert',
          ],
          answer: 'De demo vraagt om feedback; goedkeuring is een besluit dat elders valt',
          why: 'Een demo levert een lijst met reacties op. Goedkeuring is een beslissing die bij de sponsor of een gate valt, niet in de demo.',
        },
      ],
      situation: {
        scene: 'Je organiseert een demo van een nieuw bord in een pilotcel. De productiemanager komt kijken en zegt tegen de operators: “Dit gaat het worden, jullie moeten het gewoon gebruiken.” De operators zeggen niets meer.',
        ask: 'Wat doe je?',
        model: '“Dank u wel dat u erbij bent. Ik zou graag willen horen wat de operators ervan vinden voordat we het uitrollen. Mag ik hen vragen wat hen zou tegenhouden het te gebruiken? Wat zij zeggen gebruiken we om het aan te passen, en over een week laat ik zien wat we hebben veranderd.”',
        rubric: [
          'Dankt de manager voor zijn aanwezigheid',
          'Draait de vraag om naar wat gebruik zou tegenhouden',
          'Belooft binnen een week te laten zien wat er veranderd is',
        ],
        pushback: {
          lines: [
            '“Ik wil niet dat ze denken dat ze mogen kiezen. Het is besloten.”',
            '“Als ik hier commentaar toelaat, krijg ik straks weerstand.”',
          ],
          model: '“Dat begrijp ik. Ik zeg dan duidelijk dat het bord blijft maar dat de inrichting nog kan veranderen. Dat is eerlijker dan vragen of het goed is. Reacties nu voorkomen weerstand later, want we passen dingen aan voor de uitrol, niet erna.”',
          rubric: [
            'Erkent dat het besluit genomen is',
            'Scheidt wat vaststaat van wat open is',
            'Koppelt reacties aan minder weerstand later',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een demo op de vloer ontwerpt en hoe je kiest tussen de vier werkvormen.',
      terms: [
        {
          term: 'Review',
          def: 'Een sessie waarin je het werkende resultaat laat zien aan de gebruikers en de beslisser, om te horen wat er beter kan.',
        },
        {
          term: 'Werkend resultaat',
          def: 'Iets dat gebruikers echt kunnen proberen, geen plan of presentatie.',
        },
        {
          term: 'Feedback versus goedkeuring',
          def: 'Feedback vraagt wat er beter kan; goedkeuring is een beslissing die elders valt.',
        },
        {
          term: 'Pilotcel',
          def: 'Eén afgebakend deel van de vloer waar een nieuwe werkwijze eerst wordt uitgeprobeerd.',
        },
      ],
    },
    {
      id: 'pm.formats.kaizenevent',
      gist: 'Een kaizen-event slaagt als de eigenaar van het gebied mensen vrijmaakt, de sponsor de week beschermt en een opvolglijst de acties borgt.',
      title: 'Een kaizen-event laten doen',
      pre: [
        {
          q: 'Een productiemanager zegt: “Laten we volgende maand een kaizenweek doen op lijn 2.” De levering van die week is al gedekt met voorraad. Wat vraag je eerst?',
          options: [
            'Welke verbetering het team moet halen en hoeveel de besparing moet zijn',
            'Wie het event faciliteert en of die al is ingepland',
            'Welke ruimte het team krijgt en hoe het event wordt ingericht',
            'Wie de mensen vrijmaakt en wie de acties na afloop overneemt',
          ],
          answer: 'Wie de mensen vrijmaakt en wie de acties na afloop overneemt',
          why: 'Een event staat of valt met vrijmaken en overnemen: zonder eigenaar na afloop blijven de verbeteringen liggen. Doel, facilitator en zaal zijn de uitvoering daarvan.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Wat een event kost',
          teach: [
            'Een kaizen-event is een korte, gerichte verbeterweek van een team voor één gebied. Hier gaat het om het kaizen-event laten doen (commissioning an event): de beslissing erover. Kosten bij een gangbaar event: zes tot tien mensen, drie tot vijf dagen, gemiste productie, overwerk en vervanging. Reken in persoonsuren: 8 mensen × 4 dagen × 8 uur = 256 uur, nog zonder productieverlies. In DMAIC perst een kaizen-event Analyse en Improve in één week samen, voor één gebied.',
          ],
          why: [
            'Elke persoon telt voor elke dag mee, dus de uren groeien met mensen én dagen. Verlies aan productie en overwerk komen daar nog bij, dus de rekening is groter dan de uren alleen.',
          ],
          simpler: [
            'Denk aan vrijwilligers die een rivieroever schoonmaken: meer mensen en meer dagen betekent meer uren. Wat ze elders hadden kunnen doen, blijft liggen en telt ook mee.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'sponsor',
          title: 'De rol van eigenaar en sponsor',
          teach: [
            'Wie maakt de mensen vrij? Dat is de eigenaar van het gebied, meestal de productiemanager. De sponsor opent het event, beschermt de week (geen telefoontjes naar het team) en is bij de afsluitpresentatie (close-out report-out) om te horen wat het team vond en voorstelde. De sponsor besluit daar zoveel mogelijk meteen. Zonder zo’n rol wordt de afsluiting een toelichting zonder gevolgen.',
          ],
          why: [
            'Alleen de eigenaar van het gebied kan mensen en tijd vrijmaken. En een voorstel dat meteen een besluit krijgt, wordt uitgevoerd; een voorstel dat naar een volgend overleg gaat, koelt af.',
          ],
          simpler: [
            'Denk aan een ziekenhuisafdeling die een nieuwe werkwijze test: het afdelingshoofd maakt de mensen vrij, de directeur geeft het startsein en houdt de proef rustig, en luistert aan het eind en beslist meteen wat blijft.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'follow',
          title: 'De opvolglijst',
          teach: [
            'De opvolglijst (follow-up list) maakt of breekt het event: elke actie met eigenaar en datum, in de eerste 30 dagen elke week een kwartier bij elkaar. Eén persoon bezit de lijst na afloop. Geen eigenaar, dan blijven de verbeteringen liggen en leert de afdeling dat events een hoop moeite zonder resultaat zijn.',
          ],
          why: [
            'Na het event valt iedereen terug in het gewone werk. Een actie met een eigenaar en een datum staat dan op iemands lijst, en de wekelijkse korte afspraak houdt haar zichtbaar.',
          ],
          simpler: [
            'Denk aan een nieuwe sportschool: na de eerste enthousiaste week verdwijnt het voornemen. Met een vaste trainingsmaat en een weekschema blijf je gaan, want iemand rekent op je.',
          ],
          example: {
            kind: 'faded',
            text: 'De productiemanager van een maakbedrijf wil “volgende maand een kaizenweek” op een lijn waar zeven mensen werken. De lijnleider wil wel meedoen, maar heeft na afloop nauwelijks tijd voor de verbeteringen en de manager zegt: “Het team regelt dat zelf wel.” De lijn draait op volle orde en de ploegleider vreest voor de levering.',
            ask: 'Wat spreek je af over de opvolging voordat het event plaatsvindt? Wat kost het en wie betaalt dat?',
            reveal: 'Eerst een eigenaar met mandaat en tijd, bijvoorbeeld de lijnleider met twee uur per week voor 30 dagen, en één probleem in één getal (de omsteltijd). De opvolglijst gaat naar één persoon, met een eigenaar en een datum per actie. Kosten: 7 mensen × 4 dagen × 8 uur = 224 persoonsuren, plus productie die in die dagen wegvalt; spreek af wie dat betaalt en welke levering ze eerst naar voren halen.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'no',
          title: 'Wanneer geen event',
          teach: [
            'Wanneer geen event? Als er geen eigenaar na afloop is, als het probleem metingen over maanden nodig heeft (zeldzame storingen, variatie) of als het gebied binnenkort reorganiseert. Kies dan dagelijkse kaizen of een kleiner event.',
          ],
          why: [
            'Een event duurt een paar dagen, dus het ziet alleen wat in die dagen gebeurt. Zonder eigenaar, bij een probleem dat maanden metingen nodig heeft of in een gebied dat verandert, verdwijnt het resultaat of past het niet.',
          ],
          simpler: [
            'Denk aan een weerbericht maken na een regenachtige middag. Een middag laat het klimaat niet zien. Een event van een paar dagen ziet ook maar een klein stuk van een probleem dat maanden loopt.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'inspection',
          title: 'De gembawalk van directeuren',
          teach: [
            'Ook de gembawalk van directeuren is een valkuil: die wordt snel een inspectieronde (inspection tour) waarbij mensen opruimen en zwijgen. Spreek af dat de ronde om te leren is, loop mee met de lijnleider, stel vragen in plaats van oordelen, geef ter plekke geen opdrachten behalve bij veiligheid en vertel achteraf wat je leerde.',
          ],
          why: [
            'Mensen letten op wat een bezoek van de directie voor hen kan betekenen. Lijkt de ronde op een controle, dan tonen ze het nette en zwijgen ze. Vragen in plaats van oordelen laat zien dat leren het doel is.',
          ],
          simpler: [
            'Denk aan een verhuurder die een inspectie van een huurflat aankondigt. De huurder ruimt op en laat alleen het nette zien. Een buurman die belangstellend vraagt hoe het woont, hoort veel meer.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Het event was geweldig, maar daarna is er niets meer gebeurd.”',
      recall: [
        {
          q: 'De sponsor vraagt wat een kaizen-event aan mensentijd kost: 8 deelnemers, 3 dagen, 8 uur per dag. Hoeveel persoonsuren is dat, nog zonder productieverlies?',
          number: 192,
          tolerance: 1,
          unit: 'uur',
          hint: 'Vermenigvuldig het aantal mensen met het aantal dagen en de uren per dag.',
          why: '8 × 3 × 8 = 192 persoonsuren.',
        },
        {
          q: 'De sponsor van een kaizen-event van vier dagen vraagt wat hij zelf moet doen. Wat zeg je?',
          options: [
            'Het event openen, de week beschermen en bij de afsluiting zo veel mogelijk meteen besluiten',
            'Het event zelf leiden, zodat zijn gezag het team snelheid geeft',
            'Er helemaal buiten blijven en na afloop het verslag lezen, om het team vrij te laten',
            'Iedere ochtend een voortgangsrapport vragen, zodat de directie op de hoogte blijft',
          ],
          answer: 'Het event openen, de week beschermen en bij de afsluiting zo veel mogelijk meteen besluiten',
          why: 'De sponsor geeft mandaat: hij opent, beschermt de week en besluit bij de afsluitpresentatie. Zonder die rol wordt de afsluiting een toelichting zonder gevolgen; zelf leiden of dagelijks controleren breekt de ruimte van het team.',
        },
        {
          q: 'Een manager wil een event op een afdeling die over twee maanden reorganiseert, en niemand wil de opvolging op zich nemen. Wat doe je?',
          options: [
            'Het event laten doorgaan en de opvolging op de laatste dag regelen',
            'Het event een kwartaal uitstellen en dan met dezelfde opzet houden',
            'Nee zeggen en dagelijkse kaizen of een kleiner event aanbieden',
            'Het event houden met een externe facilitator die de opvolging bijhoudt',
          ],
          answer: 'Nee zeggen en dagelijkse kaizen of een kleiner event aanbieden',
          why: 'Zonder eigenaar na afloop of in een gebied dat binnenkort verandert, blijft de opvolglijst liggen. Dan zeg je nee tegen het event en kies je dagelijkse kaizen of een kleiner event; een facilitator is geen eigenaar.',
        },
        {
          q: 'Twee directeuren lopen maandag een gembawalk door de fabriek. De ploegleider zegt dat de vloer er ineens brandschoon uitzag en niemand iets vertelde. Wat had de ronde moeten afspreken?',
          options: [
            'Dat de directeuren ter plekke opdrachten geven, zodat de ronde iets oplevert',
            'Dat de ronde om te leren is, met vragen in plaats van oordelen',
            'Dat de vloer vooraf wordt opgeruimd, zodat het bezoek niet afleidt',
            'Dat de ronde beperkt blijft tot de lijnleiders om de rest niet te storen',
          ],
          answer: 'Dat de ronde om te leren is, met vragen in plaats van oordelen',
          why: 'Een gembawalk van directeuren wordt snel een inspectieronde waarbij mensen opruimen en zwijgen. Afspraken: de ronde is om te leren, loop mee met de lijnleider, stel vragen in plaats van oordelen en geef ter plekke geen opdrachten behalve bij veiligheid.',
        },
        {
          q: 'Koppel elke rol bij een kaizen-event aan wat die persoon doet rond het event.',
          kind: 'match',
          pairs: [
            [
              'Eigenaar van het gebied',
              'Maakt de mensen vrij',
            ],
            [
              'Sponsor bij de opening',
              'Opent het event en beschermt de week',
            ],
            [
              'Sponsor bij de afsluiting',
              'Hoort de voorstellen en besluit zoveel mogelijk meteen',
            ],
          ],
          why: 'De eigenaar maakt vrij, de sponsor opent en beschermt, en de sponsor besluit bij de afsluiting. Zo krijgt het team ruimte en mandaat.',
        },
        {
          q: 'Welke dingen horen bij een goede opvolglijst na een kaizen-event? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Per actie staan een eigenaar en een datum vast',
            'Eén persoon bezit de lijst na afloop',
            'De sponsor werkt de acties zelf uit in de week na het event',
            'De eerste 30 dagen komt het team wekelijks kort bij elkaar',
            'De lijst wordt bewaard voor de evaluatie aan het eind van het jaar',
          ],
          answers: [
            'Per actie staan een eigenaar en een datum vast',
            'Eén persoon bezit de lijst na afloop',
            'De eerste 30 dagen komt het team wekelijks kort bij elkaar',
          ],
          why: 'Eigenaar en datum per actie, één bezitter en een vast wekelijks moment houden de lijst levend. Een jaarlijkse evaluatie komt te laat.',
        },
      ],
      practice: [
        {
          q: 'Een afdeling wil een event houden voor een storing die twee keer per jaar optreedt. Wat zeg je daarover?',
          options: [
            'Prima, een event van een week lost ook zeldzame storingen op',
            'Doen, maar plan het in de week waarin de storing meestal optreedt',
            'Doen, maar sla de opvolglijst over om tijd te winnen',
            'Een event past slecht: dit probleem heeft metingen over maanden nodig',
          ],
          answer: 'Een event past slecht: dit probleem heeft metingen over maanden nodig',
          why: 'Een event ziet alleen wat in een paar dagen gebeurt. Een zeldzame storing heeft metingen over maanden nodig, dus kies je een andere aanpak.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder wil “een kaizenweek” bij een planafdeling. Hij laat je de datum van volgende maand zien en zegt dat hij zelf de eerste dag komt kijken. Er is nog niet gesproken met de teamleider.',
        ask: 'Wat zeg je?',
        model: '“Dank u voor het initiatief. Voordat we de datum vastleggen, wil ik met de teamleider praten: wie neemt de verbeteringen over, wie maakt het team vrij en waar valt het werk dan? Als u op de eerste dag komt, kunt u het beste openen en vertellen wat u wilt leren, en de laatste dag terugkomen om te horen wat het team heeft gevonden.”',
        rubric: [
          'Dankt voor het initiatief',
          'Vraagt naar eigenaar en vrijmaken van mensen',
          'Geeft de directeur een nuttige rol',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd om dat allemaal te regelen. Regel jij dat maar.”',
            '“Het gaat om de resultaten. De rest vinden ze zelf wel uit.”',
          ],
          model: '“Ik regel de voorbereiding, maar twee dingen kan alleen u: de teamleider vrijmaken en besluiten wie de opvolging doet. Dat kost u een kwartier. Als dat ontbreekt, krijgt u een week met enthousiasme en daarna niets. Zullen we dat kwartier deze week plannen?”',
          rubric: [
            'Neemt de voorbereiding op zich',
            'Maakt duidelijk wat alleen de directeur kan',
            'Stelt een kort moment voor deze week voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een kaizen-event kost, wat je vooraf afspreekt en wanneer je nee zegt.',
      terms: [
        {
          term: 'Kaizen-event laten doen',
          def: 'De beslissing een kaizen-event te laten plaatsvinden: kosten, wie vrijmaakt en wie opvolgt.',
        },
        {
          term: 'Afsluitpresentatie',
          def: 'De presentatie aan het eind van het event waarin het team laat zien wat het vond en voorstelt, en de sponsor besluit.',
        },
        {
          term: 'Opvolglijst',
          def: 'De acties die na het event openstaan, elk met eigenaar en datum, bij één persoon in beheer.',
        },
        {
          term: 'Inspectieronde',
          def: 'Een ronde over de vloer waarbij mensen zich beoordeeld voelen, opruimen en zwijgen, in plaats van vertellen.',
        },
      ],
    },
  ],
};
