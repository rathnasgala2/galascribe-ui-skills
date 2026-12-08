# Components: control details, rare controls, keyboards, media views

Contents: 1 Button details by platform. 2 Toggle, segmented, slider, picker additions. 3 Color wells, combo boxes, digit entry, image wells, rating indicators. 4 Virtual keyboards and custom input. 5 Text views, image views, web views. 6 tvOS lockups. 7 List, table, label and collection additions.

Read after components-controls.md. It holds the rules that file does not carry.

## 1. Button details by platform

macOS push buttons:
- A flexible-height push button is for tall or variable content (two lines of text, a tall icon). It shares the corner radius and padding of the regular push button. Use the standard one in every other case.
- Spring loading: with a Magic Trackpad, people drag selected items onto the button and force click to activate it without dropping the items. They can keep dragging afterwards.
- Square (gradient) buttons hold symbols, not text, and sit beside or below the view they act on (add and remove rows). They can behave like push buttons, toggles or pop-up buttons. Never place them in a toolbar or status bar. Use a toolbar item there. Do not introduce them with a label.
- Help button: a circle with a question mark, system-provided only, one per window. Open the help topic for the current context, or the top of the help if none fits. Placement: in a dialog with dismissal buttons, the lower corner opposite them and vertically aligned with them. In a dialog without them, or in a settings pane, the lower-left or lower-right corner. Never in a toolbar or status bar. No introductory text.
- Image button: about 10 px of padding between the image and the button edge, because the edge defines the click area even when invisible. Avoid the system border. A label goes below. In a toolbar use a toolbar item instead.

visionOS buttons:
- Shapes: circle for icon-only, capsule or rounded rectangle for text-only, capsule for icon plus text. Sizes: mini 28, small 32, regular 44, large 52, extra large 64 pt.
- Four visual interaction states. Hover effects cannot be customised. A tooltip appears after a brief gaze. Buttons with text labels rarely need one.
- Prefer a visible background shape and fill, except in a toolbar, context menu or alert where the container makes the button visible. On a glass panel use the thin material. In open space use the glass material.
- Never use a white fill with black text or icon: the system uses it for the toggled state.
- Prefer circle or capsule. Eyes are drawn to corners, so rounder shapes are easier to hold gaze on. A lone button is a capsule. Text buttons in a vertical stack use rounded rectangles, in a horizontal row use capsules.
- Keep centres at least 60 pt apart. For buttons 60 pt or larger add 4 pt of padding so hover effects do not overlap. Avoid stacks or rows of small or mini buttons.
- Use standard controls for their sounds. The system plays no haptics, so audio is the feedback.

watchOS buttons:
- Inline buttons use the capsule shape with a material so they stay legible on content. Corner buttons come from a toolbar, which moves the time and title out of the way. Toolbar buttons either navigate to related areas or act on the view.
- Primary actions span the full width. Two buttons sharing a row get the same height and use images or short titles. Vertical stacks of one-line and two-line text buttons share one height.

## 2. Toggle, segmented, slider, picker additions

Toggles:
- Identify what a toggle controls through its context or a label. A button that acts as a toggle needs an icon whose purpose is clear plus a changed background for the on state. Do not add an explaining label to it.
- Checkbox: empty when off, a check when on, a dash when mixed. Title on the trailing side. In an editable checklist it can have no title. Introduce a group with a label when the relationship is unclear and align the label's baseline with the first checkbox. A parent checkbox that toggles children shows mixed when children differ.
- Radio buttons: groups of two to five, one choice. A mixed state is rarely useful (use a checkbox). For one on/off setting prefer a checkbox. In the rare case that one checkbox is unclear, use two radio buttons each labelled with the state it sets. Horizontal radio groups use equal spacing measured from the longest label.

Segmented controls:
- On macOS a segmented control can allow one choice or many (alignment is single, font attributes are multiple), or act as a set of action buttons with no selection state (Reply, Reply All, Forward).
- It keeps its grouping at any view size, which makes the selection state readable at a glance.
- Segment limits: about five on iPhone, about five to seven in a wide interface.
- On macOS use a tab view, not a segmented control, for switching views in the main window area. A segmented control suits a toolbar or inspector.
- tvOS: segments select when focus lands on them, not on click, so keep other focusable items away from the control. For content filtering prefer a split view.
- visionOS: an icon segment shows a tooltip with the text you supply.
- Not supported on watchOS.

Sliders:
- Customisable parts: track colour, thumb image and tint, and the icons at each end.
- macOS linear sliders have a narrow lozenge thumb and optional ticks. Circular sliders have a small round thumb and dot ticks. Use circular for values that repeat or continue past one turn (rotation 0 to 360, or a spin count where four turns is 1440 degrees). Use horizontal for a fixed start and end (opacity 0 to 100 percent).
- Label every tick only when needed. For nonlinear scales label periodically so people read the scale (power settings). Show the thumb value in a tooltip on hover.
- Live feedback while dragging (the Dock icons resize as the slider moves).
- Not on tvOS. watchOS shows discrete steps or a continuous bar with plus and minus buttons, and custom glyphs are allowed.

Pickers:
- Hidden values should be guessable from order. Values and their order follow device language and location.
- iOS date picker styles: compact (a button in accent colour that opens a modal editor, where several edits can be made before tapping outside to confirm), inline (a calendar for date, wheels button for time only), wheels (also accepts keyboard entry), automatic. Modes: date, time, date and time, countdown timer (maximum 23 h 59 min, not in inline or compact). Use compact when space is tight.
- watchOS: wheels style driven by the Digital Crown, optional outline, caption and scrolling indicator. For long lists a navigation link shows the picker as a button, and people can scrub with the Crown without tapping.
- tvOS: pickers are available through SwiftUI.

Steppers: on macOS support Shift-click for a larger jump (for example 10 times the step). Not on watchOS or tvOS.

## 3. Rare controls

Color well (macOS): shows a colour and opens a colour picker. Prefer the system picker (familiar, lets people save colours across apps). On click the well highlights as active, then updates to the chosen colour. It supports drag and drop between wells and from the picker.

Combo box (macOS only): a text field plus a pull-down list. Custom text typed by the person is not added to the list. Fill it with a meaningful default that hints at the hidden choices (it need not be the first item). Put an introductory label before it (title-style capitalisation, ends with a colon). Offer the likeliest values. No list item may be wider than the field, or it truncates.

Digit entry view (tvOS only): full-screen PIN entry with a digit keyboard. Use the secure variant that shows asterisks for sensitive data. Give a title and prompt that say why the digits are needed.

Image well (macOS only): an editable image view. People can paste, copy, delete, or drag in a new image without selecting first. If an image is required, restore the default image when the content is cleared. Make the standard copy and paste menu items and shortcuts work.

Rating indicator (macOS only): a row of stars (or a custom symbol) that shows a ranking. It never shows partial symbols. It rounds the value, and the spacing is fixed. Let people change the rank inline in a ranked list. If you swap the star for another symbol, make sure its meaning is clear.

## 4. Virtual keyboards and custom input

- Choose the keyboard type that matches the field. Setting a semantic type lets the system pick the keyboard and refine corrections. A virtual keyboard has no keyboard shortcuts.
- Change the Return key type when it clarifies the task (a search Return key when Return starts a search).
- Custom input view: replaces the system keyboard only inside your app (a numeric entry view in a spreadsheet). It must make sense in context, or people wonder why the system keyboard is gone. Play the standard key click sound while typing (people can turn it off in Settings, Sounds).
- Custom keyboard (iOS, iPadOS, tvOS app extension): works in every app except secure text fields and phone number fields. People can install several and switch. Build one only for systemwide features (a new input method, an unsupported language). Offer an obvious switch method, because people expect the Globe key behaviour. Do not duplicate the Emoji or Globe key and Dictation key that the system may show under the keyboard. Teach the keyboard in your app, not inside the keyboard (how to choose it, activate it, use it, return to the standard one).
- iOS and iPadOS: use the keyboard layout guide so the keyboard fits your layout and key content stays visible. Controls above the keyboard (an input accessory view) must relate to the current task. Where the rest of the app uses Liquid Glass, or the view looks out of place, give that view Liquid Glass. A standard toolbar adopts it automatically.
- tvOS: a linear keyboard when the Siri Remote selects a field, a grid keyboard for other devices (the layout adapts), a digit keyboard for digit entry.
- visionOS: the system keyboard works with direct and indirect gestures in its own movable window. Do not plan layouts around its position.
- watchOS: a keyboard appears only if the screen is large enough, otherwise dictation or Scribble. You cannot set the keyboard type, only the field's content type so the system can suggest. A paired iPhone can be used for entry. Not supported on macOS.
- Web: `inputmode`, `type`, `autocomplete`, `enterkeyhint="search|send|next|done"`. Use `visualViewport` to keep fields visible above the keyboard.

## 5. Text views, image views, web views

Text view: multiline, styled, optionally editable, any height, scrolls. Defaults to the leading edge and the system label colour. Use it for long, editable or specially formatted text. For little text use a label or text field. Adopt Dynamic Type and test with Bold Text and other accessibility options. Make useful text (error text, serial numbers, IP addresses) selectable. iOS and iPadOS: show the keyboard type that fits the content. tvOS: editable text uses a text field because input is minimal.

Image view: shows one image or an animated sequence. Not interactive. If a click is needed, configure a button to show the image (macOS: an image button). For an icon, prefer a symbol or interface icon (accent-colourable) over a bitmap. PNG, JPEG and PDF are fine. Text over an image needs contrast and may need a shadow or background layer. Animated sequences: use one size for all frames, prescaled to the view, so the system does no scaling. macOS: an editable one is an image well. tvOS images often use layered transparency for depth. visionOS windows can show 2D, stereoscopic and spatial photos. watchOS: animate with SwiftUI when you can.

Web view: loads HTML or a site inside your app (Mail messages). Offer forward and back navigation with controls when people may visit several pages (it is off by default). Do not rebuild a browser in it. A brief look at a site without leaving the app is the right use. Not on tvOS or watchOS. Web equivalent: an `<iframe>` or in-app browser sheet with visible Back and Close.

## 6. tvOS lockups

A lockup joins a content view, header and footer into one focusable unit that grows as a whole when focused. Types: card (ratings and reviews for media), caption button (image or text with a title and subtitle beneath), monogram (circular person picture with name, initials when no image, prefer images), poster (image with title and subtitle that appear on focus, any size that suits the content). Leave room between lockups for the growth. Keep sizes equal within a row or group. Caption buttons tilt with the swipe: up and down when stacked vertically, left and right in a row, both ways in a grid.

## 7. List, table, label and collection additions

- Lists: if text is long, list titles only and show content in a detail view. A middle ellipsis keeps both the start and end of a clipped item recognisable. A single-column table without a heading needs a label or header for context.
- Persistent highlight of the selected row suits hierarchy navigation. Option lists highlight briefly then show a checkmark.
- iOS and iPadOS: people must enter edit mode before selecting table items. An index on the trailing side clashes with trailing disclosure indicators, so avoid one when rows carry them.
- macOS: sortable headings (click again reverses), resizable columns, alternating row colours for wide tables, outline view for hierarchy.
- watchOS: limit rows, show the most relevant and a way to see more. Keep detail views short if you want vertical page navigation between them, because scrolling details block it.
- Collections: use padding around images so focus and hover effects stay visible and content does not overlap.
- Labels: the four system label colours are primary (main information), secondary (subheading), tertiary (unavailable item or behaviour), quaternary (watermark). watchOS date and timer text components pick formats, calendars and time zones, fit their space and update by themselves, and suit complications.
