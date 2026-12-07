// Blueprint eng.power: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch plant (Merijn, 6 Dec): 400 V three-phase at 50 Hz, Dutch grid operators bill the quarter-hour peak; facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.power',
  topics: {
    electric: {
      1: L(
        ['Vermogen, energie en rendement uit elkaar houden en een nominaal asvermogen niet voor elektrisch verbruik aanzien.', 'Energie uit vermogen en uren afleiden en zien dat kleine, altijd aanstaande belastingen optellen.'],
        ['Tell power, energy and efficiency apart and not mistake a rated shaft output for electrical use.', 'Derive energy from power and hours and see that small loads that never stop add up.'],
        ['Het typeplaatje geeft het elektrische ingaande vermogen', 'Het rendement moet met het asvermogen worden vermenigvuldigd in plaats van gedeeld', 'De arbeidsfactor verandert de kWh op de rekening', 'Het grootste vermogen gebruikt altijd de meeste energie'],
        ['The nameplate gives the electrical input power', 'The efficiency must be multiplied with the shaft power instead of dividing by it', 'The power factor changes the kWh on the bill', 'The biggest power always uses the most energy'],
      ),
      2: L(
        ['Het kwartiergemiddelde en gespreid starten toepassen op piekkosten en gecontracteerd vermogen.', 'Zien dat kWh per ton stijgt door basislast bij lage productie.'],
        ['Apply the quarter-hour average and staggered starts to peak charges and contracted capacity.', 'See that kWh per tonne rises through base load at low output.'],
        ['Een korte piek telt voor zijn volle hoogte in het kwartier', 'Een grotere transformator geeft meer transportvermogen', 'Een lagere kWh-prijs verlaagt de kW-piek', 'Een hogere kWh per ton betekent altijd slechter werk'],
        ['A short spike counts at its full height in the quarter-hour', 'A larger transformer gives more transport capacity', 'A lower kWh price lowers the kW peak', 'A higher kWh per tonne always means worse work'],
      ),
      3: L(
        ['Compensatie plaatsen waar de blindstroom getrokken wordt (niet achter een regelaar) en een bank dimensioneren op een kVA-grens van de transformator.', 'Overcompensatie en het rekenen met tangenten herkennen.'],
        ['Place compensation where the reactive current is drawn (not behind a VFD) and size a bank on a kVA limit of the transformer.', 'Recognise overcompensation and the use of tangents.'],
        ['Een vaste bank van de piekbelasting past altijd', 'Compensatie rekent met het verschil in arbeidsfactor', 'Een grotere transformator lost de arbeidsfactor op', 'Een gesperde bank is alleen nodig bij kleine belastingen'],
        ['A fixed bank sized for the peak load always fits', 'Compensation uses the difference in power factor', 'A larger transformer solves the power factor', 'A detuned bank is only needed for small loads'],
      ),
      4: L(
        ['Een besparing aantonen met een gecorrigeerde baseline in plaats van een rekening of brochure.', 'Een baseline aanpassen voor een niet-routinewijziging.'],
        ['Prove a saving with a corrected baseline instead of a bill or a brochure.', 'Adjust a baseline for a non-routine change.'],
        ['De rekening van vorig jaar is bewijs genoeg', 'kWh per ton corrigeert voor productie', 'Een brochurebesparing mag worden gemeld', 'Een nieuwe lijn hoeft de baseline niet te veranderen'],
        ['Last year’s bill is evidence enough', 'kWh per tonne corrects for output', 'A brochure saving may be reported', 'A new line does not change the baseline'],
      ),
    },
    motors: {
      1: L(
        ['Het draaiveldtoerental uit polen en frequentie berekenen, ook voor 60 Hz.', 'Koppel en toerental combineren met een tandwielkast.'],
        ['Work out the field speed from poles and frequency, also for 60 Hz.', 'Combine torque and speed with a gearbox.'],
        ['Meer polen geven een hoger toerental', 'Een tandwielkast verhoogt koppel zonder toerental te verlagen', 'Het toerental hangt alleen van de belasting af', 'Het vermogen is koppel maal toerental zonder omrekening'],
        ['More poles give a higher speed', 'A gearbox raises torque without lowering speed', 'The speed depends on the load alone', 'Power is torque times speed without conversion'],
      ),
      2: L(
        ['Per motor de verstandige zet kiezen uit gemeten belasting en draaiuren, en rekenen wat een betere motor op een ventilator werkelijk geeft.', 'Zien dat een premiummotor op een ventilator meer kan trekken door zijn hogere toerental.'],
        ['Choose the sensible move per motor from measured load and running hours, and work out what a better motor really gives on a fan.', 'See that a premium motor on a fan can draw more through its higher speed.'],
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
        ['De aanloopstroom bij ster-driehoek uit die van direct inschakelen afleiden.', 'De snelheid bij een andere frequentie instellen.'],
        ['Derive the star-delta start current from the direct-on-line one.', 'Set the speed for another frequency.'],
        ['Ster-driehoek verlaagt de stroom maar niet het koppel', 'Het toerental is onafhankelijk van de frequentie', 'Direct inschakelen trekt de nominale stroom', 'Ster-driehoek past bij zware starts'],
        ['Star-delta lowers the current but not the torque', 'Speed is independent of the frequency', 'Direct on line draws the rated current', 'Star-delta suits heavy starts'],
      ),
      2: L(
        ['Zien waar de derdemachtswet wel en niet geldt en wat een statische lift met besparing doet.', 'Het verlies in een smoorafsluiter als deel van het vermogen berekenen.'],
        ['See where the cube law does and does not hold and what a static lift does to the saving.', 'Work out the loss in a throttle valve as a share of the power.'],
        ['De derdemachtswet geldt voor elke machine', 'Een pomp met statische lift kan tot elk toerental terug', 'De afsluiter verstookt het volle vermogen', 'Een regelaar spaart bij constant koppel evenredig met het kwadraat'],
        ['The cube law holds for any machine', 'A pump with static lift can slow to any speed', 'The valve burns the full power', 'A drive saves with the square on a constant torque load'],
      ),
      3: L(
        ['Een harmonische-voorstel toetsen aan de meting op het PCC en THD uit componenten opbouwen.', 'Schade door lange motorkabels herkennen en verhelpen.'],
        ['Test a harmonics proposal against the measurement at the PCC and build THD from components.', 'Recognise and cure damage from long motor cables.'],
        ['De norm geldt op de klemmen van elke regelaar', 'Harmonischen tellen lineair op', 'Een netsmoorspoel haalt harmonischen weg', 'Lagerstromen veroorzaken wikkelschade door lange kabels'],
        ['The limit applies at the terminals of every drive', 'Harmonics add up linearly', 'A line reactor removes harmonics', 'Bearing currents cause winding damage with long cables'],
      ),
      4: L(
        ['STO niet voor een scheiding aanzien bij werk aan een motor.', 'Een regelaar dimensioneren op overbelasting bij de start.'],
        ['Not mistake STO for isolation in work on a motor.', 'Size a drive on its overload at the start.'],
        ['STO maakt de klemmen spanningsvrij', 'De noodstop scheidt de regelaar van het net', 'De nominale stroom van de motor is genoeg voor de start', 'Een rem maakt de klemmen veilig'],
        ['STO makes the terminals dead', 'The emergency stop isolates the drive from the supply', 'The rated current of the motor is enough for the start', 'A brake makes the terminals safe'],
      ),
    },
    fluid: {
      1: L(
        ['Uitrekenen vanaf welk verbruik een lagere netdruk met een lokale booster loont.', 'Maatregelen kiezen die echt compressor-elektriciteit besparen.'],
        ['Work out from what use a lower network pressure with a local booster pays.', 'Choose measures that really save compressor electricity.'],
        ['Warmteterugwinning verlaagt de compressorelektriciteit', 'Een groter vat verwijdert lekken', 'Elke bar kost 20% energie', 'Lekken tellen niet mee buiten productietijd'],
        ['Heat recovery lowers the compressor electricity', 'A larger receiver removes leaks', 'Each bar costs 20% energy', 'Leaks do not count outside production'],
      ),
      2: L(
        ['Voorspellen welke cilinder het eerst beweegt als de last de druk bepaalt.', 'De warmte van een drukbegrenzingsventiel uitrekenen en een injectieletsel goed behandelen.'],
        ['Predict which cylinder moves first when the load sets the pressure.', 'Work out the heat of a relief valve and handle an injection injury correctly.'],
        ['Gelijke cilinders delen het debiet gelijk', 'De hoogste last beweegt eerst', 'Een lagere code betekent een lagere factor van twee per getal', 'Een kleine prik zonder pijn is onschuldig'],
        ['Equal cylinders share the flow equally', 'The highest load moves first', 'A lower code means a factor of two per number', 'A small prick without pain is harmless'],
      ),
      3: L(
        ['Het specifiek vermogen met nullastbedrijf berekenen.', 'Drukdauwpunt en drukverlies als oorzaak van een storing herkennen.'],
        ['Work out specific power with unloaded running.', 'Recognise dew point and pressure drop as the cause of a fault.'],
        ['Nullast kost geen energie', 'Alles droger drogen is de veilige keuze', 'Hogere druk compenseert verlies in een filter', 'Een groter vat haalt drukverlies weg'],
        ['Unloaded running costs no energy', 'Drying everything drier is the safe choice', 'Higher pressure compensates loss in a filter', 'A larger receiver removes pressure drop'],
      ),
      4: L(
        ['Pneumatische cilinders rangschikken op luchtverbruik per jaar om de eerste kandidaat voor een elektrische actuator te vinden.', 'Het lasthoudventiel op de juiste plaats beoordelen.'],
        ['Rank pneumatic cylinders on yearly air use to find the first candidate for an electric actuator.', 'Judge the load-holding valve in the right place.'],
        ['Een elektrische actuator verdient zich nooit terug', 'Het ventiel in het blok houdt de last bij slangbreuk', 'Een tweede cilinder neemt de last over', 'Een manometer voorkomt het zakken'],
        ['An electric actuator never pays back', 'The valve in the block holds the load when a hose bursts', 'A second cylinder takes over the load', 'A gauge prevents dropping'],
      ),
    },
  },
};
