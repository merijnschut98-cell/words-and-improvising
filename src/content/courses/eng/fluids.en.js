// eng.fluids (EN): Pumps, flow and heat as 4 topics × 4 levels: flow and pressure in pipes, pumps, heat transfer and heat exchangers, steam and utilities.
export default {
  lessons: [
    // Topic: Flow and pressure in pipes
    {
      id: 'eng.fluids.flow',
      gist: 'Friction uses up the pressure the pump makes; in turbulent flow the pressure drop grows roughly with the square of the flow.',
      title: 'Pressure, flow and pressure drop',
      pre: [
        {
          q: 'The flow through an existing pipe doubles. The flow is turbulent (swirling), as in most process pipes. What happens to the pressure lost to friction in the pipe, roughly?',
          options: ['It roughly doubles, in step with the flow', 'It stays the same, because the pipe is unchanged', 'It roughly quadruples', 'It halves, because the liquid moves faster'],
          answer: 'It roughly quadruples',
          why: 'In turbulent flow the friction pressure drop rises roughly with the velocity squared: 2 × 2 = 4.',
        },
      ],
      parts: [
        {
          id: 'head',
          title: 'Pressure and head',
          teach: [
            'Liquids flow from high to low pressure. A pump makes the pressure; pipes, bends, valves, filters and heat exchangers (units that pass heat from one liquid to another) use it up through friction.\n\nPump people talk in head: the height in metres to which the pump could lift the liquid. 10 m of water is about 1 bar. A centrifugal pump, one with a spinning wheel inside, gives the same head with any thin liquid; the pressure that head gives scales with density, the mass per m³.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'drop',
          title: 'Pressure drop and flow',
          teach: [
            'The pressure drop is the pressure lost to friction between two points. In turbulent flow, the swirling flow found in most process pipes, it rises roughly with the velocity squared. Double the flow in the same pipe and the drop roughly quadruples.\n\nThat is why pushing more through an existing line often fails: the pump can’t deliver the extra pressure. One pipe size larger lowers the velocity, and the drop falls sharply.',
          ],
          ask: ['r0'],
        },
        {
          id: 'speed',
          title: 'Velocity and pipe size',
          teach: [
            'Velocity = flow / pipe cross-section, the area of the inside circle. Typical design velocities for water-like liquids are 1 to 3 m/s. Above that, erosion (the liquid wearing the pipe away), noise and pressure drop climb; below it, solids may settle.\n\nPipe size is given as DN, the nominal diameter in mm: DN50 is roughly 50 mm inside. The real bore depends on the wall thickness, so ask for it when the numbers get tight.',
          ],
          ask: ['r4'],
        },
        {
          id: 'laminar',
          title: 'Laminar or turbulent',
          teach: [
            'Slow, thick flow is laminar: layers slide smoothly past each other, fastest in the centre. Most flows of thin liquids are turbulent.\n\nThe Reynolds number tells which: density × velocity × diameter / viscosity (how thick the liquid is). Below about 2,300 the flow is laminar, above about 4,000 turbulent. Water at 1.4 m/s in a 50 mm pipe gives about 70,000; a thick syrup in the same pipe can drop below 100. Turbulence mixes and transfers heat well; laminar flow heats up slowly.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'fittings',
          title: 'Fittings, filters and pipe choice',
          teach: [
            'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same. A clogged strainer, a coarse filter that catches debris, can lose several times the pressure of a clean one.\n\nExperts argue over pipe size: a bigger pipe costs more to buy, a smaller one costs pumping energy for twenty years. A sharp question when a line won’t deliver: “What is the pressure before and after each filter and valve, right now?”',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling water circuit pumps 10 m³ per hour through a DN50 line. The velocity is about 1.4 m/s and the friction drop is 0.8 bar.\n\nA new machine needs double the flow, 20 m³ per hour. The velocity becomes 2.8 m/s and the drop roughly four times larger, about 3.2 bar. The pump can only add 2 bar at that flow, so it won’t work. With a DN80 line the velocity falls to about 1.1 m/s and the drop to roughly 0.3 bar: the pipe, not the pump, was the problem.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Double the flow in that line and you need four times the pressure. The pump won’t make it, so we upsize the pipe.”',
      recall: [
        {
          q: 'A pipe has a friction pressure drop of 0.5 bar at 12 m³ per hour, turbulent flow. The flow is raised to 18 m³ per hour in the same pipe. Roughly what happens to the drop?',
          options: ['It rises in proportion to the flow, to about 0.75 bar', 'It rises with the square of the flow, to about 1.1 bar', 'It stays about the same, because the pipe has not changed', 'It becomes about three times larger, to about 1.5 bar'],
          answer: 'It rises with the square of the flow, to about 1.1 bar',
          why: 'In turbulent flow the drop grows roughly with the flow squared: one and a half times the flow gives about 2.25 times the drop, so about 1.1 bar.',
        },
        {
          q: 'A pump delivers 30 m of head pumping water. Using 10 m of water ≈ 1 bar, how much pressure does it add, in bar?',
          number: 3,
          tolerance: 0.1,
          unit: 'bar',
          hint: 'Divide the head in metres by the metres of water that make one bar.',
          why: '30 m / 10 m per bar = 3 bar.',
        },
        {
          q: 'The same centrifugal pump, at the same flow and speed, now pumps a thin liquid with a density of 1,200 kg/m³ instead of water (1,000 kg/m³). What changes?',
          options: ['The head in metres drops by about 20%, the pressure stays the same', 'Same head in metres, about 20% more pressure in bar', 'Head and pressure both stay the same as with water', 'The flow roughly doubles because the liquid is heavier'],
          answer: 'Same head in metres, about 20% more pressure in bar',
          why: 'A centrifugal pump gives the same head for any thin liquid; pressure = density × g × head, so it rises with density: 1,200 / 1,000 = 20% more.',
        },
        {
          q: 'Why does a thick sauce heat up slowly in a tube heat exchanger?',
          options: ['It flows laminar, with little mixing near the wall', 'A thick sauce has a lower specific heat, so it warms up more slowly', 'The flow is too fast, so the sauce spends too little time in the tube', 'The tube wall conducts the heat to the sauce too poorly'],
          answer: 'It flows laminar, with little mixing near the wall',
          why: 'Laminar flow has a slow layer at the wall and little mixing, so heat moves in slowly.',
        },
        {
          q: 'Which statements about pipe size and velocity are right? Choose all that apply.',
          kind: 'all',
          options: ['For water-like liquids designers often aim for 1 to 3 m/s', 'DN50 means an inside diameter of 50 mm, whatever the wall thickness', 'Too high a velocity gives more erosion, noise and pressure drop', 'At too low a velocity solids can settle', 'The faster the flow, the less friction there is'],
          answers: ['For water-like liquids designers often aim for 1 to 3 m/s', 'Too high a velocity gives more erosion, noise and pressure drop', 'At too low a velocity solids can settle'],
          why: 'Both too fast and too slow have a price, which is why 1 to 3 m/s is the usual design velocity. DN is a nominal size: the real bore depends on the wall thickness. More velocity gives more friction, not less.',
        },
        {
          q: 'A line does not deliver the flow you expect. Put the steps of the approach in the right order.',
          kind: 'order',
          items: ['At the real flow, measure the pressure before and after each filter and valve', 'Compare each drop with the datasheet or the expectation', 'Find the part with the biggest deviation, for example a clogged filter', 'Fix that part before you order a bigger pump or line'],
          why: 'First measure, then compare, then find the real bottleneck and only then fix it. A clogged filter or a throttled valve is far cheaper to fix than a bigger pump.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Head', 'Pump pressure expressed in metres of liquid'],
            ['DN', 'Nominal pipe diameter in mm'],
            ['Laminar', 'Calm flow in layers, with little mixing'],
            ['Turbulent', 'Swirling flow that mixes and transfers heat well'],
          ],
          why: 'Head and DN are measures for pump and pipe; laminar and turbulent are the two kinds of flow.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics client. They want to raise the flow in a cooling water circuit by 40% to cool a new machine, using the existing pipes and pump.',
        ask: 'What do you ask?',
        model: 'What is the pressure drop in the circuit now, and what would 40% more flow do to it: roughly 1.4² = 2 times the friction drop? Where on its curve, its graph of head against flow, does the pump run, and can it deliver that head at the higher flow? Which section of pipe has the highest velocity? Maybe one undersized section or a clogged filter is the real limit.',
        rubric: [
          'Expects the friction drop to rise with flow squared',
          'Checks the pump curve at the new flow',
          'Looks for the narrowest section or a restriction such as a filter',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why you can’t just push twice as much through the same pipe.',
      terms: [
        { term: 'Head', def: 'Pump pressure expressed as metres of liquid column; 10 m of water is about 1 bar.' },
        { term: 'Pressure drop', def: 'Pressure lost to friction in pipes, valves and equipment; grows with velocity squared in turbulent flow.' },
        { term: 'DN', def: 'Nominal pipe diameter in mm; the real inside diameter depends on the wall thickness.' },
        { term: 'Laminar', def: 'Smooth flow in layers, typical of slow or thick liquids; little mixing.' },
        { term: 'Turbulent', def: 'Swirling flow, typical of thin liquids in process pipes; mixes and transfers heat well.' },
        { term: 'Reynolds number', def: 'Number that tells laminar (below about 2,300) from turbulent (above about 4,000) flow.' },
      ],
    },
    {
      id: 'eng.fluids.friction',
      gist: 'Pressure drop = f × (L / D) × ρ × v² / 2, with friction factor f from the Moody chart in turbulent flow.',
      title: 'Pipe friction: Darcy–Weisbach and the Moody chart',
      pre: [
        {
          q: 'An old carbon steel cooling water line delivers clearly less flow than when it was new, with the same pump at the same speed. What is the most likely reason?',
          options: ['The water has become noticeably thicker over the years', 'Pumps lose half their head after five years', 'Old pipes leak so badly that the flow meter reads very low', 'Rust and scale made the wall rougher and the bore narrower'],
          answer: 'Rust and scale made the wall rougher and the bore narrower',
          why: 'Corrosion and deposits raise the wall roughness and shrink the inside diameter; both raise the friction pressure drop, so the duty point moves to less flow.',
        },
      ],
      parts: [
        {
          id: 'equation',
          title: 'The Darcy–Weisbach equation',
          teach: [
            'Engineers calculate pipe friction with the Darcy–Weisbach equation: pressure drop = f × (L / D) × ρ × v² / 2. L is the pipe length, D the inside diameter, ρ (rho) the density and v the velocity.\n\nThe last part, ρ × v² / 2, is the velocity head expressed as pressure: for water at 2 m/s it is 2,000 Pa, 0.02 bar. Twice the length doubles the drop; twice the velocity makes it four times larger.',
          ],
          ask: ['r0'],
        },
        {
          id: 'factor',
          title: 'Friction factor and the Moody chart',
          teach: [
            'f is the friction factor, a number without units. It depends on two things: the Reynolds number from the previous lesson, and the roughness of the wall compared with the diameter.\n\nIn laminar flow it is simply 64 / Reynolds number. In turbulent flow engineers read it from the Moody chart, published by Lewis Moody in 1944: a graph of f against the Reynolds number, with one curve for each relative roughness. For commercial steel pipes in turbulent water flow, f is typically 0.015 to 0.03.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'rough',
          title: 'Roughness, rust and scale',
          teach: [
            'Roughness is the height of the bumps on the inside wall. New drawn stainless steel, as in food plants, is about 0.0015 mm; new commercial carbon steel about 0.045 mm. Rust and scale make old pipes far rougher and also narrow the bore.\n\nThat is the classic slow loss: the same pump delivers a bit less every year, and nobody notices until a new user is added.',
          ],
          ask: ['r4'],
        },
        {
          id: 'minor',
          title: 'Bends, valves and strainers',
          teach: [
            'Bends, tees, valves and strainers add a minor loss: K × ρ × v² / 2, with K a number per fitting from tables. An open gate valve has K of about 0.2; a 90° elbow roughly 0.2 to 1.5, depending on its type and size; a fully open globe valve, where the flow turns through a seat, around 5 to 10.\n\nIn a compact plant with many fittings, the minor losses can be as large as the straight pipe.',
          ],
          example: {
            kind: 'worked',
            text: 'A dairy pumps cleaning water at 2 m/s through 100 m of stainless pipe with an 80 mm bore. The Reynolds number is about 160,000, so turbulent; for smooth stainless the Moody chart gives about 0.017, rounded up here to f ≈ 0.02 for welds and some ageing.\n\nThe straight pipe then loses about 0.5 bar. Ten elbows at K = 0.5 add about 0.1 bar together and one open globe valve at K = 8 another 0.16 bar.\n\nIn total about 0.76 bar, and a third of it is in the fittings. Swapping the globe valve for a low-loss valve saves 0.16 bar on every run.',
          },
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Estimate or measurement',
          teach: [
            'Experts know these numbers are estimates. Fluid mechanics textbooks treat friction factors from the Moody chart as good to roughly 15%, and real roughness after ten years is a guess.\n\nSo a calculated pressure drop is a starting point, not a fact. When a line underperforms, a measured drop beats any calculation. A sharp question: “Is that pressure drop calculated, or did someone measure it at this flow?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Half the pressure drop in that skid is fittings. Before you buy a bigger pump, count the elbows and look at that globe valve.”',
      recall: [
        {
          q: 'Water flows through a pipe and the velocity doubles, with the same pipe and the same friction factor. What happens to the friction pressure drop?',
          options: ['It doubles', 'It becomes four times larger', 'It becomes eight times larger', 'It rises by half'],
          answer: 'It becomes four times larger',
          why: 'The pressure drop contains v², so a doubled velocity makes it four times larger. Doubling the length would only double it.',
        },
        {
          q: 'A glucose syrup flows laminar through a pipe. What does the friction factor f depend on then?',
          options: ['Only on the Reynolds number: f = 64 / Re', 'Mostly on the roughness of the wall, as in turbulent flow', 'On the pump speed and the pipe length', 'On the pump material and the number of bends'],
          answer: 'Only on the Reynolds number: f = 64 / Re',
          why: 'In laminar flow f is simply 64 divided by the Reynolds number; wall roughness hardly matters then. Only in turbulent flow do you read f off the Moody chart.',
        },
        {
          q: 'On a Moody chart, which two things do you need to read off the friction factor for turbulent flow?',
          options: ['The Reynolds number and the relative roughness', 'The pump speed and the total length of the pipe', 'The liquid temperature and the number of bends', 'The flow in m³ per hour and the price of the pipe'],
          answer: 'The Reynolds number and the relative roughness',
          why: 'The Moody chart plots f against the Reynolds number, with one curve per relative roughness: wall roughness divided by diameter.',
        },
        {
          q: 'A fully open globe valve sits in a line next to a fully open gate valve of the same size. Which one loses more pressure, and why?',
          options: ['The gate valve, because its gate hangs partly in the flow', 'Both lose the same pressure when they are fully open', 'The globe valve, because the flow has to turn through its seat', 'Neither loses any pressure when it is fully open'],
          answer: 'The globe valve, because the flow has to turn through its seat',
          why: 'An open gate valve leaves a nearly straight bore (K about 0.2); a globe valve forces the flow up and around through a seat (K around 5 to 10).',
        },
        {
          q: 'Which statements about wall roughness and old pipes are right? Choose all that apply.',
          kind: 'all',
          options: ['New stainless steel is rougher than new carbon steel', 'Rust and scale make the wall rougher', 'At the same flow an old pipe has the same drop as a new one', 'Scale also narrows the pipe', 'Roughness mainly determines the friction in laminar flow'],
          answers: ['Rust and scale make the wall rougher', 'Scale also narrows the pipe'],
          why: 'Rust and scale raise the roughness and shrink the bore, and both raise the pressure drop. New drawn stainless is smoother than new carbon steel, and roughness matters mainly in turbulent flow.',
        },
        {
          q: 'A calculation gives 0.5 bar pressure drop for a line; a measurement at the same flow gives 0.9 bar. What is the best response?',
          kind: 'best',
          options: ['Stay with the calculation: the Moody chart is accurate enough', 'Trust the measurement and find where the extra loss sits, for example in scale or a strainer', 'Take the average of the two, 0.7 bar, as the pressure drop', 'Order a bigger pump to cover the difference'],
          answer: 'Trust the measurement and find where the extra loss sits, for example in scale or a strainer',
          close: 'Take the average of the two, 0.7 bar, as the pressure drop',
          why: 'A measured drop beats any calculation: friction factors are estimates and the real roughness after years is a guess. A gap of nearly double points to a loss you can find and fix before you spend money on a pump.',
        },
      ],
      practice: [
        {
          q: 'Match each symbol with what it means in the friction formulas.',
          kind: 'match',
          pairs: [
            ['f', 'Friction factor, a number without units'],
            ['L / D', 'Pipe length divided by inside diameter'],
            ['ρ × v² / 2', 'Velocity head, expressed as pressure'],
            ['K', 'Number per fitting for the minor loss'],
          ],
          why: 'Together they make up the equations for straight pipe and for bends, valves and strainers.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy. The CIP system, which cleans tanks and pipes in place without taking them apart, struggles to reach its cleaning velocity in the longest line. Cleaning guidelines often ask for about 1.5 m/s or more. The project engineer wants a bigger CIP supply pump.',
        ask: 'What do you ask before the pump is ordered?',
        model: 'What velocity do we actually reach in that line, measured, and what drop does the pump see there? How long is it, what bore, and how many bends, valves and strainers are in it? Is a fitting such as a globe valve or a half-blocked strainer eating the pressure? Has the line been extended over the years? A bigger pump fights the fittings; removing a few big losses may be cheaper.',
        rubric: [
          'Asks for measured velocity and pressure drop in that line',
          'Looks at length, bore and the minor losses of fittings',
          'Considers removing big losses before buying a bigger pump',
        ],
      },
      sayIt: 'Explain to a project engineer in 60 seconds what the friction factor is and why fittings matter.',
      terms: [
        { term: 'Darcy–Weisbach equation', def: 'Pressure drop = friction factor × (length / diameter) × density × velocity² / 2; the standard pipe friction formula.' },
        { term: 'Friction factor', def: 'The number f in Darcy–Weisbach; depends on the Reynolds number and the relative roughness of the wall.' },
        { term: 'Moody chart', def: 'Graph of the friction factor against the Reynolds number, one curve per relative roughness (Moody, 1944).' },
        { term: 'Roughness', def: 'Height of the bumps on a pipe’s inside wall; rises with rust and scale and raises friction.' },
        { term: 'Minor loss', def: 'Pressure drop in a fitting such as a bend or valve: K × density × velocity² / 2.' },
      ],
    },
    {
      id: 'eng.fluids.valves',
      gist: 'A control valve sets flow by pressure drop: for water, flow = Kv × √(drop in bar); every bar in it is wasted pump energy.',
      title: 'Control valves, Kv and pressure surges',
      pre: [
        {
          q: 'A control valve on a cooling water line sits at 15% open almost all year. What does that most likely tell you?',
          options: ['The valve is well chosen for this job and needs no change', 'The flow meter in the line is broken and reads far too high', 'The pipe is too small for the flow, so the valve barely opens', 'Valve and pump are oversized, so pressure burns in the valve'],
          answer: 'Valve and pump are oversized, so pressure burns in the valve',
          why: 'A valve that barely opens is throttling away pressure the pump makes for nothing, and it controls poorly near its seat.',
        },
      ],
      parts: [
        {
          id: 'kv',
          title: 'Kv: the size of a valve',
          teach: [
            'A control valve changes flow by adding pressure drop. It is the usual final element of a control loop (see Process engineering basics).\n\nValve size is given as the Kv value: the flow of water in m³ per hour through the open valve at a drop of 1 bar. For water, flow = Kv × √(pressure drop in bar); for other liquids divide the drop by the relative density first. Americans use Cv, in US gallons per minute at 1 psi: Cv ≈ 1.16 × Kv.',
          ],
          ask: ['r0'],
        },
        {
          id: 'authority',
          title: 'Valve authority and oversizing',
          teach: [
            'Valve authority is the share of the circuit’s pressure drop that the valve takes. Too little and the valve hardly changes the flow until it is almost shut; designers often aim for roughly 0.3 to 0.5.\n\nBut every bar in a valve is pump energy burned. A DOE and Hydraulic Institute sourcebook notes that many control valves normally run less than 50% open: a sign of oversizing. A valve that lives below 20% or above 80% open is worth a look.',
          ],
          ask: ['r4'],
        },
        {
          id: 'survey',
          title: 'The pressure survey',
          teach: [
            'A pressure survey shows where the pressure goes. Measure, at the real flow, the pressure at pump suction and discharge and before and after each exchanger, strainer and valve. Compare each drop with its datasheet.\n\nYou quickly find the surprise: a strainer losing 1.2 bar where 0.3 is normal, a control valve burning 3 bar, a heat exchanger fouled shut.',
          ],
          example: {
            kind: 'faded',
            text: 'A pressure survey on the cooling water supply to a chemical reactor, at the normal flow of 20 m³ per hour: pump discharge 5.2 bar, after the heat exchanger 4.6 bar, before the control valve 4.4 bar, after the valve 1.4 bar, return to the tower 1.0 bar. The valve has a rated Kv of 40. At this flow it works at a Kv of about 11.5, roughly 29% of its rating, and it takes 3.0 of the 4.2 bar circuit drop: about 71%.',
            ask: 'What does this say about the valve, and what do you propose?',
            reveal: 'The valve is far larger than this duty needs and lives at under a third of its range, while it burns most of the pump pressure. About 2 bar of that is unnecessary: roughly 1.1 kW of hydraulic power lost all year, before pump and motor losses.\n\nTrim the impeller or add a speed drive, so the valve takes about 1 bar and still controls.',
          },
          ask: ['r2'],
        },
        {
          id: 'hammer',
          title: 'Pressure surges and water hammer',
          teach: [
            'A pressure surge, water hammer in a liquid line, follows a fast valve closure. The Joukowsky equation gives its size: rise = density × wave speed × change in velocity. In water-filled steel pipe the pressure wave travels at roughly 1,000 to 1,400 m/s; in plastic pipe much slower.\n\nStopping water at 1 m/s with a wave speed of 1,200 m/s gives a surge of about 12 bar. That bursts gaskets and shakes pipe supports loose.',
            'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'choice',
          title: 'Valve or speed control',
          teach: [
            'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less. Many plants combine them: the drive sets the pressure, the valve trims.\n\nA sharp question: “What is this valve’s position and pressure drop at normal flow?”',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “That valve sits at fifteen percent and drops three bar. We’re paying the pump to fight the valve.”',
      recall: [
        {
          q: 'The pressure drop across an open control valve in a water line becomes four times larger. What happens to the flow through the valve?',
          options: ['The flow doubles', 'The flow becomes four times larger', 'The flow stays the same', 'The flow halves'],
          answer: 'The flow doubles',
          why: 'For water, flow = Kv × √(pressure drop): four times the drop gives √4 = 2 times the flow.',
        },
        {
          q: 'A quick-closing valve stops water in a long steel line. According to the Joukowsky equation, what makes the pressure surge larger?',
          options: ['Closing the valve slowly instead of quickly', 'Switching from steel to plastic pipe', 'Stopping water that flows at a higher velocity', 'Stopping a lighter liquid than water'],
          answer: 'Stopping water that flows at a higher velocity',
          why: 'Surge = density × wave speed × change in velocity, so a larger velocity change gives a larger surge. Plastic pipe has a slower wave, a lighter liquid a lower density, and slow closing damps the surge.',
        },
        {
          q: 'In a pressure survey, a strainer shows 0.9 bar drop at design flow. Its datasheet gives 0.2 bar when clean. What do you conclude?',
          options: ['It is clogged: clean it and add a pressure-difference check', 'The datasheet is wrong; strainers in practice lose about 1 bar of pressure', 'The pump is too small for this circuit and must be replaced first', 'The strainer is fine: a higher drop just means it catches more dirt'],
          answer: 'It is clogged: clean it and add a pressure-difference check',
          why: 'More than four times the clean drop at the same flow means debris; a pressure-difference gauge across it tells operators when to clean.',
        },
        {
          q: 'An operator wants a valve on a long liquid line to close in one second. Why do engineers make such valves close slowly instead?',
          options: ['To spare the valve seat, which wears faster when it slams shut', 'Because fast-acting valves cost far more to buy', 'To give the flow meter in the line enough time to settle down', 'To avoid a surge that bursts gaskets and loosens supports'],
          answer: 'To avoid a surge that bursts gaskets and loosens supports',
          why: 'A fast closure stops the liquid suddenly; the Joukowsky surge can reach tens of bar.',
        },
        {
          q: 'Which statements about control valves in a cooling water circuit with a centrifugal pump are right? Choose all that apply.',
          kind: 'all',
          options: ['A valve that sits below 50% open for most of the year is often chosen too large', 'Valve authority tells how fast the valve closes', 'A valve that lives at 85% open has been chosen too large', 'A bar of pressure drop in a valve is pump energy lost as heat', 'The Kv value is the highest pressure the valve can take'],
          answers: ['A valve that sits below 50% open for most of the year is often chosen too large', 'A bar of pressure drop in a valve is pump energy lost as heat'],
          why: 'The DOE sourcebook notes that many control valves normally run less than half open: a sign of oversizing. The drop across the valve is pump energy burned. Valve authority is the share of the circuit drop the valve takes, Kv is a flow rating, and a valve that is almost fully open is more likely too small than too large.',
        },
        {
          q: 'A control valve sits at 20% open almost all year, while the pump runs at full speed. What is the best first question?',
          kind: 'best',
          options: ['How much pressure does that valve burn, and could a lower pump speed do that work?', 'Could the valve close more slowly, so there is no pressure surge?', 'Could the pump go one size up, so the valve has more to control?', 'What Kv is on the nameplate, and would a larger valve fit?'],
          answer: 'How much pressure does that valve burn, and could a lower pump speed do that work?',
          close: 'Could the valve close more slowly, so there is no pressure surge?',
          why: 'A valve that almost always sits nearly shut burns a lot of pump energy. A speed drive sets the pressure where it is needed and leaves the valve only to trim. A bigger pump or valve makes the loss larger, and how the valve closes is about surges, a different problem.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Kv', 'Flow of water in m³ per hour through the open valve at a drop of 1 bar'],
            ['Valve authority', 'The share of the circuit pressure drop that the valve takes'],
            ['Pressure surge', 'Sudden pressure rise when a valve closes quickly'],
            ['Surge vessel', 'Vessel on a long line that absorbs a pressure surge'],
          ],
          why: 'Kv and valve authority are about controlling the flow; surge and surge vessel are about what happens when a valve closes quickly.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. Operators complain about loud bangs in the hot water line each time a filling machine stops, and two gaskets have blown this quarter. Maintenance wants stronger gaskets.',
        ask: 'What do you ask?',
        model: 'What happens when the filler stops: does an automatic valve snap shut, and how fast? How long is the line, and what is the velocity in it? A fast closure gives a pressure surge of density × wave speed × velocity change, easily over 10 bar. Can the valve close slower, or can we fit a surge vessel? Stronger gaskets move the failure to the next weakest point.',
        rubric: [
          'Links the bangs to a fast valve closure and a pressure surge',
          'Asks for closing time, line length and velocity',
          'Proposes slower closing or a surge vessel instead of stronger gaskets',
        ],
      },
      sayIt: 'Explain to a maintenance supervisor in 60 seconds what a Kv value is and why a valve at 15% open wastes energy.',
      terms: [
        { term: 'Control valve', def: 'Valve with an actuator that a controller opens and closes to steer the process.' },
        { term: 'Kv value', def: 'Flow of water in m³ per hour through an open valve at 1 bar drop; Cv ≈ 1.16 × Kv.' },
        { term: 'Valve authority', def: 'The share of a circuit’s pressure drop taken by the control valve; often aimed at roughly 0.3 to 0.5.' },
        { term: 'Pressure survey', def: 'Measuring the pressure before and after each component at real flow, to see where the pressure goes.' },
        { term: 'Pressure surge', def: 'Water hammer in a liquid line: a pressure spike when flow stops fast; density × wave speed × velocity change.' },
      ],
    },
    {
      id: 'eng.fluids.sizing',
      gist: 'Friction pressure drop scales roughly with 1 / D⁵, so pipe size is an economic choice: the economic diameter has the lowest lifetime cost.',
      title: 'Pipe size and life-cycle cost',
      pre: [
        {
          q: 'At the same flow, a line’s inside diameter doubles. The flow stays turbulent with the same friction factor. Roughly what happens to the friction pressure drop?',
          options: ['It roughly halves', 'It falls to about a quarter', 'It falls to about a thirtieth', 'It stays about the same'],
          answer: 'It falls to about a thirtieth',
          why: 'At the same flow the drop scales with 1 / D⁵: 1 / 2⁵ = 1 / 32.',
        },
      ],
      parts: [
        {
          id: 'fifth',
          title: 'One size up: the fifth power',
          teach: [
            'At the same flow the velocity scales with 1 / D², and Darcy–Weisbach divides v² by D once more. So the friction drop scales with about 1 / D⁵.\n\nOne size up, from an 80 to a 100 mm bore: the drop falls by two-thirds. In a worked example in the DOE and Hydraulic Institute pumping sourcebook, going from a 6-inch to an 8-inch pipe cut the yearly friction pumping cost by about four times.',
          ],
          ask: ['r0'],
        },
        {
          id: 'economic',
          title: 'The economic pipe diameter',
          teach: [
            'So pipe size is an economic choice. A bigger pipe costs more to buy, support and insulate; a smaller one costs pumping energy every hour for decades. The economic pipe diameter is where the two together are lowest: the lowest life-cycle cost.\n\nThe usual 1 to 3 m/s design velocities are a stand-in for that sum. When energy gets dearer, the optimum moves to bigger pipes and lower velocities.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'power',
          title: 'What a pipe costs in energy',
          teach: [
            'Friction power is the power a pipe takes: pressure drop in Pa × flow in m³ per second gives watts of hydraulic power. Divide by the efficiency from grid to water, often only 50 to 70%, to get electricity.\n\nExample: 0.5 bar extra at 100 m³ per hour is about 1.4 kW hydraulic, about 2.1 kW electric at 65%, some 17,000 kWh a year at 8,000 hours.',
          ],
          ask: ['r1'],
        },
        {
          id: 'thick',
          title: 'Thick food products',
          teach: [
            'Thick food products break the simple rules. Yoghurt, sauces and chocolate are often shear-thinning: they get thinner the faster they are sheared, so viscosity is not one number. They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square.\n\nSizing them needs rheology data, measurements of how thickness changes with shear, and usually positive displacement pumps.',
          ],
          ask: ['r3'],
        },
        {
          id: 'retrofit',
          title: 'Relieving an existing line',
          teach: [
            'Experts in existing plants debate how to debottleneck a line. Replacing it with a bigger one stops production; a parallel line next to it splits the flow, and two equal lines each carry half, so the drop falls to about a quarter.\n\nTypical failure: a project picks the cheapest pipe and hands operations a pumping bill. A sharp question: “What does this line cost in pumping energy per year, compared with one size larger?”',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy plans a new 300 m whey line for 60 m³ per hour, running 6,000 hours a year. With f = 0.02: an 80 mm bore gives 3.3 m/s and a friction drop of 4.1 bar; a 100 mm bore gives 2.1 m/s and 1.35 bar. The larger stainless line costs about €18,000 more installed. Grid-to-water efficiency is 65%; power costs €0.15 per kWh. The pressure difference of about 2.8 bar costs roughly 7 kW of electricity at that efficiency: about 42,600 kWh and €6,400 a year.',
            ask: 'Which line do you choose, and what do you check before you decide?',
            reveal: 'The larger line: the extra cost pays back in about 2.8 years and the line lasts decades. The small line also sits at 3.3 m/s, above the usual velocity range.\n\nStill check the pump curve, because the smaller line also needs a bigger pump, and test the power price: with cheaper power the payback takes longer.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “The small pipe is cheaper on the purchase order and dearer every month after. Show me the twenty-year number.”',
      recall: [
        {
          q: 'At the same flow, a line’s inside diameter goes from 50 to 65 mm. Roughly what happens to the friction pressure drop?',
          options: ['It falls to roughly a quarter', 'It falls to about three-quarters, in proportion to the diameter', 'It halves, because the velocity falls with the diameter', 'It stays the same: the flow sets the pressure drop, not the pipe size'],
          answer: 'It falls to roughly a quarter',
          why: 'The drop scales with about 1 / D⁵. A pipe that is 30% wider keeps only about a quarter of the drop: the velocity falls with the diameter squared and the formula divides by D once more.',
        },
        {
          q: 'A line has 0.8 bar more friction drop than needed at 50 m³ per hour. Besides the pressure drop and the flow, which two things do you need to estimate the yearly electricity cost of that extra drop?',
          options: ['The efficiency from grid to water and the hours per year', 'The pipe length and the friction factor of the line', 'The Reynolds number and the roughness of the pipe wall', 'The purchase price of the pipe and of the pump'],
          answer: 'The efficiency from grid to water and the hours per year',
          why: 'Pressure drop × flow gives hydraulic watts. Dividing by the efficiency from grid to water (often 50 to 70%) gives electric watts, and multiplying by the running hours gives kWh a year.',
        },
        {
          q: 'A plant expects the electricity price to rise sharply. Why does that shift the economic pipe diameter on a new project?',
          options: ['Steel prices rise with the power price, so thinner pipes get cheaper', 'Dearer power makes a higher flow velocity in the pipe worthwhile', 'Pumping energy weighs more, so larger pipes pay off', 'It doesn’t: the pipe size follows from the flow and the fixed design velocity'],
          answer: 'Pumping energy weighs more, so larger pipes pay off',
          why: 'The optimum balances purchase cost against lifetime pumping cost; dearer energy tips it to bigger diameters.',
        },
        {
          q: 'A thick sauce flows laminar through a line. The flow goes up by 20%. Treat it as a simple liquid with constant viscosity. Roughly what happens to the friction drop?',
          options: ['It rises by about 44%', 'It roughly doubles', 'It stays the same', 'It rises by about 20%'],
          answer: 'It rises by about 20%',
          why: 'In laminar flow the friction drop rises roughly in proportion to velocity: 20% more flow, about 20% more drop. The 44% (1.2²) applies to turbulent flow.',
        },
        {
          q: 'Which statements about relieving a line that is too tight are right? Choose all that apply.',
          kind: 'all',
          options: ['Two equal parallel lines do not lower the drop, because the total flow stays the same', 'A parallel line next to the existing one splits the flow and lowers the drop', 'Replacing it with a larger line lowers the drop but stops production', 'A smaller line costs less pumping energy', 'First measure the drop per section, so you tackle the real bottleneck'],
          answers: ['A parallel line next to the existing one splits the flow and lowers the drop', 'Replacing it with a larger line lowers the drop but stops production', 'First measure the drop per section, so you tackle the real bottleneck'],
          why: 'Two equal lines each carry half the flow, so the drop falls to about a quarter. A larger line does the same but needs a stop. A smaller line costs more pumping energy, not less.',
        },
        {
          q: 'A project is choosing between a cheaper thin line and a dearer thick one. What is the best question?',
          kind: 'best',
          options: ['What does each option cost over its lifetime, pumping energy included?', 'Which option is cheapest to buy?', 'Which option keeps the velocity between 1 and 3 m/s?', 'Which option needs the least support?'],
          answer: 'What does each option cost over its lifetime, pumping energy included?',
          close: 'Which option keeps the velocity between 1 and 3 m/s?',
          why: 'The economic diameter is where purchase and pumping energy together are lowest. The design velocity is a rule of thumb for that sum, and the purchase price alone is the typical mistake: the project picks the cheapest pipe and hands operations a pumping bill.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Economic diameter', 'The diameter with the lowest life-cycle cost'],
            ['Shear-thinning', 'Getting thinner the faster it is sheared'],
            ['Rheology data', 'Measurements of how thickness changes with shear'],
            ['Friction power', 'Pressure drop times flow: the power a pipe takes'],
          ],
          why: 'The first and last terms belong to choosing the pipe size; the middle two to thick food products.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. A project to add a second reactor proposes a new 400 m transfer line in the smallest size that “fits the flow”, to stay in budget. The energy manager isn’t on the project team.',
        ask: 'What do you ask the project team?',
        model: 'What velocity and friction drop does the chosen size give, and what would one size larger give? How many hours a year will it run, and what is the pumping energy cost per year for each option? What is the extra purchase cost, and the payback time? Does the smaller line force a bigger pump? Let’s put the life-cycle cost of both options on one page before the budget decides.',
        rubric: [
          'Asks for velocity and drop for the chosen and the next size',
          'Turns the drop into yearly pumping energy and cost',
          'Compares life-cycle cost, not only purchase price',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why the cheapest pipe is often the most expensive.',
      terms: [
        { term: 'Economic pipe diameter', def: 'The pipe size where purchase cost plus lifetime pumping energy cost is lowest.' },
        { term: 'Life-cycle cost', def: 'All costs of an asset over its life: purchase, energy, operation, maintenance, downtime and disposal. Short: LCC.' },
        { term: 'Friction power', def: 'Pressure drop × flow: the hydraulic power lost to friction in a pipe, in watts.' },
        { term: 'Shear-thinning', def: 'Getting thinner the faster it is sheared, as yoghurt and many sauces do; viscosity is not one number.' },
      ],
    },
    // Topic: Pumps
    {
      id: 'eng.fluids.pumps',
      gist: 'The operating point of a centrifugal pump is where pump curve and system curve cross; a positive displacement pump needs a relief valve.',
      title: 'Pump curve, system curve and duty point',
      pre: [
        {
          q: 'A centrifugal pump, one with a spinning wheel inside, runs with its discharge valve (the valve on its outlet) fully closed. What happens?',
          options: ['Pressure rises a little, flow is zero and the liquid heats up', 'The pressure climbs until the pipe finally bursts open', 'The pump stops by itself as soon as the flow drops to zero', 'Nothing special happens: it is a normal operating point'],
          answer: 'Pressure rises a little, flow is zero and the liquid heats up',
          why: 'A centrifugal pump has a maximum head at zero flow; all its power then turns into heat in the trapped liquid.',
        },
      ],
      parts: [
        {
          id: 'centrifugal',
          title: 'The centrifugal pump',
          teach: [
            'Two pump families. A centrifugal pump spins an impeller, a wheel with curved vanes, and flings the liquid outward. It is simple, cheap and ideal for thin liquids and large flows.\n\nIts flow drops as the pressure against it rises, and against a closed valve it just churns: pressure tops out, flow is zero, and the trapped liquid heats up.',
          ],
          ask: ['r4'],
        },
        {
          id: 'displacement',
          title: 'The positive displacement pump',
          teach: [
            'A positive displacement pump (gear, lobe, screw, piston, diaphragm) pushes a fixed volume per turn, so its flow barely changes with pressure. It suits thick liquids, dosing and high pressures.\n\nBut against a closed valve the pressure climbs until something breaks. So it needs a relief valve: a spring-loaded valve that opens at a set pressure and sends the liquid back.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curves',
          title: 'Pump curve and system curve',
          teach: [
            'A centrifugal pump has a pump curve: head against flow, high at low flow and falling as flow rises. The pipework has a system curve: static head (height difference and vessel pressure to overcome) plus friction, which grows with flow squared.\n\nWhere the two curves cross is the duty point: the flow and head you actually get. Change the pipework, and the duty point moves along the pump curve.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'bep',
          title: 'The best efficiency point',
          teach: [
            'Every pump has a best efficiency point (BEP), the flow where it runs most efficiently and most smoothly. Running far from it, roughly below 70% or above 120% of the BEP flow, causes vibration, heating, and wear on the seals and bearings.\n\nThe mechanical seal, where the spinning shaft leaves the casing, is usually the first to go; vibration monitoring is in the module Maintenance. Many “bad pumps” are good pumps in the wrong place on their curve.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'throttle',
          title: 'Throttling and oversized pumps',
          teach: [
            'Throttling, closing a valve to cut the flow, moves the duty point by adding friction: it works, but burns energy across the valve. Hydraulic power = density × g × flow × head; the motor must supply that divided by the pump efficiency.\n\nWhy are so many pumps oversized? Each designer adds a safety margin on flow and head, and the margins stack up. A sharp question: “What are the real flow and head now, compared with the BEP?”',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling pump was chosen with its best efficiency point (BEP) at 100 m³ per hour, but the plant only needs 60, so a valve is half closed. At 60 m³ per hour the pump makes 45 m of head, while the pipework needs only 25 m: the other 20 m burn in the valve.\n\nThe hydraulic power at the pump is then about 7.4 kW, while only 4.1 kW is needed. About 3.3 kW is wasted in the valve: over 26,000 kWh a year at 8,000 hours, before motor and pump losses.\n\nAnd at 60% of its BEP flow the pump vibrates: seals last four months. Trimming the impeller (machining it to a smaller diameter) or a speed drive fixes both.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “That pump isn’t bad, it’s throttled back to 60% of BEP. Trim the impeller and I bet the seal problem goes away.”',
      recall: [
        {
          q: 'A gear pump, a positive displacement pump, is running and someone closes the discharge valve. What protects the pump and pipe?',
          options: ['A check valve in the discharge line', 'A pressure relief valve', 'A strainer on the suction side of the pump', 'Nothing: the flow simply stops'],
          answer: 'A pressure relief valve',
          why: 'A positive displacement pump keeps pushing volume, so pressure climbs until a relief valve opens or something breaks. A check valve only stops backflow.',
        },
        {
          q: 'What is the duty point of a centrifugal pump?',
          options: ['The flow printed on its nameplate by the pump maker', 'Where the pump curve and the system curve cross', 'The point on its curve with the highest head', 'The flow at which the pump starts to cavitate'],
          answer: 'Where the pump curve and the system curve cross',
          why: 'That is the only flow and head where what the pump delivers equals what the system needs.',
        },
        {
          q: 'A pump must keep delivering the same flow, but now against twice the head. What happens to the hydraulic power it gives to the water?',
          options: ['It stays the same, because the flow does not change', 'It becomes four times larger', 'It drops by half', 'It doubles, because power scales with the head'],
          answer: 'It doubles, because power scales with the head',
          why: 'Hydraulic power = density × g × flow × head. At the same flow and density the power doubles with the head: it is not a square.',
        },
        {
          q: 'A centrifugal pump runs at 40% of its best-efficiency flow, all year. What is the likely consequence?',
          options: ['It runs at its most efficient point', 'More vibration, heating, and seal and bearing wear', 'Less wear, because it pumps far less than it was built for', 'No noticeable consequence for the pump'],
          answer: 'More vibration, heating, and seal and bearing wear',
          why: 'Far left of BEP, flow inside the pump becomes unstable and loads the shaft, seals and bearings.',
        },
        {
          q: 'Which statements about a centrifugal pump are right? Choose all that apply.',
          kind: 'all',
          options: ['Its flow drops as the pressure against it rises', 'Against a closed valve it just churns and heats the trapped liquid', 'Its flow barely changes with pressure', 'It is simple and suits thin liquids and large flows', 'Against a closed valve it needs a relief valve'],
          answers: ['Its flow drops as the pressure against it rises', 'Against a closed valve it just churns and heats the trapped liquid', 'It is simple and suits thin liquids and large flows'],
          why: 'A centrifugal pump flings the liquid outward, so its flow drops as the pressure against it rises, and against a closed valve the pressure does not climb further. A fixed flow and a relief valve belong to the positive displacement pump.',
        },
        {
          q: 'Put the steps for finding the duty point of a centrifugal pump in the right order.',
          kind: 'order',
          items: ['Take the pump curve: head against flow', 'Draw the system curve: static head plus friction that grows with flow squared', 'Find where the two lines cross: the duty point', 'Compare the duty point with the pump’s BEP'],
          why: 'The duty point is where what the pump delivers equals what the system needs. Only then can you see whether the pump runs close enough to its BEP.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Impeller', 'Spinning wheel with curved vanes that flings the liquid outward'],
            ['Relief valve', 'Spring-loaded valve that opens at a set pressure'],
            ['BEP', 'The flow at which the pump runs most efficiently and smoothly'],
            ['Mechanical seal', 'Seal where the spinning shaft leaves the casing'],
          ],
          why: 'The impeller and relief valve belong to the pump type; the BEP and the mechanical seal to how long a pump lasts.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. The maintenance lead says pump P-204 “eats mechanical seals”, the seals where the shaft leaves the pump, and wants to switch to a more expensive brand.',
        ask: 'What do you ask before they buy?',
        model: 'Where on its curve does P-204 actually run: what are the real flow and head compared with its BEP? Is it throttled with a valve? Is there any sign of cavitation, boiling at the pump inlet, such as a gravel noise or a low suction tank? And is the seal type right for this liquid and temperature? A pump running far from BEP will eat any brand of seal.',
        rubric: [
          'Asks for the real duty point compared with the BEP',
          'Checks for throttling or an oversized pump',
          'Considers cavitation and the seal choice before blaming the brand',
        ],
      },
      sayIt: 'Explain to a maintenance planner in 60 seconds what a pump curve, a system curve and the duty point are.',
      terms: [
        { term: 'Centrifugal pump', def: 'A pump with a spinning impeller; its flow falls as the pressure against it rises.' },
        { term: 'Positive displacement pump', def: 'A pump that pushes a fixed volume per turn; needs a relief valve.' },
        { term: 'Pump curve', def: 'The maker’s graph of head against flow for a pump at a given speed.' },
        { term: 'System curve', def: 'The head the pipework needs at each flow: static head plus friction.' },
        { term: 'Duty point', def: 'Where the pump curve and the system curve cross: the real flow and head.' },
        { term: 'BEP', def: 'Best efficiency point: the flow where a pump runs most efficiently and smoothly.' },
      ],
    },
    {
      id: 'eng.fluids.speed',
      gist: 'For a centrifugal pump power scales with speed cubed, so speed control saves a lot in friction systems and less with large static head.',
      title: 'Speed control and the affinity laws',
      pre: [
        {
          q: 'A pump circulates water in a closed loop with no height difference, so all its head goes to friction. It is slowed to 80% speed. What happens to its power, roughly?',
          options: ['It drops to 80%, in step with the speed', 'It drops to 64%, with the speed squared', 'It drops to about half', 'It stays the same, because the loop is unchanged'],
          answer: 'It drops to about half',
          why: 'Power scales with speed cubed: 0.8 × 0.8 × 0.8 = 0.51.',
        },
      ],
      parts: [
        {
          id: 'laws',
          title: 'The affinity laws',
          teach: [
            'A VFD, variable frequency drive, changes motor speed by changing the frequency of the electricity it feeds the motor: 50 Hz is full speed on a European grid, 40 Hz is 80%.\n\nFor a centrifugal pump or fan, the affinity laws say: flow scales with speed, head with speed squared, and power with speed cubed. At 80% speed you get 80% flow, 64% head and about 51% power.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'throttle',
          title: 'Throttling or speed control',
          teach: [
            'Compare that with throttling: closing a valve to cut the flow. To get 80% flow that way, the pump keeps running at full speed and its power drops only a little, because the valve burns the extra head.\n\nOn systems that are mostly friction, such as circulation loops, ventilation and cooling circuits, speed control usually saves far more.',
          ],
          ask: ['r4'],
        },
        {
          id: 'static',
          title: 'Static head',
          teach: [
            'The catch is static head: the height or pressure the pump must overcome even at zero flow. If the pump has to lift liquid 30 m or push into a vessel at 5 bar, it must reach that head before any flow starts. Turn the speed down too far and flow collapses to zero.\n\nIn such systems the savings are smaller than the cube law suggests: ask what share of the head is static.',
          ],
          ask: ['r2'],
        },
        {
          id: 'extras',
          title: 'Gains and costs of the drive',
          teach: [
            'Other gains: gentle starts, no water hammer (the bang when flow stops suddenly), and control of pressure or flow straight from a sensor instead of a valve.\n\nCosts: the drive itself, about 3% drive losses, harmonics (distortion of the mains voltage that can heat transformers and upset other equipment), and bearing currents: small currents through the motor bearings that pit them. Motors and drives in depth: module Motors, drives and fluid power.',
          ],
          ask: ['r5'],
        },
        {
          id: 'profile',
          title: 'The load profile',
          teach: [
            'Experts warn that the cube law is optimistic: at low speed the motor and pump efficiencies drop too, so real savings are smaller. A common failure: a drive fitted but left at 50 Hz, with the old valve still throttling.\n\nSo engineers size the case with a load profile: how many hours a year at each flow. A sharp question: “Show me the speed and valve position over a normal week.”',
          ],
          example: {
            kind: 'worked',
            text: 'A circulation pump takes 30 kW at full speed in a friction-only loop. It runs 8,000 hours a year: 2,000 hours at full flow and 6,000 hours at 70% flow.\n\nIf a valve throttles it to 70% flow, the pump curve says it still draws about 25.5 kW: about 213,000 kWh a year in all. With a VFD at 70% speed the power falls to about 10 kW, with 3% drive losses on top: about 125,000 kWh a year in all.\n\nThat saves about 88,000 kWh a year, roughly €13,000 at €0.15 per kWh, for a drive costing a fraction of that.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s a closed loop, all friction. Put a drive on it and control it on differential pressure (the pressure difference across the loop); the valve can stay open.”',
      recall: [
        {
          q: 'A pump in a friction-only loop is slowed to 50% speed, with no drive losses. Roughly what happens to its power?',
          options: ['It roughly halves', 'It falls to about a quarter', 'It falls to about an eighth', 'It falls to about 70%'],
          answer: 'It falls to about an eighth',
          why: 'Power scales with speed cubed, so half the speed gives about an eighth of the power. The flow halves, and the head falls to a quarter.',
        },
        {
          q: 'A centrifugal pump delivers 200 m³ per hour at full speed in a friction-only loop. It is slowed to 75% speed. Using the affinity laws, what flow does it deliver, in m³ per hour?',
          number: 150,
          tolerance: 1,
          unit: 'm³/h',
          hint: 'Flow scales in direct proportion to speed.',
          why: 'Flow scales with speed: 0.75 × 200 = 150 m³ per hour.',
        },
        {
          q: 'Where does a VFD on a pump usually save the least energy?',
          options: ['On a closed circulation loop with no height difference', 'On a pump that mostly lifts water against a large fixed height', 'On a ventilation fan that runs at part load for most of the day', 'On a circulation pump with a lot of friction and a control valve almost closed'],
          answer: 'On a pump that mostly lifts water against a large fixed height',
          why: 'With high static head, speed can drop only a little before flow stops, so the cube law gains are small.',
        },
        {
          q: 'What is the key input to estimate the yearly savings of a VFD on a pump?',
          options: ['The motor’s nameplate power and the electricity price', 'A load profile: hours a year at each flow', 'The purchase price of the pump itself', 'The design head and the design flow of the pump'],
          answer: 'A load profile: hours a year at each flow',
          why: 'Savings depend on how long the pump runs at reduced flow; at full flow a VFD saves nothing.',
        },
        {
          q: 'A circulation pump in a friction-only loop now has to deliver 70% of the flow. What is the best response?',
          kind: 'best',
          options: ['Lower the speed: the power then falls far more than with throttling', 'Close the valve a bit: it is quick and cheap, and the pump draws less too', 'Add a second pump in parallel and run both at full speed', 'Fit a smaller motor and change nothing else'],
          answer: 'Lower the speed: the power then falls far more than with throttling',
          close: 'Close the valve a bit: it is quick and cheap, and the pump draws less too',
          why: 'Throttling lowers the power only a little, because the valve burns the extra head. Speed control follows the cube law and saves far more in a friction loop.',
        },
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Variable frequency drive', 'Changes motor speed by changing the frequency'],
            ['Harmonics', 'Distortion of the mains voltage that can heat transformers'],
            ['Bearing currents', 'Small currents through the motor bearings that pit them'],
            ['Water hammer', 'The bang when flow stops suddenly'],
          ],
          why: 'The drive is the solution; harmonics and bearing currents are its side effects, and water hammer is something it prevents with a gentle start.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for proving the saving of a speed drive in the right order.',
          kind: 'order',
          items: ['Record how many hours a year the pump runs at which flow', 'Work out the power at each flow with a valve and with speed control', 'Turn the difference into kWh and euros a year', 'After installation, check the speed and valve position over a normal week'],
          why: 'Without a load profile there is no saving to calculate, and without a check afterwards the valve may simply keep throttling.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. A supplier pitches VFDs, speed drives, on all 40 pumps in the plant with “50% energy savings guaranteed”.',
        ask: 'What do you ask before anyone signs?',
        model: 'Which of these pumps actually run at reduced flow for long periods, and which run flat out? For each, how much of the head is static? A pump lifting to a high tank saves little. Can we log flow or valve position on the biggest ten for two weeks to build a load profile? And what exactly does “guaranteed” mean: measured how, against which baseline, the energy use before the change?',
        rubric: [
          'Asks which pumps run at part flow and for how long',
          'Raises static head as a limit on savings',
          'Asks for measurement: load profile and a baseline for the guarantee',
        ],
      },
      sayIt: 'Explain the affinity laws to a plant manager in 60 seconds, and why a VFD doesn’t save on every pump.',
      terms: [
        { term: 'VFD', def: 'Variable frequency drive: changes the motor speed by changing the supply frequency.' },
        { term: 'Affinity laws', def: 'Flow scales with speed, head with speed squared, power with speed cubed.' },
        { term: 'Throttling', def: 'Closing a valve to reduce flow; the pump keeps full speed and the valve burns the extra head.' },
        { term: 'Static head', def: 'Height and pressure difference the pump must overcome even at zero flow.' },
        { term: 'Load profile', def: 'Hours per year at each flow or load; the basis of any savings estimate.' },
      ],
    },
    {
      id: 'eng.fluids.cavitation',
      gist: 'A pump cavitates when the pressure at the inlet drops below the vapour pressure; keep NPSHa above NPSHr, with margin.',
      title: 'Cavitation and NPSH',
      pre: [
        {
          q: 'A pump sounds as if it is pumping gravel. Its suction tank, the tank it draws from, is nearly empty and the liquid is hot. What is the most likely cause?',
          options: ['A loose coupling between the motor and the pump', 'Too much flow resistance on the discharge side', 'A blocked cooling vent on the pump motor', 'Cavitation from too little suction margin'],
          answer: 'Cavitation from too little suction margin',
          why: 'A low tank level and hot liquid both reduce the margin against boiling at the pump inlet; the bubbles that form and collapse sound like gravel.',
        },
      ],
      parts: [
        {
          id: 'boiling',
          title: 'Boiling at low pressure',
          teach: [
            'A liquid boils when the pressure on it falls below its vapour pressure, and that rises with temperature. Water at 20 °C boils at about 0.023 bar absolute (measured from vacuum); at 80 °C already at about 0.47 bar absolute.\n\nSo boiling is not only about heat. Lower the pressure enough and cold water boils too.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bubbles',
          title: 'Cavitation in the pump',
          teach: [
            'The pump inlet is where the pressure dips lowest. If it falls below the vapour pressure, vapour bubbles form there and collapse violently further along the impeller, the spinning wheel. That is cavitation.\n\nSymptoms: a crackling, gravel-like noise, vibration, falling flow and head, and pitted, sponge-like damage on the impeller. Seals and bearings suffer too. Heavy cavitation can wreck an impeller within weeks.',
          ],
          ask: ['r4'],
        },
        {
          id: 'npsh',
          title: 'NPSHa and NPSHr',
          teach: [
            'Engineers check it with NPSH, net positive suction head, in metres. NPSHr (required) comes from the pump maker’s curve and rises with flow.\n\nNPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head. The rule: NPSHa must stay above NPSHr, with a margin.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'fixes',
          title: 'What lowers NPSHa',
          teach: [
            'What lowers NPSHa: a low tank level, hot liquid, a long or narrow suction line, a clogged suction strainer (coarse filter), a partly closed suction valve, a vessel under vacuum.\n\nFixes: raise the tank or lower the pump, a wider and shorter suction line, cooler liquid, a clean strainer, and never throttle on the suction side. Running above design flow raises NPSHr.',
          ],
          ask: ['r3'],
        },
        {
          id: 'margin',
          title: 'How much margin is enough',
          teach: [
            'A detail many miss: makers measure NPSHr at the point where the head has already dropped 3% from cavitation. So at NPSHa = NPSHr the pump already cavitates.\n\nExperts argue about how much margin is enough. The guideline of the Hydraulic Institute, the American pump association, suggests NPSHa of roughly 1.1 to 2 times NPSHr, depending on the application: more for large, fast pumps. A sharp question: “What is NPSHa at the lowest tank level and the hottest day, not at design?”',
          ],
          example: {
            kind: 'faded',
            text: 'A condensate pump takes water at 95 °C from a vented tank, open to the air. Pressure on the surface: 1.01 bar absolute; vapour pressure at 95 °C: 0.85 bar. The difference, 0.16 bar, is about 1.7 m of water.\n\nThe tank level sits 1.5 m above the pump inlet; suction friction is 0.5 m. That makes NPSHa about 2.7 m. The pump curve says NPSHr = 3.0 m at the duty flow, and the impeller is pitted.',
            ask: 'What does this say, and what is the fix?',
            reveal: 'NPSHa is below the 3.0 m NPSHr, so the pump cavitates, and the impeller shows it.\n\nRaising the tank 1 m gives an NPSHa of about 3.7 m: a margin of 0.7 m, about 1.2 times NPSHr. That is at the low end of the usual range, so confirm it with the pump maker. That, not a new pump brand, is the fix.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s hot condensate with a metre and a half of liquid above the pump. Of course it cavitates. Raise the tank.”',
      recall: [
        {
          q: 'A pump draws from an open tank and starts to cavitate. Which change lowers the available NPSH even further?',
          options: ['A higher liquid level in the suction tank', 'Hotter liquid in the suction tank', 'A wider, shorter suction pipe from the tank', 'Running the pump at a lower speed'],
          answer: 'Hotter liquid in the suction tank',
          why: 'Hotter liquid has a higher vapour pressure, which is subtracted in NPSHa.',
        },
        {
          q: 'An installation with a pump below an open tank is checked for cavitation. Which condition must hold?',
          options: ['The vapour pressure of the liquid must stay above the pressure at the pump inlet', 'NPSHa above NPSHr, with a margin', 'NPSHr must stay above NPSHa', 'The suction pipe must be as narrow as possible so the liquid enters faster'],
          answer: 'NPSHa above NPSHr, with a margin',
          why: 'The installation must offer more suction head than the pump needs at that flow, and NPSHr already includes a 3% head loss.',
        },
        {
          q: 'A pump draws water from an open tank. Expressed as head: the pressure on the liquid surface is 10.3 m, the vapour pressure is 0.4 m, the liquid level is 2 m above the pump inlet, and friction in the suction line is 1.5 m. What is the NPSH available, in m?',
          number: 10.4,
          tolerance: 0.1,
          unit: 'm',
          hint: 'Add the surface pressure and the liquid height, then subtract the suction friction and the vapour pressure.',
          why: 'NPSHa = surface pressure + height − friction − vapour pressure = 10.3 + 2 − 1.5 − 0.4 = 10.4 m.',
        },
        {
          q: 'An operator closes the suction valve of a centrifugal pump halfway to reduce its flow. What does that do?',
          options: ['It is the recommended way to reduce the flow of a pump', 'It raises the cavitation risk; throttle on the discharge side', 'It raises the NPSHa, because less liquid flows to the pump', 'It has no noticeable effect on the pump, its seals or bearings'],
          answer: 'It raises the cavitation risk; throttle on the discharge side',
          why: 'Throttling the suction adds friction before the pump, which lowers NPSHa.',
        },
        {
          q: 'Which symptoms go with cavitation in a centrifugal pump whose impeller is pitted? Choose all that apply.',
          kind: 'all',
          options: ['Rising head as the bubbles grow', 'A crackling noise as if gravel is going through', 'A pump churning against a closed valve', 'Vibration and falling flow', 'Pitting of the impeller, which looks like a sponge'],
          answers: ['A crackling noise as if gravel is going through', 'Vibration and falling flow', 'Pitting of the impeller, which looks like a sponge'],
          why: 'The vapour bubbles collapse further along the impeller: that gives noise, vibration, falling flow and head, and in the end pits in the metal. The head does not rise, and churning against a closed valve is a different thing.',
        },
        {
          q: 'A pump has an NPSHr of 4.0 m at the duty flow and an NPSHa of 4.3 m at design. What is the best conclusion?',
          kind: 'best',
          options: ['The pump is safe, because NPSHa is above NPSHr', 'The pump needs a larger impeller right away', 'There is no risk as long as the pump does not crackle', 'The margin is thin: test NPSHa at the lowest level and the hottest day too'],
          answer: 'The margin is thin: test NPSHa at the lowest level and the hottest day too',
          close: 'The pump is safe, because NPSHa is above NPSHr',
          why: 'NPSHr is measured where the head has already dropped 3%, so a margin of a few percent is too little. The Hydraulic Institute suggests roughly 1.1 to 2 times NPSHr, and NPSHa must hold for the worst case, not for design.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['NPSHr', 'Suction head the pump needs, from the maker’s curve; rises with flow'],
            ['NPSHa', 'Suction head the installation offers'],
            ['Vapour pressure', 'Pressure below which a liquid boils; rises with temperature'],
            ['Suction strainer', 'Coarse filter before the pump that lowers NPSHa when it clogs'],
          ],
          why: 'NPSHr comes from the pump and NPSHa from the installation; the vapour pressure and the strainer decide how much NPSHa is left.',
        },
      ],
      situation: {
        scene: 'You’re at a brewery. The CIP return pump, which pumps the cleaning liquid back after cleaning tanks and pipes in place, has needed a new impeller three times this year; the old ones are pitted like a sponge. Maintenance blames the supplier.',
        ask: 'What do you ask?',
        model: 'That pitting looks like cavitation. How hot is the cleaning liquid at the pump, and how high is the liquid level above the pump inlet? How long and narrow is the suction line, and is there a strainer or a half-closed valve before the pump? What is the NPSHr at the actual flow, and does it run above design flow? Let’s compare NPSHa with NPSHr before we change supplier.',
        rubric: [
          'Recognises the pitting as a likely cavitation sign',
          'Asks about temperature, liquid level and suction line restrictions',
          'Proposes comparing NPSHa with NPSHr at the real flow',
        ],
      },
      sayIt: 'Explain cavitation to a production supervisor in 60 seconds, and say what makes it worse.',
      terms: [
        { term: 'Vapour pressure', def: 'The pressure at which a liquid boils at a given temperature; rises with temperature.' },
        { term: 'Cavitation', def: 'Vapour bubbles forming and collapsing in a pump because the inlet pressure is too low.' },
        { term: 'Suction line', def: 'The pipe from the tank to the pump inlet; its friction lowers NPSHa.' },
        { term: 'NPSHa', def: 'Net positive suction head available: the suction margin the installation offers, in metres.' },
        { term: 'NPSHr', def: 'Net positive suction head required: what the pump needs at a given flow, from the maker’s curve (measured at 3% head loss).' },
      ],
    },
    {
      id: 'eng.fluids.pumpsystem',
      gist: 'Wire-to-water efficiency is motor × drive × pump; save roughly in this order: switch off, remove losses, right-size, speed control, overhaul.',
      title: 'Pump systems: from wire to water',
      pre: [
        {
          q: 'A cooling system runs two identical pumps in parallel all year, both throttled. One pump near its BEP could meet demand most of the year. What is the first step?',
          options: ['Replace both pumps with larger and more efficient models', 'Open both throttle valves fully and accept the extra flow', 'Fit a VFD to both pumps and keep them running', 'Measure, then run one pump and start the second on demand'],
          answer: 'Measure, then run one pump and start the second on demand',
          why: 'First switch off what is not needed, based on measurements; only then look at speed drives or new pumps.',
        },
      ],
      parts: [
        {
          id: 'efficiency',
          title: 'Efficiency from wire to water',
          teach: [
            'Wire-to-water efficiency is the hydraulic power that reaches the water divided by the electricity taken from the grid: motor × drive × pump. With 95%, 97% and 70% that comes to about 64%.\n\nA DOE and Hydraulic Institute sourcebook notes that pump efficiencies of 50 to 60% or lower are common in plants, and that a pump can lose 10 to 25% of its efficiency before it is replaced, from worn wear rings and impellers.',
          ],
          ask: ['r0'],
        },
        {
          id: 'specific',
          title: 'Specific pumping energy',
          teach: [
            'A handy plant number is specific pumping energy: kWh per m³ pumped. It shows drift over months, and compares pumps that do the same job.\n\nThe same sourcebook flags two warning signs: a pump running 30% or more away from its BEP flow, and a system imbalance above 20%, where the hydraulic power delivered exceeds what the users need by more than a fifth.',
          ],
          ask: ['r1'],
        },
        {
          id: 'options',
          title: 'The saving options in order',
          teach: [
            'The options, roughly in order: switch off what isn’t needed (pumps for nothing, open bypass lines); remove system losses (open valves, clean strainers); right-size, by impeller trimming or a smaller pump; speed control; restore efficiency by refurbishing.\n\nImpeller trimming follows the affinity laws for diameter: flow scales with it, head with its square, power roughly with its cube. A 2% trim gives about 2% less flow, 4% less head and 6 to 8% less power (the sourcebook quotes 8%). Impellers are rarely trimmed below about 70% of their original size.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'parallel',
          title: 'Pumps in parallel',
          teach: [
            'Parallel pumps are common in cooling and water systems. Starting a second identical pump does not double the flow where the system has much friction: the system curve steepens, so the second pump adds far less.\n\nStaging means running as few pumps as possible, each near its BEP. With speed drives, two pumps at reduced speed can beat one at full speed; the curves decide, not habit.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Measure before you buy',
          teach: [
            'Experts measure before they buy: a clamp-on flow meter, two pressure gauges and a power meter give the real duty point and efficiency in a day. In US manufacturing, the same source says, pumps use about 27% of the electricity of industrial systems, so this matters.\n\nEnergy is usually the largest cost over a pump’s life when it runs many hours. A sharp question: “What is the kWh per m³ of this pump, and what should it be?”',
          ],
          example: {
            kind: 'faded',
            text: 'Two 55 kW pumps in parallel supply cooling water at a chemical plant, both throttled. Measured: 300 m³ per hour in total at 42 m head; electrical input 2 × 40 = 80 kW. The users need 300 m³ per hour at 28 m. The plant runs 8,000 hours a year at €0.15 per kWh. Together the pumps deliver about 34 kW hydraulic, a wire-to-water efficiency of about 43%; about 23 kW is needed, so the system imbalance is about 50%. One pump with a drive delivering 23 kW at 70% wire to water would draw about 33 kW.',
            ask: 'What does this say, and what do you propose?',
            reveal: 'A wire-to-water efficiency of 43% and an imbalance of 50% are far from what a good system achieves: the imbalance should be under 20%. One pump with a drive that delivers what is needed saves about 47 kW: roughly 378,000 kWh and €57,000 a year.\n\nCheck the redundancy the plant needs before removing the second pump.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Forty-three percent wire to water and fifty percent more head than anyone needs. That pump house is a heater.”',
      recall: [
        {
          q: 'How do you work out the wire-to-water efficiency of a pump system with a motor, a drive and a pump?',
          options: ['The average of the motor, drive and pump efficiencies', 'The pump efficiency, because motor and drive lose little', 'The product of the motor, drive and pump efficiencies', 'The lowest of the three efficiencies'],
          answer: 'The product of the motor, drive and pump efficiencies',
          why: 'Each link loses a share of what the previous one passes on, so the efficiencies multiply. With 95%, 97% and 70% only about 64% is left: lower than any single link.',
        },
        {
          q: 'A pump has run for years at 30 kW and 150 m³ per hour. Now it still draws 30 kW but delivers only 120 m³ per hour. What does its specific pumping energy (kWh per m³) show?',
          options: ['It has fallen: the pump uses less energy per hour', 'It has risen: the same energy now moves less water', 'It is unchanged, because the power drawn is the same', 'It has fallen: the lower flow means less friction in the system'],
          answer: 'It has risen: the same energy now moves less water',
          why: 'Specific pumping energy is the energy of an hour divided by the volume pumped in it. The same 30 kWh now moves 120 instead of 150 m³, so it rises from 0.20 to 0.25 kWh per m³: a drift worth investigating.',
        },
        {
          q: 'An impeller is trimmed 5% in diameter. Using the rules of thumb (power scales with diameter cubed for small trims), by about how much does power fall?',
          options: ['About 5%', 'About 10%', 'About 14%', 'About 25%'],
          answer: 'About 14%',
          why: '0.95³ = 0.857, so power falls by about 14%.',
        },
        {
          q: 'A cooling loop with a lot of friction runs one pump. A second identical pump is started in parallel. What happens to the flow?',
          options: ['It rises, but far less than double', 'It doubles, because the pumps are identical', 'It drops, because the pumps work against one another', 'It stays the same, because the pipe cannot carry more'],
          answer: 'It rises, but far less than double',
          why: 'More flow means more friction: the system curve steepens, so the duty point moves to a higher head and the second pump adds much less.',
        },
        {
          q: 'Put the saving options for a pump system in the order in which you usually tackle them.',
          kind: 'order',
          items: ['Switch off what is not needed, such as pumps running for nothing and open bypass lines', 'Remove system losses: valves open, strainers clean', 'Right-size: trim the impeller or use a smaller pump', 'Add speed control', 'Restore efficiency by refurbishing'],
          why: 'First you stop wasting energy, then you make what remains more efficient. A speed drive on a pump that is oversized or throttled through a closed valve hides the problem instead of solving it.',
        },
        {
          q: 'A plant thinks its large cooling water pump uses too much power. What is the best first step?',
          kind: 'best',
          options: ['Order a more efficient pump and remove the old one', 'Have the impeller trimmed, because pumps are often oversized', 'Order a speed drive based on the power on the nameplate', 'Measure flow, pressure and power, so you know the kWh per m³ and the real duty point'],
          answer: 'Measure flow, pressure and power, so you know the kWh per m³ and the real duty point',
          close: 'Have the impeller trimmed, because pumps are often oversized',
          why: 'With a clamp-on flow meter, two pressure gauges and a power meter you know the real duty point and efficiency in a day. Only then can you tell whether trimming, speed control or nothing is the right choice.',
        },
      ],
      practice: [
        {
          q: 'Which signs say a pump system deserves attention? Choose all that apply.',
          kind: 'all',
          options: ['The pump runs 30% or more away from its BEP flow', 'Two parallel pumps both run close to their BEP', 'The delivered hydraulic power is over a fifth above the demand', 'The specific energy has stayed the same for years', 'The valve after the pump is fully open', 'The specific pumping energy rises month after month'],
          answers: ['The pump runs 30% or more away from its BEP flow', 'The delivered hydraulic power is over a fifth above the demand', 'The specific pumping energy rises month after month'],
          why: 'The DOE sourcebook names a pump running 30% or more from its BEP and an imbalance above 20% as warning signs, and a rising specific energy shows drift over months. The other three point to a healthy system.',
        },
      ],
      situation: {
        scene: 'You’re at a large dairy. The energy bill shows the cooling water pump house as one of the biggest electricity users. Nobody knows the real flow; the pumps were installed fifteen years ago for a planned extension that never came.',
        ask: 'What do you ask, and what do you propose to measure?',
        model: 'How many pumps run, at what valve positions, and how many hours? Can we measure flow, suction and discharge pressure and electrical power on each for a week? Then we know the duty point, the wire-to-water efficiency and the system imbalance. If the pumps were sized for an extension that never came, switching one off, trimming impellers or a speed drive may each save a lot. Which pumps are needed as standby?',
        rubric: [
          'Asks for real flow, head, power and running hours',
          'Calculates wire-to-water efficiency and system imbalance',
          'Considers switching off, trimming and speed control, keeping standby needs in mind',
        ],
      },
      sayIt: 'Explain to an energy manager in 60 seconds what wire-to-water efficiency is and how you would find waste in a pump house.',
      terms: [
        { term: 'Wire-to-water efficiency', def: 'Hydraulic power delivered to the water divided by electricity drawn: motor × drive × pump.' },
        { term: 'Specific pumping energy', def: 'Electricity per m³ pumped, in kWh per m³; tracks a pump’s performance over time.' },
        { term: 'System imbalance', def: 'How much the hydraulic power delivered exceeds what users need; above 20% flags waste (DOE).' },
        { term: 'Impeller trimming', def: 'Machining an impeller to a smaller diameter to cut flow, head and power for good.' },
        { term: 'Parallel pumps', def: 'Two or more pumps feeding one header; the second adds less flow as friction grows.' },
        { term: 'Staging', def: 'Running as few pumps as possible, each near its BEP, and starting more only on demand.' },
      ],
    },
    // Topic: Heat transfer and heat exchangers
    {
      id: 'eng.fluids.transfer',
      gist: 'Heat moves by conduction, convection and radiation; heat flow Q = U × A × ΔT, and the weakest layer sets U.',
      title: 'How heat moves: conduction, convection, insulation',
      pre: [
        {
          q: 'Heat flows through the wall of a pipe from the hot steam inside to the cold air outside. Which change makes more heat flow?',
          options: ['A thicker layer of insulation around it', 'Colder steam inside the pipe', 'A larger temperature difference', 'Still air around the pipe instead of a draught'],
          answer: 'A larger temperature difference',
          why: 'Heat flow = U × area × temperature difference: a bigger difference drives more heat. Insulation and still air slow it down.',
        },
      ],
      parts: [
        {
          id: 'modes',
          title: 'Three ways heat moves',
          teach: [
            'Heat flows from hot to cold in three ways. Conduction: through a solid or a still layer, from molecule to molecule. Convection: a moving liquid or gas carries the heat away. Radiation: hot surfaces glow heat, visible or not.\n\nFor walls and pipes engineers combine them: heat flow Q = U × A × ΔT. A is the area, ΔT the temperature difference and U the U-value, in W per m² per °C: how easily heat passes.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'conduct',
          title: 'Conduction and insulation',
          teach: [
            'Thermal conductivity tells how well a material conducts heat, in W per metre per °C. Copper about 400, carbon steel about 50, stainless steel about 16, water 0.6, mineral wool about 0.04.\n\nInsulation works because it traps still air in fibres or foam. 50 mm of mineral wool holds back heat about as well as a steel wall some 60 m thick would.',
          ],
          ask: ['r2'],
        },
        {
          id: 'films',
          title: 'Films and resistances',
          teach: [
            'At every surface a thin film of liquid or gas clings to the wall and resists heat. Still air outside a pipe is a poor carrier, around 10 W per m² per °C including radiation; turbulent water inside carries thousands.\n\nEngineers add the resistances like links in a chain: 1 / U = the sum of all the film and wall resistances. The weakest film sets U, so improve that side first.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bare',
          title: 'Bare pipes and valves',
          teach: [
            'Bare hot surfaces are energy waste you can see. A DOE steam tip sheet puts the loss of a bare 2-inch (about DN50) steam line at about 10 bar(g) at roughly 500 W per metre, all year, and says insulation typically cuts such losses by 90%. DOE advises insulating any surface above about 50 °C.\n\nA bare DN100 valve at 150 °C loses roughly 0.7 kW. Valves and flanges are often stripped for maintenance and never re-covered.',
          ],
          example: {
            kind: 'worked',
            text: 'On a walk through a food plant you count 40 m of bare DN50 steam line at about 10 bar(g) and 6 bare valves. Using about 530 W per metre and about 0.9 kW per valve with its flanges, you lose about 27 kW in all.\n\nOver 8,000 hours that is about 213,000 kWh of heat. With a boiler efficiency of 85% that is roughly 250,000 kWh of gas, and at €0.045 per kWh of gas about €11,300 a year.\n\nInsulation saving 90% is worth about €10,100 a year. Removable jackets for the valves and new lagging for the pipe often pay back within a year or so.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'insulate',
          title: 'Insulation thickness and upkeep',
          teach: [
            'Experts argue about insulation thickness: more saves heat but costs more and takes space; free software such as 3E Plus finds the optimum. Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.\n\nInsulation also protects people from burns. A sharp question on a walk: “Which hot valves and flanges were opened in maintenance and never re-insulated?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Every bare valve on that steam header is a small heater running all year. Put jackets on them.”',
      recall: [
        {
          q: 'A hot water tank loses heat through its wall. The temperature difference with the hall doubles, everything else stays the same. What happens to the heat loss?',
          options: ['The heat loss stays the same, as the insulation is unchanged', 'The heat loss becomes four times larger', 'The heat loss doubles', 'The heat loss halves'],
          answer: 'The heat loss doubles',
          why: 'Q = U × A × ΔT: the heat loss is proportional to the temperature difference. Twice the difference gives twice the loss; the square belongs to flow in pipes, not to heat.',
        },
        {
          q: 'A bare steam line loses about 500 W per metre while it is hot, and insulation cuts that loss by about 90%. The line now runs 4,000 hours a year instead of 8,000. What happens to the yearly heat saving from insulating it?',
          options: ['It halves: the saving is the avoided power times the running hours', 'It stays the same, since the loss per metre is the same', 'It falls by about 90%, the share that insulation removes', 'It rises, since a line that is off cools and heats up more often'],
          answer: 'It halves: the saving is the avoided power times the running hours',
          why: 'Energy saved = avoided power × running hours. Half the hours gives half the saving, whatever the loss per metre.',
        },
        {
          q: 'Which of these materials conducts heat worst?',
          options: ['Carbon steel', 'Stainless steel', 'Water', 'Mineral wool'],
          answer: 'Mineral wool',
          why: 'Mineral wool, about 0.04 W per m per °C, traps still air; water is 0.6, stainless steel about 16, carbon steel about 50.',
        },
        {
          q: 'In a tube heater, hot water on one side heats a thick, slow sauce on the other. Where do you improve U first?',
          options: ['On the hot water side, by raising the flow of water', 'In the tube wall, by switching to copper tubes', 'On the sauce side, whose film resists most', 'Nowhere: U is set by the material of the wall'],
          answer: 'On the sauce side, whose film resists most',
          why: 'The resistances add up and the largest one, the slow sauce film, limits U; better mixing on that side helps most.',
        },
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Conduction', 'Heat passing through a solid or still layer, molecule to molecule'],
            ['Convection', 'A moving liquid or gas carries the heat away'],
            ['Radiation', 'A hot surface glows heat, even without contact'],
            ['U-value', 'How easily heat passes through a wall, in W per m² per °C'],
          ],
          why: 'Conduction, convection and radiation are the three ways; the U-value sums them up for a wall in one number.',
        },
        {
          q: 'Which statements about insulation are right? Choose all that apply.',
          kind: 'all',
          options: ['The DOE advises insulating surfaces above about 50 °C', 'Insulation works by reflecting radiation, not by trapping air', 'Wet insulation insulates badly and causes corrosion under the cladding', 'Insulation is meant to save heat, not to protect people from burns', 'Valves and flanges are often stripped in maintenance and not covered up again'],
          answers: ['The DOE advises insulating surfaces above about 50 °C', 'Wet insulation insulates badly and causes corrosion under the cladding', 'Valves and flanges are often stripped in maintenance and not covered up again'],
          why: 'Insulation works by trapping still air in fibres or foam, and it also protects people from burns. The other three are what you meet on a walk through a plant.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for estimating the heat loss of bare pipes on a walk in the right order.',
          kind: 'order',
          items: ['Count the metres of bare pipe and the number of bare valves', 'Take a loss of about 500 W per metre and roughly 0.7 to 0.9 kW per valve', 'Multiply by the running hours for the kWh of heat a year', 'Convert it to gas and euros and propose insulation'],
          why: 'Counting and estimating takes ten minutes and gives a figure you can defend the insulation with.',
        },
      ],
      situation: {
        scene: 'You’re at a chemical plant on a Gemba walk, a walk to see the work where it happens. In the boiler house and along the steam header you see bare valves, flanges without covers and a stretch of pipe where the cladding is dented and wet.',
        ask: 'What do you ask, and what do you propose?',
        model: 'How much bare surface is there, at what temperature, and how many hours a year is it hot? Who re-insulates after maintenance, and is it part of closing the work order? Why is that cladding wet: a leaking valve or rain? With rough figures per metre and per valve we can put a yearly loss on it and plan removable jackets, plus a check for corrosion under the wet section.',
        rubric: [
          'Asks for the bare surface, its temperature and the hours hot',
          'Links missing insulation to how maintenance closes its work',
          'Notes the wet insulation as a loss and a corrosion risk',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds why bare valves and flanges cost money and what U means.',
      terms: [
        { term: 'Conduction', def: 'Heat passing through a solid or still layer, from molecule to molecule.' },
        { term: 'Convection', def: 'Heat carried away by a moving liquid or gas.' },
        { term: 'U-value', def: 'How easily heat passes through a wall and its surface films, in W per m² per °C; Q = U × A × ΔT.' },
        { term: 'Thermal conductivity', def: 'How well a material conducts heat, in W per m per °C; copper about 400, mineral wool about 0.04.' },
        { term: 'Insulation', def: 'A layer that traps still air to slow heat flow; typically cuts the loss of a bare pipe by about 90%.' },
      ],
    },
    {
      id: 'eng.fluids.heat',
      gist: 'The heat duty Q = m × cp × ΔT follows from each stream; counterflow transfers the most heat per area.',
      title: 'Heat exchangers',
      pre: [
        {
          q: 'In a counterflow heat exchanger, hot and cold streams move in opposite directions. Can the cold stream leave hotter than the hot stream leaves?',
          options: ['No, heat flows from hot to cold, so the cold outlet stays below the hot outlet', 'No, that happens in parallel flow, where both streams enter at the same end', 'No, unless steam is the heating medium', 'Yes: in counterflow the cold stream leaves at the end where the hot stream enters'],
          answer: 'Yes: in counterflow the cold stream leaves at the end where the hot stream enters',
          why: 'The cold stream leaves at the end where the hot stream enters, so it can approach the hot inlet temperature.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Plate and shell-and-tube exchangers',
          teach: [
            'A heat exchanger moves heat from a hot stream to a cold one through a wall, without mixing them.\n\nA plate heat exchanger is a stack of thin corrugated plates with rubber gaskets: compact, efficient, easy to open and clean; common in food and building services, but limited in pressure and sensitive to particles. A shell and tube exchanger has a bundle of tubes inside a large shell: it handles high pressures, high temperatures and dirty streams; common in chemicals and refineries.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duty',
          title: 'The heat duty',
          teach: [
            'The heat duty is the heat moved per second, in kW. It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change). At steady state the hot side gives what the cold side takes, minus small losses.\n\nWhat an exchanger can transfer is Q = U × A × ΔT mean: U is how well heat passes through the wall and the liquid films on it, A the area, and ΔT mean the average temperature difference between the streams.',
          ],
          example: {
            kind: 'worked',
            text: 'A product cooler: 5,000 kg per hour, cp 3.8 kJ per kg per °C, cooled from 70 to 30 °C. The heat duty is about 211 kW. Cooling water enters at 15 °C and may leave at 25 °C: that takes about 18 m³ per hour.\n\nIn summer the water comes in at 20 °C. To stay at 25 °C out, the water may only rise 5 °C, so it needs twice the flow, about 36 m³ per hour, and the smaller temperature difference means the area may not be enough at all. That’s why coolers struggle in July.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'flow',
          title: 'Counterflow and parallel flow',
          teach: [
            'Counterflow, with the streams in opposite directions, keeps a temperature difference along the whole length. It transfers the most heat for a given area, and the cold stream can leave hotter than the hot stream leaves.\n\nIn parallel flow, both streams in the same direction, the cold outlet can never get above the hot outlet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'approach',
          title: 'The approach and what goes wrong',
          teach: [
            'The approach is the smallest temperature gap between the two streams. A tight approach of 2 to 5 °C recovers a lot of heat but needs a large area.\n\nIf an exchanger stops reaching its temperature, ask what changed: higher flow, fouling on the wall (deposits that lower U), a warmer cooling medium, or air or condensate (condensed steam) blocking part of the area.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'clean',
          title: 'Cleaning and leak safety',
          teach: [
            'Experts argue about cleaning: clean on a fixed schedule, or when U has dropped by an agreed share? Too early wastes production time, too late wastes energy.\n\nA classic failure in food: a pinhole in a plate lets raw product leak into pasteurised product. So the pasteurised side is kept at higher pressure: a leak then flows the safe way. A sharp question: “What is U now, compared with U just after cleaning?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Same flows, same inlet temperatures, four degrees warmer out than last month. That’s most likely fouling. Schedule a clean.”',
      recall: [
        {
          q: 'A product stream of 2 kg per second with cp 4.0 kJ per kg per °C is cooled from 60 to 20 °C. Ignore losses. How much heat is removed, in kW?',
          number: 320,
          tolerance: 2,
          unit: 'kW',
          hint: 'Multiply mass flow, specific heat and the temperature drop; kJ per second is kW.',
          why: '2 kg/s × 4.0 kJ per kg per °C × 40 °C = 320 kJ per second = 320 kW.',
        },
        {
          q: 'A cooler must remove a fixed heat duty. The cooling water may now warm up by 15 °C instead of 5 °C. What happens to the cooling water flow needed?',
          options: ['The water flow becomes about three times larger', 'The water flow falls to about a third', 'The water flow falls to about half', 'The water flow stays the same, because the heat duty is the same'],
          answer: 'The water flow falls to about a third',
          why: 'The heat duty is mass flow × specific heat × temperature rise. At the same duty and a rise three times as large, a third of the water is enough.',
        },
        {
          q: 'Which flow arrangement transfers the most heat per m² of exchanger area?',
          options: ['Parallel flow, both streams in the same direction', 'Counterflow, the streams in opposite directions', 'Cross flow, the streams at right angles', 'It makes no difference: with equal area they transfer the same'],
          answer: 'Counterflow, the streams in opposite directions',
          why: 'Counterflow keeps a larger average temperature difference along the whole length.',
        },
        {
          q: 'A plate cooler runs at the same flows and the same inlet temperatures as last month, but the product now leaves 4 °C warmer. What is the most likely cause?',
          options: ['Fouling on the plates, which lowers U', 'A higher product flow than last month', 'Colder cooling water at the inlet', 'A bigger exchanger was fitted in between'],
          answer: 'Fouling on the plates, which lowers U',
          why: 'With flows and inlet temperatures unchanged, only U or the effective area can have dropped; fouling lowers U.',
        },
        {
          q: 'Which statements about a plate and a shell-and-tube heat exchanger are right? Choose all that apply.',
          kind: 'all',
          options: ['A plate exchanger is compact and easy to open and clean', 'A plate exchanger has a bundle of tubes inside a large shell', 'A shell-and-tube exchanger handles high pressure and dirty streams', 'A plate exchanger is limited in pressure and sensitive to particles', 'A shell-and-tube exchanger is compact and easy to clean'],
          answers: ['A plate exchanger is compact and easy to open and clean', 'A shell-and-tube exchanger handles high pressure and dirty streams', 'A plate exchanger is limited in pressure and sensitive to particles'],
          why: 'The plate exchanger is a stack of thin plates with gaskets: compact, but limited in pressure. The shell-and-tube exchanger, with its tubes in a shell, is sturdier and common in chemicals and refineries.',
        },
        {
          q: 'A heat exchanger no longer reaches its temperature. What is the best first question?',
          kind: 'best',
          options: ['Can we order a larger exchanger right away?', 'How many plates or tubes does the drawing say it has?', 'Is the cooling medium colder than the exchanger was designed for?', 'What is U now, compared with U just after cleaning?'],
          answer: 'What is U now, compared with U just after cleaning?',
          close: 'Can we order a larger exchanger right away?',
          why: 'U tells you whether the wall is fouled. If U has dropped, cleaning costs less than a new exchanger; if not, look at the flow, the cooling medium, or air or condensate blocking area.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Heat duty', 'The heat transferred per second, in kW'],
            ['Approach', 'The smallest temperature gap between the two streams'],
            ['Fouling', 'Deposits on the wall that lower U'],
            ['Condensate', 'Condensed steam'],
          ],
          why: 'Heat duty and approach describe what the exchanger does; fouling and condensate are reasons why it stops doing it.',
        },
      ],
      situation: {
        scene: 'You’re at a brewery. In summer the wort cooler can’t get the wort, the sweet liquid that becomes beer, down to 12 °C, and the brewmaster wants a bigger chiller, the refrigeration unit that makes the cold water.',
        ask: 'What do you ask?',
        model: 'What are the temperatures in and out on both sides in summer compared with winter? If the cooling medium comes in warmer, the temperature difference shrinks and the same exchanger transfers less. When was it last cleaned, and is U falling over time? Is the problem the chiller’s capacity, the exchanger’s area, or the cooling medium flow? Each has a different fix.',
        rubric: [
          'Asks for inlet and outlet temperatures on both sides, summer vs winter',
          'Checks fouling and the trend in performance',
          'Separates chiller capacity from exchanger area and flow limits',
        ],
      },
      sayIt: 'Explain to a new process operator in 60 seconds what makes a heat exchanger work better or worse.',
      terms: [
        { term: 'Plate heat exchanger', def: 'Compact exchanger of stacked corrugated plates; easy to clean, limited in pressure.' },
        { term: 'Shell and tube', def: 'Exchanger with a tube bundle in a shell; robust for high pressure and dirty streams.' },
        { term: 'Heat duty', def: 'The heat an exchanger moves per second, in kW: mass flow × specific heat × temperature change.' },
        { term: 'Counterflow', def: 'Streams moving in opposite directions; the most effective arrangement.' },
        { term: 'Approach', def: 'The smallest temperature difference between the hot and the cold stream in an exchanger.' },
        { term: 'Fouling', def: 'Deposits on the heat transfer surface that lower U and so the heat transferred.' },
      ],
    },
    {
      id: 'eng.fluids.lmtd',
      gist: 'Q = U × A × LMTD, the mean temperature difference: fouling lowers U and a tight approach shrinks it, so more area is needed.',
      title: 'LMTD, U and why exchangers fall short',
      pre: [
        {
          q: 'Why do engineers use the log mean temperature difference (LMTD) for a heat exchanger instead of the simple average of the two end gaps?',
          options: ['The simple average is too low in turbulent flow', 'The log mean is a convention from old steam tables', 'The gap does not change linearly along the exchanger', 'The simple average ignores which liquid is on which side'],
          answer: 'The gap does not change linearly along the exchanger',
          why: 'The temperature gap changes along a curve; the log mean is the true average for a counterflow or parallel-flow exchanger, and it is below the simple average when the end gaps differ.',
        },
      ],
      parts: [
        {
          id: 'lmtd',
          title: 'The log mean',
          teach: [
            'The rating formula is Q = U × A × LMTD. The LMTD, log mean temperature difference, is the true average gap: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), with ΔT1 and ΔT2 the gaps at the two ends.\n\nIn counterflow one end pairs hot in with cold out, the other hot out with cold in. Gaps of 30 and 10 °C give an LMTD of about 18.2 °C, not the simple average of 20.',
          ],
          ask: ['r0'],
        },
        {
          id: 'uvalues',
          title: 'U values and the approach',
          teach: [
            'Typical U values, as rough orders of size: a plate exchanger water to water about 3,000 to 7,000 W per m² per °C; shell and tube water to water about 800 to 1,500; anything with a gas side far lower.\n\nA tight approach shrinks the LMTD, so the area must grow. When both streams carry similar heat per degree, halving the approach roughly doubles the area. That is the energy-versus-area trade-off behind ΔTmin in pinch analysis (Process engineering basics).',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'fouling',
          title: 'Fouling resistance and margin',
          teach: [
            'Fouling adds a resistance: 1 / U dirty = 1 / U clean + fouling resistance, in m² °C per W. Designers add extra area as a fouling margin, often 10 to 25%, from tables such as those of TEMA, the US association of shell and tube makers.\n\nFouling is faster at low velocity and high wall temperature; milk protein, for example, burns on hot plates.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Rating from the plant’s own data',
          teach: [
            'Rating means checking what a given exchanger delivers: U = Q / (A × LMTD), calculated from the plant’s own flows and temperatures. Trend it daily and you see fouling grow and the effect of each clean.\n\nWhy coolers struggle in summer: warmer cooling water shrinks the LMTD, and nothing else changes. Lower flow on one side also lowers its film coefficient, so U drops too.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy’s plate cooler cools 5 kg per second of product (cp 3.9 kJ per kg per °C) from 60 to 20 °C, in counterflow with cooling water from 12 to 32 °C. The heat duty is 780 kW and the area 12 m². Just after cleaning, U was 5,000 W per m² per °C. The end gaps are 28 and 8 °C: an LMTD of about 16 °C. The current data give a U of about 4,070 W per m² per °C.',
            ask: 'What does this say about the cooler, and what do you do?',
            reveal: 'U is about 19% below the clean 5,000: a fouling resistance of about 0.000046 m² °C per W explains it. Put U in a trend: if it keeps falling, plan the clean around production rather than when the product goes out of spec.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'traps',
          title: 'Traps in the data',
          teach: [
            'Experts know the traps. Temperature sensors are often off by 0.5 °C; with a 2 °C approach that alone swings the calculated U by a quarter. Multi-pass and crossflow designs need a correction factor below 1 on the LMTD.\n\nWhen outlet temperatures are unknown, engineers use the effectiveness method instead. A sharp question: “Show me U over the last six months, from the plant’s own temperatures.”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “U is down a fifth since the last clean, and it’s the same plate pack. Don’t buy a chiller, plan a CIP.”',
      recall: [
        {
          q: 'A counterflow exchanger has a temperature gap of 40 °C at one end and 10 °C at the other. How does its LMTD compare with the simple average of 25 °C?',
          options: ['Higher than 25 °C: the log mean leans toward the large gap', 'Lower than 25 °C: the log mean leans toward the small gap', 'Equal to 25 °C: the log mean is the simple average', 'Equal to 10 °C: the log mean follows the smallest gap'],
          answer: 'Lower than 25 °C: the log mean leans toward the small gap',
          why: 'The LMTD here is about 21.6 °C. It lies below the simple average of 25 °C, as in the lesson’s example of 18.2 against 20.',
        },
        {
          q: 'Which changes increase the area a heat exchanger needs at the same heat duty? Choose all that apply.',
          kind: 'all',
          options: ['Colder cooling water, which makes the LMTD larger', 'A higher U because the wall is cleaner', 'A lower U from fouling on the wall', 'Dropping the fouling margin from the design', 'A tighter approach temperature'],
          answers: ['A lower U from fouling on the wall', 'A tighter approach temperature'],
          why: 'Q = U × A × LMTD: at the same duty a lower U or a smaller LMTD needs more area. Colder water, a higher U and dropping the margin all reduce the area needed.',
        },
        {
          q: 'U calculated from plant data has slid from 4,000 to 3,000 W per m² per °C over three months, with the same flows. What is the best response?',
          options: ['Replace the sensors, because U is a fixed value of the exchanger', 'Raise the product flow to scour the plates clean', 'Order a larger exchanger straight away', 'Treat it as fouling and plan the clean on the trend'],
          answer: 'Treat it as fouling and plan the clean on the trend',
          why: 'A steady fall in U at constant flows is the signature of fouling; the trend lets you clean before it hurts production.',
        },
        {
          q: 'Why does a cooler designed for a 2 °C approach need far more area than one designed for 8 °C?',
          options: ['The mean gap that drives the heat is smaller', 'Tight approaches need stainless steel plates', 'The cooling water must flow four times as fast', 'U is far lower at a tight approach'],
          answer: 'The mean gap that drives the heat is smaller',
          why: 'Q = U × A × LMTD: a smaller LMTD needs a larger A for the same duty.',
        },
        {
          q: 'Match each quantity or term with what it means.',
          kind: 'match',
          pairs: [
            ['U', 'Heat transfer coefficient in W per m² per °C'],
            ['LMTD', 'Log mean temperature difference between the streams'],
            ['Fouling resistance', 'Extra resistance from deposits, in m² °C per W'],
            ['TEMA', 'US association of shell and tube makers with tables for the fouling margin'],
          ],
          why: 'U and LMTD sit in Q = U × A × LMTD; the fouling resistance and the TEMA tables decide how much extra area a designer adds.',
        },
        {
          q: 'A rating calculation at a 2 °C approach gives a U that swings strongly from day to day. What is the best explanation?',
          kind: 'best',
          options: ['Fouling varies strongly from day to day, so U swings with the product', 'A correction factor above 1 on the LMTD, which changes with the flow from day to day', 'Sensors that are 0.5 °C off: at such a tight approach that makes U swing strongly', 'The U of an exchanger is not constant by nature, so swinging is normal'],
          answer: 'Sensors that are 0.5 °C off: at such a tight approach that makes U swing strongly',
          close: 'Fouling varies strongly from day to day, so U swings with the product',
          why: 'At a 2 °C approach an error of 0.5 °C is a quarter of the gap, and it feeds straight into the calculated U. Fouling changes slowly, over weeks, not from day to day.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for rating an existing heat exchanger in the right order.',
          kind: 'order',
          items: ['Measure the flows and temperatures on both sides', 'Work out the heat duty from the flow and temperature change of one stream', 'Work out the LMTD from the four temperatures', 'Divide the duty by area and LMTD for U and put it in a trend'],
          why: 'You calculate with your own flows and temperatures, so you see fouling grow and the effect of each clean.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The pasteuriser’s cooling section misses its outlet temperature every afternoon in summer. The engineering manager wants to add plates for €40,000.',
        ask: 'What do you ask before the plates are ordered?',
        model: 'Can we calculate U from the plant’s own data, morning against afternoon, and since the last clean? Is it U that drops, which points to fouling, or only the LMTD, because the ice water comes in warmer in the afternoon? How accurate are the temperature sensors? If the chiller can’t hold its supply temperature, more plates won’t fix it.',
        rubric: [
          'Asks to calculate U from plant data over time',
          'Separates a falling U from a shrinking LMTD',
          'Checks sensor accuracy and the cooling supply before adding area',
        ],
      },
      sayIt: 'Explain to an engineering manager in 60 seconds what LMTD is and how a U trend shows fouling.',
      terms: [
        { term: 'LMTD', def: 'Log mean temperature difference: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), the true average gap in an exchanger.' },
        { term: 'Fouling resistance', def: 'The extra heat resistance of a deposit layer: 1 / U dirty = 1 / U clean + fouling resistance.' },
        { term: 'Fouling margin', def: 'Extra area added at design so an exchanger still meets duty when fouled, often 10 to 25%.' },
        { term: 'Rating', def: 'Checking what a given exchanger delivers, or what U it achieves, from real flows and temperatures.' },
      ],
    },
    {
      id: 'eng.fluids.recovery',
      gist: 'Regeneration recovers heat but costs plates and pressure drop; clean at the interval where energy loss plus cleaning cost per production hour is lowest.',
      title: 'Heat recovery and cleaning economics',
      pre: [
        {
          q: 'A milk pasteuriser’s regeneration runs at 85%. The supplier offers extra plates to reach 93%. What does that mainly buy?',
          options: ['Less heating and cooling, for more area and pressure drop', 'A shorter cleaning time between production runs', 'A higher pasteurisation temperature for the same milk', 'Less product held in the plant that is lost when it is cleaned'],
          answer: 'Less heating and cooling, for more area and pressure drop',
          why: 'More regeneration means the incoming milk arrives hotter at the heater and the outgoing milk arrives colder at the cooler; the price is plate area, pressure drop and hold-up.',
        },
      ],
      parts: [
        {
          id: 'regen',
          title: 'Regeneration in the pasteuriser',
          teach: [
            'A pasteuriser recovers heat in its regeneration section: hot pasteurised milk preheats the cold raw milk. Regeneration efficiency = temperature gained in regeneration / total rise from raw to pasteurisation temperature.\n\nThe Tetra Pak Dairy Processing Handbook uses 90 to 94% in its design example for a milk pasteuriser. Each extra point saves twice: less heating at the hot end and less cooling at the cold end.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'What extra plates cost',
          teach: [
            'More regeneration is not free. More plates mean more area, more pressure drop, so a stronger booster pump, and more product held up inside.\n\nThe safety rule from the heat exchanger lesson still holds: the pasteurised side must stay at the higher pressure, so a pinhole leaks the safe way. Plate packs are pressure-tested regularly for that reason.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cleaning',
          title: 'The cheapest cleaning interval',
          teach: [
            'Fouling makes cleaning a cost balance. Between cleans U falls, so steam and ice water use rise, or throughput drops; a clean costs downtime, water and chemicals.\n\nThe cleaning interval that costs least is where the average cost per production hour, energy loss plus cleaning, is lowest. Plants that clean “every Friday” rarely know where that point is.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sources',
          title: 'Other sources of waste heat',
          teach: [
            'Beyond one machine: match hot streams that need cooling with cold streams that need heating, as pinch analysis does in Process engineering basics. In batch plants the timing rarely fits, so thermal storage, such as a hot water buffer tank, bridges the gap.\n\nOther sources: boiler flue gas through an economiser, a heat exchanger that preheats the boiler feed water, typically saving a few percent of fuel; compressor heat (module Motors, drives and fluid power); heat pumps for low-temperature heat.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'loops',
          title: 'Complexity of recovery loops',
          teach: [
            'Experts argue about complexity: every recovery loop adds pumps, controls and a dependency between two process steps. When one stops, the other must still run on steam or cooling water.\n\nTypical failure: a recovery exchanger that fouled years ago, now bypassed, while everyone thinks it works. A sharp question: “Which recovery exchangers are actually in service, and what temperature do they reach today?”',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy pasteurises 5.7 kg per second of milk (cp 3.9 kJ per kg per °C) from 4 °C raw to 74 °C, 4,000 hours a year. Regeneration is 85%; the supplier offers 93%. Heat costs about €0.05 per kWh; cooling comes from ice water made by a chiller with a COP of 3 (3 kWh of cold per kWh of electricity) at €0.15 per kWh. At 85% the heater has to supply about 233 kW, at 93% about 109 kW: about 124 kW less, and the cooler saves the same.',
            ask: 'What is the extra regeneration worth a year, and what do you set against it?',
            reveal: 'That is about €25,000 a year in heat and another €25,000 in cooling: about €50,000 a year in all, before the cost of extra plates and pumping energy.\n\nSet the extra pressure drop, the product held up inside and the cleaning frequency against it before you order 93%.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Every point of regeneration pays twice: once at the heater, once at the chiller.”',
      recall: [
        {
          q: 'Match each source or measure with what it does.',
          kind: 'match',
          pairs: [
            ['Regeneration', 'Hot pasteurised milk preheats the cold raw milk'],
            ['Economiser', 'Flue gas preheats the boiler feed water'],
            ['Thermal storage', 'A buffer tank keeps hot water until it is needed'],
            ['Heat pump', 'Lifts heat at a low temperature to a higher one'],
          ],
          why: 'All four recover heat that would otherwise be lost. Storage is needed when the hot and cold streams are not available at the same time.',
        },
        {
          q: 'A pasteuriser has 90% regeneration, raw milk at 5 °C and a pasteurisation temperature of 75 °C. Which part of the temperature rise does the heater still have to supply?',
          options: ['The first 10% of the rise, from 5 to 12 °C', 'The last 10% of the rise, from 68 to 75 °C', '90% of the rise, from 5 to 68 °C', 'The full rise from 5 to 75 °C: regeneration does not change the heater load'],
          answer: 'The last 10% of the rise, from 68 to 75 °C',
          why: '90% regeneration covers 90% of the 70 °C rise, from 5 to 68 °C. The heater only supplies the last 10%, from 68 to 75 °C.',
        },
        {
          q: 'A plant manager wants to clean the pasteuriser’s heater as rarely as possible to save production time. Why is that not the cheapest?',
          options: ['Fouling slows the throughput, but costs no extra energy', 'The plates wear out faster when they are cleaned often', 'Food law sets a fixed number of cleans per week for a heater', 'Energy and throughput losses between cleans can exceed its cost'],
          answer: 'Energy and throughput losses between cleans can exceed its cost',
          why: 'The cheapest interval balances the growing energy and throughput loss against the cost of each clean.',
        },
        {
          q: 'In a batch plant, hot waste water comes in the afternoon and the process needs warm water in the morning. What makes heat recovery possible?',
          options: ['A bigger steam boiler for the mornings', 'A faster pump on the waste water line', 'Thermal storage, such as a buffer tank', 'Mixing the waste water in the product'],
          answer: 'Thermal storage, such as a buffer tank',
          why: 'Storage holds the heat until the cold stream needs it; without it the streams never meet.',
        },
        {
          q: 'Which statements about extra regeneration in a milk pasteuriser with a plate exchanger are right? Choose all that apply.',
          kind: 'all',
          options: ['More plates mean more area and more pressure drop', 'More regeneration reduces the product held up in the plant', 'A stronger booster pump may be needed', 'An extra point of regeneration saves on both heating and cooling', 'With enough plates the efficiency goes above 100%', 'The pasteurised side stays at the higher pressure, so a pinhole leaks the safe way'],
          answers: ['More plates mean more area and more pressure drop', 'A stronger booster pump may be needed', 'An extra point of regeneration saves on both heating and cooling', 'The pasteurised side stays at the higher pressure, so a pinhole leaks the safe way'],
          why: 'Extra regeneration saves on two sides, but costs plates, pressure drop and more product held up in the plant, and the pressure safety rule still holds. An efficiency above 100% does not exist.',
        },
        {
          q: 'A plant has four heat recovery loops. What is the best first question on a walk?',
          kind: 'best',
          options: ['How many plates does an exchanger have, according to the drawing?', 'Can the recovery loops get one more exchanger, so more comes back?', 'Which recovery loop has the lowest regeneration efficiency on paper?', 'Which recovery exchangers are actually in service, and what temperature do they reach today?'],
          answer: 'Which recovery exchangers are actually in service, and what temperature do they reach today?',
          close: 'Which recovery loop has the lowest regeneration efficiency on paper?',
          why: 'A typical failure is a recovery exchanger that fouled years ago and is now bypassed, while everyone thinks it works. Today’s measurements tell more than drawings and design values.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for finding the cheapest cleaning interval in the right order.',
          kind: 'order',
          items: ['Measure how U and the steam and ice water use change between two cleans', 'Work out the energy and throughput cost per production hour for each interval', 'Add the cost of a clean: downtime, water and chemicals', 'Pick the interval with the lowest average cost per production hour'],
          why: 'The cheapest interval balances the growing loss between cleans against what each clean costs; a fixed day of the week knows nothing about that.',
        },
      ],
      situation: {
        scene: 'You’re at a cheese plant. A heat recovery exchanger between whey and incoming milk was installed six years ago. The energy report still counts its saving, but steam use per tonne has crept back up.',
        ask: 'What do you ask?',
        model: 'Is that exchanger actually in service, or bypassed? What temperatures does it reach today compared with commissioning, and what is its U trend? How often is it cleaned, and who owns it? Do the whey and the milk still run at the same times since the schedule changed? The saving in the report may be on paper only.',
        rubric: [
          'Checks whether the recovery exchanger is really in service',
          'Compares today’s temperatures and U with commissioning',
          'Asks about cleaning, ownership and whether the streams still coincide',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why regeneration pays twice and how to choose a cleaning interval.',
      terms: [
        { term: 'Regeneration section', def: 'The part of a pasteuriser where hot outgoing product preheats cold incoming product.' },
        { term: 'Regeneration efficiency', def: 'Temperature gained in regeneration divided by the total rise from raw to pasteurisation temperature.' },
        { term: 'Cleaning interval', def: 'Time between cleans; the cheapest one balances growing fouling losses against the cost of each clean.' },
        { term: 'Thermal storage', def: 'A store of heat, such as a hot water tank, that bridges the time between a hot and a cold stream.' },
        { term: 'Economiser', def: 'A heat exchanger that preheats boiler feed water with the flue gas, saving fuel.' },
      ],
    },
    // Topic: Steam and utilities
    {
      id: 'eng.fluids.steam',
      gist: 'Steam gives up most of its heat as it condenses; a steam trap passes condensate and holds back steam, and fails silently.',
      title: 'Steam and condensate',
      pre: [
        {
          q: 'Why do many plants heat with steam rather than hot water?',
          options: ['Steam costs nothing once the boiler itself has been paid for', 'Steam needs no pipes, valves or insulation', 'Hot water cannot be pumped above 60 °C', 'Condensing steam gives much heat at a fixed temperature'],
          answer: 'Condensing steam gives much heat at a fixed temperature',
          why: 'Most of steam’s heat is latent heat, released when it turns back into water, at the condensing temperature set by its pressure.',
        },
      ],
      parts: [
        {
          id: 'latent',
          title: 'Steam and latent heat',
          teach: [
            'Plants mostly use saturated steam: steam at the boiling point that belongs to its pressure. It carries its heat mainly as latent heat, the heat released when it turns back into water. Condensing 1 kg at about 7 bar(g) releases around 2,050 kJ, at a fixed temperature of about 170 °C.\n\nThat makes steam compact to distribute and easy to control: the steam pressure sets the heating temperature. Raise the pressure and the temperature rises with it.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trap',
          title: 'The steam trap',
          teach: [
            'After condensing, the water, called condensate, must leave the heat exchanger, or it floods the surface and heating drops. A steam trap does that: an automatic valve that lets condensate out and keeps steam in.\n\nA trap stuck open blows live steam, fresh steam straight from the supply, into the condensate line. A trap stuck closed waterlogs the exchanger and can cause water hammer: steam slams slugs of water through the pipes, with bangs that break pipes and gaskets.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fail',
          title: 'Steam traps fail quietly',
          teach: [
            'Traps fail quietly. In systems without a test programme, 15 to 30% of the traps can be failed: the US DOE gives that range for systems not maintained for three to five years. Good plants test every trap regularly by listening with an ultrasound tester or measuring the temperature on both sides.\n\nCondensate is hot, clean water: returning it to the boiler saves fuel, water and treatment chemicals. It still holds roughly a tenth of the heat the boiler put into the steam.',
          ],
          ask: ['r2'],
        },
        {
          id: 'flash',
          title: 'Flash steam and real leaks',
          teach: [
            'Not every plume means a leak. When hot condensate drops to a lower pressure, part of it boils off as flash steam: from 7 bar(g) to the open air, about 13% of the condensate. A vent (an open pipe to the air) on a condensate tank always shows some.\n\nExperts tell them apart by the look: live steam from a failed trap is clear for a few centimetres from the outlet; flash steam is white from the start, lazy and wet.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'numbers',
          title: 'The numbers to ask for',
          teach: [
            'Steam leaks and uninsulated pipes and valves are visible money. The numbers to ask for: boiler efficiency, the share of condensate returned, and steam use per tonne of product.\n\nFouling in steam-heated exchangers, such as scale (hard mineral deposits) or burnt-on product, lowers heat transfer like in any exchanger. A sharp question: “When was every trap last tested, and what share failed?”',
          ],
          example: {
            kind: 'worked',
            text: 'A trap survey at a food plant finds 30 of 200 traps failed open. One failed-open trap is estimated to lose 15 kg of steam per hour: about 120 tonnes of steam a year at 8,000 hours.\n\nAt an assumed €40 per tonne of steam (it depends on the gas price), that is €4,800 a year per trap, and €144,000 for all 30, if each loses that much. A new trap costs a few hundred euros. Even if the real average loss is half the estimate, the repair pays back within a few months.\n\nReplace traps only with the line isolated, depressurised and cooled down. Then set up a regular trap test so it doesn’t creep back.',
          },
          ask: ['r0', 'r5'],
        },
      ],
      said: 'What engineers say: “Before we talk about a new boiler, let’s survey the traps. Every failed-open trap is a small leak you pay for all year.”',
      recall: [
        {
          q: 'A heater gets a heat duty twice as large from condensing steam, at the same steam pressure. Roughly what happens to its steam use in kg per hour?',
          options: ['It stays the same, because the steam pressure sets the use', 'The steam use becomes about four times larger', 'The steam use roughly halves', 'It roughly doubles, because each kg of steam gives up the same heat'],
          answer: 'It roughly doubles, because each kg of steam gives up the same heat',
          why: 'At a fixed pressure each kg of steam gives up the same heat as it condenses, so steam use follows the duty: twice the duty, twice the kg of steam per hour.',
        },
        {
          q: 'The steam trap on a heat exchanger is stuck closed. What happens?',
          options: ['Live steam blows straight through to the drain', 'Condensate backs up, heating drops, water hammer can occur', 'The exchanger heats better because no live steam escapes', 'Nothing much happens: traps are optional on most exchangers'],
          answer: 'Condensate backs up, heating drops, water hammer can occur',
          why: 'Condensate can’t leave, so it floods the heating surface and can be slammed through the pipes by steam.',
        },
        {
          q: 'Why do plants return condensate to the boiler?',
          options: ['Dutch law requires plants to return their condensate', 'It is hot, clean water: it saves fuel, water and chemicals', 'Condensate is too dirty to use in the boiler, so it is reprocessed', 'Returned condensate raises the steam pressure in the boiler'],
          answer: 'It is hot, clean water: it saves fuel, water and chemicals',
          why: 'Returned condensate already carries heat and needs little treatment.',
        },
        {
          q: 'The steam pressure in a heater is raised from 3 to 6 bar(g). What happens to the heating temperature?',
          options: ['It rises: saturated steam condenses hotter at higher pressure', 'It falls, because denser steam carries less heat per kilogram', 'It stays the same, because steam is 100 °C', 'It depends on the type of steam trap that is fitted'],
          answer: 'It rises: saturated steam condenses hotter at higher pressure',
          why: 'Saturated steam at higher pressure condenses at a higher temperature (about 144 °C at 3 bar(g), 165 °C at 6 bar(g)).',
        },
        {
          q: 'Which statements about flash steam are right? Choose all that apply.',
          kind: 'all',
          options: ['Flash steam means a steam trap is stuck open', 'It forms when hot condensate drops to a lower pressure and partly boils', 'Flash steam is clear for a few centimetres from the outlet', 'Flash steam forms with steam above 20 bar, not below', 'A vent on a condensate tank often shows some'],
          answers: ['It forms when hot condensate drops to a lower pressure and partly boils', 'A vent on a condensate tank often shows some'],
          why: 'From 7 bar(g) to the open air about 13% of the condensate boils off. Experts tell them apart by the look: live steam from a failed trap is clear at first, flash steam is white from the start, lazy and wet.',
        },
        {
          q: 'Put the steps of an approach to failed steam traps in the right order.',
          kind: 'order',
          items: ['Test each trap with an ultrasound tester or by measuring the temperature on both sides', 'Estimate the loss of each failed-open trap in kg of steam per hour', 'Convert it to tonnes of steam and euros a year', 'Replace the failed traps with the line isolated, depressurised and cooled down', 'Set up a regular test, so it does not creep back'],
          why: 'First you find the failed traps, then you know what they cost, then you repair them safely, and only a regular test keeps the gain.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Steam trap', 'Automatic valve that lets condensate out and keeps steam in'],
            ['Latent heat', 'The heat released when steam turns back into water'],
            ['Flash steam', 'Steam formed when hot condensate drops to a lower pressure'],
            ['Water hammer', 'Steam slamming slugs of water through the pipes with a bang'],
          ],
          why: 'The steam trap and latent heat belong to how a steam heater works; flash steam and water hammer to what you see and hear when it goes wrong.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The gas bill rose sharply and the plant manager wants to replace the 20-year-old boiler with a high-efficiency one.',
        ask: 'What do you ask before the boiler decision?',
        model: 'How much steam do we use per tonne of product, and how has that moved? What share of condensate comes back to the boiler? When were the steam traps last surveyed, and how many failed? Are there leaks and uninsulated valves? And what is the measured efficiency of the current boiler? A new boiler only fixes the last of these.',
        rubric: [
          'Asks for steam use per tonne of product and its trend',
          'Raises traps, leaks, insulation and condensate return',
          'Asks for the measured boiler efficiency before replacing it',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds what a steam trap does and why failed traps cost money.',
      terms: [
        { term: 'Saturated steam', def: 'Steam at its boiling point; its pressure fixes its temperature.' },
        { term: 'Condensate', def: 'The hot water left after steam has given up its latent heat.' },
        { term: 'Steam trap', def: 'An automatic valve that lets condensate out of steam equipment and keeps steam in.' },
        { term: 'Water hammer', def: 'Violent pressure shocks when condensate is slammed through steam pipes.' },
        { term: 'Flash steam', def: 'Steam that forms when hot condensate drops to a lower pressure; normal, not a leak.' },
      ],
    },
    {
      id: 'eng.fluids.cooling',
      gist: 'A cooling tower cools by evaporation towards the wet-bulb temperature; blowdown is evaporation / (cycles of concentration − 1).',
      title: 'Cooling water, cooling towers and chillers',
      pre: [
        {
          q: 'In an open cooling tower, how is most of the heat removed from the water?',
          options: ['By evaporating a small part of the water into the air', 'By running the water through finned tubes with air blown over them', 'By a chiller in the tower that makes cold with electricity', 'By cold outside air that cools the water without any water evaporating'],
          answer: 'By evaporating a small part of the water into the air',
          why: 'Evaporating water takes a lot of heat, so a small share that evaporates cools the rest.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Four ways to cool',
          teach: [
            'Plants cool in four ways. Once-through cooling uses tap or ground water once and drains it: simple and wasteful. An open cooling tower cools by evaporation. A dry cooler blows air over finned coils and can never get below the air temperature. A chiller, a refrigeration machine, makes water colder than the outside air, at the cost of electricity.\n\nEach is a utility: a service the process needs but does not sell.',
          ],
          ask: ['r4'],
        },
        {
          id: 'evaporation',
          title: 'Evaporation and wet bulb',
          teach: [
            'Evaporating 1 kg of water takes about 2,400 kJ. So a cooling tower loses roughly 1% of its circulating water for every 6 °C of cooling. The range is the drop from warm water in to cold water out.\n\nA tower can only cool towards the wet-bulb temperature: the lowest temperature evaporation can reach in the outside air. The gap between cold water out and wet bulb is the tower’s approach, as with heat exchangers, often a few degrees.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'blowdown',
          title: 'Cycles and blowdown',
          teach: [
            'Evaporation leaves the salts behind. Cycles of concentration tell how many times more concentrated the tower water is than the make-up water, measured by conductivity. To hold the salts at a limit, part of the water is drained: the blowdown.\n\nBlowdown = evaporation / (cycles − 1). The US Federal Energy Management Program notes many systems run at 2 to 4 cycles, while 6 or more may be possible with good water treatment.',
          ],
          example: {
            kind: 'worked',
            text: 'A food plant’s cooling tower circulates 200 m³ per hour and cools it from 35 to 29 °C, a 6 °C range. That takes an evaporation of about 2.1 m³ per hour.\n\nAt 3 cycles the blowdown is about 1.05 m³ per hour and the make-up 3.15 m³ per hour. At 5 cycles the blowdown falls to about 0.53 and the make-up to 2.63 m³ per hour.\n\nThe saving, about 0.53 m³ per hour over 6,000 hours, is roughly 3,150 m³ a year: at an assumed €2 per m³ for water plus discharge, about €6,300, if the water treatment can handle 5 cycles.',
          },
          ask: ['r1'],
        },
        {
          id: 'chiller',
          title: 'Chillers and Legionella',
          teach: [
            'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines. Every degree warmer chilled water typically saves a few percent.\n\nIn the Netherlands a wet cooling tower also needs a Legionella risk analysis, a management plan and a logbook, under the Dutch decree on environmental activities (Bal). Legionella bacteria grow in warm water and spread in the spray.',
          ],
          ask: ['r5'],
        },
        {
          id: 'waste',
          title: 'Waste in cooling water',
          teach: [
            'Typical waste a Lean eye spots: tap water cooling a vacuum pump once and then going to the drain; chilled water at 7 °C used where 28 °C tower water would do; chillers running in winter when outside air could cool for free; tower fans at full speed all year.\n\nExperts argue about cycles: more saves water, but scale and corrosion need better treatment. A sharp question: “What temperature does this user really need, and where does its cold come from?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “That vacuum pump runs on tap water straight to the drain. Put it on the tower loop and stop paying twice.”',
      recall: [
        {
          q: 'A cooling tower cools its circulating water by 12 °C instead of 6 °C, at the same flow. What happens to the evaporation?',
          options: ['It stays the same: it follows the flow, not the cooling', 'It doubles: twice the cooling, twice the heat to evaporate', 'It halves: a bigger range needs less water', 'It rises a little: most of the heat leaves with the air'],
          answer: 'It doubles: twice the cooling, twice the heat to evaporate',
          why: 'Evaporating 1 kg takes about 2,400 kJ, and a tower loses roughly 1% of its water per 6 °C of cooling. Twice the range removes twice the heat, so twice the water evaporates.',
        },
        {
          q: 'A cooling tower goes from 2 cycles of concentration to 4, at the same evaporation. Roughly what happens to the blowdown?',
          options: ['It halves, as the cycles double', 'It falls to about a third of its value', 'It stays the same, as the evaporation does', 'It doubles, as the cycles double'],
          answer: 'It falls to about a third of its value',
          why: 'Blowdown = evaporation / (cycles − 1). At 2 cycles the blowdown equals the evaporation, at 4 only a third of it: higher cycles save a lot of water, provided the water treatment can cope.',
        },
        {
          q: 'A tower delivers cold water at 30 °C while the wet-bulb temperature is 21 °C. Its design approach is 4 °C. What do you conclude?',
          options: ['Normal for a cooling tower on a warm day', 'The tower is fine, but the cycles of concentration are set too high', 'The water treatment is dosing far too many chemicals', 'The tower performs badly: check fill, fans and spray'],
          answer: 'The tower performs badly: check fill, fans and spray',
          why: 'An approach of 9 °C against a design of 4 °C means the tower is not doing its job: fouled fill, a failed fan or poor water distribution are typical causes.',
        },
        {
          q: 'A process needs cooling water at about 30 °C but is cooled with 6 °C chilled water. Where is the waste?',
          options: ['Nowhere: colder is the safer choice for the process', 'The pump energy needed for the extra flow of chilled water', 'Chiller power for cold a cooling tower makes far cheaper', 'The insulation that the chilled water pipes need'],
          answer: 'Chiller power for cold a cooling tower makes far cheaper',
          why: 'A chiller makes cold with electricity; tower water at 30 °C costs only fan and pump energy.',
        },
        {
          q: 'Match each cooling method with what it does.',
          kind: 'match',
          pairs: [
            ['Once-through cooling', 'Uses water once and drains it'],
            ['Open cooling tower', 'Cools by evaporation'],
            ['Dry cooler', 'Blows air over finned coils and can never get below the air temperature'],
            ['Chiller', 'Makes water colder than the outside air, using electricity'],
          ],
          why: 'Each method has its own price: water, evaporation, a higher final temperature or electricity.',
        },
        {
          q: 'Which statements about chillers, cooling towers and Legionella are right? Choose all that apply.',
          kind: 'all',
          options: ['Legionella grows mainly in cold water', 'A chiller’s COP is the cold delivered per unit of electricity', 'A degree warmer chilled water typically saves a few percent', 'A chiller makes cold without using electricity', 'A wet cooling tower needs a Legionella risk analysis, a management plan and a logbook', 'A dry cooler cannot cool below the air temperature'],
          answers: ['A chiller’s COP is the cold delivered per unit of electricity', 'A degree warmer chilled water typically saves a few percent', 'A wet cooling tower needs a Legionella risk analysis, a management plan and a logbook', 'A dry cooler cannot cool below the air temperature'],
          why: 'Legionella grows in warm water and spreads in the spray, and a chiller only makes cold with electricity. The other four are as the lesson has them.',
        },
      ],
      practice: [
        {
          q: 'A vacuum pump is cooled with tap water that then goes to the drain. What is the best first question?',
          kind: 'best',
          options: ['What do the tap water and discharge cost a year?', 'What temperature does the pump really need, and can cooling tower water supply it?', 'Could the tap water be colder, so the pump runs more efficiently?', 'Could the vacuum pump run without cooling?'],
          answer: 'What temperature does the pump really need, and can cooling tower water supply it?',
          close: 'What do the tap water and discharge cost a year?',
          why: 'The sharp question is what temperature the user really needs and where its cold comes from. The yearly cost helps to back up the improvement, but comes after that question.',
        },
      ],
      situation: {
        scene: 'You’re at a chemical plant in January. On your walk you hear the chillers running and see the cooling tower fans at full speed; a row of vacuum pumps is cooled with tap water that runs to the drain.',
        ask: 'What do you ask?',
        model: 'Which users really need chilled water, at what temperature, and could outside air cool them in winter (free cooling)? How are the tower fans controlled, on temperature or always on? How much tap water do those vacuum pumps use a year, and could they go on the tower loop? What cycles of concentration does the tower run at? Each of these is waste without a production loss.',
        rubric: [
          'Asks which users truly need chilled water and considers free cooling',
          'Questions fan control and once-through tap water cooling',
          'Asks for the cycles of concentration and water use',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how a cooling tower works and where cooling water is wasted.',
      terms: [
        { term: 'Utility', def: 'A service the process needs but does not sell, such as steam, cooling water or compressed air.' },
        { term: 'Cooling tower', def: 'A tower that cools water by evaporating a small part of it into the air.' },
        { term: 'Wet-bulb temperature', def: 'The lowest temperature evaporation can reach in the outside air; the limit for a cooling tower.' },
        { term: 'Cycles of concentration', def: 'How many times more concentrated the circulating water is than the make-up water.' },
        { term: 'Blowdown', def: 'Draining part of the water to keep dissolved salts below a limit; in cooling towers and boilers alike.' },
        { term: 'COP', def: 'Coefficient of performance: cold (or heat) delivered per unit of electricity used.' },
      ],
    },
    {
      id: 'eng.fluids.steamloss',
      gist: 'Steam cost follows from steam heat minus feedwater heat, boiler efficiency and fuel price; losses sit in the boiler house and in distribution.',
      title: 'Steam system losses, from boiler to trap',
      pre: [
        {
          q: 'Where does a typical gas-fired steam boiler lose most of its heat?',
          options: ['With the hot flue gas up the stack', 'Through the boiler’s outer casing and its doors', 'In the water treatment plant for the feed water', 'Through the blowdown, the draining of concentrated boiler water'],
          answer: 'With the hot flue gas up the stack',
          why: 'The flue gas loss, heat leaving with the exhaust gases, is usually the largest boiler loss; casing and blowdown losses are smaller.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'What a tonne of steam costs',
          teach: [
            'The cost of a tonne of steam follows from three numbers: the heat in the steam minus the heat already in the feed water, the boiler efficiency, and the fuel price. Steam at 10 bar(g) holds about 2,780 kJ per kg; feed water at 80 °C about 335.\n\nSo each tonne needs about 2,445 MJ; at 88% efficiency 2,780 MJ of gas, about 88 m³ of Dutch natural gas (31.65 MJ per m³). At €0.45 per m³ that is about €40 per tonne.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boilerhouse',
          title: 'Losses in the boiler house',
          teach: [
            'In the boiler house, the flue gas loss is the biggest: heat leaving with the exhaust. An economiser recovers part of it. Blowdown, draining concentrated boiler water, takes a few percent more.\n\nA boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load. Boiler efficiency is the share of fuel energy that ends up in the steam.',
          ],
          ask: ['r3'],
        },
        {
          id: 'distribution',
          title: 'Losses in distribution',
          teach: [
            'In distribution: leaks, failed traps, bare pipes and valves (lesson How heat moves), and dead legs, unused branches still kept hot. DOE advises testing traps weekly to monthly at high pressure, monthly to quarterly at medium and at least yearly at low pressure.\n\nHot condensate from high pressure can feed a flash vessel: a tank at lower pressure where the flash steam is separated and used, for example for low-pressure heating.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'return',
          title: 'Condensate return',
          teach: [
            'Condensate return is the share of condensate that gets back to the boiler. Every tonne drained loses its heat, some 335 MJ at 90 °C compared with make-up water at 10 °C, plus the water, the treatment chemicals and the discharge fee.\n\nSome condensate is drained because it might be contaminated with product. A conductivity or turbidity monitor can divert only the bad batches instead of draining everything.',
          ],
          example: {
            kind: 'faded',
            text: 'A food plant raises 20,000 tonnes of steam a year. 45% of the condensate returns at 90 °C; make-up water enters at 10 °C. A project could raise the return to 75%. Boiler efficiency 88%, gas 31.65 MJ per m³ at €0.45, water plus treatment plus discharge about €3 per tonne. Water heat: 4.19 kJ per kg per °C. The extra return is about 6,000 tonnes a year; each tonne enters 80 °C warmer than make-up water, which saves about 12 m³ of gas.',
            ask: 'What is the project worth a year, and what do you set against it?',
            reveal: 'Gas: about 72,000 m³ a year, roughly €32,500. Water and treatment: 6,000 × €3 is about €18,000. About €50,000 a year in all, to be weighed against pipes, pumps and a meter against contamination.',
          },
          ask: ['r2'],
        },
        {
          id: 'balance',
          title: 'The steam balance',
          teach: [
            'Experts draw a steam balance: steam produced against steam used per area, measured, with the gap as losses. The unexplained gap is often larger than anyone expected. Dutch plants now also weigh e-boilers and heat pumps against gas; the gas and power prices decide.\n\nA sharp question: “What does a tonne of our steam cost, and how much of it reaches a product?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We drain half our condensate because one line might carry product. Put a conductivity probe on that line and bring the rest home.”',
      recall: [
        {
          q: 'Which three numbers decide the gas cost of a tonne of steam from a gas-fired boiler?',
          options: ['Steam pressure, pipe length and the number of traps', 'Heat added per kg, boiler efficiency and fuel price', 'Water price, chemicals used and discharge cost', 'Boiler size, running hours and the number of boilers'],
          answer: 'Heat added per kg, boiler efficiency and fuel price',
          why: 'The cost follows from the heat the water must gain (heat in the steam minus heat in the feed water), the boiler efficiency and the fuel price: about 2,445 MJ per tonne, or 2,780 MJ of gas at 88%.',
        },
        {
          q: 'A plant has 400 steam traps that nobody has tested for four years. Roughly how many failed traps do you expect?',
          options: ['Probably nothing is wrong, because steam traps are robust', 'Probably about 15 to 30% have failed: a good number worth testing for', 'Probably about 1 to 2% have failed: a stray trap', 'Probably more than half have failed'],
          answer: 'Probably about 15 to 30% have failed: a good number worth testing for',
          why: 'The US DOE gives 15 to 30% failed traps for systems not maintained for three to five years. Steam traps fail quietly, so without a test programme nobody notices.',
        },
        {
          q: 'Only 30% of condensate returns to the boiler house; most is drained because it might contain product. What is the sharp next step?',
          options: ['Return the condensate and accept the risk of product in it', 'Raise the boiler pressure to make up for the lost heat', 'Return the clean streams; monitor the risky ones', 'Buy a larger water treatment plant for the make-up'],
          answer: 'Return the clean streams; monitor the risky ones',
          why: 'Most condensate is clean; a conductivity or turbidity monitor diverts only the contaminated part.',
        },
        {
          q: 'A boiler running at 25% load starts and stops every few minutes. Why is that a loss?',
          options: ['The burner uses more gas for each start than in a full hour', 'Steam made at low load is always wet', 'The safety valve opens at every start', 'Each restart purges heat; casing losses stay the same'],
          answer: 'Each restart purges heat; casing losses stay the same',
          why: 'Purge cycles blow heat out of the furnace, and fixed losses weigh more at low load, so efficiency falls.',
        },
        {
          q: 'Which statements about steam distribution and condensate handling are right? Choose all that apply.',
          kind: 'all',
          options: ['Dead legs are unused branches that are still kept hot', 'Hot condensate from high pressure can feed a flash vessel, where the flash steam is put to use', 'Bare pipes lose heat when the steam is wet, not when it is dry', 'Traps are tested more often at high pressure than at low pressure', 'Leaks, failed traps, bare pipes and bare valves are distribution losses'],
          answers: ['Dead legs are unused branches that are still kept hot', 'Hot condensate from high pressure can feed a flash vessel, where the flash steam is put to use', 'Traps are tested more often at high pressure than at low pressure', 'Leaks, failed traps, bare pipes and bare valves are distribution losses'],
          why: 'The DOE advises testing weekly to monthly at high pressure and at least yearly at low pressure. Bare pipes lose heat as long as they are hot, also with dry steam.',
        },
        {
          q: 'A plant wants to know where its steam goes: far more is produced than arrives at the departments. What is the best approach?',
          kind: 'best',
          options: ['Assume the boiler efficiency from the nameplate and call the rest consumption', 'Measure steam per department and set it against the production: the unexplained gap is the loss', 'Fit a larger boiler so the gap is no longer noticed', 'Lower the steam pressure so less can be lost'],
          answer: 'Measure steam per department and set it against the production: the unexplained gap is the loss',
          close: 'Assume the boiler efficiency from the nameplate and call the rest consumption',
          why: 'A steam balance sets the steam produced against the steam measured per area, and the unexplained gap is often larger than anyone expected. Assumptions about efficiency hide that gap instead of showing it.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for building up the gas cost of a tonne of steam in the right order.',
          kind: 'order',
          items: ['Take the heat in the steam and subtract the heat in the feed water', 'Divide by the boiler efficiency for the fuel energy', 'Convert the fuel energy to m³ of gas', 'Multiply by the gas price for the cost per tonne'],
          why: 'The order follows the three numbers that set the steam price: heat added, boiler efficiency and fuel price.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy. Steam use per tonne of product has risen 15% in two years while output stayed flat. The utilities manager says the boiler is fine because it passed its efficiency test.',
        ask: 'What do you ask?',
        model: 'If the boiler is fine, where does the extra steam go? Is there a steam balance per area, with meters? What share of condensate returns now, compared with two years ago? When were the traps last surveyed, and what share failed? Are there new dead legs, bare valves or leaks from recent projects? Boiler efficiency only covers the boiler house; the losses may be downstream.',
        rubric: [
          'Separates boiler efficiency from distribution and end-use losses',
          'Asks for a steam balance, condensate return and trap survey results',
          'Looks for recent changes such as dead legs, bare valves and leaks',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds what a tonne of steam costs and where it leaks away.',
      terms: [
        { term: 'Boiler efficiency', def: 'The share of fuel energy that ends up in the steam.' },
        { term: 'Flue gas loss', def: 'Heat leaving a boiler with the exhaust gases; usually its largest loss.' },
        { term: 'Flash vessel', def: 'A tank at lower pressure where flash steam from hot condensate is separated and reused.' },
        { term: 'Condensate return', def: 'The share of condensate that gets back to the boiler house.' },
        { term: 'Steam balance', def: 'Steam produced against steam used per area, measured; the gap shows the losses.' },
      ],
    },
    {
      id: 'eng.fluids.audit',
      gist: 'Find utility waste with the weekend test, prove savings against an energy baseline, and work in order: cut demand, improve generation, change the source.',
      title: 'The utility waste walk and the energy case',
      pre: [
        {
          q: 'On a Saturday with production stopped, which reading tells you most about utility waste?',
          options: ['The rating on the boiler’s nameplate', 'How much steam and cooling are used on an ordinary working day', 'Last year’s total energy bill of the utilities', 'Utilities still used with nothing running'],
          answer: 'Utilities still used with nothing running',
          why: 'What utilities still deliver with no production is mostly leaks, losses and things left on.',
        },
      ],
      parts: [
        {
          id: 'weekend',
          title: 'The weekend test',
          teach: [
            'Utility waste hides because nobody owns it. Treat it like any waste: go and see. The weekend test shows the base load: air compressors still loading (leaks, often 20 to 30% of output in plants without a leak programme; see Motors, drives and fluid power), steam still flowing, chillers and tower fans running, pumps circulating for nothing.\n\nWrite each finding down with an estimate of kW and hours.',
          ],
          ask: ['r4'],
        },
        {
          id: 'baseline',
          title: 'The energy baseline',
          teach: [
            'Savings need an energy baseline (Motors, drives and fluid power shows how to prove savings with one): the energy a plant would have used without the change, normalised for output. A common form is a straight line fitted through monthly data: energy = fixed part + variable part × tonnes.\n\nThe fixed part is the base load, the variable part the kWh per tonne. A drop in the fixed part after a leak campaign is visible; a drop hidden by a busier month is not.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'priority',
          title: 'Priorities and payback',
          teach: [
            'Prioritise by money and effort, and in the right order: first reduce demand (switch off, fix leaks, lower pressures and temperatures), then make the supply efficient, then change the source.\n\nPayback time, investment divided by yearly cash saving, is the common first filter; Cost engineering covers NPV and the rest. Fix leaks before sizing a new compressor or boiler, or you buy capacity for losses.',
          ],
          example: {
            kind: 'faded',
            text: 'A weekend walk at a dairy gives four measures, each with an investment and a yearly cash saving: repair air leaks, €4,000 for €30,000; repair failed steam traps, €6,000 for €25,000; speed drives on the cooling tower pumps, €25,000 for €9,000; a heat pump for the CIP water, €400,000 for €60,000. The paybacks are about seven weeks, about 0.24 years, about 2.8 years and about 6.7 years. The site uses well over 25,000 m³ of gas a year.',
            ask: 'Which measures pass a first check at five years, and in what order do you tackle them?',
            reveal: 'The first three pass a check at five years, so they probably fall under the energy-saving obligation; confirm that with the legal method and prices. Do leaks and steam traps first: they also shrink the heat and air demand that the heat pump and the controls are sized for.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'law',
          title: 'The energy-saving obligation',
          teach: [
            'In the Netherlands the energy-saving obligation applies to sites using 50,000 kWh of electricity or 25,000 m³ of natural gas (or equivalent) a year or more. They must take all measures with a payback time of five years or less, calculated with a legally fixed method and prices. A move to seven years from 2027 has been proposed, so check RVO (the Netherlands Enterprise Agency).\n\nThey report every four years, using RVO’s recognised measures list of accepted measures per sector.',
            'Sites from 10 million kWh or 170,000 m³ of gas a year may also have a separate research duty: an energy audit of their processes.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stick',
          title: 'Making savings stick',
          teach: [
            'Experts know savings fade: a fixed leak returns, a valve gets closed again. Savings stick with an owner, a daily or weekly kWh per tonne on the board, and a check in the routine.\n\nAvoid double counting between projects that claim the same kWh. A sharp question: “Who looks at this utility’s number every week, and what do they do when it rises?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Saturday morning, nothing running, and the plant still pulls a third of its weekday load. That’s our first project list.”',
      recall: [
        {
          q: 'A speed drive costs €18,000 and saves €9,000 a year in electricity. How do you work out the payback time of that measure?',
          options: ['The yearly cash saving divided by the investment', 'The investment multiplied by the life of the measure', 'The investment divided by the yearly cash saving', 'The saving in kWh divided by the running hours'],
          answer: 'The investment divided by the yearly cash saving',
          why: 'Payback time is the investment divided by the yearly cash saving, and it is the common first filter. Cost engineering shows how to use NPV and the rest after that.',
        },
        {
          q: 'A plant fits its energy baseline as energy = fixed part + variable part × tonnes. A leak campaign removes compressed air leaks that ran all day, whatever the output. Which part of the baseline should drop?',
          options: ['The variable part, the kWh per tonne', 'The fixed part, the base load', 'Both parts, by the same share', 'Neither: the saving shows in the total energy'],
          answer: 'The fixed part, the base load',
          why: 'Leaks run whatever the output, so they sit in the fixed part, the base load. A drop there is visible; a drop in total energy can be hidden by a busier month.',
        },
        {
          q: 'A company asks whether its site falls under the Dutch energy-saving obligation. Which of these sites does?',
          options: ['A site using 40,000 kWh of electricity and 30,000 m³ of gas a year', 'A site using 30,000 kWh of electricity and 15,000 m³ of gas a year', 'A site using 45,000 kWh of electricity and 20,000 m³ of gas a year', 'A site using 20,000 kWh of electricity and 10,000 m³ of gas a year'],
          answer: 'A site using 40,000 kWh of electricity and 30,000 m³ of gas a year',
          why: 'The thresholds are 50,000 kWh of electricity or 25,000 m³ of gas a year; 30,000 m³ of gas crosses the gas threshold.',
        },
        {
          q: 'A plant wants to cut utility energy. In what order do you work?',
          options: ['New supply first, then efficiency, and demand not until the very end', 'Efficiency first, then a new source, and demand not until the end', 'Cut demand, then make supply efficient, then the source', 'Start with whatever measure needs the biggest investment'],
          answer: 'Cut demand, then make supply efficient, then the source',
          why: 'Cutting demand first avoids buying supply capacity for losses, and it is usually cheapest.',
        },
        {
          q: 'A plant reads its consumption on a Saturday with production stopped. Which findings point to waste that the weekend test makes visible? Choose all that apply.',
          kind: 'all',
          options: ['The consumption per tonne of product at full production', 'Air compressors still loading because of leaks', 'Steam still flowing, for example through leaks or failed traps', 'The payback time of a measure', 'Chillers and tower fans still running'],
          answers: ['Air compressors still loading because of leaks', 'Steam still flowing, for example through leaks or failed traps', 'Chillers and tower fans still running'],
          why: 'The weekend test shows the base load: what runs while nothing is made. The consumption per tonne and the payback time need production or a calculation, and come later.',
        },
        {
          q: 'A leak campaign saved a lot of compressed air last year, but this year the consumption is creeping up again. What is the best first question?',
          kind: 'best',
          options: ['Should we start a new leak detection campaign?', 'Who looks at this number every week, and what do they do when it rises?', 'Which measure has the longest payback time?', 'What does the next compressor cost?'],
          answer: 'Who looks at this number every week, and what do they do when it rises?',
          close: 'Should we start a new leak detection campaign?',
          why: 'Savings fade: a fixed leak returns. They only stay with an owner, a number on the board and a check in the routine. A new campaign without that grip gives the same decay.',
        },
      ],
      practice: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Energy baseline', 'The energy that would have been used without the change, normalised for output'],
            ['Base load', 'The fixed part of the consumption, even when stopped'],
            ['Payback time', 'Investment divided by the yearly cash saving'],
            ['Weekend test', 'A check with production stopped that shows hidden consumption'],
          ],
          why: 'The baseline and the base load prove a saving; the weekend test finds the waste and the payback time ranks the measures.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturing plant that must report under the Dutch energy-saving obligation next year. The site manager asks you to “find the quick wins” in two days.',
        ask: 'How do you approach the two days, and what do you ask for?',
        model: 'Can I see monthly energy and output data for two years, to fit a baseline and see the base load? Can we do a walk on Saturday with production stopped, metering air, steam and power? Which utilities have meters and owners? I’ll list each finding with kW, hours, investment and payback time, check it against the recognised measures list, and put demand cuts such as leaks and traps first.',
        rubric: [
          'Asks for energy and output data to set a baseline and base load',
          'Plans a weekend walk across air, steam, cooling and power',
          'Ranks findings by payback and checks the obligation and measures list',
        ],
      },
      sayIt: 'Explain to a site manager in 60 seconds what the Dutch energy-saving obligation asks and how a weekend walk finds utility waste.',
      terms: [
        { term: 'Base load', def: 'Power drawn when nothing is produced.' },
        { term: 'Energy baseline', def: 'A model of energy use in a reference period, used to predict what the plant would have used later; the gap is the saving.' },
        { term: 'Payback time', def: 'Investment divided by yearly cash saving.' },
        { term: 'Energy-saving obligation', def: 'Dutch rule: sites from 50,000 kWh of electricity or 25,000 m³ of gas a year must take all measures that pay back in five years or less (seven years from 2027 has been proposed), and report every four years.' },
        { term: 'Recognised measures list', def: 'RVO’s list of accepted energy-saving measures per sector, used for the obligation.' },
      ],
    },
  ],
};
