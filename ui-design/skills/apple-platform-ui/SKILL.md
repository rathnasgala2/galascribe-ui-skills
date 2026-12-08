---
name: apple-platform-ui
description: "Designs, builds and reviews interfaces that follow Apple's Human Interface Guidelines for iOS, iPadOS and macOS (with short notes for watchOS, visionOS and tvOS), in SwiftUI or as web HTML and CSS that should feel at home on Apple devices. Covers layout, safe areas, size classes, Dynamic Type tables, system colour, dark mode, Liquid Glass, SF Symbols, app icons, accessibility, tab bars, sidebars, sheets, popovers, alerts, buttons, menus, pickers, lists, gestures, keyboard shortcuts, haptics, UI writing, widgets, notifications, Live Activities, windows, drag and drop, privacy prompts, Apple Pay and Sign in with Apple. Use for requests like make it feel native on iPhone, size touch targets, sheet or popover, support large text and dark mode, add a sidebar, write an alert, or audit a screen against Apple conventions."
---

# Apple platform UI

This skill holds the working rules of Apple's Human Interface Guidelines (HIG) for iOS, iPadOS and macOS: values, component choices, SwiftUI code and web equivalents. Use it to build a screen that follows platform conventions, or to review one against them.

The HIG is the standard this skill implements. The skill is an independent summary, not affiliated with or endorsed by Apple. The pages were read in December 2026. Apple changes values between OS releases: where a value matters to a decision, re-check the live page (links under "Values that move").

## First step: read the matching reference file

This file holds the defaults and the values for common tasks. The reference files hold the full tables, the less common cases and the worked examples. Read the matching one when the task goes beyond what is here (other platforms, widgets, payments, full Dynamic Type tables, app icons, drag and drop). They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. In your report, name the files you read.

- references/principles-platforms-layout.md: read first for a new screen or platform. The eight design principles as tests, character of iOS, iPadOS, macOS, short notes for watchOS, visionOS, tvOS, hierarchy rules, size classes, safe areas, target size table, web layout code.
- references/typography-and-dynamic-type.md: read when choosing sizes or fixing text scaling. Full Dynamic Type tables for iOS, iPadOS, macOS, tvOS, watchOS, accessibility sizes, tracking, SwiftUI scaling code, web mapping.
- references/color-materials-icons-motion.md: read for colour, dark mode, Liquid Glass and materials, SF Symbols (modes, weights, variants, animation), interface icons, app icon specs, image formats, motion and Reduce Motion, CSS tokens.
- references/accessibility-inclusion-language.md: read for any accessibility work, VoiceOver, right-to-left, inclusive content, privacy prompts, UI writing with before and after copy, branding rules, ARIA and media-query code.
- references/patterns.md: read for launching, onboarding, loading, data entry, feedback, modality, search, settings, accounts, notifications, drag and drop, undo, files, full screen, sharing, charts, with a pattern chooser.
- references/components-navigation-presentation.md: read for tab bars, sidebars, split views, toolbars and navigation bars, search fields, sheets, popovers, alerts, action sheets, panels, windows, each with SwiftUI and web code.
- references/components-controls.md: read for buttons, toggles, pickers, sliders, steppers, segmented controls, text fields, menus, context menus, pull-down and pop-up buttons, with a selection chooser.
- references/content-status-inputs-haptics.md: read for lists and tables, collections, scroll views, labels, progress, gauges, touch gestures, pointer, keyboard shortcuts, focus, Apple Pencil, haptics, and the boundary with motion craft.

Extended references (the complete page index of the guidelines, read in December 2026). Each starts with a contents list. Open only the one that matches the task:
- references/windows-pointer-drag-files.md: windows (iPadOS, macOS states, visionOS windows and volumes), macOS panels and HUDs, pointer and trackpad (iPad content effects, macOS gesture and pointer tables, touch for hover-only controls), drag and drop, file management, saving, document launcher.
- references/system-experiences-notifications-widgets.md: notifications and badges, managing notifications, widgets (families, rendering modes, margins, text limits, updates, interactivity, visionOS and watchOS notes, size samples).
- references/system-experiences-activities-controls-clips.md: Live Activities, Control Center controls, App Shortcuts, snippets, Home Screen quick actions, Action button, Camera Control, App Clips.
- references/system-experiences-watch-tv-ambient.md: complications, watch faces, Top Shelf, Always On, status bars.
- references/technologies-payments-identity.md: Apple Pay, in-app purchase, Sign in with Apple, Wallet. Read before any checkout, subscription or sign-in screen.
- references/technologies-maps-voiceover.md: Maps and VoiceOver, with SwiftUI and ARIA mapping.
- references/technologies-system-services.md: Tap to Pay, ID Verifier, NFC, Siri, iCloud, iMessage apps and stickers, Live Photos, photo editing, SharePlay, ShazamKit, AirPlay.
- references/technologies-b-ai-catalyst.md: machine learning, generative AI and Mac Catalyst. Read before adding any predictive or generated content feature.
- references/technologies-b-health-home-car.md: CarPlay, HealthKit, CareKit, ResearchKit, HomeKit, Game Center, augmented reality, nearby interactions, motion sensors.
- references/patterns-more-help-multitasking-live.md: offering help, multitasking, live viewing apps, and extra detail for sharing, full screen, accounts, charts.
- references/patterns-b-privacy-inclusion-rtl.md: privacy and permission requests, inclusion, right to left.
- references/patterns-b-media-settings-misc.md: audio, video, haptics patterns, printing, ratings and reviews, settings, workouts.
- references/platforms-visionos-spatial.md: visionOS design, eyes, spatial layout, immersion.
- references/platforms-tv-watch-duo-games.md: tvOS focus and remotes, watchOS Digital Crown, games and game controls, iPhone Duo.
- references/platforms-menus-pencil.md: the macOS menu bar, edit menus, Dock menus, Apple Pencil, Scribble.
- references/components-nav-more.md: extra detail for tab bars, sidebars, split views, toolbars, sheets, popovers, alerts, scroll views, page controls, share sheets, Mac data views, menus.
- references/components-ctl-more.md: extra detail for buttons, toggles, pickers, sliders, color wells, combo boxes, virtual keyboards, text, image and web views, lockups.
- references/components-status-charts-rings-keys.md: chart components, activity rings, gauges, extra gesture and keyboard detail.

## When to use / when not

Use it to build or review a SwiftUI or UIKit screen for iPhone, iPad or Mac; to make a web app or PWA behave well on Apple devices; to choose between sheet, popover, alert, action sheet, menu, tab bar or sidebar; to support large text, dark mode, Reduce Motion, VoiceOver, right-to-left or keyboard use; to write alerts, button labels, empty states or permission prompts.

Do not use it for Android, Windows or a strict cross-platform system (take only the accessibility and writing parts). Other skills own: gesture physics and spring tuning (interaction-details), hierarchy, spacing, depth (visual-polish), web type craft (web-typography), signifiers and error prevention (intuitive-controls), scannability and user tests (usability-review), demo verdicts (design-review), product ideas (validate-before-building). If a brand rule must win over a convention, record the deviation and the reason, then continue.

Web caveat: a web page copies behaviour, proportion and wording, not pixels. Never call it native. Say "follows Apple conventions". WebKit-only features (the `-apple-system-*` font keywords) need fallbacks.

## Core rules

Values come from the HIG unless marked "workable default".

1. Standard components and words first. Reach for TabView, NavigationSplitView, List, Toggle, Menu, `<dialog>`, `<select>`, `<input type=date>`. Customise colour, symbol and copy, not the control. They inherit accessibility, Liquid Glass, dark mode and haptics. Standard symbols: share `square.and.arrow.up`, delete `trash`, more `ellipsis`.
2. Content first, controls on their own layer. Let backgrounds and media run under bars. No solid or semi-opaque fill under controls: use a scroll edge effect or a blur. Never glass for cards or backgrounds.
3. Hit targets: 44 x 44 pt default on iOS, iPadOS, watchOS; 28 x 28 macOS; 60 x 60 visionOS; 66 x 66 tvOS. Floors: 28, 20, 28, 56, 28. About 12 pt padding around bezeled controls, about 24 pt around unbordered ones.
4. Layout from space, not device. Read size classes or container width, never device name or orientation. Respect safe areas for controls and text, let backgrounds extend. Same functions at every size: tab bar to sidebar, overflow menu to toolbar.
5. Type with text styles; test at xxxLarge and AX5 (body 53 pt). Stack, wrap and grow rows. Never Ultralight, Thin or Light for small text.
6. Colour is semantic and never alone. Role names, light, dark and increased-contrast values, a label or symbol beside colour, one colour one meaning, never hard-code system colours.
7. Follow the system appearance. No in-app dark switch. Support Auto switching, Increase Contrast and Reduce Transparency together. Permanently dark only for immersive media.
8. Navigation: one structure per level. Tab bar for sections (few tabs, never disabled, avoid More). Sidebar for many areas or two levels in wide space. Split view in regular width only. Toolbar for the current view.
9. Modality: the lightest interruption that works. Never an alert at launch or for an undoable action.
10. Buttons say what they do. One or two prominent per view. Verb labels. Primary role never on a destructive action.
11. Every action answers. State near the item, confirm only important completions, interrupt only for unexpected irreversible loss. Errors beside the problem, no blame, say how to fix.
12. Forgive mistakes. Undo (Command-Z, Shift-Command-Z) beats a confirmation for routine deletes. Autosave. Restore state. Account deletion exists in the app if sign-up does.
13. Gestures are shortcuts, never the only door. Every swipe action has a visible button or menu item. Never override system gestures or shortcuts.
14. Accessibility is part of the build: labels, headings, decoration hidden, announcements, keyboard path, Reduce Motion fallbacks, no timed UI, no autoplay without controls, text enlarges at least 200 percent (140 on watchOS).
15. Motion is feedback, optional, short, interruptible. Workable default: 150 to 400 ms, spring with low bounce. Skip animation on frequent custom interactions.
16. Words are interface. Verb buttons, specific alert titles, no "Oops", no "we", empty states give the next step.
17. Permission late, with a reason: at first use, with a specific purpose string.
18. Platform fit beats sameness. iPhone: thumb reach, short sessions. iPad: multitasking, pointer. Mac: menu bar, keyboard, windows. Same information architecture and wording, different presentation.

## Values for common tasks

### Sizes

| Platform | Control default | Control minimum | Text default | Text minimum |
|---|---|---|---|---|
| iOS, iPadOS | 44 x 44 pt | 28 x 28 | 17 pt | 11 pt |
| macOS | 28 x 28 | 20 x 20 | 13 | 10 |
| visionOS | 60 x 60 | 28 x 28 | 17 | 12 |
| tvOS | 66 x 66 | 56 x 56 | 29 | 23 |
| watchOS | 44 x 44 | 28 x 28 | 16 | 12 |

Web: `min-block-size: 44px; min-inline-size: 44px`. visionOS centres at least 60 pt apart. tvOS inset: 60 pt top and bottom, 80 pt sides. Watch: at most three glyph buttons or two text buttons per row.

### Layout, margins, safe areas

- Apple gives no single margin number for iOS. Do not hard-code one. Use system layout guides and List or Form, which set the margins. Web gutter: 16px is a workable default, not an Apple value.
- Safe area: controls and text stay inside; backgrounds and media extend under bars, the Dynamic Island, rounded corners and the home indicator. SwiftUI: extend a background with `.ignoresSafeArea()` on the background only. Pin bottom bars with `.safeAreaInset(edge: .bottom)`.
- Size class: `@Environment(\EnvironmentValues.horizontalSizeClass)`; compact or regular. `ViewThatFits` picks the first child that fits. Scale art to fill, never change its aspect ratio.
- Group with space first, lines last. Destructive action in its own group, last.
- Mac: nothing critical at the window bottom edge or behind the camera housing.
- Web breakpoint 700px compact or regular is a workable default. Use `@media (pointer: coarse)` for touch sizes, `(hover: hover)` for hover effects. Logical properties (`inline`, `block`) for right-to-left.

### Dynamic Type, iOS and iPadOS (size/leading in pt)

| Style | Weight | xS | L (default) | xxxL | AX1 | AX3 | AX5 | Emphasised |
|---|---|---|---|---|---|---|---|---|
| Large Title | Regular | 31/38 | 34/41 | 40/48 | 44/52 | 52/61 | 60/70 | Bold |
| Title 1 | Regular | 25/31 | 28/34 | 34/41 | 38/46 | 48/57 | 58/68 | Bold |
| Title 2 | Regular | 19/24 | 22/28 | 28/34 | 34/41 | 44/52 | 56/66 | Bold |
| Title 3 | Regular | 17/22 | 20/25 | 26/32 | 31/38 | 43/51 | 55/65 | Semibold |
| Headline | Semibold | 14/19 | 17/22 | 23/29 | 28/34 | 40/48 | 53/62 | Semibold |
| Body | Regular | 14/19 | 17/22 | 23/29 | 28/34 | 40/48 | 53/62 | Semibold |
| Callout | Regular | 13/18 | 16/21 | 22/28 | 26/32 | 38/46 | 51/60 | Semibold |
| Subhead | Regular | 12/16 | 15/20 | 21/28 | 25/31 | 36/43 | 49/58 | Semibold |
| Footnote | Regular | 12/16 | 13/18 | 19/24 | 23/29 | 33/40 | 44/52 | Semibold |
| Caption 1 | Regular | 11/13 | 12/16 | 18/23 | 22/28 | 32/39 | 43/51 | Semibold |
| Caption 2 | Regular | 11/13 | 11/13 | 17/22 | 20/25 | 29/35 | 40/48 | Semibold |

Steps between L and xxxL: xL, xxL, xxxL. The full table (every step) and macOS, tvOS, watchOS tables are in the typography reference.

- SwiftUI styles: `.largeTitle .title .title2 .title3 .headline .body .callout .subheadline .footnote .caption .caption2`. Emphasis: `.bold()`.
- Row title `.headline` or `.body`, second line `.subheadline` with `.secondary`. Counts and prices: `.monospacedDigit()`.
- Rows grow, never fixed height. Stack inline items when `dynamicTypeSize.isAccessibilitySize`. Scale icon sizes with `@ScaledMetric(relativeTo: .body)`. Truncate as little as possible: wrap.
- Cap growth only as a last resort: `.dynamicTypeSize(...DynamicTypeSize.accessibility2)`.
- Weights: Regular, Medium, Semibold, Bold. Loosen leading for long wide passages, tighten only in height-limited rows, never for three or more lines.
- Web: `font: -apple-system-body` (also `-headline`, `-subheadline`, `-footnote`, `-caption1`); fallback in `rem` with the L column (body 17, subhead 15, footnote 13, caption 12 and 11, title 3 20, title 2 22, title 1 28, large title 34). Never a root size in `px`. `font-family: system-ui, -apple-system, "SF Pro Text", sans-serif`. Do not hand-set letter-spacing on the system font. Tables of numbers: `font-variant-numeric: tabular-nums`.

### Colour, dark mode, materials

| Role | Use |
|---|---|
| label | Primary text |
| secondaryLabel | Subheads, supporting text |
| tertiaryLabel | Unavailable items |
| quaternaryLabel | Watermark text |
| placeholderText | Field placeholder |
| separator / opaqueSeparator | Divider that shows content through / blocks it |
| link | Link text |

- Backgrounds: `systemBackground`, `secondarySystemBackground`, `tertiarySystemBackground` for plain views. `systemGroupedBackground` and its secondary and tertiary for grouped lists. Primary for the whole view, secondary for groups, tertiary for groups inside secondary.
- iOS has base and elevated dark backgrounds. Sheets and popovers switch to elevated by themselves: use system backgrounds so it works.
- System colours: red, orange, yellow, green, mint, teal, cyan, blue, indigo, purple, pink, brown, grays. Use the names (`Color.red`), never hex.
- Custom colour: asset catalog colour set with light, dark and increased-contrast values. Dark palette is dimmer backgrounds, brighter foregrounds, not an inversion.
- Contrast: up to 17 pt text 4.5 : 1; 18 pt or bold 3 : 1; dark mode at least 4.5 : 1, aim for 7 : 1 for small text and custom colours.
- Liquid Glass (iOS 26): controls and navigation layer only. Regular variant is the default (text-heavy, alerts, sidebars, popovers). Clear variant only over photo or video, plus a 35 percent dark layer if the media is bright. Tint the glass background for the primary action, not the symbol.
- Standard materials for the content layer: ultra-thin, thin, regular (default), thick. Thicker gives text more contrast. Use vibrant foreground colours on them.
- Colour on bars: monochrome over colourful content, brand accent over mostly monochrome content. Accent for primary actions and status, not every control.
- SF Symbols: match weight to adjacent text; scales small, medium (default), large. Outline in toolbars and lists, fill in tab bars and swipe actions. Modes: monochrome, hierarchical, palette, multicolor. Symbol sets scale with Dynamic Type automatically.

```swift
Image(systemName: "bell").symbolRenderingMode(.hierarchical).foregroundStyle(.tint)
Button("Add", systemImage: "plus") { add() }.buttonStyle(.glass)          // iOS 26
Button("Done") { done() }.buttonStyle(.glassProminent)                    // iOS 26 tinted primary
ScrollView { }.scrollEdgeEffectStyle(.automatic, for: .top)               // one per view
```

### Navigation components

| Component | Rules |
|---|---|
| Tab bar | Sections only, no actions. Few tabs, single-word labels, filled SF Symbols. Never disable or hide a tab: explain emptiness. Badge only for critical news. Keep per-tab state. |
| Sidebar | Many areas or two levels, regular width. At most two levels. Symbol plus short noun label. Let people hide it. |
| Split view | Regular width only. Highlight the selection in each pane. Compact width uses a navigation stack. |
| Toolbar, navigation bar | Title under 15 characters, not the app name. Standard Back and Close symbols, not words. At most about three groups. One prominent action, trailing. Less important actions in a More menu. |
| Search | Placeholder says what is searched. Search as they type. Recents before typing, suggestions while typing. |

```swift
TabView {
    Tab("Home", systemImage: "house") { NavigationStack { HomeView() } }
    Tab("Account", systemImage: "person.crop.circle") { AccountView() }.badge(2)
    Tab(role: .search) { SearchView() }                       // iOS 26 trailing search tab
}.tabViewStyle(.sidebarAdaptable)                             // iPad can switch to sidebar
NavigationStack {
    List(items) { RowView($0) }
        .navigationTitle("Orders")                            // large title 34/41 on iOS, collapses on scroll
        .toolbar { ToolbarItem(placement: .primaryAction) { Button("Add", systemImage: "plus") { add() } } }
        .searchable(text: $query, prompt: "Search orders")
}
```
Placements: `.primaryAction` trailing, `.secondaryAction` into More, `.confirmationAction` Done, `.cancellationAction` Cancel. Wide layouts: `NavigationSplitView { Sidebar() } detail: { Detail() }`.

### Sheet, popover, alert, action sheet

| Need | Use | Rules |
|---|---|---|
| Small task or form | Sheet | One at a time. Cancel leading, Done trailing. Detents `.medium` and `.large`, grabber visible, swipe down dismisses, confirm if edits would be lost. Never Cancel, Done and Back together. |
| Small info tied to a control | Popover, regular width only | Arrow at the control. One at a time, never nested. Warnings do not belong here. On compact width use a sheet. |
| Critical decision, rare destructive action | Alert | Title says what happened, specific, at most two lines, never "Error". At most three buttons, verbs of one or two words, "OK" only if purely informational, never Yes or No. Cancel always with a destructive action, never the default. One alert at a time. Not for undoable actions or at launch. |
| Choices after an action the person started | Action sheet (`confirmationDialog`) | Short title. Destructive choice on top, Cancel at the bottom. Few options. On iPad it appears as a popover. |
| Keep working beside it | Nonmodal sheet, panel, split view | Not a modal. |

```swift
.sheet(isPresented: $showNew) {
    NavigationStack {
        NewOrderForm().navigationTitle("New Order").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { showNew = false } }
                ToolbarItem(placement: .confirmationAction) { Button("Done") { save(); showNew = false } }
            }
    }
    .presentationDetents([.medium, .large]).presentationDragIndicator(.visible)
    .interactiveDismissDisabled(hasUnsavedChanges)
}
.alert("Delete 3 photos?", isPresented: $confirm) {
    Button("Delete", role: .destructive) { deletePhotos() }
    Button("Cancel", role: .cancel) { }
} message: { Text("You can't undo this.") }
.confirmationDialog("Discard this draft?", isPresented: $show, titleVisibility: .visible) {
    Button("Delete Draft", role: .destructive) { discard() }
    Button("Save Draft") { saveDraft() }
    Button("Keep Editing", role: .cancel) { }
}
.popover(isPresented: $showFilter) { FilterView().presentationCompactAdaptation(.sheet) }
```
Web: `<dialog>` with `showModal()`, Escape closes, focus returns to the opener, bottom sheet under 700px (`inset: auto 0 0`, 16px top radius), backdrop `rgb(0 0 0 / .35)`. Alerts: `role="alertdialog"`, focus the safest button.

### Buttons and controls

| Need | Use (SwiftUI) | Rules |
|---|---|---|
| Primary action | `.buttonStyle(.borderedProminent)` | Once per view, at most two prominent. Verb, title case: "Add to Cart". Never on a destructive action. |
| Secondary | `.bordered` | Preference by style, not size. |
| Destructive | `role: .destructive` | Red. Ask for confirmation unless undo exists. |
| Slow action | `ProgressView()` inside the button | Label changes: "Checking out...". |
| On or off in a list | `Toggle("Label", isOn:)` in Form or List | Switch only inside a list row, row text is the label. Outside a list use `.toggleStyle(.button)`. Mac: `.toggleStyle(.checkbox)`. |
| 2 to 5 equal choices | `Picker` with `.pickerStyle(.segmented)` | Noun labels, text or images not both. Not for sections. At most about five on iPhone. |
| One of many | `.pickerStyle(.menu)`, pop-up | Flat mutually exclusive list. |
| Commands tied to a button | `Menu { } label: { }` pull-down | At least three items. |
| Value in a range | `Slider(value:in:step:)` | Min leading, max trailing. Add a field for exact values. |
| Small increments | `Stepper("Quantity: \(qty)", value: $qty, in: 1...20)` | Beside the value it changes. |
| Date, time | `DatePicker` `.compact` when tight | Minute interval divides 60. |
| Short text | `TextField("Name", text: $name)` | Visible label, not placeholder only. Right `keyboardType`, `textContentType`, `submitLabel`. `SecureField` for secrets. |
| Long text | `TextEditor` | |

- Custom buttons need a visible press state. Disabled continue until required data exists.
- Menu items: verb phrase, title case, no articles, "..." when more input is needed, destructive last, about three groups, submenu one level.
- Context menu: never the only route, touch and hold reveals it, few items, destructive last.
- Switch outside SwiftUI (web): `<input type="checkbox" role="switch">`. Segmented: `role="radiogroup"`. Stepper: two 44 px buttons around `<input type="number">`.
- Web inputs: visible `<label>`, `type`, `inputmode`, `autocomplete`, `enterkeyhint`, `font-size: 16px` minimum so iOS Safari does not zoom on focus. Error in `role="alert"` linked by `aria-describedby`.

### Lists, empty states, progress, haptics

- Lists: short rows, minimal wrapping, `.listStyle(.insetGrouped)` on iPhone. Navigation lists keep the selected row highlighted. Disclosure indicator drills in, info button shows detail, do not mix. Swipe actions (`.swipeActions`) always duplicated in a menu or button.
- Counts: trailing `Text("\(n)").monospacedDigit().foregroundStyle(.secondary)` inside the row, or `.badge(n)` on a list row or tab (critical news only on tabs).
- Empty state: centred icon (large SF Symbol, `.secondary`), one title sentence, one line saying what to do next, one button with the add action. Never a blank screen.
- Progress: determinate (`ProgressView(value:total:)`) when duration is known, spinner when not, never frozen. Describe the task, not "Loading". Cancel when safe. Pull to refresh: `.refreshable { await reload() }`.
- Loading: show placeholders or cached content at once.
- Haptics: `.sensoryFeedback(.success, trigger:)`; success, warning, error for outcomes, selection for value changes. One haptic, one meaning. Never the only feedback.
- Gestures: tap activates, swipe scrolls or reveals, drag moves, touch and hold shows the context menu, pinch zooms, double tap zooms.

### Accessibility

| Setting | What to do | SwiftUI value |
|---|---|---|
| Larger Text | Reflow, stack, grow rows | `\.dynamicTypeSize` |
| Bold Text | Custom fonts swap to a bolder face | `\.legibilityWeight` |
| Increase Contrast | Higher-contrast colour variants | `\.colorSchemeContrast` |
| Reduce Transparency | Solid fills for glass and blur | `\.accessibilityReduceTransparency` |
| Reduce Motion | Fades, tight springs, no depth or blur transitions | `\.accessibilityReduceMotion` |
| Differentiate Without Color | Shape or label for status | `\.accessibilityDifferentiateWithoutColor` |

```swift
Button { fav.toggle() } label: { Image(systemName: fav ? "heart.fill" : "heart") }
    .accessibilityLabel(fav ? "Remove from favorites" : "Add to favorites")
HStack { Image(photo); Text(caption) }.accessibilityElement(children: .combine)
Image("flourish").accessibilityHidden(true)                       // decorative
Text("Orders").font(.title2).accessibilityAddTraits(.isHeader)
AccessibilityNotification.Announcement("3 items added").post()    // announce changes
withAnimation(reduceMotion ? .easeInOut(duration: 0.15) : .spring(duration: 0.4, bounce: 0.2)) { open.toggle() }
```
- Labels say what the control does, not how it looks. Every icon-only button needs one. Short unique screen titles, real headings, reading order top to bottom, leading to trailing.
- Charts and infographics: a concise text description. Custom icons: alternative text.
- Full keyboard path, visible focus ring (web: never `outline: none`, use `:focus-visible { outline: 3px solid Highlight; outline-offset: 2px }`). Escape or Command-Period cancels.
- Avoid auto-dismiss on a timer. No autoplay audio or video without controls. Never audio alone for key information.
- Right to left: mirror layout, back and forward arrows, sliders and progress bars. Do not flip photos, logos, checkmarks, clocks. Digits inside a number never reverse.
- Web: `<button aria-label="Add to favorites" aria-pressed="false">`, decorative `<svg aria-hidden="true">`, `<div role="status" aria-live="polite">`, `alt` text describing what a chart shows. Media queries: `prefers-reduced-motion`, `prefers-contrast: more`, `prefers-reduced-transparency`, `forced-colors`.

### Wording

| Element | Rule |
|---|---|
| Buttons | Start with a verb. "Send", not "Let's do it!". Links name the destination ("Learn more about X"), never "Click here". |
| Alerts | Name the situation and the action: "Delete 3 photos?" with Delete and Cancel. |
| Errors | Beside the problem, no blame, say how to fix. No "Oops", no "we". |
| Empty states | Say what to do next and give the button. |
| Case | Title case or sentence case per element type, chosen once. |
| Possessives | "Favorites", not "Your Favorites". |
| Flows | "Get Started", then the same word each step (Continue or Next), end with "Done". |
| Input verb | "Tap" on touch, "click" with a pointer. |
| Hints | Show a format ("`name@example.com`"). Settings labels are practical names. |
| Permission strings | Specific purpose: "The app records during the night to detect snoring sounds." No "Turn on" call to action. |

| Before | After |
|---|---|
| Oops! We couldn't save your changes. | Changes weren't saved. Check your connection, then try again. |
| Click here to manage your account | Manage Account |
| Your Notifications | Notifications |
| Are you sure? OK / Cancel | Delete 3 photos? Delete / Cancel |
| Enable microphone | Record voice notes while you cook. |

Pre-screen before a permission prompt: one button that opens the system prompt. Ask in context, not at launch.

### Web page that feels at home on iPhone

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
  :root { color-scheme: light dark; font: 17px/1.3 system-ui, -apple-system, sans-serif; }
  body { margin: 0; padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
  button, a.btn { min-block-size: 44px; min-inline-size: 44px; touch-action: manipulation; }
  :focus-visible { outline: 3px solid Highlight; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
</style>
```
Real elements first (`<dialog>`, `<select>`, `<input type=date>`, `<details>`). Pointer Events, not mouse events. Do not intercept the left-edge swipe or block pinch zoom. Bottom bar: `padding-bottom: env(safe-area-inset-bottom)`. Pad content by the bar height. Hover never the only way to reveal a control.

## Procedure: building a screen

1. State the job of the screen in one sentence, plus platform, input and size range.
2. Choose navigation (tab bar, sidebar, split view, stack), then a component per task from the tables above.
3. Lay out with size classes and safe areas. Define compact, regular and largest-text behaviour.
4. Set type with text styles, colours by role with light, dark and increased-contrast values. Glass only on the control layer.
5. Define all states per control: default, pressed, focused, disabled, loading, error, empty, selected.
6. Add feedback (inline status, progress, haptic, undo), accessibility, then copy.
7. Run the review checklist, fix, re-run.

Short example, an iPhone list screen with toggles, counts, add action and empty state:
```swift
NavigationStack {
    List {
        ForEach($reminders) { $r in
            Toggle(isOn: $r.isOn) {
                VStack(alignment: .leading) { Text(r.title).font(.headline); Text("\(r.count) items").font(.subheadline).foregroundStyle(.secondary).monospacedDigit() }
            }
        }
    }
    .listStyle(.insetGrouped)
    .overlay { if reminders.isEmpty { VStack(spacing: 12) { Image(systemName: "bell").font(.largeTitle).foregroundStyle(.secondary); Text("No reminders yet"); Text("Add one to get started.").foregroundStyle(.secondary); Button("Add Reminder") { add() }.buttonStyle(.borderedProminent) } } }
    .navigationTitle("Reminders")
    .toolbar { ToolbarItem(placement: .primaryAction) { Button("Add", systemImage: "plus") { add() } } }
}
```

## Procedure: reviewing an existing screen

1. Capture at the smallest and largest widths, light and dark, default and largest accessibility text size.
2. Run the checklist. Walk the keyboard path and the VoiceOver order. Turn on Reduce Motion and Reduce Transparency. Press every button and gesture.
3. Rank findings: blocks use (unreachable control, clipped text, no contrast), breaks convention (wrong component, hidden primary action), polish.
4. Give each finding a fixed value or component and a code line.

## Review checklist

1. Targets at least 44 x 44 pt touch (28 dense Mac). Fail: a 24 px icon button with no padding.
2. Spacing about 12 pt around bezeled, 24 pt unbordered. Safe areas: nothing under the status bar, home indicator or bars.
3. Layout changes by width, not device or orientation. Fail: a phone layout stretched across a tablet window.
4. At xxxLarge and AX5 nothing clipped or overlapping, rows grow, inline items stack. Fail: fixed row height.
5. Text styles, nothing lighter than regular, nothing under 11 pt on iOS.
6. Contrast 4.5 : 1 (3 : 1 at 18 pt or bold) in both appearances. Colour roles, no hard-coded `#007aff`. Status never colour alone.
7. No in-app dark switch. Glass only on controls. Fail: a frosted card, or a solid bar behind floating controls.
8. Tab bar for sections only, never disabled tabs, no More. Toolbar: one primary action, trailing, title under 15 characters, standard Back.
9. Modals: one at a time, obvious dismissal, confirm before losing edits. Alerts: specific title, max three verb buttons, Cancel with destructive, not for undoable actions. Fail: "Error" with OK.
10. At most two prominent buttons. Press state, busy state. Text fields have visible labels, correct keyboard, secure field for passwords, validation near the field.
11. Lists: succinct rows, swipe actions duplicated, no delete only by swipe. Right control per the tables.
12. Feedback on every action, determinate progress when the duration is known, routine deletes undoable. Fail: "Are you sure?" on every delete.
13. Gestures standard, each with a visible alternative. Keyboard path, visible focus. VoiceOver labels, headings, order.
14. Motion purposeful, short, Reduce Motion variant. Haptics meaningful, never the only feedback.
15. Copy: verb buttons, no blame, next step in empty states. Permissions at first use, specific string.
16. RTL mirrors. Icons consistent weight, standard symbols. Launch screen matches the first screen, no splash advertising.
17. Platform fit: iPad uses width, Mac has menu bar commands and shortcuts, watch tasks fit a glance.

## Trade-offs

| Conflict | Resolve by |
|---|---|
| Brand colour versus system contrast | Brand in the accent and logo, system roles for text and surfaces, check 4.5 : 1 in both appearances |
| Dense information versus large text | Reflow and disclose progressively, never cap Dynamic Type |
| Fast gesture versus discoverability | Visible control first, gesture as shortcut |
| Glass look versus legibility | Regular glass for text-heavy areas, solid fallback under Reduce Transparency |
| Confirmation versus flow | Undo for routine and reversible, alert only for rare and irreversible |
| Many settings versus simple app | Choose defaults, keep task options in the task |

## Values that move

Re-check these live pages before relying on a number that matters, because OS releases change them:
- Typography and Dynamic Type sizes: https://developer.apple.com/design/human-interface-guidelines/typography
- Layout and safe areas: https://developer.apple.com/design/human-interface-guidelines/layout
- Colour and system colours: https://developer.apple.com/design/human-interface-guidelines/color
- Materials and Liquid Glass: https://developer.apple.com/design/human-interface-guidelines/materials
- App icons and specs: https://developer.apple.com/design/human-interface-guidelines/app-icons
- SF Symbols: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- Accessibility sizes and contrast: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Standard gestures and shortcuts: https://developer.apple.com/design/human-interface-guidelines/gestures and .../keyboards

The site is rendered by JavaScript. Each page also has a JSON form at `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/PAGE.json` (for example `layout.json`), which a script can read when a fetch of the normal page returns nothing.
