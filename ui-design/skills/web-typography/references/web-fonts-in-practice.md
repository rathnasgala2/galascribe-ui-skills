# Web fonts in practice

Everything in this file is current web practice. Treat it as **[Modern CSS]** and delivery practice, added to the classic type rules.

Contents
1. Decision order
2. Do you need a web font at all
3. Formats
4. Variable fonts
5. `@font-face` anatomy
6. Subsetting and unicode-range
7. Loading strategy and font-display
8. Preload and connections
9. Fallback stacks
10. Metric matching to stop layout shift
11. Performance budget
12. OpenType features in CSS
13. Rendering controls
14. Testing and debugging
15. Recipes
16. Failure table

## 1. Decision order

1. Can a system stack do the job? If yes, stop.
2. Which styles are needed (see `evaluating-and-choosing-typefaces.md`)? List them.
3. Static files or one variable file? Compare sizes.
4. Subset to the scripts and features in use.
5. Self-host WOFF2.
6. Pick `font-display` for each face by role.
7. Preload only the files used in the first view.
8. Build a fallback with matched metrics.
9. Set a budget and measure.

## 2. Do you need a web font at all

- A system stack costs 0 bytes, shows instantly, and matches the platform: `font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;`.
- Use a web font when the brand or content needs a specific voice, a feature the system faces lack (tabular numerals, small caps, true italics), or consistency across platforms.
- Use system fonts for UI chrome and a web font for content, if only one can load.
- A system serif stack for text: `Charter, "Bitstream Charter", "Sitka Text", Cambria, serif`. A system mono: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. Check the look on each platform, as availability varies.
- Generic keywords such as `ui-serif`, `ui-rounded` give platform faces where supported.

## 3. Formats

| Format | Use | Notes |
|---|---|---|
| WOFF2 | Always, as the main and often only format | Brotli-compressed, supported by all current browsers |
| WOFF | Only if you must support very old browsers | Larger, rarely needed now |
| TTF and OTF | Not for the web | Larger, unneeded. Use as source for conversion |
| EOT, SVG fonts | Obsolete | Do not use |

- Declare format: `src: url("/fonts/text.woff2") format("woff2");`.
- Convert with a tool that keeps hinting and features you need, and check the output for missing glyphs.
- Serve with long cache headers (`Cache-Control: public, max-age=31536000, immutable`) and fingerprinted file names.
- Serve from your own domain. It removes a connection, avoids third-party cache loss and helps privacy.
- Add `Access-Control-Allow-Origin` if fonts come from another origin.

## 4. Variable fonts

A variable font holds a range along one or more axes in one file.
- Registered axes: `wght` (weight), `wdth` (width), `opsz` (optical size), `slnt` (slant), `ital` (italic switch). Custom axes use uppercase tags.
- Use when you need three or more weights, or widths, or optical sizes. One variable file is often smaller than three or four static files, but check, since a file with many axes can be large.
- Declare the range: `font-weight: 100 900;` and `font-stretch: 75% 125%;` inside `@font-face`.
- Use high-level properties: `font-weight: 450;` `font-stretch: 90%;` `font-optical-sizing: auto;` `font-style: oblique 10deg;`.
- Use `font-variation-settings: "wght" 450, "opsz" 14;` only for custom axes or when no property exists. It overrides all axes you do not list, so it can reset others unexpectedly.
- Fine weight steps give you hierarchy tools: body at 400, UI labels 500, headings 650.
- Reduce the axes you ship. Use a tool to remove unused axes or limit the range, which makes the file smaller.
- Separate files for roman and italic are common (two variable files). Check, since some italic is a slant axis.
- Test at the extremes: spacing and collisions at the heaviest weight.
- Fallback for old browsers: `@supports (font-variation-settings: normal) { ... }` and static files in the base case. Rarely needed now.
- Animating weight on hover shifts line width. Do not use it where text must stay stable.

```css
@font-face {
  font-family: "Text";
  src: url("/fonts/text-var.woff2") format("woff2");
  font-weight: 300 800;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Text";
  src: url("/fonts/text-italic-var.woff2") format("woff2");
  font-weight: 300 800;
  font-style: italic;
  font-display: swap;
}
```

## 5. `@font-face` anatomy

```css
@font-face {
  font-family: "Text";              /* the name you use in CSS */
  src: url("/fonts/text-400.woff2") format("woff2");
  font-weight: 400;                  /* or a range for variable */
  font-style: normal;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215;
}
```
Rules:
- One family name for all weights and styles of a family. Browsers pick the file by weight and style.
- Declare every style you use. A missing italic gives faux italic.
- `local()` sources: avoid for web fonts (version drift, different metrics). Use `local()` only for fallback faces with overrides.
- Use the same name in fallbacks, with a suffix: "Text Fallback".
- Add `font-synthesis: none` to stop faux styles in testing, and keep it only if every style exists.
- Add `font-feature-settings` descriptors inside `@font-face` only when a feature must be always on for that file. **[Modern CSS]** `font-feature-settings` as a descriptor has limited support. Prefer CSS properties on elements.

## 6. Subsetting and unicode-range

- Subsetting removes glyphs you do not use. A Latin-only subset can be a fraction of a full multi-script file.
- Tools: pyftsubset (fonttools), glyphhanger, or a hosted subsetter. Keep the layout features you need (kern, liga, tnum, smcp, onum, frac, case).
- Keep: basic Latin, Latin-1 supplement, Latin Extended-A as needed, punctuation, currency, arrows, math you use, and the characters for all names your product handles.
- Split by script and use `unicode-range`. The browser downloads a file only when a character in the range appears on the page.
```css
@font-face { font-family: "Text"; src: url("text-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC, U+2122; }
@font-face { font-family: "Text"; src: url("text-cyrillic.woff2") format("woff2");
  unicode-range: U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
```
- User-generated content may include any character. Keep a fallback stack that covers missing glyphs.
- Every extra feature and glyph set costs bytes: ligature sets, small caps, old-style and tabular numerals, fractions, alternates, stylistic sets, extra languages. List the features each role uses and subset away the rest. A text face with every feature can be twice the size of one with the three you use.
- Do not subset a font whose licence forbids modification. Check the licence.
- A dynamic subset for a known headline (a hero heading only) can cut a display font to a few KB.
- Re-subset when the content changes (new language, new symbols). Add a test that scans the site text for missing glyphs.

## 7. Loading strategy and font-display

What the browser does: it starts downloading the font when it first needs it, which is after parsing CSS and finding text that uses it. Until then it holds a block period or shows a fallback.

| `font-display` | Block period | Swap period | Behaviour | Use for |
|---|---|---|---|---|
| `auto` | Browser default (often like block) | Infinite | Unpredictable | Avoid |
| `block` | About 3s | Infinite | Invisible text, then swap | Icon fonts only (better: use SVG) |
| `swap` | 0 | Infinite | Fallback shows at once, swaps when loaded | Body and headings where the brand font matters |
| `fallback` | About 100ms | About 3s | Brief invisible, short swap window, then stay on fallback | Body text where late swaps are costly |
| `optional` | About 100ms | None | Uses the font only if it arrives at once, else fallback for this page view | Non-critical fonts, or when layout stability matters most |

Choose:
- Brand-critical headings: `swap` with a metric-matched fallback.
- Body text on a content site: `swap` with matched metrics, or `fallback`.
- Decorative or secondary faces: `optional`.
- First visit slow, repeat visit fast: `optional` plus preload makes the font available on later pages.
- Never `block` for text.
- Pair a loading choice with a fallback that looks close, or the swap will shift the page.

Techniques:
- Use the **Font Loading API** only when you need control (adding a class when a font is ready). `document.fonts.ready.then(...)`. Prefer CSS-only.
- A "load once, cache hard" approach: preload, long cache, and `optional` on first view.
- Do not hide the page until fonts load. Avoid font loader scripts that delay render.
- Load non-critical fonts after first paint with a class or `<link rel="stylesheet" media="print" onload="this.media='all'">`. Keep it simple.
- Use HTTP/2 or HTTP/3. Avoid chains: CSS that imports CSS that points at a font.
- Inline the critical `@font-face` rules in the document head (small) so discovery starts early.
- Do not load fonts through `@import`.

## 8. Preload and connections

```html
<link rel="preload" href="/fonts/text-latin-400.woff2" as="font" type="font/woff2" crossorigin>
```
- `crossorigin` is required for fonts, even for the same origin. Without it the preload is wasted (downloaded twice).
- Preload only the one or two files used above the fold (usually body regular and the heading face). Each preload competes with other critical resources.
- The preload URL must match the `src` URL exactly.
- If using a third-party host: `<link rel="preconnect" href="https://fonts.example" crossorigin>`. Self-hosting avoids this.
- Do not preload every weight. Do not preload fonts used only in a menu or below the fold.
- Check the network waterfall: the font request should begin right after the HTML arrives, not after the CSS finishes.

## 9. Fallback stacks

- A font stack is a list. Every stack ends with a generic family: `serif`, `sans-serif`, `monospace`, `system-ui`.
- Order: web font, matched local fallback, system faces of similar shape, generic.
- Pick fallbacks that resemble the web font's class and proportions, so the swap is small. For a humanist sans: `"Segoe UI", Roboto, "Helvetica Neue", Arial`. For a transitional serif: `Georgia, "Times New Roman"`. For a geometric sans: `"Avenir Next", Montserrat, Arial` (check availability).
- Quote font names with spaces. Do not quote generic keywords.
- Emoji and symbols: add `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"` at the end if emoji appear, so they do not pull in an odd font.
- Per-script fallbacks: add system fonts that cover other scripts, or load a second face by `unicode-range`.
- The fallback decides what the user sees first, so test with the web font blocked.

## 10. Metric matching to stop layout shift

When the web font replaces the fallback, line breaks and heights change. Match the fallback to the web font with overrides on a local fallback `@font-face`.

```css
@font-face {
  font-family: "Text Fallback";
  src: local("Arial");
  size-adjust: 104%;
  ascent-override: 93%;
  descent-override: 24%;
  line-gap-override: 0%;
}
body { font-family: "Text", "Text Fallback", system-ui, sans-serif; }
```

How to compute (values from the font files' metrics, via a font tool):
1. `size-adjust` = (average character width of the web font) / (average character width of the fallback), as a percentage. Many tools compute it from real text.
2. `ascent-override` = web font ascent / (unitsPerEm * size-adjust). Example: ascent 1000, unitsPerEm 1000, size-adjust 1.04 gives 96.2%.
3. `descent-override` = web font descent / (unitsPerEm * size-adjust).
4. `line-gap-override` = web font line gap / (unitsPerEm * size-adjust).
- Use a tool (such as an open-source metric calculator, or a build plugin) to produce the numbers. Verify visually.
- Make one fallback per web font family, per platform base (Arial for sans, Times New Roman or Georgia for serif). Use `local("Arial"), local("Helvetica")` lists.
- Test: toggle the web font on and off in devtools, record layout shift in the performance panel, and watch Cumulative Layout Shift (CLS). The target is near zero from fonts.
- Use `font-size-adjust` to align x-heights between web font and fallback. **[Modern CSS]** `font-size-adjust: from-font;` where supported.
- Where the web font is `optional` and rarely loads, tune the fallback to look good by itself.
- Re-calibrate the overrides when you change the font file or version.
- Fixed-height boxes and tight containers amplify shift. Let text size the box.

## 11. Performance budget

A workable default budget, adjust to the project:
| Item | Budget |
|---|---|
| Font files in first view | 2 files, 100 KB total |
| Whole site | 4 to 6 files, 250 KB |
| Time to first text rendered | Not blocked by fonts |
| Layout shift from fonts | CLS contribution under 0.01 |
| Third-party font requests | 0 |

Steps to hit it:
1. List every font file loaded on the home page and an article page (devtools network, filter by font).
2. Delete any not visible on the page.
3. Replace several statics with one variable file where smaller.
4. Subset. Remove unneeded features and axes.
5. Reduce weights in use to the roles table.
6. Use system fonts for UI chrome.
7. Cache with a long lifetime.
8. Measure on a throttled connection (slow 4G) and a cold cache.
Record the budget in the repo and fail the build above it.

## 12. OpenType features in CSS

Use the high-level `font-variant-*` properties when they exist. They cascade and combine. Use `font-feature-settings` for features without a property.

| Goal | CSS | Notes |
|---|---|---|
| Tabular numerals | `font-variant-numeric: tabular-nums;` | Tables, prices, timers |
| Lining numerals | `font-variant-numeric: lining-nums;` | With caps and in tables |
| Old-style numerals | `font-variant-numeric: oldstyle-nums;` | Serif prose |
| Proportional numerals | `font-variant-numeric: proportional-nums;` | Prose |
| Slashed zero | `font-variant-numeric: slashed-zero;` | Code and IDs |
| Fractions | `font-variant-numeric: diagonal-fractions;` | Recipes, measurements |
| Ordinals | `font-variant-numeric: ordinal;` | 1st, 2nd |
| Small caps | `font-variant-caps: small-caps;` or `all-small-caps;` | Needs the font to have them |
| Titling caps | `font-variant-caps: titling-caps;` | Display |
| Superscript and subscript | `font-variant-position: super;` | Where supported, else `<sup>` |
| Common ligatures | `font-variant-ligatures: common-ligatures;` | On by default |
| Discretionary ligatures | `font-variant-ligatures: discretionary-ligatures;` | Display |
| No ligatures | `font-variant-ligatures: none;` | Code, tracked text |
| Kerning | `font-kerning: normal;` | On by default |
| Case-sensitive forms | `font-feature-settings: "case";` | Adjusts punctuation for all-caps text |
| Stylistic sets | `font-feature-settings: "ss01";` or `font-variant-alternates: styleset(1)` | Face specific, read the specimen |
| Character variants | `font-feature-settings: "cv11";` | Alternate letter shapes |
| East Asian forms | `font-variant-east-asian: ...` | If used |

Rules:
- Check the face's feature list before relying on any feature (a font tool or the foundry's specimen). If a feature is missing, the property does nothing, and small caps become faux.
- `font-feature-settings` replaces the whole list. Setting it on a child removes the parent's settings, so repeat them or use custom properties.
- Do not use `font-feature-settings` for kerning or ligatures. The `font-kerning` and `font-variant-ligatures` properties are enough.
- Letter-spacing greater than zero turns off ligatures in many browsers. That is correct for caps.
- Set numerals by role in tokens:
```css
.t-table-num { font-variant-numeric: tabular-nums lining-nums slashed-zero; }
.t-body      { font-variant-numeric: proportional-nums; }
.t-abbr      { font-variant-caps: all-small-caps; letter-spacing: .05em; }
```
- `case` feature: for a heading in caps with hyphens or parentheses, it lifts them to cap height.
- Do not enable every feature. Each should have a reason.
- Test feature output on every target browser, since file subsetting can strip features.

## 13. Rendering controls

- `text-rendering: optimizeLegibility` on headings forces kerning and ligatures in engines that skip them. Default `auto` is fine in modern browsers.
- `-webkit-font-smoothing: antialiased` thins light-on-dark text on macOS. Use only for dark backgrounds. Do not apply globally without a check.
- `text-size-adjust: 100%` (with the webkit prefix) stops inflation on phones in landscape.
- `font-optical-sizing: auto` uses the `opsz` axis if present.
- `font-synthesis-weight: none; font-synthesis-style: none;` limits synthesis per type of style. **[Modern CSS]**
- `font-palette` and colour fonts: use for emoji-like and brand letterforms, with a fallback.
- `text-wrap: balance | pretty` is layout control, not loading. See `text-elements-and-details.md`.
- `line-break` and `word-break` settings matter for East Asian text.
- Avoid `will-change` and `transform` on text that must stay crisp.

## 14. Testing and debugging

1. Open devtools network, filter by font. Check what loads, in what order, with what size, and from where.
2. Throttle the network (slow 4G), disable cache, reload, and watch the swap. Record a performance trace for layout shifts.
3. Block the font URL. Check the fallback looks acceptable and reads.
4. Check the "Rendered fonts" panel in devtools: it lists which face actually renders each element. A missing glyph shows a fallback here.
5. Test with JavaScript off for the loading path.
6. Test on Windows with a low-resolution screen, and iOS Safari.
7. Run an automated check in CI: size of font files, count, and a layout shift test on the home page.
8. Check CORS headers and the MIME type (`font/woff2`) when fonts silently fail.
9. Check Content Security Policy (`font-src`) if a font is blocked.
10. If preload shows "unused preload" warnings, the URL or `crossorigin` mismatches.

## 15. Recipes

Recipe A: a content site with one variable family, self-hosted:
```html
<link rel="preload" href="/fonts/text-var-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face { font-family: "Text"; src: url("/fonts/text-var-latin.woff2") format("woff2");
  font-weight: 300 800; font-display: swap; }
@font-face { font-family: "Text Fallback"; src: local("Arial"); size-adjust: 104%;
  ascent-override: 93%; descent-override: 24%; line-gap-override: 0%; }
:root { --font-text: "Text", "Text Fallback", system-ui, sans-serif; }
</style>
```

Recipe B: system UI and one display font on the hero only:
```css
@font-face { font-family: "Display"; src: url("/fonts/display-hero.woff2") format("woff2");
  font-weight: 700; font-display: optional; }
h1.hero { font-family: "Display", system-ui, sans-serif; }
body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
```

Recipe C: opt in to numerals and small caps by role:
```css
table td.num { font-variant-numeric: tabular-nums lining-nums; }
abbr { font-variant-caps: all-small-caps; letter-spacing: .04em; text-decoration: none; }
```

## 16. Failure table

| Symptom | Cause | Fix |
|---|---|---|
| Invisible text for seconds | `block` or default display, slow font | `swap` or `optional`, preload, self-host |
| Page jumps at swap | Fallback metrics differ | Metric overrides, `size-adjust` |
| Font downloads twice | Preload without `crossorigin` | Add `crossorigin` |
| Bold looks smeared | Faux bold, missing weight | Add the weight or use a variable range |
| Italic slants roman | Missing italic file | Add the italic, or choose another face |
| Wrong weights render | `font-weight` range not declared | Declare the range in `@font-face` |
| Features do nothing | Subsetting stripped them, or the font lacks them | Re-subset with features, check the font |
| Boxes for some characters | Glyph missing in subset | Widen the subset, add a fallback stack |
| Slow first paint | Too many files, chained CSS | Cut files, inline critical CSS |
| Different look on Windows | Rendering differences | Test, adjust weight, keep a sturdy face |
| Hyphenation absent | No `lang`, or no `hyphens: auto` | Set both |
