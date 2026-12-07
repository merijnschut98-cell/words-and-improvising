// Toetsbank eng.fluids (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... worden nooit hergebruikt; een vervallen vraag komt in retired.
// Merijn, 6 dec: geen enkele vraag uit de lessen komt terug; een variant (zelfde vraag, alle getallen anders) is hooguit een vijfde van de bank. Deze bank heeft er geen.
export default {
  items: [
    // ---- pipes: Stroming en druk in leidingen ----
    {
      id: 'b1',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Daarboven nemen erosie (de vloeistof slijt de leiding weg), geluid en drukval toe; daaronder kunnen vaste deeltjes bezinken.'
      },
      q: 'Een afvalwaterpomp verpompt 36 m³ per uur zandig spoelwater door een DN100-leiding (neem de binnendiameter als 100 mm). Om energie te besparen draaien de operators het debiet met een frequentieregelaar terug naar 10 m³ per uur. Binnen enkele weken loopt de leiding vol zand. Wat is er het meest waarschijnlijk gebeurd?',
      options: [
        'Het debiet werd laminair bij 10 m³ per uur, waardoor het water dik werd en het zand niet meer werd meegevoerd',
        'De snelheid steeg bij het lagere debiet naar zo’n 3,5 m/s, en het zand schuurde de wand tot de leiding helemaal vastliep',
        'De snelheid zakte naar zo’n 0,35 m/s, onder de gebruikelijke 1 tot 3 m/s, waardoor het zand op de leidingbodem bezonk',
        'De drukval nam toe bij het lagere debiet, waardoor de pomp het zand niet meer met het water mee kon voeren'
      ],
      answer: 'De snelheid zakte naar zo’n 0,35 m/s, onder de gebruikelijke 1 tot 3 m/s, waardoor het zand op de leidingbodem bezonk',
      why: 'Snelheid = debiet / doorsnede: 10 / 3.600 = 0,00278 m³/s door 0,00785 m² is zo’n 0,35 m/s, tegen 1,3 m/s eerst. Onder ruwweg 1 m/s bezinkt zand. De stroming is nog turbulent (getal van Reynolds zo’n 35.000) en de drukval daalde met het kwadraat van het debiet, dus de andere verklaringen vallen af. Een frequentieregelaar bespaart alleen energie zolang de leiding het vaste materiaal in beweging houdt: stel een minimumtoerental in of kies een kleinere leiding.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In de praktijk geeft elke bocht, afsluiter en filter zijn eigen drukval; engineers tellen elk als een stuk rechte leiding dat evenveel verliest.'
      },
      kind: 'num',
      q: 'Een schone DN80-waterleiding heeft 50 m rechte buis, 4 bochten en één zeef. Neem aan dat elke bocht evenveel druk verliest als 2,5 m rechte buis en de schone zeef evenveel als 10 m. Rechte DN80-buis verliest bij dit debiet 0,5 bar per 100 m. Hoe groot is de totale drukval door wrijving in de leiding, in bar?',
      number: 0.35,
      tolerance: 0.01,
      unit: 'bar',
      why: 'Equivalente lengte = 50 + 4 × 2,5 + 10 = 70 m; bij 0,5 bar per 100 m is dat 0,35 bar. Als de zeef verstopt raakt en driemaal zoveel verliest, telt hij voor 30 m mee en komt de leiding op 90 m, oftewel 0,45 bar: één vuile zeef voegt 0,1 bar toe aan de hele leiding.',
      hint: 'Tel elk onderdeel als een stuk rechte buis en tel het op bij de 50 m.'
    },
    {
      id: 'b3',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Het getal van Reynolds zegt welke: dichtheid × snelheid × diameter / viscositeit (hoe dik de vloeistof is).'
      },
      kind: 'all',
      q: 'Glucosesiroop stroomt door een DN50-leiding bij een getal van Reynolds van zo’n 900, dus de stroming is laminair en de siroop mengt nauwelijks. De fabriek wil turbulente stroming. Welke wijzigingen verhogen het getal van Reynolds, bij verder gelijke omstandigheden? Kies alle juiste.',
      options: [
        'De siroop opwarmen, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen',
        'Hetzelfde debiet door een wijdere DN80-leiding pompen',
        'De siroop koelen om verwarmingsenergie te besparen',
        'De leiding korter maken'
      ],
      answers: [
        'De siroop opwarmen, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen'
      ],
      why: 'Getal van Reynolds = dichtheid × snelheid × diameter / viscositeit. Warmere siroop heeft een lagere viscositeit en meer debiet geeft een hogere snelheid: beide verhogen het getal. Een wijdere leiding bij gelijk debiet verlaagt de snelheid met het kwadraat van de diameter, terwijl de diameter zelf maar evenredig stijgt, dus het getal daalt. Koelen maakt de siroop dikker. De lengte van de leiding komt in het getal van Reynolds niet voor.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Bij turbulente stroming lezen engineers hem af uit het Moody-diagram (Moody chart), in 1944 gepubliceerd door Lewis Moody: een grafiek van f tegen het getal van Reynolds, met één lijn per relatieve ruwheid.'
      },
      q: 'Zware stookolie stroomt bij 20 °C door een DN80-leiding met een getal van Reynolds van zo’n 1.200. Een verwarmer verlaagt de viscositeit tot een derde bij hetzelfde debiet. Wat kun je daarna zeggen over de wrijvingsfactor f?',
      options: [
        'Het getal van Reynolds is nu zo’n 3.600, tussen laminair en turbulent in, dus noch 64 / Re noch het Moody-diagram is betrouwbaar',
        'Het getal van Reynolds is nu zo’n 3.600, dus de stroming is turbulent en f is direct af te lezen in het Moody-diagram',
        'Het getal van Reynolds blijft zo’n 1.200 omdat het debiet niet veranderde, dus f blijft op 64 / 1.200 = 0,053',
        'Het getal van Reynolds daalde naar zo’n 400 omdat dunne olie minder wrijft, dus f wordt 64 / 400 = 0,16 en de drukval stijgt sterk'
      ],
      answer: 'Het getal van Reynolds is nu zo’n 3.600, tussen laminair en turbulent in, dus noch 64 / Re noch het Moody-diagram is betrouwbaar',
      why: 'Getal van Reynolds = dichtheid × snelheid × diameter / viscositeit, dus een derde van de viscositeit geeft drie keer het getal: zo’n 3.600. Laminaire stroming eindigt rond 2.300 en turbulente begint rond 4.000. Daartussen springt de stroming onvoorspelbaar heen en weer en is f niet uit 64 / Re of uit het diagram te halen; engineers ontwerpen weg van dat gebied of meten de drukval. Voor het verwarmen was f 64 / 1.200 = 0,053.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Bochten, T-stukken, afsluiters en vuilfilters geven een lokale weerstand (minor loss): K × ρ × v² / 2, met K een getal per onderdeel uit tabellen.'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende getal in.',
      text: 'Een volledig open klepafsluiter (K = 8) zit in een leiding met een binnendiameter van 100 mm en een wrijvingsfactor f van 0,025. Zijn drukverlies is gelijk aan dat van ___ m rechte buis met dezelfde diameter.',
      accept: [
        '32'
      ],
      why: 'Het onderdeel verliest K × ρv² / 2, rechte buis verliest f × (L / D) × ρv² / 2. Gelijk verlies geeft L = K × D / f = 8 × 0,1 / 0,025 = 32 m. Zo vertalen engineers een tabel met K-waarden naar een equivalente leidinglengte, en daarom kunnen een paar afsluiters en bochten een compacte leiding twee keer zo lang maken.',
      hint: 'Stel K × snelheidsdruk gelijk aan f × (L / D) × snelheidsdruk; de snelheidsdruk valt weg.'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Hij hangt af van het getal van Reynolds uit de vorige les, en de ruwheid van de wand vergeleken met de diameter.'
      },
      kind: 'order',
      q: 'Vier leidingen voeren water bij een getal van Reynolds van 100.000. Zet ze op volgorde van wrijvingsfactor f, van laag naar hoog. De wandruwheid is de hoogte van de oneffenheden op de wand.',
      items: [
        'Een kunststof leiding: ruwheid 0,002 mm, binnendiameter 100 mm',
        'Een oude gietijzeren hoofdleiding: ruwheid 0,25 mm, binnendiameter 250 mm',
        'Een nieuwe stalen leiding: ruwheid 0,05 mm, binnendiameter 20 mm',
        'Een sterk beschaalde stalen leiding: ruwheid 1 mm, binnendiameter 100 mm'
      ],
      why: 'Het Moody-diagram geeft f bij de relatieve ruwheid, de ruwheid gedeeld door de diameter: 0,002 / 100 = 0,00002, 0,25 / 250 = 0,001, 0,05 / 20 = 0,0025 en 1 / 100 = 0,01. De oude ruwe hoofdleiding in een wijde buis wint het nog van het nieuwe, dunne stalen buisje, omdat de oneffenheden klein zijn vergeleken met de diameter. De wrijvingsfactoren zijn ruwweg 0,018, 0,022, 0,027 en 0,038.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Tegen drukstoten: kleppen langzaam sluiten, ruim langer dan de tijd die de golf nodig heeft om de leiding op en neer te lopen, en windketels (surge vessels) op lange leidingen.'
      },
      q: 'Een stalen waterleiding van 900 m voert water met 2,0 m/s. De drukgolf loopt er met 1.200 m/s doorheen (dichtheid 1.000 kg/m³). De operators willen de afsluiter aan het eind van de leiding in 0,8 s sluiten. Welke bewering klopt?',
      options: [
        'Een stop vanaf 2 m/s geeft een drukstoot van maar 12 bar, dus sluiten in 0,8 s is traag genoeg',
        'De golf heeft 2 × 900 / 1.200 = 1,5 s nodig voor heen en terug, dus sluiten in 0,8 s geeft de volle drukstoot van zo’n 24 bar',
        'Een drukstoot van zo’n 24 bar ontstaat als het sluiten langer dan 1,5 s duurt, omdat de golf dan tijd krijgt om volledig op te bouwen',
        'De sluittijd maakt geen verschil, omdat de drukstoot volgt uit de lengte van de leiding en het debiet'
      ],
      answer: 'De golf heeft 2 × 900 / 1.200 = 1,5 s nodig voor heen en terug, dus sluiten in 0,8 s geeft de volle drukstoot van zo’n 24 bar',
      why: 'Joukowsky: 1.000 × 1.200 × 2,0 = 2,4 miljoen Pa = 24 bar. Deze volle waarde ontstaat als de klep sneller sluit dan de golf nodig heeft voor heen en terug, 2 × 900 / 1.200 = 1,5 s. Sluiten ruim boven 1,5 s, bijvoorbeeld in 10 s, laat de teruggekaatste golf de druk ontlasten en verkleint de stoot sterk. De helft van 24 bar hoort bij een snelheidsverandering van 1 m/s, niet van 2 m/s.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts discussiëren over het eindorgaan: een klep regelt snel en fijn; een toerenregeling (volgend onderwerp) verspilt minder.'
      },
      q: 'Een pomp voert water omhoog naar een hoge tank. De statische opvoerhoogte is 4,5 bar en de wrijvingsdrukval is 1,5 bar bij het volle debiet van 40 m³ per uur. Bij het halve debiet van 20 m³ per uur dat de fabriek het grootste deel van het jaar nodig heeft, verstookt een regelklep gemeten 3,0 bar. Een leverancier zegt dat een frequentieregelaar in plaats van de klep het pompvermogen bij half debiet met 87% verlaagt, zoals de derdemachtswet zegt. Neem hetzelfde debiet, geen regelaarverliezen en wrijving die met het kwadraat van het debiet groeit. Hoe groot is ongeveer de besparing op hydraulisch vermogen?',
      options: [
        'Zo’n 87%, omdat de derdemachtswet het vermogen van een centrifugaalpomp bij half toerental vastlegt, ook met statische druk',
        'Zo’n 62%, omdat de opvoerhoogte daalt van 7,9 naar 4,9 bar en de pomp dat deel overhoudt',
        'Zo’n 19%, omdat de 1,5 bar wrijving het enige is dat bespaard kan worden terwijl de statische druk blijft',
        'Zo’n 38%, omdat bij hetzelfde debiet de benodigde opvoerhoogte daalt van 7,9 naar 4,9 bar, nu de klep zijn 3,0 bar niet meer verstookt'
      ],
      answer: 'Zo’n 38%, omdat bij hetzelfde debiet de benodigde opvoerhoogte daalt van 7,9 naar 4,9 bar, nu de klep zijn 3,0 bar niet meer verstookt',
      why: 'Met de klep maakt de pomp 4,5 + 0,375 + 3,0 = 7,9 bar bij 20 m³ per uur (de wrijving is 1,5 × (20 / 40)² = 0,375 bar). Met een regelaar staat de klep open en heeft de pomp maar 4,5 + 0,4 = 4,9 bar nodig. Bij hetzelfde debiet daalt het hydraulisch vermogen met 1 − 4,9 / 7,9 = 38%. De derdemachtswet geldt alleen in een systeem zonder statische druk; hier is 4,5 van de 6,0 bar bij vol debiet statisch, dus de echte besparing is minder dan de helft van de beloofde 87%.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'De wrijvingsdrukval schaalt dus met ongeveer 1 / D⁵.'
      },
      kind: 'num',
      q: 'Na twaalf jaar zit er aanslag op de wand van een stalen leiding van 100 mm: de binnendiameter is gekrompen tot 92 mm en de wrijvingsfactor is gestegen van 0,020 naar 0,026. Het debiet is gelijk gebleven. Met hoeveel procent is de wrijvingsdrukval gestegen?',
      number: 97,
      tolerance: 1.5,
      unit: '%',
      why: 'Bij gelijk debiet schaalt de drukval met f / D⁵: (100 / 92)⁵ = 1,52 en 0,026 / 0,020 = 1,30, samen 1,97. De drukval is bijna verdubbeld, en het wrijvingsvermogen daarmee: dezelfde pomp levert elk jaar minder en niemand merkt het tot er een nieuwe gebruiker bijkomt.',
      hint: 'Vermenigvuldig het effect van de smallere buis (diameter tot de vijfde macht) met het effect van de hogere wrijvingsfactor.'
    },
    {
      id: 'b10',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Vervangen door een dikkere legt de productie stil; een parallelle leiding ernaast verdeelt het debiet, en twee gelijke leidingen dragen elk de helft, dus de drukval zakt naar zo’n kwart.'
      },
      kind: 'best',
      q: 'Een DN100-leiding van 250 m voert 80 m³ per uur en verliest 4,0 bar aan wrijving. Een nieuwe klant heeft 100 m³ per uur nodig en de pomp kan bij dat debiet maximaal 5,0 bar leveren. De leiding vervangen door DN125 kost €70.000 en legt de productie 10 dagen stil, tegen €20.000 per dag. Een tweede, parallelle DN100-leiding kost €55.000 en wordt gebouwd terwijl de fabriek draait. Wat is de beste keuze?',
      options: [
        'Bouw de parallelle DN100-leiding: elk voert 50 m³ per uur, de drukval daalt naar zo’n 1,6 bar en er gaat geen productie verloren',
        'Vervang de leiding door DN125: de drukval daalt naar zo’n 2,1 bar, maar 10 dagen gemiste productie kosten €200.000 bovenop de €70.000',
        'Houd de DN100-leiding en koop een sterkere pomp: de drukval is zo’n 6,3 bar, maar het pompvermogen blijft zo’n vier keer zo hoog',
        'Houd de leiding en de pomp: bij 100 m³ per uur is de drukval zo’n 5,0 bar, en dat past net binnen wat de pomp kan leveren'
      ],
      answer: 'Bouw de parallelle DN100-leiding: elk voert 50 m³ per uur, de drukval daalt naar zo’n 1,6 bar en er gaat geen productie verloren',
      close: 'Vervang de leiding door DN125: de drukval daalt naar zo’n 2,1 bar, maar 10 dagen gemiste productie kosten €200.000 bovenop de €70.000',
      why: 'De drukval volgt het debiet in het kwadraat. In de oude leiding bij 100 m³ per uur: 4,0 × (100 / 80)² = 6,25 bar, boven de 5,0 bar die de pomp kan leveren, dus de drukval lineair schalen naar 5,0 bar is een rekenfout. DN125: × (100 / 125)⁵ = 0,33 geeft 2,1 bar. Parallel: elke leiding voert 50 m³ per uur, 4,0 × (50 / 80)² = 1,6 bar. Beide lossen het debiet op, maar DN125 kost €70.000 plus 10 × €20.000 tegen €55.000 voor de parallelle leiding. Een sterkere pomp verstookt 6,25 tegen 1,6 bar wrijving bij 100 m³ per uur, zo’n vier keer het wrijvingsvermogen, voor de rest van de levensduur van de leiding.'
    },
    // ---- pumps: Pompen ----
    {
      id: 'b11',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Verander het leidingwerk en het werkpunt schuift over de pompkarakteristiek.'
      },
      kind: 'match',
      q: 'Een centrifugaalpomp voedt een koelcircuit. Koppel elke wijziging aan wat het doet met het debiet en met de druk aan de perszijde van de pomp.',
      pairs: [
        [
          'Een afsluiter na de pomp wordt verder dichtgedraaid',
          'Het debiet daalt en de persdruk stijgt'
        ],
        [
          'Een tweede aftakking naar een nieuwe gebruiker wordt geopend',
          'Het debiet stijgt en de persdruk daalt'
        ],
        [
          'De waaier is na jaren in bedrijf afgesleten',
          'Het debiet daalt en de persdruk daalt ook'
        ]
      ],
      why: 'Een afsluiter dichtdraaien maakt de leidingkarakteristiek steiler, dus het werkpunt schuift omhoog langs de pompkarakteristiek: minder debiet bij een hogere opvoerhoogte. Een aftakking openen maakt hem vlakker: meer debiet bij een lagere opvoerhoogte. Een versleten waaier verlaagt de pompkarakteristiek zelf, dus debiet en opvoerhoogte dalen allebei. Een pomp met minder debiet en minder druk is de verdachte; minder debiet met meer druk wijst naar het leidingwerk.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Een verdringerpomp (tandwiel, lob, schroef, zuiger, membraan) duwt per omwenteling een vast volume, dus zijn debiet verandert nauwelijks met de druk.'
      },
      q: 'Een reactor heeft 40 liter per uur van een geconcentreerd additief nodig. De reactordruk varieert tijdens de batch tussen 6 en 10 bar en de dosering moet binnen enkele procenten blijven. Welke pomp past?',
      options: [
        'Een centrifugaalpomp van 1 m³ per uur met een smoorklep in de perszijde om de dosering in te stellen',
        'Een centrifugaalpomp met een afgedraaide waaier, waardoor het debiet daalt naar zo’n 40 liter per uur',
        'Een membraandoseerpomp met een overdrukventiel, omdat het debiet nauwelijks verandert met de druk',
        'Twee kleine centrifugaalpompen parallel, zodat het debiet gelijk blijft als de druk varieert'
      ],
      answer: 'Een membraandoseerpomp met een overdrukventiel, omdat het debiet nauwelijks verandert met de druk',
      why: 'Een verdringerpomp, hier een membraanpomp, verplaatst per slag een vast volume, dus zijn debiet hangt nauwelijks af van de tegendruk; dat past bij doseren, kleine debieten en hoge druk. Het debiet van een centrifugaalpomp zakt als de tegendruk stijgt, dus een verschil van 6 naar 10 bar verschuift de dosering veel meer dan enkele procenten. Het overdrukventiel is nodig omdat een verstopte leiding de druk anders laat oplopen tot er iets breekt.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte; de motor moet dat leveren gedeeld door het pomprendement.'
      },
      kind: 'num',
      q: 'Een centrifugaalpomp met een motor van 30 kW neemt 24 kW aan de as op bij het verpompen van water (1.000 kg/m³) in zijn werkpunt. De fabriek wil in plaats daarvan pekel verpompen, bij gelijk debiet en toerental. Tot welke dichtheid, in kg/m³, kan de pomp draaien voordat de motor van 30 kW vol belast is? Negeer de servicefactor.',
      number: 1250,
      tolerance: 10,
      unit: 'kg/m³',
      why: 'Een centrifugaalpomp geeft bij elke dunne vloeistof dezelfde opvoerhoogte in meters, dus het hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte stijgt evenredig met de dichtheid. 30 / 24 = 1,25, dus tot 1.250 kg/m³. Pekel van 1.300 kg/m³ zou 31,2 kW vragen en de motor overbelasten. De persdruk stijgt met dezelfde factor, en dat moet de drukklasse van de leiding aankunnen.',
      hint: 'De opvoerhoogte blijft gelijk, dus het vermogen volgt één eigenschap van de vloeistof.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In zulke systemen is de besparing kleiner dan de derdemachtswet suggereert: vraag hoeveel van de opvoerhoogte statisch is.'
      },
      kind: 'num',
      q: 'Een pomp heeft op vol toerental de karakteristiek H = 60 − 0,001 Q² (H in meters, Q in m³ per uur). Het systeem heeft 30 m statische opvoerhoogte plus wrijving van 0,002 Q² meter, dus op vol toerental levert de pomp 100 m³ per uur. Een frequentieregelaar verlaagt de frequentie naar 45 Hz, 90% van het volle toerental. Gebruik de affiniteitswetten. Welk debiet levert de pomp bij 45 Hz, in m³ per uur?',
      number: 78.7,
      tolerance: 1,
      unit: 'm³/h',
      why: 'Bij 90% toerental wordt de opvoerhoogte bij nul debiet 60 × 0,9² = 48,6 m, en de kromme verliest nog steeds 0,001 Q²: H = 48,6 − 0,001 Q². Gelijkstellen aan de leidingkarakteristiek, 30 + 0,002 Q², geeft 18,6 = 0,003 Q², dus Q = 78,7 m³ per uur. Het toerental daalde 10% maar het debiet 21%, omdat de 30 m statische opvoerhoogte gehaald moet worden voordat er debiet is. Het debiet volgt het toerental alleen in een systeem zonder statische opvoerhoogte.',
      hint: 'Schaal de opvoerhoogte bij nul debiet met het toerental in het kwadraat, houd de Q²-term en zoek het snijpunt met de leidingkarakteristiek.'
    },
    {
      id: 'b15',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Bij systemen die vooral wrijving zijn, zoals circulatiecircuits, ventilatie en koelcircuits, bespaart toerenregeling meestal veel meer.'
      },
      kind: 'all',
      q: 'Een fabriek overweegt frequentieregelaars voor zes machines. Welke zijn goede kandidaten? Kies alle juiste.',
      options: [
        'Een koudwaterpomp van 75 kW in een gesloten kring zonder hoogteverschil, 8.000 uur per jaar, debiet tussen 40 en 100%',
        'Een ketelvoedingspomp van 30 kW die tegen 25 bar in een trommel perst bij een bijna constant debiet',
        'Een koelwaterpomp van 45 kW in een door wrijving bepaald circuit, het grootste deel van het jaar gesmoord tot zo’n 60% debiet',
        'Een brandwaterpomp van 90 kW die 20 uur per jaar wordt getest',
        'Een ventilator van 37 kW in een kanaalsysteem, met ’s nachts 50% en overdag 100% luchtdebiet',
        'Een pomp van 22 kW die water 50 m omhoog pompt naar een hoge tank, bij een debiet tussen 80 en 100%'
      ],
      answers: [
        'Een koudwaterpomp van 75 kW in een gesloten kring zonder hoogteverschil, 8.000 uur per jaar, debiet tussen 40 en 100%',
        'Een koelwaterpomp van 45 kW in een door wrijving bepaald circuit, het grootste deel van het jaar gesmoord tot zo’n 60% debiet',
        'Een ventilator van 37 kW in een kanaalsysteem, met ’s nachts 50% en overdag 100% luchtdebiet'
      ],
      why: 'Een regelaar loont waar het systeem vooral wrijving heeft en de machine veel uren op deellast draait: de gesloten koudwaterkring, het gesmoorde koelcircuit en de ventilator. De ketelvoedingspomp werkt tegen een hoge vaste druk bij een constant debiet, dus er is geen deellast om op te besparen. De brandpomp draait 20 uur per jaar, dus er valt niets te besparen. De pomp die 50 m hoog pompt is vooral statische opvoerhoogte met een smal debietbereik: de derdemachtswet levert hier bijna niets op.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Kosten: de regelaar zelf, zo’n 3% verlies in de regelaar, harmonischen (harmonics: vervorming van de netspanning die transformatoren kan opwarmen en andere apparatuur kan storen), en lagerstromen: kleine stroompjes door de motorlagers die er putjes in branden.'
      },
      q: 'Een fabriek zet frequentieregelaars op drie pompen van 75 kW. Alle drie hangen aan één transformator van 630 kVA die eerst zo’n 330 kVA voerde. Een maand later draait de transformator warmer dan eerst, terwijl de pompen nu minder energie gebruiken, en gevoelige regelingen op dezelfde voeding hebben storingen. Wat is de meest waarschijnlijke oorzaak en wat doe je?',
      options: [
        'De pompen draaien langzamer, dus de transformator wordt minder gekoeld door het gebouw: plaats een grotere ventilator in de transformatorruimte zelf',
        'De regelaars vervormen de netspanning met harmonischen die de transformator verwarmen: meet de vervorming en plaats smoorspoelen of filters',
        'De affiniteitswetten kloppen niet bij laag toerental, dus de pompen nemen meer op dan eerst: ga terug naar direct starten',
        'Regelaarverliezen van 3% tellen op tot zo’n 7 kW en verwarmen de transformator: verplaats de regelaars naar een andere kast'
      ],
      answer: 'De regelaars vervormen de netspanning met harmonischen die de transformator verwarmen: meet de vervorming en plaats smoorspoelen of filters',
      why: 'Frequentieregelaars nemen stroom in pulsen op en zetten harmonischen op het net. Die extra frequenties geven extra verliezen in de wikkelingen en de kern van de transformator en storen gevoelige regelingen, ook terwijl de energierekening daalt. Meet de vervorming bij de transformator en plaats smoorspoelen of filters. De regelaarverliezen van zo’n 3% blijven in de regelaarkasten en verwarmen de transformator niet, en de affiniteitswetten kloppen goed genoeg om energie te besparen.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Oplossingen: de tank hoger of de pomp lager, een wijdere en kortere zuigleiding, koelere vloeistof, een schoon filter, en nooit aan de zuigkant knijpen.'
      },
      kind: 'order',
      q: 'Een pomp zuigt water van 80 °C uit een open tank en cavitateert bij laag tankniveau. Vier maatregelen liggen op tafel. Zet ze op volgorde van hoeveel beschikbare NPSH ze toevoegen, van klein naar groot. Reken met 10 m water = 1 bar. De dampspanning van water is 0,20 bar absoluut bij 60 °C en 0,47 bar bij 80 °C.',
      items: [
        'De pomp 0,6 m lager plaatsen',
        'De zuigzeef reinigen, zodat de wrijving in de zuigleiding daalt van 1,3 naar 0,4 m',
        'Het tankniveau 1,5 m verhogen',
        'Het water in de tank koelen van 80 naar 60 °C'
      ],
      why: 'NPSHa = oppervlaktedruk als hoogte + vloeistofhoogte − wrijving in de zuigleiding − dampspanning als hoogte. De pomp lager plaatsen geeft 0,6 m. De schone zeef geeft 1,3 − 0,4 = 0,9 m. Het tankniveau geeft 1,5 m. Koelen verlaagt de dampspanning van 0,47 naar 0,20 bar, 0,27 bar = 2,7 m, de grootste hefboom hier. Daarom is hete vloeistof het klassieke cavitatieprobleem.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available, beschikbaar) volgt uit de installatie: de druk op het vloeistofoppervlak als opvoerhoogte, plus de vloeistofhoogte boven de pompinlaat, min de wrijving in de zuigleiding (de leiding van tank naar pomp), min de dampspanning als opvoerhoogte.'
      },
      q: 'Een overpompinstallatie zuigt water dat kookt in een vat onder vacuüm, dus de oppervlaktedruk is gelijk aan de dampspanning. Het vloeistofniveau staat 2,0 m boven de pompinlaat en de zuigleiding verliest 0,6 m. De pomp heeft bij zijn werkpunt een NPSH van 2,5 m nodig en de ontwerper wil een marge van minstens 1,3 keer dat. Welke maatregel werkt?',
      options: [
        'Een grotere waaier plaatsen, omdat meer opvoerhoogte aan de perszijde meer beschikbare NPSH aan de zuigzijde geeft',
        'Een dieper vacuüm op het vat trekken met 0,2 bar, zodat de vloeistof koeler kookt en de beschikbare NPSH ongeveer 2 m stijgt',
        'De zuigafsluiter iets dichtdraaien, zodat de pomp bij lager debiet minder NPSH nodig heeft en rustiger loopt',
        'De pomp 2 m lager plaatsen, zodat de beschikbare NPSH stijgt van 1,4 m naar 3,4 m, zo’n 1,4 keer wat de pomp nodig heeft'
      ],
      answer: 'De pomp 2 m lager plaatsen, zodat de beschikbare NPSH stijgt van 1,4 m naar 3,4 m, zo’n 1,4 keer wat de pomp nodig heeft',
      why: 'Kokende vloeistof in een vat heeft een oppervlaktedruk gelijk aan de dampspanning, dus die twee heffen elkaar op: NPSHa = 2,0 − 0,6 = 1,4 m, onder de 2,5 m die de pomp nodig heeft. Een dieper vacuüm verlaagt alleen de kooktemperatuur; de vloeistof zit nog steeds op zijn dampspanning en er verandert niets. Een grotere waaier verhoogt de opvoerhoogte aan de perszijde, niet de zuigmarge, en een half dichte zuigafsluiter voegt wrijving toe en verlaagt NPSHa. Alleen extra hoogte helpt: 2 m lager geeft 3,4 m, zo’n 1,4 keer 2,5 m.'
    },
    {
      id: 'b19',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'De waaier afdraaien (impeller trimming) volgt de affiniteitswetten voor de diameter: debiet met de diameter, opvoerhoogte met het kwadraat, vermogen ruwweg met de derde macht.'
      },
      kind: 'best',
      q: 'Een koelwaterpomp in een circuit met alleen wrijving neemt 40 kW op en draait 25% boven het debiet dat de fabriek nodig heeft. De behoefte is gedurende de rest van de levensduur van de locatie constant 80% van het huidige debiet, zonder seizoensvariatie. De pomp draait 8.000 uur per jaar. Een frequentieregelaar kost €14.000; de waaier afdraaien tot zo’n 80% kost €1.200. Beide brengen het debiet op 80%: het vermogen daalt dan naar ongeveer 0,8³ × 40 = 20,5 kW, en de regelaar voegt 3% verlies toe. Wat is de beste keuze?',
      options: [
        'De persafsluiter dichtdraaien tot het debiet 80% is: het kost niets en het vermogen daalt evenredig met het debiet',
        'Een frequentieregelaar op 80% toerental: hetzelfde debiet bij ongeveer hetzelfde vermogen, en hij volgt latere veranderingen van de vraag gemakkelijk',
        'De waaier afdraaien tot zo’n 80% van zijn diameter: ongeveer hetzelfde vermogen als met een regelaar, voor €1.200 in plaats van €14.000',
        'De waaier afdraaien tot 50% van zijn diameter: het vermogen daalt dan met 87%, nu het debiet tot de helft zakt'
      ],
      answer: 'De waaier afdraaien tot zo’n 80% van zijn diameter: ongeveer hetzelfde vermogen als met een regelaar, voor €1.200 in plaats van €14.000',
      close: 'Een frequentieregelaar op 80% toerental: hetzelfde debiet bij ongeveer hetzelfde vermogen, en hij volgt latere veranderingen van de vraag gemakkelijk',
      why: 'In een circuit met alleen wrijving vraagt 80% debiet om 80% toerental of zo’n 80% waaierdiameter; het vermogen daalt in beide gevallen naar ongeveer 0,8³ = 51%, van 40 naar zo’n 20,5 kW. De regelaar voegt 3% verlies toe en kost €14.000; afdraaien kost €1.200 en levert een punt of twee rendement in. De vraag staat vast, dus er is geen deellastflexibiliteit om voor te betalen; zou de vraag door het jaar variëren, dan won de regelaar. Smoren bespaart weinig, en afdraaien tot 50% geeft half debiet, onder de 70% waaronder waaiers zelden komen.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'Een tweede identieke pomp bijzetten verdubbelt het debiet niet als het systeem veel wrijving heeft: de leidingkarakteristiek wordt steiler, dus de tweede pomp voegt veel minder toe.'
      },
      kind: 'num',
      q: 'Twee identieke pompen voeden parallel één verzamelleiding. In een systeem met alleen wrijving, H = 30 (Q / 100)², levert één pomp alleen 100 m³ per uur bij 30 m. De karakteristiek van elke pomp is H = 45 − 15 (q / 100)², met q het debiet door die pomp in m³ per uur. Als beide draaien, verdeelt het debiet zich gelijk. Welk totaal debiet leveren de twee pompen samen, in m³ per uur?',
      number: 115.5,
      tolerance: 1,
      unit: 'm³/h',
      why: 'Beide pompen werken bij dezelfde opvoerhoogte met elk de helft van het debiet: 45 − 15 (Q / 200)² = 30 (Q / 100)². Dat geeft 45 = 0,003375 Q², dus Q = 115 m³ per uur. De tweede pomp voegt 15% toe, geen 100%: wrijving groeit met het debiet in het kwadraat, dus het paar draait op zo’n 40 m opvoerhoogte in plaats van 30 m, en elke pomp levert maar 58 m³ per uur.',
      hint: 'Vul q = Q / 2 in de pompkarakteristiek in en stel hem gelijk aan de leidingkarakteristiek.'
    },
    // ---- heat: Warmteoverdracht en warmtewisselaars ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Engineers tellen de weerstanden op als schakels in een ketting: 1 / U = de som van alle laag- en wandweerstanden.'
      },
      kind: 'num',
      q: 'De koelmantel van een reactor heeft drie weerstanden tegen warmte: een koelmiddelfilm van 3.000 W per m² per °C, een stalen wand van 6 mm (geleidingscoëfficiënt 50 W per m per °C) en een film aan de vloeistofzijde van 500 W per m² per °C. Een snellere roerder verhoogt de vloeistoffilm naar 800 W per m² per °C. Wat is U daarna, in W per m² per °C?',
      number: 587,
      tolerance: 6,
      unit: 'W/m²·°C',
      why: 'Weerstanden tellen op: 1 / U = 1 / 3.000 + 0,006 / 50 + 1 / 800 = 0,000333 + 0,00012 + 0,00125 = 0,001703, dus U ≈ 587. Eerst was het 1 / 0,002453 = 408. De betere roerder verhoogde U met 44%; de koelmiddelfilm verdubbelen had maar 7% opgeleverd. De zwakste film bepaalt U, dus verbeter eerst die kant.',
      hint: 'Tel 1 / film op voor elke zijde en dikte / geleidingscoëfficiënt voor de wand, en keer de som om.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Natte isolatie isoleert slecht, en water onder de beplating veroorzaakt corrosie onder isolatie (corrosion under insulation).'
      },
      q: 'Een koudwaterleiding van 6 °C loopt door een warme, vochtige productiehal. Een aannemer wil hem isoleren met open minerale wol en een gewone aluminium mantel met open naden, zoals op de stoomleiding van 150 °C ernaast. Waarom mislukt dat op de koudwaterleiding?',
      options: [
        'Vochtige lucht condenseert op de koude buis en maakt de wol nat; natte isolatie isoleert slecht en de buis corrodeert eronder',
        'Minerale wol geleidt meer warmte als hij koud is, dus op de koudwaterleiding is een veel dikkere laag nodig dan op de stoomleiding',
        'De aluminium mantel geleidt de warmte van de hal naar de buis, dus op een koude leiding mag geen mantel',
        'Het temperatuurverschil is klein, dus isolatie op een koude buis heeft geen effect op de warmtewinst'
      ],
      answer: 'Vochtige lucht condenseert op de koude buis en maakt de wol nat; natte isolatie isoleert slecht en de buis corrodeert eronder',
      why: 'Op een koude leiding drukt de dampspanning vochtige lucht door open naden naar de koude buis, waar hij condenseert. Natte minerale wol geleidt warmte veel beter dan droge, de leiding gaat zweten en corrosie onder isolatie begint. Koude leidingen krijgen daarom gesloten-celisolatie, zoals schuimglas of elastomeerschuim, met een dampdichte mantel en afgedichte naden. Een leiding van 150 °C heeft het omgekeerde probleem: de damp stroomt naar buiten en ontsnapt.'
    },
    {
      id: 'b23',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Voor wanden en leidingen combineren engineers ze: warmtestroom Q = U × A × ΔT.'
      },
      q: 'Een kale stoomleiding van 150 °C loopt buiten over een terrein. In juli is de lucht 15 °C; in een koude januariweek min 5 °C. Houd U-waarde en oppervlak gelijk en neem stilstaande lucht aan. Hoeveel meer warmte verliest de leiding per meter in januari?',
      options: [
        'Zo’n 130% meer: de lucht is 20 °C kouder dan de 15 °C van juli, en het verlies volgt die verandering',
        'Zo’n 15% meer: het temperatuurverschil tussen stoom en lucht stijgt van 135 naar 155 °C',
        'Niet meer: het verlies van een kale stoomleiding hangt af van de stoomtemperatuur, niet van de lucht',
        'Zo’n 7% meer: slechts de luchtfilm naast de buis koelt, niet de stalen wand zelf'
      ],
      answer: 'Zo’n 15% meer: het temperatuurverschil tussen stoom en lucht stijgt van 135 naar 155 °C',
      why: 'Warmtestroom = U × A × ΔT, en ΔT is het verschil tussen stoom en lucht: 150 − 15 = 135 °C in juli, 150 − (−5) = 155 °C in januari. 155 / 135 = 1,148, dus zo’n 15% meer. Alleen de luchttemperaturen vergelijken (20 tegen 15) is de verleidelijke fout: het verlies volgt het verschil tussen buis en lucht, niet de luchttemperatuur zelf.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Die volgt uit elk van beide stromen: Q = m × cp × ΔT (massadebiet × soortelijke warmte × temperatuurverschil).'
      },
      kind: 'num',
      q: 'Een stoomverwarmer verwarmt 8 m³ per uur thermische olie (dichtheid 850 kg/m³, soortelijke warmte 2,0 kJ per kg per °C) van 30 naar 90 °C. De stoom is verzadigd op 7 bar(g) en condenseert volledig, waarbij hij 2.050 kJ per kg afgeeft. Negeer verliezen. Hoeveel stoom gebruikt de verwarmer, in kg per uur?',
      number: 398,
      tolerance: 4,
      unit: 'kg/h',
      why: 'Massadebiet = 8 × 850 = 6.800 kg per uur. Warmtelast = 6.800 × 2,0 × 60 = 816.000 kJ per uur, zo’n 227 kW. Stoom = 816.000 / 2.050 = 398 kg per uur. Waterachtige vloeistoffen verbergen de dichtheidsstap, omdat 1 m³ ongeveer 1.000 kg is; bij olie geeft het volumedebiet een verkeerd antwoord als je die stap overslaat.',
      hint: 'Reken eerst het volumedebiet om naar een massadebiet.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Haalt een wisselaar zijn temperatuur niet meer, vraag dan wat er veranderd is: hoger debiet, vervuiling (fouling) op de wand (aanslag die U verlaagt), een warmer koelmedium, of lucht of condensaat (gecondenseerde stoom) dat een deel van het oppervlak blokkeert.'
      },
      q: 'Een productkoeler koelt normaal 4.000 kg per uur product van 70 naar 30 °C en verwarmt zijn koelwater van 15 naar 28 °C. Vandaag verlaat het product de koeler op 35 °C en het koelwater op 33 °C. Productdebiet, producttemperatuur aan de ingang en de ingangstemperatuur van het koelwater (15 °C) zijn niet veranderd. Waar kijk je eerst?',
      options: [
        'Naar vervuiling op de platen: een lagere U verklaart waarom het product warmer uitkomt, wat vaak voorkomt',
        'Naar de productpomp: een lager productdebiet zou het warmere product verklaren',
        'Naar de koelwatertemperatuur: een warmere ingang zou de warmere uitgang verklaren',
        'Naar de koelwatertoevoer: het water warmt meer op terwijl het minder warmte opneemt, dus zijn debiet is gedaald'
      ],
      answer: 'Naar de koelwatertoevoer: het water warmt meer op terwijl het minder warmte opneemt, dus zijn debiet is gedaald',
      why: 'Warmtebalans: het product geeft nu minder warmte af (35 °C afkoeling in plaats van 40), maar het water warmt meer op (18 °C in plaats van 13). Dezelfde of een kleinere warmtelast wordt door minder water gedragen, dus het waterdebiet is gedaald tot zo’n tweederde (0,875 × 13 / 18 = 0,63): een verstopte zeef of een half dichte afsluiter aan de koelwaterkant. Vervuiling geeft ook een warmer product, maar dan zou het water minder opwarmen. Controleer zeef, afsluiter en pomp aan de waterkant voordat je de wisselaar opent.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'In stationaire toestand geeft de warme kant af wat de koude kant opneemt, min kleine verliezen.'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende getal in.',
      text: 'Warm water komt met 3 kg per seconde bij 90 °C een warmtewisselaar binnen. Het verwarmt hetzelfde soort water van 20 naar 60 °C bij 1,5 kg per seconde. Negeer verliezen. Het warme water verlaat de wisselaar op ___ °C.',
      accept: [
        '70'
      ],
      why: 'De koude stroom neemt 1,5 × 4,2 × 40 = 252 kW op. De warme stroom heeft twee keer het debiet, dus koelt maar half zoveel af: 40 / 2 = 20 °C, van 90 naar 70 °C. Bij gelijke debieten was het warme water 40 °C afgekoeld en op 50 °C vertrokken.',
      hint: 'De warmte die de koude stroom opneemt is gelijk aan wat de warme stroom afgeeft; vergelijk de twee debieten.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Vervuiling (fouling) voegt een weerstand toe, de vervuilingsweerstand (fouling resistance): 1 / U vuil = 1 / U schoon + vervuilingsweerstand, in m² °C per W.'
      },
      kind: 'num',
      q: 'Een platenwisselaar is ontworpen met een schone U van 3.000 W per m² per °C. Ervaring zegt dat de aanslag tegen het reinigingsmoment een vervuilingsweerstand van 0,0001 m² °C per W toevoegt. Warmtelast en LMTD blijven gelijk. Met hoeveel procent moet het oppervlak groter zijn dan in het schone geval, zodat de wisselaar aan het eind van de run zijn warmtelast nog haalt?',
      number: 30,
      tolerance: 1,
      unit: '%',
      why: '1 / U vuil = 1 / 3.000 + 0,0001 = 0,000433, dus U vuil = 2.308. Bij gelijke warmtelast en LMTD is het oppervlak omgekeerd evenredig met U: 3.000 / 2.308 = 1,30, dus 30% extra oppervlak. De gebruikelijke marge is 10 tot 25%; 30% is hoog omdat de schone U hoog is: dezelfde aanslag kost meer waar U groot is.',
      hint: 'Zoek eerst de vuile U en vergelijk dan de benodigde oppervlakken bij gelijke warmtelast en LMTD.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Een krappe naderingstemperatuur verkleint de LMTD, dus het oppervlak moet groeien.'
      },
      kind: 'best',
      q: 'Een warmteterugwinwisselaar koppelt twee stromen die allebei 20 kW per °C voeren. Bij een naderingstemperatuur van 10 °C is 40 m² plaatoppervlak nodig. Neem aan dat het oppervlak omgekeerd evenredig is met de naderingstemperatuur: 5 °C vraagt 80 m² en 2 °C vraagt 200 m². Platen kosten €1.500 per m² geïnstalleerd. Teruggewonnen warmte is €0,05 per kWh waard en de fabriek draait 6.000 uur per jaar. Negeer pompkosten. Wat is de beste keuze?',
      options: [
        'Kies 10 °C nadering: het kleinste oppervlak, en de extra platen kosten meer dan de warmte die ze terugwinnen',
        'Kies 2 °C nadering: het wint de meeste warmte terug, 160 kW meer dan bij 10 °C nadering, en dat is het oppervlak waard',
        'Kies 5 °C nadering: de stap van 10 naar 5 °C verdient zich in 2 jaar terug, de stap van 5 naar 2 °C in zo’n 10 jaar',
        'Kies 5 °C nadering, want een halvering van de nadering halveert het energieverlies en het plaatoppervlak blijft gelijk'
      ],
      answer: 'Kies 5 °C nadering: de stap van 10 naar 5 °C verdient zich in 2 jaar terug, de stap van 5 naar 2 °C in zo’n 10 jaar',
      close: 'Kies 10 °C nadering: het kleinste oppervlak, en de extra platen kosten meer dan de warmte die ze terugwinnen',
      why: 'Van 10 naar 5 °C: 40 m² extra à €1.500 is €60.000, en de wisselaar wint 5 × 20 = 100 kW meer terug, dat is 600.000 kWh × €0,05 = €30.000 per jaar: terugverdientijd 2 jaar. Van 5 naar 2 °C: 120 m² extra is €180.000, voor 3 × 20 = 60 kW meer, 360.000 kWh of €18.000 per jaar: terugverdientijd 10 jaar. Een krappe nadering wint veel warmte terug, maar elke stap kost meer oppervlak voor minder winst. Het oppervlak blijft niet gelijk: halvering van de nadering verdubbelt het.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'Het reinigingsinterval dat het minst kost, ligt waar de gemiddelde kosten per productie-uur, energieverlies plus reinigen, het laagst zijn.'
      },
      kind: 'order',
      q: 'Een platenverwarmer wordt gereinigd tegen €1.800 per reiniging (stilstand, chemicaliën en water). Na een reiniging kost vervuiling extra energie: €1 per uur voor elk uur sinds de reiniging, dus na 10 uur verliest de fabriek €10 per uur. Zet de reinigingsintervallen op volgorde van de gemiddelde kosten per productieuur (reinigen plus extra energie), van laag naar hoog.',
      items: [
        'Elke 60 uur reinigen',
        'Elke 45 uur reinigen',
        'Elke 90 uur reinigen',
        'Elke 30 uur reinigen'
      ],
      why: 'Per uur: reinigingskosten 1.800 / T plus het gemiddelde vervuilingsverlies T / 2. Bij 60 uur: 30 + 30 = €60. Bij 45 uur: 40 + 22,5 = €62,5. Bij 90 uur: 20 + 45 = €65. Bij 30 uur: 60 + 15 = €75. Het minimum ligt waar beide termen gelijk zijn, bij 60 uur. 50% te laat reinigen (90 uur) kost minder dan 50% te vroeg (30 uur): de kromme is aan de late kant vlakker.'
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'Stopt de ene, dan moet de andere nog steeds op stoom of koelwater kunnen draaien.'
      },
      q: 'Een nieuwe lijn wint 160 kW warmte terug uit een warme productstroom naar de koude voeding, die in totaal 200 kW nodig heeft. De ontwerper dimensioneert de stoomverwarmer op 40 kW, de resterende warmtelast, en laat een bypass om de terugwinwisselaar weg. De fabrieksmanager vraagt wat er gebeurt als de terugwinwisselaar voor reiniging buiten bedrijf is. Wat is de juiste ontwerpreactie?',
      options: [
        'Dimensioneer verwarmer en koeler op de volle warmtelast en plaats een bypass, zodat de productie op stoom en koelwater kan doorgaan',
        'Houd de verwarmer van 40 kW: de voeding komt dan 160 kW kouder binnen en het proces loopt trager tot de wisselaar terug is',
        'Houd het ontwerp en reinig de wisselaar in het weekend, als de fabriek geen product maakt',
        'Dimensioneer de verwarmer op 100 kW, de helft van de volle warmtelast, wat een lager productietempo dekt'
      ],
      answer: 'Dimensioneer verwarmer en koeler op de volle warmtelast en plaats een bypass, zodat de productie op stoom en koelwater kan doorgaan',
      why: 'Terugwinning koppelt twee processtappen: als de wisselaar uit bedrijf is (reiniging, een lek, een storing), komt de voeding 160 kW tekort en het warme product 160 kW te warm. Een verwarmer van 40 kW en een bijpassende koeler kunnen helemaal geen product maken. Verwarmer en koeler moeten de volle warmtelast dragen, met een bypass of afsluiters om zonder terugwinning te draaien. Experts houden de wisselaar ook op een lijst van onderdelen in bedrijf en volgen zijn uitlaattemperatuur, want een vervuilde, omzeilde wisselaar ziet er vanuit de controlekamer prima uit.'
    },
    // ---- utilities: Stoom en utilities ----
    {
      id: 'b31',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Zakt heet condensaat naar een lagere druk, dan kookt een deel ervan op als flashstoom (ook wel nastoom genoemd): van 7 bar(g) naar de buitenlucht zo’n 13% van het condensaat.'
      },
      kind: 'num',
      q: 'Een stoomverwarmer op 3 bar(g) voert 2.000 kg per uur condensaat af naar een open tank op atmosferische druk. Neem de warmte-inhoud van het condensaat als 605 kJ per kg bij 3 bar(g) en 419 kJ per kg bij atmosferische druk; de verdampingswarmte bij atmosferische druk is 2.257 kJ per kg. Hoeveel flashstoom komt uit de ontluchting van de tank, in kg per uur?',
      number: 165,
      tolerance: 3,
      unit: 'kg/h',
      why: 'Het condensaat geeft 605 − 419 = 186 kJ per kg af bij de daling naar atmosferische druk, en die warmte laat 186 / 2.257 = 8,2% koken. Van 2.000 kg per uur wordt zo’n 165 kg per uur flashstoom: de witte, loom opstijgende pluim bij de ontluchting. Het is geen lek, maar wel verloren warmte: een flashvat of een verwarmer op lagere druk kan hem gebruiken.',
      hint: 'De warmte die het condensaat afgeeft bij de drukdaling laat een deel koken.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Die draagt zijn warmte vooral als latente warmte (latent heat), de warmte die vrijkomt als hij weer water wordt.'
      },
      kind: 'num',
      q: 'Een verwarmer moet 800 kW leveren. Optie A gebruikt condenserende stoom van 7 bar(g), die 2.050 kJ per kg afgeeft. Optie B gebruikt heet water dat op 110 °C binnenkomt en op 90 °C vertrekt (soortelijke warmte 4,19 kJ per kg per °C). Hoeveel keer meer massadebiet heet water dan stoom heeft de verwarmer nodig?',
      number: 24.5,
      tolerance: 0.5,
      unit: 'keer',
      why: 'Stoom: 800 / 2.050 = 0,39 kg per seconde. Heet water: 800 / (4,19 × 20) = 9,55 kg per seconde. De verhouding is 24,5. Condenserende stoom pakt zijn warmte in latente warmte bij een vaste temperatuur, dus een kilogram doet het werk van bijna 25 kilogram heet water dat 20 °C afkoelt.',
      hint: 'Reken uit hoeveel kg per seconde elke warmtedrager voor 800 kW nodig heeft en deel dan.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Daardoor is stoom compact te verdelen en makkelijk te regelen: de stoomdruk bepaalt de verwarmingstemperatuur.'
      },
      q: 'Een verwarmer verwarmt fruitpuree, die boven 125 °C op de wand aanbrandt. Neem aan dat de wand even heet is als de condenserende stoom. Verzadigde stoom kan worden ingesteld op 0,5, 1, 1,5 of 2 bar(g), met verzadigingstemperaturen van 111, 120, 127 en 134 °C. De fabriek wil zo snel mogelijk verwarmen zonder aanbranden. Welke stoomdruk stel je in?',
      options: [
        '0,5 bar(g) op 111 °C, de veiligste instelling, met genoeg warmte voor de puree',
        '1 bar(g) op 120 °C, de heetste stoom die de wand onder 125 °C houdt',
        '1,5 bar(g) op 127 °C, omdat een wand 2 °C boven de grens de puree niet laat aanbranden',
        '2 bar(g) op 134 °C, omdat een hogere druk meer warmte per kg stoom geeft'
      ],
      answer: '1 bar(g) op 120 °C, de heetste stoom die de wand onder 125 °C houdt',
      why: 'De stoomdruk bepaalt de verwarmingstemperatuur. De verwarmsnelheid groeit met het temperatuurverschil tussen stoom en product, dus je wilt de hoogste stoomtemperatuur die onder de grens van 125 °C blijft: 1 bar(g), 120 °C. Bij 0,5 bar(g) werkt de verwarmer maar trager. Bij 1,5 en 2 bar(g) komt de wand boven de aanbrandgrens en schroeit de puree vast, wat de verwarmer vervuilt en een reinigingsstop kost.'
    },
    {
      id: 'b34',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een toren kan alleen koelen richting de natteboltemperatuur: de laagste temperatuur die verdamping in de buitenlucht kan halen.'
      },
      kind: 'all',
      q: 'Op de heetste ontwerpdag is de lucht 35 °C (droge bol) en 22 °C (natte bol). Een proces heeft koelwater van 28 °C nodig. Welke opties kunnen dat op die dag leveren? Kies alle juiste.',
      options: [
        'Een open koeltoren met een nadering van 5 °C tot de natte bol',
        'Een droge koeler met lamellenbatterij en een nadering van 8 °C tot de lucht',
        'Een watergekoelde koelmachine, ingesteld op 28 °C',
        'Een droge koeler met lamellenbatterij en een zeer groot oppervlak',
        'Een open koeltoren met een nadering van 8 °C tot de natte bol'
      ],
      answers: [
        'Een open koeltoren met een nadering van 5 °C tot de natte bol',
        'Een watergekoelde koelmachine, ingesteld op 28 °C'
      ],
      why: 'Een droge koeler komt nooit onder de luchttemperatuur van 35 °C, hoe groot hij ook is. Een open toren koelt richting de natte bol: 22 + 5 = 27 °C lukt, 22 + 8 = 30 °C niet. Een koelmachine kan elke temperatuur maken ten koste van elektriciteit, dus die levert ook 28 °C, maar waar een toren 28 °C haalt, is de koelmachine de verspillende keuze.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'De COP (coefficient of performance) van een koelmachine is de geleverde koude per eenheid elektriciteit, vaak zo’n 3 tot 6 voor watergekoelde machines.'
      },
      kind: 'num',
      q: 'Een watergekoelde koelmachine levert 800 kW koude met een COP van 4,0. Al zijn warmte, de koude plus de gebruikte elektriciteit, verlaat de installatie via een open koeltoren. Neem 2.400 kJ om 1 kg water te verdampen en neem aan dat alle warmte door verdamping vertrekt. Hoeveel water verdampt er in de toren, in m³ per uur?',
      number: 1.5,
      tolerance: 0.05,
      unit: 'm³/h',
      why: 'COP 4,0 betekent 800 / 4,0 = 200 kW elektriciteit. De toren voert de koude plus de elektriciteit af: 800 + 200 = 1.000 kW. Verdamping = 1.000 kJ per seconde / 2.400 kJ per kg = 0,417 kg per seconde = 1.500 kg per uur = 1,5 m³ per uur. Een toren dimensioneren op de 800 kW koude geeft 1,2 m³ per uur en laat de toren 20% tekortkomen.',
      hint: 'Haal de elektriciteit eerst uit de COP; de toren moet koude en elektriciteit samen afvoeren.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een droge koeler (dry cooler) blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur.'
      },
      kind: 'num',
      q: 'Een proceskoelbelasting van 300 kW wordt het hele jaar gemaakt door een koelmachine met een COP van 4,0. Een droge koeler met platenwisselaar zou de hele belasting kunnen dragen als de buitenlucht 4 °C of kouder is (zijn nadering tot de lucht is 4 °C, dus hij levert dan water van 8 °C), met 12 kW voor ventilatoren en pompen. Neem aan dat de lucht 1.800 uur per jaar op of onder 4 °C is, en dat elektriciteit €0,14 per kWh kost. Hoeveel kan de fabriek per jaar besparen, in euro?',
      number: 15900,
      tolerance: 250,
      unit: '€',
      why: 'In de koude uren neemt de koelmachine 300 / 4,0 = 75 kW elektriciteit op; de droge koeler neemt 12 kW, dus 63 kW minder. Over 1.800 uur is dat 113.400 kWh, en bij €0,14 zo’n €15.900 per jaar. Een droge koeler komt nooit onder de luchttemperatuur, dus hij helpt alleen in de koude uren; in de zomer moet de koelmachine (of een toren) het overnemen.',
      hint: 'In die uren vervangt het vermogen van ventilatoren en pompen de elektriciteit van de koelmachine.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Wat een ton stoom kost, volgt uit drie getallen: de warmte in de stoom min de warmte die al in het voedingswater zit, het ketelrendement en de brandstofprijs.'
      },
      kind: 'num',
      q: 'Een stoomketel draait op 88% op aardgas van €0,40 per m³ (31,65 MJ per m³). Een elektrische ketel haalt 99%. Bij welke elektriciteitsprijs, in euro per kWh, kost een ton stoom met beide hetzelfde? Reken met 1 kWh = 3,6 MJ en negeer netkosten en belastingen.',
      number: 0.051,
      tolerance: 0.002,
      unit: '€/kWh',
      why: 'Per MJ in de stoom kost gas 0,40 / 31,65 / 0,88 = €0,01436; elektriciteit kost p / 3,6 / 0,99 = p / 3,564. Ze zijn gelijk bij p = €0,051 per kWh. Bij €0,12 per kWh maakt een e-boiler stoom zo’n 2,3 keer zo duur als gas. De overstap loont alleen als de stroomprijs daalt, als gas- en CO₂-kosten stijgen, of als de ketel draait in uren met goedkoop overschotstroom.',
      hint: 'Vergelijk de kosten per MJ warmte die in de stoom terechtkomt.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Een ketel die bij lage last aan en uit pendelt, verspilt ook: bij elke herstart spoelt koude lucht de hete vuurhaard door, en de mantelverliezen blijven bij elke last gelijk.'
      },
      q: 'In de zomer heeft een fabriek 6 ton stoom per uur nodig uit twee ketels van elk 10 ton per uur. Bij 60% belasting zet een ketel 88% van zijn brandstofenergie om in stoom; bij 30% belasting maar 80%, omdat mantelverliezen en spoelen relatief zwaarder wegen. Welke werkwijze verbruikt minder brandstof, en hoeveel?',
      options: [
        'Twee ketels op 30% belasting: de belasting wordt gedeeld en beide werken minder hard, dus het brandstofverbruik daalt zo’n 10%',
        'Beide werkwijzen verbruiken ongeveer evenveel brandstof, want er wordt evenveel stoom gemaakt en de brandstof volgt de stoom',
        'Eén ketel op 60%: die verbruikt zo’n 25% minder brandstof, omdat maar één mantel warmte aan het ketelhuis verliest',
        'Eén ketel op 60%: die verbruikt zo’n 9% minder brandstof dan twee op 30%, want 1 / 0,88 is minder dan 1 / 0,80'
      ],
      answer: 'Eén ketel op 60%: die verbruikt zo’n 9% minder brandstof dan twee op 30%, want 1 / 0,88 is minder dan 1 / 0,80',
      why: 'Brandstof per ton stoom is evenredig met 1 / rendement: 1 / 0,88 = 1,136 tegen 1 / 0,80 = 1,25. Eén ketel op 60% heeft 1,136 / 1,25 = 91% nodig, dus zo’n 9% minder brandstof dan twee op 30%. Lage belasting verspilt brandstof: mantelverliezen blijven gelijk bij elke belasting en elke herstart spoelt de hete ketel met koude lucht. De belasting over twee ketels delen voelt eerlijk maar halveert de belasting van elk.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Voorkom dubbeltellingen tussen projecten die dezelfde kWh claimen.'
      },
      kind: 'num',
      q: 'Een compressorhuis gebruikt 1.000.000 kWh per jaar. Project A herstelt lekken en verlaagt de luchtvraag, en de energie daarmee, met 20%. Project B vervangt de compressor door een toerengeregelde die 15% bespaart van de energie die hij anders zou gebruiken. Elk is los uitgeschreven: A claimt 200.000 kWh en B claimt 150.000 kWh. Beide worden uitgevoerd. Wat is de echte gezamenlijke besparing, in kWh per jaar?',
      number: 320000,
      tolerance: 1000,
      unit: 'kWh',
      why: 'Project A bespaart 20% van 1.000.000 = 200.000 kWh, waarna 800.000 kWh overblijft. Project B bespaart 15% van wat er over is: 120.000 kWh. Samen 320.000 kWh, niet de 350.000 die de twee uitwerkingen opgeteld geven. Het verschil van 30.000 kWh is dubbel geteld. Een besparing op één referentie kun je niet optellen bij een claim op dezelfde kWh: schrijf het tweede project uit ten opzichte van de situatie na het eerste.',
      hint: 'Project B bespaart een deel van wat de compressor na project A nog gebruikt.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Dicht lekken voordat je een nieuwe compressor of ketel dimensioneert, anders koop je capaciteit voor verliezen.'
      },
      kind: 'best',
      q: 'Een zuivelfabriek plant een nieuwe ketel. De huidige piekvraag naar stoom is 9,0 ton per uur. Een condenspotonderzoek vindt defecte condenspotten ter waarde van 1,5 ton per uur, en kale afsluiters en leidingen ter waarde van nog eens 0,6 ton per uur. Beide reparaties verdienen zich binnen een jaar terug. De zuivelfabriek wil een marge van 15% op de echte piek. De leverancier biedt een ketel van 10 ton per uur (huidige piek plus 10%) of een van 8 ton per uur. Wat is het beste plan?',
      options: [
        'Bestel nu de ketel van 10 ton en repareer de condenspotten later: de besparing blijkt dan uit een lager brandstofverbruik',
        'Repareer de condenspotten nu maar houd de bestelling van de ketel van 10 ton, zodat een latere productiestijging volledig gedekt is',
        'Repareer eerst condenspotten en isolatie, meet de nieuwe piek van zo’n 6,9 ton per uur en dimensioneer de ketel op ongeveer 8 ton',
        'Bestel nu de ketel van 8 ton en repareer de condenspotten later: hij is dan gedimensioneerd op de huidige vraag'
      ],
      answer: 'Repareer eerst condenspotten en isolatie, meet de nieuwe piek van zo’n 6,9 ton per uur en dimensioneer de ketel op ongeveer 8 ton',
      close: 'Repareer de condenspotten nu maar houd de bestelling van de ketel van 10 ton, zodat een latere productiestijging volledig gedekt is',
      why: 'De huidige piek van 9,0 ton per uur bevat 1,5 + 0,6 = 2,1 ton verlies. Na de reparaties is de echte vraag zo’n 6,9 ton, en met een marge van 15% komt dat op ongeveer 8 ton per uur. Een ketel van 10 ton zou deels gekocht worden om verliezen te voeden en draait het grootste deel van de tijd op lage belasting. De ketel van 8 ton die vóór de reparaties wordt besteld, zou te klein zijn voor de huidige piek van 9,0 ton. Pak eerst de vraag aan, meet opnieuw en dimensioneer dan de levering.'
    },
  ],
};
