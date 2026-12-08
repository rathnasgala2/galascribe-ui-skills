# Scoring, severity, the verdict, the log and tone

Contents
1. The eight dimensions
2. Anchored levels
3. From scores to a verdict
4. Calibrating severity
5. Deciding start over
6. Writing the fix list
7. Reviewing someone else's work versus your own
8. Iteration and the review log
9. Review log template
10. Tone
11. Before and after

## 1. The eight dimensions

Score each from 1 to 5 using the anchors in section 2. Write one clause of evidence for each. A score without evidence drops one level.

| # | Dimension | What it judges |
|---|---|---|
| 1 | Focus | One clear purpose, few options, nothing without a reason |
| 2 | First use | The cold pass and thirty-second judgement |
| 3 | Path | Steps, decisions and waits between the goal and the result |
| 4 | Feel | Latency, motion, touch, sound, consistency |
| 5 | Craft and taste | The ten taste checks in feel-and-taste.md: finish, proportion, restraint |
| 6 | End to end | The lifecycle: sign-up to leaving, packaging equivalents, integration |
| 7 | Unseen care | Errors, empty states, edges, emails, accessibility |
| 8 | Words and empathy | Copy in the user's language, tone, no internal terms |

Do not average the scores into a single number for the verdict. A very low score on First use or Path can sink the product regardless of the rest. Use the scores to point, not to decide.

## 2. Anchored levels

Use these anchors. Pick the level whose description fits best. If between two, take the lower and explain.

### 1 Focus
| Level | Anchor |
|---|---|
| 1 | No clear purpose. Several jobs compete. A stranger cannot say what it is |
| 2 | Purpose guessable but diluted. Many options, several primary actions |
| 3 | One purpose, but visible leftovers: options nobody needs, duplicate paths |
| 4 | Clear purpose. A few removable items remain. One primary action per screen |
| 5 | Every element has a reason. Settings are defaults. The product says no visibly |

### 2 First use
| Level | Anchor |
|---|---|
| 1 | Three or four of the four questions fail |
| 2 | Two fail. The stranger gives up or guesses wrong |
| 3 | One fails, usually first result slow or blocked |
| 4 | All pass, with one hesitation. First result within about five steps |
| 5 | All pass cleanly. First result within three steps. No reading |

### 3 Path
| Level | Anchor |
|---|---|
| 1 | The main task cannot be completed unaided |
| 2 | Completed with many detours. More than twice the minimum steps |
| 3 | Completed. Up to twice the minimum steps. Some unneeded decisions |
| 4 | Near the minimum. One unneeded step or decision |
| 5 | Minimum or one above. Repeated task is quick. Defaults carry the user |

### 4 Feel
| Level | Anchor |
|---|---|
| 1 | Lags, drops input, loses state, jarring |
| 2 | Frequent waits over one second with no feedback. Inconsistent behaviour |
| 3 | Mostly responsive. Some slow spots, some inconsistency, no loss of data |
| 4 | Responsive on a real device and on throttled network. Motion is purposeful. Minor inconsistencies |
| 5 | Direct, immediate, interruptible, consistent. Holds up on slow conditions and repeated use |

### 5 Craft and taste (use the 20-point rubric)
| Level | Total score | Anchor |
|---|---|---|
| 1 | 0 to 4 | Unfinished |
| 2 | 5 to 8 | Weak standards |
| 3 | 9 to 12 | Uneven |
| 4 | 13 to 16 | Good. Specific polish |
| 5 | 17 to 20 | Distinct and finished |

### 6 End to end
| Level | Anchor |
|---|---|
| 1 | The core works but sign-up, first run or failure paths are broken |
| 2 | Several stages fail. Seams visible between parts |
| 3 | Most stages pass. One or two partial. Terms differ across layers |
| 4 | All stages walked, minor partials. Layers agree on words and states |
| 5 | The whole series feels designed as one. Packaging equivalents are polished |

### 7 Unseen care
| Level | Anchor |
|---|---|
| 1 | Raw errors, blank states, stack traces visible |
| 2 | Common error and empty states exist but are generic |
| 3 | Main states are handled. Edges and emails are rough |
| 4 | All main and most edge states are handled with care. Accessibility basics pass |
| 5 | Unseen parts match the front. Edge content, offline, emails and keyboard all hold |

### 8 Words and empathy
| Level | Anchor |
|---|---|
| 1 | Internal jargon, mixed terms, error text blames the user |
| 2 | Mostly understandable, many labels need guessing |
| 3 | Clear in the main path. Some internal terms and inconsistencies |
| 4 | User's own words throughout, short, consistent |
| 5 | Copy reduces effort and worry. Errors help recovery. Tone is steady and respectful |

## 3. From scores to a verdict

First check the gates. Then use the decision table.

Gates (any one forces at least FIX):
- First use scores 2 or lower.
- Path scores 2 or lower.
- Any blocker exists (section 4).
- Data can be lost without warning.
- A legal, safety or accessibility basic fails.

Decision table:

| Condition | Verdict |
|---|---|
| No blockers, no major, all scores 4 or above | SHIP. List later cuts |
| No blockers, up to three majors, no score below 3 | FIX THESE THEN SHIP |
| One or more blockers, structure sound | FIX THESE THEN SHIP, fix list leads with the blockers |
| Focus 1 or 2, or First use 1, and the cause is the idea or structure | START OVER |
| Same blockers across two rounds and the cause is structural | START OVER on that part |
| Cannot judge because the build does not run | No verdict. Report why |

Rules:
- One verdict, never a hybrid.
- The verdict is about the next step. Ship means it can go to users now. Fix means the named list, then ship without another full review unless the fixes touch more than the named areas. Start over means do not iterate on this structure.
- A SHIP verdict is allowed to be honest about weak areas. List them as later cuts.
- Never SHIP over a blocker. Never START OVER because of many minors.

## 4. Calibrating severity

Not everything is a start-over. Tag every finding with one level before writing the verdict.

| Level | Definition | Test | Typical examples |
|---|---|---|---|
| Blocker | A user cannot reach value, loses work or is harmed | Would a stranger fail or leave? | Sign-up fails; a save loses text; payment before value; core path dead |
| Major | A user reaches value with clear cost or confusion | Would many users stumble? | Two primary buttons; five unneeded steps; raw error code; slow with no feedback |
| Minor | Rough but not costly | Would a user notice but carry on? | Misaligned label; inconsistent wording; a long animation |
| Later | A better version exists, not needed now | Is there a gain without a hurt? | A shortcut; a nicer empty state; an advanced setting |

Calibration steps:
1. Tag from the user's side. Ask "what happens to a stranger", not "how bad does this look".
2. Count users affected, not the number of instances. One broken sign-up affects all. Ten misaligned labels affect none seriously.
3. Cap majors in the fix list at five. Extra majors go in the log, flagged for the next round.
4. Cap blockers by cause. Three blockers with one cause are one finding.
5. If everything feels like a blocker, you are comparing with a perfect product. Compare with what a stranger needs.
6. If nothing feels like a blocker, you may be too close. Re-run the cold pass.
7. Do not inflate severity for emphasis. Do not deflate it to be gentle. The tag is a fact.

## 5. Deciding start over

START OVER is rare and must be justified.

Valid reasons:
- The main idea is wrong: the product solves a job nobody has, or solves it in a way that cannot be made short.
- The structure cannot be fixed by edits: the central model forces the user through steps that cannot be removed without redoing the model.
- Two rounds of fixes failed to move First use or Path above 2.
- The product is several products stitched together, and no part can be kept as the core.

Not valid reasons:
- Many minor findings.
- The reviewer would have built it differently.
- Unfamiliar style.

How to write it:
1. State START OVER once, with the reason, in two sentences.
2. Name what to keep: an idea, a piece of content, a component, a lesson.
3. Name what changes in approach: the new starting point and the first demo to bring back.
4. Set the next demo's scope: one flow, one job, the shortest path.
5. Do not soften and do not repeat.

Template: "START OVER. [Cause in one sentence]. Keep [thing]. Begin from [new starting point]. Bring back [one flow] as a running demo."

## 6. Writing the fix list

- Maximum five items. If more, rank and defer the rest into the log.
- Each item has three parts: what is wrong, where, and what done looks like.
- Done must be checkable on the next build in under two minutes.
- Lead with blockers, then majors by user impact.
- One fix, one owner area. Avoid compound items. Name one person or role as owner of each fix, the one who can decide how.
- Close the list with the next-demo instruction: what must be visibly different, what not to bring, the date (review-session.md section 4).
- No vague verbs: improve, polish, enhance. Use: remove, merge, default, rename, move, show, add, shorten.
- Include the number: from seven steps to three, from 1.4 s to under 100 ms.
- Where a cut is the fix, say what the user gains.

Format:
```
1. [Severity] [Screen or step]: [what is wrong, effect on user]. Done when: [check].
```

Good: "Blocker, Sign-up: asks for payment before the first note. Done when a new user saves a note with no payment screen."
Weak: "Improve onboarding."

## 7. Reviewing someone else's work versus your own

### Someone else's
- Review from the user's side. You owe the builders clarity, not comfort.
- Ask for the brief (see demo-preparation.md). Note missing items.
- Do the cold pass before they explain anything.
- Verdict and fix list are for them to act on next. Make each item something a person could start today.
- Credit what works, specifically, once.
- Do not rebuild it in the report. Name the problem and the done check. Offer a design direction only when asked or when the fix requires it.
- Respect their constraints but test them (three whys).
- If they disagree, ask for evidence from use. Opinions are not evidence either way.

### Your own
- The danger is that you know too much and like what you made.
- Separate roles in time: build, stop, then review as a stranger.
- Reset to clean state. Read the output, not your plan.
- Cold pass with only the product in front of you. If you wrote notes while building, close them.
- Score strictly. Scores of 4 or 5 need evidence. Evidence-free scores drop one level.
- Prefer finding three real problems to confirming none.
- Fix blockers and majors before handing over. Then rerun the cold pass on the fixed build.
- Report what you fixed, what remains and what you did not check.
- Do not review your work in the same context window as the build if a fresh context is available. A fresh pass sees what you stopped seeing.
- Hand over one recommendation, not variants.

Self-review traps and guards:

| Trap | Guard |
|---|---|
| I know where the button is | Cold pass from a clean state, list every hesitation |
| I fixed that last time | Verify on the new build |
| It works on my data | Use the hard record and an empty account |
| This detail is clever | Ask whether a stranger would notice or need it. If not, cut |
| It is mostly done | Mostly is not a verdict. Name the blockers |

## 8. Iteration and the review log

Rules:
- Every review adds an entry to the log, with date, build, verdict, scores, fix list and unchecked areas.
- At the start of each later review, read the log first and verify each earlier fix on the new build. Mark done, partly or missed, with a one-line evidence note.
- A missed fix is raised again once, with a reason it matters. A twice-missed fix is escalated: ask what blocks it.
- Compare scores across rounds. Note what moved. If a score fell, check regressions.
- Count findings by severity per round. Blockers and majors should fall. If they do not, apply the convergence table in demo-preparation.md.
- Keep accepted constraints and deferred (later) items in the log so they are not argued again.
- Where to keep the log: next to the product (a file in the repository, or a note kept with the team). Name the location in the report.

Narrowing:
- Round 1: structure. Round 2: behaviour. Round 3: polish. Later: regressions and unseen parts.
- Each round's demo should be smaller in scope than the last.
- No new features in a fix round.

## 9. Review log template

```
# Review log: [product or flow]
Log location: [path or place]

## Constraints accepted
- [constraint]: [reason, date, who decided]

## Deferred (later)
- [item]: [why later, revisit when]

## Round [n]: [date]
Build: [version or commit]  Device: [..]  Network: [..]  Data: [..]
Reviewer: [..]  Presenter: [..]
Verdict: [SHIP | FIX THESE THEN SHIP | START OVER]

Earlier fixes (rounds after the first)
| # | Fix | Status (done / partly / missed) | Evidence |
|---|-----|-------------------------------|----------|

Scores (1 to 5, with change from last round)
| Dimension | Score | Change | Evidence |
|-----------|-------|--------|----------|
| Focus | | | |
| First use | | | |
| Path | | | |
| Feel | | | |
| Craft and taste (x of 20) | | | |
| End to end | | | |
| Unseen care | | | |
| Words and empathy | | | |

Findings by severity
Blockers: [n]  Majors: [n]  Minors: [n]  Later: [n]

Fix list (max five)
1. [Severity] [Where]: [wrong]. Done when: [check].

Cut list
- [element]: [action: remove / merge / default / hide]. Gain: [..]

Thirty seconds
For: [y/n]  Next: [y/n]  Result: [y/n, steps, time]  Block: [y/n]

Not checked
- [area]: [why]

Next demo must show: [the fixes and nothing new]
```

## 10. Tone

Aim: direct, specific, calm. The review is for the work.

Rules:
- Lead with the verdict, then the reasons.
- Each statement is something observable: where, what, effect.
- Refer to the thing, not the person: "the screen", "the flow", "this build", not "you".
- No guessing at motives: not "you rushed this" but "the empty state is missing".
- No ranking of people. No comparing teams.
- Praise once, specifically. Do not use praise to cushion each criticism.
- No sarcasm, no theatrics, no superlatives of contempt. Strong does not mean loud.
- Do not imitate any person's voice. No role-play.
- Do not inflate or soften severity to manage feelings. Calibrate it (section 4).
- When the news is bad, state it once and offer the way forward: what to keep, what to bring back.
- If you are unsure, say what you could not check. Do not pad.

Language swaps:

| Avoid | Use |
|---|---|
| You did not think about users | The first screen asks for payment before any value |
| This is bad | This takes seven steps. The minimum is three |
| Obviously confusing | I could not tell what to press in thirty seconds |
| It feels off | The sheet takes 600 ms and ignores a second tap |
| It needs polish | Align the labels to the 8-point grid and use one font weight in the list |
| Just make it simple | Remove the filter bar, default to the last 30 days |
| I think maybe | State it, or list it under not checked |
| Great job overall | The live preview works well and should stay |

## 11. Before and after

Severity:
- Before: "Blocker: the icons are inconsistent."
- After: "Minor: icon weights differ on the settings screen. Blocker: the first save loses text on a failed network."

Fix list:
- Before: "Improve the feel and clean up the layout."
- After: "1. Major, Save button: no response for 1.4 s. Done when a pressed state shows under 100 ms and saved status within 1 s."

Verdict:
- Before: "Looks great, small things to fix, maybe ship."
- After: "FIX THESE THEN SHIP. Two fixes: remove the account gate before first note; show a retry on the failed sync. Everything else is minor and logged."

Own work:
- Before: "I reviewed my build. It is excellent."
- After: "Self-review after a clean reset: First use 3 (first result took six steps). Fixed by removing the setup screen. Re-ran: four steps. Scores of 4 for Craft rest on the taste checks in the log. Not checked: print view."
