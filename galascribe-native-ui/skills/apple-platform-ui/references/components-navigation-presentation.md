# Components: navigation and presentation

Contents
Navigation: 1 Tab bars, 2 Sidebars, 3 Split views, 4 Toolbars and navigation bars, 5 Search fields
Presentation: 6 Sheets, 7 Popovers, 8 Alerts, 9 Action sheets, 10 Panels, 11 Windows
12 Choosing between them

Read from Apple's Human Interface Guidelines in December 2026. Navigation bars are now covered by the Toolbars page, which treats a navigation bar as a toolbar for moving through a hierarchy. SwiftUI code targets iOS 18 and iOS 26 as marked. Web code gives a version that follows the conventions without claiming to be native. Menus, buttons and the other controls are in components-controls.md. Extra detail for every page here (tab views, scroll views, page controls, share sheets, Mac data views, menu layouts) is in components-nav-more.md.

## 1. Tab bars

When to use: switch between top-level sections of an app, keeping each section's navigation state.
When not: for actions on the current content (use a toolbar), for filtering one view (segmented control), for more than a handful of sections (sidebar or adaptable tab bar).

Rules:
1. Navigation only, no actions.
2. Keep it visible while moving between sections, except under a modal.
3. Few tabs. Fewer is easier. A complex structure may use a sidebar or a tab bar that converts into a sidebar.
4. Avoid overflow. When tabs do not fit, the trailing one becomes More, which hides content.
5. Never disable or hide a tab, even if its content is empty: explain the emptiness.
6. Labels: single words where possible. Icons: SF Symbols, filled variants preferred. Icons sit above labels in compact width and beside labels in regular width.
7. Badges (red oval with a number or exclamation mark) only for critical new information.
8. Do not match tab colour to colourful content: use monochrome or a clearly different accent.
9. Platforms. iOS: floats at the bottom on Liquid Glass; can minimise on scroll and carry an accessory such as a mini player; can include a trailing search tab. iPadOS: at the top, fixed or convertible to a sidebar; allow customisation, with a default of five or fewer. visionOS: always vertical at the window's leading edge, expands on look, symbol plus label for each. tvOS: 68 pt high, top edge 46 pt from the screen top, cannot change. Menu button returns focus to the tab bar. macOS: no differences. watchOS: not supported.

SwiftUI:
```swift
TabView {
    Tab("Home", systemImage: "house") { HomeView() }
    Tab("Library", systemImage: "books.vertical") { LibraryView() }
    Tab("Account", systemImage: "person.crop.circle") { AccountView() }
        .badge(2)
    Tab(role: .search) { SearchView() }                    // iOS 26: trailing search tab
}
.tabViewStyle(.sidebarAdaptable)                            // tab bar on iPhone, sidebar option on iPad
.tabBarMinimizeBehavior(.onScrollDown)                      // iOS 26
```
Web:
```html
<nav class="tabbar" aria-label="Sections">
  <a href="/" aria-current="page"><svg aria-hidden="true">..</svg><span>Home</span></a>
  <a href="/library"><svg aria-hidden="true">..</svg><span>Library</span></a>
</nav>
```
```css
.tabbar { position: fixed; inset: auto 0 0 0; display: flex; justify-content: space-around;
  padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
  background: color-mix(in srgb, Canvas 70%, transparent); backdrop-filter: blur(20px) saturate(1.4); }
.tabbar a { min-inline-size: 64px; min-block-size: 44px; display: grid; place-items: center; font: 11px/1.2 system-ui; }
.tabbar a[aria-current="page"] { color: LinkText; }
@media (min-width: 900px) { .tabbar { position: static; flex-direction: column; } }  /* becomes a sidebar */
```
Pad the page content by the bar height so nothing hides under it. Keep each tab's scroll and route state when switching.

## 2. Sidebars

When to use: many top-level areas, or two levels of hierarchy, in wide windows (iPad, Mac, Vision).
When not: compact iPhone-width space; a tab bar is better and "provides more space to feature content".

Rules:
1. Show at most two levels. Deeper hierarchy: use a split view with a content list between sidebar and detail.
2. Group with disclosure controls when long. Short, noun labels for groups.
3. Use SF Symbols (or custom symbols, not bitmaps). Sidebar icons use the accent colour by default; fixed colours sparingly and with a reason (a Mail VIP icon in yellow). On macOS they follow the person's system accent.
4. Let people hide it using the platform gesture: iPadOS edge swipe, macOS button and View menu commands. Do not hide it by default.
5. Let people customise contents when it makes sense.
6. Extend rich content under the floating sidebar (horizontal scroll, or a background extension effect that mirrors adjacent content).
7. macOS: row height and glyph size follow the system sidebar-size setting (small, medium, large). Auto-collapse when the window shrinks. No critical actions at the bottom.
8. iOS and iPadOS: `sidebarAdaptable` tab view lets people switch between tab bar and sidebar. Use `NavigationSplitView` for sidebar-only. visionOS: a sidebar inside a tab must not change the selected tab.

SwiftUI:
```swift
NavigationSplitView {
    List(selection: $section) {
        Section("Library") {
            Label("Inbox", systemImage: "tray").tag(Section.inbox)
            Label("Favorites", systemImage: "star").tag(Section.favorites)
        }
        Section("Folders") { ForEach(folders) { Label($0.name, systemImage: "folder").tag($0) } }
    }
    .navigationTitle("Mail")
} detail: { DetailView(section: section) }
```
Web:
```html
<nav class="sidebar" aria-label="Library">
  <h2>Library</h2>
  <ul><li><a href="/inbox" aria-current="page">Inbox</a></li><li><a href="/fav">Favorites</a></li></ul>
  <details open><summary>Folders</summary> ... </details>
</nav>
```
Collapse to a drawer or a tab bar under about 700 px (a workable default), with a visible toggle button.

## 3. Split views

When to use: show several levels of a hierarchy at once (sidebar, list, detail), or supplementary panes (inspector, notes).
When not: compact widths on iPhone, because panes would wrap or truncate. Use a navigation stack instead.

Rules:
1. Persistently highlight the selection in each pane that leads to the detail, so people see the path.
2. Allow drag and drop between panes.
3. iPadOS: two or three vertical panes. Plan for narrow, compact and intermediate widths because windows resize fluidly. Navigation between panes must stay logical.
4. macOS: panes can be vertical, horizontal or both, with draggable dividers. Set sensible minimum and maximum sizes so the divider stays visible. Allow hiding a pane and give more than one way back (toolbar button, menu command and shortcut). Prefer the thin divider (1 pt).
5. tvOS: by default one third for the primary pane, two thirds for the secondary; half and half is allowed. One title above the whole view. Good for filter plus results.
6. visionOS: prefer a split view over a new window for supplementary info. watchOS: shows list or detail full screen. Show the most relevant detail first, and use a vertical tab view with the Digital Crown for several details.

SwiftUI: `NavigationSplitView(columnVisibility: $visibility) { Sidebar() } content: { List() } detail: { Detail() }`, `.navigationSplitViewStyle(.balanced)`.
Web: CSS grid `grid-template-columns: 240px minmax(280px, 360px) 1fr;` at wide widths, and a single column with routed screens when narrow.

## 4. Toolbars and navigation bars

When to use: title, navigation controls, and actions for the current view. A toolbar acts on content. A tab bar navigates between areas.

Rules:
1. Choose items deliberately. Do not crowd. Let the system manage overflow on iPad and Mac, and design which items move first. Do not add your own overflow menu, and avoid layouts that overflow by default.
2. Put less-important actions in a More menu. Include all actions in the toolbar if you can.
3. Allow customisation on iPad and Mac for apps with many actions.
4. Minimal backgrounds and tints. Let the content layer and a scroll edge effect do the separating. Do not give toolbar labels a colour similar to the content behind.
5. Standard components inside bars (concentric corner radii).
6. Titles: one per window or view, a word or short phrase under 15 characters. Not the app name. May be empty if the content already says it.
7. Back and Close: the standard symbols, never the words "Back" or "Close".
8. Actions: prefer simple recognisable symbols to text (but "Edit" is a word). Use symbols without extra borders. One prominent (primary) action, such as Done or Submit, trailing.
9. Three zones: leading (back, sidebar toggle, title, document menu; not customisable), centre (common controls, collapses to overflow), trailing (important actions, inspector buttons, search, More, primary action; always visible). Max about three groups.
10. Keep text-labelled buttons apart with fixed space so they do not read as one.
11. Keep the same grouping on all platforms.
12. iOS: only the most important items, a large title that collapses on scroll. iPadOS: a toolbar and tab bar can share the top. macOS: every toolbar item must also be a menu bar command; items have no bezel. visionOS: toolbar along the bottom edge, below it the window controls, symbol or text per item, no pull-down menus, no vertical toolbars, do not let a window shrink under the toolbar width. watchOS: toolbar buttons in the corners or bottom, and a scrolling button for secondary but important actions.

SwiftUI:
```swift
NavigationStack {
    List(items) { ItemRow(item: $0) }
        .navigationTitle("Orders")                 // large title by default on iOS
        .navigationBarTitleDisplayMode(.large)
        .toolbar {
            ToolbarItem(placement: .primaryAction) { Button("Add", systemImage: "plus") { add() } }
            ToolbarItem(placement: .secondaryAction) { Button("Sort", systemImage: "arrow.up.arrow.down") { sort() } }
            ToolbarItem(placement: .confirmationAction) { Button("Done") { done() }.buttonStyle(.borderedProminent) }
        }
}
```
Web:
```html
<header class="bar" role="banner">
  <button aria-label="Back" class="icon"><svg aria-hidden="true">chevron</svg></button>
  <h1>Orders</h1>
  <div class="actions"><button aria-label="Add" class="icon">+</button><button>Done</button></div>
</header>
```
```css
.bar { position: sticky; top: 0; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
       padding: max(8px, env(safe-area-inset-top)) 12px 8px; backdrop-filter: blur(20px); }
.bar h1 { font: 600 17px/22px system-ui; text-align: center; margin: 0; }
.icon { min-inline-size: 44px; min-block-size: 44px; }
```
For a large title that collapses on scroll, show 34/41 pt text at the top (the Large Title in the iOS table) and swap to the 17 pt headline in the bar when the page scrolls, using an IntersectionObserver.

## 5. Search fields

When to use: let people find content by typing.
Rules:
1. Placeholder text states what can be searched.
2. Search as they type. Offer recents before typing and predictions while typing.
3. Rank by relevance, group by category, allow filters. A scope bar chooses among clear categories (default to the broad one). Tokens turn a term into a selectable filter. Pair tokens with suggestions so people discover them.
4. iOS entry points: a search tab (standard tab with a landing page for discovery, or button appearance that opens the keyboard instantly), a toolbar field at the bottom (preferred when search is a priority and reachable) or top (when the bottom is busy), or an inline field next to the content it filters (pin it to the top bar on scroll).
5. iPadOS and macOS: trailing toolbar field for common cases (results show beside the selection), at the top of a sidebar to filter navigation, or as a sidebar or tab item for a discovery area. Focus the field on arrival, except on iPad with only the virtual keyboard. Keep both platforms consistent. Fields resize with the window.
6. tvOS: a keyboard screen with results below, give suggestions. watchOS: tapping opens a full-screen text input.

SwiftUI:
```swift
NavigationStack {
    List(results) { Text($0.title) }
        .searchable(text: $query, prompt: "Search orders")
        .searchSuggestions { ForEach(recents) { Text($0).searchCompletion($0) } }
        .searchScopes($scope) { Text("All").tag(Scope.all); Text("Open").tag(Scope.open) }
}
```
Web:
```html
<form role="search"><label class="sr" for="q">Search orders</label>
<input id="q" type="search" placeholder="Search orders" enterkeyhint="search" autocomplete="off" list="recents"></form>
```
Use `type="search"` for the clear button, debounce input by about 150 to 250 ms (workable default), keep the query in the URL.

## 6. Sheets

When to use: request specific information or finish a simple task before returning to the parent.
When not: long or complex flows (use a full-screen modal, a new window, or full screen), and anything that should stay visible alongside the main task (use a nonmodal sheet, panel or split view).

Rules:
1. One sheet at a time. Close the first before opening a second, and reopen the first afterwards if needed.
2. Buttons: Cancel (or Close) dismisses without saving; Done finishes or saves; Back steps back in a multi-step flow, it does not dismiss. If you show Done, also offer Cancel or Back. Never all three together.
3. iOS and iPadOS: Cancel on the leading edge of the top toolbar, Done on the trailing. A resizable sheet has detents: large (full) and medium (about half), plus custom. Add medium for progressive disclosure (a share sheet). Skip it when full height is more useful (compose). Show a grabber on resizable sheets (it also works with VoiceOver and cycles detents on tap). Swipe down dismisses. If there are unsaved changes, confirm with an action sheet. iPadOS: prefer page or form presentation, centred over a dimmed background.
4. macOS: a card with rounded corners floating on the dimmed parent window. People expect to interact with other windows of your app. Pick a good default size, allow resizing if useful. Use a panel for repeated input with visible results (find and replace).
5. visionOS: floats in front of the window, centred in view. Do not emerge from the bottom edge. Do not cover the whole window. watchOS: a full-screen sheet with material. Keep it brief. Use a symbol for custom dismiss labels. Do not make it look like hierarchical navigation.

SwiftUI:
```swift
.sheet(isPresented: $showNew) {
    NavigationStack {
        NewOrderForm()
            .navigationTitle("New Order").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { showNew = false } }
                ToolbarItem(placement: .confirmationAction) { Button("Done") { save(); showNew = false } }
            }
    }
    .presentationDetents([.medium, .large])
    .presentationDragIndicator(.visible)
    .interactiveDismissDisabled(hasUnsavedChanges)         // then confirm with a dialog
}
```
Web (`<dialog>`):
```html
<dialog id="new" aria-labelledby="t"><form method="dialog">
  <header><button value="cancel">Cancel</button><h2 id="t">New Order</h2><button value="done" autofocus>Done</button></header> ...
</form></dialog>
```
```css
dialog { border: 0; border-radius: 16px; padding: 0; inline-size: min(560px, 100% - 32px); }
dialog::backdrop { background: rgb(0 0 0 / .35); }
@media (max-width: 700px) { dialog { inset: auto 0 0; inline-size: 100%; border-radius: 16px 16px 0 0; } } /* bottom sheet */
```
Call `showModal()`. Escape closes. Return focus to the opener. Block background scroll. Confirm before discarding edits.

## 7. Popovers

When to use: a small amount of information or a few related actions, tied to a control, where a sidebar or panel would waste space.
When not: warnings (people miss or dismiss them, use an alert), compact iPhone widths (use a sheet), anything big.

Rules:
1. Arrow points at the control and the popover does not cover it or essential content.
2. Size to content. Animate size changes between condensed and expanded states.
3. Close button only when it adds clarity (Cancel or Done). Normally it closes on outside click or on selection. With multi-select it stays open until explicit dismissal.
4. Save work when a nonmodal popover closes automatically. Discard only on explicit Cancel.
5. One at a time, never nested. Nothing over a popover except an alert. Let one popover close and the next open with a single click.
6. macOS: allow detaching it into a panel, with minimal appearance change. Do not call it "popover" in help text.

SwiftUI: `.popover(isPresented: $show, arrowEdge: .bottom) { FilterView().frame(width: 280).presentationCompactAdaptation(.sheet) }`.
Web: the `popover` attribute and anchor positioning:
```html
<button popovertarget="f">Filter</button>
<div id="f" popover role="dialog" aria-label="Filter">...</div>
```
```css
#f { position-anchor: --btn; position-area: bottom span-right; margin: 8px; border-radius: 12px; }
```
Anchor positioning is not in every browser: fall back to JavaScript placement. On narrow screens switch to a sheet.

## 8. Alerts

When to use: critical, ideally actionable information, or a rare destructive action that cannot be undone.
When not: information only, common undoable actions (even destructive), at app start.

Rules:
1. Title says what happened and why, specific, at most two lines. Not "Error". Sentence-style with period if a full sentence, title-style without period if a fragment.
2. Message only if it adds value. Do not explain the buttons.
3. At most three buttons. Titles one or two words, verbs related to the message ("Erase", "Convert"). "OK" only for purely informational alerts. Never "Yes" or "No". Always "Cancel" for the cancel button.
4. Place the default (most likely) button trailing in a row or top in a stack. Cancel leading or bottom.
5. Destructive style on a button that does something the person did not directly choose. When they deliberately chose the destructive command (Empty Trash), skip the destructive style so Return confirms their intent.
6. With a destructive action always include Cancel. Do not make Cancel the default. For an alert with no good default, make none the default. A single default button is "Done", not "Cancel".
7. Allow Escape or Command-Period on keyboards.
8. A text field only if it resolves the situation (password).
9. iOS: use an action sheet for choices related to an action they started. Do not let an alert scroll. macOS: app icon shown by default, optional suppress checkbox and Help button, caution symbol sparingly. visionOS: accessory view up to 154 pt high with 16 pt corners.
10. Never more than one alert at once.

SwiftUI:
```swift
.alert("Delete 3 photos?", isPresented: $confirm) {
    Button("Delete", role: .destructive) { deletePhotos() }
    Button("Cancel", role: .cancel) { }
} message: { Text("You can't undo this.") }
```
Web: `<dialog role="alertdialog" aria-labelledby aria-describedby>`, focus the safest button, trap focus, Escape cancels, label buttons with verbs.

## 9. Action sheets

When to use: offer choices related to an action the person just started (cancel an edit: Save Draft, Delete Draft, Keep Editing), or confirm a destructive choice from a menu.
When not: unexpected problems (alert), a menu the person opened on purpose (menu).

Rules:
1. Short single-line title, message only if needed.
2. Destructive choices use the destructive style and sit at the top. Cancel at the bottom (upper-left on watchOS). SwiftUI's confirmation dialog adds Cancel for you.
3. Few options. Avoid scrolling: at most four buttons including Cancel on watchOS, and aim low elsewhere.
4. Not supported on visionOS.
5. On iPad it appears as a popover next to its source.

SwiftUI:
```swift
.confirmationDialog("Discard this draft?", isPresented: $show, titleVisibility: .visible) {
    Button("Delete Draft", role: .destructive) { discard() }
    Button("Save Draft") { saveDraft() }
    Button("Keep Editing", role: .cancel) { }
}
```
Web: a bottom sheet of full-width buttons on narrow screens, destructive first in red, a separate Cancel row.

## 10. Panels (macOS)

When to use: quick access to controls or info for the current content: inspectors, fonts, colours, find. Less prominent than the main window and not in the Window menu document list.
When not: elsewhere on other platforms. Use a modal view, popover, or nonmodal sheet there.

Rules: short title that names its purpose. Simple adjustment controls. Show and hide with the context (when the app is active or the document is front). No minimise button. Prefer standard panels to HUD panels, and use HUD only for media-focused apps or when a standard panel would hide essential content. Within HUD use little colour and keep it small. Keep one style when modes change. Refer to panels by title.

SwiftUI (macOS): `.inspector(isPresented: $show) { InspectorView() }`.
Web: a docked aside with `role="complementary"` and a toggle, or a draggable `<dialog>` non-modal (`show()` not `showModal()`).

## 11. Windows (iPadOS, macOS, visionOS)

Types: primary window (main navigation and content) and auxiliary window (a task or area).

Rules:
1. Windows must resize fluidly for multitasking.
2. Open a new window when a task is self-contained or to compare content. Offer "open in new window". Do not build custom window chrome.
3. Use the word "window" in text.
4. iPadOS: windows are full screen or windowed (person's choice). Do not let window controls overlap toolbar items. Allow a gesture to open content in a new window. Multiple windows must be supported.
5. macOS: a window has a frame (title, controls, toolbar) and a body. States: main, key, inactive, each with its own appearance, so use system appearances. Keep important actions off the bottom edge.
6. visionOS: default window uses glass (keep it), plus the volumetric style for 3D. Pick an initial size that avoids empty areas, and set min and max sizes. Minimise depth of 3D content inside a window. Volumes: for rich 3D content, with a baseplate and dynamic scaling.

SwiftUI: `WindowGroup(id: "detail", for: Item.ID.self) { $id in DetailView(id: id) }`, then `openWindow(id: "detail", value: item.id)`.
Web: `window.open` only on user action. Prefer in-page navigation and let people open a link in a new tab via a normal anchor.

## 12. Choosing between them

| Need | Compact (phone) | Regular (tablet, desktop) |
|---|---|---|
| Top-level sections | Tab bar | Sidebar or tab bar that converts to a sidebar |
| Drill down | Navigation stack with Back | Split view (sidebar, list, detail) |
| Actions on the view | Toolbar, More menu | Toolbar, trailing |
| Small task or form | Sheet, medium or large detent | Centred sheet or popover |
| Small info tied to a control | Sheet | Popover |
| Critical decision | Alert | Alert |
| Choices after an action | Action sheet | Action sheet as popover |
| Repeated inspector use | Nonmodal sheet | Panel or inspector pane |
