# Visual hierarchy

How to make the right thing stand out, and everything else support it.

Contents
1. What hierarchy is
2. The three levers: size, weight, colour
3. Size is not the only lever
4. Typical text styles by rank
5. De-emphasise to emphasise
6. Labels are a last resort
7. Visual hierarchy versus document hierarchy
8. Balance weight and contrast
9. Semantics are secondary
10. Action hierarchy: buttons
11. Destructive actions
12. Worked example: a card
13. Diagnosing a flat page
14. Edge cases and trade-offs
15. More hierarchy rules

## 1. What hierarchy is

Every element on a screen has a rank: how much attention it should get compared with its neighbours. A page with no ranking looks flat and tiring. A page where everything is ranked "most important" looks the same as no ranking.

Procedure for any component:
1. List the pieces (title, value, date, status, actions).
2. Mark each as primary (read first), secondary (read second), tertiary (read only when needed).
3. Give each rank a style using the levers below.
4. Allow one primary per group, and often only a few secondary items.

## 2. The three levers

| Lever | Raises rank | Lowers rank |
|---|---|---|
| Size | Bigger | Smaller |
| Weight | Bolder (600 to 700) | Normal (400 to 500) |
| Colour (lightness against background) | Higher contrast, dark on light | Lower contrast, grey |

Use two or three levers together. Changing one by a big amount looks clumsy. Changing two by a moderate amount looks calm and clear.

Workable defaults for a light theme:
- Primary text: near-black (`#111827` range), weight 600, normal size or one step up.
- Secondary text: mid grey (`#4b5563` range), weight 400.
- Tertiary text: lighter grey (`#6b7280` range), weight 400, one step smaller. Keep at least 4.5:1 contrast on its background.

Rules:
- Use two or three font weights in the whole product: 400 (or 500) for normal text and 600 or 700 for emphasis. Skip weights below 400 for UI text, which becomes thin and hard to read at small sizes.
- Use no more than three greys for text on one background.
- Do not use more than one accent colour for text in one component.

## 3. Size is not the only lever

Rule: Do not rank by size alone. Large type everywhere makes the page shout, and the main sizes eat the layout.

Reason: A bold 16px label can outrank a regular 20px label. When you only use size, you need big jumps to see a rank, which breaks balance and pushes things to wrap.

Before:
```html
<h3 style="font-size:28px">Team plan</h3>
<p style="font-size:24px">12 seats</p>
<p style="font-size:20px">Renews 4 Feb</p>
```
After:
```html
<h3 style="font-size:20px;font-weight:600;color:#111827">Team plan</h3>
<p style="font-size:16px;color:#374151">12 seats</p>
<p style="font-size:14px;color:#6b7280">Renews 4 Feb</p>
```
Rule of thumb: if you reach for a size above 24px in a card or panel, check whether weight or colour does the job.

## 4. Typical text styles by rank

| Role | Size | Weight | Colour | Notes |
|---|---|---|---|---|
| Page title | 28 to 36px | 700 | grey-900 | One per page |
| Section title | 18 to 24px | 600 | grey-900 | |
| Card title / row primary | 16 to 18px | 600 | grey-900 | |
| Body | 16px | 400 | grey-700 | |
| Secondary line | 14px | 400 | grey-600 | |
| Meta, timestamp | 12 to 14px | 400 | grey-500 | |
| Small caps label | 12px | 600 | grey-500 | uppercase, letter-spacing .05em |

These are starting points. Pick values from your own scale.

## 5. De-emphasise to emphasise

Rule: When a thing does not stand out enough, soften its competitors before enlarging it.

Reason: Making a thing bigger or darker has limits and breaks the layout. Lowering the rest preserves balance and keeps the page quiet.

Techniques:
- Soften a competing element: lighter grey text, lighter weight, smaller size.
- Make a competing button ghost or outline, so a filled button wins.
- On a coloured sidebar, drop the nav text a step lighter, and keep only the active item at full contrast.
- In a table, make all non-key columns grey and only the identifying column dark.
- On a form, reduce the weight of the helper text instead of enlarging the field.

Before: a bold nav, bold page title and bold button all compete.
After: nav items in `#6b7280` regular, active item in `#111827` semibold, page title unchanged, primary button filled.

Check by squinting: after the change, the primary element should be the first thing you see.

## 6. Labels are a last resort

Rule: Do not label data the user can already recognise from its format.

Reason: "Label: value" repeated on every line doubles the amount of text and gives the label the same weight as the value, which the user cares about.

Decision table:

| Data | Instead of | Use |
|---|---|---|
| Email, phone, URL | "Email: ..." | Value with an envelope, phone or link icon, or the format alone |
| Price | "Price: $19" | "$19" in bold, "per month" lighter after it |
| Stock count | "Stock: 12" | "12 in stock" |
| Date | "Date: 3 May" | "3 May" with a calendar icon, or "Due 3 May" |
| Name | "Name: Ana Reyes" | "Ana Reyes" as a heading |
| Many fields to compare, such as a spec table | n/a | Keep labels, but lighter than values |

When a label is needed:
- Make it secondary: smaller, lighter weight or colour. The value takes the emphasis.
- In a key and value grid, the value is dark and 16px, the label is grey and 14px.
- Place the label above the value in lists with varied value lengths, or left in a fixed-width column for tidy scanning.
- In forms, a label is mandatory. Never replace a label with only a placeholder (see intuitive-controls).

Before: `Role: Designer` `Team: Platform` `Location: Lisbon`
After: three lines, each value in dark text, no labels, with a small icon (badge, group, pin) to the left.

## 7. Visual hierarchy versus document hierarchy

Rule: The order of heading tags in the HTML is a document structure. The visual size of a heading is a design decision. Do not tie them together.

Reason: Section titles in an app often do not deserve big type. A big title in a settings page steals attention from the controls below it. Real content is usually what matters, and the title only tells you where you are.

How to apply:
- Keep semantic tags correct (`h1`, `h2`, `h3`) for screen readers and outline.
- Style each by importance, not by tag. A top-level `h1` on a data-heavy page can be 20px semibold. An `h2` that introduces a section of controls can be 12px uppercase grey.
- Treat many section titles as labels: small, quiet, with the content below doing the work.
- Hero headings on marketing pages are the exception. They are the content, so they can be large.

Pattern: in a dense UI, a section heading often works as `font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: #6b7280`.

## 8. Balance weight and contrast

Rule: Elements differ in visual weight. Match them by adjusting contrast and weight in the opposite direction.

Cases:
- Icons next to text look heavier than the text, because solid shapes carry more mass. Give icons a lighter colour than the adjacent text (a step or two lighter grey) so the text stays primary.
- A bold icon beside thin text: choose an outline icon, or lighter fill.
- A thin 1px border beside heavy content: darken the border or thicken to 2px so it does not vanish.
- A thick border on a light component: soften the border colour so it reads as weight, not as emphasis.
- A bold large heading with light body copy: lighten the heading weight one step.
- Bold text with low contrast has the same overall strength as normal text with high contrast. Use this to adjust: if you want a bold label to be calm, lighten its colour.

Practical value: icons at `#9ca3af` beside text at `#374151`.

## 9. Semantics are secondary

Rule: A meaning (danger, success, warning) does not decide how loud an element is. Its importance on the page does.

Reason: Red text on every error and a big red button on every destructive action makes the page look alarmed, even when the action is rare or the user is not likely to take it.

How to apply:
- A "Delete" button that is not the main task is a secondary or tertiary button with a red label, not a big red filled button.
- A neutral action does not need grey if it is primary. A primary action does not need the same colour as the brand, if the brand colour is used for links only. Make the rank decide.
- Warnings and notices that are secondary can be small text with an icon and a coloured word, not a coloured box with a border.
- When an error is the main thing the user must do next (a failed payment), then give it full weight.

## 10. Action hierarchy: buttons

Style every button by its rank in the screen, not by what it does.

| Rank | Style | Use for | Per view |
|---|---|---|---|
| Primary | Solid background, strong contrast, bold label | The one action you want most | One per group |
| Secondary | Outline, or a quiet background, normal contrast | Valid alternatives | Several |
| Tertiary | Link style, no box, perhaps an underline on hover | Cancel, "learn more", rarely needed actions | Any |

Workable CSS:

```css
.btn { padding: .5rem 1rem; border-radius: 6px; font-weight: 600; font-size: .875rem; }
.btn-primary   { background: #2563eb; color: #fff; border: 1px solid #2563eb; }
.btn-secondary { background: #fff; color: #1f2937; border: 1px solid #d1d5db; }
.btn-tertiary  { background: transparent; color: #4b5563; border: 1px solid transparent; }
.btn-tertiary:hover { text-decoration: underline; }
```

Rules:
- Two filled primary buttons side by side means no primary. Downgrade one.
- A form with Save and Cancel: Save is primary, Cancel is tertiary (a text link).
- A card with many rows, each with an action: use secondary or tertiary in each row, and one primary at the top.
- Order: place the primary where the eye ends (right in left-to-right forms, or first in a stacked column on mobile). Keep one order across the product.
- On mobile, a primary button can be full width. Secondary stays auto width or sits underneath.

## 11. Destructive actions

Rule: Do not give a destructive action the primary style unless it is the purpose of the screen.

Procedure:
1. In the normal view, show the action as a secondary or tertiary button with red text and an outline, for example `color:#b91c1c; border:1px solid #fca5a5`.
2. On click, open a confirmation with a clear question and the consequence.
3. In the confirmation, make the destructive button big, red and bold, and the cancel a tertiary or secondary button.
4. Where the destructive action is the whole point (a "Delete account" page), a primary red button is correct.

Reason: A quiet button prevents accidents and keeps the page calm. The loud button appears at the moment the user has committed to reading.

## 12. Worked example: a subscription card

Pieces: plan name, price, renewal date, seats, "Change plan", "Cancel subscription".

Rank:
- Primary: price and plan name.
- Secondary: seats, renewal date.
- Actions: "Change plan" secondary, "Cancel subscription" tertiary red text link.

```html
<section class="card">
  <h3 class="plan">Team</h3>
  <p class="price"><strong>$49</strong> <span>per month</span></p>
  <p class="meta">12 seats &middot; Renews 4 Feb</p>
  <div class="actions">
    <button class="btn btn-secondary">Change plan</button>
    <button class="btn btn-tertiary danger">Cancel subscription</button>
  </div>
</section>
```
```css
.plan { font-size: 1.125rem; font-weight: 600; color: #111827; }
.price strong { font-size: 1.875rem; color: #111827; }
.price span, .meta { font-size: .875rem; color: #6b7280; }
.danger { color: #b91c1c; }
```

## 13. Diagnosing a flat page

| Symptom | Likely cause | Fix |
|---|---|---|
| Nothing leads | Same size, weight and colour everywhere | Pick a primary, soften everything else |
| Page feels shouty | Many bold or big or saturated items | Lower weight, use grey for secondary |
| Hard to scan a list | Labels as loud as values | Remove labels or lighten them |
| Primary button hides | Two other filled or coloured items | Downgrade the competitors |
| Headings dominate | Heading style tied to tag level | Restyle by importance (section 7) |
| Icons look clumsy | Dark, heavy icons | Lighten icon colour, or use outline set |

## 14. Edge cases and trade-offs

- Grey text on a coloured background fails: see colour.md for how to choose a tint of the background hue.
- Tertiary text at 12px in light grey is easy to make unreadable. Keep it at 4.5:1 or darker.
- Accessibility can force a heavier look: a bigger text size or darker colour for low-vision users. Raise contrast first, then rebalance by lowering weight.
- In very dense tables, size and weight steps are small. Use colour (dark versus grey) as the main lever.
- If a screen has several equal items (a grid of cards), they share a rank. Give them the same style and use position, not style, to order them.

## 15. More hierarchy rules

- Heading levels do not have to shrink one step each. An `h2` and an `h3` can share a size and differ in weight or colour. Rank comes from size, weight and colour together.
- Colour and weight often beat size, because they change emphasis without moving the layout. Other sources of weight: a saturated colour (loud even when small), a larger icon, and white space around an element.
- Placement is a lever. Content set directly on the page background reads as quieter than content inside a card or panel.
- Drop headings that add nothing. When the content explains itself (a block of contact lines under a profile name), hide the heading visually with a visually-hidden class. Keep it in the DOM for screen readers; do not use `display: none`.
- Rank changes with the step in a flow. On a cart page "Continue" is primary; at payment, "Pay" is primary and "Continue shopping" drops to tertiary. Decide the rank per screen.
- A page has about one primary action, a few secondary actions and several tertiary ones. If more than one filled button competes, the rank is not decided.
- Make an inactive item recede with a lighter shade of its own colour (change HSL lightness), not with opacity, which lets the background show through and shifts the hue.
- To restore emphasis to a quiet element, add weight (600) before adding contrast; to calm a heavy element, lower contrast before reducing weight.

Related skills: scannability and navigation in usability-review; button affordance and feedback in intuitive-controls.
