# Canvas boxes 1 to 4: problem, outcomes, users, benefits

Contents
1. The canvas: layout and order of work
2. Canvas template (copy and fill)
3. Box 1: business problem
4. Problem statement template
5. Box 2: business outcomes
6. Box 3: users, and the proto-persona
7. Proto-persona template
8. Validating proto-personas
9. Box 4: user outcomes and benefits
10. Running the first four boxes in 45 minutes
11. Before the canvas: what to collect first
12. Problem statement for an existing product and for a new one
13. Box 2 versus box 4, and outcome families
14. Persona work: ongoing, three claims, goal types, group brainstorm
15. Boxes 5 to 8

## 1. The canvas: layout and order of work

The canvas is one page with eight boxes. Work in numeric order, but expect to loop back. A change to box 3 often changes box 2.

| Box | Name | Question it answers |
|---|---|---|
| 1 | Business problem | What is wrong or missing, for the business, that we are trying to fix? |
| 2 | Business outcomes | How will we know it is fixed, in measurable behaviour? |
| 3 | Users | Which people does this involve, and which matter most for this bet? |
| 4 | User outcomes and benefits | What do those people get, and why would they care? |
| 5 | Solution ideas | What could we make or change to get there? |
| 6 | Hypotheses | Which beliefs link a solution to the outcomes? |
| 7 | Most important thing to learn first | Which assumption is riskiest? |
| 8 | Least work to learn it | What is the smallest test? |

Layout on a wall or page: box 1 top left; box 2 beside it; box 3 and 4 below; box 5 and 6 in the centre or right; 7 and 8 at the bottom. Order matters more than position.

Use the canvas:
- At the start of a new initiative, in 45 to 90 minutes with the whole team.
- After every experiment, to update boxes 6 to 8 (and 1 to 4 if the learning was big).
- To review a request: if a stakeholder hands you box 5 only, fill the others as questions.

## 2. Canvas template (copy and fill)

```
CANVAS  |  Initiative: ____________  |  Owner: ______  |  Date: ______  |  Version: __

1. BUSINESS PROBLEM                       2. BUSINESS OUTCOMES (measurable behaviour)
   Situation: ______________                - ______________  (baseline __, target __, by __)
   What is going wrong: ____                - ______________
   Who is affected: ________                Impact it should drive: ______________
   Evidence: ______________                 Guardrail: ______________

3. USERS (ranked)                         4. USER OUTCOMES AND BENEFITS
   A: ________ (assumed / validated)         A wants to: ____________ so that: ____
   B: ________                               A will benefit by: ______
   Priority for this bet: __                 Why they would switch: ______

5. SOLUTION IDEAS (3 to 8, no commitment) 6. HYPOTHESES (one per line, with id)
   - ______________                          H1: We believe ... will ... for ...
   - ______________                              We will know when ... (threshold, period)
   - ______________                              Wrong if ...
                                             Risk: _/5  Value: _/5  Rank: _

7. MOST IMPORTANT THING TO LEARN FIRST    8. LEAST WORK TO LEARN IT
   Assumption: ______________                Experiment: ______________
   Why it is the riskiest: ___               Cost: __ hours / __ days
                                             Evidence strength: weak / medium / strong
                                             Signal and thresholds: ______
                                             Decision rule: ______
```

## 3. Box 1: business problem

Question: What is the problem, from the business's point of view, that this work should fix?

Method:
1. State the situation: the product, process or service as it is today, and the goal it was meant to serve.
2. State what is going wrong, as a gap between goal and reality, in observable terms.
3. Say who is affected and how often.
4. Attach evidence: number, support tickets, sales notes, analytics, direct observation. If there is none, write "assumed".
5. Strip every solution word.

Filled example (own):
- Situation: A meal-planning app lets people build a weekly plan and shop from it.
- Going wrong: Most new accounts build a plan once and never come back. Trial-to-paid is low.
- Affected: All new accounts; the paying share is small.
- Evidence: Only one in five new accounts opens the app in week two (analytics, last 8 weeks).

Common errors:
- Solution in disguise: "We lack a recipe feed." Rewrite: "New accounts run out of reasons to return."
- Too wide: "Engagement is low." Ask: for whom, doing what?
- Internal problem presented as a business problem: "Our design system is out of date." Fine as a team problem, but link it to a business cost or drop it from this canvas.
- No evidence and no label. Add "assumed" and plan to check.
- Several problems in one box. Split into one canvas each.

## 4. Problem statement template

Use it for box 1 or as a stand-alone statement.

```
PROBLEM STATEMENT

Our [product / service / process] was designed to [achieve this goal].
We have observed that [this is not happening / this is going wrong],
which is causing [this effect on the business].
How might we [improve it so that the result becomes] [the measurable better state]?
Affected: [group]
Evidence: [data or "assumed"]
```

Filled (own words):
```
Our weekly meal planner was designed to make shopping and cooking
decisions easier for busy households.
We have observed that 80% of new accounts do not return after the
first week, which is causing low trial-to-paid conversion.
How might we help new households come back in week two and use the
plan a second time?
Affected: new accounts, first 14 days
Evidence: cohort retention, last 8 weeks
```

Check: remove the "How might we" line and see if the first part is still true. Check that "How might we" does not name a feature.

## 5. Box 2: business outcomes

Question: If the problem were fixed, what would we see people doing differently, and what business result follows?

Method: use outcomes-and-metrics.md section 3. Write one to three outcomes, each with baseline, target, window, guardrail.

Filled example:
- Outcome A: New accounts that return in days 8 to 14 rise from 20% to 30% within eight weeks.
- Outcome B: New accounts that generate a second weekly plan rise from 12% to 20% in the same window.
- Impact: paid conversion at day 30.
- Guardrail: unsubscribe rate on reminder emails stays under 2%.

Common errors:
- Output as outcome: "Launch the reminder email".
- Outcome with no baseline. Measure first.
- Revenue as the only outcome. Add the behaviour that leads to it.
- Too many outcomes. More than three means no priority.
- Vanity: total sign-ups.

## 6. Box 3: users, and the proto-persona

Question: Who are the people involved, and which are most important for this bet?

Include: end users, buyers, administrators, internal staff who operate the thing, partners. Business problems often sit with a role that is not the end user (the buyer, the support agent).

Method:
1. List all roles touched by the problem. Write each as a role in a situation, not a demographic ("parent who plans meals on Sunday evening").
2. Group those who share goals and pain into one proto-persona. Aim for two to four groups.
3. Rank for this bet: who must change behaviour for the outcome to move? That is group A.
4. Fill a proto-persona for A, and a lighter one for B.
5. Mark "assumed". Plan validation.

Common errors:
- Invented colour: names, ages, hobbies, photos, quotes. Replace with situation, goal, pain.
- Demographics as drivers when behaviour drives (age bands instead of tasks).
- Twenty personas. Pick the one or two for this bet.
- One average "user" that fits nobody.
- Forgetting the buyer or operator.

## 7. Proto-persona template

```
PROTO-PERSONA  (status: ASSUMED | PARTLY VALIDATED | VALIDATED)   Date: ____

Name of the group (a role and situation): ______________________
Share of users (guess, with basis): ______
Context: where, when, on what device, how often, under what pressure
Goal: what they are trying to get done (a job, not a feature)
Current way: how they do it today (tools, workarounds, people they ask)
Pain: what goes wrong, costs time or money, or causes worry
Trigger: what makes them look for something new
What would make them switch: ______
What would stop them switching: cost, habit, risk, approval
How they judge success: ______
Unknowns to check (ranked): 1. ___  2. ___  3. ___
How to reach them for contact: channel, number available
```

Filled (own), shortened:
```
Group: Weeknight cooks feeding a household of three or more, planning on Sunday.
Context: phone, Sunday evening, 15 minutes, interrupted by family.
Goal: decide the week's dinners and have one shopping list.
Current way: notes app, screenshots of recipes, a shared chat with partner.
Pain: re-planning midweek; forgetting items; food waste.
Trigger: a wasted-groceries week or a schedule change.
Switch if: it takes under five minutes and shares the list with partner.
Stops them: re-entering favourite recipes.
Unknowns: 1. How many plan weekly. 2. Do they share lists. 3. Do they reuse past plans.
Status: ASSUMED
```

## 8. Validating proto-personas

Treat each line as a claim.

Steps:
1. Pick the top three unknowns (those that would change the design most).
2. Turn each into a question about past behaviour: "Tell me about the last time you planned meals for the week."
3. Recruit five to eight people matching the group (support list, customers, community channel, people who left, people who did not buy). Include at least one who does not fit, to test the boundary.
4. Interview or observe them (interview guide in design-and-research.md). Ask about the last occurrence, not hypotheticals.
5. Mark each claim: confirmed (at least three of five or a clear majority with the same behaviour), contradicted, or unknown. A workable default for confirming: four of six, not fewer than three.
6. Edit the persona. Cross out wrong lines visibly. Change the status.
7. If the group splits into two behaviours, make two personas.
8. Back up with data where possible: analytics for frequency and device, support tags for pain, search logs for words they use.

Signs a persona is stale: nobody can name the last session it was changed in; designs keep surprising the team in tests; support reports a group the persona does not mention.

For an agent without user access: do not fabricate validation. Write the persona as assumed, list unknowns, and give the owner a short list of five questions and where to find five people.

## 9. Box 4: user outcomes and benefits

Question: What do these people get from this, and why would they care?

Method:
1. For each group, write the outcome in their words: what they will be able to do or stop doing.
2. Add the benefit: time saved, money saved, worry removed, status gained, risk reduced.
3. Check the match with box 2. The business outcome should follow from the user outcome. If the user gains nothing, the business outcome is a trick; if the business gains nothing, there is no reason to build.
4. Add what they must give up (effort, data, habit). Benefit must exceed cost in their eyes.

Filled example (own):
- Weeknight cook: wants to decide the week's dinners in one sitting and shop once, so that midweek scrambling and food waste drop.
- Benefit: saves a second shopping trip; fewer wasted groceries.
- Cost to them: entering the first few recipes. Offset: import from a saved link.
- Link to business outcome: if the first plan takes under five minutes, more accounts will build a second plan.

Common errors:
- A feature phrased as a benefit ("gets a recipe feed").
- Benefit to the business only ("will see more ads").
- Skipping the user's cost.
- Same text for all groups.
- Claims of emotion with no basis; keep to observable gains.

Alignment test: complete "Because [user benefit], they will [behaviour in box 2]." If the sentence feels forced, revisit boxes 2 and 4.

## 10. Running the first four boxes in 45 minutes

- 0 to 10 minutes: each person writes the problem (box 1) alone on notes, then the team merges and rewrites to remove solutions.
- 10 to 20: outcomes (box 2). Use the "so that what" question. Vote on one primary.
- 20 to 30: users (box 3) and persona skeleton.
- 30 to 40: benefits (box 4). Check alignment.
- 40 to 45: list unknowns and who will check them before the next session.

Output: a photographed or exported canvas with status labels (assumed or checked) on every claim.

## 11. Before the canvas: what to collect first

Give the team the problem and its strategic context ahead of time, so tactics line up with the business goal. A requirement with no context hides why it matters.

Pre-work list (gather what exists, mark the rest "none"):
- Analytics on the current behaviour.
- Past usability findings and research.
- Earlier attempts to fix the problem and what happened.
- The business case: what solving it is worth.
- Competitor and substitute analysis.
- Support and sales notes.

Then run the canvas with the whole team, not only design. The team, not one discipline, defines success.

## 12. Problem statement for an existing product and for a new one

Existing product, include:
- The goal the product currently serves.
- The problem that blocks that goal.
- A request to improve it that does not prescribe a fix.

New product, include:
- The state of the market today.
- The opening created because current solutions fail.
- A strategic aim to fill the gap.

In both cases the guidance is a target outcome, not a list of features. If a stakeholder hands you features, ask which outcome they are meant to move and turn the list into box 5 ideas.

## 13. Box 2 versus box 4, and outcome families

- Box 2 holds measurable changes in behaviour. Write each as a number (a rate or ratio where you can).
- Box 4 holds what the person gains: goals, benefits, feelings. It is about empathy, not metrics. Do not copy box 2 into box 4.
- Box 2 outcomes are leading indicators of the box 1 problem. Treat them as the key results of the problem.
- Use absolute numbers only when there is no baseline to make a rate from.

Behaviour families to scan when listing box 2 outcomes (acquire, activate, retain, refer, pay):
| Family | Question | Example behaviour measure |
|---|---|---|
| Acquire | Do they reach it? | share of visitors who open the page |
| Activate | Once there, do they use it? | share of arrivals who complete the first task |
| Retain | Do they come back? | return share in days 8 to 14 |
| Refer | Do they tell others? | invites accepted per active user |
| Pay | Do they pay? | trial-to-paid conversion |

Include roles beyond the end user when naming people in box 3: buyers, administrators, vendors, partners, and for internal tools the engineers, product managers and designers who operate the thing.

## 14. Persona work: ongoing, three claims, goal types, group brainstorm

- Persona work is never finished. Update it each time you learn something. Start with a few hours of team sketching, not months of research, and let evidence correct it.
- Do not assume users are like you. They usually understand and tolerate the product world less than the team does.
- Users want to reach goals, not use features. "Does not need calendar sync" often means "must never miss a meeting".
- Keep behavioural, demographic or attitude traits only where they change how the product is used (for example education, income band, tech comfort, family situation).
- Record needs and obstacles for each persona, as pains and gains.
- Goal types to ask about: end goals (what they finish), experience or emotional goals (how they want to feel), and long-term goals (who they want to become or what they want in a year).
- Test three claims in order: this person exists, they have the needs and obstacles we think, and they would value a solution.
- Brainstorm method for the team: each person writes user outcomes silently on separate notes, the group clusters similar notes (affinity grouping), then names each cluster. Do the same for solution ideas, writing large with a thick pen so that detail stays out, then sort into themes. Outcomes first, solutions second.
- Empathy is a team responsibility, not one person's job. Debates about features make teams forget the user, so restate the user outcome whenever a debate stalls.
- Review each persona with colleagues outside the team and use it to test early assumptions.

## 15. Boxes 5 to 8

Continue in canvas-hypotheses.md.
