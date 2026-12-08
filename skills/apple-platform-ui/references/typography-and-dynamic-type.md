# Typography, text styles and Dynamic Type

Contents
1. Rules
2. Minimum and default sizes
3. Text styles: what each is for
4. iOS and iPadOS Dynamic Type table (all sizes)
5. iOS and iPadOS larger accessibility sizes
6. macOS, tvOS and watchOS tables
7. System fonts, optical sizing, tracking
8. Designing for Dynamic Type
9. Web translation
10. Edge cases

Every number in the tables was read from Apple's Typography page in December 2026. Format is size/leading in points. The emphasised column is the weight the system uses when you ask for the bold trait. Sizes can change between OS releases: when you ship, re-check https://developer.apple.com/design/human-interface-guidelines/typography.

## 1. Rules

1. Use the built-in text styles. They carry weight, size and leading, and they scale with the person's text-size setting. Do not pick point sizes by hand unless there is no style that fits.
2. Avoid Ultralight, Thin and Light weights. Prefer Regular, Medium, Semibold, Bold. Thin custom fonts need sizes above the recommended ones.
3. Minimise typefaces. One family for the interface. A second only with a clear job (for example a serif for long reading).
4. Build hierarchy with weight, size and colour. Keep the relative hierarchy when text scales.
5. Prioritise what grows. When people enlarge text they want content bigger, not every label. Tab titles and transient numbers need not grow.
6. Never embed the system fonts. Ask for them by design (default, serif, rounded, monospaced).
7. Custom fonts must support the same behaviours as the system font: Dynamic Type, Bold Text, legibility at the minimum sizes.
8. Leading: loosen it for long passages in wide columns. Tighten it only in height-constrained places such as list rows. Never use tight leading for three or more lines.

## 2. Minimum and default sizes

| Platform | Default | Minimum |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

Accessibility guidance: let people enlarge text by at least 200 percent (140 percent on watchOS). Dynamic Type exists on iOS, iPadOS, tvOS, visionOS and watchOS. macOS has no Dynamic Type.

## 3. Text styles: what each is for

| Style | Use for |
|---|---|
| Large Title | The top of a root screen, scrolled into a standard title (iOS navigation bars do this by default) |
| Title 1, 2, 3 | Section and card titles in decreasing weight |
| Headline | Row titles, a heading inside body text. Semibold by default |
| Body | Reading text, default list text |
| Callout | Supporting explanation slightly smaller than body |
| Subhead | Secondary line in a row |
| Footnote | Legal, timestamps, helper text |
| Caption 1, 2 | Smallest labels. Check contrast: small and light is where text fails |

## 4. iOS and iPadOS Dynamic Type table

Columns are the user's text-size setting: xSmall to xxxLarge. Large is the default.

| Style | Weight | xS | S | M | L default | xL | xxL | xxxL | Emphasised |
|---|---|---|---|---|---|---|---|---|---|
| Large Title | Regular | 31/38 | 32/39 | 33/40 | 34/41 | 36/43 | 38/46 | 40/48 | Bold |
| Title 1 | Regular | 25/31 | 26/32 | 27/33 | 28/34 | 30/37 | 32/39 | 34/41 | Bold |
| Title 2 | Regular | 19/24 | 20/25 | 21/26 | 22/28 | 24/30 | 26/32 | 28/34 | Bold |
| Title 3 | Regular | 17/22 | 18/23 | 19/24 | 20/25 | 22/28 | 24/30 | 26/32 | Semibold |
| Headline | Semibold | 14/19 | 15/20 | 16/21 | 17/22 | 19/24 | 21/26 | 23/29 | Semibold |
| Body | Regular | 14/19 | 15/20 | 16/21 | 17/22 | 19/24 | 21/26 | 23/29 | Semibold |
| Callout | Regular | 13/18 | 14/19 | 15/20 | 16/21 | 18/23 | 20/25 | 22/28 | Semibold |
| Subhead | Regular | 12/16 | 13/18 | 14/19 | 15/20 | 17/22 | 19/24 | 21/28 | Semibold |
| Footnote | Regular | 12/16 | 12/16 | 12/16 | 13/18 | 15/20 | 17/22 | 19/24 | Semibold |
| Caption 1 | Regular | 11/13 | 11/13 | 11/13 | 12/16 | 14/19 | 16/21 | 18/23 | Semibold |
| Caption 2 | Regular | 11/13 | 11/13 | 11/13 | 11/13 | 13/18 | 15/20 | 17/22 | Semibold |

## 5. iOS and iPadOS larger accessibility sizes

Shown when the person turns on Larger Accessibility Sizes. AX1 is the first step beyond xxxLarge.

| Style | Weight | AX1 | AX2 | AX3 | AX4 | AX5 | Emphasised |
|---|---|---|---|---|---|---|---|
| Large Title | Regular | 44/52 | 48/57 | 52/61 | 56/66 | 60/70 | Bold |
| Title 1 | Regular | 38/46 | 43/51 | 48/57 | 53/62 | 58/68 | Bold |
| Title 2 | Regular | 34/41 | 39/47 | 44/52 | 50/59 | 56/66 | Bold |
| Title 3 | Regular | 31/38 | 37/44 | 43/51 | 49/58 | 55/65 | Semibold |
| Headline | Semibold | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 | Semibold |
| Body | Regular | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 | Semibold |
| Callout | Regular | 26/32 | 32/39 | 38/46 | 44/52 | 51/60 | Semibold |
| Subhead | Regular | 25/31 | 30/37 | 36/43 | 42/50 | 49/58 | Semibold |
| Footnote | Regular | 23/29 | 27/33 | 33/40 | 38/46 | 44/52 | Semibold |
| Caption 1 | Regular | 22/28 | 26/32 | 32/39 | 37/44 | 43/51 | Semibold |
| Caption 2 | Regular | 20/25 | 24/30 | 29/35 | 34/41 | 40/48 | Semibold |

At AX5 the body text is 53 pt. A row that was one line becomes several. Design for that, do not truncate.

## 6. macOS, tvOS and watchOS tables

### macOS built-in text styles (size/line height, no Dynamic Type)

| Style | Weight | Size/leading | Emphasised |
|---|---|---|---|
| Large Title | Regular | 26/32 | Bold |
| Title 1 | Regular | 22/26 | Bold |
| Title 2 | Regular | 17/22 | Bold |
| Title 3 | Regular | 15/20 | Semibold |
| Headline | Bold | 13/16 | Heavy |
| Body | Regular | 13/16 | Semibold |
| Callout | Regular | 12/15 | Semibold |
| Subheadline | Regular | 11/14 | Semibold |
| Footnote | Regular | 10/13 | Semibold |
| Caption 1 | Regular | 10/13 | Medium |
| Caption 2 | Medium | 10/13 | Semibold |

macOS dynamic system font variants for matching standard controls: control content, label, menu, menu bar, message, palette, title bar, tool tips, document text, monospaced document text, bold system font, system font. Use the variant that matches the control you sit next to.

### tvOS built-in text styles

| Style | Weight | Size/leading | Emphasised |
|---|---|---|---|
| Title 1 | Medium | 76/96 | Bold |
| Title 2 | Medium | 57/66 | Bold |
| Title 3 | Medium | 48/56 | Bold |
| Headline | Medium | 38/46 | Bold |
| Subtitle 1 | Regular | 38/46 | Medium |
| Callout | Medium | 31/38 | Bold |
| Body | Medium | 29/36 | Bold |
| Caption 1 | Medium | 25/32 | Bold |
| Caption 2 | Medium | 23/30 | Bold |

### watchOS Dynamic Type sizes

Column labels are the text-size settings. The default is Large on 40, 41 and 42 mm watches, xLarge on 44, 45 and 49 mm, Small on 38 mm.

| Style | Weight | xS | S (38mm) | L (40-42mm) | xL (44-49mm) | xxL | xxxL | Emphasised |
|---|---|---|---|---|---|---|---|---|
| Large Title | Regular | 30/32.5 | 32/34.5 | 36/38.5 | 40/42.5 | 41/43.5 | 42/44.5 | Bold |
| Title 1 | Regular | 28/30.5 | 30/32.5 | 34/36.5 | 38/40.5 | 39/41.5 | 40/42.5 | Semibold |
| Title 2 | Regular | 24/26.5 | 26/28.5 | 28/30.5 | 30/32.5 | 31/33.5 | 32/34.5 | Semibold |
| Title 3 | Regular | 17/19.5 | 18/20.5 | 19/21.5 | 20/22.5 | 21/23.5 | 22/24.5 | Semibold |
| Headline | Semibold | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | 19/21.5 | Semibold |
| Body | Regular | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | 19/21.5 | Semibold |
| Caption 1 | Regular | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | Semibold |
| Caption 2 | Regular | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | Semibold |
| Footnote 1 | Regular | 11/13.5 | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | Semibold |
| Footnote 2 | Regular | 10/12.5 | 11/13.5 | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | Semibold |

Larger accessibility sizes on watchOS:

| Style | Weight | AX1 | AX2 | AX3 | Emphasised |
|---|---|---|---|---|---|
| Large Title | Regular | 44/46.5 | 45/47.5 | 46/48.5 | Bold |
| Title 1 | Regular | 42/44.5 | 43/46 | 44/47 | Semibold |
| Title 2 | Regular | 34/41 | 35/37.5 | 36/38.5 | Semibold |
| Title 3 | Regular | 24/26.5 | 25/27.5 | 26/28.5 | Semibold |
| Headline | Semibold | 21/23.5 | 22/24.5 | 23/25.5 | Semibold |
| Body | Regular | 21/23.5 | 22/24.5 | 23/25.5 | Semibold |
| Caption 1 | Regular | 18/20.5 | 19/21.5 | 20/22.5 | Semibold |
| Caption 2 | Regular | 17/19.5 | 18/20.5 | 19/21.5 | Semibold |
| Footnote 1 | Regular | 16/18.5 | 17/19.5 | 18/20.5 | Semibold |
| Footnote 2 | Regular | 15/17.5 | 16/17.5 | 17/19.5 | Semibold |

## 7. System fonts, optical sizing, tracking

- San Francisco (SF) is the sans serif family: SF Pro, SF Compact (watchOS), SF Arabic, Armenian, Georgian, Hebrew, SF Mono. Rounded variants exist for SF Pro, Compact and several scripts. New York (NY) is the serif.
- The fonts are variable fonts with dynamic optical sizes. The system interpolates letterforms to the point size. In a running app tracking is applied for you at every size. Adjust tracking by hand only in mockups.
- Widths from Condensed to Expanded exist for SF. Weights run from Ultralight to Black. SF Symbols use the same weights, so a symbol matches adjacent text at any size.
- watchOS uses SF Compact; complications use SF Compact Rounded. visionOS uses bolder body and title styles and adds Extra Large Title 1 and 2 for wide editorial layouts.

Tracking for SF Pro on iOS, iPadOS, visionOS, macOS and tvOS (units are 1/1000 em, then points). Selected rows from Apple's full table:

| Size | Tracking | Points |
|---|---|---|
| 11 | +6 | +0.06 |
| 12 | 0 | 0.0 |
| 13 | -6 | -0.08 |
| 15 | -16 | -0.23 |
| 17 | -26 | -0.43 |
| 20 | -23 | -0.45 |
| 22 | -12 | -0.26 |
| 24 | +3 | +0.07 |
| 28 | +14 | +0.38 |
| 34 | +12 | +0.40 |
| 40 | +10 | +0.37 |
| 60 | +4 | +0.26 |
| 80 and up | 0 | 0 |

Small text is tracked open (below 12 pt positive), mid sizes tracked tight (13 to 23 negative), large display sizes slightly open then back to zero at 80. Apple publishes full tables for SF Pro Rounded, New York and SF Compact too. For New York tracking is negative from 16 pt upward (for example 17 pt is -4, 34 pt is -14, 96 pt is -16).

## 8. Designing for Dynamic Type

1. Test at the largest standard size (xxxLarge) and at AX5. Settings > Accessibility > Display & Text Size > Larger Text on a device.
2. Stack inline items. A glyph or timestamp beside text should move above or below it when the line is crowded.
3. Reduce columns as size grows. Multicolumn text gets unreadable at large sizes.
4. Let rows grow. Single-line rows must become multiline. Do not fix heights.
5. Keep truncation minimal. At the largest accessibility size show about as much useful text as at the largest standard size. Truncate in scrollable regions only if a detail view shows the rest.
6. Scale meaningful icons with the text. SF Symbols do this automatically.
7. Keep the hierarchy. Primary elements stay near the top at every size.

SwiftUI:
```swift
struct Row: View {
    @ScaledMetric(relativeTo: .body) private var icon = 24   // scales with body text
    let title: String, detail: String
    var body: some View {
        ViewThatFits(in: .horizontal) {
            HStack(spacing: 12) { image; text }
            VStack(alignment: .leading, spacing: 8) { image; text }
        }
    }
    private var image: some View { Image(systemName: "bell").frame(width: icon, height: icon) }
    private var text: some View {
        VStack(alignment: .leading) {
            Text(title).font(.headline)
            Text(detail).font(.subheadline).foregroundStyle(.secondary)
        }
    }
}
// Emphasis: Text("Paid").bold()  // maps to the emphasised weight in the table
// Cap growth for a rare dense control only: .dynamicTypeSize(...DynamicTypeSize.accessibility2)
```
Capping Dynamic Type is a last resort. Prefer re-flowing.

More type rules:
- Test legibility in each context (each platform your game runs on, real distance, real lighting). If text fails, raise size, raise contrast, or use a face built for legibility such as the system fonts.
- Text styles can be modified with symbolic traits: bold adds a hierarchy level, and a leading trait loosens or tightens line spacing (loosen for wide columns or long passages, tighten in height-limited spaces).
- Emphasised variants use medium, semibold, bold or heavy depending on the style (see the tables).
- A custom face for headlines with system type for body and captions works well, since system fonts are tuned for small sizes.
- Dynamic Type exists on iOS, iPadOS, tvOS, visionOS and watchOS. To check, turn on Larger Accessibility Sizes in Settings > Accessibility > Display & Text Size > Larger Text. Unity games need Apple's accessibility plug-in or an in-game size setting.
- Prefer labels that wrap to as many lines as needed over truncation.
- macOS: SF Pro is the system font. NY works in Mac Catalyst apps. No Dynamic Type. Use the dynamic font variants to match standard controls.
- visionOS text: prefer flat 2D text, because depth makes it harder to read. Test legibility at every window scale. White text on the default glass gives strong contrast. Use a different colour only after testing in several contexts. For text with no backing surface, make it bold and do not add shadows (the room offers no surface, and the right shadow size is unpredictable). Billboard text that labels a point in space so it keeps facing the wearer. If you use NY, specify the type styles. Bolder body and title styles and the two Extra Large Title styles exist.
- watchOS: SF Compact is the system font. Complications use SF Compact Rounded. NY is available.

## 9. Web translation

The system font and the text styles exist in Safari on Apple devices:
```css
:root { font: -apple-system-body; }                 /* body style, scales with Dynamic Type in Safari */
.headline { font: -apple-system-headline; }
.sub      { font: -apple-system-subheadline; }
.foot     { font: -apple-system-footnote; }
.cap      { font: -apple-system-caption1; }
```
These keywords only work in WebKit and cover body, headline, subheadline, footnote and the captions. Titles have no dependable keyword: size them in `rem`. Provide a fallback for other browsers: set sizes in `rem` using the Large column (17 body, 15 subhead, 13 footnote, 12 caption 1, 11 caption 2, 20 title 3, 22 title 2, 28 title 1, 34 large title) with leading from the table. Do not set the root font size in `px`. Font stack: `font-family: system-ui, -apple-system, "SF Pro Text", sans-serif;`. Use `font-optical-sizing: auto` and avoid manual letter-spacing for the system font on Apple devices, because `system-ui` already applies size-specific tracking.

Test: in Safari on iOS, change Larger Text and reload. Layouts built with `rem`, `clamp()` and flex-wrap should reflow.

## 10. Edge cases

- Custom font plus Dynamic Type: use the platform scaling API on the custom font so it follows the style curve. Fixed sizes ignore the setting.
- Bold Text setting: system fonts react. Custom fonts need a heavier face to swap in.
- Numbers in tables: use tabular figures so columns align (`font-variant-numeric: tabular-nums`, SwiftUI `.monospacedDigit()`).
- All caps: avoid long runs. They are slower to read.
- Wide columns on iPad and Mac: raise leading or cap the line length rather than growing the font.
- Typography details beyond Apple's styles (measure, scale ratios, web font loading) belong to the web-typography skill.
