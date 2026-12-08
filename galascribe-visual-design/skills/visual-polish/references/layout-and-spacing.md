# Layout and spacing

How to space, size and arrange things so a layout looks calm and intentional.

Contents
1. Start with too much white space
2. The spacing and sizing scale
3. Proximity: group with space
4. Avoid ambiguous spacing
5. You do not have to fill the screen
6. Grids are overrated
7. Relative sizing does not scale
8. Responsive: shrink thoughtfully
9. Dense versus roomy UIs
10. Alignment and rhythm
11. Layout recipes
12. Review table
13. Edge cases and trade-offs

## 1. Start with too much white space

Rule: Add more space than looks necessary, then remove it until the grouping reads right.

Reason: Starting dense, you rarely add enough. Starting loose, you only trim. Most amateur UIs are cramped. White space is cheap and makes a page look considered.

How to apply:
1. Set padding in cards and sections one or two steps above what you would choose by instinct (24px or 32px in a card, 64px to 96px between page sections).
2. Remove space step by step. Stop when groups still read as groups.
3. Adjust the page rhythm: bigger gaps between sections, medium inside sections, small inside items.

Workable starting values: card padding 24px, gap between cards 24px, between form fields 20px, between sections 64px, page side padding 16px on mobile and 32px on desktop.

## 2. The spacing and sizing scale

Use a fixed list of values for margin, padding, gap, width and height.

Workable default (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 640, 768.

Rules:
- Steps are close at the small end and far apart at the large end. Large values must differ visibly from their neighbours.
- If a value is not on the list, use a neighbour. If nothing fits, change the layout, not the number.
- Use the same scale for horizontal and vertical.
- Buttons and inputs: horizontal padding about twice the vertical. Example: 8px 16px or 12px 24px.
- Keep the scale in CSS variables or a utility class set so that arbitrary values are hard to type.

## 3. Proximity: group with space

Rule: Things that belong together sit closer than things that do not. The space between groups must be clearly larger than the space within them.

Ratios to use: between-group space at least twice the within-group space. A workable pairing is 8px within, 24 to 32px between.

Check in a form:
- Label to its input: 6 to 8px.
- Input to next label: 20 to 24px.
- Between form sections: 40 to 48px, with a heading.

Check in a list of cards: gap between cards equals or exceeds padding inside a card, or the cards merge visually.

## 4. Avoid ambiguous spacing

Rule: Never leave a label, caption or heading equally close to two things.

Reason: When the gap above and below a label is the same, the reader cannot tell which element it belongs to.

How to apply:
- Section heading: small gap below (8 to 12px), large gap above (40 to 64px).
- Form label: 4 to 8px above its input, 20+ px below the previous input.
- Caption under an image: 8px from the image, 24px+ from the next block.
- Bullet or list items: item gap smaller than the gap between list and paragraph around it.
- Lists whose items wrap to several lines: make the gap between items larger than the gap between lines inside an item (for example line height 1.5 and an item gap of 0.75em or more), otherwise the items run together as one paragraph.
- Card title and body: title belongs to body, so gap smaller than the card's outer padding.
- Side-by-side groups: column gap larger than within-column gap.

Before:
```css
label { display:block; margin:16px 0; }
```
After:
```css
label { display:block; margin:24px 0 6px; }
label:first-child { margin-top:0; }
```

## 5. You do not have to fill the screen

Rule: Give each element the width it needs. Leave the rest empty.

Reason: A form stretched to 1200px has fields so wide that the eye must travel far. Short content in a wide box looks lost.

Values:
- Login or sign-up card: 360 to 440px.
- Single-column form: 480 to 640px.
- Reading column (article, doc): 640 to 720px, or `65ch`.
- Settings panel: 640 to 768px.
- Data table: as wide as needed, scroll on overflow.
- Page container: 1024 to 1280px for apps, 1100 to 1200px for marketing.

Techniques for a wide screen with narrow content:
- Centre the narrow column with `margin-inline:auto`.
- Split into two columns: a short description on the left (about 280px) and the form on the right (about 560px).
- Put the narrow card on a tinted page background so empty space looks planned.
- Use a max-width on the container and let the rest be margin.

```css
.form-card { width:100%; max-width:32rem; margin-inline:auto; }
.page { max-width:72rem; margin-inline:auto; padding-inline:var(--s-4); }
```

## 6. Grids are overrated

Rule: Do not apply a 12-column grid to everything. Give fixed width to things with a natural width, and let one thing flex.

Reason: A sidebar does not become 25 percent of the page on a bigger screen. It is a 240 to 280px column whose content fits. Percentage widths grow it past what it needs, and shrink it until text wraps.

How to apply:
- Sidebar: `width: 16rem` (256px), not `25%`.
- Main: `flex: 1; min-width: 0`.
- Card in a list: `flex: 1 1 18rem` with a max-width, not a fixed number of columns.
- Use `grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr))` for galleries.
- Narrow screens: drop the sidebar to the top or an off-canvas panel. Do not shrink it to 80px.
- Use a grid system only when content truly divides evenly, such as a card gallery or a complex page of same-size panels.

## 7. Relative sizing does not scale

Rule: Components do not scale by one ratio. Do not define everything in `em` and then change the base size to get a "large" variant.

Reason: A large button should not have exactly twice the padding of a small one. Big elements drop more detail. Small elements need extra relative padding.

How to apply:
- Define each size variant by hand: font size, padding, height, radius.
- Small button: 13px text, padding 6px 12px. Default: 14px, 8px 16px. Large: 16px, 12px 24px.
- Set the heading scale with larger jumps at the top. Do not apply 1.25 times at every level.
- Icons next to text: pick the icon size from the icon grid (16, 20, 24), not as a percentage of font size.
- Padding that must stay fixed when a font size changes is written in `rem` or `px`, not `em`. `padding: .5em 1em` shrinks with the font and collapses in a small badge; `padding: .5rem 1rem` does not.
- Font sizes in `rem`, spacing in `rem` or `px`. Use `em` only for things that must follow the local font size (icon margin next to a label).

## 8. Responsive: shrink thoughtfully

Rule: Large things shrink more, small things barely shrink.

Table:

| Element | Desktop | Phone |
|---|---|---|
| Hero heading | 56 to 72px | 36 to 40px |
| Section heading | 32 to 36px | 24 to 28px |
| Body text | 16px | 16px |
| Button label | 14 to 16px | 14 to 16px |
| Section padding | 96px | 48 to 64px |
| Card padding | 32px | 16 to 20px |
| Tap target height | 36 to 40px | 44px |

Rules:
- Design the narrow layout first, then widen. Fix issues on a phone before placing three columns.
- Breakpoints: only where the layout breaks, not at device widths. Often three are enough.
- Test 320, 375, 768, 1024, 1440.
- Use `clamp()` for fluid headings: `font-size: clamp(2rem, 1.2rem + 3vw, 4rem)`.

## 9. Dense versus roomy UIs

Rule: Choose density by the task and the audience, then keep it consistent.

| Product type | Density | Row height | Text size | Padding unit |
|---|---|---|---|---|
| Data admin, spreadsheets, trading | Dense | 32 to 40px | 13 to 14px | 4 to 8px |
| Standard SaaS app | Medium | 44 to 56px | 14 to 16px | 8 to 16px |
| Marketing, onboarding, consumer | Roomy | 56 to 80px | 16 to 18px | 16 to 32px |

Rules:
- Dense does not mean cramped: keep group gaps larger than item gaps, and use grey, not borders, to separate.
- Roomy does not mean empty: keep content in a short line length and group it.
- Do not mix densities inside one screen. A roomy header over a dense table feels like two products.
- Offer a density toggle only when users do large amounts of scanning.

## 10. Alignment and rhythm

- Align to a few vertical edges. Left-align text, labels and inputs in one column.
- Align on baselines for mixed sizes on one row: `align-items: baseline`.
- Use equal outer padding on all four sides of a card, unless a header or footer changes it.
- Keep icons the same visual size inside a list, so rows have equal height.
- Vertical rhythm: repeated blocks use the same gap. A random gap reads as an error.
- Do not centre-align long text. Centre only short headings and one- or two-line blurbs.

## 11. Layout recipes

Form row:
```css
.field { display:grid; gap:.375rem; }
.field + .field { margin-top:1.25rem; }
.field label { font-size:.875rem; font-weight:600; color:#374151; }
.field small { color:#6b7280; font-size:.8125rem; }
```

Two-column settings section (description left, controls right):
```css
.section { display:grid; grid-template-columns: minmax(0,18rem) minmax(0,36rem); gap:3rem; padding-block:3rem; }
@media (max-width: 48rem) { .section { grid-template-columns: 1fr; gap:1.5rem; } }
```

Page shell with fixed sidebar:
```css
.shell { display:flex; min-height:100vh; }
.shell > aside { flex:0 0 16rem; }
.shell > main { flex:1; min-width:0; padding:2rem; }
```

Card list: gap 16px, padding 24px, radius 8 to 12px, one shadow or border.

## 12. Review table

| Check | Fail looks like |
|---|---|
| Between-group space at least 2x within-group | Everything evenly spaced |
| Headings closer to their content than to previous block | Heading floating midway |
| Widths match content | Short form across a 1400px screen |
| Fixed width for sidebar | Sidebar is 20% and wraps at small sizes |
| Values on scale | 13px, 17px, 22px paddings |
| Phone padding reduced | 96px section padding on a phone |
| Density consistent | Tight table under a sparse header |

## 13. Edge cases and trade-offs

- Content that must be wide (tables, code, charts): do not shrink it into a narrow column. Allow horizontal scroll inside the container, and keep the page width unchanged.
- A very wide screen with a narrow centred column can feel empty. Use a tinted background or put a secondary column (summary, preview) beside it.
- If you cut spacing for a "more content above the fold" goal, cut padding inside groups, not between groups.
- Fixed pixel widths break in translations that run long. Use min-width and let labels wrap, or allow 30 percent extra space.
- RTL languages: use `margin-inline` and `padding-inline` so spacing flips.

Related skills: scannable page structure in usability-review; platform spacing metrics in apple-platform-ui.
