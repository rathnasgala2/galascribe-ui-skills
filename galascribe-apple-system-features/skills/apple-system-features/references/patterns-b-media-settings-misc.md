# Audio, video, haptics, printing, ratings, search, settings, undo, workouts

Contents:
1. Playing audio
2. Playing video
3. Playing haptics
4. Printing
5. Ratings and reviews
6. Settings
7. Searching and undo (pointers to patterns.md (in the apple-platform-ui skill))
8. Workouts

## 1. Playing audio

People expect sound to follow their device controls.
- Silent mode: they want no interruptions, so also mute nonessential sound (keyboard clicks, effects, game soundtracks). Only audio they explicitly start still plays: media playback, alarms, audio and video messages.
- Volume: the system volume governs all sound, music and in-app effects, however it is changed. Ringer volume on iPhone is the exception (set separately).
- Headphones: connecting reroutes sound without a break. Disconnecting pauses playback at once.

Best practices
1. Adjust your own relative levels to mix, never the overall volume. The system volume decides final output.
2. Allow rerouting to other outputs (stereo, car, Apple TV) unless there is a strong reason not to.
3. Use the system volume view (slider plus route control). Its slider look can be customized.
4. Pick the audio category that matches your use. Do not stop another app's music unless you must.

| Category | Use | Silent switch | Mixes | Background |
|---|---|---|---|---|
| Solo ambient | Nonessential sound that silences others (game soundtrack) | Obeys | No | No |
| Ambient | Nonessential sound that lets others play | Obeys | Yes | No |
| Playback | Essential sound (audiobook, language lessons) | Ignores | Maybe | Yes |
| Record | Recording (voice notes). Switch to playback to play them back | Ignores | No | Records in background |
| Play and record | Messaging, calls | Ignores | Maybe | Yes, both |

5. React to external audio controls (Control Center, headphones) only if you are playing, in a clear audio context, or connected to a Bluetooth or AirPlay device. Do not halt another app's audio otherwise. Never redefine what a control means. Ignore controls you do not support.
6. Build custom player controls only for commands the system lacks (custom skip lengths, related content such as a score).
7. If you briefly interrupt other audio, flag your session so others know when to resume.

Interruptions
- Decide how your session reacts. A recorder may refuse to be interrupted by an incoming call unless accepted. A VoIP app must end the call when the iPad Smart Folio closes with the built-in mic, and must not restart (unmuting) when it reopens, which risks privacy.
- When an interruption ends, resume only if sensible. Resumable (phone call) versus nonresumable (a new playlist). Media apps check that it is resumable. A game can resume without checking.

Platform notes
- iOS, iPadOS: use system sound services for short sounds and vibrations.
- macOS: notification sounds mix with other audio by default.
- tvOS: sound plays only when people start it. No sounds for alerts or notifications.
- visionOS: sound is everywhere and gives feedback, so prefer playing it (silence can feel broken in immersion). Design sounds for custom elements. Use Spatial Audio: ambient audio anchors a space, audio sources tie to objects (a moving window's sound follows it). Vary repetitive sounds by randomizing pitch and volume rather than shipping many files. Choose fixed sound (surrounds the wearer, as in Mindfulness) or tracked sound (comes from an object, more realistic). Never use sound as the only carrier of important information. Now Playing audio pauses when its window closes, and non-Now-Playing audio can duck when people look away.
- watchOS: system manages playback. Short clips only while active in foreground. Longer audio continues in the background. Encode at 64 kbps HE-AAC. Consider a Now Playing view.
- Web: do not autoplay with sound. Honor system mute. Set `MediaSession` metadata and actions so lock screen and headphone controls work. Pause when the output device disconnects.

## 2. Playing video

The system players handle playback modes and Picture in Picture. Default mode by aspect ratio:
- Full-screen (aspect fill, some edge cropping): wide video, 2:1 through 2.40:1.
- Fit (aspect, letterbox or pillarbox): standard (4:3, 16:9, up to 2:1) and ultrawide (above 2.40:1).
- tvOS and visionOS players add transport controls (subtitles, audio language, library and favorite actions) and content tabs (Info, Episodes, Chapters). In visionOS controls sit in an ornament.

Rules
1. Use the system player. If custom, copy the system behavior so habits still work.
2. Show video at its original aspect ratio. Bars baked into the frame shrink it in both modes and break edge-to-edge picture-in-picture on iPad.
3. Add extra info (image, title, description) only where it does not cover playback.
4. Support expected inputs: Space plays or pauses on any keyboard (Vision Pro, Mac, iPhone, iPad, Apple TV). Siri Remote gestures on Apple TV.
5. tvOS: put playback-related actions (favorite) in a transport control and supplementary info in a custom content tab. Keep each to a step or two and short.
6. Prevent mixed audio when people switch modes (a picture-in-picture video unmuted while a game plays music). Handle secondary audio correctly.

TV app integration
1. The TV app fades to black and skips your launch screen, so show your own black screen immediately.
2. Start the chosen content at once. No splash, detail or intro animation. If an interstitial is unavoidable, Select steps through and Play skips.
3. Never ask whether to resume. Resume automatically from the previous end time (long clips).
4. If you have profiles, switch to the profile in the request. If none, ask once and remember.
5. After exit people stay in your app: show the detail view for what they watched with a resume option, else a content menu or your main menu. Prepare that view as soon as playback starts.

Loading
- Avoid loading screens. If loading takes over two seconds, show black with a centered spinner and nothing else. Show it only until playback can start and keep loading in the background. Keep branding minimal on the black.

Platform notes
- tvOS: keep logos and noninteractive overlays small and brief. Some displays retain images, so prefer translucent SDR graphics to bright opaque ones. For interactive overlays (quiz, survey) pause with at least a 0.5 second delay and give a clear dismiss that resumes.
- visionOS: let people start playback themselves, use a small resizable window, keep surroundings visible. In full immersion, keep virtual content off the default controls ornament near the bottom. Never auto start fully immersive video. For scrubbing supply a thumbnail track, thumbnails 160 px wide. Do not stretch an inline player to fill a window (controls then sit in-plane). Use a RealityKit video player for splash or transitional video (right aspect for 2D and 3D, captions).
- watchOS: clips up to about 30 seconds. Video H.264 High Profile at 160 kbps, up to 30 fps. Resolution 208x260 px portrait full screen, 320x180 px for 16:9 landscape. Audio 64 kbps HE-AAC. Do not scale clips. A poster image should show the clip's content and must not look like a system control.
- Web: use `<video>` with `controls`, `playsinline`, a `poster`, `preload="metadata"`. Keep the source aspect ratio with `object-fit: contain`. Space toggles play when focused. Show a spinner only after about 2 seconds of load.

## 3. Playing haptics

Hardware: standard controls play haptics on supported iPhones. Apple Watch uses the Taptic Engine (with a tone). Macs with Force Touch trackpads give drag and force-click haptics. Game controllers give haptics on iPadOS, macOS, tvOS and visionOS. Some Apple Pencils and trackpads on iPad.

Rules (extend the haptics section in content-status-inputs-haptics.md (in the apple-platform-ui skill))
1. Use system patterns for their documented meanings only. Otherwise use a generic or custom pattern.
2. Be consistent: each haptic ties to one cause, so people learn it. A failure pattern in a game then means failure everywhere.
3. Match haptics to visuals and sound. Match intensity and sharpness to the animation. Sound can sync with haptics.
4. Do not overuse. Occasional feels right, frequent tires. Best haptics are ones people do not notice but miss when off. Test with people.
5. Prefer short haptics for discrete events. Long ones dilute meaning (and on Apple Pencil Pro make holding it unpleasant).
6. Make them optional and keep the app fully usable without them.
7. Watch interactions: strong vibration can disturb camera, gyroscope or microphone use.

Custom haptics
- Two building blocks: transient (brief taps, like the Flashlight button) and continuous (sustained, like the lasers message effect).
- Each has sharpness (soft, rounded, organic versus crisp, precise, mechanical) and intensity (strength). Combine, vary with context (a big jump hits harder than a small one), optionally add audio.

Platforms
- iOS: standard components, or feedback generators in three families. Notification (outcome of a task, such as a deposit or unlock). Impact (physical metaphor: a snap, a thud). Selection (values changing in a picker or slider).
- macOS with Magic Trackpad: Alignment (dragged item aligns, scaling reaches a size, reaching scrubber ends), Level change (movement between discrete pressure levels, such as fast-forward speed), Generic.
- watchOS: Series 4 and later give Digital Crown haptics, linear detents by default, and table views give detents as items arrive. watchOS also defines named haptics, each with one meaning (the list was an image: see the live page).
- Web: `navigator.vibrate` exists on some Android browsers only. Treat as an enhancement with a setting to turn off. Never rely on it.

## 4. Printing

Applies to iOS, iPadOS, macOS, visionOS. Not tvOS or watchOS.
1. Offer print only when possible. Nothing to print or no printers: dim Print in the macOS File menu, remove it from the iOS and iPadOS action sheet, dim or hide a custom print button.
2. Use the system print view for options the printer supports (page range, copies, two-sided).
macOS extras
3. For app-specific print options, add a custom category in the print panel. Give it a unique name (your app name). Example: presentation apps adding speaker-notes options.
4. For document-specific settings, add a page setup dialog (page size, orientation, scaling, rarely changed). Do not rebuild system options (orientation, reverse order).
5. Show option interdependencies (double-sided printing disables transparencies).
6. Put advanced options behind a disclosure labeled "Advanced Options".
7. Preview a setting's effect (update a thumbnail when a tone control moves).
8. Keep modified settings with the document, at least until it closes.
Web: provide a `@media print` stylesheet, hide navigation, call `window.print()` from a visible Print button, and keep the button hidden when the page has nothing to print.

## 5. Ratings and reviews

1. Ask only after real engagement (a finished level or significant task). Never on first launch or in onboarding: people have not formed a view and may rate low.
2. Never interrupt a task or game. Use natural breaks.
3. Do not pester: allow at least a week or two between asks, and ask again only after more engagement.
4. Use the system prompt (iOS, iPadOS, macOS). It checks earlier feedback, then shows an in-app rating plus optional review that dismisses in one tap or click. People can opt out of such prompts. The system also limits the prompt to three showings per app in any 365-day period, so a request can silently do nothing: never tie a flow to its outcome.
5. Resetting your summary rating for a new version makes ratings current but usually reduces the total count, which can discourage new users. Weigh it.
Web equivalent: show a one-line "How is it going?" prompt after a success moment, once per few weeks, with a single-click dismiss that is remembered.

## 6. Settings

Where things go
- System Settings: global options (appearance, accessibility, language, authentication, scrolling) belong to the system. Never duplicate them. A copy implies the global one does not apply. App entries in system Settings (permissions, notifications, Siri, Search) hold only rarely changed options. Add a button that opens them from your UI when useful.
- In-app settings: general, infrequent options (interface style, game saving, keyboard mapping, account).
- In the task: options that change a task (show or hide parts of a view, reorder, filter) go on the affected screen, where results are visible. Games treat such changes as play.

Rules
1. Choose defaults that serve most people (a game picks performance for the device automatically).
2. Have few settings. Many make it hard to find one.
3. Open settings the expected way: Command-Comma on Mac, Esc in games.
4. Detect instead of asking (connected controller, Dark Mode).
macOS
- A Settings item in the App menu (document options go in the File or similar document menu). No toolbar settings button.
- Dim the minimize and maximize buttons. The window sizes to the pane.
- Use a fixed toolbar that always marks the active pane. Window title follows the pane, or "App Name Settings" for one pane. Reopen on the last viewed pane.
watchOS: apps cannot add to system Settings. Put a few essential options at the bottom of the main view or in a More menu.
Web: keep one Settings page (also a menu item and a keyboard shortcut if you have shortcuts), do not mirror OS theme or language preferences with extra toggles unless offering an override, honor `prefers-color-scheme` and `prefers-reduced-motion`.

## 7. Searching and undo

- Both are already covered in depth in patterns.md (in the apple-platform-ui skill) (Searching, Undo and redo). Key page rules not to lose: search starts as people type, shows scope, offers recents and predictions, hides history from onlookers. Undo labels name the action, multiple levels, routine deletes prefer undo to confirm, standard shortcuts and symbols stay untouched.

## 8. Workouts (watchOS fitness; also iPhone and iPad)

Large devices (iPad Pro, Mac, Apple TV) are used for live or recorded sessions. iOS, iPadOS, watchOS only.
1. In a watch workout session show data people want between wrist raises (elapsed or remaining time, calories, distance) and relevant controls (lap, interval).
2. Remove distractions: no workout list or other app areas during a session.
3. Make an active session unmistakable, for example a distinct metrics page with live values and a unique layout.
4. Controls (pause, resume, stop) easy to find and tap, with clear feedback when a session starts or stops.
5. If sensors fail (water blocks heart rate), explain what is still tracked, in wording like the Workout app (pool swim: calories, laps and distance still come from the accelerometer).
6. End with a summary of recorded data, ideally with Activity rings.
7. Discard or confirm very short sessions (a few seconds).
8. Large, high-contrast, well-arranged text for people in motion.
9. Use Activity rings only for their documented purpose, with the Activity app's colors and meanings.
