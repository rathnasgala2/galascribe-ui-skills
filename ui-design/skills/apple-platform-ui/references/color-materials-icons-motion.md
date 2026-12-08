# Colour, dark mode, materials and Liquid Glass, icons, SF Symbols, images, motion

Contents
1. Colour rules
2. Semantic colour: iOS, iPadOS and macOS names
3. Dark mode
4. Liquid Glass and materials
5. Interface icons and standard action icons
6. SF Symbols: rendering modes, weights, scales, variants, animation
7. App icons
8. Images and formats
9. Motion
10. Web translation
11. Decision tables and edge cases

Read from Apple's Human Interface Guidelines in December 2026. System colour values (hex) were not readable from the pages, so none are given: the pages say they change between releases, so never hard-code them. Re-check https://developer.apple.com/design/human-interface-guidelines/color if you need current swatches.

## 1. Colour rules

1. One meaning per colour. If the brand colour marks interactive text, do not use it for non-interactive text.
2. Every colour needs light, dark and increased-contrast variants. Prefer system colours, which have them. For custom colours supply all variants. Do this even when the app ships in one appearance, because Liquid Glass adapts to the context.
3. Test in sunlight and in dim light, on True Tone, on P3 and sRGB. Bright surroundings make colours look darker and more muted; dark rooms make them look brighter and more saturated.
4. Do not rely on colour alone to show state, interactivity or essential information. Add a label, a shape or a glyph. Red-green and blue-orange pairs are the usual failures.
5. Account for culture. Red means danger in some cultures and luck in others.
6. Use the system colour picker when people choose colours. It stores their palette across apps.
7. Never hard-code system colour values. Use the API names (SwiftUI `Color.red`, UIKit `.label`).
8. Artwork and translucency shift nearby colours. A toolbar over an image changes the colour of its labels. Check the resting state at the top of a scroll view.

System colours (names only): red, orange, yellow, green, mint, teal, cyan, blue, indigo, purple, pink, brown, and on iOS and iPadOS six grays (gray through gray 6). visionOS uses the dark values.

Colour management: apply an sRGB colour profile to images. Use Display P3 (16 bit per channel, PNG) for wide-colour assets where it adds value. P3 usually looks fine on sRGB, but near-identical P3 colours can merge and P3 gradients can clip, so supply colour-space-specific variants in the asset catalog when it matters.

More colour rules (liquid glass and platforms):
- True Tone displays shift the white point to the room. Apps for reading, photos, video and games may strengthen or weaken that adaptation. Test tvOS on several brands of HD and 4K TV and several display settings. On a Mac, test with P3 and sRGB profiles.
- Small glass elements (toolbars, tab bars) flip between light and dark treatment to follow the content beneath, and their symbols and text go monochrome: darker over light content, lighter over dark. Large glass (sidebars) is more opaque.
- If the app has colourful backgrounds or rich content, keep toolbar and tab bar labels monochrome or pick an accent that differs clearly. In an app with mostly monochrome content, a brand accent colour works well.
- Avoid overlapping similar colours between content and controls. Content may scroll under controls, but its resting state (top of a scroll view) must stay legible.
- Colour only where it earns emphasis: status indicators and primary actions. Colour the glass background, not the symbol or text. Never tint the background of several controls.
- tvOS: use a limited palette that matches the logo. Never use colour alone to show focus. Focus uses scaling and responsive motion.
- visionOS: use colour sparingly, especially on glass, because the surroundings show through and hurt legibility. Prefer colour in bold text and large areas. In a fully immersive scene keep brightness balanced: do not show a bright flashing or moving object on a very dark background.
- watchOS: use background colour only when it carries meaning (Activity infographics match their ring colours). Avoid full-screen colour on views that stay up long (workout, audio). Graphic complications may be shown in tinted mode, a single colour taken from the wearer's choice.

## 2. Semantic colour

Use roles, not appearances. Do not redefine a role: no separator colour as text, no secondary label as a background.

iOS and iPadOS backgrounds come in two sets, each with primary, secondary, tertiary:
- system (`systemBackground`, `secondarySystemBackground`, `tertiarySystemBackground`) for plain views.
- grouped (`systemGroupedBackground`, `secondarySystemGroupedBackground`, `tertiarySystemGroupedBackground`) for grouped lists.
- Primary for the whole view. Secondary for groups in the view. Tertiary for groups inside secondary elements.

iOS foreground roles:
| Role | Use |
|---|---|
| label | Primary text |
| secondaryLabel | Subheads, supporting text |
| tertiaryLabel | Text for unavailable items |
| quaternaryLabel | Watermark text |
| placeholderText | Placeholder in fields |
| separator | Divider that lets content show through |
| opaqueSeparator | Divider that blocks content |
| link | Link text |

macOS has dozens of roles (control, text, selection, window, under-page, grid, header, find highlight, keyboard focus ring and others). Main ones: `labelColor`, `secondaryLabelColor`, `controlAccentColor`, `windowBackgroundColor`, `controlBackgroundColor`, `separatorColor`, `selectedContentBackgroundColor`, `unemphasizedSelectedContentBackgroundColor` (non-key window), `keyboardFocusIndicatorColor`.

macOS accent colour: the app accent applies only when the person's system accent is "multicolor". If they pick a specific accent, the system colour replaces yours everywhere except fixed-colour sidebar icons.

## 3. Dark mode

1. No app-specific appearance switch. People already chose, and a second switch makes the app look broken. Follow the system.
2. Support Auto: the appearance can change while the app runs.
3. Contrast: at least 4.5:1 between foreground and background in every appearance. For custom colours and small text aim for 7:1.
4. Test Dark Mode with Increase Contrast and Reduce Transparency, separately and together. Dark text on dark backgrounds fails there.
5. Dark palette: dimmer backgrounds, brighter foregrounds. Not a straight inversion.
6. iOS and iPadOS use two background levels: base (dimmer, recedes) and elevated (brighter, advances). The system switches to elevated for popovers, sheets and multitasking separation. Use system backgrounds so this works. A custom background hides the distinction.
7. Soften white-background images in dark mode by darkening slightly so they do not glow.
8. A permanently dark UI is acceptable for immersive media viewing.
9. visionOS and watchOS have no dark mode setting. visionOS glass adapts to what is behind it.
10. macOS desktop tinting (graphite accent): add a little transparency to custom component backgrounds in neutral states so they pick up the tint. Not in colour states.
11. Use SF Symbols and asset catalog colour sets so icons adapt. Separate light and dark assets only when one looks wrong (a full moon needs an outline on light, none on dark; a drop of oil needs a slight border on dark so its edge shows). Combine variants into one named image in the asset catalog.
12. Use system label colours and system text views. They add vibrancy and contrast on dark backgrounds, so avoid drawing text yourself.
13. Dark palettes are not pure inversions: some colours invert, some do not. Define bright and dim variants in a colour set in the asset catalog.
14. Dark Mode exists on iOS, iPadOS, macOS and tvOS. The tvOS page adds no extra rules.

## 4. Liquid Glass and materials

Two kinds of material: Liquid Glass (controls and navigation layer) and standard materials (content layer).

### Liquid Glass
- Forms a functional layer for controls and navigation (tab bars, sidebars, toolbars) that floats above content. Content scrolls and shows through.
- Never put Liquid Glass in the content layer. Exception: a transient interactive element such as a slider thumb or toggle takes a glass look while it is activated.
- Use sparingly for custom controls. Standard components adopt it automatically. Limit custom use to the most important functional elements.
- Two variants:
  - Regular: blurs and adjusts luminosity. Default. Use where legibility is at risk or where there is a lot of text (alerts, sidebars, popovers).
  - Clear: highly translucent. Only over visually rich backgrounds such as photo and video. If the content underneath is bright, add a dark dimming layer at 35 percent opacity. No dimming layer if the content is dark or you use standard AVKit playback controls.
- Both variants change with system settings (reduce transparency, increase contrast, a person's preferred glass look).
- Colour: glass has no colour of its own, it takes it from behind. You may tint a glass element to emphasise a primary action: put the colour on the background, not the symbol or text. System prominent buttons (Done) do this. Do not tint many controls.
- Toolbars and tab bars over colourful content: prefer the monochrome default, or pick an accent that differs clearly from the content.
- Larger glass (sidebars) is more opaque for legibility.
- Do not add solid backgrounds beneath bars. Use a scroll edge effect (below).
- Scroll edge effect: only where a scroll view sits behind floating controls. One per view. Prefer the automatic style (more opaque for toolbars with many controls, text outside glass, pinned headers). Split views: each pane may have its own, matched in height.
- Concentricity: custom components inside bars use corner radii concentric with the bar.

SwiftUI (iOS 26 and later):
```swift
Button("Add", systemImage: "plus") { add() }
    .buttonStyle(.glass)                 // secondary glass control
Button("Done") { done() }
    .buttonStyle(.glassProminent)        // tinted primary
VStack { /* floating custom control */ }
    .glassEffect(.regular, in: .capsule) // sparingly
ScrollView { /* content */ }
    .scrollEdgeEffectStyle(.automatic, for: .top)
```

### Standard materials (content layer)
- Choose by purpose, not by apparent colour: system settings change the look.
- Use vibrant foreground colours on top of a material.
- Thicker material gives text more contrast. Thinner material keeps more context visible.
- iOS and iPadOS: ultra-thin, thin, regular (default), thick, with vibrancy levels: labels label, secondaryLabel, tertiaryLabel, quaternaryLabel (avoid quaternary on thin and ultra-thin); fills fill, secondaryFill, tertiaryFill; one separator level.
- tvOS: ultraThin for full-screen light, thin for light overlays, regular for overlays, thick for dark overlays.
- visionOS: windows use unmodifiable glass. Thin material highlights interactive items, regular separates sections, thick makes a dark element on a regular background. Prefer translucency over opaque fills.
- macOS: materials with designated purposes, vibrant system colours, background blending mode "behind window" or "within window".
- watchOS: keep the material behind full-screen modal sheets. Do not remove or replace default material backgrounds on sheets.
- visionOS vibrancy has three levels: primary for standard text, secondary for footnotes and subtitles, tertiary for inactive elements (only where text needs little legibility). visionOS has no Dark Mode setting: glass adapts to the brightness of what is behind it and limits the range of background colour so contrast holds.
- tvOS: Liquid Glass shows up in navigation, Top Shelf and Control Center, and image views and buttons take a glass look when focused. Standard materials are still used in the content layer.
- Material thickness: thicker is more opaque and gives text and fine detail more contrast. Thinner is more translucent and keeps the background context visible. Choose by purpose, since system settings change how a material looks.
- macOS: test where vibrancy helps in custom views. Choose "behind window" or "within window" blending to suit the design.

## 5. Interface icons and standard action icons

- Simple, recognisable, a familiar metaphor tied to the action.
- Consistent size, detail level, stroke weight and perspective across the app.
- Match icon weight to adjacent text weight unless you want to emphasise one.
- Optical, not geometric, centring. Add padding to the asset so asymmetric glyphs (a download arrow) look centred.
- Do not ship a selected-state icon for standard bars: the system handles it.
- Gender-neutral figures, no culture-specific imagery. Text in an icon only if essential, and then localise it.
- Vector formats (PDF, SVG). Give custom icons an alternative text label for VoiceOver.
- Do not draw Apple hardware.

Standard SF Symbol names for common actions: cut `scissors`; copy `document.on.document`; paste `document.on.clipboard`; done `checkmark`; cancel `xmark`; delete `trash`; undo `arrow.uturn.backward`; redo `arrow.uturn.forward`; compose `square.and.pencil`; duplicate `plus.square.on.square`; rename `pencil`; move `folder`; attach `paperclip`; add `plus`; more `ellipsis`; select `checkmark.circle`; search `magnifyingglass`; find `text.page.badge.magnifyingglass`; filter `line.3.horizontal.decrease`; share `square.and.arrow.up`; print `printer`; account `person.crop.circle`; like and dislike `hand.thumbsup` and `hand.thumbsdown`; bold, italic, underline `bold`, `italic`, `underline`; align `text.alignleft`, `text.aligncenter`, `text.justify`, `text.alignright`; archive `archivebox`; calendar `calendar`; alarm `alarm`.

More standard actions: select `checkmark.circle`, deselect `xmark`; superscript `textformat.superscript`, subscript `textformat.subscript`; layer order: bring to front `square.3.layers.3d.top.filled`, send to back `square.3.layers.3d.bottom.filled`, bring forward `square.2.layers.3d.top.filled`, send backward `square.2.layers.3d.bottom.filled`. Export shares the share symbol; user and profile share the account symbol; close shares the cancel symbol. Names for save, find and replace, find next, find previous and "use selection for find" are on the live page.

Further icon rules:
- Icons use black and clear only. The system colours the black areas.
- If an icon must suggest a passage of text, draw an abstract text shape and supply a flipped copy for right-to-left contexts. If it shows real characters, localise them.
- Adjust an icon's dimensions when its visual weight differs, so all icons look equal in size.
- PNG does not scale, so a PNG icon needs a version for every scale. A vector (PDF, SVG) or a custom SF Symbol scales alone. A custom symbol can set a scale that matches adjacent text.
- If you must show Apple hardware, use the official artwork or the SF Symbols for Apple products.

macOS document icons:
- A document icon is a paper sheet with a folded top-right corner. If you supply none, macOS composites your app icon and the file extension.
- You supply any mix of background fill, centre image and text. The system layers, masks and composites them.
- Background fill sizes (px, `@1x` and `@2x`): 512 and 1024; 256 and 512; 128 and 256; 32 and 64; 16 and 32. Nothing important in the top-right corner (the fold covers it). Use simple shapes and a limited palette. Reduce detail in small sizes (fewer, thicker lines on the reduced grid, none at 16 px).
- Centre image: half the size of the canvas. Sizes (px, `@1x` and `@2x`): 256 and 512; 128 and 256; 32 and 64; 16 and 32. Keep about 80 percent of the canvas used and a margin of about 10 percent (a 256 canvas keeps content inside about 205 px).
- Extension text: the system shows the file extension at the bottom, capitalised and auto-scaled. Give a short descriptive term if the extension is unfamiliar (for example "scene" for scn).

## 6. SF Symbols

- Rendering modes: monochrome (one colour), hierarchical (one colour, opacity by layer), palette (two or more colours, one per layer), multicolor (built-in colours, for example leaf is green). Use system colours so symbols adapt to Dark Mode, vibrancy and accessibility.
- Gradients (SF Symbols 7 and later): a smooth linear gradient from one colour. Looks best large.
- Variable color: shows a value from 0 to 100 percent by colouring layers at thresholds (volume, signal). Use it to show change, not depth. Use hierarchical for depth.
- Weights: nine, ultralight to black, each matching a San Francisco weight. Match symbol weight to adjacent text.
- Scales: small, medium (default), large, relative to cap height. Changing scale changes emphasis without breaking weight matching.
- Variants: outline (default, for toolbars and lists), fill (more emphasis; tab bars and swipe actions, selected state), slash (unavailable), enclosed in circle or square (clearer at small sizes). Bars choose outline or fill for you: tab bars prefer fill, toolbars outline.
- Language variants exist for Arabic, Hebrew, Hindi, Thai, Chinese, Japanese, Korean, Cyrillic and others, and switch with device language.
- Animations (SF Symbols 5 and later; draw on and draw off need SF Symbols 7): appear, disappear, bounce (one-shot feedback), scale (persistent emphasis), pulse (opacity, ongoing activity), variable color (progress, connecting), replace (down-up, up-up, off-up), Magic Replace (default, between related symbols), wiggle, breathe (opacity plus size), rotate, draw on and draw off (7 and later). Apply with purpose, few at a time, matching app tone.
- Availability: symbols and features added in a year are not in earlier OS versions. Check the target version.
- Layers: a symbol's paths split into primary, secondary and tertiary layers (`cloud.sun.rain.fill`: cloud, sun and rays, rain). Palette with only two colours on a three-level symbol gives the secondary and tertiary layers the same colour. Some multicolor symbols fix a colour for meaning (`leaf` green, `trash.slash` red) and some layers accept other colours. Check every rendering mode in context: small size or low contrast can hide detail. Automatic picks the symbol's preferred mode.
- Variable color: layers can opt out (the speaker body in `speaker.wave.3` does not change). Zero percent colours no wave layer. Animated variable color is cumulative (changes persist until the cycle ends) or iterative (one layer at a time), and can autoreverse. Open-loop symbols have a start and end that do not meet. Closed-loop symbols (circular progress) loop seamlessly.
- Replace has three directions: down-up (state change), up-up (change with forward progress), off-up (stress the next state or action). Magic Replace is the default, and handles related shapes (slashes draw on and off, badges appear and vanish). Unrelated symbols fall back to down-up. Rotate can act on the whole symbol or by layer (a fan's blades only). Draw On and Draw Off can draw all layers at once, staggered or one by one. Wiggle suits an overlooked change or call to action and directional arrows. Breathe differs from pulse by changing size as well as opacity.
- Symbols marked with an info badge in the SF Symbols app depict Apple products or features. They may be shown, never customised. Terms forbid symbols or lookalikes in app icons, logos and trademarked uses.
- Custom symbols: negative side margins (named like "left-margin-Regular-M") help align symbols that carry badges. Annotate layers and set Z-order for variable color (front to back or back to front, or by layer group). Use the component library for enclosures and badges instead of drawing them into the symbol. Be simple, recognizable, inclusive and tied to the action.
- Custom symbols: start from the template, keep optical weight and alignment like system symbols, annotate layers for colour and animation, test every animation preset, draw whole shapes and use erase layers, add alt text, never recreate Apple products, never use symbols or lookalikes in app icons or logos.

SwiftUI:
```swift
Image(systemName: "wifi")
    .symbolRenderingMode(.hierarchical)
    .foregroundStyle(.tint)
    .font(.body.weight(.semibold))
    .imageScale(.medium)
Image(systemName: isMuted ? "speaker.slash.fill" : "speaker.wave.2.fill")
    .contentTransition(.symbolEffect(.replace))
Image(systemName: "checkmark.circle.fill")
    .symbolEffect(.bounce, value: savedCount)      // one-shot confirmation
Image(systemName: "speaker.wave.3", variableValue: level)  // variable colour
```

## 7. App icons

Spec table:
| Platform | Layout size | Shape after masking | Style |
|---|---|---|---|
| iOS, iPadOS, macOS | 1024 x 1024 px square | Rounded rectangle | Layered. Appearances: default, dark, clear light, clear dark, tinted light, tinted dark |
| tvOS | 800 x 480 px | Rounded rectangle | Layered with parallax, 2 to 5 layers |
| visionOS | 1024 x 1024 px square | Circle | Layered 3D, a background plus 1 or 2 layers |
| watchOS | 1088 x 1088 px square | Circle | Layered |

Colour spaces: sRGB, Gray Gamma 2.2, Display P3 (not visionOS).

Rules:
1. Supply unmasked square (tvOS: rectangular) layers. The system applies rounding. Pre-masked layers break highlights and make jagged edges.
2. Foreground layers: clear, defined edges, no feathering. Vary opacity for depth. Vector (SVG or PDF) layers, text outlined, PNG for mesh gradients and raster.
3. Background: opaque, full bleed, solid colour or gradient (Icon Composer supports both).
4. One simple idea, few shapes. Filled overlapping shapes read well with glass. No photos, no UI screenshots, no thin lines, no sharp corners.
5. Do not add custom specular highlights, drop shadows, bevels, blurs or glows. The system draws them dynamically.
6. Text only if essential (a first letter is fine). No "Play", "New", platform names.
7. Keep content centred so masking does not clip it.
8. Appearances keep the same features. Use the light icon as the base of the dark one. Dark colour backgrounds usually give best contrast. Do not swap elements between variants.
9. Consistent look across platforms.
10. Alternate icons need their own dark, clear and tinted variants.
11. watchOS: lighten black backgrounds. tvOS: keep a safe zone and put text above other layers. visionOS: no hole-like shapes in the background layer.
13. Layer structure: iOS, iPadOS, macOS, watchOS icons have a background and one or more foreground layers that gain Liquid Glass effects (specular highlight, refraction, translucency) automatically. tvOS uses two to five layers that lift, scale and sway on focus. visionOS uses a background plus one or two layers, with system shadows between them and an embossed look from the alpha of the upper layers. Layers can be grouped so effects apply to the group.
14. Make layers in your design tool, then use Icon Composer (iOS, iPadOS, macOS, watchOS) to set the background, place layers, apply glass effects, annotate default, dark and mono variants, preview across system versions and export. tvOS and visionOS layers go into an image stack in Xcode. Parallax Previewer and Parallax Exporter preview the parallax. Import opaque layers and adjust transparency in Icon Composer so effects can be judged together.
15. Backgrounds: a gradient must respond well to system lighting. If you import a background it must be full bleed and opaque.
16. Home Screen appearances (iOS, iPadOS, macOS): default, dark, clear, tinted. The system generates any you skip. Dark icons are more subdued, clear and tinted more so. Make dark icons from the light one with complementary colours, avoid excessively bright images.
17. Alternate icons (iOS, iPadOS, tvOS, and compatible apps on visionOS) are chosen in app settings, for example team icons. Keep each tied to your content and never confusable with another app. All icons go through app review.
18. Avoid copyrighted Apple hardware replicas. Prefer illustrations to photos and avoid replicating UI components or screenshots. Use filled, overlapping shapes for depth. A first-letter mnemonic is fine, words like "Watch" or "Play" and context terms like "New" are not.
19. If you leave custom effects in layers, use them on purpose and test in Icon Composer, a simulated device or a real device.
20. Layered bitmaps are segmented automatically into two layers, glass applies to large simple shapes only. Provide an Icon Composer file for precise control.

## 8. Images and formats

| Platform | Scale factors |
|---|---|
| iOS | `@2x` and `@3x` |
| iPadOS, watchOS | `@2x` |
| macOS, tvOS | `@1x` and `@2x` |
| visionOS | `@2x` or higher, prefer vectors |

| Type | Format |
|---|---|
| Raster | De-interlaced PNG |
| PNG not needing 24-bit | 8-bit palette |
| Photos | JPEG (optimised) or HEIC |
| Stereo or spatial photos | Stereo HEIC |
| Flat icons and artwork needing scaling | PDF or SVG |

Design at the lowest resolution and scale up. Align control points to whole values at 1x. Include a colour profile. Test on real devices. watchOS: autoscaling PDFs designed for 40 and 42 mm at 2x scale to 90 percent on 38 mm, 106 percent on 41 mm, 110 percent on 44 mm, 119 percent on 45 and 49 mm. tvOS layered images need an opaque background layer, text in the foreground layer, and a safe zone.

More image rules:
- A point is an abstract unit. On 2D screens it maps to 1, 2 or 3 pixels (the scale factor). In visionOS a point is an angular value, so content scales with viewing distance. Name files with `@1x`, `@2x`, `@3x` in the asset catalog.
- Keep vector control points on whole values at 1x so they stay on the pixel grid at 2x and 3x.
- tvOS layered images: two to five layers. The tvOS app icon must be layered. Other focusable images should be layered where possible. Foreground holds prominent items and text, middle holds secondary content and shadows, background is opaque (an error if it is not). Keep depth simple and subtle. Leave a safe zone around foreground content because focus scaling crops it. Use standard views and focus APIs for the automatic parallax. Runtime-downloaded layered images must be `.lcr` files made with `layerutil` from LSR or Photoshop files, and are not embedded. Preview in Xcode, Parallax Previewer or Parallax Exporter, then on a real TV.
- visionOS: images appear at many sizes, so prefer vectors for 2D art. If you need bitmaps, a higher resolution than `@2x` looks sharper up close, at a cost in file size and speed. Spatial photos are stereo HEIC with spatial metadata (from iPhone 15 Pro or later, Apple Vision Pro or compatible cameras). A spatial scene is a 3D image made from a 2D one (it can take seconds to generate). Show them in separate views (sheet, window), not inline, or leave generous space around inline stereo images. Use the feathered glass background effect behind text over spatial photos. Mind comfort when changing disparity. Make spatial scenes large and centred, and keep immersive UI minimal. Do not show many scenes at once.
- watchOS: avoid transparency to keep files small (unless the image is a template, as in complications and menu icons). Include a constant background in the image.

## 9. Motion

1. Add motion with purpose. It supports the experience and never overshadows it.
2. Make it optional. Never use motion as the only way to communicate. Pair with haptics or sound.
3. Feedback motion follows the gesture and real-world expectations. A view revealed by sliding down should not dismiss sideways.
4. Brief and precise. Short feedback animations feel light.
5. Skip motion on frequent interactions with custom elements. The system already animates standard ones.
6. Let people cancel or interrupt animation. Do not block input until it ends.
7. Reduce Motion: replace x, y and z transitions with fades, tighten springs to cut bounce, track gestures directly, avoid animating depth changes, avoid blur transitions, cut zoom, scale and peripheral motion.
8. visionOS: avoid motion at the edge of the view, offer a stationary reference, avoid sustained oscillation near 0.2 Hz, fade instead of moving an object across space.
9. Games: 30 to 60 fps steady is typical. Let people trade visuals for battery.
10. Liquid Glass motion reacts more to touch and less to a trackpad. Let system components do it.
11. visionOS detail: if an object must move in the periphery during an immersive scene, match its brightness to the rest of the view. For large objects or windows, raise translucency or lower contrast and keep windows fairly small. When an object relocates without meaning, fade it out, move it, fade it in. Do not let people rotate the virtual world. Use a quick fade with an instant direction change instead. Avoid anything oscillating continuously, especially near 0.2 Hz.
12. watchOS: SwiftUI animations ease in and out automatically. You cannot turn easing off or change it.
13. Brief precise feedback beats prominent animation. An example is a game animation tied exactly to a success, or a panorama in visionOS Photos that expands quickly and smoothly to fill the view.
14. Fluid gesture-driven motion and spring tuning are the job of the interaction-details skill.

## 10. Web translation

```css
:root {
  color-scheme: light dark;
  --bg:      light-dark(#fff, #000);       /* values are placeholders: define your own pairs */
  --bg-2:    light-dark(#f2f2f7, #1c1c1e);
  --label:   light-dark(#000, #fff);
  --label-2: light-dark(rgb(60 60 67 / .6), rgb(235 235 245 / .6));
}
@media (prefers-contrast: more) { :root { --label-2: light-dark(#3c3c43, #ebebf5); } }
.glass {  /* floating control layer; use on bars and popovers only */
  background: color-mix(in srgb, var(--bg) 70%, transparent);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--bg); backdrop-filter: none; } }
@media (prefers-reduced-motion: reduce) { * { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
```
The grey values above mimic common iOS neutral tones and are workable placeholders, not Apple's current values. Name tokens by role (label, label-2, bg, bg-2, separator, accent), never by hue. Provide an increased-contrast token set via `prefers-contrast: more`. Use `forced-colors` to respect Windows-style forced palettes. Keep a 35 percent dark scrim under any clear glass over a bright photo. Where `prefers-reduced-transparency` is unsupported, offer an in-page "Reduce transparency" toggle that follows the OS if possible.

## 11. Decision tables and edge cases

| If | Then |
|---|---|
| Control over a photo or video | Clear glass plus 35 percent dim layer if bright |
| Control over text-heavy content | Regular glass |
| Content card or app background | Standard material or solid colour, never glass |
| Primary action on glass | Tint the background, not the symbol |
| Status needs colour | Colour plus label or glyph |
| Brand colour clashes with colourful content | Monochrome bars, or pick a contrasting accent |
| Image with white background in dark mode | Darken slightly |
| Toolbar items hard to read at top of scroll | Scroll edge effect, not a solid bar fill |

Edge cases: HDR and P3 on web (`color(display-p3 ...)` with an sRGB fallback), maps and satellite modes that switch scheme with the content, tinted mode on watch complications (use one colour from the wearer's choice), and high-brightness outdoor use (do not rely on subtle tints). Contrast formulas, hierarchy and depth beyond Apple's roles belong to the visual-polish skill.
