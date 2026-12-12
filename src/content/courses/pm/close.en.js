// pm.close (EN): Close, finishing well: proving results, acceptance, retrospective, closing report, follow-up and your own reflection.
export default {
  "lessons": [
    {
      "id": "pm.close.results",
      "gist": "You claim a result with a baseline measured the same way as afterwards, and freed hours are only money when something changes in the books.",
      "title": "Proving results",
      "pre": [
        {
          "q": "Downtime, the share of planned hours a line stands still, fell from 12% to 9% in the four weeks after your project. In the baseline, the weeks measured before the change, weekly values ranged from 8% to 15%. What can you honestly say?",
          "options": [
            "The project cut downtime by 25%, since 12 to 9% is a quarter less",
            "Downtime has fallen, so the project works and the claim can go in the report",
            "Not much yet: four weeks at 9% fall within the normal weekly swing of the baseline",
            "Downtime now sits steadily at a new, lower level of 9%"
          ],
          "answer": "Not much yet: four weeks at 9% fall within the normal weekly swing of the baseline",
          "why": "With weekly values swinging from 8 to 15%, four weeks at 9% could be noise: ordinary ups and downs. You need more weeks, or a comparison line, before you claim anything."
        }
      ],
      "parts": [
        {
          "id": "baseline",
          "title": "Making a baseline",
          "teach": [
            "After your project, downtime on line 3 drops from 14% to 9%. Downtime is the share of the planned hours that the line does not run. Is that drop yours? You can only say so if you know where the line stood before. A result claim needs a baseline: the performance before the change, measured the same way as after.",
            "The same way means: the same definition, the same data source, the same period length and similar conditions. If the baseline counted stops over 5 minutes and the after-data counts stops over 2, the comparison is worthless. Agree the definition at the start, write it down, and keep the raw data, so anyone can redo the sum. In DMAIC you prove the result in the phase Control, against the baseline from Measure."
          ],
          "why": [
            "An improvement is a difference between two states. Without the state from before the change, there is nothing to compare today’s number with.",
            "A different counting rule can make a number fall without the process getting any better. Only when everything except the change stays the same can you credit the difference to the change."
          ],
          "simpler": [
            "Think of losing weight. If you say you have lost a few kilos but only weigh yourself after the diet, it is a guess. With the weight from before the diet, you can show the difference.",
            "Think of a lap you run, timed with a watch one day and guessed by feel on another. The difference then says nothing. Time both days with the watch, and it does."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "noise",
          "title": "Separating noise from effect",
          "teach": [
            "On line 3, downtime swings from week to week between 11 and 17%. That ordinary up and down is called noise: swing that has nothing to do with your change. If downtime drops 2 points after four weeks, that proves little, because the drop fits inside the noise. Use roughly as many weeks after as before; a common rule of thumb is 8 to 12.",
            "Check what else changed: volume, product mix, season, new staff. For that you use a comparison group. A comparison group, a similar line or region that didn’t get the change, is the strongest evidence you can get. If that line does not move in the same weeks, season or volume do not explain your drop."
          ],
          "why": [
            "No two weeks are the same, because many small causes happen to add up differently. Only when a difference is bigger than that normal up and down does it point to something other than chance.",
            "Whatever else changes on your line in those weeks is in your numbers. A similar line lives through much the same season and volume, so the difference between the two is your effect."
          ],
          "simpler": [
            "Think of your travel time to work, which differs from day to day with traffic and traffic lights. If you arrive a little earlier one day after taking a new route, that says nothing: it swings that much anyway.",
            "Think of your garden and your neighbour’s, where only yours is fertilised. In a warm summer both grow well. If only your garden grows faster, that comes from the fertiliser and not from the weather."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "money",
          "title": "From hours to money",
          "teach": [
            "Your project frees up 20 hours a week in a department. Is that money? Freed hours are only money if something changes on the books: overtime cut, a shift dropped, more product sold, an investment avoided. At a grid operator it may be customers connected sooner, or fewer customer minutes lost: minutes without power, added up over all customers.",
            "If extra output can be sold, value an hour at contribution margin: the sales price minus the variable costs, such as material and energy. You work out the extra running hours by multiplying the planned hours by the drop in percentage points. Let the client’s controller, the finance person who owns the numbers, check the sum."
          ],
          "why": [
            "Money only appears when a cost or an income changes on the books. Freed hours still cost the company the same wages, unless something is done with those hours.",
            "An extra running hour only pays if you sell the product it makes. So what counts is the profit such an hour adds, not the full sales price, because material and energy cost money too."
          ],
          "simpler": [
            "Think of a household that saves an hour a week by cooking faster. That hour is only money if you use it to work extra or no longer need to hire help at home. Otherwise the bills stay the same.",
            "Think of a market stall that stays open an extra hour. The gain is not what goes into the till, but what you keep after buying the goods and paying for the electricity. What you keep is the contribution margin."
          ],
          "example": {
            "kind": "worked",
            "text": "At a bottling plant, line 3 had downtime of 14% over 12 baseline weeks (weekly range 11 to 17%). In the 10 weeks after the changes it was 9% (range 7 to 11%), while line 4, untouched, stayed at 13%. The ranges barely overlap and the comparison line didn’t move, so the effect is very likely real.\n\nLine 3 is planned for 6,000 hours a year: 5 points less downtime is 300 extra running hours. The plant is sold out, so those hours become extra product: the controller values an hour at 450 euro contribution margin, so 300 × 450 = about 135,000 euro a year. You present it together with the controller, who checked it."
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "honest",
          "title": "Claiming honestly",
          "teach": [
            "A project often starts after an exceptionally bad month. After that, numbers drift back toward normal anyway, even without a project. That is called regression to the mean. Part of your gain may be that. A result that fades once you leave is another warning sign. So measure again three months after closing.",
            "Whether you need a formal statistical test is a point of debate. Most practitioners settle for a run chart, weekly values plotted over time, plus a comparison group. Don’t overclaim: “Downtime went from 12 to 8%. About one point is likely the lower summer volume; the rest we attribute to the changes.” Welcome a sceptical controller: the sponsor only really believes the number once their controller does, and that approval is worth more than your slide."
          ],
          "why": [
            "An exceptionally bad month is partly bad luck, and bad luck does not repeat. So the next month comes out better on average, even if nobody did anything.",
            "A number the controller has checked can be defended to the board. A number only you defend falls over as soon as somebody attacks it."
          ],
          "simpler": [
            "Think of a footballer who plays one exceptionally bad match and then gets a new coach. The next match goes better, even if the coach did nothing. That bad moment was mostly chance and went away on its own.",
            "Think of a house you want to sell. You trust a valuation that an independent valuer has checked sooner than the price the owner names. Whoever has checked it can also defend it afterwards."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Nice numbers, but sales were lower this quarter anyway. How much of this is really you?”",
      "recall": [
        {
          "q": "A line is planned for 5,000 hours a year. Downtime, as a share of those hours, drops by 4 percentage points. The line is sold out, so each extra running hour is worth 300 euro of contribution margin. What is the yearly value in euro?",
          "number": 60000,
          "tolerance": 500,
          "unit": "euro",
          "why": "5,000 × 0.04 = 200 extra running hours; 200 × 300 = 60,000 euro a year.",
          "hint": "Work out first how many extra running hours 4 percentage points of the planned hours are."
        },
        {
          "q": "Your project frees up 20 hours a week in a department. When are those hours actually money?",
          "options": [
            "As soon as the controller has multiplied the department’s hourly rate by the freed hours",
            "When something changes on the books, for example less overtime or one shift fewer",
            "When the saving is in the final report and the sponsor has confirmed it",
            "As soon as the after-measurement shows the department needs fewer hours a week"
          ],
          "answer": "When something changes on the books, for example less overtime or one shift fewer",
          "why": "Hours that are freed but not used change nothing financially. An hourly rate times hours is only a sum; it becomes money when overtime, a shift or sold product changes on the books."
        },
        {
          "q": "Downtime on line 3 fell after your project. Which evidence convinces the controller most that the change was the cause?",
          "options": [
            "That the weekly values after the change are below the average of the baseline",
            "That the shift leaders on line 3 say the new way of working works well",
            "That the drop was biggest in the first month after the change",
            "That a comparable line without the change did not fall in the same weeks"
          ],
          "answer": "That a comparable line without the change did not fall in the same weeks",
          "why": "If the line without the change stayed flat, season or volume cannot explain your gain. Lower weekly values alone can also be noise or season."
        },
        {
          "q": "The client’s controller, the finance person who owns the numbers, challenges your savings. What builds the most trust?",
          "options": [
            "Welcoming the question and going through the calculation together",
            "Defending the calculation with the baseline and your own check of the data",
            "Asking the sponsor to explain why the number is right",
            "Taking the saving out of the report until you have more data"
          ],
          "answer": "Welcoming the question and going through the calculation together",
          "why": "A number the controller signed off is believed; yours alone is not. Defending or removing it leaves their question unanswered."
        },
        {
          "q": "A team measures the lead time of requests. In the baseline the clock started at the customer’s phone call. In the after-measurement it starts at the registration in the system, on average a day later. The lead time looks a day shorter. What do you say?",
          "options": [
            "The drop is real, because the system is more accurate than a phone call",
            "The drop is partly a counting difference: start the clock at the same place and compare again",
            "The drop holds once you let the after-measurement run longer than the baseline",
            "The baseline can go, because the after-measurement is more recent and so better"
          ],
          "answer": "The drop is partly a counting difference: start the clock at the same place and compare again",
          "why": "The clock starts at a different moment, so the two measurements do not measure the same thing. First the same definition, then compare; more weeks or a new baseline does not fix that."
        }
      ],
      "practice": [
        {
          "q": "You set up a baseline for the downtime of a line. What must be the same as in the after-measurement? Select all that apply.",
          "kind": "all",
          "options": [
            "The size of the downtime, otherwise no improvement shows",
            "The definition of downtime",
            "The number of people working on the project",
            "The data source the stops come from",
            "The length of the period"
          ],
          "answers": [
            "The definition of downtime",
            "The data source the stops come from",
            "The length of the period"
          ],
          "why": "Definition, data source and period length must match, otherwise you compare two different things. The size of the downtime is exactly what you want to see change."
        },
        {
          "q": "You show the result of your project. Match each situation to what you do.",
          "kind": "match",
          "pairs": [
            [
              "The drop fits inside the normal up and down of the baseline",
              "Claim nothing yet and measure more weeks"
            ],
            [
              "A similar line without the change stayed flat in the same weeks",
              "The drop is probably real"
            ],
            [
              "The freed hours show up nowhere on the books",
              "Do not count them as money yet"
            ],
            [
              "The controller doubts your sum",
              "Go through the calculation with them together"
            ]
          ],
          "why": "Each situation needs its own move: noise calls for more weeks, a quiet comparison line gives confidence, hours are only money on the books, and a doubting controller you bring in."
        }
      ],
      "situation": {
        "scene": "You’re at a grid operator. Your project cut last-week cancellations, planned jobs called off in the final week before their date, from 18% to 9%. The sponsor, the manager who owns the project, wants to report “40,000 hours saved” to the board, based on a rough calculation by a team member.",
        "ask": "What do you say?",
        "model": "“The drop from 18 to 9% is solid, I’d lead with that. Before we put 40,000 hours in front of the board, can we check with the controller how it’s calculated and what it actually freed up, for example fewer wasted crew trips or more jobs done per week? A smaller number the controller backs is stronger than a big one someone can shoot down.”",
        "rubric": [
          "Leads with the measured result",
          "Questions the savings calculation before it goes to the board",
          "Involves the controller and translates hours into real effects"
        ],
        "pushback": {
          "lines": [
            "“The board likes a big number. 40,000 hours is what people will remember.”",
            "“Nobody is going to check the calculation. Why make it harder for ourselves?”"
          ],
          "model": "“I get it, a big number sticks. But if one board member asks how we got it, we can’t defend it. What we can prove: cancellations halved, from 18 to 9%. I’ll work out with the controller how many hours that really frees up, and turn it into one sentence that still sounds strong.”",
          "rubric": [
            "Acknowledges the appeal of a big number",
            "Holds to a result that can be defended",
            "Proposes a concrete, strong alternative message"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how you prove a project result in a way the controller accepts.",
      "terms": [
        {
          "term": "Baseline",
          "def": "The performance before the change, measured with the same definition as after."
        },
        {
          "term": "Noise",
          "def": "Normal week-to-week variation that is not caused by your change."
        },
        {
          "term": "Comparison group",
          "def": "A similar line or region without the change, to separate your effect from other causes."
        },
        {
          "term": "Contribution margin",
          "def": "Sales price minus variable costs such as material and energy: what one extra unit or hour of sold output adds to profit."
        },
        {
          "term": "Controller",
          "def": "The finance person at the client who owns the numbers and checks calculations of savings and costs."
        },
        {
          "term": "Regression to the mean",
          "def": "Numbers drifting back toward normal after an unusually bad or good spell, with or without your change."
        }
      ]
    },
    {
      "id": "pm.close.runchart",
      "gist": "On a run chart with the median as its line you look for patterns that are rarely chance: a shift, a trend or an outlier.",
      "title": "Reading a run chart",
      "pre": [
        {
          "q": "You plot the weekly scrap figures, the share of production that is thrown away, over time and draw a centre line through them. Why do many improvers choose the median rather than the average?",
          "options": [
            "The median is the value that occurs most often, so it shows what an ordinary week looks like",
            "One extreme week barely moves the median, and half the points lie above it",
            "An average of percentages is not valid, whereas a median of percentages is valid",
            "The median belongs to a control chart and the average to a run chart, as agreed by convention"
          ],
          "answer": "One extreme week barely moves the median, and half the points lie above it",
          "why": "The median is the middle number: half lies above, half below. That is why the counting rules of a run chart work with it, and one outlier hardly moves it."
        }
      ],
      "parts": [
        {
          "id": "median",
          "title": "The median as a centre line",
          "teach": [
            "Five weeks of scrap, the share of production that is thrown away: 6, 9, 5, 7 and 20%. Put them from low to high: 5, 6, 7, 9, 20. The middle number, 7, is the median. The mean is 9.4: that one outlier of 20 pulls it up, and barely moves the median. With an even number of values, take the mean of the two middle ones.",
            "A run chart is the simplest chart for showing a result: weekly values in time order, with one horizontal line through them. That line is the median. Draw the median of the baseline and extend it into the weeks after the change. That shows whether the new points sit differently from before."
          ],
          "why": [
            "The median only looks at the order of the values, not at how big they are. One extreme number therefore only moves itself to the end of the row.",
            "The median of the baseline is your normal level. By extending it you see at once whether new points keep landing on a different side of that level."
          ],
          "simpler": [
            "Think of a row of people in order of height, with a giant basketball player at the far end. The person in the middle stays just as tall, however tall the giant is. The average height of the group does get pulled up.",
            "Think of a gauge in a ditch with a mark for the usual water level. You leave the mark and read the water against it later. That shows at once whether the water stands above or below it, without measuring everything again."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "shift",
          "title": "The shift",
          "teach": [
            "Do the first weeks after your change all lie under the old median? Then you are looking at a shift: six or more points in a row on the same side of the median. By chance that rarely happens, because an ordinary week falls above or below the line about equally often, like heads or tails. Perla, Provost and Murray described a set of rules in 2011 that is widely used in healthcare and works in factories too.",
            "Points exactly on the median are skipped; they neither count nor break the run. If four weeks after the change lie below, then one exactly on the line and then two below, you count six in a row: a shift."
          ],
          "why": [
            "If nothing changes in the process, each week falls above or below the median about equally often. Six in a row on the same side then rarely happens, so it points to a real change.",
            "A point exactly on the line picks no side. So it can neither strengthen a run nor interrupt it."
          ],
          "simpler": [
            "Think of a coin that lands heads six times in a row. Heads once is nothing special, six times in a row is suspicious. Then you start to wonder whether the coin is fair.",
            "Think of a row of people who all say yes, with one in between who votes blank. A blank vote is not a no, so the row of yes votes is not broken. It does not count as a yes either."
          ],
          "example": {
            "kind": "worked",
            "text": "At a plastics processor, a factory that injection-moulds trays, you measure scrap for 12 weeks: 6.8 · 5.9 · 7.4 · 6.1 · 5.2 · 6.6 · 5.7 · 7.9 · 6.0 · 5.4 · 6.9 · 5.8%. Sorted, 6.0 and 6.1 sit in the middle, so the median is 6.05%.\n\nAfter the new set-up card for mould changes: 5.1 · 4.8 · 5.5 · 4.2 · 4.9 · 5.0 · 4.6%. Seven points in a row under the median: a shift. Not a trend, because the points go up and down.\n\nIn your closing report you write: “Since the set-up card, scrap has been under the old median of 6.05% in all seven weeks; median now 4.9%.” No claim on one week, but a pattern that rarely happens by chance."
          },
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "trend",
          "title": "Trend and astronomical point",
          "teach": [
            "The second rule is the trend: five or more points in a row that all rise or all fall. Two equal values in a row count as one. A trend is not the same as a shift: the points keep moving in the same direction, instead of staying on one side of the line.",
            "The third is the astronomical point: a point so clearly different that everyone looking at the chart agrees. Look for its cause, such as a breakdown or a counting error. There is also a rule about too few or too many crossings of the median; you usually leave that to the software."
          ],
          "why": [
            "By chance, a row of points rarely moves the same way five times in a row. Such a row points to something that works through slowly, like wear or a habit that is changing.",
            "A point that far from the rest does not belong in the ordinary up and down. There is usually an identifiable cause behind it, such as a breakdown or a counting error."
          ],
          "simpler": [
            "Think of a child who is measured as taller five months in a row. One month taller is nothing, five months in a row shows that the child is really growing. A row that keeps going one way points to something that works through.",
            "Think of a thermometer that suddenly shows polar winter in the middle of summer. Everyone sees that is wrong. You look for the cause first, such as a broken sensor, before you do anything with it."
          ],
          "pictures": [
            {
              "id": "pm.close.runchart.rules",
              "alt": "Table of the three run chart rules: shift, trend and astronomical point, each with the pattern that counts."
            }
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "limits",
          "title": "Limits and pitfalls",
          "teach": [
            "The limits are conventions, not laws of nature: some sources use eight points for a shift in long series, or six for a trend. It is also often said that you need about ten points before the rules mean anything. Statisticians who prefer a control chart, a chart with calculated limits, find the run chart crude. For a close-out it is usually enough: everyone understands it in a minute.",
            "Typical mistakes: bringing one good week as proof; changing the definition halfway, so before and after can no longer be compared; or letting the y-axis, the vertical axis, start at 4% so that a small drop looks dramatic. Say which rule you see when you show the chart: “Since week 13, all nine points are under the old median.” Ask yourself: “Would I see this pattern even if nothing had changed?”"
          ],
          "why": [
            "How strict a rule is, is a trade-off between raising the alarm too soon and missing a real change. Different sources pick a different point.",
            "A chart works on the eye. A cut-off axis or a short series makes chance look like a real change, and that is exactly what you want to be able to rule out."
          ],
          "simpler": [
            "Think of a smoke alarm that you can set to sensitive or insensitive. If it is too sensitive, it goes off when you cook. If it is too insensitive, it misses a real fire. Every setting is an agreement.",
            "Think of a salesperson who draws a bar chart whose axis only starts at a high number. A small difference then looks huge. The eye falls for it, so always look at where an axis starts."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear on projects: “Last week we were at 4%. Isn’t that the proof?”",
      "recall": [
        {
          "q": "Downtime in the baseline was 8, 11, 9, 14, 10, 12 and 9% over seven weeks. What is the median, in percent?",
          "number": 10,
          "tolerance": 0.1,
          "unit": "%",
          "why": "Sorted: 8, 9, 9, 10, 11, 12, 14. With seven values, the fourth is the middle one.",
          "hint": "Sort the seven values from low to high and find the middle one."
        },
        {
          "q": "You look at the run chart of downtime after the change. Which series counts as a shift?",
          "options": [
            "Five weeks in a row below the median, with falling values",
            "The average of the weeks after the change lies below the old median",
            "Seven weeks in a row on the same side of the old median",
            "One week so far below the median that everyone sees it"
          ],
          "answer": "Seven weeks in a row on the same side of the old median",
          "why": "A shift is six or more points in a row on one side of the median. Five falling points are a trend, one striking point is an outlier and a lower average can be noise."
        },
        {
          "q": "After the change, five weeks lie below the median, then one week exactly on the median, then two weeks below again. What does the rule say?",
          "options": [
            "No shift: the point on the median breaks the run, so you start counting again from zero",
            "Too early to say: a shift needs at least ten points",
            "A trend, because the points are low and stay low",
            "A shift: the point on the median does not count, so seven lie in a row"
          ],
          "answer": "A shift: the point on the median does not count, so seven lie in a row",
          "why": "You skip points on the median. That leaves seven points in a row below the median, more than six."
        },
        {
          "q": "Three months after closing you look at downtime again. Five weekly points in a row are each slightly higher than the one before, but still below the old median. What do you do?",
          "options": [
            "Nothing: the points are still below the old median, so the result holds",
            "See it as a signal and ask the owner in the line what has changed",
            "Wait until six points lie above the old median, because that would make it a shift",
            "Recalculate the median with the new points included, so the chart fits again"
          ],
          "answer": "See it as a signal and ask the owner in the line what has changed",
          "why": "Five points in a row that rise are a trend, even below the median. You ask the owner in the line; you do not fix it yourself."
        },
        {
          "q": "A colleague shows a run chart on a slide whose y-axis starts at 4%. Scrap drops from 6.3 to 4.2%, which looks dramatic. What do you say?",
          "options": [
            "That a cut-off axis makes a small drop look bigger; start at zero or note that the axis is cut off",
            "That a cut-off axis is perfectly normal, because it shows the small differences better",
            "That the drop counts once the median of the baseline has dropped as well",
            "That you had better give the drop in percent rather than in percentage points"
          ],
          "answer": "That a cut-off axis makes a small drop look bigger; start at zero or note that the axis is cut off",
          "why": "A cut-off axis enlarges the difference to the eye, while the drop itself stays the same size. Drawing the axis honestly, or saying it is cut, stops the eye being misled; the median and the unit do not fix that."
        }
      ],
      "practice": [
        {
          "q": "You read the run chart of a project. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Sort the baseline weekly values from low to high and find the median",
            "Extend the median into the weeks after the change",
            "Check for six or more points in a row on the same side, skipping points on the line",
            "Check for five or more points in a row that keep rising or falling, and for an astronomical point",
            "Say which rule you see"
          ],
          "why": "First you fix the centre line and extend it, then you look for patterns, and only then do you name the rule. Naming a pattern without the line leaves nothing to set it against."
        },
        {
          "q": "You look at the weekly points of a run chart. Match each pattern to what it is.",
          "kind": "match",
          "pairs": [
            [
              "Seven weeks in a row under the old median",
              "A shift"
            ],
            [
              "Five weeks in a row, each lower than the one before",
              "A trend"
            ],
            [
              "One week so far off that everyone sees it",
              "An astronomical point"
            ],
            [
              "One week exactly on the median",
              "Skip it: it neither counts nor breaks the run"
            ]
          ],
          "why": "A shift stays on one side of the line, a trend keeps moving the same way, an astronomical point stands apart, and a point on the line picks no side."
        }
      ],
      "situation": {
        "scene": "You are at a plastics processor. The production manager wants to tell the steering group, the meeting where the sponsor and managers take decisions, that scrap is down “by a third”. He shows one bar: the best week after the change, 4.2%, next to the baseline mean, 6.3%.",
        "ask": "What do you suggest?",
        "model": "“The result is real, so let’s show it in a way nobody can argue away. I’d show the run chart with every week: seven in a row below the old median, median now 4.9%. That is a drop of about a fifth, and it is holding. The best week on its own can be dismissed as luck.”",
        "rubric": [
          "Acknowledges that the result is real",
          "Proposes the run chart with every week instead of one best week",
          "Gives an honest number and the pattern that supports it"
        ],
        "pushback": {
          "lines": [
            "“A third sounds much better than a fifth. The director only remembers the number.”",
            "“Nobody in the steering group understands a chart full of dots.”"
          ],
          "model": "“True, a third sounds better, until the controller asks which week that was. A fifth that holds for seven weeks is stronger. I’ll keep the chart simple: one line for before, today’s points below it, and one sentence. Shall I show it to you tomorrow?”",
          "rubric": [
            "Acknowledges the wish for a big number",
            "Holds on to an honest, defensible claim",
            "Simplifies the chart and proposes a concrete next step"
          ]
        }
      },
      "sayIt": "Explain to a production manager in 60 seconds how a run chart shows that an improvement is real.",
      "terms": [
        {
          "term": "Run chart",
          "def": "A chart of values in time order with the median as the centre line."
        },
        {
          "term": "Median",
          "def": "The middle value when you sort the values from low to high: half lie above, half below."
        },
        {
          "term": "Shift",
          "def": "Six or more points in a row on the same side of the median; points on the median do not count."
        },
        {
          "term": "Trend",
          "def": "Five or more points in a row that all rise or all fall."
        },
        {
          "term": "Astronomical point",
          "def": "One point so clearly different that everyone sees it; you look for the cause."
        }
      ]
    },
    {
      "id": "pm.close.attribution",
      "gist": "Separate your own effect with a comparison line (difference-in-differences) and normalise per unit, because more than your measure always changes during a project.",
      "title": "Separating your own effect",
      "pre": [
        {
          "q": "Downtime on the line where your project ran fell from 20 to 15%. On a comparable line without the project it fell from 18 to 16% in the same weeks. How many percentage points can you most fairly attribute to the project?",
          "options": [
            "5 percentage points",
            "7 percentage points",
            "3 percentage points",
            "2 percentage points"
          ],
          "answer": "3 percentage points",
          "why": "Your line fell 5 points, the comparison line 2 points without the project. Whatever hit both lines you subtract: 5 − 2."
        }
      ],
      "parts": [
        {
          "id": "confounder",
          "title": "What else changed",
          "teach": [
            "Your project runs on packing line A and downtime falls. But in the same months the volume also fell and new people arrived. A factor like that, which also influences the result, is called a confounder. So the question at the end is not “is it better?” but “how much better than it would have been without us?” You can never know that for sure, but you can estimate it reasonably."
          ],
          "why": [
            "A result usually has more than one cause, and your measure is only one of them. What would have happened without you cannot be measured, only estimated with a comparison."
          ],
          "simpler": [
            "Think of a pupil who gets a higher mark after extra tutoring. Maybe the tutoring did it, but the test may also have been easier, or the pupil may have practised more alone. The tutoring is one of the possible causes."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "did",
          "title": "Difference-in-differences",
          "teach": [
            "On your line, downtime falls from 16 to 12%. On a comparable line without a project it also falls in the same weeks, from 15 to 13%. So not all of it is your doing. Work out the change on your line, and the change on a comparable line without the project. The difference between the two is your estimated effect: 4 points minus 2 points, so 2 percentage points. That method is called difference-in-differences.",
            "Economists use the method a lot. A classic example is the study by Card and Krueger (1994) of the minimum wage in fast-food restaurants in two American states: in one state the wage went up, in the other it did not. For a line or region it works the same way."
          ],
          "why": [
            "The comparison line shows what happened to downtime without your project. Whatever happened there would also have happened on your line, so you subtract it.",
            "In that study the neighbouring state lived through largely the same economy but did not get the new wage. So the difference between the states gave the effect of the wage, apart from what hit both states."
          ],
          "simpler": [
            "Think of two colleagues who get the same pay rise from the collective agreement in the same week. One also gets a bonus on top. That one’s extra amount is the bonus; the pay rise was shared with the other.",
            "Think of two neighbourhood supermarkets in the same town. One lowers its prices, the other does not. By looking at how both shops do compared with a year earlier, you see what the price cut did and what the whole town did."
          ],
          "pictures": [
            {
              "id": "pm.close.attribution.did",
              "alt": "Flow chart of difference-in-differences: the change on your line, the change on a comparable line without the project, and the difference between the two as the estimated effect."
            }
          ],
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "parallel",
          "title": "The parallel trend",
          "teach": [
            "The method rests on one assumption: parallel trends. Without the project, both lines would have followed about the same course. Check that in the baseline: did the two run charts move up and down together before the project? The level may differ, the course may not.",
            "If the comparison line already moved very differently before the project, it is not a good comparison. Pick another, preferably with the same machines and the same product, or say honestly that the effect is uncertain."
          ],
          "why": [
            "You subtract the change on the comparison line as if it would also have happened on your line. That only holds if both lines already moved together before the project.",
            "A line with a different course also changes differently without your project. Then you subtract a difference that has nothing to do with you, and you estimate the effect wrongly."
          ],
          "simpler": [
            "Think of two cars that drive behind each other along the same road the whole trip, one a bit faster. If one brakes suddenly, you can tell what the other would have done without braking. If they drive on different roads, one tells you nothing about the other.",
            "Think of a hair salon in a busy shopping street and one in a quiet village. If the shopping-street salon gets more customers after a new lamp above the door, the village customer count says little about what the shopping street would have had without the lamp."
          ],
          "example": {
            "kind": "faded",
            "text": "At a food plant your project ran on packing line A. Downtime on A: 15% in the baseline, 10% after. Packing line B, with the same machines and no project: 14% before, 12% after. In the baseline, A and B moved up and down together week by week.\n\nThe sponsor wants to report “5 points less downtime”.",
            "ask": "How big is the effect you can attribute to the project, and what do you check before you report it?",
            "reveal": "Difference-in-differences: A changed 10 − 15 = −5 points, B changed 12 − 14 = −2 points. The effect of the project is −5 − (−2) = −3 points.\n\nThe parallel trend is reasonable, because A and B moved together before the project. Still check why B improved too: for example a new maintenance contract for the whole plant. You report: “About 3 points from the project; the other 2 we also see on line B.”"
          },
          "ask": [
            "r1",
            "c2"
          ]
        },
        {
          "id": "normalise",
          "title": "Calculating per unit",
          "teach": [
            "A line first scrapped 600 pieces and then 800. That looks worse. But the line first made 20,000 pieces and then 40,000. Per 1,000 pieces, scrap fell from 30 to 20. That is why you use normalising: calculate per unit, such as scrap per 1,000 pieces or breakdowns per 100 running hours. More production gives more scrap in pieces, even if the process got better.",
            "Pick the unit that really moves with the work: pieces for scrap, running hours for breakdowns, requests for errors in requests. Fix the choice in the definition of the baseline, so before and after are measured the same way."
          ],
          "why": [
            "More production means more chances for an error, even if the chance per piece falls. Dividing by the quantity compares the chance per piece rather than the total.",
            "A unit that does not scale with the amount of work corrects too much or too little. The unit belongs in the same definition as the rest, otherwise the denominator changes between measurements."
          ],
          "simpler": [
            "Think of a baker who throws away more loaves this year than last year, because they also baked many more loaves. Look at loaves thrown away per hundred baked, and you see whether they really got sloppier.",
            "Think of a car’s fuel use. Litres per hundred kilometres compares trips fairly, litres per trip does not, because one trip is much longer. You pick the measure that scales with what you do."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "credit",
          "title": "Attention and credit",
          "teach": [
            "People often work differently when they know they are being watched. That is called the Hawthorne effect, after factory experiments at Western Electric in the 1920s. Later re-analyses (Levitt and List, 2011) found the famous result weaker than the legend, so how strong it is, is disputed. Still, some attention effect is plausible. So measure again when the attention is gone.",
            "How much credit do you take? If a maintenance project ran at the same time, claim together, or split the effect with a justification, not with a feeling. Typical mistake: not looking for a comparison because “every line is different”. An imperfect comparison with the differences noted is better than none. A sharp question for the sponsor: “What else changed in this period that I don’t know about?”"
          ],
          "why": [
            "People who know they are watched pay closer attention and work more carefully. That can be part of your gain, and that part disappears once the attention is gone.",
            "Two measures at the same time give one measured result, and that does not split up by itself. A split by feeling is easy to challenge, a split with a justification much less so."
          ],
          "simpler": [
            "Think of a driver who slows down as soon as they see a police car in the mirror. When the car is gone, they drive as before. What remains after the attention has gone is the real effect.",
            "Think of two colleagues who set a sales record together. Whoever says it was their doing cannot prove it without figures per person. It is fairer to celebrate together, or let the split follow from what you can measure."
          ],
          "ask": [
            "r3",
            "c3"
          ]
        }
      ],
      "said": "What you hear on projects: “Line B got better too, and you did nothing there. How do you know it’s because of you?”",
      "recall": [
        {
          "q": "At a grid operator, last-week cancellations, planned jobs that get scrapped at the last minute, fell from 18 to 9% in region North (with the project). In region South (without the project) they fell from 17 to 14% in the same period. How many percentage points of drop do you attribute to the project with difference-in-differences?",
          "number": 6,
          "tolerance": 0.1,
          "unit": "percentage points",
          "why": "North: 9 − 18 = −9. South: 14 − 17 = −3. Effect: −9 − (−3) = −6, so a drop of 6 points.",
          "hint": "Work out how many points each region changed, then subtract South’s drop from North’s."
        },
        {
          "q": "You compare line A, with the project, to line B, without it. In the baseline B swung up and down a lot and A hardly moved. What does that mean for your difference-in-differences?",
          "options": [
            "The parallel trend does not hold well: pick another comparison line or report the effect as uncertain",
            "It does not matter much, because the level of the two lines does not have to be the same",
            "You work out the difference over a longer period, and then it averages out by itself over time",
            "You take the average of both lines as the new baseline and compare against that"
          ],
          "answer": "The parallel trend does not hold well: pick another comparison line or report the effect as uncertain",
          "why": "The method only works if, without the project, the lines would have followed about the same course. The level may differ, the course may not; with a deviating line you estimate the effect wrongly."
        },
        {
          "q": "Before the project a line scrapped 1,200 pieces out of 40,000 produced. After, 1,350 out of 60,000. How many scrapped pieces per 1,000 produced is that after?",
          "number": 22.5,
          "tolerance": 0.1,
          "unit": "per 1,000 pieces",
          "why": "1,350 / 60 = 22.5 per 1,000 pieces, against 1,200 / 40 = 30 before. In pieces scrap rose; per unit it fell.",
          "hint": "Divide the scrapped pieces by the number of thousands produced."
        },
        {
          "q": "The sponsor wants to stop measuring: the after-measurement shows a clear drop. Why do you still measure once more when the project no longer looks over their shoulders?",
          "options": [
            "Because the comparison line shows its own improvement after closing",
            "Because part of the gain may be attention that fades; what remains is the real result",
            "Because the controller signs a saving after a full year cycle of data",
            "Because the baseline has to be set again after closing, with the new way of working"
          ],
          "answer": "Because part of the gain may be attention that fades; what remains is the real result",
          "why": "That is the Hawthorne effect. How strong it is, is disputed, but what remains when the attention is gone is the real result."
        },
        {
          "q": "On line A, downtime falls after your project. In the same months the volume also fell because of a quiet season. What do you tell the sponsor?",
          "options": [
            "That the drop is from the project, because volume goes up and down on its own anyway",
            "That you can say something once the volume is back at the old level",
            "That the volume is a confounder: part of the drop may come from it, so you look for a comparison",
            "That the change in volume does not matter if the baseline was long enough"
          ],
          "answer": "That the volume is a confounder: part of the drop may come from it, so you look for a comparison",
          "why": "A factor that also influences the result can explain part of the drop. A comparable line without the project lets you estimate your share; a long baseline does not take the volume out."
        },
        {
          "q": "Breakdowns on a line rose from 12 to 15 a month, but the line also ran many more hours. How do you make the comparison fair?",
          "options": [
            "Keep counting breakdowns per month, because a breakdown is a breakdown",
            "Calculate breakdowns per 100 running hours, in the baseline and after",
            "Take the month with the most breakdowns as the yardstick",
            "Leave the running hours out of the comparison, so the breakdowns stand on their own"
          ],
          "answer": "Calculate breakdowns per 100 running hours, in the baseline and after",
          "why": "More running hours give more chances for a breakdown, even if the process got better. Per 100 running hours you compare the chance per hour rather than the total."
        }
      ],
      "practice": [
        {
          "q": "Your project ran on a line and downtime fell. What else may have influenced the result? Select all that apply.",
          "kind": "all",
          "options": [
            "The sponsor’s opinion of the project",
            "A second project that ran on the line in the same weeks",
            "New people on the line",
            "A quieter season than in the baseline",
            "A different product mix than in the baseline"
          ],
          "answers": [
            "A second project that ran on the line in the same weeks",
            "New people on the line",
            "A quieter season than in the baseline",
            "A different product mix than in the baseline"
          ],
          "why": "A second project, new people, the season and the product mix change the result itself. What the sponsor thinks does not touch the line’s downtime."
        },
        {
          "q": "You want to estimate your own effect with difference-in-differences. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Pick a comparable line without a project",
            "Work out the change on both lines: after minus baseline",
            "Take the difference between those two changes",
            "Report that difference as the estimated effect, with the assumption behind it"
          ],
          "why": "First you pick what you compare with, then you work out the two changes, then you take the difference, and only then do you report it, with the assumption behind it."
        },
        {
          "q": "You use a comparison line for difference-in-differences. Match each situation to what you do.",
          "kind": "match",
          "pairs": [
            [
              "The comparison line moved very differently from your line before the project",
              "Pick another comparison line or call the effect uncertain"
            ],
            [
              "Both lines moved up and down together before the project",
              "The parallel trend is plausible"
            ],
            [
              "The comparison line improved too, without a project",
              "Do not credit that improvement to the project"
            ],
            [
              "The lines differ in level but move together",
              "No problem: the course counts, not the level"
            ]
          ],
          "why": "The method needs the same course before the project. A different course calls for another line, the same course gives confidence, and a difference in level is no objection."
        },
        {
          "q": "A maintenance project that also reduces downtime ran on your line at the same time. Downtime fell. What is the fairest thing to do?",
          "options": [
            "Claim the whole effect, because your project reported it first",
            "Claim nothing, because the effect cannot be separated cleanly",
            "Claim the effect together, or split it with a justification, such as a measurement per measure",
            "Give half to the one and half to the other, because that is easy to explain"
          ],
          "answer": "Claim the effect together, or split it with a justification, such as a measurement per measure",
          "why": "Two measures give one measured result. Claiming together or splitting with a justification can be defended; a split by feeling cannot, and claiming nothing leaves a gain on the table."
        }
      ],
      "situation": {
        "scene": "You are closing a project at a metalworking company: lead time for orders in the CNC department, the department with computer-controlled milling machines, fell from 15 to 10 working days. In the same months order volume fell by 20%, and the sponsor wants to attribute the whole effect to the project.",
        "ask": "What do you say to the sponsor?",
        "model": "“The drop is great, and part of it is certainly the new planning. But with 20% fewer orders, lead time also gets shorter on its own. I’d compare it with the sawing department, which had the same lower volume without the project, and with baseline weeks of similar volume. Then we can say which part is ours.”",
        "rubric": [
          "Acknowledges the result and the project’s share",
          "Names the lower volume as a confounder",
          "Proposes a concrete comparison to separate the effect"
        ],
        "pushback": {
          "lines": [
            "“If we start watering it down ourselves, nothing will be left.”",
            "“Volume always fluctuates. Surely you don’t need to correct for that?”"
          ],
          "model": "“Plenty will be left, and what remains is ours. Twenty percent fewer orders is not a normal fluctuation; the controller will see it at once. If we correct it ourselves, the number stands firm. I’ll work it out this week and show you on Friday what holds up.”",
          "rubric": [
            "Acknowledges the worry that the result gets smaller",
            "Holds on to correcting for the large drop in volume",
            "Promises a concrete calculation with a date"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how difference-in-differences works and why you need a comparison line.",
      "terms": [
        {
          "term": "Confounder",
          "def": "Something other than your project that affects the result in the same period, such as volume or season."
        },
        {
          "term": "Difference-in-differences",
          "def": "The change on your line minus the change on a comparable line without the project."
        },
        {
          "term": "Parallel trends",
          "def": "The assumption that both lines would have moved roughly the same way without the project."
        },
        {
          "term": "Normalising",
          "def": "Converting to a fixed unit, such as per 1,000 pieces, so a different volume does not distort the comparison."
        },
        {
          "term": "Hawthorne effect",
          "def": "Working better just because there is attention; the original evidence is disputed."
        }
      ]
    },
    {
      "id": "pm.close.claim",
      "gist": "A claim that holds up is annualised on the median, separates one-off from recurring, counts net and gives a range with its assumptions.",
      "title": "A claim that holds",
      "pre": [
        {
          "q": "The new daily review brings 10,000 euro a month in extra output and costs 3,000 euro a month in people’s time. What do you put in the final report as the yearly gain?",
          "options": [
            "120,000 euro gross, because the review time is time people spend anyway",
            "36,000 euro, because the cost of the review is what is certain",
            "156,000 euro, because the review also prevents costs elsewhere in the plant",
            "84,000 euro net, with the gross calculation of 120,000 euro alongside"
          ],
          "answer": "84,000 euro net, with the gross calculation of 120,000 euro alongside",
          "why": "Net is 10,000 − 3,000 = 7,000 euro a month, 84,000 a year. Review time is real time of real people; with the gross sum alongside, the controller can check it."
        }
      ],
      "parts": [
        {
          "id": "annualise",
          "title": "Converting to a year",
          "teach": [
            "After eight weeks the sponsor wants a yearly amount. Converting it is called annualising: turning an effect from a few weeks into a year. Use the median of all weeks after the change, not the best weeks. And use the number of weeks the plant really runs, not 52.",
            "Correct for the season. Ten weeks in a quiet summer say little about a busy autumn: if the effect grows with volume, you do not simply stretch the summer weeks to the whole year."
          ],
          "why": [
            "A year is made of ordinary weeks and best weeks. If you use the best weeks, you overstate the year, and weeks when the plant is closed bring in nothing.",
            "The effect of a measure often depends on how much there is to do. In a quiet period there is less to improve or sell, so the outcome differs per season."
          ],
          "simpler": [
            "Think of a hiker who works out how far they will get in a year. If they take their best day as the yardstick and also count the days they stay at home, they end up far too far. Using an ordinary day and real walking days is fairer.",
            "Think of an ice-cream seller who sells little in a rainy week. You do not work out the yearly turnover by stretching that one week. Summer and winter are different weeks."
          ],
          "ask": [
            "r1",
            "c2"
          ]
        },
        {
          "id": "oneoff",
          "title": "One-off or recurring",
          "teach": [
            "Say your project delivers two things: 80,000 euro less stock and 20,000 euro a year less overtime. The stock frees cash once: a one-off effect. Less overtime comes back every year, as does one shift fewer. An investment that is no longer needed is one-off again. That difference is the controller’s first question. Never add the two into one yearly amount. Put them separately in your closing report, each on its own line."
          ],
          "why": [
            "Stock that you cut once does not need to be cut again: the cash is freed once. Less overtime saves wages again every year."
          ],
          "simpler": [
            "Think of a household that sells an old car and also pays less for subscriptions every month. The car money comes in once. The lower subscriptions you notice every year. If you put them together in one yearly amount, it looks as if the car earns money every year."
          ],
          "ask": [
            "r5",
            "c0"
          ]
        },
        {
          "id": "net",
          "title": "Net and payback",
          "teach": [
            "Calculate net. The net benefit is the gross benefit minus what the new way of working costs on an ongoing basis: the daily 15-minute review with five people, an extra sensor, licences. That way, no benefit appears that in reality flows away again.",
            "Then the payback period: the project cost divided by the net benefit per month. It tells you after how many months the project has paid itself back. At close-out you calculate it again, with measured figures instead of the estimate from the start. On a small improvement project many managers hope for under a year; every company has its own norm."
          ],
          "why": [
            "A new way of working costs time or money every week to keep going. What the controller sees on the books is what remains after those ongoing costs.",
            "You want to know how long it takes before the benefit has caught up with the investment. Dividing by the monthly net benefit gives that number of months."
          ],
          "simpler": [
            "Think of a shop that gets more customers thanks to a new till system, but pays a monthly subscription for it. The extra customers are not the profit. What is left after the subscription is the profit.",
            "Think of a solar panel that saves a fixed amount on the electricity bill each month. Divide the purchase price by that monthly amount, and you know after how many months it has paid for itself."
          ],
          "example": {
            "kind": "faded",
            "text": "At a dairy plant the project produced, over ten weeks, a median of 6 extra running hours a week on line 2. The plant is sold out; the controller values a running hour at 400 euro contribution margin. The plant runs 48 weeks a year.\n\nThe new daily review costs five people a quarter of an hour a day, five days a week; an hour of those people costs 50 euro. The project cost 45,000 euro.",
            "ask": "What is the net benefit per year, what is the payback period, and how do you put it in the report?",
            "reveal": "Gross: 6 × 48 = 288 hours × 400 = 115,200 euro a year. Ongoing costs: 5 × 0.25 hours × 5 days × 48 weeks = 300 hours × 50 = 15,000 euro. Net: about 100,000 euro a year, or about 8,350 euro a month.\n\nPayback: 45,000 / 8,350 ≈ 5.4 months. In the report: “Net 80,000 to 110,000 euro a year, depending on whether the 6 hours also hold in the busy autumn; paid back in about half a year.”"
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "range",
          "title": "A range with assumptions",
          "teach": [
            "Give a range, not a falsely certain number: “between 80,000 and 110,000 euro a year, probably around 100,000”, with the assumptions alongside. A range shows what you know and what still depends on an assumption.",
            "Allow for the ramp-up: in the first year you often do not reach the full effect, because it takes a while before everyone has mastered the new way of working. If you expect only a share of the full effect in the first year, you multiply the full yearly amount by that share."
          ],
          "why": [
            "An estimate always has a margin, because an assumption can turn out wrong. A range shows the reader that margin, instead of leaving them to guess it.",
            "At the start, not everyone knows the new way of working well. The full effect only comes when it runs by itself."
          ],
          "simpler": [
            "Think of a route planner that gives an arrival time with a margin, around lunchtime with a chance of traffic. That is more honest than one exact minute, because traffic cannot be predicted. The margin shows what you do not know.",
            "Think of a new employee who is paid for a full-time job. In the first months they do not yet deliver the full work, because they have to learn. If you count on the full work from day one, you overstate the first year."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "verdict",
          "title": "Gross, net and pitfalls",
          "teach": [
            "What experts argue about: report gross or net? Consultancies like to quote gross; controllers want net. Choose net and show the gross sum.",
            "Typical mistake: multiplying ten weeks of effect by 52, forgetting the ongoing costs, and adding the one-off stock cash on top. Then you have a number that falls over at the first question. A sharp question for yourself: “Which assumption halves this number if it is wrong?”"
          ],
          "why": [
            "A gross number is bigger and sounds better, but the controller has to be able to lay it next to the books. What counts there is what the company really keeps.",
            "Three mistakes pile up: too many weeks, too few costs and cash that comes only once. Each one makes the number bigger than what the books show."
          ],
          "simpler": [
            "Think of a gross and a net salary. The boss names the gross amount, because it sounds bigger. What you can spend is the net amount. The bookkeeper looks at what really remains.",
            "Think of someone who works out their yearly income by stretching one good month, forgetting the fixed costs and adding an inheritance. At the end of the year that number does not match their bank account."
          ],
          "ask": [
            "r4",
            "c3"
          ]
        }
      ],
      "said": "What you hear on projects: “Just do ten weeks times five and we have an annual figure.”",
      "recall": [
        {
          "q": "A project cost 30,000 euro. The new way of working brings a gross 7,000 euro a month and costs an ongoing 2,000 euro a month in extra meeting time. What is the payback period, in months?",
          "number": 6,
          "tolerance": 0.1,
          "unit": "months",
          "why": "Net per month: 7,000 − 2,000 = 5,000 euro. Payback: 30,000 / 5,000.",
          "hint": "First subtract the running costs from the monthly benefit."
        },
        {
          "kind": "best",
          "q": "After eight weeks the sponsor asks for a yearly amount. The plant runs 46 weeks a year and those eight weeks fell in a quiet summer. What is the best way to convert the effect?",
          "options": [
            "The median of the best four weeks times 46, because they show what the line can do",
            "The median of all eight weeks times 46, with a correction for the quiet season",
            "The average of the eight weeks times 52, because that gives you a whole year",
            "The median of all eight weeks times 46, without saying anything about the season"
          ],
          "answer": "The median of all eight weeks times 46, with a correction for the quiet season",
          "close": "The median of all eight weeks times 46, without saying anything about the season",
          "why": "The median of all weeks is honest, 46 is the real number of running weeks and the correction takes the summer season out of the amount. The last option stretches the quiet summer weeks without correction, so the yearly amount is off."
        },
        {
          "q": "The controller asks how sure your yearly amount is. The effect is measured at about 60,000 euro, but it depends on the busy autumn and the ramp-up. How do you present it?",
          "options": [
            "As one amount of 60,000 euro, with the calculation in the appendix",
            "As the lowest amount you are sure of, without the assumptions",
            "As a range of 45,000 to 70,000 euro, with the assumptions alongside",
            "As a percentage of the baseline, so the controller converts it to euro"
          ],
          "answer": "As a range of 45,000 to 70,000 euro, with the assumptions alongside",
          "why": "A range with assumptions shows what you know and what you do not. The controller can check each assumption; a falsely certain amount falls at the first question."
        },
        {
          "q": "A project gives 3 extra running hours a week on a sold-out line. A running hour is worth 500 euro contribution margin and the line runs 46 weeks a year. Because of ramp-up you expect 75% of the full effect in the first year. What is the value in the first year, in euro?",
          "number": 51750,
          "tolerance": 100,
          "unit": "euro",
          "why": "Full year: 3 × 46 × 500 = 69,000 euro. First year: 0.75 × 69,000.",
          "hint": "Work out the full-year value first, then apply the ramp-up percentage."
        },
        {
          "q": "The sponsor wants a slide saying “saving: 150,000 euro a year”. That is the gross amount; the new way of working costs 40,000 euro a year on an ongoing basis. What do you put in the closing report?",
          "options": [
            "Net 110,000 euro a year, with the gross sum alongside",
            "Gross 150,000 euro, because the costs belong to the line and not to the project",
            "The average of gross and net, so both sides can agree",
            "Gross 150,000 euro, with the ongoing costs in a footnote"
          ],
          "answer": "Net 110,000 euro a year, with the gross sum alongside",
          "why": "The controller lays the number next to the books, and what counts there is what remains after the ongoing costs. The gross sum alongside shows how you got there; a footnote or an average hides the costs."
        },
        {
          "q": "Your project delivers 60,000 euro less stock and 15,000 euro a year less overtime. How do you put that in the closing report?",
          "options": [
            "One line: 75,000 euro a year, that is the total saving",
            "One line: 75,000 euro in the first year, nothing after that",
            "Two lines: 60,000 euro one-off and 15,000 euro a year recurring",
            "The overtime, because less stock is not a real saving"
          ],
          "answer": "Two lines: 60,000 euro one-off and 15,000 euro a year recurring",
          "why": "The stock frees cash once and the overtime comes back every year. Adding them makes the yearly amount look bigger than it is."
        }
      ],
      "practice": [
        {
          "q": "Your project produces all kinds of effects. Which of them are one-off? Select all that apply.",
          "kind": "all",
          "options": [
            "Less overtime",
            "Less stock",
            "One shift fewer",
            "An investment that is no longer needed",
            "Fewer customer minutes lost per year"
          ],
          "answers": [
            "Less stock",
            "An investment that is no longer needed"
          ],
          "why": "What you free once or no longer have to spend is one-off. Overtime, a shift and customer minutes give something again every year."
        },
        {
          "q": "You want to work out the payback period of a project. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Find the gross benefit per month",
            "Take off the ongoing costs per month",
            "Divide the project cost by the net benefit per month",
            "Report the result in months, with the assumptions alongside"
          ],
          "why": "First you work out the net benefit per month, then you divide the project cost by it, and then you report the months with the assumptions. Divide by the gross benefit and the project looks paid back sooner than it is."
        },
        {
          "q": "The sponsor wants a yearly amount after eight weeks. Match each way of calculating to what makes it better.",
          "kind": "match",
          "pairs": [
            [
              "Multiplying all weeks by 52",
              "Using the number of weeks the plant really runs"
            ],
            [
              "Taking the best weeks as the basis",
              "Taking the median of all weeks after the change"
            ],
            [
              "Stretching quiet summer weeks to the autumn",
              "Correcting for the season"
            ]
          ],
          "why": "Each mistake makes the year look too good: too many weeks, too good weeks, the wrong season. The median, the real running weeks and a season correction make it honest."
        },
        {
          "q": "A colleague works out a yearly amount and the controller doubts it. Which mistakes make that number vulnerable? Select all that apply.",
          "kind": "all",
          "options": [
            "Using the median of the weeks after the change",
            "Multiplying ten weeks of effect by 52 while the plant runs 46 weeks",
            "Leaving out the ongoing costs of the new way of working",
            "Giving a range with the assumptions alongside",
            "Adding the one-off stock cash to the yearly amount"
          ],
          "answers": [
            "Multiplying ten weeks of effect by 52 while the plant runs 46 weeks",
            "Leaving out the ongoing costs of the new way of working",
            "Adding the one-off stock cash to the yearly amount"
          ],
          "why": "Too many weeks, forgotten ongoing costs and one-off cash in a yearly amount make the number too big. The median and a range with assumptions make it defensible."
        }
      ],
      "situation": {
        "scene": "You are writing the closing report at a dairy plant. Your manager has put “savings: 315,000 euro per year” in the draft: 115,000 euro extra output, plus 200,000 euro less stock. The running cost of the daily review is not in it.",
        "ask": "What do you say to your manager?",
        "model": "“The output is a great result. But the 200,000 euro of stock is cash freed once, not a saving per year, and the review costs about 15,000 euro on an ongoing basis. I’d make two lines: net about 100,000 euro a year, and a one-off 200,000 euro less stock. Then it holds when the controller looks at it.”",
        "rubric": [
          "Separates one-off from recurring",
          "Counts net, including the running costs",
          "Proposes a concrete, defensible wording"
        ],
        "pushback": {
          "lines": [
            "“315,000 is a much stronger story. The client wants to know what he got for his money.”",
            "“Those running costs are hours they were spending anyway. Why subtract them?”"
          ],
          "model": "“He gets to see both, just neatly separated. If the controller checks 315,000 a year, it collapses, and then he doubts the 100,000 too. The review time is real time from five people; I’ll show the sum and he decides. I’ll change the draft today.”",
          "rubric": [
            "Acknowledges that the client should see what he got",
            "Holds on to separating one-off from annual, and to net",
            "Proposes showing the sum and changing it today"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds how to turn a project result into an annual figure the controller accepts.",
      "terms": [
        {
          "term": "Annualising",
          "def": "Turning an effect from a few weeks into a full year, using the real running weeks and the season."
        },
        {
          "term": "One-off effect",
          "def": "A benefit that counts once, such as cash freed by holding less stock."
        },
        {
          "term": "Net benefit",
          "def": "The gross benefit minus what the new way of working costs on an ongoing basis."
        },
        {
          "term": "Payback period",
          "def": "Project cost divided by the net benefit per month or per year."
        },
        {
          "term": "Range",
          "def": "A lowest and highest value with the assumptions alongside, instead of one falsely precise number."
        }
      ]
    },
    {
      "id": "pm.close.acceptance",
      "gist": "Agree measurable acceptance criteria up front, let the sponsor tick them off, and put what is not done on an open-items list with an owner.",
      "title": "Formal acceptance",
      "pre": [
        {
          "q": "When do you agree acceptance criteria, the measurable conditions that say the project is done?",
          "options": [
            "At the end of the project, once you know what has actually been achieved",
            "At the start of the project, written down in the project charter",
            "Halfway, as soon as the team knows the details of the delivery",
            "At sign-off, together with the sponsor in the closing meeting"
          ],
          "answer": "At the start of the project, written down in the project charter",
          "why": "Criteria agreed at the end become a negotiation; at the start they are a goal. The project charter is the short written agreement on goal, scope and roles."
        }
      ],
      "parts": [
        {
          "id": "criteria",
          "title": "Agree criteria up front",
          "teach": [
            "A project must reduce cancellations: planned jobs that are dropped at the last moment. When is it done? If you do not say so up front, nobody can tell. Without criteria, the project ends when someone gets tired of it. Acceptance criteria say when the project is done. Agree them at the start, in the project charter: the short written agreement on goal, scope (what is in and what is out), roles and timing.",
            "A good criterion is measurable and has a period and a place, so you can tick it off. For example: “Cancellations below 8% for six consecutive weeks in the pilot region, the small first trial; readiness check used in all regions; owner trained.” “The planners have more grip” you cannot tick off. Write down who signs, too."
          ],
          "why": [
            "If nobody says up front when it is done, every ending stays negotiable. An agreement at the start is a goal; at the end it becomes a discussion about what still has to be added.",
            "A criterion you can measure is checked the same way by everyone. A feeling such as “more grip” is read differently by each person, so nobody can sign for it."
          ],
          "simpler": [
            "Think of a renovation where you agree with the builder up front what done means: the kitchen works, the plastering is finished, the taps do not leak. Without that list the job is done when someone has had enough.",
            "Think of a recipe that says bake until golden brown, not until it seems right to you. Anyone can check golden brown, but not tasty. That is how a criterion should be: something you can tick off."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "signoff",
          "title": "The sign-off",
          "teach": [
            "Once the criteria are checked, the sponsor signs. The sign-off is the sponsor’s formal yes. The sponsor is the manager who owns and pays for the project. Go through each criterion with them, with the evidence on one page: met, partly met or not met. Then a signature, or a written confirmation by e-mail.",
            "Formal acceptance protects both sides: the client knows what they got, and you can close the project and invoice. Without it, the last 10% of a project can drag on for months. In DMAIC the sign-off falls in Control, just before the closure decision."
          ],
          "why": [
            "The sponsor pays for the project and decides on it. Only when they say the criteria are met is the project really done for the client.",
            "A signature records that both sides see the same thing: this was delivered and this was agreed. That lets the project close and the invoice go out."
          ],
          "simpler": [
            "Think of the handover of a new-build home. You walk through the house with the builder, point by point, and sign only when the list is right. That signature is the formal yes.",
            "Think of a receipt for a purchase. The seller knows they were paid, the buyer knows what they bought. Without a receipt it all stays up in the air."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "open",
          "title": "The open points list",
          "teach": [
            "Not everything will be perfect. Use an open points list. List what remains: item, owner, date. The owner sits in the line organisation: the normal hierarchy that runs the daily work, as opposed to the temporary project team. Accept the project with open points rather than waiting for everything to be done. Points owned by the line survive the handover; points owned by “the project” die when it ends."
          ],
          "why": [
            "A point without an owner stays where it lies, because nobody feels responsible. And a project ends: a point that stays with the project disappears with it."
          ],
          "simpler": [
            "Think of a house move where the last boxes are not yet unpacked. You write on them who unpacks them and when, and you move anyway. Without a name on them the boxes are still there a year later."
          ],
          "example": {
            "kind": "worked",
            "text": "At a cable manufacturer, the charter said: on-time delivery (the share of orders shipped on the promised date) at least 90% for eight weeks; a weekly planning meeting run by the planning manager; the capacity model, a spreadsheet of hours needed versus hours available, documented and explained to both planners.\n\nIn the closing meeting you show one page: on-time delivery 91 to 94% for nine weeks (met), planning manager chairs since week 7 (met), model documented but not yet explained to the second planner (partly met).\n\nThe sponsor asks about a link to the sales forecast, which was never in scope. You say: “Good idea; I’d put it on the open points list for IT.” Open points: train second planner (planning manager, 15 May), sales forecast link (IT lead, to assess by June). They sign."
          },
          "pictures": [
            {
              "id": "pm.close.acceptance.page",
              "alt": "Table of the one page in the closing meeting: for each criterion the evidence and whether it is met, partly met or not met."
            }
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "outcome",
          "title": "Output, outcome and new wishes",
          "teach": [
            "What experts argue about: accept on outputs or on outcomes? Outputs are what you delivered, such as a trained team or a new check. Outcomes are the effect, like fewer cancellations, and they often take months to show. PRINCE2, a widely used project method, closes on outputs and plans a benefits review later: a check that the promised benefits are there. Many sponsors want outcomes in the criteria. A workable middle: outputs, plus a few weeks of data, plus a review date three to six months out.",
            "Clients sometimes delay sign-off with new wishes. Say: “Let’s check against the criteria we agreed in March. These new wishes are good; they go on the list for the line or a follow-up project.” If criteria were never agreed, own that honestly and agree them now, before the last week. A sharp question for the kick-off, the first project meeting: “What would you need to see to sign this off?”"
          ],
          "why": [
            "Output shows on delivery day, the outcome only once the work has run a while. Closing on output alone does not say whether it works; waiting for the outcome keeps the project open.",
            "A new wish did not exist when the criteria were agreed. Take it in and the end moves; put it on a list and it still gets an owner."
          ],
          "simpler": [
            "Think of a bike mechanic who fits a new chain. That the chain is on, you see at once: that is output. Whether it still runs well after months, you only know later: that is the outcome.",
            "Think of a restaurant where a guest orders a dessert when the bill is ready. The cook says: the bill is done, the dessert goes on a new slip. The wish is welcome, but the agreed meal stays what it was."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What you hear in projects: “Before we sign off, could you just also have a look at the forecast?” The forecast is the sales prediction; it was never part of the agreed work.",
      "recall": [
        {
          "q": "You write the acceptance criteria for a project that must reduce cancellations. Which is a good criterion?",
          "options": [
            "“Planning is better and the planners say they have more grip.”",
            "“End users are satisfied with the new way of working in the pilot region.”",
            "“The project went well, according to the sponsor and the whole project team.”",
            "“Cancellations under 8% for six weeks in a row in the pilot region.”"
          ],
          "answer": "“Cancellations under 8% for six weeks in a row in the pilot region.”",
          "why": "It is measurable, has a period and a place, and leaves no room for discussion. The other three are feeling or judgement: you cannot tick off whether they are met."
        },
        {
          "q": "One of the four criteria is only partly met: the manual is written, but the night shift is not trained on it yet. The sponsor wants to sign. What do you do?",
          "options": [
            "Postpone acceptance until the night shift is trained, so nothing is left over",
            "Accept with an open-items list: the item, an owner in the line and a date",
            "Tick the criterion as met, because the manual exists and most of the work is done",
            "Take the criterion out of the acceptance and propose it separately as a follow-on project"
          ],
          "answer": "Accept with an open-items list: the item, an owner in the line and a date",
          "why": "Open items with an owner in the line organisation close the project without losing the loose ends. Waiting for perfect leaves the last 10% hanging for months."
        },
        {
          "q": "Just before sign-off the client comes with a new wish. What do you say?",
          "options": [
            "“Fine, we’ll fit it in before sign-off, so you sign with everything in it, wish included.”",
            "“That wish is nice, but what gets signed is what we agreed up front, so we won’t take that on.”",
            "“Let’s test it against the agreed criteria; this wish goes on the list for the line or a follow-on.”",
            "“Then I suggest we postpone the sign-off by a month and go through the criteria again with you and your team.”"
          ],
          "answer": "“Let’s test it against the agreed criteria; this wish goes on the list for the line or a follow-on.”",
          "why": "You keep to the agreement and still take the wish seriously: it gets an owner on the list. Adding it moves the end date; rejecting it leaves the client with their wish."
        },
        {
          "q": "The sponsor asks why you insist on a formal sign-off. Why does formal acceptance protect both sides?",
          "options": [
            "The client knows what they have received, and you can close the project and invoice",
            "What the client still wants after sign-off falls outside the project and is follow-on work",
            "The client gets the assurance that the open items will still be solved by the project",
            "The sponsor and the project manager then share the responsibility for the benefits"
          ],
          "answer": "The client knows what they have received, and you can close the project and invoice",
          "why": "Clarity on what was delivered closes the project neatly for both. Open items go to the line, not back to the project."
        }
      ],
      "practice": [
        {
          "q": "You write the acceptance criteria for a project. Which are good criteria? Select all that apply.",
          "kind": "all",
          "options": [
            "The planners say they have more grip",
            "Cancellations under 8% for six weeks in a row in the pilot region",
            "The project went well according to the team",
            "On-time delivery, the share of orders that leaves on time, at least 90% for eight weeks",
            "The planning manager chairs the weekly planning meeting, since week 7"
          ],
          "answers": [
            "Cancellations under 8% for six weeks in a row in the pilot region",
            "On-time delivery, the share of orders that leaves on time, at least 90% for eight weeks",
            "The planning manager chairs the weekly planning meeting, since week 7"
          ],
          "why": "A good criterion is measurable and has a period or a clear moment, so you can tick it off. “More grip” and “went well” are feelings and only give discussion."
        },
        {
          "q": "The project is nearly done. Put the steps of acceptance in the right order.",
          "kind": "order",
          "items": [
            "Agree the criteria in a measurable way in the project charter",
            "Go through each criterion with the evidence on one page: met, partly met or not met",
            "Put what is still open on the open points list, with owner and date",
            "Have the sponsor sign or confirm by e-mail"
          ],
          "why": "First you agree when it is done, then you check that with evidence, then you record what remains and then the sponsor signs, with the open points attached."
        }
      ],
      "situation": {
        "scene": "You’re at a food plant. Your project ends in two weeks. You realise the acceptance criteria were never written down; at the kick-off, the first project meeting, the sponsor only said “improve line efficiency”.",
        "ask": "What do you do?",
        "model": "Own it and fix it now. Book 30 minutes with the sponsor: “We never wrote down exactly when this project is done; that’s on me. Here’s what I propose, based on what we’ve been working toward: OEE, the share of planned time the line makes good product at full speed, above 70% for four weeks on lines 1 and 2, and the shift leads running the daily review.” Agree it, then prepare the sign-off with evidence and an open points list.",
        "rubric": [
          "Takes responsibility for the missing criteria",
          "Proposes concrete, measurable criteria based on the actual goal",
          "Prepares sign-off with evidence and an open points list"
        ],
        "pushback": {
          "lines": [
            "“Why make it formal now? Everyone can see the line runs better. Let’s not make it bureaucratic.”",
            "“If you write criteria now, it looks like you’re moving the goalposts to look good.”"
          ],
          "model": "“Everyone sees it now, and in six months nobody remembers what we agreed. I don’t want to move anything: on one page I’ll put what we measured at the start and what we measure now, and you check whether it’s fair. Shall we go through it on Thursday?”",
          "rubric": [
            "Acknowledges the visible result and his worry",
            "Holds to a written, agreed acceptance",
            "Proposes a short, concrete step he controls"
          ]
        }
      },
      "sayIt": "Explain to a new project lead in 60 seconds why you agree acceptance criteria at the start and how sign-off works.",
      "terms": [
        {
          "term": "Acceptance criteria",
          "def": "Measurable conditions, agreed at the start, that say when the project is done."
        },
        {
          "term": "Project charter",
          "def": "The short written agreement at the start on goal, scope, roles and timing."
        },
        {
          "term": "Sign-off",
          "def": "The sponsor’s formal confirmation that the project is accepted."
        },
        {
          "term": "Open points list",
          "def": "Remaining items, each with an owner in the line and a date."
        },
        {
          "term": "Line organisation",
          "def": "The normal hierarchy that runs the daily work, as opposed to the temporary project team."
        },
        {
          "term": "Benefits review",
          "def": "A planned check, months after closing, of whether the promised benefits really came."
        }
      ]
    },
    {
      "id": "pm.close.closeout",
      "gist": "Close the hours code and purchase orders, send the final invoice, keep the archive with the client and delete personal data you no longer need.",
      "title": "Administrative close-out",
      "pre": [
        {
          "q": "For your analysis you recorded how often each operator reported a breakdown, by name. The project is finished. What do you do with that data?",
          "options": [
            "Delete or anonymise it, and keep the summed figures",
            "Keep it on your laptop in case a later project needs it",
            "Keep it for seven years in the archive, like the invoices of the project",
            "Put it in the project archive at the client, so the analysis can be checked later"
          ],
          "answer": "Delete or anonymise it, and keep the summed figures",
          "why": "You may not keep personal data longer than needed for the purpose it was collected for. Summed figures without names can be archived; the seven years apply to financial documents."
        }
      ],
      "parts": [
        {
          "id": "checklist",
          "title": "The close-out checklist",
          "teach": [
            "After sign-off the project is not yet closed. Administrative work follows that easily gets left. Work with a close-out checklist: a fixed list of what must be closed, each item with an owner and a date. It usually takes a few hours, spread over two weeks.",
            "Start with the hours. Close the time code, the number people book their project hours on, so nobody books on it after closing. A code that stays open attracts hours by itself from work the project no longer ordered."
          ],
          "why": [
            "Closing is dull work nobody forces you to do. A fixed list with an owner per item turns what would otherwise stay undone into an agreement.",
            "As long as the code is open, someone books hours on it, also for work the project did not order. Then the final settlement no longer matches."
          ],
          "simpler": [
            "Think of a cook who closes the kitchen after service with a fixed list: gas off, cooling checked, waste outside. If each item says who does it, nothing is left behind.",
            "Think of a bank account you do not close after paying off a loan. A charge can still come in. Only when the account is closed are you sure nothing more is added."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "invoice",
          "title": "Final invoice and purchase orders",
          "teach": [
            "The bill is part of closing, too. Send the final invoice: the last part of the agreed amount, plus the changes the sponsor approved in writing, and nothing they never saw. Say a fixed fee of 30,000 euro in three equal instalments. Two are paid. The sponsor approved an extra region of 3,000 euro in writing. Then you invoice 10,000 plus 3,000 euro.",
            "Close the open purchase orders too, the orders with suppliers, so no bills arrive for a project that is closed. Tell team members and their managers the end date, so they can be fully planned again."
          ],
          "why": [
            "The client pays what was agreed and what they approved themselves. A line they never saw they can rightly refuse, and then the whole invoice stays stuck.",
            "An order that stays open later brings a bill for a project that is already closed. Team members who do not know the project ends stay reserved and cannot be used."
          ],
          "simpler": [
            "Think of a garage: the bill is the agreed price plus extra work you said yes to beforehand. A line you never agreed to, you do not pay without a fight.",
            "Think of a hotel booking you forget to cancel. You get a bill anyway, and the room was blocked all that time. A closed project must also cancel its bookings."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "archive",
          "title": "Archive and retention",
          "teach": [
            "Then the project archive: one place, at the client, with the project charter, the acceptance criteria, the sign-off, the definitions of the measures, the raw data and the closing report. Not on your laptop: nobody will find anything there in a year.",
            "Mind the retention period: how long you must or may keep a document. In the Netherlands, financial records such as invoices must be kept for seven years for tax purposes. Personal data is the opposite: under the GDPR, the European privacy law, you may not keep it longer than needed. Lists with operators’ names and their breakdowns you delete or anonymise; the totals you keep."
          ],
          "why": [
            "Whoever needs the project after you looks at the client, not in your files. A place that belongs to the client stays when you are gone.",
            "The law says how long you keep invoices at least, and how long you keep personal data at most. Those are opposite rules: tax wants proof, privacy wants less data."
          ],
          "simpler": [
            "Think of the papers of a house: the title deed, the drawings, the warranties. You keep them in a folder of the house, not at the builder’s home, so the next resident can find them.",
            "Think of a shop receipt and the guest list of a party. You keep the receipt in case the tax office asks. The guest list you throw away when the party is over, because you no longer need it."
          ],
          "pictures": [
            {
              "id": "pm.close.closeout.retention",
              "alt": "Table of retention periods: financial records such as invoices seven years, personal data you delete or anonymise and the totals you keep."
            }
          ],
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "lastday",
          "title": "Access and your last day",
          "teach": [
            "Revoking access belongs here too: badges, IT accounts, shared folders and the project’s Teams group. Do it yourself on the last day, not when IT finds out six months later.",
            "Typical mistake: the time code stays open, and three months later it holds 60 hours from people who “still did a bit for the project”. Or the definition of downtime lived only in your head. Close with people: a thank-you mail to the team and their managers, saying what they contributed. A sharp question for your last day: “Can someone find in a year how we defined downtime?”"
          ],
          "why": [
            "A badge or account that still works gives access with nobody responsible. Only you know which access you got, so you revoke it on the last day.",
            "An open code attracts work nobody checks, and a definition that lives only in your head is gone when you are. What you write down and hand over stays."
          ],
          "simpler": [
            "Think of the key of a house you rented out. When you leave, you hand back the key. Leave it behind and someone can get in later without you knowing.",
            "Think of a play where only the director knows the order of the scenes. When they leave, nobody knows how the play runs. What is written down, someone else can take over."
          ],
          "example": {
            "kind": "worked",
            "text": "A project at a grid operator has been signed off. Your close-out checklist, with the PMO lead, who runs the project management office:\n\nTime code closed by Friday (PMO lead). Final invoice: last instalment plus the approved extra region (you, this week). Tell the team leaders the two planners are fully back in their teams from Monday (you).\n\nArchive on the client’s project site: charter, criteria, sign-off, the definition of “last-week cancellation”, raw data and closing report (you, Thursday). Lists of field technicians’ names from the analysis deleted, totals kept. Badge and accounts handed in on your last day. Thank-you mail to the team and team leaders, with one sentence per person on what they contributed."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Just leave that time code open for a while, you never know what comes up.”",
      "recall": [
        {
          "q": "The project is signed off and the client has agreed. Why do you close the project’s time code this week?",
          "options": [
            "Because the client will not pay for hours that are booked after their sign-off",
            "Because the final invoice cannot go out before the time code is closed",
            "So nobody books hours on it for work the project no longer ordered",
            "Because the final report is ready when the team’s hours are fixed"
          ],
          "answer": "So nobody books hours on it for work the project no longer ordered",
          "why": "An open time code attracts hours for work that is no longer a project, and then the final settlement no longer matches."
        },
        {
          "q": "You are finishing a project and the line must be able to check in a year how things were measured. Where do you keep the project archive?",
          "options": [
            "In the project team’s mailboxes, because they hold what was discussed and decided",
            "In one place at the client: charter, criteria, sign-off, definitions, data, final report",
            "On your own laptop, so you can send it if someone asks for it a year later",
            "In your own firm’s shared project folder, where your colleagues can reach it too"
          ],
          "answer": "In one place at the client: charter, criteria, sign-off, definitions, data, final report",
          "why": "The line must be able to check in a year what was agreed and how things were measured, even when you are gone. A folder at your own firm does not help the client."
        },
        {
          "q": "You are finishing your analysis. Which retention rule applies to personal data, such as the names of fitters next to their breakdowns?",
          "options": [
            "Keep for seven years, like invoices and other financial documents in the archive",
            "Keep until the client asks for it and then hand it over to them",
            "Keep in the archive for as long as the line still uses the analysis",
            "Keep no longer than needed: delete or anonymise, the summed figures stay"
          ],
          "answer": "Keep no longer than needed: delete or anonymise, the summed figures stay",
          "why": "The GDPR says personal data is not kept longer than needed for its purpose. The seven years apply to financial documents."
        },
        {
          "q": "A project had a fixed fee of 48,000 euro, invoiced in four equal instalments. Three have been paid. The sponsor approved an extra region in writing for 6,000 euro. What is the final invoice, in euro?",
          "number": 18000,
          "tolerance": 1,
          "unit": "euro",
          "why": "One instalment is 48,000 / 4 = 12,000 euro; the last one is still open. Plus the approved change: 12,000 + 6,000.",
          "hint": "First work out how much of the fixed fee is still open."
        },
        {
          "q": "The project is finished and you still have access to the project folder, the Teams group and a client system. Who revokes that access, and when?",
          "options": [
            "You, yourself, on your last day",
            "The client’s IT, as soon as they notice",
            "The client, at the yearly check of accounts",
            "The access expires by itself once the project is closed"
          ],
          "answer": "You, yourself, on your last day",
          "why": "Only you know which access you were given, and on the last day it is still yours. Waiting for IT to notice leaves an account open for months."
        }
      ],
      "practice": [
        {
          "q": "You are wrapping up the project and clearing the documents. Match each item to what you do with it.",
          "kind": "match",
          "pairs": [
            [
              "Invoices of the project",
              "Keep for seven years, for the tax office"
            ],
            [
              "List of operators’ names and their breakdowns",
              "Delete or anonymise"
            ],
            [
              "The summed figures from the analysis",
              "Keep in the archive"
            ],
            [
              "Your badge and accounts",
              "Hand in and revoke on your last day"
            ]
          ],
          "why": "Financial documents must be kept long, personal data no longer than needed, figures without names may go in the archive and you revoke your own access."
        },
        {
          "q": "It is your last day. What do you arrange yourself? Select all that apply.",
          "kind": "all",
          "options": [
            "Leave the time code open, in case something still comes up",
            "Hand in the badge and IT accounts and revoke access to folders and the Teams group",
            "A thank-you mail to the team and their managers, saying what they contributed",
            "Keep the archive on your laptop, so you can get at it later",
            "Check that someone can find in a year how the measures were defined"
          ],
          "answers": [
            "Hand in the badge and IT accounts and revoke access to folders and the Teams group",
            "A thank-you mail to the team and their managers, saying what they contributed",
            "Check that someone can find in a year how the measures were defined"
          ],
          "why": "Access, a thank-you and a findable definition belong to your last day. An open time code attracts hours, and an archive on your laptop cannot be found at the client."
        }
      ],
      "situation": {
        "scene": "Your last week at a food plant. Your fellow consultant wants to put the raw data from the downtime analysis, with operators’ names, on his laptop “in case we ever do a similar project”. The project’s time code is still open.",
        "ask": "What do you say to your colleague?",
        "model": "“Good that you’re thinking ahead. But we can’t just keep the names; they were collected for this project. I’d keep the totals and our approach, without names, and leave the raw data in the client’s archive with the names removed there. And let’s close the time code with the PMO lead today.”",
        "rubric": [
          "Acknowledges the colleague’s intention",
          "Explains that personal data is kept no longer than needed",
          "Proposes a concrete alternative and also closes the time code"
        ],
        "pushback": {
          "lines": [
            "“Nobody is ever going to check that. And it’s useful, isn’t it?”",
            "“That time code can easily stay open another month, for the last questions.”"
          ],
          "model": "“Useful, yes, but the operators gave that data for this project, not for our archive. The totals are just as useful for a next project. And questions after today we book on an after-care code, if the sponsor wants one. I’ll sort it this afternoon.”",
          "rubric": [
            "Acknowledges the usefulness of the data",
            "Holds on to keeping no names and closing the code",
            "Offers a workable alternative for later questions"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds what goes on a close-out checklist and why.",
      "terms": [
        {
          "term": "Close-out checklist",
          "def": "A fixed list of what must be closed after sign-off, each item with an owner and a date."
        },
        {
          "term": "Final invoice",
          "def": "The last invoice: the remaining agreed amount plus changes approved in writing."
        },
        {
          "term": "Project archive",
          "def": "One place at the client with the project’s key documents and data."
        },
        {
          "term": "Retention period",
          "def": "How long you must or may keep records; for invoices in the Netherlands seven years, for personal data no longer than needed."
        },
        {
          "term": "Revoking access",
          "def": "Closing the project’s badges, accounts and folders on the last day."
        }
      ]
    },
    {
      "id": "pm.close.stop",
      "gist": "When you stop early, take stock, leave sunk costs out and hand over what is usable, each piece with an owner.",
      "title": "Stopping early",
      "pre": [
        {
          "q": "The steering group stops a project halfway. Half of the operators already work with the new changeover standard, the other half still with the old one. What do you do before you leave?",
          "options": [
            "Agree one way of working with the owner, old or new, and record it",
            "Document both standards and leave the choice per shift to the team leaders",
            "Roll out the new standard everywhere anyway, because so much work went into it",
            "Remove the new standard everywhere, because a stopped project must leave nothing behind"
          ],
          "answer": "Agree one way of working with the owner, old or new, and record it",
          "why": "Two standards side by side is the most dangerous state a stopped project can leave. Choose one with the owner, on what works, not on what has already been spent."
        }
      ],
      "parts": [
        {
          "id": "closing",
          "title": "Stopping in an orderly way",
          "teach": [
            "A project that merges three machines into a cell stops after four months, because the product family is moving. That can happen: the line closes, a new owner arrives, or the business case, the reasoning for why the project is worth its cost, no longer holds. Whether to stop is the steering group’s decision: the meeting where the sponsor and managers steer the project. This lesson starts after that decision. You close the project just as orderly as at a normal end. That is called premature closure.",
            "As a junior you do not decide on stopping. Your job is an orderly closure once the decision is made. First take stock of all the work: what is finished, what is half done, what never started? Only when you know that can you decide what happens to each piece."
          ],
          "why": [
            "A project that stops leaves work, agreements and money behind. Without a closure nobody knows whose they are, and they drift around in the line.",
            "You can only choose what to do with half-done work if you know what it is. The stocktake shows what is finished, what is half done and what never began."
          ],
          "simpler": [
            "Think of a house where the renovation stops halfway because the money runs out. The builder cannot just walk away: they close as at a normal end, with clearing up, a handover and a bill.",
            "Think of a removal worker who lists everything before leaving: this is packed, this is half in boxes, this has not been started. Only then do they know what still has to happen."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "safe",
          "title": "A safe stopping point",
          "teach": [
            "Half-done work is the risk. A standard used on half the shifts, or a machine half rebuilt, is worse than either the old or the new state. So bring every half-done item to a safe stopping point: a stable, written-down state the line can run without you. Sometimes that means finishing one small piece, sometimes going back to the old way."
          ],
          "why": [
            "People work with what they know. Two ways of working side by side, or a half-rebuilt machine, make them guess what applies; a stable state lets the line run without you."
          ],
          "simpler": [
            "Think of a road that is half dug up. An open trench without a fence is more dangerous than the old road or a new one. You cover it or finish it: a state in which traffic can safely continue."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "sunk",
          "title": "Sunk costs",
          "teach": [
            "Watch that sunk costs do not creep back in: money already spent that does not come back, whatever you choose. “Let’s at least finish the cell, half of it is paid for” is that reasoning. Finish a piece only if, from now on, it is worth what it still costs. If finishing costs 3,000 euro and brings 5,000, you do it. If it costs 5,000 and brings 3,000, you leave it, even when a lot is already in it.",
            "What experts argue about: Annie Duke (Quit, 2022) says most people stop too late; others warn that many improvements dip before they work. At closure that debate is over. The people side: stopping feels like failure. Call it a decision, thank the team, and say what remains of their work. A sharp question for your last day: “Which half-finished thing will confuse the operators next month?”"
          ],
          "why": [
            "The money already spent does not come back, whatever you choose. It cannot change the choice; only what finishing still costs and returns differs from leaving it.",
            "Stopping is a conclusion about earlier work, and that feels like a verdict on the people. Presenting the decision as a choice on new information makes it safer for the team."
          ],
          "simpler": [
            "Think of a cinema film you already bought tickets for that turns out bad at once. The ticket is paid whether you stay or not. You choose on what the rest of the evening is worth to you.",
            "Think of a sports team whose season is called off. The players feel it as failure. A coach who says what remains of their play and why the decision fell helps them move on."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "money",
          "title": "Money, handover and closing report",
          "teach": [
            "Then the money. Read the contract: many have an early termination clause that says what the client pays when a project stops early, often the work done plus a notice period. Close the time code and send the final invoice according to that clause.",
            "Hand over what is usable, each piece with an owner: a standard that also works on the old machines, data, an analysis. Write a short closing report: what was achieved and what was not, why the project stopped, and whether a stop condition agreed in advance was met, such as “we stop if costs pass a limit”. That last point teaches the next business case the most."
          ],
          "why": [
            "The contract says what applies on an early end, because the work has not yet earned the agreed amount. The clause prevents a discussion afterwards.",
            "What nobody takes over disappears with the project. A stop condition you check afterwards shows whether the limit was well chosen, so the next business case learns from it."
          ],
          "simpler": [
            "Think of a subscription you cancel halfway. The terms say what you still pay, for example the months used plus a notice period. You read that rule, you do not make it up.",
            "Think of an expedition that finds the mountain too dangerous and turns back. They take what is usable, such as maps and photos, and write down why they turned. The next expedition learns from that."
          ],
          "example": {
            "kind": "faded",
            "text": "At a metalworking company a project was combining three machines into a cell. After four months the parent company decided to move the product family to Poland in six months, and the steering group stopped the project.\n\nThe state of the work: two of the three machines already stand in the cell layout, the third is still in the old hall; the new set-up standard is used on the day shift only; the 5S layout, a fixed place for every tool, is finished at all machines. The contract has an early termination clause.",
            "ask": "How do you close this project in an orderly way?",
            "reveal": "Take stock, then a safe stopping point for each item. The cell: nothing more is moved; the two moved machines stay, because moving them back costs money and the flow works, and the routing in the planning system is updated to match. The set-up standard: two training sessions for the night shift, so one standard runs on all shifts. The 5S layout is done: hand it to the team leader.\n\nThen invoice according to the termination clause, write a one-page closing report with why it stopped, and hold a short retrospective. To the team: “Your standard and the 5S stay; only the cell is not going ahead.”"
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “It’s been stopped, so why would we still write anything down?”",
      "recall": [
        {
          "q": "After the stop decision three pieces of work are half done. Finishing the set-up standard costs 4,000 euro and brings 10,000 euro in the months the line still runs. Finishing the cell layout costs 6,000 euro and brings 5,000 euro. Finishing the work instructions costs 2,000 euro and brings 3,000 euro. You finish only the pieces that are worth it. What is their total net value, in thousands of euro?",
          "number": 7,
          "tolerance": 0.1,
          "unit": "thousand euro",
          "why": "Standard: 10 − 4 = 6. Cell: 5 − 6 = −1, so you leave it. Work instructions: 3 − 2 = 1. Together 6 + 1 thousand euro; what was already spent does not count.",
          "hint": "For each piece, subtract what finishing costs from what it brings, and leave out the pieces that lose money."
        },
        {
          "q": "You stop a project in the middle of a changeover of four lines, after the steering group has decided so. Which end state of that changeover is a safe stopping point?",
          "options": [
            "Two lines on the new standard and two on the old one, with a plan for later",
            "The state at the last invoiced milestone, even if the lines differ because of it",
            "The state in which the budget has run out and the stop decision is official",
            "A recorded state in which the lines run on one way of working, without the project"
          ],
          "answer": "A recorded state in which the lines run on one way of working, without the project",
          "why": "A safe stopping point is a stable, recorded state in which the line can run without you. Two ways of working side by side confuse the line as soon as you are gone."
        },
        {
          "q": "The client wants to finish the half-built cell “because half is already paid for”. The steering group has stopped the project. What do you say?",
          "options": [
            "“Finishing is only sensible if what it still costs is worth it from now on; what is already spent does not count.”",
            "“We finish it, because otherwise the money we have spent so far was for nothing.”",
            "“We finish nothing more: a stopped project leaves the work as it lies.”",
            "“We work out what finishing costs against what it has already cost and take the cheapest route.”"
          ],
          "answer": "“Finishing is only sensible if what it still costs is worth it from now on; what is already spent does not count.”",
          "why": "The money that is gone does not come back whatever you decide. Only what finishing still costs and still returns belongs in the choice; the last option still counts the money already spent."
        },
        {
          "q": "The client stops a project after four months that was agreed for nine. You have to draw up the final invoice. Which part of the contract says what the client now pays?",
          "options": [
            "The project charter, because it holds the scope, roles and planning of the project",
            "The business case, because it says what the project was allowed to cost and return",
            "The early termination clause, which says what the client pays if it stops before the end",
            "The agreements on the project archive, because they say how long documents are kept"
          ],
          "answer": "The early termination clause, which says what the client pays if it stops before the end",
          "why": "The early termination clause says what is invoiced after a premature stop, often the work done plus a notice period. Who decides to stop is the steering group’s business, not the contract’s."
        },
        {
          "q": "The steering group has decided to stop the project with the three-machine cell. What do you do first?",
          "options": [
            "Move the relocated machines back to their old place at once",
            "Take stock: what is finished, what is half done, what never started",
            "Send the final invoice so the bill is right in any case",
            "Find out who is responsible for stopping, for the closing report"
          ],
          "answer": "Take stock: what is finished, what is half done, what never started",
          "why": "First know what is there, then choose per piece. Moving back or invoicing without a stocktake can undo work that is still usable."
        }
      ],
      "practice": [
        {
          "q": "The project stops in the middle of a changeover. Which end states are a safe stopping point? Select all that apply.",
          "kind": "all",
          "options": [
            "Half of the shifts work to the new standard, the rest to the old one",
            "The shifts work to the same standard, recorded in an instruction",
            "The budget is spent and the stop decision is in the minutes",
            "The line runs on the old way of working again, with the stop decision recorded",
            "A machine stands half rebuilt and finishing is planned for later"
          ],
          "answers": [
            "The shifts work to the same standard, recorded in an instruction",
            "The line runs on the old way of working again, with the stop decision recorded"
          ],
          "why": "A safe stopping point is a stable, recorded state the line can run without you. Two ways of working side by side, an empty budget or a half-rebuilt machine are not that."
        },
        {
          "q": "The steering group has stopped. Put the closure in the right order.",
          "kind": "order",
          "items": [
            "Take stock of the work",
            "Bring each half-done piece to a safe stopping point",
            "Close the time code and invoice according to the early termination clause",
            "Hand over what is usable, each piece with an owner",
            "Write a short closing report with why the project stopped"
          ],
          "why": "First you know what is there, then you make it stable, then you settle the money, then you hand over what stays and only then you write down what happened."
        }
      ],
      "situation": {
        "scene": "You are at a grid operator. The steering group has stopped your planning-tool project, because head office is choosing one national system. Two planners spent six months on it. The sponsor says: “Let’s just let it go quietly. No closing report, no retro; nobody wants to dwell on it.”",
        "ask": "What do you say?",
        "model": "“I understand, nobody wants to make a big thing of it. But the planners deserve to hear it properly, and their working agreements and data are useful for the new system. I suggest one page: what we achieved, why we stopped, what goes to head office’s team. Plus a short retro of an hour, and you tell the planners yourself this week.”",
        "rubric": [
          "Acknowledges the wish to keep it low-key",
          "Argues for a short, orderly closure with a closing report and a retro",
          "Has the sponsor tell the team and hands over what is usable"
        ],
        "pushback": {
          "lines": [
            "“A report on a project that failed? That only hurts people.”",
            "“Head office doesn’t care about our working agreements anyway.”"
          ],
          "model": "“It didn’t fail, it was overtaken, and the page will say exactly that. And nobody has to take it: I’ll offer the agreements and data to head office’s project lead, and if they don’t want them, they stay in the archive. One page and one hour, that’s all. Shall I draft it for Thursday?”",
          "rubric": [
            "Acknowledges the worry about hurting people",
            "Holds on to a short closing report and a handover",
            "Proposes a small, concrete step with a date"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how you close a project in an orderly way once the steering group has decided to stop it.",
      "terms": [
        {
          "term": "Business case",
          "def": "The reasoning for why a project is worth its cost and effort."
        },
        {
          "term": "Premature closure",
          "def": "Closing a project in an orderly way before it is finished, once the steering group has decided to stop."
        },
        {
          "term": "Sunk costs",
          "def": "Money and time already spent that will not come back, whatever you decide."
        },
        {
          "term": "Safe stopping point",
          "def": "A stable, written-down state of half-done work that the line can run without the project."
        },
        {
          "term": "Early termination clause",
          "def": "The part of the contract that says what the client pays when a project stops before the end."
        }
      ]
    },
    {
      "id": "pm.close.registers",
      "gist": "At closure take every open risk: it lapses, becomes an open item, or goes to the line as a residual risk with an owner.",
      "title": "Handing over registers and residual risks",
      "pre": [
        {
          "q": "At the close of a line move one risk is still open: the cleaning validation after an allergen changeover, the check that no traces of, say, nuts remain, has not been repeated at the new location. What do you do with it?",
          "options": [
            "Close it with the project, because the risk belongs to the move and the move is done",
            "Mention it in the final report, so the sponsor knows if they read it",
            "Hand it to the line’s risk register, with an owner and a date",
            "Keep the project open until the validation at the new location has been repeated"
          ],
          "answer": "Hand it to the line’s risk register, with an owner and a date",
          "why": "A risk does not disappear when the project stops. In the line’s register it has an owner who is still there after you."
        }
      ],
      "parts": [
        {
          "id": "lists",
          "title": "Three lists of the project",
          "teach": [
            "A project keeps three lists. The risk register: the list of risks with owner and measure. An issue log: the list of problems in play now. And a decision log: what was decided, by whom and why. When the project stops, those lists die with it, unless you hand them over deliberately.",
            "The difference between a risk and an issue: a risk may still happen, an issue is already happening. The technician who may fall ill is a risk; the technician who is ill is an issue. Here it is about what the project still has open on paper."
          ],
          "why": [
            "Such a list keeps what nobody holds in their head. When the project stops, so does whoever kept the list, and then the list goes stale.",
            "A risk you can still prevent or soften. An issue has already happened, so you solve it."
          ],
          "simpler": [
            "Think of the papers of a building: a list of dangers that may happen, a list of what is broken now and a log of decisions. When the contractor leaves, those papers must go to the manager, or they know nothing.",
            "Think of a weather forecast. “It may rain tomorrow” is a risk, “it is raining now” is an issue. You plan differently for what may happen than for what is happening."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "risks",
          "title": "Going through open risks",
          "teach": [
            "Go through every open risk and choose: does it lapse, does it become an item on the open points list, or does it go to the line’s risk register, with an owner? Lapsing means it can no longer happen, like a permit that has come in. An item on the open points list is a task with a date. What is already on that list or in the line’s register you do not take over again.",
            "A residual risk is what remains after the measures: the new way of working works, but with only one trained planner, sickness is a risk. Say it out loud at the close. A known residual risk that nobody sees any more is the first thing to go wrong."
          ],
          "why": [
            "After the project every risk has one of three fates: it can no longer happen, it is a task, or it stays a possibility someone must watch.",
            "A measure rarely removes a risk completely. What remains has not gone, but has no owner if nobody mentions it."
          ],
          "simpler": [
            "Think of clearing a temporary office. What is already gone needs no list. What still has to happen goes on a task list with a name. The rest you give to the building manager.",
            "Think of a flu jab. You catch flu less easily, but the chance is not zero. You know that small remaining risk and you allow for it."
          ],
          "pictures": [
            {
              "id": "pm.close.registers.risk",
              "alt": "Tree of an open risk with three exits: it lapses, becomes an item on the open points list, or goes with an owner to the line’s risk register."
            }
          ],
          "example": {
            "kind": "faded",
            "text": "A food plant has moved a packing line to a new hall. At the close seven risks are open: (1) the old conveyor will not be demolished until March; (2) the cleaning validation after an allergen changeover has not yet been repeated; (3) a supplier of a spare part has gone bankrupt; (4) the move was delayed by a late permit, now received; (5) only one technician knows the new control system; (6) the floor coating will be inspected in the summer; (7) a risk of the move itself overrunning.",
            "ask": "What do you do with each of the seven risks?",
            "reveal": "Lapse: (4) the permit is in and (7) the move is done. On the open points list, as a task with a date: (1) demolition in March and (6) coating in the summer.\n\nTo the line’s risk register, each with an owner: (2) allergens, with the quality manager, as a priority; (3) the spare part, with the maintenance manager; (5) one technician for the control system, a residual risk, with the technical department. Then the decision log goes to the archive and the closure notification to everyone involved."
          },
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "decisions",
          "title": "Keeping decisions",
          "teach": [
            "The decision log goes to the archive, so the line knows later why something is the way it is. Why is the buffer two pallets? Why does line 2 run no night shift? Without that log, a good decision gets reversed after a year by someone who does not know the reason.",
            "The project method PRINCE2 also has follow-on action recommendations: proposals for what still needs to happen after the project, each with an owner at the client."
          ],
          "why": [
            "A decision stays visible, but the reason is forgotten fastest. Without the log a new manager sees only the result, and it looks arbitrary.",
            "What still must happen after the project falls outside it. Without an owner at the client it does not reach someone who can actually work on it."
          ],
          "simpler": [
            "Think of a road sign where nobody knows why it stands there. Whoever removes it may cause a danger. If the reason is in a book, you know whether it can go.",
            "Think of a builder who advises treating the wood in a few years after handover. That advice is only worth something once the owner puts it in the diary and sees themselves as the doer."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "closure",
          "title": "The closure decision",
          "teach": [
            "Formally, the project manager recommends closing the project; the steering group decides. Then a closure notification goes to everyone involved: the project stops, no more costs will be incurred, and these are the owners of what is open. IT, purchasing and finance need to know too. In small improvement projects that can be one short e-mail, but do not skip it.",
            "What experts argue about: many line departments have no risk register of their own. Then the sponsor holds the residual risks, or they become a standing item in the line’s monthly meeting. Others find that too heavy for a small project. A sharp question in the last steering group: “Which of our risks belongs to whom from Monday?”"
          ],
          "why": [
            "A project is a temporary agreement. Only when the steering group, which once started it, closes it does everyone know it stops and who to go to afterwards.",
            "A residual risk without a fixed place keeps floating. The sponsor or a standing meeting gives it a place anyway, even if that is lighter than a register of its own."
          ],
          "simpler": [
            "Think of a school that officially announces the end of the school year. Only then do all parents know the lessons stop and who to ask with questions.",
            "Think of a family without its own folder for important papers. Then one parent keeps them, or they are on the list of the family meeting each month. A fixed place with a name is what counts."
          ],
          "ask": [
            "r0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “The risk register? That was the project’s. The project is done.”",
      "recall": [
        {
          "q": "As project manager you have finished the last work package and the final invoice is sent, but in PRINCE2 the closure is still open. Who now decides that the project is actually closed?",
          "options": [
            "You, as project manager, once you have ticked off the close-out checklist and the documents are archived",
            "The steering group, which also started the project, on your proposal as project manager",
            "The client’s controller, once the final invoice is paid and the books agree",
            "The team, in the retrospective, once the open items are discussed and divided"
          ],
          "answer": "The steering group, which also started the project, on your proposal as project manager",
          "why": "The project manager prepares the closure and proposes it; the steering group, which also once started the project, decides."
        },
        {
          "q": "At handover one risk remains: the new way of working works, but only the day shift is trained in it so far. How do you treat this at closing?",
          "options": [
            "As a closed risk, because the measure, the training, has been taken",
            "As an issue in the issue log, because the problem is already there",
            "As a limitation noted in the final report, without anyone becoming its owner",
            "As a residual risk with an owner in the line’s register, said out loud"
          ],
          "answer": "As a residual risk with an owner in the line’s register, said out loud",
          "why": "A residual risk is what remains after the measures. It goes to the line with an owner and you say it out loud; a known risk nobody sees any more is the first thing to go wrong."
        },
        {
          "q": "A year after the project a new line manager wants to abolish the buffer of two pallets. He does not know the reason for it. Which document should have gone to the archive at closing for this?",
          "options": [
            "The decision log, with what was decided, by whom and why",
            "The issue log, with the problems that arose during the project",
            "The open-items list, with an owner and a date per item",
            "The closure notification to everyone who was involved in the project"
          ],
          "answer": "The decision log, with what was decided, by whom and why",
          "why": "The reason behind a decision is forgotten after a year. Whoever can read the decision log does not reverse a good decision by accident."
        },
        {
          "q": "At the close 12 risks are open. Five lapse because the work is done. Three are already tasks on the open points list. One is already in the line’s risk register. The rest you transfer as new risks to the line’s register. How many risks is that?",
          "number": 3,
          "tolerance": 0.1,
          "unit": "risks",
          "why": "12 − 5 lapsed − 3 already on the open points list − 1 already in the line register. Recording them twice only clutters the register.",
          "hint": "Subtract what lapses, what is already on the open points list and what the line already has in its register."
        },
        {
          "q": "Your project keeps three lists: a risk register, an issue log and a decision log. Where does “the client may cut the aftercare budget next year” go?",
          "options": [
            "In the issue log, because it is a problem with the budget",
            "In the risk register, because it may still happen",
            "In the decision log, because someone decided to set the budget",
            "In the closing report, because it does not belong on a list"
          ],
          "answer": "In the risk register, because it may still happen",
          "why": "A risk may still happen; an issue is already happening. Cutting the budget is a possibility, so it is a risk, and the list with owner and measure is the register."
        }
      ],
      "practice": [
        {
          "q": "You go through the project’s lists. Match each example to the right list.",
          "kind": "match",
          "pairs": [
            [
              "The only trained planner may fall ill and then planning stops",
              "The risk register"
            ],
            [
              "The client’s server is down now and blocks the test",
              "The issue log"
            ],
            [
              "The sponsor put the buffer at two pallets, because a supplier is unreliable",
              "The decision log"
            ]
          ],
          "why": "What may still happen is a risk, what is happening now is an issue, and what was decided, by whom and why belongs in the decision log."
        },
        {
          "q": "The project is being closed. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Go through every open risk: lapse, open points list or the line’s register",
            "Move the decision log to the archive",
            "The project manager recommends closing the project",
            "The steering group decides to close",
            "The closure notification goes to everyone involved"
          ],
          "why": "First you finish the lists, then the project manager recommends, then the steering group decides and then everyone knows through the closure notification."
        }
      ],
      "situation": {
        "scene": "Last steering group of a SMED project at a dairy plant; SMED is a method for shortening changeovers, rebuilding a line for another product. Everything is green. The risk register still says: “Only one shift leader can train the new changeover standard.” The sponsor wants to close the register “because everything works”.",
        "ask": "What do you say in the steering group?",
        "model": "“It works, and that’s great. One residual risk is still open: only one shift leader can train the standard. If he drops out, it fades with new people. I suggest the production manager puts it in his own register, with a second trainer before June as the action. The decision log goes to the archive, and on Friday I’ll send the closure notification.”",
        "rubric": [
          "Acknowledges that the result is there",
          "Names the residual risk concretely, with its consequence",
          "Assigns an owner in the line and arranges archive and closure notification"
        ],
        "pushback": {
          "lines": [
            "“It’s a small risk. Surely we don’t need to set up a register for that?”",
            "“The production manager already has enough on his plate.”"
          ],
          "model": "“Small, until he is ill for a month in the busy season. It’s one line in his register and one action: a second trainer. If that’s too much, make it a standing item in your monthly meeting. As long as it sits somewhere it is still seen after today.”",
          "rubric": [
            "Acknowledges that the risk looks small",
            "Holds on to an owner after the project",
            "Offers a lighter alternative so it is still secured"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds what happens to a project’s risks, issues and decisions at closure.",
      "terms": [
        {
          "term": "Issue log",
          "def": "The list of problems in play in the project now, each with an owner."
        },
        {
          "term": "Decision log",
          "def": "What was decided in the project, by whom, when and why."
        },
        {
          "term": "Residual risk",
          "def": "The risk that remains after the measures have been taken."
        },
        {
          "term": "Follow-on action recommendations",
          "def": "Proposals for what still needs to happen after the project, each with an owner at the client."
        },
        {
          "term": "Closure notification",
          "def": "The message to everyone involved that the project stops, with the owners of what is open."
        }
      ]
    },
    {
      "id": "pm.close.retro",
      "gist": "A retrospective works when people feel safe and every lesson becomes an action with an owner; ask what made it hard, not who.",
      "title": "A retrospective people learn from",
      "pre": [
        {
          "q": "What happens in practice to most “lessons learned” documents, the write-ups of what a project taught you?",
          "options": [
            "They are fetched and used at the start of the next project",
            "They are barely read after the project and change nothing",
            "They are summarised by the board into policy for later projects",
            "They are turned by the line into actions with an owner"
          ],
          "answer": "They are barely read after the project and change nothing",
          "why": "Lessons only change something when they become actions someone owns. A write-up without an owner ends up in the drawer."
        }
      ],
      "parts": [
        {
          "id": "format",
          "title": "A simple retrospective",
          "teach": [
            "A retrospective, often called a “retro”, is a structured look back: what do we repeat, what do we change? A simple format: draw a timeline of the project on the wall and let everyone mark highs and lows. Then three questions: what went well, what didn’t, and what would we do differently next time?",
            "Plan 60 to 90 minutes, with the client team, not just the consultants. Many companies call it an evaluation or “lessons learned”. In DMAIC the retrospective belongs at the end of Control; a short one at each tollgate helps too."
          ],
          "why": [
            "Everyone sees the project from their own corner. A timeline on the wall puts those corners side by side, so a shared story appears instead of loose memories.",
            "The client’s people lived the project from the inside and must carry on with the result. Without them you only learn what the firm thought."
          ],
          "simpler": [
            "Think of a group of hikers who, after a long walk, trace the route together on a map. They point out where it was lovely and where it got hard, and then choose what to do differently next time.",
            "Think of a football team that reviews the season with players and coaches. If only the coach speaks, you get a skewed picture of what happened on the pitch."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "safety",
          "title": "Safety first",
          "teach": [
            "Psychological safety comes first: the shared sense that you can speak up without being punished or laughed at. People only say what really happened if it feels safe. Start with yourself as lead: name one thing you would do differently.",
            "Have people write on sticky notes before they talk, so quiet voices count. Talk about what happened and why, not who failed. If the sponsor’s presence will silence people, run a separate session without the sponsor."
          ],
          "why": [
            "Someone who fears a reaction stays silent or tells the polite version. When the leader names their own mistake first, the group sees it goes unpunished and others dare too.",
            "Whoever speaks first steers the rest. Writing first collects everyone’s view before the group pulls toward one story, and a boss in the room makes people weigh their words."
          ],
          "simpler": [
            "Think of a classroom where the teacher tells which mistake they made last year. After that, pupils raise a hand sooner with what they did not understand, because it is safe to say.",
            "Think of a meeting where the chair first has everyone fill in a slip about a proposal. That way not just the loudest voice speaks. If the boss is there and everyone goes quiet, you talk better without them."
          ],
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "action",
          "title": "From lesson to action",
          "teach": [
            "Turn each lesson into an action. “Communication could be better” changes nothing. “Next project: the shift leads hear about changes a week before the operators; owner: the operations manager” does.",
            "Pick two or three, not twenty, each with an owner and a moment it will be used, such as the next kick-off. Then check later whether it was used; otherwise the list joins the drawer of old lessons learned."
          ],
          "why": [
            "A lesson without an owner and a moment is a wish: nobody knows who must do it, so it does not happen. An action says who does what and when.",
            "With a long list nobody really starts, and nobody tracks it. A short list you check later gets done; a long one ends up in the drawer."
          ],
          "simpler": [
            "Think of good resolutions. “I will eat healthier” does not happen. “Every Wednesday I cook vegetables, and my partner keeps track” does.",
            "Think of a shopping list. With a few things on it you come home with what you needed. With a list of a whole page you forget most of it and put the note away."
          ],
          "example": {
            "kind": "worked",
            "text": "At the end of a project at a grid operator, you run a 75-minute retro with six client people and your colleague. On the timeline, the low is clear: weeks 6 to 9, when system access was late.\n\nYou start: “One thing I’d do differently: I should have escalated the access issue, taken it to the sponsor, in week 3, not week 6.” Then everyone writes on sticky notes.\n\nThemes: the pilot, the small first trial, worked because two planners helped design it; the field crews heard about it too late. Actions: for the next rollout, field team leaders are in the design from week 1 (owner: head of execution); IT access is requested in the first week of any project (owner: the PMO lead, who runs the project office)."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "blame",
          "title": "Blame and neutrality",
          "teach": [
            "What experts argue about. Norm Kerth’s “prime directive” (2001) asks everyone to assume people did the best they could with what they knew at the time. Critics say it can paper over real problems, such as a manager who never decided. A second debate: must the facilitator, the person who runs the session, be neutral? For a tense project most say yes: ask a colleague from outside the project, so you can take part yourself.",
            "The people side: retrospectives can become blame sessions. When it heads that way, steer back: “Let’s look at what made it hard, not who.” When you don’t know how to handle a tense moment, pause and ask the group: “What do we need to talk about this safely?” A sharp closing question: “What is the one thing from today you will actually do differently?”"
          ],
          "why": [
            "The prime directive removes the fear that a mistake is held against you personally, so people talk more honestly. Experts disagree: the criticism is that a real problem can then stay out of view.",
            "A group that feels attacked starts defending. When you look at what made it hard, attention stays on causes you can change."
          ],
          "simpler": [
            "Think of the review after a near miss in aviation. You assume the pilot did their best and look at the system. Sometimes the problem does lie with one person, and you miss that this way.",
            "Think of flatmates who fall out over who left the dishes. Ask who did it and they defend themselves. Ask what made it hard and they look for a fix together."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Lessons learned? We wrote those last time too. Nothing ever happens with them.”",
      "recall": [
        {
          "q": "Which of these lessons from a retro has become an action?",
          "options": [
            "“Communication between the shifts could be better next time.”",
            "“Next time we should plan more time for IT in a project like this, it often takes longer.”",
            "“The test environment is booked in week 1 of the next rollout; owner: the test team leader.”",
            "“The planners should be involved earlier in the design next time.”"
          ],
          "answer": "“The test environment is booked in week 1 of the next rollout; owner: the test team leader.”",
          "why": "It is concrete, has an owner and a moment when it is used. The other three are wishes without an owner or a moment."
        },
        {
          "q": "You lead a retro with the client team. How, as leader, do you make the session safe?",
          "options": [
            "Start yourself with one thing you would do differently",
            "Have the sponsor open the session to show how important it is",
            "Read out the project report first so everyone has the same facts",
            "Write down the lessons beforehand and let the group react"
          ],
          "answer": "Start yourself with one thing you would do differently",
          "why": "When the leader shows that admitting mistakes is safe, others follow. A sponsor who opens can silence people instead."
        },
        {
          "q": "In a retro you have people write on post-its first and only then talk. Why?",
          "options": [
            "It is quicker than a round in which everyone speaks in turn",
            "You immediately have the post-its as a record for the final report",
            "So the quiet voices count and not just the first one who speaks",
            "People think better when they have been silent for a quarter of an hour first"
          ],
          "answer": "So the quiet voices count and not just the first one who speaks",
          "why": "Writing first collects everyone’s view before the group pulls toward one story."
        },
        {
          "q": "The retro is turning into a blame session. What do you say?",
          "options": [
            "“Let’s look at what made it hard, not at who did it.”",
            "“Who was responsible for that, so we know who to talk to?”",
            "“Let’s stop here; this is not a subject for a retro.”",
            "“Agreed, that was a failure, let’s write down honestly what went wrong.”"
          ],
          "answer": "“Let’s look at what made it hard, not at who did it.”",
          "why": "It steers back to causes, and that is where the learning is. Naming someone makes the next speaker careful."
        },
        {
          "q": "You organise the retrospective at the end of a project. Who do you invite?",
          "options": [
            "The client team together with the consultants",
            "The consultants among themselves, so they can speak openly",
            "The sponsor and the directors, so the decisions are right at once",
            "The client’s shift leads, without the consultants"
          ],
          "answer": "The client team together with the consultants",
          "why": "The client’s people lived the project from the inside and must carry on with the result. Without them you learn half of it."
        }
      ],
      "practice": [
        {
          "q": "Put the parts of a retrospective in the right order.",
          "kind": "order",
          "items": [
            "Draw a timeline of the project and let people mark highs and lows",
            "Ask the three questions: what went well, what didn’t, what do we do differently",
            "Turn the lessons into two or three actions, with owner and moment",
            "Check later whether the actions were used"
          ],
          "why": "First you collect the facts, then you draw lessons, then you turn them into actions and only after that can you check whether they were done."
        },
        {
          "q": "Which actions are well formulated? Select all that apply.",
          "kind": "all",
          "options": [
            "Communication must be better next time",
            "Before the kick-off of a project the team gets a short onboarding document; owner: the project manager",
            "The risk list is reviewed with the client fortnightly; owner: the project manager",
            "There should be more attention for the planners",
            "We really ought to do this more often"
          ],
          "answers": [
            "Before the kick-off of a project the team gets a short onboarding document; owner: the project manager",
            "The risk list is reviewed with the client fortnightly; owner: the project manager"
          ],
          "why": "A good action is concrete and has an owner and a moment. The other three are wishes that nobody has to pick up."
        }
      ],
      "situation": {
        "scene": "You’re closing a project at a metal manufacturer. The plant manager, the head of the whole site, wants to chair the retrospective himself. Last week, two team members told you privately that his late decisions slowed the project.",
        "ask": "How do you set up the retrospective?",
        "model": "I’d suggest to the plant manager that I facilitate, so he can take part. And I’d propose a short session with the team first, without him, so they can speak freely, and then bring the themes, without names, into a joint session. I’d also tell him privately that decision speed came up, so he isn’t surprised.",
        "rubric": [
          "Proposes a neutral facilitator instead of the plant manager",
          "Creates a safe space for the team to speak",
          "Prepares the plant manager privately for sensitive feedback"
        ],
        "pushback": {
          "lines": [
            "“It’s my plant and my project. Of course I chair the retrospective.”",
            "“If people have something to say about me, they can say it to my face.”"
          ],
          "model": "“It is your project, and it matters that you’re there. If you chair it, people will wait to hear what you think first. Let me facilitate, and you open by naming one thing you would do differently yourself. Then the others will dare to as well.”",
          "rubric": [
            "Acknowledges his ownership and his openness",
            "Holds to a neutral facilitator for honest input",
            "Proposes a concrete role for him that invites openness"
          ]
        }
      },
      "sayIt": "Explain to a client team in 60 seconds how you run a retrospective that leads to real changes.",
      "terms": [
        {
          "term": "Retrospective",
          "def": "A structured look back at the project to learn what to repeat and what to change."
        },
        {
          "term": "Timeline",
          "def": "The project laid out in time, with highs and lows, as a start for discussion."
        },
        {
          "term": "Psychological safety",
          "def": "The shared sense in a group that you can speak up or admit a mistake without being punished or mocked."
        },
        {
          "term": "Facilitator",
          "def": "The person who runs a session and guards the process, without steering the content."
        },
        {
          "term": "Action",
          "def": "A lesson made specific, with an owner and a moment it will be used."
        }
      ]
    },
    {
      "id": "pm.close.yourself",
      "gist": "After each project reflect for an hour on your own part, ask for concrete feedback and build a one-page case per project.",
      "title": "Your own reflection",
      "pre": [
        {
          "q": "After the project you want to know what you can do better. Which feedback question usually gets the most useful answer?",
          "options": [
            "“What did you think of my work on the project and the collaboration, in general?”",
            "“Do you have any feedback for me on how I worked on this project?”",
            "“Was everything fine with how I worked as an adviser with you on this project?”",
            "“What is one thing I should keep doing and one thing I should do differently?”"
          ],
          "answer": "“What is one thing I should keep doing and one thing I should do differently?”",
          "why": "A concrete question gets a concrete answer; a general one gets “fine”."
        }
      ],
      "parts": [
        {
          "id": "reflect",
          "title": "Looking back at yourself",
          "teach": [
            "Reflection means looking back at your own share, not at the project. Take an hour for yourself after each project. Three questions: what went well because of what I did, what would I do differently, and what did I learn about clients, methods or myself? Write it down. In two years the pattern across projects tells you more than any single project can."
          ],
          "why": [
            "What you do not write down you forget or colour afterwards. A list per project shows what keeps coming back, and you cannot see that in one project."
          ],
          "simpler": [
            "Think of a runner who notes in a notebook how each training went. After a year they see they always start too fast. You do not see that pattern after one lap."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "feedback",
          "title": "Asking for feedback",
          "teach": [
            "Get feedback from the client and from a colleague. Ask a concrete feedback question, in person or by phone, not through a form: “What is one thing I should keep doing? One thing I should do differently?”",
            "Listen, thank them, and don’t defend. If something surprises you, ask for an example: “When did you see that?” Feedback that rubs is often the most useful."
          ],
          "why": [
            "In a direct conversation the other person sees your reaction and has room for an honest, concrete answer. A form or a room invites polite generalities.",
            "Defending tells the other person that feedback costs trouble, and they stop. Asking for an example shows you want to understand, and brings in more."
          ],
          "simpler": [
            "Think of a hairdresser who asks after the cut: “Is it how you want it, or should the side be shorter?” A concrete question in person brings an honest answer. A long form brings polite replies.",
            "Think of a cook who hears the soup is too salty. If they say “but the recipe is right”, the guest says nothing next time. If they ask “at which spoonful did you notice?”, they know what to fix."
          ],
          "ask": [
            "r3",
            "r0",
            "c1"
          ]
        },
        {
          "id": "casus",
          "title": "Your own case histories",
          "teach": [
            "Build your own collection: one case history per project on one A4. Situation, what you did, the result in numbers, what you learned. Leave out confidential client data.",
            "Use it in your development talk, the regular conversation with your manager about how you grow; to prepare for the next client; and to tell credible stories: “At a grid operator we brought last-week cancellations down from 18 to 7%…” With concrete case histories you build trust as a consultant."
          ],
          "why": [
            "A story with situation, approach and numbers can be retold and found again, and you learn from it. Confidential data stays out because it breaks the agreement with the client.",
            "A case with numbers shows that you can do something, without boasting. A concrete story sticks where a general claim fades."
          ],
          "simpler": [
            "Think of a cook who keeps a card for every dish they made: what, how, and what the guests thought. That way they never have to work out again how they did it.",
            "Think of a tailor who says: “Last week I solved the same problem on a coat, like this.” That convinces more than “I am good with coats”."
          ],
          "example": {
            "kind": "worked",
            "text": "After a project at a metalworking company you take an hour. Went well: the coffee conversation with the sceptical setter, who prepares the machines, brought them along.\n\nDifferently: from week 2 I waited three weeks to escalate the IT delay, because I did not want to look as if I could not cope. Learned: senior clients prefer to hear bad news early.\n\nYou call the plant manager: “One thing I should do differently next time?” They say: “Come to me sooner when something is stuck. I would rather hear it in week 2.” The same message.\n\nYour case A4: “Metalworking company, weekly planning, on-time delivery 78 to 91%; lesson: escalate in week 2, not week 5.”"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "growth",
          "title": "Learning and blind spots",
          "teach": [
            "What experts argue about. Kolb’s learning cycle (1984) says you only learn from experience if you reflect, draw a conclusion and try it next time; without that last step, reflecting is just remembering. Marshall Goldsmith prefers “feedforward”: ideas for the future instead of a judgement of the past, because you will defend the past. Either way: your blind spot, what others see in you and you do not, you can only see through others.",
            "The people side: asking for feedback feels awkward, especially if the project was hard. Do it anyway; clients appreciate it. If you do not know what to work on, ask a senior colleague who saw you work: “What would make me more effective with a client?” Typical mistake: reflecting only after bad projects. Good projects hide lessons too. A sharp question to yourself: “What did I avoid in this project?”"
          ],
          "why": [
            "Looking back gives a lesson, but only different behaviour next time means you really learned. Kolb and Goldsmith differ: one looks at experience, the other at what you can change now.",
            "You see your own behaviour from the inside. What others notice you can only hear if you ask, and that takes courage because it feels awkward."
          ],
          "simpler": [
            "Think of someone who watches the video after a match but never tries anything different. They know it, but nothing changes. Only when they play differently next time do they learn.",
            "Think of the back of your own head. You cannot see it without a mirror or someone who tells you. That is how you see your blind spot too: through another person."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “You did fine. Maybe a bit more confident next time.” Vague feedback like this needs a follow-up question: “When did I seem unsure?”",
      "recall": [
        {
          "q": "A client gives you feedback that stings: you reported bad news too late. What do you do?",
          "options": [
            "Explain why it went that way, so the other person sees the feedback in its full context",
            "Listen, say thanks and, if needed, ask for an example: “When did you see that?”",
            "Think it over for a week and then respond, without asking more",
            "Ask a colleague for a second opinion on the feedback to see whether it holds"
          ],
          "answer": "Listen, say thanks and, if needed, ask for an example: “When did you see that?”",
          "why": "Defending stops the feedback; curiosity gets you more of it."
        },
        {
          "q": "You start on your case-history page for the project. What goes on it?",
          "options": [
            "Your hours, your invoices and the settlement with the client, per project",
            "The slides and analyses of the project as an appendix, in case someone wants them",
            "Confidential client data, so you can reuse the analysis later",
            "The situation, what you did, the result in numbers and what you learned from it"
          ],
          "answer": "The situation, what you did, the result in numbers and what you learned from it",
          "why": "It gives you a concrete story to learn from and to tell. You leave confidential data out."
        },
        {
          "q": "A colleague says a reflection after one project yields too little to write down. Why do you write it down anyway?",
          "options": [
            "Because the client’s final report must contain a part about your share",
            "Because over several projects patterns show up that you need to work on",
            "Because the lessons of the project then end up in the firm’s standard approach by themselves",
            "Because your manager asks for it as proof that you closed the project well"
          ],
          "answer": "Because over several projects patterns show up that you need to work on",
          "why": "One project is an anecdote; recurring themes are your development points."
        },
        {
          "q": "You want feedback from the client after the project. How do you best ask for it?",
          "options": [
            "In person or by phone, with one concrete question",
            "With an online form of ten questions after the project ends",
            "In the closing presentation, in front of the client team and your own",
            "Through the sponsor, who collects the client organisation’s opinion for you"
          ],
          "answer": "In person or by phone, with one concrete question",
          "why": "In a direct conversation people give more honest and more concrete feedback than in a form or in front of a room."
        },
        {
          "q": "Kolb says you only learn from experience if you reflect and take one more step. Which step?",
          "options": [
            "Draw a conclusion and try it next time",
            "Retell the experience to colleagues over lunch",
            "Have the project judged by an independent party",
            "Put the reflection on paper and keep it in the archive"
          ],
          "answer": "Draw a conclusion and try it next time",
          "why": "Without that last step, reflecting is just remembering. Only different behaviour next time makes it learning."
        }
      ],
      "practice": [
        {
          "q": "Put the steps after a project in the right order.",
          "kind": "order",
          "items": [
            "Reflect for an hour on your own share, with the three questions",
            "Ask the client and a colleague for feedback, in person or by phone",
            "Write a case A4 with situation, approach, result and lesson",
            "Use the case in your development talk and for the next client"
          ],
          "why": "First you look back yourself, then you collect the view of others, then you record it in a case and after that you use it."
        },
        {
          "q": "Match each situation to the best response.",
          "kind": "match",
          "pairs": [
            [
              "The client gives feedback that rubs",
              "Listen, thank them and do not defend"
            ],
            [
              "The feedback surprises you",
              "Ask for an example: “When did you see that?”"
            ],
            [
              "You want feedback after the project",
              "In person or by phone, with a concrete question"
            ]
          ],
          "why": "Defending stops the feedback, asking for an example brings in more, and a personal conversation with a concrete question gives more honest answers than a form."
        }
      ],
      "situation": {
        "scene": "Your first project as lead, at a grid operator, has just ended. The results were good, but you know the steering groups, the monthly meetings where the sponsor and managers take decisions, were messy and you felt unsure in them. Your manager asks how it went.",
        "ask": "What do you say and do?",
        "model": "“The results were good: cancellations from 18 to 7%. What I want to improve is how I run steering groups; I often didn’t get decisions. Could you come to one in my next project and give me feedback?” Then I’d ask the client sponsor the same specific question, and write my one-page case with this as the lesson.",
        "rubric": [
          "Names the result and a concrete development point honestly",
          "Asks for specific feedback or help on that point",
          "Writes the case history with the lesson"
        ],
        "pushback": {
          "lines": [
            "“The results were good. Why focus on the steering groups? Take the win.”",
            "“Everyone feels unsure the first time. It comes with experience.”"
          ],
          "model": "“I’m happy with the results. The steering groups are exactly what I want to do better, and experience alone won’t fix that. Could I prepare the next one with you, and would you sit in once and give me two points afterwards?”",
          "rubric": [
            "Acknowledges the good result and the reassurance",
            "Holds to naming his own point to develop",
            "Proposes a concrete request for support"
          ]
        }
      },
      "sayIt": "Explain to a new consultant in 60 seconds how you reflect after a project and build your own case history.",
      "terms": [
        {
          "term": "Reflection",
          "def": "Looking back on what you did, what you’d change and what you learned."
        },
        {
          "term": "Feedback question",
          "def": "A specific question that invites a specific, useful answer."
        },
        {
          "term": "Case history",
          "def": "One page per project: situation, approach, result, lesson."
        },
        {
          "term": "Development talk",
          "def": "A regular conversation with your manager about how you are growing and what to work on next."
        },
        {
          "term": "Blind spot",
          "def": "Something others see in how you work that you don’t see yourself."
        }
      ]
    },
    {
      "id": "pm.close.formats",
      "gist": "A retrospective has five phases in a fixed order, from setting the stage to closing; choose the gathering format to fit the group.",
      "title": "Designing a retrospective",
      "pre": [
        {
          "q": "You design a 90-minute retro for a team that mostly wants to talk about what went wrong. How do you divide the minutes over the five phases, in order?",
          "options": [
            "10, 25, 25, 20 and 10 minutes, so there is time to decide",
            "10, 50, 20, 5 and 5 minutes, so the stories get enough room",
            "30, 30, 10, 10 and 10 minutes, so the group lands well first",
            "15, 15, 15, 15 and 30 minutes, so the closing gets the most time"
          ],
          "answer": "10, 25, 25, 20 and 10 minutes, so there is time to decide",
          "why": "Collecting stories easily fills the whole time; then the session ends without agreements. Divide the time beforehand so room remains for the part that matters: deciding."
        }
      ],
      "parts": [
        {
          "id": "phases",
          "title": "The five phases",
          "teach": [
            "A good retrospective has a fixed structure. Esther Derby and Diana Larsen described five phases in Agile Retrospectives (2006): set the stage, gather data, generate insights, decide what to do, and close the retrospective. The book comes from software teams that work in short rounds and hold a retrospective after each round; the structure also works at the end of a project. Divide the time up front. For 90 minutes, for example: 10, 25, 25, 20 and 10. That leaves time for the part that matters: deciding."
          ],
          "why": [
            "Whoever decides at once chooses on the first story. A fixed order lets everyone come on board first, then facts, then understanding. The time divided up front keeps room free for the decision."
          ],
          "simpler": [
            "Think of a cooking workshop with a fixed course: first get acquainted, then lay out the ingredients, then work out what goes together, then decide what goes on the table and then clear up. With time per step there is room left for the cooking itself."
          ],
          "pictures": [
            {
              "id": "pm.close.formats.phases",
              "alt": "Flow diagram of the five phases of a 90-minute retrospective with their minutes: set the stage 10, gather data 25, generate insights 25, decide what to do 20, close 10."
            }
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "checkin",
          "title": "Check-in and 4L",
          "teach": [
            "You set the stage with a check-in: a short round in which everyone says in one word or sentence how they are doing. Whoever speaks in the first five minutes joins in more easily later.",
            "For gathering you choose a format that suits the group. The timeline works for long projects. For short projects the 4Ls work well: what you liked, what you learned, what you lacked, what you longed for. The format is attributed to Mary Gorman and Ellen Gottesdiener."
          ],
          "why": [
            "Whoever speaks in the first minutes has already crossed the threshold. That makes talking later less tense.",
            "The four questions collect what people liked and what they missed. That way you do not gather only the negative, and you can pick the form that fits the project."
          ],
          "simpler": [
            "Think of a dinner where everyone says one word about their day on arrival. After that nobody is a stranger, and talk flows more easily.",
            "Think of a talk after a theatre evening. You ask what people found lovely, what they learned, what was missing and what they wanted more of. That gives you more than just criticism."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "choose",
          "title": "Insights and dot voting",
          "teach": [
            "In generating insights you keep asking “why?” and group the sticky notes into themes. Then you choose what to tackle with dot voting: everyone gets three dots and sticks them on the themes they find most important. That way the group chooses, not the loudest voice. Decide on two or three actions, each with an owner and a moment."
          ],
          "why": [
            "Keep asking why and you move from what happened to what caused it. With dots everyone has the same number of votes, so the loud voice counts no more than the quiet one."
          ],
          "simpler": [
            "Think of children who may use a few stickers to choose which outing they like best. Each sticks the same amount, so the loudest child’s vote does not weigh more."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "close",
          "title": "Closing with ROTI",
          "teach": [
            "Close with ROTI, return on time invested: everyone shows with their fingers a score from 0 to 4 for what the session was worth for the time. 0 is wasted time, 2 is break-even, 4 is worth much more than the time. Some teams use 1 to 5. Ask anyone who scored low what they missed. That also improves your next retrospective. A related form is the after-action review, a short evaluation straight after an event."
          ],
          "why": [
            "With fingers everyone gives a score at the same time, without the first speaker steering it. Someone who scored low and says what they missed gives you the improvement points for next time."
          ],
          "simpler": [
            "Think of a restaurant guest who gives a grade for the meal on the way out. The cook who asks follow-up questions about a low grade learns more than the cook who only notes the average."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "tension",
          "title": "Adapting to tension",
          "teach": [
            "What experts argue about: a new format every time keeps the energy up, some say; others see it as a toy that distracts from the content. A fixed skeleton with a changing format is a common middle.",
            "Adapt it to tension. If there is friction between groups, have people write anonymously first, and keep the sponsor out of the room until the decision part. A sharp question when designing: “What conversation has to happen here that otherwise won’t?”"
          ],
          "why": [
            "A new format holds attention but distracts from the content. Because the evidence on this is divided, many people choose a fixed skeleton with a changing format.",
            "Writing anonymously collects views from people who dare not speak in front of the other group. With the sponsor out until the decision, they talk more freely."
          ],
          "simpler": [
            "Think of a restaurant that changes its whole menu every week: guests stay curious, but the cook has to learn again and again. With a fixed menu and changing dishes you get both.",
            "Think of a neighbourhood meeting where residents of different streets are quarrelling. If you first let people hand in slips anonymously, they say what they really think. The councillor joins only when it is time to choose."
          ],
          "example": {
            "kind": "faded",
            "text": "At a packaging company you close a project in which the day and night shifts introduced a new changeover standard. You have 90 minutes with thirteen people: six from each shift, plus the team leader. There is tension: the day shift thinks the night shift does not follow the standard.",
            "ask": "How do you design the 90 minutes, phase by phase?",
            "reveal": "Set the stage, 10 minutes: a one-word check-in, and the agreement that it is about the process, not about who. Gather, 25 minutes: 4Ls on sticky notes, first each on their own and without a name, hung mixed rather than by shift.\n\nInsights, 25 minutes: make themes in mixed pairs of day and night. Decide, 20 minutes: dot voting, three dots per person, and two actions with an owner. Close, 10 minutes: ROTI and ask what the lowest scores missed."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Another retro with sticky notes? Can’t we just go round and say what could be better?”",
      "recall": [
        {
          "q": "At the end, eight people give ROTI scores on the 0 to 4 scale: 4, 3, 3, 2, 2, 2, 1 and 3. What is the average?",
          "number": 2.5,
          "tolerance": 0.05,
          "unit": "points",
          "why": "4 + 3 + 3 + 2 + 2 + 2 + 1 + 3 = 20; divided by 8 people. Just above break-even: ask whoever gave a 1 what they missed.",
          "hint": "Add up all the scores and divide by the number of people."
        },
        {
          "q": "Your 90-minute retro has gathered the data: the highs and lows are up on the timeline. A team member says: “We know enough, let’s pick actions.” Which phase of Derby and Larsen comes next?",
          "options": [
            "Deciding what to do, because the facts are now on the table",
            "Closing with ROTI, because the data has been collected",
            "Generating insights: why did it happen and which themes are in it",
            "Setting the stage with a check-in, so the group is present"
          ],
          "answer": "Generating insights: why did it happen and which themes are in it",
          "why": "First everyone present, then facts, then understanding, and only then choosing. Whoever decides earlier decides on the first story."
        },
        {
          "q": "Sales and planning disagree about the most important lesson, and the loudest voice often wins. What do you use dot voting for?",
          "options": [
            "To measure how important the group finds the project and the team",
            "To let the group choose the themes, so the loudest voice does not decide what you tackle",
            "To decide who in the group takes which action home as owner",
            "To score, at the end of the session, how much it was worth to the group for the time it cost"
          ],
          "answer": "To let the group choose the themes, so the loudest voice does not decide what you tackle",
          "why": "Everyone has the same number of dots, so the quiet voices weigh as much. You do not measure satisfaction with dots, and the value of the session is measured with ROTI."
        },
        {
          "q": "For a short project you choose the 4Ls as the format for collecting data. Which four questions do you ask the group?",
          "options": [
            "What went well, what went wrong, what do we change and who does it",
            "What do you want to keep, stop, start and speed up",
            "What was liked, what was not liked, what was learned and what you will do differently tomorrow",
            "What did you like, what did you learn, what was lacking and what did you long for"
          ],
          "answer": "What did you like, what did you learn, what was lacking and what did you long for",
          "why": "Liked, learned, lacked, longed for. The format collects what you want to keep and what you want next time."
        },
        {
          "q": "Sales and planning distrust each other and you lead the retrospective. What do you do when gathering data?",
          "options": [
            "Have people write anonymously first and hang the notes mixed together",
            "Have the departments present separately, so the other hears it",
            "Have the team leader summarise the situation for the group",
            "Skip the gathering and go straight to dot voting"
          ],
          "answer": "Have people write anonymously first and hang the notes mixed together",
          "why": "Anonymous writing collects the real views and hanging them mixed makes one picture instead of two camps."
        }
      ],
      "practice": [
        {
          "q": "Match each part of a retrospective to the phase in which you use it.",
          "kind": "match",
          "pairs": [
            [
              "Check-in with one word",
              "Set the stage"
            ],
            [
              "4Ls on sticky notes",
              "Gather data"
            ],
            [
              "Dot voting on themes",
              "Decide what to do"
            ],
            [
              "ROTI with fingers",
              "Close"
            ]
          ],
          "why": "Each phase has its own purpose: atmosphere, facts, choosing and rounding off. The check-in belongs to the stage, the 4Ls to the facts, the dots to choosing and ROTI to rounding off."
        },
        {
          "q": "There is friction between two groups in the retrospective. What do you do? Select all that apply.",
          "kind": "all",
          "options": [
            "Let the loudest proposals be discussed first",
            "Have people write anonymously first",
            "Give both groups their own corner, so the groups avoid friction",
            "Keep the sponsor out of the room until the decision part",
            "Leave the format as it is and hope for the best"
          ],
          "answers": [
            "Have people write anonymously first",
            "Keep the sponsor out of the room until the decision part"
          ],
          "why": "Writing anonymously and keeping the sponsor out make talking safer. The other options strengthen the camps or leave the tension alone."
        }
      ],
      "situation": {
        "scene": "At a grid operator you need to hold a retrospective with fifteen people from three regions, in one hour, online. The sponsor would like to be there and says: “I want to hear for myself what could be better.” According to the team, earlier retrospectives were “a round of complaining with no result”.",
        "ask": "How do you approach it?",
        "model": "“I’d time the five phases tightly: 5 minutes check-in, 15 gathering on an online board, anonymously, 15 insights in small groups per theme, 15 deciding with dot voting, 10 closing with ROTI. I’ll invite the sponsor for the decision part, so he hears the actions and can help pick an owner straight away. That way we end with two actions, not a round of complaints.”",
        "rubric": [
          "Uses a fixed structure with time for deciding",
          "Chooses anonymous input and small groups for a large online group",
          "Gives the sponsor a role that does not hold back openness"
        ],
        "pushback": {
          "lines": [
            "“Why can’t I join the whole hour? I’m not the bogeyman.”",
            "“One hour with fifteen people, surely we can skip the format and just go round?”"
          ],
          "model": "“You’re not the bogeyman, but with you there people phrase things more carefully, that’s just how it is. You add most value in the deciding part. And going round fifteen people takes the whole hour, and then only the first ones talk. With a tight format we reach two actions within the hour.”",
          "rubric": [
            "Acknowledges the sponsor’s good intentions",
            "Holds on to anonymous input and the fixed structure",
            "Explains why the format saves time instead of costing it"
          ]
        }
      },
      "sayIt": "Explain to a team leader in 60 seconds how to build a 90-minute retrospective with the five phases.",
      "terms": [
        {
          "term": "Five phases",
          "def": "The structure of a retrospective according to Derby and Larsen: set the stage, gather data, generate insights, decide what to do, close."
        },
        {
          "term": "Check-in",
          "def": "A short opening round in which everyone says in a word or sentence how they are."
        },
        {
          "term": "4Ls",
          "def": "A format with four questions: what you liked, learned, lacked and longed for."
        },
        {
          "term": "Dot voting",
          "def": "Everyone gets a few dots to stick on the most important themes, so the group chooses."
        },
        {
          "term": "ROTI",
          "def": "Return on time invested: a score from 0 to 4 for what a session was worth for the time."
        }
      ]
    },
    {
      "id": "pm.close.lessonbank",
      "gist": "Recording lessons works, applying them does not: pick a few with an owner and a place in the standard approach; tell them as stories.",
      "title": "Lessons that travel",
      "pre": [
        {
          "q": "Your consultancy has a shared folder with 140 lessons from old projects. Nobody reads them. Where must a lesson end up to really be used?",
          "options": [
            "In a second folder of lessons, better organised by subject and by client",
            "In the firm’s monthly newsletter, so colleagues read it",
            "In the template or checklist that the next project uses anyway",
            "In the firm’s annual report, under last year’s results"
          ],
          "answer": "In the template or checklist that the next project uses anyway",
          "why": "A lesson that sits in the work itself is applied without anyone having to look it up."
        }
      ],
      "parts": [
        {
          "id": "record",
          "title": "Recording and retrieving lessons",
          "teach": [
            "Almost every firm records lessons; far fewer apply them. Terry Williams (2008) studied how organisations learn from projects. In short: capturing usually works, but spreading the lessons and building them into practice stays the weak point.",
            "PRINCE2 asks for a lessons report at the end: what the project learned, for whom it is useful. And at the start of the next project there is the step “retrieve earlier lessons”. That is the link that is usually missing."
          ],
          "why": [
            "Writing it down takes an afternoon and feels finished. Applying it needs someone to look it up, read it and act on it later, and without a fixed step that does not happen.",
            "A report at the end only helps if it is read at the start of the next project. That step is planned nowhere, so the lessons stay where they lie."
          ],
          "simpler": [
            "Think of a school that writes a report after each school year on what could be better. The report sits in a cupboard until someone looks in it when planning the new year.",
            "Think of a travel guide in which earlier travellers wrote their tips. It only helps if the next traveller opens it before leaving."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Building it into the work",
          "teach": [
            "A knowledge base full of lessons rarely works if nobody maintains it. Lessons are vague, filed by project name instead of by topic, and nobody searches them under time pressure. What works better: building the lesson into the standard approach, the firm’s fixed way of working: the kick-off template, the close-out checklist, the standard plan. “Request IT access in week 1” belongs as a rule in the start template, not as a sentence in a report.",
            "What experts argue about: a database or people? Many say lessons travel mainly through people, in a community of practice: colleagues in the same trade who regularly share experiences. Others find that too non-committal without a written standard."
          ],
          "why": [
            "People do not search under time pressure, they follow their fixed way of working. If the lesson sits in it, it gets used without anyone having to think of it.",
            "People remember a colleague’s story better than a rule in a system. But without a written standard what was shared fades, and that is what the debate is about."
          ],
          "simpler": [
            "Think of a baker who, after a failed loaf, puts the tip “knead well” on a note. They bake more safely when the tip is in the recipe itself, which they follow every day.",
            "Think of a trade group that has coffee each month and shares experiences. That works because people remember stories, but without fixed agreements what they discussed fades."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loops",
          "title": "Single and double loop",
          "teach": [
            "Chris Argyris and Donald Schön (1978) distinguish two kinds of learning. In single-loop learning you improve the execution: request access earlier next time. In double-loop learning you question the assumption behind it: why do we always start with a value stream map, even for a small client with one line? The second kind is harder, because it touches how the firm has always worked. That is often where the biggest gain is."
          ],
          "why": [
            "Single-loop learning repairs a mistake inside the existing approach. Double-loop learning asks whether the approach itself is right, and that touches habits and identity, so it rubs."
          ],
          "simpler": [
            "Think of a thermostat. Single loop: it turns the heating up when it is cold. Double loop: someone asks whether the set temperature itself is right."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "stories",
          "title": "Stories and choosing",
          "teach": [
            "Stories travel better than rules. A colleague remembers “at the grid operator the project stood still for three weeks over a badge” faster than “arrange access in time”. Tell such a story briefly at the next kick-off. This is about lessons for your own way of doing projects, not about an improvement on the shop floor that you spread to other lines of the client.",
            "Typical mistake: twenty lessons per project, none with an owner. Pick three. A sharp question to your manager: “Which lesson from last year is now in our standard approach?”"
          ],
          "why": [
            "A story has a person, a moment and a consequence, and that sticks. A rule without a picture drops out of memory.",
            "With twenty lessons nobody knows where to start and nobody has one in their responsibility. Three lessons with an owner really end up in the work."
          ],
          "simpler": [
            "Think of a firefighter who tells how a colleague was nearly trapped because they did not check their mask. That story sticks. The rule “check your mask” is easier to read past.",
            "Think of a homeowner with a long list of jobs who finishes none. If they pick a few and ask a friend to help, they are done within a month."
          ],
          "example": {
            "kind": "faded",
            "text": "After a planning project at a grid operator your team has fifteen lessons on sticky notes. Three stand out: (a) system access came only in week 6; (b) the pilot worked because two planners helped design it; (c) you started with a full value stream map of six weeks, while the problem was already clear after two weeks.\n\nYour firm has a kick-off template, a standard plan and a monthly knowledge session.",
            "ask": "How do you make sure these three lessons are really used in the next project?",
            "reveal": "(a) Becomes a rule in the kick-off template: “request access in week 1, owner project lead”. Single-loop learning, and you ask the template’s owner to add it.\n\n(b) Becomes a step in the standard plan: “two users in the pilot design”, plus the story in the knowledge session. (c) Is double-loop learning: discuss with your manager whether the full map is always needed, or whether a short version can come first. The other twelve lessons go into the lessons report, without an action."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Lessons learned? They’re somewhere on SharePoint. Does anyone know where?”",
      "recall": [
        {
          "q": "A firm starts with a full value stream map at every client. Which reaction from a consultant is double-loop learning?",
          "options": [
            "Questioning whether a full value stream map is really needed for a small client with one line",
            "Making the value stream map faster by requesting the client’s data beforehand",
            "Fixing a formula error in the planning spreadsheet before the steering group sees it",
            "Requesting access a week earlier at the next client so the project starts sooner"
          ],
          "answer": "Questioning whether a full value stream map is really needed for a small client with one line",
          "why": "Double-loop learning questions the assumption behind how you work. The other options only improve the execution."
        },
        {
          "q": "A colleague says the lessons report of the previous project is already available. When does PRINCE2 ask you to fetch those lessons for your new project?",
          "options": [
            "When something goes wrong in the running project, then you look for an earlier lesson",
            "At the end of the project, when you write the lessons report yourself",
            "During the retro, so the lessons go straight into the final report",
            "At the start of the new project, as a separate step of starting up"
          ],
          "answer": "At the start of the new project, as a separate step of starting up",
          "why": "The lessons report at the end produces them; the start of the next project is the moment to use them. That is the link that is usually missing."
        },
        {
          "q": "A firm with a knowledge base of 300 lessons wants to buy a more expensive search system because nobody looks in it. What is the core of the problem?",
          "options": [
            "The search system is not good enough, so a better and faster search function solves it",
            "The lessons are vague, not maintained and nobody searches them under time pressure",
            "The lessons are confidential and may not be shared outside the project",
            "Seniors write in it, so the lessons of juniors do not get in"
          ],
          "answer": "The lessons are vague, not maintained and nobody searches them under time pressure",
          "why": "A lesson has to come to the work, not the other way round. Building it into templates works better than looking it up, even with a better search function."
        },
        {
          "kind": "best",
          "q": "After a construction project your team has eighteen lessons on post-its. The firm has a start template, a closing checklist and a monthly knowledge session. What is the best approach?",
          "options": [
            "Put all eighteen in the lessons report, with two sentences of explanation each",
            "Group the eighteen by theme and tell one story per theme in the knowledge session",
            "Pick three, each with an owner and a place in the template or the checklist",
            "Pick six and put the rest in the lessons report, without owners"
          ],
          "answer": "Pick three, each with an owner and a place in the template or the checklist",
          "close": "Pick six and put the rest in the lessons report, without owners",
          "why": "Three lessons that land in the work change more than eighteen that stay in a report. Six lessons without an owner get no further than the report, and every lesson added makes follow-up heavier."
        }
      ],
      "practice": [
        {
          "q": "Which responses to a lesson learned are double-loop learning? Select all that apply.",
          "kind": "all",
          "options": [
            "Request access a week earlier at the next client",
            "Question whether a full value stream map is really needed for a small client with one line",
            "Fix an error in the planning spreadsheet before the steering group sees it",
            "Ask why the firm starts new projects with the same step",
            "Word the kick-off rule on access more neatly"
          ],
          "answers": [
            "Question whether a full value stream map is really needed for a small client with one line",
            "Ask why the firm starts new projects with the same step"
          ],
          "why": "Double-loop learning questions the assumption behind the way of working. The other options only improve the execution."
        },
        {
          "q": "Match each lesson to where it belongs.",
          "kind": "match",
          "pairs": [
            [
              "Request IT access in week 1",
              "A rule in the kick-off template"
            ],
            [
              "Two users in the pilot design",
              "A step in the standard plan"
            ],
            [
              "Three weeks of standstill over a badge",
              "A short story at the next kick-off"
            ],
            [
              "Twelve lessons without an action",
              "The lessons report"
            ]
          ],
          "why": "A lesson that must change behaviour belongs in the template or the plan, a story travels through people and whatever gets no action goes in the report."
        }
      ],
      "situation": {
        "scene": "Your firm holds a monthly knowledge session. Your manager asks you to present the lessons from your project at a grid operator, “ten minutes, with the lessons learned slide”. You know nobody can name last month’s slides any more.",
        "ask": "What do you suggest?",
        "model": "“I’d tell one story in ten minutes, about the three weeks we stalled over a badge, and then make one concrete proposal: a line in the kick-off template. I’ll ask who owns the template and whether we can change it today. And the question of whether we should always start with a full value stream map, I’d like to discuss separately with you.”",
        "rubric": [
          "Chooses a story instead of a list of lessons",
          "Links the lesson to a concrete place in the standard approach with an owner",
          "Takes the hard, double-loop question to the right person"
        ],
        "pushback": {
          "lines": [
            "“Everyone does it with a lessons learned slide. Why would you do it differently?”",
            "“Changing our template is not a junior’s job.”"
          ],
          "model": "“True, and that’s why nobody can name last month’s lessons. A story and one proposal stick better. I won’t change the template myself: I’ll ask the owner whether he wants to. If you tell me who that is, I’ll arrange it after the session.”",
          "rubric": [
            "Acknowledges the firm’s habit",
            "Holds on to a lesson that lands in the work",
            "Respects who owns the template and proposes a step"
          ]
        }
      },
      "sayIt": "Explain to your manager in 60 seconds why lessons belong in the standard approach and not in a folder.",
      "terms": [
        {
          "term": "Lessons report",
          "def": "The report at the end of a project with what it learned and who that is useful for."
        },
        {
          "term": "Knowledge base",
          "def": "A collection of recorded lessons and documents that colleagues can search."
        },
        {
          "term": "Standard approach",
          "def": "The firm’s fixed way of working: templates, checklists and standard plan."
        },
        {
          "term": "Single-loop learning",
          "def": "Improving the execution within the same approach."
        },
        {
          "term": "Double-loop learning",
          "def": "Questioning the assumption behind the approach itself and changing it if needed."
        },
        {
          "term": "Community of practice",
          "def": "Colleagues in the same trade who regularly share experiences and lessons."
        }
      ]
    },
    {
      "id": "pm.close.report",
      "gist": "A closing report is one page with the conclusion first, the result in numbers, the open items and advice for the next step.",
      "title": "Closing report and presentation",
      "pre": [
        {
          "q": "What comes first in a closing presentation for the management team, the group of senior managers who run the company?",
          "options": [
            "The background of the project and the approach chosen",
            "A thank-you to everyone who took part in the project",
            "The planning of the project, phase by phase",
            "The result against the agreed goal, in one sentence"
          ],
          "answer": "The result against the agreed goal, in one sentence",
          "why": "Senior people want the answer first; the rest is support."
        }
      ],
      "parts": [
        {
          "id": "page",
          "title": "The A4 and the appendices",
          "teach": [
            "The closing report: one A4 page, then appendices. The page holds the goal as agreed, the result against it in numbers, what has changed in how people work, what is still open and who owns it, and what you advise as the next step.",
            "Whoever reads only this page must know what the project delivered. An appendix holds the detail, the analyses and data, for whoever wants to check. In DMAIC the closing report tells the story from Define to Control, as an A3 does."
          ],
          "why": [
            "A director reads one page and decides on it. Put everything on it and the message drowns; this way the reader knows what was achieved and what must happen now.",
            "Someone who wants to verify needs the detail to do so. It sits in the appendix, so the A4 stays short and nobody has to take it on authority."
          ],
          "simpler": [
            "Think of the front of a medicine box: what it is, what it does and what to watch for. The full leaflet with all the detail comes with it for whoever wants to read it.",
            "Think of the result of a hospital test. The doctor tells you what came out and what to do now. The full measurement data sits in your file for whoever wants to see it."
          ],
          "example": {
            "kind": "worked",
            "text": "Closing a downtime project at a dairy plant. Your A4: Goal: unplanned downtime, stops nobody had scheduled, on lines 1 to 3 from 15% to under 10% of planned hours. Result: 9% for ten weeks, about 160,000 euro a year in extra output, checked by the controller.\n\nWhat changed: a daily 15-minute stop review led by the shift leads; the top three causes fixed. Open: replace sensor on line 3 (maintenance manager, June). Next step: changeover, converting a line from one product to the next, is now the biggest loss; advice is a focused project, or the team starts itself with the approach they now know.\n\nIn the presentation the production manager tells the result and the daily review; you tell the next step."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "pyramid",
          "title": "Answer first",
          "teach": [
            "Answer first: start with the conclusion. “Cancellations went from 18 to 7%, and the planning teams now run the new check themselves.” Support it afterwards. This is the pyramid principle of Barbara Minto, a former McKinsey consultant: the main message on top, about three supporting points under it, the evidence under those. Use one chart that shows before and after, not twelve.",
            "Tell it as a story: where we stood, what got in the way, what we did, where we are now."
          ],
          "why": [
            "The reader wants to know first what you think and reads on only if they want support. Start with the evidence and they must guess where it is heading.",
            "A story with a beginning, an obstacle and an outcome sticks, because the reader sees cause and effect. With loose facts they must make the link themselves."
          ],
          "simpler": [
            "Think of a newspaper. The headline says what happened, the opening paragraph gives the key facts and the details are at the bottom. Whoever stops after the headline already knows the most important thing.",
            "Think of a holiday story: we wanted to go to the beach, the road was closed, we took the train and got there anyway. You remember that better than a list of places and times."
          ],
          "pictures": [
            {
              "id": "pm.close.report.pyramid",
              "alt": "Tree of the pyramid principle: the main message on top, about three supporting points under it and the evidence under those."
            }
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "next",
          "title": "The advice for afterwards",
          "teach": [
            "Then the next step: clear advice, based on what you saw, not on what you want to sell. “The biggest remaining loss is in material availability; I would tackle that next.” Say what the client can do without you. That makes the advice credible."
          ],
          "why": [
            "Advice that only points to more work for you sounds like selling. If you also say what the client can do without you, they see it comes from what you saw."
          ],
          "simpler": [
            "Think of a painter who says: “The paintwork inside is still fine, only the outside window frames need redoing; you can do that yourself, or I will.” That makes you believe them when they later advise a bigger job."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "room",
          "title": "Presenting and questions",
          "teach": [
            "What experts argue about: a deck, a set of slides, or a written memo? Amazon is known for banning slides in top meetings and starting with a six-page memo that everyone reads in silence; most consultancies live in slides. A common middle: send the A4 two days ahead, then five to eight slides in the room. Typical mistake: 30 analysis slides with the result on slide 27, when the director has already left.",
            "The people side: let the owner at the client present a part, preferably the result and how it now runs. That shows ownership and gives them the credit in front of their bosses. If a director asks something you don’t know, say: “I don’t know exactly; I’ll find out and send it tomorrow.” A sharp question when preparing: “If they remember one sentence, which should it be?”"
          ],
          "why": [
            "A memo forces full sentences and gives everyone the same time to read; slides work faster in a room. Which is better depends on the culture, and that is debated.",
            "An owner who tells the result themselves shows their bosses it is their work, and so it stays theirs. A guess that proves wrong costs trust; honestly saying you will look it up does not."
          ],
          "simpler": [
            "Think of explaining a route: with a written description you read calmly at home, or with a map you point at together. The map is quick, the description more exact.",
            "Think of a master of ceremonies who hands the floor to the best man. The best man gets the credit and everyone sees they belong. If they don’t know an answer, they would rather say they will find out than invent something."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Can you put it all in a deck? Management likes to see the whole story.”",
      "recall": [
        {
          "q": "You write the final report of a project. What must be on the one page?",
          "options": [
            "The project history week by week, so the reader can follow the whole route and check it",
            "Goal, result in numbers, what has changed, open items with owners and the next step",
            "The analyses and charts, so the client sees how much work was done",
            "The conclusion and the saving in euro; the open items and the next step belong in the appendix"
          ],
          "answer": "Goal, result in numbers, what has changed, open items with owners and the next step",
          "why": "This way the reader sees what the project delivered and what happens now. Detail and analyses belong in the appendix, the open items do not."
        },
        {
          "q": "You present the closing to the client’s management team. Why do you let the owner at the client tell the result and the daily way of working?",
          "options": [
            "It saves you preparation time, and the owner gets to practise presenting",
            "It is a fixed rule in the final report that the client presents the result",
            "It shows ownership and gives the owner the credit in front of their bosses",
            "Difficult questions from the management team land with the owner instead of with you"
          ],
          "answer": "It shows ownership and gives the owner the credit in front of their bosses",
          "why": "Visible ownership makes the result stay and builds the relationship."
        },
        {
          "q": "In the final report you write a recommendation for the next step. What makes that recommendation credible?",
          "options": [
            "It names what the client can do without you, based on what you saw",
            "It proposes a follow-on project, so the client knows what the next step is",
            "It stays general, so the recommendation also fits if the next step changes",
            "It is agreed with the sales team, so the quote is already prepared"
          ],
          "answer": "It names what the client can do without you, based on what you saw",
          "why": "Advice that does not only point to more work for you is trusted."
        },
        {
          "q": "A director asks a detail in the closing presentation that you don’t know. What do you do?",
          "options": [
            "Bring your best guess as a fact, so you stay credible in the room",
            "Say it is in the appendix and carry on with your story",
            "Say it is probably fine and let the detail rest for the remainder of the presentation",
            "Say you are not sure and send it the next day"
          ],
          "answer": "Say you are not sure and send it the next day",
          "why": "Honest and reliable beats a confident-sounding wrong answer."
        },
        {
          "q": "You tell the closing to the management as a story. Which structure fits?",
          "options": [
            "Where we stood, what was in the way, what we did, where we are now",
            "What we did, where we stood, what was in the way, where we are now",
            "The analyses first, then the conclusion, then the goal of the project",
            "The plan, the budget and the risks of the project, in that order"
          ],
          "answer": "Where we stood, what was in the way, what we did, where we are now",
          "why": "A story starts at the situation you began with and ends at the result, so the listener sees cause and effect. That sticks better than loose facts."
        }
      ],
      "practice": [
        {
          "q": "Put the layers of the pyramid principle in order from top to bottom.",
          "kind": "order",
          "items": [
            "The main message",
            "About three supporting points",
            "The evidence under those points"
          ],
          "why": "The pyramid starts with the conclusion, gives the support under it and ends with the evidence, so the reader can stop where they know enough."
        },
        {
          "q": "What belongs on the A4 of the closing report? Select all that apply.",
          "kind": "all",
          "options": [
            "The analyses and raw data of the project",
            "The goal as agreed and the result against it in numbers",
            "A week-by-week account of the project",
            "What is still open with owners, and the next step",
            "The slides of the presentation in miniature"
          ],
          "answers": [
            "The goal as agreed and the result against it in numbers",
            "What is still open with owners, and the next step"
          ],
          "why": "The A4 gives whoever reads only this enough to know what the project delivered. Analyses and data belong in an appendix."
        }
      ],
      "situation": {
        "scene": "You’re preparing the closing presentation at a grid operator. Your manager suggests a 30-slide deck with all the analyses, “to show how much work we did”.",
        "ask": "What do you propose instead?",
        "model": "I’d suggest one page with goal, result, what changed, open points and next steps, plus one before-and-after chart, and the analyses in an appendix for whoever wants them. In the room that becomes a handful of slides. The client cares about what changed for them, not how much we worked. And I’d ask the planning manager to present the result herself.",
        "rubric": [
          "Proposes a short, answer-first summary with appendices",
          "Focuses on what changed for the client",
          "Gives the client owner a role in presenting"
        ],
        "pushback": {
          "lines": [
            "“The client paid a lot. They need to see the work, otherwise it looks thin.”",
            "“Put the analyses in an appendix, fine, but a handful of slides isn’t enough for a closing.”"
          ],
          "model": "“They should see the work, I agree. What they’ll remember is the result and what to do next. So: the one page as a handout, five slides in the room, result, cause, what changed, what’s next, and every analysis in an appendix to read later. I’ll show you a draft on Wednesday.”",
          "rubric": [
            "Acknowledges the wish to show the work",
            "Holds to a short presentation aimed at decisions",
            "Proposes a concrete structure and a date for a draft"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds how you build a closing report on one page.",
      "terms": [
        {
          "term": "Closing report",
          "def": "One page with goal, result, what changed, open points and next steps, plus appendices."
        },
        {
          "term": "Answer first",
          "def": "Starting with the conclusion, then supporting it."
        },
        {
          "term": "Pyramid principle",
          "def": "Barbara Minto’s structure: the main message on top, a few supporting points under it, the evidence under those."
        },
        {
          "term": "Appendix",
          "def": "Detail for those who want it, kept out of the main story."
        },
        {
          "term": "Deck",
          "def": "A set of presentation slides; consultants’ everyday word for a presentation."
        }
      ]
    },
    {
      "id": "pm.close.followup",
      "gist": "The next project grows out of this one: stay in touch with planned follow-ups, and help with a problem the client raises themselves.",
      "title": "Follow-up and the next project",
      "pre": [
        {
          "q": "Where do most new consulting projects come from?",
          "options": [
            "Cold calling: phoning and mailing new companies",
            "Quotes for new clients, where the lowest price usually wins",
            "Existing clients, plus the occasional referral from them",
            "Advertisements and articles in trade journals about the firm’s approach"
          ],
          "answer": "Existing clients, plus the occasional referral from them",
          "why": "Trust that you build by delivering is the strongest source of new work. A referral is a client who introduces you to someone else."
        }
      ],
      "parts": [
        {
          "id": "grow",
          "title": "Where the next work begins",
          "teach": [
            "The next project grows out of this one. The open points list, the losses you saw but did not tackle, and the people you worked with: that is where it starts. You do not have to sell; you have to stay in touch and be useful. At most consultancies most work comes from existing clients, plus the occasional referral: a client who introduces you to someone else. Cold calling, phoning strangers, rarely works."
          ],
          "why": [
            "With an existing client you already know the problems and the people, and they know you. That head start of trust you do not have with a stranger."
          ],
          "simpler": [
            "Think of a gardener who has worked next door for years. When the neighbour wants her hedge cut, she calls him, and tells a friend. A stranger at the door does not get that trust."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contact",
          "title": "Staying in touch",
          "teach": [
            "Stay in touch without pushing and without advertising your services. A follow-up is a planned contact after the project, for example at one, three and six months, to check that results hold. Those are natural moments to talk.",
            "In between, send something useful once in a while: a short article that fits their problem, a benchmark (how comparable companies score on the same measure), an introduction to someone who solved something similar. Ask about their next challenge, and listen."
          ],
          "why": [
            "A moment you agreed on is not pushing, because the client expects it. It also lets you see whether results slip, before the client notices.",
            "Sending something useful shows you think along on their problem. A mail about your own services shows you think about yourself."
          ],
          "simpler": [
            "Think of a dentist who books a check-up after the treatment. You know it is coming, so it does not feel like selling, and they catch problems early.",
            "Think of a neighbour who puts a clipping about your type of garden through the letterbox. You notice they thought of you. A leaflet about their own garden centre feels different."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "proposal",
          "title": "When a proposal is help",
          "teach": [
            "Only make a proposal when there is a real problem the client recognises. “At the three-month follow-up you said material shortages are now your biggest headache. Would it help if I sketched how we could look at that?”",
            "A proposal for a problem they named is help; a proposal for a problem you named is selling. If they say no, let it go and stay useful."
          ],
          "why": [
            "A problem the client names themselves is already felt; your proposal then comes as an answer. If you name the problem, you want to sell and they still have to be convinced.",
            "Pushing after a no shows it was about the assignment. Letting go keeps the trust intact, and the conversation can open again later."
          ],
          "simpler": [
            "Think of a neighbour who complains about a leaking gutter. You offer to look at it, and that is help. Call out over her fence that it needs replacing, and it sounds like selling.",
            "Think of a waiter who suggests an extra dessert. If the guest says no, the waiter lets it go and just pours the water. That is how the guest keeps coming back."
          ],
          "example": {
            "kind": "worked",
            "text": "After a planning project at a grid operator you agreed follow-ups at one, three and six months. After one month you check the KPI, the key number the project steered on, with the owner.\n\nIn month two you send the planning manager a short article on material reservations, because she mentioned it in the retro. At three months she says: “Planning runs now, but half of our delay is material.” You ask what she has already tried and whether it would help if you sketched an approach.\n\nShe says yes; a week later you send an outline of one A4. It becomes a project in the next quarter, with her as sponsor."
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "trust",
          "title": "Trust and references",
          "teach": [
            "What experts argue about. The Trusted Advisor (Maister, Green and Galford, 2000) says trust grows from credibility, reliability and closeness, and shrinks through self-interest: visibly thinking of your own sales. Someone trusted like that is a trusted advisor. Others think juniors should simply learn to sell, with targets. Typical mistake: no contact for a year, then calling with a quote. Sharp question at a follow-up: “What could make this result slip again?”",
            "The people side: as a junior, account management, building a lasting relationship with a client beyond one project, may feel awkward. See it as helping someone you know with a problem you understand. Ask for feedback and, if they were happy, for a reference: that you may use their name, or that a new client may call them. If you don’t know whether there is a next project, just ask: “What is on your plate next year?”"
          ],
          "why": [
            "You believe someone you trust because you see it is not about their own gain. Researchers and practitioners differ: some think you simply have to meet targets as well.",
            "An open question with no offer gives the client room to say what is going on. Naming a satisfied client as a reference works because a new client believes someone they know more than a brochure."
          ],
          "simpler": [
            "Think of a family doctor you know. You trust their advice because they explain what they know and say what they don’t, and they do not earn most from it. One unnecessary treatment suggested, and that trust is gone.",
            "Think of a restaurant where you say: “My friends ask where I ate, may I mention you?” The owner then simply asks: “What would you like to taste next time?” Both questions let the other person talk."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Good to hear from you. Actually, there’s something else we’re struggling with.”",
      "recall": [
        {
          "q": "At the follow-up after three months the planning manager says material shortages are now her biggest headache. When is a proposal from you help and not selling?",
          "options": [
            "When you offer the proposal for free, so no invoice is involved",
            "When it concerns a problem she named herself and recognises",
            "When you name a problem she has not yet seen, so you help her along",
            "When you make the proposal after a partner of your firm has approved it"
          ],
          "answer": "When it concerns a problem she named herself and recognises",
          "why": "Proposals for a problem the client recognises are welcome. A problem you named is selling, even if it is free."
        },
        {
          "q": "The project is closed and you want to stay in touch with the client in a natural way. What do you do?",
          "options": [
            "Send a short sales e-mail about your firm’s services now and then, to stay visible",
            "Phone monthly to ask whether there is new work coming up that you can help with",
            "Wait until the client calls you themselves, so you do not seem pushy or needy",
            "Do the agreed follow-ups, plus now and then something useful for their problem"
          ],
          "answer": "Do the agreed follow-ups, plus now and then something useful for their problem",
          "why": "Planned contact moments and relevant help keep the relationship warm. Sales e-mails and calls for work feel like pushing."
        },
        {
          "q": "You close a project and want to know where the next project probably starts. Where do you look?",
          "options": [
            "At the open items, the losses you saw and the people you worked with",
            "At a new marketing campaign of your firm aimed at the same sector of clients",
            "At the client’s annual report and the goals in it",
            "At a tender from another region of the same client"
          ],
          "answer": "At the open items, the losses you saw and the people you worked with",
          "why": "You already know the problems and the people; that is your head start."
        },
        {
          "q": "After closing you don’t know whether the client has a next challenge. What do you do?",
          "options": [
            "Assume the client has no next challenge and let the contact rest",
            "Send a standard quote with your firm’s services",
            "Simply ask: “What is on your plate next year?”, and listen",
            "Ask your manager to phone the client with a proposal for your firm"
          ],
          "answer": "Simply ask: “What is on your plate next year?”, and listen",
          "why": "A simple open question gives the client room to tell you."
        }
      ],
      "practice": [
        {
          "q": "What counts as staying useful to a client after the project? Select all that apply.",
          "kind": "all",
          "options": [
            "Send a short article that fits their problem",
            "Send a standard quote for your next project",
            "Share a benchmark of how comparable companies score",
            "Send a general mail about your firm’s services",
            "Ask about their next challenge and listen",
            "Arrange an introduction to someone who solved something similar"
          ],
          "answers": [
            "Send a short article that fits their problem",
            "Share a benchmark of how comparable companies score",
            "Ask about their next challenge and listen",
            "Arrange an introduction to someone who solved something similar"
          ],
          "why": "Staying useful is help that fits their problem: an article, a benchmark, an introduction and a question with listening. A standard quote or a general mail is selling."
        },
        {
          "q": "Match each situation to what you do.",
          "kind": "match",
          "pairs": [
            [
              "The client names a problem they recognise themselves",
              "A proposal is help"
            ],
            [
              "You are the one who names the problem",
              "A proposal is selling"
            ],
            [
              "The client says no to your proposal",
              "Let it go and stay useful"
            ]
          ],
          "why": "A proposal for a problem the client named is help, for a problem you named it is selling, and after a no you let it go so the trust stays."
        }
      ],
      "situation": {
        "scene": "You’re at the six-month follow-up of a project at a packaging plant. The results have held. The plant manager mentions in passing that a new production line arrives next year and “nobody really knows how we’ll staff it”.",
        "ask": "What do you do?",
        "model": "First acknowledge the results he kept, which is his credit. Then ask about the new line: “That sounds like a big step. What worries you most about it?” Listen, and if he recognises a problem I can help with, offer to sketch an approach on one page, with no obligation. If not, keep in touch and maybe introduce someone who did a similar ramp-up, the months of bringing a new line up to full output.",
        "rubric": [
          "Credits the client for keeping the results",
          "Asks open questions about the new challenge and listens",
          "Offers help only for a problem the client recognises"
        ],
        "pushback": {
          "lines": [
            "“Oh, that’s for HR, not for you. It’s a year away anyway.”",
            "“I mentioned it in passing. Don’t turn it into a sales pitch.”"
          ],
          "model": "“Fair, and I’m not pitching. A year goes fast when you have to staff a new line, and it touches the shift patterns we just set up. Could I send you three questions to think about? If something comes of it, we talk. If not, that’s fine too.”",
          "rubric": [
            "Acknowledges that it was in passing, not a request",
            "Says briefly why it matters for him",
            "Proposes a light, concrete step without pressure"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds how you stay in touch with a client after a project without being pushy.",
      "terms": [
        {
          "term": "Follow-up",
          "def": "A planned contact after the project to check results and stay in touch."
        },
        {
          "term": "Account management",
          "def": "Building a lasting relationship with a client beyond one project."
        },
        {
          "term": "Referral",
          "def": "A client introducing you to someone else who might need help."
        },
        {
          "term": "Benchmark",
          "def": "How comparable companies score on the same measure, used as a reference point."
        },
        {
          "term": "Trusted advisor",
          "def": "A consultant the client calls first with a problem, because trust has outgrown a single project."
        },
        {
          "term": "Reference",
          "def": "A former client who lets you name them, or who talks to a new prospect about your work."
        }
      ]
    },
    {
      "id": "pm.close.evaluation",
      "gist": "Hold an evaluation with the sponsor, ask for the reasons behind the scores and close the loop by saying what you do with the feedback.",
      "title": "The client evaluation",
      "pre": [
        {
          "q": "In the evaluation talk the sponsor gives a 7 on the recommendation question and says the reports were too long. What do you do first?",
          "options": [
            "Explain why the reports were so long, so they understand the context",
            "Ask further: “What would have made it a 9?”, and write down what they say",
            "Say a 7 is a good score and wrap up the conversation",
            "Ask whether the project can be used as a client case, now they are satisfied"
          ],
          "answer": "Ask further: “What would have made it a 9?”, and write down what they say",
          "why": "The why behind a score teaches you more than the score itself. Defending stops the feedback, and the client case comes later in the talk."
        }
      ],
      "parts": [
        {
          "id": "talk",
          "title": "The evaluation conversation",
          "teach": [
            "After closing comes a client evaluation: a conversation of half an hour to three quarters with the sponsor about how the project went. Not about you personally, that is your own reflection, but about what the firm delivered and how.",
            "Four questions are often enough: did we deliver what we agreed? How was the collaboration? What should we do differently next time? Would you recommend us, and why?"
          ],
          "why": [
            "The sponsor paid for the project and saw the outcome. They can say whether the firm delivered what was agreed, which an internal conversation cannot.",
            "Four questions keep the conversation short and honest. More questions turn it into a survey and the sponsor gives polite answers."
          ],
          "simpler": [
            "Think of a photographer who calls the couple after the wedding. The photographer does not ask about their own feelings, but whether the photos are as agreed and how the collaboration went.",
            "Think of a repair technician who phones after a repair and asks a few targeted questions. Filling in a long survey feels like work, so you just say it was fine."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "nps",
          "title": "The Net Promoter Score",
          "teach": [
            "That last question comes from the Net Promoter Score (NPS), made known by Fred Reichheld in the Harvard Business Review (2003). “How likely are you to recommend us, on a scale from 0 to 10?”",
            "Whoever gives 9 or 10 is a promoter; 7 or 8 is passive; 0 to 6 is a detractor. The NPS is the percentage of promoters minus the percentage of detractors, so a number between −100 and +100."
          ],
          "why": [
            "A recommendation says something about what someone would really do: whoever recommends something puts their own name behind it. That is why the NPS asks about behaviour rather than satisfaction, although it is disputed whether that predicts better.",
            "Passives are satisfied but not enthusiastic, and do not simply pass a recommendation on. Only the extremes therefore count in the subtraction of promoters minus detractors."
          ],
          "simpler": [
            "Think of a baker. Someone who says “I always take a loaf for my friends” is a fan. Someone who says “it is fine” is satisfied but does not pass it on. Someone who complains speaks badly of it.",
            "Think of a school that asks parents whether they would recommend it to a friend. Parents who do so enthusiastically and parents who advise against it tell you the most about the school."
          ],
          "pictures": [
            {
              "id": "pm.close.evaluation.nps",
              "alt": "Table of the Net Promoter Score: a 9 or 10 is a promoter, a 7 or 8 passive and 0 to 6 a detractor."
            }
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "limits",
          "title": "What the NPS does not say",
          "teach": [
            "Reichheld called it “the one number you need to grow”. Keiningham and colleagues (2007) could not confirm in Norwegian data that the NPS predicts growth better than other measures of customer satisfaction. For a consultancy with twenty clients a year the number is also very unstable: one client more or less shifts it a lot. The why behind a score teaches you more than the score itself."
          ],
          "why": [
            "With few answers chance decides a lot: one client more or less shifts the number. The reasons behind the scores tell you what to change, and the predictive power is debated too."
          ],
          "simpler": [
            "Think of a restaurant with few tables. One table that complains changes the average grade a lot. What that table said about the soup helps the cook more than the average."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loop",
          "title": "Closing the loop, case study",
          "teach": [
            "Close the loop: tell the client what you do with their feedback. “You said our reports were too long; from now on you get one A4.” That builds more trust than the conversation itself. Also ask whether you may use the project as a client case study: a short story of the problem, the approach and the result, for your website or for other clients. Agree whether the name may appear, let the client approve the text, and put that in writing.",
            "What experts argue about: a fixed scale makes clients comparable, open questions give more usable answers. Many firms do both: one score and three open questions. Typical mistake: the evaluation becomes a sales call. Keep the two apart; if the client brings up a next problem themselves, plan a separate conversation for it. A sharp question in the evaluation: “What would have made a 7 a 9?”"
          ],
          "why": [
            "A client who sees that their feedback leads to something gives more next time. A case study involves the client’s name and results, so you need permission and an approved text.",
            "A score makes clients comparable, open questions show why. Selling in the evaluation makes the feedback less honest, because the client feels they now have to buy something."
          ],
          "simpler": [
            "Think of a hotel that says: “You said breakfast started too late; from tomorrow it is ready earlier.” That guest comes back. A hotel that says nothing back gets no honest opinion next time.",
            "Think of a happy client who says you may tell their story. You send them the text; they can change it before it goes online. A shop that just puts a client’s name on its front gets into trouble."
          ],
          "example": {
            "kind": "faded",
            "text": "After a 5S project at a plastics processor, in which every tool got a fixed place, a partner of your firm phones the plant manager for a half-hour evaluation. On the recommendation question the plant manager gives a 7 and says: “The result is good, but your reports were long and I had to keep chasing the planning.”\n\nThe firm also wants to put the project on the website as a client case.",
            "ask": "How does the partner continue the conversation, and what happens afterwards?",
            "reveal": "A 7 is passive, not a promoter. The partner asks further: “What would have made it a 9?” and “Where did you have to chase the planning?” They defend nothing and write it down.\n\nThen they ask whether the project may be a client case, with or without the name, and promise to send the text for approval first. After the conversation: the firm decides on one A4 per steering group and a fixed planning update. The partner mails the plant manager what happens with their feedback."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “An evaluation form? I’ve had four already this month.”",
      "recall": [
        {
          "q": "Twenty client contacts answer the recommendation question. Nine give a 9 or 10, six a 7 or 8, and five a 6 or lower. What is the Net Promoter Score?",
          "number": 20,
          "tolerance": 0.5,
          "unit": "",
          "why": "Promoters: 9 / 20 = 45%. Detractors: 5 / 20 = 25%. NPS: 45 − 25. The passives do not count in the subtraction.",
          "hint": "Work out what percentage are promoters and what percentage are detractors, and subtract."
        },
        {
          "q": "A sponsor gives an 8 on the recommendation question and says the project went well. How do they count in the Net Promoter Score?",
          "options": [
            "As a promoter, because an 8 is well above pass and so a positive recommendation",
            "As a detractor, because an 8 is lower than the 9 that the NPS counts as a recommendation",
            "As passive: they count in the number of answers, but not in the subtraction",
            "Not counted, because the NPS looks at the extremes of the scale and not at the middle"
          ],
          "answer": "As passive: they count in the number of answers, but not in the subtraction",
          "why": "An 8 is passive: satisfied, but not enthusiastic. Passives count in the total and not in the subtraction of promoters minus detractors."
        },
        {
          "q": "Your firm has twelve client evaluations this year. The partners want to compare the NPS with last year. Where do you get the most from?",
          "options": [
            "From the reasons behind the scores, because a number from twelve answers swings by chance",
            "From the NPS to one decimal, because that makes clients comparable with one another",
            "From the shift against last year, because it shows the direction of satisfaction",
            "From the lowest score of the year, because that holds the biggest chance to improve"
          ],
          "answer": "From the reasons behind the scores, because a number from twelve answers swings by chance",
          "why": "With twelve answers the number swings a lot by chance: one client more or less shifts it. The reasons tell you what to change."
        },
        {
          "q": "You want to put the project on the website as a client case, with the client’s name. What do you arrange?",
          "options": [
            "Nothing: the result belongs to the firm, so the client does not need to sign",
            "A verbal agreement from the project manager at the client, recorded in a conversation note",
            "Leave the name out; then no permission is needed any more",
            "Written permission, and the client approves the text"
          ],
          "answer": "Written permission, and the client approves the text",
          "why": "Client data and results are often confidential. Written permission and an approved text prevent problems."
        },
        {
          "q": "The sponsor asks what the client evaluation is actually about. What do you answer?",
          "options": [
            "About what the firm delivered and how the collaboration went",
            "About your personal performance during the project",
            "About the next assignment and what it should cost",
            "About the firm’s internal agreements with the client"
          ],
          "answer": "About what the firm delivered and how the collaboration went",
          "why": "Your own performance is your reflection. The evaluation is about what the firm delivered and how, and a next assignment is a different conversation."
        }
      ],
      "practice": [
        {
          "q": "Match each score on the recommendation question to the group.",
          "kind": "match",
          "pairs": [
            [
              "9 or 10",
              "Promoter"
            ],
            [
              "7 or 8",
              "Passive"
            ],
            [
              "0 to 6",
              "Detractor"
            ]
          ],
          "why": "A 9 or 10 counts as a promoter, a 7 or 8 as passive and a 6 or lower as a detractor. Only promoters and detractors go into the subtraction."
        },
        {
          "q": "The project becomes a client case on the website. What do you arrange? Select all that apply.",
          "kind": "all",
          "options": [
            "Publish the story without consulting, because the result belongs to the firm",
            "Ask for written permission",
            "Let the client approve the text",
            "Leave out the name and then stop asking for permission",
            "Tell the client what you do with their feedback"
          ],
          "answers": [
            "Ask for written permission",
            "Let the client approve the text",
            "Tell the client what you do with their feedback"
          ],
          "why": "A client’s results are often confidential, so you need written permission and an approved text. Feeding back what you do with their feedback closes the loop."
        }
      ],
      "situation": {
        "scene": "A week after closing at a metal company, your manager wants you to call the sponsor “for a quick evaluation, and ask straight away whether there is follow-on work”.",
        "ask": "What do you suggest?",
        "model": "“An evaluation seems very useful, but I wouldn’t do it myself: the sponsor is mostly polite to me. Could you call him, with the four questions and the recommendation question? And I’d keep follow-on work out of it. If he raises it himself, we plan a separate conversation. Otherwise the evaluation feels like a sales pitch.”",
        "rubric": [
          "Proposes that someone other than the project manager does the evaluation",
          "Names a short, fixed set of questions",
          "Keeps evaluation and sales separate"
        ],
        "pushback": {
          "lines": [
            "“You know him best. If I call, I’ll get a standard answer.”",
            "“It’s a waste to call him and not ask about follow-on work.”"
          ],
          "model": "“Precisely because he knows me, he spares me. With you he’ll say sooner what could have been better, and that’s what we want to hear. And if we ask for work now, every answer gets careful. A good evaluation is the best opening for follow-on work; if he raises it, I’ll pick it up at once.”",
          "rubric": [
            "Acknowledges that the project manager knows the sponsor best",
            "Holds on to an independent evaluation without selling",
            "Shows how follow-on work can still come up"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds how to hold a client evaluation and what the NPS can and cannot tell you.",
      "terms": [
        {
          "term": "Client evaluation",
          "def": "A conversation with the sponsor after closing about what the firm delivered and how the collaboration went."
        },
        {
          "term": "Net Promoter Score",
          "def": "The percentage of clients giving 9 or 10 on the recommendation question, minus the percentage giving 0 to 6."
        },
        {
          "term": "Promoter",
          "def": "Someone who gives 9 or 10 on the recommendation question."
        },
        {
          "term": "Detractor",
          "def": "Someone who gives 0 to 6 on the recommendation question."
        },
        {
          "term": "Client case study",
          "def": "A short story of a project’s problem, approach and result, with the client’s permission."
        }
      ]
    },
    {
      "id": "pm.close.exit",
      "gist": "Leave without dependency: build the client's own capability, taper off your presence, and be open about any conflict of interest in a follow-up.",
      "title": "Leaving without dependency",
      "pre": [
        {
          "q": "A client wants you to solve the problem and deliver a report; you want their own planners to manage it after you leave. Which approach does Schein call process consultation?",
          "options": [
            "You solve the problem and deliver a report with recommendations",
            "You stay present and lead the work yourself until the result is confirmed",
            "You bring in a fixed method that you also use at other clients",
            "You help the planners see their own problem and solve it themselves"
          ],
          "answer": "You help the planners see their own problem and solve it themselves",
          "why": "In process consultation the client builds the capability themselves. After the project they can carry on without the adviser."
        }
      ],
      "parts": [
        {
          "id": "choice",
          "title": "Extend, recycle or stop",
          "teach": [
            "Peter Block describes five phases of a consulting assignment in Flawless Consulting (first edition 1981). The last is called extension, recycle or termination. Extension is carrying on with the same assignment, recycle is a new assignment with a new goal, termination is saying goodbye. Choose consciously there, instead of letting the project simmer on.",
            "The test is simple: can the client do it without you? Then the line is ready to take the work over. Here it is about your own exit as an adviser."
          ],
          "why": [
            "An assignment nobody closes keeps running without a goal and costs the client money. Choosing forces you to say what the next period must deliver.",
            "If the client can do it without you, the capability sits with them. If they cannot, they stay dependent on you."
          ],
          "simpler": [
            "Think of a summer rental contract that ends. You can extend, sign a new contract for another house, or hand back the key. Let it run on silently and nobody remembers what the agreement was.",
            "Think of a swimming teacher who asks whether the child swims without them. If the child can, the lesson is done; if not, there is still work."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "process",
          "title": "Process advice and knowledge transfer",
          "teach": [
            "Edgar Schein distinguished in Process Consultation (1969) between the expert who solves the problem for the client and process consultation: helping the client see and solve their own problem. With the second, more is left behind when you go.",
            "Knowledge transfer is then not a side issue but a goal: who can do the analysis after you, lead the meeting, adjust the standard?"
          ],
          "why": [
            "An expert who solves the problem takes the capability along on leaving. Helping the client see it themselves leaves the skill behind.",
            "Without someone to take over, the work collapses when you leave. So for every task you ask: who can do this after me?"
          ],
          "simpler": [
            "Think of a bike mechanic who patches a tyre for a child or who shows how to do it yourself. The second makes sure the child fixes the next puncture alone.",
            "Think of an air traffic controller who trains a colleague before going on holiday. The steps are written down and shown, so the colleague can run the shift alone. That way the work carries on when the controller is away."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "dependency",
          "title": "Recognising dependency",
          "teach": [
            "Dependency is the opposite: the work only runs when you are there. Signs: the daily meeting drops when you are ill, the client calls you instead of their own owner, nobody else understands the spreadsheet.",
            "Mariana Mazzucato and Rosie Collington argue in The Big Con (2023) that leaning on consultancies for long can cost organisations knowledge. Consultancies dispute that picture, but the question is a fair one."
          ],
          "why": [
            "If the work only runs with you, the client has not taken over the capability. You see it in what happens when you are away for a day.",
            "Whoever leans on a firm for long learns to do less themselves. The debate is whether that happens often, because firms and critics cite different examples."
          ],
          "simpler": [
            "Think of a bakery where only the owner can make the dough. When they are ill, the work stands still. That is a sign the skill was not shared.",
            "Think of a household that keeps calling the neighbour for every job. After a few years nobody in the house knows how the tap works."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "conflict",
          "title": "Conflict of interest",
          "teach": [
            "A conflict of interest lurks when you advise a follow-up project that you would carry out yourself. That is allowed, but be open: name it, and also give the option that the client does it themselves or asks another firm."
          ],
          "why": [
            "The client knows you earn from a follow-up project. By naming it and giving alternatives you show your advice is not steered by that interest."
          ],
          "simpler": [
            "Think of an estate agent who recommends a house they are also selling. If they say so and also name other houses, you can weigh their advice better."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "extend",
          "title": "Extension and phasing out",
          "teach": [
            "If a request to extend comes, first ask what would go wrong without you. Often a phase-out is better: be present less every few weeks, for example half the days each time, until the owner does it alone, in steps and with an agreed success criterion.",
            "What experts argue about: is long-term support bad? Some say coaching over a year can really add value, if the client’s capability visibly grows. Others see every extension as a sign the handover failed. Say goodbye properly: thank the team, leave your contact details, and say when the agreed follow-up is. A sharp question to yourself: “What happens if I don’t come tomorrow?”"
          ],
          "why": [
            "What goes wrong without you shows where the client is not yet independent. Phasing out in steps gives the owner time to practise while you can still adjust.",
            "Coaching can make capability visibly grow, but the same extension can also be a sign the handover did not work. Which of the two it is differs per case."
          ],
          "simpler": [
            "Think of a driving instructor who first sits next to you, then in the back and then stays home. That way you practise with help nearby until you can do it alone.",
            "Think of a parent who gradually lets a child cycle to school alone. At first behind them, then a little ahead, until the child goes alone. If they still ride along every year, that says something about the handover."
          ],
          "example": {
            "kind": "faded",
            "text": "At a dairy plant the project has been closed. The sponsor asks you to stay three months, three days a week, “to keep an eye on things”. In practice you still lead the daily stop meeting, in which the team discusses yesterday’s stops; the production manager joins but says little. Your firm would like the extension.",
            "ask": "What do you propose to the sponsor?",
            "reveal": "First ask what, according to them, goes wrong without you. The honest answer: the stop meeting would collapse, and that is a sign of dependency.\n\nProposal: a six-week phase-out instead of three months. In weeks 1 and 2 the production manager leads the meeting and you sit beside them; in weeks 3 to 6 you come one day a week; after that only the agreed follow-up. Success is: the meeting runs for two weeks without you. You add that this is less revenue for the firm, and that you advise it anyway."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “Can’t you just stay a few more months? Then we know for sure it’s going well.”",
      "recall": [
        {
          "q": "You have been leading the daily stop meeting at a client for six weeks. Which sign points to the work depending on you as the adviser?",
          "options": [
            "The client asks critical questions about the daily planning and your approach",
            "The daily meeting falls over when you are not there for a day",
            "The client wants a final report with the analyses attached",
            "The sponsor wants a follow-up three months after closing"
          ],
          "answer": "The daily meeting falls over when you are not there for a day",
          "why": "If the work only runs with you there, the capability has not landed at the client. Critical questions, a report and a follow-up are just normal client behaviour."
        },
        {
          "q": "You advise a follow-on project that your firm would deliver. How do you handle the conflict of interest?",
          "options": [
            "Don’t mention it, because the client knows you earn from it anyway",
            "Let a colleague give the advice instead, so the client does not hear it from you directly",
            "Mention it and also give the options that the client does it themselves or asks another firm",
            "Give a discount on the follow-on project, so your interest and the client’s are in balance"
          ],
          "answer": "Mention it and also give the options that the client does it themselves or asks another firm",
          "why": "Openness and real alternatives make your advice credible, even if it means more work for you."
        },
        {
          "q": "A client asks whether you will stay now the project is closed. For the last phase of a consulting assignment Block names three choices. Which three does he put to you?",
          "options": [
            "Extension, recycle or termination",
            "Handover, tapering off or referral",
            "Extension, tapering off or referral",
            "Termination, evaluation or recycle"
          ],
          "answer": "Extension, recycle or termination",
          "why": "Block wants you to make that choice consciously, together with the client, instead of letting the project run on."
        },
        {
          "q": "You are at a client three days a week. You agree a phase-out: every four weeks you halve your presence, until you are below half a day a week and only do the follow-ups. After how many four-week periods is that?",
          "number": 3,
          "tolerance": 0.1,
          "unit": "periods",
          "why": "3 → 1.5 → 0.75 → 0.375 days a week. Only after the third halving are you below half a day.",
          "hint": "Keep halving the three days and count how often until you are below half a day."
        },
        {
          "q": "Your work with the client is coming to an end and you do not want to leave a dependency behind. Which question do you ask for each task you do now?",
          "options": [
            "Who can do this after me, and what do they need to be able to do it?",
            "How do I record this so the client can call me if something goes wrong?",
            "Which task do I keep myself the longest, so the quality is safeguarded?",
            "Which task do I hand to a colleague at my firm?"
          ],
          "answer": "Who can do this after me, and what do they need to be able to do it?",
          "why": "Knowledge transfer is a goal: asking for each task who can do it after you leaves the capability with the client. The other questions keep the work with you or your firm."
        }
      ],
      "practice": [
        {
          "q": "Which signs point to dependency on you as an adviser? Select all that apply.",
          "kind": "all",
          "options": [
            "The client asks critical questions about your approach",
            "The daily meeting drops when you are ill",
            "Nobody else understands the spreadsheet",
            "The sponsor wants a follow-up three months later",
            "The client calls you instead of their own owner"
          ],
          "answers": [
            "The daily meeting drops when you are ill",
            "Nobody else understands the spreadsheet",
            "The client calls you instead of their own owner"
          ],
          "why": "Signs of dependency are that the work only runs with you. Critical questions and a follow-up are just good client behaviour."
        },
        {
          "q": "Match each choice to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Extension",
              "Carrying on with the same assignment"
            ],
            [
              "Recycle",
              "A new assignment with a new goal"
            ],
            [
              "Termination",
              "Saying goodbye and letting the client work independently"
            ]
          ],
          "why": "Extension is carrying on with the same assignment, recycle a new assignment with a new goal and termination is saying goodbye."
        }
      ],
      "situation": {
        "scene": "Last week at a metalworking company. The plant manager says: “Honestly, I don’t know if we’ll manage without you. Couldn’t you join us, or stay on as a permanent adviser?” You still lead the weekly meeting.",
        "ask": "What do you say?",
        "model": "“Thank you, I appreciate that. But if it only runs with me there, my work isn’t done yet. I suggest the production lead runs the weekly meeting for the next four weeks with me beside him, and after that I only come to the follow-ups. If it still doesn’t run then, we look together at what is really needed.”",
        "rubric": [
          "Thanks him for the compliment without accepting the offer",
          "Names the dependency as something to be solved",
          "Proposes a concrete phase-out with an owner at the client"
        ],
        "pushback": {
          "lines": [
            "“The production lead doesn’t have the overview for that. With you it just works.”",
            "“Your firm earns from it, doesn’t it? Why would you say no?”"
          ],
          "model": "“He gets the overview precisely by doing it, with me beside him. And yes, my firm earns from it, which is why I’m saying it honestly: my staying costs you money and solves nothing. If he really gets stuck after four weeks, we look at what he’s missing. Shall we start on Monday?”",
          "rubric": [
            "Acknowledges the doubt about the production lead",
            "Is open about the firm’s own interest",
            "Holds on to the phase-out with a concrete start"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds how to leave as an adviser without the client staying dependent on you.",
      "terms": [
        {
          "term": "Process consultation",
          "def": "Advising by helping the client see and solve their own problem, so they can do it themselves afterwards."
        },
        {
          "term": "Knowledge transfer",
          "def": "Making sure people at the client can do the analysis, the meeting and the standard themselves."
        },
        {
          "term": "Dependency",
          "def": "A situation in which the work only runs when the adviser is there."
        },
        {
          "term": "Conflict of interest",
          "def": "A situation in which your own interest, such as follow-on work, can colour your advice."
        },
        {
          "term": "Phase-out",
          "def": "Being present less and less, step by step, until the owner does the work alone."
        }
      ]
    }
  ]
};
