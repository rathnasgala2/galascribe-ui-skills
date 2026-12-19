# Rules

Contents
1. What the rules are
2. Expectations; when to change them
3. Goal first; the goal is an end state
4. What a rule set decides (nine things)
5. Listing then refining; the rules diagram
6. Nouns and verbs
7. Avoid a wizard for every step; states and progressive disclosure
8. Three states of a control
9. Input, output, range and what is expensive
10. Context data
11. Ongoing research; privacy
12. Who carries the complexity
13. Smart defaults and the likely action
14. Naming the default; OK over Cancel; the Return key
15. Lists: position, highlight, depth, number
16. Meaningful choices; removing edge cases; major options become modes
17. Operational and perceived simplicity; urgent exceptions
18. Forgiving input and normalising
19. Making errors impossible: the ladder
20. Anticipation; auto-fix before error; preventing misuse
21. Copy inside rules
22. Algorithms: sequence, decisions, repetitions, variables
23. Rule review checklist

## 1. What the rules are

Rules are everything that happens between the trigger and the feedback: what is accepted, what is calculated, what is changed, in what order, with what limits. They are the part of the design that users cannot see, so you must write them down.

## 2. Expectations; when to change them

People bring expectations from every other product they use. A rule that matches expectation costs nothing. A rule that breaks expectation costs a moment of confusion every time.

Rule: match expectations by default. Break one only if the gain is large for most people (clearly faster, or prevents a serious error), and only with feedback that explains the difference the first time.

Diagram test: draw the flow as boxes and arrows for the expected behaviour and for your behaviour. If yours has more boxes or more branches for the same goal, the change is probably not worth it.

## 3. Goal first; the goal is an end state

Write the goal before any rules, as the state of the world when the interaction is finished, not as the steps.

| Weak (a step) | Strong (an end state) |
|---|---|
| "User taps Save" | "The draft exists on the server and the person knows it" |
| "User picks a time" | "A reminder is set for a time the person trusts" |
| "User enters a code" | "The device is linked to the account" |

Why: with the end state in hand you can see shortcuts and see failures. If the end state is reached without the step, drop the step.

## 4. What a rule set decides (nine things)

For every small interaction, answer all nine in writing.

| # | Decision | Prompt |
|---|---|---|
| 1 | End state | What is true when it is done? |
| 2 | Inputs | What does it need and from where? |
| 3 | Outputs | What does it produce or change? |
| 4 | Limits | Min, max, length, size, time, rate |
| 5 | Defaults | What happens if the person does nothing more? |
| 6 | Order | Which step comes first, what may run in parallel? |
| 7 | States | Which states exist and how do they change? |
| 8 | Failure | What happens when each input or step fails? |
| 9 | Ending | What ends it: completion, cancel, timeout? |

## 5. Listing then refining; the rules diagram

Method: first list every rule you can think of, unordered, one line each. Then refine: merge duplicates, delete rules that serve rare cases, order the rest. Last, draw a small rules diagram: states as boxes, events as arrows, conditions on arrows. If the diagram has an arrow with no label, a box with no exit, or two arrows with overlapping conditions, the rules are unfinished.

Sample list for a copy button: copy the visible text; copy plain text only; show "Copied" for two seconds; if the clipboard is refused, select the text and say "Press Ctrl+C"; repeat press copies again; button label returns to "Copy" afterwards.

## 6. Nouns and verbs

- Every thing in the product gets one name and one look. Two things with the same name are one thing; two names for one thing are a bug.
- Things that look the same behave the same. If two chips look alike, they both toggle, or both filter, never one of each.
- Few nouns and many verbs is fine; many nouns and few verbs is not. Reuse "Archive" and "Delete" across notes, tasks and files rather than inventing "Stash" for tasks.
- Write a glossary of nouns and verbs in the spec. Review the screens against it.

## 7. Avoid a wizard for every step; states and progressive disclosure

A wizard (step 1 of 5) forces an order and hides the goal. Use one only when steps depend strictly on earlier answers or the whole is rare and risky. For everything else, show one screen with the form in states:

- the control begins in a quiet state,
- the person acts,
- further options appear in place (progressive disclosure) only as they are needed.

Example: an "Add address" control shows one search field. After a pick, it shows the filled fields for editing. The person never sees a six-step flow.

## 8. Three states of a control

Plan every control with three states.

| State | Purpose | Design question |
|---|---|---|
| Invitation | Before use: says what it will do | Is the first label enough to start? |
| Activated | During use: shows it is working | What changes when the person acts, within 100 ms? |
| Updated | After use: shows the new situation | What proves the result, and where is the next step? |

Many controls only design the middle state. A control with no invitation is not found; one with no updated state leaves doubt.

## 9. Input, output, range, expense, data

For each input, list: type, range, source, cost to obtain.

| Question | Why it matters |
|---|---|
| What is the input and output? | They fix what the control must accept and show |
| What is the range? | Min and max decide the control type and error messages |
| What is expensive? | Network calls, typing on a phone, a delay, a battery drain: avoid or batch them |
| What data is already available? | Anything known should not be asked |
| What data can be collected cheaply? | Sensors, last used, locale: use them to prefill |

Rule: never ask for something the product already knows or can sense reliably.

## 10. Context data

Context data can improve defaults: time of day, location, device, input method, last action, recent values, language, account type. List the context data you could use, then rank each by reliability and by how awkward it would feel if used.

Combining: two weak signals can together make a good default (it is Saturday morning and the person is at the gym: offer the workout list). Combine only when the combined default is correct often enough that a wrong guess costs little, and always show the guess so it can be changed.

## 11. Ongoing research; privacy

Defaults and thresholds drift. Plan to check them against real use: which default is overridden most often, where do people abandon, which error repeats. Revisit every release.

Privacy rule: never use or display data that would embarrass the person if someone else saw the screen. Examples: do not name a health condition in a notification preview, do not surface a late-night search in a suggestions list, do not show a purchase on a shared screen. When unsure, hide the detail and let the person open it.

## 12. Who carries the complexity

The total complexity of a task does not vanish; it is moved. The question is who carries it: the person or the product. Prefer the product when the computer does the job better: counting, sorting, remembering, converting, validating, matching, scheduling.

Table:
| Job | Computer does it better | Person does it better |
|---|---|---|
| Format a phone number | Yes | |
| Remember the last used option | Yes | |
| Sort by relevance | Yes | |
| Decide what matters to them | | Yes |
| Judge tone of a message | | Yes |
| Give a name to a thing | | Yes |

When you cannot remove an input, move it into a default or a guess the person can confirm.

## 13. Smart defaults and the likely action

Rule: the most likely choice is pre-selected and visually the strongest. A person who agrees with the default should need one action; a person who disagrees should need no more than they would have without the default.

Apply:
- Make the primary button the likely action.
- Pre-select the option chosen most often, or the last used.
- Do not preselect anything that costs money, shares data or cannot be undone.

## 14. Naming the default; OK over Cancel; the Return key

- Label the default with its result: "Save changes", not "OK".
- The primary action is on the side that matches your platform's convention and is the stronger button; the cancel is quieter.
- Pressing Return in a form should do the default action, unless that would cause harm; for a destructive default, require an explicit click or a typed confirmation.
- Escape closes without action.

## 15. Lists: position, highlight, depth, number

- Position: people recall the first and last items best. Put the likely ones there. Keep order stable between visits, so that muscle memory works.
- Highlight: mark the current, recommended or unread item with one clear device, not three.
- Simple to detailed: show a short list with the common choices first, and "More options" for the rest.
- Few distinct: keep to about five to seven visible items in a group. Merge items that mean almost the same thing (a workable default, not a law).

## 16. Meaningful choices; removing edge cases; major options become modes

Meaningful choices test: for each choice, ask "would two people reasonably pick differently, and would the result differ in a way they care about?" If no, remove the choice and pick for them.

Edge-case removal: if an option exists for under one percent of use, move it to settings or remove it. Handle the case with a rule instead (for example, automatic time zone rather than an option).

A major option that changes how many other things behave is a mode. Treat it as one (see loops-and-modes.md).

## 17. Operational and perceived simplicity; urgent exception

Operational simplicity: fewer steps, fewer inputs. Perceived simplicity: it looks like fewer. Use both, and do not fake the second: hiding steps that still cost the person effort produces surprise. Hiding a rare option behind "More" is honest; hiding a required step is not.

Urgent exception: when the person is in a hurry or at risk (stop, emergency, undo), skip the smoothing rules. Make the quickest path direct, large and unconfirmed.

## 18. Forgiving input and normalising

Rule: accept what a reasonable person would type, and fix it silently.

| Field | Accept | Normalise to |
|---|---|---|
| Phone | spaces, dashes, brackets, a leading plus | digits with country code |
| Email | leading and trailing spaces, capitals in the domain | trimmed, lower-case domain |
| Date | "5/12", "5 Dec", "tomorrow" | one stored form, shown back in words |
| Search | typos, accents, case | normalised query |
| Code (one-time) | spaces, a pasted full code | digits only |
| Names | any characters | stored as typed |

List order: when a list will be scanned, order it by the person's likely choice or by a rule they can predict (alphabetical, recent). Shortcuts (key combinations, gestures) are redundant: every shortcut has a visible path as well, and the shortcut is shown in the menu or tooltip so it can be learned.

## 19. Making errors impossible: the ladder

Climb as high as you can on this ladder:

1. Make the mistake impossible by design (a date picker cannot yield 31 February).
2. Make it unlikely by defaults and constraints (the last used choice is preselected).
3. Fix it automatically and say so (trimmed space, corrected case).
4. Warn before it happens, in place (character count turns amber at 90 percent).
5. Allow it and make it reversible (undo for twenty seconds).
6. Report it clearly after it happens, with a fix (a message beside the field).

Rule: a message is a failure of rungs 1 to 5.

## 20. Anticipation; no error when right; auto-fix first; prevent misuse

- Anticipate: think of what the person does next and prepare it (focus the next field, preload the next page).
- Never show an error when the person is right. A field that flags "invalid" while the person is still typing a correct value is wrong.
- Auto-fix first: if the product can repair the input without ambiguity, do so, and show what it did.
- Prevent misuse: rate-limit repeated requests, disable the send control while sending, ignore a second tap within the busy period.

## 21. Copy inside rules

Copy is part of the rules because it carries them. Keep it minimal.

- Minimal: remove any word whose deletion keeps the meaning.
- Label over instruction: a clear label ("Card number") replaces "Please enter your card number below".
- Truncation: truncate in the middle for file names and identifiers (`report-q3...final.pdf`), at the end for prose. Show the full text on focus or long press.
- Placement: put text where the eyes already are, beside the field, not in a footer.
- Placeholders: use them for a format example only (a sample email format), never as the only label, and never for instructions that must stay visible.
- Relative time: "3 minutes ago" for recent, a date after a day or two, and the exact time on hover or focus.
- Negatives: write positive wording. "Notifications on" beats "Do not disable notifications".

## 22. Algorithms: sequence, decisions, repetitions, variables

Treat the rules as a small program and write four things.

| Part | Content | Example for "snooze" |
|---|---|---|
| Sequence | Ordered steps | Hide the alert, set a timer, restore later |
| Decisions | Conditions with outcomes | If an alert is already snoozed, extend the time |
| Repetitions | Loops with exit | Allow up to three snoozes |
| Variables | Values that change | Snooze length |

Make variables adjustable where people differ, but start with a good default. State variables in human units: "10 minutes", "a few", "this evening", not milliseconds or raw numbers, whenever they are shown or set.

## 23. Rule review checklist

- The goal is written as an end state.
- All nine decisions are answered.
- The three states exist.
- Defaults are chosen and labelled.
- The input is forgiving and the error ladder is used.
- Nouns and verbs match the product glossary.
- Failure and cancel paths are written.
- Privacy and cost were considered.
- Every message is the last resort.
