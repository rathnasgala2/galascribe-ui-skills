# Components: buttons, selection and input, menus

Contents
1 Buttons, 2 Toggles (switch, checkbox, radio), 3 Pickers and date pickers, 4 Sliders, 5 Steppers, 6 Segmented controls, 7 Text fields, 8 Menus (labels, organisation), 9 Context menus, 10 Pull-down buttons, 11 Pop-up buttons, 12 Choosing a selection control

Read from Apple's Human Interface Guidelines in December 2026. Lists, collections, scroll views, labels, progress and gauges are in content-status-inputs-haptics.md.

## 1. Buttons

A button combines style (size, colour, shape), content (symbol, text or both) and role (normal, primary, cancel, destructive).

When to use: any direct action. When not: showing state of an on/off setting (toggle), choosing one of several exclusive values (segmented, pop-up), navigation between sections (tab bar).

Rules:
1. Hit region at least 44 x 44 pt (60 x 60 pt on visionOS) for finger, pointer, eyes or remote. Give space around so neighbours are distinguishable.
2. Custom buttons need a visible press state. Without it people think the tap was lost.
3. One or two prominent buttons per view. Prominent style (accent fill) marks the most likely action.
4. Show preference by style, not size. Equal-size buttons signal a coherent set of choices.
5. Do not tint labels in a colour close to the content layer. Prefer the monochrome default there.
6. Label: familiar symbol for familiar actions (share `square.and.arrow.up`). Text when a short label is clearer. Title-style capitalisation, start with a verb ("Add to Cart").
7. Role primary: the button people are most likely to choose. It responds to Return and can close its temporary view. Never give the primary role to a destructive button, even when it is the likely choice, because people choose primary buttons without reading.
8. Destructive role is red. Cancel role cancels.
9. Slow actions: show an activity indicator inside the button and change the label ("Checkout" becomes "Checking out...") on iOS and iPadOS.
10. macOS: push button is standard. Trailing ellipsis in the title when it opens another window, view or app. Square buttons hold symbols, sit next to the view they affect and never go in the toolbar. Help button: one per window, a circle with a question mark, lower corner opposite the dismiss buttons, no introductory text. Image buttons: about 10 px padding inside, label below if any. All of these belong in the window body, not in the window frame.
11. visionOS: capsule or circle, regular size 44 pt (mini 28, small 32, large 52, extra large 64). Centres at least 60 pt apart. Do not use white fill with black text (reserved for the toggled state). Thin material on glass, glass in space. Audible feedback is the only feedback, so use standard controls.
12. watchOS: capsule inline buttons, full-width for primary actions, same height in stacks, at most two text buttons or three glyph buttons side by side.

SwiftUI:
```swift
Button("Place Order") { order() }.buttonStyle(.borderedProminent).controlSize(.large)   // primary
Button("Save Draft") { save() }.buttonStyle(.bordered)
Button("Delete", role: .destructive) { confirmDelete = true }
Button { isLoading = true } label: { if isLoading { ProgressView() } else { Text("Checkout") } }
Button("Done", role: .confirm) { }     // iOS 26: tinted confirm role
Button("Add", systemImage: "plus") { add() }.buttonStyle(.glass)    // iOS 26
```
Web:
```html
<button class="btn primary">Place Order</button>
<button class="btn">Save Draft</button>
<button class="btn danger">Delete</button>
```
```css
.btn { min-block-size: 44px; padding-inline: 16px; border-radius: 12px; border: 0; font: 600 17px system-ui;
       background: light-dark(#e9e9ee, #2c2c2e); color: LinkText; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.btn.primary { background: AccentColor; color: AccentColorText; }
.btn.danger  { color: light-dark(#d70015, #ff453a); }       /* placeholder reds */
.btn:active  { filter: brightness(.9); transform: scale(.98); }
.btn[aria-busy="true"] { pointer-events: none; }
@media (hover: hover) { .btn:hover { filter: brightness(.96); } }
```
Define the primary button once per screen. Disabled state uses `aria-disabled` plus lower opacity, and a message if the reason is not obvious.

## 2. Toggles

A toggle switches between two opposite values.

When to use: on or off for a setting, view or content state.
When not: choosing from a list (pop-up button, picker), commands (button).

Rules:
1. The surrounding context or a label identifies what it controls.
2. Obvious state difference. Do not use colour alone: add or remove a fill, a checkmark or dot, or change a shape.
3. iOS and iPadOS: use the switch style only inside a list row, where the row text is the label. Default green, change only if needed, and keep contrast with the off state. Outside lists use a button that behaves like a toggle (icon button whose background changes), without an explanatory label.
4. macOS: switch (emphasis, can control a group of settings, mini switch inside grouped forms), checkbox (small square; on, off, mixed with a dash; use for hierarchies of settings and align on the leading edge with indentation), radio buttons (circle, groups of two to five mutually exclusive choices; more than about five use a pop-up button; single setting use a checkbox). Do not replace existing checkboxes with switches. Place them in the window body, not toolbar or status bar. Mixed state when a parent governs children in different states.
5. Radio buttons horizontally: equal spacing from the longest label.

SwiftUI:
```swift
Form { Toggle("Airplane Mode", isOn: $airplane); Toggle(isOn: $sync) { Label("Sync", systemImage: "icloud") } }
// macOS
Toggle("Show hidden files", isOn: $hidden).toggleStyle(.checkbox)
Picker("Appearance", selection: $a) { Text("Auto").tag(0); Text("Light").tag(1); Text("Dark").tag(2) }.pickerStyle(.radioGroup)
// icon toggle button
Toggle(isOn: $filtering) { Image(systemName: "line.3.horizontal.decrease") }.toggleStyle(.button)
```
Web:
```html
<label class="row"><span>Airplane Mode</span>
  <input type="checkbox" role="switch" class="switch"></label>
<button aria-pressed="false" class="icon-toggle" aria-label="Filter"><svg aria-hidden="true">..</svg></button>
```
```css
.switch { appearance: none; inline-size: 51px; block-size: 31px; border-radius: 99px; background: light-dark(#e9e9ea, #39393d); position: relative; transition: background .2s; }
.switch::after { content: ""; position: absolute; inset: 2px; inline-size: 27px; border-radius: 50%; background: #fff; transition: transform .2s; }
.switch:checked { background: #34c759; }
.switch:checked::after { transform: translateX(20px); }
.switch:focus-visible { outline: 3px solid Highlight; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .switch, .switch::after { transition: none; } }
```
(Switch sizes and green are workable defaults modelled on the iOS look, not Apple-published values.) Add a text or icon cue if the track colour is the only state signal.

## 3. Pickers and date pickers

When to use: a medium to long list of values, or multi-part values (date and time). For short lists use a pull-down or pop-up button. For very long lists use a list or table with an index.

Rules:
1. Predictable, logically ordered values (alphabetised countries) so hidden values can be guessed.
2. Show the picker in context near the field, at the bottom of the window or in a popover. Do not switch views for it.
3. Dates: iOS styles compact (a button showing the value in accent colour, opens a modal calendar), inline, wheels, automatic. Modes: date, time, date and time, countdown timer (up to 23 h 59 min, not in inline or compact). Use compact when space is tight.
4. Minute interval must divide 60 (for example 15 for quarter-hours).
5. macOS: textual (limited space, precise entry) or graphical (calendar or clock face, ranges).
6. watchOS: wheels driven by the Digital Crown. Values and order follow the device locale.

SwiftUI:
```swift
Picker("Country", selection: $country) { ForEach(countries) { Text($0.name).tag($0) } }.pickerStyle(.menu)
DatePicker("Delivery", selection: $date, in: Date()..., displayedComponents: [.date, .hourAndMinute]).datePickerStyle(.compact)
```
Web: `<input type="date">`, `type="time"`, `type="datetime-local"` give the native pickers on iOS and macOS Safari. Use `<select>` for medium lists. Set `step="900"` for 15-minute steps. Custom calendars must remain keyboard operable.

## 4. Sliders

When to use: pick a value in a continuous range where approximate is fine (opacity, size, brightness).
When not: exact values (add a text field), volume on iOS (use the system volume view), a choice between a few named options (segmented control).

Rules:
1. Minimum on the leading side (horizontal) or bottom (vertical), maximum on the trailing side or top. Mirror in right-to-left.
2. Track fills from the minimum to the thumb. Optional icons at each end show meaning (small image, large image).
3. For wide ranges add a text field and a stepper showing the exact value.
4. macOS: tick marks, labels on ticks (min and max may suffice), live feedback while dragging, tooltip with the value, circular slider for repeating values (rotation). Introduce with a label in sentence case ending in a colon.
5. visionOS: prefer horizontal. watchOS: plus and minus buttons by default, custom glyphs allowed. tvOS: not supported.

SwiftUI: `Slider(value: $size, in: 0...100, step: 1) { Text("Size") } minimumValueLabel: { Image(systemName: "photo").imageScale(.small) } maximumValueLabel: { Image(systemName: "photo") }`.
Web: `<input type="range" min="0" max="100" step="1" aria-label="Size">` with `accent-color: AccentColor`, show the value in an `<output>`, give the thumb at least 44 px touch height.

## 5. Steppers

When to use: small incremental changes next to a visible value (quantity, copies). Stepper shows no value itself, so always place it beside the field that shows it. Pair with a text field when large jumps are likely. macOS: Shift-click can change by more than one step (for example 10 times). Not on watchOS or tvOS.

SwiftUI: `Stepper("Quantity: \(qty)", value: $qty, in: 1...20)`.
Web: two buttons with `aria-label="Decrease quantity"`, `aria-label="Increase quantity"` around an `<input type="number" inputmode="numeric">`, 44 px targets, disabled at limits.

## 6. Segmented controls

When to use: a small set of closely related choices that affect an object, state or view, or a set of related actions. Equal-width segments.
When not: switching between whole sections (tab bar on iOS, tab view on Mac), more than about five segments on iPhone (five to seven in wide spaces), long labels.

Rules:
1. Keep one control type: either selection state or actions, never both in one control.
2. Text or images, not a mix. Content of similar size.
3. Noun or noun-phrase labels in title case. No introductory text needed with text labels.
4. iOS: quick switch between related subviews. macOS: introductory text for icon segments, tooltips for every segment, spring loading support, multi-select possible. tvOS: use a split view for filtering and keep other focusable elements away. visionOS: tooltip appears for icon segments. Not on watchOS.

SwiftUI: `Picker("View", selection: $mode) { Text("Day").tag(0); Text("Week").tag(1); Text("Month").tag(2) }.pickerStyle(.segmented)`.
Web:
```html
<div role="radiogroup" aria-label="View" class="seg">
  <label><input type="radio" name="v" checked> Day</label><label><input type="radio" name="v"> Week</label><label><input type="radio" name="v"> Month</label>
</div>
```
```css
.seg { display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding: 2px; border-radius: 9px; background: light-dark(#eeeef0, #1c1c1e); }
.seg label { min-block-size: 32px; display: grid; place-items: center; padding-inline: 12px; border-radius: 7px; }
.seg input { position: absolute; opacity: 0; } .seg label:has(input:checked) { background: Canvas; box-shadow: 0 1px 3px #0003; }
.seg label:has(input:focus-visible) { outline: 3px solid Highlight; }
```
Use `:has` with a fallback or add a class by script.

## 7. Text fields

When to use: a small amount of text (name, email). A larger amount: text view or editor.

Rules:
1. Hint text (placeholder) shows purpose, but it vanishes, so keep a separate visible label.
2. Secure field for sensitive input.
3. Size the field to the expected text. Stack multiple fields vertically with consistent widths.
4. Logical tab order. Validate when appropriate (email on blur, username before moving on). Use number formatters. Locale changes number formats.
5. Line behaviour: clip, wrap by character or word, or truncate at start, middle or end. macOS expansion tooltip for clipped text.
6. Right keyboard type on iOS, iPadOS, tvOS and visionOS.
7. iOS and iPadOS: a Clear button at the trailing end. Leading image shows purpose, trailing offers extras (bookmarks).
8. Minimise text entry on tvOS and watchOS. macOS combo box pairs text with a list of choices.

SwiftUI: `TextField("Name", text: $name).textContentType(.name).submitLabel(.next)`; clear button via `.overlay` or `.searchable`. Use `@FocusState` to move focus between fields.
Web: set `type`, `inputmode`, `autocomplete`, `enterkeyhint`, and a visible `<label>`. Use `font-size: 16px` minimum on inputs to stop iOS Safari zooming the page on focus (a known WebKit behaviour; interface text size default on iOS is 17 pt). Show errors in a `role="alert"` paragraph linked by `aria-describedby`.

## 8. Menus: labels and organisation

Rules for every menu type:
1. Item label: verb phrase for actions (View, Close, Select), title-style capitalisation, no articles ("View Settings" not "View the Settings"). Add a symbol only if it clarifies. In a group, all items have icons or none do. Use standard symbols for standard actions.
2. Unavailable items are dimmed, and a menu whose items are all unavailable still opens. (Context menus hide instead of dim.)
3. A trailing ellipsis (...) when the action needs more input first.
4. Order: most important or frequent first, logically grouped, separators between groups (about three groups). Keep related commands together even when importance differs (Paste and Match Style next to Paste).
5. Keep menus short. Split or use a submenu. Exception: dynamic lists such as history.
6. Submenus: sparingly, one level, about five items at most. Use one when a term repeats in more than two items in a group (Sort by Date, Score, Time). Keep the submenu enabled even when all children are unavailable. Prefer submenu to indentation.
7. Toggled items: a changeable label ("Show Map" becomes "Hide Map"), with a verb if ambiguous ("Turn HDR On"), or show both, or a checkmark for current state. Offer a "Plain" item that clears many toggles.
8. iOS and iPadOS layouts: small (row of four symbol-only items on top), medium (row of three with short labels), large (list, default). Use small only for closely related actions like Bold, Italic, Underline, Strikethrough. visionOS: small or large, show menus near the content they control, subtle breakthrough effect by default.

SwiftUI:
```swift
Menu("Sort", systemImage: "arrow.up.arrow.down") {
    Picker("Sort by", selection: $sort) { Text("Date").tag(Sort.date); Text("Title").tag(Sort.title) }
    Divider()
    Button("Rename...", systemImage: "pencil") { rename() }
}
```
Web: build with `<button aria-haspopup="menu" aria-expanded>` and `role="menu"`, `menuitem`, `menuitemradio`, `menuitemcheckbox`, arrow-key navigation, Escape closing, focus return. Or use the `popover` attribute.

## 9. Context menus

They are hidden, so never the only route. Reveal: touch and hold (iOS, iPadOS, visionOS), secondary click, Control-click, two-finger click.

Rules:
1. Show only relevant, frequently used commands for the current item. Few items.
2. Support them consistently throughout the app.
3. Every context command also exists in the main UI (toolbar, menu bar).
4. At most one submenu level, with a predictable title.
5. Hide unavailable items (macOS Cut, Copy, Paste may stay dim).
6. Order near the reveal point first, flip order when the menu opens upward.
7. Keyboard shortcuts show in the main menus, not in context menus.
8. About three groups at most. Destructive items last, marked destructive.
9. A title only when it clarifies scope ("3 messages").
10. iOS: a preview next to the menu helps (match its clipping shape to the object). Do not give one item both a context menu and an edit menu. iPadOS: a context menu can create new objects in empty space (Files). visionOS: use for frequent actions instead of a panel, keep it shorter than the window.

SwiftUI: `.contextMenu { Button("Copy", systemImage: "document.on.document") { }; Button("Delete", systemImage: "trash", role: .destructive) { } } preview: { Preview(item) }`.
Web: `oncontextmenu` plus a long-press handler (touch), position the menu with the same rules as a popover, and make sure a visible "More" button gives the same actions.

## 10. Pull-down buttons

A button that opens a menu of commands related to its action. Menu closes after a choice.
When to use: commands tied to the button (Add opens kinds to add, Sort opens attributes, Back opens a history).
When not: a mutually exclusive state choice (pop-up), all of a view's primary actions (hidden), only one or two items (use buttons or a toggle).

Rules: at least three items to feel worthwhile, not too many. Title only if it adds meaning. Destructive items in red, which then ask for confirmation in an action sheet (iOS) or popover (iPadOS). Icons only when valuable. iOS and iPadOS: a More button (ellipsis) can hold items that do not need prominence, but it weakens discoverability. Touch and hold on a button can reveal the menu.

SwiftUI: `Menu { Button("New Folder", systemImage: "folder.badge.plus") { }; Button("New Note", systemImage: "square.and.pencil") { } } label: { Label("Add", systemImage: "plus") }`.
Web: the menu button pattern from section 8.

## 11. Pop-up buttons

A button showing the current choice of a flat list of mutually exclusive options; menu closes after a choice and the button updates.
When to use: limited space, many options not always needed. When not: actions, multiple selection, submenus (use pull-down).

Rules: sensible default. Let people predict options without opening (introductory label). A Custom item for rare cases, with explanatory text beneath. iPadOS: inside a popover or modal, prefer a pop-up button over a disclosure indicator when the options are few and well defined.

SwiftUI: `Picker("Sort by", selection: $sort) { ... }.pickerStyle(.menu)`.
Web: native `<select>` (best on iOS, gives the system picker), with a visible `<label>`.

## 12. Choosing a selection control

| Need | Choose |
|---|---|
| On or off in a list | Switch (iOS), checkbox (Mac) |
| On or off outside a list | Toggle button with state background |
| One of 2 to 5 equal, visible options | Segmented control (or radio buttons on Mac) |
| One of many, little space | Pop-up button or menu picker |
| One of very many | List with search |
| Several of a few | Checkboxes, or a multi-select segmented control on Mac |
| Value in a range, approximate | Slider |
| Value with small increments | Stepper beside a field |
| Date or time | Date picker (compact when tight) |
| Commands related to a button | Pull-down button |
| Actions on a selected item | Context menu plus a visible equivalent |
