# Evaluating and choosing typefaces

Contents
1. Order of work
2. Start from purpose and tone
3. Build the requirements list
4. Evaluation tests (run each on every candidate)
5. Glyph set and language checks
6. Weights, styles and true italics
7. Numerals
8. Low-resolution and small-size behaviour
9. Family breadth
10. Licence and file weight
11. Workhorse faces
12. Faces with baggage
13. Narrowing a shortlist
14. Scoring sheet
15. Worked example

## 1. Order of work

1. Purpose and content.
2. Requirements (features needed).
3. Long list from a few sources.
4. Cut by requirements, licence and weight.
5. Test the survivors on real content.
6. Pick by tone and fit.
7. Re-test in the whole layout.

Do not start from "what looks nice". Start from what the text has to do. Taste is the last filter, not the first.

## 2. Start from purpose and tone

Write down:
- Who reads, on what device, for how long.
- What the text does: teach, sell, report, entertain, guide through a task.
- Three tone words (for example: calm, precise, warm). Avoid vague ones ("modern", "clean") without a partner word.
- Where it appears: body, UI, display, print, email, video captions.
- What the brand must not sound like.

Rules of thumb:
- Reading-heavy content (docs, essays): a text face with open spacing, sturdy strokes and a comfortable x-height.
- Task-heavy interface: a sturdy sans or a UI face with clear characters, tabular numerals and many weights.
- Editorial feel: a serif with real italics and small caps, paired with a plain sans for UI.
- Technical and data: a neutral sans plus a monospace with clear zero and distinct I, l, 1.
- Heritage, finance, law: a conservative transitional or old-style serif. Avoid decorative faces.
- Consumer, friendly: a humanist or rounded sans with open forms.
Ask what the first impression says before a word is read, then check that it agrees with the words.

## 3. Build the requirements list

Make a table. Tick only what you need. A face that fails a hard requirement is cut at once.

| Requirement | Hard or soft | Notes |
|---|---|---|
| Regular, italic, bold, bold italic | Hard for long-form | True styles, not faux |
| Extra weights (light, medium, semibold) | Soft | Needed for hierarchy without size jumps |
| Tabular lining numerals | Hard for tables, prices | Check feature support |
| Old-style numerals | Soft | For prose |
| Small caps | Soft | For abbreviations |
| Language coverage | Hard | Latin Extended, Cyrillic, Greek, Vietnamese as needed |
| Symbols (arrows, currency, math) | Hard if used | Missing symbols fall back and look wrong |
| Distinct ambiguous characters | Hard for UI, code | I, l, 1, O, 0 |
| Variable axes | Soft | Weight, width, optical size |
| Licence for web, app, embedding | Hard | See section 10 |
| File weight | Hard | See section 10 |

## 4. Evaluation tests

Run all of these on every shortlisted face. Do not skip the first.

### Test A: the real paragraph
Set a real paragraph, a real heading, a list, a table and a form label from the actual content. Use real text, never lorem ipsum, since real words show spacing and letter-pair issues. Render at 16px, 18px and the actual caption size. Read for a full minute. Notice where you slow down.

### Test B: size and distance
Set text at real size on the real device. Hold at normal distance. Compare two faces at the same `font-size`. Note x-height differences. If a face looks small, it has a small x-height. Compare after adjusting size to match x-heights.

### Test C: rhythm and colour
Squint at a paragraph. The texture should look even. Gaps, dark patches or irregular spacing mean spacing or kerning is poor. Check pairs: rn, cl, vv, ll, il, and capitals like AV, To, LT.

### Test D: ambiguous characters
Set `Il1| O0o` and `rn m cl d`. Required distinct: capital I, lowercase l, numeral 1; letter O and zero; lowercase l and a pipe. In code and IDs these must differ.

### Test E: weights at size
Set regular and bold at body size. Bold must separate from regular without clogging counters. Set the lightest weight you plan to use at its smallest planned size.

### Test F: italics and emphasis
Set a sentence with a roman phrase, an italic phrase, a bold phrase. Check that italic has true shapes, matches roman colour and spacing, and has the same x-height.

### Test G: caps and spacing
Set a caps label with letter-spacing +0.05em and without. Set a heading at 48px and at 12px to see how spacing behaves. Check that the face has built-in caps spacing or kerning.

### Test H: numbers
Set a price table, a date, a phone number, a percentage. Check tabular alignment and numeral height. See section 7.

### Test I: browser and platform
Open the test page on macOS, iOS, Android, and one Windows machine with a low-resolution monitor. Look for blurry stems, uneven stroke weight and odd baseline hops.

### Test J: stress test
Use long words, German compound words, names with diacritics, strings of capitals, URLs, emails, code. Check wrap, spacing and glyph coverage.

## 5. Glyph set and language checks

- Open a character map or the font's glyph list. Look for the glyphs you need rather than trusting a marketing page.
- Check for: curly quotes of the target languages (including low and angled quotes), en and em dash, ellipsis, currency signs, arrows, math symbols, multiplication sign, non-breaking space, bullet, section sign, ordinal indicators, fractions, superscripts.
- For a multilingual site: confirm Latin Extended-A and B, Cyrillic, Greek, Vietnamese, as needed. Check combining diacritics and stacked marks for languages that use them.
- Missing glyphs fall back to the next font in the stack and look mismatched. Fix by using a face with full coverage or by loading a second face for that script.
- Do not assume the "basic Latin" subset covers names. Names and places need diacritics.
- Test a string made of every language you promise to support.
- Non-Latin scripts: choose a face designed with the Latin face as a matched pair if possible (same weight, size feel). Otherwise adjust size with `size-adjust` or `font-size-adjust` so they look balanced.

## 6. Weights, styles and true italics

- Faux bold: the browser thickens a regular glyph. Faux italic: the browser slants roman. Both look wrong and spacing is off.
- Check that each weight you use exists as a file or a variable range. List the styles you need and map them to files.
- Prefer a family with at least regular, italic, bold. For hierarchy, a medium or semibold helps, since going from 400 to 700 is blunt.
- Check weight steps: 400, 500, 600, 700 should differ visibly, not by hairs.
- Avoid pairing 300 weights with small sizes.
- Italic must be a real italic or a designed oblique with consistent metrics. In a text face, the italic should match the roman's width and x-height.
- Reveal missing styles during testing by turning synthesis off. **[Modern CSS]** `font-synthesis: none;` blocks faux styles. Use it in QA, and keep it on in production only if every style exists.
- When a font lacks small caps, use none. Do not use `font-variant-caps: small-caps` on a face without them, since the browser fakes them with shrunken capitals that look too light.

## 7. Numerals

Check each of these in the face:
- **Lining tabular** for tables, prices, dashboards. Fixed width so columns align.
- **Lining proportional** for headings and numbers in all-caps contexts.
- **Old-style** for running prose in a serif. They blend with lowercase. Do not use in tables or with all-caps.
- **Slashed or dotted zero** for code and IDs.
- **Fractions and superscripts**, if used.
- Currency, percent and minus sign. Use the true minus (U+2212), not a hyphen, in negative numbers.
CSS to test: `font-variant-numeric: tabular-nums lining-nums;` `oldstyle-nums` `slashed-zero` `diagonal-fractions`. Support depends on the font. If the property does nothing, the face lacks the feature.

## 8. Low-resolution and small-size behaviour

- Check hinting by viewing at 12 to 16px on a standard-resolution Windows laptop. Stems should be even.
- Prefer faces with a generous x-height, open apertures, sturdy strokes and loose default spacing for UI and body.
- Avoid for small sizes: ultra-light weights, high-contrast Didones, tight display cuts, narrow condensed faces.
- If a family offers a text or caption optical size, choose it for body.
- Check at 200 percent zoom and at 70 percent browser zoom. Poor faces fall apart at the second.
- Do not rely on fine weights or hairline serifs in dark mode.

## 9. Family breadth

A family with range lets you build hierarchy within one face.
- Good range: weights from light to black, italics for each, widths (condensed to extended), optical sizes, tabular and old-style numerals, small caps.
- A family with only regular and bold forces you to build hierarchy from size alone.
- A superfamily (serif, sans, mono and others sharing proportions) can solve pairing and often a whole product's typography from one purchase.
- For UI products, favour wide weight range and many numerals. For editorial, favour true italics and small caps.
- A variable font's axes (weight, width, optical size, slant) replace many files. Check the axis ranges before buying.

## 10. Licence and file weight

Licence:
- Read the licence, not the shop page. Check: web embedding (page views or domain limits), app embedding, PDFs, email, social, video, number of users, self-hosting permission, subsetting permission, and whether updates require a new licence.
- Open-licence fonts (such as those under the SIL Open Font License) allow self-hosting, subsetting and use in products. Check the specific licence text.
- Hosted services are convenient but add third-party requests, privacy considerations and dependence. Self-hosting is usually faster and safer.
- Keep the licence file next to the font file in the repo.

File weight:
- A workable default budget: under 100 KB of fonts for the first view, WOFF2, with one or two files above the fold. Allow more for a design-led editorial site.
- Check the actual WOFF2 size after subsetting. A full multi-script file can be several times larger than a Latin subset.
- Count the number of files: each weight and style adds one. A variable font may replace four to ten files, but a variable file with many axes can be larger than a single static file. Compare.
- Drop unused weights. Every font file must earn its place.

## 11. Workhorse faces

A workhorse is a face that works on many jobs without drawing attention. For body and UI default to one of these characteristics and choose a face that fits.
- A system UI stack (San Francisco, Segoe UI, Roboto and so on) needs no font files, matches the platform and is a strong default for tools and dashboards. Use `font-family: system-ui, ...`.
- A humanist sans with a wide weight range and tabular numerals for products.
- A sturdy transitional or old-style text serif with a real italic for long reading.
- A neutral grotesque for interfaces where the type should step back.
- A monospace with a distinct zero and I, l, 1 for code.
Why they work: balanced spacing, wide language support, many weights, tested hinting, and no distracting quirks. Use a workhorse for body and put personality into one display face, if any.
Rule: a safe body face plus one characterful heading face beats two characterful faces.

## 12. Faces with baggage

Some faces carry strong associations that outrun the content.
- Typewriter and handwriting faces used in serious contexts read as casual or comedic.
- Faces tied to famous brands, films or events pull attention to that origin.
- Faces that scream a decade (a retro display) date the product.
- Overused faces reduce distinctiveness. They are still fine for body.
- Comic, brush and novelty faces used in business contexts undermine trust.
- Blackletter, grunge and western styles are strongly coded.
Method: search the face name with its most common use. Look at three real sites using it. Ask what a stranger thinks of when they see it. If the answer conflicts with your tone words, drop it.
Edge case: baggage can be a feature when it is the intent (a bakery in a script face). Use it in one large place, not for body.

## 13. Narrowing a shortlist

1. Start with 10 to 20 candidates from reputable foundries, open-licence libraries and the system stack.
2. Cut on hard requirements (glyphs, styles, licence, weight). Aim for 5.
3. Cut on tone: remove any that fail the tone words or carry baggage. Aim for 3.
4. Run tests A to J. Remove any with a failed test.
5. Put the final 2 or 3 side by side in the real layout, at real size, with the real content.
6. Ask someone who has not seen them which is easier to read and which feels right. Do not explain the choice first.
7. Wait a day, view again with fresh eyes.
8. Decide. Document the choice and the reason in one line.
Rule: do not keep too many candidates. Too many options cause decision fatigue and a mushy compromise.

## 14. Scoring sheet

Score each candidate 0 to 2 per line. Cut anything with a 0 in a hard row.

| Row | Hard | Candidate A | B | C |
|---|---|---|---|---|
| Real paragraph reads well | yes | | | |
| Styles needed exist (true) | yes | | | |
| Glyphs and languages | yes | | | |
| Numerals as needed | if used | | | |
| Ambiguous characters distinct | UI/code | | | |
| Low-resolution test | yes | | | |
| Tone fit | no | | | |
| Family breadth | no | | | |
| Licence ok | yes | | | |
| Weight in budget | yes | | | |
| No baggage | no | | | |

## 15. Worked example

Brief: documentation site for a developer tool, reading on laptops, many tables of numbers and code.
- Tone words: precise, calm, trustworthy.
- Hard needs: tabular numerals, regular, italic, bold, semibold, monospace with slashed zero, Latin Extended.
- Long list: system UI stack, two humanist sans, one neutral grotesque, one text serif, three monospaces.
- Cut by requirements: the serif has no tabular numerals, one sans lacks a semibold. Left: system stack, one humanist sans, one grotesque.
- Test: the grotesque makes I, l, 1 look alike at 14px, so it is cut. The humanist sans has a slashed zero in its mono sibling. Keep it.
- Decision: body in the humanist sans at 1.0625rem, 1.6 line height, headings in the same family at 600, code in the matching mono at 0.9em. One family, one file for each of roman and italic as variable, about 70 KB total.

Wrong way: pick a trending display face for headings and a different trending sans for body, because they look good on a landing mockup. The tables then drift, the italics are faux, and the page loads 400 KB of font.
