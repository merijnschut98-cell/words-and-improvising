// Test bank eng.industry40 (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      "id": "b1",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Validity: does each value fit the agreed format and range?"
      },
      "kind": "match",
      "q": "Match each situation with the data quality dimension it breaks.",
      "pairs": [
        [
          "A weight field in a goods-receipt file holds the text ‘n/a’ where a number is expected",
          "Validity"
        ],
        [
          "The same customer complaint was keyed in twice, by sales and by service, under two ticket numbers",
          "Uniqueness"
        ],
        [
          "The lab’s hardness result reaches the system the morning after the batch has shipped",
          "Timeliness"
        ],
        [
          "A tank level reads 40 in the control system and 55 in the report built on that same tank",
          "Consistency"
        ]
      ],
      "why": "Text where a number belongs breaks the agreed format: validity. One complaint stored twice breaks uniqueness. A result that arrives after the decision was taken is a timeliness problem. Two systems that disagree about the same fact are inconsistent, even when one of them is right."
    },
    {
      "id": "b2",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "The same stop log can be good enough for a monthly Pareto chart and too poor for a live screen."
      },
      "kind": "mc",
      "q": "A paint plant’s mixing log reaches the database four hours after each batch. For which use is that delay a data quality problem?",
      "options": [
        "Working out the yearly energy use per tonne of paint",
        "Comparing this quarter’s cleaning cycles with the same quarter last year",
        "Deciding straight after a batch whether it may go to the filling line",
        "Finding out which solvent supplier led to the most blocked batches last year"
      ],
      "answer": "Deciding straight after a batch whether it may go to the filling line",
      "why": "Data quality means fit for the use. A four-hour delay does not matter for a yearly or quarterly analysis, but it is too late for a release decision that is taken straight after the batch."
    },
    {
      "id": "b3",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Older machines often speak only Modbus, a simple protocol from the 1970s, or a proprietary one."
      },
      "kind": "mc",
      "q": "A 1998 filler and a 2022 labeller both feed a new data platform. The labeller offers OPC UA; the filler speaks only Modbus. What extra work does the filler need?",
      "options": [
        "A second edge gateway is needed, because one gateway cannot read two different protocols",
        "Someone must document what each register means: its name, unit and scaling factor",
        "The values must be keyed in by hand, because Modbus cannot be read automatically",
        "The values must be sampled ten times faster, to make up for the simpler protocol"
      ],
      "answer": "Someone must document what each register means: its name, unit and scaling factor",
      "why": "Modbus delivers bare register values: a 1450 says nothing without a name, a unit and a scaling factor, whereas OPC UA carries those along. One edge gateway can read both protocols, Modbus can be read automatically, and the sampling rate depends on the signal, not on the protocol."
    },
    {
      "id": "b4",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Then comes contextualisation: adding which order, product and shift was running, because a stream of tag values, the named data points in a PLC, means nothing without it."
      },
      "kind": "best",
      "q": "The historian of a packing line holds 40 time-stamped tags: speeds, temperatures and counters, but nothing says which film was loaded. A quality engineer asks whether Tuesday’s high scrap came from the new film supplier. What is the best next step?",
      "options": [
        "Ask the supplier for its own quality data on the delivered film lot",
        "Record which film lot was on the line in each time window and link that to the tag data",
        "Build a model on the 40 tags that predicts scrap and see which tag weighs most",
        "Clean all tags first: clock offsets and units must be right before anything is compared"
      ],
      "answer": "Record which film lot was on the line in each time window and link that to the tag data",
      "close": "Ask the supplier for its own quality data on the delivered film lot",
      "why": "A stream of tag values means little without context. Linking every time window to the film lot that was running turns it into data that can compare the new supplier with the old one. The supplier’s data, a model or more cleaning do not tell you which film was running when."
    },
    {
      "id": "b5",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Sample too slowly and short stops disappear; sample everything too fast and storage fills with noise."
      },
      "kind": "mc",
      "q": "A gateway reads the state of a capping machine once a minute. The machine stops for 20 to 40 seconds several times an hour, and operators say the line runs far worse than the 98% availability in the data. What is the most likely cause?",
      "options": [
        "The machine’s clock runs ahead of the gateway’s clock, which shortens every stop",
        "Operators have not entered reason codes for the short stops, so the system leaves them out",
        "The gateway buffers data when the network drops and loses part of it",
        "Most stops start and end between two readings, so they never reach the data"
      ],
      "answer": "Most stops start and end between two readings, so they never reach the data",
      "why": "Reading once a minute can miss any stop that is shorter than a minute. Capturing the state as an event, at the moment it changes, records every stop however short. A clock offset shifts times but removes no stops, missing reason codes do not remove stops from machine data, and a buffer only matters when the network drops."
    },
    {
      "id": "b6",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "That makes master data the first place to look when a KPI seems too good or too bad."
      },
      "kind": "all",
      "q": "After a new bottling product is released in the MES, the output per hour of line 2 jumps by 30% within a week, while the pallets leaving the line are the same as before. Which checks make sense? Select all that apply.",
      "options": [
        "Check the number of bottles per cycle in the routing of the new product",
        "Take the new level as the baseline, since the MES is the leading system",
        "Check whether the product data count the new product in bottles while the old products were counted in cases",
        "Extend the list of reason codes so that the stops are explained better",
        "Compare the MES count for the week with the pallets that left the line",
        "Have operators count the output by hand at the end of their shift from now on"
      ],
      "answers": [
        "Check the number of bottles per cycle in the routing of the new product",
        "Check whether the product data count the new product in bottles while the old products were counted in cases",
        "Compare the MES count for the week with the pallets that left the line"
      ],
      "why": "Output that rises in the system while the pallets stay the same points at settings, not at the line. The bottles per cycle and the unit of measure in the product data decide how a machine signal becomes a count, and the pallets show what really came out. Taking the new level as the baseline accepts the error, a faster counter does not repair a wrong conversion, and counting by hand replaces the fault with work."
    },
    {
      "id": "b7",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Many MES projects stall because it is cleaned up too late, or because operators get extra typing and nothing back."
      },
      "kind": "best",
      "q": "A plant introduces about four new products a month. In its MES, a planner enters the routing and cycle time of a new product after the first run, once the figures look strange. Which change is best?",
      "options": [
        "Let operators change the cycle time on the terminal whenever they think it is wrong or too slow",
        "Hire another analyst who corrects the cycle times of the new products at the end of the month",
        "Require a complete routing and an agreed ideal cycle time, with an owner, before the first order is released",
        "Hide the OEE of new products from the management reports during their first month, until the figures have settled"
      ],
      "answer": "Require a complete routing and an agreed ideal cycle time, with an owner, before the first order is released",
      "close": "Hire another analyst who corrects the cycle times of the new products at the end of the month",
      "why": "A wrong master-data value spreads into every report that uses it, so the check belongs before the first order, where the error is cheap, and with an owner who answers for it. Correcting at month-end is too late, free changes at the terminal create new unowned values, and hiding the figures hides the problem."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceability, or genealogy, links which raw-material lots (batches) went into which finished lots or serial numbers, backwards and forwards."
      },
      "kind": "order",
      "q": "A customer returns a gearbox with serial number 88213 and a cracked housing. You want to know which other customers received housings from the same resin lot. Put the steps in the right order.",
      "items": [
        "Look up which resin lot went into the housing of serial 88213",
        "List the other finished lots and serial numbers made from that resin lot",
        "Check which of those have already been shipped, and to whom",
        "Inform those customers and agree what to do with the affected units"
      ],
      "why": "Genealogy runs backwards first, from the finished unit to the raw-material lot, and then forwards, from that lot to every other finished lot it went into. Only then can you see what has left the plant and who has it."
    },
    {
      "id": "b9",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "A freshness check (has this tag changed in the last hour?) and a volume check (did tonight’s load bring the usual number of rows?) catch what range rules miss."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "The nightly load of the weighing stations normally brings about 48,000 rows. Last night the job stopped halfway and loaded 21,000 rows. Every row is valid and unique, and the newest row is from 03:10 this morning. A range rule passes the load; a ___ check would flag it.",
      "accept": [
        "volume"
      ],
      "choices": [
        "volume",
        "freshness",
        "format",
        "uniqueness"
      ],
      "why": "A load that stopped halfway can still hold only valid, unique and recent values, so range rules pass it. A volume check compares the row count with the usual number and flags the gap. A freshness check asks whether data have changed recently, which they have, a format check looks at how a value is written, and a uniqueness check looks for duplicates."
    },
    {
      "id": "b10",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Fix at the source, not in the report."
      },
      "kind": "all",
      "q": "A data quality scorecard shows that the rule ‘every finished pallet carries a lot number from the MES’ fell from 99% to 91% on line 2 within three weeks. Which responses fit managing data quality, and not just cleaning the report? Select all that apply.",
      "options": [
        "Add a step to the Power BI report that drops the pallets without a lot number",
        "Check what changed on line 2 around the time the pass rate began to fall, such as a new scanner, label or pallet type",
        "Lower the rule’s threshold to 90% so that it passes again",
        "Look at whether the missing lot numbers cluster in one shift, one product or one scan station",
        "Let the quality team add the missing lot numbers from the paperwork once a week",
        "Warn the people who rely on lot numbers, such as for recalls, that the pass rate has dropped"
      ],
      "answers": [
        "Check what changed on line 2 around the time the pass rate began to fall, such as a new scanner, label or pallet type",
        "Look at whether the missing lot numbers cluster in one shift, one product or one scan station",
        "Warn the people who rely on lot numbers, such as for recalls, that the pass rate has dropped"
      ],
      "why": "Managing data quality means finding out why the records are made wrong: what changed around the start of the drop, and whether the missing numbers cluster, point at the cause so it can be fixed at the source. The people who use lot numbers need to know how far to trust them in the meantime. Dropping the pallets in the report, lowering the threshold or adding numbers by hand hides the fall instead of stopping it."
    },
    // ---- dashboards: dashboards and visual management ----
    {
      "id": "b11",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "In practice: a simple bar or line with the target as a thin line beats a gauge, which uses a lot of space for one number."
      },
      "kind": "best",
      "q": "The quality team wants to show daily first-pass yield for the past eight weeks against a target of 96%. Which display is best?",
      "options": [
        "A table of the 56 daily values, with the days below target marked in red",
        "A gauge with today’s value and a green, yellow and red band around the target",
        "A 3D column chart with one column per day and a shaded background per week",
        "A line chart of the daily values with the 96% target as a reference line"
      ],
      "answer": "A line chart of the daily values with the 96% target as a reference line",
      "close": "A gauge with today’s value and a green, yellow and red band around the target",
      "why": "A simple line with a thin target line shows the level, the trend and the gap to target at a glance. A gauge shows one value in a lot of space and no trend, 3D and shading add ink without data, and a table makes the reader do the work of seeing the pattern."
    },
    {
      "id": "b12",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "A leading indicator moves before the result does, such as the share of changeovers done to the standard, or the number of open maintenance actions."
      },
      "kind": "all",
      "q": "A plant wants figures that warn about late deliveries before they happen. Which of these are leading indicators? Select all that apply.",
      "options": [
        "The percentage of orders delivered on time last month",
        "The share of orders released to the line with their materials in stock",
        "The number of customer complaints about late deliveries this quarter",
        "The number of purchase order lines for the coming week that are already overdue at the supplier",
        "The average lead time of the orders delivered last week"
      ],
      "answers": [
        "The share of orders released to the line with their materials in stock",
        "The number of purchase order lines for the coming week that are already overdue at the supplier"
      ],
      "why": "A leading indicator moves before the result does. Orders released without their materials, and purchase lines already overdue at the supplier, will cause late deliveries unless someone acts now. The on-time percentage, the complaints and the lead time of delivered orders report what has already happened."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "And it is for monitoring, not for digging; digging belongs in a separate report."
      },
      "kind": "all",
      "q": "A 15-minute morning meeting decides which orders to expedite and where to move people. The dashboard for that meeting has room for a handful of numbers. Which requests belong on it? Select all that apply.",
      "options": [
        "First-pass yield per line for yesterday, against its target, with the trend of recent weeks",
        "A detailed report of the stop reasons per machine over the past twelve months",
        "A filter panel on the dashboard for picking any machine, product and period",
        "The number of orders at risk of missing their ship date, by customer",
        "The list of open maintenance work orders with their parts lists",
        "Supplier deliveries due in the next two days that have not arrived yet"
      ],
      "answers": [
        "First-pass yield per line for yesterday, against its target, with the trend of recent weeks",
        "The number of orders at risk of missing their ship date, by customer",
        "Supplier deliveries due in the next two days that have not arrived yet"
      ],
      "why": "The meeting has one purpose, deciding what to expedite today, and a dashboard is for monitoring the few numbers that support that decision. Digging belongs in a separate report: stop reasons over a year, a panel to explore with, and maintenance detail serve other decisions."
    },
    {
      "id": "b14",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "Data from servers inside the plant pass through an on-premises data gateway."
      },
      "kind": "mc",
      "q": "An analyst publishes a report to the Power BI service. It works on his laptop, but the scheduled refresh fails every morning, because the data sit on a SQL server inside the plant. What is missing?",
      "options": [
        "An on-premises data gateway between the service and the plant server",
        "A Premium licence, because a Pro workspace cannot refresh data from a SQL server",
        "A calculated column that fetches the data from the plant server",
        "A star schema, because a refresh needs a fact table and dimension tables"
      ],
      "answer": "An on-premises data gateway between the service and the plant server",
      "why": "The service runs in the cloud and cannot reach a server inside the plant by itself; the gateway is the controlled route in. The licence only sets how many refreshes a day are allowed, a calculated column works on data that are already loaded, and a star schema is about model design, not about connecting."
    },
    {
      "id": "b15",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "IT fundamentals (eng.itbasics) explains the star schema and why careless joins double-count."
      },
      "kind": "mc",
      "q": "An analyst joins the stop table to the order table in the model, and the join gives each stop one row per order line. The downtime hours in the report are now 1.8 times the MES total. Where should he look first?",
      "options": [
        "At the refresh schedule: the report shows a mix of old and new data",
        "At the report page: the chart type decides how hours are added up",
        "At the relationship between the two tables: a stop now appears several times",
        "At the licence: a Pro workspace adds up hours differently from a Premium one"
      ],
      "answer": "At the relationship between the two tables: a stop now appears several times",
      "why": "A join that repeats a stop for each order line makes its hours count several times. That is a modelling error in the second layer, which a clean star schema avoids. The chart type, the refresh time and the licence do not multiply hours."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Many Lean plants run tiered meetings: tier 1 at the line at the start of each shift, tier 2 for the department, tier 3 for the plant, each passing up the problems it cannot solve."
      },
      "kind": "best",
      "q": "At the tier 1 board of line 5 the team has been behind plan three days in a row, because a purchased component keeps arriving late, which the team cannot influence. What is the best next step in a tiered meeting system?",
      "options": [
        "Pass the problem up to the tier 2 meeting, which can act on supply",
        "Wait for the tier 3 plant meeting, which looks at trends over weeks",
        "Replace the hour-by-hour chart on the line screen by a weekly Pareto chart",
        "Keep it on the tier 1 board until the team has solved it by itself"
      ],
      "answer": "Pass the problem up to the tier 2 meeting, which can act on supply",
      "close": "Wait for the tier 3 plant meeting, which looks at trends over weeks",
      "why": "Each tier passes up the problems it cannot solve. The team cannot influence supply, so it goes to the department level, where someone can talk to purchasing. Keeping it at the line leaves it stuck, waiting for tier 3 is too slow, and changing the line screen does nothing about the late component."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "A screen can show andon calls, but should not replace the call itself."
      },
      "kind": "best",
      "q": "On line 6 a new screen shows andon calls in red. Since then operators press the button and carry on, trusting that the supervisor sees the screen, and the time before help arrives has doubled. What is the best way forward?",
      "options": [
        "Switch off the andon calls on the screen and go back to the whiteboard for the line, as before",
        "Mount the screen on a larger display above the line, so that the supervisors on the shop floor cannot miss a call",
        "Ask operators to press the button twice, so that the call stands out on the screen in red",
        "Keep the light or sound at the line as the call itself, and let the screen show and log the calls"
      ],
      "answer": "Keep the light or sound at the line as the call itself, and let the screen show and log the calls",
      "close": "Mount the screen on a larger display above the line, so that the supervisors on the shop floor cannot miss a call",
      "why": "A screen is a good display and record, but it does not replace the call itself: a light or sound at the line gets help moving. A larger screen still depends on someone looking at it, pressing twice is a workaround, and going back to the whiteboard throws away the record."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Many sites review all alerts monthly and remove those nobody acted on."
      },
      "kind": "best",
      "q": "A plant lets any engineer create alerts in its data platform. After a year there are 400 rules, and the maintenance lead says he acts on about one alert in twenty. Management wants a central team to approve every new alert, but engineers say useful alerts would then never get made. What is the best way forward?",
      "options": [
        "Move creation to the central team, so that the rules stay consistent and the number of alerts stays low",
        "Keep creation open, but require an owner and an action for each alert, and drop unused ones monthly",
        "Keep the rules as they are and mute the ones that fire more than ten times a week, to cut the noise",
        "Send the alerts to a shared mailbox that the maintenance lead reads daily, before his first meeting"
      ],
      "answer": "Keep creation open, but require an owner and an action for each alert, and drop unused ones monthly",
      "close": "Move creation to the central team, so that the rules stay consistent and the number of alerts stays low",
      "why": "Open creation multiplies alerts and a central gate stops useful ones. A light rule, an owner and a named action for each alert, plus a monthly review that drops what nobody acted on, keeps the benefits of both. Moving creation to a central team recreates the bottleneck, muting by volume can silence a real fault, and a shared mailbox is the road to alert fatigue."
    },
    {
      "id": "b19",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "For fast sensor readings, add persistence: alert only when a value stays out for, say, three readings in a row, so one noisy reading wakes nobody."
      },
      "kind": "best",
      "q": "A cold-room sensor reads the temperature once a minute. When the door is open, the reading is above the limit for 2 to 4 minutes, which is harmless; food is at risk only after about 30 minutes above the limit. The alert now goes out at the first reading above the limit. What is the best change?",
      "options": [
        "Let the alert go out after two readings in a row above the limit",
        "Let the alert go out after 30 minutes above the limit, which is when the food is at risk",
        "Let the alert go out when the reading has stayed above the limit for about 10 minutes",
        "Raise the limit by 2 °C so that door openings no longer reach it"
      ],
      "answer": "Let the alert go out when the reading has stayed above the limit for about 10 minutes",
      "close": "Let the alert go out after 30 minutes above the limit, which is when the food is at risk",
      "why": "Persistence means alerting only when a value stays out of bounds. The wait must be longer than the harmless excursions of up to 4 minutes and short enough to leave time to act before the food is at risk at 30 minutes: about 10 minutes does both. Two readings still trip on a door opening, waiting 30 minutes leaves no time to act, and a higher limit hides real, smaller deviations."
    },
    {
      "id": "b20",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "If no one would act on it, it is information."
      },
      "kind": "match",
      "q": "Match each signal with the best route for it.",
      "pairs": [
        [
          "A metal detector at a food line rejects far more packs than normal for ten minutes",
          "A phone call to the quality technician on duty, escalating to the supervisor if no one responds"
        ],
        [
          "Packing line 2 has been below its yield target on three of the last five days",
          "An item on the dashboard and on the agenda of the weekly meeting, with an owner for the action"
        ],
        [
          "The overnight data refresh of the OEE report failed",
          "A message to the report owner, before the first meeting that uses the report"
        ],
        [
          "Today’s first-pass yield is 97.1% against a target of 97.5%",
          "A figure on the dashboard, without an alert"
        ]
      ],
      "why": "An alert is for something that someone can and must act on now, so a possible contamination goes by phone with escalation. A slow trend is information for the weekly meeting, a failed refresh needs its owner before the report is used, and a figure that is merely below target belongs on the dashboard, not in a message."
    },
    // ---- integration: integration ----
    {
      "id": "b21",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "The same output is often three different numbers."
      },
      "kind": "best",
      "q": "The MES tile for line 3 shows an OEE of 78% for last week, while the SCADA screen shows 84%. The plant manager asks which one is right. What is the best first question?",
      "options": [
        "What does each system count, and how does each define planned time and good parts?",
        "Which of the two numbers is closest to the machine, since that one must be the truth?",
        "What is the average of the two numbers, so that both systems are respected?",
        "Which of the two refreshes more often, since the newest number is the best one?"
      ],
      "answer": "What does each system count, and how does each define planned time and good parts?",
      "close": "Which of the two numbers is closest to the machine, since that one must be the truth?",
      "why": "The same output is often counted in different ways, and each system is right for its own purpose. An OEE depends on what is counted and how time and good parts are defined, so that comes first; only then can you agree which system is the source of truth for the KPI. Picking the number closest to the machine, averaging, or taking the newest skips that step."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "The PLC is closest to reality; existing systems are quicker and safer to tap."
      },
      "kind": "best",
      "q": "A team needs the oven temperature of line 4 once a minute for a report. The historian already stores it every 5 seconds. A developer proposes to read the PLC directly with a script. What is the best advice?",
      "options": [
        "Ask the MES to supply the oven temperature, since the MES already knows the orders and the line",
        "Read the PLC directly, as the PLC is closest to reality and the historian data may lag behind it by minutes",
        "Read the PLC directly as soon as IT has opened the right port in the office network for it",
        "Read it from the historian first; the signal is already collected there and the PLC stays unloaded"
      ],
      "answer": "Read it from the historian first; the signal is already collected there and the PLC stays unloaded",
      "close": "Read the PLC directly, as the PLC is closest to reality and the historian data may lag behind it by minutes",
      "why": "Existing systems such as the historian are quicker and safer to tap, and a value every 5 seconds is more than enough for a report by the minute. Reading the PLC directly adds load and risk and needs the controls engineer and OT security first, IT alone cannot approve it, and the MES does not hold process values at this resolution."
    },
    {
      "id": "b23",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "An incremental load fetches only what is new or changed since the last run; it is faster, but misses corrections to old records unless it is designed for them."
      },
      "kind": "mc",
      "q": "The quality lab corrects a measurement from last Tuesday in the MES. The platform’s nightly job loads only the rows created since the last run, and the report still shows the old value. What explains this?",
      "options": [
        "The platform transforms the data before loading them, which blocks later corrections",
        "The nightly job runs before the lab enters the day’s corrections, so it misses those of the same day",
        "The load selects rows by creation date, so a corrected old row is not fetched again",
        "The report refreshes more often than the data load, so it shows an old copy"
      ],
      "answer": "The load selects rows by creation date, so a corrected old row is not fetched again",
      "why": "An incremental load is fast because it fetches only what is new, but a correction to an old record is not new, so it is missed unless the load is designed for it, for example by using a last-modified time. A nightly job that runs before same-day corrections explains only same-day misses, and transforming before loading or the refresh frequency do not explain why an old row stays unchanged."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Many platforms name their layers bronze (raw), silver (cleaned) and gold (ready for reports), the so-called medallion architecture; the names vary."
      },
      "kind": "best",
      "q": "A platform stores data in bronze, silver and gold layers. A new Power BI report needs scrap per product per day. Which layer is the best source for the semantic model?",
      "options": [
        "Bronze, because the raw data hold the most detail for the report",
        "Gold: cleaned data, combined and shaped for reports such as scrap per product per day",
        "Bronze and silver together, so that the report can repeat the cleaning step itself",
        "No layer: Power BI should read from the source systems directly, without any platform"
      ],
      "answer": "Gold: cleaned data, combined and shaped for reports such as scrap per product per day",
      "close": "Bronze, because the raw data hold the most detail for the report",
      "why": "The gold layer holds data that are cleaned, combined and ready for reports, so the report gets one agreed definition of scrap. Reading raw or half-cleaned layers makes every report repeat the cleaning, and going to the source systems bypasses the platform and its lineage."
    },
    {
      "id": "b25",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Copying every second of every tag is expensive and rarely used."
      },
      "kind": "best",
      "q": "A historian holds second-by-second values of 3,000 tags. A team wants to copy all of them to the cloud ‘for future AI’, while the first use case is a weekly energy report per line. What is the best advice?",
      "options": [
        "Copy the energy totals per line and shift for the report, and keep the raw seconds in the historian",
        "Leave the data in the historian and link the report to it, since the cloud adds delay and costs",
        "Copy the tags of the largest energy users, but at the full rate of one value per second, to be sure",
        "Copy it now, since storage in the cloud is cheap and a later AI project may want the full detail"
      ],
      "answer": "Copy the energy totals per line and shift for the report, and keep the raw seconds in the historian",
      "close": "Copy it now, since storage in the cloud is cheap and a later AI project may want the full detail",
      "why": "Copying every second of every tag is expensive and rarely used. Totals per shift answer today’s question at a fraction of the volume, while the historian keeps the detail for the day a question needs it. Linking the report straight to the historian ignores the platform, and a one-second copy of the biggest users still pays for detail nobody asked for."
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Typical failure: a data owner named on paper who never decides anything."
      },
      "kind": "best",
      "q": "The plant manager is the data owner for downtime on paper. Over the past year, IT has changed the reason list three times at the request of whoever asked, and each time a report broke. What is the best fix?",
      "options": [
        "Freeze the reason list for a year, so that nothing in the reports can break again",
        "Move the ownership to IT, since IT already makes the changes and runs the reason list anyway",
        "Let the owner decide on every change, with a steward preparing it and the report owners told in advance",
        "Let each report owner keep a private copy of the list, so that changes made elsewhere do not reach the report"
      ],
      "answer": "Let the owner decide on every change, with a steward preparing it and the report owners told in advance",
      "close": "Move the ownership to IT, since IT already makes the changes and runs the reason list anyway",
      "why": "An owner who exists only on paper is a typical failure: someone has to decide on changes, and the people who use the data must hear about them before they go live. The steward does the daily work, the owner decides. IT keeps the systems running but cannot decide what a category means, a frozen list stops the plant from learning, and private copies split one meaning into several."
    },
    {
      "id": "b27",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Role-based access gives rights by role, not by person: team leaders see their line, controllers see costs."
      },
      "kind": "mc",
      "q": "At every reorganisation the BI team edits the access list of 40 team leaders by hand, and former line leaders keep seeing their old line. Which approach fixes this?",
      "options": [
        "Ask the team leaders to report to the BI team when they move to another line, so the list can be updated",
        "Give the rights to a role per line and move people between roles, so a line change is one change",
        "Lock the dashboards and have the BI team send the team leaders a weekly PDF of their line",
        "Give the team leaders access to the data of the whole plant and trust them to look at their own line"
      ],
      "answer": "Give the rights to a role per line and move people between roles, so a line change is one change",
      "why": "With role-based access the rights belong to the role, for example team leader of line 3, and people are assigned to it. A reorganisation then changes one assignment and the old access disappears with it. Asking people to report, sending PDFs and opening up the data all leave the problem with people or give away more than needed."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "each domain, such as production, maintenance or quality, publishes its data as a product with an owner, documentation and quality promises, on a shared platform"
      },
      "kind": "mc",
      "q": "A consultant says that production should publish its downtime data as a ‘data product’. Which of these would count as one in the sense of data mesh?",
      "options": [
        "A shared folder with the Excel exports that the departments made of the downtime data themselves",
        "A copy of the MES downtime table that IT loads into the platform overnight, for use by the reports",
        "A Power BI report with the downtime KPIs, built and maintained by the BI team for the managers",
        "The downtime table, with a named owner, field descriptions, a promised freshness and a contact"
      ],
      "answer": "The downtime table, with a named owner, field descriptions, a promised freshness and a contact",
      "why": "Data mesh asks each domain to publish its data as a product: an owner, documentation and quality promises, on a shared platform. A copy loaded by IT, a report built by someone else and a folder of exports have no owner who promises quality to the users."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Benefits only count when they become money: freed hours count if you sell more, or cut shifts or overtime."
      },
      "kind": "all",
      "q": "A pilot report claims the benefits below. Which of them can be counted as money in the business case? Select all that apply.",
      "options": [
        "Fewer breakdowns on the bottleneck let the plant ship 3% more from an order backlog that customers are waiting for",
        "Planners spend four hours a week less on looking for data, and their weekly workload stays the same",
        "Faster changeovers let a line drop its Saturday overtime shift",
        "OEE rises by 4 points on a line that already makes more than the plant can sell",
        "Less scrap on the bottleneck means the saved material is no longer bought"
      ],
      "answers": [
        "Fewer breakdowns on the bottleneck let the plant ship 3% more from an order backlog that customers are waiting for",
        "Faster changeovers let a line drop its Saturday overtime shift",
        "Less scrap on the bottleneck means the saved material is no longer bought"
      ],
      "why": "Benefits only count when they become money: extra sales that were waiting on the bottleneck, overtime that is no longer paid, and material that is no longer bought. Hours freed for people whose workload stays the same, and extra output that has no buyer, change nothing in what the plant earns or spends."
    },
    {
      "id": "b30",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Build it on the architecture you would scale, with security approved."
      },
      "kind": "mc",
      "q": "A pilot of machine-data collection ran for a year on a test set-up, with a vendor engineer’s laptop and a temporary network cable. It worked well, yet it has not been rolled out. What is the most likely cause?",
      "options": [
        "It ran on a one-off set-up, so integration and security approval were still to be done",
        "The pilot machines were too new to be representative of the older machines in the plant",
        "The pilot was too short for any benefit of the data to show up in the figures of the plant",
        "The pilot collected too few data points per machine for a reliable result on the line"
      ],
      "answer": "It ran on a one-off set-up, so integration and security approval were still to be done",
      "why": "A pilot that runs on a temporary set-up has to be rebuilt, with integration and security approval, before it can scale; that gap is where pilots get stuck, known as pilot purgatory. A year is long enough, and the other causes do not explain why a pilot that worked still stays a pilot."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Unsupervised learning gets no labels. It finds structure on its own: groups of similar products, or data points that do not fit the usual pattern."
      },
      "kind": "match",
      "q": "Match each task with the approach that fits it.",
      "pairs": [
        [
          "Stop a pump as soon as its pressure passes 8 bar",
          "A fixed rule"
        ],
        [
          "Predict from the settings whether a batch will pass, using 5,000 past batches marked good or scrap",
          "Supervised learning"
        ],
        [
          "Group two years of line stops into recurring patterns, without any labels",
          "Unsupervised learning"
        ]
      ],
      "why": "A limit that anyone can write down is a rule. Learning from examples with the answer attached, here good or scrap, is supervised learning. Finding groups or odd points in data that carry no labels is unsupervised learning."
    },
    {
      "id": "b32",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "You need enough examples of what you want to predict, labels you can trust, and data that cover normal variation: shifts, materials, seasons."
      },
      "kind": "all",
      "q": "A scrap model was trained on eight weeks of data, all from day shifts and one material supplier, and scores 93% on a test set from the same period. Before it is used on all shifts, which steps make sense? Select all that apply.",
      "options": [
        "Check how the model scores on a later period, including night shifts and the second supplier",
        "Keep training until its score on the training data is as high as possible",
        "Ask people from the night shift what differs on nights, such as materials and speeds, to judge whether the day patterns carry over",
        "Report the 93% as the accuracy for the other shifts too, since the test set was kept apart",
        "Remove the hardest batches from the test set so that the score looks fair",
        "Add data from nights and from both suppliers and train again"
      ],
      "answers": [
        "Check how the model scores on a later period, including night shifts and the second supplier",
        "Ask people from the night shift what differs on nights, such as materials and speeds, to judge whether the day patterns carry over",
        "Add data from nights and from both suppliers and train again"
      ],
      "why": "The training data do not cover the variation the model will meet. Test it on a later period that does, ask the people who know how nights differ, and retrain with data from nights and both suppliers. A test set from the same narrow period says nothing about other shifts, pushing the training score up invites overfitting, and removing hard batches makes the test dishonest."
    },
    {
      "id": "b33",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Supervised learning learns from examples with the answer attached, the label: this batch was good, that one scrap; this bearing failed after 400 hours."
      },
      "kind": "best",
      "q": "A plant wants a model that predicts scrap per batch. The only labels are the scrap quantities booked in ERP, but operators often book scrap to whichever order is open, so a large share sits on the wrong batch. What is the best first step?",
      "options": [
        "Let an unsupervised method group the batches by itself, and name the groups with the operators afterwards",
        "Check on the floor, for a sample, how well the booked scrap matches what really happened",
        "Train on the labels as they are, and rely on the test set to show the problems",
        "Leave out the batches with zero booked scrap and treat the remaining ones as correct"
      ],
      "answer": "Check on the floor, for a sample, how well the booked scrap matches what really happened",
      "close": "Let an unsupervised method group the batches by itself, and name the groups with the operators afterwards",
      "why": "A supervised model copies its labels, mistakes included, and a test set built from the same bookings will not expose them. Better labels come first. Unsupervised grouping may help later but does not tell which batches really scrapped, and leaving out the zero-scrap batches throws away the good examples."
    },
    {
      "id": "b34",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "A model that flags everything has a perfect detection rate and terrible precision."
      },
      "kind": "mc",
      "q": "An anomaly model on 12 conveyor gearboxes raises so many alerts that technicians have started to ignore it; nine in ten are false. What happens when the threshold is made stricter?",
      "options": [
        "Both the detection rate and the precision improve, since the model becomes more selective in what it flags",
        "The detection rate stays the same and the precision improves automatically",
        "The model learns from the stricter threshold and becomes more accurate over time",
        "Fewer false alerts, but some real developing faults are missed, so the detection rate falls"
      ],
      "answer": "Fewer false alerts, but some real developing faults are missed, so the detection rate falls",
      "why": "Moving the threshold trades one number against the other: a stricter threshold raises the precision but lets some real faults through. At the extreme, a model that flags everything has a perfect detection rate and terrible precision. The cost of a missed fault against the cost of a check decides where to put it."
    },
    {
      "id": "b35",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "The flip side: an anomaly means “different”, not “broken”."
      },
      "kind": "best",
      "q": "On a mixer motor, an anomaly model raises an alert the morning after the plant raised the motor speed from 1,200 to 1,500 rpm in a planned change. What is the best first step?",
      "options": [
        "Replace the motor’s bearing at the next planned stop, since the model has detected abnormal vibration",
        "Check whether the planned speed change explains the deviation before calling it a fault",
        "Retrain the model on the data at the new speed alone and discard the old data",
        "Wait a week and see whether the alert repeats before telling anyone in maintenance"
      ],
      "answer": "Check whether the planned speed change explains the deviation before calling it a fault",
      "close": "Replace the motor’s bearing at the next planned stop, since the model has detected abnormal vibration",
      "why": "An anomaly means ‘different’, not ‘broken’. A higher speed changes the vibration of a healthy motor, so it looks anomalous without any fault. Check the explanation first, then decide whether the model needs the new speed as part of normal. Replacing parts, discarding history or waiting in silence all skip that check."
    },
    {
      "id": "b36",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Vision cannot catch what the camera cannot see: hidden faces, inner defects, or flaws smaller than the resolution."
      },
      "kind": "match",
      "q": "Match each inspection job with the approach that fits it.",
      "pairs": [
        [
          "Measure the width of a rubber seal profile against its tolerance",
          "Rule-based vision"
        ],
        [
          "Sort leather hides by visible flaws such as scars and insect bites, which look different on every hide",
          "AI vision trained on labelled images"
        ],
        [
          "Find a loose screw inside a sealed gearbox housing",
          "A technique that sees inside, such as X-ray; a camera cannot see it"
        ]
      ],
      "why": "A width has a fixed, measurable pattern, which rule-based vision measures precisely. Flaws that look different on every hide cannot be written as fixed rules, but a deep-learning model can learn them from labelled examples. A screw inside a sealed housing is invisible to any camera, whatever the software, so it needs another technique."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Inspectors often disagree on borderline parts, and the model learns their disagreement."
      },
      "kind": "best",
      "q": "To train an AI system on painted panels, two inspectors label 500 images as good or defect. They disagree on about one image in six, mostly over small marks near the edge. What is the best way to continue?",
      "options": [
        "Label 2,000 more images in the same way, so that the disagreement between the inspectors averages out",
        "Train on the images where both inspectors agree and leave out the images that they dispute",
        "Let a third inspector settle the disagreements on the 500 images and train the model on his verdicts",
        "Let the inspectors first agree what counts as a defect near the edge, then relabel the disputed ones"
      ],
      "answer": "Let the inspectors first agree what counts as a defect near the edge, then relabel the disputed ones",
      "close": "Let a third inspector settle the disagreements on the 500 images and train the model on his verdicts",
      "why": "The model learns the inspectors’ disagreement, so the first problem is the unwritten line between good and defect. Agreeing on that line with example images, and relabelling the disputed images, gives consistent labels. A third inspector settles single cases without fixing the criterion, leaving out disputed images removes exactly the borderline cases the system will meet, and more images labelled the same way add more disagreement."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Validation means checking that the model reproduces today’s reality before you trust its answers about tomorrow."
      },
      "kind": "best",
      "q": "A simulation of an existing filling line gives 1,240 parts per hour, while the line really makes 1,020. The team wants to use the model anyway to size the buffers of a planned second line. What is the best response?",
      "options": [
        "Use the model to rank the buffer sizes against one another, since the error then affects the sizes equally",
        "Use the model, but scale its results down by 18% so that they match the reality of the existing line",
        "First find what the model leaves out, such as short stops, add it with data, and compare with 1,020 again",
        "Trust the model over the measured figure, since the model itself contains no measurement errors, unlike the figure"
      ],
      "answer": "First find what the model leaves out, such as short stops, add it with data, and compare with 1,020 again",
      "close": "Use the model to rank the buffer sizes against one another, since the error then affects the sizes equally",
      "why": "A model has to reproduce today’s output before its answers about tomorrow can be trusted. A gap of 18% means it leaves out losses, and the missing short stops and starving are exactly what decides how large a buffer must be, so scaling the result or comparing sizes does not repair it. The measured figure is the reality that the model is checked against."
    },
    {
      "id": "b39",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "A model is a toy when no decision depends on it, when a spreadsheet already gives the answer, when the data to feed it do not exist, or when it is a fine 3D animation nobody updates."
      },
      "kind": "mc",
      "q": "A plant manager asks which of four proposed models you would fund first. Which one is most likely a toy rather than a decision tool?",
      "options": [
        "A model of the bottleneck cell, validated against last month’s output, used to decide on a second robot",
        "A flow model of the planned packing line, built with measured breakdown data, to choose between two layouts",
        "A virtual commissioning model of the new machine, used to test its PLC code before the machine is delivered",
        "A live twin of the whole plant with real-time data for every machine, started without any named decision"
      ],
      "answer": "A live twin of the whole plant with real-time data for every machine, started without any named decision",
      "why": "A model is a toy when no decision depends on it. A live twin of everything takes months and constant upkeep, and without a named decision nobody can say what it is for. The other three each support a decision before money is spent: a layout, code that has to work on the first day, and a robot count."
    },
    {
      "id": "b40",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Feed it real distributions of cycle times and breakdowns, not averages: a machine that averages 30 seconds but sometimes takes 90 behaves very differently from one that always takes 30."
      },
      "kind": "mc",
      "q": "A filler sits between a mixer and a capper with a small buffer. In a model it gets the average cycle time of 14.4 seconds, but in reality most cycles take 12 seconds and one in twenty takes 60 because of a jam. What does using only the average do to the results?",
      "options": [
        "It hides the blocking and starving that slow cycles cause, so the output looks higher than real",
        "It makes no difference to the output, because the average cycle time of the filler is the same",
        "It makes the model run more slowly, because averages take more computing time than single values",
        "It makes the output lower than reality, since the slow cycles are counted twice in the model"
      ],
      "answer": "It hides the blocking and starving that slow cycles cause, so the output looks higher than real",
      "why": "With only the average, the filler never has the long jam that empties the buffer and stops its neighbours, so blocking and starving disappear and the output looks too good. The model needs the real distribution of cycle times and breakdowns to behave like the line."
    },
  ],
};
