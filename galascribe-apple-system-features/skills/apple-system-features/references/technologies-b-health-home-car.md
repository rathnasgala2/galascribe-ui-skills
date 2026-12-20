# Health, home, car, games, AR, motion, nearby

Contents:
1. CarPlay
2. HealthKit (permission, Activity rings, Health icon, wording)
3. CareKit
4. ResearchKit
5. HomeKit
6. Game Center
7. Augmented reality
8. Nearby interactions
9. Gyroscope and accelerometer

## 1. CarPlay

Drivers use it while driving. Build with the system templates (audio, communication, navigation). You supply content, iOS renders it. No layout per screen or input hardware. Audio and video apps also run on HomeView with no changes.

- No interaction on iPhone while CarPlay is active. Do any setup before the car moves.
- Never lock people out because the phone wants input. The app must work with the phone in a bag. Resolve phone problems after the car stops.
- Work with the phone locked.
- Errors: report them in CarPlay, never tell people to pick up the phone.
- Audio: coexists with the car radio and navigation prompts. Do not autoplay unless the app plays one source or resumes interrupted audio. Do not start an audio session before you can play, since it silences other sources. Start playing as soon as enough audio is loaded (the system shows the selection highlighted with a spinner until ready). Show Now Playing when ready, load details in the background. Resume after temporary interruptions (a call) if audio was playing. Do not resume after permanent ones (a Siri playlist). Adjust relative mix levels but never the overall volume.
- Display sizes (px): 800x480 (5:3), 960x540 (16:9), 1280x720 (16:9), 1920x720 (8:3). The system scales to look about the same size on each.
- Layout: clean, scannable, no clutter, consistent. Big items look important and are easier to tap. Put key content and controls in the upper half.
- Color: limited palette that matches the logo. Do not use one color for interactive and non-interactive elements. Test in a real car, in different light (night, sun glare, window tint). Support light and dark. Do not rely on color alone.
- Images: supply `@2x` and `@3x` for all artwork (landscape and portrait supported). Reuse the iPhone app icon. Do not use a black icon background (lighten it or add a border). App icon sizes: 120x120 px (`@2x`), 180x180 px (`@3x`).

## 2. HealthKit

Request health data only if the app has health or fitness function.

Privacy:
- Give a privacy policy URL at submission.
- Ask when needed, in context (weight when logging weight, not at launch). People can change permissions, so ask each time you need access.
- Add a few short sentences to the system permission screen explaining why and the benefit. Do not build custom screens that mimic it.
- Leave health sharing choices to the system's own privacy screens. Do not build extra screens that change data flow.

Activity rings (Move, Exercise, Stand only):
- Use them only for those three. Never for other data, and never a look-alike ring for them.
- One person only, and make clear whose (label, photo, avatar).
- Not for decoration, labels, backgrounds, branding, app icon or marketing.
- Never change colors, filter or alter opacity of rings or background. Design the surroundings to blend (for example, enclose them in a circle).
- Keep an outer margin at least equal to the gap between rings. Nothing may crop or touch it. For a circle container, set the corner radius of the enclosing view, do not apply a circular mask.
- Separate other rings with padding, lines, labels, color or scale.
- Notifications: do not repeat the system's progress, never show rings in your notifications. App-specific references are fine.

Apple Health icon:
- Use only the Apple-provided icon, next to the name Apple Health, no smaller than other health app icons nearby.
- Not a button. Do not mask, round, add borders, overlays, gradients or shadows. Clear space 1/10 of its height. Do not composite it onto another graphic or use it inside text.
- Do not show Health app screenshots (copyrighted).

Wording: say "Apple Health" or "Apple Health app", never "HealthKit" in user copy. Capitalize Apple Health (all caps only if the whole UI is all caps). Use the system translation of Health.

## 3. CareKit

For care plans (chronic illness, recovery, wellness). CareKit UI supplies views, CareKit Store holds patient, plan, task and contact data on the device.

- Privacy: policy URL, permission before reading any device data, protect all data.
- HealthKit inside CareKit: same permission rules as HealthKit (in context, descriptive text on the system screen, sharing only via system Settings). Motion data (stationary, walking, running, cycling, driving, steps, pace, stairs) and camera or photos for sharing with a care team need permission.
- Three view types, each for its purpose: tasks, charts, contacts. A view is a header (text, symbol, disclosure indicator, optional separator) plus a vertical stack of content.
- Task fields: title (required), schedule (required), instructions (optional), group ID (optional).
- Five task styles: simple (one step), instructions (simple plus info text), log (record events, can show timestamps), checklist (multistep list), grid (compact multistep buttons with short titles).
- Color may reinforce task type but never as the only signal. Use accurate, simple wording (the medication's marketing name). Add video or images for complex tasks.
- Charts: bar, scatter, line. Give title, subtitle, axis markers, data. Highlight trends. Short labels (put the unit "BPM" on the axis once). Distinct colors, not shades meaning different things. Legend when colors are not obvious. Name the time unit. Consolidate big data sets. Offset outliers so small values stay readable.
- Contacts: simple or detailed. Color can categorize care team members.
- Notifications: few, coalesced, with a detail view that allows acting without opening the app.
- Use the provided symbols. Custom ones (SF Symbols based) must relate to health, not decoration or a corporate logo. Branding stays subtle (color, tone). No advertising.

## 4. ResearchKit

Onboarding order, never reorder: 1 introduction (subject, purpose, quick login for existing participants), 2 eligibility (as early as possible, only necessary criteria, simple language), 3 informed consent, 4 data and notification permission (explain why, only what is critical).

- Consent: make sure people understand first. Split a long form into sections (data gathering, use, benefits, risks, time, how to withdraw), each a plain overview with an optional Learn More. People must be able to view the whole form. Optional quiz. Then confirmation, signature and contact info. Email a PDF copy. Follow App Store consent rules. This is not legal advice.
- Surveys: say number of questions and time, one question per screen, show progress, keep short (several short beat one long), explanatory text slightly smaller than the question, announce completion.
- Active tasks (speaking, tapping, walking, memory): clear simple instructions, state timing or condition needs, make completion obvious.
- Profile screen (edit changing data, upcoming activities, leave study, view consent and privacy policy) and a dashboard (progress, encouragement, aggregate comparisons). Keep both reachable at all times.

## 5. HomeKit

Use HomeKit terms exactly. Home is the root of the hierarchy (homes, rooms, zones, accessories, services, characteristics). People may have several homes.

- Terms: room (a name only), zone (rooms group, optional, enables "all lights downstairs"), accessory (physical device, has a category), service (controllable feature), characteristic (attribute such as speed, brightness), service group, action, scene (UI always says scene, never action set), automation.
- Never show the words service or characteristic in the UI. Use descriptive names (speed, brightness).
- Show room, zone and home details in the accessory detail view, not hidden in settings. Defer to the Home app settings and never ask people to set up the home again.
- Setup: use the system setup flow first, then a custom post-setup experience. Give a purpose string for Home data access. Do not require an account or personal data (make cloud accounts optional, after setup). Do not force other platforms' setup inside the HomeKit flow.
- Names: suggest good service names, never company or model names. Rules: only letters, digits, spaces and apostrophes. Start and end with a letter or digit. No emoji. Examples that fail: "📚 lamp", "#2 garage door". Okay: "Reading lamp", "2nd garage door". Avoid room names inside service names ("kitchen light") because they confuse voice control. Explain problems briefly and offer alternatives.
- Siri: show example phrases after setup, teach complex commands later (scene detail view). Siri resolves service, category, room, zone, service group, scene, characteristic ("brighter"), home. Suggest zones and service groups. Offer shortcuts only for functions HomeKit lacks, and never for scenes or actions HomeKit already supports.
- Custom features: say what to do in your app and what in the Home app. Defer to HomeKit when your data differs and mirror outside changes. Show conflicts visually. Ask before writing to the HomeKit database and never overwrite without explicit direction.
- Cameras: do not cover the image. Show a microphone button only if the camera has two-way audio.
- Icons and wording: Apple-provided HomeKit icon only (black on light, white on dark, or a custom color matching the other tech icons), non-interactive, not inside text, same treatment as neighbor icons. The Apple Home app icon may link to its App Store page. Keep Apple and HomeKit mentions less prominent than your name. No Apple trademarks in the app name or images. Do not translate them or make them possessive or plural. Do not imply endorsement or that HomeKit performs an action. Use "works with HomeKit", not "HomeKit lightbulbs". First mention: "Apple Home app", later "Home app".

## 6. Game Center

- Check sign-in at launch and initialize the player then. It helps discovery (Top Played, friend recommendations).
- Access point: show in menus or settings, not in gameplay, splash, cinematics or tutorials. Fixed at any of four corners. Keep controls away (collapsed and expanded sizes differ). iOS, iPadOS, macOS lead to the Game Overlay. visionOS and tvOS lead to a full-screen dashboard. Consider pausing the game while it is open.
- Custom links use Apple artwork unaltered and exact terms: Game Center (not GameKit or game center), Game Center Profile, Achievements (not Awards, Trophies), Leaderboards (not Rankings, Scores), Challenges (not Competitions), Add Friends.
- Achievements: four states (locked, in progress, hidden, completed). Upload order is display order. Title and description max two lines each (title-style caps for title, sentence-style for description). Use progressive achievements. One unique image per achievement, circular mask so keep content centered. Image size: see the live page.
- Leaderboards: classic (best all time) or recurring (resets on an interval). Group with leaderboard sets (difficulty, activity, genre). One unique image each. tvOS needs layered images for focus. Keep key content clear of crops. Image size: see the live page.
- Challenges: built on leaderboards, 1 to 5 minutes, solo-playable, skill-based. Track the most recent score, not personal best or total progress. Deep-link into the exact mode, run onboarding first and say the challenge starts afterward. Artwork: JPEG or PNG, sRGB or P3, 72 DPI minimum, 1920x1080 pt (3840x2160 px at `@2x`), cropped area 1465x767 pt (2930x1534 px at `@2x`). Keep key content out of the title and description area. Localize text in the art through App Store Connect or Xcode.
- Multiplayer (real-time or turn-based): party codes are alphanumeric, typically eight characters (for example 2MP4-9CMF). Allow late join, early leave, return, show the current code, allow manual entry. Default invite UI covers nearby or recent players, friends, contacts. Activity artwork uses the same spec as challenge artwork.
- tvOS: optional dashboard image 600x180 pt (1200x360 px at `@2x`), PNG, TIF or JPG, sRGB or P3, 72 DPI minimum. Use a logo or word mark, not the app icon.
- watchOS: no system Game Center UI. The content appears on the paired iPhone.

## 7. Augmented reality (iOS, iPadOS)

- Offer AR only on capable devices. AR-first app: restrict to ARKit devices. Optional AR: hide the feature, do not show an error.
- Use the whole display. Few controls. Realistic assets: right scale, on detected surfaces, matched lighting and camera grain, soft top-down shadows. Update scenes 60 times per second. Prefer small or coarse reflective surfaces. Add sound and haptics for contact. Little text in the scene.
- Extra info or controls: screen space, translucent indirect controls placed where the device need not move.
- Plan for small rooms and no flat surfaces: state requirements up front, vary features by environment. Avoid fatigue (objects at a comfortable distance, short levels with breaks). Introduce movement gradually. Avoid sweeping motion (safety).
- Coaching: use the built-in coaching view for initialization and relocalization. Hide other UI while it shows. Build a custom one only if needed.
- Placement: show when a surface is found with an indicator aligned to the plane. Place instantly, refine later (nudge back onto the surface). Cue offscreen objects. Do not align to surface edges. Use plane classification (floor, table).
- Interaction: prefer direct manipulation. One-finger drag moves, two-finger rotation spins. Accept touches near small or distant objects. Allow scaling only when it fits (not for furniture preview), never as a distance control. Test pinch against rotation conflicts. Keep moving objects attached to surfaces and visible. Use motion and proximity too.
- Multiuser: maps merge automatically. Allow people occlusion. Allow late joining via implicit map merging.
- Image detection: wait up to one second before removing content when a detected image disappears. Keep 100 or fewer reference images active (switch sets by context). Use tracked images sparingly.
- Wording: friendly, not technical. "Unable to find a surface. Try moving to the side or repositioning your phone." not "Unable to find a plane. Adjust tracking." Suggest: more light and moving around (insufficient features), move slower (excess motion), textured surface (slow detection). Prefer 3D hints over 2D text. Critical text in screen space. Text in 3D must face the viewer at constant size.
- Interruptions: tracking stops, so relocalize with the coaching view, hide placed objects during it, allow cancel and reset, embed non-AR tasks (change upholstery) inside the AR view. Show a visual cue if face tracking is lost for more than about half a second.
- AR glyph: only to start an ARKit experience, change only size and color, clear space 10% of its height. AR badges (collapsed or expanded) mark items viewable in AR, unaltered.

## 8. Nearby interactions

Needs Ultra Wideband devices and the Nearby Interaction framework. Permission is requested. Identifiers are random and last only for the session.
- Base ideas on physical actions (bring devices close to move audio).
- Use distance, direction and context. Feedback should sharpen as the distance shrinks (Find My arrow turns into a pulsing circle) and be continuous.
- Mix visual, audio and haptic feedback: visual while looking at the screen, audio and haptics while looking around.
- Never make it the only way to do a task.
- Hold in portrait: landscape lowers accuracy. Prefer implicit visual hints over saying "hold in portrait". Design for the sensor field of view (like the Ultra Wide camera). Outside it you may get distance without direction. People, animals and large objects in between reduce accuracy, so mention it in onboarding.
- iOS gives distance and direction. watchOS gives distance only, and the app must be in the foreground. Not on macOS, tvOS, visionOS.

## 9. Gyroscope and accelerometer

- Use motion data only for a clear benefit (fitness feedback, gameplay). Never collect it just to have it.
- Provide purpose copy. It appears in the permission request on first access.
- Outside active gameplay, do not drive the interface directly with tilt or shake. Gestures can be imprecise, physically hard, and drain battery.
- Available on iOS, iPadOS, watchOS. tvOS uses the Siri Remote gyroscope.
