# Mac and iPad menu bar, edit menus, Dock menus, Apple Pencil and Scribble

Contents:
1. Menu bar: structure and rules
2. App menu
3. File menu
4. Edit menu
5. Format, View, app-specific, Window, Help menus
6. Dynamic menu items
7. Menu bar on iPadOS and macOS, menu bar extras
8. Edit menus (the popup on selected content)
9. Dock menus
10. Apple Pencil: marking, hover, double tap, squeeze, barrel roll
11. Scribble and custom drawing

Web: a web app with desktop-class commands should give them one discoverable home (a command menu or menu bar with shortcuts shown), keep disabled items visible instead of hiding them, and offer every command elsewhere too.

## 1. Menu bar: structure and rules

Mac menu bar and iPad menu bar share order and items, so Mac patterns teach iPad users. Order, left to right: YourAppName, File, Edit, Format, View, app-specific menus, Window, Help. macOS adds the Apple menu on the leading side and menu bar extras on the trailing side.

Rules:
1. Support the system menus and their order. The system implements many standard items (Edit > Copy for selected text in a standard field).
2. Always show the same items. Disable inapplicable ones instead of hiding them, so people learn what the app can do.
3. Use the system's icons for standard actions (Copy, Share, Delete).
4. Keep the standard shortcuts for standard items (Copy, Cut, Paste, Save, Print). Add custom shortcuts only when needed.
5. Menu titles: one short word. If several words, title-style capitalization.

## 2. App menu

The bar shows the app name in bold. Items in order:
1. About YourAppName: first, in its own group (separator after). Short name, 16 characters or fewer, no version number in the name.
2. Settings...: app-level settings only. Document-specific settings go in File. On iPadOS it opens the app's page in system Settings. Custom app-config items go after it in the same group.
3. Services (macOS only).
4. Hide YourAppName, Hide Others, Show All (macOS only). Use the same short app name.
5. Quit YourAppName (Option changes it to Quit and Keep Windows).

## 3. File menu

Rename or drop it if the app handles no files. Order and rules:
- New Item: name the item type (Calendar uses Event and Calendar).
- Open: ellipsis if more input is needed.
- Open Recent: submenu with Clear Menu. List recognizable file names, not paths, newest first.
- Close (Option gives Close All). In tabbed windows Close Tab replaces it (Option gives Close Other Tabs). Consider a Close Window item.
- Close File: for apps with several views of one file.
- Save: autosave periodically. New document asks for name and place. Offer format choice as a pop-up in the Save sheet.
- Save All, Duplicate (Option gives Save As). Prefer Duplicate to Save As, Export, Copy To, Save To, since those hide the relationship between the original and the new file.
- Rename..., Move To..., Export As... (name, location, format; the current document stays open; use only for formats the app does not usually handle), Revert To (version submenu and browser when autosave is on), Page Setup... (document-specific print parameters only; global or frequent ones such as printer or copies belong in Print), Print... (standard panel).

## 4. Edit menu

Useful even in apps without documents. Decide whether Find belongs here or in File (for apps that search files or objects).
Order: Undo, Redo, Cut, Copy, Paste, Paste and Match Style, Delete, Select All, Find, Spelling and Grammar, Substitutions, Transformations, Speech, then Start Dictation and Emoji and Symbols (the system appends these two).
- Undo and Redo name their target ("Undo Paste and Match Style", "Undo Typing").
- Paste leaves the clipboard unchanged so it can repeat. Cut replaces the clipboard. Delete does not touch it, and is named Delete (not Erase or Clear) to match the Delete key.
- Standard submenus: Find (Find, Find and Replace, Find Next, Find Previous, Use Selection for Find, Jump to Selection); Spelling and Grammar (Show, Check Document Now, Check While Typing, Check Grammar With Spelling, Correct Automatically); Substitutions (Show Substitutions, Smart Copy/Paste, Smart Quotes, Smart Dashes, Smart Links, Data Detectors, Text Replacement); Transformations (Uppercase, Lowercase, Capitalize); Speech (Start and Stop Speaking).

## 5. Format, View, app-specific, Window, Help menus

Format (omit if no formatted text): Font submenu (Show Fonts, Bold, Italic, Underline, Bigger, Smaller, Show Colors, Copy Style, Paste Style) and Text submenu (Align Left, Center, Justify, Align Right, Writing Direction, Show Ruler, Copy Ruler, Paste Ruler).

View: appearance of all windows, not window navigation. Provide it even with a subset (only Enter/Exit Full Screen if that is all). Show/hide items must show the current state (Show Toolbar vs Hide Toolbar). Order: Show/Hide Tab Bar, Show All Tabs/Exit Tab Overview, Show/Hide Toolbar, Customize Toolbar, Show/Hide Sidebar, Enter/Exit Full Screen.

App-specific menus sit between View and Window.
1. Provide them for custom commands. People look in the menu bar first, shortcuts attach there, and Full Keyboard Access reaches them. Never omit even advanced commands.
2. Mirror the app hierarchy (Mail: Mailbox, Message, Format).
3. Order from most general or common to most specialized.

Window: navigate, organize, manage windows (not appearance, not closing). Provide it even with one window, with Minimize and Zoom for Full Keyboard Access. Offer panel show and hide items (not font or color panels, since Format has them). Order: Minimize (Option: Minimize All), Zoom (Option: Zoom All; do not use it for full screen), Show Previous Tab, Show Next Tab, Move Tab to New Window, Merge All Windows, Enter/Exit Full Screen (only if there is no View menu), Bring All to Front (Option: Arrange in Front), then open windows in alphabetical order (no panels or modal views).

Help (trailing end): Help Book content gets a search field. Items: Send YourAppName Feedback to Apple, YourAppName Help, then after a separator extras (registration, release notes). Keep the count small, or link extras from the help content.

## 6. Dynamic menu items

An item that changes when a single modifier (Control, Option, Shift or Command) is held (Minimize becomes Minimize All).
1. Never the only way to do a task.
2. Mainly in menu bar menus, not context or Dock menus (even less discoverable).
3. One modifier only.
4. Menu width fits the widest item including the dynamic ones.

## 7. Menu bar on iPadOS and macOS, menu bar extras

| | iPadOS | macOS |
|---|---|---|
| Visibility | Hidden until revealed (pointer to top edge, or swipe down) | Visible by default |
| Alignment | Centered | Leading side |
| Menu bar extras | None | System and custom |
| Window controls | In the menu bar when the app is full screen | Never |
| Apple menu | None | Always |
| App menu | No About, Services, hide items | Full |

iPadOS rules: the bar takes the status bar's vertical space. Because it is hidden in full screen, every function must also be reachable in the UI. Dynamic items need a hardware keyboard, so offer other ways. Do not use the menu bar as a catch-all. Settings opens the iPadOS Settings page, so link in-app preferences with a separate item below it. For tab navigation add each tab to View with key bindings. Group items into submenus more often, because rows are taller on iPad.

macOS: the Apple menu cannot be changed. When space is tight, the system shrinks spacing and may truncate titles, and prioritizes menus. In full screen the bar hides until the pointer goes to the top. Menu bar height is 24 pt.

Menu bar extras (an icon while the app runs, on the opposite side from app menus):
1. Use a symbol or interface icon (black and clear shapes the system recolors).
2. Show a menu, not a popover, unless the function is too complex for a menu.
3. Let people choose to add it (settings, or an option during setup).
4. Never rely on its presence. The system hides extras to make room.
5. Also expose the function elsewhere, such as a Dock menu.

## 8. Edit menus (the popup on selected content)

Applies to text, images, files, contacts, charts, map locations. iOS, iPadOS and visionOS detect data types and add actions (an address adds Get directions).
- iOS: compact horizontal list on touch and hold or double tap, chevron expands to a vertical menu.
- iPadOS: compact on touch. Opens as a context menu when revealed with keyboard or pointer.
- macOS: context menu plus the Edit menu.
- visionOS: pinch-and-hold gesture opens a horizontal bar, or a context menu.
- None on tvOS and watchOS.

Rules:
1. Use the system edit menu, not a copy of it.
2. Reveal it by the platform's standard interaction (touch and hold, pinch and hold, secondary click).
3. Show only relevant commands. Hide or dim ones that do not apply (no Copy or Cut without a selection, no Paste with nothing to paste).
4. Put custom commands next to related system ones (formatting commands after system ones in the format section). Not too many.
5. Let people select and copy non-editable content text (captions, status posts), not control labels.
6. Support undo and redo, since menus do not confirm.
7. Do not add controls that duplicate edit menu items.
8. Distinguish Delete from Cut (Cut copies to the pasteboard first).
9. Custom labels are short verbs or verb phrases.
10. iOS and iPadOS: it must work in both the compact and the vertical style. You may move it so it does not cover important content (above or below the selection by default, with a pointer you cannot restyle).

## 9. Dock menus

Secondary click on the Dock icon. Contains system items (they vary with whether the app is open) and custom ones. iOS and iPadOS use Home Screen quick actions instead.
1. Label items briefly and group them logically.
2. Offer every custom item elsewhere too (menu bar, UI).
3. Put high-value items: open or recent windows, plus a few actions useful when the app is not frontmost or has no windows (Mail: Get New Mail, Compose, and windows).

## 10. Apple Pencil: marking, hover, double tap, squeeze, barrel roll

Pencil gives pixel-level precision for notes, sketching, painting and markup, and works as a pointer.
Rules:
1. Support what a real pencil does (writing in margins).
2. Let people switch between Pencil and finger freely. All controls must respond to Pencil, or they seem broken or the battery seems dead. (Scribble is Pencil only.)
3. Mark the instant the Pencil touches. No button press or mode first.
4. Use tilt (altitude), force (pressure), orientation (azimuth) and roll to vary stroke width and intensity. Tie pressure to continuous properties such as opacity or brush size, and keep it simple.
5. Show direct connection: the Pencil manipulates the content it touches. No disconnected actions elsewhere on screen.
6. Work for left and right hands. Do not place controls where a hand covers them, or let people move them.

Hover:
1. Preview what a touch will make (size and color of the mark). Do not keep changing the preview with height, which distracts and clarifies nothing.
2. Never start an action from hover. It is imprecise, and unintended destructive actions are bad.
3. Preview a mid-range value for dynamic properties. Maximum may cover the area, minimum may be invisible.
4. Good for contextual menus near the marking point (tool sizes on a gesture or modifier key).
5. Show the preview for Pencil only, not also for a pointer.

Double tap:
1. Default toggles between the current tool and eraser. People may set it to the previous tool, show or hide the color picker, or nothing. Honor the setting where it applies. Otherwise use it for a mode change (raise and lower in a mesh tool).
2. For custom behavior, provide a control to choose it, show which mode is active, make it discoverable, and keep it off by default.
3. Do not modify content with it. Accidental double taps happen. Prefer easily undone actions, never data loss.

Squeeze (Pencil Pro):
1. People may map it to a Shortcut instead of an app action. It works only when the iPad screen is on and the Pencil is not touching it, so the person may not see the result.
2. One quick, discrete action. Holding or repeated squeezes tire people.
3. Show any UI (a contextual menu) near the Pencil tip.
4. Nondestructive and easily undone.

Barrel roll (Pencil Pro): changes the mark type while marking (highlighter angle in Notes). Use it only for marking behavior, never navigation or other controls.

## 11. Scribble and custom drawing

Scribble lets people write in any text field, with fast, private on-device recognition. It works by default in standard text components (text fields, text views, search fields, editable web content), except password fields.
1. Custom text fields: no tap or selection before writing.
2. Offer it wherever text feels natural, even without a field (Reminders: write in blank space below the last item).
3. No autocompletion text while writing. Hide placeholder at the first stroke.
4. Keep the field stationary while writing. Defer moves or resizes until a pause.
5. No autoscroll while writing or selecting.
6. Give enough room: enlarge the field before or in a pause, never during writing.

Custom drawing with PencilKit (low latency, tool picker, ink palette):
1. Canvas colors adapt to Dark Mode. When drawing over existing content (a PDF, a photo), turn that adaptation off so the markup stays sharp and visible.
2. In compact environments the tool picker has no undo and redo, so add buttons in a toolbar. Also support the three-finger undo and redo gesture.
