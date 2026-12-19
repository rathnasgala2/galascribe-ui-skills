# Outcomes and metrics

Contents
1. Output, outcome, impact
2. Properties of a good outcome
3. Choosing a measurable outcome: steps
4. Leading versus lagging indicators
5. User-behaviour metrics
6. Outcome-to-impact mapping
7. Rewriting outputs into outcomes
8. Guardrails and metric traps
9. Thresholds and sample sizes
10. Worked example
11. Outcomes as done, as stop rule and as decision input
12. Funnel step as sub-outcome
13. From outcome to OKR

## 1. Output, outcome, impact

| Term | Meaning | Example (invoicing tool) | Time to see |
|---|---|---|---|
| Output | A thing you ship | Automatic payment reminders | Done at release |
| Outcome | A change in what people do, caused by the output | Late invoices get paid within 7 days more often | Days to weeks |
| Impact | The business result that follows from the outcome | Monthly recurring revenue and retention rise | Months |

Rules:
- Outputs are means. You are free to change them. Outcomes are what you commit to.
- Impact is the reason, outcome is the lever. You cannot steer by impact alone, because it moves too slowly and has many causes.
- A good outcome is close enough to your work that you can move it, and close enough to impact that moving it matters.

## 2. Properties of a good outcome

Check each property. An outcome that fails two or more should be rewritten.

1. Behaviour: describes what a person does (opens, finishes, returns, shares, pays, invites), not what they think or feel.
2. Observable: you can see it in data or in a session.
3. Specific group: states who (first-time buyers, admins of teams over five people).
4. Direction and size: more, fewer, sooner, with a target ("from 22% to 30%").
5. Time-bound: reachable within one to eight weeks of release.
6. Within your influence: your change can plausibly move it.
7. Linked: a believable chain to a business impact.
8. Not a solution: contains no feature name.

Fail examples and fixes:
- "Users are happier": a feeling, not observed. Fix: "fewer support contacts about export in the first 30 days".
- "Increase revenue": impact, too far away. Fix: "more trial users reach the paid plan page twice in the first week" if that is the believed lever.
- "Ship onboarding v2": output.

## 3. Choosing a measurable outcome: steps

1. Start from the business problem and the impact it hurts (revenue, cost, retention, risk).
2. List behaviours of users that would drive that impact. Brainstorm ten. Include behaviours of staff or partners if they matter.
3. For each behaviour, ask: can we see it today? If not, can we cheaply make it visible? Discard what cannot be observed.
4. For each, ask: does a change in this behaviour plausibly cause the impact? Write the causal sentence.
5. Prefer the behaviour closest to the first moment value is felt.
6. Pick one primary outcome (two at most), plus one guardrail.
7. Set a baseline: measure the current value for at least one full cycle of the product's natural rhythm (a week for weekly products, a month for monthly ones).
8. Set a target and a time window.
9. Name how it will be read: the event, the query, the tool, the person responsible.

If step 3 leaves nothing, the first work is measurement: add the event, then wait a cycle for baseline.

## 4. Leading versus lagging indicators

- Lagging indicator: measures the end result after the fact (revenue, annual churn). Reliable, slow.
- Leading indicator: measures behaviour that predicts the result (activation, repeat use in the first week). Fast, needs checking.

How to pick a leading indicator:
1. Look at users who produced the impact (kept subscribing, bought again). What did they do early that others did not?
2. Compare with users who did not. Find the early behaviour with the biggest gap.
3. Check for plausible cause rather than only correlation (does the behaviour create value, or do committed users simply do it?).
4. Pick a threshold event ("created three projects in 7 days") only if the data supports it; otherwise use a plain behaviour (created a project).
5. Re-check the link every quarter. A leading indicator that stops predicting is a vanity metric.

With no history, say so, pick the best guess and label the link as an assumption to test.

## 5. User-behaviour metrics

Measure people's actions. Rate beats raw count.

| Question | Metric shape | Notes |
|---|---|---|
| Do they arrive and start? | start rate = people who begin the task / people who see the entry point | Entry visibility matters |
| Do they finish? | completion rate, time to complete, error or retry count | Compare per step |
| Do they get value? | activation rate: share reaching the first value event within N days | Define the event by what the user gets |
| Do they come back? | returning share at day 7 or week 4 | Use cohorts by sign-up week |
| Do they use it repeatedly? | actions per active user per week, number of weeks active in 4 | Beware heavy-user skew |
| Do they tell others? | invites sent, shares, referrals accepted | Count accepted, not sent |
| Do they pay? | conversion to paid, upgrade rate, refunds | Pair with refund or cancel rate |
| Does it reduce cost? | support contacts per 100 users on a topic, manual steps per order | Needs tagging in support tool |
| Do they ask for it? | search terms, requests, fake-door clicks | Demand signal only |

Rules:
- Pick rates over totals. Totals grow with traffic.
- Use cohorts: users who joined in the same week, so changes in audience do not look like changes in behaviour.
- Count unique people, not events, unless the outcome is about frequency.
- Segment by the group named in the outcome. A total can hide a gain in one group and a loss in another.

Vanity metrics to avoid as outcomes: page views, total sign-ups with no activation, file fetch counts, time on page (ambiguous), total registered users, social likes.

## 6. Outcome-to-impact mapping

Draw a short chain, left to right. One step each.

```
Output            Outcome (user behaviour)               Business impact
------            ------------------------               ---------------
Setup checklist   More new accounts connect a data       Higher trial-to-paid
                  source in the first session            conversion
                       |
                       +-- Believed because: paid users in the last
                           quarter almost all connected data on day 1
                           (check in analytics: yes/no, number)
```

Rules for the map:
- Each arrow is a belief with a reason. Mark each "checked" or "assumed".
- Several outcomes can feed one impact. Several outputs can feed one outcome. Keep the outcome in the middle as your steering variable.
- If an outcome has no believable arrow to an impact, drop it.
- If an impact has no outcome you can observe, work on measurement first.
- Review the map after each release: did the outcome move, and did the impact follow? If the outcome moved and the impact did not, the arrow was wrong. Change the outcome, not the data.

## 7. Rewriting outputs into outcomes

Method: ask "so that what?" until you reach a behaviour of a person.

| Output | So that... | Outcome |
|---|---|---|
| Add search | people can find old documents | More returning users open a document older than 30 days |
| Redesign the pricing page | visitors understand plans | Higher share of pricing-page visitors who start a trial; fewer pre-sales "what is the difference" questions |
| Add dark mode | evening use is comfortable | More sessions after 8 pm that last over five minutes |
| Build an admin report | managers see progress | More managers open the report weekly; fewer manual progress requests |
| Add undo | fear of mistakes drops | More first-week users try the bulk edit |

Add the group, direction, size and window to finish each outcome.

## 8. Guardrails and metric traps

Guardrail: a metric that must not get worse while the outcome improves. Choose one per bet.

| Outcome | Natural guardrail |
|---|---|
| Faster checkout completion | Refund or chargeback rate |
| More sign-ups | Activation rate of new sign-ups |
| More notifications opened | Unsubscribe or mute rate |
| Shorter support time | Repeat contact within 7 days |
| Higher engagement time | Task completion rate (long time may mean confusion) |

Traps:
- Goodhart: once a metric is a target it stops measuring what you wanted. Pair metrics.
- Novelty: usage spikes in week one and decays. Read at least one full cycle, preferably two.
- Seasonality: compare like with like, or run control and variant at the same time.
- Selection: users who opt in to a beta are not typical.
- Survivorship: measuring only those who finished hides where others left. Look at each step.
- Tiny numbers: percentages on a handful of users mislead. State the counts.
- Metric gaming by design: a dark pattern can raise a number. If you would not explain the mechanism to the user, do not ship it.

## 9. Thresholds and sample sizes

Set before the test:
- Support threshold: the value that would make you continue.
- Refute threshold: the value that would make you stop or change.
- In-between zone: say what you do (extend once, or run a better test), so ambiguity is not decided after the fact.
- Sample: a workable default for qualitative tests is five to eight people per segment; for behavioural rates, aim for enough events that a change of the size you care about is visible. A rough check: with a baseline conversion around 10%, detecting a lift of a few points needs thousands of visitors per variant. If traffic is far below that, use a bigger intended effect, a longer window, a more frequent event or a qualitative test instead of an A/B test.
- If sample size cannot be reached in the window, do not run a rate test. Say so in the experiment card and pick another method.

## 10. Worked example

Business problem: new accounts on a recipe-planning app stop using it after the first week.
Impact: monthly retention and paid conversion.
Candidate behaviours: plan a week of meals, add a recipe, generate a shopping list, return on day 3, invite a partner.
Analysis: among last quarter's paying users, most generated a shopping list in the first week (assumed from a quick query; verify the count).
Outcome chosen: "New accounts that generate a shopping list within 7 days rise from 18% to 28% within six weeks of release."
Guardrail: share of generated lists that are exported or opened a second time (so lists are used, not just created).
Baseline window: the last four full weeks of new accounts.
Reading: weekly cohort query on event `list_generated` with `account_age_days <= 7`.
Output ideas (several, not one): meal-plan template prompt, "make my list" button on the planner, a day-2 email.

## 11. Outcomes as done, as stop rule and as decision input

- Done: when releases are continuous, shipping is routine and cannot mark completion. Reaching the outcome does.
- Stop rule: software can be tuned forever. The outcome target tells you when to stop and move to the next problem.
- Hypothesis judge: a hypothesis is validated by how much behaviour changed, not by whether the feature shipped.
- Decision input: the outcome decides persevere, pivot or kill. Say beforehand which result triggers which.
- Every hypothesis carries one success metric, written as an outcome. With no behaviour measure there is no sign the idea can work.
- Outcomes are often leading indicators: early signals of the behaviour you want in the end.
- Prioritising, building and design choices can all be settled by pointing at the outcome as the common reference.
- Choose a metric the team can move. A company-level figure such as revenue is too broad for one team; a narrower one such as cart abandonment is better. Check the choice by asking whether a change from this team could show up in the number within weeks.
- If stakeholders hold a feature roadmap, ask which metric it should move and how confident they are. If confidence is low, offer to take the metric as the goal and let the team pick the features.

## 12. Funnel step as sub-outcome

When the goal is far down a funnel, break it into the steps that must happen first.

Example shape: goal is a higher checkout completion rate. A prerequisite is that people add items to the cart. The leading indicator is the number of add-to-cart actions per visit. Raise that first, and use it as the test metric for work on that step.

Rules: pick the step with the biggest drop or the weakest evidence, write one metric per step, and check the link from step to goal in the data before betting on it.

## 13. From outcome to OKR

Use this when the organisation plans in objectives and key results.

| Layer | Content | Owner |
|---|---|---|
| Strategic theme | A direction set by leaders (for example, grow in one region) | Leadership |
| Objective | A qualitative aim for the quarter under the theme | Team with leaders |
| Key results | Customer-behaviour metrics with a target (the box 2 outcomes) | Team |
| Hypotheses | The team's best guesses for moving the key results | Team |

Rules:
- Key results are behaviour measures, not shipped items or dates.
- Key results define the team's "done" for the quarter.
- Align and calibrate the key results with leaders; check that they ladder up to the theme.
- Confidence falls with distance. One quarter ahead you have a few informed hypotheses, two quarters ahead fewer, three to four quarters ahead almost none. Fill later quarters with what you learn.
- Review each quarter: progress, what was learned, plan for the next, and whether the key results still hold.
