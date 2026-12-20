# Patterns, continued: help, multitasking, live viewing, sharing detail

Contents: 1 Offering help (tips and tooltips). 2 Multitasking. 3 Live-viewing apps. 4 Collaboration and sharing detail. 5 Full screen detail. 6 Account detail. 7 Chart detail. 8 Web forms.

The short versions of launching, onboarding, loading, entering data, feedback, modality, accounts, full screen, sharing and charts are in patterns.md (in the apple-platform-ui skill). This file adds the parts that file leaves out.

## 1. Offering help

Help is for the cases where an intuitive interface is not enough. Match the help to the task:
- One or two steps: a short inline view that names the task.
- Several steps or a large goal: a tutorial.
- Always tie help to what the person is doing right now, and make it easy to dismiss or skip.

Content rules:
1. Use words and images that fit the input in use. Do not show a game controller to someone using a remote. Do not say "click" on a phone or "tap" on a Mac.
2. Make help inclusive (see the inclusion rules in patterns-b-privacy-inclusion-rtl.md (in the apple-platform-ui skill)).
3. Do not explain how standard components work. Describe what your app does with them. If a control or input is unusual (a remote held rotated 90 degrees), show an animation or graphic, not a paragraph.

### Tips

A tip is a small, transient view that teaches one new or less obvious feature or a faster way to do something.
- Choose the form: popover tip to keep content flow undisturbed, inline tip when surrounding content must stay visible. An inline tip can be an annotation (points at one control) or a hint (not tied to one control).
- Use a tip only for features that are easy to describe. More than three actions is too much for a tip.
- One or two sentences, direct, action-oriented. No promotion, no mention of other features or flows. Promotion means anything that sells or does not match what the person is doing now.
- Add eligibility rules: by parameter (a setting) or by event (the person has not used the feature yet). Never show a tip about a feature the person already used. With several tips, set a display frequency, for example once every 24 hours (a workable default).
- Include the image or symbol people associate with the feature, in the filled variant. Do not repeat the same image in the tip when the tip points straight at that image in the UI.
- A tip may carry a button that opens the relevant settings, a setup flow or further reading.
- SwiftUI: TipKit. Web: an `aside role="note"` near the control (example in patterns.md (in the apple-platform-ui skill) section 2), shown once, with stored dismissal.

### Tooltips (macOS, visionOS, and iPhone and iPad apps on a Mac)

Shown when the pointer rests on a control, or on visionOS when the person looks at it.
- Describe only the control the person is on, not neighbours or larger tasks.
- Say what the action does, starting with a verb ("Restore default settings", "Add or remove a language from the list").
- Do not repeat the control's name.
- At most about 60 to 75 characters (localisation changes length). Use a sentence fragment and drop articles. If it needs more, simplify the interface.
- Sentence case. Complete sentences have no final period unless your style needs one.
- Tooltips may differ by control state.
- Web: `title` is weak (not on touch, slow, poorly announced). Prefer `aria-describedby` text revealed on hover and on focus.

## 2. Multitasking

Every app needs to work with it. The exceptions are rare: some games, and visionOS apps in a Full Space. Not supported on watchOS. People assume something is broken if multitasking fails. Because you cannot know when it starts, always be ready to save and restore context.

Rules for all platforms:
1. Pause anything that needs attention when the person switches away (games, video, slideshows). On return they continue as if they never left.
2. Audio interruptions: for a primary interruption (music, podcast, audiobook) pause indefinitely. For a short one (a navigation prompt) lower the volume or pause, then resume the original volume or playback when it ends.
3. Finish user-started tasks (a file fetch, a video export) in the background before suspending, if no further input is needed.
4. Notify on completion only for important or time-sensitive tasks. For routine or secondary ones let people check when they return.

Platform notes:
- iPhone: Picture in Picture for video and FaceTime alongside another app.
- iPadOS: several apps side by side and several windows of one app. Full-screen mode (app switcher) or windowed mode (resizable, tiling controls, the front window shows coloured window controls and casts a shadow on those behind). The app is not told which configuration is in use. Adapt to any size (size classes, container width).
- macOS: multitasking is the default. Windows layer with shadows and state-dependent appearance.
- tvOS: Picture in Picture where supported.
- visionOS: several apps in the Shared Space, one active window at a time. The window the person looks away from turns more translucent and recedes along the z-axis, and a feathered mask is applied to it. Do not alter window edge appearance (it interferes). Closing a window in the Shared Space sends the app to the background without quitting. For the Now Playing app, closing the window pauses audio, and people resume from Control Center. Do not pause a window's video when the person looks away. Audio can duck when the person looks at another app, unless you are the Now Playing app.
- Web: `visibilitychange` to pause media and timers, save drafts on `pagehide`, handle layouts at any width.

## 3. Live-viewing apps

Priorities: make live content the hero, distinguishable from video on demand (VOD) at a glance, and start playback with the fewest taps.

1. Put live content in the first tab. Aim for one tap or none to start. A "Watch Now" button on featured or last-watched live content disappears on tap and playback goes full screen.
2. Make live look live: a "Live" row, with a badge, symbol or sash on each live item. Show progress of the running programme (a bar) so people know where they land.
3. Playback is always the primary action. Other actions (Start Over, Record, Favorite, save to the device) appear in the same order everywhere, for example Watch, Start Over, Record, Favorite. Show other air times so people can schedule.
4. Content footer for browsing channels during playback: subtle darkening for legibility, a badge or tinted progress bar on the thumbnail of the current programme, categories matching the programme guide, symmetric gestures (swipe up opens, swipe down closes).
5. Change of channel needs instant visual feedback (confirms arrival, buys loading time).
6. Audio follows context: audio plays while browsing in the live context. Leaving the live tab stops it.
7. Programme guide (EPG): show current programme, channel and time on open with an easy way back to playback. Make paging, scrolling and jumping easy. Offer My Channels or Favorites. Group in familiar categories (Movies, TV Shows, Kids, Sports, Popular). Let people browse while content continues in Picture in Picture or in the background.
8. Cloud DVR: start and stop recording from the info panel. Future programme: record only that one or all future episodes. Let people be exact (current episode only, new episodes only, games for specific teams). Allow playback and delete in the DVR area, plus storage management (delete watched or older than N days, or automatic overwrite of oldest or watched).
9. tvOS launch: may start playing live content after a few seconds of inactivity.

## 4. Collaboration and sharing detail

- Put the Share button in a toolbar or near the content. SwiftUI `ShareLink`. The system share sheet (iOS 16 and later) and sharing popover (iPadOS 16, macOS 13 and later) include file-sharing method and permission choices.
- Customise the share sheet only for sharing types you support. "Send a copy" works with CloudKit by passing the file together with the collaboration object, comes by default with iCloud Drive, and with custom collaboration by including a file or its plain-text form in the collaboration object. Custom collaboration needs universal links.
- Write a succinct permission summary ("Only invited people can edit", "Everyone can make changes"). The system shows it on a button that opens the options.
- Keep custom share options few and grouped: who can access, edit or read only, whether collaborators can add people.
- When collaboration starts, show the Collaboration button next to Share. Its popover has three parts: collaborators with Messages or FaceTime buttons, your custom items, and a manage button (default title "Manage Shared File", customisable; CloudKit provides the management view, otherwise you build one). Keep custom items to the few essentials (Notes shows recent updates and a way to see more).
- Post collaboration events to Messages (content changed, membership changed, a person mentioned) with a universal link to the relevant place in the app.
- visionOS: the Shared Space streams the current window when screen sharing. If someone enters a Full Space during sharing, the stream pauses for others until the app returns to the Shared Space. watchOS: use the SwiftUI share link to present the share sheet. tvOS: not available.

## 5. Full screen detail

- iPhone, iPad and Mac only. Apple TV and Watch already fill the screen. visionOS people expand windows or use the Digital Crown for immersion.
- Offer it for games, media, slideshows and deep focus work.
- Layout may change proportions but should not change which items appear, and should avoid jarring transitions. Do not resize the window in code.
- Essential controls stay available or easy to reveal. Hidden toolbars return with a familiar gesture (tap, swipe down, move the cursor to the top). Keep them visible when needed for navigation or tasks.
- Do not end full screen automatically when people switch away or finish. Pause games and slideshows on leave and resume on return.
- Dock: let people reveal it on iPadOS and macOS, except in games. To avoid accidental reveals in a game, iPadOS can ignore the first swipe up from the bottom edge, and macOS can hide the Dock.
- iOS and iPadOS: the home indicator hides shortly after entry and reappears on interaction at the bottom, so one swipe exits. Keep that by default. If it causes accidental exits, require two swipes.
- macOS: use the system full screen so the camera housing area at the top centre is handled. Let people enter by the window button, the View menu item or Control-Command-F. No custom window-mode menu. A game may add its own toggle. Games must not change the display mode on entering full screen.

## 6. Account detail

- Passkeys are the fallback when Sign in with Apple is not used on iOS, iPadOS, macOS and visionOS. People give only a user name. If passwords stay, require two-factor authentication.
- Deletion: deactivation is not deletion. Follow regional law (right to be forgotten). When law forces you to keep data (health records) or follow a process, say so plainly. The deletion link must be discoverable, not hidden in policy pages. Deletion must also be supported for subscriptions bought elsewhere.
- tvOS: ask for the minimum, prefer another device for sign-up or authentication (associated domains let Apple TV suggest the saved sign-in). For shared accounts, tvOS 16 and later can share one sign-in while keeping each person's profile and data, so do not ask for a profile every time. For more than a little data, send people to a website on another device. The email keyboard screen lists recent addresses.
- TV provider sign-in is system level. Never tell people to sign out through privacy controls.
- watchOS: use the system's iCloud sync for autofill and preferences.

## 7. Chart detail

- Typical jobs: trends over time (history or forecast), the current state of something that changes, comparing categories or one item over time.
- Inspect the data at three levels to find what to show: macro (totals, averages), mid (useful subsets), single points (specific values to call out).
- Interactive charts: ship versions that add capability step by step so people learn the controls.
- A novel chart needs a short teaching moment (animate each element in turn).
- A text summary above a chart ("Chance of light rain in the next hour") helps but never replaces accessibility labels.
- Small charts give glanceable previews of a larger version. When the large one opens, keep the style, colours, marks and annotations.

## 8. Web forms (for the data entry and account rules)

```html
<input type="password" autocomplete="new-password" minlength="12">
<input name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}">
<button type="submit" aria-disabled="true">Continue</button>
```
Keep a disabled-looking Continue honest: set `aria-disabled` and explain what is missing in text near the field, because a truly disabled button gives no reason.
