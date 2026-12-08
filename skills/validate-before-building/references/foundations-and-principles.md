# Foundations and principles

Contents
1. What the four foundations change in practice
2. Principles: team organisation
3. Principles: culture
4. Principles: process
5. How the principles trade off
6. Principle-to-action table
7. Signs a team only looks like it follows these ideas
8. The think, make, check loop
9. Five working rules for the team
10. Waste, quantity and formality
11. When this way of working fits poorly

## 1. What the four foundations change in practice

This way of working combines four older bodies of practice. Do not recite them. Use what each changes in daily work.

### Design thinking
- Change: Start from the person and their problem, not from the product's feature list.
- Practice: Frame the problem before ideating. Generate many ideas, then narrow. Test ideas with people early.
- Behaviours: write a problem statement with no solution; sketch several options, not one; show rough work to real people.
- Limit: design thinking alone often stops at a workshop. Add the loop below that forces ideas to meet evidence.

### Agile software development
- Change: Work in short cycles, deliver working software often, respond to change over following a plan.
- Practice: Cross-functional team, small increments, regular reviews, customer contact, retrospectives.
- Behaviours: plan one to two weeks ahead in detail, further ahead loosely; accept that scope will change; finish thin slices end to end.
- Limit: agile speeds up delivery of whatever is in the backlog. It does not check that the backlog is worth delivering. Add hypotheses and experiments.

### Lean startup (build, measure, learn)
- Change: Treat each idea as a hypothesis. Build the minimum to test it, measure real behaviour, decide to continue, change course or stop.
- Practice: Define a metric before building. Use the smallest viable test. Decide with a rule fixed in advance.
- Behaviours: run experiments instead of debates; report refuted ideas; kill work that fails its test.
- Limit: the loop starts from a business idea. It says little about how to design the experience. Add design craft and user research.

### User experience design
- Change: The quality of the experience (usability, clarity, fit with the task and context) decides outcomes, so it needs skilled attention and testing, not decoration at the end.
- Practice: research with users, interaction design, information structure, visual design, usability testing.
- Behaviours: design the flow before the screen; test with people doing real tasks; fix by evidence.
- Limit: classic UX work can produce heavy documents and long phases. Replace deliverables with shared understanding and quick tests.

### The combined loop
1. State the assumption as a hypothesis.
2. Design the least that tests it (sketch, fake, prototype, thin build).
3. Put it in front of real people or real traffic.
4. Read the result against a rule set in advance.
5. Decide: persevere, pivot, kill. Repeat.

The loop turns "what should we build" from an opinion into a series of small bets.

## 2. Principles: team organisation

### Cross-functional
- Rule: Put every skill needed to ship a result in one team: design, engineering, product, plus research, data, content and support as needed.
- Why: Handoffs between functions create delay, loss of context and blame.
- Apply: If design is a separate queue, pull a designer into the team's planning and daily work. Where people are shared, fix their days (for example two mornings a week) so the team can plan.
- Agent note: you may hold several roles. State which hat you wear when you make a call (design call, engineering call, product call) and flag calls that need a human in a different role.

### Small and dedicated
- Rule: Keep the team small (a workable default is three to nine people) and assign people to one team at a time.
- Why: Small teams communicate quickly. Split attention across projects erodes focus and slows learning.
- Apply: Count how many projects each person serves. Over two is a warning. Reduce work in progress before adding people.

### Self-sufficient and empowered
- Rule: Give the team authority to decide how to reach an outcome, including permission to test, ship and change the design.
- Why: A team that needs approval for every step cannot run weekly experiments.
- Apply: Agree the outcome and the limits (budget, brand, legal, security) with leadership, then let the team choose solutions inside the limits. Ask: what would we need to ship a test without a meeting?

### Problem-focused
- Rule: Organise teams around a problem or outcome (get new users to first value), not around a feature or a component (the settings page).
- Why: Feature teams optimise their own piece and ship output. Problem teams own a result.
- Apply: Write the team's mission as an outcome. If a team's mission is a noun (the dashboard), rewrite it as a verb phrase tied to behaviour.

## 3. Principles: culture

### From doubt to certainty
- Rule: Replace the belief that the plan is correct with the habit of testing it.
- Why: Early on, nobody knows which parts will work. Pretending to certainty pushes learning to the end.
- Apply: Use words like "we believe" and "we will know when". Ask in every review: what are we least sure of?

### Outcomes over output
- Rule: Measure results in behaviour change. Details in outcomes-and-metrics.md.
- Apply: A release note says what changed for people and how you will know, not only what was added.

### Remove waste
- Rule: Cut anything that does not help the team learn or deliver an outcome.
- Why: Unused documents, polished screens that get discarded and features nobody asked for all delay the next test.
- Apply: Before producing an artifact ask: who uses this, for which decision, by when? If nobody, skip it. Replace specs with a hypothesis and a prototype. Replace long decks with a canvas.

### Shared understanding
- Rule: The team must hold the same picture of the problem, the user and the plan.
- Why: Shared understanding reduces documentation and speeds decisions. Without it, people build different products.
- Apply: Do the thinking together on a wall, whiteboard or shared canvas. Keep sketches and notes visible. Restate decisions out loud and in writing.

### No rockstars, gurus or ninjas
- Rule: Make the team, not a single expert, the unit of delivery. Everyone can contribute ideas and everyone can be wrong.
- Why: A hero bottlenecks decisions and silences others.
- Apply: Rotate who facilitates. Credit the team. Judge ideas by test results, not by who proposed them.

### Permission to fail
- Rule: Treat a well-run experiment that disproves an idea as progress.
- Why: Fear of failure hides weak ideas until they are expensive.
- Apply: Limit the cost of each test so failure is cheap. Celebrate learning in reviews. Count killed ideas.
- Boundary: this covers experiments, not carelessness. Safety, security, privacy and accessibility defects are not experiments.

## 4. Principles: process

### Work in small batches
- Rule: Do the smallest piece that produces a signal, then check.
- Apply: Break the hypothesis into the thinnest vertical slice. A workable default: any slice that takes more than two weeks gets split. Ship behind a flag to a small audience.

### Continuous discovery
- Rule: Keep learning about users and the market all the time, not in a phase before building.
- Apply: Fixed weekly slot for contact with users (see design-and-research.md). A standing hypothesis backlog next to the delivery backlog.

### Get out of the building
- Rule: Find evidence outside the team's own head: customers, support queues, real usage.
- Apply: Observe real users in their own setting when you can. Read support tickets and search logs weekly. Do not substitute teammates for users.

### Externalise your thinking
- Rule: Put ideas, assumptions and decisions on a shared surface.
- Why: Talking is cheap and forgotten. A visible sketch can be corrected.
- Apply: Whiteboard, sticky notes, shared doc, board in the repository. Photograph or export at the end of a session.

### Make over analyse
- Rule: When a question can be answered by making something small, make it.
- Why: Analysis of an unbuilt idea rarely settles it. A rough prototype puts the idea in front of people within hours.
- Apply: Time-box debate to ten minutes, then pick a test. If two options remain, build both rough and compare.

### Get out of the deliverables business
- Rule: Produce artifacts only to the extent they help a decision or shared understanding.
- Apply: Wireframes, personas and journey maps are inputs to conversation. Keep them rough, current and cheap. Stop updating anything the team no longer uses.

## 5. How the principles trade off

| Tension | Resolve by |
|---|---|
| Small batches versus coherent product | Slice vertically (one complete thin path), not horizontally (all the database, then all the screens). Protect basic quality: no broken flows, no data loss. |
| Permission to fail versus brand and trust | Run risky tests on a small share of traffic, label betas, keep legal, safety and accessibility out of experiments. |
| Make over analyse versus doing research first | If the cost of a wrong guess is small and reversible, make. If a wrong guess is expensive or irreversible, do the research first. |
| Shared understanding versus speed | Keep sessions short (45 to 90 minutes), written outputs small, decisions explicit. |
| Outcomes over output versus fixed commitments (contracts, compliance) | Treat commitments as constraints. Within them, define outcomes for the parts that are open. |
| Empowerment versus alignment | Leadership sets outcome and limits. The team picks the path. Check in at intervals tied to results. |
| Waste removal versus documentation needed later | Capture decisions and reasons in a log (cheap). Skip documents that describe what the code or prototype already shows. |

## 6. Principle-to-action table

| If you see | Do |
|---|---|
| A backlog item with a feature name only | Ask for the outcome and the user; write the hypothesis. |
| A design waiting a week for engineering review | Co-work on it in the open; pair on the first slice. |
| A debate that has gone over ten minutes | Name the disagreement as a testable claim, pick the cheapest test. |
| A document nobody has opened in a month | Stop updating it. |
| A release with no way to tell if it worked | Add the metric and event first. |
| A person who always has the final word on design | Move decisions to test results and team critique. |
| Research findings only in a report | Put the three most important in the team's channel with a clip or quote from a session (with consent). |
| A failed test that nobody mentions | Add it to the learning log and say it in the next review. |

## 7. Signs a team only looks like it follows these ideas

- Hypotheses exist but have no thresholds, so every result "supports" them.
- Experiments exist but cannot change the roadmap.
- Sprints are two weeks, yet the work inside is a fixed list with a delivery date.
- "Fail fast" is said but a failed idea ends someone's standing.
- User research is a quarterly report.
- Design hands off mockups and engineering implements them to the pixel.
- Metrics are page views and feature counts, not behaviour change.

Fix the earliest one in the list first; the later ones usually follow.

## 8. The think, make, check loop

Every cycle has three moves. Name the move you are in.

| Move | Do | Output | Stop when |
|---|---|---|---|
| Think | State assumptions about the problem, the people, the goal and the idea. Turn the riskiest into hypotheses. Say what success looks like. | A hypothesis with a signal and threshold | The team can say what result would change its mind |
| Make | Build the least that tests it: a sketch, a prototype, a fake, a thin build. Make it together, at the lowest fidelity that answers the question. | A test artifact | A person could react to it |
| Check | Put it in front of real people or real traffic. Read the result against the threshold. | A decision: persevere, pivot, kill | The decision is written down |

Rules:
- If the check is weak or unclear, go back to think and sharpen the hypothesis. Do not make more.
- Run the loop at a regular interval (weekly is a workable default) so that the cost of a wrong guess stays small.
- Make is collaborative: sketch, whiteboard and talk. Produce a document only when a conversation cannot carry the point.

## 9. Five working rules for the team

1. Act as one team. Designers, engineers and product people define success together, as a customer outcome. Shipping is the start of the conversation with the market, not the end. Interview users together so that everyone has first-hand evidence for why a result happened.
2. Solve the right problem. Keep a small group of real users or early adopters involved from concept to release, and hold a review with them every week or two. Their feedback decides the next slice. If a solution fails, try another solution or reframe the problem.
3. Design is a function, not a job title. Anyone on the team may sketch, critique or propose. Start an initiative with a multi-day or multi-session working block that builds trust (shared exercises, shared meals) and leaves behind a shared canvas.
4. Plans change, so plan lightly. Software carries high uncertainty. Prefer small steps, learning on the way and willingness to be wrong over detailed plans far ahead.
5. Minimise deliverables. Make only what moves the conversation one step. Use the minimum viable conversation: name the most important thing to say next, to whom, and the least work that will say it (a sketch, a walk-through of the flow out loud). Face-to-face talk carries context and body language that a document loses. When you must persuade a sceptical decision-maker, bring a prototype, a finished concept or evidence, but only as much as the case needs.

## 10. Waste, quantity and formality

- Waste: any activity that adds no value for the end customer or no learning for the team. Extra features, long documents and polished work for an unproven idea are waste by this test.
- Quantity teaches: a team that makes many small attempts and learns from each reaches better quality than a team that aims at one perfect attempt. Plan for several rounds instead of one flawless one.
- Quiet voices: a shared wall of sketches and notes lets people who speak less contribute on equal terms. Ambient visibility also tells people what is happening without a meeting.
- Shared exposure: people who work across disciplines see the whole product, not just their part. Rotate people through user sessions, support reading and the other disciplines' reviews so that this builds.
- Formality is a dial. Use the lightest method that gives a trustworthy answer. Guerrilla testing (a handful of users in an informal setting such as a cafe or a hallway) beats waiting weeks for a lab and a large sample, for early questions about task and understanding. Use formal methods when the decision is expensive or irreversible.

## 11. When this way of working fits poorly

- The team cannot release or observe real use often (embedded, hardware, long approval cycles). Learning cannot loop. Use prototypes and research for evidence, accept a longer cycle, and plan the scarce releases as experiments with a metric.
- The behaviour is already specified and not in doubt (law, contract, accessibility standard).
- No one has authority to act on what is learned. Fix that first; otherwise the evidence will be gathered and ignored.
- A change that cannot be tried safely (medical, financial, physical safety). Use sandboxes (see agile-and-org.md section 9) and offline evidence.
