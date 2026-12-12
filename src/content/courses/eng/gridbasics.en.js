// eng.gridbasics (EN): The electricity grid, 4 topics × 4 levels: power, load and voltage; the grid from high to low; roles, rules and money; congestion and the energy transition.
export default {
  lessons: [
    {
      id: 'eng.gridbasics.basics',
      gist: 'Power is voltage × current and energy is power × time; you pay per kWh, but the grid is built for kW.',
      title: 'Volts, amps, watts and kWh',
      pre: [
        {
          q: 'A typical Dutch household uses about 2,700 kWh of electricity a year. What is its average power over the year?',
          options: ['About 3 kW', 'About 0.3 kW', 'About 30 kW', 'About 2.7 kW'],
          answer: 'About 0.3 kW',
          why: '2,700 kWh spread over the 8,760 hours of a year is about 0.31 kW. The peaks are much higher, and that is what the grid must be built for.',
        },
      ],
      parts: [
        {
          id: 'push',
          title: 'Push, flow and power',
          teach: [
            'Think of a water pipe. Voltage (V, volts) is the pressure: how hard the electricity pushes. Current (A, amperes) is how much flows through, like litres per second. Power (W, watts) is how fast energy is used: voltage times current.\n\nA 2,000 W kettle on 230 V draws about 8.7 A. Why those amperes matter: the more current, the warmer a wire gets. A fuse switches off before the wire gets too hot. Large amounts of power are counted in kilowatts (kW): 1 kW is 1,000 W.',
          ],
          why: [
            'A closed tap with lots of pressure gives no water, and an open tap with no pressure gives none either. Only with pressure and flow together does anything happen. That is why power is pressure times current.',
          ],
          whyMore: [
            'Current is a stream of tiny particles, electrons, moving through the metal. On the way they bump into atoms and give up a little energy as heat. More current means more bumps, so a warmer wire.',
          ],
          simpler: [
            'Think of a bicycle pump. The harder you push, the more pressure; the faster the air flows into the tyre, the more air per second. The work you do depends on both. In electricity the pressure is the voltage, the flow is the current, and together they give the power.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'kwh',
          title: 'kW is not kWh',
          teach: [
            'Energy is power times time, in kilowatt-hours (kWh). Boil that 2 kW kettle for three minutes and it uses about 0.1 kWh.\n\nYour energy bill counts kWh: how much you used in total. The grid looks at something else: how many kW must go through the cable at one moment. A cable must cope with the busiest moment of the year, not the yearly total. Mixing up kW and kWh is the most common mistake in grid discussions.',
          ],
          why: [
            'A cable cannot save up. Room it has left at night cannot be kept for the evening. The busiest minute decides what it must handle, while your bill simply adds everything up.',
          ],
          simpler: [
            'Think of a motorway. The bill is the total number of cars that passed in a year. But whether the road jams depends on how many cars are on it at once in the rush hour. That crowd at one moment is kW; the total over time is kWh.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'ac',
          title: 'Why the grid uses AC',
          teach: [
            'The grid uses alternating current (AC): the voltage swings back and forth 50 times a second, 50 hertz (Hz). A battery and a solar panel give direct current (DC), which flows one way only.\n\nAC won for one reason: a transformer can easily step AC voltage up and down. At heart, a transformer is two coils of wire around an iron core.',
            'Why that is so useful: at a higher voltage you need less current for the same power. Less current means less heat in the wire, so less loss.\n\nThat is why electricity travels long distances at high voltage. Close to your home, a transformer steps it back down to 230 V.',
          ],
          why: [
            'A transformer passes on energy through magnetism, and that only works if the current keeps changing direction. With AC the magnetism builds up and fades again and again, driving current in the second coil. DC does nothing.',
            'Heat in a wire comes from the current, not from the voltage. You can send the same power with high pressure and little current, or low pressure and a lot of current. Pick the first and the wire stays cool.',
          ],
          simpler: [
            'Think of two gears that mesh. Only when one wheel keeps turning does the other follow. A transformer works like that: the changing current in one coil drives the other coil. A current that only flows one way passes on nothing.',
            'Think of a load of sand to move. With one huge lorry you drive once; with a wheelbarrow you go many times and it costs a lot of effort. High voltage is the lorry: little current for the same load, so little heat on the way. Close to home the voltage goes back down.',
          ],
          ask: ['r3'],
        },
        {
          id: 'phases',
          title: 'Three phases',
          teach: [
            'Most of the grid is three-phase: three live wires, the phases, plus a return wire, the neutral. Each phase carries AC, but the three reach their highest point in turn, each a third of a cycle after the other.\n\nBetween a phase and the neutral there is 230 V: that is your socket. Between two phases there is 400 V. Heavy appliances such as a heat pump or a car charger use all three phases. So they get a lot of power without one wire carrying too much current.',
          ],
          why: [
            'With three wires that each peak in turn, one of them is always pushing. The power flows evenly and the work is shared over three wires instead of one thick wire.',
          ],
          whyMore: [
            'Two phases do not peak at the same moment. So the difference between two phases is bigger than between one phase and the neutral. That is where 400 V instead of 230 V comes from.',
          ],
          simpler: [
            'Think of three people turning a crank in turn. Someone is always pushing, so it runs smoothly and nobody has to lift very hard. Three wires that peak in turn work like that. Heavy appliances share the work over all three.',
          ],
          ask: ['r2'],
        },
        {
          id: 'connection',
          title: 'What 3 × 25 A means',
          teach: [
            'A common Dutch house connection is 3 × 25 A: three phases of at most 25 amperes each. The main fuse in the meter cupboard guards that maximum: if the house draws more, it switches off.\n\nWorked out, the house can draw about 17 kVA at once. Grid operators count in kVA (kilovolt-ampere) instead of kW; for a home it is almost the same number.\n\nOlder homes may have 1 × 35 A: one phase, so less room. Normally a house uses only a small part of its maximum.',
            'Where does that power come from? Under the pavement runs a cable that feeds dozens of homes: the low-voltage cable, LV cable for short. It starts in the distribution substation, a small building in the neighbourhood with a transformer inside.\n\nThat transformer steps the medium voltage (MV) of about 10,000 V down to the voltage of your home. Engineers just say LV and MV.',
          ],
          why: [
            'Every wire gets warm from the current through it. So the fuse is fixed at a maximum current per phase. Multiply that current by the voltage of all three phases and you get the maximum power.',
            'High voltage is handy for transport, but too dangerous for appliances at home. So a substation in the neighbourhood brings it down. From that point cables run past the houses, so all houses share the same cable.',
          ],
          simpler: [
            'Think of a shop with doors that only let so many people through at once. The fuse is such a door: it lets a maximum current through per phase. A house with three phases has three doors and can take more than one. When it gets too busy, the door closes.',
            'Think of a big water main under the road with branches to every street. The substation is where the main is set to a gentler pressure for the residential street. From there the pipes run past the houses, and all houses in that street share the same pipe.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peak',
          title: 'The evening peak',
          example: {
            kind: 'worked',
            text: 'A family in Den Bosch uses 2,700 kWh a year, on average only about 0.31 kW. At 18:00 the oven, the kettle and the dishwasher run together: 7 kW in all.\n\nAdd an electric car charging at 11 kW and the house draws 18 kW. That is more than the 17 kVA its 3 × 25 A connection allows, and the main fuse switches off.\n\nThe energy use over the year is modest; the peak is what the cables and fuses must carry.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t look at the kWh, look at the peak. The cable doesn’t care about the annual total.”',
      recall: [
        {
          q: 'A heat pump draws 3 kW and runs 8 hours on a cold day. How much energy does it use, in kWh?',
          number: 24,
          tolerance: 0.5,
          unit: 'kWh',
          hint: 'Energy is power times time: kW times hours.',
          why: 'Energy = power × time = 3 kW × 8 h = 24 kWh.',
        },
        {
          q: 'A house has a 3 × 25 A connection. The resident asks what sets how much it can draw at one moment. What do you say?',
          options: [
            'The kWh the house used last year',
            'The main fuse: 25 A on each of the three phases',
            'The length of the street cable to the house',
            'The number of appliances in the house',
          ],
          answer: 'The main fuse: 25 A on each of the three phases',
          why: 'The main fuse limits the current per phase, and so the power at one moment. The yearly use says how much energy went through in total, not how much can flow at once.',
        },
        {
          q: 'An installer connects a heat pump between two phases instead of between a phase and the neutral. What voltage does it get?',
          options: ['230 V', '110 V', '50 V', '400 V'],
          answer: '400 V',
          why: 'Between a phase and the neutral there is 230 V, your socket. Between two phases there is about 400 V.',
        },
        {
          q: 'A colleague asks why the grid uses alternating current when solar panels make direct current. What is the core of your answer?',
          options: [
            'A transformer can step AC voltage up and down',
            'AC is safer to touch than DC, so homes are wired for it',
            'AC can be stored well in a battery for the evening',
            'Household appliances cannot run on DC',
          ],
          answer: 'A transformer can step AC voltage up and down',
          why: 'With a transformer, power travels at high voltage with little loss and is stepped down again close to home. Batteries in fact store DC.',
        },
        {
          q: 'Match each quantity to what it describes.',
          kind: 'match',
          pairs: [['Voltage', 'The electrical push'], ['Current', 'How much electricity flows through'], ['Power', 'How fast energy is used'], ['Kilowatt', 'A thousand watts']],
          why: 'Voltage pushes, current flows and power is the rate at which energy is used, usually counted in kilowatts of 1,000 W each.',
        },
        {
          q: 'A family has a modest yearly total, but the main fuse switches off at 18:00. Which statements fit? Tick all that apply.',
          kind: 'all',
          options: ['The yearly kWh decides what the main fuse can carry', 'Appliances ran together, so the power at that moment was high', 'The connection allows at most about 17 kVA at one moment', 'A modest yearly total rules out a high peak'],
          answers: ['Appliances ran together, so the power at that moment was high', 'The connection allows at most about 17 kVA at one moment'],
          why: 'A fuse reacts to the power at one moment, not to the yearly total. A modest total can hide a high peak.',
        },
      ],
      practice: [
        {
          q: 'A water pipe at high pressure has just a trickle flowing. Which electrical picture matches?',
          options: [
            'High current with no voltage',
            'Low voltage with a lot of power',
            'High voltage with very little current',
            'High energy with no power',
          ],
          answer: 'High voltage with very little current',
          why: 'Pressure is voltage and flow is current. High pressure with a trickle is high voltage with little current, so the power is low.',
        },
        {
          q: 'A neighbour says: “My heat pump uses 6 kW a year.” What is the best way to put that right?',
          kind: 'best',
          options: [
            'Say it in amperes instead, because that is what the fuse sees',
            'Name the mix-up: kW is power at a moment, a year’s use is energy in kWh',
            'Leave it, because kW and kWh mean the same thing in practice',
            'Ask how many hours it runs, so the figure can be turned into kWh',
          ],
          answer: 'Name the mix-up: kW is power at a moment, a year’s use is energy in kWh',
          close: 'Ask how many hours it runs, so the figure can be turned into kWh',
          why: 'kW is the power at one moment and kWh the energy over time, so a yearly figure must be energy. Asking about the hours helps, but first name the mix-up.',
        },
      ],
      situation: {
        scene: 'You’re in a kick-off at a regional grid operator, the company that runs the cables in your region. A planner says: “This neighbourhood only uses 3 GWh a year (3 million kWh), so there is plenty of room.” A grid engineer frowns.',
        ask: 'What do you ask to understand the engineer’s concern?',
        model: 'Is the limit the energy over the year or the peak at certain moments? If the cables and transformers are built for kW, 3 GWh says little: what matters is the highest load, for example on a cold winter evening. Do we have peak measurements for this area?',
        rubric: [
          'Separates energy (kWh) from power (kW)',
          'Asks about the peak moment rather than the annual total',
          'Asks for peak measurement data',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds the difference between kW and kWh, and why the grid cares about kW.',
      terms: [
        {
          term: 'Voltage',
          def: 'The electrical push, in volts (V); 230 V between a phase and neutral in a Dutch home.',
        },
        {
          term: 'Current',
          def: 'The flow of electricity, in amperes (A); it heats cables and makes fuses switch off.',
        },
        {
          term: 'kW',
          def: 'Kilowatt, 1,000 W: power, the rate of using energy.',
        },
        {
          term: 'kWh',
          def: 'Kilowatt-hour: energy, power × time; what the energy bill charges.',
        },
        {
          term: 'Alternating current',
          def: 'AC: current that changes direction 50 times a second (50 Hz) in Europe; transformers can change its voltage.',
        },
        {
          term: 'Three-phase',
          def: 'Three AC wires that reach their highest point in turn, plus neutral; 230 V phase to neutral, 400 V phase to phase.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.load',
      gist: 'Grid components are rated in kVA; simultaneity is the share of everyone\'s maximum that occurs together, and heat pumps and cars push it up.',
      film: 'eng.gridbasics.load',
      title: 'Capacity, peak load and simultaneity',
      pre: [
        {
          q: 'A street has 100 homes, each with a 17 kVA connection. Roughly what peak did grid planners traditionally expect for the whole street?',
          options: ['1,700 kVA', 'About 850 kVA', 'Zero', 'About 150 kVA'],
          answer: 'About 150 kVA',
          why: 'Homes do not peak at the same time; traditionally about 1.5 kVA per home at the evening peak.',
        },
      ],
      parts: [
        {
          id: 'kva',
          title: 'kVA, kW and power factor',
          teach: [
            'Grid equipment is rated in kVA, apparent power: what a cable or transformer actually has to carry, including a part that only flows back and forth (caused by motors and electronics) and does no useful work. kW is the useful part.\n\nThe ratio kW / kVA is the power factor, usually 0.9 to 1 for homes. A 400 kVA transformer can deliver about 360 to 400 kW.',
          ],
          why: [
            'A cable feels all the current that passes through it, including current that only swings back and forth. That warms it without any useful result. So capacity is given in kVA, because that current is included.',
          ],
          whyMore: [
            'Motors and electronics keep taking in a little energy and giving it back. That energy swings between the appliance and the grid, warms the cable on the way, but never comes out as work.',
          ],
          simpler: [
            'Think of a corridor in an office. People walking from A to B arrive somewhere: that is kW. But some people walk back and forth without getting anywhere, and they block the corridor too. The corridor has to cope with both: that is kVA.',
          ],
          ask: ['r4'],
        },
        {
          id: 'simul',
          title: 'Simultaneity',
          teach: [
            'Simultaneity is the key planning idea: how much of everyone’s maximum happens at the same moment. Not every home uses its maximum at once.\n\nTraditionally planners counted about 1 to 1.5 kVA per home at peak load, the highest load of the year, usually on a winter evening. That is far below the 17 kVA of each connection, and it is why many old LV grids were built relatively light.',
          ],
          why: [
            'People do not live in the same rhythm: one cooks early, another late, and many appliances are never on. So the maximums of all houses do not add up. The grid only has to handle what really coincides.',
          ],
          simpler: [
            'Think of a supermarket. You do not build it for the case that every customer in the area comes at once, but for the busiest rush. The grid works the same: not every house uses its maximum at the same time, so the grid only has to handle what really coincides.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'heatpump',
          title: 'Heat pumps and cars',
          teach: [
            'Heat pumps and electric cars change this. On a cold evening, nearly all heat pumps run at once: simultaneity close to 1. Cars charge after work at up to 11 kW each.\n\nThat is why the yearly kWh of a heat pump says little: the grid feels the evening, not the year.',
          ],
          why: [
            'In a frost all houses want to heat at once, and after work everyone charges the car. The cause is the same for everyone, so the behaviour coincides.',
          ],
          simpler: [
            'Think of a rain shower. When it suddenly pours, everybody grabs an umbrella at once. Cold is the same: in a frost all heat pumps start together. And after work many people plug in their car together. Then the busy moments coincide.',
          ],
          ask: ['r2'],
        },
        {
          id: 'solar',
          title: 'Solar feed-in and voltage',
          teach: [
            'Solar panels add a new peak at midday in the other direction: on a sunny day, every roof feeds power back at the same time. The grid now needs room for peaks it was never designed for.',
            'Too much feed-in raises the voltage at the end of a long LV cable. Above about 253 V (230 V plus 10%, the upper limit in the European voltage-quality standard EN 50160), the inverter, the box that turns the panels’ DC into grid AC, switches off to protect the grid.\n\n“My panels keep switching off” is therefore often a voltage problem, not a broken inverter.',
          ],
          why: [
            'The sun shines on all roofs at once. On a sunny afternoon all panels in the street make a lot of power together, while there is little use. The surplus can only go into the cable, the other way.',
            'Current flows from high to low voltage. If panels push current into the grid, their voltage must be higher than at the substation. If it gets too high, the inverter switches itself off to protect appliances.',
          ],
          simpler: [
            'Think of a rain shower on a street full of water butts. When it rains all the butts fill at once and the water has to go somewhere. The sun is the same: all panels make power together, and what the houses do not use flows back into the grid through the cable.',
            'Think of a garden hose you want to push water back into. You have to push harder than the pressure already there. An inverter also has to set its voltage higher than the grid, so the voltage climbs along the cable. If it gets too high, it stops to be safe.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'argue',
          title: 'What experts argue about',
          teach: [
            'The open question is which simultaneity to assume for heat pumps and chargers. Too low and the grid overloads in the first cold week; too high and streets are dug up years too early. Smart charging, which spreads car charging over the night, can cut the peak a lot, but only if people allow it.\n\nA sharp question: which simultaneity is this plan based on, and where does that number come from?',
          ],
          why: [
            'Nobody knows how many heat pumps and cars will be on at once: it depends on weather, behaviour and new appliances. So the number is a choice, and every choice shifts risk between building too little and too much.',
          ],
          simpler: [
            'Think of a wedding dinner: how many guests will really come? Order for everyone invited and a lot is left over. Order too little and someone goes hungry. The grid is the same: the assumption about who comes at once decides whether you build too tight or too generous.',
          ],
          ask: ['r5'],
        },
        {
          id: 'station',
          title: 'A station gets heat pumps',
          film: true,
          example: {
            kind: 'worked',
            text: 'A distribution substation of 400 kVA feeds 150 homes. The old peak is about 225 kVA, 56% loaded.\n\nNow 50 homes get a heat pump of 3 kW, all running on a cold evening at about 80% of full power: about 120 kVA more. And 40 homes charge a car at 11 kW, with about 30% charging at the same moment: about 132 kVA more.\n\nThe new peak is about 477 kVA, 119% of the transformer. The annual energy grows far less than that: the peak more than doubles.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'What engineers say: “The simultaneity of those heat pumps is close to one. When it freezes, they all run.”',
      recall: [
        {
          q: 'On a sunny noon, 100 homes with solar panels all make more than they use. What does that do at their street’s transformer?',
          options: [
            'Nothing changes at the transformer, because panels just lower the yearly kWh',
            'Power stops flowing, because the panels replace the grid',
            'The transformer switches off to save energy',
            'Power flows back into the grid, a peak in the other direction',
          ],
          answer: 'Power flows back into the grid, a peak in the other direction',
          why: 'The surplus of every roof flows back at the same time: a feed-in peak in the other direction, which the grid was not designed for.',
        },
        {
          q: 'What does simultaneity describe?',
          options: [
            'How many homes in a street have solar panels on the roof',
            'How much of the maximum load occurs at the same moment',
            'How far the voltage drops at the end of a cable',
            'How many years a cable or transformer has been in service',
          ],
          answer: 'How much of the maximum load occurs at the same moment',
          why: 'Planners use it to size cables and transformers below the sum of all connections.',
        },
        {
          q: 'Why do heat pumps hit the grid harder than you might expect from their kWh?',
          options: [
            'They run on direct current, which loads the grid harder',
            'They run mostly in summer, when the grid is already full',
            'On cold evenings almost all of them run at the same time',
            'They feed power back into the grid on cold days',
          ],
          answer: 'On cold evenings almost all of them run at the same time',
          why: 'High simultaneity makes the peak large even if the yearly energy is moderate.',
        },
        {
          q: 'A resident complains that the solar inverter keeps switching off on sunny days. What is a likely cause?',
          options: [
            'The voltage at the end of the LV cable rises above the limit',
            'The smart meter in the meter cupboard is broken and trips it',
            'The panels are dirty, so the inverter overheats and stops',
            'The neighbours’ heat pump draws too much current from the cable',
          ],
          answer: 'The voltage at the end of the LV cable rises above the limit',
          why: 'Inverters disconnect when the voltage goes above about 253 V.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [['kVA', 'What a cable or transformer has to carry'], ['kW', 'The useful part that does the work'], ['Power factor', 'kW divided by kVA, 0.9 to 1 for homes']],
          why: 'kVA is what the equipment carries, kW is the useful part, and the ratio of the two is the power factor.',
        },
        {
          q: 'A planner has to choose the simultaneity for 200 new heat pumps. What is the best reply?',
          kind: 'best',
          options: [
            'Choose a high value to be safe, since an overloaded grid is worse than digging early',
            'Ask where the number comes from, and test the plan with a high and a low value',
            'Use the old planning figure of 1.5 kVA per home, because it has worked for decades',
            'Use the yearly average, because the yearly kWh is the figure we know',
          ],
          answer: 'Ask where the number comes from, and test the plan with a high and a low value',
          close: 'Choose a high value to be safe, since an overloaded grid is worse than digging early',
          why: 'Experts disagree on the number, so the sharp move is to ask for its source and to see how the plan holds up at both ends. A single safe-looking value can still dig up streets years too early.',
        },
        {
          q: 'A neighbourhood goes off gas. Which of these push its evening peak up? Tick all that apply.',
          kind: 'all',
          options: ['Panels that feed back at noon', 'Heat pumps that run together on a cold evening', 'Cars that charge after work at 11 kW a car', 'Many households cooking at 18:00', 'Smart charging that spreads cars over the night'],
          answers: ['Heat pumps that run together on a cold evening', 'Cars that charge after work at 11 kW a car', 'Many households cooking at 18:00'],
          why: 'Heat pumps, evening charging and cooking all land in the same evening hours. Panels make a peak at noon, in the other direction, and smart charging lowers the evening peak.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a quick check in order: can this station take the heat pumps?',
          kind: 'order',
          items: [
            'Take today’s peak of the station',
            'Add the heat pumps on a cold evening',
            'Add the cars that charge after work',
            'Compare the new peak with the transformer’s rating',
          ],
          why: 'Start from the peak of today, add the new loads at their high simultaneity, and only then compare the result with what the transformer can carry.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'Simultaneity is the share of everyone’s maximum that happens at the same ___.',
          accept: ['moment'],
          choices: ['moment', 'voltage', 'year', 'phase'],
          why: 'Not every home peaks at once: simultaneity is about the same moment.',
        },
      ],
      situation: {
        scene: 'You’re in a planning session at a regional grid operator. A municipality wants to take a whole neighbourhood off gas with heat pumps within three years. The planner says the distribution substations are only 50% loaded.',
        ask: 'What do you ask?',
        model: 'Fifty percent at which peak, and under which assumptions? Today’s peak is with gas heating; with heat pumps on a cold evening the simultaneity goes towards 1, and if cars are added the peak may double. Can we recalculate the peak per distribution substation with the planned heat pumps and expected cars, and see which ones go over 100%?',
        rubric: [
          'Questions the current loading as basis for future load',
          'Mentions high simultaneity of heat pumps on cold days',
          'Asks for a recalculation per distribution substation with the new loads',
        ],
      },
      sayIt: 'Explain to a municipal policy officer in 60 seconds why going off gas changes the load on the electricity grid so much.',
      terms: [
        {
          term: 'kVA',
          def: 'Apparent power: what cables and transformers must carry, including the part that does no useful work.',
        },
        {
          term: 'Power factor',
          def: 'Cos φ: the share of the current that does useful work; low on lightly loaded motors.',
        },
        {
          term: 'Simultaneity',
          def: 'The share of everyone’s maximum load that occurs at the same moment.',
        },
        {
          term: 'Peak load',
          def: 'The highest load in a period, which sets the size of the equipment.',
        },
        {
          term: 'Inverter',
          def: 'The box that turns the DC from solar panels into AC for the grid; it switches off when the voltage gets too high.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.voltage',
      gist: 'Along a cable the voltage drops when homes draw power and rises when they feed in; it must stay between 207 and 253 V.',
      title: 'Voltage along the cable: drop and rise',
      pre: [
        {
          q: 'On a sunny afternoon, what usually happens to the voltage at the end of a long street cable with many solar panels?',
          options: [
            'It stays at 230 V, because the substation corrects it',
            'It drops, just as it does on a cold winter evening',
            'It rises, because current flows back to the substation',
            'It disappears, because the inverters relieve the cable',
          ],
          answer: 'It rises, because current flows back to the substation',
          why: 'The panels push current the other way through the cable, so the far end sits higher than the distribution substation.',
        },
      ],
      parts: [
        {
          id: 'drop',
          title: 'Resistance and voltage drop',
          teach: [
            'A cable holds the current back a little. That is called resistance, in ohms (Ω). The longer the cable, the more resistance; the thicker, the less. Think of a long, narrow garden hose: less pressure comes out at the end than at the tap.\n\nIn a cable that pressure is the voltage. Every ampere that flows through the resistance costs a little voltage. That loss is called voltage drop, and it is simple: current times resistance.',
            'An example from a residential street. On a winter evening 150 A flows through a street cable of 400 metres. Along the way the voltage drops by about 12 V.\n\nSo the last home gets not 230 V but about 218 V: lights burn a little dimmer, but everything still works. With a cable twice as long, the loss is twice as large too.',
          ],
          why: [
            'Current is made of tiny particles, electrons, that pass through the metal. They bump into atoms on the way and every bump costs some push. A longer cable means more bumps, a thicker one more room to get past.',
            'A cable twice as long has twice as many atoms in the way, so twice the loss. More current at once means more push lost on the way. That is why the drop is biggest on a winter evening.',
          ],
          simpler: [
            'Think of a crowd that has to pass through a corridor. In a long or narrow corridor people are held up, in a wide one it flows. A cable is such a corridor: the longer and narrower, the more voltage is lost on the way. That loss is current times resistance.',
            'Think of a bucket of water that leaks while you carry it. The further you walk, the emptier it gets. So the last house in a long street gets a little less than the first: about 218 V. For lamps and appliances that is still fine.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'band',
          title: 'The voltage band',
          teach: [
            'Appliances are built for 230 V, but they can cope with some slack. So there is an agreed margin: the voltage band. At every customer the voltage must stay between 207 and 253 V. That is 230 V with 10% slack up or down.\n\nIf the voltage falls below it, a heat pump or motor can start to falter. If it goes above, appliances wear faster and solar inverters switch themselves off.',
            'The ACM, the Dutch regulator of the energy market, sets that band for every grid operator. A short spike is not a breach: the voltage is judged on ten-minute averages, and a small share of those may fall outside the band.\n\nThe room from 207 to 253 V has to be shared by the whole grid. The MV cable, the transformer and the LV cable each take a slice. So a long street cable at the edge of a village has the least left.',
          ],
          why: [
            'Appliances have parts designed for one voltage. Too low, and motors draw extra current and get warm; too high, and insulation and electronics wear out faster. So there is a limit on both sides.',
            'Voltage moves all day with demand, and a short spike does appliances no harm. So the rule uses ten-minute averages. Every part of the grid changes the voltage a little, so they share the room.',
          ],
          whyMore: [
            'A motor delivers a fixed power, and power is voltage times current. With a lower voltage the current must rise to deliver the same. That extra current heats the windings, and so motors falter and wear out.',
            null,
          ],
          simpler: [
            'Think of the tyre pressure of your car. The manual gives no exact figure but a margin. Too soft and the car steers badly, too hard and the tyres wear.\n\nVoltage works the same way: 230 V is the target, anything between 207 and 253 V is fine. Below that appliances falter, above that they wear out or switch off.',
            'Think of a cake that is shared. The whole margin between low and high is the cake. The medium-voltage cable, the transformer and the street cable each take a slice. The last one in line has the least left. A long street cable at the edge of a village has to make do with the smallest slice.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rise',
          title: 'Feed-in turns it around',
          teach: [
            'On a sunny afternoon the current turns around. The panels make more than the homes use, and that surplus flows through the street cable back to the distribution substation. Current flows from high to low voltage, so now the voltage at the end of the cable is higher than at the substation. That is called voltage rise.\n\nHow much higher works out just like the drop: current times resistance. More feed-in or a longer cable therefore gives more rise.',
            'Grid operators often set the voltage at the distribution substation a little above 230 V, for example at 236 V. That is for the winter evening: then the voltage drops along the cable, and this way the last home keeps enough. But on a sunny afternoon the rise already starts at 236 V, and then 253 V is reached quickly.\n\nIn rural areas cables are long. There the voltage often hits its limit before the current does.',
          ],
          why: [
            'Current always flows from high to low voltage. To push current from a roof into the cable, the voltage there must be higher than at the substation. The harder you push, the higher it must be there.',
            'The substation gives a little extra in the evening, because the voltage drops along the cable then. By day that extra is still there, and the panels’ rise comes on top. One fixed setting suits only one situation.',
          ],
          simpler: [
            'Think of a garden hose. With the tap open, the pressure is highest at the tap. Pump water back in at the far end, and the pressure is highest there.\n\nSolar panels do that with current: the voltage at the end of the cable becomes higher than at the substation. More feed-in or a longer cable gives more rise.',
            'Think of a thermostat you turn up in winter because it is cold. That is fine while it stays cold, but on a warm day it gets far too hot. The substation voltage is like that: a high setting helps in the evening, but on a sunny afternoon the voltage soon gets too high.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levers',
          title: 'Four fixes',
          teach: [
            'Against too high a voltage you have four fixes. Engineers call them levers: things you can pull.\n\nOne: a thicker or extra cable. Less resistance, so less rise. But expensive, because the pavement has to be opened.\n\nTwo: set the transformer one position lower. The distribution substation has a switch with a few positions for this, the tap changer. One position lower sets the voltage for the whole street about 2.5% lower. No digging, but on a winter evening the last home keeps less.',
            'Three: set the inverters differently. When the voltage climbs, an inverter can absorb reactive power, current that swings back and forth and delivers no energy but does push the voltage down a little. Or it feeds in less for a while.\n\nFour: the customer. Feed in less, or store the surplus or use it yourself, for example to charge the car.\n\nWhich fix is cheapest differs per street. If the pavement is opened for fibre anyway, an extra cable is suddenly cheap.',
          ],
          why: [
            'The voltage at the end of the cable is the starting point plus the rise. A thicker cable makes the rise smaller, a lower transformer setting lowers the starting point. Both bring the end voltage down, in a different way.',
            'The inverter and the customer tackle the cause themselves: the current flowing back into the cable. Less feed-in means less rise, even if the cable itself does not change. That is why this is often cheaper than digging.',
          ],
          whyMore: [
            null,
            'Besides resistance, a cable also has a kind of sluggishness for AC. Swinging current, reactive power, runs into that and makes the voltage at the end drop a little. That is how the inverter slows the rise without really throwing energy away.',
          ],
          simpler: [
            'Think of a walk to a viewpoint. How high you end up is the height where you start plus the climb on the way. Want to end lower? Start lower: the transformer one step down. Or choose a flatter path: a thicker cable, so less rise.',
            'Think of someone moving a saw back and forth without cutting: effort goes in, nothing comes out. Reactive power is current like that: it swings back and forth without delivering energy. An inverter that lets it flow slows the voltage rise. Or it feeds in a little less for a while.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'field',
          title: 'Current or voltage?',
          teach: [
            'A cable can be full in two ways. Full on current: so much current flows that it gets too warm. Full on voltage: the current is no problem, but at the far end the voltage goes outside the band. Engineers call such a street cable from the distribution substation a feeder.\n\nA common mistake: checking only the current. On paper the cable still has room, while the inverters at the far end are already tripping. That is why engineers ask: “Is this cable full on current, or on voltage?”',
            'How do you know? By measuring. Grid operators hang small meters in distribution substations that log the voltage per cable. Smart meters at homes can also report that the voltage is too high, but not every operator uses those reports yet.\n\nMeasuring everywhere is expensive. So they often start in the streets the complaints come from.',
          ],
          example: {
            kind: 'faded',
            text: 'A street cable of 600 metres feeds 30 homes with solar panels at its far end. The distribution substation is set at 236 V.\n\nOn a sunny afternoon 120 A per phase flows back. Over the full length that current pushes the voltage up by as much as 14 V.',
            ask: 'Is the far end of the cable still within the band, and what do you ask the grid operator?',
            reveal: 'The far end reaches about 250 V: 236 plus 14. In reality a little less, because not every home sits right at the end. It is still within the band, but just 3 V below 253 V. A slightly sunnier day or a few new installations, and the inverters trip.\n\nFirst ask whether there are measurements. Then pick the cheapest fix that works: the transformer one position lower (does the last home keep enough on a winter evening?), an extra cable when the street is opened anyway, or agreements on feed-in. And ask how many more homes want panels.',
          },
          why: [
            'Heat depends on the current. The voltage at the end depends on current times resistance, so on length too. A long cable with little current can leave the band, a short one with a lot of current only gets hot.',
            'A cable does not tell you what its voltage does. It differs per place and moment, and on paper you miss what really arrives. Only a meter shows what a resident gets.',
          ],
          simpler: [
            'Think of a long garden hose. It can fall short in two ways. More water has to pass than it can cope with. Or the hose copes with the water, but at the end the pressure is too low or too high.\n\nFull on current is the first, full on voltage the second. Checking only the current misses the second.',
            'Think of looking for a soft tyre. You cannot just guess, you have to feel it. A cable is the same: on paper it looks fine, until you measure what really arrives. That is why grid operators hang meters, and start where people complain.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “That feeder isn’t full on current, it’s full on voltage.”',
      recall: [
        {
          q: 'The same current flows through two street cables of the same type, one 200 metres long and one 400 metres. What happens to the voltage drop?',
          options: [
            'It stays the same, because the current is the same',
            'It halves on the longer cable, because the current spreads out',
            'It doubles on the longer cable: the resistance grows with it',
            'It disappears, because the transformer corrects it',
          ],
          answer: 'It doubles on the longer cable: the resistance grows with it',
          why: 'Voltage drop is current times resistance, and the resistance of a cable grows with its length. Twice the length gives twice the drop at the same current.',
        },
        {
          q: 'A resident at the end of a long street measures 212 V at his socket on a winter evening and calls the grid operator. What do you say?',
          options: [
            'That is too low: the voltage should be at 230 V',
            'That is allowed: it is within the band of 207 to 253 V',
            'That is too low: below 220 V it is a fault in the cable',
            'That is allowed: down to 184 V is within the band',
          ],
          answer: 'That is allowed: it is within the band of 207 to 253 V',
          why: 'The voltage band is 230 V with 10% slack, so 207 to 253 V. At the end of a long cable on a winter evening, 212 V is low but allowed.',
        },
        {
          q: 'A long rural cable with many solar panels reaches its limit on sunny afternoons, while it is nowhere near too warm. Why?',
          options: [
            'The voltage difference grows with length, even at low current',
            'Solar panels deliver direct current, which heats the cable faster',
            'Rural cables have a higher current limit than city cables',
            'Inverters draw extra current from the grid in the summer months',
          ],
          answer: 'The voltage difference grows with length, even at low current',
          why: 'The voltage difference is current times resistance, and resistance grows with length. A long cable reaches 253 V even at a modest current, long before it gets too warm.',
        },
        {
          q: 'A street cable goes above 253 V on sunny afternoons. Which fix helps without opening the pavement?',
          options: [
            'Laying an extra cable next to the old one in the pavement',
            'Upgrading the main fuses of the homes',
            'Setting the transformer one position lower',
            'Building a bigger distribution substation in the same spot',
          ],
          answer: 'Setting the transformer one position lower',
          why: 'The tap changer lowers the voltage for the whole cable, provided the winter evening still allows it. A cable and a station need digging; bigger fuses do nothing for the voltage.',
        },
        {
          q: 'Inverters trip at the end of long cables in a village. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Ask whether the complaints sit at the ends of long cables',
            'Get voltage measurements per cable',
            'Pick the cheapest fix that works',
            'Check that the winter evening still stays within the band',
          ],
          why: 'First find out whether it is a voltage problem, then measure it, pick the cheapest fix and check that it does not cause a new problem on a winter evening.',
        },
        {
          q: 'On a sunny afternoon, solar roofs feed back along a long street cable. Which of these push the voltage at the far end higher? Tick all that apply.',
          kind: 'all',
          options: ['More roofs on the cable feeding back at the same time', 'Homes on the cable using more of their own power at noon', 'An extra cable next to the old one', 'A transformer set one position higher', 'A longer cable to the last home'],
          answers: ['More roofs on the cable feeding back at the same time', 'A transformer set one position higher', 'A longer cable to the last home'],
          why: 'More feed-in is more current, a higher position makes the rise start higher and a longer cable has more resistance. Homes that use their own power send less back, and an extra cable lowers the resistance.',
        },
      ],
      practice: [
        {
          q: 'Complaints about tripping inverters come from the ends of long cables. What is the best first question?',
          kind: 'best',
          options: [
            'How many panels does the village have in total?',
            'How old is the oldest cable in the village?',
            'Do we have voltage measurements per cable?',
            'Is this cable full on current, or on voltage?',
          ],
          answer: 'Is this cable full on current, or on voltage?',
          close: 'Do we have voltage measurements per cable?',
          why: 'The first thing to settle is which limit is reached, current or voltage, because the fixes differ. Measurements are the next step, once you know what to measure.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'Voltage drop equals current times ___.',
          accept: ['resistance'],
          choices: ['resistance', 'voltage', 'power', 'frequency'],
          why: 'Voltage drop = current × resistance: more current or a longer cable gives more drop.',
        },
      ],
      situation: {
        scene: 'You’re at the grid operator Enexis in a meeting about complaints from a village in Drenthe: many inverters trip on sunny days. A team lead proposes reinforcing all street cables in the village, “because they are full”.',
        ask: 'What do you ask?',
        model: 'Full on current or on voltage? If the complaints sit mainly at the ends of long cables, it is probably voltage rise, and there are cheaper fixes than digging: the transformer one position lower, or a regulating transformer that does this by itself. Are there voltage measurements per cable or reports from smart meters, and what does the winter evening look like if we lower the voltage?',
        rubric: [
          'Separates a current limit from a voltage limit',
          'Names an option without digging, such as the tap changer',
          'Asks for voltage measurements and checks the winter evening',
        ],
      },
      sayIt: 'Explain to a resident in 60 seconds why their inverter trips on sunny days when nothing is broken.',
      terms: [
        {
          term: 'Resistance',
          def: 'How strongly a cable opposes current, in ohms (Ω); grows with length and falls with a thicker cable.',
        },
        {
          term: 'Voltage drop',
          def: 'The loss of voltage along a cable when current flows to the customer: current × resistance.',
        },
        {
          term: 'Voltage band',
          def: 'The margin the voltage at the customer must stay within: 230 V ±10%, so 207 to 253 V.',
        },
        {
          term: 'Voltage rise',
          def: 'The voltage at the end of a cable climbs above the substation’s because customers feed in.',
        },
        {
          term: 'Reactive power',
          def: 'Current that swings back and forth without delivering energy, in kvar; it loads the cables, but can also push the voltage down a little.',
        },
        {
          term: 'Tap changer',
          def: 'A switch on a transformer with a few positions; each position sets the voltage a few percent higher or lower.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.profile',
      gist: 'The load duration curve ranks the quarter-hours from high to low; it shows the exceedance duration and the energy above the limit.',
      title: 'Metering data and the load duration curve',
      pre: [
        {
          q: 'A substation has a peak of 32 MW and a limit of 30 MW. What do you want to know first, before saying it is full?',
          options: [
            'How many MWh the station carries in a year',
            'How old the transformers in the station are',
            'How many hours, and how many MW, it is over',
            'How many customers are connected to the station',
          ],
          answer: 'How many hours, and how many MW, it is over',
          why: 'A peak alone says little: twenty hours slightly over is very different from every winter evening far over.',
        },
      ],
      parts: [
        {
          id: 'quarter',
          title: 'Quarter-hour values',
          teach: [
            'A grid operator usually measures the load of a station per quarter of an hour: the average power over fifteen minutes, a quarter-hour value. A year has 35,040 of them. In substations, the large stations that feed a whole town or region, and in large distribution substations, fixed meters do this.\n\nSmart meters at homes also give quarter-hour values. Because of privacy, the operator may use those only in limited ways, often only added up per street.',
            'Why such a series says more than the peak: you see when the peak falls, how long it lasts and how often it returns. A station that is briefly too full on one cold evening a year has a different problem from one that is too full every weekday at 18:00.',
          ],
          why: [
            'A cable or transformer warms up slowly: a spike of a few seconds does nothing, a quarter of an hour does. So the quarter-hour average is the number that matters. A reading every second would mostly give noise.',
            'One number is a photo, a series is a film. Only with the series do you see whether a peak is a one-off or returns every day. That decides whether the station is nearly full or structurally too small.',
          ],
          simpler: [
            'Think of the odometer on a long drive. You do not note your speed every second, but your average every quarter of an hour. That is enough to see when it was busy. A primary substation does that with load: a number every quarter of an hour, together a whole year.',
            'Think of a weather report. That it was once tropically hot says little. You want to know how often and how long. A station is the same: the highest peak says little, but all quarters together show whether it is one cold evening or every working day.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curve',
          title: 'The load duration curve',
          teach: [
            'You make a load duration curve like this: put all the quarter-hour values of a year in order, from highest to lowest load, and draw them as one line. The busiest quarter-hour is on the left, the quietest on the right. You no longer see when something happened; you do see how often each load occurred.\n\nDraw the station’s limit in as a flat line. Where the curve sits above that line, the station was too full. So one picture shows how many hours, and how far over.',
            'At many stations the curve is very steep on the left: a few percent of the hours sit well above the rest. For a Lean consultant that is a Pareto story: a small share of the time causes the problem.\n\nThat is also the opportunity. If it is only a few hours, flexibility, flex for short, can help: customers who are paid to shift or cut their use in those hours. That can be faster than waiting years for a bigger station.',
          ],
          why: [
            'By sorting you lose when something happened, but you gain how often. That is what counts for the limit: not which day, but how many hours and how far above the line.',
            'A cable cares little about the peak itself, but about how long it stays high. A short, steep peak is cheap to avoid by shifting use, a broad one is not. The curve shows which it is.',
          ],
          simpler: [
            'Think of your school grades of the year. Put them side by side from high to low and draw a line at pass. You see at a glance how many are below it, even if you forget when. The curve shows how many hours the station was above its limit.',
            'Think of a hiking route with one steep climb. Most of it is flat, but that one climb takes all the effort. The peak is like that: a few hours cause the problem. If you can shift those hours a little, a heavier station is not needed.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'numbers',
          title: 'Hours and energy above',
          teach: [
            'Two numbers tell how big the problem is. The exceedance duration: how many hours a year the load is above the limit. And the energy above the limit, in MWh (a thousand kWh): how much electricity has to be shifted or cut in those hours.\n\nAn example. A station is above its limit for 100 hours a year, on average 2 MW over. Then at most about 200 MWh a year has to move: little, compared with what the station carries in a year.',
            'The shape matters too. Short midday peaks from solar panels ask for something different from long winter evenings with heat pumps. A battery that lasts two hours can absorb a midday peak, but not a six-hour evening.',
          ],
          why: [
            'One hour and a hundred hours above the limit call for different solutions. The hours tell you how long to adjust, the MWh how much. Together you see whether shifting is enough.',
            'A battery is like a bucket: it holds only so much. A short, steep moment does not fill it, a long evening does. The shape of the peak decides whether the bucket is big enough.',
          ],
          simpler: [
            'Think of a bucket under a dripping tap. How long it drips and how much per minute together decide whether one bucket is enough. Same here: the hours above the limit and the energy in those hours, in MWh, tell you whether a few customers can absorb it.',
            'Think of a bucket and a rain shower. A short, fierce shower is soon over and fills the bucket only half. A whole rainy day overflows it. A battery that lasts two hours is such a bucket: fine for an afternoon peak, too small for a long evening.',
          ],
          ask: ['r1'],
        },
        {
          id: 'traps',
          title: 'Traps in the data',
          teach: [
            'Metering data can mislead you in four ways.\n\nA mild winter. Heat pumps run less, so the peak looks lower than in a cold winter. Planners therefore convert the measurements to a cold reference day: temperature correction.\n\nA fault. If a neighbouring station fails, the grid operator feeds those customers through your station for a while. That gives a week with a peak that does not normally exist.',
            'Gaps in the data. Missing quarter-hours or a wrongly set meter make the curve unreliable.\n\nPromised, but not yet used. Some customers have already been promised capacity but do not use it yet, for example a factory that is still being built. They are not in the measurement, but they will count later.',
          ],
          example: {
            kind: 'faded',
            text: 'A substation of the grid operator Stedin has a limit of 30 MW. Last year it was above that limit for 400 quarter-hours: about 100 hours. On average it was 1.5 MW too high.\n\nOf those quarter-hours, 120 (30 hours) fall in one week. In that week a neighbouring station failed and the operator fed its customers through this station.',
            ask: 'Is the station structurally over its limit, and what do you ask next?',
            reveal: 'Without the fault week about 70 hours remain, roughly 105 MWh a year above the limit. That is small: if a few customers shift their use in those hours, it is solved for now.\n\nThen ask: was the winter mild, and what does it look like after temperature correction? And how much promised capacity is not yet used? Then you know whether next year’s problem is 70 hours or 300.',
          },
          why: [
            'A measurement says what happened, not what is normal. A mild winter or an outage makes the year different from an ordinary one. Correcting puts it back to the year you must build the grid for.',
            'Data only shows what was measured. What is missing or not yet used is not in it, but the grid will have to deal with it. That makes these two dangerous: you cannot see them.',
          ],
          simpler: [
            'Think of weighing yourself after a holiday. One time on the scale says little: you do not know if it was the holiday. A station is the same: a mild winter or an outage makes the year not ordinary. You convert it to a normal year before you decide.',
            'Think of a restaurant with bookings. The tables are still empty, but the guests have already booked. A factory with promised capacity is such a booking: not in the measurements yet, but the station must have room for it soon.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'future',
          title: 'History and scenarios',
          teach: [
            'Measurements tell you how last year went. But use changes fast: last year’s peak says little about a neighbourhood that gets heat pumps next year. Experts disagree on how far you can still build on the measurements then.\n\nThat is why planners combine measurements with scenarios: a few worked-out expectations, for example fast, middle and slow, for how many heat pumps, cars and solar panels will be added. The measurement is the starting point; the scenario says what comes on top.',
            'A sharp question for a planner: “Show me the duration curve with the limit drawn in, corrected for temperature and faults. And which scenario sits on top of it?”',
          ],
          why: [
            'A measurement looks back, the load looks ahead. Something is coming that is not there yet: heat pumps, cars, panels. A scenario puts that new load on top in advance.',
            'Every demand in the question matches a trap: take temperature and outages out of the data, add the growth. That shows where a plan rests on a weak assumption.',
          ],
          simpler: [
            'Think of a weather forecast for next week. You look at today’s weather, but you know it can change. So a forecast gives scenarios. Planners do the same with the grid: the measurement is the weather now, the scenarios say how it could become with more heat pumps and cars.',
            'Think of a mechanic inspecting your car. A good question is: what did you measure exactly, and what did you already take away? Here you say the same: show the curve with the limit, cleaned for cold and outages, and say which scenario sits on top.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “Take that fault week out and it’s still seventy hours over the limit.”',
      recall: [
        {
          q: 'A planner names only the peak of a station. You also ask how many quarter-hours it was above its limit. What does that number add?',
          options: [
            'It says how old the transformers of the station are',
            'It says for how long the station is over its limit in a year',
            'It says which customers cause the peak of the station',
            'It says what the station cost to build',
          ],
          answer: 'It says for how long the station is over its limit in a year',
          why: 'The peak says how high; the count of quarter-hours says how long. Together they show whether the station is full for a few hours or on every winter evening.',
        },
        {
          q: 'A station is 2 MW over its limit on average, but for just 100 hours a year. How does the flexibility needed compare with what the station carries in a year?',
          options: [
            'Small: only the 2 MW above the limit in those 100 hours has to move',
            'Equal to the yearly energy, because the whole load must be shifted',
            'Large, because a station over its limit needs a full reinforcement first',
            'It depends on the peak, not on the number of hours',
          ],
          answer: 'Small: only the 2 MW above the limit in those 100 hours has to move',
          why: 'The energy above the limit is the hours above the limit times how far over it is. A few hundred MWh is small next to the thousands of MWh the station carries in a year.',
        },
        {
          q: 'A planner puts all of last year’s quarter-hour values in order from high to low, draws them as one line and adds the limit. What can you read from it at a glance?',
          options: [
            'How many hours the station was too full, and how far',
            'On which day of the week the peak usually falls',
            'How old the cables of the station are',
            'How the station’s peak grew over ten years',
          ],
          answer: 'How many hours the station was too full, and how far',
          why: 'Sorting shows how many hours the load was above the limit, and by how much. When it happened is exactly what the sorting removes.',
        },
        {
          q: 'After a fault, a neighbouring station was fed through yours for a week. What do you do with that week when you set the structural peak?',
          options: [
            'Leave it in, because a peak is a peak',
            'Mark it or keep it apart as an exception',
            'Double it, because faults happen more often than they used to',
            'Take that week as the basis, because it shows the real risk',
          ],
          answer: 'Mark it or keep it apart as an exception',
          why: 'The station fed extra customers for a while. For the structural peak you use the normal state, and keep the fault week apart as a stress test.',
        },
        {
          q: 'Put the steps in order to see how far over its limit a station is.',
          kind: 'order',
          items: [
            'Get the quarter-hour values of a year',
            'Sort them from high to low',
            'Draw the station’s limit into the curve',
            'Read off how many hours and how far over',
          ],
          why: 'The curve is built from the quarter-hours, sorted. With the limit drawn in, the hours and the energy above it can be read off.',
        },
        {
          q: 'Which of these can make a load duration curve misleading? Tick all that apply.',
          kind: 'all',
          options: ['The peak sitting on the left of the curve', 'A mild winter that hides the real peak', 'A fault that makes the station feed extra customers for a week', 'Missing quarter-hours or a wrongly set meter', 'Sorting the values from high to low', 'Customers who do not yet use their promised capacity'],
          answers: ['A mild winter that hides the real peak', 'A fault that makes the station feed extra customers for a week', 'Missing quarter-hours or a wrongly set meter', 'Customers who do not yet use their promised capacity'],
          why: 'A mild winter, a fault, missing data and unused promised capacity all make the measured curve differ from the real one. The sorting and the peak on the left are just how the curve is drawn.',
        },
        {
          q: 'A neighbourhood will get heat pumps next year. A planner wants to size the reinforcement on last year’s peak. What is the best reply?',
          kind: 'best',
          options: [
            'Use the highest value of the last ten years, because that is safe',
            'Use last year’s peak itself, because measurements are facts',
            'Combine the measurements with scenarios for the new loads',
            'Take a scenario for the new load instead of the measurements',
          ],
          answer: 'Combine the measurements with scenarios for the new loads',
          close: 'Take a scenario for the new load instead of the measurements',
          why: 'Last year’s peak says little about a neighbourhood that is about to change, and a scenario without measurements has nothing to stand on. Planners combine the two.',
        },
      ],
      situation: {
        scene: 'You’re at the grid operator Liander. A planner shows one number: “Substation North was at 104% last year.” The proposal is a reinforcement that takes seven years, and until then a waiting list for new customers.',
        ask: 'What do you ask?',
        model: 'For how many hours was the station above 100%, and how many MWh was that? Can we see the duration curve, corrected for temperature and for faults? If it is tens of hours, a few flexible customers might shorten the waiting list while the reinforcement runs. And how much promised capacity is not yet in the measurement?',
        rubric: [
          'Asks for hours and energy above the limit, not just the peak',
          'Asks for correction for temperature and faults',
          'Links the picture to flex and to promised capacity',
        ],
      },
      sayIt: 'Explain to a manager in 60 seconds what a load duration curve is and why “104%” is not enough information.',
      terms: [
        {
          term: 'Quarter-hour value',
          def: 'The average power over fifteen minutes; a year has 35,040 of them.',
        },
        {
          term: 'Load duration curve',
          def: 'All quarter-hour or hourly values of a year, sorted from high to low; shows how long the load is above a limit.',
        },
        {
          term: 'Exceedance duration',
          def: 'The number of hours a year the load is above the limit of a cable, transformer or station.',
        },
        {
          term: 'Temperature correction',
          def: 'Converting measured load to a cold reference day, so a mild winter does not underestimate the peak.',
        },
      ],
    },
    {
      id: 'eng.gridbasics.levels',
      gist: 'At equal power, ten times the voltage means a tenth of the current and a hundredth of the losses, so power travels at high voltage.',
      figure: 'eng.gridbasics.levels',
      title: 'Voltage levels and who runs them',
      pre: [
        {
          q: 'A large wind farm connects to the 150 kV grid. Who runs that grid in the Netherlands?',
          options: ['Enexis, Liander and Stedin', 'The energy suppliers', 'TenneT', 'The municipalities'],
          answer: 'TenneT',
          why: 'TenneT runs all grids of 110 kV and higher; regional operators run the lower voltages.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Why high voltage?',
          teach: [
            'Power is voltage times current. For the same power you can therefore choose: high voltage with little current, or low voltage with a lot of current. Think of a garden hose: high pressure with a thin trickle, or low pressure with a thick flow.\n\nCurrent heats a cable, and that heat is lost energy. Double the current and the loss becomes four times as large. Halve it and the loss becomes a quarter.',
            'Make the voltage 10 times as high and the current for the same power becomes 10 times as small. The loss then becomes 100 times as small.\n\nThat is why power travels long distances at very high voltage. Only close to the user does a transformer, a box that steps voltage up or down, lower the voltage.',
          ],
          example: {
            kind: 'worked',
            text: 'A wind farm delivers 100 MW. At 10 kV that would take about 5,800 A, far too much for a normal cable. At 150 kV it is only about 385 A.\n\nThat is 15 times less current, so about 225 times lower losses in the same cable.\n\nThat is why such a wind farm connects to a 150 kV station of TenneT, the national grid operator. A single wind turbine or a small solar park delivers much less and connects to the medium-voltage (MV) grid of the regional operator.',
          },
          why: [
            'Because of the cable’s resistance, a little voltage is lost along the wire, in proportion to the current. That lost voltage times the current is the heat, so the current counts twice: double the current gives four times the heat.',
            'A transformer converts voltage with hardly any loss: what it gains in voltage, the current gives up. Ten times the voltage is a tenth of the current, and because current counts twice, a hundredth of the heat.',
          ],
          simpler: [
            'Think of a hose. High pressure with a thin jet or low pressure with a thick flow can carry equal energy, but the thick flow rubs against the walls and loses more on the way. A cable is the same: better high voltage and little current, because current heats the cable and that heat is lost.',
            'Think of parcels moved far: current is the number of lorries, voltage the load per lorry. Bigger lorries mean fewer lorries, and every lorry costs something on the way. So power travels far at high voltage: little current, so much less heat loss. Close to you a transformer, a box that steps voltage up or down, lowers it again.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'levels',
          title: 'The Dutch voltage levels',
          teach: [
            'The grid is like the road network: motorways for long distances, streets for the last metres. At the top is extra-high voltage (EHV) of 380 and 220 kV, below it high voltage (HV) of 150 and 110 kV.\n\nTenneT, the national grid operator, runs both. The company is owned by the Dutch state. In the trade it is called a TSO (transmission system operator).',
            'Below that comes medium voltage (MV), mostly 10 to 20 kV. It starts at the primary substation, where high voltage is stepped down, and runs through towns and villages to the distribution substations (small stations in the streets) and to large customers such as factories and greenhouses.\n\nAt the bottom is low voltage (LV), 400/230 V: the cables in your street and the connection to your house. Almost every home is on low voltage.\n\nSome regions have an intermediate voltage of 50 or 25 kV between high and medium.',
          ],
          why: [
            'Higher voltage carries power with less loss, but it needs more insulation and distance from houses and people. So the highest voltage serves the long distances and stays out of the street.',
            'The voltage steps down in stages, because each transformer makes one conversion. Every level is built for its job: a lot of power over long distances at the top, little power close to the customer at the bottom.',
          ],
          simpler: [
            'See the grid as roads: motorways for the long distance, streets for the last metres. The biggest connections are called extra-high voltage and high voltage. They are run by TenneT, the state-owned company that runs the national grid. The English word for such an operator is TSO.',
            'Below the motorways come the regional roads and then your own street. Medium voltage is the regional road: from the primary substation through towns and villages to the small stations in the streets. Low voltage is your own street and front door, and almost every home hangs on it.',
          ],
          ask: ['r4', 'r1', 'c0'],
        },
        {
          id: 'dso',
          title: 'Who runs the regional grids',
          teach: [
            'Below TenneT, regional grid operators run the MV and LV grid. In the trade they are called DSOs (distribution system operators). The three large ones are Enexis, Liander and Stedin; smaller ones include Westland Infra, Coteq and Rendo.\n\nEach has a monopoly in its own area. That makes sense: there is only one grid in a street, so you cannot choose an operator.',
            'Enexis runs large parts of the north, east and south. Liander mainly Gelderland, North Holland, Flevoland and Friesland. Stedin mainly South Holland, Utrecht and Zeeland.\n\nThe energy supplier, which you pay your bill to, does not run the grid. It only sells the electricity.',
          ],
          why: [
            'Only one set of cables fits in a street. Competition would mean double cables, so each area has one operator, and that operator ends up as a monopoly.',
            'The supplier and the grid operator do different things: one sells electricity, the other carries it. All suppliers use the same cables, so those cables belong to a party that does not sell electricity itself, so no supplier is favoured.',
          ],
          simpler: [
            'It is like road management: each region has one road manager and you cannot pick another, because there is only one road. In the same way Enexis, Liander and Stedin each run their own area without a competitor. That is why it is called a monopoly.',
            'The road manager builds the road, but the shops sell what is delivered over it. Your grid operator runs the grid in your area in the same way, while your energy supplier only sells the electricity you pay the bill for.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'border',
          title: 'Whose side of the station?',
          teach: [
            'TenneT and the regional operator meet in the primary substation. TenneT runs the HV side. The regional operator runs the MV side, with the MV busbar (the thick bar that all MV cables connect to) and the outgoing cables. Who owns the transformer in between differs per station.',
            'That transformer steps 150 kV down to, say, 20 kV. When it is full, nothing more fits on the MV side, however thick the cables are.\n\nWhen a project stalls, the useful question is: is the limit on TenneT’s HV side or on our MV side, and who has to act?',
          ],
          why: [
            'Each operator runs its own voltage level, and the transformer is where one level turns into the other. So the border runs through the substation: TenneT’s high voltage on one side, the region’s medium voltage on the other.',
            'A transformer can only pass a maximum amount of power, or it gets too hot. All the cables behind it share that one ceiling, so thicker cables make no room when the transformer is full.',
          ],
          simpler: [
            'Think of a border crossing between two countries. The substation holds such a border: on one side TenneT runs things, on the other the regional grid operator. The MV busbar is the thick bar all the regional operator’s cables connect to, like a power strip everything plugs into.',
            'A funnel lets through no more than its narrowest point. The transformer in the substation is such a narrow point. When it is full, thicker cables behind it do not help. So ask: does the limit sit with TenneT or with us?',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “That’s TenneT’s side of the station. We start at the 10 kV rail.”',
      recall: [
        {
          q: 'An operator converts an MV grid from 10 kV to 20 kV. The same power goes over the same cables. What happens to the cable losses?',
          options: [
            'They halve, because the current halves',
            'They stay the same, because the power stays the same',
            'They fall to about a quarter: the current halves and losses follow the current squared',
            'They double, because the voltage doubles',
          ],
          answer: 'They fall to about a quarter: the current halves and losses follow the current squared',
          hint: 'Double the voltage halves the current, and losses go with the square of the current.',
          why: 'Double the voltage halves the current, and the heat lost in a cable grows with the current squared, so the losses fall to about a quarter, not a half.',
        },
        {
          q: 'A colleague says a greenhouse complex is connected “at MV”. At roughly what voltage?',
          options: ['10 to 20 kV', '220 to 380 kV', '230 to 400 V', '110 to 150 kV'],
          answer: '10 to 20 kV',
          why: 'Medium voltage in the Netherlands is mostly 10 to 20 kV, and large customers such as greenhouses can connect to it directly. 230 to 400 V is low voltage, 110 to 380 kV is TenneT’s grid.',
        },
        {
          q: 'In a village in Zeeland, dozens of homes lose power because of a broken street cable. Who has to repair the cable?',
          options: [
            'TenneT, because it runs the cables across the whole country',
            'The energy supplier the village pays its bill to',
            'The municipality, because the street belongs to it',
            'Stedin, the regional grid operator for that area',
          ],
          answer: 'Stedin, the regional grid operator for that area',
          why: 'A street cable is low voltage, and the regional operator runs that grid; in Zeeland that is Stedin. TenneT runs 110 kV and higher, and a supplier only sells the electricity.',
        },
        {
          q: 'A colleague asks why we do not simply send 230 V across the whole country, since high voltage looks a lot more dangerous. What do you answer?',
          options: ['High voltage is safer for people living under the lines', 'At high voltage there is less current, so much less heat is lost in the cables', 'Cables for high voltage are cheaper than cables for low voltage', 'Homes need high voltage for their appliances'],
          answer: 'At high voltage there is less current, so much less heat is lost in the cables',
          why: 'The same power needs less current at a higher voltage, and the loss follows the current squared. That is why power travels at high voltage.',
        },
        {
          q: 'Power from a wind farm travels in steps to a home. Put the voltage levels it passes in order, from the highest to the lowest.',
          kind: 'order',
          items: [
            '380 and 220 kV: extra-high voltage',
            '150 and 110 kV: high voltage',
            '10 to 20 kV: medium voltage',
            '400/230 V: low voltage',
          ],
          why: 'The grid steps down from the extra-high voltage backbone, through high and medium voltage, to the low-voltage cables in the street.',
        },
        {
          q: 'A new colleague asks who runs what. Match each operator to its grid or area.',
          kind: 'match',
          pairs: [
            ['TenneT', 'The grid of 110 kV and higher'],
            ['Enexis', 'Large parts of the north, east and south'],
            ['Liander', 'Gelderland, North Holland, Flevoland and Friesland'],
            ['Stedin', 'South Holland, Utrecht and Zeeland'],
          ],
          why: 'TenneT runs the national grid of 110 kV and higher; the three large regional operators each have their own area for the MV and LV grid.',
        },
        {
          q: 'A greenhouse area wants 20 MW more. The regional operator says: “The 150/20 kV transformer at the substation is full.” What is the best first question?',
          kind: 'best',
          options: [
            'Who is the owner, and does the limit sit on TenneT’s side or on ours?',
            'Can the greenhouses simply lay thicker cables in their own street?',
            'Can TenneT build a new 380 kV station next to the greenhouses?',
            'Can the supplier buy more kWh for the area?',
          ],
          answer: 'Who is the owner, and does the limit sit on TenneT’s side or on ours?',
          close: 'Can TenneT build a new 380 kV station next to the greenhouses?',
          why: 'First find out on whose side the limit sits and who has to act. A new 380 kV station may be needed in the end, but it is a long way from the first question. Thicker cables do not help when the transformer is full, and kWh from a supplier are not the issue.',
        },
      ],
      practice: [
        {
          q: 'A colleague describes the medium-voltage grid in the Netherlands. Which statements are true? Tick all that apply.',
          kind: 'all',
          options: ['Homes connect to it directly', 'It runs from the substations through towns and villages to the street stations', 'Large customers such as factories and greenhouses can connect to it directly', 'TenneT runs it', 'The regional grid operators run it'],
          answers: ['It runs from the substations through towns and villages to the street stations', 'Large customers such as factories and greenhouses can connect to it directly', 'The regional grid operators run it'],
          why: 'MV carries power from the substations to the street stations and to large customers, and the regional operators run it. Homes sit on the low-voltage cables, and TenneT runs 110 kV and higher.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a meeting about a new industrial area. Someone says: “We just need a bigger cable from the TenneT station.” A colleague mentions the 150/20 kV transformer.',
        ask: 'What do you ask to make sense of it?',
        model: 'Which part is ours and which is TenneT’s: does the station have room on the 20 kV side, or is the 150/20 kV transformer itself the limit? If the transformer is full, a bigger cable from the station does not help, and we need TenneT involved. Who talks to TenneT about this?',
        rubric: [
          'Separates TenneT’s high-voltage side from the regional MV side',
          'Asks where the actual limit is: cable or transformer',
          'Asks who coordinates with TenneT',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds the Dutch voltage levels and who runs which.',
      terms: [
        { term: 'TenneT', def: 'The national grid operator, owned by the Dutch state. TenneT runs the big connections of 110 kV and higher across the whole country.' },
        { term: 'High voltage', def: 'In the Netherlands 110 and 150 kV, plus extra-high voltage of 220 and 380 kV. The motorways of the grid, all run by TenneT.' },
        { term: 'Medium voltage', def: 'MV: mostly 10 to 20 kV. Runs from the substation through towns and villages to the street stations and large customers, and is run by the regional operators.' },
        { term: 'Low voltage', def: 'LV: 400/230 V. The cables in the street and the connection of a home.' },
        { term: 'DSO', def: 'Distribution system operator: the company that runs the MV and LV grid in an area, such as Enexis, Liander or Stedin. It has a monopoly there and does not sell electricity itself.' },
      ],
    },
    {
      id: 'eng.gridbasics.path',
      gist: 'The primary substation steps 150 or 110 kV down to MV; MV rings feed local substations, which feed street cables at 400 V.',
      film: 'eng.gridbasics.path',
      title: 'From substation to socket',
      pre: [
        {
          q: 'An MV cable runs in a loop from the substation past about 15 distribution substations and back. How is that loop usually operated?',
          options: ['Open at one point, so each half is fed from one side', 'Closed, so each distribution substation is fed from both sides at once', 'Each distribution substation fed by its own cable from the substation', 'Only during peak hours; outside them the ring is off'],
          answer: 'Open at one point, so each half is fed from one side',
          why: 'A ring is built as a loop but run open, so after a fault the open point can be closed to restore supply.',
        },
      ],
      parts: [
        {
          id: 'substation',
          title: 'The substation steps it down',
          teach: [
            'Power arrives from TenneT at a substation: a fenced site where large transformers step the voltage down from 150 or 110 kV to 10 or 20 kV. From its MV busbar, a thick copper bar that all cables connect to, MV cables leave in many directions.\n\nThe substation is where the national and regional grids meet, and where the capacity for a whole town or region is often decided.',
          ],
          why: [
            'The grid branches from a few large connections into many small ones. One transformer feeds many cables at once through the MV busbar, so its capacity limits everything behind it.',
          ],
          simpler: [
            'See it as a large parcel distribution centre: the lorries from the motorway (high voltage) arrive and the parcels leave on smaller vans to all neighbourhoods. In the substation large transformers bring the voltage down. The MV busbar is the thick bar that all outgoing cables hang on. The capacity of a whole city is often fixed here.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ring',
          title: 'Rings with an open point',
          teach: [
            'MV cables are laid in rings: a cable leaves the substation, passes a series of distribution substations and returns. The ring is run open at one point, the normally open point, so each half is fed from one side only; a closed ring would need more complex protection to locate faults.\n\nAfter a cable fault, operators isolate the damaged section and close the open point, so most customers are back on supply while the cable is repaired.',
          ],
          why: [
            'A loop gives each substation two routes. Keep it open and the current always comes from one side, so a fault is easy to find. If a section fails, you close the open point and the other side feeds it.',
          ],
          whyMore: [
            'Protection is an automatic switch that cuts the current when there is a fault. In a closed ring, current flows to a fault from two sides, and each switch has to decide whether it or its neighbour should trip. One feeding direction keeps that simple.',
          ],
          simpler: [
            'Think of a ring road closed at one point, the normal open point, so that each half is reachable from one side. The protection, the automatic system that finds a fault and cuts the current, has an easier job this way. When a stretch fails, it is isolated and the power comes from the other side.',
          ],
          ask: ['r4'],
        },
        {
          id: 'street',
          title: 'The distribution substation',
          teach: [
            'The distribution substation is the small brick building or green cabinet in your street. Inside: MV switchgear (the switches) for the ring, a transformer from 10 kV to 400 V, typically 400 or 630 kVA (older ones 250, some new ones 1,000), and an LV rack with fuses for each outgoing street cable.\n\nIn office buildings and at large customers, the MV equipment often sits in a separate MV room.',
            'Planners count about 2 kVA of peak load per home, so a 630 kVA transformer feeds roughly 300 homes before any margin for growth.\n\nHeat pumps and electric cars raise that peak, which is why street stations are a common bottleneck.',
          ],
          why: [
            'The transformer brings the voltage down to what a home can take. The fuses on each street cable make sure a fault or overload in one street switches off only that street.',
            'A transformer is full when the homes behind it ask for more than it delivers. The number per home is an average peak, as not every home peaks at once. Heat pumps and cars raise it, so fewer homes fit.',
          ],
          simpler: [
            'The distribution substation, or neighbourhood transformer, is the small building or green cabinet in your street. Inside are a transformer and an LV rack: a rack with a fuse for each street cable, like the fuse box at home. kVA (kilovolt-ampere) is the most the transformer can deliver, like horsepower for an engine.',
            'Planning works like a bus: a bus has a fixed number of seats and you work out how many people must fit at rush hour. Planners count on 2 kVA per home at the peak. A 630 kVA transformer then feeds roughly 300 homes. Heat pumps and cars make the peak higher, so the room tighter.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'connection',
          title: 'Up to the meter',
          teach: [
            'From the distribution substation, LV cables run along the streets, each feeding dozens of homes. A connection cable runs to each house and ends at the main fuse, the fuse that protects the whole connection, and the meter in the meter cupboard.\n\nUp to and including the meter, it belongs to the grid operator; everything after it belongs to the owner.',
          ],
          why: [
            'The meter measures and bills what the grid delivers, so that is where responsibility ends. The main fuse protects the connection; what lies behind it is the customer’s own installation.',
          ],
          simpler: [
            'See your home as a house on a street: the LV cable is the street for dozens of homes, the connection cable the path to your front door. It ends in the main fuse, the protection for the whole connection, by the meter. Everything up to and including the meter belongs to the grid operator, the rest to you.',
          ],
          ask: ['r3'],
        },
        {
          id: 'field',
          title: 'Switching by hand or remotely',
          teach: [
            'What you see in the field: in many places the open point is still switched by hand, so a technician first drives to the station. Newer stations get remote control and fault indicators, small devices that show which section the fault current passed. That is why restoring supply takes 30 minutes in one area and 2 hours in another.\n\nA sharp question: where is the open point, and can we switch it remotely?',
          ],
          example: {
            kind: 'worked',
            text: 'A house in Tilburg: TenneT delivers at 150 kV to the substation, where two 150/10 kV transformers feed a 10 kV busbar. A 10 kV cable leaves in a ring past 12 distribution substations.\n\nStation number 7 has a 400 kVA transformer and six LV cables; one of them runs down the street, feeding 35 homes. The house’s connection cable ends at a 3 × 25 A main fuse.\n\nIf the ring cable between stations 6 and 7 fails, operators open switches at both ends of that section and close the normally open point, and station 7 is back on from the other side.',
          },
          film: true,
          why: [
            'After a fault you first have to know where it is, and then move the open point. Indicators point out the section and remote control switches without driving. Without those two, an engineer searches and drives, and that takes hours.',
          ],
          simpler: [
            'A barrier on a ring road: at many stations an engineer has to drive there first to operate it by hand. Newer stations have remote control and little boxes that show which stretch the fault current ran through, like a smoke detector showing which room is burning. Ask: where is the open point, and can we switch it remotely?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We back-fed station 7 from the other half of the ring. The faulty section is switched out.”',
      recall: [
        {
          q: 'A new housing estate has a distribution substation with a 400 kVA transformer. Planners count 2 kVA of peak load per home. How many homes can it feed at most, without any margin for growth?',
          number: 200,
          tolerance: 5,
          unit: 'homes',
          hint: 'Divide the transformer’s capacity by the peak per home.',
          why: '400 / 2 = 200 homes, before any margin for growth.',
        },
        {
          q: 'A technician opens the distribution substation in a residential street. What does he expect to find inside?',
          options: ['A 150/10 kV transformer with its own high-voltage busbar', 'A small power plant that supplies the street itself', 'MV switchgear, a 10 kV/400 V transformer and LV fuses', 'A row of meters for the homes, without a transformer'],
          answer: 'MV switchgear, a 10 kV/400 V transformer and LV fuses',
          why: 'The distribution substation steps MV down to LV and spreads it over the street cables.',
        },
        {
          q: 'On a map you want to show where TenneT’s national grid passes into the regional grid. Where is that handover?',
          options: ['At the house meter', 'At the substation', 'At the distribution substation', 'At the power plant'],
          answer: 'At the substation',
          why: 'The substation steps 150 or 110 kV down to MV, where the regional operator takes over.',
        },
        {
          q: 'A resident asks up to where the grid operator is responsible for his house connection. What do you say?',
          options: ['The street cable', 'The distribution substation', 'The first socket in the house', 'Up to and including the meter'],
          answer: 'Up to and including the meter',
          why: 'The connection and meter belong to the grid operator; the installation after it to the owner.',
        },
        {
          q: 'A cable on an MV ring fails. Put what happens next in order, first to last.',
          kind: 'order',
          items: [
            'A fault takes out one section of the ring',
            'Operators switch the damaged section free',
            'Operators close the normally open point',
            'Customers are back on supply while the cable is repaired',
          ],
          why: 'The damaged section is isolated first, and then the open point is closed so the other side of the ring feeds the rest. The repair can take its time.',
        },
        {
          q: 'A grid operator wants customers back on supply faster after an MV cable fault. Which measures help? Tick all that apply.',
          kind: 'all',
          options: ['A ring with a normally open point that can be switched', 'Remote control of that switch, so nobody has to drive to the station first', 'A thicker LV cable in the streets', 'A larger transformer in the distribution substations', 'Fault indicators that show which section the fault current passed'],
          answers: ['A ring with a normally open point that can be switched', 'Remote control of that switch, so nobody has to drive to the station first', 'Fault indicators that show which section the fault current passed'],
          why: 'Restoring supply is about finding the faulty section and switching around it quickly. The size of the LV cable or the transformer does not change that.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A team wants to improve how fast customers get power back after an MV fault. They show restoration times of 2 to 3 hours in some areas and 30 minutes in others.',
        ask: 'What do you ask about the grid structure?',
        model: 'In the slow areas, is the MV grid built as rings with an open point that can be switched, or are there radial cables, single feeds without a second route? And where can switching be done remotely, and where does a technician have to drive to the station first? The difference may be in the grid structure and travel time, not in the people.',
        rubric: [
          'Asks whether there is a ring with a switchable open point',
          'Asks about remote versus manual switching',
          'Looks at structure and travel time before blaming the teams',
        ],
      },
      sayIt: 'Explain to a family member in 60 seconds how electricity gets from a substation to their socket.',
      terms: [
        { term: 'Substation', def: 'Fenced station where TenneT’s 150 or 110 kV is stepped down to medium voltage (10 to 20 kV). The national and regional grids meet here.' },
        { term: 'Normally open point', def: 'The switch that is kept open in an MV ring, so each half is fed from one side. After a fault you close it to put customers back on supply from the other side.' },
        { term: 'Distribution substation', def: 'The small brick building or green cabinet in the street. Steps MV down to 400/230 V for the street cables.' },
        { term: 'MV room', def: 'A room with MV equipment in a building or at a large customer, instead of a separate distribution substation in the street.' },
        { term: 'Main fuse', def: 'The fuse at the end of the house connection. It switches off when the home draws more than the connection can take, for example more than 3 × 25 A.' },
      ],
    },
    {
      id: 'eng.gridbasics.balance',
      gist: 'The grid stores nothing: production must equal consumption every second, and the 50 Hz frequency shows whether it does.',
      title: 'Balance and frequency',
      pre: [
        {
          q: 'Somewhere in Europe a large power plant suddenly trips. What do you notice first across the whole European grid?',
          options: ['The voltage in your socket briefly doubles', 'The frequency dips slightly below 50 Hz', 'The distribution substations in the Netherlands switch off at once', 'The electricity price rises in the same second'],
          answer: 'The frequency dips slightly below 50 Hz',
          why: 'There is suddenly less production than consumption; the spinning generators slow down and the frequency falls, across the whole connected grid at once.',
        },
      ],
      parts: [
        {
          id: 'frequency',
          title: 'Frequency shows the balance',
          teach: [
            'You do not store electricity in the grid itself. Every second, as much power must be made as is used: that is called balance. It is like a pack of cyclists: as long as everyone pedals equally hard, the pack stays together.\n\nThe sign of balance is the frequency: how many times per second the AC voltage swings back and forth, 50 Hz across continental Europe. All generators from Portugal to Poland are coupled and spin in time with that 50.',
            'When more is used than produced, the generators are loaded harder. They spin a little slower, and the frequency falls, like a pack of cyclists coming to a hill. With too much production it rises.\n\nOn an ordinary day it moves by hundredths of a hertz. At 49.95 there is slightly too little production.',
          ],
          why: [
            'A cable is not a tank. Electricity that is generated has to be used somewhere at the same moment, because nothing in the grid can hold it. So production and use must match every second.',
            'Generators turn in step with the grid. If users draw more energy than the plants supply, the shortfall comes out of the generators’ spinning motion. They slow down and the frequency drops.',
          ],
          whyMore: [
            null,
            'A large generator has a heavy spinning shaft full of motion energy. That energy is released when the grid comes up short, at the cost of speed. So frequency is a direct meter of shortage or surplus.',
          ],
          simpler: [
            'Electricity is not stored: what you use now is made now. Picture all generators as cyclists tied together. The frequency, 50 Hz, is their speed: how fast the alternating voltage swings back and forth. Production is the pedalling, use the wind and hills that slow them. If they match, the speed stays the same. This holds across continental Europe.',
            'When more is used than made, it slows the cyclists down like a climb: the generators are loaded harder and turn a little slower. The frequency then drops. With too much production it rises. A reading of 49.95 therefore means: slightly too little production.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reserves',
          title: 'Who guards the balance',
          teach: [
            'In the Netherlands TenneT is also the system operator: besides the high-voltage grid it guards the balance. It does that not with power plants of its own but with bought reserve power: producers, batteries and large consumers that signed up in advance to supply more or less on call, and are paid for it. Three layers step in one after another.',
            'The first layer is FCR (frequency containment reserve): reserve that reacts automatically within seconds, without anyone deciding, like your reflex when you stumble. FCR keeps the deviation small but does not bring the frequency back.\n\nThen comes aFRR (automatic frequency restoration reserve): reserve that TenneT steers automatically, within minutes. It brings the frequency back to 50 Hz.\n\nFor a longer deviation comes mFRR (manual frequency restoration reserve): an operator at TenneT calls up the power by hand. That takes longer, about 15 minutes at most.',
          ],
          why: [
            'A deviation can come at any moment and in either direction. So TenneT keeps reserve power on hand that can go up and down, and pays parties to be available, even if nothing turns out to be needed.',
            'The layers follow time. First the frequency must stop falling, which only an automatic, instant response can do. Then there is time to steer back to 50 Hz, and for a long deviation, to call power by hand.',
          ],
          simpler: [
            'TenneT keeps the grid balanced like a coach with substitutes ready. Producers, batteries and large consumers have signed up in advance and are paid to deliver more or less on call. Three layers step in one after another, from fast to slow.',
            'Three layers, from reflex to manual work. The first, FCR, steps in automatically within seconds, like your reflex when you stumble: it keeps the deviation small but restores nothing. The second, aFRR, brings the frequency back to 50 Hz automatically within minutes. The third, mFRR, is manual: an operator calls up power, up to about a quarter of an hour.',
          ],
          ask: ['r4'],
        },
        {
          id: 'brp',
          title: 'The balance responsible party',
          teach: [
            'Every connection falls under a balance responsible party (BRP): a company, often the energy supplier. Before 2026 it was called the programme responsible party; older documents still use that name. The day before, the BRP tells TenneT how much its customers will use and its producers will supply: the programme.\n\nCompare it to a booking for 20 guests when 26 turn up: the kitchen has to step in at the last moment.',
            'When reality differs from the programme, that is imbalance. The BRP then pays the imbalance price: what the reserve power TenneT uses for it costs. That is how the market feels what balancing costs.\n\nBalance is about the whole country, congestion about one place: a cable or transformer that is full. A grid can be in balance and still be full in one place, like enough water in the country but one pipe that is too narrow.',
          ],
          why: [
            'Without a programme given in advance, TenneT can only react once the deviation has happened. If the grid knows beforehand what everyone expects to do, only the difference between plan and reality needs correcting.',
            'Whoever deviates makes TenneT use reserve, and reserve costs money. TenneT passes those costs on to the party that was out of balance. Without that price, nobody has a reason to make their programme accurate.',
          ],
          whyMore: [
            null,
            'Balance is about whether the total amount adds up; congestion is about whether it fits through the right cable. Even with enough electricity in the country, a cable in one place can only carry so much. They are two separate limits.',
          ],
          simpler: [
            'It is like a school ordering lunches the day before. The balance responsible party (BRP), often the energy supplier, tells TenneT how much power its customers will use and its producers will deliver: the programme. If that turns out wrong, someone has to step in at the last moment.',
            'An order that turns out wrong: if reality differs from the programme, the BRP pays for TenneT stepping in, the imbalance price. Balance is about the whole country. Congestion is about one place where a cable or transformer is full: there can be plenty of water in the country and still one pipe too narrow in one place.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'disturb',
          title: 'Large disturbances and inertia',
          teach: [
            'What do the European operators plan for when things go wrong? The loss of 3,000 MW at once, such as two large power plants tripping in the same second. That is the reference incident, and the FCR has been made big enough for Europe to cope with it.\n\nIf the frequency still falls far, to around 49 Hz, parts of the consumption are switched off automatically: load shedding. An emergency brake: better a few neighbourhoods without power for a while than the whole grid.',
            'Inertia helps too. Generators are heavy spinning masses, like a heavy flywheel that does not stop at once. When production drops out, that mass slows the fall of the frequency. That buys the reserves a few seconds.\n\nSolar and wind connect through inverters and do not spin along. The more solar and wind, the less inertia, and the faster the frequency changes after a hit. Grid operators are still looking for answers, such as batteries that step in extremely fast.',
          ],
          why: [
            'Reserves are sized for the largest loss you can reasonably expect. If things still go further wrong, you would rather switch off some use than let the frequency fall so far that power plants disconnect themselves and the shortage grows.',
            'A spinning mass wants to keep spinning, like a flywheel. If production drops out, that mass briefly supplies energy and its speed falls slowly. An inverter is electronics with no spinning mass, so it brakes nothing.',
          ],
          simpler: [
            'Europe is prepared for the worst normal accident: losing 3,000 MW at once, like two large plants in the same second. The fast reserve is sized for that. If the frequency still falls to about 49 Hz, part of the demand is switched off automatically, an emergency brake: better a few neighbourhoods dark for a while than the whole grid.',
            'Inertia is like a heavy flywheel: a heavy mass keeps turning for a moment and slows a fast drop. Generators are such heavy masses. Solar and wind connect through inverters and do not do this. The more solar and wind, the faster the frequency changes after a shock.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'local',
          title: 'Balance and the regional grid',
          teach: [
            'For a regional grid operator, balance matters in two ways. The first is grid losses. Every grid loses a few percent of what it carries as heat in cables and transformers, like a leaking garden hose. The grid operator buys that electricity itself.',
            'The second is flex: consumption or production you can shift, such as a battery that charges or discharges when it suits. A battery that helps TenneT with the balance can cause congestion locally if it charges at the wrong moment.\n\nA sharp question: “Who is this battery steered for: the market, TenneT or our local grid?”',
          ],
          example: {
            kind: 'faded',
            text: 'On a sunny Sunday in May the Dutch solar panels make more power than the country uses. The imbalance price turns negative: whoever takes power gets paid, and whoever produces pays.\n\nAt the same time a regional grid operator sees a 10 MW battery in an area full of solar parks start charging at full power.',
            ask: 'Is that battery good or bad news for the local grid, and what do you ask?',
            reveal: 'There is too much production: TenneT calls on reserves to turn production down, and the negative price pays parties to take more or produce less. The battery helps the national balance. The frequency hardly moves: a surplus in the Netherlands spreads over the whole European grid.\n\nLocally the moment counts. In an area full of solar parks it is busiest around noon, because that is when the parks feed in. A battery that charges then takes in power that would otherwise load the busy cable: good news. If the same battery charges at full power at 18:00 in an area with an evening peak in demand, it is bad news. So ask what agreements there are about the charging moment.',
          },
          why: [
            'Current through a cable heats it, and that heat is energy that never reaches the customer. Someone has to replace that loss: the grid operator, by buying extra electricity.',
            'A battery responds to the signal it follows. That signal is a shortage across the whole country, and it does not show whether charging fits the local cable. That cable has its own ceiling, separate from national balance.',
          ],
          simpler: [
            'A grid loses a few percent of what it carries. Cables and transformers get warm, like your phone charger, and that heat is power that disappears. These are grid losses. The regional grid operator has to buy that power itself, in every grid.',
            'Flex is demand or production you can shift, like a battery that charges when it suits you. One battery can have several bosses: the market, TenneT or the local grid. If it charges at the wrong moment it can help TenneT but make the local cable busier. So ask: who is it steering for?',
          ],
          ask: ['r2', 'r6'],
        },
      ],
      said: 'What engineers say: “Nationally everything is in balance, but this transformer gets nothing out of that.”',
      recall: [
        {
          q: 'The screen in TenneT’s control room shows 49.95 Hz. What does that tell you?',
          options: ['There is slightly too much production for the consumption', 'The voltage in the LV grid is 5% too low everywhere', 'There is slightly too little production for the consumption', 'A cable somewhere in the MV grid is overloaded'],
          answer: 'There is slightly too little production for the consumption',
          why: 'Below 50 Hz the generators slow down: demand is slightly larger than supply, and the reserves step in. You do not see an overloaded cable in the frequency, because it is the same across the whole grid.',
        },
        {
          q: 'An energy supplier told TenneT that its customers will use 500 MWh together tomorrow. It turns out to be 560 MWh. What happens?',
          options: ['Nothing, because the frequency absorbs the difference by itself', 'The regional grid operator buys the difference and passes the cost on later', 'The supplier’s customers get less power that day', 'The supplier pays for the deviation: the imbalance price'],
          answer: 'The supplier pays for the deviation: the imbalance price',
          hint: 'Whoever deviates from its own programme bears the cost of stepping in.',
          why: 'A supplier is often the balance responsible party (BRP). Deviating from the programme is imbalance, and the BRP pays the imbalance price. The difference is absorbed, but with reserves that cost money, and the BRP pays for that.',
        },
        {
          q: 'A regional grid carries 20,000 GWh per year to its customers and loses 3.5% on the way. How many GWh does the grid operator have to buy to cover that?',
          number: 700,
          tolerance: 5,
          unit: 'GWh',
          hint: 'Take the stated percentage of the volume carried.',
          why: '20,000 GWh × 0.035 = 700 GWh.',
        },
        {
          q: 'Nationally there is enough production for the consumption, but a transformer in an industrial area is full. How can that be?',
          options: ['Balance is national, congestion is local', 'A full transformer means national production is too low', 'As long as the balance is right nationally, a transformer cannot be full', 'A full transformer makes the frequency drop in the industrial area'],
          answer: 'Balance is national, congestion is local',
          why: 'Production and consumption can be equal nationally while one cable or transformer cannot carry the power between them. The frequency says something about the whole grid, not about one cable.',
        },
        {
          q: 'After a large power plant trips, reserves step in. Put them in order of how fast they react, from the fastest to the slowest.',
          kind: 'order',
          items: [
            'FCR: automatic, within seconds',
            'aFRR: automatically steered, within minutes',
            'mFRR: called on for longer deviations',
          ],
          why: 'FCR catches the deviation within seconds, aFRR takes over within minutes and mFRR is called on for longer deviations, until the frequency is back at 50 Hz.',
        },
        {
          q: 'A colleague says: “If the coal and gas plants are gone and everything is solar and wind through inverters, the frequency gets more sensitive.” What is the reason?',
          options: [
            'Inverters let the frequency rise above 50 Hz',
            'They do not give inertia by themselves, so the frequency can change faster after a disturbance',
            'They cannot supply reserve power',
            'They switch off as soon as the frequency deviates from 50 Hz',
          ],
          answer: 'They do not give inertia by themselves, so the frequency can change faster after a disturbance',
          why: 'Spinning generators slow a fast frequency fall with their heavy mass. Solar and wind through inverters do not do that by themselves.',
        },
        {
          q: 'On a sunny Sunday the Dutch solar panels make more power than the country uses, and the imbalance price turns negative. Which statements are true? Tick all that apply.',
          kind: 'all',
          options: ['TenneT calls on reserves to turn production down', 'A negative price pays parties to take more or produce less', 'The frequency across Europe drops sharply', 'In an area full of solar parks, a battery that charges around noon takes load off the busy cable', 'A battery that charges at full power at 18:00 in an area with an evening peak helps the local grid'],
          answers: ['TenneT calls on reserves to turn production down', 'A negative price pays parties to take more or produce less', 'In an area full of solar parks, a battery that charges around noon takes load off the busy cable'],
          why: 'A national surplus is absorbed with reserves and a negative price. The frequency hardly moves, because the surplus spreads over the whole European grid. Locally the moment counts: charging around noon relieves a solar area, charging at 18:00 in an evening peak makes it worse.',
        },
      ],
      practice: [
        {
          q: 'A grid operator explains three terms to a new colleague. Match each situation to the term.',
          kind: 'match',
          pairs: [
            ['Two large power plants trip at once; the fast reserve must be able to absorb that much', 'Reference incident'],
            ['The frequency falls to around 49 Hz and parts of the consumption switch off automatically', 'Load shedding'],
            ['Heavy spinning generators slow the first seconds of a frequency fall', 'Inertia'],
          ],
          why: 'The reference incident (about 3,000 MW) sets how big the fast reserve is, load shedding is the last resort around 49 Hz, and inertia slows the first seconds of a frequency fall.',
        },
      ],
      situation: {
        scene: 'You’re working on a flexibility project at Stedin. A supplier wants to place a large battery in a congested area and says: “We help TenneT with the frequency, so we help the grid.”',
        ask: 'What do you ask?',
        model: 'Which grid do we mean: the national balance or our local cables? A battery that charges and discharges for the frequency or the market can put extra load on locally at exactly the busy moment. What agreements can we make about the moments when it may not charge or must discharge, and how do we check that with metering data?',
        rubric: [
          'Separates national balance from local congestion',
          'Asks about the battery’s charging and discharging moment',
          'Proposes agreements and checks with metering data',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds what the frequency tells you about the balance, and why balance is not the same as congestion.',
      terms: [
        { term: 'Frequency', def: 'How many times per second the AC voltage swings back and forth: 50 Hz in Europe. Falls when too little is produced, and rises when too much. The sign of balance.' },
        { term: 'FCR', def: 'Frequency containment reserve: the fastest reserve. Reacts automatically within seconds to a deviation of the frequency, like a reflex, and keeps the deviation small.' },
        { term: 'Balance responsible party', def: 'BRP, often an energy supplier. Tells TenneT in advance how much its customers will use and produce, and pays if it turns out differently. Before 2026 called the programme responsible party.' },
        { term: 'Imbalance', def: 'The difference between the programme given in advance and what was really produced or used. Whoever deviates pays the imbalance price.' },
        { term: 'Inertia', def: 'The heavy spinning mass of generators, like a flywheel. Slows a fast fall or rise of the frequency, so reserves have time to step in.' },
        { term: 'Grid losses', def: 'Energy lost as heat in cables and transformers, a few percent of the transport. The grid operator buys that electricity itself.' },
      ],
    },
    {
      id: 'eng.gridbasics.backbone',
      gist: 'Wind far out at sea comes ashore as direct current: beyond 80 to 100 km, an AC cable’s charging current takes too much room.',
      title: 'The backbone: 380 kV, the offshore grid and abroad',
      pre: [
        {
          q: 'A wind farm lies 100 km off the coast. Why does TenneT bring the power ashore with direct current?',
          options: ['Over long sea cables, AC loses too much to charging current', 'Offshore turbines cannot generate AC', 'You can sell direct current on the market for more than AC', 'The stations on land work internally with direct current'],
          answer: 'Over long sea cables, AC loses too much to charging current',
          why: 'With AC a long cable has to be charged again and again; over a long distance that charging current fills the cable. Direct current does not have that problem.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'The 380 kV ring',
          teach: [
            'The 380 kV grid is the backbone: a ring of connections along the big production sites, such as the Maasvlakte, the Eemshaven and Borssele, and the big cities. Parts run at 220 kV. From 380/150 kV stations the 150 kV grid is fed, and from that the regional grids.\n\nTenneT designs this grid on N-1: it keeps working when one connection or component fails, like a motorway with a diversion ready for an accident.',
            'An extension of the high-voltage grid easily takes six to ten years. Building the lines themselves is the shortest part. Most of the time goes into planning, permits and objection procedures.',
          ],
          why: [
            'Over the long distances between power plants and cities, the highest voltage carries the most power with the least loss. A ring gives each station two routes, so losing one connection cuts nobody off.',
            'A high-voltage line crosses land belonging to many people and affects nature, residents and landowners. Each has its own procedure, and they follow one another, so the building itself is the quickest part.',
          ],
          simpler: [
            'The 380 kV grid is the motorway ring of the Netherlands, along the large power plants and cities. TenneT builds it to N-1: if one link fails, traffic takes a detour and everything keeps working. The 150 kV grid is fed from it, and the regional grids from that.',
            'A new motorway mostly costs time in planning, permits and objections; laying the asphalt is the shortest part. High voltage is the same: an expansion easily takes six to ten years, and the building itself is the quickest part.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offshore',
          title: 'Wind from the sea comes ashore',
          teach: [
            'Wind at sea comes in through TenneT’s offshore grid. Wind turbines at sea connect to a platform: a station in the middle of the sea, with a cable to land.\n\nThe first parks, such as Borssele and Hollandse Kust, have 700 MW platforms that come ashore on 220 kV AC.',
            'Further out, such as at IJmuiden Ver, TenneT builds 2 GW platforms with 525 kV direct current: HVDC (high-voltage direct current). A converter station at sea turns AC into direct current, and one on land turns it back into AC.\n\nWhy such a high voltage? For the same power, a higher voltage means less current. Almost three times as much power at 220 kV would mean far too much current in one cable. At 525 kV the current stays about as big as with the old platforms.',
          ],
          why: [
            'At sea the electricity from many turbines has to reach land. A platform collects it first, so you lay one thick cable to shore instead of one cable per turbine.',
            'A cable can only take a certain current before it gets too warm. At the same power, higher voltage means less current, so to put more power through one cable, the voltage has to go up too.',
          ],
          simpler: [
            'A platform at sea is a junction in the middle of the water: the wind turbines connect to it and from there a thick cable runs to land. The first parks, like Borssele and Hollandse Kust, have 700 MW platforms that come ashore on 220 kV alternating current.',
            'Further out TenneT uses bigger platforms with direct current, HVDC. A converter at sea turns alternating into direct current and one on land turns it back. For much more power you pick a higher voltage, 525 kV: the current per cable then stays as big as at the old platforms, like more pressure pushing more water through one hose.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'dc',
          title: 'Why direct current far away',
          teach: [
            'A sea cable works like a long water bag: put pressure on it and it first takes in water before anything flows through. In the trade a cable acts as a capacitor: a component that takes in charge and releases it again. With AC the voltage swings 50 times per second, so the cable fills and empties 50 times per second. That swinging current is called charging current.',
            'Charging current takes up room in the cable without carrying anything useful, and grows with length. Beyond roughly 80 to 100 km of sea cable, too little room is left for the actual transport.\n\nDirect current stays under steady pressure and does not have this problem, but it needs expensive converter stations at both ends. Rule of thumb: AC nearby, direct current far away. That also goes for long connections abroad.',
          ],
          why: [
            'A sea cable is a conductor in insulation inside an earthed metal sheath, like a capacitor’s two plates. With alternating voltage that capacitor is charged and discharged again and again, and that charge is current shuttling through the cable.',
            'With direct voltage the cable is charged once and after that only useful current flows. With alternating voltage the charging current keeps shuttling, and a longer cable holds more charge, so it grows with length.',
          ],
          whyMore: [
            null,
            'A transformer only works with alternating current, so you cannot convert direct current with one. A converter station does it with electronics, and that is large and expensive. So direct current only pays off over long distances.',
          ],
          simpler: [
            'A long sea cable is like a balloon you keep blowing up and letting down. With alternating current the voltage changes 50 times a second, so the cable fills and empties 50 times a second. That back-and-forth current is the charging current and carries nothing useful.',
            'That charging current takes room in the cable and grows with length. Beyond roughly 80 to 100 km too little room is left, like a bus where the passengers only walk back and forth. Direct current does not have this, but needs expensive converter stations. So alternating current nearby, direct current far away.',
          ],
          ask: ['r2'],
        },
        {
          id: 'abroad',
          title: 'Connections abroad',
          teach: [
            'Interconnectors are connections between the grids of two countries. AC lines run to Germany and Belgium. Further-away countries are reached by direct-current cables: NorNed to Norway (700 MW), BritNed to Great Britain (1,000 MW) and COBRAcable to Denmark (700 MW).',
            'They make trade possible: cheap power from one country to another. They help during faults: if one country loses a power plant, its neighbours step in.\n\nBut they also take up room on the 380 kV grid. Power that passes on to another country uses capacity that is then not available for Dutch customers, just as through traffic takes up places on the motorway.',
          ],
          why: [
            'To Germany and Belgium the distance is short and the link runs over land, so alternating current works. Over long sea cables the charging-current problem applies, and then you choose direct current.',
            'Electricity flows from where it is cheap to where it is expensive, and linked grids help each other in a shortage. But a cable carries only a maximum, so what goes abroad uses room that domestic customers could have had.',
          ],
          simpler: [
            'See an interconnector as a border road over which power goes from country to country. To Germany and Belgium it runs on alternating current. For countries further away, like Norway and Great Britain, there are direct-current cables of 700 and 1,000 MW.',
            'A border road lets you fetch cheap goods and help each other when something goes wrong: if one country loses a plant, the neighbours step in. But it is also through traffic: power going abroad takes room on the 380 kV grid that is then not available for Dutch customers.',
          ],
          ask: ['r5'],
        },
        {
          id: 'higher',
          title: 'The limit higher up the grid',
          teach: [
            'Why this affects the region: large new demand, such as electric boilers in industry or data centres, and large production from the sea land on a handful of 380 kV stations. If there is no room there, no MV cable helps.',
            'So scarcity at TenneT can set the queue of the regional operator: the line of customers waiting for a connection, in whole regions.\n\nExperts debate whether new industry should move to the power on the coast, or the power to the industry. A sharp question: “Is this limit with us, or with TenneT at 150 or 380 kV?”',
          ],
          example: {
            kind: 'faded',
            text: 'A chemical company in Zeeland wants to replace its gas-fired steam boilers with electric boilers totalling 200 MW. That is far more than the regional grid of Stedin can carry. Only TenneT’s high-voltage grid has room for that.\n\nAccording to TenneT, the nearest 380 kV station will only have room in eight years.',
            ask: 'Does this belong to the regional grid operator, and what questions do you ask before anyone makes a plan?',
            reveal: 'This clearly belongs to TenneT: 200 MW is about the high-voltage grid, not MV cables. A longer MV cable from the regional grid therefore does not help.\n\nQuestions: can the company connect in phases, for example part now, with a contract under which the company gets less power in busy hours (curtailment)? Can it choose a hybrid set-up, boilers when there is plenty of wind and gas as backup? And who has the conversation with TenneT, the company or Stedin? Then the eight years are not an end point but the start of a plan in steps.',
          },
          why: [
            'All regional grids hang below the higher levels. Only as much electricity reaches a region as the 380 and 150 kV stations allow, so that is the ceiling for everything below, however many cables you lay beneath it.',
            'A queue forms where demand is larger than the ceiling above it. That ceiling sits with TenneT and every customer below shares it, so the regional operator has to put them in order.',
          ],
          simpler: [
            'The high-voltage grid is the gateway to the country. Large new customers such as data centres, or a lot of power from the sea, land on a handful of 380 kV stations. If there is no room there, no MV cable in the region helps, like a new street when the motorway is full.',
            'The queue is the line of customers waiting for a connection. If there is a shortage at TenneT, a whole region can end up in that line, like a jam before an exit. The question: is this limit with us, or with TenneT at 150 or 380 kV?',
          ],
          ask: ['r3', 'r6'],
        },
      ],
      said: 'What engineers say: “That’s no longer an MV question. Two hundred megawatts is about the 380 kV station, and TenneT decides there.”',
      recall: [
        {
          q: 'TenneT builds a new 2 GW platform for a wind farm far out at sea. Which connection to land does it use?',
          options: ['220 kV AC', '150 kV AC', '525 kV direct current', '66 kV direct current'],
          answer: '525 kV direct current',
          why: 'For long distances and 2 GW per platform TenneT uses a standard 525 kV direct-current connection; the older 700 MW platforms closer to the coast use 220 kV AC.',
        },
        {
          q: 'The older 700 MW platforms come ashore on 220 kV AC, the new 2 GW ones on 525 kV direct current. Why was a much higher voltage chosen for the bigger platform?',
          options: [
            'The current in the cable stays manageable, even with almost three times the power',
            'Direct current needs a very high voltage to carry power',
            'Seawater requires a higher voltage to keep the cable insulated',
            'The regulator prescribes 525 kV for cables above 1 GW',
          ],
          answer: 'The current in the cable stays manageable, even with almost three times the power',
          hint: 'For the same cable, more power at the same voltage means more current.',
          why: 'For the same power, a higher voltage means less current. Almost three times as much power at the old voltage would need far too much current in one cable.',
        },
        {
          q: 'A colleague asks why a 150 km cable to a wind farm at sea uses direct current, while the grid on land is AC. What is the core of your answer?',
          options: ['Direct current is less harmful to fish and marine life', 'Direct-current cables do not need to be insulated under water', 'Offshore turbines cannot make AC', 'With AC, the charging current fills the cable over a long distance'],
          answer: 'With AC, the charging current fills the cable over a long distance',
          why: 'A cable acts as a capacitor; with AC the charging current grows with length until little room is left for transport. Direct current does not have that, but it needs converter stations.',
        },
        {
          q: 'An industrial estate has to wait for a connection, while the regional operator’s MV grid there still has room. What is a likely explanation?',
          options: ['The MV cables of the businesses are too thin', 'The limit sits higher up, at TenneT', 'The frequency in that region is slightly too low', 'The customers applied too late'],
          answer: 'The limit sits higher up, at TenneT',
          why: 'Every layer hangs on the layer above it: if the high-voltage station is full, room in the MV grid does not help.',
        },
        {
          q: 'An official asks why a new connection in the high-voltage grid takes six to ten years. What do you say?',
          options: [
            'Planning, permits and objection procedures take most of the time',
            'The lines themselves need ten years to build',
            'You have to wait for new power plants to be finished',
            'Transformers are delivered slowly to the regional operators',
          ],
          answer: 'Planning, permits and objection procedures take most of the time',
          why: 'Building the lines is the shortest part. Most of the time goes into planning, permits and objection procedures.',
        },
        {
          q: 'A colleague mixes up the connections abroad. Match each connection to the country or countries it links the Netherlands with.',
          kind: 'match',
          pairs: [
            ['NorNed', 'Norway'],
            ['BritNed', 'Great Britain'],
            ['COBRAcable', 'Denmark'],
            ['The AC lines', 'Germany and Belgium'],
          ],
          why: 'The long connections to Norway, Great Britain and Denmark are direct-current cables; the direct neighbours Germany and Belgium are linked with AC lines.',
        },
        {
          q: 'A 200 MW electric boiler wants to connect in an area where the nearest 380 kV station is full for eight years. What is still worth investigating? Tick all that apply.',
          kind: 'all',
          options: ['Connecting in phases, with a contract that can be curtailed in busy hours', 'A longer MV cable from the regional grid', 'A hybrid set-up: boilers when it is windy, gas as backup', 'Waiting eight years and doing nothing until then', 'Agreeing who has the conversation with TenneT'],
          answers: ['Connecting in phases, with a contract that can be curtailed in busy hours', 'A hybrid set-up: boilers when it is windy, gas as backup', 'Agreeing who has the conversation with TenneT'],
          why: 'The limit is at TenneT, so an MV cable does not help, and doing nothing wastes the years. Phasing, a hybrid set-up and a clear owner turn the eight years into a plan in steps.',
        },
      ],
      situation: {
        scene: 'You’re at a meeting between Liander and a province. A deputy asks why nobody else can connect in her region, “even though you’ve just laid new MV cables”.',
        ask: 'How do you move the conversation forward?',
        model: 'I would split the question per layer. Is the limit in the MV grid, in the 150 kV station or at TenneT at 380 kV? If the squeeze is high up in the grid, new MV cables make room locally but not for the whole region. Can Liander and TenneT show together which projects solve which layer, and when?',
        rubric: [
          'Splits the question per voltage level',
          'Explains that a squeeze higher up cancels local room',
          'Asks for a joint picture from the regional operator and TenneT',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds how power from an offshore wind farm gets into the Dutch grid.',
      terms: [
        { term: 'Offshore grid', def: 'TenneT’s platforms and cables that connect wind farms at sea to the national grid.' },
        { term: 'HVDC', def: 'High-voltage direct current: transport with direct current at high voltage. Used for long sea and land connections, where AC would lose too much to charging current.' },
        { term: 'Converter station', def: 'Station that turns AC into direct current or the other way round. Stands at both ends of an HVDC connection, and is expensive.' },
        { term: 'Charging current', def: 'The current a cable takes in and gives back again and again with AC, 50 times per second. Grows with length and carries nothing useful.' },
        { term: 'Interconnector', def: 'Connection between the grids of two countries, for trade and help during faults. Takes up capacity on its own grid.' },
      ],
    },
    {
      id: 'eng.gridbasics.roles',
      gist: 'A grid operator connects, transports, maintains, fixes faults and plans the grid; it sells no energy and is supervised by the ACM, the regulator.',
      title: 'What a grid operator does',
      pre: [
        {
          q: 'You are comparing electricity contracts on a comparison site. Which company sells you the electricity you use at home?',
          options: ['Your energy supplier', 'The regional grid operator', 'TenneT', 'The municipality'],
          answer: 'Your energy supplier',
          why: 'Suppliers sell energy and compete on it; the grid operator transports that energy and maintains the grid.',
        },
      ],
      parts: [
        {
          id: 'tasks',
          title: 'Five tasks, no energy sales',
          teach: [
            'A regional grid operator runs the cables and substations in your area. Enexis, Liander and Stedin are examples. Think of a road authority: it builds the road and keeps it open, but it sells nothing that drives over it.\n\nIt has five tasks: connect customers; transport electricity (and often gas) to them; maintain the grid so it stays safe and reliable, including replacing an old cable before it fails; restore outages, day and night; and plan and build the grid of the future.',
            'Every two years it publishes an investment plan: what it will build in the coming years and why.\n\nIt does not sell energy: energy suppliers such as Eneco or Vattenfall do that, and you choose your own. You do not choose your grid operator.',
          ],
          why: [
            'Connecting, transport, maintenance and repairs all hang on the same cables, so one party that knows the whole grid keeps it safe. And because it only manages cables and sells no electricity, it treats every supplier the same.',
            'You plan a cable years ahead, because building takes long. The investment plan shows what the operator expects and why it needs money. You choose a supplier because they compete, not the grid operator: there is one grid.',
          ],
          simpler: [
            'A grid operator is the road manager of the grid in your area. He builds the roads, keeps them open, repairs them day and night and replaces a worn road before it breaks. He sells nothing. His five tasks: connect, transport, maintain, fix outages and build the future.',
            'Just as a municipality publishes a road plan, the grid operator publishes an investment plan every two years. He does not sell energy: your supplier does, like Eneco or Vattenfall, and you choose that one yourself. You do not choose your grid operator.',
          ],
          ask: ['r4'],
        },
        {
          id: 'outage',
          title: 'Outages and outage minutes',
          teach: [
            'Most outages happen in the MV and LV grid: a digger hits a cable, an old joint (the connection between two cable lengths) fails, a fuse blows.\n\nMV is medium voltage: the cables between substations in the area. LV is low voltage: the cables in the street to the houses. TenneT’s national high-voltage grid (380 kV) is much less often the reason a street is without power.',
            'The Dutch grid is among the most reliable in Europe. Unplanned outages leave a customer without power for about twenty minutes a year on average, according to Netbeheer Nederland, the industry association of the grid operators. Planned work comes on top of that.\n\nOperators track outage minutes per customer per year, officially the annual outage duration: how many minutes a customer is without power in a year, on average.',
          ],
          example: {
            kind: 'worked',
            text: 'A customer minute is one customer without power for one minute; that is how outages are added up. Divide the year’s total by the number of customers and you get the outage minutes per customer.\n\nOne big MV fault that cuts 3,000 customers for 90 minutes adds 270,000 customer minutes on its own. That is why restoring most customers quickly, by switching them to another route, matters even before the cable is repaired.',
          },
          why: [
            'Most of the cable lies in the streets, just under the ground where digging happens. The high-voltage grid is built so that one failure does not cut anyone off, so a fault there seldom switches off a street.',
            'An average per customer adds up the minutes each customer was without power and divides by the number of customers. That gives one number for how long the grid is down, so you can compare years and grid operators.',
          ],
          simpler: [
            'Outages mostly come from the neighbourhood, not the national grid: an excavator hits a cable, an old joint between two cable pieces gives way, a fuse blows. It is a leak in the street pipe, not the main pipe. MV cables run between the substations, LV cables to the homes.',
            'Just as you count delay in minutes for a train service, a grid operator counts outage minutes: how many minutes a customer is without power in a year, on average. Unplanned outages give about twenty minutes, with planned work on top. Grid operators steer on that.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'monopoly',
          title: 'A regulated monopoly',
          teach: [
            'A grid operator is a monopoly: each has its own area and, as a customer, you cannot choose. There is only one set of cables in your street, so no competitor can offer a lower price. A monopoly could charge too much. That is why it is supervised: it is a regulated monopoly.',
            'The regulator is the ACM (Authority for Consumers and Markets), a government body. It does three things: it sets how much money an operator may collect through tariffs, it fixes the rules for connection and transport in codes, and it checks quality.\n\nThe law underneath is, since 1 January 2026, the Energy Act, which replaced the Electricity Act of 1998.',
          ],
          why: [
            'A monopoly has no competitor forcing it to keep prices low. The regulator takes over that role: it decides how much the grid operator may collect, so a customer with no choice still pays a fair tariff.',
            'The ACM has three tools and each closes a different gap. The money sets what it may cost, the codes fix what customers can expect, and the checks show whether it really happens that way.',
          ],
          simpler: [
            'If there is only one supermarket in your village, you cannot leave when it gets too expensive. That is your grid operator: one set of cables lies in your street. Because he could charge too much, he is supervised. That is called a regulated monopoly.',
            'The ACM, the government regulator, is the referee for the grid operators. It decides how much money they may collect through tariffs, sets the rules for connecting and transport in codes and checks quality. The law behind it has been the Energy Act since 1 January 2026.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'owners',
          title: 'Who owns the operators',
          teach: [
            'The regional operators belong to provinces and municipalities. By law those shares cannot be sold to private owners, so a private fund cannot buy one.\n\nOperators must invest billions in the energy transition: the switch to clean energy with more solar panels, heat pumps and charge points. That is why the Dutch state has also started to put in capital, for example in Stedin.',
            'TenneT, the company that runs the national high-voltage grid, is fully owned by the Dutch state.\n\nExpect political attention: tariffs, waiting lists and investment speed are national news.',
          ],
          why: [
            'The law keeps a monopoly everyone needs in public hands, so no private owner can squeeze it for profit. But the billions the transition costs are more than provinces and municipalities can raise alone, so the State adds capital.',
            'The grid is a service everyone relies on. Tariffs, queues and pace affect so many people at once that they become political straight away, also because the owner is the government itself.',
          ],
          simpler: [
            'The grid operators belong to provinces and municipalities, and the law forbids selling those shares to private owners. They must invest billions in the energy transition: the switch to clean energy with more solar panels, heat pumps and charge points. That is why the State also puts money in, for example at Stedin.',
            'TenneT is fully owned by the State. Tariffs, queues and the pace of building affect everyone, so there is a lot of political attention. Expect this topic to be national news.',
          ],
          ask: ['r3'],
        },
        {
          id: 'work',
          title: 'Where the hours go',
          teach: [
            'The workload is growing fast. With the energy transition, operators must connect more customers and build more than ever, while technicians and materials are scarce. The sector is short of thousands of technicians.\n\nThat is why they work on standardising: doing the same job the same way every time. And they plan work in bigger packages: a whole street in one go instead of house by house.',
            'But first you have to know where the time goes, or you improve the wrong part. A connection takes weeks, and only part of that is hands-on work. The rest is waiting for permits, materials or planning.\n\nA sharp question for any improvement project: where does a technician’s day actually go?',
          ],
          why: [
            'Every connection takes engineers’ work, and that work grows faster than engineers are added. Doing a whole street at once means travelling and setting up once, and standard work saves working out again how each job goes.',
            'A connection is a chain of steps and the lead time is work plus waiting. Faster installing does not help if waiting for a permit or material is the biggest part, so first you must see where the time goes.',
          ],
          simpler: [
            'Like a building site with too few hands, there is more work than people. Because of the energy transition grid operators have to connect and build more, but the sector is short of thousands of engineers. So they do the same job the same way every time and take on a whole street at once.',
            'Before you speed up the working day, look at where the time goes, like in a traffic jam: the cause is often not where you think. A connection takes weeks and only part of that is handwork; the rest is waiting for permits, materials or planning. So first ask: where does a fitter’s day really go?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We don’t sell a single kWh. We move it, we connect, and we fix it when it breaks.”',
      recall: [
        {
          q: 'A grid operator has 2 million customers. Together they were without power for 50 million customer minutes in a year. How many minutes was the average customer without power?',
          number: 25,
          tolerance: 0.5,
          unit: 'min',
          hint: 'Divide the total customer minutes by the number of customers.',
          why: '50,000,000 / 2,000,000 = 25 minutes. Dividing the total by the number of customers gives the outage minutes per customer.',
        },
        {
          q: 'A customer thinks her regional grid operator charges too much, and she cannot switch to another one. Who decides how much the operator may earn?',
          options: [
            'Her energy supplier, in her contract',
            'The operator itself, in talks with its customers',
            'The ACM, through allowed income and rules',
            'TenneT, as the national operator',
          ],
          answer: 'The ACM, through allowed income and rules',
          why: 'A regional operator is a regulated monopoly, so customers cannot switch. The ACM sets how much income it may earn through tariffs. Your supplier only sells energy.',
        },
        {
          q: 'A street loses power for an hour and the wiring inside the houses is fine. Where did the fault most likely start?',
          options: ['At the power plants that generate it', 'In TenneT’s 380 kV grid', 'In the wiring of one of the houses itself', 'In the MV and LV grid'],
          answer: 'In the MV and LV grid',
          why: 'Cable damage, failing joints and blown fuses in the cables of the area and the street cause most outages. The national grid and the power plants are much less often the cause.',
        },
        {
          q: 'A private fund wants to buy a regional grid operator. Who owns it today, and can the owners sell it?',
          options: [
            'Energy suppliers, who may sell it if the ACM agrees',
            'Provinces and municipalities; by law they cannot sell it to private owners',
            'Foreign banks and funds, who may sell it to any private buyer',
            'TenneT, which decides on any sale',
          ],
          answer: 'Provinces and municipalities; by law they cannot sell it to private owners',
          why: 'The regional operators are publicly owned and by law cannot be privatised. TenneT is itself owned by the state and does not decide on the regional operators.',
        },
        {
          q: 'A resident calls a regional grid operator with five requests. Which of them are the operator’s job? Tick all that apply.',
          kind: 'all',
          options: ['A new house needs a connection', 'The resident wants a cheaper price per kWh', 'A street lost power after a digger hit a cable', 'An old cable in the street is due for replacement before it fails', 'The resident wants a fixed-price contract for two years'],
          answers: ['A new house needs a connection', 'A street lost power after a digger hit a cable', 'An old cable in the street is due for replacement before it fails'],
          why: 'Connecting customers, restoring outages and maintaining the grid are operator tasks. The price per kWh and the contract are for the energy supplier, which sells the energy and which you choose yourself.',
        },
        {
          q: 'Connecting a new house now takes an operator 12 weeks, up from 8, and technicians are scarce. You are given the job of improving this. What is the best first question?',
          kind: 'best',
          options: [
            'How many of the 12 weeks is hands-on work, and how many is waiting for permits, materials or planning?',
            'Can connections be planned in bigger packages, so fewer trips are needed?',
            'Can we hire more technicians from other operators in the area?',
            'Which supplier delivers the material fastest?',
          ],
          answer: 'How many of the 12 weeks is hands-on work, and how many is waiting for permits, materials or planning?',
          close: 'Can connections be planned in bigger packages, so fewer trips are needed?',
          why: 'First find out where the weeks really go. Bigger work packages may well help, but only once you know where the time leaks. Hiring is hard when technicians are scarce, and a faster material supplier only helps if material is what you wait for.',
        },
      ],
      practice: [
        {
          q: 'Match each party to what it does.',
          kind: 'match',
          pairs: [
            ['Energy supplier', 'Sells you energy, and you choose it yourself'],
            ['Regional grid operator', 'Connects, transports, maintains and restores the grid'],
            ['ACM', 'Sets allowed income and rules, and checks quality'],
          ],
          why: 'The supplier sells the energy. The regional operator runs the grid and fixes faults. The ACM supervises the monopoly of the operators.',
        },
      ],
      situation: {
        scene: 'You start a project at a regional grid operator. Your client contact says: “We need to connect 30% more customers next year with the same number of technicians.”',
        ask: 'What do you ask to understand the work?',
        model: 'Where does a technician’s day go today: travel, waiting for materials, permits, rework, actual work on the cable? And how much of the work is standard connections versus custom jobs? If we know where the hours leak, we can see whether standardising or better work preparation gives the 30%.',
        rubric: [
          'Asks how a technician’s time is actually spent',
          'Separates standard work from custom work',
          'Links the answer to standardisation and work preparation',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds what a regional grid operator does and does not do.',
      terms: [
        { term: 'Energy supplier', def: 'The company that sells you energy, such as Eneco or Vattenfall; you can choose it, unlike your grid operator.' },
        { term: 'Outage minutes', def: 'Average minutes without power per customer per year; officially the annual outage duration.' },
        { term: 'Regulated monopoly', def: 'A company with its own area and no competition, whose income and rules are set by a regulator.' },
        { term: 'ACM', def: 'The Dutch Authority for Consumers and Markets: the regulator that sets grid operators’ income and rules and checks their quality.' },
        { term: 'Investment plan', def: 'The public plan in which a grid operator sets out its bottlenecks and planned expansions every two years; the ACM reviews it.' },
      ],
    },
    {
      id: 'eng.gridbasics.law',
      gist: 'Under the Energy Act you get a connection within a reasonable time, but the grid operator may refuse transport if there is reasonably no capacity.',
      title: 'Laws, codes and duties',
      pre: [
        {
          q: 'A company applies for a connection in an area where the grid is full at its busiest moments. What does the law require of the grid operator?',
          options: [
            'Refuse, because the grid is full',
            'Pass the application on to the ACM for a decision',
            'Connect, but limit transport if there is truly no room',
            'Connect and transport the full amount asked for, whatever it may cost',
          ],
          answer: 'Connect, but limit transport if there is truly no room',
          why: 'Connecting is required; the operator may refuse or limit transport if there is reasonably no capacity.',
        },
      ],
      parts: [
        {
          id: 'act',
          title: 'The Energy Act',
          teach: [
            'Since 1 January 2026 the law for the energy grid is the Energy Act. It replaced two older acts: the Electricity Act of 1998 and the Gas Act. Under the act sits the Energy Decree, which works out the details.',
            'In older contracts, policy papers and slides you therefore still see “the Electricity Act”. That act no longer applies. Many rules were carried over, but not every rule.\n\nSo for every rule from an old document, ask: does this still hold under the Energy Act?',
          ],
          why: [
            'A law gives the framework and a decree beneath it works out the details. That way not every detail has to go through parliament, and details can change faster than the law itself.',
            'A new law replaces the old one, and only what it writes down again stays in force. A rule from an old document may therefore have lapsed or changed, even though the document does not say so.',
          ],
          simpler: [
            'The Energy Act is the rulebook for the energy grid, like a road traffic act is for traffic. Since 1 January 2026 it has taken the place of two older laws: the Electricity Act 1998 and the Gas Act. The Energy Decree works out the details under the act.',
            'An old document is like a floor plan of a renovated house: many rooms are still in the same place, but not all. Older papers still cite the Electricity Act, which no longer applies. Many rules were carried over, not every one. So ask: does this still hold under the Energy Act?',
          ],
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'The codes of the ACM',
          teach: [
            'The law gives the frame; the details are in codes. A code is a rulebook set by the ACM, the regulator. The most important is the Electricity System Code: it says how connection, transport and congestion management work. Congestion management is the approach when the grid is full.\n\nUntil February 2026 that code was called the Grid Code, and many people still say so.',
            'Two other codes are smaller: the Tariff Code (how tariffs are built up) and the Definitions Code (what the technical terms mean). The official names end in “Electricity Code 2026”; the English names are our translations.\n\nThe operators propose code changes jointly through Netbeheer Nederland, their industry association; the ACM decides. You meet that route, a formal ACM decision, as soon as an idea does not fit the code.',
          ],
          why: [
            'Technology and the market change faster than a law. The ACM can adjust details in a code without the law going through parliament, so the framework stays stable and the details can move with the times.',
            'Grid operators carry out the rules, so they are the first to see where the rules pinch. Because they have an interest themselves, the ACM decides as an independent party. That keeps the rules workable and fair.',
          ],
          simpler: [
            'The law gives the broad lines, the codes the details, like the rule booklet of a board game. The ACM sets them. The most important is the Electricity System Code, called the Grid Code until February 2026. It describes how connecting, transport and congestion management work, the approach when the grid is full.',
            'Two smaller codes: the Tariff Code, how tariffs are built up, and the Definitions Code, a glossary of the trade words. A change goes like this: the grid operators propose it together through Netbeheer Nederland, their trade body, and the ACM decides, like a club having a rule change approved by a referee.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'duties',
          title: 'Two duties: connect, transport',
          teach: [
            'Two duties are central, and they are not the same. Think of a business park with its own slip road to the motorway. The slip road is the connection. Whether cars can also drive on at rush hour depends on how full the motorway is. That is the transport.',
            'The duty to connect: whoever asks for a connection gets one, within a reasonable time. The duty to transport: the operator must also really transport the power, but may refuse or limit that if there is reasonably no capacity.\n\nThat is why in an area where the grid is full you can get a connection but no, or only limited, transport capacity. That difference is the source of much confusion for customers.',
          ],
          why: [
            'A connection is a physical link you make once. Transport is an ongoing service that draws on the grid’s capacity, and that grid has a limit. So you can promise the first freely, the second only while there is room.',
            'If a cable gets too full, it overheats or the voltage at the customer drops too low. That is why the grid operator may limit transport when there is no room, even though he must provide the connection.',
          ],
          simpler: [
            'Think of a car park with an access pass. The pass lets you through the gate: that is the connection. Whether a space is free depends on how full the car park is: that is the transport. Two duties, two questions: do you get in, and can you actually park?',
            'The duty to connect: whoever asks for a connection gets one. The duty to transport: the power must really be carried, but the operator may refuse or limit it when there is reasonably no room. So you have a pass, but the car park can be full. Transport capacity is that room to take power or feed it in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'unbundling',
          title: 'Unbundling and equal treatment',
          teach: [
            'Unbundling: a grid operator may not be in one group with energy generation or supply.\n\nThe reason: the operator runs the grid for all suppliers. If it sat in one group with a supplier, it could favour that supplier. With unbundling it treats every customer and every supplier under the same rules.',
            'That is why grid operators and energy companies that once belonged together split up, such as Stedin and Eneco, and Liander and Nuon.\n\nThe ACM supervises and can impose fines. A customer with a dispute can turn to the ACM.',
          ],
          why: [
            'Whoever runs the grid is the only one who sees who uses what and who wants to connect where. If it is also a supplier, it could use that advantage. Splitting the roles removes the temptation to favour anyone.',
            'A split on paper only works if breaking it costs something. That is why the ACM checks and can impose fines, and why a customer can turn to it if it thinks it was treated unfairly.',
          ],
          simpler: [
            'A referee cannot belong to one of the teams. In the same way a grid operator may not be in the same group as a supplier or producer: he runs the grid for all suppliers and could otherwise favour his own side. This is called unbundling.',
            'That is why companies that were once together, like Stedin and Eneco and Liander and Nuon, split up. The ACM supervises and can impose fines, and a customer with a dispute can go to it.',
          ],
          ask: ['r3'],
        },
        {
          id: 'codechange',
          title: 'Law, code or agreement?',
          teach: [
            'Many improvement ideas run into a code. The waiting list is the list of customers waiting for transport capacity in a full area. A new kind of contract, a different order in the queue or a different tariff structure are all set in the codes. The queue order follows the ACM’s prioritisation framework: the rules for who comes first. To change any of this, the route is a code change, and that takes months.',
            'Other things are the operator’s own, such as an internal checklist or an agreement on how work is planned. It can change those today.\n\nExperts argue whether the codes move fast enough with congestion. In recent years the ACM has fast-tracked many new rules.\n\nA sharp question: “Is this an internal agreement we can change ourselves, or is it in the code?”',
          ],
          example: {
            kind: 'worked',
            text: 'A greenhouse grower in the Westland wants a 2 MW (2,000 kW) heat pump and applies for a bigger connection with Westland Infra, its grid operator. The area has no room left for extra consumption.\n\nStep 1, connection: the operator must build the connection, within a reasonable time. Step 2, transport: there is no room at peak times, so the extra transport capacity goes on the waiting list, or the grower gets a contract with limits. Step 3, rules: which contracts are allowed and how the queue works is in the Electricity System Code.\n\nThe grower hears “yes” to the connection and “not quite yet” to the transport.',
          },
          why: [
            'A code applies to all grid operators and customers at once. That is why an ACM decision is needed, not a separate agreement: otherwise each operator could make its own queue and contract, treating the same customer differently.',
            'An internal checklist only touches the operator’s own way of working, not customers’ rights, so he may change it himself. What affects customers, such as order and tariff, must be equal for everyone and so sits in the code.',
          ],
          simpler: [
            'Changing a rule is like amending an association’s articles: if it is written there, it takes months. Think of another kind of contract or another order in the queue, the list of customers in a full area waiting for transport capacity. That order follows the ACM’s prioritisation framework.',
            'Not everything is in the articles: an internal checklist or a planning agreement belongs to the grid operator himself, and he can change it today. Experts wonder whether the codes keep up fast enough with congestion. The sharp question: is this an internal agreement, or is it in the code?',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “We always have to connect. We only transport if there’s room. We have to explain that difference to every customer.”',
      recall: [
        {
          q: 'A policy paper from 2024 refers to a rule “under the Electricity Act”. What do you do before relying on it?',
          options: [
            'Rely on it as written: rules from an older act stay valid',
            'Check whether it still holds under the Energy Act, which replaced that act',
            'Drop it: the Energy Act removed the rules of the old acts',
            'Ask the ACM for a ruling, because the ACM reads old acts for the operators',
          ],
          answer: 'Check whether it still holds under the Energy Act, which replaced that act',
          why: 'The Energy Act replaced the Electricity Act of 1998 and the Gas Act, so a rule from an old document has to be checked against it. Many rules carry over, but you cannot assume it.',
        },
        {
          q: 'A tender from 2025 says agreements on congestion management follow “the Grid Code”. Under which name do you look for those rules now? The names are English renderings of the Dutch titles.',
          options: ['Electricity Tariff Code 2026', 'Electricity Definitions Code 2026', 'Electricity System Code 2026', 'Electricity Connection Code 2026'],
          answer: 'Electricity System Code 2026',
          why: 'The rules for connection, transport and congestion management are now in the System Code. The Tariff Code is about tariffs and the Definitions Code about technical terms.',
        },
        {
          q: 'A logistics company in a congested area asks for a connection for 20 charge points at its depot. The operator says: “Yes to the connection, but limited transport.” What is the best way to explain that answer?',
          kind: 'best',
          options: [
            'The duty to connect is firm; the duty to transport may be limited when there is reasonably no room',
            'Refer the company to the ACM, because it decides on transport',
            'The operator may refuse the connection too, as long as the grid is full',
            'Transport must be delivered in full, so the operator is wrong',
          ],
          answer: 'The duty to connect is firm; the duty to transport may be limited when there is reasonably no room',
          close: 'Refer the company to the ACM, because it decides on transport',
          why: 'Both duties hold at once: the connection is owed, the transport can be limited if there is reasonably no capacity. The ACM can help with a dispute, but it is not where the explanation starts.',
        },
        {
          q: 'A grid operator wants to offer its own energy contract to the customers in its area. Which rule stands in the way?',
          options: [
            'Grid operators cannot generate any power themselves',
            'Unbundling: grid and supply do not belong in one group',
            'The ACM sets the electricity price for them',
            'An energy contract of an operator has to be approved by the ACM first',
          ],
          answer: 'Unbundling: grid and supply do not belong in one group',
          why: 'The law separates the monopoly on the grid from the market for generation and supply, so the operator treats every customer under the same rules.',
        },
        {
          q: 'A regional operator brings forward five ideas. Which can it introduce itself, without a change of the code? Tick all that apply.',
          kind: 'all',
          options: ['A new internal checklist to handle applications faster', 'A new kind of transport contract that the code does not know', 'A different order in the queue than the code and the prioritisation framework give', 'A different tariff structure than the one in the Tariff Code', 'An internal agreement on how the work is planned'],
          answers: ['A new internal checklist to handle applications faster', 'An internal agreement on how the work is planned'],
          why: 'Internal agreements and ways of working are the operator’s own to change. A new kind of contract, a different queue order and another tariff structure all sit in the codes, so they need a code change.',
        },
      ],
      practice: [
        {
          q: 'Match each need to the code where you find it.',
          kind: 'match',
          pairs: [
            ['How the tariffs are built up', 'Electricity Tariff Code 2026'],
            ['What a defined term means', 'Electricity Definitions Code 2026'],
            ['The rules for connecting, transport and congestion management', 'Electricity System Code 2026'],
          ],
          why: 'There are three codes: the System Code for connection, transport and congestion, the Tariff Code for tariffs and the Definitions Code for the terms.',
        },
      ],
      situation: {
        scene: 'You’re at Stedin in a working session on the waiting list. A team lead says: “Let’s just let customers who can build quickly go first, that’s more efficient.”',
        ask: 'What do you ask?',
        model: 'Are we allowed to? The order in the queue follows the code and the ACM’s prioritisation framework, and an operator must treat everyone under the same rules. If the idea is good, the route may be a proposal for a code change through Netbeheer Nederland. Which parts of our process are internal agreements we can speed up ourselves?',
        rubric: [
          'Checks whether the idea fits the code and the prioritisation framework',
          'Names the principle of equal treatment of customers',
          'Separates internal agreements from rules that need a code change',
        ],
      },
      sayIt: 'Explain to an entrepreneur in 60 seconds why they do get a connection, but not straight away the capacity they want.',
      terms: [
        { term: 'Energy Act', def: 'The act that since 1 January 2026 sets the framework for grids and energy markets; replaced the Electricity Act of 1998 and the Gas Act.' },
        { term: 'Electricity System Code', def: 'The ACM rulebook for connection, transport and congestion management; until February 2026 the Grid Code for electricity.' },
        { term: 'Duty to connect', def: 'The grid operator’s duty to connect anyone who asks, within a reasonable time.' },
        { term: 'Duty to transport', def: 'The duty to transport electricity, which the operator may limit if there is reasonably no capacity.' },
        { term: 'Unbundling', def: 'The legal separation between grid operation and energy generation or supply, so the operator favours nobody.' },
      ],
    },
    {
      id: 'eng.gridbasics.contract',
      gist: 'Connection capacity is the physical link, the GTV the right to transport; in a congested area unused GTV can be taken back (GOTORK).',
      title: 'Connection, transport and tariff',
      pre: [
        {
          q: 'A factory has a 2,000 kVA connection, but a transport contract of 1,200 kW. How much may it take under the contract?',
          options: [
            '2,000 kVA, because that is what the connection can do',
            'What the factory needs itself, as long as the cable can carry it',
            'Up to 1,200 kW, what the contract says',
            'The average of both, roughly 1,600 kW',
          ],
          answer: 'Up to 1,200 kW, what the contract says',
          why: 'The connection is what the link can physically do; the contract sets what you may transport.',
        },
      ],
      parts: [
        {
          id: 'link',
          title: 'Connection versus transport',
          teach: [
            'A large consumer (a factory, a distribution centre) has two things you must keep apart. Think of a business park with a slip road to the motorway.\n\nThe slip road is the connection: the physical link with cable, switchgear and meter. Its maximum is the connection capacity, in kVA. The transport is the agreed room on the motorway: the right to take power from or feed power into the grid, set as contracted transport capacity (CTC), in kW.',
            'Even if the slip road can carry more, the CTC decides how much you may send. Both are in one contract with the operator: the connection and transport agreement. The energy supplier and the balance responsible party have separate contracts.\n\nThe balance responsible party makes sure that energy taken and energy bought match. It handles energy, not transport.',
          ],
          why: [
            'Connection and transport are two separate limits. The cable has a physical maximum, and the grid behind it has shared capacity that all customers draw on at once. That is why you record them separately.',
            'One contract with the grid operator records both, because it is about the same cables. Energy is a different question: supplier and balance responsible party deal with the electricity, not with what fits through the cable.',
          ],
          simpler: [
            'A company books a coach. The boarding door limits how many get in at once: that is the connection, with its maximum in kVA, the measure of what a connection can handle. The number of reserved seats sets how many may ride along: that is the CTC, the right to take or feed in power, in kW.',
            'Even if the door is wide, you may not use more seats than you reserved. Both are in one contract with the grid operator, the connection and transport agreement. Your supplier and your balance responsible party have their own contracts, about energy, not about transport. The latter makes sure energy taken and energy bought match.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'tariff',
          title: 'How small and large users pay',
          teach: [
            'Small consumption (households and small shops, connections up to 3 × 80 A) pays a fixed capacity tariff per year. It depends only on the size of the connection. A 3 × 25 A, the usual home connection, pays the same however many kWh flow through it. One busy morning costs such a customer nothing extra.',
            'Large consumption pays, among other things, for the CTC per year and for the highest measured quarter-hour value per month, the kWmax: the average power of the busiest quarter hour of that month.\n\nFor a large consumer one short peak really costs money, for example when all machines switch on at once on a Monday morning. You pay this tariff to the grid operator, not to your supplier.',
          ],
          why: [
            'The cost of the grid lies in the capacity it keeps available, not in how much passes through. The connection size sets that capacity, so you pay a fixed amount by size, regardless of the kWh.',
            'A large customer can take up a lot of capacity with one peak, and the grid has to carry it. So it pays for its highest quarter-hour, not the average, which hides the room it needs at the worst moment.',
          ],
          simpler: [
            'A gym subscription: you pay a fixed amount a year for the size of your membership, not per visit. Small users, up to 3 × 80 A, pay a fixed capacity tariff that depends only on the size of the connection. An ordinary home connection of 3 × 25 A pays the same, however many kWh pass through it.',
            'For large users your busiest moment counts, like in a car park where the busiest quarter of an hour of the month sets the price. That is the kWmax: the average power of that quarter hour. One morning when all machines start at once therefore really costs money. You pay this to the grid operator, not to your supplier.',
          ],
          ask: ['r1'],
        },
        {
          id: 'waitlist',
          title: 'Waiting list and UIOLI',
          teach: [
            'In a congested area, where the grid is full at busy moments, a request for a higher CTC goes on the waiting list, even if the cable could carry it. The CTC is a right the operator must be able to deliver at the peak.\n\nWhoever does not use their CTC therefore keeps room occupied while others wait.',
            'That is why operators in congested areas may take back unused capacity: use it or lose it (UIOLI).\n\nA customer who used at most half its CTC over twelve months, or left 1 MW or more unused, can get a lower CTC after a conversation (1 MW is 1,000 kW). Hospitals and other vital functions can be exempt. The rule also covers customers connected for years, not only new ones.',
          ],
          why: [
            'The grid operator can only honour a right to transport if the room is really free at the peak. Whoever reserves room but does not use it keeps it occupied, and that room is closed to others.',
            'When room is scarce, reserved but unused power is wasted. Being able to take it back frees it for those waiting. Vital functions such as hospitals can be exempt, because cutting their capacity could directly endanger essential services.',
          ],
          simpler: [
            'A reserved table that is never used stays occupied while others wait outside. In a full area a request for more CTC goes on the waiting list, even if the cable can physically handle it, because the grid operator must be able to honour the right at the peak. Whoever does not use his CTC therefore keeps room occupied.',
            'That is why in a full area a grid operator may take back a reservation that is not used: use it or lose it (UIOLI). Whoever used at most half for twelve months, or left 1 MW or more unused, can get a lower CTC after a conversation. Hospitals can be exempt. It also applies to long-standing customers.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'need',
          title: 'Which CTC do you need?',
          teach: [
            'Here the customer side matters: which CTC do you really need? Customers often ask for a lot “to be safe”. That makes the waiting list longer, because room you claim cannot go to someone else.\n\nA good application conversation is about the profile: which machines run when, how many at once, and what can shift to a quiet moment.',
            'An example: a charging hub has 20 chargers of 50 kW. If all run at once, that is 1,000 kW.\n\nWith smart charging, where the chargers take turns, the peak stays at 600 kW. Then a CTC of 600 kW is enough.',
          ],
          example: {
            kind: 'faded',
            text: 'A distribution centre near Tilburg has a CTC of 1,200 kW. Its highest quarter-hour value over the past twelve months was 560 kW. The area is congested.\n\nIn two years the company wants to charge 30 electric vans, each at 22 kW. All vans together ask about 660 kW.',
            ask: 'What do you advise the company to do with its charging plans and its CTC?',
            reveal: 'If all vans charge at once, the peak is the current 560 kW plus 660 kW, about 1,220 kW: just above the CTC. With smart charging at night, when the halls are quiet, it fits easily, so no higher CTC is needed.\n\nBut the company now uses less than half its CTC (560 of 1,200 kW). In a congested area the operator can then take part back under use it or lose it. So put the charging plans on paper now, with numbers and dates, so the capacity has a well-founded purpose.',
          },
          why: [
            'Every customer who asks for generous room reserves room for a peak that may never come. In a full area room is scarce, so what you hold pushes someone else further back in the queue.',
            'Peaks arise because devices run at the same time. Make them take turns and the peaks do not coincide. Twenty 50 kW chargers only make 1,000 kW if they are all on at once.',
          ],
          simpler: [
            'A restaurant that books for ten guests to be safe while usually four show up leaves others standing outside. A CTC that is too high works the same: whoever applies generously makes the queue longer. A good conversation is about the profile: which machines run when, and what can move to a quiet moment?',
            'A charging hub with 20 chargers of 50 kW asks for 1,000 kW when all run at once. If the chargers take turns, like a family taking turns in the shower, the peak stays at 600 kW. A CTC of 600 kW is then enough. You ask for less and the queue gets shorter.',
          ],
          ask: ['r4'],
        },
        {
          id: 'price',
          title: 'Price of capacity, typical mistakes',
          teach: [
            'Experts argue about the price of capacity. A fixed CTC costs the same whether you use it at the peak or at night. Contracts with a discount for use outside busy hours now exist, but the tariff structure keeps changing.',
            'Two typical mistakes cost money. A CTC that has been too high for years costs money every year and lengthens the waiting list. A high kWmax from one morning when everything switched on at once you fix for free, by staggering the start-up.\n\nA sharp question: “What is our CTC, what was our highest quarter-hour value, and why do they differ?”',
          ],
          why: [
            'You pay a fixed CTC for the room you hold, not for the moment you use it. The scarcity only sits in the busy hours, so a discount for use outside those hours has a reason.',
            'A CTC that is too high costs money every year because you pay for reserved room, even when it is empty. A high kWmax comes from one quarter-hour. Spread out the start-up and it disappears.',
          ],
          simpler: [
            'A parking pass costs the same whether you park at rush hour or at night. A fixed CTC costs the same whether you use it at the peak or at night. There are now contracts with a discount for use outside busy hours, but the tariff structure is still moving.',
            'A CTC that has been too high for years is like a subscription you never use: it costs money every year and keeps the line longer. Did one busy morning, when all machines started together, push up your kWmax? You fix that for free by spreading the start.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “They contracted twelve hundred kilowatts and never go above six hundred. That capacity could help someone on the waiting list.”',
      recall: [
        {
          q: 'A factory’s connection can physically carry 1,500 kVA, but its transport contract says 900 kW. A new line needs 1,200 kW. What does the factory have to arrange?',
          options: [
            'A higher CTC in its connection and transport agreement',
            'A thicker cable between the factory and the street',
            'A separate contract with its energy supplier for the extra kW',
            'A new balance responsible party for the extra 300 kW',
          ],
          answer: 'A higher CTC in its connection and transport agreement',
          why: 'The cable can do enough, but the CTC is the right to transport, and that is in the connection and transport agreement. The supplier and the balance responsible party handle energy, not transport.',
        },
        {
          q: 'A bakery on a 3 × 25 A connection and a factory both have one very busy morning. Who pays extra for that single peak?',
          options: [
            'The bakery: small consumption pays per month for its peak',
            'The factory: large consumption pays for its highest quarter-hour value of the month',
            'Both the same, since the transport tariff is per kWh',
            'Neither: peaks are paid by the energy supplier',
          ],
          answer: 'The factory: large consumption pays for its highest quarter-hour value of the month',
          why: 'Large consumption pays for the CTC and for the kWmax. A small connection pays a fixed capacity tariff that depends on the size of the connection, so one busy morning costs the bakery nothing extra.',
        },
        {
          q: 'In a congested area a factory waits on the list for 1 MW more CTC, although the cable could carry it. Next door, a warehouse leaves 1.5 MW of its CTC unused all year. What can the operator do?',
          options: [
            'Talk to the warehouse about a lower CTC, which can free capacity for the factory',
            'Give the factory its 1 MW now, because the cable can carry it',
            'Take back the warehouse’s CTC at once, without a conversation',
            'Fine the warehouse for the 1.5 MW it leaves unused',
          ],
          answer: 'Talk to the warehouse about a lower CTC, which can free capacity for the factory',
          why: 'In a congested area unused CTC can be taken back, after a conversation, and that frees room for those waiting. The cable alone does not decide: the CTC is a right the operator has to be able to give.',
        },
        {
          q: 'In a congested area, with which of these customers can the operator ask for part of the CTC back under use it or lose it? Tick all that apply.',
          kind: 'all',
          options: ['A hospital that used a third of its CTC', 'A warehouse that used at most half of its CTC over twelve months', 'A distribution centre that used about 80% of its CTC over twelve months', 'A plant that left 1 MW or more of its CTC unused over twelve months', 'A customer connected for twenty years that used at most half of its CTC over twelve months'],
          answers: ['A warehouse that used at most half of its CTC over twelve months', 'A plant that left 1 MW or more of its CTC unused over twelve months', 'A customer connected for twenty years that used at most half of its CTC over twelve months'],
          why: 'The criterion is at most half over twelve months, or 1 MW or more unused, and it also covers customers connected for years. Hospitals, among others, can be exempt, and a customer that really uses its CTC has nothing to give back.',
        },
        {
          q: 'A cold store in a congested area has a CTC of 600 kW and peaked at 480 kW last year. A new freezer line adds 150 kW. The manager wants to apply for 1,100 kW “to be safe”. What is the best advice?',
          kind: 'best',
          options: [
            'Apply for what the profile shows, about 650 kW: the peak plus the new line, with a small margin',
            'Apply for 1,100 kW anyway, and give back later what proves too much',
            'Do not apply: in a congested area there is no room',
            'Wait until the operator has built more capacity, then apply',
          ],
          answer: 'Apply for what the profile shows, about 650 kW: the peak plus the new line, with a small margin',
          close: 'Apply for 1,100 kW anyway, and give back later what proves too much',
          why: 'The conversation is about the profile: the peak plus the new line comes to about 630 kW, so a small step up is enough. Asking for 1,100 kW to be safe lengthens the waiting list, and waiting or not applying only loses time.',
        },
        {
          q: 'A factory’s kWmax last month is far above its normal peak, because on one morning all machines started at once. What is the best step?',
          kind: 'best',
          options: [
            'Stagger the start-up of the machines, so they do not all switch on together',
            'Ask for a higher CTC so such a morning fits',
            'Ask the operator to take that quarter-hour off the bill',
            'Move to a supplier that charges less for peaks',
          ],
          answer: 'Stagger the start-up of the machines, so they do not all switch on together',
          close: 'Ask for a higher CTC so such a morning fits',
          why: 'A one-off peak from simultaneous start-up is a habit you can change for free. A higher CTC costs money every year and lengthens the waiting list, and you pay the transport tariff to the operator, not to your supplier.',
        },
      ],
      practice: [
        {
          q: 'Match each description to the right term.',
          kind: 'match',
          pairs: [
            ['The physical link with cable, switchgear and meter', 'Connection capacity'],
            ['The right to take power from or feed power into the grid, in kW', 'Contracted transport capacity (CTC)'],
            ['The contract with the operator for both', 'Connection and transport agreement'],
          ],
          why: 'The connection is physical, the CTC is a right, and both are written down in the connection and transport agreement.',
        },
      ],
      situation: {
        scene: 'You’re helping Liander improve the application process for business customers. The data shows that large consumers use on average only 45% of their CTC, while the waiting list grows.',
        ask: 'What do you propose?',
        model: 'Two sides. For new applications, a conversation about the profile, with a worked calculation of simultaneity and smart charging, so customers do not ask for too much “to be safe”. For existing customers in congested areas, apply use it or lose it carefully: first the conversation and the customer’s plans, only then take capacity back. Can we measure how much capacity that frees for the waiting list?',
        rubric: [
          'Tackles the application with a conversation about the profile',
          'Names use it or lose it with the conversation and the customer’s plans',
          'Links the freed capacity to the waiting list',
        ],
      },
      sayIt: 'Explain to a site manager in 60 seconds the difference between their connection and their contracted transport capacity.',
      terms: [
        { term: 'Connection capacity', def: 'The maximum power the physical connection can carry, in kVA.' },
        { term: 'Contracted transport capacity', def: 'The maximum kW the grid operator has agreed to transport for a connection.' },
        { term: 'Connection and transport agreement', def: 'The contract between customer and grid operator about the connection and transport.' },
        { term: 'Small consumption', def: 'Connections up to 3 × 80 A, on the LV cable in the street.' },
        { term: 'kWmax', def: 'The highest quarter-hour value of a month: the average power of the busiest quarter hour, which large consumption pays for.' },
        { term: 'Use it or lose it', def: 'In congested areas the operator may take back contracted transport capacity that stays unused (UIOLI).' },
      ],
    },
    {
      id: 'eng.gridbasics.regulation',
      gist: 'From 2027 a grid operator gets its actual efficient costs back plus a return, so a saving ends up with the customers.',
      title: 'How a grid operator earns its money',
      pre: [
        {
          q: 'A municipality receives complaints: the grid tariffs are rising. Who decides how much income the regional grid operator may collect through those tariffs?',
          options: [
            'The operator itself, after talks with its shareholders',
            'Netbeheer Nederland, the industry association of the grid operators',
            'The municipal board, as owner of the operator',
            'The ACM, with a method for a period of years',
          ],
          answer: 'The ACM, with a method for a period of years',
          why: 'A monopoly without competition could charge too much; that is why the regulator sets the allowed income.',
        },
      ],
      parts: [
        {
          id: 'revenue',
          title: 'What the allowed revenue covers',
          teach: [
            'A monopoly without supervision could charge too much. That is why the ACM sets how much money each operator may collect through tariffs: the allowed revenue. It fixes the calculation in a method decision, for a regulatory period of five years, now 2027 to 2031. From that amount follows each year’s grid tariff that customers pay.',
            'The revenue must cover efficient costs: running the business, depreciation of the grid and a reasonable return on the money invested.\n\nRunning the business is the day-to-day cost, such as technicians and maintenance. Depreciation spreads the cost of a cable, which lasts for decades, over those years. The return lets the operator borrow and invest. The energy itself is not in it: you buy that from your supplier, on a separate bill.',
          ],
          why: [
            'With no competitor, nothing sets the price, so the ACM fixes in advance an amount the grid operator may collect. A five-year period gives calm to invest, and the tariff is that amount spread over the customers.',
            'A cable is needed for decades but costs a lot now. Spreading the cost over its lifetime means each year’s customers pay part of what they use. The return makes sure someone is willing to lend the money.',
          ],
          simpler: [
            'The ACM gives each grid operator a budget, like a municipality fixing the amount for road maintenance. That amount, the allowed revenue, is set for a period of five years, now 2027 up to and including 2031. From it follows each year the grid tariff customers pay.',
            'The budget covers what proper operation costs, as with a rented house: maintenance and fitters, depreciation (the cost of a cable spread over the decades it lasts) and a reasonable return so the operator can borrow and invest. The energy itself is not in it; that is on your supplier’s bill.',
          ],
          ask: ['r0'],
        },
        {
          id: 'method',
          title: 'From yardstick to actual costs',
          teach: [
            'Until 2026 the ACM used yardstick competition: the operators were compared with each other, and their tariffs followed the sector’s average costs. Whoever worked cheaper than average kept the difference as profit. Whoever worked more expensively lost out.',
            'From 2027 that changes. Under cost-based regulation an operator gets back its actual efficient costs, plus a return the ACM sets in advance. Each year the tariffs are corrected from estimates to actual costs.\n\nThe reason: steering on average costs left too little room for the investment the energy transition needs.',
          ],
          why: [
            'Without a real competitor, comparing with the others imitates that pressure: whoever spends less than the average keeps the difference.',
            'When all grid operators must build a lot at once, the average itself rises and fits no one’s needs. A tariff that follows actual costs pays for building when it is needed. The ACM checks the costs are reasonable.',
          ],
          simpler: [
            'Up to and including 2026 it was a contest for the lowest cost. The ACM compared the grid operators and tariffs followed the sector’s average costs. Whoever worked cheaper kept the difference as profit. Whoever was dearer lost out.',
            'From 2027 it works like an expense claim: you get your real, efficient costs back plus a return fixed in advance. Each year tariffs are adjusted from estimate to actual. The reason: steering on averages left too little room for the investments the energy transition needs.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'invest',
          title: 'Why tariffs are rising',
          teach: [
            'Operators invest more than ever, in heavier cables and substations for solar panels, heat pumps and charge points. In 2024 that was over €8 billion. Towards 2040 it is expected to be about €15 billion a year.\n\nAcross all years up to 2040, estimates range from about €195 to €235 billion, depending on assumptions.',
            'Customers do not pay that money in one go. The operator borrows it and earns it back over decades through the tariffs, as depreciation and return.\n\nIn November 2026 the ACM set the tariffs for 2027. An average household then pays about €89 a year more for the transport of electricity.',
          ],
          why: [
            'Every heat pump and charger asks for more electricity, and more electricity per cable means heavier cables and stations. That is digging and material, so the cost per year rises with it.',
            'A cable lasts for decades, so you spread the cost over the years it serves. The grid operator borrows the money and pays it back from the tariffs, which is why they are a little higher year after year.',
          ],
          simpler: [
            'Grid operators replace and reinforce cables and stations like a city widening all its roads. In 2024 that was over €8 billion. Towards 2040 it is around €15 billion a year. Over all years to 2040 together estimates range from about €195 to €235 billion, depending on the assumptions.',
            'As with a mortgage, the grid operator borrows the money now and pays it back over decades through the tariffs, as depreciation and return. Customers do not pay in one go. In November 2026 the ACM set the 2027 tariffs: an average household pays about €89 a year more for transport.',
          ],
          ask: ['r2'],
        },
        {
          id: 'efficiency',
          title: 'How the ACM guards efficiency',
          teach: [
            'If an operator gets its actual costs back, someone must watch for needlessly high costs. That is the ACM. It reviews business processes and monitors costs, can demand an improvement plan, and does not pay back costs it judges evidently inefficient.\n\nIt will also review investment plans more closely.',
            'The new method followed an agreement between operators, grid users and the ACM. The parties agreed not to go to court over the method, apart from one point: the depreciation of the existing grid.\n\nMeanwhile the state and the shareholders are putting in extra capital, so the investments can be paid for.',
          ],
          why: [
            'When costs are paid back, there is no pressure of your own to save: every euro you spend comes back. So the ACM takes over that role by checking that costs are reasonable.',
            'You only get a loan if the lender trusts it will be repaid. A method that the parties agree on gives that certainty, and extra capital from the State fills in what loans do not cover.',
          ],
          simpler: [
            'Whoever gets costs reimbursed needs a checker, as with an expense claim. That is the ACM: it reviews operations, tracks costs, can demand an improvement plan and does not reimburse costs it finds clearly inefficient. It will also review the investment plans in more depth.',
            'An agreement was reached between grid operators, grid users and the ACM: nobody goes to court over the new method, except over the depreciation of the existing grid. The State and the shareholders also put in extra money, so that building can be paid for.',
          ],
          ask: ['r3'],
        },
        {
          id: 'saving',
          title: 'What a saving is worth',
          teach: [
            'For an improvement project this counts in every business case. Under cost-based regulation a saving does not go to investors. Through the yearly correction it reaches customers, as lower tariffs or more work for the same money.',
            'Saving is still worthwhile. The operator gains capacity: the same people can connect and reinforce more while the waiting list grows. And costs well above the sector invite ACM questions.\n\nA typical trap: presenting a saving as profit. A sharp question: “How does this saving count in the regulation, and would the ACM expect it anyway?” Experts also argue whether the new method keeps enough pressure on costs.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator’s costs per customer are 4% above the sector average. A Lean programme, an approach to taking waste out of the work, would cut its operating costs of €600 million a year by 5%: about €30 million a year. The board asks whether that “makes money”.',
            ask: 'How do you answer the board, and do you advise going ahead?',
            reveal: 'Under the cost-based method from 2027 the saving does not stay as profit: through the yearly correction it goes to customers as lower tariffs. The operator moves from 4% above the sector average to just below it.\n\nIt still pays. Costs well above the sector invite ACM questions and perhaps an improvement plan, and costs judged evidently inefficient are not paid back. The strongest argument is capacity: the same people can connect and reinforce more. Ask the regulation department how the ACM will look at it.',
          },
          why: [
            'A tariff follows actual costs, so lower costs mean a lower tariff. The benefit goes to the customers and not to the owner, because the ACM corrects it at the next settlement.',
            'What a saving does bring is time: the same engineers can do more work while demand grows. And a grid operator with higher costs than the rest stands out to the ACM, because it compares costs.',
          ],
          simpler: [
            'Think of a shared savings pot: under cost-based regulation a saving does not go to investors but through the yearly correction to the customers, as lower tariffs or more work for the same money. Keep that in mind in every business case.',
            'Saving still makes sense, like a team working faster: the same people can connect and reinforce more while the queue grows, and costs well above the sector raise questions at the ACM. The trap is presenting a saving as profit. Ask: how does this saving count in the regulation?',
          ],
          ask: ['r4', 'r5'],
        },
      ],
      said: 'What engineers say: “A saving isn’t profit for us. It’s more grid for the same money, and in time a lower tariff.”',
      recall: [
        {
          q: 'Which of these does the allowed revenue of a regional grid operator have to cover? Tick all that apply.',
          kind: 'all',
          options: ['Running the business', 'The energy that customers buy from their supplier', 'The supplier’s margin on the energy it sells', 'Depreciation of the grid', 'A reasonable return on the money invested'],
          answers: ['Running the business', 'Depreciation of the grid', 'A reasonable return on the money invested'],
          why: 'The revenue covers efficient costs: running the business, depreciation of the grid and a reasonable return, so the operator can borrow and invest. Energy is bought from the supplier and sits on a separate bill.',
        },
        {
          q: 'A colleague says the ACM still compares the operators with each other to set their tariff. How does the ACM set a regional operator’s allowed revenue from 2027?',
          options: [
            'By comparing operators; cheaper than average keeps the gain',
            'From its actual efficient costs, corrected each year',
            'Through an auction between the operators every five years',
            'As a fixed amount per customer, the same for each region',
          ],
          answer: 'From its actual efficient costs, corrected each year',
          why: 'From 2027 the ACM uses cost-based regulation. Comparing operators, yardstick competition, was the method until 2026.',
        },
        {
          q: 'A household asks why its grid tariff rises while it does not use more electricity. What is the main reason?',
          options: [
            'Operators invest far more, and customers pay that back through tariffs over decades',
            'The ACM raised the return to reward efficient work',
            'Operators buy more energy from suppliers and pass the price on',
            'Shareholders asked for a higher dividend',
          ],
          answer: 'Operators invest far more, and customers pay that back through tariffs over decades',
          why: 'Operators are investing more than ever for the energy transition, and that money is paid back through the grid tariffs over decades. It is not about the supplier’s energy price or a dividend.',
        },
        {
          q: 'A grid operator’s costs are well above the sector. What can the ACM do?',
          options: [
            'Review its business processes, demand an improvement plan and not pay back evidently inefficient costs',
            'Set its tariff at the sector average, as under the old yardstick method',
            'Cut the allowed revenue of the whole sector by a fixed percentage',
            'Leave it alone: under cost-based regulation actual costs are paid back anyway',
          ],
          answer: 'Review its business processes, demand an improvement plan and not pay back evidently inefficient costs',
          why: 'Under cost-based regulation efficiency is guarded differently: the ACM reviews processes and costs, can demand an improvement plan and does not pay back what it judges evidently inefficient.',
        },
        {
          q: 'A grid operator makes a lasting cost saving. Where does that mainly end up over time?',
          options: [
            'With customers, through lower tariffs',
            'With investors, as a higher dividend',
            'With TenneT, as extra budget for 380 kV',
            'With the ACM, as extra money for supervising the tariffs',
          ],
          answer: 'With customers, through lower tariffs',
          why: 'Under cost-based regulation the ACM corrects the tariffs to actual costs each year, and the shareholders are public bodies.',
        },
        {
          q: 'Under cost-based regulation a saving does not stay with the operator. Which argument for a Lean programme is best for the operator itself?',
          kind: 'best',
          options: [
            'The same people can connect and reinforce more',
            'Customers will pay less in the long run',
            'Shareholders will receive a higher dividend',
            'The ACM will pay the saving back as extra return',
          ],
          answer: 'The same people can connect and reinforce more',
          close: 'Customers will pay less in the long run',
          why: 'The saving itself goes to customers through the yearly correction, so it is no profit argument and a lower tariff is not the operator’s own gain. What the operator gains is capacity, while the waiting list grows, and a cost level the ACM does not question.',
        },
      ],
      practice: [
        {
          q: 'Put the steps in order, from the decision to the correction.',
          kind: 'order',
          items: [
            'The ACM sets the method for 2027–2031 in a method decision',
            'Each year the tariff is set from the allowed revenue, using estimated costs',
            'During the year the operator makes its actual costs',
            'The tariff is corrected from the estimates to the actual efficient costs',
          ],
          why: 'The method decision comes first and covers five years. Each year’s tariff is set in advance from estimates; once the costs are known, the tariff is corrected to the actual efficient costs.',
        },
      ],
      situation: {
        scene: 'You present the business case of an improvement programme at Enexis. A controller says: “Nice, but savings go to the customer anyway. Why would we do this?”',
        ask: 'What do you answer?',
        model: 'True, it goes to the customer through lower tariffs, and from 2027 faster than before, because the ACM pays back actual efficient costs. That is the point of a regulated monopoly. What we gain is capacity, connecting and reinforcing more with the same people while the waiting list grows, and a cost level the ACM will not question. Can we also express the business case in extra connections per year?',
        rubric: [
          'Acknowledges how regulation passes savings to the customer',
          'Names the ACM’s efficiency review as a reason to act',
          'Reframes the value as capacity for connecting and reinforcing',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds why their grid tariff is rising while they are not using more electricity.',
      terms: [
        { term: 'Allowed revenue', def: 'The amount a grid operator may collect through tariffs, as set by the ACM: efficient costs plus a reasonable return.' },
        { term: 'Method decision', def: 'The ACM decision that sets, for a regulatory period, how the allowed revenue is calculated.' },
        { term: 'Regulatory period', def: 'The period a method decision applies to, five years for the regional grid operators.' },
        { term: 'Yardstick competition', def: 'Regulation in which operators are compared with each other: whoever works cheaper than average keeps the difference; the ACM’s method until 2026.' },
        { term: 'Cost-based regulation', def: 'Regulation in which the operator gets back its actual efficient costs plus a return set in advance; the ACM’s method from 2027.' },
        { term: 'Grid tariff', def: 'What a customer pays the grid operator for connection and transport, separate from the supplier’s energy bill.' },
      ],
    },
    {
      id: 'eng.gridbasics.congestion',
      gist: 'Grid congestion is overload at peak moments; building takes years, so the existing grid must be used better, for example with flexibility.',
      film: 'eng.gridbasics.congestion',
      title: 'Grid congestion',
      pre: [
        {
          q: 'A substation is officially “congested”. For how many hours a year is it typically actually overloaded?',
          options: ['About the whole year, day and night', 'Often tens to a few hundred hours', 'About half of the year, in the summer', 'Hardly any hours: it is a legal status on paper'],
          answer: 'Often tens to a few hundred hours',
          why: 'Congestion is about the peak hours; most of the year there is room left.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What grid congestion is',
          teach: [
            'Grid congestion means that at peak moments, the demand for transport capacity is higher than what part of the grid, a cable, transformer or substation, can safely carry.\n\nIt can be on the consumption side, for example an industrial area that wants more power, or on the feed-in side, for example solar parks in a rural area pushing power into the grid. Large parts of the Netherlands are now congested for one or both.',
          ],
          why: [
            'A cable or transformer may only carry a certain current, or it gets too warm. If all customers together ask for more at one moment, there is congestion. The same holds the other way, for electricity pushed onto the grid.',
          ],
          simpler: [
            'Grid congestion is a traffic jam: at peak times more cars want through than the road holds. The road is the transport capacity: how much power a cable, transformer or substation can safely pass. Power does not stand still in the jam, but the grid gets overloaded. It can be demand, like an industrial estate, or feed-in, like solar parks.',
          ],
          ask: ['r4'],
        },
        {
          id: 'waiting',
          title: 'Who ends up waiting',
          teach: [
            'In congested areas, new large consumers (connections above 3 × 80 A, about 55 kVA: a supermarket, a factory, a charging hub) and existing ones that want more capacity end up on a waiting list. Thousands of companies are waiting.\n\nSmall connections, such as homes and small shops, used to have capacity set aside; since July 2026 they follow the same priority rules, so in some regions they can have to wait too. The public capacity map shows where there is room and where not.',
          ],
          why: [
            'Every new connection pushes the peak further past the limit when the grid is already full. So the grid operator cannot connect everyone at once; whoever cannot, goes on the queue and follows when room frees up.',
          ],
          simpler: [
            'Large connections, like a supermarket, factory or charging hub, join a waiting list when the grid is full, like at a busy restaurant with no free tables. Since July 2026 the same rules apply to small connections, so in some places households too may have to wait. The capacity map shows where there is still room.',
          ],
          ask: ['r1'],
        },
        {
          id: 'slow',
          title: 'Why building takes years',
          teach: [
            'Reinforcing the grid takes years: a new substation often takes 5 to 10 years, including permits, land and space for cables under the street. MV reinforcement is faster, but still months to years. Technicians, transformers and digging space are all scarce.\n\nSo building alone will not solve congestion this decade; the existing grid has to be used better.',
          ],
          why: [
            'Building a station needs land, a permit and space underground for cables, and each of those already takes long. Because all grid operators are building at once, there is a shortage of engineers and transformers.',
          ],
          simpler: [
            'Expanding the grid is like widening a road: you need permits, land and room under the street, and people and materials are scarce. A new substation often takes 5 to 10 years. MV reinforcement, making the medium-voltage grid stronger with thicker cables for example, is quicker but still takes months to years. Building alone will not solve it this decade.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hours',
          title: 'Full for only a few hours',
          teach: [
            'A congested station is rarely full all year. Sort the 8,760 hours of a year from high to low load, and the part above the station’s limit is usually only tens to a few hundred hours.\n\nThat is why the sharp question about any full station is: for how many hours a year is it really over its limit, and by how much?',
          ],
          example: {
            kind: 'worked',
            text: 'An industrial area is fed by a 30 MVA substation. Peak load is 29 MVA, and three companies want 6 MVA more. The answer is a waiting list until the new substation is ready in about 7 years.\n\nThe operator looks closer: the load is above 24 MVA for only 180 hours a year, about 2% of the time. A cold store agrees to shift 4 MVA of cooling away from those hours for a fee, and one company accepts a contract without capacity at peak hours. Two of the three can connect within a year.',
          },
          film: true,
          why: [
            'A grid carries the highest peak, but that peak is short and the load is lower the rest of the year. So a station can be full for a few hundred hours and have room to spare for thousands.',
          ],
          simpler: [
            'A station is rarely full the whole year, like a motorway that only jams at rush hour. Of the 8,760 hours in a year it is usually only tens to a few hundred above its limit. That limit, in MVA, is what the station can safely handle. So ask: how many hours is it really above it?',
          ],
          ask: ['r0'],
        },
        {
          id: 'flex',
          title: 'Paying to shift the peak',
          teach: [
            'Congestion management means paying or contracting customers to use less or feed in less at peak moments. Grid operators often buy this flexibility through GOPACS, the joint platform of the Dutch grid operators where they post requests and companies offer to shift.\n\nA flexible contract gives a customer capacity except at peak hours, or for a set share of the year, usually at a lower tariff. Since most congestion lasts a few hundred hours a year, a little flexibility frees a lot of room.',
          ],
          why: [
            'If the peak lasts only a few hundred hours, you only need to shift that part to stay under the limit. Building for a few hours a year costs more, so the operator pays customers to move their peak.',
          ],
          simpler: [
            'Like rush-hour avoidance: you get paid for travelling outside the peak. A grid operator pays customers to take or feed in less at peak times. Often via GOPACS, the platform where requests and offers to shift meet. Because congestion only matters a few hundred hours a year, a little flexibility frees up a lot of room.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'first',
          title: 'Who gets scarce capacity first',
          teach: [
            'What experts argue about: who gets scarce capacity first. Since 2024 the ACM has let grid operators put social projects ahead of first come, first served: first projects that relieve congestion, then safety (such as hospitals), then basic needs (such as housing and education). A court annulled that first framework in March 2025; the new one keeps the same order and, since July 2026, also covers small connections. Others wait longer.',
          ],
          why: [
            'When room is scarce, someone has to choose, and first come, first served ignores what the room is for. Priority for projects that relieve congestion frees up more room at once, and after that comes what society needs most.',
          ],
          simpler: [
            'At a busy exit the ambulance goes first. Since 2024 grid operators may, with the ACM’s approval, give priority to social projects: first those that relieve congestion, then safety, then housing and education. A court annulled the first framework in March 2025; the new one keeps that order and also covers small connections. Whoever is further down waits longer.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “The station is only full 200 hours a year. Find customers who will shift in those hours (flex) and we can let people on.”',
      recall: [
        {
          q: 'A substation is on the congested list. Its load data show 150 hours a year above its limit. How would you describe that to a business owner who is told the station is full?',
          options: [
            'Over its limit for most of the year, with 150 hours as the worst stretch',
            'Over its limit in under 2% of the year, with room in most other hours',
            'Not really congested, because 150 hours is too few to count',
            'Safe, because overload for a few hundred hours does little harm',
          ],
          answer: 'Over its limit in under 2% of the year, with room in most other hours',
          why: 'In 150 hours the load is above the limit, a little under 2% of the 8,760 hours of a year. Congestion is about the peak moments; in most other hours there is still room.',
        },
        {
          q: 'A greenhouse grower in a congested area wants to expand and asks its grid operator for a connection much larger than 3 × 80 A. What is the most likely answer?',
          options: [
            'A larger connection within a few weeks, because the operator keeps spare capacity for expansions',
            'A refusal for good, because large consumers can no longer apply there',
            'A larger connection at once, if the grower pays for the extra cable',
            'A place on the waiting list until the operator has capacity for it',
          ],
          answer: 'A place on the waiting list until the operator has capacity for it',
          why: 'New large consumers (above 3 × 80 A) and customers who want more are the ones who go on the waiting list. Spare capacity for expansions or a quickly paid cable is not how it works in a congested area.',
        },
        {
          q: 'A water treatment plant agrees to delay its pumping until after the evening peak, for a fee from the grid operator. Which measure is this?',
          options: [
            'Congestion management: a customer is paid to use less at the peak',
            'Grid reinforcement: the operator adds capacity at the substation',
            'A waiting list: the request is postponed until capacity is available',
            'Social prioritisation: projects with a public purpose are served first',
          ],
          answer: 'Congestion management: a customer is paid to use less at the peak',
          why: 'The plant is paid to shift its use out of the peak, which frees capacity on the existing grid at the moment it is full. Reinforcement builds new capacity, a waiting list postpones a request and prioritisation orders projects.',
        },
        {
          q: 'An operator wants to free up room on a station that is over its limit for about 120 hours a year. Why can a modest flexible contract be enough?',
          options: [
            'The flexible customer stays off the grid for most of the year',
            'A flexible contract raises the station’s limit as soon as it is signed',
            'Only the load in that small number of hours has to move away',
            'The operator can add a second transformer within a few months',
          ],
          answer: 'Only the load in that small number of hours has to move away',
          why: 'The overload sits in a small number of hours, so shifting the load out of those hours keeps the station within its limit. The limit itself does not change, and the customer stays connected the rest of the year.',
        },
        {
          q: 'In a rural area a wind farm and a new charging hub share a substation. Tick every situation that is grid congestion.',
          kind: 'all',
          options: ['On a windy night the wind farm wants to feed in more than the cable can safely carry', 'The substation is loaded to about 60% at its busiest moment of the year', 'A neighbourhood loses power for an hour after a cable fault', 'The grid frequency drifts a little away from 50 Hz for a few minutes', 'In the evening peak the charging hub wants more power than the substation can safely carry'],
          answers: ['On a windy night the wind farm wants to feed in more than the cable can safely carry', 'In the evening peak the charging hub wants more power than the substation can safely carry'],
          why: 'Congestion is demand above what part of the grid can safely carry at peak moments, on the feed-in side (the wind farm) or the consumption side (the hub). A substation at 60% has room, and an outage after a fault or a drifting frequency is a different problem from demand above what the grid can carry.',
        },
        {
          q: 'An alderman asks for a new substation to relieve a congested industrial estate, and wants it within two years. What is the most realistic reply?',
          options: [
            'That is unlikely: permits, land and cable routes usually take a new substation 5 to 10 years',
            'That is possible if the operator hires more technicians, since the building work on a substation takes a few months',
            'That is possible if the municipality grants the permits quickly and the land for the substation is available',
            'That is possible if the operator orders the transformer early, since delivery is the main delay for a substation',
          ],
          answer: 'That is unlikely: permits, land and cable routes usually take a new substation 5 to 10 years',
          why: 'A new substation often takes 5 to 10 years: permits, land and space for cables under the street. Technicians and transformers are scarce too, so extra staff or an early order does not bring it within two years.',
        },
        {
          q: 'A new housing estate and a data centre apply on the same day for scarce capacity in an area with social prioritisation. What decides who is helped first?',
          options: [
            'The size of the connection, with the smaller request served first',
            'Whether the project relieves congestion, serves safety or meets basic needs such as housing',
            'The price an applicant is willing to pay for the capacity',
            'The date of the application, since first come, first served stays the rule',
          ],
          answer: 'Whether the project relieves congestion, serves safety or meets basic needs such as housing',
          why: 'With social prioritisation the order follows what the project does: first projects that relieve congestion, then safety, then basic needs such as housing. Size, price and date of application do not decide it; first come, first served is the default without prioritisation.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Congestion management', 'Paying or contracting customers to use less or feed in less at the peak'],
            ['GOPACS', 'The joint platform of the grid operators where companies offer to shift'],
            ['Flexible contract', 'Capacity except at peak hours, usually at a lower tariff'],
          ],
          why: 'Congestion management is the idea, GOPACS is where the operators buy it, and a flexible contract is the connection agreement that builds it in.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project to shorten the waiting list for business connections. A manager says: “Nothing can be done until the new substation is built.”',
        ask: 'What do you ask?',
        model: 'For how many hours a year is the substation actually over its limit, and how much above it? If it is a few hundred hours, are there customers on the waiting list who could accept a time-bound or flexible contract, or existing customers who could shift load for a fee? Can we look at the load profile and the waiting list together?',
        rubric: [
          'Asks how many hours and by how much the station is overloaded',
          'Proposes flexible contracts or congestion management',
          'Links the load profile to the waiting list',
        ],
      },
      sayIt: 'Explain to an entrepreneur in 60 seconds why they cannot get a bigger connection right now, and what options exist.',
      terms: [
        { term: 'Grid congestion', def: 'Overload at peak moments: a cable, transformer or station has to carry more power than it safely can.' },
        { term: 'Large consumer', def: 'A customer with a connection above 3 × 80 A; in congested areas these wait for capacity.' },
        { term: 'Capacity map', def: 'Public map of the grid operators showing where the grid still has room to take power and to feed power in.' },
        { term: 'Congestion management', def: 'Paying or contracting customers to use less or feed in less at peak moments (called flex), so more customers fit on a full grid.' },
        { term: 'GOPACS', def: 'The joint platform of the Dutch grid operators for buying flex against congestion, mainly as redispatch: one company takes or produces less at an agreed moment, and another takes or produces more.' },
        { term: 'Flexible contract', def: 'A connection contract with capacity except at peak hours or for a set share of the year, in return for a lower tariff. The company is flexible in when it may use power.' },
      ],
    },
    {
      id: 'eng.gridbasics.scarcity',
      gist: 'Transport scarcity is an expected shortfall: today\'s peak plus committed capacity and growth exceeds capacity; congestion is overload now.',
      title: 'Transport scarcity, the capacity map and the queue',
      pre: [
        {
          q: 'An area is red on the capacity map, but no cable there is overloaded today. How can that be?',
          options: ['The map is usually a few years behind', 'Red means there is a fault somewhere', 'The map covers feed-in from solar parks, not use', 'Red also counts capacity already promised'],
          answer: 'Red also counts capacity already promised',
          why: 'Red means transport scarcity: the expected peak, including capacity already promised to new customers, is larger than what the grid can carry.',
        },
      ],
      parts: [
        {
          id: 'future',
          title: 'Overload now, shortage ahead',
          teach: [
            'Two words often get mixed up in conversation. Grid congestion in the strict sense is overload now: at peak moments the grid is asked for more than a cable or station can safely carry. Transport scarcity is an expectation: there may be room today, but the operator expects a shortfall soon.',
            'How does it work that out? That future peak is the current peak, plus the capacity already promised to new customers (even if they are still building), plus natural growth at existing customers. Think of a restaurant: few guests tonight, but every table is already booked.\n\nWhat the news calls “grid congestion” is usually transport scarcity.',
          ],
          why: [
            'A grid has to be safe not only today but later too. Promised connections will use room and building takes years, so the grid operator looks at what is coming and not only at now.',
            'A promised connection is a right to use the capacity, even if the customer is not there yet. As in the restaurant, the grid operator has to count on full occupancy, not on tonight’s empty tables.',
          ],
          simpler: [
            'Grid congestion is a jam that is there now. Transport scarcity is a hotel that is empty tonight but already fully booked: there is room today, but the grid operator expects a shortfall soon.',
            'This is how the grid operator counts: the current peak, plus the capacity already promised to new customers, even if they are still building, plus the growth at existing customers. As with the hotel, the bookings count, not tonight’s guests. What the news calls grid congestion is usually transport scarcity.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'map',
          title: 'What red on the map means',
          teach: [
            'The capacity map is a public map from the grid operators. It shows per area whether there is room left, separately for offtake (taking power from the grid) and for feed-in (putting power onto the grid). An area can therefore be red for offtake and green for feed-in.',
            'Red means transport scarcity: no new or bigger connections whose capacity is always available (firm transport), and applications go on a queue. Red is not a fault, and the cables need not be full today: it is about the expected peak. In-between colours show limited room or an ongoing study.\n\nThe map looks per station or area. A red area can contain streets where the local grid still has room, and the other way round.',
          ],
          why: [
            'Use and feed-in load the grid at their own moments: use on winter evenings, feed-in on sunny afternoons. So each direction has its own limit and its own colour.',
            'Red comes from a calculation of the expected peak, not a measurement of today. The station may have room now, but promised and expected demand will not fit later. The limit sits at the station, not in every street.',
          ],
          simpler: [
            'A weather map for the grid: the capacity map shows per area whether there is still room, separately for demand (taking power) and feed-in (putting power back). So an area can be red for demand and green for feed-in. It is a public map from the grid operators.',
            'Red is a full diary, not a broken light: the diary is booked solid while there is still time today. Red means no new or heavier connections with always-available capacity are added and requests go on the waiting list. The cables need not be full today; it is about the expected peak.',
          ],
          ask: ['r4'],
        },
        {
          id: 'study',
          title: 'Study first, then the queue',
          teach: [
            'Before an operator says no, it must study whether congestion management can create room. That means: are there customers willing to limit their peak for a fee or under a different contract? The Electricity System Code (the Grid Code until February 2026), the rulebook that operators follow, requires this. The study is published.',
            'Only if it does not yield enough does the application go on the queue. There the default is first come, first served. Once capacity frees up, the customer is connected.\n\nWith social prioritisation, projects that relieve congestion go first, then safety, then basic needs such as housing and education.',
          ],
          why: [
            'Using the grid better is often faster than reinforcing it. Only if customers cannot or will not shift their peak is there really no room. So the grid operator must investigate first and publish it, so it can be checked.',
            'First come, first served is the simplest and most neutral order. Priority is an exception that is only possible if the social reason is clear: a project that relieves congestion makes more room for everyone.',
          ],
          simpler: [
            'Before a municipality says no to a permit it must first see whether it can be done differently. A grid operator likewise first has to investigate whether customers, for payment or under another contract, are willing to cut their peak: congestion management. The System Code, the grid operators’ rulebook, requires it, and the study is published.',
            'Only when that does not give enough room does a request join the queue. The default there is first come, first served, like at a baker’s. When room becomes free, the customer is connected. With social prioritisation, projects that relieve congestion go first, then safety, then housing and education.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'queue',
          title: 'The queue today',
          teach: [
            'The queue is the list of customers waiting for transport capacity. In mid-2026 the regional grid operators (Liander, Enexis, Stedin and smaller ones) had about 15,500 offtake requests from businesses and institutions on the queue, together about 10 GW (government progress report, autumn 2026). The figure keeps moving.',
            'Small consumption (homes, small shops) and large consumption (factories, supermarkets) each used to have a reserve of their own. Since 1 July 2026 there is one queue for both, with the same priority rules; the separate reserve for small consumption has ended.\n\nA municipality that builds homes and schools wants a place in that queue too. Since autumn 2026 municipalities can apply for capacity up to ten years ahead for this. That creates no extra room, but a timely place in the queue.',
          ],
          why: [
            'The queue is the sum of requests the grid cannot yet honour. It only moves when capacity frees up through building or through room that someone no longer needs.',
            'One queue with the same priority rules treats all customers equally, instead of room being locked for one group. A municipality applies ahead because building takes years: whoever applies only when the homes are standing is too late.',
          ],
          simpler: [
            'The queue is a waiting list, like at a sports club: everyone is on it until there is a place. In mid-2026 the regional grid operators had about 15,500 requests from companies and institutions waiting, together about 10 GW. The figure keeps changing.',
            'Small and large customers first each had their own waiting list. Since 1 July 2026 there is one line with the same priority rules. A municipality building homes and schools can now request capacity up to ten years ahead. That makes no extra room, but it does secure a timely place in the line.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'check',
          title: 'Today’s peak or promises?',
          teach: [
            'In projects you keep seeing the same things: customers who do not know whether their problem sits with the regional operator or with TenneT (the operator of the national high-voltage grid), applications that are too large “to be safe”, and queues nobody explains well.',
            'Experts argue whether counting promised but unused capacity turns an area red too early; use it or lose it is one answer to that. That is the rule that promised capacity a customer does not use can be taken back, so others can have it.\n\nA sharp question: “Is this area red because of today’s peak, or because of what we have already promised?”',
          ],
          example: {
            kind: 'worked',
            text: 'A Liander substation can carry 60 MW of offtake. Last year’s peak was 48 MW, so there seems to be 12 MW of room. But 9 MW is already promised to new customers who are still building, and existing customers grow by about 2 MW a year, for two years until the reinforcement is ready.\n\nTogether the future peak is 48 plus 9 plus 4, about 61 MW. That is above 60 MW: transport scarcity, even though the station has room today. New applications go on the queue, and Liander starts a congestion management study.\n\nIf part of the 9 MW is never used, the picture changes; that is why use it or lose it counts.',
          },
          why: [
            'The limit can lie with the regional grid operator or with TenneT, and what you do differs by side. A request that is too big “to be safe” holds unused room and makes the queue longer than needed.',
            'Promised capacity counts towards the expected peak, even if nobody uses it. So an area can be red while the grid is only half full. Use it or lose it takes back that unused promise, so the sum gets smaller.',
          ],
          simpler: [
            'You see the same three things again and again: customers who do not know whether the problem is with the regional grid operator or with TenneT, requests that are too large to be safe, and queues nobody explains well. Like a route app saying it is busy without saying where. TenneT runs the national high-voltage grid.',
            'Is an area red because of today’s busyness or because of promises? Like a restaurant that has already promised its tables while guests fail to show up. Use it or lose it, the rule that promised but unused capacity can be taken back, is an answer. Experts wonder whether counting promises turns an area red too early.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “There is room today, but it has already been given away. Red on the map is about tomorrow.”',
      recall: [
        {
          q: 'A station can carry 40 MW and peaks at 31 MW today. 6 MW is promised to customers who are still building, and the operator expects 2 MW of growth. What do you say about the room?',
          options: [
            'There is 9 MW of room: for new applications today’s peak counts',
            'There is no room left: the promised 6 MW counts twice',
            'About 1 MW is left: the promised 6 MW and the 2 MW growth are already taken off',
            'There is 9 MW of room, as long as those customers are not yet really using their 6 MW',
          ],
          answer: 'About 1 MW is left: the promised 6 MW and the 2 MW growth are already taken off',
          why: 'The future peak is 31 plus 6 plus 2, so 39 MW of the 40. Promised capacity counts once, and before the customers use it.',
        },
        {
          q: 'Area A is overloaded today at the evening peak. Area B is not overloaded today, but the operator expects a peak above capacity soon. Which words fit?',
          options: [
            'Both have grid congestion in the strict sense, because both count as full',
            'A has transport scarcity and B has grid congestion',
            'A has grid congestion in the strict sense and B has transport scarcity',
            'B has grid congestion, because an expected overload counts as overload now',
          ],
          answer: 'A has grid congestion in the strict sense and B has transport scarcity',
          why: 'Grid congestion in the strict sense is overload now, as in A. Transport scarcity is an expected shortfall, as in B, where promises and growth push the future peak above capacity.',
        },
        {
          q: 'An operator in a red area gets an application from a bakery and wants to put it straight on the queue to save time. What does the System Code require first?',
          options: [
            'Approval from the ACM, the regulator, for this one application',
            'A new capacity map of the area before the application is handled',
            'A published study of whether congestion management can create room',
            'A check that the bakery has first asked TenneT for capacity',
          ],
          answer: 'A published study of whether congestion management can create room',
          why: 'Before an operator says no, it must study whether customers willing to limit their peak can create room. Only if that does not yield enough does the application go on the queue.',
        },
        {
          q: 'In a red area a small bakery and a large factory apply for capacity in the same month. How does the queue treat them since 1 July 2026?',
          options: [
            'The bakery goes first, because small consumption has its own reserve',
            'The factory goes first, because larger applications are handled first',
            'The bakery has to wait until the area turns green again',
            'They stand in one queue with the same priority rules',
          ],
          answer: 'They stand in one queue with the same priority rules',
          why: 'The separate reserve for small consumption ended on 1 July 2026. There is now one queue with the same rules for small and large consumption.',
        },
        {
          q: 'On the capacity map a station area is red for offtake and green for feed-in. Tick every statement that can be true for that area.',
          kind: 'all',
          options: ['A fault at the station explains the red colour', 'New or bigger offtake connections with firm transport are not available there', 'New solar parks are refused feed-in because the area is red', 'The cables in the area are not overloaded today', 'Some streets in the area still have room on their local grid'],
          answers: ['New or bigger offtake connections with firm transport are not available there', 'The cables in the area are not overloaded today', 'Some streets in the area still have room on their local grid'],
          why: 'Red for offtake means transport scarcity: no new firm offtake, even if the cables are not overloaded today and some streets have room. Offtake and feed-in are separate on the map, so green for feed-in is no refusal, and red is not a fault.',
        },
        {
          q: 'A municipality plans 600 homes and a school for 2033. What can it do in 2026 to get a timely place in the queue?',
          options: [
            'Wait until 2031, because applications are accepted at most five years ahead',
            'Ask TenneT directly, because municipalities do not apply to the regional operator',
            'Apply now, which makes extra room at the station for these projects',
            'Apply now for capacity up to ten years ahead: that gives a place, not extra room',
          ],
          answer: 'Apply now for capacity up to ten years ahead: that gives a place, not extra room',
          why: 'Municipalities can apply up to ten years ahead for housing and schools. That creates no extra room at the station, but secures a timely place in the queue.',
        },
        {
          q: 'Three years ago developers were promised 20 MW in a red area, and none of it has been used. The municipality says the area turned red too early. What is the strongest proposal?',
          options: [
            'Stop counting promises, so the map shows today’s peak',
            'Raise the station’s limit on paper, so the promises fit',
            'Take back promised capacity that stays unused (use it or lose it), so it can go to others',
            'Colour the area green until the developers start taking power',
          ],
          answer: 'Take back promised capacity that stays unused (use it or lose it), so it can go to others',
          why: 'Promised capacity counts in the future peak even if nobody uses it. Taking back what stays unused creates real room. Ignoring promises breaks agreements, and recolouring the map or raising a limit on paper creates no real room.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of an application in a red area in order, first to last.',
          kind: 'order',
          items: [
            'A customer applies for new or bigger capacity',
            'The operator studies whether congestion management can create room',
            'The study does not yield enough room, so the application goes on the queue',
            'The customer is connected once capacity becomes available',
          ],
          why: 'The application comes first. Before an operator says no, it must study whether congestion management can create room, and only if that is not enough does the application go on the queue, where it waits for capacity.',
        },
      ],
      situation: {
        scene: 'You’re at Enexis in a conversation with an alderwoman. She points at the capacity map: “By your own measurements the station is only 80% loaded. Why is it red then?”',
        ask: 'How do you explain it, and what do you ask back?',
        model: 'Red is about transport scarcity, not today’s load: the current peak plus what has already been promised to customers who are still building, plus growth. Those promises are commitments we have to keep. What I would ask back: which of the municipality’s projects matter most, and do they fall under social prioritisation? And is there power among the promises that is probably not going to be used?',
        rubric: [
          'Explains the difference between load now and transport scarcity',
          'Names promises and growth as part of the future peak',
          'Asks about the municipality’s priorities and unused promises',
        ],
      },
      sayIt: 'Explain to an alderman in 60 seconds why an area can be red on the map while the cables are not full today.',
      terms: [
        { term: 'Transport scarcity', def: 'The grid may not be full today, but the expected peak (now plus promised plus growth) is larger than what it can carry.' },
        { term: 'Offtake', def: 'Taking power from the grid; the opposite of feed-in.' },
        { term: 'Feed-in', def: 'Putting power onto the grid, from solar panels, wind turbines or batteries; the opposite of offtake.' },
        { term: 'Queue', def: 'The list of customers waiting for transport capacity, by default first come, first served.' },
        { term: 'Social prioritisation', def: 'Rules from the ACM, the regulator, that let operators put socially important projects ahead in the queue.' },
      ],
    },
    {
      id: 'eng.gridbasics.options',
      gist: 'Start with your own profile and lower the peak yourself, with peak shaving, a battery or together with neighbours in an energy hub.',
      title: 'What a large consumer can do itself',
      pre: [
        {
          q: 'A company is on the queue for 2 MW extra. Which question usually opens up the most room?',
          options: ['At which hours do you really need that power?', 'How much energy do you use in a whole calendar year?', 'How many people work at this site?', 'How long has the cable to your building been in the ground?'],
          answer: 'At which hours do you really need that power?',
          why: 'The grid is full only part of the time. Whoever can stay out of those hours can often be helped sooner.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'Start with your own profile',
          teach: [
            'A customer on the queue does not have to sit still. Start with its own profile: how much power do you ask for, and when? Your meter records it every quarter hour (quarter-hour values). Plot them and you often see that the peak comes from a few mornings when all machines start at once.',
            'Peak shaving means cutting off the highest peaks. Peak shaving behind the meter, with control that briefly turns chargers or cooling down, lowers that peak without changing anything on the grid. Behind the meter means on your side of the connection.\n\nThat helps twice. The kWmax on the bill gets lower: that is the highest quarter-hour power of the month, which you pay for. And you stay within your CTC, the contracted transport capacity you agreed with the operator.',
          ],
          why: [
            'Quarter-hour values show when demand sticks out above the rest. A peak often arises because everything starts up at once, not because of the total, and you can change that without touching the grid.',
            'A lower peak means asking the grid for less power. The bill follows the highest quarter-hour and the CTC is the room you have to be able to use, so one lower peak helps with both.',
          ],
          simpler: [
            'A waiting customer starts with his own profile, like checking your bank account before you start to economise. The meter records every quarter of an hour how much power you ask for. Put that in a chart and you often see the peak comes on a few mornings, because all machines start at once.',
            'Peak shaving means cutting off the highest peaks, like an amusement park spreading the crowd with timed tickets. Behind the meter, on your side of the connection, a control briefly turns back chargers or cooling. That helps twice: the kWmax on your bill (the highest quarter-hour power of the month) gets lower and you stay within your CTC.',
          ],
          ask: ['r0'],
        },
        {
          id: 'battery',
          title: 'Battery, own solar and hybrid',
          teach: [
            'A battery of its own absorbs peaks: it charges when it is quiet and discharges at the peak, so you draw less from the grid at the busiest moment. A battery is expensive, though.\n\nBe careful if the battery also trades on the electricity market. Then it charges when power is cheap. If that is the busiest moment of the grid, its charging adds to the peak instead of lowering it.',
            'Own generation, such as solar panels on the roof, covers part of your use on the spot. Less then comes from the grid.\n\nA hybrid installation has two sources, such as an electric boiler with the gas boiler as back-up. When there is room on the grid it runs on electricity. Otherwise it falls back on gas.',
          ],
          why: [
            'A battery moves energy in time: it takes electricity when it is quiet and gives it back at the peak. That way you draw less from the grid at the busiest moment, while the yearly total stays the same.',
            'A hybrid installation can switch source at the busiest moment: gas when the grid is full, electricity when there is room. Own generation tops up directly during the day, so the cable does not have to carry that part.',
          ],
          whyMore: [
            'An electricity price follows the market, not the load on the local cable. Cheap can mean plenty of sun or wind, while those same hours are busy on the local grid. A battery that follows the price can therefore charge at the same time as the peak.',
            null,
          ],
          simpler: [
            'A battery is a buffer, like a freezer where you keep bread: you fill it when it is quiet and use it when it is busy. It is expensive though. Take care if it also trades on the power market: if it charges at the grid’s busiest moment, that charging adds to the peak.',
            'Own generation, like solar panels, is a vegetable garden: part of what you need comes from your own plot, so less from the shop, the grid. A hybrid installation has two sources: an electric boiler with a gas boiler as backup. If there is room on the grid, it runs on electricity, otherwise on gas.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hub',
          title: 'Energy hub and group agreement',
          teach: [
            'More is possible together with the neighbours. In an energy hub, companies on one site pool their demand, generation and storage, so one company’s peak falls in another’s trough. A bakery runs at night, a cold store by day, a charging hub in the evening. Together they never ask for everything at once.',
            'In late 2025 the ACM set the group transport agreement: companies sign one transport contract with the operator together and share the capacity among themselves. Operators signed the first ones already in 2025; from 1 January 2027 they must offer it. The ACM is the regulator of the energy market.\n\nThe group is not given the sum of the separate applications. It needs less, because the peaks do not coincide.',
          ],
          why: [
            'Peaks do not coincide if companies work at different times. A cable must carry the sum of the simultaneous demand, not the sum of all maxima. Pooling makes that sum lower than adding up separate requests.',
            'A shared contract lets companies divide room among themselves and shift in time, because they share one ceiling. Since their peaks do not coincide, that ceiling is lower than the sum of separate CTCs.',
          ],
          simpler: [
            'An energy hub is like a car-sharing car: companies share one vehicle because they need it at different times. A bakery runs at night, a cold store by day, a charging hub in the evening. One’s peak falls in another’s trough, so together they never ask for everything at once.',
            'It is like a shared meeting room: companies take out one transport contract together with the grid operator and divide the power among themselves. That is the group transport agreement, laid down by the ACM. From 1 January 2027 operators must offer it. The group gets less than the sum of the separate requests, because the peaks do not coincide.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pooling',
          title: 'Sharing a cable: cable pooling',
          teach: [
            'In cable pooling, two generators share one connection. It works when their peaks do not coincide: the sun delivers mostly at midday and in summer, wind more often in winter and at night. That fits more generation on the same cable.',
            'Two solar parks sharing is less clever, because they deliver at the same moment and fill the cable together at noon. A plant that runs day and night is a poor partner too: it uses the cable all the time.\n\nFlexible contracts with the operator itself, such as a contract with times when capacity is limited, are covered in another lesson: Grid planning and the transition.',
          ],
          why: [
            'A cable carries a maximum, and a generator only fills it when it produces. Sun and wind produce at different times, so when one is quiet the cable is free for the other. Together they use it more.',
            'Two generators with the same peak fill the cable at once and so have to hold back. A generator that always runs leaves no room. Only if the peaks differ does one fit into the other’s valleys.',
          ],
          simpler: [
            'With cable pooling two generators share one connection, like two people sharing a car they drive at different times. Solar works mostly by day and in summer, wind more often at night and in winter. So they rarely clash, and more generation fits on the same cable.',
            'Two solar parks are like two colleagues on the same shift: they want the cable at the same moment, at twelve noon. A plant running day and night is a poor partner too, because it always uses the cable.',
          ],
          ask: ['r2'],
        },
        {
          id: 'together',
          title: 'Where the options get stuck',
          teach: [
            'For every option the customer must really keep it up, also in a cold week. In practice these options get stuck more often on organisation than on technology: who is liable if one company leaves the hub, who meters, who controls?',
            'Experts argue whether customers are solving the operator’s problem this way, or the operator theirs. A grid operator is glad of customers who shift on their own, because every bit of power they move away does not have to be built.\n\nA sharp question for every waiting customer: “If tomorrow you could get 70% of your request, outside peak hours, what would you do?”',
          ],
          example: {
            kind: 'faded',
            text: 'On an industrial estate in Enexis’s area, three companies together want 3 MW extra: a bakery (1.2 MW, mostly at night, with a small start-up in the evening), a cold store (1.0 MW, by day, can shift) and a charging hub for vans (0.8 MW, in the evening). The grid on the estate has 2 MW left at every moment of the day.',
            ask: 'Do you advise them to apply separately or together, and what must they settle first?',
            reveal: 'Together. Applied for separately, it adds up to 3 MW, and that does not fit in the 2 MW that is left. But the peaks fall at different times: at night only the bakery asks 1.2 MW, by day the cold store 1.0 MW, and in the evening the chargers 0.8 MW plus the small start-up of the bakery. That stays under 2 MW, if the chargers charge smartly.\n\nWith a group transport agreement of 2 MW they can get on the grid together, provided they agree beforehand who meters, who controls and who pays what if someone leaves.',
          },
          why: [
            'An option is only worth something if it works in the cold week when the grid is busiest. With shared agreements the result depends on several parties: who measures, who controls and who is liable decides whether it holds.',
            'Any power a customer shifts away itself is power the grid operator does not have to build for. So the benefit is mutual, and who gains most differs from case to case.',
          ],
          simpler: [
            'An agreement only works if everyone keeps to it, even in a cold week. In practice these options get stuck on organisation more often than on technology, like a carpool that falls apart over who drives: who is liable if one company leaves the hub, who measures, who controls?',
            'Experts wonder who is helping whom here. A grid operator is glad of customers who shift themselves, because what they shift away need not be built, like a city glad of people who drive outside rush hour. A sharp question to every waiting customer: if you could get 70% of your request tomorrow, outside peak hours, what would you do?',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Together they ask 3 MW and there is 2 MW. As a hub, all three still fit.”',
      recall: [
        {
          q: 'A food company on the queue sees that its 1,000 kW peak comes from a few mornings when all machines start at once. Which measure fits that peak best?',
          options: [
            'Asking the operator for a larger connection and waiting in the queue',
            'Peak shaving behind the meter, with control that staggers the start of the machines',
            'Replacing the main fuse of the connection by a higher one',
            'Switching to a supplier with a cheaper tariff for peak hours',
          ],
          answer: 'Peak shaving behind the meter, with control that staggers the start of the machines',
          why: 'A peak from everything starting at once is lowered by control behind the meter, without changing anything on the grid. A larger connection means waiting, a fuse is not grid capacity, and a supplier’s tariff does not change the load on the grid.',
        },
        {
          q: 'Three companies on one estate are considering a group transport agreement with the operator. Tick every statement about it that is true.',
          kind: 'all',
          options: ['The companies keep separate contracts of their own with the operator', 'They sign one transport contract with the grid operator together', 'The group is given the sum of its separate applications', 'From 1 January 2027 grid operators must offer it', 'They share the contracted capacity among themselves'],
          answers: ['They sign one transport contract with the grid operator together', 'From 1 January 2027 grid operators must offer it', 'They share the contracted capacity among themselves'],
          why: 'A group transport agreement is one contract that the group shares among itself, and operators must offer it from 1 January 2027. Because the peaks do not coincide, the group needs less than the sum of the separate applications, and the companies do not keep separate contracts of their own.',
        },
        {
          q: 'A developer plans a new solar park and wants to share one connection through cable pooling. Which partner loads the cable least at its busiest moment?',
          options: [
            'A second solar park a few kilometres away',
            'A biomass plant that runs day and night',
            'A wind farm, whose output often peaks in winter and at night',
            'A rooftop solar array on a nearby warehouse',
          ],
          answer: 'A wind farm, whose output often peaks in winter and at night',
          why: 'Sun and wind usually deliver at different times, so their peaks rarely coincide and the shared cable is used better. Another solar park or a rooftop array peaks at midday too, and a plant that runs day and night uses the cable at every moment.',
        },
        {
          q: 'A cold store promises to shift its cooling out of the evening peak so a neighbour can connect. What must the operator be sure of before relying on that promise?',
          options: [
            'That the shift costs less than reinforcing the cable would',
            'That the cold store can really keep the shift up in its most demanding weeks',
            'That the neighbour also signs a flexible contract',
            'That the cold store counts as a large consumer',
          ],
          answer: 'That the cold store can really keep the shift up in its most demanding weeks',
          why: 'The room only exists if the customer keeps the promise when it is hardest, also in a cold week. The cost against reinforcement, the neighbour’s contract and the size of the connection do not tell whether that room is really there.',
        },
        {
          q: 'A company with a battery wants to earn from market prices and also keep its grid peak low. When do those two goals clash most?',
          options: [
            'When prices are low at the busiest grid moment, so the battery charges then',
            'When prices are high at a quiet hour, so the battery discharges then',
            'When the battery is full while the rooftop panels deliver at midday',
            'When a hybrid boiler runs on gas because electricity is scarce',
          ],
          answer: 'When prices are low at the busiest grid moment, so the battery charges then',
          why: 'A battery that charges at the busiest moment adds on top of the peak the grid has to carry, and that is what you wanted to lower. Discharging at a quiet hour, a full battery and a hybrid boiler on gas do not add to the peak.',
        },
      ],
      practice: [
        {
          q: 'Match each option to how it works.',
          kind: 'match',
          pairs: [
            ['Battery', 'Charges when it is quiet and discharges at the peak'],
            ['Hybrid installation', 'Uses electricity when there is room and gas otherwise'],
            ['Own solar panels', 'Cover part of the use itself, so less comes from the grid'],
          ],
          why: 'A battery moves energy in time, a hybrid installation switches source, and own generation covers part of the demand on the spot.',
        },
      ],
      situation: {
        scene: 'At Stedin you facilitate a session with business owners from an industrial estate who are all on the queue. They are angry: “We can’t do anything until the grid is there.”',
        ask: 'How do you steer the conversation in the right direction?',
        model: 'I would first acknowledge that waiting hurts, and then ask about their profiles: who needs power when? If the peaks fall at different times, an energy hub with a group transport agreement can do more together than each alone. And per company: can peak shaving or a battery keep the peak within the current contract? Who wants a first profile analysis?',
        rubric: [
          'Acknowledges the frustration without promising what cannot be done',
          'Asks about profiles and looks for peaks that do not coincide',
          'Names a concrete next step, such as a profile analysis',
        ],
      },
      sayIt: 'Explain to a business owner on the queue in 60 seconds what they can do alone or with their neighbours.',
      terms: [
        { term: 'Peak shaving', def: 'Cutting off the highest peaks of a connection, with a battery or by briefly turning load down.' },
        { term: 'Hybrid installation', def: 'An installation that can switch between electricity and another source, such as an electric boiler with a gas boiler as back-up.' },
        { term: 'Energy hub', def: 'Companies at one site that pool demand, generation and storage and control them together.' },
        { term: 'Group transport agreement', def: 'One transport contract for a group of customers, who share the contracted capacity among themselves.' },
        { term: 'Cable pooling', def: 'Several generation installations, such as solar and wind, sharing one connection.' },
      ],
    },
    {
      id: 'eng.gridbasics.transition',
      gist: 'The problem is not annual consumption but when and where power is needed: heat pumps, cars and solar panels cause peaks in both directions.',
      title: 'The energy transition and the grid',
      pre: [
        {
          q: 'Annual electricity use in the Netherlands has stayed roughly flat since 2015. Why is the grid full anyway?',
          options: ['The cables in the ground have become thinner since 2015', 'There are far fewer grid operators since 2015', 'Most of the annual use now falls in the winter months', 'The timing and place of use and generation are changing'],
          answer: 'The timing and place of use and generation are changing',
          why: 'Heat pumps, cars and solar panels draw or deliver a lot of power at the same moments, often in places where the grid was not built for it.',
        },
      ],
      parts: [
        {
          id: 'peak',
          title: 'A higher peak, not more energy',
          teach: [
            'Annual electricity use has stayed roughly flat or fallen slightly since 2015, thanks to more efficient appliances and high prices after 2021. So the problem is not how much, but when and where. A grid, like a motorway, is built for the rush hour: when everyone asks for power at once.\n\nAbout 1.3 million plug-in cars (early 2024) and over 620,000 extra heat pumps since 2015 make that rush hour higher: heat pumps work hardest on cold evenings, and cars charge when people get home.',
            'Netbeheer Nederland is the trade body of the grid operators. Netbeheer Nederland estimates that the average power per home at peak rose from about 1.5 to about 5 kW. That means far fewer homes fit on one transformer, the unit in the substation that steps the voltage down.',
          ],
          why: [
            'A grid is built for the highest demand, not for the yearly total. Heat pumps and cars ask for a lot in the same evening hours, so they add up to a high peak, even if yearly use hardly rises.',
            'A transformer carries a fixed maximum. If each home asks for more at the peak, you divide that maximum by a larger number, and fewer homes fit.',
          ],
          simpler: [
            'A motorway is built for rush hour. Annual use has stayed flat since 2015; the problem is when and where, not how much. Heat pumps run hardest on cold evenings and cars charge when people get home, so the peak gets higher. About 1.3 million plug-in cars and over 620,000 extra heat pumps ask for a lot at once.',
            'The peak per home grew from about 1.5 to about 5 kW, according to Netbeheer Nederland, the trade body of the grid operators. A transformer, the cabinet in the substation that brings the voltage down, is like a bus with a fixed number of seats: if every home takes more seats, far fewer homes fit.',
          ],
          ask: ['r0'],
        },
        {
          id: 'solar',
          title: 'Power flowing the wrong way',
          teach: [
            'On the generation side, solar capacity grew since 2015 from about 1.5 GW to almost 29 GW, more than nineteen times as much. In 2024 more than half (54%) of electricity came from renewable sources, such as sun and wind, for the first time.',
            'On sunny afternoons the Netherlands sometimes generates more than it uses. Then power flows “the wrong way”: from neighbourhoods up to the high-voltage grid. The grid was originally built for power from the power station to the neighbourhood, not the other way round.\n\nMany solar parks also sit where the grid has always been thin, in the countryside. There feed-in hits the limit first.',
          ],
          why: [
            'Panels only deliver when the sun shines, and then all at once. Then they deliver more than the homes use, so the surplus goes onto the grid. The peak therefore runs the other way on sunny afternoons.',
            'The grid is designed for an expected direction: from the power plant to the neighbourhood. Feed-in loads cables and stations at other moments and places, and in the countryside, where the grid is thin, the limit is hit first.',
          ],
          simpler: [
            'Since 2015 solar panels grew from about 1.5 GW to almost 29 GW, like a brook turning into a river. In 2024 for the first time more than half (54%) of our power was renewable, such as solar and wind.',
            'On sunny afternoons the grid flows the wrong way, like a one-way street where traffic suddenly comes from the other direction. The grid was built for power from the plant to the neighbourhood, not back. Many solar parks also lie in the countryside, where the grid has always been thin. There the feed-in hits the limit first.',
          ],
          ask: ['r1'],
        },
        {
          id: 'plan',
          title: 'Plans, scenarios and build times',
          teach: [
            'What is happening: the National Grid Congestion Action Programme (LAN), since late 2022, brings together the national government, the grid operators, the ACM (the regulator) and the provinces and municipalities: build faster, use the grid better, share more smartly.',
            'To build, you have to know what is coming. So operators work with scenarios: stories of how demand could turn out in 2030 to 2050, such as how many heat pumps arrive. A scenario is not a forecast: real demand can be higher or lower. Investment plans use such scenarios, like the Integrated Infrastructure Outlook 2030–2050 (II3050).\n\nYet demand grows faster than building can keep up: an extension of the high-voltage grid easily takes six to ten years. Whoever starts only when the applications arrive starts too late.',
          ],
          why: [
            'Building needs rules and money from the national government, tariffs from the ACM, construction from the grid operators, and space and permits from provinces and municipalities. If those are not in step, each waits for the other.',
            'Building takes years, so you build for demand that is not there yet. Nobody knows in advance how demand will turn out, so people work with scenarios, each a story about how the world might go.',
          ],
          simpler: [
            'The National Grid Congestion Action Programme (LAN) is a joint plan, like a neighbourhood tackling a dyke together: central government, grid operators, the ACM and provinces and municipalities have since late 2022 worked together on building faster, using the grid better and sharing it out smarter.',
            'Grid operators plan with scenarios of demand in 2030 to 2050, like a builder who reckons with a good, an average and a bad year. A scenario is not a forecast: real demand can be higher or lower. A high-voltage expansion takes six to ten years, so whoever starts only when the requests are in, starts too late.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dilemma',
          title: 'Build ahead or wait',
          teach: [
            'The core dilemma: do you build for what is certain, or for what is likely to come? Anticipatory investment builds ahead, with the risk of cables that stay unused for years; waiting for certainty means queues. Customers pay through their tariff for grid that goes unused.\n\nThe ACM says the new method decision allows all the investment needed. That decision sets how much an operator may collect through tariffs, so also how much it may build.',
            'Meanwhile the problem shifts. Heat pumps work hardest on cold winter evenings, so a short evening peak becomes a long cold winter evening of many hours. Flexibility, shifting load to a quieter moment, then helps less: with a two-hour peak you can shift load to afterwards, with an eight-hour peak there is little “afterwards”.',
          ],
          why: [
            'It is a trade-off between two kinds of error. Build too early and you pay for unused grid; build too late and customers wait for years. Because building takes so long, you cannot adjust once you see the demand coming.',
            'A heat pump runs as long as it is cold, and that can be the whole evening. A two-hour peak you can shift, but an eight-hour peak leaves no quiet moment afterwards.',
          ],
          simpler: [
            'Do you build for what is certain or for what is likely to come? Building ahead is putting up a school before the district fills up: if it fails, cables lie empty for years. Waiting means queues. Customers pay for a still-empty grid through their tariff. The ACM says the new method decision makes all necessary investments possible.',
            'You wait out a short shower, not a rainy day. A short evening peak is something different from a cold winter evening of many hours with heat pumps running. Flexibility, moving load to later, helps with a two-hour peak, because there is an afterwards. With an eight-hour peak there is little afterwards.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'workload',
          title: 'The transition is the workload',
          teach: [
            'For a consultant at a grid operator the energy transition is not background but the workload: more connections, more reinforcements, scarce technicians.',
            'Experts argue whether the Netherlands wants too much at once: electrification of industry and homes, offshore wind, hydrogen and house building. They all want grid, while technicians and materials are scarce. Prioritising and picking up speed therefore go together.\n\nA sharp question: “Which scenario sits under this plan, and what do we do if it turns out higher or lower?”',
          ],
          example: {
            kind: 'faded',
            text: 'A neighbourhood of 600 homes hangs from four 400 kVA distribution substations, 1,600 kVA in total. Today the peak is about 900 kVA, 56% of that. The municipality wants the neighbourhood off gas within ten years, and Netbeheer Nederland names about 5 kW per home as the new average. That would bring the peak to about 3,000 kVA, almost twice the capacity.',
            ask: 'The renovation will run in phases over ten years. Do you advise reinforcing everything in one go, or step by step, and what do you ask first?',
            reveal: 'That growth would take about eight stations of 400 kVA instead of four, or five of 630 kVA, plus heavier cables in the street.\n\nThe choice: everything at once during the gas-free renovation (the street is open anyway), or growing step by step with the pace of heat pumps. Stepping follows real demand and avoids stations that stand unused for years. And 5 kW is an average: well-insulated homes and smart charging can bring it down. So ask first how fast the heat pumps will really come, and which signals tell us in time.',
          },
          why: [
            'Every new heat pump, charger and solar panel is a connection or reinforcement that someone has to do. So the demand for work grows with the transition, while engineers are scarce.',
            'The same engineers and transformers are needed for all ambitions at once. Do everything at once and each project waits for the scarce material of the other, so setting the order matters as much as picking up speed.',
          ],
          simpler: [
            'For a consultant the energy transition is not background but the workload, like a contractor in a city full of building sites: more connections, more reinforcements and scarce engineers.',
            'It is like a house move where all the furniture has to go through one door. Industry, homes, wind at sea, hydrogen and housing all want grid, while engineers and materials are scarce. Prioritising and pace go together. The question: which scenario is under this plan, and what if it comes out higher or lower?',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Annual use has hardly gone up. It’s the peak we can’t get rid of any more.”',
      recall: [
        {
          q: 'A planner sizes the transformers of a neighbourhood on each home’s annual energy use, which has hardly changed since 2015. Why are those transformers still likely to be too small once the homes go all-electric?',
          options: [
            'A transformer follows the moment of highest demand, and the peak per home rises several times',
            'A transformer follows the annual energy, and fully electric homes use much more of it per year',
            'Fully electric homes draw a steady power, so the transformers must simply be larger',
            'The transformers will be older by then, and older transformers carry less',
          ],
          answer: 'A transformer follows the moment of highest demand, and the peak per home rises several times',
          why: 'A transformer is sized on the peak, not on the annual energy. Heat pumps and cars make each home draw several times more at the same moments, so far fewer homes fit on one transformer while the annual use hardly changes.',
        },
        {
          q: 'On a sunny afternoon a rural area has many solar parks on a grid that was built for few users. Tick every statement that can be true.',
          kind: 'all',
          options: ['The annual use of electricity has risen sharply since 2015', 'Power flows from the neighbourhoods up towards the high-voltage grid', 'Heat pumps are the main reason the cables are full at that moment', 'The thin grid in the countryside limits how much the parks can feed in', 'The Netherlands generates more than it uses at that moment'],
          answers: ['Power flows from the neighbourhoods up towards the high-voltage grid', 'The thin grid in the countryside limits how much the parks can feed in', 'The Netherlands generates more than it uses at that moment'],
          why: 'On sunny afternoons generation can exceed use, power flows the wrong way, up towards the high-voltage grid, and solar parks in thin rural grids hit the limit. Annual use has stayed flat since 2015, and heat pumps peak on cold evenings, not on sunny afternoons.',
        },
        {
          q: 'A neighbourhood switches to heat pumps, and the operator hopes to manage the peak by shifting load for a few hours. Why is that less likely to be enough on a cold winter evening?',
          options: [
            'Heat pumps run mostly on sunny afternoons, when the grid is already quiet',
            'Heat pumps feed power back into the grid in the evening, which adds to the peak',
            'A long cold evening gives a peak of many hours, which load cannot simply move out of',
            'A heat pump draws power for a few minutes a day, so there is little to move',
          ],
          answer: 'A long cold evening gives a peak of many hours, which load cannot simply move out of',
          why: 'A two-hour peak can be absorbed with some shifting; a peak that lasts the whole cold evening leaves little time to shift load into.',
        },
        {
          q: 'A developer plans 800 homes but has not said when building starts. What is the main risk of reinforcing the grid there already now?',
          options: [
            'A longer queue for customers elsewhere, because the money is used up',
            'More outages, because a reinforced grid is loaded too heavily',
            'That the new capacity is claimed by other customers before the homes are built',
            'Cables and stations that stay unused for years while customers pay for them',
          ],
          answer: 'Cables and stations that stay unused for years while customers pay for them',
          why: 'Whoever builds ahead bets on demand; if it comes later or smaller, customers pay for grid that is not used. Waiting for certainty has its own price, in queues.',
        },
        {
          q: 'Operator A starts a high-voltage extension only when applications arrive; operator B plans from scenarios for 2030 to 2050. What is the main advantage of B?',
          options: [
            'B pays less for the extension, since scenario plans are cheaper to build',
            'B avoids the risk of unused cables, since scenarios give a reliable forecast of demand',
            'B’s extension can be ready sooner, since it takes six to ten years to build',
            'B can connect customers faster today, since planning ahead frees room on the existing grid',
          ],
          answer: 'B’s extension can be ready sooner, since it takes six to ten years to build',
          why: 'An extension of the high-voltage grid easily takes six to ten years, and demand grows faster than building can follow. Whoever waits for the applications starts that clock too late. Scenarios are not a forecast, so the risk of unused cables remains.',
        },
        {
          q: 'A programme manager says: “Electrifying industry and homes, offshore wind, hydrogen and new housing all need grid now, so we do everything at once.” Which reply is best for a consultant at the operator?',
          kind: 'best',
          options: [
            'Ask which projects have to come first, because technicians and materials are scarce',
            'Ask for more technicians from other operators in the region',
            'Agree, since the grid will follow the demand anyway',
            'Ask the ACM to decide which sector goes first',
          ],
          answer: 'Ask which projects have to come first, because technicians and materials are scarce',
          close: 'Ask for more technicians from other operators in the region',
          why: 'Technicians and materials are scarce, so prioritising and picking up speed go together. More technicians can help, but they are hard to find, and it does not answer which work should come first. Doing everything at once and leaving the choice to the ACM do not prioritise at all.',
        },
      ],
      practice: [
        {
          q: 'Match each item to what it is.',
          kind: 'match',
          pairs: [
            ['LAN', 'The joint approach of government, operators, ACM and regions since late 2022'],
            ['II3050', 'The operators’ scenarios for the energy system, 2030 to 2050'],
            ['A high-voltage extension', 'Easily takes six to ten years'],
          ],
          why: 'LAN is the programme, II3050 the scenarios the plans work with, and the six to ten years is the build time that makes planning ahead necessary.',
        },
      ],
      situation: {
        scene: 'You’re at Liander in a session on the investment plan. A programme manager says: “We plan on the middle scenario, that’s the safest.” The middle scenario sits between a high and a low estimate of demand.',
        ask: 'What do you ask?',
        model: 'Safe against which risk? If demand turns out higher, customers wait in the queue for years; if it turns out lower, there is unused grid. Which projects are needed in every scenario, so we start those now? And for the rest: which signals, such as applications or heat pump sales, let us adjust in time?',
        rubric: [
          'Names both risks: building too late and too early',
          'Asks which projects are needed in every scenario',
          'Asks for signals to adjust in time',
        ],
      },
      sayIt: 'Explain to a family member in 60 seconds why the grid is full even though we do not use more electricity than ten years ago.',
      terms: [
        { term: 'Electrification', def: 'Switching from gas, petrol or diesel to electricity, such as heat pumps, electric cars and electric boilers.' },
        { term: 'Renewable sources', def: 'Energy sources that do not run out, such as sun and wind.' },
        { term: 'LAN', def: 'National Grid Congestion Action Programme: the joint approach of government, grid operators, ACM and regions since late 2022.' },
        { term: 'II3050', def: 'The Integrated Infrastructure Outlook 2030–2050: the grid operators’ scenarios for the energy system.' },
        { term: 'Anticipatory investment', def: 'Building grid capacity before demand is certain, because lead times are long.' },
        { term: 'Scenario', def: 'A story of how demand for electricity could turn out, higher or lower; not a forecast.' },
      ],
    },
  ],
};
