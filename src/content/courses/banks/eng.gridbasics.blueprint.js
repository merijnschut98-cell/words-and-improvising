// Blueprint eng.gridbasics: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch grid (Merijn, 6 Dec): 230/400 V low voltage, 10 and 20 kV medium voltage, 110, 150 and 380 kV high voltage, 50 Hz; TenneT and the regional operators. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.gridbasics',
  topics: {
    power: {
      1: L(
        ['Spanning, stroom, vermogen en energie uit elkaar houden en vermogen = spanning × stroom toepassen op een eenvoudig apparaat.', 'Het verschil tussen kWh (energie over tijd) en kW (vermogen op één moment) herkennen in een gesprek over de aansluiting.'],
        ['Tell voltage, current, power and energy apart and apply power = voltage × current to a simple appliance.', 'Recognise the difference between kWh (energy over time) and kW (power at one moment) in a talk about a connection.'],
        ['Een jaarverbruik in kWh is het vermogen dat de aansluiting moet kunnen dragen', 'Het gemiddelde vermogen over het jaar is genoeg voor de aansluiting', 'Zonnepanelen en batterijen geven wisselstroom', 'Bij driefasig is 230 V de spanning tussen twee fasen'],
        ['A yearly use in kWh is the power the connection must be able to carry', 'The average power over the year is enough for the connection', 'Solar panels and batteries give alternating current', 'In three-phase supply 230 V is the voltage between two phases'],
      ),
      2: L(
        ['kVA, kW en arbeidsfactor toepassen op een transformator of aansluiting.', 'Gelijktijdigheid herkennen als oorzaak van pieken bij warmtepompen, laden en zon.'],
        ['Apply kVA, kW and power factor to a transformer or a connection.', 'Recognise simultaneity as the cause of peaks with heat pumps, charging and solar.'],
        ['Een transformator van 630 kVA levert 630 kW', 'De arbeidsfactor deel je in plaats van dat je ermee vermenigvuldigt', 'Warmtepompen draaien verspreid over de dag, dus de gelijktijdigheid blijft laag', 'Een omvormer die afschakelt is kapot'],
        ['A 630 kVA transformer delivers 630 kW', 'You divide by the power factor instead of multiplying with it', 'Heat pumps run spread over the day, so simultaneity stays low', 'An inverter that switches off is broken'],
      ),
      3: L(
        ['Uitleggen waarom spanning langs een kabel zakt en stijgt en de gevolgen van een maatregel voor een andere situatie wegen.', 'Kiezen welke hefboom (kabel, trafostand, blindvermogen, opslag) bij welk probleem past.'],
        ['Explain why voltage along a cable drops and rises and weigh what a measure does in another situation.', 'Choose which lever (cable, tap setting, reactive power, storage) fits which problem.'],
        ['De trafo een stap lager zetten heeft geen nadeel', 'Een dunnere kabel verlaagt de spanningsstijging', 'Een zwaardere hoofdzekering lost een spanningsprobleem op', 'De spanningsband is ±5% in plaats van ±10%'],
        ['Setting the transformer one step lower has no downside', 'A thinner cable lowers the voltage rise', 'A heavier main fuse solves a voltage problem', 'The voltage band is ±5% instead of ±10%'],
      ),
      4: L(
        ['Een belastingduurkromme lezen en begrijpen dat overschrijdingsduur en energie boven de grens samen de flexibiliteit bepalen, met correctie voor schakelacties en temperatuur.', 'Zien wat er ontbreekt aan een analyse op een zachte winter of op een jaar met een storingsweek.'],
        ['Read a load duration curve and understand that exceedance duration and energy above the limit together size the flexibility, corrected for switching and temperature.', 'Spot what is missing from an analysis on a mild winter or on a year with a fault week.'],
        ['De hoogste kwartierwaarde van een zachte winter is de structurele piek', 'Schakelen na een storing hoort bij de structurele overschrijding', 'De jaarenergie in MWh zegt of een station vol is', 'Gemeten belasting is hetzelfde als beloofde capaciteit'],
        ['The highest quarter-hour value of a mild winter is the structural peak', 'Switching after a fault belongs to the structural exceedance', 'The yearly energy in MWh says whether a station is full', 'Measured load is the same as promised capacity'],
      ),
    },
    grid: {
      1: L(
        ['De Nederlandse spanningsniveaus aan taken en beheerders koppelen (LS, MS, 110/150 kV, 380 kV).', 'Uitleggen waarom een grote afnemer op een hoger spanningsniveau aansluit: bij hetzelfde vermogen is de stroom lager.'],
        ['Link the Dutch voltage levels to tasks and operators (LV, MS, 110/150 kV, 380 kV).', 'Explain why a large customer connects at a higher voltage level: at the same power the current is lower.'],
        ['Een klein zonnepark sluit aan op het net van TenneT', 'Een groot windpark sluit aan op de straatkabel', 'De regionale netbeheerder beheert het 150 kV-net', 'Een hogere spanning betekent meer stroom voor hetzelfde vermogen'],
        ['A small solar park connects to TenneT’s grid', 'A large wind farm connects to the street cable', 'The regional operator runs the 150 kV grid', 'A higher voltage means more current for the same power'],
      ),
      2: L(
        ['De weg van onderstation via MS-ring en netstation naar de hoofdzekering volgen.', 'Weten wat een netbeheerder bij een kabelstoring in een ring schakelt.'],
        ['Follow the path from the substation through the MV ring and the distribution substation to the main fuse.', 'Know what an operator switches after a cable fault in a ring.'],
        ['Een MS-ring staat gesloten, zodat elke kabel van twee kanten wordt gevoed', 'Na een storing sluit je het openpunt zonder het kapotte stuk vrij te schakelen', 'De hele ring moet uit tot de kabel is gerepareerd', 'Het netstation transformeert 150 kV naar 400 V'],
        ['An MV ring is run closed, so every cable is fed from two sides', 'After a fault you close the open point without isolating the damaged section', 'The whole ring must be off until the cable is repaired', 'The distribution substation transforms 150 kV to 400 V'],
      ),
      3: L(
        ['Frequentie, balans en de volgorde van de reserves (FCR, aFRR, mFRR) toepassen op een uitval of een batterij.', 'Landelijke balans en lokale congestie uit elkaar houden en netverliezen rekenen.'],
        ['Apply frequency, balance and the order of the reserves (FCR, aFRR, mFRR) to a trip or a battery.', 'Keep national balance and local congestion apart and calculate grid losses.'],
        ['Een batterij die voor de landelijke balans laadt is altijd goed voor het lokale net', 'De frequentie stijgt of daalt alleen in het land van de storing', 'mFRR reageert binnen seconden', 'Netverliezen zijn een kostenpost van de klant'],
        ['A battery that charges for the national balance is good for the local grid', 'The frequency rises or falls only in the country of the disturbance', 'mFRR reacts within seconds', 'Grid losses are a cost for the customer'],
      ),
      4: L(
        ['Wegen waar de grens van een aansluiting ligt: bij de regio of bij TenneT op 150 of 380 kV.', 'Wisselstroom en gelijkstroom op zee en doorvoer naar het buitenland meewegen.'],
        ['Weigh where the limit of a connection lies: with the region or with TenneT at 150 or 380 kV.', 'Weigh AC and DC at sea and transit to other countries.'],
        ['Wachten op een aansluiting komt altijd door het regionale MS-net', 'Doorvoer naar het buitenland kost geen ruimte op het 380 kV-net', 'Offshore wind komt altijd aan land als wisselstroom', 'Een uitbreiding van het hoogspanningsnet duurt een paar maanden'],
        ['Waiting for a connection is caused by the regional MV grid', 'Transit to other countries takes no room on the 380 kV grid', 'Offshore wind comes ashore as alternating current', 'An extension of the high-voltage grid takes a few months'],
      ),
    },
    rules: {
      1: L(
        ['De taken van de partijen koppelen: netbeheerder, leverancier, TenneT en ACM.', 'Uitvalminuten per klant uitrekenen.'],
        ['Link the tasks of the parties: grid operator, supplier, TenneT and ACM.', 'Calculate outage minutes per customer.'],
        ['De energieleverancier herstelt een kabelstoring in de straat', 'De ACM beheert de kabels in de straat', 'Je kiest zelf je netbeheerder', 'De meeste storingen ontstaan in het hoogspanningsnet'],
        ['The energy supplier restores a cable fault in the street', 'The ACM owns the cables in the street', 'You choose your own grid operator', 'Most outages start in the high-voltage grid'],
      ),
      2: L(
        ['De route van een regelwijziging kennen: codewijziging via Netbeheer Nederland, besluit van de ACM.', 'De splitsing van netbeheer en levering toepassen op een overname.'],
        ['Know the route of a rule change: code change via Netbeheer Nederland, decision by the ACM.', 'Apply the unbundling of grid operation and supply to a takeover.'],
        ['Een netbeheerder past de code aan in zijn eigen contract', 'Het methodebesluit regelt welke contracten zijn toegestaan', 'Aansluitplicht en transportplicht zijn hetzelfde', 'De Elektriciteitswet 1998 geldt nog'],
        ['An operator changes the code in its own contract', 'The method decision regulates which contracts are allowed', 'The duty to connect and the duty to transport are the same', 'The Electricity Act of 1998 still applies'],
      ),
      3: L(
        ['GTV, aansluitcapaciteit en kWmax op een casus toepassen, met een rekensom.', 'Kiezen tussen een GTV houden “voor groei” en het onderbouwen of teruggeven ervan (GOTORK).'],
        ['Apply CTC, connection capacity and kWmax to a case and ask the engineer the right question about the peak.', 'Choose between keeping a CTC “for growth” and justifying or handing it back (UIOLI).'],
        ['Onder het GTV blijven voorkomt een hogere kWmax', 'Een huishouden betaalt per kW van zijn piek', 'Een contract kan tijdens de looptijd nooit worden aangepast', 'Een GTV hoog houden “voor de zekerheid” heeft geen gevolgen'],
        ['Staying below the CTC prevents a higher kWmax', 'A household pays per kW of its peak', 'A contract can not be changed during its term', 'Keeping a CTC high “to be safe” has no consequences'],
      ),
      4: L(
        ['Toegestane inkomsten opbouwen uit bedrijfskosten, afschrijving en rendement.', 'Zien wat er mis is aan een businesscase die een besparing als winst telt onder kostengebaseerde regulering.'],
        ['Build allowed revenue from operating costs, depreciation and return.', 'Spot what is wrong with a business case that counts a saving as profit under cost-based regulation.'],
        ['Een besparing blijft vijf jaar bij de netbeheerder, zoals bij maatstafconcurrentie', 'De ACM negeert bedrijfskosten en kijkt naar het rendement', 'Efficiëntiewinst is winst voor de aandeelhouders', 'De afschrijving telt niet mee in de toegestane inkomsten'],
        ['A saving stays with the operator for five years, as under yardstick competition', 'The ACM ignores operating costs and looks at the return', 'Efficiency gains are profit for the shareholders', 'Depreciation does not count in the allowed revenue'],
      ),
    },
    congestion: {
      1: L(
        ['Congestie aan de afname- en de invoedingskant herkennen en de volgorde van het prioriteringskader noemen.', 'Uitleggen waarom alleen bouwen dit decennium niet genoeg is.'],
        ['Recognise congestion on the offtake and the feed-in side and name the order of the prioritisation framework.', 'Explain why building alone is not enough this decade.'],
        ['Zonneparken veroorzaken congestie aan de afnamekant', 'Congestie is een tekort aan reservevermogen of een frequentieprobleem', 'Het jaarverbruik is sinds 2015 sterk gestegen', 'Een nieuw onderstation staat binnen twee jaar'],
        ['Solar parks cause congestion on the offtake side', 'Congestion is a shortage of reserve power or a frequency problem', 'Yearly use has risen sharply since 2015', 'A new substation stands within two years'],
      ),
      2: L(
        ['Begrijpen dat de verwachte piek de huidige piek plus toegezegd plus groei is en daarmee transportschaarste herkennen.', 'Uitleggen hoe GOTORK een gebied minder rood maakt.'],
        ['Understand the expected peak as current peak plus promised plus growth and recognise transport scarcity from it.', 'Explain how UIOLI makes an area less red.'],
        ['Alleen de piek van nu telt voor de kleur op de kaart', 'GOTORK vergroot het station', 'Rood betekent dat elke kabel in het gebied nu overbelast is', 'Afname en invoeding staan op dezelfde kaartlaag'],
        ['Only today’s peak counts for the colour on the map', 'UIOLI makes the station bigger', 'Red means every cable in the area is overloaded now', 'Offtake and feed-in are on the same map layer'],
      ),
      3: L(
        ['Kiezen tussen groepstransportovereenkomst, batterij, wachten en de som aanvragen voor bedrijven met pieken op andere momenten.', 'Het weer of de situatie bepalen waarin cable pooling of peak shaving onder druk staat.'],
        ['Choose between group transport agreement, battery, waiting and applying for the sum for companies with peaks at other moments.', 'Name the weather or situation in which cable pooling or peak shaving comes under pressure.'],
        ['De som van de pieken aanvragen is de slimste route', 'Zon en wind leveren nooit tegelijk', 'Een batterij is altijd goedkoper dan afspraken maken', 'Peak shaving verandert iets aan het net zelf'],
        ['Applying for the sum of the peaks is the smartest route', 'Sun and wind never deliver at the same time', 'A battery is always cheaper than making agreements', 'Peak shaving changes something in the grid itself'],
      ),
      4: L(
        ['Zien dat netstations op de piek per woning of wijk worden gedimensioneerd, ook als maar een deel van de woningen elektrificeert.', 'Het dilemma bouwen voor wat zeker is of voor wat waarschijnlijk komt wegen in een casus met onzekere scenario’s.'],
        ['See that distribution substations are sized on the peak per home or neighbourhood, even when only part of the homes electrify.', 'Weigh the dilemma of building for what is certain or for what is likely in a case with uncertain scenarios.'],
        ['Alle woningen gaan naar 5 kW, ook als maar een deel verandert', 'Bouwen voor het hoogste scenario is altijd veilig', 'Wachten tot alles zeker is voorkomt wachtrijen', 'De bewoners moeten zelf de capaciteit regelen'],
        ['All homes go to 5 kW, even if only some change', 'Building for the highest scenario is always safe', 'Waiting until everything is certain prevents queues', 'The residents must arrange the capacity themselves'],
      ),
    },
  },
};
