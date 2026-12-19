# Platform details: iOS, iPadOS, macOS, tvOS, watchOS overviews, iPhone Duo, games, game controls, remotes, focus, Digital Crown

Contents:
1. Gaps in the platform overviews (iOS to watchOS)
2. Games: first run, display, interaction, inclusion
3. Games: size tables by platform
4. Game controls: touch, controllers, keyboard, spatial controllers
5. Siri Remote and tvOS focus
6. Focus and selection on iPadOS, visionOS
7. Apple Watch Digital Crown
8. iPhone Duo

Short per-platform summaries live in principles-platforms-layout.md (in the apple-platform-ui skill). This file adds what they lack.

## 1. Gaps in the platform overviews

- iPadOS: viewing distance is about 3 feet. Inputs combine (touch, trackpad, keyboard, Pencil). Apps should also run well when moved to a Mac.
- macOS: extra displays include an iPad used as a second display. On a Mac with a touch display, people reach forward, so touch is for brief, deliberate actions. Use larger tap targets and controls that expand on touch, and keep control size and density unchanged for pointer use. Inputs also include Voice Control. People expect smooth active and inactive transitions between apps.
- tvOS: viewing distance often 8 feet or more, people may move around the room, picture in picture is common. Inputs include the Siri Remote, game controllers, other devices running companion apps, and a keyboard. Multiuser: make sign-in easy and infrequent, handle shared sign-in, switch profiles automatically when the viewer changes. Use edge-to-edge artwork, subtle animation, rich audio, legible from across the room.
- watchOS: viewing distance about a foot. People glance at the Always On display many times a day (under a minute each). Inputs include sensors (GPS, blood oxygen, heart, altimeter, accelerometer, gyroscope). Design the app to work independently and to give more detail than its notifications and complications. Use background color and materials to show hierarchy and place.
- iOS: tell people secondary actions are one step away, adapt to orientation, Dark Mode and Dynamic Type, and use permissioned platform data (payments, biometrics, location) so people type less.

## 2. Games: first run, display, interaction, inclusion

Jump into play:
1. Playable after setup. Keep the first fetch to 30 minutes or less and fetch other content in the background.
2. Good defaults from the device: resolution, paired accessories and controllers, accessibility settings. Support the platform's common interaction methods.
3. Teach through play. A playable tutorial first, and a written tutorial only as optional reference.
4. Defer requests. Ask for sensors or hand-tracking permission in the scene that needs them (between a cutscene and first hand use). Ask for a rating only after quality time in the game.

Display:
1. Legible text: good contrast and at least the platform minimum (table below).
2. Buttons at least the platform minimum size.
3. Resolution-independent art. Otherwise match the device resolution. On visionOS prefer vector art because the system scales it by distance and angle.
4. Respect safe areas for rounded corners and camera housing.
5. In-game menus adapt to aspect ratios such as 16:10, 19.5:9 and 4:3 and, if supported, both orientations. Use dynamic layouts with relative constraints, avoid fixed ones, and custom per-device layouts only when needed.
6. Support full screen (macOS, iOS, iPadOS) and, on visionOS, a Full Space.

Interaction: support each platform's default method, especially when moving from pointer to touch (control size, menu behavior). Support controllers and offer alternatives, since not everyone has one.

Inclusion:
1. Perceivable: no color-only information, subtitles and alternatives for cutscenes.
2. Let players customize type size, control mapping, motion intensity, sound balance.
3. Avatar and name options should represent as many human characteristics as possible.
4. Review characters and enemies for stereotypes. Treat real cultures and languages respectfully.

Apple technologies: Game Center, iCloud for continuing on another device, Core Haptics (iOS, iPadOS, tvOS, visionOS, many controllers), Spatial Audio via multichannel audio, AR, machine learning, location, camera and microphone.

## 3. Games: size tables by platform

| Platform | Default text | Minimum text | Default button | Minimum button |
|---|---|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt | 44x44 pt | 28x28 pt |
| macOS | 13 pt | 10 pt | 28x28 pt | 20x20 pt |
| tvOS | 29 pt | 23 pt | 66x66 pt | 56x56 pt |
| visionOS | 17 pt | 12 pt | 60x60 pt | 28x28 pt |
| watchOS | 16 pt | 12 pt | 44x44 pt | 28x28 pt |

Default and additional interaction methods: iOS touch (plus controller). iPadOS touch (plus controller, keyboard, mouse, trackpad, Pencil). macOS keyboard, mouse, trackpad (plus controller, touch). tvOS remote (plus controller, keyboard, mouse, trackpad). visionOS gestures with eyes and hands (plus controller, keyboard, mouse, trackpad, spatial controller). watchOS touch only, no physical game controllers.

## 4. Game controls

Touch controls (iOS, iPadOS):
1. Show virtual controls only when they help (many actions, movement). Where possible replace a button with direct touch (tap an object to select it).
2. Put buttons within thumb reach, off the Home indicator and Dynamic Island, away from the circular zones used for movement and camera. Secondary controls (menus) at the top.
3. Size: 44x44 pt minimum for frequent controls, 28x28 pt for lesser ones such as menus.
4. Always give visible and tactile press states (a glow that shows beside a covering finger, plus sound and haptics).
5. Use symbols that depict the action (a weapon for attack). No abstract shapes or controller names (A, X, R1).
6. Show and hide controls with context (for example hide movement controls until touched).
7. Merge multi-button combos into one control. Use double tap or touch and hold for variants (hold for a powered attack). Combine walk and sprint.
8. Movement on the left, camera on the right, as large an input area as possible. Floating thumbstick where the thumb lands. Direct touch panning for camera.

Physical controllers:
1. Always keep a fallback to the platform default input. Every platform except watchOS supports controllers.
2. tvOS and visionOS may require a controller (the App Store shows "Game Controller Required"). People can still launch without one, so detect it and prompt to connect.
3. Detect pairing automatically and read the profile.
4. Use the connected controller's own labels and glyphs, and prefer symbols over text. With several controllers, use the one in use. In multiplayer use each player's own.
5. UI mapping outside gameplay: A activates. B cancels or goes back. Left or right shoulder navigates left or right between screens or sections. Thumbsticks and D-pad move selection. Menu opens settings or pauses. Home or logo is reserved for the system. X, Y and triggers have no UI role.

Keyboards:
1. Favor single-key commands (I for Inventory, M for Map, Space for the main action).
2. Test on an Apple keyboard. Remap a Control binding to Command, which sits next to Space.
3. Place related actions on nearby keys (WASD plus nearby keys, number keys for inventory categories).
4. Let players remap keys.

visionOS spatial controllers (such as PlayStation VR2 Sense): look at an object and press a trigger for indirect interaction, or reach out and press a trigger for direct interaction, matching hand input.

## 5. Siri Remote and tvOS focus

Remote:
1. Use standard gestures for standard actions. Do not redefine remote behavior outside live gameplay.
2. Move focus in the same direction as the swipe. Give feedback (resting a thumb shows where to swipe down for an info area).
3. New gestures only inside gameplay or when clearly warranted.
4. Press is deliberate (choose, confirm, act). Tap suits navigation or extra info. Ignore taps during live video, since resting, lifting or handing over the remote causes accidental taps. Respond to directional (up, down, left, right) taps only if intuitive and discoverable.
5. Back opens the parent screen (top level: the Apple TV Home Screen; the parent is by app hierarchy, not necessarily the previous screen). During active play, Back opens a pause menu, and Back inside that menu closes it and resumes. Press and hold Back goes to the Home Screen.
6. Play/Pause plays, pauses or resumes media.
7. Swipe scrolls with momentum. Swiping near the edge goes faster. Press before swiping starts scrubbing.

| Control | In an app | In a game |
|---|---|---|
| Touch surface swipe | Navigate, change focus | Directional pad |
| Touch surface press | Activate, go deeper | Primary button |
| Back | Previous screen, then Home Screen | Pause or resume, previous screen, main menu, Home Screen |
| Play/Pause | Start, pause or resume media | Secondary button, skip intro video |

Compatible remotes may have guide, browse, page up and page down buttons. If you have an electronic program guide, open it on guide or browse, and page through it with page up and down (also upper and lower touch surface taps). Do not use them for other things while browsing. Without an EPG the system routes them to the default guide app.

tvOS focus:
1. Focus and selection are separate. Focus moves, a press selects.
2. Everything must be reachable by directional input, so support focus for every element.
3. In full-screen content, gestures act on the content, not on focus.
4. No pointer. Use the focus model for menus. Free movement only in gameplay. If a pointer is needed, make it highly visible and integrated.
5. Focusable items have up to five states: unfocused (less prominent), focused (raised, lit, animated), selected or being chosen (instant feedback, for example a button briefly inverts), chosen or activated (a filled heart for a favorite), unavailable (inactive look).
6. Supply sharp assets at the larger focused size and make sure the enlarged item does not crowd neighbors.

## 6. Focus and selection on iPadOS, visionOS

- Rely on system focus effects. Custom ones only if truly needed.
- Do not move focus without a person's action. Exception: with discrete input (keyboard, remote, controller), if the focused item disappears, move focus to a neighbor within one step. With other input, just hide the indicator.
- iPadOS and macOS full keyboard access reaches every control, so support focus only for content elements (list items, text fields, search fields). tvOS needs focus on everything.
- Focused list item: white text on an accent-color background. Unfocused: standard text, gray highlight. Focus ring for text and search fields, highlight for lists and collections.
- iPadOS 15 and later: focus groups (sidebar, grid, list). Tab moves between groups in reading order (leading to trailing, top to bottom). Arrow keys move within a group. Make a custom vertical stack one group to move down it first. Raise an item's priority to make it the group's primary item.
- Halo effect (focus ring) can be customized: shape follows the item, adjust for Bezier shapes or rounded corners, adjust position so a badge or parent does not occlude or clip it. The accent-colored text highlight is an appearance, not a focus effect.
- visionOS: keyboard or controller use the same focus system. Gaze uses the hover effect, which is separate.
- Not supported in iOS or watchOS.

## 7. Apple Watch Digital Crown

- From watchOS 10 turning the crown is the main navigation: Smart Stack widgets on the face, vertical movement on the Home Screen, vertically paged tabs, list and variable-height page scrolling inside apps.
- Pressing the crown is reserved for the system (revealing the Home Screen). Apps cannot respond to presses.
- Anchor navigation to the crown with vertical lists, tabs and scroll views, and always back it up with touch.
- Use it to inspect data when navigation is not needed (World Clock advances the time of day).
- Show visual feedback for every turn (pickers change value). Without it people assume the crown does nothing.
- Match change speed to turn speed. Do not update so fast that values are hard to land on.
- Default haptics are linear detents. Tables give detents per row. Turn detents off if they clash with your animation. For tables with very different row heights, linear detents feel more consistent.
- Most models give haptic feedback.

## 8. iPhone Duo

A two-display iPhone with a hinge. Still iPhone: standard iOS patterns apply. Standard components and resizable layouts adapt with little work.

Anatomy: outer display (used closed) and inner display, a center hinge, an outer front camera in the corner (always visible, aligned with side controls, expands into the Dynamic Island for Live Activities), and an inner camera hidden behind the display until active.

Poses: partially folded like a book, flat on a surface, standing on an edge. Do not design per pose. Use a compact-width layout for the outer display and a regular-width layout for the inner display. Test with Xcode previews.

Rules:
1. Build to resize: size classes, layout margins, safe area insets. No fixed widths or display-specific assumptions. Split View multitasking adds more sizes.
2. Same functionality and state on both displays. Add a hierarchy level on the larger inner display if it fits (Mail shows list or message when closed, both when open).
3. Same controls and content in every pose, even if controls overflow or move.
4. Follow the vertical layout. Toolbars, tab bars and navigation move to the side to save vertical space on the wide, short outer display and stay on the side in inner landscape. Inner portrait keeps standard horizontal bars. With two apps in Split View each places controls on its outer edge. Controls stay the same side in right-to-left languages.
5. Allow for asymmetry: use safe areas so side controls (including the opposite edge in Split View) do not cover content.
6. Keep controls in similar relative positions between poses.
7. Toolbar order: primary navigation (Back, Close) at the top of the vertical axis, then prominent actions (Done). Keep groupings. The system adds a vertical gap between top-bar and bottom-bar items.
8. Overflow goes from bottom to top. Set a visibility priority (group first, then item). Keep frequent actions (Compose, New Note) and status items (badges) visible longest.
9. Do not override default bar placement.
10. Full-width layouts are fine where no bars are needed (Calculator), if nothing meets the Dynamic Island or status bar. A background or header can span the width while scrolling content stays inset.
11. Group toolbar items with the system grouping instead of manual spacing. Keep controls near the content they affect (Mail list controls stay above the leading pane).
12. Give each non-text toolbar item a title and a symbol (the title is used in overflow and expanded forms). Few text buttons, since text keeps a button in a horizontal bar.
13. With limited space: navigation-focused experiences move toolbar items to overflow and keep the tab bar (default). Task-focused ones minimize the tab bar to keep toolbar actions.
14. Use the system overflow menu. Move your own overflow actions into it. Reserve the ellipsis symbol for overflow only.

Reserved regions: outer camera (always), inner camera (only when active, UI moves aside), folding region (partially open: divides the inner display into usable regions, center excluded). Alerts, context menus and sheets move for the fold. Split views adjust column width and margins. For custom components use the reserved-region API. Prefer a container that adapts (Notes split view), an even number of grid columns, and small adjustments instead of big rearrangements when folding.

Arrangement views hold a primary and a secondary view. Split arrangement: horizontal when wider than tall, vertical when taller. Overlay arrangement: views layered, moving to each side when partially folded, otherwise primary on top. Limit the axes, collapse the secondary view if needed. Use when the layout already looks like one (side by side, stacked, layered). Keep navigation containers outside of arrangement views.

Games on Duo: playable in every pose, lock to either orientation but fill the screen as the pose changes, keep text and control sizes steady, prefer changing aspect ratio over letterboxing, and if letterboxing is unavoidable, put art in the padding.
