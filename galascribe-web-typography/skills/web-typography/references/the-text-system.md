# The text system

Contents
1. Start from body text
2. Size, measure and line height as one decision
3. Size defaults by context
4. Measure
5. Line height
6. Modular scales and when to break them
7. Hierarchy with the fewest changes
8. Vertical rhythm and spacing
9. Heading spacing and behaviour
10. Tokens and roles
11. Dark mode and colour of text
12. Worked example: from rough to system
13. Trade-offs table

## 1. Start from body text

Body text takes up most of the page. Everything else is set in relation to it.
1. Choose the body face.
2. Pick the size.
3. Pick the measure.
4. Pick the line height.
5. Look at a real paragraph for a full minute. Adjust.
6. Only then derive headings, captions, labels.

Do not start from the heading. A heading can be fixed with a different size. A bad body cannot be fixed by anything.

## 2. Size, measure and line height as one decision

They interact. A change in one needs a check on the others.

| If you... | Then also... |
|---|---|
| Increase font size | Keep the same character count, so the column gets wider; keep the line height ratio or lower it slightly (large text needs a smaller ratio) |
| Lengthen the measure | Raise line height (+0.05 to +0.1 per 10 extra characters beyond 66) |
| Shorten the measure | Lower line height a little; consider shorter paragraphs, left alignment |
| Use a large x-height face | Raise line height by about 0.05 to 0.1, or reduce size 1 to 2px |
| Use a small x-height face | Raise font size so it reads at the same visual size; leading may be lower |
| Use a condensed face | Tighter measure in characters is the same, but column width is smaller; raise leading slightly |
| Use a wide face | Lower the character count per line, raise leading |
| Go small (under 14px) | Raise tracking by +0.01em to +0.03em, raise leading |
| Go very large (display) | Lower leading to 1.0 to 1.2, lower tracking slightly |
| Go to dark mode | Raise leading by 0.05, lower weight slightly |

## 3. Size defaults by context

Workable defaults, tested against the face and the audience:

| Context | Size | Notes |
|---|---|---|
| Long-form article, desktop | 17 to 20px (1.0625 to 1.25rem) | Larger for older readers, small x-height |
| Long-form article, phone | 16 to 18px | Never smaller than 16px |
| Documentation, mixed text and code | 16 to 17px | Code 0.875 to 0.9em |
| App UI body | 14 to 16px | Never under 14px for primary text |
| Buttons, labels | 14 to 16px | Weight 500 to 600 |
| Dense tables | 13 to 14px | With generous row height |
| Captions, meta | 12 to 14px | 12px is the floor, check contrast |
| Legal small print | 12 to 13px | Still readable, never 10px |
| Hero heading | 36 to 72px fluid | Tight leading |

Text roles beyond the paragraph:
- **Paragraph text**: the comfortable setting. A common range is 16 to 18px with a 45 to 75 character measure and line height 1.2 to 1.8 depending on density: tighter for short measures and large x-heights, looser for long measures. Mark paragraph starts with either an indent (about 1em, no space between paragraphs) or space between paragraphs (about one line). Use one method, never both.
- **Headlines**: attract attention, show reading order, and stand apart from body in size, weight or space. Keep headline line height tight (1.1 to 1.3) and give each level one consistent style.
- **Big type** (hero text, section openers, big numbers): works with images and anchors a layout. It tolerates a lighter weight, tighter tracking and tighter leading. Keep it to one or two spots per screen. Check that it wraps well at 320px.
- **Small type** (captions, credits, legal, contact details): stay legible without competing with the main text. Use a face with a larger x-height or the text optical size, 12px as a floor, slightly more tracking, and strong enough contrast. Keep it short.
- **Interface text** (buttons, tabs, labels, inputs, menus): serves both reading and appearance. Legibility comes first: clear letterforms, 14px or larger, steady weight 500 to 600 on controls, no wrapped labels. A sturdy sans is the usual choice. Use the same face and sizes for the same control everywhere.
- **Consistency**: paragraphs, headlines and small type should each have one style per role across the whole site. A reader should not see two kinds of captions.

Rules:
- `html` stays at the default (do not set px). Use `rem` for type and let the browser default drive the user's preference. Setting `html { font-size: 100% }` is fine.
- Never lock zoom: leave the viewport meta tag free of any zoom limit, so people can pinch to enlarge.
- For inputs on iOS, set at least 16px or Safari zooms the page on focus.
- Set the text-size-adjust property to 100% (with its WebKit prefix for Safari) to stop phones inflating text in landscape.
- Check apparent size, not number: see x-height in `reading-and-type-anatomy.md`.

## 4. Measure

- A workable range is 45 to 75 characters per line, with about 66 as a classic target. Fewer for narrow columns (30 to 45). Up to about 80 for code or dense reference where the reader scans.
- Units: use `ch` (width of the zero) for text containers. `max-width: 65ch` is about 65 characters, a bit more with narrow letters. Check by counting characters on a real line.
- Set the measure on the text block, not the page. The page may be wider.
- **[Modern CSS]** `max-inline-size: 65ch` and logical properties such as `margin-inline: auto` work for any writing direction.
- Longer lines need more leading and larger type. Shorter lines can run tighter.
- On a phone the measure is set by the screen, usually 30 to 45 characters at 16px. That is fine. Do not shrink type to raise the count.
- On wide screens, do not stretch. Centre the column, add side white space, or use a second column for notes.
- Multiple columns: 30 to 45 characters per column in a magazine layout. Avoid columns for long scrolling text on screens.
- Headings, captions and lead paragraphs can have their own measure. A lead paragraph is often shorter (45 to 55).
- Hyphenation and rag degrade in measures under 35 characters. Use left-aligned, hyphens on, or accept a ragged edge.

Test: count the characters in the longest, shortest and average lines of a paragraph. If the range is wider than about 30 characters, the rag is rough.

## 5. Line height

- Body: a unitless value 1.4 to 1.7, with 1.5 a workable default. For a serif at 18px with 65ch, 1.55 to 1.65 is common.
- Headings: 1.1 to 1.3. Large display (above 48px): 1.0 to 1.15.
- Short UI text (buttons, tabs): 1.2 to 1.4. Use `line-height: 1` only for single-line, padded boxes and check descenders.
- Multi-line labels and captions: 1.3 to 1.45.
- Always unitless so children inherit the ratio rather than a fixed length. A `line-height: 24px` on the body is inherited by a 48px heading and collides.
- Match leading to size: large type needs a lower ratio, small type a higher one.
- Use `rem` or `lh` units for spacing that follows body line height. **[Modern CSS]** the `lh` unit equals the current line height. `margin-block: 1lh` gives exactly one line of space.
- Descender and ascender clearance: if lines collide, increase leading or reduce descender depth by changing font. If the face has tall ascenders, give extra leading.
- Do not set line height by minimum height for a click target. Set padding instead.
- **[Modern CSS]** `text-box-trim` and `text-box-edge` can trim the extra space above and below text so a heading aligns with its box. Use it for aligning text to icons or card edges. Provide a fallback margin.

## 6. Modular scales and when to break them

A modular scale multiplies a base size by a ratio to produce a set of related sizes.

Common ratios (workable defaults):
| Ratio name | Value | Feels | Use |
|---|---|---|---|
| Major second | 1.125 | Subtle | Dense UI, dashboards |
| Minor third | 1.2 | Gentle | Apps, docs |
| Major third | 1.25 | Clear, balanced | General default |
| Perfect fourth | 1.333 | Strong | Marketing and editorial |
| Perfect fifth | 1.5 | Dramatic | Display-led pages |
| Golden ratio | 1.618 | Very dramatic | Few steps only, large display |

Method:
1. Base = body size (1rem).
2. Choose the ratio from the table.
3. Compute steps up (multiply) for headings, steps down (divide) for captions.
4. Round to sensible values (1.25rem, 1.563rem), not to the third decimal.
5. Use 5 to 7 steps total. More steps invite sloppy use.
6. Name steps by purpose or by step number (step-0, step-1). Name by role in components.

Example base 1rem, ratio 1.25:
- step -2 = 0.64rem (too small, avoid for text)
- step -1 = 0.8rem (small print, captions)
- step 0 = 1rem
- step 1 = 1.25rem
- step 2 = 1.563rem
- step 3 = 1.953rem
- step 4 = 2.441rem
- step 5 = 3.052rem

When to break the scale:
- Small text needs its own limit: captions below 12px fail, so lift the lowest step to 0.75rem to 0.875rem regardless of ratio.
- A scale with two ratios: a smaller ratio for small steps, a larger for display steps. Use a smaller ratio (1.125 to 1.2) on phones and a larger on desktop for headings.
- Optical correction: when the computed size looks off by eye, nudge by 1 to 2px. Document the exception.
- A hero heading may sit outside the scale. Make it one named exception.
- Match to the face: a face with a small x-height needs larger body steps.
- A second base: a scale for UI and a scale for article text.

Do not use more than one scale in the same component. Do not create steps between steps.

## 7. Hierarchy with the fewest changes

Hierarchy is the visible ranking of text. Build it with as few differences as possible.

Tools (use one or two per level):
- Size (the strongest, use for the biggest jumps)
- Weight
- Case (caps for short labels)
- Style (italic)
- Colour and contrast (grey for secondary)
- Space (more room signals importance)
- Letter-spacing
- Position and alignment
- A different face (use rarely)

Rules:
- Change one property when you can. Two at most for most levels.
- Make each change large enough to be seen at once. A 16px to 17px change is invisible. A 16 to 20 change reads.
- Keep the number of levels small: title, section, subsection, body, small. Seldom more than five or six.
- Do not use size and weight and caps and colour all at once.
- Pair size with weight for headings only if both are needed. Large type is already strong, so a regular or medium weight can carry a large heading.
- Use grey and size for meta text, not smaller size alone.
- Squint test: blur the page or step back. Levels must separate. If everything has the same weight, hierarchy is flat. If everything is shouting, it is flooded.
- Test the hierarchy in grayscale to confirm it does not rely on colour.
- Check consistency: same level, same style everywhere.
- Emphasis inside text: italic for stress and titles, bold (semibold) for a strong signal. Do not combine bold, italic and underline. Underline belongs to links.

Table of level plans:
| Level | Change from body | Example |
|---|---|---|
| Page title | Size +3 to +5 steps, weight 600 to 700 | 2.5rem, 700 |
| Section heading | Size +2 to +3 steps, weight 600 | 1.75rem, 600 |
| Subsection | Size +1 step, weight 600 | 1.25rem, 600 |
| Lead | Size +1 step, weight 400, colour same | 1.25rem |
| Body | Base | 1rem |
| Secondary | Size -1 step, colour grey | 0.875rem |
| Label | Size -1 step, caps, +0.06em tracking, weight 600 | 0.75rem |

## 8. Vertical rhythm and spacing

Rhythm is a steady beat of space down the page.
- Pick a base unit: the body line height in rem. For 1rem at 1.5, the unit is 1.5rem (24px). Half-unit 0.75rem (12px) for tight spacing, quarter unit 0.375rem.
- Set paragraph spacing to one unit or a half unit. Use margin between paragraphs, not blank lines. Do not use both paragraph spacing and indent. Use one.
- Set spacing between related items smaller than between groups (proximity). The gap above a heading is larger than the gap below.
- You do not need exact baseline alignment on the web. Keep multiples of the unit so spacing feels regular, and accept small drift from images and varied font sizes.
- Strict baseline grids break with images, tables and responsive changes. Use a rhythm of consistent multiples, not a rigid grid.
- Use the "lobotomised owl" pattern for flow: give every element that follows another element inside a flow container a top margin of one space unit, so margins never double. Write it as a rule on the flow class with the universal selector twice, joined by the child and next-sibling combinators.
- **[Modern CSS]** Use `gap` in flex and grid, and `margin-block` with logical properties. Use `lh` and `rlh` units for spacing tied to line height.
- Do not use `<br>` to create space. Do not use empty paragraphs.
- Let the heading carry the larger space. A section break is two units, a subsection is 1.5, a paragraph is one.

## 9. Heading spacing and behaviour

- Space above a heading: 1.5 to 2.5 times the space below. A workable default: `margin: 2em 0 0.5em`.
- First heading in a container: no top margin (`:first-child { margin-top: 0 }`).
- Keep a heading with the paragraph after it: `break-after: avoid` in print, and check on long pages.
- Heading width: let it wrap in 20 to 45 characters. **[Modern CSS]** `text-wrap: balance` evens the lines of short headings. Use up to about 6 lines. Not for long text.
- Heading line height 1.1 to 1.3. Use tight leading on large ones.
- Letter-spacing: -0.01em to -0.02em for large headings, 0 for medium, +0.01em for small bold.
- Heading weight: 600 or 700 for sans. For serif, 500 to 700. Do not use thin weights for headings below 24px.
- Do not make headings all-caps and long. Short labels only.
- Use semantic headings (`h1` to `h6`) in order, and style by class if the visual size differs from the level.
- Scroll anchor: `scroll-margin-top` equal to a sticky header height for in-page links.

## 10. Tokens and roles

Define once.

```css
:root {
  /* families */
  --font-text: "Source Serif 4", Georgia, serif;
  --font-ui: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  /* scale (ratio 1.25) */
  --step--1: 0.8rem; --step-0: 1rem; --step-1: 1.25rem;
  --step-2: 1.563rem; --step-3: 1.953rem; --step-4: 2.441rem;
  /* line height */
  --lh-tight: 1.2; --lh-body: 1.55; --lh-ui: 1.35;
  /* space */
  --unit: 1.5rem; --unit-half: 0.75rem;
  /* weights */
  --w-regular: 400; --w-medium: 500; --w-strong: 600;
}
.t-title   { font: var(--w-strong) var(--step-4)/var(--lh-tight) var(--font-ui); letter-spacing: -0.015em; }
.t-section { font: var(--w-strong) var(--step-2)/var(--lh-tight) var(--font-ui); }
.t-body    { font: var(--w-regular) var(--step-0)/var(--lh-body) var(--font-text); }
.t-meta    { font: var(--w-regular) var(--step--1)/var(--lh-ui) var(--font-ui); color: var(--text-muted); }
.t-label   { font: var(--w-strong) 0.75rem/1.2 var(--font-ui); text-transform: uppercase; letter-spacing: .06em; }
```
Rules:
- Name roles by purpose, not look ("meta", not "grey-small").
- Allow no inline `font-size`. Add a role when needed, with a reason.
- Document each role: where used, maximum length.
- Review the system once a quarter: count the styles.

## 11. Dark mode and colour of text

- Do not use pure black on pure white for large reading areas. Use `#1a1a1a` to `#262626` on `#fafafa` to `#ffffff`. Contrast ratios still above 12:1.
- In dark mode use off-white (`#e6e6e6` to `#f0f0f0`) on dark grey (`#121212` to `#1a1a1a`), not white on black.
- Secondary text: contrast at least 4.5:1, normally 7:1 to 9:1 for comfort. Meta text under 4.5:1 fails.
- Link colour distinct from body, plus an underline (not colour alone).
- Do not put long text on images without a scrim or a solid panel.
- Light-on-dark: reduce weight by one step, increase line height slightly.

## 12. Worked example: from rough to system

Rough:
```css
body { font-family: Arial; font-size: 14px; line-height: 20px; }
h1 { font-size: 38px; } h2 { font-size: 26px; } h3 { font-size: 20px; } h4 { font-size: 17px; }
p { margin: 10px 0; } .note { font-size: 11px; color: #aaa; }
```
Problems: small body, px line height, four headings with arbitrary sizes, no measure, a failing contrast note.

System:
```css
body { font: 1rem/1.55 var(--font-text); color: #1f1f1f; }
.prose { max-width: 65ch; }
.prose > * + * { margin-block-start: var(--unit); }
.prose h2 { font-size: var(--step-2); margin-block: 2em 0.5em; line-height: 1.2; }
.prose h3 { font-size: var(--step-1); margin-block: 1.5em 0.4em; line-height: 1.25; }
.prose .note { font-size: var(--step--1); color: #52525b; }  /* 7.7:1 on white */
```
Hierarchy: two heading levels, one note style, one body. Squint test passes.

## 13. Trade-offs table

| Conflict | Resolve by |
|---|---|
| Big readable type vs content density | Raise size for reading, use a smaller step for secondary only |
| Long measure for layout vs readability | Keep the measure, use a side column |
| Tight headings vs descender collisions | Use 1.15 to 1.2 and check descenders in `g`, `y`, `j` |
| Strict scale vs optical fit | Break once, document it |
| Strict rhythm vs real content | Keep multiples of the unit, accept drift |
| Brand font vs reading comfort | Brand font for display, workhorse for body |
| Small viewport vs hierarchy | Compress steps (smaller ratio) not the body size |
