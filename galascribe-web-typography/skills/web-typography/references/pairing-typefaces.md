# Pairing typefaces

Contents
1. The principle: contrast, not conflict
2. When not to pair
3. Ways to pair (decision table)
4. Shared structure: what to match
5. Superfamilies
6. Same designer or same era
7. Limit to two families
8. Assign roles
9. Testing a pair in a real layout
10. Common pairings by job
11. Failure modes and fixes
12. Worked example
13. Pairing checklist

## 1. The principle: contrast, not conflict

Two faces on a page should look either clearly alike (same family, different weights) or clearly different in a useful way. A near match looks like a mistake. A clash looks like two voices shouting.

- **Contrast** is a difference that does a job: it separates headings from body, label from content, quote from narrative.
- **Conflict** is a difference that does no job and fights: different proportions, competing personalities, mismatched weight, mismatched colour.
- Contrast works best when one property differs a lot and the rest agree. Example: serif versus sans (structure differs) with similar x-height and similar stroke weight (structure agrees).

Test: if you cannot say what each face is for, you have conflict.

## 2. When not to pair

- One family with a rich set of weights and an italic is often enough. Hierarchy comes from size, weight, case and space.
- A single superfamily or a family with serif and sans cuts already pairs itself.
- For UI where text must disappear, use one sans and a monospace for code.
- If the page has no real heading that needs a different voice, do not add a font to make it look designed.
- Each added family adds file weight and decisions.
Default: start with one. Add a second only when you can name the job it does that the first cannot.

## 3. Ways to pair (decision table)

| Situation | Approach | Example shape |
|---|---|---|
| Need clear heading/body separation | Serif with sans, shared proportions | Sans headings, serif body, or the reverse |
| Want quiet, unified look | One family, vary weight and size | Medium headings, regular body |
| Want a voice with a safe body | Characterful display + workhorse text | Display at 40px+, workhorse at 16px |
| Want editorial warmth | Serif text, sans for UI and labels | Serif article, sans nav and captions |
| Technical product | Sans plus monospace | Sans UI, mono code and data |
| Need many roles with matched feel | Superfamily | Serif, sans and mono from one design |
| Brand font is fixed | Pair a neutral partner for body | Brand display, neutral text |
| Mixed scripts | A designed multi-script family, or matched sizing | Latin + Arabic of the same family |

## 4. Shared structure: what to match

Match these so unlike faces sit together:
- **x-height**: the single most important match. Set both in the same size and compare lowercase heights. If they differ, adjust font-size of one by a few percent (or use `size-adjust` on a `@font-face`, or `font-size-adjust`) until lowercase heights align.
- **Proportions**: width of round letters (o), overall narrowness. A very wide face with a very narrow face looks wrong unless the contrast is intended.
- **Stroke weight and contrast**: the colour (visual darkness) of a paragraph in each face should be similar. A hairline serif and a heavy sans look unrelated.
- **Axis and stress**: if both are oblique-stressed or both vertical, they agree.
- **Terminals and curves**: round with round, sharp with sharp. A geometric circular sans with a spiky blackletter fights.
- **Era and function**: a Renaissance serif with an early-modern grotesque can work. Two faces from competing fashions rarely do.
- **Cap height**: line up headings with body.
- **Details**: either both have playful quirks or neither. Do not mix a quirky `g` face with another quirky `g` face. They compete.

Tool: write the same word in both faces ("Hamburgefonstiv" or any sentence of real copy) at the same size on one baseline. Look at the x-height, the weight and the spacing. Adjust until the line looks like one writing.

## 5. Superfamilies

A superfamily covers serif, sans, mono, sometimes slab or rounded, built with shared proportions.
- Use when you want pairing without risk and many roles.
- Check that the members share x-height, weights and numerals.
- Use serif for long text, sans for UI, mono for code. All sit well together.
- Cost: one licence, but the file weight may be higher. Check files and weights.
- Some superfamilies are open-licence. Check the licence.

## 6. Same designer or same era

- Faces by the same designer share habits (stroke endings, spacing). They often pair well. Use their own intended companions.
- Faces from the same era or tradition (for example early digital screen faces of the same decade, or faces from the same foundry's range) share logic.
- A historical logic: pair a serif that predates a sans in the same tradition (for example an old-style serif with a humanist sans, since both come from calligraphic writing).
- Do not use this rule as a trap. Same designer does not mean good match at every weight. Test.
- If a foundry or font page recommends a companion, test it. Do not assume.

### Four routes to a pair, and how to test each

1. **Superfamily**: members were drawn together, share cap height, x-height and baseline, and often have many weights. Either member can carry a headline. Safest route.
2. **Look-alike with a difference**: pick faces with similar physical traits (x-height, cap height, ascenders, descenders, apertures, counters, axis, thick-thin contrast, terminals) but a different classification, so the tone is consistent and the two are still distinguishable. Test: set a string with many distinctive letters (for example "Gaboscegqtf" or "Hamburgefontsiv") in one face forward and the other face on the same baseline. If lowercase heights, round letters and stroke weight line up, they agree. If a reader cannot tell the faces apart, they are too alike: use one family. Pairs that look identical at body size but differ in one detail (say the lowercase g) are a failure mode, not a pair.
3. **Contrast**: pair faces that differ to separate roles, avoid monotony and balance the page. Keep the number of differences small, since too many reads as jarring. Compare weight, scale, spacing and texture, and set both at heading and body sizes. Give each face a distinct role (headline, body, caption) so the reader knows what to read first. Two similar sans faces fail this test.
4. **Shared history**: pair faces from the same tool (pen, brush, geometry), medium, era or purpose. An old-style serif and a humanist sans both descend from handwriting, so they sit well even when drawn centuries apart. Faces built on the same principle (two geometric designs, one old and one new) also agree. Be careful of anachronism: a face tied to one decade beside a face tied to another can read as a joke. Combine this route with the visual tests above.

Deliberate tension: two faces from clearly different worlds (a classical text face with a modern geometric one) can make an "old meets new" statement. Do it only when the content says that, with strong contrast and one role per face.

Pairing guidelines are not laws. If a pair looks right and you cannot name why, test it on real copy, show it to someone, and trust it if it holds. If it looks wrong and the rules say it is fine, trust the eye and recheck x-height and weight.

Never combine two display faces or two script faces. Their personalities compete.

## 7. Limit to two families

- Two text families, plus a monospace if code appears. Three is the ceiling for a product.
- More families add noise and slow the page.
- Within each family, limit weights and styles used: for example regular, italic, bold for text, and semibold or bold for headings.
- A heading face and a body face can each use 2 to 3 styles. That is a page of five or six font files at most, and often one variable file per family.
- Do not use more than one display or decorative face per page, and use it for one role only.

## 8. Assign roles

Write a role table before building. Each face gets roles. No overlaps.

| Role | Face | Weight | Size range | Notes |
|---|---|---|---|---|
| Page title, hero | Display or heading face | 600 to 700 | step 4 to 5 | tracking -0.01em |
| Section headings | Heading face | 600 | step 2 to 3 | |
| Body text | Text face | 400 | step 0 | |
| Emphasis | Text face italic, bold | 400i, 600 | step 0 | |
| UI labels, buttons | UI face | 500 to 600 | step -1 to 0 | |
| Captions, meta | UI face or text face | 400 | step -1 | |
| Quotes | Text face italic or display | 400i | step 1 | |
| Code | Mono | 400 | 0.9em | |
| Tables, numbers | UI face with tabular numerals | 400 | step -1 to 0 | |

Rules:
- Text face for long reading. Heading face for short text. UI face for controls.
- Do not swap faces inside one role (some headings serif, some sans).
- The heading face can be the body face at a different weight. Prefer that unless the second face earns its place.
- A single sentence can carry both faces only with intent (a pull quote with a sans attribution).

## 9. Testing a pair in a real layout

1. Build a test page with: a page title, two section headings, three paragraphs, a list, a quote, a caption, a table and a button, using real copy.
2. Load both faces, with fallbacks matching metrics (see `web-fonts-in-practice.md`).
3. Compare at 320, 768 and 1280 widths.
4. Check x-height alignment by placing a heading and body in a line (inline code, a tab label, a headline with an inline link).
5. Squint: does the colour of text blocks look the same? If the display face looks pale or the sans looks heavy, adjust weight or size.
6. Swap the roles. If swapping looks as good, your pairing lacks a clear logic. If it looks worse, you have the right roles.
7. Reduce one face to a single weight. If the page still holds, the second face's range was not needed.
8. Test in dark mode and at 200 percent zoom.
9. Show to a person who has not seen it. Ask which face "goes with what".

## 10. Common pairing patterns by job

These are patterns, not brand lists. Choose faces that fit them.

| Job | Heading | Body | Why it works |
|---|---|---|---|
| Long-form article | Sturdy sans or same serif bold | Text serif with real italics | Warm body, crisp scan |
| Documentation | Same sans, heavier weight | Sans | Neutral, one file family |
| Marketing page | Characterful display | Neutral sans | Display carries brand, body stays quiet |
| Data product | Sans | Sans with tabular numerals, mono for code | Everything aligns |
| News | Transitional serif bold | Same serif regular | Familiar, trusted |
| Portfolio or magazine | Display serif | Humanist sans | Elegant look, readable text |
| Playful consumer | Rounded sans | Humanist sans | Friendly with clear text |

## 11. Failure modes and fixes

| Failure | Looks like | Fix |
|---|---|---|
| Near match | Two sans faces differ only slightly | Use one family, or pick a clearly different class |
| Mismatched x-height | Heading looks tiny beside body or vice versa | Adjust size by a few percent, or choose another face |
| Weight war | Heading weight and body weight look the same colour but are separate faces | Increase contrast in size or weight, or use one family |
| Two personalities | Display with a quirky body face | Make body a workhorse |
| Too many families | Four faces on a page | Cut to two, use weights |
| Missing styles in the second face | Faux italic or faux bold | Use only styles the face has, or choose another |
| Different numerals | Tables use the body face's proportional digits | Set tabular numerals in the table role |
| Mismatched quote marks and punctuation | Straight quotes next to curly | Use the same punctuation style, set from the text face |
| Fallback shift | Heading jumps at swap | Match fallback metrics for both faces |
| Pair works in Latin, fails in other scripts | Scripts mismatch in weight | Choose a family that covers the script or adjust `size-adjust` |

## 12. Worked example

Brief: a newsletter archive site. Reading is long, headers short, tone warm and literate.

Before (conflict):
```css
h1, h2 { font-family: "Fancy Display", cursive; font-weight: 400; }
body   { font-family: "Trendy Sans", sans-serif; font-size: 15px; }
blockquote { font-family: "Another Serif", serif; }
```
Problems: three families, one display face carrying h2 as well as h1, body too small, blockquote a stray face.

After (contrast with shared structure):
```css
:root {
  --font-text: "Text Serif", Georgia, serif;           /* body, quotes, italics */
  --font-head: "Humanist Sans", system-ui, sans-serif; /* headings, labels */
}
body { font: 400 1.125rem/1.6 var(--font-text); }
h1, h2, h3 { font-family: var(--font-head); font-weight: 600; line-height: 1.2; }
blockquote { font-style: italic; }         /* same face as body, true italic */
.meta, figcaption { font: 500 0.875rem/1.4 var(--font-head); letter-spacing: .01em; }
```
Both faces have similar x-heights and humanist roots. The serif carries the voice, the sans organises. Two families, one role each.

## 13. Pairing checklist

- [ ] Each family has a named role that the other cannot do.
- [ ] They differ clearly in structure or share one family.
- [ ] x-heights match within a few percent.
- [ ] The paragraph colour (darkness) of each is similar.
- [ ] Not more than two families, plus mono.
- [ ] Every style used exists as a real file or axis.
- [ ] Numerals, quotes and punctuation are consistent.
- [ ] Both are tested in the real layout at three widths and in dark mode.
- [ ] Fallbacks for both are matched.
