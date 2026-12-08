# Windows, panels, pointer, drag and drop, files

Contents: 1 Windows. 2 Panels. 3 Pointer and trackpad. 4 Touch on Mac for hover-only controls. 5 Drag and drop. 6 File management and saving. 7 Web equivalents.

## 1. Windows (iPadOS, macOS, visionOS)

Two kinds. A primary window holds the main navigation and content. An auxiliary window holds one task or area, allows no navigation to the rest of the app, and usually has a close button for when the task ends.

Rules:
- Make every window adapt to any size. Multitasking and multi-window use hand out sizes you did not choose.
- Open a new window only when it helps people multitask or keep context (a Compose action that opens beside the open message). Never open windows by default for ordinary navigation: it clutters and disorients. Offer "open in new window" as a menu command or a context menu item instead.
- Use the system frame and controls. A custom frame that is almost right makes the app feel broken.
- In user-facing text say "window". Never "scene".

iPadOS:
- Two modes, chosen by the person in Multitasking and Gestures settings: full screen (switch with the app switcher) and windowed (free resize, many windows, size and place remembered across launches).
- When windowed, window controls sit at the leading edge of the toolbar. Do not place bar buttons on the leading edge where the controls will cover them. Move them inward when the controls appear.
- A gesture can open content in a new window (pinch a note into its own window). To let people view one file without your own window, the app must still support multiple windows.

macOS:
- A window is a frame (title bar, window controls, optional toolbar, rarely a bottom bar) and a body.
- Three states. Main: the frontmost window, one per app. Key: the active window that receives input, one onscreen at a time. Inactive: everything else. Key windows show colour in the close, minimise and zoom buttons. Inactive windows and non-key main windows are grey and do not pull colour from content behind them (they look farther away). Some panels become key only when clicked in the title bar or in a text field.
- Custom windows must reproduce the three appearances. System components update on their own. A custom one will not.
- Bottom bar: people move windows so the bottom edge goes off screen. Put nothing critical there. Use it only for a small amount of information tied to the contents or selection (item count, free space). For more, use an inspector on the trailing side of a split view.

visionOS:
- Window styles: default (upright plane on unmodifiable glass, with close button, window bar, resize controls), plain (same without glass), volumetric (a volume).
- Keep the glass. Removing it hurts legibility and unity. An opaque background hides the room and feels heavy.
- Default size is 1280 x 720 pt, opened about 2 m in front of the wearer and appearing about 3 m wide. Pick an initial shape that suits the content (wide for slides, tall for web pages). Remove empty space.
- Set a minimum and a maximum size, or layouts will overlap when tiny and become unusable when huge.
- Keep 3D in a window shallow, because the system clips content that extends far from the surface. Deep 3D belongs in a volume.
- Volumes: for rich 3D seen from any angle. The close button and window bar turn to face the viewer. Pin 2D content to 3D content with an attachment. Use dynamic scaling by default, fixed scaling (the default setting) for a real-world product at true size. In visionOS 2 and later the baseplate glows at its edge when looked at, which helps people find the resize control; turn that off only for full-bleed content. Use at most one extra ornament and never on the same edge as a toolbar or tab bar. Baseplate parallel to the floor suits content people rarely manipulate. A tilting baseplate suits reclined use.

## 2. Panels (macOS only)

A panel floats above windows with controls or information for the active window or selection. It is lighter than a window. On other platforms use a modal view or a nonmodal sheet.

- Use a panel for quick access to controls tied to the current selection. An inspector (details of whatever is selected, updating as selection changes) fits a panel or a split view pane. An Info window that stays fixed on one item is a regular window, not a panel.
- Prefer simple adjusters (sliders, steppers). Avoid controls that need typing or multi-step selection.
- Give it a short noun title (Fonts, Colors, Inspector). It needs a title bar so people can move it.
- Show and hide: when the app activates, bring all its panels forward. When the app is inactive, hide them.
- Leave panels out of the Window menu document list. Commands to show or hide them belong in the menu bar. Say "Show Fonts", not "Show Fonts panel". In help text use the title, or "Fonts window".
- Do not offer a minimise button on a panel.
- HUD panel: dark and translucent. Use it only for media apps (movies, photos, slides), when a standard panel would hide essential content, and when you need few controls (most system controls do not match the dark look except the disclosure triangle). Keep one panel style when switching between full screen and windowed. Use colour sparingly. Keep it small and off the content it adjusts. Default to the standard panel.

## 3. Pointer and trackpad

General (all platforms that support a pointer):
- Gestures must mean what they mean everywhere. Never redefine system trackpad gestures (Mission Control, Dock reveal, swipe between pages). Mac users can remap them.
- Give the same experience whether input is touch, eyes, pointer or keyboard. Let the pointer reveal and hide controls that auto-hide (a minimised toolbar, video playback controls).
- A modifier key must give the same result for a drag with touch and with the pointer (Option-drag duplicates in both).
- Not supported on tvOS and watchOS. No extra guidance for iOS.

iPadOS pointer:
- The pointer is additional to touch. Support multiple selection by drag in custom views (the pointer becomes a selection rectangle). Standard non-list collection views already do. Treat pointer and finger differently only if it adds value (a scrubber can offer a precise click-to-seek for the pointer).
- Default shape is an arrow, with an I-beam over text entry. Prefer system shapes for standard buttons and text entry.
- Three content effects. Highlight: a Liquid Glass shape forms between pointer and control. Default on bar buttons, tab bars, segmented controls, edit menus. Use it for a group of controls inside a glass container. Lift: scales up with a shadow and a specular highlight, as if floating. Default on standalone glass controls, app icons, Control Center buttons. Use it for a standalone glass control or a small element with an opaque background. Hover: custom scale, tint and shadow that does not change the pointer shape. Use it for large elements.
- Scale only what can grow without crowding neighbours (never a table row). With little space, use tint only. Never use shadow without scale, since an unscaled element does not look nearer.
- Hit regions: about 12 pt of padding around bezeled elements, about 24 pt around unbordered ones. Too small forces precision. Too large makes the pointer hard to pull away. Make bar button hit regions contiguous so the highlight does not flicker between buttons.
- Pointer accessories are small secondary images combined with any pointer (resize arrows). Keep them simple. Use the accessory transition to signal a state change (plus symbol to circle.slash when add becomes unavailable).
- Custom pointer shapes: simple, only for custom elements that act like standard ones, consistent across the app, never decorative, no instruction text. Custom annotations that give data (X and Y values, live width and height) are good.
- visionOS: with an attached pointer, focus follows the pointer, context follows the gaze between windows, and the pointer hides while gesturing.

macOS expected gestures (mouse and trackpad):

| Gesture | Expected result |
|---|---|
| Primary click | Select or activate |
| Secondary click | Context menu |
| Scroll | Move content within a view |
| Smart zoom | Zoom a web page or PDF |
| Swipe between pages | Back and forward through pages |
| Swipe between full-screen apps | Switch spaces |
| Force click or three-finger tap | Quick Look or lookup window |
| Pinch, rotate | Zoom, rotate content |
| Notification Center, App Exposé, Show Desktop | System reserved |

macOS pointer set and meaning: arrow (select), open hand and closed hand (drag content within a view), pointing hand (link), I-beam horizontal or vertical (text), cross (precise rectangular selection), context menu (Control held), drag copy (Option held), drag link (Option and Command held), disappearing item (dropped item vanishes, original untouched), operation not allowed (cannot drop here), zoom in and zoom out, and resize pointers per direction. Use a one-way resize pointer (resize east, north, and so on) when the edge is at its minimum or maximum, and the two-way pointer otherwise. Row and column dividers use resize up-down and left-right.

## 4. Touch on a Mac for hover-only controls

If controls appear only on pointer hover, give touch a way in. Decide which are essential (skip tooltips and anything reachable another way, such as carousel buttons next to a swipeable carousel). Do not keep them visible forever just for touch.
- Tapping the general area reveals the control. Show only controls relevant to the content. Hide after use or a few seconds.
- Keep the current selection when revealing, and when the revealed control is then tapped, because the control may act on that selection.
- Put the essential hidden controls in a short context menu (touch and hold opens it).
- Sidebar: tapping a header or row acts as a click and reveals that item's hidden controls until touch leaves the sidebar or a pointer is used again. A tap on the hidden control's spot reveals it without activating it. A second tap activates.
- Tabbed window: tapping anywhere reveals the selected tab's close button until the pointer returns. If the selected tab closes, show the close button on the new selected tab.

## 5. Drag and drop

Terms: source and destination. Same container drop moves. Different container copies. Between apps always copies.

Support and alternatives:
- Support it widely. System text fields and text views already do.
- Always offer another route: menu commands for copy and move, and on iOS and iPadOS accessibility APIs that mark sources and destinations for assistive tech. Drag also works through Full Keyboard Access, VoiceOver, pointer, Universal Control and (visionOS) pinch and hold in any direction including depth.
- Multi-item drag where it makes sense. On iPadOS people can add items to a drag in progress, so accept several simultaneous drops and show flocking.
- Prefer undo for drops. If a drop cannot be undone, ask for confirmation first, or give another way to reverse it.
- Offer several versions of dragged content from highest to lowest fidelity (vector PDF, then PNG with transparency, then JPEG; a native chart object, then an image of it). On drop take the richest version you accept, and only the relevant part (a contact dropped on a recipient field takes name and email only).
- Spring loading: dragging over a button or segmented control activates it (hover on iPad, force click on Mac trackpad).

Feedback:
- Show the drag image once the pointer or finger has moved about 3 pt. Make it translucent so destinations stay visible. Keep it until the drop. It may change to preview the result (the photo grows to its default size in the document) but not constantly or radically.
- Show whether a destination accepts the content: an insertion point or a highlighted container only when it accepts, nothing or an explicit circle.slash when not. Highlight only while the content is over it, and one destination at a time.
- A failed or invalid drop: the item returns to its source if visible, or scales up and fades out.
- Auto-scroll a scrolling destination while dragging over it. Stop when the drag leaves.
- Show progress for slow transfers, or a placeholder row at the drop point in a list, table or collection. If a drop starts a task (print), show the task started and its progress.
- Dropped text keeps its style when both sides support it, otherwise takes the destination's style.
- Selection after a drop: dropped content stays selected in the destination. Same-container move: it leaves the old place. Same-container copy: deselect the original. Different container: deselect in the source.
- With a hardware keyboard, check the Option key at drop time. Option forces a copy inside one container. Releasing it before the drop makes a move.

macOS extras: drag out to the Finder in a format your app can reopen (an event as .ics). A clipping is a temporary container for dragged text and is unrelated to the clipboard. Let people drag from an inactive window without activating it (a background selection looks different) and drag an unselected item without changing the existing background selection. Show a count badge for multi-item drags and update it when only a subset is accepted. Change the pointer (copy, link, disappearing item, not allowed). Let select and drag happen in one motion.
visionOS: associate a user activity with draggable content so a drop into empty space opens a window for it (a URL opens Safari).

## 6. File management and saving

- Provide New and Open in the menu bar (macOS File menu) or the Command-key shortcut sheet (iPadOS), and also an Add (+) button.
- Use the system file browser. If you need a custom one, open at a useful place (Documents, iCloud, last location) but let people reach the rest of the file system.
- Save without being asked: periodic saves while editing, on close and on switching apps. Hide file extensions by default, let people show them, and reflect the choice in every save and open interface.
- Quick Look: add a Quick Look viewer so people can preview attachments your app cannot open. Add a Quick Look generator for custom file types so the Finder, Files and Spotlight can preview them.
- iOS and iPadOS document launcher (iOS 18 and later): title card with the app name and two buttons (primary usually creates a document, secondary offers options such as templates), a background image with accessory images around it, and a sheet holding the file browser. Keep the background plain (solid, gradient or pattern) and distinct from accessories and card. Accessories may sit in front of and behind the card for depth, but name and both buttons must stay clearly visible. Test all sizes and orientations. Animate sparingly and gently (breathing, swaying).
- File provider extension: list only files suited to the calling context (only PDFs for a PDF editor), show modified date, size and local or remote state, let people choose a destination and add folders on export and move, and do not add your own top toolbar because the hosting modal has one.
- macOS: use the default open and save panels unless there is a strong reason. Useful custom touches: open recent, filters, multi-select, a renamed Open button ("Insert"), a save panel that lets people change name, format and location, new documents titled "Untitled", an accessory view for options (include attachments).
- Finder Sync extension: sync badges, contextual menu items, toolbar buttons.
- Autosave off on Mac ("Ask to keep changes when closing documents"): mark unsaved changes with a dot in the close button and next to the name in the Window menu, and prompt on close, quit, log out and restart. Do not show the dot when autosave is on (it implies action is needed). "Edited" in the title is optional and must vanish after saving.

## 7. Web equivalents

- Hover-only controls: also reveal on `:focus-within` and on tap. Media query `@media (hover: hover) and (pointer: fine)` for hover styling only.
- Drag and drop: HTML5 `draggable`, `dragstart`, `dragover`, `drop`, plus a keyboard route (Move to menu). Announce results in an `aria-live` region.
- Cursor styles map to `cursor: pointer | grab | grabbing | text | crosshair | not-allowed | copy | zoom-in | zoom-out | col-resize | row-resize`.
- Save: autosave drafts to storage and show "Saved" status text, not a Save button for each edit.
