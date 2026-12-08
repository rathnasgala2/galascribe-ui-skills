# Components and states

Interaction states, form fields, compact forms, icon alignment, data cards and section backgrounds. Read it when a control looks unfinished, a form looks lost, or a card mirrors a database row.

Contents
1. The five states
2. Form field size and fill
3. Forms on coloured or dark areas
4. Compact search and filter forms
5. Icon alignment inside controls
6. Cards built from data
7. Section backgrounds on marketing pages
8. Review table

## 1. The five states

Rule: Every interactive element has five looks before it ships: default, hover, focus, active (pressed) and disabled. Add selected where it applies.

Reason: A control that does not change under the pointer feels dead. A control with no focus look cannot be used by keyboard. A disabled control that looks normal gets clicked.

Values (workable defaults):

| State | Change | Do not |
|---|---|---|
| Hover | Fill 5 to 10 percent lighter or darker (HSL lightness). Optional one shadow level up | Change size, padding or border width, because neighbours jump |
| Focus | `:focus-visible` ring, 2px, offset 2px, colour with 3:1 contrast against the surroundings | Remove the outline without a replacement |
| Active | One step darker than hover, shadow removed or inset, no lift | Leave it identical to hover |
| Disabled | Opacity .4 to .5 (or a flat grey fill), `cursor: not-allowed`, `pointer-events: none`, no hover change | Grey only the text and keep a bright fill |
| Selected | Tinted fill plus a second cue (check, bar, weight) | Colour alone |

```css
.btn { transition: background-color .15s ease-out, box-shadow .15s ease-out; }
.btn:hover { background: var(--primary-600); }
.btn:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; } /* --focus: a colour at 3:1 on the page, the primary by default */
.btn:active { background: var(--primary-700); box-shadow: none; }
.btn:disabled { opacity: .45; cursor: not-allowed; pointer-events: none; }
```

Disabled controls are the one place where opacity is fine. For text colours elsewhere use real colour values (see `text-in-layouts.md`).

Timing and press feel are in interaction-details. This section sets the values; that skill tunes them.

## 2. Form field size and fill

- Total field height is font size plus vertical padding plus border. Aim for 40px (compact) or 48px (roomy). On touch use 44px or more. A 14px label in a 28px field looks cramped; give it padding, not a smaller font.
- Width tells the user how much to type. A postcode field is short, a name field medium, an address field long. Do not stretch every field to the container.
- On a white page, a white field disappears. Give the field an off-white fill (one or two steps off the page) plus a 1px border or ring, just strong enough to read as a field.
- Put an icon inside the field when it adds a job or a hint: a show-password toggle on the right, a magnifier on the left of a search box. The icon also makes the field easier to spot.
- Group fields that belong together (street, city, postcode) with 8 to 12px between them and 24 to 32px between groups.
- Label above the field, quiet and small; helper text below in tertiary grey; error text in the danger shade with an icon (never colour alone).

## 3. Forms on coloured or dark areas

Problem: on a dark or saturated background the fields stand out, but every other component (labels, links, buttons) loses contrast or hides.

Fix, in this order:
1. Wrap the form in a light panel (white or a pale tint) inside the coloured area, with dark text. This keeps normal contrast for everything.
2. If it must sit directly on colour, give fields a light fill, text in a very light tint of the background hue (not grey), and raise the primary button to a contrasting fill.
3. Never use grey helper text on the colour (see `colour.md`, tinted text).

## 4. Compact search and filter forms

- Put the action button at the end of the row, in line with the fields, so the form uses width and not height. When fields must stack, put the button directly under the last field, aligned to it, so the eye does not jump across the screen.
- Make the button the same height as the fields. Add an icon to a search button.
- Replace default checkboxes, radios and select arrows with styled ones in the brand colour (see `images-and-finishing.md`).
- To offer an optional extra (an upsell checkbox, a "save this search" toggle), place it in a tinted box. The box groups it like a border would, without the line.
- If yellow or green is the brand colour, white text on it will fail contrast. Use dark text on the colour, or darken the fill.

## 5. Icon alignment inside controls

- Align an icon to its visual centre, not its bounding box. Many icons carry empty padding (a 24px icon may draw only 20px). A play triangle needs a 1px shift right to look centred.
- Keep one stroke width across the set. Mixing a 1px set with a 1.5px set at the same size looks uneven.
- Standard sizes: 16px beside text and inside buttons, 20 to 24px for stand-alone icons and navigation. Use solid variants at 16px and below, where thin outlines blur.
- Space between icon and label: 6 to 8px. Icon and text share a baseline row (`align-items: center` on the row, text inside on its own baseline).
- Lower an icon's contrast to balance it against bold text next to it (see `hierarchy.md`, balance weight and contrast).

## 6. Cards built from data

A card is not a database row drawn in a box. Rework it:
- Show data as what it is: a photo as an image, a rating as stars, a status as a badge.
- Drop labels the value explains ("$12/mo", "3 seats").
- Combine fields into one line ("Jo Lee, Designer").
- Soften a secondary action to a soft fill built from the text colour, so it does not outweigh the content. Use a brand-coloured text link with a chevron for "view".
- Badges: soft tinted background with dark text of the same hue. White text on a bright red fails contrast; lighten the fill and darken the text.
- Images of mixed ratios: fixed box, `object-fit: cover`, centred.
- Replace row borders with zebra striping (a faint tint on every second row) or spacing.

## 7. Section backgrounds on marketing pages

- Alternate the background between sections (white, pale tint, white) to separate them without lines. One brand-colour band works well for a sign-up or newsletter block.
- Make the footer darker or tinted. A large footer is a catch-all for links that matter but do not earn a place in the top nav; give each column a small, bold, uppercase heading in a softer colour.
- Put legal text and social links in a bottom strip, separated by a hairline or a shade change.
- A transparent top bar lets a hero image run up behind it; add a soft gradient behind the bar text for contrast.

## 8. Review table

| Check | Failure |
|---|---|
| Five states defined | Button identical on hover and press |
| Focus visible by keyboard | Outline removed |
| Hover keeps layout | Border thickens and the row jumps |
| Disabled looks disabled and does nothing | Bright button that ignores clicks |
| Field height 40 or 48px | 28px field with 14px text |
| Field distinct from page | White field on white page, no border |
| Field width matches the data | Postcode field 600px wide |
| Form on colour is in a panel | Grey helper text on a blue band |
| Icon centred optically | Play icon looks left-heavy |
| Card shows data as data | "Price: $12" label on every card |
