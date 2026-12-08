# Navigation

Contents
1. Why web navigation is hard
2. What navigation is for
3. Persistent navigation and its parts
4. Sections and how many
5. Utilities
6. Search
7. Home link and site ID
8. Page names
9. You are here indicators
10. Breadcrumbs
11. Tabs
12. Second and third level navigation
13. The trunk test (procedure)
14. Navigation audit table
15. Examples
16. Trade-offs

## 1. Why web navigation is hard

- No sense of scale. On a web site you cannot tell if it has ten pages or ten thousand.
- No sense of direction. There is no left, right or up. Only "back" and "forward" in time.
- No sense of location. In a shop you see where you are. On a page you see only the page.
- Users may arrive deep, from search or a shared link, on a page that is not the home page. Every page must be a possible entry.
- The page appears all at once, then you click and a different page appears. Nothing shows the path between.
- Navigation is how a visitor feels that the site is knowable. When it is clear, they trust the site. When it is vague, they feel lost, and leave.

Consequences:
- Every page must tell a stranger where they are and what else is around.
- The navigation must work the same everywhere.

## 2. What navigation is for

Navigation has five jobs:
1. Help the visitor find what they want.
2. Tell them where they are.
3. Tell them what the site contains (a sense of the whole). A good menu doubles as a table of contents.
4. Show how to use the site: the menu itself teaches what is here and where to start, so no manual is needed.
5. Build trust: a clear, steady structure signals that the people behind the site are competent.

Visitors split by habit. Some go straight to search, some follow links, some mix. Serve both: a visible search box and a clear link structure. Do not push a search-first visitor to browse, or a browser to search.

Lower levels are the usual failure. Teams design the top bar with care and leave the second and third levels to ad hoc choices, because the space is tight, the deadline is near, and no sample content exists. Retrofitting is hard. Design all levels with real page names and a realistic number of children before building, and test them with a sample of real titles. If the lower levels do not fit the pattern, change the pattern now.

## 3. Persistent navigation and its parts

Persistent navigation is the set of elements that appears on every page in the same place with the same look. It is the visitor's anchor.

Parts:
| Part | Purpose | Notes |
|---|---|---|
| Site ID (logo or name) | Says which site this is | Top left, links home, present on every page |
| Sections | The main areas of the site | Top bar or side; 5 to 9 items is a workable range |
| Utilities | Things not part of the content hierarchy: sign in, account, cart, help, contact | Top right or a clear secondary row |
| Search | Finds anything quickly | Box plus a button labelled "Search" or a magnifier; on large sites, always visible |
| Home | A way back to the start | Logo link; add a "Home" text link if the site has many entry points |

Rules:
- Keep it consistent in position, order, label, and look on every page.
- Exceptions only where the task calls for focus: checkout, sign-up flows, forms. There, reduce the navigation to a back link and a progress cue, and keep the logo.
- On the home page, the same persistent navigation applies, with a little more room for featured items.
- Do not change the menu between sections. If a section needs sub-navigation, add it below the persistent bar.

## 4. Sections and how many

- Main sections are the top-level categories a visitor can choose first.
- Use 5 to 9 as a workable range. Fewer than 3 is rarely a menu; more than 10 is a list that needs grouping.
- Name them by visitor language (what they want), not internal teams.
- Order by importance or by the order visitors need them, not by org chart.
- Keep the labels short.
- If you have more than 9, group: move rarely used ones to utilities or a "More" group with a clear name, not "Misc".

Mega menus and dropdowns:
- They hide sections, and hover-triggered ones fail on touch. Use them only if the first-level label alone is meaningful and the dropdown is reachable by tap and keyboard.
- Keep dropdown items grouped with headings, no more than about 7 to 10 per group.
- Make the top item itself a link to its own section page, so touch and keyboard users are not stuck.

## 5. Utilities

- Utilities are links that matter but are not part of the content tree: Sign in, Account, Cart, Help, Contact, Language.
- Make them less prominent than sections, but findable in a consistent place (usually top right).
- Keep the list short: 4 to 6 at most.
- For signed-in state, show the user's name or avatar with a menu; keep Sign out inside, with a label.
- Footer: carries legal, secondary links, repeated contact. Do not hide the only route to something important in the footer.

## 6. Search

When to include:
- Always, if the site has more than a few dozen pages or a catalogue.
- Skip only on a very small site where the whole menu is visible.

Design rules:
- A box with a button labelled "Search" (or a magnifier icon plus a visible box on desktop).
- Visible on every page, in the same place (top right is the convention).
- The box wide enough for about 25 to 30 characters (a workable default).
- Plain: one box. Avoid a scope dropdown or options by default; add advanced search behind a link.
- On mobile an icon that opens a box is acceptable; keep the icon recognisable.
- Results: show the query, number of results, a sensible ordering, and a message with suggestions when zero.
- Test with the words visitors use (see recruiting and tasks). Zero results for a plain term is a defect.
- Do not put "Search" as a label in the box that also acts as a placeholder only; keep an accessible label.

## 7. Home link and site ID

- The logo or site name appears on every page and links home.
- The home page shows it too, and clicking it reloads home (do not leave it dead).
- A separate "Home" word is helpful on sites where a visitor may not know the logo links home.
- The site ID's size reflects the site's importance; on small screens shrink but keep.

## 8. Page names

Every page needs a name, and the name must be:
- Present: a visible heading at the top of the content.
- Prominent: the most noticeable heading on the page, matching the page's importance.
- Well placed: framed by the page's content area, not floating above the navigation.
- Matching: the same words as the link that led there (link "Order status", page "Order status"). Small differences (plural, extra words) are acceptable; a different term is not.
- Matching the browser title and tab text (add the site name after the page name, separated by a dash or pipe).

Failure: a link says "Shop" and the page says "Our Collections". The visitor wonders if they arrived.

Think of a page name as a street sign at a corner: it is how a visitor confirms they turned where they meant to. A missing, tiny or mismatched name makes people doubt every click that led there. Check it on every template, including error, search-results and form pages. The home page is the one page whose name may be the site ID itself.

## 9. You are here indicators

Mark where the visitor is in the persistent navigation.

Techniques, by strength:
- Highlight the current section: bold, different background, underline, accent colour.
- Highlight the current page within a sub-menu.
- Use more than one cue (colour plus weight or shape) to survive colour vision limits.
- Pair with an `aria-current="page"` attribute for assistive tech.

Rules:
- Subtle cues fail. A slightly different shade is read as no change; use a bold change of colour, weight or background that someone can see at arm's length.
- The current item should look unlike the others, and obviously so.
- Do not make the current item a dead link that looks the same as live ones.
- Visited-link colour is not a location marker.

```html
<nav aria-label="Main">
  <a href="/guides">Guides</a>
  <a href="/pricing" aria-current="page">Pricing</a>
  <a href="/help">Help</a>
</nav>
```
```css
nav a[aria-current="page"] {
  font-weight: 700;
  border-bottom: 3px solid var(--accent);
}
```

## 10. Breadcrumbs

What they are: a trail from the home page to the current page ("Home > Guides > Setup").

Use when:
- The site has a deep hierarchy (three or more levels), especially catalogues.
- Many visitors arrive on deep pages from search.

Rules:
- Put them at the top left, above the page name, small and plain.
- Use the greater-than sign or a slash as separator.
- Each ancestor is a link; the current page is not a link, and is shown in bold or otherwise marked.
- Small type is fine, but keep it legible (see contrast rules in mobile-and-accessibility.md).
- Never use breadcrumbs in place of a page name. The trail says where the page sits; the name says what it is.
- Do not add breadcrumbs only because they look neat. They need a hierarchy to show.
- Start with Home or the site name.
- Use the same words as the page names.
- Never use them as the only navigation. They are a supplement.
- The trail shows the hierarchy position, not the history of pages visited.
- Do not show them on shallow sites (one or two levels); they add noise.

```html
<nav aria-label="Breadcrumb">
  <ol class="crumbs">
    <li><a href="/">Home</a></li>
    <li><a href="/guides">Guides</a></li>
    <li aria-current="page">Setup</li>
  </ol>
</nav>
```

## 11. Tabs

Tabs are good navigation when done properly:
- They are self-evident: they look like physical tabs.
- Hard to miss, and no need for instructions.
- They suggest rich, substantial sections.
- They show where you are, if the active tab is joined to the page.

Rules:
- Draw the active tab as connected to the content area, in the same colour, and make inactive tabs recede.
- Use for a small set (about 3 to 7) of peer sections.
- Make the active tab look in front of the others: same colour as the page below it, no line separating them, while inactive tabs sit behind in a darker or quieter tone. This borrows the look of a file folder, which people already understand. The link between tab and content area is what shows "you are here".
- Colour-coding sections (each tab its own colour, carried into the page) helps orientation when the number of sections is small and the colours are distinct. Do not rely on colour alone.
- Use words, not icons.
- Keep a single row. Do not stack two rows of tabs.
- On narrow screens, a horizontally scrolling tab row needs a visible edge cue, or convert to a list.
- Use real links or buttons with proper roles (`role="tablist"`, `role="tab"`, `aria-selected`) when switching content in place.
- Do not use tabs for a step sequence; use steps.

## 12. Second and third level navigation

- Second level: appears below or beside the persistent bar, for the current section only.
- Keep top-level navigation stable while the second level changes.
- Show the second level consistently in the same place.
- Third level: if you need it, ask whether the structure is too deep. Prefer a contents list on the section page.
- Make the current section clearly distinct at each level.
- Do not exceed three levels visible at once.

Page types:
| Page | Navigation it needs |
|---|---|
| Home | Persistent bar, entry points, search |
| Section landing | Persistent bar, second level, list of children |
| Content page | Persistent bar, second level, breadcrumb if deep, page name |
| Form or checkout step | Logo, back link, progress, help link |
| Search results | Persistent bar, search box with the query shown |
| Error or not found | Persistent bar, search, link home |

## 13. The trunk test (procedure)

Purpose: check that a page gives a lost visitor enough to recover and decide. Imagine being dropped on this page, blindfolded, by a tree trunk.

Run on three to five random pages (include one deep page and one from a different section). A hands-on way to run it with people: print the page, hold it at arm's length or squint so the text cannot be read, and ask them to circle each of the six things below. Anything they cannot circle is a gap. Pick the pages at random, not the ones the team likes.

For each page:

1. Hide or ignore the page's content. Look only at the navigation and layout, as if the text were greyed out. As an agent, read the page's structure and identify navigation elements, not body text.
2. Try to answer these six questions within five seconds (as a person) or by locating the element (as an agent):
   1. What site is this? (site ID)
   2. What page am I on? (page name)
   3. What are the major sections of the site? (persistent navigation)
   4. What are my options at this level? (local navigation)
   5. Where am I in the scheme of things? (you-are-here marker, breadcrumb)
   6. How can I search?
3. Score each question: pass (answered, obvious), weak (answered, needs a look), fail (no answer).
4. Record the page address, the question, the score, and the element or the missing element.
5. Fix: any fail is a severity 3 defect (see diy-usability-testing.md); a weak is severity 2 or 1.
6. Check consistency: the same answers should come from the same places on all sampled pages. A page that differs is a finding.

Results table to fill in:
```
Page URL | 1 Site | 2 Page | 3 Sections | 4 Options | 5 Where | 6 Search | Notes
```

Pass bar: all six pass on every sampled page, except that the home page may legitimately lack 5, and a focused flow page may lack 3 and 4 if a logo and back link exist.

## 14. Navigation audit table

| Check | Pass looks like |
|---|---|
| Persistent bar on every page | Same position, order, labels |
| Logo links home | Click reaches home on every page |
| Sections 5 to 9 | Short, plain labels |
| Utilities grouped | Sign in, cart, help in one place |
| Search | Box and button, on every page |
| Page name | Heading present and matches the link |
| Current location | Marked with two cues |
| Breadcrumb | Present on deep pages, links correct |
| Dropdowns | Work by tap and keyboard; parent is a link |
| Touch | Targets at least 44 px |
| 404 page | Navigation, search, home link |

## 15. Examples

### Mismatch between link and page name
Before: nav link "Get help", page heading "Support Center", browser tab "Contact us".
After: link "Help", heading "Help", tab "Help | Acme".

### Nested menu fix
Before: hover-only dropdown where "Products" itself is not a link.
After:
```html
<li>
  <a href="/products">Products</a>
  <button aria-expanded="false" aria-controls="p-menu">
    <span class="visually-hidden">Show product links</span>
  </button>
  <ul id="p-menu" hidden>...</ul>
</li>
```

### Flow page navigation
Checkout: logo (linked home), "Back to cart", step "Step 2 of 3: Shipping", link "Need help?". Removing the full menu is fine.

## 16. Trade-offs

| Conflict | Resolution |
|---|---|
| Showing everything versus keeping nav short | Show sections; put depth in a second level or search |
| Consistency versus focus (checkout) | Reduce nav in flows, keep logo and a way out |
| Breadcrumbs versus space on mobile | Show only the parent link ("< Guides") on small screens |
| Dropdowns versus touch | Make the parent a link; open on tap |
| Many sections versus clarity | Group or demote; re-test the labels |
