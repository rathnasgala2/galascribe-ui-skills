# Composition, layout and responsive type

Contents
1. Let the text set the layout
2. Grids for type
3. White space around text
4. Columns and text blocks
5. Alignment across a layout
6. Responsive type across breakpoints
7. Fluid sizing with clamp()
8. Container-based sizing
9. Responsive measure and line height
10. Breakpoints driven by text
11. Typographic layout patterns
12. Images, text and overlays
13. Zoom, user settings and accessibility
14. Testing matrix
15. Worked example

## 1. Let the text set the layout

Layout serves reading. Fix the text settings first, then build the container.
1. Decide body size and measure (about 65ch).
2. Derive the main column width from the measure. `65ch` of a 1.125rem face is about 36 to 40rem.
3. Add margins and side space on top of that.
4. Place secondary content (notes, images, nav) around the column.
Do not pick a 12-column grid and then squeeze text into whatever span fits. Let the grid carry the column.

Rule: if a design forces a measure outside 45 to 75 characters at the main reading size, change the layout, not the type.

## 2. Grids for type

- A type grid has two jobs: horizontal alignment (columns and gutters) and vertical rhythm (see `the-text-system.md`).
- A simple grid is enough: one main reading column plus an optional narrow column for notes or a table of contents.
- Choose the column unit in `ch` or `rem`, not percent, for text. Use fractional units (`fr`) for the page.
- A reading-column grid:

```css
.page {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [wide-start] minmax(0, 8rem)
    [text-start] min(65ch, 100% - 2rem) [text-end]
    minmax(0, 8rem) [wide-end]
    minmax(1rem, 1fr) [full-end];
}
.page > * { grid-column: text; }
.page > .wide { grid-column: wide; }
.page > .full { grid-column: full; }
```
Text sits in the middle track, images and tables can break out.
- Use a modular grid (rows and columns) only for display-heavy pages such as cards and magazine layouts. Keep body text inside a single column cell.
- Gutters: at least 1em of body size between columns, 1.5 to 2em is comfortable. Gutters smaller than word spacing make columns merge.
- Align baselines across columns when the layout is simple (two text columns side by side). Use the same font, size and line height in both, so lines match across.
- **[Modern CSS]** `subgrid` aligns nested items (card title, text, button) to the same rows across cards. Use it for card grids with varied text.
- **[Modern CSS]** `grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr))` produces fluid columns without breakpoints.
- Use logical properties (`margin-inline`, `padding-block`) for direction-independent layout.

Fixed and flexible constraints:
- Some containers have fixed sizes: ad slots, embeds, third-party widgets, email clients. Design type to fit them (size, leading, truncation rules) and test the longest and shortest real strings.
- Flexible layouts adapt to the viewer. Let the type adapt through `rem`, `ch`, `clamp()` and media or container queries, and keep the hierarchy intact when sizes change.
- When text must fit a shape or a short box, edit the copy or the line breaks (`text-wrap: balance`, a manual `<br>` only if the width is fixed). Do not shrink text below its floor.
- Baseline grids: aligning lines across columns to a fixed baseline is hard on fluid pages because images, embeds and user font changes break the grid. Use a baseline grid only for simple text-only layouts. Elsewhere use one spacing unit tied to the line height (see `the-text-system.md`, section 8) and check by eye.

## 3. White space around text

White space is part of the type. It sets pace and focus.
- Margins and padding are measured in the same unit as the text (the line height unit). Side padding of at least 1rem on phones, 1.5 to 2rem on tablets, auto margins on desktop.
- Space around a block of text should be larger than the space inside it (between lines and paragraphs). Proximity groups content.
- Space above a section heading: 2 to 3 units. Between a heading and its first paragraph: 0.5 unit.
- Cards and panels: padding at least 1em to 1.5em of body size, equal or larger than the inner gap. Cramped boxes make small text feel smaller.
- Do not fill space because it exists. Empty space around a line of display text gives it weight.
- Text near an edge: keep at least 1rem from the viewport edge and at least 0.75em from a box border.
- Vertical space between sections: 3 to 5 units on pages with generous reading.
- White space in tables and lists is row padding. Increase before reducing font size.
- Do not use fixed heights on text boxes. Let content set height and use `min-height` if needed. Text expands with translation and zoom.
- Pair large type with larger space, small type with tighter groups.
For general spacing and depth, use the visual-polish skill. Here the concern is spacing that serves reading.

## 4. Columns and text blocks

- Single column is the default for reading on screens.
- Multi-column text (`column-width: 20rem; column-gap: 2rem`) works for short items (lists, short notes, footers). Avoid it for long articles because the reader scrolls back up at each column.
- Keep column measure within 30 to 45 characters in a multi-column block.
- A sidebar or side notes: 15 to 25 characters wide is too narrow for sentences. Use only for short labels, or reflow to the main column at narrow widths.
- Full-width text strips: set inner text to a readable measure and centre it. Do not let the strip stretch the lines.
- Text beside images: wrap with a float only if the text column stays above 35 characters. Otherwise stack.
- Align text blocks to the same left edge, or to a deliberate offset (a second indent, 2 to 4rem).
- Use `columns` plus `break-inside: avoid` for lists of short items.

## 5. Alignment across a layout

- Choose one alignment for each text role and stay with it. Left-aligned headings over left-aligned text avoids a zigzag.
- Centred headings over left-aligned paragraphs sit awkwardly. If a heading is centred, keep the lead short and centred too, then switch to left for the long text.
- Centred layouts: limit to marketing sections with a heading, a two-line statement and a button.
- Align the first baseline of sibling text blocks (card headings, columns). **[Modern CSS]** `align-items: first baseline` in grid and flex.
- Align text with icons: icon height equal to cap height or x-height plus a 0.25em gap, centred on the first line, not the block.
- Right-aligned numerals: align decimals, and give the column enough width for the largest value.
- Optical alignment: large headings and quotes have side bearings that look indented. Pull them by `margin-left: -0.05em`. **[Modern CSS]** `hanging-punctuation` for quote marks where supported.

## 6. Responsive type across breakpoints

Principle: adjust a few variables, not every rule. The text system is one set of tokens that scales.

What changes:
| Property | Phone | Tablet | Desktop |
|---|---|---|---|
| Body size | 16 to 18px | 17 to 19px | 17 to 20px |
| Measure | Screen width minus padding (30 to 45 ch) | 50 to 65 ch | 60 to 70 ch |
| Line height | 1.5 | 1.55 | 1.6 |
| Scale ratio | 1.125 to 1.2 | 1.2 to 1.25 | 1.25 to 1.333 |
| Heading size (h1) | 28 to 36px | 36 to 48px | 44 to 64px |
| Side padding | 1rem | 1.5rem | auto, centred |
| Column count | 1 | 1 to 2 | 1 main + 1 aside |

Rules:
- Do not shrink body text on phones. Hold at 16px or more.
- Shrink or steepen headings only. Big headings waste phone space and wrap.
- Reduce the scale ratio on small screens so the heading-to-body step is smaller.
- Increase the measure naturally with the screen up to the cap.
- Design from the smallest width up (mobile-first CSS). Add layout at the point where text needs it (section 10).
- Test the real devices, including landscape and a small phone (320 to 360px wide).
- Check the heading wraps: balanced, no orphan word, no mid-word break (`overflow-wrap: break-word` as a safety).
- Use `rem` and `em` so zoom and user settings scale everything together.

## 7. Fluid sizing with clamp()

`clamp(min, preferred, max)` scales a size smoothly between two limits.

Formula for a size that goes from `min` at viewport `vmin` to `max` at viewport `vmax` (in rem, with 1rem = 16px):
```
slope = (max - min) / (vmax - vmin)
intercept = min - slope * vmin
preferred = intercept(rem) + slope * 100vw
```
Example: 1.75rem at 20rem viewport to 3rem at 80rem viewport.
slope = (3 - 1.75) / (80 - 20) = 0.020833. Intercept = 1.75 - 0.020833 * 20 = 1.333rem.
`font-size: clamp(1.75rem, 1.333rem + 2.083vw, 3rem);`

Rules:
- Always include a rem term in the preferred value, so browser zoom and text-size settings still scale the text. A pure `vw` value ignores zoom and can fail accessibility.
- Keep the max no more than about 2.5 times the min for any text that must scale with zoom. A workable default: it must still double at 200 percent zoom.
- Fluid body text: small range only (1rem to 1.125rem). Fluid headings: wider range.
- Use fluid for sizes and spacing together so proportions hold:
```css
:root {
  --step-0: clamp(1rem, 0.958rem + 0.208vw, 1.125rem);
  --step-1: clamp(1.25rem, 1.167rem + 0.417vw, 1.5rem);
  --step-2: clamp(1.563rem, 1.384rem + 0.895vw, 2.1rem);
  --step-3: clamp(1.95rem, 1.633rem + 1.583vw, 2.9rem);
  --space: clamp(1.25rem, 1.1rem + 0.8vw, 1.75rem);
}
```
(Computed with the formula for a 20rem to 80rem range. Recompute when you change the range.)
- Check the result at 320, 768, 1280 and 1920px. A fluid size that hits max at 1000px and stays there is fine.
- Never let heading size be less than body size plus one step on small screens.
- Do not mix breakpoint jumps and fluid in the same property.
- **[Modern CSS]** `min()` and `max()` give simple caps: `width: min(65ch, 100% - 2rem)`.

## 8. Container-based sizing

- **[Modern CSS]** Container queries let a component style its type by its own width, not the viewport. Use for cards, sidebars and widgets reused in different places.
```css
.card { container-type: inline-size; }
.card h3 { font-size: 1.125rem; }
@container (min-width: 28rem) { .card h3 { font-size: 1.5rem; } }
```
- **[Modern CSS]** `cqi` units size type by the container: `font-size: clamp(1rem, 4cqi, 2rem)`. Always include rem limits.
- Use container queries when the same component appears in a narrow sidebar and a wide main area.
- Use viewport queries for page-level changes (header, page padding, main scale).
- Do not size text to the container only. Keep a rem floor.

## 9. Responsive measure and line height

- Keep the measure cap in `ch` and the page padding in `rem`. `max-width: 65ch; width: 100%; padding-inline: 1rem;`
- On a phone the measure is the screen. If it falls below 30 characters (small screen, large text, or text in narrow cards), reduce side padding, shrink heading sizes, or accept left-aligned text without justification.
- Line height can step down on large text. Use a smaller ratio for headings and let the body stay constant. Use `clamp()` for line height when needed: `line-height: clamp(1.15, 1.1 + 0.2vw, 1.3)`.
- Do not change line height abruptly at breakpoints. A small step (0.05) is fine.
- A long measure on a big screen: increase size a little (up to 20px), raise the leading by 0.05, and still cap the measure.

## 10. Breakpoints driven by text

- Choose breakpoints where the text breaks, not at device widths.
- Method: widen a page slowly from 320px. Mark the width where a line exceeds 75 characters, a heading wraps badly, a table is crushed, or a column gets under 30 characters. Those are your breakpoints.
- Use `em` for media queries (`min-width: 40em`) so user text size is honoured.
- Typical text-driven changes: add a second column when the main column plus a note column can both hold 35+ characters; move a sidebar below content when it falls under about 15rem; increase heading scale when the headline would wrap more than three lines.
- Prefer fewer breakpoints (two or three) and fluid sizing.
- Never hide body text at small widths. Content parity.

## 11. Typographic layout patterns

| Pattern | Layout | Type notes |
|---|---|---|
| Article | Single column 65ch, wide images | Body 18px, lead, pull quotes, captions |
| Documentation | Nav left, text 70ch, TOC right | Sans body, mono code, small caps labels |
| Landing section | Heading, statement, button, centred | Display heading balanced, short lines |
| Card grid | Equal cards, `subgrid` rows | Title 1.125 to 1.25rem, text 0.9375 to 1rem, meta 0.8125 to 0.875rem |
| Data page | Table with sticky header | Tabular nums, 0.875 to 1rem |
| Form | Single column 30 to 40ch | Labels above, 1rem inputs |
| Dashboard | Dense grid | Size floor 13 to 14px, tabular figures |
| Email | Single column 600px | Web-safe stack, 16px+ body |
| Long list | One column with groups | Subheadings, tight list spacing |

## 12. Images, text and overlays

- Text over an image needs contrast: a scrim (gradient from 0.5 to 0 alpha) or a solid panel. Check contrast at the worst region of the image.
- Do not rely on text in images. Real text scales, translates and is searched.
- Place captions at the image edge. Align image edges to the text column or to a deliberate wider column.
- Keep text away from faces and busy areas.
- Use `text-shadow` only as a subtle aid (0 1px 2px with 0.3 alpha), not as the main contrast.
- Responsive images change height. Keep text boxes flexible.

## 13. Zoom, user settings and accessibility

- Support 200 percent zoom and text-only zoom without clipping, overlap or horizontal scroll (for text, 400 percent reflow at 320 CSS px width is a requirement in WCAG).
- Respect the user's default font size. Use rem. Do not set `html { font-size: 62.5% }` unless you convert everything carefully, since it can break user preferences if sized in px later. A safer path: leave `html` alone and use `rem` values like `1.125rem`.
- Do not use fixed heights, `overflow: hidden` on text, or `line-height` in px.
- Allow users to override text spacing: line height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em should not lose content (a common accessibility test). Test with a bookmarklet or style override.
- Contrast: 4.5:1 body, 3:1 large text (at least 24px, or 18.66px bold).
- Dark mode: set `color-scheme` so the browser adjusts defaults; check contrast on both.
- Reduced motion for animated text (see interaction-details).
- Minimum touch target 44px for links in running text lists, with line height and spacing to avoid mis-taps.
- Support `prefers-contrast` and forced colours: do not rely on background colours to separate text.

## 14. Testing matrix

| Check | 320 | 768 | 1280 | 1920 | 200% zoom |
|---|---|---|---|---|---|
| Characters per line in body | | | | | |
| Heading wrap (no widow, no 5+ lines) | | | | | |
| Table legible | | | | | |
| Side padding | | | | | |
| Nav and labels do not wrap oddly | | | | | |
| No horizontal scroll | | | | | |

Run it on the real device or devtools device mode, plus one real phone.

## 15. Worked example

Before:
```css
.wrap { width: 1200px; margin: 0 auto; }
h1 { font-size: 3.5vw; }
p { font-size: 15px; width: 75%; }
@media (max-width: 768px) { p { font-size: 12px; } }
```
Problems: fixed width, 3.5vw ignores zoom and shrinks to tiny on phones, body shrinks on phones, 75 percent of 1200 gives lines near 100 characters.

After:
```css
:root { --step-0: clamp(1rem, 0.958rem + 0.208vw, 1.125rem);
        --step-4: clamp(2rem, 1.5rem + 2.5vw, 3.5rem); }
.wrap { max-width: 65ch; margin-inline: auto; padding-inline: 1rem; }
h1 { font-size: var(--step-4); line-height: 1.1; text-wrap: balance; }
p  { font-size: var(--step-0); line-height: 1.6; }
```
Body never below 16px, measure capped, heading fluid with a rem floor, zoom works.
