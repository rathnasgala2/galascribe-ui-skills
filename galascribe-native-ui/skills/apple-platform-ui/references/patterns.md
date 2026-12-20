# Patterns: launch to charts

Contents
1. Launching
2. Onboarding
3. Loading
4. Entering data
5. Feedback
6. Modality
7. Searching
8. Settings
9. Managing accounts
10. Managing notifications
11. Drag and drop
12. Undo and redo
13. File management and saving
14. Going full screen
15. Collaboration and sharing
16. Charting data
17. Pattern chooser

Read from Apple's Human Interface Guidelines in December 2026. Each section: rules, then a web or SwiftUI form. Component details (sheet, alert, menu) are in the two components files.
Not covered here, in patterns-more-help-multitasking-live.md (in the apple-system-features skill): offering help (tips, tooltips), multitasking, live-viewing apps, and extra detail for sharing, full screen, accounts and charts.

## 1. Launching

1. Launch instantly. People will not wait more than a couple of seconds.
2. iOS, iPadOS, tvOS need a launch screen. It exists only to make the app feel fast. Make it nearly identical to the first screen: same solid colour or empty chrome, same orientation, same appearance mode. No text (it cannot be localised), no logo, no advertising, no splash or About look. macOS, visionOS, watchOS do not need one.
3. A splash screen, if you truly need one, belongs at the start of onboarding, not in launch.
4. Restore state: scroll position, selected item, window arrangement. People should not retrace steps.
5. iOS and iPadOS: launch in the current orientation. If locked to one orientation, support both landscape rotations.
6. tvOS live-viewing apps may start playback after a few seconds of inactivity. visionOS: launch in the Shared Space even if the app is fully immersive, then let the person choose to go immersive.

Web: render the shell and cached content first. Use a skeleton that matches the first screen's layout. Persist and restore scroll and selection (`history.scrollRestoration`, stored state). A PWA splash is the manifest `background_color` set to the first screen's background.

## 2. Onboarding

1. Ideal: none. People learn by using. If needed, make it fast, fun and optional. It starts after launch, never during.
2. Teach by doing. Let people try an action safely.
3. Prefer context-specific tips near the thing they describe, shown when the task arises, over one long tour.
4. A prerequisite flow must be short and not require memorising.
5. A separate tutorial is skippable. If skipped, do not show it again, but keep it findable (help, account or settings).
6. Teach your app, not the device.
7. Do not make people wait for content to fetch before they start. Ship enough content in the package.
8. No licence text in onboarding. The store shows agreements.
9. Postpone nonessential setup. Give working defaults.
10. Permission requests: in onboarding only if the app cannot work without the data, and show why and the benefit. Otherwise ask at first use of the feature.
11. Ask for ratings and purchases only after people have been engaged.

Example, tip instead of a tour (SwiftUI, iOS 17 and later uses TipKit; web equivalent below):
```html
<button id="export">Export</button>
<aside role="note" class="tip" data-for="export" hidden>Tap Export to share a PDF. <button>Got it</button></aside>
```
Show the tip once, near the control, on first need. Store dismissal.

## 3. Loading

1. Show something immediately: placeholders, cached data, partial results. A blank wait looks like a bug.
2. Let people do other things while content loads.
3. Long unavoidable waits: give something useful (tips, hints), and time it so it does not run out or repeat.
4. Use progress indicators from the controls file: determinate when duration is known, indeterminate when not.
5. Games can use a custom loading view. Fetch big assets in the background (Background Assets).
6. watchOS: avoid indeterminate indicators. Show content immediately. For one or two seconds a spinner beats a blank screen. For longer work, say a notification will arrive.

```css
.skeleton { background: linear-gradient(90deg, var(--bg-2) 25%, var(--bg) 50%, var(--bg-2) 75%) 0 / 200% 100%;
            animation: shimmer 1.4s linear infinite; border-radius: 8px; min-height: 1lh; }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
```

## 4. Entering data

1. Gather first. Do not ask for what you can read from settings or from permissioned sources (location, calendar).
2. Support every input method: keyboard, dictation, paste, drag and drop, pickers, scanning, autofill.
3. State what you need: a label ("Email") and a hint (`your email address`). Prefill sensible defaults.
4. Use secure fields for private entries. Never prepopulate a password field. Offer Face ID, Touch ID or saved sign-in instead.
5. Offer choices instead of typing: picker, menu, segmented control.
6. Validate as people enter. Show the error the moment you detect it and next to the field. Email: validate on leaving the field. New username or password: validate before they move on.
7. Disable Next and Continue until required data is present.
8. Number fields use a formatter; presentation depends on locale.
9. Show the right keyboard type (email, number pad, URL). Minimise typing on tvOS and watchOS.
10. macOS: expansion tooltip for clipped text.

SwiftUI:
```swift
Form {
    TextField("Email", text: $email, prompt: Text("your email address"))
        .keyboardType(.emailAddress).textContentType(.emailAddress)
        .textInputAutocapitalization(.never).autocorrectionDisabled()
    SecureField("Password", text: $fieldValue).textContentType(.newPassword)
    if let error { Text(error).font(.footnote).foregroundStyle(.red) }
}
Button("Continue") { submit() }.disabled(!isValid)
```
```html
<label for="e">Email</label>
<input id="e" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="your email address" required>
<p id="e-err" role="alert" hidden></p>
```
Set `aria-describedby="e-err"` and show the message on `blur`. Use `autocomplete="current-password"` or `new-password`. Do not set `value` on a password field.

## 5. Feedback

Match the loudness of the feedback to the importance.
| Information | Delivery |
|---|---|
| Status (syncing, last updated, unread count) | Passive, inline, near the item |
| Success of a routine action | Often nothing: the result is visible. Confirm only important ones (a payment) |
| Warning about unexpected, irreversible data loss | Interrupt: alert or action sheet |
| Cannot do that | Say why and what to change |
| Critical, actionable | Alert |

Rules:
- Use several channels (colour, text, sound, haptics) so everyone gets it.
- Do not warn when data loss is the expected result of the action (deleting a file you chose to delete, with undo available).
- Alerts lose force if used often.
- Failure feedback explains cause.
- watchOS: no animated waiting indicators, promise a notification.

## 6. Modality

Use a modal view only when it brings a clear benefit: critical info, confirming or changing the last action, a narrow task that keeps context, or immersive focus.
1. Keep modal tasks short, simple, streamlined.
2. Never build "an app within an app" with a hierarchy of modal views. If subviews are needed, one path, with no buttons that look like Close.
3. Full-screen modal for media, camera, multi-step edits.
4. Always an obvious dismiss. iOS, iPadOS, watchOS: a toolbar button or swipe down. macOS and tvOS: a button in the content.
5. Confirm before dismissing if user content would be lost (iOS: action sheet with Save).
6. Title the modal with its task so people keep their place.
7. One modal at a time. An alert may sit above others, but never two alerts.

Chooser:
| Need | Use |
|---|---|
| Critical info with a decision | Alert |
| Choices tied to an action the person started | Action sheet (confirmation dialog) |
| Small bounded task or form | Sheet |
| A small amount of info tied to a control | Popover (regular width only) |
| Supplementary controls beside content, repeated input | Panel (Mac), nonmodal sheet (iOS), split view (visionOS) |
| Self-contained editing task on iPad, Mac, Vision | Separate window |
| Media viewing | Full screen |

## 7. Searching

1. If search is important, give it a primary position. Content search through one clearly identified place, with local filters where sections are distinct.
2. Show the current scope (placeholder, scope bar, title).
3. Provide suggestions: recents before typing, predictions while typing.
4. Mind privacy: do not show history where others see it, and let people clear it.
5. Start searching as people type.
6. Start with a broad scope and let people narrow it.
7. Results: most relevant first, grouped by category if helpful, filterable with tokens or a scope bar.
8. Index content for Spotlight. Prefer the system open and save panels, which include search.
9. Placement details (tab, toolbar, inline, sidebar, trailing toolbar) are in the navigation components file.

## 8. Settings

1. Choose defaults that serve most people. Fewer settings is better.
2. Put frequent or task-specific options in the task (filters, sorting, show or hide parts of a view), not in Settings.
3. Settings are for general, rarely changed options (windows, account, save behaviour).
4. Respect system-wide settings. Do not duplicate appearance, text size, scroll behaviour or authentication methods.
5. Do not ask in settings for something you can detect (connected controller, Dark Mode).
6. Provide Command-Comma on Mac and a link to open system Settings when relevant.
7. macOS settings window: opened from the app menu, toolbar of panes that does not customise and always shows the active pane, title equals the pane (or "App Name Settings" for a single pane), restores the last pane, minimise and zoom dimmed. Avoid a settings button in a window toolbar.
8. watchOS has no custom entries in system Settings. Put a few essentials at the bottom of the main view or in a More menu.

## 9. Managing accounts

1. Require an account only if core functionality needs it.
2. Delay sign-in as long as possible. Let people browse first (a shop asks at purchase).
3. Explain benefits in the sign-in view.
4. Prefer Sign in with Apple, or passkeys. If passwords stay, add two-factor.
5. Name the real method on the button ("Sign In with Face ID"). Mention only methods available on this device.
6. No in-app Face ID or Touch ID opt-in switch: the system owns that.
7. Do not call an account password a passcode.
8. If people can create an account in the app, they can delete it in the app (or via a prominent direct link, not buried in policies). Same experience on web and in app. Optionally schedule deletion, also offer immediate deletion. State when it completes and notify at the end. Explain what happens to subscriptions: Apple billing continues until cancelled. Revoke Sign in with Apple tokens on deletion.
9. tvOS: minimal typing, sign in via another device, shared accounts should not ask for a profile choice every time. TV provider sign-in is system-level: no sign-out inside the app unless it points to system settings.

## 10. Managing notifications

1. Ask permission before any notification. People can change it later.
2. Interruption levels for non-communication notifications:
| Level | Meaning | Overrides schedule | Breaks Focus | Overrides ring or silent |
|---|---|---|---|---|
| Passive | Read at leisure | No | No | No |
| Active (default) | Worth knowing on arrival | No | No | No |
| Time Sensitive | Needs immediate attention (security, delivery) | Yes | Yes | No |
| Critical | Health and safety, needs entitlement | Yes | Yes | Yes |
3. Be honest about urgency. Time Sensitive only for things happening now or within an hour. Never for marketing.
4. No marketing or promotional notifications without explicit opt-in. Explain what you will send, with a clear opt-in and opt-out.
5. Provide in-app notification settings.
6. Communication notifications (calls, messages) use SiriKit intents.
7. Watch: phone settings carry over; people can mute from the notification itself.
Web push follows the same ethics: ask only after a user gesture and with a reason, never on page load.

## 11. Drag and drop

1. Support it widely, but always offer another way (menu, button, paste).
2. Decide move or copy per context. Support multiple items. Make drops undoable.
3. Offer content in several formats, richest first. The destination picks the richest it can take.
4. Feedback: show the drag image once the item moves about three points. Show whether a destination accepts. Show failure. Show progress when a drop takes time. Scroll the destination when the pointer nears an edge.
5. Check Option at drop time for copy versus move.
6. Keep selection state sensible after the drop. Apply the destination's text style.
7. iOS and iPadOS: allow several drag activities at once. macOS: drag to the Finder, from inactive windows without activating them, show a badge for multi-item drags, change the pointer to show the result.
8. Spring loading (hover over a target to open it) is a good addition.

```html
<li draggable="true" ondragstart="event.dataTransfer.setData('text/plain', this.id)">Item</li>
<div ondragover="event.preventDefault()" ondrop="drop(event)" aria-dropeffect="move">Drop here</div>
```
Add a keyboard path: "Move to..." menu, since HTML drag is mouse and touch only.

## 12. Undo and redo

1. Let people predict the result. Label commands with the action: "Undo Typing", "Redo Bold". iOS shake alert: prefix is added, supply one or two words ("Undo Name").
2. Show the result. If the undone change is offscreen, scroll to it and highlight it.
3. Multiple levels, no artificial limit. Optionally batch undo of related changes or revert to saved.
4. Standard places: Edit menu on Mac, Command-Z and Shift-Command-Z, three-finger swipe and shake on iOS. Do not redefine those gestures. Add buttons only when necessary, in a toolbar, with the standard symbols (`arrow.uturn.backward`, `arrow.uturn.forward`).
5. Prefer undo over confirmation dialogs for routine deletes.

SwiftUI: `@Environment(\EnvironmentValues.undoManager)` with `undoManager?.setActionName("Delete Item")`.
Web: keep a history stack, show a toast "Item deleted. Undo" for several seconds, keep it reachable by keyboard and screen reader, and also support Ctrl or Command-Z.

## 13. File management and saving

1. Document apps: New and Open in menus and shortcuts. Prefer the system file browser. Custom browsers must reflect the platform's file model, with open recent and filters.
2. Autosave. Never make people save explicitly. Work persists unless cancelled or deleted.
3. Hide file extensions by default, with a choice to show.
4. Save panel: name, format, location. New documents are "Untitled".
5. If autosave is off, show unsaved state (dot in the close button and Window menu) and ask on close.
6. Quick Look: preview files you cannot open, generate previews for your own types.
7. iOS 18 document launcher: title card with primary and secondary buttons, a clear background, restrained animation. File provider extensions list only relevant files, let people choose a destination, and add no extra toolbar.

## 14. Going full screen

1. Offer it where it helps (media, writing, games). The system gesture or button enters it. Let people choose when to enter and exit.
2. Adjust layout, do not resize the window programmatically.
3. Keep essential controls reachable. Hiding toolbars is fine if there is a reliable way to bring them back.
4. Let people reveal the Dock on iPadOS and macOS (except in games).
5. Resume where they left off on return.
6. iOS and iPadOS: defer system gestures to prevent accidental exits in games and full-screen media.
7. macOS games: do not change the display mode on full screen.
Web: Fullscreen API (`element.requestFullscreen()`), only on a user gesture, with an exit control.

## 15. Collaboration and sharing

1. A Share button in a toolbar or near the content. Customise share options only to what you support.
2. Short permission phrases ("Can edit", "View only"). Simple sharing options at setup.
3. When collaboration starts, show the Collaboration button prominently. Add custom actions only if needed. Post collaboration events in Messages if useful.
4. SharePlay for real-time shared activity.
SwiftUI: `ShareLink(item: url)`. Web: `navigator.share({ title, url })` with a copy-link fallback.

## 16. Charting data

1. Use a chart only to highlight something. For plain data prefer a list or table people can scroll, search and sort.
2. Keep it simple. Reveal detail on demand. Layers of complexity can be shown as progressively richer versions.
3. Use common chart types. Teach novel ones (animate one element at a time).
4. Add descriptive text: title, subtitle, annotations, a headline summary. It supplements, never replaces, accessibility labels.
5. Size to function: large enough to read and to interact, small for glanceable previews.
6. Be consistent across charts with the same purpose. For the same data viewed at several scales keep type, colour, annotations and text the same.
7. Make every chart accessible: labels on values and components, and elements for interaction. Do not rely on colour alone.
8. Chart colour, scales and labels in depth belong to the dataviz skill if available, otherwise to visual-polish.

## 17. Pattern chooser

| Situation | Pattern |
|---|---|
| New user, simple app | No onboarding. Contextual tips |
| Permission needed to function | Explain in onboarding, then system prompt |
| Feature needs a permission later | Ask at first use |
| Slow data | Show cached and placeholders, then determinate progress if known |
| Routine delete | Do it, offer undo |
| Rare, irreversible delete | Alert or action sheet with a destructive button |
| Many settings (a dozen or more is a workable default trigger, not an Apple number) | Move task-specific ones to the task, cut the rest |
| Need to pick one of many known items | Search with suggestions |
