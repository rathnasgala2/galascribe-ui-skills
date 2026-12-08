# System experiences: Live Activities, controls, shortcuts, hardware buttons, App Clips

Contents: 1. Live Activities 2. Controls 3. App Shortcuts and snippets 4. Home Screen quick actions 5. Action button 6. Camera Control 7. App Clips (design, privacy, card, codes, printing)

## 1. Live Activities

Track a task or event at a glance, with frequent updates over a few hours and optional interaction. Examples: delivery countdown, match score, workout metrics with pause or cancel. Starts on iPhone or iPad, then appears everywhere.

| Surface | Location |
|---|---|
| iPhone, iPad | Lock Screen, Home Screen banner, Dynamic Island and StandBy (iPhone) |
| Mac | Menu bar (compact, minimal, expanded). Click launches iPhone Mirroring |
| Apple Watch | Top of the Smart Stack |
| CarPlay | Dashboard |
Not on tvOS or visionOS.

### Presentations (all must be supported)
- Compact: one activity active. Two elements, leading and trailing the TrueDepth camera. Combined into one view on Watch and CarPlay.
- Minimal: several activities. Up to three in the Dynamic Island, one attached and others detached (circle or oval). Tap opens the app, touch and hold opens expanded.
- Expanded: touch and hold on compact or minimal.
- Lock Screen: a banner at the bottom. Same layout idea as expanded. On devices without a Dynamic Island an alert shows this as a banner over other apps.
- StandBy: minimal first. On tap becomes the Lock Screen presentation scaled 2x. A custom background extends to the whole screen.

### Rules
1. Use for tasks with a defined start and end, short to medium, no more than eight hours.
2. Show only what matters at a glance. Details live in the app.
3. No ads or promotions. Only information about the ongoing event.
4. No sensitive data (visible on Lock Screen and Always-On). Show an innocuous summary, redact, or let people choose whether sensitive data shows.
5. Match the app's look in light and dark. A logo mark has no container. Never the whole app icon.
6. Do not add app elements that draw attention to the Dynamic Island.
7. Text: large, medium weight or heavier. Small text sparingly.
8. Adapt to sizes. Use the size tables as a guide.
9. Limited width (Dynamic Island on iPhone in landscape): compact and minimal fit inside a 28 pt diameter circle. Use an abbreviation or graphic. If both sides do not work, give a leading view only and leave trailing empty. The system hides it.
10. Use the system's templates for margins and text sizes.
11. Concentric margins: even margins between rounded shapes and the edge. Use a container-relative corner shape, not a hard-coded radius. Separate blocks with an inset container shape or a thick line. Do not draw to the edge of the Dynamic Island.
12. Change height dynamically on the Lock Screen and expanded view. Shrink with little content, grow as detail arrives (rideshare: compact while finding a driver, taller with pickup time and driver).

### Color
- Dynamic Island compact, minimal, expanded: black opaque background, not customizable. Use bold colors for text and objects for identity.
- Lock Screen: custom background color or image allowed. Keep contrast, especially tints on Always-On at reduced luminance. Default is light background in light and dark in dark. Check both and the Always-On state.
- Key line: when the background is dark a key line outlines the Dynamic Island. Tint it to match your content.
- Verify the dismiss button the system generates from your colors.
- Use custom background and tint sparingly: people personalize the Lock Screen with wallpaper, tint and widgets.

### Motion
System and custom animations, maximum two seconds. No animation on Always-On at reduced luminance. Use animation to emphasize updates (numeric content transition for scores, fade a timer out at zero). Animate layout changes by moving existing elements, not removing and re-adding. Avoid overlap: animate out then in at a new position when needed. In lists animate only the item that moves, fade others.

### Interactivity
1. Tap opens the app at the exact related screen. Compact leading and trailing link to the same screen.
2. Buttons and toggles only for essential, once-or-pause actions (music, workouts, microphone recording). Prefer a single control to avoid wrong taps.
3. Offer a response when an update invites one (contact the driver).

### Lifecycle
1. Start at expected moments (after an order, a ride request, kickoff). Unexpected activities annoy. Give an in-app way to turn them off (unfollow a game). Without it people disable Live Activities for the app.
2. Offer an App Shortcut that starts it (Action button).
3. Update only when content changes.
4. Alert only for essential updates. Alerts light the screen, play the notification sound, show expanded in the Island or a banner. Do not also push a notification for the same update.
5. Prefer one activity that rotates events over many.
6. End immediately when the task ends. Dynamic Island and CarPlay remove it at once. Lock Screen, Mac menu bar and Smart Stack keep it up to four hours. Set a dismissal time in proportion (15 to 30 minutes in most cases, a ride summary for 30 minutes to leave a tip).

### Per presentation
- Design iPhone first, then custom layouts for StandBy, CarPlay, Watch if useful.
- Compact: the most important live value (two logos and a score). Leading and trailing read as one item, same color and type. Narrow, snug against the camera, no padding to it, similar width both sides (shortened units, less precise data).
- Minimal: show updated data if possible, not only a logo (Timer shows remaining time). Stay recognizable.
- Expanded: keep relative placement from compact. Wrap tightly around the camera.
- Lock Screen: no notification-style layout. Standard margin 14 pt.
- StandBy: larger assets, optional custom layout. The default background blends with the bezel and lets the system scale slightly larger. Keep standard margins, no graphics to the screen edge. Check Night Mode (red tint) contrast.
- CarPlay: compact elements combined. Interactive elements are deactivated. If people may use it while driving, show timely content, not buttons. A supplemental activity family gives a custom layout.
- watchOS: default view combines compact leading and trailing. Tap opens the watch app, or a full-screen view with an open-on-iPhone button when there is none. Custom layout can show more and add controls. It also applies in CarPlay, so skip buttons if driving is likely. Show progress (ETA), timer or stopwatch controls, significant updates (score changes).

### Sizes (pt)
| Screen (portrait) | Compact each side | Minimal width x height | Expanded, Lock Screen | Limited width |
|---|---|---|---|---|
| 430x932 | 62.33x36.67 | 36.67 to 45 x 36.67 | 408 x 84 to 160 | 28x28 |
| 393x852 | 52.33x36.67 | 36.67 to 45 x 36.67 | 371 x 84 to 160 | 28x28 |
iPad Lock Screen (landscape size: width x height range): 1366x1024 gives 500 x 84 to 160, 1194x834 gives 425 x 84 to 160. Mac uses the iOS values. Watch uses the widget Smart Stack sizes. CarPlay: 240x78, 240x100, 170x78 (the system may scale). CarPlay Smart Display Zoom test resolutions: widescreen 1920x720, portrait 900x1200, standard 800x480. Other devices: live page.

## 2. Controls

A button or toggle reachable from Control Center, the Lock Screen and the Action button. A button runs an action, deep links, or launches a camera experience. A toggle flips two states. iOS and iPadOS and macOS only (not watchOS, tvOS, visionOS).

Anatomy: symbol, title, optional value. Control Center shows the symbol and, when larger, title and value. Lock Screen shows the symbol only. On the Action button, a press and hold shows the symbol and value in the Dynamic Island.

Rules
1. Offer controls for actions that pay off most without opening the app (starting a Live Activity is a good one).
2. Update on interaction, on completion, or by remote push. Show in-progress state.
3. Symbol must carry meaning alone since the title may be hidden. Toggles need symbols for both states (door.garage.open and door.garage.closed).
4. Animate symbol changes: toggles animate between states. A button with a lasting action animates until it ends.
5. Tint with the brand. It colors the on-state symbol and the Dynamic Island readout from the Action button.
6. Needs configuration (which light)? Prompt at add time. People can reconfigure later.
7. Action button hint text: verbs.
8. Variable title or value: supply placeholder info for the gallery and before Action button assignment.
9. Locked device: redact title and value for personal data, optionally show the symbol in its off state.
10. Security actions (lock or unlock door, start car) require authentication.
11. Camera capture (iOS 18 and later): a control can open the camera experience on a locked device. Same camera UI as the app. Anything beyond capture requires unlocking. Show how to add the control.

## 3. App Shortcuts and snippets

### App Shortcuts
Expose key functions through Siri, Spotlight, the Shortcuts app, the Action button and Apple Pencil squeeze. Available as soon as install ends, and can reflect what the person does. Built on App Intents. Maximum 10 App Shortcuts per app. Each holds one or more actions. People can also build their own from your actions in Shortcuts. Not supported on tvOS or macOS (App Intents actions still work in Shortcuts on Mac).

1. For common domains, adopt app schemas so Apple Intelligence surfaces actions. Use App Shortcuts for unique features outside the schemas.
2. Offer the most common, important tasks. Prefer ones finished without leaving context. Open the app when multistep work is easier there.
3. At most one optional parameter, with predictable familiar values ("Start [morning, daily, sleep] meditation").
4. If a value is missing, ask. Offer the likely default (last used or time of day) and a short list.
5. Keep phrases simple. Two parameters in one phrase is too hard to say. Ask for the rest in a later step.
6. Phrases: short, memorable, natural variants, must include the app name.
7. Make them discoverable: occasional in-app tips after common actions.
8. Responses: Siri dialogue plus snippets (static info, confirmations) or Live Activities (ongoing info, timers).
9. Audio-only devices (AirPods, HomePod): all critical information must be in the spoken dialogue.
10. Copy: "App Shortcuts" and "Shortcuts" in title case, Shortcuts plural. A single user shortcut is lowercase.
11. iOS and iPadOS: shown in the Top Hit area of Spotlight or the Shortcuts area. Each has an SF Symbol or a preview image. Order by importance. The system then reorders by use.

### Snippets
Compact view shown after a Siri, Spotlight or Shortcuts action. Two types: confirmation (confirm or cancel, may include options) and result (information, Done button). An intent that shows a snippet always shows a result. Confirmation is optional. iOS, iPadOS, macOS only.
Parts: dialogue (spoken, shown above by default), custom view (may hold buttons), system buttons (confirmation: Cancel and a primary with your label, default "Continue". Result: Done).
1. Contrast against the system background in light and dark. Consistent margins.
2. Custom view no taller than 400 pt. Mind larger text sizes. For more detail, deep link.
3. Primary label says the outcome ("Order" not "OK" or "Proceed").
4. Do not repeat dialogue visually. Convey the purpose in the custom view.

## 4. Home Screen quick actions

Menu on touch and hold of the app icon (also the system's remove and edit items). Each item: title, icon (left or right depending on icon position), optional subtitle. Titles left-aligned in left-to-right languages. iOS and iPadOS only.
1. Up to four. Provide at least one useful one, for high-value tasks (Directions Home).
2. Dynamic actions must change predictably (location, recent activity, time, settings). Messages lists recent chats.
3. Short title that states the result. Subtitle for context (Mail shows unread counts). No app name, no extras, plan for localization and truncation.
4. Use an SF Symbol or the quick action icon template. Never emoji: it is full color while quick action icons are monochrome and adapt in Dark Mode.

## 5. Action button

Configurable hardware button on supported iPhone and Apple Watch Ultra. Runs App Shortcuts or system functions (flashlight). On Watch Ultra: workouts, dives, waypoints. Not on iPad, Mac, tvOS, visionOS.
1. Offer essential functions (Start Egg Timer). Do not offer "open app", the system has it.
2. Labels (shown in Settings): title-style capitalization (as the "Start Race" example shows), start with a verb, present tense, no articles or prepositions, at most three words ("Start Race", not "Started Race" or "Start the Race").
3. Do not write setup instructions. The system guides setup.
4. iOS: act without leaving context using snippets and Live Activities ("Set Timer" asks for a duration then starts a countdown activity).
5. watchOS: first press chooses waypoint, dive or workout. Offer at most one simple secondary function (mark a segment, next modality), usable without looking. More than one raises cognitive load.
6. Later presses add functions. They should not stop the task. Stopping lives in the interface.
7. Action plus side button together pauses the current function. Exception: diving, where pausing is dangerous.

## 6. Camera Control

iPhone 16 and iPhone 16 Pro. A light press opens your camera experience and shows an overlay from the bezel. A light double press shows the controls. Sliding a finger adjusts a value. Not on iPad, Mac, watchOS, tvOS, visionOS.
Control types: slider (range, such as contrast) and picker (discrete, such as grid on or off). System standard controls for zoom and exposure.
1. SF Symbols only, no custom symbols. Symbols do not show state. Camera & Photos category.
2. Short names. They follow Dynamic Type and can cover the viewfinder.
3. Units or symbols on slider values (EV, %, custom string).
4. Define prominent values (common or evenly spaced) so the slider lands on them.
5. Keep the overlay area free in portrait and landscape. Maximize the viewfinder.
6. Do not duplicate overlay controls in your own UI while it is showing.
7. Enable or disable controls by mode (no video controls in photo mode). Controls cannot be added or removed at runtime.
8. Put frequent controls in the middle, rare ones to the sides. The system remembers the last one used.
9. Provide a locked camera capture extension so Camera Control can launch the experience from locked, Home Screen or other apps.

## 7. App Clips

A small, instantly available piece of an app or game for a task or a demo. Launch: App Clip Code, NFC tag, QR code, Siri Suggestions, Maps, Smart App Banner, App Clip card in Safari, links in Messages. iOS and iPadOS only.

### Design
1. Let people finish the task or the whole demo without installing the app.
2. Only essential features. Advanced features stay in the app.
3. Real value, not marketing. No ads.
4. No web views. Use native components. If you only have web, link to the site.
5. Linear and focused: no tab bar, complex navigation or settings. Few screens and fields.
6. Open on the most relevant part. No splash screen. No waiting. Bundle needed assets.
7. Keep it small. Remove unused code and assets. Avoid extra downloads.
8. Shareable: links to specific points, usable from Messages.
9. Payments: express checkout, shipping without typing.
10. No account up front. Ask after the task, or reduce input (Sign in with Apple).
11. The full app replaces the clip and takes over invocations. Do not make people log in again.

### Privacy
No background operations. Store little data, store logins securely off the device. The system may delete a clip and its data between launches. Offer Sign in with Apple and private payment.

### Showcasing the app
Clips are not on the Home Screen and are removed after inactivity. The card and a first-launch banner link to the App Store page, and you can show an in-clip overlay. Do not nag. A demo should be fully experienced before an install ask. Ask at a natural pause or completion, politely, once. No push notification to ask.

### Notifications
Schedule and receive up to 8 hours after launch. Ask for longer permission only if needed (car return reminder). Only in response to explicit action, task related, never purely promotional.

### Businesses
One clip can serve many businesses. Show the business's branding, tone down yours. Handle several businesses or locations (switching, verify location at launch).

### Card
1. Informative photo or graphic, not an interface screenshot. A photo of the place works. Avoid text in the image.
2. Image: 1800x1200 px, PNG or JPEG, no transparency.
3. Title at most 30 characters. Subtitle at most 56 characters. Both required.
4. Action verb: View (media, information, education), Play (games), Open (everything else).

### Codes
Best discovery path. Use only Apple generated codes (App Store Connect or the command-line generator). Badge design with the App Clip logo, or no logo when space is short.
1. Variants: scan-only (camera icon in the center) and NFC-integrated (phone icon). Use NFC-integrated where people can reach the code (table, register, window, sign, gift card). Use scan-only for posters, unreachable signage, digital use.
2. Drop the logo when clear space is lacking, on disposable paper or plastic, or on gambling or drinking items (playing cards, chips, coasters). Never use the logo alone.
3. Flat or cylindrical surfaces only. On a cylinder the code is at most one sixth of the circumference. Mount on something rigid, not fabric, paper or flexible plastic.
4. Good light, no wide angles. Never overlay, animate, dim or rotate.
5. Minimum size: print 3/4 inch (1.9 cm) diameter. Digital 256x256 px, PNG or SVG. NFC tag at least 35 mm, so the printed code is at least 1.37 inches (3.48 cm). Distance to code ratio at most 20:1, 10:1 preferred (scan from 40 inches needs 4 inches).
6. Near a QR code, be at least as large. Clear space equals the gap between center glyph and the circle.
7. Add a call to action: "Scan to [what people can do]" or "Hold your iPhone near the [object]...".
8. Never modify a code. No filters, glows, shadows, gradients, reflections. Scale all attributes, keep aspect ratio. Colors: foreground and background with enough contrast. The tool refuses poor combos.
9. Printing: matte, non-textured, no gloss, holographic or thin laminate, UV-resistant outdoors, flexographic for pros. At least 600 ppi when rasterizing the SVG and 300 dpi printing. Convert sRGB to CMYK with relative colorimetric intent, Generic CMYK profile (Gracol 2013 for CMYKOV), tolerance Delta E 2.5. Grayscale printers need grayscale codes. NFC: Type 5 tags. Test prints at several angles. Keep a map of SVG file to URL. Use Apple's calibration sheets.
10. Legal: Apple trademarks stay in English and in title case ("App Clips", "App Clip Code"). Do not put them in a company or product name, do not register them. Stop showing a code when the clip ends. No added symbols.
