# Collaborative design, feedback and research

Contents
1. Collaborative design: why and when
2. Design studio (charrette), step by step
3. Design studio variants and facilitation rules
4. Design systems as a shared tool
5. Working with distributed teams
6. Continuous and collaborative research
7. Three users, every week: the rhythm
8. Interview guide (template and rules)
9. Running a session: observer rules
10. Making sense of findings
11. Patterns over time
12. Monitoring techniques
13. Reconciling conflicting findings
14. Learning log template
15. Research that keeps pace with sprints

## 1. Collaborative design: why and when

- Rule: Designing is a team activity at the idea stage. Specialists refine afterwards.
- Why: Each discipline sees different risks (technical limits, support load, legal, data). Ideas from the whole team are cheaper to correct at sketch stage than at build stage. People who helped shape an idea understand it, and understanding replaces documentation.
- When: at the start of an initiative (after canvas boxes 1 to 4), when the team disagrees, when a hypothesis needs several candidate designs.
- When not: a trivial change; a decision already made by evidence; an emergency fix.

## 2. Design studio (charrette), step by step

Duration: 60 to 120 minutes. Group: 5 to 10 people from every role (design, engineering, product, support, content, sales if relevant). Split a larger group into teams of 3 to 5.

Materials: paper cut in six panels or a six-up template, pens (thick, to prevent detail), timer, wall space, dot stickers, a printed canvas (boxes 1 to 4 and the hypothesis).

Steps:
1. Frame (10 minutes). The facilitator reads the problem statement, the outcome, the user and the user benefit. Put the top hypotheses on the wall. Say the rules: rough work, no pixel talk, every voice counts, the aim is many ideas.
2. Silent ideation (10 minutes). Each person alone draws six to eight rough ideas (six-up sheet), one per panel, in about one minute each. Use boxes and labels. No erasing; start another panel instead.
3. Present and critique (3 minutes per person). Each presents their sheet to the group in about 1 to 2 minutes; the others give 1 minute of critique. Critique format: "I like..." then "I wonder...". No "I don't like". Present as a flow, not a screen, when the task involves steps.
4. Iterate (10 minutes). Each person redraws one or two ideas using what they heard and saw. They may borrow from others and say so.
5. Team idea (15 to 20 minutes). Teams of 3 to 5 choose and combine their best ideas into one concept, drawn on a larger sheet. Rules: it must still be a flow with a first step and a result; mark assumptions on it in a second colour.
6. Present the team ideas (5 minutes each) and take one round of critique.
7. Select (10 minutes). Dot-vote on elements, not on whole designs. Each person has three dots. Facilitator clusters votes and writes the pattern: "Most votes: partner share at step 3, one-tap repeat, starter plans".
8. Convert (15 minutes). Turn the selected elements into hypotheses and an experiment (canvas boxes 6 to 8). Assign owners and dates. Photograph all sheets.

Output: a set of rough ideas, a merged concept, a list of hypotheses ranked by risk and value, an experiment owner and date.

Common errors:
- Skipping the silent ideation; the loudest voice sets the direction.
- Critiquing as "like/dislike", which polarises.
- Choosing one whole design; select elements and test.
- No follow-up. A studio with no experiment afterwards is theatre.
- Only designers present.
- Participants polishing. Thick pens fix this.

## 3. Design studio variants and facilitation rules

Variants:
- Short studio: 30 minutes, three panels each, no team round. Use when the question is small.
- Solo version (for an agent working with one human): produce three clearly different concepts (for example: do nothing but change copy; a light entry point; a full flow), list assumptions for each, ask the owner to pick elements.
- Async studio: each person posts sketches in a shared channel by a deadline, comments with "I like / I wonder", the facilitator merges and calls a short live decision.

Facilitation rules:
- The facilitator does not contribute ideas; they hold time and process.
- Keep every round timed, with a visible timer.
- Rotate who presents first.
- Invite quiet people to speak by having everyone present, not by calling on one.
- Hold hierarchy outside: senior people present last.
- Write down ideas the team rejects and the reason.

## 4. Design systems as a shared tool

Role: a design system is a set of agreed components, patterns, tokens and rules that lets people build consistent interfaces fast, so more time goes to the problem and less to rebuilding buttons.

Use for:
- Speed: sketches and prototypes assembled from existing parts.
- Consistency: same label, spacing, states and behaviour everywhere.
- Shared language: designers, engineers and content use the same names.
- Cheaper experiments: coded prototypes look and behave like the product with little work.

Rules:
1. Build the system from real use: extract components that occur in two or more products or screens; do not design a giant library first.
2. Keep a living pattern library in code that renders each component with its states, and a short rule for when to use it.
3. Name tokens by purpose (colour-text-muted, space-3), not by value.
4. Treat the system as a product with a team, a backlog and users (its own users are the product teams).
5. Allow exceptions with a path: a team may deviate for a test, then either contribute back or remove the deviation.
6. Prototypes for experiments should use the system's components so the test measures the idea and not the look.
7. Include accessibility in each component (focus states, contrast, labels, keyboard).
8. Version it. Announce changes; keep upgrade notes short.

Trade-offs:
| Pressure | Resolve by |
|---|---|
| Consistency versus a radical new idea | Prototype outside the system first; if it wins, add it to the system. |
| Speed now versus system upkeep | Budget a fixed share of time (a workable default: one day in ten) for upkeep. |
| Strict rules versus team autonomy | Strict on tokens and accessibility; flexible on composition. |

For visual rules (hierarchy, spacing, colour) use the visual-polish skill; for type use web-typography.

## 5. Working with distributed teams

Problems: delay, missing context, fewer chance conversations, time zones, silent disagreement.

Practices:
1. Overlap: find at least two hours of common time per day (or a minimum of three days a week) and keep important sessions there.
2. Shared surface: one online board (canvas, sketches, assumptions, experiments) that is always open. Naming convention for items (H3, E4).
3. Sketch sessions online: use a shared canvas with a timer, voice on, cameras optional, private silent ideation, then reveal at once.
4. Async first for thinking, sync for deciding: post the problem and canvas ahead; collect sketches before the call; use the call for critique and choice.
5. Write decisions: a one-paragraph summary after each session, in the same place every time.
6. Show, do not describe: record a two-minute screen capture instead of a long message.
7. Research with remote users: video sessions work for most tasks; for field context ask users to share their screen or send a photo of their workspace.
8. Observers: invite the team to the live session with muted microphones and a shared note-taking channel.
9. Rhythm: same weekday and time for the research slot and the review; consistency replaces corridor talk.
10. Trust: have regular short check-ins that are not about status.

## 6. Continuous and collaborative research

Principles:
- Continuous: a small amount, every week, instead of a large amount, sometimes. The team's picture of users stays fresh and each test can follow the last.
- Collaborative: the people who build take part in watching and discussing. Findings are not handed over in a report.
- Testing goal: learn, not prove. Include tests of early ideas (paper), not only finished features.
- Two kinds of question: generative (what do people do, want, struggle with) and evaluative (does this design work). Alternate them.

Why it works: low cost per session; recruitment becomes routine; findings land while decisions are still open; observers become advocates.

Set-up checklist:
- A recruiting pipeline: a list of willing customers, a sign-up prompt in the product, a screener of three to five questions, a scheduling link, an incentive that is fair for the time.
- A standard consent note: what is recorded, who sees it, how long it is kept, right to stop.
- A fixed room or call link; a recording tool; a shared notes template.
- A named coordinator (rotates).
- A rule that tests happen even when the design is not ready: use the current product, a competitor's product, or a sketch.

## 7. Three users, every week: the rhythm

A workable default: three participants in one block, once a week, same day, every week.

Weekly cycle:
| Day | Activity |
|---|---|
| Monday | Choose what to test: the riskiest open question and what artifact (paper, prototype, live feature). Write the task list. |
| Tuesday | Recruit three people for Thursday; prepare the artifact; send reminders. |
| Wednesday | Dry run with a teammate; fix the script. |
| Thursday | Run three sessions of 30 to 45 minutes each, with observers. After each, 10 minutes of notes. |
| Thursday end | 30-minute debrief: top findings, decisions, next question. |
| Friday | Update the learning log, canvas and backlog. |

Rules:
- Three per week beats twelve every quarter, because problems repeat across sessions and each week fixes the previous week's problems.
- Run it even without a prototype: watch people use the live product or a rival's.
- If the same problem shows in two of three sessions, treat it as likely and fix it before the next week.
- Rotate observers; each team member should watch at least one session a month (a workable default).
- If a week truly cannot run, shorten it, do not skip it. Skipping twice kills the habit.
- Recruit from the target group, with a mix of newcomers and experienced users.

Limits: three people will not size a market or prove a rate. Use them to find problems and form hypotheses; use data for how many.

## 8. Interview guide (template and rules)

Rules:
1. Ask about the past ("Tell me about the last time you..."), not the future ("Would you...?").
2. Ask for specifics: who, when, where, what happened next, what did you use.
3. One question at a time; then be quiet. Count to five before filling a silence.
4. Do not pitch. Do not defend. Do not explain your idea until the end, if at all.
5. Follow the story: "What happened then?" "Why was that?" "How did you feel about that?" "What did you do instead?"
6. Ask for the artifact: "Can you show me?" Observing beats describing.
7. Avoid leading wording ("Don't you find it hard to...").
8. Look for workarounds, spend (time, money) and emotion; these show real pain.
9. End with "Is there anything I should have asked?" and "Who else should I talk to?"
10. Never ask people to design the solution. Ask about their problem.

Template:
```
INTERVIEW GUIDE   Study: ____   Hypothesis/assumption tested: H__   Duration: 30-45 min
Participant (screener result): ____   Interviewer: ____   Note-taker: ____   Date: ____

0. Before (2 min): welcome, purpose ("learn how you do X; not a test of you"),
   consent for notes/recording, right to stop, thanks.

1. Warm-up (3 min)
   - Tell me a bit about what you do and how X fits in.

2. Context (5 min)
   - When did you last [do the task]? Walk me through it.
   - Where were you, who was involved, what tools did you use?

3. The story (10-15 min)  (the core; follow what they say)
   - What was the first thing you did? What happened next?
   - Where did it get hard, slow or annoying?
   - What did you do about it? Has that happened before?
   - What did it cost you (time, money, stress)?

4. Alternatives (5 min)
   - What else have you tried? Why did you stop?
   - What would you not give up from how you do it today?

5. Task / prototype (10 min, evaluative only)
   - Task: "Please [do realistic task]." Think aloud. No help.
   - Prompts: "What are you looking at?" "What did you expect to happen?"

6. Close (3 min)
   - Is there anything I should have asked?
   - Who else should I talk to?
   - Thanks, incentive, next steps.

Observation sheet (per session): quotes (exact words), behaviours seen, problems, surprises,
workarounds, questions raised, what the participant did NOT do.
```

Filled prompts for the meal-planner:
- "Tell me about the last time you decided what to cook for the week."
- "What did you do on Wednesday when the plan changed?"
- "Show me the list you used last week."

## 9. Running a session: observer rules

- Observers watch in a separate room or muted on the call.
- Write observations on single notes: one behaviour or quote per note, with the participant code.
- Do not interrupt or help. Do not interpret aloud during the session.
- Record facts (what the person did, said, hesitated on) on the left; ideas and solutions in a separate parking list.
- After each session, take 10 minutes: each observer marks the top three things seen.
- Note what happened before a problem, not only the problem.

## 10. Making sense of findings

Steps (45 to 60 minutes after the weekly block):
1. Dump: all notes on a wall or board, one fact per note, coded by participant.
2. Cluster: move notes into groups by theme (similar behaviours, same step in the flow).
3. Name each cluster with a plain sentence of what happened ("Three of three could not find where to save").
4. Count: for each cluster, number of participants affected. Do not turn counts into percentages with three people.
5. Rate severity: blocked the task (high), slowed or confused (medium), annoyance (low).
6. Separate: observation (what we saw), inference (what we think it means), idea (what we could do). Keep three columns.
7. Map to hypotheses: supported, challenged, new.
8. Choose: top three problems to fix or investigate next week, with an owner.
9. Share: one page or channel post with the top three, one clip or quote each (with consent), and the decision.

Rules: keep raw notes; do not rewrite them. Challenge any cluster supported by one vivid story. Quiet observations count as much as quotes.

## 11. Patterns over time

- Keep the learning log (section 14) and tag each finding with a theme.
- Review monthly: which themes recur? Which hypotheses have held across several tests? Which findings changed decisions?
- Use a simple frequency table by theme and month. A theme appearing in most weeks is a structural problem.
- Update proto-personas and the canvas from patterns, not from the latest session.
- Watch for drift: a theme that vanishes may be solved or may mean you stopped asking.
- Do not generalise from a pattern in a single segment.

## 12. Monitoring techniques

These run all the time with little effort and show what is happening at scale. Use them alongside sessions: sessions find why, monitoring finds how much.

### Support tickets and conversations
- Tag every contact by topic, product area and severity. Review the top five tags weekly.
- Read ten raw tickets per week to hear the wording.
- Rising contacts per 100 users on a topic after a release signals a regression or confusion.
- Limits: shows people who complain; silent leavers are missing.

### Search logs
- Internal search: top queries, queries with no results, queries repeated in the same session (refinement).
- Reveal: words users use, content they cannot find, features they expect.
- Action: add synonyms, content or an entry point; treat unmet queries as demand signals.
- External search (what brings them): queries that land on the site, and what they do next.

### Site and product usage analytics
- Funnel by step: entry, each step, completion; look for the largest drop.
- Paths: where people go after a key page; where they backtrack.
- Cohorts: retention by sign-up week.
- Events: instrument key actions; keep names consistent; document them in the tracking plan.
- Segments: new versus returning; device; channel.
- Limits: shows what, not why; pair each strange number with a session or a question.

### On-site surveys
- Short, triggered at a moment: after completing a task, on exit intent, or after a set number of visits.
- One to three questions. Example: "What were you trying to do today?" "Did you find it?" with an optional text field.
- Sample: a small share of visitors; avoid survey fatigue; never show during a critical step.
- Use open text to learn tasks and words; use ratings only to track change over time.
- Limits: self-selected respondents; opinion not behaviour.

### Other signals
- Sales calls and objections, community and social posts, app-store reviews, cancellation reasons (ask at cancel), session recordings (watch a sample, respect privacy).

Set a weekly 30-minute monitoring review: support tags, search misses, funnel, survey comments. Feed findings into the learning log and the hypothesis list.

## 13. Reconciling conflicting findings

Conflicts are normal. Treat each as a new question.

| Conflict | Likely cause | Resolve by |
|---|---|---|
| Interviews say yes, behaviour says no | People say what is polite; behaviour is the real signal | Trust behaviour; ask what stopped them |
| Analytics shows a drop, sessions show no problem | Wrong segment or sample; problem is outside the tested step | Segment the data; test the exact segment |
| Survey ratings high, retention low | Self-selection; satisfaction is not use | Compare with cohort retention; interview leavers |
| Two sessions disagree | Different goals or experience levels | Split into two groups; test both |
| Quantitative winner, qualitative dislike | Short-term gain with long-term cost | Add a longer-window metric and a guardrail |
| Support says users are confused, usage looks fine | Confused users are a vocal minority, or they succeed by working around | Estimate the share via the funnel and tag counts |
| Team opinion versus data | Anchoring on a belief | Re-state the hypothesis; agree what would change minds; run it |

Procedure:
1. List the sources and what each really measures (what, why, who, how many).
2. Check each for bias (sample, wording, timing, who is missing).
3. Rank by evidence strength (behaviour at scale over opinion in a few).
4. Form a hypothesis that explains both.
5. Design the smallest test that separates the explanations.
6. Record the conflict and the resolution in the learning log.

## 14. Learning log template

One entry per experiment or study. Keep it in one file in the repository, newest first.

```
LEARNING LOG ENTRY   L__   Date: ____   Owner: ____

Hypothesis tested: H__ (text in one line)
Method and card: E__  (method, audience, sample, period)
Evidence strength: weak | medium | strong

What we saw (facts only):
- Counts, rates with denominators, baseline vs result
- Quotes or behaviours (participant codes)

What we think it means (interpretation, marked as such):
- ...

Hypothesis status: supported | refuted | inconclusive
Confidence: low | medium | high   Why: ____

Decision: persevere | pivot | kill     Date: ____
Reason (one paragraph): ________________________________

What changes as a result:
- Canvas boxes updated: __
- Backlog / code changes: __
- Persona changes: __
- New hypotheses: H__, H__

Next experiment: E__ (question: ____)
Open questions: ____
Theme tags: ____, ____
```

## 15. Research that keeps pace with sprints

- Research is quick and rough on purpose: results are due before the next sprint, and raw data (clips, notes, counts) matters more than a polished report.
- Spread research over the whole team. A single researcher or designer becomes a bottleneck. Developers who watch sessions and run hands-on tests build understanding of and support for the work.
- Not everyone must run interviews, but everyone must know the results of interviews, field visits and usability tests. Share findings the same day, with a clip or a quote and consent.
- A lighter slot pattern is the "three, twelve, one" rhythm: three users, recruited by noon, once a week. Use it when the Thursday block is too heavy. Keep the same slot each week. (This is a workable default.)
- Match method to the stage in the think, make, check loop:
  - Think: pull existing customer data into assumed personas, write hypotheses, set success metrics (engagement, time spent, satisfaction).
  - Make: paper sketches and clickable prototypes.
  - Check: small sets of usability sessions, interviews and surveys, reading task completion, ease of understanding and satisfaction.
- Research techniques by stage: weekly usability sessions, interviews, tests of sketches and wireframes, surveys, A/B tests, and product telemetry after release. Mix qualitative (why) and quantitative (how many).
- Release to a subset of users first, then keep iterating.
- Keep a standing group of early adopters or willing customers for review sessions every week or two.
- Researchers should share findings quickly after each session, and discovery should add research skill when the team has little.
- Keep research cadence honest in long-cycle businesses: a weekly slot may not fit. Shorten the cycle with prototypes, or use a fortnightly slot, and say so.
- A discovery share of team time is in SKILL.md defaults.
