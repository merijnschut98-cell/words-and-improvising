// eng.transformers (EN): Transformers and cables, as 4 topics × 4 levels: the transformer (principle, secondary substation, losses, voltage), loading and condition (ageing, loading, DGA, health index), cables (types, faults, diagnostics, rating), connections and supply (connection process, standardisation, procurement, the replacement wave).
export default {
  lessons: [
    // Topic: The transformer
    {
      id: 'eng.transformers.principle',
      gist: 'A transformer converts voltage through its winding ratio; power stays almost the same, so a lower voltage carries proportionally more current.',
      figure: 'eng.transformers.load',
      film: 'eng.transformers.principle',
      title: 'How a transformer works',
      pre: [
        {
          q: 'A distribution transformer of 630 kVA steps 10 kV down to 400 V (three-phase). Roughly what current flows on the 400 V side at full load?',
          options: ['About 63 A', 'About 36 A', 'About 1,575 A', 'About 900 A'],
          answer: 'About 900 A',
          why: 'In three phase you divide the power by 1.73 × the voltage: at 400 V, 630 kVA gives about 900 A. On the 10 kV side, 25 times the voltage, it is 25 times less: about 36 A.',
        },
      ],
      parts: [
        {
          id: 'ratio',
          title: 'Windings and the turns ratio',
          film: true,
          teach: [
            'A transformer changes one AC voltage into another. It has two coils of wire, the windings, of copper or aluminium, around an iron core. Alternating current in the first winding makes a changing magnetic field in the core, which induces a voltage in the second winding.\n\nThe turns ratio, the number of turns on one winding divided by the number on the other, sets the voltage ratio. Power stays almost the same, so on a 10 kV/400 V transformer voltage goes down 25 times and current up 25 times.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rating',
          title: 'Why kVA, and what current',
          teach: [
            'Transformers are rated in kVA, kilovolt-ampere: voltage times current. A secondary substation, the small station that steps the 10 kV medium-voltage (MV) grid down to 400 V low voltage (LV) for a few streets, has 250, 400 or 630 kVA. A substation transformer from 150 kV to 10 or 20 kV is several tens of MVA.\n\nPower stays the same, so low voltage means large current: 400 kVA is about 577 A at 400 V but only 23 A at 10 kV. Hence thick LV cables.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'losses',
          title: 'Losses that never stop',
          teach: [
            'Losses are small but never stop. No-load losses are lost in the iron core as soon as the transformer is energised, day and night, even when nobody uses power. Load losses are lost in the windings and grow with the load squared: at half load, a quarter.\n\nA new 630 kVA unit may lose at most 0.54 kW at no load and 4.6 kW at full load, about 99% efficient. Across thousands of stations that adds up, so EU ecodesign rules cap these losses (see the losses lesson).',
          ],
          ask: ['r3'],
        },
        {
          id: 'nameplate',
          title: 'Oil, cooling and the nameplate',
          teach: [
            'Most distribution transformers hold mineral oil, which insulates and carries heat away. Cooling class ONAN means oil natural, air natural: warm oil rises, cools in the fins and sinks again, without pumps or fans.\n\nOn site you hear a steady 100 Hz hum, twice the grid frequency. Nameplate code Dyn5 means: 10 kV coils in delta (each between two phases), 400 V coils in star (each from a phase to a shared neutral, so 230 V). So the turns ratio per coil is 10,000 / 230 ≈ 43, not 25.',
          ],
          ask: ['r2'],
        },
        {
          id: 'taps',
          title: 'The tap changer',
          teach: [
            'A tap changer switches between taps, extra connection points on the winding, to change the ratio in steps of usually 2.5%, often over five positions. On a secondary substation transformer it may only be moved with the transformer switched off. Substation transformers have an on-load tap changer that regulates the MV voltage automatically, under load.\n\nTypical failures: a tap left in the wrong position for years, overheating from overload, moisture in the oil. A sharp question: “What tap position is it on, and when was that last checked?”',
          ],
          example: {
            kind: 'worked',
            text: 'A 400 kVA secondary substation in a street full of solar panels. On sunny days, the voltage at the end of the LV cables reaches 252 V, close to the 253 V limit (230 V + 10%), and inverters, the boxes that turn solar DC into AC, start dropping out. The tap changer is in the middle position.\n\nThe engineer moves it one step, 2.5%: the LV voltage drops by about 6 V (2.5% of 230 V), to around 246 V at the end of the cables. To do this, the transformer must be switched off for a few minutes, so all customers on the station get a planned short outage and a letter in advance.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Put that transformer one tap lower. With all those panels it’s running high in the summer.”',
      recall: [
        {
          q: 'A transformer steps 10 kV down to 400 V and runs at full load. How do the currents on its two sides compare?',
          options: ['The 400 V side carries about 25 times the current of the 10 kV side', 'Both sides carry the same current, the voltage differs', 'The 10 kV side carries about 25 times the current of the 400 V side', 'The 400 V side carries about 625 times the current, because the ratio is squared'],
          answer: 'The 400 V side carries about 25 times the current of the 10 kV side',
          hint: 'Power stays almost the same, so a lower voltage means a proportionally higher current.',
          why: 'Power stays almost the same, so a voltage 25 times lower means a current about 25 times higher: roughly 577 A at 400 V for a 400 kVA unit, against about 23 A at 10 kV.',
        },
        {
          q: 'A transformer steps 20 kV down to 400 V. Assume both windings are connected the same way, so the turns ratio equals the voltage ratio. How many times more turns does the 20 kV winding have than the 400 V winding?',
          number: 50,
          tolerance: 0.5,
          unit: '',
          hint: 'Divide the high voltage by the low voltage, with both in volts.',
          why: '20,000 / 400 = 50: the MV winding has 50 times as many turns.',
        },
        {
          q: 'What does ONAN mean?',
          options: ['Oil pumped round, air blown over the fins by fans', 'Oil natural, air natural: no pumps or fans', 'No oil: a dry-type unit cooled by air', 'The code for a tap changer that works under load'],
          answer: 'Oil natural, air natural: no pumps or fans',
          why: 'Warm oil rises and cools in the fins by itself; no pumps, no fans.',
        },
        {
          q: 'A transformer runs at half its rated load. How do its load losses compare with full load?',
          options: ['Unchanged, like the no-load losses', 'Half, in step with the load', 'A quarter of the full-load value', 'Twice as high, from extra heat'],
          answer: 'A quarter of the full-load value',
          why: 'Load losses scale with load squared: 0.5² = 0.25. The no-load losses stay the same.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Dyn5', 'MV side in delta, LV side in star with a neutral'],
            ['No-load losses', 'Lost in the core as long as the transformer is energised'],
            ['Load losses', 'Lost in the windings, growing with the load squared'],
            ['Tap changer', 'Steps the turns ratio, usually 2.5% at a time'],
          ],
          why: 'Dyn5 says how the coils are connected. The no-load losses run all year, the load losses follow the load squared, and the tap changer corrects the voltage in small steps.',
        },
        {
          q: 'Which statements about a 10 kV/400 V distribution transformer are true? Tick all that apply.',
          kind: 'all',
          options: ['The current on the 400 V side is much larger than on the 10 kV side', 'The power it delivers is almost the same as the power it takes in', 'It hums at 100 Hz, twice the grid frequency', 'Its core stops losing energy when nobody uses power', 'Its core is made of copper, not iron'],
          answers: ['The current on the 400 V side is much larger than on the 10 kV side', 'The power it delivers is almost the same as the power it takes in', 'It hums at 100 Hz, twice the grid frequency'],
          why: 'Power stays almost the same, so the lower voltage carries the larger current, and the hum sits at twice the grid frequency. The core keeps losing energy as long as the transformer is energised, and its rating is in kVA, voltage times current.',
        },
      ],
      practice: [
        {
          q: 'Customers at the end of a long LV cable report low voltage on winter evenings. The station’s off-load tap is in the middle position. What is the best first step?',
          kind: 'best',
          options: ['Measure the winter voltage at the far end, then plan one tap step up with notice to the customers on the station', 'Move the tap one step now: it is a two-minute job and customers will not notice', 'Replace the transformer by the next larger size, so the voltage rises', 'Ask the customers to use less power on winter evenings'],
          answer: 'Measure the winter voltage at the far end, then plan one tap step up with notice to the customers on the station',
          close: 'Move the tap one step now: it is a two-minute job and customers will not notice',
          why: 'An off-load tap can only be moved with the transformer switched off, so every customer on the station gets a short planned outage. Measure first, so the step up does not cause a summer problem, and plan the work with notice.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A team leader complains that changing the tap position of secondary substation transformers “takes a whole planning process” for what is a two-minute job.',
        ask: 'What do you ask to understand why?',
        model: 'Does the transformer have to be switched off to change the tap? If so, every customer on the station gets a short outage, which needs announcing and maybe switching part of the load over to another station. Then the real question is how we bundle these jobs, for example with other planned work on the same station, rather than whether the planning is too slow.',
        rubric: [
          'Asks whether the tap change requires switching off',
          'Connects it to customer outages and announcements',
          'Proposes bundling with other planned work',
        ],
      },
      sayIt: 'Explain to a new project member in 60 seconds what a transformer does and why its rating is in kVA.',
      terms: [
        { term: 'Turns ratio', def: 'Number of turns on one winding divided by the number on the other; it sets the voltage ratio.' },
        { term: 'No-load losses', def: 'Iron losses that occur whenever the transformer is energised, even without load.' },
        { term: 'Load losses', def: 'Copper losses that grow with the load squared.' },
        { term: 'ONAN', def: 'Oil natural, air natural: passive cooling of an oil-filled transformer.' },
        { term: 'Tap changer', def: 'Switch that adjusts the turns ratio in small steps (usually 2.5%) to correct the voltage; on distribution transformers only when switched off.' },
        { term: 'On-load tap changer', def: 'Tap changer on a substation transformer that regulates the voltage automatically while under load.' },
      ],
    },
    {
      id: 'eng.transformers.station',
      gist: 'A secondary substation has MV switchgear, a transformer and an LV rack; size it on the diversified evening peak, not the sum of main fuses.',
      title: 'Inside a secondary substation',
      pre: [
        {
          q: 'A new neighbourhood of 180 homes needs about 3 kVA per home at the evening peak, after allowing for the fact that homes do not all peak at once. Which standard transformer fits best?',
          options: ['250 kVA', '400 kVA', '1,000 kVA', '630 kVA'],
          answer: '630 kVA',
          why: '180 × 3 = 540 kVA. A 400 kVA unit would run at 135%; 630 kVA runs at about 86% and leaves some room. 1,000 kVA is more than needed.',
        },
      ],
      parts: [
        {
          id: 'kiosk',
          title: 'What is inside the kiosk',
          teach: [
            'A secondary substation is the small building or kiosk where the 10 kV MV ring is stepped down to 400 V for a few streets. Inside are three parts: the MV switchgear, usually a ring main unit with two ring panels and a transformer panel (see Switchgear and protection); the transformer; and the LV rack, the frame with a fuse for each outgoing street cable.\n\nDutch operators have tens of thousands of them, mostly 400 or 630 kVA, and more and more 1,000 kVA.',
            'On site you see a grey kiosk with louvres that let air through to cool it, and often a box that measures the load: station monitoring.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sizing',
          title: 'Sizing on the evening peak',
          teach: [
            'Sizing starts from the evening peak, not from the sum of all main fuses: homes do not peak together (simultaneity, see The electricity grid). Planners use a peak per home after that correction, say 1.5 to 2 kVA for a home with a gas boiler, more with a heat pump or electric car.\n\n150 homes at 2 kVA need 300 kVA: 400 kVA fits. With heat pumps the same street at 3.5 kVA needs 525 kVA. That is why standard stations get 630 kVA where 400 would do.',
          ],
          example: {
            kind: 'worked',
            text: 'A new street of 220 homes with heat pumps and charging points is planned. The planner uses about 2.5 kVA per home after simultaneity: 220 × 2.5 = 550 kVA. A 400 kVA unit would run at about 138% on cold evenings; a 630 kVA unit at about 87%, so the standard 630 kVA station is chosen.\n\nRated LV current is about 909 A, spread over six street cables. With uk = 4%, the fault current at the LV rack is about 23 kA, so the rack and fuses are checked for that.',
          },
          ask: ['r3', 'r0', 'c0'],
        },
        {
          id: 'impedance',
          title: 'Short-circuit impedance',
          teach: [
            'The nameplate shows the short-circuit impedance, uk: the voltage, as a share of rated voltage, that drives full-load current through the transformer with its LV side shorted. Typical values are 4% up to 630 kVA and 6% above. It limits the LV fault current to roughly rated current divided by uk: at 4%, about 25 times rated current.\n\nA 630 kVA unit at 4% gives some 23 kA at its terminals, before any cable resistance. The LV rack and fuses must be able to interrupt that.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vector',
          title: 'Vector group and parallel running',
          teach: [
            'The vector group, such as Dyn5, says how the windings are connected: D for the MV side in delta, y for the LV side in star, n for the neutral brought out, 5 for a phase shift of 5 × 30° = 150°. The neutral gives every home 230 V between a phase and neutral. Two transformers can only run in parallel if their vector groups and ratios match.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trouble',
          title: 'Typical trouble and sharp questions',
          teach: [
            'Typical failures: a kiosk too hot in summer because the louvres are blocked, an LV fuse that blows on a cold evening because the station is too small, water in the cable basement. Experts argue whether to go to bigger units everywhere, or to more, smaller stations closer to the homes: shorter LV cables mean less voltage drop.\n\nA sharp question: “What was this station’s peak last winter, as a share of its rating?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Put a 630 in, Dyn5, four percent. The LV rack takes six cables.”',
      recall: [
        {
          q: 'A station gets a 1,000 kVA transformer instead of a 400 kVA one, both at 400 V. What changes for the LV rack?',
          options: ['Its rated LV current is about two and a half times higher, so cables and fuses must carry more', 'Nothing, because the rack is chosen on the MV side', 'The LV voltage is two and a half times higher', 'The rack carries less current, since the power is shared by more street cables'],
          answer: 'Its rated LV current is about two and a half times higher, so cables and fuses must carry more',
          hint: 'Same voltage, more power: the current rises in step with the power.',
          why: 'At the same voltage the current follows the power: 1,000 kVA gives about 1,440 A on the LV side, more than twice that of a 400 kVA unit (about 577 A).',
        },
        {
          q: 'The 400 kVA transformer of a station is replaced by a 630 kVA unit, both at 4% short-circuit impedance. What happens to the fault current at its LV terminals?',
          options: ['It stays the same, because uk has not changed', 'It falls, since a larger unit has more impedance', 'It rises on the MV side; the LV rack is unaffected', 'It rises, roughly in proportion to the rating'],
          answer: 'It rises, roughly in proportion to the rating',
          why: 'The fault current is about the rated current divided by uk. At the same 4%, the 630 kVA unit has the higher rated current: about 23 kA at its terminals, and the LV rack must interrupt it.',
        },
        {
          q: 'What does the “n” in vector group Dyn5 tell you?',
          options: ['The MV winding is earthed through a resistor', 'The LV star point is brought out as neutral', 'The unit has no tap changer on its windings', 'The transformer is filled with natural ester'],
          answer: 'The LV star point is brought out as neutral',
          why: 'D: MV in delta; y: LV in star; n: the star point is brought out as a neutral, so homes get 230 V; 5: phase shift of 150°.',
        },
        {
          q: 'Why do planners size a station on a peak per home after simultaneity, rather than on the sum of all main fuses?',
          options: ['Because a home does not use more than 1 kVA', 'Because the main fuses are oversized by law', 'Because the transformer can run at 200% for days', 'Because homes do not all peak at the same moment'],
          answer: 'Because homes do not all peak at the same moment',
          why: 'The station sees the combined peak, which is far below the sum of what each home could draw.',
        },
        {
          q: 'Match each part of a secondary substation to its job.',
          kind: 'match',
          pairs: [
            ['Ring main unit', 'Switches the MV ring and feeds the transformer'],
            ['Transformer', 'Steps 10 kV down to 400 V'],
            ['LV rack', 'Holds a fuse for each outgoing street cable'],
            ['Louvres', 'Let air through to cool the kiosk'],
          ],
          why: 'A secondary substation is three parts in a kiosk: MV switchgear, transformer and LV rack. The louvres keep the kiosk from overheating, which is why blocked ones are a typical failure.',
        },
        {
          q: 'Which of these point to a station in trouble? Tick all that apply.',
          kind: 'all',
          options: ['Louvres that are blocked, so the kiosk overheats in summer', 'LV fuses that blow on cold evenings because the station is too small', 'A steady 100 Hz hum from the transformer', 'A grey kiosk with louvres on the street corner'],
          answers: ['Louvres that are blocked, so the kiosk overheats in summer', 'LV fuses that blow on cold evenings because the station is too small'],
          why: 'Blocked louvres and a station that is too small are typical failures. The 100 Hz hum and the grey kiosk with louvres are just what a working station looks and sounds like.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of sizing a new station in order.',
          kind: 'order',
          items: [
            'Estimate the peak per home after simultaneity',
            'Multiply by the number of homes',
            'Compare the result with the standard sizes of 400 and 630 kVA',
            'Pick the size that leaves room, then check the fault current at the LV rack',
          ],
          why: 'You size on the combined evening peak, not on the sum of the main fuses. Then you pick a standard unit with some spare room and check that the LV rack can handle the fault current of that size.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A municipality asks why a new neighbourhood of 220 homes gets a 630 kVA station “when your own rule of thumb says 400 kVA is enough for 200 homes”.',
        ask: 'How do you explain it, and what do you check?',
        model: 'The old rule was for homes with gas heating. With heat pumps and charging points the peak per home roughly doubles, so 220 homes come to about 550 kVA. A 400 kVA unit would run well above its rating on cold evenings and age fast. I’d check which peak per home the planner used, whether it comes from measured stations with heat pumps, and whether the standard 630 kVA station fits the plot.',
        rubric: [
          'Links the size to the peak per home after simultaneity',
          'Explains that heat pumps and cars raise that peak',
          'Checks the assumption against measured data',
        ],
      },
      sayIt: 'Explain to a municipal project leader in 60 seconds what is inside a secondary substation and how its size is chosen.',
      terms: [
        { term: 'Secondary substation', def: 'Small station, often a kiosk, that steps the MV ring down to 400 V for a few streets: switchgear, transformer and LV rack.' },
        { term: 'Short-circuit impedance', def: 'uk: the voltage, as a % of rated, that drives full-load current through a shorted transformer; typically 4 to 6%; it limits the LV fault current.' },
        { term: 'Vector group', def: 'Code such as Dyn5 for how the windings are connected and the phase shift between MV and LV.' },
        { term: 'LV rack', def: 'Frame in the station with a fuse for each outgoing LV street cable.' },
      ],
    },
    {
      id: 'eng.transformers.losses',
      gist: 'No-load losses run 8,760 hours a year, so total cost including loss capitalisation can justify a pricier, more efficient core.',
      title: 'Losses, Ecodesign and what a loss is worth',
      pre: [
        {
          q: 'A 630 kVA transformer runs at about 25% of its rating most of the year. Which losses dominate its yearly energy loss?',
          options: ['The losses in the tap changer', 'The load losses in the winding', 'The losses in the cooling fans', 'The no-load losses in the core'],
          answer: 'The no-load losses in the core',
          why: 'At 25% load the load losses are 0.25² = 6% of their full-load value: about 0.3 kW for a Tier 2 unit, against 0.54 kW of no-load losses all year.',
        },
      ],
      parts: [
        {
          id: 'balance',
          title: 'No-load against load losses',
          teach: [
            'How a transformer works showed two kinds of loss. No-load losses run 8,760 hours a year whatever the load. Load losses grow with the load squared. Many secondary substation transformers average only 20 to 35% of their rating, so over a year their no-load losses often equal or exceed their load losses.\n\nEfficiency peaks where the two are equal. For a Tier 2 630 kVA unit that is at roughly a third of its rating.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ecodesign',
          title: 'The Ecodesign limits',
          teach: [
            'Because Europe has millions of these units, the EU caps their losses. The Ecodesign Regulation for transformers, (EU) 548/2014, amended by 2019/1783, set limits in two steps: Tier 1 from July 2015 and Tier 2 from July 2021.\n\nFor a 630 kVA distribution transformer up to 24 kV, Tier 2 allows at most 540 W no-load and 4,600 W load losses; Tier 1 allowed 600 W and 6,500 W. The amendment added exceptions, for example where a Tier 2 unit would not fit an existing station at reasonable cost.',
          ],
          ask: ['r3'],
        },
        {
          id: 'capital',
          title: 'Putting a price on losses',
          teach: [
            'Buyers go beyond the legal limit by putting a price on each kilowatt of loss: loss capitalisation. Offers are compared on total cost = price + A × P0 + B × Pk, with A and B in euros per kW. A is the value today of a kilowatt lost all year for the whole life. B is smaller, because load losses only run in full at full load: roughly A times the average load squared.\n\nPresent value and discount rate are explained in Cost engineering.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'amorphous',
          title: 'What a saved kilowatt is worth',
          teach: [
            'With A at about €10,000 to €14,000 per kW (energy at €0.06 to €0.08 per kWh over 40 years at 4%), saving 300 W of no-load loss is worth €3,000 to €4,000: often more than the extra price of a better core.\n\nAn amorphous core, made of a thin glassy metal ribbon instead of grain-oriented steel, can cut no-load losses by more than half. It costs more, is heavier and somewhat noisier. Experts disagree on how far below Tier 2 it pays to go.',
          ],
          example: {
            kind: 'faded',
            text: 'Two offers for a 630 kVA unit, both meeting Tier 2, both with 4.6 kW of load losses. Offer X: €14,000, no-load loss 0.54 kW (grain-oriented steel core). Offer Y: €16,500, no-load loss 0.25 kW (amorphous core). The operator uses A = €12,000 per kW and B = €2,000 per kW: then X comes to a total cost of about €29,700 and Y to about €28,700. If the energy price halves, and with it A and B, X comes to about €21,800 and Y to about €22,600.',
            ask: 'Which offer do you pick, and what does that switch tell you about how to back the choice?',
            reveal: 'Today Y wins by about €1,000: the extra €2,500 for the amorphous core is paid back by the lower no-load loss, which counts every hour of the year.\n\nAt half the energy price X wins. So the choice hangs on the energy price over the lifetime: record which price A and B are based on, and test the ranking both ways before you award.',
          },
          ask: ['r0'],
        },
        {
          id: 'tenders',
          title: 'Where tenders go wrong',
          teach: [
            'Typical failures: an award on purchase price alone, an A value nobody has updated since energy was cheap, or B set as high as A, which overvalues load losses. The grid operator buys the energy for its own grid losses, and that cost ends up in the regulated tariffs.\n\nA sharp question: “Which A and B do we use, what energy price and average load are they based on, and when did we last check them?”',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “On price alone the steel core wins. Put the losses in at our A and B and the amorphous one comes out cheaper.”',
      recall: [
        {
          q: 'A Tier 2 400 kVA transformer has no-load losses of 0.387 kW. Which statement about its yearly core loss is right?',
          options: ['It is several thousand kWh, because the core loses energy 8,760 hours a year', 'It is a few hundred kWh, because the core loses mostly at the evening peak', 'It is zero in a station that carries no load', 'It halves in summer, when the load is lower'],
          answer: 'It is several thousand kWh, because the core loses energy 8,760 hours a year',
          hint: 'The core loses energy as long as the transformer is energised.',
          why: 'No-load losses run 8,760 hours a year, whatever the load: 0.387 kW gives about 3,390 kWh a year.',
        },
        {
          q: 'The load current of a transformer doubles. What happens to its losses?',
          options: ['No-load losses stay the same, load losses quadruple', 'No-load losses and load losses both double', 'No-load losses double while load losses stay the same', 'Both stay the same, the winding just gets a bit warmer'],
          answer: 'No-load losses stay the same, load losses quadruple',
          why: 'No-load losses run all year whatever the load; load losses grow with the load squared, so at double the current they are four times as large.',
        },
        {
          q: 'A buyer compares two tenders using loss capitalisation and sees an A value in the formula. What does that A value stand for?',
          options: ['The price of one kW of transformer capacity', 'The lifetime value, today, of one kW of no-load loss', 'The yearly energy bill of one whole secondary substation', 'The penalty a supplier pays per kW above the Ecodesign limit'],
          answer: 'The lifetime value, today, of one kW of no-load loss',
          why: 'A prices a kilowatt lost all year for the whole life, brought back to today; B does the same for load losses, at the average load.',
        },
        {
          q: 'Since July 2021, which limit applies to the losses of a new 630 kVA distribution transformer sold in the EU?',
          options: ['Tier 2 of the Ecodesign Regulation', 'Tier 1 of the Ecodesign Regulation', 'No limit, but a mandatory efficiency label', 'The operator’s own A and B values'],
          answer: 'Tier 2 of the Ecodesign Regulation',
          why: 'Tier 2 of Regulation 548/2014 (amended by 2019/1783) applies from 1 July 2021: for 630 kVA at most 540 W no-load and 4,600 W load losses.',
        },
        {
          q: 'Put the steps of comparing two transformer offers in order.',
          kind: 'order',
          items: [
            'Check that both offers meet the Tier 2 limits',
            'Price the no-load loss with A and the load loss with B',
            'Add both to the purchase price to get the total cost',
            'Test the ranking again at a lower energy price',
          ],
          why: 'Tier 2 is the floor. The comparison is the price plus the capitalised losses, and because A and B depend on the energy price you test the ranking both ways.',
        },
        {
          q: 'Which of these are typical mistakes when offers for transformers are compared? Tick all that apply.',
          kind: 'all',
          options: ['Awarding on the purchase price alone', 'Using an A value nobody has updated since energy was cheap', 'Setting B as high as A, so load losses count too much', 'Pricing the no-load loss over the 8,760 hours of a year', 'Testing the ranking at a second energy price'],
          answers: ['Awarding on the purchase price alone', 'Using an A value nobody has updated since energy was cheap', 'Setting B as high as A, so load losses count too much'],
          why: 'A price-only award, an old A value and a B as high as A are the typical mistakes. Pricing the no-load loss over the whole year is correct, and testing the ranking at a second energy price is good practice.',
        },
      ],
      practice: [
        {
          q: 'A buyer wants to lower the A value because the energy price has dropped for a while this year. What is the best answer?',
          kind: 'best',
          options: ['Drop A and award on purchase price, because the energy price moves anyway', 'Lower A, because the losses cost less now and a lower A cuts the total cost', 'Base A on the expected price over the lifetime and test the choice at a high and a low price', 'Set B equal to A, so the swing in the energy price averages out'],
          answer: 'Base A on the expected price over the lifetime and test the choice at a high and a low price',
          close: 'Lower A, because the losses cost less now and a lower A cuts the total cost',
          why: 'A is today’s value of a kilowatt lost for forty years, so one cheap year says little about it. Whoever moves A with this year’s price buys transformers that lose too much for decades. Test the ranking at a high and a low price.',
        },
      ],
      situation: {
        scene: 'You’re in a tender evaluation at a regional grid operator for several hundred distribution transformers a year. Purchasing wants to award on price, because “all offers meet Tier 2 anyway”.',
        ask: 'What do you say?',
        model: 'Tier 2 is the floor, not the comparison. Over 40 years the losses can cost more than the unit itself, so we should compare price plus the capitalised losses at our A and B values. Which values do we use, and are they based on today’s energy price and the real average loading? Let’s rank the offers both ways and see whether the winner changes.',
        rubric: [
          'Explains that Tier 2 is a minimum, not a tie',
          'Proposes comparing price plus capitalised losses',
          'Checks the A and B assumptions and tests the ranking',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest transformer is often not the cheapest one to own.',
      terms: [
        { term: 'Ecodesign Regulation', def: 'EU Regulation 548/2014, amended by 2019/1783, that caps the no-load and load losses of new transformers.' },
        { term: 'Tier 2', def: 'The stricter Ecodesign loss limits, in force since July 2021; for 630 kVA at most 540 W no-load and 4,600 W load losses.' },
        { term: 'Loss capitalisation', def: 'Comparing offers on price plus A × no-load loss plus B × load loss, with A and B in euros per kW.' },
        { term: 'Amorphous core', def: 'Transformer core of thin glassy metal ribbon with much lower no-load losses than grain-oriented steel.' },
      ],
    },
    {
      id: 'eng.transformers.voltage',
      gist: 'Voltage must stay within 230 V ±10% while it sags in winter and rises in summer; each remedy solves a different part.',
      title: 'Keeping the voltage in the band',
      pre: [
        {
          q: 'On a sunny afternoon, 40 homes with solar panels on one LV cable feed back into the grid. What happens to the voltage at the far end of that cable?',
          options: ['It drops, as on a winter evening', 'It stays at 230 V, held by the transformer', 'It rises, because current flows outwards', 'It swings between phases at 100 Hz'],
          answer: 'It rises, because current flows outwards',
          why: 'Current flowing from the homes back to the station raises the voltage along the cable by current × resistance; the far end gets the highest voltage.',
        },
      ],
      parts: [
        {
          id: 'band',
          title: 'The band and the voltage rise',
          teach: [
            'Customers must get a voltage within the voltage band: 230 V ±10%, so 207 to 253 V (EN 50160; the basics are in The electricity grid). Along an LV cable the voltage changes by current times resistance. On a winter evening, current flows to the homes and the voltage drops towards the end. On a sunny afternoon, inverters push current back and the voltage goes up: voltage rise.\n\nSo distribution transformers are set to send out a bit more than 230 V, often about 240 V at no load.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'taps',
          title: 'Tap steps and regulated units',
          teach: [
            'An off-load tap changer moves that setting in 2.5% steps, about 6 V. When winter drop and summer rise are both large, one fixed setting may no longer fit: lower it for summer and the winter evening falls below 207 V.\n\nA regulated distribution transformer has an on-load tap changer of its own, often with electronic or vacuum switching, and adjusts the LV voltage automatically, several times a day. It costs more and adds parts that can fail. Dutch operators have run pilots and first series.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inverters',
          title: 'What inverters can do',
          teach: [
            'Inverters can help. With Q(U) control, an inverter absorbs reactive power, the part of AC current that swings back and forth without delivering energy, when the voltage gets high. That lowers the voltage through the reactance of the grid.\n\nThe catch: LV cables are mostly resistance, so reactive power helps much less there than on MV lines, and it adds current and losses. Many inverters simply switch off when the voltage stays above 253 V, which the customer sees as lost yield.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'remedies',
          title: 'Competing remedies',
          teach: [
            'The options compete: a heavier or extra LV cable, a new station closer to the homes (shorter cables), a regulated transformer, inverter settings, or batteries. Each fixes a different part. Cable work lowers the resistance; a new station halves the distance; a regulated transformer moves the whole level but cannot fix a big difference between two cables on the same station.\n\nExperts argue whether regulated transformers are a cheap bridge or a costly detour before cable work that comes anyway.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'field',
          title: 'Measure before you change a tap',
          teach: [
            'Typical failures: a complaint about tripping inverters answered with a tap change that later causes low voltage in winter; measurements only at the station, not at the far end; one phase full of panels while the others are not.\n\nA sharp question: “What are the highest and lowest voltages at the far end, measured over a whole year, and on which phase?”',
          ],
          example: {
            kind: 'faded',
            text: 'A 630 kVA station feeds six LV cables. The transformer sends out 240 V with the tap in the middle. On a winter evening the longest cable drops 20 V towards its end; on a sunny June afternoon it rises 14 V. The band is 207 to 253 V; one tap step is about 6 V. The operator expects the winter drop on that cable to grow to 30 V once heat pumps arrive.',
            ask: 'Does one tap step down solve the summer problem now, and does it still work after the heat pumps arrive?',
            reveal: 'Now: in summer the end of the cable reaches 254 V, just above 253 V. One step down gives about 248 V in summer and 214 V in winter: both inside the band, so yes, for now.\n\nWith heat pumps the winter value falls to about 204 V, below 207 V, while stepping back up brings the summer problem back. The fixed tap is stuck between the two limits. Real options: a heavier cable or an extra station for that long cable, or a regulated transformer if the other cables show the same pattern.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “There’s no tap position left that works in both January and June. That cable needs work, or the station needs a regulated transformer.”',
      recall: [
        {
          q: 'Which two things set how much the voltage changes over a stretch of LV cable?',
          options: ['The current and the resistance of the stretch', 'The transformer rating and the number of taps', 'The age of the cable and the type of insulation', 'The number of homes and the type of inverter'],
          answer: 'The current and the resistance of the stretch',
          hint: 'Think of current times resistance.',
          why: 'The voltage change along a conductor is current times resistance: more current, or a longer and thinner cable, gives a bigger drop or rise.',
        },
        {
          q: 'To stop the summer voltage rise, the off-load tap changer of a station is set one step lower. What is the risk?',
          options: ['On sunny afternoons the voltage rises even higher', 'On winter evenings the cable end may fall below 207 V', 'The no-load losses of the transformer go up by one step', 'The phase shift of the vector group changes by 30°'],
          answer: 'On winter evenings the cable end may fall below 207 V',
          why: 'The tap setting stays fixed all year: lower it for the summer and the winter evening, with its large drop along the cable, can fall below 207 V.',
        },
        {
          q: 'Why does reactive power from inverters help less against voltage rise on LV cables than on MV lines?',
          options: ['LV cables carry no reactive current of any kind', 'In LV cables resistance dominates, not reactance', 'Inverters cannot produce reactive power on LV', 'The System Code forbids reactive power at LV level'],
          answer: 'In LV cables resistance dominates, not reactance',
          why: 'Reactive power shifts voltage through reactance; LV cables have little of it compared with their resistance.',
        },
        {
          q: 'Which problem can a regulated distribution transformer NOT fix on its own?',
          options: ['A summer voltage rise on the whole station', 'A winter voltage drop on the whole station', 'One long cable too high while the others are fine', 'A daily swing between summer rise and winter drop'],
          answer: 'One long cable too high while the others are fine',
          why: 'It moves the voltage of the whole station up or down; a difference between cables needs cable work or a new station.',
        },
        {
          q: 'Match each remedy to what it does.',
          kind: 'match',
          pairs: [
            ['Heavier or extra LV cable', 'Lowers the resistance of the route'],
            ['New station closer to the homes', 'Halves the distance, so shorter cables'],
            ['Regulated transformer', 'Moves the voltage of the whole station automatically'],
            ['Q(U) inverter setting', 'Absorbs reactive power when the voltage rises'],
          ],
          why: 'Each remedy fixes a different part: cable work lowers the resistance, a new station shortens the distance, a regulated transformer moves the whole level, and Q(U) control lets the inverters help.',
        },
        {
          q: 'Which statements about voltage along an LV cable are true? Tick all that apply.',
          kind: 'all',
          options: ['The voltage drops towards the end of the cable on a winter evening', 'Feed-in from solar panels raises the voltage along the cable', 'In summer the far end has the lowest voltage of the street', 'The voltage band is 230 V ±20%', 'Transformers send out about 230 V at no load, with no margin'],
          answers: ['The voltage drops towards the end of the cable on a winter evening', 'Feed-in from solar panels raises the voltage along the cable'],
          why: 'On a winter evening current flows to the homes and the voltage drops; on a sunny afternoon feed-in raises it. The band is 230 V ±10%, and transformers send out about 240 V at no load to leave room for the drop.',
        },
        {
          q: 'Inverters trip on one street. Which measurement helps most before anyone changes a tap?',
          options: ['The voltage at the far end of the cables over a whole year, per phase', 'The voltage at the station busbar on one sunny afternoon', 'The nameplate rating of the inverters', 'The yearly energy use of the street'],
          answer: 'The voltage at the far end of the cables over a whole year, per phase',
          why: 'The tap setting holds all year, so you need the highest and lowest voltage at the far end over a whole year, and on which phase, before you move it.',
        },
      ],
      practice: [
        {
          q: 'A colleague proposes putting all inverters on a long LV cable full of solar panels on Q(U) control instead of reinforcing the cable. What is the best reply?',
          kind: 'best',
          options: ['It damps part of the rise, but on LV cables reactive power helps little; check before dropping the reinforcement', 'Do it now and see after one summer whether the voltage stayed in the band', 'Don’t: inverters are not allowed to absorb reactive power at low voltage', 'Set the station’s tap changer two steps lower instead'],
          answer: 'It damps part of the rise, but on LV cables reactive power helps little; check before dropping the reinforcement',
          close: 'Do it now and see after one summer whether the voltage stayed in the band',
          why: 'Q(U) helps a little, but LV cables are mostly resistance, so reactive power lowers the voltage there only a little and adds current and losses. Waiting a summer is possible, but without the numbers you do not know whether it is enough. Two tap steps lower pushes the winter evening below the band.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Twelve households in one street complain that their inverters switch off on sunny days. A team leader proposes lowering the tap at the station, “as we did last year elsewhere”.',
        ask: 'What do you ask before the tap is changed?',
        model: 'What do we know about the voltage at the far end over a whole year, not just on sunny days? If winter evenings already sit near 207 V, lowering the tap moves the problem to January. Are the panels spread over the three phases, or is one phase overloaded? And which cables on this station show the same pattern: if it is one long cable, that cable needs work; if it is all of them, a regulated transformer may be the better fix.',
        rubric: [
          'Asks for year-round voltage data at the far end',
          'Checks the winter low before lowering the tap',
          'Looks at phase balance and whether one cable or the whole station is affected',
        ],
      },
      sayIt: 'Explain to an annoyed solar customer in 60 seconds why their inverter switches off on sunny days and what the grid operator can do.',
      terms: [
        { term: 'Voltage band', def: 'The allowed range at the customer: 230 V ±10% on LV, so 207 to 253 V.' },
        { term: 'Voltage rise', def: 'The voltage at the end of a cable climbs above the substation’s because customers feed in.' },
        { term: 'Regulated distribution transformer', def: 'Distribution transformer with its own on-load tap changer that adjusts the LV voltage automatically.' },
        { term: 'Reactive power', def: 'Power that flows back and forth to build magnetic fields, in kvar; it does no work but loads the cables.' },
        { term: 'Q(U) control', def: 'Inverter setting that absorbs more reactive power as the voltage rises, to hold it down.' },
      ],
    },
    // Topic: Loading, ageing and condition
    {
      id: 'eng.transformers.ageing',
      gist: 'Heat ages the paper: above a hotspot of 98 °C the ageing rate roughly doubles per 6 °C, so look at the whole load profile.',
      title: 'Loading, temperature and ageing',
      pre: [
        {
          q: 'What mainly determines how fast a transformer ages?',
          options: ['The number of switching actions it has made', 'Its calendar age, counted in years', 'The temperature of its paper insulation', 'The number of years since its last maintenance'],
          answer: 'The temperature of its paper insulation',
          why: 'Heat breaks down the cellulose paper around the windings; hotter means faster ageing.',
        },
      ],
      parts: [
        {
          id: 'paper',
          title: 'Paper, heat and the hot spot',
          teach: [
            'Inside a transformer, the windings are wrapped in paper soaked in oil. That paper is the insulation, the layer that keeps the current in the copper. Heat slowly breaks it down, and it cannot be replaced without rebuilding the windings.\n\nThe hot-spot temperature, the temperature at the hottest point of the winding, sets the pace. Standard paper is designed for a hot spot of 98 °C. As a rule of thumb from IEC 60076-7, every 6 °C above that roughly doubles the ageing rate (as in Reliability and asset strategy).',
          ],
          ask: ['r0'],
        },
        {
          id: 'inertia',
          title: 'Thermal inertia and the load profile',
          teach: [
            'That is why a cool-running transformer can last 40 to 60 years, while one that runs hot for years can lose decades.\n\nThermal inertia helps: the oil and steel heat up slowly, with a time constant of about three hours, so a one-hour evening peak at 120% does little harm, while weeks at 120% do a lot. Engineers therefore look at the load profile, the load hour by hour over a day and a year, not only at the peak.',
          ],
          ask: ['r2'],
        },
        {
          id: 'profile',
          title: 'New loads, hotter stations',
          teach: [
            'Heat pumps, electric cars and solar panels change that profile. Many secondary substations now run hotter, for longer, than they were designed for: on winter evenings and on sunny summer afternoons.\n\nExperts argue about how far you can push them. Some operators accept regular overloads to buy time until the grid is reinforced; others warn that this eats the remaining life of thousands of units at once, so failures later arrive in a wave.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oil',
          title: 'The oil as a health check',
          teach: [
            'For large substation transformers, the oil is a health check. Dissolved gas analysis (DGA) measures the gases dissolved in an oil sample.\n\nHydrogen points to partial discharge: tiny sparks inside the insulation that do not yet bridge it. Acetylene points to arcing, ethylene to overheating, and carbon monoxide to paper breaking down. The trend over time matters more than one value. Large transformers often have an online DGA monitor that samples every few hours.',
          ],
          example: {
            kind: 'worked',
            text: 'A 150/10 kV transformer of 40 MVA shows a rising level of acetylene in its quarterly oil samples: from 0 to 3 to 9 ppm (parts per million) in a year. Acetylene means arcing inside.\n\nThe asset manager orders a monthly sample, an online monitor and an inspection of the on-load tap changer: it switches under load, and a leak from its own oil compartment into the main tank is a common source. The next outage window is planned within six weeks. Without DGA, the first sign might have been a failure taking out the whole substation.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'sealed',
          title: 'Sealed units and what to ask',
          teach: [
            'Secondary substation transformers are different: there are tens of thousands of them, mostly hermetically sealed (closed airtight, with no opening to take oil from easily), so they are rarely sampled. Operators decide what to replace from age, measured load and failure data. Smart meters and station monitoring now give much better load data than a few years ago.\n\nTypical failure: a replacement list based on age alone. A sharp question: “How many hours a year did this unit run above its rating?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “The DGA shows acetylene trending up. That’s arcing; we need to get inside before it lets go.”',
      recall: [
        {
          q: 'A transformer runs 12 °C above its design hot-spot temperature. Using the rule of thumb that every 6 °C doubles the ageing rate, how many times faster does it age?',
          number: 4,
          tolerance: 0.2,
          unit: '×',
          hint: 'Count how many steps of 6 °C the temperature rose; each step doubles the ageing rate.',
          why: '12 / 6 = 2 doublings: 2 × 2 = 4 times faster.',
        },
        {
          q: 'Which gas in DGA points to arcing?',
          options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Acetylene'],
          answer: 'Acetylene',
          why: 'Acetylene forms at the very high temperatures of an arc.',
        },
        {
          q: 'Why is a one-hour peak of 120% usually less harmful than weeks at 120%?',
          options: ['The oil cools faster during short peaks', 'A transformer heats up slowly, over hours', 'Peaks mostly happen at night, when it is cool', 'The tap changer absorbs the extra current'],
          answer: 'A transformer heats up slowly, over hours',
          why: 'Its thermal inertia means a short peak never reaches the full temperature.',
        },
        {
          q: 'Why are secondary substation transformers rarely oil-sampled?',
          options: ['Their oil does not age, so sampling is not needed', 'Sampling them is forbidden by the regulator', 'There are tens of thousands, mostly sealed', 'They are dry-type units that hold no oil'],
          answer: 'There are tens of thousands, mostly sealed',
          why: 'Operators use age, load and failure data instead.',
        },
        {
          q: 'Which of these make a secondary substation run hotter, for longer, than it was designed for? Tick all that apply.',
          kind: 'all',
          options: ['Heat pumps on cold winter evenings', 'Solar panels feeding in on sunny summer afternoons', 'Electric cars charging in the evening', 'The slow warming of the oil and steel', 'A larger transformer fitted in the station'],
          answers: ['Heat pumps on cold winter evenings', 'Solar panels feeding in on sunny summer afternoons', 'Electric cars charging in the evening'],
          why: 'Heat pumps, solar panels and electric cars change the load profile, so stations run hotter for longer on winter evenings and sunny summer afternoons. The slow warming of the oil helps rather than hurts, and a larger transformer would run cooler, not hotter.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Insulation paper', 'Cellulose around the windings that heat slowly breaks down'],
            ['Hot-spot temperature', 'The temperature at the hottest point of the winding'],
            ['Thermal inertia', 'Oil and steel heat up slowly, in hours'],
            ['Load profile', 'The load hour by hour over a day and a year'],
          ],
          why: 'The paper is the part that ages, and the hot spot sets the pace. Thermal inertia explains why a short peak does little harm, and the load profile is what engineers look at instead of the peak alone.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants to rank 30,000 sealed secondary substation transformers for replacement. Taking oil samples is not practical. What is the best basis for the ranking?',
          kind: 'best',
          options: ['Age, the hours above rating from measured load, and failure data of the same type', 'The age of the unit, since the oldest units fail first', 'The oil colour in the sight glass of the transformer', 'The year the substation was last painted'],
          answer: 'Age, the hours above rating from measured load, and failure data of the same type',
          close: 'The age of the unit, since the oldest units fail first',
          why: 'Sealed units are rarely sampled, so operators decide from age, measured load and failure data. Age alone is the typical failure: it ignores how hot the unit has actually run.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a meeting about replacing secondary substation transformers. The plan is to replace everything older than 45 years. An engineer says: “Some of the 30-year-old ones are in worse shape.”',
        ask: 'What do you ask?',
        model: 'What data do we have per transformer besides age: load measurements, how often they ran above rating, failure history? Ageing depends on temperature, so a heavily loaded 30-year-old unit can be closer to the end than a lightly loaded 45-year-old. Can we rank the list on load and condition, not just on age?',
        rubric: [
          'Questions age as the only criterion',
          'Links ageing to load and temperature',
          'Proposes ranking by load and condition data',
        ],
      },
      sayIt: 'Explain to an asset manager from another sector in 60 seconds what makes a transformer age and how you can see it.',
      terms: [
        { term: 'Hot-spot temperature', def: 'Temperature at the hottest point of the winding, which sets the ageing rate; design value 98 °C for standard paper.' },
        { term: 'Thermal inertia', def: 'A transformer heats up and cools down slowly, over hours, so short peaks do little harm.' },
        { term: 'Load profile', def: 'Power use over time, usually per 15 minutes, showing base load and peaks.' },
        { term: 'DGA', def: 'Dissolved gas analysis: gases in the oil that reveal internal faults.' },
        { term: 'Partial discharge', def: 'Tiny sparks inside insulation that do not yet bridge it; an early sign of damage.' },
      ],
    },
    {
      id: 'eng.transformers.loading',
      gist: 'Loading above nameplate is possible within IEC 60076-7 limits if you track temperature and loss of life; the cool night pays for the hot evening.',
      title: 'How far can you load a transformer?',
      pre: [
        {
          q: 'A transformer runs at 120% of its rating for two hours on a cold evening and at 60% the rest of the day. What does the IEC loading guide say about that?',
          options: ['It can be fine if the hot spot stays within limits', 'No: 100% of the rating is a hard limit, even briefly', 'It is fine, as long as the oil is fresh', 'Units under ten years old may do that'],
          answer: 'It can be fine if the hot spot stays within limits',
          why: 'IEC 60076-7 allows loading above the rating as long as the hot spot, the top oil and the daily ageing stay within limits. A cold evening helps.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Rating and the loading guide',
          teach: [
            'The nameplate rating is a continuous load at a reference ambient temperature, 20 °C on average for IEC transformers, at which the hot spot reaches 98 °C. Real load is never continuous: it follows the load profile, and the air is often colder.\n\nThe loading guide, IEC 60076-7, lets you go above the rating as long as you keep track of temperature and ageing. A cold winter evening is the easy case: cold air cools well, exactly when the heat-pump peak comes.',
          ],
          ask: ['r5'],
        },
        {
          id: 'rate',
          title: 'The relative ageing rate',
          teach: [
            'The guide uses the relative ageing rate: 1 at a 98 °C hot spot, doubling every 6 °C hotter and halving every 6 °C cooler. Add up rate × hours over a day and you get the loss of life in “normal hours”.\n\nA day with a hot evening and a long cool night can use less than 24 normal hours: the hot evening is paid for by the cool night. A day that stays hot for long uses more than 24.',
          ],
          example: {
            kind: 'worked',
            text: 'A 400 kVA station feeds a street where heat pumps arrived. Monitoring shows 4 hours a day at a 110 °C hot spot on cold evenings and 20 hours at about 80 °C.\n\nAt 110 °C ageing runs about four times as fast as at 98 °C; at 80 °C about an eighth. Together that is roughly 18 normal hours of life for the day, under 24. The hot spot stays under 120 °C, so the planner leaves the unit in and puts the station on the list for a 630 kVA unit in two years.',
          },
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Limits beyond ageing',
          teach: [
            'There are limits beyond ageing. For distribution transformers the guide gives, for normal cyclic loading, at most 1.5 times rated current, a 120 °C hot spot and a 105 °C top-oil temperature, the temperature of the oil at the top of the tank. For emergency loading, after a fault elsewhere, it allows up to 1.8 times rated current and a 140 °C hot spot, for a limited time.\n\nAbove about 140 °C, gas bubbles can form in the paper and oil and cause a breakdown at once.',
          ],
          ask: ['r1', 'r3', 'r4'],
        },
        {
          id: 'data',
          title: 'The data you need',
          teach: [
            'To use this you need data: the load per quarter of an hour, the ambient temperature, ideally the top-oil temperature. Station monitoring and smart meters now give this for many secondary substations. A thermal model, like the one in the figure of How a transformer works, turns load into hot spot and ageing.\n\nExperts argue about margins: how sure are we of the measured load, of the cooling of a kiosk in a hot summer, of the real state of 40-year-old paper?',
          ],
          ask: ['r6'],
        },
        {
          id: 'traps',
          title: 'Typical failures',
          teach: [
            'Typical failures: judging a station by its peak alone; using the rating at 20 °C on a 32 °C summer day in a sunny kiosk; forgetting that a long solar peak in warm air is harder than a short winter peak.\n\nA sharp question: “How many hours last year was the hot spot above 98 °C, and how much life did that use?”',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “It peaks at 115%, but only for three hours on cold evenings. On ageing it’s fine; watch it in a summer heatwave.”',
      recall: [
        {
          q: 'A transformer runs a few hours a day at a hot spot well above 98 °C and the rest of the day well below it. How do you judge that day?',
          options: ['Add up, per period, the ageing rate times its hours, and compare the total with 24 normal hours', 'Take the highest hot spot of the day and use its ageing rate for the whole day', 'Average the two temperatures and ignore the hours', 'Read the top-oil temperature at noon and use that for the day'],
          answer: 'Add up, per period, the ageing rate times its hours, and compare the total with 24 normal hours',
          hint: 'Each period counts for its own hours.',
          why: 'The guide sums rate × hours per period. A short hot period can be paid for by a long cool one, so the day total can end below or above 24 normal hours.',
        },
        {
          q: 'What is the hot-spot limit in IEC 60076-7 for normal cyclic loading of a distribution transformer?',
          options: ['98 °C', '110 °C', '120 °C', '140 °C'],
          answer: '120 °C',
          why: '98 °C is the design value at rated load; 120 °C is the normal cyclic limit; 140 °C applies to emergency loading.',
        },
        {
          q: 'Why is a long solar peak on a hot summer afternoon often harder on a station than a short winter evening peak of the same size?',
          options: ['Solar current is DC, which heats the windings more', 'Warm air, and a peak long enough to heat the oil', 'The tap changer is in a different position in summer', 'Summer air holds more moisture, which attacks the insulation faster'],
          answer: 'Warm air, and a peak long enough to heat the oil',
          why: 'Warm air cools worse, and a peak of several hours lets the oil reach its full temperature; a short winter peak in cold air does not.',
        },
        {
          q: 'What can happen above a hot spot of about 140 °C, even for a short time?',
          options: ['Gas bubbles can form and cause a breakdown', 'The tap changer locks itself in its current position', 'The no-load losses rise permanently', 'The oil turns thick and stops flowing to the fins'],
          answer: 'Gas bubbles can form and cause a breakdown',
          why: 'At these temperatures moisture in the paper can form gas bubbles, which weaken the insulation at once.',
        },
        {
          q: 'Match each value of the loading guide to what it stands for.',
          kind: 'match',
          pairs: [
            ['98 °C hot spot', 'Design value at rated load, ageing rate 1'],
            ['120 °C hot spot', 'Limit for normal cyclic loading'],
            ['1.8 times rated current', 'Upper limit for emergency loading'],
            ['140 °C hot spot', 'Gas bubbles can form and cause a breakdown'],
          ],
          why: 'The 98 °C is the design point, 120 °C the normal limit for distribution transformers, 1.8 times rated current the emergency ceiling, and about 140 °C is where bubbles in paper and oil can cause a breakdown at once.',
        },
        {
          q: 'Which statements about transformer rating and loading are true? Tick all that apply.',
          kind: 'all',
          options: ['The nameplate rating is a continuous load at a reference ambient temperature', 'A cold winter evening is the easy case for loading above the rating', 'Any load above the rating ruins the transformer at once', 'The loading guide lets you exceed the rating while you keep track of temperature and ageing', 'The rating already includes the extra heat of a long summer peak'],
          answers: ['The nameplate rating is a continuous load at a reference ambient temperature', 'A cold winter evening is the easy case for loading above the rating', 'The loading guide lets you exceed the rating while you keep track of temperature and ageing'],
          why: 'The rating is a continuous load at a reference temperature, and real load is lower most of the time and the air is often colder. The guide allows going above it while you track temperature and ageing, so an overload is not a sudden failure.',
        },
        {
          q: 'Which data do you need to turn a load profile into hot spot and ageing?',
          options: ['The load per quarter of an hour and the ambient temperature, ideally also the top-oil temperature', 'The purchase price and the year of manufacture of the transformer', 'The number of customers on the station and their main fuses', 'The vector group and the short-circuit impedance on the nameplate'],
          answer: 'The load per quarter of an hour and the ambient temperature, ideally also the top-oil temperature',
          why: 'A thermal model needs the load per quarter of an hour, the ambient temperature and ideally the top-oil temperature. Station monitoring and smart meters now give this for many stations.',
        },
      ],
      practice: [
        {
          q: 'A planner wants to replace at once a 400 kVA station that peaks at 125% on cold evenings. What is the best first question?',
          kind: 'best',
          options: ['How old is the transformer, and when was it last inspected?', 'Which 630 kVA transformer can be delivered fastest?', 'Can the tap changer go one step up, so the current drops?', 'How long does that peak last, and what does the hotspot do then, measured over a whole year?'],
          answer: 'How long does that peak last, and what does the hotspot do then, measured over a whole year?',
          close: 'How old is the transformer, and when was it last inspected?',
          why: 'A short peak on a cold evening can sit well within the loading guide; what matters is how long it lasts and what the hotspot and ageing do. Age counts, but does not say whether this peak does harm. A tap step changes the voltage, not the load.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A planner says 300 secondary substations in a region “are overloaded” because their winter peak exceeds 100% of rating, and wants them all replaced within three years.',
        ask: 'What do you ask?',
        model: 'Overloaded by what measure? A peak above 100% for a few cold hours can be within the loading guide. Can we compute for each station the hours with the hot spot above 98 °C, the daily loss of life and the highest hot spot, from the monitoring data and the ambient temperature? Then we replace first the ones that really age fast or reach the limits, and watch the rest.',
        rubric: [
          'Questions peak above 100% as the only criterion',
          'Asks for hot-spot hours and loss of life from real data',
          'Proposes ranking by ageing and limits, not by peak',
        ],
      },
      sayIt: 'Explain to a manager in 60 seconds why a transformer running at 115% is not always overloaded.',
      terms: [
        { term: 'Relative ageing rate', def: 'Ageing speed compared with a 98 °C hot spot: 1 there, doubling every 6 °C hotter.' },
        { term: 'Loss of life', def: 'The ageing used in a period, in normal hours: the sum of ageing rate × hours.' },
        { term: 'Normal cyclic loading', def: 'A daily load cycle that may exceed the rating as long as daily ageing and the limits (120 °C hot spot) are kept.' },
        { term: 'Emergency loading', def: 'Loading above normal limits after a fault elsewhere, for a limited time, accepting faster ageing.' },
        { term: 'Top-oil temperature', def: 'Temperature of the oil at the top of the tank; easier to measure than the hot spot.' },
      ],
    },
    {
      id: 'eng.transformers.dga',
      gist: 'Key gases point to certain kinds of fault, but one value says little: look at levels, ratios and rate of change.',
      title: 'Reading the oil: DGA and paper tests',
      pre: [
        {
          q: 'An oil sample from a 40 MVA substation transformer shows ethylene rising, little acetylene and a bit more carbon monoxide than last year. What is the most likely story?',
          options: ['Arcing in the tap changer’s own compartment', 'Partial discharge from moisture in the oil', 'A normal sample: gases mean nothing', 'Overheating, possibly with paper involved'],
          answer: 'Overheating, possibly with paper involved',
          why: 'Ethylene points to overheating, carbon monoxide to paper; little acetylene argues against arcing.',
        },
      ],
      parts: [
        {
          id: 'gases',
          title: 'Key gases and three checks',
          teach: [
            'The ageing lesson named the gases. A key gas is the gas that points to one kind of fault: hydrogen to partial discharge, methane and ethane to low-temperature overheating, ethylene to hotter overheating, acetylene to arcing, carbon monoxide and carbon dioxide to heated paper.\n\nOne value says little. IEC 60599 and IEEE C57.104 look at three things: levels against typical values for that type of transformer, ratios between gases, and the rate of change, how fast a gas grows between samples.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duval',
          title: 'The Duval triangle',
          teach: [
            'The Duval triangle is the best-known ratio method. Take methane, ethylene and acetylene, express each as a share of their sum, and plot the point in a triangle with zones: PD (partial discharge), D1 and D2 (low- and high-energy arcing), T1, T2 and T3 (overheating below 300 °C, 300 to 700 °C, above 700 °C) and DT (a mix).\n\nExample: 300, 190 and 10 ppm give 60%, 38% and 2%: little acetylene, a moderate share of ethylene: zone T2, overheating from 300 to 700 °C.',
          ],
          ask: ['r0'],
        },
        {
          id: 'paper',
          title: 'Furans and the paper',
          teach: [
            'Oil tells you less about the paper, which cannot be sampled without opening the unit. Furan analysis measures furans, compounds that only form when paper breaks down. They correlate with the degree of polymerisation (DP), the length of the cellulose chains: around 1,000 to 1,200 for new paper, around 200 near end of life, when paper turns brittle and can tear under the forces of a short circuit.\n\nMoisture in the paper speeds up ageing several times and lowers its breakdown strength.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'practice',
          title: 'Sampling in practice',
          teach: [
            'In practice, large transformers are sampled once or twice a year, with online monitors on critical units. The lab report gives levels; the asset engineer reads trends together with the history, the load and recent events, such as a nearby short circuit or a tap-changer service.\n\nA common trap: an on-load tap changer whose own oil leaks into the main tank, so normal switching gases look like an internal arc. Oil analysis for gearboxes and hydraulics is in Maintenance.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'debate',
          title: 'Thresholds and sharp questions',
          teach: [
            'Experts argue about thresholds: the IEEE and IEC values are generic, and operators with large fleets set their own from statistics. Another debate: when does a rising gas justify taking a 150/10 kV transformer out of service, with all the switching and risk that brings?\n\nA sharp question: “Is this a high level or a fast rise? What changed between the last two samples?”',
          ],
          example: {
            kind: 'faded',
            text: 'A 150/20 kV transformer of 63 MVA, 35 years old. Last two samples, six months apart: methane 80 → 120 ppm, ethylene 150 → 260 ppm, acetylene 15 → 20 ppm, carbon monoxide 400 → 450 ppm. The load was normal. Furans are moderate, consistent with a DP of about 500. In the Duval triangle the latest sample is 30% methane, 65% ethylene and 5% acetylene.',
            ask: 'What kind of fault does the triangle point to, how urgent is it, and what would you do next?',
            reveal: 'Mostly ethylene and little acetylene: the hot thermal zone T3, likely a bad contact, a hot joint or circulating current in the core, not arcing. Ethylene grew from 150 to 260 ppm in six months: a real trend.\n\nCarbon monoxide barely moved, so the paper is not clearly involved yet. Next: sample monthly or fit an online monitor, check connections and bushings with thermography, plan an inspection in the next outage window, and limit emergency loading meanwhile.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “It’s T3 in the triangle: hot metal, not an arc. Ethylene up seventy percent in six months, so we sample monthly now.”',
      recall: [
        {
          q: 'A point in the Duval triangle has methane 30%, ethylene 65% and acetylene 5% of their sum. Which fault zone is that?',
          options: ['Partial discharge, zone PD', 'High-energy arcing, zone D2', 'Overheating above 700 °C, zone T3', 'Low-temperature overheating, zone T1'],
          answer: 'Overheating above 700 °C, zone T3',
          why: 'Mostly ethylene with little acetylene is the zone of hot thermal faults, T3; arcing would show a large share of acetylene.',
        },
        {
          q: 'Acetylene in a transformer’s oil rises from 2 to 8 ppm over two months. How do you judge that?',
          options: ['As a fast rise for acetylene, which calls for action even though the level is still low', 'As normal, because 8 ppm is under the alarm level', 'As a sampling error, because levels cannot rise that fast', 'As ageing paper, because acetylene comes from cellulose'],
          answer: 'As a fast rise for acetylene, which calls for action even though the level is still low',
          hint: 'Think about how fast it rises, not only how high it is.',
          why: 'The rate of change matters as much as the level: a fourfold rise in two months shows an active fault, and acetylene points to arcing.',
        },
        {
          q: 'For a 35-year-old transformer the owner wants to estimate the remaining life from an oil analysis. What does the furan result tell them?',
          options: ['How far the paper has broken down', 'Whether the tap changer is arcing right now', 'How much water the oil can still absorb', 'The fire point of the oil in the tank'],
          answer: 'How far the paper has broken down',
          why: 'Furans form only when cellulose breaks down, so they are a window on the paper and its DP.',
        },
        {
          q: 'Why is the trend between samples often more important than one high value?',
          options: ['Labs often mix up samples of different units', 'Gas levels fall by themselves after sampling', 'A fast rise shows a fault that is active now', 'IEC 60599 forbids using a single sample'],
          answer: 'A fast rise shows a fault that is active now',
          why: 'Normal levels differ per unit and type; a fast rise shows a process that is going on now.',
        },
        {
          q: 'Match each gas in the oil to what it points to.',
          kind: 'match',
          pairs: [
            ['Hydrogen', 'Partial discharge, tiny sparks in the insulation'],
            ['Methane and ethane', 'Overheating at a low temperature'],
            ['Ethylene', 'Overheating at a higher temperature'],
            ['Carbon monoxide and dioxide', 'Heated paper'],
          ],
          why: 'Each key gas points to one kind of fault, so the mix of gases tells you what is going on. Acetylene, for arcing, completes the set.',
        },
        {
          q: 'Put the steps in order for a transformer whose gas level is rising.',
          kind: 'order',
          items: [
            'Compare the levels with typical values and the trend between samples',
            'Plot the gas shares in the Duval triangle to see the fault type',
            'Check recent events, such as a nearby short circuit or tap-changer service',
            'Decide on monthly sampling, an online monitor or an inspection',
          ],
          why: 'One value says little: you read levels and trend first, then the type of fault, then the history that might explain it, and only then decide what to do.',
        },
      ],
      practice: [
        {
          q: 'A 40-year-old transformer has clean gas values, but the furan analysis points to a DP of about 250. What is the best conclusion for the asset manager?',
          kind: 'best',
          options: ['Keep sampling once a year: without rising gases nothing is wrong yet', 'The paper is nearly worn out: plan replacement and limit heavy loading, because a short circuit can tear the brittle paper', 'Dry the oil, and the paper will recover by itself', 'Rely on the Duval triangle, because furans say little about remaining life'],
          answer: 'The paper is nearly worn out: plan replacement and limit heavy loading, because a short circuit can tear the brittle paper',
          close: 'Keep sampling once a year: without rising gases nothing is wrong yet',
          why: 'A DP around 250 is close to the end, around 200, where paper turns brittle. Gases speak about active faults, not about how far the paper has broken down. Drying the oil slows ageing, but does not make the chains in the paper long again.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. The lab flags a 150/10 kV transformer as “action required” because hydrogen is above the typical value. The asset engineer wants an emergency outage next week; operations says that leaves 20,000 customers on a single feed for two days.',
        ask: 'What do you ask before deciding?',
        model: 'Is hydrogen high, or rising? What do the earlier samples and the other gases show: hydrogen alone with little else points to partial discharge or even stray gassing of the oil, not an urgent arc. Can we take a second sample now, check for a tap-changer leak and fit an online monitor? If the next samples show a fast rise, we plan the outage; if it is stable, we wait for a planned window with less risk.',
        rubric: [
          'Asks for the trend and the other gases, not just one level',
          'Considers explanations like stray gassing or a tap-changer leak',
          'Weighs outage risk against condition risk with a quick resample',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds what DGA can and cannot tell you about a transformer.',
      terms: [
        { term: 'Key gas', def: 'The gas that points to one kind of internal fault, such as acetylene for arcing.' },
        { term: 'Rate of change', def: 'How fast a gas grows between samples, in ppm per month or year; often more telling than the level.' },
        { term: 'Duval triangle', def: 'Diagnosis method that plots the shares of methane, ethylene and acetylene in a triangle with fault zones.' },
        { term: 'Furan analysis', def: 'Oil test for compounds that form only when paper breaks down; a window on the paper’s condition.' },
        { term: 'Degree of polymerisation', def: 'DP: the length of the cellulose chains in paper; about 1,000 to 1,200 new, about 200 at end of life.' },
      ],
    },
    {
      id: 'eng.transformers.health',
      gist: 'A health index says which transformers are likely to fail first, but without calibration it is an opinion with decimals.',
      title: 'A fleet view: health index and replacement choices',
      pre: [
        {
          q: 'A grid operator has 12,000 distribution transformers and records about 60 failures a year. What is the failure rate per transformer per year?',
          options: ['0.05%', '5%', '0.5%', '20%'],
          answer: '0.5%',
          why: '60 / 12,000 = 0.005, so 0.5% a year.',
        },
      ],
      parts: [
        {
          id: 'index',
          title: 'What a health index does',
          teach: [
            'For a fleet of thousands of secondary substation transformers, nobody can test every unit. A health index, the score defined in Reliability and asset strategy, combines what you do know: age, measured loading and loss of life, type and manufacturer, inspection findings such as leaks and rust, and the failure history of the same type.\n\nIt answers one question: which units are most likely to fail soon? The consequence, how many customers or which hospital, is a separate input; together they give risk (see risk in euros in that module).',
          ],
          ask: ['r0'],
        },
        {
          id: 'score',
          title: 'Scoring and calibrating',
          teach: [
            'A simple index gives each input a score and a weight. Age 8 out of 10, loading 6 and condition 3, weighted 40%, 30% and 30%, give a score of about 6.\n\nThat number means nothing until you calibrate it: check against real failures whether units with high scores did fail more often. Calibration turns a score into a probability of failure per year. Without it, an index is opinion with decimals.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'methods',
          title: 'CNAIM, NTA 8120 and Nestor',
          teach: [
            'In Great Britain all distribution operators use CNAIM, a common methodology set by the regulator Ofgem, to compute health, probability of failure and monetised risk per asset. Dutch operators each have their own methods within their asset management system under NTA 8120, the Dutch asset management standard for grid operators.\n\nThe Dutch outage registration Nestor, kept by the grid operators together, gives fleet-wide failure numbers to calibrate against.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'choices',
          title: 'Beyond replace or keep',
          teach: [
            'The index drives choices beyond replace or keep. A swap: exchange a heavily loaded unit and a lightly loaded one between two stations, so the old one gets an easy life. Upsizing during reinforcement: where a street needs capacity anyway, replace the oldest units first. Refurbishing: dry or regenerate the oil, replace gaskets.\n\nFor sealed distribution units refurbishing is rare; for large substation transformers it can add years.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'data',
          title: 'Data debates and failures',
          teach: [
            'Experts argue about data: many units have no load data from before smart meters, inspection records are free text, and failure causes are coded inconsistently. A detailed index on bad data gives false precision.\n\nTypical failure: a fine dashboard that ranks units by age with extra steps. A sharp question: “If we took age out of the index, would the ranking still predict last year’s failures?”',
          ],
          example: {
            kind: 'faded',
            text: 'The budget allows 150 replacements this year from a fleet of 12,000. The index lists 400 units scoring above 7. Of those, 120 sit in streets that need reinforcement within three years anyway; 90 are lightly loaded units of a type with a known gasket problem; the rest are old but lightly loaded, with clean inspection records.',
            ask: 'How would you fill the 150 places, and what would you check about the index first?',
            reveal: 'First check calibration: did units above 7 actually fail more over the past five years? If yes, start with the 120 in reinforcement streets, replaced by bigger units, which solves capacity and condition at once. The 90 with the gasket problem may need a cheaper fix: a gasket campaign, not new transformers.\n\nThat leaves 30 places for the highest-risk old units, ranked by consequence, such as units feeding care homes. The old, lightly loaded, clean units can wait: age alone is weak evidence.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “The index says replace 400. Half of those are just old. Show me the ones that are old, hot and have a history.”',
      recall: [
        {
          q: 'How do you find out if a health index adds anything beyond age?',
          options: ['Take age out and see whether the ranking still predicts last year’s failures', 'Add more inputs until the scores are spread evenly over the scale', 'Ask the manufacturer to confirm the score of the transformers in the fleet', 'Check that the weights of the inputs add up to 100% in the sheet'],
          answer: 'Take age out and see whether the ranking still predicts last year’s failures',
          why: 'An index that only orders units by age adds nothing. If the ranking still predicts real failures without age, the other inputs carry information.',
        },
        {
          q: 'A fleet of 8,000 transformers has 36 failures in a year. How do you express the failure rate so it compares with another fleet?',
          options: ['As a share of the units per year, about half a percent', 'As the number of failures per year, 36', 'As the number of units per failure, 8,000', 'As the share of failures caused by age'],
          answer: 'As a share of the units per year, about half a percent',
          hint: 'Compare the failures with the number of units.',
          why: '36 of 8,000 is about 0.45% a year. A rate per unit and per year compares fleets of different size, a plain count does not.',
        },
        {
          q: 'A health index score from 0 to 100 says little by itself about how often a station fails. What turns it into a probability of failure?',
          options: ['Calibrating it against real failures', 'Adding more inputs with smaller weights', 'Rounding the score to whole numbers', 'Approval of the index by the regulator'],
          answer: 'Calibrating it against real failures',
          why: 'Only a comparison with real failures shows how often units with a given score actually fail.',
        },
        {
          q: 'An old transformer is lightly loaded; a younger one in another station runs hot every evening. What is a swap?',
          options: ['Replacing both units with one larger unit', 'Selling the old unit back to its manufacturer', 'Switching both stations onto one shared ring', 'Exchanging them so the old one runs cooler'],
          answer: 'Exchanging them so the old one runs cooler',
          why: 'The old unit moves to the light load and ages slowly; the younger one takes the heavy load.',
        },
        {
          q: 'Match each name to what it is.',
          kind: 'match',
          pairs: [
            ['Health index', 'Score that ranks which units are most likely to fail soon'],
            ['CNAIM', 'British method for health, failure probability and monetised risk'],
            ['NTA 8120', 'Dutch standard for asset management of grid operators'],
            ['Nestor', 'Outage registration the Dutch operators keep together'],
          ],
          why: 'The index ranks units, CNAIM is the common British way to compute it, NTA 8120 frames asset management in the Netherlands, and Nestor gives the fleet-wide failure numbers to calibrate against.',
        },
        {
          q: 'Which of these are ways to use the index beyond replace or keep? Tick all that apply.',
          kind: 'all',
          options: ['Swapping a heavily loaded unit with a lightly loaded one', 'Replacing the oldest units first where a street needs reinforcement anyway', 'Refurbishing a large substation transformer: drying the oil and renewing gaskets', 'Ordering a new unit for a score above 5', 'Dropping the load data, because the index already has age'],
          answers: ['Swapping a heavily loaded unit with a lightly loaded one', 'Replacing the oldest units first where a street needs reinforcement anyway', 'Refurbishing a large substation transformer: drying the oil and renewing gaskets'],
          why: 'A swap, replacing the oldest units during reinforcement and refurbishing large units are all uses of the index beyond replace or keep. Ordering on a score without calibration, or dropping the load data, would weaken the index.',
        },
        {
          q: 'A very detailed health index is built on patchy data. What is the typical risk?',
          options: ['False precision: scores with decimals that say more than the data support', 'The ranking puts the youngest units first', 'The index cannot be calibrated against failures', 'The index is rejected by the Dutch asset management standard'],
          answer: 'False precision: scores with decimals that say more than the data support',
          why: 'Many units have no load data from before smart meters and failure causes are coded inconsistently, so a detailed index on bad data gives false precision.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants to calibrate its health index, but sees only a few failures a year per transformer type. What is the best source to add?',
          kind: 'best',
          options: ['Adopt the British CNAIM method, along with its British weights', 'Give age more weight, so no failures are needed', 'Ask the manufacturer for a failure probability per type', 'The shared failure figures from Nestor, across the whole Dutch fleet'],
          answer: 'The shared failure figures from Nestor, across the whole Dutch fleet',
          close: 'Adopt the British CNAIM method, along with its British weights',
          why: 'Nestor pools the failures of all Dutch grid operators, so there are enough cases to calibrate against. CNAIM is a sound method, but weights from another country and grid do not replace your own calibration. Giving age more weight turns the index into an age list.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A consultant presents a new health index for 30,000 secondary substations, with a colour per unit. The board is impressed. The index uses 14 inputs, most of them estimated.',
        ask: 'What do you ask?',
        model: 'How was it calibrated: does the ranking predict the failures of the past five years better than age alone? Which of the 14 inputs are measured and which are guesses, and how much does the ranking move if the guesses are wrong? And how will the index change decisions: which replacements, swaps or campaigns would we do differently from today?',
        rubric: [
          'Asks for calibration against past failures and against age alone',
          'Separates measured from estimated inputs and tests sensitivity',
          'Links the index to concrete decisions',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds what a health index is good for and how it can mislead.',
      terms: [
        { term: 'Health index', def: 'A score of an asset’s condition from age, inspections, tests and history, used to estimate its probability of failure.' },
        { term: 'CNAIM', def: 'Common Network Asset Indices Methodology: the British regulator’s common method for asset health and risk.' },
        { term: 'Calibration', def: 'Checking scores against real failures, so a score maps to a probability of failure.' },
        { term: 'Swap', def: 'Exchanging two units between stations so the older one gets the lighter load.' },
      ],
    },
    // Topic: Cables and cable faults
    {
      id: 'eng.transformers.cables',
      gist: 'In the Netherlands almost all MV and LV power runs underground, in MV mostly as GPLK or XLPE, and hand-made joints are the weak point.',
      title: 'MV and LV cables',
      pre: [
        {
          q: 'In an MV cable network, which component usually causes the most internal failures (not counting digging damage)?',
          options: ['The cable itself in the middle of a length', 'The copper conductor inside the cable', 'The joints connecting cable lengths', 'The cable terminations in the stations'],
          answer: 'The joints connecting cable lengths',
          why: 'Joints are made by hand in the field; workmanship, moisture and ground movement make them the weak spot.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'PILC and XLPE cables',
          teach: [
            'In the Netherlands almost all MV and LV power runs through underground cables. Two MV cable families dominate. The older one is PILC: paper-insulated, lead-covered cable, with oil-soaked paper around the conductors, a lead sheath against moisture and steel armour against damage. Much of it has been in the ground for 40 to 60 years and still works well.\n\nSince the 1980s and 1990s, new cables are mostly XLPE: cross-linked polyethylene, a tough plastic insulation that is lighter, dry and easier to work with.',
          ],
          ask: ['r4', 'r1'],
        },
        {
          id: 'joints',
          title: 'Drums, joints and terminations',
          teach: [
            'LV cables went the same way: old networks have paper-insulated cables, newer ones plastic insulation with aluminium conductors.\n\nCable comes on drums of a few hundred metres up to about a kilometre, so a longer route needs joints, hand-made connections that link one cable length to the next. At each end, a termination connects the cable to the switchgear (the switches in the station) or transformer and controls the electric field where the cable’s insulation stops.',
          ],
          example: {
            kind: 'worked',
            text: 'A new 10 kV connection needs a 2.4 km cable route. The cable comes on drums of 600 m, so it needs 4 lengths and 3 joints, plus a termination at each end. At the old end, the new XLPE cable meets an existing PILC cable, so one of those joints is a transition joint.\n\nThe work preparer plans a jointer with a valid certificate for transition joints, and a dry, covered trench, because a moist transition joint is a classic failure a few years later.',
          },
          ask: ['r0'],
        },
        {
          id: 'weak',
          title: 'Why joints are the weak spot',
          teach: [
            'Joints are the weak spot. They are made by hand, in a trench, often in the rain. Poor workmanship, moisture and ground settlement that pulls on the cable all lead to failures, sometimes years later.\n\nA transition joint, between old paper cable and new XLPE, is especially sensitive, because oil-soaked paper and dry plastic need different materials. A good MV joint takes a trained jointer several hours.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Other causes of failure',
          teach: [
            'Other causes: digging damage is the most common external cause. Overloading heats a cable and speeds up ageing. Early XLPE cables can suffer from water treeing: tiny tree-shaped channels that grow in the insulation where moisture gets in, until it breaks down.\n\nOn site you see a tent over the trench, a jointer heating shrink sleeves, plastic tubes that shrink tight around the joint, with a torch, and often a test van that checks the cable before it goes back into service.',
          ],
          ask: ['r5', 'r2'],
        },
        {
          id: 'debate',
          title: 'Replace early or run on',
          teach: [
            'Experts argue about replacement: replace old PILC routes before they fail, or run them until the failure data say otherwise? Some operators measure partial discharge, tiny sparks inside the insulation, on cables to decide (more in Testing cables before they fail).\n\nTypical failure: a joint made in a wet trench under time pressure. A sharp question: “Who made the joints that failed, under what conditions, and do we record that?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “It’s PILC to XLPE there, so you need a transition joint. Make sure someone qualified does it.”',
      recall: [
        {
          q: 'A long cable route comes on drums of a few hundred metres. What does that mean for the work?',
          options: ['One joint between each pair of lengths, plus a termination at each end', 'One joint per drum, and none at the ends', 'No joints, because the cable is laid in one piece', 'A transition joint wherever a new drum starts'],
          answer: 'One joint between each pair of lengths, plus a termination at each end',
          hint: 'Count the places where one length ends and the next begins.',
          why: 'Joints sit only between lengths, so a route of N lengths has N − 1 joints, plus a termination at each end. The joints are where most failures start.',
        },
        {
          q: 'What is PILC cable?',
          options: ['Paper-insulated, lead-sheathed MV cable', 'Plastic-insulated MV cable with a PVC sheath', 'A joint between two pieces of plastic cable', 'An instrument that locates faults in cables'],
          answer: 'Paper-insulated, lead-sheathed MV cable',
          why: 'The older cable type: paper insulation, lead sheath, steel armour.',
        },
        {
          q: 'What is the most common external cause of cable damage?',
          options: ['Lightning strikes on overhead parts', 'Frost heaving the ground in winter', 'Rodents gnawing through the sheath', 'Digging by excavators and drills'],
          answer: 'Digging by excavators and drills',
          why: 'Excavators hitting cables cause many faults, despite the mandatory request for cable maps before digging.',
        },
        {
          q: 'Why are transition joints sensitive?',
          options: ['They carry more current than other joints', 'They join two different cable types', 'They are used mostly in old LV networks', 'They are made in a factory, not on site'],
          answer: 'They join two different cable types',
          why: 'Joining paper-insulated and XLPE cable needs different materials, extra skill and care.',
        },
        {
          q: 'Match each cable term to what it is.',
          kind: 'match',
          pairs: [
            ['PILC', 'Old MV cable: oil-soaked paper, lead sheath, steel armour'],
            ['XLPE', 'Newer cable with dry, tough plastic insulation'],
            ['Joint', 'Hand-made link between two cable lengths'],
            ['Termination', 'Connects the cable end to switchgear or a transformer'],
          ],
          why: 'PILC is the older paper-and-lead cable, XLPE the newer plastic one. A joint links two lengths in the trench, and a termination ends the cable at the equipment.',
        },
        {
          q: 'Which of these cause cable failures? Tick all that apply.',
          kind: 'all',
          options: ['Digging damage by excavators', 'A joint made in a wet trench under time pressure', 'Overloading, which heats the cable and speeds up ageing', 'Water treeing in early XLPE cable', 'A tent over the trench while the joint is made'],
          answers: ['Digging damage by excavators', 'A joint made in a wet trench under time pressure', 'Overloading, which heats the cable and speeds up ageing', 'Water treeing in early XLPE cable'],
          why: 'Digging damage, poorly made joints, overloading and water treeing all cause failures. A tent over the trench is good practice: it keeps the joint dry.',
        },
        {
          q: 'A joint failed a few years after it was made. Which question gets you furthest?',
          options: ['Who made it, under what conditions, and do we record that?', 'Which supplier delivered the joint kit?', 'How many customers lost power when the joint failed?', 'How long did the cable lie in the ground before the joint failed?'],
          answer: 'Who made it, under what conditions, and do we record that?',
          why: 'Joints are made by hand, often in the rain, so the useful question is who made the joints that failed and under what conditions, and whether that is recorded.',
        },
      ],
      practice: [
        {
          q: 'A contractor wants to finish an MV joint in the rain because the crew is booked elsewhere tomorrow. What is the best response from the work planner?',
          kind: 'best',
          options: ['Carry on, but test the joint extra long afterwards', 'Stop, and cover the trench and make it dry first, even if that costs a day', 'Carry on: a joint is watertight once the heat-shrink sleeves are on', 'Let another fitter finish it, so the crew can leave on time'],
          answer: 'Stop, and cover the trench and make it dry first, even if that costs a day',
          close: 'Carry on, but test the joint extra long afterwards',
          why: 'Moisture in a joint often causes a fault only years later, and a test afterwards usually does not catch it. A day’s delay is cheaper than a fault with a hole, two joints and hours of outage. The heat-shrink sleeves seal the moisture in.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Failure data show that MV joints made in the last three years fail more often than older ones. A manager wants to switch joint supplier.',
        ask: 'What do you ask before changing supplier?',
        model: 'Do the failures cluster by supplier, or by crew, type of joint and conditions? If many new jointers joined in the same period, or work is done under more time pressure, a new supplier will not help. Can we break down the failed joints by joint type, team, weather and age, and look at a few of the failed joints themselves?',
        rubric: [
          'Asks whether the cause is product, workmanship or conditions',
          'Considers changes in crews and time pressure',
          'Proposes analysing the failure data and the failed joints',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why joints are the weak spot in a cable network.',
      terms: [
        { term: 'PILC', def: 'Paper-insulated, lead-covered cable: the older MV cable with oil-soaked paper, lead sheath and steel armour.' },
        { term: 'XLPE', def: 'Cross-linked polyethylene, the modern plastic cable insulation.' },
        { term: 'Joint', def: 'Connection between two cable lengths, made by hand in the field.' },
        { term: 'Transition joint', def: 'Joint between a paper-insulated cable and an XLPE cable; extra sensitive.' },
        { term: 'Termination', def: 'End piece connecting a cable to switchgear or a transformer.' },
        { term: 'Water treeing', def: 'Tiny tree-shaped channels that grow in moist XLPE insulation until it fails.' },
      ],
    },
    {
      id: 'eng.transformers.faults',
      gist: 'After a cable fault you first restore power to the rest by isolating the faulty section; only then do you pinpoint the exact spot.',
      title: 'Cable faults and repair',
      pre: [
        {
          q: 'An MV cable fails and 2,000 customers lose power. What usually gets most of them back first?',
          options: ['Switching so they are fed from the other side', 'Repairing the damaged section of cable straight away', 'Placing mobile generators in the affected streets', 'Locating the fault with a surge generator first, switching afterwards'],
          answer: 'Switching so they are fed from the other side',
          why: 'Switching takes minutes to an hour or two; repairing the cable takes much longer.',
        },
      ],
      parts: [
        {
          id: 'rings',
          title: 'Rings and the open point',
          teach: [
            'The MV grid is laid out in rings. Each feeder, an outgoing MV cable from the substation, runs past a string of secondary substations, often 10 to 20, and back. Somewhere in the ring sits a normally open point: a switch left open, so each half is fed from one side only.\n\nWhen a cable fails, the circuit breaker at the substation, the switch that can interrupt a short circuit, switches off the feeder, and everyone on that half loses power. The control room sees it immediately.',
          ],
          ask: ['r6'],
        },
        {
          id: 'switch',
          title: 'Find the section, restore supply',
          teach: [
            'Technicians drive to the stations and read fault indicators, small devices that show whether fault current passed them. The fault lies between the last indicator that saw it and the first that did not.\n\nThey open the switches on both sides of that section and close the normally open point, so the healthy part is fed from the other side. Most customers are back within one to two hours, faster where switching is remote.',
          ],
          example: {
            kind: 'worked',
            text: 'At 14:10, a 10 kV feeder trips: 1,800 customers off. At 14:40, technicians reach stations 4 and 5; fault indicators show fault current passed station 4 but not station 5. They open the switches between 4 and 5 and close the open point: everyone is back by 15:30.\n\nThe reflectometer shows the fault 320 m from station 4. The surge generator pinpoints it under a newly paved driveway: digging damage from last week. A crew repairs it the next day with two joints; the ring is complete again by 17:00.',
          },
          ask: ['r4'],
        },
        {
          id: 'locate',
          title: 'Locating the exact spot',
          teach: [
            'Then the exact spot. First pre-location: a reflectometer sends a pulse into the cable and times the echo that bounces back from the fault. In a typical MV cable the pulse travels about 160 m per microsecond; the echo time covers the way there and back, so you halve it.\n\nThen pinpointing: a surge generator, nicknamed a “thumper”, sends high-voltage pulses that make the fault flash over, spark across, with a bang. A technician walks the route with a ground microphone to find it.',
          ],
          ask: ['r0', 'r1', 'r5'],
        },
        {
          id: 'repair',
          title: 'Repair and the risk after it',
          teach: [
            'Repair: dig a hole, cut out the damaged piece, put in a new piece of cable with two joints, test it and switch back. That is often a full working day or more, depending on location, permits and depth.\n\nMeanwhile the ring runs without its backup, so a second fault means a longer outage. LV faults are different: often a fuse in the station, a safety link that melts on overcurrent, blows, or an LV cable burns through.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'digging',
          title: 'Digging damage and KLIC',
          teach: [
            'Digging damage is a big share of all faults. Before mechanical digging, Dutch law requires a KLIC notification: the excavator requests maps of all cables and pipes in the area from the national land registry. Still, cables are hit daily, because maps are inaccurate or nobody digs a trial hole by hand first.\n\nA sharp question after an outage: “How many of those minutes went to finding the fault, and how many to driving?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Customers are back on, the faulty section is switched out. We’ll thump it tomorrow and get it fixed.”',
      recall: [
        {
          q: 'A reflectometer sends a pulse into a faulty cable and times the echo. Why is the distance to the fault not simply the speed times the echo time?',
          options: ['The pulse goes to the fault and back, so the distance is half of that', 'The pulse slows down in the joints, so the time overstates the distance', 'The echo comes from the far end of the cable, not from the fault', 'The pulse runs faster in the second half of the cable'],
          answer: 'The pulse goes to the fault and back, so the distance is half of that',
          hint: 'Think of the way the pulse has travelled when the echo arrives.',
          why: 'The echo time covers the way there and back, so you halve it: an echo after 10 microseconds at about 160 m per microsecond puts the fault some 800 m away.',
        },
        {
          q: 'What does a surge generator do in fault location?',
          options: ['It switches customers over to the other half of the ring', 'It measures the length of the cable from end to end', 'It makes the fault flash over, so you can hear it', 'It dries out moist insulation before the repair'],
          answer: 'It makes the fault flash over, so you can hear it',
          why: 'High-voltage pulses create a bang at the fault that can be pinpointed with a ground microphone.',
        },
        {
          q: 'Why is the period after switching but before repair a risk?',
          options: ['With no backup left, a second fault lasts longer', 'Customers on the closed ring get a higher voltage', 'The repaired section heats up while it is still open', 'Smart meters stop sending readings until repaired'],
          answer: 'With no backup left, a second fault lasts longer',
          why: 'With the open point closed, there is no second feed left for that ring.',
        },
        {
          q: 'What is mandatory before mechanical digging in the Netherlands?',
          options: ['A permit from TenneT, the national transmission operator', 'A phone call to the customer’s energy supplier', 'Switching off the cables in the area beforehand', 'A KLIC notification to get cable and pipe maps'],
          answer: 'A KLIC notification to get cable and pipe maps',
          why: 'The KLIC notification gives the excavator the maps of underground cables and pipes.',
        },
        {
          q: 'Put the steps of an MV cable fault in order, from the trip to the repair.',
          kind: 'order',
          items: [
            'The breaker trips the feeder and the control room sees it',
            'Technicians read fault indicators and find the faulty section',
            'They open the switches around the section and close the normally open point',
            'A reflectometer and a surge generator find the exact spot',
            'The damaged piece is cut out, jointed and tested',
          ],
          why: 'First the feeder trips, then you find the section and restore most customers from the other side, and only then you find the exact spot and repair it.',
        },
        {
          q: 'Match each device to its job in a cable fault.',
          kind: 'match',
          pairs: [
            ['Circuit breaker at the substation', 'Interrupts the short circuit and trips the feeder'],
            ['Fault indicator', 'Shows whether fault current passed it'],
            ['Reflectometer', 'Times an echo to estimate how far the fault is'],
            ['Ground microphone', 'Listens for the bang at the exact spot'],
          ],
          why: 'The breaker clears the fault, indicators narrow down the section, the reflectometer estimates the distance, and the microphone finds the exact spot after the surge generator makes the fault flash over.',
        },
        {
          q: 'What is the normally open point in an MV ring for?',
          options: ['After a fault the healthy part can be fed from the other side', 'The ring carries twice the current in normal operation', 'The fault indicators can be tested monthly', 'Customers on the ring get a higher voltage'],
          answer: 'After a fault the healthy part can be fed from the other side',
          why: 'The ring is built as a loop but run open, so each half is fed from one side. After a fault, closing the open point feeds the healthy part from the other side.',
        },
      ],
      practice: [
        {
          q: 'After a fault, an MV ring has run without a backup for three days because the repair is waiting for a permit. What is the best step for operations?',
          kind: 'best',
          options: ['Wait: the customers have power again, so there is no hurry', 'Close the ring again through the damaged section, so there is a backup again', 'Give the repair priority and postpone planned work on that ring, with a plan ready for a second fault', 'Send the customers on that ring a letter about possible outages'],
          answer: 'Give the repair priority and postpone planned work on that ring, with a plan ready for a second fault',
          close: 'Wait: the customers have power again, so there is no hurry',
          why: 'Without a backup a second fault means a long outage, so the repair deserves priority and extra switching on that ring is better postponed. Customers have power again, but the risk is higher than normal. Switching in a damaged section can cause a new short circuit at once.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on outage duration. In one region, restoring customers takes on average 95 minutes; in another 40 minutes. The slow region’s manager says: “Our area is bigger.”',
        ask: 'What do you ask?',
        model: 'Let’s split the 95 minutes into steps: time to alarm, to dispatch, travel, finding the faulty section, switching. Where does the gap with the other region sit? If travel is the big part, remote switching or fault indicators in key stations may help more than more crews. If finding the section is slow, it may be missing fault indicators.',
        rubric: [
          'Breaks restoration time into steps',
          'Compares the steps between regions',
          'Links the biggest step to a specific fix such as remote switching or fault indicators',
        ],
      },
      sayIt: 'Explain to a customer service manager in 60 seconds what happens between an MV cable fault and the cable being repaired.',
      terms: [
        { term: 'Feeder', def: 'One outgoing MV cable route from a substation, with the MV stations on it.' },
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Fault indicator', def: 'Device that shows or reports whether fault current has passed it.' },
        { term: 'Reflectometer', def: 'Instrument that sends a pulse into a cable and times the echo from the fault.' },
        { term: 'Surge generator', def: 'Device that makes the fault flash over so it can be pinpointed.' },
        { term: 'KLIC notification', def: 'Mandatory notification before digging, to get the location of cables and pipes.' },
      ],
    },
    {
      id: 'eng.transformers.diagnostics',
      gist: 'Partial discharge often reveals weak spots months to years before breakdown; PD finds individual weak spots, tan delta judges the whole cable.',
      title: 'Testing cables before they fail',
      pre: [
        {
          q: 'An operator wants to know which of its old PILC cable sections are closest to failure, without digging. Which measurement gives the most direct information?',
          options: ['A visual check of the cable route from the street', 'Looking up the age of the section in the records', 'Measuring the copper resistance of the conductor', 'A partial-discharge measurement on the cable'],
          answer: 'A partial-discharge measurement on the cable',
          why: 'Partial discharge shows weak spots in the insulation, often long before a breakdown; the others say little about insulation condition.',
        },
      ],
      parts: [
        {
          id: 'pd',
          title: 'Partial discharge and offline tests',
          teach: [
            'Cable faults are expensive: hours of outage, a dig, two joints. So operators try to find the weak spots first. The main signal is partial discharge (PD), the tiny sparks inside insulation from the ageing lesson: they reveal voids, moisture or a badly made joint, often months to years before a breakdown.\n\nOffline tests disconnect the cable and energise it from a test van. A VLF test uses a very low frequency, 0.1 Hz, so a small test set can energise a long cable; damped AC is an alternative.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tandelta',
          title: 'Tan delta: the whole insulation',
          teach: [
            'Tan delta, measured during such a test, shows the dielectric losses of the whole insulation: a high or rising value points to moisture or water treeing spread along the cable, rather than one bad spot. PD testing finds and locates single weak spots; tan delta judges the cable as a whole.\n\nOffline tests need an outage and a crew, and a test at raised voltage can push a weak joint over the edge. Experts disagree on how hard to test old PILC.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'online',
          title: 'Online PD monitoring',
          teach: [
            'Online PD monitoring listens while the cable is in service. Smart Cable Guard, developed by KEMA (now DNV) and used by Dutch grid operators, puts a sensor at each end of a cable circuit. A discharge sends a pulse both ways; from the difference in arrival time the system calculates where it started.\n\nIf the pulse reaches end A first, by a time difference Δt, the source lies (L − v × Δt) / 2 from end A; L is the cable length, v about 160 m per microsecond.',
          ],
          example: {
            kind: 'faded',
            text: 'Smart Cable Guard on a 1,800 m 10 kV cable between stations A and B starts reporting PD clusters, growing over three weeks. Pulses reach A 3 microseconds before B, and the system places the source about 660 m from A. The GIS map shows a joint 650 m from A, made in 2008, of a type with five earlier failures in the region.',
            ask: 'What do you make of this report, and what do you do?',
            reveal: 'The source lies roughly 10 m from the 2008 joint, within the accuracy of the system. A growing PD cluster at a joint of a type with a failure history is a strong signal.\n\nPlan a dig and a joint replacement within weeks, with the section switched to the other side of the ring, and find where else this joint type sits for a campaign.',
          },
          ask: ['r0', 'r5'],
        },
        {
          id: 'rates',
          title: 'Fault rates and joint types',
          teach: [
            'Measurements and the outage registration together give the fault rate: faults per 100 km of cable per year, by cable type, joint type and age. Joints usually dominate. Some joint types from certain years show up again and again: a type issue, handled as a campaign, not one by one.\n\nOn site you see a test van at the station, cables disconnected from the ring main unit, and a phone call to the control room before the test voltage goes on.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'traps',
          title: 'Typical failures',
          teach: [
            'Typical failures: PD measured once and filed, without a trend; a warning location that nobody digs up to check; replacing whole routes when one joint type is the problem.\n\nA sharp question: “Of the PD warnings we followed up last year, how many showed real damage when we dug?”',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “The monitor puts the PD at 660 metres. There’s a 2008 joint at 650. That’s our candidate; we cut it out before it goes.”',
      recall: [
        {
          q: 'On a cable with PD sensors at both ends, a discharge pulse reaches end A earlier than end B. What does that tell you?',
          options: ['The source is nearer end B, the last end to hear it', 'The source is nearer end A, the more so the bigger the gap', 'The source is halfway and the gap is a measurement error', 'The pulse is a switching transient, not a discharge'],
          answer: 'The source is nearer end A, the more so the bigger the gap',
          why: 'A discharge sends a pulse both ways, and the end that hears it first is the nearest. A bigger time difference puts the source closer to end A.',
        },
        {
          q: 'Why do operators count cable faults per 100 km per year, split by cable type, joint type and age?',
          options: ['So that cable types and fleets of different length compare fairly', 'Because the cable drums are 100 km long', 'Because the regulator ACM fixes the unit for cable faults at 100 km', 'So that a fault is counted against the nearest station'],
          answer: 'So that cable types and fleets of different length compare fairly',
          hint: 'Think of comparing a short and a long network.',
          why: 'A rate per length and per year compares fleets of different size. Split by type, joint type and age it shows which joint types fail again and again, so you can run a campaign.',
        },
        {
          q: 'A cable section shows a high tan delta in a test. What does that mainly point to?',
          options: ['There is one bad joint at a known spot', 'The insulation as a whole is wet or degraded', 'A termination was fitted badly', 'The cable section is overloaded and runs too hot'],
          answer: 'The insulation as a whole is wet or degraded',
          why: 'Tan delta measures losses over the whole insulation; single weak spots are found with PD.',
        },
        {
          q: 'Why can an offline test at raised voltage be controversial on old PILC cable?',
          options: ['It can make a weak joint fail', 'It drives out moisture and makes the cable better', 'It works on XLPE, but not on paper cable', 'It needs a longer outage than the repair itself'],
          answer: 'It can make a weak joint fail',
          why: 'The raised test voltage stresses the insulation; a joint near its end may break down during the test.',
        },
        {
          q: 'Match each test to what it tells you.',
          kind: 'match',
          pairs: [
            ['Partial discharge test', 'Finds and locates single weak spots'],
            ['Tan delta', 'Judges the insulation as a whole'],
            ['VLF test', 'Energises a long cable offline with a small test set'],
            ['Online PD monitoring', 'Listens while the cable is in service'],
          ],
          why: 'PD finds single weak spots and tan delta judges the whole insulation. VLF is the way to energise a long cable offline, and online monitoring listens during service.',
        },
        {
          q: 'Put the steps in order after an online monitor reports a growing PD cluster.',
          kind: 'order',
          items: [
            'Locate the source from the arrival times at both ends',
            'Check the map for a joint at that spot and its type history',
            'Switch the section to the other side of the ring',
            'Dig and replace the joint within weeks',
          ],
          why: 'You first locate the source, then see what sits there and whether that type has failed before, and then you plan the switching and the dig before it breaks down.',
        },
        {
          q: 'An operator measures partial discharge on its old cables once a year. Which of these is a typical mistake in such a programme?',
          options: ['Measuring PD once and filing it, without a trend', 'Testing cables while they are in service', 'Digging up a cable after a warning, to check it', 'Treating a joint type that fails again and again as a campaign'],
          answer: 'Measuring PD once and filing it, without a trend',
          why: 'PD measured once and filed says little: the trend and the follow-up matter. Digging after a warning, and a campaign for a bad joint type, are the right moves.',
        },
      ],
      practice: [
        {
          q: 'The failure figures show that one joint type from 2005 to 2009 fails three times as often as the rest. What is the best approach?',
          kind: 'best',
          options: ['Replace joints of that type whenever one fails', 'Find where that joint type lies and tackle it as a campaign, in the order PD measurements give', 'Replace the cables from those years, starting with the oldest', 'Wait until the failure rate of the whole network rises'],
          answer: 'Find where that joint type lies and tackle it as a campaign, in the order PD measurements give',
          close: 'Replace joints of that type whenever one fails',
          why: 'A joint type that keeps coming back is a type problem, so you find every one and tackle them in one campaign, in order of risk. Waiting for one to fail costs an outage and an emergency job each time. Replacing whole cables is costly when the joint is the problem.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A diagnostics supplier offers to test all 3,000 km of old PILC cable in the region over five years, for €15 million. The asset manager asks whether it is worth it.',
        ask: 'What do you ask?',
        model: 'What will we do with the results: how many warnings do we expect, and do we have crews to act on them? What did earlier tests find when we dug: real damage or false alarms? Where do our faults actually come from, joints of certain types or the cable itself? Could we start with the sections with the most customers and the worst fault rate, and compare the outcome with untested sections before rolling out?',
        rubric: [
          'Asks what decisions follow and whether there is capacity to act',
          'Asks for the track record of earlier tests',
          'Proposes a targeted start based on fault data and consequence',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds how operators find weak spots in cables before they fail.',
      terms: [
        { term: 'VLF test', def: 'Offline cable test at very low frequency (0.1 Hz), so a small test set can energise a long cable.' },
        { term: 'Tan delta', def: 'Measure of the dielectric losses of a cable’s insulation as a whole; high means wet or degraded.' },
        { term: 'Online PD monitoring', def: 'Measuring partial discharge while the cable is in service, with sensors that locate the source.' },
        { term: 'Fault rate', def: 'Faults per 100 km of cable per year, by cable type, joint type or age.' },
      ],
    },
    {
      id: 'eng.transformers.rating',
      gist: 'A cable’s current rating is not a property of the cable alone: it depends on depth, soil, neighbouring cables and the load pattern.',
      title: 'How much current a cable can carry',
      pre: [
        {
          q: 'Two identical 10 kV cables carry the same current. One lies alone in moist clay, the other in dry sand next to three other loaded cables. Which runs hotter?',
          options: ['The one in moist clay, since water makes a cable warmer', 'Both the same: same cable, same current', 'The one in dry sand next to other cables', 'The one in clay, because clay holds heat in'],
          answer: 'The one in dry sand next to other cables',
          why: 'Dry sand conducts heat badly and the neighbours add heat; moist soil carries heat away well.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Rating is more than the cable',
          teach: [
            'A cable’s current rating is the current it can carry continuously without its conductor getting too hot: 90 °C for XLPE, lower for PILC, roughly 65 °C depending on design. The heat made in the conductor, I²R, must flow through the insulation and the soil to the surface.\n\nSo the rating is not a property of the cable alone. It depends on depth, soil, neighbouring cables and the load pattern. IEC 60287 gives the calculation; operators use tables based on it.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'square',
          title: 'Temperature rise and soil',
          teach: [
            'Temperature rise grows with the square of the current. If a cable reaches 90 °C at its rating with the soil at 15 °C, the rise is 75 K; at 80% of the current the rise is only 64% of that, about 48 K.\n\nThe soil is usually the biggest thermal resistance. Its soil thermal resistivity, how badly the ground conducts heat, is often taken as about 1 K·m/W for moist ground, while dry sand can reach 2.5 or more.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drying',
          title: 'Drying out and derating',
          teach: [
            'Hot cables push moisture away from themselves: drying out. The soil around the cable gets drier, conducts heat worse, and the cable gets hotter still. That is why designs assume a worse soil value close to the cable.\n\nIf the soil dominates, the rating scales roughly with the square root of 1 / thermal resistivity: going from 1.0 to 1.5 K·m/W cuts it by about 18%. Each crossing with another cable or a heat pipe, or a stretch laid deeper, gets a derating factor.',
          ],
          example: {
            kind: 'faded',
            text: 'A 10 kV XLPE cable is rated 300 A in the standard table, which assumes soil at 1.0 K·m/W. For 120 m it runs through a dry sandy embankment next to a district heating pipe; a soil survey finds about 1.5 K·m/W there, and the heat pipe brings a derating factor of 0.9. On that stretch the drier soil brings the table value down to about 245 A, and the heat pipe on top of that to about 220 A. A customer asks for 30 A more on this feeder, which already peaks at 230 A.',
            ask: 'Can the 30 A be connected, and what do you propose?',
            reveal: 'The weakest 120 m sets the route rating at about 220 A, while the feeder already peaks at 230 A: it may already run too hot at peak.\n\nSo no extra 30 A without action. Options: better backfill or a new piece of cable on that stretch, a DTS fibre to check whether the assumptions are too pessimistic, or a non-firm offer to the customer.',
          },
          ask: ['r2', 'r4'],
        },
        {
          id: 'dynamic',
          title: 'Dynamic rating and DTS',
          teach: [
            'A cable also heats and cools slowly, like a transformer, so short peaks are fine. Dynamic rating uses real load and temperature to allow more than the fixed table rating most of the time. DTS, distributed temperature sensing, sends laser light through an optical fibre laid with the cable and measures the temperature every metre along it.\n\nExperts argue: dynamic rating buys capacity cheaply where congestion bites, but needs monitoring, trust in models and a control room that acts when limits come close.',
          ],
          ask: ['r3'],
        },
        {
          id: 'weak',
          title: 'The weakest metre',
          teach: [
            'Typical failures: a cable that was fine for 30 years fails after a district heating pipe is laid beside it; a crossing nobody modelled; a route under new asphalt where the soil dries out. The weakest metre sets the rating of the whole route.\n\nA sharp question: “Where on this route is the hot spot, and is that based on measurement or on assumption?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The table says 300 amps, but that stretch by the heat pipe is the real limit. Get a fibre in, or replace those 120 metres.”',
      recall: [
        {
          q: 'Which of these does NOT lower the current rating of a cable route?',
          options: ['Moist soil with a low thermal resistivity', 'A district heating pipe laid next to the route', 'The soil around the cable drying out', 'A stretch laid deeper than the rest of the route'],
          answer: 'Moist soil with a low thermal resistivity',
          why: 'Moist soil, about 1 K·m/W, carries heat away better than dry sand at 2.5 or more. A heat pipe, drying out and a deeper stretch all lower the rating.',
        },
        {
          q: 'A cable runs at 70% of its rated current. How does its temperature rise above the soil compare with the rise at full rated current?',
          options: ['About half of it, because the rise follows the square of the current', 'About 70% of it, because the rise follows the current', 'About 30% of it, because the soil takes up the rest', 'The same, because the soil sets the temperature'],
          answer: 'About half of it, because the rise follows the square of the current',
          hint: 'The rise follows the square of the current.',
          why: 'The temperature rise grows with the square of the current, and 0.7 squared is about 0.5, so 70% of the current gives about half the rise.',
        },
        {
          q: 'A heavily loaded cable lies in sand. In a long dry summer drying out occurs around the cable. What is that?',
          options: ['Moisture leaving the cable’s own insulation', 'Heat pushing moisture away from the cable', 'Water draining off after the trench is filled', 'Oil leaking out of an old PILC cable'],
          answer: 'Heat pushing moisture away from the cable',
          why: 'The dried soil conducts heat worse, so the cable gets hotter still.',
        },
        {
          q: 'A grid operator runs a fibre for DTS alongside a heavily loaded MV route. What does DTS add to the route?',
          options: ['A temperature reading every metre', 'A partial-discharge measurement along the route', 'Automatic switching when it overheats', 'A second, parallel cable for backup'],
          answer: 'A temperature reading every metre',
          why: 'An optical fibre along the cable measures temperature along its whole length, so the real hot spot is known.',
        },
        {
          q: 'Match each factor to its effect on a cable’s rating.',
          kind: 'match',
          pairs: [
            ['Dry sandy soil', 'Conducts heat badly, so a lower rating'],
            ['Moist soil', 'Carries heat away, so a higher rating'],
            ['Heat pipe or cable alongside', 'Needs a derating factor'],
            ['DTS fibre', 'Shows the temperature every metre'],
          ],
          why: 'Soil and neighbours decide how well the heat leaves the cable. A DTS fibre does not change the rating itself, but it shows the real temperature so you can check the assumptions.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'The ___ metre sets the rating of the whole route.',
          accept: ['weakest'],
          choices: ['weakest', 'deepest', 'newest', 'longest'],
          why: 'The hottest stretch limits the route: one dry stretch, a crossing or a heat pipe lowers the rating of the whole route.',
        },
      ],
      practice: [
        {
          q: 'A customer asks whether a “300 A” cable can carry 300 A on his new route too. What is the best answer?',
          kind: 'best',
          options: ['Yes, as long as the conductor stays below 90 °C', 'Yes, the rating belongs to the cable and is the same everywhere', 'No, in practice a cable carries at most half its table value', 'That depends on how it lies: depth, soil and nearby cables set the rating'],
          answer: 'That depends on how it lies: depth, soil and nearby cables set the rating',
          close: 'Yes, as long as the conductor stays below 90 °C',
          why: 'The 300 A holds for the table’s assumptions. On the real route, depth, soil and nearby cables decide how well the heat gets away, and so at which current the conductor reaches 90 °C. The 90 °C limit is right, but does not yet say which current goes with it.',
        },
      ],
      situation: {
        scene: 'You’re in a congestion team at a regional grid operator. An engineer proposes dynamic rating with DTS on ten congested MV cable routes to free up 10 to 15% capacity, instead of laying new cables that will take four years.',
        ask: 'What do you ask?',
        model: 'Where is the hot spot on each route, and is it measured or assumed? How much capacity would DTS free in practice, in summer and in winter? Who in the control room acts when a cable approaches its limit, and with what: switching, or curtailing flexible customers? And does this delay the new cables, or bridge the four years until they come?',
        rubric: [
          'Asks for the hot spots and the basis of the current rating',
          'Asks who acts on the measurements and how',
          'Positions dynamic rating as a bridge, not a replacement for reinforcement',
        ],
      },
      sayIt: 'Explain to a congestion manager in 60 seconds why the same cable can carry more current in one place than in another.',
      terms: [
        { term: 'Current rating', def: 'The current a cable can carry continuously without its conductor getting too hot; it depends on soil, depth and neighbours.' },
        { term: 'Soil thermal resistivity', def: 'How badly the ground conducts heat, in K·m/W; about 1 for moist soil, 2.5 or more for dry sand.' },
        { term: 'Drying out', def: 'A hot cable pushing moisture out of the soil around it, so the soil insulates more and the cable gets hotter.' },
        { term: 'Derating factor', def: 'Factor below 1 on the rating for heat from crossings, neighbouring cables or extra depth.' },
        { term: 'Dynamic rating', def: 'Allowing load on real temperature and load data instead of a fixed table rating.' },
        { term: 'DTS', def: 'Distributed temperature sensing: an optical fibre along the cable that measures temperature every metre.' },
      ],
    },
    // Topic: Connections, standards and supply
    {
      id: 'eng.transformers.connections',
      gist: 'A new connection takes five steps, and lead time is mostly waiting, not the work itself, often just one or two days on site.',
      title: 'What a new connection takes',
      pre: [
        {
          q: 'For a typical new business connection, which phase most often takes the longest?',
          options: ['The digging, cable laying and connecting on site', 'Handling the request and checking the paperwork', 'Work preparation: permits, materials, planning', 'Installing and commissioning the meter'],
          answer: 'Work preparation: permits, materials, planning',
          why: 'The work in the street often takes days; permits, coordination and materials can take months.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Five steps to a connection',
          teach: [
            'A new connection goes through five steps. Request: the customer applies, for small connections usually online. Capacity check: the operator checks whether the grid has room; in congested areas, where the grid is full, the request may wait in a queue.\n\nDesign: the route, the cable, and whether a new secondary substation or an MV connection is needed. Work preparation: permits, digging maps, materials, crew planning. Execution: digging, laying cable, joints, connecting, the meter and putting it into service.',
          ],
          ask: ['r4'],
        },
        {
          id: 'size',
          title: 'Size decides the route',
          teach: [
            'Size decides the route. Small consumption, connections up to 3 × 80 A (three phases of 80 A, about 55 kVA), goes on the LV cable in the street. Larger ones get a heavy LV cable straight from the secondary substation.\n\nAbove roughly a few hundred kVA, the customer usually gets an MV connection with an MV room: a space in or next to the customer’s building with the operator’s MV switchgear. That takes much more design and coordination.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'wait',
          title: 'Where the lead time goes',
          teach: [
            'The work itself is short, often one or two days on site. The lead time, the calendar time from request to a working connection, is mostly waiting: for the capacity check, a digging permit from the municipality, materials, or a free crew. Rework, when the design does not match the street, adds weeks.\n\nWork preparation is where much of that lead time sits. One missing permit or a transformer that is not in stock stops the job (see Buying transformers for delivery times).',
          ],
          example: {
            kind: 'worked',
            text: 'A supermarket requests a connection of 3 × 250 A. Request handling: 2 weeks. Capacity check: 1 week, there is room in the secondary substation.\n\nDesign: 3 weeks, a new LV cable of 180 m from the station. Work preparation: 8 weeks, mainly the municipal permit to dig under a cycle path.\n\nExecution: planned 4 weeks out, 2 days on site. Total: 2 + 1 + 3 + 8 + 4 = 18 weeks, for 2 days of work in the street. Requesting the permit during design would have saved up to 3 weeks.',
          },
          ask: ['r0'],
        },
        {
          id: 'terms',
          title: 'Connection terms',
          teach: [
            'The connection term is the time the operator has to deliver. The fixed term of 18 weeks was dropped in February 2025; the Energy Act, which replaced the Electricity Act 1998 on 1 January 2026, only asks for a “reasonable term”, and congestion can justify more.\n\nLarge connections have ACM terms since 1 January 2025, now in the Electricity System Code (until 21 February 2026 the Grid Code): 26 weeks for simple jobs, 52 for medium ones, plus a capped regional wait; complex ones get a custom term.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'improve',
          title: 'What to improve first',
          teach: [
            'That makes work preparation a natural target for improvement: standard packages, permits requested during design, and a site check before the crew arrives.\n\nTypical failures: a design made from old maps, a permit requested only when everything else is ready, a crew that finds the route blocked. A sharp question: “Of all the weeks this connection took, in how many was anyone actually working on it?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “The crew is there two days. It’s the eighteen weeks around it we need to talk about.”',
      recall: [
        {
          q: 'Request 2 weeks, design 3 weeks, work preparation 8 weeks, waiting for a crew 4 weeks, one after the other. What is the total lead time, in weeks?',
          number: 17,
          tolerance: 0.5,
          unit: 'weeks',
          hint: 'The steps run one after the other, so add up their weeks.',
          why: '2 + 3 + 8 + 4 = 17 weeks.',
        },
        {
          q: 'How does a small connection up to 3 × 80 A usually connect?',
          options: ['Straight onto the MV ring in the street', 'To the LV cable in the street', 'To its own small transformer on site', 'To the TenneT high-voltage grid'],
          answer: 'To the LV cable in the street',
          why: 'Small connections hang on the local LV network.',
        },
        {
          q: 'What does a large customer of several hundred kVA or more usually get?',
          options: ['A standard 3 × 25 A house connection, like a home', 'Two or three 3 × 80 A connections side by side', 'A direct connection to the 150 kV grid of TenneT', 'An MV connection with its own station or MV room'],
          answer: 'An MV connection with its own station or MV room',
          why: 'Above a few hundred kVA, LV cables become impractical.',
        },
        {
          q: 'Which measure most often shortens connection lead times?',
          options: ['Requesting permits earlier, in parallel with design', 'Hiring more field crews to dig and lay the cable faster', 'Using a thicker cable than the design asks for', 'Asking the customer to accept a later date'],
          answer: 'Requesting permits earlier, in parallel with design',
          why: 'Waiting for permits is often the longest step; doing it in parallel removes weeks.',
        },
        {
          q: 'Put the five steps of a new connection in order.',
          kind: 'order',
          items: [
            'Request',
            'Capacity check',
            'Design',
            'Work preparation',
            'Execution',
          ],
          why: 'The customer requests, the operator checks capacity, designs the route, prepares the work with permits and materials, and then the crew executes it.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Connection term', 'The time the operator has to deliver'],
            ['Lead time', 'Calendar time from request to a working connection'],
            ['26 weeks', 'ACM term for a simple large connection'],
            ['52 weeks', 'ACM term for a medium large connection'],
          ],
          why: 'The term is what the operator has, the lead time what the customer sees. Large connections have ACM terms of 26 weeks for simple jobs and 52 for medium ones, plus a capped regional wait.',
        },
      ],
      practice: [
        {
          q: 'A customer with a small business connection says the grid operator must legally deliver within 18 weeks. What is the best answer?',
          kind: 'best',
          options: ['That still holds for small connections; large connections now have ACM terms', 'That fixed term was dropped in 2025; the law now asks for a reasonable term, and with congestion it may take longer', 'That is right: 18 weeks applies to small and large connections', 'The grid operator no longer has any term to meet'],
          answer: 'That fixed term was dropped in 2025; the law now asks for a reasonable term, and with congestion it may take longer',
          close: 'That still holds for small connections; large connections now have ACM terms',
          why: 'The fixed legal term of 18 weeks was dropped in February 2025. For small connections the law now asks for a reasonable term; large connections have the ACM terms of 26 and 52 weeks. So there is still a term, just not a fixed one.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A manager wants to shorten connection lead times and proposes hiring 20 extra field technicians.',
        ask: 'What do you ask?',
        model: 'Where does the lead time actually sit? If a connection takes 20 weeks and the crew is on site for two days, more technicians shorten only the waiting for a crew. Can we take 30 recent jobs and map the weeks per step: request, capacity check, design, work preparation, execution? Then we know whether the bottleneck is in the field or in the office.',
        rubric: [
          'Compares on-site time with total lead time',
          'Proposes mapping weeks per step on real jobs',
          'Checks whether the bottleneck is field capacity or preparation',
        ],
      },
      sayIt: 'Explain to a business customer in 60 seconds why their connection takes months while the work takes two days.',
      terms: [
        { term: 'Capacity check', def: 'Check whether the grid has room for a new connection; in congested areas the request may wait.' },
        { term: 'Work preparation', def: 'Permits, maps, materials and planning before execution.' },
        { term: 'Lead time', def: 'Calendar time from request to working connection, waiting included.' },
        { term: 'Connection term', def: 'The time an operator has to deliver a connection: by law a “reasonable term”; the fixed 18 weeks was dropped in 2025.' },
        { term: 'Small consumption', def: 'Connections up to 3 × 80 A, on the LV cable in the street.' },
        { term: 'MV room', def: 'A room with MV equipment, often in a building or at a large customer.' },
      ],
    },
    {
      id: 'eng.transformers.standard',
      gist: 'Grid operators standardise stations, connections and procurement to do more jobs with less engineering; the price is sometimes oversizing.',
      title: 'Standardisation',
      pre: [
        {
          q: 'A grid operator switches from custom-designed secondary substations to a few standard types. What is usually the biggest gain?',
          options: ['Faster design, purchasing and building at volume', 'The station is better tuned to its own location', 'Fewer customers need a new connection', 'Transformers last longer because they run cooler'],
          answer: 'Faster design, purchasing and building at volume',
          why: 'Standard designs remove design hours, allow bulk orders and make the work routine.',
        },
      ],
      parts: [
        {
          id: 'catalogue',
          title: 'A catalogue instead of a design',
          teach: [
            'With more work than people, Dutch grid operators such as Enexis, Liander and Stedin standardise. A standard secondary substation is a prefab kiosk, a small concrete or steel housing, with fixed MV switchgear, a transformer of 400 or 630 kVA and a standard LV rack, the frame with the fuses for the street cables.\n\nInstead of designing each station, the designer picks a type from a catalogue.',
          ],
          ask: ['r6'],
        },
        {
          id: 'sizes',
          title: 'Standard connections',
          teach: [
            'Connections are standardised too: a fixed set of sizes for small connections (3 × 25 A, 3 × 35 A, up to 3 × 80 A) and standard designs for MV customer connections.\n\nThe more jobs follow a standard, the less engineering each one needs and the fewer surprises there are on site. Technicians learn one way of working, and spare parts fit everywhere.',
          ],
          ask: ['r5'],
        },
        {
          id: 'buying',
          title: 'Framework agreements and series',
          teach: [
            'Purchasing changes with it. Operators sign framework agreements: multi-year contracts with fixed specifications and prices, under which they order volumes as needed.\n\nOperators also align specifications with each other, so suppliers can switch to series production: making the same product in large runs. That shortens delivery times and cuts errors. Since about 2021, transformer delivery times have often stretched to a year or more, so predictable volumes matter.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'cost',
          title: 'The price of a standard',
          teach: [
            'The cost is oversizing: a standard is sometimes larger or more expensive than a custom design for one location, for example 630 kVA where 400 would do today. Across hundreds of jobs that is usually worth it, and the spare capacity often gets used once heat pumps and cars arrive.\n\nExperts argue about how few types are enough: too few and you oversize everywhere, too many and the standard stops being one.',
          ],
          example: {
            kind: 'worked',
            text: 'An operator builds 300 new secondary substations a year. A custom design takes about 40 engineering hours; with a standard type it takes about 8 hours to choose and adapt. The saving is about 9,600 hours a year, roughly six full-time designers.\n\nStandard transformers ordered in yearly volumes also arrive faster. The trade-off: in some places a 630 kVA standard station is placed where 400 kVA would have done, which also leaves room for future heat pumps and cars.',
          },
          ask: ['r1', 'r0'],
        },
        {
          id: 'discipline',
          title: 'Discipline and exceptions',
          teach: [
            'The hard part is discipline. Every exception (“this case is special”) brings back design hours and stock problems. A good standard has an exception process: a fixed way to request, approve and record a deviation, with its reason.\n\nA sharp question: “What share of last year’s jobs used the standard without changes?”',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Just put a standard 630 in. It’s faster to build, and in five years you’ll need it anyway.”',
      recall: [
        {
          q: 'An operator designs 250 stations a year. A standard saves 30 design hours per station. How many design hours a year are saved?',
          number: 7500,
          tolerance: 10,
          unit: 'h',
          hint: 'Multiply the number of stations by the hours saved per station.',
          why: '250 × 30 = 7,500 hours.',
        },
        {
          q: 'What is the main downside of standard stations?',
          options: ['They cost more to maintain than custom stations', 'Here and there they are bigger than needed', 'They need more design hours per station', 'The regulator ACM does not allow them'],
          answer: 'Here and there they are bigger than needed',
          why: 'A standard fits most cases well, but not every case perfectly; some places get more capacity than they need today.',
        },
        {
          q: 'Why do grid operators align specifications with each other?',
          options: ['Because the law requires a single supplier', 'Because the regulator prescribes identical specifications', 'So suppliers can make them in series, faster', 'So they can share field technicians and vans'],
          answer: 'So suppliers can make them in series, faster',
          why: 'Shared specifications give suppliers larger, predictable volumes.',
        },
        {
          q: 'What most often undermines a standard?',
          options: ['Too few types in the catalogue to choose from', 'Suppliers that change their product without notice', 'Bad weather that delays building on site', 'Many exceptions with no clear process'],
          answer: 'Many exceptions with no clear process',
          why: 'Each exception brings back custom design and stock problems.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Prefab kiosk', 'Small concrete or steel housing built as a standard type'],
            ['Framework agreement', 'Multi-year contract with fixed specifications and prices'],
            ['Series production', 'Making the same product in large runs'],
            ['Exception process', 'Fixed way to request, approve and record a deviation'],
          ],
          why: 'A standard works through a catalogue of prefab kiosks, framework agreements that give suppliers predictable volumes for series production, and an exception process that keeps deviations under control.',
        },
        {
          q: 'What does a standard bring? Tick all that apply.',
          kind: 'all',
          options: ['Less engineering per job', 'Fewer surprises on site', 'Technicians who learn one way of working', 'Spare parts that fit in many places', 'No need for exception rules'],
          answers: ['Less engineering per job', 'Fewer surprises on site', 'Technicians who learn one way of working', 'Spare parts that fit in many places'],
          why: 'The more jobs follow a standard, the less engineering each one needs and the fewer surprises there are on site. Technicians learn one way of working and parts fit. The standard still needs an exception process.',
        },
        {
          q: 'A designer starts on a new secondary substation. What does a standard change for that designer?',
          options: ['They pick a type from a catalogue instead of designing the station', 'They design the station but use a standard cable', 'They order the transformer first and design afterwards', 'They copy the nearest existing station on the map'],
          answer: 'They pick a type from a catalogue instead of designing the station',
          why: 'With a standard the designer picks a prefab type from a catalogue, so each station takes hours to choose and adapt instead of a full design.',
        },
      ],
      practice: [
        {
          q: 'A project lead asks for a smaller station than the standard for a cramped city-centre site. What is the best response?',
          kind: 'best',
          options: ['Approve it: city centres are special, so the standard does not apply there', 'Refuse: a standard allows no deviations', 'Have the deviation requested through the exception process, with the reason, so it is approved and recorded', 'Let the fitters work out a fitting solution on site'],
          answer: 'Have the deviation requested through the exception process, with the reason, so it is approved and recorded',
          close: 'Approve it: city centres are special, so the standard does not apply there',
          why: 'A cramped site can be a real exception, but it goes through the process: request, approve and record it with the reason. That keeps visible how often the standard does not fit. Without a process every city centre becomes a custom design.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on standardising MV customer connections. Designers say: “Every customer is different, a standard won’t work.”',
        ask: 'How do you respond?',
        model: 'Let’s look at the last 50 MV connections: how many were really different, and how many were variants of three or four types? If 80% fit a few standards, we design those once and spend the designers’ time on the 20% that are truly special. Can we set up a simple exception process, so “this one is different” is a choice with a reason?',
        rubric: [
          'Tests the claim with data on recent jobs',
          'Focuses the standard on the majority of cases',
          'Proposes a clear exception process',
        ],
      },
      sayIt: 'Explain to a designer in 60 seconds why standardising saves time even if each standard is not perfect for every case.',
      terms: [
        { term: 'Standard secondary substation', def: 'A prefab station type with fixed MV switchgear, transformer size and LV rack, picked from a catalogue.' },
        { term: 'Framework agreement', def: 'Multi-year contract with fixed specifications and prices, under which volumes are ordered as needed.' },
        { term: 'Series production', def: 'Making the same product in large runs, which shortens supplier delivery times.' },
        { term: 'Oversizing', def: 'Placing more capacity than a location needs today, the price of a standard.' },
        { term: 'Exception process', def: 'A fixed way to request, approve and record deviations from the standard.' },
      ],
    },
    {
      id: 'eng.transformers.procurement',
      gist: 'Grid operators like Enexis weigh more than price when buying transformers, including losses, supply chain and total cost of ownership, and spread risk across suppliers.',
      title: 'Buying transformers: specification, tender and delivery',
      pre: [
        {
          q: 'In 2026 Enexis picked five suppliers from several countries for its yearly need of about 2,700 distribution transformers. What is the main reason to use several suppliers rather than only the cheapest?',
          options: ['EU law forbids a single supplier for utilities', 'Several suppliers push the price down by themselves', 'No supplier makes the full range of transformers', 'It spreads the risk of late deliveries'],
          answer: 'It spreads the risk of late deliveries',
          why: 'With several factories in several countries, one supplier’s problem does not stop all projects; Enexis named delivery reliability as a reason.',
        },
      ],
      parts: [
        {
          id: 'spec',
          title: 'Specification and EU tender',
          teach: [
            'Grid operators buy distribution transformers by the thousand; Enexis alone expects to add about 2,700 a year. The process starts with a technical specification: ratings, voltages, losses, noise, tank, oil, tests and documents, often aligned between Dutch operators so suppliers can build in series.\n\nGrid operators count as utilities, so purchases above the EU threshold go through a European tender under the Utilities Directive (2014/25/EU), which the Dutch Public Procurement Act 2012 puts into national law.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Award criteria and multi-sourcing',
          teach: [
            'Award criteria go beyond price. In its 2026 tender Enexis weighed energy losses, sustainability and material use, the supply chain, control and traceability, and total cost of ownership. Of 17 parties that registered, it chose five suppliers in several countries: multi-sourcing, to spread the risk of late or failed deliveries.\n\nThe losses are priced with A and B values as in the losses lesson; materials and recyclability are a newer criterion.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'fat',
          title: 'Factory tests and the FAT',
          teach: [
            'Before delivery, each unit passes routine tests in the factory under IEC 60076-1: winding resistance, ratio and vector group, short-circuit impedance and load losses, no-load losses and current, and dielectric tests. In a factory acceptance test (FAT) the buyer witnesses such tests, for a first unit or a sample. Type tests, such as the temperature-rise test, are done once per design.\n\nMeasured losses above the guaranteed values can bring a penalty, or rejection if Ecodesign limits are missed.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'delivery',
          title: 'Delivery times',
          teach: [
            'The delivery time, from order to unit on site, rose sharply after 2021: at the 2023–2024 peak often a year or more for distribution transformers, and two to four years for large power transformers. Electrical steel, copper and test-bay capacity were the bottlenecks. Figures move every year, so ask suppliers, not old reports.\n\nIt works like the lead time of a spare part in Reliability and asset strategy: the longer it is, the more units sit in the pipeline and the earlier you must order.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator installs about 50 distribution transformers a week. The confirmed delivery time is 52 weeks. One of its four suppliers, which normally delivers a quarter of the volume, announces that its factory will deliver nothing for 10 weeks after a fire. The warehouse holds 300 units. To keep up, about 2,600 units are always on order, 52 weeks of use; the gap from the fire is about 125 units.',
            ask: 'Is the stock enough, and what can the operator do?',
            reveal: 'The 300 in stock cover the gap of about 125 but leave little for faults. Options: extra call-offs from the other three suppliers under their framework agreements, delaying non-urgent replacements in favour of new connections, and pooling units across regions. Afterwards, check whether four suppliers and 300 units are enough buffer.',
          },
          ask: ['r0'],
        },
        {
          id: 'prices',
          title: 'Price clauses and failures',
          teach: [
            'Price clauses matter too: copper and electrical steel prices move, so contracts often index them (see material index clauses in Cost engineering). Experts argue between one large contract for low prices and several smaller ones for resilience.\n\nTypical failures: a specification that differs slightly per region, killing series production; no capacity reserved at the supplier; a FAT skipped under time pressure. A sharp question: “How many units are on order now, and what are their confirmed delivery dates?”',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “The design’s ready, the crew’s booked, and the transformer is 40 weeks out. We should have called it off last spring.”',
      recall: [
        {
          q: 'Delivery times rise from 30 to 52 weeks while the weekly use stays the same. What happens to the number of units that must be on order?',
          options: ['It rises in step with the delivery time: more weeks of use are on order', 'It stays the same, because the use per week is unchanged', 'It falls, because suppliers plan better with a long delivery time', 'It rises with the square of the delivery time'],
          answer: 'It rises in step with the delivery time: more weeks of use are on order',
          hint: 'The pipeline holds as many weeks of use as the delivery time.',
          why: 'Units in the pipeline equal the weekly use times the delivery time, so a longer delivery time means proportionally more units on order, and ordering earlier.',
        },
        {
          q: 'A grid operator wants to see for itself, before delivery, that a produced transformer meets the contract. Which test is the factory acceptance test (FAT)?',
          options: ['Tests on the finished unit, watched by the buyer', 'A type test that is done once per design', 'A field test after the unit is installed on site', 'The check that a tender meets EU rules'],
          answer: 'Tests on the finished unit, watched by the buyer',
          why: 'The buyer witnesses routine tests, such as losses and ratio, before the unit leaves the factory.',
        },
        {
          q: 'Which EU rules apply when a Dutch grid operator tenders transformers above the threshold?',
          options: ['The Utilities Directive (2014/25/EU)', 'The Ecodesign Regulation for losses', 'No EU rules: grid operators buy freely', 'The Machinery Regulation for equipment'],
          answer: 'The Utilities Directive (2014/25/EU)',
          why: 'Grid operators are utilities; above the threshold they must tender under the Utilities Directive. Ecodesign sets the loss limits, not the procedure.',
        },
        {
          q: 'In a framework contract, why do buyers often index copper and steel prices?',
          options: ['The law requires a fixed price for metals', 'They move a lot over a multi-year contract', 'It makes the transformers more efficient in use', 'The supplier then has to deliver faster'],
          answer: 'They move a lot over a multi-year contract',
          why: 'An index clause shares the price risk, so suppliers need not add a large margin for it.',
        },
        {
          q: 'Put the stages of buying distribution transformers in order.',
          kind: 'order',
          items: [
            'Technical specification, aligned between operators',
            'European tender and award on several criteria',
            'Framework agreement and orders in volumes',
            'Factory acceptance test, watched by the buyer',
            'Delivery to site',
          ],
          why: 'The specification comes first and is aligned so suppliers can build in series. The tender awards on more than price, the framework agreement sets the orders, and the factory tests come before the unit leaves.',
        },
        {
          q: 'Match each test to what it is.',
          kind: 'match',
          pairs: [
            ['Routine test', 'Done on each unit in the factory, such as losses and ratio'],
            ['Type test', 'Done once per design, such as the temperature-rise test'],
            ['FAT', 'Routine tests that the buyer witnesses, for a first unit or a sample'],
            ['Losses above the guarantee', 'Can bring a penalty, or rejection above the Ecodesign limits'],
          ],
          why: 'Routine tests run on each unit, type tests once per design, and in a FAT the buyer is present. Measured losses above the guaranteed values have consequences in the contract.',
        },
      ],
      practice: [
        {
          q: 'In a tender, one supplier is 8% cheaper than the rest and can deliver the whole volume. What is the best choice?',
          kind: 'best',
          options: ['Award to several suppliers, even at a slightly higher price, so one late factory does not stop all the work', 'Award to the cheapest, with a firm penalty clause for late delivery', 'Award to the cheapest supplier, since 8% on thousands of transformers saves millions', 'Re-tender until the suppliers’ prices are closer together'],
          answer: 'Award to several suppliers, even at a slightly higher price, so one late factory does not stop all the work',
          close: 'Award to the cheapest, with a firm penalty clause for late delivery',
          why: 'With delivery times of a year or more, one fire or strike at a single supplier can hold up hundreds of connections. A penalty clause gives money back, not transformers. Multi-sourcing costs a little more and spreads that risk.',
        },
      ],
      situation: {
        scene: 'You’re in a steering group at a regional grid operator. Connection projects stall because transformers arrive late. A manager proposes moving all orders to the one supplier that currently quotes the shortest delivery time.',
        ask: 'What do you say?',
        model: 'Today’s shortest quote may not hold once all our volume moves there, and a single supplier puts every project at risk if that factory has a problem. Can we compare confirmed and actual delivery dates per supplier, our pipeline against our weekly need, and whether we order early enough? Extra call-offs from the best performers within our framework agreements, and a pooled buffer, may help more than putting everything in one basket.',
        rubric: [
          'Points out the risk of a single supplier',
          'Asks for delivery performance and pipeline against need',
          'Proposes earlier ordering, call-offs and a buffer',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why a transformer can take a year to arrive and what the grid operator does about it.',
      terms: [
        { term: 'Technical specification', def: 'The buyer’s document with ratings, losses, tests and other requirements every offer must meet.' },
        { term: 'Utilities Directive', def: 'EU Directive 2014/25/EU for purchasing by utilities such as grid operators; above a threshold a European tender is required.' },
        { term: 'Factory acceptance test', def: 'FAT: the buyer witnesses tests at the factory before delivery.' },
        { term: 'Multi-sourcing', def: 'Buying the same product from several suppliers to spread delivery risk.' },
        { term: 'Delivery time', def: 'The time from placing an order to having the parts; longer lead times need more stock.' },
      ],
    },
    {
      id: 'eng.transformers.wave',
      gist: 'The replacement wave and the expansion arrive together; spread work by risk rather than age alone, and bundle where one job solves both.',
      title: 'The replacement wave and the build-out',
      pre: [
        {
          q: 'Many Dutch secondary substations were built in the 1960s and 1970s. Why is that a planning problem now, beyond age itself?',
          options: ['Their permits expire in the same years', 'They were built for a different grid voltage', 'Their transformers contain no oil', 'Many reach end of life in the same years'],
          answer: 'Many reach end of life in the same years',
          why: 'A hump in the age profile means a hump in replacements, on top of the build-out for the energy transition.',
        },
      ],
      parts: [
        {
          id: 'waves',
          title: 'Two waves at once',
          teach: [
            'Dutch grid operators face two waves at once. The replacement wave: much of the grid was built in the 1960s and 1970s, so the age profile, how many assets were installed in each year, has a big hump that is now 50 to 60 years old. And the build-out: the grid operators’ joint infrastructure outlook of 2023 (II3050) estimated that about 50,000 new transformer stations and 100,000 km of cable are needed by 2050, depending on the scenario.\n\nBoth draw on the same people, transformers and street space.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundling and reuse',
          teach: [
            'Replacing by age alone would mean thousands of units in the same few years. Health index and loading data (see the condition topic) spread the work by risk. The biggest lever is bundling: where a street needs reinforcement anyway, replace the oldest station with a bigger standard one, so one job solves both.\n\nIt works the other way too: a transformer removed for upsizing that is still healthy can be reused elsewhere, which can save up to a year of delivery time.',
          ],
          example: {
            kind: 'faded',
            text: 'An operator has 40,000 secondary substations. It plans to replace about 600 a year on condition, and must build about 1,800 new or upsized stations a year for reinforcement and new connections. One crew builds or replaces about three stations a week, over 46 working weeks. Together that is about 2,400 jobs a year; one crew does about 138, so the plan needs roughly 18 crews. A study shows that 30% of the stations due for replacement sit in streets that also need reinforcement within five years.',
            ask: 'What does bundling bring, and what is the harder question behind this plan?',
            reveal: 'Bundling: 30% of the 600 replacements, about 180, can be done as part of reinforcement jobs. That removes about 180 jobs, a little over one crew, and gives those streets a bigger station once instead of twice. The harder question is whether 18 crews exist at all, so standard designs and training count as much as the budget.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'capacity',
          title: 'Capacity is the real limit',
          teach: [
            'Capacity is the real limit: crews, engineers, permits and switching slots, not only money. The regulator ACM has warned that operators will not manage to carry out all planned investments on time.\n\nOperators answer with standard stations and connections, framework agreements, prefab and modular builds, training their own technicians, and digital planning. Social prioritisation, the rules on which connection requests go first, is covered in Grid operations and assets.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'materials',
          title: 'Ester and refurbishment',
          teach: [
            'Material choices change too. Natural ester, a transformer liquid made from vegetable oils, is biodegradable and has a fire point above 300 °C, so it is safer near buildings, and paper in ester ages more slowly. It costs more and behaves differently in the cold.\n\nRefurbishment of a large substation transformer, drying, new gaskets and oil treatment, can add a decade or more where the paper is still good (check its DP); for sealed distribution units it rarely pays.',
          ],
          ask: ['r3'],
        },
        {
          id: 'speed',
          title: 'Speed against quality',
          teach: [
            'Experts argue about speed versus quality: building fast with less experienced crews may create the joint and station failures of 2040. Another debate: build ahead of demand, or wait for firm requests and risk new congestion.\n\nA sharp question: “What share of next year’s replacements is bundled with reinforcement, and what does that number say about our planning?”',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t replace that 1972 station like for like. The street needs reinforcing in three years; put the 630 in now.”',
      recall: [
        {
          q: 'An operator has thousands of secondary substations built in the 1960s and 1970s. Why is replacing the fleet size divided by the average life each year not enough?',
          options: ['The age profile has a hump, so many units come due in the same few years', 'Stations built in the 1960s and 1970s last longer than newer ones', 'The law forces replacement of a station at 50 years', 'New stations wear out sooner, so the average lifetime is falling'],
          answer: 'The age profile has a hump, so many units come due in the same few years',
          hint: 'Look at how many assets were installed in each year.',
          why: 'In a steady state you replace the fleet size divided by the average life each year, but the age profile has a big hump from the 1960s and 1970s, so far more units come due in some years than the average.',
        },
        {
          q: 'What usually limits a replacement and build-out programme the most?',
          options: ['The lack of standard designs for stations and connections', 'The speed at which transformers wear out in the field', 'The regulator’s refusal to approve the investments', 'Crews, engineers, permits and switching slots'],
          answer: 'Crews, engineers, permits and switching slots',
          why: 'Capacity is the real limit: crews, engineers, permits and switching slots, not only money. Operators already work with standard stations and connections.',
        },
        {
          q: 'A grid operator wants to make its replacement programme for old stations cheaper by bundling. What is bundling in such a programme?',
          options: ['Ordering transformers in bundles of ten', 'Replacing and reinforcing in one single job', 'Replacing the stations of one age group in a single year', 'Grouping outages so customers get one letter'],
          answer: 'Replacing and reinforcing in one single job',
          why: 'Where a street needs reinforcement, the old station is replaced by a bigger one in the same job: one dig, one outage.',
        },
        {
          q: 'For a transformer in or next to a building, a grid operator chooses natural ester instead of mineral oil. Why?',
          options: ['It burns less easily and is biodegradable', 'It is cheaper than mineral oil', 'It needs no steel tank around the windings', 'It conducts heat less than mineral oil'],
          answer: 'It burns less easily and is biodegradable',
          why: 'Its fire point is above 300 °C and it breaks down in soil, which lowers fire and pollution risk.',
        },
        {
          q: 'Match each measure to how it helps the build-out.',
          kind: 'match',
          pairs: [
            ['Standard stations and connections', 'Less engineering per job'],
            ['Framework agreements', 'Predictable volumes for suppliers'],
            ['Prefab and modular builds', 'Less work in the street'],
            ['Training own technicians', 'More crews to do the work'],
          ],
          why: 'Capacity is the real limit, so each measure attacks one part of it: less engineering, steadier supply, less work on site and more crews.',
        },
        {
          q: 'Which of these are real risks in the debate on speed against quality? Tick all that apply.',
          kind: 'all',
          options: ['Fast building with less experienced crews may create the joint and station failures of 2040', 'Waiting for firm requests can leave new congestion in the grid', 'Bundling removes the need for permits', 'A replacement wave smooths itself out over the years', 'Standard designs make training unnecessary'],
          answers: ['Fast building with less experienced crews may create the joint and station failures of 2040', 'Waiting for firm requests can leave new congestion in the grid'],
          why: 'Building fast with less experienced crews can create tomorrow’s failures, and waiting for firm requests can cause new congestion. Bundling does not remove permits, the wave does not smooth itself, and standards do not replace training.',
        },
      ],
      practice: [
        {
          q: 'When a street is reinforced, a 400 kVA transformer from 2015 comes out for a 630 kVA one. What is the best use for the old one?',
          kind: 'best',
          options: ['Keep it in the warehouse as a spare for transformer faults', 'Send it for recycling: it is already ten years old', 'Sell the transformer back to the manufacturer at the new price', 'Have it checked and placed again elsewhere, where 400 kVA is enough'],
          answer: 'Have it checked and placed again elsewhere, where 400 kVA is enough',
          close: 'Keep it in the warehouse as a spare for transformer faults',
          why: 'A healthy ten-year-old transformer has decades to go, and placing it again can save up to a year of delivery time. Keeping a few as fault spares is fine too, but a whole wave of outgoing units belongs back at work. Recycling throws lifetime away.',
        },
      ],
      situation: {
        scene: 'You’re in the planning department of a regional grid operator. The replacement plan lists 3,000 stations for the next five years, chosen by age. The reinforcement plan, made by another team, lists 6,000 stations. Nobody has compared the two lists.',
        ask: 'What do you propose?',
        model: 'Let’s overlay the two lists: where a station is on both, one job with a bigger standard unit replaces two. Then rank the remaining replacements on condition and loading, not age alone, and check the total against the crews and the transformer pipeline we actually have. Can one planner own both lists from now on?',
        rubric: [
          'Proposes overlaying the replacement and reinforcement lists',
          'Ranks remaining replacements on condition and loading',
          'Checks the plan against crews and supply, with one owner',
        ],
      },
      sayIt: 'Explain to a new board member in 60 seconds why Dutch grid operators have to replace and expand at the same time, and what makes it feasible.',
      terms: [
        { term: 'Replacement wave', def: 'Many assets reaching end of life in the same years because they were built in the same period.' },
        { term: 'Age profile', def: 'How many assets were installed in each year; its humps show future replacement peaks.' },
        { term: 'Bundling', def: 'Combining several jobs in one street or outage, so you dig and switch once.' },
        { term: 'Natural ester', def: 'Biodegradable transformer liquid made from vegetable oils, with a fire point above 300 °C.' },
        { term: 'Refurbishment', def: 'Overhauling a transformer, such as drying, new gaskets and oil treatment, to extend its life.' },
      ],
    },
  ],
};
