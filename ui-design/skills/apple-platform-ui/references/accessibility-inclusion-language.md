# Accessibility, VoiceOver, right-to-left, inclusion, privacy, writing, branding

Contents
1. Accessibility by ability area (vision, hearing, mobility, speech, cognitive)
2. Contrast and size numbers
3. VoiceOver: labels, order, announcements, rotor
4. Reduce Motion, Reduce Transparency, Increase Contrast, Bold Text
5. Right-to-left layout
6. Inclusion
7. Privacy and permissions
8. Writing and tone
9. Branding
10. Web translation (ARIA, media queries)
11. Audit checklist

Read from Apple's Human Interface Guidelines in December 2026. WCAG and APCA are the contrast measures Apple names. Re-check https://developer.apple.com/design/human-interface-guidelines/accessibility for new system features.

An accessible interface is intuitive (familiar interactions), perceivable (no single channel carries information), and adaptable (follows system accessibility settings and lets people personalise). Audit with Accessibility Inspector, and describe support honestly in App Store accessibility labels.

## 1. Accessibility by ability area

### Vision
- Support text enlargement of at least 200 percent (140 percent on watchOS). Dynamic Type or your own scaling.
- Use recommended default and minimum type sizes (see typography file).
- Meet contrast minimums (section 2). If the default misses them, a higher-contrast scheme must switch on with Increase Contrast. Check light and dark.
- Prefer system colours: they have accessible variants.
- Convey information with more than colour. Use shapes, icons, labels. Let people customise chart or game colours where it helps.
- Describe interface and content for VoiceOver.

### Hearing
- Never carry dialogue or crucial information by audio alone. Offer captions (live text sync), subtitles (dialogue in a language), audio descriptions (narration of visual-only content), transcripts (full text of audio and visual information, good for podcasts).
- Pair audio cues with haptics, and add visual cues for off-screen events. Let people customise the look of captions.
- On iOS and iPadOS, vibration and texture can also present music and infographics for people who cannot hear or see them (see the system APIs for this).
- Visual cues must point to where the action is when audio guides people, which matters most in games and spatial apps.

### Mobility
- Controls at least the default sizes (iOS 44 x 44 pt; minimum 28 x 28 pt). Add about 12 pt around bezeled elements and about 24 pt around elements without a bezel.
- Prefer simple gestures for common actions. No custom multi-finger or two-hand gestures for frequent tasks.
- Always offer an alternative to a gesture: a swipe to dismiss also needs a button.
- Label everything for Voice Control. Support Siri and Shortcuts for repetitive tasks.
- Support VoiceOver, AssistiveTouch, Full Keyboard Access, Pointer Control and Switch Control.

### Speech
- Everything reachable with the keyboard alone (Full Keyboard Access). Do not override system and accessibility keyboard shortcuts.
- Support Switch Control.

### Cognitive
- Keep actions simple. Use system gestures instead of inventing custom ones.
- Avoid auto-dismissing views on a timer. Dismiss on explicit action.
- No autoplaying audio or video without visible controls to start and stop. Offer a global opt-out where sensible.
- Respect Dim Flashing Lights for video. Avoid fast, blinking animation.
- Games: allow difficulty accommodations.
- Assistive Access (iOS, iPadOS): remove non-critical workflows, one interaction per screen, ask for confirmation twice before hard-to-recover actions such as deleting a file.
- visionOS comfort: keep UI inside the field of view and prefer horizontal layouts, slow peripheral motion, no head-anchored content, little repetitive large gesturing.

## 2. Contrast and size numbers

| Text size | Weight | Minimum contrast (WCAG AA as used by Accessibility Inspector) |
|---|---|---|
| Up to 17 pt | All | 4.5 : 1 |
| 18 pt | All | 3 : 1 |
| Any | Bold | 3 : 1 |

Dark mode page: no lower than 4.5 : 1, aim for 7 : 1 for small text and custom colours.

| Platform | Default control | Minimum control | Default text | Minimum text |
|---|---|---|---|---|
| iOS, iPadOS | 44 x 44 pt | 28 x 28 pt | 17 pt | 11 pt |
| macOS | 28 x 28 pt | 20 x 20 pt | 13 pt | 10 pt |
| tvOS | 66 x 66 pt | 56 x 56 pt | 29 pt | 23 pt |
| visionOS | 60 x 60 pt | 28 x 28 pt | 17 pt | 12 pt |
| watchOS | 44 x 44 pt | 28 x 28 pt | 16 pt | 12 pt |

## 3. VoiceOver

1. Label every key element with an alternative label that says what it does, not what it looks like. Keep labels current. System controls get generic labels: replace them with descriptive ones where meaning needs it. Label custom elements.
2. Describe meaningful images by what the image conveys. Skip text that nearby captions already say.
3. Hide decorative images from VoiceOver.
4. Charts and infographics: a concise description of what they convey, and make any interaction available through accessibility APIs.
5. Give each screen a unique, short title and use real headings. The title is the first thing announced.
6. Describe relationships that are only visual: grouping (one image plus its caption read together), order, linking.
7. VoiceOver reads in the language's reading order (top to bottom, left to right in US English).
8. Announce visible changes (new content, layout change) so the person's mental map stays right.
9. Support the rotor (navigate by headings, links, custom entries).
10. visionOS: with VoiceOver on, custom gestures do not receive hand input unless the person turns on Direct Gesture mode.
11. Custom symbols and icons need alternative text.

SwiftUI:
```swift
Button { toggleFavourite() } label: { Image(systemName: isFav ? "heart.fill" : "heart") }
    .accessibilityLabel(isFav ? "Remove from favorites" : "Add to favorites")
HStack { Image(photo); Text(caption) }
    .accessibilityElement(children: .combine)           // read image and caption together
Image("divider-flourish").accessibilityHidden(true)       // decorative
Text("Orders").font(.title2).accessibilityAddTraits(.isHeader)
// announce a change
AccessibilityNotification.Announcement("3 items added").post()
```

## 4. System settings your UI must respond to

| Setting | What to do |
|---|---|
| Larger Text and Dynamic Type | Re-flow, stack, grow rows |
| Bold Text | Custom fonts use a bolder face |
| Increase Contrast | Switch to the higher-contrast colour variants |
| Reduce Transparency | Replace glass and blur with solid fills |
| Reduce Motion | Fades instead of movement, tight springs, no depth or blur transitions, no repeating animation |
| Differentiate Without Color | Extra shape or label for status |
| Dim Flashing Lights | Dim or skip flashing video |
| Dark Mode | Both appearances, tested with Increase Contrast |

SwiftUI environment values: `\.accessibilityReduceMotion`, `\.accessibilityReduceTransparency`, `\.colorSchemeContrast`, `\.accessibilityDifferentiateWithoutColor`, `\.dynamicTypeSize`, `\.legibilityWeight`.

```swift
@Environment(\EnvironmentValues.accessibilityReduceMotion) private var reduceMotion
withAnimation(reduceMotion ? .easeInOut(duration: 0.15) : .spring(duration: 0.4, bounce: 0.2)) { open.toggle() }
```

## 5. Right-to-left layout

System frameworks mirror automatically. Fine-tune only what they miss.

Text:
- Mirror alignment with the interface direction. Align a paragraph of three or more lines by the language of the text, not the interface direction. Keep all items in one list aligned the same way, even items in another script.

Numbers:
- Digits inside a specific number (541, phone, card number) never reverse. Numbers used as progress or counting direction (a slider's 0 and 100) swap positions, but the digits are not flipped. RTL languages differ: Hebrew uses Western Arabic numerals, Arabic may use Western or Eastern. Number-heavy apps must pick per locale.

Controls:
| Flip | Do not flip |
|---|---|
| Sliders and progress bars (and their end numerals) | A control that means "to the right" |
| Back and forward, next and previous | A control that points at an on-screen area |
| Navigation in fixed order | Logos and universal marks (checkmark) |

Visually balance Arabic or Hebrew with all-caps Latin in the same label: the RTL text can look small, so adjust size.

Images and icons:
- Do not flip photos, illustrations, artwork. Reverse the order of images whose order matters (chronological, favourites).
- Flip icons that show text or reading direction (left-aligned bars become right-aligned), icons showing forward or backward motion.
- Do not flip icons of real-world objects (a clock), logos, or components that must keep one design language (a magnifier badge). Flip a badge that mirrors your UI.
- SF Symbols include RTL variants and Arabic and Hebrew localisations. Custom symbols can declare direction.
- Localise or redesign any icon that contains letters.

Web:
```html
<html lang="ar" dir="rtl">
```
```css
.card { padding-inline: 16px; margin-inline-start: auto; text-align: start; }
.chevron-forward { transform: scaleX(1); }
[dir="rtl"] .chevron-forward { transform: scaleX(-1); }   /* flip directional icons only */
.num { unicode-bidi: isolate; }                              /* keep a number's digits in order */
p:lang(ar), p:lang(he) { text-align: start; }
```
Use `<bdi>` for user-generated names. Do not flip `<img>` photos.

## 6. Inclusion

- Simple, intuitive and approachable first: a clear interface and built-in ways to learn.
- Language: plain, inclusive. Define specialist terms. Replace idioms with plain words. Think twice before humour. Read the copy from different perspectives.
- Do not ask for gender unless needed. If needed offer inclusive options (nonbinary, self-identify, decline to state). Use nongendered figures for a generic person. Avoid pronoun assumptions.
- People and settings: show a range of ages, abilities, families, bodies, cultures, environments.
- Avoid stereotypes and assumed experiences in copy and security questions. A question that assumes college or a first car excludes people. Prefer open prompts ("What quality describes you best?").
- Disability: each is a spectrum, anyone can have one at some point (temporary, situational). Use people-first wording. Do not assume a disability means a person would not want your experience.
- Localisation: people pick language and region for dates, times, money. Plan for text length growth and different scripts. Check colour meaning per culture.

## 7. Privacy and permissions

1. Ask only for data you need. Tell people how it is used. Process on device when possible. Use system protections.
2. Ask in context, at the moment of need. Not at launch unless the app cannot work without it.
3. The purpose string must be specific. Good: "The app records during the night to detect snoring sounds." Bad: "Microphone access is needed for a better experience." Do not write a "Turn on" call to action.
4. A pre-alert screen is allowed for explanation, but with a single button that opens the system alert. No extra actions unless legally needed. For tracking permission, never put a custom screen in front that could mislead.
5. Items that need permission: location, health, finance, contacts, messages, calendars, photos, camera, microphone, Bluetooth, local network, home, ARKit data in a Full Space, advertising identifier.
6. Location button: gives one-time permission at the moment a task needs it. You can pick system titles, glyph fill, colours and corner radius, nothing else.
7. Store secrets in the keychain. Never in plain text. Do not rely on passwords alone and do not invent authentication schemes.
8. macOS: sandbox, sign with Developer ID if distributing yourself. Do not assume who is signed in.
9. Accounts (patterns file): delay sign-in, offer passkeys, allow deletion.

## 8. Writing and tone

1. Set a voice (who you speak to, how they should feel, a list of common terms) and vary tone by context: serious for payment errors, light for goals met.
2. Be clear. Cut words that do not need to be there. Read it aloud.
3. Plain language, no jargon, no gendered terms, written with localisation in mind.
4. Each screen has a purpose: most important information first. Several ideas, several screens.
5. Be action oriented. Button labels start with a verb. "Send" beats "Let's do it!". Links name the destination ("Learn more about X"), not "Click here".
6. Describe gestures correctly per device: tap on touch, click with a pointer.
7. Capitalisation: choose title case or sentence case per element type and stay consistent. Title case reads more formal.
8. Multi-step flows: start with "Get Started", move with the same word every time (Continue or Next), end with "Done".
9. Possessives: "Favorites" not "Your Favorites". Never "we" in errors.
10. Empty states: say what to do next and give the button or link. Keep the voice, keep it useful.
11. Errors: put near the problem, do not blame, say how to fix. "Choose a password with at least 8 characters." beats "That password is too short." Skip "Oops!".
12. Settings labels: practical names. Explain what the setting does when on, and let people infer the opposite. If you must point to a setting, give a direct link or button, not a path.
13. Text field hints show format ("`name@example.com`") or description. Errors next to the field.
14. Choose the delivery by urgency: inline text, banner, alert, notification.
15. Size of writing follows the device: tiny watch screens need brevity, TV text must be large and short, and a TV is seen by a room.

Before and after:
| Before | After |
|---|---|
| Oops! We couldn't save your changes. | Changes weren't saved. Check your connection, then try again. |
| Click here to manage your account | Manage Account |
| Your Notifications | Notifications |
| Are you sure? OK / Cancel | Delete 3 photos? Delete / Cancel |
| Enable microphone | Record voice notes while you cook. |

## 9. Branding

- Brand shows through voice and tone, a judicious accent colour, an optional custom font, and familiar components styled lightly. Not through custom controls.
- Branding defers to content. Do not repeat the logo on every screen unless it gives context.
- Never use the launch screen for branding. A launch screen is a near copy of the first screen.
- Use standard patterns consistently. Follow Apple's trademark guidelines for names and badges.
- Accent colour: on colourful content prefer monochrome bars; on monochrome content a brand accent works well.
- Use accent colour for primary actions and status (unread badge, selected tab icon), not on every control. Move brand colour into the content layer, where it scrolls under glass controls and is picked up.
- A brand voice can be plain words, occasional exclamation marks and emoji and short sentences, when that matches the brand.
- A custom headline font with system fonts for body and captions works well, if the custom font is legible at every size and supports Bold Text and Dynamic Type.
- Customised components keep familiar size, placement and behaviour. Put UI in expected places and use standard symbols.
- Apple trademarks must not appear in your app name or images. Use a welcome or onboarding screen, not the launch screen, for branded content.

## 10. Web translation

```html
<button aria-label="Add to favorites" aria-pressed="false"><svg aria-hidden="true">...</svg></button>
<img src="chart.png" alt="Line chart: sign-ups rose from 120 in May to 480 in October">
<div role="status" aria-live="polite" id="live"></div>   <!-- announce changes -->
<main id="main"><h1>Orders</h1> ...</main>
```
```css
@media (prefers-reduced-motion: reduce)   { /* fades only, no transforms */ }
@media (prefers-contrast: more)           { :root { --label-2: CanvasText; } }
@media (prefers-reduced-transparency: reduce) { .glass { backdrop-filter: none; background: Canvas; } }
@media (forced-colors: active)            { .badge { border: 1px solid CanvasText; } }
:focus-visible { outline: 3px solid Highlight; outline-offset: 2px; }  /* never remove focus rings */
```
Use real elements (button, a, input, dialog, nav, main) before ARIA. Sizes in `rem`. Every gesture has a button. Do not auto-dismiss toasts that carry essential information.

## 11. Audit checklist

- Largest text size and 200 percent zoom: no clipping, no overlap, no lost actions.
- Contrast at 4.5 : 1 and 3 : 1 as per table, in both appearances and with Increase Contrast.
- Status is never colour only.
- Every control hits the default target size. Every gesture has a visible alternative.
- VoiceOver pass: titles, headings, labels, order, announcements.
- Keyboard-only pass.
- Reduce Motion and Reduce Transparency on.
- RTL pass in pseudo-language or Arabic.
- Copy: verbs on buttons, no blame, no jargon, no stereotypes.
