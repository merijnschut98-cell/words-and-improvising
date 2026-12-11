// eng.gridplanning (EN): Grid planning and the energy transition, 4 topics × 4 levels: load and forecasting; network design and redundancy; investment planning; flexibility and alternatives to building.
export default {
  lessons: [
    {
      id: 'eng.gridplanning.demand',
      gist: 'A group\'s peak is number times single peak times the coincidence factor; the factor falls as the group grows and differs per appliance.',
      title: 'From home to station: simultaneity',
      pre: [
        {
          q: 'A street has 100 homes, each with a 3 × 25 A connection, about 17 kVA. Which peak for the whole street did a grid planner traditionally assume, if the homes heat with gas?',
          options: ['About 100 to 150 kVA, well below the sum', 'About 850 kVA: half of that sum, to be safe', 'About 1,700 kVA: the sum of all connections', 'About 17 kVA: the size of one single connection'],
          answer: 'About 100 to 150 kVA, well below the sum',
          why: 'Not everyone peaks at once. Traditionally planners used 1 to 1.5 kVA per home at peak.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'The coincidence factor',
          teach: [
            'All grid planning starts with how much power will flow at the same moment. Simultaneity, explained in The electricity grid, is the share of everyone’s maximum that occurs at the same time.\n\nPlanners use a coincidence factor: the group’s combined peak divided by the sum of the individual peaks. Group peak = number × individual peak × factor. A factor of 0.1 means the group at peak asks a tenth of what all connections together could draw.',
          ],
          ask: ['r4'],
        },
        {
          id: 'group',
          title: 'Bigger group, lower peak',
          teach: [
            'The factor falls as the group grows (rules of thumb that differ per grid operator). One home briefly peaks at about 5 to 8 kVA, when oven, kettle and dishwasher run together. Ten homes together sit at about 2 to 3 kVA per home.\n\nFrom about a hundred homes, at the distribution substation or above, planners used 1 to 1.5 kVA for a gas-heated home: the after-diversity peak per home. That is why a primary substation sees a lower peak per home than an LV cable.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'categories',
          title: 'Each category has its own factor',
          teach: [
            'New appliances each have their own factor, so planners work per category. Heat pumps almost all run on a cold evening: factor 0.8 to 1. 11 kW chargers without smart charging: about 0.2 to 0.3 in a street (the example in The electricity grid uses 0.3). Solar panels all feed in at once on a sunny afternoon.\n\nA 2025 smart-meter study for RVO and Netbeheer Nederland, the grid operators’ association, measured about 2.3 kW per all-electric home after diversity; planners add margin for colder winters.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'levels',
          title: 'Large customers and grid levels',
          teach: [
            'Large customers count differently: with their contracted transport capacity, the capacity the grid operator agreed with them, times a factor of their own, because they don’t all peak at once either. An office district peaks in the daytime, a residential area in the evening; together on one station that gives a lower peak than the sum.\n\nThe factor applies per grid level: LV cable, distribution substation, MV feeder, primary substation. Each step up smooths the peaks further.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls and the sharp question',
          teach: [
            'Pitfalls: copying factors from an old district to one with heat pumps, or using one number per home while the mix changes. Smart meters now give real, summed profiles per street, but only within the privacy limits (see The electricity grid).\n\nExperts argue about how fast smart charging will lower the factor for chargers. A sharp question: “Which simultaneity per category are we assuming here, and at which grid level?”',
          ],
          example: {
            kind: 'worked',
            text: 'A new estate gets 120 all-electric homes. The planner uses a factor per category: 1.5 kVA per home after diversity for base use, 3 kW heat pumps with factor 0.9 on a cold evening, and 60 chargers of 11 kW with factor 0.25. That gives 180 kVA for base use, 324 kVA for the heat pumps and 165 kVA for the chargers (kW and kVA roughly equal here).\n\nTogether that is 669 kVA: 106% of a 630 kVA distribution substation. With smart charging the chargers’ factor drops to 0.1; then 570 kVA is left, 90%. So the choice for smart charging decides whether one station is enough.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “On the cable we count three kVA per house, on the station one and a half: the more houses, the less they peak together.”',
      recall: [
        {
          q: 'A planner adds an office district and a residential district on one distribution substation. Why is the combined peak lower than the sum of the two separate peaks?',
          options: ['Offices use far less per square metre than homes', 'A distribution substation uses the average instead of the peak', 'The districts peak at different times of the day', 'The contracted transport capacity of both districts has been lowered'],
          answer: 'The districts peak at different times of the day',
          why: 'Offices peak during the day and homes in the evening. What occurs at the same moment is smaller than the sum of the maxima.',
        },
        {
          q: 'Match each load to what it does at the busiest moment.',
          kind: 'match',
          pairs: [
            ['Heat pumps on a cold evening', 'Nearly all at once: factor 0.8 to 1'],
            ['11 kW chargers without smart charging', 'Some at once: factor 0.2 to 0.3 in a street'],
            ['Solar panels on a sunny afternoon', 'All feed back at the same time'],
            ['One home at its busiest moment', 'Peaks briefly at about 5 to 8 kVA'],
          ],
          why: 'Each category has its own factor, so planners calculate per category: heat pumps run almost together in the cold, chargers spread out, solar panels feed back on the same sunny afternoon.',
        },
        {
          q: 'Why does a planner use a lower peak per home at a primary substation than on an LV cable?',
          options: ['Primary substations have larger transformers that absorb short peaks', 'The bigger the group, the smaller the share that peaks together', 'MV has lower grid losses than LV', 'Homes on a primary substation use less power'],
          answer: 'The bigger the group, the smaller the share that peaks together',
          why: 'In a large group the peaks average out; the factor falls with the number of connections.',
        },
        {
          q: 'Which new load has the highest simultaneity on a cold winter evening?',
          options: ['Chargers without smart charging', 'Dishwashers', 'Induction hobs in the kitchen', 'Heat pumps for space heating'],
          answer: 'Heat pumps for space heating',
          why: 'In the cold almost all heat pumps run at once: a factor of 0.8 to 1.',
        },
        {
          q: 'Which statements about the coincidence factor are correct? Select all that apply.',
          kind: 'all',
          options: ['It equals the number of connections in the group', 'It is the combined peak divided by the sum of the separate peaks', 'A factor above 1 shows that connections reinforce one another at peak', 'A factor of 0.1 means the group asks a tenth at peak of what the connections can ask together'],
          answers: ['It is the combined peak divided by the sum of the separate peaks', 'A factor of 0.1 means the group asks a tenth at peak of what the connections can ask together'],
          why: 'The factor is the combined peak divided by the sum of the separate peaks, so it lies between 0 and 1. At 0.1 the group asks a tenth of what the connections can ask together.',
        },
        {
          q: 'A planner copies the factors of an old gas-heated estate for a new estate with heat pumps. What is a colleague’s best response?',
          kind: 'best',
          options: ['Keep the old factors and add a safety margin', 'Assume fewer homes in the new estate until the sum fits', 'Treat the estate as one big connection in the calculation', 'Ask which factor per category is used, and at which grid level'],
          answer: 'Ask which factor per category is used, and at which grid level',
          close: 'Keep the old factors and add a safety margin',
          why: 'The mix changes, so one number per home no longer fits. A margin on the old factor hides that; asking for the factor per category and grid level solves it.',
        },
      ],
      practice: [
        {
          q: 'Put the groups in order from the highest to the lowest peak per home.',
          kind: 'order',
          items: [
            'One home, with oven, kettle and dishwasher all on',
            'Ten homes together',
            'A hundred homes on a distribution substation',
          ],
          why: 'The bigger the group, the lower the peak per home: about 5 to 8 kVA, then 2 to 3 kVA, then 1 to 1.5 kVA.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about a new estate of 400 homes without gas. The developer has written “400 × 17 kVA = 6.8 MVA” in his plan and is shocked by the cost of three extra distribution substations.',
        ask: 'How do you help get the conversation onto the right number?',
        model: 'I would explain that the grid is not built for the sum of all connections but for the peak after diversity. Then I would ask the grid planner which factor he uses per category: base use, heat pumps, chargers. And I would ask the developer whether smart charging can go into the sales contracts, because that lowers the chargers’ peak the most.',
        rubric: [
          'Explains that the grid is designed for the combined peak, not the sum',
          'Asks for the factor per category',
          'Looks for a measure that lowers the peak, such as smart charging',
        ],
      },
      sayIt: 'Explain to a developer in 60 seconds why 400 connections of 17 kVA don’t need 6.8 MVA of grid.',
      terms: [
        { term: 'Simultaneity', def: 'The share of everyone’s maximum load that occurs at the same moment.' },
        { term: 'Coincidence factor', def: 'A group’s combined peak divided by the sum of the individual peaks; it falls as the group grows.' },
        { term: 'After-diversity peak', def: 'The share of the group peak you count per home; traditionally 1 to 1.5 kVA for a gas-heated home.' },
        { term: 'Contracted transport capacity', def: 'The maximum kW the grid operator has agreed to transport for a connection.' },
      ],
    },
    {
      id: 'eng.gridplanning.loadflow',
      gist: 'A load flow gives current per cable and transformer and voltage per point; one feeder can be full while the station has room.',
      film: 'eng.gridplanning.loadflow',
      title: 'Load flow in plain words',
      pre: [
        {
          q: 'An HV/MV substation (where high voltage steps down to medium voltage) runs at 55% of its transformer capacity at peak. A company asks for 2.5 MVA on one MV feeder, one outgoing cable route from that station. What can still block it?',
          options: ['Nothing: the station has room enough', 'Only TenneT’s high-voltage grid above it', 'The loading or the voltage on the feeder', 'The kWh meter at the customer’s site'],
          answer: 'The loading or the voltage on the feeder',
          why: 'The station sees the sum of all feeders; one feeder can be full while the station has room.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'What a load flow answers',
          teach: [
            'A load flow, or load-flow calculation, answers one question: with all demand and generation at a given moment, what current flows through every cable and transformer, and what voltage does every point in the grid get? Dutch grid planners run it in tools such as Vision or PowerFactory.\n\nPer asset you get two numbers: the loading, the current as a % of what the asset may carry, and the voltage as a % of nominal. Red is above 100% or outside the voltage band.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Rating of cable and transformer',
          teach: [
            'Every cable and transformer has a rating: the current it can carry continuously without overheating. For a cable that depends on cross-section, soil type, soil temperature and nearby cables (see Transformers and cables).\n\nRule of thumb: a common aluminium MV cable (medium voltage, 10 or 20 kV) carries roughly 250 to 300 A, at 10 kV about 4 to 5 MVA. MVA (apparent power) is close to MW for most equipment. Current: I = S / (√3 × U), so 2.5 MVA at 10 kV is about 144 A.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'voltage',
          title: 'Voltage and the voltage band',
          teach: [
            'Voltage. Current through a cable’s resistance costs voltage along the way (voltage drop). Long, heavily loaded feeders end low on a winter evening; streets full of solar panels rise on a sunny afternoon.\n\nAt the customer, LV (low voltage) must stay within 230 V ±10%, measured as 10-minute averages (EN 50160), so 207 to 253 V: that is the voltage band. If the voltage gets too high, solar inverters switch themselves off. The planner splits the band between the MV and the LV part of the grid.',
          ],
          ask: ['r2'],
        },
        {
          id: 'feeder',
          title: 'One feeder can be full',
          teach: [
            'A feeder is one outgoing MV cable route from a substation, with the MV stations on it. The station transformer carries the sum of all its feeders, and they don’t peak together. One feeder with a new business park or three solar farms sits at 100% while the rest sit at 40%.\n\nSo green on the public capacity map at station level doesn’t mean there is room at your address. A planner looks at the station, the feeder and the voltage at the end.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'moments',
          title: 'The two worst moments',
          teach: [
            'Two worst moments: the winter evening peak (heat pumps, chargers, little sun) for offtake, taking power from the grid; and a sunny spring afternoon with low demand for feed-in, putting power onto the grid.\n\nSame grid, two problems: offtake congestion and feed-in congestion. Whether those two moments are too cautious is covered in the lesson on time series. Ask in every planning meeting: “What is decisive here, offtake or feed-in?”',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder has a rating of 300 A and peaks at 210 A on a winter evening. The HV/MV station above it has 80 MVA of transformers and peaks at 45 MVA. A food factory at the end of the feeder asks for 2.5 MVA of extra offtake, mostly in the evening. Sales says: “The station is barely half full.”\n\nThose 2.5 MVA correspond to about 144 A. The feeder then peaks at 354 A, 118% of its rating: the feeder is the limit, not the station. Then check the voltage at the end. Options: move the normally open point so the neighbouring feeder takes some over, a dedicated cable from the station, or offer the 2.5 MVA non-firm or outside the evening peak until it is reinforced.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What engineers say: “The station has room, but that feeder is at 95% in the winter peak and the voltage at the end is already at the limit.”',
      recall: [
        {
          q: 'A cable rated at 400 A carries 340 A at peak. What is its loading, in %?',
          number: 85,
          tolerance: 1,
          unit: '%',
          hint: 'Divide the peak current by the rating and make it a percentage.',
          why: '340 / 400 = 0.85, so 85% of its rating.',
        },
        {
          q: 'A new 3 MVA connection on a 10 kV feeder draws about 173 A. What does that mean for a common aluminium MV cable of 250 to 300 A?',
          options: ['It is little: not even a quarter of what the cable carries', 'It is well above what the cable can carry', 'It is well over half of what the cable can carry continuously', 'It is just too much for a single 300 A cable'],
          answer: 'It is well over half of what the cable can carry continuously',
          why: 'About 173 A is well over half of 250 to 300 A: one connection already takes a large part of the feeder’s rating.',
        },
        {
          q: 'On sunny afternoons the inverters in a new housing estate keep tripping. What is the most likely cause?',
          options: ['The transformer is overloaded by household use', 'The voltage in the street gets too high', 'The LV cables in the street are too thick', 'There is a fault in the primary substation'],
          answer: 'The voltage in the street gets too high',
          why: 'Feed-in pushes the voltage up; above about 253 V inverters disconnect themselves.',
        },
        {
          q: 'Why can one MV feeder be overloaded while the substation still has room?',
          options: ['Substations are always oversized by law', 'Feeders are built heavier than the transformers', 'Cables, unlike transformers, have no fixed limit', 'Feeders don’t all peak at the same time'],
          answer: 'Feeders don’t all peak at the same time',
          why: 'The station carries the sum of all feeders. Demand and generation are unevenly spread; one feeder can be full while the rest have plenty of room.',
        },
        {
          q: 'Which numbers do you get back per asset from a load flow? Select all that apply.',
          kind: 'all',
          options: ['The number of customers on the feeder', 'The loading: the current as % of what the asset may carry', 'The chance that the asset fails next year', 'The voltage as % of the nominal voltage'],
          answers: ['The loading: the current as % of what the asset may carry', 'The voltage as % of the nominal voltage'],
          why: 'Per asset a load flow gives two numbers: the loading and the voltage. The number of customers and the failure chance come from other data.',
        },
        {
          q: 'Match each moment to the problem that can be decisive there.',
          kind: 'match',
          pairs: [
            ['Winter evening with heat pumps and chargers, little sun', 'Offtake congestion: too much power taken from the grid'],
            ['Sunny spring afternoon with little use', 'Feed-in congestion: too much power put on the grid'],
            ['Long feeder full of solar panels on a sunny afternoon', 'The voltage at the end rises above the band'],
          ],
          why: 'The same grid has two worst moments: the winter evening peak for offtake and the sunny spring afternoon for feed-in, with the voltage on top on a long feeder.',
        },
      ],
      practice: [
        {
          q: 'On the public capacity map the area of a station is green. A company applies for 2.5 MVA on one feeder of that station. What is the planner’s best first question?',
          kind: 'best',
          options: ['How much room the whole station still has', 'How heavily that feeder is loaded and what the voltage at its end is', 'Whether more requests are waiting on the same feeder', 'Whether the company would rather take or feed in'],
          answer: 'How heavily that feeder is loaded and what the voltage at its end is',
          close: 'How much room the whole station still has',
          why: 'Green at station level says nothing about one feeder. The planner looks at the feeder and the voltage at its end; the station is only the second question.',
        },
        {
          q: 'Put the steps with which the planner assesses the request in the example in order.',
          kind: 'order',
          items: [
            'Determine the extra current of the request',
            'Add it to the feeder’s peak',
            'Compare the result with the feeder’s rating',
            'Check the voltage at the end of the feeder',
          ],
          why: 'First the extra current, then the feeder’s new peak, then the check against the rating and then the voltage at the end.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator such as Enexis, on a project about connection lead times. An account manager is frustrated: “The public capacity map shows our area as available, but grid planning says no to this customer. Customers think we’re hiding something.”',
        ask: 'What do you ask the grid planner to make that gap explainable?',
        model: 'I would ask at what level the map shows capacity: only the substation, or the feeders too? Then: what is the limit for this customer, the feeder loading or the voltage at the end, and in which situation, offtake or feed-in? If the map only shows stations, the account managers need one sentence to explain that to customers, and maybe the map needs a warning that feeders can be full.',
        rubric: [
          'Asks at which grid level the capacity map shows room',
          'Asks which asset and which situation (offtake or feed-in) is decisive',
          'Turns the answer into something account managers can tell customers',
        ],
      },
      sayIt: 'Explain to a new account manager in 60 seconds why a station with room can still mean no for a customer.',
      terms: [
        { term: 'Load flow', def: 'A calculation of the currents and voltages in every part of the grid at a given moment.' },
        { term: 'Rating', def: 'The current a cable or transformer can carry continuously without overheating.' },
        { term: 'Loading', def: 'The current through a cable or transformer as a % of its rating.' },
        { term: 'Voltage band', def: 'The allowed range at the customer: 230 V ±10% on LV, so 207 to 253 V.' },
        { term: 'Feeder', def: 'One outgoing MV cable route from a substation, with the MV stations on it.' },
        { term: 'Feed-in', def: 'Putting power onto the grid, from solar panels, wind turbines or batteries; the opposite of offtake.' },
      ],
    },
    {
      id: 'eng.gridplanning.forecast',
      gist: 'A forecast adds measured peak, committed capacity times the realisation factor, autonomous growth and scenario growth; the first year over the limit is the bottleneck.',
      title: 'Forecast per station: from scenario to bottleneck',
      pre: [
        {
          q: 'A substation peaked at 31 MVA last year and can carry 40 MVA. New customers have been promised 8 MVA they don’t use yet. What belongs in this station’s forecast?',
          options: ['The measurement, an expected share of the promises and growth', 'Only the measured 31 MVA, because that is what really flows', 'Only the 8 MVA promised, on top of 40 MVA', 'The measurement plus every request in the whole region, to be safe'],
          answer: 'The measurement, an expected share of the promises and growth',
          why: 'Most promised capacity is still coming, and existing customers grow too.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'The layers of a station forecast',
          teach: [
            'A planner builds a station forecast in layers. First the measured peak, corrected for temperature and cleaned of switching after faults (see the load duration curve in The electricity grid). On top come the capacity promised to customers who are still building. Then autonomous growth: existing customers who use a bit more each year.\n\nFinally growth from scenarios: heat pumps, chargers and solar panels per district, from municipal heat plans and the regional energy strategies (RES).',
          ],
          ask: ['r0'],
        },
        {
          id: 'scenarios',
          title: 'National scenarios per station',
          teach: [
            'Those scenarios come nationally from Netbeheer Nederland. Its Scenarios Edition 2025, the basis for the 2026 investment plans, build on II3050 and have four pictures: Steady Middle Course (our translation of the Dutch name), the expected path based on trends and policy, plus three explorations around it.\n\nPlanners spread those national numbers over districts and stations, for example with the Energy Transition Model (ETM). Each grid operator chooses which scenario it uses in its plan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'promises',
          title: 'Promised is not built',
          teach: [
            'Not everything promised arrives. Planners therefore use a realisation factor: the share of promised capacity that is expected to be really used, often somewhere between half and three quarters (rule of thumb; each operator picks its own value). Use it or lose it, from The electricity grid, takes unused capacity back.\n\nOne large request, such as a data centre or an electrolyser, doesn’t count as a growth percentage but as a separate step in the year it connects.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'exceedance',
          title: 'The year of exceedance',
          teach: [
            'The output per asset and per scenario is the year of exceedance: the first year the forecast goes above the limit. That becomes a bottleneck in the investment plan.\n\nThe distance between the low and the high scenario shows how uncertain that year is. If they are far apart, no-regret steps, explained in the lesson on investment planning, are extra valuable.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in the forecast',
          teach: [
            'Pitfalls: double counting, when charging hubs sit in the queue and in the scenario growth; a mild winter as the base; looking only at offtake while feed-in binds first. In April 2026 the ACM, the Dutch regulator, wrote that it is understandable that grid operators plan for the scenario that asks most of their grid, but that this risks investing more than needed.\n\nA sharp question: “Which part of this growth is promised, which part scenario, and are we counting anything twice?”',
          ],
          example: {
            kind: 'faded',
            text: 'A substation has a firm capacity of 40 MVA. The measured peak, temperature-corrected, is 31 MVA in 2026. Promised to customers still building: 8 MVA, with a realisation factor of 75%: that counts for 6 MVA, so 37 MVA in 2026. Autonomous growth: 0.5 MVA a year. The high scenario adds 1.5 MVA a year for heat pumps from 2027, the low scenario 0.5 MVA.\n\nIn the high scenario the station grows by 2 MVA a year and stands at 41 MVA in 2028, above the limit. In the low scenario that is 1 MVA a year and it only happens in 2030. If everything promised counts, it already happens in 2027.',
            ask: 'What would you do now?',
            reveal: 'The year of exceedance depends as much on the assumption about the promises as on the scenario: 2028 or 2030, and 2027 if everything comes. Show both sensitivities and ask account management which promises will really be built. Only then is the year sharp enough to decide when the expansion must start.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “In the high scenario it is full in 2028, in the low one in 2030. But if all those promises really come, it’s next year.”',
      recall: [
        {
          q: 'A planner builds the forecast for a substation in layers. Which layers belong in it? Select all that apply.',
          kind: 'all',
          options: ['The purchase price of the station', 'The measured peak, corrected for temperature', 'An expected share of the promised capacity', 'Requests from the whole region, to be safe', 'The autonomous growth of existing customers', 'Growth from scenarios for heat pumps, chargers and solar panels'],
          answers: ['The measured peak, corrected for temperature', 'An expected share of the promised capacity', 'The autonomous growth of existing customers', 'Growth from scenarios for heat pumps, chargers and solar panels'],
          why: 'The layers are the measured peak, the promised capacity times the realisation factor, autonomous growth and scenario growth. The price of the station and requests from the whole region do not belong in it.',
        },
        {
          q: 'A station’s forecast reaches the limit in 2028 in the high scenario and in 2030 in the low scenario. What does that gap tell the planner?',
          options: ['That the low scenario can be ignored because the high one is the safe choice', 'That the year of exceedance is uncertain, so no-regret steps are extra valuable', 'That the station will be full in 2029, the middle of both scenarios', 'That the measured peak of the station is wrong and must be determined again'],
          answer: 'That the year of exceedance is uncertain, so no-regret steps are extra valuable',
          why: 'A large gap between low and high scenario shows how uncertain the year is. Then a step that fits in every scenario pays off.',
        },
        {
          q: 'Charging hubs are already in the queue and also sit in the scenario growth for electric transport. What is the risk?',
          options: ['Double counting, so a forecast that is too high', 'A forecast that is too low, because the queue isn’t counted', 'No risk: queue and scenario reinforce each other', 'The charging hubs lose their place in the queue'],
          answer: 'Double counting, so a forecast that is too high',
          why: 'The same chargers count twice, so the bottleneck seems to come earlier than it does.',
        },
        {
          q: 'A 60 MW data centre applies for a connection at a station. How does the planner put that into the forecast?',
          options: ['As an extra percent of autonomous growth each year', 'Not at all: large customers are already in the scenarios', 'Spread over ten years, so growth stays smooth', 'As a separate step in the year it connects'],
          answer: 'As a separate step in the year it connects',
          why: 'A large request gives a jump, not gradual growth; as a percentage the bottleneck lands in the wrong year.',
        },
        {
          q: 'Which statements about the scenarios for the forecast are correct? Select all that apply.',
          kind: 'all',
          options: ['Grid operators must use the same scenario by order of the ACM', 'Steady Middle Course is the expected course based on trends and policy', 'Planners spread the national figures over neighbourhoods and stations', 'A grid operator chooses for itself which scenario it uses in its plan'],
          answers: ['Steady Middle Course is the expected course based on trends and policy', 'Planners spread the national figures over neighbourhoods and stations', 'A grid operator chooses for itself which scenario it uses in its plan'],
          why: 'The national scenarios of Netbeheer Nederland give figures that planners spread over neighbourhoods and stations, for example with the Energy Transition Model. Each grid operator chooses which scenario it uses.',
        },
      ],
      practice: [
        {
          q: 'A station has 8 MVA of promises of which nobody knows how much will really come. What is the best way to handle them in the forecast?',
          kind: 'best',
          options: ['Count the promises in full, so the bottleneck is certainly not late', 'Leave the promises out until the customers are really connected', 'Choose a realisation factor and show what a higher or lower factor does to the year', 'Take the average of what the neighbouring stations use'],
          answer: 'Choose a realisation factor and show what a higher or lower factor does to the year',
          close: 'Count the promises in full, so the bottleneck is certainly not late',
          why: 'A factor with support and a sensitivity shows how strongly the year of exceedance depends on the assumption. Counting everything can be too cautious, counting nothing too optimistic.',
        },
        {
          q: 'Match each pitfall to what goes wrong.',
          kind: 'match',
          pairs: [
            ['Charging hubs in the queue and in the scenario growth', 'Double counting: the forecast comes out too high'],
            ['A mild winter as the basis', 'The peak is underestimated'],
            ['Looking only at offtake', 'Feed-in may be the bottleneck sooner'],
          ],
          why: 'Double counting moves the bottleneck too early, a mild winter and looking only at offtake hide the real peak.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to improve the forecasts for the investment plan. Every region uses a different realisation factor for promises, from 50% to 100%, and nobody remembers why.',
        ask: 'What do you propose to straighten this out?',
        model: 'I would first look back: of the promises from three to five years ago, what share is really used now, per customer type? That gives a measured realisation factor instead of a feeling. Then I would propose agreeing one factor per customer type, with its basis written down, and updating it every year. Large requests I would keep separate and assess one by one.',
        rubric: [
          'Wants to measure the factor from old promises instead of assuming it',
          'Proposes a shared, documented factor per customer type',
          'Keeps large single requests separate',
        ],
      },
      sayIt: 'Explain to an alderman in 60 seconds why the station is full on paper while the meter still shows room.',
      terms: [
        { term: 'Autonomous growth', def: 'The yearly growth in use by existing customers, apart from new requests and scenarios.' },
        { term: 'Steady Middle Course', def: 'The Netbeheer Nederland scenario (Edition 2025) that follows the expected course of the energy transition based on trends and policy.' },
        { term: 'Realisation factor', def: 'The share of promised capacity that is expected to be really used.' },
        { term: 'Year of exceedance', def: 'The first year in which an asset’s forecast in a scenario goes above its limit.' },
      ],
    },
    {
      id: 'eng.gridplanning.timeseries',
      gist: 'A time series runs every hour of the year and shows how often and by how much a limit is exceeded, not just the peak.',
      title: 'Time series and hosting capacity',
      pre: [
        {
          q: 'A planner checks an LV cable for one moment: the coldest evening, all heat pumps on, a fixed factor for chargers. What does that miss?',
          options: ['Nothing: the peak at that one moment is all that counts', 'The cost of the cable work per metre of trench', 'How often and how long the limit is exceeded', 'The voltage at the customer at the far end of the cable'],
          answer: 'How often and how long the limit is exceeded',
          why: 'A snapshot gives one number; whether it is 3 or 300 hours a year, you can’t see.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'All hours of the year',
          teach: [
            'The classic method calculates two snapshots: the winter evening for offtake and the sunny afternoon for feed-in, with fixed simultaneity. That is safe, but often too cautious.\n\nA time-series load flow runs the load flow for all 8,760 hours or 35,040 quarter-hours of a year, with a profile per connection type. Per asset you then get the exceedance duration and the energy above the limit, explained with the load duration curve in The electricity grid.',
          ],
          ask: ['r2'],
        },
        {
          id: 'draws',
          title: 'Draws and percentiles',
          teach: [
            'The profiles come from summed smart-meter data, from standard profiles per customer type and from models: heat pumps that follow the outdoor temperature, car charging sessions.\n\nA probabilistic load flow goes further: it draws hundreds of times at random who has a heat pump or car and when it charges, and calculates each draw. You get a distribution of the peak. Planners then pick a percentile, for example the 95th: the peak that is not exceeded in 95% of the draws.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hosting',
          title: 'Hosting capacity',
          teach: [
            'Hosting capacity is how much extra feed-in or offtake can be added at a point before a limit is hit: rating, voltage band or protection. At the end of a long feeder it is usually lowest, because there the voltage leaves the band first during feed-in.\n\nThe public capacity map is a coarse version per station; hosting capacity per feeder or per cable is finer.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'value',
          title: 'What it yields and needs',
          teach: [
            'What it delivers: often a limit turns out to be hit only a few hours a year, and then flexibility is cheaper than reinforcement (see the flexibility topic). What it needs: a correct network model in the GIS and good measurement data (see Grid operations and assets).\n\nAnd a reference year: the weather year you calculate with. A mild year underestimates heat pumps; many grid operators choose a cold year, for example a winter that occurs once in ten years.',
          ],
          ask: ['r4'],
        },
        {
          id: 'risk',
          title: 'How much risk do you take?',
          teach: [
            'Experts argue about how much risk the 95th percentile takes: in one case in twenty the real peak is above it, and who carries that? Supporters say worst-case planning digs up streets years too early; opponents point to the first really cold week.\n\nPitfall: a fine model on poor network data. A sharp question: “Which percentile, which reference year, and what happens in the worst hour?”',
          ],
          example: {
            kind: 'faded',
            text: 'An LV cable with a rating of 230 kVA feeds 60 homes, many of which will soon get a heat pump and a charger. The classic snapshot with fixed factors gives 260 kVA, 113% of the rating. The plan: reinforce the cable.\n\nA probabilistic calculation with 1,000 draws and a cold reference year gives: the 95th percentile of the yearly peak is 215 kVA, about 93% of the rating. The worst draw reaches 245 kVA, with 6 hours above 230 kVA in that year.',
            ask: 'What would you do now?',
            reveal: 'Even the worst draw is only 6 hours a year above the limit. Cables can take short overloads, so reinforcing now is probably too early.\n\nPut a meter in the distribution substation, agree a trigger (for example: reinforce once the measured peak reaches 90%) and discuss smart charging with the municipality. Record which risk you take and who carries it. Combine the later reinforcement with other digging in the street.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “In the snapshot it’s red, but in the time series it’s only a few hours a year above the limit. We solve that with smart charging first.”',
      recall: [
        {
          q: 'A probabilistic calculation makes 1,000 draws and the planner chooses the 95th percentile of the yearly peak. What does that chosen peak mean?',
          options: ['In 95% of the draws the yearly peak is no higher than this value', 'The average of the highest 95% of the draws', 'The peak of the worst draw, with 5% taken off', 'In 95% of the draws the limit is exceeded'],
          answer: 'In 95% of the draws the yearly peak is no higher than this value',
          why: 'The 95th percentile is the value that the yearly peak stays below in 95% of the draws; in one in twenty cases the real peak lies above it.',
        },
        {
          q: 'What determines how much extra feed-in or offtake still fits at a point in the grid? Select all that apply.',
          kind: 'all',
          options: ['The price the customer pays for the connection', 'The rating of cables and transformers', 'The protection in the grid', 'The voltage band at the customer', 'The age of the cable'],
          answers: ['The rating of cables and transformers', 'The protection in the grid', 'The voltage band at the customer'],
          why: 'Hosting capacity is the most that can be added before a limit of loading, voltage or protection is reached.',
        },
        {
          q: 'What does a time-series calculation add to a snapshot?',
          options: ['How many hours and how much energy are above the limit', 'A higher peak, because more hours are counted', 'The short-circuit current at the end of the cable', 'The cost per kilometre of cable for each design option considered'],
          answer: 'How many hours and how much energy are above the limit',
          why: 'You calculate every hour of a year, so you see not only the peak but how often and how much.',
        },
        {
          q: 'Why is hosting capacity for feed-in usually lowest at the end of a long feeder?',
          options: ['That is always where the thinnest and oldest cables lie', 'There is no short-circuit protection there', 'That is where the voltage leaves the band first', 'That is where most customers are connected'],
          answer: 'That is where the voltage leaves the band first',
          why: 'Feed-in raises the voltage along the whole cable length; at the end the rise is largest.',
        },
        {
          q: 'Match each concept to what it is.',
          kind: 'match',
          pairs: [
            ['Time-series calculation', 'A load flow for all hours of the year with a profile per type of connection'],
            ['Probabilistic load flow', 'Many random draws, with a distribution of the peak as the result'],
            ['Hosting capacity', 'How much extra feed-in or offtake fits before a limit is reached'],
            ['Reference year', 'The weather year you calculate with, often a cold year'],
          ],
          why: 'A time series calculates all hours, a probabilistic calculation draws random variants, hosting capacity is the room up to the limit and the reference year is the weather you calculate with.',
        },
        {
          q: 'A colleague presents a time-series calculation of an LV street as proof that reinforcement is not needed. Which question is best to ask first?',
          kind: 'best',
          options: ['How much the reinforcement costs per metre of cable', 'Which percentile and reference year were used, and what happens in the worst hour', 'How many homes in the street already have a heat pump', 'How good the grid data and the measurement data of the street are'],
          answer: 'Which percentile and reference year were used, and what happens in the worst hour',
          close: 'How good the grid data and the measurement data of the street are',
          why: 'The result depends on the percentile and reference year, and on what happens in the worst hour. Data quality is a good question too, but first it must be clear which risk is being taken.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a probabilistic load flow in order.',
          kind: 'order',
          items: [
            'For each draw, randomly determine who has a heat pump or car and when it charges',
            'Calculate each draw as a load flow',
            'Determine the distribution of the peak from all draws',
            'Choose a percentile of that distribution, for example the 95th',
          ],
          why: 'First the draws, then calculate each draw, then the distribution of the peak, and only then do you choose the percentile you design for.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about the LV reinforcement programme. The team wants to reinforce every street that goes above 100% in the snapshot: about 2,000 cables. A data analyst says time series might halve that number.',
        ask: 'What do you ask before the programme is changed?',
        model: 'I would ask for a trial on a few hundred cables: how many drop below the limit with time series and a cold reference year, and at which percentile? Then: how good are the network data for those cables, because a model on wrong data only moves the risk. And I would agree what happens to the cables that drop off the list: measure them and agree a trigger at which you still reinforce.',
        rubric: [
          'Wants a trial on part of the cables first',
          'Asks about data quality, percentile and reference year',
          'Sets up a safety net for cables that are not reinforced',
        ],
      },
      sayIt: 'Explain to a manager in 60 seconds why a cable that is red in the calculation can still last for years.',
      terms: [
        { term: 'Time-series load flow', def: 'A load flow for every hour or quarter-hour of a year, with a profile per connection type.' },
        { term: 'Probabilistic load flow', def: 'Many random draws of who has what and when it runs, giving a distribution of the peak.' },
        { term: 'Percentile', def: 'The value a given share of the outcomes stays below; the 95th percentile is not exceeded in 95% of cases.' },
        { term: 'Hosting capacity', def: 'How much extra feed-in or offtake can be added at a point before a loading, voltage or protection limit is hit.' },
        { term: 'Reference year', def: 'The weather year a time-series calculation uses, often a cold year so heat pumps are not underestimated.' },
        { term: 'Load duration curve', def: 'All quarter-hour or hourly values of a year, sorted from high to low; shows how long the load is above a limit.' },
      ],
    },
    {
      id: 'eng.gridplanning.criteria',
      gist: 'Every grid design must pass four checks: thermal, voltage, short-circuit and reserve; the check that fails first is the decisive one.',
      title: 'Design criteria: four checks for every grid design',
      pre: [
        {
          q: 'A new 300 m LV cable to 40 homes stays well below its rating. Can the design still be rejected?',
          options: ['No: current is the only criterion', 'No, because an LV cable needs no reserve', 'Only if the municipality refuses the digging permit for the route', 'Yes, on voltage or short-circuit current'],
          answer: 'Yes, on voltage or short-circuit current',
          why: 'A design has to pass more checks than loading alone.',
        },
      ],
      parts: [
        {
          id: 'checks',
          title: 'The four checks',
          teach: [
            'Every grid design has to pass four checks. Thermal: does the current stay below the rating of cables and transformers? Voltage: does the customer stay within the voltage band? Short circuit: can the equipment handle the fault current, and is that current at the end of the cable large enough for the protection to trip quickly (see Switchgear and protection)? Reserve: what happens if something fails?\n\nThe check that fails first is decisive.',
          ],
          ask: ['r5'],
        },
        {
          id: 'structure',
          title: 'Network structure and reserve',
          teach: [
            'The network structure decides how much reserve there can be. A radial network has one path from station to customer: if it fails, the customer waits for the repair. Most Dutch LV networks are built that way.\n\nMV networks are rings that are open at one point, so after a fault you can feed from the other side. High-voltage networks are meshed: closed loops, so the current takes another path without interruption.',
          ],
          ask: ['r2'],
        },
        {
          id: 'voltage',
          title: 'The voltage budget',
          teach: [
            'The voltage band of 207 to 253 V has to be shared across the whole grid: the voltage budget. The primary substation regulates the MV voltage, the transformer in the distribution substation sits on a fixed tap, and the rest of the drop or rise has to fit in the MV and LV cables.\n\nGrid operators set in their design guidelines what percentage each part may use; for the LV cable a few percent is common. The drop over a conductor is current times resistance.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shortcircuit',
          title: 'Short-circuit withstand',
          teach: [
            'Short-circuit withstand is whether switches, cables and busbars survive the huge current of a fault for a short time. More generation and bigger transformers raise that current, so a new transformer can make an old installation too weak.\n\nAt the end of a long, thin LV cable the fault current is small instead, and then the fuse blows too slowly. Designers use standard cables and transformers (see Transformers and cables), so these checks are largely done in advance.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in the checks',
          teach: [
            'Pitfalls: checking only the thermal limit while voltage binds first; fitting a bigger transformer without checking the installation’s short-circuit withstand. Experts argue whether to design for 2050 now, with thicker cables that lie half empty for years, or step by step.\n\nThe voltage quality requirements are in the ACM’s Electricity System Code (our translation of the Dutch name) and EN 50160; the rest is the grid operator’s own policy. A sharp question: “Which of the four checks is decisive here?”',
          ],
          example: {
            kind: 'worked',
            text: 'A new LV cable (aluminium, 150 mm²) of 300 m goes to 40 homes. Rating about 250 A. The design guideline gives the LV cable a voltage budget of 5%, about 11.5 V. The homes get heat pumps, so the planner counts 3.5 kVA per home after diversity: 140 kVA together.\n\nThermally that corresponds to about 202 A, 81% of 250 A: fine. Voltage, calculated cautiously with all load at the end and balanced over the phases: the drop comes to about 12.7 V, 5.5% of 230 V: just over budget. Voltage is decisive here, not current. Solution: split the homes over two cables, or a thicker cable.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Thermally it copes easily, but at that length you won’t make the voltage at the end.”',
      recall: [
        {
          q: 'What increases the voltage drop over an LV cable? Select all that apply.',
          kind: 'all',
          options: ['A smaller current through the cable', 'A larger current through the cable', 'A higher resistance of the cable', 'A lower resistance of the cable'],
          answers: ['A larger current through the cable', 'A higher resistance of the cable'],
          why: 'The drop over a conductor is current times resistance: more current or more resistance gives a larger drop.',
        },
        {
          q: 'Why does the LV cable get only a few percent of the voltage band as its budget in a design guideline?',
          options: ['Because the band must also be shared with the primary substation and the MV cables', 'Because an LV cable simply carries little current', 'Because the transformer in the distribution substation absorbs the rest of the drop', 'Because the customer measures the voltage at the start of the cable'],
          answer: 'Because the band must also be shared with the primary substation and the MV cables',
          why: 'The band of 207 to 253 V must be divided over the whole grid: primary substation, MV cables, transformer and LV cables share the voltage budget.',
        },
        {
          q: 'How is a Dutch MV network usually operated?',
          options: ['As a meshed network with all switches closed', 'As a radial network with no link to neighbours', 'As a ring that is open at one point', 'With two parallel cables to every station'],
          answer: 'As a ring that is open at one point',
          why: 'That way each part is fed from one side, and after a fault you can feed from the other side.',
        },
        {
          q: 'A long LV cable stays well below its thermal limit, but customers at the end complain about flickering lights and tripping appliances. Which check is probably decisive here?',
          options: ['The voltage at the far end of that long cable', 'The short-circuit withstand of the substation in the street', 'The rating of the transformer', 'The reserve after a fault'],
          answer: 'The voltage at the far end of that long cable',
          why: 'On a long cable the drop at the end is the largest; that often binds before the current does.',
        },
        {
          q: 'An installer reports that at the end of a long, thin LV cable a fuse trips slowly in a short circuit. What is the cause?',
          options: ['The short-circuit current there is too large for the fuse', 'The voltage at the end is too low for the fuse', 'The short-circuit current there is small, so the fuse melts slowly', 'The cable has no earthing of its own at the end'],
          answer: 'The short-circuit current there is small, so the fuse melts slowly',
          why: 'At the end of a long, thin cable the short-circuit current is small. Then a fuse takes long to melt, and that is a short-circuit check.',
        },
        {
          q: 'Match each check to the question it asks.',
          kind: 'match',
          pairs: [
            ['Thermal', 'Does the current stay below the rating of cables and transformers?'],
            ['Voltage', 'Does the customer stay within the voltage band?'],
            ['Short circuit', 'Can the equipment take the fault current, and does the protection trip fast?'],
            ['Reserve', 'What happens if something fails?'],
          ],
          why: 'Every design must pass all four checks; the check that fails first is decisive.',
        },
      ],
      practice: [
        {
          q: 'In the example the cable is at 81% of its rating, but the voltage at the end comes just over budget. What is the best solution?',
          kind: 'best',
          options: ['Split the homes over two cables or lay a thicker cable', 'Leave the cable: it stays below its rating', 'Raise the voltage budget of the LV cable to 10%', 'Fit a heavier transformer in the distribution substation'],
          answer: 'Split the homes over two cables or lay a thicker cable',
          close: 'Fit a heavier transformer in the distribution substation',
          why: 'Voltage is decisive. Fewer homes per cable or a thicker cable lowers the drop; a heavier transformer does not help the voltage at the end of the cable.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to approve designs faster. Designers say every LV design is checked again by hand on all four checks, even when it is a standard situation.',
        ask: 'Which question do you ask to make the check lighter without risk?',
        model: 'I would ask for which situations the standard cables and transformers already pass all four checks in advance: up to what length and how many homes. Within those limits a design can pass with a simple check; outside them the full calculation follows. I would also ask how often the manual check really found something in recent years, and which check it was.',
        rubric: [
          'Looks for the limits within which standard designs are pre-checked',
          'Separates a light check from a full calculation',
          'Asks for evidence of how often the manual check finds something',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds why a cable that easily handles the current can still be rejected.',
      terms: [
        { term: 'Network structure', def: 'How cables and stations are connected: as a radial, open-ring or meshed network.' },
        { term: 'Radial network', def: 'A network with one path from station to customer and no way to switch over; most LV networks are built this way.' },
        { term: 'Meshed', def: 'A network with closed loops, in which the current takes another path without interruption if one link fails.' },
        { term: 'Voltage budget', def: 'The share of the voltage band each part of the grid, from primary substation to home, may use.' },
        { term: 'Short-circuit withstand', def: 'Whether switches, cables and busbars survive the current of a short circuit for a short time.' },
      ],
    },
    {
      id: 'eng.gridplanning.structures',
      gist: 'An MV ring has full reserve when the sum of both feeders stays below the capacity of one feeder.',
      title: 'The MV ring: reserve by switching',
      pre: [
        {
          q: 'Two MV feeders form a ring and can each carry 300 A. Feeder A peaks at 190 A, feeder B at 150 A. After a fault at the start of A, can B take over all of A’s customers?',
          options: ['Yes, because each feeder is below 300 A', 'Yes, as long as the switching happens within an hour', 'No, because together it is more than 300 A', 'No, because rings can never switch over'],
          answer: 'No, because together it is more than 300 A',
          why: '190 + 150 = 340 A: more than one feeder can carry.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'How an MV ring works',
          teach: [
            'An MV ring consists of two feeders that meet at a normally open point: a switch that is kept open. If a stretch of cable fails, field crews isolate it and close the open point, so the other feeder takes over the healthy part. How that works in practice is shown in Transformers and cables and in Grid operations and assets.\n\nFor the planner one question counts: is there enough room after switching?',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reserve',
          title: 'The switching reserve',
          teach: [
            'That room is the switching reserve. If one feeder must be able to take over everything from the other at peak, the sum of both may not exceed the rating of one feeder; with two equal feeders that means about 50% each at most.\n\nIn practice planners often allow more, around 60 to 70% (rule of thumb, differs per operator), because a fault usually moves only part of the feeder and cables can take a bit more for a short time.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'openpoint',
          title: 'Move the open point or link',
          teach: [
            'The cheapest first step when one half grows is moving the normally open point, so the load is spread more evenly over the two feeders. That doesn’t change the sum: if the sum is already too high, only an extra link or a new feeder helps.\n\nAn inter-station link connects feeders from two different primary substations. Then a neighbouring station can help out if a whole substation fails.',
          ],
          ask: ['r2'],
        },
        {
          id: 'restoration',
          title: 'Restoration time',
          teach: [
            'Restoration time is how long customers are without power until they are switched over. By hand, with crews driving to the stations, that is often one to two hours. With remote-controlled switches, from Switchgear and protection, it can take minutes.\n\nWhere you put those switches is a planning choice: where are the most customers times the most minutes? That drives the yearly outage duration, explained in Grid operations and assets.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfall',
          title: 'The reserve disappears unnoticed',
          teach: [
            'Pitfall: new connections keep landing on one half, and the switching reserve disappears unnoticed. Nobody notices until the first fault in winter. Experts argue whether it is better to invest in automation or in extra cable; automation shortens the interruption but creates no room.\n\nA sharp question for every new connection: “Can the neighbouring feeder still take over this feeder at the winter peak?”',
          ],
          example: {
            kind: 'worked',
            text: 'Feeders A and B form a ring and can each carry 300 A. A peaks at 190 A, B at 150 A. A fault close to the substation leaves all of feeder A without supply.\n\nAll of A onto B comes to 340 A, 113% of 300 A: too much. Half of A onto B, about 95 A, gives B 245 A, 82%: that works. The other half waits for the repair, or goes via a third link. So the reserve is only partial.\n\nFor full reserve the sum must stay below 300 A: it is 40 A too much. Moving the open point doesn’t help, because the sum stays the same. Options: a link to a feeder from a neighbouring station, or a new feeder that takes over part of A.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Each feeder is neatly below its limit, but together they can no longer back each other up. The reserve has been eaten.”',
      recall: [
        {
          q: 'What may the combined peak of two equal feeders in a ring be at most if there must be full reserve?',
          options: ['At most half the rating of one feeder', 'At most the sum of the ratings of both feeders', 'At most the rating of one feeder', 'At most two thirds of the sum of both feeders'],
          answer: 'At most the rating of one feeder',
          why: 'After a fault one feeder must carry everything, so the sum of both may not exceed the rating of one feeder: each at most about 50%.',
        },
        {
          q: 'In a ring feeder A peaks at 120 A and feeder B at 160 A, 280 A together. Both feeders can carry 250 A. What is the best conclusion for a fault at the start of A?',
          kind: 'best',
          options: ['B can take over all of A’s customers, because B itself is below 250 A', 'B cannot take over all of A’s customers, because the sum is above what one feeder carries', 'B does not need to take over anything, because A can still carry its own load', 'B can take over half of A, because 160 A is too high'],
          answer: 'B cannot take over all of A’s customers, because the sum is above what one feeder carries',
          close: 'B can take over all of A’s customers, because B itself is below 250 A',
          why: 'Together 280 A is more than one 250 A feeder carries, so the reserve is not full. That B itself is below its limit says nothing about it.',
        },
        {
          q: 'One half of an MV ring grows through new customers, the other doesn’t. What is usually the cheapest first step?',
          options: ['Lay a new feeder from the primary substation', 'Move the normally open point', 'Make every MV station remote-controlled', 'Replace the transformer in the primary substation'],
          answer: 'Move the normally open point',
          why: 'That spreads the load more evenly over both feeders, without digging.',
        },
        {
          q: 'What do remote-controlled switches change in an MV ring?',
          options: ['The room the neighbouring feeder has to take over', 'The rating of the cables in the ring', 'The chance that a cable fault occurs somewhere in the ring', 'The restoration time: minutes instead of hours'],
          answer: 'The restoration time: minutes instead of hours',
          why: 'They shorten the interruption, but create no extra capacity.',
        },
        {
          q: 'What belongs to an MV ring? Select all that apply.',
          kind: 'all',
          options: ['Two feeders meet at a normally open point', 'The normally open point is closed in operation', 'After a cable fault, technicians isolate the faulty section and close the open point', 'A cable fault takes down the whole ring until the repair is done'],
          answers: ['Two feeders meet at a normally open point', 'After a cable fault, technicians isolate the faulty section and close the open point'],
          why: 'An MV ring is operated open: the normally open point stays open and is closed after a fault, so the other feeder takes over the healthy part.',
        },
        {
          q: 'All new connections in an area end up on the same half of an MV ring. What happens unnoticed to the switching reserve?',
          options: ['It grows along, because the other half is now less loaded', 'It disappears, and nobody notices until the first fault in winter', 'It stays the same, because the sum of the ring does not change', 'It is restored by remote-controlled switches in the feeder'],
          answer: 'It disappears, and nobody notices until the first fault in winter',
          why: 'Every new connection raises the sum, and the sum sets the reserve. A feeder can stay below its limit while its neighbour can no longer take it over.',
        },
      ],
      practice: [
        {
          q: 'Put the steps after a cable fault in an MV ring in order.',
          kind: 'order',
          items: [
            'A piece of cable fails',
            'Technicians isolate the faulty section',
            'The normally open point is closed',
            'The other feeder supplies the healthy part',
          ],
          why: 'First isolate, then close the open point, and then the other feeder takes over the healthy part.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. An account manager wants to connect a 1.5 MVA charging hub to a feeder that, according to the load flow, still has 20% room. The grid planner hesitates and mentions the switching reserve.',
        ask: 'How do you help the two understand each other?',
        model: 'I would ask the planner to explain it in one sentence: if the neighbouring feeder fails, this feeder must take over those customers, and then that 20% is needed. Then I would ask whether the charging hub can be non-firm, so it is curtailed during a switchover, and how often that is expected to happen. That gives the account manager an offer instead of a no.',
        rubric: [
          'Has the switching reserve explained in plain words',
          'Looks for an offer where the customer is curtailed during switching',
          'Asks how often that is needed in practice',
        ],
      },
      sayIt: 'Explain to an account manager in 60 seconds why a feeder with 20% room can still be full.',
      terms: [
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Switching reserve', def: 'The room a feeder must have to take over the neighbouring feeder’s customers after a fault.' },
        { term: 'Inter-station link', def: 'A link between feeders from two primary substations, so one station can help the other.' },
        { term: 'Restoration time', def: 'How long customers are without power after a fault until they are fed by another route.' },
      ],
    },
    {
      id: 'eng.gridplanning.redundancy',
      gist: 'N-1 means the grid keeps supplying when one component fails; firm capacity is what the station delivers without its largest component.',
      film: 'eng.gridplanning.loadflow',
      figure: 'eng.gridplanning.n1',
      title: 'N-1 and redundancy',
      pre: [
        {
          q: 'An HV/MV substation has two 40 MVA transformers. How much load can it supply firm under strict N-1 (it must keep supplying when any single component fails)?',
          options: ['80 MVA, the sum of both transformers', '60 MVA, with a quarter as reserve', '20 MVA, half of one transformer', '40 MVA, what one transformer carries'],
          answer: '40 MVA, what one transformer carries',
          why: 'If one transformer fails, the other must carry everything. Half the installed capacity is reserve.',
        },
      ],
      parts: [
        {
          id: 'n1',
          title: 'What N-1 does and doesn’t cover',
          teach: [
            'N-1 means the grid keeps supplying when any single component fails: a transformer, a cable, a line, a busbar (the thick conductor in a station that all incoming and outgoing circuits connect to). N is everything in service; minus one is the worst single outage.\n\nIt does not cover two faults at once, or a fault while another part is in maintenance. During planned work you often run without reserve, which is why you schedule maintenance for low-load periods.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'firm',
          title: 'Firm capacity costs room',
          teach: [
            'What it costs. A station with two 40 MVA transformers has a firm capacity of about 40 MVA, not 80: what it can deliver with the largest component out. For most of the year half of it sits idle as reserve.\n\nThe same goes for a pair of cables. So “the station is half empty” and “the station is full” can both be true. Transformers can be overloaded for a few hours in cold weather, so planners sometimes count a bit above 40.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Rules per voltage level',
          teach: [
            'The rules differ per voltage level. Since 1 January 2026 the Energy Act (our translation of the Dutch name) requires the single-contingency reserve on the transmission grid: 110 kV and above, including the transformers down to the regional grid. A single fault may cause only a short interruption; the old Grid Code named 10 minutes and 100 MW, with exceptions up to 6 hours.\n\nMV rings don’t have that requirement: the reserve is switching over within hours (see the MV ring lesson). In LV customers wait for the repair.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'nonfirm',
          title: 'Non-firm: the emergency lane',
          teach: [
            'When operators relax it. With congestion everywhere, grid operators started selling the reserve as non-firm capacity: a customer may use it in normal operation but is curtailed or disconnected when a component fails or is in maintenance. TenneT called this using the emergency lane, as on a motorway.\n\nYou trade security of supply for capacity now. The contract must say who carries that risk, and the control room must be able to act on it within minutes.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfalls',
          title: 'Strict N-1 or not',
          teach: [
            'Experts argue whether strict N-1 is still affordable everywhere, or whether some customers would rather accept a rare interruption than wait years; the lesson on risk-based design works that out. Pitfall: non-firm contracts sold, but nobody tested whether the control room can really curtail them.\n\nTwo sharp questions: “Is this limit thermal, or is it the N-1 reserve?” and “What happens if that other transformer is in maintenance?”',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV station has two 40 MVA transformers, so a firm capacity of about 40 MVA. Peak load is 46 MVA and growing by about 2 MVA a year. If a transformer fails at peak, the other carries 46 MVA, 115%. In normal operation 34 MVA of transformer capacity sits idle. A new station nearby is planned, but it is still 6 years away; in 3 years the peak is already 52 MVA.\n\nTwo new requests are waiting: a 3 MVA cold store and a 4 MVA battery.',
            ask: 'What would you do now?',
            reveal: 'The station is already 6 MVA over N-1, so new firm requests cannot be accepted. The 115% is survivable for a few cold hours, but only if you can shift load: so ask how many MVA you can switch to neighbouring stations through the MV grid.\n\nBecause a large part sits idle in normal operation, you can offer both requests non-firm: full capacity normally, curtailed when a transformer is out. Watch the growth: the reserve gets thinner every year.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “On paper it’s half empty, but that’s our N-1 reserve. We can only release it non-firm.”',
      recall: [
        {
          q: 'A station has three 25 MVA transformers. What is its firm capacity under N-1, in MVA?',
          number: 50,
          tolerance: 0.5,
          unit: 'MVA',
          hint: 'Take out the largest transformer and add up what remains.',
          why: 'If one fails, the other two must carry the load: 2 × 25 = 50 MVA.',
        },
        {
          q: 'What does N-1 not guarantee?',
          options: ['Supply after one cable fault in the grid', 'Supply if a second outage hits while the first lasts', 'Supply after a fault in one of the two transformers in the station', 'That the station busbar stays energised'],
          answer: 'Supply if a second outage hits while the first lasts',
          why: 'N-1 covers one outage; two at once, or a fault during maintenance, is outside it.',
        },
        {
          q: 'In an MV ring, what is the reserve after a cable fault?',
          options: ['Switching over via the normally open point', 'A second cable that takes over without interruption', 'A battery that sits in every MV station', 'There is none: customers wait for the repair'],
          answer: 'Switching over via the normally open point',
          why: 'MV rings are operated open; customers lose supply and are then restored by closing the open point.',
        },
        {
          q: 'A customer gets capacity “from the emergency lane”. What does that mean for them?',
          options: ['They pay double the transport tariff', 'They can never be curtailed, whatever happens in the grid', 'They are curtailed during outages or maintenance', 'They are connected straight to TenneT’s grid'],
          answer: 'They are curtailed during outages or maintenance',
          why: 'They use the N-1 reserve, so they give it back when the reserve is needed.',
        },
        {
          q: 'Match each grid level to its reserve after a fault.',
          kind: 'match',
          pairs: [
            ['110 kV and higher', 'The Energy Act requires a single-fault reserve: at most a short interruption'],
            ['MV ring', 'Switching over within a few hours'],
            ['LV grid', 'Customers wait for the repair'],
          ],
          why: 'The requirement differs per voltage level: meshed and legally required on the transmission grid, switching in MV rings, waiting for the repair in LV.',
        },
        {
          q: 'A commercial department has sold non-firm contracts for a station’s reserve. What is the planner’s best next step?',
          kind: 'best',
          options: ['Sell more non-firm, so the reserve is fully used', 'Drop the N-1 requirement for the station now the reserve is sold', 'Put in the contracts who bears the risk', 'Test whether the control room can really curtail the customers within minutes'],
          answer: 'Test whether the control room can really curtail the customers within minutes',
          close: 'Put in the contracts who bears the risk',
          why: 'A non-firm contract only works if the control room can carry it out in minutes. Recording who bears the risk is part of it too, but without a test nobody knows whether it works.',
        },
      ],
      practice: [
        {
          q: 'A station must keep supplying under N-1. Which events does N-1 cover? Select all that apply.',
          kind: 'all',
          options: ['Two faults at the same time', 'Failure of one transformer', 'A fault while another part is in maintenance', 'Failure of one cable', 'Failure of one busbar in the station'],
          answers: ['Failure of one transformer', 'Failure of one cable', 'Failure of one busbar in the station'],
          why: 'N-1 covers the failure of one component: a transformer, a cable or a busbar. Two faults at once, or a fault during maintenance, falls outside it.',
        },
      ],
      situation: {
        scene: 'You are at a congestion session of a regional grid operator. A representative of a business park says: “By your own figures both transformers run at 45%. You are at half your capacity and still say no.”',
        ask: 'How do you help the operator answer this without hiding behind jargon?',
        model: 'I would simply say that the second half is the reserve that keeps the lights on if one transformer fails. Then I would ask the grid planner whether that reserve can be offered non-firm: usable normally, curtailed during a fault or maintenance. And I would ask the companies who can live with that, and for how many hours a year.',
        rubric: [
          'Explains the reserve in one plain sentence',
          'Raises non-firm use of the N-1 reserve as an option',
          'Asks which customers accept curtailment, and how often',
        ],
      },
      sayIt: 'Explain to a business owner in 60 seconds why a half-empty substation can still be full.',
      terms: [
        { term: 'N-1', def: 'The grid keeps supplying when any single component fails.' },
        { term: 'Busbar', def: 'The thick conductor in a station that all incoming and outgoing circuits connect to.' },
        { term: 'Firm capacity', def: 'What a station can deliver with its largest component out of service.' },
        { term: 'Non-firm', def: 'Capacity the grid operator may curtail, for example when the reserve is needed.' },
        { term: 'Emergency lane', def: 'TenneT’s image for the N-1 reserve: capacity you may use until a fault or maintenance needs it back.' },
      ],
    },
    {
      id: 'eng.gridplanning.riskdesign',
      gist: 'Risk-based design weighs probability times energy not served times value per MWh against the annual cost of the measure.',
      title: 'Risk-based design: when to relax N-1',
      pre: [
        {
          q: 'A third transformer for a station costs €3 million. Without it there is a small chance that customers are limited for days after a winter fault. How do you decide on a risk basis?',
          options: ['Always build: N-1 is required everywhere in the grid', 'Never build: the chance is too small to count at all', 'Build once the transformer is over forty years old', 'Risk per year in euros against the yearly cost'],
          answer: 'Risk per year in euros against the yearly cost',
          why: 'Probability times consequence gives a risk per year; compare it with what the measure costs per year.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risk in euros per year',
          teach: [
            'Strict N-1 is deterministic: the design passes or not. Risk-based design asks what a shortfall costs. Monetised risk, from Reliability and asset strategy, is the probability of failure per year times the consequence in euros.\n\nFor a grid the consequence is mainly energy not served: the MWh customers don’t get, plus damage and repair costs. That lets you compare a rare, large interruption with a measure that costs money every year.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voll',
          title: 'What an unserved MWh is worth',
          teach: [
            'What is an unserved MWh worth? In 2022, after research by Ecorys and SEO, the ACM set the VOLL (value of lost load) at €68,887 per MWh: about €69 per kWh, averaged over households and businesses. That value is meant for the security of supply of the whole system.\n\nGrid operators often use their own value framework for grid decisions, for example an amount per customer minute. The difference between those values can flip the outcome, so always state which value you use.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sum',
          title: 'Risk against annual cost',
          teach: [
            'The sum: probability of it going wrong per year × energy not served when it does × value per MWh. Against it stands the equivalent annual cost of the measure: at 4% over 40 years about 5.05% of the price per year, as Reliability and asset strategy explains.\n\nIf the risk removed is larger than the yearly cost, the measure pays. If it is smaller, you are better off with non-firm contracts, switching, or a mobile transformer as an emergency measure.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Where the law says no',
          teach: [
            'Limits. Where the Energy Act requires N-1, at 110 kV and above including the HV/MV transformers, a grid operator cannot drop it on its own calculation: that needs an exemption from the ACM. The ACM granted such exemptions to TenneT for the north of the Netherlands (2020) and to Liander, for example.\n\nOn MV and LV there is more room for the operator’s own trade-offs. And some consequences you don’t trade for money: a hospital or a safety risk weighs in beyond the euros, as with ALARP.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Who signs for the risk?',
          teach: [
            'Experts argue whether risk-based design connects more customers sooner or quietly makes the grid more fragile. Supporters: strict N-1 keeps half idle everywhere. Opponents: the tail, a rare long outage, gets underestimated.\n\nPitfall: false precision with probabilities nobody measured. A sharp question: “Which risk in euros are we knowingly taking here, at what value per MWh, and who signs for it?”',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV station has two 40 MVA transformers and a peak above firm capacity, as in the N-1 lesson. A third transformer with bays and building costs €3 million and lasts 40 years. The equivalent annual cost at 4% is about €151,500 a year.\n\nWithout a third transformer: the chance that a transformer fails in winter is about 1% a year. Repair takes four weeks; even after switching through the MV grid, about 250 MWh can then not be delivered, so you expect 2.5 MWh a year. With the grid operator’s own value, €20 per kWh, that is €50,000 of risk a year. With the ACM’s VOLL, €68,887 per MWh, about €172,000 a year.',
            ask: 'What would you do now?',
            reveal: 'With the VOLL the risk is above the annual cost: building pays. At €20 per kWh it is below: then it doesn’t. So the value per MWh decides.\n\nPresent both outcomes, ask what hangs off the station (a hospital changes the picture), and look at middle routes: a mobile transformer on call or non-firm contracts for new customers. Also check whether the 1% chance is measured or guessed.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “With our own value per kWh that third transformer doesn’t pay, with the VOLL it does. That’s no longer a technical question, it’s a choice.”',
      recall: [
        {
          q: 'A planner wants to express the risk of a rare, long outage in euros per year. Which combination gives that?',
          options: ['The energy not served times the duration of the outage in hours', 'The repair cost divided by the number of customers affected', 'The chance per year times the energy not served times the value per MWh', 'The annual cost of the measure times its lifetime'],
          answer: 'The chance per year times the energy not served times the value per MWh',
          why: 'Risk in euros is the chance of failure per year times the consequence, and the consequence is mainly energy not served times what an MWh is worth.',
        },
        {
          q: 'A measure has annual costs of €100,000. When does it pay according to the risk reasoning?',
          options: ['When the risk it removes per year is larger than that €100,000', 'When the measure lasts more than 40 years', 'When the chance of the outage is below 1% a year', 'When the grid operator uses the ACM’s VOLL'],
          answer: 'When the risk it removes per year is larger than that €100,000',
          why: 'A measure pays if the risk it removes per year exceeds its equivalent annual cost; otherwise a cheaper route, such as non-firm contracts, is wiser.',
        },
        {
          q: 'At what value did the ACM set the VOLL, the value of undelivered electricity, in 2022?',
          options: ['About €69 per MWh', 'About €690 per MWh', 'About €69,000 per MWh', 'About €6.9 million per MWh'],
          answer: 'About €69,000 per MWh',
          why: '€68,887 per MWh, about €69 per kWh, after research by Ecorys and SEO.',
        },
        {
          q: 'Why can a regional grid operator not drop N-1 in an HV/MV station based only on its own risk calculation?',
          options: ['Because the law bars monetised risk from grid decisions', 'Because transformers never fail for longer than a day', 'Because TenneT designs all HV/MV stations itself', 'The law requires it there; deviating needs an exemption'],
          answer: 'The law requires it there; deviating needs an exemption',
          why: 'The Energy Act sets the single-contingency reserve there; the ACM can grant an exemption.',
        },
        {
          q: 'Put the steps of a risk-based weighing in order.',
          kind: 'order',
          items: [
            'Determine the chance of failure per year',
            'Estimate the energy not served if it goes wrong',
            'Put the value per MWh on it to get a risk per year',
            'Put that risk next to the annual cost of the measure',
          ],
          why: 'First the chance and the consequence, then the value per MWh, and only then the comparison with what the measure costs per year.',
        },
        {
          q: 'Which caveats belong to a decision to relax N-1 based on risk? Select all that apply.',
          kind: 'all',
          options: ['A legal requirement can be bought off if the result in euros is favourable', 'The value per MWh can reverse the outcome', 'A chance nobody has measured gives false precision', 'A rare, long outage does not count in the risk', 'A hospital on the station weighs in beyond the euros'],
          answers: ['The value per MWh can reverse the outcome', 'A chance nobody has measured gives false precision', 'A hospital on the station weighs in beyond the euros'],
          why: 'The outcome depends on the value per MWh and on chances that are often estimated, and some consequences do not fit in euros. You do not buy off a legal requirement: that takes an exemption.',
        },
      ],
      practice: [
        {
          q: 'The grid operator values energy not served at €20 per kWh; the ACM’s VOLL is €68,887 per MWh. What is the best way to present that in a decision?',
          kind: 'best',
          options: ['Use the highest value, because it is the safest', 'Show both outcomes and say which value you use', 'Use your own value, because it comes out cheaper', 'Take the average of both values'],
          answer: 'Show both outcomes and say which value you use',
          close: 'Use the highest value, because it is the safest',
          why: 'The difference between the values can reverse the outcome, so always say which value you use and show both outcomes.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about a station with an N-1 shortfall. Asset management wants a third transformer; grid planning wants non-firm contracts and to save money. They use different values for an unserved kWh and are stuck.',
        ask: 'How do you move the meeting forward?',
        model: 'I would propose first choosing one agreed value framework, or putting both outcomes side by side so it is visible that the value decides. Then I would ask what hangs off the station that doesn’t fit in euros, such as a hospital. And I would put the decision explicitly with someone who is allowed to accept the risk, with the middle option of a mobile transformer included.',
        rubric: [
          'Makes the value per kWh visible as the deciding assumption',
          'Asks about consequences that fall outside the euros',
          'Puts the decision with someone allowed to accept the risk',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds why a third transformer pays with one value and not with another.',
      terms: [
        { term: 'Monetised risk', def: 'Probability of failure per year times the consequence in euros: risk in euros per year.' },
        { term: 'Energy not served', def: 'The energy customers don’t get because of an interruption, in MWh.' },
        { term: 'VOLL', def: 'Value of lost load: the value of undelivered electricity; the ACM set it at €68,887 per MWh in 2022.' },
        { term: 'Equivalent annual cost', def: 'An option’s life-cycle cost spread into one yearly figure, so options with different lives compare.' },
        { term: 'Exemption', def: 'Permission from the ACM to deviate from a legal rule, such as N-1.' },
        { term: 'ALARP', def: 'As low as reasonably practicable: reduce a risk until the cost is grossly out of proportion to the gain.' },
      ],
    },
    {
      id: 'eng.gridplanning.plan',
      gist: 'Grid operators publish an investment plan every two years, looking at least ten years ahead; the ACM reviews it and reports under-investment to the minister.',
      title: 'The investment plan',
      pre: [
        {
          q: 'Under the Energy Act, who reviews the investment plans of the Dutch grid operators?',
          options: ['Netbeheer Nederland, the grid operators’ association', 'The Ministry of Climate and Green Growth', 'The ACM, as regulator', 'The provinces, each for its own area'],
          answer: 'The ACM, as regulator',
          why: 'The ACM reviews the plans every two years and reports under-investment to the minister.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'What the plan contains',
          teach: [
            'Every grid operator, regional and TenneT, makes an investment plan every two years. It looks at least ten years ahead, the planning horizon, and describes the scenarios, the bottlenecks, the measures, what they cost and what won’t be done in time.\n\nThe recent rounds are called IP2024 and IP2026; the draft plans for 2026 went to the ACM on 5 January 2026. Municipalities and provinces read the plan for their own spatial plans.',
          ],
          ask: ['r0'],
        },
        {
          id: 'review',
          title: 'The ACM review',
          teach: [
            'Under the Energy Act, in force since 1 January 2026, the ACM reviews the plans every two years: are they reasonable, transparent and traceable? If a plan falls short, the ACM can impose a binding course of conduct: required improvements for the next plan.\n\nIf a plan shows a grid operator cannot make all necessary investments in time, the ACM reports that under-investment to the minister (article 5.8 of the Energy Act).',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'april',
          title: 'The round of April 2026',
          teach: [
            'In April 2026 the ACM gave every grid operator the green light to adopt its IP2026. At the same time it reported under-investment for Coteq, Enexis, Liander, Stedin, TenneT and Westland Infra, and found the plans of Coteq, RENDO and Westland Infra not traceable enough: they get a binding course of conduct for 2028.\n\nThe ACM also saw that grid operators still take too little account of smarter use of the existing grid.',
          ],
          ask: ['r3'],
        },
        {
          id: 'money',
          title: 'Money and the planning cycle',
          teach: [
            'The money: grid operators invested over €8 billion in 2024 and expect to have to invest more than €200 billion together in the coming decades (see The electricity grid). Under the cost-based regulation of 2027–2031 they recover efficient costs, and the ACM reviews the plans more on substance.\n\nThe plan is the public face of an internal cycle: forecast, bottlenecks, solutions, prioritisation, work package. The next lessons walk through those steps.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfall',
          title: 'A plan that promises too much',
          teach: [
            'Pitfall: a plan that promises more than the organisation can build. Experts argue whether grid operators should plan on the heaviest scenario; in April 2026 the ACM asked the minister for sharper political choices, so that not every possible future has to be built for at once.\n\nA sharp question: “Which investments from the previous plan were not done in time, and why?”',
          ],
          example: {
            kind: 'worked',
            text: 'A region’s investment planning team counts 120 bottlenecks in the next ten years. The teams solve 9 a year on average, so 90 in ten years: 30 bottlenecks, a quarter, do not come in time. The investment plan must show that honestly, because a report of under-investment follows. A measure costs about €4 million on average, so the programme about €480 million.\n\nThe discussion then turns to three routes: solve more per year (standardise, more work planners), fewer bottlenecks (flexibility, smarter use) or a fair order (prioritisation).',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “There are 120 bottlenecks in the IP, but we manage nine a year. The plan now says so honestly.”',
      recall: [
        {
          q: 'What is in a grid operator’s investment plan? Select all that apply.',
          kind: 'all',
          options: ['The ACM’s annual report', 'The scenarios planned against', 'The bottlenecks in the coming years', 'The customers’ opinion of the plan', 'The measures and what they cost', 'What will not be done in time'],
          answers: ['The scenarios planned against', 'The bottlenecks in the coming years', 'The measures and what they cost', 'What will not be done in time'],
          why: 'The plan describes the scenarios, the bottlenecks, the measures, what they cost and what will not be done in time, at least ten years ahead. The ACM’s annual report and customers’ opinions do not belong in it.',
        },
        {
          q: 'How often does the ACM review the investment plans under the Energy Act?',
          options: ['Every year, with the tariffs', 'Every two years, per plan round', 'Every five years, per regulatory period', 'Only when a customer files a complaint'],
          answer: 'Every two years, per plan round',
          why: 'The plans come every two years; the ACM reviews every round.',
        },
        {
          q: 'An investment plan shows that the grid operator cannot make all necessary investments in time. What does the ACM do?',
          options: ['It reports the under-investment to the minister', 'It raises the operator’s tariffs straight away', 'It takes the grid area away from the operator for good', 'Nothing: that is outside the review'],
          answer: 'It reports the under-investment to the minister',
          why: 'Article 5.8 of the Energy Act; in April 2026 the ACM made such a report for six grid operators.',
        },
        {
          q: 'What did the ACM find in April 2026 that grid operators still take too little account of in their plans?',
          options: ['The replacement of old cables and transformers', 'Smarter use of the existing grid', 'The growth in the number of solar panels', 'The cost of permits and land'],
          answer: 'Smarter use of the existing grid',
          why: 'Such as alternative transport rights, time-dependent tariffs, batteries and energy hubs.',
        },
        {
          q: 'Put the steps of the internal planning cycle behind the investment plan in order.',
          kind: 'order',
          items: [
            'Forecast',
            'Bottlenecks',
            'Solutions',
            'Prioritising',
            'Work package',
          ],
          why: 'The plan is the public side of an internal cycle: first the forecast, then the bottlenecks and solutions, then prioritising and finally the work package.',
        },
        {
          q: 'An investment plan promises more than the organisation can build. Which question helps prevent that?',
          options: ['How many investments the plan contains', 'Which investments from the previous plan were not done in time, and why', 'Whether the plan is also public for municipalities', 'How many municipalities have read the plan'],
          answer: 'Which investments from the previous plan were not done in time, and why',
          why: 'A plan without a look back repeats the mistake. The question about what did not succeed shows what the organisation can really build.',
        },
      ],
      practice: [
        {
          q: 'Match each concept to what it means.',
          kind: 'match',
          pairs: [
            ['Planning horizon', 'How far ahead the plan looks: at least ten years'],
            ['Binding course of conduct', 'Mandatory improvements the ACM imposes for the next plan'],
            ['Under-investment', 'The grid operator cannot make all necessary investments in time'],
          ],
          why: 'The ACM reviews whether the plan is reasonable, transparent and traceable. If it is insufficient, a binding course of conduct follows; if the grid operator cannot do everything in time, the ACM reports under-investment to the minister.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The ACM has asked for the next investment plan to be more traceable: why is each project in it, and why in that year? The team has the reasoning spread over spreadsheets of different planners.',
        ask: 'Where do you start?',
        model: 'I would first pick one project and trace the chain back with a planner: which forecast, which scenario, which load flow, which solution and why this year. From that one example I would make a fixed format that answers the same questions for every bottleneck. Then I would look at which steps are manual now, so the format isn’t only filled in for the ACM but also helps the work itself.',
        rubric: [
          'Traces one project from forecast to year',
          'Turns that into a fixed format for all bottlenecks',
          'Makes sure the format helps the team’s own work, not only the review',
        ],
      },
      sayIt: 'Explain to a councillor in 60 seconds what is in an investment plan and why the ACM reviews it.',
      terms: [
        { term: 'Investment plan', def: 'The public plan in which a grid operator sets out its bottlenecks and planned expansions every two years; the ACM reviews it.' },
        { term: 'Planning horizon', def: 'How far ahead a plan looks; for an investment plan at least ten years.' },
        { term: 'Binding course of conduct', def: 'Required improvements the ACM imposes on a grid operator whose plan falls short.' },
        { term: 'Energy Act', def: 'The act that since 1 January 2026 sets the framework for grids and energy markets; replaced the Electricity Act of 1998 and the Gas Act.' },
        { term: 'Under-investment', def: 'A grid operator cannot make all necessary investments in time; the ACM reports it to the minister.' },
      ],
    },
    {
      id: 'eng.gridplanning.investment',
      gist: 'Grid operators plan against scenarios and build before demand is certain, because lead times are long; no-regret steps pay off in every scenario.',
      title: 'Investment planning',
      pre: [
        {
          q: 'Roughly how long does a new HV/MV substation take in the Netherlands, from first plan to energised (switched on for the first time)?',
          options: ['About 6 months', 'About 1 year', 'Often 5 to 10 years', 'About 2 years, with permit'],
          answer: 'Often 5 to 10 years',
          why: 'Finding a site and getting permits takes the most time; building is the shorter part.',
        },
      ],
      parts: [
        {
          id: 'scenarios',
          title: 'Planning against a scenario',
          teach: [
            'Grid operators plan against a scenario, never against a single forecast: a consistent picture of future demand and generation.\n\nNationally there are shared scenarios for 2030 to 2050: II3050, the grid operators’ joint outlook, worked out in Netbeheer Nederland’s scenarios (see the lesson on forecasts). Regionally the regional energy strategies (RES), municipal heat plans and the real queue count.',
          ],
          ask: ['r4'],
        },
        {
          id: 'bottlenecks',
          title: 'The bottleneck list',
          teach: [
            'The bottleneck list. Run load flows per scenario per year and you see where and when each asset goes over its limit. Each bottleneck gets a solution (an extra cable, a third transformer, a new station), a price and a date.\n\nThat way it becomes the investment plan the ACM reviews and municipalities can read. Ask: “Which bottlenecks have moved since the previous plan, and why?”',
          ],
          ask: ['r5'],
        },
        {
          id: 'queue',
          title: 'Priority in the queue',
          teach: [
            'Prioritising. More is needed than there are people and money, so bottlenecks are ranked by risk (overload, safety), waiting customers and how ready the solution is (more in the next lesson).\n\nFor the connection queue, the ACM lets grid operators give priority to projects with social value: first projects that relieve congestion, then safety (such as hospitals, emergency services and defence), then basic needs (such as housing and education). The revised framework keeps that order, and since 1 July 2026 there is one queue for small and large consumption.',
          ],
          ask: ['r3'],
        },
        {
          id: 'leadtime',
          title: 'Lead times and building ahead',
          teach: [
            'Lead times (rule of thumb): LV reinforcement and new MV/LV stations, months to a year; MV cables and stations, one to three years; a new HV/MV substation, 5 to 10 years, mostly site and permits.\n\nSo you have to build before demand is certain: anticipatory investment. The ACM accepts this when it follows from plausible scenarios. Experts argue about the balance: build too early and assets sit idle; wait for certainty and you are always late.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'noregret',
          title: 'No-regret steps',
          teach: [
            'A no-regret measure is a step that pays off in every scenario. Buying a site or starting permits early often is; building the whole station often isn’t.\n\nQuestions that land well in a planning meeting: “Which scenario is this based on?”, “What happens to the date if demand comes faster?” and “Which steps are no-regret?” Pitfall: a plan on one scenario that everyone forgot was only one.',
          ],
          example: {
            kind: 'worked',
            text: 'A region has one team of substation engineers free to start one new HV/MV substation this year. Station A goes over its limit in 2029 in every scenario, with 15 MW of requests waiting behind it. Station B only goes over in the high scenario, around 2030, but the operator already owns a site there. Separately, feeder C is over its limit today; the fix is 2 km of cable, 18 months, by the cable team.\n\nC uses a different team, so start it now. A: demand is certain, and with a 5 to 10-year lead time it is already late, so the substation team starts A, with non-firm contracts for the 15 MW in the meantime. B gets a no-regret step: start permits on the owned site, and decide on building once the scenarios are clearer.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “In the high scenario that station is full in 2030. If we wait until it’s certain, it won’t stand until 2036.”',
      recall: [
        {
          q: 'A new substation must be ready in 2033. How do you determine the year in which the work must start at the latest?',
          options: ['You wait until demand is certain and then start', 'You count forward from the current year with the average growth', 'You start in the year in which the ACM reviews the plan', 'You count back from 2033 with the lead time of the project'],
          answer: 'You count back from 2033 with the lead time of the project',
          why: 'A start date follows from the date something must be ready, minus the lead time. With 5 to 10 years for a substation, the start comes well before the date on which demand is certain.',
        },
        {
          q: 'Why do grid operators invest before demand is certain?',
          options: ['The lead time is longer than the time until demand arrives', 'The ACM sets a fixed yearly budget that must all get spent', 'Building in winter is cheaper', 'To use up the yearly budget'],
          answer: 'The lead time is longer than the time until demand arrives',
          why: 'If you only start when demand is certain, the grid arrives years late.',
        },
        {
          q: 'What is a no-regret measure in grid planning?',
          options: ['A measure no resident objects to', 'The cheapest option on the shortlist', 'A step that is useful in every scenario', 'A measure that needs no permit or consultation at all'],
          answer: 'A step that is useful in every scenario',
          why: 'Like buying a site early: it pays off whichever scenario comes true.',
        },
        {
          q: 'Under the ACM’s prioritisation rules, which kind of project goes first in the connection queue?',
          options: ['The oldest request in the queue, first come first served', 'The largest request in MW, because it matters most', 'Projects whose owners pay the most for it', 'Projects that relieve congestion'],
          answer: 'Projects that relieve congestion',
          why: 'They free room for others, so they come before safety and basic needs; without priority the oldest request goes first.',
        },
        {
          q: 'What does a region take into account in its scenario? Select all that apply.',
          kind: 'all',
          options: ['The number of stations contractors can build per year', 'The regional energy strategies (RES)', 'The heat plans of municipalities', 'The number of new technicians per year', 'The real queue of requests'],
          answers: ['The regional energy strategies (RES)', 'The heat plans of municipalities', 'The real queue of requests'],
          why: 'Nationally the shared scenarios apply; regionally the RES, the heat plans of municipalities and the real queue count.',
        },
        {
          q: 'Put the steps from scenario to investment plan in order.',
          kind: 'order',
          items: [
            'Run load flows per scenario per year',
            'See where and when each asset goes over its limit',
            'Give each bottleneck a solution, a price and a date',
            'Bring everything together in the investment plan the ACM reviews',
          ],
          why: 'First the load flows per scenario, then the bottlenecks, then solution with price and date, and finally the plan.',
        },
      ],
      practice: [
        {
          q: 'In the example, station B only goes over its limit in the high scenario, but the grid operator already owns a site there. What is the best step for B?',
          kind: 'best',
          options: ['Build the whole station now, because the high scenario may come', 'Start permits on the owned site and decide on building later', 'Take B out of the plan, because it is not needed in the low scenario', 'Wait until demand is certain and then look for a site'],
          answer: 'Start permits on the owned site and decide on building later',
          close: 'Build the whole station now, because the high scenario may come',
          why: 'Starting permits early on an owned site is a no-regret step: it helps in every scenario. Building the whole station does not.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator helping the investment planning team. Every quarter the team spends weeks recalculating all scenarios for all stations, and the final ranking barely changes.',
        ask: 'What do you ask before proposing a lighter process?',
        model: 'I would ask which stations really moved in the ranking over the last four quarters, and why. If it’s always the same ten near their limits, I would propose recalculating everything once a year and each quarter updating only stations near their limit or with large new requests. And I would check with the users of the ranking whether a lighter cycle still gives them what they need.',
        rubric: [
          'Asks for evidence of how often the ranking really changes',
          'Proposes focusing effort on stations near their limits',
          'Checks what the users of the ranking need',
        ],
      },
      sayIt: 'Explain to a municipal official in 60 seconds why the grid operator builds before demand is certain.',
      terms: [
        { term: 'Scenario', def: 'A consistent picture of future demand and generation that planners calculate against.' },
        { term: 'II3050', def: 'The Integrated Infrastructure Outlook 2030–2050: the grid operators’ scenarios for the energy system.' },
        { term: 'Bottleneck', def: 'A place and year where an asset goes over its limit in a scenario.' },
        { term: 'Anticipatory investment', def: 'Building grid capacity before demand is certain, because lead times are long.' },
        { term: 'No-regret measure', def: 'A step that pays off in every scenario.' },
      ],
    },
    {
      id: 'eng.gridplanning.prioritise',
      gist: 'Rank bottlenecks on a few criteria, use NPV per measure, and also ask what a project yields per scarce unit, such as MW per team-year.',
      title: 'Prioritising: risk, NPV and scarce people',
      pre: [
        {
          q: 'A region can tackle only part of its bottlenecks this year. What is usually the scarcest resource to rank on?',
          options: ['People, such as substation engineers and cable crews', 'Money: the budget is always spent before the year ends', 'Land: there is simply no room left anywhere for stations', 'Copper, because of the high price on the world market'],
          answer: 'People, such as substation engineers and cable crews',
          why: 'Budgets have grown fast; the number of people who can design and build has not.',
        },
      ],
      parts: [
        {
          id: 'criteria',
          title: 'A handful of criteria',
          teach: [
            'Grid operators rank bottlenecks on a handful of criteria (weighted differently per operator): legal duty and safety, the monetised risk of the existing grid (see Reliability and asset strategy), waiting customers in MW, and how ready the solution is: land, permit, design.\n\nNote: the ACM’s prioritisation framework sets the order of customers in the queue, not which project is built first. In practice planners do look at which projects unlock socially important requests.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'npv',
          title: 'The business case and NPV',
          teach: [
            'Each measure needs a business case. The NPV (net present value) counts all future cash flows, discounted to today, minus the investment; discounting uses the discount rate. Cost engineering explains this step by step; grid operators often take the return the ACM allows on their capital.\n\nBenefits are risk removed, losses avoided and customers connected. For large projects there is sometimes a social cost-benefit analysis (SCBA), which also counts benefits to society.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundling',
          teach: [
            'Bundling often saves more than clever ranking: combining reinforcement with the replacement of old cables (see the replacement wave in Transformers and cables) and with the municipality’s street works. Dig once, switch once.\n\nThat can mean a project goes a bit earlier or later than the ranking says, because bundling tips the balance.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scarcity',
          title: 'Scarcity as the denominator',
          teach: [
            'Many grid operators use a multi-criteria analysis: each project gets scores on the criteria, with weights, and the sum gives the rank. Useful for discussion, but the weights are choices.\n\nBecause people are scarcer than money, a second number helps: what does a project deliver per unit of scarcity, for example MW unlocked per team-year of substation engineers? That pulls forward projects that need little scarce work.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in prioritising',
          teach: [
            'Pitfalls: everything is “urgent”; weights nobody can explain; a ranking that is overturned every quarter. Experts argue whether social value fits in euros, and how open to be with customers who have to wait.\n\nA sharp question: “Which scarcity are we ranking on: money, people or material? And what does the ranking say if we use that scarcity as the denominator?”',
          ],
          example: {
            kind: 'faded',
            text: 'A region has 3 team-years of substation engineering this year. Three candidates:\nP: €6 million, unlocks 20 MW from the queue, needs 3 team-years (about 6.7 MW per team-year).\nQ: €2 million, unlocks 6 MW, needs 1 team-year (6 MW per team-year).\nR: €4 million, lowers the risk of an old station by €250,000 a year for 40 years; needs 1.5 team-years. At a discount rate of 4% the NPV of R is about €0.95 million positive: R pays on its own.',
            ask: 'What would you do now?',
            reveal: 'With 3 team-years you can do P alone (20 MW), or Q plus R (6 MW plus the risk). On waiting customers P wins. But first ask whether R’s risk is a safety risk: then R goes first. Otherwise P now, R next year, and see whether a contractor or a standard design can carry Q without substation engineers.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Money we have. It’s about what we get most out of three team-years of substation engineering.”',
      recall: [
        {
          q: 'Why does a grid operator discount the future yields of a measure back to today with the discount rate?',
          options: ['Because money that arrives later is worth less today', 'Because the ACM does not allow the yields of later years', 'Because yields of later years often come out lower', 'Because costs and benefits must fall in the same year'],
          answer: 'Because money that arrives later is worth less today',
          why: 'The NPV counts all future cash flows discounted to today, minus the investment. That makes options with a different duration comparable.',
        },
        {
          q: 'Two projects unlock about the same MW from the queue, but one needs three times as many substation engineers. Which measure best helps the planner choose?',
          kind: 'best',
          options: ['The total cost of the project in euros', 'MW unlocked per team-year of substation engineering', 'The age of the station the project is attached to', 'The number of customers in the queue that the project helps'],
          answer: 'MW unlocked per team-year of substation engineering',
          close: 'The total cost of the project in euros',
          why: 'When people are scarcer than money, MW per team-year shows what a project yields per unit of scarcity. The cost in euros then says less.',
        },
        {
          q: 'What does the ACM’s prioritisation framework actually decide?',
          options: ['Which projects in the investment plan are built first', 'The order of customers in the queue', 'The level of grid tariffs per customer group', 'Which grid operator gets a new area'],
          answer: 'The order of customers in the queue',
          why: 'It is about who gets free capacity first, not about the order of building.',
        },
        {
          q: 'Why do grid operators increasingly rank on people rather than money?',
          options: ['People are now scarcer than budget', 'The ACM forbids ranking projects on money', 'People are the largest cost item', 'Money only counts after building'],
          answer: 'People are now scarcer than budget',
          why: 'Budgets grew fast; the number of designers, work planners and fitters did not.',
        },
        {
          q: 'A cable reinforcement is at rank 9, replacing old cables in the same street at rank 14. What is the best consideration?',
          kind: 'best',
          options: ['Follow the ranking strictly, because the order is already justified', 'Do the reinforcement and let the replacement wait', 'Combine both and do the reinforcement a bit later if that means digging and switching once', 'Combine both, even if the reinforcement then comes years later'],
          answer: 'Combine both and do the reinforcement a bit later if that means digging and switching once',
          close: 'Follow the ranking strictly, because the order is already justified',
          why: 'Bundling often saves more than clever ranking. A project may go a bit earlier or later than the ranking says if bundling is decisive, but not by years.',
        },
        {
          q: 'A planner prioritises bottlenecks in a region. Which pitfalls belong to that? Select all that apply.',
          kind: 'all',
          options: ['A small set of criteria with weights someone can explain', 'Most projects are labelled urgent', 'Weights nobody can explain', 'A fixed moment per quarter to change the list', 'A ranking that is overturned quarter after quarter'],
          answers: ['Most projects are labelled urgent', 'Weights nobody can explain', 'A ranking that is overturned quarter after quarter'],
          why: 'Pitfalls are that everything is urgent, that weights nobody can explain and that the ranking is constantly overturned. A small set of criteria and a fixed moment to change the list help instead.',
        },
      ],
      practice: [
        {
          q: 'The example shows that P unlocks 20 MW with all three team-years and that Q plus R together give 6 MW and a risk reduction. What is the best next question before you choose?',
          kind: 'best',
          options: ['Which of the three projects is the cheapest', 'Whether a contractor can prepare Q without substation engineers', 'Whether R’s risk is a safety risk', 'How many customers in the queue are behind Q'],
          answer: 'Whether R’s risk is a safety risk',
          close: 'Whether a contractor can prepare Q without substation engineers',
          why: 'If R’s risk is a safety risk, R goes first whatever the ranking says. That Q might be done without substation engineers comes afterwards.',
        },
        {
          q: 'Match each criterion to the question it asks.',
          kind: 'match',
          pairs: [
            ['Legal duty and safety', 'Does this project have to happen for the law or for safety?'],
            ['Risk in euros', 'What does a failure of the existing grid cost per year?'],
            ['Waiting customers', 'How many MW from the queue does it free up?'],
            ['Ready to execute', 'Are land, permit and design in place?'],
          ],
          why: 'Grid operators rank bottlenecks on a handful of criteria, weighted differently per operator.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The bottleneck ranking comes from a multi-criteria analysis with twelve criteria. Every month regional managers ask to move a project up, and nobody can explain why one project sits above another.',
        ask: 'What do you propose?',
        model: 'I would bring the twelve criteria back to the few that really decide the rank: see which criteria change the order when you leave them out. Then I would add one number per project per scarce resource, such as MW per team-year. And I would agree a fixed moment each quarter to change the list, with a short reason per change, so the monthly pushing stops.',
        rubric: [
          'Reduces the criteria to what really decides the order',
          'Adds a measure per scarce resource',
          'Agrees a fixed moment and reasoning for changes',
        ],
      },
      sayIt: 'Explain to a regional manager in 60 seconds why the project with the most MW doesn’t always go first.',
      terms: [
        { term: 'NPV', def: 'Net present value: all future cash flows discounted to today, minus the investment.' },
        { term: 'Discount rate', def: 'The yearly rate used to bring future cash back to today; usually the company’s required rate of return.' },
        { term: 'SCBA', def: 'Social cost-benefit analysis: a business case that also counts costs and benefits to society.' },
        { term: 'Bundling', def: 'Combining several jobs in one street or outage, so you dig and switch once.' },
        { term: 'Multi-criteria analysis', def: 'Scoring projects on several weighted criteria; the weighted sum gives the rank.' },
      ],
    },
    {
      id: 'eng.gridplanning.execution',
      gist: 'A plan moves as fast as the narrowest step in the chain; improvement usually helps most in the waiting and rework, not in the field.',
      title: 'From plan to built grid',
      pre: [
        {
          q: 'When grid operators can’t build fast enough, what is usually the tightest constraint?',
          options: ['Skilled people across the chain', 'Money for investment', 'Customer demand for connections', 'The price of copper and aluminium'],
          answer: 'Skilled people across the chain',
          why: 'Budgets have grown fast; the number of people who can design, prepare and build has not.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'The narrowest step in the chain',
          teach: [
            'A plan moves as fast as the narrowest step of the chain: design, work preparation, permits, materials, switching, crews, commissioning. Work preparation turns a design into a complete, buildable job: drawings, materials, permits, switching plan. The chain of a single connection is in Grid operations and assets.\n\nDutch grid operators have been short of field technicians and work planners for years. Doubling the budget does nothing if the work planners can only prepare so many jobs a week.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'standard',
          title: 'Standardising',
          teach: [
            'Standardisation is one design for many jobs: a standard MV station, a standard substation layout, a standard materials kit. It saves design time, allows bulk purchasing, lets materials move to another job when one stalls, and makes crews faster because they know the work.\n\nEvery non-standard design costs preparation hours and rework: redoing part of a job because something was wrong or changed. Grid operators increasingly share standards.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contractors',
          title: 'Contractors and framework agreements',
          teach: [
            'Much field work is done by a contractor, an outside company, on a long-running framework agreement: one contract for a flow of jobs at fixed rates. Switching and grid operation usually stay in-house.\n\nContractors need a steady, predictable flow: work packages released on time, complete, with permits sorted. Release erratically and crews stand idle, then overtime, then claims. Experts argue whether contractors should prepare standard jobs themselves.',
          ],
          ask: ['r2'],
        },
        {
          id: 'permits',
          title: 'Permits and space',
          teach: [
            'Permits and space. Finding a spot for an MV station in a neighbourhood, or a site for a substation, can take longer than building.\n\nMunicipalities decide on space, so early agreements, such as reserving station sites in new housing areas, save years. Cable work needs a KLIC notification (asking where other cables and pipes lie) and local digging permits.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rework',
          title: 'Where improvement work helps',
          teach: [
            'Where improvement work helps most (rule of thumb): not in the field, which is often under 10% of the lead time, but in the waiting and rework around it.\n\nAim for first time right: a job prepared so it can be built without rework or a second visit. Release only ready work, bundle jobs by area and outage, level the flow to contractors. Measure the share of jobs released ready, weekly plan reliability and the lead time per step.',
          ],
          example: {
            kind: 'faded',
            text: 'A region plans 1,200 MV/LV station jobs next year. Contractors say they can build 1,300.\n\nThe region has 10 work planners. Without rework they prepare 880 jobs a year together. But 30% of prepared jobs come back for rework (design changes, wrong grid data), costing half the original preparation time each time. Net, preparation therefore comes to about 765 jobs.',
            ask: 'What would you do now?',
            reveal: 'Preparation is the bottleneck, not the contractors. The 1,200 won’t happen; say so now and agree which jobs go first.\n\nThen attack the bottleneck: find the biggest causes of rework (halving it to 15% brings it to about 820 jobs), use standard designs so a job needs less preparation, and consider letting the contractor prepare standard jobs.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What engineers say: “The contractors are desperate for work, but we can’t get the packages ready fast enough.”',
      recall: [
        {
          q: 'What determines how many jobs a team of work planners gets ready per year for the crews in the field?',
          options: ['The number of crews in the field and their hourly rates', 'The budget the grid operator has set for next year', 'People, jobs per week and working weeks, with rework taking capacity away', 'The number of requests in the grid operator’s queue'],
          answer: 'People, jobs per week and working weeks, with rework taking capacity away',
          why: 'Preparation is a capacity: people times jobs per week times working weeks. Rework costs preparation time again and lowers what comes out net.',
        },
        {
          q: 'Why do standard designs speed up grid expansion?',
          options: ['The ACM requires them under the Energy Act', 'Less design, bulk buying, faster crews', 'They make a digging permit unnecessary', 'They make cable cheaper per metre at the factory'],
          answer: 'Less design, bulk buying, faster crews',
          why: 'Standardisation saves time in almost every step of the chain, and materials can move between jobs.',
        },
        {
          q: 'What do contractors on a framework agreement most need from the grid operator?',
          options: ['Higher hourly rates', 'Fewer inspections on site', 'A steady flow of build-ready packages', 'Their own authority to switch the grid'],
          answer: 'A steady flow of build-ready packages',
          why: 'Erratic or incomplete release leaves crews idle and leads to overtime and claims.',
        },
        {
          q: 'Where does improvement work in grid construction usually pay off most?',
          options: ['Making field crews work faster', 'Buying more vans and tools for the crews', 'Longer working days in summer', 'Waiting and rework around the field work'],
          answer: 'Waiting and rework around the field work',
          why: 'Field work is a small part of the lead time; waiting and rework are the large part.',
        },
        {
          q: 'Why can early agreements with municipalities, such as reserving spots for stations in new estates, speed up building the grid by years?',
          options: ['Because finding a site and getting permits often takes longer than building', 'Because municipalities pay for building the station themselves', 'Because the KLIC notification is then no longer needed', 'Because standard designs then no longer have to be applied'],
          answer: 'Because finding a site and getting permits often takes longer than building',
          why: 'Finding a site for an MV station or substation can take longer than building, and municipalities decide about space. That is why early agreements save years.',
        },
        {
          q: 'Which steps belong in the chain from design to a built grid? Select all that apply.',
          kind: 'all',
          options: ['Signing a new framework agreement per job', 'Work preparation', 'Permits', 'Setting the contractors’ rates', 'Commissioning'],
          answers: ['Work preparation', 'Permits', 'Commissioning'],
          why: 'The chain runs from design and work preparation via permits, material, switching and crews to commissioning. A framework agreement per job and the contractors’ rates do not belong in it.',
        },
      ],
      practice: [
        {
          q: 'In the example, preparation is the narrowest step and 30% of jobs come back for rework. What is the best first action?',
          kind: 'best',
          options: ['Hire extra contractors to reach the 1,300 jobs', 'Find and tackle the biggest causes of rework', 'Have the work planners work faster with less checking', 'Release the 1,200 jobs and see what happens'],
          answer: 'Find and tackle the biggest causes of rework',
          close: 'Hire extra contractors to reach the 1,300 jobs',
          why: 'Extra crews don’t help if preparation is the bottleneck. Reducing rework yields capacity without new people.',
        },
        {
          q: 'Match each concept to what it is.',
          kind: 'match',
          pairs: [
            ['Work preparation', 'Turning a design into a complete, buildable job'],
            ['Standardising', 'Using one design or package for many jobs'],
            ['Rework', 'Redoing part of a job because something was wrong or changed'],
            ['First time right', 'A job prepared so that it can be built without rework or a second visit'],
          ],
          why: 'A job prepared first time right costs no rework; standardising and good work preparation make that possible.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The board wants to build 30% more MV/LV stations next year and has asked contractors for extra crews. You are asked to support the programme.',
        ask: 'What do you ask before the extra crews are contracted?',
        model: 'I would ask where the narrowest step in the chain is: how many jobs a week do preparation, permits and switching really deliver build-ready? If they already deliver less than the crews can build, extra crews will stand idle. Then I would ask how much rework comes back from the field and from design changes, because reducing that is often the fastest gain.',
        rubric: [
          'Asks about the capacity of every step, not just the crews',
          'Names the risk of idle crews when preparation is the bottleneck',
          'Asks about rework as a source of capacity',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds why more crews don’t mean more grid built.',
      terms: [
        { term: 'Work preparation', def: 'Turning a design into a complete, buildable job: drawings, materials, permits, switching plan.' },
        { term: 'Standardisation', def: 'Using one design or kit for many jobs, so each job needs less design and preparation.' },
        { term: 'Rework', def: 'Redoing part of a job because something was wrong or changed.' },
        { term: 'Contractor', def: 'An outside company that builds for the grid operator.' },
        { term: 'Framework agreement', def: 'A long-term contract with a contractor for a stream of jobs at agreed terms.' },
        { term: 'First time right', def: 'A job prepared so it can be built without rework or a second visit.' },
      ],
    },
    {
      id: 'eng.gridplanning.alternatives',
      gist: 'Using the grid smarter, such as clipping, cable pooling and alternative transport rights, frees room without building, but often only buys time.',
      title: 'Using the grid smarter instead of building',
      pre: [
        {
          q: 'A rural feeder can take 12 MW of feed-in and already has 4 MW on it. Requests come in for a 10 MWp solar farm and a 6 MW wind farm. Can that work without a new cable?',
          options: ['No: 4 + 10 + 6 is more than 12', 'Only if TenneT takes over the feeder and builds a new station', 'Yes: solar farms never feed in', 'Perhaps, with clipping and one shared connection'],
          answer: 'Perhaps, with clipping and one shared connection',
          why: 'Sun and wind rarely peak together, and a solar farm rarely reaches its peak power.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Can it be done without building?',
          teach: [
            'Every bottleneck comes with the question: can it be done without building, or later? The national grid congestion action programme (LAN) calls this making better use, and in April 2026 the ACM wrote that grid operators still take too little account of smarter use of the existing grid in their investment plans.\n\nThis topic looks at the options from the planner’s side: how many MW do they deliver, in which hours, and how certain? What a customer can do alone is in The electricity grid.',
          ],
          ask: ['r4'],
        },
        {
          id: 'clipping',
          title: 'Clipping and cable pooling',
          teach: [
            'Clipping: connecting a solar farm at about 70% of its peak power, common since Netbeheer Nederland proposed it in 2019. Panels rarely reach their peak, so the loss is small, a few percent of the yearly yield.\n\nCable pooling: a solar and a wind farm share one connection. Sun delivers mostly midday and in summer, wind more often in winter and at night, so the shared connection can be much smaller than the sum.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rights',
          title: 'Alternative transport rights',
          teach: [
            'Alternative transport rights: transport that is not always guaranteed. A time-block right gives capacity only in fixed blocks, on regional grids; a time-duration right in at least 85% of the hours, on TenneT’s high-voltage grid. Both are in the code since 1 April 2025. Non-firm, from the N-1 lesson, gives transport only when there is room.\n\nFor congestion management the capacity steering contract (CSC) has been the main contract since May 2026: the customer lowers or raises its use on call or in fixed blocks, for a fee.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'groups',
          title: 'One contract together',
          teach: [
            'Customers can also join forces. With a group transport agreement companies sign one contract and share the capacity; from 1 January 2027 grid operators must offer it. Energy hubs pool demand, generation and storage on one site.\n\nFor the planner what counts is the difference between the sum of the individual peaks and the combined peak: that is the room it frees.',
          ],
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'What these options cannot do',
          teach: [
            'The limits: these options often buy time; they rarely replace reinforcement. Every contract must be measured, steered and enforced, and that loads the control room. Experts argue about who carries the risk if a customer doesn’t deliver.\n\nA sharp question for every proposal: “What does this deliver in MW, in which hours, and how certain is it?”',
          ],
          example: {
            kind: 'worked',
            text: 'A rural feeder can carry 12 MW of feed-in; 4 MW is already on it. Requests: a 10 MWp solar farm and a 6 MW wind farm. Connected separately and firm that would be 20 MW, far too much.\n\nStep 1, clipping: the solar farm goes to 70%, so 7 MW. Step 2, cable pooling: solar (7 MW) and wind (6 MW) share one 8 MW connection. Only when both deliver near full output at once must at most 5 MW be curtailed, and that is rare. The total on the feeder is then 4 MW plus 8 MW, 12 MW: it fits. The farms lose a few percent of yield, but are connected years earlier.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Separately it doesn’t fit. Clip the solar and put it on one cable with the wind, and it does.”',
      recall: [
        {
          q: 'Three companies on a site peak separately at different moments. Where does the room that a group contract frees come from?',
          options: ['From the difference between the sum of the separate peaks and the combined peak', 'From a higher voltage on the shared connection', 'From the fact that the companies together use less than separately', 'From a lower tariff the grid operator charges for groups'],
          answer: 'From the difference between the sum of the separate peaks and the combined peak',
          why: 'A group contract divides the capacity among them: the combined peak is lower than the sum of the separate peaks, and that difference is the room.',
        },
        {
          q: 'Match each transport right or contract to what it provides.',
          kind: 'match',
          pairs: [
            ['Time-block transport right', 'Capacity only in fixed blocks, on regional grids'],
            ['Time-duration transport right', 'Transport in at least 85% of the hours, on TenneT’s grid'],
            ['Non-firm', 'Transport only if there is room'],
            ['Capacity steering contract', 'The customer limits or raises use on call or in blocks, for a fee'],
          ],
          why: 'Alternative transport rights are transport that is not always guaranteed; they differ in when the capacity is there.',
        },
        {
          q: 'What is a time-duration transport right?',
          options: ['Transport only at night, between ten in the evening and six', 'Transport guaranteed in at least 85% of the hours', 'A connection that lapses after ten years unless it is used', 'Transport that only applies in the summer half-year'],
          answer: 'Transport guaranteed in at least 85% of the hours',
          why: 'In the remaining hours the grid operator may limit it, announced a day ahead.',
        },
        {
          q: 'What does a planner most need to know about cable pooling?',
          options: ['Whether sun and wind reach their peak at once', 'Whether both farms have the same owner', 'Whether the wind farm is older than the solar farm', 'Whether the municipality has approved cable pooling'],
          answer: 'Whether sun and wind reach their peak at once',
          why: 'Only when together they exceed the shared connection is curtailment needed; that is rare.',
        },
        {
          q: 'A grid operator sees a bottleneck on a rural feeder. What is the best first question before planning a reinforcement?',
          kind: 'best',
          options: ['How long the reinforcement takes and what it costs', 'Which options make room without building, and how many MW they yield', 'Whether the customers on the feeder are willing to pay more', 'Whether the ACM wants to approve the reinforcement'],
          answer: 'Which options make room without building, and how many MW they yield',
          close: 'How long the reinforcement takes and what it costs',
          why: 'Every bottleneck calls for the question whether it can be done without building, or later. Knowing what reinforcing costs and takes is needed, but comes after that question.',
        },
        {
          q: 'Which limits belong to these options for using the grid smarter? Select all that apply.',
          kind: 'all',
          options: ['They make investment plans unnecessary', 'They often buy time and rarely replace reinforcement', 'Contracts have to be measured, steered and enforced', 'They apply to solar farms, not to businesses', 'It is not yet clear who bears the risk if a customer does not deliver'],
          answers: ['They often buy time and rarely replace reinforcement', 'Contracts have to be measured, steered and enforced', 'It is not yet clear who bears the risk if a customer does not deliver'],
          why: 'Using the grid smarter often buys time, loads the control room and leaves open who bears the risk if a customer does not deliver. It does not make a plan unnecessary.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of the example in order.',
          kind: 'order',
          items: [
            'Connected separately and firm: 20 MW against the 12 MW the feeder can carry',
            'Clip the solar farm to 70%',
            'Let solar and wind share one 8 MW connection',
            'Check the total of 12 MW on the feeder',
          ],
          why: 'First it turns out separate connection doesn’t fit, then we clip the solar farm, then solar and wind share one connection, and finally you check the total on the feeder.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting on the investment plan. Someone says: “The ACM wants us to include smarter use, but we don’t know what it delivers, so we leave it out.”',
        ask: 'How do you help the team include it anyway?',
        model: 'I would ask for a simple estimate per bottleneck: which options fit here, clipping, cable pooling, a group contract or a CSC, and how many MW do they deliver in which hours? Include them as a range, with the assumption written down, instead of as zero. And I would agree that the team looks back after a year at how much was really delivered, so the estimate gets better.',
        rubric: [
          'Asks per bottleneck which options fit and what they deliver',
          'Includes uncertain options as a range instead of zero',
          'Agrees a look-back to improve the estimates',
        ],
      },
      sayIt: 'Explain to a solar farm developer in 60 seconds why clipping and a shared connection gain him years.',
      terms: [
        { term: 'Clipping', def: 'Connecting a solar farm at part of its peak power, usually 70%, with little loss of yield.' },
        { term: 'Cable pooling', def: 'Several generation installations, such as solar and wind, sharing one connection.' },
        { term: 'Alternative transport rights', def: 'Transport that is not always guaranteed, such as in fixed time blocks or in at least 85% of the hours.' },
        { term: 'Capacity steering contract', def: 'CSC: a contract in which a customer lowers or raises its use on call or in fixed blocks for a fee; since May 2026 the main contract for congestion management.' },
        { term: 'Group transport agreement', def: 'One transport contract for a group of customers, who share the contracted capacity among themselves.' },
      ],
    },
    {
      id: 'eng.gridplanning.flex',
      gist: 'A congested feeder is over its limit in only a few hours, so flexibility in those hours frees a lot of capacity for more customers.',
      film: 'eng.gridplanning.flex',
      title: 'Flexibility and congestion management',
      pre: [
        {
          q: 'An MV feeder is above its limit at peak. Roughly how many hours a year is a typical congested feeder actually over the limit?',
          options: ['Often a few hundred hours or less', 'Almost always, all year round', 'Every working day from nine to five', 'Exactly half a year, the whole winter'],
          answer: 'Often a few hundred hours or less',
          why: 'Peaks are short; a year has 8,760 hours. That is why flexibility is worth so much.',
        },
      ],
      parts: [
        {
          id: 'hours',
          title: 'Few hours above the limit',
          teach: [
            'Grid congestion means that at some moments more transport is requested than the grid can safely handle. There are few such moments: a congested feeder may be over its limit for only a few hundred of the 8,760 hours a year.\n\nFlexibility plays on that. If a few customers use or feed in less in those hours, more customers fit on the same grid. Limiting the top few percent of hours frees a much larger share of capacity.',
          ],
          film: true,
          ask: ['r2'],
        },
        {
          id: 'market',
          title: 'Congestion management and GOPACS',
          teach: [
            'Congestion management is steering offtake or feed-in at peak moments with contracts or paid flexibility. Before a grid operator says no, the System Code requires it to study whether that can create room. If so, it forecasts the peak a day ahead, calls the flexible customers and checks with metering data whether they delivered.\n\nThrough GOPACS, the grid operators’ joint platform, it mainly buys redispatch: one party inside the area down, one outside it up, so the national balance holds.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'curtail',
          title: 'Curtailment and the CSP',
          teach: [
            'Curtailment is limiting feed-in or offtake at moments when the grid is full. Clipping solar farms, from the previous lesson, is a fixed form of it.\n\nWind and solar farms can also be asked to curtail at certain moments, for a fee. For redispatch a congestion service provider (CSP) is required: a party that places customers’ bids on GOPACS, because the response has to come within hours.',
          ],
          ask: ['r0'],
        },
        {
          id: 'contracts',
          title: 'Contract types',
          teach: [
            'Contract types (names and terms change, check the current rules): a time-dependent contract, with capacity guaranteed only outside certain hours, such as the evening peak; and contracts in which a customer is paid to adjust use on request.\n\nThe latter was the capacity-limiting contract (CBC), which only allowed limiting. Since May 2026 the capacity steering contract (CSC) has largely replaced it; existing group contracts continue.',
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'The limits of flex',
          teach: [
            'The limits. Flex only works if the flexible party really responds; it needs forecasting and metering, and gets harder as peaks lengthen: heat pumps turn short peaks into long winter evenings. It buys time; it rarely replaces reinforcement (the lesson on the value of deferral works that out).\n\nExperts argue whether flex payments reward the right customers or just whoever happens to sit in a congestion area. Ask: “How many hours a year is this feeder over its limit, and is that growing?”',
          ],
          example: {
            kind: 'worked',
            text: 'A feeder can handle 6 MW. Its peak is 5.8 MW, on winter weekdays from 17:00 to 20:00; outside that window it never exceeds 4.2 MW. A cold store asks for 1.5 MW and can pre-cool in the afternoon and switch its compressors off for three hours.\n\nFirm, it doesn’t fit: together it comes to 7.3 MW, well above 6. With a time-dependent contract that excludes 17:00 to 20:00 it does: at peak the cold store adds nothing, and outside it the feeder reaches at most 5.7 MW. Then: check that the cold store really holds temperature for three hours, agree how you measure, and allow for a window that may stretch to 16:00 to 21:00 as heat pumps arrive.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “We can connect them tomorrow if they sign a time-dependent contract and stay off the grid between five and eight.”',
      recall: [
        {
          q: 'A 10 MWp solar farm (10 MW peak panel power) is connected at 70% of its peak power. What is its connection capacity, in MW?',
          number: 7,
          tolerance: 0.1,
          unit: 'MW',
          hint: 'Take the stated percentage of the peak power.',
          why: '70% of 10 MW is 7 MW; what you lose by clipping the peaks is small.',
        },
        {
          q: 'What is GOPACS mainly used for?',
          options: ['Publishing capacity maps of the grid', 'Billing connection costs to new customers', 'Buying redispatch against congestion', 'Planning the grid operators’ cable work'],
          answer: 'Buying redispatch against congestion',
          why: 'It links a bid inside the congestion area to a counter-bid outside it, so the bottleneck disappears without upsetting the balance.',
        },
        {
          q: 'Why can a little flexibility free a lot of capacity?',
          options: ['The limit is only hit in a few hours', 'Flexible customers pay a higher tariff', 'Flexibility lowers the voltage in the grid', 'TenneT then takes over the peak'],
          answer: 'The limit is only hit in a few hours',
          why: 'Trim those few hours and you can use the grid far better in all the others.',
        },
        {
          q: 'What is the biggest practical risk of flex contracts?',
          options: ['The ACM forbids them for businesses', 'The customer doesn’t really curtail when needed', 'They raise the voltage at the end of the feeder', 'They require a new substation'],
          answer: 'The customer doesn’t really curtail when needed',
          why: 'Flex is only real if it is delivered and measured; otherwise the cable gets overloaded anyway.',
        },
        {
          q: 'Match each contract to what it provides.',
          kind: 'match',
          pairs: [
            ['Time-dependent contract', 'Guaranteed capacity only outside certain hours, such as the evening peak'],
            ['Capacity-limiting contract (CBC)', 'The customer is paid to stay below a limit; it only knew limiting'],
            ['Capacity steering contract (CSC)', 'The customer limits or raises use on call; largely replaced it since May 2026'],
          ],
          why: 'Names and terms change, so check the current rules: the CSC has largely replaced the CBC since May 2026.',
        },
        {
          q: 'What belongs to redispatch via GOPACS? Select all that apply.',
          kind: 'all',
          options: ['The congestion area is cut off from the national grid', 'One party inside the congestion area regulates down', 'One party outside the congestion area regulates up', 'The national balance stays in order'],
          answers: ['One party inside the congestion area regulates down', 'One party outside the congestion area regulates up', 'The national balance stays in order'],
          why: 'Redispatch couples a bid inside the area with a counter-bid outside it, so the bottleneck disappears and the national balance holds.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of congestion management for a forecast peak in order.',
          kind: 'order',
          items: [
            'The grid operator forecasts the peak a day ahead',
            'It calls on the flexible customers',
            'The customers limit their use or feed-in',
            'It checks with measurement data whether they delivered',
          ],
          why: 'First forecast, then call, then curtail, and finally check with measurement data whether the customers really delivered.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to speed up congestion studies. A study takes 9 months on average. The planners say the calculations take 3 weeks; the rest is gathering data from customers on how flexible they are.',
        ask: 'What do you ask to find out where the 9 months go?',
        model: 'I would ask to walk through one recent study step by step: when was each customer asked, when did the answer come, and how often was a second round needed? If waiting on customers is most of it, I would test a standard flex questionnaire up front with a fixed deadline, and a standard contract offer if they don’t respond.',
        rubric: [
          'Walks through one real study step by step instead of averages',
          'Separates calculation time from waiting on customers',
          'Proposes a concrete change, such as a standard questionnaire or deadline',
        ],
      },
      sayIt: 'Explain to a business owner in 60 seconds how a time-dependent contract can get them connected years earlier.',
      terms: [
        { term: 'Congestion management', def: 'Steering offtake or feed-in at peak moments with contracts or paid flexibility, so more customers fit on a full grid.' },
        { term: 'GOPACS', def: 'The joint platform of the Dutch grid operators for buying flexibility against congestion, mainly as redispatch.' },
        { term: 'Redispatch', def: 'Moving production or demand from inside a congested area to outside it.' },
        { term: 'Curtailment', def: 'Limiting a customer’s feed-in or offtake at moments when the grid is full.' },
        { term: 'Time-dependent contract', def: 'Capacity guaranteed only outside certain hours or for part of the year.' },
        { term: 'Capacity-limiting contract', def: 'CBC: a customer is paid to stay below an agreed limit when the grid operator asks; since May 2026 largely replaced by the CSC.' },
      ],
    },
    {
      id: 'eng.gridplanning.storage',
      gist: 'A battery shifts energy in time: MW is power, MWh is energy, and it helps mostly when it is steered at the local bottleneck.',
      film: 'eng.gridplanning.flex',
      title: 'Batteries on the grid',
      pre: [
        {
          q: 'A large battery is built in a congestion area. Does it always help against the congestion?',
          options: ['Yes, batteries always help against congestion in the area', 'Only if it is larger than 10 MW and placed at the substation', 'No, batteries can never help', 'No: on market prices it sometimes charges at the peak'],
          answer: 'No: on market prices it sometimes charges at the peak',
          why: 'National prices and local congestion are different signals; they don’t always line up.',
        },
      ],
      parts: [
        {
          id: 'units',
          title: 'MW is power, MWh is energy',
          teach: [
            'A battery shifts energy in time: charge now, discharge later. It has two numbers. MW is its power: how fast it can charge or discharge. MWh is its energy: how much it holds. A 10 MW / 20 MWh battery delivers 10 MW for 2 hours.\n\nMost grid batteries last 1 to 4 hours at full power. To cover a 4-hour evening peak you need enough MWh, not just MW.',
          ],
          film: true,
          ask: ['r0', 'r1'],
        },
        {
          id: 'helps',
          title: 'Where a battery helps',
          teach: [
            'Where it helps: placed behind the bottleneck and steered on the local problem. In an area full of solar it charges at midday and empties in the evening.\n\nPeak shaving is cutting the highest peaks of a connection. A battery behind the meter, on the customer’s side, can cut a factory’s offtake peak so the company manages with a smaller connection. At a busy LV station a small battery can delay a transformer swap by a few years.',
          ],
          ask: ['r4'],
        },
        {
          id: 'worse',
          title: 'Where it gets worse',
          teach: [
            'Where it makes things worse. A battery trading on the day-ahead market, where today the price for each hour or quarter-hour of tomorrow is set, responds to national prices, not to your feeder. Prices drop when the whole country has lots of wind, and that can be exactly your local evening peak, so it charges at the worst moment.\n\nA battery also needs both offtake and feed-in capacity, and many batteries reacting to the same price create new peaks together.',
          ],
          ask: ['r2'],
        },
        {
          id: 'contracts',
          title: 'Contracts for batteries',
          teach: [
            'How operators handle it. Batteries are often offered non-firm or time-bound contracts. A time-duration transport right guarantees transport in at least 85% of the hours of a year; it grew out of TenneT’s ATR85 proposal, and the ACM made it a standard product on TenneT’s grid, in the code since April 2025. In the other 15%, up to about 1,300 hours, the grid operator may limit it, announced at least a day ahead.\n\nSharing a connection with a solar farm works well: the battery fills the gap the farm leaves.',
          ],
          ask: ['r3'],
        },
        {
          id: 'control',
          title: 'Who steers the battery?',
          teach: [
            'Experts argue about who should steer batteries. The EU Electricity Directive (2019/944) forbids grid operators from owning or operating batteries themselves, with a few narrow exceptions, so they steer through contracts and prices.\n\nPitfall: a contract that limits the battery in the wrong hours, because the local peak has shifted. The question that sharpens it: “Who decides what the battery does in the peak hour: the grid or the market?”',
          ],
          example: {
            kind: 'faded',
            text: 'A village LV station has a 400 kVA transformer. On winter weekdays the peak is 460 kVA, from 17:00 to 20:00: 60 kW too much for 3 hours, so 180 kWh.\n\nA local energy cooperative proposes a 150 kW / 300 kWh community battery and wants to earn money trading on the day-ahead market. The peak grows by about 20 kVA a year, and the peak window stays 3 hours. Assume kVA and kW are roughly equal here. In 2 years the overload is 100 kW for three hours: 300 kWh, all the battery holds. In 3 years it is 120 kW: 360 kWh.',
            ask: 'What would you do now?',
            reveal: 'The battery has the power (150 kW) and the energy (300 kWh), so technically it fits, but only if it is full at 17:00 on a winter day, when there is little sun. So it must charge overnight or early afternoon. And it must not trade between 17:00 and 20:00: put that window in the agreement with the cooperative.\n\nGrowth makes it too small after about 2 years: it buys time, after which the transformer still goes to 630 kVA.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “A battery helps if we can steer it at five o’clock. If it chases prices, it’s just another big connection.”',
      recall: [
        {
          q: 'A 20 MW / 40 MWh battery is fully charged. How many hours can it deliver full power?',
          number: 2,
          tolerance: 0.1,
          unit: 'hours',
          hint: 'Divide the energy in MWh by the power in MW.',
          why: '40 MWh / 20 MW = 2 hours.',
        },
        {
          q: 'A grid operator wants to cover a four-hour evening peak with a battery. What should he mainly look at when choosing?',
          options: ['That the battery has enough MWh, not only enough MW', 'That the battery is as small as possible, to save costs', 'That the battery has enough MW, because power decides everything', 'That the battery can trade on the day-ahead market'],
          answer: 'That the battery has enough MWh, not only enough MW',
          why: 'Power (MW) says how fast it can discharge, energy (MWh) how long. A peak of several hours calls for enough MWh, not only enough MW.',
        },
        {
          q: 'When is a grid battery most likely to make local congestion worse?',
          options: ['When it shares a connection with a solar farm', 'When the grid operator steers it through a contract', 'When it cuts a factory’s peaks behind the meter', 'When it trades freely on national prices'],
          answer: 'When it trades freely on national prices',
          why: 'Prices follow the national system, so it may charge just when the local grid is fullest.',
        },
        {
          q: 'A battery signs a contract that guarantees transport 85% of the time. What does it give up?',
          options: ['Its feed-in, for ever', 'The guarantee in the other 15% of the time', 'Its right to trade on the day-ahead market for good', 'Nothing: it is free extra room'],
          answer: 'The guarantee in the other 15% of the time',
          why: 'In those hours the grid operator may limit it, which is why it can be connected sooner.',
        },
        {
          q: 'A grid operator uses a battery at a bottleneck. Where does it help the grid? Select all that apply.',
          kind: 'all',
          options: ['When it charges fully in the evening, at the moment of the local peak', 'Behind the meter, when it shaves a factory’s offtake peak', 'In an area full of sun, where it charges in the afternoon and discharges in the evening', 'When it is steered on the national price instead of on the bottleneck', 'On a busy LV station, when a small battery postpones a transformer replacement by a few years'],
          answers: ['Behind the meter, when it shaves a factory’s offtake peak', 'In an area full of sun, where it charges in the afternoon and discharges in the evening', 'On a busy LV station, when a small battery postpones a transformer replacement by a few years'],
          why: 'A battery helps when it is steered on the local bottleneck: shaving a factory’s offtake peak, moving afternoon sun to the evening, or postponing a transformer replacement. Charging in the local peak or steering only on the national price works the wrong way.',
        },
        {
          q: 'Why can a grid operator not own and operate batteries itself to resolve congestion?',
          options: ['The European Electricity Directive forbids it except for a few narrow exceptions, so it steers through contracts and prices', 'The ACM has prescribed in the Energy Act that batteries for grid operators are owned by third parties', 'Batteries are too expensive for a grid operator ever to be profitable', 'A battery technically cannot relieve feed-in congestion'],
          answer: 'The European Electricity Directive forbids it except for a few narrow exceptions, so it steers through contracts and prices',
          why: 'Under the European directive (2019/944) grid operators may not own or operate batteries themselves except for narrow exceptions. So they steer through contracts and prices, and the question is who decides in the peak hour.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of the example in order.',
          kind: 'order',
          items: [
            'Determine the overloaded power and the length of the peak window',
            'Check whether the battery’s power and energy fit',
            'Agree that the battery charges outside the peak window and does not trade in it',
            'See how many years of peak growth the battery stays sufficient for',
          ],
          why: 'First you know how large and how long the overload is, then you check the battery, then you make the agreement with the owner, and finally you see how long the solution lasts.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. A manager says in a meeting: “Batteries are the solution to congestion, let’s just connect every battery that applies.” Grid planning looks uncomfortable.',
        ask: 'What do you ask to make the discussion concrete?',
        model: 'I would ask: who steers the batteries in the queue during the local peak hour, the grid or the market? Then: in which of our congestion areas is the problem offtake and where feed-in, because a battery helps very differently there. And can we connect batteries first where they sign a contract that keeps them out of the peak hours?',
        rubric: [
          'Asks who steers the battery in the peak hour',
          'Distinguishes offtake from feed-in congestion',
          'Links faster connection to contract terms for the peak hours',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds when a battery helps the grid and when it makes congestion worse.',
      terms: [
        { term: 'MW', def: 'Power: how fast a battery can charge or discharge.' },
        { term: 'MWh', def: 'Energy: how much a battery holds; MWh / MW gives the hours at full power.' },
        { term: 'Peak shaving', def: 'Using a battery or flexible load to cut the highest peaks of a connection.' },
        { term: 'Behind the meter', def: 'On the customer’s side of the connection, so it reduces what the grid sees.' },
        { term: 'Day-ahead market', def: 'The market where today the price for each hour or quarter-hour of tomorrow is set.' },
        { term: 'Time-duration transport right', def: 'A contract in which transport is guaranteed only part of the time: at least 85% of the hours of a year.' },
      ],
    },
    {
      id: 'eng.gridplanning.deferral',
      gist: 'Flex moves the date of reinforcement; that pays off until the break-even year, when flex costs more per year than the deferral earns.',
      title: 'Flex or build: the value of deferral',
      pre: [
        {
          q: 'An €8 million reinforcement can be done two years later with flex contracts. What is the main gain from that deferral?',
          options: ['The reinforcement is no longer needed afterwards, for good', 'The ACM pays back all the flex costs to the operator', 'The cable gets cheaper in two years as prices fall', 'The money is spent later, which saves interest'],
          answer: 'The money is spent later, which saves interest',
          why: 'Deferral moves the investment; money you spend later is worth less today.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'The value of deferral',
          teach: [
            'Flex rarely replaces reinforcement; it moves the date. The gain is the deferral value: an investment that comes later costs less today. With the discount rate from Cost engineering: deferring €5 million by three years at 4% saves about €0.56 million.\n\nRule of thumb per year: investment times discount rate. €8 million a year later at 4% saves about €320,000.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cost',
          title: 'What flex costs',
          teach: [
            'Against that stand the costs of flex. An availability payment pays a customer per kW per year to stand ready; an activation payment pays per call or per MWh actually shifted.\n\nOn a growing bottleneck those costs grow every year: more hours above the limit and more MW per hour, as the load duration curve shows. The break-even year is the year in which flex costs more per year than deferral saves. By then the reinforcement must stand.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'risk',
          title: 'If the flex does not come',
          teach: [
            'The risk: flex that doesn’t come. A customer who doesn’t curtail, or a cold week with too little flex available. The planner then needs a safety net: a load-shedding plan, switching, or a mobile transformer.\n\nAnd flex takes work: contracts, metering, a congestion service provider (CSP) and a control room that forecasts and calls every day (see Grid operations and assets). Those costs belong in the sum too.',
          ],
          ask: ['r4'],
        },
        {
          id: 'regulation',
          title: 'Regulation plays a part',
          teach: [
            'Regulation plays a part. Under cost-based regulation, 2027–2031, grid operators recover efficient costs, whether they are investments or flex contracts (see The electricity grid).\n\nIn April 2026 the ACM wrote that smarter use can shrink the investment need and that grid operators still take too little account of it. Experts argue whether flex gets enough weight at grid operators next to familiar reinforcement.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Starting the build on time',
          teach: [
            'Pitfall: presenting flex as a permanent fix while the peak grows every year, and starting the reinforcement too late. With a lead time of 5 to 10 years for a station, building must start long before the break-even year arrives.\n\nA sharp question: “In which year does flex cost more than building, so when must we start, and what do we do if the flex doesn’t come?”',
          ],
          example: {
            kind: 'faded',
            text: 'An €8 million reinforcement could start this year. With flex contracts the bottleneck can be bridged for a while; one year of deferral saves about €320,000. Estimated flex costs: year 1 €150,000, year 2 €250,000, year 3 €400,000, year 4 €650,000, because the hours above the limit grow fast. Discount rate 4%. Two years of deferral save about €0.60 million, the flex costs about €0.38 million in present value: a net gain of about €0.23 million.',
            ask: 'What would you do now?',
            reveal: 'Year 1 and year 2 cost less than a year of deferral saves; year 3 costs more. Break-even in year 3: the reinforcement must be ready by then.\n\nStart preparation now, so the reinforcement really stands in year 3, and set up a safety net in case the flex doesn’t come.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “Two years of flex is cheaper than building now. But by year three that cable has to be in, so we start preparing now.”',
      recall: [
        {
          q: 'A €10 million reinforcement is deferred by a year at a discount rate of 5%. What is the best way to estimate the gain of that year quickly?',
          kind: 'best',
          options: ['As the full amount, because the money was not spent for a year', 'As a few percent of the investment: investment times discount rate', 'As the annual flex costs divided by the discount rate', 'As nothing, because the reinforcement has to come anyway'],
          answer: 'As a few percent of the investment: investment times discount rate',
          close: 'As the full amount, because the money was not spent for a year',
          why: 'Spending a year later saves the interest on the amount: investment times discount rate, here about €500,000. It does not save the full amount, because the reinforcement still comes.',
        },
        {
          q: 'Match each concept to what it means.',
          kind: 'match',
          pairs: [
            ['Availability payment', 'An amount per kW per year to stand ready'],
            ['Activation payment', 'An amount per time or per MWh that the customer really shifts'],
            ['Break-even year', 'The year in which flex costs more per year than the deferral yields'],
          ],
          why: 'Flex costs a fixed payment to stand ready and a payment for actually shifting; the break-even year is the year in which those costs exceed the deferral.',
        },
        {
          q: 'When does deferring with flex stop paying?',
          options: ['When the customer with flex pays a higher tariff', 'When flex costs more per year than deferral saves', 'After exactly five years, as the System Code says', 'When the cable is loaded above 80%'],
          answer: 'When flex costs more per year than deferral saves',
          why: 'From that break-even year, building is cheaper than continuing to shift.',
        },
        {
          q: 'Why does flex on a growing bottleneck get more expensive every year?',
          options: ['Each year there are more hours and MW above the limit', 'The ACM raises the regulated flex price a bit every single year', 'Batteries wear out and get more expensive to replace each year', 'Customers become less flexible and ask more money every year'],
          answer: 'Each year there are more hours and MW above the limit',
          why: 'The load duration curve moves up, so shifting is needed more often and in larger amounts.',
        },
        {
          q: 'What belongs in the safety net for when the flex does not come? Select all that apply.',
          kind: 'all',
          options: ['Moving the break-even year back on paper', 'A load-shedding plan', 'Switching over via the MV grid', 'Removing the reinforcement from the plan', 'A mobile transformer'],
          answers: ['A load-shedding plan', 'Switching over via the MV grid', 'A mobile transformer'],
          why: 'A customer that doesn’t curtail or a cold week with too little flex calls for a safety net: a load-shedding plan, switching over or a mobile transformer.',
        },
        {
          q: 'How does the cost-based regulation of 2027 to 2031 treat flex contracts compared with investments?',
          options: ['Flex contracts earn a lower return than reinforcements', 'The grid operator gets efficient costs back, whether they are investments or flex contracts', 'Investments in cables qualify for compensation, flex contracts do not', 'Flex contracts must be paid from the grid operator’s profit'],
          answer: 'The grid operator gets efficient costs back, whether they are investments or flex contracts',
          why: 'Under cost-based regulation grid operators get efficient costs back, whether they are investments or flex contracts.',
        },
      ],
      practice: [
        {
          q: 'Flex costs more in year 3 than the deferral yields, and a reinforcement needs preparation. What is the best plan?',
          kind: 'best',
          options: ['Start the reinforcement in year 3, when the flex becomes too expensive', 'Start preparation now, so the reinforcement stands in year 3, and set up a safety net', 'Extend the flex until the reinforcement is no longer needed', 'Scrap the reinforcement, because flex started cheaper'],
          answer: 'Start preparation now, so the reinforcement stands in year 3, and set up a safety net',
          close: 'Start the reinforcement in year 3, when the flex becomes too expensive',
          why: 'Building takes long, so preparation must start before the break-even year. A safety net covers the risk that the flex does not come.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. A region has bridged three bottlenecks with flex contracts and is proud of it. Nobody has a date by which the reinforcements must still start.',
        ask: 'Which questions do you ask?',
        model: 'I would ask per bottleneck how the flex costs and the hours above the limit develop over the coming years, and in which year flex becomes more expensive than building. Then I would count back with the lead time: when must preparation start to be in time? And I would ask what happens in a cold week if the flex doesn’t come, and who arranges that safety net.',
        rubric: [
          'Asks for the break-even year per bottleneck',
          'Counts back with the lead time to a start date',
          'Asks about a safety net if the flex doesn’t deliver',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds why flex saves money but doesn’t make the reinforcement unnecessary.',
      terms: [
        { term: 'Deferral value', def: 'What it is worth to make an investment later: the money is spent later and is worth less today.' },
        { term: 'Availability payment', def: 'A fixed amount per kW per year to keep flexible capacity on standby.' },
        { term: 'Activation payment', def: 'An amount per call or per MWh that a customer actually adjusts its use.' },
        { term: 'Break-even year', def: 'The year in which flex costs more per year than deferring the reinforcement saves.' },
        { term: 'CSP', def: 'Congestion service provider: a party that pools customers’ flexible capacity and offers it for congestion management.' },
      ],
    },
  ],
};
