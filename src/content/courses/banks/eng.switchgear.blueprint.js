// Blueprint eng.switchgear: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch practice (Merijn, 6 Dec): 10 and 20 kV medium voltage, 12 and 24 kV rated voltage, IEC 62271 (switchgear), IEC 60909 (short circuit), NEN 3140 (low voltage), NEN 3840 (MV and HV), NEN-EN 50110, BEI-BHS and BEI-BLS, EU F-gas Regulation 2024/573. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.switchgear',
  topics: {
    devices: {
      1: L(
        ['Per apparaat (vermogensschakelaar, lastscheider, scheider, zekering) bepalen wat het mag schakelen en wat er misgaat als je het verkeerd gebruikt.', 'Uitleggen waarom een kortsluitvermogen en een spanning samen een foutstroom geven en waarom dat de keuze van een apparaat bepaalt.'],
        ['Decide per device (circuit breaker, load-break switch, disconnector, fuse) what it may switch and what goes wrong when it is used wrongly.', 'Explain why a fault level and a voltage together give a fault current and why that decides the choice of a device.'],
        ['Een scheider neemt de stroom over als hij onder belasting open gaat', 'Een lastscheider onderbreekt een kortsluiting bij de volgende stroomnuldoorgang', 'Een lastscheider kan niet inschakelen op een fout', 'Een zekering kan na een fout opnieuw worden ingeschakeld'],
        ['A disconnector takes over the current when it is opened under load', 'A load-break switch interrupts a short circuit at the next current zero', 'A load-break switch cannot close onto a fault', 'A fuse can be switched on again after a fault'],
      ),
      2: L(
        ['De vier toegekende waarden van een typeplaat (spanning, stroom, kortstondige stroom, piek) toetsen aan de eisen van een plek.', 'Toetsen of een typeplaat bij een plek past en uitleggen waarom ook de eerste piek van een fout en de continue stroom meetellen.'],
        ['Test the four ratings of a nameplate (voltage, current, short-time current, peak) against the duty of a spot.', 'Judge whether a nameplate fits a spot and explain why the first peak of a fault and the continuous current count as well.'],
        ['Een 12 kV-installatie past op een 20 kV-net', 'De toegekende stroom zegt hoeveel foutstroom het veld aankan', 'De eerste piek van een fout is gelijk aan de blijvende foutstroom', 'Het uitschakelvermogen is hetzelfde getal als het inschakelvermogen'],
        ['A 12 kV installation fits a 20 kV network', 'The rated current says how much fault current the panel can take', 'The first peak of a fault equals the steady fault current', 'The breaking capacity is the same number as the making capacity'],
      ),
      3: L(
        ['Schakelfrequentie en schakelsoort (kabel, condensator) vertalen naar de klassen M, E en C van een vermogensschakelaar.', 'Zien waarom een vacuümschakelaar die soepel beweegt toch kan falen.'],
        ['Translate switching frequency and duty (cable, capacitor) into the classes M, E and C of a circuit breaker.', 'See why a vacuum breaker that moves smoothly can still fail.'],
        ['Klasse E2 gaat over vaak schakelen', 'Een schakelaar die soepel beweegt onderbreekt ook', 'Klasse M1 is voor 500 schakelingen beproefd', 'De wederkerende spanning loopt bij een oudere schakelaar langzamer op'],
        ['Class E2 is about frequent switching', 'A breaker that moves smoothly also interrupts', 'Class M1 is tested for 500 operations', 'The recovery voltage rises more slowly in an older breaker'],
      ),
      4: L(
        ['Beoordelen wat een netwijziging (extra transformator, gesloten koppeling, lagere impedantie) met het kortsluitvermogen doet en welke stappen daarna volgen.', 'Kiezen tussen maatregelen (splitsen, begrenzer, vervangen) en hun afweging begrijpen.'],
        ['Judge what a grid change (extra transformer, closed coupler, lower impedance) does to the fault level and which steps follow.', 'Choose between measures (splitting, limiter, replacement) and understand their trade-off.'],
        ['Een hogere spanning betekent minder ruimte, ook bij dezelfde kA-waarde', 'Een omvormerpark telt voor de helft mee als een transformator', 'De ruimte is een percentage van het kortsluitvermogen in MVA', 'Een installatie die dertig jaar goed ging, is nog goed'],
        ['A higher voltage means less room, also at the same kA value', 'An inverter park counts for half as much as a transformer', 'The room is a percentage of the fault level in MVA', 'An installation that went well for thirty years is still fine'],
      ),
    },
    stations: {
      1: L(
        ['Een waarneming aan een MS-veld (drukmeter, klep, standaanwijzer) koppelen aan wat die over de installatie zegt.', 'Het verschil tussen lucht-, gas- en vacuümgeïsoleerd gebruiken in een situatie.'],
        ['Link an observation on an MV panel (pressure gauge, flap, mimic diagram) to what it says about the installation.', 'Use the difference between air, gas and vacuum insulation in a situation.'],
        ['Een druk in het rood betekent overbelasting', 'Een klep die opengaat betekent dat het veld geen boogklasse heeft', 'De drukmeter leest het vacuüm van de schakelbuis af', 'Een RMU heeft drie ringvelden'],
        ['A gauge in the red means overload', 'A flap that opens means the panel has no arc classification', 'The pressure gauge reads the vacuum of the interrupter', 'An RMU has three ring panels'],
      ),
      2: L(
        ['De keuze van een ring voor afstandsbediening baseren op de businesscase: klanten, storingsfrequentie en kosten per station.', 'De stappen van een storingsherstel met afstandsbediende schakelaars in de goede volgorde zetten.'],
        ['Base the choice of a ring for remote control on the business case: customers, fault rate and cost per station.', 'Put the steps of a fault restoration with remote-controlled switches in the right order.'],
        ['Een kleine ring is per klant altijd het voordeligst', 'Elke ring levert dezelfde besparing per storing', 'Kortsluitverklikkers besparen niets zonder afstandsbediening', 'Een zelfherstellende ring heeft geen communicatie nodig'],
        ['A small ring is always the cheapest per customer', 'Every ring gives the same saving per fault', 'Fault indicators save nothing without remote control', 'A self-healing ring needs no communication'],
      ),
      3: L(
        ['De gevolgen van een zwakke stationsbatterij of een falend uitschakelcircuit duiden, met één eenvoudige som voor de batterijduur.', 'De juiste schakelstap kiezen bij een uitgevallen transformator met open railkoppeling.'],
        ['Read the consequences of a weak station battery or a failing trip circuit, with one simple sum for the battery time.', 'Choose the right switching step when a transformer trips with the bus coupler open.'],
        ['Een DC-alarm dat knippert mag worden uitgezet', 'De railkoppeling meteen sluiten en later naar de belasting kijken', 'De batterijcapaciteit is genoeg als hij uren ruststroom aankan, de pulsen tellen niet', 'Het inkomende veld weer inschakelen na een interne fout'],
        ['A DC alarm that flickers may be switched off', 'Close the bus coupler at once and look at the load later', 'The battery capacity is enough if it carries hours of standing load, the pulses do not count', 'Switch the incomer back on after an internal fault'],
      ),
      4: L(
        ['De F-gasregels (datum per spanning, uitzondering voor reparatie, besteldatum) toepassen op een concreet geval.', 'Uitleggen waarom SF6 uit oude units teruggewonnen en geteld moet worden en wat een kilogram in CO2-equivalent betekent.'],
        ['Apply the F-gas rules (date per voltage, exception for repair, order date) to a concrete case.', 'Explain why SF6 from old units must be recovered and counted, and what a kilogram means in CO2 equivalent.'],
        ['Bestaande SF6-units moeten vanaf 2026 uit bedrijf', 'Een contract uit 2025 telt voor de uitzondering van vóór maart 2024', 'Een lekkende unit moet worden vervangen, repareren mag niet', 'Alle SF6 uit een bestand lekt in het eerste jaar weg'],
        ['Existing SF6 units must leave service from 2026', 'A contract from 2025 counts for the exception from before March 2024', 'A leaking unit must be replaced, repairing is not allowed', 'All the SF6 of a fleet leaks away in the first year'],
      ),
    },
    protection: {
      1: L(
        ['Een situatie op een streng koppelen aan de trap of beveiliging die hem afhandelt (hoge trap, lage trap, aardfout).', 'Met de stroomtransformator-verhouding uitleggen wat een relais denkt te zien en wat een verkeerde verhouding doet.'],
        ['Link a situation on a feeder to the stage or protection that handles it (high stage, low stage, earth fault).', 'Use the current transformer ratio to explain what a relay thinks it sees and what a wrong ratio does.'],
        ['Bij een spoel in het sterpunt is de aardfoutstroom groot', 'Een spanningsrelais is het enige apparaat dat een aardfout ziet', 'Een verkeerde verhouding in het menu verandert niets aan wat het relais meet', 'Een snellere schakelaar is de oplossing voor een aardfout die niet gezien wordt'],
        ['With a coil in the star point the earth-fault current is large', 'A voltage relay is the one device that sees an earth fault', 'A wrong ratio in the menu changes nothing in what the relay measures', 'A faster breaker is the answer to an earth fault that is not seen'],
      ),
      2: L(
        ['Een uitval van twee zekeringen herkennen als een gebrek aan selectiviteit en de eerste vraag daarbij kiezen.', 'Een gelijktijdige uitschakeling duiden als een ontbrekende tijdselectiviteit.'],
        ['Recognise the blowing of two fuses as missing selectivity and choose the first question to ask.', 'Read a simultaneous trip as missing time grading.'],
        ['Een kleinere zekering erboven geeft meer bescherming', 'Reservebeveiliging schakelt op hetzelfde moment af', 'De veldschakelaar was te traag', 'Een te kleine stroomtransformator is de oorzaak'],
        ['A smaller fuse upstream gives more protection', 'Backup protection trips at the same moment', 'The feeder breaker was too slow', 'A current transformer that is too small is the cause'],
      ),
      3: L(
        ['Uitleggen hoe de foutstroom met de afstand daalt en wat dat betekent voor de instelling van een relais.', 'Foutstromen rangschikken naar afstand en soort fout (drie- of tweefasig).'],
        ['Explain how the fault current falls with distance and what that means for the setting of a relay.', 'Rank fault currents by distance and type of fault (three- or two-phase).'],
        ['De foutstroom is aan het eind van de kabel even groot als op de rail', 'Een tweefasige fout geeft meer stroom dan een driefasige', 'De spanningsfactor c is 1,0 voor de maximale foutstroom', 'De impedantie van de transformator is uk × S / U²'],
        ['The fault current at the end of the cable is as large as on the busbar', 'A two-phase fault gives more current than a three-phase one', 'The voltage factor c is 1.0 for the maximum fault current', 'The impedance of the transformer is uk × S / U²'],
      ),
      4: L(
        ['Verblinding herkennen en verklaren bij een park op een streng en eilandbedrijf herkennen in een werksituatie.', 'Kiezen wat een netbeheerder doet voordat een groot park wordt aangesloten.'],
        ['Recognise and explain blinding with a park on a feeder, and recognise islanding in a working situation.', 'Choose what a grid operator does before a large park is connected.'],
        ['Een omvormerpark levert meer foutstroom dan een draaiende generator', 'Een lange kabel houdt uren lading vast', 'Fault ride-through is een plicht waarvan een park ontheffing kan krijgen', 'Alle relais vervangen zonder studie is de beste aanpak'],
        ['An inverter park delivers more fault current than a rotating generator', 'A long cable holds its charge for hours', 'Fault ride-through is a duty from which a park can get an exemption', 'Replacing all relays without a study is the best approach'],
      ),
    },
    switching: {
      1: L(
        ['De vijf veiligheidsregels toepassen op een situatie met een andere bron (terugvoeding).', 'De juiste norm kiezen voor een installatie op basis van de spanning (NEN 3140 of NEN 3840).'],
        ['Apply the five safety rules to a situation with another source (back-feed).', 'Choose the right standard for an installation on the basis of its voltage (NEN 3140 or NEN 3840).'],
        ['Na het openen van de aansluitschakelaar is een verdeler altijd spanningsloos', 'Een slot op de schakelaar maakt aarden overbodig', 'NEN 3840 geldt voor gelijkspanning boven 1.000 V', 'NEN 1010 bepaalt hoe je veilig aan installaties werkt'],
        ['After the supply switch is opened a board is always dead', 'A lock on the switch makes earthing unnecessary', 'NEN 3840 applies to DC above 1,000 V', 'NEN 1010 decides how to work on installations safely'],
      ),
      2: L(
        ['Uitleggen waarom een aardgarnituur op het kortsluitvermogen van een station en niet op de belastingsstroom wordt gekozen.', 'Beoordelen wat als bewijs van spanningsloosheid op MS telt en wat niet.'],
        ['Explain why an earthing set is chosen for the fault level of a station and not for the load current.', 'Judge what counts as proof of dead on MV and what does not.'],
        ['Een garnituur dat het dichtst bij de foutstroom zit, is goed genoeg', 'Een garnituur is berekend op de kabel en niet op het station', 'Een donker lampje is bewijs van spanningsloosheid', 'Een logboek van het bedrijfsvoeringscentrum is bewijs'],
        ['A set rated closest to the fault current is good enough', 'A set is rated for the cable and not for the station', 'A dark lamp is proof of dead', 'A log of the control room is proof'],
      ),
      3: L(
        ['Beoordelen of iemand een bedieningshandeling mag doen op grond van zijn aanwijzing.', 'De herhaalprocedure en de overdracht toepassen op een concrete situatie.'],
        ['Judge whether someone may carry out an operating action on the basis of his appointment.', 'Apply the repeat-back and the handover to a concrete situation.'],
        ['Een VP mag elke bedieningshandeling doen die hij eerder deed', 'Een herhaalprocedure vervangt een aanwijzing', 'Alleen het stationsnummer laten herhalen is genoeg', 'Een kortsluiting bij inschakelen komt door ontbrekende toestemming van de IV'],
        ['A VP may do any operating action he did before', 'A repeat-back replaces an appointment', 'Repeating just the station number is enough', 'A short circuit on switching on comes from missing permission of the IV'],
      ),
      4: L(
        ['De tijdtrap gebruiken om te beoordelen of de hoofdbeveiliging van een klant selectief kan blijven en wat er moet gebeuren als het afstelvenster krimpt.', 'Afwijkingen van de stand der techniek in een oude klantinstallatie beoordelen volgens NEN 3840.'],
        ['Use the grading margin to judge whether a customer’s main protection can stay selective and what to do when the setting window shrinks.', 'Judge deviations from the state of the art in an old customer installation under NEN 3840.'],
        ['De netbeheerder verhoogt zijn vertraging zodat de klant zijn instelling kan houden', 'Een afwijking mag blijven omdat de installatie al jaren goed werkt', 'Eisen aan boogklasse gelden alleen voor nieuwe installaties', 'De maatstaf is het veiligheidsniveau van het bouwjaar'],
        ['The operator raises its delay so that the customer can keep its setting', 'A deviation may stay because the installation has worked for years', 'Arc classification demands apply to new installations only', 'The reference is the safety level of the year of building'],
      ),
    },
  },
};
