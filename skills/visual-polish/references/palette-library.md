# Palette library

A set of 40 checked palettes, our own, designed from colour reasoning. Pick one before you invent colours. Data: `references/palettes.json`. Picker: `scripts/pick_palette.py`. Index: `references/palette-index.md`.

## When to use it

- You start a page, site or product and there is no brand palette.
- You are about to type the first hex value. Run the picker first.
- A palette you invented looks generic, muddy or too blue.

## When not to use it

- An existing brand palette wins. Keep the brand colours and use sections 5 to 8 below to expand them.
- A screen inside an app that already has tokens: use the tokens.
- Logo or brand identity work.

## 1. Run the picker

The script is in the `scripts` folder next to `SKILL.md`, one folder up from this file. Run it with the full path, not the current directory. `SKILL.md` ("Running the palette picker") shows the fallback when Python is missing: read `references/palette-index.md`, pick an id, then read only that one object from `palettes.json`.

```
SKILL_DIR="/absolute/path/to/this/skill"
python3 "$SKILL_DIR/scripts/pick_palette.py" --list
python3 "$SKILL_DIR/scripts/pick_palette.py" --trade bakery --mode light
python3 "$SKILL_DIR/scripts/pick_palette.py" --tag earthy --tag quiet --count 2
python3 "$SKILL_DIR/scripts/pick_palette.py" --direction heritage-green --mode dark
python3 "$SKILL_DIR/scripts/pick_palette.py" --id harbour-morning --css
```

- `--trade`, `--tag` and `--direction` narrow the choice. Repeat `--tag` or `--direction` to require more than one. `--mode` picks light or dark. `--count` sets how many to show (default 3).
- The same query always gives the same answer. Pass `--seed 2` to rotate to different matches.
- With no exact match the script drops the tag and direction filters, then the mode filter, then the trade, and says which. It never prints nothing.
- `--css` prints role tokens, the border and link colours, and the fields.
- `--check` validates the data. Run it after any edit to `palettes.json`. The design rules (colour tint, hue spread, contrast floors, tag and trade counts) are enforced by `scripts/check_palette_design.py`.
- To change the library, edit `references/palettes.raw.json`, then run `scripts/build_palettes.py`, then `pick_palette.py --write-index`, then `scripts/check_palette_design.py`.

Pick one palette from the three shown. Do not blend two palettes.

## 2. Read a palette

| Key | Meaning |
|---|---|
| `bg` | Page background. |
| `surface` | One step off the page: cards, tiles, inputs. |
| `ink` | Body and heading text. |
| `muted` | Secondary text. Passes 4.5:1 on `bg`. |
| `accent` | The one colour that acts: button, link, marker. |
| `accentInk` | Text on an accent fill. Passes 4.5:1. |
| `fields` | Alternate section backgrounds, each with its own text colour. |
| `note` | How the colours share the page. Follow it. |
| `mode` | `light` or `dark`, from the luminance of `bg`. |
| `contrast` | Computed WCAG ratios. `fields` lists each field's ink on its bg. |
| `accentUse` | Where the accent may be text. See section 7. |

The library holds 26 light and 14 dark palettes. Every neutral (`bg`, `surface`, `ink`, `muted`) carries a slight tint of one hue, so no palette uses a flat grey. `surface` is a quiet step from `bg` (1.04 to 1.25:1). `ink` passes 7:1 on both.

## 3. What each tag means

A palette has one or two tags. Counts in brackets.

- `quiet` (14): restrained paper, near-black ink, one muted accent on the button and links. The safe choice for software, law, clinics and finance.
- `warm` (10): cream, sand, ivory or peach paper with brown-black ink. Human and inviting. Good for food, hotels, retail and weddings.
- `cool` (8): white, grey-blue or pale violet paper with a teal, blue or violet accent. Clear and technical.
- `bold` (8): a vivid accent used as a fill, and often a strong colour band. Use big type and few sections. Strong for retail, games and agencies.
- `earthy` (7): lichen, moss, parchment, clay and walnut. Physical, craft and food. Photos supply the other colours.
- `inky` (14): every dark palette. A tinted near-black page (blue-black, green-black, brown-black, plum-black or graphite) with light text and cards one step lighter. The accent is small: one button, a few markers.
- `soft` (10): pale tinted paper (rose, mint, lilac, peach, heather) with a gentle accent. Calm and friendly. Never put two tints side by side.
- `sharp` (9): crisp contrast and a deep or hot accent on a clean page. Spare layouts, thin rules, short copy.

## 3b. What each direction means

A direction is a current colour idea. Each palette follows one or two. Filter with `--direction SLUG`. The check script tests every tag against the palette's real colours, so a palette is never tagged loosely.

| Slug | What it is | Suits | Palettes |
|---|---|---|---|
| `off-white-ground` | Near-white page with a faint warm or cool tint, never stark white | calm SaaS, wellness, editorial | 8 |
| `stone-oat` | Warm stone or oat page, low saturation, in place of white | dashboards, tools | 6 |
| `celery` | Fresh green that leans yellow, medium saturation, on white or oat | wellness, consumer | 2 |
| `pale-sage` | Pale grey-green page or band | heritage, craft | 3 |
| `heritage-green` | Deep green with copper or tan beside it | premium, editorial | 3 |
| `deep-teal` | Teal and aqua, dark to mid | health, packaging, innovation | 4 |
| `clay` | Terracotta or copper accent, mid tone | shops, craft | 2 |
| `rose-plum` | Dusty rose and plum, mid to dark | beauty, lifestyle | 5 |
| `powder-blue` | Pale grey-blue page, or a clear bright blue | trust-first sites, fintech | 3 |
| `one-loud-accent` | One very saturated accent on a calm page | SaaS, finance | 7 |
| `brights` | Three loud colours (accent plus two bands) on a light page | youth, beauty, entertainment | 2 |
| `designed-dark` | Tinted charcoal layers, never black, one bright highlight | streaming, dev tools | 11 |
| `pastel-blend` | Two pale bands, such as green and pink, that sit together | hero sections, onboarding | 3 |

Pair a direction with a mode and a trade: `--direction pastel-blend --trade saas`, or `--direction heritage-green --mode dark`. A direction says what the colours are doing. A tag says the mood. Use both when the first search is too wide.

## 4. How to choose

1. Trade first. Run `--trade`. Use the trade to cut the list, not to decide. Counts by mode: bakery is all light (6), clinic all light (6), law mostly light (7 of 11), saas mostly light (7 of 11), game mostly dark (4 of 7), ai mostly dark (5 of 8). Devtool, hotel and restaurant have both.
2. Mood and direction next. Quiet and trustworthy: `quiet`, `sharp`. Warm and human: `warm`, `earthy`. Bold and playful: `bold`, `soft`. Premium and moody: `inky`. Clear and technical: `cool`. A named look, such as one loud accent or a pastel pair: `--direction`.
3. Content type. Long reading and forms need a light palette. Dashboards and tools can go either way. Showing work, games or video favours dark.
4. Imagery. Many photos: `quiet`, `inky` or `earthy`, because the UI stays out of the way. No photos: `bold` or a palette with `fields`, because the colour must carry the page.
5. Mode last. Ask for light by default. Ask for dark only when the content or the trade asks for it. Build the other mode later (section 6).

If two palettes tie, take the one with fewer `fields`. Fewer fields means fewer decisions.

## 5. Use `fields` for section changes

- A field is a full-width section background and the text colour for it. Use it for a hero, a feature band, a quote or the footer.
- Use fields in the order the note describes. A palette with one field usually means: one inverted band or the footer, not many.
- Do not tint between fields. Do not put the page `surface` cards on a field. Cards on a field use the field's ink and a hairline.
- Every field ink passes 4.5:1 on its field. Read the ratio in `contrast.fields`.
- A palette with no fields keeps one background. Change section with space and `surface`, not with new colours.
- Keep the accent button on a field only if the accent still passes 3:1 against that field. Check it. If not, use the field's ink as the button fill and the field colour as the label.

## 6. Expand a palette into a full token set

The palette gives six colours. A product needs more. Follow `colour.md` and build these in order.

1. Neutral ramp, ten steps (50, 100, then 200 to 900). Pin four steps to the palette, then fill the rest by even steps in HSL between the pins. Light palette: 50 is `bg`, 100 is `surface`, 600 is `muted`, 900 is `ink`. Dark palette: 50 is `ink`, 400 is `muted`, 800 is `surface`, 900 is `bg`. The grey then carries the palette's own temperature, as in `colour.md` section 9.
2. Accent ramp, nine steps (100 to 900). The palette accent is step 500. Fill lighter steps toward 95 percent lightness and darker steps toward 12 percent. Raise saturation toward the ends. Rotate hue 10 to 14 degrees toward the nearest bright hue on the light side and the nearest dark hue on the dark side. Cap saturation of the pale steps near 62 percent so they do not glow.
3. Status colours, three steps each: a tint (background), a mid step (icon or border, 3:1 on the page) and a text step (4.5:1 on its tint and on the page). Success hue 152, warning 38, danger 4, info 214 suit a cool palette. For a warm palette move success toward 130 and danger toward 8. Keep saturation near the palette accent, not above it.
4. Counterpart mode. Read the same neutral ramp from the other end. Dark counterpart of a light palette: `bg` is grey-900, `surface` grey-800, text grey-50. Light counterpart of a dark palette: `bg` is grey-50, text grey-900. Use a lighter accent step on dark (300 to 500) and a darker one on light (500 to 800). Never reuse the other mode's accent step without checking.
5. Borders. `--border` is a quiet divider (grey-200 on light, grey-700 on dark). `--border-strong` is for inputs and must be 3:1 against the page (grey-500 in both examples below).
6. Interaction states. Hover is one step toward the ink end of the accent ramp on light (500 to 600), one step lighter on dark. Pressed is one or two steps further. Focus ring: one form everywhere, `outline: 2px solid var(--focus); outline-offset: 2px` on `:focus-visible`. The focus colour needs 3:1 on the page.
7. Test every pair. Text 4.5:1, borders, icons and the focus ring 3:1. Each CSS block below was run through a contrast check: 30 pairs per mode, all pass.

### Worked example, light palette (`harbour-morning`, Harbour morning)

Source: bg #f5f9fc, surface #e4eff9, ink #223342, muted #536473, accent #1667af, accentUse text. Light is the default; the dark counterpart is the `[data-theme="dark"]` block.

```css
/* harbour-morning. Neutral pinned to the palette; accent is step 500. */
:root {
  --grey-50:#f5f9fc; --grey-100:#e4eff9; --grey-200:#bbd4eb; --grey-300:#96b8d7; --grey-400:#789dbe;
  --grey-500:#5e819f; --grey-600:#536473; --grey-700:#415464; --grey-800:#314354; --grey-900:#223342;
  --blue-100:#eaf6fa; --blue-200:#b0d9ec; --blue-300:#65bcef; --blue-400:#2696e6; --blue-500:#1667af;
  --blue-600:#104f93; --blue-700:#0b3976; --blue-800:#072658; --blue-900:#041539;
  /* roles */
  --bg: var(--grey-50);
  --surface: var(--grey-100);
  --border: var(--grey-200);
  --border-strong: var(--grey-500);
  --text-primary: var(--grey-900);
  --text-secondary: var(--grey-600);
  --text-tertiary: var(--grey-600);
  --primary: var(--blue-500);
  --primary-ink: var(--grey-50);
  --primary-hover: var(--blue-600);
  --primary-pressed: var(--blue-700);
  --primary-tint: var(--blue-100);
  --link: var(--blue-500);
  --link-hover: var(--blue-700);
  --focus: var(--blue-500);
  --success-bg: #e3fcf1; --success-icon: #249962; --success-text: #1c784d;
  --warning-bg: #fcf3e3; --warning-icon: #ae7d29; --warning-text: #8c6521;
  --danger-bg: #fce5e3; --danger-icon: #d8625a; --danger-text: #be362d;
  --info-bg: #e3eefc; --info-icon: #4d88d5; --info-text: #2c69ba;
}

[data-theme="dark"] {
  --bg: var(--grey-900);
  --surface: var(--grey-800);
  --border: var(--grey-700);
  --border-strong: var(--grey-500);
  --text-primary: var(--grey-50);
  --text-secondary: var(--grey-300);
  --text-tertiary: var(--grey-400);
  --primary: var(--blue-300);
  --primary-ink: var(--grey-900);
  --primary-hover: var(--blue-200);
  --primary-pressed: var(--blue-100);
  --primary-tint: var(--blue-900);
  --link: var(--blue-300);
  --link-hover: var(--blue-200);
  --focus: var(--blue-300);
  --success-bg: #0e3a25; --success-icon: #26a168; --success-text: #2fc67f;
  --warning-bg: #3a2a0e; --warning-icon: #b6832b; --warning-text: #d6a651;
  --danger-bg: #3a110e; --danger-icon: #da6a62; --danger-text: #e69994;
  --info-bg: #0e213a; --info-icon: #568ed7; --info-text: #8bb2e4;
}
```

Resulting pairs, light then dark: primary text on `bg` 12.24 and 12.24, secondary text 5.77 and 6.25, link 5.52 and 6.17, strong border 3.88 and 3.16, focus ring 5.52 and 6.17. The button label is `--primary-ink` on `--primary`; both modes pass 4.5:1. In dark mode the accent moves to step 300, because step 500 is too dark on a dark page.

### Worked example, dark palette (`ink-amber`, Ink and amber)

Source: bg #0d121c, surface #151d2e, ink #e5e9f0, muted #8490a6, accent #dd9f0e, accentUse text. Dark is the default; the light counterpart is the `[data-theme="light"]` block. The neutral ramp runs the other way: 900 is the page. The accent is warm on a blue page, so the amber ramp has no blue in it and the neutrals carry all the blue.

```css
/* ink-amber. Neutral pinned to the palette; accent is step 500. */
:root {
  --grey-50:#e5e9f0; --grey-100:#cbd2df; --grey-200:#b2bccd; --grey-300:#9ba6ba; --grey-400:#8490a6;
  --grey-500:#5e7092; --grey-600:#435374; --grey-700:#2a3852; --grey-800:#151d2e; --grey-900:#0d121c;
  --amber-100:#faf9ea; --amber-200:#eee6b8; --amber-300:#f9dd6f; --amber-400:#f4c535; --amber-500:#dd9f0e;
  --amber-600:#b77a09; --amber-700:#8f5805; --amber-800:#663902; --amber-900:#3d1f01;
  /* roles */
  --bg: var(--grey-900);
  --surface: var(--grey-800);
  --border: var(--grey-700);
  --border-strong: var(--grey-500);
  --text-primary: var(--grey-50);
  --text-secondary: var(--grey-400);
  --text-tertiary: var(--grey-400);
  --primary: var(--amber-500);
  --primary-ink: var(--grey-900);
  --primary-hover: var(--amber-400);
  --primary-pressed: var(--amber-600);
  --primary-tint: var(--amber-900);
  --link: var(--amber-500);
  --link-hover: var(--amber-400);
  --focus: var(--amber-500);
  --success-bg: #0e3a25; --success-icon: #1c784d; --success-text: #2ab272;
  --warning-bg: #3a2a0e; --warning-icon: #886220; --warning-text: #c28c2e;
  --danger-bg: #3a110e; --danger-icon: #be362d; --danger-text: #d8625a;
  --info-bg: #0e213a; --info-icon: #2c69ba; --info-text: #518bd6;
}

[data-theme="light"] {
  --bg: var(--grey-50);
  --surface: var(--grey-100);
  --border: var(--grey-200);
  --border-strong: var(--grey-500);
  --text-primary: var(--grey-900);
  --text-secondary: var(--grey-600);
  --text-tertiary: var(--grey-600);
  --primary: var(--amber-800);
  --primary-ink: var(--grey-50);
  --primary-hover: var(--amber-900);
  --primary-pressed: var(--amber-900);
  --primary-tint: var(--amber-100);
  --link: var(--amber-800);
  --link-hover: var(--amber-900);
  --focus: var(--amber-800);
  --success-bg: #e3fcf1; --success-icon: #1f8455; --success-text: #186742;
  --warning-bg: #fcf3e3; --warning-icon: #956b23; --warning-text: #74531b;
  --danger-bg: #fce5e3; --danger-icon: #d04339; --danger-text: #a52f27;
  --info-bg: #e3eefc; --info-icon: #3075cf; --info-text: #25599d;
}
```

Resulting pairs, dark then light: primary text 15.39 and 15.39, secondary text 5.82 and 6.32, link 8.07 and 8.02, strong border 3.76 and 4.10, focus ring 8.07 and 8.02. In light mode the accent drops to step 800 for the fill and the link, because the dark-mode accent is too pale on a light page.

## 7. Handle `accentUse`

`accentUse` says what the accent may do on `bg`. It is computed from accent against bg.

- `text` (36 palettes, 4.5:1 or more): the accent may colour links, small text and icons.
- `large-and-ui` (4 palettes, 3 to 4.5): use it for fills, headings at 24px or larger, icons, borders and the focus ring. Not for body links. For links use a darker step of the ramp that reaches 4.5:1.
- `fill-only` (under 3): no palette in this library falls here, because the check rejects any accent under 3:1. If you build your own palette and the accent is that pale, use it only as a fill.

Recipe for a `large-and-ui` palette, with `orchid-pop` (bg #fdf9fb, surface #fbebf3, ink #4c2739, accent #ee2fa2, accent on bg 3.62):

1. Button: fill with the accent, label with `accentInk` (5.06:1 here).
2. Links: use the darker accent step that reaches 4.5:1. Step 600, #d70e7d, is 4.74 on `bg` but only 4.30 on `surface`. Step 700, #a40957, gives 7.30 on `bg` and 6.63 on `surface`, so links take step 700. Or use the ink, underlined.
3. Thin borders and the focus ring: the accent itself passes 3:1 (3.62 on `bg`, 3.29 on `surface`). Use it, or step 600.
4. Do not build the pale steps (100 to 400) for a bright accent. They sit too close to `bg`. Take tints from `surface`.
5. Run `--css`. It prints a `--link` mixed toward the ink until it reaches 4.5:1, and a focus colour that passes 3:1.

## 8. Check before you ship

- [ ] The palette came from the picker, or an existing brand palette was kept.
- [ ] Grey ramp is pinned to `bg`, `surface`, `muted` and `ink`, not a default grey.
- [ ] Links and small text use a step that passes 4.5:1 on the surface they sit on.
- [ ] Fields are used only as the note describes.
- [ ] The accent is on one action per screen, as the note says.
- [ ] The other mode, if shipped, was computed, not inverted.
- [ ] `pick_palette.py --check` passes if the data changed (run `--write-index` first).
