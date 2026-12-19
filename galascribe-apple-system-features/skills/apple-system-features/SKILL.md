---
name: apple-system-features
description: "Designs, builds and reviews the system-level parts of an Apple app, following Apple's Human Interface Guidelines: widgets, notifications and badges, Live Activities, Control Center controls, App Shortcuts, App Clips, watch complications, Apple Pay, in-app purchase, Sign in with Apple, Wallet passes, Maps, VoiceOver technology, Siri, iCloud, SharePlay, Tap to Pay, machine learning and generated content, Mac Catalyst, CarPlay, HealthKit, HomeKit, Game Center, augmented reality, watchOS, tvOS, visionOS and spatial layout, games, the macOS menu bar, Apple Pencil, windows, pointer, drag and drop, file management, media playback, ratings, settings and workouts. Use for requests like add a widget, design a Live Activity, write a notification, add Apple Pay or Sign in with Apple to checkout, build for Apple Watch, Apple TV or Vision Pro, make an App Clip, or review a system feature against Apple conventions. Core screen rules (layout, type, colour, components, accessibility) are in the apple-platform-ui skill."
---

# Apple system features

This skill holds the working rules of Apple's Human Interface Guidelines (HIG) for the parts of an app that live outside its own screens or on other platforms: notifications, widgets, Live Activities, controls, App Clips, payments, sign-in, system services, health, home, car, AI, and the watchOS, tvOS and visionOS platforms. Use it to design one of these features, or to review one against the conventions.

The HIG is the standard this skill implements. The skill is an independent summary, not affiliated with or endorsed by Apple. The pages were read in December 2026. Apple changes values between OS releases: where a value matters to a decision, re-check the live page on Apple's developer site, in the "Design" section, for the feature.

The core screen rules (layout, safe areas, type, colour, dark mode, standard components, accessibility, writing) are in the `apple-platform-ui` skill. Use that skill for them, and read its references for any screen inside the app that these features open.

## First step: read the matching reference file

This file holds the defaults. The reference files hold the full tables, the less common cases and the worked examples. Read the matching one before you design the feature. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. In your report, name the files you read.

Each file below starts with a contents list. Open only the one that matches the task.

| Task | File |
|---|---|
| Notifications and badges, managing notifications (Focus, interruption levels), widgets (families, rendering modes, margins, text limits, updates, interactivity, size samples) | references/system-experiences-notifications-widgets.md |
| Live Activities, Control Center controls, App Shortcuts, snippets, Home Screen quick actions, Action button, Camera Control, App Clips | references/system-experiences-activities-controls-clips.md |
| Complications, watch faces, Top Shelf, Always On, status bars | references/system-experiences-watch-tv-ambient.md |
| Apple Pay, in-app purchase, Sign in with Apple, Wallet. Read before any checkout, subscription or sign-in screen | references/technologies-payments-identity.md |
| Maps and VoiceOver, with SwiftUI and ARIA mapping | references/technologies-maps-voiceover.md |
| Tap to Pay, ID Verifier, NFC, Siri, iCloud, iMessage apps and stickers, Live Photos, photo editing, SharePlay, ShazamKit, AirPlay | references/technologies-system-services.md |
| Machine learning, generative AI, Mac Catalyst. Read before any predictive or generated content feature | references/technologies-b-ai-catalyst.md |
| CarPlay, HealthKit, CareKit, ResearchKit, HomeKit, Game Center, augmented reality, nearby interactions, motion sensors | references/technologies-b-health-home-car.md |
| tvOS focus and remotes, watchOS Digital Crown, games and game controls, iPhone Duo | references/platforms-tv-watch-duo-games.md |
| visionOS design: eyes, spatial layout, immersion, ornaments | references/platforms-visionos-spatial.md |
| The macOS menu bar, edit menus, Dock menus, Apple Pencil, Scribble | references/platforms-menus-pencil.md |
| Windows (iPadOS, macOS states, visionOS windows and volumes), macOS panels and HUDs, pointer and trackpad, drag and drop, file management, saving, document launcher | references/windows-pointer-drag-files.md |
| Audio, video and picture-in-picture, haptics patterns, printing, ratings and reviews, settings, workouts | references/patterns-b-media-settings-misc.md |
| Offering help, multitasking, live viewing apps, extra detail for sharing, full screen, accounts, charts | references/patterns-more-help-multitasking-live.md |
| Chart components, activity rings, gauges, extra gesture and keyboard detail | references/components-status-charts-rings-keys.md |

Other topics are in the `apple-platform-ui` skill: design principles, layout, size classes, Dynamic Type, colour, materials, SF Symbols, app icons, motion, accessibility, UI writing, tab bars, sidebars, sheets, popovers, alerts, buttons, pickers, lists, gestures and keyboard shortcuts, onboarding, loading, search, permission prompts, privacy and inclusion.

## When to use / when not

Use it to design or review a widget, a notification, a Live Activity, a control, an App Clip, a complication, a checkout or subscription flow, a sign-in screen, a feature that uses Maps, Siri, SharePlay, health data, home devices or CarPlay, an AI or generated content feature, or an app for Apple Watch, Apple TV or Apple Vision Pro.

Do not use it for Android, Windows or a strict cross-platform system. For the in-app screen itself, use `apple-platform-ui`. Other skills own: gesture physics and spring tuning (interaction-details), hierarchy, spacing and depth (visual-polish), signifiers and error prevention (intuitive-controls), demo verdicts (design-review). If a brand rule must win over a convention, record the deviation and the reason, then continue.

## Core rules

Values come from the HIG unless marked "workable default".

1. Consent first. No notification, location, health, camera or tracking request before the person has a reason to say yes. Ask at first use, with a specific purpose string. Handle a refusal: the app still works.
2. A system surface shows a glance, not the app. A widget, Live Activity, control, complication or notification gives one useful fact or action. Details stay in the app. Tapping the surface opens the app at the matching content.
3. Nothing sensitive on a surface other people can see: Lock Screen, Always On, a Watch face, a notification preview, a shared TV. Give a neutral summary or let people choose.
4. One event, one notification. Never use a notification for an error that the app can show inline, for ads in a transactional channel, or to ask for a rating. Respect interruption levels and Focus. Badges count unread items only.
5. Use the system look and the system words. Buttons for Apple Pay and Sign in with Apple come from the system or follow the published size, style and title rules exactly. Never redraw a logo, never restyle a mark as a button, never hide the button or show it disabled.
6. Do not swap payment technologies: Apple Pay for physical goods, services and donations; in-app purchase for digital content in an app. Offer Apple Pay first where the person has a card. Keep checkout inside your own branding and collect options before the payment sheet.
7. Sign in with Apple: offer it beside other sign-in options, ask for no more data than you need, never make a person create a password for it, and keep account deletion in the app.
8. Widgets and complications: pick the families you can fill well, support all rendering modes (full colour, accented, vibrant), keep margins and text sizes from the system templates, update on a budget, never poll for show. An interactive element does one small task.
9. Live Activities: for a task or event with a start and an end (hours, not days). Support every presentation (compact, minimal, expanded, Lock Screen, StandBy). Text large, no ads, no sensitive data.
10. App Clips: the whole task, or the whole demo, without adding the app. Small, no sign-in wall, one clear ask to add the full app at a natural pause, never by notification.
11. Platform fit beats sameness. watchOS: a glance and one tap, Digital Crown for precise values. tvOS: focus and the remote, large type, a layout seen from a distance. visionOS: content in the field of view, windows by default, the least immersion that fits, large targets, no motion that jars. CarPlay: few taps, glanceable, no text entry. Same information architecture and wording, different presentation.
12. Accessibility is part of the build: labels, VoiceOver order, text that scales, Reduce Motion, captions for media, a path that needs no hover, gaze or precise touch. A system feature must work with Switch Control and voice.
13. Words are interface. Short titles, sentence-case bodies, verb actions, no blame, no app name in a title the system already labels.
14. Privacy by design. Collect the least data, say why, keep health, location and identity data on the device when you can, and never use it for something the person did not agree to.
15. Generated and predicted content is labelled, editable and reversible. Show confidence only when it helps, give a way to correct a result, and never present a guess as a fact.
16. Test on the real surface. Check light and dark, Always On at reduced luminance, the smallest and largest sizes, hidden previews, a slow network, a refused permission, and the empty and error states.

## Procedure: building a system feature

1. State the job of the feature in one sentence: who sees it, where (surface and platform), and what they can do in one tap.
2. Open the matching reference file. Choose the family, presentation or API from its tables.
3. Decide what the surface shows at a glance, what it hides, and where a tap leads in the app.
4. Define every state: loading, empty, stale, offline, refused permission, error, sensitive content hidden.
5. Set the text, colours by role and the size behaviour, using the templates in the file.
6. Add accessibility and copy, then the privacy statement or purpose string.
7. Run the review checklist, fix, re-run.

## Procedure: reviewing an existing feature

1. Capture each surface and size, in light and dark, with previews hidden and Always On.
2. Run the checklist. Press every action. Turn a permission off and check the fallback.
3. Rank findings: blocks use or leaks data, breaks convention (wrong technology, restyled system button), polish.
4. Give each finding a fixed value or component and the reference file that holds the rule.

## Review checklist

1. Permission asked late, with a specific reason. Refusal handled.
2. No sensitive data on the Lock Screen, Always On, Watch face or notification preview.
3. Notifications: one per event, concise title and body, up to four actions that act without opening the app, no error alerts, badge counts unread only.
4. Widgets: right families, all rendering modes checked, margins from the template, text within the limits, tap opens the matching content.
5. Live Activity: every presentation built, ends when the event ends, no ads, large text, height changes with content.
6. Controls and shortcuts: one action each, clear name and symbol, work without opening the app when the task allows.
7. App Clip: whole task without the full app, small, one polite ask to add the app.
8. Payments: the right technology for the goods, Apple Pay first and from the system, no custom look-alike, options collected before the sheet, errors name the field.
9. Sign in with Apple: system button or exact custom button rules, minimal data, account deletion inside the app.
10. watchOS, tvOS, visionOS: input fits the device (crown, focus, gaze), type and targets sized for the platform, no content outside the field of view or the focus path.
11. System services (Siri, iCloud, SharePlay, Maps, health, home, car): the feature degrades when the service or the data is missing.
12. AI and generated content: labelled, correctable, reversible, no sensitive guess.
13. Accessibility: labels, order, text scaling, Reduce Motion, captions, keyboard or switch path.
14. Copy: verb actions, no blame, next step in empty states.

## Trade-offs

| Conflict | Resolve by |
|---|---|
| Rich widget versus glanceable | One fact and one action per family, details in the app |
| Frequent updates versus the update budget | Update on events that change the content, show the time of the last update |
| Notification reach versus fatigue | Fewer, higher value alerts, lower the interruption level for the rest |
| Custom checkout look versus Apple Pay rules | Keep your branding around the page, the system button inside it |
| Sign-in friction versus account value | Delay sign-in until the first need, offer Sign in with Apple |
| Immersion versus comfort and context | Windows first, the least immersion that serves the moment |
| Personal health data versus feature depth | Ask for each data type at the moment of use, work without it |

## Values that move

Re-check these pages of Apple's Human Interface Guidelines (on Apple's developer site, section "Design") before relying on a number that matters, because OS releases change them: Widgets, Live Activities, Notifications, App Clips, Apple Pay, Sign in with Apple, Wallet, tvOS, watchOS, visionOS, Complications.

The site is rendered by JavaScript. Each page also has a JSON form under the site's data path for the guidelines, which a script can read when a fetch of the normal page returns nothing.
