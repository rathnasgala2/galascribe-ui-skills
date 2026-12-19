# System experiences: complications, watch faces, Top Shelf, Always On, status bars

Contents: 1. Complications 2. Watch faces 3. Top Shelf (tvOS) 4. Always On display 5. Status bars

## 1. Complications (watchOS)

A complication shows timely information on the watch face at every wrist raise. Most faces take at least one, some four or more. Since watchOS 9 they are organized into families (circular, corner, inline, rectangular) with recommended layouts, and a face names the family each slot accepts. Build with WidgetKit for watchOS 9 and later. Older versions use the ClockKit data source and legacy templates (nongraphic, no wearer color).

### Rules
1. Show essential, dynamic content. A static complication that shows nothing meaningful gets dropped from faces.
2. Support every family when possible. More families means more faces. If nothing useful fits a family, supply a representative image such as the app icon so it still launches the app.
3. Offer several complications per family. This enables shareable faces. Example: a triathlon app with three circular complications (swim, bike, run) each deep linking into its segment.
4. Give each complication its own deep link. If all open the same place they seem less useful.
5. Privacy: the Always-On display can show the face to onlookers. Let people hide sensitive data.
6. Data is a timeline, each entry with a display time. A meeting app shows the meeting an hour before. A weather app shows a forecast at the time it applies. Updates and stored entries per day are limited, so plan.

### Visual design
- Ring or gauge style: closed for a percentage of a whole (battery). Open when min and max are arbitrary (speed). Segmented for app-defined ranges and fast changes (Noise).
- Tinted mode: the system gives text, gauges and images one color from the wearer's choice, and desaturates full-color images unless you supply tinted versions. Do not rely on color alone. Provide an alternate tinted image when the desaturated one looks bad. With legacy templates, tinted mode applies only to graphic complications.
- Line width: two points or more. Thinner is hard to see in motion.
- Provide static placeholder images for each complication (used before content exists, while the system looks for a localized placeholder, and in the picker carousel). Placeholder size varies by layout.
- Rectangular: room for charts. Heart Rate shows a 24-hour graph, white and red for primary content and low-contrast gray for lines and labels. From watchOS 10 a rectangular layout may appear in the Smart Stack: supply a meaningful background color or content, relevancy information, or a custom Smart Stack layout.

### Families and default text (SwiftUI)
| Family | Style and weight | Text size by case (40mm, 41mm, 44mm, 45mm and 49mm) |
|---|---|---|
| Circular | Rounded, Medium | 12, 12.5, 13, 14.5 pt |
| Extra large circular | Rounded, Medium | 34.5, 36.5, 36.5, 41 pt |
| Corner | Rounded, Semibold | 10, 10.5, 11, 12 pt |
| Rectangular | Rounded, Medium | 16.5, 17.5, 18, 19.5 pt |
Circular text can curve along the bezel on some faces (Infograph), filling nearly 180 degrees before truncating. Circular, corner and gauge images get a circular mask. Large rectangular images get a 4 pt corner radius.

Sampled image sizes (pt, `@2x` doubles the pixels)
| Layout | 40mm | 45mm and 49mm |
|---|---|---|
| Circular image | 42x42 | 50x50 |
| Circular closed gauge | 27x27 | 32x32 |
| Circular open gauge | 11x11 | 13x13 |
| Extra large circular image | 120x120 | 143x143 |
| Corner circular image | 32x32 | 38x38 |
| Corner gauge or text image | 20x20 | 24x24 |
| Rectangular large image with title | 150x47 | 178.5x56 |
| Rectangular large image no title | 162x69 | 193x82 |
| Rectangular standard body or text gauge | 12x12 | 14.5x14.5 |
Utilitarian small flat images run 9 to 21 pt wide by 9 pt high at 38mm up to 12 to 26 by 12 at 45mm and 49mm. Placeholders for circular and bezel match the circular image size. For the 41mm, 44mm and legacy templates (circular small, modular small and large, extra large, utilitarian large): see the live page.

## 2. Watch faces

The face is the heart of watchOS. People pick faces per context and fill them with complications, and can share configured faces (watchOS 7 and later) through apps, websites, Messages, Mail and social media. watchOS only.
1. Share faces that feature your complications. This introduces the app. If the app is missing, the system prompts to add it. Several complications make a curated face. Some faces take an accent color, images, styles.
2. Show a preview of each face. Email the face to yourself from the iOS Watch app to get one with an illustrated bezel, or composite a hardware bezel.
3. Aim for all models. Many faces need Series 4 or later (California, Chronograph Pro, Gradient, Infograph, Infograph Modular, Meridian, Modular Compact, Solar Dial). Explorer needs Series 3 with cellular or later. Offer a similar configuration on a face that older watches have, and label the supported devices.
4. If an incompatible face is chosen, the system returns an error. Respond by offering an alternative configuration right away, not an error screen, and say beforehand that people may get an alternative.

## 3. Top Shelf (tvOS)

The area above the Dock on the Apple TV Home Screen, when the app is focused in the Dock. Full-screen Top Shelf lets people swipe through full-screen previews and trailers. tvOS only.

### Rules
1. Help people jump into content. Carousel layouts include a primary (play) button and a More Info button.
2. Feature new content: new releases and episodes, upcoming titles. Not things already bought, rented or watched.
3. Personalize: resume playback or gameplay, targeted recommendations.
4. No ads. Prices only where interest is shown. Purchasable content is fine, new and exciting content is the focus.
5. Prefer dynamic content. Always supply at least one static fallback image for when full-screen content is unavailable. The system flips and blurs it to fit 1920 px width at 16:9. Size 2320x720 pt (2320x720 px at 1x, 4640x1440 px at 2x). It is not focusable, so never imply interactivity.

### Layouts
- Carousel actions: full-screen video and images, two unobtrusive buttons. Good for content people know or user photos. Provide a short title, optional subtitle (date range, show name).
- Carousel details: carousel actions plus metadata (plot, cast). Title identifies what is playing, near the top. A phrase above it can say "Featured on My App".
- Sectioned content row: one labeled, focusable row (recent, new, favorites). Label shows on focus, touch surface gives subtle motion. Fill at least the full screen width with images, and include at least one label.
- Scrolling inset banner: large images almost the full width, auto-scrolling on a timer until focus, looping. Three to eight images (fewer feels thin, more is hard to navigate). No labels under banners, so text must be in the image. Put text on a top layer in layered images and add it to the accessibility label for VoiceOver.

### Image sizes (pt, pixels equal pt at 1x, double at 2x)
| Layout image | Actual | Focused (safe zone) | Unfocused |
|---|---|---|---|
| Poster 2:3 | 404x608 | 380x570 | 333x570 |
| Square 1:1 | 608x608 | 570x570 | 500x500 |
| 16:9 | 908x512 | 852x479 | 782x440 |
| Inset banner | 1940x692 | 1740x620 | 1740x560 |
Mixed sizes in one row scale up to the tallest height (a 16:9 image becomes 500 high beside a poster or square).

## 4. Always On display

iPhone 14 Pro and later and Apple Watch dim the display and minimize motion while still showing glanceable content. iPhone shows Lock Screen items (widgets, Live Activities) when set face up. Watch dims the face and keeps the frontmost or background-session app. Notifications still show. A tap exits. iOS and watchOS only. People can turn it off.
1. Redact personal data (balances, health), including notification content.
2. Keep useful personal data glanceable when it fits (pace and heart rate in a workout, flight arrival, ride arrived).
3. Keep key content legible and dim the rest. Dim secondary text, images and fills. Drop row backgrounds, replace rich images and large color areas with dimmed color.
4. Keep the layout stable at start and end. Turn an interactive component into an unavailable look, never remove it. Make rare, subtle updates (a sports app pauses play-by-play and updates the score). Extra change is distracting, more so on iPhone.
5. Wind motion down to a resting state, do not stop it instantly.
6. Live Activities do not animate in this state. Check contrast of custom colors at reduced luminance.

## 5. Status bars (iOS, iPadOS)

Shows time, carrier, battery along the top. Transparent by default, so content shows through.
1. Keep it readable. Do not let controls behind it look tappable. Prefer a scroll edge effect with a blurred view behind it.
2. Hide it temporarily for full-screen media (Photos hides it with other chrome).
3. Never hide it permanently. People should not have to leave to check time or Wi-Fi. Give a simple, discoverable gesture to bring it back (a tap).
Web: a mobile page can set theme-color and keep content out of the safe area. See the mobile layout rules in principles-platforms-layout.md (in the apple-platform-ui skill).
