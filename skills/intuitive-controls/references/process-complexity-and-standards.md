# Process, complexity, featuritis, standards

Contents
1. Solve the right problem
2. The build loop: observe, ideate, prototype, test
3. The double diamond, as much as an implementer needs
4. Iteration and what to carry
5. Complexity versus confusion
6. Taming complexity
7. Featuritis and its defence
8. Standards, conventions, legacy
9. When to break convention
10. Design under real-world constraints
11. Decision tables
12. Worked examples

## 1. Solve the right problem

A request names a solution. The job is the need underneath. Fixing a stated problem well can leave the real problem untouched.

Technique: ask why until you reach the need, then restate the problem without naming a solution.
- Stated: "Add a bigger Export button."
- Why? "People cannot find export." Why do they want it? "To share numbers with their manager." Why? "The manager wants a weekly update."
- Real problem: "Managers need a weekly update without anyone assembling it."
- Possible solutions: scheduled email report, shareable live link, export. The button is one of several.

Rules:
- Write the problem as: who, doing what, in what situation, is blocked by what, with what consequence.
- Write one sentence that has no solution in it. If you cannot, you are still solving the stated problem.
- List at least three different solutions before choosing one.
- Check what the person does today, including workarounds. A workaround is a free spec.
- Prefer a design that makes the problem disappear over one that adds a control.
- If the cause is the wrong process, say so. Not every problem is a screen.
- Re-check the problem after the first prototype. It often moves.

## 2. The build loop: observe, ideate, prototype, test

Repeat in small turns. Each turn takes hours or days, not weeks.

Observe:
- Watch real people doing the real task in their setting. What they do differs from what they say.
- Note: goals, steps, tools, workarounds, interruptions, errors, emotions, words they use.
- Five to eight observations of one kind of user often reveal the main patterns (a workable default). Stop when you stop hearing new things.
- Look at support tickets, session replays and search queries for the same task.
- Write the vocabulary people use and use it in the UI.

Ideate:
- Generate many options before choosing. Quantity first, then judge.
- Do not accept the first idea. Do not accept the first constraint either.
- Defer judgement to a second pass.
- Sketch the task flow and the key screens.

Prototype:
- Make the cheapest thing that answers the question: paper, a clickable mock, a coded stub of one flow.
- A prototype answers one question. Say which.
- Fake the back end. Hand-code one path.
- Do not polish a prototype. It invites protection of weak ideas.

Test:
- Give a small number of people a real task. Say little. Watch. Note hesitations, wrong clicks, words.
- Test five people at a time, fix, test again (a workable default). Many small rounds beat one large one.
- Measure: task completed, time, errors, and where they paused.
- Test with people who do the real work, not colleagues.
- Think-aloud shows reasoning. Ask "what did you expect would happen?" when something surprises them.
- Test the error paths: failures, interruptions, wrong input, return after a break.
- Details of tests are in usability-review. Hypotheses and experiments belong to validate-before-building.

## 3. The double diamond, as much as an implementer needs

Two diamonds, each opening then narrowing:
1. Discover (open) then Define (narrow): learn about the problem space, then fix on the problem to solve.
2. Develop (open) then Deliver (narrow): explore solutions, then build and test one.

What to do with it as an agent building UI:
- Do not jump to the second diamond without the first. If the brief names a solution, spend a short pass on the problem (section 1).
- Within each diamond, expand before you narrow. Write three alternatives, then choose.
- At the end of the first diamond have a one-sentence problem and a list of must-have outcomes.
- At the end of the second have a tested solution, not a first guess.
- Time-box each phase. Stop opening when the options repeat.

## 4. Iteration and what to carry

- Plan to be wrong on the first pass. Make a design easy to change.
- Prefer small releases with a measure over a large release.
- Keep a log of decisions: what problem, what chosen, what rejected and why.
- Keep a list of observed errors and their fixes.
- Do not let a deadline turn a known defect into a feature. Record it and schedule the fix.
- After release, observe actual use. Real data corrects the lab.
- Design systems and component libraries embed fixes once for every screen. Fix patterns, not instances.

Trade-offs of human-centred work:
- Deep observation is slow. Use it for large, risky or unclear problems. Use quick checks for small ones.
- Over-focus on one user type can hurt the others. Cover the range: novices, experts, people with impairments, people on small screens, slow networks, and in a hurry.
- Designing for the average fits nobody. Design for the extremes and the average benefits.
- Accessibility is a design input, not a layer: captions, contrast, keyboard use, screen reader names, reduced motion, large text. What helps a person with a limit often helps everyone in a poor situation (glare, noise, one hand).

## 5. Complexity versus confusion

Complexity is how much the thing can do or hold. Confusion is how hard it is to understand. They are different.
- A cockpit is complex and not confusing to a pilot: every control has a place, a purpose and a feedback.
- A one-button app can confuse if the button does five things depending on hidden state.
- The world is complex. A product that serves a complex task will be complex. Removing capability to reduce complexity makes the product fail the task.

So the aim is to manage complexity so that it is understandable, not to eliminate it.

Signs of confusion rather than complexity:
- People cannot tell what comes next.
- Terms change meaning.
- Similar things look different, different things look alike.
- The same control behaves in different ways.
- Information is missing at the point of decision.
- No visible structure.
- Many ways to do one thing, without a clear main way.

## 6. Taming complexity

Techniques, in order of use:
1. Conceptual model: a single clear picture (see references/conceptual-models-and-action-cycle.md). A good model makes a large feature set learnable.
2. Structure and grouping: group by task, in the order of use, with headings that name the activity.
3. Progressive disclosure: show the common, reveal the rare on request ("Advanced" with a visible label). The revealed item must be findable (do not hide the only way to do a core task).
4. Consistency: same pattern, same place, same words across the product.
5. Modularity: break a large task into parts with clear boundaries; each part is simple.
6. Defaults and templates: the choices already made for the common case.
7. Chunking and ordering: steps in sequence, with progress shown.
8. Constraints: hide impossible options (see references/knowledge-and-constraints.md).
9. Search and command palette: the way in for large feature sets.
10. Contextual action: show the actions that apply to the current selection, not all of them.
11. Visual hierarchy: primary versus secondary (see visual-polish).
12. Visible state and feedback.
13. Learning in place: short hints at the point of use, retire after use.

Complexity budget: each screen supports one main job, with at most one primary action, a small set of secondary actions (workable default: up to five visible), and the rest behind a labelled control.

## 7. Featuritis and its defence

Featuritis is the steady addition of features until the product is hard to use. It comes from sound local reasons: each request is reasonable, each stakeholder wants their item, competitors list features, a feature list sells, and removing anything feels risky. The sum is a product nobody can learn.

Why it happens: no one owns the whole; features are added by separate teams; success is counted in features shipped; the cost of each feature is paid by users, not by the team.

Cost of a feature (count these before approving):
- Screen space and navigation weight.
- A new concept to learn and a new word.
- New states, errors, edge cases, and permutations with other features.
- Support and docs load.
- Test and maintenance cost forever.
- Competes for attention with the main job.
- Raises the bar for the next change.

Defence:
1. Keep a one-sentence statement of the product's main job. A feature must serve it, or it needs an explicit reason.
2. Require for any new feature: who needs it, what task, how often, what they do today, and the success measure. No user and no task means no feature.
3. Ask whether an existing feature can be improved instead.
4. Ask whether a default or automation can replace a setting.
5. Place new capability inside the existing structure and model. If it does not fit, the model needs work first.
6. Scope small. Release the smallest version and measure use.
7. Set a removal rule: if a feature is used by fewer than a stated share of people after a stated time (set the numbers with the team), it is a candidate for removal or demotion. Do not rely on a specific number from outside.
8. Demote before removing: move rarely used items down a level, then remove.
9. Count total options on a screen and in the product. Track as a metric.
10. Run a regular pruning pass.
11. One owner for the whole experience, with authority to say no.
12. Separate products or modes for distinct audiences instead of one product with all options for all (a "lite" and a "pro" surface), only if the audiences truly differ.
13. Write what is out of scope, in the brief, with reasons.
14. Beware "just one more setting". See references/patterns.md settings review.

Saying no:
- Convert the request to the underlying need and solve that.
- Offer an alternative (an integration, an export, a template).
- Add to a watch list with the evidence needed to reconsider.

Metrics that expose bloat: time to first value, share of features used per user, support tickets per feature, navigation depth to common tasks, task success on core tasks over releases.

## 8. Standards, conventions, legacy

Standards make learning transfer across products. A standard may be formal (a published specification, platform guidelines, accessibility guidelines) or de facto (a pattern used everywhere).

Rules:
- Follow platform guidelines for the platform you ship on. For Apple platforms see apple-platform-ui.
- Follow web conventions: links underlined or coloured, logo goes home, form submit on Enter, labels attached to inputs, back button works, the URL reflects state, `Esc` closes overlays.
- Follow accessibility standards (WCAG-level contrast, keyboard operability, names and roles, focus order).
- Use standard terms and icons for standard jobs. Keep your own terms for your own concepts, and define them.
- Use standard formats and units for the locale: dates, numbers, currency, names, addresses.
- Use standard components (native `select`, `input type=date`, `dialog`) where they serve, since people and assistive tools already know them.

Legacy problems:
- Old standards can be poor, but their cost to change is high because everyone already has the habit and every product and device is built on it. Examples: odd keyboard layouts, date order differences across regions, inconsistent iconography.
- Switching a standard needs a shared change. A single product that changes alone pays the cost and gets little of the gain.
- Inside a product, legacy shows up as old screens that behave differently from new ones. Plan migration: align the old to the new in steps, keep old routes working, and announce changes.
- Change management: introduce a change with an overlap period, a visible "what changed" note, and a way back for a time. Do not move frequent controls without need.
- If a standard is genuinely harmful (a pattern that causes errors), you may depart, but do it knowingly (section 9).

Consistency scopes (from strongest to weakest): platform, product family, product, screen. Resolve conflicts by following the larger scope, unless a smaller scope has a measured reason.

## 9. When to break convention

Break a convention only if all hold:
1. Observed evidence shows the conventional form fails for your people (errors, abandonment, time).
2. The new form gives a measured gain big enough to repay the relearning cost.
3. You can teach the change at the point of use or make it self-evident.
4. You tested it with people who hold the convention.
5. The change does not harm accessibility or other platform behaviour.

Otherwise follow convention. Novelty for novelty's sake costs every user and returns little.

Exceptions to consider: a new interaction type that has no convention yet (then set a clear, consistent one and make it visible), and a domain where the convention comes from a different tradition than your users (ask who they are).

## 10. Design under real-world constraints

Real projects face deadlines, budgets, legacy code, and stakeholders. Practical stance:
- Fix the highest harm first (error pass), then the highest frequency.
- Put the cheapest fixes first: labels, copy, spacing, defaults, feedback text. They often resolve half of the confusion.
- Where you cannot fix the design now, add the signifier or feedback that bridges the gap.
- Where a decision is deferred, write down the cost of waiting.
- Avoid adding a help page when a label would do.
- Give the team a short list of principles that settle disputes (for example, "Show state in the control", "Undo over confirm").
- When the schedule forces a cut, cut features, not feedback, error handling or undo. These are not extras.

## 11. Decision tables

Should this be a feature, a setting, a default, or nothing?
| Condition | Choose |
|---|---|
| One value suits nearly everyone | Default, no setting |
| System can detect the right value | Automatic, with override |
| Groups truly differ, and each knows its need | Setting, with a good default |
| Needed by a few people rarely | Advanced section or integration |
| No clear user and task | Nothing |
| Duplicates an existing feature | Improve the existing one |

Where to put an option:
| Use | Impact if missed | Place |
|---|---|---|
| Daily, core job | High | Always visible, primary |
| Weekly | Medium | Visible secondary or in a labelled menu |
| Rare | Low | Under Advanced or in search |
| Rare but vital in a crisis | High | Easy to find, plainly labelled, rehearsed (for example "Export all my data") |

Convention versus novelty:
| Question | Yes | No |
|---|---|---|
| Does a strong convention exist? | Follow it | Define one, make it visible |
| Did tests show the convention fails? | Consider departing | Follow |
| Is the gain measured and large? | Depart with teaching | Follow |

## 12. Worked examples

Right problem.
Request: "Make the invoice table sortable by every column."
Observation: users sort by date and status only, to find overdue invoices.
Problem: "Finance staff need to find overdue invoices quickly."
Solution: an "Overdue" filter chip with a count at the top, default sort by due date. Sorting stays on date and status only.

Featuritis defence note (a filled template for a new feature request):
```
Feature: custom keyboard shortcuts
Who: power users (est. under 5 percent of weekly users, from usage logs)
Task: repeat the same 3 actions all day
Today: they use the command palette (2 keystrokes more)
Core job served? Indirectly
Cost: new screen, conflicts with browser keys, docs, tests
Alternative: add three fixed shortcuts and show them in menus
Decision: ship the three fixed shortcuts, revisit customisation if 100 requests
```

Progressive disclosure.
```html
<fieldset>
  <legend>Report options</legend>
  <label>Date range <select><option>Last 30 days</option></select></label>
  <details>
    <summary>Advanced: grouping, currency, rounding</summary>
    <!-- rare options, labelled, one click away -->
  </details>
</fieldset>
```

Change management note.
"The Export button moved to the top right of the table. It still works from the row menu until 15 Jan. Shown once, with a 'Show me' link that highlights it."
