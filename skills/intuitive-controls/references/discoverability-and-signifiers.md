# Discoverability, affordances, signifiers, mapping, feedforward

Contents
1. Discoverability and understanding
2. Affordances, perceived affordances, anti-affordances
3. Signifiers: deliberate, accidental, missing, false
4. Signifier toolkit for web and app
5. Hidden gestures and hover-only controls
6. Mapping and natural mapping
7. Labels as signifiers
8. Feedforward
9. Conventions as signifiers
10. Diagnosis table
11. Before and after examples
12. Mapping patterns, scales, switch layouts, social cues, sound

## 1. Discoverability and understanding

A good control passes two tests.
- Discoverability: a first-time person can work out which actions exist and where to do them.
- Understanding: they can work out what the action means, what it will change, and how to use it.

Discoverability fails when the action is hidden (inside a menu, behind a gesture, behind hover). Understanding fails when the action is visible but its meaning is unclear (an icon with no label, a verb that could mean two things).

Rules:
- Make the actions needed in the first minute visible without any interaction.
- Make secondary actions findable in one predictable place, with a visible entry point (a labelled "More" or a kebab with a tooltip and an accessible name).
- Never make a function reachable only by a gesture, shortcut, right click, long press, or hover. Add these as accelerators over a visible route.
- When people cannot find a feature, first check whether the cue is missing. Do not first reach for a tour or a tooltip.
- Do not hide a control to make a screen look cleaner. A control that is visible but quiet (a text button, a muted icon with a label) costs a little looks. A control hidden behind a gesture or menu costs discoverability, and discoverability is the larger loss. Hide only what people rarely need.
- A tour or help overlay is a repair for a signifier gap. Use it only after the cue is fixed, and keep it short and skippable.

Test: show the screen to someone for five seconds. Ask them to list what they can do. Any key action missing from the list is a discoverability failure.

## 2. Affordances, perceived affordances, anti-affordances

Affordance: a relationship between an element and a person, describing what the person could do with it. A button can be pressed. A text field accepts typing. A slider can be dragged.

Perceived affordance: what the person thinks they can do, from what they see. On screens, this is the one that matters, because nearly anything can be clicked, but only some things look clickable.

Real versus perceived:
| Real action available | Looks available | Result | Fix |
|---|---|---|---|
| Yes | Yes | Works | Keep |
| Yes | No | Hidden feature, never used | Add a signifier |
| No | Yes | False affordance, frustration, distrust | Remove the look or enable the action |
| No | No | Fine | Keep |

Anti-affordance: an element that prevents or blocks an action on purpose. Examples: a disabled button, a read-only field, a locked row, a child-safe confirmation that needs two steps, a lock on a published version. Use them deliberately. A hidden anti-affordance that is not explained looks like a bug.

Rules for anti-affordances:
- Say why: "Locked while Ana is editing" next to the control.
- Say how to unlock if there is a way: "Ask an admin to change this".
- Use `aria-disabled="true"` with a visible reason when the control must stay focusable so keyboard and screen-reader users can reach the explanation. Native `disabled` removes it from the tab order.
- Prefer leaving a control enabled and explaining the failure on press, when the reason depends on many fields (a long form). A dead submit button with nothing to say hides the problem. Choose by this rule: disable when one visible cause explains it; leave enabled and validate on press when many causes could apply.

## 3. Signifiers

A signifier is any perceivable mark or sound that communicates where an action is possible and how to do it. Affordance is possibility. Signifier is the cue to it.

Kinds:
- Deliberate signifier: designed on purpose. A button shape, a label "Add item", a drag grip, a caret on a menu, a blinking caret in a field.
- Accidental signifier: a cue that arises from the design without being planned, and that people use. Examples: the worn look of a list that is long and scrolled (shows scrolling works), a cut-off row at the fold (shows more content), an empty template area, a visible scrollbar.
- Missing signifier: the action exists, no cue. Fix by adding one.
- False signifier: a cue promising an action that does not exist. Fix by removing it. Examples: a heading with link colour, a row with a hover highlight that does nothing, a number that looks like a stepper.
- Social signifier: others' use shows how to use it. Counts, "3 people viewing", a cursor of a teammate, a filled sample entry. Use when guidance would otherwise need words.

Use accidental signifiers well: a card carousel with the next card half visible signals that it scrolls. Cutting content cleanly at the edge removes that signal, so only do it if you add another one.

## 4. Signifier toolkit for web and app

| Job | Signifier | Workable default or value |
|---|---|---|
| Show clickable | Fill or outline, text colour distinct from body, underline for inline links | Underline links in running text. Pointer cursor on web. |
| Show primary vs secondary | One filled button per view, others outline or text | One primary per section |
| Show focus | A visible ring | 2 px outline, offset 2 px, 3:1 contrast against its surroundings |
| Show hover and pressed | Colour step or elevation change | Hover at 100 ms, pressed immediate |
| Show text entry | Visible box or underline, label above | Label always visible |
| Show menu | Caret or label such as "More" | Accessible name always set |
| Show drag | Grip (six dots), cursor change to grab, lift on pick up | Grip at the left of a row |
| Show resize | Corner mark or edge handle, cursor change | Hit area of at least 12 px on the edge |
| Show scroll | Partially visible next item, scrollbar, fade at the edge | Peek of 10 to 20 percent |
| Show expandable | Chevron rotating on open, label "Show 4 more" | Chevron points right closed, down open |
| Show selected | Fill plus check or border, not colour alone | Add an icon or bold weight |
| Show disabled | Reduced contrast plus reason | The reason is visible text |
| Show required | "(required)" or a mark explained once | Mark optional instead if most are required |
| Show external or destructive | Icon for external link, red for danger plus a verb in the label | Red alone is not enough |
| Show unsaved | Dot in the title, "Unsaved changes" text | Changes immediately when a field is edited |

Accessible names count as signifiers for part of your audience. Every control has a name that matches its visible label (the visible text should be contained in the accessible name).

## 5. Hidden gestures and hover-only controls

- Swipe to delete, long press, pull to refresh, pinch, double tap, drag to reorder: none of these show themselves. Pair each with a visible control (Delete in an overflow menu, a Reorder handle, a Refresh button for desktop) or a first-run hint attached to the object, not a modal.
- Hover reveals row actions on desktop and does not exist on touch. Show the actions at all times on touch layouts, or show a "..." button at all times. On desktop, if you reveal on hover, also reveal on focus so keyboard users find them.
- Tooltips are not a signifier for a missing label. They are available after hover, they do not exist on touch, and they come too late. Use them to add detail on an icon that already has a visible meaning.
- Placeholder text disappears on input and has low contrast. It is not a label.
- Long press and right click are accelerators only.
- Swipe actions: show them with a one-time peek animation or a visible partially revealed action when the list first appears, and provide the same action in the item detail screen.

## 6. Mapping and natural mapping

Mapping is the relationship between a control and its effect. Natural mapping uses spatial or conceptual analogy so the relationship is obvious.

Levels of mapping, best to worst:
1. Direct manipulation: the control is the thing (drag the item, edit the text in place, drag a handle on the crop box).
2. Spatial analogy: the control layout mirrors the object layout (a 3-by-3 grid of position buttons laid out as a grid, a timeline control under the timeline, a volume control that goes up for more).
3. Proximity: the control sits beside the thing it affects (row actions at the end of the row, a section's settings in the section header).
4. Order analogy: control order matches the order of items or steps (tabs in the order of the process).
5. Verbal mapping: a clear label ties control to effect ("Archive this project"). Weakest, needs reading.

Rules:
- Prefer the highest level available that fits.
- When a control affects many things, put it at the level of the group header and say the scope: "Apply to all 12 selected".
- When one set of controls drives many targets (a global theme), show the preview at the point of control so the mapping is seen.
- Keep direction consistent: increase goes up or right, decrease down or left. In right-to-left locales mirror horizontal order and keep vertical.
- Do not put a control for item A inside the visual block of item B. Check by covering the labels: is it still clear what each control affects?
- Group-and-align for many to many (a matrix): row and column headers stay visible while scrolling (sticky), the cell shows its row and column on focus.
- Link a control to its output with an immediate change, not just on submit. A slider whose value changes only after "Apply" has a delayed mapping. Show a live preview.
- A confirm button must sit with the form it confirms, not across the page.

Test (cover test): hide all text labels. Can a person still guess which control affects which thing? If not, improve placement and order.

## 7. Labels as signifiers

- Action buttons: verb plus object, in sentence case: "Add member", "Send invoice", "Save draft".
- Name the result, not the mechanism: "Download report", not "Export".
- Match the label to the confirmation title and the success message: same verb throughout. A button "Remove", a dialog "Delete project?" and a toast "Archived" describe three different actions to the reader.
- Pairs must be exact opposites: "Turn on" and "Turn off", "Show" and "Hide", not "Enable" and "Stop".
- A toggle label states the setting; the state is shown separately ("Email alerts" with "On"). A button whose label is the state ("On") is ambiguous: is it on, or does it turn on?
- Avoid "Yes", "No", "OK" as answers to a question that is not on screen right now. Prefer the verb, "Delete" and "Keep".
- Label icons that are not universal. Universal enough: search, close, home, trash, add, settings (gear), share on its own platform. Not universal: cloud with arrow, diamond, hexagon, a stack of layers.
- Do not put two different meanings on one icon in one product.

## 8. Feedforward

Feedforward answers "what will happen if I do this?" before the person acts. It helps both stages of execution: specifying and performing.

Techniques:
| Technique | Example |
|---|---|
| Result in the label | "Pay 49.00 USD", "Send to 240 subscribers" |
| Preview before commit | Live preview of a theme, image crop box, rendered email preview |
| Count and scope | "Deletes 3 pages and 12 comments" |
| Hover or focus preview | Hovering a template shows a thumbnail |
| Dry run | "Show what will change" listing items without applying them |
| Constraint visible | Allowed file types and sizes next to the upload area |
| Format example | "DD/MM/YYYY, for example 07/03/2026" |
| Cost, side effects and reversibility | "This sends an email now and cannot be recalled" |
| Ghost state | Faint drop target or insertion line during drag |
| Time estimate | "About 2 minutes" before an import |

Rules:
- The more costly or irreversible, the more concrete the feedforward. State numbers, names and consequences.
- Put feedforward at the control, not on a separate help page.
- Keep the feedforward true. If the preview differs from the result, it is a false signifier and does harm.
- A confirmation dialog is feedforward at its weakest, since it comes after the person has already decided. Use richer feedforward earlier.

## 9. Conventions as signifiers

Conventions let a cue work with no explanation, since the person already knows it. Treat them as shared signifiers.
- Placement: logo to home, search in the header, account top-right, primary action bottom-right of a dialog (platform dependent: follow the platform), back at the top-left on mobile.
- Appearance: blue underlined text is a link, a trash can means delete, a gear means settings, a magnifier means search, a red outline means error, a green check means success.
- Behaviour: `Esc` closes, `Enter` submits, `Tab` moves in reading order, click outside a popover closes it, a switch acts at once while a checkbox waits for a submit.
- Breaking a convention is a cost paid by every user at every visit. See references/process-complexity-and-standards.md for when it is worth it.

Switch versus checkbox: a switch implies immediate effect, with no save needed. A checkbox implies a choice that takes effect when the form is submitted. Mixing them misleads. If a switch needs a save button, replace it with a checkbox or radio.

## 10. Diagnosis table

| Symptom reported | Likely cause | First fix |
|---|---|---|
| "Users do not see the feature" | Missing signifier or hidden behind gesture or hover | Make visible, add label |
| "Users click the heading and nothing happens" | False signifier | Remove link styling or make it clickable |
| "Users click the wrong control" | Poor mapping, controls far from effect | Move beside effect, rename |
| "Users press OK and are surprised" | Vague label, no feedforward | Verb label, state the result |
| "Users try to tap the disabled button repeatedly" | Anti-affordance without reason | Show the reason or allow press and explain |
| "Mobile users never use swipe" | Gesture without cue | Add a cue and a visible alternative |
| "Users miss the save button" | Far from the form, weak style | Move to form end, make primary |
| "Users think the toggle is on when it is off" | Unclear state, colour only | Add On or Off text and shape change |
| "Users enter the wrong format" | No example or constraint | Add example, mask or input type |
| "People ask what an icon means" | Non-universal icon | Add a text label |

## 11. Before and after examples

Hidden hover actions.
```html
<!-- Before: actions appear only on hover; touch and keyboard users never see them -->
<li class="row">Invoice 104 <span class="actions">Edit Delete</span></li>
<style>.actions{display:none}.row:hover .actions{display:inline}</style>
```
```html
<!-- After: one visible menu button on every device, hover not required -->
<li class="row">
  Invoice 104
  <button type="button" aria-haspopup="menu" aria-label="Actions for invoice 104">
    <svg aria-hidden="true"><!-- three dots --></svg>
  </button>
</li>
```

Mapped label and feedforward.
Before: button "Submit" at the page footer of a 3-step form.
After: button "Send invoice to Acme Ltd (1,200.00 USD)" in the review step, directly under the summary table.

Toggle clarity.
```html
<!-- Before: label and colour only -->
<label><input type="checkbox" role="switch"> Alerts</label>

<!-- After: name, state text, effect line; state not colour-only -->
<label for="al">Email alerts</label>
<input id="al" type="checkbox" role="switch" aria-describedby="al-d">
<span aria-hidden="true" class="state">On</span>
<p id="al-d">We email you when a deploy fails. Takes effect now.</p>
```

SwiftUI: visible destructive role plus labelled action.
```swift
Button(role: .destructive) { remove(item) } label: {
    Label("Remove item", systemImage: "trash")
}
```
Use `swipeActions` as an accelerator only, and keep the same action in a visible menu.

## 12. Mapping patterns, scales, switch layouts, social cues, sound

### Three ways to build a natural mapping
1. Spatial likeness: the control layout copies the layout of what it affects. A room-plan of lights where each switch sits where the light is; a display-arrangement screen where monitor tiles sit as the monitors do; a seat picker drawn as the room. Test: could a stranger point at the control for the far-left item without a label?
2. Metaphor likeness: use a widely shared image. More is up, right or bigger; a fuller bar is more; checked means yes; green go, red stop. Metaphors depend on culture, so check them where your audience varies and never rely on colour alone.
3. Behaviour likeness: the system answers the way the action would act on a real thing. Rotate a map by twisting two fingers; wake a watch by lifting the wrist. The best version needs no learned command. For any gesture you add, ask what real action it copies. If none, expect it to go unused.

### Same-side compatibility
A response is faster and has fewer errors when the stimulus and the response are on the same side, and slower when they are crossed. Apply it:
- A message on the left is answered by a control on the left, not mirrored.
- Never number a key or button so that pressing the 1 enters a different digit.
- Do not reverse the direction of a slider or scroll for effect. If you must reverse (an inverted axis), label the axis and the direction.
- Paired controls (previous and next, back and forward) follow reading direction and mirror in right-to-left locales.

### Scales that map to "more"
- Additive scales (volume, brightness, size, quantity, price) have a natural "more" end. Put more at the top or right, grow the control's fill, and keep the direction the same on every control.
- Substitutive scales (colour, language, category, location) have no natural "more". Do not map them to a slider. Use a labelled set of choices, with the current one shown.
- Do not use a dimension that implies order for a choice with none (a gradient bar for "type of report").

### When controls are fewer than functions
If one control does several jobs, the mapping becomes arbitrary and people memorise. Respond:
- Give each frequent function its own visible control.
- When you must share a control, show which function it is in at the control (a label that changes) and make the change part of the press (a short press and a long press must never do unrelated things).
- Prefer a menu or command search to a hidden gesture set.

### Laying out a bank of switches or settings
- Group related controls and separate groups with space or a rule.
- Order them like the things they affect (top to bottom as the items appear on the page or as the steps run).
- Make controls for different jobs look different (shape, size, icon) so a hand cannot grab the wrong one in a hurry.
- Put the result beside the control (a live preview, a changed value), so the mapping is confirmed by use.
- Where many controls affect one area, name the area in the group heading.

### Social signifiers and absence
- People use traces of others to learn how a thing is used: a worn path, a popular item, a cursor of a colleague, a count of recent readers, a filled example. Use them when words would be long: "Most teams pick 30 days", an avatar stack on a shared page, last edited by.
- A missing trace is also information. An empty list, no activity, no view count tell the person nothing happened. Say so in words ("No one has viewed this yet") so a missing cue is not misread as a fault.
- Digital goods lose the traces physical ones carry (how far through a book, which pages are worn). Add deliberate ones: a progress marker, unread dots, a "recently opened" list, edit and view marks on shared documents.
- Cues are unreliable to a degree. Treat popularity and activity as hints, and confirm with the real state before a costly action.

### Sound as a signifier
- A short sound can show that a press was received, that a state changed, or that attention is needed. A sound is a signifier only if the person can tell what it means.
- Use few, distinct sounds with distinct meanings (success, error, attention). Never one beep for everything.
- Keep sound optional, never the only signal, and respect mute. Pair with a visible cue.
