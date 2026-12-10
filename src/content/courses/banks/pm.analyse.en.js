// Test bank pm.analyse (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  "items": [
    {
      "id": "b1",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "A root cause is the deepest cause you can still act on."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The deepest cause you can still act on is the ___ cause.",
      "accept": [
        "root"
      ],
      "choices": [
        "root",
        "possible",
        "likely",
        "verified",
        "hidden"
      ],
      "why": "The deepest cause you can still act on is the root cause. A countermeasure is the action against it and belongs to Improve, a symptom is what you see."
    },
    {
      "id": "b2",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "At the narrow bottom are the verified causes: for these you showed that the effect follows the cause."
      },
      "kind": "match",
      "q": "Match each step of the funnel to its description.",
      "pairs": [
        [
          "Possible cause",
          "Anything the team can think of, without data"
        ],
        [
          "Likely cause",
          "Stays because the data from Measure point at it"
        ],
        [
          "Verified cause",
          "The data show that the effect follows the cause"
        ],
        [
          "Countermeasure",
          "The action against the cause, in Improve"
        ]
      ],
      "why": "The funnel runs from possible to likely to verified; the countermeasure follows in Improve."
    },
    {
      "id": "b3",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "The fishbone (Ishikawa) diagram puts the problem at the head and the possible causes on bones by category."
      },
      "q": "Which tool arranges possible causes by category around the problem?",
      "options": [
        "The SIPOC with the suppliers and customers of the problem",
        "The pareto chart with a cumulative line over the causes",
        "The fishbone diagram of Ishikawa",
        "The 5 why with a chain of questions"
      ],
      "answer": "The fishbone diagram of Ishikawa",
      "why": "The fishbone arranges possible causes per heading. The pareto counts categories, the SIPOC draws boundaries and 5 why follows one chain."
    },
    {
      "id": "b4",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Multiply score by weight and add up per candidate."
      },
      "q": "Two outputs score the candidate causes of late deliveries: delivery reliability (weight 6) and cost of rework (weight 2). “Late pickup” scores 7 and 2, “wrong address” scores 4 and 9. What is the total of the candidate that ranks first?",
      "number": 46,
      "tolerance": 0.5,
      "unit": "",
      "why": "Late pickup: 7 × 6 + 2 × 2 = 42 + 4 = 46. Wrong address: 4 × 6 + 9 × 2 = 24 + 18 = 42. Late pickup ranks first with 46, because the heavy weight on reliability counts most.",
      "hint": "Work out the total of both candidates and take the highest."
    },
    {
      "id": "b5",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Group the duplicates and remove what is not a cause, such as a solution in disguise (“two more people”)."
      },
      "kind": "order",
      "q": "Put the steps from 30 notes to a choice in the right order.",
      "items": [
        "Group duplicates and remove solutions in disguise",
        "Score each candidate per output, with a reason",
        "Add up score times weight per candidate",
        "Test the highest totals inside the time-box"
      ],
      "why": "First clean up, then score, then add up and only then test. The matrix chooses what you test; it proves nothing."
    },
    {
      "id": "b6",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Quick fix: when the cause is clear and the fix cheap and reversible, do it and measure."
      },
      "q": "A quarterly overview goes to the customer with a wrong date column. Nobody is harmed by it, the cause is known and the fix is a small, reversible change in the template. What do you choose?",
      "options": [
        "A root-cause study with a fishbone, to rule out recurrence",
        "Set a time-box of three weeks for a thorough analysis",
        "Recall the overviews sent and send them again as containment to the customers",
        "Change the template at once and measure whether the error stays away"
      ],
      "answer": "Change the template at once and measure whether the error stays away",
      "why": "A clear cause with a cheap, reversible fix is a quick fix: do it and measure. A big study or a recall is more than the case asks for."
    },
    {
      "id": "b7",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "In DMAIC, Analyse stays light and gets a different question: not “why does the process fail”, but “what can stop us from delivering, and where does the new solution not fit the process it must carry”."
      },
      "kind": "best",
      "q": "A production line moves to a new hall in eight weeks. The plant manager wants to skip Analyse. What is the best answer?",
      "options": [
        "Spend a few days on risks, dependencies and a fit-gap, with a decision of the tollgate",
        "Do a 5 why on the breakdowns of the old line, so the problem does not move along to the new hall",
        "Skip Analyse and put the days into the move schedule",
        "Do a complete cause analysis of the old line before anything moves"
      ],
      "answer": "Spend a few days on risks, dependencies and a fit-gap, with a decision of the tollgate",
      "close": "Do a 5 why on the breakdowns of the old line, so the problem does not move along to the new hall",
      "why": "In delivery Analyse is light: risks, dependencies and fit-gap, with a decision at the tollgate. The 5 why on the old line is the close alternative and wins when the breakdowns are the reason for the move."
    },
    {
      "id": "b8",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "Fit-gap: the new solution against the requirements and the current process from Measure: fits, fits after a change, or does not fit."
      },
      "kind": "all",
      "q": "Which things do you analyse in a delivery project? Tick all that apply.",
      "options": [
        "Risks with probability times impact and an owner",
        "The chain of dependencies that sets the date",
        "A fit-gap of the solution against the requirements",
        "The move-day schedule to the hour",
        "The test report after go-live"
      ],
      "answers": [
        "Risks with probability times impact and an owner",
        "The chain of dependencies that sets the date",
        "A fit-gap of the solution against the requirements"
      ],
      "why": "Risks, dependencies and fit-gap belong to Analyse. The schedule belongs to Improve and the report after go-live to Control."
    },
    {
      "id": "b9",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Just culture (Dekker) asks what made the error likely: an unclear form, time pressure, a screen that hides a field."
      },
      "q": "A return is attributed in the report to “planner’s slip”. According to just culture, what is the right follow-up question?",
      "options": [
        "What made the slip likely, such as a screen or time pressure",
        "Which of the planners makes this slip more often, in order to coach",
        "Whether the planner has read and signed the procedure",
        "How many slips per planner are acceptable as a norm"
      ],
      "answer": "What made the slip likely, such as a screen or time pressure",
      "why": "Just culture looks for the condition that made the error likely. Coaching, a signature and a norm per person leave the system alone."
    },
    {
      "id": "b10",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Take the evidence to the owner first, in private, with a question: “whose number is this?” Then to the sponsor before the tollgate, with the cause and its size, what lies inside the scope and options with the cost of each: change the scope, ask the owner to act, or accept the limit."
      },
      "kind": "best",
      "q": "A verified cause lies in the policy of a manager who is a peer of your sponsor. What is the best first step?",
      "options": [
        "Put the cause in the report and let the steering group decide",
        "Ask the sponsor to instruct that manager, since she has the authority",
        "Show the evidence in private to that manager and ask whose number it is",
        "Leave the cause out of the report, since it falls outside the scope"
      ],
      "answer": "Show the evidence in private to that manager and ask whose number it is",
      "close": "Ask the sponsor to instruct that manager, since she has the authority",
      "why": "First the owner in private with the question of whose number it is gives him a chance to correct. The sponsor first is the close alternative and wins if the owner has refused before or the sponsor’s authority is needed."
    },
    {
      "id": "b11",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "The bars give the count per category; the line gives the cumulative percentage from left to right, on a right-hand axis from 0 to 100%."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The line in a pareto chart shows the ___ percentage.",
      "accept": [
        "cumulative"
      ],
      "choices": [
        "cumulative",
        "average",
        "expected",
        "weighted",
        "lowest"
      ],
      "why": "The line adds up the shares from left to right. An average or a weighted percentage does not belong to the line."
    },
    {
      "id": "b12",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Juran called the few categories that cause most of the loss “the vital few”, and the rest the trivial many."
      },
      "kind": "match",
      "q": "Match each pareto term to its meaning.",
      "pairs": [
        [
          "Vital few",
          "The few categories that make most of the loss"
        ],
        [
          "80/20 rule",
          "A rule of thumb, not a law"
        ],
        [
          "Bend in the line",
          "Where the next bars add little"
        ],
        [
          "Flat chart",
          "There are no clear vital few"
        ]
      ],
      "why": "Each term has its own meaning: the vital few are the first categories, the 80/20 rule a rule of thumb, the bend the flattening and a flat chart the absence of it."
    },
    {
      "id": "b13",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "After two bars the line is at 61%, after three at 76%: it bends there, because the next bars each add less than 12 percentage points."
      },
      "q": "A pareto of 80 complaints has “late delivery” with 32 complaints, “damaged goods” with 24 and four smaller bars. At which cumulative percentage is the line after the second bar?",
      "number": 70,
      "tolerance": 0.5,
      "unit": "%",
      "why": "32 + 24 = 56 and 56 ÷ 80 = 0.70, so 70%. The line adds up the bars from left to right and divides by the total.",
      "hint": "Add the first two bars and divide by 80."
    },
    {
      "id": "b14",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "First fix the categories: each record belongs to exactly one, they do not overlap and “other” stays small."
      },
      "kind": "order",
      "q": "Put the steps of building a pareto in the right order.",
      "items": [
        "Fix the categories, each record in one category",
        "Count with a tally sheet or from the system",
        "Sort from large to small, other last",
        "Compute the cumulative percentages",
        "Stratify the largest bar by a factor"
      ],
      "why": "Without fixed categories there is nothing to count; sorting comes before adding up and stratifying comes last, on the largest bar."
    },
    {
      "id": "b15",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Stratifying is splitting the data by a factor to see whether the problem piles up in one group."
      },
      "q": "Of 40 returns, 30 come from the night shift, which handles 25% of all orders. What percentage of the returns comes from the night shift?",
      "number": 75,
      "tolerance": 0.5,
      "unit": "%",
      "why": "30 ÷ 40 = 0.75, so 75% of the returns from 25% of the orders: a concentration that calls for explanation.",
      "hint": "Divide 30 by 40."
    },
    {
      "id": "b16",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "If you have free text, read a sample of 30 records and build the categories from what you see; let a second person classify ten records to check they agree."
      },
      "q": "You have 150 records with a free-text reason. How do you build the categories for a pareto?",
      "options": [
        "You take the categories from the procedure, since they are agreed",
        "You count the words that occur most and make a bar per word",
        "You let the experienced planner classify the records, since he knows the work and the jargon of the field",
        "You read 30 records, build the categories from what you see and let a second person classify ten"
      ],
      "answer": "You read 30 records, build the categories from what you see and let a second person classify ten",
      "why": "Categories from the data with a check by a second person can be repeated. Counting words, a single judgement or the procedure leave the real reasons out of sight."
    },
    {
      "id": "b17",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "A weighted pareto multiplies the count by the average weight per case (days, euros)."
      },
      "kind": "best",
      "q": "The sponsor wants less rework in the hours of the team. A pareto by count puts “wrong tariff” at the top, one by lost hours “missing site data”. What is the best choice?",
      "options": [
        "Use the pareto by count, because counts are more objective than hours",
        "Use the pareto by hours, because the goal counts hours",
        "Tackle both bars, since both are at the top",
        "Make a third pareto on cost and decide on that"
      ],
      "answer": "Use the pareto by hours, because the goal counts hours",
      "close": "Use the pareto by count, because counts are more objective than hours",
      "why": "The goal counts hours, so you weigh with hours. By count is the close alternative and wins if the goal counts errors or complaints; tackling both spreads the effort and a third pareto answers another question."
    },
    {
      "id": "b18",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "An “other” bar above 10% hides categories: read the records, name the recurring ones and count again."
      },
      "kind": "all",
      "q": "Which signals make you doubt a pareto? Tick all that apply.",
      "options": [
        "The other bar is 25%",
        "The categories changed halfway through the period",
        "The chart has no source or period",
        "The first bar of the pareto is the largest",
        "The bars are sorted from large to small"
      ],
      "answers": [
        "The other bar is 25%",
        "The categories changed halfway through the period",
        "The chart has no source or period"
      ],
      "why": "A large other bar, categories that changed halfway and a missing source are reasons for doubt. A largest first bar and a sorted order belong to every pareto."
    },
    {
      "id": "b19",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "Check the goal against the pareto."
      },
      "q": "The goal is to cut rework from 60 hours a week to 30. The pareto of the rework puts the biggest cause at 22% of the hours and the second at 14%. If you removed both causes completely, how many hours of rework would remain?",
      "number": 38.4,
      "tolerance": 0.2,
      "unit": "hours",
      "why": "22% + 14% = 36%, and 36% of 60 is 21.6 hours. 60 − 21.6 = 38.4 hours remain, above the goal of 30, so these two causes cannot deliver it: rescope the goal or look at more causes.",
      "hint": "Take the share of the two bars of 60 hours and subtract it."
    },
    {
      "id": "b20",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "A flat pareto, with no vital few, points at the system: the process as a whole, not a fault in one place."
      },
      "q": "After Analyse six bars are 14 to 20% and no bend is visible. What do you advise the sponsor?",
      "options": [
        "Make six improvement plans, one per bar of the pareto",
        "Choose the two largest bars, since together they give 40%",
        "Reject the pareto and go back to Measure",
        "Redesign the flow as a whole, reduce the goal or stop"
      ],
      "answer": "Redesign the flow as a whole, reduce the goal or stop",
      "why": "A flat pareto points at the system; redesign, a smaller goal or stopping are the choices. Six plans remain six repairs, back to Measure is too much and 40% is too little for a narrowing."
    },
    {
      "id": "b21",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "In DMAIC a cause in Analyse is a hypothesis for as long as data do not back it."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "A cause is a ___ until data back it.",
      "accept": [
        "hypothesis"
      ],
      "choices": [
        "hypothesis",
        "fact",
        "root cause",
        "countermeasure",
        "conclusion"
      ],
      "why": "Without data a cause is a hypothesis: a proposal you can test. A fact or conclusion follows only from data."
    },
    {
      "id": "b22",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "Keep three lists: facts (measured, with source), theories (hypotheses with their test) and open questions (not yet known)."
      },
      "kind": "match",
      "q": "Match each statement to the list where it belongs.",
      "pairs": [
        [
          "Of the 300 requests, 100 were late (stamps)",
          "Fact"
        ],
        [
          "Paper forms cause the late requests",
          "Theory"
        ],
        [
          "Why is the wait longer on Mondays?",
          "Open question"
        ]
      ],
      "why": "A measured number with a source is a fact, a cause statement without data a theory and something nobody knows an open question."
    },
    {
      "id": "b23",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "Teams mix them up: a theory repeated three times in a meeting starts to look like a fact."
      },
      "q": "A colleague says for the third time in the meeting that the forms are the cause. What is the danger?",
      "options": [
        "That the theory comes to look like a fact through repetition while nobody has tested it",
        "That the colleague is wrong and the team must therefore drop the form altogether",
        "That the data from Measure grow old through repetition",
        "That the meeting takes too long and the planning overruns"
      ],
      "answer": "That the theory comes to look like a fact through repetition while nobody has tested it",
      "why": "Repetition does not make a theory true but does make it convincing. The colleague may be right; the danger is that it has not been tested."
    },
    {
      "id": "b24",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Put the share of late requests per group side by side, with the same definition of “late”."
      },
      "q": "The day shift handled 300 orders with 30 errors. The night shift handled 80 orders with 12 errors. By how many percentage points is the error rate of the night shift higher than that of the day shift?",
      "number": 5,
      "tolerance": 0.2,
      "unit": "points",
      "why": "Day: 30 ÷ 300 = 10%. Night: 12 ÷ 80 = 15%. The difference is 5 percentage points. You divide per group by the number of that group, so the groups can be compared.",
      "hint": "Work out the error rate per shift first."
    },
    {
      "id": "b25",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Take the median of the baseline, for instance 12 weeks with 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 and 7 late requests."
      },
      "kind": "order",
      "q": "Put the steps of a before-and-after on a run chart in the right order.",
      "items": [
        "Compute the median of the baseline",
        "Make the change",
        "Plot the weekly values afterwards on a run chart",
        "Check whether six or more points in a row lie on one side of the median"
      ],
      "why": "You fix the median before the change, make the change, plot the new weeks and then test for a shift. Choosing the median afterwards bends the result."
    },
    {
      "id": "b26",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "If the cloud rises from bottom left to top right and lies close around a line, there is a strong positive relation."
      },
      "q": "A scatter plot of 15 shifts shows the overtime hours against the number of errors. The dots rise from bottom left to top right, but in a wide cloud. What do you read?",
      "options": [
        "A strong positive relation",
        "No relation",
        "A weak positive relation",
        "A strong negative relation"
      ],
      "answer": "A weak positive relation",
      "why": "Rising means positive and a wide cloud means weak. Strong would mean the dots lie close to a line, negative would mean falling and no relation a flat cloud."
    },
    {
      "id": "b27",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "The strongest test is switching the cause on and off, with a prediction beforehand."
      },
      "kind": "best",
      "q": "You want to know whether a new intake form lowers returns. You can introduce it for three weeks and take it away again. What is the best test?",
      "options": [
        "Compare the returns of the three weeks with the same weeks last year, because the season is then the same and nothing is withdrawn",
        "Introduce the form for three weeks with a prediction beforehand and compare the returns with before and after",
        "Ask the planners whether the form helps",
        "Introduce the form permanently and compare the returns after a year"
      ],
      "answer": "Introduce the form for three weeks with a prediction beforehand and compare the returns with before and after",
      "close": "Compare the returns of the three weeks with the same weeks last year, because the season is then the same and nothing is withdrawn",
      "why": "On and off with a prediction shows whether the effect follows the switch. The same weeks last year is the close alternative and wins if you cannot revert and the season is stable; asking planners is opinion and waiting a year is too slow and too contaminated."
    },
    {
      "id": "b28",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "Two things can rise together because a third factor pushes both: in busy weeks there are more incomplete forms and a longer wait, both because of volume."
      },
      "q": "The number of complaints and the number of requests rise together. A colleague says that more requests therefore cause more complaints. Which question helps most?",
      "options": [
        "Is the sample large enough to compute a p-value?",
        "What could make both rise, such as season or a campaign?",
        "Which department supplied the data?",
        "Is the chart made in colour, for readability?"
      ],
      "answer": "What could make both rise, such as season or a campaign?",
      "why": "The question about a third factor reveals false relations. A p-value and the department are side issues, and colour does nothing to the relation."
    },
    {
      "id": "b29",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "At the Analyse tollgate the burden of proof matches the cost of the decision; you show uncertainty honestly and ask the sponsor for five decisions."
      },
      "q": "A pilot of ten weeks uses two temporary planners at €1,200 a week each, plus one extra software licence at €300 for the whole pilot. How much does the pilot cost in total, in euros?",
      "number": 24300,
      "tolerance": 100,
      "unit": "€",
      "why": "The planners cost 2 × 1,200 × 10 = 24,000 and the licence 300, together €24,300. That is the price of the decision the pilot informs, which sets how much evidence you need.",
      "hint": "Work out the planners’ cost for all ten weeks and add the licence."
    },
    {
      "id": "b30",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Say what you know (measured, with source), how sure you are (“the queue explains the wait in eight of ten weeks”), what you do not know and what would change your mind."
      },
      "q": "A pilot of the new intake form ran in one region only, and the returns fell in all six weeks. At the tollgate, which phrasing is best?",
      "options": [
        "“The new intake form lowers returns in the whole department.”",
        "“The form is proven to work, since all six weeks improved.”",
        "“There is a small indication that the form helps, but more research is needed.”",
        "“In one region the returns fell in all six weeks; the other regions we have not tested yet.”"
      ],
      "answer": "“In one region the returns fell in all six weeks; the other regions we have not tested yet.”",
      "why": "A count with its limit and what you did not test is honest and usable. The first two claim more than one region can show, and the third says too little for the sponsor to decide."
    },
    {
      "id": "b31",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Necessary but not value-adding: the customer would not pay, but it is required, by law, safety or contract."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "A step the customer would not pay for but that the law requires is ___ but not value-adding.",
      "accept": [
        "necessary"
      ],
      "choices": [
        "necessary",
        "wasteful",
        "optional",
        "redundant",
        "external"
      ],
      "why": "What the law requires is necessary, even if the customer does not pay for it. It would be wasteful or redundant only if the requirement fell away."
    },
    {
      "id": "b32",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "A check that exists because there are errors is waste that you can drop only when the cause of the errors is gone; until then it stays."
      },
      "kind": "match",
      "q": "Match each step to the class it belongs to.",
      "pairs": [
        [
          "Typing the same data again",
          "Waste"
        ],
        [
          "A legal safety check",
          "Necessary but not value-adding"
        ],
        [
          "Designing a connection the customer pays for",
          "Value-adding"
        ]
      ],
      "why": "Overprocessing is waste, a legal requirement is necessary and the work the customer pays for adds value."
    },
    {
      "id": "b33",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Also divide by the lead time: that is usually a small number."
      },
      "q": "An intake has four steps of 10, 5, 20 and 15 minutes of work. Only the step of 20 minutes adds value for the customer. What percentage of the process time is value-adding?",
      "number": 40,
      "tolerance": 0.2,
      "unit": "%",
      "why": "The process time is 10 + 5 + 20 + 15 = 50 minutes, and 20 ÷ 50 = 0.40, so 40%. That is the share of the work; the share of the lead time is much smaller because of the waiting.",
      "hint": "Add the four steps and divide the value-adding step by that total."
    },
    {
      "id": "b34",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "If requests arrive evenly and design picks them up once a week, a request waits on average half of five working days: 2.5 days, 20 hours."
      },
      "q": "A courier collects parcels from a depot every 3 hours, and parcels arrive evenly. If the courier comes every 90 minutes instead, by how many minutes does the average wait for the pickup drop?",
      "number": 45,
      "tolerance": 0.5,
      "unit": "minutes",
      "why": "Half of 180 minutes is 90 minutes; half of 90 minutes is 45. The average wait drops by 45 minutes: halving the interval halves the wait.",
      "hint": "The average wait is half the interval, before and after."
    },
    {
      "id": "b35",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Put the waits per step in a row and rank them, as in a pareto: 28.8 hours before design, 16 hours before the check, and the other four together 23.7 hours."
      },
      "kind": "order",
      "q": "Put the steps for finding where the work waits in the right order.",
      "items": [
        "Make the map with times per step",
        "Rank the waits per step",
        "Investigate batch or capacity at the largest wait",
        "Choose a measure for the largest cause"
      ],
      "why": "First the map, then rank, then find the cause of the largest wait and only then choose a measure."
    },
    {
      "id": "b36",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Work waits for two reasons: it arrives faster than it leaves, or it is held until a batch is full."
      },
      "q": "A step waits on average 2.5 days, even in weeks when the next step has nothing to do. What does that point to?",
      "options": [
        "A shortage of capacity at the next step, because the queue grows with the load",
        "A high process time of the next step",
        "A batch: work is held until the hand-off, for example once a week",
        "A badly filled baseline of the wait"
      ],
      "answer": "A batch: work is held until the hand-off, for example once a week",
      "why": "Waiting while the next step is idle points to batching, not capacity. A queue from capacity grows with the load; the process time and the baseline say nothing here."
    },
    {
      "id": "b37",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "That first factor is 1 at 50%, 4 at 80%, 9 at 90% and 19 at 95%."
      },
      "q": "How large is the factor utilisation ÷ (1 − utilisation) at a utilisation of 85%, to one decimal?",
      "number": 5.7,
      "tolerance": 0.1,
      "unit": "",
      "why": "0.85 ÷ 0.15 = 5.67, rounded 5.7. It lies between 4 at 80% and 9 at 90%.",
      "hint": "Divide 0.85 by 0.15."
    },
    {
      "id": "b38",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Lift it, with Goldratt’s five focusing steps: find it, exploit it, subordinate the rest to it, elevate it, start again (see The five focusing steps and drum-buffer-rope in Capacity and flow)."
      },
      "kind": "all",
      "q": "Which measures relieve a constraint in a process run by people? Tick all that apply.",
      "options": [
        "Remove the rework that eats its time",
        "Protect its time from meetings and side work",
        "Set up a fast lane for standard requests",
        "Add capacity",
        "Send the work to the constraint faster",
        "Make the step after the constraint work faster"
      ],
      "answers": [
        "Remove the rework that eats its time",
        "Protect its time from meetings and side work",
        "Set up a fast lane for standard requests",
        "Add capacity"
      ],
      "why": "Removing rework, protecting time, reducing variation and adding capacity increase what the constraint delivers. Working faster before it grows the queue, and after it improves a local figure."
    },
    {
      "id": "b39",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Update the business case before Improve starts."
      },
      "kind": "best",
      "q": "Analyse is done and the tollgate is in two weeks. The team wants to start a pilot with a faster hand-off at once. What is the best next step?",
      "options": [
        "Update the business case with the pareto and the constraint, and start the pilot after the tollgate",
        "Start the pilot now, since it is cheap and reversible",
        "Draw a new future state with the twelve ideas in it",
        "Wait for the steering group’s decision on the pilot and do nothing with the new daily hand-off until then"
      ],
      "answer": "Update the business case with the pareto and the constraint, and start the pilot after the tollgate",
      "close": "Start the pilot now, since it is cheap and reversible",
      "why": "Updating the case first lets the tollgate decide on the new facts. Starting the pilot now is the close alternative and wins if it really is cheap and reversible and the sponsor agrees; twelve ideas or waiting does not help."
    },
    {
      "id": "b40",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Spare capacity costs money and buys lead time."
      },
      "q": "At a utilisation of 90% a step has an average wait of 6 days. The wait grows with the factor utilisation ÷ (1 − utilisation), which is 9 at 90% and 3 at 75%. What wait do you expect at 75%, for the same work?",
      "number": 2,
      "tolerance": 0.1,
      "unit": "days",
      "why": "The factor falls from 9 to 3, so to a third, and the wait falls with it: 6 ÷ 3 = 2 days. That is what the spare capacity buys, at the price of the hours that stay unused.",
      "hint": "Divide the wait by the same ratio as the two factors."
    }
  ]
};
