# Preparing a demo that can be reviewed

Contents
1. Why the demo is the unit
2. What the presenter brings
3. Real content rules
4. One recommendation, not a menu
5. The small decisive audience
6. Convergence across rounds
7. The seven qualities the work needs
8. Dogfooding
9. Demo environment checklist
10. Presenter brief template
11. If the presenter did not prepare
12. Before and after

## 1. Why the demo is the unit

Progress is what runs. A plan, a spec or a slide is a claim. A running build is evidence.

- A demo exposes waits, dead ends, awkward steps and odd defaults that writing never shows.
- A demo forces decisions. A button either exists or it does not.
- A demo can be compared with the last one. Progress becomes visible.
- A demo makes the reviewer a user for a few minutes. That is the point.

Rules:
- Do not review a document in place of a demo. Review it only for what it is, a document.
- A demo may be rough in looks. It may not be fake in behaviour. A clickable image that pretends to work is a slide.
- If part is faked to save time, the presenter says exactly which part before the review starts.

Decision table:

| What arrives | Action |
|---|---|
| Running build with real content | Review in full |
| Running build with placeholder content | Ask for real content, or review only structure and say so |
| Clickable mock with no logic | Review structure and first impression only, label it early |
| Slides or spec | Do not review. Ask for a demo |
| Screen recording | Review what is shown. Do not judge feel or unseen parts. List them unchecked |
| Several variants, no preference | Ask for the recommendation first (section 4) |

## 2. What the presenter brings

The presenter owns readiness. Before the review the presenter provides:

1. A build that runs on the target device or in the target browser, installed or loaded the way a user gets it.
2. A one-sentence purpose: who it is for and what job it does.
3. One recommendation: the version they would ship, and the single reason it beats the alternatives.
4. Real content in the state a user would have: a realistic account, realistic volume, realistic text length.
5. A reset path: a way to return to a clean first-run state in under a minute.
6. A list of known gaps: what is not built, faked or broken, stated up front.
7. What changed since the last review, if there was one, mapped to each earlier fix.

The reviewer does not need the spec, the code or the architecture. A demo that needs them to be understood has failed the cold pass.

What the presenter does not do:
- Explain how to use it during the cold pass.
- Steer the reviewer around rough areas.
- Present a menu of options and ask the reviewer to choose.
- Fill silence with justification. Silence while the reviewer uses the product is data.

## 3. Real content rules

Placeholder content hides the problems that real content creates.

| Content type | Real means | What placeholder hides |
|---|---|---|
| Names | Long, short, non-Latin, double-barrelled | Truncation, wrapping, sort order |
| Text bodies | Messy length, several paragraphs, pasted formatting | Overflow, line length, empty-feeling layouts |
| Images | Mixed ratios, low quality, missing | Cropping, layout shift, broken states |
| Lists | Zero, one, many (hundreds) | Empty state, singular copy, scrolling and paging |
| Numbers | Small, huge, zero, negative | Alignment, formatting, overflow |
| Dates | Today, last year, future, other time zones | Relative time wording, sort, locale |
| Accounts | New, mid-life, heavy | First run, steady state, performance |
| Errors | Real failure modes: offline, expired, denied | Raw codes, silent failure |

Rules:
- Use the volume a typical user has after a month, plus one heavy case.
- Include one hard record: very long title, odd characters, missing optional fields.
- Never use a single perfect record for a whole demo.
- Do not use lorem ipsum anywhere a user would read text. Written copy is part of the design.
- If real content is private, use realistic invented content of the same shape and size.

## 4. One recommendation, not a menu

The presenter decides. The reviewer judges whether the decision is right.

Why:
- A menu moves the hardest part of the work to the reviewer.
- A team that cannot pick has not understood the problem.
- A recommendation can be tested: it makes a claim that the build either supports or not.

How the presenter shows alternatives when they exist:
1. State the recommendation first.
2. State the single deciding reason in one sentence.
3. Show the main alternative only to show what the recommendation beat and why.
4. Keep the alternatives out of the main build.

How the reviewer reacts to a menu:

| Situation | Reviewer action |
|---|---|
| Three variants, no view | Ask: which would you ship tomorrow, and why? Do not proceed until answered |
| A recommendation exists but is weak | Review it. Say the reason does not hold, and name the alternative that does better, if one does |
| The presenter wants the reviewer to choose | Decline once. Ask for a recommendation. If none comes, pick the variant that reaches the first result fastest and say that is the rule used |
| Two options are truly close | The presenter picks on one named criterion. The criterion is stated in the review |

Test of a good recommendation: it names what it gives up. A recommendation with no cost stated has not been thought through.

## 5. The small decisive audience

A review works with few people and one decision maker.

- Audience: the reviewer, the presenter, and at most a few others who build the thing.
- One person decides the verdict. Others add observations before the verdict, not votes after it.
- No consensus rounds. A consensus verdict averages the feedback into mush.
- The decider can be the agent running this skill. Then the agent states the verdict and owns it.
- The audience watches the reviewer use the product. They do not narrate. The session order, the review ladder from self-review up to the final reviewer, and the rule that every visible detail counts as the final proposal are in review-session.md.
- A review is short. Thirty to sixty minutes covers a full pass on one flow. Beyond that, split it by flow.

When the user asks for a review with several stakeholders:
1. Collect their observations as inputs, not votes.
2. Run the review once.
3. State one verdict. Note where a stakeholder disagrees, and why the verdict stands.

## 6. Convergence across rounds

Good work comes from repeated demos, each smaller in scope than the last.

Pattern:
1. Round one finds structure problems: wrong purpose, wrong flow, too many parts.
2. Round two finds behaviour problems: steps, defaults, states, feel.
3. Round three finds polish problems: copy, motion, edges, consistency.
4. Later rounds check regressions and unseen parts.

Rules:
- Each round names at most five fixes. The next demo shows those fixes, not a new set of ideas.
- A round that returns with new features and old defects fails. Say so.
- The distance between demos should be days, not months. If it grows, the scope per round is too big.
- Cadence: a workable default is a short review every few days while the work is moving, and a full pass once per round (three to five working days). The reviewer looks at the live build between rounds for ten minutes and notes only blockers.
- Frequent contact keeps reviews cheap: each look sees a small change, and mistakes are caught before they are built on. If reviews are rare, each one grows into a large, tense event with long lists.
- Keep the builders' tools next to the reviewer's: the reviewer can open the current build in under a minute, without a meeting.
- If the reviewer's time is the limit, shorten the review to the changed areas and the log, not the gap between rounds.
- Track convergence. Each round the number of blockers and majors should fall. If it does not, the approach is wrong, or the scope is drifting.
- Do not reopen settled decisions unless new evidence arrives. Say what evidence.

Convergence table:

| Round trend | Meaning | Action |
|---|---|---|
| Blockers fall, majors fall | Converging | Continue |
| Blockers stay, new majors appear | Churn | Cut scope, return to the purpose sentence |
| Same fix missed twice | Ownership or understanding gap | Ask what blocks it. Re-brief the fix with a done condition |
| Quality rises then drops | Regressions | Add the regressions to the log checklist |
| Everything marked fixed but the first pass still stumbles | Fixes are on the wrong things | Re-run the cold pass and re-derive the fix list |

## 7. The seven qualities the work needs

A demo is good when the work shows these seven qualities. Use them to explain findings. They map to the rubric in feel-and-taste.md and scoring-and-verdict.md.

| Quality | What it looks like in a demo | Failure looks like |
|---|---|---|
| Inspiration | A clear idea of what the product could feel like, carried through | A pile of features with no point of view |
| Collaboration | Parts built by different people fit together without seams | The settings screen looks like a different product |
| Craft | Details are right: alignment, copy, timing, states | Rough edges visible within a minute |
| Diligence | Edges and failure cases were tried and fixed | Works only on the happy path |
| Decisiveness | Choices made, defaults picked, options cut | Toggles for every undecided question |
| Taste | The right amount: restrained, coherent, in proportion | Too much, too loud, too clever |
| Empathy | Built from the user's side, with their words and worries | Built from the system's side, with internal terms |

Use: for each major finding, name which quality is missing. This tells the team what kind of repair is needed (more craft is different from more decisiveness).

Diligence check (grunt work, no shortcuts):
1. List the tedious jobs the work needs: every error path, every empty state, every long-content case, every broken link or asset, every cross-reference after a rename.
2. For each, ask the presenter whether it was done or skipped. Spot-check three by hand.
3. A skipped tedious job is a finding even if nobody has hit it yet. Tag it by who would meet it.
4. Half measures count as skipped: an error message that exists but shows a raw code, a state handled on one screen but not the other four.
5. A team that proves diligence shows the log of what was checked and fixed, not a statement that it was.

Empathy check (the ordinary user's side):
1. Name one real person type with a situation: who, where, what they hold, what they were doing a minute ago. Write it in two lines.
2. Walk the primary task as that person, with their limits (one hand, little time, little patience, no knowledge of the system).
3. Collect the words the product uses. For each, write the word that person would say. Differences are findings.
4. Ask what the person wants to think about during the task. If it is not the product, the product asked for too much attention.
5. Check that the product adapts to them (sizes, defaults, wording), not them to it.

## 8. Dogfooding

The team uses the product for real work before the review.

- A team that does not use its own product has not met its worst problems.
- Daily use finds the slow step, the missing shortcut, the confusing label, the unreliable sync.
- The presenter reports honestly: how many days used, for which real tasks, and what annoyed them.
- If the product is not for the team's own use (a tool for a profession the team is not in), the presenter names the real users they watched instead.

Review questions:
- When did you last use this for a real task, not a demo task?
- What do you avoid doing in it? Why?
- What did you stop using after the first week?
- What do you do outside it that it should do?

Agents: if you built it, use it on a real task of your own before review. For a code library, write a small real program with it. For a UI, complete a real task, not the scripted path.

## 9. Demo environment checklist

- [ ] Build is current. Version or commit noted.
- [ ] Runs on the target device class, not only a developer machine.
- [ ] Network is realistic. The review can be rerun on a throttled connection.
- [ ] Clean-state reset takes under a minute.
- [ ] Real content loaded. One hard record included.
- [ ] Accounts: a fresh one, a mid-life one, a heavy one.
- [ ] Notifications, emails and other outbound messages go to a place the reviewer can see.
- [ ] Debug panels, dev banners and test data are hidden. A reviewer must not see tooling a user will never see.
- [ ] Known gaps are written down.
- [ ] Screen recording or notes are set up so the findings can be quoted back with a step number.

## 10. Presenter brief template

Fill this in and attach it to the demo. Keep it to one page.

```
Product / flow: [name]
Build: [version or commit, date]
Run it: [URL or install command, device, browser]
Reset to first run: [one command or one click]
Purpose: [for whom, doing what, in one sentence]
Recommendation: [the version I would ship]
Why it beats the alternative: [one sentence]
What it gives up: [one sentence]
Real content: [what is loaded, volume, hard record]
Days I have used it for real work: [number, tasks]
Known gaps: [not built / faked / broken]
Changes since last review: [each earlier fix: done / partly / not done]
What I want decided: [one question]
```

The "what I want decided" line must be a decision, not a request for ideas. Good: ship the beta to ten users. Weak: what do you think?

## 11. If the presenter did not prepare

Do not refuse silently. Record what was missing and continue as far as you can.

| Missing | Action |
|---|---|
| No recommendation | Ask once. If none, pick by shortest path to first result and say so |
| No purpose | Infer it from the product. Mark it inferred. Check it in the cold pass |
| Placeholder content | Replace content yourself if you can. If not, review structure only and list content states unchecked |
| No reset | Create a fresh account or clear data. If impossible, mark the first-run pass as not done |
| Build does not run | Stop. Say the build did not run, with the error. Verdict is not issued |
| Known gaps not stated | Find them. List each as a finding about the demo's honesty, not the design |

If you are the presenter (your own work): write the brief anyway. A brief you cannot fill in is a sign you are not ready.

## 12. Before and after

Menu to recommendation:
- Before: "I made three onboarding flows. Can you pick the best?"
- After: "I recommend flow B. It reaches the first note in two steps. Flow A needs an account first. Flow C adds a tour that nobody will read. B gives up the personalised welcome."

Placeholder to real:
- Before: A list screen shows five rows named Item 1 to Item 5.
- After: The list shows forty rows from a real export, one with a sixty-character title, one with no date, one with an emoji. The review finds truncation and sort bugs.

Slides to demo:
- Before: "Here are the flows in a deck."
- After: "Run the build. I will watch you sign up. Slides can wait."

Open ask to decision:
- Before: "What do you think?"
- After: "Decide: can we invite ten users on Monday, yes or no?"
