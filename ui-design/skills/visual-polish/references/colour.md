# Colour

How to build a palette that works, and how to use it with good contrast and no colour-only meaning.

Contents
1. Use HSL, not hex, to think
2. What a UI palette contains
3. Build the greys
4. Primary and accent colours
5. Define nine shades up front
6. Procedure to build a shade ramp
7. Saturation at the extremes
8. Perceived brightness and hue rotation
9. Tinted greys and temperature
10. Accessible contrast without ugliness
11. Never rely on colour alone
12. Using colour in components
13. Example ramp
14. Dark mode notes
15. Review table
16. Edge cases and trade-offs
17. Proportions, perceptual colour and panels

## 1. Use HSL, not hex, to think

HSL has three parts you can reason about: hue (0 to 360, the colour), saturation (0 to 100 percent, how vivid) and lightness (0 to 100 percent, how bright).

Why: Hex and RGB give you no handle. With HSL you can say "same colour, darker" or "same brightness, different hue". Keep tokens in `hsl()` or convert them at the end.

Warning: HSL lightness is not perceived brightness. Yellow at 50 percent lightness looks much brighter than blue at 50 percent. See section 8.

## 2. What a UI palette contains

| Group | Count | Use |
|---|---|---|
| Greys | 8 to 10 shades | Text, backgrounds, borders, disabled |
| Primary colour | 5 to 10 shades | Buttons, links, active states, focus rings |
| Accent colours | 1 to 3 hues, 5 to 10 shades each | Success (green), warning (yellow or amber), danger (red), info (blue), plus a brand accent |

A real product needs more than you expect: pale backgrounds for alerts, dark text for badges, borders and hover states each want their own shade. Plan shades before you start.

Rule: Do not add colours ad hoc. If a new colour is needed, add a shade to a ramp, and use it everywhere.

## 3. Build the greys

Greys do most of the work. Build them first.

Procedure:
1. Choose the darkest grey. It must be a near-black for text (for example `hsl(220 25% 12%)`).
2. Choose the lightest grey. It must be near-white for backgrounds (for example `hsl(220 30% 97%)`).
3. Choose a mid grey that meets 4.5:1 against white (about `hsl(220 10% 40%)`).
4. Fill the in-between steps to get 8 to 10 shades. Steps should look evenly spaced. Check by eye on a swatch strip.

Mapping:
| Shade | Use |
|---|---|
| 50 or 100 | Page background, table stripe |
| 200 | Borders, dividers, disabled backgrounds |
| 300 | Input borders, stronger dividers |
| 400 | Placeholder, disabled text, icons (not for body text) |
| 500 | Tertiary text, icons (check 4.5:1) |
| 600 | Secondary text |
| 700 | Body text |
| 800 to 900 | Headings, primary text |

Rule: three text greys are enough: dark for primary, mid for secondary, light for tertiary. More than four shades of text on one screen look arbitrary.

## 4. Primary and accent colours

Primary colour: pick one that fits the personality (see process-and-systems.md) and works as a button background with white text at 4.5:1 or better.

Accents:
- Success: green. Warning: yellow or orange. Danger: red. Info: blue (may equal the primary).
- Each accent needs light tints (background of an alert or badge), mid shades (icon, border) and dark shades (text on the tint).
- Do not use grey for secondary, text on colour: build the shades from the same hue.
- Reserve accent colours for meaning. Decorative colour belongs to the primary and the greys.
- Many hues used at once look childish. Use one primary, plus semantic accents only when needed.

## 5. Define nine shades up front

Each colour (grey included) gets nine shades named 100 to 900 (the number is the darkness). Name tokens by number, not role: `--blue-100` to `--blue-900`.

Shade guide:
| Name | Role |
|---|---|
| 100 | Tinted background (alerts, badges, selected row) |
| 200 | Subtle border, hover background |
| 300 | Border on a coloured area, disabled |
| 400 | Icon on light background |
| 500 | Base. Fill for buttons, links on white if it passes contrast |
| 600 | Button hover, links |
| 700 | Pressed state, text on a tint (check contrast) |
| 800 | Text on a 100 tint |
| 900 | Darkest, text on a 100 tint, headings in colour |

If you need a 950 or a 50, add it to the ramp. Do not add one-off values in components.

## 6. Procedure to build a shade ramp

1. Pick the base (500): a colour that works as a button fill, not too pale and not too dark. Check white text on it.
2. Pick the darkest (900): usable as text on a 100 background. Check 7:1 or better.
3. Pick the lightest (100): the pale tint for backgrounds, still visibly tinted against white.
4. Fill 700 and 300 between base and ends.
5. Fill 800, 600, 400 and 200.
6. Put the swatches in a strip. Adjust lightness steps until they look even. Add more saturation toward the ends (section 7) and rotate hue (section 8).
7. Test real usage: a button, a badge, an alert, a link.
8. Freeze it.

Workable lightness targets in HSL (adjust by eye): 100 at 95%, 200 at 88%, 300 at 78%, 400 at 66%, 500 at 54%, 600 at 46%, 700 at 38%, 800 at 28%, 900 at 18%.

## 7. Saturation at lightness extremes

Rule: As lightness approaches 0 or 100 percent, raise saturation. Otherwise the colour looks washed out.

Reason: At extreme lightness, a given saturation produces a colour that is nearly grey or white. Colours at both ends lose character unless you push saturation up.

Example, blue ramp (hue 220):
```css
--blue-100: hsl(215 90% 96%);
--blue-300: hsl(215 85% 78%);
--blue-500: hsl(218 80% 55%);
--blue-700: hsl(222 82% 38%);
--blue-900: hsl(225 85% 20%);
```
Saturation in the middle may stay lower than at the ends. Check the strip: if the ends look dull or chalky, add 5 to 15 saturation points.

Watch for too much saturation on greys: keep them subtle (section 9).

## 8. Perceived brightness and hue rotation

Rule: Colours with the same HSL lightness have different perceived brightness. Yellow, cyan and green look bright. Blue, red and purple look dark.

Effect: A ramp of lightness alone looks washed out for lights and muddy for darks.

Technique: Rotate the hue slightly as you go.
- To lighten a colour, rotate toward the nearest bright hue: yellow (60), cyan (180) or magenta (300).
- To darken a colour, rotate toward the nearest dark hue: red (0), green (120) or blue (240).
- Rotate 10 to 20 degrees at the ends. More than about 30 starts to change the colour's identity. Treat these as workable defaults.

Examples:
- Blue: lighter shades drift to cyan (hue goes down, from 220 to 205), darker shades drift to indigo (hue goes up, 220 to 235).
- Yellow: darker shades drift toward orange or brown (hue goes down from 50 toward 35), because dark yellow is olive and muddy.
- Red: lighter shades drift toward orange or pink, darker toward a deep wine.

Check with the grayscale filter. A good ramp has smoothly increasing darkness in grayscale.

## 9. Tinted greys and temperature

Pure grey (zero saturation) looks cold and flat. Tint the greys with a small saturation.

- Cool greys (hue 200 to 240, saturation 8 to 20 percent) feel modern, techy, calm.
- Warm greys (hue 30 to 60, saturation 5 to 15 percent) feel friendly, editorial, soft.
- Match the grey hue to the primary hue for a coherent look, or use the opposite temperature for contrast.
- Raise saturation of the lightest and darkest greys slightly so the tint stays visible (section 7).
- Do not tint so much that text looks coloured. Check by placing the greys beside a pure neutral.

## 10. Accessible contrast without ugliness

Thresholds (WCAG 2.x):
- Normal text: 4.5:1.
- Large text (24px, or 18.66px and bold): 3:1.
- Icons and borders that carry meaning (input border, focus ring): 3:1 against the neighbour.
- Preferred for body text: 7:1.

Problem: Meeting contrast with tinted backgrounds often leads to dark grey bricks. These techniques keep the look light.

1. Flip the contrast. Instead of white text on a mid-tone fill (which needs a very dark fill), use dark text on a light tint. A badge: background `blue-100`, text `blue-800`.
2. Rotate the hue. For a lighter-looking tone that meets contrast, move toward a bright hue (section 8) and lower saturation a little, so a mid-tone shade works with white text.
3. Darken the fill rather than enlarging the text. A button fill at 600 instead of 500 usually passes.
4. Use a tint of the background hue for secondary text on a coloured area (for example blue-200 on blue-800), not grey and not white with opacity.
5. On photos, use an overlay (see images-and-finishing.md), not text colour fixes.
6. Choose a darker grey for tertiary text. A light grey fails first.
7. For white text on a bright accent (yellow, cyan), flip: use dark text on the bright fill.

Check contrast on every text and background pair. Use a checker, or compute it:

```js
function lum([r,g,b]){const f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function ratio(a,b){const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)}
// ratio([255,255,255],[37,99,235]) -> about 5.2
```

## 11. Never rely on colour alone

Rule: Any meaning carried by colour must also appear in another way: icon, text, position, shape, pattern or weight.

Cases:
| Where | Colour only (bad) | Fix |
|---|---|---|
| Form error | Red border | Red border plus icon plus message text |
| Status in a table | Green and red dots | Dot plus word ("Paid", "Overdue") or distinct icons |
| Trend | Green or red number | Up or down arrow plus sign |
| Link in prose | Blue text only | Underline too |
| Selected tab | Slightly bluer label | Underline bar or weight change |
| Chart lines | Several hues | Different lightness, dash patterns or direct labels |
| Required field | Red label | Asterisk or "(required)" text |

Test: apply `filter: grayscale(1)` to the page. Everything must still be understandable. Ensure adjacent chart series differ in lightness, not only in hue, because about 1 in 12 men has some colour vision difference (a commonly cited estimate).

## 12. Using colour in components

- Primary button: 500 or 600 fill, white text. Hover: one shade darker. Focus ring: 2px outline with a 2px offset, in a shade that reaches 3:1 on the page (500 or darker on a light page).
- Secondary button: white fill, grey-300 border, grey-700 text.
- Alert: 100 background, 300 border or 4px left accent in 500, icon in 500, text in 800.
- Badge: 100 background, 800 text, no border.
- Link: 600 on white, underline on hover or always in prose.
- Selected row: primary-100 background, no border.
- Input: grey-300 border, primary-500 border on focus plus ring.
- Disabled: grey-200 fill, grey-400 text, no shadow.

## 13. Example ramp

```css
:root {
  --grey-50:  hsl(220 27% 98%);
  --grey-100: hsl(220 24% 95%);
  --grey-200: hsl(220 20% 89%);
  --grey-300: hsl(220 16% 80%);
  --grey-400: hsl(220 11% 62%);
  --grey-500: hsl(220 9% 46%);
  --grey-600: hsl(220 11% 36%);
  --grey-700: hsl(220 15% 26%);
  --grey-800: hsl(220 22% 17%);
  --grey-900: hsl(222 35% 10%);
  --blue-100: hsl(213 100% 96%);
  --blue-500: hsl(219 82% 53%);
  --blue-600: hsl(222 80% 45%);
  --blue-800: hsl(226 78% 28%);
  --red-100:  hsl(5 100% 96%);
  --red-600:  hsl(2 72% 46%);
  --red-800:  hsl(358 70% 28%);
}
```
Tune by eye. These are a workable default.

## 14. Dark mode notes

- Do not invert. Build a dark ramp for surfaces: page `grey-900`, card `grey-800`, raised `grey-700`. Higher elevation is lighter.
- Text: `grey-100` for primary, `grey-300` for secondary, `grey-400` for tertiary.
- Borders matter more than shadows in dark mode.
- Lower saturation of bright accents by 10 to 20 percent so they do not vibrate against dark backgrounds.
- Pure white text on pure black is harsh. Use off-white on a dark grey.

## 15. Review table

| Check | Fail looks like |
|---|---|
| Nine shades per colour exist | Ad-hoc hex in components |
| Greys tinted | Dead neutral grey `#808080` |
| Ends of ramps vivid | Chalky 100 and muddy 900 |
| Text pairs pass | Grey 400 body copy |
| No grey on colour | Grey caption on blue banner |
| Meaning has a second cue | Red border only |
| Accent colours reserved for meaning | Five hues on a settings page |

## 16. Edge cases and trade-offs

- A brand colour that fails contrast: keep it for large shapes and fills, and use a darker shade for text and links.
- Yellow and cyan fills need dark text. Do not force white.
- Too many saturated hues next to each other vibrate. Keep a quiet grey surround.
- Colour tools: automated ramp generators help as a first pass. Always tune the strip by eye.
- Gradients: keep the two hues less than 30 degrees apart (see images-and-finishing.md).
- Check on a low-quality monitor or a phone outside. Light borders and pale tints vanish first.

Palette library: before you invent a palette, read the palette index (`SKILL.md`, "Applying a library palette") and expand a library palette as `palette-library.md` describes. This file explains the rules the expansion follows.

## 17. Proportions, perceptual colour and panels

- A workable proportion for a screen: about 60 percent neutral (page, panels), 30 percent primary (nav, headings, key UI), 10 percent accent (calls to action, alerts, badges). It is a guide, not a limit. If the accent covers more than a fifth of the screen, it stops being an accent.
- `oklch(L C H)` has lightness that tracks perceived brightness, so a ramp built with equal lightness steps looks even across hues, and yellow and blue at the same L look equally light. Example: `oklch(62% 0.19 255)`. Hue rotation and the chroma rules above still apply. Keep an HSL or hex fallback when you must support old browsers.
- Grey ramps can use even steps (for example lightness 5, 15, 25 and on). Judge by eye, not by arithmetic, and adjust any step that looks off.
- Do not make contrast pass by darkening a whole area. A very dark block pulls attention from the content and from other controls. Prefer dark text on a light area, or place a light panel inside the coloured area.
- For data charts, use lighter and darker shades of one hue for series where order matters. Colour-blind viewers tell lightness apart more easily than hue. Label the series directly.

Related skills: contrast and focus behaviour in intuitive-controls; type colour specifics in web-typography.
