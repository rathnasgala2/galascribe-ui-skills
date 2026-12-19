# Maps and VoiceOver

Contents:
1. Maps: best practices, annotations and overlays, logo and legal link, place cards, indoor maps, watchOS
2. VoiceOver: descriptions, navigation, rotor, visionOS, apply on the web and in SwiftUI
(The short VoiceOver rule list in accessibility-inclusion-language.md (in the apple-platform-ui skill) stays valid. This file adds detail and the code-level mapping.)

## 1. Maps

A map shows outdoor or indoor geography in an app or on a site. It supports zoom, pan and rotate, annotations, overlays, routing, and three looks: standard, satellite imagery, hybrid.

### Best practices
1. Keep the map interactive. People expect zoom, pan and rotate. Fixed elements that cover the map break that expectation.
2. Pick an emphasis style:
   - Default: fully saturated colors. Best for ordinary maps with few custom elements, and for visual match with the Maps app when people switch between them.
   - Muted: desaturated. Best when your own content is rich and must stand out against the map.
3. Help people find places: a search field plus category filters (a mall map might filter clothing, housewares, electronics, jewelry, toys).
4. Make selection obvious with distinct styling (outline, color change).
5. Cluster overlapping points of interest into one pin that expands as people zoom in.

### Apple logo and legal link
1. They must stay visible most of the time. Brief covering by your UI is fine, constant covering is not.
2. Padding: a working example from the page is 7 pt at the sides and 10 pt above and below, between the logo and link and the map edge or your controls.
3. They should look fixed to the map, not move with your interface.
4. If your custom UI moves over the map (a pull-up card), position them 10 pt above the lowest resting position of that element.
5. They are not shown on maps smaller than 200 x 100 pixels.

### Annotations, overlays, controls
1. Annotations mark your own points. Default marker: red tint with a white pin glyph. Change the tint to your brand color. The glyph can be a string (any characters, Unicode included) or an image such as a logo. Keep a string to two or three characters.
2. Make Apple-provided features (points of interest, territories, physical features) independently selectable when you want custom info or appearance for them. The system then treats them apart from your annotations.
3. Overlay levels:
   - Above roads (default): over roads, under buildings, trees and other features. People still sense what lies below, and it reads as a defined space.
   - Above labels: over roads and labels, hiding what is beneath. Use to abstract content from the map or hide irrelevant areas.
4. Give custom controls enough contrast against the map: a thin stroke, a light shadow, or blend modes on the map area.

### Place cards
Place cards show rich place data (hours, phone, address) with up-to-date structured content.
- In a map: a card appears when someone selects a place. Works for places you specify (a book tour map) and for system places (points of interest, territories, physical features). On the web, an embedded map can show a card by default for one place.
- Styles:
  - Automatic: system picks from the map size.
  - Callout: a popover next to the place. Full callout (large, detailed) or compact callout (space saving). Unspecified callout style defaults to automatic callout. Full callout is a popover on iPadOS and macOS and a different presentation on iOS (see the live page).
  - Caption: just an "Open in Apple Maps" link.
  - Sheet: the card in a sheet.
- Choose by context. A small map with many annotations suits compact callout. Full callout gives the richest view. Avoid repeating data you already show: then prefer compact callout or caption.
- Check the card at all device and window sizes. Set a minimum width on full callouts to stop text overflow.
- Keep the selected location visible: set an offset and point the card at the place.
- Outside a map (search results, store locator): you must include a map in the card. Add location cues next to the entry (place name and address with a details button, or a pin icon next to the name) so people know it opens a card.

### Indoor maps (venues like malls, stadiums, airports)
1. Scale detail by zoom. Show large areas (rooms, buildings) at every zoom, add labels and features as people zoom in. An airport shows terminals and gates far out, stores and restrooms close in.
2. Use color plus icons to distinguish areas, shops and services.
3. Add a floor picker for multi-level venues. Use short numbers, not names.
4. Show surroundings for context (streets, playgrounds). If not interactive, dim them and give them a distinct color.
5. Offer routing between the venue and nearby transit, parking and stops, and a quick switch to Apple Maps.
6. Limit scrolling away from the venue so people do not get lost. Keep part of the indoor map on screen, adjust the allowance by zoom.
7. Match your app's style. Do not copy Apple Maps.

### watchOS
- Maps are static snapshots. Set the region at design time and fill it at runtime. Tapping opens Maps. Up to five annotations. The element must fit the screen without scrolling. Show the smallest region that includes the key points.

### Web notes
- Embedded Apple maps on web use the same ideas: cluster, selectable features, place card by default for a single place. Reserve the logo and legal link area when you overlay controls.

## 2. VoiceOver

VoiceOver is the screen reader for blind and low-vision people. It works in Apple platform apps and games, and in Unity apps with the accessibility plug-in. You feed it text and structure.

### Descriptions
1. Every key element needs a hidden alternative label. System controls come with generic labels. Replace them with labels that say what your app does, label custom elements, and update labels when UI or content changes.
2. Describe only what the image itself conveys. Nearby captions are read anyway.
3. Charts and infographics: one concise description of the point. If the graphic is interactive, expose that interaction through the accessibility APIs for custom elements.
4. Decorative images: exclude from VoiceOver. It saves time and reduces mental load.

### Navigation
1. The title is the first thing heard on arrival. Make titles unique and short. Use accurate headings to build the page hierarchy.
2. Make visual-only relationships explicit: grouping, order, links. Example: if an image and its caption are grouped, VoiceOver reads them together. Ungrouped, it reads all images, then all captions.
3. Reading order follows the active language and locale (US English: top to bottom, left to right).
4. Announce visible content or layout changes. Unannounced change breaks the person's mental map.
5. Identify headings, links and other content types to the rotor so people can jump by type. The rotor can also open the braille keyboard.
6. visionOS: with VoiceOver on, apps that define custom gestures get no hand input unless the person turns on Direct Gesture mode (which turns off standard VoiceOver gestures).

### How to apply
SwiftUI: `.accessibilityLabel`, `.accessibilityHint`, `.accessibilityHidden(true)` for decoration, `.accessibilityElement(children: .combine)` to group an image with its caption, `.accessibilityAddTraits(.isHeader)`, `.accessibilitySortPriority`, `.accessibilityRotor`, and posting an announcement or layout-change notification when content updates.
Web:
- Use real elements (button, a, h1 to h6, nav, main, list) first. ARIA second.
- Name unlabeled controls with `aria-label` or `aria-labelledby`. Decorative images use `alt=""` (or `aria-hidden="true"` for icons).
- One `h1` per page and a logical heading order. Page `<title>` unique per view.
- Group figure and caption with `figure` and `figcaption`.
- Announce dynamic changes with `aria-live="polite"` (status) or `role="alert"` (errors). Move focus to new views or dialogs.
- Keep DOM order equal to reading order. Do not rely on CSS order or positioning to reorder meaning.
- Charts: a text summary or data table next to the graphic.
- Test with VoiceOver on a real device (Safari on iOS and macOS), not only an audit tool.
