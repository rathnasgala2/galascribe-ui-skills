# Reading and how type works

Contents
1. How the eye reads
2. Legibility versus readability
3. What interrupts reading
4. What reading demands of text (rules)
5. Anatomy terms an agent needs
6. Classes of typeface and what each signals
7. Optical sizes
8. Contrast and stroke
9. x-height and apparent size
10. How screens render type
11. Diagnosis table

## 1. How the eye reads

The eye does not glide along a line. It jumps and stops.
- A **saccade** is a fast jump. Vision is suppressed during it. Nothing is read while the eye moves.
- A **fixation** is a stop of roughly a fifth to a quarter of a second. All reading happens here.
- In left-to-right scripts the useful window at a fixation reaches a few letters to the left and about fifteen letters to the right. The eye takes in a chunk, not one letter.
- The eye jumps about seven to nine characters at a time in normal text. Short common words are often skipped.
- Sometimes the eye jumps back to re-read. This is a **regression**. A rise in regressions means the text is hard: unfamiliar words, odd spacing, confusing breaks.
- At the end of a line the eye makes a long return sweep to the start of the next line. It must land on the right line.

What this demands:
- The text must offer predictable chunks. Even letter and word spacing helps. Gaps and rivers make the eye stop in the wrong places.
- The line start must be easy to find. A ragged-right edge with a clean left edge gives a stable landing point.
- The line must not be so long that the return sweep lands on the wrong line, nor so short that the eye makes constant returns.
- Large changes in spacing, size or weight inside a line force extra fixations.

## 2. Word shapes and recognition

Skilled readers recognise whole words and common letter groups, aided by context. The outline of a word (ascenders, descenders, x-height body) is one cue among others. Do not treat shape as the only mechanism. Treat it as a reason to keep text in familiar forms.

Practical consequences:
- Lowercase has more varied outlines than caps. All-caps text is a row of similar rectangles, so long runs read slower.
- Familiar letter forms (the usual single-storey or double-storey `a`, `g`) read faster than invented ones.
- Words set in mixed styles inside a sentence (random bold, random italics) break the chunking.
- Fonts with letters that look alike (rn versus m, cl versus d) cause misreads, especially tight-spaced and small.
- Reading is helped by a stable base rhythm of stems and counters. Quirky spacing breaks it.

More on familiarity, texture, the em box and the typeface-versus-font distinction: `judgment-and-process.md`.

## 3. Legibility versus readability

- **Legibility** is whether a single character or short string can be told apart at a glance. It depends on the letterform: distinct shapes, open counters, adequate size, contrast against the background. Road signs, UI labels, serial numbers and code are legibility problems.
- **Readability** is how comfortably running text is read over time. It depends on the whole setting: size, measure, leading, spacing, alignment, colour, rag, paragraph structure and the reader's situation. Articles and documents are readability problems.

A legible face can be set unreadably (a clear sans at 11px in 100-character lines). A readable page can use a quirky face for a short heading, since a heading is a legibility task.

Decision table:
| The job | Optimise | Check |
|---|---|---|
| Labels, buttons, IDs, codes | Legibility | Ambiguous characters, size, contrast, spacing |
| Long articles, docs | Readability | Measure, leading, size, rag, paragraphs |
| Headlines | Legibility at size, then character | Letterspacing, case, line breaks |
| Data tables | Legibility, alignment | Tabular numerals, rules, spacing |
| Captions and notes | Legibility at small size | x-height, weight, contrast |

## 4. What interrupts reading

List these during review. Each one gives the reader a reason to stop.
1. Lines too long: the return sweep misses.
2. Lines too short: constant returns, choppy phrasing, ugly rag.
3. Leading too tight (lines collide) or too loose (the paragraph falls into stripes).
4. Rivers and gaps from justification without hyphenation.
5. Poor rag: a lone short line, a line that is much longer than its neighbours, repeated stair-steps.
6. Widows and orphans: a single word or fragment on a last line, or a heading stranded at the bottom of a column.
7. Low contrast, or pure black on pure white at large areas that causes glare for some readers.
8. Fonts that change at swap (flash of fallback text, layout shifts).
9. Clutter: too many type styles, random bold, ALL CAPS, coloured text fragments.
10. Reflow: ads, banners or lazy images that push text away mid-read.
11. Unfamiliar words, broken hyphenation, bad line breaks between a number and its unit.
12. Hard-to-tell characters: `O` and `0`, `I`, `l`, `1`.
13. Small, thin text on a dim, glary or low-resolution display.
14. Text over a busy image or gradient.

## 5. Rules for text that follow from reading

- Keep body text in a face designed for reading, set in lowercase, left-aligned, with an even colour.
- Keep a measure of 45 to 75 characters, and match leading to it.
- Make the left edge clean and the right rag calm. Check for one-word last lines.
- Never put long paragraphs in caps, bold or italic. Short runs are fine.
- Use consistent word spacing. Avoid justification without hyphenation.
- Use bold and italic sparingly: one emphasis style per kind of meaning.
- Give a reader a visible entry point: a heading, a lead, a larger first line.
- Break up long sections: subheadings, lists, quotes, captions. Keep paragraphs short enough to see white space between them.
- Keep contrast high but not harsh. A workable default for body text is very dark grey (`#1a1a1a` to `#262626`) on near-white, or the inverse in dark mode, at about 12:1 to 16:1.
- In dark mode raise leading slightly (+0.05 to +0.1) and consider one weight lighter, since light text on dark appears bolder and blooms.

## 6. Anatomy terms an agent needs

Use these to describe and to spot problems.
- **Baseline**: the line letters sit on.
- **x-height**: height of lowercase letters without ascenders or descenders (x, a, e, o). Biggest single driver of apparent size.
- **Cap height**: height of capitals.
- **Ascender**: stroke rising above x-height (b, d, h, k, l). **Descender**: stroke falling below baseline (g, p, q, y).
- **Counter**: enclosed or partly enclosed white space (inside o, e, the bowl of a). Open counters help small sizes.
- **Aperture**: the opening of a partly open counter (c, e, s, a). A narrow aperture closes at small size and blurs.
- **Bowl**: a curved stroke enclosing a counter (b, d, p, o).
- **Stem**: a main vertical stroke. **Stroke**: any line making up a letter. **Crossbar** or **bar**: horizontal stroke (e, A, H, t, f).
- **Serif**: the small foot or finish on strokes. Types: bracketed (smooth join), unbracketed or hairline (sharp join), slab (thick, blocky), wedge.
- **Terminal**: the end of a stroke without a serif (c, a, r, e).
- **Spine**: the central curve of s. **Shoulder**: the arch of n, m, h. **Ear**: the small stroke on g.
- **Single-storey and double-storey**: a with one bowl or two; g with one bowl or two (binocular).
- **Axis** or **stress**: the angle of thick-thin variation. Vertical in modern faces, slanted in old-style faces.
- **Contrast**: the difference between thick and thin strokes.
- **Ligature**: two or more letters joined into one glyph (fi, fl, ff).
- **Italic versus oblique**: a true italic has redrawn letterforms (a becomes single-storey, often cursive influence). An oblique is the roman, slanted. Faux italic is a browser slant of a roman when no italic exists.
- **Small caps**: capitals drawn at x-height weight. Faux small caps (shrunken caps) look too light.
- **Tabular and proportional figures**: tabular digits all share one width, proportional digits have varying widths. **Lining and old-style figures**: lining sit at cap height, old-style vary in height with descenders and ascenders.
- **Kerning**: spacing between a specific pair (AV, To). **Tracking** or **letter-spacing**: spacing applied across a run. **Leading** or **line height**: baseline to baseline.
- **Glyph**: any drawn character. **Glyph set** or **character set**: all glyphs in a font. **Family**: all styles of a design. **Superfamily**: a family that spans several classes (for example a serif, a sans and a mono built to match).
- **Weight, width, slant**: the three common axes of a family.

## 7. Classes of typeface and what each signals

Classification is a tool for talking and pairing. Real faces mix categories, so treat these as tendencies.

| Class | Features | Tends to signal | Good at | Watch for |
|---|---|---|---|---|
| Old-style serif (Garalde, Venetian) | Slanted stress, bracketed serifs, moderate contrast | Warm, literary, classical | Long reading, books, essays | Can feel fussy or dated if heavy |
| Transitional serif | Near vertical stress, sharper serifs | Established, newspaper-like, trustworthy | Articles, news, docs | Mid contrast, can feel stiff |
| Modern or Didone serif | Extreme contrast, hairlines, vertical stress | Fashion, luxury, elegance | Display and big headings | Hairlines fail at small sizes on screens |
| Slab serif | Thick, blocky serifs, lower contrast | Sturdy, friendly, bold, industrial | Headings, UI, signage, screens | Heavy as body text if too blocky |
| Humanist sans | Calligraphic variation, open apertures | Friendly, approachable, readable | UI, body, small text | Can feel casual |
| Grotesque and neo-grotesque sans | Uniform strokes, tight apertures | Neutral, modern, professional | Headings, UI, systems | Letters can look alike at small sizes |
| Geometric sans | Circles, uniform strokes, single-storey a | Clean, modern, designed | Display, brand headings | Poor for long text, confusable letters |
| Rounded sans | Round terminals | Friendly, playful, soft | Kids, consumer apps | Looks juvenile in serious contexts |
| Script and handwriting | Connected or brushed strokes | Personal, expressive, informal | Short accents | Never for body, never caps |
| Monospace | Fixed width per glyph | Technical, code, typewriter | Code, data, terminals | Wide and slow for paragraphs |
| Display and decorative | Unusual forms | Strong personality, era or theme | One large heading | Baggage, no body text, poor language support |
| Blackletter | Dense angular strokes | Gothic, historic, heavy metal, official | Nameplates, one phrase | Hard to read, loaded associations |

Rules:
- Serif versus sans no longer predicts readability on screens. Look at the specific features (x-height, spacing, aperture, weight) instead.
- Use the class to choose tone. Use features to choose fitness.
- Combine classes in pairs, not within a class (see `pairing-typefaces.md`).

## 8. Optical sizes

Letters designed for large sizes are drawn with finer detail, tighter spacing and higher contrast. Letters designed for small sizes have a larger x-height, wider spacing, thicker thin strokes and sturdier serifs. Scaling one drawing across all sizes compromises both ends.

- Separate optical-size cuts are separate files, so each one adds load time. Ship only the cuts a page uses (usually one text cut and one display cut), or use one variable file with an `opsz` axis, and count them in the font budget (`web-fonts-in-practice.md`, section 11).
- If a family offers optical size versions (named Caption, Text, Subhead, Display, or opsz values), use them: small versions at body and caption sizes, display versions at large headings.
- **[Modern CSS]** With a variable font that has an `opsz` axis, `font-optical-sizing: auto` maps the font size to the axis. Do not turn it off without a reason.
- If no optical sizes exist, adjust by hand: add a little positive letter-spacing at small sizes (+0.01em to +0.03em), and remove a little at large sizes (-0.01em to -0.03em).
- Do not use a display cut at body size, or a text cut at 80px (it looks clumsy and loosely spaced).

## 9. Contrast and stroke

- High contrast (thick and thin) gives elegance at large size but the hairlines vanish at small size and on low-resolution screens.
- Low contrast (monoline) is robust at small size and on screens.
- Slab and humanist faces are tolerant. Didones need display sizes.
- Weight: regular weight is 400. Body text sits at 400, sometimes 350 to 450 in variable fonts. Anything below 300 is for large display only.
- Bold at body size closes counters. Check letter pairs in the heaviest weight you plan to use at small size.
- Reverse text (light on dark) looks bolder and spreads. Use one weight lighter or slightly more tracking (+0.01em) for body in dark mode.
- Stroke contrast and colour contrast are different. Do both checks.

## 10. x-height and apparent size

Two fonts at the same `font-size` can look very different in size because x-height differs.
- A large x-height reads big and sturdy at small sizes, saves space on small screens, and needs a little more leading and a slightly shorter measure to avoid a dense look.
- A small x-height looks elegant and spacious, and demands more size to read the same.
- Compare faces by setting them at the same size, then adjust size so x-heights match when you pair or stack fonts.
- **[Modern CSS]** `font-size-adjust: 0.5` (a workable value, or `from-font`) makes fallback fonts match the primary face's x-height ratio. Use it on fallback stacks and mixed-font lines.
- Rule for sizing: set size by x-height and look, not by the number. A 16px body in one face may look like 18px in another.
- When two faces sit on one line (a label and a value, a headline and a button), match x-height, not font-size.

## 11. How screens render type

- Screens are grids of pixels. Fine details (thin serifs, small counters) can fall between pixels and disappear or blur.
- Windows with older font smoothing (GDI) and low-resolution displays render hinted fonts differently. Well-hinted fonts hold their shape. Poorly hinted ones distort. Test on a low-resolution Windows screen when body text matters.
- Modern high-density screens (2x, 3x) show fine details well. Do not design only for them.
- Anti-aliasing styles differ: grayscale, subpixel (LCD), and the system's own text rendering. The same file can look heavier on macOS than on Windows.
- Very light weights thin out on a low-density screen. Very small sizes (under 12px) blur.
- Text on moving, scaled or transformed elements can shift rendering. Avoid fractional transforms on text blocks.
- Font smoothing: `-webkit-font-smoothing: antialiased` makes light-on-dark text thinner on macOS. Use only if dark mode text looks too heavy. Do not apply it to dark-on-light text.
- **[Modern CSS]** `text-rendering: optimizeLegibility` turns on kerning and ligatures in older engines. Modern browsers already kern. Use it on headings, not on huge blocks of body text (performance).
- Always test on: a phone, a standard laptop, a low-resolution external monitor, and at least once on a Windows machine.

## 12. Diagnosis table

| Symptom | Likely cause | Fix |
|---|---|---|
| Text feels dense and tiring | Small x-height with tight leading, or long measure | Raise size and leading, cut measure |
| Text feels loose and falls apart | Leading too loose, measure too short, or oversized font | Reduce leading to 1.4 to 1.5, widen column |
| Hairlines disappear | High-contrast face at small size | Use a sturdier face or an optical size for text |
| Lowercase letters merge | Tight spacing, narrow apertures | Add letter-spacing +0.01em, pick an open face |
| Eye loses the next line | Long measure with low leading | Cut to 65ch, raise leading |
| Odd gaps in lines | Justification without hyphenation | Align left or turn on hyphens with `lang` |
| Page feels shouty | All-caps, too much bold, too many sizes | Reduce caps, bold and sizes |
| Fonts look different on Windows | Hinting and smoothing | Test, adjust weight, pick a hinted face |
| Dark mode text looks heavy | Light on dark halation | Lower weight, increase leading, reduce brightness slightly |

Before and after example (leading and measure):
```css
/* before: dense, long lines */
article { width: 100%; font: 15px/1.3 "Georgia", serif; }
/* after: calm, sized for reading */
article { max-width: 65ch; margin-inline: auto; font: 1.125rem/1.6 "Georgia", serif; }
```
