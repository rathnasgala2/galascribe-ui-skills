# Components: navigation and presentation, additions

Contents: 1 Tab bar details. 2 Sidebar and split view details. 3 Tab views. 4 Toolbar details. 5 Search entry points. 6 Sheet, popover, alert, action sheet details. 7 Scroll views. 8 Page controls. 9 Activity views and share extensions. 10 Mac data views: outline, column, path, token. 11 Boxes and disclosure controls. 12 Menus, context menus, pop-up and pull-down buttons.

This file extends components-navigation-presentation.md. Where a rule is already there, only the missing detail is added.

## 1. Tab bar details

- iOS: when a tab bar carries an accessory (a mini player), it can minimise on scroll and move the accessory inline. People leave the minimised state by tapping a tab or scrolling to the top.
- iPadOS: let people customise the bar (add favourites, remove rarely used items). If you allow it, ship a default of five or fewer so compact and regular widths match. To show a sidebar that cannot turn back into a tab bar, use a split view with a sidebar, not a tab view.
- tvOS: the bar is translucent and only the selected tab is opaque. The focused, selected tab gets a drop shadow. Height 68 pt and top edge 46 pt from the screen top, neither changeable. You may set a background tint, colour or image, fonts (the selected item may differ), selected and unselected tints, and extra button icons such as settings or search. Overflow fades out at the right edge, and at the left edge once the bar scrolls. People can scroll the bar off screen when the tab holds one main view. When the tab holds a split view, the bar stays pinned. Menu on the remote always returns focus to the bar. Live-viewing apps order tabs: live content, then recorded content (cloud DVR), then the rest.
- visionOS: the bar expands when looked at. Symbols always show, labels show on expansion, so give both and keep labels short. An expanded bar can cover content for a moment.

## 2. Sidebar and split view details

- iOS and iPadOS sidebars: start with a tab bar, because it leaves more room for content. The convertible tab-view style lets you choose which form opens first and shows a button to switch. It resizes with rotation and window size. Without SwiftUI, use the sidebar appearance of a collection view list layout.
- The accent colour of sidebar icons is the person's system accent on Mac. Fixed colours work only when sparse and meaningful.
- Split views: a pane that leads to the detail shows a persistent selected state. tvOS: one title above the whole view. If the secondary pane holds a collection, centre the title. If it holds one main view, put the title above the primary pane so the content gets room. watchOS: show the most relevant detail on launch (by place, time or recent action). Put several detail pages in a vertical tab view so the Digital Crown pages through them, with a page indicator beside the crown.
- visionOS: show extra information in a split view, not a new window. A new window can confuse positioning and forces you to manage view relationships. Use a sheet for a small required task.

## 3. Tab views (macOS panes)

A tab view shows mutually exclusive panes in one area, switched by a tabbed control. Not for iOS, iPadOS, tvOS or visionOS (iOS: use a segmented control instead). watchOS shows tab views as pages.
- Use it for closely related areas of content. Each pane must be self-contained: controls in a pane change only that pane.
- Label each tab with a noun or short noun phrase in title case (a verb phrase is acceptable if it fits). The label should let people predict the pane.
- Do not switch tabs with a pop-up button: it needs two clicks and hides the choices. Exception: too many panes for tabs.
- No more than six tabs. With more than six, change the design, for example a pop-up button of view options.
- Anatomy: the tabbed control sits on the top edge. You may hide it if code switches panes. With it hidden, the content area can be borderless (solid or transparent), bezeled or lined. Inset the tab view with a margin of window body on all sides. Edge-to-edge is unusual.

## 4. Toolbar details

- Toolbars may hide for focus. Do it contextually and give a reliable way to bring them back.
- Window titles: give each window a useful title so people can tell windows apart. Notes leaves the title empty for a single window (the first line says it) but titles separate windows with the first line. Never use the app name. Under about 15 characters.
- The leading edge holds back, sidebar toggle, title, then an optional document menu (Duplicate, Rename, Move, Export) that acts on the whole document. Leading items are never customisable. Centre items are customisable and collapse into the system overflow menu. Trailing items stay visible at every size.
- Group by function and frequency (Keynote: presentation, playback, insert). Put navigation and critical actions (Done, Close, Save) in their own distinct group.
- Do not hand-build an overflow menu. Define which items overflow first. A More menu is for lower-priority actions, and only if needed.
- Prefer system symbols without your own borders. The section already draws a container and the system draws hover and selected states. Use the prominent style for one primary action (Done, Submit) on the trailing side.
- Custom components inside a bar need corner radii concentric with the bar.
- visionOS: the toolbar sits at the bottom edge, above the window controls, in a plane slightly in front of the window, with a variable blur behind it. Each item is a symbol or a text label. A symbol item reveals its label on look. Use the system toolbar. No vertical toolbar (tab bars are vertical). Keep windows from shrinking below the toolbar width, because there is no menu bar. In a modal state show context controls, and restore the standard set on exit. Avoid pull-down menus there: they can cover the window controls.
- watchOS: toolbar buttons go in the top corners or along the bottom, and stay put while content scrolls under them. A scrolling toolbar button stays hidden until the person scrolls up. Use it for an important action that is not the view's main purpose (New Message at the top of the Inbox).

## 5. Search entry points

- Search tab, standard style: opens a landing page with suggestions and categories before typing. Choose it for rich content people explore. Search tab, button style: focuses the field and raises the keyboard at once, then returns to the previous tab. Choose it for quick lookups.
- Toolbar search: an expanded field or a toolbar button that animates into a field above the keyboard. Prefer the bottom when room allows and search is a priority (Settings, Mail, Notes). Prefer the top when a bottom stack matters (Wallet passes) or no bottom toolbar exists.
- Inline search: sits next to the content it filters and signals local scope (a library filter inside an app whose main search is a tab). Place it above the list and pin it to the top bar on scroll.
- iPadOS and macOS: trailing toolbar search for split views, results beside the kept selection. Sidebar-top search to filter navigation (Settings). A sidebar or tab item for a discovery area. Focus the field on arrival, except on iPad with only the on-screen keyboard. In a compact iPad window, move search to where it is useful (above the content list).
- Scope bars move from broad to narrow and default to the broad scope. Tokens turn a term into a selectable filter, and suggestions teach which tokens exist.

## 6. Sheet, popover, alert, action sheet details

- Sheets: on iOS and iPadOS a sheet can be modal or nonmodal (Notes formatting). Elsewhere it is always modal. Supplying only the medium detent stops it growing to full height. The grabber taps through detents and works with VoiceOver. Compose sheets stay full height.
- macOS sheets: a rounded card on a dimmed parent. On open, bring the parent forward (with its document panels). Let people still bring other app windows forward. People rarely resize sheets, so pick a good default size.
- visionOS sheets: centre in view, dim the parent, never cover most of the window.
- watchOS sheets: full screen with a blurring material. Use a sheet only when you need a custom title or content, otherwise an alert or action sheet. Use a symbol for a custom dismiss label, and avoid text that looks like a page title.
- Popovers: use when a sidebar or panel would waste space. The help text says "Select the Show button", not "the popover". Detaching a popover into a panel should barely change its look. Not on compact iPhone widths.
- Alerts: can include a text field (iOS, iPadOS, macOS, visionOS), an icon and accessory view (macOS, visionOS), a suppression checkbox and Help button (macOS). Alert text states what happened and why in two lines at most. If button advice is needed, say "choose" and name the exact button. Cancel by Escape or Command-Period (all but tvOS, where Menu cancels). Avoid an alert tall enough to scroll. The caution symbol is for unexpected data loss only, not for save or empty-trash. visionOS: in the Shared Space the alert floats slightly forward of the window and stays anchored if the window moves. In a Full Space it centres in view.
- Action sheets: not for visionOS. On iOS and iPadOS prefer one to a menu when people just started an action. Menus appear when people ask for them. watchOS styles: default, destructive, cancel. At most four buttons including Cancel (three choices).

## 7. Scroll views

- Keep system scroll gestures, keyboard shortcuts and elastic indicators. Hint that content continues by showing partial content at the edge.
- Never nest scroll views of the same orientation. Different orientations are fine.
- Page-by-page scrolling: define the page (usually the view height or width) and subtract an overlap (a line of text, a row of glyphs) to keep context.
- Scroll automatically only when needed and only as far as needed: after a search selects text, when typing starts offscreen, when a drag selection passes the edge, or when a selection must be visible before acting.
- Zoom: set sensible minimum and maximum scale.
- Scroll edge effect (iOS, iPadOS, macOS): only when a scroll view sits behind floating controls. It does not darken or block. Prefer the automatic style, which is more opaque for toolbars with many controls, loose text, and pinned table headers. Test the soft style for legibility. One effect per view. In split panes each may have one, kept the same height.
- iOS and iPadOS: a page control with a paging scroll view means hiding the indicator on the same axis.
- macOS: a scroll indicator is a scroll bar. In a panel you may use small or mini bars, all the same size.
- tvOS: no indicators, the system scrolls to keep focus visible.
- visionOS: the indicator is small and fixed (trailing edge centre for vertical, bottom edge centre for horizontal). Dragging it opens a jog bar with ticks that speed up and slow down. It is a little thicker than on iOS, so widen tight margins. Look to Scroll must be added per view, suits reading and browsing, and not dense or precise lists. Be consistent across similar views, give clear edges (full width or height preferred), and remove parallax and scroll-driven effects first.
- watchOS: prefer vertical scrolling with the Digital Crown. Use tab views for pages. Keep each page to one screen height, and put variable-height pages after fixed ones. The page indicator grows into a scroll indicator on a long page.

## 8. Page controls

A row of dots for an ordered flat list of pages. Not for hierarchy or non-sequential pages.
- Centre it horizontally near the bottom. About 10 dots is the readable limit. Beyond that use a grid.
- Customise the indicator image only if it adds meaning (bookmark.fill for bookmark pages). One special page (current location) may have its own image. At most two image types. Simple shapes only, no negative space, text or inner lines. Do not tint: the system colour keeps the current page visible.
- iOS and iPadOS: tap the leading or trailing side of the current dot to step, or scrub by dragging. iPadOS pointer can hit a single dot. Scrubbing past the end jumps to first or last. Animate the page change for taps only, never while scrubbing.
- Backgrounds: automatic (shows while interacting, for secondary use), prominent (always, only when it is the primary navigation), minimal (never, and then do not support scrubbing).
- tvOS: for full-screen peer pages, avoid extra controls that hurt focus. visionOS: shows position, not interactive. watchOS: bottom for horizontal paging, beside the crown for vertical.

## 9. Activity views and share extensions

- A share sheet (iOS, iPadOS, visionOS, not macOS) is a sheet or popover listing share targets and actions. App-specific actions come first. People can edit the list.
- Open it with the standard Share button only. Do not add a duplicate of a system action (Print). If yours differs, name it ("Print Transaction"). Titles are one verb or short phrase, without a company or product name. Custom icon: centre in about 70 x 70 px, or use a symbol. Exclude system actions that do not apply.
- Share extension: use the system composition view. Action extension: name your app and echo your interface. Keep tasks to a few steps (one tap to post). Do not stack another modal on the extension (an alert is the only exception). Share extensions use the app icon. Action extensions use a symbol or clear template icon.
- Long tasks continue in the background and report status in the main app. Notify about a problem, not about completion.
- macOS has no activity view. Share extensions show from a toolbar Share button or context menu. Action extensions from hover on embedded content, a toolbar button or a Finder quick action.

## 10. Mac data views

- Outline view: hierarchy in the first column only, other columns hold attributes. Use a table for non-hierarchical data. Give columns headings (nouns, title case, no colon), always when there are several columns. Click a heading to sort. Sorting the primary column sorts at every level. A second click reverses. Let people resize columns. Option-click on a disclosure triangle expands all children. Remember expansion state. Alternate row colours in wide multi-column views. Single click edits a cell, double click can open it. Truncate in the middle so both ends stay visible. Offer a toolbar search field for long lists.
- Column view (browser): a deep hierarchy with frequent back and forth, no sorting need. Root in the first column. Parent rows carry a triangle. Show a preview and facts (dates, type, size) for a leaf item. Let people resize columns. On iPadOS and visionOS use a split view instead.
- Path control: shows a file path. Standard style (a linear list that hides middle names when too long) or pop-up style (a menu with root, parents and the item, plus Choose when editable). Place in the window body, not the toolbar or status bar.
- Token field: a text field that turns text into tokens (comma by default, add Return if useful). Tokens can be dragged to reorder or move, and can carry a context menu. Tune the suggestion delay so suggestions do not distract while typing.

## 11. Boxes and disclosure controls

- Box: keep it small compared with its container. Mark subgroups with padding and alignment, not nested boxes. Title is optional: a brief phrase in sentence case, no ending punctuation (a settings pane uses a trailing colon). The title helps VoiceOver users. iOS and iPadOS use the secondary and tertiary background colours. macOS puts the title above the box.
- Disclosure: put what most people need on top, advanced options hidden by default.
- Disclosure triangle: points sideways from the leading edge when closed and down when open. Label what it reveals ("Advanced Options").
- Disclosure button: points down when closed and up when open. Place it next to what it reveals. One per view.
- iOS, iPadOS and visionOS get disclosure controls from the SwiftUI disclosure group.

## 12. Menus

- Labels: verb phrase for an action, title case, no articles (a, an, the). Dim unavailable items, but keep the menu or submenu itself openable. Add an ellipsis when the command needs more input.
- Icons: standard icons for common actions. Add icons sparingly, and give all items in a group an icon or none. Skip an icon if none is clear.
- Order: important and frequent first. Keep related commands together (Paste and Match Style stays beside Paste). Use separators between groups. Long menus: split or use a submenu. Dynamic lists (history, bookmarks) may be long and scroll.
- Submenus: only for a term repeated in more than two items in a group (Sort by Date, Score, Time becomes Sort by with three items). One level. About five items at most. Use a submenu, not indentation.
- Toggles: a changing label (Show Map, Hide Map), a verb if the label is ambiguous (Turn HDR On), both items when seeing both helps, a checkmark for attributes, and a Plain item to clear several attributes.
- iOS and iPadOS layouts: small (four symbol-only items in a top row), medium (three items with symbol over short label), large (a list, the default). Use medium for three key actions (Scan, Lock, Pin). Use small only for tightly related actions such as Bold, Italic, Underline, Strikethrough.
- visionOS menus: small or large layouts, shown near the content they control, because people look at an item before tapping. Prefer the subtle breakthrough effect. A prominent one over the whole scene can cause discomfort. Full occlusion can hide the menu.
- In-game menus: use the platform's normal interaction, and scale targets so they stay tappable on small screens.
- Context menus: relevant items only, short, consistent across the app, and duplicated in the main interface (toolbar or menu bar). One submenu level. Hide unavailable items (macOS may dim Cut, Copy, Paste). Put frequent items near where the touch opened the menu and reverse order if the menu opens upward. No shortcut hints. About three groups at most. Destructive items go last and red on iOS, iPadOS, visionOS. A title only when it clarifies (a count of selected messages). Use system icons. Do not give the same item both a context menu and an edit menu. iPadOS may use it to create objects (new folder in empty space). Previews should be graphical, with a clipping path that matches the image shape so corners do not jump. visionOS: use a context menu instead of a panel to save windows, and keep it shorter than the window (it can hide window controls).
- Pop-up button: a flat list of mutually exclusive choices. Offer a useful default, let the label or an intro predict the options, use a Custom entry for rare cases (with help text below). Use a pull-down button for actions, multi-select or submenus. iPadOS: inside a popover or modal, a pop-up button can replace a disclosure indicator for a small set of options.
- Pull-down button: items related to the button's purpose (Add, Sort, Back history). Do not hide all primary actions in one. Aim for three or more items, otherwise use buttons or toggles. A menu title only if it adds meaning. Destructive items are red and confirm through an action sheet (iOS) or popover (iPadOS). Item icons when they help. Long press can open it (Tabs button). A More button saves space but hurts discoverability.
