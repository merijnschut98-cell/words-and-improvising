// eng.switchgear (EN): Switchgear and protection, 4 topics × 4 levels: switching devices; MV installations and stations; protection and short circuits; switching safely.
export default {
  lessons: [
    {
      id: 'eng.switchgear.devices',
      gist: 'A circuit breaker can interrupt a short circuit, a load-break switch cannot, and a disconnector may only be operated without current.',
      film: 'eng.switchgear.devices',
      title: 'Breakers, switches, disconnectors and fuses',
      pre: [
        {
          q: 'Which device can safely interrupt a short-circuit current of thousands of amperes and then switch back on?',
          options: ['A disconnector', 'A load-break switch', 'A circuit breaker', 'A fuse'],
          answer: 'A circuit breaker',
          why: 'Only a circuit breaker can interrupt fault currents repeatedly; a fuse does it once and must be replaced.',
        },
      ],
      parts: [
        {
          id: 'breaker',
          title: 'The circuit breaker',
          teach: [
            'Switchgear is the equipment that switches, protects and isolates parts of the grid. For every device, ask two things: what can it make (switch on), and what can it break (switch off)?\n\nA circuit breaker can switch normal load and also interrupt a short-circuit current; MV breakers are typically rated for 16 to 25 kA. A protection relay watches the current and tells the breaker to open on a fault. Modern MV breakers put out the arc, the spark that bridges the opening contacts, in a vacuum bottle.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'faultlevel',
          title: 'The fault level',
          teach: [
            'The fault level is the short-circuit power or current available at a point in the grid: how hard a fault hits there. In a 10 kV grid near a substation it is typically a few hundred MVA, roughly 15 to 20 kA. Every breaker must be rated above the fault level where it sits.\n\nBreakers sit in substations at the start of every medium-voltage (MV) feeder, an outgoing cable that feeds a ring of stations, and in switching stations and large customer stations.',
          ],
          ask: ['r0'],
        },
        {
          id: 'loadbreak',
          title: 'Load-break switch and fuse',
          teach: [
            'A load-break switch can switch normal load current on and off, and close onto a fault, but it cannot interrupt a short circuit. It is the standard device for the ring cables in secondary substations, the small stations that feed the streets: operators use it to switch sections of the ring in and out.\n\nA fuse interrupts a fault by melting, once; then it must be replaced. The transformer in a secondary substation is often protected by MV fuses combined with a load-break switch.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'disconnector',
          title: 'Disconnector and earthing switch',
          teach: [
            'A disconnector may only be operated without current. Its job is to create a safe, reliable gap, so people can work behind it.\n\nAn earthing switch connects a dead section to earth, so that if voltage comes back by mistake, the current flows to earth and not through a person. In modern units these functions are often combined in one switch, with mechanical interlocks that block the wrong sequence, such as earthing a cable that is still live.',
          ],
          ask: ['r1'],
        },
        {
          id: 'capability',
          title: 'Knowing what each device can do',
          teach: [
            'Operating a disconnector under load, or closing a switch onto a fault it cannot handle, can cause an arc flash: a blast of heat, light and pressure that can badly burn the operator (more in Safety on the floor and in the substation). Knowing what each device can do is basic safety, not trivia.\n\nExperts argue about interlocks versus training: interlocks stop most errors, but older installations lack some of them. A sharp question: “What can this switch break, and what stops someone using it wrong?”',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder in a substation is protected by a breaker rated 20 kA. The ring passes secondary substation 12, which has two load-break switches for the ring cables and a fuse-switch for its 400 kVA transformer. A digger hits the ring cable: the relay at the substation sees 8 kA and opens the breaker in about 0.3 s.\n\nThe load-break switches in station 12 could not have done that. Once the feeder is dead, a technician opens the load-break switches around the damaged section to isolate it, and the breaker is switched back on.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “You can’t pull that under load, it’s a disconnector. Open the load-break switch first.”',
      recall: [
        {
          q: 'A grid operator picks a circuit breaker for a panel on a 10 kV busbar, where a few hundred MVA is available in a fault. What must the breaker above all be built for?',
          options: ['The normal load current of the ring, plus some margin', 'The voltage of the high-voltage grid behind it', 'The fault level at its location in the grid', 'The speed at which the relay gives its signal'],
          answer: 'The fault level at its location in the grid',
          why: 'A circuit breaker must be heavier than the fault level at its location: it has to interrupt the fault that can occur there. The load current is a lower, separate value.',
        },
        {
          q: 'What may a disconnector do?',
          options: ['Only switch without current, to create a safe gap', 'Interrupt a short circuit when the relay gives the signal', 'Switch the full load current of the ring on and off', 'Melt once to clear a fault, then be replaced'],
          answer: 'Only switch without current, to create a safe gap',
          why: 'A disconnector is for isolation, not for switching current.',
        },
        {
          q: 'What happens to a fuse after it interrupts a fault?',
          options: ['It resets itself after a few seconds', 'A relay closes it again from the control room', 'It switches over to the other side of the ring', 'It must be replaced'],
          answer: 'It must be replaced',
          why: 'The fuse element melts to interrupt the fault, so it works only once.',
        },
        {
          q: 'Which device is typically used for the ring cables in a secondary substation?',
          options: ['A breaker and relay', 'A load-break switch', 'A fuse', 'A disconnector only'],
          answer: 'A load-break switch',
          why: 'Load-break switches let operators switch ring sections under normal load.',
        },
        {
          q: 'Match each device to what it can do.',
          kind: 'match',
          pairs: [
            ['Circuit breaker', 'Switches load and interrupts short circuits, again and again'],
            ['Load-break switch', 'Switches load, but does not interrupt a short circuit'],
            ['Fuse', 'Interrupts a fault by melting, once'],
            ['Disconnector', 'Operated only without current, to make a safe separation'],
          ],
          why: 'What a device can switch on and interrupt decides where it belongs: only the circuit breaker interrupts a short circuit repeatedly, and the disconnector belongs to dead work.',
        },
        {
          q: 'What makes a circuit breaker open on a cable fault in the ring?',
          options: ['A technician who operates the breaker on site', 'The protection relay, which sees the fault and gives it the order', 'The fault current itself, which pushes the contacts apart', 'A fuse in the cable that melts first'],
          answer: 'The protection relay, which sees the fault and gives it the order',
          why: 'The relay monitors the current and gives the order to open when it sees a fault. The breaker itself interrupts the current, again and again.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of the fault in the example in order, first to last.',
          kind: 'order',
          items: [
            'A digger hits the ring cable',
            'The relay sees the fault current and gives the order to open',
            'The circuit breaker interrupts the fault',
            'A technician opens the load-break switches around the damaged section',
            'The circuit breaker closes again and feeds the rest of the ring',
          ],
          why: 'First the relay sees the fault and the circuit breaker interrupts it. Only when the panel is dead do technicians open the load-break switches around the damaged section, and then the circuit breaker closes again.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project to make fault restoration faster. Someone proposes that technicians “just switch the secondary substation while the fault is still on, to save time”.',
        ask: 'What do you ask?',
        model: 'What can the switches in those stations break? Load-break switches cannot interrupt a short-circuit current, so operating them while a fault is fed would create a dangerous arc. The breaker in the substation has to clear the fault first. Maybe the time can be won elsewhere, for example in finding the faulty section faster.',
        rubric: [
          'Asks what the devices can make and break',
          'Identifies the safety risk of switching a fault with a load-break switch',
          'Redirects the time saving to a safe part of the process',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds the difference between a circuit breaker, a load-break switch, a disconnector and a fuse.',
      terms: [
        { term: 'Circuit breaker', def: 'Switches load and interrupts short-circuit currents, again and again, on a relay’s command.' },
        { term: 'Fault level', def: 'The short-circuit power or current available at a point in the network.' },
        { term: 'Load-break switch', def: 'Switches normal load and can close onto a fault, but cannot interrupt a short circuit.' },
        { term: 'Fuse', def: 'Interrupts a fault by melting, once; then it must be replaced.' },
        { term: 'Disconnector', def: 'Operated without current to create a safe gap for work.' },
        { term: 'Earthing switch', def: 'Connects a dead section to earth, so returning voltage flows to earth instead of through a person.' },
      ],
    },
    {
      id: 'eng.switchgear.ratings',
      gist: 'Every nameplate rating must be at least the load at that spot, and the fault level can grow after the installation is built.',
      title: 'Reading the nameplate: what switchgear can take',
      pre: [
        {
          q: 'A grid operator runs its MV network at 10 kV. Which rated voltage do you usually find on the nameplate of its switchgear?',
          options: ['10 kV, exactly the network voltage', '6 kV, to leave a safety margin', '50 kV, the highest available', '12 kV, one standard step up'],
          answer: '12 kV, one standard step up',
          why: 'Equipment is rated for the highest voltage the network may reach. For 10 kV networks that is the standard value 12 kV; for 20 kV networks, 24 kV.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'Voltage and current on the plate',
          teach: [
            'Every switchgear panel has a nameplate: a metal plate with its ratings, the values the manufacturer guarantees and has proven in tests under the IEC 62271 series of standards.\n\nThe rated voltage is the highest network voltage the equipment is built for. It is a standard step above the nominal network voltage: 12 kV for a 10 kV network, 24 kV for 20 kV. The rated current is the current it can carry continuously without overheating, often 400, 630 or 1,250 A.',
          ],
          ask: ['r1'],
        },
        {
          id: 'faultvalues',
          title: 'Short-time and peak current',
          teach: [
            'Then the fault values. The short-time withstand current, with its duration, is the fault current the panel can carry while closed without damage: for example 20 kA for 1 s, the standard duration.\n\nThe peak withstand current covers the first peak of a fault, which can be much higher than the steady fault current; the magnetic forces then try to bend busbars and blow contacts open. At 50 Hz the standard sets it at 2.5 times the short-time withstand current: 50 kA for a 20 kA panel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'making',
          title: 'Making and breaking capacity',
          teach: [
            'A circuit breaker has two more. Its breaking capacity is the largest short-circuit current it can interrupt, usually equal to the short-time value. Its making capacity is the peak current it can close onto without welding its contacts, again 2.5 times.\n\nA load-break switch has a making capacity, because someone may close it onto a fault, but no breaking capacity for faults. That is the make-and-break question from the first lesson, now in numbers on a plate.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rule',
          title: 'Every value above the load',
          teach: [
            'The rule is simple: every rating must be at least the duty at that spot. The grid operator calculates the fault level at each busbar and at each customer connection. Large customers get that value from the operator when they design or extend their own MV installation.\n\nThe plate often also shows the internal arc classification, for example IAC AFL 20 kA 1 s: tested for an arc inside the panel, safe for authorised people at the front and sides.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Nameplates in practice',
          teach: [
            'In practice you read nameplates on panel doors, in tender specifications and in the asset register, the database of all equipment. Typical failure: the ratings were checked once, at installation, and the fault level grew afterwards, through a bigger transformer or a new generator nearby.\n\nExperts argue how much margin to buy: a 25 kA panel costs more, but survives decades of growth. A sharp question: “What fault level was this panel chosen for, and what is it today?”',
          ],
          example: {
            kind: 'worked',
            text: 'Stedin designs a new secondary substation on a 10 kV ring. The fault level at that spot is 250 MVA, the highest load on the ring cable is 400 A.\n\nRated voltage: 10 kV network, so 12 kV equipment. Rated current: 630 A, above the 400 A. A fault level of 250 MVA gives a fault current of about 14.4 kA, so the short-time withstand current must be at least that; the standard RMU with 16 kA for 1 s fits. The first peak is then about 36 kA, and the plate says 40 kA. All four ratings sit above the duty, with some room for growth.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “It’s a 16 kA board on a 14 kA spot. Fine today, but one more transformer and we’re over.”',
      recall: [
        {
          q: 'The nameplate of a panel lists a short-time withstand current of 25 kA at 50 Hz. Roughly how high is the peak withstand current compared with that?',
          options: ['The same, because the manufacturer gives one current rating', 'About half, because a peak is brief', 'About ten times as high, because the magnetic forces are so large', 'About 2.5 times as high, because the first peak of a fault is higher than the steady current'],
          answer: 'About 2.5 times as high, because the first peak of a fault is higher than the steady current',
          why: 'The standard sets the peak withstand current at 50 Hz at 2.5 times the short-time value: the first peak of a fault is much higher than the steady fault current, and the magnetic forces are then greatest.',
        },
        {
          q: 'What does the rated current on a nameplate tell you?',
          options: ['The fault current it can interrupt in a fraction of a second', 'The current it can carry continuously without overheating', 'The current the protection relay is set to trip at', 'The first peak of a fault, when magnetic forces are largest'],
          answer: 'The current it can carry continuously without overheating',
          why: 'Rated current is about normal, continuous load; the fault ratings are separate values.',
        },
        {
          q: 'Which rating does a load-break switch have that matters when someone closes it onto a fault?',
          options: ['Making capacity', 'Breaking capacity for short circuits', 'A grading margin in seconds', 'Its rated voltage only'],
          answer: 'Making capacity',
          why: 'A load-break switch may close onto a fault, so it has a making capacity; it cannot break a short circuit.',
        },
        {
          q: 'The fault level at a customer’s MV connection has risen above the short-time withstand current of the customer’s switchgear. What does that mean?',
          options: ['Nothing, as long as the rated current is still high enough', 'The protection relay will simply trip a little faster than before', 'A heavy fault there may exceed what the panel is proven for', 'The rated voltage on the nameplate must be raised by the operator'],
          answer: 'A heavy fault there may exceed what the panel is proven for',
          why: 'The fault ratings must be at least the fault level at that spot; otherwise the panel is not proven for the fault it may see.',
        },
        {
          q: 'Match each rating or class to what it means.',
          kind: 'match',
          pairs: [
            ['Rated voltage', 'The highest system voltage the equipment is built for, for example 12 kV on a 10 kV network'],
            ['Short-time withstand current', 'The fault current a closed panel carries for a set time, often 1 s, without damage'],
            ['Breaking capacity', 'The largest short-circuit current a circuit breaker can interrupt'],
            ['Internal arc classification', 'Tested for an arc inside the panel, safe for authorised people at the front and sides'],
          ],
          why: 'Rated voltage is about the system voltage, short-time current about a closed panel in a fault, breaking capacity about interrupting, and the internal arc class about an arc inside the cabinet.',
        },
      ],
      practice: [
        {
          q: 'Which ratings of a panel must you compare with the fault level at its location? Pick all that apply.',
          kind: 'all',
          options: ['The peak withstand current', 'The rated current of 630 A', 'The breaking capacity of the circuit breaker', 'The short-time withstand current'],
          answers: ['The peak withstand current', 'The breaking capacity of the circuit breaker', 'The short-time withstand current'],
          why: 'The fault ratings, short-time current, peak current and breaking capacity, must at least handle the fault level at that spot. The rated current is about normal load and goes next to the load current.',
        },
      ],
      situation: {
        scene: 'You’re supporting the project team for an extension at a food factory with its own 10 kV installation. The installer proposes to reuse two spare panels from 1995 “because they’re identical to the rest”. The grid operator has just sent a new, higher fault level for the connection.',
        ask: 'What do you ask?',
        model: 'What do the nameplates of those panels say, especially the short-time withstand current, the peak withstand current and the breaking capacity? And how do they compare with the new fault level from the grid operator? Identical to the rest may also mean the rest is now too light. Can the installer put the ratings next to the new value before we decide?',
        rubric: [
          'Asks for the nameplate fault ratings, not just the type',
          'Compares them with the new fault level from the operator',
          'Notes that the existing panels may be under-rated too',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what the main numbers on a switchgear nameplate mean and why they must sit above the fault level.',
      terms: [
        { term: 'Rated voltage', def: 'The highest network voltage the equipment is built for: 12 kV for a 10 kV network, 24 kV for 20 kV.' },
        { term: 'Rated current', def: 'The current the equipment can carry continuously without overheating.' },
        { term: 'Short-time withstand current', def: 'The fault current a closed panel can carry for a stated time, often 1 s, without damage.' },
        { term: 'Peak withstand current', def: 'The first peak of a fault the equipment can withstand; at 50 Hz 2.5 times the short-time withstand current.' },
        { term: 'Breaking capacity', def: 'The largest short-circuit current a circuit breaker can interrupt.' },
        { term: 'Making capacity', def: 'The peak fault current a switch or breaker can close onto without damage.' },
      ],
    },
    {
      id: 'eng.switchgear.interruption',
      gist: 'A circuit breaker extinguishes the arc at current zero and must then insulate faster than the recovery voltage rises; breakers also wear out.',
      title: 'How a breaker breaks a current',
      pre: [
        {
          q: 'In an AC network, at which moment does a circuit breaker actually stop the current?',
          options: ['At a current zero, when the arc goes out', 'The instant the contacts start to separate', 'When the protection relay sends its trip signal', 'After the current has been reduced to the load current'],
          answer: 'At a current zero, when the arc goes out',
          why: 'Opening contacts draw an arc that keeps the current flowing. AC passes zero 100 times a second; at a zero the arc dies, and the breaker must stop it from re-igniting.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'Arc, current zero and recovery voltage',
          teach: [
            'When breaker contacts separate under load, the current keeps flowing through an arc: a channel of hot, conducting gas or metal vapour. The breaker cannot simply cut it.\n\nWhat it uses is the current zero: alternating current passes through zero twice per cycle, 100 times a second at 50 Hz. At that moment the arc briefly has no energy. The breaker’s whole job is to make the gap between the contacts insulate again fast enough, so the arc does not re-ignite after the zero.',
            'Right after the zero, the network pushes a voltage back across the open contacts: the transient recovery voltage. It rises in microseconds. If the gap is not yet strong enough, it breaks down and the arc returns for another half cycle.\n\nA vacuum interrupter wins this race well: the arc burns in metal vapour that condenses within microseconds, and the contacts only need to move about a centimetre. SF6 breakers blow cold gas through the arc instead. At MV, vacuum now dominates.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'dc',
          title: 'The DC component',
          teach: [
            'A fault that starts at an unlucky moment has a DC component: the current is shifted to one side and dies away over tens of milliseconds. Its first peak can reach about 2.5 times the steady fault current (as a meter shows it); the exact factor depends on the network, and IEC 62271 fixes 2.5 for 50 Hz: the factor on the nameplate. The breaker must also interrupt such a shifted current.\n\nFast breakers open while the DC component is still large, so breaker type tests include it.',
          ],
          ask: ['r5'],
        },
        {
          id: 'life',
          title: 'Life classes of breakers',
          teach: [
            'Breakers wear. IEC 62271-100 sets endurance classes. Mechanical endurance: class M1 has been tested for 2,000 operations, M2 for 10,000. Electrical endurance: class E2 can do its full set of short-circuit interruptions without maintenance in between; E1 has a basic level.\n\nSwitching capacitors or long cables is special: the voltage across the contacts can restrike, so there are classes C1 and C2 for that duty, C2 with a very low chance of restrikes.',
          ],
          example: {
            kind: 'faded',
            text: 'An industrial customer installs a large battery behind its 10 kV connection, to cut its peaks. The battery’s MV breaker will connect and disconnect it about once a day, every day, for 30 years. The installer offers a standard breaker with mechanical endurance class M1, “the same as the other panels”.',
            ask: 'Is that breaker suitable, and what do you ask?',
            reveal: 'Daily switching gives about 10,950 operations in 30 years. That is far above the 2,000 of class M1 and even just above the 10,000 of M2. So ask for an M2 breaker and a plan for an overhaul or interrupter replacement during its life, or a device made for frequent switching, such as a vacuum contactor, an electrically operated switch built for frequent switching (see Motors, drives and fluid power), if the fault duty allows it.\n\nAlso ask whether the battery’s inverter or filters put capacitors on the line; then class C2 matters too. The other panels switch a few times a year, so “the same” is not the right test.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Wear and invisible failure',
          teach: [
            'On site you see an operations counter on the breaker and, on older types, a contact wear indicator. A vacuum interrupter can lose its vacuum slowly without any visible sign; then it may not break at all. Specialists check it with a high-voltage test across the open contacts during maintenance.\n\nExperts argue whether counting operations and interrupted fault currents can replace fixed maintenance intervals. A sharp question: “How many operations and fault interruptions has this breaker done, and what is it rated for?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That breaker’s M1, it’s made for a couple of thousand operations in its whole life. On a daily duty you want M2 or a contactor.”',
      recall: [
        {
          q: 'A grid operator wants to know how many times a circuit breaker may clear its full series of short circuits without maintenance in between. Which classification on the nameplate tells him that?',
          options: ['Mechanical endurance class M1', 'Electrical endurance class E2', 'Switching class C2 for capacitors', 'The rated current of the breaker'],
          answer: 'Electrical endurance class E2',
          why: 'Class E is about electrical endurance: E2 can do its full series of fault interruptions without maintenance in between. Class M counts operations, and class C is about switching capacitors.',
        },
        {
          q: 'What is the transient recovery voltage?',
          options: ['The normal network voltage once the fault has been cleared', 'The voltage the relay measures through its voltage transformer', 'The voltage drop along the cable between the breaker and the fault', 'The voltage across the contacts just after the current zero'],
          answer: 'The voltage across the contacts just after the current zero',
          why: 'It rises within microseconds; the gap must already insulate, or the arc re-ignites.',
        },
        {
          q: 'Why does vacuum interrupt MV currents so well?',
          options: ['Vacuum conducts no current, so no arc can ever form', 'The arc is blown out by a jet of compressed air', 'Its metal vapour condenses within microseconds', 'The contacts open much further than in any other breaker'],
          answer: 'Its metal vapour condenses within microseconds',
          why: 'An arc does form in the metal vapour, but the gap recovers its strength very fast; the contacts only move about a centimetre.',
        },
        {
          q: 'What does mechanical endurance class M2 mean?',
          options: ['The breaker may only be operated by hand', 'It has been tested for 10,000 operations', 'It is rated to switch capacitor banks', 'It needs no maintenance during its life'],
          answer: 'It has been tested for 10,000 operations',
          why: 'M1 covers 2,000 operations; M2 is for frequent switching, 10,000 operations.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Current zero', 'The moment, 100 times a second at 50 Hz, when alternating current passes through zero and an arc can die out'],
            ['Transient recovery voltage', 'The voltage that rises across the open contacts just after current zero'],
            ['DC component', 'The one-sided shift in a fault current that dies out over tens of milliseconds'],
            ['Mechanical endurance', 'How many operations a breaker is tested for: class M1 2,000, class M2 10,000'],
          ],
          why: 'The arc dies out at current zero, the recovery voltage then rises fast, a DC component raises the first peak, and the endurance class says how many operations the breaker is tested for.',
        },
        {
          q: 'A short circuit in a 50 Hz grid starts at an unlucky moment, so the fault current is shifted to one side. What does that DC component mean for the breaker?',
          options: ['The first peak is higher than the steady fault current, and the breaker must also interrupt such a shifted current', 'The fault current is smaller than normal, because the direct current cancels the alternating current', 'The component dies out after several seconds, so the breaker has to wait that long', 'For the breaker the steady fault current counts; the first peak is outside its job'],
          answer: 'The first peak is higher than the steady fault current, and the breaker must also interrupt such a shifted current',
          why: 'A fault that starts at an unlucky moment has a DC component that dies out over tens of milliseconds. The first peak can reach about 2.5 times the steady fault current, and the breaker must also interrupt such a shifted current.',
        },
      ],
      practice: [
        {
          q: 'Put in order what happens when a circuit breaker interrupts a fault.',
          kind: 'order',
          items: [
            'The contacts separate and draw an arc',
            'The current passes through zero and the arc briefly has no energy',
            'The recovery voltage rises quickly across the open contacts',
            'The gap between the contacts insulates and the arc does not return',
          ],
          why: 'The arc keeps the current going until current zero. Then the recovery voltage rises, and the breaker only interrupts if the open gap insulates faster than that voltage rises.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Maintenance wants to stretch the overhaul interval of 300 MV breakers from 8 to 12 years to free up crews. The asset manager asks you to help judge the proposal.',
        ask: 'What do you ask?',
        model: 'What do we know per breaker: type, vacuum or SF6 or oil, number of operations, number and size of fault interruptions, and what earlier overhauls found? Breakers that switch rarely and have few faults may well stretch; those on busy feeders or with a known type issue may not. And how do we detect a vacuum interrupter that has lost its vacuum, if we look less often?',
        rubric: [
          'Asks for operations, fault interruptions and findings per breaker',
          'Separates lightly used breakers from heavily used or weak types',
          'Raises the invisible failure of a vacuum interrupter',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds why a breaker needs a current zero to stop a current, and what can go wrong just after it.',
      terms: [
        { term: 'Current zero', def: 'The moment, 100 times a second at 50 Hz, when alternating current passes through zero and an arc can go out.' },
        { term: 'Transient recovery voltage', def: 'The voltage that rises across open breaker contacts just after the current zero.' },
        { term: 'DC component', def: 'The one-sided shift in a fault current that dies away over tens of milliseconds and raises the first peak.' },
        { term: 'Mechanical endurance', def: 'How many operations a breaker is tested for: class M1 2,000, class M2 10,000.' },
        { term: 'Electrical endurance', def: 'How many short-circuit interruptions a breaker can do before maintenance: class E1 basic, class E2 extended.' },
      ],
    },
    {
      id: 'eng.switchgear.faultlevel',
      gist: 'Fault levels can rise while the installation stays the same; recalculate after every nearby network change and compare with the nameplate.',
      title: 'When the fault level outgrows the switchgear',
      pre: [
        {
          q: 'A substation’s 10 kV busbar is fed by two transformers in parallel. A third identical one is added in parallel. Roughly what happens to the fault level on the busbar?',
          options: ['It stays the same, as the voltage stays the same', 'It falls, because the load is shared by more transformers', 'It rises by about half, as more sources feed a fault', 'It doubles at once, whatever the size of the transformers'],
          answer: 'It rises by about half, as more sources feed a fault',
          why: 'Each transformer feeds its own share of fault current. Three in parallel feed about 1.5 times what two feed, if the HV grid behind them is strong.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Why the fault level rises',
          teach: [
            'Fault levels rise. A bigger or extra transformer, a closed connection between busbars, a gas engine or a large motor nearby: each adds a source that feeds a fault. Inverters of solar parks and batteries add little, typically 1 to 1.5 times their rated current.\n\nThe switchgear does not change with it. A board chosen 30 years ago for 16 kA may now sit on a 20 kA spot. Nothing happens until the first heavy fault: then a breaker fails to interrupt, or a panel is torn open.',
          ],
          ask: ['r0'],
        },
        {
          id: 'typetest',
          title: 'Type test and short-circuit calculation',
          teach: [
            'Ratings are proven by a type test: a test in a high-power laboratory, such as KEMA Labs in Arnhem, at full fault current. A panel that is not type tested for a value is simply not proven for it, however solid it looks.\n\nSo a fault level study belongs to every change in the grid near the board: the operator recalculates and compares with every nameplate. Many operators keep a list of boards that are close to their limit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'knobs',
          title: 'The levers to limit it',
          teach: [
            'The levers, from cheap to expensive. Busbar splitting: open the bus coupler, the breaker that joins two busbar sections, so each half is fed by fewer transformers; the price is less flexibility when a transformer fails. A transformer with a higher impedance, or a reactor, a coil in series that limits current, but costs losses and voltage.\n\nA fault current limiter: a device that cuts the fault current in the first milliseconds, such as a pyrotechnic limiter or a superconducting one.',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV substation of Liander has two 40 MVA transformers, each with an impedance of 12%, feeding a 10 kV busbar in two halves. The bus coupler is normally open. The 10 kV switchgear is rated 20 kA. The planner wants to close the coupler permanently, so both transformers share the growing load.',
            ask: 'What happens to the fault level, and what do you ask?',
            reveal: 'With a strong HV grid behind it, one transformer limits the fault level to about 333 MVA, roughly 19.2 kA: just under the 20 kA rating. With the coupler closed both feed the fault: about 667 MVA, roughly 38.5 kA, almost double the rating. These are upper bounds, because the HV grid adds some impedance, but the margin is gone.\n\nAsk: can the load be shared another way, by moving feeders between halves? If closing is needed, which lever: a fault current limiter in the coupler, or new 31.5 kA switchgear? And who signs off the fault level check before the coupler is closed?',
          },
          ask: ['r1'],
        },
        {
          id: 'retrofit',
          title: 'Replacing and who pays',
          teach: [
            'At the expensive end: replace the switchgear. Sometimes a retrofit is possible: a new breaker truck, the removable part with the interrupter, in the old housing, if a type test covers that combination.\n\nWho pays is a real question. A new customer whose generator raises the fault level may have to pay the measures; the old customer next door whose own board becomes too light is responsible for their own installation. The grid operator informs; the owner decides.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'How far ahead do you plan?',
          teach: [
            'Experts argue about how far to plan ahead: buying 25 kA everywhere gives decades of margin; buying 16 kA saves money now and risks a costly swap later. They also argue about splitting busbars, which lowers the fault level but takes away the backup when one transformer trips.\n\nA sharp question: “Which boards in this area are within 10% of their rating, and which projects will raise the fault level there?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Close that coupler and the board’s way over its rating. We either put a limiter in or we replace the board.”',
      recall: [
        {
          q: 'A gas engine and a larger transformer are added near a 10 kV installation. What does that mean for the fault level and for the existing switchgear?',
          options: ['The fault level rises while the switchgear stays equally heavy, so it can quietly end up below it', 'The fault level stays the same, because the switchgear determines the fault current', 'The fault level drops, because more sources share the load', 'The fault level rises and the switchgear rating grows along with it'],
          answer: 'The fault level rises while the switchgear stays equally heavy, so it can quietly end up below it',
          why: 'Every extra source feeds a fault: the fault level rises, while the switchgear does not grow with it. Nothing happens until the first heavy fault.',
        },
        {
          q: 'What does busbar splitting do to the fault level?',
          options: ['It lowers it: each half is fed by fewer sources', 'It raises it, because the busbar sections get shorter', 'It has no effect at all', 'It lowers it, because the voltage on each half drops'],
          answer: 'It lowers it: each half is fed by fewer sources',
          why: 'With the bus coupler open, a fault on one half is fed only by the transformers on that half. The price is less backup when a transformer trips.',
        },
        {
          q: 'Why is a type test the deciding proof of a fault rating?',
          options: ['It is cheaper than any calculation of the fault level', 'It is done by the grid operator on every panel it installs', 'It checks the panel’s settings against the current network', 'It proves in a lab that the design survives that current'],
          answer: 'It proves in a lab that the design survives that current',
          why: 'A rating is only proven if the design was tested at that current; looking solid is no proof.',
        },
        {
          q: 'A new customer’s gas engines will raise the fault level at a neighbour’s connection above the neighbour’s switchgear rating. Who decides on the neighbour’s own switchgear?',
          options: ['The new customer, who caused the change', 'The neighbour, as owner of the installation', 'The installer who built the board in the past', 'The regulator ACM, case by case'],
          answer: 'The neighbour, as owner of the installation',
          why: 'The grid operator calculates and informs; the owner of an installation is responsible for it. Who pays for measures is a separate question.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Type test', 'A test in a high-power laboratory that proves a design at full ratings'],
            ['Busbar splitting', 'Opening the bus coupler, so each half is fed by fewer sources'],
            ['Fault current limiter', 'Cuts a fault current off in the first milliseconds'],
            ['Retrofit', 'A new breaker truck in an existing cubicle, provided a type test covers the combination'],
          ],
          why: 'A type test proves a rating, busbar splitting and a limiter lower the fault current, and a retrofit replaces only the switching part in an old cubicle.',
        },
      ],
      practice: [
        {
          q: 'Put the measures against a fault level that is too high in order, from cheap to expensive.',
          kind: 'order',
          items: [
            'Split the busbar: bus coupler open',
            'A transformer with higher impedance or a reactor',
            'Fit a fault current limiter',
            'Replace the switchgear',
          ],
          why: 'The order from the lesson: busbar splitting is cheapest, then more impedance, then a limiter, and on the expensive side replacing the switchgear itself.',
        },
      ],
      situation: {
        scene: 'You’re at Enexis in a meeting on a new 20 MW battery and gas-engine site next to an older industrial park. The connection study says the fault level at the park’s substation will rise from 17 to 21 kA. The project lead says: “The protection engineers will sort that out.”',
        ask: 'What do you ask?',
        model: 'Which switchgear on that substation and at the customers behind it is rated below 21 kA? Protection settings don’t fix a board that can’t take the fault. Which measure is planned: splitting the busbar, a limiter, or new switchgear, and in what time? Who informs the customers whose own boards become too light, and who pays what?',
        rubric: [
          'Separates a rating problem from a settings problem',
          'Asks which boards fall below the new fault level, including customers',
          'Asks about the chosen measure, timing and who pays',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why a new generator can make a neighbour’s switchgear unsafe, and what the options are.',
      terms: [
        { term: 'Type test', def: 'A test in a high-power laboratory at full ratings that proves a design.' },
        { term: 'Busbar splitting', def: 'Opening the bus coupler so each busbar half is fed by fewer sources, lowering the fault level.' },
        { term: 'Fault current limiter', def: 'A device that cuts a fault current within the first milliseconds, before it reaches its peak.' },
        { term: 'Retrofit', def: 'Fitting a new breaker in an existing housing, allowed only when a type test covers the combination.' },
      ],
    },
    {
      id: 'eng.switchgear.installations',
      gist: 'SF6 insulates excellently but is a very strong greenhouse gas, so new MV switchgear up to 24 kV may no longer use it from 2026.',
      title: 'MV switchgear and ring main units',
      pre: [
        {
          q: 'SF6, the gas in much MV switchgear, is a greenhouse gas. Roughly how much stronger than CO2 is it, per kilogram, over 100 years?',
          options: ['About 2 times', 'About 23,000 times', 'About 100 times', 'It is not a greenhouse gas'],
          answer: 'About 23,000 times',
          why: 'SF6 has a global warming potential of roughly 23,500 (IPCC 2013; the 2021 report gives about 24,300), the highest of any common industrial gas.',
        },
      ],
      parts: [
        {
          id: 'fields',
          title: 'Panels, AIS and GIS',
          pictures: [{ id: 'eng.switchgear.installations.airgas', alt: "Table with air-insulated switchgear (AIS), large with air, and gas-insulated switchgear (GIS), much more compact with a sealed tank filled with SF6." }],
          teach: [
            'In a substation, the MV switchgear is a row of steel cabinets. Each cabinet is a panel, one per feeder or transformer, with a circuit breaker, measuring transformers that scale current and voltage down, and a protection relay.\n\nOlder air-insulated switchgear (AIS) is large: air between the live parts insulates them, so they need distance. Gas-insulated switchgear (GIS) puts the live parts in a sealed tank filled with SF6, an insulating gas, which makes it much more compact.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rmu',
          title: 'The RMU in the secondary substation',
          pictures: [{ id: 'eng.switchgear.installations.rmu', alt: "An RMU has two cable panels for the ring and one transformer panel." }],
          teach: [
            'In a secondary substation, the MV part is usually an RMU, a ring main unit: one compact block with two cable panels for the ring and one transformer panel. Many RMUs from recent decades are SF6-insulated.\n\nOlder types are still very common in Dutch stations, such as the Magnefix, which is insulated with solid resin instead of gas. For some older types, operators have extra rules on how and when they may be operated.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sf6',
          title: 'SF6 and the F-gas rule',
          teach: [
            'SF6 insulates and quenches arcs extremely well, but it is the strongest greenhouse gas in common use: about 23,500 times CO2 per kilogram. Under the EU F-gas Regulation (2024/573), new MV switchgear up to 24 kV may no longer use F-gases such as SF6 from 2026, and up to 52 kV from 2030.\n\nThe alternatives break the arc in a vacuum interrupter, a sealed bottle with a vacuum inside, and insulate with dry air or solid materials.',
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator has 20,000 SF6 RMUs, each with about 1.5 kg of gas: 30 tonnes of SF6. If 0.1% leaks per year, that is 30 kg of gas, with a climate effect of about 705,000 kg CO2 equivalent: roughly 700 tonnes a year.\n\nFrom 2026, new RMUs up to 24 kV must be free of F-gases. The operator updates its standard station design to a vacuum and dry-air RMU, retrains technicians on the new operating steps, and keeps a plan for safely collecting SF6 from units it replaces.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'arc',
          title: 'Mimic diagram and internal arc',
          teach: [
            'On site you see a mimic diagram on the front of the switchgear: a line drawing of the circuit with indicators that show which switch is open, closed or earthed. A pressure gauge shows the gas is still in. Interlocks and padlocks block wrong operations.\n\nThe main risk is an internal arc, a fault inside the cabinet. Good switchgear is tested for it (internal arc classification), so the blast is vented away from the operator.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'practice',
          title: 'An installation stands for decades',
          teach: [
            'Switchgear choices are long-term: an installation stays 30 to 50 years. That makes it a big topic in standardisation, purchasing and safety. Experts argue whether SF6-free units have proven themselves in the field yet; operators reply that the law leaves little room.\n\nA sharp question when someone says “the installation”: “Which type is it?” The answer tells you how it is operated, maintained and replaced.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “From now on it’s SF6-free for new stations. Same footprint, different operating steps, so we retrain everyone.”',
      recall: [
        {
          q: 'An RMU holds a few kilos of SF6. Why does that weigh more heavily on the climate than its mass suggests?',
          options: ['The gas is heavier than air and sinks away in the substation', 'Per kilo the gas warms the climate about 23,500 times as much as CO2', 'The gas is flammable and a spark in the panel can ignite it', 'The gas leaks out partly when the switch operates'],
          answer: 'Per kilo the gas warms the climate about 23,500 times as much as CO2',
          why: 'SF6 is the strongest greenhouse gas in common use: about 23,500 times CO2 per kilo. A few kilos in an RMU therefore weigh climate-wise like tens of tonnes of CO2.',
        },
        {
          q: 'What does a typical ring main unit contain?',
          options: ['One circuit breaker with its own relay for every house on the ring', 'A 150/10 kV transformer with its own busbar', 'Two cable panels for the ring and one transformer panel', 'Only the LV fuses for the outgoing street cables, nothing on MV'],
          answer: 'Two cable panels for the ring and one transformer panel',
          why: 'The RMU connects the secondary substation into the ring and feeds the transformer.',
        },
        {
          q: 'What is the main advantage of gas-insulated switchgear over air-insulated?',
          options: ['It is much more compact', 'It needs no protection relays', 'It is cheaper to dispose of', 'It works without auxiliary power'],
          answer: 'It is much more compact',
          why: 'SF6 insulates far better than air, so parts can sit closer together.',
        },
        {
          q: 'What do SF6-free MV alternatives typically use?',
          options: ['Oil for both insulation and arc quenching', 'A higher operating voltage, so less current flows through the contacts', 'Hydrogen gas under pressure in a sealed tank', 'Vacuum to interrupt the arc and dry air or solid insulation'],
          answer: 'Vacuum to interrupt the arc and dry air or solid insulation',
          why: 'Vacuum interrupters handle the arc; air or solid materials provide insulation.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Panel', 'One cabinet in switchgear, for one cable or transformer'],
            ['RMU', 'Compact MV unit in a secondary substation with two ring panels and a transformer panel'],
            ['SF6', 'Insulating gas with a very strong greenhouse effect, phased out in new MV switchgear'],
            ['Vacuum interrupter', 'Sealed tube with a vacuum in which the contacts open and the arc dies out'],
          ],
          why: 'A panel is one cabinet, an RMU the compact unit in the secondary substation, SF6 the gas disappearing from new switchgear, and the vacuum interrupter the alternative that extinguishes the arc.',
        },
        {
          q: 'What is the biggest risk inside the cabinet of an MV installation, and what do manufacturers test good installations for?',
          options: ['Overload of the busbar; tested with a long load test', 'Gas leakage; tested with a pressure test on the tank', 'An internal arc; tested so the blast is vented away from the operator', 'Moisture in the cable termination; tested with a rain test'],
          answer: 'An internal arc; tested so the blast is vented away from the operator',
          why: 'The biggest risk is an internal arc, a fault inside the cabinet. Good installations are tested for it (internal arc classification), so the blast is vented away from the operator.',
        },
      ],
      practice: [
        {
          q: 'What do you see on site at the front of an installation? Pick all that apply.',
          kind: 'all',
          options: ['A mimic diagram with indicators for open, closed or earthed', 'A map with the route of the cables in the street', 'A pressure gauge that shows whether the gas is still in', 'Interlocks and padlocks against wrong operations', 'A display with the temperature of the panel'],
          answers: ['A mimic diagram with indicators for open, closed or earthed', 'A pressure gauge that shows whether the gas is still in', 'Interlocks and padlocks against wrong operations'],
          why: 'At the front you see a mimic diagram with indicators, a pressure gauge for the gas, and interlocks and padlocks. The route of cables in the street or the temperature of the panel is not read there.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on the roll-out of a new SF6-free RMU. The planning assumes technicians can operate it from day one, “because a switch is a switch”.',
        ask: 'What do you ask?',
        model: 'Are the operating steps the same as on the current RMUs, including earthing and interlocks? If they differ, technicians need training and updated work instructions before the first unit goes live, and mixing two types in one ring adds risk. When is the training planned, and who signs off that the instructions are ready?',
        rubric: [
          'Asks whether operating steps differ from the current type',
          'Links a new type to training and work instructions',
          'Asks who is accountable for readiness before go-live',
        ],
      },
      sayIt: 'Explain to a sustainability manager in 60 seconds why SF6 matters for grid operators and what replaces it.',
      terms: [
        { term: 'Panel', def: 'One cabinet in a switchgear row, for one feeder or transformer.' },
        { term: 'Air-insulated switchgear', def: 'AIS: air between the live parts insulates them; large.' },
        { term: 'Gas-insulated switchgear', def: 'GIS: live parts in a sealed tank of insulating gas; compact.' },
        { term: 'RMU', def: 'Ring main unit: compact MV switchgear in a secondary substation with two ring panels and a transformer panel.' },
        { term: 'SF6', def: 'Insulating gas with a very high greenhouse effect, being phased out in new MV switchgear.' },
        { term: 'Vacuum interrupter', def: 'Sealed bottle with a vacuum in which the contacts open and the arc goes out.' },
      ],
    },
    {
      id: 'eng.switchgear.automation',
      gist: 'Fault indicators and remote-controlled switches at a few key stations per ring can cut outages for most customers from one to two hours to minutes.',
      film: 'eng.switchgear.automation',
      title: 'Distribution automation',
      pre: [
        {
          q: 'An MV ring has remote-controlled switches in a few secondary substations. After a cable fault, how long does restoring most customers typically take?',
          options: ['About a day, until the crew has found the fault', 'Minutes instead of one to two hours', 'Exactly as long as without automation', 'Only until the cable has been repaired'],
          answer: 'Minutes instead of one to two hours',
          why: 'The control room can isolate the fault and switch remotely, without waiting for a technician to drive out.',
        },
      ],
      parts: [
        {
          id: 'remote',
          title: 'Remote operation',
          teach: [
            'Without automation, a technician drives from station to station, reads the indicators and switches by hand: one to two hours without power for most customers.\n\nDistribution automation means remote control and monitoring of the MV grid. Some secondary substations get a remote-controlled switch: a motor-driven load-break switch that the control room can open and close over a communication link. The operator sees where the fault is and switches in minutes.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'indicators',
          title: 'Fault indicators',
          teach: [
            'A fault indicator lights up or sends a signal when fault current has passed it. Fault current flows from the source to the fault and no further, so the fault lies between the last indicator that saw it and the first that did not.\n\nIndicators that report to the control room save the drive to read them. Even without remote switching, that alone can save many minutes. How the control room handles the whole outage is in Grid operations and assets.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfheal',
          title: 'The self-healing ring',
          teach: [
            'A self-healing ring goes one step further: the system locates the fault, opens the switches around it and closes the open point by itself, often within a minute. It needs reliable communication, accurate network data and well-tested logic, so operators introduce it step by step.\n\nExperts argue about trust: some control rooms want an operator to confirm each step; others let the logic run.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'keystations',
          title: 'Key stations and the business case',
          teach: [
            'Automating every station is too expensive. Operators choose a few key stations per ring, often two or three, where a remote-controlled switch splits the ring into sections.\n\nThat is a business case: cost per station against fewer customer minutes, the number of customers off times the minutes they are off, and less driving. Dutch customers lose power for around 20 to 25 minutes a year on average through unplanned outages (about 23 in 2025: 23.4, Netbeheer Nederland), and the regulator links part of the operators’ income to quality.',
          ],
          example: {
            kind: 'worked',
            text: 'A ring feeds 1,200 customers. Without automation, all are out for 90 minutes: 108,000 customer minutes in all. With remote switches in two key stations, the control room isolates the faulty section in 3 minutes: 1,000 customers are back after 3 minutes and 200 stay out for 90 minutes.\n\nThat is 3,000 customer minutes for the first group and 18,000 for the rest: 21,000 customer minutes in all, about 80% less, from two upgraded stations.',
          },
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'What goes wrong on site',
          teach: [
            'On site you see a small cabinet in the station with a modem, a battery and the motor drive on the switch.\n\nTypical failures: batteries that are flat when needed, communication that drops during storms, network data that do not match reality. A sharp question: “Which rings cause the most customer minutes, and where would one remote switch help most?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The fault indicators show it’s between 6 and 7. I’ve switched it out remotely, most of them are back.”',
      recall: [
        {
          q: 'A cable fault occurs on a ring of a few hundred customers. How does remote operation in key stations change the customer minutes?',
          options: ['The customer minutes hardly change, because customers are back once the cable is repaired', 'Most customers are back in minutes instead of after one to two hours, so the customer minutes drop sharply', 'There are fewer faults, but the duration of a fault stays the same', 'The gain is for the customer next to the fault; the rest of the ring stays out just as long'],
          answer: 'Most customers are back in minutes instead of after one to two hours, so the customer minutes drop sharply',
          why: 'The control room isolates the faulty section remotely, so most customers have power again in minutes instead of after one to two hours: far fewer customer minutes.',
        },
        {
          q: 'How do fault indicators help find a fault?',
          options: ['They measure the temperature of each cable section and report the hottest one to the control room', 'They switch the faulty section off automatically before the breaker trips', 'The fault lies between the last indicator that saw fault current and the first that did not', 'They show the voltage at each home on the ring'],
          answer: 'The fault lies between the last indicator that saw fault current and the first that did not',
          why: 'Fault current flows from the source up to the fault, not beyond it.',
        },
        {
          q: 'Why do operators not automate every secondary substation?',
          options: ['It is forbidden by the regulator for stations that feed fewer than 500 homes', 'Remote-controlled switches do not work in a ring', 'Automation causes more outages than it prevents', 'The cost is too high; a few key stations per ring give most of the benefit'],
          answer: 'The cost is too high; a few key stations per ring give most of the benefit',
          why: 'Two or three switch points split the ring into sections that can be restored separately.',
        },
        {
          q: 'What does a self-healing ring do?',
          options: ['Locates, isolates and restores automatically, often within a minute', 'Repairs the damaged cable section by itself, using a jointing robot', 'Prevents all faults by switching off cables that run too warm', 'Replaces the protection relays in the substation with software'],
          answer: 'Locates, isolates and restores automatically, often within a minute',
          why: 'The system runs the switching steps itself instead of an operator.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Remote-controlled switch', 'Load-break switch with a motor drive that the control room opens and closes remotely'],
            ['Fault indicator', 'Shows or reports that fault current has passed'],
            ['Self-healing ring', 'Finds, isolates and restores faults automatically'],
            ['Customer minutes', 'The number of customers without power times the minutes they are without'],
          ],
          why: 'The remote-controlled switch and the indicator are the devices, the self-healing ring the next step, and customer minutes the measure with which you count the gain.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a self-healing ring in order.',
          kind: 'order',
          items: [
            'The system finds the fault',
            'The system opens the switches around the fault',
            'The system closes the open point, so the rest gets power again',
          ],
          why: 'First the fault must be found, then the switches around it are opened, and finally the open point closes, so the rest of the ring gets power again.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. The team wants to install remote switches in 500 secondary substations next year, chosen “where installation is easiest”.',
        ask: 'What do you ask about the selection?',
        model: 'Which rings cause the most customer minutes today, and where in those rings would a switch point split them best? Easy installation is nice, but the benefit sits in rings with many customers, frequent faults and long travel times. Can we rank the candidates on expected customer minutes saved per euro, and then check installability?',
        rubric: [
          'Asks for outage data per ring',
          'Links the choice to customers, fault frequency and travel time',
          'Proposes ranking on benefit per euro before ease of installation',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds why a few remote switches in the MV grid can cut outage time so much.',
      terms: [
        { term: 'Distribution automation', def: 'Remote control and monitoring of the MV grid.' },
        { term: 'Remote-controlled switch', def: 'Motor-driven load-break switch that the control room opens and closes over a communication link.' },
        { term: 'Fault indicator', def: 'Device that shows or reports whether fault current has passed it.' },
        { term: 'Self-healing ring', def: 'A ring that locates, isolates and restores faults automatically.' },
        { term: 'Customer minutes', def: 'Number of customers off × minutes without power.' },
      ],
    },
    {
      id: 'eng.switchgear.substation',
      gist: 'Protection depends on the station battery and an intact trip circuit; if those have failed silently, a fault takes down a whole busbar section.',
      title: 'Inside the substation: busbars, couplers and the battery',
      pre: [
        {
          q: 'A storm cuts the AC supply to a substation’s own lights and sockets. A cable fault follows on one feeder. What lets the protection still trip the breaker?',
          options: ['The fault current itself drives the breaker open', 'The station battery', 'A technician who drives out and opens the breaker by hand', 'Nothing; the breaker cannot trip without AC power'],
          answer: 'The station battery',
          why: 'Relays, trip coils and remote control run on DC from a station battery, so protection works when the AC supply is gone.',
        },
      ],
      parts: [
        {
          id: 'rails',
          title: 'Busbars and incomers',
          teach: [
            'An HV/MV substation steps high voltage, for example 150 kV, down to 10 or 20 kV for the MV feeders. Its heart on the MV side is the busbar: the thick conductor in a station that all incoming and outgoing circuits connect to.\n\nTransformers feed the busbar through their own breakers, the incomers; every feeder leaves through its own panel. A large station has its busbar in sections, so one fault or one job does not take everything out.',
          ],
          ask: ['r5'],
        },
        {
          id: 'couplers',
          title: 'Bus coupler and switching station',
          teach: [
            'Two sections are joined by a bus coupler: a panel with a breaker that connects or separates them. Open, each section has its own transformer, which keeps the fault level down. Closed, both transformers share the load, and if one trips the other carries on.\n\nSome stations have a double busbar: two parallel busbars, so each feeder can be moved from one to the other, for maintenance without an outage. Between substation and ring, some operators have switching stations: MV-only stations with breakers that split long feeders.',
          ],
          ask: ['r1'],
        },
        {
          id: 'battery',
          title: 'The station battery',
          teach: [
            'Everything that protects runs on DC from the station battery, often 110 V, with a charger on the AC supply. It feeds the relays, the trip coils that open the breakers, and the remote control link. That way the protection still works when a fault has taken the AC away, which is exactly when it is needed.\n\nThe battery is sized for hours of standing load plus the trip pulses at the end.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'tripcircuit',
          title: 'Trip circuit and the failure chain',
          teach: [
            'A breaker only opens if its trip circuit, the wiring from relay to trip coil, is intact. A loose wire or a burnt coil shows nothing in normal service. Trip circuit supervision sends a small current through it all the time and alarms when it is broken.\n\nThe failure chain is quiet: battery flat or trip circuit broken, feeder fault, breaker does not open. Then the backup protection upstream trips the transformer incomer, and a whole busbar section is out instead of one feeder.',
          ],
          example: {
            kind: 'faded',
            text: 'At a 150/10 kV substation, a feeder fault is cleared not by the feeder breaker but after 1.1 s by the transformer incomer: 14 feeders and 9,000 customers are out for 40 minutes. The event log shows a “DC fault” alarm for the station battery that started three weeks earlier and was acknowledged daily in the control room.',
            ask: 'What probably happened, and what do you ask?',
            reveal: 'Likely the battery or its supply was too weak to trip the feeder breaker, so the backup protection on the incomer cleared the fault, later and wider: selectivity lost through the DC system, not the settings.\n\nAsk: why was a DC alarm acknowledged for three weeks without a work order? Who owns DC alarms, and what priority do they get? Are other stations showing the same alarm now? Is trip circuit supervision fitted and connected here? And how did the event count in the outage figures: 360,000 customer minutes from one quiet alarm.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Batteries and alarms in practice',
          teach: [
            'On site you see a separate battery room or cabinet, a charger with alarm lights, and relays that show “trip circuit healthy”. Many operators test batteries yearly with a load test.\n\nTypical failures: a charger alarm that has been on for weeks, batteries past their life, a trip circuit alarm switched off because it kept flickering. Experts argue about duplicating batteries and trip coils in MV stations; HV stations usually have two. A sharp question: “When was the station battery last load-tested, and who sees its alarms?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The feeder breaker never got the trip. The station battery was gone, so the incomer took the whole section out.”',
      recall: [
        {
          q: 'A storm takes the AC supply away from a substation. What must the station battery be sized for to keep the protection working then?',
          options: ['The current of the customers on the busbar for the length of the outage', 'Hours of quiescent current for relays and remote control, plus the trip pulses at the end', 'A few seconds, enough to open one breaker', 'Energy to restart the station after the outage'],
          answer: 'Hours of quiescent current for relays and remote control, plus the trip pulses at the end',
          why: 'Relays, trip coils and remote control run on the battery. It is sized for hours of quiescent current plus the trip pulses at the end, so the protection works when the AC supply is gone.',
        },
        {
          q: 'What does a closed bus coupler do?',
          options: ['It splits the busbar so a fault there is fed by fewer sources', 'It earths the busbar section so crews can do maintenance on it', 'It joins two busbar sections, so the transformers share the load', 'It measures the current going into the substation from the HV side'],
          answer: 'It joins two busbar sections, so the transformers share the load',
          why: 'Closed, both sections and their transformers work together; the price is a higher fault level.',
        },
        {
          q: 'Why does protection in a substation run on DC from a battery?',
          options: ['So it works when a fault takes away the AC supply', 'Because relays measure DC currents more precisely than AC', 'Because breakers can only be opened by direct current', 'To save energy'],
          answer: 'So it works when a fault takes away the AC supply',
          why: 'Faults often take the AC supply away; the protection must work exactly then.',
        },
        {
          q: 'What does trip circuit supervision detect?',
          options: ['A protection setting that no longer fits the network', 'A breaker that has done too many operations', 'A fault on the feeder before the relay sees it', 'A break in the wiring from relay to trip coil'],
          answer: 'A break in the wiring from relay to trip coil',
          why: 'A broken trip circuit shows nothing in normal service; supervision makes it visible before a fault does.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Busbar', 'The thick conductor that all incoming and outgoing circuits connect to'],
            ['Bus coupler', 'A panel with a breaker that connects or separates two busbar sections'],
            ['Station battery', 'The DC supply for relays, trip coils and remote control'],
            ['Trip circuit supervision', 'A small constant current that alarms if the trip circuit is broken'],
          ],
          why: 'The busbar connects the panels, the coupler connects or separates sections, the battery powers the protection without AC, and the supervision spots a quietly broken trip circuit.',
        },
        {
          q: 'A large substation has its MV busbar divided into sections instead of one continuous busbar. What does that give?',
          options: ['The busbar can be fed from the high-voltage side without a transformer', 'The fault current becomes larger, so relays respond faster', 'One fault or one job does not take down the whole busbar', 'The sections need a station battery of their own'],
          answer: 'One fault or one job does not take down the whole busbar',
          why: 'A large station has its busbar in sections, so one fault or one job does not take everything down.',
        },
      ],
      practice: [
        {
          q: 'Put the failure chain of the quiet fault in order, first to last.',
          kind: 'order',
          items: [
            'The battery is flat or the trip circuit is quietly broken',
            'A fault occurs on a feeder panel',
            'The feeder breaker does not open',
            'The backup protection trips the transformer incomer',
            'A whole busbar section is down instead of one panel',
          ],
          why: 'A quiet fault in the battery or trip circuit shows nothing in normal operation. Only at a fault does the feeder breaker not open, and the backup protection higher up takes out a whole busbar section.',
        },
      ],
      situation: {
        scene: 'You’re helping a regional grid operator cut its alarm load in the control room: 4,000 alarms a day. A team lead proposes to suppress all “DC” and “trip circuit” alarms from substations, “because they’re mostly flickering and nobody acts on them anyway”.',
        ask: 'What do you ask?',
        model: 'Those alarms tell us whether the protection can still trip; suppressing them removes the only sign before a fault. Why do they flicker: bad contacts, ageing batteries, a wrong threshold? I’d rather fix the cause per station and route the real ones to a work order with a set priority. Can we pull the list of stations with the most of these alarms?',
        rubric: [
          'Explains what DC and trip circuit alarms protect',
          'Asks for the cause of the flickering instead of suppressing',
          'Proposes a route from alarm to work order with priority',
        ],
      },
      sayIt: 'Explain to a control room manager in 60 seconds why a flat station battery can turn one feeder fault into a whole-station outage.',
      terms: [
        { term: 'Busbar', def: 'The thick conductor in a station that all incoming and outgoing circuits connect to.' },
        { term: 'Bus coupler', def: 'A panel with a breaker that connects or separates two busbar sections.' },
        { term: 'Switching station', def: 'An MV-only station with breakers that splits long feeders, between substation and ring.' },
        { term: 'Station battery', def: 'The DC supply, often 110 V, that keeps relays, trip coils and remote control working without AC.' },
        { term: 'Trip circuit supervision', def: 'A small constant current through the trip circuit that alarms when the circuit is broken.' },
      ],
    },
    {
      id: 'eng.switchgear.sf6',
      gist: 'The F-gas regulation sets a date per voltage for new switchgear without F-gases; what is installed may stay, so you manage a mixed fleet.',
      title: 'Phasing out SF6 across a fleet',
      pre: [
        {
          q: 'Since 1 January 2026, may a Dutch grid operator put a new SF6-insulated 10 kV ring main unit into service?',
          options: ['Yes, if the gas is reported to the regulator every year', 'Yes, as long as the unit leaks less than 0.1% a year', 'Only in stations that already contain SF6 units', 'In principle no; only narrow exceptions remain'],
          answer: 'In principle no; only narrow exceptions remain',
          why: 'The F-gas Regulation bans new MV switchgear up to 24 kV that relies on F-gases from 2026. Exceptions exist, for example for equipment ordered before 11 March 2024 or after a tender without real alternatives.',
        },
      ],
      parts: [
        {
          id: 'dates',
          title: 'Dates per voltage level',
          teach: [
            'The F-gas Regulation (EU) 2024/573 sets dates by voltage for putting new switchgear with F-gases into service. MV up to 24 kV: from 1 January 2026. Above 24 up to 52 kV: from 1 January 2030. HV from 52 up to 145 kV: from 2028, and above 145 kV (or above 50 kA) from 2032, for gases with a GWP of 1 or more.\n\nGWP, global warming potential, compares a gas with CO2 over 100 years: CO2 is 1, SF6 about 23,500.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'exceptions',
          title: 'The narrow exceptions',
          teach: [
            'The exceptions are narrow. Switchgear ordered (contract signed) before 11 March 2024 may still be installed, with proof. Extensions that avoid replacing a whole board, and repairs with the same gas and amount, are allowed.\n\nThe tender exemption: if a tender finds no or only one supplier of a suitable F-gas-free design, an F-gas with a GWP below 1,000 is allowed for two years. The operator informs the ILT, the Dutch environment and transport inspectorate, which must also hear of every new F-gas MV unit up to 24 kV.',
          ],
          example: {
            kind: 'faded',
            text: 'A project at Enexis builds a new 20 kV ring for a business park in 2027. The supplier of the SF6-free 24 kV RMU quotes 40 weeks delivery. In the warehouse stand 12 SF6 RMUs left over from an older framework contract. The project lead proposes to use those to keep the date.',
            ask: 'May that, and what do you ask?',
            reveal: 'Possibly, but only if those units were ordered before 11 March 2024 and that can be proven, for example with the order and delivery papers; otherwise putting them into service is banned since 2026. If they qualify, putting them into service must still be reported to the ILT.\n\nAsk: when exactly were they ordered, and under which contract? Does using them add another type to the region’s installed base, with its own training? What do 12 extra SF6 units mean for leaks and gas recovery over 40 years? And is the 40-week delivery the real limit, or can the job be phased?',
          },
          ask: ['r4'],
        },
        {
          id: 'installed',
          title: 'What is installed may stay',
          teach: [
            'The installed fleet may stay. But from 1 January 2035 servicing must in principle use recycled SF6: gas recovered from old equipment and cleaned, not newly made gas. So every unit taken out must be emptied by certified technicians, and the gas counted.\n\nFor a grid operator this is a decades-long programme: tens of thousands of SF6 units remain in service, while every new station is SF6-free.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixed',
          title: 'A mixed fleet',
          teach: [
            'The transition creates a mixed fleet: SF6, vacuum with dry air, solid-insulated, and old Magnefix in one region, often in one ring. Each type has its own operating steps, spare parts and training. More types means more chances of a wrong step.\n\nAlternatives differ too. Vacuum with dry air is larger at higher voltages; gas mixtures with fluoronitriles have a much lower GWP than SF6, but are still F-gases and so out for new MV up to 24 kV.',
          ],
          ask: ['r5'],
        },
        {
          id: 'register',
          title: 'Order and register',
          teach: [
            'Experts argue about the order of replacement. Some say: only replace SF6 units at end of life, because their leak rate is low. Others say: first the leaking units and types with known issues, because one leak can equal tonnes of CO2.\n\nTypical failure: no reliable register of how much gas is where, so leaks and recovery cannot be checked. A sharp question: “Do we know, per station, how much SF6 is installed and how much we topped up last year?”',
          ],
          ask: ['r0', 'c0'],
        },
      ],
      said: 'What engineers say: “Those units in the warehouse were ordered in 2023, we have the papers. Otherwise they stay there.”',
      recall: [
        {
          q: 'A grid operator wants to know whether its SF6 fleet leaks and how much it topped up last year, but does not know per station how much gas there is. What must it put in order first?',
          options: ['A plan to replace the SF6 switchgear within a year', 'An application to the ILT for an exception for the whole fleet', 'A fixed leak allowance of 1% a year for the whole fleet', 'A reliable register of how much gas is where and what was topped up'],
          answer: 'A reliable register of how much gas is where and what was topped up',
          why: 'Without a register you do not know how much gas is where and how much was topped up, so leaks and recovery cannot be checked. That is the typical mistake.',
        },
        {
          q: 'From when are new F-gas switchgear units above 24 kV up to 52 kV banned?',
          options: ['1 January 2026, the same date as for 24 kV', '1 January 2030', '1 January 2035, together with virgin SF6', 'Never; only up to 24 kV is covered'],
          answer: '1 January 2030',
          why: 'Up to 24 kV: 2026; above 24 to 52 kV: 2030. The 2035 date is about servicing with recycled SF6.',
        },
        {
          q: 'What does GWP compare?',
          options: ['How fast a gas leaks through a seal, compared with air', 'How well a gas insulates compared with dry air', 'How strongly a gas warms the climate compared with CO2', 'How much a gas costs to recover compared with SF6'],
          answer: 'How strongly a gas warms the climate compared with CO2',
          why: 'Global warming potential over 100 years: CO2 is 1, SF6 about 23,500.',
        },
        {
          q: 'What changes from 1 January 2035 for the installed SF6 fleet?',
          options: ['Servicing must in principle use recycled SF6', 'All installed SF6 switchgear must be removed', 'SF6 units may no longer be operated at all', 'Nothing; the rules only cover new equipment'],
          answer: 'Servicing must in principle use recycled SF6',
          why: 'Installed units may stay; topping up and servicing then use recovered and cleaned gas, with narrow exceptions.',
        },
        {
          q: 'Match each rule or term to what it means.',
          kind: 'match',
          pairs: [
            ['Above 24 up to 52 kV', 'New switchgear with F-gases banned from 1 January 2030'],
            ['GWP', 'How strongly a gas warms the climate over 100 years, compared with CO2'],
            ['Ordered before 11 March 2024', 'May still be installed, with proof'],
            ['Tender exemption', 'Two years of an F-gas with a GWP under 1,000, if no real F-gas-free offer exists'],
          ],
          why: 'The date depends on the voltage, GWP compares gases with CO2, and the exceptions are narrow: an order from before 11 March 2024, or a tender without a real F-gas-free offer.',
        },
        {
          q: 'A region gets SF6 RMUs, vacuum types with dry air and old Magnefix types side by side in one ring. What becomes the biggest operational risk?',
          options: ['Higher network losses, because each type has its own voltage drop', 'Lower availability of gas, because SF6 becomes scarce', 'A wrong operating step, because each type has its own steps, parts and training', 'A lower fault level on the busbar, because the types differ'],
          answer: 'A wrong operating step, because each type has its own steps, parts and training',
          why: 'Each type has its own operating steps, spare parts and training. More types in one ring means more chance of a wrong step.',
        },
      ],
      practice: [
        {
          q: 'A grid operator must choose which SF6 switchgear to replace first. What is the best first step?',
          kind: 'best',
          options: ['Replace the units in order of age, oldest first', 'Replace first the units with a leak history or known type problems', 'Replace first the units with the most gas, regardless of leak history', 'Wait until the end of life, because SF6 switchgear leaks little'],
          answer: 'Replace first the units with a leak history or known type problems',
          close: 'Wait until the end of life, because SF6 switchgear leaks little',
          why: 'One leaking unit can weigh more in CO2 than many tight ones, so an order based on leak history and type problems beats pure end of life. Waiting can be defensible for units whose register shows they are tight.',
        },
        {
          q: 'Put the voltage levels in the order of the date from which new switchgear with F-gases is banned, early to late.',
          kind: 'order',
          items: [
            'MV up to 24 kV',
            'HV from 52 to 145 kV',
            'Above 24 up to 52 kV',
            'Above 145 kV',
          ],
          why: 'MV up to 24 kV goes first in 2026, HV from 52 to 145 kV follows in 2028, above 24 up to 52 kV in 2030 and above 145 kV in 2032.',
        },
      ],
      situation: {
        scene: 'You’re at Stedin in a steering group on the SF6 programme. Finance proposes to replace SF6 RMUs only at the end of their life, “because the law allows it and early replacement destroys value”.',
        ask: 'What do you ask?',
        model: 'Is that true for every unit? Do we know which units and types leak, and how much we topped up per station? One leaking unit can weigh more in CO2 than hundreds of tight ones, so a risk-based order may beat pure end of life. And what does the mixed fleet cost us in training and errors? Can we rank by leak record, type issues and condition before we choose?',
        rubric: [
          'Asks for leak and top-up data per unit or type',
          'Weighs climate impact and operating risk against book value',
          'Proposes a risk-based order instead of one rule for all',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds what the F-gas Regulation means for a grid operator’s switchgear over the next ten years.',
      terms: [
        { term: 'F-gas Regulation', def: 'EU Regulation 2024/573 that phases out fluorinated gases, including in new switchgear by voltage level.' },
        { term: 'GWP', def: 'Global warming potential: how strongly a gas warms the climate over 100 years compared with CO2 (CO2 = 1, SF6 about 23,500).' },
        { term: 'Tender exemption', def: 'Temporary permission to use an F-gas with GWP below 1,000 when a tender shows no real F-gas-free supply.' },
        { term: 'Recycled SF6', def: 'SF6 recovered from old equipment and cleaned, required for servicing from 2035.' },
        { term: 'Mixed fleet', def: 'Several switchgear types side by side in one region or ring, each with its own steps, parts and training.' },
      ],
    },
    {
      id: 'eng.switchgear.protection',
      gist: 'Protection is instrument transformers, a relay and a breaker; its settings are an engineering product that must be rechecked when the network changes.',
      film: 'eng.switchgear.protection',
      title: 'Protection relays, CTs and VTs',
      pre: [
        {
          q: 'A protection relay at a 10 kV feeder needs to know the current, which can be hundreds of amperes. How does it measure it?',
          options: ['It is wired directly into the 10 kV cable', 'From the smart meters of the customers on the feeder', 'Someone reads the current off on site and types it into the relay by hand', 'Through a current transformer that brings it down to about 1 or 5 A'],
          answer: 'Through a current transformer that brings it down to about 1 or 5 A',
          why: 'Current and voltage transformers scale current and voltage down to safe, standard values for relays and meters.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'Transformers, relay and breaker',
          teach: [
            'A protection system has three parts. Measuring transformers scale the real values down to safe, standard values: a current transformer (CT) of 400/1 A turns 400 A in the cable into 1 A; a voltage transformer (VT) turns 10 kV into about 100 V.\n\nA protection relay compares these values with its settings. When it decides there is a fault, it sends a trip signal, and the circuit breaker opens.',
          ],
          film: true,
          ask: ['r0', 'c0'],
        },
        {
          id: 'overcurrent',
          title: 'Overcurrent in two stages',
          teach: [
            'Overcurrent protection trips when the current stays above a set value for a set time. Usually there are two stages: a lower setting with a delay, for overload and distant faults, and a high setting that trips almost instantly for heavy short circuits close by.\n\nThe lower setting must sit above the highest normal load and below the lowest fault current: the current of a fault at the far end of the feeder.',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder has a maximum load of 300 A and the smallest fault current at the far end is 2,000 A. The CT is 400/1 A. The engineer sets the first stage at 450 A, 1.5 times the maximum load, with 0.5 s delay: on the relay side of that 400/1 A CT that is 1.125 A.\n\nThe second stage is set at 4,000 A, instantaneous. A fault at the far end (2,000 A) trips on stage one after 0.5 s; a fault near the substation (12,000 A) trips immediately on stage two.',
          },
          ask: ['r1'],
        },
        {
          id: 'earthfault',
          title: 'Earth fault protection and neutral',
          teach: [
            'Earth-fault protection looks at current leaking to earth, measured as the sum of the three phase currents, which is zero when all is well.\n\nHow large that current gets depends on how the network’s star point, the common point of the three windings at the transformer, is earthed. Dutch MV networks differ: some earth it through a resistor, others through a coil, or not at all. With a coil or no earthing the current is small, so relays must be sensitive, often directional: seeing which way it flows.',
          ],
          ask: ['r2'],
        },
        {
          id: 'settings',
          title: 'Settings and inverters',
          teach: [
            'Modern relays are digital: they also record events and fault currents, which helps after a trip. Settings are an engineering product with an owner and a version, like a drawing.\n\nA wrong setting causes either unwanted trips or, worse, no trip at all. When the network changes, the settings must be checked. The inverters of a solar or wind park feed some fault current of their own, which can hide part of a fault from a relay upstream.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Relays in the substation',
          teach: [
            'In the substation you see relays with small screens and LEDs in the panel doors, and test sockets where technicians inject current to check a relay. Many operators test relays every few years.\n\nExperts argue about how often digital relays, which check themselves, still need testing. Typical failure: a setting changed on site and never recorded. A sharp question: “Who owns these settings, and when were they last checked against the network?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Check the relay settings after that solar park connects. The fault currents on that feeder have changed.”',
      recall: [
        {
          q: 'Why is there a 400/1 A current transformer between the MV cable and the protection relay of a panel?',
          options: ['It interrupts the fault when the current goes above 400 A', 'It amplifies the current, so the relay sees small leakage currents', 'It separates the cable from earth, so the relay stays without voltage', 'It scales the cable current down to a safe standard value for the relay'],
          answer: 'It scales the cable current down to a safe standard value for the relay',
          why: 'Instrument transformers scale the real values down to safe, standard values: a 400/1 A current transformer turns the cable current into a small current for the relay. The relay decides, the circuit breaker interrupts.',
        },
        {
          q: 'Where must the lower overcurrent setting lie?',
          options: ['Just below the normal load current, to be on the safe side', 'Above the highest normal load and below the lowest fault current', 'Exactly at the cable rating, the current the cable can carry', 'Above the highest fault current, so that it never trips by mistake at all'],
          answer: 'Above the highest normal load and below the lowest fault current',
          why: 'Otherwise it either trips on normal load or misses real faults.',
        },
        {
          q: 'What does earth-fault protection typically measure?',
          options: ['The voltage between two of the phases', 'The temperature of the cable insulation', 'The sum of the three phase currents', 'The power factor of the feeder load'],
          answer: 'The sum of the three phase currents',
          why: 'In a healthy network the sum is zero; current leaking to earth makes it non-zero.',
        },
        {
          q: 'A new solar park is connected to a feeder. What should happen to the protection?',
          options: ['The settings should be checked against the new fault currents', 'Nothing: protection works independently of what is on the network', 'The relay should be removed, because the park protects itself', 'The feeder breaker should be replaced by a much heavier one'],
          answer: 'The settings should be checked against the new fault currents',
          why: 'New sources change fault currents and can make existing settings wrong.',
        },
        {
          q: 'Match each part or term to what it does.',
          kind: 'match',
          pairs: [
            ['Current transformer', 'Scales high currents down to 1 or 5 A for relays and meters'],
            ['Voltage transformer', 'Scales high voltages down to about 100 V'],
            ['Overcurrent protection', 'Trips when the current stays above a set value for a set time'],
            ['Neutral point', 'The common point of the three windings; how it is earthed sets the earth fault current'],
          ],
          why: 'The instrument transformers scale down, the overcurrent protection watches the current over time, and the neutral point decides how large an earth fault current becomes.',
        },
      ],
      practice: [
        {
          q: 'Put the path of a protection in order, from measurement to trip.',
          kind: 'order',
          items: [
            'The current transformer scales the cable current down',
            'The relay compares the value with its settings',
            'The relay gives the trip signal',
            'The circuit breaker opens',
          ],
          why: 'A protection has three parts: instrument transformers scale down, the relay compares with its settings and gives the trip signal, and the circuit breaker opens.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. After a feeder tripped unexpectedly twice in a month without any visible fault, the planner wants to know “if we can just set the relay a bit higher”.',
        ask: 'What do you ask?',
        model: 'What did the relay record at those trips: which stage, what current, and what was the load at that moment? If load has grown, the setting may be too close to normal load; but raising it blindly could mean a real fault far down the feeder is no longer seen. Who owns the settings, and can they review it against the current minimum fault current?',
        rubric: [
          'Asks for the relay’s recorded event data',
          'Recognises the risk of a setting that no longer sees real faults',
          'Involves the owner of the settings for a proper review',
        ],
      },
      sayIt: 'Explain to a non-technical manager in 60 seconds how a protection relay knows when to trip a breaker.',
      terms: [
        { term: 'Current transformer', def: 'CT: scales high currents down to 1 or 5 A for relays and meters.' },
        { term: 'Voltage transformer', def: 'VT: scales high voltages down to about 100 V.' },
        { term: 'Protection relay', def: 'Device that compares measured current and voltage with its settings and sends the trip signal to the breaker.' },
        { term: 'Overcurrent protection', def: 'Trips when current stays above a set value for a set time.' },
        { term: 'Earth-fault protection', def: 'Trips on current leaking to earth, seen as the sum of the three phase currents.' },
        { term: 'Star point', def: 'The common point of the three windings of a transformer; how it is earthed sets the earth-fault current.' },
      ],
    },
    {
      id: 'eng.switchgear.selectivity',
      gist: 'Selectivity means only the protection closest to the fault trips, so as few customers as possible lose power.',
      film: 'eng.switchgear.selectivity',
      figure: 'eng.switchgear.selectivity',
      title: 'Selectivity',
      pre: [
        {
          q: 'A short circuit occurs in one LV street cable. In a well-designed grid, what switches off?',
          options: ['Only the fuse of that street cable', 'The whole secondary substation', 'The whole MV ring of stations', 'The feeder breaker in the substation'],
          answer: 'Only the fuse of that street cable',
          why: 'Selectivity means the protection closest to the fault clears it, and everything upstream stays on.',
        },
      ],
      parts: [
        {
          id: 'nearest',
          title: 'Only the nearest one trips',
          teach: [
            'Selectivity means that only the protection closest to the fault trips, so as few customers as possible lose power. Everything upstream, closer to the source, stays on.\n\nA fault in a low-voltage (LV) street cable should blow that cable’s fuse in the secondary substation, not the transformer’s MV fuse, and certainly not the feeder breaker in the substation.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'grading',
          title: 'Time grading and the time step',
          teach: [
            'Time grading is the most common method for relays. The relay closest to the fault is set fastest; each relay upstream waits a little longer. In Dutch MV grids, graded relays sit in substations, switching stations and large customer stations; ordinary secondary substations have none.\n\nThe extra delay per step is the grading margin, typically 0.3 to 0.4 s. It covers the breaker’s opening time, the relay’s small run-on after the current stops, and measuring tolerances.',
          ],
          ask: ['r1'],
        },
        {
          id: 'backup',
          title: 'Backup and its price',
          teach: [
            'Time grading also gives backup protection: if the nearest breaker fails to open, the next one upstream still clears the fault, just later and with more customers off.\n\nThe price is speed: the relay nearest the source waits longest, while faults there carry the highest current. Experts argue how far to push this; relays that talk to each other over a communication link can trip faster without losing selectivity.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'fuses',
          title: 'Coordinating fuses',
          teach: [
            'Fuses are graded by size and by their time-current curve: a graph of how fast a fuse or relay trips at each current. For general-purpose LV fuses of the same type, a rule of thumb is that the upstream fuse should be at least about 1.6 times the rating of the downstream one.\n\nBetween a station’s MV fuse and its LV fuses, engineers compare the curves to make sure the LV fuse goes first.',
            'Without selectivity, a small fault becomes a big outage: one bad street cable takes out a whole ring of 2,000 customers. Selectivity can also break when the network changes: a new feed point, a cable section moved to another ring, or larger fuses fitted “because they kept blowing”.\n\nA sharp question after a large outage: “Which device should have cleared this fault, and why didn’t it?”',
          ],
          example: {
            kind: 'worked',
            text: 'A secondary substation feeds six LV cables, each with a 250 A fuse. A technician replaces a fuse that keeps blowing on one cable with a 400 A one. Months later, a fault on that cable does not blow the 400 A fuse fast enough; the MV fuse of the transformer blows first.\n\nResult: all six cables, 180 homes, lose power instead of 30. The fix: back to 250 A on that cable, and find out why it kept blowing, probably an overloaded cable that needs splitting or reinforcing.',
          },
          ask: ['r2', 'r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Someone put a bigger fuse in and now it’s not selective. The transformer fuse goes first.”',
      recall: [
        {
          q: 'A relay higher up in the grid, closer to the source, is set slower than the relay below it. What is the price of that?',
          options: ['Faults close to the source, with the highest fault current, are cleared the slowest', 'The relay at the source trips before the fault is there', 'The backup protection falls away, so a fault is no longer cleared', 'The time step must get smaller the higher the relay sits'],
          answer: 'Faults close to the source, with the highest fault current, are cleared the slowest',
          why: 'Each step up adds a time step, so the relay nearest the source waits the longest, while faults there have the highest current. That is the price of time grading.',
        },
        {
          q: 'What does time grading do?',
          options: ['It makes all relays along the feeder trip at the very same moment, to be fast', 'It switches the ring over automatically to the other side after a fault', 'It measures the length of the cable to the fault from the substation', 'It lets the nearest relay trip first and upstream relays wait a little longer'],
          answer: 'It lets the nearest relay trip first and upstream relays wait a little longer',
          why: 'Each step upstream adds a delay so the nearest device clears the fault first.',
        },
        {
          q: 'Why is fitting a larger fuse “because it kept blowing” risky?',
          options: ['Larger fuses cost more and the budget is tight', 'It can break selectivity so an upstream fuse blows first', 'Larger fuses do not fit in the standard fuse holders in the station', 'A larger fuse lowers the voltage for all the homes on that cable'],
          answer: 'It can break selectivity so an upstream fuse blows first',
          why: 'Then a fault takes out many more customers, and the cause stays hidden.',
        },
        {
          q: 'What is the backup function of time grading?',
          options: ['It stores energy for restarting the station after an outage', 'It restores the supply automatically within a minute', 'If the nearest device fails, the next one upstream still clears the fault', 'It doubles the fault current, so that all the fuses downstream blow faster'],
          answer: 'If the nearest device fails, the next one upstream still clears the fault',
          why: 'The upstream relay is set slightly slower, so it acts as backup.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Selectivity', 'Only the protection closest to the fault trips'],
            ['Time step', 'The extra delay per step, usually 0.3 to 0.4 s'],
            ['Backup protection', 'The next device above clears the fault later if the nearest fails'],
            ['Time-current characteristic', 'Graph of how fast a fuse or relay trips at each current'],
          ],
          why: 'Selectivity is the goal, the time step the means for relays, the backup protection the safety net, and the time-current characteristic the tool to check it.',
        },
        {
          q: 'Why does a grid operator want selectivity in its grid?',
          options: ['So the fault current in the grid stays lower', 'So as few customers as possible lose power in a fault', 'So the protections trip at the same moment in a fault', 'So a fault is automatically rerouted through the ring'],
          answer: 'So as few customers as possible lose power in a fault',
          why: 'Only the protection closest to the fault trips, so as few customers as possible lose power. Everything above it, closer to the source, stays on.',
        },
      ],
      practice: [
        {
          q: 'What can break selectivity in an existing grid? Pick all that apply.',
          kind: 'all',
          options: ['A new fuse of the same rating as the old one', 'A new supply point in the grid', 'Periodic testing of the relays', 'A larger fuse because the old one kept blowing', 'An extra earth connection at the substation'],
          answers: ['A new supply point in the grid', 'A larger fuse because the old one kept blowing'],
          why: 'Selectivity can break when the grid changes, for example through a new supply point, or through larger fuses fitted because they kept blowing. A fuse of the same rating, testing and an earth connection do not change the coordination.',
        },
      ],
      situation: {
        scene: 'You’re reviewing outage data at a regional grid operator. Several LV faults led to the whole secondary substation going out instead of one street cable. The field team says: “That just happens sometimes.”',
        ask: 'What do you ask?',
        model: 'In those cases, which fuse blew, and were the LV fuses on those cables the standard size? If larger fuses were fitted to stop nuisance blowing, the selectivity with the transformer fuse may be gone. Can we check the fitted fuses against the standard in those stations, and look at why the original fuses blew in the first place?',
        rubric: [
          'Asks which device operated and which fuse sizes are fitted',
          'Links non-standard fuses to loss of selectivity',
          'Asks for the root cause of the original fuse blowing',
        ],
      },
      sayIt: 'Explain to a customer service team lead in 60 seconds why a fault in one street sometimes takes out a whole neighbourhood.',
      terms: [
        { term: 'Selectivity', def: 'Only the protection closest to the fault trips; everything upstream stays on.' },
        { term: 'Time grading', def: 'Upstream relays are set progressively slower than downstream ones.' },
        { term: 'Grading margin', def: 'The extra delay per step, typically 0.3 to 0.4 s.' },
        { term: 'Backup protection', def: 'The next device upstream that clears the fault, later, if the nearest one fails.' },
        { term: 'Time-current curve', def: 'Graph of how fast a fuse or relay trips at each current; used to check selectivity.' },
      ],
    },
    {
      id: 'eng.switchgear.shortcircuit',
      gist: 'The maximum fault current sets the ratings of switchgear and cables; the minimum, at the end of the feeder, checks that protection still trips.',
      title: 'Calculating short-circuit current',
      pre: [
        {
          q: 'A protection engineer calculates both the largest and the smallest possible fault current on a feeder. What is the smallest one mainly used for?',
          options: ['Checking the relay still sees a far-end fault', 'Calculating the losses in the transformer', 'Choosing the rating of the switchgear and cables', 'Setting the voltage of the transformer’s tap changer'],
          answer: 'Checking the relay still sees a far-end fault',
          why: 'The maximum fault current sizes the equipment; the minimum must still be above the relay’s setting, or a distant fault is missed.',
        },
      ],
      parts: [
        {
          id: 'ohm',
          title: 'Ohm’s law for a fault',
          teach: [
            'How big is a fault current? The international method is IEC 60909. Its core is Ohm’s law: the initial short-circuit current, the fault current in the first cycles, equals the source voltage divided by everything between the source and the fault.\n\nIn formula: current = c × U / (1.73 × Z), with U the network voltage and Z the short-circuit impedance, the total opposition to current of grid, transformer and cable up to the fault, in ohms.',
          ],
          ask: ['r3'],
        },
        {
          id: 'factor',
          title: 'Maximum and minimum fault current',
          teach: [
            'The voltage factor c covers the fact that the voltage before a fault can be higher or lower than nominal. For MV, IEC 60909 uses c = 1.1 for the maximum fault current and c = 1.0 for the minimum.\n\nThe maximum, with all sources on and c = 1.1, sizes switchgear and cables. The minimum fault current, with the weakest source arrangement and the fault at the far end, checks that protection still trips, often for a two-phase fault: about 87% of the three-phase value.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'impedance',
          title: 'Impedances from the nameplate',
          teach: [
            'The impedances come from the nameplates. A transformer’s impedance is given as a percentage, uk: the share of its rated voltage needed to drive rated current through a short circuit. A 40 MVA transformer with uk = 12% delivers, behind a strong grid at 10 kV, about 333 MVA, roughly 19.2 kA. A higher uk limits the fault level more, but drops more voltage.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sources',
          title: 'Grid, cables and sources',
          teach: [
            'The HV grid behind the transformer adds a small impedance; cables add impedance per kilometre, so the fault current drops along a feeder. Generators and large motors add fault current; inverters add only a little, typically 1 to 1.5 times their rated current.\n\nA real study adds the impedances as complex numbers in software such as Vision or PowerFactory. Adding the plain values by hand gives a quick estimate, good enough to see whether a question is close.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'customers',
          title: 'The fault level for customers',
          teach: [
            'Grid operators give customers the fault level at their connection; customers need it to choose their own switchgear and to set their main protection. The value changes as the grid changes, so a value from ten years ago may be wrong.\n\nExperts argue about which source arrangements to count for the minimum: a rare situation can push the minimum so low that settings become hard. A sharp question: “Is this the maximum or the minimum fault current, and with which sources on?”',
          ],
          example: {
            kind: 'faded',
            text: 'A 150/10 kV substation has one 40 MVA transformer, uk 12%. The fault level of the 150 kV grid is 5,000 MVA. A 10 kV feeder runs 8 km, with about 0.16 Ω per km. The switchgear is rated 20 kA; the feeder relay’s first stage is set at 2,000 A.',
            ask: 'What do you conclude about the switchgear and about the protection on this feeder, and what do you ask?',
            reveal: 'In ohms the transformer is 0.3 Ω and the 150 kV grid behind it about 0.022 Ω: together about 0.322 Ω at the busbar. That puts the maximum fault current at about 19.7 kA, close to the 20 kA rating. At the far end of the feeder the cable adds about 1.3 Ω, about 1.60 Ω in all: the minimum fault current there is about 3.6 kA, or about 3.1 kA for a two-phase fault, still comfortably above the 2,000 A stage.\n\nConclusion: protection is fine, but the switchgear has almost no margin. Any extra source on this busbar needs a fault level check first.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That’s the maximum with c is 1.1. For the settings I need the minimum at the end of the feeder.”',
      recall: [
        {
          q: 'Two transformers of equal rating have an impedance uk of 5% and 10%, behind a strong grid. How do their fault levels on the MV side compare?',
          options: ['The 5% transformer delivers roughly twice as much', 'The 10% transformer delivers roughly twice as much', 'The two deliver the same, because the rating is equal', 'The 5% transformer delivers roughly half'],
          answer: 'The 5% transformer delivers roughly twice as much',
          why: 'The transformer limits the fault level to about its rating divided by uk. At half the uk that is roughly twice as much; a higher uk limits more, but drops more voltage.',
        },
        {
          q: 'What is the maximum fault current mainly used for?',
          options: ['Checking that the relay sees a fault at the far end', 'Setting the grading margin between relays', 'Calculating the customer minutes of an outage', 'Sizing switchgear and cables'],
          answer: 'Sizing switchgear and cables',
          why: 'Equipment must survive the worst case; the minimum is for protection sensitivity.',
        },
        {
          q: 'Which voltage factor c does IEC 60909 use for the maximum fault current in MV networks?',
          options: ['0.9', '1.1', '1.0', '2.5'],
          answer: '1.1',
          why: 'c = 1.1 for the maximum, c = 1.0 for the minimum in MV networks.',
        },
        {
          q: 'Why does the fault current fall along a feeder?',
          options: ['The relays along the way absorb part of the current', 'The voltage factor c drops with every kilometre', 'The cable adds impedance with every kilometre', 'Customers on the feeder take part of the fault current'],
          answer: 'The cable adds impedance with every kilometre',
          why: 'More impedance between source and fault means less current: Ohm’s law.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['IEC 60909', 'International standard for calculating short-circuit currents in three-phase AC grids'],
            ['Initial short-circuit current', 'The fault current in the first cycles of a fault, before it dies out'],
            ['Short-circuit impedance', 'The total resistance to current of grid, transformer and cable between the source and the fault'],
            ['Voltage factor', 'Factor c for the voltage before the fault: for MV 1.1 for the maximum and 1.0 for the minimum'],
          ],
          why: 'The standard gives the method, the initial short-circuit current is what you calculate, the impedance decides how large it gets, and the voltage factor c differs for the maximum and minimum.',
        },
        {
          q: 'Two new sources arrive on a busbar: a solar park with inverters and a rotating generator of equal rating. Which of the two adds the most fault current?',
          options: ['The solar park, because inverters feed a fault with a multiple of their rated current', 'They add the same, because the rating is equal', 'The generator, because inverters supply only 1 to 1.5 times their rated current', 'Neither, because sources add load and no fault current'],
          answer: 'The generator, because inverters supply only 1 to 1.5 times their rated current',
          why: 'Generators and large motors add a lot of fault current; inverters little, usually 1 to 1.5 times their rated current.',
        },
      ],
      practice: [
        {
          q: 'Which changes in the grid noticeably raise the fault level on a busbar? Pick all that apply.',
          kind: 'all',
          options: ['An extra transformer in parallel with the existing one', 'Making a cable feeder a kilometre longer', 'Connecting a large motor nearby', 'Connecting an extra customer load', 'A closed coupler between two busbar sections'],
          answers: ['An extra transformer in parallel with the existing one', 'Connecting a large motor nearby', 'A closed coupler between two busbar sections'],
          why: 'Every extra source or closed coupler feeds a fault. A longer cable adds impedance and lowers the fault current, and an extra load does not feed a fault.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer that is extending its 10 kV installation. The installer’s design uses a fault level from a 2014 letter of the grid operator. Since then, a substation transformer nearby was replaced by a larger one.',
        ask: 'What do you ask?',
        model: 'Can we ask the grid operator for the current fault level at our connection, both maximum and minimum? A larger transformer usually means a higher maximum, which may be above our switchgear rating, and the minimum matters for our main protection settings. Until we have the new values, the design is based on a number that may no longer be true.',
        rubric: [
          'Questions the age of the fault level value',
          'Asks for both maximum and minimum and what each is for',
          'Links a larger transformer to a higher fault level',
        ],
      },
      sayIt: 'Explain to a project engineer in 60 seconds the difference between the maximum and the minimum fault current, and what each is used for.',
      terms: [
        { term: 'IEC 60909', def: 'International standard for calculating short-circuit currents in three-phase AC networks.' },
        { term: 'Initial short-circuit current', def: 'The fault current in the first cycles of a fault, before it dies down.' },
        { term: 'Short-circuit impedance', def: 'The total opposition to current of grid, transformer and cable between the source and the fault, in ohms.' },
        { term: 'Voltage factor', def: 'Factor c in IEC 60909 for the voltage before the fault: for MV 1.1 for the maximum, 1.0 for the minimum.' },
        { term: 'Minimum fault current', def: 'The smallest fault current, at the far end and with the weakest sources; protection must still see it.' },
      ],
    },
    {
      id: 'eng.switchgear.studies',
      gist: 'Solar parks and other generators on MV feeders can cause blinding, sympathetic tripping and islanding, so redo the protection study when a large generator connects.',
      title: 'Protection in a grid full of solar parks',
      pre: [
        {
          q: 'A fault occurs on feeder A. A solar park on the healthy feeder B, next to it, feeds current into the fault through the substation busbar. What can happen on feeder B?',
          options: ['Nothing; a healthy feeder never trips', 'The solar park switches feeder A off by itself, at once', 'Its relay sees the park’s current and trips too', 'The fault current on B helps feeder A to clear faster'],
          answer: 'Its relay sees the park’s current and trips too',
          why: 'This is sympathetic tripping: a non-directional relay on B sees fault current flowing out of the park and trips a healthy feeder.',
        },
      ],
      parts: [
        {
          id: 'blinding',
          title: 'Blinding and sympathetic tripping',
          teach: [
            'Protection was designed for current flowing one way: from the substation out to the customers. Solar parks, wind turbines and batteries on MV feeders change that. Current can now flow back, and part of a fault current comes from the middle of the feeder.\n\nThat raises three classic problems: protection blinding, sympathetic tripping and islanding. Each is a reason to redo the protection study when a large generator connects.',
            'Protection blinding: a park between the substation and a fault feeds part of the fault current itself, so the relay in the substation sees less. A fault at the far end may drop below its setting and not trip, or trip late.\n\nSympathetic tripping: a fault on a neighbouring feeder draws current out of the park, backwards through its own feeder. A non-directional relay there trips a healthy feeder. The usual fix is directional overcurrent protection, which only trips for current flowing out to the fault.',
          ],
          example: {
            kind: 'faded',
            text: 'At Liander, a 10 kV feeder with a 12 MW solar park has tripped four times in two months without any fault on it. Each time, at the same moment, there was a cable fault on another feeder of the same substation. The relay on the park’s feeder is a non-directional overcurrent relay from 2004.',
            ask: 'What is probably going on, and what do you ask?',
            reveal: 'Likely sympathetic tripping: during the fault on the other feeder, the park fed current backwards through its own feeder to the busbar and on into the fault, and the non-directional relay tripped. The park and its customers lost supply for a fault elsewhere.\n\nAsk: do the relay records show the current direction and size at those moments? Was a protection study done when the park connected, and did it look at faults on the neighbouring feeders? The usual fix is a directional relay or element on this feeder. And while at it: is the substation relay still blinded for far-end faults?',
          },
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'island',
          title: 'Islanding and loss-of-mains',
          teach: [
            'Islanding: the feeder breaker opens, but the park keeps a piece of grid live on its own. That endangers crews who expect it to be dead and can damage equipment when the breaker closes again out of step.\n\nLoss-of-mains protection detects this from voltage and frequency, or from a signal from the substation, and switches the park off within seconds.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ridethrough',
          title: 'Fault ride-through',
          teach: [
            'The opposite demand is fault ride-through: European grid code rules (NC RfG, in the Netherlands through the System Code Electricity) require larger generators to stay connected during a short voltage dip caused by a fault elsewhere, so a single fault does not throw hundreds of megawatts off the grid.\n\nSo the park must stay on for a dip, but go off for a real island. Getting both right is careful setting work.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Inverters and the study',
          teach: [
            'Inverters typically feed only about 1 to 1.5 times their rated current into a fault, far less than a rotating generator. So fault currents shift only a little, but in ways that matter at the margins.\n\nIn practice a connection request for a park includes a protection study; settings change; relays get replaced by directional ones. Experts argue about adaptive protection that changes settings with the situation. A sharp question: “Was the protection study redone for this park, and who checked the neighbouring feeders?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “It’s not a fault on that feeder, it’s sympathetic tripping. That relay needs to be directional now the park’s on it.”',
      recall: [
        {
          q: 'The breaker of an MV feeder opens, but the solar park on it keeps a piece of grid energised. What is the danger, and what prevents it?',
          options: ['The relay sees too little fault current; directional protection prevents that', 'The park trips itself on a dip; fault ride-through prevents that', 'The feeder stays energised while crews expect it dead; loss-of-mains protection trips the park', 'The park draws too much current from the grid; a larger fuse prevents that'],
          answer: 'The feeder stays energised while crews expect it dead; loss-of-mains protection trips the park',
          why: 'Islanding endangers crews who expect it to be dead, and can damage equipment. Loss-of-mains protection recognises the island and trips the park within seconds.',
        },
        {
          q: 'What is protection blinding?',
          options: ['A park on the feeder makes the relay see less fault current', 'A relay trips a healthy feeder because of current from a park', 'A park keeps a piece of grid live after the breaker opened', 'A relay screen goes dark when the station battery fails'],
          answer: 'A park on the feeder makes the relay see less fault current',
          why: 'The park supplies part of the fault current itself, so the substation relay sees less and may miss or delay a distant fault.',
        },
        {
          q: 'Which protection change usually fixes sympathetic tripping?',
          options: ['A higher instantaneous stage on every feeder bay', 'Directional overcurrent protection on the feeder', 'A larger fuse in the park’s transformer panel', 'Switching the park off at every voltage dip'],
          answer: 'Directional overcurrent protection on the feeder',
          why: 'A directional relay trips only for current flowing out to a fault on its own feeder, not for current flowing back from the park.',
        },
        {
          q: 'Why can loss-of-mains protection and fault ride-through pull against each other?',
          options: ['Both are set by the same relay in the substation', 'Fault ride-through only applies to wind turbines', 'Loss-of-mains protection is not allowed in the Netherlands', 'The park must stay on for a dip but go off for an island'],
          answer: 'The park must stay on for a dip but go off for an island',
          why: 'A dip from a distant fault and the start of an island can look alike; settings must separate them.',
        },
        {
          q: 'Match each effect to what happens.',
          kind: 'match',
          pairs: [
            ['Blinding', 'A generator on the feeder supplies part of the fault current, so the relay sees too little'],
            ['Sympathetic tripping', 'A healthy feeder trips because a generator on it feeds a fault on a neighbouring feeder'],
            ['Islanding', 'A generator keeps part of the grid energised after the feeder breaker has opened'],
            ['Loss-of-mains protection', 'Trips a generator when it notices it is running in an island'],
          ],
          why: 'Blinding, sympathetic tripping and islanding are the three problems of a generator on a feeder, and loss-of-mains protection is the answer to the island.',
        },
      ],
      practice: [
        {
          q: 'Put the events of the sympathetic tripping in order.',
          kind: 'order',
          items: [
            'A cable fault occurs on another feeder of the substation',
            'The park feeds current backwards through its own feeder to the busbar',
            'The non-directional relay on the park’s feeder sees that current',
            'The park’s healthy feeder trips unnecessarily',
          ],
          why: 'During the fault elsewhere the park feeds current backwards through its own feeder. A non-directional relay sees that current and trips a healthy feeder.',
        },
      ],
      situation: {
        scene: 'You’re helping Stedin speed up connections for solar parks. A manager proposes to drop the protection study for parks under 10 MW, “because inverters hardly add fault current anyway”.',
        ask: 'What do you ask?',
        model: 'It’s true that inverters add little fault current, but blinding, sympathetic tripping and islanding don’t need much: they depend on where the park sits and how the neighbouring feeders are protected. Can we see where the studies actually take time? A standard study for standard situations, or a checklist that tells when a full study is needed, may save most of the time without the risk.',
        rubric: [
          'Separates the size of the fault current from the three effects',
          'Asks where the study time actually goes',
          'Proposes standardising instead of skipping the study',
        ],
      },
      sayIt: 'Explain to an asset manager in 60 seconds why connecting a solar park can make healthy feeders trip.',
      terms: [
        { term: 'Protection blinding', def: 'A generator along the feeder supplies part of the fault current, so the substation relay sees too little.' },
        { term: 'Sympathetic tripping', def: 'A healthy feeder trips because a generator on it feeds a fault on a neighbouring feeder.' },
        { term: 'Islanding', def: 'A generator keeps part of the grid live after the feeder breaker has opened.' },
        { term: 'Loss-of-mains protection', def: 'Protection that switches a generator off when it detects it is running in an island.' },
        { term: 'Fault ride-through', def: 'The grid code duty for generators to stay connected during a short voltage dip from a distant fault.' },
      ],
    },
    {
      id: 'eng.switchgear.safety',
      gist: 'De-energised work follows the five safety rules, always in order; whoever skips a step because it is “really off” risks a serious accident.',
      title: 'Working safely: the five rules and NEN 3140',
      pre: [
        {
          q: 'A technician has switched off an MV cable and locked the switch. What must they do before touching it?',
          options: ['Nothing: it is switched off and locked, so it is safe', 'Wait five minutes, so that any leftover charge can drain away', 'Measure that it is dead, then earth and short-circuit it', 'Ask the control room to confirm by phone that it is off'],
          answer: 'Measure that it is dead, then earth and short-circuit it',
          why: 'Switched off is not proven dead. Measuring and earthing protect against mistakes and back-feeds.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'The five safety rules',
          teach: [
            'Most work on the grid is done dead: with the part you work on switched off and made safe. For that, the European standard EN 50110 (Dutch edition NEN-EN 50110) sets five safety rules, always in this order.\n\n1. Disconnect completely, on all sides power can come from. 2. Secure against reconnection, with a lock and a tag.\n\n3. Verify that it is dead, with a tester proven on a known live source just before use. 4. Earth and short-circuit.\n\n5. Protect against adjacent live parts, with shields or barriers.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'why',
          title: 'What each rule covers',
          teach: [
            'Each rule covers a real failure: switching the wrong panel; someone switching back on; a back-feed, power coming in from the other side, from a generator, solar panels or another ring; induced or leftover voltage; a live part within reach.\n\nEarthing only comes after verifying dead: earthing a part that is still live causes a short circuit and an arc at the worker. Skipping a step because “it’s definitely off” is how serious accidents happen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'standards',
          title: 'The standards and the roles',
          teach: [
            'In the Netherlands, NEN 3140 applies these rules to low-voltage installations, up to 1,000 V AC or 1,500 V DC, and NEN 3840 to higher voltages, so MV and HV. Both build on NEN-EN 50110; grid operators add sector rules on top (BEI, for LV and HV).\n\nThe key roles: the IV, the person in control of the installation, who is responsible for its safe operation and gives permission for work on it; and the WV, the person in control of the work, who leads one job on site.',
          ],
          ask: ['r0'],
        },
        {
          id: 'skilled',
          title: 'Skilled, instructed and appointed',
          teach: [
            'A VP, a skilled person, has the training and experience to judge the electrical risks; a VOP, an instructed person, has been taught enough for specific tasks. Everyone else is a layperson.\n\nThe employer gives each person a written appointment for a role, specific work and specific installations, after checking their competence. Skill alone does not let you work as a VP; the written appointment does. As a consultant you are a layperson: you enter only with a qualified person and touch nothing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'Safety on site',
          teach: [
            'On site you see warning signs on the station door, padlocks and tags on switches, earthing sets clamped onto the conductors, and crews in arc-rated clothing.\n\nTypical failures: an appointment that expired, a switching step done from memory, a tester not checked. Experts argue how often appointments should be reassessed; many firms do it every few years. A sharp question: “Who is the IV here, and who is the WV for this job?”',
          ],
          example: {
            kind: 'worked',
            text: 'Work on an MV cable between secondary substations 8 and 9. The control room and the IV prepare a switching plan. A technician opens the switches in both stations (rule 1), locks them and hangs tags (rule 2).\n\nIn both stations, they test that all three cores are dead, after first proving the tester on a live source (rule 3). They close the earthing switches at both ends (rule 4) and cover nearby live parts in the station (rule 5). Only then does the WV release the cable for the jointing crew. In the trench, before cutting, the crew identifies the right cable and proves it dead again, for example with a remote cable-spiking tool.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “It’s switched off, locked and earthed both sides. You can start, but measure first yourself.”',
      recall: [
        {
          q: 'A technician is going to work on a 10 kV cable. Which Dutch standard applies to that installation?',
          options: ['NEN 3140, because it is the standard for electrical installations in general', 'NEN 3840, because it applies to installations above 1,000 V AC', 'NEN-EN 50110 itself, without a Dutch application', 'BEI-BLS, because it governs work on grid installations'],
          answer: 'NEN 3840, because it applies to installations above 1,000 V AC',
          why: 'NEN 3140 applies the five rules to low voltage, up to 1,000 V AC; NEN 3840 applies to higher voltages, so MV and HV. Both build on NEN-EN 50110.',
        },
        {
          q: 'What is the correct order of the first three safety rules?',
          options: ['Disconnect, secure against reconnection, verify dead', 'Earth and short-circuit, disconnect, verify dead', 'Verify dead, disconnect, protect against live parts nearby', 'Protect against live parts nearby, earth, disconnect'],
          answer: 'Disconnect, secure against reconnection, verify dead',
          why: 'First isolate, then make sure it stays isolated, then prove it is dead. Only then earth and short-circuit.',
        },
        {
          q: 'Under NEN 3140, what allows a skilled technician to work on an installation as a VP?',
          options: ['A technical diploma at the right level', 'Five years of experience on this type of installation', 'Passing the yearly safety quiz with a high enough score', 'A written appointment by the employer for specific work'],
          answer: 'A written appointment by the employer for specific work',
          why: 'Training and experience are needed, but the employer’s written appointment is what makes someone a VP for that work.',
        },
        {
          q: 'Why earth and short-circuit after verifying it is dead?',
          options: ['It is faster than measuring again before every step', 'To protect against a back-feed or someone switching on by mistake', 'To measure the current that is still flowing in the cable', 'It is only required on low-voltage installations, never on MV cables'],
          answer: 'To protect against a back-feed or someone switching on by mistake',
          why: 'If voltage returns, the earth carries it away and the protection trips.',
        },
        {
          q: 'Match each role or term to what it means.',
          kind: 'match',
          pairs: [
            ['IV', 'Installation responsible person: gives permission for work and is responsible for safe operation'],
            ['WV', 'Work responsible person: leads one job on site'],
            ['VP', 'Skilled person: has the training and experience to assess the electrical risks'],
            ['Back-feed', 'Voltage that enters an isolated part from another side'],
          ],
          why: 'The IV gives permission and the WV leads the job; a skilled person may assess the risks on the basis of an appointment, and back-feed is one of the errors the rules cover.',
        },
      ],
      practice: [
        {
          q: 'Put the five safety rules in the right order.',
          kind: 'order',
          items: [
            'Isolate, on all sides',
            'Secure against reclosing',
            'Verify that it is dead',
            'Earth and short-circuit',
            'Shield nearby live parts',
          ],
          why: 'The five rules always apply in this order: first isolate, then lock, then prove it is dead, then earth and short-circuit, and finally shield the parts nearby.',
        },
      ],
      situation: {
        scene: 'You’re leading a productivity project at a regional grid operator. A manager suggests that crews could “save twenty minutes per job by skipping the extra measurement when the control room has already confirmed it’s off”.',
        ask: 'How do you respond?',
        model: 'I would not touch the safety steps: verifying it is dead on site is exactly what protects against a wrong panel or a back-feed that the control room cannot see. Let’s look for the twenty minutes elsewhere, for example in waiting for the switching, travel between stations or preparing the switching plan. Can we ask the crews where they lose time?',
        rubric: [
          'Refuses to trade a safety rule for productivity',
          'Explains why on-site verification matters',
          'Redirects the search for time savings to other steps, with the crews',
        ],
      },
      sayIt: 'Explain to a new consultant in 60 seconds the five safety rules and why each one matters.',
      terms: [
        { term: 'Five safety rules', def: 'Disconnect, secure against reconnection, verify dead, earth and short-circuit, protect against adjacent live parts: always in this order.' },
        { term: 'Back-feed', def: 'Power coming into a disconnected part from another side, such as a generator, solar panels or another ring.' },
        { term: 'NEN 3140', def: 'Dutch standard for safely operating low-voltage electrical installations, built on NEN-EN 50110.' },
        { term: 'IV', def: 'The person in control of the installation: responsible for its safe operation and gives permission for work on it.' },
        { term: 'WV', def: 'The person in control of the work: leads one specific job on site.' },
        { term: 'Written appointment', def: 'The employer’s written designation of a person to a role, such as VP or WV, for specific work and installations.' },
      ],
    },
    {
      id: 'eng.switchgear.earthing',
      gist: 'On MV, prove dead with a pre-checked indicator or detector; earth with an earthing switch or a set rated for the fault level.',
      title: 'Proving dead and earthing on MV',
      pre: [
        {
          q: 'On a ring main unit, the built-in voltage indicator for a cable shows no light. What does a technician do before closing the earthing switch?',
          options: ['Close it straight away: no light means no voltage', 'Check the indicator, then read all three phases', 'Wait a minute and look at the indicator again', 'Ask a colleague whether the light was on earlier'],
          answer: 'Check the indicator, then read all three phases',
          why: 'No light can also mean a broken indicator. The indicator is checked first, on all three phases, before the cable counts as dead.',
        },
      ],
      parts: [
        {
          id: 'indicator',
          title: 'The voltage detecting system',
          teach: [
            'Rule 3, verify dead, looks different on MV than on LV. You cannot hold a small tester against a 10 kV conductor inside a sealed RMU. So most MV switchgear has a voltage detecting system: built-in capacitive sensors per phase with sockets or lamps on the front, standardised in IEC 61243-5.\n\nThe technician first checks the indicator itself, with a test unit or on a panel known to be live, then reads all three phases of the cable to be earthed.',
          ],
          ask: ['r5'],
        },
        {
          id: 'detector',
          title: 'The voltage detector',
          teach: [
            'Where conductors are open, as in older air-insulated panels or at a cable end, the technician uses a voltage detector: a portable tester on an insulating stick, for the right voltage, proven on a live part just before and after use.\n\nOperators’ rules say which indicator counts as proof. A dark lamp alone does not: it can also mean a failed lamp or sensor.',
          ],
          ask: ['r1'],
        },
        {
          id: 'earthing',
          title: 'Earthing switch and earthing set',
          teach: [
            'Then rule 4. In a modern RMU the earthing switch does it: interlocked with the load-break switch, so it can only close when the cable switch is open. Earthing switches with a making capacity (class E1 or E2 in IEC 62271-102) can close onto a live cable a few times; class E0 cannot.\n\nAt the work location itself, such as an opened cable in a trench, the crew adds an earthing set: portable clamps and cables that connect all three phases to each other and to earth, visible on site.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rating',
          title: 'Rating of the earthing set',
          teach: [
            'An earthing set must be rated for the fault level at that spot, in kA for a stated time: if someone switches on by mistake, it must carry the fault current until the protection trips, without melting. A set rated below the fault level can burn through exactly when it is needed.\n\nLong cables that run parallel to live ones can carry induced voltage, pushed in by the magnetic field of the live cable. That is why both ends are earthed, and earths stay on until everyone is clear.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Earthing in practice',
          teach: [
            'On site you see technicians plug a tester into the sockets of each phase, earthing sets in labelled bags with their kA rating, and a board in the station listing where earths are applied. Typical failures: an indicator taken as proof without checking it, a set too light for a station near a substation, an earth left on when the cable is switched back in.\n\nA sharp question: “How do you prove this cable is dead here, and is the earthing set rated for the fault level of this station?”',
          ],
          example: {
            kind: 'worked',
            text: 'A Liander crew must replace a joint in a 10 kV cable between stations 14 and 15. In station 14 the technician opens the cable switch, locks it, plugs the test unit into the voltage indicator sockets to check they work, then reads all three phases: no voltage. Only then does he close the earthing switch. His colleague does the same in station 15.\n\nIn the trench the jointing crew identifies the cable, spikes it remotely (a tool fired from a distance drives a spike through it, to prove it dead) and fits an earthing set on both sides of the joint. The fault level here is 12 kA; their set is rated 16 kA for 1 s, so it can carry a fault until the protection trips. The WV records both station earths and both work earths, and they come off in reverse order afterwards.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Indicator checked, three phases dead, earthing switch in. Now your set at the joint, and check it’s the 16 kA one.”',
      recall: [
        {
          q: 'The crew has an earthing set rated 6 kA for 1 s and is working in a station with a fault level of 10 kA. What does that mean?',
          options: ['That is enough, because the set has to carry the load of the cable', 'The set is too light: it can burn through at the moment it is needed', 'That is enough as long as the crew fits the set on both sides', 'The set is too heavy for this spot, which slows the crew down'],
          answer: 'The set is too light: it can burn through at the moment it is needed',
          why: 'An earthing set must be rated for the fault level at that spot. If someone switches on by mistake, it must carry the fault current until the protection trips, without melting.',
        },
        {
          q: 'Why is a dark voltage indicator lamp on an RMU not enough proof that a cable is dead?',
          options: ['The lamp only works on low-voltage cables', 'The lamp shows the earth connection, not the three phases', 'The lamp needs a full minute to warm up after switching', 'The lamp or its sensor may simply have failed'],
          answer: 'The lamp or its sensor may simply have failed',
          why: 'That is why the indicator is checked first, and all three phases are read.',
        },
        {
          q: 'What does an earthing set do at the work location?',
          options: ['Connects all phases to each other and to earth', 'Measures whether the cable is still live before the crew starts', 'Locks the station switch', 'Limits the fault current if someone switches on by mistake'],
          answer: 'Connects all phases to each other and to earth',
          why: 'If voltage returns, the set carries the current to earth until the protection trips, and the crew can see it is on.',
        },
        {
          q: 'Why are both ends of a dead cable earthed, even when only one end could be switched on?',
          options: ['It halves the fault current that flows in each earthing set', 'It makes the right cable easier to identify in the trench later', 'Induced voltage from parallel live cables can appear on it', 'NEN 3840 only counts earths fitted in pairs'],
          answer: 'Induced voltage from parallel live cables can appear on it',
          why: 'A long dead cable next to live ones can pick up voltage; earths at both ends keep it at earth potential.',
        },
        {
          q: 'Match each tool to what it does.',
          kind: 'match',
          pairs: [
            ['Voltage detecting system', 'Built-in capacitive sensors per phase, with test sockets or lamps at the front'],
            ['Voltage detector', 'Portable tester on an insulating stick, checked before and after use'],
            ['Earthing set', 'Portable clamps and cables that connect all phases to each other and to earth'],
            ['Induced voltage', 'Voltage that the magnetic field of a live cable pushes into a dead cable'],
          ],
          why: 'On a closed RMU you use the detecting system, on open conductors the voltage detector, on site the earthing set, and induced voltage is why both ends are earthed.',
        },
        {
          q: 'The 10 kV parts of a closed RMU sit inside the cabinet. How does a technician prove the cable dead there?',
          options: ['With a small tester held against the conductor', 'By waiting a minute after isolating and then earthing', 'With the built-in voltage detecting system, checked first, on all three phases', 'By closing the earthing switch: that shows whether there is voltage'],
          answer: 'With the built-in voltage detecting system, checked first, on all three phases',
          why: 'You cannot hold a small tester against a 10 kV conductor in a closed RMU. So you use the built-in voltage detecting system, which you check yourself first, and read all three phases.',
        },
      ],
      practice: [
        {
          q: 'Put the crew’s steps in the example in order, first to last.',
          kind: 'order',
          items: [
            'Open and lock the cable switch',
            'Check the voltage indicator with the test box',
            'Read all three phases: no voltage',
            'Close the earthing switch',
            'In the trench, spike the cable and fit the earthing set',
          ],
          why: 'First isolate and lock, then check the indicator and read all three phases, and only then earth. In the trench the crew proves once more that the cable is dead before fitting the earthing set.',
        },
      ],
      situation: {
        scene: 'You’re helping a contractor that works for several grid operators standardise its tools. The purchasing lead wants one type of earthing set for all crews, “the lightest, because the crews complain about weight”.',
        ask: 'What do you ask?',
        model: 'What fault levels do our crews meet? Near substations it can be 16 to 20 kA, and a set rated below the fault level can melt when it is needed. Maybe two types, a light one for low fault levels and a heavy one marked clearly for stations near substations, with a rule for which to use where. Can we get the fault levels from the operators?',
        rubric: [
          'Links the set rating to the fault level at the work location',
          'Explains what happens with an under-rated set',
          'Proposes a practical rule instead of one set for all',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds how a crew proves an MV cable dead and earths it.',
      terms: [
        { term: 'Voltage detecting system', def: 'Built-in capacitive sensors per phase with sockets or lamps on MV switchgear, to check for voltage (IEC 61243-5).' },
        { term: 'Voltage detector', def: 'Portable tester on an insulating stick for a given voltage, proven on a live part before and after use.' },
        { term: 'Earthing set', def: 'Portable clamps and cables that connect all phases to each other and to earth at the work location.' },
        { term: 'Induced voltage', def: 'Voltage pushed into a dead cable by the magnetic field of live cables running next to it.' },
      ],
    },
    {
      id: 'eng.switchgear.bei',
      gist: 'Hazardous switching actions need an appointment; the IV hands the work site to the WV in writing, and re-energising only follows the WV’s handback.',
      title: 'Who may switch: appointments, handover and BEI',
      pre: [
        {
          q: 'A crew from a contractor works at Liander one week and at Stedin the next. Why do they work under much the same operating rules at both?',
          options: ['Each operator copies the other’s manual', 'The contractor writes the rules for both', 'Both follow the same law, which lists every step', 'Grid operators share sector rules, the BEI'],
          answer: 'Grid operators share sector rules, the BEI',
          why: 'BEI-BHS and BEI-BLS turn NEN 3840 and NEN 3140 into one set of rules and one appointment policy for the Dutch grid operators.',
        },
      ],
      parts: [
        {
          id: 'sector',
          title: 'BEI-BHS and BEI-BLS',
          teach: [
            'Dutch grid operators share their sector rules: BEI-BHS for high voltage, which in practice means MV and up, and BEI-BLS for low voltage. They turn NEN 3840 and NEN 3140 into one way of operating and one appointment policy for the whole sector, so a contractor’s crew works the same way at Liander, Stedin or Enexis.\n\nEach operator adds its own supplements on top. TenneT, for example, adds rules for its offshore platforms.',
          ],
          ask: ['r0'],
        },
        {
          id: 'actions',
          title: 'Operating actions and appointment',
          teach: [
            'Not every action needs an appointment. Under NEN 3840, an operating action that can be dangerous, such as racking out an MV breaker, may only be done by someone trained and appointed for it. Pressing a push button on a remote control desk is not such an action.\n\nThe written appointment also says whether the person may switch on their own initiative or only on an order from the IV or WV. How a switching plan is written and approved is in Grid operations and assets.',
          ],
          ask: ['r1'],
        },
        {
          id: 'handover',
          title: 'Handover and handback',
          teach: [
            'The core of safe work is the handover. The IV, or the control room on his behalf, makes the work location safe and hands it to the WV: in writing, naming what is switched off, where the locks and earths are, and where the safe area ends.\n\nAt the end the WV hands back: everyone clear, work earths off, tools out. Only then may the IV switch back on. Two jobs on one section mean two handovers, and switching back waits for both.',
          ],
          example: {
            kind: 'faded',
            text: 'Stedin plans two jobs on the same 10 kV cable section on one day: a joint repair by crew A and a cable diversion for a new road by crew B, a contractor. The planner proposes one handover to crew A’s WV, “who can let crew B work under it, to save time”.',
            ask: 'What would you check, and what would you propose?',
            reveal: 'One handover for two crews means crew B works on a safe area it never received and that its own WV did not check. If crew A hands back first, the IV could switch on while crew B is still in the trench.\n\nPropose two handovers, one per WV, each with its own locks and work earths, and a rule that the section is only switched back when both have handed back. The time saving can come from one shared switching action: switch off once, earth once in the stations, and hand over twice. Ask the control room whether its form supports two WVs on one section.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'repeat',
          title: 'Repeat-back and the IV role',
          teach: [
            'Instructions by phone or radio follow a repeat-back: the receiver repeats the instruction word for word, the sender confirms, and only then is it carried out and reported done. It catches the wrong station number or the wrong switch before it is too late.\n\nIn a large organisation the IV role is split: per region, per installation type, per shift. NEN 3840 asks that split only where it is needed, because every boundary between two IVs is a place where something can fall between them.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Handovers in practice',
          teach: [
            'In practice you see handover forms, more and more in an app, earth registers in the station, and control room staff who insist on the exact repeat-back. Typical failures: a verbal handover only, a second crew starting on a handover meant for the first, a section switched back while a work earth was still on.\n\nExperts argue whether digital handovers make work safer or tempt people to click through. A sharp question: “Show me the handover for this job: what does it say is safe, and who handed it back?”',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Repeat it back to me: station 23, cable to 24, earthing switch in. Correct, go ahead.”',
      recall: [
        {
          q: 'What do BEI-BHS and BEI-BLS do?',
          options: ['They replace NEN 3140 and 3840', 'They set the tariffs for switching work by contractors', 'They turn the NEN standards into shared sector rules', 'They list the switching programmes for every Dutch substation'],
          answer: 'They turn the NEN standards into shared sector rules',
          why: 'BEI builds on the standards, it does not replace them; it gives one appointment policy and way of working across operators.',
        },
        {
          q: 'Which of these is an operating action that needs a trained, appointed person under NEN 3840?',
          options: ['Racking out an MV circuit breaker', 'Pressing a push button on a remote desk', 'Reading the SF6 pressure gauge', 'Writing down the operations counter'],
          answer: 'Racking out an MV circuit breaker',
          why: 'Racking out an MV breaker can go dangerously wrong; pressing a push button on a control desk is not such an action.',
        },
        {
          q: 'What must happen before the IV switches a section back on after work?',
          options: ['The control room checks the weather', 'Every WV has handed back: crew clear, earths off', 'The planner closes the job in the system', 'The crew phones all the customers on the section'],
          answer: 'Every WV has handed back: crew clear, earths off',
          why: 'Only a handback from each WV shows that nobody is still working on the section and the work earths are off.',
        },
        {
          q: 'Why does NEN 3840 ask to split the IV role only where it is needed?',
          options: ['Because one IV is cheaper than several IVs', 'Because the law allows only one IV per company or site', 'Because an IV may not work in shifts', 'Because every boundary between IVs is a gap risk'],
          answer: 'Because every boundary between IVs is a gap risk',
          why: 'Where two people share responsibility for one installation, something can fall between them.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['BEI-BHS', 'Shared rules of the grid operators for high voltage, MV and above, built on NEN 3840'],
            ['Operating action', 'An action such as racking out a breaker, which can be dangerous and needs an appointed person'],
            ['Handover', 'Handing a safe work area over in writing from IV to WV, and back after the work'],
            ['Repeat-back', 'The receiver repeats a switching order word for word and the sender confirms'],
          ],
          why: 'The BEI turns the standards into shared rules, an operating action needs an appointment, the handover records the safe work area, and repeat-back catches a wrong order.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a job from handover to switching back on in order.',
          kind: 'order',
          items: [
            'The IV or the control room makes the work area safe',
            'The IV hands the work area over to the WV in writing',
            'The crew does the work',
            'The WV reports back: everyone clear, working earths removed',
            'The IV switches back on',
          ],
          why: 'First the safe work area and the written handover, then the work. Only after the WV’s handback, with everyone clear and the earths removed, may the IV switch back on.',
        },
      ],
      situation: {
        scene: 'You’re in a lean project at a regional grid operator to shorten switching time. A team lead proposes to drop the repeat-back on the radio for “simple” switching steps, because “it doubles the radio time and everyone knows what they’re doing”.',
        ask: 'How do you respond?',
        model: 'I wouldn’t touch the repeat-back: it is exactly what catches the wrong station or switch on the simple steps, where attention drops. Where does the switching time really go? Often it is waiting for the radio, driving between stations or plans that are not ready. Can we measure a few switching days end to end and look there first?',
        rubric: [
          'Keeps the repeat-back and explains what it catches',
          'Notes that simple steps are where errors slip through',
          'Proposes measuring where the switching time actually goes',
        ],
      },
      sayIt: 'Explain to a new project manager in 60 seconds what a handover between IV and WV is and why it must be written.',
      terms: [
        { term: 'BEI-BHS', def: 'The Dutch grid operators’ shared rules for operating and working on high-voltage installations, MV and up, built on NEN 3840.' },
        { term: 'BEI-BLS', def: 'The Dutch grid operators’ shared rules for operating and working on low-voltage installations, built on NEN 3140.' },
        { term: 'Operating action', def: 'An action on an installation, such as racking out a breaker, that can be dangerous and needs a trained, appointed person.' },
        { term: 'Handover', def: 'The written transfer of a safe work location from IV to WV, and back from WV to IV after the work.' },
        { term: 'Repeat-back', def: 'The receiver repeats a switching instruction word for word and the sender confirms before it is carried out.' },
      ],
    },
    {
      id: 'eng.switchgear.customer',
      gist: 'Beyond the ownership boundary the customer is responsible: it needs an IV, periodic inspection and a main protection that is selective with the grid operator’s.',
      title: 'The customer’s own MV installation',
      pre: [
        {
          q: 'A factory has its own 10 kV installation behind its grid connection. Who is responsible for the safe operation of that installation?',
          options: ['The factory, which must appoint its own IV', 'The grid operator, because it is on its grid', 'The installer who built it, for its whole life', 'The energy supplier that sells the electricity'],
          answer: 'The factory, which must appoint its own IV',
          why: 'Behind the ownership boundary the installation is the customer’s; under NEN 3840 and the working conditions law the customer arranges an IV.',
        },
      ],
      parts: [
        {
          id: 'station',
          title: 'Ownership boundary and own IV',
          teach: [
            'A large customer, such as a factory, hospital or data centre, often has its own MV installation: a customer station with its own switchgear, transformers and cables behind the grid connection. The ownership boundary, set in the connection agreement, divides it: on one side the grid operator’s equipment, on the other the customer’s.\n\nBehind that boundary the customer is owner and responsible. Under NEN 3840 that means an IV for the installation, often an external IV hired from a service company when the firm has no MV expertise itself.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protection',
          title: 'The customer’s main protection',
          teach: [
            'The grid operator sets requirements at the boundary. The most important is the main protection: the customer’s incoming breaker with relays that must trip faster than the operator’s feeder breaker, so a fault in the factory does not take the feeder out. That is selectivity across the boundary.\n\nIf the operator’s relay trips at 0.7 s, and the grading margin is 0.3 s, the customer’s main protection must trip within 0.4 s.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inspection',
          title: 'Inspection and state of the art',
          teach: [
            'NEN 3840 asks a periodic inspection: at least once a year a visual check of the switch rooms, and the IV decides whether measurements are needed, such as earth resistance, thermography (heat images) or partial discharge, tiny sparks in insulation (see Maintenance).\n\nThe reference is the state of the art: the installation must meet today’s safety level, not the level of the year it was built. Under NEN 3840 a deviation from it is a defect, and the IV judges its risk, from “switch off now” to “accept”.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'old',
          title: 'Old installations and the grid',
          teach: [
            'Many customer installations are old: oil-filled breakers from the 1970s or 1980s, panels without internal arc classification, relays with settings nobody can find. Maintenance is often skipped because the installation “just works” and shutting it down stops production.\n\nWhen the grid changes, the customer may not notice: a higher fault level, new settings at the operator. The operator informs; the customer must act.',
          ],
          ask: ['r5'],
        },
        {
          id: 'practice',
          title: 'The customer side in practice',
          teach: [
            'In practice you see a locked MV room with the IV’s name on the door, an inspection report with open defects, and an operator’s switching point the factory may not touch. Experts argue about external IVs who visit twice a year: are they really in control?\n\nA sharp question at a factory: “Who is your IV for the MV installation, when was the last inspection, and what is still open from it?”',
          ],
          example: {
            kind: 'faded',
            text: 'A food factory in Brabant has its own 10 kV installation from 1986: oil-filled breakers, relays from the same year, last maintenance twelve years ago. The IV role sits with the technical manager, who has no MV training. Enexis informs the factory that its feeder relay is now set at 0.7 s, with a grading margin of 0.3 s, and that the fault level at the connection has risen to 15 kA. The breakers are rated 12.5 kA.',
            ask: 'What would you put on the factory’s action list, and in what order?',
            reveal: 'First the role: appoint a qualified IV, internal or external, because the current IV cannot judge MV risks. Then the urgent defect: the breakers are rated 12.5 kA on a 15 kA spot, so a heavy fault may not be interrupted; the IV decides on interim measures and plans replacement.\n\nThe main protection must trip within 0.4 s, one time step before the Enexis relay; check the old relay settings against that, or the next fault in the factory takes out the Enexis feeder too. Then an inspection to today’s state of the art, and a maintenance plan with planned shutdowns, agreed with production.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “That’s the customer’s side of the boundary. We tell them the fault level and the setting; they have to act on it.”',
      recall: [
        {
          q: 'The relay on the grid operator’s feeder clears a fault after 1.0 s. How must the customer’s main protection relate to that?',
          options: ['It must trip faster, so a fault in the factory does not take down the feeder', 'It must trip equally fast, so both go out together', 'It must trip slower, so the grid operator can step in first', 'It does not need to relate to it, because the grid operator protects the whole installation'],
          answer: 'It must trip faster, so a fault in the factory does not take down the feeder',
          why: 'The customer’s main protection must trip faster than the grid operator’s relay, with at least one time step of difference. That is selectivity across the boundary.',
        },
        {
          q: 'What divides the grid operator’s equipment from the customer’s at an MV connection?',
          options: ['The main fuse in the building’s own LV switchboard', 'The meter of the energy supplier in the MV room', 'The ownership boundary in the connection agreement', 'The fence around the factory site'],
          answer: 'The ownership boundary in the connection agreement',
          why: 'The connection agreement sets the boundary; behind it the customer owns the installation and is responsible for it.',
        },
        {
          q: 'Against which safety level does the IV judge an old MV installation at inspection?',
          options: ['The level of the year it was built', 'The level in the manufacturer’s manual', 'The level the grid operator uses on its side', 'Today’s state of the art'],
          answer: 'Today’s state of the art',
          why: 'NEN 3840 judges the installation against today’s level; a deviation is a defect whose risk the IV judges.',
        },
        {
          q: 'How often does NEN 3840 ask at least for a visual check of an MV installation?',
          options: ['Only after a fault has occurred', 'Once a year', 'Once every five years', 'Only when the installation is extended'],
          answer: 'Once a year',
          why: 'At least a yearly visual check; the IV decides whether measurements such as thermography or partial discharge are needed too.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Customer station', 'A large customer’s own MV installation, behind the grid connection'],
            ['Ownership boundary', 'The point in the connection agreement where the grid operator’s equipment ends'],
            ['Main protection', 'The customer’s incoming breaker and relay, set faster than the grid operator’s'],
            ['State of the art', 'Today’s safety level, against which an installation is judged'],
          ],
          why: 'The customer station sits behind the ownership boundary, the main protection makes it selective with the grid, and the state of the art is the yardstick at inspection.',
        },
        {
          q: 'A factory has run on its old MV installation for years and the relay settings are recorded nowhere. The grid operator reports a higher fault level at the connection. Who must act now?',
          options: ['The grid operator, because the installation hangs on its grid', 'The customer as owner; the grid operator informs', 'The installer who once built the installation', 'The regulator, which reports defects in customer installations'],
          answer: 'The customer as owner; the grid operator informs',
          why: 'Behind the ownership boundary the customer is owner and responsible. The grid operator informs, the customer must act.',
        },
      ],
      practice: [
        {
          q: 'Put the factory’s actions in the example in order, first to last.',
          kind: 'order',
          items: [
            'Appoint a competent IV',
            'Deal with the urgent defect: the breakers that sit below the fault level',
            'Check the old relay settings against the grid operator’s time step',
            'Draw up an inspection to the state of the art and a maintenance plan',
          ],
          why: 'First the role, because without a competent IV you cannot judge the risks. Then the urgent defect, then the main protection, and finally inspection and maintenance plan.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics factory that runs 24/7. The plant manager says: “Our MV room is the grid operator’s business, they come by when something breaks. We have no time to shut down for maintenance.”',
        ask: 'What do you ask?',
        model: 'Where is the ownership boundary in your connection agreement? Behind it the installation is yours, including the duty to have an IV, to inspect and to maintain. Who is your IV now, and when was the last inspection? If shutdowns are the problem, can we plan them with production, for example during a yearly stop, rather than wait until a breaker fails under a fault?',
        rubric: [
          'Clears up who owns which part via the ownership boundary',
          'Names the customer’s duties: IV, inspection, maintenance',
          'Turns the shutdown problem into a planning question',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what owning an MV installation means for him.',
      terms: [
        { term: 'Customer station', def: 'A large customer’s own MV installation with switchgear and transformers behind the grid connection.' },
        { term: 'Ownership boundary', def: 'The point, set in the connection agreement, where the grid operator’s equipment ends and the customer’s begins.' },
        { term: 'Main protection', def: 'The customer’s incoming breaker and relays, set to trip faster than the grid operator’s feeder protection.' },
        { term: 'Periodic inspection', def: 'The recurring check of an installation under NEN 3840, at least a yearly visual check, plus measurements where the IV decides.' },
        { term: 'State of the art', def: 'Today’s safety level, against which an installation is judged, whatever year it was built.' },
      ],
    },
  ],
};
