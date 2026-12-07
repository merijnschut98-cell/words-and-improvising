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
        ['De wrijvingsfactor bepalen uit het getal van Reynolds en de relatieve ruwheid, en de gebieden laminair, overgang en turbulent onderscheiden.', 'Lokale weerstanden (K) en rechte buis in één leidinglengte uitdrukken.'],
        ['Find the friction factor from the Reynolds number and the relative roughness, and tell the laminar, transition and turbulent ranges apart.', 'Express minor losses (K) and straight pipe in one line length.'],
        ['Tussen 2.300 en 4.000 geldt f = 64 / Re nog', 'Ruwheid in mm bepaalt f zonder naar de diameter te kijken', 'Een open klepafsluiter verliest minder dan een schuifafsluiter', 'Dunnere olie na verwarmen geeft een lager getal van Reynolds'],
        ['Between 2,300 and 4,000 f = 64 / Re still holds', 'Roughness in mm sets f without looking at the diameter', 'An open globe valve loses less than a gate valve', 'Thinner oil after heating gives a lower Reynolds number'],
      ),
      3: L(
        ['De drukstoot van een snelle klepsluiting en de looptijd van de golf toepassen op een lange leiding.', 'De beste eindregelaar kiezen als de statische opvoerhoogte groot is, en de klep en de regelaar naast elkaar wegen.'],
        ['Apply the pressure surge of a fast valve closure and the run time of the wave to a long line.', 'Choose the best final element when the static head is large, weighing the valve and the drive.'],
        ['De sluittijd maakt geen verschil voor de drukstoot', 'De derdemachtswet geldt voor elk systeem, ook met statische opvoerhoogte', 'Alleen de wrijving is te besparen, de klep verstookt niets', 'De drukstoot is gelijk aan de debietverandering gedeeld door de golfsnelheid'],
        ['The closing time makes no difference to the surge', 'The cube law holds for every system, including one with static head', 'Only the friction can be saved, the valve burns nothing', 'The surge equals the velocity change divided by the wave speed'],
      ),
      4: L(
        ['Het effect van een kleinere diameter en een hogere wrijvingsfactor combineren in één verhouding van de drukval.', 'Een knelpunt oplossen met een grotere of een parallelle leiding en de levensduurkosten en de stilstand wegen.'],
        ['Combine the effect of a smaller bore and a higher friction factor in one ratio of the pressure drop.', 'Fix a bottleneck with a larger or a parallel line and weigh life-cycle cost and downtime.'],
        ['De drukval schaalt lineair met het debiet in turbulente stroming', 'Een parallelle leiding halveert de drukval', 'Een sterkere pomp op de oude leiding kost niets extra aan energie', 'Vervangen door een grotere leiding is zonder stilstand mogelijk'],
        ['The drop scales linearly with the flow in turbulent flow', 'A parallel line halves the pressure drop', 'A stronger pump on the old line costs nothing extra in energy', 'Replacing it by a larger line is possible without downtime'],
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
        ['De affiniteitswetten toepassen op een systeem met statische opvoerhoogte en het nieuwe werkpunt bepalen.', 'Kandidaten voor toerenregeling kiezen op wrijvingsaandeel en draaiuren, en de nadelen (harmonischen) meewegen.'],
        ['Apply the affinity laws to a system with static head and find the new duty point.', 'Choose candidates for speed control by friction share and running hours, and weigh the drawbacks (harmonics).'],
        ['Het debiet volgt het toerental ook bij grote statische opvoerhoogte', 'Een regelaar bespaart het meest bij een constant debiet', 'De regelaarverliezen verwarmen de transformator', 'Het vermogen daalt evenredig met het toerental'],
        ['The flow follows the speed even with a large static head', 'A drive saves most at a constant flow', 'The drive losses heat the transformer', 'The power falls in proportion to the speed'],
      ),
      3: L(
        ['De beschikbare NPSH berekenen en maatregelen op hun effect rangschikken.', 'Een geval met kokende vloeistof onder vacuüm herkennen, waar de oppervlaktedruk en de dampspanning samenvallen.'],
        ['Calculate the NPSH available and rank measures by their effect.', 'Recognise a case with boiling liquid under vacuum, where surface pressure and vapour pressure coincide.'],
        ['Een dieper vacuüm geeft meer beschikbare NPSH', 'Een grotere waaier lost een zuigprobleem op', 'De zuigafsluiter dichtknijpen verlaagt het benodigde NPSH zonder nadeel', 'Koelen van de vloeistof verandert niets aan de dampspanning'],
        ['A deeper vacuum gives more NPSH available', 'A larger impeller solves a suction problem', 'Closing the suction valve lowers the NPSH required without a downside', 'Cooling the liquid changes nothing in the vapour pressure'],
      ),
      4: L(
        ['Afdraaien en toerenregeling vergelijken bij een vaste vraag, met kosten en regelaarverliezen.', 'Het debiet van twee parallelle pompen in een systeem met veel wrijving uitrekenen.'],
        ['Compare trimming and speed control for a fixed demand, with cost and drive losses.', 'Calculate the flow of two parallel pumps in a system with a lot of friction.'],
        ['Een tweede pomp verdubbelt het debiet', 'Smoren bespaart evenveel als afdraaien', 'Een regelaar is bij een vaste vraag altijd de beste keuze', 'Een waaier kan zonder grens tot de helft worden afgedraaid'],
        ['A second pump doubles the flow', 'Throttling saves as much as trimming', 'A drive is always the best choice for a fixed demand', 'An impeller can be trimmed to half without a limit'],
      ),
    },
    heat: {
      1: L(
        ['Een U-waarde uit weerstanden in serie berekenen en zien welke film de zwakste is.', 'Warmteverlies en de aanpak van een koude leiding in vochtige lucht beoordelen.'],
        ['Calculate a U value from resistances in series and see which film is the weakest.', 'Judge heat loss and the approach for a cold line in humid air.'],
        ['U is het gemiddelde van de filmcoëfficiënten', 'De stalen wand is de grootste weerstand', 'Het warmteverlies hangt alleen af van de stoomtemperatuur', 'Koude leidingen isoleer je met open minerale wol'],
        ['U is the average of the film coefficients', 'The steel wall is the largest resistance', 'The heat loss depends only on the steam temperature', 'Cold lines are insulated with open mineral wool'],
      ),
      2: L(
        ['De warmtelast uit een massadebiet en temperatuurverschil berekenen, met omrekening van volume naar massa.', 'Uit temperaturen en debieten afleiden welke kant van een wisselaar veranderd is.'],
        ['Calculate the heat duty from a mass flow and a temperature change, converting volume to mass.', 'Infer from temperatures and flows which side of an exchanger has changed.'],
        ['Een volumedebiet kun je zonder dichtheid in de warmtelast stoppen', 'Vervuiling verklaart elke warmere productuitlaat', 'De warme stroom koelt evenveel af als de koude opwarmt', 'Een warmer koelwater bij de ingang is altijd de oorzaak'],
        ['A volume flow can go into the heat duty without a density', 'Fouling explains every warmer product outlet', 'The hot stream cools as much as the cold stream warms', 'A warmer cooling water inlet is always the cause'],
      ),
      3: L(
        ['De vervuilingsmarge uit de vervuilingsweerstand en de schone U afleiden.', 'Een naderingstemperatuur kiezen met oppervlaktekosten en warmtewaarde naast elkaar.'],
        ['Derive the fouling margin from the fouling resistance and the clean U.', 'Choose an approach with area cost and heat value side by side.'],
        ['De vervuilingsmarge is bij elke U even groot', 'Een krappere nadering is altijd de beste investering', 'Het oppervlak blijft gelijk als de nadering halveert', 'De warmte van de laatste graden is evenveel waard als die van de eerste'],
        ['The fouling margin is equally large at every U', 'A tighter approach is always the best investment', 'The area stays the same when the approach halves', 'The heat of the last degrees is worth as much as that of the first'],
      ),
      4: L(
        ['Het reinigingsinterval met de laagste gemiddelde kosten per productieuur vinden.', 'Het ontwerp van een terugwinning toetsen op wat er gebeurt als de wisselaar uitvalt.'],
        ['Find the cleaning interval with the lowest average cost per production hour.', 'Test a recovery design on what happens when the exchanger is out of service.'],
        ['Zo zelden mogelijk reinigen is het goedkoopst', 'Het interval met de laagste reinigingskosten is het beste', 'Een verwarmer voor de restlast is voldoende bij terugwinning', 'Reinigen in het weekend lost de uitval op'],
        ['Cleaning as rarely as possible is cheapest', 'The interval with the lowest cleaning cost is the best', 'A heater for the remaining duty is enough with recovery', 'Cleaning in the weekend solves the outage'],
      ),
    },
    utilities: {
      1: L(
        ['Flashstoom en de latente warmte van stoom berekenen en stoom met heet water vergelijken.', 'De stoomdruk kiezen die de gewenste verwarmingstemperatuur geeft.'],
        ['Calculate flash steam and the latent heat of steam and compare steam with hot water.', 'Choose the steam pressure that gives the wanted heating temperature.'],
        ['Flashstoom is een lek in de condenspot', 'Een hogere stoomdruk geeft altijd een snellere en veilige verwarming', 'Heet water draagt per kg evenveel warmte als stoom', 'Verzadigde stoom van 1 bar(g) is 100 °C'],
        ['Flash steam is a leak in the trap', 'A higher steam pressure always gives faster and safe heating', 'Hot water carries as much heat per kg as steam', 'Saturated steam at 1 bar(g) is 100 °C'],
      ),
      2: L(
        ['De koelmethode kiezen op de natte en droge bol van de ontwerpdag.', 'De suppletie bij hogere indikkingsfactor en het stroomverbruik van een koelmachine tegen een toren uitrekenen.'],
        ['Choose the cooling method from the wet and dry bulb of the design day.', 'Calculate make-up at a higher cycle count and the power of a chiller against a tower.'],
        ['Een groter oppervlak laat een droge koeler onder de luchttemperatuur komen', 'Elke extra indikkingsfactor bespaart evenveel water', 'Een koelmachine is zuiniger dan een toren', 'Kouder koelwater is altijd veiliger voor het proces'],
        ['A larger surface lets a dry cooler go below the air temperature', 'Every extra cycle saves the same amount of water', 'A chiller is more economical than a tower', 'Colder cooling water is always safer for the process'],
      ),
      3: L(
        ['De break-evenprijs van stoom uit gas en uit elektriciteit uitrekenen met de rendementen.', 'Kiezen tussen één ketel op meer en twee ketels op minder belasting.'],
        ['Calculate the break-even price of steam from gas and from electricity using the efficiencies.', 'Choose between one boiler at higher and two boilers at lower load.'],
        ['Een e-boiler is door zijn rendement altijd goedkoper', 'Twee ketels op halve belasting verbruiken minder brandstof', 'Het ketelrendement is gelijk bij elke belasting', 'Netkosten en belastingen maken geen verschil'],
        ['An e-boiler is always cheaper because of its efficiency', 'Two boilers at half load burn less fuel', 'Boiler efficiency is the same at every load', 'Network charges and taxes make no difference'],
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
