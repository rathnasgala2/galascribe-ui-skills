# Process and systems

How to start a design, how much to decide at each stage, and how to stop making ad-hoc choices.

Contents
1. Start from a feature, not a layout
2. Detail comes later
3. Do not design every state up front
4. Work in short cycles
5. Greyscale first
6. Choose a personality early
7. Limit choices with predefined systems
8. The token sheet to define before building
9. How to build a scale
10. Scale decision table
11. Trade-offs and edge cases
12. Practice loops and extra token groups

## 1. Start from a feature, not a layout

Rule: Begin with a concrete thing the user does ("choose a delivery slot", "invite a teammate"), not with an empty shell of nav bar, sidebar and footer.

Reason: A shell has no content, so every decision about it is a guess. You will also be tempted to fill the shell with whatever features fit, instead of what the user needs. Navigation is easiest to design last, when you know what it must link to.

How to apply:
1. Write the task as one sentence with a verb. "The user picks a delivery slot and confirms it."
2. List the data the user needs to do it, and the actions they can take.
3. Build only that panel or screen in the plain page, with real sample data, not lorem ipsum.
4. Add the shell after two or three features exist. The shell then follows the content.

Before: "Build the dashboard layout: left nav, top bar, content area, then fill in widgets."
After: "Build the card that shows this week's orders with a way to filter by status. Place it in a blank page. Later, decide where it lives."

Edge case: When a brand-new app needs a nav before anything else works, make a placeholder nav with plain text links and move on. Do not spend design time on it.

## 2. Detail comes later

Rule: Settle structure with low-fidelity work. Add colour, shadow, icons and fine type only once the structure holds.

Reason: Polishing a layout that will change wastes effort, and polish hides structural problems.

How to apply:
- Use one font, black text, white page, no icons at first.
- In code, write the HTML with no classes beyond layout. Leave all colour decisions as tokens you fill later.
- A tool sketch (paper, thick marker) forces you to ignore detail. In code, the same effect comes from a single typeface, no shadows and no brand colour.

## 3. Do not design every state up front

Rule: Design the common, successful path first. Add edge states (empty, error, loading, extreme data) after the main design works.

Reason: You cannot judge an error layout until the base layout exists. Designing all states at once multiplies work and delays feedback.

Order to work in:
1. Populated, normal case.
2. Long text, many items, missing optional fields.
3. Empty, loading, error, disabled.
4. Hover, focus, active, selected.

Do not skip step 3 and 4. Features are done when every state looks designed.

## 4. Work in short cycles

Rule: Design a small piece, build it in real code, look at it, adjust. Do not finish a whole design before building.

Reason: Real code shows real text, real wrapping and real browsers. A design that looks fine as a picture often breaks with live data.

Cycle: design one feature, build it, use it with realistic data, fix, then start the next. If a screen takes more than a day before you see it running, the cycle is too long.

## 5. Greyscale first

Rule: Do the first pass in black, white and greys only. Add colour at the end.

Reason: Without colour, you must create hierarchy with spacing, size, weight and lightness. These are the strongest tools. Colour used early becomes a crutch that hides weak hierarchy.

How to apply:
1. Build the screen with greys only. Use three or four grey levels for text and two or three for backgrounds.
2. Check the page by squinting or by blurring it (CSS: `filter: blur(4px)` on the root, temporarily). The primary element should still stand out.
3. Add the brand colour to one or two elements only: the primary button, the active nav item.
4. Add accent colours only where they carry meaning (success, error, warning).

Quick test: apply `filter: grayscale(1)` to the page. If the hierarchy still reads, the design is sound. If a state is only distinguishable by colour, add an icon or a weight change (see colour.md, section on colour alone).

## 6. Choose a personality early

Personality is a handful of choices that should agree with each other. Pick one position per row, then keep to it across the whole product.

| Choice | Serious, formal, premium | Neutral, businesslike | Playful, friendly |
|---|---|---|---|
| Border radius | 0 to 2px | 4 to 8px | 12px to fully round |
| Typeface | Serif or a refined neutral sans | Neutral sans | Rounded sans or soft geometric |
| Primary colour | Deep blue, black, gold accent | Mid blue or teal | Bright pink, orange, purple |
| Copy | Complete sentences, formal | Plain, direct | Casual, contractions, light humour |
| Shadows | Sparse, subtle | Standard | Colourful or solid offset |

Rules for using it:
- Do not mix a 0px-radius button with a 20px-radius card. Choose one row and stay on it.
- Blue reads safe and trustworthy. Gold or deep tones read expensive. Pink and bright orange read playful. Treat these as defaults, not laws. A brand colour you already own beats this table.
- Copy is part of the personality. "Oops, that did not go through" and "Payment failed" signal different brands. Match the copy to the visual tone.

## 7. Limit choices with predefined systems

Rule: Decide a short list of allowed values for each property before you design. Then choose only from the list.

Reason: A blank number input offers infinite options, and you will pick values by eye that almost match but do not. A short list turns each decision into a quick choice and keeps the whole product consistent. When a value feels wrong, you choose the next one up or down.

Properties that need a system:
- Font sizes, font weights, line heights, letter spacing
- Colours: greys, primary, accents
- Spacing: margin, padding, gap
- Widths and heights
- Box shadows
- Border radius, border width
- Opacity

## 8. The token sheet to define before building

Copy this block into the project and adjust the values. It is a workable default, not a rule.

```css
:root {
  /* spacing and sizing, px at 16px root */
  --s-1: .25rem;  --s-2: .5rem;   --s-3: .75rem;  --s-4: 1rem;
  --s-5: 1.25rem; --s-6: 1.5rem;  --s-8: 2rem;    --s-10: 2.5rem;
  --s-12: 3rem;   --s-16: 4rem;   --s-20: 5rem;   --s-24: 6rem;
  --s-32: 8rem;   --s-48: 12rem;  --s-64: 16rem;

  /* type scale */
  --text-xs: .75rem;   --text-sm: .875rem; --text-base: 1rem;
  --text-lg: 1.125rem; --text-xl: 1.25rem; --text-2xl: 1.5rem;
  --text-3xl: 1.875rem; --text-4xl: 2.25rem; --text-5xl: 3rem;
  --text-6xl: 3.75rem; --text-7xl: 4.5rem;

  /* weights: two in normal use */
  --fw-normal: 400; --fw-bold: 600;

  /* line heights */
  --lh-tight: 1.15; --lh-snug: 1.3; --lh-body: 1.5; --lh-loose: 1.7;

  /* radius: pick one set per personality */
  --r-sm: 4px; --r-md: 8px; --r-lg: 12px; --r-full: 9999px;

  /* border widths */
  --bw-1: 1px; --bw-2: 2px; --bw-4: 4px;

  /* opacity */
  --o-low: .4; --o-mid: .6; --o-high: .8;
}
```

Shadow set: see depth.md. Colour shades: see colour.md. Width set: section 9.

## 9. How to build a scale

Method for any size-like property:
1. Choose a base (16px for most UI spacing, because it is the body text size).
2. Pick the steps near the base more densely (4, 8, 12, 16, 20, 24).
3. Pick the steps far from the base more sparsely, so that each step is at least about 25 percent bigger than the last (24, 32, 48, 64, 96, 128).
4. Stop at the biggest value you will ever use. Values above it are usually mistakes.

Reason for the uneven steps: the difference between 4px and 8px is obvious, but 116px and 120px look identical. Equal steps at the big end give you choices nobody can see.

Width scale (px) for fixed-width elements: 16, 32, 48, 64, 96, 128, 192, 256, 320, 384, 448, 512, 576, 640, 768, 896, 1024. Use it for sidebars, icon containers, avatars, form cards and max-widths.

Height scale for controls: 32 (compact), 40 (default), 48 (large). Keep one height per control size so buttons and inputs on one row align.

Colour scale: nine shades per colour (see colour.md).

Opacity: three values are enough for most things. Prefer real colour values over opacity for text (see colour.md).

## 10. Scale decision table

| Situation | Choose |
|---|---|
| A value is not on the scale | Take the nearest one. If it truly fails, add one value to the scale for the whole project. |
| Two adjacent steps look the same here | Skip a step. Use two steps apart. |
| A component needs odd size to line up | Fix the parent layout. Do not add a one-off number. |
| Padding in a button | Horizontal about 2x the vertical (for example 8px by 16px, 12px by 24px). Take both from the scale. |
| Icon container | Take from the width scale: 32, 40, 48, 64. |
| Avatar | 24, 32, 40, 48, 64, 96. |

## 11. Trade-offs and edge cases

- A scale can feel limiting. That is the point. If three screens in a row fight the scale, the scale has a gap. Fix the scale once, not each screen.
- Prototype fast with the scale, then refine details by one step. Do not nudge a value by 1 or 2 pixels.
- Systems are about values, not look. Two products with the same scale can look entirely different if their colours, fonts and radius differ.
- For a product that already has its own tokens, use them. Do not introduce a second scale beside it.
- Dark mode: define the same system twice (surface and text shades swap). See colour.md and depth.md for what changes.

## 12. Practice loops and extra token groups

- Add three more properties to the token sheet: transition duration, z-index and breakpoints. Workable defaults: durations 100ms, 150ms, 250ms; z-index layers 0 content, 10 sticky, 20 dropdown, 30 overlay, 40 modal, 50 toast; breakpoints 640, 768, 1024, 1280 (add only where the layout breaks).
- Name z-index layers as tokens. Never write `z-index: 9999`.
- Rapid sketching: draw the first pass on paper with a thick marker. A thick pen cannot draw fine detail, so it keeps you on structure.
- When unsure of a value, try the step above and the step below on the scale and keep the better one. This works only when the scale was defined first.
- Build skill by rebuilding: pick an interface you admire, rebuild one screen from a screenshot in code, then compare your values (sizes, gaps, shadows, colours) to the original and note each decision you would not have made.
- After shipping a screen, list three decisions you would change and fix the scale or token, not only the screen.

Related skills: typography detail in web-typography; button and control behaviour in intuitive-controls.
