---
name: visual-polish
description: "Use whenever you build, restyle or review the look of a web screen, page or component, including a plain 'build this screen' request where the result should look designed. Includes a library of 40 checked colour palettes with a picker. Builds and fixes the visual layer of web UI: hierarchy, spacing and sizing scales, text inside layouts, colour palettes and contrast, shadows and depth, images and icons, empty states and finishing touches. Use when a screen must look designed, when a page looks flat, crowded, grey, cluttered or amateur, when asked to polish or clean up a UI without a designer, to pick a palette, spacing scale, shadow set or type scale, to style buttons by rank, to put text over a photo, to design an empty state, or to review a styling change before it ships."
---

# Visual polish

This skill turns a working UI into one that looks deliberate. It gives rules, scales and CSS values for hierarchy, spacing, text, colour, depth, images and finishing.

## First step: read the matching reference file

This file holds the defaults and the values for common tasks: the scales, the hierarchy rules, the colour roles, the palette steps, the shadow set and the finishing checks. The reference files hold the full tables, the less common cases and the worked examples. Read the matching one when the task goes beyond what is here. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. In your report, name the files you read.

- `references/process-and-systems.md`: read when starting a new feature or product, choosing a personality, or defining tokens and scales (spacing, type, width, radius, opacity).
- `references/hierarchy.md`: read when a page looks flat or shouty, when styling text ranks, labels, buttons (primary, secondary, tertiary, destructive), or section headings.
- `references/layout-and-spacing.md`: read when setting padding, gaps, widths, sidebars, grids, responsive sizes, or choosing dense or roomy density.
- `references/text-in-layouts.md`: read when choosing sizes, line length, line height, alignment, letter spacing, link style, or number columns.
- `references/palette-library.md`: read when you choose or expand a palette: tags, how to choose, section fields, full token expansion, light and dark counterparts, accentUse.
- `references/colour.md`: read when building a palette, ramps, greys, contrast fixes, status colours, or dark mode colours.
- `references/depth.md`: read when adding shadows, elevation, hover and press depth, flat-style depth, or overlapping layers.
- `references/components-and-states.md`: read when styling control states (hover, focus, active, disabled), form fields and compact forms, icon alignment, cards built from data, or marketing section backgrounds.
- `references/images-and-finishing.md`: read when handling photos, text over images, icons, screenshots, user uploads, empty states, borders, backgrounds or component rethinks.
- `scripts/pick_palette.py`: run to choose one of 40 checked palettes (`--list`, `--trade`, `--tag`, `--direction`, `--mode`, `--id`, `--css`, `--check`, `--write-index`). Data in `references/palettes.json`. `references/palette-index.md` has one line per palette: read it whole when the script cannot run. Run it as "Running the palette picker" says.
- `scripts/build_palettes.py`: regenerates `references/palettes.json` from `references/palettes.raw.json`; run only when the library changes. `scripts/check_palette_design.py` checks the design rules (contrast, tint, hue spread, counts) and that the built files are in sync.

## When to use / when not

Use it to build a screen, card, form, table, dashboard or landing section with no design file; to fix a crowded, flat, noisy or inconsistent page; to choose colours, spacing, type, radii or shadows; to review a styling change.

Do not use it for: font pairing and loading (web-typography); scannable structure, navigation, user testing (usability-review); control affordance, feedback, error prevention (intuitive-controls); native Apple look (apple-platform-ui); a single animation or hover detail (interaction-details); testing whether an idea is worth building (validate-before-building); a verdict on a demo (design-review); logo, brand identity or illustration work.

## Core rules

1. Start from the feature, not the shell. Write the user task as one sentence, build only that panel with real data, add nav and chrome later.
2. Design in greyscale first: black, white, three or four greys. Rank with space, size and weight. Add the brand colour to one or two items last. Test with `filter: grayscale(1)`.
3. Low fidelity first: one font, no shadows, no icons until structure holds. Order of states: normal data, then long text and many items, then empty, loading, error, disabled, then hover, focus, selected.
4. Pick a personality and keep it: radius, typeface, colour and copy tone agree. Do not mix a square button with a pill card.
5. Limit choices with tokens for font size, weight, line height, colour, spacing, width, shadow, radius, border width, opacity. A value feels wrong: move one step on the scale, never 1 or 2px.
6. An existing brand palette or an app's existing tokens win over anything here.

Personality (pick one column): serious or premium = radius 0 to 2px, serif or refined sans, deep blue or black with gold, sparse shadows. Neutral = 4 to 8px, neutral sans, mid blue or teal, standard shadows. Playful = 12px to full round, rounded sans, pink, orange or purple, colourful or solid offset shadows.

## Spacing and sizing scale

Workable default in px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 640, 768. Use one scale for horizontal and vertical. A value off the scale: take a neighbour; if nothing fits, change the layout.

```css
:root {
  --s-1:.25rem; --s-2:.5rem; --s-3:.75rem; --s-4:1rem; --s-5:1.25rem; --s-6:1.5rem; --s-8:2rem;
  --s-10:2.5rem; --s-12:3rem; --s-16:4rem; --s-20:5rem; --s-24:6rem; --s-32:8rem;
  --r-sm:4px; --r-md:8px; --r-lg:12px; --r-full:9999px;     /* radius: one set per personality */
  --bw-1:1px; --bw-2:2px; --bw-4:4px;  --o-low:.4; --o-mid:.6; --o-high:.8;
}
```

| Situation | Value (a workable default) |
|---|---|
| Card padding / gap between cards | 24px / 24px (card list gap 16px, radius 8 to 12px) |
| Between form fields / form sections | 20px / 40 to 48px with a heading; related fields (street, city) 8 to 12px, groups 24 to 32px |
| Label to its input / input to next label | 6 to 8px / 20 to 24px |
| Between page sections / page side padding | 64px (marketing 96px) / 16px mobile, 32px desktop |
| Within a group / between groups | 8px / 24 to 32px (between at least 2x within) |
| Heading gap below / above | 8 to 12px / 40 to 64px. Caption under an image: 8px from it, 24px or more after |
| Button padding | Horizontal about 2x vertical: small 6px 12px (13px text), default 8px 16px (14px), large 12px 24px (16px) |
| Control height | 32 compact, 40 default, 48 large; 44 or more on touch; one height per size so a row aligns |
| Icon container / avatar | 32, 40, 48, 64 / 24, 32, 40, 48, 64, 96 |
| Wrapped list items | Item gap larger than the line gap inside an item (0.75em or more at line height 1.5) |

Widths (px) for fixed-width things: 16, 32, 48, 64, 96, 128, 192, 256, 320, 384, 448, 512, 576, 640, 768, 896, 1024.

| Element | Width |
|---|---|
| Sign-in card / single-column form / settings panel | 360 to 440px / 480 to 640px / 640 to 768px |
| Reading column / app container / marketing container | 640 to 720px or `65ch` / 1024 to 1280px / 1100 to 1200px |
| Sidebar | `width:16rem` (256px), never `25%`; main `flex:1; min-width:0` |

```css
.form-card { width:100%; max-width:32rem; margin-inline:auto; }
.page { max-width:72rem; margin-inline:auto; padding-inline:var(--s-4); }
.gallery { display:grid; grid-template-columns:repeat(auto-fill,minmax(16rem,1fr)); gap:var(--s-4); }
.field { display:grid; gap:.375rem; }  .field + .field { margin-top:1.25rem; }
```

Wide screen, narrow content: centre it, split description (about 280px) from controls (about 560px), or tint the page.

Responsive: design 360px first; breakpoints only where the layout breaks (640, 768, 1024, 1280 as defaults); test 320, 375, 768, 1024, 1440.

| Element | Desktop | Phone |
|---|---|---|
| Hero / section heading | 56 to 72px / 32 to 36px | 36 to 40px / 24 to 28px (`clamp(2rem, 1.2rem + 3vw, 4rem)`) |
| Body / button label | 16px / 14 to 16px | unchanged |
| Section padding / card padding | 96px / 32px | 48 to 64px / 16 to 20px |
| Tap target | 36 to 40px | 44px |

Density by task (do not mix on one screen): data tools rows 32 to 40px, text 13 to 14px, padding 4 to 8px; standard app rows 44 to 56px, text 14 to 16px, padding 8 to 16px; marketing rows 56 to 80px, text 16 to 18px, padding 16 to 32px.

Define size variants by hand, not by changing one `em` base; padding in `rem` or `px`. Align to few vertical edges, keep repeated gaps equal, icons one visual size per list.

## Type scale and text

Scale (px), hand made, in `rem`: 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72. At most six sizes per screen. Two sizes one step apart must also differ in weight or colour. Body is never under 16px on a phone (also stops iOS input zoom). Weights: 400 and 600, add 700 for display; nothing under 400 for UI text.

| Role | Size | Weight | Colour | Notes |
|---|---|---|---|---|
| Page title | 28 to 36px | 700 | grey-900 | One per page |
| Section title | 18 to 24px | 600 | grey-900 | |
| Card title, row primary | 16 to 18px | 600 | grey-900 | |
| Body | 16px | 400 | grey-700 | |
| Secondary line | 14px | 400 | grey-600 | |
| Meta, timestamp | 12 to 14px | 400 | grey-500 | |
| Small caps label | 12px | 600 | grey-500 | uppercase, letter-spacing .05em |

Line height, unitless: body 14 to 16px at 60 to 75 characters 1.5 to 1.6; wide column (over 75) 1.7 to 2; narrow (under 45) 1.4; lead 18 to 20px 1.5; heading 24 to 36px 1.25 to 1.3; display 48px and up 1 to 1.15; single-line UI (button, badge, input) 1 to 1.25 with padding.

- Line length 45 to 75 characters: `max-width:65ch` on prose, even in a wide container.
- Left-align by default. Centre only one or two lines; add `text-wrap:balance` to wrapped centred headings. No justified text in UI.
- Mixed sizes on one row share a baseline: `display:flex; align-items:baseline; gap:.75rem`. Icons and buttons in the row use `center`.
- Letter spacing: body 0; headings at 36px and up `-0.01em` to `-0.03em`; small all-caps `0.05em` to `0.1em`. Use `text-transform:uppercase`, only a few words.
- Numbers: `td.num{text-align:right; font-variant-numeric:tabular-nums}`, same decimals per column, units in the header, thousands separators.
- Links: in prose colour plus underline (`text-underline-offset:.2em; text-decoration-thickness:1px`). In navs, buttons, clickable cards: weight or position. Footer links plain, underline on hover. Every link has hover and focus.
- Text colour: near-black (`#111827` or `#1f2937`), never pure `#000` for large text, never opacity for grey. Thin weights (300 and below) only at 24px or larger.
- Font: system stack `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; one family, two at most. Dark backgrounds look bolder: drop body weight one step.
- Prose: paragraph gap 1em; heading space above 2x below; list items 0.5em; quote indented 1.5em or a 4px left border; code 14px, 16px padding.

## Hierarchy

Rank every element primary, secondary, tertiary with size, weight and colour together in moderate amounts. A bold 16px line can outrank a regular 20px line. Above 24px inside a card: check weight and colour first.

| Rank | Colour on light (a workable default) | Weight | Size |
|---|---|---|---|
| Primary | near-black, `#111827` range | 600 | normal or one step up |
| Secondary | mid grey, `#4b5563` range | 400 | normal |
| Tertiary | lighter grey, `#6b7280` range, at least 4.5:1 | 400 | one step smaller |

- At most three text greys per background; one accent colour for text per component.
- De-emphasise to emphasise: soften competitors first (lighter grey, lighter weight, ghost button), then enlarge. Non-key table columns grey, the identifying column dark. Inactive items: a lighter shade of their own colour, not opacity.
- Restore emphasis with weight 600 before contrast; calm a heavy element by lowering contrast before weight.
- Drop labels the format explains. Needed labels are smaller and lighter than values (value dark 16px, label grey 14px).
- Label swaps: "Price: $19" becomes "$19" bold with "per month" lighter; "Stock: 12" becomes "12 in stock"; "Date: 3 May" becomes "Due 3 May"; email, phone, URL get an icon, no label; a name is a heading.
- Heading tags (`h1` to `h3`) stay correct; size follows importance. Dense UI section heading: `font-size:.75rem; font-weight:600; letter-spacing:.05em; text-transform:uppercase; color:#6b7280`. Hide a useless heading with a visually-hidden class, never `display:none`.
- Icons look heavier than text: colour a step or two lighter (`#9ca3af` beside `#374151`). A thin 1px border beside bold content: darker or 2px.
- Meaning does not set loudness, importance does. A secondary "Delete" is a quiet red outline (`color:#b91c1c; border:1px solid #fca5a5`) or red text link; the loud red filled button appears only in the confirmation step or on a screen whose purpose is deletion.
- Rank changes per step of a flow: cart "Continue" is primary; at payment "Pay" is primary. Several equal cards share one style; order by position.

Buttons by rank: primary is a solid fill with strong contrast and bold label, one per group; secondary is outline or quiet fill, several; tertiary is a text link with no box, underline on hover (Cancel, "learn more").

```css
.btn { padding:.5rem 1rem; border-radius:6px; font-weight:600; font-size:.875rem; }
.btn-primary   { background:#2563eb; color:#fff; border:1px solid #2563eb; }
.btn-secondary { background:#fff; color:#1f2937; border:1px solid #d1d5db; }
.btn-tertiary  { background:transparent; color:#4b5563; border:1px solid transparent; }
```
Two filled primaries side by side means no primary. Save primary, Cancel tertiary. A card with row actions: secondary or tertiary per row, one primary at the top. Primary sits where the eye ends (right in forms; first in a stacked mobile column; full width on mobile is fine). Keep one order across the product.

## Colour

Think in HSL (hue 0 to 360, saturation, lightness); lightness is not perceived brightness. A palette is greys (8 to 10), one primary (5 to 10 shades), semantic accents (success, warning, danger, optional info). No ad hoc colours; add a shade to a ramp instead. Proportion guide: 60 percent neutral, 30 percent primary, 10 percent accent.

Nine shades per colour, named by number (`--blue-100` to `--blue-900`). Grey ramp steps match.

| Shade | Role | HSL lightness target |
|---|---|---|
| 100 | Tinted background (alert, badge, selected row) | 95% |
| 200 | Subtle border, hover background | 88% |
| 300 | Border on colour, disabled | 78% |
| 400 | Icon on light | 66% |
| 500 | Base: button fill, link on white if it passes | 54% |
| 600 | Button hover, links | 46% |
| 700 | Pressed, text on a tint (check) | 38% |
| 800 | Text on a 100 tint | 28% |
| 900 | Darkest; headings in colour | 18% |

Build: pick 500 (white text on it), then 900 (7:1 on 100) and 100, then 700 and 300, then the rest. Raise saturation toward both ends (add 5 to 15 points) or the ends look chalky or muddy. Rotate hue 10 to 20 degrees (at most about 30): lighter shades toward yellow (60), cyan (180), magenta (300); darker toward red (0), green (120), blue (240). Check in grayscale: darkness should step evenly.

Greys: darkest near-black (`hsl(220 25% 12%)`), lightest near-white (`hsl(220 30% 97%)`), a mid grey at 4.5:1 on white (about `hsl(220 10% 40%)`). Tint them: cool hue 200 to 240 at saturation 8 to 20 percent (modern), warm hue 30 to 60 at 5 to 15 percent (friendly). Never dead `#808080`.

Grey use: 50 or 100 page background and stripe; 200 borders and dividers; 300 input borders; 400 placeholder, disabled text, icons (never body text); 500 tertiary text (check 4.5:1); 600 secondary; 700 body; 800 to 900 headings and primary text.

Contrast thresholds (WCAG 2.x):

Contrast (WCAG 2.x): normal text 4.5:1 (7:1 preferred for body); large text (24px, or 18.66px bold) 3:1; meaningful borders, icons, input border and focus ring 3:1 against the neighbour.

```js
function lum([r,g,b]){const f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function ratio(a,b){const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)}
```

Make contrast pass without dark blocks: flip to dark text on a light tint (badge `blue-100` bg, `blue-800` text); darken the fill one shade (600 for 500); on coloured areas use a tint of that hue for secondary text (`blue-200` on `blue-800`), never grey or white at opacity; dark text on yellow or cyan fills; a darker grey for tertiary; a light panel inside a coloured area. A brand colour that fails contrast stays for large fills; use a darker shade for text and links. Test every text pair.

Colour roles in components: primary button 500 or 600 fill, white text, hover one shade darker. Secondary button white fill, grey-300 border, grey-700 text. Alert 100 background, 4px left border in 500, icon 500, text 800. Badge 100 background, 800 text, no border, pill. Link 600 on white, underline always in prose. Selected row primary-100 background, no border, plus a second cue. Input grey-300 border, primary-500 border plus ring on focus. Disabled grey-200 fill, grey-400 text, no shadow.

Never rely on colour alone; test in greyscale. Second cues: error gets an icon and message beside the red border; status gets a word ("Paid", "Overdue") or distinct icon; trend gets an arrow and sign; selected tab gets an underline bar or weight; required gets an asterisk or "(required)"; chart series differ in lightness or dash, with direct labels.

Dark mode: build a dark ramp, do not invert. Page grey-900, card grey-800, raised grey-700 (higher is lighter). Text grey-100 primary, grey-300 secondary, grey-400 tertiary. Lower accent saturation by 10 to 20 percent. Off-white on dark grey, never white on black. Borders over shadows: `rgba(255,255,255,.08)`.

## Applying a library palette

Pick from the library before inventing colours. Run the picker (see "Running the palette picker"): `--trade NAME --mode light`, add `--tag`, `--direction`, `--count`, `--seed 2` to rotate, `--id NAME --css` for the real role tokens; same query gives the same answer. Choose one of three shown. Never blend two. Ask for light by default, dark only when the trade or content asks. Ties: take the one with fewer `fields`. Never default to the generic blue.

Palette keys: `bg` page; `surface` one step off the page (cards, inputs); `ink` text; `muted` secondary text (4.5:1 on bg); `accent` the one colour that acts; `accentInk` text on an accent fill (4.5:1); `fields` full-width section bands, each with its own text colour; `note` how the colours share the page, follow it.
Tags: `quiet` (14) restrained paper, one muted accent, for software, law, clinics, finance. `warm` (10) cream, sand, ivory or peach paper, brown-black ink. `cool` (8) white or grey-blue paper, teal to violet accent. `bold` (8) vivid accent as a fill, strong colour band, big type. `earthy` (7) lichen, moss, parchment, clay. `inky` (14) all dark palettes, tinted near-black page, cards one step lighter. `soft` (10) pale tinted paper, gentle accent, never two tints side by side. `sharp` (9) crisp contrast, deep or hot accent, spare layout.
Trades: bakery and clinic are all light; law and saas mostly light; game and ai mostly dark; devtool, hotel and restaurant have both. Long reading and forms: light.

Directions (filter with `--direction SLUG`; a palette has one or two):

| Slug | What it is | Suits |
|---|---|---|
| `off-white-ground` | Near-white page with a faint tint, never stark | calm SaaS, wellness, editorial |
| `stone-oat` | Low-saturation warm stone or oat page | dashboards, tools |
| `celery` | Fresh green, yellow-leaning, on white or oat | wellness, consumer |
| `pale-sage` | Pale grey-green page or band | heritage, craft |
| `heritage-green` | Deep green with copper or tan beside it | premium, editorial |
| `deep-teal` | Teal and aqua, dark to mid | health, packaging |
| `clay` | Terracotta accent on a warm neutral | shops, craft |
| `rose-plum` | Dusty rose and plum | beauty, lifestyle |
| `powder-blue` | Pale grey-blue or a clear bright blue | trust-first, fintech |
| `one-loud-accent` | One very saturated accent on a calm page | SaaS, finance |
| `brights` | Three loud colours on a light page | youth, beauty, entertainment |
| `designed-dark` | Tinted charcoal layers, one bright highlight | streaming, dev tools |
| `pastel-blend` | Two pale bands that sit together | hero sections, onboarding |

Expand the six colours into tokens, in this order:
1. Neutral ramp 50, 100, 200 to 900, pinned at four steps. Light: 50 `bg`, 100 `surface`, 600 `muted`, 900 `ink`. Dark: 50 `ink`, 400 `muted`, 800 `surface`, 900 `bg`. Fill the rest by even HSL steps.
2. Accent ramp 100 to 900, palette accent is 500. Lighter steps toward 95% lightness, darker toward 12%. Rotate hue 10 to 14 degrees; cap pale-step saturation near 62 percent.
3. Status colours, three steps each: tint (background), mid (icon or border, 3:1 on the page), text (4.5:1 on its tint and on the page). Hues: success 152, warning 38, danger 4, info 214; warm palette success 130, danger 8. Saturation near the accent, not above.
4. Other mode, computed, not inverted. Dark from light: `bg` grey-900, `surface` grey-800, text grey-50, accent step 400 or 500. Light from dark: `bg` grey-50, text grey-900, accent step 500 to 800.
5. Borders: `--border` grey-200 light, grey-700 dark. `--border-strong` for inputs, 3:1 on the page (grey-500).
6. States: hover one step toward the ink end of the accent ramp on light (500 to 600), one step lighter on dark; pressed one or two further. Focus ring: one form everywhere, `outline: 2px solid var(--focus); outline-offset: 2px` on `:focus-visible`, focus colour 3:1 on the page.

| accentUse | Contrast | Rule |
|---|---|---|
| `text` (36 palettes) | 4.5:1 or more | May colour links, small text, icons |
| `large-and-ui` (4) | 3 to 4.5; under 3 is never in the library, a custom accent that pale is for fills only | Fills, headings 24px and up, icons, borders, focus ring. Links use a darker step that reaches 4.5:1 |

Recipe for `large-and-ui`: button fill is the accent with `accentInk` label. Links are the ink underlined, or the darker accent step that reaches 4.5:1. Thin borders and focus ring use the first step reaching 3:1, or the ink. Skip the light steps 100 to 400; take tints from `surface`. `--css` prints a passing link and focus colour.

Fields: a field is a section band and its text colour. Use only as the `note` says; a palette with one field means one inverted band or the footer. No tints between fields, no page-`surface` cards on a field (use the field's ink and a hairline). No fields: separate sections with space and `surface`. Keep the accent button on a field only if the accent holds 3:1 there; else use the field ink as the fill. Accent on one action per screen.

## Depth

Light comes from above: every shadow has a positive y offset; raised things have a lighter top edge, inset things a darker top (`inset 0 2px 4px rgba(0,0,0,.12)`; inputs `inset 0 1px 2px rgba(0,0,0,.08)`).

```css
:root {
  --shadow-xs: 0 1px 2px rgba(0,0,0,.08);
  --shadow-sm: 0 1px 3px rgba(0,0,0,.10), 0 1px 2px rgba(0,0,0,.06);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,.10), 0 2px 4px -2px rgba(0,0,0,.08);
  --shadow-lg: 0 10px 15px -3px rgba(0,0,0,.10), 0 4px 6px -4px rgba(0,0,0,.08);
  --shadow-xl: 0 20px 25px -5px rgba(0,0,0,.12), 0 8px 10px -6px rgba(0,0,0,.08);
  --shadow-2xl: 0 25px 50px -12px rgba(0,0,0,.25);
}
```

Elevation by role: 0 none (page, flat rows, sidebar, page header) | 1 xs or sm (buttons, inputs, cards at rest) | 2 md (dropdown, hovered card, sticky header when scrolled) | 3 lg (popover, tooltip, floating menu) | 4 xl (dialog, modal, plus a `rgba(0,0,0,.4)` backdrop) | 5 2xl (full-screen overlays, toasts over a dialog).

Offset and blur grow together (blur about 2x the y offset); alpha 0.05 to 0.25. Two-part shadows: a big soft ambient plus a tight darker contact shadow, with negative spread so it does not leak. Stacked layers differ by at least one level. No large shadow on a small control. On colour, tint the shadow (`hsl(222 50% 15% / .18)`).

Interaction: hover on a pressable goes up one level (`sm` to `md`), optional `translateY(-1px)`; press goes down one level or `inset 0 2px 4px rgba(0,0,0,.2)` with `translateY(1px)`; drag goes up two levels (`lg` or `xl`) at scale 1.02; disabled has no shadow.
Timing 120 to 200ms ease-out: `.card{box-shadow:var(--shadow-sm);transition:box-shadow .15s ease-out,transform .15s ease-out}`.

Recipes: card on white `0 0 0 1px rgba(0,0,0,.05), 0 1px 3px rgba(0,0,0,.1)`; dropdown `0 10px 15px -3px rgba(0,0,0,.10), 0 0 0 1px rgba(0,0,0,.05)`; sticky header on scroll `0 1px 0 rgba(0,0,0,.06), 0 4px 8px -4px rgba(0,0,0,.08)`; floating action button `0 6px 12px -2px rgba(0,0,0,.2), 0 3px 6px -3px rgba(0,0,0,.2)`.

Flat styles: lighter top and darker bottom, solid shadows, or surface steps; one technique per product, one direction. `.btn-flat{background:#3b6cf0;border-radius:8px;box-shadow:0 4px 0 #2748b0}` and `:active{transform:translateY(4px);box-shadow:0 0 0 #2748b0}`. A card is one shade lighter than the page, a well one darker than the card.

Overlap: a card rides up over a hero by 48 to 96px (`margin-top:-4rem`), an image overflows its box by 16 to 32px, an avatar crosses a banner with a 3 to 4px ring in the page colour, stacked avatars `-8px` with 2px rings. Do not overlap text and detailed imagery; cut overlaps on phones. Do not stack a border and a big shadow. A ring `0 0 0 1px` takes no layout space. Dark mode: lighter surfaces for elevation, shadow alpha 0.4 to 0.6 on popovers. Many large shadows in long lists cost paint time.

## Components and states

Every control has five looks before it ships, plus selected where it applies.

| State | Value | Do not |
|---|---|---|
| Hover | Fill 5 to 10 percent lighter or darker (HSL lightness); optional one shadow level up | Change size, padding or border width |
| Focus | `:focus-visible` ring 2px, offset 2px, 3:1 against surroundings | Remove the outline with no replacement |
| Active | One step darker than hover, shadow removed or inset, no lift | Leave identical to hover |
| Disabled | Opacity .4 to .5 or flat grey fill, `cursor:not-allowed`, `pointer-events:none`, no hover | Grey only the text |
| Selected | Tinted fill plus a second cue (check, bar, weight) | Colour alone |

```css
.btn { transition:background-color .15s ease-out, box-shadow .15s ease-out; }
.btn:hover { background:var(--primary-hover); }
.btn:focus-visible { outline:2px solid var(--focus); outline-offset:2px; }
.btn:active { background:var(--primary-pressed); box-shadow:none; }
.btn:disabled { opacity:.45; cursor:not-allowed; pointer-events:none; }
```

- Form fields: 40px (compact) or 48px (roomy) total height, 44px or more on touch; padding, not a smaller font. Off-white fill one or two steps off the page plus a 1px border at 3:1. Width hints the answer length. Label above (quiet, small), helper below in tertiary grey, error in the danger shade with an icon.
- Form on a coloured or dark area: put it in a light panel inside the area. Else light fields, text in a tint of the area's hue, a contrasting primary.
- Search or filter form: button at the row end, same height as the fields, with an icon; extra option in a tinted box; styled checkboxes, radios, selects in the brand colour.
- Icons: 16px beside text and inside buttons, 20 to 24px stand-alone and in nav; one stroke width; gap to the label 6 to 8px; solid variants at 16px and below; centre by visual weight (a play triangle 1px right). Large slot: a 24px icon in a 48px tinted shape.
- Cards built from data: show data as what it is (stars, badge, image), drop labels the value explains, combine fields ("Jo Lee, Designer"), soft-fill secondary actions, brand-coloured text link with a chevron for "view". Zebra stripes instead of row borders.
- Marketing sections: alternate white, pale tint, white; one brand band for sign-up; darker or tinted footer with small bold uppercase column headings and a legal strip under a hairline.

## Images and finishing

- Good photos or none: tight crop, one tone across the set, alt text for meaning, empty alt for decoration. No photo: illustration, pattern, large type or a coloured block.
- Text over images, in order: overlay, flatter image, colour layer, soft shadow, panel, or beside the image. Check the brightest area. Text over a photo is weight 600 or more and 18px or larger. Keep a solid fallback colour.

```css
.hero { background:linear-gradient(to top,rgba(0,0,0,.65),rgba(0,0,0,0) 60%),url(hero.jpg) center/cover; background-color:#1f2937; }
.hero h1 { color:#fff; text-shadow:0 1px 24px rgba(0,0,0,.4); }  /* flatter image: filter:contrast(.8) brightness(.9) */
```
- Icons at drawn size (16, 20, 24px), within 1.5x. Icon colour a step lighter than adjacent text, never pure black. Pair nav icons with text.
- Screenshots: not shrunk whole. Capture narrow, crop and bleed off the edge, or redraw simplified; text at least 12px at display size; add a frame or soft shadow.
- User images: `aspect-ratio:4/3; object-fit:cover; background:var(--grey-100); border-radius:8px`, an inner ring `box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)` on a clipped wrapper (not a solid border), always an overlay under text, a default for missing (initials in a coloured circle).
- Accent borders: 4px top on a card, 4px left on an alert, 2 to 3px under the active tab, 3px left on a selected row, 48px by 4px bar under a heading, 4 to 6px full-width top strip. Put the accent on a pseudo-element when the card has radius.
- Backgrounds: alternate white and `grey-50`; gradient of two hues under 30 degrees apart (`linear-gradient(135deg, hsl(222 80% 52%), hsl(240 75% 56%))`); patterns within 5 to 10 lightness points of the background; blurred brand-tint circles. Never lower text contrast.
- Empty state: icon or illustration (in a tinted shape), heading "No invoices yet", one line of help, one primary action, optional secondary link. Hide filters, sort, bulk actions, search, pagination and tab counts. "No results" differs: show the query and "Clear filters". Max width 24 to 32rem, centred where content would go.
- Fewer borders, lightest first: spacing, background shade, shadow, light border (`grey-200`), solid border. Tables: light horizontal lines only, none on the last row, no vertical lines. Keep borders on inputs and focus.
- Upgrade defaults that carry meaning: check bullets, big quote mark, tinted pill badges, big number with small unit. Rethink components: radios as selectable cards, dropdowns with sections and icons, tabs as a segmented control (2 to 4 options), tables combining name over email with an avatar, stat tiles (big number, small label, trend arrow).
- Radius: controls 6px, cards 12px, pills full. Nested radius equals outer minus padding. Favicons and small avatars get their own simplified drawings.
- z-index layers: content 0, sticky 10, dropdown 20, overlay 30, modal 40, toast 50; never 9999. Transitions 100, 150, 250ms.

## Example: a list screen with a toggle, counts and an add button

```html
<main class="page"><h1>Tasks</h1>
  <p class="meta"><span class="badge">3 open</span> 5 done</p>
  <ul class="list"><li class="row"><input type="checkbox" aria-label="Done"><span class="name">Call the printer</span><span class="meta">Due 3 May</span></li></ul>
  <button class="btn btn-primary">Add task</button></main>
```
```css
.page { max-width:40rem; margin-inline:auto; padding:var(--s-8) var(--s-4); }
h1 { font-size:1.875rem; line-height:1.15; letter-spacing:-.02em; color:var(--text-primary); }
.list { margin:var(--s-6) 0; padding:0; list-style:none; background:var(--surface); border-radius:var(--r-lg); box-shadow:var(--shadow-sm); }
.row { display:flex; align-items:baseline; gap:var(--s-3); min-height:44px; padding:var(--s-3) var(--s-4); }
.row + .row { box-shadow:0 -1px 0 var(--border); }
.badge { background:var(--primary-tint); color:var(--text-primary); border-radius:var(--r-full); padding:var(--s-1) var(--s-3); font-size:.75rem; font-weight:600; }
```
## Procedure: building new UI

1. Write the user task as one sentence. Build that panel alone in plain HTML with real sample data. Rank each element primary, secondary, tertiary; mark the single primary action.
2. Pick the palette (`python3 "$SKILL_DIR/scripts/pick_palette.py" --trade NAME --mode light`, `--css` for tokens) unless a brand palette exists. Define tokens in `:root` before styling: spacing, type, weights, line heights, radii, border widths, shadows, grey, primary and status shades.
3. Lay out at 360px first, `max-width` on forms and prose. Style in greyscale (size, weight, grey lightness), squint. Spacing from the scale; between groups at least 2x within; check headings and labels for ambiguity.
4. Type from the scale: line length, line height, baseline alignment, tabular numbers.
5. Colour: primary on the main button and active state, accents for meaning only. Test every text pair. Second cue wherever colour carries meaning.
6. Depth: one shadow per role, hover and press changes. Images and icons: ratios, overlays, drawn sizes.
7. Edge states: empty, loading, error, long text, many items, disabled. Finishing touches that carry meaning; stop when clean. Run the checklist.

## Procedure: reviewing existing UI

1. Screenshot at 1440px and 375px, blur, name what you see first, second, third. Apply grayscale; list what lost meaning.
2. List every distinct font size, weight, colour, spacing value, radius and shadow in the CSS. More than the scale allows means drift.
3. Measure inside versus between spacing per group; list ambiguous labels. Check contrast, line length, line height, filled primaries per group.
4. Remove each border mentally; if nothing breaks, remove it. Check images, overlays, icon sizes, empty states.
5. Output fixes ordered by effect: hierarchy, spacing, colour, depth, details, each with the exact CSS change.

## Review checklist

- [ ] One primary action per group. Failure: two filled primary buttons side by side.
- [ ] Every text element has a rank; two or three weights; rank is not size alone. Failure: 28px, 24px, 20px stack all bold.
- [ ] Labels only where needed, quieter than values; heading size follows importance. Failure: "Email: ..." on every line.
- [ ] Destructive actions quiet until confirmed. Failure: a red filled Delete on every row.
- [ ] Spacing from the scale; between-group at least 2x within; widths fit content. Failure: 13px, 17px, 22px, or a 4-field form across 1400px.
- [ ] At most six type sizes, from the scale; line length 45 to 75; line height proportional. Failure: 15px, 17px, 19px.
- [ ] Mixed-size rows on a baseline; numbers right-aligned and tabular. Failure: ragged price column.
- [ ] Nine shades per colour, tinted greys, vivid ends. Failure: hex values scattered in components.
- [ ] Text 4.5:1 (3:1 large); no grey on colour; meaning has a second cue. Failure: a red border as the only error signal.
- [ ] Shadows from the five-level set, light from above, elevation changes on hover and press; few borders.
- [ ] Images fixed ratio with overlay under text; icons at drawn size; empty states have message, visual, action.
- [ ] Radii consistent per element class; every control has hover, focus, active, disabled; tap targets 44px on touch.
- [ ] Works in greyscale and at 375px.

## Quick decisions

| If | Then |
|---|---|
| Two things compete for attention | Soften the weaker one (lighter grey, lighter weight, ghost style) |
| White text on a colour fails 4.5:1 | Darken the fill one or two shades, or flip to dark text on a light tint |
| Text sits on a photo | Add a gradient overlay, then check the brightest area |
| A shadow looks muddy | Lower alpha, raise blur, add negative spread, tint toward the background hue |
| A card on white has no edge | Add a hairline ring: `0 0 0 1px rgba(0,0,0,.05)` |
| A form looks lost on a wide page | Cap at 480 to 640px, centre, or add a description column |
| A destructive button is on every row | Make it a tertiary red text link, confirm in a dialog |

## Fallback token cheat sheet

Use this only when no library palette fits and no brand palette exists. A workable default, to adjust per product:

```css
:root {
  --text-primary: hsl(222 35% 10%);   --text-secondary: hsl(220 11% 36%);  --text-tertiary: hsl(220 9% 46%);
  --surface: #fff;  --surface-sunken: hsl(220 27% 98%);  --border: hsl(220 20% 89%);
  --primary: hsl(219 82% 53%);  --primary-hover: hsl(222 80% 45%);  --primary-tint: hsl(213 100% 96%);
  --radius-control: 6px;  --radius-card: 12px;
  --focus: hsl(219 82% 53%);  /* :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; } */
}
```
Text on white: primary about 18:1, secondary about 7:1, tertiary about 4.8:1 (computed). Recheck after editing any value. Example greys 50 to 900: `hsl(220 27% 98%)`, `220 24% 95%`, `220 20% 89%`, `220 16% 80%`, `220 11% 62%`, `220 9% 46%`, `220 11% 36%`, `220 15% 26%`, `220 22% 17%`, `222 35% 10%`.

## Running the palette picker

The scripts are in the `scripts` folder next to this SKILL.md. Run them with the full path: the skill's base directory (shown when the skill loads, or the folder this file is in) plus `scripts/NAME.py`. Do not rely on the current directory.

```
SKILL_DIR="/absolute/path/to/this/skill"
python3 "$SKILL_DIR/scripts/pick_palette.py" --trade bakery --mode light
```

If the script cannot be found or Python is not available, read `references/palette-index.md` (one line per palette), pick an id, then search `references/palettes.json` for `"id": "THE-ID"` and read only the lines of that one object (30 to 60 lines). Never read the whole JSON.
