# Triggers

Contents
1. What a trigger is
2. One task per screen; choose before paying
3. The whole screen as a trigger, and the faux start cue
4. Start from the user need; how global; research the need
5. Same action every time
6. Where it lives: menus, settings, visibility by frequency
7. What the trigger can show: state, progress, ambient info
8. Control by value type
9. Weak and strong controls
10. Custom controls and prefilled forms
11. Affordance: do not break it, do not fake it
12. Attention: stimulus-driven and goal-driven
13. Recognisable shapes
14. Order of noticeability
15. System-trigger types and voice
16. Learnable, not top priority, can be disabled
17. Manual trigger forms
18. Labels and feedforward
19. System triggers: conditions
20. Manual management and manual override
21. Cost of a system trigger and its checklist
22. Quick decision table

## 1. What a trigger is

The trigger is what starts the interaction. It is either manual (the person does something) or system (the product notices a condition and acts). Every trigger needs: a place, a form, a label or cue, a set of states, and an answer to "what if the person never finds it?".

## 2. One task per screen; choose before paying

Rule: a screen that starts an action should hold one main task and one main trigger. Reason: two competing triggers make people stop and read.

Apply:
- Name the one thing the person should do here. Give it the strongest visual weight.
- Put the choice before the commitment. In a purchase or upload, the person should pick options first and meet the cost or irreversible step only after, never the other way round. Show the total before the final press, not after.
- If there are two real tasks, give each its own screen or its own clearly separated area.

## 3. The whole screen as a trigger, and the faux start cue

Sometimes the whole screen is the control: a camera view where a tap anywhere shoots, a full-screen timer where a tap starts. This works only if the screen has one purpose.

A faux start cue is a visual hint that makes the whole area look startable without adding a control: a soft ring around the centre, a pulsing dot, a line of text "Tap to begin". Keep it small, remove it once the person has started, and do not remove it from first-time users until they have succeeded once.

Check: with the cue hidden, would a new user know to tap? If not, keep the cue. Also provide a real button for keyboard and screen reader users.

## 4. Start from the user need; how global; research the need

Start from a sentence of the form "When I am ___, I want to ___, so that ___". The trigger should serve that sentence, not a feature name.

Ask how global the need is:
| Reach | Placement |
|---|---|
| Needed anywhere in the product (mute, search, help) | Persistent, same place on every screen |
| Needed in one area (formatting) | In that area, near the content |
| Needed in one situation (retry on failure) | Only in that situation, next to the failure |

Research the need before choosing the form: look at support questions, search queries, session notes, and ask five people to describe the last time they needed it. Do not invent the need from the control you want to build.

## 5. Same action every time

Rule: one action, one trigger form, everywhere. If "delete" is a swipe in one list and a button in another, people learn neither. When a platform convention exists (swipe to delete in mobile lists, right click on desktop), use it consistently or provide both forms that do exactly the same thing.

## 6. Where it lives: menus, settings, visibility by frequency

Do not bury a daily action in a menu. Do not put a rare, risky action on the main surface.

| Frequency of use | Where the trigger goes |
|---|---|
| Many times per session | On the surface, always visible, reachable with one hand on a phone |
| About once per session | On the surface but quiet, or one level in (a "more" button) |
| Weekly or monthly | In a menu, searchable |
| Once at setup | In settings |
| Dangerous and rare | In a menu, with a delay or a confirmation that names the consequence |

Settings visibility: a setting that changes how the product behaves should be findable from the place where the behaviour is felt (a link "Change this in settings" next to the thing), not only in a distant page.

## 7. What the trigger can show: state, progress, ambient info

A trigger can double as a display. A mute button shows muted or not. A sync button shows when it last synced. A record button shows how long it has been running. Use the trigger to show:
- state (on, off, mixed, unavailable),
- progress (a ring that fills around the button while the action runs),
- ambient information (a count badge, a small "3 new").

Rule: the display must not change the position or size of the control. Put the extra information in a stable slot (badge corner, secondary label line).

## 8. Control by value type

Choose the control from the shape of the value being set.

| Value | Control |
|---|---|
| On or off | Switch (immediate effect) or checkbox (applied on submit) |
| One of 2 to 5 named options | Segmented control or radio group |
| One of 6 to 15 | Select or list |
| One of many, known words | Search with suggestions |
| A number in a small range, order matters | Slider or stepper |
| A number in a big range | Number field with steppers; slider only for fine adjustments |
| A date | Date field with picker; shortcuts for "today" and "tomorrow" |
| Free text, short | Text input |
| Free text, long | Multi-line field with count if there is a limit |
| An action | Button, named with a verb |
| Several of many | Checkbox group, or tags with a search |

Rule: choose the control that shows the options and the current value at a glance. A slider with no marks hides the value; a stepper with 200 steps wastes the person's time.

## 9. Weak and strong controls

A toggle button (a single button whose label flips between "Start" and "Stop") is the weakest control: the label is ambiguous because it can mean the current state or the action. If you must use one, make the label the action and show state separately (an indicator beside it). Prefer a switch for state, or two clear buttons if actions differ.

For continuous values that are hard to hit with a pointer (volume, time scrubbing), a jog-style control that lets the person drag or spin and move with fine control is stronger than a short slider. On touch, allow a coarse drag and a fine drag (move the finger away to slow down) only if you tell people.

If the value has no range (an unbounded counter or position), use up and down controls with a visible current value, not a slider.

## 10. Custom controls and prefilled forms

A custom control can be your signature. Use it only where the standard control would be actively worse (a colour wheel for colours, a rotary for a dial). Replace a standard control only if the custom one: keeps keyboard operation, announces its value to assistive technology, and works at 44px.

Prefill forms from data the product already holds (location, last used value, account name). A prefilled field the person can accept with one action beats an empty one. Show where the value came from if it is not obvious, and let it be changed.

## 11. Affordance

- Do not break it: a thing that looks pressable must be pressable. A thing that is pressable should look pressable (shape, shadow, colour, underline).
- False affordance: a heading in link colour, a card that looks like a button but is not, a disabled control that looks active. Each wastes a tap and some trust.
- Disabled controls should say why (hint text or a tooltip reachable by keyboard).
- Keep hover-only hints for pointer users, and give touch users the same information another way.

## 12. Attention

Two kinds of attention:
- Stimulus-driven: movement, colour change, sound, a new item at the edge. Used for what the person must not miss.
- Goal-driven: the person is looking for something. The trigger should be findable by label and place, not by flashing.

Rule: use stimulus only for system-initiated, time-sensitive events. A permanent button should not animate to get noticed; people searching for it will find it by its place and label.

## 13. Recognisable shapes

Simple, familiar shapes are recognised fastest: circle, square, plus, arrow, bell, heart, magnifier. Give each trigger one distinctive feature (a colour, a corner, a notch) so it cannot be confused with its neighbours. Keep icons to one line weight and one size grid.

Rule: if the icon needs a label to be understood, show the label. Standard controls beat clever ones for common actions.

## 14. Order of noticeability

When several things compete, rank them from most to least noticeable and keep the order of the ranking equal to the order of importance:

1. Moving object
2. Colour or contrast change
3. Size and position (top left in left-to-right languages, centre)
4. Shape
5. Text
6. Invisible (revealed on hover, swipe or long press)

Put the primary trigger high on this list, the secondary one lower, and rare or risky ones at the invisible end. Do not hide a primary action at 6.

## 15. System-trigger types and voice

Manual triggers come in these input families: sensors (shake, tilt, proximity, camera), gestures (tap, double tap, swipe, long press, pinch), keys (shortcuts, hardware buttons), pointer (click, hover, drag), and voice.

Voice has three kinds of use:
| Kind | Example | Note |
|---|---|---|
| Command | "Mute" | Short fixed phrase, needs confirmation by sound or display |
| Query | "What is next on my list" | Needs a spoken or visible answer |
| Dictation | Speaking a note | Needs a visible stream of the text so mistakes can be fixed |

Voice always needs a visible or audible acknowledgement and a non-voice fallback.

## 16. Learnable, not top priority, can be disabled

- Learnable: a gesture or shortcut must be teachable in one line and one try. A hidden gesture needs a hint the first time, and a visible alternative always.
- Not high priority: hidden or fancy triggers (shake, long press) must never be the only path to anything important.
- Disable: any gesture that can fire by accident (shake, edge swipe, double tap) needs a setting to turn it off, and should not fire while the person is typing, scrolling or holding the device in a way that makes it likely.

## 17. Manual trigger forms

| Form | Use | Notes |
|---|---|---|
| Active control | The standard button, switch, field | Always visible, labelled |
| Hover preview | Shows the effect before commitment (a tooltip, a preview) | Never the only way to learn something; touch has no hover |
| Rollover | A control reveals extra actions on pointer entry | Provide focus and long-press equivalents |
| In-process | A control that appears while something runs (cancel, pause) | Put it where the start control was |
| Toggle | Two states on one control | Show state and action separately |
| Setting | Persistent preference | Lives in settings, linked from where it applies |

Indicators (a dot, a count, a highlighted state) sit next to or on the trigger they describe, never far away.

## 18. Labels and feedforward

Rule: tell people what will happen before they do it (feedforward), in the label or beside it.
- Short: one to three words for a button. A verb plus an object: "Save draft", "Send invite".
- Specific: "Delete 3 photos" beats "Delete".
- Consistent: the same word for the same action everywhere. Pick "Remove" or "Delete" and keep it.
- In the user's language: the word they would say, not the system's term.
- Test it: show the label alone to five people and ask what pressing it does.

For disabled or unusual triggers, add a short line of hint text. Do not use placeholder text as the only label.

## 19. System triggers: conditions

A system trigger fires when a condition is true. List the conditions:

| Condition | Example |
|---|---|
| Error | Connection lost: pause the upload and show retry |
| Location | Arriving home: offer to turn on the lamp |
| Incoming | A message arrives: badge and sound |
| Internal | A timer or battery level: warn at 10 percent |
| Another small interaction | Finishing setup triggers the first-use hint |
| Other people | A collaborator joins the document: show their cursor |

For each, write: the exact condition, how often it can fire, how it is silenced, and what happens if two fire together. A system trigger that cannot be silenced will be switched off along with everything else.

## 20. Manual management and manual override

If the system acts automatically, give the person a way to manage it (turn it off, change its sensitivity, see what it did) and a way to override a single action (undo, stop, "not now"). Rule: automation without an override feels like losing control. The override must be at least as easy to reach as the automation was to start.

## 21. Cost of a system trigger and its checklist

Every system trigger costs: interruptions, battery or data, and trust when wrong. Check:
- Frequency: how many times a day could it fire for the heaviest user?
- Known data: what must the product know to fire correctly, and does it know it reliably?
- Indicators: is there a visible sign that the automation is on?
- Error behaviour: what happens when data is missing or wrong (do nothing, ask, or fall back to manual)?

Default: when unsure, do nothing and offer the manual path.

## 22. Quick decision table

| Question | If yes | If no |
|---|---|---|
| Does the person know when to act? | Manual trigger | System trigger with override |
| Used many times a session? | Always visible | Menu or settings |
| Could an accidental fire cause harm? | Add friction or undo | Direct action |
| Must it work hands-free? | Voice or sensor, plus fallback | Pointer and touch |
| Is the need rare but urgent? | Strong stimulus, rare use | Quiet, findable by place |
