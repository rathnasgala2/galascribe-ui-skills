# Text elements and typographic details

Contents
1. Alignment and rag
2. Hyphenation and justification on the web
3. Paragraphs
4. Lists
5. Quotes and pull quotes
6. Captions and notes
7. Tables and numerals
8. Small caps and caps
9. Emphasis
10. Punctuation and special characters
11. Ligatures, kerning and spacing
12. Widows, orphans and breaks
13. Links, code and forms
14. Quick reference table

## 1. Alignment and rag

- Default to left-aligned (start-aligned) text. In CSS use `text-align: start` so right-to-left languages work.
- Centred text works for short lines only (a heading, a caption of two lines, a quote of three). Never centre a paragraph of more than three or four lines, since the line start is hard to find.
- Right-aligned text works for numbers in columns and for a short label beside a left-aligned one.
- Rag is the shape of the unaligned edge. Aim for a calm rag:
  - No very short lines mid paragraph.
  - No single long line that sticks out.
  - No stair-step (three or more lines getting steadily longer or shorter).
  - No repeated pattern that makes a shape (a bay or a bulge).
  - The last line should be at least a third of the measure.
- **[Modern CSS]** `text-wrap: pretty` asks the browser to avoid short last lines and bad rag in paragraphs. `text-wrap: balance` evens line lengths in short blocks (headings, captions, quotes, up to about six lines). Neither replaces judgement. Check results visually.
- For control: `<wbr>` for allowed break points in long strings; `&nbsp;` or `white-space: nowrap` to keep pairs together; `overflow-wrap: anywhere` for URLs; `word-break: break-word` as a last resort.
- Do not hand-insert `<br>` into paragraphs to fix rag. It breaks at other widths.
- Rag changes with the measure. Check at three widths.
- Match alignment to the grid. A left edge shared by headings, paragraphs and lists reads as order.

## 2. Hyphenation and justification on the web

Justified text spreads word gaps to fill the line. On the web, browsers are weaker at this than a page-layout program, so rivers and loose lines appear.

Rules:
- Default: left-aligned, no hyphenation, in short and medium measures.
- Hyphenation helps only in narrow columns, justified text, and German or other long-word languages.
- To use hyphenation: set `lang` on `<html>` (and on any element in another language), then `hyphens: auto;`. Without `lang` it does nothing.
- Fine-tune: `hyphenate-limit-chars: 6 3 3` (word at least 6 characters, at least 3 before and after the break) is a workable default. **[Modern CSS]** Support varies. `hyphenate-limit-lines` and `hyphenate-limit-last` are not widely supported, so do not rely on them.
- Add soft hyphens (`&shy;`) in known long words in narrow contexts such as headings, table cells, and buttons.
- Never hyphenate headings, links to be copied, product names, code or numbers.
- Justification: use `text-align: justify` only with all of: hyphens on, a measure of 55 characters or more, a body size 16px or more, and a visual check at each breakpoint. Turn off justification on narrow screens: `@media (max-width: 40rem) { p { text-align: start; hyphens: auto; } }`.
- **[Modern CSS]** `text-justify: inter-word` is a hint, not a fix.
- Check for rivers: blur the page. White streaks running down through a paragraph mean trouble.
- Check word spacing: a gap wider than about twice normal looks like a hole.
- Left-aligned with auto hyphens at a narrow measure can look better than justified.

Before and after:
```css
/* before: justified, no hyphens, narrow column */
.card p { text-align: justify; width: 18rem; }
/* after */
.card p { text-align: start; hyphens: manual; max-width: 40ch; }
```

## 3. Paragraphs

- Separate paragraphs by either space or first-line indent, not both. Web default: space (one line, or 0.75 to 1em).
- If indenting (editorial voice): indent 1em to 1.5em, no space between paragraphs, no indent on the first paragraph after a heading. CSS: `p + p { text-indent: 1.25em; margin: 0; }`.
- Keep paragraphs short on screens: three to five lines for narrow screens, up to eight lines for desktop essays. Break at idea changes.
- A lead (standfirst) paragraph can be larger (step 1), a lighter colour, and a shorter measure.
- A drop cap or initial: use only on long essays with a serif. Use `initial-letter: 3` **[Modern CSS]** where supported, with a float fallback. Keep one per article.
- A first-line style (small caps on the first words) can mark a section start. `p::first-line { font-variant-caps: small-caps; }` is optional and needs real small caps.
- Do not centre or justify a paragraph just because the layout is centred.
- Space between paragraphs equal to the line height (1 unit) is stable. Half unit is tight but fine for dense docs.
- A line of non-breaking space before a unit keeps number and unit together: `10&nbsp;km`.

## 4. Lists

- Use real `<ul>`, `<ol>`, `<dl>` elements. Style, do not fake.
- Spacing: items closer to each other than paragraphs. A workable default: 0.25em to 0.5em between items. More if items are multi-line (0.5em to 0.75em).
- Indent: bullets hang in the margin, text wraps under text, not under the bullet. Use `list-style-position: outside` and `padding-inline-start: 1.25em` to 1.5em.
- Custom marker: `li::marker { color: var(--accent); font-size: 0.9em; }`. Keep the marker small and quiet.
- Numbers in ordered lists: tabular numerals so the dots align. `ol { font-variant-numeric: tabular-nums; }`.
- Nesting: reduce the size slightly or change the marker, not both. Limit to two levels.
- Do not bullet a single item. Do not use a list for a sentence.
- Parallel wording: each item starts with the same kind of word.
- Long lists: group with subheadings or use columns on wide screens only.
- Description lists: term in medium weight or colour, definition regular, with a clear gap between pairs.
- Inline comma lists stay in the paragraph. Use a list for items longer than a few words or more than four items.

```css
.prose ul, .prose ol { padding-inline-start: 1.4em; }
.prose li + li { margin-block-start: 0.4em; }
.prose li::marker { color: #6b7280; }
.prose ol { font-variant-numeric: tabular-nums; }
```

## 5. Quotes and pull quotes

Inline quotes: use typographic quotes. `"` and `'` as straight characters are wrong. Use `“ ”` (U+201C, U+201D) and `‘ ’` (U+2018, U+2019). The apostrophe is the right single quote (U+2019). Inch and foot marks are the only use of the straight ones (or the prime ′ ″).
- CSS `q { quotes: "“" "”" "‘" "’"; }` sets nested quotes by language. Use `lang` to get the correct set. French uses « » with thin spaces, German uses „ “.
- Punctuation order follows the language style. Be consistent.

Block quotes:
- Use `<blockquote>` with `<cite>` for the source. Style: italic or a larger step, an indent or a left rule, a colour shift. One or two of these, not all.
- Keep the quote's measure the same as or a little shorter than body.
- Attribution: smaller step, sans or small caps, preceded by an em dash or on a new line.
- Hanging punctuation: let the opening quote hang outside the column so the text edge stays aligned. **[Modern CSS]** `hanging-punctuation: first` works in Safari only. Fallback: `text-indent: -0.4em` on the first line, tested.

Pull quotes:
- A pull quote repeats a line already in the text. Use for scanning and rhythm, not for new information.
- Size: 1.25 to 2 times body. Weight or italic to separate. Use a display face if it is the one display moment.
- Put it between sections, not breaking a sentence. `aria-hidden="true"` on the copy, or mark it `<aside>`, so screen readers do not read it twice.
- Do not use more than one per long article section.

## 6. Captions and notes

- Use `<figure>` and `<figcaption>`.
- Size: one step below body (0.875rem). Colour: muted but at least 4.5:1.
- Line height: 1.35 to 1.45. Measure: no wider than the image or the column.
- Placement: under the image, left aligned with the image edge. Put sources and credits in the same caption or a smaller line.
- Caption content: say what the image shows and why it matters. Keep to one or two lines.
- Footnotes and sidenotes: small size, numbered with superscript (use real `<sup>` or `font-variant-position: super` **[Modern CSS]**, since fake superscripts shift line height). Sidenotes on wide screens, inline or end notes on small ones.
- Meta text (dates, bylines, tags): smaller, muted, with consistent separators (a middle dot with spaces, or a line break). Keep it a different role from captions only if the visual treatment differs.
- Labels above form fields are not captions. Treat as UI labels.

## 7. Tables and numerals

Table type:
- Use `font-variant-numeric: tabular-nums` on numeric cells. Add `lining-nums` if the face defaults to old-style.
- Right-align numbers, or align on the decimal point (use equal decimals). Left-align text. Align header with its column.
- Column headers: smaller, medium weight, optional small caps or caps with tracking. Units go in the header, not in each cell: "Price (EUR)".
- Row separation: thin rules or alternate shading, not both. Light rule colour. No vertical rules unless needed.
- Row height: line height 1.3 to 1.4 plus padding 0.5em to 0.75em, so rows are easy to track.
- Size: 0.875rem to 1rem for readable tables. Do not go below 0.8125rem.
- Zero: use a slashed or dotted zero in data and code tables if the face has it. `font-variant-numeric: slashed-zero`.
- Negative numbers: use the true minus sign (U+2212). Not a hyphen. Add parentheses only if the context is accounting.
- Responsive: let wide tables scroll inside a wrapper (`overflow-x: auto`) with the first column sticky, or reshape rows to cards. Do not shrink type.
- Totals: slightly stronger weight, a top rule.
- Sort and alignment: do not centre numbers.

Numeral choices:
| Context | Choose |
|---|---|
| Table, price, stats | Tabular lining |
| Running prose in serif | Proportional old-style (if available) |
| Headings, all-caps text | Lining |
| Code, IDs | Slashed zero |
| Dates, phone numbers | Tabular lining |
| Fractions | `diagonal-fractions` or real fraction glyphs |
| Footnote marks, ordinal | Superscript feature, not shrunken text |
| Counters, timers that update | Tabular, or the width jumps |

```css
.price, td.num { font-variant-numeric: tabular-nums lining-nums; text-align: right; }
.prose { font-variant-numeric: oldstyle-nums proportional-nums; }
code, .id { font-variant-numeric: slashed-zero; }
```

## 8. Small caps and caps

- Small caps are drawn capitals at x-height size. Use real small caps via `font-variant-caps: all-small-caps` (or `small-caps`). The face needs the feature. Check by toggling.
- Faux small caps (scaled capitals) are too thin and too tight. Do not use them. If the face has none, skip the feature.
- Use small caps for: abbreviations and acronyms in running text ("NASA", "HTML"), the first line of a section, labels, running headers, and dates with era suffixes.
- Add tracking +0.04em to +0.08em to small caps and caps.
- All-caps text: for short labels and headings only (about 25 characters or fewer). Add +0.05em to +0.1em tracking. Do not use all caps for body text or long headings, since word shapes vanish.
- Use `text-transform: uppercase` only for display styling. Type the content in normal case so screen readers and copy and paste work.
- Capitals in running text: modest acronyms in all caps shout. Small caps or a slight reduction (`font-size: 0.92em`, tracking +0.03em) fixes that.
- Capital-heavy strings in a heading (a product name): add tracking and check kerning.

## 9. Emphasis

- Italic for stress, titles of works, foreign words, and terms being introduced. Use true italics.
- Bold or semibold for strong emphasis, and for UI keywords the reader needs. Avoid bold as a default emphasis: it fractures the text.
- Do not combine bold, italic, caps and underline on one phrase.
- Do not italicise or bold whole paragraphs. Use a different treatment (a block with a rule or tint).
- Within italic text, reverse emphasis by setting the word in roman.
- Colour as emphasis fails for colour-blind readers. Add weight or style.
- Underline is for links. If you underline for emphasis, change the link style.
- Quote marks around words are also emphasis. Do not stack them with italics.

## 10. Punctuation and special characters

| Character | Use | Wrong form | Entity or code point |
|---|---|---|---|
| Opening and closing double quotes | Quotations | " " | `&ldquo;` `&rdquo;` U+201C U+201D |
| Single quotes and apostrophe | Inner quotes, possessives, contractions | ' | `&lsquo;` `&rsquo;` U+2018 U+2019 |
| Hyphen | Compound words, line breaks | - used for ranges | U+2010 or `-` |
| En dash | Ranges (pages 10–20), connections (Paris–London), score | hyphen | `&ndash;` U+2013 |
| Em dash | A break in a sentence (use sparingly) | -- | `&mdash;` U+2014 |
| Minus sign | Negative numbers, subtraction | hyphen | `&minus;` U+2212 |
| Ellipsis | Omission or trailing off | three dots | `&hellip;` U+2026 |
| Multiplication sign | 3 × 4, 1280×720 | letter x | `&times;` U+00D7 |
| Prime and double prime | Feet, inches, minutes | straight quotes | `&prime;` `&Prime;` |
| Non-breaking space | Keep a number and unit, or title and name, together | normal space | `&nbsp;` U+00A0 |
| Narrow no-break space | Thousands separators, French punctuation | | U+202F |
| Bullet and middle dot | Separators in meta text | asterisk | `&bull;` `&middot;` |
| Ampersand | Names (Smith & Jones) | | `&amp;` |
| Copyright and trademark | Legal marks, set small | (c) (tm) | `&copy;` `&trade;` |
| Section, pilcrow | References | | `&sect;` `&para;` |
| Arrow | Direction cues | -> | `&rarr;` |
| Degree | Temperatures | o | `&deg;` |

Rules:
- Spaces around en dash in ranges: none. Spaces around em dash: none in American style, or thin or normal spaces in other styles. Choose one style and keep it.
- Do not type double hyphens for dashes. Many publishing tools convert; check on the page.
- Code samples keep straight quotes. Only prose gets curly quotes.
- A time range: `9:00–17:00` with en dash. A price range: `$10–$20`.
- Keep an ellipsis character as one glyph so it does not break across lines. Space before it only in some styles.
- Dash and quote conversion is a content job. Set it in the CMS or a build step, and check output.
- Do not use the letter l for 1, nor O for 0.
- Typing helpers: on macOS, Option-hyphen gives the en dash, Shift-Option-hyphen the em dash. In content files use the characters, not entities, with UTF-8 and `<meta charset="utf-8">`.
- Spacing around slashes and parentheses: no space inside parentheses. A spaced en dash may replace an em dash in British style.

## 11. Ligatures, kerning and spacing

- Standard ligatures (fi, fl, ff, ffi) are on by default in most browsers. Keep them on in body text. They stop the f's hook from colliding with the i's dot.
- Turn off ligatures (`font-variant-ligatures: none`) in code, in tracked-out text (letter-spacing greater than zero disables them in many browsers, which is correct), and in monospace.
- Discretionary and historical ligatures (`font-variant-ligatures: discretionary-ligatures`) are decoration: use in one large display line only.
- Code ligatures (such as =>) are a taste choice. For code samples where exact characters matter in teaching, turn them off.
- Kerning is on by default. Set `font-kerning: normal` if a framework resets it. Check headings for pairs such as AV, To, Ty, LT, rt. Fix manually with a span and `letter-spacing` only for logo-like display lines.
- Tracking: loosen caps and small text (+0.03em to +0.1em); tighten large display (-0.01em to -0.03em). Do not track lowercase body text, or only very slightly. Tracking lowercase hurts word recognition.
- Word spacing: use the default. If a face has wide spaces, a small `word-spacing: -0.02em` helps.
- Spacing of mixed text and icons: align icon height to cap height or x-height as the context needs, add 0.25em gap.
- **[Modern CSS]** `font-feature-settings` is the low-level switch. Prefer the high-level properties (`font-variant-*`) because they cascade and combine more safely.

## 12. Widows, orphans and breaks

- A widow is a short last line (one or two words) of a paragraph, or a stray last line on a new page or column. An orphan is a first line stranded at the bottom. On screens the main concern is the one-word last line and a heading at the bottom of a column.
- Fixes: `text-wrap: pretty` **[Modern CSS]**, a non-breaking space between the last two words (`word&nbsp;word`), adjusting the measure by a few characters, or editing copy.
- Headings: `text-wrap: balance` and `max-width: 28ch` for headlines.
- Keep: a heading with the next paragraph, a number with its unit, a name with its title, a short phrase that should not split (a date, "Figure 3"), `white-space: nowrap` on a short fragment.
- Print: `break-inside: avoid` on figures and quotes, `break-after: avoid` on headings, `widows: 2; orphans: 2`.
- A one-word last line on small screens is OK. Do not hand-fix at one width. Use rules that work at all widths.
- Do not hard-code breaks. They fail when the font or width changes.

## 13. Links, code and forms

- Links: underline (`text-decoration-thickness: 0.08em; text-underline-offset: 0.15em; text-decoration-skip-ink: auto`). Use colour plus underline. The visited state must be distinguishable if it matters.
- Inline code: monospace at 0.875em to 0.9em, a faint background, padding 0.15em 0.3em. Match x-height to body, so the line does not jump.
- Code blocks: 0.875rem, line height 1.5, tab size 2 or 4, horizontal scroll on overflow, no wrapping unless needed, no ligatures if exact characters matter.
- Form text: input text 16px or more. Labels above the field, 0.875rem, weight 500. Help text one step lower and muted. Error text with colour and an icon or words, not colour alone. Placeholder is not a label.
- Buttons: sentence case or short caps with tracking, weight 500 to 600, `line-height` 1.2 to 1.3 with padding. Do not wrap button text unless needed.
- Keyboard keys and shortcuts: `kbd` styled as small, monospace or sans, with a border.
- Selection and focus: do not remove the focus outline. Style it.

## 14. Quick reference table

| Element | Size | Line height | Notes |
|---|---|---|---|
| Body | 1 to 1.25rem | 1.5 to 1.65 | `max-width: 65ch` |
| Lead | 1.25 to 1.5rem | 1.4 to 1.5 | Short measure |
| List item | body | body | 0.4em gap |
| Block quote | 1.1 to 1.25rem | 1.5 | Italic or rule |
| Pull quote | 1.5 to 2.5rem | 1.2 to 1.3 | `text-wrap: balance` |
| Caption | 0.875rem | 1.4 | Muted, 4.5:1 |
| Table cell | 0.875 to 1rem | 1.35 | Tabular numerals |
| Label (caps) | 0.75rem | 1.2 | Tracking +0.06em |
| Code inline | 0.9em | inherit | Mono |
| Footnote | 0.8125rem | 1.4 | Superscript marker |
