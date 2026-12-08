# System services: Tap to Pay, ID Verifier, NFC, Siri, iCloud, Messages, photos, SharePlay, ShazamKit, AirPlay

Contents:
1. Tap to Pay on iPhone
2. ID Verifier
3. NFC
4. Siri
5. iCloud
6. iMessage apps and stickers
7. Live Photos
8. Photo editing extensions
9. SharePlay
10. ShazamKit
11. AirPlay

## 1. Tap to Pay on iPhone

Lets merchants accept contactless payments (cards, digital wallets) on an iPhone with no extra hardware. iOS only. Needs a supported payment service provider (PSP), the Tap to Pay entitlement, and the ProximityReader framework (directly or through the PSP SDK). If the PSP SDK ships its own screens, follow the PSP's docs.

Setup
1. Merchants must accept the terms before device configuration. Offer acceptance in onboarding or settings, before any customer-facing checkout.
2. Show the terms only to an administrator. For anyone else, explain that admin access is needed. Enterprise apps may let an admin accept on the web or in another app.
3. If the PSP needs a minimum iOS, ask for the update first, then show the terms.
4. Tutorial: cover each payment type, how a customer holds a card or device, and PIN entry including accessibility mode. Offer it under Learn More, after accepting terms, to new users, and in help or settings. Use Apple's assets or the system education API (localized and current). End with a chance to accept terms.

Checkout
1. Always offer a Tap to Pay option, enabled or not. Pressing it shows the terms if needed, then opens the screen when configuration finishes.
2. Configure at app start and each return to the foreground, so waiting is short.
3. Keep the option selectable during configuration, show a progress indicator (indeterminate normally, determinate if the API reports ongoing configuration).
4. With several payment methods, make the button easy to find without scrolling. If it is the only method, open it automatically at checkout, and you may reuse Charge or Checkout buttons.
5. Let merchants switch between Tap to Pay and hardware readers inside checkout, not only in settings.
6. Button label: "Tap to Pay on iPhone", or "Tap to Pay" if space is tight. Icon, if used: the `wave.3.right.circle` or `.fill` symbol. Never the Apple logo. Use the label only for payment actions. Style it to match your other buttons.
7. Finalize the amount (tip, extras) and show pre-payment options before opening the Tap to Pay screen. Show the final amount on it.

Results
1. Start processing as soon as the tap result is available (before the checkmark animation ends). Show your authorization progress after the animation ends.
2. Clearly show approved or declined (insufficient funds, fraud suspicion, wrong PIN). Offer a digital receipt (QR code, text).
3. For failed taps (unreadable card, unsupported network, amount limit, no online PIN), let the merchant take cash, use a hardware reader or payment link, or try another card.
4. Some regions require Strong Customer Authentication (the bank may ask for a PIN after the tap) or need offline-PIN handling. Ask the PSP.
5. Errors the merchant can fix get a clear description and fix (for example, update iOS). Provide help content and a support contact.

Other reads
- No-amount reads (look up a transaction, store a card, refund, verify): use a generic label such as "Look Up", "Store Card", "Verify", "Refund". Never "Tap to Pay" there.
- Loyalty or points cards in Wallet can be read with a payment or on their own. Give a separate, clearly labeled button for loyalty. Keep payment words out of it.

## 2. ID Verifier

Lets an iPhone app (iOS 17+) read ISO 18013-5 mobile IDs in person with no extra hardware. Customers share minimum data and do not hand over a card or phone.
- Display Only request: data (name, age, portrait) shows in system UI on the reader's phone, and is not sent to your app.
- Data Transfer request: only for legal verification needs where you must store or process data (address, birth date). Needs an extra entitlement.
- Ask only for what you need: an age threshold, not a birth date.
- Register with Apple Business Register if eligible so your official organization name and logo appear on customers' devices.
- Start button: "Verify Age" for simple age checks (venue entry) or "Verify Identity" for detail checks (rental pickup). No NFC or QR symbol. Never an Apple logo.
- In Display Only, give the verifier buttons to record their visual check, such as "Matches Person" and "Doesn't Match Person".
- iOS only.

## 3. NFC

Reads tags within a few centimeters. iOS and iPadOS.
- Say "scan" and "hold near", never "tap" or "touch". Contact is not needed.
- Avoid jargon (NFC, Core NFC, tag). Write "Scan the [object name]." and "Hold your iPhone near the [object name] to learn more about it."
- Scanning sheet text: one short sentence, sentence case, ending punctuation, names the object. Change it for later scans: "Now hold your iPhone near another [object name]."
- Background tag reading: with the screen on, the system finds compatible tags and shows a notification that opens your app. It does not work while a scanning sheet is open, Wallet or Apple Pay is in use, the camera is in use, in Airplane Mode, or after restart until unlock. Supported devices only, so also provide in-app scanning.

## 4. Siri

Siri takes spoken and typed requests and runs app actions. An app is invisible to it until the app exposes actions (intents) and content (entities) through the App Intents framework. These then also reach Spotlight and Shortcuts. Associate features with system schemas (email, music, photos domains) for built-in understanding. Apps outside those domains use App Shortcuts.
Context sharing: annotate on-screen views with entities; donate entities to the Spotlight index; donate performed actions as intents so Siri can predict.

Design rules
1. Find your most popular actions and the contexts (hands-free, device type) where they matter. Prioritize those.
2. Use the words people use for your content (track, song or podcast).
3. Offer relevant content to Spotlight (recent, favorites, wishlist), not everything. Email and messaging may expose the full set.
4. No ads, marketing or purchase pitches in Siri output.
5. Build a custom response only if the built-in one does not fit.
6. Dialogue is clear and specific ("Which soup?" not "Which one?"), as short as possible, with no humor (it irritates when repeated).
7. Make responses work by voice and on screen. The spoken version must stand alone.
8. Be inclusive: avoid gendered pronouns ("Who should I send it to?").
9. If the choice list is too long to read, ask an open question ("What kind of shoes?").
10. Keep wording device-independent. Omit your app name (the system attributes it).
11. Keep language clean and respect parental controls. Others may hear the voice.
12. Errors are specific ("Sorry, we're out of chicken noodle soup"), not generic.
Editorial
- Call it "Siri". No pronouns for it. Never impersonate it or fake an Apple response. Never use reserved phrases like "Call 911" or "Hey Siri" as your own.
- When localizing "Hey Siri", translate only "Hey". Siri is never translated. Examples: en_US "Hey Siri", fr_FR "Dis Siri", es_ES "Oye Siri", it_IT "Ehi Siri", ja_JP "Hey Siri", ko_KR "Siri야", pt_BR "E aí Siri", zh_CN "嘿Siri", ru_RU "привет Siri". See the live page for the other locales.

## 5. iCloud

Content should feel the same everywhere with no manual sync.
1. Work with iCloud automatically. If you offer a choice, one first-launch option: iCloud for all data or none.
2. Do not ask which documents go to iCloud.
3. Keep content current within device storage and bandwidth limits. For very large documents let people choose when to download, show when a newer version exists, and show subtle progress if a download lasts more than a few seconds.
4. Store what people create. Not regenerable or app resources. Backups include every Documents folder, so be selective there.
5. If iCloud is off or in Airplane Mode, no alert is needed. Optionally, quietly say changes will not reach other devices until iCloud returns.
6. Store app state (last page read) and only settings people want on all devices.
7. Deleting removes the document everywhere: warn and confirm.
8. Resolve version conflicts automatically. If not, show a calm prompt that makes the versions easy to tell apart, as early as possible.
9. Include iCloud content in search.
10. Games: store progress in iCloud (GameSave framework gives sync and conflict alerts).

## 6. iMessage apps and stickers

- Lives in a Messages conversation and in Messages and FaceTime effects. Standalone or an extension of an iOS or iPadOS app. Not on macOS.
- One primary experience per iMessage app (several, then separate apps). Consider surfacing app content (shopping list, itinerary) or a small shared decision.
- Compact view (below the transcript, about keyboard height) holds the most-used items. Expanded view for the rest. Allow text editing only in expanded view.
- Stickers: expressive, inclusive, legible on any background and when rotated or scaled. Transparency helps blending. Give each a localized alternative description for VoiceOver.
- App icon sizes (square corners, system rounds them), width x height px:
  - Messages, notifications and the app drawer use several sizes (`@2x` px: 148x110, 143x100, 120x90, 64x48, 54x40; `@3x` px: 180x135, 96x72, 81x60). Which size serves which place was in an image: see the live page.
  - Settings: 58x58 (`@2x`), 87x87 (`@3x`).
  - App Store: 1024x1024.
- Sticker sizes (`@3x` px): small 300x300, regular 408x408, large 618x618. Use one size per pack. System downscales for `@2x` and `@1x`.
- Files at most 500 KB. Formats: PNG (8-bit transparency, no animation), APNG (8-bit transparency, animation), GIF (single-color transparency, animation), JPEG (neither).

## 7. Live Photos

1. Apply any edit or effect to all frames, or offer conversion to a still.
2. Keep a Live Photo whole. Do not show frames or audio separately.
3. In sharing, let people preview the full Live Photo and always offer to share as a still.
4. Show download progress and when it becomes playable.
5. Where unsupported, show a normal still. Do not imitate the effect.
6. Make Live Photos recognizable by a hint of motion (custom effect, no built-in one). If motion is impossible use the system badge, with or without text, in the same spot on every photo (a corner). Never use a play button that looks like video.
7. visionOS can view but not capture. Not on watchOS.

## 8. Photo editing extensions

- Runs inside Photos in edit mode, in a modal with a top toolbar. Edits save as new files, so originals stay safe.
- Confirm cancel only if edits exist, and say they will be lost.
- No second top toolbar. Let people preview the result. Use your app icon for the extension icon.
- iOS, iPadOS, macOS only.

## 9. SharePlay

Real-time shared activities, synced by the system, alongside FaceTime or Messages. Can start from an in-app control, a FaceTime call, a link, or the share sheet. Participants need their own access to purchased or subscribed content.
1. Use it for same-moment activity. Offer a share or save route for later asynchronous work (share a link after a live edit).
2. Choose shared view (watching) or per-role view (a game).
3. Work across Apple platforms and devices.
4. Start button includes the SharePlay symbol. visionOS: Share button beside the window bar.
5. Joining: reach the content fast, no unrelated screens. Sign-in, download and subscribe steps happen in a view that closes when done. Lower paywall friction with provisional access or Family Sharing. Defer non-essentials (profiles).
6. Short invitation descriptions (title, summary, poster).
7. Explain changes: pausing for one pauses for all (system for media). Use cues like initials beside contributions.
8. Terminology: "SharePlay" as noun or as a verb-ish label ("SharePlay Movie"). No adjectives (not "virtual SharePlay", "spatial SharePlay"), no variants (SharePlayed, SharePlays).
9. iOS, iPadOS, macOS: support Picture in Picture for shared video (Mac: a window brought forward). tvOS has no extra rules. Not on watchOS.
visionOS
- Windows share by the Share button. Volumes and immersive content need SharePlay. Everyone gets a shared context at the same relative location.
- Start from a window when you can. Immersive starts need custom UI.
- Conflicts: if one person can use an object, show no control for others to take it. Let them ask by voice or gesture. A "last change wins" rule is fine.
- Keep views and immersion in sync, with unique views for special moments. In a personal immersive view, replace that person's spatial Persona with a contact photo and keep FaceTime Audio.
- Immersion changes: if the change interrupts someone, let them opt in when ready.
- Per-person volume and subtitles. Easy leave and rejoin, windowed fallback.
- Personas: a remote Vision Pro user may be a spatial Persona, a contact photo, or (other devices) a 2D video window. Offer alternatives for activities relying on expressions or gestures.
- Templates: side-by-side (watching, curve facing content), surround (tabletop and 3D content, circle facing in), conversational (people-focused, content at the circle edge). Use a template per stage. Change on the person's own action. Keep transitions few, fade out and in, and add reorientation cues.
- Custom templates: seats apply only to spatial Personas. Co-located Vision Pro users cannot be moved, so add position markers. Seats face content center by default. Define up to 5 seats (the maximum spatial Personas), all up front, and keep seats after someone leaves. Add spectator seats when player counts are capped. Keep seats at least 1 meter apart (too close swaps a Persona for a contact photo). Order the fill sequence for balance. Do not tie roles to seats, except for needs like a host at the table head.

## 10. ShazamKit

Matches audio samples to the Shazam catalog or a custom catalog (genre-matched graphics, synced captions or sign language, in-app experiences synced to media).
- Request microphone access with a clear reason.
- Stop recording as soon as you have the sample.
- Ask before saving recognized songs to the person's iCloud library.

## 11. AirPlay

Wireless streaming from iOS, iPadOS, macOS and tvOS to Apple TV, HomePod, and AirPlay TVs and speakers. Not on watchOS.
1. Prefer the system media player (chapters, subtitles, captions, AirPlay built in).
2. HLS playlists must offer the full resolution range (720p on a phone looks soft on a 4K TV).
3. Stream only content people expect: not background loops or short in-app clips.
4. Support both streaming and mirroring, and remote control events (lock screen, Siri, HomePod).
5. Keep playing when the app goes to background or the device locks. Avoid auto mirroring then.
6. Do not interrupt another app's playback, except for immersive content. Play launch or autoplay video only on the local device.
7. Keep the app usable during AirPlay. Other in-app videos must not start and cut the stream.
8. Custom player: build buttons like the system's with distinct states (starting, playing, unavailable). Use Apple symbols only. Place the AirPlay control at the lower right (iOS and iPadOS 16+).
Icon and name
- Black icon on light backgrounds when other tech icons are black. White on dark. Custom color if the other icons share it. Place it like other technology icons (same shapes if they use shapes).
- Never use the icon or name in a custom interactive button. Noninteractive use only.
- Name below or beside the icon in your layout font, only if other technologies are labeled that way. Do not put the icon inside text. Keep AirPlay less prominent than your app.
- "AirPlay": one word, capital A and P. Always a noun. Good: "Use AirPlay to listen on your speaker", "[App] is compatible with AirPlay", "Compatible with Apple AirPlay". Avoid verbs and possessives: "AirPlay to your speaker", "[App] has AirPlay". All caps only in an all-caps layout.
