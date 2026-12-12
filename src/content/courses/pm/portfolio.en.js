// pm.portfolio (EN): Programmes and governance, as 4 topics × 4 levels: programmes (MSP, dependencies, tranches), prioritising and capacity (cost of delay, balance), governance (gates, the boardroom, assurance) and benefits (map, tracking, realistic business cases).
export default {
  lessons: [
    // Topic 1 · Programmes
    {
      id: 'pm.portfolio.programme',
      gist: 'A programme steers projects together that deliver one outcome none of them reaches alone; programmes mostly go wrong at the seams between projects.',
      title: 'Programme or project',
      pre: [
        {
          q: 'What turns a set of projects into a programme, rather than just a list of projects?',
          options: ['They share one budget, approved once by the board for all of them', 'They share one sponsor who signs off all of them', 'Together they deliver an outcome none of them achieves alone', 'They are similar in content and use the same method'],
          answer: 'Together they deliver an outcome none of them achieves alone',
          why: 'A shared budget or sponsor is administration. A programme exists because the goal needs the projects together.',
        },
      ],
      parts: [
        {
          id: 'seams',
          title: 'Programme or project',
          teach: [
            'A grid operator sees 14% of its planned jobs cancelled and wants to get to 8%. One project cannot do that. It takes a readiness check (checking that people and materials are ready before the job), a new process for materials kits and a change in the planning tool.\n\nA group of projects you steer together, because together they deliver one outcome none of them reaches alone, is called a programme. A single project only delivers its own output: something finished, like the check itself.',
            'How do you know which projects belong in this programme? Drop one project in your mind. If the goal still stands, it does not belong. It sits in the portfolio instead: the full list of an organisation’s projects, competing for the same money and people.\n\nProgrammes mostly go wrong at the seams between projects. What one project needs from another is steered by nobody.',
          ],
          why: [
            'Each project can succeed on its own plan and still miss the goal. Only when someone steers the whole does what the projects do together count.',
            'A project steers only on its own plan. What passes between two projects falls outside every plan, so nobody looks there unless the programme does.',
          ],
          simpler: [
            'Think of an orchestra. Every musician plays their part well, but the audience only hears music when it all sounds together. A programme is the conductor: not playing every part, but making sure the whole comes out right.',
            'Think of cooking a meal. The pasta, the sauce and the salad belong to the same dinner: leave one out and the dish is wrong. The washing-up liquid is on the shopping list for the whole week, but does not belong to this dinner.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'dependencies',
          title: 'Dependencies',
          teach: [
            'A dependency is something one project needs from another by a certain date. For example: B needs A’s data definition by week 10. Or: B and C need the same two planners in the second quarter.\n\nKeep one list. Every line has an owner, a date and what happens if it slips. Without those three, a dependency is only an observation.',
            'Dependencies stack up risk. Four independent projects each have a 90% chance of delivering on time. That sounds safe. But all four must make it, so you multiply: 0.9 × 0.9 × 0.9 × 0.9 = 0.66. The chance that everything is on time is only 66%.\n\nIf projects share people it is worse still: they are no longer independent.',
          ],
          why: [
            'A dependency only breaks when the giver is late. With an owner, someone knows they will be held to it, and with the consequence you see how bad a slip is.',
            'A 90% chance means it goes wrong one time in ten. With four projects you get four of those chances, and one miss is enough to make the whole thing slip.',
          ],
          simpler: [
            'Think of a relay race. The runner handing over the baton must know who is waiting and where the handover is. If nobody is named, nobody notices the baton drop until the next runner is standing still.',
            'Think of a chain with four links that each almost never break. The chain still breaks fairly often, because one broken link is enough. The more links that must all hold, the greater the chance one gives way.',
          ],
          ask: ['r3', 'r2'],
        },
        {
          id: 'board',
          title: 'Programme board and reporting',
          teach: [
            'The programme board is the group that steers the programme: the sponsor (the manager who wants and pays for the programme), the project owners, the line manager who owns the outcome, and finance if money moves between projects. It meets monthly and decides only on the seams: sequencing, shared people, and scope (what is in or out of a project) that moves to another project.\n\nOne project’s test plan belongs in that project’s steering group.',
            'Watch for watermelon reporting: green on the outside, red inside. Each project reports green against its own plan while the number for the goal does not move, because nobody reports on the seams.\n\nThe fix: report the outcome number itself every month, for example the cancellations, next to the project statuses. The programme lead owns that story and the list of dependencies. They do not run the projects.',
          ],
          why: [
            'Each project knows its own details best, so those decisions belong there. A decision that touches two projects cannot be made by either alone, and that is what the board is for.',
            'A status colour measures whether a project follows its plan, not whether the goal is getting closer. Only the outcome number itself shows whether the projects work together.',
          ],
          simpler: [
            'Think of a neighbourhood association. Each street arranges its own bins. If it is about the road two streets share, both streets must be at the table. If the association discusses things only one street decides, it wastes its time.',
            'Think of a group of hikers who each proudly follow their own route. They all walk fine, but nobody checks whether they are heading for the same summit. Only when you look at where they end up together do you see whether the trip works.',
          ],
          example: {
            kind: 'worked',
            text: 'Vantage is brought in by a regional director at a grid operator. Three projects started separately in her region: a readiness check for planned jobs (team A), a new materials-kit process (team B) and a planning-tool upgrade (IT). All three report green. Cancellations are still at 14%; her target is 8%. The readiness check reads material data that team B is redesigning, and the IT release in Q3 changes the field the readiness check uses.\n\nWhat you do: make it a programme with one number, cancellations from 14% to 8%. Put the dependencies on one page: the material-data definition, the tool field change, and the planners all three teams need. Team B owns the material-data definition and freezes it by week 6; IT tests its Q3 release against the readiness check before go-live, the day it goes into use. A monthly programme board with her, the three project owners and the planning manager reports the outcome number, with an estimate of what each project contributes.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Every project is green, so why isn’t the number moving?”',
      recall: [
        {
          q: 'The programme board spends 40 minutes on one project’s test plan. What is wrong?',
          options: ['The board is too small to follow the projects properly', 'The board is doing project work that belongs in that project’s steering group', 'The test plan should have gone to finance and quality before the board saw it', 'Nothing, because this level of detail shows commitment'],
          answer: 'The board is doing project work that belongs in that project’s steering group',
          why: 'The board decides on the seams between projects; project detail drowns that out.',
        },
        {
          q: 'Where do most programme failures happen?',
          options: ['Inside the largest project of the programme', 'In the teams that are given too few people', 'At the seams between projects', 'At the kick-off, when the goals are set'],
          answer: 'At the seams between projects',
          why: 'Each project manages itself; nobody manages what passes between them unless the programme does.',
        },
        {
          q: 'A programme has four independent projects, each 90% likely to deliver on time. What is the chance, in percent, that all four do?',
          number: 66,
          tolerance: 1,
          unit: '%',
          why: '0.9 × 0.9 × 0.9 × 0.9 = 0.656, so about 66%. Dependencies multiply risk.',
          hint: 'Write the chance per project as a decimal and multiply it by itself once for every project.',
        },
        {
          q: 'What does each line of a dependency list need?',
          options: ['An owner, a date, and what happens if it slips', 'Mainly the items on the critical path (the chain of tasks that sets the end date)', 'A risk score from the programme’s standard matrix', 'The names of both teams and their project leads'],
          answer: 'An owner, a date, and what happens if it slips',
          why: 'Without an owner and a consequence, a dependency is just an observation.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants 92% of orders on time and has five projects running. Which belong in a programme for this goal? Select all that apply.',
          kind: 'all',
          options: ['A new process that has materials ready for production in time', 'A change in the planning tool, so orders show up earlier', 'A project that lowers the energy use of the presses', 'A change in how sales promise delivery dates, so promises match what planning can deliver', 'A new leave system for the planners'],
          answers: ['A new process that has materials ready for production in time', 'A change in the planning tool, so orders show up earlier', 'A change in how sales promise delivery dates, so promises match what planning can deliver'],
          why: 'Drop any of these three and the goal is no longer reached. Energy savings and a leave system can be worth doing, but they do not touch the goal: they sit in the portfolio, not in this programme.',
        },
        {
          q: 'A director starts a programme and asks you what the key words mean. Match each term to its description.',
          kind: 'match',
          pairs: [['Programme', 'Projects steered together for one outcome'], ['Portfolio', 'All projects competing for the same money and people'], ['Dependency', 'What one project needs from another by a date'], ['Watermelon reporting', 'Green on the outside, red inside']],
          why: 'A programme steers projects for one outcome and a portfolio is the whole list competing for the same resources. A dependency is a handover on a date, and with watermelon reporting every project is green while the goal does not move.',
        },
      ],
      situation: {
        scene: 'You’re at a metal parts manufacturer. The COO (chief operating officer) has three improvement projects running, on OEE (how much of the planned time the machines make good parts), on planning and on maintenance, and asks Vantage: “Can you run these as a programme? I want one story for the board.”',
        ask: 'What do you set up in the first two weeks?',
        model: 'First I’d agree the single outcome with the COO, for example on-time delivery from 82% to 92%, and how each project contributes to it. Then a one-page dependency map with owners and dates, and a monthly programme board that only takes decisions on the seams. I’d tell the project leads plainly: “You keep running your projects; I look after what passes between them.”',
        rubric: [
          'Starts from one measurable outcome, not the list of projects',
          'Makes dependencies visible with owners and dates',
          'Separates programme decisions from project decisions',
        ],
        pushback: {
          lines: [
            '“I don’t want another layer of meetings. Just give me one slide every month.”',
            '“The three project leads won’t like someone above them. Can’t you do it without changing anything?”',
          ],
          model: '“One slide a month is exactly the aim, and for that all three need one shared goal. No new layer: the leads keep their projects, and we add one hour a month where they look at shared dependencies together. In two weeks I’ll show you the draft slide and the goal.”',
          rubric: [
            'Acknowledges his wish for simplicity and the leads’ concern',
            'Holds to a shared goal and a light joint rhythm',
            'Proposes a concrete deliverable within two weeks',
          ],
        },
      },
      sayIt: 'Explain to a client operations director in 60 seconds why three green projects can still miss the goal.',
      terms: [
        { term: 'Programme', def: 'Several projects managed together because they deliver one shared outcome.' },
        { term: 'Portfolio', def: 'All the projects that compete for the same money and people, ranked and managed as one list.' },
        { term: 'Dependency', def: 'Something one project needs from another, by a date, or it slips.' },
        { term: 'Programme board', def: 'The group that decides on sequencing, shared people and scope between projects.' },
        { term: 'Watermelon reporting', def: 'Green on the outside, red inside: every project reports green while the shared goal is missed.' },
      ],
    },
    {
      id: 'pm.portfolio.msp',
      gist: 'MSP steers projects plus the change that turns their output into benefits; use it when one project is too big or too uncertain.',
      title: 'Running a programme with MSP',
      pre: [
        {
          q: 'In MSP, the British programme method, who is accountable for the programme delivering its benefits?',
          options: ['The Senior Responsible Owner, a senior manager from the business', 'The programme manager, who runs the day-to-day work and the plan', 'The project managers jointly, per project for their own share of it', 'The programme office, which collects the reports and figures'],
          answer: 'The Senior Responsible Owner, a senior manager from the business',
          why: 'MSP puts accountability with one senior person from the business, because benefits only appear when the business changes how it works.',
        },
      ],
      parts: [
        {
          id: 'roles',
          title: 'What MSP is, who does what',
          teach: [
            'MSP (Managing Successful Programmes) is a British method for steering a programme: a set of projects plus the change in the business that turns their results into benefits, the measurable gain for the organisation. Use it when a change is too big or too uncertain for one project. An example is an ERP programme: a new company-wide system for orders, stock, purchasing and finance, rolled out across several factories.',
            'Three roles matter most. The Senior Responsible Owner (SRO) is a senior business manager, ultimately accountable for the programme and the benefits. The programme manager steers the projects, the plan, the budget and the dependencies. The business change manager comes from the line (the managers who run daily operations) and prepares the business: training, new procedures, and making sure the new way is actually used.\n\nThe classic trap: no business change manager. IT delivers the system and the factory keeps its spreadsheets.',
          ],
          why: [
            'Installing a system changes nothing about profit; money only comes in once people work differently. MSP therefore includes that change in the programme, not just the technology.',
            'Benefits arise with the people who start working differently, not with the builders of the system. That is why responsibility sits with the business, and each factory has someone who carries the change there.',
          ],
          simpler: [
            'Think of buying a new kitchen. The kitchen itself costs money and saves nothing. Only when you actually cook in it instead of ordering takeaway do you save time and money. MSP steers that cooking too, not just the installation.',
            'Think of renovating a house. The owner decides what the house must deliver, the site manager makes sure it gets built, and someone else makes sure the family actually moves in and lives there. Those are three different jobs.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vision',
          title: 'Vision and target operating model',
          teach: [
            'It starts with a vision (vision statement): a short picture of the future, written for the people on the shop floor, not for the board. For example: “In 2028 every order is planned in one system and the planner sees stock live.”',
            'The target operating model describes that future in detail: what processes, organisation, technology, data and culture look like. In older MSP editions it is called the blueprint. The gap between today and this model is what the programme must deliver.',
          ],
          why: [
            'People who stand at the machine every day join in when they recognise themselves in the future. A vision in board language stays in the boardroom.',
            'A vision says where you want to go, but not what must change. Only with a description of the new way of working do you see what the programme has to build and change.',
          ],
          simpler: [
            'Think of a photo of your dream house on the fridge. You can tell it to the children in one sentence, and everyone understands where it is heading and wants to join in. They would not read a building plan.',
            'Think of a floor plan of the new house next to a photo of the old one. The difference shows what must be rebuilt: which walls go, which pipes are new. That difference is the work of the programme.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tranches',
          title: 'Tranches',
          teach: [
            'A tranche is a block of projects that ends in a step the business can use. A review follows, in which the board decides whether to continue. In the ERP programme: tranche 1, finance and purchasing live in factory A; tranche 2, planning and production in factory A; tranche 3, the other two factories.',
            'Each tranche delivers benefits before the next one starts. That way the programme partly pays for itself, and you can stop with value in hand.',
          ],
          why: [
            'Delivering a big programme in one go means years without results and one big risk. Smaller steps give something usable sooner and a moment to decide whether it still makes sense.',
            'A step that already works pays off while the rest is still being built. If it goes wrong later, you keep what already has value instead of a half-finished job.',
          ],
          simpler: [
            'Think of a mountain trek with overnight stops. Each stage ends at a hut where you can rest and decide: carry on, adjust the route or turn back. Such a stage is a tranche.',
            'Think of a restaurant that first opens only its terrace. The terrace earns money while the inside is still being rebuilt. If things go wrong later, the terrace simply keeps running.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'benefits',
          title: 'Benefits per tranche',
          teach: [
            'You count benefits from go-live: the day a tranche goes into use. If tranche 1 delivers €300k a year, that is €25k a month. If it goes live in month 9 and the programme runs to month 24, that is 15 months: €375k in before the programme is finished.',
            'MSP is thorough and paper-heavy. Critics say it suits government better than a factory of 300 people. Many practitioners use the ideas (vision, tranches, the three roles) without all the paperwork.\n\nA sharp question for any programme: “Who is the SRO, and how much of their time do they really give it?”',
          ],
          why: [
            'A system only earns money when people work with it, so the counter starts at go-live, not at project start. An earlier go-live means more months of benefits.',
            'A method costs time in paperwork. That time only pays back if the programme is big or uncertain enough; for a small change the paperwork outweighs the gain.',
          ],
          simpler: [
            'Think of a solar panel on your roof. It only produces power from the day it is switched on, not from the day you bought it. The sooner it goes on, the more months it pays.',
            'Think of a thick manual for a large piece of furniture. There it helps. For a small cabinet, reading it takes longer than just trying. That is how MSP is for small changes.',
          ],
          example: {
            kind: 'worked',
            text: 'A metal parts manufacturer with three plants starts an ERP programme: budget €2.4M, 24 months. Merijn helps set it up.\n\nVision statement, one sentence for the shop floor: “Every order planned in one system, with live stock, in all three plants.” Target operating model: weekly planning in the system, buyers ordering on system proposals, one item master (the central list of all parts and materials). Tranches: 1, finance and purchasing in plant A (months 1–9, €900k); 2, planning and production in plant A (months 10–16); 3, plants B and C (months 17–24).\n\nRoles: the COO is SRO, an experienced IT project director is programme manager, and in each plant the operations manager is business change manager. Tranche 1 is expected to save €300k a year from month 9 on, through less manual invoice checking and fewer rush orders. By month 24 that is 15 months × €25k = €375k already earned, before the programme ends.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What you hear in programmes: “The system is live. Why is everyone still working in their own spreadsheets?”',
      recall: [
        {
          q: 'Tranche 1 of an ERP programme goes live at month 9 and brings €300k a year from then on. The programme ends at month 24. How much benefit, in thousands of euros, has tranche 1 delivered by then?',
          number: 375,
          tolerance: 5,
          unit: 'k€',
          why: 'From month 9 to month 24 is 15 months; €300k a year is €25k a month; 15 × €25k = €375k.',
          hint: 'Count the months from go-live to the end, and work out the benefit per month.',
        },
        {
          q: 'Which MSP role makes sure the plant actually uses the new capabilities and the benefits come in?',
          options: ['The Senior Responsible Owner, who chairs the programme board', 'The business change manager, who comes from the line', 'The programme manager, who runs the projects and the plan', 'The supplier’s implementation lead, who configures the system'],
          answer: 'The business change manager, who comes from the line',
          why: 'The business change manager prepares the business and embeds the new way of working, so the outputs turn into benefits.',
        },
        {
          q: 'What is a tranche in MSP?',
          options: ['A part of the budget that finance releases per quarter', 'A team of specialists shared by the projects in the programme', 'A phase of one project with its own stage plan and tolerances', 'A block of projects ending in a usable step change and a review'],
          answer: 'A block of projects ending in a usable step change and a review',
          why: 'Each tranche delivers something the business can use, and the board then decides whether to continue.',
        },
        {
          q: 'What does the target operating model (earlier called the blueprint) describe?',
          options: ['How the business will work afterwards: processes, people, systems, data', 'The order, dates and milestones of the projects, tranche by tranche', 'The budget per tranche and the managers who approve the parts', 'The risks of the programme, with an owner and a response per risk'],
          answer: 'How the business will work afterwards: processes, people, systems, data',
          why: 'It is the detailed picture of the future state; the gap with today defines the programme.',
        },
      ],
      practice: [
        {
          q: 'An ERP programme runs across three factories. What belongs in a well-designed tranche? Select all that apply.',
          kind: 'all',
          options: ['It runs on until the whole programme is finished', 'It ends in a step the business can use', 'It holds the projects of the whole programme, so one review is enough', 'A review follows in which the board decides whether to continue', 'It delivers benefits once the whole programme is finished'],
          answers: ['It ends in a step the business can use', 'A review follows in which the board decides whether to continue'],
          why: 'A tranche ends in a usable step and a review, so you can decide with value in hand. Putting everything in one block or delivering benefits only at the end removes the point of tranches.',
        },
        {
          q: 'A director asks you what the parts of an MSP programme are. Match each term to its description.',
          kind: 'match',
          pairs: [['Vision', 'Short picture of the future, written for the people on the shop floor'], ['Target operating model', 'Detailed description of how the business will work'], ['SRO', 'Senior business manager, accountable for the benefits'], ['Tranche', 'Block of projects ending in a usable step and a review']],
          why: 'The vision says where you want to go and the target operating model what it looks like then. The SRO is the accountable business owner, and a tranche is a block with a usable end point.',
        },
      ],
      situation: {
        scene: 'You’re at a food producer starting an ERP programme across two plants. The CFO (chief financial officer) proposes to make the IT manager the Senior Responsible Owner: “It’s a system, so IT should lead.”',
        ask: 'What do you advise?',
        model: '“The IT manager is essential, but I’d make him programme manager or lead of the system project. The SRO should be someone from the business who owns the benefits, for example the operations director, because the gains only come if planning and purchasing change how they work. And I’d name a business change manager in each plant, from the line.”',
        rubric: [
          'Places accountability for benefits in the business, not in IT',
          'Gives the IT manager a clear and valued role',
          'Adds a business change manager per plant',
        ],
        pushback: {
          lines: [
            '“IT knows the system best. Why should a business person lead an IT project?”',
            '“Our operations director has no time for this. Can’t he just sign off at the end?”',
          ],
          model: '“IT knows the system; the business has to change its work, and that is where the money is. Signing off at the end is too late: then nobody owned the change. It costs him about half a day a month, chairing the board and deciding on the seams. Shall I sketch the roles on one page for him?”',
          rubric: [
            'Acknowledges the IT manager’s expertise and the director’s time',
            'Holds to a business owner for the benefits',
            'Makes the time ask concrete and offers a next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a programme manager and a Senior Responsible Owner, with an ERP example.',
      terms: [
        { term: 'MSP', def: 'Managing Successful Programmes: the British method for running a set of projects plus the business change that produces the benefits.' },
        { term: 'Vision statement', def: 'A short picture of the future the programme works towards, written for the people who will live with it.' },
        { term: 'Target operating model', def: 'The detailed description of how the business will work after the change; called the blueprint in older MSP editions.' },
        { term: 'Tranche', def: 'A block of projects in a programme that ends in a usable step change and a go-on decision.' },
        { term: 'Senior Responsible Owner', def: 'The senior business manager accountable for a programme and its benefits (SRO).' },
        { term: 'Business change manager', def: 'The manager from the line who prepares the business for the change and makes sure the benefits are realised.' },
      ],
    },
    {
      id: 'pm.portfolio.dependencies',
      gist: 'Keep a dependency register; external dependencies you cannot steer, only track early and buffer, and every interface gets one owner.',
      title: 'Managing dependencies between projects',
      pre: [
        {
          q: 'Three projects must all be ready before a new line can start up. Each is 80% likely to be on time, independently of the others. What is the chance the start-up date holds?',
          options: ['80%, the same as one project on its own', 'About 90%, because the teams can help one another', 'About 70%, a little less than one project', 'About 50%, because three projects must be on time'],
          answer: 'About 50%, because three projects must be on time',
          why: '0.8 × 0.8 × 0.8 = 0.51. When paths merge, any single late path makes the merge point late.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'The dependency register',
          teach: [
            'At programme level a simple list is not enough. A dependency register records every dependency: who delivers (the giver), who waits for it (the receiver), exactly what passes over, when, and a status both sides agree on.',
            'Sort dependencies by kind: a product (B needs A’s output), a shared person or machine, a technical link, or an external dependency: something from outside the programme, like a supplier, a permit or the grid operator.\n\nYou cannot steer external ones. You can only follow them early and cover yourself with extra time.',
          ],
          why: [
            'With just a list you do not know who is waiting or how bad a slip is. Giver and receiver on one line forces an agreement both sides stand behind.',
            'Inside your programme you can call people to account and move plans. An external party has its own priorities and you have no say, so all you can do is know earlier and build in more time.',
          ],
          simpler: [
            'Think of a parcel slip. It shows who sends, who receives, what is inside and when it arrives, and both sides can check it. A mere list of parcels says nothing about who is waiting.',
            'Think of the weather at an outdoor party. You cannot steer it. You can follow the forecast beforehand and book a tent. That is how you handle an external dependency: follow it and build in room.',
          ],
          ask: ['r0'],
        },
        {
          id: 'merge',
          title: 'Converging paths',
          teach: [
            'When several paths converge on one milestone (an important checkpoint in the plan), it is late as soon as one path is late. Three paths of 80% each make the date together in only about 50% of cases: 0.8 × 0.8 × 0.8 = 0.51. This is called merge bias. You work it out by multiplying all the chances. A plan that shows each path’s most likely date hides it.',
            'Shared people make it worse, in a hidden way. If two paths need the same engineer in the same weeks, they are not two independent paths. One person cannot work in two places at once, so it is one queue. Plan them one after the other, or find a second engineer. Otherwise the plan is already wrong before it starts.',
          ],
          why: [
            'Each path has a small chance of delay. At a merge every delay counts and nothing compensates, because a path that finishes early does not help.',
            'The independence the sum rests on does not exist when two paths wait for the same person. One hour of that person can only be spent once.',
          ],
          simpler: [
            'Think of a dinner where four dishes must reach the table together. One dish that is late delays the whole dinner. That another dish is already done does not help. The more dishes, the greater the chance something goes wrong.',
            'Think of a baker who has to bake two orders at the same time in one oven. They are two orders on paper, but the oven can do only one thing at a time. It is one queue, whatever the plan looks like.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'interfaces',
          title: 'Interfaces and the plan',
          teach: [
            'An interface is where the work of two projects must fit together: the data fields between the ERP system and the MES (the software that drives production orders on the floor), or the conveyor between a new machine and an existing line.\n\nGive every interface one owner and a written agreement: what passes over, in which format, and how and when it is tested.',
            'Keep an integrated plan: one plan above the projects, with only the key milestones and the dependencies between them. Keep it small enough for the board to read and ask each month which dependencies will turn red in the next six weeks.\n\nOptions for a risk: decouple (a temporary link, or a test stub: a fake version of the other side to test against), a buffer before the merge point, change the order, or bring the dependency inside one project.',
          ],
          why: [
            'If both sides build only their own part, the gap between them falls outside everyone’s brief. Surprises at go-live therefore nearly always sit in interfaces nobody owned.',
            'At project level you see only your own arrows. Only on a plan above the projects do you see where several arrows meet and where one slip runs through the whole programme.',
          ],
          simpler: [
            'Think of two contractors building a bridge from opposite banks. Each builds their half exactly to plan, but if nobody agrees at what height they meet, the halves do not fit in the middle. That agreement about the middle is the interface.',
            'Think of a metro map. You do not see every street, only the stations and where lines meet. That shows at once where passengers change. An integrated plan likewise shows only where projects touch each other.',
          ],
          example: {
            kind: 'faded',
            text: 'A packaging plant runs a capex programme (capex: money for assets used for years) for a new printing press. Start-up is planned for week 34.\n\nThe press supplier delivers in week 30. A contractor finishes the building changes in week 28. The grid operator promises the heavier power connection in week 26, give or take four weeks. Operators are trained in weeks 31–33 by the supplier, using the same two maintenance technicians who also have to connect the press.',
            ask: 'Where is the risk, and what would you do?',
            reveal: 'Four paths merge at start-up, and the power connection is external and uncertain: in its late case it lands in week 30, leaving almost no slack. The technicians are one queue for both connecting and training, so those paths are not independent.\n\nGive the power connection an interface owner who calls the grid operator every two weeks, and ask what a temporary connection would cost. Move part of the training before delivery or bring in a second technician from the supplier. Put a buffer of a week or two before start-up, and report the merge point monthly at the programme board.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in programmes: “Our part was on time. We were waiting for them.”',
      recall: [
        {
          q: 'Which type of dependency can you not steer, only watch early and buffer?',
          options: ['A deliverable from another project in your own programme', 'A shared planner who works for two of your own projects', 'An external one, such as a grid connection or a supplier delivery', 'A data interface between two systems your own programme builds itself'],
          answer: 'An external one, such as a grid connection or a supplier delivery',
          why: 'You have no authority over outside parties, so you monitor them closely and protect the plan with time.',
        },
        {
          q: 'Four paths merge into one go-live. Three are each 90% likely to be on time; the fourth, a supplier delivery, 70%. Assuming they are independent, what is the chance, in percent, that go-live holds?',
          number: 51,
          tolerance: 1,
          unit: '%',
          why: '0.9 × 0.9 × 0.9 × 0.7 = 0.51, so about 51%.',
          hint: 'Write each on-time chance as a decimal and multiply all four.',
        },
        {
          q: 'Two paths into a milestone need the same engineer in the same weeks. What does that mean for your plan?',
          options: ['Nothing, as long as both paths have a buffer of two weeks', 'They are really one queue, so plan them in sequence or find a second engineer', 'The milestone becomes more likely, because one person keeps an eye on both paths', 'The paths should be merged into one project to save on reporting'],
          answer: 'They are really one queue, so plan them in sequence or find a second engineer',
          why: 'One person cannot do two things in the same week; the paths are not independent.',
        },
        {
          q: 'What belongs in the written agreement for an interface between two projects?',
          options: ['The names of the project leads on both sides and their deputies', 'The budget the projects reserve for fixing interface problems', 'The full programme plan with the milestones of both projects', 'What passes, in which format, and how and when it is tested'],
          answer: 'What passes, in which format, and how and when it is tested',
          why: 'An interface fails on details: content, format and testing. The agreement pins those down.',
        },
      ],
      practice: [
        {
          q: 'Three paths converge on one start-up date. What lowers the chance that the date is met? Select all that apply.',
          kind: 'all',
          options: ['One path finishes a week earlier than needed', 'A fourth path is added that must also be on time', 'The plan shows a most likely date per path', 'Two paths wait for the same engineer in the same weeks', 'One path has a 70% chance instead of 90%'],
          answers: ['A fourth path is added that must also be on time', 'Two paths wait for the same engineer in the same weeks', 'One path has a 70% chance instead of 90%'],
          why: 'Every extra chance that must come off and every lower chance shrinks the product, and shared people turn two paths into one queue. A path finishing early does not help, and the plan itself does not change the chance: it only hides it.',
        },
        {
          q: 'You need to get a link between two projects under control. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Give the interface one owner', 'Write down what passes over and in which format', 'Agree how and when it is tested', 'Put the test date in the integrated plan as a milestone'],
          why: 'First someone who can be held to it, then what passes over, then how you test it, and only then can the test date go in the plan as a milestone the board follows.',
        },
      ],
      situation: {
        scene: 'You’re on an ERP programme at a metal plant. The ERP supplier and the MES supplier each say the interface for production orders is the other one’s job. Go-live is in ten weeks and the interface has not been tested.',
        ask: 'What do you do?',
        model: 'I’d name one interface owner on our side, probably the IT lead for production systems, and get both suppliers in one room this week. We write down what passes, the format, who builds which part and the test date, and both sign it. The test goes into the integrated plan as a milestone the programme board watches.',
        rubric: [
          'Takes ownership of the interface on the client side',
          'Gets both suppliers to one written agreement',
          'Puts the test on the integrated plan with a date',
        ],
        pushback: {
          lines: [
            '“We pay both suppliers. It’s their problem to sort out, not ours.”',
            '“Ten weeks is plenty. They’ll find each other once testing starts.”',
          ],
          model: '“We pay them, and we also carry the damage if go-live slips. Each supplier is only responsible for its own side, so the gap between them is ours. One meeting and one page this week costs little; finding it in week nine costs the go-live date. Shall I invite them for Thursday?”',
          rubric: [
            'Acknowledges that the suppliers are paid to deliver',
            'Holds to the client owning the gap between them',
            'Proposes a concrete meeting this week',
          ],
        },
      },
      sayIt: 'Explain to a programme board in 60 seconds why three paths that are each 80% likely to be on time make a start-up date a coin toss.',
      terms: [
        { term: 'Dependency register', def: 'The programme’s list of dependencies, each with giver, receiver, what passes, when and an agreed status.' },
        { term: 'External dependency', def: 'Something the programme needs from an outside party, such as a supplier or the grid operator, that it cannot steer.' },
        { term: 'Interface', def: 'The place where the work of two projects must fit together, such as data between two systems.' },
        { term: 'Merge bias', def: 'The effect that a milestone fed by several paths is late if any one of them is late, so it is later than each path suggests.' },
        { term: 'Integrated plan', def: 'One plan above the projects showing only key milestones and the dependencies between them.' },
      ],
    },
    {
      id: 'pm.portfolio.tranches',
      gist: 'Design tranches that each deliver a new capability within what the hardest-hit group can take; too much change at once is change saturation.',
      title: 'Tranches and how much change a plant can absorb',
      pre: [
        {
          q: 'A plant has five improvement projects and an ERP go-live all landing on the shop floor in the same quarter. What is the most likely result?',
          options: ['Everything goes live together and the benefits simply arrive sooner', 'Supervisors cannot absorb it all, and several changes don’t stick', 'The projects share training sessions and so save money', 'Only the ERP slips, and the improvement projects go fine'],
          answer: 'Supervisors cannot absorb it all, and several changes don’t stick',
          why: 'Each plan looks fine on its own, but the same people carry all of them while still running production.',
        },
      ],
      parts: [
        {
          id: 'saturation',
          title: 'Change saturation',
          teach: [
            'Each project plan looks fine on its own, but the sum lands on the same people: shift leaders, planners, operators. Change saturation is more change on a group than it can absorb while production keeps running. You see it in people missing training, the old way creeping back, “another project?”.',
            'Make a heatmap of change impact: groups down the side, months across, and per change a score from 0 to 3 for how hard it hits a group. Add up the scores per group per quarter. If a group goes over the limit you agreed with the factory, say 5, that quarter is too full.',
          ],
          why: [
            'A plan counts only what its own project asks. The people who carry it all see the sum, and a person has only so many hours and so much attention beside their normal work.',
            'A score makes the load of different projects comparable and addable. “It feels too full” becomes a number you can take to the plant manager.',
          ],
          simpler: [
            'Think of a juggler who keeps being handed another ball. One ball is fine, two too, but with too many everything falls. Each ball is light on its own, but the juggler carries them all. That is how it is for shift leaders and projects.',
            'Think of a lift with a sign for the maximum load. Each passenger weighs little, but together they can be too heavy. The sign shows the total before the cable has to prove it. A heatmap does the same for a group of people: it adds up the load of every project.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'review',
          title: 'Designing and reviewing tranches',
          teach: [
            'Design tranches with that limit in mind. Each tranche delivers a new capability: something new the business can do, like planning in one system. It stays within what the hardest-hit group can handle and delivers benefits early.\n\nThen comes the transition: the period in which the business moves from the old way to the new, with support on the floor and old and new side by side for a while. The business change manager leads it.',
            'At the end-of-tranche review the SRO (the accountable business owner) and the board look: are the capabilities delivered, are they used, are the benefits starting, does the business case still hold, and is the next tranche still the right one? The choices: continue, adjust, pause or stop.\n\nA programme that skips this review drifts. Tranches become dates in a plan instead of decisions.',
          ],
          why: [
            'A tranche that asks more than the busiest group can handle does not stick: people fall back on the old way. A new capability that does not come into use delivers no benefits.',
            'Only after go-live do you see whether people use it and whether the benefits come. Without a fixed decision moment, the plan simply carries on with last year’s assumptions.',
          ],
          simpler: [
            'Think of a new diet. Change everything in one week and you will not keep it up. Change one habit at a time, with support, and it sticks. A tranche is such a step, within what the weakest link can handle.',
            'Think of a route planner that asks you at every stop: do the times still hold, are we still on course, is the destination still the same? Without that question you drive on along the first route, even if the road is closed.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'closure',
          title: 'Closing and the people side',
          teach: [
            'Programme closure: you close a programme when the vision is achieved far enough, or when the remaining benefits are no longer worth the cost. Then you close it formally and hand the tracking of the remaining benefits to the line (the managers who run daily operations).\n\nExperts disagree: some organisations keep a programme open for years as a budget umbrella. MSP insists a programme is temporary; a permanent programme is really part of the line.',
            'The people side: asking an SRO to slow down is hard when the board has been promised fixed dates. Bring the heatmap and two options with their consequences, not an opinion.\n\nThis is how you hear saturation coming: “we’ll do the training after summer”, “the shift leaders know, they were at the kick-off”. A sharp question before each tranche: “Which group is hit hardest next quarter, and has anyone asked them?”',
          ],
          why: [
            'A programme has its own team and meetings that cost money. After the goal they achieve nothing more, so carrying on means paying for steering with nothing left to steer.',
            'A decision to slow a group down clashes with a promise made upstairs. Numbers and options give the SRO something to take back; an opinion only gives an argument.',
          ],
          simpler: [
            'Think of a site cabin that stays after the building is handed over. The project is done, but it still costs rent and someone still makes the coffee. Temporary means: clear up and hand the rest to whoever will use the building.',
            'Think of someone who must tell their boss that a promise cannot be kept. With just an opinion it becomes an argument. With a chart and two choices the boss can choose. That is how you help the SRO.',
          ],
          example: {
            kind: 'faded',
            text: 'Plant A of an ERP programme is about to start tranche 2: planning and production in the system, go-live planned for April. The same plant has a changeover-reduction project rolling out new standards in April and May, a 5S roll-out (sorting and organising the workplace) planned for May, and a new lockout procedure for maintenance in June.\n\nThe heatmap, scored 0–3 for how hard each change hits a group: shift supervisors get 3 from the ERP, 2 from changeovers, 2 from 5S and 1 from lockout, all in the second quarter. Planners get 3 from the ERP alone.',
            ask: 'What would you propose to the SRO?',
            reveal: 'Supervisors score 8 in one quarter; agree with the plant manager what they can carry, say 5. The lockout procedure is a safety duty, so it stays. Move 5S to the third quarter and let the changeover project finish its standards on one line before April. Then ERP plus changeovers plus lockout is 6, still high, so add floor support in the first two weeks of the transition.\n\nAgree the end-of-tranche review for July with criteria: share of orders planned in the system, schedule adherence, and the open issues. Only then decide on tranche 3.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear on the shop floor: “Which project is this one again?”',
      recall: [
        {
          q: 'Four projects land on the same shift leads in one quarter. Which description fits change saturation?',
          options: ['More change hitting one group than it can absorb while running production', 'More projects in the portfolio than this year’s capex budget can pay for', 'The point at which a project has fully realised its benefits', 'A workforce that resists change on principle'],
          answer: 'More change hitting one group than it can absorb while running production',
          why: 'Saturation is about one group’s absorption limit, not about budget or attitude.',
        },
        {
          q: 'A tranche has finished and users have worked with it for a month. What does the end-of-tranche review then decide?',
          options: ['Continue, change, pause or stop, based on capabilities, use and benefits', 'Which supplier gets the contract for the next tranche of work', 'How the remaining budget is split across the project teams and suppliers', 'Who gets a bonus for delivering the tranche on time and within budget'],
          answer: 'Continue, change, pause or stop, based on capabilities, use and benefits',
          why: 'The review turns a tranche end into a real decision about the rest of the programme.',
        },
        {
          q: 'A heatmap scores how hard each change hits the shift supervisors (0–3): ERP planning 3, changeovers 2, 5S 2, a new safety procedure 1. The site agreed that more than 5 points in one quarter is too much. If all four land in the same quarter, by how many points is it over the limit?',
          number: 3,
          tolerance: 0.5,
          unit: 'points',
          why: '3 + 2 + 2 + 1 = 8 points; 8 − 5 = 3 over the limit.',
          hint: 'Add up the scores of the changes in that quarter, then compare with the limit.',
        },
        {
          q: 'A programme has run for two years and the vision is partly achieved. When do you close it, in MSP thinking?',
          options: ['Not before the projects in the original plan have delivered their outputs', 'When the budget runs out, whatever has been achieved by that point', 'When the vision is reached far enough, or the rest no longer pays', 'Not really: it stays as the umbrella for future change in the business'],
          answer: 'When the vision is reached far enough, or the rest no longer pays',
          why: 'A programme is temporary; it ends when its purpose is met or no longer worth the cost.',
        },
      ],
      practice: [
        {
          q: 'In a factory three changes land on the same shift leaders in one quarter. Which signals point to change saturation? Select all that apply.',
          kind: 'all',
          options: ['A supplier delivers a week late', 'Shift leaders miss training because production comes first', 'The old way of working creeps back', 'One of the projects runs over its budget', 'On the floor you hear: “another project?”'],
          answers: ['Shift leaders miss training because production comes first', 'The old way of working creeps back', 'On the floor you hear: “another project?”'],
          why: 'You see saturation in what a group stops absorbing: missed training, falling back and fatigue. A late supplier and a budget overrun are project problems, not a sign that the group is full.',
        },
        {
          q: 'An SRO wants to know how you get from a tranche to a decision. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Use a heatmap to see what the hardest-hit group can handle', 'Design the tranche to stay within that and deliver a new capability', 'Set up the transition, with support on the floor and old and new side by side', 'Let the board decide at the end-of-tranche review: continue, adjust, pause or stop'],
          why: 'First the group’s limit, then a tranche within it, then the move over with support, and only after use does the board decide on what follows.',
        },
      ],
      situation: {
        scene: 'You’re supporting the SRO of an ERP programme at a food producer. The board was promised all plants live by year end, so she wants to run tranches 2 and 3 in parallel. The planners in plant A are still struggling with tranche 1.',
        ask: 'What do you say to her?',
        model: '“I understand the pressure of the date. Before we decide, let me show you the heatmap: the planners are already at their limit, and tranche 3 lands on the same team. Option one: parallel, with a high risk that plant A falls back to spreadsheets. Option two: start tranche 3 six weeks later, after the end-of-tranche review shows plant A is stable. I’d recommend option two, with a firm date.”',
        rubric: [
          'Acknowledges the promise to the board',
          'Uses evidence of what the group can absorb',
          'Offers options with consequences and a recommendation',
        ],
        pushback: {
          lines: [
            '“The board doesn’t care about heatmaps. They care about the date I gave them.”',
            '“The planners always complain at first. They’ll get used to it.”',
          ],
          model: '“The board cares about the date and about getting the benefits; a plant that falls back costs both. Six weeks now is cheaper than a second go-live later. Let’s ask the planners directly how stable they are, and take both options to the board with your recommendation. That way you keep the date story honest.”',
          rubric: [
            'Acknowledges her commitment to the board',
            'Holds to a review before the next tranche',
            'Proposes checking with the planners and taking options to the board',
          ],
        },
      },
      sayIt: 'Explain to an SRO in 60 seconds why a programme can fail even when every project delivers on time.',
      terms: [
        { term: 'Change saturation', def: 'More change hitting one group than it can absorb while still doing its normal work.' },
        { term: 'Capability', def: 'A new ability the business can use, delivered by one or more projects, such as planning in one system.' },
        { term: 'Transition', def: 'The period in which the business switches from the old to the new way of working, with support and measuring.' },
        { term: 'End-of-tranche review', def: 'The review at the end of a tranche where the board decides whether to continue, change, pause or stop.' },
        { term: 'Programme closure', def: 'Formally ending a programme once its purpose is met or no longer worth the cost, with benefits tracking handed to the line.' },
      ],
    },

    // Topic 2 · Prioritising and capacity
    {
      id: 'pm.portfolio.prioritise',
      gist: 'Score projects on value, effort, risk and fit, and rank by value per scarce day, because the bottleneck is usually scarce experts, not money.',
      title: 'Prioritising the portfolio',
      pre: [
        {
          q: 'A plant has 12 improvement projects and capacity for about 6. Nobody says no. What usually happens?',
          options: ['The 6 best projects get done', 'All 12 move slowly and few finish', 'People work harder and finish 10', 'The sponsor quietly stops the weakest ones'],
          answer: 'All 12 move slowly and few finish',
          why: 'Without a hard line, everything starts and the scarce people are spread over all of it.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'Scoring and ranking',
          teach: [
            'A factory has twelve improvement projects and nobody says no. So score each project on four things: value (euros, or a KPI, a key performance indicator, that moves per year), effort (days of the scarce people), risk (the chance it does not deliver) and fit with the strategy. Keep it rough: a scale of 1 to 5 is fine.\n\nIt is not about precision, but about moving the conversation from “everything is important” to “this before that”.',
            'What decides how much gets done is the bottleneck: usually a few scarce experts, not money. So rank by value per scarce day. Project A delivers €300k a year for 120 days of the two process engineers: €2.5k a day. Project B delivers €150k for 30 days: €5k a day. B goes first, even though A looks bigger.\n\nCount uncertainty too: the risk-adjusted value of €300k with 50% confidence is €150k.',
          ],
          why: [
            'Without shared questions you compare apples with pears, and the project of whoever shouts loudest wins. A rough score forces the same questions on every project.',
            'A factory can only finish as much as its narrowest link allows, and that is rarely the euros but the hours of a few experts. Extra money does not help when those hours run out.',
          ],
          simpler: [
            'Think of picking a restaurant with friends. Without criteria, whoever shouts loudest wins. Agree that it must be affordable, close and tasty, and you talk about the choices instead of about who says what.',
            'Think of a supermarket with only one checkout open. How many customers get through per hour depends on that checkout, not on how many are in the shop. So serve first the customers who bring in the most money for each minute at the till, not simply the biggest baskets.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'line',
          title: 'Capacity and work in progress',
          teach: [
            'Capacity is the hard limit. Count the scarce people, not the headcount (the total number of employees). Two process engineers with 120 project days each give 240 days.\n\nRank the list and draw the capacity line where the running total reaches 240. Everything below the line waits. The trap: the line is drawn in January and quietly ignored in March, because every new request costs “just a few days”.',
            'Work in progress is everything that has started and is not yet finished. How long a project takes from start to finish, the lead time, follows from work in progress divided by throughput (projects finished per period). If a factory finishes three projects a quarter, twelve open projects take about four quarters each; six open projects about two.\n\nIn practice it is worse: switching and waiting also lower throughput. Twelve projects at half speed deliver less than six at full speed.',
          ],
          why: [
            'An expert’s days exist only once. Every “few extra days” comes off something else, and you only notice when that other project is late.',
            'A team works on one thing at a time. With twelve projects open, each waits most of the time for someone busy with another. Waiting costs lead time, and switching eats working time on top.',
          ],
          simpler: [
            'Think of a bus with fifty seats. You can put the people waiting in order, but at seat fifty the door closes. Whoever sneaks in to stand beside the driver afterwards makes the bus dangerously full.',
            'Think of a hairdresser who starts cutting twelve customers at once, a little on each. Nobody is done soon and everyone sits waiting in the chair. If the hairdresser finishes one at a time, customers walk out satisfied one by one.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'saynot',
          title: 'Saying no at portfolio level',
          teach: [
            'Saying no at portfolio level is never a bare no. It is “not now, and this is what it would push out.” For example: “We can start this. With the people we have, that means project B stops or slips three months. What do you prefer?” The choice lies with whoever is in charge of both.\n\nKeep a visible waiting list, so “not now” does not become “never”. For every new request, ask: what do we stop to make room for this?',
          ],
          why: [
            'A bare no feels like rejection and invites escalation. A choice between two things shows that capacity is finite, and puts the loss with whoever decides on both.',
          ],
          simpler: [
            'Think of a full luggage rack on a train. You do not just say your case does not fit. You ask who will take which bag away to make room. That makes the limit visible and lets the person who knows both bags choose.',
          ],
          example: {
            kind: 'worked',
            text: 'Management team (MT) of a food producer. Two process engineers have 240 project days between them this year. On the table: A, energy saving, €200k a year, 80 days. B, changeover reduction, €180k, 40 days. C, a new MES (manufacturing execution system: software that steers and records the production orders on the floor), €400k but only 50% confidence, 200 days. D, packaging waste, €90k, 30 days. E, the plant director’s dashboard, value not stated, 40 days. Everyone wants all five.\n\nThe working: value per engineer day is B €4.5k, D €3k, A €2.5k, and C €1k after the 50% risk adjustment; E is unknown. B, D and A together take 150 days: start those. C does not fit and is the most uncertain, so propose a 60-day first phase that tests the big assumption before committing 200 days. That makes 210 days and leaves 30 as a buffer. For E, ask the plant director for a number: “If it beats €2.5k per day, it goes ahead of A.” Then the MT chooses, not you.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “Everything on this list is priority one.”',
      recall: [
        {
          q: 'A project is worth €120k a year and needs 40 days of your scarce engineers. What is its value per scarce day, in thousands of euros?',
          number: 3,
          tolerance: 0.1,
          unit: 'k€ per day',
          why: '€120k divided by 40 days is €3k per scarce day.',
          hint: 'Divide the yearly value by the number of days the scarce people spend on it.',
        },
        {
          q: 'Why rank by value per scarce day rather than by total value?',
          options: ['It shows what each day of your bottleneck people buys', 'It favours the biggest projects, which carry the strategy', 'It shows which department gets the largest share of the budget', 'It makes the risk of each project irrelevant'],
          answer: 'It shows what each day of your bottleneck people buys',
          why: 'The scarce people are the constraint, so their days are the currency.',
        },
        {
          q: 'The CEO wants a new project started now. How do you say no at portfolio level?',
          options: ['“No, we don’t have the capacity for it this year, sorry about that.”', '“We’ll try to squeeze it in next to the other projects.”', '“Yes, if the team is willing to work some weekends for it.”', '“We can start it; then project B slips three months. Your choice?”'],
          answer: '“We can start it; then project B slips three months. Your choice?”',
          why: 'It makes the trade-off visible and gives the choice to the person who owns both.',
        },
        {
          q: 'Why do twelve projects at half speed deliver less than six at full speed?',
          options: ['The budgets get split into pieces too small to use', 'The project managers are overloaded by the extra reporting', 'Switching and waiting eat the time', 'They don’t; the total output is the same'],
          answer: 'Switching and waiting eat the time',
          why: 'Each project waits for people who are busy elsewhere, so everything takes longer.',
        },
      ],
      practice: [
        {
          q: 'An MT wants to rank five projects for two scarce process engineers. What do you need for each project? Select all that apply.',
          kind: 'all',
          options: ['The number of people in the department (the headcount)', 'The value per year, in euros or in a KPI', 'The days of the scarce engineers it costs', 'The chance that the project does not deliver', 'The fit with the strategy'],
          answers: ['The value per year, in euros or in a KPI', 'The days of the scarce engineers it costs', 'The chance that the project does not deliver', 'The fit with the strategy'],
          why: 'You score on value, effort in scarce days, risk and fit with the strategy. The department’s headcount says nothing about the days of the two engineers who are the limit.',
        },
        {
          q: 'You have to draw the capacity line for the two process engineers. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Count the project days of the scarce people: that is your capacity', 'Work out the value per scarce day of each project', 'Rank the list from high to low', 'Draw the line where the running total reaches the capacity'],
          why: 'First you know how many days there are and what each project yields per day, then you rank, and only then can you draw the line where the days run out.',
        },
      ],
      situation: {
        scene: 'You’re in the management team (MT) meeting of a packaging plant. The portfolio is ranked and the line is drawn. The plant director says: “My project goes in this quarter. It’s strategic.” It sits below the line.',
        ask: 'What do you say?',
        model: '“It may well be. Then let’s make it visible. If it goes in now, the changeover project, worth about €4k per engineer day, slips to Q3. Can you put a number on yours, so the MT can compare?” If he still insists, the MT decides with both numbers on the table. I don’t argue strategy with him; I show what the choice costs.',
        rubric: [
          'Does not refuse, but names what would be displaced',
          'Asks for the value in comparable terms',
          'Leaves the decision with the people who own the portfolio',
        ],
        pushback: {
          lines: [
            '“Everyone knows this one matters. The scoring model doesn’t capture strategy.”',
            '“If my project has to wait a quarter, I’ll take it to the CEO. Is that what you want?”',
          ],
          model: '“It may well be strategic, and then it should score that way. Which criterion is it missing? If the MT wants it in this quarter, fine, but then one project above the line drops out. I’ll put that choice on Thursday’s agenda, so the MT decides it openly.”',
          rubric: [
            'Acknowledges that the project may matter',
            'Holds to the agreed ranking and the trade-off it implies',
            'Proposes an open decision at a concrete moment',
          ],
        },
      },
      sayIt: 'Explain to an MT in 60 seconds why they should start fewer projects to finish more.',
      terms: [
        { term: 'Bottleneck', def: 'The resource that limits how much gets done; in a portfolio, usually a few scarce experts.' },
        { term: 'Value per scarce day', def: 'Yearly value divided by the days of the bottleneck people a project needs.' },
        { term: 'Risk-adjusted value', def: 'Expected value times your confidence that it will actually be delivered.' },
        { term: 'Capacity line', def: 'The point in the ranked list where the scarce people’s days run out.' },
        { term: 'Work in progress', def: 'Everything started and not yet finished; more of it means longer lead times (Little’s law).' },
      ],
    },
    {
      id: 'pm.portfolio.capacity',
      gist: 'Build a capacity matrix of the scarce people with their real available days, because a few overbooked rows often explain most of the delay.',
      title: 'The same experts everywhere',
      pre: [
        {
          q: 'A key engineer is booked for a quarter of their time on each of four projects. What usually happens?',
          options: ['Each project waits for them, and switching eats much of their week', 'They deliver full value on all four, as long as they are senior enough', 'The projects finish sooner, because they run in parallel', 'Nothing changes, as long as they keep a good personal plan'],
          answer: 'Each project waits for them, and switching eats much of their week',
          why: 'Spreading one expert thin turns them into the bottleneck of four projects at once.',
        },
      ],
      parts: [
        {
          id: 'matrix',
          title: 'The capacity matrix',
          teach: [
            'At most clients the problem is not the total of hours, but the same five people: the senior process engineer, the planner who knows the system, that one data analyst. Make a capacity matrix: names down the side, projects across, days per month in each cell, and in a last column everyone’s real available days.\n\nIs a row overbooked? Then someone has promised more days to projects than they have: a resource conflict. You often find two or three red rows, and they explain most of the delay.',
          ],
          why: [
            'A total of hours hides that the work sits with one specific person. Only when you add up by name do you see that this very person has been promised four times.',
          ],
          simpler: [
            'Think of the diary of a busy family doctor. In the totals for the whole hospital there is room, but this one doctor has four appointments in the same hour. You only see such a double-booked line when you look by name.',
          ],
          ask: ['r1'],
        },
        {
          id: 'availability',
          title: 'Real availability',
          teach: [
            'Real availability is lower than people think. Of about 260 working days a year, roughly 50 go on holiday, public holidays, illness and training, and general meetings and admin take another 20 or so. About 190 real days remain.\n\nIf someone spends 70% on their own work, 30% of those 190 is left: 57 project days a year, about five a month. Planning that person “two days a week” on your project is planning fiction.',
          ],
          why: [
            'A calendar year holds days nobody can really deploy, and the normal work simply carries on. Whoever counts from 260 plans on days that were never there.',
          ],
          simpler: [
            'Think of your salary: gross looks like a lot, but after tax and fixed costs only part is left to really spend. Days work the same way: the calendar looks full, but after holidays and their own work only a small part is left for projects.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'switching',
          title: 'Switching costs time',
          teach: [
            'Context switching costs time: you jump to another project and must pick up the thread again. Rule of thumb from Gerald Weinberg (1992): with two projects you lose about 20% of your time to switching, with three about 40%, with five about 75%. It is an estimate, not a measurement, but people recognise it.',
            'On top of that, every project waits for that person, so the lead time (the calendar time from start to finish) grows. Better is fewer projects at once, each with a real block of time, like Tuesday and Thursday for project A.',
          ],
          why: [
            'The brain has to reload at every switch: where was I, what was the plan. That restart produces nothing, so the more often you switch, the more time disappears into it.',
            'A project that keeps waiting until the expert has time stands still for most of the calendar. A fixed block turns that waiting time into working time.',
          ],
          simpler: [
            'Think of a cook who watches five pans at once. At every pan they have to work out again what is in it and how long it has been on. A large part of their time goes into the switching, not the cooking.',
            'Think of a plumber who works two fixed days a week at your place instead of an hour a day at five customers. Then they can finish a job, and you know when they are coming.',
          ],
          ask: ['r3'],
        },
        {
          id: 'conflicts',
          title: 'Resolving conflicts',
          teach: [
            'Make trade-offs visible and let the owner decide. Show the matrix with the red cells and two options: “Option 1: Jan works on A and B, C starts in May. Option 2: a contractor does C, 40 days at €1,000, so €40k.” The owner is whoever is in charge of all the projects involved, not the expert.',
            'Do not quietly solve conflicts by having people work evenings. That hides the real costs, and your best people burn out. This is how you hear it going wrong: “it’s more or less fixed”, “she’ll manage”, “just borrow him for a few days”. A sharp question: “Whose days are we counting on, and has she seen this plan?”',
          ],
          why: [
            'An expert cannot choose between projects of different bosses. Only whoever is in charge of both can say which project may wait, provided they see the consequences.',
            'Extra hours on top of a full roster vanish from all the figures, so the plan seems to hold. The bill comes later: illness, mistakes and people leaving.',
          ],
          simpler: [
            'Think of two children who want the same bike. The children cannot choose themselves. Put the choice with the parent, with the consequences attached, and it gets decided instead of fudged: one first, or borrow a second bike.',
            'Think of a car you keep driving with the handbrake on. It seems to work and you arrive, but the brakes wear and the engine runs hot. An expert working evenings brings the plan in but pays with themselves.',
          ],
          example: {
            kind: 'worked',
            text: 'At a grid operator, the senior planner Fatima is named on four projects, including yours. Each project lead assumed one day a week from her. Her manager says she has about four project days a month next to her normal planning work. Your project’s pilot needs her for 8 days in March, and two other leads are planning on her in March as well.\n\nThe working: four projects at one day a week is four days a week, about 16 to 17 days a month; she has 4. You build the matrix for her and the two or three other scarce people, ask Fatima first what she thinks is realistic, and take it to the person who owns all four projects, not to Fatima. You bring options: “March goes to the pilot and the others move her work to April and May; or the regional office lends a second planner for 10 days; or the pilot moves a month.” Then everyone plans on the decision, not on hope.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Can’t we just borrow Fatima for a few days?”',
      recall: [
        {
          q: 'An expert has 190 available days a year and spends 70% on the day job. How many project days do they have per year?',
          number: 57,
          tolerance: 1,
          unit: 'days',
          why: '30% of 190 is 57 days, about five a month.',
          hint: 'Work out which share of their time is left after the day job, and take that share of the available days.',
        },
        {
          q: 'What do you put in a capacity matrix?',
          options: ['The total headcount of the departments involved in the projects', 'The scarce people, their days per project and their real availability', 'The budget per project and how much of it has already been spent so far', 'The hours booked on projects last year, per person per month'],
          answer: 'The scarce people, their days per project and their real availability',
          why: 'Conflicts live in a few named people, not in the totals.',
        },
        {
          q: 'Which way of solving a resource conflict hides the real cost?',
          options: ['Showing the owner two options with their consequences', 'Delaying the start of one of the projects', 'Asking the expert to work evenings', 'Hiring a contractor for part of the work'],
          answer: 'Asking the expert to work evenings',
          why: 'The cost becomes invisible and lands on your best people.',
        },
        {
          q: 'Why run fewer projects in parallel with the same experts?',
          options: ['The experts spend less travel time between sites', 'Most managers simply prefer a shorter list', 'It mainly saves meetings, and lead times stay the same', 'Less switching and waiting, so each finishes sooner'],
          answer: 'Less switching and waiting, so each finishes sooner',
          why: 'Focused blocks of time cut lead times for every project.',
        },
      ],
      practice: [
        {
          q: 'A senior planner has 260 working days on paper, but only a small part is available for projects. Which things explain that? Select all that apply.',
          kind: 'all',
          options: ['Her projects are too small for the amount of work', 'Holidays, public holidays, illness and training', 'General meetings and admin', 'Her own work that simply carries on', 'A lower salary than her colleagues'],
          answers: ['Holidays, public holidays, illness and training', 'General meetings and admin', 'Her own work that simply carries on'],
          why: 'Of the 260 days about 50 go on holidays, illness and training, another 20 or so on meetings and admin, and her own work takes a large part of the rest. Project size and salary do not change her days.',
        },
        {
          q: 'A project lead asks what the terms you use around the capacity matrix mean. Match each term to its description.',
          kind: 'match',
          pairs: [['Capacity matrix', 'Names down the side, projects across, days in each cell'], ['Resource conflict', 'Someone has promised more days than they have'], ['Context switching', 'Losing time by jumping from one project to another'], ['Lead time', 'The calendar time from start to finish']],
          why: 'The matrix shows who spends how much on which project, a conflict is an overbooked row, a context switch costs time when changing, and lead time is the calendar time from start to finish.',
        },
      ],
      situation: {
        scene: 'You’re at a food producer. Three project leads each tell you the same data analyst is “basically committed” to them for June. The analyst says nothing in meetings.',
        ask: 'What do you do?',
        model: 'I’d first ask the analyst privately how many days she really has in June and what she’s been promised. Then I’d put it in a simple matrix and take it to the operations manager who owns the projects: “She has 8 days, we’ve asked for 25. Here are two options.” The decision goes to him, and I tell the three leads beforehand that it’s coming.',
        rubric: [
          'Checks the expert’s real availability with her directly',
          'Makes the overbooking visible in numbers',
          'Brings options to the owner instead of negotiating in the corridor',
        ],
        pushback: {
          lines: [
            '“She told me June was fine. My project was first, so she’s mine.”',
            '“Why make this a big thing? She’ll manage; she always does.”',
          ],
          model: '“I believe she said that, and she probably said it to all three of you. Three times ‘basically committed’ adds up to more than one person. I’d like to sit down with the three leads and her this week and divide June by the day. Then everyone knows what they get.”',
          rubric: [
            'Acknowledges his claim without dismissing it',
            'Names the overload plainly',
            'Proposes a concrete joint split, with the analyst present',
          ],
        },
      },
      sayIt: 'Explain to a project lead in 60 seconds why “two days a week of Fatima” is probably not real.',
      terms: [
        { term: 'Capacity matrix', def: 'Names down, projects across, days per cell, with each person’s real availability in the last column.' },
        { term: 'Resource conflict', def: 'More days promised to projects than a person actually has.' },
        { term: 'Real availability', def: 'Days left for projects after holidays, sickness, training, meetings and the day job.' },
        { term: 'Context switching', def: 'Time lost when someone jumps between projects and has to pick up the thread again.' },
        { term: 'Lead time', def: 'The calendar time from start to finish, including all the waiting.' },
      ],
    },
    {
      id: 'pm.portfolio.costofdelay',
      gist: 'Cost of delay is the value you lose per unit of time while something is not live; at equal cost the shortest job goes first.',
      title: 'Cost of delay: what waiting costs',
      pre: [
        {
          q: 'Two capex projects each need 3 months of the same engineering team. Project A saves €40k a month once live, project B €10k a month. Which order loses the least money?',
          options: ['B first, because it is the smaller and safer project', 'Either order, because the total savings end up the same', 'A first, because waiting costs the most per month there', 'Both at half speed, so both start earning sooner'],
          answer: 'A first, because waiting costs the most per month there',
          why: 'Whatever waits loses its monthly saving for 3 months: B waiting costs €30k, A waiting costs €120k.',
        },
      ],
      parts: [
        {
          id: 'cod',
          title: 'What waiting costs',
          teach: [
            'Cost of delay is the value you lose per unit of time while something is not yet live. A press project that will save €40k a month costs €40k for every month it waits. A portfolio of investment projects (capex: money for machines and buildings) usually already has the savings in euros, so you can use real money.\n\nDon Reinertsen, a writer on product development, calls this the one number to quantify if you quantify only one.',
            'The urgency profile shows how the cost of delay changes over time. Standard: about the same cost every month. Fixed date: little cost until a deadline, then suddenly a lot, like a customer’s production start or a new legal requirement. Expedite: very high right now, like a line that has stopped.\n\nThe profile decides whether “later” is cheap or expensive.',
          ],
          why: [
            'Waiting feels free because nothing visible happens. But every month a saving is not running is money you never get back.',
            'The damage of waiting depends on what is at stake. Before a deadline a week costs nothing; after it, the whole customer deal or a penalty is at stake.',
          ],
          simpler: [
            'Think of a broken freezer that has not been replaced yet. Every day it is off, food spoils. That spoilage counts per day, even if nobody sees it. Cost of delay counts per month in the same way.',
            'Think of filing a tax return. A week earlier or later makes no difference, until the deadline. After that comes a fine. That is how a fixed date works. A dripping tap costs the same every day: that is the standard profile.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cd3',
          title: 'CD3: setting the order',
          teach: [
            'CD3 is cost of delay divided by duration. It puts a queue in order when one team does one job at a time: highest first. A project that saves €24k a month and takes 3 months has CD3 = 24 ÷ 3 = 8.\n\nIt is a rule of thumb that often beats choosing by feel, and you can check the order by calculation.',
            'Why does it work? With one team, whatever comes second waits for whatever comes first, and loses its monthly cost of delay all that time. If the monthly costs are equal, the shortest job goes first: then the other waits the shortest time. Compare the total for each order and pick the lowest.',
          ],
          why: [
            'A job that finishes quickly puts its saving to work and keeps the second waiting only briefly. A long job in front makes the other wait long for nothing extra.',
            'The cost of waiting counts per month and per project. So the question is not which job is bigger, but which order gives the fewest months of delay in total.',
          ],
          simpler: [
            'Think of two customers at one checkout in the same hurry. One has two items, the other forty. Serve the big shop first and the small one waits long for no reason. The short one first costs the least waiting time overall.',
            'Think of one plumber and two leaks. The big leak takes a whole day to fix, the small one a few minutes. Start with the small one: it stops at once and the big leak hardly waits longer. What counts is how much leaking each hour of the plumber’s work stops.',
          ],
          example: {
            kind: 'faded',
            text: 'The capex committee of a dairy plant has one engineering team for three projects.\n\nC, a new clean-in-place system (automatic cleaning of tanks and pipes): saves €25k a month, takes 4 months. D, energy recovery from the coolers: €15k a month, 2 months. E, a packing line for a new customer: the contract starts in month 6, and every month after that without the line costs €60k; takes 3 months.',
            ask: 'In which order would you do them, and why?',
            reveal: 'E has a fixed date: it must be finished by the end of month 6, so it can start in month 4 at the latest. CD3 for the others: D 15 ÷ 2 = 7.5, C 25 ÷ 4 = 6.25.\n\nOrder D, E, C: D ready in month 2, E in month 5 (in time), C waits 5 months: 5 × 25 = €125k. Order C, E, D: E is a month late (€60k) and D waits 7 months (€105k): €165k. Order E, D, C: D waits 3 months (€45k), C waits 5 (€125k): €170k. So D, E, C, and you show the committee all three totals.',
          },
          ask: ['r0', 'r2', 'c1'],
        },
        {
          id: 'limits',
          title: 'The limits of CD3',
          teach: [
            'Estimates are rough. Joshua Arnold, a consultant who wrote a lot on this, argues that in most portfolios a few projects carry most of the cost of delay. So the order of magnitude matters more than the decimals. CD3 is for ordering, not for deciding whether something is worth doing.\n\nIt also does not fit when different people do work in parallel. A project with a fixed date needs a latest start date, not just a place in the queue.',
            'The people side: a euro amount on waiting moves the discussion from “my project is strategic” to “what does a month’s delay cost, and who pays for it?”\n\nWatch for the hidden queue: projects waiting for approval, a quote or an engineer also lose money, but nobody sees that queue. A sharp question for every investment committee: “If this starts three months later, what do we lose, in euros per month?”',
          ],
          why: [
            'CD3 divides by the duration and does not compare the saving with what the project costs. A small, cheap project can therefore score high without being worth doing.',
            'A number in euros is harder to dodge than a word like “strategic”. Whoever wants their project at the front must now justify the damage of waiting.',
          ],
          simpler: [
            'Think of a shopping list sorted by urgency. It says what you fetch first, not whether you need the things at all. Whether something is worth buying you decide earlier, from cost and benefit.',
            'Think of a traffic jam where you only see the front. Cars stand still further back too, but nobody counts them. In the same way, projects waiting for a signature cost money while nobody sees that queue. Count the queue and you see what waiting costs.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in capex meetings: “It’s been waiting a year already, so another quarter won’t matter.”',
      recall: [
        {
          q: 'A plant project will save €30k a month once live and needs 2 months of the engineering team. What is its CD3 (monthly cost of delay in thousands of euros, divided by the duration in months)?',
          number: 15,
          tolerance: 0.1,
          unit: '',
          why: '€30k a month ÷ 2 months = 15.',
          hint: 'Divide the monthly saving, in thousands, by the number of months the team needs.',
        },
        {
          q: 'A plant must have a new system running by a legal cut-off date. What does the urgency profile of that fixed date look like?',
          options: ['A cost of delay that stays about the same every month', 'A cost of delay that is highest now and then fades quickly', 'A value that grows slowly the longer you wait for it', 'Little cost until a deadline, then a large cost all at once'],
          answer: 'Little cost until a deadline, then a large cost all at once',
          why: 'Before the deadline waiting is cheap; after it, the whole value or a penalty is at stake.',
        },
        {
          q: 'One team, two projects. A: €20k a month, 2 months. B: €20k a month, 4 months. Which order costs less in total delay, and why?',
          options: ['B first, because the bigger project carries more value', 'A first: with equal cost of delay, the shorter job goes first', 'It makes no difference, because the monthly values are equal', 'Both in parallel at half speed, so that neither of them waits'],
          answer: 'A first: with equal cost of delay, the shorter job goes first',
          why: 'A first: B waits 2 months, €40k. B first: A waits 4 months, €80k.',
        },
        {
          q: 'Your team is discussing how to use CD3. What is CD3 not meant for?',
          options: ['Deciding whether a project is worth doing at all', 'Ordering a queue of ready work for one team', 'Comparing projects whose savings are in euros', 'Making the price of waiting visible in a meeting'],
          answer: 'Deciding whether a project is worth doing at all',
          why: 'CD3 orders work that is already worth doing; whether to do it is a business-case question.',
        },
      ],
      practice: [
        {
          q: 'An investment committee sees four projects. Which have a fixed date as urgency profile? Select all that apply.',
          kind: 'all',
          options: ['An energy saving that yields about the same per month', 'A packing line that must be ready for a new customer’s production start', 'A line that has stopped and must run again right now', 'A system change due to a new legal requirement with a deadline'],
          answers: ['A packing line that must be ready for a new customer’s production start', 'A system change due to a new legal requirement with a deadline'],
          why: 'With a fixed date the cost is low until a deadline and then suddenly high, as with a customer start or a legal requirement. An even saving is standard and a stopped line is expedite.',
        },
        {
          q: 'You need to put two projects for one team in order. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Work out the cost of delay per month for each project', 'Divide that cost by the duration in months (CD3)', 'Calculate the total waiting cost for each order', 'Choose the order with the lowest total'],
          why: 'First the cost per month, then CD3 to suggest an order, then you check the totals for each order and choose the lowest.',
        },
      ],
      situation: {
        scene: 'You’re at the capex committee of a plastics processor. The plant manager wants his new robot cell first: €8k a month in savings, 5 months of the engineering team. Next in line is a dryer replacement that saves €20k a month in energy and scrap and takes 2 months.',
        ask: 'What do you say?',
        model: '“Let’s look at what waiting costs. Robot cell first means the dryer waits 5 months: 5 × €20k is €100k. Dryer first means the robot waits 2 months: 2 × €8k is €16k. So dryer first saves about €84k, unless the robot cell has a deadline I don’t know about. Is there one?”',
        rubric: [
          'Calculates the delay cost of both orders',
          'Shows the difference in euros',
          'Checks for a fixed date before concluding',
        ],
        pushback: {
          lines: [
            '“The robot cell is the future of this plant. You can’t reduce that to a monthly saving.”',
            '“Those savings figures are guesses anyway. Why trust a calculation on guesses?”',
          ],
          model: '“If the robot cell has strategic value beyond the €8k, let’s name it: a customer, a labour shortage, a date. Then it goes into the cost of delay. The figures are rough, yes, but the gap is large: even if the dryer saves half of what we think, it still goes first. Shall we add the strategic part and rerun it together?”',
          rubric: [
            'Acknowledges the strategic argument',
            'Holds to comparing what waiting costs',
            'Proposes adding the missing value and recalculating together',
          ],
        },
      },
      sayIt: 'Explain to a capex committee in 60 seconds how cost of delay changes the order of projects, with one calculation.',
      terms: [
        { term: 'Cost of delay', def: 'The value lost for each unit of time something is not yet live, such as savings per month.' },
        { term: 'Urgency profile', def: 'How the cost of delay changes over time: standard, fixed date, expedite and others.' },
        { term: 'Fixed date', def: 'An urgency profile where waiting is cheap until a deadline and expensive after it.' },
        { term: 'CD3', def: 'Cost of delay divided by duration, used to order a queue of work for one team.' },
        { term: 'Hidden queue', def: 'Projects waiting for approval, quotes or people, losing value without anyone seeing the queue.' },
      ],
    },
    {
      id: 'pm.portfolio.balance',
      gist: 'Take mandatory projects off the top, split capacity in advance into strategic buckets, and test every project by asking whether you would start it today.',
      title: 'Balancing and cleaning the portfolio',
      pre: [
        {
          q: 'A plant’s list has 22 open projects. Seven have not moved in six months, but nobody stopped them. What are they costing?',
          options: ['Attention and time, and they hide how full the portfolio is', 'Nothing, because nobody is actually working on them now', 'The budget that was already spent on them before', 'They save money, because they are officially on hold'],
          answer: 'Attention and time, and they hide how full the portfolio is',
          why: 'Stalled projects still take meeting time, reporting and people’s attention, and make the list look like work that will happen.',
        },
      ],
      parts: [
        {
          id: 'mandatory',
          title: 'Portfolio and mandatory work',
          teach: [
            'Portfolio management is steering an organisation’s projects, programmes and everyday operational work as one group, to reach the strategy. It asks three questions: are we doing the right projects, in the right mix, and are they still worth it?\n\nA ranking answers only part of that. This lesson is about the mix and about cleaning up.',
            'Take every mandatory project out before you rank: safety, legal requirements, keeping a permit. Such a project uses capacity whatever its score.\n\nBut question the label. “Mandatory” is a popular way to jump the queue. Ask: which law or customer requirement, by when, and what is the smallest scope that meets it? Often the mandatory part turns out much smaller than what was asked.',
          ],
          why: [
            'A list of separate decisions misses the whole. Projects that each look good can together form the wrong mix or eat capacity for work that no longer counts.',
            'A project that has to happen cannot be chosen: it happens anyway. Including it in the ranking crowds out your real choices, while only its size can still be steered.',
          ],
          simpler: [
            'Think of a bookcase. Each book is good on its own, but you also look at the whole: too many cookbooks, no dictionary, and a few books you never open again. Clear out and fill in.',
            'Think of the rent and the insurance in your monthly budget. You pay those first, however nice the rest is. Only the rest is yours to choose. But do check whether your insurance really has to be that expensive.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'buckets',
          title: 'Strategic buckets',
          teach: [
            'Strategic buckets divide capacity or money in advance over kinds of work, for example 50% run (keeping the factory running: replacements, maintenance), 30% improve (cost and quality) and 20% grow (new products, new markets). You rank within each bucket.\n\nRobert Cooper, a researcher of product development, recommends this so that many small, safe projects do not crowd out the strategic ones.',
            'The split is an annual management choice, not a formula. First you take off the mandatory part, then you divide the rest. If a factory has €2.0 million and the mandatory part costs €0.4 million, you divide €1.6 million: at 50% run that is €800k.',
          ],
          why: [
            'Safe projects have a reliable, quick payoff and win every ranking. Without a fixed split nothing is left for work with a big but uncertain gain.',
            'The mandatory part cannot be chosen and so always comes first. What remains is what management can really steer, so only over that do you make the split.',
          ],
          simpler: [
            'Think of a household budget with pots for groceries, saving and outings. Without pots, everything goes on groceries and nothing is ever left for that one outing. The pots protect what is important but not urgent.',
            'Think of a cake from which the tax comes off first. What remains you slice into pieces for run, improve and grow. Whoever divides the pieces over the whole cake, tax included, counts themselves rich.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'zombies',
          title: 'Clearing out zombie projects',
          teach: [
            'Hold a portfolio review every quarter: is every running project still in line with the strategy, still worth it, still feasible? Stop zombie projects: officially still alive, but they do not move or no longer have a realistic business case. Signs: three months without progress, no sponsor in sight, a team “waiting for” something.\n\nEvery stop frees capacity.',
            'The best test: “If we had not yet started this, would we start it today?” That question ignores the money already spent, because you do not get it back anyway. A board that never stops anything has no portfolio management, only a list.',
          ],
          why: [
            'Projects do not die by themselves: nobody stops something that has an owner and a budget. Without a fixed moment to look, it lives on and eats attention and people.',
            'Money already spent does not come back, whatever the project does next. Only what is still to come and what it yields can still be influenced, so only that counts.',
          ],
          simpler: [
            'Think of a cupboard full of things you never use. They are not broken, but they take up room. Look at them every quarter and ask whether you would still buy them, and room frees up for what you do need.',
            'Think of a film you find boring after an hour. The tickets are already paid. If you stay because you paid, you lose your evening as well. Better to ask: would I buy tickets now?',
          ],
          example: {
            kind: 'faded',
            text: 'A metal plant has €3.0M of capex for next year and 18 projects on the list. Two are labelled mandatory: fire-safety upgrades (€400k, of which an inspection report requires €250k this year) and an emissions filter (€250k, legal deadline next autumn).\n\nFive projects have shown no progress for over three months. One of them, a new warehouse layout, lost its sponsor when the logistics manager left. The list has twelve replacement projects and only one aimed at new products.',
            ask: 'What would you propose for the yearly portfolio review?',
            reveal: 'First the mandatory part: €250k fire safety plus €250k filter is €500k; the remaining €150k of fire safety competes like any other project. Of the €2.5M left, propose buckets, for example 50% run (€1.25M), 30% improve (€750k), 20% grow (€500k), and let the MT choose the split.\n\nTake the five stalled projects one by one with the question “would we start it today?” and stop at least the warehouse layout unless someone takes it on. Rank within each bucket and limit how many run at the same time.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear at portfolio reviews: “We can’t stop it now, we’ve already put so much into it.”',
      recall: [
        {
          q: 'Why take mandatory projects off the top before ranking the rest?',
          options: ['They have the highest value per scarce day on the whole list', 'Finance books them in a separate budget anyway, outside the capex', 'They must happen whatever their score, so they use capacity first', 'The board prefers not to see them in the ranking next to the rest'],
          answer: 'They must happen whatever their score, so they use capacity first',
          why: 'Ranking them would be pointless; what matters is to keep their scope to what is really required.',
        },
        {
          q: 'You want to stop small, safe projects from crowding out strategic work. How do strategic buckets work?',
          options: ['Groups of projects that share one sponsor and one budget line', 'Capacity split in advance across types of work, ranked within each', 'The three largest projects that together carry the strategy', 'Reserves kept back for urgent projects that come up during the year'],
          answer: 'Capacity split in advance across types of work, ranked within each',
          why: 'Buckets protect strategic work from being crowded out by small, safe projects.',
        },
        {
          q: 'A plant has €3.0M of capex. Mandatory safety and environmental projects take €0.6M. The rest is split 50% run, 30% improve and 20% grow. How much goes to improve, in thousands of euros?',
          number: 720,
          tolerance: 5,
          unit: 'k€',
          why: '€3.0M − €0.6M = €2.4M; 30% of €2.4M = €720k.',
          hint: 'Take the mandatory projects off first, then apply the improve share to what is left.',
        },
        {
          q: 'You are at a portfolio review and one project has been dragging on for years. Which question best exposes a zombie project?',
          options: ['How much have we spent on it so far?', 'Who sponsors it now, and how often does the steering group still meet?', 'Is it still on the strategy slide the board saw this year?', 'If we hadn’t started this, would we start it today?'],
          answer: 'If we hadn’t started this, would we start it today?',
          why: 'It ignores money already spent and asks whether the project earns its place now.',
        },
      ],
      practice: [
        {
          q: 'A metalworking firm is drawing up its capex list. Which projects do you take out as mandatory before you rank? Select all that apply.',
          kind: 'all',
          options: ['An energy saving that the board has a preference for', 'An emission filter with a legal deadline next year', 'A project the sponsor calls mandatory without a law or customer requirement', 'A permit that lapses if the work is not done'],
          answers: ['An emission filter with a legal deadline next year', 'A permit that lapses if the work is not done'],
          why: 'Mandatory is what must happen to keep safety, legal compliance or a permit. A board preference or a sponsor’s label without a law or customer requirement is not: there you ask for the smallest scope and simply rank it.',
        },
        {
          q: 'You are preparing a quarterly review. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Look at every running project: still in line with the strategy and feasible?', 'Ask the question: would we start it today?', 'Stop the zombie projects that do not survive it', 'Use the freed capacity for what is waiting'],
          why: 'First you look at each project, then you test them with the question of whether you would start today, then you stop what does not hold, and only then does capacity free up for the work that waits.',
        },
      ],
      situation: {
        scene: 'You’re facilitating the quarterly portfolio review at a food producer. The plant director’s automation project has not moved in five months because the supplier went bankrupt, but he refuses to stop it: “We’ve spent €180k on it.”',
        ask: 'What do you say?',
        model: '“The €180k is gone whatever we decide today, so let’s look forward. What would it take to restart: a new supplier, how long, what does it cost? If that still beats what the freed engineers could do elsewhere, it stays, with a restart date. If not, we stop it formally, keep what we learned, and put it back on the list when there is a supplier.”',
        rubric: [
          'Sets aside the money already spent',
          'Asks what restarting would take and compares it with alternatives',
          'Offers a dignified way to stop, with a route back',
        ],
        pushback: {
          lines: [
            '“If we stop it now, the €180k is wasted and I have to explain that to the board.”',
            '“Give it one more quarter. A new supplier will turn up.”',
          ],
          model: '“The €180k is spent either way; stopping now only prevents more of it. Explaining a clear decision is easier than explaining a project that stood still for a year. One more quarter is fine if it has a condition: a supplier with a quote by the next review, or we stop. Shall I write that down as the decision?”',
          rubric: [
            'Acknowledges his worry about the board',
            'Holds to a forward-looking decision',
            'Proposes a condition and a date instead of open-ended waiting',
          ],
        },
      },
      sayIt: 'Explain to an MT in 60 seconds why stopping projects is part of portfolio management, not a sign of failure.',
      terms: [
        { term: 'Portfolio management', def: 'Choosing, balancing and reviewing projects and programmes as one group to meet strategic objectives.' },
        { term: 'Mandatory project', def: 'A project required by law, safety or a permit, taken off the top before ranking; its scope still needs challenging.' },
        { term: 'Strategic buckets', def: 'Capacity split in advance across types of work, such as run, improve and grow, with ranking inside each.' },
        { term: 'Portfolio review', def: 'A regular review of all running projects: still aligned, still worth it, still possible?' },
        { term: 'Zombie project', def: 'A project that is officially alive but not moving, or has no realistic business case left.' },
      ],
    },

    // Topic 3 · Governance and steering
    {
      id: 'pm.portfolio.governance',
      gist: 'Set down in advance who decides what, with tolerances, and have a steering group take decisions instead of hearing updates.',
      title: 'Governance that decides',
      pre: [
        {
          q: 'A steering group of ten, the managers who oversee the project, meets monthly. The discussions are good, but decisions keep ending with “let’s take it offline”, meaning later, outside the meeting. What is the most likely cause?',
          options: ['They meet too rarely to keep track', 'The status reports are too short to decide on', 'The meeting is at the wrong time of day', 'Nobody knows who has the right to decide what'],
          answer: 'Nobody knows who has the right to decide what',
          why: 'Groups talk instead of decide when decision rights were never made explicit.',
        },
      ],
      parts: [
        {
          id: 'authority',
          title: 'Who decides what',
          teach: [
            'Governance is the set of agreements on who decides what, laid down in advance. Set down decision rights for scope, budget, schedule and people. For example: the project lead decides within 10% on budget and two weeks on schedule; beyond that the steering group (the managers who oversee the project) decides; above 20%, or on anything touching the strategy, the board decides.\n\nPut that on one A4, signed off by the sponsor. Such a margin is a tolerance.',
          ],
          why: [
            'Without limits agreed in advance, nobody knows whether they may decide. Then everyone waits for everyone, or someone decides too much without telling anyone.',
          ],
          simpler: [
            'Think of a pocket-money rule at home. Up to a certain amount you buy what you like, above it you check with a parent. Because the limit is set in advance, everyone knows what is allowed, and you need not ask for every purchase.',
          ],
          ask: ['r0'],
        },
        {
          id: 'meeting',
          title: 'A steering group that decides',
          teach: [
            'A steering group that decides has five to seven people, who can each commit their department. The agenda holds decisions, not updates, and the papers go out three days beforehand. The minutes are a decision log: what was decided, by whom, by when.\n\nIf there is no decision on the agenda, cancel the meeting and send an email. The trap seen most often: a status update of 15 slides, a good discussion, and “let’s pick this up offline”: nobody decides.',
          ],
          why: [
            'A decision is only a decision when someone knows it was taken and who carries it out. A discussion without an owner and a date evaporates after the meeting, and then it starts again.',
          ],
          simpler: [
            'Think of a family meeting about the holiday. If there is no choice on the table and everyone only says what they like, you go home without a plan. End with a list of where, when and who books, and it goes ahead.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'escalate',
          title: 'Escalating',
          teach: [
            'Escalation means passing a problem on to the level that may decide on it. Escalation lines set down in advance what goes up, how fast and to whom. A good rule: escalate when a tolerance is exceeded, or will be within two weeks, and come with options and a recommendation.\n\nEscalating is not failing; it is the system working. Escalating too late, that is the failure.',
          ],
          why: [
            'Whoever reports early that the limit is in sight leaves the higher level some choices. Whoever waits until it has gone wrong can only report the damage.',
          ],
          simpler: [
            'Think of a smoke alarm that goes off at smoke, not only at flames. With smoke you can still act. Whoever waits until the whole house is burning can only call the fire brigade. So escalate when the limit comes close.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mandate',
          title: 'Mandate and the people side',
          teach: [
            'The people side: a member who never decides often lacks a mandate: the authority, from their own boss, to commit their department. Ask them privately: “When this comes to the table, can you decide for your department, or do you have to go back first?” Then help them get that mandate, or invite whoever has it.',
            'A RACI chart (who is Responsible, Accountable, Consulted and Informed: who does it, who answers for it, who is consulted and who is kept informed) helps, but a chart nobody reads changes nothing. This is how you see that governance works: short meetings, decisions in the first half hour, and project leads who know what they may decide themselves. Open every steering group with: “Which decisions do we need from this group today?”',
          ],
          why: [
            'A member only says yes if their own boss will not reverse it afterwards. Without that mandate they stay careful and the decision goes back to their department.',
            'A chart on paper changes behaviour only if people use it. What counts is whether everyone in the meeting really knows what they may do.',
          ],
          simpler: [
            'Think of a shop assistant who has to approve a discount. If the manager has given them room, they say yes. If not, they say: let me check. It is not down to them, but to what they are allowed.',
            'Think of the rules of a board game. They help only if everyone knows them and looks at them. A fine rule book in the cupboard changes nothing about who may roll.',
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator’s steering group has eleven members. For two months it has deferred three decisions: an 18% overrun on contractor costs, whether the second region is in scope this year, and who supplies the two planners. Each meeting has a 15-slide status update and ends with “let’s take it offline”. The sponsor asks Vantage what is going on.\n\nWhat you do: tell the sponsor plainly, “This group isn’t deciding because nobody knows who may decide what.” Propose a one-page decision-rights table with tolerances, and reduce the group to six voting members, with the others as advisers. Rebuild the next agenda around the three decisions, each with options, costs and a recommendation, sent three days before. Pre-meet the two members who have blocked before and ask whether they have the mandate. Open the meeting with: “Today we need three decisions.” Log them, with owners and dates.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Good discussion. Let’s take this offline.”',
      recall: [
        {
          q: 'The project lead may decide within 10% on budget; beyond that, the steering group decides. A €400k project is now forecast at €450k. Who decides?',
          options: ['The project lead', 'The steering group', 'The board', 'Finance'],
          answer: 'The steering group',
          why: '€50k on €400k is 12.5%, beyond the lead’s 10% but within the steering group’s range.',
        },
        {
          q: 'What makes steering group minutes useful?',
          options: ['A decision log: what, who, by when', 'A near-verbatim record of the discussion, in order of speakers', 'An overview of who presented which slides', 'The slides attached as an appendix'],
          answer: 'A decision log: what, who, by when',
          why: 'Decisions with owners and dates can be followed up; discussions cannot.',
        },
        {
          q: 'When should a project lead escalate?',
          options: ['Once the tolerance has actually been breached, with the figures', 'Whenever the sponsor asks for news on how the project is going', 'When a tolerance is breached or will be within two weeks, with options', 'At the monthly meeting, so the whole group sees it at once'],
          answer: 'When a tolerance is breached or will be within two weeks, with options',
          why: 'Early escalation with options leaves room to act; late escalation only reports damage.',
        },
        {
          q: 'One steering group member never commits to anything. What is the most likely reason?',
          options: ['They are not interested', 'The papers arrive too late and are too unclear', 'They quietly disagree with the project goal', 'They lack a mandate from their own boss'],
          answer: 'They lack a mandate from their own boss',
          why: 'People who cannot commit their department avoid deciding; fix the mandate, not the person.',
        },
      ],
      practice: [
        {
          q: 'A steering group of eleven people has been postponing decisions for months. What helps it decide? Select all that apply.',
          kind: 'all',
          options: ['A status update of fifteen slides at the start', 'Cut it to five to seven members who can commit their department', 'Send the papers out three days beforehand', 'Minutes as a verbatim record of the discussion', 'An agenda with decisions instead of updates'],
          answers: ['Cut it to five to seven members who can commit their department', 'Send the papers out three days beforehand', 'An agenda with decisions instead of updates'],
          why: 'A small group with a mandate, papers read in advance and an agenda of decisions make deciding possible. A long update and a verbatim record keep the discussion alive without anyone deciding anything.',
        },
        {
          q: 'A new project lead asks what the key words in governance mean. Match each term to its description.',
          kind: 'match',
          pairs: [['Decision rights', 'Agreed in advance who may decide what'], ['Tolerance', 'The margin within which the project lead decides alone'], ['Escalation', 'Passing a problem on to the level that may decide on it'], ['Mandate', 'Your own boss’s authority to commit your department']],
          why: 'Decision rights and tolerances set down who is in charge of what and up to which margin. Escalation is passing it up, and a mandate is the room someone gets from their own boss.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer, preparing your first steering group as Vantage. The sponsor sends you last quarter’s agenda: ten update items, no decisions, nine attendees.',
        ask: 'What do you propose to the sponsor?',
        model: '“I’d like to turn this into a meeting that decides. Updates go out in writing three days before. The agenda only has the decisions we need, each with options and a recommendation. And can we agree on one page who decides what, so the small things don’t come here at all?” I’d also ask him which of the nine actually need to be there.',
        rubric: [
          'Replaces updates with decisions on the agenda',
          'Proposes explicit decision rights and tolerances',
          'Addresses who needs to be in the room',
        ],
        pushback: {
          lines: [
            '“People expect those updates. If I cut them, they’ll think the steering group doesn’t care.”',
            '“And nine people is the minimum. Everyone wants to be represented.”',
          ],
          model: '“I understand; those updates feel like attention. They can go in a short note before the meeting, which people read anyway. In the room: three decisions, five people who can make them. Let’s try it twice and then ask the group what they think.”',
          rubric: [
            'Acknowledges his concern about attention and representation',
            'Holds to a steering group built around decisions',
            'Proposes a short trial that gets reviewed',
          ],
        },
      },
      sayIt: 'Explain to a new sponsor in 60 seconds what makes a steering group decide instead of discuss.',
      terms: [
        { term: 'Governance', def: 'The agreements, made in advance, on who decides what and how problems go up.' },
        { term: 'Decision rights', def: 'An agreed list of who decides what, on scope, budget, timeline and people.' },
        { term: 'Tolerance', def: 'The margin within which someone may decide without escalating.' },
        { term: 'Decision log', def: 'A running record of decisions: what, who, by when.' },
        { term: 'Escalation', def: 'Passing a problem up to the level that may decide on it, ideally with options and a recommendation.' },
        { term: 'Mandate', def: 'The authority, given by your own boss, to commit your department in a decision.' },
      ],
    },
    {
      id: 'pm.portfolio.gates',
      gist: 'A stage gate has four outcomes, go, kill, hold or recycle, on criteria fixed in advance, decided by whoever controls the money and people.',
      title: 'Stage gates for capex and projects',
      pre: [
        {
          q: 'A capex project reaches its approval gate. The business case holds, but one quote from a supplier is still missing. What fits best?',
          options: ['Kill, because a gate criterion has not been fully met', 'Go, because the quote will come in anyway', 'Send the project back to the design phase for a new business case', 'A conditional go: continue once the quote is in by a set date'],
          answer: 'A conditional go: continue once the quote is in by a set date',
          why: 'The case is sound and one item is open, so you approve with a condition and a date rather than stopping or ignoring it.',
        },
      ],
      parts: [
        {
          id: 'stagegate',
          title: 'What a stage gate is',
          teach: [
            'A stage gate cuts a project into phases with a decision moment between them. At each decision moment, the gate, the gatekeepers decide whether money and people go to the next phase. Most manufacturers use this for capex, capital expenditure: money for assets that last years, like machines and buildings.\n\nTypical gates: idea, feasibility, business case and approval, execution, review after start-up.',
            'At each gate there are four outcomes: go (fund the next phase), kill (stop), hold (good, but no money or people now) and recycle (redo part of the phase). Many companies also have a conditional go: proceed once one condition is met, before a fixed date.',
          ],
          why: [
            'Spending money in phases keeps the damage small if it turns out not to hold. At each decision moment you know more than at the last, so the decision is better than one big gamble up front.',
            'A plain yes or no forces a poor decision when the case is half ready. Four outcomes let the decision fit what is really going on.',
          ],
          simpler: [
            'Think of a renovation approved in steps: first the design is approved, then the foundations, then the walls. If the design disappoints, no house has been built yet. Each step is a gate.',
            'Think of a traffic system with more options than green and red. Green is go, red is kill, a lay-by is hold and turning back is recycle. With only green and red you must stop good projects or let bad ones through.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'authority',
          title: 'Approval authority',
          teach: [
            'The approval authority sets down who may approve how much. For example: the plant manager up to €50k, site management up to €250k, group management above that. The highest level approves at the main gate; after that the factory steers within tolerances.\n\nWatch for salami slicing: cutting one €400k investment into eight requests of €50k to stay under someone’s limit.',
          ],
          why: [
            'The higher the amount, the more damage a mistake can do, so the higher the level that looks along. Whoever dodges the limit removes that second pair of eyes.',
          ],
          simpler: [
            'Think of a bank card with a limit. You tap small amounts yourself, bigger ones you must confirm. Whoever cuts one big purchase into ten small payments gets round that check.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Criteria and the funnel',
          teach: [
            'Gate criteria are set in advance. Knock-out requirements (must-meet) throw a project out if they are not met: safety, legislation, strategic fit. Wish requirements (should-meet) are scored: value, risk, payback.\n\nPayback is the investment divided by the yearly saving. If a robot costs €200k and saves €100k a year, that is 2 years. The company sets a norm, the hurdle: the payback it accepts at most.',
            'Gates fail when they never stop anything. Everything gets a go, the pipeline fills up, and the gate becomes a rubber stamp. A healthy funnel narrows: more ideas at the first gate than projects at the approval gate.',
          ],
          why: [
            'Criteria fixed in advance make the decision about the project, not about who argues for it. A requirement chosen afterwards always fits whatever you happened to want.',
            'Once nobody expects a no, everyone brings their weakest proposals too. Then the gate filters nothing and becomes a formality.',
          ],
          simpler: [
            'Think of buying a house. First there are requirements it cannot do without, like a roof that does not leak. Then you look at what is nice, like the kitchen. Payback is how long it takes to earn the costs back.',
            'Think of a doorman at a party where everyone gets in. Then the doorman is pointless and it gets too crowded inside. A good doorman lets fewer people in than are waiting outside.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'people',
          title: 'Gatekeepers and the people side',
          teach: [
            'The people side: project leads experience a gate as an exam. Publish the criteria and a gate checklist in advance, so there are no surprises. Gatekeepers must be the people who control the money and the people; otherwise a go releases nothing.\n\nThis is how you hear that gates are weak: “it’s already ordered, we only need the signature.” A sharp question at every gate: “What would make us say stop here?”',
          ],
          why: [
            'A go from someone who cannot commit money or people is an opinion. Only when the gatekeeper controls the budget and the teams does execution follow.',
          ],
          simpler: [
            'Think of an adviser who says you could buy a new kitchen, while only your partner holds the bank card. The advice is nice, but nothing changes. Only when the one with the card says yes does anything get ordered.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging plant the engineering manager proposes a palletising robot for €320k. Approval authority: plant manager up to €50k, site management team up to €250k, the group board above that. So this goes to the board.\n\nGate check. Must-meet: the safety risk assessment for the robot cell is done, and the project fits the automation theme in the strategy. Should-meet: the robot saves two operators per shift on the end-of-line work, which the controller values at €110k a year after maintenance costs. Payback is 320 ÷ 110 = 2.9 years, within the plant’s hurdle of 3 years.\n\nOne item is open: a floor-load study for the new position. Decision: conditional go. The board approves the €320k; the order is only released once the study is in, by week 12. A review 12 months after start-up compares the actual saving with the €110k.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear before a gate: “It’s already ordered, we just need the signature.”',
      recall: [
        {
          q: 'What does “hold” mean as a gate decision?',
          options: ['The project is good, but there is no money or capacity for it now', 'The team must redo the stage, because important work is missing', 'The project stops, and the remaining budget goes back to finance', 'The project continues, but with a smaller team and less budget'],
          answer: 'The project is good, but there is no money or capacity for it now',
          why: 'Hold keeps a sound project on the shelf until resources free up; recycle is for missing work.',
        },
        {
          q: 'A robot cell costs €360k and saves €120k a year. What is the simple payback period, in years?',
          number: 3,
          tolerance: 0.1,
          unit: 'years',
          why: '€360k ÷ €120k a year = 3 years.',
          hint: 'Divide the investment by the yearly saving.',
        },
        {
          q: 'A manager splits a €400k investment into eight requests of €50k, each within their own approval limit. What is this called?',
          options: ['Rolling wave planning', 'Fast-tracking', 'Salami slicing', 'Capacity allocation'],
          answer: 'Salami slicing',
          why: 'Cutting one investment into slices hides it from the level that should decide on it.',
        },
        {
          q: 'Why should gatekeepers be the people who own the money and the people?',
          options: ['They know the technical details better than anyone', 'Only then does a go actually release the resources', 'The method says the most senior people must attend', 'They are ultimately accountable for the project’s technical quality'],
          answer: 'Only then does a go actually release the resources',
          why: 'A go from people who can’t commit resources is a decision that nothing follows.',
        },
      ],
      practice: [
        {
          q: 'A factory wants to run a new investment through the gates. Which things are knock-out requirements? Select all that apply.',
          kind: 'all',
          options: ['The project has a short payback', 'The project complies with legislation', 'The project has a high value per year', 'The project fits the strategy', 'Safety is in order'],
          answers: ['The project complies with legislation', 'The project fits the strategy', 'Safety is in order'],
          why: 'Knock-out requirements are safety, legislation and strategic fit: if they are not met, the project is out. Payback and value are wish requirements you score.',
        },
        {
          q: 'Put the gates of a capex project in the order in which they occur.',
          kind: 'order',
          items: ['Idea', 'Feasibility', 'Business case and approval', 'Execution', 'Review after start-up'],
          why: 'An idea is first tested for feasibility, then comes the business case with approval, then execution, and after start-up you check whether it delivered what was promised.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics processor. The engineering manager wants to skip the business-case gate for a €180k mould investment: “It’s urgent, the customer is waiting, and everyone knows we need it.”',
        ask: 'What do you say?',
        model: '“If it’s urgent, let’s make the gate fast, not skip it. The case for this is probably simple: which customer, what volume, what margin, what payback. I can help you put it on one page today, and ask the site management team for a decision this week instead of at the monthly meeting.”',
        rubric: [
          'Takes the urgency seriously',
          'Keeps the gate but makes it fast and light',
          'Offers concrete help and a quick decision moment',
        ],
        pushback: {
          lines: [
            '“A business case for something this obvious is just paperwork. I’d rather spend the time on the mould.”',
            '“Last year we waited six weeks for a gate and lost the order. Never again.”',
          ],
          model: '“Fair: six weeks is too slow, and that is a problem with the gate, not with having one. One page, four numbers, and a decision within days. If it’s as obvious as you say, that page takes an hour and protects you if the volume doesn’t come. Shall we write it now?”',
          rubric: [
            'Acknowledges the bad experience with slow gates',
            'Holds to a light business case before committing €180k',
            'Proposes doing it together right away',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds how a stage gate works for a capex investment, with the four outcomes.',
      terms: [
        { term: 'Stage gate', def: 'A decision point between stages of a project where gatekeepers decide whether money and people go to the next stage.' },
        { term: 'Gatekeeper', def: 'A person at a gate who owns the resources and decides go, kill, hold or recycle.' },
        { term: 'Gate criteria', def: 'The agreed tests at a gate: must-meet items that knock out, and should-meet items that are scored.' },
        { term: 'Capex', def: 'Capital expenditure: money spent on assets used for years, such as machines and buildings.' },
        { term: 'Approval authority', def: 'The agreed limits on who may approve how much spending.' },
        { term: 'Salami slicing', def: 'Splitting one investment into small requests so each stays under an approval limit.' },
      ],
    },
    {
      id: 'pm.portfolio.boardroom',
      gist: 'Write the board one A4 page with the decision you need at the top, open with your recommendation, and pre-sort the key people beforehand.',
      title: 'In front of the board',
      pre: [
        {
          q: 'You have 20 minutes on the management team (MT) agenda. When do you say which decision you need?',
          options: ['At the end, after the evidence, so the conclusion follows logically', 'When someone asks, so as not to steer', 'In the first minute, before you show the evidence', 'In the middle, once you have shown the core of the evidence'],
          answer: 'In the first minute, before you show the evidence',
          why: 'Boards listen differently once they know what they are being asked to decide.',
        },
      ],
      parts: [
        {
          id: 'a4',
          title: 'One A4 and twenty minutes',
          teach: [
            'A board paper is one A4, answer first: at the top is the decision you need. This is the pyramid principle of Barbara Minto, a McKinsey consultant: first the conclusion, then the arguments, then the evidence.\n\nThen follow: why now, two or three options with cost, benefit and risk for each, your recommendation, and what happens if they do not decide. Detail goes in an appendix.',
            'Twenty minutes on the agenda means about five minutes of talking and fifteen minutes of discussion. Open with: “I need one decision today: X. I recommend Y, for three reasons.” Do not walk through twenty slides; they will interrupt you at slide three anyway.\n\nTypical trap: the background takes ten minutes, the question comes in minute eighteen, and the chair says “let’s come back to this next month.”',
          ],
          why: [
            'A board member reads the first paragraph and looks at the numbers; what sits deeper they do not always reach. With the decision at the top, they know what it was about even if they drop out.',
            'The board decides in the discussion, not during your presentation. Whoever uses the time on background leaves too little for the one thing they are there for.',
          ],
          simpler: [
            'Think of a newspaper headline. You read first what happened and only then the background. Whoever stops after the headline still knows the main thing. That is how you write a board paper: the decision is in the headline.',
            'Think of a short cooking class. If the cook spends most of the time on their childhood, you can no longer cook together. Keep the explanation short, so time is left for the conversation.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'prewire',
          title: 'Pre-wiring',
          teach: [
            'Pre-wiring: the week before, you walk through the paper one-to-one with the two or three people whose opinion weighs heavily. Nothing in the meeting should surprise them.\n\nMany board decisions are in effect settled before the meeting; the meeting confirms them. If someone is going to obstruct, you want to know now, not in the room. A test of whether you go too far: would you be fine with the whole board knowing who you spoke to?',
          ],
          why: [
            'People react badly to surprises in public: they defend themselves or postpone. Someone who already knows the paper and has been able to voice their concern can say yes in the room.',
          ],
          simpler: [
            'Think of a friend’s birthday party for which you discussed the cake with them beforehand. At the party itself there is no fuss about the flavour. A surprise is nice for a present, not for a decision.',
          ],
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'Difficult questions',
          teach: [
            'The difficult question. Let them finish, repeat the core, answer in one sentence, then give the evidence. If you do not know: “I don’t have that figure here; you’ll have it Thursday.” Never argue with the chair in the room.\n\nThis is how you hear that a board member is not convinced: questions about details on page 6, or “interesting, but…”. Thank them and ask: “What would you need to see to support this?”',
            'Behind a question there is often an objection. “Is this really the priority?” usually means “Is this better than what I care about?”: a hidden objection. Name it: “You are asking whether this matters more than the ERP upgrade, the new company-wide system for orders, stock and finance. Here is the comparison.” Line up beforehand the projects competing for the same money.',
          ],
          why: [
            'Someone who is interrupted stops listening. By repeating the core you show you heard the concern, and then there is room for your answer.',
            'People rarely ask the real thing: a question about priority is often a worry about their own project. If you answer only the words, the worry stays and comes back.',
          ],
          simpler: [
            'Think of a customer complaining in a shop. They first want to hear they are understood. Only then do they listen to a solution. So let them finish, say in one sentence what you heard and then give your answer.',
            'Think of a child asking what time dinner is ready. What they want to know is whether there is still time to play. If you answer only with a time, they keep asking. Name what they really want to know.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage has run a pilot in one region of a grid operator: cancellations from 14% to 9%. You will ask the board for €1.2M to roll it out to four regions over 18 months.\n\nYou have 20 minutes next Tuesday. The CFO (chief financial officer) is known for taking proposals apart, and last month she pushed back on another programme because “benefits are always overstated”.',
            ask: 'How would you prepare and open?',
            reveal: 'Write one page: the decision (€1.2M for four regions), the pilot result with the baseline the controller agreed, the expected benefit as a range with your attribution, and two options: full roll-out, or two regions first for €650k with a go or no-go decision, continue or stop, after 9 months.\n\nMeet the CFO beforehand: “I know you’ve seen benefits overstated. Here is how we measured, and here is the conservative case.” Ask what would convince her.\n\nIn the room, open with the decision and the recommendation, and use the pilot numbers as evidence, not as a story.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “What exactly are you asking us to decide?”',
      recall: [
        {
          q: 'You are writing a paper for the board that may only be one page. What goes at the top?',
          options: ['The background of the project', 'The decision you need', 'Your method and approach', 'A summary of the progress so far'],
          answer: 'The decision you need',
          why: 'Readers stop after the first paragraph; it must contain the ask.',
        },
        {
          q: 'You have a 20-minute slot. About how many minutes should you talk before the discussion starts?',
          number: 5,
          tolerance: 2,
          unit: 'minutes',
          why: 'Roughly a quarter talking and the rest discussion, because the board decides in the discussion.',
          hint: 'Think of the slot as roughly a quarter talking and three quarters discussion.',
        },
        {
          q: 'You walk a board paper past a few board members before it reaches the agenda. Why do you do that?',
          options: ['So you don’t have to present it in the meeting', 'To collect their signatures, so the paper counts as formally approved', 'So that the paper itself can be shorter and a lot less detailed', 'Decisions are largely made before the meeting; avoid surprises'],
          answer: 'Decisions are largely made before the meeting; avoid surprises',
          why: 'Surprised board members defend themselves; prepared ones decide.',
        },
        {
          q: 'A board member asks: “Is this really the priority right now?” What is the best response?',
          options: ['Name the hidden comparison: “You’re asking if this beats X. Here’s how.”', 'Repeat the main benefits of your project once more, and say them more firmly', 'Say that the sponsor has already agreed to the proposal', 'Promise to come back next quarter with a fuller analysis'],
          answer: 'Name the hidden comparison: “You’re asking if this beats X. Here’s how.”',
          why: 'It answers the real objection instead of the words.',
        },
      ],
      practice: [
        {
          q: 'You are writing a board paper of one A4. What belongs in it? Select all that apply.',
          kind: 'all',
          options: ['The full project history in chronological order', 'At the top, the decision you need', 'Two or three options with cost, benefit and risk', 'The details of execution, down to the test plan', 'What happens if they do not decide'],
          answers: ['At the top, the decision you need', 'Two or three options with cost, benefit and risk', 'What happens if they do not decide'],
          why: 'A board paper opens with the decision and gives options, your recommendation and the consequences of not deciding. History and execution details belong in an appendix.',
        },
        {
          q: 'You need to get a decision out of the MT next week. Put the steps in a sensible order.',
          kind: 'order',
          items: ['Walk through the paper one-to-one with the people whose opinion weighs heavily', 'Open the meeting with the decision you need and your recommendation', 'Let a difficult question finish and repeat the core', 'Answer in one sentence and then give the evidence'],
          why: 'First pre-wire, then open with the decision, and with a difficult question first listen and repeat the core before you answer and give evidence.',
        },
      ],
      situation: {
        scene: 'You’re presenting to the MT of a manufacturer. Two minutes in, the CEO interrupts: “I’ve read the paper. Why should we spend €300k on this when margins are under pressure?”',
        ask: 'What do you say?',
        model: '“Fair question. Short answer: it pays back in about 10 months, through the €360k a year in lower scrap the pilot showed. If margins are the worry, the smaller option is to start on line 1 for €120k and decide on the rest in Q3.” Then I stop and let him respond, instead of going back to my slides.',
        rubric: [
          'Answers in one or two sentences before giving detail',
          'Uses numbers and offers a smaller option',
          'Stops talking and lets the board discuss',
        ],
        pushback: {
          lines: [
            '“That’s the slide I already read. I asked why now, with margins under pressure.”',
            '“Every consultant promises payback. What if it doesn’t come?”',
          ],
          model: '“Precisely because margins are under pressure: the losses we measured come straight off the margin. We phase it: first one line, with a go or no-go after three months on measured results. If it doesn’t pay back there, you stop.”',
          rubric: [
            'Acknowledges the pressure on margins',
            'Answers the why-now question directly',
            'Proposes a phased step with a clear stop point',
          ],
        },
      },
      sayIt: 'Explain to a project lead in 60 seconds how to get a decision from an MT in a 20-minute slot.',
      terms: [
        { term: 'Answer first', def: 'Put the decision and recommendation at the top, the evidence after it.' },
        { term: 'Pyramid principle', def: 'Barbara Minto’s structure: conclusion first, then the supporting arguments, then the evidence.' },
        { term: 'Board paper', def: 'The one-page document a board reads before it decides: the ask, options, recommendation.' },
        { term: 'Pre-wiring', def: 'Taking key people through a proposal one-on-one before the meeting.' },
        { term: 'Hidden objection', def: 'The real concern behind a question, often a comparison with something else.' },
      ],
    },
    {
      id: 'pm.portfolio.assurance',
      gist: 'Assurance is an independent check: whoever does the work and reports on it should not be the only one who judges it.',
      title: 'Independent assurance and the PMO',
      pre: [
        {
          q: 'A €6M ERP programme has reported green for nine months. Who is best placed to tell the board whether that green is real?',
          options: ['The programme manager, who knows the details of the programme best', 'The ERP supplier, whose consultants are on site daily', 'Someone independent of the programme, such as a reviewer', 'The finance department, which checks the programme’s invoices'],
          answer: 'Someone independent of the programme, such as a reviewer',
          why: 'Those who run and report on the work have a stake in the outcome; an independent view tests whether the green holds.',
        },
      ],
      parts: [
        {
          id: 'independent',
          title: 'Independent review',
          teach: [
            'Assurance is an independent check that gives decision-makers confidence a programme is on course and reporting honestly. An audit of compliance, which mostly looks back, is one form of it.\n\nThe principle: whoever does the work and reports on it should not be the only one to judge it. That is in MSP and in PRINCE2, a widely used project method.',
            'The Three Lines Model of the IIA (the international professional body of internal auditors) spreads the tasks over three lines. The first line is the management that runs the work and owns the risks, here the programme. The second line consists of expert functions that support and challenge: risk, quality, finance. The third line is internal audit, which gives independent assurance. The board remains ultimately accountable for governance.',
          ],
          why: [
            'Whoever does the work wants it to go well and spots mistakes less quickly. A second pair of eyes with no stake in the outcome finds what the maker does not see or does not want to see.',
            'Separating a task from the check on it works only if the checker does not depend on the doer. Three lines make visible who does what and whom the board can rely on.',
          ],
          simpler: [
            'Think of a pupil marking their own test. They know what they meant and read their mistakes past easily. Another teacher does see them. That is how it is with a programme that gives itself green.',
            'Think of a factory: an operator runs the machine, a quality technician measures samples, and an external auditor checks whether those measurements are right. Each layer looks at the layer below, and the last has no stake in the result.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'gateway',
          title: 'Gateway review and health check',
          teach: [
            'The Gateway review comes from the British government: short reviews by experienced peers from outside the programme at key moments, each with a delivery confidence from green to red. Companies adopt the idea as a health check: a short, independent check before a big decision, like an ERP go-live.',
            'Agree the criteria in advance. For a go-live, for example: at most an agreed share of faulty records, users trained, a rehearsed cutover (the weekend the old system is switched off) and support ready on the floor. With 10,000 records and at most 2% faulty, 200 faulty records are allowed; whatever is above that must be repaired. The reviewers give a verdict and three to five recommendations; the SRO decides.',
          ],
          why: [
            'A reviewer from outside has no reason to be nice or protect the plan, and has seen what went wrong in other programmes. At the right moment that is cheaper than learning it yourself.',
            'If you pick the yardstick after the measurement, the result fits what you wanted to hear. Criteria in advance turn “feels fine” into a number the SRO can decide on.',
          ],
          simpler: [
            'Think of an inspection before you drive far: a mechanic who does not know your car checks whether it can make it. They have no stake in your trip going well and have seen many other cars. That is how a health check works.',
            'Think of an exam whose requirements are known in advance. You know what counts as a pass and nobody can adjust the grade afterwards. The criteria for a go-live work the same way.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pmo',
          title: 'The PMO and the right dose',
          teach: [
            'The PMO (project management office) is the project or programme office. According to PMI, the big professional body for project managers, there are three kinds: supportive (templates, reporting), controlling (requires methods to be followed) and directive (leads projects itself). In the Three Lines Model a PMO usually sits in the second line: it supports and challenges, but is not independent.\n\nA good PMO checks the data behind the colours: dates that have moved, milestones that were re-planned, forecasts against reality.',
            'Too much assurance breeds paperwork and defensive reporting; too little lets watermelons survive (green outside, red inside). A common rule is assurance in proportion to size and risk, planned in advance, so reviews do not all fall in the same month.\n\nA sharp question for any board: “When did someone from outside the programme last check this green?”',
          ],
          why: [
            'A PMO works for the programme manager and gets its figures from the projects. It can challenge, but does not report separately from the programme, so it is not an independent check.',
            'Every check costs the team time. The art is to look enough where the risk is big, and not to let the team work for the reporting.',
          ],
          simpler: [
            'Think of a company’s bookkeeper. They help the director keep the figures in order and look critically along. But they work for the company, and so are not the same as the external accountant who judges independently.',
            'Think of security in a building. At the vault there is a guard and a key, at the coffee machine not. Check everything equally hard and the work suffers. Check nothing and the vault stands open.',
          ],
          example: {
            kind: 'faded',
            text: 'An ERP programme at a metal plant goes live in eight weeks and reports green. The PMO tracks milestones only. In the second data-migration test, 18% of the item master records (the central list of parts and materials) failed the quality check.\n\nThe programme manager says it will be fixed by the cutover, the weekend the old system is switched off. Users have had half the planned training. The SRO asks Merijn, who is not part of the programme, what he thinks.',
            ask: 'What would you propose to the SRO?',
            reveal: 'Propose an independent go-live readiness check in the next two weeks: three days, by someone outside the programme, for example the IT manager of a sister plant with an external reviewer. Agree the criteria first: at most a set share of failing records, users trained, a rehearsed cutover, and support ready on the floor.\n\nThe reviewers rate readiness and give three to five recommendations. The SRO then decides go, go with conditions, or move the date. Ask the PMO to report the data-quality figure weekly from now on, not just milestones.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What you hear before go-live: “It’s green. The data will be fine by cutover.”',
      recall: [
        {
          q: 'In the Three Lines Model, where does a PMO that checks and challenges project reports usually sit?',
          options: ['First line, because it runs the projects itself', 'Third line, because it reports to the board directly', 'Outside the model, because it is a temporary unit', 'Second line, supporting and challenging management'],
          answer: 'Second line, supporting and challenging management',
          why: 'Support and challenge is the second line; independent assurance is internal audit’s role.',
        },
        {
          q: 'What is the main purpose of a gateway review or health check?',
          options: ['To replace the steering group for one important meeting', 'To give decision makers an independent view before a key decision', 'To audit the supplier’s invoices and hours against the signed contract', 'To prepare the programme’s monthly progress report'],
          answer: 'To give decision makers an independent view before a key decision',
          why: 'It tests readiness and confidence from outside, at the moment it matters.',
        },
        {
          q: 'Why is a programme manager’s own green status not enough assurance?',
          options: ['Whoever does the work and reports on it has a stake in the outcome', 'Programme managers are not allowed to report on status themselves', 'Programme managers do not know the details well enough to judge the programme', 'The board wants the status in a fixed format from the finance team'],
          answer: 'Whoever does the work and reports on it has a stake in the outcome',
          why: 'Independence is the point: the reporter should not be the only judge.',
        },
        {
          q: 'A data-migration test finds 2,700 of 15,000 item records failing the quality check. The go-live criterion is at most 2% failing. How many records, at minimum, must be fixed to meet it?',
          number: 2400,
          tolerance: 1,
          unit: 'records',
          why: '2% of 15,000 = 300 failing records allowed; 2,700 − 300 = 2,400.',
          hint: 'Work out how many failing records the 2% allows, then compare with how many fail now.',
        },
      ],
      practice: [
        {
          q: 'An ERP programme has reported green for months. Who can give the board real assurance that this is right? Select all that apply.',
          kind: 'all',
          options: ['The programme manager themselves', 'A reviewer from outside the programme', 'The programme office that collects the status slides', 'Internal audit', 'The sponsor who wants the programme'],
          answers: ['A reviewer from outside the programme', 'Internal audit'],
          why: 'Assurance must come from someone with no stake in the result: a reviewer from outside or internal audit. The programme manager, the programme office and the sponsor are in or close to the programme itself.',
        },
        {
          q: 'A director asks you about the Three Lines Model. Match each line to its role.',
          kind: 'match',
          pairs: [['First line', 'Runs the work and owns the risks'], ['Second line', 'Supports and challenges, like risk, quality and finance'], ['Third line', 'Internal audit, which gives independent assurance']],
          why: 'The first line does the work, the second line supports and challenges, and only the third line, internal audit, is independent of management.',
        },
      ],
      situation: {
        scene: 'Vantage runs the PMO for an ERP programme at a food producer. The CFO asks you to also do the independent health check before go-live: “You know the programme best.”',
        ask: 'What do you say?',
        model: '“Thank you for the trust, but I can’t independently check work my own team reports on: you’d get my view of my own reporting. I’d suggest someone outside, for example the IT manager of your other site with an external reviewer, for three days. We’ll give them full access and every document they need.”',
        rubric: [
          'Declines to assure its own work, politely',
          'Explains why independence matters',
          'Proposes a concrete independent alternative and offers support',
        ],
        pushback: {
          lines: [
            '“An outsider needs weeks to understand this programme. We don’t have weeks.”',
            '“I trust you. Isn’t this independence thing just theory?”',
          ],
          model: '“A good reviewer doesn’t need to understand everything, only whether we’re ready: three days with clear criteria. And trust is exactly why I want it independent: if I say ‘ready’ and I’m wrong, you have nobody else’s view. We prepare the documents this week so they can start Monday.”',
          rubric: [
            'Acknowledges the time pressure and the trust',
            'Holds to independence of the check',
            'Proposes a short review and immediate preparation',
          ],
        },
      },
      sayIt: 'Explain to an SRO in 60 seconds the difference between a PMO and independent assurance.',
      terms: [
        { term: 'Assurance', def: 'An independent check that gives decision makers confidence a programme is on track and reports honestly.' },
        { term: 'Three Lines Model', def: 'The IIA’s model of governance roles: management, support and challenge functions, and independent internal audit.' },
        { term: 'Gateway review', def: 'A short independent review at a key decision point, with a delivery confidence rating; from UK government practice.' },
        { term: 'Health check', def: 'A company’s own short independent review of a programme’s readiness or health before a key decision.' },
        { term: 'PMO', def: 'Project or programme management office: supports, controls or directs projects, depending on its type.' },
      ],
    },

    // Topic 4 · Benefits
    {
      id: 'pm.portfolio.benefits',
      gist: 'A project delivers output; the line owns outcomes and benefits, so name the benefit owner and fix the baseline before you start.',
      title: 'From output to benefit',
      pre: [
        {
          q: 'When are most project benefits lost?',
          options: ['During the design, when the scope is adjusted', 'In the year after the project closes', 'During the pilot, when the first setbacks appear', 'When the business case (costs and benefits on paper) is written'],
          answer: 'In the year after the project closes',
          why: 'The team leaves, attention moves, and the old way creeps back while nobody watches the number.',
        },
      ],
      parts: [
        {
          id: 'levels',
          title: 'Output, outcome, benefit',
          teach: [
            'A project delivers three things you must keep apart. Output: what the project delivers, such as the readiness check going live. Outcome: the change in performance, such as cancellations dropping from 14% to 8%. Benefit: the measurable gain for the organisation, such as 800 fewer wasted crew-days a year, worth €400k at €500 per crew-day.',
            'Projects deliver outputs; the line, the managers who run daily operations, owns outcomes and benefits.',
          ],
          why: [
            'A system that is live earns no money yet. Only when people work differently because of it does performance change, and only then is there a gain you can count.',
            'The project lead stops when the work is done. Whoever runs the daily work afterwards can make the outcome and benefit happen, or let it fade.',
          ],
          simpler: [
            'Think of buying a new bike to get healthier. The bike itself is the output, that you really ride it to work and build fitness is the outcome, and fewer sick days is what your employer counts as a gain.',
            'Think of a chef who designs a new recipe. Their work is done when the recipe is on paper. Whether the restaurant earns more depends on the cooks who really make it in the evenings.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'owner',
          title: 'Benefit owner and baseline',
          teach: [
            'Name the benefit owner before the project starts: a manager whose budget or KPI (key performance indicator) carries it, not the project lead, who leaves.',
            'Agree the baseline, the starting value and how you measure it, before you begin. How do you count a cancellation? Over which period? Do storm weeks count? Write it down and have the controller, the finance colleague in charge of the figures, sign it off. Without a baseline every result becomes a debate about definitions.',
          ],
          why: [
            'A benefit needs someone who is still there afterwards and has a stake in it. The project lead is gone by then, and what nobody owns does not happen.',
            'Whoever sets the starting value only afterwards will pick one that flatters the result. Fixed beforehand, nobody can argue about the outcome later.',
          ],
          simpler: [
            'Think of moving house. Before you begin, you write down how many boxes there are, and who keeps the key to the new house afterwards. Otherwise nobody knows later what has changed or who has to arrange it.',
            'Think of a scale in a diet. You note your starting weight and how you weigh, before you begin. Without that fixed start you cannot prove after months that anything has changed.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'follow',
          title: 'Following up and attribution',
          teach: [
            'Plan the follow-up of the benefits for 6 to 12 months after go-live, the day the change goes into use. The owner looks at the figure monthly, there is a check-in after 3 and after 6 months, and there is a trigger: if the figure drops below an agreed level two months in a row, the owner steps in. Put this in the closure plan, with names and dates.',
            'Be honest about attribution: how much of a change you may credit to your project. If cancellations fell while a new contractor also started, you cannot claim all of it. Say “we estimate 60 to 70% comes from the readiness check”, and show why; the strongest proof is a region without the check in the same months.',
          ],
          why: [
            'After go-live everyone goes back to daily work, and the old way creeps back. Only a standing owner with a figure and a trigger stops the benefit from quietly disappearing.',
            'Boards have often seen benefits fall short. A modest figure with proof is believed, while a big figure you cannot defend costs you your credit on everything else too.',
          ],
          simpler: [
            'Think of a new exercise routine. If after the first week nobody checks in and you have no fixed moment to weigh in, you slide back into old habits. A date with a buddy holds the change in place.',
            'Think of a child who starts doing better at school while a new teacher also arrives. Whoever says only their tutoring made the difference is overstating. More honest is to say which part probably came from the tutoring.',
          ],
          example: {
            kind: 'worked',
            text: 'A changeover project at a manufacturer closed in March. Average changeover went from 90 to 45 minutes; the business case promised €300k a year. In September the CFO (chief financial officer) asks where the €300k is. You find two things: changeovers have crept back to 70 minutes, and the freed capacity was never used, because sales did not add volume and the weekend shift kept running.\n\nWhat you do: separate the two problems. The outcome slipped: that is for the operations manager, who restores the standard with a short audit and a monthly review. And even at 45 minutes there was no benefit, because freed capacity is only money when someone turns it into money. You put the choice to the MT: cut the weekend shift, or sell more volume, each with a number. Then you name one benefit owner, agree the measure with the controller, and book the €300k only once that decision is made. You tell the CFO this directly, without defending the old business case.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “The project is closed. So who is watching the number now?”',
      recall: [
        {
          q: 'Who should own the benefit of a project?',
          options: ['The project lead who delivered the change', 'The consultant who designed the solution', 'The line manager whose KPI or budget carries it', 'The finance department that books the result monthly'],
          answer: 'The line manager whose KPI or budget carries it',
          why: 'The benefit happens in the line after the project ends, so the line must own it.',
        },
        {
          q: 'A project saves 1,200 crew-days a year at €750 per crew-day. What is the yearly benefit, in thousands of euros?',
          number: 900,
          tolerance: 1,
          unit: 'k€',
          why: '1,200 × €750 = €900,000.',
          hint: 'Multiply the crew-days saved by the value of one crew-day, then convert to thousands.',
        },
        {
          q: '“The new planning tool is live.” What is this?',
          options: ['An outcome', 'A benefit', 'A baseline', 'An output'],
          answer: 'An output',
          why: 'It is something the project delivered; it says nothing yet about performance or money.',
        },
        {
          q: 'Cancellations fell while another change also happened. How do you report it?',
          options: ['An estimated share with the reasoning, such as 60–70%', 'Claim the whole drop, since the project caused most of it', 'Claim nothing, to be on the safe side', 'Let finance decide what to say about the result'],
          answer: 'An estimated share with the reasoning, such as 60–70%',
          why: 'A defended range is credible; a full claim gets picked apart.',
        },
      ],
      practice: [
        {
          q: 'A project for a new planning tool starts next month. What belongs to be fixed before the start? Select all that apply.',
          kind: 'all',
          options: ['A bonus for the project lead if the project finishes on time', 'A benefit owner whose budget or KPI carries the benefit', 'The final figure of the benefits, which becomes known after go-live', 'The baseline, with how you measure the starting value', 'A check-in after 3 and after 6 months'],
          answers: ['A benefit owner whose budget or KPI carries the benefit', 'The baseline, with how you measure the starting value', 'A check-in after 3 and after 6 months'],
          why: 'Benefit owner, baseline and follow-up moments are fixed in advance. The project lead’s bonus says nothing about benefits, and the final figure can only be measured after go-live.',
        },
        {
          q: 'A manager sums up what a readiness check delivers. Match each example to the right term.',
          kind: 'match',
          pairs: [['The readiness check goes live', 'Output'], ['Cancellations drop from 14% to 8%', 'Outcome'], ['800 fewer wasted crew-days a year, worth €400k', 'Benefit'], ['The number of cancellations per month before the start', 'Baseline']],
          why: 'Going live is what the project delivers, the drop in cancellations is the change in performance, the crew-days in money are the benefit, and the figure beforehand is the baseline.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, two weeks before handing over a project that cut cancellations from 14% to 9%. The project lead says: “Great, we’re done.” Nobody has been named to watch the number after you leave.',
        ask: 'What do you put in place before you go?',
        model: 'I’d ask the regional manager to own the cancellation rate, agree with the controller how it’s measured, and put a monthly review in her MT agenda. We set a trigger, for example above 11% two months in a row means action, and I’d offer a free check-in at 3 and 6 months. Then the result survives my leaving.',
        rubric: [
          'Names a line owner for the benefit, not the project lead',
          'Agrees the measure and a monthly review',
          'Sets a trigger and a follow-up moment after close',
        ],
        pushback: {
          lines: [
            '“We hit 9%. The project is closed. Watching a number is line work, not a project.”',
            '“Nobody has time for another monthly report. If it goes up, we’ll notice.”',
          ],
          model: '“Agreed, the project is done, and it is line work now. That’s why I want a name on it: someone who looks at the cancellation figure once a month for five minutes. If it rises above 11%, they raise the alarm. Who in your team would fit?”',
          rubric: [
            'Acknowledges that the project itself is finished',
            'Holds to someone owning the benefit after handover',
            'Proposes a light, concrete check with a named owner',
          ],
        },
      },
      sayIt: 'Explain to a project lead in 60 seconds the difference between output, outcome and benefit, with one example.',
      terms: [
        { term: 'Output', def: 'What a project delivers, such as a tool going live; it says nothing yet about performance.' },
        { term: 'Outcome', def: 'The change in performance that the outputs are meant to cause.' },
        { term: 'Benefit', def: 'The measurable gain for the organisation, usually in money, that the outcome brings.' },
        { term: 'Benefit owner', def: 'The line manager accountable for realising the benefit after the project.' },
        { term: 'Baseline', def: 'The agreed starting value and the exact way it is measured.' },
        { term: 'Attribution', def: 'How much of a measured change you can credit to your project, and why.' },
      ],
    },
    {
      id: 'pm.portfolio.benefitsmap',
      gist: 'Build the benefits map backwards, from goal to benefits, business changes and enablers; an enabler with no line to a benefit may be cut.',
      title: 'The benefits map',
      pre: [
        {
          q: 'An ERP system with a planning module goes live. Why does that alone not cut stock?',
          options: ['Because ERP systems affect stock after two years at the earliest', 'Because finance books the gain after a full year', 'Because stock depends on suppliers, not on the plant', 'Because planners must also change how they plan and order'],
          answer: 'Because planners must also change how they plan and order',
          why: 'A system is an enabler; the benefit only appears when people work differently with it.',
        },
      ],
      parts: [
        {
          id: 'read',
          title: 'What a benefits map is',
          teach: [
            'A benefits map shows how what a programme delivers leads to its goals. John Ward and Elizabeth Daniel of Cranfield call it a benefits dependency network.\n\nRead it from right to left: goals (why), benefits (measurable gain), business changes (new ways of working) and enablers (what the projects deliver, such as a system module or a training).',
          ],
          why: [
            'A system on its own changes nothing. Only when people work differently does a benefit arise, so between what you build and what you want to achieve there is always a change in behaviour.',
          ],
          simpler: [
            'Think of a route map from your goal back to your start. The goal is the destination, the benefits are the landmarks that show you are nearly there, the changes are the driving you must actually do, and the enablers are the car and the fuel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'backwards',
          title: 'Building it backwards',
          teach: [
            'Build it backwards. Start at the goal and ask: by which benefit will we see that we are there? What must people do differently for that benefit? What do they need to be able to do that?\n\nAn enabler with no line to a benefit is a candidate for scrapping, or a link is missing. A benefit with no business change behind it is a wish.',
          ],
          why: [
            'If you start at the enablers, you build what you had already planned and look for a use afterwards. Reasoning back from the goal shows what is really needed and what is superfluous.',
          ],
          simpler: [
            'Think of planning a birthday party. You start with how the party should be, and then ask what you must arrange for that. A tent that serves nothing you planned can be scrapped, and a wish for a lively party with nothing arranged behind it stays a wish.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'negative',
          title: 'Negative benefits and the profile',
          teach: [
            'Put every dis-benefit on the map too: a downside someone feels, such as planners who lose their own spreadsheets or operators who have to scan more. Give each an owner, otherwise it turns into resistance.',
            'For each benefit MSP recommends a benefits profile: one A4 with the description, owner, measure, baseline, target, when it is expected and what it depends on.',
          ],
          why: [
            'People who give something up without anyone noticing start to resist. A downside with an owner becomes a point you can talk about and soften.',
            'A profile forces you to write down everything you will later need to measure the benefit. What cannot be filled in now has not been thought through yet.',
          ],
          simpler: [
            'Think of a new street rule for waste bins. Many people like the cleaner street, but whoever now has to walk further feels a downside. Write it down, name who takes it on, and you avoid complaints later.',
            'Think of a passport for each benefit. One page says what it is, whose it is, how you measure it and where it comes from. That way nobody can say later that they did not know.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'phases',
          title: 'Interim and end benefits',
          teach: [
            'Tell interim benefits, which show early (more orders planned on time), from end benefits, which come later (lower stock, better delivery reliability). Follow the interim benefits to learn early whether the chain works.\n\nA drop in stock from €3.0 to €2.5 million is €0.5 million of cash, one-off. If the controller puts the cost of holding stock at 10% a year, the factory also saves 10% × €0.5 million = €50k a year.',
            'Where experts disagree: maps can grow into wall-sized posters that nobody reads. Many practitioners keep them to one A4, with three to five end benefits.\n\nA sharp question for each benefit: “Which business change does this depend on, and who has to make it?”',
          ],
          why: [
            'End benefits show only after months, but interim benefits show within weeks whether the chain works. That lets you adjust before it is too late.',
            'A one-off drop in stock is money you get once, the costs you no longer pay come back year after year. Whoever mixes them up promises too much.',
          ],
          simpler: [
            'Think of planting a seed. The first shoot is an interim benefit: a sign that it works. The harvest comes later and is the end benefit. Whoever watches the shoot knows sooner whether the vegetable garden will make it.',
            'Think of selling your old car. You get the sale price once, but the insurance and tax you no longer pay stay saved year after year. Those are two different kinds of gain.',
          ],
          example: {
            kind: 'worked',
            text: 'An ERP programme at a metal parts plant has the objective “free up more than €1M of cash”. Merijn builds the map with the supply chain manager, from right to left.\n\nEnd benefits: stock from €6.0M to €4.8M, and on-time delivery from 82% to 92%. Business changes: planners plan weekly on the system’s material proposals, the warehouse counts a part of the stock every day (cycle counting) instead of once a year, and buyers order on system proposals. Enablers: the planning module, a cleaned item master, training and a new planning procedure. Dis-benefits: buyers lose some freedom, and operators scan every pallet.\n\nThe working: the stock drop is €1.2M of cash, once. The controller puts the yearly cost of holding stock at 15% of its value, so the plant also saves 0.15 × €1.2M = €180k a year. The supply chain manager owns both end benefits.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What you hear in IT-led programmes: “The benefit is real-time data.”',
      recall: [
        {
          q: 'In a benefits map, what is a business change?',
          options: ['A deliverable from a project, such as a new system module', 'A new way of working people must adopt for the benefit to appear', 'A measurable gain for the organisation, such as lower stock', 'A formal change request that alters the scope of one of the projects'],
          answer: 'A new way of working people must adopt for the benefit to appear',
          why: 'Business changes sit between enablers and benefits: people working differently.',
        },
        {
          q: 'Stock falls from €6.0M to €4.8M. The controller puts the yearly cost of holding stock at 15% of its value. What is the yearly saving in holding costs, in thousands of euros?',
          number: 180,
          tolerance: 1,
          unit: 'k€',
          why: '€6.0M − €4.8M = €1.2M; 15% of €1.2M = €180k a year.',
          hint: 'Work out the drop in stock first, then take the holding-cost percentage of it.',
        },
        {
          q: 'You find an enabler on the map with no line to any benefit. What does that suggest?',
          options: ['It is the most important enabler, because the other enablers rely on it', 'It needs a bigger budget so that it can reach a benefit later', 'It may be a candidate to cut, or a link is missing', 'It should be moved to the objectives column of the map'],
          answer: 'It may be a candidate to cut, or a link is missing',
          why: 'Every enabler should feed a benefit through a business change; if not, ask why it is there.',
        },
        {
          q: 'What is a dis-benefit?',
          options: ['A negative effect of the change that someone feels', 'A benefit that turned out smaller than planned', 'A cost line of the project in the business case', 'A benefit claimed by two projects at the same time'],
          answer: 'A negative effect of the change that someone feels',
          why: 'Dis-benefits are real consequences for people; owning them early reduces resistance.',
        },
      ],
      practice: [
        {
          q: 'You are making the benefits map for a programme. What belongs on it? Select all that apply.',
          kind: 'all',
          options: ['The detailed planning of the projects', 'The business changes between enablers and benefits', 'The budget of the projects per quarter', 'The dis-benefits, with an owner'],
          answers: ['The business changes between enablers and benefits', 'The dis-benefits, with an owner'],
          why: 'A benefits map shows how enablers lead through business changes to benefits and goals, and includes the dis-benefits. Day planning and quarterly budget belong in the projects’ plan.',
        },
        {
          q: 'Put the steps for building a benefits map in the right order.',
          kind: 'order',
          items: ['The goal', 'The benefits that show you are there', 'The business changes needed for them', 'The enablers that make that possible'],
          why: 'You build it backwards: first the goal, then which benefit shows it, which change that benefit needs, and only then which enablers are needed for it.',
        },
      ],
      situation: {
        scene: 'You’re at a food producer starting an MES programme. The IT lead presents the benefits slide: “real-time data, one version of the truth, paperless shop floor.” The plant director nods; nobody mentions money or who has to work differently.',
        ask: 'What do you propose?',
        model: '“Those are good enablers. Can we spend two hours building a benefits map together? We start from the plant’s objective, say lower scrap and higher OEE, and work back: which business changes, by whom, and what the MES delivers for each. Then every benefit gets an owner from the plant, not from IT.”',
        rubric: [
          'Recognises the slide lists enablers, not benefits',
          'Proposes building the map backwards from objectives',
          'Asks for owners from the business',
        ],
        pushback: {
          lines: [
            '“Everyone knows real-time data is valuable. Why do we need to put a number on it?”',
            '“The business case was approved last year. This feels like reopening it.”',
          ],
          model: '“Real-time data is valuable once someone acts on it differently; the map shows who and how. It doesn’t reopen the approval, it shows how we’ll actually get the money that was approved. Two hours with the plant director and the planners, and you have a board story that holds. Shall I plan it?”',
          rubric: [
            'Acknowledges the value of data and the earlier approval',
            'Holds to linking enablers to business changes and benefits',
            'Proposes a short concrete session',
          ],
        },
      },
      sayIt: 'Explain to an IT lead in 60 seconds why “real-time data” is an enabler and not a benefit.',
      terms: [
        { term: 'Benefits map', def: 'A one-page picture linking enablers, business changes, benefits and objectives; also called a benefits dependency network.' },
        { term: 'Enabler', def: 'Something a project delivers that makes a business change possible, such as a system module or training.' },
        { term: 'Business change', def: 'A new way of working that people must adopt for a benefit to appear.' },
        { term: 'Dis-benefit', def: 'A negative effect of the change that someone experiences, such as extra data entry.' },
        { term: 'Benefits profile', def: 'One page per benefit with owner, measure, baseline, target, timing and dependencies.' },
      ],
    },
    {
      id: 'pm.portfolio.tracking',
      gist: 'Keep one benefits register for the whole portfolio, give each benefit one home against double counting, and check the total against the P&L.',
      title: 'Tracking benefits across the portfolio',
      pre: [
        {
          q: 'Three projects at one plant each claim the same €200k saving in overtime. What is the most likely problem?',
          options: ['Double counting: the same saving is claimed more than once', 'The saving is too small to be worth tracking', 'The projects should have been merged into one project', 'Overtime cannot be measured reliably enough in a plant like this'],
          answer: 'Double counting: the same saving is claimed more than once',
          why: 'Several projects working on the same cost line tend to claim the same euro.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'The benefits register',
          teach: [
            'A benefits register is one list for the whole portfolio: each benefit with the project or projects, owner, measure, baseline, target, the expected course over time and the actual result. The controller signs off the definitions. It shows the board in one place what was promised, what is coming in and what is behind.',
            'Double counting arises when several projects claim the same euro: the changeover, OEE and maintenance projects all claim the same freed-up press hours. The rule: each benefit has one home, and a shared benefit is split with a key agreed before the start.',
          ],
          why: [
            'Without a register every project tells its own success story and the sum does not add up. One list with signed-off definitions makes the figures of projects comparable.',
            'Splitting a shared benefit after the result is known turns into a fight over who deserves the gain. A key agreed in advance makes it a matter of arithmetic instead of negotiation.',
          ],
          simpler: [
            'Think of a shared shopping list for the whole family. If everything is on one list, you see what is already there and what is missing. If everyone writes their own, you buy milk three times.',
            'Think of two neighbours who both say they trimmed the hedge, while there is one hedge. Agree beforehand whose hedge it is, otherwise the same work counts twice and both ask for the payment.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'rampup',
          title: 'Ramp-up and indicators',
          teach: [
            'Benefits build up instead of being full on day one, for example 25% in the first quarter, 50% in the second, full from the third. Track reality against that ramp-up, not against the full amount.\n\nA benefit of €120k a year is €30k a quarter: so in year one 7.5 + 15 + 30 + 30 = €82.5k.',
            'A leading indicator moves first and tells you early whether the chain works, such as the share of orders planned in the system. A lagging indicator shows the end result later, such as stock or delivery reliability.',
          ],
          why: [
            'A change must first bed in before it gives full gain. Whoever expects the full amount at once calls a healthy project late.',
            'You see the end result only months after the change. A leading figure shows within the first weeks whether people really use the new system.',
          ],
          simpler: [
            'Think of a new baker who sells little bread in the first months. Sales climb as people get to know the shop. If you expected the full turnover at once, the business would always seem to be failing.',
            'Think of a weather forecast with a barometer. If the air pressure falls, you know early it will rain. That is a leading sign. The wet street later is the lagging result you already expected.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'pnl',
          title: 'The P&L check',
          teach: [
            'Check the sum against the profit and loss account (P&L): if all claims add up to €2 million but the cost lines moved €0.8 million, then part was counted twice or never became money.\n\nLook at the benefits at each gate and portfolio review: does the business case still hold? Benefits wear off when volume shifts the baseline or people fall back.',
            'Treat a shortfall in benefits as a budget overrun, with a tolerance and escalation, instead of as a footnote. Where experts disagree: some boards count only savings visible in the P&L (hard savings); others also track freed-up capacity. A sharp question: “Where in the P&L do we see this, and in which month?”',
          ],
          why: [
            'The P&L is where money has really moved. What cannot be found there is a promise or a calculation, not a return.',
            'If a shortfall in benefits stays a footnote, nobody steps in. Treating it as an overrun brings it to someone with the mandate to decide.',
          ],
          simpler: [
            'Think of a piggy bank where you say you saved a hundred euros. Only when the money is really in your bank account does it count. If your bank shows less than your list, your list is wrong.',
            'Think of a leaking bucket. If the level drops below the mark, you do not wait until it is empty. You call someone in charge, just like with a budget that threatens to be overrun.',
          ],
          example: {
            kind: 'faded',
            text: 'The benefits register of a plastics processor for last year: the changeover project claims €180k (freed press hours), the OEE project €220k (fewer stops on the same presses) and the maintenance project €100k (fewer breakdowns, partly the same hours). Total: €500k.\n\nThe controller shows the P&L: overtime on the presses fell by €260k. No extra volume was sold, and headcount is unchanged.',
            ask: 'What do you report to the MT, and what do you change for next year?',
            reveal: 'Report €260k as the realised hard saving, and the remaining claims as freed capacity not yet turned into money, with the choice that would turn it into money (sell more, or cut a shift). Don’t pick a winner among the projects in hindsight.\n\nFor next year: one home per benefit, a split key agreed before projects start on the same presses, the controller in the register from day one, and a leading indicator per benefit, such as weekly press hours lost to changeovers and stops.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear in portfolio reviews: “Each project hit its target, but the plant’s costs didn’t move.”',
      recall: [
        {
          q: 'A benefit of €240k a year ramps up: 25% in the first quarter, 50% in the second, and 100% from the third. What is the benefit in the first year, in thousands of euros?',
          number: 165,
          tolerance: 1,
          unit: 'k€',
          why: 'Full is €60k a quarter: 15 + 30 + 60 + 60 = €165k.',
          hint: 'Work out the full benefit per quarter, apply each quarter’s percentage and add the four up.',
        },
        {
          q: 'After go-live of an ERP planning module you want to see early whether the benefits are coming. Which indicator is a leading one?',
          options: ['The total stock value at the end of the financial year', 'On-time delivery to customers over the full year', 'The fall in total stock holding cost over the year', 'The share of orders planned in the system each week'],
          answer: 'The share of orders planned in the system each week',
          why: 'It moves early and shows whether the business change happens; the others are end results.',
        },
        {
          q: 'All projects together claim €2M in savings; the cost lines in the P&L moved €0.8M. What do you check first?',
          options: ['Whether the P&L is wrong, since the projects measured carefully', 'Whether savings were double counted or never turned into money', 'Whether the projects simply need more time to deliver the rest', 'Whether the controller used the right exchange rates this year'],
          answer: 'Whether savings were double counted or never turned into money',
          why: 'The gap between claims and the P&L usually comes from overlap and from freed capacity that was not used.',
        },
        {
          q: 'How do you prevent double counting when two projects work on the same presses?',
          options: ['Let the larger of the two projects claim the whole saving', 'Report both claims and let the board decide afterwards', 'Agree before the start who owns the benefit, or a split key', 'Count the project that happened to finish first'],
          answer: 'Agree before the start who owns the benefit, or a split key',
          why: 'Deciding the home of a benefit in advance avoids arguments and inflated totals afterwards.',
        },
      ],
      practice: [
        {
          q: 'You set up a benefits register for a factory portfolio. What fits? Select all that apply.',
          kind: 'all',
          options: ['Adding the claims of the projects together without a check', 'One home per benefit in the register', 'Testing the sum of the claims against the P&L', 'Tracking against the ramp-up instead of the full amount', 'Having the controller sign off the definitions'],
          answers: ['One home per benefit in the register', 'Testing the sum of the claims against the P&L', 'Tracking against the ramp-up instead of the full amount', 'Having the controller sign off the definitions'],
          why: 'A reliable register gives each benefit one home, has the controller sign the definitions, tracks the ramp-up and tests the sum against the P&L. Adding up unchecked leads to double counting.',
        },
        {
          q: 'Match each term from following up benefits to what it means.',
          kind: 'match',
          pairs: [['Several projects claim the same euro', 'Double counting'], ['Benefits build up: a quarter of the full amount in the first quarter', 'Ramp-up'], ['The share of orders planned in the system', 'Leading indicator'], ['Delivery reliability over the whole year', 'Lagging indicator']],
          why: 'Claiming the same euro twice is double counting, growing benefits are tracked against the ramp-up, what moves first is leading, and what shows the end result is lagging.',
        },
      ],
      situation: {
        scene: 'You run the monthly portfolio review at a packaging company. Three project leads report their full yearly benefit as realised from the first month after go-live. The CFO looks pleased.',
        ask: 'What do you say?',
        model: '“Good news that all three are live. Before we book the full amounts: what does each ramp-up look like, and which leading indicator shows it’s happening? I’d like the register to show expected and actual per month, agreed with the controller. Then the CFO sees a figure that will still stand at year end.”',
        rubric: [
          'Acknowledges the go-lives',
          'Asks for ramp-up profiles and leading indicators',
          'Involves the controller so the numbers hold',
        ],
        pushback: {
          lines: [
            '“The business case said €400k a year. It’s live, so the €400k is there.”',
            '“If we report less now, the board will think the project failed.”',
          ],
          model: '“Live means the enabler is there; the €400k comes as people work the new way. Reporting a ramp-up now protects you: if we book everything today and the P&L shows half in June, that looks like failure. Let’s show the curve and the first leading indicator next month.”',
          rubric: [
            'Acknowledges the business case and the fear of looking bad',
            'Holds to reporting against a realistic ramp-up',
            'Proposes a concrete figure to show next month',
          ],
        },
      },
      sayIt: 'Explain to a CFO in 60 seconds why the benefits in a portfolio often add up to more than the P&L shows.',
      terms: [
        { term: 'Benefits register', def: 'One list of all benefits in a portfolio, with owner, measure, baseline, target, expected profile and actuals.' },
        { term: 'Double counting', def: 'Claiming the same saving in more than one project.' },
        { term: 'Ramp-up', def: 'The gradual build-up of a benefit after go-live, from part of the target to the full amount.' },
        { term: 'Leading indicator', def: 'A measure that moves early and shows whether a change is taking hold.' },
        { term: 'Lagging indicator', def: 'A measure that shows the end result later, such as stock or costs.' },
      ],
    },
    {
      id: 'pm.portfolio.realism',
      gist: 'Large business cases often promise more than they deliver; correct them with a reference class of similar earlier projects and review after start-up.',
      title: 'Realistic business cases',
      pre: [
        {
          q: 'Flyvbjerg and Gardner looked at about 16,000 projects. Roughly what share came in on budget, on time and with the promised benefits?',
          options: ['About a third', 'About 0.5%', 'About half', 'About 10%'],
          answer: 'About 0.5%',
          why: 'In their database about 8.5% met budget and time, and about 0.5% met budget, time and benefits.',
        },
      ],
      parts: [
        {
          id: 'iron',
          title: 'The iron law',
          teach: [
            'Business cases for big investments often promise more than they deliver. The database of Bent Flyvbjerg (How Big Things Get Done, 2023, with Dan Gardner) counts some 16,000 projects: roughly 8.5% stayed within budget and schedule, and about 0.5% within budget, schedule and benefits. He calls this the iron law: over budget, over time, under benefits, again and again.',
            'There are two explanations. Optimism bias: people sincerely expect things to go better than they do. Strategic misrepresentation: deliberately rosy figures, to win approval when departments compete for the same capex. The remedies differ: better methods against the first, incentives and accountability against the second.',
          ],
          why: [
            'Whoever writes a proposal wants it approved, and the best stories win the money. So the rosiest case keeps winning, while the average outcome disappoints.',
            'With sincere optimism it helps to give people a better method. With deliberate flattering it does not, because then the incentive must change.',
          ],
          simpler: [
            'Think of a builder who always says the renovation will be done in four weeks. Sometimes they believe it themselves, sometimes they say it to win the job. For you, the client, the result is the same: it takes longer.',
            'Think of two kinds of mistakes in sums. A pupil who errs does not know it, and one who bluffs does it on purpose. You teach the first the sums, you teach the second that it does not pay.',
          ],
          ask: ['r0'],
        },
        {
          id: 'outside',
          title: 'The outside view',
          teach: [
            'Reference class forecasting, the outside view of Kahneman as Flyvbjerg applies it, judges a case by how comparable earlier projects really did. If a case promises €200k a year and your last automation projects delivered on average 60% of what they promised, you work with €120k a year.',
            'Use for this your own evaluations or an external set of comparable projects, not the detailed plan of this one project. The Green Book of the British Treasury asks assessors in the same spirit to correct for optimism.',
          ],
          why: [
            'Whoever looks at their own plan sees all the reasons why it will work. Comparable projects show what happens on average, even though nobody thinks their project is the exception.',
            'A percentage from earlier projects is a fact, not an opinion. It changes the discussion from “do I believe you” into “what happened last time”.',
          ],
          simpler: [
            'Think of estimating how long a journey takes. If you look at your own plan, you count on no traffic jams. If you look at how long the previous trips took, you know what really happens.',
            'Think of a cook who has heard that a certain recipe book always promises dishes that take longer than printed. They still expect their own dish to be quick, but they plan extra time beforehand, because what happened to the others is the better guide.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'review',
          title: 'Testing and learning',
          teach: [
            'Test a case at the gate: who wrote it, and who gains from approval? Which assumptions carry the most value? What if the benefit is 30% lower, comes half a year later or the cost comes out higher? Is there a benefit owner who signs?\n\nHold a post-investment review 12 to 18 months after start-up: reality against the case. Feed the result into your reference class, otherwise the same optimism returns next year.',
            'The people side: testing a manager’s case can feel like calling them a liar. Present it as method, not distrust: “We apply the same correction to every case.” Where experts disagree: critics say overruns come mostly from scope changes along the way; Flyvbjerg says optimism sits behind those.',
          ],
          why: [
            'A case that is not tested gets the benefit of the doubt. If you ask the questions beforehand, the board sees which assumption carries the whole value.',
            'Without looking back, nobody knows how far the promises were from reality. Each review fills the reference class and makes the next case easier to test.',
          ],
          simpler: [
            'Think of buying a house. You ask who is promoting the property and what they gain, and you have a survey done. A year later you check whether the house is as promised, so you choose more sharply next time.',
            'Think of a colleague who finds it insulting that you keep checking their work. It feels like distrust. If you say you do the same check for everyone, nobody takes it personally.',
          ],
          example: {
            kind: 'faded',
            text: 'The capex committee of a metal group reviews an automation case from one plant: €1.1M investment, €400k a year in savings, so a payback of 2.75 years against a group hurdle (the longest payback the group accepts) of 3 years.\n\nThe group controller has the post-investment reviews of the last four automation projects: on average they delivered 65% of the promised savings, and the savings started about six months later than planned.',
            ask: 'What would you advise the committee?',
            reveal: 'Correct the case with the reference class: 65% of €400k is €260k a year, so a payback of 1.1 ÷ 0.26 = 4.2 years, plus the usual six months of delay. That misses the hurdle.\n\nDon’t reject it outright. Send it back with questions: which assumptions carry the savings, can it be phased (one cell first), and who signs as benefit owner? Agree that every case from now on gets the same correction, and plan the post-investment review for this one now.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at capex committees: “This one is different. We’ve thought it through really carefully.”',
      recall: [
        {
          q: 'A manager inflates the benefits on purpose to win capex against other departments. What is this called?',
          options: ['Strategic misrepresentation', 'Optimism bias', 'Anchoring on last year’s figures', 'Sunk-cost thinking'],
          answer: 'Strategic misrepresentation',
          why: 'Deliberate inflation to win approval; optimism bias is the honest version.',
        },
        {
          q: 'You are estimating the duration of a new capex project. What does reference class forecasting then ask you to look at?',
          options: ['The detailed plan of this project, task by task', 'The judgement of the most experienced engineer on site', 'How a group of similar past projects actually turned out', 'The reference customers the supplier puts forward'],
          answer: 'How a group of similar past projects actually turned out',
          why: 'It replaces the inside view of this project with the track record of similar ones.',
        },
        {
          q: 'A business case promises €500k a year. Similar past projects delivered on average 70% of what they promised. What yearly benefit should the corrected case use, in thousands of euros?',
          number: 350,
          tolerance: 1,
          unit: 'k€',
          why: '70% of €500k = €350k a year.',
          hint: 'Apply the past delivery percentage to the promised yearly benefit.',
        },
        {
          q: 'Why hold a post-investment review 12–18 months after start-up?',
          options: ['To decide on the bonus of the project manager', 'To assess the supplier for the next tender', 'To restart the project if the benefits come in too low', 'To compare actual with promised and feed future cases'],
          answer: 'To compare actual with promised and feed future cases',
          why: 'It builds the reference class that makes the next business cases more realistic.',
        },
      ],
      practice: [
        {
          q: 'You test a business case for a new line at the gate. What is a good approach? Select all that apply.',
          kind: 'all',
          options: ['Approve the case because the manager believes in it', 'Ask who wrote the case and who gains from approval', 'Skip the reference class because this project is unique', 'Ask what happens if the benefit comes out 30% lower', 'Have a benefit owner sign'],
          answers: ['Ask who wrote the case and who gains from approval', 'Ask what happens if the benefit comes out 30% lower', 'Have a benefit owner sign'],
          why: 'A good test looks at who gains from approval, tests how sensitive the benefit is and requires a benefit owner. The manager’s belief and “this project is unique” are exactly why cases get too rosy.',
        },
        {
          q: 'Put the steps of a correction with the outside view in the right order.',
          kind: 'order',
          items: ['Find comparable earlier projects, the reference class', 'Work out how much of the promise they delivered on average', 'Correct the new case with that percentage', 'Hold a review after start-up and feed the result back'],
          why: 'You start with comparable projects, work out the average they delivered, correct the new case with it, and after the review feed the result back into the reference class.',
        },
      ],
      situation: {
        scene: 'You present a Vantage business case for a lean programme to the board of a food group. A board member says: “Your case is as optimistic as all the others. Why should we believe yours?”',
        ask: 'What do you say?',
        model: '“A fair question, and I’d ask it too. We’ve corrected our own numbers: our last six comparable programmes delivered between 55% and 85% of the first estimate, so we present the 60% case as the base and the full case as the upside. The plant manager signs as benefit owner, and we propose a review after 12 months against these numbers.”',
        rubric: [
          'Welcomes the scepticism',
          'Shows a correction based on past projects',
          'Adds accountability: an owner and a review',
        ],
        pushback: {
          lines: [
            '“Consultants always have a reference class that makes them look good.”',
            '“If you corrected it so much, why is it still worth doing?”',
          ],
          model: '“Then don’t take our list: ask your controller to check three of the references, we’ll give the contacts. And even the corrected case pays back within the group’s hurdle; the full case is upside, not the plan. If the 12-month review falls short of the base case, you stop the next phase.”',
          rubric: [
            'Acknowledges the distrust of consultants’ numbers',
            'Holds to the corrected base case',
            'Offers independent checking and a stop point',
          ],
        },
      },
      sayIt: 'Explain to a capex committee in 60 seconds how reference class forecasting makes business cases more honest.',
      terms: [
        { term: 'Iron law', def: 'Flyvbjerg’s summary of large projects: over budget, over time, under benefits, over and over again.' },
        { term: 'Optimism bias', def: 'The honest tendency to expect better results, faster and cheaper, than actually happen.' },
        { term: 'Strategic misrepresentation', def: 'Deliberately making a business case look better to win approval.' },
        { term: 'Reference class forecasting', def: 'Judging a forecast by how a group of similar past projects actually turned out.' },
        { term: 'Post-investment review', def: 'A review 12–18 months after start-up that compares actual results with the business case.' },
      ],
    },
  ],
};
