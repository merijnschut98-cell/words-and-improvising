// pm.scaled (English): Scaling: SAFe and beyond: SAFe basics, portfolio and Lean budgets, alternatives and criticism, and hybrid stage-gate plus agile in manufacturing.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Eight good Scrum teams get stuck on dependencies; a train with fixed roles and a fixed rhythm lets them deliver as one whole.',
      title: 'Eight teams, one train',
      pre: [
        {
          q: 'Eight Scrum teams at a grid operator build a data platform and a customer portal together. Each team plans its own sprints. What goes wrong first?',
          options: [
            'The teams become too small to do the work well',
            'There are so many meetings that nobody gets round to building',
            'One team waits for another team’s work, and nobody sees it',
            'The customer is shown a half-finished result too often',
          ],
          answer: 'One team waits for another team’s work, and nobody sees it',
          why: 'With many teams on one product, the dependencies between the teams are the biggest risk. Scaling is mostly about making those dependencies visible and plannable.',
        },
      ],
      teach: [
        'Maasveld Netbeheer, a regional grid operator for electricity and gas, is building the Digital Grid programme (Digitaal Net). A data platform brings the measurements of the substations together, and a portal lets customers apply for a connection and follow it.\n\nEight Scrum teams work on it. Each team does well, and still the whole gets stuck. The portal team can only continue when the Interfaces team has delivered a link. That is called a dependency: you cannot go on as long as another team has not finished something.',
        'Scaling means: agreements that let many teams plan and deliver as one whole. A well-known approach is SAFe, the Scaled Agile Framework.\n\nIts heart is the Agile Release Train, the train for short: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time. The work comes to the train. You do not put a new team together for every new idea.',
        'The Digitaal Net train has eight teams of eight people, each with a Product Owner and a Scrum Master. The Product Owner decides the order of the work of his own team.\n\nFor the whole train there is Product Management (Joost and Fatima): they decide which features the train builds. A feature is a piece of functionality that a user notices and that can be finished within one PI, such as the capacity check for an address. What a PI is follows below.',
        'The Release Train Engineer, RTE for short (Sanne), is the coach of the train. She guides the meetings that all teams hold together and removes obstacles; she does not hand out tasks. The System Architect (Pieter) makes sure everything fits together technically, for example the interfaces between the teams.\n\nThe Business Owners are the managers with business responsibility for what the train delivers. At Maasveld they are two directors, Marloes van Dijk (Grid Operations) and Kees Hoekstra (Customer and Market), and Anouk Verbeek, head of information security.',
        'The train works in a fixed rhythm. One round is called a Planning Interval, PI for short, and usually lasts 8 to 12 weeks. At Digitaal Net a PI lasts ten weeks: five iterations of two weeks. An iteration is what a Scrum team calls a sprint.\n\nIn the first four iterations the teams build. At the end of every iteration all teams show one working whole together in a System Demo. The fifth is the IP iteration: in it the train looks back and plans the next PI.',
      ],
      pictures: [
        {
          id: 'pm.scaled.why.train',
          after: 3,
          alt: 'Tree of the Digitaal Net train: eight teams with a Product Owner and Scrum Master, plus the Release Train Engineer, Product Management, System Architect and Business Owners.',
        },
        {
          id: 'pm.scaled.why.pi',
          after: 4,
          alt: 'Timeline of one ten-week PI: four iterations of two weeks and then the IP iteration.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Digitaal Net has 8 teams of 8 people and 4 people with a train role: 8 × 8 + 4 = 68 people. That is within the 50 to 125 of one train.\n\nA PI of ten weeks with iterations of two weeks gives 10 / 2 = 5 iterations: iteration 1 (weeks 1-2), iteration 2 (weeks 3-4), iteration 3 (weeks 5-6), iteration 4 (weeks 7-8) and the IP iteration (weeks 9-10).\n\nIP stands for Innovation and Planning. In that last round the whole train looks back in Inspect and Adapt, and all teams plan the next PI together in PI Planning. Per year: 52 / 10 = 5.2, so about five PIs.',
      },
      said: 'What you hear in the corridor at Maasveld: “Now we are suddenly called a train. Am I not simply still in the grid systems department?”',
      recall: [
        {
          q: 'A PI lasts 10 weeks and consists of iterations of 2 weeks. The last one is the IP iteration. How many iterations are left to build in?',
          number: 4,
          tolerance: 0.5,
          unit: 'iterations',
          why: '10 / 2 = 5 iterations in total. The last one is the IP iteration, so 5 − 1 = 4 to build in.',
        },
        {
          q: 'Sanne guides the meetings of all Digitaal Net teams, removes obstacles and does not hand out tasks. Which role does she have in the train?',
          options: ['Product Management', 'Business Owner', 'System Architect', 'Release Train Engineer'],
          answer: 'Release Train Engineer',
          why: 'The Release Train Engineer is the coach of the train. Product Management chooses the features, the Business Owners are responsible for the business side and the System Architect looks after technical coherence.',
        },
        {
          q: 'What is the IP iteration at the end of a PI meant for in the first place?',
          options: [
            'Absorbing overrun of work that was not finished in the PI',
            'Planning leave and holidays for the teams at the same time',
            'An extra round of testing for the software of the whole train',
            'Looking back, improving and planning the next PI',
          ],
          answer: 'Looking back, improving and planning the next PI',
          why: 'IP stands for Innovation and Planning: looking back in Inspect and Adapt, improving and planning the next PI together. The round also gives a little slack, but whoever plans it in as overrun loses the room to improve and to plan.',
        },
        {
          q: 'How big is a train usually, according to SAFe?',
          options: ['Up to 10 people', '50 to 125 people', '20 to 40 people', '200 to 500 people'],
          answer: '50 to 125 people',
          why: 'SAFe gives 50 to 125 people: big enough for a product with several teams, small enough to still know each other. Ten or fewer is the size of one Scrum team.',
        },
      ],
      situation: {
        scene: 'You are doing a Lean assignment at Maasveld Netbeheer. The IT department of more than sixty people is going to work as a train. Marloes van Dijk, director of Grid Operations, asks you in the corridor: “You understand all that agile stuff. What is that train, and what will I notice of it in operations?”',
        ask: 'Explain it in two minutes, in her language.',
        model: '“The train is the fixed group of eight software teams that builds Digitaal Net together: the data platform for the substation data and the application portal. They plan together every ten weeks, and every two weeks they show one working whole together. For you that means a fixed moment to bring in your priorities, and something you can see and try every two weeks. Like takt time on a line: a fixed rhythm everyone can count on.”',
        rubric: [
          'Explains the train as a fixed group of teams on one product',
          'Names the ten-week and two-week rhythm in plain words',
          'Compares it with something from operations and says what it gives her',
        ],
        pushback: {
          lines: [
            '“Planning ten weeks ahead? Our grid priorities change every month.”',
            '“So if a fault problem comes up in the middle of such a period, I have to wait ten weeks?”',
          ],
          model: '“Good question. The ten weeks are the big plan, and it has room for unexpected work. You can adjust every two weeks. Something urgent simply goes in between, but then you also see what gives way for it. That is fairer than now, where everything is urgent at once.”',
          rubric: [
            'Acknowledges her concern about changing priorities',
            'Explains that the plan has room and that adjusting every two weeks is possible',
            'Makes the trade-off visible: something in means something out',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a director what the Digitaal Net train is, who is in it and how often the teams plan together.',
      terms: [
        {
          term: 'Dependency',
          def: 'A team can only continue when another team has delivered something. With many teams on one product the biggest planning risk.',
        },
        {
          term: 'Agile Release Train',
          def: 'The train: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time.',
        },
        {
          term: 'Product Management',
          def: 'The people who decide for the whole train which features get built.',
        },
        {
          term: 'Release Train Engineer',
          def: 'RTE: the coach of the train; guides the joint meetings and removes obstacles.',
        },
        {
          term: 'Planning Interval',
          def: 'PI: the fixed period of 8 to 12 weeks in which the train plans and delivers. Until SAFe 6.0 it was called Program Increment.',
        },
        {
          term: 'IP iteration',
          def: 'Innovation and Planning iteration: the last iteration of a PI, for looking back, improving and planning the next PI.',
        },
      ],
    },
    {
      id: 'pm.scaled.piplanning',
      gist: 'In PI Planning the whole train plans together for two days; a goal a team is not sure of becomes uncommitted: planned, but not promised.',
      title: 'PI Planning: two days of planning together',
      pre: [
        {
          q: 'More than sixty people from eight teams plan the next ten weeks of Digitaal Net together. What is the most important thing this delivers?',
          options: [
            'A task list per person for the next ten weeks',
            'Insight into dependencies and an achievable plan for the teams',
            'A signed contract with the Business Owners about the budget',
            'A new division of the teams by the Business Owners',
          ],
          answer: 'Insight into dependencies and an achievable plan for the teams',
          why: 'The goal of PI Planning is alignment: everyone hears the same goal, and dependencies are solved in the room instead of in weeks of email.',
        },
      ],
      teach: [
        'PI Planning is the event in which the whole train plans the coming PI: usually two days, preferably in one room. At Digitaal Net there are 68 people and the three Business Owners. It falls in the IP iteration of the previous PI, so it costs no build time.\n\nThe goal is to solve dependencies in the room. The portal team then hears straight from the Interfaces team when the link can be ready, instead of emailing for weeks.',
        'Day 1 starts with the business side. Marloes explains what the grid needs in the coming period, and Joost and Fatima present the most important features from the ART Backlog, the ordered list of features of the train. Then the teams make a first plan themselves, per iteration.\n\nAt the end of day 1 the managers look at the draft plans: where is capacity too low, where do priorities clash? On day 2 the teams adjust their plan and present it.',
        'Each team first works out what it can take on. It takes its average number of points per iteration (story points, the relative measure of size), multiplies that by the number of build iterations and keeps about 20% free for faults and unexpected work. That percentage is a common choice, not a rule.\n\nThe IP iteration does not count: it is for looking back and planning.',
        'Each team writes PI objectives: short goals in business language, such as “applicant sees at their address whether there is capacity”. If it does not fit in the capacity, or a goal depends on another team, it becomes uncommitted: planned, but not promised.\n\nThe Business Owners give each objective a business value from 1 to 10. That way a team hears straight away what weighs more. An objective with value 9 goes before one with value 3 when it gets tight.',
        'Dependencies go on the ART Planning Board: teams in rows, iterations in columns, and a red string from the work that waits to the work it waits for. The train discusses risks with ROAM: Resolved, Owned (someone takes it on), Accepted (we live with it) or Mitigated (we make it smaller).\n\nThe finale is the confidence vote: everyone holds up one to five fingers for how sure they are of the plan. An average of three or higher is a common lower limit. Whoever shows one or two speaks.',
      ],
      pictures: [
        {
          id: 'pm.scaled.piplanning.board',
          after: 4,
          alt: 'The ART Planning Board of three teams over four iterations, with the chain from Interfaces to the portal team marked.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'The Connection Portal team averages 30 points per iteration. Capacity: 4 build iterations × 30 = 120 points. With 20% free: 120 × 0.8 = 96 points to really plan.\n\nObjectives: “Capacity check for an address” (40 points, value 9), “Link with work management” (30 points, value 7) and “Follow application status” (30 points, value 6). Together 100 points: that does not fit in 96.\n\nThe team promises the two with the highest value: 40 + 30 = 70 points. “Follow application status” at 30 no longer fits in the 26 points left and becomes uncommitted. The capacity check also depends on a link from Interfaces: that red string is on the ART Planning Board in the Interfaces row.\n\nOn that board the train sees the chain. In iteration 1 Substation Data works on the load data intake, Interfaces on the grid-model link and the portal team on the capacity-check screen. In iteration 2 and iteration 3 Interfaces builds the capacity API and Substation Data goes on with the load data validation. Meanwhile the portal team does the work-management link (iteration 2) and, if there is room, follow application status (iteration 3, uncommitted). In iteration 4 comes the capacity check for an address, with the red string to the capacity API. Substation Data then delivers the report for the regulator and Interfaces the GIS link.',
      },
      said: 'What you hear after the first PI Planning: “Two days in a room with seventy people. But in those two days I arranged more than in three months of emailing.”',
      recall: [
        {
          q: 'In the confidence vote ten people show: 3, 4, 3, 2, 4, 3, 5, 3, 4, 3 fingers. What is the average?',
          number: 3.4,
          tolerance: 0.05,
          unit: 'fingers',
          why: '3 + 4 + 3 + 2 + 4 + 3 + 5 + 3 + 4 + 3 = 34, divided by 10 is 3.4. That is above the lower limit of three, but do ask the person who showed two why.',
        },
        {
          q: 'The Faults team averages 24 points per iteration, has 4 build iterations and keeps 20% free. How many points can it plan?',
          number: 76.8,
          tolerance: 0.5,
          unit: 'points',
          why: '4 × 24 = 96 points, and 96 × 0.8 = 76.8. So the team plans about 77 points, not 96.',
        },
        {
          q: 'A team has objectives of 110 points together against 96 points of capacity. Which objective does it set as uncommitted?',
          options: [
            'The biggest objective, because that costs the most work',
            'The smallest objective, so that the rest surely fits',
            'The objective with the lowest value that no longer fits',
            'The objective planned latest in the PI',
          ],
          answer: 'The objective with the lowest value that no longer fits',
          why: 'The Business Owners show with their value what weighs more. What fits and has the most value, the team promises; what no longer fits afterwards becomes uncommitted. Size or place in the PI says nothing about what the Business Owners find most important.',
        },
        {
          q: 'The Interfaces team can only deliver a link in iteration 3 and the train decides to live with that. Which letter of ROAM fits?',
          options: ['R: Resolved', 'O: Owned', 'A: Accepted', 'M: Mitigated'],
          answer: 'A: Accepted',
          why: 'Accepted: the train knowingly takes the risk on board. With Owned one person takes it on, with Mitigated the risk is made smaller.',
        },
      ],
      situation: {
        scene: 'Tomorrow is the first PI Planning of Digitaal Net. Kees Hoekstra, director of Customer and Market and a Business Owner, says to you: “I will be there for two days. What exactly is expected of me?”',
        ask: 'What do you tell him, short and practical?',
        model: '“Three things. On day 1 you explain in ten minutes what matters most for customers in the coming period, and why. At the end of day 1 you are in the review of the draft plans: there you choose when something does not fit. On day 2 you give each objective a value from 1 to 10. That way the teams know what they drop first when it gets tight. Walk past the teams in between: that is where you hear the real problems.”',
        rubric: [
          'Names the business input on day 1, the review and the valuing of objectives',
          'Explains why his valuation matters: what is dropped when it gets tight',
          'Encourages him to walk past the teams',
        ],
        pushback: {
          lines: [
            '“Two days? I have a department to run. I will just drop in for the start and the end.”',
            '“I will simply give everything a 10. It is all important for the customer.”',
          ],
          model: '“If you only see the start and the end, others decide what gets dropped on the afternoon of day 1, without you. The review at the end of day 1 matters most. And a 10 for everything means to the teams that nothing weighs more. Then they choose later, under pressure. Which two things really must come?”',
          rubric: [
            'Points to the moment where he is really needed: the review',
            'Explains what giving everything a 10 means',
            'Forces a choice with a concrete question',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what happens in two days of PI Planning and what comes out of it.',
      terms: [
        {
          term: 'PI Planning',
          def: 'Event of usually two days for the whole train, in which all teams plan the coming PI together and solve dependencies.',
        },
        {
          term: 'PI objectives',
          def: 'Short goals in business language that a team sets for the PI; the Business Owners give them a value from 1 to 10.',
        },
        {
          term: 'Uncommitted',
          def: 'An objective that is planned but that the team does not promise, for example because it does not fit in the capacity.',
        },
        {
          term: 'ART Planning Board',
          def: 'Board with teams in rows and iterations in columns, showing the features and their dependencies. Formerly program board.',
        },
        {
          term: 'ROAM',
          def: 'Way to discuss risks: Resolved, Owned, Accepted or Mitigated.',
        },
        {
          term: 'Confidence vote',
          def: 'Vote at the end of PI Planning with one to five fingers on how achievable the plan is.',
        },
      ],
    },
    {
      id: 'pm.scaled.roles',
      gist: 'Product Management decides on features, the Product Owner on stories; the System Demo and Inspect and Adapt show whether it works.',
      title: 'During the PI: who decides, and how do you know it works',
      pre: [
        {
          q: 'Product Management of Digitaal Net wants the portal team to do “Follow application status” first. That team’s Product Owner sees that the capacity check must come first because of a dependency. Who normally decides the order of those two features?',
          options: [
            'The Product Owner, because it is his team’s backlog',
            'The Release Train Engineer, because she guards the planning',
            'The portal team itself, with a vote in the Daily Scrum',
            'Product Management, once the consequence is visible',
          ],
          answer: 'Product Management, once the consequence is visible',
          why: 'Product Management orders the features for the whole train; the Product Owner orders his team’s stories within those features. With a visible dependency Product Management can take a good decision.',
        },
      ],
      teach: [
        'Who decides what? During the PI everyone decides something different. Order of features: Product Management, for the whole train. Order of stories: the Product Owner, for his own team. How it is built: the team. Value of an objective: the Business Owners. Removing obstacles: the Release Train Engineer. She does not decide on content, but makes sure nothing blocks the others.',
        'What if they disagree? Fatima (Product Management) wants “Follow application status” first, but Ahmed, the Product Owner of the portal team, sees that the capacity check must come first. First make the consequence visible: what waits for what, and what drops out if you reverse the order?\n\nThen Product Management decides the order of features, with the Business Owners when it is about value. Ahmed decides how his team orders the stories within that.',
        'Sanne, the RTE, does not make a task list per team. She keeps a list of obstacles: the control room’s test environment is not available, a team waits for a decision from a manager. She finds the owner, removes the obstacle or puts it with the right manager.\n\nIn the weekly meeting of the Scrum Masters, the Coach Sync, she sees where dependencies shift. That way she steers on the flow of work, not on tasks.',
        'Whether it works you see every iteration in the System Demo: all teams show one integrated whole together to the stakeholders, including the Business Owners. No separate team demos and no slides: what does not work together shows here.\n\nIt is the heartbeat of the train. You do not have to tell Marloes that a link is “almost done”: in iteration 3 she sees whether the capacity API really delivers data.',
        'The rhythm runs in a circle: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again. Inspect and Adapt falls in the IP iteration: a demo of the whole PI, a measurement and a workshop.\n\nThe measurement is the ART predictability measure: business value achieved divided by planned value. Planned counts only the committed objectives; an achieved uncommitted objective does count in achieved, so the score can go above 100%. SAFe calls 80 to 100% healthy. In the workshop the train tackles one or two big problems.',
      ],
      pictures: [
        {
          id: 'pm.scaled.roles.decides',
          after: 1,
          alt: 'Table: who decides what during the PI, from the order of features to removing obstacles.',
        },
        {
          id: 'pm.scaled.roles.cycle',
          after: 4,
          alt: 'Cycle of the PI rhythm: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'At the end of a PI at Digitaal Net the committed objectives together had 90 points of value from the Business Owners. 70 points were achieved. Sanne works out 70 / 90 = 78%.\n\nThe two missed objectives both depended on the capacity API from the Interfaces team, which already proved too slow in the System Demo of iteration 2. In Inspect and Adapt Kees asks: “This is below 80%. Should the teams promise less next PI?”',
        ask: 'What do you say, and what do you have the train do in the workshop?',
        reveal: 'The number alone says little: 78% is just under the 80 to 100% counted as healthy, but two failed objectives with one cause is a signal. Promising less does not remove the cause. Use the workshop to find the root: why did the capacity API stay behind after the System Demo of iteration 2, and why did nobody escalate? Possible measures: plan the API earlier, give Interfaces more room, or discuss the dependency as a risk at PI Planning. Prevent the train from steering on the number instead of on the work.',
      },
      said: 'What you hear from a team member: “We have a PO, a PM, an RTE and an architect. But when I want to know something, I still call the old department head.”',
      recall: [
        {
          kind: 'best',
          q: 'Fatima (Product Management) and Ahmed (Product Owner) want different things with the order of features. What is Sanne’s best first step?',
          options: [
            'Decide the order herself, because she guards the planning',
            'Make the consequence of both orders visible for Product Management',
            'Have Fatima and Ahmed check with Pieter whether the dependency is real',
            'Have the Business Owners hold a vote on the order',
          ],
          answer: 'Make the consequence of both orders visible for Product Management',
          close: 'Have Fatima and Ahmed check with Pieter whether the dependency is real',
          why: 'The RTE does not decide on content, but makes sure Product Management can choose with the consequence in view. Bringing in Pieter is good when nobody knows whether the dependency really exists technically; if that is already clear, it only delays the decision.',
        },
        {
          q: 'A train scores exactly 100% on the ART predictability measure for three PIs in a row and never achieves an uncommitted objective. What do you suspect first as RTE?',
          options: [
            'The train works well enough and has little to improve',
            'The Business Owners give too low values to the objectives',
            'The teams only promise what surely works and leave room unused',
            'The System Demos are too short to find errors',
          ],
          answer: 'The teams only promise what surely works and leave room unused',
          why: 'Achieved uncommitted objectives would lift the score above 100%; exactly 100% without ever anything extra suggests the teams promise tightly. Low values do not explain it: the measure is a ratio, so the scale drops out.',
        },
        {
          q: 'The Interfaces team reports that it waits for access to the control room’s test environment, which belongs to another department. What does Sanne do as RTE?',
          options: [
            'Redistribute the team’s work over the other teams',
            'Ask the team to build its own test environment',
            'Make a new plan for the team without the test environment',
            'Find the owner and arrange the access or escalate',
          ],
          answer: 'Find the owner and arrange the access or escalate',
          why: 'Removing obstacles is her work: find the owner and arrange or escalate. Building your own test environment or redistributing the work moves the problem and costs build time.',
        },
        {
          q: 'Why does the train hold one shared System Demo every iteration instead of each team showing its own part?',
          options: [
            'Only the integrated whole shows whether the parts work together',
            'It saves the stakeholders time, because they come once',
            'Then the teams no longer need their own sprint review',
            'The Business Owners can then choose the order of features themselves',
          ],
          answer: 'Only the integrated whole shows whether the parts work together',
          why: 'Partial results can each be good while the link between them does not work. The time saved is a side benefit, not the reason, and the teams simply keep their own review.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen was IT programme manager at Maasveld and is now RTE of Digitaal Net. She asks you: “I used to do the planning and the checking. What do I have to do differently now?”',
        ask: 'What do you tell her?',
        model: '“You used to make the plan and check it. Now the teams make their own plan in PI Planning and you make sure that can go well: guiding the events, removing obstacles, keeping dependencies visible. Less ‘what are you doing today’, more ‘what is holding you back’. Your knowledge of Maasveld is worth gold, only now you use it to clear the way.”',
        rubric: [
          'Makes the difference clear: not planning yourself, but letting teams plan',
          'Names concrete tasks of the RTE',
          'Values her experience and gives it a new place',
        ],
        pushback: {
          lines: [
            '“So I become a kind of secretary who arranges meetings?”',
            '“And if a team does not meet its plan, who is responsible then? Me, surely?”',
          ],
          model: '“No, you become the one who sees where things get stuck and solves it, often with the management. That is harder than keeping a plan. And if a team does not meet its plan, that is information, not blame. You help find out why. The team stays owner of its own plan.”',
          rubric: [
            'Refutes the secretary image with what the role really asks',
            'Redefines responsibility: tracing problems, not carrying blame',
            'Keeps ownership of the plan with the team',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds who decides what during a PI and what the train does to see whether it works.',
      terms: [
        {
          term: 'Order of features',
          def: 'Product Management decides it for the whole train; the Product Owner orders his team’s stories within it.',
        },
        {
          term: 'Removing obstacles',
          def: 'The work of the RTE: finding the owner of a blockage and resolving or escalating it, instead of handing out tasks.',
        },
        {
          term: 'System Demo',
          def: 'Every iteration: all teams show one integrated, working whole together to the stakeholders.',
        },
        {
          term: 'Inspect and Adapt',
          def: 'The event at the end of the PI: a demo of the result, a measurement and a workshop to tackle big problems at the root.',
        },
        {
          term: 'ART predictability measure',
          def: 'Business value achieved divided by the planned value of the committed objectives; achieved uncommitted objectives count in achieved. 80 to 100% counts as healthy.',
        },
      ],
    },
    {
      id: 'pm.scaled.configs',
      gist: 'A train follows the teams that deliver something working together, not the org chart; every extra SAFe layer must solve a problem you really have.',
      title: 'How much SAFe do you need?',
      pre: [
        {
          q: 'An adviser proposes to introduce Full SAFe at Maasveld straight away: the 68-person Digitaal Net train, a portfolio layer and solution trains. There is one train and one product. What is your first reaction?',
          options: [
            'Good idea, then SAFe is introduced completely in one go',
            'The portfolio layer first, so the money is divided well',
            'SAFe does not suit an organisation with just one product',
            'One train first; add a layer when there is a problem',
          ],
          answer: 'One train first; add a layer when there is a problem',
          why: 'Each layer solves a problem of its own. A layer that solves no problem is over-processing in Lean terms and costs people and time.',
        },
      ],
      teach: [
        'First the question which teams belong in one train. The best question: which teams must deliver together to give a user something working? At Digitaal Net those are the portal team, Interfaces and Substation Data, even though they sit in three departments.\n\nConway’s law says why: organisations build systems that copy their own communication structure. A train along department lines therefore gets the same bottlenecks as the org chart.',
        'SAFe has four configurations, each with a problem of its own. Essential SAFe solves: teams on one product do not move in step. It is the train with its roles, PI Planning and fixed events.\n\nLarge Solution SAFe solves: one system is too big for one train. Then comes the Solution Train: several trains and suppliers building one system together, with its own Solution Train Engineer, the RTE of the trains.',
        'Portfolio SAFe solves: money and strategy run per project and per year. It adds the portfolio layer, with funding per value stream. Full SAFe is all the layers together, for an organisation with a big system and a big portfolio.\n\nBigger is not better. A layer adds roles, meetings and costs. Whoever puts six trains in Full SAFe for one product mainly builds organisation.',
        'When is a Solution Train needed? Suppose Maasveld renews its grid control system: software and substation hardware, built by three trains and two suppliers, with one date on which everything has to work together. No single train can do that alone. That is cyber-physical work, and SAFe has a part for it, Enterprise Solution Delivery.\n\nDigitaal Net itself stays one train.',
        'Also watch the names. If you hear program board, program backlog or Program Increment, the organisation was set up on a SAFe from before version 6.0. That is no disaster, but a question worth asking: what has been learned since?\n\nThe questions of a senior are always the same. Which problem does each layer solve? Who is in it and how do you know? What does the layer cost, and what does the user notice of it? If nobody can say, it is organisation for the sake of organisation.',
      ],
      pictures: [
        {
          id: 'pm.scaled.configs.ladder',
          after: 2,
          alt: 'Table with the four SAFe configurations, what each layer adds and which problem it solves.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Joost de Haan tells you that Maasveld’s IT director wants to divide the trains by department: one train for infrastructure, one for applications, one for data. On top he wants a portfolio layer for all IT projects, “just to be safe”.\n\nThe current customer requests, such as a capacity check, touch all three departments.',
        ask: 'What is wrong with this proposal, and what do you ask the IT director?',
        reveal: 'The trains follow the org chart, not the value. Every customer request would then have to pass three trains, and the dependencies remain, only between trains instead of between teams. Ask: which teams must deliver together to give the applicant something working? Put those in one train, like Digitaal Net. For the portfolio layer: which problem does Maasveld have with money and strategy that the train does not solve? Without an answer you start with Essential SAFe and add a layer when the problem is there.',
      },
      said: 'What you hear from a team leader: “We have the whole chart on the wall, all the layers. But I would not know who actually sits in the portfolio layer.”',
      recall: [
        {
          q: 'The IT director wants to divide trains by department: infrastructure, applications and data. Which question gives a better division?',
          options: [
            'Which department has the most employees and the biggest budget?',
            'Which teams have worked with the same technology the longest?',
            'Which teams must deliver together for something working?',
            'Which division fits the existing org chart best?',
          ],
          answer: 'Which teams must deliver together for something working?',
          why: 'A train follows the value stream, not the departments. A division by org chart, technology or size leaves the dependencies in place.',
        },
        {
          q: 'Maasveld renews its grid control system with three trains and two suppliers, and everything must work together on one date. Which layer solves that?',
          options: [
            'Essential SAFe with an extra RTE added',
            'The portfolio layer, so the budget is divided per value stream',
            'One big train of 200 people, so they can see one another',
            'A Solution Train with a Solution Train Engineer',
          ],
          answer: 'A Solution Train with a Solution Train Engineer',
          why: 'A Solution Train coordinates several trains and suppliers building one system. A train of 200 people is above the 125 where people still know each other; the portfolio layer solves a money problem, not an integration problem.',
        },
        {
          kind: 'best',
          q: 'A client shows all four layers on the chart, but nobody can say which problem the portfolio layer solves. What is the best next step?',
          options: [
            'Name each layer’s problem together; drop a layer without one',
            'Stop the layer until the problem is clear',
            'Let an external consultancy give the verdict',
            'Keep the portfolio layer and set up the other layers first',
          ],
          answer: 'Name each layer’s problem together; drop a layer without one',
          close: 'Stop the layer until the problem is clear',
          why: 'Naming it together makes it visible, and only then do you choose. Stopping can be right if the layer does harm, but without the conversation people learn nothing from it.',
        },
        {
          q: 'A manager keeps talking about the “program board” and “program backlog”. What does that say about the train, and what do you ask?',
          options: [
            'The train is set up wrongly and must start again with 6.0',
            'The manager does not know the framework and must take a training',
            'Set up on pre-6.0 SAFe; ask what has been learned since',
            'They use Large Solution SAFe, where those names still apply',
          ],
          answer: 'Set up on pre-6.0 SAFe; ask what has been learned since',
          why: 'The names changed in 6.0 (ART Planning Board, ART Backlog, Planning Interval), in every configuration. Old names are no mistake, but a reason to ask what has been learned.',
        },
      ],
      situation: {
        scene: 'Maasveld has one train, Digitaal Net. The IT director says: “A colleague at another grid operator works with Full SAFe and four layers. Surely we have to get at least that far?”',
        ask: 'What do you say to him?',
        model: '“That depends on the problem you have. With one train of 68 people on one product, Essential SAFe is enough. You need a Solution Train when several trains and suppliers must build one system, and a portfolio layer when money and strategy get stuck per project and per year. Which of those problems do you have now? Then we add that layer, not sooner.”',
        rubric: [
          'Links each layer to the problem it solves',
          'Says that Essential SAFe is enough for one train',
          'Steers the conversation towards his own problem instead of his colleague’s example',
        ],
        pushback: {
          lines: [
            '“But if we grow later, should we not set everything up properly right away?”',
            '“The colleague says his management is happy with it. Surely that is evidence?”',
          ],
          model: '“A layer that solves nothing yet already costs people and time now, and growth comes in a different form than you expect. Better to start small and adjust. That management is happy says something, but also ask what it delivers: shorter lead time, less waiting? That is what shows it.”',
          rubric: [
            'Names what a layer without a problem already costs now',
            'Proposes adjusting instead of setting up in advance',
            'Asks for evidence in results, not in satisfaction',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you start with Essential SAFe for one train and when you add a Solution Train or a portfolio layer.',
      terms: [
        {
          term: 'Essential SAFe',
          def: 'The train with its roles, PI Planning and fixed events; the simplest starting point.',
        },
        {
          term: 'Solution Train',
          def: 'Several trains and suppliers building one big system together, with a Solution Train Engineer.',
        },
        {
          term: 'Portfolio SAFe',
          def: 'The portfolio layer with funding per value stream, above the trains.',
        },
        {
          term: 'Full SAFe',
          def: 'All layers together: train, Solution Train and portfolio. Fits when the system and the portfolio are both big.',
        },
      ],
    },
    {
      id: 'pm.scaled.backlog',
      gist: 'Work comes down from epic via feature to story, each with its own owner; the train has a fixed budget, a project does not.',
      title: 'From big idea to small work',
      pre: [
        {
          q: 'A list for the application portal says: “As an applicant I see at my address whether there is power capacity, so that I know whether I can order a heat pump.” What is this?',
          options: [
            'An epic: a large initiative over several PIs',
            'A story: small enough for one team in one iteration',
            'A PI objective: a goal that the Business Owners value',
            'A feature: functionality that can be done within one PI',
          ],
          answer: 'A story: small enough for one team in one iteration',
          why: 'A sentence of the form “As … I want … so that …” is a user story: one team finishes it within one iteration. The feature above it is the capacity check for an address, which bundles several stories; an epic in turn bundles several features.',
        },
      ],
      teach: [
        'The work comes to the train in steps, from big to small. This is what the ladder looks like at Digitaal Net.\n\nEpic (Epic Owner): Connecting in weeks, not months. An epic is a large initiative, often bigger than one PI.\nFeature (Product Management): Capacity check for an address. A feature is a piece of functionality that a user notices and that can be finished within one PI.\nStory (Product Owner): Applicant sees capacity at their address. A story is small enough for one team in one iteration.',
        'Each step has an owner. The Epic Owner pulls the large initiative from idea to result. Product Management (Fatima) cuts the epic into features and orders them in the ART Backlog, the ordered list of features for the whole train. A team’s Product Owner (Ahmed) cuts a feature into stories and orders the team backlog.\n\nWho decides on the epics is the portfolio leadership: the people who decide where the money of the portfolio goes. The portfolio is all of Maasveld’s development investments together.',
        'How the money flows decides how fast an idea starts. With project funding every idea writes its own business case, gets budget in the annual round, a project team is put together and disbanded afterwards.\n\nWith a train the value stream is funded: the series of steps that brings value to a customer, here from application to connection. The train has a fixed budget and fixed teams. The work comes to the train, via the ART Backlog.',
        'You see the difference in the waiting time. A worked example with made-up months: the idea comes in at month 0. With the train it sits in the ART Backlog and the work starts at the next PI Planning, in month 2. With project funding the annual round comes first, in month 10, and only when the team is put together does the work start, in month 13.\n\nIn Lean terms that time is waiting: nothing is done to the idea, it waits for a decision moment.',
        'What does this mean for you as a Lean consultant? You look at the value stream from idea to use and look for the waiting time. Often it is not in the teams, but in deciding and funding.\n\nA sharp question to a management: “How long does it take from a good idea to people working on it, and where is that time?” The answer is often in months, and that surprises them too.',
      ],
      pictures: [
        {
          id: 'pm.scaled.backlog.ladder',
          after: 0,
          alt: 'Tree from epic to features to stories at Digitaal Net, with the owner of each step.',
        },
        {
          id: 'pm.scaled.backlog.routes',
          after: 3,
          alt: 'Timeline of two routes from idea to work: with the train after about two months, with a project after thirteen months.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost wants to cut the epic “Connecting in weeks, not months” into features. He makes three: Capacity check for an address, Follow application status and Link with work management. Each feature fits in one PI.\n\nAhmed cuts the capacity check into stories. Two of them: Applicant sees capacity at their address and Applicant gets a notification on congestion. A story is finished within one iteration.\n\nWaiting time: the idea comes in at month 0. Via the train the work starts at the next PI Planning, in month 2. Via a project that is month 13: 13 − 2 = 11 months less waiting.',
      },
      said: 'What you hear from a department head: “I have a good idea, but I can only ask for budget in the autumn. So I just wait.”',
      recall: [
        {
          q: 'Who orders the ART Backlog, the list of features for the whole train, at Digitaal Net?',
          options: ['The Epic Owner', 'The Product Owners together', 'Product Management', 'The Business Owners'],
          answer: 'Product Management',
          why: 'Product Management manages and orders the ART Backlog. The Product Owners order the stories in the backlog of their own team.',
        },
        {
          q: 'Which of these four is a feature at Digitaal Net?',
          options: [
            'Connecting in weeks, not months',
            'Testing the link with the grid model',
            'Applicant sees capacity at their address',
            'Capacity check for an address',
          ],
          answer: 'Capacity check for an address',
          why: 'A feature is a piece of functionality that a user notices and that can be finished within one PI. “Connecting in weeks” is an epic, “Applicant sees capacity” a story and testing a link a task.',
        },
        {
          q: 'What changes in the waiting time of an idea when it goes to a train with a fixed budget instead of to a project of its own?',
          options: [
            'No annual round and no new team; it waits for the next PI Planning',
            'The idea is approved faster, but the team still has to be put together',
            'The idea no longer needs assessing, because the train accepts ideas anyway',
            'The idea waits just as long, because the budget simply has a new name',
          ],
          answer: 'No annual round and no new team; it waits for the next PI Planning',
          why: 'The train has fixed teams and a fixed budget, so waiting for the annual round and for a new team falls away. The choice of which work comes first remains: Product Management orders the ART Backlog.',
        },
        {
          q: 'An idea comes in at month 0. With project funding the work starts in month 13, via the train in month 2. How many months does that save?',
          number: 11,
          tolerance: 0.5,
          unit: 'months',
          why: '13 − 2 = 11 months. That time is waiting for the annual round and for a new team, and no work on the idea.',
        },
      ],
      situation: {
        scene: 'At Maasveld Ruud Janssen, financial director, says: “We have always worked in annual rounds. Why would I give money to a train instead of deciding per idea?”',
        ask: 'What do you tell him, briefly?',
        model: '“Deciding per idea costs time: an idea that comes in in January starts here only after the annual round and the forming of a team, some thirteen months later. A train has fixed teams and a fixed budget. You keep the choice of what comes first, via Product Management and the ART Backlog, and the waiting time between idea and work drops to a few months.”',
        rubric: [
          'Names the waiting time of the annual round in months',
          'Explains that a fixed team and fixed budget remove the waiting time',
          'Shows that he keeps the choice of what comes first',
        ],
        pushback: {
          lines: [
            '“So I give a blank cheque to a train? How do I know the money is well spent?”',
            '“And if an idea does not fit in the train?”',
          ],
          model: '“The money goes to a value stream with visible work: a demo every two weeks and a plan every ten weeks. You see that better than with a project that only shows something at the end. If an idea is too big for the train, the portfolio leadership assesses it separately as a large initiative, with a short business case.”',
          rubric: [
            'Shows how he keeps following the work: demo and plan',
            'Compares with a project that only shows something at the end',
            'Gives a route for ideas that do not fit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a big idea ends up at the train: epic, feature, story, and who orders what.',
      terms: [
        {
          term: 'Epic',
          def: 'A large initiative, often bigger than one PI; the Epic Owner pulls it from idea to result.',
        },
        {
          term: 'Feature',
          def: 'A piece of functionality that a user notices and that can be finished within one PI; Product Management orders them.',
        },
        {
          term: 'Story',
          def: 'A small piece of work that one team finishes within one iteration; the Product Owner orders them.',
        },
        {
          term: 'ART Backlog',
          def: 'The ordered list of features for the whole train. Formerly program backlog.',
        },
        {
          term: 'Value stream',
          def: 'The series of steps that brings value to a customer, here from application to connection; the train is funded, not the project.',
        },
        {
          term: 'Portfolio',
          def: 'All development investments of an organisation together; the portfolio leadership decides on the epics and the money.',
        },
      ],
    },
    {
      id: 'pm.scaled.wsjf',
      gist: 'WSJF ranks work on cost of delay divided by size, so small work goes first at equal cost of delay; sunk costs do not count.',
      title: 'What first? Cost of delay and WSJF',
      pre: [
        {
          q: 'Two features each earn 10,000 euros a week once finished. One takes 2 weeks of work, the other 8 weeks. Which do you build first if you want to keep the lost income as small as possible?',
          options: [
            'The 8-week one, because it is bigger',
            'The 2-week one, because it starts earning sooner',
            'Both at the same time, so nobody waits long',
            'It makes no difference, the income is the same',
          ],
          answer: 'The 2-week one, because it starts earning sooner',
          why: 'The short one first: it earns after 2 weeks and the long one is only 2 weeks later. The other way round the short one waits 8 weeks: 20,000 euros missed against 80,000. That is the idea of Shortest Job First.',
        },
      ],
      teach: [
        'The cost of delay is what it costs to have something later, per week. At Maasveld an applicant calls once extra on average when they cannot see their application status. With 600 applicants a week and about 5 euros per call, every week without “Follow application status” costs 600 × 5 = 3,000 euros.\n\nEven without an exact amount you ask: what does it cost if this comes three months later, and who notices?',
        'WSJF, Weighted Shortest Job First, sets the cost of delay against the duration of the work: cost of delay divided by size. With equal cost of delay the smallest work goes first. With equal size the work with the highest cost of delay goes first.\n\nThat gives a ranking of the features in the ART Backlog. Product Management uses it to support the order.',
        'You often do not have an amount per week. SAFe therefore estimates the cost of delay relatively, as the sum of three scores. Value: what it brings a user and the company. Time criticality: does it lose value if you wait, or is there a fixed date? Risk or opportunity: does it remove a risk, or make later work possible?\n\nThe divisor is the size of the work, also as a score.',
        'The scores come from a series: 1, 2, 3, 5, 8, 13, 20. You score one column at a time, together with Product Management, the Business Owners and the architect, and the smallest item in each column gets a 1. So compare first: which feature is the smallest, which the least critical?\n\nThen you add up and divide. That way nobody has a scale of their own and you only compare with each other.',
        'Money already spent does not count. At Substation Data 400,000 euros has already been spent on a platform extension. Those are sunk costs: it does not come back, whatever you choose. It must not steer the decision. Only the question of what the work earns per week from now counts.\n\nUse WSJF as a conversation tool, not as an oracle: it puts “what does waiting cost?” on the table.',
      ],
      pictures: [
        {
          id: 'pm.scaled.wsjf.scores',
          after: 'example',
          alt: 'Table with four features, their cost of delay, size and WSJF, ranked from high to low.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost scores four features, with scores from 1, 2, 3, 5, 8, 13, 20. The cost of delay is value + time criticality + risk or opportunity.\n\nReport for the regulator, mandatory from a fixed date: value 3, time criticality 13, risk or opportunity 5. Cost of delay 21, size 1. WSJF = 21 / 1 = 21.\n\nFollow application status: value 8, time criticality 2, risk or opportunity 1. Cost of delay 11, size 2. WSJF = 11 / 2 = 5.5.\n\nCapacity check for an address: value 13, time criticality 3, risk or opportunity 2. Cost of delay 18, size 8. WSJF = 18 / 8 = 2.3.\n\nSubstation data in the platform: value 1, time criticality 1, risk or opportunity 13. Cost of delay 15, size 13. WSJF = 15 / 13 = 1.2.\n\nOrder: Report for the regulator, Follow application status, Capacity check for an address, Substation data in the platform. The feature with the most value is third, because it is big.',
      },
      said: 'What you hear from a Business Owner: “My feature earns the most, so surely it must come first?”',
      recall: [
        {
          q: 'A feature has value 5, time criticality 8 and risk or opportunity 3, and size 4. What is the WSJF?',
          number: 4,
          tolerance: 0.05,
          unit: '',
          why: 'Cost of delay: 5 + 8 + 3 = 16. WSJF = 16 / 4 = 4.',
        },
        {
          q: 'Feature A has cost of delay 20 and size 5. Feature B has cost of delay 18 and size 3. Which goes first according to WSJF?',
          options: [
            'A, because the cost of delay is higher',
            'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
            'A, because size 5 means more work and thus more value',
            'They are even, because the difference is small',
          ],
          answer: 'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
          why: 'WSJF divides the cost of delay by the size: 18 / 3 = 6 against 20 / 5 = 4. Looking only at the cost of delay gives A, but B earns more per week of work.',
        },
        {
          q: 'Substation Data has already spent 400,000 euros on a platform extension. That feature has WSJF 1.2, another feature has 3.0. What do you do with the amount spent?',
          options: [
            'It counts, so the investment is not lost',
            'It weighs in as extra value, because it is already paid',
            'It gives the extension extra time criticality in the score',
            'It does not count; you choose the feature with the higher WSJF',
          ],
          answer: 'It does not count; you choose the feature with the higher WSJF',
          why: 'Sunk costs do not come back, whatever you choose. Only what the work earns per week from now counts. The urge to save money already spent is a well-known thinking error.',
        },
        {
          q: 'Which feature gets the highest score for time criticality?',
          options: [
            'The one with a report that is mandatory in twelve weeks',
            'The one with the most value for the applicant',
            'The one that needs the most development capacity',
            'The one that removes the biggest risk in the grid',
          ],
          answer: 'The one with a report that is mandatory in twelve weeks',
          why: 'Time criticality is about waiting: does it lose value or is there a fixed date? Value, size and risk are the other columns of the score.',
        },
      ],
      situation: {
        scene: 'At a PI Planning Kees Hoekstra, Business Owner, says: “My feature, the capacity check for an address, earns the most for customers. Surely that one must come first?” Joost has just calculated the WSJF: the capacity check is third.',
        ask: 'What do you say to Kees, in two sentences?',
        model: '“The capacity check has the most value, but it is also eight times as big as the smallest feature. First the two smaller features with a date or quick result, then comes your feature with the most value. If you want it differently, we put the scores on the table together: which value or time criticality am I overlooking?”',
        rubric: [
          'Explains that size counts, not just value',
          'Gives him an open route: looking at the scores together',
          'Sticks to the numbers and does not make it a question of power',
        ],
        pushback: {
          lines: [
            '“Numbers? You make those up yourself. I know better what the customer needs.”',
            '“My feature has a fixed date. So give it a 20 for time criticality.”',
          ],
          model: '“The scores are estimates, so we do them together and one column at a time. You know the customer: show me which value I miss. A fixed date counts, but the date must be real: is it in a decision or agreement? Then it gets a high score in that column.”',
          rubric: [
            'Acknowledges that scores are estimates and therefore done together',
            'Asks for evidence for the date',
            'Keeps his knowledge of the customer involved',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the cost of delay is and how WSJF uses it to order features.',
      terms: [
        {
          term: 'Cost of delay',
          def: 'What it costs to have something later, per unit of time. In SAFe estimated as value + time criticality + risk or opportunity.',
        },
        {
          term: 'WSJF',
          def: 'Weighted Shortest Job First: cost of delay divided by size; the highest score goes first.',
        },
        {
          term: 'Time criticality',
          def: 'Does a feature lose value if you wait, or is there a fixed date? One of the three scores of the cost of delay.',
        },
        {
          term: 'Sunk costs',
          def: 'Money that has already been spent and does not come back; it does not count in the question of what earns the most from now.',
        },
      ],
    },
    {
      id: 'pm.scaled.epics',
      gist: 'You test an epic small with an MVP and a measurable hypothesis; the result decides whether you continue, adjust or stop.',
      title: 'Testing a big idea small',
      pre: [
        {
          q: 'Maasveld wants to roll out a capacity check across the whole grid, estimated cost 1.2 million euros. Nobody knows whether applicants will use it. What is the wisest first step?',
          options: [
            'Build the whole thing in one go, then you get the best price',
            'Wait until the capacity check is cheaper and proven',
            'First one grid area, with a measurement that decides',
            'A one-year feasibility study for the whole portfolio',
          ],
          answer: 'First one grid area, with a measurement that decides',
          why: 'That is a minimum viable product: the smallest version with which you learn whether the idea holds, before you spend the whole amount.',
        },
      ],
      teach: [
        'An epic is a large initiative, bigger than a feature. There are two kinds. A business epic delivers value to the customer directly, such as “Connecting in weeks, not months”. An enabler epic lays the technical base on which later features can land, such as “One data layer for the grid”, the platform for the substation data.\n\nSAFe calls that base the architectural runway. Without that data layer the capacity check keeps guessing.',
        'Each epic gets a Lean business case: short, often one A4. The problem, the hypothesis, what it costs and how you measure whether it works. A simple form for the hypothesis: “We believe that [this initiative] leads to [this result]. We know it holds when we see [this measurement].”\n\nAt Maasveld: “We believe that an automatic capacity check handles 60% of the applications of small consumers in grid area South without manual check. We know it holds when we see that after three months.”',
        'The MVP, minimum viable product, is the smallest version with which you test the hypothesis. Here: the capacity check for one grid area, three months. The idea comes from Lean Startup (Eric Ries, 2011).\n\nAfter the MVP the portfolio leadership decides on the number: persevere or pivot, or stop. Persevere: continue, the measurement supports the hypothesis. Pivot: adjust, for example a different approach or a different measure. Or stop. Unlike a classic project, stopping after an honest measurement is no failure, but money not spent further.',
        'Epics run through a Portfolio Kanban: Funnel (ideas), Reviewing (a first look), Analyzing (investigating and the business case), Ready (approved, waiting for room; formerly Portfolio Backlog), Implementing and Done. Implementing consists of two steps: MVP and Persevere. Reviewing, Analyzing and Ready have a WIP limit, so the portfolio does not analyse more than it can carry out.\n\nAn epic that wants to get past the limit must wait until there is room. That forces choosing. An epic that fails its MVP also goes to Done.',
        'You also rank epics with WSJF, but watch what the number says. The scores are ranks: whether an 8 is really four times as much as a 2, nobody knows, yet you add them up and divide. A difference of 0.5 between two epics is then no difference.\n\nAlternative: cost of delay in euros per week, divided by the duration. That is how you keep a session meaningful: use the number to open the conversation, not to close it.',
      ],
      pictures: [
        {
          id: 'pm.scaled.epics.kanban',
          after: 3,
          alt: 'Flow of the Portfolio Kanban from Funnel via Reviewing, Analyzing and Ready to Implementing with MVP and Persevere, and Done.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'The MVP of the capacity check ran three months in grid area South. The hypothesis was 60% of the applications of small consumers without manual check. Measured: 45%.\n\nThe applications that still had to go to a planner were almost all in areas with grid congestion, where the answer is not “yes” or “no” but “queue”. Wouter, the Epic Owner, asks the portfolio leadership: “Roll out to all areas for 1.2 million, or stop?”',
        ask: 'What do you advise the portfolio leadership?',
        reveal: 'Neither roll out nor stop: pivot. 45% against 60% does not support the hypothesis, but the cause is known and small: the check cannot answer the congestion cases. Let the MVP in grid area South run another three months with an answer for the queue, and measure again against the same 60%. That costs a fraction of 1.2 million. If the measurement still falls short, you stop with a clear reason. Roll out only when the number holds.',
      },
      said: 'What you hear in a portfolio meeting: “It is called an epic now, but it is still our old project with a new label.”',
      recall: [
        {
          kind: 'best',
          q: 'The Epic Owner reports that the MVP reached 45% against 60% in the hypothesis, due to one known cause. What is the best advice to the portfolio leadership?',
          options: [
            'Stop, because the hypothesis was not met',
            'Continue rolling out, because 45% is almost enough',
            'Pivot: fix the cause and measure again against 60%',
            'Lower the hypothesis to 45%, so the MVP still succeeds',
          ],
          answer: 'Pivot: fix the cause and measure again against 60%',
          close: 'Stop, because the hypothesis was not met',
          why: 'With a known, small cause adjusting is cheaper than stopping. Stopping would be right if the cause could not be fixed. Lowering the hypothesis afterwards is adjusting the number instead of the work.',
        },
        {
          q: 'There are nine epics in Analyzing, while the portfolio can carry out only three a year. Which measure helps best?',
          options: [
            'Hire more analysts so the nine are finished faster',
            'Leave the epics in Funnel until the annual round',
            'Set up a second Portfolio Kanban for the small epics',
            'A WIP limit on Analyzing; a new one once there is room',
          ],
          answer: 'A WIP limit on Analyzing; a new one once there is room',
          why: 'The limit prevents the portfolio from analysing more than it can carry out. More analysts moves the problem, and waiting for an annual round brings back the old waiting time.',
        },
        {
          q: 'The capacity check uses data from the substations, but that data comes in unreliably. Which epic must then go through the Portfolio Kanban first?',
          options: [
            'The business epic “Connecting in weeks”, to show the customer something quickly',
            'The enabler epic “One data layer for the grid”, which lays the base',
            'The business epic, with the data layer as a feature inside it',
            'Both at the same time, so the teams do not wait on one another',
          ],
          answer: 'The enabler epic “One data layer for the grid”, which lays the base',
          why: 'Without reliable data the capacity check keeps guessing. The enabler lays the technical base on which the business epic can land. Starting in parallel brings the waiting back.',
        },
        {
          q: 'After a WSJF session epic X scores 5.5 and epic Y 5.0. A Business Owner wants to choose X straight away. What is the wisest thing?',
          options: [
            'Treat it as a tie and work it out in euros per week',
            'Choose X, because a higher score is a higher priority',
            'Let the Business Owner choose, because it is his epic',
            'Fill in the scores again until the difference grows',
          ],
          answer: 'Treat it as a tie and work it out in euros per week',
          why: 'The scores are ranks, not real numbers: 0.5 difference is noise. Cost of delay in euros per week makes the choice really comparable. Letting the Business Owner choose removes the justification the session was meant to give.',
        },
      ],
      situation: {
        scene: 'Wouter Smit, Epic Owner at Maasveld, shows a 40-page business case for a new epic. The MVP is “phase 1 of 3”, with fixed phases 2 and 3. He asks: “What do you think?”',
        ask: 'What do you say to Wouter?',
        model: '“This is a project with a new label. An MVP is not a first phase: it is the smallest version with which you test a hypothesis. Write one A4: what do we believe, which measurement decides, after how many months? Phases 2 and 3 only exist if the number holds. Which number decides here?”',
        rubric: [
          'Makes the difference between MVP and first phase clear',
          'Asks for one measurable number and a moment',
          'Makes phases 2 and 3 depend on the result',
        ],
        pushback: {
          lines: [
            '“Without a fixed plan for phases 2 and 3 the management will not give budget.”',
            '“If we stop after an MVP, the money is thrown away.”',
          ],
          model: '“The budget for the MVP is small and afterwards the management knows more than now. A plan for phases 2 and 3 is then an estimate of today. Stopping after a measurement is not money thrown away: it prevents you from spending the rest on something that does not work.”',
          rubric: [
            'Makes the MVP budget small and the later choice better founded',
            'Calls the plan for phases 2 and 3 an estimate',
            'Redefines stopping as money not spent further',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you test a big idea as an epic small and at what moment you decide to continue, adjust or stop.',
      terms: [
        {
          term: 'Enabler epic',
          def: 'An epic that lays the technical base on which later features can land; SAFe calls that base the architectural runway.',
        },
        {
          term: 'Lean business case',
          def: 'A short justification, often one A4: problem, hypothesis, costs and measurement.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product: the smallest version with which you test the hypothesis of an epic.',
        },
        {
          term: 'Persevere or pivot',
          def: 'After the MVP: continue (persevere) or adjust (pivot); otherwise stop. The decision follows the number.',
        },
        {
          term: 'Portfolio Kanban',
          def: 'Board with the steps of an epic: Funnel, Reviewing, Analyzing, Ready, Implementing (MVP and Persevere) and Done, with WIP limits.',
        },
      ],
    },
    {
      id: 'pm.scaled.budgets',
      gist: 'A Lean budget funds a value stream, not projects; four rules limit it, and a too low threshold turns it into an annual round.',
      title: 'Money per value stream: Lean budgets and rules',
      pre: [
        {
          q: 'Digitaal Net gets a fixed budget for half a year. A board member asks what prevents this money being spent on all sorts of things. What is the best answer from a portfolio adviser?',
          options: [
            'Nothing: you knowingly take that risk with a fixed budget',
            'Fix the tasks for the whole half year in advance',
            'Rules, such as a threshold for large initiatives',
            'Have the finance department approve the budget week by week',
          ],
          answer: 'Rules, such as a threshold for large initiatives',
          why: 'SAFe calls those rules guardrails: they give teams room within limits, without a steering group for every decision.',
        },
      ],
      teach: [
        'Lean Portfolio Management (LPM) is the set of agreements with which the top decides where the money goes, how the work is steered and how oversight works, without a project for every idea. SAFe distinguishes strategy and funding, the day-to-day steering of the work, and oversight (governance).\n\nThe money follows the value stream. The operational value stream is how Maasveld delivers to customers, from application to connection. The development value stream is the train that builds the software for it. SAFe funds the latter.',
        'A Lean budget gives the train a fixed amount per period. Digitaal Net: 68 people, about 110,000 euros per person per year, which is around 7.5 million per year and about 3.7 million per half year. It is adjusted at fixed moments.\n\nWith participatory budgeting stakeholders divide the total over the value streams together: the Business Owners, IT and finance in one conversation, instead of each department lobbying the financial director separately.',
        'Four guardrails limit the free budget. Investment horizons: spreading the money over work in different phases, from exploring to retiring: new opportunities, emerging services such as the capacity check, the current connection process and old systems. That way not all the money goes to what already exists. Business Owner engagement: Marloes, Kees and Anouk are at PI Planning and the demos every PI.\n\nThe other two follow below.',
        'Capacity allocation: which part of the capacity goes to which kind of work. At Digitaal Net that is 55% features, 25% enablers and 20% maintenance and faults; its own choice, not a SAFe figure. Adjusted per PI, so the data layer is not snowed under.\n\nThreshold for large initiatives: at Maasveld an epic above 500,000 euros or more than two PIs goes with a Lean business case to the portfolio leadership. Below it the train decides itself. The threshold determines whether the money really lies with the train.',
        'The controller has questions of their own: which development costs may you capitalise on the balance sheet? For a grid operator with regulated tariffs that plays an extra part; discuss it early with finance. Investments in cables and substations run via asset management and fall outside this budget.\n\nThe trap: keeping the annual project round and giving the epics a new name. Teams notice at once: their PI plan is fixed on a budget that was decided in November.',
      ],
      pictures: [
        {
          id: 'pm.scaled.budgets.guardrails',
          after: 3,
          alt: 'Table with the four guardrails, what each regulates and an example at Digitaal Net.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Ruud Janssen, financial director, gives Digitaal Net a Lean budget of 7.5 million for 2027. He sets as a guardrail: every epic of more than 100,000 euros must go through the October annual round, “to be safe”. Digitaal Net’s epics usually cost between 300,000 and 900,000 euros.\n\nThe capacity is fixed at 90% new features and 10% maintenance.',
        ask: 'What is wrong with these rules, and what do you propose?',
        reveal: 'The threshold of 100,000 euros is below almost every epic, so almost everything goes through the annual round: project funding in disguise, with the same waiting time. Propose a threshold around 500,000 euros or more than two PIs, so the train decides ordinary work itself. The capacity allocation leaves no room for enablers, while the data layer is needed: choose a split with real room for enablers, such as the 55% features, 25% enablers and 20% maintenance Maasveld uses, and discuss it each PI. Horizons and the engagement of the Business Owners are still missing.',
      },
      said: 'What you hear from a team leader: “We have a Lean budget now, but every new idea still has to go to the same committee as last year.”',
      recall: [
        {
          kind: 'best',
          q: 'The controller wants to go back to an annual project round, because then it is fixed in advance what Maasveld gets. Digitaal Net has run two PIs on a Lean budget. What is the best response from a portfolio adviser?',
          options: [
            'Propose an annual round for epics above a million, free below it',
            'Go back to the project round, because certainty in advance weighs more',
            'Keep the controller out of the conversation until the results are in',
            'Show what the train delivers per PI and ask what he misses',
          ],
          answer: 'Show what the train delivers per PI and ask what he misses',
          close: 'Propose an annual round for epics above a million, free below it',
          why: 'First the question behind the wish: what certainty does the controller miss? The compromise can be good if the threshold is high enough, but it starts with the conversation, not with a rule.',
        },
        {
          q: 'Ruud sets the threshold for an epic going to the portfolio leadership at 100,000 euros. Digitaal Net’s epics usually cost between 300,000 and 900,000 euros. What is the consequence?',
          options: [
            'The train itself decides on nearly all epics, so the guardrail does nothing',
            'Nearly every epic goes back to the portfolio leadership, as before',
            'The Business Owners get more influence on the order of features',
            'The train gets more budget because the oversight is stricter',
          ],
          answer: 'Nearly every epic goes back to the portfolio leadership, as before',
          why: 'A threshold below nearly every epic puts the decision back with the portfolio leadership, with the same waiting time as project funding. Too high would be the reverse: then the train gets a free hand.',
        },
        {
          q: 'A board member wants to spend the full 3.7 million of the half year on the current connection process, and look at new opportunities only “if we have time left”. Which guardrail is missing?',
          options: [
            'Investment horizons: money from exploring to retiring',
            'Capacity allocation: which share goes to which work',
            'Threshold: large initiatives go to the portfolio leadership',
            'Engagement: Business Owners at planning and demos',
          ],
          answer: 'Investment horizons: money from exploring to retiring',
          why: 'The horizons make sure money also goes to new opportunities, not only to what already runs. Whoever only makes the most of what exists gets overtaken. Capacity allocation is about types of work in the train, not about the choice between earning now and earning later.',
        },
        {
          q: 'For three PIs 85% of the capacity goes to new features and 5% to enablers. The substation data comes in less and less reliably. Which adjustment solves the cause best?',
          options: [
            'More capacity to enablers, agreed with the Business Owners',
            'Add an extra team that focuses on the substation data',
            'Have the Business Owners give higher values to enablers',
            'Lower the threshold for large initiatives to 100,000 euros',
          ],
          answer: 'More capacity to enablers, agreed with the Business Owners',
          why: 'The problem is the allocation: too little capacity for the technical base. You solve that in the allocation. An extra team costs money and does not solve why the allocation is skewed.',
        },
      ],
      situation: {
        scene: 'Ruud Janssen, financial director of Maasveld, asks you: “I understand the Lean budget for Digitaal Net, but how do I know I will not lose oversight later?”',
        ask: 'What do you say to him?',
        model: '“You do not lose oversight, it shifts. You no longer decide per project, but about the guardrails: the split over horizons, the capacity allocation per PI and the threshold for large initiatives. And you see every PI what the train delivers: the demos and the predictability. What you miss, we ask in the PI review.”',
        rubric: [
          'Moves his influence to the guardrails',
          'Names what he gets to see every PI',
          'Offers a moment to discuss what he misses',
        ],
        pushback: {
          lines: [
            '“So I may no longer stop an epic that falls under that 500,000?”',
            '“And the annual budget? That still has to go to the supervisory board.”',
          ],
          model: '“You can choose and adjust the threshold yourself, and you see what happens below it. The annual budget remains: the total for Digitaal Net is the amount you put to the board. What changes is that the split below it is adjusted per PI.”',
          rubric: [
            'Lets him keep the threshold in his own hands',
            'Keeps the annual budget standing as a total',
            'Explains what does change per PI',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a financial director how a Lean budget with guardrails works and where he keeps his oversight.',
      terms: [
        {
          term: 'Lean Portfolio Management',
          def: 'LPM: the agreements with which the top arranges money, steering and oversight for value streams instead of projects.',
        },
        {
          term: 'Guardrails',
          def: 'Rules of a Lean budget: investment horizons, capacity allocation, threshold for large initiatives and Business Owner engagement.',
        },
        {
          term: 'Participatory budgeting',
          def: 'Stakeholders divide the total budget over the value streams together.',
        },
        {
          term: 'Capacity allocation',
          def: 'The part of the train’s capacity per type of work, adjusted per PI.',
        },
        {
          term: 'Investment horizons',
          def: 'Spreading the money over work in different phases, from exploring new opportunities to retiring old systems.',
        },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'LeSS scales by leaving things out: one Product Owner, one backlog, one Definition of Done and one sprint for all teams.',
      title: 'LeSS: scaling by leaving things out',
      pre: [
        {
          q: 'Five teams work on one product. In which set-up do they have the least to coordinate between them?',
          options: ['Each team its own product owner and own backlog', 'A separate integration team that merges everything at the end of each month', 'One product owner, one backlog and one sprint for all five', 'Each team its own sprint length that suits its work'],
          answer: 'One product owner, one backlog and one sprint for all five',
          why: 'That is the idea of LeSS: not adding layers, but leaving out everything that is duplicated, so there is one product and one priority.',
        },
      ],
      teach: [
        'LeSS stands for Large-Scale Scrum, created by Craig Larman and Bas Vodde, who have written books on it since 2008. The idea is the opposite of a framework with many layers: take away as much as possible. Their motto is “More with LeSS”.\n\nAccording to its own site, LeSS is meant for up to eight teams of up to eight people each on one product.',
        'The rules are short. One Product Owner, one Product Backlog for the whole product, one Definition of Done (the shared quality agreement on when work is finished) for all teams, and at the end of every sprint one working, shippable product increment.\n\nAll teams are in the same sprint: same start, same end, one shared result.',
        'The sprint starts with Sprint Planning One: members of all teams choose together with the Product Owner which backlog items each team takes and look for shared work. Then each team holds Sprint Planning Two separately, usually at the same time, about how they will do it.\n\nNew compared with ordinary Scrum is the Overall Retrospective: the improvement session for the whole system, not one team. LeSS gives it at most 45 minutes per week of sprint.',
        'LeSS asks for feature teams: teams that build a customer function from start to finish, through all layers. The opposite is a component team, which builds one part, such as only the database or only the PLC code. Component teams create many dependencies, because every customer function then passes three teams.\n\nAbove eight teams there is LeSS Huge: the product is divided into requirement areas (customer areas), each with an Area Product Owner.',
        'What experts say about LeSS: simple on paper and hard in practice, because it changes the organisation. Departments per discipline make way for feature teams, and managers lose their role as planners.\n\nFor you as a Lean consultant: feature teams resemble a product-focused cell instead of a functional workshop. A sharp question: “How many teams does one ordinary customer request touch, from idea to use?”',
      ],
      example: {
        kind: 'worked',
        text: 'A maker of inspection machines has 40 developers on one product, now in four component teams: mechanics software, image processing, operator interface and database.\n\nTeams in LeSS: 40 / 8 = 5 teams of 8. That is fewer than eight teams, so ordinary LeSS, not LeSS Huge.\n\nOne customer request, “new defect category on the screen”, now touches all 4 component teams: 4 handovers and 4 backlogs. In a feature team one team does it from start to finish: 0 handovers between teams.\n\nOverall Retrospective with 2-week sprints: at most 2 × 45 = 90 minutes.',
      },
      said: 'What you hear from a developer: “I’m an image processing specialist. Do I now have to build screens too?”',
      recall: [
        {
          q: 'LeSS gives the Overall Retrospective (improvement session for the whole system) at most 45 minutes per week of sprint. How many minutes is that for a 3-week sprint?',
          number: 135,
          tolerance: 0.5,
          unit: 'minutes',
          why: '3 × 45 = 135 minutes, or 2 hours and 15 minutes.',
        },
        {
          q: 'What is shared by all teams in LeSS?',
          options: ['Only the canteen and the coffee machine', 'Only the Scrum Master, the team room and the test rig', 'Nothing: each team has everything separately', 'One PO, backlog, Definition of Done and sprint'],
          answer: 'One PO, backlog, Definition of Done and sprint',
          why: 'LeSS keeps everything that makes the product one thing shared, so there is one priority and one result.',
        },
        {
          q: 'What is the difference between a feature team and a component team?',
          options: ['Feature teams are bigger and have their own manager', 'Feature: customer function end to end; component: one part', 'Component teams work faster because everyone is specialised in the same discipline', 'There is no difference, only the name is different'],
          answer: 'Feature: customer function end to end; component: one part',
          why: 'Component teams make every customer function depend on several teams. Feature teams remove those dependencies.',
        },
        {
          q: 'A product has twelve teams. Which form of LeSS fits?',
          options: ['Ordinary LeSS, because it scales without limit', 'Twelve separate Scrum teams without shared agreements', 'LeSS no longer fits above eight teams', 'LeSS Huge, with requirement areas'],
          answer: 'LeSS Huge, with requirement areas',
          why: 'Ordinary LeSS is for up to eight teams. Above that, LeSS Huge divides the product into customer areas.',
        },
      ],
      situation: {
        scene: 'You are shadowing at a maker of sorting machines with five software teams organised by discipline. The image processing team lead hears you are discussing LeSS and says: “Feature teams? Then my speciality gets scattered over five teams.”',
        ask: 'How do you respond to his concern?',
        model: '“Fair point: the speciality must not disappear. In feature teams your knowledge is spread out, but you can keep a community where the image processing people discuss standards and hard problems together. What changes is that a customer request no longer waits three weeks in your queue. Shall we look together at how much of your work is now waiting on other teams?”',
        rubric: [
          'Takes the concern about specialism seriously',
          'Offers a concrete way to keep knowledge together',
          'Shows with data from practice what it delivers',
        ],
        pushback: {
          lines: [
            '“A web developer doing image processing? That means a loss of quality.”',
            '“My people want to sit together. That’s also why they work here.”',
          ],
          model: '“Not everyone has to be able to do everything. Each team has one or two image processing people, and they teach the rest of the team enough to help. And sitting together is valuable, I don’t want to skip over that. Let’s try it with one team first and see together what it does to quality.”',
          rubric: [
            'Corrects the misunderstanding that everyone must do everything',
            'Acknowledges the social side of his concern',
            'Proposes a small, reversible trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what LeSS is and how it differs from SAFe.',
      terms: [
        { term: 'LeSS', def: 'Large-Scale Scrum by Craig Larman and Bas Vodde: Scrum for up to eight teams on one product, with one Product Owner, backlog and sprint.' },
        { term: 'Sprint Planning One', def: 'First part of sprint planning in LeSS: members of all teams divide the backlog items together with the Product Owner.' },
        { term: 'Overall Retrospective', def: 'Improvement session for the whole system in LeSS, at most 45 minutes per week of sprint.' },
        { term: 'Feature teams', def: 'Teams that build a customer function from start to finish, through all technical layers.' },
        { term: 'Component team', def: 'Team that builds one technical part, such as the database; every customer function then touches several teams.' },
        { term: 'LeSS Huge', def: 'LeSS for more than eight teams, with requirement areas and an Area Product Owner per area.' },
      ],
    },
    {
      id: 'pm.scaled.nexus',
      gist: 'Nexus is Scrum with about three to nine teams; the Nexus Integration Team makes sure there is one usable Integrated Increment every sprint.',
      title: 'Nexus: Scrum with an integration team',
      pre: [
        {
          q: 'Four Scrum teams each deliver their own working piece, but when merged the whole does not work. What is missing?',
          options: ['Someone accountable for one integrated result', 'More teams, so the work gets done faster', 'Longer sprints of six weeks, so there is time at the end to merge', 'A stricter Scrum Master in each separate team'],
          answer: 'Someone accountable for one integrated result',
          why: 'That is the core problem Nexus tackles: integration. For it Nexus has a separate team that watches the integrated result.',
        },
      ],
      teach: [
        'According to the Nexus Guide, a Nexus is a group of approximately three to nine Scrum teams that together deliver one product. It was developed by Ken Schwaber, one of the creators of Scrum, and Scrum.org; the current guide is from January 2021.\n\nNexus stays close to ordinary Scrum. There is one Product Owner and one Product Backlog, and all teams work in the same sprint.',
        'New is the Nexus Integration Team: the Product Owner, a Scrum Master and one or more members, often experienced developers from the teams. It is accountable for the Nexus delivering a usable Integrated Increment every sprint: one working whole of what all teams made together.\n\nThe team does not necessarily do the integration work itself, but makes sure it happens: tools, agreements, coaching.',
        'Nexus adds a few events. In Cross-Team Refinement the teams refine the work together and look for dependencies before they surface in the sprint. Nexus Sprint Planning aligns the work of all teams.\n\nIn the Nexus Daily Scrum representatives of the teams look at the integrated result and at new dependencies. Each team’s ordinary Daily Scrum stays.',
        'According to the guide, the Nexus Sprint Review replaces the separate team reviews: you show one whole, not four separate pieces. There is also a Nexus Sprint Retrospective.\n\nThe artefacts include the Nexus Sprint Goal, one goal for all teams together, and the Nexus Sprint Backlog, which shows which work of which team depends on what.',
        'How do you choose? Nexus is the smallest step from Scrum: few new roles. LeSS asks for more organisational change, such as feature teams. SAFe has the most structure above the teams, with portfolio and budgets.\n\nFor you as a Lean consultant: the integration team resembles a final inspection that does not inspect itself, but makes sure every step builds quality in. A sharp question: “When did you last see everything work together?”',
      ],
      example: {
        kind: 'worked',
        text: 'A maker of palletising robots has 4 Scrum teams on one control system, with 2-week sprints. Until now they merge everything once a quarter. A quarter is about 13 weeks, so about 6 sprints of work that only then run together for the first time.\n\nWith Nexus: an Integrated Increment every sprint. In Cross-Team Refinement it turns out that team 2 is building a new safety function for which team 4 needs a screen. That now goes into the planning instead of into week 12.\n\nThe Nexus Integration Team consists of the Product Owner, a Scrum Master and 2 experienced developers: 4 people.',
      },
      said: 'What you hear from a tester: “All four teams say their part is done. But the machine still won’t start.”',
      recall: [
        {
          q: 'A company integrates all work once every 12 weeks. Sprints last 2 weeks. How many sprints of work run together for the first time at each integration?',
          number: 6,
          tolerance: 0.5,
          unit: 'sprints',
          why: '12 / 2 = 6 sprints. The more work comes together at once, the harder it is to find what does not fit.',
        },
        {
          q: 'How many Scrum teams does a Nexus have according to the Nexus Guide?',
          options: ['Exactly two teams', 'Ten to twenty, if the product is large', 'Approximately three to nine', 'An unlimited number of teams'],
          answer: 'Approximately three to nine',
          why: 'The guide names approximately three to nine Scrum teams that together deliver one product.',
        },
        {
          q: 'What is the Nexus Integration Team accountable for?',
          options: ['Writing all the teams’ code itself', 'A usable Integrated Increment every sprint', 'The budget and staffing of the teams', 'Recruiting and selecting new developers for the teams'],
          answer: 'A usable Integrated Increment every sprint',
          why: 'The team makes sure everything works together every sprint. It does not have to do the integration work itself, but makes sure it happens.',
        },
        {
          q: 'What happens to the Sprint Reviews of the individual teams in Nexus?',
          options: ['Each team holds one, plus a joint one', 'They lapse without anything taking their place', 'They are held once a quarter', 'They are replaced by the Nexus Sprint Review'],
          answer: 'They are replaced by the Nexus Sprint Review',
          why: 'You show one integrated whole to the stakeholders, not separate parts per team.',
        },
      ],
      situation: {
        scene: 'A maker of mixing systems has four Scrum teams that each hold fine sprint reviews. Still, the integration test fails every three months. The development manager asks whether SAFe is the solution.',
        ask: 'What do you advise?',
        model: '“The problem I see is integration, not planning or portfolio. With four teams you can start with a lighter approach, such as Nexus: one Product Owner, one backlog, and a small integration team that makes sure everything runs together every sprint. One joint review of the whole instead of four separate ones. If that works and you grow, you can always add more structure.”',
        rubric: [
          'Names the real problem: integration',
          'Chooses an approach that fits four teams',
          'Keeps expanding later open',
        ],
        pushback: {
          lines: [
            '“Integrate every sprint? Our test rig is only free once a month.”',
            '“I’d rather have one well-known framework that the board already knows.”',
          ],
          model: '“Then that test rig is your bottleneck, and that is good to know. Perhaps part of it can be done with simulation, and the rest at fixed moments. And if the board knows SAFe, you can also keep Essential SAFe small. My point is: solve the integration first, the label matters less.”',
          rubric: [
            'Recognises the test rig as the bottleneck and looks for a solution',
            'Is flexible about the label without letting go of the problem',
            'Keeps the focus on integration',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what Nexus adds to ordinary Scrum.',
      terms: [
        { term: 'Nexus', def: 'Framework by Ken Schwaber and Scrum.org for approximately three to nine Scrum teams that together deliver one product.' },
        { term: 'Nexus Integration Team', def: 'Product Owner, Scrum Master and one or more members who make sure the Nexus delivers a usable Integrated Increment every sprint.' },
        { term: 'Integrated Increment', def: 'The integrated, working whole of what all teams of a Nexus made in the sprint.' },
        { term: 'Cross-Team Refinement', def: 'Event in Nexus where teams refine the work together and look for dependencies before they surface in the sprint.' },
        { term: 'Nexus Daily Scrum', def: 'Daily meeting of team representatives about the integrated result and new dependencies.' },
      ],
    },
    {
      id: 'pm.scaled.spotify',
      gist: 'The Spotify article describes a snapshot, not a framework; the problem lies in copying without understanding.',
      title: 'The ‘Spotify model’ and its pitfalls',
      pre: [
        {
          q: 'A management team has seen a video about Spotify and wants to call departments tribes and teams squads from now on. What is the biggest risk?',
          options: ['The names are too English for the shop floor', 'It is too expensive to introduce', 'Spotify may start a lawsuit because the names come from them', 'New names, while deciding and leading stay the same'],
          answer: 'New names, while deciding and leading stay the same',
          why: 'Even at Spotify the model was partly ambition. Copying without the underlying ideas mainly produces new words.',
        },
      ],
      teach: [
        'In October 2012 Henrik Kniberg and Anders Ivarsson wrote the article “Scaling Agile @ Spotify”. They described four building blocks. A squad is a small self-organising team with its own mission, such as the Android app. A tribe is a group of squads in a related area, according to the article smaller than about 100 people.\n\nThat limit comes from the Dunbar number: the idea that most people cannot keep a real relationship with more than roughly 100 to 150 people.',
        'A chapter is a group of people with the same discipline within a tribe, such as all testers; the chapter lead is their line manager. A guild is a voluntary community across the whole organisation, around a topic like test automation.\n\nThis creates a matrix organisation: you work daily in a squad, but your boss sits in your chapter.',
        'Important: the article itself opens with a disclaimer. They had not invented the model, and it was only a snapshot, “a journey in progress”. Agile coach Joakim Sundén later called it “part ambition, part approximation”.\n\nStill it was copied worldwide, often as a ready-made framework. That is how the “Spotify model” arose, while Spotify itself never had such a framework.',
        'In 2020 former employee Jeremiah Lee described the pitfalls in “Spotify’s Failed #SquadGoals”. The matrix made it unclear who was accountable for delivery: chapter leads had people under them, but no accountability for what the squad delivered. Product managers lacked an equal partner on the technical side.\n\nAnd a lot of autonomy without agreements on collaboration between squads led to less alignment. Collaboration was assumed, not taught.',
        'What remains useful: small teams with a clear mission, knowledge communities across teams, and the emphasis on culture over rules. The problem is copying without understanding.\n\nFor you as a Lean consultant that is familiar: copying Toyota methods without the way of thinking does not work either. A sharp question: “Which problem do you want to solve, and how did Spotify solve it themselves, if they did at all?”',
      ],
      example: {
        kind: 'faded',
        text: 'A producer of building materials with 120 people in IT and engineering introduces “the Spotify model”. After half a year you see:\n\nThe four old departments are now called tribes, with the same managers. Teams are called squads, but still get their tasks from the department manager.\n\nChapter leads have been appointed, but nobody knows whether they or the tribe lead decide on priorities.\n\nThe guilds met twice and then stopped.',
        ask: 'What went wrong, and what would you tackle first?',
        reveal: 'Only the names changed: the same managers, the same way of handing out tasks. On top of that the matrix is unclear: nobody knows who decides on priorities, exactly the pitfall Jeremiah Lee described. Tackle first: for each squad a clear mission and one person who decides on priorities, and write down what the chapter lead does and does not do. Guilds are voluntary; that they stop is not bad, as long as there is a place to share professional knowledge.',
      },
      said: 'What you hear at the coffee machine: “I’m now in squad Delta of tribe North. But my boss is still Henk.”',
      recall: [
        {
          q: 'A tribe has 7 squads of 8 people each, plus a tribe lead and 3 chapter leads who are not in a squad. How many people does the tribe have?',
          number: 60,
          tolerance: 0.5,
          unit: 'people',
          why: '7 × 8 = 56, plus 1 + 3 = 4: 60 people. Well under the limit of about 100 from the article.',
        },
        {
          q: 'What is a chapter in the article about Spotify?',
          options: ['Peers in one discipline within a tribe, with a line manager', 'A group of several squads working together in a related area', 'A voluntary community across the whole organisation', 'A small self-organising team with its own mission'],
          answer: 'Peers in one discipline within a tribe, with a line manager',
          why: 'Squad is the team, tribe the group of squads, chapter the discipline within the tribe and guild the voluntary community.',
        },
        {
          q: 'What does the disclaimer in Kniberg and Ivarsson’s 2012 article say?',
          options: ['That the model is mandatory for all teams at Spotify', 'That it only works for companies in music', 'Not invented by them, and only a snapshot', 'That it is an official and tested framework'],
          answer: 'Not invented by them, and only a snapshot',
          why: 'They called it “a journey in progress, not a journey completed”. It was never meant as a framework to copy.',
        },
        {
          q: 'Which pitfall did Jeremiah Lee describe in 2020?',
          options: ['Squads had grown too big to really work in a self-organising way', 'The matrix made it unclear who owned delivery', 'There were too few meetings between the squads', 'The guilds were mandatory and took too much time'],
          answer: 'The matrix made it unclear who owned delivery',
          why: 'Chapter leads had people under them but no accountability for what the squad delivered.',
        },
      ],
      situation: {
        scene: 'The IT director of a food manufacturer heard about Spotify at a conference and wants to introduce “squads and tribes” for his 90 people. He asks you to help roll out the plan.',
        ask: 'What do you say, without killing his enthusiasm?',
        model: '“Good that you want to change something. Before we choose names: which problem do you want to solve? If teams wait on each other too much, teams with their own mission help. If professional knowledge gets scattered, communities across teams help. But even Spotify called it partly ambition, and a former employee described how the matrix made it unclear who decided on delivery. Let’s use the ideas, not the label.”',
        rubric: [
          'Starts from the problem instead of the solution',
          'Links useful ideas to concrete problems',
          'Names the known pitfalls with a source, without preaching',
        ],
        pushback: {
          lines: [
            '“But it works at Spotify, doesn’t it? They’ve grown enormously.”',
            '“My people like those names. It gives energy.”',
          ],
          model: '“Spotify grew, but according to their own people the model did not work the way the video suggests, and they changed a lot. Names are fine, if they give energy. My only worry is that the names change and the way of deciding does not. Let’s write down per team who decides on priorities, and then they can be called whatever they like.”',
          rubric: [
            'Nuances the success story with what is actually known',
            'Allows the names, but focuses on the substance',
            'Proposes a concrete first step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the Spotify model is and why copying it is risky.',
      terms: [
        { term: 'Squad', def: 'Small self-organising team with its own mission, the basic unit in the article about Spotify.' },
        { term: 'Tribe', def: 'Group of squads in a related area, according to the article smaller than about 100 people.' },
        { term: 'Dunbar number', def: 'The idea that most people cannot keep a real relationship with more than roughly 100 to 150 people.' },
        { term: 'Chapter', def: 'Group of people with the same discipline within a tribe; the chapter lead is their line manager.' },
        { term: 'Guild', def: 'Voluntary community across the whole organisation around a topic, such as test automation.' },
        { term: 'Matrix organisation', def: 'Organisation in which you work daily for one team and have a boss in another line.' },
      ],
    },
    {
      id: 'pm.scaled.critique',
      gist: 'The evidence for SAFe is thin and any framework can become a cargo cult; judge by what you see, not by the forms.',
      title: 'Criticism of SAFe, fairly weighed',
      pre: [
        {
          q: 'An agile coach says: “SAFe is just waterfall in an agile coat.” What is the best response from an adviser?',
          options: ['Agree with him: SAFe is always a bad idea', 'Ask what he sees that tells him so, and check it here', 'Contradict him: SAFe always works if you do it right', 'Avoid the subject to keep the atmosphere good'],
          answer: 'Ask what he sees that tells him so, and check it here',
          why: 'The criticism of SAFe has real points, but whether they apply depends on how it was introduced. Look for the evidence in the organisation itself.',
        },
      ],
      teach: [
        'Criticism of SAFe is as old as SAFe. In 2013 Ken Schwaber, co-creator of Scrum, wrote a blog titled “unSAFe at any speed”. He compared SAFe with the Rational Unified Process, a heavy software process from the 1990s. InfoQ noted that the critics themselves had not taken SAFe training.\n\nIn 2018 Martin Fowler, one of the authors of the Agile Manifesto, spoke about the Agile Industrial Complex: an industry that imposes methods on people instead of letting teams choose themselves.',
        'The most heard points: SAFe is big and adds many roles above the teams. It is often introduced top-down, which clashes with the agile idea of self-management. PI Planning can become a mini-waterfall if the ten-week plan is treated as a promise.\n\nAnd there is a large certification business behind it, which critics see as a conflict of interest: whoever sells the framework also judges whether it works.',
        'The honest other side: in large organisations with many dependencies, often with hardware, regulation and suppliers, a fixed cadence and joint planning really help. SAFe gives managers a clear role, which makes adoption easier than approaches that mostly think managers away.\n\nThe evidence is thin, though. A 2018 literature review by Putta, Paasivaara and Lassenius found mainly positive experiences, but many sources were case studies from SAFe parties themselves.',
        'Two ideas help to look beyond the SAFe-or-not debate. Conway’s law, from Melvin Conway in 1968: organisations design systems that copy the communication structure of the organisation. So scaling is also about how you divide teams.\n\nAnd descaling, the idea behind LeSS: first reduce the dependencies, with feature teams and a simpler architecture, before you add coordination. Less to coordinate beats coordinating better.',
        'The biggest pitfall is a cargo cult: copying the forms, such as boards, events and titles, without the mechanism behind them. That can happen with any framework.\n\nFor you as an adviser: judge on what you see. Do teams arrive at their own plan? Is something working integrated and shown every PI? Does the plan change when something is learned? A sharp question: “What did you learn last PI that changed the plan?”',
      ],
      example: {
        kind: 'faded',
        text: 'After a year you assess the SAFe rollout at a maker of lifts, with two trains. You see:\n\nPI Planning is held, but the features and dates are fixed in advance in an annual plan from the management team.\n\nThe confidence vote is always 4 or higher; whoever shows a 2 is spoken to by their manager afterwards.\n\nEvery PI a working, integrated system is shown on a test rig, and twice that led to a different order of features.',
        ask: 'Which points of criticism of SAFe apply here, and what does work?',
        reveal: 'The management team’s annual plan turns PI Planning into a formality: the mini-waterfall critics talk about. The confidence vote is no longer a real vote if a low vote has consequences; the plan is then imposed from above. What does work: showing an integrated system every PI, and changing the plan twice based on what was learned. Advice: keep that integration and demo, and give the teams real room in the plan, with safety to voice doubt.',
      },
      said: 'What you hear from a senior developer: “We have SAFe, so we’re agile. It says so in the annual report.”',
      recall: [
        {
          q: 'At a confidence vote 60 people vote. 54 vote 4 or 5, 6 vote 1 or 2. What percentage votes low (1 or 2)?',
          number: 10,
          tolerance: 0.5,
          unit: '%',
          why: '6 / 60 = 0.10 = 10%. Even with a high average, those six deserve a conversation: they often see a real risk.',
        },
        {
          q: 'What did Martin Fowler mean in 2018 by the Agile Industrial Complex?',
          options: ['A factory that produces according to agile principles', 'A partnership between universities and companies', 'A software package for large agile plans', 'An industry that imposes methods on people'],
          answer: 'An industry that imposes methods on people',
          why: 'Fowler called imposing methods a travesty: agile is precisely about teams choosing their own way of working.',
        },
        {
          q: 'What does Conway’s law say?',
          options: ['Systems copy the communication structure of the organisation', 'The more teams you add to a product, the faster it is finished', 'Every train must have between 50 and 125 people', 'Software is always delivered later than planned'],
          answer: 'Systems copy the communication structure of the organisation',
          why: 'That is why scaling is also about team design: component teams deliver a system with the same seams as the organisation.',
        },
        {
          q: 'Why is the evidence for SAFe thin according to the 2018 literature review?',
          options: ['Hardly any experiences with SAFe have been described', 'All described experiences are negative', 'Many sources come from SAFe parties themselves', 'SAFe is too new to research properly'],
          answer: 'Many sources come from SAFe parties themselves',
          why: 'The experiences were mainly positive, but whoever sells the framework is not an independent source.',
        },
      ],
      situation: {
        scene: 'You work at a maker of printing presses. In the steering committee an external agile coach says: “SAFe is waterfall in an agile coat, we should stop.” The RTE looks at you and says: “You’ve been through half a year of it. What do you think?”',
        ask: 'How do you give an honest, substantiated answer?',
        model: '“Both have a point. I see that the features are fixed in advance in the annual plan, and then PI Planning is mostly filling in: that is the mini-waterfall the coach means. But I also see that every ten weeks we have a working system on the test bench, which we did not have before. My proposal: don’t stop, but loosen the annual plan so teams can really plan. In two PIs we check whether the plan changes more often based on what we learn.”',
        rubric: [
          'Gives both sides a fair point, with observations',
          'Makes a concrete proposal instead of a verdict',
          'Agrees a measurable moment to evaluate',
        ],
        pushback: {
          lines: [
            '“You’re sitting on the fence. Just choose.”',
            '“You’re junior. The coach has twenty years of experience.”',
          ],
          model: '“I choose: continue, but adjust the annual plan. That is not doubt, that is what I see. And the coach has a lot of experience, I learn from that. My point is based on what happened here in the last six months, and anyone can check that in the PI plans and demos.”',
          rubric: [
            'Makes a clear choice when asked to',
            'Acknowledges the other’s experience without backing down',
            'Points to verifiable evidence',
          ],
        },
      },
      sayIt: 'Give in 60 seconds the two strongest points of criticism of SAFe and the two strongest arguments for it.',
      terms: [
        { term: 'Agile Industrial Complex', def: 'Martin Fowler’s term (2018) for an industry that imposes agile methods on people instead of letting teams choose.' },
        { term: 'Conway’s law', def: 'Organisations design systems that copy the communication structure of the organisation (Melvin Conway, 1968).' },
        { term: 'Descaling', def: 'First reducing dependencies, with feature teams and simpler architecture, before adding coordination.' },
        { term: 'Cargo cult', def: 'Copying the forms of a way of working, such as boards and titles, without the mechanism behind them.' },
      ],
    },
    {
      id: 'pm.scaled.stagegate',
      gist: 'Changes get more expensive as the design advances, so hardware plans more up front: gates for big investments, sprints within the stages.',
      film: 'pm.scaled.hybrid',
      title: 'Stage-gate and agile in manufacturing',
      pre: [
        {
          q: 'Why can you not change a new machine every two weeks as easily as an app?',
          options: ['Because machine builders simply work in old-fashioned ways', 'You can, it is only a matter of wanting to', 'Changing gets more expensive the further along you are', 'Because hardware has no real users to test with'],
          answer: 'Changing gets more expensive the further along you are',
          why: 'Changing a drawing costs little; changing a hardened mould or a certified product costs a lot. That is why hardware companies plan more up front.',
        },
      ],
      teach: [
        'Stage-gate is the classic way to develop new products, worked out by Robert G. Cooper from the 1980s onwards. The work runs in stages, such as scoping, business case, development, testing and launch.\n\nBetween the stages sits a gate: a decision moment where management chooses based on agreed deliverables. That is called a go/kill decision: continue, stop, hold or redo a stage.',
        'For hardware that is not old-fashioned but sensible. The cost of change rises the further along you are: changing a drawing in CAD (Computer Aided Design, the drawing software) costs a few hours, changing a hardened steel mould can cost tens of thousands of euros, and a change after delivery can mean a recall.\n\nOn top of that come long lead times for tooling and requirements like the CE marking (the European declaration that a product meets the safety requirements).',
        'Still, there is a lot of uncertainty within the stages: does the customer really want this, does the design work? That is where agile helps. Cooper described in 2016 and, with Sommer, in 2018 how companies place agile sprints inside the stages of stage-gate: Agile-Stage-Gate.\n\nThe sprints, short daily meetings, demos and retrospectives sit inside the stages; the gates stay for the big investment decisions. Cooper reports positive first results in a handful of companies, such as faster time to market, but also struggles. The evidence is still limited.',
        'What is “done” after a hardware sprint? Usually not a shippable product, but something you can test or show: a CAD model you walk through with a customer, a 3D-printed model, a test result from a prototype, a piece of control software on a test rig.\n\nThe question stays the same as in software: what did we learn these two weeks that we did not know before?',
        'For you as a Lean consultant: a gate resembles a quality gate, with the pitfall that it becomes a paperwork check. Then people check whether all documents are there, not whether the product works.\n\nA sharp question for a project team: “What must be proven at the next gate, and which sprint delivers that evidence?” If the answer is “the design file”, the gate has become a formality.',
      ],
      example: {
        kind: 'worked',
        text: 'A maker of industrial pumps is developing a new pump housing. A calculation with illustrative amounts for the same change, a different flange size:\n\nIn CAD, during design: 4 hours of engineering at 90 euros = 360 euros.\n\nAfter the first prototype: a new 3D-printed or milled prototype, about 3,000 euros.\n\nAfter the hardened mould: a mould modification of 35,000 euros and 6 weeks of delay.\n\nThe development stage takes 26 weeks. With 2-week sprints that is 26 / 2 = 13 sprints, 13 chances to find mistakes while a change still costs hundreds of euros instead of tens of thousands.',
      },
      said: 'What you hear from a mechanical engineer: “Agile is fine for software. I can’t have a casting mould made again every two weeks.”',
      recall: [
        {
          q: 'A development stage lasts 30 weeks. The team works in 2-week sprints. How many sprints is that?',
          number: 15,
          tolerance: 0.5,
          unit: 'sprints',
          why: '30 / 2 = 15 sprints, and so 15 moments to show what has been learned.',
        },
        {
          q: 'What happens at a gate in stage-gate?',
          options: ['Management chooses: continue, stop, hold or redo', 'The team celebrates finishing the stage with the department', 'The supplier receives the order for all parts', 'The customer signs the delivery contract and pays the first instalment'],
          answer: 'Management chooses: continue, stop, hold or redo',
          why: 'A gate is a go/kill decision. The deliverables on the table decide whether more is invested.',
        },
        {
          q: 'What is the core idea of Agile-Stage-Gate according to Cooper?',
          options: ['Abolish the gates and develop the whole product in two-week sprints', 'Only develop the software in an agile way', 'End every sprint with a gate', 'Sprints inside the stages, gates for the big investments'],
          answer: 'Sprints inside the stages, gates for the big investments',
          why: 'The sprints help with uncertainty within a stage; the gates stay for decisions like buying a mould or a production line.',
        },
        {
          q: 'Why do hardware companies plan more up front than software companies?',
          options: ['Out of habit, it has always been done that way', 'Changing gets ever more expensive as the design progresses', 'Because their customers change their minds much less often than in software', 'Because the law requires a complete plan in advance'],
          answer: 'Changing gets ever more expensive as the design progresses',
          why: 'After moulds, tooling and certification a change costs far more than in the design phase.',
        },
      ],
      situation: {
        scene: 'You are shadowing at a maker of kitchen equipment. The R&D manager wants to work agile, but the development director says: “We have a fine stage-gate process with five gates. Why would I throw that overboard?”',
        ask: 'How do you present the combination?',
        model: '“Don’t throw it overboard: the gates are exactly what is strong for the big decisions, like ordering a mould. What I propose sits inside the stages: working in two-week sprints, ending with something you can test or show a customer. Then at the next gate you have real evidence, instead of a file. Cooper, the creator of stage-gate, describes this himself as Agile-Stage-Gate.”',
        rubric: [
          'Confirms the value of the gates for big decisions',
          'Places agile inside the stages, with something testable per sprint',
          'Uses Cooper as a credible source',
        ],
        pushback: {
          lines: [
            '“My engineers don’t have time for a meeting every day.”',
            '“What do you show after two weeks? Half a pump housing?”',
          ],
          model: '“Fifteen minutes a day, standing, to see who is stuck on something. That often saves more time than it costs. And after two weeks you show a CAD model the customer walks through, or a printed part that fits the existing machine. Half a pump housing is information too, if it tells you the flange does not fit.”',
          rubric: [
            'Makes the daily meeting small and concrete',
            'Gives examples of what a hardware sprint delivers',
            'Shows that intermediate results give valuable learning',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why stage-gate makes sense in manufacturing, and what agile can add to it.',
      terms: [
        { term: 'Stage-gate', def: 'Product development in stages with a decision moment between each stage; worked out by Robert G. Cooper.' },
        { term: 'Gate', def: 'Decision moment between two stages where management chooses based on agreed deliverables.' },
        { term: 'Go/kill decision', def: 'The choice at a gate: continue, stop, hold or redo a stage.' },
        { term: 'Cost of change', def: 'What a change costs; rises steeply the further a hardware design is, especially after tooling and certification.' },
        { term: 'Agile-Stage-Gate', def: 'Cooper’s hybrid: agile sprints inside the stages of stage-gate, with the gates for big investments.' },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Plan back from SOP to find the design freeze; fix interfaces and long-lead items early, and keep the rest flexible.',
      film: 'pm.scaled.hybrid',
      title: 'Long lead times and backward planning',
      pre: [
        {
          q: 'A mould has a 14-week lead time. The team wants to keep that part’s design open for three more sprints. What do you need to know first?',
          options: ['When production starts, so you can calculate backwards', 'Who ultimately pays for the mould: R&D, purchasing or the production department', 'How many story points the team’s sprints achieve', 'Which colour and finish the part gets'],
          answer: 'When production starts, so you can calculate backwards',
          why: 'With long lead times you calculate backwards from the start of production. Then you know how much room there still is to learn.',
        },
      ],
      teach: [
        'A long-lead item is a part or tool with such a long lead time that it drives the whole schedule: an injection mould, a casting, a special motor, a chip. Lead times of 8 to 20 weeks for a mould are not unusual, but always ask the supplier.\n\nThe start date of series production is called SOP, start of production. That date is often fixed by a trade fair, a customer contract or a season.',
        'With long-lead items backward planning works: you calculate back from the SOP. SOP minus validation, minus trial runs and corrections, minus building the tool, minus ordering. What is left is the last moment to fix the design of that part.\n\nThat moment is the design freeze: after it the design of that part is fixed, and changes go through a formal change procedure (engineering change).',
        'This is where agile clashes with hardware. Sprints want to learn and adjust; long-lead items demand early decisions. The solution is not fixing everything early, but making a distinction.\n\nDecide early on the parts with long lead times, and keep the rest flexible. Fix the interfaces early, such as mounting points and connections, so the inside of a module can still change later.',
        'A second tool is set-based design, known from research on Toyota in the 1990s and also named in SAFe. You keep a few design options open at once and only eliminate them when there is enough knowledge, instead of choosing one design early and repairing it again and again.\n\nIn practice: first cheap aluminium trial moulds (soft tooling) for two variants, only then the hardened steel mould for the winner.',
        'What you often see: purchasing is not at the sprint planning or PI Planning, and only hears about a mould when the design is “almost done”. By then the lead time is already too long.\n\nPut long-lead items as fixed milestones on the planning board and invite purchasing. A sharp question in every hardware project: “Which part has the longest lead time, and in which week must its design be fixed at the latest?”',
      ],
      example: {
        kind: 'worked',
        text: 'A maker of electric bikes wants to start series production in week 40 (SOP). The battery housing is injection moulded.\n\nPlanning backwards from week 40:\nValidation of the first series: 4 weeks, so start by week 36.\nTrial runs and mould corrections: 3 weeks, so mould ready in week 33.\nMould building according to the quote: 14 weeks, so start in week 19.\nOrdering and approval: 1 week, so design freeze of the battery housing by week 18.\n\nCheck: 40 − 4 − 3 − 14 − 1 = 18. The team has until week 18 to improve the battery housing, while the rest of the bike stays flexible longer.',
      },
      said: 'What you hear from a buyer: “They want to order the mould next week. But the supplier is fully booked until after the summer.”',
      recall: [
        {
          q: 'SOP (start of series production) is in week 46. Validation takes 5 weeks, trial runs and corrections 3 weeks, mould building 16 weeks and ordering 1 week. In which week must the design freeze be at the latest?',
          number: 21,
          tolerance: 0.5,
          unit: 'week',
          why: '46 − 5 − 3 − 16 − 1 = 21. After week 21 the design of that part is fixed.',
        },
        {
          q: 'What is a long-lead item?',
          options: ['A part that lasts extra long in use', 'The longest user story in the team’s backlog', 'Something with a lead time so long it drives the schedule', 'An experienced project lead who runs the whole project from start to finish'],
          answer: 'Something with a lead time so long it drives the schedule',
          why: 'Think of moulds, castings and special motors. Their lead time decides when the design must be fixed.',
        },
        {
          q: 'What is set-based design?',
          options: ['A fixed set of parts that recurs in all products', 'Fixing the design in one go, as early as possible, to save cost', 'Designing in fixed sets of two weeks', 'Keeping several options open until there is enough knowledge'],
          answer: 'Keeping several options open until there is enough knowledge',
          why: 'That way you avoid choosing one design early and having to repair it again and again. Known from research on Toyota.',
        },
        {
          q: 'How do you combine sprints with parts that have a long lead time?',
          options: ['Fix all parts definitively in the first sprint, to be safe', 'Interfaces and long-lead items early, the rest flexible', 'Only order long-lead items at the end', 'Use no sprints at all in hardware'],
          answer: 'Interfaces and long-lead items early, the rest flexible',
          why: 'That way you only fix what must be fixed, and there is room to learn on the parts that can change later.',
        },
      ],
      situation: {
        scene: 'At a maker of coffee machines the development team works in sprints. In the sprint review you hear the water tank will be improved “for a few more sprints”. The tank is injection moulded, the SOP is 30 weeks away, and nobody has spoken to purchasing.',
        ask: 'What do you say in the review?',
        model: '“May I ask something about the tank? It is injection moulded, and a mould can easily take 14 weeks or more. With the SOP 30 weeks away, plus validation and trial runs, I think we need to fix the design within a few weeks. Can we calculate backwards with purchasing this week when it has to be at the latest, and put that on the board as a milestone?”',
        rubric: [
          'Brings it as a question, not a reproach',
          'Calculates roughly backwards with lead time and SOP',
          'Proposes a concrete action with purchasing and a milestone',
        ],
        pushback: {
          lines: [
            '“We’re agile. We don’t fix things early.”',
            '“The design isn’t good enough yet. If we fix it now, we’ll get complaints.”',
          ],
          model: '“Agile also means deciding at the last responsible moment, and we can calculate that moment. If the design is not good enough yet, we can test two variants in a cheap trial mould before the steel mould is ordered. Then you still learn, without missing the SOP.”',
          rubric: [
            'Reframes agile as deciding at the last responsible moment',
            'Offers set-based design as an alternative',
            'Keeps the SOP as a hard limit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you plan backwards from the SOP, with an example of a mould.',
      terms: [
        { term: 'Long-lead item', def: 'Part or tool with such a long lead time that it drives the schedule, such as a mould or casting.' },
        { term: 'SOP', def: 'Start of production: the start date of series production.' },
        { term: 'Backward planning', def: 'Calculating back from a fixed end date when each step must start at the latest.' },
        { term: 'Design freeze', def: 'Moment after which the design of a part is fixed; changes then go through a formal procedure.' },
        { term: 'Set-based design', def: 'Keeping a few design options open at once and only eliminating them when there is enough knowledge.' },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integrate hardware and software as often as is economically sensible: with integration at the end, problems pile up.',
      title: 'Integration points: hardware and software together',
      pre: [
        {
          q: 'A software team delivers new control software every two weeks, but the real machine is only ready in four months. How do you test the software as a system in the meantime?',
          options: ['Against a simulated machine on a computer', 'Not at all: wait until the real machine is ready in four months', 'Only on paper, with a code review', 'At the customer, on their existing machine'],
          answer: 'Against a simulated machine on a computer',
          why: 'With simulation, such as hardware-in-the-loop, you can integrate and test software every sprint, even when the real machine is not there yet.',
        },
      ],
      teach: [
        'An integration point is a moment when mechanics, electronics and software come together and are tested as one system. In software you ideally integrate daily. In hardware physical prototypes are expensive, so you plan those moments deliberately.\n\nSAFe says roughly: integrate as often as is economically sensible. The more often, the earlier you find out something does not fit; but every physical round costs money and time.',
        'Many companies work with fixed prototype rounds. In the automotive supply industry A, B and C samples are common: an A sample tests the function, a B sample is close to the final design, often from early tooling, a C sample comes from production tooling. Some add a D sample from the full series process; definitions differ per company.\n\nEach prototype round is a natural integration point, and often also a gate.',
        'Between the physical rounds you can do virtual integration: testing with models instead of real parts. Examples are simulation of mechanics, a digital twin (a model that behaves like the real machine) and hardware-in-the-loop.\n\nWith hardware-in-the-loop the real controller, for example a PLC, runs against a simulated machine on a computer. That way the software team can integrate every sprint without a machine.',
        'In SAFe the train shows a System Demo at the end of each iteration: the integrated system, not separate pieces per team. In hardware that is partly simulated, and physical at fixed moments.\n\nA practical choice is to align the PI cadence with the prototype rounds: every PI ends with a physical integration on a test rig.',
        'The biggest pitfall is integration at the end: all teams build separately, and only in the last months does everything come together. Then problems pile up, just like with big batches in the factory: the bigger the batch, the later you see defects.\n\nA sharp question for a machine builder: “When did the controls and the mechanics last run together, and what did you learn from it?”',
      ],
      example: {
        kind: 'faded',
        text: 'A maker of packing machines develops a new machine in 12 months, with 2-week sprints. There are 3 physical prototype rounds planned: in months 4, 8 and 11.\n\nSo far software is only tested on the prototypes. That is 3 integration points in 12 months, on average 1 per 4 months.\n\nAt the first prototype it turns out that the software drives the servo motors (precisely controlled electric motors) in a different order than the mechanics expects. That costs 5 weeks of repair.',
        ask: 'How would you increase the number of integration points without building more prototypes?',
        reveal: 'With virtual integration between the rounds. A hardware-in-the-loop set-up lets the real controller run against a simulation of the machine every sprint: 12 months is about 26 sprints, so about 26 integration points instead of 3. A sequence error like the one with the servo motors then surfaces in week 2 or 4, not in month 4. The physical rounds remain necessary for what a simulation does not show, such as vibration and wear.',
      },
      said: 'What you hear from a controls engineer: “Everything works on my laptop. But I won’t see the machine until March.”',
      recall: [
        {
          q: 'A project lasts 10 months, about 44 weeks, with 2-week sprints. If every sprint ends with a virtual integration, how many integration points is that?',
          number: 22,
          tolerance: 0.5,
          unit: 'integration points',
          why: '44 / 2 = 22 sprints, and so 22 virtual integration points, next to the physical prototype rounds.',
        },
        {
          q: 'What is hardware-in-the-loop?',
          options: ['A prototype with loose cables on a test bench', 'Testing at the customer on their own machine', 'Real controller against a simulated machine', 'Running the hardware in a loop until it breaks'],
          answer: 'Real controller against a simulated machine',
          why: 'That way you can test control software as a system every sprint, even when the real machine is not there yet.',
        },
        {
          q: 'What does a train show in the System Demo in SAFe?',
          options: ['Only the work of the team that is furthest along', 'A presentation with the plan for the next PI', 'The outcome of a customer satisfaction survey', 'The integrated system, not separate pieces'],
          answer: 'The integrated system, not separate pieces',
          why: 'The System Demo shows what all teams built together. In hardware it is partly simulated.',
        },
        {
          q: 'Why is integration at the end risky?',
          options: ['Problems pile up and surface only late', 'Documentation gets more expensive when everything comes at once', 'It is forbidden under the rules of the CE marking', 'There is then no time left for a closing party'],
          answer: 'Problems pile up and surface only late',
          why: 'The bigger the batch, the later you see defects. Small, frequent integration brings defects to the surface early.',
        },
      ],
      situation: {
        scene: 'You are shadowing at a maker of slicing machines for the food industry. Three software teams work in sprints, but mechanics only delivers the first prototype in five months. The project lead says: “Until then the software teams can only test their own bit.”',
        ask: 'What do you propose?',
        model: '“Can we integrate earlier without a machine? With a simulation of the axes and sensors, the real controller can run against a virtual machine every sprint. Then we see sequence and timing errors in the first weeks. The prototype in five months stays necessary for vibration and real load, but by then the silly mistakes are out.”',
        rubric: [
          'Proposes virtual integration',
          'Names what it finds early',
          'Acknowledges what only the physical prototype shows',
        ],
        pushback: {
          lines: [
            '“Building a simulation like that also costs time and money. Who is going to do it?”',
            '“A simulation is never like the real machine. Then we test the wrong thing.”',
          ],
          model: '“True, so start small: only the axes and the main sensors, not the whole machine. Compare that cost with the five weeks of repair the previous project lost after the first prototype. And the simulation does not have to be perfect: it has to find the errors we now only see after five months.”',
          rubric: [
            'Proposes a small first version',
            'Compares with the cost of late defects',
            'Makes clear what the simulation must and need not do',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what an integration point is and how you integrate more often without more prototypes.',
      terms: [
        { term: 'Integration point', def: 'Moment when mechanics, electronics and software come together and are tested as one system.' },
        { term: 'Prototype rounds', def: 'Fixed rounds of physical prototypes, such as A, B and C samples, each with a different purpose.' },
        { term: 'Virtual integration', def: 'Testing the system with models and simulations instead of real parts.' },
        { term: 'Hardware-in-the-loop', def: 'The real controller runs against a simulated machine on a computer, so you can test without a machine.' },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'A hybrid works when the gate asks what is proven, not whether the documents exist; otherwise it becomes Water-Scrum-Fall.',
      title: 'Setting up and steering a hybrid approach',
      pre: [
        {
          q: 'A company works in sprints, but all requirements, the budget and the delivery date are fixed in advance, and after the sprints comes a long test phase. What do you call that?',
          options: ['Pure agile, because the teams simply work in two-week sprints', 'Lean Startup with a fixed budget', 'Water-Scrum-Fall: agile between waterfall before and after', 'Kanban with a fixed end date'],
          answer: 'Water-Scrum-Fall: agile between waterfall before and after',
          why: 'A common hybrid in which the teams work agile, but the decisions at the start and end do not.',
        },
      ],
      teach: [
        'In a good hybrid, gates stay for big investment decisions, such as a mould, a production line or a certification. Within the stages, teams work in sprints or PIs.\n\nWhat changes are the gate criteria: no longer “are all documents there”, but “what has been proven”. Test results, customer reactions to prototypes, and which risks are gone. Cooper also describes more flexible gates, such as a conditional go: continue, on condition that something is still demonstrated before a set moment.',
        'The biggest pitfall is called Water-Scrum-Fall, a term from Dave West of research firm Forrester in 2011: agile in the middle, but requirements and budget fixed in advance and a long test and delivery phase after.\n\nThe teams feel agile, but they cannot change anything that matters. What they learn in the sprints has no influence on the decisions.',
        'Rolling wave planning helps: plan the near term in detail and the far term coarsely, and refine at every PI. The fixed points, such as gates, SOP and long-lead items, are milestones on the board; the rest is planned in waves.\n\nThat way a PI Planning can plan the next ten weeks in detail, while the gate in five months is only in view as a milestone with criteria.',
        'Make the roles clear. Who decides the order of work within a stage: the Product Owner or the project lead? Who decides at the gate? Often that is a steering committee with the Business Owners.\n\nMeasure what counts: not the percentage of documents completed, but the number of risks retired, tests passed and customer reactions. Ask at every gate: which risks are still open, and which sprint will tackle them?',
        'Not every project needs a hybrid. A known product in a new size, with little uncertainty, can do fine with a classic plan. Pure software without hardware can be fully agile. The hybrid fits where there is uncertainty and expensive irreversible decisions.\n\nA sharp question for a steering committee: “Which decision does this gate make that we could not also have made in a sprint review?” If the answer is “none”, the gate can go or be lighter.',
      ],
      example: {
        kind: 'faded',
        text: 'A maker of hospital beds has worked with sprints inside stage-gate for a year. You review the process:\n\nGate 3, before the moulds are ordered, has a checklist of 42 documents. On average it takes 5 weeks to complete them.\n\nThe sprint reviews show progress every two weeks, but the outcomes are not used at the gate.\n\nAt the last gate it turned out in the test phase that the control buttons did not work with gloves on. A nurse had already seen that in sprint 6, but it was nowhere in the gate documents.',
        ask: 'What would you change about gate 3 and about the link between sprints and gates?',
        reveal: 'Gate 3 measures completeness of documents instead of evidence. Proposal: criteria on what must be proven before the mould is ordered, such as test results, customer reactions and open risks, and limit the documents to what is legally required for medical certification. The sprint reviews become the source of evidence: a finding like the nurse’s goes on a risk list that must be discussed at the gate. That turns Water-Scrum-Fall into a real hybrid.',
      },
      said: 'What you hear from a project lead: “We do sprints, and after every sprint I fill in more of the gate file. Nobody reads the sprint reviews.”',
      recall: [
        {
          q: 'A gate checklist has 42 documents. After a redesign 14 remain that are legally required or needed for the decision. By what percentage does the number of documents fall?',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          why: '42 − 14 = 28 fewer documents. 28 / 42 = 0.667 = 66.7%.',
        },
        {
          q: 'What is Water-Scrum-Fall?',
          options: ['A new version of Scrum from 2020', 'An approach in which all gates have been abolished', 'A method for water management in factories', 'Agile in the middle, waterfall before and after'],
          answer: 'Agile in the middle, waterfall before and after',
          why: 'The term is from Dave West of Forrester. Teams work agile, but what they learn has no influence on the decisions.',
        },
        {
          q: 'What does rolling wave planning mean?',
          options: ['Plan everything in advance to the day and then monitor it strictly', 'Near term in detail, far term coarse, refine every PI', 'Make no plan and look per sprint', 'Make a completely new plan every week'],
          answer: 'Near term in detail, far term coarse, refine every PI',
          why: 'That way you combine fixed milestones, such as gates and SOP, with room to learn in the rest of the plan.',
        },
        {
          q: 'When does a hybrid approach make the most sense?',
          options: ['With uncertainty and expensive irreversible decisions', 'Always, on every project', 'With a known product that only comes in a new size, with little risk', 'With pure software without hardware'],
          answer: 'With uncertainty and expensive irreversible decisions',
          why: 'Uncertainty calls for sprints; expensive irreversible decisions call for gates. If one of the two is missing, a simpler approach will do.',
        },
      ],
      situation: {
        scene: 'You are presenting your analysis of their hybrid process at a maker of charging stations. The R&D director asks: “You say our gates have become paperwork. But I must be able to decide before we put a million into tooling, mustn’t I?”',
        ask: 'How do you answer him?',
        model: '“Absolutely, that decision must stay, and with you. My proposal is that at that gate you don’t get 42 documents, but answers to three questions: what has been proven with tests and customers, which risks are still open, and what does it cost if we wait? The evidence comes from the sprint reviews, which already exist. Then you decide on better information, and faster.”',
        rubric: [
          'Confirms that the investment decision stays, with him',
          'Proposes evidence-based gate criteria',
          'Links the gate to the sprint reviews as the source',
        ],
        pushback: {
          lines: [
            '“Those documents are there for a reason. An auditor wants to see them.”',
            '“Three questions sounds too simple for a million.”',
          ],
          model: '“What is legally or audit-required stays. I propose dropping the rest: those documents are now mainly made for the gate and never read again. And the three questions are simple, the answers are not: the real work of the teams is behind them, with test data. Better three good answers than 42 documents nobody reads.”',
          rubric: [
            'Keeps what is legally required',
            'Shows that simple questions demand deep evidence',
            'Names the waste of unread documents',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you combine stage-gate and agile without falling into Water-Scrum-Fall.',
      terms: [
        { term: 'Gate criteria', def: 'What must be on the table at a gate to decide; in a good hybrid evidence, not just documents.' },
        { term: 'Conditional go', def: 'Continuing at a gate, on condition that something is still demonstrated before a set moment.' },
        { term: 'Water-Scrum-Fall', def: 'Agile in the middle, but requirements and budget fixed in advance and a long test and delivery phase after (Dave West, Forrester, 2011).' },
        { term: 'Rolling wave planning', def: 'Planning the near term in detail, the far term coarsely, and refining at every planning round.' },
      ],
    },
  ],
};
