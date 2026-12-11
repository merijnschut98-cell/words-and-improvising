// eng.power (EN): Motors, drives and fluid power: electricity and energy in the plant, electric motors, starting and drives, compressed air and hydraulics; 4 topics × 4 levels.
export default {
  lessons: [
    // Topic: Electricity and energy in the plant
    {
      id: 'eng.power.basics',
      gist: 'Power (kW) and energy (kWh = kW × time) are not the same; efficiencies in a chain multiply.',
      title: 'Power, energy and three-phase',
      pre: [
        {
          q: 'A motor draws 15 kW of electrical power, steadily, for 8 hours. How much energy has it used?',
          options: ['15 kWh', '1.9 kWh', '120 kW', '120 kWh'],
          answer: '120 kWh',
          why: 'Energy = power × time = 15 kW × 8 h = 120 kWh.',
        },
      ],
      parts: [
        {
          id: 'kwh',
          title: 'Power and energy',
          teach: [
            'Power is the rate of using energy, in watts (W) or kilowatts (kW, 1,000 W). Energy is power × time, in kWh (kilowatt-hours). A motor drawing 15 kW for 8 hours uses 120 kWh.\n\nThe energy bill charges kWh; the grid connection and peak charges are about kW. Mixing the two up is the most common error in energy discussions.',
          ],
          pictures: [{ id: 'eng.power.basics.kwh', alt: 'Table with power in kW and energy in kWh: what each measures and what you are charged for.' }],
          ask: ['r0'],
        },
        {
          id: 'chain',
          title: 'Efficiency in a chain',
          teach: [
            'Efficiency is useful output divided by input. A motor at 93% turns 93% of its electrical input into shaft power; the rest becomes heat. Losses multiply along a chain: motor 93%, gearbox 95%, pump 70% gives 0.93 × 0.95 × 0.70 = 62% from the plug to the water.\n\nSo the weakest link dominates: a badly chosen pump wastes more than a premium motor can ever save.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling-water pump must deliver 11 kW of hydraulic power (the power that actually goes into the water) whenever it runs, 6,000 hours a year. The pump is 70% efficient and the motor 92%.\n\nTogether that is 0.70 × 0.92, about 64%, so the pump takes 17.1 kW of electricity: 102,600 kWh a year, about €15,400 at €0.15 per kWh, likely more than the pump cost to buy.\n\nA pump at 80% instead of 70% takes about 15 kW: roughly 13,000 kWh and €2,000 a year less. Efficiency is a running cost, not a spec-sheet detail.',
          },
          pictures: [{ id: 'eng.power.basics.chain', alt: 'A chain of motor, gearbox and pump with their efficiencies, and the efficiency of the whole chain from the plug to the water.' }],
          ask: ['r2'],
        },
        {
          id: 'phases',
          title: 'Three-phase power',
          teach: [
            'Industry runs on three-phase alternating current: three wires, each with a voltage that swings back and forth 50 times a second (50 Hz), each a third of a cycle behind the other. In Europe that is 400 V between two phases and 230 V between a phase and neutral, the return wire.\n\nThe electrical power of a three-phase load is √3 × voltage × current × power factor (explained next). A motor drawing 30 A at 400 V with a power factor of 0.85 takes about 17.7 kW.',
          ],
          ask: ['r1'],
        },
        {
          id: 'factor',
          title: 'The power factor',
          teach: [
            'The power factor (cos φ) says how much of the current does useful work; the rest only flows back and forth to build the motor’s magnetic field. A fully loaded motor reaches about 0.8 to 0.9; a lightly loaded one drops well below that, with lower efficiency too.\n\nLow power factor means more current for the same work, so thicker cables and bigger transformers. Some grid contracts charge extra for it, and capacitors that supply that field current locally are the usual fix; level 3 of this topic goes deeper.',
          ],
          ask: ['r4'],
        },
        {
          id: 'plate',
          title: 'The nameplate',
          teach: [
            'A motor nameplate, the metal plate on the housing, gives the rated power, which is the mechanical output at the shaft, not the electrical input, plus voltage, current, speed, power factor and efficiency class.\n\nIn practice many motors run well below their rating, often at half or less. A clamp meter around one cable gives the real current in seconds. When someone quotes “kW”, ask: shaft output or electrical input, rated or measured?',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s a fifteen kW motor, but it’s only drawing nine. That’s nine kW, not fifteen, and it’s running at a lousy power factor.”',
      recall: [
        {
          q: 'A machine draws 22 kW of electrical power whenever it runs. It runs 4,000 hours a year at that load. How much energy does it use per year, in kWh?',
          number: 88000,
          tolerance: 100,
          unit: 'kWh/year',
          hint: 'Energy is power multiplied by time: multiply the kW by the running hours.',
          why: '22 kW × 4,000 h = 88,000 kWh a year.',
        },
        {
          q: 'A three-phase motor draws 50 A at 400 V. You want to know how many kW it takes. What else do you need, besides the voltage and the current?',
          options: ['The speed and the number of poles of the motor', 'The efficiency of the motor and the grid frequency', 'The power factor and the factor √3 for three phases', 'The rated power on the nameplate and the ambient temperature'],
          answer: 'The power factor and the factor √3 for three phases',
          why: 'The power of a three-phase load is √3 × voltage × current × power factor. Without the power factor you do not know how much of the current does useful work.',
        },
        {
          q: 'A drive chain has a motor at 96%, a gearbox at 94% and a pump at 65% efficiency. How does the efficiency of the whole chain compare with that of the pump?',
          options: ['It is about equal, because the pump is the weakest link and sets the chain', 'It is higher, because the motor and the gearbox partly make up for the pump’s loss', 'It is lower, because the losses of the three parts multiply', 'It sits in the middle of the three, about the average'],
          answer: 'It is lower, because the losses of the three parts multiply',
          why: 'Efficiencies in a chain multiply, so the whole always lies below the weakest link: here about 59% against 65% for the pump.',
        },
        {
          q: 'A motor nameplate says 30 kW. What does that number mean?',
          options: ['The electrical input it draws at all times', 'The rated mechanical output at the shaft', 'The peak power at start-up', 'Its yearly energy use in kWh'],
          answer: 'The rated mechanical output at the shaft',
          why: 'Motor ratings are shaft output; the electrical input is higher by the losses.',
        },
        {
          q: 'Which statements about the power factor are right? Choose all that apply.',
          kind: 'all',
          options: ['A higher power factor means the motor itself loses less energy', 'It says how much of the current does useful work', 'A lightly loaded motor usually has a lower power factor than a fully loaded one', 'A low power factor lowers the speed of the motor', 'A low power factor means more current for the same useful work'],
          answers: ['It says how much of the current does useful work', 'A lightly loaded motor usually has a lower power factor than a fully loaded one', 'A low power factor means more current for the same useful work'],
          why: 'The power factor is about the current, not about efficiency or speed. A low factor means more current, so thicker cables and bigger transformers.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['kW', 'How fast you use energy'],
            ['kWh', 'How much energy you use in total'],
            ['Efficiency', 'Useful output divided by input'],
            ['Nameplate', 'Shows the rated shaft power of the motor'],
          ],
          why: 'Power and energy are not the same; efficiency and the nameplate tell how much of the input ends up as shaft power.',
        },
      ],
      situation: {
        scene: 'You’re at a plant. In an energy meeting someone says: “Our three compressors are 75 kW each, so that’s 225 kW times 8,760 hours: almost 2 million kWh a year.”',
        ask: 'What do you ask?',
        model: 'Is 75 kW the nameplate rating at the shaft, or measured electrical input? Do all three run all year, and at full load? Compressors load and unload; the real energy depends on the hours at each load. Can we put a meter on the compressor room for two weeks? That gives real kWh, and it shows the base load at weekends.',
        rubric: [
          'Separates nameplate kW from measured electrical input',
          'Questions the hours and the load assumption',
          'Proposes measuring kWh over a period',
        ],
      },
      sayIt: 'Explain to a controller in 60 seconds the difference between kW and kWh, and why both matter on the bill.',
      terms: [
        { term: 'kW', def: 'Kilowatt, 1,000 W: power, the rate of using energy.' },
        { term: 'kWh', def: 'Kilowatt-hour: energy, power × time; what the energy bill charges.' },
        { term: 'Efficiency', def: 'Useful output divided by input; losses along a chain multiply.' },
        { term: 'Three-phase', def: 'The industrial supply: three alternating voltages, in Europe 400 V between phases at 50 Hz.' },
        { term: 'Power factor', def: 'Cos φ: the share of the current that does useful work; low on lightly loaded motors.' },
        { term: 'Nameplate', def: 'The plate on a motor with its rated shaft power, voltage, current, speed, power factor and IE class.' },
      ],
    },
    {
      id: 'eng.power.energy',
      gist: 'Start with the load profile (base load, peaks) and kWh per product; reduce demand first and buy new equipment only after that.',
      title: 'Energy in the plant: base load, peaks and kWh per product',
      pre: [
        {
          q: 'A plant measures 900 kW during production and 350 kW on a Sunday with no production at all. What does the 350 kW mainly show?',
          options: ['A fault in the main electricity meter', 'The power of the office lighting alone', 'Losses in the grid operator’s cables', 'Base load: partly needed, partly waste'],
          answer: 'Base load: partly needed, partly waste',
          why: 'Some base load is needed (cooling, IT, safety); the rest is often compressors, fans and machines left on.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'The load profile',
          teach: [
            'Start with the load profile: electricity use per 15 minutes over a few weeks, from the connection’s meter or the plant’s own meters. Three things stand out: the base load, the power drawn when nothing is produced; the peaks; and how use moves with output.\n\nThe base load is often surprisingly high, and part of it is avoidable: compressors feeding leaks, extraction fans, heaters and idling machines.',
          ],
          ask: ['r0'],
        },
        {
          id: 'peak',
          title: 'Peak power and kWh',
          teach: [
            'Energy (kWh) and peak power (kW) are paid differently. In the Netherlands, larger connections pay the grid operator, the company that runs the local cables, for the contracted transport capacity: the maximum kW agreed for the connection. They also pay for the monthly peak, the highest quarter-hour of each month.\n\nOne careless quarter-hour, every big machine starting at once on Monday morning, can set that charge for the whole month.',
          ],
          ask: ['r4'],
        },
        {
          id: 'congestion',
          title: 'Grid congestion',
          teach: [
            'Grid congestion means the local grid is full: the operator cannot transport more power at busy times. In many Dutch regions extra kW may simply not be available for years.\n\nStaggered start-ups, a battery, or switching big loads in turn can keep a plant within its contracted capacity. Grid operators now also offer some customers flexible contracts: capacity only at certain hours, at a lower tariff.',
          ],
          ask: ['r2'],
        },
        {
          id: 'intensity',
          title: 'kWh per product',
          teach: [
            'Measure energy intensity: energy per product, in kWh per tonne, per part or per m³. It turns energy from overhead into a process number that teams can steer.\n\nCompare shifts, products and lines; the spread between the best and worst runs usually shows the first savings. A sharp question: “Why did the night shift use 20% more per tonne?”',
          ],
          ask: ['r1'],
        },
        {
          id: 'order',
          title: 'The order of attack',
          teach: [
            'The usual order: switch off what isn’t needed (idling, weekends), fix leaks and losses (compressed air, steam), turn down what runs too high (pressure, temperature, speed), recover heat, and only then buy new equipment.\n\nElectrifying heat with heat pumps, which lift low-temperature heat to a useful temperature, or electric boilers is the big transition topic, and experts argue about the pace: it cuts CO₂ but adds kW the grid may not have. Shrinking the demand first makes the new unit, and the connection it needs, smaller.',
          ],
          example: {
            kind: 'worked',
            text: 'A plant draws 1,200 kW in production, two shifts five days a week: 80 hours. The other 88 hours of the week it still draws 400 kW with nothing produced. That is about 96,000 kWh in production hours against 35,200 kWh with no production: 27% of all energy is used while nothing is made.\n\nA walk-round at night finds compressors, extraction and two ovens on standby. If half of that 400 kW can be switched off, that saves about 880,000 kWh a year over 50 weeks, roughly €132,000 at €0.15 per kWh, before any investment.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Before we talk about a heat pump, look at Sunday. Four hundred kW and nobody in the building.”',
      recall: [
        {
          q: 'A plant still runs on a sizeable base load at the weekend, when nothing is made. Where do you find the quickest clue to where it comes from?',
          options: ['In the contracted transport capacity of the connection', 'In the monthly peak of last month’s highest quarter-hour', 'On a walk-round outside production hours, to see what is still on', 'In last month’s kWh per tonne'],
          answer: 'On a walk-round outside production hours, to see what is still on',
          why: 'Base load is often avoidable: compressors feeding leaks, extraction and machines on standby. A walk-round outside production hours shows it within an hour.',
        },
        {
          q: 'A line uses 45,000 kWh in one week and produces 300 tonnes of product that week. What is its energy use per tonne, in kWh per tonne?',
          number: 150,
          tolerance: 1,
          unit: 'kWh/t',
          hint: 'Divide the week’s energy by the week’s tonnes.',
          why: '45,000 / 300 = 150 kWh per tonne.',
        },
        {
          q: 'A Dutch plant in a congested grid area wants to install a large electric boiler. What is the first question?',
          options: ['Which boiler brand has the best efficiency rating', 'Whether the kW fit the contracted capacity', 'How many kWh it will use in a year', 'Which supplier can deliver it fastest'],
          answer: 'Whether the kW fit the contracted capacity',
          why: 'With congestion, the limit is kW capacity on the connection, not the energy price; if it doesn’t fit, ask whether it can run when the grid has room.',
        },
        {
          q: 'What is the usual order of attack on plant energy?',
          options: ['Buy new, efficient equipment first of all', 'Switch off and fix losses, then invest', 'Start with solar panels on the roof', 'Measure once a year and compare years'],
          answer: 'Switch off and fix losses, then invest',
          why: 'Switch off, fix losses, turn down and recover heat first: the cheap measures shrink the load, so any later investment can be smaller.',
        },
        {
          q: 'Which statements about peak power and kWh are right? Choose all that apply.',
          kind: 'all',
          options: ['The peak charge is about the highest quarter-hour of the month, not about the yearly average', 'Solar panels on the roof lower the contracted transport capacity by themselves', 'One careless quarter-hour with many machines at once can set the charge for the whole month', 'The grid operator bills kWh, and the power in kW plays no part in it', 'The contracted transport capacity adjusts itself to the month’s use'],
          answers: ['The peak charge is about the highest quarter-hour of the month, not about the yearly average', 'One careless quarter-hour with many machines at once can set the charge for the whole month'],
          why: 'Energy in kWh and peak power in kW are paid separately. The highest quarter-hour sets the peak charge, and staggered start-ups bring that peak down.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of an energy investigation in order.',
          kind: 'order',
          items: ['Collect the load profile of a few weeks', 'Name the base load and the peaks', 'Do a night walk-round and switch off what is not needed', 'Only then check whether an investment is still needed'],
          why: 'First measure and understand, then the cheap measures, and only then invest in new equipment.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. They want to replace their gas boiler with a 2 MW heat pump to cut CO₂. The grid operator says no extra transport capacity is available until 2030.',
        ask: 'What do you ask?',
        model: 'What is our current contracted capacity and how close is our real peak to it: is there room if we shave peaks or shift loads? How much heat do we really need after fixing losses and recovering heat from the chillers (cooling machines) and compressors? Could a smaller heat pump plus heat storage run when the grid has room, with the gas boiler as backup? And has the grid operator offered a flexible or time-bound contract?',
        rubric: [
          'Asks for contracted capacity versus the real peak profile',
          'Reduces the heat demand first: losses and heat recovery',
          'Explores flexible options: smaller unit, storage, flexible grid contract',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a load profile is the first step in any energy project.',
      terms: [
        { term: 'Load profile', def: 'Power use over time, usually per 15 minutes, showing base load and peaks.' },
        { term: 'Base load', def: 'Power drawn when nothing is produced.' },
        { term: 'Contracted transport capacity', def: 'The maximum kW the grid operator has agreed to transport for a connection.' },
        { term: 'Monthly peak', def: 'The highest quarter-hour of power in a month; larger Dutch connections pay for it.' },
        { term: 'Grid congestion', def: 'The local grid is full: no extra transport capacity at busy times, sometimes for years.' },
        { term: 'Energy intensity', def: 'Energy per unit of product, such as kWh per tonne.' },
      ],
    },
    {
      id: 'eng.power.reactive',
      gist: 'Cables and transformers carry kVA, not kW; a low power factor costs capacity, and a capacitor bank near VFDs must be detuned.',
      title: 'Power factor and reactive power',
      pre: [
        {
          q: 'A motor circuit runs at a power factor of 0.8. Compared with the same useful power at a power factor of 1.0, how much current flows in its cables?',
          options: ['The same current', '20% less current', '25% more current', '80% more current'],
          answer: '25% more current',
          why: 'Current scales with 1 / power factor: 1 / 0.8 = 1.25, so 25% more current for the same useful power.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Three kinds of power',
          teach: [
            'Three kinds of power sit behind one meter. Active power, in kW, does the work. Reactive power, in kvar (kilovolt-ampere reactive), only flows back and forth to build the magnetic fields of motors and transformers. Apparent power, in kVA, is what cables and transformers must carry.\n\nThey form a right-angled triangle: kVA² = kW² + kvar². The power factor is kW / kVA. At 0.8, 100 kW needs 125 kVA, of which 75 kvar is reactive.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'causes',
          title: 'Where a low factor comes from',
          teach: [
            'Low power factor comes from lightly loaded induction motors, transformers running almost empty, welding sets and older lighting. A standard VFD draws little reactive current at 50 Hz, but its pulsed current lowers the total power factor through harmonics, distorted waves (the next level of the drives topic).\n\nWhat you see: a plant where the kVA on the main meter is well above the kW, and a transformer that runs warm while the kW look modest.',
          ],
          ask: ['r4'],
        },
        {
          id: 'code',
          title: 'Grid code and capacity',
          teach: [
            'In the Netherlands the grid code (since 21 February 2026 the Electricity System Code 2026, a translated name, article 2.19) expects a connection to keep its power factor between 0.85 inductive and 1.0, unless the connection agreement says otherwise. Outside that band, grid operators bill the extra reactive energy per kvarh: Stedin’s 2025 tariff sheet, for example, listed €0.017 per kvarh.\n\nCheck your own operator’s sheet. Often the bigger cost is hidden: kVA eats transformer and cable capacity, and in a congested area that headroom is scarce.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bank',
          title: 'The capacitor bank',
          teach: [
            'The usual fix is a capacitor bank: capacitors that supply the reactive current locally, so the grid does not have to. An automatic bank switches steps in and out as the load changes; a fixed capacitor at one large motor is the simple option.\n\nSize it from the tangent of the angle (tan φ): kvar needed = kW × (tan φ now − tan φ target). Don’t overcompensate: a capacitive power factor falls outside that band, raises the voltage and can be billed too.',
          ],
          ask: ['r2'],
        },
        {
          id: 'detune',
          title: 'Capacitors and drives',
          teach: [
            'Capacitors and drives clash. The capacitors and the transformer form a resonant circuit, and if its frequency sits near the 5th harmonic (250 Hz) of many drives, currents build up: fuses blow and capacitors bulge.\n\nA detuned capacitor bank has a reactor, a coil, in series with each step, tuning it below 250 Hz, often to about 189 Hz. A sharp question before anyone buys: which harmonics are on our supply, and is the bank detuned?',
          ],
          example: {
            kind: 'faded',
            text: 'A plastics plant draws 600 kW on average at a power factor of 0.78; its 1,000 kVA transformer runs warm and a new line is planned. The grid operator bills reactive energy. The target is 0.95. The transformer now carries about 769 kVA; at 0.95 that would be about 632 kVA, so about 138 kVA of headroom for the new line. That takes a bank of about 280 kvar. Half the load is VFDs.',
            ask: 'What kind of bank do you specify, and what do you do first?',
            reveal: 'A detuned bank of about 300 kvar in automatic steps: with half the load on drives a plain bank is too risky, because it can resonate with the harmonics.\n\nFirst comes a week of power-quality measurements, to see which harmonics are on the supply. The gain is not only the saving on reactive charges but mainly the 138 kVA of transformer headroom for the new line.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What electricians say: “Don’t just bolt a cap bank on. With all those drives it’ll resonate on the fifth. Detuned, and measure first.”',
      recall: [
        {
          q: 'A 1,000 kVA transformer runs warm while the meter shows 640 kW. What explains it best?',
          options: ['It carries kVA, and at a low power factor that is much more than the kW', 'The kW meter lags, so the real kW are higher than it shows', 'Reactive power is turned into useful kW in the windings', 'A transformer gets warm by itself once it is loaded above 60%'],
          answer: 'It carries kVA, and at a low power factor that is much more than the kW',
          why: 'Cables and transformers carry apparent power in kVA. At a low power factor that is much higher than the kW on the meter, and that heats the transformer.',
        },
        {
          q: 'A plant pays only a small reactive energy charge. Why can its low power factor still matter in a congested grid area?',
          options: ['It uses up kVA capacity in transformer and cables', 'It raises the energy supplier’s price for each kWh', 'It makes every induction motor turn more slowly', 'It stops the meter from recording the monthly peak'],
          answer: 'It uses up kVA capacity in transformer and cables',
          why: 'Cables and transformers carry kVA, not kW; reactive current takes headroom the grid may not be able to add.',
        },
        {
          q: 'A plant wants to improve its power factor from 0.75 to 0.95. What does the required capacitor power mainly depend on?',
          options: ['On the speed of the motors and their number of poles', 'On the number of motors and the age of the transformer', 'On the grid voltage and the length of the cables', 'On the active power in kW and the difference between tan φ now and at the target'],
          answer: 'On the active power in kW and the difference between tan φ now and at the target',
          why: 'The kvar needed = kW × (tan φ now − tan φ target): the active power and the required change in angle size the bank.',
        },
        {
          q: 'A plant with many VFDs has a capacitor bank whose fuses keep blowing. What is the most likely cause?',
          options: ['The bank is too small for the plant’s load', 'The grid frequency drifts during the day', 'The motors are overloaded on the night shift', 'Resonance with drive harmonics: no detuning'],
          answer: 'Resonance with drive harmonics: no detuning',
          why: 'Capacitors and the transformer resonate near the 5th or 7th harmonic; a detuned bank moves that resonance below them.',
        },
        {
          q: 'Which of these loads cause a low power factor? Choose all that apply.',
          kind: 'all',
          options: ['A thicker cable to the main distribution board', 'Lightly loaded induction motors', 'Transformers running almost empty', 'A high efficiency of the motors', 'Welding sets', 'Older lighting'],
          answers: ['Lightly loaded induction motors', 'Transformers running almost empty', 'Welding sets', 'Older lighting'],
          why: 'Anything whose magnetic field takes much current for little useful work pulls the power factor down: light motors, empty transformers, welding sets and older lighting.',
        },
      ],
      practice: [
        {
          q: 'Match each unit with what it stands for.',
          kind: 'match',
          pairs: [
            ['kW', 'Active power: does the work'],
            ['kvar', 'Reactive power: only builds magnetic fields'],
            ['kVA', 'Apparent power: what cables and transformers carry'],
          ],
          why: 'The three form a triangle: kVA² = kW² + kvar². The power factor is kW / kVA.',
        },
      ],
      situation: {
        scene: 'At a food plant the purchasing manager shows you an energy bill with a “reactive energy” line of €1,400 a month. A supplier has offered a 400 kvar capacitor bank, and he wants to sign this week.',
        ask: 'What do you ask before he signs?',
        model: 'What does the meter data say: kW, kvar and power factor per quarter-hour, not one monthly figure? Which loads cause it, and how many drives are on site? With drives, the bank must be detuned, and a week of power quality measurements tells us the size and the harmonics. Is 400 kvar sized to reach about 0.95 without going capacitive? And does it free transformer capacity we need anyway?',
        rubric: [
          'Asks for interval data on kW, kvar and power factor rather than one bill',
          'Raises harmonics from drives and the need for a detuned bank',
          'Checks the sizing against a target power factor and the transformer headroom',
        ],
      },
      sayIt: 'Explain to a plant controller in 60 seconds what reactive power is, why the grid operator bills it, and what a capacitor bank does.',
      terms: [
        { term: 'Active power', def: 'The part of the power that does work, in kW.' },
        { term: 'Reactive power', def: 'Power that flows back and forth to build magnetic fields, in kvar; it does no work but loads the cables.' },
        { term: 'Apparent power', def: 'What cables and transformers carry, in kVA: kVA² = kW² + kvar².' },
        { term: 'Capacitor bank', def: 'Capacitors that supply reactive current locally, often in automatic steps, to raise the power factor.' },
        { term: 'Detuned capacitor bank', def: 'A capacitor bank with a reactor in series with each step, tuned below the 5th harmonic so it cannot resonate with drives.' },
      ],
    },
    {
      id: 'eng.power.baseline',
      gist: 'The saving is what the baseline (fixed part plus production) predicts minus actual use; kWh per ton misleads when there is a base load.',
      title: 'Energy baselines and proving savings',
      pre: [
        {
          q: 'After a compressor project, a plant’s energy use fell 10% this year. Its output fell 12% in the same year. What can you say about the project’s saving?',
          options: ['Nothing yet: correct for the lower output', 'The project saved 10% of the plant’s energy', 'The project saved 22% of the plant’s energy', 'The project raised energy use by about 2%'],
          answer: 'Nothing yet: correct for the lower output',
          why: 'Energy moves with output; without a baseline that corrects for volume, the 10% says nothing about the project.',
        },
      ],
      parts: [
        {
          id: 'iso',
          title: 'ISO 50001',
          teach: [
            'ISO 50001 is the standard for an energy management system: the same plan-do-check-act loop as ISO 9001, applied to energy. It starts with an energy review that finds the significant energy uses, the few users that dominate, such as compressors, ovens and chillers (cooling machines).\n\nFor each it sets indicators, a baseline, targets and action plans. The certificate on the wall says the loop exists; it does not prove that energy went down.',
          ],
          ask: ['r4'],
        },
        {
          id: 'model',
          title: 'A model, not kWh per tonne',
          teach: [
            'The kWh per tonne from the energy lesson misleads when a plant has a base load. In a slow month the base load is spread over fewer tonnes, so kWh per tonne rises although nobody worked worse.\n\nAn EnPI (energy performance indicator) built as a model does better: energy = fixed part + slope × output (the straight line from Pumps, flow and heat), fitted by regression on, say, 12 months. ISO 50006 gives guidance. Add outdoor temperature as degree days where heating or cooling matters.',
          ],
          ask: ['r1'],
        },
        {
          id: 'baseline',
          title: 'The energy baseline',
          teach: [
            'The energy baseline is that model for a reference period. For each later month it predicts the energy the plant would have used under that month’s conditions. The saving is the predicted energy minus the actual: avoided energy.\n\nIt only works if the model fits. Practitioners check how well it explains the reference data, and many want an R² (the share of the variation the model explains) of roughly 0.75 or more before trusting it.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mv',
          title: 'Measurement and verification',
          teach: [
            'Measurement and verification (M&V) is the method for proving a saving. The IPMVP protocol gives four options: A measures the key parameter and estimates the rest; B measures everything at the project, with its own submeter; C uses the whole-site meter; D uses a calibrated simulation.\n\nOption C only works when the saving stands out from the meter’s normal noise, often quoted as above about 10% of site use. When the plant changes, add a line, the baseline gets a documented adjustment.',
          ],
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Traps in claimed savings',
          teach: [
            'Expert traps: two projects claiming the same kWh, a saving taken from the supplier’s brochure instead of a meter, and savings eaten by more use later.\n\nThe Dutch energy-saving obligation, explained in Pumps, flow and heat, asks for the same rigour: measures that pay back within five years, reported every four years. A move to seven years from 2027 has been proposed, so check RVO (the Netherlands Enterprise Agency). A sharp question: “Against which baseline, corrected for what, measured by which meter?”',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy fitted a heat recovery system. Its baseline, fitted on the year before, predicts about 276,000 kWh for a month of 1,400 tonnes. The plant used 255,000 kWh: a saving of 21,000 kWh, about 7.6%. Energy per tonne was about 184 kWh in the reference year and is now about 182 kWh, less than 1% better.',
            ask: 'What does this say about the project, and which figure do you use to prove it?',
            reveal: 'The baseline shows a real saving of about 7.6%. Energy per tonne hides most of it, because the base load is spread over fewer tonnes.\n\nSo use the saving according to the baseline, predicted minus actual, and show that the model explains the reference data well.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What energy managers say: “kWh per tonne went up, so the board thinks we failed. Run it against the baseline and we saved eight percent.”',
      recall: [
        {
          q: 'A plant wants to determine the energy saving of a month using a baseline. What does the baseline predict for that month?',
          options: ['A fixed part plus a slope times that month’s output', 'The use of the same month a year earlier', 'The average use per tonne of the reference year times the output', 'The kWh of the month before, corrected for outdoor temperature'],
          answer: 'A fixed part plus a slope times that month’s output',
          why: 'The model has a fixed part (the base load) and a part that grows with output. The saving is that predicted use minus the actual use.',
        },
        {
          q: 'In a month with low output, kWh per tonne rose, though no one ran the line worse. What is the most likely reason?',
          options: ['The meter reads high when output is low', 'The grid tariff rises when output falls', 'Base load is spread over fewer tonnes', 'Operators waste more energy on slow days'],
          answer: 'Base load is spread over fewer tonnes',
          why: 'The fixed part of the energy stays while the tonnes drop, so the ratio rises by itself.',
        },
        {
          q: 'A single compressor upgrade gets its own submeter, which logs all its energy before and after. Which IPMVP option is that?',
          options: ['Option A: measure one key parameter, estimate the rest', 'Option B: measure everything at the project', 'Option C: use the whole-site main meter', 'Option D: calibrate a simulation model'],
          answer: 'Option B: measure everything at the project',
          why: 'Option B isolates the project and measures all its parameters; A estimates some, C uses the site meter, D a model.',
        },
        {
          q: 'A supplier promises 12% energy savings from a new control system in his brochure. What is the best response?',
          options: ['Put the 12% in the action plan of the energy review', 'Ask against which baseline, corrected for what and with which meter it was shown', 'Ask for a higher percentage, because a brochure is usually cautious', 'Install the system and derive the saving from the next year’s energy bill'],
          answer: 'Ask against which baseline, corrected for what and with which meter it was shown',
          why: 'A saving from a brochure is not a measurement. Only when baseline, correction and meter are known can you trust it or measure it yourself.',
        },
        {
          q: 'Which of these belong in an energy management system under ISO 50001? Choose all that apply.',
          kind: 'all',
          options: ['An energy review that finds the significant energy uses', 'A guarantee that energy use falls once the certificate is on the wall', 'For the big users indicators, a baseline and targets', 'Action plans and a plan-do-check-act loop'],
          answers: ['An energy review that finds the significant energy uses', 'For the big users indicators, a baseline and targets', 'Action plans and a plan-do-check-act loop'],
          why: 'ISO 50001 sets up the loop: review, measure, set targets and act. The certificate does not prove that energy use went down.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of proving a saving in order.',
          kind: 'order',
          items: ['Fit a baseline on a reference period', 'Let the baseline predict the use for the new month', 'Measure the actual use with the chosen meter', 'Work out the saving as predicted minus actual'],
          why: 'The baseline predicts what would have been used without the project; the difference with the measurement is the avoided energy.',
        },
      ],
      situation: {
        scene: 'At a packaging plant the energy team reports a 15% saving from a lighting and compressor programme. Output rose 5% and the winter was mild. The plant manager wants to use the number in the yearly report.',
        ask: 'What do you ask before the number goes into the report?',
        model: 'How was the 15% worked out: from the site meter, or from the projects’ design figures? Is there a baseline that corrects for output and for degree days, and how well does it fit the reference year? A mild winter lowers heating use whatever we did. Are any savings counted twice between lighting and compressors? Let’s state the saving against the baseline, with its method, so it survives an audit.',
        rubric: [
          'Asks whether the saving is measured or taken from design figures',
          'Corrects for output and weather with a baseline that fits',
          'Checks double counting and asks for the method to be stated',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why kWh per tonne can mislead and how an energy baseline proves a saving.',
      terms: [
        { term: 'ISO 50001', def: 'The standard for an energy management system: energy review, indicators, baseline, targets and a plan-do-check-act loop.' },
        { term: 'Significant energy use', def: 'One of the few users that account for most of a site’s energy, such as compressors or ovens.' },
        { term: 'EnPI', def: 'Energy performance indicator: a ratio or model that tracks energy performance, ideally corrected for output and weather.' },
        { term: 'Energy baseline', def: 'A model of energy use in a reference period, used to predict what the plant would have used later; the gap is the saving.' },
        { term: 'Measurement and verification', def: 'The method for proving an energy saving with measurements; IPMVP gives four options A to D. Short: M&V.' },
      ],
    },
    // Topic: Electric motors
    {
      id: 'eng.power.motors',
      gist: 'An induction motor runs slightly slower than synchronous speed, 120 × frequency / poles; the difference is called slip, usually 1 to 5%.',
      film: 'eng.power.motors',
      title: 'Induction motors',
      pre: [
        {
          q: 'A 4-pole motor runs on the 50 Hz grid. Its nameplate says 1,460 rpm, not 1,500. Why?',
          options: ['Slip: the rotor lags the rotating field', 'The motor is faulty and needs a check', 'The grid frequency is slightly too low', 'The nameplate was rounded the wrong way'],
          answer: 'Slip: the rotor lags the rotating field',
          why: 'An induction motor needs slip to induce current in its rotor and make torque.',
        },
      ],
      parts: [
        {
          id: 'field',
          title: 'Rotating field and synchronous speed',
          teach: [
            'The three-phase induction motor (also called asynchronous or squirrel-cage motor) drives most pumps, fans, conveyors and compressors: robust, cheap, little maintenance. The stator, the fixed outer part with copper windings, makes a rotating magnetic field.\n\nThe rotor, the turning part inside on the shaft, is dragged along by that field. Its speed is set by the grid frequency and the number of poles: the magnetic poles the windings form, 2, 4, 6 or more.',
            'Synchronous speed, the speed of the rotating field, = 120 × frequency / number of poles. At 50 Hz: 2 poles give 3,000 rpm, 4 poles 1,500, 8 poles 750.',
          ],
          ask: ['r0'],
        },
        {
          id: 'slip',
          title: 'Slip',
          teach: [
            'The rotor always runs a little slower than the synchronous speed: that difference is the slip, typically 1 to 5%. Without slip the field would not cut through the rotor, and no current and no torque would be made. A 4-pole motor turns at about 1,450 to 1,480 rpm; more load means a little more slip.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'torque',
          title: 'Torque and power',
          teach: [
            'Torque and power are linked by speed: power (kW) = torque (Nm) × speed (rpm) / 9,550. A 15 kW motor at 1,460 rpm delivers about 98 Nm. A gearbox lowers the speed and raises the torque by the same ratio, minus its losses.\n\nA motor that runs clearly slower than its nameplate speed is carrying more than its rated load.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ie',
          title: 'Efficiency classes',
          teach: [
            'Efficiency classes run from IE1 to IE5 (IEC 60034-30-1); the IE class is on the nameplate. EU Regulation 2019/1781 requires at least IE3 for most new motors from 0.75 to 1,000 kW (since July 2021), and IE4 for most 75 to 200 kW motors (since July 2023).\n\nA higher class pays most on motors that run many hours: 1% of 75 kW over 6,000 hours is 4,500 kWh a year. The next level shows when.',
          ],
          example: {
            kind: 'worked',
            text: 'A fan motor: 4 poles, 50 Hz, 30 kW, nameplate 1,470 rpm. That gives a slip of 2% and a rated torque of about 195 Nm.\n\nIt is an old IE1 motor at about 90% efficiency, running 6,000 hours a year at 25 kW shaft output and taking about 27.8 kW for it. A new IE3 motor at about 93.6% takes about 26.7 kW.\n\nThe saving is about 1.1 kW: about 6,400 kWh and €960 a year at €0.15. Worth doing when the old motor fails; rarely worth replacing a healthy one for that alone.',
          },
          ask: ['r4'],
        },
        {
          id: 'wear',
          title: 'How motors fail',
          teach: [
            'Most motor failures are bearings and winding insulation. The insulation class gives the highest temperature the winding insulation is made for: class F, the most common, is 155 °C. Heat kills insulation: as a rule of thumb, every 10 °C above its rating roughly halves winding life.\n\nYou hear bearing trouble as a rumble or whine and feel heat on the housing. Experts argue whether rewinding a burnt-out motor pays, or a new IE3 is cheaper over its life. Ask about temperature, vibration and starts per hour.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “That’s a four-pole, so 1,500 synchronous, 1,470 on the plate. If it’s turning 1,420 it’s probably overloaded.”',
      recall: [
        {
          q: 'An induction motor has 6 poles and runs on a 50 Hz supply. What is its synchronous speed, in rpm?',
          number: 1000,
          tolerance: 1,
          unit: 'rpm',
          hint: 'Synchronous speed is 120 × frequency, divided by the number of poles.',
          why: '120 × 50 / 6 = 1,000 rpm.',
        },
        {
          q: 'A motor runs a little slower under a heavier load. What happens to its slip?',
          options: ['It falls, because the rotor gets closer to the field', 'It stays the same, because it depends on the number of poles', 'It rises, because more torque needs more current in the rotor', 'It becomes zero, because the motor then runs in step with the field'],
          answer: 'It rises, because more torque needs more current in the rotor',
          why: 'More load needs more torque. That takes more current in the rotor, which only comes with a bigger difference between rotor and field: more slip.',
        },
        {
          q: 'A 10 : 1 gearbox sits behind a motor that delivers 11 kW at its shaft. What happens at the output shaft of the gearbox?',
          options: ['The speed falls to about a tenth and the torque rises about ten times', 'The speed falls to a tenth and the torque stays the same', 'Both the speed and the torque fall to about a tenth', 'The speed falls to a tenth and the power rises about ten times'],
          answer: 'The speed falls to about a tenth and the torque rises about ten times',
          why: 'Power is torque times speed. At the same power, minus the losses of the gearbox, a ten times lower speed gives about ten times the torque.',
        },
        {
          q: 'A motor runs 10 °C hotter than its insulation rating allows, continuously. Using the common rule of thumb, what happens to the life of its winding insulation?',
          options: ['No effect', 'It roughly halves', 'It roughly doubles', 'It drops by about 10%'],
          answer: 'It roughly halves',
          why: 'Insulation ageing roughly doubles with every 10 °C rise in temperature.',
        },
        {
          q: 'Which statements about efficiency classes are right? Choose all that apply.',
          kind: 'all',
          options: ['IE1 is the most efficient class and IE5 the least efficient', 'The IE class is on the nameplate of the motor', 'The IE class sets the speed of the motor', 'A higher class pays most on motors that run many hours', 'Since 2021 most new motors in the EU may still be IE1'],
          answers: ['The IE class is on the nameplate of the motor', 'A higher class pays most on motors that run many hours'],
          why: 'The class is on the nameplate; the higher the number, the more efficient. The EU requires at least IE3 for most new motors, and a higher class pays at many running hours.',
        },
      ],
      practice: [
        {
          q: 'Match each part or term with what it is.',
          kind: 'match',
          pairs: [
            ['Stator', 'The fixed outer part with the windings'],
            ['Rotor', 'The turning part on the shaft'],
            ['Synchronous speed', 'The speed of the rotating field'],
            ['Slip', 'The speed difference between rotor and field'],
          ],
          why: 'The field from the stator drags the rotor along; the rotor always lags a little, and that difference is the slip.',
        },
      ],
      situation: {
        scene: 'You’re at a distribution centre. After a line speed-up, conveyor motors burn out every few months. Maintenance buys the same motors again.',
        ask: 'What do you ask?',
        model: 'What load do the motors carry now compared with their rating: current measured against the nameplate? Did the speed-up change the gearbox ratio or the load per motor? How hot do they run, and do they start and stop much more often now? Each start heats a motor a lot. Same motor, more load and more starts gives the same failure, faster.',
        rubric: [
          'Asks for measured current or load against the nameplate',
          'Links the speed-up to load, gearing and starts per hour',
          'Raises motor temperature as the failure driver',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how an induction motor’s speed is set and why it slips.',
      terms: [
        { term: 'Induction motor', def: 'The standard three-phase motor; its rotor is dragged along by a rotating magnetic field.' },
        { term: 'Rotor', def: 'The turning part of a motor, on the shaft, inside the fixed stator.' },
        { term: 'Synchronous speed', def: '120 × frequency / number of poles; 1,500 rpm for 4 poles at 50 Hz.' },
        { term: 'Slip', def: 'How much slower the rotor turns than the field, typically 1 to 5%.' },
        { term: 'IE class', def: 'Motor efficiency class from IE1 to IE5; IE3 is the EU minimum for most new motors.' },
        { term: 'Insulation class', def: 'The highest temperature the winding insulation is made for; class F is 155 °C.' },
      ],
    },
    {
      id: 'eng.power.sizing',
      gist: 'Measure motor load; below about 40% a smaller motor is a candidate at replacement, and a higher IE class pays off at many hours.',
      title: 'Motor load, sizing and when a better motor pays',
      pre: [
        {
          q: 'A 55 kW motor is measured delivering 22 kW at its shaft. At what share of its rating, its load, is it running?',
          options: ['22%', '55%', '33%', '40%'],
          answer: '40%',
          why: 'Load = actual shaft output / rated output = 22 / 55 = 40%.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'Measuring the motor load',
          teach: [
            'Motor load is the actual shaft output divided by the rated output on the nameplate. A power analyser that measures kW is best. A clamp meter, the tong-shaped meter you close around one cable, gives a quick current, but current does not fall in step with load: even unloaded a motor draws its magnetising current.\n\nThe slip gives a rough check: measured slip divided by the nameplate slip is roughly the load.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oversize',
          title: 'Oversizing',
          teach: [
            'Oversizing is common. The designer adds a margin, the machine builder rounds up to the next frame, and purchasing buys the size on the shelf. Many motors run at half load or less.\n\nEfficiency stays almost flat from about 50% to 100% load and drops below about 40%; the power factor falls faster. A motor below about 40% load is a candidate for a smaller one when it is replaced, not a reason to rip out a working motor.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ie',
          title: 'A higher IE class',
          teach: [
            'The EU rules from the induction motor lesson set the floor: IE3 for most motors, IE4 for most 75 to 200 kW. Going one class higher than the rule pays where hours are high.\n\nThe IEC 60034-30-1 tables show the gain shrinking with size: for a 37 kW 4-pole motor, IE2 is 92.7%, IE3 93.9% and IE4 95.2%. A point or two sounds small, but on a motor running 7,000 hours a year it is thousands of kWh.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Payback time',
          teach: [
            'Payback time is the extra investment divided by the yearly cash saving. The kW saved = shaft power × (1 / old efficiency − 1 / new efficiency).\n\nAt failure only the price difference between the classes counts, which makes the better motor easy to justify. One catch: a premium motor slips less and so turns slightly faster. On a fan or centrifugal pump that extra speed raises the power drawn, which can eat the saving unless the speed is trimmed.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling-water pump motor: 37 kW, 4-pole, measured at 30 kW shaft load, 7,000 hours a year. It is an old IE2 motor at 92.7% and it has just failed.\n\nElectrical input: IE2 about 32.4 kW, IE3 about 31.9 kW and IE4 about 31.5 kW. IE4 against IE3 saves about 0.44 kW: over 3,000 kWh and roughly €460 a year at €0.15.\n\nIf the IE4 motor costs €900 more than the IE3, that is paid back in about 2 years. At a failure that is an easy choice; for a healthy motor the whole price would count.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'system',
          title: 'Look at the system',
          teach: [
            'Experts warn that the motor is often the smallest part of the loss. The machine it drives, the throttle valve and the transmission matter more: worn V-belts slip, and toothed belts or a direct coupling lose less.\n\nThe usual failure is a motor-by-motor exercise that ignores the system. A sharp question: “What does this motor drive, how many hours does it run, and at what load?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “It’s a fifty-five on a twenty-two kilowatt job. Next time it fails we put a thirty-seven in, IE4.”',
      recall: [
        {
          q: 'Which motor is the strongest candidate for a smaller motor at its next replacement?',
          options: ['A 30 kW motor measured at 9 kW', 'A 30 kW motor measured at 24 kW', 'A 30 kW motor measured at 30 kW', 'A 30 kW motor that runs 500 h a year'],
          answer: 'A 30 kW motor measured at 9 kW',
          why: 'At 30% load it is far oversized; efficiency and power factor are poor below about 40% load.',
        },
        {
          q: 'An IE4 motor saves a little over one kW on paper against an IE3 motor. What does the yearly saving then still mainly depend on?',
          options: ['On the speed on the nameplate and the grid frequency', 'On the number of running hours and the load the motor runs at', 'On the length of the cable to the motor', 'On the voltage the motor is connected to'],
          answer: 'On the number of running hours and the load the motor runs at',
          why: 'The saved kW times the running hours gives the kWh. A motor that runs little, or at a low load, does not earn back the extra price of a higher class.',
        },
        {
          q: 'A new premium motor on a fan saved less than the efficiency gain promised. What is the most likely reason?',
          options: ['Its higher IE class lowers the power factor', 'It needs a bigger cable and a bigger fuse', 'It turns faster, so the fan draws more', 'It runs on a lower supply voltage than before'],
          answer: 'It turns faster, so the fan draws more',
          why: 'Fan power rises with the cube of speed, so a few rpm more can cancel part of the efficiency gain.',
        },
        {
          q: 'A department wants to replace a working motor by an IE4 motor, while the pump behind it throttles the flow with a valve. What is the sharpest question?',
          options: ['Which brand of IE4 motor has the lowest purchase price in this size', 'How many years the old motor will last without extra maintenance', 'Whether the motor needs a higher insulation class at that load', 'What the motor drives, how many hours it runs and what the system throttles away'],
          answer: 'What the motor drives, how many hours it runs and what the system throttles away',
          why: 'The motor is often the smallest part of the loss: the machine, the throttle valve and the transmission weigh more than a few points of efficiency.',
        },
        {
          q: 'Match each measurement with what it tells you about the motor load.',
          kind: 'match',
          pairs: [
            ['Power analyser', 'Measures the real power in kW, the best option'],
            ['Clamp meter', 'Gives the current quickly, which does not fall in step with the load'],
            ['Measured slip divided by nameplate slip', 'A rough estimate of the load'],
            ['Nameplate', 'Gives the rated shaft power, not a measurement'],
          ],
          why: 'Only a power analyser measures the real load; current and slip give a rough idea and the nameplate is no measurement.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'Payback time is the extra investment divided by the yearly cash ___.',
          accept: [
            'saving',
          ],
          choices: [
            'saving',
            'life',
            'load',
            'voltage',
          ],
          why: 'Payback time says how many years the saving needs to earn back the extra price.',
        },
      ],
      situation: {
        scene: 'At a beverage plant the energy coordinator proposes replacing all 140 motors above 4 kW with IE4 motors in one project, “to save 5% on motor energy”.',
        ask: 'What do you ask?',
        model: 'Which of these motors run many hours, and at what measured load? A motor on a pump that runs 7,000 hours is a different case from one on a mixer that runs 500. Healthy motors rarely pay back on efficiency alone, so could we set a rule: replace with IE4, and a smaller size where the load is low, when each motor fails? And where are the bigger losses: throttling valves, belts, pumps far from their best point?',
        rubric: [
          'Asks for hours and measured load per motor before deciding',
          'Proposes a replace-at-failure rule, including downsizing',
          'Looks at system losses beyond the motor itself',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds how to tell whether a motor is oversized and when a higher IE class pays.',
      terms: [
        { term: 'Motor load', def: 'The actual shaft output divided by the rated output on the nameplate.' },
        { term: 'Clamp meter', def: 'A tong-shaped meter closed around one cable that shows its current without disconnecting it.' },
        { term: 'Oversizing', def: 'Fitting a motor much larger than the load needs, through stacked safety margins; it runs at low load.' },
        { term: 'Payback time', def: 'Investment divided by yearly cash saving.' },
      ],
    },
    {
      id: 'eng.power.protect',
      gist: 'Motor failures sit mostly in bearings and windings; an overload relay trips on sustained overcurrent; a small voltage unbalance gives a much larger current unbalance.',
      title: 'Motor protection and why motors fail',
      pre: [
        {
          q: 'The overload relay of a motor is set to 30 A, but its nameplate rated current is 22 A. What is the risk?',
          options: ['The motor will trip on every start', 'The relay contacts will burn out soon', 'It can overheat, and the relay won’t trip', 'The motor will run more slowly than rated'],
          answer: 'It can overheat, and the relay won’t trip',
          why: 'The relay is set to the nameplate current; set 36% higher, it lets a damaging overload run on.',
        },
      ],
      parts: [
        {
          id: 'failures',
          title: 'What motors fail on',
          teach: [
            'Surveys by IEEE and EPRI put bearings behind roughly 40% of motor failures and stator windings behind roughly 30 to 35%; rotors and the rest share the remainder.\n\nThe causes behind those numbers: heat, dirt and water, misalignment, bad lubrication, poor supply voltage and too many starts. Bearings are watched with vibration analysis, thermography and ultrasound, explained in Maintenance; how insulation ages is in Reliability and asset strategy. This lesson covers the electrical side.',
          ],
          ask: ['r4'],
        },
        {
          id: 'relay',
          title: 'The overload relay',
          teach: [
            'The overload relay protects the motor against too much current for too long. It is set to the rated current on the nameplate. Its trip class says how fast it acts: class 10 trips within 10 seconds at 7.2 times the set current (IEC 60947-4-1). Heavy starts, a big fan or a crusher, need class 20 or 30.\n\nA motor protective circuit breaker combines overload and short-circuit protection in one device. Resetting a trip again and again without finding the cause only hides the problem.',
          ],
          ask: ['r1'],
        },
        {
          id: 'unbalance',
          title: 'Voltage unbalance',
          teach: [
            'Voltage unbalance is a difference between the three phase voltages. A small voltage unbalance causes a much larger current unbalance, often quoted as 6 to 10 times, and extra heating of roughly 2 × (unbalance in %)² percent, a NEMA rule of thumb: 3% unbalance, about 18% more heating.\n\nAbove 1% NEMA advises derating. Losing one phase is worse: the motor may keep running on two and overheat. Electronic relays and thermistors, temperature sensors in the winding, catch what a simple relay misses.',
          ],
          ask: ['r0'],
        },
        {
          id: 'megger',
          title: 'Testing insulation resistance',
          teach: [
            'The insulation resistance test measures the resistance from the winding to the motor frame with a DC test voltage, typically 500 V for motors under 1 kV (IEEE 43). The meter is often just called a megger. IEEE 43 recommends at least 5 MΩ for most modern low-voltage windings.\n\nThe polarization index, the 10-minute reading divided by the 1-minute reading, should be 2 or more for modern insulation. A falling trend matters more than one value; a damp motor after months in store reads low.',
          ],
          example: {
            kind: 'faded',
            text: 'A 45 kW conveyor motor trips about twice a week. The overload relay is set to 80 A; the nameplate says 81 A. Measured at full load: phase voltages 400, 396 and 389 V, a voltage unbalance of about 1.5%; phase currents 78, 84 and 71 A, a current unbalance of about 8.6%. Insulation resistance 1,000 MΩ, polarization index 2.6.',
            ask: 'Where do you look for the cause of the trips, and what is fine?',
            reveal: 'The current unbalance is almost six times the voltage unbalance. The 84 A phase runs 5% above the 80 A setting hour after hour, and unbalance heats the winding more than the currents suggest; many electronic relays also trip on current unbalance itself. That explains the trips.\n\nThe relay setting and insulation are fine; look for a loose terminal or a weak contact on the low phase, then upstream at the supply.',
          },
          ask: ['r2'],
        },
        {
          id: 'starts',
          title: 'Starts and trips',
          teach: [
            'Starts heat a motor: during a direct start it draws 6 to 8 times rated current, so each start counts like minutes of full load. The maker gives a maximum number of starts per hour.\n\nOn a VFD at low speed with full torque, the motor’s own fan, on the shaft, cools far less; level 4 of the drives topic shows the fix. A sharp question after any trip: what tripped, how often, and was the cause found before the reset?',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What electricians say: “Megger’s fine, relay’s set right. One phase is six volts down and the current’s all over the place. Check the terminals.”',
      recall: [
        {
          q: 'A motor draws clearly different currents in its three phases, while the relay is set to the nameplate current. What is the first step?',
          options: ['Choose a motor one frame size larger so it runs cooler', 'Set the overload relay one trip class higher', 'Grease the bearings and then restart the motor', 'Measure the three phase voltages: a small unbalance there gives much more current unbalance'],
          answer: 'Measure the three phase voltages: a small unbalance there gives much more current unbalance',
          why: 'A small voltage unbalance gives a much larger current unbalance and extra heating. First check whether the unbalance is in the supply before touching the relay.',
        },
        {
          q: 'An overload relay is set to trip class 10. What does that say about how it trips on a heavy overcurrent?',
          options: ['It trips at 10% above the set current', 'It allows up to ten starts per hour', 'It trips after ten minutes at rated current', 'It trips within 10 s at 7.2 × set current'],
          answer: 'It trips within 10 s at 7.2 × set current',
          why: 'The trip class is the maximum trip time in seconds at 7.2 times the set current (IEC 60947-4-1).',
        },
        {
          q: 'A motor that stood for months in a damp store is about to be installed. What should be done first?',
          options: ['Test its insulation resistance with a megger', 'Run it at full load for an hour to dry it out', 'Set its overload relay about 20% higher', 'Grease the bearings and start it straight away'],
          answer: 'Test its insulation resistance with a megger',
          why: 'Moisture lowers insulation resistance; a low reading means drying the winding before it is energised.',
        },
        {
          q: 'A motor trips after its third start within an hour. The maker gives a maximum number of starts per hour. What do you do?',
          options: ['Set the overload relay higher so that it no longer trips', 'Bring the number of starts per hour down: each start counts like minutes of full load', 'Raise the insulation resistance with a higher test voltage', 'Protect the motor one class higher and leave the trip'],
          answer: 'Bring the number of starts per hour down: each start counts like minutes of full load',
          why: 'Starts heat a motor: on a direct start it draws 6 to 8 times rated current. A higher relay setting only hides the problem.',
        },
        {
          q: 'A motor maintainer looks for the cause of recurring motor failures in the plant. Which causes are common? Choose all that apply.',
          kind: 'all',
          options: ['A grid frequency that is too low at the motor', 'Poor lubrication of the bearings', 'A supply cable that is too thick to the motor', 'A poor supply voltage', 'Too many starts per hour'],
          answers: ['Poor lubrication of the bearings', 'A poor supply voltage', 'Too many starts per hour'],
          why: 'Failures sit mostly in bearings and windings. The causes are heat, dirt and water, misalignment, poor lubrication, a poor supply and too many starts.',
        },
      ],
      practice: [
        {
          q: 'Put the steps after a motor trip in order.',
          kind: 'order',
          items: ['Establish what tripped and how often', 'Measure the voltages, currents and insulation', 'Find and remove the cause', 'Only then reset the relay'],
          why: 'Resetting a trip again and again without finding the cause only hides the problem.',
        },
      ],
      situation: {
        scene: 'At a paper plant a 132 kW pump motor has tripped four times this month. Each time the night shift resets the overload and restarts. The maintenance manager now wants to set the relay 15% higher “to stop the nuisance trips”.',
        ask: 'What do you ask?',
        model: 'What exactly tripped each time, overload or something else, and at what current? Raising the setting removes the protection, not the cause. Can we log the three phase currents and voltages for a week to check unbalance and load? Has the pump’s duty changed, so the motor now really works harder? And when was the insulation last tested? Until we know, the trip is doing its job.',
        rubric: [
          'Resists raising the setting and asks what tripped and at what current',
          'Proposes logging phase currents and voltages for unbalance and load',
          'Checks process changes and the insulation condition',
        ],
      },
      sayIt: 'Explain to a production supervisor in 60 seconds why you don’t keep resetting a motor trip, and what you check instead.',
      terms: [
        { term: 'Overload relay', def: 'A device, set to the nameplate rated current, that trips the motor on too much current for too long.' },
        { term: 'Trip class', def: 'The longest time an overload relay takes to trip at 7.2 times its set current: class 10 is 10 seconds.' },
        { term: 'Voltage unbalance', def: 'The largest deviation of a phase voltage from the average of the three, as a percentage of that average.' },
        { term: 'Insulation resistance test', def: 'A DC test of the resistance between a winding and the frame, typically at 500 V for low-voltage motors.' },
        { term: 'Polarization index', def: 'The 10-minute insulation reading divided by the 1-minute reading; 2 or more for modern insulation.' },
      ],
    },
    {
      id: 'eng.power.motorpolicy',
      gist: 'For a motor that runs a lot, energy dominates life-cycle cost; decide repair or replace in advance, based on a motor inventory.',
      title: 'A motor repair-or-replace policy',
      pre: [
        {
          q: 'A motor runs most of the year for 15 years. Which cost is usually the biggest over its life?',
          options: ['The electricity it uses', 'Its purchase price', 'Repairs and rewinds', 'Installation and cabling'],
          answer: 'The electricity it uses',
          why: 'For a motor that runs most hours, energy is often quoted at 90% or more of its life-cycle cost.',
        },
      ],
      parts: [
        {
          id: 'lcc',
          title: 'Life-cycle cost',
          teach: [
            'Life-cycle cost is all costs of an asset over its life (Reliability and asset strategy shows how to discount them). For a motor that runs most of the year, energy dominates: often quoted at 90% or more.\n\nA 75 kW motor at full load, 95% efficient, 6,000 hours a year draws about 474,000 kWh, roughly €71,000 a year at €0.15. The motor itself costs a few thousand euros.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inventory',
          title: 'The motor inventory',
          teach: [
            'A motor inventory is the list of the plant’s motors, say all above 7.5 kW: power, IE class, hours, measured load, criticality, age and repair history. Sort it by kWh per year and the few motors that matter stand out.\n\nWithout it, every failure is decided in a hurry on a Friday night, and the answer is whatever is on the shelf or quickest to repair.',
          ],
          ask: ['r1'],
        },
        {
          id: 'policy',
          title: 'Repair or replace',
          teach: [
            'A repair-or-replace policy decides in advance. A typical one: small motors are always replaced, with IE3 or IE4; larger ones are rewound when the repair costs well under the price of a new motor, a threshold often set around half, and the energy loss is small; otherwise replace, with IE4 where hours are high.\n\nThe policy also names who decides, and which motors get an energy check before the choice.',
          ],
          example: {
            kind: 'faded',
            text: 'A 90 kW fan motor has burnt out. It runs 7,000 hours a year at 75 kW shaft load. A rewind costs €4,500 and the shop expects 94.2% efficiency afterwards: the motor then takes about 79.6 kW. A new IE4 motor costs €9,000 and is 96.1% efficient, the IE4 minimum for its size: it takes about 78.0 kW. That is a difference of about 11,000 kWh and roughly €1,650 a year at €0.15 per kWh.',
            ask: 'Is the payback time of the extra €4,500 acceptable, and what do you do with the old motor?',
            reveal: 'The extra €4,500 pays back in about 2.7 years, on a motor that will run 15 years or more. So replace, and keep the old motor as a rewound spare if it is critical.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'rewind',
          title: 'Rewinding',
          teach: [
            'Rewinding means replacing the burnt winding of a motor with new copper. Done to good practice, following IEC 60034-23 and the EASA/AEMT findings, it keeps the efficiency close to the original. Poor practice, such as burning out the old winding at an uncontrolled high temperature, can damage the steel core and cost a point of efficiency or more.\n\nSo pick a rewind shop that tests the core and reports the losses before and after.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'Standardising and spares',
          teach: [
            'Standardise sizes and mountings so one spare covers several motors, and hold spares for the critical ones; how many is a stocking question for Reliability and asset strategy. Large motors can take weeks or months to arrive.\n\nExperts warn that purchasing often buys on price alone, and that a good policy dies without an owner. A sharp question: “When a 90 kW motor burns out tonight, who decides rewind or replace, and on what rule?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Rewind’s half the price, but it’s a ninety running all year. The IE4 pays the difference back in under three years. Replace it, and write the rule down so we don’t argue next time.”',
      recall: [
        {
          q: 'All four motors have just failed. Which one deserves an IE4 replacement first?',
          options: ['A 4 kW motor running 1,000 hours a year', 'A 110 kW motor running 6,500 hours a year', 'A 90 kW standby motor that runs 200 hours a year', 'A 15 kW motor running 2,000 hours a year'],
          answer: 'A 110 kW motor running 6,500 hours a year',
          why: 'Savings scale with kWh: high power and many hours. The standby motor is big but barely runs.',
        },
        {
          q: 'A plant decides every motor failure only at the moment it happens. Why is an inventory with a policy in advance better?',
          options: ['Because a burnt-out motor has to be rewound in most cases', 'Because the supplier gives a discount on a new motor at a failure', 'Because a rewound motor has a higher efficiency than a new one', 'Because a failure on a Friday night is otherwise decided in a hurry, and then what is on the shelf wins'],
          answer: 'Because a failure on a Friday night is otherwise decided in a hurry, and then what is on the shelf wins',
          why: 'Without an inventory and policy every failure is decided in a hurry: the answer is what is on the shelf or quickest to repair, not what is cheapest over the life.',
        },
        {
          q: 'A rewind shop offers a cheap repair: it strips the old winding by burning it out at a high, uncontrolled temperature. Why should you care?',
          options: ['The motor will turn the other way afterwards', 'The motor loses its IE label and cannot be sold', 'Heat can damage the core and cost efficiency', 'Rewinding is no longer allowed under EU rules'],
          answer: 'Heat can damage the core and cost efficiency',
          why: 'Overheating the steel core raises its losses; the motor then runs less efficiently for the rest of its life.',
        },
        {
          q: 'A large fan motor with many running hours has burnt out and a rewind costs almost half of a new IE4 motor. What do you weigh according to a good policy?',
          options: ['The repair price, because it is below the price of a new motor', 'What the energy loss after a rewind costs against a new motor at so many running hours', 'Which supplier can deliver the motor first, whatever the energy use', 'The brand of the old motor, because another brand does not fit the foundation'],
          answer: 'What the energy loss after a rewind costs against a new motor at so many running hours',
          why: 'A rewind is only cheap when the repair stays well below the new price and the energy loss is small. At many running hours the more efficient motor often pays for itself.',
        },
        {
          q: 'A plant wants shorter downtime at a motor failure. Which measures help? Choose all that apply.',
          kind: 'all',
          options: ['Standardise sizes and mountings so that one spare motor covers several', 'Sell the spares for critical motors to save stock costs', 'Hold spares for the critical motors', 'Steer mainly on the lowest price when buying', 'Allow for lead times of weeks or months on large motors'],
          answers: ['Standardise sizes and mountings so that one spare motor covers several', 'Hold spares for the critical motors', 'Allow for lead times of weeks or months on large motors'],
          why: 'Standardising, spares for the critical motors and attention to lead times shorten the downtime. Buying on price alone and selling spares do the opposite.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it is.',
          kind: 'match',
          pairs: [
            ['Life-cycle cost', 'All costs over the life; for motors energy dominates'],
            ['Motor inventory', 'List with power, hours, load and criticality'],
            ['Rewinding', 'Replacing the winding with new copper'],
            ['Repair-or-replace policy', 'A decision rule set in advance'],
          ],
          why: 'The inventory shows which motors matter, the policy decides in advance, and rewinding is one of the choices.',
        },
      ],
      situation: {
        scene: 'At a cement plant the maintenance team rewinds every failed motor, whatever its size, because “rewinding is cheaper”. Some motors have been rewound four or five times. Nobody knows how many motors the plant has.',
        ask: 'What do you propose?',
        model: 'First a motor inventory of the larger motors: power, hours, load, IE class and rewind history, sorted by kWh. Then a written policy with purchasing: below a set size always replace with IE3 or IE4; above it, compare rewind against a new IE4 on the energy over the coming years, not only the repair price. Rewind only at shops that test the core. And standard spares for the critical motors.',
        rubric: [
          'Starts with a motor inventory sorted by energy use',
          'Proposes a written rule that compares energy cost, not only repair price',
          'Covers rewind quality and spares for critical motors',
        ],
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds why the cheapest repair is often the most expensive motor.',
      terms: [
        { term: 'Life-cycle cost', def: 'All costs of an asset over its life: purchase, energy, operation, maintenance, downtime and disposal. Short: LCC.' },
        { term: 'Motor inventory', def: 'The list of a plant’s motors with power, IE class, hours, load, criticality and repair history.' },
        { term: 'Repair-or-replace policy', def: 'A written rule, set in advance, that decides whether a failed motor is rewound or replaced, and with what.' },
        { term: 'Rewinding', def: 'Replacing a motor’s burnt winding with new copper; done well it keeps the efficiency close to the original.' },
      ],
    },
    // Topic: Starting and drives
    {
      id: 'eng.power.drives',
      gist: 'Choose the drive for the job: direct on line, soft starter, VFD or servo; a soft starter limits inrush current but gives less starting torque.',
      film: 'eng.power.drives',
      title: 'Starting and controlling motors',
      pre: [
        {
          q: 'A motor is switched straight onto the grid (direct on line). What current does it draw for the first moments of the start?',
          options: ['Well below its rated current, at first', 'About its rated current, from the start', 'About 100 times its rated current', 'About 6 to 8 times its rated current'],
          answer: 'About 6 to 8 times its rated current',
          why: 'A standing rotor acts almost like a short-circuited transformer until it speeds up.',
        },
      ],
      parts: [
        {
          id: 'dol',
          title: 'Direct on line',
          teach: [
            'Direct on line (DOL): a contactor, an electrically operated heavy-duty switch, connects the motor straight to the grid. Simple and cheap, but the starting current is 6 to 8 times the rated current, the current on the nameplate, and the full torque hits the mechanics as a jolt.\n\nFine for small motors. For big ones it can dip the plant voltage and wear belts, couplings and gearboxes.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'soft',
          title: 'Soft starter and star-delta',
          teach: [
            'A soft starter ramps up the motor voltage over a few seconds, cutting the inrush current, the surge at switch-on, and the jolt. It does not change the running speed, and it gives less starting torque, so a machine that must start under heavy load may stall.\n\nA star-delta starter is the older, cheaper way: it starts the motor with its windings in star, at about a third of the DOL current and torque, then switches to delta for running. It suits motors that start without much load.',
          ],
          ask: ['r3'],
        },
        {
          id: 'vfd',
          title: 'The VFD',
          teach: [
            'A variable frequency drive (VFD, also called inverter or frequency converter) changes the frequency, and so the speed, smoothly. It also starts the motor gently, with full torque from low speed and the current kept near rated.\n\nUses: matching pump and fan speed to demand, conveyor speed, process control. On a centrifugal pump (the common type with a spinning impeller) or fan, power falls with roughly the cube of speed (the affinity laws): at 80% speed about half the power, though real savings are smaller.',
          ],
          example: {
            kind: 'worked',
            text: 'The 90 kW motor of a crusher, a machine that breaks up stone or scrap, starts direct on line. Its rated current is about 160 A at 400 V, so the start draws roughly 1,000 to 1,300 A for a few seconds. Each start dips the voltage in the plant: lights flicker and two VFDs elsewhere trip, switch themselves off, on undervoltage.\n\nA soft starter would cut the inrush to about 3 to 4 times rated, but the crusher often has to start full of material, and a soft starter’s reduced torque may stall it. A VFD limits the current to about rated while giving full torque from standstill. The more expensive device is the one that fits here.',
          },
          ask: ['r1'],
        },
        {
          id: 'side',
          title: 'Side effects of drives',
          teach: [
            'A VFD has side effects. Its electronics draw current in pulses, which puts harmonics, distorted waves, on the plant supply. Its fast switching creates electrical noise and can push current through the motor bearings, pitting them.\n\nShielded cables, filters and good earthing handle this, if they are designed in. A common failure: a VFD fitted but left at 50 Hz, full speed, all year, so it only adds a few percent of losses.',
          ],
          ask: ['r4'],
        },
        {
          id: 'servo',
          title: 'Servo and the right choice',
          teach: [
            'A servo drive controls position and speed precisely, with an encoder, a sensor on the motor shaft, feeding back the actual position many times a second: robots, pick-and-place, cut-to-length, packaging machines. It is about motion accuracy, not energy saving.\n\nAsk what the drive must do: just start, run at variable speed, or position to a tenth of a millimetre. That answer picks DOL, soft starter, VFD or servo.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “Every time that crusher starts DOL the whole hall dips. Soft starter won’t pull it loaded; it needs a drive.”',
      recall: [
        {
          q: 'A motor has a rated current of 50 A. Started direct on line, it draws 7 times its rated current at the start. What is the starting current, in A?',
          number: 350,
          tolerance: 1,
          unit: 'A',
          hint: 'Multiply the rated current by the starting multiple.',
          why: '7 × 50 A = 350 A.',
        },
        {
          q: 'Which device lets you run a motor at a different speed continuously?',
          options: ['A contactor with an overload relay', 'A soft starter with a long ramp', 'A variable frequency drive (VFD)', 'A star-delta starter with a timer'],
          answer: 'A variable frequency drive (VFD)',
          why: 'Only a VFD changes the supply frequency, which sets the running speed.',
        },
        {
          q: 'A packaging machine must stop a product at an exact position, to a tenth of a millimetre, many times a minute. Which kind of drive fits?',
          options: ['A direct-on-line motor with a brake', 'A soft starter with a stop ramp', 'A servo with position feedback', 'A star-delta starter and a timer'],
          answer: 'A servo with position feedback',
          why: 'Servos use an encoder to control position precisely; the others don’t control position at all.',
        },
        {
          q: 'A large fan always runs at full speed. Starting it direct on line dips the plant voltage. Which device is the simplest and cheapest that solves the dip?',
          options: ['A soft starter', 'A servo drive', 'A bigger contactor', 'A larger motor'],
          answer: 'A soft starter',
          why: 'A fan starts with little load and needs no speed control, so a soft starter limits the inrush at low cost.',
        },
        {
          q: 'Which side effects can a VFD have? Choose all that apply.',
          kind: 'all',
          options: ['It raises the starting current to 6 to 8 times the rated current', 'Its electronics draw current in pulses and put harmonics on the supply', 'Fast switching can drive current through the motor bearings, which then get pitted', 'With a VFD, screened cables and filters are no longer needed', 'It saves as much on a constant torque load as on a fan'],
          answers: ['Its electronics draw current in pulses and put harmonics on the supply', 'Fast switching can drive current through the motor bearings, which then get pitted'],
          why: 'A VFD keeps the starting current around rated. The side effects are harmonics, electrical noise and bearing currents, and you catch those with cables, filters and earthing.',
        },
      ],
      practice: [
        {
          q: 'Match each starting method with what is typical of it.',
          kind: 'match',
          pairs: [
            ['Direct on line', 'Simple and cheap, but 6 to 8 times the rated current'],
            ['Soft starter', 'Voltage ramps up, with less starting torque'],
            ['VFD', 'Stepless speed and full torque from low speed'],
            ['Servo', 'Precise position with an encoder'],
          ],
          why: 'What the drive has to do picks the method: only start, run at varying speed, or position accurately.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. A machine builder proposes VFDs on all 25 conveyor motors of a new line, “for flexibility”, adding €40,000 to the quote.',
        ask: 'What do you ask?',
        model: 'Which conveyors actually need to change speed in operation, for example to balance the line or for different products, and which run at one fixed speed? For the fixed ones, a direct start or a soft starter may do. What about the harmonics of 25 drives on our supply, and who maintains them? Can the quote show the drives as an option per conveyor?',
        rubric: [
          'Asks which conveyors really need variable speed',
          'Suggests simpler starting for fixed-speed conveyors',
          'Raises side effects and maintenance, and asks for an itemised option',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds the difference between a soft starter, a VFD and a servo drive.',
      terms: [
        { term: 'Direct on line (DOL)', def: 'Switching a motor straight onto the grid; 6 to 8 times rated current at start.' },
        { term: 'Contactor', def: 'An electrically operated heavy-duty switch that connects a motor to the supply.' },
        { term: 'Soft starter', def: 'Ramps up the voltage to cut inrush current and jolt; does not change running speed.' },
        { term: 'Star-delta starter', def: 'Starts a motor in star at about a third of the DOL current and torque, then switches to delta.' },
        { term: 'VFD', def: 'Variable frequency drive: changes the motor speed by changing the supply frequency.' },
        { term: 'Servo drive', def: 'A drive with position feedback from an encoder that controls position and speed precisely.' },
      ],
    },
    {
      id: 'eng.power.vfd',
      gist: 'A VFD saves on a centrifugal pump or fan, where power falls with roughly the cube of speed, but hardly at constant torque.',
      title: 'VFDs and energy: where they save',
      pre: [
        {
          q: 'A fan is slowed by a VFD from full speed to 80% speed. Using the affinity laws, roughly what share of its full-speed power does it now need?',
          options: ['80%', '64%', '40%', '51%'],
          answer: '51%',
          why: 'Power scales with speed cubed: 0.8 × 0.8 × 0.8 = 0.51.',
        },
      ],
      parts: [
        {
          id: 'loadtype',
          title: 'Variable or constant torque',
          teach: [
            'Whether a VFD saves energy depends on the load. A variable torque load, a centrifugal pump or fan, needs much less torque at low speed, so its power falls steeply with speed.\n\nA constant torque load, a conveyor, a positive displacement pump, a mixer or a screw compressor, needs about the same torque at every speed; its power falls only in proportion to speed. Slowing it saves little unless the work itself shrinks.',
          ],
          ask: ['r1'],
        },
        {
          id: 'affinity',
          title: 'The affinity laws',
          teach: [
            'For a centrifugal pump or fan, the affinity laws say: flow scales with speed, head with speed squared, and power with speed cubed. At 80% speed you get 80% flow, 64% head and about 51% power.\n\nHead is the pressure the pump makes, expressed as metres of liquid. Pumps that must lift liquid or push against a fixed pressure save less; Pumps, flow and heat explains this static head and shows the pump curves.',
          ],
          ask: ['r0'],
        },
        {
          id: 'throttle',
          title: 'Throttling or speed control',
          teach: [
            'The alternative to a VFD is throttling: closing a valve, or a damper on a fan, to cut the flow while the motor keeps full speed. The valve burns the extra head as loss.\n\nA savings estimate needs a load profile: how many hours a year at each flow. Count drive losses of about 3%, and remember that the cube law is optimistic: at low speed motor and pump efficiencies drop too.',
          ],
          example: {
            kind: 'worked',
            text: 'A ventilation fan draws 45 kW at full flow. It runs 3,000 hours a year at full flow and 3,000 hours at 70% flow, set with a damper. With the damper it still takes about 85% of full power at 70% flow: about 38 kW. With a VFD it would take about 16 kW there, including drive losses. That is a difference of about 67,000 kWh a year.\n\nAt full flow the drive adds 3% losses: about 4,000 kWh. The net saving is about 63,000 kWh, roughly €9,450 a year at €0.15. A €12,000 drive pays back in about 1.3 years.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'constant',
          title: 'Constant torque: other gains',
          teach: [
            'On constant torque loads a VFD earns its place differently: gentle starts, speed matched to the line, less mechanical wear, fewer jams. Those are real gains, but not energy.\n\nOn compressed air, a variable-speed compressor follows the demand instead of running unloaded; level 3 of the fluid power topic covers that. Experts argue over minimum speeds: set too high, the drive saves almost nothing; set too low, a pump can stop delivering.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mistakes',
          title: 'The usual mistakes',
          teach: [
            'The common failures: a drive left at 50 Hz all year; a bypass switched on during a fault and never switched back; a pressure setpoint set high “to be safe”; and the old throttle valve still half closed in front of the pump.\n\nPayback time on a fan or pump with varying flow is often quoted at a few years or less, but only with a measured load profile. A sharp question: “Show me the speed trend for a normal week.”',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “That fan’s on a damper half the day. Put a drive on it and take the damper out. On the conveyor a drive won’t save you a thing.”',
      recall: [
        {
          q: 'A fan goes from full speed to 60% speed. Roughly what happens to its power, according to the affinity laws?',
          options: ['It falls to 60%, in proportion to the speed', 'It falls to about 36%, with the square of the speed', 'It falls to about 22%, with the cube of the speed', 'It stays the same, although the flow does fall'],
          answer: 'It falls to about 22%, with the cube of the speed',
          why: 'The power of a fan falls with the cube of the speed: at 60% speed a little over a fifth is left.',
        },
        {
          q: 'On which machine does a VFD usually save the most energy?',
          options: ['A conveyor that runs fully loaded continuously', 'A positive displacement pump that doses at a fixed rate', 'A fan with a varying air demand', 'A mixer that runs at one fixed speed'],
          answer: 'A fan with a varying air demand',
          why: 'A fan is a variable torque load: power falls with the cube of the speed, and a varying demand means hours at low speed.',
        },
        {
          q: 'A VFD was fitted to a pump two years ago, but the energy bill did not move. What do you check first?',
          options: ['Whether it runs at 50 Hz all the time', 'Whether the motor has the right IE class', 'Whether the pump impeller has worn down', 'Whether the cable to the drive is shielded'],
          answer: 'Whether it runs at 50 Hz all the time',
          why: 'A drive left at full speed saves nothing and adds its own losses; the speed trend shows it in minutes.',
        },
        {
          q: 'A fan runs half of the year at 70% flow. Why does it take much more power with a damper than with a VFD?',
          options: ['The damper keeps the motor at 50 Hz and burns off the surplus pressure; the VFD lowers the speed', 'The damper raises the torque of the motor, so that it draws less current', 'A VFD has no losses, a damper does', 'The damper lowers the flow and the pipe resistance, the VFD the flow but not the resistance'],
          answer: 'The damper keeps the motor at 50 Hz and burns off the surplus pressure; the VFD lowers the speed',
          why: 'Throttling leaves the motor at full speed and burns off the extra head as a loss. A VFD lowers the speed, and the power falls with the cube.',
        },
        {
          q: 'Which of these loads have a constant torque? Choose all that apply.',
          kind: 'all',
          options: ['A centrifugal pump', 'A conveyor', 'A positive displacement pump', 'A fan', 'A mixer', 'A screw compressor'],
          answers: ['A conveyor', 'A positive displacement pump', 'A mixer', 'A screw compressor'],
          why: 'A conveyor, positive displacement pump, mixer and screw compressor need about the same torque at any speed. A centrifugal pump and a fan have a variable torque.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a savings estimate for a VFD in order.',
          kind: 'order',
          items: ['Measure the load profile: hours per flow', 'Determine the power per flow, with damper and with VFD', 'Count the drive loss of about 3%', 'Establish the payback time of the drive'],
          why: 'Without a measured load profile a savings estimate is a guess; the drive loss and the payback time come after that.',
        },
      ],
      situation: {
        scene: 'At a chemicals plant the energy team wants VFDs on 30 motors. The list mixes cooling-water pumps, extraction fans, conveyors and two screw compressors. The budget allows ten.',
        ask: 'How do you help them choose the ten?',
        model: 'Start with the variable torque loads, pumps and fans, whose flow varies or that are throttled now: ask for the valve or damper positions and running hours. Conveyors save little energy from a drive. For the compressors, check whether one already has variable speed and how often they run unloaded. Then rank by measured kWh saving and payback, and for pumps check how much of the head is static.',
        rubric: [
          'Separates variable torque from constant torque loads',
          'Asks for throttle positions, hours and a load profile',
          'Ranks by measured savings and flags static head on pumps',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a VFD saves a lot on a fan and almost nothing on a conveyor.',
      terms: [
        { term: 'Variable torque load', def: 'A load such as a centrifugal pump or fan whose torque falls with speed, so its power falls steeply when slowed.' },
        { term: 'Constant torque load', def: 'A load such as a conveyor or positive displacement pump that needs about the same torque at every speed.' },
        { term: 'Affinity laws', def: 'Flow scales with speed, head with speed squared, power with speed cubed.' },
        { term: 'Throttling', def: 'Closing a valve to reduce flow; the pump keeps full speed and the valve burns the extra head.' },
      ],
    },
    {
      id: 'eng.power.harmonics',
      gist: 'Ordinary VFDs draw current in pulses and put harmonics on the grid; measure voltage THD at the main board before you buy filters.',
      title: 'Harmonics and other side effects of drives',
      pre: [
        {
          q: 'What are harmonics on a 50 Hz supply?',
          options: ['Short voltage dips when large motors start', 'Currents at whole multiples of 50 Hz', 'A slow drift of the grid frequency', 'Energy that a drive sends back to the grid'],
          answer: 'Currents at whole multiples of 50 Hz',
          why: 'Harmonics are components at 2, 3, 5, 7 … times the base frequency; together they distort the clean wave.',
        },
      ],
      parts: [
        {
          id: 'source',
          title: 'Where harmonics come from',
          teach: [
            'A standard drive starts with a six-pulse diode rectifier, which turns AC into DC. It draws current in short pulses instead of a smooth wave. That current contains harmonics: the 5th at 250 Hz, the 7th at 350 Hz, then the 11th and 13th.\n\nTHD (total harmonic distortion) puts them in one number: the harmonic part as a percentage of the 50 Hz part. A six-pulse drive with a choke typically draws current at roughly 30 to 45% THD; without one, far more.',
          ],
          ask: ['r0'],
        },
        {
          id: 'effects',
          title: 'What they do on the grid',
          teach: [
            'Harmonic currents flowing through the transformer distort the voltage for every user on it. Transformers and cables run hotter, sensitive controls trip, and capacitor banks can resonate, as the power factor lesson showed.\n\nVoltage limits: EN 61000-2-4 sets a compatibility level of 8% voltage THD for industrial networks (class 2), and IEEE 519 also allows 8% at 1 kV or below, with 5% for any single harmonic.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ieee',
          title: 'IEEE 519 and the fixes',
          teach: [
            'IEEE 519 judges the plant at the point of common coupling (PCC): where the plant meets the grid operator’s network, not at each drive. Its current limits depend on how strong the grid is there; a weak connection gets the tightest: 5% of the plant’s maximum demand current.\n\nCures in rising price: a line reactor or DC choke, a coil that smooths the current; 12- or 18-pulse rectifiers; passive or active filters; and an active front end (AFE), a drive input built from transistors, typically under about 5% current THD.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cable',
          title: 'Cable spikes and bearing currents',
          teach: [
            'Fast switching causes two more problems. With long motor cables the voltage peaks at the motor terminals can almost double, stressing the winding insulation.\n\nAnd bearing currents: currents that find their way to earth through the motor bearings, sparking across the grease film until the races show a washboard pattern called fluting. Fixes: an insulated bearing at the non-drive end, a shaft grounding ring, symmetrical shielded cable and correct earthing, as IEC TS 60034-25 on drive-fed motors describes.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Measure before you buy filters',
          teach: [
            'Experts say measure before you buy filters. A power quality analyser at the main switchboard for a week shows the real voltage THD; harmonics from many drives partly cancel, and filters sized on nameplate power are often too big.\n\nThe usual failure: drives added one project at a time until the voltage distortion crosses the limit and something unrelated starts to trip. A sharp question: “What is the voltage THD at our main board now, and what will the new line add?”',
          ],
          example: {
            kind: 'faded',
            text: 'A plant has a 1,600 kVA transformer feeding 900 kW of six-pulse drives. A week of measurements shows 6.8% voltage THD at the main switchboard. A new line will add 600 kW of drives; a rough estimate puts the voltage THD at about 11%, above the 8% compatibility level. The 400 kvar capacitor bank is not detuned and has blown fuses twice this year.',
            ask: 'What do you specify for the new line and for the bank, and what do you do after start-up?',
            reveal: 'Real distortion depends on cancellation and the grid, so it needs a study, but the direction is clear.\n\nSpecify low-harmonic drives (AFE or an active filter) for the new line, replace or detune the capacitor bank (reactors tuned below the 5th harmonic), and measure again after start-up.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What electricians say: “We’re at seven percent THD on the main board already. Another line of six-pulse drives and we’re over. Those need an active front end.”',
      recall: [
        {
          q: 'A six-pulse drive with a reactor has a current THD of about 40%. What does that mean for the current it draws from the grid?',
          options: ['The current is smooth and almost sinusoidal, because 40% is a low figure', 'The harmonic current is roughly 40% of the current at 50 Hz: a pulsed wave', 'The drive loses 40% of its input power as heat', 'The power factor of the drive is 0.40, so 40% of the current does useful work'],
          answer: 'The harmonic current is roughly 40% of the current at 50 Hz: a pulsed wave',
          why: 'THD is the harmonic part as a percentage of the current at 50 Hz. About 40% means a strongly distorted, pulsed current, as a six-pulse rectifier draws.',
        },
        {
          q: 'A plant with many drives wants to know whether it meets IEEE 519. Where must the harmonic distortion then be judged?',
          options: ['At the input terminals of an individual drive', 'Where the plant connects to the grid operator’s network', 'At the terminals of an individual motor', 'Inside the DC link of a drive'],
          answer: 'Where the plant connects to the grid operator’s network',
          why: 'IEEE 519 sets limits at the point of common coupling, where other customers can be affected, not at a drive or a motor.',
        },
        {
          q: 'A capacitor bank in a plant with many drives resonates around 250 Hz. Why is that dangerous?',
          options: ['That is the 5th harmonic of many drives, so the currents in the bank shoot up', 'That is the grid frequency, so the bank draws its full power there', 'At 250 Hz the power factor of the drives is at its lowest', 'That is the switching frequency of the drives, which stresses the insulation'],
          answer: 'That is the 5th harmonic of many drives, so the currents in the bank shoot up',
          why: 'The 5th harmonic sits at 5 × 50 = 250 Hz. If the resonance of bank and transformer falls there, currents rise: fuses blow and capacitors bulge.',
        },
        {
          q: 'The bearings of VFD-fed motors show a washboard pattern (fluting). Which fix targets the cause?',
          options: ['Grease the bearings twice as often', 'Raise the drive’s switching frequency to maximum', 'Fit a motor one frame size bigger', 'Fit an insulated bearing or grounding ring'],
          answer: 'Fit an insulated bearing or grounding ring',
          why: 'Fluting comes from current passing through the bearing; insulation or a grounding ring gives it another path.',
        },
        {
          q: 'A plant wants to keep its harmonics under control. Which steps are sensible before it buys filters? Choose all that apply.',
          kind: 'all',
          options: ['Put a power quality analyser on the main switchboard for a week', 'Record the voltage THD at the main switchboard', 'Buy filters on the combined nameplate power of the drives', 'Check what a new line adds in harmonics', 'Install a capacitor bank to bring the THD down'],
          answers: ['Put a power quality analyser on the main switchboard for a week', 'Record the voltage THD at the main switchboard', 'Check what a new line adds in harmonics'],
          why: 'Measure first: harmonics from many drives partly cancel, so filters sized on nameplate power are often too big. A capacitor bank does not lower the THD and can even resonate.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it is.',
          kind: 'match',
          pairs: [
            ['THD', 'The harmonic part as a percentage of the 50 Hz part'],
            ['Point of common coupling', 'Where the plant meets the grid operator’s network'],
            ['Active front end', 'An input of transistors with few harmonics'],
            ['Fluting', 'Washboard pattern in the bearing race caused by bearing current'],
          ],
          why: 'These four terms follow the chain from cause to fix: the distortion, where it is judged, the costly fix and a side effect in the motor.',
        },
      ],
      situation: {
        scene: 'At a meat-processing plant, PLCs and scales reset at random since a new freezer line with twelve drives went live. The machine builder says the drives meet their CE requirements and the problem is “the plant’s grid”.',
        ask: 'What do you ask?',
        model: 'Can we put a power quality analyser on the main board and the freezer line’s feeder for a week, before and with the line running? What voltage THD do we see against the 8% level, and which harmonics? Are the drives’ cables shielded and earthed as their manual says, and is there a capacitor bank that might resonate? CE covers the drive alone; the installation is shared. Then agree the fix, choke, filter or AFE, on data.',
        rubric: [
          'Proposes measuring voltage THD and harmonics at the main board and feeder',
          'Checks installation: shielded cables, earthing, capacitor bank resonance',
          'Separates the drive’s CE compliance from the installation and decides on data',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what harmonics are, why drives make them, and why they can upset equipment elsewhere in the plant.',
      terms: [
        { term: 'Harmonics', def: 'Currents or voltages at whole multiples of 50 Hz, such as 250 and 350 Hz, that distort the wave; drives are a main source.' },
        { term: 'THD', def: 'Total harmonic distortion: the harmonic part of a current or voltage as a percentage of the 50 Hz part.' },
        { term: 'Point of common coupling', def: 'Where a plant connects to the grid operator’s network; IEEE 519 judges distortion there. Short: PCC.' },
        { term: 'Line reactor', def: 'A coil in front of a drive, or a DC choke inside it, that smooths the current and lowers harmonics.' },
        { term: 'Active front end', def: 'A drive input built from transistors instead of diodes; it draws a near-sinusoidal current and can feed energy back. Short: AFE.' },
        { term: 'Bearing currents', def: 'Currents from a drive that pass through the motor bearings to earth and damage the races.' },
      ],
    },
    {
      id: 'eng.power.drivesystem',
      gist: 'Specify a drive system on torque and duty, not only kW; also consider regenerated energy, STO (not an isolation) and the EMC category.',
      title: 'Specifying a drive system',
      pre: [
        {
          q: 'A conveyor motor on a VFD runs for hours at 25% speed and full torque. It overheats. What is the most likely cause?',
          options: ['The VFD feeds it too high a voltage', 'Harmonics heat the rotor bars too much', 'Its fan, on the shaft, cools far less', 'The overload relay is set far too low'],
          answer: 'Its fan, on the shaft, cools far less',
          why: 'A standard motor cools itself with a fan on its own shaft; at low speed and full current it gets too little air.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'Standards and drive efficiency',
          teach: [
            'IEC 61800 is the standard family for adjustable speed drives. Part 9-2 gives efficiency classes for the drive alone, IE0 to IE2, and IES classes for the motor and drive together, IES0 to IES2.\n\nThe EU motor regulation (EU) 2019/1781 has required drives from 0.12 to 1,000 kW to meet IE2 since July 2021. Ask suppliers for losses at the operating points the machine will really see, not only at full load.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sizing',
          title: 'Choosing a drive on torque',
          teach: [
            'Size a drive on torque and duty, not on kW alone. What load type is it, how much overload must it carry, often about 110% for a minute in normal duty and 150% in heavy duty, over what speed range, and for how long at low speed?\n\nA motor running long at low speed and full torque needs a separately powered cooling fan. With long cables or high voltages, specify motor insulation suited to drives (IEC TS 60034-25 gives guidance) or a filter at the drive.',
          ],
          ask: ['r2'],
        },
        {
          id: 'regen',
          title: 'Braking and regeneration',
          teach: [
            'When the load drives the motor, a hoist lowering or a heavy flywheel slowing down, the energy flows back into the drive. A braking resistor turns it into heat. A regenerative drive, usually an active front end, feeds it back to the plant supply.\n\nRegeneration pays where braking is frequent and large: hoists, cranes, test benches, long downhill conveyors. For a fan that coasts down once a day, a resistor is fine.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sto',
          title: 'STO is not isolation',
          teach: [
            'Safe torque off (STO, IEC 61800-5-2) cuts the power that makes torque, so the motor cannot drive the machine. Machine builders use it in safety functions rated to ISO 13849 or IEC 62061.\n\nSTO is not isolation: the drive stays connected and its DC link capacitors stay charged for minutes after switch-off; the label gives the waiting time. For work on the motor or drive you still lock out and prove dead, as Safety on the floor and in the substation describes under NEN 3140.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'emc',
          title: 'EMC category and spares',
          teach: [
            'The EMC category in IEC 61800-3 says where a drive may be used: C1 in homes, C2 in industry with professional installation, C3 on industrial networks, C4 for large special systems. A C3 drive on a supply shared with offices can cause trouble.\n\nFor the plant: standardise on a few drive models for spares and skills, and keep parameter backups. A sharp question: “When this drive dies at 3 a.m., who has the parameters and a spare?”',
          ],
          example: {
            kind: 'faded',
            text: 'A machine builder quotes a new palletising cell with 12 drives. All are sized for heavy duty at 150%, including three fans. A 15 kW hoist lowers loads about 40% of its 4,000 running hours, with braking resistors specified: that burns at most about 24,000 kWh a year, roughly €3,600. STO is not mentioned. One motor sits 120 m from its drive.',
            ask: 'What do you ask about in the quote?',
            reveal: 'Enough for a quote for a regenerative drive on the hoist; in practice it is less because of losses and partial loads.\n\nAsk also: normal duty for the fans; how the safety functions use STO and which ISO 13849 level they reach; a filter or inverter-rated insulation for the 120 m cable; the drive models, spares and parameter backups.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Heavy duty on a fan? That’s just a bigger drive for nothing. Put the money in a regen unit on the hoist and an output filter on that long run.”',
      recall: [
        {
          q: 'A machine builder builds STO (safe torque off) into a safety function of the drive. What does STO do to the drive?',
          options: ['It isolates the motor so that work can start', 'It brakes the motor with full torque', 'It discharges the capacitors in the DC link', 'It switches off the power that makes torque'],
          answer: 'It switches off the power that makes torque',
          why: 'STO stops the drive from making torque; it is not isolation, and the drive stays live.',
        },
        {
          q: 'A hoist motor of 22 kW often feeds back a lot of power while lowering. What is the logical choice for that energy?',
          options: ['A braking resistor that turns it into heat', 'A regenerative drive that feeds the energy back to the plant network', 'A bigger motor that takes over the braking', 'A soft starter that cushions the load'],
          answer: 'A regenerative drive that feeds the energy back to the plant network',
          why: 'Where braking is frequent and large, as with hoists and cranes, regeneration pays. A resistor is fine for a fan that coasts down once a day.',
        },
        {
          q: 'A machine builder sizes every drive for heavy duty at 150%, the cooling water pumps included. What do you ask?',
          options: ['Whether the pumps could do with normal duty', 'Whether the drives can run at 60 Hz as well', 'Whether the pump motors could be IE5 instead', 'Whether the drive cables have enough copper'],
          answer: 'Whether the pumps could do with normal duty',
          why: 'Pumps start light and rarely overload, so normal duty is enough; heavy duty means a larger, dearer drive.',
        },
        {
          q: 'A supplier quotes only the efficiency at full load for his drive. Why is that not enough according to the efficiency classes of IEC 61800-9-2?',
          options: ['The machine rarely runs at full load; the losses at the real operating points count', 'The efficiency at full load is equal for drives of different brands, so it says nothing', 'A drive has no loss at full load, so the value is zero', 'IEC 61800-9-2 knows an efficiency for motor and drive together, not for the drive'],
          answer: 'The machine rarely runs at full load; the losses at the real operating points count',
          why: 'The standard asks for losses at the operating points the machine really sees. A drive that often runs at partial load has a very different efficiency there than at full load.',
        },
        {
          q: 'Match each EMC category with where the drive may be used.',
          kind: 'match',
          pairs: [
            ['C1', 'In homes'],
            ['C2', 'In industry with professional installation'],
            ['C3', 'On industrial networks'],
            ['C4', 'For large special systems'],
          ],
          why: 'The category runs from C1 for homes to C4 for large special systems; a C3 drive on a supply shared with offices can cause problems.',
        },
      ],
      practice: [
        {
          q: 'A machine builder uses STO in a safety function. Which statements about STO are right? Choose all that apply.',
          kind: 'all',
          options: ['STO switches off the power that makes torque', 'STO is isolation: the drive is dead afterwards', 'The capacitors in the DC link stay charged for minutes after switching off', 'After STO you no longer have to lock out and verify the absence of voltage', 'Machine builders use it in safety functions under ISO 13849 or IEC 62061'],
          answers: ['STO switches off the power that makes torque', 'The capacitors in the DC link stay charged for minutes after switching off', 'Machine builders use it in safety functions under ISO 13849 or IEC 62061'],
          why: 'STO removes the torque but isolates nothing: the drive stays connected and the DC link stays charged. For work on the motor or drive, lock-out is still needed.',
        },
      ],
      situation: {
        scene: 'At a steel service centre the project team is about to sign a €2 million order for a new cut-to-length line. The drive specification is one line: “drives to manufacturer’s standard”.',
        ask: 'What do you want in the specification before signing?',
        model: 'Duty and overload per axis, so nothing is oversized; efficiency class IE2 as the law requires, with losses at the real operating points; braking: resistors or regeneration for the decoilers and stacker, with the energy estimated; STO and the safety levels it serves; EMC category and cable lengths with any filters; and a short list of drive models, spares and parameter backups handed over at acceptance.',
        rubric: [
          'Asks for duty, overload and efficiency at real operating points',
          'Covers braking energy and the regeneration choice',
          'Includes STO and safety levels, EMC and cables, spares and parameter backups',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds what belongs in a drive specification beyond “manufacturer’s standard”.',
      terms: [
        { term: 'IES class', def: 'Efficiency class of a motor and drive together (IES0 to IES2), from IEC 61800-9-2.' },
        { term: 'Braking resistor', def: 'A resistor that turns the energy a load sends back into the drive into heat.' },
        { term: 'Regenerative drive', def: 'A drive that feeds braking energy back to the plant supply instead of burning it.' },
        { term: 'Safe torque off', def: 'A drive safety function that cuts the power that makes torque; it is not isolation. Short: STO.' },
        { term: 'EMC category', def: 'The class in IEC 61800-3, C1 to C4, that says where a drive may be used without disturbing other equipment.' },
      ],
    },
    // Topic: Compressed air and hydraulics
    {
      id: 'eng.power.air',
      gist: 'Compressed air is the most expensive utility: without a leak programme often 20 to 30% escapes, and every extra bar costs roughly 7% more energy.',
      film: 'eng.power.air',
      title: 'Compressed air: the expensive utility',
      pre: [
        {
          q: 'Of the electrical energy a compressor takes in, roughly how much ends up as useful work at the air tools and cylinders?',
          options: ['About 10%', 'About 50%', 'About 90%', 'Almost all of it'],
          answer: 'About 10%',
          why: 'Most of the input becomes heat in the compressor; leaks and pressure drops take more.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Why compressed air is costly',
          teach: [
            'Compressed air is clean and handy, which is why it is everywhere: cylinders, blow-offs (air nozzles that blow parts clean or dry), tools, valves. It is also the most expensive way to deliver energy in a plant.\n\nA compressor squeezes outside air to around 7 bar above atmospheric pressure. Most of its electricity becomes heat; only around 10% does useful work at the point of use. Heat recovery, using that heat for hot water or space heating, wins part of it back. Never blow air at skin or clothes.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'leaks',
          title: 'Finding leaks: the weekend test',
          teach: [
            'Leaks are the big loss. In plants without a leak programme, often 20 to 30% of the compressor output escapes through couplings, hoses and valves.\n\nA leak test shows it: at a weekend, with production stopped, check how much of the time the compressor still runs loaded, actually compressing. That share of its output is mostly leaks. Ultrasonic detectors hear the hiss you can’t; tagging and fixing leaks is a classic quick win.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'pressure',
          title: 'Pressure costs energy',
          teach: [
            'Pressure costs energy. The network pressure is the pressure the compressors keep in the pipes. Each extra bar costs roughly 7% more compressor energy (estimates run from about 6 to 8%), and it makes every leak bigger.\n\nMany plants run at 7 or 8 bar because one machine needs it. Solve that machine locally (a booster, a small extra compressor for that machine; a bigger supply line; a local tank) and lower the whole network.',
          ],
          example: {
            kind: 'worked',
            text: 'A weekend test: production stopped, nothing should use air. The 75 kW compressor delivers 10 m³ of air per minute when loaded and runs loaded 40% of the time. So leaks are about 4 m³ per minute, and they run all year, 8,760 hours: 75 kW × 40% × 8,760 hours is about 263,000 kWh, roughly €39,000 a year at €0.15 per kWh, and we have not even counted the power it draws running unloaded. A leak survey and repair round typically costs a few thousand euros.\n\nThe leaks first. They cost about €39,000 a year and the repair a few thousand euros, so it pays back quickly.\n\nThen lower the pressure by 1 bar and save roughly another 7%.',
          },
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'quality',
          title: 'Clean and dry air',
          teach: [
            'Air must be clean and dry: water and oil damage valves and cylinders. A dryer after the compressor takes the water out, or condensate, water that condenses out of the air, collects in the pipes; filters take out oil and dust.\n\nAn FRL unit (filter, regulator, lubricator) sits before each machine: it filters again, sets the pressure the machine needs, and adds an oil mist where components ask for it. Many modern components run without the lubricator.',
          ],
          ask: ['r5'],
        },
        {
          id: 'misuse',
          title: 'Misuse of air',
          teach: [
            'Inappropriate use is the third loss: open blow-offs, cooling with air, making vacuum with air, where an electric fan, blower or vacuum pump would use a fraction of the energy. Match them: a blower for the blow-off, a fan for the cooling, a vacuum pump for the vacuum.\n\nExperts argue about the best first step: more efficient compressors with variable speed, or less demand. Cutting demand is usually cheaper. The sharp question on a walk: “What is this air used for, and what could do it without compressed air?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “Saturday, nothing running, and the compressor still loads forty percent of the time. That’s our leak bill.”',
      recall: [
        {
          q: 'Production is stopped, but the compressor still runs loaded regularly. What does that tell you?',
          options: ['The compressor is set to too high a pressure', 'The dryer asks for extra air at the weekend', 'Air is escaping through leaks, because nobody is using it', 'The compressor is too small for the plant'],
          answer: 'Air is escaping through leaks, because nobody is using it',
          why: 'If nothing uses air, what the compressor still delivers equals what leaks away. The more often it runs loaded, the bigger the leak.',
        },
        {
          q: 'The network pressure is lowered from 8 to 6 bar. What happens to the compressor energy, roughly?',
          options: ['It drops by about 14%, and the leaks get smaller too', 'It stays the same, because the compressor delivers the same volume', 'It rises, because the compressor has to run longer', 'It drops a few percent, but the leaks stay the same size'],
          answer: 'It drops by about 14%, and the leaks get smaller too',
          why: 'Each bar costs roughly 7% compressor energy; two bar lower is therefore about 14% less, and at lower pressure less leaks away.',
        },
        {
          q: 'What is the clearest sign of a large leak problem?',
          options: ['The compressors are very loud in the hall', 'Compressors run on when production stops', 'There is water in the air at the machines', 'The pressure is high on Monday mornings'],
          answer: 'Compressors run on when production stops',
          why: 'With no demand, any air the compressors still deliver is going out through leaks.',
        },
        {
          q: 'One machine needs 7.5 bar; everything else works at 6 bar. The network runs at 8 bar. What is the best approach?',
          options: ['Keep the whole network at 8 bar, to be safe', 'Boost that machine locally, lower the rest', 'Raise the network to 9 bar for some margin', 'Add a second compressor so 8 bar holds'],
          answer: 'Boost that machine locally, lower the rest',
          why: 'A booster or a bigger supply line for that one machine lets the network drop; one demanding user shouldn’t set the pressure, and the energy cost, for the whole plant.',
        },
        {
          q: 'Compressed air is clean and handy. Why does an energy specialist still look at it critically?',
          options: ['The air is too dirty for cylinders and tools', 'It needs much more room than electric drives', 'It is the most expensive way to deliver energy in a plant', 'Cylinders wear faster on it than on oil'],
          answer: 'It is the most expensive way to deliver energy in a plant',
          why: 'Much of the energy turns into heat and leaks away, which is why compressed air is the most expensive utility. The convenience is exactly why it is used everywhere.',
        },
        {
          q: 'Condensed water collects in the pipes and damages valves and cylinders. What helps most?',
          options: ['A bigger compressor that delivers more air', 'A higher network pressure so the water blows away', 'A filter before the compressor on the intake', 'A dryer after the compressor'],
          answer: 'A dryer after the compressor',
          why: 'A dryer after the compressor takes the water out; filters take out oil and dust. More pressure or a bigger compressor solves nothing.',
        },
        {
          q: 'Match each misuse of compressed air with the more efficient alternative.',
          kind: 'match',
          pairs: [
            ['Cooling with compressed air', 'An electric fan'],
            ['An open blow pipe', 'A blower'],
            ['Making a vacuum with compressed air', 'A vacuum pump'],
          ],
          why: 'A fan, blower or vacuum pump uses a fraction of the energy of the same job done with compressed air.',
        },
      ],
      practice: [
        {
          q: 'Put the steps to make compressed air more efficient in the right order.',
          kind: 'order',
          items: ['Run a weekend test to measure the leakage', 'Find and repair the leaks', 'Lower the network pressure by a bar'],
          why: 'First measure what leaks away, repair it, then lower the pressure. Lower pressure on a leaking network gains less.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics plant. Every afternoon the air pressure drops and machines stop. The maintenance manager wants to buy a third compressor for €60,000.',
        ask: 'What do you ask?',
        model: 'What does the compressor room deliver at a weekend with production stopped: how much is leakage? What uses the extra air in the afternoon: a shift with more machines, blow-offs, cleaning with air guns? Is the pressure dropping at the compressors or only at the far end of the network, which would point to undersized pipes or clogged filters? A leak round and a pipe check may solve it for a fraction of €60,000.',
        rubric: [
          'Asks for the leak level, for example from a weekend test',
          'Asks what drives the afternoon demand and checks inappropriate use',
          'Separates supply shortage from pressure drop in the network',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why compressed air is so expensive and where to look first.',
      terms: [
        { term: 'Heat recovery', def: 'Using the compressor’s waste heat for hot water or space heating.' },
        { term: 'Leak test', def: 'Measuring compressor load with production stopped to estimate how much air leaks away.' },
        { term: 'Network pressure', def: 'The pressure the compressors keep in the pipes; each extra bar costs roughly 7% more energy.' },
        { term: 'Dryer', def: 'Takes water out of the air after the compressor, so condensate doesn’t collect in the pipes.' },
        { term: 'FRL unit', def: 'Filter, regulator and lubricator before a machine, to deliver clean air at the right pressure.' },
        { term: 'Inappropriate use', def: 'Using compressed air where a cheaper source would do, such as open blow-offs or air cooling.' },
      ],
    },
    {
      id: 'eng.power.hydraulics',
      gist: 'In hydraulics force is pressure × piston area and speed is flow / area; also depressurise the accumulator for maintenance.',
      film: 'eng.power.hydraulics',
      title: 'Hydraulics',
      pre: [
        {
          q: 'A hydraulic cylinder has a piston area of 7,854 mm² (100 mm bore) and works at 200 bar. 1 bar = 0.1 N/mm². Roughly what force does it push with?',
          options: ['1.6 kN', '15.7 kN', '157 kN', '1,570 kN'],
          answer: '157 kN',
          why: '200 bar = 20 N/mm²; 20 × 7,854 = 157,080 N, about 157 kN.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'The force of pressure',
          teach: [
            'Hydraulics uses oil under high pressure, typically 100 to 350 bar, to make large forces in a small space: presses, injection moulding machines, excavators, lifting tables.\n\nForce = pressure × piston area. 1 bar is 0.1 N/mm², so 200 bar on a piston of 100 mm bore, the inside diameter of the cylinder (area 7,854 mm²), gives about 157 kN, the weight of 16 tonnes.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'pump',
          title: 'Pump, valves and speed',
          teach: [
            'A hydraulic pump (gear, vane or piston type) makes the flow, the litres per minute; the load makes the pressure. Valves steer the oil. A directional valve chooses where the oil goes: out or back. A pressure relief valve caps the pressure by opening to the tank above a set value. Flow control valves set the speed.\n\nCylinder speed = flow / piston area. A worn pump or a leaking valve loses flow, and the cylinder slows down.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'accumulator',
          title: 'The accumulator',
          teach: [
            'An accumulator is a vessel with a gas-filled bladder or piston that stores oil under pressure, to supply fast movements or hold pressure during a power cut. It stays pressurised after the pump stops.\n\nSo making a machine safe for maintenance includes bleeding off the accumulator, and supporting or lowering any raised load. Check that the gauge reads zero before opening anything.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'dirt',
          title: 'Dirt in the oil',
          teach: [
            'Contamination is the main enemy: most hydraulic failures trace back to dirt, water or air in the oil. Cleanliness is coded to ISO 4406 with three numbers such as 18/16/13: particle counts per millilitre above 4, 6 and 14 micrometres. One step lower roughly halves the count, so lower is cleaner.\n\nGood practice: filters chosen for a target code, sealed breathers (the air vents on the tank), oil analysis, and never topping up from an open drum.',
          ],
          ask: ['r4'],
        },
        {
          id: 'heat',
          title: 'Heat and oil life',
          teach: [
            'Heat is the second enemy. Every pressure drop across a valve turns into heat. Oil kept above about 60 °C ages fast and seals harden; a common rule of thumb says oil life roughly halves for each 10 °C hotter.\n\nLeaks are a safety issue: a pinhole jet can inject oil under the skin, even at modest pressure. That injection injury looks like a small prick but can cost a finger or a hand: treat it as a medical emergency. Never feel for leaks by hand; use cardboard.',
          ],
          example: {
            kind: 'worked',
            text: 'A press cylinder of 125 mm bore should extend fast, fed by a pump of 60 litres per minute. That piston area is about 12,272 mm², or 0.01227 m², and 60 litres per minute is 0.001 m³ per second. So the cylinder should reach about 81 mm/s. Measured: 60 mm/s, and the oil is 70 °C.\n\nAbout a quarter of the flow is not reaching the cylinder. Likely causes: a worn pump leaking internally, or a relief valve that opens too early.\n\nBoth turn the lost flow into heat, which explains the hot oil.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The cylinder’s slow and the oil’s hot. That flow is going somewhere: worn pump or a relief valve bypassing.”',
      recall: [
        {
          q: 'What does the force a hydraulic cylinder can deliver depend on?',
          options: ['The pump flow and the viscosity of the oil', 'The tank volume and the speed of the pump', 'The stroke length of the cylinder and the oil temperature', 'The oil pressure and the piston area'],
          answer: 'The oil pressure and the piston area',
          why: 'Force is pressure times area: 150 bar on 2,000 mm² gives 30 kN. The flow sets the speed, not the force.',
        },
        {
          q: 'What does the speed of the piston of a hydraulic cylinder mainly depend on?',
          options: ['The flow going in, divided by the piston area', 'The pressure the relief valve is set to', 'The viscosity of the oil in the tank', 'The weight of the load on the piston'],
          answer: 'The flow going in, divided by the piston area',
          why: 'Speed is flow divided by area: 0.0005 m³/s on 0.01 m² gives 50 mm/s. The load sets the pressure, not the speed.',
        },
        {
          q: 'In a hydraulic system, what sets the pressure?',
          options: ['The size and speed of the pump on their own', 'The load, up to the relief valve setting', 'The volume of oil in the tank', 'The viscosity grade of the oil used'],
          answer: 'The load, up to the relief valve setting',
          why: 'The pump makes flow; pressure builds only as far as the load resists, capped by the relief valve.',
        },
        {
          q: 'A hydraulic machine has an accumulator. Before maintenance, the pump is switched off and locked out. What else must be done?',
          options: ['Nothing more, the system is now safe', 'Bleed off the accumulator pressure', 'Drain all the oil from the tank first', 'Replace the return-line filters first'],
          answer: 'Bleed off the accumulator pressure',
          why: 'An accumulator holds oil under pressure after the pump stops and can move parts or spray oil. Raised loads must also be supported or lowered.',
        },
        {
          q: 'Which statements about oil contamination and the ISO 4406 cleanliness code are right? Choose all that apply.',
          kind: 'all',
          options: ['A higher number in the code means cleaner oil', 'The code consists of three numbers, such as 18/16/13', 'One step lower roughly halves the particle count', 'The code gives the viscosity grade of the oil', 'Most failures come from dirt, water or air in the oil'],
          answers: ['The code consists of three numbers, such as 18/16/13', 'One step lower roughly halves the particle count', 'Most failures come from dirt, water or air in the oil'],
          why: 'The three numbers count particles larger than 4, 6 and 14 micrometres; lower is cleaner. Contamination is the biggest enemy of a hydraulic system.',
        },
        {
          q: 'A hydraulic installation goes from oil at 45 °C to oil at 65 °C. What does the rule of thumb say about the oil life?',
          options: ['It doubles, because the hydraulic oil gets thinner', 'It stays the same, the seals do not suffer either', 'It becomes roughly a quarter', 'It halves, because the oil gets 20 °C warmer'],
          answer: 'It becomes roughly a quarter',
          why: 'The life roughly halves for every 10 °C warmer; 20 °C more means halving twice, so a quarter. Heat is the second enemy after dirt.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for safe maintenance on a hydraulic machine in the right order.',
          kind: 'order',
          items: ['Switch off the pump and lock it out', 'Bleed off the accumulator and support raised loads', 'Verify that the pressure gauge reads zero', 'Start the work'],
          why: 'An accumulator and a raised load hold energy after the pump has stopped. Only when everything is released and supported is it safe.',
        },
      ],
      situation: {
        scene: 'You’re at a metal-forming client. The hydraulic presses need new valves every few months, and maintenance has started buying a more expensive valve brand.',
        ask: 'What do you ask?',
        model: 'What is the oil cleanliness: is there an ISO 4406 target and an oil analysis? How is oil topped up, and are the breathers sealed? What temperature does the oil run at? Most valve failures come from dirty or hot oil, so a better valve in dirty oil fails the same way. Can we send an oil sample and check the filters before buying more valves?',
        rubric: [
          'Asks for oil cleanliness data and a target code',
          'Asks about contamination routes: topping up, breathers, filters',
          'Raises oil temperature and proposes an oil analysis before changing brands',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds how hydraulics makes force, and what usually kills a hydraulic system.',
      terms: [
        { term: 'Directional valve', def: 'A valve that chooses where the oil goes, for example to extend or retract a cylinder.' },
        { term: 'Pressure relief valve', def: 'A valve that caps the system pressure by opening to the tank above a set value.' },
        { term: 'Cylinder speed', def: 'Oil flow divided by piston area.' },
        { term: 'Accumulator', def: 'A vessel that stores oil under gas pressure; it stays pressurised after the pump stops.' },
        { term: 'ISO 4406', def: 'The code for oil cleanliness, three numbers such as 18/16/13; lower is cleaner.' },
        { term: 'Injection injury', def: 'Oil forced under the skin by a fine high-pressure jet; always a medical emergency.' },
      ],
    },
    {
      id: 'eng.power.airsystem',
      gist: 'Measure a compressed air system\'s specific power (kW per m³/min); unloaded running wastes energy, and drying drier than needed costs energy every hour.',
      title: 'Compressed air: compressors, controls and air quality',
      pre: [
        {
          q: 'Demand is a steady half of one compressor’s output. Which setup usually wastes the most energy?',
          options: ['A fixed-speed unit in load/unload', 'A variable-speed unit sized to the demand', 'A base unit plus a variable-speed trim unit', 'A variable-speed unit with a master controller'],
          answer: 'A fixed-speed unit in load/unload',
          why: 'In load/unload the compressor spends much of its time running unloaded, still drawing a good share of its power.',
        },
      ],
      parts: [
        {
          id: 'specific',
          title: 'Specific power',
          teach: [
            'Specific power is the electrical power per unit of air delivered: kW per m³/min of free air at a stated pressure. A good screw compressor at about 7 bar needs roughly 6 to 7 kW per m³/min (US DOE material often assumes about 18 kW per 100 cfm, the same thing). Whole systems are often far worse.\n\nAt 6.5 kW per m³/min one cubic metre costs 6.5 / 60 = about 0.11 kWh, under €0.02 at €0.15. Small per m³, but plants use millions.',
          ],
          ask: ['r3'],
        },
        {
          id: 'unloaded',
          title: 'Unloaded running',
          teach: [
            'Unloaded running is a fixed-speed compressor turning without compressing, waiting for the pressure to drop. It still draws roughly 25 to 35% of its full-load power. A compressor that runs half its hours unloaded wastes a lot.\n\nA VSD compressor, one with a variable speed drive, follows the demand instead. The usual best setup: fixed-speed units running fully loaded for the base, one VSD compressor trimming on top, and a master controller that sequences them.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'receiver',
          title: 'The air receiver',
          teach: [
            'An air receiver is a storage tank after the compressors. It absorbs short peaks, lets the compressors run longer, calmer cycles and keeps the pressure steady.\n\nPressure drop is the other system loss: dryers, filters and thin pipes each take some. DOE guidance says the drop from compressor to point of use should be well under 10% of the compressor pressure. Measure at the compressor and at the far end at the same time.',
          ],
          ask: ['r4'],
        },
        {
          id: 'quality',
          title: 'Air quality and dryers',
          teach: [
            'ISO 8573-1 classes air quality with three numbers: solid particles, water and oil, written like 1.4.1. Water class 4 means a pressure dew point of +3 °C, typical of a refrigeration dryer; class 2 means −40 °C, which needs a desiccant dryer that uses part of the air to regenerate itself.\n\nSpecify what each user needs. Drying the whole plant to −40 °C for one sensitive machine costs energy every hour of the year.',
          ],
          ask: ['r2'],
        },
        {
          id: 'heat',
          title: 'Heat recovery',
          teach: [
            'Most of a compressor’s input becomes heat. Where an air-cooled screw compressor’s warm air heats a space, DOE’s fact sheet calls recovery of 80 to 90% of that heat common; heating water typically recovers 50 to 60%.\n\nISO 11011 describes how to assess a compressed air system. Experts agree on measuring first: log power, flow and pressure for one or two weeks to get the demand profile. A sharp question: “What is our specific power, and how many hours does each compressor run unloaded?”',
          ],
          example: {
            kind: 'faded',
            text: 'A compressor room has two fixed-speed 90 kW screw compressors in load/unload. Two weeks of logging: demand averages 14 m³ per minute, and the two together draw 140 kW on average. That is 10 kW per m³/min. A well-run system with a VSD trim compressor reaches about 7 kW per m³/min, so 98 kW for the same air. They run about 8,000 hours a year. That is 42 kW less: about 336,000 kWh, roughly €50,000 a year at €0.15 per kWh.',
            ask: 'What do you do first: choose the trim compressor or tackle the leaks, and why?',
            reveal: 'Fix the leaks first. Then that 14 m³/min shrinks, and you size the trim compressor on what is left.\n\nOtherwise you buy a machine for air that is no longer needed.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Ten kilowatts per cube. Half that room is running unloaded. Fix the leaks, then one VSD on trim and a controller.”',
      recall: [
        {
          q: 'A compressor room measures 12 kW per m³/min as a whole, while a good screw compressor at 7 bar needs 6 to 7. What is the most likely cause of the gap?',
          options: ['Unloaded running, leaks and poor control cost a lot of power', 'As a whole room, screw compressors simply reach about 12', 'The electricity price in the compressor room is high', 'The kW per m³/min of a room cannot be compared with that of a compressor'],
          answer: 'Unloaded running, leaks and poor control cost a lot of power',
          why: 'A whole room is often well above the value of the compressor itself. The difference sits in unloaded running, leaks, pressure and control; the electricity price plays no part in kW per m³/min.',
        },
        {
          q: 'What does a fixed-speed compressor draw while it runs unloaded?',
          options: ['Nothing, since it only turns without load', 'About its full-load power, all the time', 'About a quarter to a third of full load', 'Only about 5% of its full-load power'],
          answer: 'About a quarter to a third of full load',
          why: 'Unloaded, it still drives the motor and the air end: roughly 25 to 35% of full-load power.',
        },
        {
          q: 'One packaging machine needs very dry air. An engineer proposes a desiccant dryer at −40 °C dew point for the whole plant. What do you ask first?',
          options: ['Which compressor brand fits the dryer best', 'Whether the dryer can be placed outside', 'Whether the plant pressure can go up a bar', 'Which users really need air that dry'],
          answer: 'Which users really need air that dry',
          why: 'A desiccant dryer uses part of the air to regenerate; drying everything for one user wastes energy. A local dryer may do.',
        },
        {
          q: 'System A delivers air at 6 kW per m³/min, system B at 9. The electricity price is the same. What is right?',
          options: ['System B costs about 9% more per m³ of air', 'System B costs about half as much again per m³ of air', 'Both cost the same, they deliver the same air', 'System A costs more, because it is built more efficiently'],
          answer: 'System B costs about half as much again per m³ of air',
          why: 'The cost per m³ follows the specific power: 9 / 6 = 1.5, so half as much again for the same air.',
        },
        {
          q: 'Which statements about an air receiver are right? Choose all that apply.',
          kind: 'all',
          options: ['It dries the air enough for ISO water class 2', 'It absorbs short peaks in demand', 'It replaces the compressor when it fails', 'It lets the compressors run longer, calmer cycles', 'It keeps the pressure stable'],
          answers: ['It absorbs short peaks in demand', 'It lets the compressors run longer, calmer cycles', 'It keeps the pressure stable'],
          why: 'An air receiver is a storage tank after the compressors. It does not dry the air or make more of it; it smooths peaks and keeps the pressure stable.',
        },
        {
          q: 'A plant wants to use the heat of an air-cooled screw compressor to heat water. How much of that heat does that typically recover?',
          options: ['About 10 to 20%', 'About 50 to 60%', 'About 80 to 90%', 'About 100%'],
          answer: 'About 50 to 60%',
          why: 'Heating water usually recovers 50 to 60%; using the warm air itself to heat a room recovers 80 to 90%. Most of what a compressor takes in becomes heat.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for a compressor room in the right order.',
          kind: 'order',
          items: ['Log demand and power over a few weeks', 'Fix the leaks', 'Size the VSD trim compressor on what is left', 'See whether the heat can be recovered'],
          why: 'First measure what you have, then shrink the demand, then choose the machine. Heat recovery comes last, on the hours that remain.',
        },
      ],
      situation: {
        scene: 'At an automotive supplier the compressor room is due for renewal. The vendor proposes three new 110 kW VSD compressors “for redundancy and savings”, based on the nameplates of the old ones.',
        ask: 'What do you ask?',
        model: 'Can we log flow, power and pressure for two weeks first, to see the real demand profile, weekends included? How much of the demand is leakage we can fix before sizing anything? Three VSD units fighting each other save little; a base load unit plus one VSD trim compressor with a master controller may fit better. What specific power does the vendor guarantee at our pressure, and is heat recovery in the offer?',
        rubric: [
          'Asks for a measured demand profile before sizing',
          'Reduces leaks and demand first',
          'Questions the control setup and asks for guaranteed specific power and heat recovery',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what specific power is and why a compressor running unloaded is wasting money.',
      terms: [
        { term: 'Specific power', def: 'Electrical power per unit of air delivered, in kW per m³/min of free air at a stated pressure.' },
        { term: 'Unloaded running', def: 'A fixed-speed compressor turning without compressing; it still draws roughly 25 to 35% of full-load power.' },
        { term: 'VSD compressor', def: 'A compressor with a variable speed drive that matches its output to the demand.' },
        { term: 'Air receiver', def: 'A storage tank in the compressed air system that absorbs peaks and steadies the pressure.' },
        { term: 'ISO 8573-1', def: 'The standard that classes compressed air quality by particles, water and oil, written like 1.4.1.' },
      ],
    },
    {
      id: 'eng.power.fluidsafety',
      gist: 'In hydraulics and pneumatics stored energy must be gone or blocked after isolation: discharge accumulators, hold loads, prove zero pressure.',
      title: 'Fluid power: safe by design, and choosing the actuator',
      pre: [
        {
          q: 'A pneumatic machine is switched off and its main air valve closed. One cylinder still holds a clamp shut. Why?',
          options: ['The PLC still holds the valve output on', 'The compressor keeps running in the background', 'Air trapped behind a valve keeps the pressure', 'The cylinder is spring-loaded to open'],
          answer: 'Air trapped behind a valve keeps the pressure',
          why: 'Closing the supply does not empty the lines and cylinders; trapped air can hold, or suddenly move, a load.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Standards for fluid power',
          teach: [
            'ISO 4413 (hydraulics) and ISO 4414 (pneumatics) give the general rules and safety requirements for fluid power systems. Machine builders use them to meet the EU machinery rules: the Machinery Directive, which the Machinery Regulation (EU) 2023/1230 replaces from 20 January 2027.\n\nThe core ideas: no unexpected movement, a way to isolate and release every source of pressure, components rated for the highest pressure, and protection against hose failure.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stored',
          title: 'Stored energy',
          teach: [
            'Stored energy is what remains after isolation. In fluid power: accumulators, which ISO 4413 expects to discharge automatically or be safely isolated at shutdown; pressure trapped in cylinders behind check valves or closed valves; loads held up by pressure; springs.\n\nA load-holding valve on a cylinder keeps a raised load from dropping if a hose bursts. Locking out and proving zero follows Safety on the floor and in the substation: gauges at zero, loads blocked, then a try.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'dump',
          title: 'Dump valve and soft start',
          teach: [
            'Pneumatic machines need a dump valve: a lockable valve that cuts the supply and vents the air downstream. After a stop, a soft-start valve builds the pressure up slowly, so cylinders that moved during the stop don’t slam to their end positions on restart.\n\nWhat you see on a good machine: one lockable dump valve per machine, clearly marked, and a pressure gauge after it.',
          ],
          ask: ['r5'],
        },
        {
          id: 'whip',
          title: 'Hose whip',
          teach: [
            'A hose whip is the violent lashing of a pressurised hose that bursts or pulls out of its fitting. Restraints, shields and correct routing guard against it.\n\nHoses age even when they look fine. The German DGUV rule 113-020 advises replacing hydraulic hose assemblies after at most six years of use unless the maker says otherwise. Inspect for chafing, kinks, bulges and leaks at the crimped ends; never feel for leaks by hand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'Choosing the actuator',
          teach: [
            'Choosing the actuator: pneumatics is cheap to buy and simple, but runs on the most expensive energy in the plant. Electric actuators cost more but use far less energy for frequent, precise moves. Hydraulics wins for very high forces.\n\nHydraulic power units with a fixed pump often run all shift for short bursts of work; variable-speed pump drives are often reported to cut that energy by a third or more. A sharp question: “What does this motion need: force, speed, positions or holding?”',
          ],
          example: {
            kind: 'faded',
            text: 'A double-acting pneumatic cylinder, 50 mm bore and 200 mm stroke, works at 6 bar gauge, 20 cycles a minute, 4,000 hours a year. It uses about 26,000 m³ of free air a year. At 0.11 kWh per m³ and €0.15 per kWh that is about 2,900 kWh, roughly €430 a year, not counting leaks.',
            ask: 'What does this mean for a line with 40 of these cylinders?',
            reveal: 'That is about €17,000 a year in air, not counting leaks.\n\nAn electric actuator for the busiest cylinders is worth a look.',
          },
          ask: ['r1', 'r3'],
        },
      ],
      said: 'What engineers say: “Isolator off isn’t enough. Dump the air, block the ram, check the gauge reads zero, then try it. And that hose is nine years old.”',
      recall: [
        {
          q: 'The ram of a hydraulic press is raised, and the pump is locked out. What makes it safe to reach under the ram?',
          options: ['Switching off the pump motor at the panel', 'Blocking the ram, proving zero pressure', 'Closing the directional valve by hand', 'Pressing and latching the emergency stop'],
          answer: 'Blocking the ram, proving zero pressure',
          why: 'A raised ram is stored energy: it must be mechanically blocked and the pressure proven released before anyone reaches under.',
        },
        {
          q: 'A packaging line does thousands of fast, precise strokes a day with pneumatic cylinders and small loads. What is most worth looking at?',
          options: ['Whether electric actuators can do it with much less energy', 'Whether hydraulics at 200 bar would be cheaper', 'Whether the cylinders can be given a larger bore', 'Whether the compressor can deliver a higher pressure'],
          answer: 'Whether electric actuators can do it with much less energy',
          why: 'Pneumatics runs on the most expensive energy in the plant. For frequent, precise movements electric actuators use much less energy; hydraulics wins only at very large forces.',
        },
        {
          q: 'On a cylinder that holds a load overhead, which component stops the load from dropping if a hose bursts?',
          options: ['A flow control valve', 'A larger oil filter', 'A pressure gauge', 'A load-holding valve'],
          answer: 'A load-holding valve',
          why: 'A load-holding valve sits on the cylinder and only opens on a pilot signal, so a burst hose cannot drain it.',
        },
        {
          q: 'Why does a pneumatic cylinder use more energy than its own volume suggests?',
          options: ['The piston has to move the rod itself on each stroke too', 'The cylinder always leaks more than a hydraulic cylinder', 'Each filling holds air at several bar, a multiple of the volume in free air', 'The air has to be dried first on every stroke'],
          answer: 'Each filling holds air at several bar, a multiple of the volume in free air',
          why: 'A filling at 6 bar gauge is about 7 times the cylinder volume in free air, and the compressor has to make that air first.',
        },
        {
          q: 'Match each standard or rule with what it covers.',
          kind: 'match',
          pairs: [
            ['ISO 4413', 'Safety requirements for hydraulics'],
            ['ISO 4414', 'Safety requirements for pneumatics'],
            ['Regulation (EU) 2023/1230', 'Replaces the Machinery Directive from 20 January 2027'],
          ],
          why: 'ISO 4413 and 4414 give the rules for fluid power systems; machine builders use them for the EU machinery rules.',
        },
        {
          q: 'Which statements about the dump valve and the soft-start valve are right? Choose all that apply.',
          kind: 'all',
          options: ['The soft-start valve builds the pressure up fully at once', 'The dump valve can be locked', 'It lets the air behind the valve escape', 'The soft-start valve protects the air dryer', 'The soft-start valve stops cylinders slamming to their end position on restart'],
          answers: ['The dump valve can be locked', 'It lets the air behind the valve escape', 'The soft-start valve stops cylinders slamming to their end position on restart'],
          why: 'The valve shuts the supply and lets the air behind it escape. After a stop the soft-start valve builds pressure slowly, so cylinders that moved do not slam.',
        },
      ],
      practice: [
        {
          q: 'Which energy is still left after isolating a hydraulic or pneumatic machine? Choose all that apply.',
          kind: 'all',
          options: ['The amount of oil in the tank of the machine', 'Accumulators still under pressure', 'Pressure trapped in cylinders behind check valves', 'Loads held up by pressure', 'Springs that are compressed'],
          answers: ['Accumulators still under pressure', 'Pressure trapped in cylinders behind check valves', 'Loads held up by pressure', 'Springs that are compressed'],
          why: 'Stored energy is what remains after isolation: accumulators, trapped pressure, raised loads and springs. The oil level is not energy.',
        },
      ],
      situation: {
        scene: 'At a furniture plant an operator was hit by a pneumatic clamp that moved when he reset a jam. The machine was stopped with the emergency stop, and the main air valve was closed. Management asks you to join the investigation.',
        ask: 'What do you look at?',
        model: 'Where could air stay trapped after the main valve closed: between valves and cylinders, in a local tank? Is there a lockable dump valve that vents the machine, and a soft-start valve? Did the jam-clearing procedure require locking out and proving zero, as ISO 4414 and our lockout rules expect, or did it rely on the emergency stop? Then fix the design and the procedure, not only retrain the operator.',
        rubric: [
          'Looks for trapped air and stored energy after the supply was closed',
          'Checks for a lockable dump valve and soft start as ISO 4414 expects',
          'Questions the procedure and the reliance on the emergency stop, and fixes design before blame',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why closing the air or oil supply does not make a machine safe, and what does.',
      terms: [
        { term: 'ISO 4413', def: 'The standard with general rules and safety requirements for hydraulic systems and their components.' },
        { term: 'ISO 4414', def: 'The standard with general rules and safety requirements for pneumatic systems and their components.' },
        { term: 'Stored energy', def: 'Energy left after isolation, such as pressure, springs, charged electronics or a raised load.' },
        { term: 'Load-holding valve', def: 'A valve mounted on a cylinder that keeps a load in place if a hose fails, opening only on a control signal.' },
        { term: 'Dump valve', def: 'A lockable valve that cuts the air supply to a machine and vents the air downstream.' },
        { term: 'Hose whip', def: 'The violent lashing of a pressurised hose that bursts or pulls out of its fitting.' },
      ],
    },
  ],
};
