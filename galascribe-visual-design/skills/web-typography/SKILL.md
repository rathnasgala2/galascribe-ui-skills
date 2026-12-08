---
name: web-typography
description: "Use whenever you write or change the CSS for text on a web page, above all for an article, blog, docs or other page meant for reading. Guides every type decision on the web: how reading works, how typefaces are built and judged, choosing and pairing fonts, setting body text (size, measure, line height), modular scales, hierarchy, vertical rhythm, alignment, hyphenation, lists, tables, numerals, punctuation, responsive and fluid type, and loading web fonts with matched fallbacks, variable fonts and OpenType features. Use when asked to pick or pair fonts, fix text that is hard to read, set up a type scale or system, tune line length or leading, write `@font-face` or font-display rules, stop layout shift from fonts, or review a page where the type feels off, cramped, dull or inconsistent."
---

# Web typography

This skill sets type that reads well and looks intentional on the web. It covers reading, typeface choice, pairing, the text system, layout and font delivery, with concrete CSS values.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the exact values, tables, templates and worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- `references/reading-and-type-anatomy.md`: read when you must understand why a setting hurts or helps reading, when you need anatomy terms to name a problem, when comparing classes of typeface, optical sizes, x-height, contrast, or how screens render type.
- `references/evaluating-and-choosing-typefaces.md`: read when you pick, test or replace a face, check a glyph set, weigh licence and file size, or narrow a shortlist from many candidates.
- `references/pairing-typefaces.md`: read when you combine two families, assign roles, use a superfamily, or test a pair.
- `references/the-text-system.md`: read when you set body size, measure and leading, build a modular scale, define hierarchy, vertical rhythm, spacing and tokens.
- `references/text-elements-and-details.md`: read when you set alignment, rag, hyphenation, paragraphs, lists, quotes, captions, tables, numerals, small caps, punctuation, ligatures or widows.
- `references/layout-and-responsive-type.md`: read when you design grids for type, white space, breakpoints, fluid type with `clamp()`, or container-based sizing.
- `references/judgment-and-process.md`: read when a brief is vague ("make it feel right"), when you need the typeface-versus-font and em box vocabulary, texture and familiarity, a word-association method from adjectives to letterform traits, how to dissect a face, trial and testing habits, small-screen type, empathy checks, or a team record of tested faces.
- `references/web-fonts-in-practice.md`: read when you write `@font-face`, choose formats or variable fonts, plan loading, build fallback stacks with metric overrides, set a font budget, or enable OpenType features in CSS.

## When to use / when not

Use it when:
- You choose, test, pair or replace fonts.
- You set body text, headings, captions, lists, tables, quotes or form text.
- Text feels cramped, loose, tiring, flat or hard to scan.
- You write `@font-face`, preload fonts, build fallback stacks or enable OpenType features.
- You review a page or design system for type quality.

Do not use it for:
- Colour, depth, general spacing and visual hierarchy outside text: use visual-polish.
- Page scannability, navigation and user tests: use usability-review.
- Platform-native type (Dynamic Type, SF fonts): use apple-platform-ui.
- Small interaction details such as focus and press states: use interaction-details.
- Logo or artwork lettering, and print-only layout.

Items tagged **[Modern CSS]** are newer browser features added to classic typographic practice. Check support before relying on them and keep a plain fallback.

## How the pieces fit

Type is a set of linked decisions. Change one and you must re-check the others.

- The reader and the content decide the typeface and the body size.
- Body size, measure (line length) and line height are one decision. Never set one alone.
- The scale, the hierarchy and the spacing all derive from the body text.
- Fonts must load fast and swap without jumping, or the best choices are wasted.

Always work in this order: reader, body text, scale, hierarchy, details, layout, delivery. Work from the body outward. Design the paragraph first, headings second.

## Core rules

### 1. Start from the reader and the content
Rule: Name the reader, the device, the lighting, the reading length and the tone before choosing anything.
Reason: A 3000-word essay on a phone and a dashboard label glanced at in two seconds need opposite settings.
Apply: Sort every text role into long-form (articles, docs), scanning (menus, tables, labels, buttons) or display (hero, titles). Set long-form first. Test on a real phone held at normal distance.

### 2. Make reading effortless, then make it distinctive
Rule: Never trade readability for style in body text. Put personality in display sizes and details.
Reason: Reading is a fast, automatic process of jumping across the line and recognising word shapes. Anything that breaks recognition or rhythm costs the reader effort.
Apply: Familiar letterforms, lowercase, even colour and steady spacing for body. Distinctive faces, caps and tight tracking only for short, large text. Detail: `references/reading-and-type-anatomy.md`.

### 3. Judge type on real content at real size
Rule: Set the actual copy, at the actual size, on the actual screens, before approving a face.
Reason: Specimens flatter faces. Problems show in running text: spacing, weight, numerals, italics, small sizes.
Apply: Build a test page with a real paragraph, a heading, a list, a table and a form label. Load it on one low-resolution Windows screen and one phone. Detail: `references/evaluating-and-choosing-typefaces.md`.

### 4. Choose for purpose, not fashion
Rule: Pick a face whose tone fits the content and whose features suit the job.
Reason: Every face carries associations. A mismatch is read before a word is.
Apply: Write three tone words for the content. Shortlist faces that do the job (weights, italics, numerals, languages), then pick by tone. Prefer a proven workhorse for body. Avoid faces tied to a joke, a brand or an era you do not mean. For a vague brief, turn adjectives into letterform traits with the method in `references/judgment-and-process.md`. Detail: `references/evaluating-and-choosing-typefaces.md`.

### 5. Pair with clear contrast and a shared structure
Rule: Use one family or two. If two, make them clearly different in form and similar in proportion.
Reason: Near matches look like errors. Clashing proportions look unrelated.
Apply: Different classification (serif with sans), similar x-height and width, one role each. Test the pair on a real heading over a real paragraph. Detail: `references/pairing-typefaces.md`.

### 6. Set size, measure and line height together
Rule: Treat them as one decision, started from body text.
Workable defaults: 1rem (16px) minimum body, 17 to 20px for long reading on desktop. 45 to 75 characters per line, `max-width: 65ch`. Unitless line height 1.4 to 1.7 (default 1.5).
Reason: Longer lines need more leading. A larger x-height needs more leading. Smaller sizes tolerate tighter leading only in short lines.
Apply: Set size, then measure, then adjust line height by eye on a real paragraph. Detail: `references/the-text-system.md`.

### 7. Use a scale and a spacing unit
Rule: Take sizes from a short ratio-based list and spacing from a base unit tied to the body line height.
Reason: Related sizes sound like one voice. Random sizes read as noise.
Apply: Build the scale from body size with a ratio between 1.125 and 1.333. Use 5 to 7 steps. Break it when a role needs it, on purpose. Detail: same file.

### 8. Build hierarchy with the fewest changes
Rule: Change one or two properties per level (size, weight, case, colour, style, space) and keep the rest.
Reason: Every extra difference adds noise and weakens the real ones.
Apply: Check by squinting or blurring: levels must still separate. Remove any change that does no work. Detail: same file.

### 9. Align and break lines for the reader
Rule: Default to left-aligned ragged text on the web. Fix rag, widows and awkward breaks.
Reason: Justified web text without hyphenation makes rivers and uneven word spacing.
Apply: `text-align: start`. Hyphenate only with `lang` set and a long enough measure. **[Modern CSS]** `text-wrap: balance` for headings and `text-wrap: pretty` for paragraphs. Detail: `references/text-elements-and-details.md`.

### 10. Treat details as part of the system
Rule: Use typographic quotes, real dashes, tabular numerals in tables, proper lists, captions and quotes.
Reason: Details carry meaning (a range, a pause, a column of money) and signal care.
Apply: Detail file above has a table of characters and the CSS for each element.

### 11. Fit type to the layout, and the layout to the type
Rule: Let the type set the column width, the grid unit and the white space. Do not squeeze type into a layout set elsewhere.
Reason: Measure and rhythm come from the text. A layout that ignores them forces bad type.
Apply: Choose the measure, then build the column around it. Re-check at 320, 768 and 1280px. Detail: `references/layout-and-responsive-type.md`.

### 12. Deliver fonts fast and without jumps
Rule: Ship WOFF2, subset, few files, with a metric-matched fallback and a deliberate `font-display`.
Reason: Invisible text and late layout shifts hurt reading more than a modest font choice helps.
Apply: Budget the font weight, preload one or two files, match fallback metrics. Detail: `references/web-fonts-in-practice.md`.

### 13. Respect the user
Rule: Use rem for sizes and never disable zoom. Keep contrast at WCAG AA (4.5:1 for body, 3:1 for large text).
Reason: People zoom, set larger defaults and read in glare.
Apply: Test at 200 percent zoom and with the browser default size set to 20px.

### 14. One decision, one place
Rule: Define type as tokens and roles once. Do not set font properties ad hoc in components.
Reason: Systems stay consistent, and a font swap or retune becomes one edit.
Apply: Use custom properties for family, size, weight, line height and tracking, then compose roles.

## A starter that obeys the rules

```css
:root {
  --font-text: "Source Serif 4", "Georgia", "Times New Roman", serif;
  --font-ui: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  --step--1: 0.8rem;
  --step-0: 1rem;
  --step-1: 1.25rem;
  --step-2: 1.563rem;
  --step-3: 1.953rem;
  --step-4: 2.441rem;

  --lh-body: 1.55;
  --lh-head: 1.2;
  --measure: 65ch;
  --space: 1.5rem;          /* one body line, the vertical rhythm unit */
}
html { -webkit-text-size-adjust: 100%; }
body { font: 400 var(--step-0)/var(--lh-body) var(--font-text); }
.prose { max-width: var(--measure); }
.prose > * + * { margin-block-start: var(--space); }
h1, h2, h3 { font-family: var(--font-ui); line-height: var(--lh-head); text-wrap: balance; }
h2 { font-size: var(--step-2); margin-block: 2em 0.5em; }
```

## Procedure: building type for new UI or an article

1. Write the brief: reader, device, reading length, three tone words, languages needed, whether numbers or code appear. Sort text roles into long-form, scanning and display.
2. List must-have features: weights, true italics, tabular numerals, small caps, language ranges, any symbols. Start the shortlist from faces that have them.
3. Shortlist three to five faces. Choose by purpose, then tone, then licence and file weight. Drop faces with baggage.
4. Test the shortlist on a real-content test page, at real sizes, on real screens. Pick one body face. Detail: `evaluating-and-choosing-typefaces.md`.
5. Decide whether a second family is needed. If yes, pair by contrast and shared structure. If one family offers range, stop there.
6. Set the body: size, measure, line height, colour, tested together on a real paragraph.
7. Build the scale from the body size. Pick a ratio, write 5 to 7 steps, and note where you will break it.
8. Assign roles: title, h2, h3, body, lead, caption, label, quote, code, table. Change one or two properties per level.
9. Set the spacing unit from the body line height. Set heading spacing (more above than below), paragraph and list spacing.
10. Apply details: quotes, dashes, tabular numerals, hyphenation rules, lists, table type, small caps for abbreviations.
11. Make it responsive: fluid sizes with `clamp()` and rem, measure capped, checked at 320, 768 and 1280.
12. Deliver the fonts: WOFF2, subset, `font-display`, preload, fallback with metric overrides, OpenType features set.
13. Run the review checklist. Fix every failure, do not list it.

## Procedure: reviewing existing type

1. Open the page at 1280, 768 and 360px. Read a full paragraph aloud at each width. Note where you slow down.
2. Inspect the computed styles. List every distinct font family, size, weight and line height in use. Count them.
3. Compare the list to a scale. Mark sizes that do not belong and roles that share a style.
4. Measure characters per line on body text at each width. Measure the body size and line height.
5. Squint or blur the page. Check that levels separate and the reading order is clear.
6. Check numerals in tables, forms and prices, quote marks, dashes, widows, and rag.
7. Check font delivery: the network panel, `font-display`, layout shift on swap, fallback stack, file formats and total weight.
8. Check accessibility: contrast, zoom to 200 percent, larger default font size.
9. Fix by priority: body readability first, then hierarchy, then consistency, then details, then delivery. Re-run the checks after each fix.

## Review checklist

Body and reading
- [ ] Body is 16px or larger and set in rem. Failure: 13px grey text, or `html { font-size: 12px }`.
- [ ] Body measure is 45 to 75 characters (or 30 to 45 in narrow columns). Failure: full-width paragraphs on a wide monitor.
- [ ] Line height is unitless, 1.4 to 1.7 on body, tighter on large headings. Failure: `line-height: 18px` on 16px text, or 2.0 on long lines.
- [ ] Size, measure and line height agree. Failure: a long measure with 1.3 leading.
- [ ] Contrast is at least 4.5:1 for body, 3:1 for large text. Failure: light grey on white.
- [ ] No long all-caps text, no long italic runs, no long centred paragraphs. Failure: a caps paragraph in a banner.
- [ ] Weight is readable. Failure: thin weights (200 or lighter) at body size.

Typeface and pairing
- [ ] The face passes the real-content test. Failure: chosen from a specimen only.
- [ ] Weights, true italics, numerals and languages needed are present. Failure: faux bold or faux italic, or tofu boxes.
- [ ] Ambiguous characters differ in UI and code. Failure: I, l and 1 look the same in an ID field.
- [ ] At most two families, plus monospace if needed. Failure: four fonts on one page.
- [ ] A pair has contrast and shared structure. Failure: two near-identical sans faces, or mismatched x-heights.
- [ ] No face with unwanted baggage in the context. Failure: a comic face on a legal page.

System and hierarchy
- [ ] Sizes come from a scale of 5 to 7 steps. Failure: 15, 17, 19, 23px all appear.
- [ ] Levels separate at a squint. Failure: heading and body look alike.
- [ ] Each level changes one or two properties. Failure: bold, caps, colour, size and italic all differ at once.
- [ ] Headings sit closer to what they introduce. Failure: equal space above and below.
- [ ] Spacing follows a unit. Failure: margins of 13px, 22px and 31px.
- [ ] Type is in tokens. Failure: `font-size` hard-coded in forty places.

Text elements and details
- [ ] Rag is clean, no stray one-word last lines on headings or short paragraphs. Failure: a lone word on its own line.
- [ ] Justified text only with hyphenation and a long measure. Failure: justified text in a narrow column with rivers.
- [ ] Lists, quotes and captions have their own styles. Failure: a quote that looks like body text.
- [ ] Tables use tabular numerals, right-aligned numbers, units in headers. Failure: money columns that drift.
- [ ] Typographic quotes, en and em dashes, ellipsis and non-breaking spaces where needed. Failure: straight quotes, a hyphen in a range.
- [ ] Abbreviations and acronyms in running text are tamed (small caps or slight tracking). Failure: "NASA" shouting in a paragraph.

Layout and responsiveness
- [ ] Layout width follows the measure. Failure: the text is stretched to fill a grid.
- [ ] Type holds at 320, 768 and 1280px. Failure: headings wrap one word per line, or body is too small on a phone.
- [ ] Fluid sizes use `clamp()` with a rem part. Failure: `font-size: 3vw` ignores zoom.
- [ ] 200 percent zoom causes no overlap or clipping. Failure: fixed-height boxes cut off text.

Delivery
- [ ] Fonts are WOFF2, subset, under budget (a workable default is 100 KB for the first view). Failure: 800 KB of TTF.
- [ ] `font-display` is set on purpose. Failure: three seconds of invisible text.
- [ ] Fallback metrics are matched. Failure: the page jumps when the font arrives.
- [ ] The stack ends in a generic family. Failure: missing font falls to the default serif.
- [ ] OpenType features are set where needed (numerals, ligatures, small caps). Failure: default numerals in a price table.
- [ ] `lang` is set on the root element. Failure: hyphenation does nothing, or wrong quotes.

## Frequent mistakes, with fixes

Tiny, tight body text:
```css
/* before */ p { font-size: 13px; line-height: 15px; }
/* after  */ p { font-size: 1rem; line-height: 1.55; max-width: 65ch; }
```

Random sizes:
```css
/* before */ h1 { font-size: 37px; } h2 { font-size: 27px; } h3 { font-size: 21px; }
/* after  */ h1 { font-size: var(--step-4); } h2 { font-size: var(--step-2); } h3 { font-size: var(--step-1); }
```

Heading floats between sections:
```css
/* before */ h2 { margin: 1em 0; }
/* after  */ h2 { margin: 2em 0 0.5em; }
```

Caps paragraph:
```html
<!-- before --><p style="text-transform:uppercase">Read the terms before you continue.</p>
<!-- after  --><p>Read the terms before you continue.</p>
<span class="label">New</span>   <!-- .label { text-transform: uppercase; letter-spacing: .06em; font-size: .75rem } -->
```

Price column drifts:
```css
/* before */ td.price { text-align: right; }
/* after  */ td.price { text-align: right; font-variant-numeric: tabular-nums; }
```

Fixed-pixel heading breaks on phones:
```css
/* before */ h1 { font-size: 56px; }
/* after  */ h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); text-wrap: balance; }
```

Font swap shifts the page:
```css
/* before */ body { font-family: "Text"; }
/* after  */ body { font-family: "Text", "Text Fallback", system-ui, sans-serif; }
```
