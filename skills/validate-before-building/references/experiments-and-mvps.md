# MVPs and experiments

Contents
1. Two meanings of MVP
2. Deciding what to learn
3. The truth curve: effort versus evidence
4. Choosing an experiment: decision table
5. Experiment types (each: what, when, how, cost, strength, ethics, pitfalls)
   5.1 Existing data and desk checks
   5.2 Landing page test
   5.3 Feature fake (button to nowhere, fake door)
   5.4 Wizard of Oz
   5.5 Concierge
   5.6 Paper and clickable prototypes
   5.7 Coded prototype with live data
   5.8 A/B test
6. Prototype fidelity choice
7. Experiment card template
8. Reading results: strength and honesty rules
9. Common errors
10. Words, expectations and what to do after a result

## 1. Two meanings of MVP

| Meaning | What it is | Used for | Size |
|---|---|---|---|
| MVP as experiment | The smallest thing that can answer one question about the idea. Often not a product: a page, a form, a manual service. | Learning whether to build | Hours to days |
| MVP as first release | The smallest version of the product that people can really use and get value from. | Delivering and measuring value in the market | Weeks |

Rules:
- Say which you mean. Confusing them gives either a "minimum" that nobody can use or an experiment that is built like a product.
- Order: run experiment MVPs until the core assumptions hold, then build the release MVP. After release, keep experimenting.
- Viable means it delivers value to a real person for a real task. If it does not, it is a demo, not a release.
- A release MVP is a bet with a metric. It needs the same card as an experiment.

## 2. Deciding what to learn

Before choosing a method, fix the learning goal.

1. Take the top hypothesis (canvas box 7).
2. Name the decision it feeds: build, change, drop, or choose between options.
3. Write the question in the form "Will [who] do [what] under [condition]?" or "Is [fact] true for [who]?"
4. Choose the type of knowledge needed:
   - Need: is the problem real? Behaviour evidence of the problem (they already spend time or money on it).
   - Demand: will they choose a solution? Commitment action (sign up, pre-order, give time).
   - Usability: can they use this design? Observed task success.
   - Value: do they get the benefit after using it? Repeat use or reported outcome.
   - Feasibility: can we build or operate it at an acceptable cost? Spike, estimate, manual run cost.
5. Match to the strength table in section 3.

If there is no decision the result could change, the test is entertainment. Drop it.

## 3. The truth curve: effort versus evidence

Plot each method by effort (x) and strength of evidence (y). Evidence rises with effort, but not evenly: some cheap methods give a lot of truth for their cost.

```
Evidence
  strong |                                   . live A/B   . real feature
         |                      . coded prototype w/ live data
         |            . concierge  . Wizard of Oz
  medium |   . fake door/button  . clickable prototype
         |  . landing page test
         | . interviews (past behaviour)
  weak   | . opinion survey, "would you use this"
         +-----------------------------------------------> Effort
          hours      days            weeks          months
```

How to use it:
1. Start at the left and move right only until the evidence is strong enough for the decision at hand.
2. A decision to spend two days needs less evidence than a decision to spend two months. Match them.
3. Move right when the cheaper test is inconclusive, or when the question cannot be answered by that type of test (feel, performance, scale).
4. Do not jump to the right edge because it feels safe.
5. Evidence strength depends on behaviour, realism, commitment and sample, not on the tool.

Strength guide:
- Weak: what people say they would do; internal opinion; small unrepresentative sample.
- Medium: what people do in an artificial setting; low-cost actions (a click).
- Strong: what people do in real conditions at a real cost to them (time, money, data, reputation), repeated.

## 4. Choosing an experiment: decision table

| If the question is | And you have | Use |
|---|---|---|
| Is the problem real and how do people cope? | Access to 5 people or past data | Interviews on past behaviour; data check |
| Do people want something like this? | Traffic or an audience | Landing page test |
| Will people reach for this feature on the existing product? | Live product with traffic | Feature fake |
| Will the experience work if it were real, and what must the real system do? | A few users, one person to operate it | Wizard of Oz |
| Is the service worth doing at all, and what does the customer really need? | A handful of willing customers | Concierge |
| Can people understand and complete the flow? | 5 users | Paper or clickable prototype |
| Does it work with real data, speed, and edge cases? | Real data feed, small audience | Coded prototype with live data |
| Which of two variants performs better? | High traffic (thousands per variant) | A/B test |
| Is it feasible to build? | Engineers | Technical spike (time-boxed, discard the code) |

Cost order, cheapest first: data check, interview, landing page, feature fake, paper prototype, clickable prototype, concierge, Wizard of Oz, coded prototype, A/B test, full build. Some overlap, but use this order when in doubt.

## 5. Experiment types

### 5.1 Existing data and desk checks
- What: look at analytics, search logs, support tickets, sales notes, competitor behaviour, prior research before running anything new.
- When: always first.
- How: write the question; write the query; read; record counts, not impressions.
- Cost: minutes to hours. Strength: weak to medium; depends on data quality. Shows what happened, not why.
- Ethics: respect data protection; use aggregated data where possible.
- Pitfalls: data you have only covers existing users, not people who left or never arrived.

### 5.2 Landing page test
- What: a single page that describes the value of the idea and offers a way to act (join a list, request access, start a pre-order). No product behind it yet.
- When: testing demand and message for a new offer, with traffic you can drive or already have.
- How:
  1. Write the value proposition in the audience's words: who, problem, benefit, how it works in one line.
  2. One call to action. Capture the least you need (an email).
  3. Send targeted traffic: a mailing list, a community post, a small ad spend.
  4. Measure: visitors, action rate, source split.
  5. Optional: a one-question follow-up to those who act.
- Thresholds: set before. As a rough orientation only, a click-to-sign-up rate of a few percent from well-matched traffic may be encouraging, but the right bar depends on traffic quality and your goal; compare variants of the message, or compare against a known baseline from your channel.
- Cost: hours to two days, plus ad spend if any. Strength: medium (an email is a cheap commitment).
- Ethics: do not describe features that do not exist as if they exist. State "coming soon" or "early access". Do not take payment unless you can deliver or refund. Tell sign-ups what they signed up for and follow up honestly.
- Pitfalls: traffic from the wrong audience; the page tests the copy, not the product; email sign-up inflates interest.

### 5.3 Feature fake (button to nowhere, fake door)
- What: an entry point to a feature that does not exist. It records the click, then tells the person the truth and offers something (a waiting list, a short question).
- When: a live product has traffic and you ask "will anyone look for this?"
- How:
  1. Place the entry point where the real feature would live, with real wording.
  2. On click, show a short honest message: "We are testing this. Tell us what you wanted to do" and a short field or a "notify me" option.
  3. Log: impressions of the entry point (eligible views), clicks, follow-up responses.
  4. Compute click rate on eligible views; segment by user group.
  5. Run for a fixed window; then remove or build.
- Cost: hours. Strength: medium for interest (a click is cheap); strong enough to kill an idea nobody clicks.
- Ethics: do not mislead on money or safety. Do not show to a user mid-critical task. Keep the number of fakes low to protect trust. Say it is not available yet; never fail silently.
- Pitfalls: curiosity clicks; a button that is hard to see gives a false negative; label wording changes the rate; do not run a fake door on paying users for something they already expect.

### 5.4 Wizard of Oz
- What: the user sees an interface that seems automatic; a person behind it does the work by hand.
- When: the value depends on a hard, costly system (recommendations, matching, parsing, an assistant) and you want to know if the result is worth building before building it.
- How:
  1. Build only the front: form, chat, or screen.
  2. Define what the operator does and how fast (service level).
  3. Run with five to twenty users for one to three weeks.
  4. Log inputs, the manual steps taken, time spent and how users react to results.
  5. Review: which steps repeat enough to automate? What do users ignore?
- Cost: days of build plus operator time; scales poorly. Strength: strong for value and usage, medium for scale and economics.
- Ethics: tell users afterwards (or beforehand if sensitive) that a person helped. Protect data the operator sees. If the product claims AI or automation, do not claim it falsely in marketing; keep consent clear.
- Pitfalls: operator quality above what automation will reach; a hidden cost that makes the economics look better than they are.

### 5.5 Concierge
- What: you deliver the service to a few customers openly by hand, with no front-end illusion. The customer knows a person is doing it.
- When: you do not yet know what the service should be; you want to learn the customer's real process and get paid or committed early.
- How:
  1. Pick three to ten customers in the target group.
  2. Agree the outcome and the period.
  3. Do the work by hand with the simplest tools (a document, spreadsheet, email).
  4. Record each step, time spent, what they asked for that you did not expect.
  5. Ask for payment or commitment at a fair level if appropriate.
  6. Write the steps as the draft of the product.
- Cost: your time; high per customer. Strength: strong for need and value; low for scale.
- Ethics: be open that it is manual; deliver what you promise; handle customer data with care.
- Pitfalls: becoming a consultancy; ignoring the cost per customer; learning only from friendly customers.

### 5.6 Paper and clickable prototypes
- What: sketches or linked screens that let people walk a flow. Paper: hand sketches, cards. Clickable: a screen tool or simple HTML with links and no logic.
- When: testing whether people understand the concept and can complete the main task; comparing options; before any code.
- How:
  1. Define the task the user must do ("plan next week's dinners").
  2. Prepare only the screens on the path, plus common wrong turns.
  3. Run with five users. Ask them to think aloud. Do not explain or help.
  4. Record where they hesitated, mis-tapped, said something unexpected.
  5. Fix and run again with three more.
- Fidelity: see section 6.
- Cost: hours to two days. Strength: medium for usability and comprehension; weak for demand and long-term value (no real stakes).
- Ethics: say it is a prototype; avoid collecting real personal data.
- Pitfalls: people behave politely in a prototype; polish draws comments on colour; testing with colleagues.

### 5.7 Coded prototype with live data
- What: a thin working version, with real data, real performance and real edge cases, for a small audience. Corners are cut on structure, polish and scale; the user-visible path works.
- When: the question depends on realism (speed, data quality, feel, integration) or you need repeated use over time.
- How:
  1. Choose the thinnest vertical slice.
  2. Hide it behind a flag; roll to a small group (a workable default: 1% to 10%, or a named list).
  3. Instrument events and errors.
  4. Run for a full usage cycle.
  5. Decide: finish, rework or remove. Remove or harden within a set date.
- Cost: days to two weeks. Strength: strong for value and usability; medium for scale.
- Ethics: real users, real data, real consequences. Do not experiment with money, health, safety, privacy or legal exposure without safeguards and a way to undo.
- Pitfalls: prototype code that quietly becomes the product; no cleanup date; sample not representative.

### 5.8 A/B test
- What: show two versions to comparable groups at the same time and compare a metric.
- When: you have a clear metric, enough traffic, and a choice between specific variants; optimisation after the core idea is validated.
- How:
  1. Write the hypothesis, metric, guardrail and minimum effect that matters.
  2. Estimate the required sample (section 9 of outcomes-and-metrics.md). If it cannot be reached in two to four weeks, do not use an A/B test.
  3. Randomise by user, not by session, so one person sees one variant.
  4. Run at least one full weekly cycle; do not stop early on a lead.
  5. Check balance (variant counts about equal), then read results.
- Cost: build both variants plus tooling; days to weeks. Strength: strong for which of the two variants wins on the metric; says nothing on why, or on ideas you did not test.
- Ethics: avoid tests that harm one group (price discrimination without disclosure, hiding safety information). Do not use deceptive patterns to win.
- Pitfalls: small samples; many metrics checked until one looks good; running multiple tests that interact; novelty effect; testing trivia.

## 6. Prototype fidelity choice

Fidelity has several dimensions: visual polish, content realism, interaction depth, data realism. Raise only the dimension the question needs.

| Question | Visual | Content | Interaction | Data | Form |
|---|---|---|---|---|---|
| Does the idea make sense? | Low | Real wording of the key claim | None | None | Paper, text, sketch |
| Do they understand the layout and flow? | Low to medium | Real labels | Clickable path | Sample | Clickable screens |
| Can they complete the task unaided? | Medium | Real labels and messages | Full path with errors | Realistic samples | Clickable with branches or simple code |
| Is the content right (wording, tone, sort order)? | Low | Real content, many items | Limited | Real | HTML page or doc |
| Does it feel fast and right? | Medium to high | Real | Full | Live | Coded prototype |
| Does the visual design carry trust or brand? | High | Real | Limited | Sample | High-fidelity mockup (use visual-polish) |

Rules:
- Start low. Move up one level only when the lower level has answered its question.
- Polish invites comments on polish. If you need feedback on flow, keep visuals rough.
- Low fidelity gives fast change, so run several rounds.
- Never present a high-fidelity mock as evidence of demand.
- For an agent: the quickest honest prototype is often a plain HTML page with real text and a stubbed backend. Keep styling to defaults.

## 7. Experiment card template

```
EXPERIMENT CARD  E__    Hypothesis: H__    Owner: ____    Dates: ____ to ____

Question (what we need to learn): ________________________________
Decision it feeds: ______________________________________________
Method: [data | interview | landing page | fake door | Wizard of Oz | concierge | clickable | coded | A/B]
Audience and how they are reached: ______________________________
Sample / traffic needed and expected: ____________________________
What exactly is built or prepared: ______________________________
Cost: ___ hours/days   Cost if wrong: ___________________________
Evidence strength: weak | medium | strong   Why: ________________

Metric / signal: ________________________  (event names: ______)
Baseline: _____   Support threshold: _____   Refute threshold: _____
In-between result means: ________________________________________
Guardrail: _______________________   Limit: ______
Period: ___ days (includes at least one full cycle of: ______)

Ethics and disclosure: ___________________________________________
Rollback / cleanup (what is removed, by when): ____________________

Decision rule:
  Persevere if: ______   Pivot if: ______   Kill if: ______

Results (fill after): counts, rates, notes (facts only)
Interpretation: ____________________
Decision and date: __________________
Next hypothesis: ____________________
```

Filled example (short, own):
```
E4  H2  Question: Do returning households look for a repeat-plan action?
Method: fake door on the home screen for accounts aged 8-14 days.
Sample: about 900 eligible accounts expected in 14 days.
Cost: 4 hours. Strength: medium (clicks, no value).
Signal: tap rate on eligible views. Baseline: none.
Support >= 15%. Refute < 6%. In between: extend 7 days and ask tappers one question.
Guardrail: week-two return must not fall by more than 2 points.
Ethics: screen says "Not ready yet. Tell us what you wanted." No payment.
Cleanup: remove the entry point on day 15.
Persevere if >= 15%: build thin repeat. Kill if < 6%: drop H2.
```

## 8. Reading results: strength and honesty rules

1. Compare to the thresholds written before. Do not move them.
2. Report counts and denominators, not only percentages.
3. A result below the refute line kills or changes the idea; say so.
4. In the middle: either extend once with a fixed new date, or run a stronger test. Do not average yourself into a pass.
5. Label evidence strength with the result. Never write "validated" for a medium result; write "supported by a behavioural signal of medium strength".
6. Read the failure cases: why did people not click, finish or return? Use five conversations.
7. Check segments, but call any segment finding a new hypothesis, not a result.
8. Avoid peeking: set the stop condition (date or sample) and keep to it.
9. Record the result in the learning log (design-and-research.md).

## 9. Common errors

- Building a real feature to answer a demand question.
- Using an A/B test on low traffic.
- Using an opinion survey ("would you use it?") as proof of demand.
- Treating a fake door click as proof of value.
- No cleanup date for a prototype in production.
- Taking money for something that does not exist.
- Running a test with no way to read the outcome (no event, no query).
- Success threshold decided after seeing the data.
- Testing with colleagues and friends only.

## 10. Words, expectations and what to do after a result

Naming:
- The term "MVP" now means many things: phase one, the worst product we can get away with, as much as fits before launch. Many of these assume a shipped product.
- For early work, say "experiment". It tells stakeholders to expect temporary, learning-focused output, not a release. Keep "MVP" for a first release that people can really use, and say that you mean that.
- An experiment need not be viable or a product, especially early. Viability can itself be the assumption under test.
- The original sense of MVP was a real product sized to what the company and customer need now: it must work, be secure and perform, but need not serve every customer at scale. It is a learning tool for deciding where to expand, cut back or add.
- The other sense is the smallest thing you can make or do to test a hypothesis, which need not be code.
- Agree one set of definitions with the team and stakeholders and write them down.

Keep the minimum honest:
- An MVP is the least work that can confirm or refute a hypothesis. It is not a cut-down version of the final product.
- A hypothesis keeps "minimum" and "viable" from drifting. When the scope grows, ask which hypothesis the extra item tests.

After a result:
1. Question the assumed solution. If the first idea is a big system (say, a recommendation engine), ask what narrower problem is underneath and test that.
2. Test the need with the cheapest option first, such as manually curated content before building an engine.
3. If the metric did not move, form a different hypothesis. Do not build more of the same.
4. If it moved, split by segment (region, plan, device) to see where it works best, and refine the hypothesis.
5. Build the complex version only when business data shows it is needed.
6. Repeat until the product is truly minimal and truly viable.

Fidelity rises as evidence accumulates: sketch, then clickable prototype, then coded prototype, then release.
