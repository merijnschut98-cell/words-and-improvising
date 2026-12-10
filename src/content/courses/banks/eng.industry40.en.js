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
      "q": "A dairy’s pasteuriser log reaches the database four hours after each run. For which use is that delay a data quality problem?",
      "options": [
        "Working out the yearly energy use per litre of milk",
        "Comparing this quarter’s cleaning cycles with the same quarter last year",
        "Deciding straight after a run whether the milk may go to the filling line",
        "Finding out which supplier’s milk led to the most blocked batches last year"
      ],
      "answer": "Deciding straight after a run whether the milk may go to the filling line",
      "why": "Data quality means fit for the use. A four-hour delay does not matter for a yearly or quarterly analysis, but it is too late for a release decision that is taken straight after the run."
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
        "Someone must document what each register means: its name, unit and scaling factor",
        "A second edge gateway is needed, because one gateway cannot read two different protocols",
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
        "Add context: which order, product and film lot was running in each time window",
        "Build a model on the 40 tags that predicts scrap and see which tag weighs most",
        "Clean all tags first: clock offsets and units must be right before anything is compared"
      ],
      "answer": "Add context: which order, product and film lot was running in each time window",
      "close": "Ask the supplier for its own quality data on the delivered film lot",
      "why": "A stream of tag values means little without context. Linking every time window to the order, product and film lot turns it into data that can compare the new supplier with the old one. The supplier’s data, a model or more cleaning do not tell you which film was running when."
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
        "A counter rolled over, so the stop durations came out too small",
        "The gateway buffers data when the network drops and loses part of it",
        "Most stops start and end between two readings, so they never reach the data"
      ],
      "answer": "Most stops start and end between two readings, so they never reach the data",
      "why": "Reading once a minute can miss any stop that is shorter than a minute. Capturing the state as an event, at the moment it changes, records every stop however short. A clock offset shifts times but removes no stops, a counter rollover affects counts, and a buffer only matters when the network drops."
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
      "q": "After a new product is released in the MES, the OEE of line 2 jumps from 61% to 74% within a week, while the operators say nothing has changed on the line. Which checks make sense? Select all that apply.",
      "options": [
        "Check the ideal cycle time entered in the routing of the new product",
        "Check whether the definition of planned time changed in the same release",
        "Compare the MES’s good-part count with the machine’s own counter for the same week",
        "Take the new level as the baseline, since the MES is the leading system",
        "Check the number of units per cycle in the routing of the new product",
        "Have operators re-enter last week’s stops by hand to see whether the figure holds"
      ],
      "answers": [
        "Check the ideal cycle time entered in the routing of the new product",
        "Check whether the definition of planned time changed in the same release",
        "Compare the MES’s good-part count with the machine’s own counter for the same week",
        "Check the number of units per cycle in the routing of the new product"
      ],
      "why": "A jump with no change on the floor points at settings, not at the line. Master data such as the ideal cycle time, the units per cycle and the definition of planned time all change OEE without any change in the work, and the machine’s own counter shows whether output really rose. The MES being the leading system does not make its settings right, and typing last week’s stops again would bring back the human errors that automatic capture removes."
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
      "q": "Three months into an MES roll-out on line 4, operators type reason codes and scan lots all shift but the screens show them nothing in return, and planners keep finding wrong cycle times in the routings. What is the best way forward?",
      "options": [
        "Make a reason code mandatory for every stop, however short, so that the data become complete",
        "Replace the package by software built in-house, which can be made to fit the line better",
        "Pause the scanning and the reason codes until the routings have been corrected completely",
        "Give operators a view of their own hour and stops, and appoint someone to fix the routings"
      ],
      "answer": "Give operators a view of their own hour and stops, and appoint someone to fix the routings",
      "close": "Make a reason code mandatory for every stop, however short, so that the data become complete",
      "why": "These are the two classic reasons for a stalled MES: operators get extra typing and nothing back, and the master data are not kept right. Giving the shop floor something in return and putting an owner on the master data addresses both. More mandatory typing makes the first problem worse, and neither a rebuild nor a pause fixes either cause."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceability, or genealogy, links which raw-material lots (batches) went into which finished lots or serial numbers, backwards and forwards."
      },
      "kind": "mc",
      "q": "A pigment supplier warns that lot 4471 may be contaminated. Which MES data let the plant see exactly which delivered products are affected?",
      "options": [
        "The OEE history of each line for all the weeks in which lot 4471 was in stock",
        "Genealogy: the link from raw-material lots to the finished lots they went into",
        "The reason codes of the stops that occurred on the lines that used the pigment",
        "The routing, which lists the production steps and the cycle time per product"
      ],
      "answer": "Genealogy: the link from raw-material lots to the finished lots they went into",
      "why": "Genealogy links raw-material lots forwards to the finished lots and serial numbers, so the recall can be limited to what really contains lot 4471. OEE history, stop reasons and routings say nothing about which lot went into which product."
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
      "text": "Last night’s load brought 3,100 rows instead of the usual 48,000, and every value in them is valid. A range rule passes it; a ___ check would flag it.",
      "accept": [
        "volume"
      ],
      "choices": [
        "volume",
        "freshness",
        "format",
        "uniqueness"
      ],
      "why": "A load with far fewer rows than usual can still hold only valid values, so range rules pass it. A volume check compares the row count with the usual number and flags the gap. A freshness check asks whether values change, a format check looks at how a value is written, and a uniqueness check looks for duplicates."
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
        "Go to line 2 and find out why pallets leave the line without their lot number being scanned",
        "Lower the rule’s threshold to 90% so that it passes again",
        "Name the person who is told when this rule drops, and who decides what to do",
        "Check which KPIs rely on the lot number, to know how far to trust them in the meantime"
      ],
      "answers": [
        "Go to line 2 and find out why pallets leave the line without their lot number being scanned",
        "Name the person who is told when this rule drops, and who decides what to do",
        "Check which KPIs rely on the lot number, to know how far to trust them in the meantime"
      ],
      "why": "Managing means finding out why the bad records are made, giving the rule an owner who acts when the pass rate drops, and telling users how far a report can be trusted meanwhile. Dropping the records in the report hides the cause, and lowering the threshold only makes the problem invisible."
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
        "A line chart of the daily values with the target as a thin line",
        "A gauge with today’s value and a green, yellow and red band",
        "A 3D column chart with one column per day and a shaded background",
        "A table of the 56 daily values with the days below target in red"
      ],
      "answer": "A line chart of the daily values with the target as a thin line",
      "close": "A gauge with today’s value and a green, yellow and red band",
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
      "kind": "mc",
      "q": "A plant wants a leading indicator for late deliveries. Which figure serves best?",
      "options": [
        "The percentage of orders delivered on time over the previous month",
        "The number of customer complaints about late deliveries received this quarter",
        "The share of orders released to the line with all materials in stock",
        "The average lead time of the orders that were delivered last week"
      ],
      "answer": "The share of orders released to the line with all materials in stock",
      "why": "A leading indicator moves before the result does: orders released without their materials will be late. On-time delivery, complaints and lead time of delivered orders all report what has already happened."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "And it is for monitoring, not for digging; digging belongs in a separate report."
      },
      "kind": "best",
      "q": "In a design review the plant manager asks for the stop reasons of every machine over the past twelve months to be added to the morning-meeting dashboard. What is the best place for that information?",
      "options": [
        "A second dashboard screen that the meeting scrolls to after the key numbers",
        "A tile on the first screen, with the chart made small enough to fit",
        "A separate report that people open from the dashboard to dig deeper",
        "A weekly e-mail with the full table of stop reasons attached"
      ],
      "answer": "A separate report that people open from the dashboard to dig deeper",
      "close": "A second dashboard screen that the meeting scrolls to after the key numbers",
      "why": "A dashboard is for monitoring the key numbers at a glance; digging belongs in a separate report that is one click away. A second screen or a crowded tile still pulls the meeting away from the few numbers it needs, and an e-mailed table is no longer connected to the dashboard."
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
        "quote": "Ratios such as OEE, scrap rate and on-time delivery must be measures that divide sums, in DAX: DIVIDE(sum of fully productive time, sum of planned time)."
      },
      "kind": "best",
      "q": "A ‘scrap rate’ tile must follow the slicers for date, line and shift. What is the best way to build it?",
      "options": [
        "A calculated column with scrap divided by produced for each row, summarised as an average",
        "A measure that divides the sum of scrapped parts by the sum of produced parts",
        "A Power Query step that calculates the rate per day and line before the data load",
        "A separate table per shift, each with its own scrap rate"
      ],
      "answer": "A measure that divides the sum of scrapped parts by the sum of produced parts",
      "close": "A calculated column with scrap divided by produced for each row, summarised as an average",
      "why": "A measure calculates for whatever filter is active, and dividing sums gives the right rate at every level. A column fixes one percentage per row, and averaging those ignores how many parts each row stands for. A Power Query step freezes the grouping before the user filters, and a table per shift cannot follow the slicers."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Many Lean plants run tiered meetings: tier 1 at the line at the start of each shift, tier 2 for the department, tier 3 for the plant, each passing up the problems it cannot solve."
      },
      "kind": "mc",
      "q": "At the tier 1 board of line 5 the team has been behind plan three days in a row, because a purchased component keeps arriving late, which the team cannot influence. What is the right next step in a tiered meeting system?",
      "options": [
        "Keep it on the tier 1 board until the team has solved it by itself",
        "Wait for the tier 3 plant meeting, which looks at trends over weeks",
        "Replace the hour-by-hour chart on the line screen by a weekly Pareto chart",
        "Pass the problem up to the tier 2 meeting, which can act on supply"
      ],
      "answer": "Pass the problem up to the tier 2 meeting, which can act on supply",
      "why": "Each tier passes up the problems it cannot solve. The team cannot influence supply, so it goes to the department level, where someone can talk to purchasing. Keeping it at the line leaves it stuck, waiting for tier 3 is too slow, and changing the line screen does nothing about the late component."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Each tier needs its own view."
      },
      "kind": "mc",
      "q": "A plant manager prepares the monthly tier 3 meeting. Which material fits it best?",
      "options": [
        "The hour-by-hour chart of today’s shift with the plan, the actual and the gap for every line",
        "A Pareto chart of the losses over twelve weeks, with the status of the actions",
        "A live screen with the stop that is running now and its duration for each line",
        "Yesterday’s plan against the actual numbers per hour for the whole department"
      ],
      "answer": "A Pareto chart of the losses over twelve weeks, with the status of the actions",
      "why": "Tier 3 looks at the plant over weeks: where the structural losses are and whether the actions against them are working. Shift, hour and yesterday belong to the lower tiers, which decide what to do today."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Set the alert threshold, the value that triggers it, on the process’s own variation, not on the target."
      },
      "kind": "best",
      "q": "The hourly outlet temperature of a chiller has varied between 3.1 and 3.9 °C for months. The target is 3.5 °C and the customer specification allows up to 4.5 °C. Which alert rule is best for the technician on call?",
      "options": [
        "Alert when the value passes 4.5 °C, the customer’s limit, so that technicians are not bothered earlier",
        "Alert whenever an hourly value is above the 3.5 °C target",
        "Alert when an hourly value differs from the previous one by more than 0.2 °C",
        "Alert when hourly values leave control limits based on the history, two hours in a row"
      ],
      "answer": "Alert when hourly values leave control limits based on the history, two hours in a row",
      "close": "Alert when the value passes 4.5 °C, the customer’s limit, so that technicians are not bothered earlier",
      "why": "A threshold set on the process’s own variation signals when something has really changed, and a short persistence keeps one odd hour from waking anyone. An alert at the target fires about half the time, a step of 0.2 °C is within normal scatter, and waiting for the customer limit warns too late to act."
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
      "q": "A vibration sensor on a fan sends a reading every second. About three times a week a single reading spikes for no clear reason, and the technician on call is woken up. What is the best change?",
      "options": [
        "Let the alert go out when the value stays beyond its limit for a few readings in a row",
        "Raise the alert limit by 20% so that spikes no longer reach it",
        "Send the alert to the whole maintenance team, so that the load is shared by the night shift",
        "Switch the alert off between 22:00 and 06:00"
      ],
      "answer": "Let the alert go out when the value stays beyond its limit for a few readings in a row",
      "close": "Raise the alert limit by 20% so that spikes no longer reach it",
      "why": "A single reading outside the limit is noise; a value that stays outside is a signal. Requiring a few readings in a row keeps the protection and removes the false wake-ups. A 20% higher limit also hides real, smaller deviations, a larger audience spreads the noise instead of removing it, and a night-time switch-off leaves the fan unprotected."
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
          "Scrap on line 3 has been above target for the third week in a row",
          "An item on the dashboard and on the agenda of the weekly meeting, with an owner for the action"
        ],
        [
          "The overnight data refresh of the OEE report failed",
          "A message to the report owner, before the first meeting that uses the report"
        ],
        [
          "OEE of line 6 is 72% against a target of 75%",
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
        "quote": "Without that, every meeting starts with an argument about whose figure is right."
      },
      "kind": "best",
      "q": "Production reports 10,200 parts for last week and finance 9,850. Every Monday meeting starts with arguing about which figure is right. What is the best structural fix?",
      "options": [
        "Reconcile the two figures by hand every Friday, so that the Monday meeting starts with one number",
        "Replace the finance figure by the PLC count, since the PLC is closest to the machine",
        "Agree per KPI which system’s value counts as the source of truth and who owns it",
        "Let each department keep its own figure and add a footnote with its definition"
      ],
      "answer": "Agree per KPI which system’s value counts as the source of truth and who owns it",
      "close": "Reconcile the two figures by hand every Friday, so that the Monday meeting starts with one number",
      "why": "The PLC, the MES and ERP each count something different and each is right for its own purpose. The fix is a decision per KPI: which system’s value counts, and who owns it. Reconciling by hand repeats the work every week, the PLC count includes cycles that were never good parts, and footnotes keep the argument alive."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "OT puts availability and safety first and patches, installs security updates, rarely and only after testing, because a reboot can stop a line."
      },
      "kind": "best",
      "q": "The security team asks that all servers are patched within seven days. The SCADA server of a filling line needs a patch that requires a reboot, and the line runs three shifts. What is the best approach?",
      "options": [
        "Install it at the next shift change without testing, to stay within the seven days",
        "Test the patch, then install it in a planned stop agreed with the controls engineer",
        "Postpone it until the next annual shutdown, whatever the severity of the vulnerability",
        "Disconnect the server from the network until the line is next stopped"
      ],
      "answer": "Test the patch, then install it in a planned stop agreed with the controls engineer",
      "close": "Install it at the next shift change without testing, to stay within the seven days",
      "why": "In OT availability and safety come first, so patches are tested and installed in a planned stop; a reboot can stop the line or upset the control system. Patching blind at a shift change risks exactly that, waiting a year ignores a serious vulnerability, and disconnecting the server cuts the data the plant relies on."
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
        "Data lineage overwrites corrections with the original value",
        "The load selects rows by creation date, so a corrected old row is not fetched again",
        "The report refreshes more often than the data load, so it shows an old copy"
      ],
      "answer": "The load selects rows by creation date, so a corrected old row is not fetched again",
      "why": "An incremental load is fast because it fetches only what is new, but a correction to an old record is not new, so it is missed unless the load is designed for it, for example by using a last-modified time. Transforming before loading, lineage and the refresh frequency do not explain why an old row stays unchanged."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Many platforms name their layers bronze (raw), silver (cleaned) and gold (ready for reports), the so-called medallion architecture; the names vary."
      },
      "kind": "mc",
      "q": "A platform stores data in bronze, silver and gold layers. A new Power BI report needs scrap per product per day. From which layer should the semantic model read?",
      "options": [
        "Gold: cleaned data, combined and shaped for reports such as scrap per product per day",
        "Bronze, because the raw data hold the most detail for the report",
        "Bronze and silver together, so that the report can repeat the cleaning step itself",
        "No layer: Power BI should read from the source systems directly, without any platform"
      ],
      "answer": "Gold: cleaned data, combined and shaped for reports such as scrap per product per day",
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
      "q": "A historian holds second-by-second values of 3,000 tags. A team wants to copy all of them to the cloud ‘for future AI’. What is the best advice?",
      "options": [
        "Copy everything now, since a later AI project will probably want the full history of every tag in the plant",
        "Leave the data in the historian and link the reports to it, since the cloud adds delay",
        "Copy just the tags of the bottleneck machine, but at the full rate of one value per second",
        "Copy aggregates such as minutes per machine state per hour, and keep the raw data in the historian"
      ],
      "answer": "Copy aggregates such as minutes per machine state per hour, and keep the raw data in the historian",
      "close": "Copy everything now, since a later AI project will probably want the full history of every tag in the plant",
      "why": "Copying every second of every tag is expensive and rarely used. Aggregates answer today’s questions at a fraction of the volume, while the historian keeps the detail for the day a question needs it. Linking the reports straight to the historian ignores the platform, and a one-second copy of a single machine still pays for detail nobody asked for."
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "IT keeps the database running; it cannot decide what “planned time” means."
      },
      "kind": "mc",
      "q": "Finance wants changeovers booked as planned downtime; production wants them counted as losses. Both build OEE from the same MES feed. Who should decide what the downtime categories mean?",
      "options": [
        "The MES supplier, who built the software and knows exactly how the categories work in it",
        "IT, as the custodian of the systems that store and move the data",
        "The report author, who builds the visuals and writes the DAX formulas",
        "The data owner for downtime, usually the production manager, with finance’s input"
      ],
      "answer": "The data owner for downtime, usually the production manager, with finance’s input",
      "why": "What a category means is a business decision, taken by the data owner of that domain, here the production manager, who listens to finance and writes the answer down in the definition. IT keeps the systems running but cannot decide what planned time means, and a supplier or a report author has no say over the meaning of the plant’s data."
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
        "Ask each team leader to report to the BI team whenever he moves to another line",
        "Give rights to a role per line and assign people to it, so a move changes one entry",
        "Lock the dashboards and have the BI team send each team leader a weekly PDF of his line",
        "Give every team leader access to all lines and trust him to look at his own line"
      ],
      "answer": "Give rights to a role per line and assign people to it, so a move changes one entry",
      "why": "With role-based access the rights belong to the role, for example team leader of line 3, and people are assigned to it. A reorganisation then changes one assignment and the old access disappears with it. Asking people to report, sending PDFs and opening everything all leave the problem with people or give away data."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "The useful part is the principle that the people who create data also own its quality for others."
      },
      "kind": "best",
      "q": "A consultant advises a single plant of 120 employees to introduce a full data mesh, with five domain teams that each publish data products. What is the best reaction?",
      "options": [
        "Keep the principle that data creators own its quality, in a light set-up for one site",
        "Accept the full set-up, since a mesh gives every domain its own data team and so better data",
        "Reject the idea, since ownership of data belongs with IT as the party that runs the systems",
        "Postpone every ownership decision until a central data team has been hired"
      ],
      "answer": "Keep the principle that data creators own its quality, in a light set-up for one site",
      "close": "Accept the full set-up, since a mesh gives every domain its own data team and so better data",
      "why": "A full mesh can be too heavy for one plant, but its core idea is useful: whoever creates the data is also responsible for its quality towards others. A light version of that, with named owners per domain, gives most of the benefit. Ownership with IT puts accountability away from the people who know the meaning."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Benefits only count when they become money: freed hours count if you sell more, or cut shifts or overtime."
      },
      "kind": "order",
      "q": "Order these yearly gains from the highest to the lowest money benefit.",
      "items": [
        "40 extra run hours on the bottleneck at €1,000 margin per hour",
        "10 extra run hours on the bottleneck at €2,000 margin per hour",
        "60 overtime hours saved at €50 per hour",
        "250 hours freed on a machine that has spare capacity and no extra orders"
      ],
      "why": "Extra hours on the bottleneck are worth the margin of the whole line: 40 hours at €1,000 is €40,000 and 10 hours at €2,000 is €20,000. Saved overtime is real money: 60 hours at €50 is €3,000. Hours freed on a machine with spare capacity and no extra orders turn into no money at all."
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
        "The pilot was too short for any benefit of the data to show up in the figures",
        "The pilot machines were too new to be representative of the older machines in the plant",
        "It was not built on the architecture and security set-up that would be used at scale",
        "The pilot collected too few data points per machine for a reliable result"
      ],
      "answer": "It was not built on the architecture and security set-up that would be used at scale",
      "why": "A pilot that runs on a temporary set-up has to be rebuilt, with integration and security approval, before it can scale; that gap is where pilots get stuck, known as pilot purgatory. A year is long enough, and the other causes do not explain why a pilot that worked still stays a pilot."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "A rule: “reject if the diameter is over 10.05 mm.” Machine learning: show the computer thousands of past batches with their settings and outcome, and let it find which settings go with scrap."
      },
      "kind": "mc",
      "q": "Which of these problems calls for machine learning rather than a fixed rule?",
      "options": [
        "Finding which mix of line speed, glue temperature and humidity goes with poor carton seals",
        "Stopping a filler when the line pressure exceeds its machine limit of 6.5 bar",
        "Showing a temperature in degrees Celsius on the screen when the sensor reports in Fahrenheit",
        "Flagging a batch whose weight lies outside the tolerance printed on the drawing"
      ],
      "answer": "Finding which mix of line speed, glue temperature and humidity goes with poor carton seals",
      "why": "Machine learning is for patterns that nobody can write as a rule: here an unknown combination of many settings that goes with poor seals, which a model can find in thousands of past runs. A pressure limit, a unit conversion and a tolerance check are plain rules that anyone can write down."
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
        "Keep training until its score on the training data reaches 100%",
        "Test it on data from a later period, including nights and the second supplier",
        "Compare its score with a trivial baseline, such as predicting the most common outcome every time",
        "Remove the hardest batches from the test set so that the score looks fair",
        "Add data from nights and from both suppliers and train again"
      ],
      "answers": [
        "Test it on data from a later period, including nights and the second supplier",
        "Compare its score with a trivial baseline, such as predicting the most common outcome every time",
        "Add data from nights and from both suppliers and train again"
      ],
      "why": "The training data do not cover the variation the model will meet, so it has to be tested on later data that does, and retrained with data from nights and both suppliers. A trivial baseline shows whether 93% is worth anything when most batches are good. Pushing the training score to 100% invites overfitting, and removing hard batches makes the test dishonest."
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
      "q": "A plant wants to train a model that recognises the cause of each stop from machine signals. The only labels are the reasons operators picked on the terminal, and about a third of them are ‘other’ or the first item in the list. What is the best first step?",
      "options": [
        "Improve the reason list and check a sample of reasons on the floor, since the model learns what the labels say",
        "Let an unsupervised method group the stops by itself, then name the groups together with the operators afterwards",
        "Train on the labels as they are and rely on the test set to show the problems",
        "Drop the ‘other’ stops and treat the remaining two thirds as accurate"
      ],
      "answer": "Improve the reason list and check a sample of reasons on the floor, since the model learns what the labels say",
      "close": "Let an unsupervised method group the stops by itself, then name the groups together with the operators afterwards",
      "why": "A supervised model copies its labels, mistakes included, and a test set with the same poor labels will not show it. Better labels come first. Unsupervised grouping may help later but does not give the causes a name, and dropping ‘other’ still leaves the first-item picks in the data."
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
      "q": "An anomaly model on 20 compressors raises so many alerts that technicians have started to ignore it; nine in ten are false. What happens when the threshold is made stricter?",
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
      "kind": "mc",
      "q": "On a mixer motor, an anomaly model raises an alert the morning after the plant switched to a heavier recipe. What is the sensible first step?",
      "options": [
        "Replace the motor’s bearing at the next planned stop, since the model has detected abnormal vibration",
        "Check whether the changed operating conditions explain the deviation before calling it a fault",
        "Retrain the model on the data of the new recipe alone and discard the old data",
        "Wait a week and see whether the alert repeats before telling anyone in maintenance"
      ],
      "answer": "Check whether the changed operating conditions explain the deviation before calling it a fault",
      "why": "An anomaly means ‘different’, not ‘broken’. A heavier recipe changes the load, so the motor will look different without any fault. Check the explanation first, then decide whether the model needs the new recipe as part of normal. Replacing parts, discarding history or waiting in silence all skip that check."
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
          "Read the data matrix code on a carton",
          "Rule-based vision"
        ],
        [
          "Find varied scratches and water marks on a brushed stainless panel",
          "AI vision trained on labelled images"
        ],
        [
          "Find shrinkage cavities inside a cast housing",
          "A technique that sees inside, such as X-ray; a camera cannot see it"
        ]
      ],
      "why": "A code has a fixed, measurable pattern, which rule-based vision reads precisely. Scratches and water marks vary too much for fixed rules, and a deep-learning model can learn them from labelled examples. Cavities inside the metal are invisible to a camera, whatever the software, so they need another technique."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Compare the two for weeks, across batches and shifts."
      },
      "kind": "mc",
      "q": "An AI system that inspects moulded housings ran in shadow mode for four weeks, on day shifts only, and agrees well with the inspectors. The plant wants to switch it on for all three shifts and two resin suppliers. What is still missing?",
      "options": [
        "No further checks are needed: four weeks of good agreement proves it for the other shifts and suppliers",
        "A higher accuracy figure from the supplier, measured on a new set of the supplier’s own demo images",
        "Shadow results for the other shifts and the second supplier’s batches, as light and material differ",
        "A second camera on the same line, to compare the system with itself"
      ],
      "answer": "Shadow results for the other shifts and the second supplier’s batches, as light and material differ",
      "why": "A system can drift when it meets images unlike its training set: other lighting at night, a different resin colour. Shadow mode has to span the shifts and batches it will meet in real use before anyone acts on its verdicts. The supplier’s own demo figure and a second camera do not test that."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Build the current line first and check that it gives today’s output within a few percent."
      },
      "kind": "best",
      "q": "A client wants a simulation of an assembly line that is still being designed, to decide on the buffer sizes. What is the best way to make its output credible?",
      "options": [
        "Run the new line’s model a hundred times with average cycle times and breakdown rates, and report the mean output",
        "Validate the method first on an existing comparable line, using real data, then model the new line the same way",
        "Use the integrator’s 3D animation of the line as the model, since the layout drawings are exact and complete",
        "Ask the equipment vendors for a guaranteed output and enter that number as the target in the model"
      ],
      "answer": "Validate the method first on an existing comparable line, using real data, then model the new line the same way",
      "close": "Run the new line’s model a hundred times with average cycle times and breakdown rates, and report the mean output",
      "why": "A model is only trusted for tomorrow when it has shown that it reproduces today. Validating the method on a comparable existing line, with real distributions, gives that proof. A hundred runs with averages repeat the same flaw a hundred times, an animation proves nothing about output, and a vendor guarantee is an input to check, not a result."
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
      "q": "Which model is most likely a toy rather than a decision tool?",
      "options": [
        "A detailed model of one stand-alone machine with constant cycle time and no breakdowns, where a spreadsheet gives the answer",
        "A flow model of the new packing line with its breakdown data, used to choose the buffer size before the conveyors are ordered",
        "A virtual commissioning model of the new machine, used to test its PLC code before the machine is delivered",
        "A model of the bottleneck cell, validated against last month’s output, used to size a second robot"
      ],
      "answer": "A detailed model of one stand-alone machine with constant cycle time and no breakdowns, where a spreadsheet gives the answer",
      "why": "A model is a toy when no decision depends on it or a spreadsheet already gives the answer. A single machine without variation is exactly that case. The other three each serve a decision that is made before money is spent: a buffer size, code that has to work on day one, and a robot count."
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
        "It makes the output lower than reality, since the slow cycles are counted twice in the model",
        "It makes no difference to the output, because the average cycle time of the filler is the same",
        "It makes the model run more slowly, because averages take more computing time than single values",
        "It hides the blocking and starving that slow cycles cause, so the output looks higher than real"
      ],
      "answer": "It hides the blocking and starving that slow cycles cause, so the output looks higher than real",
      "why": "With only the average, the filler never has the long jam that empties the buffer and stops its neighbours, so blocking and starving disappear and the output looks too good. The model needs the real distribution of cycle times and breakdowns to behave like the line."
    },
  ],
};
