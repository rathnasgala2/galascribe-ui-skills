# Text inside layouts

The layout-level decisions about text: sizes, line length, line height, alignment, spacing of letters, links and numbers. Font pairing, loading and licences belong to web-typography.

Contents
1. Type scale by hand
2. Pixels or rem
3. Font choice heuristics
4. Line length
5. Line height
6. Alignment
7. Baseline alignment
8. Letter spacing
9. Links
10. Numbers and tables
11. Text colour and weight
12. Long text and prose blocks
13. Worked example
14. Review table
15. Edge cases and trade-offs

## 1. Type scale by hand

Rule: Pick sizes from a short hand-made list. Do not generate one from a ratio.

Reason: A modular ratio (1.25 or 1.5) creates fractional sizes with too few steps at the small end and too many at the big end. In UI you need many small and medium sizes, and a few big.

Workable default (px): 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72.

Use:
| Size | Use |
|---|---|
| 12 | Meta, badges, small caps labels |
| 14 | Secondary text, table cells, buttons in dense UI |
| 16 | Body text, inputs |
| 18 to 20 | Lead paragraph, card titles |
| 24 | Section heading |
| 30 to 36 | Page heading |
| 48 to 72 | Hero headline |

Rules:
- Body text is not smaller than 16px on a phone (also stops iOS zooming into inputs under 16px).
- Use at most six sizes per screen.
- Two sizes that differ by one step should also differ in weight or colour, otherwise they look like a mistake.
- If a design needs 15px, choose 14 or 16.

## 2. Pixels or rem

Use `rem` for font sizes so user preferences apply. Define the scale once (see process-and-systems.md). Do not use `em` for the scale because nesting compounds. Keep line-height unitless.

## 3. Font choice heuristics

Use these when you do not have a brand font. Pairing and loading detail lives in web-typography.

1. Use a neutral sans-serif for UI. System fonts are a good default: `font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
2. Prefer a family with at least five weights. A family with only regular and bold gives you no middle step.
3. Prefer a typeface designed for screens: large x-height, open counters, clear distinction between I, l and 1.
3b. Match the face to the size. Text at 16px and below does best in a face with a tall x-height (tall lowercase letters) and loose spacing. Large headings do best in a face with a shorter x-height and tighter spacing. One family may ship both cuts (a text cut and a display cut); use each at its size. If you have only the text cut, tighten large headings with negative letter spacing (section 8).
4. Avoid condensed or tightly spaced faces for body copy. Use them only for short headings.
5. Be careful with a face that has strong personality for UI labels, tables and forms. Use it for headings only.
6. When unsure, sort a font library by popularity and pick from the top. Popular faces are popular because they work. Test your own text, because specimens use ideal words.
7. Serifs can suit headlines and long reading. Keep UI controls in sans.
8. Use one family, or two at most.
9. Test with numbers, long names and capitals, because those break first.
10. A heading font may use a lighter weight at a bigger size and a heavier weight at small sizes. Weights do not need to be identical at all sizes.

## 4. Line length

Rule: Keep paragraphs between 45 and 75 characters per line, with 60 to 65 as a good centre.

Reason: Long lines make the eye lose its place when returning to the next line. Short lines break the reading rhythm.

How to apply:
```css
.prose { max-width: 65ch; }   /* about 20 to 35em depending on font */
```
- Even when the container is wide, cap the paragraph. Leave other content wider (images, code, tables).
- In a card with 300px width, reduce font size or padding rather than force a long line.
- Narrow columns with justified text produce gaps. Keep left aligned.
- If the layout needs a wide container, add a second column (table of contents, meta) rather than stretching text.
- On mobile, a 16px font on a 360px screen with 16px padding gives about 40 to 45 characters. That is acceptable.

## 5. Line height

Rule: Line height is proportional to the text, not constant. Wider lines need taller line height. Larger text needs a smaller ratio.

Defaults:
| Text | Line height |
|---|---|
| Body 14 to 16px, 60 to 75 characters | 1.5 to 1.6 |
| Body in a wide column (more than 75 characters) | 1.7 to 2 |
| Body in a narrow column (under 45 characters) | 1.4 |
| Lead 18 to 20px | 1.5 |
| Heading 24 to 36px | 1.25 to 1.3 |
| Display 48px and above | 1 to 1.15 |
| Single line UI (button, badge, input) | 1 to 1.25 with padding |

Reason: Wide lines need more gap to guide the eye to the next line. Large text has large natural gaps already, so a ratio of 1.5 on 60px would look loose.

Never use a fixed pixel line height across sizes. Use unitless values.

## 6. Alignment

- Left-align text in a left-to-right language by default.
- Centre text only for short blocks: headlines, a single sentence under a title, and card text of one or two lines. Centred paragraphs of three or more lines are hard to read because each line starts in a different place.
- If a centred heading wraps to a second line, rebalance with `text-wrap: balance`.
- Right-align numbers in tables (section 10).
- Justified text only with hyphenation (`hyphens: auto`) and a wide enough column, otherwise rivers appear. Prefer left aligned in UI.
- When you centre an icon, heading and paragraph in one card, ensure the paragraph is short.

## 7. Baseline alignment

Rule: When two pieces of text of different size share a row, align their baselines, not their centres.

Reason: Centring a big title and small meta text leaves the small text floating above the line the big text sits on. It looks off.

```css
.row { display:flex; align-items: baseline; gap: .75rem; }
```
Where an icon or button sits in the row, use `align-items: center` for those parts and put the text in an inner baseline row.

Common cases: heading with an "Edit" link, price with a "/ month" suffix, a list item with name and timestamp, a title next to a badge.

## 8. Letter spacing

- Normal text: leave at zero.
- Large headings (36px and above): tighten slightly, `letter-spacing: -0.01em` to `-0.03em`. The shapes at display size look loosely spaced.
- Small all-caps text: widen, `letter-spacing: 0.05em` to `0.1em`, because capitals are tightly spaced and need air.
- A heading set in a font drawn for small sizes can take about `-0.05em` at large sizes. A font drawn for display (condensed or headline cuts) is already tight: leave it, or widen it slightly.
- Do not letter-space lowercase body text.
- Do not set text in all caps for more than a few words. It is slow to read.
- Use `text-transform: uppercase` in CSS rather than typing in capitals, so screen readers read it as written.

## 9. Links

Rule: Style links so people can find them, but not every link needs the same style.

Decision table:
| Link type | Style |
|---|---|
| Link inside prose | Colour distinct from text, underline, or both |
| Nav link | No colour, use weight or position, active state darker |
| Table row action | Colour or underline on hover only, with a visible hover state |
| Primary call to action | Button, not a text link |
| Link in a list of many links (footer) | Plain text, underline on hover |
| Secondary action "Learn more" | Brand colour, weight 600, arrow icon |

Rules:
- In a page of many links, colouring all of them turns the page blue. Where the context shows that an item is a link (a nav bar, a card that is clickable, a button group), keep it quiet.
- Make link style heavier or darker rather than a new colour when the page already has many colours.
- For link underline, set `text-underline-offset: .2em; text-decoration-thickness: 1px`.
- Show a visible hover and focus state for every link.
- Visited colours are not needed for UI links.

## 10. Numbers and tables

Rule: Right-align numbers and use tabular figures, so digits and decimals line up.

```css
td.num { text-align:right; font-variant-numeric: tabular-nums; }
```
- Same number of decimal places in a column.
- Align the header over the numbers, also to the right.
- Left-align text columns and their headers.
- Put units in the header, not in every cell: "Revenue (USD)".
- Use a thousands separator for numbers over four digits.
- For a column of mixed widths, give the column a fixed width, so numbers do not jitter on update.
- Use tabular numbers in counters, timers and prices that change.

## 11. Text colour and weight

- Do not use pure black on white for large amounts of text. Use a near-black (for example `#111827` or `#1f2937`).
- Do not use opacity on text to get grey. Opacity on a coloured background gives a colour that you cannot control and overlapping layers show through. Pick a real colour.
- Do not use light grey for body text. Body text sits at 7:1 or higher when you can afford it, and never below 4.5:1.
- On a coloured background, use a tint of that background hue (see colour.md), not grey.
- Use weight 600 for emphasis. Weight 700 and above on small text clogs counters.
- Thin weights (300 and below) only at 24px or larger and on high contrast.

## 12. Long text and prose blocks

Spacing:
- Paragraph gap: 1em (equal to one line) or `margin-top: 1.25em`.
- Heading in prose: space above 2 times the space below.
- List items: 0.5em gap.
- Block quote: indent 1.5em, or a 4px left accent border, plus a lighter colour.
- Code blocks: a tinted background, 14px text, 16px padding, horizontal scroll.

## 13. Worked example

Before:
```css
.article { width:100%; font-size:14px; line-height:20px; text-align:center; color:#000; }
.article h1 { font-size:34px; line-height:34px; letter-spacing:2px; }
```
After:
```css
.article { max-width:65ch; margin-inline:auto; font-size:1rem; line-height:1.6; color:#1f2937; }
.article h1 { font-size:2.25rem; line-height:1.15; letter-spacing:-.02em; color:#111827; text-wrap:balance; }
.article h2 { margin-top:2.5rem; margin-bottom:.75rem; font-size:1.5rem; line-height:1.3; }
```

## 14. Review table

| Check | Fail looks like |
|---|---|
| Sizes on the scale | 15px, 17px, 19px |
| Line length 45 to 75 | 140 characters per line |
| Line height proportional | Heading with 1.6 line height, or body with 1.1 |
| Left-aligned paragraphs | A centred five-line paragraph |
| Baseline-aligned row | Small meta floating above a large heading |
| Large heading tightened | Loose 60px headline |
| Caps letter-spaced | Tight small caps |
| Numbers right-aligned | Ragged price column |
| Links findable | Underlined and coloured everywhere, or invisible in prose |

## 15. Edge cases and trade-offs

- Long German or Finnish words need `hyphens: auto` and `overflow-wrap: anywhere` in narrow cards.
- Small caps and numbers may appear in a font that lacks tabular figures. Test the font or choose another.
- On very large screens, scale type with `clamp()` but keep a hard max, otherwise the reading line grows.
- Dark backgrounds make text look bolder. Lower body weight one step (500 to 400) or increase line height slightly.
- Accessibility: allow user zoom, never disable it. Test at 200 percent.

Related skills: font pairing, loading and licensing in web-typography; scannable structure in usability-review.
