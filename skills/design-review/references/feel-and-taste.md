# Judging feel and applying taste

Contents
1. Feel is part of the design
2. Heuristics versus algorithms
3. How to test feel
4. Latency table
5. Motion
6. Touch and input
7. Sound
8. Consistency
9. Feel failures and fixes
10. Taste as a trained judgement
11. The taste rubric
12. Training taste
13. Trade-offs
14. Before and after

## 1. Feel is part of the design

Looks are what a screenshot shows. Feel is what a person gets when they use it: how fast it answers, how it moves, how it responds to a touch, how it sounds, whether it behaves the same everywhere.

- Two products can look identical and feel opposite.
- Feel is judged by use over time, never from a static image.
- A flaw in feel is a flaw in design, not "just performance". The team owns it.
- For one small interaction in depth (a toggle, a spring), use interaction-details. For platform feel on iOS and macOS, use apple-platform-ui. This file covers the review view of feel.

Review rule: at least one full pass must be on a real device or in an environment that matches one (throttled network and CPU, touch input, target screen). A fast developer laptop hides most feel problems.

## 2. Heuristics versus algorithms

Feel cannot be computed. Do not look for a formula that proves it is right.

- Algorithm: a fixed procedure with a guaranteed result. Good for correctness (a sort, a total).
- Heuristic: a rule of thumb that usually works and is checked by trial. Good for feel (how fast should this move, how large should this target be).
- Use a heuristic to get a starting value. Then try it, look at it, change it, try again.
- A number that passes a rule and still feels wrong is wrong. A number that breaks a rule and feels right needs a stated reason.
- Compare against a known good: the best product of its kind, or the same product's best screen.
- A/B in the hand: build two values, use both back to back, and pick. Do not decide from a spec.

How a reviewer uses this: apply the thresholds below as workable defaults, then use the product repeatedly. Report the feel in plain terms: "the sheet takes about half a second and I wait for it every time". Do not claim "the animation is 300 ms and therefore fine".

## 3. How to test feel

Run each in order. Note findings with the step.

1. Cold use at normal speed. Just use it. Note anything that made you wait or that startled you.
2. Fast use. Tap quickly, type quickly, scroll hard, double-tap, back-and-forth. Look for dropped input, stuck states, double actions.
3. Interrupted use. Start an action and change your mind: go back mid-transition, cancel mid-load, rotate the device, switch apps, lose network.
4. Slow conditions. Throttle the network to a slow mobile profile and the CPU to a slower device. Repeat the main task.
5. Repeated use. Do the main task ten times. Feel the cost of every extra step. Anything tolerable once becomes irritating at ten.
6. One-handed phone use and, on desktop, keyboard-only use. Note reach and focus.
7. Eyes closed on sound, then sound on. Note whether sound adds or annoys.
8. Day-two use. Return after a day with real data. Check loading, state recovery, stale content.

## 4. Latency table

Thresholds are widely used practical guidelines, given here as workable defaults. Measure from the user's action to the visible response.

| Time to visible response | How it feels | Review rule |
|---|---|---|
| Within one frame (about 16 ms at 60 Hz, about 8 ms at 120 Hz) | Directly attached | Required for dragging, scrolling, cursor and typing echo |
| Under about 100 ms | Instant | Target for taps, clicks, toggles. Show the pressed state at once |
| 100 to 300 ms | Fast, noticeable | Acceptable for transitions and simple loads. Show something |
| 300 ms to 1 s | Slow but flow holds | Show feedback (a state change). Avoid a blank gap |
| 1 to 10 s | The user waits and their attention drifts | Show progress or a skeleton. Say what is happening. Allow cancel |
| Over 10 s | Attention is lost | Show real progress with an estimate, allow leaving and returning, notify on completion |

Rules:
- Acknowledge every input immediately even when the work takes longer. A pressed state, a spinner within 100 ms, a disabled button with a label change.
- Never leave the screen unchanged after an action. The user will press again.
- Optimistic updates beat spinners for actions that nearly always succeed. Show the result at once, reconcile later, and handle rollback visibly.
- A fast median with a slow tail still feels slow. Check the worst typical case, not only the average.
- Loading shapes (skeletons) beat blank screens when layout is known. They must match the final layout to avoid shifts.
- Spinners with no end state fail. Every wait ends in a result, an error or a timeout message.
- Layout shift after load is a feel defect. Reserve space for images and late content.
- Perceived speed counts: show the most important content first, load the rest after.
- Startup: first meaningful screen within about two seconds on target hardware is a workable default for an app. Measure cold start, not warm.

Per-case defaults:

| Case | Default target |
|---|---|
| Tap feedback | Under 100 ms |
| Typing echo | Same frame |
| Scroll and drag | Hold the frame rate, no dropped frames |
| Page or screen change | Under 300 ms, or show a skeleton |
| Search as you type | Results update within about 300 ms of the last key |
| Save | Show saved state within 1 s |
| File upload or export | Progress shown, cancel allowed |
| Network error | Message within about 10 s with retry |

## 5. Motion

Motion either explains or distracts. Each movement needs a reason.

Good reasons: show where something came from or went; keep the user oriented across a change; confirm an action; guide attention; reduce the shock of a change.

Rules (workable defaults):
- UI transitions: 150 to 300 ms. Small element changes at the short end, full-screen changes at the long end.
- Entering is slightly slower than leaving. Exits at 100 to 200 ms.
- Use easing that starts fast and ends gently for entering (ease out). A linear move looks mechanical.
- Movement that follows the finger must be 1 to 1 with it, with no lag.
- Motion must be interruptible. The user can tap again or go back mid-motion and the product follows at once.
- No motion blocks input. Never make the user wait for a decorative animation to finish.
- Respect the reduce-motion setting. Replace movement with a fade or an instant change.
- Same motion for same meaning. A panel enters from the same side every time.
- No motion for its own sake: no bouncing on every load, no parallax in task screens.
- Animation must not hide a slow load. A delay disguised as a flourish is still a delay.
- Check at low frame rate. A motion that stutters is worse than none.

Review tests:
- Remove the animation mentally. Does the screen lose meaning? If not, consider cutting it.
- Trigger it ten times. Does it still please? If it irritates by the fifth, shorten or cut.
- Do it during a slow load. Does the animation drop frames?

## 6. Touch and input

Touch is physical. The response must match the hand.

Rules (workable defaults):
- Target size: at least 44 by 44 points (iOS guidance) or 48 by 48 dp (Material guidance). Spacing of at least 8 between targets.
- Place primary actions in the reach zone: lower half of the screen on a phone. Destructive actions away from the thumb's resting place.
- Feedback on press, not only on release. A pressed state within 100 ms.
- Accept imprecise touches. Hit areas can be larger than the visible shape.
- Scrolling must follow the finger and keep momentum. Never hijack scroll for decoration.
- Gestures must be discoverable or duplicated by a visible control. A hidden gesture is a shortcut only.
- Cancelling: a touch that moves away from the control before release does not trigger it.
- No hover-only features. Touch has no hover.
- Prevent accidental double taps: disable or debounce after a tap, with visible state.
- Keyboard: the correct keyboard type for each field, the next-field behaviour, the submit key doing the expected thing. The keyboard must not cover the field being typed in.
- On desktop: every action reachable by keyboard, visible focus, logical tab order, common shortcuts honoured.
- Pointer: cursor changes for clickable things. Hover states show it is interactive.
- Text input: no loss of typed text on error, back, rotation or timeout. Autosave drafts.
- Haptics (if available): short and meaningful, for confirmation, not for every tap.

## 7. Sound

Sound is optional in most products. When present it is part of the feel.

Rules (workable defaults):
- Sound is off by default for content and media unless the user started it. System-like confirmation sounds are brief and quiet.
- Never play sound without a user action or a clear alert reason.
- Sound confirms events the user cannot otherwise be sure of (sent, captured). It does not narrate every tap.
- Short: under about half a second for feedback sounds.
- Respect silent mode, device volume and headphone state. Never override them.
- Every meaning carried by sound also has a visible equivalent. Deaf and hard-of-hearing users, and quiet rooms, must not lose information.
- Consistent: the same event always has the same sound. Different events differ clearly.
- Test with the sound on, in a quiet room, for ten repetitions. If it grates, cut or soften.
- Voice or audio products: first audio within a short time, no long intros, volume consistent across items.

## 8. Consistency

Consistency lets the user learn once.

Check these layers:

| Layer | Question | Failure sign |
|---|---|---|
| Words | Does the same thing always have the same name? | Delete, Remove and Discard used for the same act |
| Appearance | Do the same controls look and size the same? | Three different primary button styles |
| Position | Do the same controls sit in the same places? | Save moves between screens |
| Behaviour | Does the same gesture or click do the same thing? | Back sometimes exits the app, sometimes goes up one level |
| Feedback | Do outcomes show up in the same way? | Toast in one place, inline in another, nothing in a third |
| Timing | Do similar transitions take similar time? | Sheets at 150 ms and 600 ms |
| Platform | Does it follow the platform where users expect it? | Custom share dialog that ignores the system one |
| Edge states | Do empty, error and loading look like a family? | Three styles of empty state |

Rules:
- Consistency with the platform beats internal consistency where users have strong platform habits.
- Break a rule on purpose only for a stated reason that serves the user, and apply the break consistently.
- Parts built by different people are where consistency fails. Review the seams: settings, onboarding, emails, error pages.
- Consistency is not sameness. Different jobs may look different. Same jobs must look the same.

## 9. Feel failures and fixes

| Symptom | Likely cause | Fix |
|---|---|---|
| Tap seems ignored, then fires | No press state, slow handler | Instant pressed state, move work off the main path |
| Spinner then content jumps | No reserved space | Skeleton with final layout |
| Scroll stutters | Heavy layout or image work | Defer, virtualise lists, size images |
| Animation feels slow | Duration too long, or blocks input | 150 to 250 ms, allow interrupt |
| Animation feels abrupt | No easing, too short | Ease out, 200 ms |
| Double submits | No disabled state | Disable and show progress on first tap |
| Typed text lost | State not kept | Keep draft, restore on return |
| Sound irritating | Too frequent or loud | Cut frequency, lower volume, shorten |
| Feels different per page | No shared components | Build one component, replace the copies |
| Great on laptop, slow on phone | Never tested on device | Test on the target, set budgets |

## 10. Taste as a trained judgement

Taste is the ability to tell right from almost right, and to know when to stop. It is built from looking at many good and bad examples, naming the differences, and testing choices against a standard.

It is not mood, preference or fashion. A reviewer can state reasons.

How the review applies it:
1. Score the work on named checks (section 11), not on overall feeling.
2. For each score, write one specific observation.
3. Compare with a reference of high quality for the same kind of product.
4. Separate "I would do it differently" from "this fails a check". Report only the second as a finding.
5. State the reference you used.

Limits:
- Taste is trained within a field. Say when the product is outside the reviewer's trained field.
- Taste can be wrong. A decision by taste still needs checking with a stranger (cold pass) for whether it works for them.
- Where taste and evidence of real use disagree, real use wins.

## 11. The taste rubric

Score each check 0, 1 or 2. 0 means it fails, 1 means partly, 2 means it clearly holds. Total out of 20. Write one observation each.

| # | Check | 2 means | 0 means |
|---|---|---|---|
| 1 | Proportion | Sizes and spacing fit the importance of things. The key thing is the biggest and the most room | Everything similar in weight, or secondary things shouting |
| 2 | Restraint | Every element earns its place. Nothing more than needed | Decoration, extra badges, extra borders, effects |
| 3 | One idea per screen | The screen says one thing | Competing messages or two tasks |
| 4 | Coherence | Typography, colour, shape, motion and tone come from one set of rules | Parts look like different products |
| 5 | Honest materials | The interface does not pretend: no fake buttons, fake loading, fake urgency, fake depth that confuses | Elements that look interactive and are not, or the reverse |
| 6 | Resolved details | Alignment, rounding, icon weight, copy punctuation, state variants all finished | Misalignments, clipped text, missing states |
| 7 | Rhythm | Repeated items have an even rhythm. Variation is on purpose | Random gaps, uneven lists |
| 8 | Voice | Copy uses the user's words, is short, and carries a steady tone | Internal terms, filler, mixed tone |
| 9 | Fit to purpose | The look suits the job and the user. A serious tool is not playful. A playful tool is not stiff | Style fights the task |
| 10 | Edge care | Empty, error, loading, long and tiny cases keep the same standard | Edges look unfinished |

Bands:

| Total | Reading |
|---|---|
| 17 to 20 | Distinct and well finished. Few findings |
| 13 to 16 | Good. Specific polish is needed |
| 9 to 12 | Uneven. Several checks fail. FIX at best |
| 5 to 8 | Weak. Structure or standards missing |
| 0 to 4 | Not at the level to show. START OVER or return before review |

Map to the seven qualities in demo-preparation.md: checks 1, 2 and 3 relate to taste and decisiveness; 4 to collaboration; 6, 7 and 10 to craft and diligence; 8 to empathy; 9 to inspiration.

Visual details such as scale, spacing and colour in depth: use visual-polish. Type: use web-typography.

## 12. Training taste

For an agent doing repeated reviews:
- Build a reference set: for the product's category, name three products you judge best and write what they do right.
- When a finding is "feels off", find the specific difference with the reference. Name it. If you cannot name it, drop the finding.
- Keep a short list of recurring defects found in past reviews and check them first.
- After each review, read the log and ask which scores were later contradicted by users. Adjust.
- Do not copy another product's look. Copy its standards.

## 13. Trade-offs

- Feel work competes with features for time. In a review, feel defects in the core path outrank new features.
- Motion adds delight and also cost. In task-heavy products, prefer speed and restraint.
- Sound can help or harm. In shared spaces, default quiet.
- Perfect consistency can force a poor fit. Platform and context win over internal rules when users' habits differ.
- Rubric scores are aids. If the score and the lived experience disagree, re-run the experience and find the missing check.

## 14. Before and after

Latency:
- Before: "The page is slow."
- After: "Tapping Save shows nothing for 1.4 s on a throttled connection. Show a pressed state in under 100 ms and a saved mark within 1 s."

Motion:
- Before: "The animations are nice."
- After: "The sheet takes 600 ms and ignores a second tap. Cut to 250 ms and make it follow the tap."

Touch:
- Before: "Buttons are small."
- After: "The close icon is 24 by 24 points with 4 points of space from the next. Make the target 44 by 44."

Consistency:
- Before: "Mostly consistent."
- After: "Delete is called Remove on one list and Discard on another. Pick one word."

Taste:
- Before: "I do not love the style."
- After: "Taste score 11 of 20. Fails: restraint (three badges on each card), rhythm (gaps of 12, 20, 14), voice (two internal terms). Reference: the best note app in the category."
