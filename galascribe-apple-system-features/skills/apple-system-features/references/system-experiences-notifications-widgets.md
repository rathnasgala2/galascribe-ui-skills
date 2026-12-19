# System experiences: notifications and widgets

Contents: 1. Notifications (anatomy, content, actions, badges, watchOS looks, double tap) 2. Managing notifications (Focus, interruption levels, marketing) 3. Widgets (families, contexts, rendering modes, best practices, updates, interactivity, margins, text, color, previews, per-platform notes) 4. Widget size tables (sampled by device class) 5. Web equivalents

The interruption-level table also lives in patterns.md (in the apple-platform-ui skill) section 10. This file adds everything around it.

## 1. Notifications

A notification gives timely, high-value information that reads at a glance. Consent comes first: no notification before the person agrees. They can change that in Settings at any time.

Styles, depending on platform: a banner or view (Lock Screen, Home Screen, HomeView, desktop), a badge on the app icon, an item in Notification Center. A direct-communication notification (call, message) looks different: a contact image or avatar with the app icon as a small badge, and the sender or group name as the title.

### Best practices
1. Be concise and informative. People turn notifications on for quick updates.
2. One notification per event. Repeats fill Notification Center and push people to turn all your notifications off, even if they have not responded.
3. Do not tell people to do a task inside the app. The instruction is forgotten once the notification is dismissed. If a simple task can be done without opening the app, offer it as an action button.
4. Errors use an alert, not a notification. Both are familiar, so mixing them confuses.
5. Foreground app: the system does not show the notification, but your app still gets the data. Show it quietly: bump a badge, insert the new item into the current list (Mail adds the message to the unread list instead of alerting).
6. No sensitive, personal or confidential content. You cannot know who can see the screen.

### Content
- Title: shown at the top, most visible. In communication notifications the system puts the sender there. In others it shows the app name if you give no title.
- Make a title short, and useful when it can be (headline, event name, email subject). A generic title such as "New Document" is worse than letting the system show the app name. Title-style capitalization, no ending punctuation.
- Body: complete sentences, sentence case, proper punctuation. Do not truncate yourself, the system does it.
- Hidden previews: when people hide previews in Settings, the system shows the app icon and the title "Notification". Write a generic body that still gives context without details ("Friend request", "New comment", "Reminder", "Shipment"). Sentence-style capitalization.
- Do not include the app name or icon. The system shows a large app icon at the leading edge.
- Sound: optional and supplementary. Custom sounds must be short, distinctive and professionally produced. Never rely on sound alone for important information. You cannot program a vibration.

### Actions
- A notification detail view holds up to four buttons that act without opening the app (Calendar's Snooze).
- Pick actions that save time in the context of this notification. Labels: short, title case, say the result, no app name, no extras, plan for localization.
- Never add an action that only opens the app. Tapping the notification already does that.
- Prefer nondestructive actions. If one is destructive, mark it so the system styles it, and give enough context.
- Give each action a simple, recognizable interface icon (SF Symbol). It shows on the trailing side of the title.

### Badges
A badge is a small filled oval with a number on the app icon.
1. Count unread notifications only. Never weather data, dates, stock prices or game scores.
2. Never make the badge the only carrier of essential information. People can turn badges off. Important items must be easy to find when the app opens.
3. Keep it current: update as soon as the related notifications are opened. Setting the count to zero removes the related notifications from Notification Center.
4. Never draw a fake badge in your own UI. People who turned badges off get frustrated.

### watchOS notifications
Two stages plus Notification Center. A companion phone app with notification support gives default short and long looks automatically.
- Short look: appears on wrist raise, disappears on lower. Brief and discreet. Never the only channel for critical information. Keep the title free of sensitive data.
- Long look: more detail, scrolls by swipe or Digital Crown, dismissed by tap or wrist lower. Fixed structure: a sash at the top (app icon and name, color or blurred style) and a Dismiss button below all custom buttons. You can customize only the content area.
- Static interface is the minimum (message plus static text and images, resources packaged in the app). Add a dynamic one too (full content, SwiftUI animation). The system falls back to static when there is no network or the phone app is unreachable.
- Sash: use the blurred sash when a photo sits at the top of the content area.
- Content background: transparent by default. To match other system notifications use white at 18% opacity, or a brand color.
- Up to four custom actions. Which show depends on the notification type. Actionable types registered by the iPhone app are reused.
- Double tap (supported watches): runs the first nondestructive action. Put the most-used action first (a parking app lists "extend 5 minutes" before 15 minutes and an hour).

## 2. Managing notifications

Permission first, changeable in Settings, where people can silence everything (except government alerts in some locales).

Focus: a mode people set for sleeping, working, reading, driving. Delivery scheduling lets people choose immediate alerts or a summary at times they pick. They allow specific contacts and apps to break through. A delayed alert is still available in Notification Center the moment it arrives.

Two kinds: communication notifications (calls, messages, adopt SiriKit intents, delivery decided by the sender) and noncommunication notifications (you set an interruption level; the table is in patterns.md (in the apple-platform-ui skill) section 10).

Rules
1. Match the level to the real urgency. Overstating it trains people to switch you off.
2. Time Sensitive only for events happening now or within an hour. The system explains Time Sensitive on first use, offers an off switch, and later asks people to re-evaluate it.
3. Critical needs an entitlement because it overrides ring/silent, schedule and Focus. Used by governments, health and home safety apps.
4. Marketing: only with explicit permission. Ask with an alert, modal or other interface that says what you will send, with clear opt in and opt out. Never Time Sensitive for marketing, even when they opted in.
5. Provide in-app notification settings so the choice can change later.
6. watchOS: phone settings carry over. Per-notification options such as Mute 1 Hour or Turn off Time Sensitive appear on a left swipe.

## 3. Widgets

A widget shows glanceable content and focused actions from the app in more places: Home Screen and Lock Screen (iPhone, iPad), desktop and Notification Center (Mac), horizontal and vertical surfaces (Apple Vision Pro), Smart Stack (Apple Watch), Home Screen and Modular face (Apple HomeView). Not on tvOS. Framework: WidgetKit.

Decide three things per widget: which size, which contexts, which rendering mode it receives. The framework supplies defaults. A custom design per context is better.

### Families and where they appear
| Family | iPhone | iPad | Mac | Vision Pro |
|---|---|---|---|---|
| System small | Home Screen, Today View, StandBy, CarPlay, HomeView | Home Screen, Today View, Lock Screen | Desktop, Notification Center | Surfaces |
| System medium, large | Home Screen, Today View | Home Screen, Today View | Desktop, Notification Center | Surfaces |
| System extra large | no | Home Screen, Today View | Desktop, Notification Center | Surfaces |
| Extra large portrait | no | no | no | Surfaces |

Accessory families (very little information): circular and rectangular (Lock Screen on iPhone and iPad, watch complications, rectangular and circular also in the Smart Stack), inline (Lock Screen, watch complications), corner (watch complications only).

### Appearances and rendering modes
Full color, tinted monochrome, or clear and translucent. Home Screen choices on iPhone, iPad and HomeView: light, dark, clear, tinted.
- Full-color mode: all system families on all platforms. The system does not recolor your views. Support light and dark: light backgrounds in light, dark in dark, semantic system colors or asset-catalog variants.
- Accented mode: system families everywhere plus Apple Watch accessory widgets. The system removes the background and replaces it with a tint effect (tinted) or Liquid Glass (clear), splits views into an accent group and a primary group, and gives each a solid color. iPhone, iPad, Mac: primary and accent both white. Apple Watch: primary white, accent in the watch face color. Mark which views are accent and which are primary.
- Vibrant mode: Lock Screen on iPhone and iPad, StandBy in low light, Mac desktop. The system desaturates text, images and gauges and colors them to suit the background. Pixel opacity sets how much blurred material shows through. Pixel brightness sets contrast: brighter gray is stronger. Use opaque grayscale values, not white at partial opacity. White or light gray for the main content, darker grays for secondary. Verify contrast in grayscale.
- Other cases: iPad Lock Screen is monochrome with no tint. StandBy and the HomeView Modular face scale the widget up with the background removed, and render monochrome red at low ambient light. Vision Pro: 3D object with a frame, full color with a glass or paper coating, or tinted from system palettes.

Where each mode occurs
| Platform | Full color | Accented | Vibrant |
|---|---|---|---|
| iPhone | Home Screen, Today, StandBy, CarPlay (background removed) | Home Screen, Today | Lock Screen, StandBy Night Mode |
| iPad | Home Screen, Today | Home Screen, Today | Lock Screen |
| Apple Watch | Smart Stack, complications | Smart Stack, complications | not supported |
| Mac | Desktop, Notification Center | not supported | Desktop |
| Vision Pro | Surfaces | Surfaces | not supported |
| HomeView | Home Screen, Modular face (no background) | same | Modular face in Night Mode |

### Best practices
1. Choose simple ideas tied to the app's main purpose, with timely content and relevant actions.
2. Show real value. Copying the app icon adds nothing and invites removal.
3. Prefer content that changes through the day. A widget that never seems to change loses its prominent place.
4. Add a delightful touch where it fits (birthdays, holidays).
5. Offer sizes only where each adds value. Do not stretch a small layout to fill a big one. Small is typically one piece of information. Larger sizes add layers of information and actions.
6. Balance density: too sparse seems pointless, too dense loses glanceability. If crowded, use a larger size or swap text for graphics.
7. Stay on the widget's purpose in every size (Calendar widgets always center on upcoming events, bigger ones show more of them).
8. Brand with color, typeface and glyphs, not a big logo. If a logo is needed (several content sources), small and in the top-right corner.
9. Decide between automatic content (Podcasts) and configured content (Stocks, the person picks symbols).
10. Do not mirror the widget's look inside the app with something that does not behave like a widget.
11. Say when signing in adds value ("Sign in to view reservations").

### Updating content
Widgets refresh periodically. They are not real time, and the system may change the limits.
1. Match refresh to how often data changes and when people look. Hourly tide data is useful. If people may look more often than you refresh, show when it was last updated.
2. Let the system refresh dates and times (relative date text, timers) to save update budget.
3. Show content quickly. Do not hide stale data behind placeholders.
4. Animate data changes, up to two seconds. SwiftUI views animate content updates by default.
5. Need real-time progress for a limited time with frequent updates: use a Live Activity (same frameworks, build them together).

### Interactivity
Tapping anywhere that is not a button or toggle opens the app. Buttons and toggles act without launching (Reminders check-offs).
1. Simple, relevant actions only. Complexity stays in the app.
2. Deep link to the exact detail, not the app home (medium Stocks widget opens that symbol).
3. Do not build an app-like layout. Targets must be large enough to hit with confidence. Inline accessory widgets have exactly one tap target.

### Margins, padding, corners
- Standard margin 16 pt for most widgets. Tighter 11 pt works for groupings of graphics, buttons or background shapes. Mac desktop and Lock Screen (including StandBy) use smaller margins.
- Supply content at appropriate sizes and let the system scale. iOS resizes large-device designs down for small devices. iPadOS renders large then scales down.
- Match your content's corner radius to the widget's using a SwiftUI container shape, not a hard-coded value.
- Production widgets use flexible layout, not fixed numbers from the size tables.

### Text
1. System font, text styles and SF Symbols by default. A custom font only sparingly and readable at a glance. A common pairing: custom for the large text, SF Pro for small.
2. Minimum 11 pt. Smaller is too hard to read for many people.
3. Never rasterize text. Real text scales and VoiceOver reads it.
4. iOS, iPadOS, visionOS: Dynamic Type from Large to AX5 when you use system fonts or a scaled custom font.

### Color
1. Color enhances, never competes. In the asset catalog you can set the colors the editing-mode UI uses.
2. Never use color alone for meaning. Widgets can be monochrome, and on watchOS the system may invert colors per face. Add text and icons.
3. In tinted and clear looks the system desaturates full-color images by default. You may force full color, but it makes the widget look out of place. Reserve it for media such as album art, and keep such images smaller than the widget.

### Previews, placeholders, gallery
1. Gallery preview: realistic, shows what each size offers. Real data is fine, simulated if loading is slow.
2. Placeholder (shown while data loads): static components plus semi-opaque shapes (bars for text lines, circles or squares for glyphs and images).
3. Description: starts with an action verb ("See the current weather conditions and forecast for a location"). Skip "This widget shows", "Use this widget to", "Add this widget". One description for the group of sizes, and group the sizes so they read as one widget.
4. The Add button color can match the brand.

### Platform notes
- Lock Screen (iPhone, iPad): works like a complication. Three styles: inline text above the clock, circular and rectangular below it. Give useful information, not a launcher. Design Lock Screen widgets and watch complications together. Always-On iPhone renders at reduced luminance: use gray levels with enough contrast.
- StandBy and CarPlay: two small widgets side by side, scaled up. Mark the background as removable. Big text, little rich imagery or color for meaning. Low light gives monochrome red. CarPlay uses the same small widget with the background removed.
- Apple HomeView: small family only, same look as iPhone. The Modular face holds up to four widgets (can come from different household members' phones, one face per household). Each enrolled person has their own Home Screen.
- visionOS: widgets are persistent 3D objects with real-world scale. People can scale 75 to 125 percent. No system light or dark, tinted by palette. Two distance thresholds: far (simplified, larger type, no buttons or toggles) and near (more detail, smaller type). Keep shared elements across both. Mounting: elevated (default, desk or wall, tilts back on a desk, flush like a frame on a wall) or recessed (walls only, a cutout look, good for weather or editorial). Declare supported styles per configuration. Recessed-only widgets cannot go on a horizontal surface. Treatment: paper (print-like, responds to ambient light, for poster or art) or glass (foreground stays bright, for information-rich). Test every system frame width, every tint palette and varied lighting.
- watchOS: Smart Stack background is black by default. A meaningful color helps (Stocks red or green). Supply relevance information (location, workout) to raise the widget's position.
- macOS: nothing extra.

## 4. Widget size tables

Values are points, from the page. Other devices: see the live widgets page (specifications section).

iPhone (portrait screen: small, medium, large, circular, rectangular, inline)
| Screen | Small | Medium | Large | Circular | Rectangular | Inline |
|---|---|---|---|---|---|---|
| 430x932 | 170x170 | 364x170 | 364x382 | 76x76 | 172x76 | 257x26 |
| 393x852 | 158x158 | 338x158 | 338x354 | 72x72 | 160x72 | 234x26 |
| 375x812 | 155x155 | 329x155 | 329x345 | 72x72 | 157x72 | 225x26 |
| 375x667 | 148x148 | 321x148 | 321x324 | 68x68 | 153x68 | 225x26 |
| 320x568 | 141x141 | 292x141 | 292x311 | none | none | none |

Other rows (428x926, 414x896, 414x736, 390x844, 360x780) fall between these.

iPad (device size, not canvas)
| Screen | Small | Medium | Large | Extra large |
|---|---|---|---|---|
| 744x1133 | 120x120 | 260x120 | 260x260 | 540x260 |
| 820x1180 | 136x136 | 300x136 | 300x300 | 628x300 |
| 1024x1366 | 160x160 | 356x160 | 356x356 | 748x356 |

Canvas sizes (what you design) are a little larger: for 1024x1366 the canvas is 170x170, 378.5x170, 378.5x378.5, 795x378.5. Display Zoom "More Space" models and the rest: live page.

visionOS (pt, and mm at 100 percent)
| Widget | pt | mm |
|---|---|---|
| Small | 158x158 | 268x268 |
| Medium | 338x158 | 574x268 |
| Large | 338x354 | 574x600 |
| Extra large | 450x338 | 763x574 |
| Extra large portrait | 338x450 | 574x763 |

watchOS Smart Stack widget (also Live Activity size): 40mm 152x69.5, 41mm 165x72.5, 42mm 176x72.5, 44mm 173x76.5, 45mm 184x80.5, 46mm 194x80.5, 49mm Ultra 3 and 4 198x81.5, 49mm Ultra 1 and 2 191x81.5.

## 5. Web equivalents

1. A web dashboard card or embeddable badge follows the same rules: one purpose, glanceable, deep link to the exact detail. Use the web text minimums from the typography reference, not the 11 pt widget floor.
2. A widget's stale-data rule maps to showing a "last updated" time on cached cards.
3. Rendering modes map to forced-colors and prefers-color-scheme handling: never rely on color alone, keep contrast in a monochrome rendering.
4. Push or email digests follow section 1 and 2: one message per event, honest urgency, marketing only with opt in.
