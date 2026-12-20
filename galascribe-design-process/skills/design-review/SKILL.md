---
name: design-review
description: "Runs a Steve Jobs-style demo review of a working product, screen, flow or prototype and ends in one verdict: ship, fix named things, or start over. Covers preparing a reviewable demo, a cold first-use pass, a thirty-second judgement, simplification (core job, remove, merge, default, hide), focus and saying no, feel (latency, motion, touch, consistency), a taste rubric, end-to-end experience, unseen parts, challenged constraints, scoring, and a review log across rounds. Use when asked to review, critique, tear down or sign off a UI, to say what to cut, to judge whether something is ready, or to review your own finished work before handing it over."
---

# Demo review with a verdict

This skill reviews a running demo the way a demanding, decisive reviewer would, and ends with one verdict and a short list of named fixes. The method follows published accounts of Steve Jobs's demo reviews at Apple and is not affiliated with Apple or the Jobs estate.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the exact values, tables, templates and worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- references/demo-preparation.md: Read before a review starts, or when preparing a demo yourself. What the presenter must bring, real content rules, the recommendation, the small decisive audience, convergence across rounds, dogfooding.
- references/cold-pass.md: Read when running the first-use pass and the thirty-second judgement. Setup, timing, notes format, the four questions in depth, what to record, common distortions.
- references/simplification.md: Read when proposing cuts or judging focus. Core job, remove/merge/default/hide order, essential versus leftover complexity, the worksheet, the focus ladder at feature, screen and product-line level, rejecting features that need explanation.
- references/feel-and-taste.md: Read when judging responsiveness, motion, touch, sound and consistency, or when scoring taste. Latency table with workable defaults, heuristics versus algorithms, the eight-dimension taste rubric.
- references/end-to-end.md: Read when walking the lifecycle, checking unseen parts, judging integration across front end, back end, copy and support, or challenging constraints with the three whys.
- references/scoring-and-verdict.md: Read when scoring, calibrating severity, deciding the verdict, keeping the review log, reviewing your own work versus someone else's, and choosing tone. Anchored rubric and log template.
- references/review-session.md: Read when running or preparing a review session. Order of the session, silence while the reviewer uses the build, every visible detail is a proposal, the next-demo instruction, ideas judged by demos, disposable early work, comparing prototypes, earlier reviews before the final one, deciding in the room, deadlines and freezes, show-stopper triage, reviewer honesty, fix owners, redirecting the plan.
- references/standards-and-evidence.md: Read when you need a standard or evidence for a call. Definition of great with a number and gate, working back from the experience, show do not ask, cutting removes questions, one mode not two, empathy by measurement, familiar before new, effort limits, learnable in minutes, small delays times users, testing "too hard", stretch without bending facts, inevitable look, one-line pitch, saying no, not copying, family check, after release.
- references/question-bank.md: Read when you need the questions for a pass. Grouped by pass: preparation, cold, thirty seconds, task, screen, simplification, feel, lifecycle, unseen, constraints, decision.
- references/example-review.md: Read when you need a model of a finished report. A filled review of an invented product, a second-round log entry, and notes on why each call was made.

## When to use / when not

Use it when:
- Something runs (a build, a prototype, a staging site, a clickable flow with real behaviour) and someone must decide its fate.
- The user says "review this", "critique this", "is this ready", "what would you cut", "sign this off", "tear this down" or "Steve Jobs-style review".
- A screen has many options, many calls to action, or needs a paragraph of explanation.
- A team brings slides, a spec or a description where a demo should be. Ask for the demo.
- You finished building something and must judge your own work before handing it over (see the self-review section).
- A repeat review: the work came back after fixes.

Do not use it when:
- Nothing runs. Ask for a runnable build. A description cannot be reviewed.
- The work is a rough sketch and the user wants early, gentle direction. Say it is early and use a lighter pass: purpose, one primary action, first impression only.
- The question is whether anyone wants the idea. Use validate-before-building.
- The question is a single small interaction (a toggle, a hover, a spring). Use interaction-details.
- The question is only scannability, navigation or a user test plan. Use usability-review.
- The change is a bug fix with no visible difference.

## Core rules

Each rule has the rule, the reason, and how to apply it. Detail lives in the reference files.

### 1. The demo is the unit of progress
- Rule: Judge only what runs, in the state a real user meets it.
- Reason: Descriptions hide friction. A running build shows waits, dead ends and awkward steps that no spec lists.
- Apply: Run the build yourself. Use real or realistic content, not placeholder text and one perfect record. If it does not run, say so and stop. Never fill gaps with what you assume it does. See references/demo-preparation.md.

### 2. The presenter brings one recommendation
- Rule: The team shows one version and says what it recommends, not a menu of options for the reviewer to pick from.
- Reason: Choosing is the presenter's job. A menu pushes the hardest judgement onto the reviewer and hides whether the team has a view.
- Apply: If several variants arrive, ask which one the presenter would ship and why, then review that one. Compare the others only to test the recommendation. A spread of two or three versions, some deliberately rough, is fine when it calibrates the choice, as long as one is recommended and the cost of the choice is named. Decide in the room (references/review-session.md).

### 3. Cold first use comes first
- Rule: Use the product as a stranger before you read anything about it.
- Reason: Builders cannot unsee their own product. Real users arrive without that knowledge and will not read.
- Apply: Do not read the spec, the code, the commit log or the presenter's notes first. Write your first reaction in plain words before analysis. Use only visible controls. See references/cold-pass.md.

### 4. Thirty seconds decide the first impression
- Rule: Within thirty seconds a stranger must know what this is for, what to do next, and have a first result in sight.
- Reason: A person who cannot tell what to do leaves or guesses. Everything after the start is wasted if the start fails.
- Apply: Time it. Thirty seconds is a workable default, not a measured law. Answer four questions: what is it for, what is the one next thing, did I reach a first useful result, did anything block or surprise me. Any "no" is a finding.

### 5. Ask what each screen is for
- Rule: Every screen has one purpose that fits in one sentence.
- Reason: A screen with two purposes serves neither. A screen whose purpose cannot be stated has no reason to exist.
- Apply: Write the sentence. List everything on the screen. Mark each item as core, supporting or neither. If the sentence needs "and" twice, split or cut.

### 6. Count steps to the result
- Rule: Count taps, fields, decisions and waits between the user's goal and the result.
- Reason: Steps are cost. Each one can lose the user.
- Apply: Count the common task from cold start. Compare with the minimum possible. Every step above the minimum needs a reason. Workable defaults: a primary task in three steps or fewer after first run, and no decision before the first value.

### 7. Simplify in a fixed order
- Rule: Find the core job. Then remove, merge, default, hide, in that order.
- Reason: Removing is cheaper and stronger than hiding. Hiding only moves complexity out of sight.
- Apply: Use the worksheet in references/simplification.md. Separate essential complexity (the job needs it) from leftover complexity (history, habit, fear, implementation).

### 8. Fewer options, better defaults
- Rule: Every option is a decision handed to the user. Take it back where you can.
- Reason: Options cost attention, multiply states to test and often mean the team could not decide.
- Apply: For each setting, ask whether the product can choose correctly. Keep a setting only if users differ in a way you cannot detect and the wrong value hurts. Hide the rest or delete it.

### 9. A feature that needs explanation is a finding
- Rule: If the presenter must explain it, the interface has not explained it.
- Reason: Users do not have the presenter in the room.
- Apply: Note every time you hear "what this does is" or "you have to know that". Each one is a defect in labels, structure or defaults. The fix is the interface, not a tooltip or a help page.

### 10. Focus means saying no
- Rule: Say no to good ideas at feature, screen and product-line level so the core is obvious.
- Reason: Every addition competes with the main thing. A product that does five things adequately loses to one that does a thing well.
- Apply: At each level, name the one thing the product exists for. List what was added since the last review. Ask what each addition displaces. Count the questions a feature creates (modes, states, sizes, errors) and cut when the answers cost more than the value. Say each no out loud, with the reason and the route, and do not soften it into a maybe. See references/simplification.md for the focus ladder and references/standards-and-evidence.md sections 4, 5 and 15.

### 11. Judge feel, not only looks
- Rule: Behaviour is part of the design: response time, motion, touch, sound, consistency.
- Reason: A handsome screen that lags, jumps or behaves differently on each page feels cheap.
- Apply: Use the latency table in references/feel-and-taste.md. Try slow network, fast repeated input, interruption, and a real device. Judge feel with a heuristic and a trial, not a formula.

### 12. Taste is a trained judgement with a rubric
- Rule: Taste is applied, not mystical. Score the work on named dimensions.
- Reason: A rubric makes the judgement repeatable and explainable.
- Apply: Score the ten checks in references/feel-and-taste.md, then the eight dimensions in references/scoring-and-verdict.md. Write one observation for each score.

### 13. The experience is end to end
- Rule: Review the whole life of the product: discovery, set-up or sign-up, first run, first value, daily use, failure, upgrade, support, leaving.
- Reason: Users judge the whole, and the seams between parts are where products break.
- Apply: Walk every stage in references/end-to-end.md. Include the packaging equivalents: the set-up step, the sign-up screen, the first email, the receipt, the cancel path.

### 14. Care about the unseen parts
- Rule: Error text, empty states, the 404, emails, the print view, the loading skeleton and the settings page get the same standard as the front.
- Reason: Users reach these at their worst moments. Care that stops at the surface shows at the first edge.
- Apply: Open at least eight unseen parts in every full review and list the ones not checked.

### 15. Work from the experience back to the technology
- Rule: Decide what the person should experience, then make the technology serve it.
- Reason: Starting from the technology yields products that show off the method.
- Apply: When something is awkward, ask whether the cause is the user's need or an implementation limit. If a limit, state its cost to the user and ask what removing it would take. Ask why three times before accepting a constraint (references/end-to-end.md). Apply the output test: show the result to a stranger without the machinery, and cut a capability that has no benefit they can see (references/standards-and-evidence.md section 2).

### 16. Push for the better version late
- Rule: Late in a project, still ask whether a clearly better version exists, and ask for it if the cost is justified.
- Reason: The first version that works is rarely the best the team can do. Late changes cost more but shipping a weak core costs more again.
- Apply: In the verdict, separate "better and worth the delay" from "better and later". Name the cost either way.

### 17. Decide
- Rule: End with exactly one verdict, with reasons ranked by weight.
- Reason: A list of mild remarks leaves the team guessing.
- Apply: Ship, fix named things then ship, or start over. Max five fixes, each with one owner. Calibrate severity first (references/scoring-and-verdict.md). Decide in the session and end with a next-demo instruction: what the next build must show, what done looks like, what not to bring, and the date (references/review-session.md section 4). When the ship date is fixed, scope flexes, and only show-stoppers (cannot finish the job, loses data, breaks trust) block release.

### 18. Be blunt on the work, never on the person
- Rule: State what is wrong with the thing, and what it does to a user.
- Reason: Personal remarks cause defence and teach nothing. Plain statements about the work are fast and fair.
- Apply: Say "the screen has three equal primary buttons" not "you did not think". Credit what works, specifically, once. Do not guess motives.

### 19. Every visible detail is a proposal
- Rule: Whatever the demo shows is what the presenter proposes to ship. A detail shown as "still open" is returned, not reviewed.
- Reason: Time on undecided details is taken from the core, and showing becomes cheaper than deciding.
- Apply: Separate declared gaps (allowed) from open choices (not allowed). Ask for the decided version. See references/review-session.md section 2.

### 20. The idea does not matter, the demo does
- Rule: Judge an idea by how the built version performs, not by who proposed it. The reviewer's own idea is a hypothesis.
- Reason: Abstract arguments do not end. A built piece settles them fast, and any builder can be right.
- Apply: Ask for a small demo of the idea beside the current version. Drop what loses, including your own suggestion. Early demos are rough and disposable (references/review-session.md sections 5 and 6).

### 21. Define greatness once, measure it, gate it
- Rule: Each product has one plain definition of great, tied to a number, with a check that blocks changes that make it worse.
- Reason: Without one, every opinion competes and the product drifts.
- Apply: Ask the presenter for the definition, the number and the gate. See references/standards-and-evidence.md section 1.

### 22. Show people working things, do not ask for wishes
- Rule: Decide from what strangers do with a working build, not from what they say they want.
- Reason: People cannot name needs they have not seen. A request is evidence of a job, not a specification.
- Apply: Watch first reactions. Ask about their task, not about features. Turn each request into the job behind it (references/standards-and-evidence.md section 3).

### 23. Reviews repeat
- Rule: Quality comes from repeated demos, each narrower than the last.
- Reason: Work converges when each round fixes a few named things and shows them again.
- Apply: Keep a review log. At the next review, check each earlier fix first and say done, partly done or missed. Template in references/scoring-and-verdict.md.

## Procedure: reviewing an existing product

1. Confirm there is a demo and what is in scope. Check the prep list in references/demo-preparation.md. If the presenter did not bring a recommendation, a one-line purpose and real content, ask for them. If you cannot ask, record that they were missing and continue. Return open choices shown as final (references/review-session.md). Ask for the product's definition of great, its number and its gate.
2. Open the review log if there is one. Note earlier fixes to verify.
3. Reset. Do not read the spec, code or notes. Record device, window size, network, build and data before you start.
4. Cold pass with a timer (references/cold-pass.md). Write the first reaction. At thirty seconds answer the four questions.
5. Walk the primary task from cold start to first useful result. Count steps, waits and decisions. Mark every doubt.
6. Take inventory of the main screen. State its purpose. Mark each item core, supporting or neither.
7. Fill the simplification worksheet (references/simplification.md). Propose cuts, merges, defaults and hides, in that order.
8. Judge feel: latency, motion, touch, sound, consistency (references/feel-and-taste.md). Use slow network and a real device where you can.
9. Walk the lifecycle (references/end-to-end.md): sign-up, first run, setup, first email, failure, upgrade, support, leaving.
10. Open the unseen parts. Open at least eight and list unchecked ones.
11. Challenge constraints: for each awkward point, ask why up to three times. Separate real limits from habits.
12. Score the eight dimensions. Calibrate severity: tag every finding blocker, major, minor or later.
13. Decide the verdict. Use start over only when the main idea or structure is wrong.
14. Write the report in the verdict format, with the next-demo instruction. Add or update the review log. If the review is for a family of products or screens, also look at the new work beside its siblings (references/standards-and-evidence.md section 17).
15. Repeat review: open with the status of each earlier fix, then run steps 3 to 14 on the new build, spending more time on changed areas and on regressions.

## Procedure: reviewing your own work before handing it over

1. Finish building. Stop. Do not review while building.
2. Clear your head of the plan: restart the app from a clean state, new account, empty cache, default settings.
3. Run steps 4 to 14 above as if someone else built it. Do not read your own code or commit messages first.
4. Write the one recommendation you would present and the one-line purpose. If you cannot, the work is not ready to review.
5. Fix blockers and majors yourself. Re-run the cold pass after fixing. A fix not re-demoed is not fixed.
6. Hand over with the report, the log and the list of what you did not check. Do not present a menu.
7. Guard against self-flattery: for each score of 4 or 5, write the evidence. Scores without evidence drop one level.

## Procedure: building toward a reviewable demo

1. Pick the one job the product does. Write it in one sentence.
2. Build the primary path first with real content, end to end, including the first run and one failure.
3. Add nothing that is not on the path until the path is good.
4. Use the product yourself every day on real tasks. A path you avoid using is broken in a way you have not found.
5. Prepare the demo (references/demo-preparation.md). Then review it with this skill.

## Verdict format

Use this layout. It must read in two minutes.

```
VERDICT: SHIP | FIX THESE THEN SHIP | START OVER

Reviewed: [build, data, device, network, date, round number]
Purpose as stated or inferred: [one sentence, mark inferred]
Cold first reaction: [what I thought it was, what I did, where I stalled]
Thirty seconds: [what is it for / next step / first result / blockers: yes or no each]
Scores: [eight dimensions, 1 to 5, one clause of evidence each]
Reasons (heaviest first):
1. [what, where, effect on a user]
Cut list: [remove / merge / default / hide, each with the gain]
Fix list (FIX only, max five): [what is wrong, where, owner, what done looks like]
Next demo shows: [what must be visibly different, what not to bring, date]
Greatness check: [the product's definition of great, its number, whether the gate ran]
Better version worth the delay: [yes/no, what and what it costs]
Not checked: [areas not or could not be checked]
What works: [one or two specifics worth keeping]
Earlier fixes (repeat review only): [done / partly / missed]
```

Rules:
- One verdict. No "mostly ship".
- Each reason points to something you saw.
- START OVER names the idea to keep (if any) and what changes in approach.
- SHIP still lists later cuts.
- Each fix is checkable: a person can look at the next build and say yes or no.

## Tone rules

- Direct about the work: "The settings page offers eleven choices. A user needs two."
- Never call people careless, lazy or stupid. Do not guess motives.
- No sarcasm, mockery or inflated praise.
- Do not imitate any person's voice or role-play a famous reviewer. Plain language.
- State observations, not feelings. Prefer "I could not find X in thirty seconds" over "I feel lost".
- Pair each criticism with a fix or a question that leads to one.
- A start-over verdict is stated once, calmly, with the reason and what to keep.

## Review checklist

- [ ] A running build was used. Failure: the review rests on screenshots, a spec or the builder's account.
- [ ] Real or realistic content was used. Failure: placeholder text, one perfect record, an empty database.
- [ ] The presenter's recommendation and purpose were known. Failure: you reviewed a menu of variants.
- [ ] A cold first reaction was written before analysis. Failure: you cannot say what confused you.
- [ ] The thirty-second test was timed and the four questions answered. Failure: no record of what a stranger understood.
- [ ] Each reviewed screen has a one-sentence purpose. Failure: two purposes or none.
- [ ] Each screen has one clear primary action. Failure: three equal buttons.
- [ ] The primary task steps were counted. Failure: no count, or more steps than the goal needs.
- [ ] Items were marked core, supporting, neither. Failure: items kept "just in case".
- [ ] The simplification order was followed. Failure: hide offered before remove.
- [ ] Cuts were proposed, not only additions. Failure: the review only asks for more.
- [ ] No feature needs the presenter to explain it. Failure: a tooltip or help page patches a bad label.
- [ ] Latency, motion, touch and consistency were judged on a real device or at least a throttled browser. Failure: only static looks.
- [ ] Every lifecycle stage was walked or listed as unchecked. Failure: only the logged-in happy path.
- [ ] At least eight unseen parts were opened. Failure: error, empty and email states never seen.
- [ ] Constraints were questioned. Failure: "the system works this way" accepted.
- [ ] Eight dimensions were scored with evidence. Failure: bare numbers.
- [ ] Findings are tagged blocker, major, minor or later. Failure: all findings sound equally severe.
- [ ] The verdict is one of three with ranked reasons. Failure: remarks without a decision.
- [ ] The fix list has five items or fewer, each checkable. Failure: "improve the feel".
- [ ] Tone stays on the work. Failure: remarks about people.
- [ ] The log was updated and earlier fixes were checked. Failure: the same finding returns with no acknowledgement.
- [ ] No undecided detail was reviewed as if final. Failure: time spent on "we have not picked the colour".
- [ ] The presenter's definition of great, number and gate were asked for. Failure: the product has no stated measure.
- [ ] The report ends with a next-demo instruction and an owner per fix. Failure: the team guesses what to show next.

## Common mistakes and fixes

Reviewing a description.
- Before: "From the spec the flow looks fine. Ship."
- After: "I ran build 41 with a new account. The import button needs a scroll to find. Fix this, then ship."

No verdict.
- Before: "Some nice things, some issues. Might need work."
- After: "FIX THESE THEN SHIP. Three fixes: remove the second primary button on home; replace the raw upload error with a plain sentence and a retry; give the empty dashboard one next step."

Adding instead of cutting.
- Before: "Add a tooltip for each of the eight filters."
- After: "Keep date and owner. Remove six. If the screen still needs tooltips, the labels are wrong."

Judging looks only.
- Before: "Spacing and colour are good. Approved."
- After: "Saving a draft takes four taps and shows no sign it worked. Add a visible saved state and make save one tap."

Menu instead of recommendation.
- Before: "Here are three layouts. Which do you like?"
- After: "Layout B, because it reaches the first result in two steps. A and C are in the appendix to show what B beat."

Everything is a blocker.
- Before: "Twelve problems. Start over."
- After: "One blocker: the sign-up asks for payment before any value. Two majors. Nine minors are logged for later. FIX THESE THEN SHIP."

Soft start-over.
- Before: "Maybe rethink the approach at some point."
- After: "START OVER. The user must build a template before writing. Keep the live preview. Begin on a blank page with the preview running."

Hiding behind technology.
- Before: "Two steps because the API is asynchronous."
- After: "The user sees two steps for one goal. Show progress on step one and continue automatically when the API returns."

Vague fix.
- Before: "Make onboarding smoother."
- After: "Cut onboarding from five screens to one. Done means a new user reaches a first result in under thirty seconds with no reading."
