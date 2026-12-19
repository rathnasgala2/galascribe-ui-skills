# Components: content and status; inputs; haptics

Contents
Content: 1 Lists and tables, 2 Collections, 3 Scroll views and scroll edge effects, 4 Labels
Status: 5 Progress indicators, 6 Gauges (and level indicators)
Inputs: 7 Touch gestures and their standard meanings, 8 Custom gestures, 9 Pointer, 10 Keyboard shortcuts, 11 Focus, 12 Apple Pencil (brief)
13 Haptics
14 Gesture and spring animation (boundary)

Read from Apple's Human Interface Guidelines in December 2026. Activity rings, chart component rules, extra gesture, level indicator and keyboard shortcut detail are in components-status-charts-rings-keys.md (in the apple-system-features skill). When to chart at all is in patterns.md.

## 1. Lists and tables

When to use: text-led content in rows, hierarchies, grouped data, multicolumn data on Mac.
When not: many images or very different item sizes (use a collection).

Rules:
1. Short row text, minimal wrapping. If each item is long, list titles and show content in a detail view.
2. Clipping: a middle ellipsis keeps both start and end of identifiers.
3. Selection feedback depends on purpose: navigation lists keep the selected row highlighted (shows the path), option lists flash briefly then show a checkmark.
4. Let people edit and reorder where it makes sense. iOS and iPadOS need an edit mode before selecting rows.
5. Column headings: nouns or short noun phrases in title case, no ending punctuation. A single-column table without a heading needs a label or header.
6. Styles: grouped (headers, footers and space) on iOS and iPadOS, elliptical on watchOS, bordered with alternating rows on macOS. Pick a row style (leading image, label, accessories).
7. iOS, iPadOS, visionOS: an info button reveals more detail about a row. A disclosure indicator drills in. Do not mix the two jobs. Avoid an alphabetical index in rows that have trailing controls such as disclosure indicators, since both sit on the trailing side.
8. macOS: click header to sort, click again to reverse. Resizable columns. Alternating row colours for wide tables. Outline view (disclosure triangles) for hierarchies.
9. tvOS: rows grow and round their corners on focus: do not mask images yourself.
10. watchOS: keep lists short or show the most relevant plus a way to see more. Short detail views allow vertical page swipes between them.

SwiftUI:
```swift
List(selection: $selection) {
    Section("Today") {
        ForEach(items) { item in
            NavigationLink(value: item) {
                HStack { Image(systemName: item.icon).frame(width: 28); VStack(alignment: .leading) { Text(item.title); Text(item.subtitle).font(.subheadline).foregroundStyle(.secondary) } }
            }
            .swipeActions(edge: .trailing) { Button("Delete", role: .destructive) { delete(item) } }
        }.onMove(perform: move)
    }
}
.listStyle(.insetGrouped)
// macOS: Table(rows) { TableColumn("Name", value: \.name); TableColumn("Size") { Text($0.size, format: .byteCount(style: .file)) } }
```
Web:
```html
<ul class="list" role="list"><li><a href="/o/1"><span class="title">Order 1042</span><span class="sub">Shipped</span><span class="chev" aria-hidden="true">›</span></a></li></ul>
<table> <caption>Orders</caption><thead><tr><th scope="col" aria-sort="ascending"><button>Name</button></th>...</tr></thead>...</table>
```
```css
.list a { display: grid; grid-template-columns: 1fr auto; min-block-size: 44px; padding: 8px 16px; }
.list li + li { border-block-start: 1px solid light-dark(#0002, #fff2); }
.title { font: 17px/22px system-ui; } .sub { font: 15px/20px system-ui; color: GrayText; }
```
Swipe actions on the web need a visible alternative (menu button on the row).

## 2. Collections

When to use: image-led content that should flow in a grid or a row (photos, albums, products).
When not: text lists (use a table).

Rules: use the standard row or grid, not a clever layout. Make selecting an item easy, with enough padding for focus and hover effects. Defaults: tap to select, touch and hold to edit, swipe to scroll, add more only if needed. Animate inserts, deletes and reorders. iOS and iPadOS: avoid changing layout while someone is using it unless they asked. Not on watchOS.

SwiftUI: `LazyVGrid(columns: [GridItem(.adaptive(minimum: 120), spacing: 12)], spacing: 12) { ForEach(photos) { PhotoCell($0) } }`.
Web: `display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px;` Use `aspect-ratio`, lazy-load images (`loading="lazy"`), give items focus styles.

## 3. Scroll views

Rules:
1. Support default scroll gestures, keyboard scrolling and elastic indicators. Do not hijack scrolling.
2. Make scrollability obvious: show part of the next item at the edge.
3. Do not nest scroll views with the same direction. Horizontal inside vertical is fine.
4. Page-by-page scrolling is fine for fixed chunks. Overlap pages by a line or row to keep context. Show a page control; then hide the scroll indicator on the same axis.
5. Auto-scroll only when the relevant content is out of view (a search match, an insertion point, selection extended by the pointer), and only as much as needed.
6. If zoom is allowed, set sensible minimum and maximum scale.
7. Scroll edge effects (iOS, iPadOS, macOS): only when a scroll view sits behind floating controls. One per view. Prefer automatic. Hard or soft styles need testing. They are not decorative overlays.
8. macOS: scroll indicator is a scroll bar. Small or mini bars in panels. tvOS: the system scrolls to keep focus visible. visionOS: fixed small indicator at the trailing or bottom edge, jog bar behaviour, and Look to Scroll for reading and browsing views (not for dense controls, remove parallax effects first). watchOS: vertical content with the Digital Crown, tab views as pages with a page indicator, one screen height per page when possible.

SwiftUI: `ScrollView(.horizontal, showsIndicators: false) { LazyHStack { ... } }.scrollTargetBehavior(.viewAligned)`, with `.scrollTargetLayout()` on the stack; `.scrollEdgeEffectStyle(.soft, for: .top)` (iOS 26); `.refreshable { await reload() }`.
Web:
```css
.rail { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; padding-inline: 16px; scroll-padding-inline: 16px; }
.rail > * { flex: 0 0 82%; scroll-snap-align: start; }   /* 82% shows a peek of the next card, workable default */
```
Avoid `overflow: hidden` on body unless a modal is open. Use `-webkit-overflow-scrolling` only for old iOS. Never disable pull-to-refresh unless you replace it.

## 4. Labels

Uneditable text. A small amount only. For editable small text use a text field, for large text a text view.
Rules: system fonts and text styles. System label colours show importance: label (primary), secondary label (subheading, supplement), tertiary (unavailable items), quaternary (watermark). Make text selectable when users may copy it (an error, a location, an IP address). watchOS date and timer components update automatically and fit their space.

SwiftUI: `Label("Inbox", systemImage: "tray")`, `Text(date, style: .relative)`, `Text(msg).textSelection(.enabled)`.
Web: semantic text elements, `user-select: text` for copyable values, `font: -apple-system-body` where supported.

## 5. Progress indicators

Two kinds: determinate (bar or circle that fills, known duration) and indeterminate (spinner; also a bar on macOS). They are temporary.

Rules:
1. Prefer determinate. It lets people decide to wait, retry later, or give up.
2. Report accurately. Even out the pace. 90 percent in five seconds then ten percent in five minutes looks deceptive.
3. Keep it moving. A still indicator reads as a freeze. If work stalls, explain and offer a way out.
4. Switch indeterminate to determinate when you can. Never switch from the circular spinner to a bar.
5. Optional short description of the task. Avoid vague words like "loading" and "authenticating".
6. Put it in a consistent place.
7. Let people cancel when stopping is safe. Add Pause when stopping loses progress. If cancelling loses progress, confirm with an alert that also offers to resume.
8. iOS and iPadOS: refresh control (pull down on a list). Refresh automatically too, and only add a title that adds information (last updated time), not instructions. A button can show an inline activity indicator.
9. macOS: spinner for background work or tight spaces, near the control, unlabeled. watchOS: white by default, tint allowed, avoid when possible.

SwiftUI:
```swift
ProgressView(value: done, total: total) { Text("Exporting") } currentValueLabel: { Text(done / total, format: .percent) }
ProgressView().controlSize(.small)                       // indeterminate spinner
List { ... }.refreshable { await model.reload() }
```
Web:
```html
<progress value="42" max="100" aria-label="Exporting"></progress>
<div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" aria-valuetext="42 percent, about 20 seconds left"></div>
<div role="status" aria-live="polite">Exporting, 42 percent</div>
```
For a spinner use CSS `animation: spin 1s linear infinite` and a `prefers-reduced-motion` alternative (a static "Working..." label).

## 6. Gauges and level indicators

A gauge shows a value inside a range and gives context for the range. Circular or linear. Standard style uses an indicator at the value; capacity style fills up to it. An accessory variant matches watch complications and Lock Screen widgets.

Rules: succinct labels for the current value and both endpoints (VoiceOver reads them). A gradient on the path can show meaning (cold to hot). macOS also has level indicators: capacity (discrete or continuous; continuous for large ranges; change fill colour at meaningful levels), rating, relevance. Not on tvOS.

SwiftUI: `Gauge(value: temp, in: 0...40) { Text("Temp") } currentValueLabel: { Text("\(Int(temp))") } minimumValueLabel: { Text("0") } maximumValueLabel: { Text("40") }.gaugeStyle(.accessoryCircular)`.
Web: `<meter min="0" max="40" low="10" high="30" optimum="20" value="23">` with an `aria-label` and visible endpoint labels.

## 7. Touch gestures and their standard meanings

| Gesture | Standard meaning |
|---|---|
| Tap | Activate a control, select an item |
| Swipe | Reveal actions and controls, dismiss views, scroll |
| Drag | Move a UI element |
| Touch and hold (or pinch and hold on visionOS) | Reveal more controls or functions (context menu) |
| Double tap | Zoom in, zoom out if zoomed, open an item on a touch Mac, primary action on newer Apple Watch |
| Pinch (zoom) | Zoom a view or magnify content |
| Rotate | Rotate a selected item |

iOS and iPadOS extras: three-finger swipe left undo, right redo; three-finger pinch in copy, out paste; four-finger swipe (iPad) switches apps; shake undoes or redoes.

Mac trackpad versus touch display: select (primary click or tap), open (double click or double tap), scroll (two-finger slide or one-finger slide), zoom (pinch), rotate, context menu (secondary click or touch and hold), drag (click and drag or touch and hold then drag).

Rules:
1. Offer more than one way to do a task. Not everyone can use a given gesture.
2. Keep standard meanings. Do not make tap or swipe do something unique to your app, and do not invent a new gesture for something standard like scrolling.
3. Respond immediately and show progress. Feedback during the gesture tells people the extent needed.
4. If a gesture is unavailable, say so (a locked object, a disabled button looks different).
5. Never rely on a gesture alone for core actions. Pair a swipe-to-dismiss with a button.
6. Shortcut gestures add to standard ones. A swipe-back edge gesture exists beside a Back button.
7. Do not conflict with system gestures (edge swipes, the visionOS palm-up overlay gestures).
8. macOS with touch: keep control sizes the same, enlarge hit regions, show a larger temporary variant for tiny controls on touch, provide touch equivalents for hover-only features, never make touch the only route.
9. visionOS: indirect gestures (look and pinch) for UI, direct (touch) for near objects and rarely, since arms tire. Support tap everywhere. No required body positions.
10. watchOS double tap: scrolls lists and advances vertical tabs. You can set a primary action (play or pause). Do not set one in views with lists, scroll views or vertical tabs.

Web: use Pointer Events, not mouse events. `touch-action: manipulation` removes the tap delay and double-tap zoom on controls. Do not intercept the left-edge swipe (back in Safari). Never block text selection or pinch zoom on content.

## 8. Custom gestures

Only for specialised, frequent tasks (drawing, games). Make them discoverable, easy to perform, distinct from other gestures, and never the only way. Teach them in the moment. If the gesture is hard to describe in plain words and a picture, people will find it hard to learn. visionOS: custom hand gestures need a Full Space and permission, avoid hand-specific and complex two-hand gestures, keep them comfortable, do not use a rolling wrist motion (reserved for system overlays).

## 9. Pointer

General: be consistent for mouse and trackpad. Do not redefine system trackpad gestures. Same behaviour across gesture, eyes, pointer and keyboard. Let the pointer reveal and hide auto-hiding controls. Modifier keys act the same everywhere.

iPadOS: the pointer morphs into the element it targets. Effects: highlight (a Liquid Glass shape between pointer and control, for groups of controls inside a glass container), lift (standalone glass controls or small opaque elements), hover (large elements, custom scale, tint and shadow). Prefer system pointer styles for buttons and text areas. Add padding to make hit regions comfortable and contiguous. Do not add gratuitous effects. Do not put instructional text on a pointer. Allow multiple selection where it fits. Treat pointer and finger the same unless the difference helps.

macOS pointers by meaning: arrow (default), pointing hand (link), I-beam (text), cross (precise selection), open and closed hand (draggable), context menu, drag copy, drag link, disappearing item, operation not allowed, resize variants (for window edges, corners, dividers), zoom in and out.

Web:
```css
a, button, summary, [role="button"] { cursor: pointer; }      /* pointer on interactive things only */
.draggable { cursor: grab; } .draggable:active { cursor: grabbing; }
.splitter { cursor: col-resize; }
@media (hover: hover) and (pointer: fine) { .row:hover { background: light-dark(#0000000d, #ffffff14); } }
```
Hover must never be the only way to reveal a control. On touch show it by default.

## 10. Keyboard shortcuts

Support Full Keyboard Access (iOS, iPadOS, macOS, visionOS). On iPadOS do not add keyboard navigation to ordinary controls beyond the system's: Full Keyboard Access handles them. Keyboards work on every platform except watchOS.

Rules:
1. Respect standard shortcuts. Do not repurpose them unless the action has no meaning in your app (Command-I italic unused in a non-text app).
2. Custom shortcuts only for the most frequent app-specific commands.
3. Command is the main modifier. Shift a related second. Option for rare power features. Avoid Control (the system uses it).
4. List modifiers in this order: Control, Option, Shift, Command.
5. Do not add Shift to a shortcut that uses the upper character of a key. The shortcut for Help is Command-Question mark, not Shift-Command-Slash.
6. Avoid making a shortcut by adding a modifier to an unrelated existing one (Shift-Command-Z must stay redo).
7. Avoid characters that need modifiers on other keyboards. Let the system localise and mirror shortcuts.
8. Show shortcuts in the menu bar menus. visionOS shows an overlay with all shortcuts when Command is held: give each a descriptive title because no submenu context shows.

Standard shortcuts you must not repurpose (selected from Apple's table):
| Keys | Action |
|---|---|
| Command-C, X, V | Copy, cut, paste |
| Command-Z, Shift-Command-Z | Undo, redo |
| Command-A | Select all |
| Command-F, G, Shift-Command-G | Find, find next, find previous |
| Command-N, O, S, P, W, Q | New, open, save, print, close window, quit |
| Command-Comma | Open app settings |
| Command-Question mark | Help |
| Command-Period, Esc | Cancel |
| Command-B, I, U | Bold, italic, underline |
| Command-H, M | Hide, minimise |
| Command-Tab, Command-Grave | Switch app, switch window |
| Control-Command-F | Full screen |
| Tab, Shift-Tab | Move focus forward, backward |

SwiftUI: `Button("New Folder") { }.keyboardShortcut("n", modifiers: [.command, .shift])`; menu commands via `.commands { CommandGroup(after: .newItem) { ... } }`.
Web:
```js
addEventListener('keydown', e => {
  const mod = e.metaKey || e.ctrlKey;               // Command on Mac, Control elsewhere
  if (mod && e.key === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') closeTopLayer();
});
```
Do not hijack browser shortcuts (Command-L, T, W, R). Show hints in menu items and tooltips.

## 11. Focus

Focus drives navigation on tvOS, and on iPadOS and visionOS with a keyboard or controller. Hover (not focus) shows eye targeting on visionOS.
Rules: use system focus effects, never move focus without a person's action, follow platform conventions, and show focus by an appearance consistent with the platform. A focus ring for text and search fields, a highlight in lists and collections. iPadOS: Tab moves between focus groups (sidebar, grids), arrow keys move inside a group. Halo effect is the focus ring; a highlighted accent-colour text is an appearance, not an effect. Make custom views focus logically and set priority inside a group. tvOS: states are unfocused, focused, selected (chosen), highlighted or active, disabled. In full screen content, gestures act on the content and do not move focus. Do not show a pointer.

Web: never remove outlines; style `:focus-visible`. Keep DOM order equal to visual order. Use `tabindex="0"` only on custom controls and `-1` for programmatic focus. Trap focus in modal dialogs and return it on close. Do not move focus on load except to a modal or an error summary.

## 12. Apple Pencil (brief, iPadOS)

Marks appear the moment the Pencil touches. Let people switch freely between Pencil and finger. Respond to pressure and tilt. Give visual feedback of a direct connection. Support left and right hands. Hover: preview where a mark will land (show a mid-range value), never start an action from hover. Double tap: honour the system setting, allow custom behaviour, and do not make it modify content. Squeeze (Pro): single quick discrete action, nondestructive and easy to undo, show UI near the Pencil. Barrel roll: change the mark type only, not navigation. Scribble: let people write in any text field, keep fields stationary and give room, no autoscroll while writing. Drawing: PencilKit, with undo and redo buttons in compact environments.

## 13. Haptics

Standard controls (switches, sliders, pickers) play haptics on supported iPhones. visionOS has no haptics and relies on sound. watchOS uses the Taptic Engine, and a Mac with a Force Touch trackpad supports drag and force click haptics.

Rules:
1. Use system patterns with their documented meaning. Do not assign them other meanings. Use a generic or custom pattern instead.
2. Be consistent: one haptic, one cause. A failure pattern must never signal success.
3. Complement visual and audio feedback. Match intensity and sharpness to the animation it accompanies.
4. Do not overuse. Often the best haptic is one people only notice when it is missing.
5. Short haptics for discrete events. Long-running ones dilute meaning (especially on Apple Pencil Pro).
6. Make them optional: a setting to mute, and the app works without them.
7. Check they do not disturb camera, gyroscope or microphone use.
8. Never let haptics be the only feedback. Pair with sound or visual.

iOS feedback generators: notification (task outcome: success, warning, error), impact (physical metaphor: a snap or a thud, light to heavy), selection (values changing, like a picker). Custom haptics combine transient events (taps) and continuous events (sustained vibration) with sharpness (soft or crisp) and intensity.
macOS trackpad patterns: alignment (snap to guides or limits), level change (discrete pressure levels), generic.
watchOS haptics: notification, up, down, success, failure, retry, start, stop, click (do not overuse, overlapping clicks confuse).

SwiftUI:
```swift
Button("Save") { save(); saved.toggle() }
    .sensoryFeedback(.success, trigger: saved)
Slider(value: $v).sensoryFeedback(.selection, trigger: Int(v))
// UIKit: UINotificationFeedbackGenerator().notificationOccurred(.success)
```
Web: iOS Safari does not expose `navigator.vibrate`. Do not depend on it. A switch built with `<input type="checkbox" switch>` in recent Safari may give the system haptic (test on a device). Otherwise use sound or visual feedback, and where `navigator.vibrate` exists, call it only after a user gesture with very short pulses (10 to 30 ms is a workable default) behind a settings toggle.

## 14. Gesture and spring animation (boundary)

This skill only fixes the rules above: standard gesture meanings, a visible alternative to every gesture, feedback while the gesture is in progress, and Reduce Motion fallbacks. Interruptible springs, velocity handoff, rubber-banding, sheet drag physics and momentum are the work of the interaction-details skill. For a SwiftUI default, `.spring(duration: 0.4, bounce: 0.2)` is a workable starting point (not an Apple rule), switched to a short fade under Reduce Motion.
