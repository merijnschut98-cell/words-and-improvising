// Test bank pm.measure (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      "id": "b1",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Look through the lens of waste (muda), in Lean: work that takes time or money and adds nothing the customer pays for."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "In Lean, ___ is work that takes time or money and adds nothing the customer pays for.",
      "accept": [
        "waste",
        "muda"
      ],
      "choices": [
        "waste",
        "lead time",
        "throughput",
        "scope",
        "baseline"
      ],
      "why": "Waste, in Lean called muda, is work that takes time or money and adds nothing the customer pays for. Lead time and throughput are measures of flow, not kinds of waste."
    },
    {
      "id": "b2",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "In an office these look like this: a file passed between five people, a pile of open requests, searching for a document, a request lying in an inbox, a report nobody reads, the same data typed into two systems, a form sent back for a missing field, a planner’s idea nobody asks for."
      },
      "kind": "match",
      "q": "Match each office example to the waste it shows.",
      "pairs": [
        [
          "A file passed between five people",
          "Transport"
        ],
        [
          "A pile of open requests",
          "Inventory"
        ],
        [
          "A request lying in an inbox",
          "Waiting"
        ],
        [
          "A form sent back for a missing field",
          "Defects"
        ]
      ],
      "why": "Moving a file around is transport, a pile of open requests is inventory, a request lying still is waiting and a form that comes back is a defect."
    },
    {
      "id": "b3",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Procedures show the process as it should run; the walk shows how it runs."
      },
      "q": "A colleague says the written procedure is enough to know how a request is handled. What does walking one real item show that the procedure does not?",
      "options": [
        "The responsibilities of the departments as the procedure describes them",
        "How it really runs, with the waits and rework the procedure leaves out",
        "The improvements the team will choose in the Improve phase",
        "The average lead time of the process over the last year"
      ],
      "answer": "How it really runs, with the waits and rework the procedure leaves out",
      "why": "A procedure shows how the process should run, the walk shows how it runs. The improvements come in Improve, and a yearly average says nothing about the waits behind it."
    },
    {
      "id": "b4",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Lead time is the elapsed time from start to end, waiting included."
      },
      "q": "A claim passes four steps with process times of 10, 25, 5 and 20 minutes. It waits 30, 90 and 55 minutes between the steps. Which statement about its lead time is right?",
      "options": [
        "Lead time 235 minutes, of which 175 are work and 60 waiting",
        "Lead time 235 minutes, of which 60 are work and 175 waiting",
        "Lead time 60 minutes, because waiting is not part of the claim",
        "Lead time 175 minutes, because the steps overlap with the waits"
      ],
      "answer": "Lead time 235 minutes, of which 60 are work and 175 waiting",
      "why": "Lead time runs from start to end, waiting included: 60 minutes of work (10 + 25 + 5 + 20) plus 175 minutes of waiting (30 + 90 + 55) is 235 minutes. Only a quarter of it is work, which is typical."
    },
    {
      "id": "b5",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "From the walk you draw a swimlane map: one lane per person or department, a box per step and arrows for the hand-offs."
      },
      "kind": "order",
      "q": "Put the steps of building a process map with times in the right order.",
      "items": [
        "Walk one real item from the first to the last step",
        "Draw the swimlane map on paper with the people who do the work",
        "Add process time, waiting time and %C&A under each box",
        "Add up the lead time and the process time"
      ],
      "why": "You walk first, then draw the map with the people who do the work, then add the data under each box. The totals come last, because they are sums of those numbers."
    },
    {
      "id": "b6",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "The number of hand-offs, because each one is a chance to wait or to lose something."
      },
      "kind": "all",
      "q": "Which numbers do you add under each box of the map? Tick all that apply.",
      "options": [
        "Process time",
        "Waiting time before the next step",
        "The number of hand-offs",
        "% complete and accurate",
        "The target time from the procedure",
        "The name of the slowest employee at the step"
      ],
      "answers": [
        "Process time",
        "Waiting time before the next step",
        "The number of hand-offs",
        "% complete and accurate"
      ],
      "why": "Under each box go process time, waiting time, the hand-offs and the %C&A. A target time shows how it should run, and a name turns the map into a verdict on a person."
    },
    {
      "id": "b7",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Pick the lightest map that answers the question of the charter: a VSM costs days, a swimlane map hours."
      },
      "kind": "best",
      "q": "The steering group meets in three days and wants to see, for one request family, who does what, where work crosses a border and the times per step. Which map is the best choice?",
      "options": [
        "A SIPOC of the whole process, because it fits on one page",
        "A swimlane map with times from timed items, drawn with the people who do the work",
        "A value stream map with the flow of information, because it shows the most",
        "A list of the steps per request family from the procedure, with the target times"
      ],
      "answer": "A swimlane map with times from timed items, drawn with the people who do the work",
      "close": "A value stream map with the flow of information, because it shows the most",
      "why": "A swimlane map answers the question in hours, not days. The value stream map is close and wins when the flow of information between systems is part of the problem and there is time for days of mapping."
    },
    {
      "id": "b8",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Volume times lead time shows where customers wait most."
      },
      "q": "Family D has 520 requests a year with a lead time of 14 working days. How many request-days of customer waiting does that represent?",
      "number": 7280,
      "tolerance": 10,
      "unit": "request-days",
      "why": "520 × 14 = 7,280 request-days. Compare that figure across families to see where customers wait most.",
      "hint": "Multiply the volume by the lead time."
    },
    {
      "id": "b9",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Ask each owner: “Who works this step and has seen this map?” and “Whose number is this waiting time?” Corrections you accept make the map stronger."
      },
      "q": "The design manager says your map is unfair and that his lane is not slow, but he shows no data. Which response keeps the map strongest?",
      "options": [
        "Take the waiting out of his lane until Analyse has found the cause",
        "Show the map to the sponsor first, because the sponsor decides",
        "Accept the corrections he can show with data, and keep the rest",
        "Rename his lane to shared, so that nobody is singled out"
      ],
      "answer": "Accept the corrections he can show with data, and keep the rest",
      "why": "A correction that can be shown with data makes the map stronger and gives him a say. Taking the wait out hides it, going to the sponsor first removes his say and renaming only hides who waits."
    },
    {
      "id": "b10",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Use the map as the tollgate agreement of Measure: sponsor and lane owners sign that this is how the process runs now."
      },
      "kind": "all",
      "q": "What goes on the page that sponsor and lane owners sign at the Measure tollgate? Tick all that apply.",
      "options": [
        "The map of the current process",
        "What the map leaves out",
        "The signatures of sponsor and lane owners",
        "The improvements the team will make",
        "A ranking of the lanes by waiting time",
        "The solution the sponsor prefers"
      ],
      "answers": [
        "The map of the current process",
        "What the map leaves out",
        "The signatures of sponsor and lane owners"
      ],
      "why": "The signature is agreement on the starting point: the map, what it leaves out and who signed. Improvements belong to Analyse and Improve, and a ranking of lanes turns the map into blame."
    },
    {
      "id": "b11",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Measure finds out what today’s value really is: the baseline, the current value of the project metric, measured before you change anything."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The ___ is the current value of the project metric, measured before you change anything.",
      "accept": [
        "baseline"
      ],
      "choices": [
        "baseline",
        "target",
        "median",
        "charter",
        "scope"
      ],
      "why": "The baseline is the current value of the project metric, measured before any change. The target is where the charter wants it to go."
    },
    {
      "id": "b12",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Make it exact with an operational definition: what counts, how it is measured, when and from which source."
      },
      "kind": "match",
      "q": "Match each term to what it means.",
      "pairs": [
        [
          "Project metric",
          "The one measure in the goal of the charter"
        ],
        [
          "Baseline",
          "The current value, measured before any change"
        ],
        [
          "Operational definition",
          "What counts, how, when and from which source"
        ],
        [
          "Measuring period",
          "The stretch of time that shows the normal swing"
        ]
      ],
      "why": "The project metric is what the goal is about and the baseline is its value today. The definition makes it repeatable and the measuring period makes it representative."
    },
    {
      "id": "b13",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "A baseline is measured the way you will measure afterwards, over a period long enough to show the normal swing, not one good or bad week."
      },
      "q": "Define set the goal of a shorter quote lead time. How must the baseline be measured?",
      "options": [
        "With the most precise instrument available, whatever is used later",
        "As the process owner’s estimate, agreed in the kick-off",
        "Over the best week, so that the goal looks reachable",
        "The same way as you will measure after the change"
      ],
      "answer": "The same way as you will measure after the change",
      "why": "The result is the difference between before and after, so both must be measured the same way. An estimate or a chosen week cannot be repeated, and a better instrument only helps if it is used at the end too."
    },
    {
      "id": "b14",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "The columns: what exactly, with its definition; source; who collects it; how long and how many; and how it is recorded, on a check sheet by hand or as an extract."
      },
      "kind": "match",
      "q": "Match each column of the data collection plan to what it holds.",
      "pairs": [
        [
          "What exactly",
          "The definition of the measure"
        ],
        [
          "Source",
          "The system or form the data come from"
        ],
        [
          "Who collects it",
          "The person who records it"
        ],
        [
          "How recorded",
          "A check sheet by hand or an extract from a system"
        ]
      ],
      "why": "One row per measure, with its definition, its source, the collector and the way of recording. A plan that leaves one column out leaves collectors to guess."
    },
    {
      "id": "b15",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "20 working days with about 10 requests a day give 200 records, enough to split by two or three factors, not by ten."
      },
      "q": "A plan runs for 20 working days at 9 requests a day, spread evenly over 3 request types. Analyse wants to compare the types and also split each type by 4 regions. What do you tell the sponsor?",
      "options": [
        "180 records is enough to split by any number of factors at once",
        "60 per type is too few to compare the three types with one another",
        "Collect one type, so that the 180 records can be compared directly",
        "About 60 per type is enough to compare; 15 per region is thin"
      ],
      "answer": "About 60 per type is enough to compare; 15 per region is thin",
      "why": "9 × 20 = 180 records, so about 60 per type: enough to compare the types. Split again by 4 regions, each group holds about 15, too few to read much from. Extend the period or split by fewer factors."
    },
    {
      "id": "b16",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Run it for a day or two with the person who will collect."
      },
      "kind": "order",
      "q": "Put the steps before a four-week baseline starts in the right order.",
      "items": [
        "Write the plan on one page with a definition per measure",
        "Run it for a day or two with the person who will collect",
        "Fix the definition or the sheet where it does not work",
        "Start the four weeks of collection"
      ],
      "why": "You write the plan, test it on real items, repair what fails and only then start. Four weeks of data cannot be redone if the sheet was unclear."
    },
    {
      "id": "b17",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "A drift, a jump or a one-off week, such as an outage, a holiday or a storm, makes it two baselines instead of one."
      },
      "kind": "best",
      "q": "Your run chart of 24 weekly lead times shows a median of 8 days in weeks 1 to 12 and 5 days in weeks 13 to 24. A new quote template started in week 13 and the sponsor wants the baseline signed next week. What is the best way to set the baseline?",
      "options": [
        "Treat it as two baselines, and use the weeks since the change as the current state",
        "Average the 24 weeks into one baseline of 6.5 days, so that both periods are in it",
        "Use the first 12 weeks, because the project goal was set on those weeks",
        "Measure four more weeks first, to see whether the level of 5 days holds"
      ],
      "answer": "Treat it as two baselines, and use the weeks since the change as the current state",
      "close": "Measure four more weeks first, to see whether the level of 5 days holds",
      "why": "A jump makes two baselines, and the template explains it, so the current state is the weeks since. Measuring four more weeks is close and wins when you cannot tell whether the template or something else caused the jump."
    },
    {
      "id": "b18",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Many practitioners want at least 20 events in the baseline; it is a rule of thumb, not a law."
      },
      "q": "A defect occurs in about 1 of 250 items. You want at least 20 defects in the baseline, and the line makes 1,000 items a day. Which collection period do you plan?",
      "options": [
        "About 5 working days: 5,000 items give about 20 defects",
        "One working day: 1,000 items is a large enough sample to judge",
        "Half a working day: 20 defects need 500 items",
        "About 20 working days: one defect per working day"
      ],
      "answer": "About 5 working days: 5,000 items give about 20 defects",
      "why": "At 1 in 250, 20 defects need about 20 × 250 = 5,000 items, and at 1,000 a day that is 5 working days. One day gives only about 4 defects; rare events need far more items than common ones."
    },
    {
      "id": "b19",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "A one-page note with the definition, period, source, known issues and the signatures of sponsor and process owner protects the project and the people."
      },
      "kind": "all",
      "q": "Which belong on the one-page baseline note that sponsor and process owner sign? Tick all that apply.",
      "options": [
        "The definition of the metric",
        "Known issues and one-off weeks",
        "The signatures of sponsor and process owner",
        "A ranking of the planners by speed",
        "The changes the team will make first"
      ],
      "answers": [
        "The definition of the metric",
        "Known issues and one-off weeks",
        "The signatures of sponsor and process owner"
      ],
      "why": "The note holds the definition, the period, the source, the known issues and the signatures. It protects people, so a ranking of planners does not belong on it, and changes come after the baseline."
    },
    {
      "id": "b20",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "People change what they do when they know they are observed: the observer effect, known from the Hawthorne studies."
      },
      "q": "The sponsor wants to use two observed weeks, in which the team closed 17% more requests than its system average, as the baseline. What is the strongest objection?",
      "options": [
        "The observer did not know the work well enough to time the steps correctly",
        "People worked differently while watched, so the weeks overstate normal",
        "Two weeks is shorter than a measuring period needs to be to show the normal swing",
        "The stopwatch readings would first have to be checked against the system"
      ],
      "answer": "People worked differently while watched, so the weeks overstate normal",
      "why": "A watched week is often better than normal, so the later gain would look smaller or be disputed. The other points are weaker: the observer and the stopwatch can be fixed, and the length is not why these weeks are too good."
    },
    {
      "id": "b41",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Put the number, the source and who measures it next to each measure."
      },
      "kind": "all",
      "q": "What belongs next to each measure in the list of acceptance criteria of a delivery project that sponsor and process owner sign? Tick all that apply.",
      "options": [
        "The number of the current state",
        "The source and the definition it was measured with",
        "Who measures it after the cut-over",
        "A target value that is better than now",
        "The expected saving of the new system"
      ],
      "answers": [
        "The number of the current state",
        "The source and the definition it was measured with",
        "Who measures it after the cut-over"
      ],
      "why": "A criterion is today’s level with a source, a definition and a measurer, so that it can be repeated after the cut-over. A better target value is an improvement goal and a saving is the business case, not an acceptance criterion."
    },
    {
      "id": "b42",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "If something cannot be measured, say so at the tollgate: the project is then judged later on an agreed estimate, not on a number that never existed."
      },
      "q": "The old process has no time stamp for “done”, so the lead time cannot be measured before the cut-over. What do you say at the Measure tollgate?",
      "options": [
        "That the project is later judged on a signed, agreed estimate",
        "That Measure has failed and the project must go back to Define to revisit the order",
        "That the first month of the new system becomes the baseline, so that there is a number anyway",
        "That the criterion lapses, because what cannot be measured need not be demonstrated either"
      ],
      "answer": "That the project is later judged on a signed, agreed estimate",
      "why": "You say at the tollgate that the level cannot be measured, with an estimate that sponsor and process owner sign, so the delivery can later be tested against something. Going back to Define does not supply the missing stamp, the first month of the new system measures the new, and a lapsed criterion leaves “at least as good” empty."
    },
    {
      "id": "b43",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "If after the move 150 are open at the same throughput, the lead time is 5 weeks, and so worse."
      },
      "q": "The claims desk has 60 open claims and closes 20 a week. After the cut-over to a new system it still has 60 open, but closes only 15 a week. The acceptance criterion says the lead time may not get longer. What do you conclude?",
      "options": [
        "The lead time stays 3 weeks, because the open work did not grow",
        "Lead time goes from 3 to 4 weeks, so the criterion is missed",
        "The lead time falls, because fewer claims are closed per week",
        "Nothing yet: lead time changes when the open work changes, not before"
      ],
      "answer": "Lead time goes from 3 to 4 weeks, so the criterion is missed",
      "why": "By Little’s law lead time is open work divided by throughput: 60 ÷ 20 = 3 weeks before and 60 ÷ 15 = 4 weeks after. The pile stayed the same, but it drains more slowly, so the cut-over fails the criterion."
    },
    {
      "id": "b44",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Use system data when its definition matches yours and ten items you checked agree with it."
      },
      "kind": "best",
      "q": "The ERP holds 18 months of quote data, but “quote sent” is booked when the quote is archived, often two days late. Collecting by hand costs three weeks of a planner’s time. What is the best approach for the data plan?",
      "options": [
        "Collect fresh data by hand for four weeks, because then the definition is yours",
        "Use the ERP data as it is, and mention the booking delay in the baseline report for the sponsor",
        "Check ten items, find the booking delay and use the system data with that delay noted",
        "Use the ERP data and subtract two days from the system dates"
      ],
      "answer": "Check ten items, find the booking delay and use the system data with that delay noted",
      "close": "Collect fresh data by hand for four weeks, because then the definition is yours",
      "why": "Ten checked items cost little and show whether the delay is stable, which keeps 18 months of data usable. Fresh collection is close and wins when the ten items show a delay that varies from zero to a week. Subtracting two days assumes a delay nobody has checked."
    },
    {
      "id": "b45",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Mark one-off weeks with their reason and decide with the process owner: leave them out with a note, show with and without, or measure longer."
      },
      "q": "Your run chart of 20 weekly points shows an even level, except week 7: a storm stopped field work for four days and lead time was three times higher. The process owner wants week 7 left out, the sponsor wants it kept, and the baseline is signed next week. What do you record?",
      "options": [
        "Leave week 7 out, because the process owner knows the work best",
        "Keep week 7, because the sponsor pays for the baseline and does not want to lose data",
        "Mark week 7 as a one-off with its reason and put both versions in the signed note",
        "Replace week 7 with the average of weeks 6 and 8, so that both get a smooth number"
      ],
      "answer": "Mark week 7 as a one-off with its reason and put both versions in the signed note",
      "why": "With both versions in the signed note nobody can say at the end that the baseline was smoothed, and the decision stays visible. Leaving it out or keeping it lets one party win, and smoothing hides a fact."
    },
    {
      "id": "b21",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Throughput is the number of items finished per period, such as 30 requests a week."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The number of items finished per period, such as per week, is called the ___.",
      "accept": [
        "throughput"
      ],
      "choices": [
        "throughput",
        "lead time",
        "work in progress",
        "takt time",
        "process time"
      ],
      "why": "Throughput is what is finished per period. Work in progress is what is started and not yet finished, and lead time is how long an item takes."
    },
    {
      "id": "b22",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "Lead time is the elapsed time from the moment an item enters until it leaves."
      },
      "kind": "match",
      "q": "Match each flow measure to what it tells you.",
      "pairs": [
        [
          "Lead time",
          "Elapsed time from entering to leaving, waiting included"
        ],
        [
          "Process time",
          "The time somebody really works on the item"
        ],
        [
          "Work in progress",
          "Items started and not yet finished"
        ],
        [
          "First pass yield",
          "The share that passes a step right the first time"
        ]
      ],
      "why": "Lead time includes the waiting and process time does not. Work in progress counts the pile, and first pass yield counts how much is done right the first time."
    },
    {
      "id": "b23",
      "topic": "flow",
      "level": 1,
      "variant": "pm.measure.flowbasics#r2",
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "If 90 of 100 requests pass the check at once, the FPY of that step is 90%."
      },
      "q": "A packing desk prepares 200 parcels. 170 leave right the first time; for the other 30 the label or the contents must be corrected. What is the first pass yield of packing, in percent?",
      "number": 85,
      "tolerance": 0.1,
      "unit": "%",
      "why": "170 ÷ 200 = 0.85, so 85%. The 30 corrected parcels are hidden rework.",
      "hint": "Divide the parcels that were right at once by all parcels."
    },
    {
      "id": "b24",
      "topic": "flow",
      "level": 2,
      "variant": "pm.measure.little#r0",
      "source": {
        "lesson": "pm.measure.little",
        "quote": "With 120 open requests and 30 finished per week, the lead time is 120 ÷ 30 = 4 weeks."
      },
      "q": "A team has 90 open requests and finishes 15 a week. By Little’s law, what is the average lead time, in weeks?",
      "number": 6,
      "tolerance": 0.05,
      "unit": "weeks",
      "why": "Lead time = work in progress ÷ throughput = 90 ÷ 15 = 6 weeks.",
      "hint": "Divide the open requests by the weekly throughput."
    },
    {
      "id": "b25",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Steps of 95%, 90% and 98% give 0.95 × 0.90 × 0.98 = 0.838, so 83.8%: about 16 in 100 items need rework somewhere."
      },
      "q": "A team leader reports: “Our three steps pass 96%, 92% and 90% of their items first time, so about 93% of the items go through without any rework.” What do you reply?",
      "options": [
        "That is right: the rolled yield is the average of the steps",
        "Take the lowest step: 90% go through all three right first time",
        "That is the average; multiplied, only about 80% get through clean",
        "Take the highest step: 96% go through, since every item passes it"
      ],
      "answer": "That is the average; multiplied, only about 80% get through clean",
      "why": "Rolled throughput yield multiplies the first pass yields: 0.96 × 0.92 × 0.90 ≈ 0.79, so about 80%. Averaging hides that an item must pass every step; about 1 item in 5 needs rework somewhere."
    },
    {
      "id": "b26",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Process cycle efficiency (PCE) is process time ÷ lead time."
      },
      "q": "A request type has a process cycle efficiency of 5%. What does the sponsor learn from that?",
      "options": [
        "That 5% of the items go through the steps right the first time",
        "That the team finishes 5% of its open requests per week",
        "That work happens in 5% of the time and the rest is waiting",
        "That 5% of the planners’ time is lost on rework"
      ],
      "answer": "That work happens in 5% of the time and the rest is waiting",
      "why": "PCE is process time divided by lead time, so 5% means work happens in only 5% of the time. The first option describes the rolled yield and the others are not what PCE measures."
    },
    {
      "id": "b27",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "A balancing measure is what could get worse because of the change, such as the share of quotes revised after sending."
      },
      "kind": "all",
      "q": "Which of these are balancing measures for a project that shortens the wait for a callback from the service desk? Tick all that apply.",
      "options": [
        "The share of customers who have to call again about the same problem",
        "The overtime hours of the service agents",
        "The share of customer complaints about the advice given",
        "The share of callbacks made within 4 working hours",
        "The % of calls logged with a complete customer number",
        "The number of callback requests received per day"
      ],
      "answers": [
        "The share of customers who have to call again about the same problem",
        "The overtime hours of the service agents",
        "The share of customer complaints about the advice given"
      ],
      "why": "A balancing measure watches what could get worse: repeat calls, overtime and complaints about the advice. The share within 4 hours is the outcome measure, the complete customer number is a process measure and the number of callback requests per day is volume."
    },
    {
      "id": "b28",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "With 20 quotes sorted from low to high, the 85th percentile is the 17th value (0.85 × 20 = 17, the nearest-rank method)."
      },
      "q": "The sponsor wants to promise a quote time that 85% of orders meet. In the baseline of 60 order lead times, sorted from low to high, the 85th percentile by nearest rank is the 51st value: 14 working days. No two lead times are equal. What can you tell the sponsor?",
      "options": [
        "51 of the 60 orders took longer than 14 working days",
        "85% of the orders took 14 working days to the day",
        "The average lead time of the 60 orders is 14 working days",
        "9 of the 60 orders, 15%, took longer than 14 working days"
      ],
      "answer": "9 of the 60 orders, 15%, took longer than 14 working days",
      "why": "The 51st value is the last one within 14 days, so 60 − 51 = 9 orders take longer: the 15% the 85th percentile leaves out. A percentile says nothing about the average or about one exact value."
    },
    {
      "id": "b29",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "At constant throughput Little’s law says that cutting the lead time cuts the work in progress by the same share, and the stock you no longer hold is cash freed once."
      },
      "q": "An invoice team finishes 40 invoices a day, and every open invoice ties up 150 euro of unpaid cash. A project cuts the lead time from 10 to 7 days at the same output. Which claim do you agree with the controller?",
      "options": [
        "18,000 euro of cash freed once, from 120 fewer open invoices",
        "18,000 euro saved per year, from 120 fewer open invoices",
        "60,000 euro freed once, because the 400 open invoices get paid",
        "6,000 euro freed once: 40 invoices a day at 150 euro apiece"
      ],
      "answer": "18,000 euro of cash freed once, from 120 fewer open invoices",
      "why": "Open work is output × lead time: 400 invoices before, 280 after, so 120 fewer at 150 euro is 18,000 euro. That cash is released once; the yearly effect is only the cost of capital on it."
    },
    {
      "id": "b30",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Questions for finance and sponsor: “Which of these effects will you accept as a saving?”, “At what rate do you value tied-up capital?”, “Who signs the value of the stock?” and “Which department’s KPI could this number hurt?” Write the answers on the tollgate page next to the baseline, signed by the controller."
      },
      "q": "The sponsor wants to claim the reduction of stock as a saving in the business case. Which question to the controller comes first, before the baseline is frozen?",
      "options": [
        "How many extra planners the project may hire next quarter",
        "Whether the project may keep the savings in its own budget",
        "Whether the promise to the customer can be extended by one day",
        "Which effects count as a saving, and at what rate capital is valued"
      ],
      "answer": "Which effects count as a saving, and at what rate capital is valued",
      "why": "The controller decides what counts as a saving and at what rate tied-up capital is valued, so you agree that before the baseline is frozen. The other questions come later or belong to others."
    },
    {
      "id": "b31",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Data can lie because of how and when people book; before you build on data, follow ten records back to what really happened."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The basic check on data is to follow ten ___ back to what really happened.",
      "accept": [
        "records",
        "items"
      ],
      "choices": [
        "records",
        "suppliers",
        "planners",
        "systems",
        "customers"
      ],
      "why": "You take ten records from the data and trace them to the people or documents. That tells you more than a week of cleaning data."
    },
    {
      "id": "b32",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Typical ways data go wrong: manual bookings made later or in bulk; a status set at the end of the day or week instead of when the work was done; a definition that changed with a new system or a new manager; missing records, such as work done outside the system; a reason code chosen because it is first in the list."
      },
      "kind": "match",
      "q": "Match each way data go wrong to the sign you would see.",
      "pairs": [
        [
          "Manual booking in bulk",
          "Dozens of requests get “sent” at 17:00 on one Friday"
        ],
        [
          "A definition that changed with a new system",
          "The numbers jump on the day of the switch"
        ],
        [
          "Work done outside the system",
          "Finished items that have no record"
        ],
        [
          "A reason code that is first in the list",
          "One code on far more records than a check by hand supports"
        ]
      ],
      "why": "Each way leaves its own trace: identical times, a jump at a switch, missing records and a code that dominates without a reason. A trace-back finds them."
    },
    {
      "id": "b33",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "If they all lean one way, such as a close date set too late, correct for it or take another field."
      },
      "q": "You traced ten records and found that every error lies in the same direction: the close date is set too late. What do you do?",
      "options": [
        "Correct for the shift, or use a field that holds the real date",
        "Note the errors as random and carry on with the system data as they are",
        "Delete the ten records and use the rest of the data as it is",
        "Report the system average and add a footnote about the dates"
      ],
      "answer": "Correct for the shift, or use a field that holds the real date",
      "why": "Errors that all lean one way are not random, so you correct for them or take another field. Noting them as random, deleting the sample or a footnote leaves the baseline too good."
    },
    {
      "id": "b34",
      "topic": "trust",
      "level": 2,
      "variant": "pm.measure.agree#r0",
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Count the agreement: 17 of 20 the same is 85%."
      },
      "q": "Two inspectors grade the same 50 photos of damaged parcels as minor or major. They give the same grade to 43 of them. What is the agreement, in percent?",
      "number": 86,
      "tolerance": 0.1,
      "unit": "%",
      "why": "43 ÷ 50 = 0.86, so 86%. Look at the 7 photos they graded differently to sharpen the definitions of minor and major.",
      "hint": "Divide the photos they agree on by all photos."
    },
    {
      "id": "b35",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Sharpen the definition with an example per code and a rule for border cases, drop codes nobody uses and add “other” with a note."
      },
      "kind": "order",
      "q": "Put the steps of checking whether people use the same codes in the right order.",
      "items": [
        "Let two or three people classify the same 20 items without talking",
        "Count how often they give the same code",
        "Look at the items where they differ and sharpen the definitions",
        "Test again with new items"
      ],
      "why": "First the classification, then the count, then the items where they differ and the sharper definitions. The new test with new items shows whether it helped."
    },
    {
      "id": "b36",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "If two people give different codes to the same item, the data say more about the people than about the process."
      },
      "q": "Two planners give different delay codes to the same request in 8 of 20 cases. Why does that matter for the analysis?",
      "options": [
        "The codes say more about who chose them than about the process",
        "The planners need more time per request to choose a code carefully",
        "Twenty requests are too few to say anything about delays here",
        "The codes are fine overall; the 8 differing requests just need a second look"
      ],
      "answer": "The codes say more about who chose them than about the process",
      "why": "If two people code the same item differently, the data describe the people rather than the process. A pareto on those codes would send you after the wrong cause. Rechecking the 8 leaves the unclear codes in place for every next request."
    },
    {
      "id": "b37",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "With 40 quotes and 75% within, the true share could be anywhere from about 62% to 88%."
      },
      "kind": "best",
      "q": "The baseline of 40 quotes shows 34 within 10 working days, the process is stable and the target is 95% within 10 days. What is the best statement for the board?",
      "options": [
        "Most quotes are on time, so the process is capable and little is left to improve",
        "The Cpk is 1.0, which means the process meets the requirement on the nearer limit",
        "About 85% within 10 days against the target of 95%, give or take some points with 40 quotes",
        "About 85% within 10 days against the target of 95%, shown with its sigma level as a translation"
      ],
      "answer": "About 85% within 10 days against the target of 95%, give or take some points with 40 quotes",
      "close": "About 85% within 10 days against the target of 95%, shown with its sigma level as a translation",
      "why": "The percentage can be acted on and the uncertainty of 40 quotes is part of the message. The sigma translation is close and wins when the board only reads sigma levels, but the uncertainty should still be said."
    },
    {
      "id": "b38",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "If 30 of 40 quotes are within, that is 75%, so 25% are defects: 250,000 per million."
      },
      "q": "A baseline of 250 claim decisions shows 40,000 defects per million opportunities against the requirement of a decision within 5 working days. What does this baseline tell you?",
      "options": [
        "40 of the 250 decisions were late, which is 16%",
        "4% of the decisions were late: 10 of the 250",
        "0.4% of the decisions were late: 1 of the 250",
        "96% of the decisions were late against the rule"
      ],
      "answer": "4% of the decisions were late: 10 of the 250",
      "why": "40,000 per million is 4%, and 4% of 250 is 10 late decisions. DPMO is the share that misses the requirement, scaled to a million; the other 96% were on time."
    },
    {
      "id": "b39",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Weigh what a wrong decision costs against the cost of the study."
      },
      "q": "You lead Measure for a project that will invest 300,000 euro on the basis of a small difference in one gauge reading. The study costs two days of line time. What decides whether it is worth doing?",
      "options": [
        "The gauge was last calibrated more than twelve months ago, so it is overdue",
        "The study is needed once the data come from a supplier outside the company",
        "The sponsor asks for a thorough approach before agreeing to the investment",
        "A wrong decision costs far more than the study, and the difference is small"
      ],
      "answer": "A wrong decision costs far more than the study, and the difference is small",
      "why": "You weigh the cost of a wrong decision against the cost of the study: a large investment on a small difference pays for the study. Calibration, the source and the sponsor’s wish do not answer that."
    },
    {
      "id": "b40",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Keep an audit trail so that the final claim survives: where each number came from, who checked it, which version and what was corrected."
      },
      "kind": "all",
      "q": "What goes into an audit trail for a baseline number? Tick all that apply.",
      "options": [
        "Where the number came from",
        "Who checked it",
        "What was corrected",
        "A ranking of the people who made the numbers",
        "The solutions the project will test"
      ],
      "answers": [
        "Where the number came from",
        "Who checked it",
        "What was corrected"
      ],
      "why": "The trail shows where each number came from, who checked it, which version it is and what was corrected, so a sceptic can follow it. People rankings and solutions are not part of it."
    }
  ],
};
