# Images and finishing touches

Choosing and handling images, icons and screenshots, then the cheap details that lift a finished design.

Contents
1. Use good photos
2. Text over images
3. Intended size: icons
4. Intended size: screenshots
5. User-uploaded images
6. Supercharge defaults
7. Accent borders
8. Decorate backgrounds
9. Empty states
10. Fewer borders
11. Think outside the box: components
12. Radius, consistency and polish passes
13. Review table
14. Edge cases and trade-offs
15. Small sizes and component sizing

## 1. Use good photos

Rule: Use professional or well-made photos, or do not use a photo. A bad photo hurts more than no photo.

How to apply:
- Use a licensed stock site or a commissioned photographer. Do not take a phone photo and call it done.
- Look for natural light, consistent colour, clean backgrounds and space for text.
- Keep one look across photos: same colour tone, similar lighting.
- If you have none, use illustrations, patterns, large type or a coloured block.
- Do not use photos that mean nothing (people at a laptop). Use something that matches the content.
- Crop to the subject. A tight crop feels designed.
- Always include alt text for meaning, and empty alt for decoration.

## 2. Text over images

Problem: Text on photos of varying brightness fails contrast in some area.

Techniques, in order of effort:
1. Overlay: a semi-transparent layer between photo and text.
```css
.hero { background: linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url(hero.jpg) center/cover; }
```
Use a gradient overlay that is darker behind the text and clear elsewhere: `linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,0) 60%)`.
2. Lower the image contrast and adjust brightness. A flatter photo takes light text well: `filter: contrast(.8) brightness(.9)`. Use a higher brightness with dark text.
3. Colourise the image: add a single-colour layer with `mix-blend-mode: multiply` (or a solid overlay in a brand colour at 60 to 80 percent opacity). Use the brand colour or a dark shade.
4. Text shadow with a big blur and small offset: `text-shadow: 0 1px 24px rgba(0,0,0,.4)`. The shadow must be soft. A tight dark shadow looks like a 90s effect.
5. Put the text on a panel: a solid or blurred box (`backdrop-filter: blur(8px)` plus a tint) over the image.
6. Put text beside the image rather than on it.

Rules:
- Check contrast against the brightest part of the image behind the text.
- Text over a photo gets at least weight 600 and 18px or larger.
- Test the cropping at phone width, where the subject might move under the text.
- Keep a solid fallback background colour for when the image fails to load.

## 3. Intended size: icons

Rule: Use an icon at the size it was drawn for. Do not scale it far from that.

Reason: Icons are drawn with a stroke and detail tuned to a grid (16, 20 or 24px). Enlarged to 64px, strokes become thick and chunky and the shapes look crude. Shrunk, they clog.

How to apply:
- Pick a set and keep its grid: 16, 20 or 24px. Stay within 1.5x of the grid.
- Need a big icon (a feature card, empty state)? Put a small icon in a larger coloured shape: a 48px circle in `primary-100` with a 24px icon in `primary-600`.
- Or use a set that has a large-size variant, or draw the large one by hand.
- Same stroke width and style across all icons (outline or solid, never both in a list).
- Icon colour: a step lighter than the text beside it, never pure black.
- Pair each icon with a text label in navigation. An icon alone is understood only for a few (close, search, menu).

```css
.icon-box { width:3rem; height:3rem; display:grid; place-items:center; border-radius:.75rem; background:var(--blue-100); color:var(--blue-600); }
.icon-box svg { width:1.5rem; height:1.5rem; }
```

## 4. Intended size: screenshots

Rule: Do not shrink a full-size screenshot into a small box. Text becomes unreadable and the image carries no information.

Techniques:
1. Take the screenshot on a smaller window (narrow viewport) so the UI is already compact and readable at display size.
2. Show a partial screenshot: crop to the part that matters, and let it bleed off the edge of its container.
3. Replace the screenshot with a simplified redraw of the UI: fewer rows, bigger labels, no clutter.
4. Make the screenshot large, and let it be the full width of the section.
5. Add a frame (browser chrome or a soft shadow) so it reads as an app, not a picture.

Rule of thumb: text in a screenshot should be at least 12px at display size.

## 5. User-uploaded images

You do not control the content, so control the container.

Rules:
- Fix the aspect ratio: `aspect-ratio: 4 / 3; object-fit: cover;`. Do not stretch.
- Add a background colour behind images (`grey-100`) for the loading state and for transparent PNGs.
- Add an inner ring to stop a pale image blending into a pale background: `box-shadow: inset 0 0 0 1px rgba(0,0,0,.1)` on a wrapper with `border-radius` and overflow hidden. Use this rather than a solid border, which would tint the edges.
- Text over user images: always use an overlay (section 2). You cannot know the colours.
- Do not let a user image set the colours of the UI.
- Provide a default for a missing image: initials in a coloured circle for avatars, a neutral placeholder block for covers.
- Limit upload size, and resize on the server. Serve `srcset` sizes.
- Crop control: let the user choose the focal point for covers (`object-position`).

```css
.thumb { aspect-ratio:16/9; width:100%; object-fit:cover; background:var(--grey-100); border-radius:8px; }
.avatar-wrap { position:relative; border-radius:9999px; overflow:hidden; }
.avatar-wrap::after { content:""; position:absolute; inset:0; border-radius:inherit; box-shadow:inset 0 0 0 1px rgba(0,0,0,.1); }
```

## 6. Supercharge defaults

Take a standard element and give it one extra detail.

| Default | Upgrade |
|---|---|
| Bulleted list | Check marks, small icons or numbered circles in accent colour |
| Block quote | Large coloured quotation mark, bigger text, name and role below |
| Plain link | Underline with offset and colour, or arrow after |
| Checkbox and radio | Custom styled controls in brand colour |
| Select | Styled chevron, consistent height with inputs |
| Heading | Small coloured label above it (a category or number) |
| Data value | Large number with small unit |
| Table | Avatars, status badges and secondary lines in cells |
| Tag or badge | Tinted background and dark text, pill shape |
| File input | A drop area with icon and text |
| Divider | Spacing, or a short coloured line |

Rule: Do the upgrades that carry meaning. A check icon on a benefit list tells you the benefits are included. Do not add icons that carry nothing.

## 7. Accent borders

An accent border is a thick coloured line on one edge. It adds colour and structure at low cost.

Where:
- Top of a card: 4px in primary or an accent. A row of cards can each have a different colour if they have different meaning.
- Left of an alert or callout: 4px solid in the semantic colour (with `radius: 0` on that side or a rounded block).
- Under a nav item or tab: 2 to 3px in primary for the active tab.
- Under a page heading: a short bar, 48px by 4px, as decoration.
- Top of the page: 4 to 6px full-width in brand colour, above the header.
- Left of a selected list row: 3px in primary.

```css
.card { border-top: 4px solid var(--blue-500); border-radius: 8px; }
.alert { border-left: 4px solid var(--amber-500); background: var(--amber-100); }
.title::after { content:""; display:block; width:3rem; height:.25rem; margin-top:.75rem; background:var(--blue-500); }
```
Rule: With a radius on the card, put the accent border on a pseudo-element or inside a clipped container so corners stay clean.

## 8. Decorate backgrounds

A flat colour section can look empty. Add subtle decoration.

Options:
- Change the background colour: alternate between white and `grey-50` or a tint of the brand colour across sections.
- Gradient: use two hues that are less than 30 degrees apart, and keep the lightness change moderate. `linear-gradient(135deg, hsl(222 80% 52%), hsl(240 75% 56%))`. Avoid rainbow gradients.
- A subtle gradient from lighter to darker in the same hue gives a premium feel.
- Repeating pattern: dots, grid lines or diagonal stripes, at low contrast (within 5 to 10 lightness points of the background). Use an SVG or CSS pattern.
- Shapes or illustrations at the edge: blurred circles in a brand tint, a large faint shape cropped by the container.
- Simple geometric forms in tints.
- Keep pattern opacity low where text sits, or fade it out with a mask.

```css
.section { background:
  radial-gradient(circle at 20% 0%, hsl(222 90% 94%), transparent 40%),
  var(--grey-50); }
.dots { background-image: radial-gradient(hsl(220 16% 80%) 1px, transparent 1px); background-size: 16px 16px; }
```
Rule: Decoration must never reduce text contrast or compete with the content.

## 9. Empty states

Rule: An empty list, table or page is a designed screen with a next step.

Contents of a good empty state:
1. An image, illustration or large icon (see intended size).
2. A short heading that says what will be here: "No invoices yet".
3. One line of help that says why it matters or how it fills.
4. One primary action: "Create invoice".
5. Optionally a secondary link ("Import from file").

Rules:
- Hide the controls that need data: filters, sort, bulk actions, search, pagination, and tab counts. Show only the action to start.
- Make the first-time empty state different from "no results": a search with no results shows the query, a "Clear filters" action and suggestions.
- Keep the state centered in the area where the content would go, with a max width of 24 to 32rem.
- Tone matches the personality (see process-and-systems.md).

Template:
```html
<div class="empty">
  <div class="icon-box"><svg aria-hidden="true"></svg></div>
  <h2>No invoices yet</h2>
  <p>Invoices you send will appear here, with their payment status.</p>
  <button class="btn btn-primary">Create invoice</button>
  <a href="/import">Import from a file</a>
</div>
```

## 10. Fewer borders

Rule: Replace borders with softer separators.

Options, from lightest to heaviest:
1. Spacing. Extra padding between groups separates them.
2. A different background colour: sections in `grey-50` on a white page, or a card on a tinted page.
3. A box shadow: a small shadow on cards instead of a border.
4. A very light border colour (`grey-200`) or hairline shadow ring, only where needed.
5. A solid border for inputs, tables and focus states, where edges matter.

Cases:
- List rows: gap or zebra tint instead of a line under each row.
- Table: horizontal lines only, light, and none on the last row. Remove vertical lines.
- Sidebar and main: a background colour change, not a line.
- Form field groups: spacing and a heading.
- Card in card: remove the inner border, use a tint.
- Button and input: keep a border where the edge defines the control. Make it 3:1 against the page if it is the only cue.

## 11. Think outside the box: components

Default shapes are not always the best. Rethink a component around the data.

| Default | Alternative |
|---|---|
| Dropdown of plain text | Sections with headings, icons and a description per item |
| Table with equal columns | Combine related columns in one cell (name above, email below, avatar left); drop columns users do not need |
| Radio buttons | Selectable cards with a title, description and price |
| Checkbox list | Toggle chips or tiles |
| Pagination | Infinite scroll or "load more", where position does not matter |
| Form with ten fields | Steps, or sections with side descriptions |
| Calendar grid | List of days with events when events are few |
| Number inputs | Slider plus value, or stepper |
| Progress bar | Steps with labels |
| Tabs | Segmented control for two to four options |
| Stat tiles | Big number, small label, trend arrow |
| Long list | Group by date or category with sticky headings |

Rule: The data decides the component. If the dropdown has 5 options with descriptions, a card group beats it. If a table is mostly text, a list of rows can be more readable.

## 12. Radius, consistency and polish passes

- Pick one radius per class of element: controls 6px, cards 12px, pills full.
- Nested radii: inner radius equals outer radius minus padding.
- Keep icon style, border width, shadow level and spacing consistent.
- Final pass: squint (hierarchy), grayscale (no colour-only), phone width (spacing), real long data (overflow), empty and error states (design exists).
- Stop when the page is clean. Every extra decoration must pay for itself.

## 13. Review table

| Check | Fail looks like |
|---|---|
| Overlay on photo text | White text fades into bright sky |
| Icons at their grid size | 64px stretched icon with chunky strokes |
| Screenshots readable | Tiny unreadable UI thumbnail |
| User images contained | Stretched or oversized avatars |
| Empty state designed | Blank table with headers |
| Few borders | A box around every group |
| Defaults upgraded | Default bullets in a pricing list |
| Decoration quiet | Pattern behind text lowers contrast |

## 14. Edge cases and trade-offs

- Performance: large hero images need `srcset`, modern formats and `loading="lazy"` below the fold.
- Illustration style must match across empty states.
- Dark mode: re-check overlays and image rings (`rgba(255,255,255,.1)`).
- Accessibility: decorative backgrounds should not carry information. Provide alt text for informative images.
- If a decoration needs explaining, remove it.

## 15. Small sizes and component sizing

- Favicons, app icons and avatars need their own small drawings. Do not shrink a detailed logo. Remove detail, thicken strokes, simplify the shape, and check at 16 and 32px.
- Keep each size variant of a logo or icon as its own file and pick the one for the size.
- A coloured shape behind a small icon (see section 3) is the standard way to fill a large slot.
- Heroes: if the nav bar is transparent over a photo, add a soft top gradient behind it so the links hold 4.5:1 contrast.
- For states, form fields, compact forms, icon alignment inside controls, data cards and section backgrounds, see `components-and-states.md`.

Related skills: empty-state copy and navigation in usability-review; micro-feedback in interaction-details.
