// Test bank eng.fluids (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
export default {
  items: [
    // ---- pipes: Flow and pressure in pipes ----
    {
      id: 'b1',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Above that, erosion (the liquid wearing the pipe away), noise and pressure drop climb; below it, solids may settle.'
      },
      q: 'A wastewater pump pushes 36 m³ per hour of sandy rinse water through a DN100 line (take the inside diameter as 100 mm). To save energy, the operators turn the flow down to 10 m³ per hour with a speed drive. Within weeks the line clogs with sand. What most likely happened?',
      options: [
        'The flow turned laminar at 10 m³ per hour, so the water became thick and the sand could no longer be carried on',
        'The velocity rose to about 3.5 m/s at the lower flow, and the sand scoured the wall until the line jammed',
        'The velocity fell to about 0.35 m/s, under the usual 1 to 3 m/s, so the sand settled on the bottom of the pipe',
        'The friction drop rose at the lower flow, so the pump could no longer carry the sand along with the water'
      ],
      answer: 'The velocity fell to about 0.35 m/s, under the usual 1 to 3 m/s, so the sand settled on the bottom of the pipe',
      why: 'Velocity = flow / area: 10 / 3,600 = 0.00278 m³/s through 0.00785 m² is about 0.35 m/s, against 1.3 m/s before. Below roughly 1 m/s sand settles. The flow is still turbulent (Reynolds number about 35,000) and the friction drop fell with the square of the flow, so the other explanations fail. A speed drive only saves energy while the line keeps its solids moving: set a minimum speed or use a smaller line.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same.'
      },
      kind: 'num',
      q: 'A clean DN80 water line has 50 m of straight pipe, 4 elbows and one strainer. Assume each elbow loses as much pressure as 2.5 m of straight pipe, and the clean strainer as much as 10 m. At this flow, straight DN80 pipe loses 0.5 bar per 100 m. How large is the total friction drop of the line, in bar?',
      number: 0.35,
      tolerance: 0.01,
      unit: 'bar',
      why: 'Equivalent length = 50 + 4 × 2.5 + 10 = 70 m; at 0.5 bar per 100 m that is 0.35 bar. If the strainer clogs and starts to lose three times as much, it counts for 30 m and the line goes to 90 m, or 0.45 bar: one dirty strainer adds 0.1 bar to the whole line.',
      hint: 'Count every fitting as a length of straight pipe and add it to the 50 m.'
    },
    {
      id: 'b3',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'The Reynolds number tells which: density × velocity × diameter / viscosity (how thick the liquid is).'
      },
      kind: 'all',
      q: 'Glucose syrup flows through a DN50 line at a Reynolds number of about 900, so the flow is laminar and the syrup hardly mixes. The plant wants turbulent flow. Which changes raise the Reynolds number, with the other conditions equal? Tick all that apply.',
      options: [
        'Warming the syrup so that it gets thinner',
        'Pumping more syrup per hour through the same line',
        'Pumping the same flow through a wider DN80 line',
        'Cooling the syrup to save heating energy',
        'Making the line shorter'
      ],
      answers: [
        'Warming the syrup so that it gets thinner',
        'Pumping more syrup per hour through the same line'
      ],
      why: 'Reynolds number = density × velocity × diameter / viscosity. Warmer syrup has a lower viscosity and more flow means a higher velocity: both raise it. A wider line at the same flow lowers the velocity with the square of the diameter, while the diameter itself only rises in proportion, so the Reynolds number falls. Cooling thickens the syrup. The length of the line does not occur in the Reynolds number.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'In turbulent flow engineers read it from the Moody chart, published by Lewis Moody in 1944: a graph of f against the Reynolds number, with one curve for each relative roughness.'
      },
      q: 'Heavy fuel oil flows through a DN80 line at 20 °C with a Reynolds number of about 1,200. A heater cuts the viscosity to a third at the same flow. What can you say about the friction factor f afterwards?',
      options: [
        'The Reynolds number is now about 3,600, between laminar and turbulent, so neither 64 / Re nor the Moody chart is reliable',
        'The Reynolds number is now about 3,600, so the flow is turbulent and f can be read straight from the Moody chart for this pipe',
        'The Reynolds number is still about 1,200 because the flow did not change, so f stays at 64 / 1,200 = 0.053',
        'The Reynolds number fell to about 400 as thinner oil rubs less, so f becomes 64 / 400 = 0.16 and the drop rises'
      ],
      answer: 'The Reynolds number is now about 3,600, between laminar and turbulent, so neither 64 / Re nor the Moody chart is reliable',
      why: 'Reynolds number = density × velocity × diameter / viscosity, so a third of the viscosity means three times the number: about 3,600. Laminar flow ends near 2,300 and turbulent flow starts near 4,000. In between the flow flips unpredictably and f cannot be taken from 64 / Re or from the chart; engineers design away from that band or measure the drop. Before heating, f was 64 / 1,200 = 0.053.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Bends, tees, valves and strainers add a minor loss: K × ρ × v² / 2, with K a number per fitting from tables.'
      },
      kind: 'gap',
      q: 'Fill in the missing number.',
      text: 'A fully open globe valve (K = 8) sits in a line with a 100 mm bore and a friction factor f of 0.025. Its pressure loss equals that of ___ m of straight pipe of the same bore.',
      accept: [
        '32'
      ],
      why: 'The fitting loses K × ρv² / 2, straight pipe loses f × (L / D) × ρv² / 2. Equal losses give L = K × D / f = 8 × 0.1 / 0.025 = 32 m. That is how engineers turn a table of K values into the equivalent length of a line, and why a few valves and elbows can double the length of a compact line.',
      hint: 'Set K × velocity head equal to f × (L / D) × velocity head; the velocity head cancels.'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'It depends on two things: the Reynolds number from the previous lesson, and the roughness of the wall compared with the diameter.'
      },
      kind: 'order',
      q: 'Four lines carry water at a Reynolds number of 100,000. Put them in order of the friction factor f, from the lowest to the highest. The roughness is the height of the bumps on the wall.',
      items: [
        'A plastic line: roughness 0.002 mm, bore 100 mm',
        'An old cast iron main: roughness 0.25 mm, bore 250 mm',
        'A new steel line: roughness 0.05 mm, bore 20 mm',
        'A badly scaled steel line: roughness 1 mm, bore 100 mm'
      ],
      why: 'The Moody chart reads f from the relative roughness, the roughness divided by the bore: 0.002 / 100 = 0.00002, 0.25 / 250 = 0.001, 0.05 / 20 = 0.0025 and 1 / 100 = 0.01. The old rough main in a wide pipe still beats the new small steel tube, because its bumps are small against its bore. The friction factors are roughly 0.018, 0.022, 0.027 and 0.038.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.'
      },
      q: 'A 900 m steel water line carries water at 2.0 m/s. The pressure wave travels at 1,200 m/s in this line (density 1,000 kg/m³). The operators want to close the valve at the end of the line in 0.8 s. Which statement is right?',
      options: [
        'A stop from 2 m/s gives a surge of just 12 bar, so closing in 0.8 s is slow enough',
        'The wave needs 2 × 900 / 1,200 = 1.5 s to run up and down, so closing in 0.8 s gives the full surge of about 24 bar',
        'A surge of about 24 bar appears when the closing takes longer than 1.5 s, since the wave then has time to build up fully',
        'The closing time makes no difference, because the surge follows from the length of the line and the flow'
      ],
      answer: 'The wave needs 2 × 900 / 1,200 = 1.5 s to run up and down, so closing in 0.8 s gives the full surge of about 24 bar',
      why: 'Joukowsky: 1,000 × 1,200 × 2.0 = 2.4 million Pa = 24 bar. This full value appears when the valve closes faster than the wave needs for the round trip, 2 × 900 / 1,200 = 1.5 s. Closing well beyond 1.5 s, say in 10 s, lets the reflected wave relieve the pressure and cuts the surge sharply. Half of 24 bar would need a velocity change of 1 m/s, not 2 m/s.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less.'
      },
      q: 'A pump lifts water to an elevated tank. The static head is 4.5 bar and the friction drop is 1.5 bar at the full flow of 40 m³ per hour. At the half flow of 20 m³ per hour that the plant needs most of the year, a control valve is measured to burn 3.0 bar. A supplier says a speed drive instead of the valve would cut the pump power at half flow by 87%, as the cube law says. Assume the same flow, no drive losses and friction that follows the flow squared. What is the saving of hydraulic power, roughly?',
      options: [
        'About 87%, because the cube law fixes the power at half speed for a centrifugal pump',
        'About 62%, because the head falls from 7.9 bar to 4.9 bar and the pump keeps that share',
        'About 19%, because just the 1.5 bar of friction can be saved while the static head stays in the system',
        'About 38%, because at the same flow the head needed falls from 7.9 to 4.9 bar, as the valve no longer burns its 3.0 bar'
      ],
      answer: 'About 38%, because at the same flow the head needed falls from 7.9 to 4.9 bar, as the valve no longer burns its 3.0 bar',
      why: 'With the valve the pump makes 4.5 + 0.375 + 3.0 = 7.9 bar at 20 m³ per hour (friction is 1.5 × (20 / 40)² = 0.375 bar). With a drive the valve is open and the pump needs only 4.5 + 0.4 = 4.9 bar. At the same flow the hydraulic power falls by 1 − 4.9 / 7.9 = 38%. The cube law only holds in a system without static head; here 4.5 of the 6.0 bar at full flow is static, so the real saving is under half of the 87% promised.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'So the friction drop scales with about 1 / D⁵.'
      },
      kind: 'num',
      q: 'After twelve years a 100 mm carbon steel line has scale on its wall: the bore is down to 92 mm and the friction factor has risen from 0.020 to 0.026. The flow is unchanged. By how many percent has the friction pressure drop risen?',
      number: 97,
      tolerance: 1.5,
      unit: '%',
      why: 'At the same flow the drop scales with f / D⁵: (100 / 92)⁵ = 1.52 and 0.026 / 0.020 = 1.30, together 1.97. The drop has nearly doubled, and with it the friction power: the same pump delivers less every year, and nobody sees it until a new user is added.',
      hint: 'Multiply the effect of the narrower bore (diameter to the fifth power) by the effect of the higher friction factor.'
    },
    {
      id: 'b10',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Replacing it with a bigger one stops production; a parallel line next to it splits the flow, and two equal lines each carry half, so the drop falls to about a quarter.'
      },
      kind: 'best',
      q: 'A DN100 line of 250 m carries 80 m³ per hour and loses 4.0 bar to friction. A new customer needs 100 m³ per hour, and the pump can add at most 5.0 bar at that flow. Replacing the line by DN125 costs €70,000 and stops production for 10 days at €20,000 per day. A second, parallel DN100 line costs €55,000 and is built while the plant runs. What is the best choice?',
      options: [
        'Build the parallel DN100 line: each carries 50 m³ per hour, the drop falls to about 1.6 bar and no output is lost',
        'Replace the line by DN125: the drop falls to about 2.1 bar, but 10 days of lost output cost €200,000 on top of the €70,000',
        'Keep the DN100 line and buy a stronger pump: the drop is about 6.3 bar, but the pumping power stays about four times as high',
        'Keep the line and the pump: at 100 m³ per hour the drop is about 5.0 bar, which just fits within what the pump can add'
      ],
      answer: 'Build the parallel DN100 line: each carries 50 m³ per hour, the drop falls to about 1.6 bar and no output is lost',
      close: 'Replace the line by DN125: the drop falls to about 2.1 bar, but 10 days of lost output cost €200,000 on top of the €70,000',
      why: 'The drop follows the flow squared. In the old line at 100 m³ per hour: 4.0 × (100 / 80)² = 6.25 bar, over the 5.0 bar the pump can add, so scaling the drop linearly to 5.0 bar is an error. DN125: × (100 / 125)⁵ = 0.33 gives 2.1 bar. Parallel: each line carries 50 m³ per hour, 4.0 × (50 / 80)² = 1.6 bar. Both fix the flow, but DN125 costs €70,000 plus 10 × €20,000 against €55,000 for the parallel line. A stronger pump would burn 6.25 against 1.6 bar of friction at 100 m³ per hour, about four times the friction power, for the rest of the life of the line.'
    },
    // ---- pumps: Pumps ----
    {
      id: 'b11',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Change the pipework, and the duty point moves along the pump curve.'
      },
      kind: 'match',
      q: 'A centrifugal pump supplies a cooling circuit. Match each change to what it does to the flow and to the pressure at the pump discharge.',
      pairs: [
        [
          'A valve downstream of the pump is closed further',
          'The flow falls and the discharge pressure rises'
        ],
        [
          'A second branch to a new user is opened',
          'The flow rises and the discharge pressure falls'
        ],
        [
          'The impeller is worn down after years of service',
          'The flow falls and the discharge pressure falls too'
        ]
      ],
      why: 'Closing a valve steepens the system curve, so the duty point moves up the pump curve: less flow at a higher head. Opening a branch flattens the system curve: more flow at a lower head. A worn impeller lowers the pump curve itself, so the flow and the head both fall. A pump that shows less flow and less pressure is the suspect; less flow with more pressure points at the pipework.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'A positive displacement pump (gear, lobe, screw, piston, diaphragm) pushes a fixed volume per turn, so its flow barely changes with pressure.'
      },
      q: 'A reactor needs 40 litres per hour of a concentrated additive. The reactor pressure varies between 6 and 10 bar during the batch, and the dose must stay within a few percent. Which pump fits?',
      options: [
        'A centrifugal pump of 1 m³ per hour with a throttle valve in the discharge to set the dose',
        'A centrifugal pump with a trimmed impeller, which lowers its flow to about 40 litres per hour',
        'A diaphragm dosing pump with a relief valve, because its flow hardly changes with the pressure',
        'Two small centrifugal pumps in parallel, so that the flow stays steady when the pressure varies'
      ],
      answer: 'A diaphragm dosing pump with a relief valve, because its flow hardly changes with the pressure',
      why: 'A positive displacement pump, here a diaphragm pump, moves a fixed volume per stroke, so its flow hardly depends on the pressure it works against; that suits dosing, small flows and high pressure. The flow of a centrifugal pump falls as the pressure against it rises, so a change from 6 to 10 bar would shift the dose by far more than a few percent. The relief valve is needed because a blocked line would otherwise push the pressure up until something breaks.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulic power = density × g × flow × head; the motor must supply that divided by the pump efficiency.'
      },
      kind: 'num',
      q: 'A centrifugal pump with a 30 kW motor takes 24 kW at the shaft pumping water (1,000 kg/m³) at its duty point. The plant wants to pump a brine instead, at the same flow and speed. Up to which brine density, in kg/m³, can the pump run before the 30 kW motor is fully loaded? Ignore the service factor.',
      number: 1250,
      tolerance: 10,
      unit: 'kg/m³',
      why: 'A centrifugal pump gives the same head in metres with any thin liquid, so the hydraulic power = density × g × flow × head rises in proportion to the density. 30 / 24 = 1.25, so up to 1,250 kg/m³. A brine of 1,300 kg/m³ would take 31.2 kW and overload the motor. The discharge pressure rises by the same factor, which the pipe class has to allow.',
      hint: 'The head stays the same, so the power follows one property of the liquid.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In such systems the savings are smaller than the cube law suggests: ask what share of the head is static.'
      },
      kind: 'num',
      q: 'A pump has a full-speed curve H = 60 − 0.001 Q² (H in metres, Q in m³ per hour). The system has 30 m of static head plus friction of 0.002 Q² metres, so at full speed the pump delivers 100 m³ per hour. A speed drive lowers the frequency to 45 Hz, 90% of full speed. Use the affinity laws. What flow does the pump deliver at 45 Hz, in m³ per hour?',
      number: 78.7,
      tolerance: 1,
      unit: 'm³/h',
      why: 'At 90% speed the shut-off head becomes 60 × 0.9² = 48.6 m, and the curve still loses 0.001 Q²: H = 48.6 − 0.001 Q². Setting it equal to the system curve, 30 + 0.002 Q², gives 18.6 = 0.003 Q², so Q = 78.7 m³ per hour. Speed fell 10% but flow fell 21%, because the 30 m of static head has to be reached before any flow starts. Flow only follows speed in a system without static head.',
      hint: 'Scale the shut-off head with speed squared, keep the Q² term, then find where pump and system curves meet.'
    },
    {
      id: 'b15',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'On systems that are mostly friction, such as circulation loops, ventilation and cooling circuits, speed control usually saves far more.'
      },
      kind: 'all',
      q: 'A site considers speed drives for six machines. Which are good candidates? Tick all that apply.',
      options: [
        'A 75 kW chilled water pump in a closed loop with no height difference, 8,000 hours a year, flow between 40 and 100%',
        'A 30 kW boiler feed pump that pushes into a drum at 25 bar at an almost constant flow',
        'A 45 kW cooling water pump in a friction-dominated circuit, throttled to about 60% flow most of the year',
        'A 90 kW fire water pump that is run for a test of 20 hours a year',
        'A 37 kW ventilation fan in a duct system, at 50% airflow at night and 100% by day',
        'A 22 kW pump that lifts water 50 m to a header tank, at a flow between 80 and 100%'
      ],
      answers: [
        'A 75 kW chilled water pump in a closed loop with no height difference, 8,000 hours a year, flow between 40 and 100%',
        'A 45 kW cooling water pump in a friction-dominated circuit, throttled to about 60% flow most of the year',
        'A 37 kW ventilation fan in a duct system, at 50% airflow at night and 100% by day'
      ],
      why: 'A drive pays where the system is mostly friction and the machine spends many hours at part flow: the closed chilled water loop, the throttled cooling circuit and the fan. The boiler feed pump works against a high fixed pressure at a steady flow, so it has no part load to save on. The fire pump runs 20 hours a year, so nothing can be saved. The pump that lifts water 50 m is mostly static head with a narrow flow range: the cube law gives it almost nothing.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Costs: the drive itself, about 3% drive losses, harmonics (distortion of the mains voltage that can heat transformers and upset other equipment), and bearing currents: small currents through the motor bearings that pit them.'
      },
      q: 'A plant fits speed drives to three 75 kW pumps. All three connect to one 630 kVA transformer that carried about 330 kVA before. A month later the transformer runs hotter than before, although the pumps now use less energy, and sensitive controllers on the same supply glitch. What is the most likely cause, and what do you do?',
      options: [
        'The pumps run slower, so the transformer is cooled less by the building: add a larger fan to the transformer room',
        'Harmonics from the drives heat the transformer: measure the distortion and add line reactors or filters',
        'The affinity laws fail at low speed, so the pumps draw more power than before: return the pumps to direct start',
        'Drive losses of 3% add up to about 7 kW, which heats the transformer: move the drives to another cabinet'
      ],
      answer: 'Harmonics from the drives heat the transformer: measure the distortion and add line reactors or filters',
      why: 'Speed drives take current in pulses and put harmonics on the supply. Those extra frequencies add losses in the transformer windings and core and disturb sensitive controls, even while the energy bill falls. Measure the distortion at the transformer and fit line reactors or filters. The drive losses of about 3% stay in the drive cabinets and do not heat the transformer, and the affinity laws hold well enough to save energy.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Fixes: raise the tank or lower the pump, a wider and shorter suction line, cooler liquid, a clean strainer, and never throttle on the suction side.'
      },
      kind: 'order',
      q: 'A pump draws water of 80 °C from an open tank and cavitates at low tank level. Four measures are considered. Put them in order of how much NPSH available each adds, from the smallest to the largest. Use 10 m of water = 1 bar. The vapour pressure of water is 0.20 bar absolute at 60 °C and 0.47 bar at 80 °C.',
      items: [
        'Lower the pump by 0.6 m',
        'Clean the suction strainer, so the friction in the suction line falls from 1.3 to 0.4 m',
        'Raise the tank level by 1.5 m',
        'Cool the water in the tank from 80 to 60 °C'
      ],
      why: 'NPSHa = surface pressure as head + liquid height − suction friction − vapour pressure as head. Lowering the pump adds 0.6 m. The clean strainer adds 1.3 − 0.4 = 0.9 m. The tank level adds 1.5 m. Cooling lowers the vapour pressure from 0.47 to 0.20 bar, 0.27 bar = 2.7 m, the biggest lever here. That is why hot liquid is the classic cavitation problem.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head.'
      },
      q: 'A transfer pump draws water that boils in a vessel under vacuum, so the surface pressure equals the vapour pressure. The liquid level is 2.0 m above the pump inlet and the suction line loses 0.6 m. The pump needs an NPSH of 2.5 m at its duty flow, and the designer wants a margin of at least 1.3 times that. Which change does the job?',
      options: [
        'Fit a larger impeller, because more discharge head gives more NPSH available on the suction side',
        'Draw a deeper vacuum on the vessel by 0.2 bar, so that the liquid boils cooler and NPSH available rises by about 2 m',
        'Close the suction valve a little, so that the pump needs less NPSH at a lower flow and runs quieter',
        'Place the pump 2 m lower, so that NPSH available rises from 1.4 m to 3.4 m, about 1.4 times what the pump needs'
      ],
      answer: 'Place the pump 2 m lower, so that NPSH available rises from 1.4 m to 3.4 m, about 1.4 times what the pump needs',
      why: 'Boiling liquid in a vessel has a surface pressure equal to its vapour pressure, so those two cancel: NPSHa = 2.0 − 0.6 = 1.4 m, under the 2.5 m the pump needs. A deeper vacuum only lowers the boiling temperature; the liquid still sits at its vapour pressure and nothing changes. A bigger impeller raises the discharge head, not the suction margin, and a half-closed suction valve adds friction and lowers NPSHa. Only extra height helps: 2 m lower gives 3.4 m, about 1.4 times 2.5 m.'
    },
    {
      id: 'b19',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'Impeller trimming follows the affinity laws for diameter: flow scales with it, head with its square, power roughly with its cube.'
      },
      kind: 'best',
      q: 'A cooling pump in a friction-only circuit takes 40 kW and runs 25% above the flow the plant needs. The need is a constant 80% of the present flow for the rest of the life of the site, with no seasonal variation. The pump runs 8,000 hours a year. A speed drive costs €14,000; trimming the impeller to about 80% costs €1,200. Both bring the flow to 80%: the power then falls to about 0.8³ × 40 = 20.5 kW, and the drive adds 3% losses. What is the best choice?',
      options: [
        'Close the discharge valve until the flow is 80%: it costs nothing and the power falls in proportion to the flow',
        'Fit a speed drive at 80% speed: the same flow at about the same power, and it can follow any later change in demand',
        'Trim the impeller to about 80% of its diameter: about the same power as with a drive, for €1,200 instead of €14,000',
        'Trim the impeller to 50% of its diameter: the power then falls by 87%, as the flow falls to half'
      ],
      answer: 'Trim the impeller to about 80% of its diameter: about the same power as with a drive, for €1,200 instead of €14,000',
      close: 'Fit a speed drive at 80% speed: the same flow at about the same power, and it can follow any later change in demand',
      why: 'In a friction-only circuit, 80% flow needs 80% speed or about 80% impeller diameter; either way the power falls to about 0.8³ = 51%, from 40 to about 20.5 kW. The drive adds 3% losses and costs €14,000; trimming costs €1,200 and gives up a point or two of efficiency. Demand is fixed, so there is no part-load flexibility to pay for; if demand varied through the year, the drive would win. Throttling saves little, and trimming to 50% would give half the flow, below the 70% that impellers rarely go under.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'Starting a second identical pump does not double the flow where the system has much friction: the system curve steepens, so the second pump adds far less.'
      },
      kind: 'num',
      q: 'Two identical pumps feed one header in parallel. In a system with only friction, H = 30 (Q / 100)², one pump alone delivers 100 m³ per hour at 30 m. The curve of each pump is H = 45 − 15 (q / 100)², with q the flow through that pump in m³ per hour. When both run, the flow splits equally. What total flow do the two pumps deliver together, in m³ per hour?',
      number: 115.5,
      tolerance: 1,
      unit: 'm³/h',
      why: 'Both pumps work at the same head with half the flow each: 45 − 15 (Q / 200)² = 30 (Q / 100)². That gives 45 = 0.003375 Q², so Q = 115 m³ per hour. The second pump adds 15%, not 100%: friction grows with the flow squared, so the pair runs at about 40 m head instead of 30 m, and each pump delivers only 58 m³ per hour.',
      hint: 'Put q = Q / 2 in the pump curve and set it equal to the system curve.'
    },
    // ---- heat: Heat transfer and heat exchangers ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Engineers add the resistances like links in a chain: 1 / U = the sum of all the film and wall resistances.'
      },
      kind: 'num',
      q: 'The cooling jacket of a reactor has three resistances to heat: a coolant film of 3,000 W per m² per °C, a 6 mm carbon steel wall (conductivity 50 W per m per °C) and a film on the liquid side of 500 W per m² per °C. A faster agitator raises the liquid film to 800 W per m² per °C. What is U afterwards, in W per m² per °C?',
      number: 587,
      tolerance: 6,
      unit: 'W/m²·°C',
      why: 'Resistances add: 1 / U = 1 / 3,000 + 0.006 / 50 + 1 / 800 = 0.000333 + 0.00012 + 0.00125 = 0.001703, so U ≈ 587. Before it was 1 / 0.002453 = 408. The better agitator raised U by 44%; doubling the coolant film instead would have gained only 7%. The weakest film sets U, so you improve that side first.',
      hint: 'Add 1 / film for each side and thickness / conductivity for the wall, then invert the sum.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.'
      },
      q: 'A chilled water line at 6 °C runs through a warm, humid production hall. A contractor wants to insulate it with open mineral wool and a plain aluminium cover with open joints, as on the 150 °C steam line next to it. Why will that fail on the chilled line?',
      options: [
        'Humid air condenses on the cold pipe and soaks the wool; wet insulation insulates badly and the pipe corrodes underneath',
        'Mineral wool conducts more heat when it is cold, so a much thicker layer would be needed than on the steam line next to it',
        'The aluminium cover conducts the heat of the hall into the pipe, so no cover may be used on a cold line',
        'The temperature difference is small, so insulation on a cold pipe has no effect on the heat gain'
      ],
      answer: 'Humid air condenses on the cold pipe and soaks the wool; wet insulation insulates badly and the pipe corrodes underneath',
      why: 'On a cold line the vapour pressure pushes humid air through open joints towards the cold pipe, where it condenses. Wet mineral wool conducts heat far better than dry wool, the line sweats and corrosion under the insulation starts. Cold lines therefore get closed-cell insulation, such as cellular glass or elastomeric foam, with a vapour-tight cover and sealed joints. A 150 °C line has the opposite problem: the vapour flows outwards and escapes.'
    },
    {
      id: 'b23',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'For walls and pipes engineers combine them: heat flow Q = U × A × ΔT.'
      },
      q: 'A bare steam line at 150 °C stands outdoors in a yard. In July the air is 15 °C; in a cold January week it is minus 5 °C. Keep the U-value and the area the same, and assume still air. How much more heat does the line lose per metre in January?',
      options: [
        'About 130% more: the air is 20 °C colder than the 15 °C of July, and the loss follows that change',
        'About 15% more: the temperature difference between steam and air rises from 135 to 155 °C',
        'No more: the loss of a bare steam line depends on the steam temperature, not on the air',
        'About 7% more: just the film of air next to the pipe cools, not the steel wall itself'
      ],
      answer: 'About 15% more: the temperature difference between steam and air rises from 135 to 155 °C',
      why: 'Heat flow = U × A × ΔT, and ΔT is the difference between steam and air: 150 − 15 = 135 °C in July, 150 − (−5) = 155 °C in January. 155 / 135 = 1.148, so about 15% more. Comparing only the air temperatures (20 against 15) is the tempting mistake: the loss follows the difference between pipe and air, not the air temperature itself.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change).'
      },
      kind: 'num',
      q: 'A steam heater warms 8 m³ per hour of thermal oil (density 850 kg/m³, specific heat 2.0 kJ per kg per °C) from 30 to 90 °C. The steam is saturated at 7 bar(g) and condenses completely, giving 2,050 kJ per kg. Ignore losses. How much steam does the heater use, in kg per hour?',
      number: 398,
      tolerance: 4,
      unit: 'kg/h',
      why: 'Mass flow = 8 × 850 = 6,800 kg per hour. Heat duty = 6,800 × 2.0 × 60 = 816,000 kJ per hour, about 227 kW. Steam = 816,000 / 2,050 = 398 kg per hour. Water-like liquids hide the density step because 1 m³ is about 1,000 kg; with oil the volume flow gives a wrong answer if you skip it.',
      hint: 'Turn the volume flow into a mass flow first.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'If an exchanger stops reaching its temperature, ask what changed: higher flow, fouling on the wall (deposits that lower U), a warmer cooling medium, or air or condensate (condensed steam) blocking part of the area.'
      },
      q: 'A product cooler normally cools 4,000 kg per hour of product from 70 to 30 °C and warms its cooling water from 15 to 28 °C. Today the product leaves at 35 °C and the cooling water leaves at 33 °C. Product flow, product inlet temperature and cooling water inlet temperature (15 °C) are unchanged. Where do you look first?',
      options: [
        'At fouling on the plates: a lower U explains why the product leaves warmer',
        'At the product pump: a lower product flow would explain the warmer product',
        'At the cooling water temperature: a warmer inlet would explain the warmer outlet',
        'At the cooling water supply: it warms more although it takes less heat, so its flow has dropped'
      ],
      answer: 'At the cooling water supply: it warms more although it takes less heat, so its flow has dropped',
      why: 'Heat balance: the product now gives up less heat (35 °C of cooling instead of 40), yet the water warms more (18 °C instead of 13). The same or smaller duty is carried by less water, so the water flow has fallen to about two thirds (0.875 × 13 / 18 = 0.63): a clogged strainer or a half-closed valve on the cooling water side. Fouling would also give a warmer product, but then the water would warm less. Check strainer, valve and pump on the water side before opening the exchanger.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'At steady state the hot side gives what the cold side takes, minus small losses.'
      },
      kind: 'gap',
      q: 'Fill in the missing number.',
      text: 'Hot water enters a heat exchanger at 90 °C with 3 kg per second. It heats the same kind of water from 20 to 60 °C at 1.5 kg per second. Ignore losses. The hot water leaves at ___ °C.',
      accept: [
        '70'
      ],
      why: 'The cold stream takes 1.5 × 4.2 × 40 = 252 kW. The hot stream has twice the flow, so it cools only half as much: 40 / 2 = 20 °C, from 90 to 70 °C. With equal flows the hot water would have cooled by 40 °C and left at 50 °C.',
      hint: 'The heat the cold stream takes equals the heat the hot stream gives; compare the two flows.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Fouling adds a resistance: 1 / U dirty = 1 / U clean + fouling resistance, in m² °C per W.'
      },
      kind: 'num',
      q: 'A plate exchanger is designed with a clean U of 3,000 W per m² per °C. Experience says that by cleaning time the deposits add a fouling resistance of 0.0001 m² °C per W. Duty and LMTD stay the same. By how many percent must the area be larger than the clean case, so that the exchanger still meets its duty at the end of the run?',
      number: 30,
      tolerance: 1,
      unit: '%',
      why: '1 / U dirty = 1 / 3,000 + 0.0001 = 0.000433, so U dirty = 2,308. For the same duty and LMTD the area is inversely proportional to U: 3,000 / 2,308 = 1.30, so 30% extra area. The usual margin is 10 to 25%; 30% is high because the clean U is high: the same deposit costs more where U is large.',
      hint: 'Find the dirty U first, then compare the areas needed at the same duty and LMTD.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'A tight approach shrinks the LMTD, so the area must grow.'
      },
      kind: 'best',
      q: 'A heat recovery exchanger links two streams that both carry 20 kW per °C. At a 10 °C approach it needs 40 m² of plates. Assume the area is inversely proportional to the approach: 5 °C needs 80 m² and 2 °C needs 200 m². Plates cost €1,500 per m² installed. Recovered heat is worth €0.05 per kWh and the plant runs 6,000 hours a year. Ignore pumping costs. What is the best choice?',
      options: [
        'Take the 10 °C approach: the smallest area, and the extra plates cost more than the heat they recover',
        'Take the 2 °C approach: it recovers the most heat, 160 kW more than the 10 °C approach, and that is worth the extra area',
        'Take the 5 °C approach: the step from 10 to 5 °C pays back in 2 years, the step from 5 to 2 °C in about 10 years',
        'Take the 5 °C approach, because halving the approach halves the energy loss and the plate area stays the same'
      ],
      answer: 'Take the 5 °C approach: the step from 10 to 5 °C pays back in 2 years, the step from 5 to 2 °C in about 10 years',
      close: 'Take the 10 °C approach: the smallest area, and the extra plates cost more than the heat they recover',
      why: 'From 10 to 5 °C: 40 m² extra at €1,500 is €60,000, and the exchanger recovers 5 × 20 = 100 kW more, which is 600,000 kWh × €0.05 = €30,000 a year: payback 2 years. From 5 to 2 °C: 120 m² extra is €180,000, for 3 × 20 = 60 kW more, 360,000 kWh or €18,000 a year: payback 10 years. A tight approach recovers a lot of heat, but each step costs more area for less gain. The area is not constant: halving the approach doubles it.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'The cleaning interval that costs least is where the average cost per production hour, energy loss plus cleaning, is lowest.'
      },
      kind: 'order',
      q: 'A plate heater is cleaned at a cost of €1,800 per clean (downtime, chemicals and water). After a clean, fouling costs extra energy: €1 per hour for every hour since the clean, so after 10 hours the plant loses €10 per hour. Put the cleaning intervals in order of the average cost per production hour (cleaning plus extra energy), from the lowest to the highest.',
      items: [
        'Clean every 60 hours',
        'Clean every 45 hours',
        'Clean every 90 hours',
        'Clean every 30 hours'
      ],
      why: 'Per hour: cleaning cost 1,800 / T plus the average fouling loss T / 2. At 60 hours: 30 + 30 = €60. At 45 hours: 40 + 22.5 = €62.5. At 90 hours: 20 + 45 = €65. At 30 hours: 60 + 15 = €75. The minimum lies where the two terms are equal, at 60 hours. Cleaning 50% too late (90 hours) costs less than cleaning 50% too early (30 hours): the curve is flatter on the late side.'
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'When one stops, the other must still run on steam or cooling water.'
      },
      q: 'A new line recovers 160 kW of heat from a hot product stream into the cold feed, which needs 200 kW in total. The designer sizes the steam heater at 40 kW, the remaining duty, and leaves out a bypass around the recovery exchanger. The plant manager asks what happens when the recovery exchanger is out of service for cleaning. What is the right design response?',
      options: [
        'Size the steam heater and the product cooler for the full duty and fit a bypass, so production can continue on steam and cooling water',
        'Keep the 40 kW heater: the feed then enters 160 kW colder, and the process runs slower until the exchanger is back',
        'Keep the design and clean the exchanger in the weekend, when the plant makes no product',
        'Size the heater at 100 kW, half the full duty, which covers a reduced production rate'
      ],
      answer: 'Size the steam heater and the product cooler for the full duty and fit a bypass, so production can continue on steam and cooling water',
      why: 'Recovery couples two process steps: when the exchanger is out (cleaning, a pinhole leak, a trip), the feed arrives 160 kW short and the hot product 160 kW too warm. A 40 kW heater and a matching cooler cannot make product at all. The heater and cooler must carry the full duty, with a bypass or valves to run without the recovery. Experts also keep the exchanger on a list of items in service and trend its outlet temperature, because a fouled, bypassed exchanger looks fine from the control room.'
    },
    // ---- utilities: Steam and utilities ----
    {
      id: 'b31',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'When hot condensate drops to a lower pressure, part of it boils off as flash steam: from 7 bar(g) to the open air, about 13% of the condensate.'
      },
      kind: 'num',
      q: 'A steam heater at 3 bar(g) sends 2,000 kg per hour of condensate to an open tank at atmospheric pressure. Take the heat content of the condensate as 605 kJ per kg at 3 bar(g) and 419 kJ per kg at atmospheric pressure; the heat of evaporation at atmospheric pressure is 2,257 kJ per kg. How much flash steam leaves the tank vent, in kg per hour?',
      number: 165,
      tolerance: 3,
      unit: 'kg/h',
      why: 'The condensate gives up 605 − 419 = 186 kJ per kg as it drops to atmospheric pressure, and that heat boils off 186 / 2,257 = 8.2% of it. Of 2,000 kg per hour about 165 kg per hour becomes flash steam: the white, lazy plume at the vent. It is not a leak, but it is lost heat: a flash vessel or a lower-pressure heater could use it.',
      hint: 'The heat the condensate gives up while it drops in pressure boils part of it.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'It carries its heat mainly as latent heat, the heat released when it turns back into water.'
      },
      kind: 'num',
      q: 'A heater must supply 800 kW. Option A uses condensing steam at 7 bar(g), which gives 2,050 kJ per kg. Option B uses hot water that enters at 110 °C and leaves at 90 °C (specific heat 4.19 kJ per kg per °C). How many times more mass flow of hot water than of steam does the heater need?',
      number: 24.5,
      tolerance: 0.5,
      unit: 'times',
      why: 'Steam: 800 / 2,050 = 0.39 kg per second. Hot water: 800 / (4.19 × 20) = 9.55 kg per second. The ratio is 24.5. Condensing steam packs its heat into latent heat at a fixed temperature, so a kilogram of it does the work of almost 25 kilograms of hot water cooling by 20 °C.',
      hint: 'Work out the kg per second each carrier needs for 800 kW, then divide.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'That makes steam compact to distribute and easy to control: the steam pressure sets the heating temperature.'
      },
      q: 'A heater warms fruit puree, which burns onto the wall above 125 °C. Assume the wall is as hot as the condensing steam. Saturated steam can be set at 0.5, 1, 1.5 or 2 bar(g), with saturation temperatures of 111, 120, 127 and 134 °C. The plant wants the fastest heating without burning. Which steam pressure do you set?',
      options: [
        '0.5 bar(g) at 111 °C, the safest setting, with enough heat for the puree',
        '1 bar(g) at 120 °C, the hottest steam that keeps the wall below 125 °C',
        '1.5 bar(g) at 127 °C, because a wall 2 °C above the limit will not burn the puree',
        '2 bar(g) at 134 °C, because a higher pressure gives more heat per kg of steam'
      ],
      answer: '1 bar(g) at 120 °C, the hottest steam that keeps the wall below 125 °C',
      why: 'The steam pressure sets the heating temperature. Heating speed grows with the temperature difference between steam and product, so you want the highest steam temperature that stays under the limit of 125 °C: 1 bar(g), 120 °C. At 0.5 bar(g) the heater works but slower. At 1.5 and 2 bar(g) the wall passes the burning limit and the puree scorches onto it, which fouls the heater and costs a cleaning stop.'
    },
    {
      id: 'b34',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A tower can only cool towards the wet-bulb temperature: the lowest temperature evaporation can reach in the outside air.'
      },
      kind: 'all',
      q: 'On the hottest design day the air is 35 °C (dry bulb) and 22 °C (wet bulb). A process needs cooling water of 28 °C. Which options can deliver it on that day? Tick all that apply.',
      options: [
        'An open cooling tower with an approach of 5 °C to the wet bulb',
        'A dry cooler with finned coils and an approach of 8 °C to the air',
        'A water-cooled chiller set to 28 °C',
        'A dry cooler with finned coils and a very large surface',
        'An open cooling tower with an approach of 8 °C to the wet bulb'
      ],
      answers: [
        'An open cooling tower with an approach of 5 °C to the wet bulb',
        'A water-cooled chiller set to 28 °C'
      ],
      why: 'A dry cooler cannot go below the air temperature of 35 °C, however large it is. An open tower cools towards the wet bulb: 22 + 5 = 27 °C works, 22 + 8 = 30 °C does not. A chiller can make any temperature at the price of electricity, so it delivers 28 °C too, but where a tower reaches 28 °C, the chiller is the wasteful choice.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines.'
      },
      kind: 'num',
      q: 'A water-cooled chiller delivers 800 kW of cold at a COP of 4.0. All its heat, the cold plus the electricity it used, leaves through an open cooling tower. Take 2,400 kJ to evaporate 1 kg of water and assume all heat leaves by evaporation. How much water evaporates in the tower, in m³ per hour?',
      number: 1.5,
      tolerance: 0.05,
      unit: 'm³/h',
      why: 'COP 4.0 means 800 / 4.0 = 200 kW of electricity. The tower rejects the cold plus the electricity: 800 + 200 = 1,000 kW. Evaporation = 1,000 kJ per second / 2,400 kJ per kg = 0.417 kg per second = 1,500 kg per hour = 1.5 m³ per hour. Sizing the tower on the 800 kW of cold would give 1.2 m³ per hour and leave the tower 20% short.',
      hint: 'Find the electricity from the COP first; the tower has to reject cold and electricity together.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A dry cooler blows air over finned coils and can never get below the air temperature.'
      },
      kind: 'num',
      q: 'A 300 kW process cooling load is made all year by a chiller with a COP of 4.0. A dry cooler with a plate exchanger could carry the whole load when the outside air is at 4 °C or colder (its approach to the air is 4 °C, so it then delivers 8 °C water), using 12 kW of fans and pumps instead. Assume the air is at or below 4 °C for 1,800 hours a year, and electricity costs €0.14 per kWh. How much can the plant save per year, in euros?',
      number: 15900,
      tolerance: 250,
      unit: '€',
      why: 'In the cold hours the chiller takes 300 / 4.0 = 75 kW of electricity; the dry cooler takes 12 kW, so 63 kW less. Over 1,800 hours that is 113,400 kWh, and at €0.14 about €15,900 a year. A dry cooler can never get below the air temperature, so it only helps in the cold hours; in summer the chiller (or a tower) has to take over.',
      hint: 'In those hours the chiller electricity is replaced by the fan and pump power.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'The cost of a tonne of steam follows from three numbers: the heat in the steam minus the heat already in the feed water, the boiler efficiency, and the fuel price.'
      },
      kind: 'num',
      q: 'A steam boiler runs at 88% on natural gas at €0.40 per m³ (31.65 MJ per m³). An electric boiler would reach 99%. At which electricity price, in euros per kWh, does a tonne of steam cost the same with both? Use 1 kWh = 3.6 MJ and ignore network charges and taxes.',
      number: 0.051,
      tolerance: 0.002,
      unit: '€/kWh',
      why: 'Per MJ in the steam: gas costs 0.40 / 31.65 / 0.88 = €0.01436; electricity costs p / 3.6 / 0.99 = p / 3.564. They are equal at p = €0.051 per kWh. At €0.12 per kWh an e-boiler makes steam about 2.3 times as dear as gas does. The switch pays only if the power price falls, if gas and CO₂ costs rise, or if the boiler runs in hours with cheap surplus power.',
      hint: 'Compare the cost per MJ of heat that ends up in the steam.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'A boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load.'
      },
      q: 'In summer a plant needs 6 tonnes of steam per hour from two boilers of 10 tonnes per hour each. At 60% load a boiler turns 88% of its fuel energy into steam; at 30% load only 80%, because casing losses and purges weigh relatively more. Which operation burns less fuel, and by how much?',
      options: [
        'Two boilers at 30% load: the load is shared and both work less hard, so the fuel use falls by about 10%',
        'Both operations use about the same fuel, since the same steam is made and the fuel follows the steam',
        'One boiler at 60%: it burns about 25% less fuel, because just one casing loses heat to the boiler house',
        'One boiler at 60%: it burns about 9% less fuel than two at 30%, as 1 / 0.88 is less than 1 / 0.80'
      ],
      answer: 'One boiler at 60%: it burns about 9% less fuel than two at 30%, as 1 / 0.88 is less than 1 / 0.80',
      why: 'Fuel per tonne of steam is proportional to 1 / efficiency: 1 / 0.88 = 1.136 against 1 / 0.80 = 1.25. One boiler at 60% needs 1.136 / 1.25 = 91%, so about 9% less fuel than two at 30%. Low load wastes fuel: casing losses stay the same at any load, and each restart purges the hot furnace with cold air. Sharing the load over two boilers feels fair but halves the load of each.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Avoid double counting between projects that claim the same kWh.'
      },
      kind: 'num',
      q: 'A compressor house uses 1,000,000 kWh a year. Project A repairs leaks and cuts the demand for air, and the energy with it, by 20%. Project B replaces the compressor by a speed-controlled one that saves 15% of the energy it would use. Each was written up on its own: A claims 200,000 kWh and B claims 150,000 kWh. Both are carried out. What is the real combined saving, in kWh per year?',
      number: 320000,
      tolerance: 1000,
      unit: 'kWh',
      why: 'Project A saves 20% of 1,000,000 = 200,000 kWh, leaving 800,000 kWh. Project B saves 15% of what is left: 120,000 kWh. Together 320,000 kWh, not the 350,000 that the two write-ups add up to. The 30,000 kWh difference is counted twice. A claim of savings on one baseline cannot be added to a claim on the same kWh: write the second project against the situation after the first.',
      hint: 'Project B saves a share of what the compressor uses after project A.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Fix leaks before sizing a new compressor or boiler, or you buy capacity for losses.'
      },
      kind: 'best',
      q: 'A dairy plans a new boiler. Today’s peak steam demand is 9.0 tonnes per hour. A trap survey finds failed traps worth 1.5 tonnes per hour, and bare valves and pipes worth another 0.6 tonnes per hour. Both repairs pay back within a year. The dairy wants a margin of 15% on the real peak. The supplier offers a 10 tonne per hour boiler (today’s peak plus 10%) or an 8 tonne per hour one. What is the best plan?',
      options: [
        'Order the 10 tonne boiler now and repair the traps later: the savings then show up as lower fuel use',
        'Repair the traps now but keep the order for the 10 tonne boiler, so that a later rise in the production of the plant is covered',
        'Repair traps and insulation first, measure the new peak of about 6.9 tonnes per hour and size the boiler at about 8 tonnes',
        'Order the 8 tonne boiler now and repair the traps later: it is then sized for today’s demand'
      ],
      answer: 'Repair traps and insulation first, measure the new peak of about 6.9 tonnes per hour and size the boiler at about 8 tonnes',
      close: 'Repair the traps now but keep the order for the 10 tonne boiler, so that a later rise in the production of the plant is covered',
      why: 'Today’s peak of 9.0 tonnes per hour includes 1.5 + 0.6 = 2.1 tonnes of losses. After the repairs the real demand is about 6.9 tonnes, and with a margin of 15% that gives about 8 tonnes per hour. A 10 tonne boiler would be bought partly to feed losses, and runs at low load most of the time. The 8 tonne boiler ordered before the repairs would be too small for today’s 9.0 tonne peak. Fix the demand first, measure again, then size the supply.'
    },
  ],
};
