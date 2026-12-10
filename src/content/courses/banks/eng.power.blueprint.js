// Blueprint eng.power: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch plant (Merijn, 6 Dec): 400 V three-phase at 50 Hz, Dutch grid operators bill the quarter-hour peak; facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.power',
  topics: {
    electric: {
      1: L(
        ['Vermogen, energie en rendement uit elkaar houden en een nominaal asvermogen niet voor elektrisch verbruik aanzien.', 'Zien dat een groot vermogen met weinig draaiuren minder energie gebruikt dan een kleiner vermogen dat blijft draaien.'],
        ['Tell power, energy and efficiency apart and not mistake a rated shaft output for electrical use.', 'See that a big power with few running hours uses less energy than a smaller one that keeps running.'],
        ['Het typeplaatje geeft het elektrische ingaande vermogen', 'Het rendement moet met het asvermogen worden vermenigvuldigd in plaats van gedeeld', 'De arbeidsfactor verandert de kWh op de rekening', 'Het grootste vermogen gebruikt altijd de meeste energie'],
        ['The nameplate gives the electrical input power', 'The efficiency must be multiplied with the shaft power instead of dividing by it', 'The power factor changes the kWh on the bill', 'The biggest power always uses the most energy'],
      ),
      2: L(
        ['Het kwartiergemiddelde en gespreid starten toepassen op piekkosten en gecontracteerd vermogen.', 'Verschillen in kWh per ton tussen producten, lijnen en ploegen eerst vergelijken voordat je een oorzaak aanwijst.'],
        ['Apply the quarter-hour average and staggered starts to peak charges and contracted capacity.', 'Compare differences in kWh per tonne between products, lines and shifts before naming a cause.'],
        ['Een korte piek telt voor zijn volle hoogte in het kwartier', 'Een grotere transformator geeft meer transportvermogen', 'Een lagere kWh-prijs verlaagt de kW-piek', 'Een hogere kWh per ton betekent altijd slechter werk'],
        ['A short spike counts at its full height in the quarter-hour', 'A larger transformer gives more transport capacity', 'A lower kWh price lowers the kW peak', 'A higher kWh per tonne always means worse work'],
      ),
      3: L(
        ['Compensatie plaatsen waar de blindstroom getrokken wordt (niet achter een regelaar) en kiezen welke maatregelen transformatorruimte vrijmaken.', 'Overcompensatie door een vaste bank bij lage belasting herkennen.'],
        ['Place compensation where the reactive current is drawn (not behind a VFD) and choose which measures free transformer capacity.', 'Recognise overcompensation by a fixed bank at low load.'],
        ['Een vaste bank van de piekbelasting past altijd', 'Een condensator op de uitgang van een regelaar helpt de meter', 'Een grotere transformator lost de arbeidsfactor op', 'Een gesperde bank is alleen nodig bij kleine belastingen'],
        ['A fixed bank sized for the peak load always fits', 'A capacitor at the output of a VFD helps the meter', 'A larger transformer solves the power factor', 'A detuned bank is only needed for small loads'],
      ),
      4: L(
        ['Een besparing aantonen met een gecorrigeerde baseline en een submeter in plaats van een rekening of brochure.', 'Een baseline aanpassen voor een niet-routinewijziging en een besparing herkennen die later opgaat aan meer gebruik.'],
        ['Prove a saving with a corrected baseline and a submeter instead of a bill or a brochure.', 'Adjust a baseline for a non-routine change and recognise a saving that is eaten up by more use later.'],
        ['De rekening van vorig jaar is bewijs genoeg', 'Een hoger totaal op de hoofdmeter bewijst dat het project mislukte', 'Een brochurebesparing mag worden gemeld', 'Een nieuwe lijn hoeft de baseline niet te veranderen'],
        ['Last year’s bill is evidence enough', 'A higher total on the site meter proves that the project failed', 'A brochure saving may be reported', 'A new line does not change the baseline'],
      ),
    },
    motors: {
      1: L(
        ['Uitleggen wat het toerental van een motor bepaalt: polen en frequentie, ook voor een motor van 60 Hz.', 'Koppel, toerental en vermogen aan elkaar koppelen, ook na een andere tandwielkast, en kiezen waar een hogere IE-klasse het eerst terugverdient.'],
        ['Explain what sets the speed of a motor: poles and frequency, also for a 60 Hz motor.', 'Link torque, speed and power, also after another gearbox, and choose where a higher IE class pays back first.'],
        ['Meer polen geven een hoger toerental', 'Een snellere tandwielkast verhoogt het koppel op de trommel', 'Het toerental van een motor hangt alleen van het aantal polen af', 'Het grootste motorplaatje levert met een hogere klasse de grootste besparing'],
        ['More poles give a higher speed', 'A faster gearbox raises the torque at the drum', 'The speed of a motor depends on the number of poles alone', 'The biggest motor plate gives the biggest saving with a higher class'],
      ),
      2: L(
        ['Per motor de verstandige zet kiezen uit gemeten belasting en draaiuren, zonder een werkende motor te vervangen.', 'Zien dat een stroomtangmeting de echte belasting overschat en de belasting met kW of slip vaststellen.'],
        ['Choose the sensible move per motor from measured load and running hours, without replacing a working motor.', 'See that a clamp meter reading overstates the real load and establish the load with kW or slip.'],
        ['De besparing volgt het nominaal vermogen', 'Een hogere IE-klasse verlaagt altijd het opgenomen vermogen', 'Een lager toerental betekent minder belasting', 'De stroom daalt evenredig met de belasting'],
        ['The saving follows the nameplate power', 'A higher IE class always lowers the input power', 'A lower speed means less load', 'The current falls in step with the load'],
      ),
      3: L(
        ['Een stroomonbalans bij gelijke spanningen en een vochtige wikkeling juist duiden.', 'Kiezen welke beveiliging een oververhitte wikkeling ziet.'],
        ['Interpret a current unbalance with equal voltages and a damp winding correctly.', 'Choose which protection sees an overheated winding.'],
        ['Ongelijke stromen komen altijd uit de voeding', 'Het relais hoger zetten lost trips op', 'Boven 5 MΩ is een wikkeling altijd goed', 'Een thermisch relais ziet een slechte koeling'],
        ['Unequal currents always come from the supply', 'Setting the relay higher solves trips', 'Above 5 MΩ a winding is always good', 'An overload relay sees poor cooling'],
      ),
      4: L(
        ['Een beleid voor herwikkelen of vervangen toepassen op een motor met weinig draaiuren.', 'Een motorenbestand sorteren op kWh per jaar in plaats van kW.'],
        ['Apply a repair-or-replace policy to a motor with few running hours.', 'Sort a motor inventory on kWh per year instead of kW.'],
        ['Een herwikkelde motor verliest altijd zijn rendement', 'De grootste motor gebruikt de meeste energie', 'De goedkoopste werkplaats is de beste', 'Een reservemotor verdient een IE4'],
        ['A rewound motor always loses its efficiency', 'The biggest motor uses the most energy', 'The cheapest shop is the best', 'A standby motor deserves an IE4'],
      ),
    },
    drives: {
      1: L(
        ['Kiezen welke startmethode de aanloopstroom verlaagt en zien wanneer ster-driehoek het koppel te veel verlaagt.', 'De snelheid bij een andere frequentie instellen.'],
        ['Choose which starting method lowers the start current and see when star-delta lowers the torque too much.', 'Set the speed for another frequency.'],
        ['Ster-driehoek verlaagt de stroom maar niet het koppel', 'Het toerental is onafhankelijk van de frequentie', 'Direct inschakelen trekt de nominale stroom', 'Ster-driehoek past bij zware starts'],
        ['Star-delta lowers the current but not the torque', 'Speed is independent of the frequency', 'Direct on line draws the rated current', 'Star-delta suits heavy starts'],
      ),
      2: L(
        ['Zien waar de derdemachtswet wel en niet geldt en wat een statische lift met besparing doet.', 'Uitleggen waarom een te laag minimumtoerental een pomp met statische lift laat stoppen.'],
        ['See where the cube law does and does not hold and what a static lift does to the saving.', 'Explain why a minimum speed set too low stops a pump with a static lift.'],
        ['De derdemachtswet geldt voor elke machine', 'Een pomp met statische lift kan tot elk toerental terug', 'De afsluiter verstookt het volle vermogen', 'Een regelaar spaart bij constant koppel evenredig met het kwadraat'],
        ['The cube law holds for any machine', 'A pump with static lift can slow to any speed', 'The valve burns the full power', 'A drive saves with the square on a constant torque load'],
      ),
      3: L(
        ['Een voorstel voor filters toetsen aan de meting op het PCC en bij een symptoom de verstandige zet kiezen.', 'Schade door lange motorkabels herkennen en verhelpen.'],
        ['Test a proposal for filters against the measurement at the PCC and choose the sensible move for a symptom.', 'Recognise and cure damage from long motor cables.'],
        ['De norm geldt op de klemmen van elke regelaar', 'Een filter op typeplaatjesvermogen is de veilige keuze', 'Een netsmoorspoel haalt harmonischen weg', 'Lagerstromen veroorzaken wikkelschade door lange kabels'],
        ['The limit applies at the terminals of every drive', 'A filter sized on nameplate power is the safe choice', 'A line reactor removes harmonics', 'Bearing currents cause winding damage with long cables'],
      ),
      4: L(
        ['STO niet voor een scheiding aanzien bij werk aan een motor.', 'Een regelaar kiezen op overbelasting en duur bij de start, niet op kW alleen.'],
        ['Not mistake STO for isolation in work on a motor.', 'Choose a drive on its overload and duration at the start, not on kW alone.'],
        ['STO maakt de klemmen spanningsvrij', 'De noodstop scheidt de regelaar van het net', 'De nominale stroom van de motor is genoeg voor de start', 'Een rem maakt de klemmen veilig'],
        ['STO makes the terminals dead', 'The emergency stop isolates the drive from the supply', 'The rated current of the motor is enough for the start', 'A brake makes the terminals safe'],
      ),
    },
    fluid: {
      1: L(
        ['Uitleggen wat een hogere netdruk met energie en lekken doet en wanneer een lokale booster loont.', 'Maatregelen kiezen die echt compressor-elektriciteit besparen.'],
        ['Explain what a higher network pressure does to energy and leaks and when a local booster pays.', 'Choose measures that really save compressor electricity.'],
        ['Warmteterugwinning verlaagt de compressorelektriciteit', 'Een groter vat verwijdert lekken', 'Elke bar kost 20% energie', 'Lekken tellen niet mee buiten productietijd'],
        ['Heat recovery lowers the compressor electricity', 'A larger receiver removes leaks', 'Each bar costs 20% energy', 'Leaks do not count outside production'],
      ),
      2: L(
        ['Voorspellen welke cilinder het eerst beweegt als de last de druk bepaalt.', 'Herkennen dat vasthouden over een drukbegrenzingsventiel warmte maakt en een injectieletsel goed behandelen.'],
        ['Predict which cylinder moves first when the load sets the pressure.', 'Recognise that holding over a relief valve makes heat and handle an injection injury correctly.'],
        ['Gelijke cilinders delen het debiet gelijk', 'De hoogste last beweegt eerst', 'Een lagere code betekent een lagere factor van twee per getal', 'Een kleine prik zonder pijn is onschuldig'],
        ['Equal cylinders share the flow equally', 'The highest load moves first', 'A lower code means a factor of two per number', 'A small prick without pain is harmless'],
      ),
      3: L(
        ['Uitleggen dat nullastbedrijf energie kost en welke maatregel dat verlies wegneemt.', 'Drukdauwpunt en drukverlies als oorzaak van een storing herkennen.'],
        ['Explain that unloaded running costs energy and which measure removes that loss.', 'Recognise dew point and pressure drop as the cause of a fault.'],
        ['Nullast kost geen energie', 'Alles droger drogen is de veilige keuze', 'Hogere druk compenseert verlies in een filter', 'Een groter vat haalt drukverlies weg'],
        ['Unloaded running costs no energy', 'Drying everything drier is the safe choice', 'Higher pressure compensates loss in a filter', 'A larger receiver removes pressure drop'],
      ),
      4: L(
        ['De volgorde van veilig stellen kennen voor een hydraulische pers: scheiden, opgeslagen energie weghalen, nul aantonen.', 'Het lasthoudventiel op de juiste plaats beoordelen.'],
        ['Know the order of making a hydraulic press safe: isolate, remove stored energy, prove zero.', 'Judge the load-holding valve in the right place.'],
        ['Een slang vervangen kan zodra de pomp stilstaat', 'Het ventiel in het blok houdt de last bij slangbreuk', 'Een tweede cilinder neemt de last over', 'Een manometer voorkomt het zakken'],
        ['A hose can be replaced as soon as the pump has stopped', 'The valve in the block holds the load when a hose bursts', 'A second cylinder takes over the load', 'A gauge prevents dropping'],
      ),
    },
  },
};
