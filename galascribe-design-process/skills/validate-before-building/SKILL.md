---
name: validate-before-building
description: "Turns a feature request into a testable bet before any UI is built: problem statement, outcome, proto-persona, assumptions ranked by risk, hypothesis, the cheapest experiment, the signal to read and a persevere, pivot or kill decision. Use when asked to build, plan or scope a new feature, screen, flow, onboarding, pricing page or redesign; when a request names a solution but no user outcome; when someone says 'just build it and see', 'do we need an MVP', 'what should we test first', 'write a hypothesis', 'fill in the canvas', 'run a design studio' or 'set up a weekly research rhythm'; when choosing between a sketch, a fake door, a prototype and real code; or when a spec lists features instead of outcomes."
---

# Validate before building

This skill turns a request to build something into a small, testable bet: an outcome, a hypothesis, the cheapest test and a decision rule.
Work in a loop: think (hypothesis and signal), make (the least that tests it), check (real people or traffic, then decide).
It also tells a solo coding agent when to push back, when to just build, how to instrument the build and how to report what was learned.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the exact values, tables, templates and worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- references/foundations-and-principles.md: read when you need the working model: what design thinking, agile, lean startup and UX design each change in practice, and the full principle set (team, culture, process) with how to apply each, the think, make, check loop, five working rules, waste and formality, and when this approach fits poorly.
- references/outcomes-and-metrics.md: read when choosing or checking an outcome: outputs versus outcomes versus impact, leading indicators, user-behaviour metrics, outcome-to-impact mapping, metric traps, outcomes as done and stop rule, funnel sub-outcomes and OKRs.
- references/canvas-problem-users.md: read when filling boxes 1 to 4 of the canvas: business problem, business outcomes, users, user outcomes and benefits. Holds the canvas template, problem statement template, proto-persona template and validation method, pre-work, problem statement forms, outcome families and persona rules.
- references/canvas-hypotheses.md: read when filling boxes 5 to 8: solutions, hypotheses, most important thing to learn, least work to learn it. Holds the hypothesis template, combining method, ranking tables and extra rules for each box.
- references/experiments-and-mvps.md: read when choosing a test: two meanings of MVP, truth curve, eight experiment types with cost, strength and ethics, fidelity choice, experiment card template, plus naming, stakeholder expectations and what to do after a result.
- references/design-and-research.md: read when running a design studio, setting a design system role, working with a distributed team, or planning interviews, monitoring and synthesis. Holds the interview guide, learning log and the sprint-paced research rules.
- references/agile-and-org.md: read when fitting this into sprints, backlogs, roadmaps, dual-track work, or when managing up and facing organisational resistance. Also holds sprint terms, design sprints, many-team coordination, resistance tactics, guardrails and sandboxes.
- references/agent-playbook.md: read first when you are a solo coding agent asked to build a feature. Holds the track decision table, minimum brief, instrumentation checklist, results report and the decision rules.

## When to use / when not

Use it when:
- A request says "add X" and does not say what should change for a person.
- You are about to build a new screen, flow, onboarding step, paywall, dashboard or redesign.
- Someone wants a full build "to see if people like it".
- A plan is a feature list with no success measure.
- Two people argue about a design and nobody has evidence.
- You must choose how real a prototype should be.
- You must plan research, an experiment or a learning cadence.

Do not use it when:
- The task is a bug fix, typo, dependency bump, refactor or performance fix with no change to what people do.
- The behaviour is already specified and not in doubt (legal text, an accessibility fix, a required export format, a contract).
- The user says the evidence exists and wants the build. Write the assumption in one line and build.
- The build takes under an hour, is reversible in one step and is visible to few people. Build it, instrument it, watch it.

Neighbouring skills: visual-polish (how it looks), usability-review (scannable pages, navigation, running user tests), intuitive-controls (signifiers, feedback), interaction-details (single small interactions), apple-platform-ui, design-review (verdict on a demo). This skill decides whether and what to build, and how to learn from it.

## Core rules

Each rule: the rule, why, how to apply.

### 1. Aim at outcomes, not outputs
- Rule: Define success as a change in what a named group of people do, not as something shipped.
- Why: A shipped feature that changes nothing is cost. An output can be complete and still fail.
- Apply: Write "[group] will [behaviour] more/less/sooner". If you cannot name a behaviour, you do not yet know why you are building it. Details: references/outcomes-and-metrics.md.

### 2. Name the impact chain
- Rule: Link output to outcome to impact. Output: what you ship. Outcome: the behaviour change. Impact: the business result that behaviour change should produce.
- Why: Outcomes can be measured within days; impact takes months. Without the link, you either measure nothing or wait too long.
- Apply: Pick one outcome that is a leading indicator of the impact and is observable inside two weeks of release. Write the link as a belief ("if X does Y more, revenue rises because Z").

### 3. Every plan is a stack of assumptions
- Rule: List what you believe but have not checked, in four groups: business, user, problem, solution.
- Why: Plans die at the unchecked belief. Unwritten beliefs cannot be tested.
- Apply: Five to ten sentences that could be false. Rank them by risk times uncertainty (rule 7).

### 4. Start from a problem statement with no solution in it
- Rule: Say what is going wrong, for whom, and what better looks like, before proposing a fix.
- Why: A solution without a stated problem cannot be judged. You will defend it instead of testing it.
- Apply: Use the problem-statement template in references/canvas-problem-users.md. Delete any solution noun from it.

### 5. Users are a guess until contact proves them
- Rule: Describe the likely user as a labelled proto-persona: situation, goal, pain, current workaround, what would make them switch.
- Why: Hidden pictures of "the user" decide designs. Writing them down exposes them to correction.
- Apply: Mark every persona "assumed". No invented names, ages, hobbies or quotes. Validate with five to eight real contacts and edit.

### 6. Write each idea as a hypothesis that can lose
- Rule: A hypothesis names the change, the outcome, the audience, the signal, the threshold and the period, and says what result counts as wrong.
- Why: A requirement cannot be wrong. A hypothesis can, and that is what produces learning.
- Apply: Template in references/canvas-hypotheses.md. Set the thresholds before you look at any data.

### 7. Test the riskiest assumption first
- Rule: Pick the assumption that is most damaging if false and least evidenced.
- Why: Testing safe beliefs teaches nothing. A fatal flaw found late costs the most.
- Apply: Score damage 1 to 5 and uncertainty 1 to 5 (a workable default). Multiply. Take the top. If it is "anyone wants this", test demand before the interface.

### 8. Ask: what is the most important thing to learn, and what is the least work to learn it
- Rule: Two questions drive every experiment. First the learning goal, then the cheapest honest way to get it.
- Why: Effort beyond what the question needs delays the answer.
- Apply: Walk the truth curve (references/experiments-and-mvps.md): choose the cheapest experiment whose evidence is strong enough to change your decision. If no result could change your decision, do not run it.

### 9. Behaviour beats opinion
- Rule: Weight evidence by whether people did something, how costly it was for them, and whether it was real.
- Why: People say yes to be polite. Clicks, sign-ups with an email, deposits and repeat use are harder to fake.
- Apply: Rank signals: observed repeated use of the real thing, then paid or committed action, then completed task in a prototype, then clicked fake door, then said they would, then liked it. Never promote a lower signal to a higher one.

### 10. Small batches, short loops
- Rule: Ship or test the smallest slice that yields a signal, then decide.
- Why: Small batches reduce waste and let you change direction cheaply.
- Apply: A test that cannot finish in one to two weeks is probably too big. Split it.

### 11. Continuous, shared research
- Rule: Meet or watch three real users on a fixed weekly slot. Everyone who builds attends at least some sessions.
- Why: Findings seen first-hand change behaviour. Reports read later do not.
- Apply: references/design-and-research.md. Keep a learning log (templates in references/agent-playbook.md and design-and-research.md).

### 12. Externalise and share work early
- Rule: Put rough work where the team can see and change it. Replace documents with sketches, prototypes, tests and working software.
- Why: Hidden drafts get polished before they get challenged. Deliverables are not the goal; shared understanding is.
- Apply: Output of a session is small and written down: a canvas, a hypothesis list, a sketch photo, a decision.

### 13. Allow failing experiments
- Rule: A test that proves an idea wrong is a success if it was designed to.
- Why: Teams that punish failed ideas stop testing and start defending.
- Apply: Report refuted hypotheses with the same prominence as confirmed ones. Record what changed as a result.

### 14. Be honest with people in tests
- Rule: Never take money, sensitive data or irreversible commitment for something that does not exist; disclose fakes afterwards.
- Why: Trust is the asset you are testing with.
- Apply: Ethics notes per experiment in references/experiments-and-mvps.md.

## Procedure: building (agent or team)

1. Restate the request as person, situation, behaviour. If only a solution is named, work back to the outcome. If you cannot, ask the owner one question: what should people do differently once this exists?
2. Decide the track: just build, push back and test first, or ask. Use the table in references/agent-playbook.md.
3. Write the minimum brief (half a page): problem statement, business outcome, user, user outcome, assumptions, hypothesis. Template in references/agent-playbook.md.
4. Rank assumptions. Pick the riskiest one. State why in one line.
5. Ask the two questions: most important thing to learn, least work to learn it. Propose the experiment as an experiment card.
6. Set the signal: metric, threshold for support, threshold for refutation, sample size or period, decided before the test. Include a guardrail metric (something that must not get worse).
7. Choose fidelity from the lowest level that answers the question (references/experiments-and-mvps.md).
8. Build only the test scope. Cut settings, empty-state polish, edge cases and extra screens the test does not need. Put a one-line comment or note naming the hypothesis id and the removal or finish condition.
9. Instrument before release: events, variant flag, timestamp, a way to read results (references/agent-playbook.md). No instrumentation, no release.
10. Run for the planned period. Do not peek and stop early on a good-looking number.
11. Report: facts first, interpretation second, decision third (persevere, pivot or kill) with the reason in one paragraph.
12. Update the assumption list and learning log. Return to step 4.

If you cannot run a live test (no users, no traffic, no analytics), do steps 1 to 6 in writing, hand the owner the cheapest test, and say plainly that nothing was tested. Never invent user feedback, numbers or quotes.

## Procedure: reviewing an existing plan, spec or ticket

1. Find the outcome. If the doc lists features only, mark it "output list" and write the missing outcome as a question.
2. Find the problem statement. If it contains a solution, strip it and see if a problem remains.
3. List the hidden assumptions behind each feature (who wants it, how often, why now, why this fix).
4. Check each hypothesis for the six parts: change, outcome, audience, signal, threshold, period, plus the "wrong if" line.
5. Check the experiment: is it the cheapest test of the riskiest assumption? Is the evidence strong enough to change the decision?
6. Check the instrumentation: can the signal be read after release?
7. Check the decision rule exists before the data does.
8. Write findings as: defect, why it matters, the fix (a rewritten line). Lead with the defects.

## Review checklist

- [ ] Outcome is a behaviour change. Failure: "launch the settings page".
- [ ] Named group, not "users". Failure: "all users" with no situation.
- [ ] Problem statement has no solution. Failure: "we need a wizard".
- [ ] Impact chain is written (output, outcome, impact). Failure: no link to why it matters.
- [ ] Assumptions listed and falsifiable. Failure: a list of facts everyone agrees on.
- [ ] Riskiest assumption chosen with a score and reason. Failure: test targets the easiest item.
- [ ] Hypothesis has change, outcome, audience, signal, threshold, period and "wrong if". Failure: any slot empty.
- [ ] Thresholds set before data. Failure: success defined after the result.
- [ ] Guardrail metric named. Failure: a gain that hides a loss (conversion up, refunds up).
- [ ] Test is the cheapest that can change the decision. Failure: two-week build for a question a fake door answers.
- [ ] Fidelity matches the question. Failure: polished mockup used to test demand.
- [ ] Only test scope built. Failure: extra screens and settings with no link to the hypothesis.
- [ ] Instrumentation exists and was verified firing. Failure: release with no events, or events never checked.
- [ ] Sample or period is realistic for the traffic. Failure: A/B test planned on 40 visitors a week.
- [ ] Evidence strength is stated. Failure: an opinion survey reported as proof of demand.
- [ ] Observations separated from interpretation. Failure: "users hated it" with no record of what they did.
- [ ] Decision recorded: persevere, pivot or kill, with reason. Failure: result shown, nothing changes.
- [ ] Fakes are disclosed, no money or sensitive data taken for a nonexistent product. Failure: payment form for a feature that is not built.
- [ ] Invented content is labelled. Failure: made-up personas, quotes or statistics shown as findings.
- [ ] Learning log updated. Failure: the same question is asked again next quarter.

## Common before and after

Feature as goal.
- Before: "Goal: add a recommendations carousel to the home page."
- After: "Outcome: more first-time visitors open a second article in session one. Idea to test: a three-item row under the first article."

Hypothesis that cannot fail.
- Before: "A cleaner checkout will improve the experience."
- After: "Removing forced account creation will raise completed purchases from first-time buyers from 38% to 44% or more within 14 days. Wrong if completion stays under 40% or refund rate rises above 4%."

Agent builds first.
- Before: Given "add a notification centre", the agent writes inbox, settings, preferences and push.
- After: The agent replies with outcome, riskiest assumption (people will open a list of past events), the least work to learn it (a badge with a count and a plain list, no settings), the signal, and builds only that.

## Quick decision tables

Which track for this request (full version in references/agent-playbook.md):

| Situation | Do |
|---|---|
| Defect, compliance, accessibility, specified behaviour | Build. No hypothesis needed. |
| Small, reversible, few people affected | Build, add one event, name the metric, note the assumption. |
| Outcome missing | Ask one question; if no answer, propose an outcome and go on. |
| No evidence, over a day of work, visible to many | Push back: offer two cheaper tests with costs and a recommendation. |
| Money, privacy, safety or legal exposure | Push back and ask for an explicit owner decision plus safeguards. |
| Owner decided and accepts risk | Build with flag and metric. Mention the concern once only. |

Which test for which question (full version in references/experiments-and-mvps.md):

| Question | Cheapest honest test | Strength |
|---|---|---|
| Is the problem real? | Past-behaviour interviews, support and search data | Weak to medium |
| Will anyone want this? | Landing page, or fake door in a live product | Medium |
| Will they use it, and does it help? | Wizard of Oz, concierge, thin coded slice behind a flag | Strong |
| Can they understand and finish it? | Paper or clickable prototype, five people | Medium |
| Which of two variants wins? | A/B test, only with enough traffic | Strong |
| Can we build it? | Time-boxed spike, code discarded | Strong for feasibility |

Evidence ladder (strongest first). Never report a lower rung as a higher one.
1. Repeated real use or payment in real conditions.
2. Commitment at a cost (deposit, time booked, data handed over, pre-order).
3. Task completed unaided in a prototype.
4. Cheap action (click on a fake door, email sign-up).
5. Stated intent in an interview or survey.
6. Team opinion.

Metric traps to check on every outcome:
- Total instead of rate. Fix: use a rate per cohort.
- No exposure count. Fix: log who saw the thing.
- No guardrail. Fix: name one metric that must not worsen.
- Window shorter than the product's natural cycle. Fix: run at least one full cycle.
- Thresholds set after data. Fix: write them on the card first.

## Stop and ask, or proceed with a stated default

Ask the owner only when the answer changes what you build and you cannot find it. Ask at most three questions, each answerable in a line, and say what you will assume if there is no answer.

Proceed with a default when:
- The audience is unclear: assume the group with the most recent evidence, label it assumed.
- The metric is unclear: pick the closest observable behaviour, state it, and add the event.
- The threshold is unclear: set a labelled default, for example support at a relative gain of one quarter over baseline, and say it is a default.

Stop and ask when:
- Real money, personal data, safety or legal text is involved.
- The test would show something false to people with no disclosure.
- The change cannot be undone.

## Reply shape for a new feature request

Use this order. Keep it to one screen.

1. Outcome in one line (who, what behaviour, how much, by when).
2. Riskiest assumption in one line, with the score.
3. Recommended test with cost and evidence strength; one cheaper and one stronger alternative.
4. Signal: support threshold, refute threshold, period, guardrail.
5. What will and will not be built.
6. What you need from the owner, if anything.

Example (own):
- Outcome: first-week accounts who share a list with another person rise from 5% to 10% in four weeks.
- Riskiest assumption: households shop together (risk 4, uncertainty 4).
- Test: a "Share list" button that records taps and offers a notify-me (3 hours, medium). Cheaper: query how many lists are exported today. Stronger: working share link (2 days).
- Signal: support at 12% of eligible views tapping; refute under 5%; guardrail, no drop in list creation.
- Building: button, honest follow-up message, two events. Not building: permissions, link expiry, invites.
- Need: confirmation that a fake door is acceptable on the list screen.

## Defaults used in this skill

These numbers are workable defaults, not laws. Change them with a reason and write the reason down.
- Qualitative sessions: three per week on a fixed day; five to eight per question for a pattern.
- Scoring: risk and value each 1 to 5; multiply for order; break ties by speed to test.
- Test length: one to two weeks; at least one full usage cycle; split anything over two weeks.
- Confirming a persona claim: at least four of six, never fewer than three.
- Experiment code in production: a removal or finish date no more than a month away.
- Roll-out of a coded prototype: 1% to 10% of eligible users, or a named list.
- Discovery share of team time: 20% to 30%.
- Team size: three to nine people, dedicated to one problem.
- Design studio: 60 to 120 minutes, six-up sketches, three dots per person.
