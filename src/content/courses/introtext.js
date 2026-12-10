// Text introductions of the modules (film cleanup, 10 Dec 2026). Storage ran over
// its limit, so every module intro film except Machining and Injection moulding
// became text: two short paragraphs per language. The first says what the module
// is about and why it matters, the second walks the topics in the order of the
// path (the topic titles are written exactly as the index has them; the test checks
// the order). The module screen adds the line about where to start.
//
// Shape: { '<moduleId>': { nl: [about, route], en: [about, route] } }.
// Loaded lazily by loadIntroTexts() (index.js); precached in the service worker.
export default {
  'eng.flow': {
    nl: ['Een lijn moet genoeg maken voor de klant, en elke minuut stilstand is een minuut achterstand. Deze module gaat over hoeveel een lijn kan maken en waarom dat in de praktijk minder is dan op papier.',
      'Eerst Takt en lijnbalans: het tempo dat de klant vraagt en hoe je het werk eerlijk over stations verdeelt. Dan Bottleneck en capaciteit: een lijn maakt niet meer dan zijn traagste stap. Daarna OEE en verliezen: waar de geplande tijd blijft. Tot slot Omstellen en seriegrootte: wat wisselen van product kost.'],
    en: ['A line has to make enough for the customer, and every minute of stoppage is a minute behind. This module is about how much a line can make and why that is less in practice than on paper.',
      'First Takt and line balance: the pace the customer asks for and how you divide the work over stations fairly. Then Bottleneck and capacity: a line makes no more than its slowest step. Next OEE and losses: where the planned time goes. Last Changeover and batch size: what switching products costs.'],
  },
  'eng.quality': {
    nl: ['Goed is geen gevoel maar een grens, een meting en een bewijs. Deze module geeft je de woorden waarmee engineers over goede onderdelen praten, zodat je kunt meepraten als de kwaliteitsafdeling iets meldt.',
      'Je begint met Toleranties en meten: wat is goed en hoe stel je dat vast. Dan Spreiding en procesgeschiktheid: past het proces binnen de grenzen. Daarna SPC en regelkaarten: zien dat een proces verschuift voor er afkeur komt. Tot slot Risico en beheersing: hoe je oorzaken van afkeur vindt en voorkomt.'],
    en: ['Good is not a feeling but a limit, a measurement and a proof. This module gives you the words engineers use about good parts, so you can follow along when the quality department reports something.',
      'You start with Tolerances and measuring: what counts as good and how you establish it. Then Variation and capability: does the process fit inside the limits. Next SPC and control charts: seeing a process drift before scrap appears. Last Risk and control: how you find the causes of scrap and keep them away.'],
  },
  'eng.mechanics': {
    nl: ['Een frame, een as of een bout houdt het zolang je de belasting en het materiaal begrijpt. Deze module laat zien hoe krachten werken, hoe staal wordt getest en waarom onderdelen toch breken.',
      'Eerst Krachten, momenten en spanning: wat een onderdeel te verwerken krijgt. Dan Materiaalsterkte en beproeving: trek- en hardheidsproeven en wat een certificaat zegt. Daarna Vermoeiing en breuk: waarom iets na maanden breekt onder een lage belasting. Tot slot Warmtebehandeling en materiaalkeuze: hoe je staal aanpast en een materiaal kiest.'],
    en: ['A frame, a shaft or a bolt holds as long as you understand the load and the material. This module shows how forces act, how steel is tested and why parts break anyway.',
      'First Forces, moments and stress: what a part has to carry. Then Material strength and testing: tensile and hardness tests and what a certificate says. Next Fatigue and failure: why something breaks after months under a low load. Last Heat treatment and material choice: how steel is changed and how you pick a material.'],
  },
  'eng.process': {
    nl: ['Een procesfabriek werkt met stromen, regelkringen en balansen in plaats van losse onderdelen. Deze module geeft de basis om te volgen hoe zo\'n fabriek denkt en waarom product ergens kan zoekraken.',
      'Je start met Procestypen en processchema\'s: batch of continu en hoe je een schema leest. Dan Procesgrootheden en regelen: temperatuur, druk en niveau en de kring die ze op waarde houdt. Daarna Massa- en energiebalans: wat erin gaat moet eruit komen. Tot slot Batchcapaciteit en opschalen: hoeveel een installatie kan maken en wat er bij groter maken verandert.'],
    en: ['A process plant works with flows, control loops and balances instead of separate parts. This module gives the basics to follow how such a plant thinks and why product can go missing somewhere.',
      'You start with Process types and diagrams: batch or continuous and how to read a diagram. Then Process variables and control: temperature, pressure and level and the loop that holds them. Next Mass and energy balances: what goes in has to come out. Last Batch capacity and scale-up: how much a plant can make and what changes when it gets bigger.'],
  },
  'eng.maintenance': {
    nl: ['Onderhoud bepaalt of een machine beschikbaar is als de productie haar nodig heeft. Deze module loopt van repareren na storing tot voorspellen, en laat zien hoe je kunt zien of onderhoud werkt.',
      'Eerst Onderhoudsstrategieën: wachten, plannen of voorspellen, en wanneer wat past. Dan TPM en autonoom onderhoud: wat de operator zelf doet. Daarna Werkvoorbereiding, planning en reservedelen: zorgen dat de klus en het onderdeel klaar liggen. Tot slot Onderhoud meten: de cijfers die laten zien of het onderhoud iets oplevert.'],
    en: ['Maintenance decides whether a machine is available when production needs it. This module runs from repairing after a breakdown to predicting one, and shows how you can tell whether maintenance works.',
      'First Maintenance strategies: waiting, planning or predicting, and when each fits. Then TPM and autonomous maintenance: what the operator does alone. Next Planning, scheduling and spare parts: having the job and the part ready. Last Measuring maintenance: the numbers that show whether it pays off.'],
  },
  'eng.drawings': {
    nl: ['Tekeningen en schema\'s zijn de gemeenschappelijke taal van maker en klant. Deze module leert je ze lezen en laat zien hoe een regelkring is opgebouwd, ingeregeld en gezond blijft.',
      'Eerst Een technische tekening lezen: titelblok, aanzichten en maten. Dan Toleranties en GD&T: hoe nauwkeurig een maat moet zijn en hoe dat op de tekening staat. Daarna P&ID\'s, schema\'s en het besturingssysteem: de tekeningen van installatie en elektra. Tot slot Regelkringen en PID: hoe een regeling werkt en wordt afgesteld.'],
    en: ['Drawings and schematics are the shared language of maker and customer. This module teaches you to read them and shows how a control loop is built, tuned and kept healthy.',
      'First Reading a technical drawing: title block, views and dimensions. Then Tolerances and GD&T: how exact a dimension must be and how the drawing says so. Next P&IDs, schematics and the control system: the drawings of piping and electrics. Last Control loops and PID: how a control loop works and is tuned.'],
  },
  'eng.safety': {
    nl: ['Veilig werken is geen losse regel maar een manier van organiseren, op de vloer en in het station. Deze module loopt van risico\'s inschatten tot een cultuur waarin incidenten tot leren leiden.',
      'Eerst Risico\'s en maatregelen: van de RI&E tot barrières en wijzigingen. Dan Scheiden, elektrisch werk en vergunningen: vergrendelen, rollen volgens NEN 3140 en werkvergunningen. Daarna Machineveiligheid: beveiligingen en de Machineverordening. Tot slot Incidenten en veiligheidscultuur: hoe een organisatie van ongevallen leert.'],
    en: ['Working safely is not a loose rule but a way of organising, on the floor and in the substation. This module runs from judging risks to a culture where incidents lead to learning.',
      'First Risk and controls: from the RI&E to barriers and change. Then Isolation, electrical work and permits: lockout, NEN 3140 roles and work permits. Next Machine safety: guarding and the Machinery Regulation. Last Incidents and safety culture: how an organisation learns from accidents.'],
  },
  'eng.fluids': {
    nl: ['Pompen, leidingen en warmtewisselaars zijn de utilities achter elke procesfabriek, en ze gebruiken veel energie. Deze module laat zien hoe ze werken en waar het misgaat.',
      'Je begint met Stroming en druk in leidingen: wrijving en kleppen. Dan Pompen: de pompkarakteristiek, toerenregeling en cavitatie. Daarna Warmteoverdracht en warmtewisselaars: warmte doorgeven zonder te mengen. Tot slot Stoom en utilities: stoom en koelwater en wat ze kosten.'],
    en: ['Pumps, pipes and heat exchangers are the utilities behind every process plant, and they use a lot of energy. This module shows how they work and where it goes wrong.',
      'You begin with Flow and pressure in pipes: friction and valves. Then Pumps: the pump curve, speed control and cavitation. Next Heat transfer and heat exchangers: passing on heat without mixing. Last Steam and utilities: steam and cooling water and what they cost.'],
  },
  'eng.power': {
    nl: ['Elke machine draait op stroom, perslucht of olie onder druk, en alle drie kosten energie. Deze module gaat van kW en kWh naar de motor, de aandrijving en de compressor.',
      'Eerst Elektriciteit en energie in de fabriek: vermogen, arbeidsfactor en een energiebaseline. Dan Elektromotoren: hoe een asynchrone motor draait en wordt beveiligd. Daarna Aanlopen en aandrijvingen: starters, frequentieregelaars en harmonischen. Tot slot Perslucht en hydrauliek: waar lekken en verlies zitten.'],
    en: ['Every machine runs on electricity, compressed air or oil under pressure, and all three cost energy. This module goes from kW and kWh to the motor, the drive and the compressor.',
      'First Electricity and energy in the plant: power, power factor and an energy baseline. Then Electric motors: how an induction motor runs and is protected. Next Starting and drives: starters, VFDs and harmonics. Last Compressed air and hydraulics: where leaks and losses sit.'],
  },
  'eng.improve': {
    nl: ['Fabrieken verbeteren door een grondoorzaak te vinden en niet door het symptoom weg te poetsen. Deze module is de gereedschapskist daarvoor, van vragen stellen tot een verbetering die blijft.',
      'Eerst De grondoorzaak vinden: 5 keer waarom en Ishikawa. Dan Feiten, data en experimenten: gaan kijken en bewijzen in plaats van aannemen. Daarna PDCA en de A3: een verbetering opschrijven en doorlopen, tot 8D. Tot slot Kaizen en de waardestroom: kleine stappen en het hele proces in beeld.'],
    en: ['Plants improve by finding a root cause and not by wiping away the symptom. This module is the toolbox for that, from asking questions to an improvement that sticks.',
      'First Finding the root cause: 5 whys and Ishikawa. Then Facts, data and experiments: going to see and proving instead of assuming. Next PDCA and the A3: writing an improvement down and running it, up to 8D. Last Kaizen and the value stream: small steps and the whole process in view.'],
  },
  'eng.spc': {
    nl: ['Een regelkaart of procesgeschiktheid is alleen zo goed als de meting erachter. Deze module gaat voorbij de basis en laat zien hoe je cijfers kunt vertrouwen en SPC op de vloer laat werken.',
      'Eerst Meetsystemen: meetonzekerheid en wat een meting waard is. Dan Regelkaarten: van XmR tot CUSUM. Daarna Procesgeschiktheid: een getal waarop je kunt bouwen. Tot slot SPC op de werkvloer: hoe operators en engineers er echt mee werken.'],
    en: ['A control chart or a capability figure is only as good as the measurement behind it. This module goes beyond the basics and shows how to trust numbers and make SPC work on the floor.',
      'First Measurement systems: uncertainty and what a measurement is worth. Then Control charts: from XmR to CUSUM. Next Capability: a number you can build on. Last SPC on the shop floor: how operators and engineers really use it.'],
  },
  'eng.reliability': {
    nl: ['Expertniveau: niet alle onderdelen tellen even zwaar, en je beslist met data over wat je onderhoudt, vervangt of laat falen. Deze module bouwt de strategie rond betrouwbaarheid.',
      'Eerst Falen en faalpatronen: hoe onderdelen falen en Weibull. Dan FMEA en kritikaliteit: wat telt het zwaarst. Daarna RCM en assetstrategie: de onderhoudsaanpak per asset en ISO 55001. Tot slot Betrouwbaarheidsdata en besluiten: MTBF, beschikbaarheid, reservedelen en levensduurkosten.'],
    en: ['Expert level: not every part counts the same, and you decide with data what to maintain, replace or let fail. This module builds the strategy around reliability.',
      'First Failure and its patterns: how parts fail and Weibull. Then FMEA and criticality: what counts most. Next RCM and asset strategy: the maintenance approach per asset and ISO 55001. Last Reliability data and decisions: MTBF, availability, spare parts and life-cycle cost.'],
  },
  'eng.joining': {
    nl: ['Een frame kun je lassen, bouten of lijmen, en elke verbinding bezwijkt op haar eigen manier. Deze module laat zien welke verbinding wanneer past en wat er mis kan gaan.',
      'Je start met Booglassen: MIG en TIG. Dan Puntlassen. Daarna Lasfouten en inspectie: wat je ziet en wat je moet testen. Dan Boutverbindingen, en daarna Lijmen en mechanisch verbinden. Tot slot Lassen in productie: opspanning, lasparameters en hoe je vervorming voorkomt.'],
    en: ['A frame can be welded, bolted or bonded, and every joint fails in its own way. This module shows which joint fits when and what can go wrong.',
      'You start with Arc welding: MIG and TIG. Then Spot welding. Next Weld defects and inspection: what you can see and what you must test. Then Bolted joints, and after that Bonding and mechanical joining. Last Welding in production: fixtures, weld parameters and how to prevent distortion.'],
  },
  'eng.lines': {
    nl: ['Een assemblagelijn automatiseren is meer dan robots plaatsen: het gaat om ontwerp, foutvrij maken en een businesscase die klopt. Deze module loopt van lijnopzet tot de vraag of het zich terugbetaalt.',
      'Eerst Lijnontwerp: balans en indeling. Dan Robots: wat ze goed en slecht kunnen. Daarna Foutvrij maken: poka-yoke. Dan Varianten en omstellen. Dan Besturing en data: hoe de lijn zijn signalen gebruikt. Tot slot Businesscase: wat de investering oplevert.'],
    en: ['Automating an assembly line is more than placing robots: it is design, error-proofing and a business case that holds. This module runs from line layout to whether it pays back.',
      'First Line design: balance and layout. Then Robots: what they do well and badly. Next Error-proofing: poka-yoke. Then Variants and changeover. Then Control and data: how the line uses its signals. Last Business case: what the investment returns.'],
  },
  'eng.cost': {
    nl: ['Elke keuze op de vloer heeft een prijs, en een verbetering kost eerst ook geld. Deze module laat zien wat een onderdeel echt kost en hoe je besparingen geloofwaardig maakt voor de controller.',
      'Eerst Kostprijs en uurtarieven: waar de prijs van een onderdeel uit bestaat. Dan Relevante kosten en prijzen: welke kosten bij een beslissing horen. Daarna Investeringen beoordelen: terugverdientijd en rendement. Tot slot Lean accounting en besparingen: Lean-winst die de financiële afdeling accepteert.'],
    en: ['Every choice on the floor has a price, and an improvement costs money first too. This module shows what a part really costs and how to make savings credible to the controller.',
      'First Cost price and hour rates: what the price of a part is made of. Then Relevant costs and pricing: which costs belong to a decision. Next Investment appraisal: payback and return. Last Lean accounting and savings: Lean gains the finance department accepts.'],
  },
  'eng.itbasics': {
    nl: ['Een order uit het MES komt alleen bij de machine als netwerk, server en software werken. Deze module geeft genoeg IT om met de IT-afdeling te praten over MES, ERP en het fabrieksnetwerk.',
      'Je begint met Netwerken: adressen, switches en routers. Dan Servers en cloud: waar programma\'s draaien. Daarna Databases en SQL: hoe data wordt opgeslagen en opgevraagd. Tot slot Software en API\'s: hoe systemen met elkaar praten.'],
    en: ['An order from the MES only reaches the machine if network, server and software work. This module gives enough IT to talk with the IT department about MES, ERP and the plant network.',
      'You begin with Networks: addresses, switches and routers. Then Servers and cloud: where programs run. Next Databases and SQL: how data is stored and queried. Last Software and APIs: how systems talk to each other.'],
  },
  'eng.ot': {
    nl: ['Tussen het MES en de machine ligt een keten van systemen, en op de vloer beslist OT wat er gebeurt. Deze module laat zien hoe data daar stroomt en wie wat beheert, patcht en wijzigt.',
      'Eerst ISA-95 en het Purdue-model: de lagen van fabriek tot kantoor. Dan PLC, SCADA, MES en ERP: wat elk systeem doet. Daarna OPC UA, MQTT en de historian: hoe data wordt uitgewisseld en bewaard. Tot slot IT/OT-convergentie: waar de werelden botsen.'],
    en: ['Between the MES and the machine lies a chain of systems, and on the floor OT decides what happens. This module shows how data flows there and who owns, patches and changes what.',
      'First ISA-95 and the Purdue model: the layers from plant to office. Then PLC, SCADA, MES and ERP: what each system does. Next OPC UA, MQTT and the historian: how data is exchanged and kept. Last IT/OT convergence: where the two worlds collide.'],
  },
  'eng.cyber': {
    nl: ['Een aanval op kantoor mag de lijn niet stilzetten. Deze module gaat over wat een fabriek moet regelen en hoe je erover praat, van de basis tot de wet en een incident.',
      'Eerst De basis: bedreigingen, zones en toegang. Dan OT-beveiliging met IEC 62443: de lijn in een eigen zone met een bewaakte schakel. Daarna NIS2 en de wet: wat verplicht is. Tot slot Incidentrespons: wat je doet als het misgaat.'],
    en: ['An attack on the office must not stop the line. This module is about what a plant must arrange and how to talk about it, from the basics to the law and an incident.',
      'First Basics: threats, zones and access. Then OT security with IEC 62443: the line in its own zone with one guarded link. Next NIS2 and the law: what is required. Last Incident response: what you do when it goes wrong.'],
  },
  'eng.industry40': {
    nl: ['Cijfers van een lijn zijn alleen iets waard als ze op tijd en kloppend bij de juiste mensen komen. Deze module gaat van datakwaliteit en dashboards naar het dataplatform en AI.',
      'Eerst Datakwaliteit: wat maakt data betrouwbaar. Dan Dashboards en visueel sturen: KPI\'s en Power BI. Daarna Integratie: hoe fabrieksdata in een dataplatform komen. Tot slot AI en modellen: machine learning, voorspellend onderhoud, vision en digital twins.'],
    en: ['A line\'s numbers are only worth something if they reach the right people on time and correct. This module goes from data quality and dashboards to the data platform and AI.',
      'First Data quality: what makes data reliable. Then Dashboards and visual management: KPIs and Power BI. Next Integration: how plant data reach a data platform. Last AI and models: machine learning, predictive maintenance, vision and digital twins.'],
  },
  'eng.gridbasics': {
    nl: ['Wie met stroom werkt, moet weten hoe het net in elkaar zit en waarom het vol zit. Deze module loopt van kWh tot 380 kV en laat zien wat klanten eraan kunnen doen.',
      'Eerst Vermogen, belasting en spanning: kWh, kW en de spanningsband. Dan Het net van hoog naar laag: van stopcontact tot de zee. Daarna Rollen, regels en geld: wie wat doet onder de Energiewet en hoe netbeheerders verdienen. Tot slot Netcongestie en de energietransitie: waarom het net vol zit.'],
    en: ['Anyone working with power needs to know how the grid is built and why it is full. This module runs from kWh to 380 kV and shows what customers can do about it.',
      'First Power, load and voltage: kWh, kW and the voltage band. Then The grid from high to low: from socket to the sea. Next Roles, rules and money: who does what under the Energy Act and how operators earn. Last Congestion and the energy transition: why the grid is full.'],
  },
  'eng.transformers': {
    nl: ['In de transformator verandert de spanning, door de kabel gaat de stroom naar de klant. Deze module laat zien hoe ze werken, verouderen, falen en worden ingekocht en gebouwd.',
      'Eerst De transformator en zijn station: opbouw en indeling. Dan Belasting, veroudering en conditie: warmte en olie. Daarna Kabels en kabelstoringen: MS en LS en hoe je fouten vindt. Tot slot Aansluitingen, standaarden en levering: wat een aansluiting vraagt.'],
    en: ['The transformer changes the voltage, the cable carries the power to the customer. This module shows how they work, age, fail and get bought and built.',
      'First The transformer and its station: build and layout. Then Loading, ageing and condition: heat and oil. Next Cables and cable faults: MV and LV and how you find faults. Last Connections, standards and supply: what a connection takes.'],
  },
  'eng.switchgear': {
    nl: ['Schakelapparaten en beveiliging bepalen of één fout één plek uitschakelt of de hele hal. Deze module loopt van de vermogensschakelaar tot veilig schakelen in de eigen MS-installatie.',
      'Eerst Schakelapparaten: van schakelaar tot typeplaat en kortsluitvermogen. Dan MS-installaties en stations: RMU, automatisering en SF6. Daarna Beveiliging en kortsluiting: relais, selectiviteit en kortsluitberekening. Tot slot Veilig schakelen: van de vijf regels tot de installatie van de klant.'],
    en: ['Switching devices and protection decide whether one fault shuts down one spot or the whole hall. This module runs from the circuit breaker to switching safely in the customer\'s own MV installation.',
      'First Switching devices: from breaker to nameplate and fault level. Then MV installations and stations: RMU, automation and SF6. Next Protection and short circuits: relays, selectivity and short-circuit calculation. Last Switching safely: from the five rules to the customer\'s installation.'],
  },
  'eng.gridops': {
    nl: ['Een netbedrijf bouwt aansluitingen, werkt in het veld, lost storingen op en stuurt als het net vol is. Deze module laat zien hoe dat dagelijks gaat.',
      'Eerst Van aanvraag tot aansluiting: het proces tot inbedrijfname. Dan Werk in het veld: voorbereiden en schakelen. Daarna Storingen en assetrisico: wat uitvalt en wat dat kost. Tot slot Congestiemanagement in de bedrijfsvoering: sturen als het net vol zit.'],
    en: ['A grid operator builds connections, works in the field, fixes outages and steers when the grid is full. This module shows how that goes day to day.',
      'First From request to connection: the process up to energising. Then Field work: preparing and switching. Next Outages and asset risk: what fails and what it costs. Last Congestion management in operations: steering when the grid is full.'],
  },
  'eng.gridplanning': {
    nl: ['Expertniveau: de planner kijkt naar wat er later nodig is en waar het net vol raakt, zodat de verzwaring niet te laat komt. Deze module gaat over prognoses, ontwerp en keuzes.',
      'Eerst Belasting en prognose: gelijktijdigheid, loadflow en scenario\'s. Dan Netontwerp en redundantie: N-1. Daarna Investeringsplanning: het plan en prioriteren. Tot slot Flexibiliteit en alternatieven voor verzwaren: bouwen is niet altijd het antwoord.'],
    en: ['Expert level: the planner looks at what is needed later and where the grid fills up, so the upgrade does not come too late. This module is about forecasts, design and choices.',
      'First Load and forecasting: simultaneity, load flow and scenarios. Then Network design and redundancy: N-1. Next Investment planning: the plan and prioritising. Last Flexibility and alternatives to building: building is not always the answer.'],
  },
  'pm.approach': {
    nl: ['Een project begint bij jou en de klant, nog voor er een plan is. Deze module helpt je de route te bepalen, een aanpak te kiezen die past en met de tools te werken die je tegenkomt.',
      'Eerst De route: wat eerst, wat daarna, met de stappen van een verbeterproject. Dan Een aanpak kiezen: welke methode bij het probleem past. Daarna Gereedschap kiezen: wat je zelf inzet. Tot slot Gereedschap bij grote organisaties: wat je bij de klant aantreft.'],
    en: ['A project starts with you and the client, before there is a plan. This module helps you set the route, choose an approach that fits and work with the tools you meet.',
      'First The route: what first, what next, with the steps of an improvement project. Then Choosing an approach: which method fits the problem. Next Choosing tools: what you bring yourself. Last Tools at large organisations: what you find at the client.'],
  },
  'pm.intake': {
    nl: ['Een goed project begint met een goede intake: de vraag van de klant omzetten in een probleem dat je kunt oplossen. Deze module loopt van het eerste gesprek tot het voorstel.',
      'Eerst Van vraag naar probleem: wat de klant echt bedoelt. Dan Stakeholders en vertrouwen: wie telt mee. Daarna Scope en projectopdracht: wat erbij hoort en wat niet. Tot slot Businesscase en voorstel: waarom het de moeite waard is.'],
    en: ['A project worth doing starts with a good intake: turning the client\'s question into a problem you can solve. This module runs from the first talk to the proposal.',
      'First From question to problem: what the client really means. Then Stakeholders and trust: who counts. Next Scope and charter: what is in and what is out. Last Business case and proposal: why it is worth the effort.'],
  },
  'pm.measure': {
    nl: ['Meten is de M van DMAIC: eerst zien hoe het proces nu werkt, en dan vastleggen met cijfers waarop je kunt bouwen. Zonder goede nulmeting kun je later niet laten zien dat het beter is.',
      'Eerst Het huidige proces zien: wat er echt gebeurt. Dan Nulmeting en dataplan: wat je meet, hoe en door wie. Daarna Flow en verspilling in getallen: doorlooptijd en verlies. Tot slot Data waarop je kunt bouwen: meetsysteem en betrouwbaarheid.'],
    en: ['Measure is the M of DMAIC: first see how the process works now, then capture it in numbers you can build on. Without a good baseline you cannot show later that it got better.',
      'First Seeing the current process: what really happens. Then Baseline and data plan: what you measure, how and by whom. Next Flow and waste in numbers: lead time and loss. Last Data you can trust: measurement system and reliability.'],
  },
  'pm.analyse': {
    nl: ['Analyseren is de A van DMAIC: van wat je ziet naar wat het veroorzaakt, en dat toetsen met data. Het doel is een oorzaak die je kunt bewijzen en niet een mening.',
      'Eerst Van symptoom naar oorzaak: hoe je zoekt. Dan Pareto en uitsplitsen: waar het meeste zit. Daarna Oorzaken toetsen met data: bewijzen of het klopt. Tot slot Verspilling, flow en de bottleneck: wat de stroom remt.'],
    en: ['Analyse is the A of DMAIC: from what you see to what causes it, and testing that with data. The goal is a cause you can prove, not an opinion.',
      'First From symptom to cause: how you search. Then Pareto and stratification: where most of it sits. Next Testing causes with data: proving whether it holds. Last Waste, flow and the constraint: what slows the flow.'],
  },
  'pm.plan': {
    nl: ['Een plan waar mensen in geloven maakt van een doel een route. Deze module laat zien hoe je opdeelt, plant, schat en risico\'s aanpakt, zodat het plan standhoudt als de werkelijkheid anders loopt.',
      'Eerst Opdeling en scope: wat je oplevert en wat niet. Dan Planning en kritiek pad: volgorde en afhankelijkheden. Daarna Schatten en buffers: een bandbreedte in plaats van één getal. Tot slot Risico\'s en mensen: wie wat doet en wat er mis kan.'],
    en: ['A plan people believe in turns a goal into a route. This module shows how to break down, schedule, estimate and handle risks, so the plan holds when reality bites.',
      'First Breakdown and scope: what you deliver and what you do not. Then Schedule and critical path: order and dependencies. Next Estimating and buffers: a range instead of one number. Last Risk and resources: who does what and what can go wrong.'],
  },
  'pm.formats': {
    nl: ['Het plan ligt er, nu de mensen: de juiste vorm van overleg bepaalt of een bijeenkomst iets oplevert. Deze module helpt je kiezen, voorbereiden en leiden.',
      'Eerst Welk overleg wanneer: kick-off, stand-up of werksessie. Dan Een werksessie ontwerpen en leiden: voorbereiden en sturen. Daarna Ideeën en besluiten in de groep: brainstorm en beslissen. Tot slot Werkvormen op de vloer: brown paper en de vloer op.'],
    en: ['The plan is ready, now the people: the right format decides whether a meeting produces anything. This module helps you choose, prepare and lead.',
      'First Which meeting when: kick-off, stand-up or workshop. Then Designing and leading a workshop: preparing and steering. Next Ideas and decisions in a group: brainstorming and deciding. Last Formats on the floor: brown paper and the shop floor.'],
  },
  'pm.run': {
    nl: ['Een project in beweging houden is dagelijks werk: sturen, bijsturen en eerlijk rapporteren. Deze module laat zien hoe je grip houdt als het plan en de werkelijkheid uit elkaar lopen.',
      'Eerst Sturen en rapporteren: status die klopt. Dan Scope en wijzigingen: wijzigingen beheersen. Daarna Team en overleg: het ritme van het team. Tot slot Issues en escalatie: wanneer en hoe je iets omhoog brengt.'],
    en: ['Keeping a project moving is daily work: steering, adjusting and reporting honestly. This module shows how to keep a grip when plan and reality drift apart.',
      'First Steering and reporting: status that holds. Then Scope and change control: managing changes. Next Team and meetings: the team\'s rhythm. Last Issues and escalation: when and how to raise something.'],
  },
  'pm.land': {
    nl: ['Een verbetering die niet landt, verdwijnt na een paar weken. Deze module gaat over de verandering laten beklijven en de baten echt binnenhalen.',
      'Eerst Standaardwerk en training: nieuwe werkwijze vastleggen en aanleren. Dan Adoptie en overdracht: aan de lijn geven. Daarna Borgen: Lean-routines die het houden. Tot slot Baten en reflectie: wat het opgeleverd heeft.'],
    en: ['An improvement that does not land vanishes after a few weeks. This module is about making the change stick and really realising the benefits.',
      'First Standardised work and training: capturing and teaching the new way. Then Adoption and handover: giving it to the line. Next Sustaining: Lean routines that hold it. Last Benefits and reflection: what it delivered.'],
  },
  'pm.close': {
    nl: ['Goed afronden maakt het verschil tussen een project dat stopt en een project dat telt. Deze module gaat over resultaat aantonen, losse eindjes sluiten en de klant sterker achterlaten.',
      'Eerst Resultaat aantonen: laten zien wat het opleverde. Dan Overdracht en afsluiting: alles netjes dichtdoen. Daarna Terugblik en lessen: wat je leerde. Tot slot Klantrelatie en vervolg: wat er daarna kan komen.'],
    en: ['Closing well is the difference between a project that stops and one that counts. This module is about proving results, closing loose ends and leaving the client stronger.',
      'First Proving results: showing what it delivered. Then Handover and closure: closing everything cleanly. Next Retrospective and lessons learned: what you learned. Last Client relationship and follow-up: what may come next.'],
  },
  'pm.stuck': {
    nl: ['Soms staat een project stil, en dan helpt harder werken niet. Deze module laat zien hoe je vaststelt waarom het vastzit en hoe je het weer in beweging brengt.',
      'Eerst Diagnose: waarom het vastzit, en wat er echt speelt. Dan Als je het niet weet: wat je doet zonder antwoord. Daarna Weerstand en politiek: omgaan met mensen die dwarsliggen. Tot slot Herstarten met de sponsor: opnieuw beginnen met steun.'],
    en: ['Sometimes a project stands still, and working harder does not help. This module shows how to find out why it is stuck and how to get it moving again.',
      'First Diagnosing why it\'s stuck: what is really going on. Then When you don\'t know: what you do without an answer. Next Resistance and politics: dealing with people who block. Last Restarting with the sponsor: starting again with backing.'],
  },
  'pm.lead': {
    nl: ['Een projectleider heeft zelden macht over de mensen die het werk doen. Deze module gaat over invloed, gesprekken en jezelf leiden.',
      'Eerst Invloed zonder macht: mensen meekrijgen. Dan Feedback en moeilijke gesprekken: duidelijk blijven. Daarna Luisteren en coachen: met Toyota Kata. Tot slot Teams en jezelf leiden: een team richting geven en zelf in balans blijven.'],
    en: ['A project lead seldom has power over the people who do the work. This module is about influence, conversations and leading yourself.',
      'First Influence without authority: bringing people along. Then Feedback and difficult conversations: staying clear. Next Listening and coaching: with Toyota Kata. Last Leading teams and yourself: giving a team direction and staying balanced.'],
  },
  'pm.perform': {
    nl: ['Wat je meet stuurt gedrag, ten goede en ten kwade. Deze module gaat over cijfers kiezen die sturen en een routine bouwen die erop reageert.',
      'Eerst Indicatoren die sturen: wat je meet en waarom. Dan Doelen en targets: wat redelijk is. Daarna Het prestatiegesprek en gedrag: hoe cijfers mensen raken. Tot slot Ritme en systeem: een vaste routine die ze gebruikt.'],
    en: ['What you measure steers behaviour, for better and for worse. This module is about choosing numbers that steer and building a routine that responds to them.',
      'First Indicators that steer: what you measure and why. Then Goals and targets: what is reasonable. Next The performance conversation and behaviour: how numbers affect people. Last Rhythm and system: a routine that uses them.'],
  },
  'pm.negotiate': {
    nl: ['Onderhandelen begint al voor je aan tafel zit en gaat over meer dan prijs. Deze module laat zien hoe je voorbereidt, biedt, ruilt en voet bij stuk houdt.',
      'Eerst Voorbereiden: belangen en alternatieven. Dan Aan tafel: bieden en ruilen. Daarna Scope, tarief en klanten: de afspraak met een klant. Tot slot Voet bij stuk houden: ook tegenover senioren.'],
    en: ['Negotiating starts before you sit at the table and is about more than price. This module shows how to prepare, offer, trade and hold your ground.',
      'First Preparing: interests and alternatives. Then At the table: offers and trades. Next Scope, fees and clients: the deal with a client. Last Holding your ground: also with seniors.'],
  },
  'pm.outside': {
    nl: ['Soms is de inhoud te technisch om zelf te beoordelen. Deze module laat zien wat je rol dan is, welke vragen een plan toetsen en hoe je op bewijs stuurt.',
      'Eerst Instelling: wat van je verwacht wordt. Dan Vragen stellen: de vragen die een plan toetsen. Daarna Werken met experts: begrijpen zonder het zelf te zijn. Tot slot Sturen en besluiten: kiezen op bewijs.'],
    en: ['Sometimes the content is too technical to judge yourself. This module shows what your role is then, which questions test a plan and how to steer on evidence.',
      'First Mindset: what is expected of you. Then Asking questions: the questions that test a plan. Next Working with experts: understanding without being one. Last Steering and deciding: choosing on evidence.'],
  },
  'pm.portfolio': {
    nl: ['Vier projecten en twee engineers: je kunt niet alles tegelijk. Deze module gaat over meerdere projecten als één sturen en baten die echt binnenkomen.',
      'Eerst Programma\'s: projecten bundelen. Dan Prioriteren en capaciteit: harde keuzes en wat wachten kost. Daarna Governance en sturen: gates die beslissen. Tot slot Baten: ze volgen tot ze er zijn.'],
    en: ['Four projects and two engineers: you cannot do everything at once. This module is about running several projects as one and benefits that really arrive.',
      'First Programmes: bundling projects. Then Prioritising and capacity: hard choices and the cost of waiting. Next Governance and steering: gates that decide. Last Benefits: following them until they arrive.'],
  },
  'pm.consult': {
    nl: ['Adviseren is een vak met eigen regels: voorstel, relatie en grenzen. Deze module volgt één opdracht van de offerte tot het vervolg.',
      'Eerst Offerte en prijs: wat je belooft en rekent. Dan De relatie als vertrouwde adviseur: vertrouwen opbouwen. Daarna Ethiek en onafhankelijkheid: waar je nee zegt. Tot slot Klant en praktijk laten groeien: werk dat blijft komen.'],
    en: ['Advising is a craft with its own rules: proposal, relationship and limits. This module follows one assignment from the quote to the follow-up.',
      'First Proposal and price: what you promise and charge. Then The trusted-advisor relationship: building trust. Next Ethics and independence: where you say no. Last Growing the client and the practice: work that keeps coming.'],
  },
  'pm.agile': {
    nl: ['Agile is een manier van denken en pas daarna een set regels. Deze module laat zien hoe Scrum bedoeld is, hoe je eerlijk schat en hoe flow met Kanban werkt, met de link naar Lean.',
      'Eerst Agile denken: de gedachte erachter. Dan Scrum: rollen, events en artefacten. Daarna Backlog en schatten: werk ordenen en eerlijk inschatten. Tot slot Kanban en flow: werk zichtbaar maken en laten stromen.'],
    en: ['Agile is a way of thinking first and a set of rules second. This module shows how Scrum is meant, how to estimate honestly and how flow works with Kanban, with the link to Lean.',
      'First The agile mindset: the thinking behind it. Then Scrum: roles, events and artefacts. Next Backlog and estimating: ordering work and sizing it honestly. Last Kanban and flow: making work visible and keeping it moving.'],
  },
  'pm.scaled': {
    nl: ['Veel teams op één product vragen om afstemming. Deze module laat zien hoe SAFe dat doet, wat er voor hardware verandert en welke andere wegen en kritiek er zijn.',
      'Eerst SAFe-basis: de trein en PI Planning. Dan Portfolio en Lean budgets: geld volgt waarde. Daarna Hardware en software samen: stage-gate plus agile. Tot slot Andere wegen, en kritiek: LeSS, Nexus en de Spotify-mythe.'],
    en: ['Many teams on one product need alignment. This module shows how SAFe does it, what changes for hardware and which other ways and criticisms exist.',
      'First SAFe basics: the train and PI Planning. Then Portfolio and Lean budgets: money follows value. Next Hardware and software together: stage-gate plus agile. Last Other ways, and criticism: LeSS, Nexus and the Spotify myth.'],
  },
  'pm.devops': {
    nl: ['Elke versie moet veilig naar de vloer. Deze module gaat over de pipeline, de cijfers die laten zien hoe goed je levert, en wat er gebeurt als het misgaat.',
      'Eerst CI/CD-pipeline en testautomatisering: van code naar productie. Dan DORA-metingen: eerlijk gebruikt. Daarna Release- en omgevingsbeheer: veilig uitrollen en terugdraaien. Tot slot IT-servicemanagement en incidenten: ITIL in gewone taal.'],
    en: ['Every version has to reach the floor safely. This module is about the pipeline, the numbers that show how well you deliver, and what happens when it goes wrong.',
      'First CI/CD pipeline and test automation: from code to production. Then DORA metrics: used honestly. Next Release and environment management: rolling out safely and back. Last IT service management and incidents: ITIL in plain terms.'],
  },
  'pm.itproject': {
    nl: ['Een MES kiezen en invoeren is een IT-project met een fabriek als klant. Deze module volgt het van wensen tot echt gebruik.',
      'Eerst Requirements en scope: MoSCoW en een MVP. Dan Leverancier, SaaS en contract kiezen: wat je tekent. Daarna ERP/MES invoeren: van migratie tot hypercare, rond de go-live. Tot slot Testen en adoptie: van UAT tot gebruik.'],
    en: ['Choosing and introducing an MES is an IT project with a factory as the client. This module follows it from wishes to real use.',
      'First Requirements and scope: MoSCoW and an MVP. Then Choosing a vendor, SaaS and contracts: what you sign. Next ERP/MES implementation: from migration to hypercare, around the go-live. Last Testing and adoption: from UAT to use.'],
  },
  'speak.voice': {
    nl: ['Hoe je iets zegt bepaalt mee of mensen je volgen en geloven. Je stem kun je trainen als een instrument: in deze module neem je jezelf op, kijkt en luistert terug en probeert het opnieuw. Je opnames blijven op je telefoon.',
      'Het eerste onderwerp is Tempo en de pauze: rustiger praten, pauzes op de goede plek en stilte durven laten vallen. Toonhoogte en melodie, adem en warming-up, en volume en articulatie volgen later in deze module.'],
    en: ['How you say something helps decide whether people follow and believe you. You can train your voice like an instrument: in this module you record yourself, look and listen back and try again. Your recordings stay on your phone.',
      'The first topic is Pace and the pause: speaking more calmly, pausing in the right place and daring to let a silence fall. Pitch and melody, breath and warming up, and volume and articulation follow later in this module.'],
  },
};
