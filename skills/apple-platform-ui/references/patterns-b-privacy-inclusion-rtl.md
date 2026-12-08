# Privacy, inclusion and right-to-left in depth

Contents:
1. Privacy: principles, permission requests, purpose strings, pre-alert screens, tracking, location button, data protection, macOS and visionOS
2. Inclusion: perspectives, language, gender, people and settings, stereotypes, accessibility, localization
3. Right-to-left: alignment, numbers, controls, images, icons, web mapping
(Short versions of all three live in accessibility-inclusion-language.md sections 5 to 7. This file holds the exact rules and details. Both agree.)

## 1. Privacy

### Principles
1. Request only data a feature needs. Asking for more, or before the person shows interest in the feature, costs trust. Make each request as specific as possible so people control precisely what they share.
2. Say how data is collected and used. Respect system privacy features (Hide My Email, Mail Privacy Protection). Know your obligations around tracking.
3. Process on the device where you can (Neural Engine, on-device models). It avoids risky round trips to a server.
4. Use system protections and security practice. Example: CloudKit gives encryption and key management for more data types (strings, numbers, dates) in iOS 15 and later.
5. App Store submissions must disclose privacy practices and the privacy-relevant data you collect. The product page shows them and people decide on them. Keep that record current.

### What needs permission
- Personal data: location, health, finance, contacts, other identifying data.
- User content: email, messages, calendar, contacts, game data, Apple Music activity, HomeKit data, audio, video, photos.
- Protected resources: Bluetooth peripherals, home automation, Wi-Fi, local network.
- Device capabilities: camera, microphone.
- visionOS Full Space: ARKit data such as hand tracking, plane estimation, image anchoring, world tracking.
- The advertising identifier (tracking).
The system alert shows your copy. People can read it and change the choice later in Settings > Privacy.

### When to ask
1. Ask only when the app clearly needs the data. Best: when the person uses the feature that needs it (they tap "share my location").
2. Avoid launch-time requests unless the app cannot work without it. A navigation app needs location at once, and that is understood. A visionOS game that bounces objects off walls needs surroundings data before play.
3. Context should explain the request. If more explanation is vital, use a pre-alert screen.

### Purpose strings (usage descriptions)
- The alert prints the string after the app name and before the buttons.
- Write one brief, complete, specific sentence in sentence case, active voice, ending with a period.
- Good: "The app records during the night to detect snoring sounds." (active, how and why).
- Bad: "Microphone access is needed for a better experience." (passive, vague).
- Bad: "Turn on microphone access." (command, no reason).
- Web equivalent: your own sentence right before calling a browser permission API (camera, location, notifications), in the same style, shown only after the person starts the feature.

### Pre-alert screens (before camera, microphone, location, contacts, calendar, tracking prompts)
1. One button only, and its label says it opens the system alert: "Continue" or "Next". Never "Allow" (it looks like the alert's Allow button and people tap the wrong thing without meaning to).
2. No other actions: no Close, Cancel or Skip that lets people leave without seeing the alert. Exception: a consent action needed for legal reasons.
3. Do not add a button that does something else. It diverts people from the real choice and feels manipulative.

### Tracking requests
1. App tracking is sensitive. A custom screen about benefits may help.
2. If you track from launch, show the system alert before collecting any tracking data.
3. Never put a screen before the alert that can confuse or mislead. People tap alerts fast. Manipulating that gets App Store rejection.
4. Rejected designs include: offering incentives, a screen made to look like the request, a picture of the alert, and annotations on the screen behind the alert (arrows, highlights).
5. Allowed: a legally required consent screen shown before or after the alert.

### Location button (iOS, iPadOS, watchOS)
- A system button that gives one-time location access at the moment a task needs it.
- First tap in the app shows a standard alert explaining the limits and the location indicator. After confirming, every tap just grants one-time access. Each grant expires when the person stops using the app. No re-confirmation needed.
- With no prior authorization, a tap equals "Allow Once". If the person already chose "While Using the App", a tap changes nothing.
- Use it for lightweight sharing: attach location to a message, find a store, identify a plant or building. Also useful when people often pick Allow Once.
- You may customize: the system title ("Current Location", "Share My Current Location"), filled or outlined glyph, background color, title and glyph color, corner radius. Nothing else (this builds trust).
- The system warns about low contrast or heavy translucency. You must make the text fit without truncating at every accessibility text size and in every translation.
- If problems persist, the system withholds location when the button is tapped. The button can still run other app actions, but people lose trust if it does not behave as they expect.
- Web: the browser's own geolocation prompt on a user gesture is the equivalent. Request it from a button press, never on page load.

### Protecting data
1. Do not rely only on passwords. Prefer passkeys. If passwords stay, require two-factor authentication. Gate persistent logins with Face ID, Optic ID or Touch ID.
2. Store sensitive data in the keychain. Never plain-text files, even with file permissions set.
3. Do not invent your own authentication scheme. Use system features (passkeys, Sign in with Apple, platform authentication).
4. Web: HTTPS only, secure and HttpOnly cookies, WebAuthn for passkeys, never keep secrets in local storage.

### macOS
- Sign with a Developer ID when you distribute outside the store.
- Sandbox the app (required for the Mac App Store).
- Do not assume who is signed in: fast user switching means several people can be active.

### visionOS
- ARKit runs always in the Shared Space, but sends nothing to apps. Open a Full Space for ARKit APIs. Plane estimation, scene reconstruction, image anchoring and hand tracking need permission.
- Input is private by design: hover effects on SwiftUI and RealityKit components appear when people look at them, without exposing where they look before a tap.
- The back camera returns blank input. The front camera needs permission. Remove camera features or offer import instead.

## 2. Inclusion

Inclusive means people first: respectful words and content everyone can reach and understand. Inoffensive is not the same as inclusive. It is iterative, so examine your assumptions again and again.

### Design from many perspectives
- Study people's goals, and use empathy to see how a word or image reads from another view (it may be unclear, or mean something you did not intend).
- Human characteristics to consider: age, gender and gender identity, race and ethnicity, sexuality, physical and cognitive attributes, permanent, temporary and situational disabilities, language and culture, religion, education, political or philosophical views, social and economic context.
- Do not treat it as a hunt for offense only. Aim for a welcoming experience.

### Welcoming language
1. Check tone from several viewpoints. An academic tone can say "for the highly educated". Be clear, direct, respectful.
2. Address people as "you" and "your". "The user" or "the player" feels distant. Reserve "we" and "our" for your software or company, since they can read as a false closeness or condescension.
3. Do not use specialist terms without defining them (and make definitions easy to find). Plain words also translate better.
4. Replace colloquial phrases with plain language. They are culture specific, hard to translate, and some come from oppressive contexts (two named examples: "peanut gallery", "grandfathered in").
5. Be careful with humor. It is subjective, hard to translate, and risks confusing, irritating through repetition, or insulting.

### Approachable
1. Clear, simple interface that fits platform conventions.
2. Built-in learning: step-by-step onboarding for newcomers, with a skip for people who know it.

### Gender
1. Avoid unnecessary gender references. Example: write "Subscribers can post recipes to your shared folder" rather than "his or her recipes". This also survives localization into gendered languages.
2. Avoid a gender in avatars, emoji, glyphs and game characters. Let people customize.
3. Show a generic person with a nongendered figure (SF Symbols has figure and person glyphs).
4. Ask for gender only when truly needed (health, legal). Offer inclusive options such as nonbinary, self-identify, decline to state. Let people state pronouns if you must address them.

### People and settings
1. Show a range of people: races, body types, ages, abilities. Example: a fitness app showing moves demonstrated by varied people.
2. Avoid stereotyped roles (only male doctors, female nurses, villains and heroes coded by race or gender).
3. Mind settings and objects. Heavy affluence can feel out of touch. Prefer familiar, relatable places, homes, items.

### Stereotypes and assumptions
- Everyone has biases, often unconscious. Look for where yours shape decisions.
- A family-access app that defines family as a woman, a man and their biological children excludes everyone else.
- Context-bound questions exclude people. Security questions like "favorite subject in college", "make of your first car", "how you felt seeing a rainbow" assume experiences not everyone has. Prefer universal prompts: "What's your favorite activity?", "What was the name of your first friend?", "What quality describes you best?"

### Accessibility link
- Support VoiceOver, Display Accommodations, captions, Switch Control, Speak Screen.
- Never assume a disability means a person would not want your experience.
- Each disability is a spectrum (vision: low vision to blindness, color blindness, blur, light sensitivity, peripheral loss). Everyone has temporary or situational limits (an ear infection, a noisy train).
- Avoid images and language that exclude people with disabilities or use disability as a negative metaphor. Include people with disabilities when you depict variety.
- Write people-first. Lead with accomplishments and goals. For a specific person or community, find out how they identify.
- Prefer simple, consistent interactions and content perceivable by sight, hearing or touch.

### Languages and culture
1. People pick a language for text and a region for dates, times and money. Internationalize first (handle other languages and regions), then localize.
2. Inclusive writing helps localization: plain language, no needless gender, varied people, no stereotypes, no culture-bound content.
3. Use SF Symbols (many language-specific glyphs, and glyphs for both left-to-right and right-to-left).
4. Colors carry culture-specific meaning (white can mean death or grief in some places and purity or peace in others). If color communicates, check it in each locale.
- Web: use `Intl` for dates, numbers, currency, plural rules. Keep strings out of images. Allow text to expand about 30 percent (a workable default, not a source number).

## 3. Right-to-left (Arabic, Hebrew)

System UI frameworks flip standard components automatically. Standard elements and layouts may need no changes. Fine-tune only the rest (currencies, numerals, math symbols per locale).

### Text alignment
1. Align text with the interface direction when the system does not. Left-aligned in LTR becomes right-aligned in RTL.
2. A paragraph is three or more lines: align it by its own language, not the context. One-line and two-line blocks follow the context direction. (Right-aligning LTR paragraph text hides line starts.)
3. In one list, reverse the alignment of every item, including items in another script.

### Numbers and characters
1. Systems differ: Hebrew uses Western Arabic numerals; Arabic may use Western or Eastern Arabic numerals, varying by country, region and even area. Number-heavy apps (math, finance) choose per locale. Others use the system representation.
2. Never reverse digits inside a specific number (541, phone, card number).
3. Reverse the order of numerals that show progress or counting direction (slider, progress bar or rating labels), and reverse numeral sequences that convey order. Never flip the numeral shapes.

### Controls
1. Flip controls that show progress between values (sliders, progress indicators). Swap the glyphs or images at the start and end too.
2. Flip controls for ordered navigation. A back button points right in RTL. Next and previous swap.
3. Keep controls that mean a real direction or point to a screen area ("to the right" always points right).
4. Balance Arabic or Hebrew next to all-caps Latin: they have no capitals and look small. Increase the RTL font size by about 2 pt.

### Images
1. Do not flip photos, illustrations or art. Flipping alters meaning, and flipping copyrighted work can be a violation. If an image is tied to reading direction, make a new version.
2. Reverse the position of images when order is meaningful (chronological, alphabetical, favorites).

### Interface icons
1. SF Symbols supplies RTL variants and localized symbols (Arabic, Hebrew and others). Custom symbols can declare direction.
2. Flip icons that represent text or reading direction (left-aligned text bars become right-aligned).
3. Localize icons that show text (signature, rich text, I-beam pointer have Latin, Hebrew, Arabic versions). If letters in an icon express an idea unrelated to writing, redesign without letters.
4. Flip icons that depict forward or backward motion. A speaker icon with waves from the left flips so waves come from the right.
5. Do not flip logos or universal marks (checkmark). A flipped logo confuses and can have legal consequences. Show logos as designed, even with text.
6. Do not flip real-world objects (a clock). Handedness is not a reason: most people are right-handed, so a right-handed tool need not flip.
7. For complex custom icons, treat the parts one by one. Some parts keep one design language (prohibition slash, magnifier). A badge that depicts real UI flips when the UI flips. A badge that only modifies meaning may need a new position for visual balance (a cart's top-right badge can unbalance the flipped cart). For an icon with a tool that implies handedness, keep the tool's orientation and flip the base if needed.

### Web mapping
- `<html lang="ar" dir="rtl">`. Use logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`) instead of left and right.
- Flip only direction-bearing icons with `[dir="rtl"] .icon { transform: scaleX(-1); }`. Never flip photos or logos.
- Wrap numbers with `unicode-bidi: isolate` and user text with `<bdi>`.
- Use `dir="auto"` on user-generated paragraphs so each follows its own language.
- Reverse progress and slider direction by letting `dir` handle it (`<input type="range">` and flex rows flip automatically).
- Test with real Arabic and Hebrew strings, not mirrored English.
