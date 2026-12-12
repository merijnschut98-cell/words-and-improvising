// pm.close (Nederlands): afsluiten, goed afronden: resultaat aantonen, acceptatie, terugblik, eindrapport, opvolging en je eigen reflectie.
export default {
  "lessons": [
    {
      "id": "pm.close.results",
      "gist": "Een resultaat claim je met een nulmeting die hetzelfde gemeten is als erna, en uren zijn alleen geld als er iets verandert in de boeken.",
      "title": "Resultaat aantonen",
      "pre": [
        {
          "q": "De stilstand, het deel van de geplande uren dat een lijn stilstaat, daalde in de vier weken na je project van 12% naar 9%. In de nulmeting, de weken die je vóór de verandering mat, schommelden de weekwaarden tussen 8% en 15%. Wat kun je eerlijk zeggen?",
          "options": [
            "Het project verlaagde de stilstand met 25%, want van 12 naar 9% is een kwart minder",
            "De stilstand is gedaald, dus het project werkt en de claim kan het rapport in",
            "Nog niet veel: vier weken op 9% valt binnen de normale weekspreiding van de nulmeting",
            "De stilstand zit nu stabiel op een nieuw, lager niveau van 9%"
          ],
          "answer": "Nog niet veel: vier weken op 9% valt binnen de normale weekspreiding van de nulmeting",
          "why": "Met weekwaarden tussen 8 en 15% kunnen vier weken op 9% gewoon ruis zijn: het normale op en neer. Je hebt meer weken of een vergelijkingslijn nodig voordat je iets claimt."
        }
      ],
      "parts": [
        {
          "id": "baseline",
          "title": "Een nulmeting maken",
          "teach": [
            "Na jouw project daalt de stilstand op lijn 3 van 14% naar 9%. Stilstand is het deel van de geplande uren dat de lijn niet draait. Is die daling van jou? Dat kun je alleen zeggen als je weet waar de lijn ervoor op stond. Wie een resultaat claimt, heeft een nulmeting (baseline) nodig: de prestatie vóór de verandering, gemeten op dezelfde manier als erna.",
            "Dezelfde manier betekent: dezelfde definitie, dezelfde databron, dezelfde periodelengte en vergelijkbare omstandigheden. Telde de nulmeting stops boven de 5 minuten en de nameting stops boven de 2, dan is de vergelijking waardeloos. Spreek de definitie aan het begin af, schrijf hem op en bewaar de ruwe data, zodat iedereen de som kan nadoen. In DMAIC bewijs je het resultaat in de fase Control, tegen de nulmeting uit Measure."
          ],
          "why": [
            "Een verbetering is een verschil tussen twee standen. Zonder de stand van vóór de verandering is er niets om het getal van nu mee te vergelijken.",
            "Een andere telregel kan een getal laten dalen zonder dat het proces beter wordt. Alleen als alles behalve de verandering gelijk blijft, kun je het verschil aan de verandering toeschrijven."
          ],
          "simpler": [
            "Denk aan afvallen. Als je zegt dat je kilo’s kwijt bent, maar je weegt jezelf pas na het dieet, dan is het een gok. Met het gewicht van vóór het dieet kun je het verschil laten zien.",
            "Denk aan een rondje hardlopen dat je op een dag met een horloge meet en op een andere dag op het gevoel schat. Dan zegt het verschil niets. Meet je op beide dagen met het horloge, dan wel."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "noise",
          "title": "Ruis scheiden van effect",
          "teach": [
            "Op lijn 3 schommelt de stilstand van week tot week tussen 11 en 17%. Dat gewone op en neer heet ruis: schommeling die niets met jouw verandering te maken heeft. Daalt de stilstand na vier weken met 2 punten, dan bewijst dat weinig, want die daling past binnen de ruis. Meet ongeveer even veel weken na als voor; een gangbare vuistregel is 8 tot 12.",
            "Check ook wat er nog meer veranderde: volume, productmix, seizoen, nieuwe mensen. Daarvoor gebruik je een vergelijkingsgroep (comparison group). Een vergelijkingsgroep, een vergelijkbare lijn of regio zonder de verandering, is het sterkste bewijs dat je kunt krijgen. Beweegt die lijn in dezelfde weken niet, dan verklaren seizoen of volume jouw daling niet."
          ],
          "why": [
            "Geen twee weken zijn gelijk, doordat veel kleine oorzaken toevallig meetellen. Pas als een verschil groter is dan dat gewone op en neer, wijst het op iets anders dan toeval.",
            "Wat in dezelfde weken ook op jouw lijn verandert, zit in je cijfers. Een vergelijkbare lijn maakt grotendeels hetzelfde seizoen en volume mee, dus het verschil tussen de twee is jouw effect."
          ],
          "simpler": [
            "Denk aan je reistijd naar je werk, die van dag tot dag verschilt door verkeer en stoplichten. Kom je na een nieuwe route een dag iets eerder aan, dan zegt dat niets: zo veel schommelt het toch al.",
            "Denk aan jouw tuin en die van de buren, waarvan alleen jouw tuin bemest wordt. Is het een warme zomer, dan groeien beide goed. Groeit alleen jouw tuin harder, dan komt dat van de mest en niet van het weer."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "money",
          "title": "Van uren naar geld",
          "teach": [
            "Het project maakt op een afdeling 20 uur per week vrij. Is dat geld? Vrijgekomen uren zijn alleen geld als er iets verandert in de boeken: minder overwerk, een ploeg minder, meer product verkocht, een investering die niet nodig is. Bij een netbeheerder: klanten sneller aangesloten, of minder verloren klantminuten (minuten zonder stroom, opgeteld over alle klanten).",
            "Kun je extra output verkopen, reken dan met de dekkingsbijdrage (contribution margin): de verkoopprijs min de variabele kosten, zoals materiaal en energie. Extra draaiuren reken je uit door de geplande uren te vermenigvuldigen met de daling in procentpunt. Laat de controller, de financiële man of vrouw die de cijfers van de klant beheert, de som checken."
          ],
          "why": [
            "Geld ontstaat pas als een uitgave of opbrengst in de boeken verandert. Vrije uren kosten het bedrijf nog steeds hetzelfde loon, tenzij er iets met die uren gebeurt.",
            "Een extra draaiuur levert alleen iets op als je er product mee verkoopt. Daarom telt wat zo’n uur aan winst toevoegt, niet de volle verkoopprijs, want materiaal en energie kosten ook geld."
          ],
          "simpler": [
            "Denk aan een huishouden dat een uur per week uitspaart door sneller te koken. Dat uur is pas geld als je er extra gaat werken of iets thuis niet meer hoeft in te huren. Anders blijft de rekening hetzelfde.",
            "Denk aan een kraam die een extra uur openblijft. De opbrengst is niet wat er in de kassa komt, maar wat je overhoudt na inkoop van de spullen en de stroom. Dat overhouden is de dekkingsbijdrage."
          ],
          "example": {
            "kind": "worked",
            "text": "Bij een bottelarij had lijn 3 over 12 weken nulmeting 14% stilstand (weekwaarden 11 tot 17%). In de 10 weken na de veranderingen was het 9% (7 tot 11%), terwijl lijn 4, waar niets veranderde, op 13% bleef. De spreidingen overlappen nauwelijks en de vergelijkingslijn bewoog niet, dus het effect is vrijwel zeker echt.\n\nLijn 3 is gepland op 6.000 uur per jaar: 5 punten minder stilstand is 300 extra draaiuren. De fabriek is uitverkocht, dus die uren worden extra product: de controller waardeert een uur op 450 euro dekkingsbijdrage, dus 300 × 450 = ongeveer 135.000 euro per jaar. Je presenteert het samen met de controller, die het heeft nagerekend."
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "honest",
          "title": "Eerlijk claimen",
          "teach": [
            "Een project start vaak na een uitzonderlijk slechte maand. Daarna zakken cijfers vanzelf terug richting normaal, ook zonder project. Dat heet regressie naar het gemiddelde. Een deel van je winst kan dat zijn. Een resultaat dat wegzakt zodra jij weg bent, is ook een waarschuwing. Meet daarom drie maanden na de afsluiting opnieuw.",
            "Of je een formele statistische toets nodig hebt, is een punt van discussie. De meeste praktijkmensen nemen genoegen met een run chart, weekwaarden uitgezet in de tijd, plus een vergelijkingsgroep. Claim niet te veel: “De stilstand ging van 12 naar 8%. Ongeveer één punt komt waarschijnlijk door het lagere zomervolume; de rest schrijven we toe aan de veranderingen.” Verwelkom een kritische controller: de sponsor gelooft het getal pas echt als zijn controller het ook gelooft, en dat akkoord is meer waard dan jouw slide."
          ],
          "why": [
            "Een uitzonderlijk slechte maand is voor een deel pech, en pech herhaalt zich niet. De volgende maand valt daarom gemiddeld beter uit, ook zonder dat iemand iets deed.",
            "Een getal dat de controller zelf heeft nagerekend, kan hij naar het bestuur toe verdedigen. Een getal dat alleen jij verdedigt, valt om zodra iemand het aanvalt."
          ],
          "simpler": [
            "Denk aan een voetballer die één wedstrijd uitzonderlijk slecht speelt en daarna een nieuwe trainer krijgt. De volgende wedstrijd gaat beter, ook als de trainer niets deed. Dat slechte moment was grotendeels toeval en keerde vanzelf terug.",
            "Denk aan een huis dat je wilt verkopen. Een taxatie die een onafhankelijke taxateur heeft nagerekend, geloof je eerder dan de prijs die de eigenaar zelf noemt. Wie het nagerekend heeft, kan het daarna ook verdedigen."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Mooie cijfers, maar de afzet was dit kwartaal toch al lager. Hoeveel hiervan komt echt door jullie?”",
      "recall": [
        {
          "q": "Een lijn is gepland op 5.000 uur per jaar. De stilstand, als deel van die uren, daalt met 4 procentpunt. De lijn is uitverkocht, dus elk extra draaiuur is 300 euro dekkingsbijdrage waard. Wat is de waarde per jaar in euro?",
          "number": 60000,
          "tolerance": 500,
          "unit": "euro",
          "why": "5.000 × 0,04 = 200 extra draaiuren; 200 × 300 = 60.000 euro per jaar.",
          "hint": "Reken eerst uit hoeveel extra draaiuren 4 procentpunt van de geplande uren is."
        },
        {
          "q": "Je project maakt op een afdeling 20 uur per week vrij. Wanneer zijn die uren ook echt geld?",
          "options": [
            "Zodra de controller het uurtarief van de afdeling met de vrijgekomen uren heeft vermenigvuldigd",
            "Als er iets verandert in de boeken, bijvoorbeeld minder overwerk of een ploeg minder",
            "Als de besparing in het eindrapport staat en de sponsor die heeft bevestigd",
            "Zodra de nameting laat zien dat de afdeling minder uren per week nodig heeft"
          ],
          "answer": "Als er iets verandert in de boeken, bijvoorbeeld minder overwerk of een ploeg minder",
          "why": "Uren die vrijkomen maar niet gebruikt worden, veranderen financieel niks. Een uurtarief maal uren is een rekensom; pas als overwerk, een ploeg of verkocht product in de boeken verandert, is het geld."
        },
        {
          "q": "De stilstand op lijn 3 daalde na je project. Welk bewijs overtuigt de controller het meest dat de verandering de oorzaak was?",
          "options": [
            "Dat de weekwaarden na de verandering lager liggen dan het gemiddelde van de nulmeting",
            "Dat de ploegleiders van lijn 3 de nieuwe werkwijze goed vinden werken",
            "Dat de daling in de eerste maand na de verandering het grootst was",
            "Dat een vergelijkbare lijn zonder de verandering in dezelfde weken niet daalde"
          ],
          "answer": "Dat een vergelijkbare lijn zonder de verandering in dezelfde weken niet daalde",
          "why": "Bleef de lijn zonder verandering vlak, dan verklaren seizoen of volume jouw verbetering niet. Lagere weekwaarden alleen kunnen ook ruis of seizoen zijn."
        },
        {
          "q": "De controller van de klant, die de cijfers beheert, trekt je besparing in twijfel. Wat levert het meeste vertrouwen op?",
          "options": [
            "Zijn vraag welkom heten en de berekening samen met hem doornemen",
            "De berekening verdedigen met de nulmeting en je eigen controle erbij",
            "De sponsor vragen uit te leggen waarom het getal klopt",
            "De besparing uit het rapport halen tot je meer data hebt"
          ],
          "answer": "Zijn vraag welkom heten en de berekening samen met hem doornemen",
          "why": "Een getal waar de controller achter staat wordt geloofd; dat van jou alleen niet. Verdedigen of schrappen laat zijn vraag onbeantwoord."
        },
        {
          "q": "Een team meet de doorlooptijd van aanvragen. In de nulmeting begon de klok bij het telefoontje van de klant. In de nameting begint hij bij de registratie in het systeem, gemiddeld een dag later. De doorlooptijd lijkt een dag korter. Wat zeg je?",
          "options": [
            "De daling is echt, want het systeem is nauwkeuriger dan een telefoontje",
            "De daling is deels een telverschil: begin de klok op dezelfde plek en vergelijk opnieuw",
            "De daling klopt zodra je de nameting langer laat lopen dan de nulmeting",
            "De nulmeting kan weg, want de nameting is recenter en dus beter"
          ],
          "answer": "De daling is deels een telverschil: begin de klok op dezelfde plek en vergelijk opnieuw",
          "why": "De klok begint op een ander moment, dus de twee metingen meten niet hetzelfde. Eerst dezelfde definitie, dan pas vergelijken; meer weken of een nieuwe nulmeting lost dat niet op."
        }
      ],
      "practice": [
        {
          "q": "Je stelt een nulmeting voor de stilstand van een lijn op. Wat moet hetzelfde zijn als bij de nameting? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De hoogte van de stilstand, anders is er geen verbetering te zien",
            "De definitie van stilstand",
            "Het aantal mensen dat aan het project meewerkt",
            "De databron waaruit je de stops haalt",
            "De lengte van de periode"
          ],
          "answers": [
            "De definitie van stilstand",
            "De databron waaruit je de stops haalt",
            "De lengte van de periode"
          ],
          "why": "Definitie, databron en periodelengte moeten gelijk zijn, anders vergelijk je twee verschillende dingen. De hoogte is juist wat je wilt zien veranderen."
        },
        {
          "q": "Je toont het resultaat van je project. Koppel elke situatie aan wat je doet.",
          "kind": "match",
          "pairs": [
            [
              "De daling past binnen het gewone op en neer van de nulmeting",
              "Nog niets claimen en meer weken meten"
            ],
            [
              "Een vergelijkbare lijn zonder de verandering bleef in dezelfde weken gelijk",
              "De daling is waarschijnlijk echt"
            ],
            [
              "De vrijgekomen uren komen nergens in de boeken terug",
              "Ze nog niet als geld tellen"
            ],
            [
              "De controller twijfelt aan je som",
              "De berekening samen met hem doornemen"
            ]
          ],
          "why": "Elke situatie vraagt een eigen zet: ruis vraagt om meer weken, een stille vergelijkingslijn geeft vertrouwen, uren zijn pas geld in de boeken en een twijfelende controller haal je erbij."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder. Je project bracht de afzeggingen in de laatste week, geplande klussen die in de week vóór de datum alsnog worden geschrapt, van 18% naar 9%. De sponsor, de manager die eigenaar is van het project, wil “40.000 uur bespaard” aan het bestuur melden, op basis van een grove berekening van een teamlid.",
        "ask": "Wat zeg je?",
        "model": "“De daling van 18 naar 9% is solide, daar zou ik mee openen. Voordat we 40.000 uur aan het bestuur voorleggen: kunnen we met de controller checken hoe het berekend is en wat het echt heeft opgeleverd, bijvoorbeeld minder ritten voor niks of meer klussen per week? Een kleiner getal waar de controller achter staat is sterker dan een groot getal dat iemand onderuit kan halen.”",
        "rubric": [
          "Opent met het gemeten resultaat",
          "Zet vraagtekens bij de besparingsberekening voordat die naar het bestuur gaat",
          "Betrekt de controller en vertaalt uren naar echte effecten"
        ],
        "pushback": {
          "lines": [
            "“Het bestuur houdt van een groot getal. 40.000 uur, dat onthouden mensen.”",
            "“Niemand gaat die berekening narekenen. Waarom maken we het onszelf moeilijk?”"
          ],
          "model": "“Snap ik, een groot getal blijft hangen. Maar als één bestuurslid vraagt hoe we eraan komen, kunnen we het niet verdedigen. Wat we wel kunnen bewijzen: de afzeggingen gehalveerd, van 18 naar 9%. Ik reken met de controller uit hoeveel uur dat echt vrijmaakt en maak er één zin van die nog steeds sterk klinkt.”",
          "rubric": [
            "Erkent de aantrekkingskracht van een groot getal",
            "Houdt vast aan een resultaat dat te verdedigen is",
            "Stelt een concrete, sterke alternatieve boodschap voor"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoe je een projectresultaat aantoont op een manier die de controller accepteert.",
      "terms": [
        {
          "term": "Nulmeting",
          "def": "De prestatie vóór de verandering, gemeten met dezelfde definitie als erna."
        },
        {
          "term": "Ruis",
          "def": "Normale schommeling van week tot week die niet door jouw verandering komt."
        },
        {
          "term": "Vergelijkingsgroep",
          "def": "Een vergelijkbare lijn of regio zonder de verandering, om je effect te scheiden van andere oorzaken."
        },
        {
          "term": "Dekkingsbijdrage",
          "def": "Verkoopprijs min variabele kosten zoals materiaal en energie: wat één extra verkochte eenheid of draaiuur aan winst toevoegt."
        },
        {
          "term": "Controller",
          "def": "De financiële persoon bij de klant die de cijfers beheert en berekeningen van besparingen en kosten checkt."
        },
        {
          "term": "Regressie naar het gemiddelde",
          "def": "Cijfers die na een uitzonderlijk slechte of goede periode vanzelf terugzakken richting normaal, met of zonder jouw verandering."
        }
      ]
    },
    {
      "id": "pm.close.runchart",
      "gist": "Op een run chart met de mediaan als lijn zoek je patronen die zelden toeval zijn: een verschuiving, een trend of een uitschieter.",
      "title": "De run chart lezen",
      "pre": [
        {
          "q": "Je zet de weekcijfers van de afkeur, het deel van de productie dat wordt weggegooid, uit in de tijd en trekt er een middenlijn door. Waarom kiezen veel verbeteraars daarvoor de mediaan en niet het gemiddelde?",
          "options": [
            "De mediaan is de waarde die het vaakst voorkomt, dus hij laat zien wat een gewone week is",
            "Eén extreme week trekt de mediaan nauwelijks mee en de helft van de punten ligt erboven",
            "Een gemiddelde van percentages klopt niet, terwijl een mediaan van percentages wel klopt",
            "De mediaan hoort bij een regelkaart en het gemiddelde bij een run chart, zo is het afgesproken"
          ],
          "answer": "Eén extreme week trekt de mediaan nauwelijks mee en de helft van de punten ligt erboven",
          "why": "De mediaan is het middelste getal: de helft ligt erboven, de helft eronder. Daarom werken de telregels van een run chart ermee, en verschuift één uitschieter hem bijna niet."
        }
      ],
      "parts": [
        {
          "id": "median",
          "title": "De mediaan als middenlijn",
          "teach": [
            "Vijf weken afkeur, het deel van de productie dat wordt weggegooid: 6, 9, 5, 7 en 20%. Zet ze van laag naar hoog: 5, 6, 7, 9, 20. Het middelste getal, 7, is de mediaan. Het gemiddelde is 9,4: die ene uitschieter van 20 trekt het omhoog, de mediaan nauwelijks. Bij een even aantal neem je het gemiddelde van de twee middelste.",
            "Een run chart is de eenvoudigste grafiek om een resultaat te laten zien: weekwaarden op volgorde in de tijd, met één horizontale lijn erdoor. Die lijn is de mediaan. Teken de mediaan van de nulmeting (baseline) en trek hem door naar de weken na de verandering. Zo zie je of de nieuwe punten anders liggen dan vroeger."
          ],
          "why": [
            "De mediaan kijkt alleen naar de volgorde van de waarden, niet naar hoe groot ze zijn. Eén extreem getal schuift daarom alleen zichzelf naar het eind van de rij.",
            "De mediaan van de nulmeting is jouw gewone niveau. Door hem door te trekken zie je meteen of nieuwe punten steeds aan een andere kant van dat niveau terechtkomen."
          ],
          "simpler": [
            "Denk aan een rij mensen op volgorde van lengte, met een reuzenbasketballer helemaal aan het eind. De persoon in het midden blijft even lang, hoe lang de reus ook is. De gemiddelde lengte van de groep wordt wel omhooggetrokken.",
            "Denk aan een peilstok in een sloot met een markering voor het gewone waterpeil. Je laat de markering zitten en leest later het water ernaast af. Zo zie je meteen of het water erboven of eronder staat, zonder alles opnieuw te meten."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "shift",
          "title": "De verschuiving",
          "teach": [
            "Liggen de eerste weken na je verandering allemaal onder de oude mediaan? Dan kijk je naar een verschuiving (shift): zes of meer punten op rij aan dezelfde kant van de mediaan. Bij toeval gebeurt dat zelden, want een gewone week valt ongeveer even vaak boven als onder de lijn, zoals kop of munt. Perla, Provost en Murray beschreven in 2011 een set regels die in de zorg veel gebruikt wordt en ook in fabrieken werkt.",
            "Punten precies op de mediaan sla je over; ze tellen niet mee en breken de reeks ook niet. Liggen na de verandering vier weken eronder, dan één precies op de lijn en dan twee eronder, dan tel je dus zes op rij: een verschuiving."
          ],
          "why": [
            "Verandert er niets aan het proces, dan valt elke week ongeveer even vaak boven als onder de mediaan. Zes keer achter elkaar dezelfde kant komt dan zelden voor, dus wijst het op een echte verandering.",
            "Een punt precies op de lijn kiest geen kant. Het kan een reeks dus niet versterken en ook niet onderbreken."
          ],
          "simpler": [
            "Denk aan een munt die zes keer achter elkaar kop geeft. Eén keer kop is niets bijzonders, zes keer achter elkaar is verdacht. Dan vraag je je af of de munt wel eerlijk is.",
            "Denk aan een rij mensen die allemaal ja zeggen, met er tussen één die blanco stemt. Dat blanco is geen nee, dus de rij ja-zeggers is niet onderbroken. Het telt ook niet als ja."
          ],
          "example": {
            "kind": "worked",
            "text": "Bij een kunststofverwerker, een fabriek die bakjes spuitgiet, mat je 12 weken de afkeur: 6,8 · 5,9 · 7,4 · 6,1 · 5,2 · 6,6 · 5,7 · 7,9 · 6,0 · 5,4 · 6,9 · 5,8%. Op volgorde gezet liggen 6,0 en 6,1 in het midden, dus de mediaan is 6,05%.\n\nNa de nieuwe instelkaart voor de matrijswissel: 5,1 · 4,8 · 5,5 · 4,2 · 4,9 · 5,0 · 4,6%. Zeven punten op rij onder de mediaan: een verschuiving. Geen trend, want de punten gaan op en neer.\n\nIn je eindrapport schrijf je: “Afkeur sinds de instelkaart in alle zeven weken onder de oude mediaan van 6,05%; mediaan nu 4,9%.” Geen claim op één week, wel een patroon dat bij toeval zelden voorkomt."
          },
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "trend",
          "title": "Trend en uitschieter",
          "teach": [
            "De tweede regel is de trend: vijf of meer punten op rij die allemaal stijgen of allemaal dalen. Twee gelijke waarden na elkaar tel je als één. Een trend is iets anders dan een verschuiving: de punten bewegen steeds dezelfde kant op, in plaats van aan één kant van de lijn te blijven.",
            "De derde is de uitschieter (astronomical point): een punt dat zo duidelijk afwijkt dat iedereen die naar de grafiek kijkt het ermee eens is. Zoek daar de oorzaak van, zoals een storing of een telfout. Er is ook een regel over te weinig of te veel kruisingen van de mediaan; die laat je meestal aan de software over."
          ],
          "why": [
            "Bij toeval gaat een rij punten zelden vijf keer achter elkaar dezelfde kant op. Zo’n rij wijst op iets wat langzaam doorwerkt, zoals slijtage of een gewoonte die verandert.",
            "Een punt dat zo ver van de rest ligt, hoort bij toeval niet in het gewone op en neer. Meestal zit er een aanwijsbare oorzaak achter, zoals een storing of een telfout."
          ],
          "simpler": [
            "Denk aan een kind dat vijf maanden achter elkaar langer wordt gemeten. Eén maand langer is niets, vijf maanden na elkaar laat zien dat het echt groeit. Een rij die één kant op gaat, wijst op iets dat doorwerkt.",
            "Denk aan een thermometer die midden in de zomer ineens een poolwinter aangeeft. Iedereen ziet dat dit niet klopt. Je zoekt dan eerst de oorzaak, zoals een kapotte sensor, voordat je er iets mee doet."
          ],
          "pictures": [
            {
              "id": "pm.close.runchart.rules",
              "alt": "Tabel van de drie run-chartregels: verschuiving is zes of meer punten aan één kant van de mediaan, trend vijf of meer stijgend of dalend, uitschieter valt iedereen op."
            }
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "limits",
          "title": "Grenzen en valkuilen",
          "teach": [
            "De grenzen zijn afspraken, geen natuurwetten: sommige bronnen gebruiken acht punten voor een verschuiving bij lange reeksen, of zes voor een trend. Ook wordt vaak gezegd dat je pas na een stuk of tien punten iets met de regels kunt. Statistici die liever een regelkaart (control chart) gebruiken, een grafiek met berekende grenzen, vinden de run chart grof. Voor een afsluiting is hij meestal genoeg: iedereen snapt hem in één minuut.",
            "Typische fouten: één goede week als bewijs brengen; halverwege de definitie wijzigen, zodat voor en na niet meer te vergelijken zijn; of de y-as, de verticale as, laten beginnen bij 4% zodat een kleine daling dramatisch lijkt. Zeg bij de grafiek welke regel je ziet: “Sinds week 13 liggen alle negen punten onder de oude mediaan.” Vraag jezelf: “Zou ik dit patroon ook zien als er niets veranderd was?”"
          ],
          "why": [
            "Hoe streng een regel is, is een afweging tussen te snel alarm slaan en een echte verandering missen. Verschillende bronnen kiezen daar een ander punt.",
            "Een grafiek werkt op het oog. Een afgekapte as of een korte reeks laat toeval op een echte verandering lijken, en dat is precies wat je wilt kunnen uitsluiten."
          ],
          "simpler": [
            "Denk aan een rookmelder die je gevoelig of ongevoelig kunt zetten. Staat hij te gevoelig, dan gaat hij af bij het koken. Staat hij te ongevoelig, dan mist hij een echte brand. Elke stand is een afspraak.",
            "Denk aan een verkoper die een staafdiagram tekent waarvan de as pas bij een hoog getal begint. Een klein verschil lijkt dan enorm. Het oog trapt erin, dus kijk altijd waar een as begint."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Vorige week zaten we op 4%. Dat is toch het bewijs?”",
      "recall": [
        {
          "q": "De stilstand in de nulmeting was zeven weken lang 8, 11, 9, 14, 10, 12 en 9%. Wat is de mediaan, in procent?",
          "number": 10,
          "tolerance": 0.1,
          "unit": "%",
          "why": "Op volgorde: 8, 9, 9, 10, 11, 12, 14. Bij zeven waarden is de vierde het middelste getal.",
          "hint": "Zet de zeven waarden op volgorde van laag naar hoog en zoek het middelste getal."
        },
        {
          "q": "Je kijkt naar de run chart van de stilstand na de verandering. Welke reeks telt als verschuiving?",
          "options": [
            "Vijf weken op rij onder de mediaan, met dalende waarden",
            "Het gemiddelde van de weken na de verandering ligt onder de oude mediaan",
            "Zeven weken op rij aan dezelfde kant van de oude mediaan",
            "Eén week zo ver onder de mediaan dat iedereen het ziet"
          ],
          "answer": "Zeven weken op rij aan dezelfde kant van de oude mediaan",
          "why": "Een verschuiving is zes of meer punten op rij aan één kant van de mediaan. Vijf dalende punten zijn een trend, één opvallend punt is een uitschieter en een lager gemiddelde kan ruis zijn."
        },
        {
          "q": "Na de verandering liggen vijf weken onder de mediaan, dan één week precies op de mediaan, dan twee weken weer eronder. Wat zegt de regel?",
          "options": [
            "Geen verschuiving: het punt op de mediaan breekt de reeks, dus je telt opnieuw vanaf nul",
            "Nog niet te zeggen: voor een verschuiving heb je minstens tien punten nodig",
            "Een trend, want de punten liggen laag en blijven laag",
            "Een verschuiving: het punt op de mediaan telt niet mee, dus liggen er zeven op rij"
          ],
          "answer": "Een verschuiving: het punt op de mediaan telt niet mee, dus liggen er zeven op rij",
          "why": "Punten op de mediaan sla je over. Er liggen dan zeven punten op rij onder de mediaan, dus meer dan zes."
        },
        {
          "q": "Drie maanden na de afsluiting kijk je nog eens naar de stilstand. Vijf weekpunten op rij liggen elk iets hoger dan het punt ervoor, maar nog onder de oude mediaan. Wat doe je?",
          "options": [
            "Niets: de punten liggen nog onder de oude mediaan, dus het resultaat houdt stand",
            "Het als signaal zien en de eigenaar in de lijn vragen wat er veranderd is",
            "Wachten tot zes punten boven de oude mediaan liggen, want dan is het een verschuiving",
            "De mediaan opnieuw berekenen met de nieuwe punten erbij, zodat de grafiek weer klopt"
          ],
          "answer": "Het als signaal zien en de eigenaar in de lijn vragen wat er veranderd is",
          "why": "Vijf punten op rij die stijgen is een trend, ook onder de mediaan. Je vraagt het de eigenaar in de lijn, je lost het niet zelf op."
        },
        {
          "q": "Een collega laat op een slide een run chart zien waarvan de y-as bij 4% begint. De afkeur daalt daardoor van 6,3 naar 4,2%, en dat ziet er dramatisch uit. Wat zeg je?",
          "options": [
            "Dat een afgekapte as een kleine daling groter laat lijken; begin bij nul of zet erbij dat de as is afgekapt",
            "Dat een afgekapte as juist gewoon is, want zo zie je de kleine verschillen beter",
            "Dat de daling pas telt als ook de mediaan van de nulmeting is gedaald",
            "Dat je de daling beter in procenten dan in procentpunten kunt noemen"
          ],
          "answer": "Dat een afgekapte as een kleine daling groter laat lijken; begin bij nul of zet erbij dat de as is afgekapt",
          "why": "Een afgekapte as vergroot het verschil op het oog, terwijl de daling zelf even groot blijft. De as eerlijk tekenen of benoemen laat het oog niet misleiden; de mediaan en de eenheid lossen dat niet op."
        }
      ],
      "practice": [
        {
          "q": "Je leest de run chart van een project. Zet de stappen in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De weekwaarden van de nulmeting van laag naar hoog zetten en de mediaan bepalen",
            "De mediaan doortrekken naar de weken na de verandering",
            "Kijken of zes of meer punten op rij aan dezelfde kant liggen, en punten op de lijn overslaan",
            "Kijken of vijf of meer punten op rij steeds stijgen of dalen, en of er een uitschieter is",
            "Zeggen welke regel je ziet"
          ],
          "why": "Eerst leg je de middenlijn vast en trek je hem door, dan zoek je de patronen, en pas dan benoem je welke regel je ziet. Wie het patroon noemt zonder de lijn, heeft niets om het tegen af te zetten."
        },
        {
          "q": "Je kijkt naar de weekpunten van een run chart. Koppel elk patroon aan wat het is.",
          "kind": "match",
          "pairs": [
            [
              "Zeven weken op rij onder de oude mediaan",
              "Een verschuiving"
            ],
            [
              "Vijf weken op rij steeds lager",
              "Een trend"
            ],
            [
              "Eén week zo ver weg dat iedereen het ziet",
              "Een uitschieter"
            ],
            [
              "Eén week precies op de mediaan",
              "Overslaan: het telt niet mee en breekt de reeks niet"
            ]
          ],
          "why": "Een verschuiving blijft aan één kant van de lijn, een trend beweegt steeds dezelfde kant op, een uitschieter staat apart en een punt op de lijn kiest geen kant."
        }
      ],
      "situation": {
        "scene": "Je zit bij een kunststofverwerker. De productiemanager wil in de stuurgroep (steering group), het overleg waar de sponsor en managers besluiten nemen, melden dat de afkeur “met een derde” omlaag is. Hij laat één staaf zien: de beste week na de verandering, 4,2%, naast het gemiddelde van de nulmeting, 6,3%.",
        "ask": "Wat stel je voor?",
        "model": "“Het resultaat is echt, dus laten we het zo laten zien dat niemand het kan wegpraten. Ik zou de run chart tonen met alle weken: zeven op rij onder de oude mediaan, de mediaan nu 4,9%. Dat is een daling van ongeveer een vijfde, en die houdt stand. De beste week alleen kan iemand afdoen als toeval.”",
        "rubric": [
          "Erkent dat het resultaat echt is",
          "Stelt de run chart met alle weken voor in plaats van één beste week",
          "Noemt een eerlijk getal en het patroon dat het onderbouwt"
        ],
        "pushback": {
          "lines": [
            "“Een derde klinkt veel beter dan een vijfde. De directeur onthoudt alleen het getal.”",
            "“Die grafiek met al die puntjes snapt niemand in de stuurgroep.”"
          ],
          "model": "“Klopt, een derde klinkt beter, tot de controller vraagt welke week dat was. Een vijfde dat zeven weken standhoudt is sterker. Ik maak de grafiek simpel: één lijn voor vroeger, de punten van nu eronder, en één zin erbij. Zal ik hem morgen laten zien?”",
          "rubric": [
            "Erkent de wens om een groot getal te noemen",
            "Houdt vast aan een eerlijke, verdedigbare claim",
            "Maakt de grafiek eenvoudig en stelt een concrete volgende stap voor"
          ]
        }
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit hoe je met een run chart laat zien dat een verbetering echt is.",
      "terms": [
        {
          "term": "Run chart",
          "def": "Een grafiek met meetwaarden op volgorde in de tijd en de mediaan als middenlijn."
        },
        {
          "term": "Mediaan",
          "def": "Het middelste getal als je de waarden van laag naar hoog zet: de helft ligt erboven, de helft eronder."
        },
        {
          "term": "Verschuiving",
          "def": "Zes of meer punten op rij aan dezelfde kant van de mediaan; punten op de mediaan tellen niet mee."
        },
        {
          "term": "Trend",
          "def": "Vijf of meer punten op rij die allemaal stijgen of allemaal dalen."
        },
        {
          "term": "Uitschieter",
          "def": "Eén punt dat zo duidelijk afwijkt dat iedereen het ziet; je zoekt de oorzaak."
        }
      ]
    },
    {
      "id": "pm.close.attribution",
      "gist": "Scheid je eigen effect met een vergelijkingslijn (verschil-in-verschillen) en normaliseer per eenheid, want na een project verandert altijd meer dan jouw maatregel.",
      "title": "Je eigen effect scheiden",
      "pre": [
        {
          "q": "De stilstand op de lijn waar je project liep, daalde van 20 naar 15%. Op een vergelijkbare lijn zonder project daalde hij in dezelfde weken van 18 naar 16%. Hoeveel procentpunt kun je het eerlijkst aan het project toeschrijven?",
          "options": [
            "5 procentpunt",
            "7 procentpunt",
            "3 procentpunt",
            "2 procentpunt"
          ],
          "answer": "3 procentpunt",
          "why": "Jouw lijn daalde 5 punten, de vergelijkingslijn 2 punten zonder project. Wat beide lijnen trof, trek je eraf: 5 − 2."
        }
      ],
      "parts": [
        {
          "id": "confounder",
          "title": "Wat er ook veranderde",
          "teach": [
            "Je project loopt op inpaklijn A en de stilstand daalt. Maar in diezelfde maanden daalde ook het volume en kwamen er nieuwe mensen. Zo’n factor die ook het resultaat beïnvloedt heet een verstorende factor (confounder). De vraag aan het eind is dus niet “is het beter?” maar “hoeveel beter dan het zonder ons geweest was?” Dat kun je nooit zeker weten, maar wel redelijk schatten."
          ],
          "why": [
            "Een resultaat heeft meestal meer dan één oorzaak, en jouw maatregel is er maar één van. Wat er zonder jou gebeurd zou zijn, kun je niet meten, alleen schatten met een vergelijking."
          ],
          "simpler": [
            "Denk aan een leerling die na bijles een hoger cijfer haalt. Misschien kwam het door de bijles, maar het proefwerk kan ook makkelijker zijn geweest of de leerling is zelf meer gaan oefenen. De bijles is één van de mogelijke oorzaken."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "did",
          "title": "Verschil-in-verschillen",
          "teach": [
            "Op jouw lijn daalt de stilstand van 16 naar 12%. Op een vergelijkbare lijn zonder project daalt hij in dezelfde weken ook, van 15 naar 13%. Dan is niet alles jouw verdienste. Reken de verandering op jouw lijn uit, en de verandering op een vergelijkbare lijn zonder project. Het verschil tussen die twee is je geschatte effect: 4 punten min 2 punten, dus 2 procentpunt. Die methode heet verschil-in-verschillen (difference-in-differences).",
            "Economen gebruiken de methode veel. Een klassiek voorbeeld is het onderzoek van Card en Krueger (1994) naar het minimumloon in fastfoodrestaurants in twee Amerikaanse staten: in de ene staat ging het loon omhoog, in de andere niet. Bij een lijn of regio werkt het net zo."
          ],
          "why": [
            "De vergelijkingslijn laat zien wat er zonder jouw project met de stilstand gebeurde. Wat daar ook gebeurde, zou op jouw lijn ook zijn gebeurd, dus je trekt het eraf.",
            "In dat onderzoek maakte de buurstaat grotendeels dezelfde economie door, maar kreeg het nieuwe loon niet. Daardoor gaf het verschil tussen de staten het effect van het loon, los van wat beide staten trof."
          ],
          "simpler": [
            "Denk aan twee collega’s die in dezelfde week een loonsverhoging uit de cao krijgen. Eén krijgt daarbovenop een bonus. Het extra bedrag van die ene is de bonus; de cao-verhoging kreeg die persoon samen met de ander.",
            "Denk aan twee buurtsupermarkten in dezelfde stad. Eén verlaagt de prijzen, de ander niet. Door te kijken hoe beide winkels draaien ten opzichte van een jaar eerder, zie je wat de prijsverlaging deed en wat de hele stad deed."
          ],
          "pictures": [
            {
              "id": "pm.close.attribution.did",
              "alt": "Stroomschema van verschil-in-verschillen: de verandering op jouw lijn, de verandering op een vergelijkbare lijn zonder project, en het verschil tussen die twee als geschat effect."
            }
          ],
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "parallel",
          "title": "De parallelle trend",
          "teach": [
            "De methode rust op één aanname: de parallelle trend (parallel trends). Zonder project zouden beide lijnen ongeveer hetzelfde verloop gehad hebben. Check dat in de nulmeting: bewogen de twee run charts vóór het project samen op en neer? Het niveau mag verschillen, het verloop niet.",
            "Bewoog de vergelijkingslijn vóór het project al heel anders, dan is hij geen goede vergelijking. Kies dan een andere, bij voorkeur met dezelfde machines en hetzelfde product, of zeg eerlijk dat het effect onzeker is."
          ],
          "why": [
            "Je trekt de verandering van de vergelijkingslijn af alsof die ook op jouw lijn zou zijn gebeurd. Dat klopt alleen als beide lijnen vóór het project al samen bewogen.",
            "Een lijn met een ander verloop verandert ook zonder jouw project anders. Dan trek je een verschil af dat niets met jou te maken heeft, en schat je het effect scheef."
          ],
          "simpler": [
            "Denk aan twee auto’s die de hele rit achter elkaar over dezelfde weg rijden, de ene wat sneller. Remt de ene plotseling, dan kun je afleiden wat de ander zonder dat remmen had gedaan. Rijden ze al over verschillende wegen, dan zegt de ene niets over de andere.",
            "Denk aan een kapsalon in een drukke winkelstraat en een in een rustig dorp. Haalt de salon in de winkelstraat meer klanten na een nieuwe lamp boven de deur, dan zegt het aantal klanten in het dorp weinig over wat de winkelstraat zonder lamp had gehaald."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een levensmiddelenfabriek liep je project op inpaklijn A. Stilstand op A: 15% in de nulmeting, 10% erna. Inpaklijn B, met dezelfde machines en zonder project: 14% ervoor, 12% erna. In de nulmeting bewogen A en B week op week ongeveer gelijk op.\n\nDe sponsor wil “5 punten minder stilstand” melden.",
            "ask": "Hoe groot is het effect dat je aan het project kunt toeschrijven, en wat check je nog voordat je het meldt?",
            "reveal": "Verschil-in-verschillen: A veranderde 10 − 15 = −5 punten, B veranderde 12 − 14 = −2 punten. Het effect van het project is −5 − (−2) = −3 punten.\n\nDe parallelle trend is redelijk, want A en B bewogen vóór het project gelijk. Check nog waarom B ook verbeterde: bijvoorbeeld een nieuw onderhoudscontract voor de hele fabriek. Je meldt: “Ongeveer 3 punten door het project; de andere 2 zien we ook op lijn B.”"
          },
          "ask": [
            "r1",
            "c2"
          ]
        },
        {
          "id": "normalise",
          "title": "Per eenheid rekenen",
          "teach": [
            "Een lijn keurde eerst 600 stuks af en erna 800. Dat lijkt erger. Maar de lijn maakte eerst 20.000 stuks en erna 40.000. Per 1.000 stuks daalde de afkeur van 30 naar 20. Daarom ga je normaliseren (normalising): reken per eenheid, zoals afkeur per 1.000 stuks of storingen per 100 draaiuren. Meer productie geeft meer afkeur in stuks, ook als het proces beter werd.",
            "Kies de eenheid die echt meebeweegt met het werk: stuks voor afkeur, draaiuren voor storingen, aanvragen voor fouten in aanvragen. Leg de keuze vast in de definitie van de nulmeting, zodat voor en na op dezelfde manier worden gemeten."
          ],
          "why": [
            "Meer productie betekent meer kansen op een fout, ook als de kans per stuk daalt. Door te delen door de hoeveelheid vergelijk je de kans per stuk in plaats van het totaal.",
            "Een eenheid die niet meeschaalt met de hoeveelheid werk corrigeert te veel of te weinig. De eenheid hoort in dezelfde definitie als de rest, anders verandert de teller tussen de metingen."
          ],
          "simpler": [
            "Denk aan een bakker die dit jaar meer broden weggooit dan vorig jaar, omdat er ook veel meer broden werden gebakken. Kijk je naar weggegooide broden per honderd gebakken broden, dan zie je of er echt slordiger gewerkt werd.",
            "Denk aan het benzineverbruik van een auto. Liter per honderd kilometer vergelijkt ritten eerlijk, liter per rit niet, want de ene rit is veel langer. Je kiest de maat die meeschaalt met wat je doet."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "credit",
          "title": "Aandacht en eer",
          "teach": [
            "Mensen werken vaak anders als ze weten dat er naar gekeken wordt. Dat heet het Hawthorne-effect, naar fabrieksproeven bij Western Electric in de jaren twintig. Latere heranalyses (Levitt en List, 2011) vonden het beroemde resultaat zwakker dan de legende, dus hoe sterk het is, is omstreden. Toch is wat aandachtseffect aannemelijk. Meet daarom ook als de aandacht weg is.",
            "Hoeveel eer neem je? Liep er tegelijk een onderhoudsproject, claim dan samen, of verdeel het effect met een onderbouwing, niet met een gevoel. Typische fout: geen vergelijking zoeken omdat “elke lijn anders is”. Een imperfecte vergelijking met de verschillen erbij is beter dan geen. Een scherpe vraag aan de sponsor: “Wat is er in deze periode nog meer veranderd dat ik niet weet?”"
          ],
          "why": [
            "Wie weet dat er gekeken wordt, let beter op en werkt zorgvuldiger. Dat kan een deel van je winst zijn, en dat deel verdwijnt zodra de aandacht weg is.",
            "Twee maatregelen tegelijk geven één gemeten resultaat, en dat is niet vanzelf op te splitsen. Een gevoelsmatige verdeling is aanvechtbaar, een verdeling met onderbouwing veel minder."
          ],
          "simpler": [
            "Denk aan een bestuurder die langzamer rijdt zodra een politieauto in de spiegel verschijnt. Is de auto weg, dan rijdt die weer zoals eerst. Wat blijft nadat de aandacht weg is, is het echte effect.",
            "Denk aan twee collega’s die samen een omzetrecord halen. Wie zegt dat het de eigen verdienste is, kan dat niet bewijzen zonder cijfers per persoon. Eerlijker is samen vieren, of de verdeling laten volgen uit wat je kunt meten."
          ],
          "ask": [
            "r3",
            "c3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Lijn B is ook beter geworden, en daar hebben jullie niks gedaan. Hoe weet je dat het door jullie komt?”",
      "recall": [
        {
          "q": "Bij een netbeheerder daalden de afzeggingen in de laatste week, geplande klussen die op het laatst worden geschrapt, in regio Noord (met project) van 18 naar 9%. In regio Zuid (zonder project) daalden ze in dezelfde periode van 17 naar 14%. Hoeveel procentpunt daling schrijf je met verschil-in-verschillen toe aan het project?",
          "number": 6,
          "tolerance": 0.1,
          "unit": "procentpunt",
          "why": "Noord: 9 − 18 = −9. Zuid: 14 − 17 = −3. Effect: −9 − (−3) = −6, dus een daling van 6 punten.",
          "hint": "Reken per regio uit hoeveel punten het veranderde, en trek de daling in Zuid af van die in Noord."
        },
        {
          "q": "Je vergelijkt lijn A, met project, met lijn B, zonder project. In de nulmeting bewoog B sterk op en neer en A bijna niet. Wat betekent dat voor je verschil-in-verschillen?",
          "options": [
            "De parallelle trend klopt niet goed: kies een andere vergelijkingslijn of meld het effect als onzeker",
            "Het maakt niet uit, want het niveau van de twee lijnen hoeft niet gelijk te zijn",
            "Je rekent het verschil over een langere periode uit, dan middelt het verschil vanzelf weg",
            "Je neemt het gemiddelde van beide lijnen als nieuwe nulmeting en vergelijkt daarmee"
          ],
          "answer": "De parallelle trend klopt niet goed: kies een andere vergelijkingslijn of meld het effect als onzeker",
          "why": "De methode werkt alleen als de lijnen zonder project ongeveer hetzelfde verloop hadden. Het niveau mag verschillen, het verloop niet; met een afwijkende lijn schat je het effect scheef."
        },
        {
          "q": "Vóór het project keurde een lijn 1.200 stuks af op 40.000 geproduceerde stuks. Erna 1.350 stuks op 60.000. Hoeveel afgekeurde stuks per 1.000 geproduceerde stuks is dat erna?",
          "number": 22.5,
          "tolerance": 0.1,
          "unit": "per 1.000 stuks",
          "why": "1.350 / 60 = 22,5 per 1.000 stuks, tegen 1.200 / 40 = 30 ervoor. In stuks steeg de afkeur, per eenheid daalde hij.",
          "hint": "Deel het aantal afgekeurde stuks door het aantal duizendtallen dat geproduceerd is."
        },
        {
          "q": "De sponsor wil niet meer meten: de nameting toont een duidelijke daling. Waarom meet je toch nog eens zodra het project niet meer meekijkt?",
          "options": [
            "Omdat de vergelijkingslijn na de afsluiting zijn eigen verbetering laat zien",
            "Omdat een deel van de winst aandacht kan zijn die wegzakt; wat overblijft is het echte resultaat",
            "Omdat de controller een besparing tekent na een volle jaarcyclus aan data",
            "Omdat de nulmeting na afsluiting opnieuw vastgesteld moet worden met de nieuwe werkwijze"
          ],
          "answer": "Omdat een deel van de winst aandacht kan zijn die wegzakt; wat overblijft is het echte resultaat",
          "why": "Dat heet het Hawthorne-effect. Hoe sterk het is, staat ter discussie, maar wat blijft als de aandacht weg is, is het echte resultaat."
        },
        {
          "q": "Op lijn A daalt de stilstand na jouw project. In dezelfde maanden daalde ook het volume door een rustig seizoen. Wat zeg je tegen de sponsor?",
          "options": [
            "Dat de daling van het project is, want het volume schommelt toch continu",
            "Dat je pas iets kunt zeggen als het volume terug is op het oude niveau",
            "Dat het volume een verstorende factor is: een deel van de daling kan daar vandaan komen, dus je zoekt een vergelijking",
            "Dat de verandering in volume er niet toe doet als de nulmeting maar lang genoeg was"
          ],
          "answer": "Dat het volume een verstorende factor is: een deel van de daling kan daar vandaan komen, dus je zoekt een vergelijking",
          "why": "Een factor die ook het resultaat beïnvloedt, kan een deel van de daling verklaren. Met een vergelijkbare lijn zonder project schat je wat jouw deel is; een lange nulmeting haalt het volume er niet uit."
        },
        {
          "q": "De storingen op een lijn stegen van 12 naar 15 per maand, maar de lijn draaide ook veel meer uren. Hoe maak je de vergelijking eerlijk?",
          "options": [
            "De storingen per maand blijven tellen, want een storing is een storing",
            "Storingen per 100 draaiuren uitrekenen, in de nulmeting en erna",
            "Kijken naar de maand met de meeste storingen als maatstaf",
            "De draaiuren buiten de vergelijking laten, zodat de storingen op zichzelf staan"
          ],
          "answer": "Storingen per 100 draaiuren uitrekenen, in de nulmeting en erna",
          "why": "Meer draaiuren geeft meer kans op een storing, ook als het proces beter werd. Per 100 draaiuren vergelijk je de kans per uur in plaats van het totaal."
        }
      ],
      "practice": [
        {
          "q": "Je project liep op een lijn en de stilstand daalde. Welke dingen kunnen het resultaat ook hebben beïnvloed? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De mening van de sponsor over het project",
            "Een tweede project dat in dezelfde weken op de lijn liep",
            "Nieuwe mensen op de lijn",
            "Een rustiger seizoen dan in de nulmeting",
            "Een andere productmix dan in de nulmeting"
          ],
          "answers": [
            "Een tweede project dat in dezelfde weken op de lijn liep",
            "Nieuwe mensen op de lijn",
            "Een rustiger seizoen dan in de nulmeting",
            "Een andere productmix dan in de nulmeting"
          ],
          "why": "Een tweede project, nieuwe mensen, het seizoen en de productmix veranderen het resultaat zelf. Wat de sponsor vindt, raakt de stilstand van de lijn niet."
        },
        {
          "q": "Je wilt je eigen effect schatten met verschil-in-verschillen. Zet de stappen in de juiste volgorde.",
          "kind": "order",
          "items": [
            "Een vergelijkbare lijn zonder project kiezen",
            "Op beide lijnen de verandering uitrekenen: nameting min nulmeting",
            "Het verschil tussen die twee veranderingen nemen",
            "Dat verschil melden als geschat effect, met de aanname erbij"
          ],
          "why": "Eerst kies je wat je vergelijkt, dan reken je de twee veranderingen uit, dan neem je het verschil en pas dan meld je het, met de aanname die erachter zit."
        },
        {
          "q": "Je gebruikt een vergelijkingslijn voor verschil-in-verschillen. Koppel elke situatie aan wat je doet.",
          "kind": "match",
          "pairs": [
            [
              "De vergelijkingslijn bewoog vóór het project al heel anders dan jouw lijn",
              "Een andere vergelijkingslijn kiezen of het effect onzeker noemen"
            ],
            [
              "Beide lijnen gingen vóór het project samen op en neer",
              "De parallelle trend is aannemelijk"
            ],
            [
              "De vergelijkingslijn verbeterde ook, zonder project",
              "Die verbetering niet aan het project toeschrijven"
            ],
            [
              "De lijnen verschillen in niveau, maar bewegen samen",
              "Geen probleem: het verloop telt, niet het niveau"
            ]
          ],
          "why": "De methode vraagt om gelijk verloop vóór het project. Een ander verloop vraagt om een andere lijn, een gelijk verloop geeft vertrouwen en een verschil in niveau is geen bezwaar."
        },
        {
          "q": "Op jouw lijn liep tegelijk een onderhoudsproject dat ook stilstand verlaagt. De stilstand daalde. Wat is het eerlijkste?",
          "options": [
            "Het hele effect claimen, want jouw project meldde het eerst",
            "Niets claimen, want het effect is niet zuiver te scheiden",
            "Het effect samen claimen of verdelen met een onderbouwing, zoals een meting per maatregel",
            "De helft aan ieder project toeschrijven, want dat is makkelijk uit te leggen"
          ],
          "answer": "Het effect samen claimen of verdelen met een onderbouwing, zoals een meting per maatregel",
          "why": "Twee maatregelen geven één gemeten resultaat. Samen claimen of verdelen met onderbouwing is verdedigbaar; een verdeling op gevoel niet, en niets claimen laat winst liggen."
        }
      ],
      "situation": {
        "scene": "Je rondt een project af bij een metaalbewerker: de doorlooptijd van orders voor de CNC-afdeling, de afdeling met computergestuurde freesmachines, daalde van 15 naar 10 werkdagen. In dezelfde maanden daalde het ordervolume met 20%, en de sponsor wil het hele effect aan het project toeschrijven.",
        "ask": "Wat zeg je tegen de sponsor?",
        "model": "“De daling is mooi, en een deel komt zeker door de nieuwe planning. Maar met 20% minder orders wordt de doorlooptijd ook vanzelf korter. Ik zou het afzetten tegen de zaagafdeling, die hetzelfde lagere volume had zonder project, en tegen weken met vergelijkbaar volume uit de nulmeting. Dan kunnen we zeggen welk deel van ons is.”",
        "rubric": [
          "Erkent het resultaat en het aandeel van het project",
          "Noemt het lagere volume als verstorende factor",
          "Stelt een concrete vergelijking voor om het effect te scheiden"
        ],
        "pushback": {
          "lines": [
            "“Als we zelf al gaan afzwakken, blijft er niks van over.”",
            "“Volume schommelt altijd. Daar hoef je toch niet voor te corrigeren?”"
          ],
          "model": "“Er blijft genoeg over, en wat overblijft is van ons. Twintig procent minder orders is geen gewone schommeling; de controller ziet dat meteen. Als wij het zelf corrigeren, staat het getal sterk. Ik reken het deze week door en laat je vrijdag zien wat er overeind blijft.”",
          "rubric": [
            "Erkent de zorg dat het resultaat kleiner wordt",
            "Houdt vast aan correctie voor de grote volumedaling",
            "Belooft een concrete berekening met een datum"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoe verschil-in-verschillen werkt en waarom je een vergelijkingslijn nodig hebt.",
      "terms": [
        {
          "term": "Verstorende factor",
          "def": "Iets anders dan je project dat in dezelfde periode het resultaat beïnvloedt, zoals volume of seizoen."
        },
        {
          "term": "Verschil-in-verschillen",
          "def": "De verandering op jouw lijn min de verandering op een vergelijkbare lijn zonder project."
        },
        {
          "term": "Parallelle trend",
          "def": "De aanname dat beide lijnen zonder project ongeveer hetzelfde verloop zouden hebben gehad."
        },
        {
          "term": "Normaliseren",
          "def": "Omrekenen naar een vaste eenheid, zoals per 1.000 stuks, zodat een ander volume de vergelijking niet vertekent."
        },
        {
          "term": "Hawthorne-effect",
          "def": "Beter werken alleen omdat er aandacht is; het oorspronkelijke bewijs wordt betwist."
        }
      ]
    },
    {
      "id": "pm.close.claim",
      "gist": "Een claim die standhoudt is geannualiseerd op de mediaan, onderscheidt eenmalig van terugkerend, rekent netto en geeft een bandbreedte met aannames.",
      "title": "Een claim die standhoudt",
      "pre": [
        {
          "q": "De nieuwe dagelijkse review levert 10.000 euro per maand aan extra output op en kost 3.000 euro per maand aan tijd van mensen. Wat zet je in het eindrapport als opbrengst per jaar?",
          "options": [
            "120.000 euro bruto, want de reviewtijd is tijd die mensen toch al maken",
            "36.000 euro, want de kosten van de review zijn het enige dat zeker is",
            "156.000 euro, want de review voorkomt ook elders in de fabriek kosten",
            "84.000 euro netto, met de bruto berekening van 120.000 euro ernaast"
          ],
          "answer": "84.000 euro netto, met de bruto berekening van 120.000 euro ernaast",
          "why": "Netto is 10.000 − 3.000 = 7.000 euro per maand, 84.000 per jaar. Reviewtijd is echte tijd van echte mensen; met de bruto som ernaast kan de controller het narekenen."
        }
      ],
      "parts": [
        {
          "id": "annualise",
          "title": "Omrekenen naar een jaar",
          "teach": [
            "Na acht weken wil de sponsor een jaarbedrag. Dat omrekenen heet annualiseren (annualising): een effect uit een paar weken omrekenen naar een jaar. Gebruik de mediaan van alle weken na de verandering, niet de beste weken. En reken met het aantal weken dat de fabriek echt draait, niet met 52.",
            "Corrigeer voor het seizoen. Tien weken in een rustige zomer zeggen weinig over een druk najaar: als het effect meegroeit met het volume, rek je de zomerweken niet zomaar door naar het hele jaar."
          ],
          "why": [
            "Een jaar bestaat uit gewone en uit beste weken. Reken je met de beste weken, dan overschat je het jaar, en weken dat de fabriek dicht is leveren niets op.",
            "Het effect van een maatregel hangt vaak af van hoeveel er te doen is. In een rustige periode is er minder om te verbeteren of te verkopen, dus de uitkomst verschilt per seizoen."
          ],
          "simpler": [
            "Denk aan het uitrekenen van hoe ver je in een jaar komt met wandelen. Neem je je beste dag als maatstaf en tel je ook de dagen mee dat je thuisblijft, dan kom je veel te ver uit. Rekenen met een gewone dag en echte wandeldagen is eerlijker.",
            "Denk aan een ijscoman die in een regenachtige week weinig verkoopt. Zijn jaaromzet reken je niet uit door die ene week door te trekken. Zomer en winter zijn andere weken."
          ],
          "ask": [
            "r1",
            "c2"
          ]
        },
        {
          "id": "oneoff",
          "title": "Eenmalig of terugkerend",
          "teach": [
            "Stel dat je project twee dingen oplevert: 80.000 euro minder voorraad en 20.000 euro per jaar minder overwerk. De voorraad maakt één keer geld vrij: een eenmalig effect (one-off effect). Minder overwerk komt elk jaar terug, net als een ploeg minder. Een investering die niet meer nodig is, is weer eenmalig. Dat verschil is de eerste vraag van de controller. Tel de twee nooit op tot één jaarbedrag. Zet ze apart in je eindrapport, elk op een eigen regel."
          ],
          "why": [
            "Een voorraad die je één keer verlaagt, hoef je niet nog eens te verlagen: het geld komt één keer vrij. Minder overwerk bespaart elk jaar opnieuw loon."
          ],
          "simpler": [
            "Denk aan een huishouden dat een oude auto verkoopt en ook elke maand minder aan abonnementen betaalt. Het geld van de auto komt één keer binnen. De lagere abonnementen merk je elk jaar. Zet je ze samen in één jaarbedrag, dan lijkt het alsof de auto elk jaar geld oplevert."
          ],
          "ask": [
            "r5",
            "c0"
          ]
        },
        {
          "id": "net",
          "title": "Netto en terugverdientijd",
          "teach": [
            "Reken netto. De netto opbrengst (net benefit) is de bruto opbrengst min wat de nieuwe werkwijze blijvend kost: de dagelijkse review van een kwartier met vijf mensen, een extra sensor, licenties. Zo staat er geen opbrengst die in werkelijkheid weer wegvloeit.",
            "Dan de terugverdientijd (payback period): de projectkosten gedeeld door de netto opbrengst per maand. Hij zegt na hoeveel maanden het project zichzelf heeft terugbetaald. Bij de afsluiting reken je hem opnieuw uit, met gemeten cijfers in plaats van de schatting van het begin. Bij een klein verbeterproject hopen veel managers op minder dan een jaar; elk bedrijf heeft zijn eigen norm."
          ],
          "why": [
            "Een nieuwe werkwijze kost elke week tijd of geld om hem in stand te houden. Wat de controller in de boeken ziet, is wat overblijft na die lopende kosten.",
            "Je wilt weten hoe lang het duurt voordat de opbrengst de investering heeft ingehaald. Delen door de maandelijkse netto opbrengst geeft dat aantal maanden."
          ],
          "simpler": [
            "Denk aan een winkel die meer klanten krijgt door een nieuw kassasysteem, maar daar elke maand een abonnement voor betaalt. De extra klanten zijn niet de winst. Wat overblijft na het abonnement is de winst.",
            "Denk aan een zonnepaneel dat elke maand een vast bedrag op de stroomrekening scheelt. Deel je de aanschafprijs door dat maandbedrag, dan weet je na hoeveel maanden het is terugverdiend."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een zuivelfabriek leverde het project in tien weken een mediaan van 6 extra draaiuren per week op lijn 2. De fabriek is uitverkocht; de controller waardeert een draaiuur op 400 euro dekkingsbijdrage. De fabriek draait 48 weken per jaar.\n\nDe nieuwe dagelijkse review kost vijf mensen een kwartier per dag, vijf dagen per week; een uur van die mensen kost 50 euro. Het project kostte 45.000 euro.",
            "ask": "Wat is de netto opbrengst per jaar, wat is de terugverdientijd, en hoe zet je het in het rapport?",
            "reveal": "Bruto: 6 × 48 = 288 uur × 400 = 115.200 euro per jaar. Lopende kosten: 5 × 0,25 uur × 5 dagen × 48 weken = 300 uur × 50 = 15.000 euro. Netto: ongeveer 100.000 euro per jaar, of zo’n 8.350 euro per maand.\n\nTerugverdientijd: 45.000 / 8.350 ≈ 5,4 maanden. In het rapport: “Netto 80.000 tot 110.000 euro per jaar, afhankelijk of de 6 uur ook in het drukke najaar standhoudt; terugverdiend in ongeveer een halfjaar.”"
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "range",
          "title": "Een bandbreedte met aannames",
          "teach": [
            "Geef een bandbreedte (range), geen schijnzeker getal: “tussen de 80.000 en 110.000 euro per jaar, waarschijnlijk rond de 100.000”, met de aannames erbij. Een bandbreedte laat zien wat je weet en wat nog van een aanname afhangt.",
            "Houd rekening met de aanloop: in het eerste jaar haal je vaak niet het volle effect, omdat het even duurt voordat iedereen de nieuwe werkwijze beheerst. Verwacht je in het eerste jaar maar een deel van het volle effect, dan vermenigvuldig je het volle jaarbedrag met dat deel."
          ],
          "why": [
            "Een schatting heeft altijd marge, omdat een aanname kan tegenvallen. Een bandbreedte laat de lezer die marge zien, in plaats van dat hij hem zelf moet raden.",
            "In het begin kent niet iedereen de nieuwe werkwijze goed. Het volle effect komt pas als hij vanzelf gaat."
          ],
          "simpler": [
            "Denk aan een routeplanner die een aankomsttijd met marge geeft, rond het middaguur met kans op file. Dat is eerlijker dan één exacte minuut, want files kun je niet voorspellen. De marge laat zien wat je niet weet.",
            "Denk aan een nieuwe medewerker die voor een volle baan wordt betaald. In de eerste maanden levert die nog niet het volle werk op, omdat er nog veel te leren valt. Reken je vanaf dag één met het volle werk, dan overschat je het eerste jaar."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "verdict",
          "title": "Bruto, netto en valkuilen",
          "teach": [
            "Waar experts over discussiëren: bruto of netto melden? Adviesbureaus noemen graag bruto; controllers willen netto. Kies netto en laat de bruto som zien.",
            "Typische fout: het effect van tien weken maal 52 doen, de lopende kosten vergeten en het eenmalige voorraadgeld erbij tellen. Dan staat er een getal dat bij de eerste vraag omvalt. Een scherpe vraag aan jezelf: “Welke aanname halveert dit getal als hij niet klopt?”"
          ],
          "why": [
            "Een bruto getal is groter en klinkt beter, maar de controller moet het naast de boeken kunnen leggen. Daar telt wat het bedrijf werkelijk overhoudt.",
            "Drie fouten stapelen zich op: te veel weken, te weinig kosten en geld dat maar één keer komt. Elke fout maakt het getal groter dan wat de boeken laten zien."
          ],
          "simpler": [
            "Denk aan een bruto- en een nettosalaris. De baas noemt het bruto bedrag, want dat klinkt groter. Wat je kunt uitgeven is het netto bedrag. De boekhouder kijkt naar wat er echt overblijft.",
            "Denk aan iemand die het jaarinkomen uitrekent door één goede maand door te trekken, de vaste lasten te vergeten en een erfenis erbij op te tellen. Dat getal klopt aan het eind van het jaar niet met de bankrekening."
          ],
          "ask": [
            "r4",
            "c3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Doe gewoon tien weken maal vijf, dan hebben we een jaarbedrag.”",
      "recall": [
        {
          "q": "Een project kostte 30.000 euro. De nieuwe werkwijze levert bruto 7.000 euro per maand op en kost blijvend 2.000 euro per maand aan extra overlegtijd. Wat is de terugverdientijd, in maanden?",
          "number": 6,
          "tolerance": 0.1,
          "unit": "maanden",
          "why": "Netto per maand: 7.000 − 2.000 = 5.000 euro. Terugverdientijd: 30.000 / 5.000.",
          "hint": "Trek eerst de lopende kosten van de maandelijkse opbrengst af."
        },
        {
          "kind": "best",
          "q": "Na acht weken vraagt de sponsor een jaarbedrag. De fabriek draait 46 weken per jaar en die acht weken vielen in een rustige zomer. Wat is de beste manier om het effect om te rekenen?",
          "options": [
            "De mediaan van de beste vier weken maal 46, want die tonen wat de lijn kan",
            "De mediaan van alle acht weken maal 46, met een correctie voor het rustige seizoen",
            "Het gemiddelde van de acht weken maal 52, want zo krijg je een heel jaar",
            "De mediaan van alle acht weken maal 46, zonder iets over het seizoen te zeggen"
          ],
          "answer": "De mediaan van alle acht weken maal 46, met een correctie voor het rustige seizoen",
          "close": "De mediaan van alle acht weken maal 46, zonder iets over het seizoen te zeggen",
          "why": "De mediaan van alle weken is eerlijk, 46 is het echte aantal draaiweken en de correctie haalt het zomerseizoen uit het bedrag. De laatste optie rekent de rustige zomerweken ongecorrigeerd door, dus het jaarbedrag klopt niet."
        },
        {
          "q": "De controller vraagt hoe zeker je jaarbedrag is. Het effect is gemeten op ongeveer 60.000 euro, maar het hangt af van het drukke najaar en de aanloop. Hoe presenteer je het?",
          "options": [
            "Als één bedrag van 60.000 euro, met de berekening in de bijlage",
            "Als het laagste bedrag dat je zeker weet, zonder de aannames erbij",
            "Als een bandbreedte van 45.000 tot 70.000 euro, met de aannames erbij",
            "Als een percentage van de nulmeting, zodat de controller het zelf in euro zet"
          ],
          "answer": "Als een bandbreedte van 45.000 tot 70.000 euro, met de aannames erbij",
          "why": "Een bandbreedte met aannames laat zien wat je weet en wat niet. De controller kan elke aanname zelf checken; een schijnzeker bedrag valt bij de eerste vraag om."
        },
        {
          "q": "Een project levert op een uitverkochte lijn 3 extra draaiuren per week op. Een draaiuur is 500 euro dekkingsbijdrage waard en de lijn draait 46 weken per jaar. Door de aanloop verwacht je in het eerste jaar 75% van het volle effect. Wat is de waarde in het eerste jaar, in euro?",
          "number": 51750,
          "tolerance": 100,
          "unit": "euro",
          "why": "Vol jaar: 3 × 46 × 500 = 69.000 euro. Eerste jaar: 0,75 × 69.000.",
          "hint": "Reken eerst de volle jaarwaarde uit en pas dan het aanlooppercentage toe."
        },
        {
          "q": "De sponsor wil op een slide “besparing: 150.000 euro per jaar”. Dat is het bruto bedrag; de nieuwe werkwijze kost blijvend 40.000 euro per jaar. Wat zet je in het eindrapport?",
          "options": [
            "Netto 110.000 euro per jaar, met de bruto som erbij",
            "Bruto 150.000 euro, want de kosten horen bij de lijn en niet bij het project",
            "Het gemiddelde van bruto en netto, zodat beide kanten zich kunnen vinden",
            "Bruto 150.000 euro, met de lopende kosten in een voetnoot"
          ],
          "answer": "Netto 110.000 euro per jaar, met de bruto som erbij",
          "why": "De controller legt het getal naast de boeken, en daar telt wat overblijft na de lopende kosten. De bruto som ernaast laat zien hoe je erbij kwam; een voetnoot of een gemiddelde verbergt de kosten."
        },
        {
          "q": "Je project levert 60.000 euro minder voorraad op en 15.000 euro per jaar minder overwerk. Hoe zet je dat in het eindrapport?",
          "options": [
            "Eén regel: 75.000 euro per jaar, dat is de totale besparing",
            "Eén regel: 75.000 euro in het eerste jaar, daarna niets meer",
            "Twee regels: 60.000 euro eenmalig en 15.000 euro per jaar terugkerend",
            "Het overwerk, want minder voorraad is geen echte besparing"
          ],
          "answer": "Twee regels: 60.000 euro eenmalig en 15.000 euro per jaar terugkerend",
          "why": "De voorraad maakt één keer geld vrij en het overwerk komt elk jaar terug. Bij elkaar optellen laat het jaarbedrag er groter uitzien dan het is."
        }
      ],
      "practice": [
        {
          "q": "Je project levert allerlei effecten op. Welke daarvan zijn eenmalig? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Minder overwerk",
            "Minder voorraad",
            "Een ploeg minder",
            "Een investering die niet meer nodig is",
            "Minder verloren klantminuten per jaar"
          ],
          "answers": [
            "Minder voorraad",
            "Een investering die niet meer nodig is"
          ],
          "why": "Wat je één keer vrijmaakt of niet hoeft uit te geven is eenmalig. Overwerk, een ploeg en klantminuten leveren elk jaar opnieuw iets op."
        },
        {
          "q": "Je wilt de terugverdientijd van een project uitrekenen. Zet de stappen in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De bruto opbrengst per maand bepalen",
            "De blijvende kosten per maand eraf halen",
            "De projectkosten delen door de netto opbrengst per maand",
            "De uitkomst in maanden melden, met de aannames erbij"
          ],
          "why": "Eerst reken je de netto opbrengst per maand uit, dan deel je de projectkosten daardoor, en dan meld je het aantal maanden met de aannames. Deel je door de bruto opbrengst, dan lijkt het project sneller terugverdiend dan het is."
        },
        {
          "q": "De sponsor wil een jaarbedrag na acht weken. Koppel elke manier van rekenen aan wat je er beter van maakt.",
          "kind": "match",
          "pairs": [
            [
              "Alle weken met 52 vermenigvuldigen",
              "Rekenen met het aantal weken dat de fabriek echt draait"
            ],
            [
              "De beste weken als basis nemen",
              "De mediaan van alle weken na de verandering nemen"
            ],
            [
              "Rustige zomerweken doortrekken naar het najaar",
              "Corrigeren voor het seizoen"
            ]
          ],
          "why": "Elke fout rekent het jaar te mooi uit: te veel weken, te beste weken, het verkeerde seizoen. De mediaan, de echte draaiweken en een seizoenscorrectie maken het eerlijk."
        },
        {
          "q": "Een collega rekent een jaarbedrag uit en de controller twijfelt. Welke fouten maken dat getal kwetsbaar? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De mediaan van de weken na de verandering gebruiken",
            "Het effect van tien weken met 52 vermenigvuldigen terwijl de fabriek 46 weken draait",
            "De lopende kosten van de nieuwe werkwijze weglaten",
            "Een bandbreedte met de aannames erbij geven",
            "Het eenmalige voorraadgeld bij het jaarbedrag tellen"
          ],
          "answers": [
            "Het effect van tien weken met 52 vermenigvuldigen terwijl de fabriek 46 weken draait",
            "De lopende kosten van de nieuwe werkwijze weglaten",
            "Het eenmalige voorraadgeld bij het jaarbedrag tellen"
          ],
          "why": "Te veel weken, vergeten lopende kosten en eenmalig geld in een jaarbedrag maken het getal te groot. De mediaan en een bandbreedte met aannames maken het juist verdedigbaar."
        }
      ],
      "situation": {
        "scene": "Je maakt het eindrapport bij een zuivelfabriek. Je manager heeft “besparing: 315.000 euro per jaar” in het concept gezet: 115.000 euro extra output, plus 200.000 euro minder voorraad. De lopende kosten van de dagelijkse review staan er niet in.",
        "ask": "Wat zeg je tegen je manager?",
        "model": "“De output is een mooi resultaat. Maar de 200.000 euro voorraad is eenmalig vrijgekomen geld, geen besparing per jaar, en de review kost blijvend ongeveer 15.000 euro. Ik zou twee regels maken: netto zo’n 100.000 euro per jaar, en eenmalig 200.000 euro minder voorraad. Dan houdt het stand als de controller ernaar kijkt.”",
        "rubric": [
          "Haalt eenmalig en terugkerend uit elkaar",
          "Rekent netto, met de lopende kosten erbij",
          "Stelt een concrete, verdedigbare formulering voor"
        ],
        "pushback": {
          "lines": [
            "“315.000 is een veel sterker verhaal. De klant wil weten wat hij voor zijn geld kreeg.”",
            "“Die lopende kosten zijn uren die ze toch al maakten. Waarom zouden we die aftrekken?”"
          ],
          "model": "“Hij krijgt het allebei te zien, alleen netjes gescheiden. Als de controller 315.000 per jaar narekent, valt het om, en dan twijfelt hij ook aan de 100.000. De reviewtijd is echte tijd van vijf mensen; ik laat de som zien en hij beslist. Ik pas het concept vandaag aan.”",
          "rubric": [
            "Erkent dat de klant moet zien wat hij kreeg",
            "Houdt vast aan het scheiden van eenmalig en per jaar, en aan netto",
            "Stelt voor de som te laten zien en het vandaag aan te passen"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit hoe je een projectresultaat naar een jaarbedrag omrekent dat de controller accepteert.",
      "terms": [
        {
          "term": "Annualiseren",
          "def": "Een effect uit een paar weken omrekenen naar een heel jaar, met de echte draaiweken en het seizoen erbij."
        },
        {
          "term": "Eenmalig effect",
          "def": "Een opbrengst die één keer telt, zoals geld dat vrijkomt uit minder voorraad."
        },
        {
          "term": "Netto opbrengst",
          "def": "De bruto opbrengst min wat de nieuwe werkwijze blijvend kost."
        },
        {
          "term": "Terugverdientijd",
          "def": "De projectkosten gedeeld door de netto opbrengst per maand of per jaar."
        },
        {
          "term": "Bandbreedte",
          "def": "Een laagste en hoogste waarde met de aannames erbij, in plaats van één schijnzeker getal."
        }
      ]
    },
    {
      "id": "pm.close.acceptance",
      "gist": "Spreek meetbare acceptatiecriteria vooraf af, laat de sponsor ze afvinken, en zet wat niet af is op een openpuntenlijst met eigenaar.",
      "title": "Formele acceptatie",
      "pre": [
        {
          "q": "Wanneer spreek je acceptatiecriteria af, de meetbare voorwaarden die zeggen dat het project klaar is?",
          "options": [
            "Aan het eind van het project, als je weet wat er bereikt is",
            "Aan het begin van het project, vastgelegd in de projectopdracht",
            "Halverwege, zodra het team de details van de oplevering kent",
            "Bij de ondertekening, samen met de sponsor in het afsluitende overleg"
          ],
          "answer": "Aan het begin van het project, vastgelegd in de projectopdracht",
          "why": "Criteria die je aan het eind afspreekt worden een onderhandeling; aan het begin zijn ze een doel. De projectopdracht is de korte schriftelijke afspraak over doel, scope en rollen."
        }
      ],
      "parts": [
        {
          "id": "criteria",
          "title": "Criteria vooraf afspreken",
          "teach": [
            "Een project moet de afzeggingen verlagen: geplande klussen die op het laatst worden geschrapt. Wanneer is het klaar? Zeg je dat niet vooraf, dan geldt: zonder criteria eindigt het project als iemand er moe van wordt. Acceptatiecriteria zeggen wanneer het project klaar is. Spreek ze aan het begin af, in de projectopdracht (project charter): de korte schriftelijke afspraak over doel, scope (wat erbinnen valt en wat niet), rollen en planning.",
            "Een goed criterium is meetbaar en heeft een periode en een plek, zodat je het kunt afvinken. Bijvoorbeeld: “Afzeggingen onder de 8% gedurende zes weken op rij in de pilotregio, de kleine eerste proef; gereedheidscheck in gebruik in alle regio’s; eigenaar getraind.” “De planners hebben meer grip” kun je niet afvinken. Schrijf ook op wie tekent."
          ],
          "why": [
            "Wie vooraf niet zegt wanneer het klaar is, laat elk einde onderhandelbaar. Een afspraak aan het begin is een doel; aan het eind wordt het een discussie over wat er nog bij moet.",
            "Een criterium dat je kunt meten, controleert iedereen op dezelfde manier. Een gevoel, zoals “meer grip”, leest iedereen anders, dus je kunt er niet over tekenen."
          ],
          "simpler": [
            "Denk aan een verbouwing waarbij je vooraf met de aannemer afspreekt wat klaar is: de keuken werkt, het stucwerk is af, de kranen lekken niet. Zonder dat lijstje is de klus pas klaar als iemand er genoeg van heeft.",
            "Denk aan een recept dat zegt: bak tot goudbruin, niet tot het je goed lijkt. Goudbruin kan iedereen controleren, lekker niet. Zo hoort een criterium te zijn: iets wat je kunt afvinken."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "signoff",
          "title": "De ondertekening",
          "teach": [
            "Zijn de criteria nagelopen, dan tekent de sponsor. De ondertekening is het formele ja van de sponsor, de manager die eigenaar is van het project en het betaalt. Loop elk criterium met hem door, met het bewijs op één A4: gehaald, deels gehaald of niet gehaald. Dan een handtekening, of een bevestiging per mail.",
            "Formele acceptatie beschermt beide kanten: de klant weet wat hij gekregen heeft, en jij kunt afsluiten en factureren. Zonder dat kan de laatste 10% van een project maanden blijven hangen. In DMAIC valt de ondertekening in Control, vlak voor het sluitingsbesluit."
          ],
          "why": [
            "De sponsor betaalt het project en beslist erover. Pas als hij zegt dat de criteria gehaald zijn, is het project voor de klant ook echt af.",
            "Een handtekening legt vast dat beide kanten hetzelfde zien: dit is geleverd en dit was afgesproken. Daardoor kan het project dicht en de rekening de deur uit."
          ],
          "simpler": [
            "Denk aan de oplevering van een nieuwbouwwoning. Je loopt met de bouwer door het huis, punt voor punt, en tekent pas als de lijst klopt. Die handtekening is het formele ja.",
            "Denk aan een kwitantie bij een aankoop. De verkoper weet dat er betaald is, de koper weet wat hij heeft gekocht. Zonder kwitantie blijft het in de lucht hangen."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "open",
          "title": "De openpuntenlijst",
          "teach": [
            "Niet alles zal perfect zijn. Gebruik een openpuntenlijst. Zet op een rij wat er nog ligt: punt, eigenaar, datum. Die eigenaar zit in de lijnorganisatie: de gewone hiërarchie die het dagelijkse werk draait, in tegenstelling tot het tijdelijke projectteam. Accepteer het project met open punten in plaats van te wachten tot alles af is. Punten bij de lijn overleven de overdracht; punten bij “het project” sterven als het stopt."
          ],
          "why": [
            "Een punt zonder eigenaar blijft liggen, omdat niemand zich verantwoordelijk voelt. En een project stopt: een punt dat bij het project blijft, verdwijnt mee."
          ],
          "simpler": [
            "Denk aan een verhuizing waarbij de laatste dozen nog niet zijn uitgepakt. Je zet erop wie ze uitpakt en wanneer, en je verhuist toch al. Staat er geen naam op, dan staan de dozen er over een jaar nog."
          ],
          "example": {
            "kind": "worked",
            "text": "Bij een kabelfabrikant stond in de projectopdracht: leverbetrouwbaarheid (het deel van de orders dat op de beloofde datum de deur uit gaat) minstens 90% gedurende acht weken; een wekelijks planningsoverleg geleid door de planningsmanager; het capaciteitsmodel, een rekenblad met benodigde tegenover beschikbare uren, gedocumenteerd en uitgelegd aan beide planners.\n\nIn het afsluitende overleg laat je één A4 zien: leverbetrouwbaarheid 91 tot 94% gedurende negen weken (gehaald), planningsmanager zit voor sinds week 7 (gehaald), model gedocumenteerd maar nog niet uitgelegd aan de tweede planner (deels gehaald).\n\nDe sponsor vraagt naar een koppeling met de verkoopprognose, die nooit in scope was. Je zegt: “Goed idee; ik zou het op de openpuntenlijst voor IT zetten.” Open punten: tweede planner trainen (planningsmanager, 15 mei), koppeling verkoopprognose (IT-lead, beoordelen vóór juni). Hij tekent."
          },
          "pictures": [
            {
              "id": "pm.close.acceptance.page",
              "alt": "Tabel met de A4 van het afsluitende overleg: per criterium het bewijs en of het gehaald, deels gehaald of niet gehaald is."
            }
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "outcome",
          "title": "Output, uitkomst en nieuwe wensen",
          "teach": [
            "Waar experts over discussiëren: accepteer je op output of op uitkomst (outcome)? Output is wat je opleverde, zoals een getraind team of een nieuwe check. De uitkomst is het effect, zoals minder afzeggingen, en dat zie je vaak pas na maanden. De projectmethode PRINCE2 sluit af op output en plant later een batenreview: een controle of de beloofde voordelen er zijn. Veel sponsors willen juist de uitkomst in de criteria. Een werkbaar midden: output, plus een paar weken data, plus een reviewdatum over drie tot zes maanden.",
            "Klanten rekken de ondertekening soms met nieuwe wensen. Zeg: “Laten we het toetsen aan de criteria die we in maart afspraken. Die nieuwe wensen zijn goed; ze gaan op de lijst voor de lijn of een vervolgproject.” Zijn er nooit criteria afgesproken, neem dat dan eerlijk op je en spreek ze nu af, vóór de laatste week. Een scherpe vraag voor de kick-off, het eerste projectoverleg: “Wat moet je zien om hiervoor te tekenen?”"
          ],
          "why": [
            "Output zie je op de dag van oplevering, de uitkomst pas als het werk een tijd draait. Alleen op output afsluiten zegt nog niet of het werkt; op uitkomst wachten houdt het project open.",
            "Een nieuwe wens bestond niet toen de criteria werden afgesproken. Neem je hem mee, dan schuift het einde op; zet je hem op een lijst, dan krijgt hij toch een eigenaar."
          ],
          "simpler": [
            "Denk aan een fietsenmaker die een nieuwe ketting monteert. Dat de ketting erop zit, zie je meteen: dat is output. Of hij na maanden nog goed loopt, weet je pas later: dat is de uitkomst.",
            "Denk aan een restaurant waar een gast bij de rekening nog een nagerecht bestelt. De kok zegt: de rekening is al klaar, het dessert komt op een nieuwe bon. De wens is welkom, maar de afgesproken maaltijd blijft wat hij was."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Voordat we tekenen, kun je nog even naar de prognose kijken?” De prognose is de verkoopverwachting (forecast); die hoorde nooit bij het afgesproken werk.",
      "recall": [
        {
          "q": "Je schrijft de acceptatiecriteria voor een project dat afzeggingen moet verlagen. Welke is een goed criterium?",
          "options": [
            "“De planning is beter en de planners zeggen dat ze meer grip hebben.”",
            "“De eindgebruikers zijn tevreden over de nieuwe werkwijze in de pilotregio.”",
            "“Het project is goed gegaan, volgens de sponsor en het hele projectteam.”",
            "“Afzeggingen onder de 8% gedurende zes weken op rij in de pilotregio.”"
          ],
          "answer": "“Afzeggingen onder de 8% gedurende zes weken op rij in de pilotregio.”",
          "why": "Het is meetbaar, heeft een periode en een plek, en laat geen ruimte voor discussie. De andere drie zijn gevoel of oordeel: je kunt niet afvinken of ze gehaald zijn."
        },
        {
          "q": "Eén van de vier criteria is maar deels gehaald: de handleiding is geschreven, maar de nachtploeg is er nog niet in getraind. De sponsor wil tekenen. Wat doe je?",
          "options": [
            "De acceptatie uitstellen tot de nachtploeg is getraind, zodat er niets blijft liggen",
            "Accepteren met een openpuntenlijst: het punt, een eigenaar in de lijn en een datum",
            "Het criterium als gehaald afvinken, want de handleiding is er en het meeste werk is gedaan",
            "Het criterium uit de acceptatie halen en apart als vervolgproject voorstellen"
          ],
          "answer": "Accepteren met een openpuntenlijst: het punt, een eigenaar in de lijn en een datum",
          "why": "Open punten met een eigenaar in de lijnorganisatie sluiten het project af zonder de losse eindjes kwijt te raken. Wachten op perfect laat de laatste 10% maanden hangen."
        },
        {
          "q": "De klant komt vlak voor de ondertekening met een nieuwe wens. Wat zeg je?",
          "options": [
            "“Prima, dat nemen we nog mee voor de ondertekening, dan tekent u straks met uw wens erin.”",
            "“Die wens is mooi, maar ondertekend wordt wat we hebben afgesproken, dus daar beginnen we niet aan.”",
            "“Laten we het toetsen aan de afgesproken criteria; deze wens gaat op de lijst voor de lijn of een vervolg.”",
            "“Dan stel ik voor dat we de ondertekening een maand uitstellen en de criteria opnieuw met u doornemen.”"
          ],
          "answer": "“Laten we het toetsen aan de afgesproken criteria; deze wens gaat op de lijst voor de lijn of een vervolg.”",
          "why": "Je houdt je aan de afspraak en neemt de wens toch serieus: hij krijgt een eigenaar op de lijst. Erbij nemen schuift de einddatum op; afwijzen laat de klant met zijn wens zitten."
        },
        {
          "q": "De sponsor vraagt waarom je zo hecht aan een formele ondertekening. Waarom beschermt formele acceptatie beide kanten?",
          "options": [
            "De klant weet wat hij gekregen heeft, en jij kunt het project afsluiten en factureren",
            "Wat de klant na de ondertekening nog wil, valt buiten het project en is vervolgwerk",
            "De klant krijgt de zekerheid dat de open punten nog door het project worden opgelost",
            "De sponsor en de projectleider delen daarna samen de verantwoordelijkheid voor de baten"
          ],
          "answer": "De klant weet wat hij gekregen heeft, en jij kunt het project afsluiten en factureren",
          "why": "Duidelijkheid over wat er geleverd is, sluit het project voor beide netjes af. Open punten gaan juist naar de lijn, niet terug naar het project."
        }
      ],
      "practice": [
        {
          "q": "Je schrijft de acceptatiecriteria voor een project. Welke zijn goede criteria? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De planners zeggen dat ze meer grip hebben",
            "Afzeggingen onder de 8% gedurende zes weken op rij in de pilotregio",
            "Het project is goed gegaan volgens het team",
            "Leverbetrouwbaarheid, het deel van de orders dat op tijd de deur uit gaat, minstens 90% gedurende acht weken",
            "De planningsmanager zit het wekelijkse planningsoverleg voor, sinds week 7"
          ],
          "answers": [
            "Afzeggingen onder de 8% gedurende zes weken op rij in de pilotregio",
            "Leverbetrouwbaarheid, het deel van de orders dat op tijd de deur uit gaat, minstens 90% gedurende acht weken",
            "De planningsmanager zit het wekelijkse planningsoverleg voor, sinds week 7"
          ],
          "why": "Een goed criterium is meetbaar en heeft een periode of een duidelijk moment, zodat je het kunt afvinken. “Meer grip” en “goed gegaan” zijn gevoel en geven alleen discussie."
        },
        {
          "q": "Het project is bijna klaar. Zet de stappen van de acceptatie in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De criteria meetbaar afspreken in de projectopdracht",
            "Elk criterium met het bewijs op één A4 doornemen: gehaald, deels gehaald of niet gehaald",
            "Wat nog openligt op de openpuntenlijst zetten, met eigenaar en datum",
            "De sponsor laten tekenen of per mail bevestigen"
          ],
          "why": "Eerst spreek je af wanneer het klaar is, dan loop je dat met bewijs na, dan leg je vast wat nog ligt en dan tekent de sponsor, met de open punten erbij."
        }
      ],
      "situation": {
        "scene": "Je zit bij een levensmiddelenfabriek. Je project loopt over twee weken af. Je beseft dat de acceptatiecriteria nooit zijn opgeschreven; bij de kick-off, het eerste projectoverleg, zei de sponsor alleen “de lijnefficiëntie verbeteren”.",
        "ask": "Wat doe je?",
        "model": "Het op me nemen en het nu oplossen. Een half uur met de sponsor plannen: “We hebben nooit precies opgeschreven wanneer dit project klaar is; dat had ik moeten doen. Dit stel ik voor, op basis van waar we naartoe gewerkt hebben: OEE, het deel van de geplande tijd dat de lijn op volle snelheid goed product maakt, boven de 70% gedurende vier weken op lijn 1 en 2, en de ploegleiders draaien de dagelijkse review.” Afspreken, en dan de ondertekening voorbereiden met bewijs en een openpuntenlijst.",
        "rubric": [
          "Neemt verantwoordelijkheid voor de ontbrekende criteria",
          "Stelt concrete, meetbare criteria voor op basis van het echte doel",
          "Bereidt de ondertekening voor met bewijs en een openpuntenlijst"
        ],
        "pushback": {
          "lines": [
            "“Waarom het nu nog formeel maken? Iedereen ziet dat de lijn beter loopt. Laten we het niet bureaucratisch maken.”",
            "“Als je nu criteria opschrijft, lijkt het alsof je de doelpalen verzet om er zelf goed uit te komen.”"
          ],
          "model": "“Nu ziet iedereen het, en over een halfjaar weet niemand meer wat we hebben afgesproken. Ik wil niks verzetten: ik zet op één A4 wat we bij de start hebben gemeten en wat nu, en jij checkt of het eerlijk is. Zullen we het donderdag doorlopen?”",
          "rubric": [
            "Erkent het zichtbare resultaat en zijn zorg",
            "Houdt vast aan een opgeschreven, afgesproken acceptatie",
            "Stelt een korte, concrete stap voor waar hij zelf over gaat"
          ]
        }
      },
      "sayIt": "Leg een nieuwe projectleider in 60 seconden uit waarom je acceptatiecriteria aan het begin afspreekt en hoe de ondertekening werkt.",
      "terms": [
        {
          "term": "Acceptatiecriteria",
          "def": "Meetbare voorwaarden, aan het begin afgesproken, die zeggen wanneer het project klaar is."
        },
        {
          "term": "Projectopdracht",
          "def": "De korte schriftelijke afspraak bij de start over doel, scope, rollen en planning."
        },
        {
          "term": "Ondertekening",
          "def": "De formele bevestiging van de sponsor dat het project geaccepteerd is."
        },
        {
          "term": "Openpuntenlijst",
          "def": "Wat er nog ligt, elk punt met een eigenaar in de lijn en een datum."
        },
        {
          "term": "Lijnorganisatie",
          "def": "De gewone hiërarchie die het dagelijkse werk draait, in tegenstelling tot het tijdelijke projectteam."
        },
        {
          "term": "Batenreview",
          "def": "Een geplande check, maanden na de afsluiting, of de beloofde baten echt binnengekomen zijn."
        }
      ]
    },
    {
      "id": "pm.close.closeout",
      "gist": "Sluit urencode en inkooporders, stuur de eindfactuur, bewaar het archief bij de klant en verwijder persoonsgegevens die je niet meer nodig hebt.",
      "title": "Administratief afsluiten",
      "pre": [
        {
          "q": "Voor je analyse heb je per operator bijgehouden hoe vaak hij een storing meldde, met naam. Het project is afgerond. Wat doe je met die gegevens?",
          "options": [
            "Verwijderen of anoniem maken, en de opgetelde cijfers bewaren",
            "Op je laptop bewaren, voor het geval een volgend project het nodig heeft",
            "Zeven jaar bewaren in het archief, net als de facturen van het project",
            "In het projectarchief bij de klant zetten, zodat de analyse later na te rekenen is"
          ],
          "answer": "Verwijderen of anoniem maken, en de opgetelde cijfers bewaren",
          "why": "Persoonsgegevens mag je niet langer bewaren dan nodig is voor het doel waarvoor je ze verzamelde. Opgetelde cijfers zonder namen kun je wel archiveren; de zeven jaar geldt voor financiële stukken."
        }
      ],
      "parts": [
        {
          "id": "checklist",
          "title": "De afsluitchecklist",
          "teach": [
            "Na de ondertekening is het project nog niet dicht. Er volgt administratief werk dat makkelijk blijft liggen. Werk met een afsluitchecklist (close-out checklist): een vaste lijst van wat er dicht moet, elk punt met een eigenaar en een datum. Meestal kost dat een paar uur, verspreid over twee weken.",
            "Begin met de uren. Sluit de urencode, het nummer waarop mensen hun projecturen boeken, zodat niemand er na de afsluiting nog op boekt. Een code die open blijft, trekt vanzelf uren aan van werk dat het project niet meer bestelde."
          ],
          "why": [
            "Afsluiten is saai werk waar niemand je toe dwingt. Een vaste lijst met een eigenaar per punt maakt van wat anders vanzelf blijft liggen een afspraak.",
            "Zolang de code open staat, boekt iemand er uren op, ook voor werk dat het project niet besteld heeft. Dan klopt de eindafrekening niet meer."
          ],
          "simpler": [
            "Denk aan een kok die na de service de keuken afsluit met een vaste lijst: gas dicht, koeling gecontroleerd, afval buiten. Staat er bij elk punt wie het doet, dan blijft er niets achter.",
            "Denk aan een bankrekening die je na het afbetalen van een lening niet opheft. Er kan nog steeds een afschrijving op komen. Pas als de rekening dicht is, weet je zeker dat er niets meer bijkomt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "invoice",
          "title": "Eindfactuur en inkooporders",
          "teach": [
            "Ook de rekening hoort bij afsluiten. Stuur de eindfactuur (final invoice): het laatste deel van het afgesproken bedrag, plus de wijzigingen die de sponsor schriftelijk goedkeurde, en niks wat hij nooit zag. Stel: een vast bedrag van 30.000 euro in drie gelijke termijnen. Twee zijn betaald. De sponsor keurde schriftelijk een extra regio van 3.000 euro goed. Dan factureer je 10.000 plus 3.000 euro.",
            "Sluit ook de openstaande inkooporders, de bestellingen bij leveranciers, zodat er geen rekeningen meer binnenkomen voor een project dat dicht is. Meld de teamleden en hun leidinggevenden de einddatum, zodat ze weer volledig ingepland kunnen worden."
          ],
          "why": [
            "De klant betaalt wat is afgesproken en wat hij zelf goedkeurde. Een post die hij nooit zag, kan hij terecht weigeren, en dan blijft de hele factuur hangen.",
            "Een bestelling die openstaat, levert later een rekening op voor een project dat al dicht is. Teamleden die niet weten dat het project eindigt, blijven gereserveerd en zijn niet inzetbaar."
          ],
          "simpler": [
            "Denk aan een garage: de rekening is de afgesproken prijs plus extra werk waar je vooraf ja tegen zei. Een post waar je nooit akkoord op gaf, betaal je niet zonder gedoe.",
            "Denk aan een hotelreservering die je vergeet te annuleren. Je krijgt later toch een rekening, en de kamer was al die tijd bezet. Een project dat dicht is moet ook zijn reserveringen opzeggen."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "archive",
          "title": "Archief en bewaartermijn",
          "teach": [
            "Dan het projectarchief (project archive): één plek, bij de klant, met de projectopdracht, de acceptatiecriteria, de ondertekening, de definities van de meetwaarden, de ruwe data en het eindrapport. Niet op jouw laptop: daar vindt over een jaar niemand iets terug.",
            "Let op de bewaartermijn (retention period): hoe lang je een stuk moet of mag bewaren. Financiële stukken zoals facturen moeten in Nederland voor de belasting zeven jaar bewaard worden. Persoonsgegevens zijn het omgekeerde: die mag je volgens de AVG, de Europese privacywet, niet langer bewaren dan nodig is. Lijsten met namen van operators en hun storingen verwijder je of maak je anoniem; de opgetelde cijfers bewaar je."
          ],
          "why": [
            "Wie het project ná jou nodig heeft, zoekt bij de klant, niet in jouw bestanden. Een plek die van de klant is, blijft bestaan als jij weg bent.",
            "De wet zegt voor facturen hoe lang je ze minstens bewaart, en voor persoonsgegevens hoe lang je ze hoogstens bewaart. Dat zijn twee tegengestelde regels: de belasting wil bewijs, privacy wil minder gegevens."
          ],
          "simpler": [
            "Denk aan de papieren van een huis: het eigendomsbewijs, de bouwtekeningen, de garantiebewijzen. Je bewaart ze in een map van het huis, niet bij de aannemer thuis, zodat de volgende bewoner ze kan vinden.",
            "Denk aan een bon uit de winkel en de gastenlijst van een feest. De bon bewaar je voor het geval de belasting erom vraagt. De gastenlijst gooi je weg als het feest voorbij is, want je hebt hem niet meer nodig."
          ],
          "pictures": [
            {
              "id": "pm.close.closeout.retention",
              "alt": "Tabel met bewaartermijnen: financiële stukken zoals facturen zeven jaar, persoonsgegevens verwijder je of maak je anoniem en de opgetelde cijfers bewaar je."
            }
          ],
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "lastday",
          "title": "Toegang en je laatste dag",
          "teach": [
            "Toegang intrekken (revoking access) hoort er ook bij: pasjes, IT-accounts, gedeelde mappen en de Teams-groep van het project. Doe het zelf op de laatste dag, niet als IT het een halfjaar later ontdekt.",
            "Typische fout: de urencode blijft open, en drie maanden later staan er 60 uur op van mensen die “nog even iets voor het project deden”. Of de definitie van stilstand zat alleen in jouw hoofd. Sluit af met mensen: een bedankmail aan het team en hun leidinggevenden, met wat ieder bijdroeg. Een scherpe vraag voor je laatste dag: “Kan iemand over een jaar vinden hoe we stilstand hebben gedefinieerd?”"
          ],
          "why": [
            "Een pasje of account dat nog werkt, geeft toegang zonder dat iemand nog verantwoordelijk is. Alleen jij weet welke toegang je kreeg, dus jij trekt hem in op de laatste dag.",
            "Een open code trekt werk aan dat niemand meer controleert, en een definitie die alleen in jouw hoofd zit, is weg zodra jij weg bent. Wat je opschrijft en overhandigt, blijft."
          ],
          "simpler": [
            "Denk aan de sleutel van een huis dat je hebt verhuurd. Als je vertrekt, geef je de sleutel terug. Laat je hem liggen, dan kan iemand later binnen zonder dat jij het weet.",
            "Denk aan een toneelstuk waarvan alleen de regisseur de volgorde van de scènes kent. Gaat de regisseur weg, dan weet niemand hoe het stuk loopt. Wat opgeschreven is, kan iemand anders overnemen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een project bij een netbeheerder is ondertekend. Je afsluitchecklist, met de PMO-lead, de leider van het projectbureau (project management office):\n\nUrencode dicht per vrijdag (PMO-lead). Eindfactuur: laatste termijn plus de goedgekeurde extra regio (jij, deze week). Teamleiders laten weten dat de twee planners vanaf maandag weer volledig in hun team zitten (jij).\n\nArchief op de projectsite van de klant: projectopdracht, criteria, ondertekening, de definitie van “afzegging in de laatste week”, ruwe data en eindrapport (jij, donderdag). Lijsten met namen van monteurs uit de analyse verwijderd, opgetelde cijfers bewaard. Pasje en accounts ingeleverd op je laatste dag. Bedankmail aan het team en de teamleiders, met per persoon één zin over wat die bijdroeg."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laat die urencode maar even open staan, je weet nooit wat er nog komt.”",
      "recall": [
        {
          "q": "Het project is getekend en de klant heeft akkoord gegeven. Waarom sluit je de urencode van het project nog deze week?",
          "options": [
            "Omdat de klant na zijn akkoord geen uren meer wil vergoeden die erna nog worden geboekt",
            "Omdat de eindfactuur pas verstuurd kan worden als de urencode gesloten is",
            "Zodat niemand er nog uren op boekt voor werk dat het project niet meer bestelde",
            "Omdat het eindrapport pas klaar is als de uren van het team definitief vaststaan"
          ],
          "answer": "Zodat niemand er nog uren op boekt voor werk dat het project niet meer bestelde",
          "why": "Een open urencode trekt uren aan van werk dat geen project meer is, en dan klopt de eindafrekening niet."
        },
        {
          "q": "Je rondt een project af en de lijn moet over een jaar kunnen nagaan hoe er gemeten is. Waar bewaar je het projectarchief?",
          "options": [
            "In de mailboxen van het projectteam, die samen het projectarchief vormen",
            "Op één plek bij de klant: opdracht, criteria, ondertekening, definities, data, eindrapport",
            "Op je eigen laptop, zodat je het kunt sturen als iemand er een jaar later om vraagt",
            "In de gedeelde projectmap van je eigen bureau, waar je collega’s er ook bij kunnen"
          ],
          "answer": "Op één plek bij de klant: opdracht, criteria, ondertekening, definities, data, eindrapport",
          "why": "De lijn moet over een jaar kunnen nagaan wat er is afgesproken en hoe er gemeten is, ook als jij weg bent. Een map van je eigen bureau helpt de klant niet."
        },
        {
          "q": "Je rondt je analyse af. Welke bewaarregel geldt voor persoonsgegevens, zoals namen van monteurs bij hun storingen?",
          "options": [
            "Zeven jaar bewaren, net als facturen en andere financiële stukken in het archief",
            "Bewaren tot de klant erom vraagt en ze dan met het archief aan hem overdragen",
            "Bewaren in het archief zolang de lijn de analyse nog gebruikt voor haar werk",
            "Niet langer bewaren dan nodig: verwijderen of anoniem maken, cijfers blijven"
          ],
          "answer": "Niet langer bewaren dan nodig: verwijderen of anoniem maken, cijfers blijven",
          "why": "De AVG zegt dat persoonsgegevens niet langer bewaard worden dan nodig is voor het doel. De zeven jaar geldt voor financiële stukken."
        },
        {
          "q": "Een project had een vast bedrag van 48.000 euro, gefactureerd in vier gelijke termijnen. Drie termijnen zijn betaald. De sponsor keurde schriftelijk een extra regio goed voor 6.000 euro. Wat is de eindfactuur, in euro?",
          "number": 18000,
          "tolerance": 1,
          "unit": "euro",
          "why": "Eén termijn is 48.000 / 4 = 12.000 euro; de laatste staat nog open. Plus de goedgekeurde wijziging: 12.000 + 6.000.",
          "hint": "Reken eerst uit hoeveel van het vaste bedrag nog openstaat."
        },
        {
          "q": "Het project is klaar en jij hebt nog toegang tot de projectmap, de Teams-groep en een systeem van de klant. Wie trekt die toegang in en wanneer?",
          "options": [
            "Jij, zelf, op je laatste dag",
            "IT van de klant, zodra ze het merken",
            "De klant, bij de jaarlijkse controle van de accounts",
            "De toegang verloopt vanzelf zodra het project is afgesloten"
          ],
          "answer": "Jij, zelf, op je laatste dag",
          "why": "Alleen jij weet welke toegang je hebt gekregen, en op de laatste dag is het nog van jou. Wachten tot IT het merkt, laat een account maanden open staan."
        }
      ],
      "practice": [
        {
          "q": "Je rondt het project af en ruimt de stukken op. Koppel elk stuk aan wat je ermee doet.",
          "kind": "match",
          "pairs": [
            [
              "Facturen van het project",
              "Zeven jaar bewaren, voor de belasting"
            ],
            [
              "Lijst met namen van operators en hun storingen",
              "Verwijderen of anoniem maken"
            ],
            [
              "De opgetelde cijfers uit de analyse",
              "Bewaren in het archief"
            ],
            [
              "Je pasje en accounts",
              "Op je laatste dag inleveren en intrekken"
            ]
          ],
          "why": "Financiële stukken moet je lang bewaren, persoonsgegevens juist niet langer dan nodig, cijfers zonder namen mogen in het archief en je toegang trek je zelf in."
        },
        {
          "q": "Het is je laatste dag. Wat regel je dan zelf? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De urencode open laten, voor het geval er nog iets komt",
            "Pasje en IT-accounts inleveren en de toegang tot mappen en de Teams-groep intrekken",
            "Een bedankmail aan het team en hun leidinggevenden, met wat ieder bijdroeg",
            "Het archief op je laptop bewaren, zodat je er later bij kunt",
            "Controleren dat iemand over een jaar kan vinden hoe de meetwaarden zijn gedefinieerd"
          ],
          "answers": [
            "Pasje en IT-accounts inleveren en de toegang tot mappen en de Teams-groep intrekken",
            "Een bedankmail aan het team en hun leidinggevenden, met wat ieder bijdroeg",
            "Controleren dat iemand over een jaar kan vinden hoe de meetwaarden zijn gedefinieerd"
          ],
          "why": "Toegang, een bedankje en een vindbare definitie horen bij je laatste dag. Een open urencode trekt uren aan en een archief op je laptop is bij de klant niet te vinden."
        }
      ],
      "situation": {
        "scene": "Je laatste week bij een levensmiddelenfabriek. Je collega-consultant wil de ruwe data van de stilstandanalyse, met de namen van operators, op zijn laptop zetten “voor als we ooit een vergelijkbaar project doen”. De urencode van het project staat nog open.",
        "ask": "Wat zeg je tegen je collega?",
        "model": "“Goed dat je aan een volgend project denkt. Maar de namen mogen we niet zomaar houden; die zijn verzameld voor dit project. Ik zou de opgetelde cijfers en onze aanpak bewaren, zonder namen, en de ruwe data in het archief van de klant laten en daar de namen verwijderen. En laten we vandaag de urencode met de PMO-lead dichtzetten.”",
        "rubric": [
          "Erkent de bedoeling van de collega",
          "Legt uit dat persoonsgegevens niet langer bewaard worden dan nodig",
          "Stelt een concreet alternatief voor en sluit ook de urencode"
        ],
        "pushback": {
          "lines": [
            "“Niemand gaat dat ooit controleren. En het is toch nuttig?”",
            "“Die urencode kan best nog een maandje open, voor de laatste vragen.”"
          ],
          "model": "“Nuttig, ja, maar de operators gaven die data voor dit project, niet voor ons archief. De opgetelde cijfers zijn voor een volgend project net zo bruikbaar. En vragen na vandaag boeken we op de code voor nazorg, als de sponsor die wil. Ik regel het vanmiddag.”",
          "rubric": [
            "Erkent het nut van de data",
            "Houdt vast aan geen namen bewaren en de code sluiten",
            "Biedt een werkbaar alternatief voor latere vragen"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit wat er op een afsluitchecklist staat en waarom.",
      "terms": [
        {
          "term": "Afsluitchecklist",
          "def": "Een vaste lijst van wat na de ondertekening dicht moet, elk punt met een eigenaar en een datum."
        },
        {
          "term": "Eindfactuur",
          "def": "De laatste factuur: het resterende afgesproken bedrag plus schriftelijk goedgekeurde wijzigingen."
        },
        {
          "term": "Projectarchief",
          "def": "Eén plek bij de klant met de belangrijkste stukken en data van het project."
        },
        {
          "term": "Bewaartermijn",
          "def": "Hoe lang je stukken moet of mag bewaren; voor facturen in Nederland zeven jaar, voor persoonsgegevens niet langer dan nodig."
        },
        {
          "term": "Toegang intrekken",
          "def": "Pasjes, accounts en mappen van het project afsluiten op de laatste dag."
        }
      ]
    },
    {
      "id": "pm.close.stop",
      "gist": "Stop je voortijdig, maak dan de balans op, laat verzonken kosten buiten beschouwing en draag over wat bruikbaar is, elk stuk met een eigenaar.",
      "title": "Voortijdig stoppen",
      "pre": [
        {
          "q": "De stuurgroep stopt een project halverwege. De helft van de operators werkt al met de nieuwe omstelstandaard, de andere helft nog met de oude. Wat doe je voordat je weggaat?",
          "options": [
            "Met de eigenaar één werkwijze voor iedereen afspreken, oud of nieuw, en die vastleggen",
            "Beide standaarden documenteren en de keuze per ploeg aan de teamleiders overlaten",
            "De nieuwe standaard toch overal invoeren, want er is al zoveel werk in gestoken",
            "De nieuwe standaard overal weghalen, want een gestopt project mag niets achterlaten in de lijn"
          ],
          "answer": "Met de eigenaar één werkwijze voor iedereen afspreken, oud of nieuw, en die vastleggen",
          "why": "Twee standaarden naast elkaar is de gevaarlijkste toestand die een gestopt project kan achterlaten. Kies er samen met de eigenaar één, op basis van wat werkt, niet van wat er al is uitgegeven."
        }
      ],
      "parts": [
        {
          "id": "closing",
          "title": "Ordelijk stoppen",
          "teach": [
            "Een project om drie machines tot een cel samen te voegen stopt na vier maanden, omdat de productfamilie verhuist. Dat kan gebeuren: de lijn sluit, er komt een nieuwe eigenaar, of de businesscase, de onderbouwing waarom het project de kosten waard is, klopt niet meer. Of je stopt, besluit de stuurgroep: het overleg waar de sponsor en de managers het project sturen. Deze les begint ná dat besluit. Je sluit af zoals bij een gewoon einde: ordelijk. Dat heet voortijdige afsluiting (premature closure).",
            "Als junior besluit jij niet over stoppen. Jouw taak is een ordelijke afsluiting als het besluit er ligt. Maak eerst de balans op van al het werk: wat is af, wat is half af, waar is nooit aan begonnen? Pas als je dat weet, kun je beslissen wat er met elk stuk gebeurt."
          ],
          "why": [
            "Een project dat stopt, laat werk, afspraken en geld achter. Zonder afsluiting weet niemand van wie dat is, en blijft het in de lijn rondzwalken.",
            "Je kunt alleen kiezen wat te doen met half werk als je weet wat het is. De balans maakt zichtbaar wat af is, wat half af is en wat nooit begon."
          ],
          "simpler": [
            "Denk aan een huis waar de verbouwing halverwege stopt omdat het geld op is. De bouwer kan niet zomaar weglopen: die sluit af zoals bij een gewoon einde, met opruimen, een overdracht en een rekening.",
            "Denk aan een verhuizer die vóór het vertrek de inventaris opneemt: dit is ingepakt, dit staat half in dozen, hieraan is nog niet begonnen. Pas dan weet de verhuizer wat er nog moet gebeuren."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "safe",
          "title": "Een veilig stoppunt",
          "teach": [
            "Half werk is het risico. Een standaard die maar in de helft van de ploegen draait, of een half omgebouwde machine, is erger dan de oude of de nieuwe toestand. Breng daarom elk half af punt naar een veilig stoppunt (safe stopping point): een stabiele, vastgelegde toestand waarin de lijn zonder jou kan draaien. Soms betekent dat een klein stuk afmaken, soms terug naar de oude manier."
          ],
          "why": [
            "Mensen werken met wat ze kennen. Twee werkwijzen naast elkaar of een machine half omgebouwd laat ze raden wat geldt; een stabiele toestand laat de lijn zonder jou doordraaien."
          ],
          "simpler": [
            "Denk aan een weg die half is opgebroken. Een open sleuf zonder hek is gevaarlijker dan de oude weg of een nieuwe weg. Je dekt hem af of maakt hem af: een toestand waarin het verkeer veilig verder kan."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "sunk",
          "title": "Verzonken kosten",
          "teach": [
            "Let op dat de verzonken kosten (sunk costs) niet terugsluipen: geld dat al is uitgegeven en niet terugkomt, wat je ook kiest. “Laten we de cel in elk geval afmaken, de helft is al betaald” is zo’n redenering. Maak een stuk alleen af als het vanaf nu waard is wat het nog kost. Kost afmaken 3.000 euro en levert het 5.000 op, dan doe je het. Kost het 5.000 en levert het 3.000 op, dan laat je het liggen, ook als er al veel in zit.",
            "Waar experts over discussiëren: Annie Duke (Quit, 2022) zegt dat de meeste mensen te laat stoppen; anderen waarschuwen dat veel verbeteringen eerst een dip geven voordat ze werken. Bij de afsluiting is die discussie voorbij. De mensenkant: stoppen voelt als falen. Noem het een besluit, bedank het team, en vertel wat er van hun werk blijft. Een scherpe vraag voor je laatste dag: “Welk half af ding brengt de operators volgende maand in de war?”"
          ],
          "why": [
            "Het geld dat al is uitgegeven, komt niet terug, wat je ook kiest. Het kan de keuze dus niet veranderen; alleen wat afmaken nog kost en oplevert verschilt van laten liggen.",
            "Stoppen is een conclusie over eerder werk, en dat voelt als een oordeel over de mensen. Wie het besluit presenteert als een keuze op nieuwe informatie, maakt het veiliger voor het team."
          ],
          "simpler": [
            "Denk aan een bioscoopfilm waar je al kaartjes voor kocht en die meteen slecht blijkt. Het kaartje is betaald, of je nu blijft of niet. Je kiest op basis van wat de rest van de avond je waard is.",
            "Denk aan een sportteam waarvan het seizoen wordt stopgezet. De spelers voelen dat als falen. Een trainer die zegt wat er van hun spel blijft en waarom het besluit viel, helpt ze verder."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "money",
          "title": "Geld, overdracht en eindrapport",
          "teach": [
            "Dan het geld. Lees het contract: vaak staat er een beëindigingsclausule (early termination clause) in, die zegt wat de klant betaalt als een project voortijdig stopt, vaak het gedane werk plus een opzegtermijn. Sluit de urencode en stuur de eindfactuur volgens die clausule.",
            "Draag over wat bruikbaar is, elk stuk met een eigenaar: een standaard die ook op de oude machines werkt, data, een analyse. Schrijf een kort eindrapport: wat er wel en niet bereikt is, waarom het project stopte, en of een vooraf afgesproken stopvoorwaarde gehaald is, zoals “we stoppen als de kosten boven een grens uitkomen”. Van dat laatste leert de volgende businesscase het meest."
          ],
          "why": [
            "Het contract regelt wat er bij een voortijdig einde geldt, omdat het werk dan het afgesproken bedrag nog niet heeft verdiend. De clausule voorkomt een discussie achteraf.",
            "Wat niemand overneemt, verdwijnt met het project. Een stopvoorwaarde die je achteraf naloopt, laat zien of de grens vooraf goed was gekozen, dus daar leert de volgende businesscase van."
          ],
          "simpler": [
            "Denk aan een abonnement dat je halverwege opzegt. In de voorwaarden staat wat je nog betaalt, bijvoorbeeld de gebruikte maanden plus een opzegtermijn. Die regel lees je, je verzint hem niet.",
            "Denk aan een expeditie die ontdekt dat de berg te gevaarlijk is en omkeert. Ze nemen mee wat bruikbaar is, zoals kaarten en foto’s, en schrijven op waarom ze keerden. De volgende expeditie leert daarvan."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een metaalbewerker liep een project om drie machines tot een cel samen te voegen. Na vier maanden besloot het moederbedrijf de productfamilie over een halfjaar naar Polen te verhuizen, en de stuurgroep stopte het project.\n\nDe stand van het werk: twee van de drie machines staan al in de opstelling van de cel, de derde staat nog in de oude hal; de nieuwe instelstandaard wordt alleen in de dagploeg gebruikt; de 5S-indeling, een vaste plek voor elk gereedschap, is bij alle machines klaar. Het contract heeft een beëindigingsclausule.",
            "ask": "Hoe sluit je dit project ordelijk af?",
            "reveal": "Balans opmaken, dan per punt een veilig stoppunt. De cel: er wordt niets meer verplaatst; de twee verplaatste machines blijven staan, want terugzetten kost geld en de doorstroming werkt, en de routing in het planningssysteem wordt daarop aangepast. De instelstandaard: twee trainingen voor de nachtploeg, zodat in alle ploegen één standaard draait. De 5S-indeling is af: overdragen aan de teamleider.\n\nDan factureren volgens de beëindigingsclausule, een eindrapport van één A4 met waarom het stopte, en een korte terugblik. Aan het team: “Jullie standaard en de 5S blijven; alleen de cel gaat niet door.”"
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het is toch gestopt, waarom zouden we nog iets opschrijven?”",
      "recall": [
        {
          "q": "Na het stopbesluit zijn drie stukken werk half af. De instelstandaard afmaken kost 4.000 euro en levert in de maanden dat de lijn nog draait 10.000 euro op. De opstelling van de cel afmaken kost 6.000 euro en levert 5.000 euro op. De werkinstructies afmaken kost 2.000 euro en levert 3.000 euro op. Je maakt alleen de stukken af die het waard zijn. Wat is hun netto waarde samen, in duizenden euro?",
          "number": 7,
          "tolerance": 0.1,
          "unit": "duizend euro",
          "why": "Standaard: 10 − 4 = 6. Cel: 5 − 6 = −1, die laat je liggen. Werkinstructies: 3 − 2 = 1. Samen 6 + 1 duizend euro; wat al is uitgegeven telt niet mee.",
          "hint": "Trek per stuk de kosten van afmaken af van wat het oplevert, en laat de stukken weg die geld kosten."
        },
        {
          "q": "Je stopt een project midden in een ombouw van vier lijnen, nadat de stuurgroep dat heeft besloten. Welke eindtoestand van die ombouw is een veilig stoppunt?",
          "options": [
            "Twee lijnen op de nieuwe standaard en twee op de oude, met een planning voor later",
            "De toestand bij de laatste gefactureerde mijlpaal, ook als de lijnen daardoor verschillen",
            "De toestand waarin het budget op is en het stopbesluit officieel is genomen",
            "Een vastgelegde toestand waarin de lijnen volgens één werkwijze draaien, zonder het project"
          ],
          "answer": "Een vastgelegde toestand waarin de lijnen volgens één werkwijze draaien, zonder het project",
          "why": "Een veilig stoppunt is een stabiele, vastgelegde toestand waarin de lijn zonder jou kan draaien. Twee werkwijzen naast elkaar brengen de lijn in de war zodra jij weg bent."
        },
        {
          "q": "De klant wil de half gebouwde cel afmaken “omdat de helft toch al betaald is”. De stuurgroep heeft gestopt. Wat zeg je?",
          "options": [
            "“Afmaken is alleen verstandig als wat het nog kost vanaf nu waard is; wat al is uitgegeven telt niet mee.”",
            "“We maken hem af, want anders is het geld dat we tot nu toe uitgaven voor niets geweest.”",
            "“We maken niets meer af: een gestopt project laat het werk liggen zoals het ligt.”",
            "“We rekenen uit wat afmaken kost ten opzichte van wat het al heeft gekost en kiezen de goedkoopste route.”"
          ],
          "answer": "“Afmaken is alleen verstandig als wat het nog kost vanaf nu waard is; wat al is uitgegeven telt niet mee.”",
          "why": "Het geld dat al op is, komt hoe dan ook niet terug. Alleen wat afmaken nog kost en nog oplevert hoort in de keuze; de laatste optie rekent het uitgegeven geld nog steeds mee."
        },
        {
          "q": "De klant stopt na vier maanden een project dat voor negen maanden was afgesproken. Jij moet de eindfactuur opstellen. Welk deel van het contract zegt wat de klant nu betaalt?",
          "options": [
            "De projectopdracht, want daarin staan scope, rollen en planning van het project",
            "De businesscase, want daarin staat wat het project mocht kosten en opleveren",
            "De beëindigingsclausule, die zegt wat de klant betaalt als het voor het einde stopt",
            "De afspraken over het archief, want daarin staat hoe lang stukken blijven bestaan"
          ],
          "answer": "De beëindigingsclausule, die zegt wat de klant betaalt als het voor het einde stopt",
          "why": "De beëindigingsclausule zegt wat er na een voortijdige stop gefactureerd wordt, vaak het gedane werk plus een opzegtermijn. Wie besluit te stoppen, regelt de stuurgroep, niet het contract."
        },
        {
          "q": "De stuurgroep heeft besloten het project met de cel van drie machines te stoppen. Wat doe je als eerste?",
          "options": [
            "De verplaatste machines meteen terugzetten op de oude plek",
            "De balans opmaken: wat is af, wat is half af, waar is nooit aan begonnen",
            "De eindfactuur sturen zodat de rekening in elk geval klopt",
            "Uitzoeken wie verantwoordelijk is voor het stoppen, voor het eindrapport"
          ],
          "answer": "De balans opmaken: wat is af, wat is half af, waar is nooit aan begonnen",
          "why": "Eerst weten wat er ligt, dan kiezen per stuk. Terugzetten of factureren zonder balans kan werk wegdoen dat nog bruikbaar is."
        }
      ],
      "practice": [
        {
          "q": "Het project stopt midden in een ombouw. Welke eindtoestanden zijn een veilig stoppunt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De helft van de ploegen werkt met de nieuwe standaard, de rest met de oude",
            "De ploegen werken volgens dezelfde standaard, vastgelegd in een instructie",
            "Het budget is op en het stopbesluit staat in de notulen",
            "De lijn draait weer volgens de oude werkwijze, met het stopbesluit vastgelegd",
            "Een machine staat half omgebouwd en de afronding staat gepland voor later"
          ],
          "answers": [
            "De ploegen werken volgens dezelfde standaard, vastgelegd in een instructie",
            "De lijn draait weer volgens de oude werkwijze, met het stopbesluit vastgelegd"
          ],
          "why": "Een veilig stoppunt is een stabiele, vastgelegde toestand waarin de lijn zonder jou kan draaien. Twee werkwijzen naast elkaar, een lege portemonnee of een half omgebouwde machine zijn dat niet."
        },
        {
          "q": "De stuurgroep heeft gestopt. Zet de afsluiting in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De balans opmaken van het werk",
            "Elk half af stuk naar een veilig stoppunt brengen",
            "De urencode sluiten en factureren volgens de beëindigingsclausule",
            "Wat bruikbaar is overdragen, elk stuk met een eigenaar",
            "Een kort eindrapport schrijven met waarom het project stopte"
          ],
          "why": "Eerst weet je wat er ligt, dan maak je het stabiel, dan regel je het geld, dan draag je over wat blijft en pas dan schrijf je op wat er gebeurde."
        }
      ],
      "situation": {
        "scene": "Je zit bij een netbeheerder. De stuurgroep heeft je project voor een planningstool gestopt, omdat het hoofdkantoor één landelijk systeem kiest. Twee planners hebben er een halfjaar aan gewerkt. De sponsor zegt: “Laten we het gewoon stilletjes laten gaan. Geen eindrapport, geen terugblik; niemand wil erbij stilstaan.”",
        "ask": "Wat zeg je?",
        "model": "“Ik snap het, niemand wil er een groot ding van maken. Maar de planners verdienen het om het goed te horen, en hun werkafspraken en data zijn bruikbaar voor het nieuwe systeem. Ik stel één A4 voor: wat we bereikten, waarom we stoppen, wat naar het team van het hoofdkantoor gaat. Plus een korte terugblik van een uur, en jij vertelt het de planners deze week zelf.”",
        "rubric": [
          "Erkent de wens om het klein te houden",
          "Pleit voor een korte, ordelijke afsluiting met eindrapport en terugblik",
          "Laat de sponsor het team inlichten en draagt over wat bruikbaar is"
        ],
        "pushback": {
          "lines": [
            "“Een rapport over een project dat mislukt is? Daar doe je alleen mensen pijn mee.”",
            "“Het hoofdkantoor geeft toch niks om onze werkafspraken.”"
          ],
          "model": "“Het is niet mislukt, het is ingehaald, en dat staat er precies zo op. En niemand hoeft het over te nemen: ik bied de afspraken en data aan bij de projectleider van het hoofdkantoor, en willen ze het niet, dan blijft het in het archief. Eén A4 en één uur, meer niet. Zal ik donderdag een opzet hebben?”",
          "rubric": [
            "Erkent de zorg om mensen pijn te doen",
            "Houdt vast aan een kort eindrapport en een overdracht",
            "Stelt een kleine, concrete stap met een datum voor"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit hoe je een project ordelijk afsluit als de stuurgroep heeft besloten te stoppen.",
      "terms": [
        {
          "term": "Businesscase",
          "def": "De onderbouwing waarom een project de kosten en moeite waard is."
        },
        {
          "term": "Voortijdige afsluiting",
          "def": "Een project ordelijk afsluiten voordat het af is, nadat de stuurgroep heeft besloten te stoppen."
        },
        {
          "term": "Verzonken kosten",
          "def": "Geld en tijd die al zijn uitgegeven en niet terugkomen, wat je ook besluit."
        },
        {
          "term": "Veilig stoppunt",
          "def": "Een stabiele, vastgelegde toestand van half werk waarin de lijn zonder het project kan draaien."
        },
        {
          "term": "Beëindigingsclausule",
          "def": "Het deel van het contract dat zegt wat de klant betaalt als een project voor het einde stopt."
        }
      ]
    },
    {
      "id": "pm.close.registers",
      "gist": "Loop bij de afsluiting elk open risico langs: het vervalt, wordt een openstaand punt of gaat als restrisico met een eigenaar naar de lijn.",
      "title": "Registers en restrisico’s overdragen",
      "pre": [
        {
          "q": "Bij de afsluiting van een lijnverhuizing staat er nog een open risico: de schoonmaakvalidatie na een allergenenwissel, de check dat er geen sporen van bijvoorbeeld noten achterblijven, is nog niet herhaald op de nieuwe plek. Wat doe je ermee?",
          "options": [
            "Afsluiten met het project, want het risico hoort bij de verhuizing en die is klaar",
            "In het eindrapport noemen, zodat de sponsor ervan weet als hij het leest",
            "Overdragen aan het risicoregister van de lijn, met een eigenaar en een datum",
            "Het project openhouden tot de validatie op de nieuwe plek is herhaald"
          ],
          "answer": "Overdragen aan het risicoregister van de lijn, met een eigenaar en een datum",
          "why": "Een risico verdwijnt niet als het project stopt. In het register van de lijn heeft het een eigenaar die er na jou nog is."
        }
      ],
      "parts": [
        {
          "id": "lists",
          "title": "Drie lijsten van het project",
          "teach": [
            "Een project houdt drie lijsten bij. Het risicoregister (risk register): de lijst van risico’s met eigenaar en maatregel. Een issuelog (issue log): de lijst van problemen die nu spelen. En een besluitenlijst (decision log): wat er besloten is, door wie en waarom. Als het project stopt, sterven die lijsten mee, tenzij je ze bewust overdraagt.",
            "Het verschil tussen een risico en een issue: een risico kan nog gebeuren, een issue speelt al. De monteur die ziek kan worden is een risico; de monteur die ziek ís, is een issue. Hier gaat het om wat het project op papier nog openheeft."
          ],
          "why": [
            "Zo’n lijst houdt bij wat niemand uit het hoofd bijhoudt. Stopt het project, dan stopt degene die de lijst bijhield, en dan raakt de lijst verouderd.",
            "Een risico kun je nog voorkomen of verzachten. Een issue is al gebeurd, dus daarvoor los je het op."
          ],
          "simpler": [
            "Denk aan de papieren bij een gebouw: een lijst van gevaren die kunnen gebeuren, een lijst met wat nu kapot is en een logboek van besluiten. Verhuist de aannemer, dan moeten die papieren naar de beheerder, anders weet die niets.",
            "Denk aan een weerbericht. “Morgen kan het regenen” is een risico, “het regent nu” is een issue. Je plant anders voor wat kan gebeuren dan voor wat al gebeurt."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "risks",
          "title": "Open risico’s langslopen",
          "teach": [
            "Loop elk open risico langs en kies: vervalt het, wordt het een punt op de openpuntenlijst, of gaat het naar het risicoregister van de lijn, met een eigenaar? Vervallen is: het kan niet meer gebeuren, zoals een vergunning die binnen is. Een punt op de openpuntenlijst is een taak met een datum. Wat al op die lijst of in het register van de lijn staat, neem je niet nog eens over.",
            "Een restrisico (residual risk) is wat er overblijft na de maatregelen: de nieuwe werkwijze werkt, maar met nog maar één getrainde planner is ziekte een risico. Zeg dat hardop in de afsluiting. Een bekend restrisico dat niemand meer ziet, is het eerste wat misgaat."
          ],
          "why": [
            "Na het project heeft elk risico een van drie lotsbestemmingen: het kan niet meer gebeuren, het is een taak, of het blijft een mogelijkheid die iemand moet bewaken.",
            "Een maatregel haalt een risico zelden helemaal weg. Wat overblijft, is niet verdwenen, maar heeft geen eigenaar meer als niemand het noemt."
          ],
          "simpler": [
            "Denk aan het opruimen van een tijdelijk kantoor. Wat al weg is, hoeft nergens meer op een lijst. Wat nog moet gebeuren zet je op een taaklijst met een naam erbij. De rest geef je aan de beheerder.",
            "Denk aan een prik tegen griep. Je krijgt minder snel griep, maar de kans is niet nul. Dat kleine overgebleven risico weet je, en je houdt er rekening mee."
          ],
          "pictures": [
            {
              "id": "pm.close.registers.risk",
              "alt": "Boom van een open risico met drie uitgangen: het vervalt, wordt een punt op de openpuntenlijst, of gaat met een eigenaar naar het risicoregister van de lijn."
            }
          ],
          "example": {
            "kind": "faded",
            "text": "Een levensmiddelenfabriek heeft een inpaklijn verhuisd naar een nieuwe hal. Bij de afsluiting staan zeven risico’s open: (1) de oude transportband wordt pas in maart gesloopt; (2) de schoonmaakvalidatie na een allergenenwissel is nog niet herhaald; (3) een leverancier van een reserveonderdeel is failliet; (4) de verhuizing liep vertraging op door een late vergunning, inmiddels binnen; (5) maar één monteur kent de nieuwe besturing; (6) de vloercoating wordt in de zomer nagekeken; (7) een risico op uitloop van de verhuizing zelf.",
            "ask": "Wat doe je met elk van de zeven risico’s?",
            "reveal": "Vervallen: (4) de vergunning is binnen en (7) de verhuizing is klaar. Op de openpuntenlijst, als taak met een datum: (1) slopen in maart en (6) coating in de zomer.\n\nNaar het risicoregister van de lijn, elk met een eigenaar: (2) allergenen, bij de kwaliteitsmanager, met voorrang; (3) het reserveonderdeel, bij de onderhoudsmanager; (5) één monteur voor de besturing, een restrisico, bij de technische dienst. Dan gaan de besluitenlijst naar het archief en het afsluitingsbericht naar alle betrokkenen."
          },
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "decisions",
          "title": "Besluiten bewaren",
          "teach": [
            "De besluitenlijst gaat naar het archief, zodat de lijn later weet waarom iets zo is. Waarom staat de buffer op twee pallets? Waarom draait lijn 2 geen nachtdienst? Zonder die lijst wordt een goed besluit na een jaar teruggedraaid door iemand die de reden niet kent.",
            "De projectmethode PRINCE2 kent ook vervolgacties (follow-on action recommendations): voorstellen voor wat er na het project nog moet gebeuren, elk met een eigenaar bij de klant."
          ],
          "why": [
            "Een besluit blijft zichtbaar, maar de reden vergeet je het snelst. Zonder de lijst ziet een nieuwe manager alleen de uitkomst, en die lijkt dan willekeurig.",
            "Wat na het project nog moet, valt buiten het project. Zonder eigenaar bij de klant komt het niet terecht bij iemand die er ook echt aan kan werken."
          ],
          "simpler": [
            "Denk aan een verkeersbord langs de weg waar niemand weet waarom het er staat. Wie het weghaalt, kan een gevaar veroorzaken. Staat de reden in een boek, dan weet je of het weg kan.",
            "Denk aan een bouwer die na de oplevering adviseert het hout over een paar jaar te behandelen. Dat advies is pas iets waard als de huiseigenaar het in de agenda zet en zichzelf als uitvoerder ziet."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "closure",
          "title": "Het sluitingsbesluit",
          "teach": [
            "Formeel stelt de projectleider voor het project af te sluiten; de stuurgroep besluit. Daarna gaat een afsluitingsbericht (closure notification) naar iedereen die ermee te maken had: het project stopt, er worden geen kosten meer gemaakt, en dit zijn de eigenaren van wat openstaat. Ook IT, inkoop en financiën moeten het weten. In kleine verbeterprojecten kan dat één korte mail zijn, maar sla het niet over.",
            "Waar experts over discussiëren: veel lijnafdelingen hebben geen eigen risicoregister. Dan houdt de sponsor de restrisico’s, of komen ze als vast punt in het maandelijkse overleg van de lijn. Anderen vinden dat te zwaar voor een klein project. Een scherpe vraag in de laatste stuurgroep: “Welk risico van ons is vanaf maandag van wie?”"
          ],
          "why": [
            "Een project is een tijdelijke afspraak. Pas als de stuurgroep, die het ooit startte, het afsluit, weten iedereen dat het stopt en bij wie ze daarna terecht kunnen.",
            "Een restrisico zonder vaste plek blijft zweven. De sponsor of een vast overleg geeft het toch een vaste plek, ook al is dat lichter dan een eigen register."
          ],
          "simpler": [
            "Denk aan een school die het einde van het schooljaar officieel aankondigt. Pas dan weten alle ouders dat de lessen stoppen en bij wie ze terechtkunnen met vragen.",
            "Denk aan een gezin zonder eigen map met belangrijke papieren. Dan houdt één ouder ze bij, of ze staan elke maand op het lijstje van het gezinsoverleg. Een vaste plek met een naam is wat telt."
          ],
          "ask": [
            "r0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Het risicoregister? Dat was van het project. Het project is klaar.”",
      "recall": [
        {
          "q": "Je hebt als projectleider het laatste werkpakket afgerond en de eindfactuur is verstuurd, maar in PRINCE2 ligt de afsluiting nog open. Wie besluit nu dat het project echt wordt afgesloten?",
          "options": [
            "Jij, als projectleider, zodra je de afsluitchecklist hebt afgevinkt en de stukken zijn gearchiveerd",
            "De stuurgroep, die het project ook startte, op voorstel van jou als projectleider",
            "De controller van de klant, zodra de eindfactuur is betaald en de boeken kloppen",
            "Het team, in de terugblik, zodra de open punten zijn besproken en verdeeld"
          ],
          "answer": "De stuurgroep, die het project ook startte, op voorstel van jou als projectleider",
          "why": "De projectleider bereidt de afsluiting voor en stelt hem voor; de stuurgroep, die het project ook ooit startte, besluit."
        },
        {
          "q": "Bij de overdracht blijft één risico over: de nieuwe werkwijze werkt, maar alleen de dagploeg is erin getraind. Hoe behandel je dit bij de afsluiting?",
          "options": [
            "Als vervallen risico, want de maatregel, de training, is genomen",
            "Als issue in het issuelog, want het probleem speelt nu al",
            "Als beperking in het eindrapport zetten, zonder dat iemand er eigenaar van wordt",
            "Als restrisico met een eigenaar naar het register van de lijn, hardop gezegd"
          ],
          "answer": "Als restrisico met een eigenaar naar het register van de lijn, hardop gezegd",
          "why": "Een restrisico is wat overblijft na de maatregelen. Het gaat met een eigenaar naar de lijn en je zegt het hardop; een bekend risico dat niemand meer ziet, is het eerste wat misgaat."
        },
        {
          "q": "Een jaar na het project wil een nieuwe lijnmanager de buffer van twee pallets afschaffen. Hij kent de reden ervoor niet. Welk stuk moest daarvoor bij de afsluiting naar het archief?",
          "options": [
            "De besluitenlijst, met wat er besloten is, door wie en waarom",
            "Het issuelog, met de problemen die tijdens het project speelden",
            "De openpuntenlijst, met per punt een eigenaar en een datum",
            "Het afsluitingsbericht aan iedereen die met het project te maken had"
          ],
          "answer": "De besluitenlijst, met wat er besloten is, door wie en waarom",
          "why": "De reden achter een besluit is na een jaar vergeten. Wie de besluitenlijst kan nalezen, draait een goed besluit niet per ongeluk terug."
        },
        {
          "q": "Bij de afsluiting staan 12 risico’s open. Vijf vervallen omdat het werk klaar is. Drie staan al als taak op de openpuntenlijst. Eén staat al in het risicoregister van de lijn. De rest draag je over als nieuw risico aan het register van de lijn. Hoeveel risico’s zijn dat?",
          "number": 3,
          "tolerance": 0.1,
          "unit": "risico’s",
          "why": "12 − 5 vervallen − 3 al op de openpuntenlijst − 1 al in het lijnregister. Dubbel opnemen maakt het register alleen onoverzichtelijk.",
          "hint": "Tel af wat vervalt, wat al op de openpuntenlijst staat en wat de lijn al in haar register heeft."
        },
        {
          "q": "Je project houdt drie lijsten bij: een risicoregister, een issuelog en een besluitenlijst. Waar komt “de klant kan volgend jaar het budget voor nazorg schrappen” in?",
          "options": [
            "In de issuelog, want het is een probleem rond het budget",
            "In het risicoregister, want het kan nog gebeuren",
            "In de besluitenlijst, want iemand heeft besloten het budget vast te stellen",
            "In het eindrapport, want het hoort niet op een lijst"
          ],
          "answer": "In het risicoregister, want het kan nog gebeuren",
          "why": "Een risico kan nog gebeuren; een issue speelt al. Het schrappen van het budget is een mogelijkheid, dus het is een risico, en de lijst met eigenaar en maatregel is het register."
        }
      ],
      "practice": [
        {
          "q": "Je loopt de lijsten van het project na. Koppel elk voorbeeld aan de juiste lijst.",
          "kind": "match",
          "pairs": [
            [
              "De enige getrainde planner kan ziek worden en dan staat de planning stil",
              "Het risicoregister"
            ],
            [
              "De server van de klant ligt nu plat en blokkeert de test",
              "De issuelog"
            ],
            [
              "De buffer is op twee pallets gezet door de sponsor, omdat een leverancier onbetrouwbaar is",
              "De besluitenlijst"
            ]
          ],
          "why": "Wat nog kan gebeuren is een risico, wat nu speelt is een issue en wat is besloten, door wie en waarom, hoort in de besluitenlijst."
        },
        {
          "q": "Het project wordt afgesloten. Zet de stappen in de juiste volgorde.",
          "kind": "order",
          "items": [
            "Elk open risico langslopen: vervalt het, openpuntenlijst of register van de lijn",
            "De besluitenlijst naar het archief brengen",
            "De projectleider stelt voor het project af te sluiten",
            "De stuurgroep besluit tot afsluiting",
            "Het afsluitingsbericht naar iedereen die erbij betrokken was"
          ],
          "why": "Eerst maak je de lijsten rond, dan stelt de projectleider voor, dan besluit de stuurgroep en daarna weet iedereen het via het afsluitingsbericht."
        }
      ],
      "situation": {
        "scene": "Laatste stuurgroep van een SMED-project bij een zuivelfabriek; SMED is een methode om omstellen, het ombouwen van een lijn naar een ander product, korter te maken. Alles is groen. In het risicoregister staat nog: “Maar één ploegleider kan de nieuwe omstelstandaard trainen.” De sponsor wil het register sluiten “omdat alles werkt”.",
        "ask": "Wat zeg je in de stuurgroep?",
        "model": "“Het werkt, en dat is mooi. Er staat nog één restrisico open: maar één ploegleider kan de standaard trainen. Valt hij uit, dan zakt het bij nieuwe mensen weg. Ik stel voor dat de productiemanager het in zijn eigen register zet, met als actie een tweede trainer vóór juni. De besluitenlijst gaat naar het archief, en vrijdag stuur ik het afsluitingsbericht.”",
        "rubric": [
          "Erkent dat het resultaat er staat",
          "Benoemt het restrisico concreet, met het gevolg",
          "Wijst een eigenaar in de lijn aan en regelt archief en afsluitingsbericht"
        ],
        "pushback": {
          "lines": [
            "“Het is een klein risico. Daar hoeven we toch geen register voor op te tuigen?”",
            "“De productiemanager heeft al genoeg op zijn bord.”"
          ],
          "model": "“Klein, tot hij een maand ziek is in het drukke seizoen. Het is één regel in zijn register en één actie: een tweede trainer. Als dat te veel is, zet het dan als vast punt in jullie maandoverleg. Als het maar ergens staat waar het na vandaag nog wordt gezien.”",
          "rubric": [
            "Erkent dat het risico klein lijkt",
            "Houdt vast aan een eigenaar na het project",
            "Biedt een lichter alternatief zodat het toch geborgd is"
          ]
        }
      },
      "sayIt": "Leg een sponsor in 60 seconden uit wat er bij de afsluiting met de risico’s, de issues en de besluiten van een project gebeurt.",
      "terms": [
        {
          "term": "Issuelog",
          "def": "De lijst van problemen die nu spelen in het project, elk met een eigenaar."
        },
        {
          "term": "Besluitenlijst",
          "def": "Wat er in het project besloten is, door wie, wanneer en waarom."
        },
        {
          "term": "Restrisico",
          "def": "Het risico dat overblijft nadat de maatregelen zijn genomen."
        },
        {
          "term": "Vervolgacties",
          "def": "Voorstellen voor wat er na het project nog moet gebeuren, elk met een eigenaar bij de klant."
        },
        {
          "term": "Afsluitingsbericht",
          "def": "Het bericht aan alle betrokkenen dat het project stopt, met de eigenaren van wat openstaat."
        }
      ]
    },
    {
      "id": "pm.close.retro",
      "gist": "Een terugblik werkt als mensen zich veilig voelen en elke les een actie met eigenaar wordt; vraag wat het moeilijk maakte, niet wie.",
      "title": "Een terugblik waar mensen van leren",
      "pre": [
        {
          "q": "Wat gebeurt er in de praktijk met de meeste “lessons learned”-documenten, de verslagen van wat een project je leerde?",
          "options": [
            "Ze worden bij de start van het volgende project opgehaald en gebruikt",
            "Ze worden na het project nauwelijks meer gelezen en veranderen niets",
            "Ze worden door het bestuur samengevat tot beleid voor volgende projecten",
            "Ze worden door de lijn omgezet in acties met een eigenaar"
          ],
          "answer": "Ze worden na het project nauwelijks meer gelezen en veranderen niets",
          "why": "Lessen veranderen alleen iets als ze acties worden waar iemand eigenaar van is. Een verslag zonder eigenaar belandt in de la."
        }
      ],
      "parts": [
        {
          "id": "format",
          "title": "Een simpele terugblik",
          "teach": [
            "Een terugblik (retrospective, vaak “retro”) is een gestructureerde blik terug: wat herhalen we, wat veranderen we? Simpel format: teken een tijdlijn van het project op de muur en laat iedereen hoogte- en dieptepunten aangeven. Dan drie vragen: wat ging goed, wat niet, en wat doen we de volgende keer anders?",
            "Trek 60 tot 90 minuten uit, met het klantteam, niet alleen de consultants. Veel bedrijven noemen het een evaluatie of “lessons learned”. In DMAIC hoort de terugblik bij het eind van Control; een korte per fasepoort helpt ook."
          ],
          "why": [
            "Iedereen ziet het project vanuit zijn eigen hoek. Een tijdlijn op de muur zet die hoeken naast elkaar, zodat een gedeeld verhaal ontstaat in plaats van losse herinneringen.",
            "De mensen van de klant hebben het project van binnen meegemaakt en moeten straks met het resultaat verder. Zonder hen leer je alleen wat het bureau vond."
          ],
          "simpler": [
            "Denk aan een groep wandelaars die na een lange tocht samen de route op een kaart natekent. Ze wijzen aan waar het mooi was en waar het zwaar werd, en kiezen dan wat ze een volgende keer anders doen.",
            "Denk aan een voetbalteam dat na het seizoen de nabespreking doet met spelers én trainers. Laat je alleen de trainer praten, dan krijg je een scheef beeld van wat er op het veld gebeurde."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "safety",
          "title": "Veiligheid eerst",
          "teach": [
            "Psychologische veiligheid komt eerst: het gedeelde gevoel dat je iets kunt zeggen zonder gestraft of uitgelachen te worden. Mensen vertellen alleen wat er echt gebeurde als het veilig voelt. Begin als leider bij jezelf: noem één ding dat jij anders zou doen.",
            "Laat mensen eerst op post-its schrijven en dan praten, zodat de stille stemmen meetellen. Praat over wat er gebeurde en waarom, niet over wie faalde. Maakt de sponsor mensen stil, doe dan een aparte sessie zonder hem."
          ],
          "why": [
            "Wie bang is voor een reactie, zwijgt of vertelt de nette versie. Noemt de leider eerst een eigen fout, dan ziet de groep dat dit ongestraft kan en durven anderen het ook.",
            "Wie het eerst praat, stuurt de rest. Eerst schrijven haalt ieders mening op voordat de groep naar één verhaal trekt, en een baas in de kamer laat mensen hun woorden wegen."
          ],
          "simpler": [
            "Denk aan een klas waar de leraar zelf vertelt welke fout er vorig jaar werd gemaakt. Daarna steken leerlingen sneller hun vinger op met wat zij niet snapten, want het is veilig om het te zeggen.",
            "Denk aan een vergadering waar de voorzitter eerst iedereen een briefje laat invullen over een voorstel. Zo spreekt niet alleen de luidste. Zit de baas erbij en wordt iedereen stil, dan praat je beter zonder hem."
          ],
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "action",
          "title": "Van les naar actie",
          "teach": [
            "Maak van elke les een actie. “De communicatie kan beter” verandert niks. “Volgend project: de ploegleiders horen een week eerder over veranderingen dan de operators; eigenaar: de operations manager” wel.",
            "Kies er twee of drie, geen twintig, elk met een eigenaar en een moment waarop hij gebruikt wordt, zoals de volgende kick-off. Check later of dat ook gebeurde; anders belandt de lijst in de la met oude lessons learned."
          ],
          "why": [
            "Een les zonder eigenaar en moment is een wens: niemand weet wie het moet doen, dus gebeurt het niet. Een actie zegt wie wat wanneer doet.",
            "Met een lange lijst begint niemand echt, en niemand houdt hem bij. Een korte lijst die je later nakijkt wordt gedaan; een lange belandt in de la."
          ],
          "simpler": [
            "Denk aan goede voornemens. “Ik ga gezonder eten” gebeurt niet. “Elke woensdag kook ik groenten, en mijn partner houdt het bij” wel.",
            "Denk aan een boodschappenlijstje. Met een paar dingen erop kom je thuis met wat je nodig had. Met een lijst van een hele pagina vergeet je het meeste en leg je het briefje weg."
          ],
          "example": {
            "kind": "worked",
            "text": "Aan het eind van een project bij een netbeheerder houd je een terugblik van 75 minuten met zes mensen van de klant en je collega. Op de tijdlijn is het dieptepunt duidelijk: week 6 tot 9, toen de systeemtoegang te laat was.\n\nJe begint: “Eén ding dat ik anders zou doen: ik had het toegangsprobleem in week 3 moeten escaleren, bij de sponsor neerleggen, niet in week 6.” Daarna schrijft iedereen op post-its.\n\nThema’s: de pilot, de kleine eerste proef, werkte omdat twee planners hem mee ontwierpen; de buitendienst hoorde het te laat. Acties: bij de volgende uitrol zitten de teamleiders van de buitendienst vanaf week 1 in het ontwerp (eigenaar: hoofd uitvoering); IT-toegang wordt in de eerste week van elk project aangevraagd (eigenaar: de PMO-lead, die het projectbureau leidt)."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "blame",
          "title": "Schuld en neutraliteit",
          "teach": [
            "Waar experts over discussiëren. Norm Kerths “prime directive” (2001) vraagt iedereen aan te nemen dat mensen hun best deden met wat ze toen wisten. Critici zeggen dat je daarmee echte problemen kunt toedekken, zoals een manager die nooit besliste. Tweede discussie: moet de begeleider (facilitator), degene die de sessie leidt, neutraal zijn? Bij een gespannen project zeggen de meesten ja: vraag een collega van buiten het project, dan kun jij zelf meedoen.",
            "De mensenkant: een terugblik kan omslaan in schuldigen zoeken. Gaat het die kant op, stuur dan terug: “Laten we kijken naar wat het moeilijk maakte, niet naar wie.” Weet je niet hoe je een gespannen moment aanpakt, pauzeer dan en vraag de groep: “Wat hebben we nodig om hier veilig over te praten?” Een scherpe slotvraag: “Wat is het ene ding van vandaag dat jij echt anders gaat doen?”"
          ],
          "why": [
            "De prime directive neemt de angst weg dat een fout je persoonlijk wordt aangerekend, dus mensen praten eerlijker. Het onderzoek en de praktijk zijn verdeeld: de kritiek is dat een echt probleem zo ook buiten beeld kan blijven.",
            "Een groep die zich aangevallen voelt, gaat zich verdedigen. Kijk je naar wat het moeilijk maakte, dan blijft de aandacht bij oorzaken die je kunt veranderen."
          ],
          "simpler": [
            "Denk aan de nabespreking na een bijna-ongeluk in de luchtvaart. Je neemt aan dat de piloot zijn best deed en kijkt naar het systeem. Soms zit het probleem wel bij één persoon, en dat zie je zo niet.",
            "Denk aan huisgenoten die ruzie krijgen over wie de afwas liet staan. Vraag je wie het deed, dan verdedigen ze zich. Vraag je wat het moeilijk maakte, dan zoeken ze samen een oplossing."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Lessons learned? Die hebben we vorige keer ook opgeschreven. Er gebeurt nooit iets mee.”",
      "recall": [
        {
          "q": "Welke van deze lessen uit een terugblik is een actie geworden?",
          "options": [
            "“De communicatie tussen de ploegen kan de volgende keer beter.”",
            "“We moeten de volgende keer bij zo’n project meer tijd voor IT plannen, dat duurt vaak langer.”",
            "“De testomgeving wordt bij de volgende uitrol in week 1 geboekt; eigenaar: de teamleider test.”",
            "“De planners moeten de volgende keer eerder bij het ontwerp betrokken worden.”"
          ],
          "answer": "“De testomgeving wordt bij de volgende uitrol in week 1 geboekt; eigenaar: de teamleider test.”",
          "why": "Hij is concreet, heeft een eigenaar en een moment waarop hij gebruikt wordt. De andere drie zijn wensen zonder eigenaar of moment."
        },
        {
          "q": "Je leidt een terugblik met het klantteam. Hoe maak je als leider de sessie veilig?",
          "options": [
            "Zelf beginnen met één ding dat jij anders zou doen",
            "De sponsor de sessie laten openen om het belang te laten zien",
            "Eerst het projectverslag voorlezen zodat iedereen dezelfde feiten kent",
            "De lessen vooraf opschrijven en de groep laten reageren"
          ],
          "answer": "Zelf beginnen met één ding dat jij anders zou doen",
          "why": "Als de leider laat zien dat fouten toegeven veilig is, volgen anderen. Een sponsor die opent kan juist mensen stil maken."
        },
        {
          "q": "In een terugblik laat je mensen eerst op post-its schrijven en dan pas praten. Waarom?",
          "options": [
            "Het gaat sneller dan een rondje waarin iedereen om de beurt zijn zegje doet",
            "Je hebt dan meteen de post-its als verslag voor het eindrapport en de acties",
            "Zodat de stille stemmen meetellen en niet alleen de eerste spreker",
            "Mensen denken beter na als ze eerst een kwartier stil zijn"
          ],
          "answer": "Zodat de stille stemmen meetellen en niet alleen de eerste spreker",
          "why": "Eerst schrijven haalt ieders kijk op voordat de groep naar één verhaal trekt."
        },
        {
          "q": "De terugblik slaat om in schuldigen zoeken. Wat zeg je?",
          "options": [
            "“Laten we kijken naar wat het moeilijk maakte, niet naar wie het deed.”",
            "“Wie was daar verantwoordelijk voor, zodat we weten met wie we moeten praten?”",
            "“Laten we hier stoppen; dit is geen onderwerp voor een terugblik.”",
            "“Eens, dat was een mislukking, laten we eerlijk opschrijven wat er misging.”"
          ],
          "answer": "“Laten we kijken naar wat het moeilijk maakte, niet naar wie het deed.”",
          "why": "Het stuurt terug naar oorzaken, en daar zit het leren. Wie noemen maakt de volgende spreker voorzichtig."
        },
        {
          "q": "Je organiseert de terugblik aan het eind van een project. Wie nodig je uit?",
          "options": [
            "Het klantteam samen met de consultants",
            "De consultants onderling, zodat ze openlijk kunnen praten",
            "De sponsor en de directie, zodat de besluiten meteen kloppen",
            "De ploegleiders van de klant, zonder de consultants"
          ],
          "answer": "Het klantteam samen met de consultants",
          "why": "De mensen van de klant hebben het project van binnen meegemaakt en moeten met het resultaat verder. Zonder hen leer je maar de helft."
        }
      ],
      "practice": [
        {
          "q": "Zet de onderdelen van een terugblik in de juiste volgorde.",
          "kind": "order",
          "items": [
            "Een tijdlijn van het project tekenen en hoogte- en dieptepunten laten aangeven",
            "De drie vragen stellen: wat ging goed, wat niet, wat doen we anders",
            "De lessen omzetten in twee of drie acties, met eigenaar en moment",
            "Later nagaan of de acties zijn gebruikt"
          ],
          "why": "Eerst haal je de feiten op, dan trek je lessen, dan maak je daar acties van en pas daarna kun je nakijken of ze zijn gedaan."
        },
        {
          "q": "Welke acties zijn goed geformuleerd? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De communicatie moet de volgende keer beter",
            "Vóór de kick-off van een project krijgt het team een kort inwerkdocument; eigenaar: de projectleider",
            "De risicolijst wordt om de twee weken met de klant doorgenomen; eigenaar: de projectleider",
            "Er moet meer aandacht komen voor de planners",
            "We zouden dit eigenlijk vaker moeten doen"
          ],
          "answers": [
            "Vóór de kick-off van een project krijgt het team een kort inwerkdocument; eigenaar: de projectleider",
            "De risicolijst wordt om de twee weken met de klant doorgenomen; eigenaar: de projectleider"
          ],
          "why": "Een goede actie is concreet en heeft een eigenaar en een moment. De andere drie zijn wensen die niemand hoeft op te pakken."
        }
      ],
      "situation": {
        "scene": "Je rondt een project af bij een metaalbedrijf. De plantmanager, de baas van de hele vestiging, wil de terugblik zelf voorzitten. Vorige week vertelden twee teamleden je onder vier ogen dat zijn late besluiten het project vertraagden.",
        "ask": "Hoe zet je de terugblik op?",
        "model": "Ik zou de plantmanager voorstellen dat ik begeleid, zodat hij zelf kan meedoen. En ik zou een korte sessie met het team vooraf voorstellen, zonder hem, zodat ze vrijuit kunnen praten, en de thema’s daarna zonder namen in een gezamenlijke sessie brengen. Ook zou ik hem onder vier ogen vertellen dat besluitsnelheid naar voren kwam, zodat hij niet verrast wordt.",
        "rubric": [
          "Stelt een neutrale begeleider voor in plaats van de plantmanager",
          "Maakt een veilige ruimte waarin het team kan praten",
          "Bereidt de plantmanager onder vier ogen voor op gevoelige feedback"
        ],
        "pushback": {
          "lines": [
            "“Het is mijn fabriek en mijn project. Natuurlijk zit ik de terugblik voor.”",
            "“Als mensen iets over mij te zeggen hebben, kunnen ze dat recht in mijn gezicht zeggen.”"
          ],
          "model": "“Het is jouw project, en dat jij erbij bent doet ertoe. Als jij voorzit, wachten mensen eerst af wat jij vindt. Laat mij het begeleiden, en open jij met één ding dat je zelf anders zou doen. Dan durven de anderen het ook.”",
          "rubric": [
            "Erkent zijn eigenaarschap en zijn openheid",
            "Houdt vast aan een neutrale begeleider voor eerlijke inbreng",
            "Stelt een concrete rol voor hem voor die openheid uitlokt"
          ]
        }
      },
      "sayIt": "Leg een klantteam in 60 seconden uit hoe je een terugblik houdt die tot echte veranderingen leidt.",
      "terms": [
        {
          "term": "Terugblik",
          "def": "Een gestructureerde blik terug op het project om te leren wat je herhaalt en wat je verandert."
        },
        {
          "term": "Tijdlijn",
          "def": "Het project uitgezet in de tijd, met hoogte- en dieptepunten, als start voor het gesprek."
        },
        {
          "term": "Psychologische veiligheid",
          "def": "Het gedeelde gevoel in een groep dat je iets kunt zeggen of een fout kunt toegeven zonder gestraft of uitgelachen te worden."
        },
        {
          "term": "Begeleider",
          "def": "Degene die een sessie leidt en het proces bewaakt, zonder de inhoud te sturen."
        },
        {
          "term": "Actie",
          "def": "Een les die concreet is gemaakt, met een eigenaar en een moment waarop hij gebruikt wordt."
        }
      ]
    },
    {
      "id": "pm.close.yourself",
      "gist": "Reflecteer na elk project een uur op je eigen aandeel, vraag concrete feedback en bouw per project een casus van één A4 op.",
      "title": "Je eigen reflectie",
      "pre": [
        {
          "q": "Je wilt na het project van je klant weten wat je beter kunt doen. Welke feedbackvraag levert meestal het nuttigste antwoord op?",
          "options": [
            "“Wat vond je van mijn werk in het project en van de samenwerking, in het algemeen?”",
            "“Heb je nog feedback voor mij over hoe ik in dit project met jullie werkte?”",
            "“Was het in orde met hoe ik als adviseur in dit project met jullie werkte?”",
            "“Wat is één ding dat ik moet blijven doen en één ding dat ik anders moet doen?”"
          ],
          "answer": "“Wat is één ding dat ik moet blijven doen en één ding dat ik anders moet doen?”",
          "why": "Een concrete vraag krijgt een concreet antwoord; een algemene krijgt “prima”."
        }
      ],
      "parts": [
        {
          "id": "reflect",
          "title": "Terugkijken op jezelf",
          "teach": [
            "Reflectie betekent terugkijken op je eigen aandeel, niet op het project. Neem na elk project een uur voor jezelf. Drie vragen: wat ging goed dankzij wat ik deed, wat zou ik anders doen, en wat heb ik geleerd over klanten, methodes of mezelf? Schrijf het op. Over twee jaar vertelt het patroon over projecten heen je meer dan één project ooit kan."
          ],
          "why": [
            "Wat je niet opschrijft, vergeet je of kleur je achteraf. Een lijst per project laat zien wat steeds terugkomt, en dat zie je in één project niet."
          ],
          "simpler": [
            "Denk aan een hardloper die na elke training in een schrift noteert hoe het ging. Na een jaar ziet die dat het altijd te snel begint. Dat patroon zie je niet na één rondje."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "feedback",
          "title": "Feedback ophalen",
          "teach": [
            "Haal feedback op bij de klant en een collega. Stel een concrete feedbackvraag, persoonlijk of telefonisch, niet via een formulier: “Wat is één ding dat ik moet blijven doen? Eén ding dat ik anders moet doen?”",
            "Luister, bedank, en verdedig je niet. Verrast iets je, vraag dan om een voorbeeld: “Wanneer zag je dat?” Feedback die schuurt is vaak de nuttigste."
          ],
          "why": [
            "In een direct gesprek ziet iemand je reactie en krijgt hij ruimte voor een eerlijk, concreet antwoord. Een formulier of een zaal nodigt uit tot beleefde algemeenheden.",
            "Verdedigen laat de ander merken dat feedback gedoe kost, en dan houdt hij op. Een vraag om een voorbeeld laat zien dat je het wilt begrijpen, en levert meer op."
          ],
          "simpler": [
            "Denk aan een kapper die na het knippen vraagt: “Zit het zoals je wilt, of moet de zijkant korter?” Een concrete vraag in persoon levert een eerlijk antwoord. Een lang formulier krijgt beleefde antwoorden.",
            "Denk aan een kok die hoort dat de soep te zout is. Zegt hij “maar het recept klopt”, dan zegt de gast de volgende keer niets meer. Vraagt hij “bij welke hap merkte je het?”, dan weet hij wat hij moet doen."
          ],
          "ask": [
            "r3",
            "r0",
            "c1"
          ]
        },
        {
          "id": "casus",
          "title": "Je eigen casussen",
          "teach": [
            "Bouw je eigen verzameling op: per project één casus (case history) op één A4. Situatie, wat je deed, het resultaat in cijfers, wat je leerde. Laat vertrouwelijke klantdata weg.",
            "Gebruik het in je ontwikkelgesprek, het vaste gesprek met je manager over hoe je groeit; ter voorbereiding op de volgende klant; en om geloofwaardige verhalen te vertellen: “Bij een netbeheerder brachten we de afzeggingen in de laatste week van 18 naar 7% door…” Met concrete casussen bouw je als consultant vertrouwen op."
          ],
          "why": [
            "Een verhaal met situatie, aanpak en cijfers kun je navertellen en terugvinden, en je leert er iets van. Vertrouwelijke data laat je weg omdat het de afspraak met de klant schendt.",
            "Een casus met cijfers laat zien dat je iets kunt, zonder dat je erover opschept. Een concreet verhaal blijft hangen waar een algemene bewering verdwijnt."
          ],
          "simpler": [
            "Denk aan een kok die van elk gerecht dat hij maakte een kaartje bewaart: wat, hoe, en wat de gasten ervan vonden. Zo hoeft hij nooit opnieuw te bedenken hoe hij het deed.",
            "Denk aan een kleermaker die vertelt: “Vorige week verwerkte ik hetzelfde probleem aan een jas, zo.” Dat overtuigt meer dan “ik ben goed met jassen”."
          ],
          "example": {
            "kind": "worked",
            "text": "Na een project bij een metaalbedrijf neem je een uur. Ging goed: het koffiegesprek met de sceptische insteller, die de machines klaarmaakt, kreeg hem mee.\n\nAnders: vanaf week 2 wachtte ik drie weken met het escaleren van de IT-vertraging, omdat ik niet wilde overkomen alsof ik het niet aankon. Geleerd: senior klanten horen slecht nieuws liever vroeg.\n\nJe belt de plantmanager: “Eén ding dat ik de volgende keer anders moet doen?” Hij zegt: “Kom eerder naar me toe als iets vastzit. Ik hoor het liever in week 2.” Dezelfde boodschap.\n\nJe casus-A4: “Metaalbedrijf, weekplanning, leverbetrouwbaarheid 78 naar 91%; les: escaleren in week 2, niet in week 5.”"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "growth",
          "title": "Leren en blinde vlekken",
          "teach": [
            "Waar experts over discussiëren. Kolbs leercyclus (1984) zegt dat je pas van ervaring leert als je reflecteert, een conclusie trekt en het de volgende keer uitprobeert; zonder die laatste stap is reflecteren alleen herinneren. Marshall Goldsmith kiest liever “feedforward”: ideeën voor de toekomst in plaats van een oordeel over het verleden, want het verleden ga je verdedigen. Hoe dan ook: je blinde vlek, wat anderen in jou zien en jij niet, zie je alleen via anderen.",
            "De mensenkant: om feedback vragen voelt ongemakkelijk, zeker als het project zwaar was. Doe het toch; klanten waarderen het. Weet je niet waar je aan moet werken, vraag dan een senior collega die je aan het werk zag: “Wat zou mij effectiever maken bij een klant?” Typische fout: alleen reflecteren na slechte projecten. Goede projecten verbergen ook lessen. Een scherpe vraag aan jezelf: “Wat heb ik in dit project vermeden?”"
          ],
          "why": [
            "Terugkijken geeft een les, maar pas een ander gedrag de volgende keer maakt dat je er echt van leert. Kolb en Goldsmith verschillen: de een kijkt naar ervaring, de ander naar wat je nu kunt veranderen.",
            "Je ziet je eigen gedrag van binnenuit. Wat anderen opvalt, kun je alleen horen als je het vraagt, en dat vraagt moed omdat het ongemakkelijk voelt."
          ],
          "simpler": [
            "Denk aan iemand die na een wedstrijd de video terugkijkt maar nooit iets anders probeert. Hij weet het wel, maar verandert niets. Pas als hij de volgende keer iets anders speelt, leert hij.",
            "Denk aan de achterkant van je eigen hoofd. Je kunt hem niet zien zonder spiegel of een ander die het zegt. Zo zie je ook je blinde vlek alleen via een ander."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Je deed het prima. Misschien de volgende keer wat zelfverzekerder.” Zulke vage feedback vraagt om een doorvraag: “Wanneer kwam ik onzeker over?”",
      "recall": [
        {
          "q": "Een klant geeft je feedback die schuurt: je meldde slecht nieuws te laat. Wat doe je?",
          "options": [
            "Uitleggen waarom het zo ging, zodat de ander de feedback in context ziet",
            "Luisteren, bedanken en zo nodig om een voorbeeld vragen: “Wanneer zag je dat?”",
            "Er een week over nadenken en dan pas reageren, zonder verder te vragen",
            "Een collega om een tweede mening over de feedback vragen om te zien of het klopt"
          ],
          "answer": "Luisteren, bedanken en zo nodig om een voorbeeld vragen: “Wanneer zag je dat?”",
          "why": "Verdedigen stopt de feedback; nieuwsgierigheid levert je er meer van op."
        },
        {
          "q": "Je begint aan je casus-A4 van het project. Wat zet je erop?",
          "options": [
            "Je uren, je facturen en de afrekening met de klant, per project",
            "De slides en analyses van het project als bijlage, voor het geval iemand ze wil zien",
            "Vertrouwelijke klantdata, zodat je de analyse later kunt hergebruiken",
            "De situatie, wat je deed, het resultaat in cijfers en wat je ervan leerde"
          ],
          "answer": "De situatie, wat je deed, het resultaat in cijfers en wat je ervan leerde",
          "why": "Het geeft je een concreet verhaal om van te leren en om te vertellen. Vertrouwelijke data laat je weg."
        },
        {
          "q": "Een collega zegt dat een reflectie na één project te weinig oplevert om op te schrijven. Waarom schrijf je hem toch op?",
          "options": [
            "Omdat het eindrapport van de klant een stuk over jouw aandeel moet bevatten",
            "Omdat over meerdere projecten patronen zichtbaar worden waar je aan moet werken",
            "Omdat de lessen van het project dan vanzelf in de standaardaanpak van het bureau komen",
            "Omdat je manager het verlangt als bewijs dat je het project goed hebt afgerond"
          ],
          "answer": "Omdat over meerdere projecten patronen zichtbaar worden waar je aan moet werken",
          "why": "Eén project is een anekdote; terugkerende thema’s zijn je ontwikkelpunten."
        },
        {
          "q": "Je wilt feedback van de klant na afloop van het project. Hoe vraag je die het best?",
          "options": [
            "Persoonlijk of telefonisch, met één concrete vraag",
            "Met een online formulier van tien vragen na afloop van het project",
            "In de eindpresentatie, waar iedereen bij is en het team het hoort",
            "Via de sponsor, die het oordeel van de klantorganisatie voor je verzamelt"
          ],
          "answer": "Persoonlijk of telefonisch, met één concrete vraag",
          "why": "In een direct gesprek geven mensen eerlijkere en concretere feedback dan in een formulier of voor een zaal."
        },
        {
          "q": "Kolb zegt dat je pas van ervaring leert als je reflecteert én nog een stap zet. Welke stap?",
          "options": [
            "Een conclusie trekken en het de volgende keer uitproberen",
            "De ervaring navertellen aan collega’s tijdens de lunch",
            "Het project laten beoordelen door een onafhankelijke partij",
            "De reflectie op papier zetten en in het archief bewaren"
          ],
          "answer": "Een conclusie trekken en het de volgende keer uitproberen",
          "why": "Zonder die laatste stap is reflecteren alleen herinneren. Pas een ander gedrag de volgende keer maakt het leren."
        }
      ],
      "practice": [
        {
          "q": "Zet de stappen na een project in de juiste volgorde.",
          "kind": "order",
          "items": [
            "Een uur reflecteren op je eigen aandeel, met de drie vragen",
            "Feedback vragen bij de klant en een collega, persoonlijk of telefonisch",
            "Een casus-A4 schrijven met situatie, aanpak, resultaat en les",
            "De casus gebruiken in je ontwikkelgesprek en voor de volgende klant"
          ],
          "why": "Eerst kijk je zelf terug, dan haal je het beeld van anderen op, dan leg je het vast in een casus en daarna gebruik je die."
        },
        {
          "q": "Koppel elke situatie aan de beste reactie.",
          "kind": "match",
          "pairs": [
            [
              "De klant geeft feedback die schuurt",
              "Luisteren, bedanken en je niet verdedigen"
            ],
            [
              "De feedback verrast je",
              "Vragen om een voorbeeld: “Wanneer zag je dat?”"
            ],
            [
              "Je wilt feedback ophalen na het project",
              "Persoonlijk of telefonisch, met een concrete vraag"
            ]
          ],
          "why": "Verdedigen stopt de feedback, een vraag om een voorbeeld haalt meer op, en een persoonlijk gesprek met een concrete vraag geeft eerlijker antwoorden dan een formulier."
        }
      ],
      "situation": {
        "scene": "Je eerste project als leider, bij een netbeheerder, is net afgelopen. De resultaten waren goed, maar je weet dat de stuurgroepen (steering groups), de maandelijkse overleggen waarin de sponsor en managers besluiten nemen, rommelig waren en dat je je daar onzeker voelde. Je manager vraagt hoe het ging.",
        "ask": "Wat zeg en doe je?",
        "model": "“De resultaten waren goed: afzeggingen van 18 naar 7%. Wat ik wil verbeteren is hoe ik stuurgroepen leid; ik kreeg vaak geen besluiten. Wil je in mijn volgende project een keer meekijken bij een stuurgroep en me feedback geven?” Daarna stel ik de sponsor bij de klant dezelfde concrete vraag, en schrijf ik mijn casus-A4 met dit als les.",
        "rubric": [
          "Noemt eerlijk het resultaat en een concreet ontwikkelpunt",
          "Vraagt om concrete feedback of hulp op dat punt",
          "Schrijft de casus met de les erin"
        ],
        "pushback": {
          "lines": [
            "“De resultaten waren goed. Waarom focus je op de stuurgroepen? Pak die winst.”",
            "“Iedereen voelt zich de eerste keer onzeker. Dat komt met ervaring.”"
          ],
          "model": "“Ik ben blij met het resultaat. Juist de stuurgroepen wil ik beter doen, en alleen ervaring gaat dat niet regelen. Mag ik de volgende met jou voorbereiden, en wil je één keer meekijken en me na afloop twee punten geven?”",
          "rubric": [
            "Erkent het goede resultaat en de geruststelling",
            "Houdt vast aan het benoemen van zijn eigen ontwikkelpunt",
            "Stelt een concrete vraag om ondersteuning voor"
          ]
        }
      },
      "sayIt": "Leg een nieuwe consultant in 60 seconden uit hoe je na een project reflecteert en je eigen casusverzameling opbouwt.",
      "terms": [
        {
          "term": "Reflectie",
          "def": "Terugkijken op wat je deed, wat je zou veranderen en wat je leerde."
        },
        {
          "term": "Feedbackvraag",
          "def": "Een concrete vraag die uitnodigt tot een concreet, bruikbaar antwoord."
        },
        {
          "term": "Casus",
          "def": "Eén A4 per project: situatie, aanpak, resultaat, les."
        },
        {
          "term": "Ontwikkelgesprek",
          "def": "Een vast gesprek met je manager over hoe je groeit en waar je nu aan werkt."
        },
        {
          "term": "Blinde vlek",
          "def": "Iets wat anderen zien in hoe jij werkt, maar wat je zelf niet ziet."
        }
      ]
    },
    {
      "id": "pm.close.formats",
      "gist": "Een terugblik heeft vijf fases in vaste volgorde, van toon zetten tot afsluiten; het format voor het verzamelen kies je bij de groep.",
      "title": "Een terugblik ontwerpen",
      "pre": [
        {
          "q": "Je ontwerpt een terugblik van 90 minuten voor een team dat vooral wil praten over wat er misging. Hoe verdeel je de minuten over de vijf fases, in volgorde?",
          "options": [
            "10, 25, 25, 20 en 10 minuten, zodat er tijd is om te besluiten",
            "10, 50, 20, 5 en 5 minuten, zodat de verhalen genoeg ruimte krijgen",
            "30, 30, 10, 10 en 10 minuten, zodat de groep eerst goed landt",
            "15, 15, 15, 15 en 30 minuten, zodat de afsluiting de meeste tijd krijgt"
          ],
          "answer": "10, 25, 25, 20 en 10 minuten, zodat er tijd is om te besluiten",
          "why": "Verhalen ophalen vult makkelijk de hele tijd; dan eindigt de sessie zonder afspraken. Verdeel de tijd vooraf zodat er ruimte blijft voor het deel waar het om gaat: besluiten."
        }
      ],
      "parts": [
        {
          "id": "phases",
          "title": "De vijf fases",
          "teach": [
            "Een goede terugblik heeft een vaste opbouw. Esther Derby en Diana Larsen beschreven in Agile Retrospectives (2006) vijf fases: de toon zetten (set the stage), gegevens verzamelen, inzichten zoeken, besluiten wat je gaat doen, en afsluiten. Het boek komt van softwareteams die in korte werkrondes werken en na elke ronde een terugblik houden; de opbouw werkt ook aan het eind van een project. Verdeel de tijd vooraf. Voor 90 minuten bijvoorbeeld: 10, 25, 25, 20 en 10. Zo blijft er tijd over voor het deel waar het om gaat: besluiten."
          ],
          "why": [
            "Wie meteen besluit, kiest op het eerste verhaal. Een vaste volgorde laat eerst iedereen aan boord komen, dan feiten, dan begrip. De vooraf verdeelde tijd houdt ruimte vrij voor het besluit."
          ],
          "simpler": [
            "Denk aan een kookworkshop met een vaste gang: eerst even kennismaken, dan de ingrediënten neerleggen, dan uitzoeken wat samen past, dan beslissen wat er op tafel komt en dan opruimen. Met tijd per stap blijft er ruimte voor het koken zelf."
          ],
          "pictures": [
            {
              "id": "pm.close.formats.phases",
              "alt": "Stroomschema van de vijf fases van een terugblik van 90 minuten met hun minuten: de toon zetten 10, gegevens verzamelen 25, inzichten zoeken 25, besluiten 20, afsluiten 10."
            }
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "checkin",
          "title": "Check-in en 4L",
          "teach": [
            "De toon zet je met een check-in: een kort rondje waarin iedereen in één woord of zin zegt hoe hij erbij zit. Wie in de eerste vijf minuten iets zegt, praat later makkelijker mee.",
            "Voor het verzamelen kies je een format dat bij de groep past. De tijdlijn werkt bij lange projecten. Bij korte projecten werkt de 4L (4Ls) goed: wat vond je goed (liked), wat leerde je (learned), wat miste je (lacked), waar verlangde je naar (longed for). Het format wordt toegeschreven aan Mary Gorman en Ellen Gottesdiener."
          ],
          "why": [
            "Wie in de eerste minuten iets zegt, heeft de drempel al genomen. Daardoor is praten later minder spannend.",
            "De vier vragen halen op wat mensen goed vonden én wat ze misten. Zo verzamel je niet alleen het negatieve, en kun je aan de lange of korte vorm van het project kiezen wat past."
          ],
          "simpler": [
            "Denk aan een etentje waar iedereen bij binnenkomst één woord zegt over zijn dag. Daarna is niemand nog een vreemde, en praat het makkelijker.",
            "Denk aan een nagesprek na een toneelavond. Je vraagt wat men mooi vond, wat men leerde, wat er ontbrak en waar men meer van had gewild. Zo krijg je meer dan alleen kritiek."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "choose",
          "title": "Inzichten en stippenstemmen",
          "teach": [
            "Bij inzichten zoeken vraag je steeds “waarom?” en groepeer je de post-its in thema’s. Daarna kies je wat je aanpakt met stippenstemmen (dot voting): iedereen krijgt drie stippen en plakt ze bij de thema’s die hij het belangrijkst vindt. Zo kiest de groep, niet de luidste stem. Besluit over twee of drie acties, elk met een eigenaar en een moment."
          ],
          "why": [
            "Vraag je steeds waarom, dan kom je van wat er gebeurde bij wat het veroorzaakte. Bij stippen heeft iedereen evenveel stemmen, dus telt de luide stem niet zwaarder dan de stille."
          ],
          "simpler": [
            "Denk aan kinderen die met een paar stickers mogen kiezen welk uitje ze het leukst vinden. Ieder plakt evenveel, dus de stem van het luidste kind telt niet zwaarder."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "close",
          "title": "Afsluiten met ROTI",
          "teach": [
            "Sluit af met ROTI, return on time invested: iedereen geeft met zijn vingers een score van 0 tot 4 voor wat de sessie waard was voor de tijd. 0 is verspilde tijd, 2 is quitte, 4 is veel meer waard dan de tijd. Sommige teams gebruiken 1 tot 5. Vraag wie laag scoorde wat hij miste. Zo verbeter je ook je volgende terugblik. Een verwante vorm is de after-action review, een korte evaluatie vlak na een gebeurtenis."
          ],
          "why": [
            "Met vingers geeft iedereen tegelijk een score, zonder dat de eerste spreker het stuurt. Wie laag scoorde en vertelt wat hij miste, geeft je de verbeterpunten voor de volgende keer."
          ],
          "simpler": [
            "Denk aan een restaurantgast die bij het weggaan een cijfer geeft voor de maaltijd. De kok die doorvraagt bij een laag cijfer leert meer dan de kok die alleen het gemiddelde noteert."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "tension",
          "title": "Aanpassen op spanning",
          "teach": [
            "Waar experts over discussiëren: elke keer een nieuw format houdt de energie vast, zeggen sommigen; anderen zien het als speelgoed dat afleidt van de inhoud. Een vast skelet met een wisselend format is een gangbaar midden.",
            "Pas het aan op spanning. Is er onrust tussen groepen, laat dan eerst anoniem schrijven, en houd de sponsor tot het besluitdeel buiten de zaal. Een scherpe vraag bij het ontwerpen: “Welk gesprek moet hier gevoerd worden dat anders niet gebeurt?”"
          ],
          "why": [
            "Een nieuw format houdt aandacht vast, maar leidt af van de inhoud. Omdat het onderzoek hierover verdeeld is, kiezen veel mensen een vast skelet met een wisselend format.",
            "Anoniem schrijven haalt meningen op van mensen die zich niet durven uit te spreken in het bijzijn van de andere groep. Zonder de sponsor tot het besluit praten ze vrijer."
          ],
          "simpler": [
            "Denk aan een restaurant dat elke week een andere kaart maakt: de gasten blijven nieuwsgierig, maar de kok moet steeds opnieuw leren. Met een vast menu en wisselende gerechten krijg je beide.",
            "Denk aan een buurtvergadering waar bewoners van verschillende straten ruzie hebben. Laat je mensen eerst anoniem briefjes inleveren, dan zeggen ze wat ze echt vinden. De wethouder komt pas erbij als er gekozen wordt."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een verpakkingsbedrijf sluit je een project af waarin de dag- en de nachtploeg een nieuwe omstelstandaard invoerden. Je hebt 90 minuten met dertien mensen: zes van elke ploeg, plus de teamleider. Er is spanning: de dagploeg vindt dat de nacht de standaard niet volgt.",
            "ask": "Hoe ontwerp je de 90 minuten, fase voor fase?",
            "reveal": "Toon zetten, 10 minuten: check-in met één woord, en de afspraak dat het over het proces gaat, niet over wie. Verzamelen, 25 minuten: 4L op post-its, eerst ieder voor zich en zonder naam, gemengd opgehangen in plaats van per ploeg.\n\nInzichten, 25 minuten: thema’s maken in gemengde duo’s van dag en nacht. Besluiten, 20 minuten: stippenstemmen, drie stippen per persoon, en twee acties met een eigenaar. Afsluiten, 10 minuten: ROTI en vragen wat de laagste scores misten."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Weer een retro met post-its? Kunnen we niet gewoon even rondgaan wat er beter kan?”",
      "recall": [
        {
          "q": "Acht mensen geven aan het eind ROTI-scores op de schaal van 0 tot 4: 4, 3, 3, 2, 2, 2, 1 en 3. Wat is het gemiddelde?",
          "number": 2.5,
          "tolerance": 0.05,
          "unit": "punten",
          "why": "4 + 3 + 3 + 2 + 2 + 2 + 1 + 3 = 20; gedeeld door 8 mensen. Iets boven quitte: vraag wie 1 gaf wat hij miste.",
          "hint": "Tel alle scores op en deel door het aantal mensen."
        },
        {
          "q": "Je terugblik van 90 minuten heeft de gegevens verzameld: de hoogte- en dieptepunten hangen op de tijdlijn. Een teamlid zegt: “We weten genoeg, laten we acties kiezen.” Welke fase van Derby en Larsen komt daarna?",
          "options": [
            "Besluiten wat je gaat doen, want de feiten liggen nu op tafel",
            "Afsluiten met ROTI, want de gegevens zijn verzameld",
            "Inzichten zoeken: waarom gebeurde het en welke thema’s zitten erin",
            "De toon zetten met een check-in, zodat de groep erbij is"
          ],
          "answer": "Inzichten zoeken: waarom gebeurde het en welke thema’s zitten erin",
          "why": "Eerst iedereen erbij, dan feiten, dan begrijpen, dan pas kiezen. Wie eerder besluit, besluit op het eerste verhaal."
        },
        {
          "q": "Verkoop en planning zijn het oneens over wat de belangrijkste les is, en de luidste stem wint vaak. Waarvoor gebruik je stippenstemmen?",
          "options": [
            "Om te meten hoe belangrijk de groep het project en het team vindt",
            "Om de groep de thema’s te laten kiezen, zodat niet de luidste stem bepaalt wat je aanpakt",
            "Om te bepalen wie van de groep welke actie als eigenaar mee naar huis neemt",
            "Om aan het eind van de sessie te scoren hoeveel ze de groep waard was voor de tijd die het kostte"
          ],
          "answer": "Om de groep de thema’s te laten kiezen, zodat niet de luidste stem bepaalt wat je aanpakt",
          "why": "Iedereen heeft evenveel stippen, dus de stille stemmen tellen even zwaar mee. De tevredenheid meet je niet met stippen, de waarde van de sessie met ROTI."
        },
        {
          "q": "Je kiest voor een kort project de 4L als format om gegevens te verzamelen. Welke vier vragen stel je de groep?",
          "options": [
            "Wat ging goed, wat ging fout, wat veranderen we en wie doet dat",
            "Wat wil je houden, wat wil je stoppen, wat wil je beginnen en wat versnellen",
            "Wat vond je goed, wat niet goed, wat leerde je en wat doe je morgen anders",
            "Wat vond je goed, wat leerde je, wat miste je en waar verlangde je naar"
          ],
          "answer": "Wat vond je goed, wat leerde je, wat miste je en waar verlangde je naar",
          "why": "In het Engels: liked, learned, lacked, longed for. Het format haalt op wat je wilt houden en wat je volgende keer wilt."
        },
        {
          "q": "Verkoop en planning wantrouwen elkaar en jij leidt de terugblik. Wat doe je bij het verzamelen van gegevens?",
          "options": [
            "Eerst anoniem laten schrijven en de briefjes gemengd ophangen",
            "Iedere afdeling apart laten presenteren, zodat de ander het hoort",
            "De teamleider de situatie laten samenvatten voor de groep",
            "Het verzamelen overslaan en direct stippenstemmen laten doen"
          ],
          "answer": "Eerst anoniem laten schrijven en de briefjes gemengd ophangen",
          "why": "Anoniem schrijven haalt de echte meningen op en gemengd ophangen maakt er één beeld van in plaats van twee kampen."
        }
      ],
      "practice": [
        {
          "q": "Koppel elk onderdeel van een terugblik aan de fase waarin je het gebruikt.",
          "kind": "match",
          "pairs": [
            [
              "Check-in met één woord",
              "De toon zetten"
            ],
            [
              "4L op post-its",
              "Gegevens verzamelen"
            ],
            [
              "Stippenstemmen op thema’s",
              "Besluiten wat je gaat doen"
            ],
            [
              "ROTI met vingers",
              "Afsluiten"
            ]
          ],
          "why": "Elke fase heeft een eigen doel: sfeer, feiten, kiezen en afronden. De check-in hoort bij de toon, de 4L bij de feiten, de stippen bij het kiezen en ROTI bij het afronden."
        },
        {
          "q": "Er is onrust tussen twee groepen in de terugblik. Wat doe je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De luidste voorstellen als eerste laten bespreken",
            "Eerst anoniem laten schrijven",
            "Iedere groep een eigen hoek geven, zodat ze elkaar niet storen",
            "De sponsor tot het besluitdeel buiten de zaal houden",
            "Het format laten zoals het is en op het beste hopen"
          ],
          "answers": [
            "Eerst anoniem laten schrijven",
            "De sponsor tot het besluitdeel buiten de zaal houden"
          ],
          "why": "Anoniem schrijven en de sponsor buiten de zaal maken praten veiliger. De andere opties versterken de kampen of laten de spanning liggen."
        }
      ],
      "situation": {
        "scene": "Bij een netbeheerder moet je een terugblik houden met vijftien mensen uit drie regio’s, in één uur, online. De sponsor wil er graag bij zijn en zegt: “Ik wil zelf horen wat er beter kan.” Vorige terugblikken waren volgens het team “een rondje klagen zonder gevolg”.",
        "ask": "Hoe pak je het aan?",
        "model": "“Ik zou de vijf fases strak timen: 5 minuten check-in, 15 verzamelen op een online bord, anoniem, 15 inzichten in kleine groepen per thema, 15 besluiten met stippenstemmen, 10 afsluiten met ROTI. De sponsor nodig ik uit voor het besluitdeel, zodat hij de acties hoort en meteen een eigenaar kan helpen kiezen. Zo eindigen we met twee acties, niet met een klaagrondje.”",
        "rubric": [
          "Gebruikt een vaste opbouw met tijd voor besluiten",
          "Kiest anonieme inbreng en kleine groepen voor een grote online groep",
          "Geeft de sponsor een rol die openheid niet remt"
        ],
        "pushback": {
          "lines": [
            "“Waarom mag ik niet het hele uur meedoen? Ik ben geen boeman.”",
            "“Een uur met vijftien mensen, dan kunnen we dat format toch overslaan en gewoon rondgaan?”"
          ],
          "model": "“Je bent geen boeman, maar met jou erbij formuleren mensen voorzichtiger, dat is gewoon zo. Bij het besluiten ben je het meest waard. En vijftien mensen rondgaan kost het hele uur, en dan praten alleen de eersten. Met een strak format komen we binnen het uur tot twee acties.”",
          "rubric": [
            "Erkent de goede bedoeling van de sponsor",
            "Houdt vast aan anonieme inbreng en de vaste opbouw",
            "Legt uit waarom het format tijd wint in plaats van kost"
          ]
        }
      },
      "sayIt": "Leg een teamleider in 60 seconden uit hoe je een terugblik van 90 minuten opbouwt met de vijf fases.",
      "terms": [
        {
          "term": "Vijf fases",
          "def": "De opbouw van een terugblik volgens Derby en Larsen: toon zetten, gegevens verzamelen, inzichten zoeken, besluiten, afsluiten."
        },
        {
          "term": "Check-in",
          "def": "Een kort openingsrondje waarin iedereen in een woord of zin zegt hoe hij erbij zit."
        },
        {
          "term": "4L",
          "def": "Een format met vier vragen: wat vond je goed, wat leerde je, wat miste je, waar verlangde je naar."
        },
        {
          "term": "Stippenstemmen",
          "def": "Iedereen krijgt een paar stippen om bij de belangrijkste thema’s te plakken, zodat de groep kiest."
        },
        {
          "term": "ROTI",
          "def": "Return on time invested: een score van 0 tot 4 voor wat een sessie waard was voor de tijd."
        }
      ]
    },
    {
      "id": "pm.close.lessonbank",
      "gist": "Lessen vastleggen lukt, toepassen niet: kies er een paar met een eigenaar en een plek in de standaardaanpak, en vertel ze als verhaal.",
      "title": "Lessen die reizen",
      "pre": [
        {
          "q": "Je adviesbureau heeft een gedeelde map met 140 lessen uit oude projecten. Niemand leest ze. Waar moet een les terechtkomen om echt gebruikt te worden?",
          "options": [
            "In een tweede map met lessen, beter geordend op onderwerp en op klant",
            "In de maandelijkse nieuwsbrief van het bureau, zodat de collega’s hem lezen",
            "In het sjabloon of de checklist die het volgende project toch al gebruikt",
            "In het jaarverslag van het bureau, onder de resultaten van het afgelopen jaar"
          ],
          "answer": "In het sjabloon of de checklist die het volgende project toch al gebruikt",
          "why": "Een les die in het werk zelf zit, wordt toegepast zonder dat iemand hem hoeft op te zoeken."
        }
      ],
      "parts": [
        {
          "id": "record",
          "title": "Lessen vastleggen en ophalen",
          "teach": [
            "Vrijwel elk bureau legt lessen vast; veel minder bureaus passen ze toe. Terry Williams (2008) onderzocht hoe organisaties leren van projecten. Kort gezegd: vastleggen lukt meestal, maar het verspreiden en inbouwen in de praktijk blijft het zwakke punt.",
            "PRINCE2 vraagt aan het eind een lessenrapport (lessons report): wat het project leerde, voor wie het nuttig is. En bij de start van het volgende project hoort de stap “eerdere lessen ophalen”. Dat is de verbinding die meestal ontbreekt."
          ],
          "why": [
            "Opschrijven kost een middag en voelt af. Toepassen vraagt dat iemand het later zoekt, leest en erop handelt, en dat gebeurt zonder vaste stap niet.",
            "Een rapport aan het eind helpt alleen als het bij de start van het volgende project wordt gelezen. Die stap staat nergens ingepland, dus de lessen blijven liggen."
          ],
          "simpler": [
            "Denk aan een school die na elk schooljaar een verslag schrijft over wat beter kon. Dat verslag ligt in een kast tot iemand er bij de planning van het nieuwe jaar in kijkt.",
            "Denk aan een reisgids waarin vorige reizigers hun tips schreven. Hij helpt pas als de volgende reiziger hem voor vertrek openslaat."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Inbouwen in de werkwijze",
          "teach": [
            "Een kennisbank (knowledge base) vol lessen werkt zelden als niemand hem bijhoudt. Lessen zijn vaag, staan op projectnaam in plaats van op onderwerp, en niemand zoekt erin onder tijdsdruk. Wat beter werkt: de les inbouwen in de standaardaanpak (standard approach), de vaste werkwijze van het bureau: het kick-off-sjabloon, de afsluitchecklist, de standaardplanning. “IT-toegang aanvragen in week 1” hoort als regel in het startsjabloon, niet als zin in een rapport.",
            "Waar experts over discussiëren: een database of mensen? Velen zeggen dat lessen vooral via mensen reizen, in een praktijkgemeenschap (community of practice): collega’s met hetzelfde vak die regelmatig ervaringen delen. Anderen vinden dat te vrijblijvend zonder vastgelegde standaard."
          ],
          "why": [
            "Mensen zoeken niet onder tijdsdruk, ze volgen hun vaste werkwijze. Zit de les daarin, dan wordt hij gebruikt zonder dat iemand eraan hoeft te denken.",
            "Mensen onthouden een verhaal van een collega beter dan een regel in een systeem. Maar zonder vastgelegde standaard verdwijnt wat is gedeeld, en daar wordt over gediscussieerd."
          ],
          "simpler": [
            "Denk aan een bakker die na een mislukt brood de tip “goed kneden” op een briefje legt. Hij bakt veiliger als de tip in het recept zelf staat dat hij elke dag volgt.",
            "Denk aan een vakgroep die elke maand koffiedrinkt en ervaringen deelt. Dat werkt omdat mensen verhalen onthouden, maar zonder vaste afspraken verdwijnt wat ze bespraken."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loops",
          "title": "Enkele en dubbele lus",
          "teach": [
            "Chris Argyris en Donald Schön (1978) onderscheiden twee soorten leren. Bij enkele-lusleren (single-loop learning) verbeter je de uitvoering: volgende keer de toegang eerder aanvragen. Bij dubbele-lusleren (double-loop learning) bevraag je de aanname erachter: waarom beginnen we altijd met een waardestroomkaart (value stream map), ook bij een kleine klant met één lijn? De tweede soort is lastiger, want hij raakt aan hoe het bureau altijd werkt. Juist daar zit vaak de grootste winst."
          ],
          "why": [
            "Enkele-lusleren herstelt een fout binnen de bestaande aanpak. Dubbele-lusleren vraagt of de aanpak zelf klopt, en dat raakt gewoonten en identiteit, dus het schuurt."
          ],
          "simpler": [
            "Denk aan een thermostaat. Enkele lus: hij zet de verwarming hoger als het koud is. Dubbele lus: iemand vraagt of de ingestelde temperatuur zelf wel klopt."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "stories",
          "title": "Verhalen en kiezen",
          "teach": [
            "Verhalen reizen beter dan regels. Een collega onthoudt “bij de netbeheerder lag het project drie weken stil op een pasje” sneller dan “regel toegang tijdig”. Vertel zo’n verhaal kort bij de volgende kick-off. Dit gaat over lessen voor jouw eigen manier van projecten doen, niet over een verbetering op de werkvloer die je naar andere lijnen van de klant verspreidt.",
            "Typische fout: twintig lessen per project, geen enkele met een eigenaar. Kies er drie. Een scherpe vraag aan je manager: “Welke les van vorig jaar staat nu in onze standaardaanpak?”"
          ],
          "why": [
            "Een verhaal heeft een persoon, een moment en een gevolg, en dat blijft hangen. Een regel zonder beeld verdwijnt uit het geheugen.",
            "Met twintig lessen weet niemand waar te beginnen en heeft niemand er een in zijn verantwoordelijkheid. Drie lessen met een eigenaar komen echt in het werk terecht."
          ],
          "simpler": [
            "Denk aan een brandweerman die vertelt hoe een collega bijna werd opgesloten omdat hij zijn masker niet controleerde. Dat verhaal blijft hangen. De regel “controleer je masker” lees je sneller over.",
            "Denk aan een huiseigenaar met een lange klussenlijst die niets afrondt. Kiest hij een paar klussen en vraagt hij een vriend erbij, dan zijn ze binnen een maand klaar."
          ],
          "example": {
            "kind": "faded",
            "text": "Na een planningsproject bij een netbeheerder heeft je team vijftien lessen op post-its. Drie springen eruit: (a) de systeemtoegang kwam pas in week 6; (b) de pilot werkte omdat twee planners hem mee ontwierpen; (c) jullie begonnen met een volledige waardestroomkaart van zes weken, terwijl het probleem na twee weken al duidelijk was.\n\nJe bureau heeft een kick-off-sjabloon, een standaardplanning en een maandelijkse kennissessie.",
            "ask": "Hoe zorg je dat deze drie lessen in het volgende project echt gebruikt worden?",
            "reveal": "(a) Wordt een regel in het kick-off-sjabloon: “toegang aanvragen in week 1, eigenaar projectleider”. Enkele-lusleren, en je vraagt de eigenaar van het sjabloon het toe te voegen.\n\n(b) Wordt een stap in de standaardplanning: “twee gebruikers in het pilotontwerp”, plus het verhaal in de kennissessie. (c) Is dubbele-lusleren: bespreek met je manager of de volledige kaart altijd nodig is, of dat een korte versie eerst kan. De andere twaalf lessen gaan in het lessenrapport, zonder actie."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Lessons learned? Die staan ergens op SharePoint. Weet iemand waar?”",
      "recall": [
        {
          "q": "Een bureau begint bij elke klant met een volledige waardestroomkaart. Welke reactie van een consultant is dubbele-lusleren?",
          "options": [
            "Bevragen of een volledige waardestroomkaart bij een kleine klant met één lijn echt nodig is",
            "De waardestroomkaart sneller maken door vooraf de data van de klant op te vragen",
            "Een fout in het planningsrekenblad herstellen voordat de stuurgroep die ziet",
            "De toegang bij de volgende klant een week eerder aanvragen zodat het project sneller start"
          ],
          "answer": "Bevragen of een volledige waardestroomkaart bij een kleine klant met één lijn echt nodig is",
          "why": "Dubbele-lusleren bevraagt de aanname achter hoe je werkt. De andere opties verbeteren alleen de uitvoering."
        },
        {
          "q": "Een collega zegt dat het lessenrapport van het vorige project al klaarligt. Wanneer vraagt PRINCE2 om die lessen op te halen voor jouw nieuwe project?",
          "options": [
            "Als er in het lopende project iets misgaat, dan zoek je een eerdere les erbij",
            "Aan het eind van het project, als je zelf het lessenrapport schrijft",
            "Tijdens de terugblik, zodat de lessen direct in het eindrapport staan",
            "Bij de start van het nieuwe project, als aparte stap in het opstarten"
          ],
          "answer": "Bij de start van het nieuwe project, als aparte stap in het opstarten",
          "why": "Het lessenrapport aan het eind levert ze; de start van het volgende project is het moment om ze te gebruiken. Dat is de verbinding die meestal ontbreekt."
        },
        {
          "q": "Een bureau met een kennisbank van 300 lessen wil een duurder zoeksysteem kopen, omdat niemand erin zoekt. Wat is de kern van het probleem?",
          "options": [
            "Het zoeksysteem is niet goed genoeg, dus een betere en snellere zoekfunctie lost het op",
            "De lessen zijn vaag, worden niet bijgehouden en niemand zoekt er onder tijdsdruk in",
            "De lessen zijn vertrouwelijk en mogen niet buiten het project worden gedeeld",
            "Senioren schrijven erin, dus de lessen van junioren komen er niet in"
          ],
          "answer": "De lessen zijn vaag, worden niet bijgehouden en niemand zoekt er onder tijdsdruk in",
          "why": "Een les moet naar het werk komen, niet andersom. Inbouwen in sjablonen werkt beter dan opzoeken, ook met een betere zoekfunctie."
        },
        {
          "kind": "best",
          "q": "Na een bouwproject heeft je team achttien lessen op post-its. Het bureau heeft een startsjabloon, een afsluitchecklist en een maandelijkse kennissessie. Wat is de beste aanpak?",
          "options": [
            "Alle achttien in het lessenrapport zetten, met per les twee zinnen uitleg",
            "De achttien ordenen op thema en per thema één verhaal vertellen in de kennissessie",
            "Er drie kiezen, elk met een eigenaar en een plek in het sjabloon of de checklist",
            "Er zes kiezen en de rest in het lessenrapport zetten, zonder eigenaren"
          ],
          "answer": "Er drie kiezen, elk met een eigenaar en een plek in het sjabloon of de checklist",
          "close": "Er zes kiezen en de rest in het lessenrapport zetten, zonder eigenaren",
          "why": "Drie lessen die in het werk landen veranderen meer dan achttien die in een rapport blijven staan. Zes lessen zonder eigenaar komen niet verder dan het rapport, en elke les erbij maakt het opvolgen zwaarder."
        }
      ],
      "practice": [
        {
          "q": "Welke reacties op een geleerde les zijn dubbele-lusleren? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De toegang bij de volgende klant een week eerder aanvragen",
            "Bevragen of een volledige waardestroomkaart bij een kleine klant met één lijn echt nodig is",
            "Een fout in het planningsrekenblad herstellen voordat de stuurgroep die ziet",
            "Vragen waarom het bureau bij ieder project met dezelfde stap begint",
            "De kick-off-regel over toegang netter formuleren"
          ],
          "answers": [
            "Bevragen of een volledige waardestroomkaart bij een kleine klant met één lijn echt nodig is",
            "Vragen waarom het bureau bij ieder project met dezelfde stap begint"
          ],
          "why": "Dubbele-lusleren bevraagt de aanname achter de manier van werken. De andere opties verbeteren alleen de uitvoering."
        },
        {
          "q": "Koppel elke les aan waar hij hoort.",
          "kind": "match",
          "pairs": [
            [
              "IT-toegang aanvragen in week 1",
              "Een regel in het kick-off-sjabloon"
            ],
            [
              "Twee gebruikers in het pilotontwerp",
              "Een stap in de standaardplanning"
            ],
            [
              "Drie weken stilstand door een pasje",
              "Een kort verhaal bij de volgende kick-off"
            ],
            [
              "Twaalf lessen zonder actie",
              "Het lessenrapport"
            ]
          ],
          "why": "Een les die gedrag moet veranderen hoort in het sjabloon of de planning, een verhaal reist via mensen en wat geen actie krijgt, gaat in het rapport."
        }
      ],
      "situation": {
        "scene": "Je bureau houdt een maandelijkse kennissessie. Je manager vraagt je de lessen van je project bij een netbeheerder te presenteren, “tien minuten, met de slide met lessons learned”. Je weet dat niemand de slides van vorige maand nog kan noemen.",
        "ask": "Wat stel je voor?",
        "model": "“Ik zou in tien minuten één verhaal vertellen, over de drie weken dat we stillagen op een pasje, en daarna één concreet voorstel doen: een regel in het kick-off-sjabloon. Ik vraag wie eigenaar is van het sjabloon en of we hem vandaag kunnen aanpassen. En de vraag of we altijd met een volledige waardestroomkaart moeten beginnen, wil ik graag apart met jou bespreken.”",
        "rubric": [
          "Kiest een verhaal in plaats van een lijst lessen",
          "Koppelt de les aan een concrete plek in de standaardaanpak met een eigenaar",
          "Brengt de lastige, dubbele-lusvraag bij de juiste persoon"
        ],
        "pushback": {
          "lines": [
            "“Iedereen doet het met een slide met lessons learned. Waarom zou jij het anders doen?”",
            "“Ons sjabloon aanpassen is niet aan een junior.”"
          ],
          "model": "“Klopt, en daarom kan niemand de lessen van vorige maand nog noemen. Een verhaal en één voorstel blijven beter hangen. Ik pas het sjabloon niet zelf aan: ik vraag de eigenaar of hij het wil. Zeg jij wie dat is, dan regel ik het na de sessie.”",
          "rubric": [
            "Erkent de gewoonte van het bureau",
            "Houdt vast aan een les die in het werk landt",
            "Respecteert wie over het sjabloon gaat en stelt een stap voor"
          ]
        }
      },
      "sayIt": "Leg je manager in 60 seconden uit waarom lessen in de standaardaanpak horen en niet in een map.",
      "terms": [
        {
          "term": "Lessenrapport",
          "def": "Het rapport aan het eind van een project met wat het leerde en voor wie dat nuttig is."
        },
        {
          "term": "Kennisbank",
          "def": "Een verzameling vastgelegde lessen en documenten waar collega’s in kunnen zoeken."
        },
        {
          "term": "Standaardaanpak",
          "def": "De vaste werkwijze van het bureau: sjablonen, checklists en standaardplanning."
        },
        {
          "term": "Enkele-lusleren",
          "def": "De uitvoering verbeteren binnen dezelfde aanpak."
        },
        {
          "term": "Dubbele-lusleren",
          "def": "De aanname achter de aanpak zelf bevragen en zo nodig veranderen."
        },
        {
          "term": "Praktijkgemeenschap",
          "def": "Collega’s met hetzelfde vak die regelmatig ervaringen en lessen delen."
        }
      ]
    },
    {
      "id": "pm.close.report",
      "gist": "Een eindrapport is één A4 met de conclusie eerst, het resultaat in cijfers, de open punten en een advies voor de volgende stap.",
      "title": "Eindrapport en eindpresentatie",
      "pre": [
        {
          "q": "Wat komt als eerste in een eindpresentatie voor het managementteam, de groep senior managers die het bedrijf leidt?",
          "options": [
            "De achtergrond van het project en de gekozen aanpak",
            "Een bedankje aan iedereen die aan het project meedeed",
            "De planning van het project, fase voor fase",
            "Het resultaat tegen het afgesproken doel, in één zin"
          ],
          "answer": "Het resultaat tegen het afgesproken doel, in één zin",
          "why": "Senior mensen willen eerst het antwoord; de rest is onderbouwing."
        }
      ],
      "parts": [
        {
          "id": "page",
          "title": "Het A4 en de bijlagen",
          "teach": [
            "Het eindrapport (closing report): één A4, dan bijlagen. Op het A4: het doel zoals afgesproken, het resultaat daartegen in cijfers, wat er veranderd is in hoe mensen werken, wat er nog openstaat en wie de eigenaar is, en wat je adviseert als volgende stap.",
            "Wie alleen dit A4 leest, moet weten wat het project heeft opgeleverd. Een bijlage bevat het detail, de analyses en data, voor wie het wil checken. In DMAIC vertelt het eindrapport het verhaal van Define tot Control, zoals een A3 dat doet."
          ],
          "why": [
            "Een directeur leest één pagina en beslist daarop. Zet je daar alles op, dan verdrinkt de boodschap; zo weet de lezer wat er is bereikt en wat er nu moet gebeuren.",
            "Wie het wil nagaan, wil controleren en heeft daarvoor het detail nodig. Dat staat in de bijlage, zodat het A4 kort blijft en niemand hoeft te geloven op gezag."
          ],
          "simpler": [
            "Denk aan de voorkant van een medicijndoos: wat het is, wat het doet en waar je op moet letten. De volledige bijsluiter met alle detail zit erbij voor wie het wil nalezen.",
            "Denk aan de uitslag van een ziekenhuisonderzoek. De arts vertelt wat eruit komt en wat jij nu doet. De volledige meetgegevens liggen in je dossier voor wie ze wil zien."
          ],
          "example": {
            "kind": "worked",
            "text": "Afsluiting van een stilstandproject bij een zuivelfabriek. Je A4: Doel: ongeplande stilstand, stops die niemand had ingepland, op lijn 1 tot 3 van 15% naar onder de 10% van de geplande uren. Resultaat: 9% gedurende tien weken, ongeveer 160.000 euro per jaar aan extra output, nagerekend door de controller.\n\nWat er veranderd is: dagelijkse stopreview van 15 minuten geleid door de ploegleiders; de top drie oorzaken opgelost. Open: sensor lijn 3 vervangen (onderhoudsmanager, juni). Volgende stap: omstellen (changeover), een lijn ombouwen van het ene product naar het volgende, is nu het grootste verlies; advies is een gericht project, of het team begint zelf met de aanpak die ze nu kennen.\n\nIn de presentatie vertelt de productiemanager het resultaat en de dagelijkse review; jij vertelt de volgende stap."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "pyramid",
          "title": "Antwoord eerst",
          "teach": [
            "Antwoord eerst: begin met de conclusie. “De afzeggingen gingen van 18 naar 7%, en de nieuwe check wordt nu door de planningsteams zelf gedraaid.” Onderbouw het daarna. Dit is het piramideprincipe van Barbara Minto, oud-consultant bij McKinsey: de hoofdboodschap bovenaan, een stuk of drie onderbouwende punten daaronder, het bewijs daar weer onder. Gebruik één grafiek die voor en na laat zien, geen twaalf.",
            "Vertel het als een verhaal: waar we stonden, wat in de weg zat, wat we deden, waar we nu staan."
          ],
          "why": [
            "De lezer wil eerst weten wat je vindt en leest daarna alleen verder als hij onderbouwing wil. Begin je met het bewijs, dan moet hij zelf raden waar het heen gaat.",
            "Een verhaal met een begin, een obstakel en een uitkomst blijft hangen, omdat de lezer oorzaak en gevolg ziet. Bij losse feiten moet hij zelf de verbinding leggen."
          ],
          "simpler": [
            "Denk aan een krant. De kop zegt wat er gebeurde, de openingsalinea geeft de belangrijkste feiten en onderaan staan de details. Wie na de kop stopt, weet al het belangrijkste.",
            "Denk aan een vakantieverhaal: we wilden naar het strand, de weg was afgesloten, we namen de trein en kwamen er toch. Dat onthoud je beter dan een lijstje met plaatsen en tijden."
          ],
          "pictures": [
            {
              "id": "pm.close.report.pyramid",
              "alt": "Boom van het piramideprincipe: bovenaan de hoofdboodschap, daaronder een stuk of drie onderbouwende punten en daaronder het bewijs."
            }
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "next",
          "title": "Het advies voor daarna",
          "teach": [
            "Dan de volgende stap: een helder advies, gebaseerd op wat je zag, niet op wat je wilt verkopen. “Het grootste resterende verlies zit in de beschikbaarheid van materiaal; dat zou ik als volgende aanpakken.” Noem wat de klant zonder jou kan doen. Dat maakt het advies geloofwaardig."
          ],
          "why": [
            "Advies dat alleen naar meer werk voor jou wijst, klinkt als verkoop. Noem je ook wat de klant zonder jou kan doen, dan ziet hij dat het uit wat je zag komt."
          ],
          "simpler": [
            "Denk aan een schilder die zegt: “Het schilderwerk binnen is nog goed, alleen de kozijnen buiten moeten opnieuw; dat kun je zelf, anders doe ik het.” Daardoor geloof je die schilder ook als die later een grotere klus adviseert."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "room",
          "title": "Presenteren en vragen",
          "teach": [
            "Waar experts over discussiëren: een deck, een set slides, of een geschreven memo? Amazon staat erom bekend dat het slides in topoverleggen verbiedt en begint met een memo van zes pagina’s die iedereen in stilte leest; de meeste adviesbureaus leven in slides. Een gangbaar midden: het A4 twee dagen vooraf sturen, dan vijf tot acht slides in de zaal. Typische fout: 30 analyseslides met het resultaat op slide 27, als de directeur al weg is.",
            "De mensenkant: laat de eigenaar bij de klant een deel presenteren, liefst het resultaat en hoe het nu draait. Dat laat eigenaarschap zien en geeft hem de eer tegenover zijn bazen. Vraagt een directeur iets wat je niet weet, zeg dan: “Dat weet ik niet precies; ik zoek het uit en stuur het je morgen.” Een scherpe vraag bij de voorbereiding: “Als ze één zin onthouden, welke moet dat zijn?”"
          ],
          "why": [
            "Een memo dwingt tot volledige zinnen en geeft iedereen even lang om te lezen; slides werken sneller in de zaal. Welke beter is, hangt af van de cultuur, en daarover wordt gediscussieerd.",
            "Een eigenaar die het resultaat zelf vertelt, laat zijn bazen zien dat het zijn werk is, en daarom blijft het van hem. Een gok die fout blijkt kost vertrouwen; eerlijk zeggen dat je het zoekt, niet."
          ],
          "simpler": [
            "Denk aan een route uitleggen: met een geschreven routebeschrijving die je thuis rustig leest, of met een kaart waar je samen naar wijst. De kaart is snel, de beschrijving nauwkeuriger.",
            "Denk aan een ceremoniemeester die het woord geeft aan de getuige. De getuige krijgt de eer en iedereen ziet dat hij erbij hoort. Weet hij een antwoord niet, dan zegt hij liever dat hij het uitzoekt dan dat hij iets verzint."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Kun je het allemaal in een deck zetten? Het management wil graag het hele verhaal zien.”",
      "recall": [
        {
          "q": "Je schrijft het eindrapport van een project. Wat moet er op het A4 staan?",
          "options": [
            "De projectgeschiedenis week voor week, zodat de lezer de hele route kan volgen en nalopen",
            "Doel, resultaat in cijfers, wat veranderd is, open punten met eigenaren en de volgende stap",
            "De analyses en grafieken, zodat de klant ziet hoeveel werk er is gedaan",
            "De conclusie en de besparing in euro; de open punten en de volgende stap horen in de bijlage"
          ],
          "answer": "Doel, resultaat in cijfers, wat veranderd is, open punten met eigenaren en de volgende stap",
          "why": "Zo ziet de lezer wat het project heeft opgeleverd en wat er nu gebeurt. Detail en analyses horen in de bijlage, de open punten niet."
        },
        {
          "q": "Je presenteert de afsluiting aan het managementteam van de klant. Waarom laat je de eigenaar bij de klant het resultaat en de dagelijkse werkwijze vertellen?",
          "options": [
            "Het scheelt jou voorbereidingstijd, en de eigenaar kan zo oefenen met presenteren",
            "Het is een vaste regel in het eindrapport dat de klant het resultaat presenteert",
            "Het laat eigenaarschap zien en geeft hem de eer tegenover zijn bazen",
            "Lastige vragen van het managementteam komen zo bij hem terecht in plaats van bij jou"
          ],
          "answer": "Het laat eigenaarschap zien en geeft hem de eer tegenover zijn bazen",
          "why": "Zichtbaar eigenaarschap laat het resultaat blijven en bouwt de relatie."
        },
        {
          "q": "Je schrijft in het eindrapport een advies voor de volgende stap. Wat maakt dat advies geloofwaardig?",
          "options": [
            "Het noemt wat de klant zonder jou kan doen, op basis van wat je zag",
            "Het stelt een vervolgproject voor, zodat de klant weet wat de volgende stap is",
            "Het blijft algemeen, zodat het advies ook past als de volgende stap verandert",
            "Het is afgestemd met het salesteam, zodat het advies past bij de offerte"
          ],
          "answer": "Het noemt wat de klant zonder jou kan doen, op basis van wat je zag",
          "why": "Advies dat niet alleen naar meer werk voor jou wijst, wordt vertrouwd."
        },
        {
          "q": "Een directeur vraagt in de eindpresentatie een detail dat je niet weet. Wat doe je?",
          "options": [
            "Je beste gok als feit brengen, zodat je geloofwaardig blijft in de zaal",
            "Zeggen dat het in de bijlage staat en doorgaan met je verhaal",
            "Zeggen dat het wel meevalt en het detail voor de rest van de presentatie laten rusten",
            "Zeggen dat je het niet zeker weet en het de volgende dag stuurt"
          ],
          "answer": "Zeggen dat je het niet zeker weet en het de volgende dag stuurt",
          "why": "Eerlijk en betrouwbaar wint van een zeker klinkend fout antwoord."
        },
        {
          "q": "Je vertelt de afsluiting aan het management als verhaal. Welke opbouw past?",
          "options": [
            "Waar we stonden, wat in de weg zat, wat we deden, waar we nu staan",
            "Wat we deden, waar we stonden, wat in de weg zat, waar we nu staan",
            "Eerst de analyses, dan de conclusie, dan het doel van het project",
            "De planning, het budget en de risico’s van het project, in die volgorde"
          ],
          "answer": "Waar we stonden, wat in de weg zat, wat we deden, waar we nu staan",
          "why": "Een verhaal begint bij de uitgangssituatie en eindigt bij het resultaat, zodat de luisteraar oorzaak en gevolg ziet. Dat blijft beter hangen dan losse feiten."
        }
      ],
      "practice": [
        {
          "q": "Zet de lagen van het piramideprincipe van boven naar beneden.",
          "kind": "order",
          "items": [
            "De hoofdboodschap",
            "Een stuk of drie onderbouwende punten",
            "Het bewijs onder die punten"
          ],
          "why": "De piramide begint met de conclusie, geeft daaronder de ondersteuning en eindigt met het bewijs, zodat de lezer kan stoppen waar hij genoeg weet."
        },
        {
          "q": "Wat hoort op het A4 van het eindrapport? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De analyses en ruwe data van het project",
            "Het doel zoals afgesproken en het resultaat daartegen in cijfers",
            "Een verslag van het project, week voor week",
            "Wat er nog openstaat met eigenaren, en de volgende stap",
            "De slides van de presentatie in het klein"
          ],
          "answers": [
            "Het doel zoals afgesproken en het resultaat daartegen in cijfers",
            "Wat er nog openstaat met eigenaren, en de volgende stap"
          ],
          "why": "Het A4 geeft wie alleen dit leest genoeg om te weten wat het project opleverde. Analyses en data horen in een bijlage."
        }
      ],
      "situation": {
        "scene": "Je bereidt de eindpresentatie voor bij een netbeheerder. Je manager stelt een deck van 30 slides voor met alle analyses, “om te laten zien hoeveel werk we gedaan hebben”.",
        "ask": "Wat stel je in plaats daarvan voor?",
        "model": "Ik zou één A4 voorstellen met doel, resultaat, wat er veranderd is, open punten en volgende stappen, plus één voor-en-na-grafiek, en de analyses in een bijlage voor wie ze wil. In de zaal worden dat een handvol slides. De klant geeft om wat er voor hem veranderd is, niet om hoeveel wij gewerkt hebben. En ik zou de planningsmanager vragen het resultaat zelf te presenteren.",
        "rubric": [
          "Stelt een korte samenvatting voor die begint met het antwoord, met bijlagen",
          "Richt zich op wat er voor de klant veranderd is",
          "Geeft de eigenaar bij de klant een rol in de presentatie"
        ],
        "pushback": {
          "lines": [
            "“De klant heeft veel betaald. Die moet het werk zien, anders lijkt het mager.”",
            "“De analyses in een bijlage, prima, maar een handvol slides is te weinig voor een afsluiting.”"
          ],
          "model": "“Ze moeten het werk zien, eens. Wat ze onthouden is het resultaat en wat ze nu moeten doen. Dus: het A4 als hand-out, vijf slides in de zaal, resultaat, oorzaak, wat er veranderd is, wat nu, en alle analyses in een bijlage om na te lezen. Woensdag laat ik je een concept zien.”",
          "rubric": [
            "Erkent de wens om het werk te laten zien",
            "Houdt vast aan een korte presentatie gericht op besluiten",
            "Stelt een concrete opbouw en een datum voor een concept voor"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit hoe je een eindrapport op één A4 opbouwt.",
      "terms": [
        {
          "term": "Eindrapport",
          "def": "Eén A4 met doel, resultaat, wat veranderd is, open punten en volgende stappen, plus bijlagen."
        },
        {
          "term": "Antwoord eerst",
          "def": "Beginnen met de conclusie en die daarna onderbouwen."
        },
        {
          "term": "Piramideprincipe",
          "def": "De opbouw van Barbara Minto: de hoofdboodschap bovenaan, een paar onderbouwende punten daaronder, het bewijs daar weer onder."
        },
        {
          "term": "Bijlage",
          "def": "Detail voor wie het wil, buiten het hoofdverhaal gehouden."
        },
        {
          "term": "Deck",
          "def": "Een set presentatieslides; het gewone consultantswoord voor een presentatie."
        }
      ]
    },
    {
      "id": "pm.close.followup",
      "gist": "Het volgende project groeit uit dit project: blijf in contact met geplande follow-ups, en help bij een probleem dat de klant zelf noemt.",
      "title": "Opvolging en het volgende project",
      "pre": [
        {
          "q": "Waar komen de meeste nieuwe adviesopdrachten vandaan?",
          "options": [
            "Koude acquisitie: nieuwe bedrijven bellen en mailen",
            "Offertes voor nieuwe klanten, waar meestal de laagste prijs wint",
            "Bestaande klanten, plus af en toe een doorverwijzing van hen",
            "Advertenties en artikelen in vakbladen over de aanpak van het bureau"
          ],
          "answer": "Bestaande klanten, plus af en toe een doorverwijzing van hen",
          "why": "Vertrouwen dat je opbouwt door te leveren is de sterkste bron van nieuw werk. Een doorverwijzing is een klant die je bij een ander introduceert."
        }
      ],
      "parts": [
        {
          "id": "grow",
          "title": "Waar het volgende werk begint",
          "teach": [
            "Het volgende project groeit uit dit project. De openpuntenlijst, de verliezen die je zag maar niet aanpakte, en de mensen met wie je werkte: daar begint het. Je hoeft niet te verkopen; je moet in contact en nuttig blijven. Bij de meeste adviesbureaus komt het meeste werk van bestaande klanten, plus af en toe een doorverwijzing (referral): een klant die je bij iemand anders introduceert. Koude acquisitie, onbekenden bellen, werkt zelden."
          ],
          "why": [
            "Bij een bestaande klant ken je de problemen en de mensen al, en zij kennen jou. Die voorsprong van vertrouwen heb je bij een onbekende niet."
          ],
          "simpler": [
            "Denk aan een tuinier die al jaren bij de buren werkt. Als de buurvrouw haar heg wil laten knippen, belt ze hem, en vertelt ze het door aan een vriendin. Een onbekende aan de deur krijgt dat vertrouwen niet."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contact",
          "title": "Contact houden",
          "teach": [
            "Blijf in contact zonder op te dringen en zonder reclame voor je diensten. Een follow-up is een gepland contact na het project, bijvoorbeeld na één, drie en zes maanden, om te checken of de resultaten blijven. Dat zijn natuurlijke momenten om te praten.",
            "Stuur daartussen af en toe iets nuttigs: een kort artikel dat bij hun probleem past, een benchmark (hoe vergelijkbare bedrijven scoren op dezelfde maat), een introductie bij iemand die iets vergelijkbaars oploste. Vraag naar hun volgende uitdaging, en luister."
          ],
          "why": [
            "Een afgesproken moment is geen opdringen, omdat de klant het verwacht. Zo kun je bovendien zien of resultaten wegzakken, voordat de klant het merkt.",
            "Iets nuttigs sturen laat zien dat je meedenkt over hun probleem. Een mail over je eigen diensten laat zien dat je aan jezelf denkt."
          ],
          "simpler": [
            "Denk aan een tandarts die na de behandeling een controle afspreekt. Je weet dat die komt, dus het voelt niet als verkoop, en problemen vinden ze zo vroeg.",
            "Denk aan een buurman die een knipsel over jouw type tuin door de brievenbus doet. Je merkt dat hij aan jou dacht. Een folder over zijn eigen tuincentrum voelt anders."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "proposal",
          "title": "Wanneer een voorstel hulp is",
          "teach": [
            "Doe alleen een voorstel als er een echt probleem is dat de klant herkent. “Bij de follow-up na drie maanden zei je dat materiaaltekorten nu je grootste hoofdpijn zijn. Zou het helpen als ik schets hoe we daarnaar kunnen kijken?”",
            "Een voorstel bij een probleem dat zij noemden is hulp; een voorstel bij een probleem dat jij noemde is verkopen. Zeggen ze nee, laat het dan los en blijf nuttig."
          ],
          "why": [
            "Een probleem dat de klant zelf noemt, voelt hij al; dan komt jouw voorstel als antwoord. Noem jij het probleem, dan wil jij iets verkopen en hij moet het nog overtuigend vinden.",
            "Wie bij een nee blijft aandringen, laat zien dat het om de opdracht ging. Loslaten laat het vertrouwen intact, en het gesprek kan later weer open."
          ],
          "simpler": [
            "Denk aan een buurvrouw die klaagt over een lekkende dakgoot. Jij biedt aan er naar te kijken, en dat is hulp. Roep je over haar schutting dat die nodig vervangen moet, dan klinkt het als verkoop.",
            "Denk aan een ober die een extra dessert voorstelt. Zegt de gast nee, dan laat de ober het los en schenkt gewoon het water bij. Zo blijft de gast terugkomen."
          ],
          "example": {
            "kind": "worked",
            "text": "Na een planningsproject bij een netbeheerder spraken jullie follow-ups af na één, drie en zes maanden. Na een maand check je de KPI, het kerngetal waar het project op stuurde, met de eigenaar.\n\nIn maand twee stuur je de planningsmanager een kort artikel over materiaalreserveringen, omdat ze dat in de terugblik noemde. Na drie maanden zegt ze: “De planning loopt nu, maar de helft van onze vertraging is materiaal.” Je vraagt wat ze al geprobeerd heeft en of het zou helpen als je een aanpak schetst.\n\nZe zegt ja; een week later stuur je een opzet van één A4. Het wordt een project in het volgende kwartaal, met haar als sponsor."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "trust",
          "title": "Vertrouwen en referenties",
          "teach": [
            "Waar experts over discussiëren. The Trusted Advisor (Maister, Green en Galford, 2000) zegt dat vertrouwen groeit uit geloofwaardigheid, betrouwbaarheid en nabijheid, en krimpt door eigenbelang: zichtbaar aan je eigen verkoop denken. Wie zo vertrouwd wordt, is een trusted advisor. Anderen vinden dat junioren gewoon moeten leren verkopen, met targets. Typische fout: een jaar geen contact, dan bellen met een offerte. Scherpe vraag bij een follow-up: “Waardoor zou dit resultaat weer kunnen wegzakken?”",
            "De mensenkant: als junior voelt accountmanagement, een blijvende relatie met een klant opbouwen voorbij één project, misschien ongemakkelijk. Zie het als iemand die je kent helpen met een probleem dat je snapt. Vraag om feedback en, als ze tevreden waren, om een referentie: dat je hun naam mag noemen, of dat een nieuwe klant hen mag bellen. Weet je niet of er een volgend project is, vraag dan gewoon: “Wat staat er volgend jaar op je bord?”"
          ],
          "why": [
            "Wie je vertrouwt, geloof je omdat je ziet dat het hem niet om zijn eigen gewin gaat. Onderzoekers en praktijkmensen verschillen: sommigen vinden dat je ook gewoon targets moet halen.",
            "Een open vraag zonder aanbod geeft de klant ruimte om zelf te vertellen wat speelt. Een tevreden klant noemen als referentie werkt omdat een nieuwe klant liever een bekende dan een brochure gelooft."
          ],
          "simpler": [
            "Denk aan een huisarts die je kent. Je vertrouwt zijn advies, omdat hij uitlegt wat hij weet en zegt wat hij niet weet, en niet op het meeste verdient. Eén keer dat hij een onnodige behandeling voorstelt, en dat vertrouwen is weg.",
            "Denk aan een restaurant waar je zegt: “Mijn vrienden vragen waar ik at, mag ik jullie noemen?” De eigenaar vraagt dan ook gewoon: “Wat wil je graag de volgende keer proeven?” Beide vragen laten de ander aan het woord."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Leuk dat je belt. Er speelt eigenlijk nog iets anders waar we mee worstelen.”",
      "recall": [
        {
          "q": "Bij de follow-up na drie maanden zegt de planningsmanager dat materiaaltekorten haar grootste hoofdpijn zijn. Wanneer is een voorstel van jou hulp en geen verkopen?",
          "options": [
            "Als je het voorstel gratis aanbiedt, zodat er geen factuur aan te pas komt",
            "Als het gaat om een probleem dat zij zelf noemde en herkent",
            "Als je een probleem noemt dat zij nog niet zag, zodat je haar verder helpt",
            "Als je het voorstel pas doet nadat een partner van je bureau het heeft goedgekeurd"
          ],
          "answer": "Als het gaat om een probleem dat zij zelf noemde en herkent",
          "why": "Voorstellen bij een probleem dat de klant herkent zijn welkom. Een probleem dat jij noemde is verkopen, ook als het gratis is."
        },
        {
          "q": "Het project is afgesloten en je wilt op een natuurlijke manier in contact blijven met de klant. Wat doe je?",
          "options": [
            "Om de paar weken contact opnemen met een korte verkoopmail over de diensten van je bureau",
            "Maandelijks bellen om te vragen of er nieuw werk is waarbij je kunt helpen",
            "Wachten tot de klant je zelf belt, zodat je niet opdringerig overkomt",
            "De afgesproken follow-ups doen, plus af en toe iets nuttigs dat bij hun probleem past"
          ],
          "answer": "De afgesproken follow-ups doen, plus af en toe iets nuttigs dat bij hun probleem past",
          "why": "Geplande contactmomenten en relevante hulp houden de relatie warm. Verkoopmails en bellen om werk voelen als drukken."
        },
        {
          "q": "Je sluit een project af en wilt weten waar het volgende project waarschijnlijk begint. Waar zoek je?",
          "options": [
            "Bij de open punten, de verliezen die je zag en de mensen met wie je werkte",
            "Bij een nieuwe marketingcampagne van je bureau gericht op dezelfde sector",
            "Bij het jaarverslag van de klant en de doelen die daarin staan",
            "Bij een aanbesteding van een andere regio van dezelfde klant"
          ],
          "answer": "Bij de open punten, de verliezen die je zag en de mensen met wie je werkte",
          "why": "Je kent de problemen en de mensen al; dat is je voorsprong."
        },
        {
          "q": "Na de afsluiting weet je niet of de klant een volgende uitdaging heeft. Wat doe je?",
          "options": [
            "Aannemen dat de klant geen volgende uitdaging heeft en het contact laten rusten",
            "Een standaardofferte sturen over een volgend project, zodat de klant kan reageren",
            "Gewoon vragen: “Wat staat er volgend jaar op je bord?”, en luisteren",
            "Je manager vragen de klant te bellen met een voorstel voor je bureau"
          ],
          "answer": "Gewoon vragen: “Wat staat er volgend jaar op je bord?”, en luisteren",
          "why": "Een simpele open vraag geeft de klant ruimte om het je te vertellen."
        }
      ],
      "practice": [
        {
          "q": "Wat is nuttig blijven bij een klant na het project? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een kort artikel sturen dat bij hun probleem past",
            "Een standaardofferte voor je volgende project sturen",
            "Een benchmark delen van hoe vergelijkbare bedrijven scoren",
            "Een algemene mail over de diensten van je bureau sturen",
            "Vragen naar hun volgende uitdaging en luisteren",
            "Een introductie regelen bij iemand die iets vergelijkbaars oploste"
          ],
          "answers": [
            "Een kort artikel sturen dat bij hun probleem past",
            "Een benchmark delen van hoe vergelijkbare bedrijven scoren",
            "Vragen naar hun volgende uitdaging en luisteren",
            "Een introductie regelen bij iemand die iets vergelijkbaars oploste"
          ],
          "why": "Nuttig blijven is hulp die bij hun probleem past: een artikel, een benchmark, een introductie en een vraag met luisteren. Een standaardofferte of een algemene mail is verkopen."
        },
        {
          "q": "Koppel elke situatie aan wat je doet.",
          "kind": "match",
          "pairs": [
            [
              "De klant noemt zelf een probleem dat hij herkent",
              "Een voorstel is hulp"
            ],
            [
              "Jij bent degene die het probleem noemt",
              "Een voorstel is verkopen"
            ],
            [
              "De klant zegt nee op je voorstel",
              "Loslaten en nuttig blijven"
            ]
          ],
          "why": "Een voorstel bij een probleem dat de klant zelf noemt is hulp, bij een probleem dat jij noemt is het verkopen, en bij een nee laat je het los zodat het vertrouwen blijft."
        }
      ],
      "situation": {
        "scene": "Je zit bij de follow-up na zes maanden van een project bij een verpakkingsbedrijf. De resultaten houden stand. De plantmanager noemt terloops dat er volgend jaar een nieuwe productielijn komt en dat “niemand echt weet hoe we die gaan bemensen”.",
        "ask": "Wat doe je?",
        "model": "Eerst de resultaten erkennen die hij heeft vastgehouden, dat is zijn verdienste. Dan doorvragen over de nieuwe lijn: “Dat klinkt als een grote stap. Waar maak je je het meest zorgen over?” Luisteren, en als hij een probleem herkent waar ik bij kan helpen, aanbieden vrijblijvend een aanpak op één A4 te schetsen. Zo niet, dan in contact blijven en misschien iemand introduceren die een vergelijkbare opstart (ramp-up) heeft gedaan: de maanden waarin een nieuwe lijn naar volle output groeit.",
        "rubric": [
          "Geeft de klant de eer voor het vasthouden van de resultaten",
          "Stelt open vragen over de nieuwe uitdaging en luistert",
          "Biedt alleen hulp aan bij een probleem dat de klant herkent"
        ],
        "pushback": {
          "lines": [
            "“Ach, dat is voor HR, niet voor jou. Het is toch pas over een jaar.”",
            "“Ik noemde het terloops. Maak er geen verkooppraatje van.”"
          ],
          "model": "“Terecht, en ik ga je niks verkopen. Een jaar gaat snel als je een nieuwe lijn moet bemensen, en het raakt de roosters die we net hebben neergezet. Mag ik je drie vragen sturen om over na te denken? Komt er iets uit, dan praten we. Zo niet, ook goed.”",
          "rubric": [
            "Erkent dat het terloops was en geen vraag",
            "Maakt kort duidelijk waarom het voor hem ertoe doet",
            "Stelt een lichte, concrete stap voor zonder druk"
          ]
        }
      },
      "sayIt": "Leg een junior collega in 60 seconden uit hoe je na een project in contact blijft met een klant zonder op te dringen.",
      "terms": [
        {
          "term": "Follow-up",
          "def": "Een gepland contact na het project om resultaten te checken en in contact te blijven."
        },
        {
          "term": "Accountmanagement",
          "def": "Een blijvende relatie met een klant opbouwen, voorbij één project."
        },
        {
          "term": "Doorverwijzing",
          "def": "Een klant die je introduceert bij iemand anders die hulp kan gebruiken."
        },
        {
          "term": "Benchmark",
          "def": "Hoe vergelijkbare bedrijven scoren op dezelfde maat, als vergelijkingspunt."
        },
        {
          "term": "Trusted advisor",
          "def": "Een adviseur die de klant als eerste belt met een probleem, omdat het vertrouwen verder reikt dan één project."
        },
        {
          "term": "Referentie",
          "def": "Een oud-klant die je zijn naam laat noemen, of die met een nieuwe klant over jouw werk praat."
        }
      ]
    },
    {
      "id": "pm.close.evaluation",
      "gist": "Houd een evaluatiegesprek met de sponsor, vraag naar de redenen achter de scores en sluit de lus: vertel wat je met de feedback doet.",
      "title": "Het evaluatiegesprek met de klant",
      "pre": [
        {
          "q": "De sponsor geeft in het evaluatiegesprek een 7 op de aanbevelingsvraag en zegt dat de rapportages te lang waren. Wat doe je het eerst?",
          "options": [
            "Uitleggen waarom de rapportages zo lang waren, zodat hij de context begrijpt",
            "Doorvragen: “Wat had er een 9 van gemaakt?”, en opschrijven wat hij zegt",
            "Zeggen dat een 7 een goede score is en het gesprek afronden",
            "Vragen of het project als klantcase mag, nu hij tevreden is"
          ],
          "answer": "Doorvragen: “Wat had er een 9 van gemaakt?”, en opschrijven wat hij zegt",
          "why": "Het waarom achter een score leert je meer dan de score zelf. Verdedigen stopt de feedback, en de klantcase komt pas later in het gesprek."
        }
      ],
      "parts": [
        {
          "id": "talk",
          "title": "Het evaluatiegesprek",
          "teach": [
            "Na de afsluiting hoort een klantevaluatie (client evaluation): een gesprek van een half uur tot drie kwartier met de sponsor over hoe het project ging. Niet over jou persoonlijk, dat is je eigen reflectie, maar over wat het bureau leverde en hoe.",
            "Vier vragen volstaan vaak: hebben we geleverd wat we afspraken? Hoe was de samenwerking? Wat moeten we de volgende keer anders doen? Zou je ons aanbevelen, en waarom?"
          ],
          "why": [
            "De sponsor heeft het project betaald en de uitkomst gezien. Hij kan zeggen of het bureau leverde wat is afgesproken, wat een intern gesprek niet kan.",
            "Vier vragen houden het gesprek kort en eerlijk. Meer vragen maken er een enquête van en dan geeft de sponsor beleefde antwoorden."
          ],
          "simpler": [
            "Denk aan een fotograaf die na de bruiloft het stel belt. De fotograaf vraagt niet naar het eigen gevoel, maar of de foto’s zijn zoals afgesproken en hoe de samenwerking ging.",
            "Denk aan een monteur die na de reparatie belt en een paar gerichte vragen stelt. Een lange enquête invullen voelt als werk, waardoor je alleen zegt dat het goed was."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "nps",
          "title": "De Net Promoter Score",
          "teach": [
            "Die laatste vraag komt uit de Net Promoter Score (NPS), bekend gemaakt door Fred Reichheld in de Harvard Business Review (2003). “Hoe waarschijnlijk is het dat je ons aanbeveelt, op een schaal van 0 tot 10?”",
            "Wie 9 of 10 geeft is een promotor (promoter); 7 of 8 is passief; 0 tot en met 6 is een criticus (detractor). De NPS is het percentage promotors min het percentage critici, dus een getal tussen −100 en +100."
          ],
          "why": [
            "Een aanbeveling zegt iets over wat iemand echt zou doen: wie iets aanraadt, staat er met de eigen naam voor in. Daarom vraagt de NPS naar gedrag in plaats van tevredenheid, al wordt betwist of dat beter voorspelt.",
            "Passieven zijn tevreden maar niet enthousiast, en geven een aanbeveling niet zomaar door. Alleen de uitersten tellen daarom mee in de aftreksom van promotors min critici."
          ],
          "simpler": [
            "Denk aan een bakker. Wie zegt: “Ik neem altijd een brood mee voor mijn vrienden”, is een fan. Wie zegt: “Het is prima”, is tevreden maar vertelt het niet door. Wie klaagt, praat er negatief over.",
            "Denk aan een school die ouders vraagt of ze die aan een vriend zouden aanraden. Ouders die dat enthousiast doen en ouders die dat afraden vertellen het meest over de school."
          ],
          "pictures": [
            {
              "id": "pm.close.evaluation.nps",
              "alt": "Tabel van de Net Promoter Score: een 9 of 10 is een promotor, een 7 of 8 passief en 0 tot en met 6 een criticus."
            }
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "limits",
          "title": "Wat de NPS niet zegt",
          "teach": [
            "Reichheld noemde het “het ene getal dat je nodig hebt om te groeien”. Keiningham en collega’s (2007) konden in Noorse data niet bevestigen dat de NPS groei beter voorspelt dan andere maten van klanttevredenheid. Voor een adviesbureau met twintig klanten per jaar is het getal bovendien heel onrustig: één klant meer of minder verschuift het flink. Het waarom achter een score leert je meer dan de score zelf."
          ],
          "why": [
            "Bij weinig antwoorden bepaalt toeval veel: één klant meer of minder verschuift het getal. De redenen achter de scores vertellen wat je moet veranderen, en over de voorspellende kracht wordt ook gediscussieerd."
          ],
          "simpler": [
            "Denk aan een restaurant met weinig tafels. Eén tafel die klaagt, verandert het gemiddelde cijfer flink. Wat die tafel zei over de soep, helpt de kok meer dan het gemiddelde."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loop",
          "title": "De lus sluiten en een klantcase",
          "teach": [
            "Sluit de lus: vertel de klant wat je met zijn feedback doet. “Je zei dat onze rapportages te lang waren; vanaf nu krijg je één A4.” Dat bouwt meer vertrouwen dan het gesprek zelf. Vraag ook of je het project als klantcase (case study) mag gebruiken: een kort verhaal van het probleem, de aanpak en het resultaat, voor je website of voor andere klanten. Spreek af of de naam erin mag, laat de klant de tekst goedkeuren, en leg dat schriftelijk vast.",
            "Waar experts over discussiëren: een vaste schaal maakt klanten vergelijkbaar, open vragen geven bruikbaardere antwoorden. Veel bureaus doen allebei: één score en drie open vragen. Typische fout: de evaluatie wordt een verkoopgesprek. Houd die twee apart; als de klant zelf over een volgend probleem begint, plan je daar een ander gesprek voor. Een scherpe vraag in de evaluatie: “Wat zou een 7 een 9 gemaakt hebben?”"
          ],
          "why": [
            "Een klant die ziet dat zijn feedback tot iets leidt, geeft de volgende keer meer. Een klantcase gaat over een naam en resultaten van de klant, dus je hebt toestemming en een goedgekeurde tekst nodig.",
            "Een score maakt klanten vergelijkbaar, open vragen laten zien waarom. Wie in de evaluatie verkoopt, maakt de feedback minder eerlijk, omdat de klant voelt dat hij nu iets moet kopen."
          ],
          "simpler": [
            "Denk aan een hotel dat zegt: “U zei dat het ontbijt te laat begon; vanaf morgen staat het eerder klaar.” Die gast komt terug. Een hotel dat niets terugzegt, krijgt de volgende keer geen eerlijke mening.",
            "Denk aan een tevreden klant die zegt dat je zijn verhaal mag vertellen. Je stuurt hem de tekst; hij kan er iets aan veranderen voor het online komt. Een winkel die de naam van een klant zomaar op de gevel zet, krijgt gedoe."
          ],
          "example": {
            "kind": "faded",
            "text": "Na een 5S-project bij een kunststofverwerker, waarin elk gereedschap een vaste plek kreeg, belt een partner van je bureau de plantmanager voor een evaluatie van een half uur. De plantmanager geeft op de aanbevelingsvraag een 7 en zegt: “Het resultaat is goed, maar jullie rapportages waren lang en ik moest steeds achter de planning aan.”\n\nHet bureau wil het project ook als klantcase op de website zetten.",
            "ask": "Hoe gaat de partner verder in het gesprek, en wat gebeurt er daarna?",
            "reveal": "Een 7 is passief, geen promotor. De partner vraagt door: “Wat had er een 9 van gemaakt?” en “Waar moest je achter de planning aan?” Hij verdedigt niets en schrijft het op.\n\nDaarna vraagt hij of het project als klantcase mag, met of zonder naam, en belooft de tekst eerst ter goedkeuring te sturen. Na het gesprek: het bureau besluit tot één A4 per stuurgroep en een vaste planningsupdate. De partner mailt de plantmanager wat er met zijn feedback gebeurt."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Een evaluatieformulier? Ik heb er deze maand al vier gekregen.”",
      "recall": [
        {
          "q": "Twintig contactpersonen bij klanten beantwoorden de aanbevelingsvraag. Negen geven een 9 of 10, zes een 7 of 8, en vijf een 6 of lager. Wat is de Net Promoter Score?",
          "number": 20,
          "tolerance": 0.5,
          "unit": "",
          "why": "Promotors: 9 / 20 = 45%. Critici: 5 / 20 = 25%. NPS: 45 − 25. De passieven tellen niet mee in de aftreksom.",
          "hint": "Reken uit welk percentage promotor is en welk percentage criticus, en trek ze van elkaar af."
        },
        {
          "q": "Een sponsor geeft op de aanbevelingsvraag een 8 en zegt dat het project goed ging. Hoe telt hij mee in de Net Promoter Score?",
          "options": [
            "Als promotor, want een 8 is ruim voldoende en dus een positieve aanbeveling",
            "Als criticus, want een 8 ligt lager dan de 9 die de NPS als aanbeveling telt",
            "Als passief: hij telt mee in het aantal antwoorden, maar niet in de aftreksom",
            "Niet, want de NPS kijkt naar de uitersten van de schaal en niet naar het midden"
          ],
          "answer": "Als passief: hij telt mee in het aantal antwoorden, maar niet in de aftreksom",
          "why": "Een 8 is passief: tevreden, maar niet enthousiast. Passieven tellen in het totaal mee en niet in de aftreksom van promotors min critici."
        },
        {
          "q": "Je bureau heeft dit jaar twaalf klantevaluaties. De partners willen de NPS vergelijken met vorig jaar. Waar haal je het meeste uit?",
          "options": [
            "Uit de redenen achter de scores, want een getal uit twaalf antwoorden schommelt door toeval",
            "Uit de NPS op één decimaal nauwkeurig, want dat maakt klanten onderling vergelijkbaar",
            "Uit de verschuiving ten opzichte van vorig jaar, want die laat de richting van de tevredenheid zien",
            "Uit de laagste score van het jaar, want daar zit de grootste kans op verbetering"
          ],
          "answer": "Uit de redenen achter de scores, want een getal uit twaalf antwoorden schommelt door toeval",
          "why": "Met twaalf antwoorden schommelt het getal flink door toeval: één klant meer of minder verschuift het. De redenen vertellen wat je moet veranderen."
        },
        {
          "q": "Je wilt het project als klantcase op de website zetten, met de naam van de klant. Wat regel je?",
          "options": [
            "Niets: het resultaat is van het bureau, dus de klant hoeft niet te tekenen",
            "Een mondeling akkoord van de projectleider bij de klant, vastgelegd in een gespreksnotitie",
            "De naam weglaten; dan is er geen toestemming meer nodig",
            "Schriftelijke toestemming, en de klant keurt de tekst goed"
          ],
          "answer": "Schriftelijke toestemming, en de klant keurt de tekst goed",
          "why": "Klantgegevens en resultaten zijn vaak vertrouwelijk. Schriftelijke toestemming en een goedgekeurde tekst voorkomen problemen."
        },
        {
          "q": "De sponsor vraagt waar de klantevaluatie eigenlijk over gaat. Wat antwoord je?",
          "options": [
            "Over wat het bureau leverde en hoe de samenwerking ging",
            "Over jouw persoonlijke functioneren tijdens het project",
            "Over de volgende opdracht en wat die moet kosten",
            "Over de interne afspraken van het bureau met de klant"
          ],
          "answer": "Over wat het bureau leverde en hoe de samenwerking ging",
          "why": "Je eigen functioneren is je reflectie. De evaluatie gaat over wat het bureau leverde en hoe, en een volgende opdracht is een ander gesprek."
        }
      ],
      "practice": [
        {
          "q": "Koppel elke score op de aanbevelingsvraag aan de groep.",
          "kind": "match",
          "pairs": [
            [
              "9 of 10",
              "Promotor"
            ],
            [
              "7 of 8",
              "Passief"
            ],
            [
              "0 tot en met 6",
              "Criticus"
            ]
          ],
          "why": "Een 9 of 10 telt als promotor, een 7 of 8 als passief en een 6 of lager als criticus. Alleen promotors en critici gaan in de aftreksom."
        },
        {
          "q": "Het project wordt een klantcase op de website. Wat regel je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het verhaal publiceren zonder overleg, want het resultaat is van het bureau",
            "Schriftelijk toestemming vragen",
            "De klant de tekst laten goedkeuren",
            "De naam weglaten en daarna geen toestemming meer vragen",
            "De klant vertellen wat je met zijn feedback doet"
          ],
          "answers": [
            "Schriftelijk toestemming vragen",
            "De klant de tekst laten goedkeuren",
            "De klant vertellen wat je met zijn feedback doet"
          ],
          "why": "Resultaten van een klant zijn vaak vertrouwelijk, dus je hebt schriftelijke toestemming en een goedgekeurde tekst nodig. Terugkoppelen over de feedback sluit de lus."
        }
      ],
      "situation": {
        "scene": "Een week na de afsluiting bij een metaalbedrijf wil je manager dat jij de sponsor belt “voor een snelle evaluatie, en vraag meteen of er nog vervolgwerk is”.",
        "ask": "Wat stel je voor?",
        "model": "“Een evaluatie lijkt me heel nuttig, maar ik zou hem niet zelf doen: tegen mij is de sponsor vooral beleefd. Kun jij hem bellen, met de vier vragen en de aanbevelingsvraag? En ik zou het vervolgwerk erbuiten houden. Begint hij er zelf over, dan plannen we een apart gesprek. Anders voelt de evaluatie als een verkooppraatje.”",
        "rubric": [
          "Stelt voor dat iemand anders dan de projectleider de evaluatie doet",
          "Noemt een korte, vaste opzet van vragen",
          "Houdt evaluatie en verkoop gescheiden"
        ],
        "pushback": {
          "lines": [
            "“Jij kent hem het best. Als ik bel, krijg ik een standaardantwoord.”",
            "“Het is zonde om hem te bellen en niet naar vervolgwerk te vragen.”"
          ],
          "model": "“Juist omdat hij mij kent, spaart hij me. Bij jou zegt hij eerder wat beter kon, en dat willen we horen. En als we nu om werk vragen, wordt elk antwoord voorzichtig. Een goede evaluatie is de beste opening voor vervolgwerk; begint hij erover, dan pak ik het meteen op.”",
          "rubric": [
            "Erkent dat de projectleider de sponsor het best kent",
            "Houdt vast aan een onafhankelijke evaluatie zonder verkoop",
            "Laat zien hoe vervolgwerk wel aan bod kan komen"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit hoe je een klantevaluatie houdt en wat je met de NPS wel en niet kunt.",
      "terms": [
        {
          "term": "Klantevaluatie",
          "def": "Een gesprek met de sponsor na de afsluiting over wat het bureau leverde en hoe de samenwerking ging."
        },
        {
          "term": "Net Promoter Score",
          "def": "Het percentage klanten dat 9 of 10 geeft op de aanbevelingsvraag, min het percentage dat 0 tot en met 6 geeft."
        },
        {
          "term": "Promotor",
          "def": "Iemand die op de aanbevelingsvraag 9 of 10 geeft."
        },
        {
          "term": "Criticus",
          "def": "Iemand die op de aanbevelingsvraag 0 tot en met 6 geeft."
        },
        {
          "term": "Klantcase",
          "def": "Een kort verhaal over probleem, aanpak en resultaat van een project, met toestemming van de klant."
        }
      ]
    },
    {
      "id": "pm.close.exit",
      "gist": "Ga weg zonder afhankelijkheid: bouw het vermogen van de klant op, bouw je aanwezigheid af, en wees open over een belangenconflict bij een vervolg.",
      "title": "Weggaan zonder afhankelijkheid",
      "pre": [
        {
          "q": "Een klant wil dat jij het probleem oplost en een rapport levert; jij wilt dat zijn eigen planners het na je vertrek kunnen. Welke aanpak noemt Schein procesadvies?",
          "options": [
            "Jij lost het probleem op en levert een rapport met aanbevelingen",
            "Jij blijft aanwezig en leidt het werk tot het resultaat is bevestigd",
            "Jij brengt een vaste methode in die je bij andere klanten ook gebruikt",
            "Jij helpt de planners hun eigen probleem te zien en zelf op te lossen"
          ],
          "answer": "Jij helpt de planners hun eigen probleem te zien en zelf op te lossen",
          "why": "Bij procesadvies bouwt de klant zelf het vermogen op. Na het project kan hij verder zonder de adviseur."
        }
      ],
      "parts": [
        {
          "id": "choice",
          "title": "Verlengen, opnieuw of stoppen",
          "teach": [
            "Peter Block beschrijft in Flawless Consulting (eerste druk 1981) vijf fases van een adviesopdracht. De laatste heet verlengen, opnieuw beginnen of beëindigen (extension, recycle or termination). Verlengen is doorgaan met dezelfde opdracht, opnieuw beginnen is een nieuwe opdracht met een nieuw doel, beëindigen is afscheid nemen. Kies daar bewust, in plaats van het project te laten doorsudderen.",
            "De toets is eenvoudig: kan de klant het zonder jou? Dan is de lijn klaar om het werk over te nemen. Hier gaat het om jouw vertrek als adviseur."
          ],
          "why": [
            "Een opdracht die niemand afsluit, loopt door zonder doel en kost de klant geld. Kiezen dwingt je te zeggen wat de volgende periode moet opleveren.",
            "Kan de klant het zonder jou, dan zit het vermogen bij hen. Kan hij het niet, dan blijft hij van jou afhankelijk."
          ],
          "simpler": [
            "Denk aan een zomerhuurcontract dat afloopt. Je kunt verlengen, een nieuw contract voor een ander huis sluiten, of de sleutel teruggeven. Laat je het stilzwijgend doorlopen, dan weet niemand meer wat de afspraak was.",
            "Denk aan een zwemleraar die vraagt of het kind ook zonder hem zwemt. Kan het kind dat, dan is de les klaar; zo niet, dan is er nog werk."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "process",
          "title": "Procesadvies en kennisoverdracht",
          "teach": [
            "Edgar Schein maakte in Process Consultation (1969) onderscheid tussen de expert die het probleem voor de klant oplost en procesadvies (process consultation): de klant helpen zijn eigen probleem te zien en op te lossen. Bij de tweede blijft er meer achter als jij weg bent.",
            "Kennisoverdracht (knowledge transfer) is dan geen bijzaak maar een doel: wie kan na jou de analyse doen, het overleg leiden, de standaard aanpassen?"
          ],
          "why": [
            "Een expert die het probleem oplost, neemt het vermogen mee als hij vertrekt. Wie de klant helpt het zelf te zien, laat de vaardigheid achter.",
            "Zonder iemand die het overneemt, valt het werk om als jij weggaat. Daarom vraag je bij elke taak: wie kan dit na mij?"
          ],
          "simpler": [
            "Denk aan een fietsenmaker die een band plakt voor een kind of die laat zien hoe je het zelf doet. De tweede zorgt dat het kind de volgende lekke band zelf oplost.",
            "Denk aan een verkeersleider die voor een vakantie een collega inwerkt. De stappen worden opgeschreven en voorgedaan, zodat de collega de dienst alleen kan draaien. Zo loopt het werk door als de verkeersleider weg is."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "dependency",
          "title": "Afhankelijkheid herkennen",
          "teach": [
            "Afhankelijkheid (dependency) is het omgekeerde: het werk loopt alleen als jij er bent. Signalen: het dagelijkse overleg valt uit als jij ziek bent, de klant belt jou in plaats van zijn eigen eigenaar, niemand anders snapt het rekenblad.",
            "Mariana Mazzucato en Rosie Collington stellen in The Big Con (2023) dat langdurig leunen op adviesbureaus organisaties kennis kan kosten. Adviesbureaus bestrijden dat beeld, maar de vraag is terecht."
          ],
          "why": [
            "Als het werk alleen met jou loopt, heeft de klant het vermogen niet overgenomen. Dat zie je aan wat er gebeurt als jij er een dag niet bent.",
            "Wie lang op een bureau leunt, leert minder zelf te doen. Het debat gaat erover of dat vaak gebeurt, omdat bureaus en critici verschillende voorbeelden noemen."
          ],
          "simpler": [
            "Denk aan een bakkerij waar alleen de eigenaar het deeg kan maken. Is hij ziek, dan ligt het werk stil. Dat is een teken dat het vermogen niet is gedeeld.",
            "Denk aan een gezin dat steeds de hulp van een buurman inroept voor elke klus. Na een paar jaar weet niemand in huis nog hoe de kraan werkt."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "conflict",
          "title": "Belangenconflict",
          "teach": [
            "Een belangenconflict (conflict of interest) ligt op de loer als je een vervolgproject adviseert dat jij zelf zou uitvoeren. Dat mag, maar wees open: noem het, en geef ook de optie dat de klant het zelf doet of een ander bureau vraagt."
          ],
          "why": [
            "De klant weet dat je aan een vervolgproject verdient. Door het te noemen en alternatieven te geven, laat je zien dat je advies niet door dat belang wordt gestuurd."
          ],
          "simpler": [
            "Denk aan een makelaar die je een huis aanraadt waarvan hij ook de verkoper is. Zegt hij dat erbij en noemt hij ook andere huizen, dan kun je zijn advies beter wegen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "extend",
          "title": "Verlenging en afbouw",
          "teach": [
            "Komt er een verzoek om te verlengen, vraag dan eerst wat er mis zou gaan zonder jou. Vaak is een afbouw beter: elke paar weken minder aanwezig, bijvoorbeeld telkens de helft van de dagen, tot de eigenaar het alleen doet, in stappen en met een afgesproken succescriterium.",
            "Waar experts over discussiëren: is langdurige begeleiding slecht? Sommigen zeggen dat coaching over een jaar echt waarde kan hebben, als het vermogen van de klant zichtbaar groeit. Anderen zien elke verlenging als teken dat de overdracht mislukte. Neem netjes afscheid: bedank het team, laat je contactgegevens achter, en zeg wanneer de afgesproken follow-up is. Een scherpe vraag aan jezelf: “Wat gebeurt er als ik morgen niet meer kom?”"
          ],
          "why": [
            "Wat er zonder jou misgaat, laat zien waar de klant nog niet zelfstandig is. Stapsgewijs afbouwen geeft de eigenaar tijd te oefenen terwijl jij nog kunt bijsturen.",
            "Coaching kan het vermogen zichtbaar laten groeien, maar dezelfde verlenging kan ook een teken zijn dat de overdracht niet werkte. Welke van de twee het is, verschilt per geval."
          ],
          "simpler": [
            "Denk aan een rijinstructeur die eerst naast je zit, dan op de achterbank en dan thuis blijft. Zo oefen je met hulp in de buurt tot je het alleen kunt.",
            "Denk aan een ouder die een kind langzaam meer loslaat bij het fietsen naar school. In het begin erachteraan, dan een stukje voor, tot het kind zelf gaat. Blijft hij elk jaar meefietsen, dan zegt dat iets over de overdracht."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een zuivelfabriek is het project afgesloten. De sponsor vraagt je drie maanden te blijven, drie dagen per week, “om een oogje in het zeil te houden”. In de praktijk leid jij nog steeds het dagelijkse stopoverleg, waarin het team de stops van gisteren bespreekt; de productiemanager schuift aan maar zegt weinig. Je bureau zou de verlenging graag hebben.",
            "ask": "Wat stel je de sponsor voor?",
            "reveal": "Eerst vragen wat er volgens hem misgaat zonder jou. Het eerlijke antwoord: het stopoverleg valt dan om, en dat is een teken van afhankelijkheid.\n\nVoorstel: een afbouw van zes weken in plaats van drie maanden. Week 1 en 2 leidt de productiemanager het overleg en zit jij ernaast; week 3 tot 6 kom je één dag per week; daarna alleen de afgesproken follow-up. Succes is: het overleg loopt twee weken zonder jou. Je zegt erbij dat dit voor het bureau minder omzet is, en dat je het toch zo adviseert."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Kun je niet gewoon nog een paar maanden blijven? Dan weten we zeker dat het goed gaat.”",
      "recall": [
        {
          "q": "Je leidt al zes weken het dagelijkse stopoverleg bij een klant. Welk signaal wijst erop dat het werk afhankelijk is van jou als adviseur?",
          "options": [
            "De klant stelt kritische vragen over de dagelijkse planning en je aanpak",
            "Het dagelijkse overleg valt uit als jij er een dag niet bent",
            "De klant wil een eindrapport met de analyses erbij",
            "De sponsor wil drie maanden na de afsluiting een follow-up"
          ],
          "answer": "Het dagelijkse overleg valt uit als jij er een dag niet bent",
          "why": "Als het werk alleen loopt met jou erbij, is het vermogen niet bij de klant terechtgekomen. Kritische vragen, een rapport en een follow-up zijn gewoon goed klantgedrag."
        },
        {
          "q": "Je adviseert een vervolgproject dat jouw bureau zou uitvoeren. Hoe ga je om met het belangenconflict?",
          "options": [
            "Het niet noemen, want de klant weet toch wel dat je eraan verdient",
            "Het advies door een collega laten geven, zodat de klant het niet van jou hoort",
            "Het noemen en ook de opties geven dat de klant het zelf doet of een ander bureau vraagt",
            "Een korting geven op het vervolgproject, zodat het belang in evenwicht is"
          ],
          "answer": "Het noemen en ook de opties geven dat de klant het zelf doet of een ander bureau vraagt",
          "why": "Openheid en echte alternatieven maken je advies geloofwaardig, ook als het meer werk voor jou betekent."
        },
        {
          "q": "Een klant vraagt of je blijft nu het project is afgesloten. Block noemt voor de laatste fase van een adviesopdracht drie keuzes. Welke drie legt hij je voor?",
          "options": [
            "Verlengen, opnieuw beginnen of beëindigen",
            "Overdragen, afbouwen of doorverwijzen",
            "Verlengen, afbouwen of doorverwijzen",
            "Beëindigen, evalueren of opnieuw beginnen"
          ],
          "answer": "Verlengen, opnieuw beginnen of beëindigen",
          "why": "Block wil dat je die keuze bewust maakt, samen met de klant, in plaats van het project te laten doorlopen."
        },
        {
          "q": "Je bent drie dagen per week bij een klant. Je spreekt een afbouw af: elke vier weken halveer je je aanwezigheid, tot je onder een halve dag per week zit en alleen nog de follow-ups doet. Na hoeveel periodes van vier weken is dat?",
          "number": 3,
          "tolerance": 0.1,
          "unit": "periodes",
          "why": "3 → 1,5 → 0,75 → 0,375 dag per week. Pas na de derde halvering zit je onder een halve dag.",
          "hint": "Halveer de drie dagen telkens en tel hoe vaak tot je onder een halve dag zit."
        },
        {
          "q": "Je werk bij de klant loopt af en je wilt geen afhankelijkheid achterlaten. Welke vraag stel je bij elke taak die je nu doet?",
          "options": [
            "Wie kan dit na mij doen, en wat moet die persoon daarvoor kunnen?",
            "Hoe leg ik dit zo vast dat de klant mij kan bellen als er iets misgaat?",
            "Welke taak houd ik het langst zelf, zodat de kwaliteit gewaarborgd blijft?",
            "Welke taak geef ik door aan een collega van mijn bureau?"
          ],
          "answer": "Wie kan dit na mij doen, en wat moet die persoon daarvoor kunnen?",
          "why": "Kennisoverdracht is een doel: vraag je bij elke taak wie het na jou kan, dan blijft het vermogen bij de klant. De andere vragen houden het werk bij jou of je bureau."
        }
      ],
      "practice": [
        {
          "q": "Welke signalen wijzen op afhankelijkheid van jou als adviseur? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De klant stelt kritische vragen over je aanpak",
            "Het dagelijkse overleg valt uit als jij ziek bent",
            "Niemand anders snapt het rekenblad",
            "De sponsor wil drie maanden later een follow-up",
            "De klant belt jou in plaats van zijn eigen eigenaar"
          ],
          "answers": [
            "Het dagelijkse overleg valt uit als jij ziek bent",
            "Niemand anders snapt het rekenblad",
            "De klant belt jou in plaats van zijn eigen eigenaar"
          ],
          "why": "Signalen van afhankelijkheid zijn dat het werk alleen loopt met jou. Kritische vragen en een follow-up zijn gewoon goed klantgedrag."
        },
        {
          "q": "Koppel elke keuze aan wat ze betekent.",
          "kind": "match",
          "pairs": [
            [
              "Verlengen",
              "Doorgaan met dezelfde opdracht"
            ],
            [
              "Opnieuw beginnen",
              "Een nieuwe opdracht met een nieuw doel"
            ],
            [
              "Beëindigen",
              "Afscheid nemen en de klant zelfstandig laten werken"
            ]
          ],
          "why": "Verlengen is doorgaan met dezelfde opdracht, opnieuw beginnen een nieuwe opdracht met nieuw doel en beëindigen afscheid nemen."
        }
      ],
      "situation": {
        "scene": "Laatste week bij een metaalbewerker. De plantmanager zegt: “Eerlijk gezegd weet ik niet of we het zonder jou redden. Kun je niet in dienst komen, of blijven als vaste adviseur?” Het weekoverleg wordt nog steeds door jou geleid.",
        "ask": "Wat zeg je?",
        "model": "“Dank je, dat waardeer ik. Maar als het alleen loopt met mij erbij, heb ik mijn werk nog niet af. Ik stel voor dat de productieleider de komende vier weken het weekoverleg leidt en ik ernaast zit, daarna kom ik alleen nog naar de follow-ups. Als het dan nog niet loopt, kijken we samen wat er echt nodig is.”",
        "rubric": [
          "Bedankt voor het compliment zonder op het aanbod in te gaan",
          "Benoemt de afhankelijkheid als iets wat opgelost moet worden",
          "Stelt een concrete afbouw voor met een eigenaar bij de klant"
        ],
        "pushback": {
          "lines": [
            "“De productieleider heeft daar het overzicht niet voor. Bij jou loopt het gewoon.”",
            "“Je bureau verdient er toch aan? Waarom zou je nee zeggen?”"
          ],
          "model": "“Het overzicht krijgt hij juist door het te doen, met mij ernaast. En ja, mijn bureau verdient eraan, daarom zeg ik het eerlijk: blijven kost jullie geld en lost niets op. Als hij na vier weken echt vastloopt, kijken we wat hij mist. Zullen we maandag beginnen?”",
          "rubric": [
            "Erkent de twijfel over de productieleider",
            "Is open over het eigen belang van het bureau",
            "Houdt vast aan de afbouw met een concrete start"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit hoe je als adviseur weggaat zonder dat de klant van je afhankelijk blijft.",
      "terms": [
        {
          "term": "Procesadvies",
          "def": "Adviseren door de klant te helpen zijn eigen probleem te zien en op te lossen, zodat hij het daarna zelf kan."
        },
        {
          "term": "Kennisoverdracht",
          "def": "Zorgen dat mensen bij de klant de analyse, het overleg en de standaard zelf kunnen."
        },
        {
          "term": "Afhankelijkheid",
          "def": "Een situatie waarin het werk alleen loopt als de adviseur er is."
        },
        {
          "term": "Belangenconflict",
          "def": "Een situatie waarin je eigen belang, zoals vervolgwerk, je advies kan kleuren."
        },
        {
          "term": "Afbouw",
          "def": "Stap voor stap minder aanwezig zijn, tot de eigenaar het werk alleen doet."
        }
      ]
    }
  ]
};
