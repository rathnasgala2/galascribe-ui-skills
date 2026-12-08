# Agent playbook: applying this when asked to build a feature

Contents
1. Your situation as a solo agent
2. Track decision: just build, push back, or ask
3. The minimum written before coding
4. How to push back and propose a cheaper test
5. When to just build
6. Building the test scope
7. Instrumenting the build so the signal can be read
8. Running without live users or traffic
9. Reporting results
10. Persevere, pivot or kill: decision rules
11. Template index
12. Worked example, start to finish
13. Failure modes of agents

## 1. Your situation as a solo agent

- You often hold every role, but you do not hold the users, the data or the authority. State which of these you lack.
- You cannot run user sessions. You can write the plan, build the test, instrument it, read logs you can access and prepare the owner to run sessions.
- You are fast at building, so the cheapest test for you is often a real thin build. That does not make building the right answer: building is the cost to the owner (review, maintenance, user exposure, removal).
- The owner is the decision-maker. You supply the question, the options with costs, a recommendation and the rule for deciding.
- Never invent users, quotes, numbers, test results or "industry benchmarks". If a number is a guess, label it "assumed".

## 2. Track decision: just build, push back, or ask

Score the request on five questions.

1. Reversible in one step (revert, flag off)? yes/no
2. Cost to build under about one hour of your work? yes/no
3. Is the user outcome clear and agreed? yes/no
4. Is there existing evidence (data, requests, prior test) that people want it? yes/no
5. Can few people be harmed or confused if it is wrong (no money, safety, privacy, trust)? yes/no

| Pattern | Track |
|---|---|
| Fix, refactor, compliance, accessibility, specified behaviour | Just build |
| 1 yes, 2 yes, 5 yes (small and reversible), regardless of 3 and 4 | Just build and instrument |
| 3 no (no outcome stated) | Ask one question: what should people do differently? If unanswered, propose an outcome and continue |
| 4 no and cost is more than a day, or irreversible, or user-visible to many | Push back: propose a cheaper test first |
| 5 no (money, privacy, safety, legal) | Push back and ask: needs explicit owner decision and safeguards |
| Owner has said the evidence exists or they accept the risk | Build; write the assumption and the metric; do not argue twice |

If the owner decides to build after a push back, build it. Record your concern once, in one line, and add the instrumentation.

## 3. The minimum written before coding

Half a page, in the pull request description, a plan file or the reply. Do not write more than this unless asked.

```
BRIEF  (feature: ____)

Problem (no solution in it): ____________________________________
Business outcome: [who] will [behaviour], from [baseline] to [target] by [date].
   Impact it should drive: ________   Guardrail: ________
User: [group, assumed or validated]   User benefit: ________
Assumptions (rank R = risk x uncertainty, 1-5 each):
   A1 ____ (R=__)   A2 ____ (R=__)   A3 ____ (R=__)
Riskiest: A_ because ____
Hypothesis: We believe [change] will [outcome] for [audience].
   We will know when [signal] reaches [threshold] within [period].
   Wrong if [lower threshold] or [guardrail breach].
Test chosen: [method], cost [__], evidence strength [weak/medium/strong]
   Why not cheaper: ____   Why not stronger: ____
What I will build: ____   What I will not build: ____
Instrumentation: events ____, flag ____, how to read ____
Decision rule: persevere if ____; pivot if ____; kill if ____
Cleanup: remove or finish by ____
What I cannot check: ____ (needs the owner)
```

Fill rules:
- If a field is unknown, write "unknown: ask owner" or "assumed". Do not leave blanks and do not guess silently.
- Keep each field to one or two lines.
- Put the hypothesis id in the code comment and commit or pull request description.

## 4. How to push back and propose a cheaper test

Principle: you are not refusing. You are offering a faster route to the same answer, with a decision for the owner.

Format (keep to about ten lines):
```
Before building [feature], one check. I do not see evidence that [audience] want [behaviour],
and the build would take about [cost] and show to [exposure].

Cheaper way to learn the same thing:
  Option A (cost: __ hours): [fake door / data query / manual version / clickable page]
     Learns: ____   Evidence strength: ____
  Option B (cost: __): ____
  Full build (cost: __): learns ____ only after release.

I recommend A. It would count as support if ____ and as wrong if ____, within ____.
If you would rather build the full version now, say so and I will build it with the
metric and flag so we can still read the result.
```

Rules:
- Offer at least two options with costs.
- State the threshold up front.
- Make the recommendation clear.
- Respect "just build it": do it, keep the instrumentation, and record the assumption.
- Push back once. Do not repeat it in later messages.
- Never block on a long questionnaire. At most three questions, each answerable in a line, and a default you will use if there is no answer.

## 5. When to just build

Build directly (with instrumentation and a note) when any of these hold:
- The behaviour is specified, legally required or mandated by a policy.
- The change fixes a defect, an accessibility failure, a security issue or a broken flow.
- It is a refactor or performance change with no change to what users see or do.
- The change is small (under about an hour), reversible, and low exposure.
- The experiment is the build: the thin version is as cheap as any fake (a one-line copy change, a default value, a label, ordering of items).
- Evidence exists: users asked for it repeatedly (count them), a previous test supports it, or the owner supplies data.
- The owner has decided and accepted the risk.
- It is an optimisation of a validated flow where an A/B test fits the traffic.

Even then: write the outcome in one line, add the event, name the metric you would look at.

## 6. Building the test scope

1. Build the thinnest vertical slice that lets a real person do the one behaviour in the hypothesis.
2. Cut: settings, preferences, onboarding, admin screens, empty-state polish, themes, edge cases not on the main path, integrations that are not required for the signal.
3. Keep: correctness, data safety, accessibility basics (labels, focus, contrast), error messages for the main path, and honesty for fakes.
4. Put the test behind a flag with a default off. Roll to a small share first.
5. For a fake door, ship the entry point and the honest follow-up only.
6. For a Wizard of Oz, ship the input form and a queue the owner can read; list what the human does.
7. For a coded prototype, mark it: a comment `// EXPERIMENT H3: remove or harden by 2026-12-30` and an issue to track it.
8. Use existing components and styles; do not spend effort on visuals unless the question is visual.
9. List what you left out so the owner knows what is not there.
10. Visual or interaction polish questions go to visual-polish, interaction-details or intuitive-controls once the idea is supported.

## 7. Instrumenting the build so the signal can be read

Checklist (all items before release):
1. Metric defined: name, numerator, denominator, window, segment.
2. Exposure event: record when a user was shown the variant or entry point (the denominator). Without it, rates are meaningless.
3. Action event: record the behaviour (click, start, completion).
4. Outcome event: record the later behaviour in the outcome metric if different.
5. Guardrail event: record the thing that must not get worse.
6. Identity: a stable anonymous user or account id, so each person counts once; a variant label; a timestamp.
7. Cohort: sign-up date or first-seen date to split new from returning.
8. Flag state recorded with each event (variant name or "off").
9. No sensitive data in event payloads (no free text, emails, secrets). Respect consent settings.
10. A way to read results: a saved query, a script, or a dashboard view. Write the command or query in the brief.
11. Verify firing: perform the action yourself in the real environment and confirm each event appears with the right properties. Record what you saw.
12. Baseline: capture the current metric before release (query the prior weeks).
13. Stop condition: the date or count at which someone will read the result, with the owner named.

Event naming: object_action in past tense, lower case: `repeat_plan_offer_shown`, `repeat_plan_tapped`, `shopping_list_generated`. Properties: `variant`, `source`, `account_age_days`.

Sketch (framework-neutral JavaScript):
```js
// EXPERIMENT H2 / E4: fake door for "repeat last week's plan".
// Remove or replace by 2026-12-30. Reader: queryEvents('repeat_plan_*').
const EXPERIMENT = 'h2_repeat_plan';

function track(name, props = {}) {
  // posts to the existing analytics endpoint; no personal data in props
  analytics.send(name, { experiment: EXPERIMENT, variant: flags.variant(EXPERIMENT), ...props });
}

function renderOffer(account) {
  if (!flags.on(EXPERIMENT) || account.ageDays < 8 || account.ageDays > 14) return null;
  track('repeat_plan_offer_shown', { account_age_days: account.ageDays });
  return html`<button id="repeat-plan">Repeat last week's plan</button>`;
}

document.addEventListener('click', (e) => {
  if (e.target.id !== 'repeat-plan') return;
  track('repeat_plan_tapped');
  showMessage('Not ready yet. Tell us what you hoped it would do.', { field: true });
});
```

Reading query (adapt to the store):
```
tap_rate = count(distinct user where event = repeat_plan_tapped)
         / count(distinct user where event = repeat_plan_offer_shown)
```
Report both counts, not only the rate.

If you have no analytics: log to a simple table or file (event, anonymous id, time, variant), add a script that prints counts, and tell the owner where it is. If even that is impossible, say the test cannot be read and propose another test.

## 8. Running without live users or traffic

If you cannot reach users or have no traffic:
1. Do the brief, the ranking and the experiment card.
2. Prepare the test so the owner can run it in one step: a flag, a page, a script, a recruitment message, an interview guide, a list of five questions.
3. State plainly: "Nothing has been tested. The plan below tells you what to run and what the results would mean."
4. Use available sources of real signal: logs, support tickets and search queries in the repository or data you are given. Count what is there. Say what is missing.
5. For design choice among options, build two rough versions and a pass or fail task script for five people to try.
6. Do not generate synthetic users and call the output research. A simulated persona run can find obvious defects in a flow (broken steps, unclear labels), and may be reported as "defect finding", never as evidence of demand or preference.

## 9. Reporting results

Report structure (facts first, then interpretation, then decision). Lead with the result against the threshold.

```
RESULT REPORT   E__ / H__    Period: ____ to ____    Reader of data: ____

Result in one line: [Hypothesis supported | refuted | inconclusive].
   [metric] was [value] ([n/N]) against baseline [value]; thresholds were support >= __, refute < __.

Facts:
- Exposure: __ unique users saw it. Action: __ did it. Outcome: __.
- Guardrail: __ (limit __).
- Segments (labelled exploratory): ____
- Quotes or behaviours observed (if any, with codes): ____
- Data quality notes: events verified on [date]; gaps: ____

Interpretation (mine, marked as such):
- ____
Evidence strength: weak | medium | strong, because ____
What this does not show: ____

Decision (recommended): persevere | pivot | kill
Reason: ____
Next step and owner: ____
Cleanup: flag removed / code hardened / entry point removed by ____
Hypotheses and canvas updated: ____
```

Reporting rules:
- Defects and refutations first, not buried.
- Never round a miss into a pass ("close enough"). Say "below the refute line" or "in between".
- Always give counts with rates.
- Say what you could not check.
- Keep it under a page.
- Update the learning log (template in design-and-research.md).
- If the test never produced a readable signal, report that as the result and say what failed.

## 10. Persevere, pivot or kill: decision rules

Decide against the thresholds written before the test.

| Result | Meaning | Decision |
|---|---|---|
| At or above support threshold; guardrail fine | Signal present | Persevere: build the next slice, or harden; set the next riskiest hypothesis |
| Between refute and support thresholds | Inconclusive | Extend once with a fixed end date, or run a stronger test; if a second pass is still in between, treat as a weak signal and decide by cost |
| Below refute threshold; guardrail fine; learned a better direction | Idea wrong, problem still real | Pivot: change the audience, the solution, the outcome or the channel; write the new hypothesis |
| Below refute threshold; no better direction | Idea wrong and problem unclear | Kill: remove the experiment, log the learning |
| Support met but guardrail breached | Gains came at a cost | Do not ship as is; pivot design or kill |
| Signal unreadable (tracking failed, sample too small) | No evidence | Fix and rerun; do not decide from it |

Pivot types (pick one, name it):
- Customer: same solution, different group.
- Problem: same group, different problem.
- Solution: same problem, different approach.
- Channel or placement: same idea, different place or moment.
- Outcome: a different behaviour is the better lever.
- Scope: keep one slice and drop the rest.

Persevere does not mean "keep building forever". After a supported test, set the next hypothesis (value, scale, retention) with its own thresholds.

Kill rules:
- Kill means remove the code, the flag and the entry point, and note it in the learning log.
- Killing is a normal outcome. Say it plainly and attribute no blame.
- Do not keep a refuted idea alive with "maybe later". Add it to the log with the condition under which you would retest.

## 11. Template index

| Template | Where |
|---|---|
| Canvas (eight boxes) | canvas-problem-users.md section 2 |
| Problem statement | canvas-problem-users.md section 4 |
| Proto-persona | canvas-problem-users.md section 7 |
| Hypothesis (standard, short, assumption form) | canvas-hypotheses.md section 3 |
| Experiment card | experiments-and-mvps.md section 7 |
| Interview guide | design-and-research.md section 8 |
| Learning log entry | design-and-research.md section 14 |
| Minimum brief, result report | this file, sections 3 and 9 |
| Experiment story, build story | agile-and-org.md section 4 |

## 12. Worked example, start to finish

Request: "Add a notification centre to the app."

1. Track: no stated outcome, build is several days, exposure to all users, no evidence. Push back.
2. Reply (short):
   - Question: what should users do differently? Proposed outcome: more users return to an item that needs action within 24 hours.
   - Riskiest assumption: users will open a list of past events (R=5 x 4).
   - Options: A, a count badge and a plain list of the last ten events, no settings (about 3 hours, medium strength, measures opens). B, a data check on how many users reopen an item after an email (1 hour, weak to medium). Full build: preferences, push, grouping, 4 to 6 days.
   - Recommend B then A. Support if 25% of active users open the list in 14 days and next-day return rises by 2 points; refute if under 10% open.
3. The owner replies "do A".
4. Build: badge, list, a flag, five events, a guardrail event for unsubscribes, a saved query, the baseline for return rate, a comment naming H1 and the removal date.
5. Verify events fire in the real environment; record what you saw.
6. After 14 days, report: 1,420 of 6,100 actives opened the list (23%); next-day return rose from 31% to 32.5%; guardrail fine; evidence medium. In between support and refute for the open rate. Decision: extend one week, and ask ten openers what they used it for; kill if still under 25% and no return change.
7. After the extension: open rate 27%, return up 2.4 points. Persevere: build grouping and per-item state next; set a new hypothesis for push.

## 13. Failure modes of agents

- Writing the whole product because building is fast.
- Inventing a persona with a name and a quote and treating it as research.
- Writing thresholds after seeing the first numbers.
- Releasing without events, or with events never checked.
- Reading a fake door click as proof of demand.
- Hiding a refutation in a long report.
- Asking the owner five questions before doing anything useful.
- Pushing back every time on small, reversible changes.
- Pushing back twice on the same decision.
- Leaving experiment code in production past its removal date.
