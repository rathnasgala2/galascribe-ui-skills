# Charts, activity rings, level indicators, gestures and keyboards (additions)

Contents: 1 Chart component rules. 2 Chart accessibility labels. 3 Activity rings. 4 Gauge and level indicator detail. 5 Gesture additions (visionOS, iOS, macOS touch). 6 Keyboard additions (system shortcut groups, game bindings, visionOS overlay).

This file extends content-status-inputs-haptics.md (in the apple-platform-ui skill) (progress, gauges, gestures, keyboard shortcuts) and patterns.md (in the apple-platform-ui skill) section 16 (when to chart at all). Read those first.

## 1. Chart component rules

Anatomy to name correctly in a spec: mark (the visual for one data value), series, plot area, scale (maps data to position, colour, height), axis, tick (reference point such as 0, 50%, 100%), grid line (extends a tick across the plot), label, accessibility label, title, subtitle, annotation, legend (explains colour or shape that is not position).

Choosing marks:
- Bar: compare categories, or parts of a whole. Over time, bars suit values that are sums (steps per day).
- Line: change over time. The slope shows the size of change and the trend.
- Point: show how two properties relate and expose outliers and clusters.
- Combine marks when it adds clarity (points on top of a line to flag single readings with the trend).

Axes:
- Fixed range when set limits mean something (battery 0 to 100 percent). Dynamic range when values vary widely and marks should fill the plot (a daily steps chart whose top bound follows the largest value).
- Lower bound depends on mark and task. Bars work best from zero so heights compare honestly. A heart-rate style chart from zero hides the real differences because they sit far from zero.
- Use familiar tick sequences (0, 5, 10). Odd sequences (1, 6, 11) cost the reader time even if they are regular.
- Grid line and label density follow the use. Interactive charts that let people inspect points need fewer grid lines and lighter labels so the data stays prominent.

Descriptions:
- Give the chart an information-rich title and subtitle that state its purpose and main message before the details (for example the expected rain in the next hour). This matters most for VoiceOver and for people with some cognitive disabilities.

Layout and hierarchy:
- Data is the most prominent element. Axes and descriptions support it.
- In a compact width, widen the plot area: keep vertical-axis labels short, put units in the title, put a long category name inside the plot area when it hides nothing.
- Align the chart's leading edge with neighbouring views. Put vertical grid line labels on their trailing side, or move the Y axis to the trailing side so tick labels do not stick out past the leading edge. If a label looks orphaned, anchor it with a tick.

Interaction:
- Let people explore (drag a vertical indicator along a line to read a value), but never hide critical information behind interaction.
- Marks are often too small for a finger or pointer. Expand the hit target to the whole plot area so people can scrub across it.
- For keyboard, Full Keyboard Access and Switch Control, the default order is a linear walk through every value. Give a logical path (along the X axis, not back and forth) through accessibility APIs, or let focus move among subsets of values for large data sets. Both help VoiceOver too.
- Help people notice changes in marks or axes. Animate the change, and also mark it another way, because VoiceOver users and people who disable animation would miss it.

Colour:
- Never use colour as the only difference between series or the only carrier of essential meaning. Add shape or pattern (blood pressure uses two different point shapes besides two colours).
- Add visible separation between adjacent colour areas (separators between stacked bar segments).

watchOS: avoid charts that need complex interaction. Show what is useful at a glance and keep deeper exploration for the iPhone version.

SwiftUI starting point (Swift Charts):
```swift
Chart(days) { d in
  BarMark(x: .value("Day", d.date, unit: .day), y: .value("Steps", d.steps))
}
.chartYScale(domain: 0...12000)          // fixed range when limits mean something
.accessibilityLabel("Steps, last 7 days")
.accessibilityChartDescriptor(descriptor) // audio graph summary
```
Web: an SVG or canvas chart needs a text title, a summary paragraph, a data table or per-mark `aria-label`s, `aria-hidden="true"` on visible tick text, and keyboard focus on marks (`tabindex="0"` with arrow-key movement along X).

## 2. Chart accessibility labels

Swift Charts gives a default Audio Graph and one accessibility element per mark or group. Add a title and a descriptive summary that VoiceOver speaks. Without Audio Graphs you must supply an overview: chart type (bar, line), what each axis represents, and the upper and lower axis bounds.

Unlike an image, a chart often needs a label per important or interactive element. Decide per purpose:
- Purpose is exact values (steps per day): label every bar.
- Purpose is shape of the whole (elevation along a cycling route): label summaries of stretches, not each moment.
- A tiny chart inside a button that opens a detailed one: one short label for the whole.

Label-writing rules:
1. Give context with the value (the date or place), and do not repeat what the overview or axis name already says. Put context first, then the detail.
2. No subjective words (rapidly, gradually, almost). Give the numbers and let people judge.
3. Avoid ambiguous formats and abbreviations: "June 6" over "6/6", "60 minutes" over "60m".
4. Describe what a series means, not what colour or style draws it.
5. Mention axes in the same order every time across the app (X first, for example).
6. Hide the visible axis and tick text from assistive technology, since labels and Audio Graphs carry the values.

## 3. Activity rings (Move, Exercise, Stand)

A fixed Apple graphic for three daily goals. watchOS always shows three rings. iOS shows one Move ring (an approximation from steps and workouts in other apps) when no Apple Watch is paired and all three when one is. History can mix both. Not on macOS, tvOS, visionOS.

Rules:
1. Show them only when relevant (health and fitness apps, especially ones that write to HealthKit; a workout metrics screen or a workout summary).
2. Use them only for Move, Exercise and Stand. Never for other data, never copy or tweak the look for other purposes, never show those three goals in another ring shape.
3. One person per element, with a label, photo or avatar that makes clear whose progress it is.
4. Keep the look identical everywhere: do not change ring colours (no filters, no opacity), always on a black background, enclose in a circle by setting the corner radius of the enclosing view (not a circular mask), keep black visible around the outer ring (a thin black stroke is allowed; no gradient, shadow or effect), scale so it does not look lost.
5. Adapt the surroundings to the rings, never the rings to the surroundings.
6. Labels or values tied to a ring use that ring's colour. The exact RGB values are in the live Activity rings page (they were not in the readable text).
7. Keep an outer margin at least as large as the gap between rings. Nothing may crop or cover it.
8. Separate any other ring-like element with padding, lines or labels, colour or scale.
9. Do not send notifications that repeat what the Activity app sends, and do not put the rings inside your notifications. Referring to progress in your own words is fine.
10. Never decorative (in labels or background art) and never branding (not in the app icon or marketing).

## 4. Gauge and level indicator detail

- Gauge anatomy: a circular or linear path maps the value to a point. Standard style puts an indicator at the value. Capacity style fills up to it. The accessory variant echoes watch complications and suits Lock Screen widgets.
- Labels: succinct text for the current value and both ends of the range. VoiceOver reads the visible ones.
- A gradient along the path can reinforce meaning (red to blue for hot to cold).
- macOS level indicator styles. Capacity continuous: translucent track with a solid bar. Capacity discrete: a row of equal separate segments, count equals total capacity, each segment fills fully or not at all (never half). Use continuous for large ranges because many discrete segments get too small. Default fill is green. Change colour at meaningful levels (very low, very high, past halfway), either for the whole indicator or with the tiered state showing several colours in one. Rating style is for ranking (see rating indicators in components-ctl-more.md (in the apple-platform-ui skill)). Relevance style is a rarely used shaded bar, for example search result relevance in a list.

## 5. Gesture additions

visionOS direct gestures (touch objects within reach): touch (select or activate), touch and hold (context menu), touch and drag (move), double touch (preview an object or file, select a word while editing), swipe (reveal actions, dismiss, scroll), two hands pinch and drag apart or together (zoom), two hands pinch and drag in a circle (rotate). Every standard component also accepts the direct version. Prefer indirect gestures for buttons and common UI. Keep direct and custom gestures for objects that invite close-up play.

visionOS custom gestures: need a Full Space and permission to read hands. Test comfort: raised arms tire, repeated similar motions strain joints. Offer a lower-effort alternative to complex multi-finger or two-hand gestures. Do not require a specific hand.

visionOS system overlays (visionOS 2 and later): looking at the palm opens Home and Control Center overlays, and those gestures are reserved. Do not anchor content to hands or wrists. Place hand-anchored game content away from the Home indicator. A rolling motion of hand, wrist and forearm is reserved, so avoid it in custom gestures. Overlays always draw above your content and your app cannot tell when they show, so test conflicts. Immersive apps in a Full Space may defer the overlay so a tap is needed first (apps built for visionOS 1 defer by default). The visionOS 1 look-up gesture remains as an accessibility setting.

iOS and iPadOS: allow simultaneous recognition of several gestures only when it helps. Non-game apps rarely need it. A game with a joystick and fire buttons does.

macOS touch: touch is secondary to keyboard and pointer, so keep layout and control size unchanged. Enlarge tap targets, not controls. Use standard controls (they size targets correctly and steppers, sliders and dials expand while touched). For small or dense controls offer a temporary touch-sized variant that stays briefly after the finger lifts. Support both touch and trackpad for custom gestures, adding modifier keys where needed. Keep gestures that already exist on iPhone, iPad or Mac trackpad and test against system gestures.

watchOS double tap (watchOS 11 and later): scrolls lists and scroll views and advances vertical tab views. You may set one toggle or button as the primary action of a view, widget or Live Activity in the Smart Stack. Double tap highlights the control and runs it. In notifications it runs the first nondestructive action. Pick the most common action (play or pause in media controls). Do not set a primary action in lists, scroll views or vertical tabs, because it conflicts with the scrolling behaviour.

The double tap gesture row in the standard table also covers: zoom in, zoom out if already zoomed, open an item on a touch Mac, and the primary action on Apple Watch Series 9 and later and Ultra 2 and later.

## 6. Keyboard additions

Terms: a keyboard shortcut is a primary key plus modifiers (Control, Option, Shift, Command). In a game it is a key binding, often a single key. Games should let people remap bindings and still honour Command-Q. Physical keyboards connect to every device except Apple Watch, and people may prefer one for long text.

Full Keyboard Access is on in Accessibility settings (test there). Control-F1 toggles it on a Mac.

System shortcut groups to leave alone (selected, beyond the table in content-status-inputs-haptics.md (in the apple-platform-ui skill)):
- Focus movement: Control-F2 menu bar, Control-F3 Dock, Control-F4 active window (Control-Shift-F4 previous), Control-F5 toolbar, Control-F6 next panel (with Shift previous), Control-F7 temporarily change keyboard access mode. Control-Tab and Control-Shift-Tab move between groups of controls or tables. Control with an arrow moves focus between cells.
- Text selection: Shift-Arrow extends one character or line. Option-Shift-Arrow extends by word or paragraph. Shift-Command-Arrow extends to the line or document edge.
- Windows: Command-Grave and Shift-Command-Grave cycle windows of the front app. Option-Command-W closes all windows of the app. Option-Command-M minimises all. Command-H hides the app, Option-Command-H hides others.
- Formatting: Command-[ left align, Command-] right align, Command-| centre, Command-Hyphen shrinks and Shift-Command-Equal enlarges the selection, Option-Command-C and Option-Command-V copy and apply style, Shift-Command-V paste as.
- Capture and display: Shift-Command-3 and 4 screenshots (Control adds Clipboard), Option-Command-8 zoom, Control-Option-Command-8 invert colours.
- Search and inspect: Command-F find, Option-Command-F jump to search field, Command-E use selection for find, Command-J scroll to selection, Option-Command-I inspector, Command-I Info window (in text apps it means italic).
- Input source: Control-Space toggles last and current input source, Control-Option-Space next source.

Custom shortcut details:
- Modifier roles: Command is the main modifier, Shift a complement to a related shortcut, Option sparingly for rare power features, avoid Control.
- Some languages need modifiers to type characters (Option-5 gives a brace on a French keyboard). Command is usually safe. If you must use another modifier, use it only with letters.
- Convention beyond shortcuts: Command-drag moves items as a group, Shift while drag-resizing locks aspect ratio, holding an arrow key nudges by the smallest app unit until released.
- The system localises and mirrors shortcut keys for you.

iPadOS: keyboard navigation exists in text fields, text views and sidebars, with APIs for collection and custom views. Do not extend it to buttons, segmented controls and switches, which Full Keyboard Access already covers, along with drag and drop.

visionOS: shortcuts show in a Command-hold panel with all categories (File, Edit, View) in one view, listing only commands that have shortcuts, as a flat list. Titles must read well alone. A virtual keyboard overlay with completion appears when a physical keyboard connects.
