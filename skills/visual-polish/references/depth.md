# Depth

How to make elements look raised, inset or layered with light, shadow and overlap, using a small consistent system.

Contents
1. Light comes from above
2. Raised and inset elements
3. The shadow elevation scale
4. Two-part shadows
5. Shadows that respond to interaction
6. Elevation by role
7. Depth in flat designs
8. Overlapping elements
9. Borders versus shadows
10. Shadow recipes
11. Dark mode
12. Review table
13. Edge cases and trade-offs
14. Layered surfaces and tables

## 1. Light comes from above

Rule: Assume one light source above the screen. Raised things have a lighter top edge and cast a shadow below. Inset things have a darker top edge and a lighter bottom edge.

Reason: People read depth from this pattern because the world is lit from above. Mixed directions look broken.

How to apply: Every shadow gets a positive y offset. A raised element's top edge is slightly lighter than its body. Do not use shadows with a negative y, and do not offset shadows to the side unless the style is deliberate (section 7).

## 2. Raised and inset elements

Raised (button, card, chip):
- Slight lighter top edge: `box-shadow: inset 0 1px 0 rgba(255,255,255,.35)` on a coloured surface, or a lighter 1px top border.
- Small dark shadow below: `0 1px 2px rgba(0,0,0,.2)`.
- Slightly lighter fill at the top than at the bottom if you use a gradient (less than 10 lightness points).

Inset (text input, well, progress track, pressed button):
- Darker fill than the surroundings, or a shade of the surrounding colour.
- Dark inner shadow at the top: `box-shadow: inset 0 2px 4px rgba(0,0,0,.12)`.
- Light edge on the bottom: `0 1px 0 rgba(255,255,255,.8)` outside the box.

Use raised for things to press or lift, and inset for things to type in or that hold content. Do not make everything raised.

## 3. The shadow elevation scale

Rule: Define five shadows. Each is a level of distance from the page. Use only these.

Reason: A set maps elevation to meaning, and makes components feel part of one world. Many unique shadows look arbitrary.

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
Rules:
- Raising a level grows y offset and blur together. Shadow blur is about twice the y offset.
- Small shadows have small offsets and tight blur, which suggests the element is almost flush with the page.
- Large shadows have big offsets and wide blur, which suggests a floating layer.
- Alpha stays low: 0.05 to 0.25. Heavy black shadows look dirty.
- On a coloured background, tint the shadow with the background hue at low lightness instead of black: `hsl(222 50% 15% / .18)`.

## 4. Two-part shadows

Rule: Combine a large, soft shadow with a tight, darker one.

Reason: In real light, an object casts a soft shadow from a main light source and a small dark contact shadow where it meets the surface. Two shadows give the same effect and look realistic.

How:
- Ambient shadow: large blur, low alpha, bigger y offset. This suggests distance.
- Direct shadow: small blur, tighter offset, slightly higher alpha. This anchors the edge.
- The direct shadow becomes less visible as elevation grows (the object is further from the surface). At higher levels, lower its alpha or offset.

Example for a medium card:
```css
box-shadow:
  0 10px 15px -3px rgba(0,0,0,.10),   /* ambient */
  0 4px 6px -4px rgba(0,0,0,.10);     /* direct */
```
Negative spread (the fourth number) pulls the shadow in, so it does not leak at the sides.

## 5. Shadows that respond to interaction

Use elevation to show state.

| Interaction | Change |
|---|---|
| Hover over a card or button that can be pressed | Raise by one level (`sm` to `md`), maybe `translateY(-1px)` |
| Press | Lower one level, or inset: `box-shadow: inset 0 2px 4px rgba(0,0,0,.2)`, and shift `translateY(1px)` |
| Focus | Outline ring in place of a shadow change (`outline: 2px solid var(--focus); outline-offset: 2px`, colour at 3:1 on the page) |
| Drag start | Lift by two levels (`lg` or `xl`), scale 1.02 |
| Drop | Return to rest |
| Disabled | No shadow |

Timing: 120 to 200ms ease-out for shadows (motion details in interaction-details).

```css
.card { box-shadow: var(--shadow-sm); transition: box-shadow .15s ease-out, transform .15s ease-out; }
.card:hover { box-shadow: var(--shadow-md); transform: translateY(-1px); }
.card:active { box-shadow: var(--shadow-xs); transform: translateY(0); }
```

## 6. Elevation by role

| Level | Shadow | Use |
|---|---|---|
| 0 | none | Page, flat rows, inline elements |
| 1 | xs or sm | Buttons, inputs, cards at rest |
| 2 | md | Dropdown, hovered card, sticky header when scrolled |
| 3 | lg | Popover, tooltip, floating menu |
| 4 | xl | Dialog, modal |
| 5 | 2xl | Full-screen overlay surfaces, toasts that sit over a dialog |

Rules:
- More elevation means closer to the user and more transient.
- A modal sits above a backdrop (`rgba(0,0,0,.4)`) as well as having a shadow.
- Do not elevate permanent layout (sidebar, page header) beyond a hairline, because it is the ground.
- Two stacked layers should differ by at least one level.
- Do not put a large shadow on a small control.

## 7. Depth in flat designs

You can express depth without blurred shadows.

Techniques:
1. Lighter and darker colour: a raised element has a lighter top and a darker bottom; an inset element is darker than its surroundings. A button: `border-bottom: 3px solid hsl(220 80% 35%)` below a base fill.
2. Solid shadows: a shadow with zero blur and an offset, in a darker shade of the element or the background. `box-shadow: 0 4px 0 hsl(220 70% 30%)`, or a hard offset `6px 6px 0 #111827` for a playful look.
3. Surface steps: a card is one shade lighter than the page. A well is one shade darker than the card.
4. Overlaps (section 8).

Rules:
- Keep one technique per product, so the style is consistent.
- Solid shadows use the same direction on all elements (down, or down-right).
- On press, remove the solid shadow and move the element down by its size.

```css
.btn-flat { background:#3b6cf0; border-radius:8px; box-shadow:0 4px 0 #2748b0; }
.btn-flat:active { transform:translateY(4px); box-shadow:0 0 0 #2748b0; }
```

## 8. Overlapping elements

Rule: Overlap elements to build layers. A shape that crosses a boundary connects two areas and creates depth.

Techniques:
- Let a card overlap a hero background by 48 to 96px, using negative margin or a translate.
- Let an image overflow its container by 16 to 32px.
- Make an avatar overlap a banner and give it a 3 or 4px ring in the page background colour so it separates.
- Offset a coloured block behind a card to suggest a stack.
- Stack avatars with negative margin (`-8px`) and a 2px ring each.

Rules:
- When a part overlaps, give it a border or ring in the background colour (or a shadow) so edges stay readable.
- Do not overlap text and detailed imagery.
- Check phone widths: negative margins can overlap content at small sizes, so reduce overlaps there.

```css
.hero { padding-bottom: 6rem; background: #1e3a8a; }
.hero + .card { margin-top: -4rem; position: relative; }
.avatar { border: 4px solid #fff; border-radius: 9999px; margin-top: -2rem; }
```

## 9. Borders versus shadows

- A shadow separates a card from a background without a visible line. Use `shadow-sm` before a 1px border.
- On a white page, the shadow is nearly invisible. Pair it with a hairline: `0 0 0 1px rgba(0,0,0,.05), 0 1px 3px rgba(0,0,0,.1)`.
- A ring made with `box-shadow: 0 0 0 1px` does not take layout space, unlike a border.
- Do not stack a border and a big shadow on one element.
- Separate sections inside a card with a background shade or spacing (see images-and-finishing.md on fewer borders).

## 10. Shadow recipes

| Component | Recipe |
|---|---|
| Card | `0 1px 3px rgba(0,0,0,.10), 0 1px 2px rgba(0,0,0,.06)` |
| Hovered card | `0 10px 15px -3px rgba(0,0,0,.10), 0 4px 6px -4px rgba(0,0,0,.10)` |
| Dropdown | `0 10px 15px -3px rgba(0,0,0,.10), 0 0 0 1px rgba(0,0,0,.05)` |
| Modal | `0 25px 50px -12px rgba(0,0,0,.25)` plus a `rgba(0,0,0,.4)` backdrop |
| Input (inset) | `inset 0 1px 2px rgba(0,0,0,.08)` |
| Sticky header on scroll | `0 1px 0 rgba(0,0,0,.06), 0 4px 8px -4px rgba(0,0,0,.08)` |
| Floating action button | `0 6px 12px -2px rgba(0,0,0,.2), 0 3px 6px -3px rgba(0,0,0,.2)` |

## 11. Dark mode

- Shadows are barely visible on dark surfaces. Raise elevation with a lighter surface instead: page `grey-900`, card `grey-800`, modal `grey-700`.
- Keep a shadow with higher alpha (0.4 to 0.6) for depth cues on popovers and modals.
- Replace a hairline shadow ring with a 1px light border (`rgba(255,255,255,.08)`).

## 12. Review table

| Check | Fail looks like |
|---|---|
| Shadows from a set | A different shadow on every component |
| Light from above | Shadow on top or sides |
| Offset and blur grow together | Blur 40px with 0 offset on a small card |
| Low alpha | Black, heavy edges |
| Two-part for large levels | Single flat smear |
| Press lowers elevation | Button looks the same pressed |
| Elevation matches role | Header floating over everything |
| Overlaps separated | Avatar edge fuses with the banner |

## 13. Edge cases and trade-offs

- Performance: many large blurred shadows on scrolling lists cost paint time. Use smaller levels in long lists, or apply the shadow to a pseudo-element and animate its opacity instead of the shadow values.
- Translucent surfaces and blur backdrops: see apple-platform-ui for materials.
- Print and high-contrast modes drop shadows. Keep a border fallback for key components (`@media (forced-colors: active)`).
- When a shadow looks muddy, reduce alpha, increase blur, tint it with the background hue, and use negative spread.
- If everything has a shadow, nothing floats. Keep level 0 as the default.

## 14. Layered surfaces and tables

- A table inside a panel needs its own depth. Give the panel a tinted surface (or one shadow level) and the table a lighter surface (or none), so the table sits on the panel and not level with it.
- An overlapping panel that shares the page's background colour looks odd, because the overlap line vanishes. Give the overlapping panel a different fill, a ring, or a shadow.
- Shadows signal what can be done. A lifted row says "drag me". A shadow that shrinks on press says "pressed". Pair every such shadow with a non-shadow cue for touch and for forced-colors mode.
- Name the levels by role and keep a table of them in the project tokens, with one shadow per level and the tint of the grey family in the colour (see section 3).

Related skills: hover and press timing in interaction-details; materials and vibrancy in apple-platform-ui.
