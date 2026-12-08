# Fitting into agile, roadmaps and organisations

Contents
1. The core conflict and the fix
2. Dual-track: what it is and its pitfalls
3. Design and discovery inside the sprint
4. Experiment stories in the backlog
5. Staggered sprints and why they fall short
6. Sprint rhythm that works (example week plan)
7. Outcome-based roadmaps
8. Managing up
9. Organisational shifts (short)
10. Common errors
11. Terms used in sprint-based teams
12. Sprint zero and design sprints
13. Hypothesis themes, planning meeting, validation schedule
14. Participation, flow-based work and shared vision
15. Communicating beyond the team
16. Many teams at once
17. Resistance in large organisations: tactics
18. Safe experimentation, guardrails and funding

## 1. The core conflict and the fix

Conflict: delivery planning wants a fixed list; discovery cannot promise a list because the list depends on what is learned.

Fix:
- Plan in outcomes and bets, not feature lists.
- Make learning work visible and countable (experiment stories), with the same status as build stories.
- Let each sprint end with working software and, when a bet is in play, a decision.
- Commit to the direction and the next one or two weeks; keep the rest open.

## 2. Dual-track: what it is and its pitfalls

Dual-track: two streams of work. The discovery track decides what is worth building (research, prototypes, experiments). The delivery track builds and ships the validated items.

Done well:
- One team, shared ownership; the same people take part in both.
- Discovery runs ahead by a short distance (about one to two sprints).
- Items move from discovery to delivery only when a hypothesis has support, and carry the learning with them.
- Discovery continues after release: shipped items are measured and may return to discovery.

Pitfalls and fixes:

| Pitfall | Why it hurts | Fix |
|---|---|---|
| Two teams (designers in one, engineers in the other) | Handoff, blame, loss of context | One team; shared board; engineers join sessions and tests |
| Discovery as a pre-phase that finishes before the sprint | Becomes waterfall; learning stops at release | Keep it continuous; review after release |
| Discovery team always one sprint ahead and producing specs | Specs replace shared understanding | Pass prototypes and findings, and attend the same sessions |
| Delivery track as feature factory | Builds what was already decided | Delivery work links to a hypothesis and a metric |
| Discovery never ends; nothing ships | Perfection hunting | Set a decision date; accept a medium-strength signal for a small, reversible bet |
| Validated items wait in a queue for months | Learning decays | Limit the validated queue to a few items; build the top first |
| No time for discovery in capacity planning | It loses every trade | Reserve a fixed share (a workable default: 20 to 30 percent of team time) |

## 3. Design and discovery inside the sprint

Principle: do the design work inside the sprint with engineers, in thin slices, rather than a design phase before it. Design and build are done together for the current slice.

Practices:
1. Sprint planning begins with outcomes and open hypotheses, then picks stories (build and experiment).
2. Sketch and prototype inside the sprint; engineers review feasibility the same day.
3. Build the first thin slice as soon as the flow is clear; design the next slice while the first is being built.
4. Define "done" for UI work: built, instrumented, reviewed in a browser or device, and the learning is logged.
5. Use the daily meeting to surface learning ("test Thursday found X, so we change Y"), not only task status.
6. Hold a sprint review with real users or real data when possible, and show experiment results, not only features.
7. Retrospective: ask what we learned about users and about our process.
8. Keep user sessions on a fixed weekday, inside the sprint, for example Thursday.

Small UI refinements can ship without a prior test if they are reversible and monitored. Use the "when to just build" rules in agent-playbook.md.

## 4. Experiment stories in the backlog

Treat experiments as first-class backlog items so learning gets capacity.

Format:
```
EXPERIMENT STORY  E__
As a [team], we want to learn whether [audience] will [behaviour],
so that we can decide [decision].
Hypothesis: H__
Method: [type]; effort: __ points / __ hours
Acceptance: instrumented, ran for [period], results logged, decision recorded.
Signal and thresholds: [support at __, refute at __]
Linked outcome: [metric]
Timebox: [days]
```

Rules:
- Each experiment story has a time box, not an open end.
- Acceptance is a decision, not a launch.
- A story that builds a feature carries its hypothesis and metric in the description; if a story has no hypothesis, write one or mark it a commitment.
- Order the backlog by risk and value (canvas-hypotheses.md), not by who asked.
- Count experiments completed and decisions made as team output, next to features shipped.
- Close the loop: every experiment creates at least one new story (build, drop, or next test).

Tickets for build stories:
```
BUILD STORY
Outcome served: [metric and target]
Hypothesis: H__ (status: supported by E__)
Scope: only what the hypothesis needs
Out of scope: [list]
Instrumentation: events [names], flag [name]
Removal or finish condition: [date or metric]
```

## 5. Staggered sprints and why they fall short

Staggered sprints: design works one sprint ahead of development; designers prepare in sprint N what developers build in sprint N+1.

Why it appeals: it keeps designers busy and gives engineers finished designs.

Why it falls short:
- It recreates handoff: designs are done before building, so the design cannot learn from the build.
- Feedback arrives a sprint late; changes cost another cycle.
- Designers work on two things at once (testing last sprint's build, designing next sprint's).
- The team splits into two tracks with different priorities.
- Documentation grows to bridge the gap.
- Learning does not change the plan quickly.

Better alternatives:
1. Work together in the same sprint on a thin slice (design the next slice while the first is built).
2. Use rough design (sketches, prototypes) and finish details with engineers during the build.
3. Keep a short discovery lead (days, not weeks) for the next small slice, with engineers invited.
4. Where the team is forced into staggering, add shared sessions: engineers join design reviews and tests, designers join daily meetings, and each sprint review shows learning.

If staggering already exists and cannot change now: shorten the lead, publish prototypes (not specs), and test the previous sprint's shipped work in the current sprint so learning feeds the next design.

## 6. Sprint rhythm that works (example week plan)

Two-week sprint example for a team running one bet:

| Day | Activity |
|---|---|
| 1 | Planning: review outcome and hypotheses; choose build and experiment stories; agree thresholds. |
| 2 | Sketch or design studio for the next slice (60 min); build starts on the current slice. |
| 3 | Prototype next slice; prepare Thursday's test. |
| 4 (Thu) | Three user sessions; debrief. |
| 5 | Update hypotheses and canvas; refine stories. |
| 6 to 8 | Build and instrument; review daily; sketch next slice. |
| 9 (Thu) | Three user sessions on the new build or prototype. |
| 10 | Review: results versus thresholds; decisions; retro; plan next. |

## 7. Outcome-based roadmaps

Replace a dated feature list with a roadmap of problems and outcomes.

Structure:
```
OUTCOME ROADMAP
Now (this quarter): committed outcomes
  - Outcome: new accounts return in week two, 20% to 30%
    Current bets (hypotheses): H2 repeat plan, H4 starter plans
    Status: H2 supported, building thin version
Next (following quarter): outcomes we expect to pursue
  - Outcome: partner sharing, to double active households
    Key open question: do households share lists?
Later: problems we are watching
  - Problem: shopping list sync across stores
```

Rules:
- Items are problems or outcomes, not features.
- Each Now item has a metric, baseline, target and a list of bets with status.
- Features appear only as current bets and carry a status (proposed, testing, supported, building, shipped, killed).
- Confidence falls with distance; show that with fewer details at Next and Later.
- Use time horizons (now, next, later) instead of dates, except fixed external dates.
- Review every sprint or month: update statuses and re-rank by evidence.
- Retire items that stop making sense and say why.

Handling fixed dates (a launch event, a contract, a regulation): treat the date as a constraint. Put a date on the outcome and the minimum release, and list the bets that serve it. Check progress by evidence, and cut scope, not learning.

## 8. Managing up

Goal: let leaders see progress in outcomes, risk, and decisions, not only in features.

1. Translate: report outcomes and evidence ("week-two return went from 20% to 24% in the test group") before activities.
2. Show the plan as bets: what we believe, how we are testing it, what we will do with each result.
3. Name the cost avoided: "We spent two days on a fake door and avoided a six-week build."
4. Make decisions visible: persevere, pivot, kill, with dates and reasons.
5. Show risk early: list the top assumptions and what is unproven. Surprises cost more than caveats.
6. Offer leaders a role: invite them to watch a session, to attend a studio, to set the outcome.
7. Use their language: money, risk, time, customer numbers. Avoid jargon.
8. Start small: run one team on this approach for a quarter, with a baseline, and publish the result.
9. Ask for what you need: access to users, a data person, authority to ship small tests, a protected capacity share.
10. When asked "when will it be done?", answer with the outcome date and the confidence ("we expect to know by [date]; shipping the first slice by [date]; full scope depends on what we learn").

Conversation templates:
- Request for a feature: "What result do you want from it? Let us agree the measure, and test the cheapest version first."
- Request for a date: "Here is what we can commit to and what depends on what we learn."
- Request to skip testing: "We can ship it with a flag and a metric so we can roll it back; here is the signal we will watch."

## 9. Organisational shifts (short)

What usually has to change, in order of how often it blocks:

1. Success measures: from output (features shipped, on time) to outcomes. Without this, nothing else holds.
2. Funding: from funding projects with fixed scope to funding teams with a mission and checking progress by evidence.
3. Team shape: cross-functional, small, dedicated, problem-focused.
4. Decision rights: teams may decide solutions inside agreed limits.
5. Planning: outcome roadmaps; short commitment windows.
6. Roles: managers set outcomes and remove blocks, rather than assign tasks.
7. Failure: failed experiments are reported as learning; failures of care are handled differently.
8. Governance: legal, security, brand and accessibility rules are explicit, fast to consult and pre-agreed for common cases.
9. Procurement and vendors: contracts that buy outcomes and learning, not fixed scope.

How to apply each shift (a first move and a check):
| Shift | First move | Check it worked |
|---|---|---|
| Success measures | Put one outcome and baseline on the team's board | Status reports lead with the outcome, not a feature list |
| Funding | Fund one team for a quarter against an outcome, review on evidence | The funding review asks what was learned |
| Team shape | Name one dedicated cross-functional group for one problem | Nobody on it serves more than two teams |
| Decision rights | Write the limits (budget, brand, legal) once; inside them the team chooses | A test ships without a meeting |
| Planning | Replace dated feature lists with the roadmap in section 7 | Confidence is shown to fall with distance |
| Roles | Managers set the outcome and clear blocks | Fewer task assignments from above |
| Failure | Report refuted hypotheses in the review, with what changed | Nobody hides a failed test |
| Governance | List the common legal, security and brand questions with pre-agreed answers | Review turnaround for common cases is days, not weeks |
| Vendors | Contract for an outcome and a learning review, not fixed scope | Scope can change without a new contract |

How to start: pick one team, one outcome, one quarter, a clear baseline, a sponsor. Publish the learning log. Add a second team after the first shows results. Do not announce a transformation.

## 10. Common errors

- Calling the process dual-track but running two silos.
- Putting "discovery" in a stage-gate.
- Backlog with no experiment items.
- Shipping validated items without measuring them.
- A roadmap with dates for features, then re-labelling it "outcome-based".
- Reporting activity (workshops held, tests run) instead of what changed.
- Waiting for organisational permission before running any test that is small and reversible.

## 11. Terms used in sprint-based teams

- User story: the smallest unit of work, framed as a user benefit ("As a [who], I want [what], so that [why]").
- Backlog: a prioritised list of stories. Grooming it is how the team manages load and adapts to learning.
- Sprint: one work cycle that aims to deliver working software; two weeks is common.
- Stand-up: a short daily meeting on what each person is doing and what blocks them.
- Retrospective: end-of-sprint review of what went well, what did not, and how to change.
- Iteration planning meeting: start-of-sprint meeting to plan, estimate and set backlog order.
- Product discovery: the learning work that decides what to build.
- Dual-track: separate discovery and delivery backlogs, with only validated items moving across.

## 12. Sprint zero and design sprints

Sprint zero: time set aside before delivery for discovery. It may last more than one sprint. Do not confine testing to it; validation continues in every sprint.

Design sprint: a time-boxed, collaborative run from ideas to a testable prototype (about five days in the common format). Use it well:
- Use it for large problem spaces such as a new product or business line, not for a small flow tweak.
- Keep the group to about ten people from the core team and close stakeholders.
- Adapt the recipe: drop steps that add nothing for your time and project.
- The best output is a prioritised backlog of hypotheses to validate through the whole life cycle, plus a better view of scope and timelines for stakeholders.
- Carry its practices into later sprints, or you will implement blindly after it ends.

Staggered work (design a sprint ahead) suits infrequent releases or a team moving off waterfall, as a step, not an end state. Costs: the whole team is never on the same thing, shared understanding thins, paperwork grows, and engineers meet feasibility late so designs may be unbuildable. If releases are too rare to get market feedback, this approach has little to offer until releases speed up.

## 13. Hypothesis themes, planning meeting, validation schedule

- Theme: turn a risky hypothesis into a theme that steers several sprints. Use the scrum meetings as milestones so everyone works on the same thing.
- Kick off each theme with a design sprint or design studio, from an afternoon to a week by scope. Involve more people for larger efforts. The goal is that everyone sketches, ideates and talks to customers, producing a backlog of ideas. Hold shorter sessions before each later sprint so fresh insight shapes the next backlog.
- Planning meeting: bring the studio artifacts (notes, sketches, prototypes) to it. Write stories together, estimate and order them. Hold it straight after a brainstorming session.
- Experiment story contents: the hypothesis or learning goal, learning tactic (interviews, A/B test, prototype), owner, effort. Share findings at once and be ready to change course mid-sprint.
- Validation schedule: hold user research every week so the team is never more than five working days from customer feedback. Use ideation artifacts as test material. Early tests ask "is it wanted"; later higher-fidelity tests ask "can they use it".
- Dual-track traps: separate discovery and delivery teams recreate mini-waterfalls, so involve as many people as possible in discovery, especially early, and have researchers share findings right after sessions. Teams with little discovery skill default to familiar weak methods, so add researchers or ask for their input. Shipped features generate data, so feed it back to reorder discovery.

## 14. Participation, flow-based work and shared vision

- Short cycles pressure designers, who need time for big problems. A flow-based board (kanban) is an alternative to fixed sprints; use it when work arrives continuously.
- Designers attend sprint planning. Without them, design needs are missing from the plan.
- Everyone attends all team rituals (stand-up, retrospective, planning, brainstorm). Example: a designer who is present can flag that a story needs design time so the team can start with one that does not.
- Sparse attendance erodes shared understanding and creates costly explanation later. Presence also gives people leverage to negotiate the time their work needs.
- No shared vision shows up as arguments about feature importance and a feeling of being slow. Work in real time at the lowest responsible fidelity, then raise fidelity after the team buys in.
- Break a design bottleneck by sketching the flow together with the engineer, passing the marker back and forth. Frame questions as "how do we solve this?", not "I am right, you are wrong". Build a paper prototype and play it with the team.
- Once aligned, record the agreed design as a clickable prototype.
- Remote teams: shared working hours, shared tools, and a culture set up for remote work; the remote rules are in design-and-research.md.

## 15. Communicating beyond the team

- Outcome teams plan one or two iterations ahead, which unsettles managers who expect long plans. Communicate before they ask.
- Keep a problem roadmap: a list of problems being worked on, not features. Use it for planning talks and check-ins.
- Reach out to product owners and executives early. Share progress, what was tried and learned, next experiments, and risks with mitigations. Talk about outcomes and the trend toward goals.
- Tell dependent departments (support, marketing, operations, legal) about coming changes, with enough lead time to update scripts, training and workflows. A launch that surprises support is a failure of communication.

## 16. Many teams at once

- Align: give all teams on a shared problem the same success metric. Split shared leading indicators between teams so that no one improves a local number at the cost of the whole.
- Share knowledge: keep one central place (wiki), a regular leaders' meeting (a scrum of scrums) and a research channel, so learning is not repeated.
- Cut dependencies: build self-sufficient teams with every needed capability available locally. This does not mean one person per discipline.
- Keep discipline meetings for craft practice while the daily work stays in the team.
- Mobile apps update often but not continuously. Use feature flags, a web view container for experimental features, and early tests on the mobile web.
- A full change in strategy, team assembly and work planning is a leadership job beyond what one team can do; start with a pilot team.

## 17. Resistance in large organisations: tactics

- Failure is not an option: stating a hypothesis admits you do not know yet. Tell your manager what you are doing, why, cost, duration, what you expect to learn, and how legal and brand risks are handled. Invite them to sessions. Share learning at once. Compare the cost of building the unproven plan with the far lower cost of validating it.
- Output management: send the conversation to the metric the roadmap should move and ask how confident the company is that the features will move it. If confidence is low, offer to take the metric and choose the features.
- Silos: people deflect work outside their role. Work around the structure: ask for forgiveness, not permission, on small reversible tests. Form a small cross-discipline group (a skunkworks) on a small annoying business problem in a short time. Show managers what a motivated mixed team achieved.
- Pilot the smallest version of the change first, a minimally viable process: one designer, one product person, one engineer. Then scale to the full team, then to larger projects.
- Give project managers a defined place in self-organising teams. Some become facilitators; others move to non-iterative work.
- With limited design capacity, support one main project and hold regular office hours (for example twice a week) for others.
- Distributed or outsourced teams slow lean work. Video helps but does not equal one room. Co-location is the best option for speed.
- Agency and client work: continuous, well-managed collaboration with the client; a multi-day opening workshop; shared working space for client staff; open tools for sharing knowledge when apart.

## 18. Safe experimentation, guardrails and funding

- Managing to outcomes is harder than managing to output, which is easy to count. Expect resistance and plan for it.
- Funding teams in annual chunks for features locks in a year of work before anyone knows what works. Move toward funding a team for a mission and reviewing it on evidence.
- Annual planning, hiring and staffing often clash with current facts. Review them against what the teams learn.
- Where business and technology teams sit apart, collaboration and learning suffer; bring them together for the work.
- A bottom-up start: give one small team a customer outcome instead of a feature list for 8 to 12 weeks (a workable default), then use the learning to guide wider change.
- Set guardrails that state where teams may and may not experiment. Teams then act more independently.
- Regulated or safety-critical settings: build sandboxes, safe digital spaces with a defined test scope, and design experiments to avoid harm. A consumer app may test live where a medical device may not. Find where failures could occur and test there safely.
- Leaders who share their own mistakes and learning in public make it safe for teams to do the same.
- Agile without a feedback loop is a mini-waterfall. End each sprint with a decision about what was learned and how to adjust.
- Outcome roadmap layers: leaders set strategic themes; each team sets quarterly goals with customer-behaviour key results; hypotheses are the guesses for reaching them, with confidence falling the further out. The team presents the roadmap at the start of each yearly cycle, shares learning continuously, and meets leaders each quarter for progress, lessons, next plans and whether the goals still hold. It is a living document, not locked at the start.
- Shipping is not the measure of success, nor shipping on time. Improvement in customer behaviour is.
