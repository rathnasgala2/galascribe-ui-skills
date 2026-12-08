# Canvas boxes 5 to 8: solutions, hypotheses, what to learn, least work

Contents
1. Box 5: solution ideas
2. Box 6: hypotheses
3. Hypothesis template
4. Combining boxes 1 to 5 into hypotheses: worked steps
5. Ranking by risk and value
6. Box 7: the most important thing to learn first
7. Box 8: the least work to learn it
8. Iterating the canvas after a test
9. A complete filled example (boxes 5 to 8)
10. Common errors summary
11. Extra rules for boxes 5 to 8

## 1. Box 5: solution ideas

Question: What could we make or change to get the user outcome and the business outcome?

Method:
1. List three to eight ideas. Include a no-build idea (a process change, a copy change, a manual service) and a very cheap idea.
2. Write each as a short phrase, with no detail.
3. Group the ideas that share an assumption. You will test the assumption, not the idea.
4. Do not pick yet. Selection happens by testing the hypotheses.
5. When ideas come from a group, run a design studio (design-and-research.md) to widen and merge.

Filled example (own), for the meal-planner retention problem:
- Day-2 email with the planned dinner for tonight.
- A "repeat last week's plan" button on the home screen.
- A share-the-list-with-partner link.
- Starter plans for common household sizes.
- A phone call or message from a person offering to help build the second plan (manual).
- Remove the sign-up wall until the first list exists.

Common errors:
- One idea only, so nothing to compare.
- Ideas that are really the same idea in different words.
- Fully designed ideas (wireframes) at this point.
- Only features; no policy, content, manual or sales changes.
- Evaluating ideas in the list by taste, not by hypothesis.

## 2. Box 6: hypotheses

Question: Which beliefs, if true, would make each idea reach the outcomes?

A hypothesis states a cause and an effect: this change leads to this outcome for these people. It is useful only when it can be shown wrong.

Parts, in this order:
1. The change (an idea from box 5, or an assumption).
2. The outcome (from box 2, or a user outcome from box 4).
3. The audience (from box 3).
4. The signal: the observable that will show it.
5. The threshold: the number or pattern that counts.
6. The period or sample.
7. The refutation: the result that makes it wrong.
8. The reason (optional but valuable): why you believe it.

Two levels of hypothesis:
- Business hypothesis: tests whether the outcome is worth chasing at all. ("If new accounts return in week two, trial-to-paid will rise.")
- Feature hypothesis: tests whether the idea moves the outcome. ("A day-2 email will raise week-two return.")

Test the business hypothesis first when its link is unproven, because a proven feature for a wrong outcome is waste.

## 3. Hypothesis template

Standard:
```
HYPOTHESIS  H__   (status: untested | running | supported | refuted)   Date: ____

We believe that [change / feature / idea]
will achieve [outcome / user behaviour]
for [audience, from box 3].

We will have confidence to proceed when we see
[signal] reach [threshold] within [period / sample].

We will treat it as wrong if [signal] stays below [lower threshold]
or if [guardrail] gets worse than [limit].

Because: [reason or evidence, or "assumed"]
Depends on: [other hypotheses that must hold]
Risk (1-5): __   Value (1-5): __   Score: __
```

Short form for small tests:
```
If we [change], then [audience] will [behaviour], measured by [metric] going from [a] to [b] in [period].
Wrong if [metric] is below [c] or [guardrail] exceeds [d].
```

Assumption form (for beliefs that precede ideas):
```
We believe that [audience] [has this problem / wants this / will pay / will do this].
We will know when we see [signal] in [number] of [number] people.
```

Validity checks (all must be true):
- Contains no vague word ("improve", "better", "easier") without a metric.
- The signal can actually be observed with what exists or what you will add.
- The threshold is stated as a number or an explicit pattern.
- A result exists that you would accept as a refutation.
- A single test can run it. If it needs three, split it.

Filled example (own):
```
H3: We believe that a button "Repeat last week's plan" on the home screen
will make returning households start a second weekly plan
for new accounts in days 8 to 14.
We will have confidence to proceed when the share of those accounts
who start a second plan reaches 20% (from 12%) within 4 weeks.
We will treat it as wrong if it stays under 15% or if the share who
edit the repeated plan drops below 50% (a sign people repeat without wanting it).
Because: interviews so far mention "doing the same dinners again".
Assumed.
```

## 4. Combining boxes 1 to 5 into hypotheses: worked steps

1. Take one idea from box 5.
2. Pull the business outcome from box 2 it targets.
3. Pull the user from box 3 who must act, and the user outcome from box 4.
4. Write the causal chain in four links:
   - Idea leads to a user behaviour (feature to action).
   - Action gives the user a benefit (action to value).
   - Benefit makes the user repeat or commit (value to outcome).
   - Outcome drives the business impact.
5. Each link is an assumption. Write each as its own sentence, mark checked or assumed.
6. Write the hypothesis for the weakest or least-checked link, or for the first link if all are unchecked.
7. Fill signal, threshold, period, refutation.

Example chain:
- Idea: "Repeat last week's plan" button.
- Link 1: Returning households will press it (assumed).
- Link 2: Repeating saves them time (assumed; interviews hint).
- Link 3: Time saved makes them use a plan a second week (assumed).
- Link 4: Second-week use leads to paying (partly checked in analytics).
- Hypothesis written for link 1 first (cheapest to test; failure kills the idea).

Rule of thumb: the first test of an idea should usually target "will anyone do the first thing", before "does the first thing lead to value".

## 5. Ranking by risk and value

Score every hypothesis on two axes.

Risk (how bad is it if we are wrong, and how little do we know):
| Score | Meaning |
|---|---|
| 1 | Evidence exists and a miss is cheap |
| 2 | Some evidence; a miss is cheap |
| 3 | Little evidence; a miss costs a sprint |
| 4 | No evidence; a miss costs weeks or trust |
| 5 | No evidence and the whole idea fails if it is false |

Value (how much does it matter if we are right):
| Score | Meaning |
|---|---|
| 1 | Minor effect on the outcome |
| 3 | Clear effect on a primary outcome for a main group |
| 5 | Moves the primary outcome materially and opens further options |

Work with this 2 by 2 view:

| | Low value | High value |
|---|---|---|
| High risk | Drop or park | Test now (top priority) |
| Low risk | Build when convenient, or skip | Build; just ship with monitoring |

Procedure:
1. Score each hypothesis for risk and value (1 to 5 each, workable default). Do it as a group, with silent scoring first, then discuss gaps of 2 or more.
2. Order: high risk and high value first; then by dependency (a hypothesis others depend on goes before them).
3. Take the top one as box 7.
4. Re-score after each test. A tested hypothesis drops in risk.

Ties: prefer the one that can be tested fastest.

Pitfalls:
- Scoring risk by how scary the build is, not by how little we know.
- Putting hypotheses you want to be true at low risk.
- Skipping value: an unlikely hypothesis about a minor effect is not worth a test.

## 6. Box 7: the most important thing to learn first

Question: What single thing, if we got it wrong, would waste the most work?

Method:
1. Take the top-ranked hypothesis from section 5.
2. Restate it as a question: "Will [audience] [do first behaviour]?" or "Is [problem] real for [audience]?"
3. Check that the answer would change what you do next (continue, change, stop). If not, pick another.
4. Write the question in one line at the bottom of the canvas.

Typical first questions by situation:
| Situation | First question |
|---|---|
| New product, no customers | Does the problem exist, and do they act on it today? |
| New feature on an existing product | Does anyone look for it, and will they use it twice? |
| Redesign | Is the problem in the current design, or somewhere else (price, trust, content)? |
| Pricing change | Does the target group pay at that price, and does the change move who signs up? |
| Onboarding | Where, specifically, do people stop, and why? |
| Marketplace | Will the scarcer side show up without the other? |

Common errors: choosing the question you can answer easily; choosing several questions; phrasing the question as "do they like it".

## 7. Box 8: the least work to learn it

Question: What is the smallest, fastest, most honest test that would answer the question in box 7?

Method:
1. List three or more ways to answer the question, from no-build (read data, ask, observe) to build.
2. For each, note cost (hours or days), time to result, evidence strength (weak, medium, strong, see experiments-and-mvps.md) and any ethics concern.
3. Pick the cheapest that gives evidence strong enough to change your decision.
4. If the cheapest is too weak, try the next. If two options are close in cost, pick the stronger.
5. Fill an experiment card (experiments-and-mvps.md) with signal, thresholds, sample, period, owner and decision rule.
6. Set a date for the review.

Questions to check the choice:
- Could this be answered with data we already hold?
- Could we ask five people today?
- Is there a way to fake the experience for a few people?
- Does the experiment test behaviour, or only opinion?
- Will the result arrive in under two weeks?

## 8. Iterating the canvas after a test

After the test, update in this order:
1. Box 6: mark the hypothesis supported, refuted or inconclusive; add new hypotheses the test revealed.
2. Box 3 and 4: edit personas and benefits for any facts learned.
3. Box 1 and 2: if the problem or outcome was wrong, rewrite them. Say so in the learning log.
4. Box 5: add new ideas; strike ideas that depend on a refuted belief.
5. Box 7 and 8: re-rank and pick the next test.

Keep old versions. A history of canvases is a short story of what the team learned.

## 9. A complete filled example (boxes 5 to 8)

Context: the meal-planner retention problem from canvas-problem-users.md.

Box 5 solution ideas: day-2 email, repeat-last-week button, partner-share link, starter plans, personal help message, remove sign-up wall.

Box 6 hypotheses (with scores risk/value):
- H1: Week-one users can be reached by a day-2 email and will open the app from it. (R3, V4)
- H2: Households want to repeat last week's plan. (R4, V5)
- H3: Households share lists with a partner, and sharing brings the partner in as a second user. (R4, V4)
- H4: Starter plans reduce time to first plan below five minutes and raise completion. (R2, V3)

Box 7: Do returning households want to repeat a plan at all? (H2 is high risk and high value, and the other ideas depend partly on it.)

Box 8: Options:
- Read analytics: how many accounts that have a week-two session reopen last week's plan? (free, 1 hour, medium strength; may not exist).
- Ask five lapsed users how they plan week two (1 day, medium strength; opinion).
- Fake door: a "Repeat last week's plan" button that logs a tap and says "coming soon, we will email you when ready" (half a day, medium to strong behaviour; low harm).
- Build the real repeat feature (3 days, strongest, costly).
Choice: fake door to all accounts in days 8 to 14 for two weeks, plus the analytics query today.
Signal: tap rate among eligible visitors. Support if at least 15% tap; refute if under 6%; between: extend one week and ask tappers one question.
Decision rule: support, build the feature thin; refute, drop H2 and test H3.

## 10. Common errors summary

- Skipping boxes 1 to 4 and starting at box 5.
- Hypotheses written for the plan, not for the weakest link.
- Ranking by gut ("this is obviously the biggest") with no scores and no discussion.
- No threshold or no refutation line.
- Test chosen for convenience (the tool the team likes) rather than the question.
- Canvas treated as a one-time form. Update after every test.

## 11. Extra rules for boxes 5 to 8

Box 5, solutions:
- Box 5 holds outputs: features, programs, policies, new systems, pricing and business-model changes, and non-technical options (a process, a script, a person). Include small fixes, large changes and odd ideas. Capture long-held pet ideas here so they are tested instead of lobbied for.
- Solutions come after the constraints in boxes 1 to 4. Without them, ideas solve the wrong problem for the wrong person or scatter.

Box 6, hypotheses:
- Template in words: "We believe [business outcome from box 2] will be achieved if [user from box 3] attains [benefit from box 4] with [feature from box 5]." Each slot is filled from a box.
- To find a sensible combination, move notes between boxes and pair them in different ways until a pairing reads as believable. Write several hypotheses, not one.
- Writing a hypothesis is the first draft of the story you will tell to win support. If you do not believe it yourself, you will not convince anyone.
- Declare assumptions while you go through the boxes. Each hypothesis should rest on a short list of assumptions you can name.
- Every hypothesis needs a success measure from box 2 and one change in behaviour that shows it worked. Outcomes are the success criteria; the hypothesis is judged by how much behaviour moved.
- If you cannot say what would prove a hypothesis, the outcome is unclear. Go back to box 2.
- Keep one feature or one idea per hypothesis, so that a result can be traced.
- Do not let hypotheses linger. After a test either raise confidence and move it to build, or discard it.
- Low-value items that the market requires (taking payments, a legal page) may still be built without a test. High-risk, low-value items are discarded.

Box 7, most important thing to learn:
- Step 1: each discipline lists the risks it sees (technical, marketing, design, business, brand, legal). Treat every list as valid.
- Step 2: pick the one that, if wrong, breaks the hypothesis, and phrase it as a question.
- Early in a hypothesis rank value risk above feasibility risk: first ask whether anyone wants it, then whether you can build it. (Example question: "Does anyone want to add many people at once?")
- Learning is a risk conversation. List what could break the hypothesis, not what you hope to confirm.

Box 8, least work to learn it:
- Pick the smallest experiment for the box 7 risk. Examples: customer interviews with people matching the box 3 profile (a workable default is ten), a landing page test, a paper prototype, an A/B test.
- Each positive result justifies a more costly, higher-fidelity test. A negative result sends you to pivot, kill, or return to the canvas and check which assumptions still hold.
- Run the loop: after each experiment return to box 7 and pick the next biggest risk.
- Treat box 8 as a reminder that experiment design takes care (sample, signal, threshold), and use the experiment card for that.
