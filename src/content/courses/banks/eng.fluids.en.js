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
      q: 'A plant pumps sandy rinse water through a long line to a treatment tank. To save energy, the operators turn the pump down with a speed drive to about a quarter of the old flow. Within weeks the line clogs with sand. What most likely happened?',
      options: [
        'The flow turned laminar at the lower flow, so the water became thick and could no longer carry the sand along',
        'The velocity rose at the lower flow, and the sand scoured the wall until the line jammed completely',
        'The velocity fell below the level that keeps sand moving, so the sand settled on the bottom of the pipe',
        'The friction drop rose at the lower flow, so the pump could no longer push the sand along with the water'
      ],
      answer: 'The velocity fell below the level that keeps sand moving, so the sand settled on the bottom of the pipe',
      why: 'Velocity = flow / cross-section, so a quarter of the flow gives a quarter of the velocity. If it was about 1.3 m/s before, it is now around 0.3 m/s, well under the roughly 1 m/s that keeps sand in motion, so the sand settles. The water stays thin and the flow stays turbulent, and the friction drop falls with the square of the flow, so the other explanations fail. A speed drive only saves energy while the line keeps its solids moving: set a minimum speed or use a smaller line.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same.'
      },
      q: 'A project engineer says the new 15 m transfer line “will hardly lose any pressure, because it is so short”. The drawing shows 9 elbows, 3 valves, a strainer and a flow meter. What is the best response?',
      options: [
        'Ask for the fittings to be counted too: a bend, valve or filter loses as much as a stretch of straight pipe, so they can dominate',
        'Agree: fittings lose very little next to straight pipe and are left out in practice, so the length of the line decides the pressure drop',
        'Agree if the flow is turbulent, because in turbulent flow the fittings stop adding to the pressure drop of the line',
        'Ask for the pump curve instead: in a short line the pump runs at its shut-off head, so friction does not matter'
      ],
      answer: 'Ask for the fittings to be counted too: a bend, valve or filter loses as much as a stretch of straight pipe, so they can dominate',
      why: 'Every bend, valve and filter adds its own loss, which engineers count as a length of straight pipe. Here 9 elbows, 3 valves, a strainer and a meter can easily be worth more pipe than the 15 m itself. Turbulent flow does not remove these losses, and a pump does not sit at shut-off just because the line is short. Ask for the total pressure drop with the fittings included before the pump is chosen.'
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
        quote: 'In laminar flow it is simply 64 / Reynolds number.'
      },
      q: 'A heavy fuel oil line runs without trouble in summer. In winter the plant switches off the heat tracing on the line to save energy, and the pump trips on high pressure although the flow is the same. Which explanation is right?',
      options: [
        'Cold oil is denser, so the flow turns more turbulent and the pressure drop rises with the square of the velocity of the oil',
        'The cold pipe shrinks enough to narrow the bore, and that on its own explains the higher pressure',
        'The viscosity of the oil does not enter the friction loss, so the cause must lie in the motor of the pump',
        'Cold oil is much thicker, and in laminar flow friction rises with the viscosity, so the pressure climbs'
      ],
      answer: 'Cold oil is much thicker, and in laminar flow friction rises with the viscosity, so the pressure climbs',
      why: 'Heavy fuel oil is thick, so at normal speeds it flows laminar, and there the friction rises in proportion to the viscosity (f = 64 / Reynolds number). Cold oil can be many times thicker than warm oil, so the same flow needs many times the pressure. Its density changes only a few percent, steel shrinks a negligible amount, and the viscosity does enter the loss. The fix is to restore the tracing or to lower the flow.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Roughness is the height of the bumps on the inside wall.'
      },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'The pump of a new stainless line cannot reach the design flow. The inside of the welds turned out rough and crusty because no shielding gas was used when welding. The extra friction comes from the higher ___ of the wall.',
      accept: [
        'roughness'
      ],
      why: 'Roughness is the height of the bumps on the inside wall. At the same bore, a higher roughness raises the friction factor, so the same flow loses more pressure. Drawn stainless is among the smoothest pipes there is; rough welds undo that, and in a food line they also hold product, which is a hygiene problem.',
      hint: 'It is the height of the bumps on the inside wall.'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'That is the classic slow loss: the same pump delivers a bit less every year, and nobody notices until a new user is added.'
      },
      kind: 'match',
      q: 'An engineer collects three complaints about lines in a plant. Match each complaint to its most likely cause.',
      pairs: [
        [
          'The same pump delivers a little less every year, with nothing changed in the line',
          'Rust and scale have made the wall rougher and the bore narrower'
        ],
        [
          'A short skid with many elbows and valves loses far more pressure than its length suggests',
          'The fittings add their own losses, each worth a stretch of straight pipe'
        ],
        [
          'After a maintenance stop the flow is lower and the drop over one filter has tripled',
          'The filter element is clogged or fitted wrongly and now acts as a restriction'
        ]
      ],
      why: 'A slow decline over years is the classic sign of scale and rust: the wall gets rougher and the bore narrower, and nobody notices until a new user is added. A compact skid with many fittings loses much of its pressure in the fittings, which engineers count as lengths of straight pipe. A sudden change after maintenance points at the part that was touched: a filter that loses several times its datasheet value is clogged or fitted wrongly.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.'
      },
      q: 'A long water line to a storage tank has a motor valve at the end. For years it closed in about 30 seconds without trouble. After a refit the new actuator closes the valve in 2 seconds. From then on the supports at the end of the line shake and a flange starts to leak after every stop. Which explanation is right?',
      options: [
        'A faster closing valve passes more water while it is closing, so the pressure in the line goes up with the extra flow that passes',
        'Closing much faster than the pressure wave needs to run up and down the line gives the full surge, which hits supports and flanges',
        'The new actuator is the wrong size and leaves the valve not fully shut, so the leaking flange is a separate problem',
        'The supports were loose already and were noticed now, because the closing time of a valve does not change the pressure in a line itself'
      ],
      answer: 'Closing much faster than the pressure wave needs to run up and down the line gives the full surge, which hits supports and flanges',
      why: 'Closing slowly, well beyond the time the pressure wave needs to run up and down the line, lets the wave relax and keeps the surge small. At 2 seconds the valve closes faster than the wave makes its round trip on a long line, so the full surge appears, which shakes supports and opens flanges. The closing time matters, and a quicker closure does not pass more water. The fix is to slow the actuator again, or to fit a surge vessel on the line.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less.'
      },
      kind: 'best',
      q: 'A pump lifts water to a tank 40 m above it. Most of the year it runs at part flow, and a control valve in the discharge line burns a lot of pressure. The plant considers a speed drive instead of the throttling, and a supplier says the power will fall with the cube of the speed. What is the best view?',
      options: [
        'A drive saves part of the valve loss, but the pump must still reach the lift, so the saving is smaller than the cube law says',
        'A drive saves nothing, since a pump that lifts water to a tank must run at full speed whatever the flow is',
        'A drive saves the full cube-law amount, since the valve is gone and no throttling loss is left, whatever the lift is',
        'Keep the valve: it gives finer control than a drive and burns no extra energy at part flow'
      ],
      answer: 'A drive saves part of the valve loss, but the pump must still reach the lift, so the saving is smaller than the cube law says',
      close: 'A drive saves nothing, since a pump that lifts water to a tank must run at full speed whatever the flow is',
      why: 'With a large static head, speed can only come down a limited way before the flow collapses, because the pump must still reach the head of the lift. The cube law holds for a system that is all friction. Here a drive does recover part of what the valve burns at part flow, but clearly less than the supplier says, so ask for the saving from the real system curve. Many plants combine a drive that sets the pressure with a valve for the last bit of trimming.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square.'
      },
      q: 'A designer sizes a new line for a shear-thinning paint with the design velocities for water, 1 to 3 m/s, and picks a pump on the pressure drop expected for water. The paint will flow slowly and in layers at the planned flow. What do you ask?',
      options: [
        'Ask for a rougher pipe wall, so that the paint mixes better and the flow turns turbulent at once',
        'Ask for the rheology of the paint and a pump for thick products, since the water rules do not hold for laminar flow',
        'Ask for the density of the paint, since the density alone sets the friction of a thick product',
        'Ask for nothing: the water rules are on the safe side, because a thicker liquid loses less pressure than water does in a pipe'
      ],
      answer: 'Ask for the rheology of the paint and a pump for thick products, since the water rules do not hold for laminar flow',
      why: 'Thick products such as paint, sauces and yoghurt are often shear-thinning: they get thinner the faster they are sheared, so the viscosity is not one number. They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square, so the water rules for velocity and pressure drop do not carry over. Sizing needs rheology data and usually a positive displacement pump. A rougher wall does not make a thick product turbulent, and a thicker liquid loses more pressure, not less.'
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
      q: 'A DN100 line is the bottleneck of a plant that must add a customer who needs about a quarter more flow, and the pump has no reserve. Replacing the line by a larger diameter stops production for ten days, worth far more than the pipe itself. A second, parallel DN100 line is built while the plant keeps running. A supplier suggests a stronger pump on the old line instead. What is the best choice?',
      options: [
        'Replace the line by a larger diameter: the drop falls the most and the pump needs the least energy for years to come',
        'Build the parallel line: the flow splits over two lines, so the friction drop falls to a fraction and no production is lost',
        'Keep the line and fit a stronger pump: it needs no pipework, and the extra friction power is small',
        'Keep the line and raise the flow in steps: the pressure drop rises in step with the flow'
      ],
      answer: 'Build the parallel line: the flow splits over two lines, so the friction drop falls to a fraction and no production is lost',
      close: 'Replace the line by a larger diameter: the drop falls the most and the pump needs the least energy for years to come',
      why: 'Friction follows the flow squared, so about a quarter more flow means over half again as much friction in the old line, more than the pump can add. Two equal lines each carry half the flow, so at the same total flow the drop falls to about a quarter, and even with a quarter more flow it ends up well below today’s value, with no production stopped. A larger line also fixes the drop, but costs ten days of output. A stronger pump on the old line would run at a high friction loss for the life of the plant, and a drop that rises in step with the flow is the common linear mistake.'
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
      q: 'A centrifugal pump takes 20 kW at the shaft pumping water. The plant wants to pump a brine that is 1.25 times as dense as water, at the same flow and speed. How many kW does the pump take on the brine? Assume the efficiency stays the same.',
      number: 25,
      tolerance: 0.5,
      unit: 'kW',
      why: 'A centrifugal pump gives the same head in metres with any thin liquid at the same speed, so the hydraulic power = density × g × flow × head rises in proportion to the density. 20 kW × 1.25 = 25 kW. The discharge pressure rises by the same factor, so check the motor and the pipe class before changing the liquid.',
      hint: 'The head in metres stays the same, so the power follows the density.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In such systems the savings are smaller than the cube law suggests: ask what share of the head is static.'
      },
      kind: 'match',
      q: 'A speed drive lowers the speed of a pump by 10%. Match each system to what happens to the flow.',
      pairs: [
        [
          'A closed cooling loop with no height difference',
          'The flow falls about 10%, in step with the speed'
        ],
        [
          'A line that lifts water 30 m to a tank, with some friction',
          'The flow falls by clearly more than 10%, since the pump must still reach the lift'
        ],
        [
          'A pump that pushes into a vessel at a pressure close to its full-speed head',
          'The flow can fall to almost nothing, since the pump barely reaches the pressure any more'
        ]
      ],
      why: 'In a system with only friction, the flow follows the speed. With static head the pump must first reach that head, and its head falls with the speed squared, so the flow falls faster than the speed. When the vessel pressure is close to what the pump makes at full speed, a small drop in speed can stop the flow. That is why a drive saves less than the cube law suggests where the static share is large.'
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
        quote: 'Running above design flow raises NPSHr.'
      },
      q: 'A cooling water pump runs quietly today, with a modest NPSH margin. Production wants 30% more flow through the same pump and the same suction line. What do you ask the process engineer first?',
      options: [
        'Whether the discharge pipe is wide enough for the new flow, since cavitation starts on the discharge side of a pump',
        'Whether the motor has spare power, since the size of the motor decides if a pump cavitates',
        'Nothing yet: a pump that is quiet today keeps its margin when the flow is raised, so there is no check',
        'What NPSHa and NPSHr are at the new flow, since a higher flow raises NPSHr and lowers NPSHa'
      ],
      answer: 'What NPSHa and NPSHr are at the new flow, since a higher flow raises NPSHr and lowers NPSHa',
      why: 'NPSHr rises with the flow, and the suction line takes more friction at a higher flow, so NPSHa falls: the margin shrinks from two sides. Check both at the new flow, at the lowest tank level and on the hottest day, before agreeing. Cavitation starts at the pump inlet, not the discharge side, and the size of the motor does not set it.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head.'
      },
      q: 'A transfer pump draws water that is boiling in a vessel under vacuum, and it cavitates. The surface pressure on the liquid equals its vapour pressure. Operators want to cure it with one change. Which change does the job?',
      options: [
        'Draw a deeper vacuum on the vessel, so that the liquid boils at a lower temperature',
        'Fit a larger impeller, since more discharge head gives more NPSH available on the suction side',
        'Close the suction valve a little, so that the pump needs less NPSH at a lower flow and runs quieter',
        'Place the pump lower, so that a taller column of liquid stands above its inlet'
      ],
      answer: 'Place the pump lower, so that a taller column of liquid stands above its inlet',
      why: 'For boiling liquid the surface pressure and the vapour pressure cancel, so what is left is the height of liquid above the pump inlet minus the friction in the suction line. A deeper vacuum only makes the liquid boil cooler; the two pressures still cancel. A larger impeller raises the discharge head, not the margin at the inlet, and a half-closed suction valve adds friction. Extra height (the pump lower, or the vessel level higher) or less suction friction is what helps.'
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
      q: 'A cooling pump in a friction-only circuit runs about a quarter above the flow the plant needs. The need is constant for the rest of the life of the site, with no seasonal variation. A speed drive costs about ten times as much as trimming the impeller. What is the best choice?',
      options: [
        'Close the discharge valve until the flow is right: it costs nothing and the power falls in step with the flow',
        'Fit a speed drive at the right speed: the same flow at about the same power, and it can follow any later change in demand',
        'Trim the impeller to fit the need: the power falls about as much as with a drive, at a fraction of the cost, and the demand does not vary',
        'Trim the impeller to half its diameter, since a smaller wheel saves more power'
      ],
      answer: 'Trim the impeller to fit the need: the power falls about as much as with a drive, at a fraction of the cost, and the demand does not vary',
      close: 'Fit a speed drive at the right speed: the same flow at about the same power, and it can follow any later change in demand',
      why: 'In a friction-only circuit, trimming the impeller or slowing the pump by the same amount gives about the same power. The drive adds about 3% losses and costs about ten times as much; as the demand never changes, there is no part-load variation to pay for. If the demand varied through the year, the drive would win. Throttling burns the surplus in the valve, and trimming far below about 70% of the diameter costs efficiency and cannot give the flow either.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'The options, roughly in order: switch off what isn’t needed (pumps for nothing, open bypass lines); remove system losses (open valves, clean strainers); right-size, by impeller trimming or a smaller pump; speed control; restore efficiency by refurbishing.'
      },
      kind: 'order',
      q: 'An energy audit of a cooling water pump house lists five possible measures. Put them in the order in which they should normally be considered, from first to last.',
      items: [
        'Close the bypass line that is open and sends water round for nothing',
        'Clean the clogged strainer and open the half-closed valves in the circuit',
        'Trim the impellers of the pumps that are far too big for the duty',
        'Fit a speed drive on the pump that follows a varying demand',
        'Refurbish the worn wear rings of the pump that stays in service'
      ],
      why: 'Roughly, you work from the cheapest and the most certain to the dearest: first switch off what is not needed, such as a bypass that sends water round for nothing; then remove system losses, because a clogged strainer or a half-closed valve burns energy for free; then right-size the pumps that are too big; then add speed control where the demand varies; and last restore the efficiency of the pump that stays in service. Putting a drive on a pump in a system with a clogged strainer or a bypass open would save less than it promises.'
    },
    // ---- heat: Heat transfer and heat exchangers ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Insulation works because it traps still air in fibres or foam.'
      },
      q: 'To save space around a steam line, a maintenance crew presses the mineral wool flat under a thin cover. A few weeks later the cover feels much hotter than before. Which explanation is right?',
      options: [
        'Wool insulates by trapping still air; pressed flat it holds little air, so it conducts more heat and the surface gets hotter',
        'Pressing the wool packs more material into the layer, so it should insulate better and the hotter cover must have another cause',
        'A thinner layer has a cooler surface, so the cover is hotter because the steam must have got hotter',
        'Mineral wool insulates better when it is damp, so pressing it dry made it worse'
      ],
      answer: 'Wool insulates by trapping still air; pressed flat it holds little air, so it conducts more heat and the surface gets hotter',
      why: 'Insulation works because it traps still air in the fibres. Pressing the wool flat removes most of that air, so the layer conducts heat much better, the surface runs hotter and more heat is lost. Wet wool is worse, not better. Insulation must keep its thickness and its dry, open structure; if space is short, choose a thinner material with a lower conductivity instead of squeezing wool.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.'
      },
      q: 'A chilled water line at 6 °C runs through a warm, humid production hall. A contractor wants to insulate it with open mineral wool and a plain aluminium cover with unsealed joints, as on the 150 °C steam line next to it. Why will that fail on the chilled line?',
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
        quote: 'Insulation also protects people from burns.'
      },
      kind: 'all',
      q: 'A 120 °C hot water line runs through a production hall at head height. Which are real benefits of insulating it? Tick all that apply.',
      options: [
        'Less heat is lost, so less fuel is burned to keep the water hot',
        'The outside of the line stays cool enough to protect people from burns',
        'The water arrives at the users closer to its set temperature',
        'The pipe wall gets stronger, so it can carry a higher pressure',
        'Corrosion under the insulation stops, because the pipe is covered'
      ],
      answers: [
        'Less heat is lost, so less fuel is burned to keep the water hot',
        'The outside of the line stays cool enough to protect people from burns',
        'The water arrives at the users closer to its set temperature'
      ],
      why: 'Insulation holds back heat, so less fuel is needed, the water arrives hotter at the users and the outside of the pipe stays at a safe temperature; that is why insulation is also part of safety. It does nothing for the strength of the pipe wall, and it does not stop corrosion: water trapped under cladding even causes corrosion under insulation, so the cladding must be kept tight.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change).'
      },
      q: 'A utilities engineer checks the steam use of a heater that warms thermal oil. The energy report converts the oil flow in m³ per hour to kilograms as if it were water (1 m³ is 1,000 kg), then multiplies by the specific heat of the oil and the temperature rise. The heater seems to use less steam than the report says. What is the likely cause?',
      options: [
        'The steam gives more heat than the report assumes, since condensing steam releases extra heat once the oil is hot',
        'The heater is oversized, so part of the steam leaves through the condensate line without giving heat',
        'The oil is lighter than water, so the real mass flow and the real heat duty are lower than the report assumes',
        'The temperature rise of the oil does not matter, since the heat duty depends on the inlet temperature of the oil'
      ],
      answer: 'The oil is lighter than water, so the real mass flow and the real heat duty are lower than the report assumes',
      why: 'The heat duty Q = m × cp × ΔT needs the mass flow. Thermal oil of about 850 kg per m³ holds roughly a sixth less mass than the same volume of water, so treating it as water overstates the duty by that much. Water-like liquids hide this step because 1 m³ is about 1,000 kg; with oil the volume flow needs its own density. The other options do not change the balance: the steam gives its latent heat, and the temperature rise is part of the formula.'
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
        quote: 'A plate heat exchanger is a stack of thin corrugated plates with rubber gaskets: compact, efficient, easy to open and clean; common in food and building services, but limited in pressure and sensitive to particles.'
      },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'A dairy needs a heat exchanger for a clean, low-pressure product that can be opened quickly for cleaning and inspection. The usual choice is a ___ heat exchanger.',
      accept: [
        'plate',
        'plates'
      ],
      why: 'A plate exchanger is a stack of thin plates with gaskets: compact, efficient and easy to open and clean, which suits food. It is limited in pressure and sensitive to particles; for high pressure, high temperature or a dirty stream, a shell and tube exchanger is the usual choice.',
      hint: 'The type that is a stack of thin, ribbed sheets with gaskets.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Fouling adds a resistance: 1 / U dirty = 1 / U clean + fouling resistance, in m² °C per W.'
      },
      q: 'A supplier offers a compact plate exchanger for a milk cooler and has sized it with no fouling margin: “the clean U is so high that a thin film of deposit will not matter.” What do you answer?',
      options: [
        'Accept: a high clean U means deposits cannot build up on the plates, so a fouling margin is not needed',
        'Ask for a fouling resistance and extra area: with a high U the same deposit costs a larger share of U',
        'Accept: the same deposit costs the same share of U in any exchanger, so a high U is a safe starting point',
        'Ask for a larger flow margin instead, since fouling lowers the flow through the plates and does not change the U'
      ],
      answer: 'Ask for a fouling resistance and extra area: with a high U the same deposit costs a larger share of U',
      why: 'Fouling adds a fixed resistance: 1 / U dirty = 1 / U clean + fouling resistance. When the clean U is very high, 1 / U clean is small, so the same deposit weighs much more: the dirty U can fall by a quarter or more. Designers therefore add a fouling margin, often 10 to 25% extra area, and ask for the fouling resistance used. Deposits do build up, especially on hot plates in milk, and they lower U, not the flow.'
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
      q: 'A heat recovery exchanger can be bought with three plate packs. A tight approach recovers more heat but needs much more plate area. The supplier gives the simple payback of each step: from the loosest to the middle approach it is 2 years, from the middle to the tightest approach 10 years. The plant accepts steps that pay back within 5 years, as the Dutch energy-saving obligation asks, and the exchanger will run for at least 15 years. Which pack is the best choice?',
      options: [
        'The loosest pack: it has the smallest area, and extra plates are not worth their price',
        'The tightest pack: it recovers the most heat and the exchanger runs for at least 15 years',
        'The middle pack: its extra plates pay back within the limit, while the last step does not',
        'Any pack, since the heat recovered is the same whichever approach is chosen'
      ],
      answer: 'The middle pack: its extra plates pay back within the limit, while the last step does not',
      close: 'The tightest pack: it recovers the most heat and the exchanger runs for at least 15 years',
      why: 'The middle step pays back in 2 years, within the limit of 5; the last step pays back in 10 years, outside it, even if the exchanger lasts 15 years. A tight approach recovers a lot of heat, but each step costs more area for less extra heat. The loosest pack leaves a step with a 2-year payback unused, and the three packs do not recover the same heat.'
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
      q: 'A dairy wants to set the cleaning interval of its plate heater on cost instead of on habit. Put the steps in the order in which they are taken.',
      items: [
        'Trend U from the plant’s own temperatures and flows after each clean',
        'Turn the fall in U into extra energy cost per hour since the clean',
        'Add the cost of one clean to that loss, for each cleaning interval that is considered',
        'Pick the interval at which the average cost per production hour is lowest'
      ],
      why: 'First you need the fouling curve: U measured after each clean. Then you can value the energy that the fouling wastes per hour, add what a clean costs for each interval you consider, and pick the interval where the total per production hour is lowest. Plants that clean every Friday rarely know where that point is. Check the trend again after a few cleans, since the real deposit rate differs per product and season.'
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
        quote: 'Experts tell them apart by the look: live steam from a failed trap is clear for a few centimetres from the outlet; flash steam is white from the start, lazy and wet.'
      },
      kind: 'match',
      q: 'During a plant walk an energy coach notes three things about the steam system. Match each observation to what it most likely is.',
      pairs: [
        [
          'A white, lazy plume from the vent of the condensate tank whenever the heater runs',
          'Flash steam: hot condensate boils off a little as its pressure drops'
        ],
        [
          'A clear, fast jet right at the outlet of a trap, turning white a few centimetres further on',
          'Live steam passing a trap that has failed open'
        ],
        [
          'A heater that heats badly, with bangs in the line and a trap that is cold',
          'A trap stuck closed: the heater floods and slugs of water cause water hammer'
        ]
      ],
      why: 'Not every plume is a leak. Hot condensate that drops to a lower pressure boils off a little as flash steam: white from the start, lazy and wet, and always present at a vent. Live steam from a trap that failed open is clear for a few centimetres from the outlet, because the steam is invisible until it cools. A trap stuck closed does the opposite: condensate stays in the heater, heating drops and slugs of water cause bangs, with a cold trap.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Condensing 1 kg at about 7 bar(g) releases around 2,050 kJ, at a fixed temperature of about 170 °C.'
      },
      q: 'A food plant heats a product to 95 °C with steam at 3 bar(g), which condenses at about 143 °C. A project proposes to use 90 °C water from a heat recovery loop instead, because that heat is free. What is the problem?',
      options: [
        'Hot water carries more heat per kilogram than condensing steam, so the heater would have to be made smaller and cheaper',
        'Hot water loops need a steam trap at the heater, so the project saves no equipment and no maintenance',
        'Water loops are harder to control than steam, so the product would be heated unevenly and the batch would spoil',
        'The water is colder than the target, so it cannot reach 95 °C; it can preheat, and steam must give the last degrees'
      ],
      answer: 'The water is colder than the target, so it cannot reach 95 °C; it can preheat, and steam must give the last degrees',
      why: 'Heat only flows from hot to cold, so a product cannot be heated to the temperature of the medium or above, and in practice it needs a margin below it. Water at 90 °C can preheat the product, a good use of recovered heat, but the last degrees need a hotter source such as steam. Steam also carries far more heat per kilogram, because most of it is latent heat released at a fixed temperature, while water only gives what it cools by.'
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
        'An open cooling tower that cools to a few degrees above the wet bulb',
        'A dry cooler with finned coils and a very large surface',
        'A water-cooled chiller set to 28 °C',
        'A dry cooler with finned coils and a bigger fan',
        'A dry cooler in series with a plate exchanger'
      ],
      answers: [
        'An open cooling tower that cools to a few degrees above the wet bulb',
        'A water-cooled chiller set to 28 °C'
      ],
      why: 'A dry cooler cannot go below the air temperature of 35 °C, however large it is, with whatever fan or exchanger. An open tower cools towards the wet bulb of 22 °C, a few degrees above it, so 28 °C is within reach. A chiller can make any temperature at the price of electricity, so it delivers 28 °C too, but where a tower reaches the temperature, the chiller is the wasteful choice.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines.'
      },
      q: 'A new water-cooled chiller delivers the cold the process needs. Its cooling tower was sized for the same number of kilowatts as the cold load, and on the first hot summer days the tower cannot hold the cooling water temperature. Which explanation is right?',
      options: [
        'The tower must reject the cold plus the electricity the chiller used, which ends up as heat, so it was too small',
        'The tower has to reject just the electricity of the chiller, since the cold goes to the process, so it was sized on the wrong figure',
        'A high COP means the chiller adds no heat of its own, so a tower sized on the cold load should have been enough for the chiller',
        'Towers lose capacity when the process runs on chilled water, since the wet bulb of the air rises with the chiller load'
      ],
      answer: 'The tower must reject the cold plus the electricity the chiller used, which ends up as heat, so it was too small',
      why: 'A chiller moves the process heat to its condenser and adds the work of its compressor on top: heat rejected = cold + electricity. At a COP of 4 that is a quarter more than the cold load. A tower sized on the cold alone is therefore too small, and the first hot days show it. Size the tower for the heat rejected at the design wet bulb. A high COP lowers the electricity but never takes it to zero.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A dry cooler blows air over finned coils and can never get below the air temperature.'
      },
      q: 'A process needs 8 °C chilled water all year, made by a chiller. A supplier proposes a dry cooler with a plate exchanger for free cooling in winter. What do you ask the utilities engineer first?',
      options: [
        'How many hours a year the outside air is a few degrees colder than 8 °C, since the dry cooler can carry the load then',
        'What the wet-bulb temperature is in winter, since a dry cooler cools towards the wet bulb of the air',
        'How large the dry cooler is, since a large enough surface lets it cool below the air temperature',
        'Whether the chiller can be removed, since free cooling covers the load in summer too, when the outside air is at its warmest'
      ],
      answer: 'How many hours a year the outside air is a few degrees colder than 8 °C, since the dry cooler can carry the load then',
      why: 'A dry cooler can never get below the air temperature, so it can replace the chiller only when the air is colder than the water the process needs, with a few degrees for the approach. For 8 °C water that is a modest share of the Dutch year; the chiller takes over the rest. The saving follows from those hours and the chiller electricity you avoid in them. The wet bulb belongs to a tower, and no surface makes a dry cooler colder than the air.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Dutch plants now also weigh e-boilers and heat pumps against gas; the gas and power prices decide.'
      },
      kind: 'best',
      q: 'A supplier proposes an electric boiler to replace a gas-fired steam boiler: “99% efficient against 88%, so it must be cheaper to run.” What is the best response?',
      options: [
        'Reject it: electricity cannot reach the temperature that is needed to make steam in a boiler',
        'Compare the cost per unit of heat in the steam: electricity usually costs more per unit of energy than gas',
        'Efficiency decides: a boiler that wastes 1% makes steam cheaper than one that wastes 12%, whatever the price of the energy',
        'Accept it if the e-boiler lasts longer, since gas and electricity cost about the same per kWh of energy'
      ],
      answer: 'Compare the cost per unit of heat in the steam: electricity usually costs more per unit of energy than gas',
      close: 'Efficiency decides: a boiler that wastes 1% makes steam cheaper than one that wastes 12%, whatever the price of the energy',
      why: 'The cost per MJ in the steam is the price per MJ of the energy divided by the efficiency. A better efficiency of 99% against 88% is worth about 12%, far less than the usual price gap between electricity and gas per unit of energy. The e-boiler pays when power is cheap, for instance in surplus hours, or when gas and CO₂ become dearer; network charges and taxes matter too. In the Netherlands the gas and power prices decide. Electric boilers can make steam, so that objection fails.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'A boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load.'
      },
      q: 'In summer a plant needs only a small part of the capacity of its two equal steam boilers. Operators prefer to run both at low load, “so that neither works hard”. A manager asks whether that is a good habit. What is the right assessment?',
      options: [
        'Yes: a boiler wears less at low load, and the fuel use follows the steam made, so the fuel use is the same whichever way the load is shared',
        'Yes: a boiler is most efficient at its lowest load, so two boilers at low load burn less fuel than one',
        'It depends on the size of the boilers, since the efficiency of a boiler does not change with its load',
        'No for fuel use: casing losses and purges weigh more at low load, so one boiler at a higher load burns less than two at low load'
      ],
      answer: 'No for fuel use: casing losses and purges weigh more at low load, so one boiler at a higher load burns less than two at low load',
      why: 'A boiler is least efficient at low load: casing losses stay the same at any load, and a boiler that cycles purges the hot furnace with cold air at each restart. Two boilers at low load therefore burn more fuel per tonne of steam than one at a higher load. Keep the second boiler as standby (switched off if the start-up time allows), and rotate the duty over the year so that both are kept in service.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Avoid double counting between projects that claim the same kWh.'
      },
      kind: 'best',
      q: 'A compressor house uses 1,000,000 kWh a year. Project A repairs leaks and is written up as saving 20%. Project B fits a speed-controlled compressor and is written up as saving 15%, also on today’s use. The energy manager adds them and reports a saving of 35%. What is the best view?',
      options: [
        'Too high: project B saves 15% of what is left after project A, so the real total is below the two claims added',
        'Right: both claims are a percentage of the same yearly use, so they can simply be added up to a total saving of 35%',
        'Too low: the two projects strengthen one another, so the combined saving is more than the 35% that was reported',
        'Right, once both projects have run for a full year, since then the claims have been confirmed by the bills'
      ],
      answer: 'Too high: project B saves 15% of what is left after project A, so the real total is below the two claims added',
      close: 'Right: both claims are a percentage of the same yearly use, so they can simply be added up to a total saving of 35%',
      why: 'Once project A has cut the use, project B can only save its 15% of what is left, not of the original use. In kWh: A saves 200,000 and leaves 800,000; B then saves 120,000 instead of the 150,000 it claims. The real total is 320,000 kWh, not 350,000, and the 30,000 kWh difference is counted twice. Write the second project against the situation after the first, or the report promises more than the bills will show. Waiting a year does not change this: the bills will show the lower total, and the projects do not strengthen one another here.'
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
      q: 'A dairy plans a new boiler for today’s peak steam demand. A trap survey finds failed traps that lose a large part of that peak, and bare valves and pipes lose more on top. Both repairs pay back within a year. The supplier offers a large boiler, sized for today’s peak plus a margin, or a smaller one that stays below today’s peak. What is the best plan?',
      options: [
        'Order the large boiler now and repair the traps later: the savings then show up as lower fuel use',
        'Repair the traps now but keep the order for the large boiler, so that a later rise in production is covered',
        'Repair traps and insulation first, measure the new peak and size the boiler on that plus a margin',
        'Order the smaller boiler now and repair the traps later: it then fits what the plant needs'
      ],
      answer: 'Repair traps and insulation first, measure the new peak and size the boiler on that plus a margin',
      close: 'Repair the traps now but keep the order for the large boiler, so that a later rise in production is covered',
      why: 'Today’s peak includes the steam lost through failed traps and bare pipes. After the repairs the real demand is clearly lower, and the boiler can be sized on that with a margin. A boiler sized on today’s peak buys capacity for losses and then runs at low load, where its efficiency drops. The smaller boiler ordered before the repairs would fall short of today’s peak until they are done. Fix the demand first, measure again, then size the supply.'
    },
  ],
};
