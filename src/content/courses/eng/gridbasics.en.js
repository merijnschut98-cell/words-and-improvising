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
          ask: ['r4', 'c0'],
        },
        {
          id: 'kwh',
          title: 'kW is not kWh',
          teach: [
            'Energy is power times time, in kilowatt-hours (kWh). Boil that 2 kW kettle for three minutes and it uses about 0.1 kWh.\n\nYour energy bill counts kWh: how much you used in total. The grid looks at something else: how many kW must go through the cable at one moment. A cable must cope with the busiest moment of the year, not the yearly total. Mixing up kW and kWh is the most common mistake in grid discussions.',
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
          ask: ['r3'],
        },
        {
          id: 'phases',
          title: 'Three phases',
          teach: [
            'Most of the grid is three-phase: three live wires, the phases, plus a return wire, the neutral. Each phase carries AC, but the three reach their highest point in turn, each a third of a cycle after the other.\n\nBetween a phase and the neutral there is 230 V: that is your socket. Between two phases there is 400 V. Heavy appliances such as a heat pump or a car charger use all three phases. So they get a lot of power without one wire carrying too much current.',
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
          ask: ['r4'],
        },
        {
          id: 'simul',
          title: 'Simultaneity',
          teach: [
            'Simultaneity is the key planning idea: how much of everyone’s maximum happens at the same moment. Not every home uses its maximum at once.\n\nTraditionally planners counted about 1 to 1.5 kVA per home at peak load, the highest load of the year, usually on a winter evening. That is far below the 17 kVA of each connection, and it is why many old LV grids were built relatively light.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'heatpump',
          title: 'Heat pumps and cars',
          teach: [
            'Heat pumps and electric cars change this. On a cold evening, nearly all heat pumps run at once: simultaneity close to 1. Cars charge after work at up to 11 kW each.\n\nThat is why the yearly kWh of a heat pump says little: the grid feels the evening, not the year.',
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
          ask: ['r0', 'r3'],
        },
        {
          id: 'argue',
          title: 'What experts argue about',
          teach: [
            'The open question is which simultaneity to assume for heat pumps and chargers. Too low and the grid overloads in the first cold week; too high and streets are dug up years too early. Smart charging, which spreads car charging over the night, can cut the peak a lot, but only if people allow it.\n\nA sharp question: which simultaneity is this plan based on, and where does that number come from?',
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
          ask: ['r0', 'c1'],
        },
        {
          id: 'band',
          title: 'The voltage band',
          teach: [
            'Appliances are built for 230 V, but they can cope with some slack. So there is an agreed margin: the voltage band. At every customer the voltage must stay between 207 and 253 V. That is 230 V with 10% slack up or down.\n\nIf the voltage falls below it, a heat pump or motor can start to falter. If it goes above, appliances wear faster and solar inverters switch themselves off.',
            'The ACM, the Dutch regulator of the energy market, sets that band for every grid operator. A short spike is not a breach: the voltage is judged on ten-minute averages, and a small share of those may fall outside the band.\n\nThe room from 207 to 253 V has to be shared by the whole grid. The MV cable, the transformer and the LV cable each take a slice. So a long street cable at the edge of a village has the least left.',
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
          ask: ['r2'],
        },
        {
          id: 'levers',
          title: 'Four fixes',
          teach: [
            'Against too high a voltage you have four fixes. Engineers call them levers: things you can pull.\n\nOne: a thicker or extra cable. Less resistance, so less rise. But expensive, because the pavement has to be opened.\n\nTwo: set the transformer one position lower. The distribution substation has a switch with a few positions for this, the tap changer. One position lower sets the voltage for the whole street about 2.5% lower. No digging, but on a winter evening the last home keeps less.',
            'Three: set the inverters differently. When the voltage climbs, an inverter can absorb reactive power, current that swings back and forth and delivers no energy but does push the voltage down a little. Or it feeds in less for a while.\n\nFour: the customer. Feed in less, or store the surplus or use it yourself, for example to charge the car.\n\nWhich fix is cheapest differs per street. If the pavement is opened for fibre anyway, an extra cable is suddenly cheap.',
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
          ask: ['r0'],
        },
        {
          id: 'curve',
          title: 'The load duration curve',
          teach: [
            'You make a load duration curve like this: put all the quarter-hour values of a year in order, from highest to lowest load, and draw them as one line. The busiest quarter-hour is on the left, the quietest on the right. You no longer see when something happened; you do see how often each load occurred.\n\nDraw the station’s limit in as a flat line. Where the curve sits above that line, the station was too full. So one picture shows how many hours, and how far over.',
            'At many stations the curve is very steep on the left: a few percent of the hours sit well above the rest. For a Lean consultant that is a Pareto story: a small share of the time causes the problem.\n\nThat is also the opportunity. If it is only a few hours, flexibility, flex for short, can help: customers who are paid to shift or cut their use in those hours. That can be faster than waiting years for a bigger station.',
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
          ask: ['r3', 'r5'],
        },
        {
          id: 'future',
          title: 'History and scenarios',
          teach: [
            'Measurements tell you how last year went. But use changes fast: last year’s peak says little about a neighbourhood that gets heat pumps next year. Experts disagree on how far you can still build on the measurements then.\n\nThat is why planners combine measurements with scenarios: a few worked-out expectations, for example fast, middle and slow, for how many heat pumps, cars and solar panels will be added. The measurement is the starting point; the scenario says what comes on top.',
            'A sharp question for a planner: “Show me the duration curve with the limit drawn in, corrected for temperature and faults. And which scenario sits on top of it?”',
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
          q: 'Who operates the 150 kV grid in the Netherlands?',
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
            'Why high voltage? Power = voltage × current, so for the same power a higher voltage means a smaller current. The heat lost in a cable grows with the current squared. Raise the voltage 10 times and the current for the same power drops 10 times, so the losses drop 100 times.\n\nThat is why power travels long distances at very high voltage and is stepped down by transformers close to the user.',
          ],
          example: {
            kind: 'worked',
            text: 'A wind farm sends 100 MW into the grid. At 10 kV that would mean a current of about 5,800 A, far too much for any normal cable. At 150 kV it is about 385 A: 15 times less current, and about 225 times lower losses in the same cable.\n\nThat is why the wind farm connects to a TenneT 150 kV station, while a single wind turbine or a small solar park connects to the MV grid of the regional operator.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'levels',
          title: 'The Dutch voltage levels',
          teach: [
            'The Dutch levels from the top: extra-high voltage (EHV) of 380 and 220 kV, and high voltage (HV) of 150 and 110 kV. Both are run by TenneT, the national transmission system operator (TSO), owned by the Dutch state.\n\nBelow that, regional grid operators take over. Some regions also have an intermediate level of around 50 or 25 kV between high and medium voltage.',
            'Medium voltage (MV) is mostly 10 to 20 kV. It runs from the substations through towns and villages to the small distribution substations in the streets, and directly to large customers such as factories and greenhouses.\n\nLow voltage (LV) is 400/230 V: the cables in your street and the connection to your house. Almost every home and small business is connected at low voltage.',
          ],
          ask: ['r4', 'r1', 'c0'],
        },
        {
          id: 'dso',
          title: 'Who runs the regional grids',
          teach: [
            'The regional grid operators, called DSOs (distribution system operators), are Enexis, Liander and Stedin, plus smaller ones such as Westland Infra, Coteq and Rendo.\n\nEach has a monopoly in its area: Enexis in large parts of the north, east and south; Liander mainly in Gelderland, North Holland, Flevoland and Friesland; Stedin mainly in South Holland, Utrecht and Zeeland. They own and run the MV and LV grid.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'border',
          title: 'Whose side of the station?',
          teach: [
            'In meetings, the boundary matters. TenneT and the DSO meet inside the substation: TenneT runs the HV side, the DSO the MV side and the outgoing cables, and who owns the transformer in between differs per station.\n\nWhen a project stalls, the useful question is: is the limit on TenneT’s HV side or on our MV side, and who has to act?',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “That’s TenneT’s side of the station. We start at the 10 kV rail.”',
      recall: [
        {
          q: 'An operator converts an MV grid from 10 kV to 20 kV and carries the same power over the same cables. What happens to the cable losses?',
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
          q: 'Which voltage is typical for the MV grid in the Netherlands?',
          options: ['10 to 20 kV', '220 to 380 kV', '230 to 400 V', '110 to 150 kV'],
          answer: '10 to 20 kV',
          why: 'Medium voltage in the Netherlands is mostly 10 to 20 kV.',
        },
        {
          q: 'Which of these is a regional grid operator?',
          options: ['TenneT', 'Vattenfall', 'ACM', 'Enexis'],
          answer: 'Enexis',
          why: 'Enexis, Liander and Stedin are the large regional operators; Vattenfall is a supplier, ACM the regulator.',
        },
        {
          q: 'Why is electricity transported at very high voltage?',
          options: ['It is safer for people living under the lines', 'Lower current means much lower losses', 'Cables for high voltage are cheaper', 'Homes need high voltage for their appliances'],
          answer: 'Lower current means much lower losses',
          why: 'Losses scale with current squared; higher voltage means less current for the same power.',
        },
        {
          q: 'Put the Dutch voltage levels in order, from the highest to the lowest.',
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
          q: 'Match each operator to what it runs.',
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
          q: 'In the Netherlands, which statements about the medium-voltage grid are true? Tick all that apply.',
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
        { term: 'TenneT', def: 'The national transmission system operator, owned by the Dutch state; runs 110 kV and higher.' },
        { term: 'High voltage', def: 'In the Netherlands 110 and 150 kV, plus extra-high voltage of 220 and 380 kV; all run by TenneT.' },
        { term: 'Medium voltage', def: 'MV: mostly 10 to 20 kV, from the substation to the street stations and large customers; run by the DSOs.' },
        { term: 'Low voltage', def: 'LV: 400/230 V, the street cables and house connections.' },
        { term: 'DSO', def: 'Distribution system operator: a regional grid operator such as Enexis, Liander or Stedin.' },
      ],
    },
    {
      id: 'eng.gridbasics.path',
      gist: 'The primary substation steps 150 or 110 kV down to MV; MV rings feed local substations, which feed street cables at 400 V.',
      film: 'eng.gridbasics.path',
      title: 'From substation to socket',
      pre: [
        {
          q: 'An MV ring connects about 15 distribution substations in a loop. How is it usually operated?',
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
          ask: ['r2'],
        },
        {
          id: 'ring',
          title: 'Rings with an open point',
          teach: [
            'MV cables are laid in rings: a cable leaves the substation, passes a series of distribution substations and returns. The ring is run open at one point, the normally open point, so each half is fed from one side only; a closed ring would need more complex protection to locate faults.\n\nAfter a cable fault, operators isolate the damaged section and close the open point, so most customers are back on supply while the cable is repaired.',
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
          ask: ['r1', 'r0'],
        },
        {
          id: 'connection',
          title: 'Up to the meter',
          teach: [
            'From the distribution substation, LV cables run along the streets, each feeding dozens of homes. A connection cable runs to each house and ends at the main fuse, the fuse that protects the whole connection, and the meter in the meter cupboard.\n\nUp to and including the meter, it belongs to the grid operator; everything after it belongs to the owner.',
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
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We back-fed station 7 from the other half of the ring. The faulty section is switched out.”',
      recall: [
        {
          q: 'A distribution substation has a 400 kVA transformer. Planners count 2 kVA of peak load per home. How many homes can it feed at most, without any margin for growth?',
          number: 200,
          tolerance: 5,
          unit: 'homes',
          hint: 'Divide the transformer’s capacity by the peak per home.',
          why: '400 / 2 = 200 homes, before any margin for growth.',
        },
        {
          q: 'What is in a typical distribution substation?',
          options: ['A 150/10 kV transformer with its own high-voltage busbar', 'A small power plant that supplies the street itself', 'MV switchgear, a 10 kV/400 V transformer and LV fuses', 'Only the meters of all the homes in the street'],
          answer: 'MV switchgear, a 10 kV/400 V transformer and LV fuses',
          why: 'The distribution substation steps MV down to LV and spreads it over the street cables.',
        },
        {
          q: 'Where does the national grid hand over to the regional grid?',
          options: ['At the house meter', 'At the substation', 'At the distribution substation', 'At the power plant'],
          answer: 'At the substation',
          why: 'The substation steps 150 or 110 kV down to MV, where the regional operator takes over.',
        },
        {
          q: 'Up to which point is a house connection owned by the grid operator?',
          options: ['The street cable', 'The distribution substation', 'The first socket in the house', 'Up to and including the meter'],
          answer: 'Up to and including the meter',
          why: 'The connection and meter belong to the grid operator; the installation after it to the owner.',
        },
        {
          q: 'Put what happens after a fault on an MV ring cable in order, first to last.',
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
          q: 'After a fault on an MV cable, which of these shorten the time customers are without power? Tick all that apply.',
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
        { term: 'Substation', def: 'Station where TenneT’s 150 or 110 kV is stepped down to medium voltage (10 to 20 kV).' },
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Distribution substation', def: 'The small station in the street that steps MV down to 400/230 V for the street cables.' },
        { term: 'MV room', def: 'A room with MV equipment, often in a building or at a large customer.' },
        { term: 'Main fuse', def: 'The fuse at the end of the house connection that limits it, for example to 3 × 25 A.' },
      ],
    },
    {
      id: 'eng.gridbasics.balance',
      gist: 'The grid stores nothing: production must equal consumption every second, and the 50 Hz frequency shows whether it does.',
      title: 'Balance and frequency',
      pre: [
        {
          q: 'Somewhere in Europe a large power plant suddenly trips. What is the first thing you notice across the whole European grid?',
          options: ['The voltage at your socket doubles for a moment', 'The frequency dips slightly below 50 Hz', 'All distribution substations in the Netherlands switch off at once', 'The electricity price goes up in the same second'],
          answer: 'The frequency dips slightly below 50 Hz',
          why: 'Suddenly there is less generation than consumption; the spinning generators slow down and the frequency falls, across the whole connected grid at once.',
        },
      ],
      parts: [
        {
          id: 'frequency',
          title: 'Frequency shows the balance',
          teach: [
            'You cannot store electricity in the grid itself: every second, generation must equal consumption. The sign of that is the frequency, 50 Hz across continental Europe, one large connected grid from Portugal to Poland.\n\nIf there is too little generation, the spinning generators slow down a little and the frequency falls; with too much it rises. On a normal day it moves by hundredths of a hertz.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reserves',
          title: 'Who keeps it in balance',
          teach: [
            'In the Netherlands TenneT is also the system operator: besides the high-voltage grid it guards the balance. It does not do this with its own power plants; it buys reserve power from generators, batteries and large consumers.\n\nThe fastest layer is FCR (frequency containment reserve): reserve power that reacts automatically within seconds to the frequency, shared across Europe. Then aFRR, which TenneT steers automatically within minutes, and mFRR, called on for longer deviations, take over and bring the frequency back to 50 Hz.',
          ],
          ask: ['r4'],
        },
        {
          id: 'brp',
          title: 'Balance responsible parties',
          teach: [
            'Every connection falls under a balance responsible party (BRP): a company, often the energy supplier, that states the day before how much it will generate and consume. If it deviates in reality, that is imbalance, and it pays the imbalance price.\n\nThat way the market feels the cost of balancing. Note: balance is a national question, congestion a local one. A grid can be in balance and still be full in one place.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'disturb',
          title: 'Big disturbances and inertia',
          teach: [
            'In large disturbances: European rules assume a reference incident of 3,000 MW, such as the loss of two large units, and FCR is sized on that. If the frequency still falls far, around 49 Hz, parts of the consumption are switched off automatically (load shedding) to save the rest.\n\nSpinning generators give inertia: their heavy mass slows fast frequency drops. Solar and wind via inverters do not give it by themselves, and grid operators argue about that.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'local',
          title: 'Balance and the regional grid',
          teach: [
            'For a regional grid operator, balance plays out in two ways. Grid losses: every grid loses a few percent of what it carries as heat in cables and transformers, and the operator buys that electricity itself. And flex: a battery that helps TenneT with the balance can cause local congestion if it charges at the wrong moment.\n\nA sharp question: “Who is this battery steering for: the market, TenneT or our local grid?”',
          ],
          example: {
            kind: 'faded',
            text: 'On a sunny Sunday in May, Dutch solar panels generate more than the country consumes and can export. TenneT sees more power in its area than the schedules said, and the imbalance price turns negative. At the same time a regional grid operator sees a 10 MW battery in an area full of solar parks start charging at full power.',
            ask: 'Is that battery good or bad news for the local grid, and what do you ask?',
            reveal: 'There is too much generation in the Dutch area: TenneT calls on reserves to turn down, and a negative price pays parties to consume more or generate less. The battery helps the national balance. The frequency barely moves: a national surplus spreads over the whole European grid, so TenneT watches its own area’s balance.\n\nLocally it depends on the direction of the congestion. In an area full of solar parks the bottleneck is feed-in around midday; a battery charging then takes power off the busy cable: good news. If the same battery charged at full power at 18:00 in an area with an evening consumption peak, it would be bad news. So ask which agreements exist on when it charges.',
          },
          ask: ['r2', 'r6'],
        },
      ],
      said: 'What engineers say: “Nationally everything’s in balance, but that does nothing for this transformer.”',
      recall: [
        {
          q: 'What does a frequency of 49.95 Hz mean in the European grid?',
          options: ['There is slightly too much generation for all the consumption', 'The voltage in the LV grid is 5% too low everywhere', 'There is slightly too little generation for the consumption', 'A cable in the MV grid is overloaded somewhere'],
          answer: 'There is slightly too little generation for the consumption',
          why: 'Below 50 Hz the generators slow down: demand is slightly higher than supply, and the reserves step in.',
        },
        {
          q: 'What does a balance responsible party do?',
          options: ['It builds and maintains the high-voltage grid in its region', 'It sets the grid tariffs for small consumers every year', 'It switches the MV rings over when there is a fault', 'It states a schedule in advance and pays for deviations'],
          answer: 'It states a schedule in advance and pays for deviations',
          why: 'Deviating from the schedule is imbalance; the imbalance price gives the market a reason to forecast well.',
        },
        {
          q: 'A regional grid carries 20,000 GWh a year and has 3.5% grid losses. How many GWh does the operator have to buy each year to cover those losses?',
          number: 700,
          tolerance: 5,
          unit: 'GWh',
          hint: 'Take the given percentage of the volume carried.',
          why: '20,000 GWh × 0.035 = 700 GWh.',
        },
        {
          q: 'Why can a grid be in balance and still be full?',
          options: ['Balance is national, congestion is local', 'Balance applies only to gas and congestion only to electricity', 'In balance, no current flows through the cables any more', 'Congestion only exists when the frequency is too low'],
          answer: 'Balance is national, congestion is local',
          why: 'Generation and consumption can be equal nationally while one cable or transformer cannot carry the flow between them.',
        },
        {
          q: 'Put the reserves in the order in which they react, from the fastest to the slowest.',
          kind: 'order',
          items: [
            'FCR: automatic, within seconds',
            'aFRR: steered automatically, within minutes',
            'mFRR: called on for longer deviations',
          ],
          why: 'FCR catches the deviation within seconds, aFRR takes over within minutes and mFRR is called on for longer deviations, until the frequency is back at 50 Hz.',
        },
        {
          q: 'Why do grid operators argue about solar and wind that feed in through inverters?',
          options: [
            'Inverters make the frequency rise above 50 Hz',
            'They give no inertia by themselves, so the frequency can change faster after a disturbance',
            'They cannot supply any reserve power',
            'They switch off as soon as the frequency leaves 50 Hz',
          ],
          answer: 'They give no inertia by themselves, so the frequency can change faster after a disturbance',
          why: 'Spinning generators slow a fast frequency drop with their heavy mass. Solar and wind via inverters do not do that by themselves.',
        },
        {
          q: 'On a sunny Sunday Dutch solar generates more than the country uses, and the imbalance price turns negative. Which statements are right? Tick all that apply.',
          kind: 'all',
          options: ['TenneT calls on reserves to turn generation down', 'A negative price pays parties to consume more or generate less', 'The frequency across Europe drops sharply', 'In an area full of solar parks, a battery that charges at midday takes load off the busy cable', 'A battery charging at full power at 18:00 in an area with an evening peak helps the local grid'],
          answers: ['TenneT calls on reserves to turn generation down', 'A negative price pays parties to consume more or generate less', 'In an area full of solar parks, a battery that charges at midday takes load off the busy cable'],
          why: 'A national surplus is met with reserves and a negative price. The frequency barely moves, because the surplus spreads over the whole European grid. Locally the moment decides: charging at midday relieves a solar area, charging at 18:00 into an evening peak makes it worse.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Reference incident', 'The loss of about 3,000 MW, such as two large units, that FCR is sized on'],
            ['Load shedding', 'Parts of the consumption switched off automatically when the frequency falls far'],
            ['Inertia', 'The heavy mass of spinning generators, which slows fast frequency drops'],
          ],
          why: 'The reference incident sizes the fast reserve, load shedding is the last defence around 49 Hz, and inertia slows the first seconds of a frequency drop.',
        },
      ],
      situation: {
        scene: 'You’re working on a flexibility project at Stedin. A supplier wants to place a large battery in a congested area and says: “We help TenneT with the frequency, so we help the grid.”',
        ask: 'What do you ask?',
        model: 'Which grid do we mean: the national balance or our local cables? A battery that charges and discharges for the frequency or the market can add load locally at exactly the busy moment. Which agreements can we make about when it may not charge or should discharge, and how do we check that with metering data?',
        rubric: [
          'Separates the national balance from local congestion',
          'Asks when the battery charges and discharges',
          'Proposes agreements and checks with metering data',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds what the frequency tells you about the balance, and why balance is different from congestion.',
      terms: [
        { term: 'Frequency', def: 'How many times per second the AC voltage swings back and forth: 50 Hz in Europe; falls with too little and rises with too much generation.' },
        { term: 'FCR', def: 'Frequency containment reserve: reserve power that reacts automatically within seconds to a frequency deviation.' },
        { term: 'Balance responsible party', def: 'A party that states in advance how much its customers will generate and consume, and pays for deviations (BRP).' },
        { term: 'Imbalance', def: 'The difference between the stated schedule and what was actually generated or consumed.' },
        { term: 'Inertia', def: 'The spinning mass of generators, which slows fast changes in frequency.' },
        { term: 'Grid losses', def: 'Energy lost as heat in cables and transformers; the grid operator buys it itself.' },
      ],
    },
    {
      id: 'eng.gridbasics.backbone',
      gist: 'Wind far offshore comes ashore as direct current: beyond roughly 80 to 100 km an AC cable\'s charging current takes up too much capacity.',
      title: 'The backbone: 380 kV, the offshore grid and abroad',
      pre: [
        {
          q: 'Why does TenneT bring power from wind farms far out at sea ashore with direct current?',
          options: ['Over long subsea cables AC loses too much to charging current', 'Offshore wind turbines can only generate direct current', 'Direct current sells for a higher price on the market than AC', 'The stations on land work internally with direct current only'],
          answer: 'Over long subsea cables AC loses too much to charging current',
          why: 'With AC a long cable has to be charged over and over; over a long distance that charging current fills the cable. DC does not have this problem.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'The 380 kV ring',
          teach: [
            'The 380 kV grid is the backbone: a ring of lines past the big generation sites, such as the Maasvlakte, the Eemshaven and Borssele, and the big cities, with parts at 220 kV. From 380/150 kV stations the 150 kV grid is fed, and from that the regional grids.\n\nAt this level TenneT designs to N-1 (see Grid planning and the transition). An extension of the high-voltage grid easily takes six to ten years, mostly because of planning, permits and objection procedures.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offshore',
          title: 'Wind from the sea comes ashore',
          teach: [
            'Offshore wind comes in through TenneT’s offshore grid. The first farms, such as Borssele and Hollandse Kust, have 700 MW platforms that come ashore with 220 kV alternating current.',
            'Further out, such as at IJmuiden Ver, TenneT is building to a 2 GW standard with 525 kV direct current: HVDC (high-voltage direct current). A converter station at sea turns AC into DC, and one on land, for example on the Maasvlakte, turns it back into 380 kV AC. The higher voltage keeps the current in the cable manageable, even at 2 GW.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'dc',
          title: 'Why direct current far out',
          teach: [
            'Why direct current? A cable acts as a capacitor: with AC it charges and discharges 50 times a second. That charging current flows through the cable without useful transport, and it grows with length. Beyond roughly 80 to 100 km of subsea cable too little room is left.\n\nDC does not have this problem, but needs expensive converter stations. Rule of thumb: AC close by, DC far away. The same holds for long links with other countries.',
          ],
          ask: ['r2'],
        },
        {
          id: 'abroad',
          title: 'Links to other countries',
          teach: [
            'Interconnectors link the Netherlands with its neighbours: AC lines to Germany and Belgium, and DC cables such as NorNed to Norway (700 MW), BritNed to Great Britain (1,000 MW) and COBRAcable to Denmark (700 MW).\n\nThey make trade possible, help during faults and make the European grid stronger. But they also need room on the 380 kV grid: power flowing through to other countries takes capacity that is then not available for Dutch customers.',
          ],
          ask: ['r5'],
        },
        {
          id: 'higher',
          title: 'When the limit sits higher up',
          teach: [
            'Why this hits the regions: big new demand, such as electric boilers in industry or data centres, and big generation from the sea land on a handful of 380 kV stations. If there is no room there, no MV cable helps. That is how scarcity at TenneT can set a regional operator’s waiting list across whole regions.\n\nExperts argue whether new industry should move to the power at the coast, or the power to the industry. A sharp question: “Is this limit ours, or TenneT’s at 150 or 380 kV?”',
          ],
          example: {
            kind: 'faded',
            text: 'A chemical company in Zeeland wants to replace its gas-fired steam boilers with electric boilers totalling 200 MW. That is far more than Stedin’s regional grid can carry: it would take about 770 A at 150 kV or about 300 A at 380 kV. According to TenneT, the nearest 380 kV station has room only in eight years.',
            ask: 'Does this belong with the regional operator, and what do you ask before anyone makes a plan?',
            reveal: 'It clearly belongs with TenneT: 200 MW goes through the high-voltage grid, not through MV cables.\n\nQuestions: can the company connect in phases, for example part now with a contract that may be curtailed in busy hours? Can it choose a hybrid set-up, boilers when there is a lot of wind and gas as back-up? And who leads the talks with TenneT, the company or Stedin? Then the eight years are not an end point but the start of a stepwise plan.',
          },
          ask: ['r3', 'r6'],
        },
      ],
      said: 'What engineers say: “That’s not an MV question any more. Two hundred megawatts goes through the 380 kV station, and TenneT decides there.”',
      recall: [
        {
          q: 'Which link does TenneT use for the new 2 GW platforms of wind farms far out at sea?',
          options: ['220 kV alternating current', '150 kV alternating current', '525 kV direct current', '66 kV direct current'],
          answer: '525 kV direct current',
          why: 'For long distances and 2 GW per platform TenneT uses a standard 525 kV DC link; the older 700 MW platforms closer to the coast use 220 kV AC.',
        },
        {
          q: 'The older 700 MW platforms come ashore at 220 kV AC, the new 2 GW platforms at 525 kV DC. Why is a much higher voltage chosen for the bigger platform?',
          options: [
            'The current in the cable stays manageable, even with almost three times the power',
            'Direct current needs a very high voltage to carry any power',
            'Seawater needs a higher voltage to keep the cable insulated',
            'The regulator prescribes 525 kV for cables above 1 GW',
          ],
          answer: 'The current in the cable stays manageable, even with almost three times the power',
          hint: 'For the same cable, more power at the same voltage means more current.',
          why: 'For the same power a higher voltage means less current. Three times the power at the old voltage would need far too much current in one cable.',
        },
        {
          q: 'Why are long subsea cables run on direct current?',
          options: ['Direct current is less harmful to fish and other sea life', 'DC cables do not need to be insulated under water', 'Offshore wind turbines can only make direct current', 'Under AC, charging current fills a long cable'],
          answer: 'Under AC, charging current fills a long cable',
          why: 'A cable acts as a capacitor; with AC the charging current grows with length until little room is left for transport.',
        },
        {
          q: 'An industrial area has to wait, while the regional operator’s MV grid there still has room. What is a likely explanation?',
          options: ['The companies all have main fuses that are too small', 'The limit is higher up, at TenneT', 'The frequency in that region is slightly too low', 'The capacity map there still shows old data'],
          answer: 'The limit is higher up, at TenneT',
          why: 'Each layer hangs from the one above: if the high-voltage station is full, room in the MV grid does not help.',
        },
        {
          q: 'What mostly makes an extension of the high-voltage grid take six to ten years?',
          options: [
            'Planning, permits and objection procedures',
            'The lines themselves, which take ten years to build',
            'Waiting for new power plants to be finished',
            'The slow delivery of transformers to the regional operators',
          ],
          answer: 'Planning, permits and objection procedures',
          why: 'Building the lines is the shorter part. Most of the time goes into planning, permits and objection procedures.',
        },
        {
          q: 'Match each link to the country or countries it connects the Netherlands with.',
          kind: 'match',
          pairs: [
            ['NorNed', 'Norway'],
            ['BritNed', 'Great Britain'],
            ['COBRAcable', 'Denmark'],
            ['The AC lines', 'Germany and Belgium'],
          ],
          why: 'The long links to Norway, Great Britain and Denmark are DC cables; the neighbours next door, Germany and Belgium, are linked by AC lines.',
        },
        {
          q: 'A 200 MW electric boiler wants to connect in an area where the nearest 380 kV station is full for eight years. Which of these can still be worth exploring? Tick all that apply.',
          kind: 'all',
          options: ['Connecting at the 380 kV station in phases, with a contract that may be curtailed in busy hours', 'A longer MV cable from the regional grid alone', 'A hybrid set-up: boilers when there is a lot of wind, gas as back-up', 'Waiting eight years and doing nothing until then', 'Agreeing who leads the talks with TenneT'],
          answers: ['Connecting at the 380 kV station in phases, with a contract that may be curtailed in busy hours', 'A hybrid set-up: boilers when there is a lot of wind, gas as back-up', 'Agreeing who leads the talks with TenneT'],
          why: 'The limit is at TenneT, so an MV cable does not help, and doing nothing wastes the years. Phasing, a hybrid set-up and clear leadership turn the eight years into a stepwise plan.',
        },
      ],
      situation: {
        scene: 'You’re in a meeting between Liander and a province. A provincial executive asks why nobody can connect in her region any more, “even though you just laid new MV cables”.',
        ask: 'How do you move the conversation forward?',
        model: 'I would split the question per layer. Is the limit in the MV grid, in the 150 kV station or at TenneT at 380 kV? If the bottleneck is high in the grid, new MV cables create room locally but not for the whole region. Can Liander and TenneT show together which projects solve which layer, and when?',
        rubric: [
          'Splits the question per voltage level',
          'Explains that a bottleneck higher up cancels local room',
          'Asks for a joint picture from the regional operator and TenneT',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds how power from an offshore wind farm gets into the Dutch grid.',
      terms: [
        { term: 'Offshore grid', def: 'TenneT’s platforms and cables that connect offshore wind farms to the national grid.' },
        { term: 'HVDC', def: 'High-voltage direct current: transport at high DC voltage, for long subsea and land links.' },
        { term: 'Converter station', def: 'A station that turns AC into DC or the other way round, at both ends of an HVDC link.' },
        { term: 'Charging current', def: 'The current with which a cable is charged and discharged over and over under AC; grows with length and does no useful transport.' },
        { term: 'Interconnector', def: 'A link between the grids of two countries, for trade and help during faults.' },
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
          ask: ['r2', 'r0'],
        },
        {
          id: 'monopoly',
          title: 'A regulated monopoly',
          teach: [
            'A grid operator is a monopoly: each has its own area and, as a customer, you cannot choose. There is only one set of cables in your street, so no competitor can offer a lower price. A monopoly could charge too much. That is why it is supervised: it is a regulated monopoly.',
            'The regulator is the ACM (Authority for Consumers and Markets), a government body. It does three things: it sets how much money an operator may collect through tariffs, it fixes the rules for connection and transport in codes, and it checks quality.\n\nThe law underneath is, since 1 January 2026, the Energy Act, which replaced the Electricity Act of 1998.',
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
          ask: ['r3'],
        },
        {
          id: 'work',
          title: 'Where the hours go',
          teach: [
            'The workload is growing fast. With the energy transition, operators must connect more customers and build more than ever, while technicians and materials are scarce. The sector is short of thousands of technicians.\n\nThat is why they work on standardising: doing the same job the same way every time. And they plan work in bigger packages: a whole street in one go instead of house by house.',
            'But first you have to know where the time goes, or you improve the wrong part. A connection takes weeks, and only part of that is hands-on work. The rest is waiting for permits, materials or planning.\n\nA sharp question for any improvement project: where does a technician’s day actually go?',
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
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'The codes of the ACM',
          teach: [
            'The law gives the frame; the details are in codes. A code is a rulebook set by the ACM, the regulator. The most important is the Electricity System Code: it says how connection, transport and congestion management work. Congestion management is the approach when the grid is full.\n\nUntil February 2026 that code was called the Grid Code, and many people still say so.',
            'Two other codes are smaller: the Tariff Code (how tariffs are built up) and the Definitions Code (what the technical terms mean). The official names end in “Electricity Code 2026”; the English names are our translations.\n\nThe operators propose code changes jointly through Netbeheer Nederland, their industry association; the ACM decides. You meet that route, a formal ACM decision, as soon as an idea does not fit the code.',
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
          ask: ['r2'],
        },
        {
          id: 'unbundling',
          title: 'Unbundling and equal treatment',
          teach: [
            'Unbundling: a grid operator may not be in one group with energy generation or supply.\n\nThe reason: the operator runs the grid for all suppliers. If it sat in one group with a supplier, it could favour that supplier. With unbundling it treats every customer and every supplier under the same rules.',
            'That is why grid operators and energy companies that once belonged together split up, such as Stedin and Eneco, and Liander and Nuon.\n\nThe ACM supervises and can impose fines. A customer with a dispute can turn to the ACM.',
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
          ask: ['r0', 'c0'],
        },
        {
          id: 'tariff',
          title: 'How small and large users pay',
          teach: [
            'Small consumption (households and small shops, connections up to 3 × 80 A) pays a fixed capacity tariff per year. It depends only on the size of the connection. A 3 × 25 A, the usual home connection, pays the same however many kWh flow through it. One busy morning costs such a customer nothing extra.',
            'Large consumption pays, among other things, for the CTC per year and for the highest measured quarter-hour value per month, the kWmax: the average power of the busiest quarter hour of that month.\n\nFor a large consumer one short peak really costs money, for example when all machines switch on at once on a Monday morning. You pay this tariff to the grid operator, not to your supplier.',
          ],
          ask: ['r1'],
        },
        {
          id: 'waitlist',
          title: 'Waiting list and UIOLI',
          teach: [
            'In a congested area, where the grid is full at busy moments, a request for a higher CTC goes on the waiting list, even if the cable could carry it. The CTC is a right the operator must be able to deliver at the peak.\n\nWhoever does not use their CTC therefore keeps room occupied while others wait.',
            'That is why operators in congested areas may take back unused capacity: use it or lose it (UIOLI).\n\nA customer who used at most half its CTC over twelve months, or left 1 MW or more unused, can get a lower CTC after a conversation (1 MW is 1,000 kW). Hospitals and other vital functions are exempt. The rule also covers customers connected for years, not only new ones.',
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
          ask: ['r4'],
        },
        {
          id: 'price',
          title: 'Price of capacity, typical mistakes',
          teach: [
            'Experts argue about the price of capacity. A fixed CTC costs the same whether you use it at the peak or at night. Contracts with a discount for use outside busy hours now exist, but the tariff structure keeps changing.',
            'Two typical mistakes cost money. A CTC that has been too high for years costs money every year and lengthens the waiting list. A high kWmax from one morning when everything switched on at once you fix for free, by staggering the start-up.\n\nA sharp question: “What is our CTC, what was our highest quarter-hour value, and why do they differ?”',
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
          why: 'The criterion is at most half over twelve months, or 1 MW or more unused, and it also covers customers connected for years. Hospitals, among others, are exempt, and a customer that really uses its CTC has nothing to give back.',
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
          ask: ['r0'],
        },
        {
          id: 'method',
          title: 'From yardstick to actual costs',
          teach: [
            'Until 2026 the ACM used yardstick competition: the operators were compared with each other, and their tariffs followed the sector’s average costs. Whoever worked cheaper than average kept the difference as profit. Whoever worked more expensively lost out.',
            'From 2027 that changes. Under cost-based regulation an operator gets back its actual efficient costs, plus a return the ACM sets in advance. Each year the tariffs are corrected from estimates to actual costs.\n\nThe reason: steering on average costs left too little room for the investment the energy transition needs.',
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
          ask: ['r2'],
        },
        {
          id: 'efficiency',
          title: 'How the ACM guards efficiency',
          teach: [
            'If an operator gets its actual costs back, someone must watch for needlessly high costs. That is the ACM. It reviews business processes and monitors costs, can demand an improvement plan, and does not pay back costs it judges evidently inefficient.\n\nIt will also review investment plans more closely.',
            'The new method followed an agreement between operators, grid users and the ACM. The parties agreed not to go to court over the method, apart from one point: the depreciation of the existing grid.\n\nMeanwhile the state and the shareholders are putting in extra capital, so the investments can be paid for.',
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
          ask: ['r4'],
        },
        {
          id: 'waiting',
          title: 'Who ends up waiting',
          teach: [
            'In congested areas, new large consumers (connections above 3 × 80 A, about 55 kVA: a supermarket, a factory, a charging hub) and existing ones that want more capacity end up on a waiting list. Thousands of companies are waiting.\n\nSmall connections, such as homes and small shops, used to have capacity set aside; since July 2026 they follow the same priority rules, so in some regions they can have to wait too. The public capacity map shows where there is room and where not.',
          ],
          ask: ['r1'],
        },
        {
          id: 'slow',
          title: 'Why building takes years',
          teach: [
            'Reinforcing the grid takes years: a new substation often takes 5 to 10 years, including permits, land and space for cables under the street. MV reinforcement is faster, but still months to years. Technicians, transformers and digging space are all scarce.\n\nSo building alone will not solve congestion this decade; the existing grid has to be used better.',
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
          ask: ['r0'],
        },
        {
          id: 'flex',
          title: 'Paying to shift the peak',
          teach: [
            'Congestion management means paying or contracting customers to use less or feed in less at peak moments. Grid operators often buy this flexibility through GOPACS, the joint platform of the Dutch grid operators where they post requests and companies offer to shift.\n\nA flexible contract gives a customer capacity except at peak hours, or for a set share of the year, usually at a lower tariff. Since most congestion lasts a few hundred hours a year, a little flexibility frees a lot of room.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'first',
          title: 'Who gets scarce capacity first',
          teach: [
            'What experts argue about: who gets scarce capacity first. Since 2024 the ACM has let grid operators put social projects ahead of first come, first served: first projects that relieve congestion, then safety (such as hospitals), then basic needs (such as housing and education). A court annulled that first framework in March 2025; the new one keeps the same order and, since July 2026, also covers small connections. Others wait longer.',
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
          ask: ['r0', 'r1'],
        },
        {
          id: 'map',
          title: 'What red on the map means',
          teach: [
            'The capacity map is a public map from the grid operators. It shows per area whether there is room left, separately for offtake (taking power from the grid) and for feed-in (putting power onto the grid). An area can therefore be red for offtake and green for feed-in.',
            'Red means transport scarcity: no new or bigger connections whose capacity is always available (firm transport), and applications go on a queue. Red is not a fault, and the cables need not be full today: it is about the expected peak. In-between colours show limited room or an ongoing study.\n\nThe map looks per station or area. A red area can contain streets where the local grid still has room, and the other way round.',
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
          ask: ['r2', 'c0'],
        },
        {
          id: 'queue',
          title: 'The queue today',
          teach: [
            'The queue is the list of customers waiting for transport capacity. In mid-2026 the regional grid operators (Liander, Enexis, Stedin and smaller ones) had about 15,500 offtake requests from businesses and institutions on the queue, together about 10 GW (government progress report, autumn 2026). The figure keeps moving.',
            'Small consumption (homes, small shops) and large consumption (factories, supermarkets) each used to have a reserve of their own. Since 1 July 2026 there is one queue for both, with the same priority rules; the separate reserve for small consumption has ended.\n\nA municipality that builds homes and schools wants a place in that queue too. Since autumn 2026 municipalities can apply for capacity up to ten years ahead for this. That creates no extra room, but a timely place in the queue.',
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
          ask: ['r0'],
        },
        {
          id: 'battery',
          title: 'Battery, own solar and hybrid',
          teach: [
            'A battery of its own absorbs peaks: it charges when it is quiet and discharges at the peak, so you draw less from the grid at the busiest moment. A battery is expensive, though.\n\nBe careful if the battery also trades on the electricity market. Then it charges when power is cheap. If that is the busiest moment of the grid, its charging adds to the peak instead of lowering it.',
            'Own generation, such as solar panels on the roof, covers part of your use on the spot. Less then comes from the grid.\n\nA hybrid installation has two sources, such as an electric boiler with the gas boiler as back-up. When there is room on the grid it runs on electricity. Otherwise it falls back on gas.',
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
          ask: ['r1'],
        },
        {
          id: 'pooling',
          title: 'Sharing a cable: cable pooling',
          teach: [
            'In cable pooling, two generators share one connection. It works when their peaks do not coincide: the sun delivers mostly at midday and in summer, wind more often in winter and at night. That fits more generation on the same cable.',
            'Two solar parks sharing is less clever, because they deliver at the same moment and fill the cable together at noon. A plant that runs day and night is a poor partner too: it uses the cable all the time.\n\nFlexible contracts with the operator itself, such as a contract with times when capacity is limited, are covered in another lesson: Grid planning and the transition.',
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
        { term: 'kWmax', def: 'The highest quarter-hour power of the month; it sets part of a large consumer’s bill.' },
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
          ask: ['r0'],
        },
        {
          id: 'solar',
          title: 'Power flowing the wrong way',
          teach: [
            'On the generation side, solar capacity grew since 2015 from about 1.5 GW to almost 29 GW, more than nineteen times as much. In 2024 more than half (54%) of electricity came from renewable sources, such as sun and wind, for the first time.',
            'On sunny afternoons the Netherlands sometimes generates more than it uses. Then power flows “the wrong way”: from neighbourhoods up to the high-voltage grid. The grid was originally built for power from the power station to the neighbourhood, not the other way round.\n\nMany solar parks also sit where the grid has always been thin, in the countryside. There feed-in hits the limit first.',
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
          ask: ['r4', 'c0'],
        },
        {
          id: 'dilemma',
          title: 'Build ahead or wait',
          teach: [
            'The core dilemma: do you build for what is certain, or for what is likely to come? Anticipatory investment builds ahead, with the risk of cables that stay unused for years; waiting for certainty means queues. Customers pay through their tariff for grid that goes unused.\n\nThe ACM says the new method decision allows all the investment needed. That decision sets how much an operator may collect through tariffs, so also how much it may build.',
            'Meanwhile the problem shifts. Heat pumps work hardest on cold winter evenings, so a short evening peak becomes a long cold winter evening of many hours. Flexibility, shifting load to a quieter moment, then helps less: with a two-hour peak you can shift load to afterwards, with an eight-hour peak there is little “afterwards”.',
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
