# Simplification, focus and saying no

Contents
1. What simplicity means here
2. Find the core job
3. The order: remove, merge, default, hide
4. Essential versus leftover complexity
5. Fewer options
6. Features that need explanation
7. The focus ladder: feature, screen, product line
8. Naming what was removed
9. Counting steps and decisions
10. The simplification worksheet
11. Decision tables
12. Worked worksheet
13. Trade-offs and limits
14. Before and after

## 1. What simplicity means here

Simple does not mean sparse or plain. It means the complexity the user meets is only the complexity the job needs, and the rest was dealt with by the product.

- The work of simplifying is hard and is done by the team, once, so each user does not do it many times.
- A simple surface sits on top of real depth. The depth stays, the user meets less of it.
- Fewer elements is a result, not the goal. The goal is that the user's next move is obvious and short.
- Simplicity that removes a needed capability is a defect. See section 4.

Test: a stranger can do the core job without reading anything, and a power user can still do advanced work without hitting a wall.

## 2. Find the core job

Before cutting, state what the product is for. Cuts without a core job are guesses.

Method:
1. Write the job as: when [situation], the user wants to [action] so that [outcome]. One sentence.
2. Ask what the user would do if the product did not exist. The workaround reveals the job.
3. Test the sentence. If you could add a second job without changing the sentence, it is too vague. If the sentence names a feature, it is too narrow.
4. List the three tasks users do most. They should all serve the job. A frequent task that does not is either a second product or a missing sentence.
5. Check with the cold pass. If strangers guess a different job, the product says something other than what you meant.

Then classify everything in the product against the job:

| Class | Meaning | Default action |
|---|---|---|
| Core | The job cannot be done without it | Keep, make excellent |
| Supporting | Makes the core faster, safer or clearer | Keep if it earns its place, keep small |
| Edge | Needed by some users sometimes | Default or hide |
| Leftover | No current need. History, habit, fear, demo of effort | Remove |

## 3. The order: remove, merge, default, hide

Apply in this order, stop as soon as the problem is solved. Each later step is weaker than the one before.

### Step 1: Remove
Delete the element, the option, the screen, the feature.
- Strongest, cheapest, and the hardest to agree on.
- Ask: if this vanished tomorrow, who would notice and what would they do?
- If no one can name a person and a task, remove it.
- Removing also removes the tests, the docs, the support load and the bugs.

### Step 2: Merge
Combine two things that do the same job, or two screens that always follow each other.
- Two buttons that lead to the same place become one.
- Two settings that always move together become one.
- A confirmation screen that only repeats the previous screen merges into it.
- Merge steps of one flow into one screen when the user's attention does not change.

### Step 3: Default
Choose the value for the user and do not ask.
- Pick the value most users would pick, or detect it (locale, time zone, device, past behaviour).
- Keep a way to change it, placed where someone who wants it will look.
- Defaults must be correct for the first run. A wrong default is worse than a question.
- Ask only when users truly differ and no signal tells you which.

### Step 4: Hide
Move it out of the main path: behind a menu, an advanced area, a later moment.
- Use only for edge needs. Hiding core or supporting items breaks the product.
- Hidden items must be findable by those who need them. Hiding is not deleting.
- Progressive disclosure: show it when the user's action makes it relevant, not before.
- Hiding adds a step for those who use it. Count that cost.

Warning signs that someone skipped the order:
- A settings page that grows while screens look cleaner. Complexity moved, it did not shrink.
- A "More" menu with fifteen items. Hide was used instead of remove.
- Two near-identical buttons "for different users". Merge was skipped.
- A wizard asking questions whose answers the product could have inferred. Default was skipped.

## 4. Essential versus leftover complexity

Not all complexity is waste. Tell them apart.

Essential: the job itself is complex. Taxes have rules, a camera has exposure. The product must handle it, and should handle it for the user.

Leftover: complexity from the way it was built or from decisions never revisited.

Tests (apply each to an element or step):

| Test | Question | If yes |
|---|---|---|
| Job test | Does the core job fail without it? | Essential |
| Stranger test | Would a new user ask for it? | Probably essential |
| Origin test | Does it exist because of an old limit, a past bug, a demo, or a stakeholder wish? | Leftover |
| Rename test | Does the label use internal words the user never says? | Leftover (the word) even if the thing stays |
| Order test | Does the user have to know the system's order of operations? | Leftover |
| Duplicate test | Is there another way to do the same thing? | One is leftover |
| Fear test | Is it here because someone worried a user might ask? | Leftover until a user asks |
| Usage test | Do real users use it? (use data if you have it) | Unused for a long time: leftover |
| Failure test | Does removing it cause a harm the user would blame you for? | Essential, or needs another route |

When it is essential, the work is to move the complexity to the product: infer, default, sequence, validate, recover. Do not move it to the user as a form field.

Examples of leftover complexity: choose a file format before saving when one format would do; choose a server region on sign-up; confirm an action that can be undone; enter a code the system could have looked up; a settings page that mirrors the database columns.

## 5. Fewer options

Each option is a decision given to the user.

Rules:
- Options cost attention at the moment of choice, and cost again in testing, docs and support.
- Many options often mean the team could not decide. Decide.
- When choices are needed, offer a small number. A workable default: three or fewer visible choices at one decision point, five at most, and one marked as recommended.
- Put the recommended choice first and pre-selected.
- A choice with no clear difference in the labels is not a choice. Merge or rename.
- Preferences that nobody changes after first set-up are defaults in disguise. Remove the control.
- Ask "who would pick the other one, and when?" If nobody can answer, remove it.

Settings audit:
1. List every setting.
2. For each, write the default and the share of users who change it, or a guess flagged as a guess.
3. If nearly nobody changes it: remove or default.
4. If it protects a real difference (accessibility, privacy, units, language): keep, place where users look.
5. If two settings interact, merge into one with a clear name.
6. Group what remains by task, not by system part.

## 6. Features that need explanation

Treat explanation as a defect signal.

Triggers (note each in the review):
- The presenter says "what this does is".
- A tooltip, help icon or tour is needed to use a core control.
- A label has a second sentence of clarification.
- Users must know the system's internal order to succeed.
- Release notes are needed to explain the change.

Action order:
1. Rename the control with the user's own word.
2. Change the structure so the action and result are adjacent.
3. Change the default so no choice is needed.
4. Remove the feature.
5. Only then add a short inline hint. Never a manual.

Edge case: a deliberately new idea may need a one-time introduction. Keep it to one screen and one sentence, shown at the moment of first use, and measure whether strangers get it without it. If they do, delete it.

## 7. The focus ladder

Say no at three levels. Each has its own tests.

### Level 1: Feature
Question: does this feature serve the core job directly?

| Situation | Action |
|---|---|
| Serves the core and many users want it | Build it well |
| Serves a different job | Do not build. Note it as a possible other product |
| A user asked loudly, few others did | Understand the job behind the request. Solve the job, maybe not the request |
| Competitor has it | Not a reason. Ask what job it serves for your user |
| Good idea, wrong time | Say no now. Write it down. Revisit only if the core is excellent |
| Adding it needs a new settings area | Treat as a red flag. Cost is higher than it looks |

Rule: every yes to a feature is a no to something else, because attention and polish are limited. Name what each yes displaces.

### Level 2: Screen
Question: is the purpose one sentence?

- One purpose per screen. One primary action per screen.
- A screen that is a dashboard of everything is a dumping ground. Cut to the three things the user comes for.
- A screen reached rarely and not tied to a job should be merged or removed.
- A screen with its own navigation inside navigation is a product inside a product.

### Level 3: Product line
Question: does the whole set make sense in a grid?

Method (the grid): list the audiences on one axis (everyday user, professional) and the form on the other (the main product, the lite or portable one). Aim for a small number of products, each excellent, one for each cell that matters. If a row or column needs more than two, one of them is not focused.

Test: can you say in one line what each product or plan is for, and when to pick it?

Applied to software plans and tiers: three plans at most, each with a plain job. Plans that differ by a hidden pile of feature flags fail. Features that live in every plan are not differentiators.

Applied to a feature set: a product with four modes, six export formats, three themes and two onboarding paths is probably four products.

Applied to an app suite: if two apps overlap in job, merge or retire one.

Product line questions:
1. What is the single thing this product line is known for?
2. What did we drop in the last year?
3. What would we drop if forced to cut by a third?
4. What is the weakest product, and what would make it great or gone?

## 8. Naming what was removed

A strong way to present focus is to say what the product does not do, and why that makes the main thing better.

- Describe the product partly by what it left out. A reader should see what was removed, and see that this is why the rest is clear.
- Use this in the review: ask the presenter for the list of things the product chose not to do. A short, firm list is a sign of focus. An empty list is a sign of drift.
- In your verdict, include a short sentence of what was removed or should be.

Template: "This version does not [thing]. That frees [benefit]. Users who need [thing] are told [route]."

## 9. Counting steps and decisions

Count the path for each of the three top tasks.

Definitions:
- Step: a screen change, a tap, a field entered, a page load, or a wait.
- Decision: a point where the user must pick between options or recall something.
- Wait: any pause over one second.

Targets (workable defaults):
- First result after arrival: three steps or fewer.
- Everyday repeated task: two steps or fewer after the first time.
- Decisions before the first result: zero or one.
- Fields in a first form: only what the next step needs. Ask for the rest later.

Method:
1. Write the path as a numbered list from cold start to result.
2. Mark each item step, decision or wait.
3. For each, ask: can the product do it? can it be moved after the result? can it be merged with a neighbour?
4. Compute the minimum path. Compare with the actual.
5. Report: actual steps, minimum steps, the difference, and the three items that cost most.

## 10. The simplification worksheet

Copy this for each screen or flow. Fill every row. Rows with no content are findings.

```
Screen / flow: [name]
Core job (one sentence): [when ..., user wants to ..., so that ...]
Screen purpose (one sentence): [ ... ]
Primary action: [the one]
Steps to result: actual [n], minimum [n]
Decisions before result: [n]

Inventory
| # | Element or option | What the user does or understands because of it | Class: core / supporting / edge / leftover | Test failed (job, origin, duplicate, fear, rename, usage) | Action: keep / remove / merge / default / hide | Gain |
|---|-------------------|--------------------------------------------------|---------------------------------------------|-----------------------------------------------------------|-----------------------------------------------|------|
| 1 | ...               | ...                                              | ...                                         | ...                                                       | ...                                           | ...  |

Explanation triggers noticed: [list]
Options that could be defaults: [list with proposed default]
Things to say no to at feature level: [list]
What this version deliberately does not do: [list]
Result: elements before [n], after [n]; steps before [n], after [n]; settings before [n], after [n]
```

Rules for filling it:
- Every row needs an action. "Keep" needs a reason beyond "it was there".
- Do not hide before you have tried to remove, merge and default.
- Count before and after. A simplification that does not change a count has not happened.
- Do not add rows for new features. If you want to add, state what it replaces.

## 11. Decision tables

Element: keep or cut?

| Question | Yes | No |
|---|---|---|
| Does the core job fail without it? | Keep | Next |
| Do users ask for it unprompted? | Keep, but check the underlying need | Next |
| Does it help the user avoid a costly error? | Keep, make quiet | Next |
| Can the product do it for the user? | Default and remove the control | Next |
| Is it needed by a few users sometimes? | Hide, findable | Remove |

Choice: ask or default?

| Condition | Action |
|---|---|
| One value suits over about 80 percent of users (a workable default threshold) | Default, allow change later |
| The value can be detected | Detect, show what was chosen, allow change |
| Users truly split, wrong choice is cheap | Default to the safer one, allow change |
| Users truly split, wrong choice is costly or hard to undo | Ask, with a recommendation |
| The choice has no visible effect for the user | Do not ask |

Hide: where?

| Need | Place |
|---|---|
| Used often by some, never by others | Contextual, appears when relevant |
| Used rarely, must be findable | Settings, named by task |
| Used once at the start | First-run only, then gone |
| Used by experts | Shortcut or command, not on the main screen |

## 12. Worked worksheet

Invented flow: the checkout screen of a small online shop selling prints.

```
Core job: when I have chosen a print, I want to pay and know it is coming.
Screen purpose: take payment for the basket.
Primary action: Pay.
Steps to result: actual 7, minimum 3. Decisions before result: 5.
```

| # | Element | Class | Test failed | Action | Gain |
|---|---|---|---|---|---|
| 1 | Create account before paying | leftover | origin: marketing wanted emails | remove (offer after paying) | Removes the biggest drop point |
| 2 | Shipping country dropdown (all countries) | supporting | usage: 90 percent one country | default from locale | One fewer decision |
| 3 | Billing address same as shipping checkbox | supporting | duplicate | merge: ask billing only if different, collapsed | Two fields fewer |
| 4 | Gift wrap selector | edge | fear | hide behind a link | Cleaner main path |
| 5 | Promo code box, large | edge | job: most have none | hide behind "Have a code?" | Stops users leaving to search for codes |
| 6 | Newsletter checkbox pre-ticked | leftover | origin | remove | Honest and shorter |
| 7 | Order summary | core | none | keep, keep visible | Confidence |
| 8 | Three payment buttons of equal weight | supporting | duplicate | merge: one card form, wallet option above | One primary action |

Explanation triggers: a tooltip on "Handling fee". Fix: remove the fee line, fold into price.
Deliberately does not do: gift messages, multi-address orders, accounts before payment.
Result: elements 19 to 8, steps 7 to 3, decisions 5 to 1.

## 13. Trade-offs and limits

- Removing and hiding trade off against power users. Provide a route (shortcut, advanced area, export) and say so.
- Defaults can be wrong for minorities. Make the default visible and reversible.
- Fewer options can feel like less control. Counter with clear results and easy undo.
- Focus can alienate a segment. State who is not served. Do not pretend otherwise.
- Merging steps can overload a screen. If a merged screen needs a second purpose sentence, undo the merge.
- Cuts must not break accessibility, legal or safety needs. Those are core.
- Simplicity must survive the third round. Features creep back. Check the log for reappearances.
- For hierarchy, spacing and colour once the content is right, use visual-polish. For scannable page structure and navigation, use usability-review.

## 14. Before and after

Screen purpose:
- Before: "The home screen shows activity, shortcuts, tips, recent items, a feed and promotions."
- After: "The home screen is for resuming work. It shows the last three items and one New button. Everything else moved or went."

Option:
- Before: "Choose a quality: Draft, Standard, High, Ultra, Custom."
- After: "Export. The product picks the right quality for the destination. A link under the button opens advanced settings."

Explanation:
- Before: "Hover over the question mark to see what Sync mode does."
- After: "Removed Sync mode. The app syncs when online. The status line says 'Saved'."

Focus:
- Before: "We added a calendar, a chat and a wiki to compete with the suite."
- After: "We do notes. Calendar and chat are out. Notes link to any calendar by a standard link."
