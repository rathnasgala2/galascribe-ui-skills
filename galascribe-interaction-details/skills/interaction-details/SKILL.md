---
name: interaction-details
description: "Designs and reviews single small interactions (one task, one moment) using a four-part structure: trigger, rules, feedback, loops and modes. Use when building or critiquing a toggle, save control, like button, password field, search-as-you-type, upload progress, pull to refresh, volume or mute, copy button, form field validation, status indicator, or device pairing step. Use when someone says a control feels abrupt, silent, fussy or broken, asks how a button should respond, wants a signature moment, needs to decide between a manual and a system trigger, asks whether something should be a mode, or wants a spec, prototype plan or test plan for one small interaction before coding it. Includes a fill-in spec template and eight worked specs with code."
---

# Interaction details

Use this skill when you design, build or review one small interaction: one task, one moment. Examples are a toggle, a save control, a like button, a password field, search as you type, upload progress, pull to refresh, mute, a copy button, field validation, a status light, a pairing step. A feature is what people choose a product for. A detail is how that feature behaves in the moment, and it decides whether the product feels good. Every detail has four parts: trigger, rules, feedback, loops and modes. Spec all four before you write code. A blank part is a decision made by accident.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the long tables, the full templates and the worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- `references/scope-and-priorities.md`: read when you must decide whether a detail is worth the effort, separate a feature from a detail, say no to a request, pick a signature moment, or explain why the small things matter.
- `references/triggers.md`: read when choosing how an interaction starts, where the control goes, which control fits a value, how visible it should be, or when the system should start something by itself.
- `references/rules.md`: read when defining what happens after the start: the goal, limits, defaults, forgiving input, error prevention, state lists, wording inside the rules, or an algorithm.
- `references/feedback.md`: read when deciding what the person sees, hears or feels, how much, in which channel, with what motion, sound, haptic or wording, and what tone.
- `references/loops-and-modes.md`: read when the interaction repeats, times out, runs a long time, introduces a mode, or must behave well on the tenth and ten-thousandth use.
- `references/spec-and-testing.md`: read when writing the full spec, planning a prototype, planning a test, choosing measures, or reading the results.
- `references/worked-specs.md` and `references/worked-specs-more.md`: read when you need complete, runnable examples (mute, copy, like, password, search, upload, pull to refresh, pairing) to copy the pattern from.

## The method in six moves

1. Name the task and the end state (what is true when it is done).
2. Rate the detail by frequency and harm. Choose how deep to go (table below).
3. Spec the four parts in order: trigger, rules, feedback, loops and modes.
4. Build the smallest real version on the target platform and use it fifty times.
5. Run the review checklist at the end of this file.
6. Test with five people or an internal checklist, fix, test again.

How deep to go:

| Frequency times harm | Treatment |
|---|---|
| High and high | Full spec, platform prototype, test with five or more people |
| Medium | Spec the four parts, test by checklist |
| Low | Short spec (trigger, rule, feedback line) |
| Trivial | Use the platform default |

## Fill-in spec template

Copy this, fill every line, write "none" where it does not apply. The full version is in `references/spec-and-testing.md`.

```
INTERACTION:      name in the user's words
TASK:             When I am ___, I want to ___, so that ___.
END STATE:        what is true when done
FREQUENCY:        per day / week / rare
TRIGGER           manual | system; form; place; label; states; accessible name; 44 px
RULES             inputs; limits; defaults; order; forgiving input; failure; cancel; copy
FEEDBACK          100 ms response; busy; success; failure; channels (two); announced; motion; tone
LOOPS AND MODES   repeat (2nd, 10th, 10000th); loop exit; timeout; mode marker and exit; memory
CHECK             keyboard, touch, reduced motion, offline, long text, empty
MEASURE           success, time, steps, errors; events
```

## Part 1: trigger

The trigger is how the interaction starts. Answer these questions in order.

| Question | Default answer |
|---|---|
| What does the person want to get done? | One sentence, "When I am ___, I want ___" |
| Manual or system? | Manual unless the person cannot know when to act |
| How often is it used? | Sets visibility (next table) |
| What control fits the value? | Table below |
| What is the label? | Verb plus object, the person's word, under three words |
| What states does it have? | State list below |
| What if it is never found? | A second path (menu, search, keyboard) |

Visibility by frequency:

| Use | Place |
|---|---|
| Many times a session | On the surface, always visible, thumb reachable |
| Once a session | On the surface but quiet, or one level in |
| Weekly or monthly | In a menu, findable by search |
| Once at setup | Settings, linked from where the behaviour is felt |
| Rare and dangerous | In a menu, with undo or a consequence-naming confirm |

Control by value:

| Value | Control |
|---|---|
| On or off, immediate | Switch |
| On or off, applied on submit | Checkbox |
| One of 2 to 5 | Segmented control or radio group |
| One of 6 to 15 | Select |
| A number, small range | Slider or stepper |
| A number, large range | Number field with steppers |
| A date | Date field with picker and shortcuts |
| An action | Button named with a verb |

Trigger rules:
- One task and one main trigger per screen. Choose first, pay or commit last.
- The same action looks and works the same everywhere.
- A thing that looks pressable is pressable. No false affordances.
- Never make hover the only way to learn or reach something.
- A hidden gesture (swipe, long press, shake) is never the only path; it needs a visible twin and a first-use hint, and a setting to turn it off if it can fire by accident.
- A button whose label flips between two actions is the weakest toggle. Keep the label fixed and show state with `aria-pressed` or a switch.
- Noticeability order, high to low: motion, colour or contrast, size and position, shape, text, hidden. Give the primary action a high rank and rare actions a low one. Use motion only for time-critical system events.
- Prefill from data the product already has. Never ask for what it knows.
- System triggers need: the exact condition, a rate limit, a way to silence them, a visible sign that automation is on, and a manual override. When unsure, do nothing and offer the manual path.

State list (design each that applies):

| State | Note |
|---|---|
| Idle | Looks pressable |
| Hover | Pointer only; never the sole cue |
| Focus-visible | A clear 3 px outline, never removed |
| Pressed | Response within 100 ms |
| Busy | Control shows work; ignores repeat presses |
| On, off, mixed | Shown by more than colour |
| Disabled | Says why, reachable by keyboard hint |
| Error | Next to the cause |
| Done | What proves it |

Size and spacing values (workable defaults): hit area 44 by 44 px at least, 8 px gap between adjacent targets, body text 16 px minimum in inputs (smaller makes iOS zoom the page), focus outline 3 px with 2 px offset.

## Part 2: rules

Rules are what happens between the trigger and the feedback. People cannot see them, so write them down.

Write these nine decisions for every interaction:

| # | Decision |
|---|---|
| 1 | End state |
| 2 | Inputs and where they come from |
| 3 | Outputs and what changes |
| 4 | Limits: min, max, length, size, time, rate |
| 5 | Defaults: what happens if the person does nothing more |
| 6 | Order of steps |
| 7 | States and changes between them |
| 8 | Failure paths |
| 9 | Ending: complete, cancel, timeout |

Rules to follow:
- Write the goal as an end state, not a step. If the end state is reached without a step, drop the step.
- Match what people expect. Break an expectation only for a large gain, and explain it once.
- Reuse nouns and verbs. Same look means same behaviour. One name per thing.
- No wizard unless later steps depend strictly on earlier answers. Use states and progressive disclosure on one screen.
- Plan three states: invitation (before), activated (during), updated (after).
- Let the product carry the work it does better: counting, sorting, remembering, converting, validating.
- Smart default: the likely action is preselected and the strongest button. Never preselect money, sharing or irreversible actions.
- Label the default with its result ("Save changes"). Return runs the default unless harm is possible. Escape cancels.
- Remove choices two people would answer the same way. Move rare options to settings. A major option that changes many behaviours is a mode.
- Accept forgiving input and normalise it silently (spaces, case, dashes, date words).
- Never show an error when the person is right. Never show an error while they are still typing a correct value.
- Show information in human units ("10 minutes", "this evening"), not raw values.
- Do not use data that could embarrass the person if someone else saw the screen.

The error ladder. Climb as high as possible; a message is the last rung.

| Rung | Move | Example |
|---|---|---|
| 1 | Impossible by design | A picker that cannot give 31 February |
| 2 | Unlikely by default | Last used choice preselected |
| 3 | Fix and say so | Trim a space, correct the case |
| 4 | Warn in place | Count turns amber at 90 percent |
| 5 | Allow, then undo | "Archived. Undo" for 10 seconds |
| 6 | Report with a fix | Message beside the field, with the remedy |

Copy rules: minimal, positive, a label instead of an instruction, truncate the middle of file names, placeholders only for format examples, relative time for recent events, no "you" or "I" where a plain statement works.

Forgiving input (examples):

| Field | Accept | Store as |
|---|---|---|
| Phone | spaces, dashes, brackets, plus | digits with country code |
| Email | outer spaces, capital domain | trimmed, lower-case domain |
| Date | "5/12", "tomorrow" | one stored form, shown back in words |
| One-time code | spaces, a full paste | digits only |
| Password | anything, including spaces | exactly as typed, never trimmed |

## Part 3: feedback

Feedback answers: did it hear me, is it working, did it work, what now. Serve at least one of four purposes: engagement, status, error prevention, brand.

Response times (workable defaults):

| Delay | Show |
|---|---|
| Under 100 ms | The result; the press feels instant |
| 100 ms to 1 s | Pressed or busy state on the control |
| 1 to 10 s | Spinner or progress; page stays usable |
| Over 10 s | Progress with steps or estimate, cancel, "still working" |

Size of feedback by weight of action:

| Weight | Feedback |
|---|---|
| Trivial, reversible | One small visible change |
| Normal | Change plus short text, announced to assistive tech |
| Weighty | Persistent statement with detail and a way back |
| Critical | Blocking message that names the consequence |

Feedback rules:
- Same action, same feedback, every time. No teasing or intermittent signals.
- Give the result in two channels, and never in colour alone.
- Always respond after: a manual press, a change the system made, reaching an edge, an action that cannot run (say why), a critical process.
- The more often something happens, the quieter its feedback.
- Raise a notification for a system event only if the person can or must act on it.
- Retry quietly once or twice before you show an error.
- Mark the start and the end of any long process or mode.
- Messages say what happened, why, and the fix, in that order, in under two lines. No "Error" or "Warning" as the headline. Put the fix beside the message.
- Announce changes with `role="status"` or `aria-live="polite"`; use assertive only for blocking problems. Do not announce every keystroke or every percent.
- Personality sits in success, waiting and emptiness. It never sits in errors or safety moments. Do not pretend to be a person.
- Be open about personal data used: say why a suggestion appeared and how to turn it off.

Motion values (workable defaults):

| Case | Duration and easing |
|---|---|
| Small change (colour, toggle) | 100 to 160 ms, ease-out |
| Enter or exit | 150 to 250 ms; ease-out in, ease-in out |
| Large move or sheet | 250 to 400 ms |
| Anything repeated often | Shorter, or none |

Animate transform and opacity only. Model a real mechanism (a switch slides along its track). When a prototype feels slow, halve every duration and test again. Mark the end of a list or range with a small edge cue. With `prefers-reduced-motion: reduce`, replace movement with an instant change or a short fade; the state must still show.

Sound, haptics, voice:
- Sound passes the foghorn test: acceptable at full volume at the worst moment. It is under one second, follows system volume, is never the only signal, and has a silent path.
- Emphasis sounds back up what is on screen; alert sounds bring the person to something they cannot see. Do not mix them.
- A brand signature is 2 to 4 notes, distinct, used rarely.
- Haptics: three or four intensity levels at most, light by default, ticks of 10 to 50 ms, a setting for intensity, never for each keystroke. Web haptics are an extra; the visible change is the real feedback.
- Voice output is short: answer first, action last.

## Part 4: loops and modes

Loops and modes cover time: repeats, long use, timeouts, states that persist.

| Question | Default answer |
|---|---|
| What happens on the second, tenth, ten-thousandth use? | First: explain. Tenth: speed. Ten-thousandth: no irritation |
| Does it repeat? | Name the style: count, condition, collection, infinite; write the exit and a back-stop |
| Does it time out? | Warn before discarding work; never time out during activity |
| Is there a mode? | Try to remove it. If not, the rules below |
| What is remembered? | Show it, allow reset |
| What if the person leaves midway? | Save a draft, restore on return |

Mode rules: use sparingly; at most one at a time; give it its own screen or area; show the marker in a fixed place; make entry and exit visible; keep the prior state; exit is as easy as entry; prefer a spring-loaded mode (active only while held) for brief use.

Timeout defaults (workable):

| State | Time |
|---|---|
| Confirmation text | 2 to 4 s |
| Undo offer | 5 to 20 s; pause on hover and focus |
| One-time code | 5 to 10 min |
| Sensitive session prompt | 10 to 30 min, warn 1 min before |
| Retry waits | 1, 2, 4 s, capped at 8 s |

Loop rules: a count loop shows what is left near the end; a condition loop has a count or time back-stop; a collection loop shows "3 of 12" and a cancel; an infinite loop has a visible indicator and an obvious stop. Closed loops show the measured state, not the requested one. Delayed actions show what is pending and allow cancel. Adaptation (stop showing a hint after three dismissals) is announced and reversible.

## Worked example in brief: archive a message

Task: when I have dealt with a message, I want it out of my inbox, so that I see only what needs me.

| Part | Decision |
|---|---|
| Trigger | Button "Archive" with icon, always visible on the open message (used many times). Swipe on a list row is the twin. Key `e`. 44 px. Name "Archive" |
| Rules | End state: the message is out of the inbox and findable in All mail. No confirm. Next message opens (the next step is folded into this one). Archiving is not deleting; label says so in a tooltip. Multiple selected rows archive together as a collection with "3 of 3" only if over 1 s |
| Feedback | Row collapses in 200 ms, ease-in; reduced motion: instant. Within 100 ms. A toast "Archived. Undo" announced politely, 10 s, paused on hover and focus. Failure: row returns, "Could not archive. Try again" beside it |
| Loops and modes | Undo is the exit. After 10 s the toast goes. No mode. Tenth use: no toast animation; thousandth: key only. Leaving mid-request: the action completes in the background and the result shows on return |

## Scope and judgment

| Situation | Move |
|---|---|
| A request adds a banner, setting or confirm | Ask who is harmed without it and how many; if few, say no or "later" |
| A flow needs "do A, confirm, then do B" | Fold B into A; test whether the step can vanish |
| A design asks the person to enter a state | Look for one gesture in the normal state first |
| The same task exists on phone and laptop | Write the rule once; vary trigger and feedback per device; say which wins on conflict |
| A detail will be left to "polish" | Put it in the task list with an owner and a test |
| An effect has no job | Remove it. Ask what the person loses without it |
| The product is one action | Spec that one interaction fully before anything else |

Signature moment: pick at most one per product. Choose a calm, mid-frequency, positive moment (finishing setup, clearing a queue), not an error or a payment. Make it short, make the function work without it, make it unique to the product, and give sound and motion an off switch.

Judge a product by its weakest detail, not its best. Fix what people repeat daily before adding a feature.

## Second worked example in brief: autosave status

Task: when I am writing, I want to know my words are safe, so that I can stop thinking about saving.

| Part | Decision |
|---|---|
| Trigger | System. Save runs 1.5 s after the last keystroke and on blur (workable defaults). A manual "Save" key (Ctrl or Cmd S) is the twin. Condition, rate limit once per 1.5 s, off when offline |
| Rules | End state: the latest text is stored and the person can see it. Queue the newest text only. On failure retry at 1, 2, 4 s, then stop and keep a local draft. Never block typing. Never save an empty document over a full one |
| Feedback | A quiet text near the title: "Saving", then "Saved 2 min ago" (relative time, exact time on hover). Failure: "Not saved. Retrying" then "Offline. Saved on this device". Changes announced politely only on failure and recovery, not on every save |
| Loops and modes | Condition loop with back-stop (three retries). No mode. On leaving with unsent text, warn. On return, restore the local draft and say so |

## Review checklist

Run this on every design, build or critique. Report each failure with the rung or part it belongs to.

1. The task and end state are written.
2. The trigger is findable by place and label, has a second path, and is at least 44 px.
3. All states exist, including focus-visible, busy, disabled and error.
4. The control matches the value; a flipping label is not used for state.
5. Defaults are chosen and the likely action is strongest.
6. Input is forgiving and no error appears for a correct value.
7. Errors are prevented higher up the ladder before a message is written.
8. The press shows within 100 ms; long work shows progress and an exit.
9. The result is in two channels, not colour alone, and announced politely.
10. Messages state what, why and the fix; tone fits the moment.
11. Motion has a purpose, is within the duration values, and has a reduced-motion version.
12. Sound passes the foghorn test and has a silent path; no haptic-only signal.
13. Repeat use was checked at the second, tenth and ten-thousandth press.
14. Every loop has an exit and a back-stop; every timeout warns first.
15. Every mode is visible, single, exit-able and restores state.
16. Leaving midway loses nothing.
17. Privacy: nothing embarrassing appears on a shared screen.
18. A measure and a test are named (completion, time, steps, errors; five people).

## Report format when reviewing

List findings by part (trigger, rules, feedback, loops and modes), most serious first. For each: what is wrong, why it matters in one line, the fix, and the checklist number. End with the files you read.

## Common failures to look for first

| Symptom | Likely cause | Fix |
|---|---|---|
| Control feels dead | No response in 100 ms | Pressed state, then busy state |
| Person taps twice | No busy state, no guard | Ignore repeats while busy |
| "Did it save?" | Silent success | Confirmation plus announcement |
| Surprising result | Hidden rule | Make the rule guessable or say it at the moment |
| Annoying on day three | Repeated effect | Shorter, quieter, or once only |
| Error while typing | Validation too early | Check on blur; show progress while typing |
| Hover tip missing on phone | Hover-only information | Add focus and long-press twins |
| Stuck in a state | Mode with no visible exit | Marker, exit, timeout |
| Lost work | No draft on leave | Save and restore |
| Alarming sound | Alert used for emphasis | Quieter, shorter, optional |
| Two taps needed on touch | Hover or focus step before the action | One tap does the action; reveal extras another way |
| Count or list feels random | Unstable order | Keep order predictable; likely items first |
| Setting nobody finds | Buried far from where the effect is felt | Link to it from the place it applies |
| Timer ends and work vanishes | No warning or draft | Warn first, save a draft, allow extension |
| Feedback ignored | Too frequent or too loud | Quieter for frequent events, loud only for alerts |
