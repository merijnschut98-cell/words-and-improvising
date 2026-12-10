// Blueprint eng.fluids: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// European and Dutch practice: SI units, bar(g) for gauge pressure, 50 Hz mains, natural gas at 31.65 MJ per m³, the Dutch energy-saving obligation (50,000 kWh or 25,000 m³). Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.fluids',
  topics: {
    pipes: {
      1: L(
        ['Snelheid, laminair en turbulent en het getal van Reynolds toepassen op een leiding, en elk onderdeel als een stuk rechte buis tellen.', 'Zien wat een lager debiet doet met de snelheid en met vaste delen in de vloeistof.'],
        ['Apply velocity, laminar and turbulent flow and the Reynolds number to a line, and count each fitting as a length of straight pipe.', 'See what a lower flow does to the velocity and to solids in the liquid.'],
        ['Een lager debiet maakt de stroming altijd veiliger voor de leiding', 'Een wijdere leiding bij gelijk debiet verhoogt het getal van Reynolds', 'Water van 0,35 m/s in DN100 is laminair', 'Bochten en zeven tellen niet mee in de drukval van een leiding'],
        ['A lower flow always makes the flow safer for the line', 'A wider line at the same flow raises the Reynolds number', 'Water at 0.35 m/s in DN100 is laminar', 'Elbows and strainers do not count in the pressure drop of a line'],
      ),
      2: L(
        ['Uitleggen wat de wrijvingsfactor bepaalt (getal van Reynolds, wandruwheid, viscositeit) en laminair, overgang en turbulent onderscheiden.', 'Bij een leiding die meer druk verliest dan verwacht de oorzaak herkennen: een ruwe wand, onderdelen of een verstopt filter.'],
        ['Explain what sets the friction factor (Reynolds number, wall roughness, viscosity) and tell laminar, transition and turbulent flow apart.', 'For a line that loses more pressure than expected, recognise the cause: a rough wall, fittings or a clogged filter.'],
        ['Koude, dikke olie heeft geen invloed op de wrijving in een leiding', 'Ruwheid in mm bepaalt f zonder naar de diameter te kijken', 'Een korte leiding met veel onderdelen verliest nauwelijks druk', 'Een gladde wand lost het verlies van een filter op'],
        ['Cold, thick oil has no effect on the friction in a line', 'Roughness in mm sets f without looking at the diameter', 'A short line with many fittings hardly loses any pressure', 'A smooth wall fixes the loss of a filter'],
      ),
      3: L(
        ['Uitleggen waarom een snellere klepsluiting op een lange leiding een hardere drukstoot geeft en wat daartegen helpt.', 'De beste eindregelaar kiezen als de statische opvoerhoogte groot is, en de klep en de regelaar naast elkaar wegen.'],
        ['Explain why a faster valve closure on a long line gives a harder surge and what helps against it.', 'Choose the best final element when the static head is large, weighing the valve and the drive.'],
        ['De sluittijd maakt geen verschil voor de drukstoot', 'De derdemachtswet geldt voor elk systeem, ook met statische opvoerhoogte', 'Een regelaar bespaart niets als de pomp een tank moet vullen', 'Een sneller sluitende klep laat meer water door en geeft zo meer druk'],
        ['The closing time makes no difference to the surge', 'The cube law holds for every system, including one with static head', 'A drive saves nothing when the pump has to fill a tank', 'A faster closing valve passes more water and so gives more pressure'],
      ),
      4: L(
        ['Uitleggen waarom een kleinere diameter of een dik, laminair product de gebruikelijke dimensioneerregels doorbreekt.', 'Een knelpunt oplossen met een grotere of een parallelle leiding en de levensduurkosten en de stilstand wegen.'],
        ['Explain why a smaller bore or a thick, laminar product breaks the usual sizing rules.', 'Fix a bottleneck with a larger or a parallel line and weigh life-cycle cost and downtime.'],
        ['De waterregels voor snelheid en drukval gelden ook voor dikke yoghurt', 'Een parallelle leiding halveert de drukval', 'Een sterkere pomp op de oude leiding kost niets extra aan energie', 'Een dikkere vloeistof verliest minder druk dan water'],
        ['The water rules for velocity and pressure drop hold for thick yoghurt too', 'A parallel line halves the pressure drop', 'A stronger pump on the old line costs nothing extra in energy', 'A thicker liquid loses less pressure than water'],
      ),
    },
    pumps: {
      1: L(
        ['Een verschuiving van het werkpunt herkennen uit debiet en druk, en de juiste pompsoort bij de taak kiezen.', 'Zien wat een zwaardere vloeistof doet met vermogen en druk van een centrifugaalpomp.'],
        ['Recognise a shift of the duty point from flow and pressure, and choose the right pump family for the task.', 'See what a heavier liquid does to power and pressure of a centrifugal pump.'],
        ['Een centrifugaalpomp doseert nauwkeurig tegen wisselende druk', 'Meer druk en minder debiet wijst op een versleten waaier', 'Een zwaardere vloeistof geeft een andere opvoerhoogte in meters', 'Het vermogen van de pomp hangt niet af van de dichtheid'],
        ['A centrifugal pump doses accurately against a varying pressure', 'More pressure and less flow points to a worn impeller', 'A heavier liquid gives a different head in metres', 'The power of the pump does not depend on the density'],
      ),
      2: L(
        ['Uitleggen waarom de statische opvoerhoogte het debiet sneller laat dalen dan het toerental, en welk systeem dus weinig te winnen heeft.', 'Kandidaten voor toerenregeling kiezen op wrijvingsaandeel en draaiuren, en de nadelen (harmonischen) meewegen.'],
        ['Explain why static head makes the flow fall faster than the speed, and which systems therefore have little to gain.', 'Choose candidates for speed control by friction share and running hours, and weigh the drawbacks (harmonics).'],
        ['Het debiet volgt het toerental ook bij grote statische opvoerhoogte', 'Een regelaar bespaart het meest bij een constant debiet', 'De regelaarverliezen verwarmen de transformator', 'Het vermogen daalt evenredig met het toerental'],
        ['The flow follows the speed even with a large static head', 'A drive saves most at a constant flow', 'The drive losses heat the transformer', 'The power falls in proportion to the speed'],
      ),
      3: L(
        ['Uitleggen wat de beschikbare NPSH verlaagt, en wat je vraagt als het debiet omhoog moet.', 'Een geval met kokende vloeistof onder vacuüm herkennen, waar de oppervlaktedruk en de dampspanning samenvallen.'],
        ['Explain what lowers the NPSH available, and what to ask when the flow has to go up.', 'Recognise a case with boiling liquid under vacuum, where surface pressure and vapour pressure coincide.'],
        ['Een dieper vacuüm geeft meer beschikbare NPSH', 'Een grotere waaier lost een zuigprobleem op', 'De zuigafsluiter dichtknijpen verlaagt het benodigde NPSH zonder nadeel', 'Cavitatie begint aan de perszijde en de motorgrootte bepaalt het'],
        ['A deeper vacuum gives more NPSH available', 'A larger impeller solves a suction problem', 'Closing the suction valve lowers the NPSH required without a downside', 'Cavitation starts on the discharge side and the motor size decides it'],
      ),
      4: L(
        ['Afdraaien en toerenregeling vergelijken bij een vaste vraag, met kosten en regelaarverliezen.', 'De maatregelen in een pompenhuis in de juiste volgorde zetten: eerst uit, dan verliezen weg, dan dimensioneren, dan toerenregeling.'],
        ['Compare trimming and speed control for a fixed demand, with cost and drive losses.', 'Put the measures in a pump house in the right order: switch off first, then remove losses, then right-size, then speed control.'],
        ['Smoren bespaart evenveel als afdraaien', 'Een regelaar is bij een vaste vraag altijd de beste keuze', 'Een waaier kan zonder grens tot de helft worden afgedraaid', 'Eerst een regelaar plaatsen en daarna pas bypass en filter nakijken'],
        ['Throttling saves as much as trimming', 'A drive is always the best choice for a fixed demand', 'An impeller can be trimmed to half without a limit', 'Fit a drive first and only then check the bypass and the strainer'],
      ),
    },
    heat: {
      1: L(
        ['Uitleggen hoe isolatie werkt en wat ze oplevert aan warmte, temperatuur bij de gebruiker en veiligheid.', 'Warmteverlies en de aanpak van een koude leiding in vochtige lucht beoordelen.'],
        ['Explain how insulation works and what it gives in heat, temperature at the user and safety.', 'Judge heat loss and the approach for a cold line in humid air.'],
        ['Platgedrukte wol isoleert beter omdat er meer materiaal in zit', 'Isolatie maakt de buiswand sterker', 'Het warmteverlies hangt alleen af van de stoomtemperatuur', 'Koude leidingen isoleer je met open minerale wol'],
        ['Pressed flat, wool insulates better because it holds more material', 'Insulation makes the pipe wall stronger', 'The heat loss depends only on the steam temperature', 'Cold lines are insulated with open mineral wool'],
      ),
      2: L(
        ['Uitleggen wat de warmtelast nodig heeft (massadebiet, soortelijke warmte, temperatuurverschil) en waarom een volumedebiet een dichtheid vraagt.', 'Uit temperaturen en debieten afleiden welke kant van een wisselaar veranderd is, en welk wisselaartype bij het product past.'],
        ['Explain what the heat duty needs (mass flow, specific heat, temperature change) and why a volume flow needs a density.', 'Infer from temperatures and flows which side of an exchanger has changed, and which exchanger type fits the product.'],
        ['Een volumedebiet kun je zonder dichtheid in de warmtelast stoppen', 'Vervuiling verklaart elke warmere productuitlaat', 'De warme stroom koelt evenveel af als de koude opwarmt', 'De viscositeit van de olie komt direct in de warmtelast voor'],
        ['A volume flow can go into the heat duty without a density', 'Fouling explains every warmer product outlet', 'The hot stream cools as much as the cold stream warms', 'The viscosity of the oil enters the heat duty directly'],
      ),
      3: L(
        ['Uitleggen waarom een hoge schone U een vervuilingsmarge vraagt.', 'Een naderingstemperatuur kiezen met oppervlaktekosten en terugverdientijd naast elkaar.'],
        ['Explain why a high clean U needs a fouling margin.', 'Choose an approach with area cost and payback side by side.'],
        ['Een hoge schone U betekent dat er geen aanslag ontstaat', 'Een krappere nadering is altijd de beste investering', 'Het oppervlak blijft gelijk als de nadering halveert', 'Dezelfde aanslag kost in elke wisselaar evenveel van U'],
        ['A high clean U means no deposit builds up', 'A tighter approach is always the best investment', 'The area stays the same when the approach halves', 'The same deposit costs the same share of U in any exchanger'],
      ),
      4: L(
        ['De stappen in de juiste volgorde zetten om een reinigingsinterval op kosten te bepalen.', 'Het ontwerp van een terugwinning toetsen op wat er gebeurt als de wisselaar uitvalt.'],
        ['Put the steps in the right order to set a cleaning interval on cost.', 'Test a recovery design on what happens when the exchanger is out of service.'],
        ['Zo zelden mogelijk reinigen is het goedkoopst', 'Het interval met de laagste reinigingskosten is het beste', 'Een verwarmer voor de restlast is voldoende bij terugwinning', 'Reinigen in het weekend lost de uitval op'],
        ['Cleaning as rarely as possible is cheapest', 'The interval with the lowest cleaning cost is the best', 'A heater for the remaining duty is enough with recovery', 'Cleaning in the weekend solves the outage'],
      ),
    },
    utilities: {
      1: L(
        ['Flashstoom, verse stoom en een vastzittende condenspot herkennen en uitleggen waarom stoom bij een vaste temperatuur verwarmt waar heet water afkoelt.', 'De stoomdruk kiezen die de gewenste verwarmingstemperatuur geeft.'],
        ['Recognise flash steam, live steam and a stuck trap, and explain why steam heats at a fixed temperature where hot water cools.', 'Choose the steam pressure that gives the wanted heating temperature.'],
        ['Elke witte pluim is een lek in de condenspot', 'Een hogere stoomdruk geeft altijd een snellere en veilige verwarming', 'Heet water van 90 °C kan een product tot 95 °C verwarmen', 'Verzadigde stoom van 1 bar(g) is 100 °C'],
        ['Every white plume is a leak in the trap', 'A higher steam pressure always gives faster and safe heating', 'Hot water of 90 °C can heat a product to 95 °C', 'Saturated steam at 1 bar(g) is 100 °C'],
      ),
      2: L(
        ['De koelmethode kiezen op de natte en droge bol van de ontwerpdag.', 'Uitleggen welke warmte een toren bij een koelmachine moet afvoeren en wanneer een droge koeler het overneemt.'],
        ['Choose the cooling method from the wet and dry bulb of the design day.', 'Explain what heat a tower must reject at a chiller and when a dry cooler can take over.'],
        ['Een groter oppervlak laat een droge koeler onder de luchttemperatuur komen', 'Een droge koeler koelt richting de natte bol', 'Een toren hoeft alleen de koude van de koelmachine af te voeren', 'Kouder koelwater is altijd veiliger voor het proces'],
        ['A larger surface lets a dry cooler go below the air temperature', 'A dry cooler cools towards the wet bulb', 'A tower only has to reject the cold of the chiller', 'Colder cooling water is always safer for the process'],
      ),
      3: L(
        ['Een aanbod voor een e-boiler beoordelen op de prijs per eenheid warmte in plaats van op het rendement alleen.', 'Uitleggen waarom één ketel op hogere last minder verstookt dan twee ketels op lage last.'],
        ['Judge an e-boiler offer on the price per unit of heat, not on the efficiency alone.', 'Explain why one boiler at a higher load burns less than two boilers at a low load.'],
        ['Een e-boiler is door zijn rendement altijd goedkoper', 'Twee ketels op lage last verbruiken minder brandstof', 'Het ketelrendement is gelijk bij elke belasting', 'Netkosten en belastingen maken geen verschil'],
        ['An e-boiler is always cheaper because of its efficiency', 'Two boilers at low load burn less fuel', 'Boiler efficiency is the same at every load', 'Network charges and taxes make no difference'],
      ),
      4: L(
        ['Besparingen van twee projecten op dezelfde energie samentellen zonder dubbel te tellen.', 'Een nieuwe ketel dimensioneren na het wegnemen van verliezen.'],
        ['Add the savings of two projects on the same energy without counting twice.', 'Size a new boiler after the losses are removed.'],
        ['Twee claims op dezelfde kWh mogen worden opgeteld', 'Een ketel dimensioneer je op de huidige piek plus een marge', 'Eerst de ketel kopen, dan de condenspotten repareren', 'De terugverdientijd van reparaties is te lang om ze eerst te doen'],
        ['Two claims on the same kWh may be added', 'A boiler is sized on today’s peak plus a margin', 'Buy the boiler first, repair the traps later', 'The payback of repairs is too long to do them first'],
      ),
    },
  },
};
