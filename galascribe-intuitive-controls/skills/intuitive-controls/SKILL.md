---
name: intuitive-controls
description: "Use whenever you build or change a form, a settings page, a delete or other destructive action, a confirmation, a toggle, an error message or a loading state. Designs and audits the controls of web and app interfaces so people can tell what to do, see what happened, and recover from mistakes. Covers signifiers, affordances, mapping, feedback and feedforward, conceptual models, the seven stages of action and the two gulfs, constraints, forcing functions, slips versus mistakes, mode errors, undo, confirmations, error messages, destructive actions, forms, settings, async states, and featuritis. Use when a user says people keep misusing a control, cannot find a feature, do not know if it saved, deleted the wrong thing, or asks to review a form, toggle, confirmation, error message, loading state or settings page for usability and error prevention."
---

# Intuitive controls

Make every control say what it does, show what happened, and make errors hard to commit and easy to reverse. Treat every repeated user error as a design defect, never as user carelessness.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the exact values, tables, templates and worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- references/discoverability-and-signifiers.md: read when controls are unclear, unfindable, or mislabelled. Covers discoverability, affordances, perceived affordances, anti-affordances, signifiers (deliberate and accidental), mapping and natural mapping (spatial, metaphor, behaviour; additive and substitutive scales; switch layouts), social signifiers, sound, feedforward, conventions.
- references/feedback-state-and-modes.md: read when designing or fixing responsiveness, saving, loading, toasts, status, or any control whose behaviour depends on state. Covers feedback rules and timings, priority, state display, and mode errors.
- references/conceptual-models-and-action-cycle.md: read when users misunderstand how the product works, when running the seven-question audit, or when classifying why a task fails. Covers conceptual models, system image, seven stages, two gulfs, three levels of processing, activity-centred design.
- references/knowledge-and-constraints.md: read when a task depends on memory, codes, formats or order, or when choosing input controls and forcing functions. Covers knowledge in the head and the world, memory limits, reminders, prospective memory, four constraint types, forcing functions.
- references/human-error.md: read when investigating any error, writing a defence, or doing an error pass. Covers root cause and five whys, slips and mistakes taxonomy (including data-driven, associative and loss-of-activation slips and causes of mistakes), the decision table, deliberate violations.
- references/designing-for-error.md: read when designing undo, confirmations, validation, error messages, checklists, interruption recovery, or layered safeguards. Covers the Swiss cheese layering, sensibility checks, resilience, the paradox of automation, and error reporting.
- references/patterns.md: read when building a form, destructive action, state display, async operation or settings page. Ready patterns with code and copy.
- references/process-complexity-and-standards.md: read when scoping a feature, resisting featuritis, judging complexity versus confusion, or deciding between convention and novelty. Also the build, observe, test loop as far as an implementer needs.
- references/people-tasks-and-organisation.md: read when people give up or blame themselves, when a task has too many steps, when comparing options, when feedback never reaches the team, or when settling trade-offs, accessibility range, adoption of a change, or ethics. Covers learned helplessness, false stories, be, do and motor goals, memory kinds, knowledge by difference, task simplification, designers versus users, buyers versus users, selective attention, creeping features, trade-off method, standards, innovation and adoption, and a closing principles checklist.

## When to use / when not

Use this skill when you:
- Build or review a button, toggle, form, menu, dialog, settings page or multi-step task.
- Handle delete, send, publish, pay, import, bulk edit or any action with a cost.
- Show or change state: loading, saving, saved, failed, selected, on, off, locked, offline.
- Write error text, validation, confirmations, empty states or undo.
- Diagnose "users keep doing X wrong", "users do not know it worked", "users cannot find Y", "support tickets about accidental Z".
- Decide whether to add a feature, option or setting.

Do not use it for:
- Hierarchy, spacing, colour, depth, type: use visual-polish and web-typography.
- Page scanning, navigation structure, user-test scripts: use usability-review.
- A single small interaction (hover, press, easing, haptics): use interaction-details.
- Platform conventions on Apple devices: use apple-platform-ui.
- Whether to build the thing at all, or how to test a hypothesis: use validate-before-building.
- A verdict on a finished demo: use design-review.

## Core rules

Each rule: the rule, the reason, how to apply it.

### 1. Treat the interface as the only channel
Rule: the person knows only what the screen shows. Anything that must be known has to be on screen, in the label, the state, the result, or the next step.
Why: nobody reads your intent, your docs or your code. The visible system is the whole conversation.
Apply: for every claim you want true in the user's head ("this saves automatically", "this affects everyone"), find the exact place on screen that says it. If you cannot point to it, it is not communicated.

### 2. Design the signifier, not just the affordance
Rule: every possible action needs a perceivable cue that says where and how to act.
Why: an action that cannot be perceived is, for the person, absent. On a screen almost everything is possible by pointer, so the cue is what matters.
Apply:
- Clickable things: filled or outlined shape, or colour plus underline for links, plus a pointer cursor and a visible hover and focus state.
- Fields: visible box, visible label (never placeholder alone).
- Gestures (swipe, drag, long press, pinch): add a visible mark (grip dots, a peeking edge) and a visible alternative control.
- Never style a non-interactive thing like a control. A flat card that looks like a button gets clicked and teaches distrust.
- Remove accidental signifiers that mislead: a stray underline on plain text, a pointer cursor on a dead row.

### 3. Map controls to effects, spatially and verbally
Rule: place each control beside the thing it changes, in the same order, and name it after its result.
Why: when layout mirrors outcome, the person needs no memory and no instructions.
Apply: per-row actions in the row. Order of controls equals order of steps or items. Up, right, more, next point the same way everywhere. Labels use verb plus object ("Publish post", "Remove member"), never "OK", "Submit", "Yes". See references/discoverability-and-signifiers.md.

### 4. Answer two questions on every screen
Rule: at any moment the person must be able to tell what they can do now and what state the system is in.
Why: these are the two gaps (execution and evaluation) where almost all control failures sit.
Apply: run the seven questions in Procedure B on every task. Execution gap means "I did not know how". Evaluation gap means "I did not know if it worked".

### 5. Give feedback that is immediate, informative, proportionate, and prioritised
Rule: acknowledge every action within 100 ms, show its progress, show its result where the eyes already are.
Why: silence reads as broken. Constant noise reads as nothing, so important signals get missed.
Apply:
- 0 to 100 ms: pressed state, optimistic change or spinner on the control itself.
- Over about 1 s: a busy indicator. Over about 10 s: determinate progress with words, plus a way to leave or cancel. These are workable defaults.
- Result next to the trigger or the changed item. Failure is at least as visible as success and says what to do next.
- Small action, small signal (inline text, a row highlight). Modal only when work must stop.
- Rank signals: a payment failure outranks a "copied" toast. Never let a low-priority message hide a high-priority one.
- Never colour alone: pair with text or icon.
See references/feedback-state-and-modes.md.

### 6. Show what will happen before it happens (feedforward)
Rule: before an action, show its effect, scope and cost.
Why: people choose well when the consequence is visible at the point of choice, and make mistakes when it is not.
Apply: counts ("Deletes 12 pages"), previews, button labels that name the result ("Pay 49.00 USD"), a summary step before a final commit, a disabled state with the reason beside it.

### 7. Give the system one clear conceptual model
Rule: the interface must let a person form a correct, simple picture of how the thing works, and every screen must agree with it.
Why: people predict behaviour from their picture. A wrong picture produces reasonable but wrong actions.
Apply:
- One word per concept, everywhere (UI, emails, errors, docs). Keep a glossary.
- Show structure: what contains what, what is shared, what is private, what is a copy and what is a link.
- State the save model (auto-save or explicit) and keep it uniform within a product area.
- Make cause visible: "Locked: Ana is editing" beats a greyed control.
See references/conceptual-models-and-action-cycle.md.

### 8. Put knowledge in the world, and keep memory load low
Rule: show options, state and reminders on screen. Do not require the person to remember codes, formats, earlier screens or pending tasks.
Why: working memory is small and fails under interruption. Visible knowledge cannot be forgotten.
Apply: show format examples beside the field, show earlier choices on the final screen, keep the next step visible, offer recent items and defaults, and add a reminder for anything the person must do later (see prospective memory in references/knowledge-and-constraints.md). Keep shortcuts and gestures as extras over a visible route.

### 9. Constrain input so wrong actions are impossible or obvious
Rule: use physical-like, logical, semantic and cultural constraints so only valid actions are available.
Why: the cheapest error is the one that cannot be made.
Apply: right control for the data (date picker, select, stepper with min and max, `inputmode`, `type`), offer only valid options, ordering rules (end after start), sane defaults, convention (danger is red, primary is where people expect it). Where you disable, say why beside it.

### 10. Use forcing functions for costly errors, sparingly
Rule: for severe actions, make the wrong path require a deliberate extra act.
Why: a slip is unintentional, so a step that a slip cannot perform stops it.
Apply: interlock (B unavailable until A done), lock-in (cannot leave until safe: unsaved-work guard), lockout (blocked entirely: cannot delete the last admin). Typed confirmation only for catastrophic, irreversible actions. Reserve all of it for high harm.

### 11. Separate slips from mistakes before choosing a fix
Rule: a slip is a right goal executed wrongly. A mistake is a wrong goal or plan carried out correctly. Diagnose which, then use the matching defence.
Why: spacing fixes slips and does nothing for a wrong mental model. Explanation fixes mistakes and does nothing for a mistyped digit.
Apply: use the error decision table in references/human-error.md. Start every error investigation with "what did the person believe was happening".

### 12. Make undo the default safety net
Rule: let people reverse actions instead of asking them to be sure first.
Why: confirmation dialogs are answered on autopilot. Undo works after the person sees the real result.
Apply: soft delete plus an "Undo" toast (workable default 8 to 10 s), a trash that keeps items for a stated period (30 days is a common default), undo and redo in editors, edit-after-send windows, history for risky changes. Use confirmations only where undo is impossible.

### 13. Make every error visible, understood, and recoverable
Rule: an error message is help, not blame. It says what happened, why, and the one next step, beside the cause, with the person's input kept.
Why: people in an error state are already under stress and have limited attention.
Apply: place it at the field, name the field, give an example or the exact fix, move focus to the first error, never clear the form, never show a raw code as the only text. Template: "[What failed]. [Why, if known]. [What to do]."

### 14. Show modes, or remove them
Rule: if a control does different things in different states, show the current state at the control and at the focus point of the eyes.
Why: the same action in a different mode produces a different result, and people forget which mode they are in.
Apply: remove the mode where possible. Otherwise label it in the control ("Editing", "Selecting 3"), change cursor or colour band, and exit modes automatically or with Escape. See references/feedback-state-and-modes.md.

### 15. Stop feature growth from becoming confusion
Rule: complexity of capability is fine. Confusion of presentation is the defect.
Why: every added option adds a decision, a state and a failure path.
Apply: group by task, progressively disclose rare options, cap visible choices (workable default: 5 to 7 in a primary menu), require a use case plus an owner before a new setting, prefer smart defaults over a setting. See references/process-complexity-and-standards.md.

### 16. Follow conventions unless you have a measured reason
Rule: use the platform and web conventions for placement, wording, shortcuts and symbols.
Why: convention is knowledge people already hold, so it costs them nothing. Breaking it costs them a relearn on every product.
Apply: logo top-left goes home, primary action in the expected corner, standard icons for standard jobs (trash, search, share) with text labels where unsure, `Esc` closes, `Enter` submits a single-field form. Break convention only after a test shows the standard version fails.

### 17. Design for the interrupted, tired, rushed person
Rule: assume divided attention, return after interruption, one hand, poor network, and fatigue.
Why: most errors occur under these conditions, not under the careful attention a test session produces.
Apply: save drafts, show where the person left off, make each step stand alone, allow resume, keep targets large (44 by 44 px touch targets minimum is a common baseline), avoid timeouts that destroy work.

### 18. Design for the root cause, not the person
Rule: when an error repeats, ask why five times about the situation, and fix the first cause that is in the design.
Why: "user error" stops the inquiry exactly where the design flaw begins.
Apply: see the five whys method and examples in references/human-error.md. Never close a ticket as "user error" without finding the design condition that made the error easy.

### 19. Prevent learned helplessness and false stories
Rule: make the first attempt at a task succeed or fail with a clear way forward, and show the real cause of every result.
Why: repeated unexplained failure teaches people they cannot do it, and they stop trying. A plausible but wrong explanation of a result is kept and repeated.
Apply: never leave a failure unexplained, never blame the person, show why a result is late or varies, match the control to the real behaviour (on and off for a switch, a target for a target). See references/people-tasks-and-organisation.md.

### 20. Shrink the task before polishing the screen
Rule: count the steps, decisions and things to remember, then remove, merge, default or automate each one that carries no real decision.
Why: every step is a chance to fail and the cheapest error is the step that does not exist.
Apply: prefill known values, give memory aids on screen (count, live total, progress, preview), automate tedium but keep the decisions with the person, and treat a needed manual as a sign the design is wrong. See references/people-tasks-and-organisation.md section 6.

## Procedure

### A. Building a control, form or task

1. Write the person's goal in one sentence and list the steps they will take. State what they will believe at the start.
2. Choose the structure (one decision per screen or section, order of steps). Keep step count low and each step self-explanatory.
3. For each control choose the signifier, label (verb plus object), position (beside its effect), and the input type that constrains it.
4. List every state of the task: idle, focused, busy, success, partial, failure, empty, disabled, offline, locked. Design the visible form of each. See references/patterns.md.
5. List every action by harm: harmless and reversible, costly but reversible, irreversible. For each costly one design the defence layers: separation, wording, feedforward, constraint, undo, then forcing function if still severe.
6. Write the model in one or two sentences ("changes save as you type", "deleted items stay in Trash 30 days"). Show it on screen at the point of need.
7. Write the error and edge copy before the visual polish: validation, failure, empty, timeout, permission denied.
8. Run Procedure B on your own design.
9. Test with the keyboard only, a double click, a slow network (throttle to slow 3G), a failed request, a refresh in the middle, a back button, and a narrow phone width.
10. Put it in front of one unfamiliar person for the key task and watch silently. Note every hesitation. Use usability-review for scripts.

### B. Reviewing existing UI (the seven-question audit)

For one task at a time, ask these in order. The first four test execution, the last three test evaluation. Record the first failure, because later failures often follow from it.

1. What is possible here, and what can I want? (Goal) Is it clear the task is supported on this screen?
2. What are the routes? (Plan) Are alternative paths visible, and does one stand out as primary?
3. What can I do right now? (Specify) Is the next control visible, enabled, and labelled by result?
4. How do I do it? (Perform) Is it clear how to operate it (tap, type, drag) and is it operable (size, reach, keyboard, no timing trap)?
5. What happened? (Perceive) Is the change visible, where the eyes are, in time?
6. What does it mean? (Interpret) Is the message or state readable with the person's likely model?
7. Is this what I wanted, and am I done? (Compare) Can the person tell the goal is met, or what remains?

Then:
8. Rate each failing question: blocks the task, slows the task, or cosmetic.
9. For each blocking failure, assign a cause class (see references/conceptual-models-and-action-cycle.md): signifier, mapping, constraint, feedback, model, or mode.
10. Run the error pass: for each harmful action, find the error types that can occur (slip types, mistake types) and check the matching defence in the decision table.
11. Write fixes as before and after, smallest change first. Re-run the seven questions on the fixed version.

## Error-prevention decision table

Pick the error type, then apply the defences left to right. Full detail in references/human-error.md.

| Error type | Typical cue | Defence 1 | Defence 2 | Defence 3 |
|---|---|---|---|---|
| Capture slip | Familiar sequence hijacks a new one | Differ early in the sequence | Stable positions, redirect old routes | Undo |
| Description-similarity slip | Right action, similar wrong object | Distinct look, 32 px spacing, object name in label | Name the object in the confirm | Undo |
| Memory-lapse slip | Step skipped after interruption | Visible progress and pending state | Commit-time check, interlock | Reminder, autosave |
| Mode-error slip | Right action, wrong state | Remove the mode | Show mode at the control | Temporary mode, guard on crossing |
| Rule-based mistake | Wrong rule for the situation | Distinct states and wording | Honour conventions | Feedforward, undo |
| Knowledge-based mistake | Wrong model, missing facts | Information at the decision | Preview, dry run | Undo, history, help in context |
| Memory-lapse mistake | Forgot a fact that changes the choice | Show the fact at the decision | Review step | Notes, persistent constraints |
| Deliberate violation | Person bypasses on purpose | Fix the reason (slow or missing path) | Make the right way easy | Audit trail, limit harm |

## Common fixes, before and after

Vague label beside a dangerous neighbour.
```html
<!-- Before -->
<button>Edit</button> <button>Delete</button>
<!-- After -->
<button>Edit post</button>
<span style="display:inline-block;width:32px"></span>
<button class="danger">Delete post...</button>
```

Blocking confirm replaced by undo.
```js
// Before
if (confirm("Are you sure?")) deletePost(id);
// After
await softDelete(id);
toast("Post deleted.", { action: "Undo", timeout: 10000, onAction: () => restore(id) });
```

Silent save.
```html
<!-- Before -->
<button id="save">Save</button>
<!-- After -->
<button id="save">Save changes</button>
<span role="status" aria-live="polite" id="save-state">All changes saved</span>
```
Set the status to "Saving...", then "Saved just now" or "Not saved. Your changes are kept. Try again."

Error that clears the form.
Before: banner "Invalid input", all fields reset.
After: values kept, summary "1 problem to fix" linking to the field, inline text "Enter an email with an @ and a domain", focus on the field.

Toggle with unclear state.
Before: a grey knob in both states, label "Notifications".
After: label "Email notifications", text "On" or "Off" beside the switch, and one line "We email you when a deploy fails. Takes effect now."

## Review checklist

Each item is checkable. The text after the dash is what failure looks like.

- [ ] Every clickable element looks clickable and shows hover, focus and pressed states - flat text that is a button, or a card that is inert.
- [ ] Every gesture has a visible cue and a visible alternative - a swipe-only delete.
- [ ] Button labels are verb plus object and name the result - "OK", "Submit", "Yes", "Continue" before a payment.
- [ ] Each control sits next to what it changes - a toolbar button that edits one row far away.
- [ ] A press is acknowledged within 100 ms - a button that looks dead.
- [ ] Work over 1 s shows a busy state, over 10 s shows progress and a cancel - a frozen screen, a spinner that never ends.
- [ ] A busy action cannot be repeated - a double click creates two orders.
- [ ] Save state is visible and the save model is stated - nobody knows whether a change stuck.
- [ ] On and off state is readable without colour and without guessing - a toggle that looks the same in both states.
- [ ] One word per concept - "project", "workspace" and "folder" for one thing.
- [ ] Inputs use the right type, limits, defaults and hints - free text for a date, a card field that accepts letters.
- [ ] Impossible options are absent, or disabled with the reason beside them - a dead button and no explanation.
- [ ] Common actions are visible, not gesture-only or shortcut-only - a feature only a right click reveals.
- [ ] Dangerous actions are apart from, and styled differently from, safe ones - Delete beside Save in the same style.
- [ ] Irreversible actions have undo or a confirmation that names the result and has a verb label - "Are you sure?" with OK and Cancel.
- [ ] Confirmations are rare, so they keep meaning - a dialog on routine actions.
- [ ] Errors keep the person's input and put focus on the first problem - a form that clears itself.
- [ ] Error text names the problem, cause and fix, beside the field - "Something went wrong", "Invalid input", a bare code.
- [ ] Modes are visible at the control - a tool that silently changes what click does.
- [ ] Every state has a next step - an empty or failed screen with no action.
- [ ] Leaving mid-task keeps work or warns - a back button that discards a long form silently.
- [ ] Every new option has a stated user need and a default - settings added because a debate was not resolved.
- [ ] Touch targets are at least 44 by 44 px with spacing between destructive and common actions - two adjacent small buttons.
