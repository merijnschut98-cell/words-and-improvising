// pm.land (Nederlands): landen, de verandering laten beklijven: standaardwerk en training, adoptie en overdracht, borgen, baten en reflectie. Vier onderwerpen, elk vier niveaus.
export default {
  lessons: [
    // Onderwerp 1: standaardwerk en training
    {
      id: 'pm.land.training',
      gist: 'Een training telt pas als mensen anders werken: train op de werkplek vlak voor de livegang en schrijf de instructie met wie het werk doet.',
      title: 'Training en werkinstructies',
      pre: [
        {
          q: 'Een training is gegeven aan de hele ploeg. Waaraan zie je het best dat hij gewerkt heeft?',
          options: [
            'Aan de smileys die deelnemers na afloop op het formulier zetten',
            'Aan de score op de schriftelijke toets direct na de sessie',
            'Aan hoe mensen een week later de taak op de werkplek doen',
            'Aan het aantal mensen dat de sessie heeft bijgewoond',
          ],
          answer: 'Aan hoe mensen een week later de taak op de werkplek doen',
          why: 'Wat mensen op de werkplek doen telt. Tevredenheid, een toets direct na afloop en opkomst zeggen daar weinig over.',
        },
      ],
      parts: [
        {
          id: 'write',
          title: 'Een werkinstructie op één A4',
          teach: [
            'Een netbeheerder voert een nieuwe regel in: monteurs fotograferen elke mof (de verbinding tussen twee kabelstukken) voordat de sleuf dichtgaat. Zonder uitleg doet de ene monteur het wel en de andere niet. Daarom schrijf je de nieuwe manier op als werkinstructie (work instruction): één A4 per taak, met de stappen in volgorde en foto’s van de echte apparatuur.',
            'Bij elke stap hoort een kernpunt (key point): het detail waardoor het goed of fout gaat, met erbij waarom dat ertoe doet. Bij de mof: “fotografeer vóór je de sleuf dichtgooit, want daarna kan het niet meer.”\n\nSchrijf de instructie met de mensen die het werk doen en test hem. Laat iemand die er niet bij was hem volgen terwijl jij kijkt. Waar die persoon aarzelt, is de instructie onduidelijk.',
          ],
          why: [
            'Mensen vullen een gat in een instructie op met hun eigen gewoonte. Daarom doen twee monteurs hetzelfde werk verschillend, tot er één vaste manier op papier staat.',
            'De schrijver kent het werk zo goed dat hij zijn eigen gaten niet meer ziet. Een nieuwkomer leest precies wat er staat en struikelt dus op wat ontbreekt.',
          ],
          simpler: [
            'Denk aan een recept. Wie een gerecht al jaren maakt, schrijft “een beetje zout”. Een beginner heeft meer aan de hoeveelheden en de volgorde. Een werkinstructie is zo’n recept voor een taak op de werkvloer.',
            'Denk aan een routebeschrijving voor een vriend. Jij kent de weg zo goed dat je een afslag vergeet te noemen. Pas als je vriend de route echt rijdt, merk je waar hij stopt en je moet bellen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'twi',
          title: 'Voordoen, samen doen, zelf doen',
          teach: [
            'De methode komt uit TWI, Training Within Industry, een Amerikaans programma uit 1940 dat tijdens de oorlog snel ervaren werkers moest opleveren. De methode Job Instruction leert een taak in vier stappen: bereid de leerling voor, doe voor en leg uit, laat hem zelf proberen terwijl jij corrigeert, en ga later na hoe het gaat.\n\nHet motto: heeft de medewerker het niet geleerd, dan heeft de instructeur het niet aangeleerd. Toyota nam de methode in de jaren 50 over.',
            'Een klaslokaal is goed voor het waarom en het grote plaatje, in een sessie van 30 tot 60 minuten. Een vaardigheid leer je met training op de werkplek: voordoen, samen doen, zelf laten doen terwijl jij kijkt, later checken.\n\nDe beste trainers zijn ploegleiders of ervaren operators, als je hen eerst traint.',
          ],
          why: [
            'Een vaardigheid zit in je handen, niet alleen in je hoofd. Daarom werkt het pas als de leerling het zelf doet en feedback krijgt terwijl hij bezig is.',
            'Uitleg bereikt het begrip, oefening bouwt de handeling. Een ervaren collega ziet op de echte machine meteen wat er misgaat en kan direct bijsturen.',
          ],
          simpler: [
            'Denk aan leren fietsen. Je leert het niet door een uitleg te horen. Iemand fietst voor, jij fietst mee met een hand op je zadel, en dan laat hij los terwijl hij blijft kijken. Pas daarna rij je alleen.',
            'Denk aan koken. In een kookles hoor je waarom vlees even moet rusten. Het echt leren doe je naast iemand die in jouw keuken staat en zegt: nu omdraaien.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'timing',
          title: 'Wanneer en voor wie',
          teach: [
            'Een kunststoffabriek gaat maandag live met een nieuwe omstelchecklist (changeover: een machine omstellen naar het volgende product). Een sessie weken eerder is dan grotendeels vergeten. Train daarom vlak voordat mensen het nodig hebben: korte sessies in de week voor de livegang en begeleiding op de vloer in de eerste twee weken erna.',
            'Zorg dat elke ploeg aan bod komt, ook de nacht en het weekend. Die vergeet een project vaak. Krijgt de dagploeg een sessie en de nachtploeg slides per mail, dan werkt de ene helft maandag met de checklist en de andere helft op de oude manier.',
          ],
          why: [
            'Wat je niet gebruikt, vervaagt. Hoe langer tussen training en toepassing, hoe minder er over is, en na de livegang is er meteen iemand nodig die kan bijsturen.',
            'Een project plant trainingen in de uren dat de projectploeg er is. Nacht- en weekendploegen zijn dan niet aanwezig en vallen buiten beeld, tenzij iemand ze bewust meeneemt.',
          ],
          simpler: [
            'Denk aan het theorie-examen voor je rijbewijs, als je dat weken voor je eerste rit doet. Als je in de auto stapt, weet je bijna niets meer. Een les vlak voor de rit, met iemand naast je, blijft hangen.',
            'Denk aan een bruiloft waar alleen de gasten van de ene kant een kaart kregen. De rest weet van niets. Wie de uitnodigingen verstuurt, vergeet gemakkelijk de mensen die hij zelf nooit ziet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'check',
          title: 'Check of het blijft hangen',
          teach: [
            'Een week na de training kijk je hoe mensen de taak zonder hulp doen. Niet om ze te beoordelen, maar om te zien of de instructie of de training beter moet. Slaan acht van de twaalf operators dezelfde stap over, dan ligt het aan de instructie of de training, niet aan de mensen.',
            'Trainers meten vaak het verkeerde. De Kirkpatrick-niveaus (Donald Kirkpatrick, 1959) zetten vier checks op een rij: reactie (vonden ze het leuk?), leren (hebben ze het geleerd?), gedrag (doen ze het op de werkplek?) en resultaat (is het werk beter?). De meeste projecten stoppen bij de eerste: een formulier met smileys.',
          ],
          why: [
            'Een fout die veel mensen delen heeft een gedeelde oorzaak: de instructie of de training die ze allemaal kregen. Onoplettendheid komt zelden bij acht van twaalf mensen tegelijk voor.',
            'Een tevreden gevoel direct na de sessie zegt weinig over wat iemand later doet. Alleen kijken naar het werk zelf laat zien of er echt iets veranderd is.',
          ],
          simpler: [
            'Denk aan een kruispunt waar elke week iemand fout rijdt. Je vraagt niet wie er slecht kan autorijden, je kijkt naar de borden. Doen veel mensen hetzelfde fout, dan is er iets slecht uitgelegd.',
            'Denk aan een bioscoop die alleen kijkt of bezoekers lachen bij het weggaan. Dat zegt niets over of ze terugkomen. Of het echt goed was, zie je pas aan wie later opnieuw een kaartje koopt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder voert de moffoto in. Je schrijft met de teamleider een instructie van één A4: zes stappen, foto’s van de schermen van de app, en het kernpunt “fotografeer de mof voordat de sleuf weer dichtgaat”. Een monteur die er niet bij was test hem; hij loopt vast bij stap 4, die je herschrijft.\n\nTraining: 30 minuten in het ochtendoverleg over het waarom, daarna gaat de teamleider mee met de eerste klus van elke monteur.\n\nEen week later check je 20 meldingen: 15 compleet, 5 zonder moffoto. Alle 5 komen van ploegen die om 6:00 beginnen, voordat de teamleider er is. Volgende week begint er een teamleider vroeger.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben in maart iedereen getraind. In juni deden ze het weer op de oude manier.”',
      recall: [
        {
          q: 'Een ploegleider moet operators een nieuwe omstelling leren. Hoe leren ze deze vaardigheid het best?',
          options: [
            'In het klaslokaal, een uur met slides en een korte quiz aan het eind',
            'Uit een duidelijke instructie die per mail naar de ploeg gaat',
            'Met een e-learning die ze in hun eigen tempo kunnen volgen',
            'Op de werkplek: voordoen, samen doen, zelf laten doen, checken',
          ],
          answer: 'Op de werkplek: voordoen, samen doen, zelf laten doen, checken',
          why: 'Een vaardigheid vraagt oefening op de echte apparatuur, met feedback. Het klaslokaal is goed voor het waarom, niet voor het kunnen.',
        },
        {
          q: 'Een week na de training kijk je bij de omstelling: acht van de twaalf operators slaan dezelfde stap over. Waar wijst dat het meest op?',
          options: [
            'Dat ze tijdens de sessie niet goed hebben opgelet',
            'Dat de instructie of de training beter moet',
            'Dat ze de training stilletjes tegenwerken',
            'Dat de training voor nog meer mensen herhaald moet worden',
          ],
          answer: 'Dat de instructie of de training beter moet',
          why: 'Een fout die veel mensen delen wijst naar het systeem: de instructie of de training. Onoplettendheid of verzet verklaart geen patroon van acht van twaalf.',
        },
        {
          q: 'De nieuwe omstelchecklist gaat over zes weken live. Wanneer geef je de training aan de operators?',
          options: [
            'In de week voor de livegang, met begeleiding op de vloer erna',
            'Nu al, in één grote sessie, zodat er ruim tijd is om te oefenen',
            'Pas na de livegang, als de echte problemen boven komen',
            'In een korte sessie per kwartaal voor de hele afdeling',
          ],
          answer: 'In de week voor de livegang, met begeleiding op de vloer erna',
          why: 'Training vlak voor gebruik blijft hangen; een sessie zes weken eerder is grotendeels vergeten. Pas na de livegang trainen laat mensen eerst de fout maken.',
        },
        {
          q: 'Je hebt met de teamleider een werkinstructie van één A4 geschreven. Hoe test je of hij werkt?',
          options: [
            'Iemand die er niet bij was laat hem volgen terwijl jij meekijkt',
            'De schrijver leest hem de volgende ochtend nog eens kritisch door',
            'De proceseigenaar tekent hem af voordat hij op de vloer komt te hangen',
            'Een paar operators vragen of ze de instructie duidelijk vinden',
          ],
          answer: 'Iemand die er niet bij was laat hem volgen terwijl jij meekijkt',
          why: 'Waar een nieuwkomer aarzelt, is de instructie onduidelijk. Een mening vragen of een handtekening zegt dat niet; de schrijver ziet zijn eigen gaten niet.',
        },
      ],
      practice: [
        {
          q: 'Je leert een nieuwe operator een taak met de vier stappen van Job Instruction. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: ['Bereid de leerling voor', 'Doe voor en leg uit', 'Laat de leerling het zelf proberen terwijl jij corrigeert', 'Ga later na hoe het gaat'],
          why: 'Je begint met voorbereiden en voordoen, de leerling oefent daarna zelf onder jouw correctie, en pas als laatste kijk je terug of het blijft hangen.',
        },
        {
          q: 'Na een training wil je weten of die gewerkt heeft. Koppel elke vraag aan het niveau van Kirkpatrick dat ze checkt.',
          kind: 'match',
          pairs: [
            ['Vonden de deelnemers de sessie goed?', 'Reactie'],
            ['Kunnen ze na afloop uitleggen hoe het moet?', 'Leren'],
            ['Doen ze het een week later op de werkplek?', 'Gedrag'],
            ['Zijn er minder fouten in het eindproduct?', 'Resultaat'],
          ],
          why: 'Reactie is de smiley, leren is wat ze weten, gedrag is wat ze op de werkplek doen en resultaat is wat het werk daardoor oplevert.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststoffabriek. De nieuwe omstelchecklist, voor het omstellen (changeover) van een machine naar het volgende product, is in één klassikale sessie getraind voor de dagploeg. De nachtploeg kreeg de slides per mail. Maandag gaat het live.',
        ask: 'Wat doe je voor en na maandag?',
        model: 'Voor maandag zou ik een korte sessie voor de nachtploeg regelen, het liefst gegeven door hun eigen ploegleider, die ik eerst bijpraat. Na de livegang zorg ik dat er bij de eerste omstellingen in elke ploeg iemand op de vloer staat die het kent. Een week later kijk ik bij een paar omstellingen mee, zonder te oordelen, om te zien waar mensen vastlopen en de checklist of training te verbeteren.',
        rubric: [
          'Haalt de vergeten ploeg voor de livegang alsnog binnen',
          'Plant begeleiding op de werkplek in de eerste dagen',
          'Checkt een week later door mee te kijken, en verbetert de instructie waar nodig',
        ],
        pushback: {
          lines: [
            '“De nachtploeg zijn professionals. Die kunnen heus slides lezen. We schuiven de livegang niet.”',
            '“Een extra sessie ’s nachts kost overuren. Wie betaalt dat?”',
          ],
          model: '“Ik vraag niet om maandag te verschuiven. De nachtploeg zijn professionals, en toch laten slides niet zien waar het misgaat. Hun ploegleider en ik geven zondagavond een sessie van een halfuur bij hun ploegstart, en ik sta naast de eerste twee omstellingen van de nacht. Dat kost minder dan één slechte omstelling.”',
          rubric: [
            'Erkent de livedatum en de kosten',
            'Houdt vast aan praktische training voor de nachtploeg',
            'Stelt een kleine, concrete sessie en ondersteuning op de vloer voor',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je een nieuwe werkwijze traint zodat hij echt blijft hangen.',
      terms: [
        { term: 'Werkinstructie', def: 'Eén A4 per taak: stappen, foto’s, kernpunten en waarom ze ertoe doen.' },
        { term: 'Kernpunt', def: 'Het detail in een stap waardoor het goed of fout gaat.' },
        {
          term: 'TWI',
          def: 'Training Within Industry: een Amerikaans oorlogsprogramma uit de jaren 40; de methode Job Instruction leert een taak in vier stappen.',
        },
        { term: 'Training op de werkplek', def: 'Voordoen, samen doen, zelf laten doen, checken: leren in het echte werk.' },
        { term: 'Kirkpatrick-niveaus', def: 'Vier manieren om een training te checken: reactie, leren, gedrag op de werkplek, resultaat.' },
      ],
    },
    {
      id: 'pm.land.standardwork',
      gist: 'Standaardwerk legt de huidige beste manier vast, met takttijd, werkvolgorde en standaard onderhanden werk, zodat je een verbetering kunt herkennen.',
      title: 'Standaardwerk: de basis onder elke verbetering',
      pre: [
        {
          q: 'Een operator zegt dat standaardwerk alleen dient om te controleren of hij snel genoeg werkt. Waar dient het in Lean in de eerste plaats voor?',
          options: [
            'Een vaste basis waartegen je afwijkingen en verbeteringen herkent',
            'Een bewijs voor de klant en de auditor dat het proces beheerst wordt',
            'Een norm voor het tempo waarop operators tijdens de dienst moeten blijven werken',
            'Een naslagwerk voor nieuwe medewerkers over hoe een taak hoort',
          ],
          answer: 'Een vaste basis waartegen je afwijkingen en verbeteringen herkent',
          why: 'Zonder een vastgelegde huidige beste manier zie je niet wat afwijkt en of een verandering echt beter is. Het naslagwerk voor nieuwkomers is de werkinstructie, een ander blad.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat standaardwerk is',
          teach: [
            'Op een inpaklijn voor soep pakt de ene ploeg eerst het bakje en dan de folie, de andere ploeg andersom, en een derde loopt halverwege weg om folie te halen. Standaardwerk (standardized work) legt de huidige beste manier vast om een taak te doen: wie doet wat, in welke volgorde, in hoeveel tijd. Het is geen dikke procedure, maar één blad bij de werkplek.',
            'Standaardwerk heeft drie elementen: de takttijd (het tempo dat de klant vraagt), de werkvolgorde (de vaste volgorde van de stappen) en het standaard onderhanden werk (het kleinste aantal stuks dat in het proces moet liggen). Ontbreekt er één, dan heb je een werkinstructie, maar nog geen standaardwerk.',
          ],
          why: [
            'Zonder vaste manier lost elke ploeg de taak op zijn eigen wijze op. Vastleggen maakt één manier tot de maatstaf, zodat je verschillen en verbeteringen kunt zien.',
            'Een taak heeft een tempo, een volgorde en werk onderweg nodig om te lopen. Haal er één weg en het blad zegt niet meer of het werk loopt zoals gepland.',
          ],
          simpler: [
            'Denk aan een orkest. Elke muzikant speelt hetzelfde stuk in hetzelfde tempo en dezelfde volgorde. Alleen dan hoor je meteen wanneer iemand uit de maat raakt.',
            'Denk aan het bouwplan van een huis. Zonder het tempo van de aannemer, de volgorde van de klussen en de materialen die klaarstaan, is het een mooi plaatje en geen plan.',
          ],
          pictures: [
            {
              id: 'pm.land.standardwork.elements',
              alt: 'Boomoverzicht van standaardwerk met de drie elementen: takttijd, werkvolgorde en standaard onderhanden werk.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'base',
          title: 'Eerst een standaard, dan verbeteren',
          teach: [
            'Standaardwerk is niet hetzelfde als een werkinstructie. De werkinstructie leert een nieuwe medewerker hoe een taak moet, met kernpunten. Standaardwerk laat de leidinggevende in één oogopslag zien of het werk volgens plan loopt.\n\nSchrijf het met de mensen die het werk doen en meet het op de vloer: wat een consultant achter een bureau schrijft, gebruikt na een week niemand meer.',
            'Drie ploegen die elk op hun eigen manier werken, kunnen niet zien of een verandering een verbetering is. Daarom zeggen Lean-mensen: waar geen standaard is, kan geen kaizen zijn, dat is stap voor stap verbeteren. De uitspraak wordt vaak toegeschreven aan Taiichi Ohno, de bedenker van het Toyota-productiesysteem, al is niet vastgesteld dat hij het zo zei.',
          ],
          why: [
            'Een werkinstructie is geschreven voor wie een taak leert. Standaardwerk is geschreven voor wie het werk stuurt: het zet plan en praktijk naast elkaar.',
            'Een verbetering is een verschil met hoe het was. Zonder vastgelegd uitgangspunt kun je dat verschil niet zien, en blijft elke verbetering een gevoel.',
          ],
          simpler: [
            'Denk aan een lesboek en een rooster. Het lesboek leert een leerling het vak. Het rooster laat de schoolleider in één blik zien of alle lessen lopen zoals gepland.',
            'Denk aan afvallen zonder weegschaal. Zonder weging aan het begin kun je later niet zeggen of het dieet werkt. De standaard is die weging aan het begin voor je werk.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'tempo',
          title: 'Tempo en volgorde',
          teach: [
            'De takttijd (takt time) is het tempo dat de klant vraagt: de beschikbare tijd gedeeld door de gevraagde aantallen. Zijn dat 27.000 seconden per dienst en 600 bakjes, dan is de takt 45 seconden per bakje.\n\nDe cyclustijd (cycle time) is hoe lang een operator echt over één rondje doet. Meet tien rondjes achter elkaar op de vloer en noteer de laagste tijd die steeds terugkomt. Een rondje met een probleem hoort op de probleemlijst, niet in de standaard.',
            'Is de cyclustijd langer dan de takt, dan haalt het station de vraag van de klant niet. Pas dan het werk of de volgorde aan, niet de operator.\n\nDe werkvolgorde (work sequence) is de vaste volgorde van de stappen, het lopen inbegrepen. Dat geeft minder vergeten, minder zoeken en gelijke kwaliteit tussen ploegen.',
          ],
          why: [
            'De klantvraag bepaalt hoeveel tijd je per stuk hebt: de takt is die vraag omgerekend naar seconden. Een rondje met storing laat zien wat mis kan gaan, niet wat de taak normaal kost.',
            'Doet een station er per stuk langer over dan de klant vraagt, dan loopt het steeds verder achter, hoe hard iemand ook werkt. Een vaste volgorde haalt variatie weg: dezelfde stappen, dezelfde looproute, dezelfde kwaliteit.',
          ],
          simpler: [
            'Denk aan een bakker die voor de ochtendspits een vast aantal broden klaar moet hebben. Daaruit volgt hoeveel tijd hij per brood heeft. Wat hij echt haalt, meet hij op een gewone ochtend, niet op de dag dat de oven stuk was.',
            'Denk aan de checklist van een piloot. De stappen staan altijd in dezelfde volgorde, wie er ook vliegt. Daardoor vergeet niemand iets en doet elke crew het hetzelfde.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'wip',
          title: 'Het onderhanden werk',
          teach: [
            'Het standaard onderhanden werk (standard work-in-process) is het kleinste aantal stuks dat in het proces moet liggen om soepel door te werken. Dat is één in elke machine, plus de stuks die eerst moeten afkoelen, drogen of uitharden. Ligt er veel meer, dan verbergt de voorraad problemen. Ligt er minder, dan staat iemand te wachten.',
          ],
          why: [
            'Stuks die moeten afkoelen, moeten ergens liggen, en hun aantal volgt uit de koeltijd gedeeld door de takt. Extra stuks erbovenop dempen storingen, maar houden ze ook uit het zicht.',
          ],
          simpler: [
            'Denk aan een buffet waarvan de schalen steeds net genoeg gevuld zijn. Staan er veel schalen te veel, dan merk je niet dat het eten snel op raakt. Staat er te weinig, dan wachten de gasten.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een levensmiddelenfabriek begeleid je de inpaklijn voor soep naar standaardwerk. De takt is 27.000 seconden per dienst / 600 bakjes = 45 seconden per bakje.\n\nStap 1: je meet met de teamleider tien rondjes achter elkaar op station 3, het lopen inbegrepen. Negen rondjes duren 42 tot 45 seconden, de meeste 42; één duurt 58, omdat de folierol op was. Je noteert 42 seconden, de laagste tijd die steeds terugkomt, en zet de folierol op de probleemlijst.\nStap 2: de werkvolgorde. Halverwege loopt de operator weg om folie te halen; het folierek komt binnen handbereik en de volgorde ligt vast: bakje pakken, gewicht checken, folie leggen, sealen, op de koelbaan schuiven.\nStap 3: het standaard onderhanden werk. Een geseald bakje hete soep moet 90 seconden afkoelen voordat station 4 het etiketteert: 90 / 45 = 2 bakjes op de koelbaan, plus 1 in de sealer, dus 3. Meer verbergt alleen problemen.\nStap 4: per station één blad met volgorde, tijd en onderhanden werk. De teamleider checkt het elk uur.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Standaardwerk? Dan worden we robots. Iedereen heeft zijn eigen manier, en die werkt prima.”',
      recall: [
        {
          q: 'Na het spuitgieten moet elk onderdeel 135 seconden afkoelen voordat de volgende stap het kan pakken. De takt is 45 seconden, en er zit altijd één onderdeel in de matrijs. Hoeveel stuks vormen het standaard onderhanden werk voor deze stap, koelrek en matrijs samen?',
          number: 4,
          tolerance: 0.1,
          unit: 'stuks',
          hint: 'Elke takt gaat er één onderdeel het rek in. Hoeveel takten blijft een onderdeel daar liggen? Tel daarna het stuk in de matrijs erbij.',
          why: '135 / 45 = 3 stuks die afkoelen, plus 1 in de matrijs = 4 stuks. Minder en de volgende stap wacht; meer verbergt alleen problemen.',
        },
        {
          q: 'Een blad bij het station geeft de stappen in volgorde, maar nog geen tempo of voorraadregel. Welke drie elementen horen volgens het Lean Enterprise Institute samen bij standaardwerk?',
          options: [
            'Takttijd, werkvolgorde en standaard onderhanden werk',
            'Cyclustijd, werkinstructie en standaard onderhanden werk',
            'Takttijd, werkvolgorde en kernpunten per stap',
            'Cyclustijd, werkvolgorde en een vaardigheidsmatrix',
          ],
          answer: 'Takttijd, werkvolgorde en standaard onderhanden werk',
          why: 'Het tempo van de klant, de volgorde en het minimale onderhanden werk samen maken de standaard. Kernpunten horen bij de werkinstructie, de cyclustijd is wat je meet en geen element.',
        },
        {
          q: 'De teamleider vraagt of het blad met kernpunten dat je voor nieuwe medewerkers schreef hetzelfde is als standaardwerk. Wat antwoord je?',
          options: [
            'Ja, beide leggen de stappen van de taak vast, het verschil zit in de opmaak',
            'Nee, standaardwerk gaat over de hele lijn en de instructie over één station',
            'Nee, standaardwerk is voor nieuwe medewerkers en de instructie voor ervaren',
            'Nee, de instructie leert de taak en standaardwerk laat zien of het loopt zoals gepland',
          ],
          answer: 'Nee, de instructie leert de taak en standaardwerk laat zien of het loopt zoals gepland',
          why: 'De werkinstructie leert een nieuwe medewerker de taak, met kernpunten. Standaardwerk is de norm waartegen de leidinggevende het lopende werk in één oogopslag vergelijkt.',
        },
        {
          q: 'Een manager wil de omsteltijd verbeteren, maar de drie ploegen werken elk op hun eigen manier. Waarom zeggen Lean-mensen dat je eerst een standaard nodig hebt?',
          options: [
            'Omdat de klant anders geen bewijs krijgt dat het proces beheerst is',
            'Omdat je anders niet kunt zien of een verandering echt een verbetering is',
            'Omdat je anders niet weet welke operator het snelst of langzaamst werkt',
            'Omdat een standaard operators ervan weerhoudt zelf nog iets te veranderen',
          ],
          answer: 'Omdat je anders niet kunt zien of een verandering echt een verbetering is',
          why: 'Een verbetering is beter dan iets; zonder vastgelegd uitgangspunt kun je niet vergelijken. De standaard is juist het vertrekpunt voor kaizen, geen rem erop en geen ranglijst van mensen.',
        },
        {
          q: 'Een operator doet op zijn station steeds een rondje in zo’n 50 seconden. De takt is 45 seconden. Wat zegt dat?',
          options: [
            'Hij werkt te langzaam en moet sneller leren werken',
            'De takt moet omhoog naar 50 seconden, want dat haalt hij',
            'Het station haalt de vraag niet, dus het werk of de volgorde moet anders',
            'Er is niets aan de hand, want de cyclustijd is gewoon wat hij doet',
          ],
          answer: 'Het station haalt de vraag niet, dus het werk of de volgorde moet anders',
          why: 'De takt komt van de klant en staat vast. Is de cyclustijd langer, dan ligt dat aan de inrichting van het werk, niet aan het tempo van de operator.',
        },
      ],
      practice: [
        {
          q: 'Je bouwt standaardwerk voor een station. Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Het tempo dat de klant vraagt', 'Takttijd'],
            ['Hoe lang een operator echt over één rondje doet', 'Cyclustijd'],
            ['De vaste volgorde van de stappen, het lopen inbegrepen', 'Werkvolgorde'],
            ['Het kleinste aantal stuks dat in het proces moet liggen', 'Standaard onderhanden werk'],
          ],
          why: 'De takt komt van de klant, de cyclustijd meet je op de vloer, de werkvolgorde legt de stappen vast en het onderhanden werk telt de stuks onderweg.',
        },
        {
          q: 'Je maakt standaardwerk voor één station op een inpaklijn. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: [
            'Meet tien rondjes op de vloer en noteer de laagste tijd die steeds terugkomt',
            'Leg de werkvolgorde vast, het lopen inbegrepen',
            'Bepaal het standaard onderhanden werk',
            'Zet volgorde, tijd en onderhanden werk op één blad bij het station',
          ],
          why: 'Eerst meet je wat het werk echt kost, dan leg je de volgorde vast en tel je de stuks onderweg, en pas dan zet je alles op het blad bij het station.',
        },
      ],
      situation: {
        scene: 'Je werkt bij een kunststoffabriek aan een nieuwe assemblagecel. De ploegleider van de dagploeg, Ronald, zegt: “Schrijf jij maar wat op, wij doen het toch op onze manier. Mijn mensen weten echt wel hoe je een deksel monteert.”',
        ask: 'Hoe krijg je standaardwerk dat de ploegen echt gebruiken?',
        model: '“Jouw mensen weten het beter dan ik, dus ik wil het niet opschrijven, ik wil dat zij het opschrijven. Laten we morgen met je twee snelste operators tien rondjes meten en kijken waarom die sneller zijn. Wat werkt, wordt de standaard voor alle ploegen. En als iemand straks een betere manier vindt, passen we het blad aan.”',
        rubric: [
          'Laat de operators de standaard zelf maken',
          'Meet op de vloer in plaats van te schrijven achter een bureau',
          'Maakt duidelijk dat de standaard mag verbeteren',
        ],
        pushback: {
          lines: [
            '“Tien rondjes meten met een stopwatch? Dan voelen mijn mensen zich gecontroleerd.”',
            '“En straks gebruikt het management die tijden om ons op te jagen.”',
          ],
          model: '“Begrijpelijk. We meten de stappen, niet de mensen, en de operators houden zelf de stopwatch vast als ze willen. De tijden gaan niet naar een beoordeling; ze laten zien waar het werk stokt. Zie je dat het toch tegen jullie gebruikt wordt, zeg het, dan stop ik ermee.”',
          rubric: [
            'Neemt de angst voor controle serieus',
            'Legt uit waarvoor de metingen wel en niet zijn',
            'Geeft de ploegleider een concrete manier om hem erop aan te spreken',
          ],
        },
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit waarom standaardwerk geen keurslijf is, maar het vertrekpunt voor verbeteren.',
      terms: [
        { term: 'Standaardwerk', def: 'De vastgelegde huidige beste manier om een taak te doen: takt, werkvolgorde en standaard onderhanden werk.' },
        { term: 'Takttijd', def: 'Het tempo dat de klant vraagt: beschikbare productietijd gedeeld door de gevraagde aantallen.' },
        { term: 'Cyclustijd', def: 'Hoe lang een operator of machine echt over één rondje doet, gemeten op de vloer.' },
        { term: 'Werkvolgorde', def: 'De vaste volgorde van de stappen van een taak, inclusief het lopen.' },
        { term: 'Standaard onderhanden werk', def: 'Het kleinste aantal stuks in het proces dat nodig is om soepel door te werken.' },
      ],
    },
    {
      id: 'pm.land.skills',
      gist: 'Een vaardigheidsmatrix op de werkvloer laat dagelijks zien wie waar kan werken en wie wat moet leren; mik op minstens drie mensen per station.',
      title: 'De vaardigheidsmatrix en multi-inzetbaarheid',
      pre: [
        {
          q: 'In een cel hangt een vaardigheidsmatrix met de datum van vorig jaar, terwijl er sindsdien twee mensen zijn vertrokken. Wat zegt dat het waarschijnlijkst?',
          options: [
            'Dat de vaardigheden stabiel zijn en één update per jaar genoeg is',
            'Dat de teamleider de matrix wel gebruikt, maar de datum vergeten is',
            'Dat de teamleider bezetting en training niet met de matrix plant',
            'Dat HR een actuelere versie bijhoudt waar de teamleider mee werkt',
          ],
          answer: 'Dat de teamleider bezetting en training niet met de matrix plant',
          why: 'Een matrix die dagelijks gebruikt wordt, verandert vaak, zeker na vertrek van mensen. Een oude datum wijst meestal op een muurversiering; een versie in HR die niemand op de vloer ziet, stuurt niets.',
        },
      ],
      parts: [
        {
          id: 'matrix',
          title: 'De matrix op de vloer',
          teach: [
            'Het is maandagochtend en twee operators zijn ziek. De teamleider kijkt naar het bord naast de cel: een tabel met de medewerkers in de rijen en de taken in de kolommen. Zo’n vaardigheidsmatrix (skills matrix) laat in elk vakje zien hoe goed iemand die taak beheerst.',
            'In Lean hangt hij op de werkvloer, bij het teambord, en de teamleider gebruikt hem elke dag: wie zet ik vandaag waar, en wie moet wat leren? Een matrix in een HR-systeem die niemand op de vloer ziet, stuurt niks.',
          ],
          why: [
            'Wie wat kan, zie je pas als het per persoon en per taak naast elkaar staat. In een tabel valt een station met maar één kenner meteen op.',
            'Een tabel stuurt alleen als de mensen die plannen hem dagelijks zien. In een systeem dat alleen HR opent, loopt hij uit de pas met de werkvloer.',
          ],
          simpler: [
            'Denk aan een voetbalteam met een lijst van wie op welke positie kan spelen. Zijn er twee spelers geblesseerd, dan zie je in één blik wie er kan invallen.',
            'Denk aan een weerbericht dat in een la ligt. Het klopt misschien, maar niemand kijkt ernaar voordat hij de deur uitgaat. Een bord op de vloer is het weerbericht bij de voordeur.',
          ],
          ask: ['r2'],
        },
        {
          id: 'iluo',
          title: 'Vier niveaus: ILUO',
          teach: [
            'Veel fabrieken gebruiken ILUO, een schaal uit de Japanse industrie met vier letters. I: in opleiding, alleen onder begeleiding. L: doet het zelfstandig volgens de standaard. U: haalt ook de standaardtijd en lost gewone problemen op. O: kan het anderen leren.',
            'Bedrijven definiëren de letters verschillend. Spreek per fabriek af wat elke letter betekent en beoordeel op wat je ziet, niet op gevolgde uren.\n\nAlleen iemand op O leert een taak aan een ander. Wie het zelf goed kan, kan het daarom nog niet overdragen.',
          ],
          why: [
            'Een taak beheersen heeft lagen: eerst kun je het nog niet zonder hulp, dan zelf, dan ook in tempo en bij problemen, en pas dan weet je genoeg om het door te geven.',
            'Een letter zegt niets zonder afspraak wat hij inhoudt. En wat iemand kan, zie je alleen in het werk zelf: uren in een cursus meten aanwezigheid, geen kunnen.',
          ],
          simpler: [
            'Denk aan de rijopleiding. Eerst rijd je met een instructeur naast je. Dan rij je zelf, daarna ook in de drukte en bij pech. Pas helemaal aan het eind kun je zelf een ander leren rijden.',
            'Denk aan een zwemdiploma. Het zegt niet hoeveel uur je in het bad lag, maar wat je kunt. Een instructeur kijkt of je het echt doet.',
          ],
          pictures: [
            {
              id: 'pm.land.skills.iluo',
              alt: 'De vier ILUO-niveaus in volgorde: in opleiding, zelfstandig, ook de standaardtijd en problemen, en anderen kunnen leren.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'three',
          title: 'Meer dan één kenner',
          teach: [
            'Multi-inzetbaarheid (cross-training) betekent dat mensen meerdere stations kunnen draaien. Dat vangt ziekte, vakantie en wisselende vraag op, en maakt rouleren mogelijk, wat zwaar werk eerlijker verdeelt.',
            'Een veelgebruikte vuistregel is de regel van drie (rule of three): per station minstens drie mensen die het zelfstandig kunnen, dus op L of hoger. Met twee ben je bij één zieke en één vakantie meteen kwetsbaar. Het is een vuistregel, geen norm; kritieke stations willen soms meer.',
          ],
          why: [
            'Kan maar één persoon een taak, dan hangt het werk aan die persoon. Elke extra kenner maakt het werk minder afhankelijk van wie er die dag is.',
            'Op een gewone dag is er altijd wel iemand ziek of op vakantie. Met drie kenners kan er één wegvallen en nog één met vakantie zijn; met twee heb je dan geen reserve meer.',
          ],
          simpler: [
            'Denk aan een huis met één sleutel. Is die kwijt, dan kom je er niet meer in. Reservesleutels maken je minder afhankelijk van die ene sleutel.',
            'Denk aan een brandweerwacht. Er moeten altijd genoeg mensen dienst hebben, ook als er een paar ziek zijn. Een gevaarlijker gebouw vraagt een grotere reserve.',
          ],
          ask: ['r1'],
        },
        {
          id: 'plan',
          title: 'Van gaten naar een plan',
          teach: [
            'Tel per station hoeveel mensen op L of hoger zitten, en zet de tekorten in een trainingsrooster (training timetable): wie, welk station, door welke trainer, in welke week.\n\nTrain met Job Instruction (voordoen, samen doen, laten doen, checken) en laat alleen iemand op O trainen. Plan realistisch: een nieuwe taak tot L brengen kost vaak weken oefening, niet een middag.',
            'Wat vaak misgaat: de matrix wordt een beoordelingsinstrument, mensen voelen zich afgerekend en vullen hem gunstig in. Of de teamleider zet steeds de beste operator, de enige op O, op het lastigste station, zodat niemand anders het leert. Een scherpe vraag: “Wie kan dit station draaien als Fatima morgen ziek is?”',
          ],
          why: [
            'Een gat in de matrix verdwijnt pas als iemand oefent, en oefenen kost tijd op de echte machine. Een rooster dwingt af dat die tijd er ook komt.',
            'Wie het lastigste station het best kan, wordt er steeds weer neergezet, want dat is op korte termijn het veiligst. Zo krijgt niemand anders de kans het te leren en groeit de afhankelijkheid.',
          ],
          simpler: [
            'Denk aan een bibliotheek die een invalkracht voor de balie wil. Dat lukt niet door het op te schrijven. Iemand moet wekelijks meelopen onder de ogen van een collega, en het rooster moet dat inplannen.',
            'Denk aan een kok die alle moeilijke gerechten kookt omdat hij ze het best kan. Niemand anders leert ze, en als hij ziek is, gaat de keuken dicht.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een kunststoffabriek draait een cel met vijf stations en acht operators. De matrix, net bijgewerkt met de teamleider, laat zien hoeveel mensen per station op L of hoger zitten: station 1: vier, station 2: twee, station 3: twee, station 4: één, station 5: nul. Eén operator, Kees, zit op O voor stations 2, 3 en 4. Station 5 is de nieuwe lekdichtheidstester; die draait nu de procesengineer.',
            ask: 'Hoeveel kwalificaties kom je tekort volgens de regel van drie, waar begin je, en hoe ziet je trainingsrooster eruit?',
            reveal: 'Nodig: 5 × 3 = 15. Aanwezig, met een maximum van drie per station: 3 + 2 + 2 + 1 + 0 = 8. Tekort: 7.\n\nBegin bij het grootste risico: station 5, daar kan geen operator het, en station 4, dat hangt aan één persoon. De procesengineer, de enige op O daar, leert eerst drie operators station 5 met Job Instruction; Kees traint er twee op station 4 en daarna één op station 2 en één op station 3.\n\nRooster: twee kwalificaties per maand, want elke leerling heeft weken oefening nodig. Na vier maanden zit elk station op drie, en de teamleider checkt de matrix elke week bij het teambord.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Alleen Kees kan station 4 draaien. Als Kees op vakantie is, plannen we die order gewoon niet.”',
      recall: [
        {
          q: 'Station 4 heeft één operator op O en twee op L. Je wilt een vierde operator opleiden met Job Instruction. Wie laat je de training geven?',
          options: [
            'Een operator op U, die haalt de standaardtijd en lost de gewone problemen op',
            'Een operator op L, die zit dicht bij de leerling en weet hoe het voelt',
            'De teamleider, want hij is verantwoordelijk voor de bezetting van de cel',
            'De operator op O, want dat niveau kan de taak aan anderen leren',
          ],
          answer: 'De operator op O, want dat niveau kan de taak aan anderen leren',
          why: 'Alleen iemand op O traint met Job Instruction. U haalt de standaardtijd maar is nog geen trainer; de teamleider hoeft de taak zelf niet te beheersen.',
        },
        {
          q: 'Een lijn heeft 7 stations. Volgens de regel van drie wil je per station drie mensen op L of hoger. Nu zijn er 13 van zulke kwalificaties, en geen station heeft er meer dan drie. Hoeveel kwalificaties moet je er nog bij trainen?',
          number: 8,
          tolerance: 0.1,
          unit: 'kwalificaties',
          hint: 'Reken eerst uit hoeveel kwalificaties je in totaal nodig hebt: stations maal drie.',
          why: '7 × 3 = 21 nodig; 21 − 13 = 8 erbij.',
        },
        {
          q: 'Het hoofdkantoor wil de vaardigheidsmatrix van je cel voortaan alleen digitaal in het HR-systeem bijhouden. Wat is je beste argument om hem ook op de vloer te houden?',
          options: [
            'De teamleider gebruikt hem dagelijks om bezetting en training te plannen',
            'Operators zien dan wie de hoogste score heeft en trekken zich daaraan op',
            'De auditor van de klant controleert de matrix liever op papier',
            'HR hoeft de matrix dan niet meer zelf te beheren en bij te werken',
          ],
          answer: 'De teamleider gebruikt hem dagelijks om bezetting en training te plannen',
          why: 'Een matrix is een stuurmiddel voor vandaag en volgende week. Een ranglijst voor operators is precies hoe hij een beoordelingsinstrument wordt en dat wil je niet.',
        },
        {
          q: 'Bij elke omstelling zet de teamleider Kees, de enige op O, op het lastigste station 4. De kwaliteit daar is goed. Wat is op termijn het risico?',
          options: [
            'Dat de andere operators zich achtergesteld voelen en de ploeg verlaten',
            'Dat Kees door het lastige werk te weinig tijd houdt om te trainen',
            'Dat niemand anders het station leert en de cel van Kees afhangt',
            'Dat de kwaliteit op station 4 daalt doordat Kees te veel overwerkt',
          ],
          answer: 'Dat niemand anders het station leert en de cel van Kees afhangt',
          why: 'Kortetermijnzekerheid bouwt een afhankelijkheid op die bij ziekte of vertrek de cel stillegt. Gekrenkte collega’s en overwerk zijn mogelijke bijeffecten, maar niet het structurele risico van de lijst.',
        },
      ],
      practice: [
        {
          q: 'Je legt een operator uit hoe de ILUO-schaal werkt. Koppel elke omschrijving aan de letter.',
          kind: 'match',
          pairs: [
            ['Werkt alleen onder begeleiding', 'I'],
            ['Doet het zelfstandig volgens de standaard', 'L'],
            ['Haalt ook de standaardtijd en lost gewone problemen op', 'U'],
            ['Kan het anderen leren', 'O'],
          ],
          why: 'I is nog in opleiding, L kan het alleen, U haalt ook tijd en problemen en alleen O kan het door anderen laten leren.',
        },
        {
          q: 'Op station 4 kan nog maar één operator het werk alleen, Kees, de enige op O. Hij zit op vakantie en je wilt dat dit niet meer kan gebeuren. Kies alle juiste maatregelen.',
          kind: 'all',
          options: [
            'Kees laat twee andere operators trainen met Job Instruction',
            'De teamleider zet Kees voortaan dagelijks op station 4',
            'Het trainingsrooster noemt wie, welk station en welke week',
            'De matrix wordt weer in het HR-systeem bewaard, weg van de vloer',
            'De teamleider checkt de matrix wekelijks bij het teambord',
          ],
          answers: [
            'Kees laat twee andere operators trainen met Job Instruction',
            'Het trainingsrooster noemt wie, welk station en welke week',
            'De teamleider checkt de matrix wekelijks bij het teambord',
          ],
          why: 'Kees traint anderen volgens een rooster en de teamleider houdt de matrix vers. Kees dagelijks op het station zetten houdt de afhankelijkheid in stand, en de matrix in HR laat niemand op de vloer iets zien.',
        },
      ],
      situation: {
        scene: 'Bij een metaalbedrijf wil de productiemanager dat je “even een vaardigheidsmatrix maakt” voor de audit van een klant volgende maand. Hij wil een mooi overzicht in Excel. De teamleiders weten er nog niks van.',
        ask: 'Wat stel je voor?',
        model: '“Ik kan een overzicht voor de audit maken, maar dan hebben we een document. Wat ik zou willen: elke teamleider vult met zijn mensen de matrix in bij het teambord, op wat ze zien, niet op cursussen. Dan zie je waar je kwetsbaar bent, bijvoorbeeld stations met maar één persoon. Daar maken we een trainingsrooster voor. De auditor ziet dan een matrix die echt gebruikt wordt.”',
        rubric: [
          'Maakt het verschil tussen een auditdocument en een stuurmiddel duidelijk',
          'Laat de teamleiders de matrix met hun mensen invullen op wat ze zien',
          'Koppelt de matrix aan een trainingsrooster voor de gaten',
        ],
        pushback: {
          lines: [
            '“De audit is over vier weken. Ik heb geen tijd voor een heel traject met teamleiders.”',
            '“En als mensen zien dat ze op I staan, krijg ik gedoe met de OR.”',
          ],
          model: '“Vier weken is genoeg: per teamleider kost het invullen een uur met zijn ploeg. Over de OR, de ondernemingsraad: terecht punt. Laten we het brengen als een plan om mensen breder te trainen, niet als beoordeling, en de OR vooraf informeren. Een I betekent ‘krijgt training’, niet ‘doet het slecht’.”',
          rubric: [
            'Laat zien dat het binnen de tijd past',
            'Neemt de zorg over de OR serieus en stelt voor die vooraf te informeren',
            'Brengt de matrix als ontwikkeling, niet als afrekening',
          ],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom een vaardigheidsmatrix op de vloer meer oplevert dan een overzicht voor de audit.',
      terms: [
        { term: 'Vaardigheidsmatrix', def: 'Een tabel van medewerkers en taken die per vakje laat zien hoe goed iemand een taak beheerst.' },
        {
          term: 'ILUO',
          def: 'Een vierstappenschaal voor vaardigheid: in opleiding, zelfstandig, ook op tijd en met problemen, kan anderen trainen. Bedrijven definiëren de letters verschillend.',
        },
        { term: 'Multi-inzetbaarheid', def: 'Dat medewerkers meerdere stations of taken zelfstandig kunnen doen.' },
        { term: 'Regel van drie', def: 'Een vuistregel: per station minstens drie mensen die het zelfstandig kunnen.' },
        { term: 'Trainingsrooster', def: 'Een plan wie welk station van welke trainer leert, en in welke week.' },
      ],
    },
    {
      id: 'pm.land.sdca',
      gist: 'Houd de standaard levend: SDCA onderhoudt de huidige standaard, PDCA verbetert hem, en een betere manier wordt na een test de nieuwe standaard.',
      title: 'De standaard levend houden',
      pre: [
        {
          q: 'Een operator heeft een snellere manier gevonden om een mal in te stellen en doet het in zijn eigen ploeg al zo. Wat is de beste reactie?',
          options: [
            'De ploegleider vraagt hem terug te gaan naar het blad tot het management beslist',
            'Testen met een meting, bij succes het blad aanpassen en de ploegen trainen',
            'Het zo laten, want ploegen mogen hun eigen beste manier van werken houden',
            'Het voorstel naar engineering sturen voor een studie van enkele maanden',
          ],
          answer: 'Testen met een meting, bij succes het blad aanpassen en de ploegen trainen',
          why: 'Een standaard is de huidige beste manier. Een betere manier hoort na een test de nieuwe standaard voor iedereen te worden; een kleine verbetering houd je dicht bij de vloer, niet in een lange studie.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Onderhouden en verbeteren',
          teach: [
            'Een project bracht met PDCA de omsteltijd van een kantbank van 40 naar 30 minuten. Drie maanden later is die weer 38 minuten, omdat ploegen terugvallen op hun eigen manier. Masaaki Imai, die kaizen in het Westen bekend maakte, verdeelt het werk van managers daarom in twee taken: onderhoud (zorgen dat de huidige standaard gevolgd wordt) en verbeteren (de standaard omhoog brengen).',
            'Voor verbeteren gebruik je PDCA: Plan, Do, Check, Act, de verbetercyclus van plannen, proberen, checken en vastleggen. Voor onderhoud gebruik je SDCA: Standardize, Do, Check, Act. Eerst de standaard vastleggen, dan doen, checken of het werk de standaard volgt, en bijsturen als dat niet zo is.\n\nDe twee horen bij elkaar. Na elke verbetering met PDCA volgt SDCA, anders zakt de winst weg.',
          ],
          why: [
            'Een nieuwe manier die niet is vastgelegd, is alleen nog een afspraak in hoofden. Onder druk grijpt iedereen terug naar wat hij kent, en dan zakt de winst weg.',
            'SDCA houdt vast wat PDCA heeft gewonnen. Wie SDCA serieus doet, ziet bovendien waar de standaard knelt, en dat is de input voor de volgende PDCA.',
          ],
          simpler: [
            'Denk aan een tuin die je net hebt aangelegd. Zonder onderhoud groeit het onkruid terug. Een verbetering zonder onderhoud is als een tuin die je opruimt en daarna aan zijn lot overlaat.',
            'Denk aan een bergbeklimmer. Elke stap omhoog zet hij vast met een haak, anders glijdt hij bij de volgende stap terug. PDCA is de stap omhoog, SDCA de haak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'living',
          title: 'Een standaard is geen wet',
          teach: [
            'Kaizen is in Lean het stap voor stap verbeteren door de mensen die het werk doen. Een standaard is dus de beste bekende methode (best known method) van vandaag, geen wet. Morgen kan iemand een betere vinden, en dan wordt die de nieuwe standaard.',
            'Experts twisten over wie de standaard schrijft. In de Toyota-traditie, zoals Jeffrey Liker die beschrijft, schrijven teamleden en teamleiders hun eigen standaarden; in veel westerse fabrieken doet de engineer dat. Het eerste geeft eigenaarschap, het tweede soms meer technische zorgvuldigheid.\n\nScherpe vraag: “Wanneer is dit blad voor het laatst aangepast, en door wie?”',
          ],
          why: [
            'Een standaard is de beste manier die je nu kent. Omdat mensen in het dagelijks werk steeds iets leren, schuift die beste manier op, en moet het blad meebewegen.',
            'Wie het blad zelf schrijft, voelt zich er eigenaar van en past het aan als het niet klopt. Een engineer weet meer van de techniek, maar staat niet dagelijks aan de machine.',
          ],
          simpler: [
            'Denk aan het stratenplan van je stad. Het is de beste kaart van nu. Komt er een nieuwe weg bij, dan teken je de kaart opnieuw, anders loop je vast.',
            'Denk aan de spelregels van een gezelschapsspel. Hebben de spelers ze zelf opgesteld, dan houden ze zich er beter aan en passen ze ze aan als iets niet werkt. Regels van buiten voelen als regels van een ander.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'route',
          title: 'Hoe een standaard verandert',
          teach: [
            'Spreek af hoe een standaard verandert. Een gangbare route: de operator stelt iets voor, de teamleider test het een paar dagen in één ploeg en meet, de proceseigenaar keurt goed, het blad wordt aangepast, alle ploegen worden getraind met Job Instruction, en de oude versie gaat van de vloer.\n\nDat laatste vergeten projecten vaak. Versiebeheer (version control), met een versienummer en datum op elk blad, voorkomt dat er drie versies naast elkaar hangen.',
            'Grote veranderingen, zoals een nieuwe machine of een andere volgorde die kwaliteit raakt, gaan langs engineering of kwaliteit. Kleine verbeteringen houd je juist dicht bij de vloer, want een wekenlange goedkeuringsronde doodt elk voorstel.\n\nHoud bij hoeveel voorstellen er komen en hoe snel ze getest worden. Komen er geen, dan is de standaard niet perfect, maar voelt niemand zich eigenaar.',
          ],
          why: [
            'Een verandering die niet is getest, kan de kwaliteit raken. Een verandering die niet is getraind, laat twee manieren naast elkaar bestaan, en dan gaat het mis bij de overgang.',
            'Een lange goedkeuringsronde leert mensen dat voorstellen toch niets opleveren, dus ze stoppen of doen het stiekem. Grote wijzigingen kunnen kwaliteit of veiligheid raken, dus daar is een tweede paar ogen nodig.',
          ],
          simpler: [
            'Denk aan een nieuwe huisregel in een gezin. Eerst probeer je hem een paar dagen, dan praat iedereen mee, dan hangt de nieuwe regel op de koelkast en gaat de oude lijst weg. Anders gelden er twee regels tegelijk.',
            'Denk aan een ideeënbus waar nooit iets mee gebeurt. Na een tijd stopt iedereen met briefjes schrijven. Een lege bus betekent niet dat alles goed gaat, maar dat niemand nog gelooft dat het uitmaakt.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een metaalbedrijf heeft operator Yusuf in de dagploeg een klemvolgorde bedacht die het omstellen (changeover) van de kantbank 4 minuten korter maakt. Zijn ploeg doet het al drie weken zo. De avondploeg niet: die werkt volgens het blad aan de machine. Vorige week ontstond er in de avond afkeur omdat een collega half de oude en half de nieuwe manier deed. De teamleider wil “gewoon weer iedereen volgens het blad”.',
            ask: 'Wat zou jij voorstellen, stap voor stap?',
            reveal: 'Niet terug naar het oude blad, maar de verbetering netjes vastleggen. PDCA: de teamleider test Yusufs volgorde een week in beide ploegen en meet de omsteltijd en de afkeur. Werkt het, dan SDCA: het blad wordt aangepast met een nieuw versienummer, Yusuf traint met de teamleider elke ploeg met Job Instruction, het oude blad gaat weg.\n\nDaarna checkt de teamleider een paar weken of iedereen de nieuwe volgorde volgt. En je spreekt met de proceseigenaar af hoe een volgend voorstel loopt, zodat het niet weer drie weken in één ploeg blijft hangen.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “De standaard is de standaard. Daar ga je niet zomaar aan zitten.”',
      recall: [
        {
          q: 'Een project bracht met PDCA de omsteltijd van 40 naar 30 minuten. Drie maanden later is die weer 38 minuten, omdat ploegen terugvallen op hun eigen manier. Welke stap is na de verbetering overgeslagen?',
          options: [
            'PDCA nog een keer, nu met een scherper doel voor de omsteltijd',
            'Een nieuwe nulmeting en een nieuw projectplan voor de lijn',
            'SDCA: de nieuwe standaard vastleggen en checken of hij gevolgd wordt',
            'Een verbeterteam met een eigen coördinator voor de komende maanden',
          ],
          answer: 'SDCA: de nieuwe standaard vastleggen en checken of hij gevolgd wordt',
          why: 'Na PDCA volgt SDCA: vastleggen, doen en checken, anders zakt de winst weg. Nog een PDCA verbetert verder, maar houdt de eerste winst niet vast.',
        },
        {
          q: 'Een operator stelt een snellere klemvolgorde voor. De teamleider weigert met “de standaard is de standaard”. Welke gedachte uit Lean mist hij?',
          options: [
            'Dat een standaard een wet is en wijzigen een zaak van engineering of kwaliteit is',
            'Dat de standaard de beste bekende methode van nu is en na een test mag veranderen',
            'Dat ploegen de standaard naar eigen inzicht en tempo mogen aanpassen',
            'Dat een standaard bedoeld is voor nieuwe medewerkers in hun eerste maand op de vloer',
          ],
          answer: 'Dat de standaard de beste bekende methode van nu is en na een test mag veranderen',
          why: 'Een standaard legt de huidige beste manier vast, juist zodat je kunt zien wanneer iets beter is. De eerste optie is wat de teamleider denkt; vrij aanpassen per ploeg is het andere uiterste.',
        },
        {
          q: 'Bij een metaalbedrijf is een betere klemvolgorde na een weekproef goedgekeurd en het blad aangepast. Welke stap vergeten projecten daarna het vaakst?',
          options: [
            'De operator van het idee bedanken in het weekoverleg',
            'Het nieuwe blad door engineering laten beoordelen voor gebruik',
            'Het resultaat van de proef melden aan de proceseigenaar',
            'De ploegen trainen en de oude versie van de vloer halen',
          ],
          answer: 'De ploegen trainen en de oude versie van de vloer halen',
          why: 'Zonder training en zonder het oude blad weg te halen hangen er straks twee manieren naast elkaar. Bedanken, narekenen en melden zijn goed, maar het werk op de vloer valt om zonder de vierde.',
        },
        {
          q: 'Op een lijn met dertig operators komen al een halfjaar geen verbetervoorstellen meer binnen, terwijl de standaard drie jaar oud is. Wat is de meest waarschijnlijke verklaring?',
          options: [
            'Niemand voelt zich eigenaar van de standaard, of voorstellen blijven te lang liggen',
            'De standaard is na drie jaar gebruik inmiddels zo goed dat er niets meer te verbeteren valt',
            'De operators zijn tevreden met hun werk en hebben geen klachten',
            'De voorstellen zijn zo klein dat niemand ze nog opschrijft',
          ],
          answer: 'Niemand voelt zich eigenaar van de standaard, of voorstellen blijven te lang liggen',
          why: 'Elk proces kan beter; stilte wijst meestal op een systeem dat voorstellen ontmoedigt. “Zo goed dat er niets te verbeteren valt” is de comfortabele verklaring, niet de waarschijnlijke.',
        },
      ],
      practice: [
        {
          q: 'Je legt een teamleider het verschil uit tussen de begrippen rond een standaard. Koppel elke omschrijving aan het begrip.',
          kind: 'match',
          pairs: [
            ['Eerst vastleggen, dan doen, checken of de standaard gevolgd wordt, en bijsturen', 'SDCA'],
            ['Een verbetering plannen, proberen, checken en vastleggen', 'PDCA'],
            ['Stap voor stap verbeteren door de mensen die het werk doen', 'Kaizen'],
            ['De beste manier die we nu kennen, geen wet', 'Beste bekende methode'],
          ],
          why: 'SDCA houdt de standaard overeind en PDCA verbetert hem. Kaizen is het verbeteren zelf, en de beste bekende methode is wat de standaard vandaag is.',
        },
        {
          q: 'Een operator heeft een betere volgorde bedacht. Zet de stappen van de wijzigingsroute in de juiste volgorde.',
          kind: 'order',
          items: [
            'De operator stelt de nieuwe volgorde voor',
            'De teamleider test hem een paar dagen in één ploeg en meet',
            'De proceseigenaar keurt goed en het blad krijgt een nieuw versienummer',
            'Alle ploegen worden getraind en de oude versie gaat van de vloer',
          ],
          why: 'Eerst een voorstel, dan een test met meting, dan goedkeuring en een nieuw blad, en pas daarna training van alle ploegen en het weghalen van het oude blad.',
        },
      ],
      situation: {
        scene: 'Bij een kabelfabrikant heb je drie maanden geleden standaardwerk ingevoerd op de extrusielijn. Bij je follow-up zie je dat de bladen aan de machines nog versie 1 zijn, terwijl de operators je trots twee verbeteringen laten zien die ze “gewoon zijn gaan doen”. De kwaliteitsmanager is daar niet blij mee.',
        ask: 'Wat zeg je tegen de kwaliteitsmanager en de teamleider?',
        model: '“Het goede nieuws: de operators verbeteren zelf. Het risico: niemand legt het vast, dus de volgende ploeg of een nieuwe collega doet het anders. Ik stel voor dat we een korte route afspreken: voorstel, een week testen door de teamleider, jouw akkoord als het kwaliteit raakt, blad aanpassen met een versienummer, alle ploegen trainen. Dan houden we de energie en jij de grip.”',
        rubric: [
          'Waardeert dat de operators zelf verbeteren',
          'Benoemt het risico van niet vastgelegde veranderingen',
          'Stelt een korte, concrete wijzigingsroute voor met een rol voor kwaliteit',
        ],
        pushback: {
          lines: [
            '“Dit is precies waarom ik tegen dat hele standaardwerk was. Iedereen gaat maar wat doen.”',
            '“Elke wijziging moet langs mij. Zo werkt ons kwaliteitssysteem.”',
          ],
          model: '“Ik snap je zorg; ongecontroleerde wijzigingen zijn een echt risico. Wat raakt de productkwaliteit, moet langs jou. Maar als elke kleine verbetering weken wacht, stoppen de operators met voorstellen, of ze doen het stiekem, zoals nu. Kunnen we samen bepalen welke wijzigingen jouw akkoord nodig hebben en welke de teamleider mag goedkeuren?”',
          rubric: [
            'Erkent het kwaliteitsrisico',
            'Laat zien dat een te zware route het probleem verergert',
            'Stelt voor samen de grens tussen groot en klein af te spreken',
          ],
        },
      },
      sayIt: 'Leg een kwaliteitsmanager in 60 seconden uit waarom een standaard moet kunnen veranderen, en hoe je dat beheerst doet.',
      terms: [
        { term: 'PDCA', def: 'Plan, Do, Check, Act: de verbetercyclus van plannen, proberen, checken en vastleggen.' },
        { term: 'SDCA', def: 'Standardize, Do, Check, Act: de onderhoudscyclus die zorgt dat de huidige standaard gevolgd wordt.' },
        { term: 'Kaizen', def: 'Stap voor stap verbeteren, vooral door de mensen die het werk doen.' },
        { term: 'Beste bekende methode', def: 'De standaard als de beste manier die we nu kennen, niet als wet.' },
        { term: 'Versiebeheer', def: 'Elk standaardblad een versienummer en datum geven, zodat er maar één geldige versie op de vloer hangt.' },
      ],
    },
    // Onderwerp 2: adoptie en overdracht
    {
      id: 'pm.land.change',
      gist: 'Mensen gaan de nieuwe manier gebruiken als die makkelijker is dan de oude, hun directe baas ernaar vraagt en de oude manier weg is.',
      title: 'Wat adoptie echt drijft',
      pre: [
        {
          q: 'Wat voorspelt het best of operators een nieuwe werkwijze na het project blijven gebruiken?',
          options: [
            'Hoe helder en verzorgd de slides van de trainingssessie waren',
            'Hoeveel mails en posters de verandering vooraf aankondigden',
            'Of de directeur de verandering zelf op de vloer heeft aangekondigd',
            'Of hun directe leidinggevende er steeds naar blijft vragen',
          ],
          answer: 'Of hun directe leidinggevende er steeds naar blijft vragen',
          why: 'Mensen doen waar hun directe baas dag in dag uit aandacht aan besteedt. Slides, mails en een mooie kick-off helpen het begin, maar houden het gebruik niet vast.',
        },
      ],
      parts: [
        {
          id: 'adopt',
          title: 'Wat adoptie drijft',
          teach: [
            'Een nieuwe terminal staat naast de lijn. Na zes weken registreert maar 40% van de operators er hun stops op, terwijl iedereen de training kreeg. Verandermanagement is het werk om mensen echt op de nieuwe manier te laten werken. Adoptie betekent dat mensen de nieuwe manier echt gebruiken, ook als niemand kijkt.',
            'Vier dingen drijven adoptie in de praktijk. De nieuwe manier is makkelijker dan de oude voor wie het werk doet. Hun directe baas vraagt ernaar. Ze hebben het mee vormgegeven. En de oude manier is weg, dus er is geen terugvaloptie (fallback).\n\nKost het nieuwe proces de operator meer tijd dan het oude, dan redt geen enkele campagne het.',
          ],
          why: [
            'Mensen kiezen onder tijdsdruk de weg die het minste kost. Training maakt een verandering bekend, maar zegt niets over hoe makkelijk het werk daarna loopt.',
            'Op een drukke dienst grijp je naar wat het snelst gaat en wat je baas verwacht. Een oude manier die nog bereikbaar is, wint dan van een nieuwe die moeite kost.',
          ],
          simpler: [
            'Denk aan afval scheiden thuis. Iedereen weet hoe het moet. Toch gooit het hele gezin alles in dezelfde bak zodra de nieuwe bakken ver weg staan en niemand het ziet.',
            'Denk aan een nieuwe fietsroute langs het station. Zolang de oude, kortere weg open blijft, nemen mensen die als ze haast hebben. Pas als de oude weg dicht is, gebruikt iedereen de nieuwe.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'models',
          title: 'Twee blikken op verandering',
          teach: [
            'Twee modellen kom je steeds tegen. De acht stappen van Kotter (John Kotter, Leading Change, 1996) zijn voor de organisatie: urgentie creëren, een groep vormen die het trekt, het beeld helder maken, het communiceren, obstakels weghalen, snelle zichtbare successen boeken (quick wins), doorzetten, en het verankeren in hoe dingen werken. ADKAR, van het bureau Prosci (Jeff Hiatt), kijkt juist naar één persoon: wat die doorloopt om echt anders te gaan werken.',
          ],
          why: [
            'Een organisatie verandert door groepen, regels en leiderschap. Een persoon verandert door inzicht, wil en oefening. Daarom heb je een model voor het grote geheel en een voor de individuele medewerker nodig.',
          ],
          simpler: [
            'Denk aan een stad en een bewoner. De gemeente heeft een plan voor de hele stad: wegen, geld, regels. Een bewoner moet zelf besluiten ernaar te leven. Je hebt allebei nodig, maar het zijn andere plannen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'adkar',
          title: 'ADKAR: waar zit iemand vast?',
          teach: [
            'ADKAR beschrijft wat één persoon doorloopt: Awareness (ik weet dat het verandert), Desire (ik wil het), Knowledge (ik weet hoe), Ability (ik kan het in de praktijk) en Reinforcement (het blijft beloond worden). Een operator die het nieuwe proces kent en wil, maar op een drukke dienst nog niet snel genoeg kan, zit vast bij Ability.',
            'Gebruik ADKAR als diagnose, niet als slide. Niet bewust: ze moeten het van hun baas horen. Geen zin: zoek uit wat ze kwijtraken. Geen kennis: uitleggen. Kunnen het niet: oefenen op de werkplek. Geen bekrachtiging: iemand moet er elke week naar vragen.',
          ],
          why: [
            'Het model gaat uit van een volgorde: eerst weten, dan willen, kunnen en volhouden. Wie het niet wil, heeft niets aan oefenen. Of mensen dit altijd zo doorlopen, is niet bewezen.',
            'Elke stap heeft een eigen oorzaak en dus een eigen oplossing. Oefenen helpt iemand die wil maar niet kan, en helpt niet bij iemand die niet wil.',
          ],
          simpler: [
            'Denk aan iemand die gaat sporten. Eerst moet hij weten dat hij moet bewegen, dan er zin in krijgen, dan weten hoe, dan het echt kunnen, en daarna volhouden. Op elke stap kan hij blijven hangen.',
            'Denk aan een dokter die eerst vraagt waar het pijn doet voordat er medicijnen komen. Dezelfde klacht, “ik gebruik het niet”, heeft verschillende oorzaken en dus verschillende behandelingen.',
          ],
          pictures: [
            {
              id: 'pm.land.change.adkar',
              alt: 'De vijf ADKAR-stappen van één persoon, elk met wat die persoon zegt: Awareness, Desire, Knowledge, Ability, Reinforcement.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'people',
          title: 'Praat met de operators',
          teach: [
            'De mensenkant: zeg de reden in hun termen. Niet “om de OEE te verbeteren”, het cijfer voor hoeveel van zijn geplande tijd een lijn goed product maakt, maar “zodat je niet op zaterdag wordt opgeroepen omdat de lijn achterloopt”.\n\nWeet je niet waarom mensen niet meegaan, vraag het vijf van hen: “Wat maakt dit lastig om te gebruiken?” Meestal hoor je één praktisch ding dat je deze week kunt oplossen.',
            'Let op de weken na de livegang, de dag dat de nieuwe manier officieel start. Dan lokt de oude manier en komen de problemen boven.\n\nExperts twisten over de claim dat 70% van de veranderprogramma’s mislukt: een overzichtsstudie van Mark Hughes uit 2011 vond er geen stevig bewijs voor. Een scherpe vraag: “Wat verliest de operator als hij op de nieuwe manier werkt?”',
          ],
          why: [
            'Mensen wegen een verandering af tegen hun eigen dag. Het obstakel is meestal praktisch en alleen zichtbaar voor wie het werk doet, dus daar haal je het.',
            'Rond de livegang is de nieuwe manier nog onwennig en de oude nog vertrouwd. Daar kruipen mensen onder druk naartoe, en dan komen ook de fouten in het nieuwe ontwerp boven.',
          ],
          simpler: [
            'Denk aan een nieuwe parkeerregel in je buurt. “Voor de leefbaarheid” zegt bewoners weinig, “geen auto’s meer voor je deur in de nacht” wel. Wil je weten wat er mis gaat, vraag het aan een paar bewoners.',
            'Denk aan verhuizen naar een nieuw huis. De eerste weken zoek je nog naar het oude lichtknopje en rijd je per ongeluk naar je oude straat. Dan merk je ook dat de kast niet past.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsbedrijf moeten operators elke stop langer dan 2 minuten op een nieuwe terminal registreren, een touchscreen-pc naast de lijn. Na zes weken is maar 40% van de stops geregistreerd. Je loopt de vloer op en vraagt het acht operators.\n\nIedereen weet ervan (Awareness) en weet hoe het moet (Knowledge). Maar drie zeggen: “Er wordt toch nooit iets mee gedaan.” En twee zeggen dat de terminal aan het eind van de lijn staat, 30 meter van waar de stops gebeuren.\n\nTwee oplossingen: de ploegleider opent elke ploegstart met de top drie stops van gisteren en wat ermee gebeurt (Desire en Reinforcement), en onderhoud verplaatst de terminal naar het midden van de lijn (Ability). Vier weken later: 85% geregistreerd.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ze hebben allemaal de training gehad. Ze willen gewoon niet veranderen.”',
      recall: [
        {
          q: 'Operators kennen het nieuwe proces en willen het ook, maar op een drukke dienst lukt het ze nog niet snel genoeg, dus vallen ze terug op de oude manier. Waar in ADKAR zitten ze vast?',
          options: [
            'Awareness: ze weten nog niet dat de verandering eraan komt',
            'Desire: ze willen de nieuwe manier eigenlijk niet gebruiken',
            'Ability: ze kunnen het in de praktijk nog niet betrouwbaar',
            'Knowledge: ze weten niet hoe het nieuwe proces werkt',
          ],
          answer: 'Ability: ze kunnen het in de praktijk nog niet betrouwbaar',
          why: 'Ze weten het en willen het, maar kunnen het in de praktijk nog niet betrouwbaar: ze hebben oefening en steun op de werkplek nodig. Awareness, Desire en Knowledge zijn in de stem al uitgesloten.',
        },
        {
          q: 'Je wilt dat operators een nieuwe terminal naast de lijn echt gaan gebruiken. Wat drijft adoptie het meest?',
          options: [
            'Een campagne met posters over de voordelen op de prikborden van de fabriek',
            'Dat de nieuwe manier voor wie het werk doet makkelijker is dan de oude',
            'Extra training voor de operators over hoe de terminal werkt',
            'Een helder bericht van het hoofdkantoor over de redenen van de verandering',
          ],
          answer: 'Dat de nieuwe manier voor wie het werk doet makkelijker is dan de oude',
          why: 'Kost de nieuwe manier de operator meer moeite, dan redt geen campagne het. Een goed bericht over het waarom helpt, maar telt minder dan het gemak in het werk zelf.',
        },
        {
          q: 'Bij de livegang van een nieuw planbord blijft de oude Excel-lijst bereikbaar. Waarom pleit je er, vanuit adoptie gezien, voor hem weg te halen?',
          options: [
            'Om duidelijk te maken dat wie niet meewerkt hierop wordt aangesproken',
            'Omdat de acht stappen van Kotter dit op dat moment voorschrijven',
            'Omdat het bijhouden van twee lijsten de planners dubbel werk kost',
            'Zodat mensen onder druk niet op de oude manier terug kunnen vallen',
          ],
          answer: 'Zodat mensen onder druk niet op de oude manier terug kunnen vallen',
          why: 'Onder druk grijpen mensen terug naar wat ze kennen, als het er nog is. Werk besparen voor de planners is een bijvangst, geen reden voor adoptie.',
        },
        {
          kind: 'best',
          q: 'Na vier weken gebruikt maar 40% van de operators het nieuwe planbord en je weet niet waarom. Wat is de beste eerste stap?',
          options: [
            'Vijf operators vragen wat het lastig maakt om het bord te gebruiken',
            'De teamleiders vragen waarom hun operators het bord niet gebruiken',
            'Een herinneringsmail naar de operators sturen met uitleg over de training',
            'Het lage gebruik melden aan de sponsor en om nadruk van bovenaf vragen',
          ],
          answer: 'Vijf operators vragen wat het lastig maakt om het bord te gebruiken',
          close: 'De teamleiders vragen waarom hun operators het bord niet gebruiken',
          why: 'De reden is vaak praktisch en snel op te lossen, maar alleen de operators zelf kunnen hem vertellen. De teamleiders (tweede keus) winnen als je operators niet kunt spreken, bijvoorbeeld in een nachtploeg waar je niet bent; hun beeld is wel second-hand.',
        },
        {
          q: 'Een collega zegt: “Kotter en ADKAR zijn hetzelfde, het zijn allebei stappenplannen.” Wat is het verschil?',
          options: [
            'Kotter heeft acht stappen voor de organisatie, ADKAR vijf stappen die één persoon doorloopt',
            'Kotter is bedoeld voor de werkvloer en ADKAR voor het management',
            'ADKAR heeft acht stappen voor de organisatie en Kotter vijf voor één persoon',
            'Kotter gaat over weerstand en ADKAR over de communicatie',
          ],
          answer: 'Kotter heeft acht stappen voor de organisatie, ADKAR vijf stappen die één persoon doorloopt',
          why: 'Kotter kijkt naar de organisatie als geheel, ADKAR naar wat één persoon doorloopt. De andere opties wisselen de aantallen of de doelgroep om.',
        },
      ],
      practice: [
        {
          q: 'Operators gebruiken een nieuw proces niet. Koppel elke diagnose in ADKAR aan wat je dan doet.',
          kind: 'match',
          pairs: [
            ['Ze zijn niet bewust van de verandering', 'Laat hun directe baas het vertellen'],
            ['Ze hebben er geen zin in', 'Zoek uit wat ze kwijtraken'],
            ['Ze weten niet hoe het werkt', 'Leg het uit'],
            ['Ze kunnen het nog niet in de praktijk', 'Oefen op de werkplek'],
          ],
          why: 'Elke stap in ADKAR heeft een eigen oplossing: horen van de baas, het verlies begrijpen, uitleg en oefenen op de werkplek.',
        },
        {
          q: 'Een nieuwe terminal wordt maar half gebruikt. Welke acties helpen adoptie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De terminal dichter bij de lijn zetten',
            'De ploegleider laat bij de ploegstart zien wat er met de registraties gebeurt',
            'Posters ophangen met uitleg over de terminal',
            'Het papieren formulier weghalen zodra de terminal live is',
            'Een herinneringsmail met de uitleg van de training sturen',
            'Een paar operators vragen wat het lastig maakt',
          ],
          answers: [
            'De terminal dichter bij de lijn zetten',
            'De ploegleider laat bij de ploegstart zien wat er met de registraties gebeurt',
            'Het papieren formulier weghalen zodra de terminal live is',
            'Een paar operators vragen wat het lastig maakt',
          ],
          why: 'Makkelijker maken, laten zien dat er iets mee gebeurt, de terugvaloptie weghalen en de oorzaak bij de operators zelf ophalen helpen. Posters en een herinneringsmail veranderen niets aan de moeite.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder (grid operator), het bedrijf dat het regionale stroomnet beheert. Drie maanden geleden is een nieuwe app voor werkorders (work orders) uitgerold onder de monteurs: de app die zegt welke klus waar moet. De helft belt nog steeds de planner. De IT-lead zegt: “We hebben nog een trainingsronde nodig.”',
        ask: 'Wat vraag of doe je voordat je instemt met meer training?',
        model: 'Ik zou met twee of drie monteurs meerijden en vragen wat de app in het veld lastig maakt. Dan kijken waar ze vastzitten: weten ze hoe het moet maar hebben ze geen bereik of tijd, of zien ze het nut niet? En ik zou vragen of hun teamleiders de data uit de app gebruiken in hun eigen ochtendoverleg. Training helpt alleen als kennis het probleem is.',
        rubric: [
          'Gaat het veld in om de echte reden te vinden voordat hij een oplossing kiest',
          'Stelt vast waar mensen vastzitten in plaats van kennis aan te nemen',
          'Checkt of hun directe leidinggevenden het bekrachtigen',
        ],
        pushback: {
          lines: [
            '“De app werkt prima. De monteurs moeten het gewoon leren. Training is wat we altijd doen.”',
            '“Als je monteurs gaat vragen waarom, krijg je alleen geklaag over IT.”',
          ],
          model: '“De app kan prima werken, en training kan er een deel van zijn. Voordat we nog een ronde doen, wil ik weten waarom de helft nog belt. Ik rij deze week met twee monteurs mee. Is het kunde, dan trainen we. Is het iets anders, dan lost training het niet op.”',
          rubric: [
            'Erkent zijn beeld dat de app werkt',
            'Houdt vast aan eerst de oorzaak vinden',
            'Stelt een snelle, concrete manier voor om dat te achterhalen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een goede training geen garantie is dat mensen een nieuw proces gaan gebruiken.',
      terms: [
        { term: 'Verandermanagement', def: 'Het werk om mensen een nieuwe werkwijze echt te laten oppakken.' },
        { term: 'Kotter', def: 'Acht stappen voor organisatieverandering, van urgentie tot verankeren in de cultuur.' },
        { term: 'ADKAR', def: 'Awareness, Desire, Knowledge, Ability, Reinforcement: de stappen die één persoon doorloopt in een verandering.' },
        { term: 'Adoptie', def: 'Dat mensen de nieuwe werkwijze echt gebruiken, ook als niemand kijkt.' },
        { term: 'Livegang', def: 'De dag dat de nieuwe werkwijze of het nieuwe systeem officieel start.' },
      ],
    },
    {
      id: 'pm.land.resistance',
      gist: 'Weerstand is open, passief of verborgen; open kritiek vertelt je wat er mis is, en een echt verlies benoem je.',
      title: 'Werken met weerstand',
      pre: [
        {
          q: 'Welke vorm van weerstand is voor een consultant het makkelijkst om mee te werken?',
          options: [
            'Passieve weerstand: ja zeggen in het overleg en dan niets doen',
            'Verborgen weerstand: stiekem de oude spreadsheet blijven bijhouden',
            'Stille instemming: knikken in het overleg en geen vragen stellen',
            'Open weerstand: bezwaren die hardop en met argumenten worden gezegd',
          ],
          answer: 'Open weerstand: bezwaren die hardop en met argumenten worden gezegd',
          why: 'Open weerstand vertelt je wat er mis is. Passieve en verborgen weerstand moet je eerst vinden, en stille instemming verbergt problemen tot de livegang.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Open, passief of verborgen',
          teach: [
            'Een nieuw planbord wordt ingevoerd. Een insteller zegt hardop dat het onzin is. Een tweede zegt ja in het overleg en doet daarna niets. Een derde houdt stiekem de oude spreadsheet bij. Weerstand is dat mensen een verandering afremmen of blokkeren, en dit zijn de drie vormen die je tegenkomt.',
            'Open weerstand: argumenten, boosheid, “dit gaat niet werken”. Passieve weerstand: ja in het overleg, daarna niks; “te druk”; mensen die sessies missen. Verborgen weerstand: “dat hebben we in 2019 ook geprobeerd”, de oude spreadsheet stiekem bijhouden, data die nooit komt.\n\nOpen weerstand is een cadeau: het vertelt je waar je aan moet werken. De andere twee zijn lastiger, want die moet je eerst vinden.',
          ],
          why: [
            'Mensen verzetten zich op de manier die voor hen veilig voelt. Wie vrij kan praten, zegt het hardop; wie dat niet durft of ziet zitten, laat het in zijn gedrag zien.',
            'Bij open weerstand ligt het bezwaar op tafel en kun je erover praten. Bij de andere vormen zit het onder het oppervlak en moet je het eerst opsporen voordat je het kunt oplossen.',
          ],
          simpler: [
            'Denk aan een kind dat niet naar bed wil. Het ene kind roept dat het niet gaat, het tweede zegt braaf ja en blijft in de gang staan, het derde sluipt met een zaklamp onder de dekens. Dezelfde wens, drie manieren.',
            'Denk aan een lekkende kraan. Een druppelende kraan hoor je en los je op. Een lek achter de muur zie je pas als de vlek verschijnt. Een open bezwaar is het geluid van de druppel.',
          ],
          pictures: [
            {
              id: 'pm.land.resistance.forms',
              alt: 'Boomoverzicht van weerstand in drie vormen, open, passief en verborgen, elk met een voorbeeld uit de praktijk.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'meaning',
          title: 'Wat weerstand je vertelt',
          teach: [
            'Weerstand vertelt je iets echts. Meestal een van deze: een verlies, iets wat ze opgeven (status, vakmanschap, controle, overwerkgeld); extra werk voor ze; een eerder project dat mislukte en waarvoor zij de prijs betaalden; of een fout in jouw ontwerp die zij zien en jij niet.\n\nVraag voordat je oordeelt: “Wat zou er moeten kloppen om dit voor jou te laten werken?”',
            'Werk ermee, niet ertegen. Haal de scherpste criticus bij het ontwerp: zijn bezwaren maken het beter, en een overtuigde criticus overtuigt anderen meer dan jij ooit zult doen.\n\nDat is oud nieuws. In 1948 lieten Coch en French in een pyjamafabriek in Virginia zien dat arbeiders die een nieuwe werkwijze mee ontwierpen sneller hun productie terugkregen, en minder vaak opstapten, dan arbeiders die het gewoon opgelegd kregen.',
          ],
          why: [
            'Een bezwaar komt zelden uit het niets. Meestal beschermt iemand iets wat hij kwijt kan raken, of heeft hij gezien dat iets niet werkt. Dan is vragen waarom handiger dan overtuigen.',
            'Wie dagelijks met het werk bezig is, ziet fouten in een ontwerp die jij niet ziet. En wie zelf aan de oplossing meewerkt, voelt haar als de zijne en verdedigt haar bij collega’s.',
          ],
          simpler: [
            'Denk aan een buurman die klaagt over de nieuwe bushalte. Meestal gaat het niet om de halte zelf, maar om het parkeerplekje dat hij kwijtraakt. Als je dat weet, heb je iets om aan te werken.',
            'Denk aan een kritische klant die je als eerste laat meekijken met je nieuwe website. Hij vindt de fouten vóór de lancering en vertelt zijn collega’s later dat hij hem mee heeft gemaakt.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'honest',
          title: 'Eerlijk over verlies',
          teach: [
            'Wees eerlijk als een verlies echt is: “Ja, je raakt het zaterdagse overwerk kwijt. Dit is waarom we het toch goed vinden.” Plak in gesprekken met het management geen label “dwarsligger” op mensen; dat blijft plakken en sluit de deur.\n\nWeet je niet wat erachter zit, drink dan koffie met die persoon, één op één, weg van het overleg. Vraag naar zijn ervaring met eerdere veranderingen; daar hoor je vaak het echte verhaal.',
            'Je hoort over de verandercurve (change curve): schok, ontkenning, frustratie, dan acceptatie. Managementschrijvers leenden die van de fases die Elisabeth Kübler-Ross in 1969 beschreef bij stervende patiënten; zij schreef niet over organisaties. Er is weinig bewijs dat mensen vaste fases doorlopen. Velen zeggen met Ronald Heifetz dat mensen zich niet tegen verandering verzetten, maar tegen verlies. Wat vaak misgaat: alle weerstand behandelen als onwil.',
          ],
          why: [
            'Wie een echt verlies wegpraat, kost zichzelf vertrouwen, want de ander weet zelf wat hij kwijtraakt. Een label als dwarsligger verandert bovendien hoe iedereen die persoon leest, ook zijn terechte punten.',
            'Mensen verzetten zich vooral tegen wat ze dreigen kwijt te raken: status, gewoonten, zekerheid. Het bezwaar gaat dan over dat verlies, niet over de verandering zelf.',
          ],
          simpler: [
            'Denk aan een garagehouder die een dure reparatie moet melden. Doet hij alsof het meevalt, dan merk je dat en vertrouw je hem niet meer. Zegt hij eerlijk wat het is en wat eraan te doen valt, dan blijf je luisteren.',
            'Denk aan iemand die zijn vertrouwde café ziet sluiten. Hij is niet tegen nieuwe cafés, hij mist zijn eigen hoek en de gesprekken daar. De pijn zit in wat hij kwijt is, niet in het nieuwe.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een metaalbedrijf blijft de meest ervaren insteller, Henk, die de persen voor elke nieuwe order instelt, zeggen dat het nieuwe planbord “voor kantoormensen” is. In overleggen slaat hij zijn armen over elkaar; zijn collega’s volgen hem.\n\nJe vraagt hem mee voor koffie en vraagt waar hij zich zorgen over maakt. Hij vertelt dat hij vroeger op de vloer de volgorde bepaalde, en dat nu een planner dat vanaf kantoor doet. En: de planner weet niet dat de grote pers na een weekend 40 minuten moet opwarmen.\n\nJe nodigt Henk uit om met de planner de regels voor het bord op te stellen. De opwarmregel komt erin. Twee weken later legt Henk het bord zelf uit aan de nachtploeg.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Precies dit hebben we in 2019 ook geprobeerd. Toen werkte het ook niet.”',
      recall: [
        {
          q: 'Iedereen zegt ja tegen het nieuwe planbord. Een maand later is het bord leeg, drie mensen zeiden “te druk” en twee sessies zijn gemist. Welke vorm van weerstand is dit?',
          options: [
            'Open weerstand: bezwaren worden hardop en met argumenten gezegd',
            'Verborgen weerstand: de oude manier blijft stiekem in leven',
            'Passieve weerstand: ja zeggen in het overleg en dan niets doen',
            'Geen weerstand: mensen zijn gewoon druk met hun eigen werk',
          ],
          answer: 'Passieve weerstand: ja zeggen in het overleg en dan niets doen',
          why: 'Instemmen in de zaal en daarna niet handelen is de typische passieve vorm. “Te druk” en gemiste sessies horen erbij; “gewoon druk” is juist hoe passieve weerstand zich voordoet.',
        },
        {
          q: 'Henk, de meest ervaren insteller, noemt het planbord hardop onzin. Je team stelt voor hem buiten het ontwerp te houden. Waarom haal je hem er juist bij?',
          options: [
            'Zodat hij zich gehoord voelt en geen reden meer heeft om in overleggen te protesteren',
            'Zijn bezwaren verbeteren het ontwerp en hij overtuigt anderen beter',
            'Om het team te laten zien dat het management ervaren instellers serieus neemt',
            'Omdat zijn ervaring betekent dat het ontwerp zijn goedkeuring nodig heeft',
          ],
          answer: 'Zijn bezwaren verbeteren het ontwerp en hij overtuigt anderen beter',
          why: 'Critici zien vaak echte fouten, en een overtuigde criticus heeft geloofwaardigheid die jij mist. Dat hij zich gehoord voelt is een bijeffect, niet het doel; een label “dwarsligger” blijft plakken en sluit de deur.',
        },
        {
          q: 'Henk raakt door het planbord echt zijn zaterdagse overwerkgeld kwijt. Hij vraagt in het overleg of dat klopt. Wat zeg je?',
          options: [
            'Dat dit nog niet vaststaat en dat je het eerst rustig met de planner wilt bekijken',
            'Dat het een besluit van de planner is en hij het daar moet aankaarten',
            'Dat hij door meer orders op de lange termijn toch evenveel verdient',
            'Dat het klopt, dat het voor hem een echt verlies is en waarom het toch goed is',
          ],
          answer: 'Dat het klopt, dat het voor hem een echt verlies is en waarom het toch goed is',
          why: 'Een echt verlies ontkennen of doorschuiven sloopt vertrouwen; het benoemen en uitleggen waarom je het toch goed vindt houdt het heel. Een belofte over later verdienen is een stelling die je niet kunt waarmaken.',
        },
        {
          q: 'Henk slaat zijn armen over elkaar en zegt dat het bord voor kantoormensen is. Welke vraag brengt het best boven waar zijn weerstand over gaat?',
          options: [
            '“Wat zou er moeten kloppen om dit voor jou te laten werken?”',
            '“Waarom ben jij de enige die weerstand biedt terwijl de rest akkoord is?”',
            '“Begrijp je de reden van de verandering, of zal ik die nog eens uitleggen?”',
            '“Wat heeft de planner jou verteld over hoe het bord moet werken?”',
          ],
          answer: '“Wat zou er moeten kloppen om dit voor jou te laten werken?”',
          why: 'Die vraag nodigt uit tot voorwaarden en zorgen in plaats van verdediging. De andere vragen zetten hem in een hoek of nemen aan dat hij het niet snapt.',
        },
      ],
      practice: [
        {
          q: 'Je hoort drie reacties op een nieuw planbord. Koppel elke reactie aan de vorm van weerstand.',
          kind: 'match',
          pairs: [
            ['“Dit gaat nooit werken,” zegt een insteller hardop in het overleg', 'Open weerstand'],
            ['Iedereen knikt in het overleg, maar niemand vult het bord in', 'Passieve weerstand'],
            ['Een planner blijft stiekem de oude spreadsheet bijhouden', 'Verborgen weerstand'],
          ],
          why: 'Hardop bezwaar maken is open, instemmen zonder handelen is passief en de oude manier in leven houden zonder het te zeggen is verborgen.',
        },
        {
          q: 'Een insteller raakt door het nieuwe planbord echt zijn zaterdagse overwerkgeld kwijt en is boos. Kies alle goede reacties.',
          kind: 'all',
          options: [
            'Zeggen dat het klopt en waarom je het toch goed vindt',
            'Hem in het management omschrijven als dwarsligger',
            'Hem koffie aanbieden, één op één, en vragen naar eerdere veranderingen',
            'Beloven dat het overwerkgeld op termijn terugkomt',
            'Hem bij het ontwerp van de bordregels betrekken',
          ],
          answers: [
            'Zeggen dat het klopt en waarom je het toch goed vindt',
            'Hem koffie aanbieden, één op één, en vragen naar eerdere veranderingen',
            'Hem bij het ontwerp van de bordregels betrekken',
          ],
          why: 'Eerlijk zijn, luisteren en hem laten meedenken houdt het vertrouwen heel. Een label blijft plakken en een belofte over later kun je niet waarmaken.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet, en voert een nieuwe gereedheidscheck (readiness check) in: de check of elke klus mensen, materiaal en vergunningen heeft voordat hij wordt ingepland. De planners doen mee, maar een groep ervaren werkvoorbereiders (work preparers), die per klus tekeningen, materiaal en vergunningen klaarzetten, blijft zeggen “dit is alleen maar extra papierwerk” en hun checklists komen half ingevuld binnen.',
        ask: 'Hoe pak je dit aan?',
        model: 'Ik zou met twee van hen apart gaan zitten en vragen wat in de checklist als papierwerk voelt en wat hem voor hen nuttig zou maken. Misschien hebben ze gelijk dat sommige checks zinloos zijn. Daarna zou ik een van hen uitnodigen om de checklist met de planners te herzien, en schrappen wat niks toevoegt. En ik zou ze bij hun leidinggevende niet als dwarsliggers neerzetten.',
        rubric: [
          'Praat apart met hen om het bezwaar te begrijpen',
          'Behandelt hun bezwaar als mogelijk terecht en verbetert het ontwerp',
          'Betrekt hen bij het herzien en vermijdt labels',
        ],
        pushback: {
          lines: [
            '“We bereiden al twintig jaar klussen voor zonder jouw checklist. Het is gewoon extra papierwerk.”',
            '“Als het management het wil, prima, dan vullen we het in. Verwacht niet dat we het leuk vinden.”',
          ],
          model: '“Terecht, jullie kennen klussen beter dan welke checklist ook. Het gaat mij niet om papierwerk; ik wil minder klussen die op de dag zelf vervallen. Welke vragen zijn voor jullie zinloos? Die schrappen we donderdag samen. Wat overblijft, hebben jullie zelf gekozen.”',
          rubric: ['Erkent hun ervaring en het extra werk', 'Maakt het doel achter de check duidelijk', 'Stelt voor het samen concreet te verbeteren'],
        },
      },
      sayIt: 'Leg een manager bij de klant in 60 seconden uit waarom weerstand nuttige informatie is en hoe je ermee werkt.',
      terms: [
        { term: 'Open weerstand', def: 'Argumenten en bezwaren die hardop gezegd worden; de makkelijkste vorm om mee te werken.' },
        { term: 'Passieve weerstand', def: 'In het openbaar instemmen maar niet handelen, sessies missen, “te druk” zijn.' },
        { term: 'Verborgen weerstand', def: 'De oude manier stilletjes in stand houden, of ondermijnen met “dat hebben we al geprobeerd”.' },
        { term: 'Verlies', def: 'Wat iemand opgeeft in een verandering: status, vakmanschap, controle, geld of gemak.' },
        { term: 'Verandercurve', def: 'Het idee dat de stemming tijdens een verandering eerst daalt en dan herstelt; nuttig, maar geen vaste fases.' },
      ],
    },
    {
      id: 'pm.land.communication',
      gist: 'Vertel per groep wat er voor hen verandert, wanneer en waarom; het topmanagement legt het waarom uit, de directe baas het wat-voor-mij.',
      title: 'Verandering communiceren',
      pre: [
        {
          q: 'Een netbeheerder verandert hoe klussen worden vrijgegeven. Van wie willen planners het liefst horen wat dat voor hun eigen werk betekent?',
          options: [
            'Van de directeur, in een town hall voor het hele bedrijf',
            'Van de consultant die de verandering heeft ontworpen',
            'Van hun directe teamleider, in het eigen teamoverleg',
            'Van het hoofd planning, in een mail aan de planners',
          ],
          answer: 'Van hun directe teamleider, in het eigen teamoverleg',
          why: 'Het topmanagement legt het waarom uit; de directe baas wordt vertrouwd op “wat betekent het voor mij”. Een town hall is goed voor het waarom, niet voor het wat-voor-mij.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Een plan op één A4',
          teach: [
            'Een netbeheerder verandert hoe klussen worden vrijgegeven. Wie moet dat wanneer horen? Een stakeholder is iedereen die door de verandering geraakt wordt of er invloed op heeft. Groepen: direct geraakt (ze gaan anders werken), indirect geraakt (hun input of output verandert), en leidinggevenden.\n\nBeantwoord per groep vijf vragen: wat verandert er voor mij, wanneer, waarom, wat wordt er van mij verwacht, en waar kan ik terecht met vragen. Die tabel op één A4 is je communicatieplan.',
            'Volgorde doet ertoe. Leidinggevenden horen het voor hun teams, zodat ze vragen kunnen beantwoorden in plaats van verrast te worden. Dat doorgeven van laag naar laag heet een cascade. Laat mensen het nooit eerst op de gang of van een andere vestiging horen.\n\nIs er al een gerucht, communiceer dan dezelfde dag, ook als nog niet alles besloten is: “Dit weten we, dit nog niet, en dan wel.”',
          ],
          why: [
            'Elke groep merkt de verandering op een andere manier, dus dezelfde mail beantwoordt voor niemand de eigen vraag. Een tabel per groep dwingt je te zeggen wat het voor die groep betekent.',
            'Mensen vullen stilte zelf in, en een gerucht klinkt vaak erger dan de waarheid. Een eerlijk bericht over wat wel en niet vaststaat is sneller dan het gerucht.',
          ],
          simpler: [
            'Denk aan een school die een nieuw rooster invoert. Docenten, leerlingen en ouders hebben elk andere vragen. Een brief aan iedereen met dezelfde tekst beantwoordt voor niemand de vraag die telt.',
            'Denk aan een buurt waar plotseling wegwerkers de straat openbreken zonder uitleg. De verhalen gaan snel rond. Een buurman die meteen zegt wat er aan de hand is en wat nog onduidelijk is, houdt het verhaal klein.',
          ],
          ask: ['r0', 'r1', 'c1'],
        },
        {
          id: 'bosses',
          title: 'Wie vertelt wat',
          teach: [
            'De middenmanager, de ploegleider of teamleider tussen het topmanagement en de vloer, is het belangrijkste kanaal. De plantmanager kan het waarom uitleggen. De ploegleider is degene aan wie mensen vragen “wat betekent dit voor mijn maandag?”',
            'Rust middenmanagers eerst toe: hun eigen vragen beantwoord, drie kernboodschappen die ze in eigen woorden kunnen zeggen, en een korte lijst met te verwachten vragen en antwoorden.\n\nProsci, het adviesbureau achter het verandermodel ADKAR, meldt in zijn eigen enquêtes dezelfde verdeling: medewerkers willen de zakelijke reden van het topmanagement horen, en wat het voor hun eigen werk betekent van hun directe leidinggevende.',
          ],
          why: [
            'Mensen vertrouwen degene die ze elke dag zien en die hun werk kent. De top zit te ver weg om te weten wat een verandering voor jouw maandag betekent.',
            'Een leidinggevende kan alleen uitleggen wat hij zelf begrijpt en steunt. Zonder eigen antwoorden en een paar kernzinnen valt hij terug op “dat weet ik ook niet”.',
          ],
          simpler: [
            'Denk aan een ziekenhuis dat een nieuw dienstrooster invoert. De directeur legt uit waarom. Maar wat het betekent voor jouw nachtdienst volgende week, hoor je van je afdelingshoofd.',
            'Denk aan een invaller in een toneelstuk. Hij moet de rol in eigen woorden kunnen spelen, met de belangrijkste zinnen paraat. Zonder tekst en repetitie staat hij te zoeken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'repeat',
          title: 'Herhalen en nagaan',
          teach: [
            'Herhaal. Eén boodschap in één overleg is geen communicatie. Een town hall, één grote bijeenkomst voor al het personeel, is goed voor het waarom, maar mensen moeten het een paar keer horen, op een paar manieren: het bord, de ploegstart, een één-op-ééngesprek. Kotter (1995) schatte uit ervaring dat leiders hun visie vaak minstens tien keer te weinig communiceren.',
            'Check of het geland is: vraag een paar mensen wat ze begrepen hebben. Weet je een antwoord niet, zeg dat dan en zeg wanneer je het wel weet.\n\nWat vaak misgaat: de cascade die halverwege stopt. De leidinggevenden zijn bijgepraat, maar de helft vertelde het nooit aan het team. Stel elke leidinggevende een week later de scherpe vraag: “Wie van je mensen heb je het verteld, en wat vroegen ze?”',
          ],
          why: [
            'Een boodschap valt in een drukke werkweek tussen veel andere signalen. Pas bij herhaling, op verschillende plekken, blijft hij hangen.',
            'Een verstuurd bericht zegt niets over wat er in een hoofd is aangekomen. Alleen vragen wat iemand begrepen heeft laat zien waar het misging, ook als de cascade halverwege stokte.',
          ],
          simpler: [
            'Denk aan een reclame die langskomt terwijl je met je telefoon bezig bent. Je weet de volgende dag niet meer wat er werd verkocht. Pas als hij op tv, op de radio en op straat langskomt, onthoud je hem.',
            'Denk aan een docent die na de uitleg vraagt: “wie kan in eigen woorden zeggen wat ik net zei?” Niet wat is uitgelegd telt, maar wat bij de leerling is aangekomen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder, het bedrijf achter het regionale stroomnet, verandert hoe geplande klussen worden vrijgegeven: vanaf volgende maand komt geen klus in de weekplanning zonder geslaagde gereedheidscheck (mensen, materiaal en vergunningen bevestigd).\n\nDrie groepen worden geraakt: vijf teamleiders planning, hun planners, en de teamleiders van de uitvoeringsploegen, die minder maar betrouwbaardere klussen gaan zien. Het hoofd planning wil vrijdag één mail naar iedereen sturen en klaar.',
            ask: 'Plan de cascade week voor week, en zeg hoe je checkt of de boodschap geland is.',
            reveal: 'Week 1: het hoofd planning vertelt het eerst de vijf teamleiders, met een FAQ van één A4, een lijst veelgestelde vragen met antwoorden, en hun eigen vragen beantwoord. Week 2: elke teamleider vertelt het zijn planners in het eigen teamoverleg, met drie kernboodschappen. Dezelfde week een kort bericht aan de teamleiders van uitvoering, omdat hun ploegen het gaan merken.\n\nWeek 3 en 4: de check staat bij elk planningsoverleg op het bord. In week 4 vraag je zes planners wat ze begrepen hebben. Twee denken dat de check optioneel is; dat zet je in het volgende overleg recht.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Niemand heeft ons iets verteld. We hoorden het van de jongens in Zwolle.”',
      recall: [
        {
          kind: 'best',
          q: 'De directeur wil het besluit over het nieuwe vrijgaveproces meteen aan het hele bedrijf melden. Het hoofd planning wil eerst de teamleiders inlichten. Wat is de beste volgorde?',
          options: [
            'Iedereen tegelijk, zodat niemand het uit de tweede hand hoort',
            'Eerst de leidinggevenden, zodat ze de vragen van hun team kunnen beantwoorden',
            'Eerst de mensen die het meest geraakt worden, want het gaat om hun werk',
            'Eerst een paar vertrouwde planners, zodat zij het nieuws informeel verspreiden',
          ],
          answer: 'Eerst de leidinggevenden, zodat ze de vragen van hun team kunnen beantwoorden',
          close: 'Iedereen tegelijk, zodat niemand het uit de tweede hand hoort',
          why: 'Leidinggevenden horen het voor hun teams, zodat ze vragen kunnen beantwoorden in plaats van verrast te worden. Iedereen tegelijk wint als het nieuws binnen uren toch uitlekt; dan stuur je de leidinggevenden een uur eerder dezelfde ochtend.',
        },
        {
          q: 'Op vrijdag hoor je dat planners in Zwolle al zeggen dat de weekplanning wordt afgeschaft. Het besluit is nog niet volledig. Wat doe je?',
          options: [
            'Dezelfde dag melden wat vaststaat, wat nog niet en wanneer wel',
            'Wachten tot het besluit helemaal rond is en dan in één bericht melden',
            'Het gerucht stellig ontkennen tot de stuurgroep een besluit heeft genomen',
            'Het gerucht met rust laten; zonder aandacht gaat het vanzelf liggen',
          ],
          answer: 'Dezelfde dag melden wat vaststaat, wat nog niet en wanneer wel',
          why: 'Stilte laat het gerucht het verhaal bepalen; gedeeltelijke eerlijkheid wint het daarvan. Stellig ontkennen is riskant als het besluit later anders uitvalt.',
        },
        {
          q: 'Zes teamleiders moeten maandag hun planners vertellen over de nieuwe vrijgaveregel. Hoe rust je hen het best toe?',
          options: [
            'Het volledige projectplan sturen met het verzoek het voor maandag goed te lezen',
            'Ze uitnodigen voor de eerstvolgende stuurgroepvergadering, zodat ze de achtergrond zelf horen',
            'Hun eigen vragen beantwoorden en drie kernboodschappen plus verwachte vragen geven',
            'Ze zelf laten bepalen wat ze vertellen; zij kennen hun planners beter',
          ],
          answer: 'Hun eigen vragen beantwoorden en drie kernboodschappen plus verwachte vragen geven',
          why: 'Ze kunnen alleen uitleggen wat ze zelf begrijpen en steunen. Een dik plan of een stuurgroepbezoek geeft achtergrond, maar geen woorden voor maandag.',
        },
        {
          q: 'Drie weken na de cascade wil je weten of de boodschap bij de planners is aangekomen. Hoe check je dat?',
          options: [
            'Tellen hoeveel planners de mail met de boodschap hebben geopend of doorgestuurd',
            'De teamleiders vragen of ze de boodschap hebben doorgegeven',
            'Aannemen dat het goed zit zolang er geen klachten binnenkomen',
            'Een paar planners vragen wat ze ervan hebben onthouden en begrepen',
          ],
          answer: 'Een paar planners vragen wat ze ervan hebben onthouden en begrepen',
          why: 'Wat mensen begrepen hebben telt, niet wat jij verstuurd hebt. Vragen aan de teamleiders toont of de cascade doorloopt, maar niet of de boodschap begrepen is.',
        },
      ],
      practice: [
        {
          q: 'Je zet de cascade voor de nieuwe vrijgaveregel op. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: [
            'Het hoofd planning vertelt het de teamleiders, met een FAQ',
            'Elke teamleider vertelt het zijn planners in het eigen teamoverleg',
            'De check staat bij elk planningsoverleg op het bord',
            'Je vraagt een paar planners wat ze begrepen hebben',
          ],
          why: 'Eerst de leidinggevenden, zodat ze vragen kunnen beantwoorden, dan hun teams, dan de check in het werk, en als laatste vraag je na wat er is aangekomen.',
        },
        {
          q: 'Je maakt het communicatieplan van één A4 voor een groep. Welke vragen beantwoord je per groep? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat verandert er voor mij?',
            'Hoeveel kost het project?',
            'Wanneer gebeurt het?',
            'Waarom gebeurt het?',
            'Welke leidinggevende heeft het project bedacht?',
            'Waar kan ik terecht met vragen?',
          ],
          answers: ['Wat verandert er voor mij?', 'Wanneer gebeurt het?', 'Waarom gebeurt het?', 'Waar kan ik terecht met vragen?'],
          why: 'Per groep gaat het om wat er voor hen verandert, wanneer, waarom en waar ze met vragen terechtkunnen. De projectkosten en de bedenker helpen hen niet verder.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenfabriek. Het nieuwe ploegenrooster (shift pattern: welke ploeg welke uren en dagen werkt) gaat over zes weken in. De plantmanager wil het volgende week in een town hall aankondigen en “dan zijn we klaar met communiceren”.',
        ask: 'Wat stel je voor?',
        model: '“De bijeenkomst is goed voor het waarom. Maar mensen gaan hun ploegleider vragen wat het betekent voor hun weekenden. Kunnen we de ploegleiders eerst bijpraten, met een FAQ, een blad met te verwachten vragen en antwoorden, zodat ze antwoord kunnen geven? Dan de bijeenkomst, dan praat elke ploegleider met zijn team in de ploegstart. En in week drie vragen we een paar operators wat ze begrepen hebben.”',
        rubric: [
          'Houdt de bijeenkomst voor het waarom maar voegt momenten toe',
          'Praat de ploegleiders bij en rust ze toe voor hun teams',
          'Plant herhaling en een check op wat er geland is',
        ],
        pushback: {
          lines: [
            '“Een town hall bereikt iedereen tegelijk. Meer sessies maken alleen onrust.”',
            '“De ploegleiders hebben genoeg te doen. Ik wil niet dat ze de hele week vragen moeten beantwoorden.”',
          ],
          model: '“De town hall is een goed begin; iedereen hoort het van jou. Maar mensen vormen hun mening echt in het gesprek met hun eigen ploegleider. Ik wil de ploegleiders een vraag-en-antwoordblad van één pagina geven en een kwartier bij elke ploegstart. Dat geeft minder onrust dan zes weken geruchten.”',
          rubric: [
            'Erkent de waarde van de town hall en zijn zorg',
            'Houdt vast aan meer dan één communicatiemoment',
            'Stelt een lichte, concrete opvolging via de ploegleiders voor',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom de middenmanager het belangrijkste kanaal is bij een verandering.',
      terms: [
        { term: 'Stakeholder', def: 'Iedereen die door de verandering geraakt wordt of er invloed op heeft.' },
        { term: 'Communicatieplan', def: 'Per groep: wat verandert er, wanneer, waarom, wat wordt verwacht, waar kun je terecht.' },
        { term: 'Cascade', def: 'Een boodschap laag voor laag doorgeven: eerst de leidinggevenden, dan hun teams.' },
        { term: 'Kernboodschappen', def: 'Drie of vier hoofdpunten die een leidinggevende in eigen woorden kan gebruiken.' },
        { term: 'Middenmanager', def: 'De ploegleider of teamleider tussen het topmanagement en de vloer.' },
        { term: 'Town hall', def: 'Eén grote bijeenkomst voor al het personeel, goed om het waarom uit te leggen.' },
      ],
    },
    {
      id: 'pm.land.handover',
      gist: 'Draag over aan één proceseigenaar in de lijn die elke week kan sturen, stapsgewijs en met middelen; eigenaarschap bewijs je met doen.',
      title: 'Overdragen aan de lijn',
      pre: [
        {
          q: 'Wanneer is een overdracht aan de lijnorganisatie echt klaar?',
          options: [
            'Als de eindpresentatie aan de stuurgroep en de plantmanager is gegeven',
            'Als de documentatie en het KPI-blad naar de eigenaar zijn gestuurd',
            'Als de sponsor het eindrapport heeft getekend en de laatste factuur van het project is betaald',
            'Als de eigenaar het enkele cycli zelfstandig draaide en zelf een probleem oploste',
          ],
          answer: 'Als de eigenaar het enkele cycli zelfstandig draaide en zelf een probleem oploste',
          why: 'Eigenaarschap bewijs je met doen, niet met documenten, presentaties of handtekeningen.',
        },
      ],
      parts: [
        {
          id: 'owner',
          title: 'Eén eigenaar in de lijn',
          teach: [
            'Als jij weg bent, is de lijnorganisatie (de gewone afdelingen en managers die het werk elke dag draaien) eigenaar van het resultaat. Benoem daarom één proceseigenaar per nieuw proces: de persoon die verantwoordelijk is voor hoe het loopt en voor de KPI, de kritieke prestatie-indicator, het getal dat laat zien of het werkt.\n\nDe eigenaar heeft dagelijks contact met het werk, zoals een planningsmanager, en is geen staffunctie die er alleen over rapporteert.',
            'Wat de eigenaar alleen moet kunnen: de KPI lezen en weten wat normaal is, het reviewoverleg leiden, nieuwe mensen inwerken, de gewone problemen oplossen, en weten wie hij moet bellen voor de zeldzame.\n\nSchrijf dat op als overdrachtschecklist en vink het samen af, punt voor punt, als de eigenaar het in het echte werk laat zien, niet in een presentatie.',
          ],
          why: [
            'Sturen vraagt dat je elke week ziet wat er gebeurt en kunt ingrijpen. Dat kan alleen wie dicht bij het werk zit; een rapporteur of een groep zonder eigenaar mist die greep.',
            'Laat iemand het in het echte werk zien, dan weet je dat hij het kan. Een presentatie toont alleen dat hij weet wat hij zou moeten doen.',
          ],
          simpler: [
            'Denk aan een marktkoopman die elke ochtend zijn kraam inricht en ziet wat niet verkoopt. Een boekhouder die achteraf over de kraam rapporteert, kan niets bijsturen. Een eigenaar moet de koopman zijn, geen boekhouder.',
            'Denk aan een loodgieter die je inhuurt. Je vraagt niet naar zijn diploma, je laat hem de kraan repareren en kijkt of het lekt. Zo blijkt wat hij echt kan.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'steps',
          title: 'In drie stappen overdragen',
          teach: [
            'Draag in stappen over. Eerst kijkt de eigenaar hoe jij het doet. Dan doet de eigenaar het terwijl jij ernaast zit. Dan doet hij het alleen en hoor jij er alleen nog over. Elke stap duurt een paar cycli, bijvoorbeeld drie weekoverleggen.',
            'Zet de KPI’s in de rapportages en overleggen die de lijn al gebruikt, niet in een apart projectdashboard dat sterft als jij vertrekt.',
          ],
          why: [
            'Vaardigheid en vertrouwen groeien door eerst te kijken, dan met steun te doen en dan alleen. Elke stap houdt een vangnet totdat de volgende staat.',
            'Een dashboard dat voor het project is gebouwd, heeft niemand in de lijn nodig, dus niemand houdt het bij. Wat het overleg al gebruikt, blijft vanzelf draaien.',
          ],
          simpler: [
            'Denk aan een nieuwe caissière. Eerst kijkt ze hoe een collega afrekent, dan rekent ze zelf af met die collega ernaast, dan staat ze alleen aan de kassa.',
            'Denk aan een boodschappenlijst die je in de berging ophangt. Niemand komt daar. Hang je hem op de koelkast, waar iedereen langskomt, dan wordt hij gebruikt.',
          ],
          pictures: [
            {
              id: 'pm.land.handover.steps',
              alt: 'De overdracht in drie stappen: de eigenaar kijkt, de eigenaar doet het met jou ernaast, de eigenaar doet het alleen.',
            },
          ],
          ask: ['r2', 'r1', 'c1'],
        },
        {
          id: 'support',
          title: 'Wat de eigenaar nodig heeft',
          teach: [
            'De mensenkant: eigenaren nemen een overdracht vaak met tegenzin aan, als nog een ding op hun bord. Vraag: “Wat heb je nodig om dit zonder mij te draaien?”\n\nNeem het antwoord serieus: tijd, een analist, toegang tot data. Kan de eigenaar dat niet krijgen, dan is de overdracht nog niet realistisch, en moet de sponsor dat weten.',
            'IT-projecten noemen de weken direct na de livegang hypercare: extra ondersteuning die klaarstaat, vaak twee tot zes weken, voordat de gewone ondersteuning het overneemt. Verbeterprojecten hebben hetzelfde nodig, met een duidelijke einddatum.\n\nWat vaak misgaat: de overdracht is een eindpresentatie en een map met documenten, en drie maanden later opent niemand die map. Scherpe vraag: “Heeft de eigenaar er zonder mij al een probleem mee opgelost?”',
          ],
          why: [
            'Een eigenaar zonder tijd of middelen kan het werk niet sturen, hoe graag hij ook wil. De sponsor beslist over tijd en geld, dus alleen die kan het tekort oplossen.',
            'In de eerste weken na de start gaat het meeste mis en zijn mensen nog onzeker. Extra hulp met een einddatum vangt dat op zonder dat het project eindeloos blijft hangen.',
          ],
          simpler: [
            'Denk aan een vrijwilliger die het beheer van het buurthuis krijgt zonder uren om er te zijn. Hoe graag ze ook wil, de deur blijft dicht. Pas als de gemeente tijd vrijmaakt, gaat het buurthuis open.',
            'Denk aan een nieuwe wasmachine. De installateur blijft even bereikbaar voor beginvragen en hoort daarna niet meer bij het huis. Zo hoort hulp na de start te zijn: tijdelijk en met een einde.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een kabelfabrikant draag je het nieuwe wekelijkse planningsoverleg over aan de planningsmanager, Sanne. De KPI is leverbetrouwbaarheid (on-time delivery: het aandeel orders dat op de beloofde datum geleverd wordt); 92% is normaal. Je hebt nog negen weken. Ze moet ook het capaciteitsmodel, het overzicht van beschikbare machine- en mensuren, aan nieuwe planners kunnen uitleggen, en spoedorders kunnen opvangen.',
            ask: 'Wat zet je op de overdrachtschecklist, hoe verdeel je de negen weken, en waaraan zie je dat de overdracht klaar is?',
            reveal: 'Checklist: ze kan de KPI lezen en weet dat 92% normaal is; ze zit het overleg voor; ze kan het capaciteitsmodel uitleggen aan een nieuwe planner; ze weet wat te doen bij een spoedorder.\n\nWeek 1 tot 3: jij zit voor, zij kijkt. Week 4 tot 6: zij zit voor, jij zit ernaast en jullie bespreken het daarna 10 minuten na. Week 7 tot 9: ze doet het alleen.\n\nHet bewijs: in week 8 valt een belangrijke machine uit en plant ze de week om zonder jou te bellen. De KPI gaat naar het maandelijkse operationele rapport. Overdracht klaar.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dus dat is nu ook van mij? Naast al het andere?”',
      recall: [
        {
          q: 'Bij een kabelfabrikant draag je het wekelijkse planningsoverleg over. Vier kandidaten komen in aanmerking om eigenaar van het nieuwe proces en de KPI te worden. Wie kies je?',
          options: [
            'De plantmanager, die eigenaar is van de fabriek en haar KPI’s',
            'De planningsmanager, die dagelijks contact heeft met het werk',
            'Een stafanalist, die over het proces en de KPI rapporteert',
            'Het projectteam gezamenlijk, zodat de eigenaar niet één persoon is',
          ],
          answer: 'De planningsmanager, die dagelijks contact heeft met het werk',
          why: 'De eigenaar moet dicht genoeg bij het werk zitten om er elke week op te sturen. Een stafanalist rapporteert erover, maar stuurt niet; een groep heeft geen eigenaar.',
        },
        {
          q: 'Je hebt een mooi projectdashboard gebouwd voor de leverbetrouwbaarheid en vertrekt over twee maanden. Waar moeten de KPI’s na de overdracht staan?',
          options: [
            'In een apart projectdashboard dat de eigenaar van jou overneemt',
            'In het eindrapport en de bijlagen, zodat ze later te vinden zijn',
            'In jouw eigen rapportages, zodat je bij de follow-up kunt vergelijken',
            'In de rapportages en overleggen die de lijn al gebruikt',
          ],
          answer: 'In de rapportages en overleggen die de lijn al gebruikt',
          why: 'Een apart dashboard sterft als jij vertrekt; wat de lijn al gebruikt, blijft in gebruik. Het dashboard overdragen lijkt aardig, maar het blijft een bijzaak naast het werkoverleg.',
        },
        {
          q: 'Je draagt het wekelijkse planningsoverleg in negen weken over aan Sanne, de planningsmanager. Welke aanpak past bij een stapsgewijze overdracht?',
          options: [
            'Eerst kijkt zij hoe jij het doet, dan doet zij het met jou ernaast, dan zelfstandig',
            'Zij draait het planningsoverleg vanaf week 1 zelf, met jouw telefoonnummer bij de hand',
            'Jij draait het tot de laatste week en geeft haar dan een duidelijke handleiding',
            'Jullie wisselen wekelijks af, zo lang als nodig is om haar zeker te maken',
          ],
          answer: 'Eerst kijkt zij hoe jij het doet, dan doet zij het met jou ernaast, dan zelfstandig',
          why: 'Stapsgewijs overdragen bouwt vaardigheid en vertrouwen op: kijken, doen met jou ernaast, alleen. Een open einde zonder datum maakt de overdracht nooit af.',
        },
        {
          kind: 'best',
          q: 'De planningsmanager zegt dat hij geen tijd heeft om het nieuwe overleg te draaien. Je hebt nog zes weken. Wat is de beste aanpak?',
          options: [
            'Het overleg nog even voor hem blijven draaien tot het drukke seizoen voorbij is',
            'Zelf een andere eigenaar zoeken, iemand op de afdeling met meer tijd',
            'Vragen wat hij nodig heeft om het te draaien en naar de sponsor gaan als hij dat niet krijgt',
            'Het proces eerst versimpelen tot het hem weinig tijd kost en dan overdragen',
          ],
          answer: 'Vragen wat hij nodig heeft om het te draaien en naar de sponsor gaan als hij dat niet krijgt',
          close: 'Het proces eerst versimpelen tot het hem weinig tijd kost en dan overdragen',
          why: 'Een overdracht zonder middelen om het te draaien mislukt; de sponsor moet beslissen over tijd, een analist of data. Versimpelen (tweede keus) wint als jullie samen vaststellen dat er echt overbodige stappen in zitten; tijd tekort blijft dan nog een vraag.',
        },
      ],
      practice: [
        {
          q: 'Je schrijft de overdrachtschecklist voor de proceseigenaar. Welke punten horen erop? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De KPI lezen en weten wat normaal is',
            'De eindpresentatie aan de stuurgroep geven',
            'Het reviewoverleg leiden',
            'Een map met documenten klaarzetten',
            'Weten wie je belt voor de zeldzame problemen',
          ],
          answers: ['De KPI lezen en weten wat normaal is', 'Het reviewoverleg leiden', 'Weten wie je belt voor de zeldzame problemen'],
          why: 'De checklist is wat de eigenaar zonder jou moet kunnen: de KPI lezen, het overleg leiden en weten wie hij moet bellen. Een presentatie en een archief zijn jouw werk, niet het zijne.',
        },
        {
          q: 'Je draagt het planningsoverleg over aan de eigenaar. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: [
            'De eigenaar kijkt hoe jij het overleg doet',
            'De eigenaar doet het overleg terwijl jij ernaast zit',
            'De eigenaar doet het alleen en jij hoort er alleen nog over',
          ],
          why: 'Eerst kijken, dan doen met jou ernaast en dan alleen: elke stap bouwt vaardigheid en vertrouwen op voordat de steun wegvalt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet. Je project stopt over vier weken. De nieuwe gereedheidscheck werkt, maar jij zit de wekelijkse review nog steeds voor. De teamleider die het moet overnemen zegt: “Het gaat toch prima zo, waarom veranderen?”',
        ask: 'Wat doe je?',
        model: '“Omdat ik over vier weken weg ben, en ik wil dat het zonder mij blijft werken.” Dan spreek ik een korte checklist af van wat hij alleen moet kunnen, laat ik hem volgende week voorzitten met mij ernaast, en vraag ik wat hij nodig heeft om er tijd voor te maken. Krijgt hij die tijd niet, dan kaart ik dat nu bij de sponsor aan, niet in week vier.',
        rubric: [
          'Maakt de reden voor overdragen helder',
          'Start een stapsgewijze overdracht met een checklist',
          'Checkt de middelen van de eigenaar en escaleert vroeg als ze ontbreken',
        ],
        pushback: {
          lines: [
            '“Jij zit het goed voor. Als ik het overneem, wordt het gewoon nog een overleg op mijn bord.”',
            '“En als jij weg bent en het valt om, krijg ik de schuld, niet jij.”',
          ],
          model: '“Dank je, en dat is precies het risico: het werkt omdat ik het voorzit. Over vier weken ben ik weg. Laten we nu wisselen: jij zit het vanaf volgende week voor, en ik zit drie weken naast je. Gaat er iets mis, dan gebeurt dat terwijl ik er nog ben om het mee op te lossen.”',
          rubric: [
            'Erkent zijn werkdruk en zijn angst voor de schuld',
            'Houdt vast aan overdragen voordat hij vertrekt',
            'Stelt een concrete, begeleide overgang voor',
          ],
        },
      },
      sayIt: 'Leg een manager bij de klant in 60 seconden uit hoe je een nieuw proces overdraagt zodat het blijft lopen als jij weg bent.',
      terms: [
        { term: 'Lijnorganisatie', def: 'De gewone afdelingen en managers die het werk elke dag draaien.' },
        { term: 'Proceseigenaar', def: 'De ene persoon in de lijn die verantwoordelijk is voor een proces en de KPI ervan.' },
        { term: 'KPI', def: 'Kritieke prestatie-indicator (key performance indicator): het getal dat laat zien of een proces werkt.' },
        { term: 'Overdrachtschecklist', def: 'Wat de eigenaar alleen moet kunnen, samen afgevinkt.' },
        { term: 'Hypercare', def: 'Een korte periode van extra ondersteuning direct na de livegang, met een duidelijke einddatum.' },
      ],
    },
    // Onderwerp 3: borgen
    {
      id: 'pm.land.sustain',
      gist: 'Reken op een dip na drie maanden: plan regelmatig korte aandacht en een afgesproken trigger om terug te komen.',
      title: 'Resultaten vasthouden',
      pre: [
        {
          q: 'Een project bracht de leverbetrouwbaarheid van 72% naar 90%. Wanneer zakt het resultaat volgens de praktijkregel het vaakst weg?',
          options: [
            'In de eerste week na de livegang van het project, als het nog nieuw is',
            'Na ongeveer een jaar, bij de jaarlijkse audit van het systeem',
            'Wanneer de eigenaar van het proces van baan wisselt en een opvolger overneemt',
            'Een paar maanden na het einde van het project, als de aandacht weg is',
          ],
          answer: 'Een paar maanden na het einde van het project, als de aandacht weg is',
          why: 'Een vuistregel uit de praktijk: een paar maanden na het einde van het project zakken resultaten vaak weg, als de aandacht naar iets anders gaat. Een vertrekkende eigenaar is een apart risico, niet de vuistregel.',
        },
      ],
      parts: [
        {
          id: 'dip',
          title: 'De dip na drie maanden',
          teach: [
            'Een project bracht de leverbetrouwbaarheid van 72% naar 90%. Bij de follow-up na drie maanden is het 81%. Reken op de dip na drie maanden: resultaten zakken vaak een paar maanden na het einde van het project weg. Dat is een vuistregel uit de praktijk, geen wet.',
            'Tijdens het project let iedereen op. Als jij weg bent, gaat de aandacht naar iets anders, wisselen mensen van baan, komt er een druk seizoen en worden uitzonderingen gewoontes. Houd er in je planning rekening mee, in plaats van verrast te zijn als de KPI wegzakt.',
          ],
          why: [
            'Een resultaat blijft alleen staan zolang er iets is dat het vasthoudt. Als het project en zijn aandacht wegvallen, wint na een paar maanden de oude gewoonte het weer.',
            'Aandacht is schaars. Tijdens het project gaat het extra werk naar jouw onderwerp; daarna concurreert het met alles wat er ook nog speelt.',
          ],
          simpler: [
            'Denk aan een net opgeruimd huis. Zolang het hele gezin erop let, blijft het netjes. Na een paar maanden liggen de spullen weer overal.',
            'Denk aan collega’s met een goed voornemen: een vaste fruitdag. In het begin let iedereen erop. Pas als de verjaardagen en de drukte komen, verdwijnt het.',
          ],
          ask: ['r0'],
        },
        {
          id: 'checks',
          title: 'Korte checks, vaak',
          teach: [
            'Korte, regelmatige checks houden het levend. De leidinggevende checkt elke week een paar dingen op de vloer: is het bord bijgewerkt, wordt de checklist gebruikt, zijn de acties gedaan.\n\nAutofabrikanten maakten er een vaste methode van, de gelaagde procesaudit: korte checks door meerdere lagen management, teamleiders dagelijks, managers wekelijks, de plantmanager maandelijks. In DMAIC is dit waar de laatste fase, Control, voor staat.',
            'De eigenaar houdt elke maand een KPI-review met het team: het verloop, de redenen achter de missers, de acties. Kijk naar de trend, niet naar één week; één slechte week is ruis.\n\nCheck vroeg of een tweede persoon het kan draaien. Een veelgemaakte fout: de nieuwe manier hing aan één enthousiaste persoon, en als zij van baan wisselt, valt het om.',
          ],
          why: [
            'Afglijden gebeurt in kleine stapjes. Een kleine check elke week vangt een stapje op voordat het een gewoonte wordt, terwijl één grote audit per jaar pas komt als het al lang scheef zit.',
            'Eén week schommelt toevallig. Pas over meerdere weken zie je of het echt de verkeerde kant op gaat. Hangt het werk aan één persoon, dan hangt de uitkomst aan haar baan.',
          ],
          simpler: [
            'Denk aan tandenpoetsen. Regelmatig even voorkomt gaatjes. Eén grote schoonmaak per jaar bij de tandarts haalt alleen weg wat al kapot is.',
            'Denk aan een gezin waarin maar één ouder kan koken. Is die ziek, dan eet iedereen brood. Een tweede kok maakt het huishouden minder kwetsbaar.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'return',
          title: 'Afspreken wanneer je terugkomt',
          teach: [
            'Spreek vooraf af wanneer jij terugkomt: een follow-up, een gepland vervolgbezoek, na één, drie en zes maanden. En spreek een trigger af, zoals “als de leverbetrouwbaarheid, het aandeel orders dat op tijd komt, drie weken achter elkaar onder de 85% zit, belt de eigenaar ons”.\n\nDie trigger maakt van terugkomen een plan, geen teken van falen.',
            'Zakken de resultaten weg, los het dan niet zelf op; dat ondermijnt de eigenaar. Vraag de eigenaar wat er veranderd is: nieuwe mensen, meer volume, een stap die wordt overgeslagen. Help de eigenaar de oorzaak te vinden en te handelen.\n\nExperts verschillen over hoe lang je betrokken blijft: sommige consultants plannen een jaar follow-ups, anderen zeggen dat de klant daar afhankelijk van wordt. Vraag bij elke follow-up: “Wat heb je sinds mijn vertrek zelf aan het proces veranderd?”',
          ],
          why: [
            'Zonder afspraak twijfelt de eigenaar wanneer hij mag bellen, en wacht tot het echt mis is. Een vaste drempel haalt die twijfel weg en laat jou ingrijpen voordat de schade groot is.',
            'Wie het werk dagelijks doet, kent de oorzaak en moet de oplossing dragen. Neem je het over, dan leert de eigenaar niets en is hij de volgende keer weer afhankelijk van jou.',
          ],
          simpler: [
            'Denk aan de onderhoudsbeurten van een auto, die je bij aankoop al in de agenda zet. Je wacht niet tot de motor het begeeft en hij in de berm staat, want dan ben je te laat.',
            'Denk aan een ouder die het huiswerk van een kind steeds zelf maakt. Het kind leert niets en vraagt de volgende keer weer hulp. Samen zoeken waar het misging en het kind laten kiezen, werkt beter.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een levensmiddelenfabriek bracht je project de leverbetrouwbaarheid, het aandeel orders dat op de beloofde datum geleverd wordt, van 72% naar 90%. Bij de follow-up na drie maanden is het 81%. De helft van de verbetering is weg.\n\nJe gaat zitten met de eigenaar, de operations manager, en kijkt wat er veranderd is. In maand twee begonnen twee nieuwe planners die nooit getraind zijn; het weekoverleg is in de zomer vier keer afgezegd.\n\nHij besluit: de senior planner traint de twee nieuwe deze maand, en het weekoverleg komt vast in de agenda met een vervanger als hij weg is. Jullie spreken af over zes weken weer te kijken. Dan zit het weer op 88%.',
          },
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het ging echt goed toen jij er was. Toen kwam de zomer en ja, je weet hoe het gaat.”',
      recall: [
        {
          q: 'De leverbetrouwbaarheid ging van 72% naar 90% en zakte daarna naar 81%. Welk percentage van de verbetering (de stijging van 72% naar 90%) is verloren?',
          number: 50,
          tolerance: 1,
          unit: '%',
          hint: 'Reken eerst de stijging in punten uit, en dan hoeveel van die punten weer weg zijn.',
          why: 'De verbetering was 18 punten; 9 punten verloren; 9 / 18 = 50%.',
        },
        {
          q: 'De klant wil bij de overdracht afspreken: “bel ons maar als het misgaat”. Waarom spreek je liever vooraf een trigger af om terug te komen?',
          options: [
            'Zodat de eigenaar de KPI niet zelf in de gaten hoeft te houden',
            'Omdat een trigger garandeert dat het resultaat boven het afgesproken niveau blijft',
            'Zodat terugkomen een plan is en geen teken van falen',
            'Zodat jij kunt terugkomen voordat de eigenaar de dip heeft gemerkt',
          ],
          answer: 'Zodat terugkomen een plan is en geen teken van falen',
          why: 'Een afgesproken trigger, zoals drie weken onder 85%, maakt terugkomen normaal en op tijd. “Bel maar” laat de eigenaar twijfelen wanneer hij mag bellen. Een trigger vervangt de eigen KPI-review van de eigenaar niet en garandeert geen resultaat.',
        },
        {
          q: 'Bij de follow-up na drie maanden is de leverbetrouwbaarheid gezakt van 90% naar 81%. Wat doe je?',
          options: [
            'De KPI-review zelf overnemen tot het resultaat weer op 90% zit',
            'De eigenaar helpen uitzoeken wat er veranderd is en hem laten handelen',
            'De sponsor melden dat de resultaten niet zijn blijven staan en een tweede fase aanbieden',
            'Met je eigen team een korte verbeterronde doen op de stappen die wegzakken',
          ],
          answer: 'De eigenaar helpen uitzoeken wat er veranderd is en hem laten handelen',
          why: 'Zelf oplossen neemt het eigenaarschap weg bij degene die het moet volhouden. Wat wegzakt is normaal; het gaat erom dat de eigenaar het ziet en iets doet.',
        },
        {
          q: 'Een planafdeling heeft een nieuwe werkwijze ingevoerd. Wat houdt die het best levend?',
          options: [
            'Eén grondige audit per jaar door een externe partij, met een uitgebreid rapport',
            'Een helder eindrapport dat de betrokken managers hebben gelezen en getekend',
            'Een poster in de kantine met de nieuwe werkwijze en de behaalde resultaten',
            'Korte wekelijkse checks door de leidinggevende en een maandelijkse KPI-review',
          ],
          answer: 'Korte wekelijkse checks door de leidinggevende en een maandelijkse KPI-review',
          why: 'Vaak een beetje aandacht vangt afglijden op voordat het een gewoonte wordt. Eén grote audit per jaar komt te laat; een rapport of poster houdt niets in beweging.',
        },
      ],
      practice: [
        {
          q: 'Een afdeling gebruikt de gelaagde procesaudit. Koppel elke laag aan hoe vaak die checkt.',
          kind: 'match',
          pairs: [['Teamleiders', 'Dagelijks'], ['Managers', 'Wekelijks'], ['De plantmanager', 'Maandelijks']],
          why: 'Lagere lagen checken vaak, hogere lagen minder vaak: teamleiders dagelijks, managers wekelijks en de plantmanager maandelijks.',
        },
        {
          q: 'Bij de follow-up is de KPI na het project gezakt. Welke reacties van jou passen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Vragen wat er veranderd is: nieuwe mensen, meer volume, een overgeslagen stap',
            'De KPI-review zelf overnemen tot het resultaat terug is',
            'De eigenaar helpen de oorzaak te vinden en te handelen',
            'Meteen een tweede fase aanbieden aan de sponsor',
            'Een nieuw follow-upmoment afspreken',
          ],
          answers: [
            'Vragen wat er veranderd is: nieuwe mensen, meer volume, een overgeslagen stap',
            'De eigenaar helpen de oorzaak te vinden en te handelen',
            'Een nieuw follow-upmoment afspreken',
          ],
          why: 'Jij vraagt, helpt zoeken en spreekt een nieuw moment af, terwijl de eigenaar handelt. Zelf overnemen of meteen een tweede fase aanbieden haalt het eigenaarschap weg.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet, bij de follow-up na drie maanden van je gereedheidscheckproject. De afgezegde klussen, als aandeel van alle geplande klussen, gingen tijdens het project van 18% naar 7%, en zitten nu op 12%. De eigenaar kijkt wat ongemakkelijk.',
        ask: 'Hoe voer je dit gesprek?',
        model: '“Twaalf is nog steeds een stuk beter dan achttien, en wat wegzakken is normaal. Laten we kijken wat er sinds de zomer veranderd is.” Dan het met hem doorlopen: nieuwe mensen, overgeslagen checks, afgezegde reviews. Hem de acties laten kiezen, afspreken wanneer we weer kijken, en een trigger afspreken voor wanneer hij me tussendoor belt.',
        rubric: [
          'Haalt het ongemak weg en behandelt wat wegzakken als normaal',
          'Zoekt samen wat er veranderd is, zonder het zelf op te lossen',
          'Laat de eigenaar acties kiezen en spreekt een volgende check en trigger af',
        ],
        pushback: {
          lines: ['“Het was druk, oké? De stormen, de vakanties. Het zakt vanzelf weer.”', '“Ik hoef geen preek. Ik weet dat het is teruggezakt.”'],
          model: '“Geen preek; 12 is nog steeds veel beter dan 18, en het was een druk kwartaal. Ik ben benieuwd wat er veranderd is: wordt de check nog elke week gedaan? Als we de stap vinden die is weggevallen, lossen we dat vandaag samen op, en spreken we af hoe je het de volgende keer ziet aankomen.”',
          rubric: [
            'Erkent de drukke periode en zijn gêne',
            'Benoemt de terugval feitelijk, zonder schuld',
            'Stelt voor samen te kijken en een signaal voor de volgende keer af te spreken',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit waarom resultaten na een project vaak wegzakken en hoe je daarvoor plant.',
      terms: [
        {
          term: 'Dip na drie maanden',
          def: 'Een vuistregel uit de praktijk: resultaten zakken vaak een paar maanden na het einde van de projectaandacht weg.',
        },
        { term: 'Gelaagde procesaudit', def: 'Korte, regelmatige checks door meerdere lagen management, van teamleider tot plantmanager.' },
        {
          term: 'KPI-review',
          def: 'Een maandelijks overleg waarin de eigenaar met het team naar het verloop van de KPI, de oorzaken en de acties kijkt.',
        },
        { term: 'Follow-up', def: 'Een geplande check na het project, bijvoorbeeld na één, drie en zes maanden.' },
        { term: 'Trigger', def: 'Een afgesproken KPI-niveau waarbij de eigenaar om hulp vraagt.' },
      ],
    },
    {
      id: 'pm.land.lsw',
      gist: 'Leiderstandaardwerk is een vaste lijst van wat een leidinggevende dagelijks en wekelijks checkt, gembawalk inbegrepen; zonder discipline valt de rest om.',
      title: 'Leiderstandaardwerk en de gembawalk',
      pre: [
        {
          q: 'Een afdelingsleider loopt elke ochtend een vaste ronde over de vloer. Waar is die ronde in Lean voor bedoeld?',
          options: [
            'Nagaan welke operators hun werk niet goed doen en dat noteren',
            'Zichtbaar zijn op de vloer, zodat de mensen weten dat de baas oplet',
            'De cijfers van gisteren bij het bord ophalen voor zijn eigen rapport',
            'Zien of het werk volgens de standaard loopt en helpen waar het knelt',
          ],
          answer: 'Zien of het werk volgens de standaard loopt en helpen waar het knelt',
          why: 'De ronde gaat over het proces, niet over het betrappen van mensen. Wat afwijkt, is een signaal om te helpen; zichtbaarheid of cijfers ophalen is hooguit een bijvangst.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Een vaste lijst voor leiders',
          teach: [
            'Na de overdracht moet iemand elke dag aandacht geven aan de nieuwe manier. Dat regel je met leiderstandaardwerk (leader standard work): een vaste lijst van wat een leidinggevende dagelijks en wekelijks doet om het proces te checken. Bijvoorbeeld: om 6:10 de dagstart (het korte overleg bij het begin van de dienst), om 9:00 het bord bekijken, op dinsdag de vaardigheidsmatrix.\n\nDavid Mann beschrijft het in Creating a Lean Culture (2005) als het eerste van vier elementen van een Lean-managementsysteem.',
            'De andere drie elementen van Mann: visuele sturing (visual controls), vaak visueel management genoemd: borden en markeringen die in één oogopslag laten zien of het werk op schema ligt. Dagelijkse verantwoording (daily accountability): korte overleggen waarin acties worden afgesproken en nagelopen. En leiderschapsdiscipline: dat leidinggevenden dit volhouden, ook in drukke weken.\n\nZonder dat laatste valt de rest om. Daarom is borgen vooral gedrag van leidinggevenden, niet van operators.',
          ],
          why: [
            'Aandacht verslapt als het geen vast onderdeel van de dag is. Een vaste lijst haalt de keuze weg: wat op de kaart staat, doe je, ook als het druk is.',
            'Borden en overleggen zijn alleen hulpmiddelen. Ze werken zolang een leidinggevende ze gebruikt, dus zonder discipline van de leiders valt het systeem stil, hoe goed de rest ook is.',
          ],
          simpler: [
            'Denk aan een leraar met een vaste planning voor het nakijken van huiswerk: elke dinsdag en vrijdag. Omdat het in de agenda staat, gebeurt het, ook in drukke weken.',
            'Denk aan een verkeerslicht. De lampen en de palen helpen niet als niemand de regeling onderhoudt. Een systeem staat of valt met wie het bijhoudt.',
          ],
          pictures: [{ id: 'pm.land.lsw.mann', alt: 'Boomoverzicht van de vier elementen van een Lean-managementsysteem volgens Mann.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'time',
          title: 'Hoeveel tijd gaat erin?',
          teach: [
            'Hoeveel tijd gaat naar standaardwerk? Richtgetallen die vaak aan het boek van Mann worden gekoppeld, al geeft niet elke bron ze zo: een teamleider besteedt ongeveer 80% van zijn dienst aan standaardwerk, een afdelingsleider ongeveer 50%, een value stream manager rond 25%. Een value stream manager leidt een hele productstroom, van grondstof tot klant. Hoe hoger de laag, hoe meer tijd voor verbeteren en plannen.\n\nDat zijn richtgetallen, die bronnen net iets verschillend citeren, geen norm.',
          ],
          why: [
            'Hoe hoger iemand zit, hoe minder zijn werk uit vaste, herhaalde taken bestaat en hoe meer uit verbeteren en plannen. Daarom daalt het aandeel standaardwerk per laag.',
          ],
          simpler: [
            'Denk aan een bouwplaats. De metselaar metselt het grootste deel van zijn dag. De projectleider metselt nooit en bedenkt vooral hoe het werk de komende maanden verloopt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'gemba',
          title: 'De gembawalk',
          teach: [
            'Een vast onderdeel is de gembawalk (gemba walk). Gemba is Japans voor “de plek waar het gebeurt”: de werkvloer. De leidinggevende loopt een vaste route, kijkt naar het proces en stelt vragen: “Wat is de standaard hier? Hoe zie je dat het goed gaat? Wat houdt je tegen?”\n\nEen leider lost niet alles zelf op en deelt geen preken uit. Wat hij ziet, gaat naar het actiebord, met een eigenaar en een datum.',
            'Wat vaak misgaat: leiderstandaardwerk wordt een afvinklijst die op vrijdag in één keer wordt ingevuld. Of de leidinggevende schrapt de gembawalk zodra er een crisis is, precies wanneer hij het meest nodig is.\n\nExperts discussiëren of je het streng afdwingt of laat groeien. Begin klein: drie vaste punten die echt gebeuren zijn beter dan vijftien die op papier staan. Scherpe vraag: “Wat heb je vandaag op je ronde gezien dat je niet verwachtte?”',
          ],
          why: [
            'Je ziet het echte werk alleen als je er zelf bent. Vragen stellen in plaats van oplossen laat mensen zelf zien wat knelt en houdt het probleem bij wie het kan veranderen.',
            'Een lijst die niet bij de werkdag past, wordt papierwerk dat achteraf wordt ingevuld. Een kleine lijst die echt gebeurt, bouwt een gewoonte op die ook in een crisis standhoudt.',
          ],
          simpler: [
            'Denk aan een boer die elke ochtend zijn weilanden controleert. Hij ziet zelf welk hek scheef hangt en vraagt de knecht wat hem tegenhoudt. Een rapport vanachter het bureau had dat gemist.',
            'Denk aan een muziekstudent met een oefenschema. Drie vaste oefeningen die echt gebeuren, bouwen een gewoonte op. Een schema van vijftien oefeningen, dat hij op zaterdag allemaal tegelijk wil inhalen, haalt niemand.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsbedrijf draag je de nieuwe stopregistratie over aan afdelingsleider Petra. Samen maak je haar leiderstandaardwerk op één kaart.\n\nDagelijks: 7:30 dagstart bij het bord van lijn 1 en 2 (15 minuten); 8:00 gembawalk langs beide lijnen, met drie vaste vragen (30 minuten); 13:00 check of de acties van de ochtend zijn opgepakt.\nWekelijks: maandag de top drie stops met onderhoud, donderdag één operator volgen bij een omstelling.\n\nDe eerste twee weken loop je mee, daarna loopt zij alleen en kijk jij op vrijdag haar kaart met haar door: wat ging, wat schoot erbij in, en waarom. In week 3 schrapt ze de donderdag niet maar verschuift hem; dat is precies de discipline die je wilt zien.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb geen tijd om rondjes te lopen. Ik zit de hele dag in overleggen.”',
      recall: [
        {
          q: 'Een afdelingsleider werkt een dienst van 480 minuten. Neem de grove verdeling die van Mann geciteerd wordt voor deze laag. Daarvan gaan 30 minuten naar de dagstart en 60 minuten naar de gembawalk. Hoeveel minuten standaardwerk blijven over voor zijn andere vaste checks?',
          number: 150,
          tolerance: 1,
          unit: 'min',
          hint: 'Neem eerst het aandeel van een afdelingsleider van de dienst (ongeveer de helft), en trek dan de vaste blokken eraf.',
          why: '50% van 480 = 240 minuten; 240 − 30 − 60 = 150 minuten.',
        },
        {
          q: 'Een fabriek heeft borden, korte dagelijkse overleggen en een kaart met leiderstandaardwerk, maar na twee drukke maanden valt het uit elkaar. Welk element van Mann ontbreekt het meest?',
          options: [
            'Visuele sturing: meer borden en markeringen op de lijnen',
            'Leiderschapsdiscipline: het volhouden, ook in drukke weken',
            'Dagelijkse verantwoording: langere overleggen met meer deelnemers',
            'Een digitaal dashboard met cijfers die de lagen in realtime zien',
          ],
          answer: 'Leiderschapsdiscipline: het volhouden, ook in drukke weken',
          why: 'Borden en overleggen werken alleen zolang leidinggevenden ze blijven gebruiken; zonder dat laatste valt de rest om. Meer borden of een dashboard lossen een gebrek aan volharding niet op.',
        },
        {
          q: 'Petra, afdelingsleider, ziet op haar gembawalk dat bij station 3 de checklist niet wordt gebruikt. Wat doet ze?',
          options: [
            'Ze noteert welke operator de checklist overslaat en bespreekt dat met de teamleider',
            'Ze lost het ter plekke zelf op door de checklist voor de operator in te vullen',
            'Ze vraagt naar de standaard en zet een actie met eigenaar en datum op het bord',
            'Ze noteert het voor haar rapport en bespreekt het later met de teamleider op kantoor',
          ],
          answer: 'Ze vraagt naar de standaard en zet een actie met eigenaar en datum op het bord',
          why: 'Kijken en vragen helpt het team zelf problemen te zien; een actie met een eigenaar zorgt dat er iets gebeurt. Een operator noteren of het zelf oplossen werkt tegen het eigenaarschap.',
        },
        {
          q: 'Teamleider Kees vult zijn leiderstandaardwerk van vijftien punten elke vrijdag in één keer in. Wat doe je?',
          options: [
            'Samen terugbrengen tot drie of vier punten die hij echt dagelijks doet',
            'Hem vragen de kaart maandag in te vullen voor de hele week vooruit',
            'Een digitale app invoeren die de tijdstippen van de checks vastlegt',
            'Het accepteren, zolang de kaart aan het eind van de week compleet en getekend is',
          ],
          answer: 'Samen terugbrengen tot drie of vier punten die hij echt dagelijks doet',
          why: 'Een lijst die niet bij zijn werkdag past wordt papierwerk; drie punten die echt gebeuren zijn beter dan vijftien op papier. Een app legt het gedrag vast zonder het te veranderen.',
        },
      ],
      practice: [
        {
          q: 'Je legt de vier elementen van Mann uit aan een afdelingsleider. Koppel elke omschrijving aan het element.',
          kind: 'match',
          pairs: [
            ['Een vaste lijst van wat een leidinggevende dagelijks en wekelijks checkt', 'Leiderstandaardwerk'],
            ['Borden die in één oogopslag laten zien of het werk op schema ligt', 'Visuele sturing'],
            ['Korte overleggen waarin acties worden afgesproken en nagelopen', 'Dagelijkse verantwoording'],
            ['Dat leidinggevenden het volhouden, ook in drukke weken', 'Leiderschapsdiscipline'],
          ],
          why: 'De lijst is het leiderstandaardwerk, de borden zijn de visuele sturing, de korte overleggen zijn de dagelijkse verantwoording en het volhouden is de discipline.',
        },
        {
          q: 'Een afdelingsleider loopt de gembawalk langs de lijn. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een vaste route lopen en naar het proces kijken',
            'Noteren welke operators afwijken voor het rapport',
            'Vragen stellen zoals “Wat is de standaard hier?”',
            'Problemen ter plekke zelf oplossen',
            'Wat je ziet op het actiebord zetten, met een eigenaar en een datum',
          ],
          answers: [
            'Een vaste route lopen en naar het proces kijken',
            'Vragen stellen zoals “Wat is de standaard hier?”',
            'Wat je ziet op het actiebord zetten, met een eigenaar en een datum',
          ],
          why: 'Een vaste route, vragen over de standaard en een actie met eigenaar en datum horen bij de walk. Operators noteren voor een rapport of alles zelf oplossen werkt tegen het eigenaarschap.',
        },
      ],
      situation: {
        scene: 'Bij een levensmiddelenfabriek zit de productiemanager, Erik, de hele dag in overleggen. Je project heeft dagelijkse borden op de lijnen gezet, maar Erik is er in drie weken niet één keer geweest. De teamleiders merken het: “Als Erik het niet belangrijk vindt, waarom wij dan?”',
        ask: 'Hoe breng je dit bij Erik ter sprake, en wat stel je voor?',
        model: '“Erik, de borden werken, maar de teamleiders kijken naar jou. Ze zien je er niet, dus ze denken dat het niet telt. Ik stel voor: drie keer per week twintig minuten langs twee borden, met één vraag per bord: ‘Wat houdt jullie tegen?’ De eerste twee keer loop ik mee. Welke overleggen kunnen daarvoor korter?”',
        rubric: [
          'Benoemt eerlijk het effect van zijn afwezigheid op de teamleiders',
          'Stelt een klein, haalbaar ritme voor met één concrete vraag',
          'Helpt hem tijd vrij te maken in plaats van alleen meer te vragen',
        ],
        pushback: {
          lines: [
            '“Ik stuur op de cijfers. Die krijg ik elke ochtend in mijn mail. Waarom zou ik daarvoor de vloer op moeten?”',
            '“Als ik daar ga staan, voelen de teamleiders zich gecontroleerd.”',
          ],
          model: '“De cijfers vertellen je wat er gisteren misging, niet waarom. Op de vloer zie je het waarom, en de teamleiders zien dat jij het belangrijk vindt. Gecontroleerd voelen ze zich als je komt om fouten te zoeken. Kom je vragen wat ze tegenhoudt en los je daarvan iets op, dan gaan ze juist op je wachten.”',
          rubric: [
            'Erkent de waarde van de cijfers',
            'Legt uit wat de vloer toevoegt aan de cijfers',
            'Maakt het verschil tussen controleren en helpen concreet',
          ],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom resultaten alleen blijven als leidinggevenden zelf vast standaardwerk hebben.',
      terms: [
        {
          term: 'Leiderstandaardwerk',
          def: 'Een vaste lijst van wat een leidinggevende dagelijks en wekelijks doet om het proces te checken en te helpen.',
        },
        {
          term: 'Visueel management',
          def: 'Borden en markeringen die in één oogopslag laten zien of het werk op schema en volgens de standaard loopt.',
        },
        { term: 'Dagelijkse verantwoording', def: 'Korte, vaste overleggen waarin acties worden afgesproken en nagelopen.' },
        { term: 'Gemba', def: 'Japans voor de plek waar het werk gebeurt: de werkvloer.' },
        { term: 'Gembawalk', def: 'Een vaste ronde van een leidinggevende over de vloer om het proces te zien en vragen te stellen.' },
      ],
    },
    {
      id: 'pm.land.tiered',
      gist: 'Getrapt overleg laat wat het team niet zelf kan oplossen snel een laag omhoog gaan, met een antwoord terug, kort en op afwijkingen.',
      title: 'Getrapt overleg en escaleren',
      pre: [
        {
          q: 'Op het bord van de dagstart staat al drie weken hetzelfde materiaalprobleem. Wat zegt dat over het overlegsysteem?',
          options: [
            'Dat het team het probleem niet serieus genoeg neemt om het op te lossen',
            'Dat de dagstart te kort is om zo’n probleem goed te bespreken',
            'Dat het bord opnieuw ingericht moet worden voor materiaalproblemen',
            'Dat wat het team niet zelf kan oplossen niet omhoog gaat in de trap',
          ],
          answer: 'Dat wat het team niet zelf kan oplossen niet omhoog gaat in de trap',
          why: 'Een dagstart is er voor wat het team zelf kan doen; de rest moet snel een laag hoger komen, met een antwoord terug. Drie weken hetzelfde probleem betekent dat die stap ontbreekt.',
        },
      ],
      parts: [
        {
          id: 'ladder',
          title: 'De trap van overleggen',
          teach: [
            'Getrapt overleg (tiered meetings) is een reeks korte, staande overleggen die elke ochtend op elkaar volgen. Tier 1: het team bij zijn bord aan het begin van de dienst, de dagstart (start-of-shift meeting), 10 tot 15 minuten. Tier 2: de teamleiders met hun afdelingsleider. Tier 3: de afdelingsleiders met de plantmanager.\n\nIn veel fabrieken is de hele trap voor 10 uur ’s ochtends klaar. De precieze tijden verschillen; de volgorde, van onder naar boven, niet.',
            'Elk niveau kijkt naar een KPI-bord: een whiteboard of scherm met een paar kerncijfers van gisteren en vandaag, vaak rood of groen gekleurd. Veel bedrijven gebruiken de vier letters SQDC: Safety, Quality, Delivery, Cost (veiligheid, kwaliteit, levering, kosten).\n\nHet bord laat zien wat afwijkt; het overleg gaat alleen over de rode vakjes. Groen hoeft niet besproken te worden. Zo blijft een dagstart kort.',
          ],
          why: [
            'Problemen ontstaan op de vloer, maar de middelen om ze op te lossen zitten hoger. Een trap van onder naar boven brengt een probleem dezelfde ochtend bij iemand die er iets mee kan.',
            'Wat volgens plan loopt, vraagt geen beslissing. Door alleen het rood te bespreken, gaat de tijd naar wat aandacht nodig heeft en blijft het overleg kort.',
          ],
          simpler: [
            'Denk aan een postbezorger die een kapotte brievenbus ziet. Hij meldt het aan zijn teamleider, die het bij de gemeente neerlegt. Zo komt het probleem snel bij wie een nieuwe brievenbus kan plaatsen.',
            'Denk aan het dashboard van je auto. Er brandt niets zolang alles goed is. Pas als er een lampje aan gaat, kijk je. Een dashboard dat alles steeds laat knipperen, is onbruikbaar.',
          ],
          pictures: [{ id: 'pm.land.tiered.tiers', alt: 'De drie tiers van het getrapt overleg van onder naar boven, met wie erbij zit.' }],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'escalate',
          title: 'Omhoog en weer terug',
          teach: [
            'Het hart van het systeem is de escalatieregel (escalation rule): een afspraak wanneer een probleem een laag omhoog gaat. Bijvoorbeeld: alles wat het team niet binnen 24 uur zelf kan oplossen, of wat een andere afdeling nodig heeft, gaat naar tier 2 dezelfde ochtend.\n\nEven belangrijk is de weg terug: het antwoord moet de volgende dag op het teambord staan. Anders leert het team dat melden geen zin heeft.',
            'Getrapt overleg verbindt ook de lagen. De plantmanager hoort om 9:30 welke problemen er om 6:15 op de vloer speelden, en kan meteen middelen inzetten. In een fabriek zonder trap hoort hij dat soms pas in het maandrapport.\n\nDe trap werkt als korte overleggen met acties, eigenaren en datums die je de volgende dag naloopt.',
          ],
          why: [
            'Zonder afgesproken drempel weet niemand wanneer iets omhoog hoort, dus blijft het liggen. En zonder antwoord terug lijkt melden zinloos, dus houdt het team op met melden.',
            'Een maandrapport komt weken te laat voor een probleem van vanochtend. Als de vloer en de directie elke ochtend schakelen, is de afstand tussen probleem en middelen één ochtend.',
          ],
          simpler: [
            'Denk aan een meldpunt voor kapotte straatlampen. Je meldt het en je wilt horen wanneer het is opgelost. Hoor je nooit iets terug, dan meld je de volgende lamp niet meer.',
            'Denk aan een winkelcentrum met een kapotte roltrap. Hoort de beheerder dat pas uit een overzicht achteraf, dan lopen bezoekers er al lang omheen. Een melding de volgende ochtend lost het op.',
          ],
          ask: ['r2'],
        },
        {
          id: 'short',
          title: 'Kort en met actie',
          teach: [
            'Wat vaak misgaat: het overleg wordt een rapportageronde waarin iedereen zijn cijfers voorleest, en het duurt 45 minuten. Of de escalatie werkt alleen naar boven, en er komt nooit iets terug.\n\nExperts verschillen over hoeveel tiers zinvol zijn. In een kleine fabriek zijn twee lagen vaak genoeg; vier lagen maken het traag. Scherpe vraag aan de afdelingsleider: “Welk probleem uit de dagstart van gisteren heb jij vandaag opgelost?”',
          ],
          why: [
            'Een overleg waarin iedereen zijn cijfers voorleest, is een rapportage en geen besluit. Elke extra laag voegt een overdracht toe waarin een probleem kan blijven hangen, dus meer lagen betekent meer vertraging.',
          ],
          simpler: [
            'Denk aan een gezin waarin elk lid eerst alles navertelt voordat er iets wordt besloten. Het duurt eindeloos en niemand weet daarna wie wat gaat doen. Een korte rondvraag over alleen wat misging, werkt beter.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een kabelfabrikant draait sinds een maand getrapt overleg. Tier 1 om 6:15 bij elke lijn, tier 2 om 8:30 bij de afdelingsleider, tier 3 om 9:30 bij de plantmanager. De escalatieregel: wat het team niet binnen 24 uur zelf oplost, of wat een andere afdeling nodig heeft, gaat dezelfde ochtend naar tier 2.\n\nMaandag meldt lijn 2 in tier 1: de koperdraad van een nieuwe leverancier breekt vaker, al drie keer dit weekend. Het team kan de leverancier niet zelf aanspreken. Woensdag staat het nog op het bord van lijn 2, en niemand weet of iemand er iets mee doet.',
            ask: 'Hoe had dit door de trap moeten lopen, en wat moet je nu aanpassen?',
            reveal: 'Maandag om 6:15 had de teamleider het rood op het bord gezet en het om 8:30 in tier 2 ingebracht, want het team kan het niet zelf oplossen en inkoop is nodig. De afdelingsleider had het om 9:30 in tier 3 gebracht, waar de plantmanager inkoop een actie geeft, met een datum. Dinsdag om 6:15 had op het bord van lijn 2 gestaan: inkoop belt de leverancier vandaag, monsters naar kwaliteit.\n\nNu: check waar het stokte, waarschijnlijk tussen tier 1 en tier 2, en voeg een vaste vraag toe aan tier 2: “Welke rode punten van de teams moeten hier vandaag zijn?” En het antwoord gaat altijd terug naar het teambord.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb het al drie keer gemeld op de dagstart. Er gebeurt toch niks mee.”',
      recall: [
        {
          q: 'Een kabelfabriek richt de ochtend in met drie tiers. In welke volgorde lopen de overleggen en waarom?',
          options: [
            'Van onder naar boven: team, teamleiders, management, zodat problemen dezelfde ochtend omhoog gaan',
            'Van boven naar beneden: management, teamleiders, team, zodat de dagdoelen die ochtend doorlopen naar de vloer',
            'In één gezamenlijk overleg van de hele fabriek, zodat niemand iets mist',
            'Eerst de teamleiders, dan het management en als laatste het team op de vloer',
          ],
          answer: 'Van onder naar boven: team, teamleiders, management, zodat problemen dezelfde ochtend omhoog gaan',
          why: 'Problemen ontstaan op de vloer; van onder naar boven komen ze dezelfde ochtend bij wie er middelen voor heeft. Van boven naar beneden geeft doelen door, maar laat problemen liggen.',
        },
        {
          q: 'Een dagstart duurt 25 minuten omdat het team alle KPI’s van het bord voorleest, ook de groene. Waarom bespreek je alleen de rode vakjes?',
          options: [
            'Omdat het team zich anders te veel op successen richt',
            'Omdat het management de groene cijfers al in het rapport ziet',
            'Omdat groene vakjes pas in tier 2 besproken worden',
            'Omdat het overleg kort moet blijven en over afwijkingen gaat',
          ],
          answer: 'Omdat het overleg kort moet blijven en over afwijkingen gaat',
          why: 'Groen loopt volgens plan; aandacht hoort bij wat afwijkt. Zo blijft de dagstart kort, een stuurmoment en geen rapportageronde.',
        },
        {
          q: 'Het team meldt een materiaalprobleem, maar er is geen afspraak over wanneer iets omhoog moet. Wat maakt een escalatieregel compleet?',
          options: [
            'Een lijst met de managers per tier en hun plaatsvervangers bij afwezigheid',
            'Wanneer het omhoog gaat, en dat het antwoord terugkomt op het teambord',
            'Een maximum aan het aantal problemen dat het team per week mag melden',
            'Een schriftelijke goedkeuring van de afdelingsleider voor een melding omhoog',
          ],
          answer: 'Wanneer het omhoog gaat, en dat het antwoord terugkomt op het teambord',
          why: 'Zonder weg terug leert het team dat melden geen zin heeft. Een nummerlijst of een goedkeuringsstap regelt de route, maar niet het antwoord.',
        },
        {
          kind: 'best',
          q: 'De dagstart duurt inmiddels 45 minuten omdat iedereen zijn cijfers voorleest. Wat is je beste voorstel?',
          options: [
            'Het opsplitsen in aparte overleggen per KPI, geleid door de KPI-eigenaren',
            'Een digitaal dashboard invoeren, zodat het voorlezen van cijfers niet meer hoeft',
            'Terug naar 15 minuten, de rode punten, met per punt een actie, eigenaar en datum',
            'Het overleg voortaan zelf leiden en sneller laten verlopen',
          ],
          answer: 'Terug naar 15 minuten, de rode punten, met per punt een actie, eigenaar en datum',
          close: 'Een digitaal dashboard invoeren, zodat het voorlezen van cijfers niet meer hoeft',
          why: 'Een dagstart is een stuurmoment, geen rapportage: kort, op afwijkingen en met acties. Een dashboard (tweede keus) helpt het rood zien en wint als het bord op afstand of voor meerdere vestigingen nodig is, maar zonder de regel van rode punten met acties blijft het een voorleesronde.',
        },
      ],
      practice: [
        {
          q: 'Je legt de drie tiers van het getrapt overleg uit. Koppel elke tier aan wie erbij zit.',
          kind: 'match',
          pairs: [
            ['Tier 1', 'Het team bij zijn bord aan het begin van de dienst'],
            ['Tier 2', 'De teamleiders met hun afdelingsleider'],
            ['Tier 3', 'De afdelingsleiders met de plantmanager'],
          ],
          why: 'De trap loopt van onder naar boven: eerst het team, dan de teamleiders met hun afdelingsleider en dan de afdelingsleiders met de plantmanager.',
        },
        {
          q: 'De koperdraad van een nieuwe leverancier breekt vaker en het team kan de leverancier niet zelf aanspreken. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: [
            'De teamleider zet het rood op het bord en meldt het in tier 1',
            'De teamleider brengt het in tier 2 in bij de afdelingsleider',
            'De afdelingsleider brengt het in tier 3 bij de plantmanager, die inkoop een actie geeft',
            'Het antwoord staat de volgende ochtend op het teambord',
          ],
          why: 'Het probleem gaat stap voor stap omhoog tot iemand er middelen voor heeft, en het antwoord gaat terug naar het team, anders leert het team dat melden geen zin heeft.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder, het bedrijf achter het regionale stroomnet, wil de manager uitvoering een getrapt overleg invoeren voor de monteursploegen, met vier lagen. De ploegen beginnen om 7:00 op verschillende locaties. Hij vraagt jou het ontwerp te maken.',
        ask: 'Wat vraag je eerst, en wat stel je voor?',
        model: 'Ik vraag eerst welke problemen nu blijven liggen en wie ze kan oplossen. Dan stel ik voor met twee of drie lagen te beginnen, niet vier: de ploeg om 7:00 kort bij de bus of het bord, de teamleiders om 8:30 met de planning erbij, en de manager om 9:15. Met een escalatieregel en de afspraak dat elk antwoord de volgende ochtend terug bij de ploeg is.',
        rubric: [
          'Begint bij de problemen die nu blijven liggen',
          'Houdt het aantal lagen klein en past het aan de werkdag van de ploegen aan',
          'Legt een escalatieregel en de weg terug vast',
        ],
        pushback: {
          lines: [
            '“Vier lagen hebben ze bij de vorige netbeheerder waar ik werkte ook. Dat is best practice.”',
            '“De ploegen zitten verspreid. Een bord op elke locatie is te veel gedoe; laten we het via Teams doen.”',
          ],
          model: '“Kan goed werken daar. Bij jullie is de vraag of een probleem van 7:00 om 10:00 al bij jou is. Met vier lagen wordt dat lastig. Laten we met drie beginnen en na zes weken kijken. Teams kan voor de verste ploegen, maar een vast bord op de hoofdlocatie houdt het zichtbaar voor iedereen.”',
          rubric: [
            'Erkent zijn ervaring zonder het over te nemen',
            'Toetst het ontwerp aan de snelheid van escaleren',
            'Stelt een proef met evaluatie voor en een praktische mix voor verspreide ploegen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe getrapt overleg ervoor zorgt dat een probleem van 6 uur ’s ochtends voor 10 uur bij hem is.',
      terms: [
        { term: 'Getrapt overleg', def: 'Een reeks korte overleggen die elke ochtend op elkaar volgen, van het team op de vloer tot het management.' },
        { term: 'Dagstart', def: 'Het korte staande overleg van een team bij zijn bord aan het begin van de dienst.' },
        { term: 'KPI-bord', def: 'Een bord of scherm met een paar kerncijfers, vaak rood of groen, waar het overleg bij staat.' },
        { term: 'Escalatieregel', def: 'De afspraak wanneer een probleem een laag omhoog gaat, en hoe het antwoord terugkomt.' },
      ],
    },
    {
      id: 'pm.land.audits',
      gist: 'Een gelaagde procesaudit stelt korte ja-nee-vragen over kernpunten, en een audit die maandenlang niets vindt wijst op auditmoeheid.',
      title: 'Audits die echt iets vangen',
      pre: [
        {
          q: 'De gelaagde procesaudits op een lijn scoren al vier maanden 100% groen, terwijl de afkeur, op dezelfde manier gemeten als voorheen, stijgt. Wat is de meest waarschijnlijke verklaring?',
          options: [
            'De lijn heeft pech gehad met een slechte batch grondstof',
            'De audits zijn in orde, maar het probleem zit bij een lijn stroomopwaarts',
            'De operators wijken af maar melden dat niet omdat ze bang zijn voor straf',
            'De auditvragen zijn te makkelijk of de auditors kijken niet echt',
          ],
          answer: 'De auditvragen zijn te makkelijk of de auditors kijken niet echt',
          why: 'Een audit die maandenlang niets vindt terwijl het resultaat slechter wordt, meet niet wat ertoe doet. Een andere lijn of angst voor straf kunnen meespelen, maar de audits zelf zouden dan toch iets moeten vinden.',
        },
      ],
      parts: [
        {
          id: 'design',
          title: 'Een goede auditvraag',
          teach: [
            'De gelaagde procesaudit is een vaste ronde van korte checks door meerdere lagen management, om te zien of het proces nog loopt zoals afgesproken. De auto-industrie legde het vast in CQI-8, een richtlijn van de AIAG, de Amerikaanse autobranche. CQI-8 laat de frequentie en de vragen aan het bedrijf zelf over, op basis van risico. Lagere lagen auditen vaak en in detail, hogere lagen minder vaak en breder: bijvoorbeeld teamleiders dagelijks, afdelingsleiders wekelijks en de plantmanager maandelijks.',
            'De auditvraag (audit question) is het hart. Een goede vraag gaat over een kernpunt dat ertoe doet: een stap waar het eerder misging, of een punt uit de risicoanalyse of het controleplan (control plan, de afspraken over wat je meet en waarmee je ingrijpt). Ze is met ja of nee te beantwoorden door te kijken: “Staat de momentsleutel op 25 Nm en is hij deze week gekalibreerd?”\n\nHoud een audit kort: vijf tot tien vragen. Roteer vragen, zodat mensen niet alleen op de bekende vragen letten.',
          ],
          why: [
            'De frequentie hoort bij het risico: bij hoog risico kijk je vaker en dieper, bij laag risico volstaat af en toe en breder. Bovendien ziet een laag dicht bij het werk afwijkingen het eerst.',
            'Een vraag die je met kijken met ja of nee kunt beantwoorden, beoordeelt iedere auditor hetzelfde. En wat al eens misging of riskant is, is het meest waard om te blijven checken.',
          ],
          simpler: [
            'Denk aan een buurtwacht en een burgemeester. De wacht loopt steeds dezelfde straten en let op sloten en licht. De burgemeester kijkt af en toe breder naar de hele wijk.',
            'Denk aan de keuring van een auto: branden de remlichten? Ja of nee. Zo’n vraag beantwoordt iedere keurmeester hetzelfde, en ze gaat over iets wat misgaat als het niet klopt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'findings',
          title: 'Afwijkingen en tellen',
          teach: [
            'Vindt de auditor een afwijking, dan is de eerste stap direct herstellen (fix on the spot): het onderdeel apart zetten, de operator de goede manier laten zien, en het noteren. Wat niet ter plekke kan, gaat naar het actiebord met een eigenaar.',
            'Meet twee dingen: de uitvoeringsgraad (completion rate), het aandeel geplande audits dat echt gedaan is, en wat de audits vinden. Komt dezelfde afwijking steeds terug, dan zit het probleem in het proces, niet bij de operator.',
          ],
          why: [
            'Een afwijking die je laat liggen, gaat door in het product en komt later duurder terug. Daarom haal je eerst het risico weg en laat je het goede zien, en noteer je daarna.',
            'Een audit die niet gedaan wordt, controleert niets, en een audit die nooit iets vindt, zegt weinig. Pas beide cijfers samen laten zien of er echt gekeken wordt en wat eruit komt.',
          ],
          simpler: [
            'Denk aan een winkelmedewerker die een lekkende fles in het schap ziet. Die haalt hij direct weg en hij veegt de vloer. Pas daarna meldt hij het bij de inkoop.',
            'Denk aan een conciërge die in een flat de rookmelders controleert. Dat hij ze controleerde zegt iets, wat hij vond zegt meer. Is steeds hetzelfde type melder leeg, dan ligt het niet aan de bewoners maar aan het type.',
          ],
          ask: ['r2'],
        },
        {
          id: 'fatigue',
          title: 'Auditmoeheid',
          teach: [
            'Pas op voor auditmoeheid (audit fatigue): na een paar maanden worden audits een ritueel. Auditors vinken af vanaf hun bureau, vragen zijn zo bekend dat ze altijd groen zijn, en niemand doet iets met de uitkomst.\n\nSignalen: een uitvoeringsgraad van 100% met nul bevindingen, audits die altijd op hetzelfde tijdstip gebeuren, of een stijgende afkeur bij groene audits. Ververs dan de vragen en laat een hogere laag eens meelopen.',
            'Experts twisten over scoren. Sommigen geven elke lijn een percentage en hangen ranglijsten op; anderen zeggen dat dat precies leidt tot gunstig invullen, en kijken liever naar welke bevindingen zijn opgelost.\n\nEen audit gaat over het proces, niet over het beoordelen van mensen. Zeg dat bij de start en gedraag je ernaar. Scherpe vraag aan de kwaliteitsmanager: “Welke audit heeft de afgelopen maand iets gevonden waar we iets aan veranderd hebben?”',
          ],
          why: [
            'Wat steeds hetzelfde is, valt niet meer op. Bekende vragen en een vast tijdstip laten mensen zich voorbereiden, en als er niets met de uitkomst gebeurt, verdwijnt de reden om goed te kijken.',
            'Een ranglijst maakt van de audit een beoordeling, en dan is gunstig invullen de slimste zet. Kijk je naar opgeloste bevindingen, dan beloon je juist het vinden en oplossen.',
          ],
          simpler: [
            'Denk aan een verkeerscontrole die altijd op dezelfde plek en hetzelfde tijdstip staat. Iedereen weet het, remt even af en rijdt daarna weer door. Pas als de controle verrast, merk je waar het misgaat.',
            'Denk aan een callcenter dat medewerkers rangschikt op de score van hun gesprekken. Medewerkers gaan de scores mooier maken. Kijk je liever naar wat klanten echt opgelost kregen, dan loont het om echt te helpen.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een metaalbedrijf lopen sinds een halfjaar gelaagde procesaudits op de laslijn. Teamleiders doen ze dagelijks, afdelingsleiders wekelijks, de plantmanager maandelijks. Het overzicht: uitvoeringsgraad 98%, en 97% van de antwoorden groen. Tegelijk stijgt het aantal klachten over lasnaden van 2 naar 6 per maand. De tien vragen zijn sinds de start niet veranderd; drie gaan over orde en netheid, geen enkele over de lasparameters.',
            ask: 'Wat zie je hier, en hoe zou jij de audit opnieuw inrichten?',
            reveal: 'Auditmoeheid en verkeerde vragen: de audit meet wat makkelijk te zien is, niet wat de klachten veroorzaakt. Haal met de kwaliteitsengineer de kernpunten uit de klachten en het controleplan, zoals de stroomsterkte, de draadsnelheid en het voorverwarmen, en maak daar vragen van die je door te kijken kunt beantwoorden.\n\nRoteer: een vaste kern van vijf vragen plus wisselende. Laat de plantmanager de eerste maand twee keer meelopen. En rapporteer voortaan niet alleen het groenpercentage, maar ook de bevindingen en wat ermee gedaan is.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “De audits zijn allemaal groen. Het probleem moet dus ergens anders zitten.”',
      recall: [
        {
          q: 'Op een laslijn stijgen de klachten over lasnaden, terwijl de auditvragen over orde en netheid gaan. Welke vraag voeg je toe?',
          options: [
            '“Kent de operator de standaard voor lassen uit zijn hoofd en kan hij hem uitleggen?”',
            '“Is het werkplekdossier van de laslijn compleet en door de teamleider getekend?”',
            '“Is de laslijn dit jaar door kwaliteit goedgekeurd?”',
            '“Staan stroomsterkte en draadsnelheid op de waarden van het controleplan?”',
          ],
          answer: '“Staan stroomsterkte en draadsnelheid op de waarden van het controleplan?”',
          why: 'Een goede vraag gaat over een kernpunt dat ertoe doet en is met kijken met ja of nee te beantwoorden. Een operator overhoren of een dossier checken raakt het proces niet.',
        },
        {
          q: 'Een afdeling heeft 4 teamleiders die elke werkdag één audit doen, 3 afdelingsleiders die elke week één audit doen, en een plantmanager die twee keer per maand audit. Reken met 21 werkdagen en 4 weken per maand. Hoeveel audits zijn dat per maand?',
          number: 98,
          tolerance: 0.5,
          unit: 'audits',
          hint: 'Reken per laag: aantal mensen maal hoe vaak per maand. Tel de drie lagen op.',
          why: '4 × 21 = 84; 3 × 4 = 12; 1 × 2 = 2; 84 + 12 + 2 = 98 audits.',
        },
        {
          q: 'Tijdens een gelaagde audit ziet de plantmanager dat een operator een kernstap overslaat. Wat doet hij als eerste?',
          options: [
            'Het noteren en aan het eind van de dag aan de afdelingsleider doorgeven',
            'Een herhaaltraining voor de ploeg in de volgende week inplannen',
            'Direct herstellen: het onderdeel apart zetten en de goede manier laten zien',
            'De afwijking op het actiebord zetten met een eigenaar en een datum',
          ],
          answer: 'Direct herstellen: het onderdeel apart zetten en de goede manier laten zien',
          why: 'Eerst het risico wegnemen en het goed laten doen, dan noteren en kijken of het vaker gebeurt. Het actiebord is voor wat niet ter plekke kan.',
        },
        {
          q: 'Een kwaliteitsmanager laat zes maanden auditresultaten zien. Welk signaal daarin wijst het sterkst op auditmoeheid?',
          options: [
            'Een uitvoeringsgraad van bijna 100% en maandenlang geen bevindingen',
            'Een paar gemiste audits tijdens de zomervakantie en de kerstperiode',
            'Een audit die een nieuwe afwijking vindt bij een belangrijk kernpunt',
            'Een hogere laag die voor het eerst een audit komt meelopen op de vloer',
          ],
          answer: 'Een uitvoeringsgraad van bijna 100% en maandenlang geen bevindingen',
          why: 'Elk proces wijkt soms af; nooit iets vinden betekent meestal dat er niet echt gekeken wordt. Gemiste audits in vakanties, een nieuwe bevinding en een meelopende laag horen bij een levend systeem.',
        },
      ],
      practice: [
        {
          q: 'Je bespreekt de onderdelen van de audit met een kwaliteitsmanager. Koppel elke omschrijving aan het begrip.',
          kind: 'match',
          pairs: [
            ['Het onderdeel apart zetten en de operator de goede manier laten zien', 'Direct herstellen'],
            ['Het aandeel geplande audits dat echt gedaan is', 'Uitvoeringsgraad'],
            ['Een vraag over een kernpunt, met ja of nee te beantwoorden door te kijken', 'Auditvraag'],
            ['Audits die een ritueel zijn geworden en waar niemand iets mee doet', 'Auditmoeheid'],
          ],
          why: 'Direct herstellen haalt het risico weg, de uitvoeringsgraad telt de gedane audits, de auditvraag gaat over een kernpunt en auditmoeheid is de audit als ritueel.',
        },
        {
          q: 'De audits op de laslijn zijn groen, maar de klachten stijgen. Zet de stappen om de audit opnieuw in te richten in de juiste volgorde.',
          kind: 'order',
          items: [
            'Haal de kernpunten uit de klachten en het controleplan',
            'Maak er vragen van die je door te kijken met ja of nee beantwoordt',
            'Roteer: een vaste kern van vijf vragen plus wisselende',
            'Laat de plantmanager meelopen en rapporteer ook de bevindingen',
          ],
          why: 'Eerst bepaal je wat de klachten veroorzaakt, dan maak je daar kijkvragen van, daarna zorg je dat ze ververst worden, en als laatste maak je de uitkomst zichtbaar en laat je een hogere laag meekijken.',
        },
      ],
      situation: {
        scene: 'Bij een kunststoffabriek heeft de klant, een autotoeleverancier, gelaagde procesaudits geëist. De kwaliteitsmanager heeft een lijst van 30 vragen gemaakt die elke teamleider dagelijks moet doorlopen. Na twee weken zijn de teamleiders er klaar mee: “Dit kost me drie kwartier per dag.”',
        ask: 'Wat stel je voor?',
        model: 'Ik zou met de kwaliteitsmanager en twee teamleiders de 30 vragen doorlopen en per vraag kijken: gaat dit over een kernpunt waar het eerder misging of dat in het controleplan staat? Dat levert er misschien acht op. Teamleiders doen die dagelijks in tien minuten; de rest roteert of gaat naar de wekelijkse laag. En we rapporteren niet alleen groen, maar ook wat er gevonden en opgelost is.',
        rubric: [
          'Neemt de werkdruk van de teamleiders serieus',
          'Brengt de vragen terug naar kernpunten met risico',
          'Verdeelt vragen over lagen en kijkt naar bevindingen, niet alleen naar groen',
        ],
        pushback: {
          lines: [
            '“De klant wil zien dat we alles afdekken. Minder vragen is een risico bij hun audit.”',
            '“Als ik vragen schrap en er gaat daar iets mis, ben ik de klos.”',
          ],
          model: '“Begrijpelijk. Maar dertig vragen die in drie kwartier worden afgevinkt, dekken minder af dan acht die echt bekeken worden. CQI-8 laat de vragen volgens samenvattingen aan ons over, op basis van risico. We leggen per geschrapte vraag vast waarom, en de rest komt in de wekelijkse audit. Dan kun je de klant laten zien hoe we kozen.”',
          rubric: [
            'Erkent de eis van de klant en zijn persoonlijke risico',
            'Laat zien dat minder maar betere vragen meer afdekken',
            'Stelt voor de keuzes te onderbouwen en vast te leggen',
          ],
        },
      },
      sayIt: 'Leg een kwaliteitsmanager in 60 seconden uit waarom een audit die altijd groen is een slecht teken kan zijn.',
      terms: [
        { term: 'CQI-8', def: 'De richtlijn van de AIAG, de Amerikaanse auto-branchevereniging, voor gelaagde procesaudits.' },
        { term: 'Auditvraag', def: 'Een korte vraag over een kernpunt die de auditor door te kijken met ja of nee kan beantwoorden.' },
        { term: 'Direct herstellen', def: 'Een afwijking die de auditor ziet meteen corrigeren en noteren, voordat hij verder gaat.' },
        { term: 'Uitvoeringsgraad', def: 'Het aandeel geplande audits dat echt gedaan is.' },
        { term: 'Auditmoeheid', def: 'Dat audits na een tijd een ritueel worden: afvinken zonder te kijken, altijd groen, geen actie.' },
      ],
    },
    // Onderwerp 4: baten en reflectie
    {
      id: 'pm.land.benefits',
      gist: 'Een project levert output; de baat is de meetbare verbetering daarna, dus meet die vanaf een vertrekpunt en laat iemand erop sturen.',
      title: 'Baten: van opleveren naar opbrengen',
      pre: [
        {
          q: 'Je project heeft een nieuw omstelproces opgeleverd: standaardwerk, een omstelkar en getrainde operators. Is daarmee de baat gerealiseerd?',
          options: [
            'Nee, de baat is de meetbare winst, zoals kortere omsteltijden',
            'Ja, want de hele scope is opgeleverd en door de sponsor getekend',
            'Ja, zodra de operators het nieuwe proces één keer goed doen',
            'Nee, pas als de controller de besparing in de boeken heeft gezien',
          ],
          answer: 'Nee, de baat is de meetbare winst, zoals kortere omsteltijden',
          why: 'Wat je oplevert is een middel. De baat is de meetbare verbetering die de organisatie er daarna mee haalt; de controller komt pas bij het geld, en dat is een volgende vraag.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'Output, uitkomst en baat',
          teach: [
            'Een project levert een nieuw omstelproces op: standaardwerk, een omstelkar en getrainde operators. Is de verbetering daarmee binnen? Nog niet. Batenrealisatie (benefits realisation) is het werk om ervoor te zorgen dat de verbetering die een project belooft er na de oplevering ook echt komt. Het begrip komt uit het programmamanagement, onder meer van Gerald Bradley, die er in 2006 een boek over schreef.',
            'Een simpele keten helpt: output, uitkomst, baat. Output is wat het project oplevert: een standaard, een bord, een training. Op zichzelf levert dat nog niks op. De uitkomst (outcome) is de verandering: mensen werken anders, de omstellingen volgen de standaard, het team houdt elke ochtend een korte bespreking bij het bord. De baat (benefit) is de meetbare verbetering die de organisatie daarvan heeft: 30% kortere omsteltijd of € 40.000 per jaar.',
          ],
          why: [
            'Een project belooft een verbetering en levert middelen op, maar de verbetering ontstaat pas als mensen anders gaan werken. Daarom blijft het werk open tot na de oplevering.',
            'Een kar of training verandert niets zolang niemand ze gebruikt. Pas de verandering in gedrag laat de prestatie bewegen, en die beweging kun je meten als baat.',
          ],
          simpler: [
            'Denk aan nieuwe hardloopschoenen die je cadeau krijgt. Het cadeau zelf maakt je nog niet fitter. Pas als je er elke week mee gaat lopen, merk je verschil. De schoenen zijn wat je kreeg, het lopen is wat je anders doet.',
            'Denk aan een kantine die een nieuw, gezonder aanbod in de koelkast zet. Het staat er, maar zolang niemand het pakt, verandert er niets. Pas als mensen het kopen, verandert er iets, en de omzet die de kantine telt is het meetbare resultaat.',
          ],
          pictures: [{ id: 'pm.land.benefits.chain', alt: 'Keten van output via uitkomst naar baat, met een voorbeeld bij elke stap.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'owner',
          title: 'Nulmeting en eigenaar',
          teach: [
            'Elke baat heeft een nulmeting (baseline) nodig, de stand van voor het project, en een afgesproken manier en moment van meten. Zonder vertrekpunt is elke claim een mening. Baten komen meestal na de livegang en groeien langzaam: een nieuwe omstelmethode is in week één nog onwennig, pas na een paar maanden zie je de volle winst.',
            'De baateigenaar (benefit owner) is degene in de lijn die verantwoordelijk is dat de baat binnenkomt. Meestal de sponsor, de opdrachtgever, of de manager van het proces, niet de consultant. Jij bent straks weg; de baat moet blijven. Leg per baat vast: wat het is, hoe je het meet, de nulmeting, het doel, wanneer je het verwacht en wie de eigenaar is. Eén regel per baat in een tabel is genoeg.',
          ],
          why: [
            'Zonder vertrekpunt kun je geen verschil aantonen, en een achteraf gereconstrueerd vertrekpunt leunt op mensen met belang erbij. Daarom leg je de meting vast voordat het project het proces verandert.',
            'Baten komen binnen als het projectteam al weg is. Iemand die blijft en het proces stuurt moet erop sturen, anders is niemand verantwoordelijk als de baat achterblijft.',
          ],
          simpler: [
            'Denk aan iemand die zijn energierekening wil verlagen. Wie de meterstand niet opschrijft voor hij begint, kan later alleen zeggen dat het zuiniger voelt. Pas met de stand van de startdag kun je laten zien wat de maatregel deed.',
            'Denk aan een aannemer die een dak legt en daarna vertrekt. De bewoner, niet de aannemer, merkt of het dak blijft lekken en gaat erachteraan. Zo hoort ook een baat bij iemand die blijft.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'claim',
          title: 'Een baat narekenen',
          teach: [
            'Wat vaak misgaat: alle aandacht gaat naar de oplevering, en niemand meet een halfjaar later of de baat er is. Of het project claimt een besparing die eigenlijk door hogere volumes komt. In DMAIC, de aanpak met vijf fases, meet je de baten in de laatste fase, Control, tegen de nulmeting uit de tweede, Measure, met dezelfde definitie. Een A3, het probleemoplosblad op één A3-vel, legt doel en check ook vooraf vast.',
            'Experts twisten of je baten in euro’s moet uitdrukken. Financiële mensen willen dat; anderen zeggen dat veiligheid of kwaliteit ook baten zijn, ook als het bedrag lastig is. Scherpe vraag aan de sponsor: “Aan welk getal zie jij over zes maanden dat dit project het waard was?”',
          ],
          why: [
            'Na de oplevering richt de aandacht zich op het volgende project, en niemand is aangewezen om te blijven meten. Een stijging door volume lijkt op een verbetering als je geen nulmeting en dezelfde definitie gebruikt.',
            'Wat niet in euro’s te vangen is, zoals veiligheid, valt dan buiten de afweging. Een vooraf genoemd getal dwingt de sponsor te zeggen wat die eigenlijk wil bereiken.',
          ],
          simpler: [
            'Denk aan een buurtfeest. Alle aandacht gaat naar de avond zelf. Of de buurt er later echt hechter van is geworden, vraagt niemand meer, en wat toevallig beter lijkt wordt aan het feest toegeschreven.',
            'Denk aan een kapper die alleen telt hoeveel klanten er door de stoel gaan. Of klanten tevreden zijn, is lastiger te tellen en verdwijnt dan uit beeld. Wie vooraf zegt aan welk getal hij succes herkent, kijkt eerlijker.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsbedrijf heeft je project een nieuwe instelprocedure voor de sealmachines opgeleverd.\n\nOutput: de procedure, een instelkaart per product en tien getrainde operators.\nUitkomst: elke omstelling volgt de kaart; de teamleider checkt het bij zijn ronde.\nBaat: minder afkeur. Nulmeting over drie maanden: 4,0% van 6.000.000 verpakkingen per jaar. Doel: 2,5%.\n\nReken de verwachte baat uit als het doel gehaald wordt: 4,0% − 2,5% = 1,5 procentpunt. 1,5% van 6.000.000 = 90.000 verpakkingen minder afkeur per jaar. Materiaal kost € 0,30 per stuk: 90.000 × € 0,30 = € 27.000 per jaar.\n\nBaateigenaar: de productiemanager. Meetmoment: na drie en na zes maanden, in het maandrapport.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het project is af, alles is opgeleverd. Wat er daarna gebeurt, is niet meer ons probleem.”',
      recall: [
        {
          q: 'Een lijn maakt 3.000.000 stuks per jaar. De afkeur daalt van 5% naar 3%, en elk afgekeurd stuk kost € 0,40 aan materiaal. Wat is de jaarlijkse baat in euro’s?',
          number: 24000,
          tolerance: 10,
          unit: '€',
          hint: 'Reken eerst uit hoeveel stuks afkeur er per jaar minder zijn.',
          why: '5% − 3% = 2 procentpunt; 2% van 3.000.000 = 60.000 stuks; 60.000 × € 0,40 = € 24.000 per jaar.',
        },
        {
          q: 'Een omstelproject levert een kar, een training en een nieuwe standaard op en haalt daarmee een besparing van € 30.000 per jaar. Welke van deze is de uitkomst, en geen output of baat?',
          options: [
            'De nieuwe omstelkar die het project voor lijn 2 heeft gebouwd en opgeleverd',
            'Een besparing van € 30.000 per jaar op afgekeurd materiaal volgens de controller',
            'De training die de operators vorige maand in het klaslokaal hebben gevolgd',
            'Dat de operators elke omstelling volgens de nieuwe standaard doen',
          ],
          answer: 'Dat de operators elke omstelling volgens de nieuwe standaard doen',
          why: 'Een uitkomst is ander gedrag. De kar en de training zijn output; de besparing is de baat.',
        },
        {
          q: 'Het project levert in maart op, maar de baat komt pas in de maanden daarna binnen. Wie hoort baateigenaar te zijn?',
          options: [
            'De consultant die het project heeft geleid en de cijfers het best kent',
            'De sponsor of manager in de lijn die het proces stuurt',
            'De controller, omdat die de cijfers van de baat bijhoudt en erover rapporteert',
            'De stuurgroep als geheel, zodat de baat breed gedragen wordt',
          ],
          answer: 'De sponsor of manager in de lijn die het proces stuurt',
          why: 'Baten komen vaak pas na het project; iemand die blijft moet erop sturen. De controller bewaakt het getal, maar stuurt het proces niet.',
        },
        {
          q: 'Het project is al bezig en iemand zegt: “de nulmeting kunnen we straks wel reconstrueren”. Waarom leg je hem liever nu vast?',
          options: [
            'Omdat de controller dat voor projecten van dit formaat verplicht heeft gesteld',
            'Omdat de stuurgroep het project anders niet goedkeurt',
            'Omdat je anders achteraf niet kunt laten zien wat het project opleverde',
            'Omdat de operators dan nog weten hoe het proces ervoor liep',
          ],
          answer: 'Omdat je anders achteraf niet kunt laten zien wat het project opleverde',
          why: 'Zonder vertrekpunt is elke claim een mening. Een achteraf gereconstrueerde nulmeting gebruikt het geheugen van mensen die er belang bij hebben.',
        },
      ],
      practice: [
        {
          q: 'Een project voor een nieuwe planning is klaar. Koppel elk voorbeeld aan de stap in de keten.',
          kind: 'match',
          pairs: [
            ['Een planbord en een training voor de planners', 'Output'],
            ['De planners werken elke dag volgens het bord', 'Uitkomst'],
            ['Twee procentpunt minder te late leveringen', 'Baat'],
          ],
          why: 'Wat het project oplevert is output, het andere werken is de uitkomst, en de meetbare verbetering die daaruit volgt is de baat.',
        },
        {
          q: 'Je wilt een baat laten blijven. Zet de stappen in de juiste volgorde.',
          kind: 'order',
          items: [
            'Leg de nulmeting vast met een vaste definitie',
            'Spreek meetmoment en baateigenaar af',
            'Meet na drie en na zes maanden tegen de nulmeting',
            'Laat de baateigenaar het verschil aan de sponsor melden',
          ],
          why: 'Eerst het vertrekpunt en de afspraken, daarna de meting, en pas dan het verschil. Zonder nulmeting of eigenaar valt er niets te vergelijken of te sturen.',
        },
      ],
      situation: {
        scene: 'Bij een levensmiddelenfabriek is je project bijna klaar: een nieuwe planning met vaste productiewielen. De sponsor, de operations director, wil in de stuurgroep zeggen dat het project “€ 200.000 per jaar” oplevert. Dat getal komt uit het oorspronkelijke voorstel; gemeten is er nog niks, en de nieuwe planning draait pas twee weken.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: '“Ik snap dat je het getal wilt noemen. Maar het komt uit het voorstel en we hebben het nog niet gemeten; als iemand doorvraagt, staat het project zwak. Mijn voorstel: noem wat er opgeleverd is, de uitkomst die we al zien, en dat we de baat na drie en zes maanden meten tegen de nulmeting. Wie wordt daar eigenaar van, jij of de planningsmanager?”',
        rubric: [
          'Is eerlijk dat het getal nog niet gemeten is',
          'Stelt voor output, uitkomst en baat apart te benoemen',
          'Spreekt meetmomenten en een baateigenaar af',
        ],
        pushback: {
          lines: [
            '“De stuurgroep wil een getal horen. Zonder getal lijkt het alsof het project niks oplevert.”',
            '“Het staat in het voorstel dat ze zelf hebben goedgekeurd. Iedereen weet waar het vandaan komt.”',
          ],
          model: '“Een getal kun je noemen, als verwachting: ‘we verwachten rond de € 200.000, de eerste meting is in maart’. Dan klopt het, en in maart kun je het bewijzen. Als we nu zeggen dat het al oplevert en de meting valt lager uit, kost dat jou geloofwaardigheid.”',
          rubric: ['Erkent de behoefte aan een getal', 'Maakt van de claim een verwachting met een meetdatum', 'Wijst op het risico voor de sponsor zelf'],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat het verschil is tussen output, uitkomst en baat, en waarom dat ertoe doet.',
      terms: [
        { term: 'Batenrealisatie', def: 'Het werk om te zorgen dat de beloofde verbetering na de oplevering echt binnenkomt.' },
        { term: 'Output', def: 'Wat een project oplevert: een standaard, een bord, een training.' },
        {
          term: 'Uitkomst',
          def: 'De verandering die de output mogelijk maakt: mensen werken echt op de nieuwe manier, en de prestatie verandert mee.',
        },
        { term: 'Baat', def: 'De meetbare verbetering die de organisatie haalt uit de uitkomst, bijvoorbeeld minder afkeur of euro’s per jaar.' },
        { term: 'Baateigenaar', def: 'De persoon in de lijn die verantwoordelijk is dat een baat binnenkomt; meestal de sponsor of procesmanager.' },
      ],
    },
    {
      id: 'pm.land.savings',
      gist: 'Een harde besparing staat in de winst-en-verliesrekening; vrijgespeelde uren blijven zacht tot je er meer mee verkoopt of kosten schrapt.',
      title: 'Harde en zachte besparingen',
      pre: [
        {
          q: 'Na een project om sneller om te stellen kan een pers 6 uur per week meer draaien, maar er is nu geen extra vraag. Wat is die winst financieel?',
          options: [
            'Een harde besparing, want de omsteltijd is echt korter geworden',
            'Een extra kostenpost, want het project heeft geld en uren gekost',
            'Een harde besparing, zodra de controller het getal heeft gezien',
            'Vrijgespeelde capaciteit, die pas geld wordt als je hem gebruikt',
          ],
          answer: 'Vrijgespeelde capaciteit, die pas geld wordt als je hem gebruikt',
          why: 'Uren die niemand nodig heeft, verlagen de kosten niet. Ze worden geld als je er meer mee verkoopt of kosten mee schrapt; de controller kijkt naar de kosten, niet naar de uren.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Hard en zacht besparen',
          teach: [
            'Een metaalbedrijf stopt met de zaterdagdienst. Dat geld gaat echt niet meer de deur uit. Controllers, de financiële mensen, maken hier een scherp onderscheid. Een harde besparing (hard savings) is geld dat echt niet meer uitgegeven wordt en zichtbaar is in de winst-en-verliesrekening (profit and loss account): minder materiaal weggegooid, minder overwerk betaald, een ingehuurde opslag opgezegd.',
            'Een zachte besparing (soft savings) is waardevol, maar niet direct te zien in de kosten. Er zijn twee vormen. Vermeden kosten (cost avoidance): geld dat je niet hoeft uit te geven, zoals een tweede machine die je niet hoeft te kopen omdat de eerste nu genoeg kan. Echt geld, maar het staat nergens als daling. Vrijgespeelde capaciteit (freed capacity): uren van mensen of machines die vrijkomen. Pas geld als je ze gebruikt.',
          ],
          why: [
            'Een boekhouding laat alleen zien wat er werkelijk uitgegeven wordt. Alleen wat in de kosten verdwijnt, staat dus als winst op papier.',
            'Je geeft geld niet uit dat je anders wel had uitgegeven, of er komt tijd vrij die nog niets oplevert. De kosten die er al waren dalen niet, dus de controller ziet er niets van.',
          ],
          simpler: [
            'Denk aan een gezin dat stopt met een abonnement. Er staat minder af op de bankrekening, en dat zie je. Dat is iets heel anders dan een kast vol spullen waar je weinig mee doet.',
            'Denk aan een huis met een lege logeerkamer. Je bespaart niets zolang je er niets mee doet. Pas als je de kamer verhuurt, komt er geld binnen. En een kamer die je niet hoeft aan te bouwen, houdt geld in je zak.',
          ],
          pictures: [
            {
              id: 'pm.land.savings.kinds',
              alt: 'Boomoverzicht van besparingen: een harde besparing, zichtbaar in de winst-en-verliesrekening, en een zachte besparing, met vermeden kosten en vrijgespeelde capaciteit.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'check',
          title: 'De controller rekent na',
          teach: [
            'Laat elke besparing narekenen door de controller, de financiële man of vrouw die de cijfers van het bedrijf bewaakt. Die vraagt twee dingen. Terugkerend of eenmalig? Minder voorraad maakt één keer geld vrij; alleen de lagere voorraadkosten komen elk jaar terug. En vanaf wanneer? Stopt de zaterdagdienst in april, dan bespaar je dit jaar negen maanden; op jaarbasis (run rate), het volle jaarbedrag vanaf dan, is het twaalf.',
            'Een besparing die de controller heeft goedgekeurd, overleeft de stuurgroep, het overleg van de opdrachtgevers; een uit je eigen spreadsheet wordt een discussie over aannames. Zo heeft het project een getal dat blijft staan.',
          ],
          why: [
            'Een besparing is pas echt als de boeken haar volgen. Wanneer het geld erin komt, en of het elk jaar terugkomt, bepaalt wat de besparing waard is.',
            'De controller kent de boeken en de aannames, en de stuurgroep gelooft wie dat getal al heeft gecontroleerd. Een getal dat de financiële kant heeft goedgekeurd, hoeft niet verdedigd te worden.',
          ],
          simpler: [
            'Denk aan een bruiloftsbudget waarbij de penningmeester elke post nakijkt. Een eenmalige korting tel je niet elk jaar mee. En een korting die pas halverwege het jaar ingaat, geldt dit jaar voor een deel. Zo krijg je een eerlijk getal.',
            'Denk aan een kassa-opname aan het eind van de dag. Wat de bedrijfsleider zelf noteert, kan iemand betwisten. Wat de kassier heeft geteld en getekend, blijft staan.',
          ],
          ask: ['r2'],
        },
        {
          id: 'people',
          title: 'Vrije mensen, geen ontslag',
          teach: [
            'Een Lean-principe hoort hier: verbeteren mag niet leiden tot ontslag van de mensen die verbeteren. Veel Lean-auteurs, onder wie James Womack en Daniel Jones in Lean Thinking (1996), raden aan dat vooraf te beloven. Wie zijn baan kwijtraakt door kaizen, stap voor stap verbeteren, doet daarna zelden meer mee. Vrijgespeelde mensen zet je dus in op groei, op vacatures die toch ontstaan, of in een verbeterteam. Het geld komt via groei of natuurlijk verloop, niet via ontslag.',
          ],
          why: [
            'Wie door verbeteren zijn baan verliest, ziet verbeteren als gevaar en houdt zijn ideeën voor zich. Zonder de mensen op de vloer stopt het verbeteren.',
          ],
          simpler: [
            'Denk aan een schoonmaakploeg die een slimmere werkwijze verzint, waardoor het gebouw sneller schoon is. Wordt een deel van de ploeg daarom ontslagen, dan komt er geen idee meer. Geef de mensen die tijd overhebben liever een nieuwe taak.',
          ],
          ask: ['r3'],
        },
        {
          id: 'claim',
          title: 'Geen uren maal tarief',
          teach: [
            'Wat vaak misgaat: een project telt vrijgespeelde uren maal een uurtarief op en noemt dat besparing. De controller ziet de kosten niet dalen, en het project verliest zijn geloofwaardigheid. Experts verschillen over zachte besparingen: sommigen tellen ze niet mee in het rendement van een project, anderen wel, apart vermeld. Wees open over welke soort je bedoelt. Scherpe vraag aan jezelf: “Welke kostenregel in het budget gaat hierdoor omlaag, en per wanneer?”',
          ],
          why: [
            'Een uurtarief rekent vrije tijd om in geld dat nog niet is verdiend. Zolang de kosten niet dalen, klopt het getal niet, en een getal dat niet klopt, kost je het vertrouwen in de rest.',
          ],
          simpler: [
            'Denk aan iemand die zegt dat hij door een snellere route naar zijn werk tijd overhoudt en dat dat geld waard is. Op zijn rekening staat niets meer. Pas als hij in die tijd extra klussen doet, verandert er iets.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een metaalbedrijf heeft een SMED-project, snel omstellen, de omsteltijd van de grote pers gehalveerd. Het project wil “€ 150.000 besparing” rapporteren. Je zet het met de controller uit elkaar.\n\nHard: de zaterdagdienst om achterstand in te halen is niet meer nodig. Vier operators × 8 uur × € 45 per uur = € 1.440 per zaterdag. Dat waren 40 zaterdagen per jaar: 40 × € 1.440 = € 57.600.\nVermeden kosten: de geplande tweede pers van € 400.000 is niet meer nodig. Echt geld, maar apart vermeld.\nVrijgespeelde capaciteit: nog 5 uur per week over op de pers. Geen geld tot verkoop er orders voor binnenhaalt.\n\nIn de stuurgroep: € 57.600 hard per jaar, een vermeden investering, en capaciteit voor groei.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Die vrijgekomen uren tellen we toch gewoon als besparing? Dat doet iedereen.”',
      recall: [
        {
          q: 'Een verbetering in het magazijn zorgt dat een tweede vorkheftruck niet gekocht hoeft te worden. Wat voor besparing is dat?',
          options: [
            'Een harde besparing in de winst-en-verliesrekening van dit jaar',
            'Vrijgespeelde capaciteit van het personeel in het magazijn',
            'Vermeden kosten: echt geld, maar geen daling van bestaande kosten',
            'Geen besparing, want de heftruck was nog niet gekocht en kostte dus nog niets',
          ],
          answer: 'Vermeden kosten: echt geld, maar geen daling van bestaande kosten',
          why: 'Je geeft geld niet uit dat je anders wel had uitgegeven; de huidige kosten dalen niet. Daarom is het geen harde besparing, maar het is wel echt geld.',
        },
        {
          q: 'Door een verbetering is de zaterdagdienst niet meer nodig. Die dienst had 3 operators die elk 6 uur werkten, tegen € 40 per uur, op 25 zaterdagen per jaar. Wat is de harde besparing per jaar?',
          number: 18000,
          tolerance: 10,
          unit: '€',
          hint: 'Reken eerst de kosten van één zaterdag uit.',
          why: '3 × 6 × € 40 = € 720 per zaterdag; 25 × € 720 = € 18.000 per jaar.',
        },
        {
          q: 'Het project wil € 150.000 besparing rapporteren aan de stuurgroep. Waarom laat je dat eerst narekenen door de controller?',
          options: [
            'Zodat het getal geloofwaardig is als iemand in de stuurgroep doorvraagt',
            'Omdat de controller bepaalt welke projecten volgend jaar budget krijgen',
            'Zodat het volle jaarbedrag al vanaf de eerste maand gerapporteerd kan worden',
            'Zodat de controller de besparing in zijn eigen budget kan opnemen',
          ],
          answer: 'Zodat het getal geloofwaardig is als iemand in de stuurgroep doorvraagt',
          why: 'Een getal dat de financiële kant heeft goedgekeurd overleeft kritische vragen; een getal uit je eigen spreadsheet wordt een discussie over aannames.',
        },
        {
          q: 'Een kaizen maakt twee operators vrij en de controller wil de besparing hard maken. Wat past bij Lean?',
          options: [
            'Ze ontslaan, want dan is de besparing meteen hard',
            'Ze inzetten op groei, open vacatures of een verbeterteam',
            'Ze op hun plek laten, zodat de lijn een reserve aan operators heeft',
            'Ze als operators bij een uitzendbureau onderbrengen tot er weer werk is',
          ],
          answer: 'Ze inzetten op groei, open vacatures of een verbeterteam',
          why: 'Wie door verbeteren zijn baan verliest, stopt met verbeteren. Het geld komt dan via groei of natuurlijk verloop, niet via ontslag.',
        },
      ],
      practice: [
        {
          q: 'Je legt de soorten besparing uit aan een projectleider. Koppel elke omschrijving aan het begrip.',
          kind: 'match',
          pairs: [
            ['Minder overwerk dat je betaalt, zichtbaar in de winst-en-verliesrekening', 'Harde besparing'],
            ['Een machine die je niet hoeft te kopen', 'Vermeden kosten'],
            ['Uren op een machine die vrijkomen maar nog niets opleveren', 'Vrijgespeelde capaciteit'],
          ],
          why: 'Wat uit de kosten verdwijnt is hard, wat je niet hoeft uit te geven zijn vermeden kosten en wat vrijkomt maar niet gebruikt wordt is vrijgespeelde capaciteit.',
        },
        {
          q: 'Een project vermindert afkeur en overwerk, zegt een huurmagazijn op en geeft een uur per dag machinetijd vrij. Welke posten zijn harde besparingen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Minder materiaal weggegooid door minder afkeur',
            'Een uur per dag extra machinetijd',
            'Minder betaald overwerk',
            'De tweede pers die niet meer gekocht hoeft te worden',
            'De opgezegde huur van het extra magazijn',
          ],
          answers: ['Minder materiaal weggegooid door minder afkeur', 'Minder betaald overwerk', 'De opgezegde huur van het extra magazijn'],
          why: 'Minder materiaal, minder overwerk en een opgezegde huur dalen echt in de kosten. Vrijgekomen machinetijd en een pers die je niet hoeft te kopen zijn zachte besparingen.',
        },
      ],
      situation: {
        scene: 'Bij een kabelfabrikant heeft je team de doorlooptijd (lead time) van orders gehalveerd. De projectleider van de klant wil in het eindrapport zetten: “12 FTE vrijgespeeld, waarde € 720.000 per jaar.” FTE staat voor voltijdbanen (full-time equivalents). Er is niemand vertrokken, en de controller weet nog van niks.',
        ask: 'Wat zeg je tegen de projectleider?',
        model: '“Het is een mooie prestatie, en die capaciteit is echt. Maar als we het € 720.000 besparing noemen, vraagt de controller welke kosten dan gedaald zijn, en dat is nul. Laten we het splitsen: wat is hard, zoals minder overwerk of uitzendkrachten; wat is vrijgespeelde capaciteit voor groei. En laten we het samen met de controller narekenen voordat het in het rapport staat.”',
        rubric: [
          'Erkent de prestatie en de echte capaciteit',
          'Legt uit waarom vrijgespeelde uren geen harde besparing zijn',
          'Stelt voor te splitsen en met de controller na te rekenen',
        ],
        pushback: {
          lines: [
            '“Als we alleen het harde deel noemen, lijkt het project klein. De directie moet zien wat het waard is.”',
            '“Andere projecten rekenen ook zo. Waarom wij dan niet?”',
          ],
          model: '“De directie moet zien wat het waard is, daar ben ik het mee eens. Daarom wil ik het niet laten sneuvelen op de eerste vraag van de controller. We noemen het harde bedrag, en apart de capaciteit voor groei met wat die zou opleveren als verkoop hem vult. Dat is groot én het klopt.”',
          rubric: [
            'Deelt het doel om de waarde te laten zien',
            'Wijst op het risico van een getal dat niet klopt',
            'Stelt een eerlijke presentatie voor die de waarde toch laat zien',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit waarom vrijgespeelde uren nog geen besparing zijn, en wanneer ze dat wel worden.',
      terms: [
        { term: 'Harde besparing', def: 'Geld dat echt niet meer uitgegeven wordt en zichtbaar is in de winst-en-verliesrekening.' },
        {
          term: 'Zachte besparing',
          def: 'Een waardevolle verbetering die niet direct zichtbaar is in de kosten, zoals vermeden kosten of vrije capaciteit.',
        },
        { term: 'Vermeden kosten', def: 'Geld dat je niet hoeft uit te geven, zoals een investering die niet meer nodig is.' },
        { term: 'Vrijgespeelde capaciteit', def: 'Uren van mensen of machines die vrijkomen; pas geld als je ze gebruikt.' },
        { term: 'Controller', def: 'De financiële functie die de cijfers van het bedrijf bewaakt en besparingen narekent.' },
        { term: 'Jaarbasis', def: 'Het volle jaarbedrag van een besparing vanaf het moment dat ze ingaat, in plaats van wat ze dit jaar oplevert.' },
      ],
    },
    {
      id: 'pm.land.hansei',
      gist: 'Hansei is eerlijk kijken naar wat je zelf beter kon, ook na succes; een leerpunt telt pas als het iets blijvends verandert.',
      title: 'Reflecteren: hansei en de after-action review',
      pre: [
        {
          q: 'Het project haalde bijna zijn doel en de klant is tevreden. De sponsor wil de afsluiting zonder terugblik doen. Wat hoort er volgens hansei toch bij?',
          options: [
            'Niets meer, want reflecteren is voor projecten die mislukt zijn',
            'Eerlijk kijken wat beter had gekund, ook al ging het goed',
            'Een feestje met het team om het resultaat te vieren en iedereen te bedanken',
            'Een tevredenheidsonderzoek bij de klant om het succes te bewijzen',
          ],
          answer: 'Eerlijk kijken wat beter had gekund, ook al ging het goed',
          why: 'Hansei is reflectie op je eigen tekortkomingen, juist ook na een succes. Een feest of tevredenheidsonderzoek viert of bewijst, maar leert niets.',
        },
      ],
      parts: [
        {
          id: 'aar',
          title: 'Vier vragen na afloop',
          teach: [
            'Een project haalt bijna zijn doel en de klant is tevreden. Toch kijken naar wat beter kon: dat is hansei, Japans voor reflectie. Het is eerlijk kijken naar wat je zelf beter had kunnen doen, ook als het goed ging. In The Toyota Way (2004) beschrijft Jeffrey Liker het als een kern van een lerende organisatie, naast kaizen. Bij Toyota wordt vaak gezegd dat “geen problemen” zelf een probleem is.',
            'Een praktische vorm is de after-action review, ontwikkeld door het Amerikaanse leger. Vier vragen, per handleiding net iets anders verwoord: Wat moest er gebeuren? Wat gebeurde er echt? Waarom was er verschil? Wat houden we vast en wat doen we anders? Een vuistregel uit handleidingen op basis van de legerpraktijk, geen vaste norm: besteed het grootste deel van de tijd aan de laatste vraag, vaak 50%. De eerste twee vragen krijgen samen 25%, de derde ook 25%.',
          ],
          why: [
            'Wie na een succes niets onderzoekt, leert niet waarom het goed ging, en ziet de kleine problemen niet die er toch waren. Daarom hoort reflectie ook bij een goed resultaat.',
            'Het verschil tussen plan en werkelijkheid laat zien waar je iets kunt leren, maar pas de laatste vraag verandert iets. Daarom krijgt die de meeste tijd.',
          ],
          simpler: [
            'Denk aan een roeiploeg die een race wint, maar na afloop toch de tijden terugkijkt. Ook in een gewonnen race gingen er dingen mis die de tegenstander nog kan gebruiken. Wie niet kijkt, merkt het niet.',
            'Denk aan een kapitein die na een overtocht het logboek doorloopt. Wat was de route, wat is er echt gevaren, waarom klopt dat niet, en wat doen we de volgende reis anders? Het meeste tijd gaat naar dat laatste.',
          ],
          pictures: [{ id: 'pm.land.hansei.review', alt: 'De vier vragen van een after-action review in volgorde.' }],
          ask: ['r0', 'c0'],
        },
        {
          id: 'a3',
          title: 'Reflectie in het A3',
          teach: [
            'In Lean leg je het verhaal vaak vast in een A3-rapport (A3 report): het probleem, de oorzaak, de maatregelen en het resultaat op één A3-vel. De laatste vakken, de check en de follow-up, zijn de plek voor reflectie: wat werkte, wat niet, en wat betekent dat voor de volgende keer. Zo wordt reflectie geen los praatje, maar het laatste deel van PDCA (plan, do, check, act): de A van Act.',
          ],
          why: [
            'Reflectie hoort bij Check en Act: kijken wat het plan opleverde en wat je daarmee verandert. Staat ze op een apart blad, dan raakt ze los van het verhaal en wordt ze niet meer gelezen.',
          ],
          simpler: [
            'Denk aan een reisgids waarin je onderaan elke pagina schrijft wat je de volgende keer anders zou doen. Zo staat het er als je weer op reis gaat. Op een los briefje raak je het kwijt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'line',
          title: 'Reflecteren op de vloer',
          teach: [
            'Hansei blijft alleen hangen als de lijn het zelf doet. Het leger houdt korte reviews direct na elke oefening, met de mensen die erbij waren. Doe dat ook op de vloer: een kwartier bij het bord na een omstelproef, een lijnstop of de eerste week van een nieuwe standaard, geleid door de teamleider.',
          ],
          why: [
            'Direct na een gebeurtenis is het geheugen vers en weten de mensen die erbij waren wat er echt gebeurde. Een kort overleg op de vloer maakt van terugkijken een gewoonte van de lijn.',
          ],
          simpler: [
            'Denk aan een fotograaf die direct na de opnames de foto’s bekijkt met zijn assistent. Alles is nog vers. Wacht hij tot de opnames lang achter hem liggen, dan weet niemand meer waarom dat ene beeld mislukte.',
          ],
          ask: ['r3'],
        },
        {
          id: 'point',
          title: 'Een leerpunt dat blijft',
          teach: [
            'Een leerpunt (learning point) telt pas als het iets verandert dat blijft: de standaard, de checklist, het trainingsrooster. En met een eigenaar. Wat vaak misgaat: de evaluatie wordt een rondje complimenten, of een lijst van twintig leerpunten die niemand meer leest. Of alleen het projectteam reflecteert, zonder de lijn, die het verschil het best kent.',
            'Experts twisten of je een succes net zo grondig moet bespreken als een mislukking. Wie hansei serieus neemt, zegt ja. Scherpe vraag aan het team: “Als we dit project morgen opnieuw deden, wat zouden we als eerste anders doen?”',
          ],
          why: [
            'Een voornemen zonder eigenaar of plek in de standaard verdwijnt zodra het druk wordt. Alleen wat in de werkwijze zelf verandert, blijft na de volgende drukte staan.',
            'Wie alleen mislukkingen bespreekt, leert pas na schade, en een succes bevat even veel te leren. Zo’n vraag naar wat je zelf anders zou doen, maakt het onderwerp veilig.',
          ],
          simpler: [
            'Denk aan goede voornemens op een oudejaarsavond. Zonder plek in je agenda en iemand die je erop aanspreekt, zijn ze snel weer vergeten. Een afspraak met een datum blijft staan.',
            'Denk aan een vergadering waarin de chef als eerste vertelt wat hij zelf anders had willen doen. Daarna durft de rest ook eerlijk te zijn. Mogen alleen de anderen vertellen wat er misging, dan zwijgt iedereen.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder sluit je het project met de gereedheidscheck (readiness check) in regio Noord af: een checklist waarmee planners vooraf nagaan of een klus echt kan doorgaan. Doel: het aandeel afgezegde klussen van 20% naar 8%. Resultaat: 10%. De klant is tevreden. Twee dingen liepen anders dan gepland: de werkvoorbereiders gingen pas mee nadat ze de checklist zelf mochten herzien, wat zes weken kostte; en in de zomer zakte het tijdelijk terug omdat de vervangende planners niet getraind waren.\n\nJe organiseert een after-action review van een uur met de teamleider planning, twee werkvoorbereiders en de sponsor.',
            ask: 'Loop de vier vragen door: wat zou je per vraag verwachten te horen, en welke leerpunten neem je mee?',
            reveal: 'Wat moest er gebeuren: 8% afgezegde klussen, met de check in week 6 in gebruik. Wat gebeurde er echt: 10%, en de check zat pas in week 12 goed in het werk. Waarom: de werkvoorbereiders werden te laat betrokken, en vervangers zaten niet in het trainingsplan.\n\nWat anders, de helft van het uur: bij een volgend project ontwerpen de mensen die het werk doen de checklist vanaf week 1 mee; en vervangers en vakantiekrachten staan standaard in het trainingsrooster. Elk leerpunt krijgt een eigenaar: de eerste jij, de tweede de teamleider planning. En je begint zelf: “Ik had de werkvoorbereiders eerder moeten opzoeken.”',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben het doel bijna gehaald, iedereen is blij. Waarom zouden we nog evalueren?”',
      recall: [
        {
          q: 'In een after-action review zegt iemand: “Het kwam doordat de vervangers niet getraind waren.” Bij welke vraag van de review hoort die opmerking?',
          options: ['Wat moest er gebeuren?', 'Wat gebeurde er echt?', 'Wat houden we vast en wat doen we anders?', 'Waarom was er verschil?'],
          answer: 'Waarom was er verschil?',
          why: 'Eerst het plan, dan de werkelijkheid, dan het waarom van het verschil, en tot slot wat je anders doet. De opmerking verklaart een verschil; de verbetering ervan hoort bij de vierde vraag.',
        },
        {
          q: 'Na een project levert de review vier voorstellen op. Welk leerpunt is het bruikbaarst?',
          options: [
            '“Het meetblad komt als eerste regel in de omstelchecklist; eigenaar: de teamleider”',
            '“De communicatie met de werkvloer moet de volgende keer echt beter”',
            '“We moeten de mensen eerder bij de verandering betrekken”',
            '“Iedereen moet zich meer eigenaar voelen van het resultaat”',
          ],
          answer: '“Het meetblad komt als eerste regel in de omstelchecklist; eigenaar: de teamleider”',
          why: 'Concreet, uitvoerbaar en met een eigenaar. De andere drie zijn waar, maar te vaag om iets aan de standaard, de checklist of het rooster te veranderen.',
        },
        {
          q: 'Je schrijft het A3-rapport van het project en bent bij de reflectie op wat werkte en wat niet. In welke vakken zet je die?',
          options: [
            'Bovenaan, bij de beschrijving van het probleem en het doel',
            'In het midden, bij de analyse van de oorzaak en de waaroms',
            'In de vakken voor de check en de follow-up, aan het eind',
            'Op een apart blad dat bij het A3 hoort maar er niet op staat',
          ],
          answer: 'In de vakken voor de check en de follow-up, aan het eind',
          why: 'Reflectie hoort bij Check en Act van PDCA: wat werkte, wat niet, en wat het betekent voor de volgende keer. Op een apart blad raakt ze los van het verhaal.',
        },
        {
          q: 'Na een lijnstop van twee uur wil de teamleider een after-action review houden. Wanneer en met wie haalt het team er het meeste uit?',
          options: [
            'Eens per jaar, in één grote review met de afdelingen samen',
            'Direct na de lijnstop, met de mensen die erbij waren',
            'Aan het eind van het project, geleid door de consultant',
            'Zodra het maandrapport na de lijnstop een rood KPI-cijfer laat zien',
          ],
          answer: 'Direct na de lijnstop, met de mensen die erbij waren',
          why: 'Het geheugen is nog vers en wie erbij was weet wat er echt gebeurde. Korte reviews na een gebeurtenis maken reflectie een gewoonte van de lijn.',
        },
      ],
      practice: [
        {
          q: 'Je leidt een after-action review na een mislukte proef. Koppel elke opmerking aan de vraag waar die bij hoort.',
          kind: 'match',
          pairs: [
            ['We wilden de omstelling in 30 minuten doen', 'Wat moest er gebeuren?'],
            ['Het duurde 70 minuten', 'Wat gebeurde er echt?'],
            ['De kar stond niet klaar, dus we zochten materiaal', 'Waarom was er verschil?'],
            ['Voortaan staat de kar in de checklist', 'Wat houden we vast en wat doen we anders?'],
          ],
          why: 'De vier vragen lopen van plan naar werkelijkheid, naar de reden van het verschil en tot slot naar wat je verandert.',
        },
        {
          q: 'Na een lijnstop wil de teamleider leren. Zet de stappen van een korte review in de juiste volgorde.',
          kind: 'order',
          items: [
            'Bij het bord verzamelen met de mensen die erbij waren',
            'Vergelijken wat er moest gebeuren met wat er echt gebeurde',
            'Samen zoeken waarom er verschil was',
            'Een leerpunt met eigenaar in de standaard zetten',
          ],
          why: 'Eerst de mensen die erbij waren, dan het verschil tussen plan en werkelijkheid, daarna de oorzaak en pas dan de verbetering die in de standaard komt.',
        },
      ],
      situation: {
        scene: 'Bij een levensmiddelenfabriek heb je twee maanden geleden de nieuwe omstelstandaard overgedragen. Gisteren probeerde teamleider Sandra op lijn 3 een nieuwe schoonmaakvolgorde die 10 minuten moest schelen; de omstelling duurde 40 minuten langer. De productiemanager zegt: “Werkt niet. Terug naar de oude manier en door.”',
        ask: 'Hoe gebruik je hansei hier?',
        model: '“Voordat we het schrappen: laten we een kwartier bij de lijn gaan staan met Sandra en de twee operators die het deden. Wat moest er gebeuren, wat gebeurde er, waarom het verschil, wat proberen we hierna. Een mislukte proef is goedkoop als we ervan leren. Sandra leidt het, niet ik. Ik heb de proef mee voorbereid, dus ik begin met wat ik over het hoofd zag.”',
        rubric: [
          'Ziet de mislukte proef als iets om van te leren, niet om weg te stoppen',
          'Stelt een korte after-action review bij de lijn voor met de mensen die erbij waren',
          'Laat de teamleider het leiden en neemt zijn eigen deel',
        ],
        pushback: {
          lines: [
            '“We hebben geen tijd om elke mislukking te bespreken. De lijn moet draaien.”',
            '“Sandra had gewoon niet zonder te vragen moeten experimenteren.”',
          ],
          model: '“Een kwartier bij het bord, terwijl de lijn draait. Ik wil niet weten wie de schuld heeft, maar waarom het langer duurde; misschien stond één stap in de verkeerde volgorde. Slaan we dit over, dan stopt Sandra met dingen proberen, en sneuvelt het volgende idee ook. Wat eruit komt, gaat in de volgende proef of in de standaard.”',
          rubric: ['Erkent de tijdsdruk', 'Stuurt weg van schuld, naar de oorzaak', 'Koppelt de review aan levend verbeteren en aan de standaard'],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom een mislukte proef een korte after-action review verdient, en hoe je die in een kwartier doet.',
      terms: [
        { term: 'Hansei', def: 'Japans voor reflectie: eerlijk kijken naar wat je zelf beter had kunnen doen, ook na een succes.' },
        {
          term: 'After-action review',
          def: 'Een korte evaluatie met vier vragen: wat moest er gebeuren, wat gebeurde er, waarom het verschil, wat doen we anders.',
        },
        { term: 'A3-rapport', def: 'Een probleemoplosverhaal op één A3-vel: probleem, oorzaak, maatregelen, resultaat en follow-up.' },
        { term: 'Leerpunt', def: 'Een concrete afspraak over wat je de volgende keer anders doet, met een eigenaar.' },
      ],
    },
    {
      id: 'pm.land.yokoten',
      gist: 'Yokoten verspreidt verbeteringen zijwaarts tussen collega\'s, maar kopieer niet blind: leg het waarom uit zodat elke lijn de oplossing kan aanpassen.',
      title: 'Yokoten: uitrollen naar andere lijnen',
      pre: [
        {
          q: 'De nieuwe omstelaanpak werkt op lijn 1. De directeur wil dat de andere vier lijnen het volgende maand precies zo doen. Wat is het grootste risico?',
          options: [
            'Dat de uitrol meer tijd en geld kost dan er gepland was',
            'Dat lijn 1 zijn voorsprong kwijtraakt en de mensen daar hun motivatie verliezen',
            'Dat de oplossing gekopieerd wordt zonder het denken en de lokale verschillen',
            'Dat het management de resultaten van lijn 1 niet meer apart kan meten',
          ],
          answer: 'Dat de oplossing gekopieerd wordt zonder het denken en de lokale verschillen',
          why: 'Wat op de ene lijn werkt, past zelden een-op-een op een andere. Kopiëren zonder begrip valt om bij het eerste verschil.',
        },
      ],
      parts: [
        {
          id: 'copy',
          title: 'Kopiëren en verbeteren',
          teach: [
            'Lijn 1 heeft een omstelmethode die werkt. Hoe krijg je die bij lijn 2, 3 en 4? Yokoten is een Japans woord dat het Lean Enterprise Institute omschrijft als het horizontaal verspreiden van ideeën en verbeteringen binnen een bedrijf. Horizontaal betekent: van lijn naar lijn en van vestiging naar vestiging, tussen collega’s, niet alleen van boven naar beneden. Bij Toyota betekent het vooral dat teams bij elkaar gaan kijken.',
            'Lean-schrijvers benadrukken: kopiëren en verbeteren (copy and improve), niet knippen en plakken. De andere lijn neemt het denken over, zoals waarom de omstelling in stappen is gesplitst, en past de oplossing aan op zijn eigen machines, producten en mensen. Daarom werkt een uitrol per e-mail met een PowerPoint en een sjabloon zelden. Mensen moeten het zien, begrijpen waarom het werkt, en het zelf aanpassen.',
          ],
          why: [
            'Een idee dat alleen van boven komt, mist wat collega’s van elkaar kunnen leren. Wie met eigen ogen ziet hoe een ander het opgelost heeft, begrijpt het beter.',
            'Elke lijn heeft andere machines, producten en mensen. Wie alleen de uitvoering kopieert, mist wat bij de eigen lijn niet past, en wie het denken begrijpt kan het aanpassen.',
          ],
          simpler: [
            'Denk aan een schilder die een techniek leert van een collega in een andere stad. Hij gaat kijken hoe die de verf aanbrengt, in plaats van een beschrijving te lezen. Thuis past hij het aan zijn eigen muren aan.',
            'Denk aan een vriend die je laat zien hoe hij zijn planten water geeft. Je neemt niet alleen het gieten over, maar ook waarom hij de cactus zo weinig geeft. Dan kun je het met jouw eigen planten laten werken.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'model',
          title: 'Eerst een stabiele modellijn',
          teach: [
            'Een sterke aanpak is de modellijn (model line): één lijn waar de nieuwe manier volledig en stabiel draait, als voorbeeld en leerplek. Teamleiders van andere lijnen lopen daar een paar dagen mee, en de teamleider van de modellijn helpt bij de eerste stappen op hun lijn. Pas uitrollen als de modellijn stabiel is: een paar maanden goede resultaten, zonder dat de consultant nog bijspringt. Anders verspreid je een half werkend proces.',
          ],
          why: [
            'Wat nog afhangt van de consultant, valt om zodra die weg is. Een paar goede weken zeggen weinig, dus kijk je of het maanden standhoudt zonder hulp.',
          ],
          simpler: [
            'Denk aan een proefrestaurant waar de nieuwe keuken eerst een tijd draait. Pas als het zonder de kok die het bedacht stabiel loopt, kun je hem in de andere zaken laten zien. Een keuken die steunt op één man werkt nergens anders.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ready',
          title: 'Klaar voor de uitrol?',
          teach: [
            'Check per lijn de uitrolgereedheid (roll-out readiness): is er een lokale eigenaar, is er een nulmeting, zijn de verschillen met de modellijn bekend, en is er tijd vrijgemaakt voor training? Mist een van die vier, dan wacht je liever een maand. Plan de uitrol in golven, één of twee lijnen tegelijk. Wat de eerste golf leert, maakt de volgende sneller.',
            'Wat vaak misgaat: de directie wil snelheid en rolt alles tegelijk uit, met een projectteam dat het overal voordoet. Na een halfjaar draait het alleen nog op de modellijn. Experts twisten over het tempo. Sommigen zeggen dat snel uitrollen momentum geeft; anderen dat yokoten langzaam lijkt maar beter blijft hangen omdat elke lijn het zelf leert. Scherpe vraag aan elke nieuwe lijn: “Wat doen jullie anders dan de modellijn, en waarom?”',
          ],
          why: [
            'Zonder lokale eigenaar, nulmeting en tijd weet niemand of het op de nieuwe lijn werkt of wie erop stuurt. Elke golf leert wat de volgende moet weten, dus gaat de volgende sneller.',
            'Een projectteam dat overal aanwezig is, kan niet overal blijven, en daarna valt de lijn terug. Alleen wat een lijn zelf geleerd heeft, blijft zonder de uitrol staan.',
          ],
          simpler: [
            'Denk aan een glasvezelaanleg door meerdere wijken. Is er in een wijk niemand die weet waar de kabels moeten komen, dan blijven de sleuven open staan. Beter wijk voor wijk en leren wat er fout ging.',
            'Denk aan een gids die tegelijk met alle groepen door het museum wil lopen. Is hij weg, dan weet geen groep de weg. Laat je elke groep zelf de route ontdekken, dan onthouden ze die langer.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder werkt de gereedheidscheck sinds vijf maanden goed in regio Noord: een checklist waarmee planners vooraf nagaan of een klus echt kan doorgaan. Het aandeel afgezegde klussen ging van 20% naar 10% en blijft stabiel, zonder jou. De directeur wil hem “volgende maand in alle vier de andere regio’s”. In Zuid zit al een teamleider die de check wil; in Oost en West weet nog niemand ervan; regio Midden heeft net een nieuw planningssysteem en loopt achter met zijn werk.',
            ask: 'Hoe zou jij de uitrol opzetten, en wat zeg je tegen de directeur?',
            reveal: 'Noord is de modellijn: stabiel en zonder consultant. Check de gereedheid per regio. Zuid is klaar: lokale eigenaar, en de nulmeting kan deze maand. Oost en West: eerst een eigenaar en een nulmeting. Midden: wachten tot het nieuwe systeem stabiel is.\n\nGolf 1: Zuid. Hun teamleider en twee werkvoorbereiders lopen drie dagen mee in Noord en passen de checklist aan op hun eigen klussen. Golf 2: Oost en West, met Noord én Zuid als voorbeeld. Golf 3: Midden. Tegen de directeur: “Over twee maanden draait Zuid en starten er twee. Zo blijft het hangen, in plaats van overal half.”',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het werkt in Noord. Stuur die checklist gewoon naar de andere regio’s, dan zijn we klaar.”',
      recall: [
        {
          q: 'Regio Zuid wil de gereedheidscheck van Noord overnemen. De planner zegt: “Dan sturen we gewoon hun sheet.” Wat bedoelen Lean-mensen met “kopiëren en verbeteren”?',
          options: [
            'De checklist van Noord exact overnemen, zodat de regio’s dezelfde werkwijze hebben',
            'Het denken erachter overnemen en de checklist aanpassen aan de eigen klussen',
            'De checklist eerst op de modellijn verbeteren en pas daarna naar Zuid sturen',
            'Noord als norm nemen en Zuid erop afrekenen als de cijfers achterblijven',
          ],
          answer: 'Het denken erachter overnemen en de checklist aanpassen aan de eigen klussen',
          why: 'Elke lijn is anders; wie het waarom begrijpt, kan de oplossing goed aanpassen. De modellijn eerst verbeteren is verstandig, maar is niet wat “kopiëren en verbeteren” bedoelt.',
        },
        {
          q: 'De directeur wil volgend kwartaal vanaf lijn 1 uitrollen, die sinds twee weken groene cijfers heeft. Wanneer is lijn 1 klaar als modellijn?',
          options: [
            'Zodra de eerste goede weken voorbij zijn en de cijfers groen blijven',
            'Als de directie de resultaten in een presentatie heeft gezien',
            'Als het standaardwerk is opgeschreven en door de teamleiders getekend',
            'Als het maanden stabiel draait zonder dat de consultant bijspringt',
          ],
          answer: 'Als het maanden stabiel draait zonder dat de consultant bijspringt',
          why: 'Een half werkend proces verspreiden levert overal een half werkend proces op. Twee goede weken met jou erbij zeggen niets over wat blijft.',
        },
        {
          kind: 'best',
          q: 'Regio Oost wil meedoen met de gereedheidscheck, maar heeft geen lokale eigenaar. Wat is de beste aanpak?',
          options: [
            'Eerst een eigenaar regelen; tot die er is, wacht de uitrol daar',
            'Toch starten; de eigenaar komt vanzelf als het werkt',
            'De teamleider van de modellijn tijdelijk eigenaar maken',
            'Het projectteam het daar laten draaien tot er iemand is',
          ],
          answer: 'Eerst een eigenaar regelen; tot die er is, wacht de uitrol daar',
          close: 'De teamleider van de modellijn tijdelijk eigenaar maken',
          why: 'Zonder lokale eigenaar valt het om zodra het projectteam weggaat. De teamleider van de modellijn (tweede keus) wint als dat expliciet tijdelijk is, met een einddatum en een benoemde lokale opvolger; anders blijft hij een leenman.',
        },
        {
          q: 'De directeur stelt voor een centrale afdeling te vragen de verbeteringen te verzamelen. Wat is volgens het Lean Enterprise Institute de kern van yokoten?',
          options: [
            'Een centrale afdeling die verbeteringen goedkeurt en voorschrijft',
            'Een jaarlijkse wedstrijd waarin lijnen hun beste verbetering presenteren',
            'Een database waarin de verbeterprojecten van het bedrijf worden opgeslagen',
            'Verbeteringen horizontaal verspreiden, tussen lijnen en vestigingen',
          ],
          answer: 'Verbeteringen horizontaal verspreiden, tussen lijnen en vestigingen',
          why: 'Yokoten gaat zijwaarts, tussen collega’s, niet via een centrale voorschrijver. Een database of wedstrijd kan helpen, maar leert niemand hoe een ander het deed.',
        },
      ],
      practice: [
        {
          q: 'Je legt yokoten uit aan een directeur. Koppel elke omschrijving aan het begrip.',
          kind: 'match',
          pairs: [
            ['Het denken achter een oplossing overnemen en hem aanpassen aan je eigen lijn', 'Kopiëren en verbeteren'],
            ['Een lijn waar de nieuwe manier stabiel draait, als voorbeeld', 'Modellijn'],
            ['Een lokale eigenaar, een nulmeting en tijd voor training', 'Uitrolgereedheid'],
          ],
          why: 'Kopiëren en verbeteren draait om het denken, de modellijn is het stabiele voorbeeld en de uitrolgereedheid zegt of een lijn klaar is om mee te doen.',
        },
        {
          q: 'De check werkt stabiel op lijn 1. Zet de stappen om hem naar een volgende lijn te brengen in de juiste volgorde.',
          kind: 'order',
          items: [
            'Check of de nieuwe lijn klaar is: eigenaar, nulmeting, bekende verschillen en tijd',
            'Laat de teamleider een paar dagen op de modellijn meelopen',
            'Laat de lijn de oplossing aanpassen aan eigen machines en producten',
            'Leer van deze golf en plan de volgende',
          ],
          why: 'Eerst de gereedheid, dan het zelf zien op de modellijn, dan het aanpassen aan de eigen lijn, en pas daarna de volgende golf.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsbedrijf met drie vestigingen heeft je project de stopregistratie en de dagstart op één vestiging goed laten landen. De operations director vraagt je de andere twee vestigingen “in zes weken” te doen, met hetzelfde projectteam.',
        ask: 'Wat stel je voor?',
        model: '“Ik wil het graag verspreiden, en het werkt hier stabiel. Maar als ons team het in zes weken overal voordoet, draait het straks alleen hier. Mijn voorstel: per vestiging eerst een eigenaar en een nulmeting, dan lopen hun teamleiders drie dagen mee bij ons, en de teamleiders van hier helpen bij de start. Eén vestiging tegelijk; de tweede gaat sneller dan de eerste.”',
        rubric: [
          'Steunt het doel van verspreiden',
          'Legt uit waarom het projectteam het niet overal moet voordoen',
          'Stelt een uitrol in golven voor met eigenaar, nulmeting en meelopen',
        ],
        pushback: {
          lines: [
            '“Zes weken is wat de directie heeft toegezegd aan het hoofdkantoor.”',
            '“Jullie hebben het hier al uitgezocht. Waarom moeten zij het wiel opnieuw uitvinden?”',
          ],
          model: '“Ze hoeven het wiel niet opnieuw uit te vinden; ze nemen het denken over en passen het aan op hun lijnen. Over de zes weken: in zes weken kan de eerste vestiging live zijn, met een plan voor de tweede. Dat kun je het hoofdkantoor laten zien, en het blijft staan.”',
          rubric: [
            'Erkent de toezegging aan het hoofdkantoor',
            'Legt het verschil uit tussen kopiëren en zelf leren',
            'Geeft een realistisch alternatief binnen de zes weken',
          ],
        },
      },
      sayIt: 'Leg een operations director in 60 seconden uit waarom je een verbetering niet per e-mail uitrolt, en wat yokoten anders doet.',
      terms: [
        { term: 'Yokoten', def: 'Japans voor het horizontaal verspreiden van ideeën en verbeteringen, tussen lijnen en vestigingen.' },
        { term: 'Kopiëren en verbeteren', def: 'Het denken achter een oplossing overnemen en de oplossing aanpassen aan je eigen situatie.' },
        { term: 'Modellijn', def: 'Eén lijn waar de nieuwe manier volledig en stabiel draait, als voorbeeld en leerplek voor andere lijnen.' },
        {
          term: 'Uitrolgereedheid',
          def: 'Of een lijn klaar is om mee te doen: een lokale eigenaar, een nulmeting, bekende verschillen en tijd voor training.',
        },
      ],
    },
  ],
};
