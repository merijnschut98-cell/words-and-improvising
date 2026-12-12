// eng.process (EN): Process engineering basics: unit operations, process variables, mass and energy balances, batch cycles, scale-up.
export default {
  lessons: [
    {
      id: 'eng.process.types',
      gist: 'Batch suits many recipes and small volumes, continuous suits large volumes; residence time is volume divided by flow.',
      title: 'Unit operations, batch and continuous',
      pre: [
        {
          q: 'A brewery brews in a kettle, one brew at a time. A refinery runs its distillation column (a tall tower that separates crude oil by boiling) for years without stopping. What is the main difference in how the two run?',
          options: [
            'The brewery uses far more energy per litre of product',
            'The refinery works without any recipe or set values',
            'There is no real difference in the way the two of them run',
            'The brewery works in batches; the refinery runs non-stop',
          ],
          answer: 'The brewery works in batches; the refinery runs non-stop',
          why: 'A batch is one fixed amount processed step by step; a continuous plant has material flowing in and out all the time.',
        },
      ],
      parts: [
        {
          id: 'bricks',
          title: 'The building blocks',
          teach: [
            'A process plant is built from unit operations: a small set of physical steps that come back everywhere. Pumping, heating and cooling, mixing, separating, drying and reacting. Each one is a unit operation.\n\nSeparating has many forms: filtering (through a cloth or sieve), centrifuging (spinning so heavy parts fly outward), distilling (boiling a mixture and catching the vapour) and evaporating (boiling off water to concentrate a liquid). A dairy, a chemical plant and a water works use the same blocks in a different order.',
          ],
          why: [
            'Physics offers few ways to move, heat, mix or separate something. Every product therefore needs the same handlings, only with other materials and settings.',
          ],
          simpler: [
            'Think of a toolbox with a hammer, a saw and a drill. Every job uses the same tools in a different order. A plant works like that: pumping, heating, mixing and separating come back everywhere, only the order differs.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'batch',
          title: 'Batch: one lot at a time',
          teach: [
            'In a batch process a fixed amount goes into a vessel (a tank built for the job), is processed step by step and comes out as one lot, with one batch number.\n\nIt is flexible and easy to trace: one batch gives one record of what went in and what happened. It suits many recipes and small volumes: pharma, specialty chemicals, much of food. The downside: filling, emptying and cleaning produce nothing, and every batch comes out a little different.',
          ],
          why: [
            'In a batch everything stays in one vessel until the job is done. What was in it is then one closed lot, and that lot can be found again.',
          ],
          simpler: [
            'Think of a washing machine. You put the laundry in, the programme runs step by step, and afterwards you take everything out and get the drum ready again. Every wash is a separate lot, and in between the machine produces nothing.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'continuous',
          title: 'Continuous: non-stop',
          teach: [
            'In a continuous process material flows in and out non-stop. Once running, the plant sits at steady state: the same temperatures, pressures and flows at every point, hour after hour. It is efficient at high volume: refineries, paper, bulk chemicals, milk powder.\n\nStarting up and shutting down take hours and make off-spec product: product outside its specification, to be reworked or sold cheap. So these plants hate stopping. Many sites mix both: batch mixing that feeds a continuous filling line.',
          ],
          why: [
            'Large equipment has a lot of mass and heats or cools slowly. Until it settles at its fixed temperatures and pressures, the product that comes out is wrong.',
          ],
          simpler: [
            'Think of the heating in a house that switches on in the morning. The radiators start cold and only after a while is it really comfortable. A plant that runs non-stop must also reach its temperature, and while that takes time the product is not right.',
          ],
          ask: ['r2'],
        },
        {
          id: 'residence',
          title: 'Residence time',
          teach: [
            'Residence time is how long material stays in a continuous step, on average: the volume of that step divided by the flow through it (the volume passing per hour). A 6 m³ tank with 3 m³ per hour flowing through gives 2 hours.\n\nAsk about it whenever quality depends on time: heating, holding, reacting, settling. In a continuous plant, more flow means less residence time. Push 50% more through the same tank and every litre spends a third less time in it.',
            'Residence time is an average. In a stirred tank some liquid short-circuits from inlet to outlet in minutes, while some hangs in dead corners for hours. Where product must stay a minimum time, as in pasteurising (heating to kill germs), engineers design on the fastest part, not the average.\n\nExperts argue whether pharma should move from batch to continuous: regulators such as the American FDA encourage it, but batch records are what auditors know. A sharp question: “Which steps here are batch, which are continuous, and where do they meet?”',
          ],
          why: [
            'What goes into a tank each hour must come out again. The larger the tank compared with that flow, the longer a particle stays on average.',
            'In a stirred tank every particle takes its own route. Some go almost straight to the outlet, others hang in a corner. The average therefore says nothing about the fastest particle.',
          ],
          simpler: [
            'Think of a bathtub with the tap open and the plug out. If the tub is large and little water runs through, a drop stays in it for a long time. If a lot of water runs through the same tub, it is out again quickly.',
            'Think of visitors crossing a big market hall to the exit. Some walk straight through, others stroll past the stalls. The average time in the hall is right, but whoever is fastest was long gone.',
          ],
          example: {
            kind: 'worked',
            text: 'A juice plant pasteurises continuously: it heats the juice to kill germs. After heating, the juice flows through a holding tube, a pipe where it stays hot for a set time: 0.1 m³ inside, 12 m³ per hour flowing through. Residence time = 0.1 / 12 hours = 0.00833 hours = 30 seconds. The food safety plan demands at least 20 seconds at temperature.\n\nProduction wants to raise the flow to 18 m³ per hour to make more. Then the residence time becomes 0.1 / 18 hours = 20 seconds: exactly on the minimum, with no margin.\n\nAnd that is the average: in a tube the liquid in the centre flows faster than the average, so the fastest juice spends less than 20 seconds in it. That is why holding tubes are sized on the fastest particle, not the average. In a continuous plant, throughput (output per hour) and holding time are linked: more output needs a longer holding tube, not just a faster pump.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “We can push it to 18 cubes an hour (18 m³ per hour), but then we’re right on the minimum hold time. Not without a longer tube.”',
      recall: [
        {
          q: 'A continuous buffer tank (a tank that evens out flow between two steps) holds on average 8 m³ of product. Product flows through it at a steady 2 m³ per hour. What is the average residence time in the tank, in hours?',
          number: 4,
          tolerance: 0.1,
          unit: 'hours',
          why: 'Residence time = volume / flow = 8 m³ / 2 m³ per hour = 4 hours.',
        },
        {
          q: 'Which of these is a unit operation?',
          options: ['Production planning', 'Evaporation', 'A quality audit', 'Checking a batch record'],
          answer: 'Evaporation',
          why: 'Unit operations are physical process steps; evaporation boils off water to concentrate a liquid. Planning, audits and checking records are organisational.',
        },
        {
          q: 'Why do continuous plants try hard to avoid stopping?',
          options: [
            'Start-ups and shutdowns take hours and make off-spec product',
            'After a stop the regulator must approve the plant again',
            'A stop makes the product lose its traceability to a time period',
            'A stop makes the raw materials for the next hour unusable',
          ],
          answer: 'Start-ups and shutdowns take hours and make off-spec product',
          why: 'A continuous plant only makes good product at steady state; every stop costs hours of the way back to it, and the product made meanwhile is outside its specification.',
        },
        {
          q: 'A pharmaceutical company makes 40 different products in small volumes and must trace every lot. Which way of running fits best?',
          options: [
            'Continuous, because start-up loss per tonne then stays small',
            'Batch, because one batch gives one traceable record',
            'Continuous, because a line that keeps running switches recipes faster',
            'Batch, because a vessel runs at steady state with no cleaning time',
          ],
          answer: 'Batch, because one batch gives one traceable record',
          why: 'Batch handles many recipes and small volumes, and one batch gives one traceable record.',
        },
      ],
      practice: [
        {
          q: 'Match each unit operation with what happens.',
          kind: 'match',
          pairs: [
            ['Filtering', 'Passing the mixture through a cloth or sieve'],
            ['Centrifuging', 'Spinning fast so heavy parts fly outward'],
            ['Distilling', 'Boiling a mixture and catching the vapour'],
            ['Mixing', 'Bringing materials thoroughly together'],
          ],
          why: 'Each unit operation does one physical handling: sieving, flinging out, boiling and condensing, or bringing together.',
        },
        {
          q: 'A recipe is made in a vessel. Which of these are true for a batch process? Select all that apply.',
          kind: 'all',
          options: [
            'A lot gets one batch number',
            'Filling, emptying and cleaning produce nothing',
            'The plant runs at steady state',
            'It suits many recipes and small volumes',
            'Product flows in and out non-stop',
          ],
          answers: [
            'A lot gets one batch number',
            'Filling, emptying and cleaning produce nothing',
            'It suits many recipes and small volumes',
          ],
          why: 'A batch is a fixed amount with one number, flexible for many recipes, but the time between two lots produces nothing. Steady state and non-stop flow belong to continuous.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy client. The plant manager wants 30% more output from the continuous pasteuriser, the unit that heats milk to kill germs: “We’ll just turn up the pump.”',
        ask: 'What do you ask before they turn up the flow?',
        model: 'What does 30% more flow do to the residence time in the holding section: do we still meet the minimum time at temperature in the food safety plan? Can the heat exchanger, the unit where hot water heats the milk through thin plates, still bring 30% more milk to temperature? And is the pasteuriser the real bottleneck, the slowest step, or will the filler downstream limit output anyway?',
        rubric: [
          'Links more flow to a shorter residence (holding) time',
          'Asks whether heating capacity keeps up at the higher flow',
          'Checks whether this step is really the bottleneck',
        ],
      },
      sayIt: 'Explain the difference between batch and continuous processing to a new colleague in 60 seconds.',
      terms: [
        {
          term: 'Unit operation',
          def: 'A basic physical process step, such as pumping, heating, mixing, separating, drying or reacting.',
        },
        {
          term: 'Batch process',
          def: 'A fixed amount processed step by step in a vessel and released as one lot.',
        },
        {
          term: 'Continuous process',
          def: 'Material flows in and out non-stop and the plant runs at steady state.',
        },
        {
          term: 'Steady state',
          def: 'Running condition in which temperatures, pressures and flows stay the same over time, so nothing builds up.',
        },
        {
          term: 'Residence time',
          def: 'Average time material spends in a step: volume divided by flow.',
        },
      ],
    },
    {
      id: 'eng.process.diagrams',
      gist: 'Block diagram, PFD and P&ID go from coarse to fine; the stream table is the design promise, and a diagram must be as-built.',
      title: 'Block diagrams, PFDs and P&IDs',
      pre: [
        {
          q: 'You want to know which valves and meters sit on the stretch of pipe between a buffer tank and a filler, each with its own code. Which drawing do you ask for?',
          options: [
            'The block flow diagram with the steps of the whole site',
            'The stream table with the design flows per stream',
            'The process flow diagram (PFD) with the main equipment and main lines',
            'The P&ID, the piping and instrumentation diagram',
          ],
          answer: 'The P&ID, the piping and instrumentation diagram',
          why: 'Only the P&ID shows every pipe, valve and instrument with its code. A block flow diagram shows steps, a PFD the main equipment and a stream table numbers.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three kinds of diagram',
          teach: [
            'Process plants are described in three kinds of diagram, from coarse to fine.\n\nA block flow diagram shows each step as a box with the main streams between them: reception, pasteurising, filling. A process flow diagram (PFD) shows the main equipment as symbols, the main pipes, and the design temperatures and flows. A P&ID, the piping and instrumentation diagram, shows every pipe, valve and instrument. You recognise them by symbols and codes.',
          ],
          why: [
            'A drawing cannot show everything at once. The more detail on it, the less you see of the whole. That is why each level of detail has its own diagram.',
          ],
          simpler: [
            'Think of looking at a city. From a hill you see the districts, from a rooftop the streets, and from the pavement every door. Process diagrams work like that: each one shows the plant from a different distance, and the closer you get, the less you see of the whole.',
          ],
          ask: ['r0'],
        },
        {
          id: 'streams',
          title: 'Stream table and tags',
          teach: [
            'A PFD usually comes with a stream table: every numbered stream with its flow, temperature, pressure and composition at design. Engineers also call it the heat and material balance.\n\nIt is the design promise of the plant. Put today’s trend next to it: if stream 4 was designed for 20,000 kg per hour and runs at 16,000, ask why. That one comparison often shows where capacity went.',
            'Material flows roughly left to right. Product lines are drawn thick, utility lines thin. A utility is a service the process needs but does not sell, such as steam, cooling water or compressed air.\n\nEvery piece of equipment has an equipment tag: a letter for the type and a number, which often starts with the plant area, such as P-101 for a pump or E-201 for a heat exchanger. Instruments work the same way: FT 201 is a flow meter (flow transmitter) in area 2.',
          ],
          why: [
            'The stream table fixes what the designers meant before the plant runs. Later you can put what was meant next to what happens now, and see where the difference is.',
            'A diagram follows the path of the product, so the lines run left to right. The tag gives each piece of equipment one fixed name, so a pump is the same pump on every drawing and in every report.',
          ],
          simpler: [
            'Think of the train timetable. It says when each train is supposed to arrive. Compare that with what actually happens today and you see immediately where the delay is. The stream table does that for a plant.',
            'Think of a play. The actors move across the stage from left to right, and every role has a name. Light and sound are needed but not sold. Utilities in a plant are like that, and every piece of equipment has its own name.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'asbuilt',
          title: 'Is the drawing still true?',
          teach: [
            'A diagram is only true if it is “as-built”, updated after every change. Many are not: a bypass added in a night shift, a pipe removed years ago.\n\nIn food plants, look for dead legs: short side branches where product stands still. Cleaning liquid barely flows into them, so germs can grow there. They hide in old modifications. Experienced engineers walk the line with the P&ID in hand before they trust it.',
          ],
          why: [
            'A change is first made in the plant and only later, when there is time, put on paper. So the drawing lags behind. In a side branch without flow the cleaning liquid does not move, so residue stays behind.',
          ],
          simpler: [
            'Think of a company phone list that nobody ever updated. Some people have moved, some have left, and a new department is missing. Whoever trusts the list calls the wrong people. So walk through the office and check who really sits where.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'value',
          title: 'Value stream and PFD',
          teach: [
            'A Lean consultant often draws a value stream map: steps, waiting, stock and information. A PFD shows the physics: flows, temperatures, equipment. You need both. The value stream map shows where time goes; the PFD shows what limits the flow.\n\nA typical failure: improving a step on a drawing that no longer matches the plant. A sharp question: “Is this P&ID as-built, which revision is it, and who updates it after a change?”',
          ],
          why: [
            'A value stream map measures time and stock along the steps, a PFD the physical limits of the equipment. The map shows where product waits, the PFD why it cannot go faster.',
          ],
          simpler: [
            'Think of a festival. A visitor’s diary of the day shows where the time goes, for example waiting at the food stalls. The site map shows what limits the flow, such as a narrow entrance road. To plan a better festival you need both.',
          ],
          example: {
            kind: 'worked',
            text: 'A juice line is said to “lose capacity”. You start at the block flow diagram: tank farm, pasteuriser, buffer tank, filler. The PFD adds the detail: after the holding tube sits a divert valve that sends juice back to the balance tank (the small feed tank before the pasteuriser) whenever it is below its target temperature.\n\nThe stream table gives the design flow to the filler: 15,000 kg per hour. The trend shows the divert valve open for 5 minutes in every hour. Juice that is diverted goes round again instead of to the filler.\n\nSo the filler gets 15,000 × 55 / 60 = 13,750 kg per hour: 1,250 kg per hour less than design, without any machine being slow. The P&ID then gives you the tags of the divert valve and the temperature transmitter, so you can ask the right engineer why the temperature dips.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “Check the stream table first. If stream 7 is ten percent under design, the PFD tells you where to look.”',
      recall: [
        {
          q: 'A manager wants to know which main equipment and main lines a new line gets, with design flows and temperatures, but without every valve. Which diagram fits?',
          why: 'A PFD sits between the block flow diagram and the P&ID: main equipment, main lines and design values. The block diagram is too coarse and the P&ID too fine.',
          options: [
            'The block flow diagram, with the steps and the streams between them',
            'The P&ID, with the pipes, valves and instruments on the line',
            'The process flow diagram (PFD), with the main equipment and lines',
            'The equipment list, with the tags of the items in the plant',
          ],
          answer: 'The process flow diagram (PFD), with the main equipment and lines',
        },
        {
          q: 'What does the stream table next to a PFD give you?',
          options: [
            'The tag number and type of every valve and instrument on the line',
            'The design flow, temperature, pressure and composition of each stream',
            'The maintenance history and spare parts of every pump in the plant',
            'The order in which the operators start and stop each piece of equipment',
          ],
          answer: 'The design flow, temperature, pressure and composition of each stream',
          why: 'The stream table is the design balance of the plant. Tags of valves and instruments are on the P&ID.',
        },
        {
          q: 'Why do hygiene engineers in a food plant dislike a dead leg?',
          options: [
            'Product flows through it too fast and wears the side branch',
            'It makes the flow meter just after it read too high',
            'Product stands still there and cleaning hardly reaches it',
            'It adds extra symbols that make the line harder to read',
          ],
          answer: 'Product stands still there and cleaning hardly reaches it',
          why: 'In a side branch without flow, cleaning liquid barely gets in, so product residue stays and germs can grow.',
        },
        {
          q: 'Operators tell you a bypass shown on the P&ID was removed years ago. What does that mean for your analysis?',
          options: [
            'The diagram is not as-built, so walk the line before you trust it',
            'The bypass is probably still there, so the operators must be wrong',
            'Nothing: operators often misremember changes, so the drawing wins',
            'The P&ID should be thrown away and drawn again from scratch',
          ],
          answer: 'The diagram is not as-built, so walk the line before you trust it',
          why: 'If one change is missing, others may be too. Check the real plant before you base conclusions on the drawing.',
        },
        {
          q: 'A Lean colleague shows a value stream map of a line where product waits a lot. What does the process flow diagram (PFD) show that the map does not?',
          options: [
            'How long product sits in stock between two steps',
            'Which information passes between planning and production',
            'Which operator performs which step on which shift',
            'Which equipment, flows and temperatures limit the stream',
          ],
          answer: 'Which equipment, flows and temperatures limit the stream',
          why: 'The value stream map shows time, waiting and stock. The physical limits, such as the flow and temperature of the equipment, are on the PFD.',
        },
      ],
      practice: [
        {
          q: 'You are reading a process diagram. Match each mark with what it means.',
          kind: 'match',
          pairs: [
            ['A thick line', 'A product line'],
            ['A thin line', 'A utility line'],
            ['P-101', 'A pump'],
            ['E-201', 'A heat exchanger'],
          ],
          why: 'Product lines are drawn thick, utilities thin. The letter of a tag gives the type: P for pump, E for heat exchanger.',
        },
        {
          q: 'A juice line is said to lose capacity. Put the diagrams in the order you use them, from overview to detail.',
          kind: 'order',
          items: [
            'Block flow diagram: which steps are in the line',
            'Process flow diagram: where the equipment sits',
            'Stream table: what the flow should be',
            'P&ID: which valve and meter belong to the problem',
          ],
          why: 'You go from coarse to fine: first the steps, then the equipment, then the design values and only then the tags of valves and meters.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy client to look at losses on the yoghurt line. The engineering manager hands you a PFD from 2014 and says: “Everything you need is on there.”',
        ask: 'What do you ask before you use the drawing?',
        model: 'Has this PFD been updated since 2014, and what has changed on the line since then? Is there a stream table, so we can compare design flows with today’s trends? And can we walk the line together with the P&ID, to check for new bypasses, removed equipment and dead legs that are not on the drawing?',
        rubric: [
          'Asks whether the drawing is as-built and which changes are missing',
          'Wants the stream table to compare design with actual flows',
          'Proposes walking the line with the P&ID before trusting it',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds the difference between a block flow diagram, a PFD and a P&ID, and when you use each.',
      terms: [
        {
          term: 'Block flow diagram',
          def: 'The coarsest process diagram: each step as a box with the main streams between them.',
        },
        {
          term: 'Process flow diagram',
          def: 'PFD: the main equipment as symbols, the main pipes and the design flows and temperatures.',
        },
        {
          term: 'Stream table',
          def: 'Table on a PFD with the design flow, temperature, pressure and composition of every numbered stream.',
        },
        {
          term: 'Equipment tag',
          def: 'The code of a piece of equipment: a type letter plus a number that often starts with the area, such as P-101 for a pump.',
        },
        {
          term: 'Utility',
          def: 'A service the process needs but does not sell, such as steam, cooling water or compressed air.',
        },
        {
          term: 'Dead leg',
          def: 'A short side branch of a pipe where product stands still and cleaning hardly reaches.',
        },
      ],
    },
    {
      id: 'eng.process.buffers',
      gist: 'A buffer tank between batch and continuous absorbs the difference: on average supply must at least match draw-off, and the level may swing.',
      title: 'Buffer tanks between batch and continuous',
      pre: [
        {
          q: 'A batch mixer delivers 6 m³ every 2 hours into a tank. A continuous filler draws product from that tank. What is the highest steady draw the filler can keep up without the tank slowly running empty?',
          options: ['6 m³ per hour', '12 m³ per hour', '2 m³ per hour', '3 m³ per hour'],
          answer: '3 m³ per hour',
          why: 'On average the mixer supplies 6 m³ / 2 hours = 3 m³ per hour. Draw more and the tank loses volume every cycle.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Two rules for the buffer',
          teach: [
            'Many plants mix batch and continuous steps. A batch mixer delivers in lumps; a continuous filler or dryer wants a steady stream. A buffer tank, also called a surge tank, sits in between and absorbs the difference.\n\nTwo rules. On average the batch side must supply at least what the continuous side draws: batch volume / cycle time. And the tank must hold the swing within one cycle, plus margin for a batch that is late.',
          ],
          why: [
            'A batch mixer delivers in lumps, a filler wants an even flow. Only if on average as much goes in as goes out does an intermediate tank stay at level, and then it absorbs the lumps.',
          ],
          simpler: [
            'Think of a rain barrel between the gutter and the watering can. It rains in showers, but you want to water your plants evenly. That only works if over a longer time as much water goes into the barrel as you take out.',
          ],
          ask: ['r0'],
        },
        {
          id: 'swing',
          title: 'The swing',
          teach: [
            'The swing is what the level does within one cycle. Suppose a batch of 6 m³ is pumped in over 15 minutes while the filler draws 4 m³ per hour. In those 15 minutes 6 m³ comes in and 1 m³ goes out: the level rises by 5 m³. Then it falls again until the next batch.\n\nOnly the usable volume counts: the part between the minimum level, below which the pump would suck air, and the maximum level, which leaves room for foam.',
          ],
          why: [
            'During the transfer far more goes in than out, so the level rises. After that product only goes out, so it falls. The tank must follow both movements within its limits.',
          ],
          simpler: [
            'Think of a cup of coffee. You do not pour it to the brim, because it would spill, and you do not drink the last drop, because that is where the dregs are. Only what sits between those limits is usable.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'level',
          title: 'Level control that smooths',
          teach: [
            'The level controller on a buffer tank should not hold the level tight. If it does, every lump from the batch side passes straight through to the outflow, and the filler gets the jolts the tank was meant to absorb.\n\nAveraging level control does the opposite: it lets the level swing between two limits and changes the outflow only slowly. Control engineers call this the tank’s real job, surge attenuation: damping the swings.',
          ],
          why: [
            'A controller that holds the level tight adjusts the outflow to every wave from the mixer. So it passes the wave on to the filler. If you let the level move, the tank takes the wave up.',
          ],
          simpler: [
            'Think of the shock absorber of a car. A pothole makes the wheel move up and down a lot, but the passengers feel little of it. The buffer tank is a shock absorber for the flow: the wave stays in the tank and does not pass on.',
          ],
          ask: ['r2'],
        },
        {
          id: 'time',
          title: 'A buffer is also waiting time',
          teach: [
            'A buffer is also time. Usable volume divided by the draw tells you how long the continuous side can keep running if the batch side stops: 12 m³ usable at 4 m³ per hour gives 3 hours.\n\nBut product may not stand forever. Many food plants set a hold time limit: the longest time product may wait before it must be used, cooled again or treated again. The site’s food safety plan sets that number. A bigger tank also means more product to clean out at the end.',
            'Experts argue about buffers. Lean says stock hides problems: fix the late batches instead of buying a bigger tank. Process engineers answer that some variation is built in, because a batch arrives in one lump, and a buffer is the cheapest way to absorb it.\n\nBoth are right in part: size the buffer for the built-in swing, and fix the delays. A sharp question: “If the next batch is an hour late, how long does the filler keep running?”',
          ],
          why: [
            'Product waiting in a tank ages, and when still, germs can grow. The larger the tank compared with the draw, the longer the average product stands there.',
            'A late batch is a shift in time. A buffer absorbs it by sacrificing stock, fixing the delay itself removes the cause. Both cost something, in a different place.',
          ],
          simpler: [
            'Think of a dairy shelf in a supermarket with a best-before date. If there is a lot of stock, a carton stays on the shelf longer before it is sold. Product in a large tank is the same: it waits longer.',
            'Think of a waiting room at the doctor’s. A spacious waiting room absorbs the busy hour, but does not fix that the doctor keeps starting late. A buffer and fixing the delay each do their part.',
          ],
          example: {
            kind: 'faded',
            text: 'A sauce mixer makes 6 m³ every 90 minutes and pumps it into a buffer tank in 15 minutes. A continuous filler draws a steady 4 m³ per hour. Average supply: 6 divided by 1.5 hours is 4 m³ per hour, exactly the draw.\n\nDuring the 15-minute transfer, 6 m³ comes in and 1 m³ goes out, so the level rises by 5 m³. In the remaining 75 minutes the filler draws those 5 m³ back out. The tank has 7 m³ of usable volume.',
            ask: 'Is 7 m³ enough for the swing plus one batch arriving an hour late? And what does it mean that supply equals the draw exactly?',
            reveal: 'No. A one-hour delay costs 4 m³ of draw, so the tank needs 5 + 4 = 9 m³ of usable volume, above the minimum level.\n\nBecause supply equals the draw, a late batch can never be caught up: after a delay the tank stays lower for good. The mixer needs spare capacity, for example a shorter cycle.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “Don’t tune that level loop tight. The tank is there to swing; let it.”',
      recall: [
        {
          q: 'A plant sees that the continuous filler draws more on average than the batch mixer delivers. Someone proposes making the buffer tank bigger. What do you say?',
          why: 'A tank absorbs swings, not a structural shortfall. If the filler draws more on average than comes in, even a bigger tank eventually runs empty.',
          options: [
            'That helps for good: a big tank absorbs any difference between supply and draw',
            'That helps for a while: on average the supply must at least match the draw',
            'That does not help: a buffer tank does nothing about a difference in rate',
            'That helps if the tank also gets a faster pump on the supply side',
          ],
          answer: 'That helps for a while: on average the supply must at least match the draw',
        },
        {
          q: 'A buffer tank holds 14 m³ right now, but below 2 m³ the pump would suck air. A filler draws 3 m³ per hour. Which volume do you divide by the draw to know how long the filler keeps running if the batch side stops?',
          options: [
            'The 14 m³ in the tank right now',
            'The 12 m³ above the minimum level',
            'The 2 m³ below the minimum level',
            'The full size of the tank up to the maximum level',
          ],
          answer: 'The 12 m³ above the minimum level',
          why: 'Only the volume above the minimum level counts: 14 − 2 = 12 m³. Divided by the draw of 3 m³ per hour that gives 4 hours.',
        },
        {
          q: 'Why does a buffer tank between a batch mixer and a filler get averaging level control instead of tight level control?',
          options: [
            'Averaging control keeps the level exactly on its setpoint all the time',
            'Tight control would need a much more expensive level sensor',
            'Tight control passes every lump from the mixer straight on to the filler',
            'Averaging control lets the tank run empty between batches without alarms',
          ],
          answer: 'Tight control passes every lump from the mixer straight on to the filler',
          why: 'The tank exists to absorb the swings. Letting the level move and changing the outflow slowly keeps the filler steady.',
        },
        {
          q: 'A plant wants to double the size of a buffer tank for a pasteurised product “for safety”. What is the main downside to raise?',
          options: [
            'The product may wait past its hold time limit, and more must be cleaned out',
            'The filler after it gets a less steady flow of product, because a big tank smooths worse',
            'The filler can run for a shorter time when the batch side fails than with the smaller tank',
            'The usable volume gets smaller, because the pump’s minimum level grows with the tank',
          ],
          answer: 'The product may wait past its hold time limit, and more must be cleaned out',
          why: 'A buffer is also waiting time: product ages, may exceed the hold time limit in the food safety plan, and more product sits in the tank at cleaning time.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Swing', 'What the level does within one cycle'],
            ['Usable volume', 'The part between minimum and maximum level'],
            ['Minimum level', 'Below it the pump sucks air'],
            ['Maximum level', 'Leaves room for foam'],
          ],
          why: 'The swing is the movement of the level, the usable volume the room between two limits: at the bottom for the pump, at the top for foam.',
        },
        {
          q: 'You are sizing a buffer tank. Put the steps in order.',
          kind: 'order',
          items: [
            'Check that the supply meets the draw on average',
            'Work out the swing within one cycle',
            'Add margin for a batch that arrives late',
            'Check that the product does not wait longer than the hold time limit',
          ],
          why: 'First the supply must be enough on average, then the swing and margin are added, and finally you check that a bigger tank does not keep the product waiting too long.',
        },
      ],
      situation: {
        scene: 'You’re at a soup maker. The continuous filling line stops several times per shift because the buffer tank runs empty. The production manager wants to replace the 8 m³ tank with a 20 m³ one.',
        ask: 'What do you ask before the bigger tank is ordered?',
        model: 'Does the mixing side supply enough on average: what are the batch size and the real cycle time, including waiting, against the filler’s draw? When the tank runs empty, is it a late batch or a swing within the cycle? How is the level controlled, tight or averaging? And what is the hold time limit for this soup in the tank, which a 20 m³ tank may break?',
        rubric: [
          'Compares average batch supply with the continuous draw',
          'Separates swing within a cycle from late batches',
          'Asks about level control and the hold time limit',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how you size a buffer tank between a batch mixer and a continuous filler.',
      terms: [
        {
          term: 'Buffer tank',
          def: 'A tank between two steps that absorbs differences in flow, for example between a batch mixer and a continuous filler.',
        },
        {
          term: 'Usable volume',
          def: 'The part of a tank between the minimum level, where the pump would suck air, and the maximum level.',
        },
        {
          term: 'Averaging level control',
          def: 'Level control that lets the level swing between limits and changes the outflow slowly, to damp the swings.',
        },
        {
          term: 'Hold time limit',
          def: 'The longest time a product may wait in a tank before it must be used or treated again, set in the food safety plan.',
        },
      ],
    },
    {
      id: 'eng.process.continuous',
      gist: 'In continuous processes changeovers and start-ups cost product: the interface is often one to two times the hold-up, and campaigns limit the loss.',
      title: 'Batch or continuous: hold-up, start-ups and changeovers',
      pre: [
        {
          q: 'A continuous juice line holds 2,000 litres of product between the mixer and the filler. At each change to another juice, part of that product is mixed with the next one. Where does the cost of a changeover mainly come from?',
          options: [
            'The mixed product that must be downgraded or thrown away',
            'The time the operators need to change the labels on the filler',
            'Extra wear on the pumps and valves during the change',
            'The energy needed to keep the line at temperature during the change',
          ],
          answer: 'The mixed product that must be downgraded or thrown away',
          why: 'In a continuous line the product inside the equipment gets mixed with the next product at a change; that mixed part is lost or sold cheaply.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Choosing batch or continuous',
          teach: [
            'Batch or continuous is a choice with numbers behind it. Continuous suits high volume, few products and steady quality. Batch suits many recipes, small volumes and strict lot tracing.\n\nOne key number is the hold-up: the amount of product inside the equipment at any moment, in pipes, tanks and heat exchangers. A large hold-up means a lot of product at risk at every start, stop or change. Process intensification, building smaller continuous equipment, is partly about cutting it.',
          ],
          why: [
            'A continuous plant pays at every start, stop or change for the product sitting in the equipment. The fewer the changes and the smaller the hold-up, the smaller that loss. That is why continuous suits few products.',
          ],
          simpler: [
            'Think of a garden hose full of water. If you close the tap and want something else to run through, the hose is still full of the old. The longer and thicker the hose, the more is left in it and the more is lost at a change.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'interface',
          title: 'The mixed zone at a change',
          teach: [
            'At a product change on a continuous line, the old product is pushed out by water or by the next product. Where they meet, you get a product interface: a zone of mixed product that is neither one nor the other. It goes to a lower grade, to animal feed or to waste.\n\nAs a rule of thumb the interface is often one to two times the hold-up, depending on pipe length and flow; the plant’s own records give the real figure.',
          ],
          why: [
            'The product in the line moves as one column. Where the new product meets the old, they mix through the flow itself. That zone is neither the one nor the other.',
          ],
          simpler: [
            'Think of a paint roller that was yellow and now has to paint blue. The strokes at the start come out green, because yellow and blue run together. Only after a while does the roller paint pure blue. That green zone is the mixed zone.',
          ],
          ask: ['r0'],
        },
        {
          id: 'campaign',
          title: 'Start-ups and campaigns',
          teach: [
            'Starting up costs too. A dryer or evaporator can take hours to reach steady state, and what it makes meanwhile is off-spec. That start-up loss is often bigger than the loss of a whole batch.\n\nSo continuous plants group products into a campaign: a run of the same or similar products before the next change or stop. Longer campaigns mean fewer losses, but more stock of each product.',
          ],
          why: [
            'A dryer or evaporator has a lot of metal and contents that must first reach temperature. Only then is the product right. Every start therefore costs a fixed run-up, and fewer starts means less run-up.',
          ],
          simpler: [
            'Think of a baker’s oven. Heating up takes time and energy, and the loaves at the start are not good. If you bake everything in the same session, you do not pay the run-up again and again. If you keep switching the oven on and off, you do.',
          ],
          example: {
            kind: 'faded',
            text: 'A continuous juice line has a hold-up of 2,000 litres. Records show that each product change sends about 1.5 times the hold-up to a lower grade: 3,000 litres per changeover. The current schedule has 8 changes a week: 24,000 litres a week in all.\n\nPlanning proposes campaigns: all orange first, then apple, then multifruit, so only 3 changes a week.',
            ask: 'Where does the campaign plan win, and what does planning have to accept in return?',
            reveal: 'The win is in fewer changes: 3 × 3,000 = 9,000 litres a week are still lost instead of 24,000. That is 15,000 litres a week less, and at 48 production weeks 720,000 litres a year.\n\nIn return, each juice is made less often, so the warehouse must hold more stock of each to cover the days in between, and urgent orders wait longer for their slot.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'trace',
          title: 'Tracing and the business case',
          teach: [
            'Tracing works differently too. A batch has one number. In a continuous line a lot is often defined by time: everything made between 08:00 and 12:00, say. The pharma guideline ICH Q13 (2022) lets a continuous process define a batch by a quantity of material or by run time at a set flow rate.\n\nIf a disturbance occurs, engineers use the residence time to work out which product passed through at that moment and divert only that part.',
            'Experts argue whether converting to continuous pays. Suppliers point to smaller equipment and steadier quality; plant managers point to start-up losses and the skills needed. The answer depends on volume per product and the number of changes.\n\nA typical failure: a business case that counts the equipment but not the interface and start-up losses. A sharp question: “How many kg do we lose per start-up and per changeover, and how many per year?”',
          ],
          why: [
            'Without a fixed batch you must define yourself which piece of product belongs to which time. After a disturbance you then see which part of the flow was hit and divert only that part.',
            'A business case counts what you buy, and that is the equipment. The loss at changes and starts is spread over the year and appears on no quote, so it is easily forgotten.',
          ],
          simpler: [
            'Think of a river into which someone dumps pollution. You know when it began, and from the flow speed you know where the pollution is now. So you close off only that stretch of water, not the whole river.',
            'Think of buying a fridge by looking only at the price. Electricity use and repairs are not on the invoice, but they do come later. A business case that counts only the equipment makes the same mistake.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “Every flavour change pushes one and a half hold-ups down the drain. Plan in campaigns.”',
      recall: [
        {
          q: 'A continuous line with a hold-up of 1,200 litres changes product. About how much product goes to a lower grade at such a change?',
          why: 'The old product is pushed out, and where old and new meet a mixed zone forms. As a rule of thumb it is one to two times the hold-up.',
          options: [
            'Almost nothing, because a good changeover loses no product',
            'About a tenth of the hold-up, so 120 litres',
            'Roughly one to two times the hold-up: 1,200 to 2,400 litres',
            'More than five times the hold-up, because everything must be flushed out first',
          ],
          answer: 'Roughly one to two times the hold-up: 1,200 to 2,400 litres',
        },
        {
          q: 'A continuous spray dryer needs 2.5 hours after each start to reach steady state, and makes off-spec powder meanwhile. Which change cuts these start-up losses most?',
          options: [
            'Switching the dryer off at night to save energy',
            'Adding a second, smaller buffer tank after the dryer',
            'Longer campaigns, so the dryer starts less often',
            'Planning more, smaller product changes to keep stocks low',
          ],
          answer: 'Longer campaigns, so the dryer starts less often',
          why: 'Every start costs about 2.5 hours of off-spec powder, so the number of starts drives the loss. A longer campaign means fewer starts and changes, at the price of more stock of each product.',
        },
        {
          q: 'How can a continuous pharma process define a batch, according to the guideline ICH Q13?',
          options: [
            'As the contents of one vessel, just as in batch production',
            'By the average residence time of the product in the plant',
            'It cannot: under the guideline a continuous process has no batches',
            'By a quantity of material or by run time at a set flow',
          ],
          answer: 'By a quantity of material or by run time at a set flow',
          why: 'ICH Q13 lets a continuous process define a batch by the quantity of input or output, or by run time at a defined mass flow, so lots can still be traced and released.',
        },
        {
          q: 'A plant is considering a new continuous line. For which of these products would you build one rather than a batch line?',
          options: [
            'One milk powder at 30,000 tonnes a year, few recipe changes',
            'Forty specialty coatings of just a few tonnes per product a year',
            'A new drug in clinical trials, made in small lots for testing',
            'Seasonal sauces whose recipe changes after a few weeks',
          ],
          answer: 'One milk powder at 30,000 tonnes a year, few recipe changes',
          why: 'High volume and few changes keep start-up and interface losses small per tonne, which is where continuous pays.',
        },
      ],
      practice: [
        {
          q: 'A plant chooses between batch and continuous. Which of these favour continuous? Select all that apply.',
          kind: 'all',
          options: [
            'Strict traceability per lot',
            'A large volume of one product',
            'Many different recipes in small volumes',
            'Few product changes',
            'Starting and stopping often',
          ],
          answers: ['A large volume of one product', 'Few product changes'],
          why: 'Continuous pays at high volume and few changes. Many recipes and strict lot traceability favour batch, and starting and stopping often is exactly what a continuous plant pays most for.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'A run of the same products before the next change is called a ___.',
          accept: ['campaign'],
          choices: ['campaign', 'batch', 'cycle', 'recipe'],
          why: 'A campaign is a run of the same or similar products one after another, so the line changes or stops less often.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy ingredients client. A supplier proposes to replace three batch mixers with one continuous mixing line, and the business case shows 30% less equipment cost.',
        ask: 'What do you ask before the case goes to the board?',
        model: 'How many products and changes per week would the continuous line run, and how big is its hold-up? How much product would go to a lower grade per change and per start-up, and is that in the case? How would we define and trace a lot? And could campaigns keep the number of changes low without blowing up our stock?',
        rubric: [
          'Asks for the number of changes and the hold-up of the new line',
          'Wants interface and start-up losses counted in the business case',
          'Raises lot definition and the campaign versus stock trade-off',
        ],
      },
      sayIt: 'Explain to a commercial manager in 60 seconds why a continuous line loses product at every changeover and start-up.',
      terms: [
        {
          term: 'Hold-up',
          def: 'The amount of product inside the equipment at any moment: in pipes, tanks and heat exchangers.',
        },
        {
          term: 'Product interface',
          def: 'The zone of mixed product where one product meets the next at a changeover; it is downgraded or lost.',
        },
        {
          term: 'Start-up loss',
          def: 'Off-spec product made while a continuous unit works up to steady state after a start.',
        },
        {
          term: 'Campaign',
          def: 'A run of the same or similar products before the next change or stop, to cut changeover and start-up losses.',
        },
      ],
    },
    {
      id: 'eng.process.variables',
      gist: 'Ask for every measurement what the meter really shows, such as gauge or absolute pressure, volume flow or mass flow.',
      title: 'Pressure, flow, level and temperature',
      pre: [
        {
          q: 'A pressure gauge on a tank under vacuum reads −0.4 bar. Like almost all gauges, it shows pressure relative to the air around it. The plant is at sea level, where the air presses about 1 bar. What is the absolute pressure inside, roughly?',
          options: [
            '−0.4 bar, the same',
            'About 0.4 bar',
            'About 0.6 bar',
            'About 1.4 bar',
          ],
          answer: 'About 0.6 bar',
          why: 'Absolute pressure = gauge pressure + about 1 bar of atmospheric pressure = −0.4 + 1 = about 0.6 bar. A negative gauge reading means below the outside air, not below zero.',
        },
      ],
      parts: [
        {
          id: 'pressure',
          title: 'Gauge and absolute pressure',
          teach: [
            'Four variables run most process plants: pressure, temperature, flow and level. Pressure is force per area, in bar (or kPa; psi on American equipment). Gauge pressure, written bar(g), is measured relative to the air around you; absolute pressure, bar(a), relative to a perfect vacuum.\n\nAt sea level the air itself presses about 1 bar, so absolute = gauge + about 1 bar. A vacuum shows as a negative gauge pressure or a low absolute one. When someone quotes a pressure, ask which.',
          ],
          why: [
            'Most gauges compare the pressure in the vessel with the air outside it. What they show is therefore a difference. Only when you add the air pressure do you get the absolute pressure.',
          ],
          simpler: [
            'Think of a tyre pressure gauge. A flat tyre reads zero, yet there is plain air in it, at the pressure of the outside air. The gauge shows only the difference from outside. The real pressure is that number plus the air pressure.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'massflow',
          title: 'Volume or mass',
          teach: [
            'Flow is volume per time (m³/h, litres per minute) or mass per time (kg/h, tonnes per hour). Mass flow = volume flow × density, the mass of one cubic metre.\n\nWater is about 1,000 kg/m³, so 1 m³/h of water is about 1,000 kg/h; a syrup of 1,250 kg/m³ gives 1,250 kg/h. Recipes and balances work in kilograms, so ask what a meter really shows: volume or mass.',
          ],
          why: [
            'A meter can only measure what it physically sees pass: a volume per time, or a speed. Mass is volume times the weight of one cubic metre, so without that density you do not know the mass.',
          ],
          simpler: [
            'Think of a sack of potatoes and a sack of feathers of the same size. The volume is the same, the weight is not. If you want to know how many kilograms are in a sack, you must know how heavy the stuff is per sack.',
          ],
          ask: ['r1'],
        },
        {
          id: 'meters',
          title: 'Which flow meter?',
          teach: [
            'Common flow meters. A magnetic meter measures the speed of a liquid that conducts electricity, so it fails on very pure water or oil. A Coriolis meter vibrates a tube and reads the twist the flowing mass causes: it gives mass flow directly, to about 0.1%, but costs thousands of euros. Vortex and differential pressure meters read speed or pressure loss at a restriction.\n\nA meter is only as good as its last calibration: the check against a known reference.',
          ],
          why: [
            'Every flow meter uses a different physical effect. A magnetic meter needs a liquid that conducts electricity, a Coriolis meter feels the mass in the vibration. The effect decides what the meter can do and where it fails.',
          ],
          simpler: [
            'Think of a kitchen scale and a measuring jug. The scale measures weight directly, the jug only volume. Every meter has its own way and its own trap, and a scale that is not set up gives a wrong number.',
          ],
          ask: ['r2'],
        },
        {
          id: 'leveltemp',
          title: 'Level and temperature',
          teach: [
            'Level is measured with a pressure sensor at the bottom, radar from the top, or a float.\n\nA pressure sensor really measures the weight of the liquid column above it. If the density differs from what it was set up for, the height reading is off, though the mass it implies is still right. Foam can fool a radar, and sticky product can jam a float. When a level reads oddly, ask what principle the meter uses.',
            'Temperature: a difference of 1 °C equals 1 K (kelvin, the scale that starts at absolute zero), so heat sums with differences can use °C.\n\nMost sensors are a Pt100, a platinum resistor accurate to a few tenths of a degree at normal process temperatures, or a thermocouple, two different metals joined at the tip: wider range, less accurate. The sensor sits in a thermowell, a metal pocket. In a slow-flowing pipe it can lag the real temperature by minutes, so the control system reacts late.',
          ],
          why: [
            'A pressure sensor at the bottom feels how heavy the column above it is. A heavier liquid presses harder at the same height, so the meter cannot tell height from weight without the density.',
            'A sensor measures its own temperature, and that must first become the temperature of the product. That happens through the sleeve and takes time, especially when little product passes to give up heat.',
          ],
          simpler: [
            'Think of a diver who feels the pressure on the ears under water. The pressure tells how deep the diver is, but only if you know how heavy the water is. In salt water the same depth presses harder than in fresh water.',
            'Think of a fever thermometer under your tongue. You have to wait before the number is right. In cold air it takes longer. A sensor in a pipe with little flow takes just as long.',
          ],
          example: {
            kind: 'worked',
            text: 'A tank has a level meter that works on pressure at the bottom, set up for water (1,000 kg/m³). It now holds syrup of 1,250 kg/m³ to a real height of 2.0 m.\n\nSyrup is 1.25 times as heavy as water, so it presses 1.25 times as hard on the bottom. The meter thinks it is water and so reads 1.25 × 2.0 = 2.5 m. The screen shows 2.5 m while the real level is 2.0 m, so the high-level alarm may trip early and the tank looks fuller than it is.\n\nThe mass the meter implies is still correct, because the pressure at the bottom is the weight of the contents per square metre. The fix: enter the right density, or read the tank in kg.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “That level transmitter (the level meter that sends its reading to the control room) is set up for water. With syrup it reads half a metre high, so don’t trust the alarm.”',
      recall: [
        {
          q: 'A pressure gauge on a steam line reads 6 bar(g), gauge pressure. The plant is at sea level, where atmospheric pressure is about 1 bar. What is the absolute pressure, in bar(a)?',
          number: 7,
          tolerance: 0.1,
          unit: 'bar(a)',
          why: 'Absolute = gauge + atmospheric = 6 + 1 = about 7 bar(a).',
        },
        {
          q: 'A flow meter shows 12 m³ per hour of syrup. The recipe works in kilograms per hour. What else do you need to know the mass flow?',
          why: 'Mass flow is volume flow times density. Without the density it stays a volume, and a recipe works in kilograms.',
          options: [
            'The pressure in the pipe',
            'The viscosity of the syrup',
            'The density of the syrup',
            'The diameter of the pipe',
          ],
          answer: 'The density of the syrup',
        },
        {
          q: 'Which type of flow meter measures mass flow directly?',
          options: ['A magnetic flow meter', 'A Coriolis meter', 'A vortex meter', 'A float in a glass tube'],
          answer: 'A Coriolis meter',
          why: 'A Coriolis meter reads the twist that flowing mass causes in a vibrating tube; the others measure speed or volume and need the density to give mass.',
        },
        {
          q: 'A product is heated from 20 °C to 80 °C. What is the temperature difference, in kelvin?',
          options: ['60 K', '333 K', '353 K', '80 K'],
          answer: '60 K',
          why: 'A difference of 1 °C equals 1 K, so a 60 °C rise is a 60 K rise. (353 K is the end temperature itself on the kelvin scale.)',
        },
      ],
      practice: [
        {
          q: 'A pressure gauge shows gauge pressure. Which statements about pressure are true? Select all that apply.',
          kind: 'all',
          options: [
            'At sea level the absolute pressure is lower than the gauge pressure',
            'Gauge pressure is measured against the outside air',
            'Gauge pressure and absolute pressure are the same number at sea level',
            'Absolute pressure is measured against a full vacuum',
            'A vacuum shows as a negative gauge pressure',
          ],
          answers: [
            'Gauge pressure is measured against the outside air',
            'Absolute pressure is measured against a full vacuum',
            'A vacuum shows as a negative gauge pressure',
          ],
          why: 'Gauge pressure is the difference from the outside air, absolute pressure the difference from vacuum. Below the outside air the gauge pressure turns negative. At sea level the absolute pressure is about 1 bar higher than the gauge pressure.',
        },
        {
          q: 'Each level and temperature meter has a weak spot. Match the meter with its weak spot.',
          kind: 'match',
          pairs: [
            ['Pressure sensor at the bottom', 'A different density than set gives a wrong height'],
            ['Radar from above', 'Foam can fool it'],
            ['Float', 'Sticky product makes it stick'],
            ['Sensor in a pipe with little flow', 'The reading runs minutes behind'],
          ],
          why: 'Each meter has its own working principle and so its own error: the pressure sensor feels weight, the radar bounces back, the float moves along and the sensor must warm up first.',
        },
      ],
      situation: {
        scene: 'You’re at a soft-drink client. Syrup batches come out about 3% low on sugar content, again and again. The recipe adds sugar by weight on a scale and water through a flow meter that adds up cubic metres.',
        ask: 'What do you ask?',
        model: 'What kind of flow meter is on the water, and when was it last calibrated against a reference? It counts volume: is the recipe written in volume or in kg, and at what temperature is the water? Does anything else add water, such as rinse water or a line flush into the batch? And how is the sugar content measured: same lab method and temperature every time?',
        rubric: [
          'Asks about the meter type and its calibration',
          'Separates volume from mass and checks density or temperature',
          'Looks for hidden extra streams and checks the measurement of the result',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds why “bar” and “cubic metres per hour” always need a second question.',
      terms: [
        {
          term: 'Gauge pressure',
          def: 'Pressure relative to the surrounding air, written bar(g); what most gauges show.',
        },
        {
          term: 'Absolute pressure',
          def: 'Pressure relative to a perfect vacuum, written bar(a); about 1 bar above gauge pressure at sea level.',
        },
        {
          term: 'Mass flow',
          def: 'Kilograms per unit of time: volume flow × density.',
        },
        {
          term: 'Coriolis meter',
          def: 'A flow meter that measures mass flow directly from the twist in a vibrating tube; accurate and widely used for dosing.',
        },
        {
          term: 'Pt100',
          def: 'A common, accurate temperature sensor: a platinum resistor of 100 ohm at 0 °C.',
        },
      ],
    },
    {
      id: 'eng.process.loops',
      gist: 'A loop with much dead time reacts too late and swings, so operators put it in manual; find the cause, often hardware.',
      title: 'Control loops: fast, slow and late',
      pre: [
        {
          q: 'A temperature sensor sits 30 metres downstream of the steam valve that heats a product. What is the main effect on control?',
          options: [
            'The sensor reads several degrees too high all the time',
            'The steam valve wears out a lot faster than it normally would',
            'The controller sees each change late and tends to overreact',
            'Nothing: the distance does not matter for control',
          ],
          answer: 'The controller sees each change late and tends to overreact',
          why: 'Product needs time to travel to the sensor. Until it arrives, the controller sees no effect and keeps pushing, so it overshoots.',
        },
      ],
      parts: [
        {
          id: 'loop',
          title: 'A control loop and its speed',
          teach: [
            'Process plants run on hundreds of control loops. A control loop measures a variable, compares it with the setpoint (the value you want) and moves a final element to correct it: a control valve, or the speed of a pump.\n\nThe controller that does this is usually a PID controller: it looks at the deviation, how long it lasts and how fast it changes, and decides how far to move the valve. This lesson is about why loops behave so differently, and what that means for operators and output.',
            'Loops differ in speed. A flow loop reacts in seconds. A pressure loop is usually fast too. A temperature loop on a large jacketed vessel takes many minutes, because a lot of mass has to warm up.\n\nThe time constant describes that: the time a variable needs to make about 63% of its final change after a step. Level loops are a special case: on a buffer tank they should be slow on purpose.',
          ],
          why: [
            'A control loop is a feedback loop: measure, compare, correct. It can only correct on what it sees, so whatever it sees late or wrongly, it corrects wrongly.',
            'A variable only changes once enough energy or mass has moved. A large vessel with much content needs a lot of heat before the temperature moves, a flow has changed as soon as the valve moves.',
          ],
          simpler: [
            'Think of cycling at a steady speed. You look at the display, see you are too slow and pedal harder. You keep looking and adjusting. A control loop does the same: measure, compare with the target, and adjust the valve.',
            'Think of a bucket of water and a swimming pool. The bucket is warmed up in no time, the pool takes days. The more water has to warm up, the slower the temperature responds. A large jacketed vessel is such a pool, a flow is the bucket.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'deadtime',
          title: 'Dead time',
          teach: [
            'Dead time is worse than slowness: the delay before the measurement sees anything at all. In a pipe it is transport delay: pipe volume between the valve and the sensor divided by the flow. Sixty litres of pipe at 1 litre per second gives 60 seconds.\n\nDuring that minute the controller sees nothing and keeps pushing, then overshoots. Control engineers say that when dead time is large compared with the time constant, a loop must be tuned slower; there is no single agreed limit.',
          ],
          why: [
            'While the effect of the valve is still on its way, the sensor sees nothing. The controller reads that as nothing happening, so it pushes harder. When the effect arrives, it is too much.',
          ],
          simpler: [
            'Think of a shower with a long pipe. You turn the tap open, but the hot water only arrives after a while. If you keep turning in the meantime, it gets too hot soon. That is how a controller overshoots when the sensor is far away.',
          ],
          example: {
            kind: 'worked',
            text: 'A heat exchanger heats a sauce with steam. The temperature sensor sits 30 metres further along a pipe that holds 2 litres per metre: 60 litres between the exchanger and the sensor. At 3.6 m³ per hour, which is 1 litre per second, the dead time is 60 / 1 = 60 seconds.\n\nThe controller opens the steam valve and sees nothing for a full minute, so it opens further, and the temperature overshoots. Operators complain the loop “hunts”, swinging up and down, and put it in manual.\n\nMoving the sensor to 2 metres after the exchanger cuts the pipe volume to 4 litres: a dead time of 4 seconds. At night the flow halves to 0.5 litres per second, and the old dead time would have doubled to 120 seconds. That is why a loop tuned by day can hunt at night.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'manual',
          title: 'Manual mode and hardware',
          teach: [
            'When a loop oscillates, operators put it in manual mode: the controller stops acting and the operator sets the valve by hand. That works for a shift, then becomes permanent.\n\nIn a survey of about 26,000 PID loops (Desborough and Miller, Honeywell, 2002), only about a third performed well, and 36% were effectively not controlling: in manual or stuck at a limit for over 30% of the time. Loops in manual move variation onto people.',
            'Common causes are physical, not software: a sticking valve, a valve far too big that works almost closed, a sensor in the wrong place, or a flow that halves at night so the dead time doubles.\n\nExperts argue whether to retune or fix the hardware first; most start with the valve. A sharp question: “How many of the loops on this screen are in manual, and why?”',
          ],
          why: [
            'In manual the controller is no longer in the loop, so there is no feedback. Disturbances pass unhindered until a person steps in. The variation does not go away, it moves to the operator.',
            'A controller can only steer through what the valve and the sensor do. A valve that sticks moves in jumps, and one that is too big turns a small step into a large change. No tuning makes up for that.',
          ],
          simpler: [
            'Think of an automatic door that keeps jamming, so someone stands next to it to open the door by hand. That solves today, but from now on someone has to stand there. Manual mode moves the work onto people in the same way.',
            'Think of a guitar that sounds out of tune. You can turn the tuning pegs endlessly, but if there is a crack in the body, it never works. With a control loop the problem is often in the hardware too, not in the tuning.',
          ],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “That loop isn’t badly tuned, the sensor is thirty metres away. Move the sensor before you touch the PID.”',
      recall: [
        {
          q: 'The sensor of a temperature loop sits far downstream of the steam valve in the pipe. What is the dead time of that loop?',
          why: 'Dead time is the delay before the measurement sees anything, here the travel time of product between valve and sensor. The time constant is something else: the time to make 63% of the change.',
          options: [
            'The time the steam valve needs to open fully',
            'The time the product needs to travel from the valve to the sensor',
            'The time the temperature needs to make 63% of its final change',
            'The time the operator keeps the loop in manual mode',
          ],
          answer: 'The time the product needs to travel from the valve to the sensor',
        },
        {
          q: 'A control engineer says a loop has a dead time that is large compared with its time constant. What does that mean for how you tune it?',
          options: [
            'It can be tuned as aggressively as any loop without dead time',
            'It needs a bigger valve, because the product reacts too slowly',
            'It does not matter: dead time and time constant mean the same',
            'It must be tuned slower, or it will overshoot and swing',
          ],
          answer: 'It must be tuned slower, or it will overshoot and swing',
          why: 'While the effect of a move is still on its way, a fast controller keeps pushing and then overshoots. Tuning slower gives the delay time to show before the next move.',
        },
        {
          q: 'Which loop is usually the slowest?',
          options: [
            'The flow loop on a dosing pump for a liquid',
            'The pressure loop on a long compressed air line',
            'The temperature loop of a large jacketed vessel',
            'The steam pressure loop for a small heat exchanger',
          ],
          answer: 'The temperature loop of a large jacketed vessel',
          why: 'Heating a large mass through a jacket takes minutes, so its time constant is long. Flow and pressure react in seconds.',
        },
        {
          q: 'On a tour you see that a third of the control loops on the screen are in manual. What do you ask first?',
          options: [
            'Why each loop went to manual: oscillation, a sticking valve, a bad sensor',
            'Whether the operators need extra training in working all the valves by hand',
            'Whether the whole control system can be replaced by a newer brand',
            'Whether the loops can simply stay in manual as long as nobody complains',
          ],
          answer: 'Why each loop went to manual: oscillation, a sticking valve, a bad sensor',
          why: 'A loop goes to manual for a reason, usually hardware or tuning. Fixing that cause gets it back into automatic and takes the variation off the operators.',
        },
      ],
      practice: [
        {
          q: 'Match each loop with how fast it usually responds.',
          kind: 'match',
          pairs: [
            ['Flow loop', 'In seconds'],
            ['Pressure loop', 'Usually fast too'],
            ['Temperature loop of a large jacketed vessel', 'In many minutes'],
            ['Level loop on a buffer tank', 'Deliberately slow, to smooth swings'],
          ],
          why: 'The more mass has to heat up or fill, the slower the loop. A buffer tank wants to be slow, so that it absorbs shocks.',
        },
        {
          q: 'A loop oscillates and sits in manual mode. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'See that the loop is in manual mode',
            'Ask why it went to manual',
            'Check the valve, the sensor position and the dead time',
            'Only then retune the controller',
          ],
          why: 'The cause first: a sticking valve, an oversized valve or a sensor in the wrong place. A new tuning on faulty hardware solves nothing.',
        },
      ],
      situation: {
        scene: 'You’re at a chocolate maker. The tempering line, where chocolate is cooled and reheated very precisely, makes off-spec bars on the night shift. The day shift says the night shift “fiddles with the controls”.',
        ask: 'What do you ask before blaming the night shift?',
        model: 'Do we run a different flow at night, and what does that do to the dead time between the heater and the temperature sensor? Are any of the temperature loops in manual at night, and why? Is there a sticking valve or a sensor that reacts late? Can we put the day and night trends next to each other?',
        rubric: [
          'Links a lower night flow to a longer dead time',
          'Asks which loops are in manual and why',
          'Wants trends from day and night side by side before judging people',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a temperature loop with a sensor far downstream keeps swinging.',
      terms: [
        {
          term: 'Control loop',
          def: 'Measure a variable, compare it with the setpoint and move a valve or pump speed to correct it, over and over.',
        },
        {
          term: 'Final element',
          def: 'The part that acts on the process in a loop: usually a control valve or a pump speed drive.',
        },
        {
          term: 'Time constant',
          def: 'The time a variable needs to make about 63% of its final change after a step.',
        },
        {
          term: 'Dead time',
          def: 'The delay before a measurement shows any effect; in a pipe, pipe volume divided by flow.',
        },
        {
          term: 'Manual mode',
          def: 'The controller no longer acts; an operator sets the valve or speed by hand.',
        },
      ],
    },
    {
      id: 'eng.process.strategies',
      gist: 'Cascade and feedforward remove a disturbance before the product suffers from it; a cascade with its inner loop in manual does nothing.',
      title: 'Cascade, ratio and feedforward control',
      pre: [
        {
          q: 'A soft-drink line doses syrup into water. The water flow varies by up to 10%. What keeps the drink at the right sweetness best?',
          options: [
            'A fixed syrup flow, set to the average water flow',
            'A larger syrup tank, so the syrup dosing itself stays steady',
            'Operators adjusting the syrup by hand from the screen',
            'A syrup flow that follows the measured water flow',
          ],
          answer: 'A syrup flow that follows the measured water flow',
          why: 'If the syrup setpoint is the water flow times the recipe ratio, the mix stays right whatever the water flow does.',
        },
      ],
      parts: [
        {
          id: 'cascade',
          title: 'Cascade: two loops',
          teach: [
            'One loop per variable is often not enough. Cascade control stacks two loops. The outer loop, for example product temperature in a reactor, does not move the valve itself; it sets the setpoint of a fast inner loop, for example jacket temperature or steam flow.\n\nThe inner loop removes disturbances, such as a dip in steam pressure, before they reach the product. A common guideline is that the inner loop should be several times faster than the outer one.',
          ],
          why: [
            'A disturbance in the steam reaches the inner loop sooner than the product. That fast loop therefore corrects it already, before the slow outer loop notices anything.',
          ],
          simpler: [
            'Think of a manager who gives a target to a team leader, who handles the details on the shop floor. If something goes wrong along the way, the team leader steps in immediately. The manager notices nothing, because the problem is already solved.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ratio',
          title: 'Ratio control',
          teach: [
            'Ratio control keeps two streams in a fixed proportion: syrup to water, cream to milk, a chemical to waste water.\n\nThe main stream is the wild flow: you measure it but do not control it here. The controller multiplies it by the recipe ratio and uses the result as the setpoint of the dosing flow. If the wild flow drops by 10%, the dosing drops by 10% too, automatically.',
            'Feedback waits for an error before it acts. Feedforward measures a disturbance and acts before the product is affected.\n\nExample: the feed flow to a heater rises by 20%. Feedforward raises the steam by about 20% straight away, instead of waiting for the temperature to drop. It needs a model of how much to correct, and is almost always combined with feedback, which trims what the model gets wrong.',
          ],
          why: [
            'When the main flow changes, the dose needed changes in proportion. By working the setpoint out from that flow, the dose follows directly, without the product first having to deviate.',
            'Feedback only knows something is wrong once the product already deviates. Whoever measures the disturbance can correct while the product is still good. For that the model must be right.',
          ],
          simpler: [
            'Think of mixing cement. There is a fixed ratio of sand and cement. If you scoop more sand, you must also take more cement. With ratio control that happens by itself: the dose follows the flow you measure.',
            'Think of putting on a jacket when you see the clouds coming, instead of when you are already wet. Feedforward acts on what is coming. Feedback is putting on the jacket after it is already raining.',
          ],
          example: {
            kind: 'faded',
            text: 'A soft-drink line mixes syrup and water in a ratio of 1 : 5.5 by volume. The water flow is the wild flow, measured at 22 m³ per hour. The ratio station sets the syrup setpoint to 22 divided by 5.5, so 4 m³ per hour.\n\nThen another line starts on the same water supply, and the water flow dips by 10% to 19.8 m³ per hour. The ratio station then sets the syrup setpoint to 3.6 m³ per hour.',
            ask: 'What would have happened to the mix if the syrup had stayed at a fixed 4 m³ per hour? And why does ratio control keep the mix right?',
            reveal: 'A fixed 4 m³ per hour would give 19.8 / 4 = 4.95 parts water per part syrup: a ratio of 1 : 4.95. That is about 11% more syrup per litre of water than the recipe, so the drink is too sweet, and costs more syrup, until someone notices.\n\nRatio control works the setpoint out again and again from the measured wild flow: 19.8 / 5.5 = 3.6 m³ per hour. So the mix stays 1 : 5.5, by itself.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'split',
          title: 'Split range: two valves',
          teach: [
            'Split range lets one controller drive two valves. On a vessel that must be heated and cooled, the output from 0 to 50% may move the cooling valve from fully open to closed, and from 50 to 100% the steam valve from closed to fully open.\n\nThe split point must be set so both valves are never open at once; otherwise you heat and cool at the same time and pay for both.',
          ],
          why: [
            'A thermostat dial with zero in the middle operates cooling and heating with one movement. If you split the controller output over two valves like that, only one controller is needed.',
          ],
          simpler: [
            'Think of an air conditioner with one dial: left for cooling, right for heating, middle for off. If cooling and heating are on at the same time, the system works against itself and you pay for both.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'fail',
          title: 'Where it goes wrong',
          teach: [
            'These structures fail in typical ways. A cascade whose inner loop is in manual does nothing at all. Feedforward with a wrong model makes things worse than feedback alone. And sometimes engineers build complex control around a problem a better valve would solve.\n\nA sharp question for any control structure: “Which disturbance does this remove, and is every inner loop actually in automatic?”',
          ],
          why: [
            'A cascade passes its order to the inner loop. If that is in manual, it does not listen. A model that is wrong corrects in the wrong direction, and then feedback alone is better.',
          ],
          simpler: [
            'Think of a route planner with outdated maps. Its advice is wrong, and whoever follows it blindly ends up worse off than someone who follows the road signs. Feedforward with a wrong model is worse than feedback alone in the same way.',
          ],
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “Put the syrup on ratio to the water. Then a dip in water pressure doesn’t end up in the bottle.”',
      recall: [
        {
          q: 'A reactor has cascade control on product temperature, but the inner jacket temperature loop is in manual mode. What does the cascade then do?',
          why: 'The outer loop only gives a setpoint to the inner loop. If that is in manual, it ignores it, and nothing changes at the valve.',
          options: [
            'It keeps working: the outer loop controls the product directly',
            'It does nothing: the order of the outer loop arrives nowhere',
            'It works more slowly, but the product stays on temperature',
            'It switches itself back to ordinary feedback',
          ],
          answer: 'It does nothing: the order of the outer loop arrives nowhere',
        },
        {
          q: 'A jacketed reactor uses cascade control on product temperature. Which loop is the inner loop?',
          options: [
            'The product temperature loop inside the reactor',
            'The pressure loop on the vent line of the reactor',
            'The jacket temperature or steam flow loop',
            'The level loop of the reactor and its feed tank',
          ],
          answer: 'The jacket temperature or steam flow loop',
          why: 'The outer loop, product temperature, sets the setpoint of the fast inner loop on the jacket or the steam, which catches disturbances first.',
        },
        {
          q: 'An operator asks why you add feedforward to a loop that already has feedback. What is the main advantage?',
          options: [
            'It needs no model of the process, so it is simple to set up',
            'It makes the feedback loop redundant, so that can be switched off',
            'It keeps working even if the sensor on the disturbance fails',
            'It acts on a disturbance before the product is affected',
          ],
          answer: 'It acts on a disturbance before the product is affected',
          why: 'Feedforward measures the disturbance and corrects at once; feedback waits until an error shows up in the product.',
        },
        {
          q: 'A split-range controller drives a cooling valve with output 0 to 50% (open at 0%, closed at 50%) and a steam valve with output 50 to 100% (closed at 50%, fully open at 100%). The output is 80%. What is happening?',
          options: [
            'The cooling valve is closed and the steam valve is partly open',
            'Both valves are open at once, so you heat and cool together',
            'The cooling valve is fully open and the steam valve is shut',
            'The steam valve is fully open and the cooling valve partly open',
          ],
          answer: 'The cooling valve is closed and the steam valve is partly open',
          why: 'From 0 to 50% only the cooling valve moves; from 50 to 100% only the steam valve moves. At 80% the cooling valve is closed and the steam valve is partly open.',
        },
      ],
      practice: [
        {
          q: 'Match each control structure with what it does.',
          kind: 'match',
          pairs: [
            ['Cascade', 'An outer loop gives the setpoint to a fast inner loop'],
            ['Ratio control', 'Keeping two streams in a fixed proportion'],
            ['Feedforward', 'Measuring a disturbance and acting before the product deviates'],
            ['Feedback', 'Waiting for a deviation before acting'],
          ],
          why: 'Cascade stacks loops, ratio links streams, feedforward looks ahead and feedback reacts afterwards.',
        },
        {
          q: 'A vessel is heated and cooled by one controller. Which statements about split range are true? Select all that apply.',
          kind: 'all',
          options: [
            'One controller drives two valves',
            'Two controllers are needed, one per valve',
            'The output is divided over the two valves',
            'Both valves may be fully open at the same time',
            'The split point keeps the valves from being open together',
          ],
          answers: [
            'One controller drives two valves',
            'The output is divided over the two valves',
            'The split point keeps the valves from being open together',
          ],
          why: 'In split range one controller divides its output over two valves, and the split point keeps them out of each other’s way. Heating and cooling at once is waste.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. Reactor temperature swings by several degrees whenever the site’s steam pressure dips, which happens when the boiler house switches burners. The control engineer proposes an expensive advanced control package.',
        ask: 'What do you ask first?',
        model: 'Does the temperature loop move the steam valve directly, or is there an inner loop on steam flow or jacket temperature? If there is a cascade, is the inner loop in automatic and tuned? Could a steam flow loop, or feedforward from the steam pressure, catch the dips before the product sees them, at a fraction of the cost? And is the steam valve itself in good shape?',
        rubric: [
          'Asks whether a cascade with an inner steam or jacket loop exists',
          'Checks that inner loops are in automatic and tuned',
          'Proposes the simpler structure, cascade or feedforward, before the package',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds what cascade and ratio control do, with one example each.',
      terms: [
        {
          term: 'Cascade control',
          def: 'Two stacked loops: the outer loop sets the setpoint of a faster inner loop that catches disturbances first.',
        },
        {
          term: 'Ratio control',
          def: 'Keeping one flow in a fixed proportion to another by multiplying the measured flow by a ratio.',
        },
        {
          term: 'Wild flow',
          def: 'In ratio control, the main flow that is measured but not controlled by this loop.',
        },
        {
          term: 'Feedforward',
          def: 'Measuring a disturbance and correcting before it affects the product, usually combined with feedback.',
        },
        {
          term: 'Split range',
          def: 'One controller output driving two valves in turn, for example cooling at low output and heating at high output.',
        },
      ],
    },
    {
      id: 'eng.process.variability',
      gist: 'First reduce the variability, then move the setpoint closer to the limit (often limit − 3 × standard deviation); only the shift earns money.',
      title: 'Less variation, closer to the limit',
      pre: [
        {
          q: 'A dryer’s product may contain at most 4.0% moisture. Better control halves the spread of the moisture. Where does the money come from?',
          options: [
            'From the lower energy use of the new control system',
            'From fewer operators needed to keep an eye on the dryer',
            'From less wear on the dryer, its fans and its burners over the years',
            'From aiming closer to 4.0%, so more water sells as product',
          ],
          answer: 'From aiming closer to 4.0%, so more water sells as product',
          why: 'With less spread you can aim closer to the limit without breaking it. The extra moisture is sold at the price of powder.',
        },
      ],
      parts: [
        {
          id: 'squeeze',
          title: 'First squeeze, then shift',
          teach: [
            'Better control only pays when someone moves the target. First you reduce variability, the spread of a variable around its average. Then you move the setpoint closer to the limit. Practitioners call this squeeze and shift; control specialists stress that the money only appears with the shift.\n\nThe target sits a safety distance from the limit, often three standard deviations: setpoint = limit − 3 × standard deviation. A smaller spread means a smaller distance.',
          ],
          why: [
            'Less spread means the product stays closer around the average. So the average fits closer to the limit without much product going over it. The room comes from squeezing, the money from shifting.',
          ],
          simpler: [
            'Think of a marksman at a target. The more precise the shooter, the closer to the edge of the bullseye they can aim without missing. First become more precise, only then aim closer to the edge.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'giveaway',
          title: 'Giveaway',
          teach: [
            'Giveaway is product you give away for free: a bag filled above its label weight, powder drier than it needs to be, protein above the spec. It never shows in a scrap report, because the product is good.\n\nSome overfill is needed: EU rules for packed goods (the ℮-mark) require the average to be at least the label weight. Example: a filler that averages 1,015 g on a 1,000 g label gives away 15 g per bag. At 50,000 bags a day that is 750 kg a day.',
          ],
          why: [
            'A bag that is slightly too full meets the requirements and is therefore rejected nowhere. Only when you compare what is inside with what is on the label do you see that something disappears with every bag.',
          ],
          simpler: [
            'Think of a barman who always pours beer slightly too full. Every glass is fine, so nobody complains. Still, every evening beer disappears into glasses that you never charge for. It appears on no report.',
          ],
          ask: ['r1'],
        },
        {
          id: 'base',
          title: 'The base layer and alarms',
          teach: [
            'Where does the spread come from? Often from the base layer: valves, sensors and tuning. In the Honeywell survey of about 26,000 PID loops (Desborough and Miller, 2002), only about a third performed well; 36% were in manual or stuck at a limit for over 30% of the time.\n\nA loop audit is therefore often the cheapest start. Model predictive control (MPC), software that steers several variables at once with a process model, comes after the base layer works.',
            'Alarms are part of control too. An operator who gets an alarm every minute stops reading them. The guideline EEMUA 191 treats about one alarm per 10 minutes per operator in normal running as very likely acceptable.\n\nAn alarm flood starts when more than 10 alarms arrive in 10 minutes. In a flood the important alarm drowns: before the 1994 explosion at the Milford Haven refinery, two operators faced 275 alarms in the last 11 minutes.',
          ],
          why: [
            'A controller cannot work better than the valve and sensor it drives. Only when those are right can a smarter model add something. So improve the basics first.',
            'An operator’s attention is limited. If more alarms arrive than they can read, they start ignoring them. One fault also triggers a series of follow-on alarms, among which the important one drowns.',
          ],
          simpler: [
            'Think of a hi-fi set with an expensive amplifier and a crackling speaker cable. Clever settings do not remove the crackle. Replace the cable first, then tune. Control loops work like that: valves and sensors first, smart software after.',
            'Think of a smoke detector that goes off at every meal. After a while nobody pays attention, not even when there is a real fire. An operator with too many alarms reacts the same way: the important alarm is lost in the noise.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shift',
          title: 'Who moves the setpoint?',
          teach: [
            'Experts argue about MPC: vendors report large gains, but those figures come from their own case studies, and the gains vanish if the base loops are in manual. Others argue the biggest win is simply moving setpoints that operators keep far from limits “to be safe”.\n\nA typical failure: halving the spread and leaving the target where it was. A sharp question: “If we halve the variation, where does the setpoint go, and who decides?”',
          ],
          why: [
            'Whoever moves the setpoint takes a risk: if the limit is exceeded, the blame lands there. A wide margin costs nothing visible. That is why the target often stays far from the limit.',
          ],
          simpler: [
            'Think of someone who sets the alarm clock well too early to be safe. It costs nothing visible, but sleep is lost every morning. Whoever wants to set it later must take the risk that it goes wrong. That is why it stays this way.',
          ],
          example: {
            kind: 'faded',
            text: 'A milk powder dryer makes 2,000 kg of powder per hour, with at most 4.0% moisture allowed. The standard deviation of moisture is 0.25 percentage points, so the target is 4.0 − 3 × 0.25 = 3.25%.\n\nAfter fixing a sticking valve and adding feedforward on the feed, the standard deviation drops to 0.10. The new target is 4.0 − 3 × 0.10 = 3.70%. The same dry solids then make about 9.35 kg more powder per hour: roughly €168,000 a year at 6,000 running hours and €3 per kg.',
            ask: 'The spread is smaller, but the money is not there yet. What must happen before that €168,000 is really earned?',
            reveal: 'The target must really move to 3.70%. Operators often keep it lower “to be safe”, and without a decision to shift, the gain stays on paper.\n\nSo someone must decide that the setpoint goes up, and then check that the product stays within the limit. Repairing the valve was the start; shifting the target earns the money.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “We squeezed the spread months ago, but nobody shifted the setpoint. So far we’ve earned nothing.”',
      recall: [
        {
          q: 'A dryer aims at 4.4% moisture with a limit of 5.0%. Why does the plant not simply aim at 5.0%?',
          why: 'The moisture varies around the average. If the average aims at the limit, about half of the product sits above it. A distance of three standard deviations prevents that.',
          options: [
            'Because the dryer would then use more energy',
            'Because the measurement of the moisture would then have to be more accurate',
            'Because the spread would put about half of the product above the limit',
            'Because customers prefer drier product than the limit says',
          ],
          answer: 'Because the spread would put about half of the product above the limit',
        },
        {
          q: 'A filler averages 1,015 g per bag on a 1,000 g label. Why does the extra 15 g per bag not show up in the plant’s scrap report?',
          options: [
            'A scrap report counts product lost during cleaning',
            'The bags are good product, so the overfill is given away unseen',
            'The overfill is rework, which is booked on another report',
            'The 15 g is within the weighing error of the scale, so nobody counts it',
          ],
          answer: 'The bags are good product, so the overfill is given away unseen',
          why: 'Giveaway is good product handed out for free, so it never appears in a scrap report. At 15 g per bag and 50,000 bags a day that is 750 kg a day.',
        },
        {
          q: 'What alarm rate does the guideline EEMUA 191 treat as very likely acceptable for one operator in normal running?',
          options: [
            'About one alarm per minute',
            'About ten alarms per minute',
            'About one alarm per 10 minutes',
            'No more than one alarm per shift',
          ],
          answer: 'About one alarm per 10 minutes',
          why: 'EEMUA 191 treats about one alarm per 10 minutes as very likely acceptable; more than 10 in 10 minutes is a flood.',
        },
        {
          q: 'A vendor offers a model predictive control package and quotes large gains from its own case studies. On your site most of the base loops sit in manual. What do you expect?',
          options: [
            'Much of the promised gain will not appear while the base loops stay in manual',
            'The package switches the base loops back to automatic and delivers the full gain',
            'The gain grows, because loops in manual leave more variation to remove',
            'The gain depends on the vendor’s case studies and not on the plant',
          ],
          answer: 'Much of the promised gain will not appear while the base loops stay in manual',
          why: 'The package sends its moves to the base loops. A loop in manual ignores them, so little of the promised gain reaches the product.',
        },
      ],
      practice: [
        {
          q: 'Better control has to earn money. Put the steps in order.',
          kind: 'order',
          items: [
            'Find where the spread comes from',
            'Reduce the spread',
            'Move the setpoint closer to the limit',
            'Check that the product stays within the limit',
          ],
          why: 'First reduce the spread, because that gives the room. Then move the setpoint, because that gives the money, and finally check that the limit stays safe.',
        },
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Base layer', 'Valves, sensors and tuning of the loops'],
            ['Model predictive control', 'Software that steers several variables at once with a process model'],
            ['Alarm flood', 'So many alarms in a short time that the important one drowns'],
            ['Manual mode', 'The operator sets the valve without a controller'],
          ],
          why: 'The base layer must be right before model predictive control adds anything. An alarm flood and manual mode are signs that operators already have to do too much themselves.',
        },
      ],
      situation: {
        scene: 'You’re at a cheese maker. The brining and drying step gives cheeses with very variable moisture, and the plant aims far below the legal maximum “to be safe”. A vendor offers an MPC package for €400,000.',
        ask: 'What do you ask before the MPC decision?',
        model: 'How big is the spread of moisture now, and how far is the target from the limit? What would one tenth of a percent of moisture closer to the limit be worth per year? Have we checked the base loops, valves and sensors, and how many are in manual? And who will decide to move the target once the spread is smaller?',
        rubric: [
          'Asks for the spread and the distance between target and limit',
          'Puts a value on moving the target closer to the limit',
          'Checks the base layer and ownership of the setpoint before buying MPC',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds why less variation only pays when the setpoint moves.',
      terms: [
        {
          term: 'Variability',
          def: 'The spread of a process variable around its average, often given as a standard deviation.',
        },
        {
          term: 'Giveaway',
          def: 'Product given away for free by running above the spec: overfill, extra dryness, extra protein.',
        },
        {
          term: 'Squeeze and shift',
          def: 'First reduce the spread, then move the setpoint closer to the limit to earn the gain.',
        },
        {
          term: 'Model predictive control',
          def: 'MPC: software that steers several variables at once using a model of the process.',
        },
        {
          term: 'Alarm flood',
          def: 'More than 10 alarms in 10 minutes for one operator, so important alarms drown (EEMUA 191).',
        },
      ],
    },
    {
      id: 'eng.process.mass',
      gist: 'Mass is conserved: in = out + accumulation; a balance that does not close is a finding, and you calculate in mass, not volume.',
      title: 'Mass balance and yield',
      pre: [
        {
          q: 'An evaporator (a unit that boils off water) takes in 1,000 kg of juice with 12% dry matter, everything that is not water. It removes water until the concentrate has 60% dry matter. No dry matter is lost. How much concentrate comes out?',
          options: ['200 kg', '600 kg', '120 kg', '480 kg'],
          answer: '200 kg',
          why: 'The 120 kg of dry matter (12% of 1,000 kg) passes through untouched; 120 kg is 60% of 200 kg.',
        },
      ],
      parts: [
        {
          id: 'balance',
          title: 'A balance around a box',
          teach: [
            'Mass is conserved: what goes in comes out or stays inside. In formula: in = out + accumulation, where accumulation is what builds up inside, such as a tank that slowly fills. In a continuous plant at steady state nothing accumulates, so in = out.\n\nA mass balance is the first tool of a process engineer: draw a box around a step, list every stream in and out in kilograms, and check that the numbers close, meaning they add up.',
            'Balance each substance too. A component balance does the same sum for one component: water, sugar, salt or dry matter (everything that is not water). Each balances on its own, as long as nothing reacts.\n\nThe trick in most problems is the tie component: the one that passes through untouched. Think of the dry matter in an evaporator, which boils water off to concentrate juice or milk. It fixes the size of the other streams.',
          ],
          why: [
            'Without a reaction, mass cannot vanish or appear, it can only move. What goes in must therefore come out or stay inside. If the sum does not close, a stream is missing or there is a measuring error.',
            'Each substance keeps its own mass as long as nothing reacts. Water can leave while the sugar stays, so the sugar is a fixed yardstick. If you follow the sugar, you follow the whole stream.',
          ],
          simpler: [
            'Think of a piggy bank. What goes in either comes out again later or stays inside. If you count the coins and the sum does not add up, some money went somewhere you did not look.',
            'Think of boiling apple juice down to syrup. The water leaves as vapour, but the sugar stays in the pan. If you want to know how much syrup is left, you follow the sugar.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'yield',
          title: 'Yield',
          teach: [
            'Yield is useful output divided by input: kg of good product per kg of raw material. A balance that doesn’t close is a finding.\n\nIf 2% of the mass is missing, look for a leak, a meter error, product going to drain, or material left in tanks and pipes. Losses hide in rinse water, filter cake (the solids caught on a filter), start-up product and lab samples.',
          ],
          why: [
            'Missing mass has not vanished, it went somewhere you did not look: a drain, a filter, the wall of a pipe. So you look for the gaps at the streams you do not measure.',
          ],
          simpler: [
            'Think of a bag of oranges that you squeeze. You get juice, and the rest is peel and pulp. The juice compared with the bag is your yield. If something is missing, you look in the waste.',
          ],
          ask: ['r1'],
        },
        {
          id: 'volume',
          title: 'Mass, not volume',
          teach: [
            'Ask for balances in mass, not volume. Volumes change with temperature and mixing: 1 litre of water plus 1 litre of ethanol gives about 1.92 litres, not 2. Mass always adds up.\n\nAnd check that the stock in tanks at the start and end of the period is counted. Otherwise a tank that filled up during the week looks like a loss, and one that emptied looks like a gain.',
          ],
          why: [
            'When liquids mix, molecules slip between each other, and heat makes a liquid expand. The volume changes, the mass does not. That is why mass adds up and volume does not.',
          ],
          simpler: [
            'Think of a jar of marbles that you pour sand into. The sand sinks between the marbles, so the jar looks no fuller. The weight still adds up: weigh the jar and everything counts. Volume lies, mass does not.',
          ],
          ask: ['r3'],
        },
        {
          id: 'close',
          title: 'Does the balance close?',
          teach: [
            'In practice a weekly balance often closes only within about 1 to 2% (a rule of thumb), because every meter has its own error. Experts argue about the threshold: some sites write off 2% as “unexplained loss”; good ones ask each meter’s error and only call a gap real when it is bigger than those errors together.\n\nA classic failure: a yield that looks great because the input meter reads low. A sharp question: “Which meter do we trust most, and when was it last checked?”',
          ],
          why: [
            'Every meter has its own error, and in a balance those errors add up. So it never closes completely. A gap smaller than the errors together therefore proves nothing yet.',
          ],
          simpler: [
            'Think of your watch and a colleague’s watch. Both run a little wrong, one fast and one slow. The difference between them can therefore look larger than either error. Only when it is larger than their errors together is something really wrong.',
          ],
          example: {
            kind: 'worked',
            text: 'A syrup step dissolves 1,000 kg of sugar in 500 kg of water per batch: 1,500 kg in. Out: 1,440 kg of syrup on the load cells (weighing sensors under the vessel) and 30 kg of filter cake: 1,470 kg.\n\nMissing: 30 kg, 2% of the input. Yield of syrup on input: 1,440 / 1,500 = 96%.\n\nWhere do the 30 kg go? The batch is heated to 85 °C in an open vessel, so some water evaporates.\n\nA sugar balance settles it: if all 1,000 kg of sugar is in the syrup and the cake, the missing mass is water, and the syrup is slightly stronger than the recipe. If sugar is missing too, look for spills or product left in the lines.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “The balance doesn’t close by 2%. Before we call it a loss, let’s do it on dry matter.”',
      recall: [
        {
          q: 'A dryer takes in wet powder and gives off dried powder. All solids leave with the powder. Which quantity do you follow to work out the flow of dried powder?',
          why: 'The solids do not change in the dryer, so their mass going in equals their mass coming out. The water and the volume do change.',
          options: [
            'The volume of the powder: it stays the same while it dries',
            'The water in the powder: it is the same going in and out',
            'The solids in the powder: they pass through the dryer unchanged',
            'The temperature of the powder: it sets how much water leaves',
          ],
          answer: 'The solids in the powder: they pass through the dryer unchanged',
        },
        {
          q: 'One batch uses 2,000 kg of raw material and gives 1,700 kg of good product. What is the yield, in percent?',
          number: 85,
          tolerance: 0.5,
          unit: '%',
          why: 'Yield = good output / input = 1,700 / 2,000 = 85%.',
        },
        {
          q: 'Over a week, the mass balance of a mixing tank does not close: 6% of the input is missing. What is the right first step?',
          options: [
            'Book the 6% as normal process loss and move on to the next topic',
            'Check the meters, the stock change and small streams such as rinse water',
            'Replace the tank, because a gap like this points to a leak in the wall',
            'Ask the night shift to explain the gap, since losses usually happen at night',
          ],
          answer: 'Check the meters, the stock change and small streams such as rinse water',
          why: 'Most gaps come from measurement, stock changes or forgotten streams; only then is it a real loss.',
        },
        {
          q: 'Why do process engineers balance in mass rather than in volume?',
          options: [
            'Mass is conserved; volume changes with temperature and mixing',
            'Mass is easier and cheaper to measure than volume',
            'Measuring volume is too inaccurate in a process plant to be useful',
            'Customers pay per kg of product, so the books have to be kept in kg',
          ],
          answer: 'Mass is conserved; volume changes with temperature and mixing',
          why: 'Only mass is guaranteed to add up; volumes can shrink or grow, as water plus ethanol shows.',
        },
      ],
      practice: [
        {
          q: 'You make a mass balance for one step. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Draw a box around the step',
            'List every stream in and out in kilograms',
            'Check whether in equals out plus accumulation',
            'Look for the missing mass if it does not close',
          ],
          why: 'You start with the box, because it decides which streams count. Only when all streams are listed can you see whether it closes and, if not, where to look.',
        },
        {
          q: 'A mass balance does not close. Where can the missing mass be? Select all that apply.',
          kind: 'all',
          options: [
            'The price paid for the raw material',
            'Water that evaporated from an open vessel',
            'Filter cake and rinse water',
            'A meter that reads too low',
            'A tank that filled up during the week and was not counted',
          ],
          answers: [
            'Water that evaporated from an open vessel',
            'Filter cake and rinse water',
            'A meter that reads too low',
            'A tank that filled up during the week and was not counted',
          ],
          why: 'Mass goes missing where you do not look: vapour, waste, a faulty meter or stock you forgot. The price of the raw material says nothing about kilograms.',
        },
      ],
      situation: {
        scene: 'You’re at a sauce maker. Finance says the line used 5% more tomato paste than the recipe over the last quarter. The production manager says the recipe is “just theory”.',
        ask: 'What do you ask to find the 5%?',
        model: 'Can we draw a mass balance over the line for a week: paste in by weight, product out by weight, plus rejects, start-up and end-of-run product, rinse water and samples? Is the paste dosed by weight or by volume, and when was that meter checked? Are tank stocks counted at the start and end of each period? And does the 5% vary by shift or product, which would point to a working practice rather than the recipe?',
        rubric: [
          'Proposes a mass balance over the line with all streams',
          'Checks how the paste is dosed and measured',
          'Asks for stock changes and a split by shift or product',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what a mass balance is and why it finds losses.',
      terms: [
        {
          term: 'Mass balance',
          def: 'In = out + accumulation, for the total and for each component.',
        },
        {
          term: 'Accumulation',
          def: 'What builds up inside the box during the period, such as a tank that fills; zero at steady state.',
        },
        {
          term: 'Component balance',
          def: 'A mass balance for one substance, such as water, sugar or dry matter.',
        },
        {
          term: 'Tie component',
          def: 'A component that passes through unchanged, such as dry matter, and fixes the other streams.',
        },
        {
          term: 'Yield',
          def: 'Useful output divided by input, usually in kg per kg.',
        },
      ],
    },
    {
      id: 'eng.process.energy',
      gist: 'Sensible heat is Q = m × cp × ΔT, evaporating takes far more latent heat; heat recovery usually saves the most.',
      title: 'Energy balance: heating, cooling, evaporating',
      pre: [
        {
          q: 'Which takes more energy: heating 1 kg of water from 20 to 100 °C, or turning 1 kg of water at 100 °C into steam?',
          options: [
            'Heating it from 20 to 100 °C, by about seven times',
            'Both take about the same amount of energy',
            'Heating it, because water is hard to warm up',
            'Turning it into steam, by about seven times',
          ],
          answer: 'Turning it into steam, by about seven times',
          why: 'Heating takes about 4.2 kJ per kg per °C × 80 °C = 336 kJ; evaporating takes about 2,260 kJ, almost seven times more.',
        },
      ],
      parts: [
        {
          id: 'sensible',
          title: 'Sensible heat',
          teach: [
            'Energy is conserved too. What goes in as steam, gas, electricity or hot product comes out somewhere: as heat in the product, losses to the surroundings, or warm cooling water.\n\nEnergy is counted in kilojoules (kJ); 1 kWh, the unit on an electricity bill, is 3,600 kJ. An energy balance tells you how much heating or cooling a step needs, and where the energy leaks away.',
            'Sensible heat is heat you can feel: it changes the temperature. Q = m × cp × ΔT: mass × specific heat × temperature change. Specific heat is the energy to warm 1 kg by 1 °C: about 4.2 kJ for water, 3.5 to 4 for most watery foods, about 2 for oils.\n\nHeating 1,000 kg of water by 50 °C takes 1,000 × 4.2 × 50 = 210,000 kJ. Divided by 3,600, that is about 58 kWh.',
          ],
          why: [
            'Energy does not vanish, it changes form and place. What comes in as steam or electricity ends up as heat in the product, as loss to the surroundings or in the cooling water. So you can trace where it leaks.',
            'Heat makes particles move faster, and that is temperature. More mass means more particles to speed up, and a larger rise needs more push per particle. So energy scales with both.',
          ],
          simpler: [
            'Think of an electric kettle. The electricity that goes in does not vanish. The water gets hot, the outside gets warm and some steam comes out. Everything that goes in comes out somewhere.',
            'Think of a pan of water on the stove. More water takes more gas to heat, and nearly boiling takes more than making it lukewarm. The more water and the bigger the rise, the more energy.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'latent',
          title: 'Latent heat',
          teach: [
            'Latent heat changes the phase, from liquid to vapour, at constant temperature. Evaporating 1 kg of water at 100 °C takes about 2,260 kJ, almost seven times what it took to heat it from 20 to 100 °C.\n\nThat is why evaporators and dryers eat energy, and why removing water mechanically first is far cheaper than boiling it off: pressing, centrifuges, or membranes, fine filters that let water through and hold the rest back.',
          ],
          why: [
            'When evaporating, the energy does not go into faster particles but into breaking the bonds between the molecules in the liquid. That is why the temperature stays the same while a lot of energy is needed.',
          ],
          simpler: [
            'Think of ice cubes in a glass of water. As long as ice is melting, the glass stays cold, however much heat it draws from the room. That heat does not raise the temperature, it goes into the melting itself.',
          ],
          ask: ['r2'],
        },
        {
          id: 'power',
          title: 'Power and heat recovery',
          teach: [
            'Power is energy per time: 1 kW is 1 kJ per second. To heat 2 kg per second by 10 °C you need 2 × 4.2 × 10 = 84 kW.\n\nTurning energy into power tells you whether a heater, boiler or chiller (cooling machine) is big enough. The classic saving is heat recovery: using a hot outgoing stream to preheat the cold incoming one. In a pasteuriser this happens in the regeneration section, where hot and cold milk pass each other.',
          ],
          why: [
            'Power is energy per second, so you divide the energy by the time in which it must be delivered. A hot outgoing stream already holds that heat, so an exchanger does not need to make it again.',
          ],
          simpler: [
            'Think of a ventilation unit that lets the warm air from the house flow past the cold air from outside. The fresh air is already warm before the heating comes in. So the heating has less to deliver.',
          ],
          example: {
            kind: 'worked',
            text: 'A pasteuriser heats 10,000 kg per hour of milk (cp 3.9 kJ per kg per °C) from 4 to 72 °C. Without heat recovery that takes 10,000 × 3.9 × 68 / 3,600 = about 737 kW, all from hot water or steam.\n\nIn practice, the regeneration section uses the hot pasteurised milk to warm the cold incoming milk, say from 4 to 65 °C, and cools the outgoing milk at the same time. The heater then only covers 65 to 72 °C: about 76 kW. Heat recovery cuts the heating need by about 90%.',
          },
          ask: ['r1', 'r3', 'c1'],
        },
        {
          id: 'evap',
          title: 'Making evaporators leaner',
          teach: [
            'Experts argue about evaporators. A simple one needs about 1.1 kg of steam per kg of water removed. Multi-stage ones reuse the vapour to heat the next stage: three stages need about 0.4 kg. Mechanical vapour recompression (MVR) compresses the vapour electrically so it heats again: typically 10 to 30 kWh per tonne of water. Gas versus power prices decide whether that pays.\n\nTypical failure: deposits on hot surfaces slowly raise steam use. A sharp question: “How many kg of water does one kg of steam remove here?”',
          ],
          why: [
            'Each stage of a multi-stage evaporator uses the vapour of the previous one as its heat source, so the same energy evaporates water more than once. Deposits on the wall insulate, so the steam has to work harder.',
          ],
          simpler: [
            'Think of a row of waterwheels down a hillside. The water that turned the top wheel falls onto the next one, and then onto the one below. The same water does its work again and again. A multi-stage evaporator does that with vapour.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t look at the heater first. Look at the regen section. If it fouls up with deposits, the heater has to do the work.”',
      recall: [
        {
          q: 'You heat 500 kg of water by 60 °C. Ignore losses. What happens to the energy needed if you heat 1,000 kg of water by the same 60 °C?',
          why: 'Q = m × cp × ΔT: with the same cp and the same rise, the energy is proportional to the mass. Twice the water takes twice the energy.',
          options: [
            'It stays the same, because the temperature rise is the same',
            'It halves, because the heat is shared over more water',
            'It rises a little, because a larger volume warms up more slowly',
            'It doubles, because the energy scales with the mass',
          ],
          answer: 'It doubles, because the energy scales with the mass',
        },
        {
          q: 'A continuous heater warms a product stream. The flow rises by half, and the product still has to warm up by the same number of degrees. What happens to the power needed?',
          why: 'Power is energy per second. Every second, one and a half times as much mass has to warm up by the same number of degrees, so the energy per second rises in the same proportion.',
          options: [
            'It rises by half too, because the power follows the mass flow',
            'It stays the same, because the temperature rise is the same',
            'It drops, because the product stays in the heater for a shorter time',
            'It rises with the square of the flow, as with a pump',
          ],
          answer: 'It rises by half too, because the power follows the mass flow',
        },
        {
          q: 'A dairy wants to cut the energy it spends on drying. Why is pressing or centrifuging water out first so much cheaper per kg than boiling it off?',
          options: [
            'Water pressed out is colder, so less cooling is needed afterwards',
            'The water leaves as a liquid, so no latent heat is needed',
            'Presses run on electricity, which costs less than steam',
            'Mechanical separation also removes the dissolved solids',
          ],
          answer: 'The water leaves as a liquid, so no latent heat is needed',
          why: 'Pressing, centrifuging and membranes move the water out as a liquid. Only boiling it off has to supply the latent heat, about 2,260 kJ per kg.',
        },
        {
          q: 'A plant wants to cut the heating energy of a continuous pasteuriser. Which measure usually saves the most?',
          options: [
            'Raise the temperature setpoint so the milk heats up faster',
            'Let the hot outgoing product preheat the cold incoming product',
            'Install a bigger pump so the milk passes through more quickly',
            'Use a faster temperature sensor so the steam valve reacts sooner',
          ],
          answer: 'Let the hot outgoing product preheat the cold incoming product',
          why: 'Heat recovery can cover about 90% of the heating duty, as in the regeneration section of a pasteuriser.',
        },
        {
          q: 'A plant wants to cut the steam use of an evaporator. How does a multi-stage evaporator save steam?',
          options: [
            'It cools the incoming juice, so there is less water to boil',
            'It presses most of the water out before the first stage',
            'Each stage uses the vapour of the stage before it as its heat source',
            'It runs the stages at a higher steam pressure, so each kg of steam does more',
          ],
          answer: 'Each stage uses the vapour of the stage before it as its heat source',
          why: 'The vapour from one stage is hot enough to heat the next. So the same energy evaporates water more than once.',
        },
      ],
      practice: [
        {
          q: 'Match each situation with the kind of heat.',
          kind: 'match',
          pairs: [
            ['Heating milk from 4 to 72 °C', 'Sensible heat: the temperature goes up'],
            ['Boiling water off in an evaporator', 'Latent heat: the water changes phase'],
            ['Cooling a product in a chiller', 'Sensible heat: the temperature goes down'],
            ['Steam condensing on a hot surface', 'Latent heat: the steam gives up energy at constant temperature'],
          ],
          why: 'If the temperature changes, it is sensible heat. If only the phase changes, it is latent heat, and the temperature stays the same.',
        },
        {
          q: 'You want to know whether a heater is big enough. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Find how much product flows through per second',
            'Find how many degrees the product must warm up',
            'Multiply by the specific heat: that is the power in kW',
            'Look for a hot outgoing stream that can take over part of the job',
          ],
          why: 'Power is energy per second, so you start with the flow per second and the temperature rise. Then you know what the heater must deliver and whether recovery can take over part of it.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy ingredients plant. The evaporator, which concentrates milk by boiling off water, can’t keep up, and the engineering manager asks for a €2 million bigger boiler.',
        ask: 'What do you ask first?',
        model: 'How much steam does the evaporator use per kg of water removed, and how does that compare with its design and with last year? Is it fouled with deposits, and how often is it cleaned? Is the condensate, the hot water left from the steam, returned to the boiler? And could more water come out before the evaporator, with membranes, which cost far less energy per kg than boiling it off?',
        rubric: [
          'Asks for steam use per kg of water evaporated against design',
          'Checks fouling, cleaning and condensate return',
          'Raises removing water mechanically before evaporating',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds why evaporating water costs so much more energy than heating it.',
      terms: [
        {
          term: 'Sensible heat',
          def: 'Heat that changes temperature: mass × specific heat × temperature change.',
        },
        {
          term: 'Specific heat',
          def: 'Energy to warm 1 kg by 1 °C, written cp; about 4.2 kJ for water.',
        },
        {
          term: 'Latent heat',
          def: 'Heat that changes phase at constant temperature; about 2,260 kJ per kg to evaporate water.',
        },
        {
          term: 'Heat recovery',
          def: 'Using a hot outgoing stream to warm a cold incoming one.',
        },
        {
          term: 'Regeneration section',
          def: 'The part of a pasteuriser where hot outgoing product preheats cold incoming product.',
        },
      ],
    },
    {
      id: 'eng.process.blending',
      gist: 'Blending to a target is a total balance plus a component balance; with recycle the unit receives more than the fresh feed.',
      title: 'Blending, standardising and recycle',
      pre: [
        {
          q: 'A dairy blends cream with 40% fat and skim milk with almost no fat to make milk with 3% fat. Which tool gives the mixing ratio fastest?',
          options: [
            'A volume balance in litres over the blending tank',
            'An energy balance over the separator and the cooler',
            'The residence time of the cream in the blending tank',
            'A fat balance together with a total mass balance',
          ],
          answer: 'A fat balance together with a total mass balance',
          why: 'Two unknowns, the amounts of cream and skim, need two equations: one for total mass and one for fat.',
        },
      ],
      parts: [
        {
          id: 'mix',
          title: 'Blending to a target',
          teach: [
            'Blending two streams to a target is a balance with two unknowns: how much of A and how much of B. You need two equations: the total mass balance and a component balance for the substance you aim at.\n\nDairies do this all day. Standardisation is setting milk or cream to an exact fat content. The separator splits milk into cream, often set to 35 to 40% fat, and skim milk with about 0.04 to 0.07% fat (Tetra Pak, Dairy Processing Handbook).',
            'The Pearson square is the shortcut. Write the target in the middle, the two stream contents on the left. Parts of A = target − content of B; parts of B = content of A − target.\n\nThe handbook’s example: 40% cream and 0.05% skim to make 3% milk. Cream: 3 − 0.05 = 2.95 parts; skim: 40 − 3 = 37 parts. So 2.95 kg of cream with 37 kg of skim gives 39.95 kg of 3% milk.',
          ],
          why: [
            'Two unknowns need two equations. The mass balance gives the total, and the component balance gives how much of the target substance is in it. Together they fix the ratio.',
            'The content of the blend lies between that of the two streams, and closer to the stream you take more of. The Pearson square reads that off: the distance to one content is the share of the other.',
          ],
          simpler: [
            'Think of making lemonade from syrup and water. You want a certain strength and a certain amount. Those are two demands, and with them you work out how much syrup and how much water you need.',
            'Think of a tea blender who mixes kinds of tea to a certain taste. If the wanted taste is close to one kind, a lot of it goes in and little of the other. The Pearson square works out that ratio.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy has 10,000 kg of whole milk at 4.2% fat and wants milk at 3.5% fat. It takes off cream at 40% fat. The fat balance gives: 191.8 kg of cream comes off and 9,808.2 kg of milk at 3.5% is left.\n\nFat in: 420 kg. Fat out: 76.7 kg in the cream and 343.3 kg in the milk.',
            ask: 'Is the fat in the cream lost, and what happens to the fat content of the milk if the plant takes off more cream than 191.8 kg?',
            reveal: 'No, the fat is not lost: 76.7 + 343.3 = 420 kg, so the balance closes. The fat is just in the cream.\n\nIf the plant takes off more cream, less fat stays in the milk and it drops below 3.5%. If it takes off too little, it gives fat away, because the milk stays above the spec. That is why dairies control the cream stream so precisely; the cream itself leaves as cream or butter.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'recycle',
          title: 'Recycle',
          teach: [
            'Recycle sends material from later in the process back to an earlier point: off-spec product reworked into the next batch, mother liquor back to a crystalliser, condensate back to the boiler.\n\nWith recycle, the unit sees more than the fresh feed: unit feed = fresh feed + recycle. Draw two boxes: one around the whole plant, where the recycle cancels out, and one around the unit, where it counts.',
          ],
          why: [
            'What comes back from a later point runs through the unit again. The unit therefore gets fresh feed plus recycle, while around the whole plant only the fresh feed comes in.',
          ],
          simpler: [
            'Think of a fountain that pumps its own water around. The water that falls from the top goes back to the pump. The pump therefore gets more water than comes in fresh, because the water from the loop comes on top.',
          ],
          ask: ['r1'],
        },
        {
          id: 'purge',
          title: 'The purge',
          teach: [
            'A recycle loop collects what it cannot remove. Salt in reused cleaning water or an impurity in a solvent builds up every round. A purge, a small stream bled off continuously, keeps it in check.\n\nAt steady state the purge removes exactly what comes in: purge flow × purge concentration = impurity in. A smaller purge saves material but lets the concentration rise.',
          ],
          why: [
            'A substance that cannot leave the loop builds up with every round. The concentration rises until the purge removes as much as comes in. With a smaller purge, that balance sits higher.',
          ],
          simpler: [
            'Think of an aquarium. Dirt and waste build up in the water, and replacing part of it clears them. A purge is the same: you keep bleeding a little off, so the dirt does not keep rising.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'rework',
          title: 'Rework hides loss',
          teach: [
            'Overall yield can hide rework. First-pass yield counts only what is right the first time. A line that makes 1,500 good kg out of 2,000, reworks 400 kg successfully and loses 100 has a first-pass yield of 75% but an overall yield of 95%.\n\nRework takes capacity, often on the bottleneck. A sharp question: “How much of what goes through this unit is rework?”',
          ],
          why: [
            'Reworked material runs through the plant again and takes up capacity. The final result then looks good while the loss hides in the rework. Only first-pass yield shows that.',
          ],
          simpler: [
            'Think of an exam with a resit. The pass rate after the resit looks nicer than that of the regular exam. If you only look at the final result, you do not see how many students had to try again.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Our milk averages 3.56% against a 3.5% spec. That’s 0.06 percentage points of fat given away on every litre.”',
      recall: [
        {
          q: 'A blended milk measures 3.8% fat, the target is 3.5%. You blend cream (much fat) with skim milk (almost no fat). What do you change in the blend?',
          why: 'The fat content of the blend lies between that of the two streams. More of the lean stream pulls the content down, more cream pushes it up.',
          options: [
            'Add a little more skim milk, which has almost no fat',
            'Add a little more cream, which has much fat',
            'Stir the blend for longer so the fat spreads out',
            'Warm the blend so the extra fat melts off and leaves',
          ],
          answer: 'Add a little more skim milk, which has almost no fat',
        },
        {
          q: 'A unit gets 5,000 kg per hour of fresh feed. 8% of everything it produces is off-spec and goes straight back into its feed. What is true for the flow through the unit at steady state?',
          options: [
            'It is 5,000 kg/h: the recycle is not new material',
            'It is lower than 5,000 kg/h: the off-spec share is taken out',
            'It is higher than 5,000 kg/h: the unit also takes in the recycle',
            'It is lower in the unit, because the recycle cancels there',
          ],
          answer: 'It is higher than 5,000 kg/h: the unit also takes in the recycle',
          why: 'The unit sees more than the fresh feed: unit feed = fresh feed + recycle. The recycle only cancels in the box around the whole plant.',
        },
        {
          q: 'A loop reuses cleaning water and bleeds a small purge stream from it. Why is that purge needed?',
          options: [
            'To make up for the loss of cleaning water in the loop',
            'To cool the water down between two cleaning runs',
            'To keep the cleaning water in the loop at temperature',
            'Because salts and dirt build up every round otherwise',
          ],
          answer: 'Because salts and dirt build up every round otherwise',
          why: 'What the loop cannot remove accumulates; the purge bleeds off as much as comes in, so the concentration stops rising.',
        },
        {
          q: 'A line makes 1,000 kg. 900 kg is right the first time, 80 kg is reworked into good product and 20 kg is lost. What is the first-pass yield?',
          options: ['90%', '98%', '92%', '80%'],
          answer: '90%',
          why: 'First-pass yield counts only what is right first time: 900 / 1,000 = 90%. Overall yield would be 980 / 1,000 = 98%.',
        },
      ],
      practice: [
        {
          q: 'You want to know how much cream and skim milk a blend needs. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Choose the fat content you aim at',
            'Write down the total mass balance',
            'Write down the fat balance',
            'Solve for how much of each stream you need',
          ],
          why: 'First the target, then the two equations that together fix the two unknowns. Only then can you work out the amounts.',
        },
        {
          q: 'A loop reuses water and bleeds a purge from it. Which statements are true? Select all that apply.',
          kind: 'all',
          options: [
            'A bigger purge saves more material',
            'Without a purge the dirt in the loop rises round after round',
            'At steady state the purge removes as much as comes in',
            'A smaller purge lets the dirt level in the loop rise',
            'The purge makes the water cleaner by cooling it down',
          ],
          answers: [
            'Without a purge the dirt in the loop rises round after round',
            'At steady state the purge removes as much as comes in',
            'A smaller purge lets the dirt level in the loop rise',
          ],
          why: 'The purge is the way out for what the loop cannot remove. A bigger purge costs material, a smaller one lets the dirt climb higher.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy. The standardised milk averages 3.56% fat on a spec of at least 3.5%. The plant manager says: “Better a bit over than under; nobody complains about extra fat.”',
        ask: 'What do you put on the table?',
        model: 'What does 0.06% extra fat cost per year on our volume, valued at the price of cream? How big is the spread of the in-line fat measurement, and could tighter standardisation let us aim at, say, 3.52%? And how is the fat analyser checked against the lab?',
        rubric: [
          'Puts a value on the fat giveaway per year',
          'Links the target to the spread of the measurement',
          'Asks how the in-line analyser is checked',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how a dairy standardises milk to an exact fat content.',
      terms: [
        {
          term: 'Standardisation',
          def: 'Setting milk or cream to an exact fat content by separating and blending back cream and skim.',
        },
        {
          term: 'Pearson square',
          def: 'Shortcut for blending two streams: parts of A = target − B, parts of B = A − target.',
        },
        {
          term: 'Recycle',
          def: 'Material sent back from later in the process to an earlier point, such as reworked off-spec product.',
        },
        {
          term: 'Purge',
          def: 'A small stream bled off a recycle loop so impurities cannot build up without limit.',
        },
        {
          term: 'First-pass yield',
          def: 'The share of output that is right the first time, without rework.',
        },
      ],
    },
    {
      id: 'eng.process.pinch',
      gist: 'Pinch analysis gives the maximum heat recovery at a chosen ΔTmin: no heat across the pinch, no steam heating below, no cooling water above.',
      title: 'Plant energy: Sankey, pinch and targets',
      pre: [
        {
          q: 'A dairy sends 60 °C waste water to the drain while it heats incoming water from 10 °C with steam, at the same time. What is the first idea a process engineer has?',
          options: [
            'Use the hot waste water to preheat the incoming water',
            'Insulate the drain pipe so the heat stays in it longer',
            'Buy a bigger steam boiler for the extra heating',
            'Lower the temperature of the steam',
          ],
          answer: 'Use the hot waste water to preheat the incoming water',
          why: 'A hot stream that needs cooling and a cold stream that needs heating, at the same time, are a match for heat recovery.',
        },
      ],
      parts: [
        {
          id: 'sankey',
          title: 'Energy per tonne',
          teach: [
            'At plant level, engineers track specific energy consumption: energy per tonne of product, in kWh per tonne or GJ per tonne. It makes weeks, products and sites comparable, as long as you know the product mix.\n\nA Sankey diagram shows where energy goes: arrows whose width matches each flow, from gas and electricity in to product, losses, flue gas and warm water out. It shows at a glance which loss is worth chasing.',
          ],
          why: [
            'Energy per tonne of product takes the size of production out of the number, so you can compare periods and plants fairly. A Sankey diagram shows the size of each stream as the width of an arrow.',
          ],
          simpler: [
            'Think of your energy bill. It does not just say how much you pay, you also want to know where it goes: heating, lighting or cooking. A Sankey diagram draws that with wide and narrow arrows.',
          ],
          ask: ['r0'],
        },
        {
          id: 'target',
          title: 'Pinch and ΔTmin',
          teach: [
            'Pinch analysis, developed by Bodo Linnhoff and colleagues from the late 1970s, lists the hot streams that need cooling and the cold streams that need heating, and works out the most heat recoverable between them.\n\nIt depends on the minimum temperature difference you allow in any exchanger, ΔTmin: the smallest gap between the hot and the cold stream. A smaller one recovers more heat but needs more area. 10 K is a common start (plate exchangers often go lower); the right value is an economic choice.',
            'The simplest case: one hot and one cold stream of equal flow and specific heat in a counterflow exchanger. The temperature gap is then the same all along, so the cold stream can be heated to the hot inlet temperature minus ΔTmin.\n\nHere the point is which streams you match, not the design of the exchanger itself.',
          ],
          why: [
            'Heat flows only from hot to cold, and the smaller the temperature difference, the slower. A smaller minimum difference therefore needs more area to pass on the same heat.',
            'With equal flow and specific heat, the cold stream rises exactly as much as the hot one drops. The gap therefore stays the same all along, and the cold stream gets to ΔTmin below the hot inlet.',
          ],
          simpler: [
            'Think of carpooling: people who go the same way ride together. Pinch analysis works out in the same way which hot streams can give heat to which cold streams. The smaller the gap you allow, the more you share, but the exchanger gets bigger.',
            'Think of a warm pipe next to a cold pipe, with the water flowing in opposite directions. The gap is the same everywhere. So the cold water can get almost as warm as the warm water started, apart from that gap.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rules',
          title: 'The pinch rules',
          teach: [
            'Pinch analysis gives simple rules: no heat across the pinch (the point where hot and cold curves come closest), no steam heating below it and no cooling water above it. Breaking a rule always costs extra energy on both sides.\n\nA heat pump can lift waste heat to a useful temperature with electricity. More food and dairy plants are looking at heat pumps as they move away from gas; whether it pays depends on the gas and power prices.',
          ],
          why: [
            'Above the pinch there is too little heat, below it too much. If you let heat pass from above to below, extra heating is needed above and extra cooling below: you pay on both sides.',
          ],
          simpler: [
            'Think of a greenhouse with the heater on and the roof vents open. The heat leaves straight away, so you burn extra fuel for nothing. Breaking a pinch rule is the same: you pay for energy that you waste.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'batch',
          title: 'Batch plants and time',
          teach: [
            'Published pinch studies often report energy savings in the range of 10 to 35%, but results vary widely by plant. In batch plants the catch is time: the hot stream and the cold stream are often not there at the same moment, so you need heat storage, such as a hot water tank.\n\nA sharp question: “Which hot streams go to the drain or the cooling tower, and which cold streams do we heat with steam at the same time?”',
          ],
          why: [
            'Heat can only pass from a stream that is there now to a stream that needs something now. If they occur at different moments, the heat must be stored somewhere in between, for example in an insulated tank.',
          ],
          simpler: [
            'Think of a thermos flask. The soup you pour in the morning is still hot at lunch. That way you keep heat for a moment when someone needs it. A hot water tank does that in a batch plant.',
          ],
          example: {
            kind: 'faded',
            text: 'A cheese plant sends 10,000 kg per hour of waste water at 60 °C to the drain. At the same time it heats 10,000 kg per hour of process water from 10 to 55 °C with steam: 525 kW. Both streams are water.\n\nA counterflow plate heat exchanger between them, with ΔTmin = 10 K, brings the process water to 50 °C and lets the waste water leave at 20 °C. That recovers 466.7 kW, about 89% of the steam. The steam only has to deliver 58.3 kW.',
            ask: 'The plant considers lowering ΔTmin from 10 K to 5 K, which would win that last 58.3 kW as well. What do you weigh up?',
            reveal: 'A smaller ΔTmin recovers more, but the exchanger then needs much more area: with a gap of 5 K at both ends instead of 10 K it passes on about 12% more heat across half the temperature gap, so it needs more than twice the area. For about 11% of the steam, the exchanger becomes a lot more expensive.\n\nThe choice is economic: set the extra cost of the exchanger against the steam saved per year. The optimum often lies at a larger gap than the technical minimum.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “We’re cooling one stream with tower water and heating the next one with steam, side by side. That’s money crossing the pinch.”',
      recall: [
        {
          q: 'Two plants make the same product. Plant A used 20% less energy last month than plant B. What must you know before saying A is more efficient?',
          why: 'A plant that makes less uses less energy anyway. Only the energy per tonne of product, at the same product mix, says something about efficiency.',
          options: [
            'How many tonnes each plant made: compare the energy per tonne',
            'Whether both plants have a Sankey diagram of their energy use',
            'How much steam each plant used on its own in that month',
            'How warm the cooling water of each plant was that month',
          ],
          answer: 'How many tonnes each plant made: compare the energy per tonne',
        },
        {
          q: 'A hot stream enters a counterflow exchanger at 70 °C and a cold stream with the same flow and specific heat at 15 °C. ΔTmin is 10 K. What can you say about the temperature the cold stream leaves at?',
          options: [
            'It can reach the hot inlet temperature in a counterflow exchanger',
            'It can come within ΔTmin of the hot inlet temperature',
            'It can rise about ΔTmin above its own inlet temperature',
            'It can end above the hot inlet temperature with enough area',
          ],
          answer: 'It can come within ΔTmin of the hot inlet temperature',
          why: 'With equal flows and specific heat the gap is the same all along, so the cold outlet meets the hot inlet. It can come within ΔTmin of it (70 − 10 = 60 °C), no closer.',
        },
        {
          q: 'A team redesigns a heat exchanger network with pinch analysis. Which of these rules applies?',
          options: [
            'Choose the smallest ΔTmin you can buy',
            'Cool with cooling water above the pinch where you can',
            'Do not heat with steam below the pinch',
            'Heat the streams with the hottest steam available',
          ],
          answer: 'Do not heat with steam below the pinch',
          why: 'Below the pinch there is surplus heat already; heating there with steam means paying for heat you then have to cool away.',
        },
        {
          q: 'Why is heat recovery often harder in a batch plant than in a continuous one?',
          options: [
            'Batch plants run at lower temperatures throughout the process',
            'Batch plants are not allowed to use plate heat exchangers',
            'Batch streams contain less energy per kg of product',
            'Hot and cold streams often do not occur at the same time',
          ],
          answer: 'Hot and cold streams often do not occur at the same time',
          why: 'Heat can only pass between streams that flow at the same moment, unless you store it, for example in a hot water tank.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Sankey diagram', 'Arrows as wide as each energy stream'],
            ['Specific energy consumption', 'Energy per tonne of product'],
            ['ΔTmin', 'The smallest temperature gap in an exchanger'],
            ['Pinch', 'The point where the hot and cold curves come closest'],
          ],
          why: 'A Sankey diagram shows where the energy goes. Specific consumption makes plants comparable, ΔTmin limits the exchanger and the pinch is the bottleneck of the network.',
        },
        {
          q: 'You design a heat exchanger network with pinch analysis. Which actions follow the pinch rules? Select all that apply.',
          kind: 'all',
          options: [
            'Heating a stream below the pinch with steam',
            'Cooling a stream above the pinch with cooling water',
            'Passing heat from a hot stream above the pinch to a cold stream also above the pinch',
            'Passing heat from a hot stream above the pinch to a cold stream below it',
            'Heating a stream above the pinch with steam',
          ],
          answers: [
            'Passing heat from a hot stream above the pinch to a cold stream also above the pinch',
            'Heating a stream above the pinch with steam',
          ],
          why: 'Above the pinch you are short of heat, so steam belongs there. Steam below it, cooling water above it and heat across the pinch cost extra energy on both sides.',
        },
      ],
      situation: {
        scene: 'You’re at a brewery. Gas prices have doubled, and the energy manager wants a new, more efficient boiler. Wort, the sugary liquid boiled in the brewhouse, gives off large amounts of steam vapour that goes straight up the chimney.',
        ask: 'What do you ask before the boiler decision?',
        model: 'Do we have a Sankey diagram or at least the specific energy per hectolitre, and how does it compare with last year? Which hot streams, such as the vapour from the wort boiling, go to the air or the drain, and which cold streams do we heat with steam at the same time? Could a vapour condenser or a heat pump recover that heat, and do we need hot water storage because the timing differs?',
        rubric: [
          'Asks for a Sankey diagram or specific energy figures first',
          'Lists hot streams lost and cold streams heated with steam',
          'Raises recovery or a heat pump, and storage for timing',
        ],
      },
      sayIt: 'Explain to an energy manager in 60 seconds what pinch analysis is and what ΔTmin means.',
      terms: [
        {
          term: 'Specific energy consumption',
          def: 'Energy used per tonne of product, in kWh or GJ per tonne.',
        },
        {
          term: 'Sankey diagram',
          def: 'A diagram of energy flows with arrows as wide as each flow, from inputs to products and losses.',
        },
        {
          term: 'Pinch analysis',
          def: 'A method that finds the most heat recoverable between a plant’s hot and cold streams.',
        },
        {
          term: 'Minimum temperature difference',
          def: 'ΔTmin: the smallest gap allowed between hot and cold streams in any exchanger; a choice between energy and area.',
        },
        {
          term: 'Heat pump',
          def: 'A machine that uses electricity to lift waste heat to a higher, useful temperature.',
        },
      ],
    },
    {
      id: 'eng.process.batch',
      gist: 'Capacity is batch size / cycle time; the bottleneck is the step with the longest time per batch, after dividing by parallel vessels.',
      film: 'eng.process.batch',
      title: 'Batch cycles and capacity',
      pre: [
        {
          q: 'A reactor’s batch cycle: fill 30 minutes, heat 60, react 120, cool 45, empty 15, clean 30. Which saving raises output per day the most?',
          options: [
            '20 minutes off the reaction, because it is the core step',
            '20 minutes off cleaning, because cleaning is pure waste',
            'Any 20 minutes saved in the cycle gives the same gain',
            'A saving on heating counts the most, because heating uses energy',
          ],
          answer: 'Any 20 minutes saved in the cycle gives the same gain',
          why: 'Output depends on the total cycle time, here 300 minutes; every minute counts the same.',
        },
      ],
      parts: [
        {
          id: 'cycle',
          title: 'The batch cycle',
          teach: [
            'A batch vessel produces in cycles. The batch cycle time is everything between two starts: fill, heat, react or mix, cool, empty, clean, and the waiting for an operator, a lab result or a free tank downstream.\n\nCapacity per vessel = batch size / cycle time. A 5-hour cycle of 4 tonnes gives 0.8 tonnes per hour, about 19 tonnes per day if it runs around the clock.',
          ],
          why: [
            'A vessel starts a new batch only once the previous one is done and the vessel is empty and clean. Waiting keeps it busy too. The length of the whole round therefore decides how many batches fit in a day.',
          ],
          simpler: [
            'Think of a ferry. The time of a round trip is not just the crossing, but also loading, unloading and waiting for the next appointment. Per day the boat makes as many rounds as fit into the day.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          title: 'Where you win time',
          teach: [
            'Every minute in the cycle counts the same. Engineers like to shorten the reaction, but filling, emptying, cleaning and waiting often take a third of the cycle and are easier to cut.\n\nTwo big ones: QC release, the lab’s approval before a batch may move on, and CIP, cleaning in place: rinsing tanks and pipes with hot water and detergent without taking them apart. Faster lab tests, an inline measurement in the pipe, or a shorter CIP programme all add capacity.',
          ],
          why: [
            'The vessel only makes product while it reacts, the rest of the cycle it stands full or empty, waiting. Every minute you win there is a minute extra for the next batch, just like a minute of reaction time.',
          ],
          simpler: [
            'Think of a delivery driver. The drive itself can rarely be made faster, but parking, calling and waiting for the customer can. Every minute you win there counts as much as a minute on the road.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bottleneck',
          title: 'The bottleneck in a chain',
          teach: [
            'With several vessels in a row, the bottleneck is the stage that limits the whole plant: the one with the longest time per batch, once you divide each stage’s time by its number of parallel vessels.\n\nA 6-hour reactor feeding a 3-hour filter gives one batch per 6 hours. Add a second reactor and the plant makes a batch every 3 hours, as long as the filter keeps pace.',
          ],
          why: [
            'A batch cannot leave the plant faster than the slowest step lets it through. An extra vessel in that step lets more through at once, until another step becomes the limit.',
          ],
          simpler: [
            'Think of a kitchen where the cooks prepare the dishes and a dishwasher washes them up. However fast the cooks are, it goes only as fast as the dishwasher. If an extra cook joins, the dishwasher remains the limit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'reports',
          title: 'Real times and campaigns',
          teach: [
            'Batch control often follows a standard called ISA-88: a recipe is built from small steps, each called a phase (charge, heat, hold, transfer), with set values, run by the control system.\n\nThe control system logs each phase in a batch report. Ask for the actual time per phase over the last 50 batches. The gap between the fastest and slowest batches is often the biggest capacity gain on site.',
            'Experts argue about cleaning: clean after every batch, or run a campaign of several batches of the same product first? Campaigns save CIP time but need hygiene proof and longer storage.\n\nA typical failure: vessels sitting full at shift change or in breaks because nobody is there to start the next phase. A sharp question: “Per batch, how many minutes does this vessel sit waiting for a person, the lab or a free tank?”',
          ],
          why: [
            'A recipe made of fixed phases lets the control system time every phase. So the real duration of each phase is in the batch report, and you see where one batch loses time compared with another.',
            'In a campaign the vessel stays uncleaned between batches of the same product, so the cleaning time goes. The risk is that product residue stays behind, so proof is needed. A vessel that stands full and waiting makes nothing.',
          ],
          simpler: [
            'Think of a pit stop in a race. It is made of small steps: tyres, fuel, windscreen. If the crew times every step, then after a while you see where one stop loses more time than another.',
            'Think of a lunchbox that holds the same sandwiches day after day. It hardly needs washing in between. Only when something different goes in must it be scrubbed. A campaign saves cleaning that way, but you must be sure that nothing stays behind.',
          ],
          example: {
            kind: 'worked',
            text: 'A paint mixing vessel makes 3,000 kg per batch. Cycle: fill 40 minutes, disperse 90 (break up the pigment powder into the liquid), wait for the QC sample 50, adjust 20, fill off 60, clean 40: 300 minutes. Capacity: 3,000 kg / 5 hours = 600 kg per hour. The QC wait is long because the lab serves the whole site.\n\nAn inline viscosity meter (it measures how thick the paint is, in the pipe) plus a fast-track sample slot cuts the wait to 15 minutes. New cycle: 265 minutes, so 3,000 / 4.417 hours = 679 kg per hour: 13% more from the same vessel, without touching the dispersing step.',
          },
          film: true,
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “The reactor isn’t slow. It sits for 50 minutes waiting for the lab every batch.”',
      recall: [
        {
          q: 'A vessel makes batches of 6,000 kg with a 4-hour cycle. The plant adds an hour of waiting for the lab to every cycle. What happens to the output per day?',
          why: 'Capacity is batch size divided by cycle time. A longer cycle means fewer batches per day, even when the vessel only waits during that time.',
          options: [
            'It stays the same, because the batch size is the same',
            'It rises, because the product is checked better',
            'It falls, because fewer batches fit in a day',
            'It stays the same, because the lab is not part of the reactor’s work',
          ],
          answer: 'It falls, because fewer batches fit in a day',
        },
        {
          q: 'A vessel waits for a lab result every batch. What speeds up the cycle without touching the reaction?',
          why: 'The wait for the lab is part of the cycle but is not reaction time. A faster test or inline measurement removes that wait, and every minute of it is a minute of extra capacity.',
          options: [
            'A shorter reaction through a higher temperature',
            'A longer CIP programme to get the tanks cleaner',
            'Sampling less often, so the lab has less work',
            'A faster lab test or a measurement in the pipe',
          ],
          answer: 'A faster lab test or a measurement in the pipe',
        },
        {
          q: 'Two stages in a row, same batch size: one reactor taking 6 hours per batch, then one filter taking 2.5 hours per batch. A second identical reactor is added; both share the filter. How often does a batch now leave the plant, at best?',
          options: ['Every 2.5 hours', 'Every 3 hours', 'Every 6 hours', 'Every 8.5 hours'],
          answer: 'Every 3 hours',
          why: 'Two reactors give one batch per 6 / 2 = 3 hours; the filter at 2.5 hours keeps up, so the reactor stage is still the bottleneck.',
        },
        {
          q: 'What is the best first data source to find hidden capacity in a batch plant?',
          options: [
            'The nameplates on the vessels, with their volume and rating',
            'Batch reports with actual phase times over many batches',
            'The original design study that the vessels were bought for',
            'The maintenance logs of the vessels, with failures and repairs',
          ],
          answer: 'Batch reports with actual phase times over many batches',
          why: 'They show where time really goes and how far the slow batches are from the fast ones.',
        },
      ],
      practice: [
        {
          q: 'Which things belong in the batch cycle time of a vessel? Select all that apply.',
          kind: 'all',
          options: [
            'The yearly budget meeting of the plant',
            'Waiting for a lab result',
            'Cleaning after the batch',
            'Waiting for a free tank downstream',
            'Filling and heating up',
          ],
          answers: [
            'Waiting for a lab result',
            'Cleaning after the batch',
            'Waiting for a free tank downstream',
            'Filling and heating up',
          ],
          why: 'The cycle time is everything between two starts, waiting too. A budget meeting does not keep the vessel busy.',
        },
        {
          q: 'Match each term with what it is.',
          kind: 'match',
          pairs: [
            ['QC release', 'The lab’s approval before a batch may move on'],
            ['CIP', 'Rinsing tanks and pipes without taking them apart'],
            ['Phase', 'A small step of a recipe, such as dosing'],
            ['Batch report', 'The recorded timing of every phase'],
          ],
          why: 'QC release and CIP are two big time items in the cycle. Phases and the batch report show how long each step really takes.',
        },
      ],
      situation: {
        scene: 'You’re at a specialty chemicals client. The site wants a third reactor for €1.2 million, because the two existing reactors are “always full”.',
        ask: 'What do you ask before the investment goes to the board?',
        model: 'Can we see the batch reports for the last few months, with time per phase? How much of the cycle is filling, emptying, cleaning and waiting for QC release, and how big is the gap between the fastest and slowest batches? Is the reactor really the bottleneck, or do the filter, dryer or packing hold batches up? Cutting waiting may give the extra capacity for a fraction of €1.2 million.',
        rubric: [
          'Asks for actual phase times from batch reports',
          'Looks at non-reaction time: filling, cleaning, waiting for release',
          'Checks whether a downstream stage is the real bottleneck',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a batch plant often has capacity hidden in waiting and cleaning time.',
      terms: [
        {
          term: 'Batch cycle time',
          def: 'Time from one batch start to the next on the same vessel, waiting included.',
        },
        {
          term: 'QC release',
          def: 'The lab approval a batch needs before it may go to the next step.',
        },
        {
          term: 'CIP',
          def: 'Cleaning in place: cleaning tanks and pipes with rinse water and detergent without taking them apart.',
        },
        {
          term: 'Bottleneck',
          def: 'The stage that limits the output of the whole plant: the longest time per batch per parallel vessel.',
        },
        {
          term: 'Phase',
          def: 'One step of a batch recipe, such as charge, heat or transfer (ISA-88 term).',
        },
      ],
    },
    {
      id: 'eng.process.scaleup',
      gist: 'Volume grows with size cubed, area with size squared: scaled up there is less cooling area per kg of product, and mixing takes longer.',
      title: 'From lab to plant: scale-up',
      pre: [
        {
          q: 'A stirred vessel is made twice as large in every dimension, same shape. Its volume rises 8 times. By how much does its wall area, which is used for cooling, rise?',
          options: ['2 times', '4 times', '8 times', '16 times'],
          answer: '4 times',
          why: 'Area grows with size squared (2 × 2 = 4), volume with size cubed (2 × 2 × 2 = 8).',
        },
      ],
      parts: [
        {
          id: 'cube',
          title: 'Volume and surface',
          teach: [
            'A recipe that works in a 2-litre glass flask often misbehaves in a 10 m³ reactor (10,000 litres). Scale-up is the path from lab to pilot plant to production, and it fails on what doesn’t grow in proportion: heat transfer, mixing and time.\n\nA pilot plant is a small, production-like installation, often 50 to 500 litres, built to test a process before it goes to full size.',
            'Volume grows with size cubed, surface with size squared. Make a vessel ten times larger in every dimension and its volume rises 1,000-fold, its wall area only 100-fold. The surface-to-volume ratio, area per m³, drops tenfold: per kg of product there is ten times less cooling surface.\n\nMost reactors are cooled through a jacket: a double wall with cooling water flowing between the two skins.',
          ],
          why: [
            'What works in a flask works differently in a tank, because not everything grows at the same rate. Heat, mixing and time change with scale, and that is where the risk lies.',
            'Volume grows with size to the third power, area only with the square. So per kilo of product there is less wall to remove heat through.',
          ],
          simpler: [
            'Think of a recipe for a family that you suddenly have to cook for a whole school. Pan, fire and stirring work differently on a large scale. What went well in the small kitchen goes wrong in the canteen on heat and mixing.',
            'Think of a cupcake and a big cake of the same shape. A cupcake is done quickly, because the heat reaches everywhere. In the big cake there is more dough per bit of crust, so the middle stays raw for a long time.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'heat',
          title: 'Heat and runaway',
          teach: [
            'A reaction that gives off heat is exothermic. It is easy to control in a flask and can overheat in the plant.\n\nThe danger is a runaway: hotter makes the reaction faster, faster makes more heat, until pressure builds and a safety valve or bursting disc (a thin plate that tears open at a set pressure) opens. Plants prevent it with cooling coils, external coolers, or dosing a reagent (one of the reacting raw materials) slowly so it reacts as it goes in.',
          ],
          why: [
            'An exothermic reaction gives off heat, and heat makes the reaction faster. If the heat is not removed quickly enough, the reaction speeds itself up. In the plant there is less wall per kilo, so that happens sooner.',
          ],
          simpler: [
            'Think of a microphone held too close to the speaker. The sound gets louder, the microphone picks it up and that makes it louder again. A reaction that gives off heat reinforces itself in the same way if the heat stays.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'mixing',
          title: 'Mixing takes time',
          teach: [
            'Mixing time grows with scale. In a flask everything is mixed in seconds; in a big tank it can take a minute or more.\n\nIf a reaction runs faster than the mixing, you get local hot spots or a local excess of a reagent, and with that by-products: unwanted substances that lower yield and quality. Where you dose, the type of stirrer and its speed matter more in the plant than in the lab.',
          ],
          why: [
            'A mixing flow must go all the way round the tank, and a larger tank has a longer way. While mixing is still going on, there is locally too much reagent, and it reacts into by-product.',
          ],
          simpler: [
            'Think of a drop of food colouring in a glass of water. With a spoon it is mixed quickly. In a large barrel of water it takes much longer, and until then there are dark patches where the colour is still concentrated.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stirrer',
          title: 'Scaling up a stirrer',
          teach: [
            'Experts argue about how to scale a stirrer: keep the power per m³ the same, or the speed of the blade tips? You can’t keep both, and the choice changes mixing and shear: how hard the blades tear at the product.\n\nSo scale-up goes in steps, with test batches and extra samples at each one. Useful questions: “Which is the slowest step here: the reaction, the heat removal or the mixing?” and “What changed between the pilot and the plant?”',
          ],
          why: [
            'A larger vessel needs larger blades. Keep the power per m³ equal and the blade tips run faster; keep the speed equal and the power per m³ drops. Both at once is not possible.',
          ],
          simpler: [
            'Think of a merry-go-round. If you make it bigger and keep it turning at the same rate, the rim goes much faster. If you keep the rim speed the same, it has to turn slower. You cannot keep both the same.',
          ],
          example: {
            kind: 'worked',
            text: 'A reaction goes from a 10-litre lab reactor to a 10 m³ plant reactor of the same shape: the volume becomes 1,000 times as large and the wall area 100 times. In the lab, dosing over 1 hour released 0.5 kW of heat, easily removed.\n\nSuppose the reagent reacts as soon as it goes in, so the heat release follows the dosing rate. In the plant, the same dosing time then releases 500 kW. The jacket has 25 m² and removes at most 250 kW.\n\nSo the plant must stretch the dosing to at least twice as long, and with some margin longer still: over 2.5 hours the heat is about 200 kW. The batch then takes about 1.5 hours longer: a scale-up cost that belongs in the capacity plan.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “In the lab it’s mixing-limited at worst. In the plant it’s heat-limited, so the dosing rate is set by the jacket.”',
      recall: [
        {
          q: 'A vessel is scaled up 3 times in every dimension, keeping the same shape. By what factor does its volume grow?',
          number: 27,
          tolerance: 0.1,
          unit: 'times',
          hint: 'Volume grows with the scale factor to the third power.',
          why: 'Volume grows with size cubed: 3 × 3 × 3 = 27.',
        },
        {
          q: 'The same vessel, scaled up 3 times in every dimension: what happens to the wall area per m³ of volume?',
          options: ['It stays the same', 'It becomes one third', 'It triples', 'It grows nine times'],
          answer: 'It becomes one third',
          why: 'Area × 9, volume × 27: area per volume = 9 / 27 = one third.',
        },
        {
          q: 'Why can a heat-releasing reaction run fine in the lab but overheat in the plant?',
          options: [
            'Raw materials for the plant are less pure than those for the lab',
            'The cooling surface per kg of product falls as the vessel grows',
            'Thermometers in a plant are less accurate than those in a lab',
            'Operators in a plant tend to dose faster than lab chemists do',
          ],
          answer: 'The cooling surface per kg of product falls as the vessel grows',
          why: 'Heat release grows with volume, cooling with area; the gap widens with size.',
        },
        {
          q: 'In a large tank, a reaction runs faster than the mixing. What is the typical result?',
          options: [
            'A faster and cleaner reaction, because the reagent is concentrated',
            'Local excess of a reagent and hot spots, so more by-products',
            'A slower reaction, because the reagent is diluted across the tank',
            'Lower energy use, because the stirrer can run more slowly',
          ],
          answer: 'Local excess of a reagent and hot spots, so more by-products',
          why: 'Where the reagent enters, it reacts before it is spread out.',
        },
        {
          q: 'A team scales up a stirrer and wants to keep both the power per m³ and the tip speed the same as in the lab. What do they find?',
          options: [
            'That both stay the same by themselves if the vessel keeps its shape',
            'That the tips stay equally fast by themselves but the power per m³ drops',
            'That a bigger motor makes both possible',
            'That both cannot be kept at once, so the team chooses what it keeps',
          ],
          answer: 'That both cannot be kept at once, so the team chooses what it keeps',
          why: 'At equal power per m³ the blade tips run faster, at equal tip speed the power per m³ drops. So the team has to choose.',
        },
      ],
      practice: [
        {
          q: 'A vessel gets bigger in every dimension, with the same shape. Match each quantity with what happens to it.',
          kind: 'match',
          pairs: [
            ['Volume', 'Grows with size to the third power'],
            ['Wall area', 'Grows with the square of the size'],
            ['Cooling surface per kg of product', 'Gets smaller'],
            ['Mixing time', 'Gets longer'],
          ],
          why: 'Volume grows faster than area, so per kg of product there is less wall to cool through. A larger tank also has a longer way to mix.',
        },
        {
          q: 'A heat-releasing reaction runs away in the plant. Put the events in the order in which they reinforce each other.',
          kind: 'order',
          items: [
            'The reaction gives off heat',
            'The heat is not removed quickly enough',
            'The temperature rises and the reaction speeds up',
            'Even more heat is released',
            'The pressure builds up and a bursting disc opens',
          ],
          why: 'Heat makes the reaction faster and more reaction gives more heat. Without enough cooling that ends in a pressure rise that the safety device is there for.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client moving a new product from the pilot plant to production. The first two plant batches ran hotter than planned and have twice the by-product level of the pilot batches.',
        ask: 'What do you ask the process engineer?',
        model: 'What changed between pilot and plant: the dosing time, the dosing point, the stirrer type and speed, the cooling capacity per kg? Was the dosing rate set by what the jacket can remove, or kept the same as in the pilot? Where was the temperature measured, and could there be hot spots near the dosing point? Can we run the next batch with slower dosing and extra samples to see whether the by-product follows the temperature?',
        rubric: [
          'Asks what changed between pilot and plant (dosing, mixing, cooling)',
          'Links the overheating to heat removal not keeping up with heat release',
          'Proposes a controlled test batch with slower dosing and extra sampling',
        ],
      },
      sayIt: 'Explain to a commercial manager in 60 seconds why a lab recipe can’t just be multiplied by a thousand.',
      terms: [
        {
          term: 'Scale-up',
          def: 'Moving a process from lab to pilot to production size.',
        },
        {
          term: 'Pilot plant',
          def: 'A small production-like installation to test a process before full scale.',
        },
        {
          term: 'Surface-to-volume ratio',
          def: 'Area per unit of volume; it falls as equipment gets bigger.',
        },
        {
          term: 'Jacket',
          def: 'A double wall around a vessel with cooling water or steam flowing through it.',
        },
        {
          term: 'Exothermic',
          def: 'A reaction that releases heat and must be cooled.',
        },
      ],
    },
    {
      id: 'eng.process.scheduling',
      gist: 'Put allergen-free products first and group allergen products, so fewer full cleans are needed; an order that does not fit the vessel costs capacity.',
      title: 'Scheduling a multi-product batch plant',
      pre: [
        {
          q: 'A mixing vessel makes a plain sauce and a sauce with nuts. Switching from nut to plain needs a long validated clean; plain to nut needs only a rinse. How do you order a week?',
          options: [
            'Alternate the two sauces so both stocks stay level',
            'Nut sauce first, plain sauce at the end of the week',
            'Plain sauce first, the nut sauce in one run after it',
            'The order makes no difference to the cleaning time',
          ],
          answer: 'Plain sauce first, the nut sauce in one run after it',
          why: 'Running the allergen product last, in one run, needs only one long clean, at the end.',
        },
      ],
      parts: [
        {
          id: 'week',
          title: 'Planning the week',
          teach: [
            'Most batch plants make several products on shared vessels, and the cleaning depends on what came before: the time a changeover takes depends on the order. In food plants the hardest case is allergens.\n\nAn allergen is a substance that can cause a reaction in sensitive people; EU Regulation 1169/2011 lists 14 that must be declared, such as nuts, milk and cereals with gluten. Going from an allergen product to one without needs a full clean.',
            'Planners draw the week as a Gantt chart: one row per vessel, a bar for each batch and each clean along a time line. It shows at once where vessels wait for each other.\n\nOverlap is the trick. Pre-weighing prepares the raw materials for the next batch while the current one is still in the vessel. Then charging takes minutes instead of an hour, and the cycle gets shorter.',
          ],
          why: [
            'A trace of allergen can cause a reaction in a sensitive person. After an allergen product the vessel must therefore be fully clean for a product without. The other way round, a rinse is enough.',
            'On a Gantt chart every batch is a bar on the time line, so a gap or clash between vessels shows at once. Pre-weighing takes weighing out of the cycle, because it is done while the vessel is busy.',
          ],
          simpler: [
            'Think of a party where someone has a nut allergy. The same cutting board for nuts and for fruit is not safe unless you clean it thoroughly. It is the same for a vessel that switches between products.',
            'Think of an aeroplane on the apron. While the passengers get off, the food for the next flight is already waiting. That way the plane does not stand still longer than needed. Pre-weighing works in the same way.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'volume',
          title: 'Does the order fit the vessel?',
          teach: [
            'Each vessel has a working volume: the range between the minimum fill, where the stirrer is covered and the sensors work, and the maximum fill, which leaves room for foam and expansion. The vessel’s data sheet gives it.\n\nAn order that does not fit wastes capacity. 20 m³ in a vessel with at most 8 m³ per batch takes 3 batches, which could have held 24 m³.',
          ],
          why: [
            'Below the minimum fill the stirrer or sensor does not reach the product, above the maximum there is no room for foam and expansion. An order that does not fit must go in parts, each filling the vessel.',
          ],
          simpler: [
            'Think of a blender jug. If there is too little in it, the blades do not reach it. If it is too full, it splashes over. If your amount does not fit, you have to blend in parts and that costs extra rounds.',
          ],
          ask: ['r0'],
        },
        {
          id: 'order',
          title: 'Allergen sequencing',
          teach: [
            'Allergen sequencing puts allergen-free products first and allergen products last, and groups the allergen products in one run. After the full clean, the site checks it worked, for example with a swab test for allergen residue.\n\nThe same logic works for colours, flavours and kosher or organic production: put the most sensitive product right after the full clean.',
          ],
          why: [
            'An allergen left in a vessel contaminates the next product. Whoever runs allergen-free first and groups the allergen products needs only one full clean. The swab test shows that the clean worked.',
          ],
          simpler: [
            'Think of cleaning with the same cloth: first the bedroom, then the kitchen, last the toilet. If you start at the toilet, you carry the dirt everywhere. So the dirtiest job always goes last.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'plan',
          title: 'Why plans slip',
          teach: [
            'Experts argue about scheduling software versus the planner’s whiteboard. Software handles many constraints; the whiteboard is what the shift actually looks at. Both fail if they ignore lab release times or the real cleaning times.\n\nA typical failure: a schedule full on paper that slips daily because the full clean takes 4 hours, not the planned 3. A sharp question: “Which changeover in our sequence costs the most hours, and can we move it to the end of the week?”',
          ],
          why: [
            'On paper a clean has a fixed length, in the vessel it takes as long as the dirt needs. A schedule with too short a time slips a bit every day. Software that does not know this repeats the mistake.',
          ],
          simpler: [
            'Think of a moving day. You plan too little time for packing, so every job after it moves back. At the end of the day the whole plan is a lot late, however full it looked on paper.',
          ],
          example: {
            kind: 'faded',
            text: 'One mixing vessel has 120 hours a week. It must fit 8 batches of plain sauce and 4 of nut sauce, at 6 hours per batch: 72 hours of mixing. A changeover needs a 0.5-hour rinse, except nut-to-plain, which needs a 3-hour allergen clean.\n\nIf the planner alternates plain and nut four times, there are 4 allergen cleans and 7 rinses: 87.5 hours. With a campaign of all plain sauce first and then all nut sauce, there is one allergen clean, after the last nut batch: 80.5 hours.',
            ask: 'A customer asks for one extra batch this week. Does it matter whether it is plain or nut sauce, and where do you put it?',
            reveal: 'Put it with its own group: an extra plain batch in the plain run, an extra nut batch in the nut run. That costs its 6 hours of mixing plus a 0.5-hour rinse: 6.5 hours, well within the 120 hours.\n\nIf you put a plain batch in between the nut batches, you break the campaign and need an extra allergen clean of 3 hours: 6 + 3 = 9 hours. That is why allergen products get one fixed place in the week.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Nuts go last on Friday. One deep clean a week instead of four.”',
      recall: [
        {
          q: 'A vessel takes at most 8 m³ per batch and an order of 20 m³ comes in. What does that order do to the vessel’s capacity?',
          options: [
            'It needs two batches; the last 4 m³ is made with the next order',
            'It needs 2.5 batches, so capacity is used in proportion',
            'It needs three batches, but the last one takes a part of the cycle time',
            'It needs three batches, so the vessel is booked for 24 m³ of capacity',
          ],
          answer: 'It needs three batches, so the vessel is booked for 24 m³ of capacity',
          why: '20 m³ needs three batches of at most 8 m³, which could have held 24 m³. A batch takes its full cycle even when the last one is only half full, so the part-empty batch wastes capacity.',
        },
        {
          q: 'A plan cuts the allergen cleans on a line from five a week to one. Which statement describes the effect best?',
          why: 'A clean occupies the vessel without any product coming out. Every clean you avoid gives the same time back to production.',
          options: [
            'The line runs faster, because the cleans slowed the reaction',
            'Four full cleans turn into production time on the same line',
            'Nothing changes, because the cleaning has to happen at some point anyway',
            'The batches get bigger, because the vessel is cleaner',
          ],
          answer: 'Four full cleans turn into production time on the same line',
        },
        {
          q: 'One vessel makes products in several colours, with and without allergens, in a single week. Which sequence rule fits best?',
          options: [
            'Light colours before dark, allergen-free before allergen',
            'Dark colours first, then light colours, then allergens',
            'Longest batches first, whatever the product',
            'Allergen products first, while the vessel is still clean',
          ],
          answer: 'Light colours before dark, allergen-free before allergen',
          why: 'Going from light to dark, or from allergen-free to allergen, needs only a rinse; the reverse needs a full clean.',
        },
        {
          q: 'A batch vessel often waits while operators weigh the raw materials. What changes if you introduce pre-weighing?',
          options: [
            'It makes the weighing more accurate, so fewer batches are rejected',
            'It replaces the lab check that a batch needs before its release',
            'It takes preparation out of the vessel’s cycle, which gets shorter',
            'It allows a larger batch than the working volume of the vessel',
          ],
          answer: 'It takes preparation out of the vessel’s cycle, which gets shorter',
          why: 'The raw materials are ready before the vessel is free, so charging takes minutes and the vessel spends less time per batch.',
        },
        {
          q: 'A schedule looks full on paper but slips every day. What is the most likely cause?',
          options: [
            'The operators are too slow with the batches themselves',
            'The scheduling software cannot plan cleans in the week',
            'The full clean takes longer in the vessel than planned',
            'The working volume of the vessel is too big for the orders',
          ],
          answer: 'The full clean takes longer in the vessel than planned',
          why: 'A clean that takes longer in reality than on paper pushes everything after it back. So the schedule slips a little further every day.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it is.',
          kind: 'match',
          pairs: [
            ['Gantt chart', 'Per vessel the batches and cleans along a time line'],
            ['Pre-weighing', 'Setting out raw materials while the previous batch is still in the vessel'],
            ['Working volume', 'The range between the minimum and maximum fill'],
            ['Allergen', 'A substance that can cause a reaction in sensitive people'],
          ],
          why: 'The Gantt chart shows where vessels wait, pre-weighing takes time out of the cycle and the working volume limits the order size. The allergen decides how strict the cleaning is.',
        },
        {
          q: 'You plan a week with and without allergen products. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'All sauces without allergen',
            'Then the sauces with an allergen, in one run',
            'A full clean at the end of the run',
            'A swab test for allergen residue',
          ],
          why: 'Allergen-free goes first, so that nothing is contaminated. The allergen products follow as one group, and after the full clean the swab test shows whether it worked.',
        },
      ],
      situation: {
        scene: 'You’re at a bakery ingredients client. The mixing department is “always behind”. The planner orders the week by delivery date, so allergen and non-allergen mixes alternate many times a day.',
        ask: 'What do you propose to the planner and the production manager?',
        model: 'How many hours a week go to full allergen cleans now, and how many would a sequence with allergen-free mixes first and allergen mixes last save? Can we group by allergen within each day while still meeting delivery dates? And can we pre-weigh the next batch while the current one mixes? Let’s draw last week as a Gantt chart and count the hours.',
        rubric: [
          'Counts the hours lost to full cleans in the current order',
          'Proposes allergen sequencing within the delivery constraints',
          'Adds pre-weighing and a Gantt chart of the real week',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds why the order of products in a batch plant changes its capacity.',
      terms: [
        {
          term: 'Allergen sequencing',
          def: 'Running allergen-free products first and allergen products last, grouped in one run, so fewer full cleans are needed.',
        },
        {
          term: 'Allergen',
          def: 'A substance that can cause a reaction in sensitive people; EU rules list 14 that must be declared.',
        },
        {
          term: 'Gantt chart',
          def: 'A plan with one row per vessel and a bar per batch or clean along a time line.',
        },
        {
          term: 'Pre-weighing',
          def: 'Preparing the raw materials for the next batch while the vessel is still busy with the current one.',
        },
        {
          term: 'Working volume',
          def: 'The fill range of a vessel between minimum (stirrer covered) and maximum (room for foam).',
        },
      ],
    },
    {
      id: 'eng.process.debottleneck',
      gist: 'The lowest step in the capacity profile, utilities included, is the bottleneck; fix it and the next one appears.',
      title: 'Debottlenecking a process plant',
      pre: [
        {
          q: 'A batch plant has a reactor of 3 hours per batch, a filter of 5 hours and a dryer of 4 hours. Management wants a second reactor. What does that do to the output?',
          options: [
            'It doubles, because the reactor stage then runs twice as fast',
            'It rises by about a third, since the reactor was the slowest stage',
            'It stays the same, because the filter still sets the pace',
            'It falls, because the filter must now serve two reactors',
          ],
          answer: 'It stays the same, because the filter still sets the pace',
          why: 'The filter needs 5 hours per batch, longer than any other stage, so it sets the pace. A faster reactor stage only makes batches wait for the filter.',
        },
      ],
      parts: [
        {
          id: 'profile',
          title: 'The capacity profile',
          teach: [
            'Debottlenecking means raising the capacity of an existing plant step by step. Start with a capacity profile: the capacity of every stage, including utilities, in the same unit, such as hours per batch or tonnes per day, next to the demand.\n\nThe lowest one is the bottleneck. Fix it and the next one shows up, so always calculate where the limit goes after each step.',
          ],
          why: [
            'A plant cannot go faster than its slowest step, so only speeding up that step helps. Once it is faster, the next step is the limit. That is why you recalculate after every change where the limit moves to.',
          ],
          simpler: [
            'Think of a motorway where one stretch is narrower than the rest. If you widen that stretch, the queue moves to the next narrow stretch. So after every fix a new bottleneck appears, and you have to look again.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'options',
          title: 'Cheap first, change control',
          teach: [
            'Work through the options from cheap to expensive. First the time: waiting, cleaning and lab release, found in the batch reports. Then a bigger batch within the working volume, if heat removal and mixing allow it: a bigger batch cools and mixes worse. Then a parallel unit. A new line comes last.\n\nA first filter is cost per added tonne: investment divided by the extra tonnes per year. Payback and risk come after.',
            'In regulated plants a change is not just engineering. In pharma, and in much of food, a new batch size or a new piece of equipment goes through change control: a formal review of the risk, the documents and the tests needed.\n\nIn pharma it may need new validation batches; the US FDA’s 2011 guidance on process validation names three stages: process design, process qualification and continued process verification. That can add months, so ask early what a change triggers.',
          ],
          why: [
            'Winning time needs no new equipment, a bigger batch or a parallel unit costs equipment, a new line costs a new plant. Try cheap first, and pay for the expensive only if the cheap fall short.',
            'A change to a regulated process must prove that the product is still the same. That proof, in documents and test batches, takes time, so it has to count early in the plan.',
          ],
          simpler: [
            'Think of a draughty workshop that is too cold. First seal the gaps, then a better heater, and only as a last step put up a new building. That way you pay for the costly step only when the cheap fixes fall short.',
            'Think of a lift that is being modified. Before it may open again, an inspector must assess everything. That takes time and so belongs early in your plan, otherwise the lift stands still while everyone waits.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'utilities',
          title: 'Hidden bottlenecks',
          teach: [
            'Utilities are hidden bottlenecks: steam, cooling water, chilled water, compressed air, CIP stations, the waste water plant. A reactor that runs 20% faster may need 20% more cooling at its peak, and the chiller may not have it.\n\nIn a capacity profile, give each utility its own line, with the most the pump or the heat exchanger can deliver.',
          ],
          why: [
            'A utility must deliver enough at the peak for all units at once. If you make one unit faster, it asks for more at its peak, and the utility often has no such reserve.',
          ],
          simpler: [
            'Think of a power strip into which you plug more and more appliances. Each appliance works fine, but together they draw more current than the circuit can take, and then the fuse blows. A utility is such a power strip.',
          ],
          ask: ['r4'],
        },
        {
          id: 'proven',
          title: 'Demonstrated capacity',
          teach: [
            'Experts argue about which capacity to use. Design capacity is what the plant was built for; demonstrated capacity is the best rate it has sustained, for example over a month. Plans built on design capacity tend to fall short.\n\nA typical failure: buying a second unit for a stage that was never the bottleneck. A sharp question: “What is our demonstrated capacity per stage, and which stage is next after this fix?”',
          ],
          why: [
            'A design capacity assumes ideal conditions. Demonstrated capacity contains all the real disturbances, such as waiting and breakdowns. That is why a plan on design capacity usually disappoints.',
          ],
          simpler: [
            'Think of a marathon runner. The pace the runner dreams of is faster than the pace that was sustained in the latest races. If you plan on the dream pace, you will be late.',
          ],
          example: {
            kind: 'faded',
            text: 'A batch plant makes 2 tonnes per batch and runs 8,000 hours a year. Stages: two reactors of 8 hours (4 hours per batch together), one filter of 3.5 hours, one dryer of 4.5 hours. The dryer is the bottleneck: 3,556 tonnes a year.\n\nOption A: a better filter cloth leaves less water in the cake, which cuts drying to 3.8 hours. Cost €150,000. The reactors at 4 hours per batch then limit it: 4,000 tonnes a year, 444 more.\n\nOption B: a second dryer, so 2.25 hours per batch. Cost €2.5 million. The reactors limit it then too: the same 4,000 tonnes.',
            ask: 'Which option do you pick, and what is your next question if the plant wants to get still more out afterwards?',
            reveal: 'Option A: the same extra 444 tonnes for about €340 per tonne per year, against about €5,600 for option B. The second dryer buys nothing beyond the reactor limit.\n\nThe next question is what the reactors can do: can their cycle time get shorter (cleaning, waiting, lab release), or is an extra reactor needed? Only then does the next step run into its limit.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “A second dryer just moves the bottleneck to the reactors. Fix the filter cake first.”',
      recall: [
        {
          q: 'A batch plant has a mixer, two reactors working in parallel and a filler. A single reactor takes longer per batch than any other unit, so a colleague calls the reactors the bottleneck. What do you check first?',
          options: [
            'Whether the reactors have the most breakdowns in the batch reports',
            'Whether both reactors together still take longer per batch than the rest',
            'Whether one reactor alone takes longer per batch than the other stages',
            'Whether the reactors are the stage with the highest running cost',
          ],
          answer: 'Whether both reactors together still take longer per batch than the rest',
          why: 'Parallel units share the work: two reactors together deliver a batch in half the time of one. The bottleneck is the stage with the longest time per batch after counting its parallel units, so compare that figure, not the time of a single unit.',
        },
        {
          q: 'A plant compares two options that give a different number of extra tonnes per year for a different amount of money. Which figure do you put side by side first?',
          why: 'An option that costs a lot but also gives a lot can be cheaper per tonne than a small one. Only the cost per added tonne puts them on equal footing.',
          options: [
            'The total investment of the most expensive option',
            'The number of extra operators an option needs',
            'The investment divided by the extra tonnes per year',
            'The depreciation period of the whole investment',
          ],
          answer: 'The investment divided by the extra tonnes per year',
        },
        {
          q: 'A manager wants to know how much the plant can really deliver for a new order. What is the demonstrated capacity?',
          options: [
            'The capacity stated on the nameplates of the equipment',
            'The capacity the plant was originally designed and built for',
            'The capacity needed to meet next year’s sales plan in full',
            'The best rate the plant has really kept up, say over a month',
          ],
          answer: 'The best rate the plant has really kept up, say over a month',
          why: 'Demonstrated capacity is proven in practice; design and nameplate figures are promises.',
        },
        {
          q: 'A team has just removed the bottleneck at the reactors. What should the capacity profile tell them next?',
          options: [
            'Which stage or utility becomes the limit now, and at what rate',
            'That the plant now runs at its full design capacity everywhere',
            'That the reactors will need a second round of investment soon',
            'Nothing more: a plant has a single bottleneck, and it is now gone',
          ],
          answer: 'Which stage or utility becomes the limit now, and at what rate',
          why: 'Once one bottleneck goes, the next stage or utility sets the limit; knowing which and how much tells you what the fix is really worth.',
        },
        {
          q: 'A team makes a reactor 30% faster. Which utility question do you ask before you are pleased?',
          options: [
            'Is there enough room in the warehouse for the extra raw material?',
            'Can the chiller remove enough heat at the peak for the reaction?',
            'Is the reactor still in the right place on the block diagram?',
            'Does the reactor need a new nameplate after the change?',
          ],
          answer: 'Can the chiller remove enough heat at the peak for the reaction?',
          why: 'A faster reactor gives off more heat in the same time. If the cooling has no reserve, it becomes the new bottleneck.',
        },
      ],
      practice: [
        {
          q: 'You look for extra capacity in an existing plant. Put the options in the order in which you try them, from cheap to expensive.',
          kind: 'order',
          items: [
            'Win time: waiting, cleaning and lab release',
            'A bigger batch within the working volume',
            'A parallel unit',
            'A new line',
          ],
          why: 'Winning time costs the least and a new line the most. Every cheaper step that gives enough makes the more expensive one unnecessary.',
        },
        {
          q: 'Match each term with what it is.',
          kind: 'match',
          pairs: [
            ['Design capacity', 'What the plant was built for'],
            ['Demonstrated capacity', 'The best rate that was really sustained'],
            ['Change control', 'A formal review of risk, documents and tests'],
            ['Capacity profile', 'The capacity of each step beside the demand'],
          ],
          why: 'Design and demonstrated are two different numbers, and the profile puts the steps beside the demand. Change control is the proof that a change is safe.',
        },
      ],
      situation: {
        scene: 'You’re at a pharma client. Demand is 25% above capacity, and the site proposes a second granulation line for €8 million. The batch reports show long waits for QC release, and nobody has made a capacity profile.',
        ask: 'What do you ask before the €8 million goes to the board?',
        model: 'What is the demonstrated capacity of each stage, including utilities and QC, against the demand? Is granulation really the bottleneck, or is it the waiting for release? Which cheaper options come first, such as cutting release time or better use of the line, and what does each cost per added tonne? And what does each option trigger in change control and validation, and how long will that take?',
        rubric: [
          'Asks for a capacity profile with demonstrated capacity, utilities and QC',
          'Works from cheap options to expensive, with cost per added tonne',
          'Asks what each change triggers in change control and validation',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds why a debottleneck study starts with a capacity profile, not with a new machine.',
      terms: [
        {
          term: 'Debottlenecking',
          def: 'Raising the capacity of an existing plant step by step by removing one limit after another.',
        },
        {
          term: 'Capacity profile',
          def: 'The capacity of every stage and utility in one unit, side by side with demand.',
        },
        {
          term: 'Change control',
          def: 'A formal review of the risk, documents and tests needed before a change in a regulated plant.',
        },
        {
          term: 'Demonstrated capacity',
          def: 'The best rate a plant has actually sustained, for example over a month, as opposed to its design capacity.',
        },
      ],
    },
  ],
};
