# First law, scanning, and page-level clarity

Contents
1. The first law: self-evident, then self-explanatory
2. The question marks that make people think
3. How people really use pages
4. What follows from that: design rules
5. Conventions and the break check
6. Visual hierarchy and clearly defined areas
7. Obvious clickables
8. Cutting noise
9. Formatting text for scanning
10. Mindless choices
11. Omitting needless words
12. Worked before and after examples
13. Fixed rules of thumb
14. Trade-offs between these rules

## 1. The first law: self-evident, then self-explanatory

Goal: a visitor looks at a page and understands what it is and how to use it with no effort.

Four levels, best to worst:
1. Self-evident: no thought needed. The visitor sees it and knows.
2. Self-explanatory: a moment of thought, then clear. A short label or hint does the work.
3. Needs a little thought: the visitor has to reason it out. Acceptable only for rare, advanced needs.
4. Needs a manual or help: the design failed. Redesign.

Rules:
- Aim for level 1 on key pages. Settle for level 2 when the content is truly new.
- Do not trade clarity for cleverness. A witty label that needs decoding is level 3.
- Do not settle clarity by slogans such as "nothing is more than two clicks away", "speak the user's language" or "be consistent". Each helps, but the test is whether a visitor has to stop and think.
- Every question a visitor must answer takes attention away from the task. One question is cheap. Fifteen across a flow is a lost visitor.
- The aim is not zero thought everywhere. It is zero wasted thought: thought spent on the task, not on the interface.

Check method: show the page to someone for five seconds, hide it, and ask what it is and what they would click. If they cannot say, it is below level 2.

## 2. The question marks that make people think

Each item below is a source of doubt. Hunt for them on every screen and remove or settle each.

| Question mark | What failure looks like | Fix |
|---|---|---|
| Names | A label is clever, vague, jargon, or a brand term ("Launchpad", "Solutions") | Use the plain word visitors would say. If a brand term must stay, add the plain word beside it |
| Names that look alike | Two links that seem to mean one thing ("Products", "Offerings") | Merge them or make the difference obvious in the label |
| Link or button? | A link styled as a button or a button that looks like text | Links go somewhere and look like links. Buttons do something and look like buttons |
| Is that clickable? | Flat cards, icons or headings that might or might not respond | Add a cue: underline, colour, border, arrow, a distinct hover state plus a visible default |
| Where am I? | No page name, no marked current location | Add a page name and current-location marker (see navigation.md) |
| Where do I start? | Several equal entry points and no clear first step | Make one entry point dominant; label the first step "Start here" or "Get started" if it truly is |
| Why is it placed there? | An item sits where a visitor does not expect it, or the grouping is unclear | Place by convention or by what it belongs to; remove odd placements |
| What does this icon mean? | Icon only, no word, not universal | Add a text label. Universal icons only: home, search, close |
| What happens if I press it? | A button whose result is unclear or irreversible | Name the result: "Send invoice", not "Submit". Label destructive actions plainly |
| Is this the whole page? | A fold that looks like a page end | Show a visible cue that more content follows |
| Do I need to read this? | Unmarked instruction blocks or legal text mixed with content | Move out of the main flow or shrink; make it obviously skippable |

Rules for counting: a trivial question (a familiar icon) costs little; an unfamiliar one, a few seconds. Cut by severity: remove anything that stops the task first.

## 3. How people really use pages

Three behaviours, all rational:

1. Scanning, not reading. Visitors look at a page, glance over parts, and click the first thing that seems close to what they want. They read only fragments. Reasons: they are in a hurry, they know they do not need all of it, and they are good at it.
2. Satisficing. They take the first reasonable option, not the best. Weighing all options costs more than a wrong guess does, and a wrong guess is cheap (back button). A rational decision when guessing is cheap and mostly right.
3. Muddling through. They do not learn how the thing works. They work out enough to get what they want and ignore the rest. Many never find the features designers think are central. They keep using a clumsy path for years. They rarely read instructions, and when they do, it is after trying.

Reasons they do not read instructions: they are fine without, the instructions look like work, and they think they already know.

What a scanning eye catches (write the page so these are present where it matters):
- Words that match the task in hand: the visitor's own words for what they came to do.
- Words that match an ongoing personal interest (a hobby, a team, a project).
- Hard-wired triggers: "free", "sale", "new", a price, and the visitor's own name once signed in. Use them only when true; a false trigger costs goodwill.

Why satisficing is rational, so you design for it and do not fight it:
- Visitors are in a hurry, and a wrong guess costs one tap on back.
- Weighing every option costs more than trying one.
- On most sites, comparing options does not pay off, because the pages do not make the options comparable.
- Guessing is more engaging than deciding, and the first plausible link is often right.

Mental models: muddling through means visitors act on a partial or wrong model of how the thing works (a common one: not knowing the difference between the browser, a search engine and a site). Do not assume they know your structure or vocabulary. If a design only works when the visitor holds the right model, it fails for those who do not. In tests, record what model the participant seems to hold; a wrong model that is common is a design fault, not user error.

Implication for testing: what you see people do is often illogical but consistent. Do not dismiss a muddle as stupidity. It is design feedback.

## 4. What follows from that: design rules

| Behaviour | Design response |
|---|---|
| Scanning | Clear hierarchy, headings, short paragraphs, bullets, bold on key terms, link text with meaning |
| Satisficing | Make the correct choice also the first plausible choice. Do not hide the main path under an option that looks as good |
| Muddling through | Make wrong turns cheap: back works, input kept, "undo" or confirmation on destructive moves. Do not rely on a tour |
| No instructions read | Redesign so they are not needed; put the one that remains at the point of doubt |
| Fast decisions | Keep the number of options per decision small (about five to nine for nav, fewer for primary actions) |

Do not design for the careful reader. Design for the glance and let the careful reader get the same result more slowly.

## 5. Conventions and the break check

Why conventions exist: a pattern repeated across many sites teaches people once. Users bring the habit to your page. A familiar pattern costs nothing; an unfamiliar one costs a question mark.

Common web conventions (defaults):
- Logo or site name top left, linked to home.
- Primary navigation along the top, or in a left rail on content-heavy sites.
- Utilities (sign in, account, cart, help) top right.
- Search as a box with a magnifier or "Search" button.
- Links: coloured or underlined; visited state may differ.
- Cart as a trolley or bag icon with a count.
- Footer holding legal, contact, secondary links.
- Form submit as a primary-coloured button at the end, labelled with the result.
- Standard page names: Home, About, Pricing, Contact, Sign in, Help.

Break check. Break a convention only when all of these hold:
1. The new pattern has a concrete gain (a number you can name: fewer steps, fewer errors, higher completion).
2. It is self-evident at first sight, or self-explanatory in a glance.
3. It does not clash with a convention people hold for a similar element on the same page.
4. You will test it with three newcomers, and at least two use it unaided.
5. You can revert it cheaply.

If any item fails, use the convention.

Edge cases:
- Internal consistency beats external convention: if the whole site uses a pattern, follow it on new pages.
- Conventions are local. A tool used daily by experts can have its own conventions. A site visited once cannot.
- A brand may break visual conventions (colour, shape) but should not break behavioural ones (where the logo goes, what a link looks like).

## 6. Visual hierarchy and clearly defined areas

Three jobs of hierarchy:
1. Show importance: more important is more prominent (larger, bolder, higher contrast, more space around it, higher on the page).
2. Show relatedness: items that belong together are grouped (proximity, shared background, border, shared alignment).
3. Show containment: a sub-item looks nested within its parent (indent, smaller size, container).

Practical procedure:
1. List the page's items from most to least important.
2. Give the top item the most visual weight. Only one item gets top weight.
3. Group related items. Increase space between groups relative to space within groups (workable default: gap between groups at least twice the gap within).
4. Nest by indent or container.
5. Squint test: shrink the page to a thumbnail or blur it. The top item must still stand out, and groups must still read as groups.

Clearly defined areas:
- Divide a page into a few areas, each with a purpose (header, navigation, main content, side content, footer).
- Make each area distinguishable: space, a background change, or a line.
- Keep areas in consistent positions across pages.
- A visitor can then dismiss areas they do not need without reading them. Ignoring should be easy.
- Failure: a promo box inside the content column that looks like content; a nav that seems like part of the article.

Headings:
- A heading is closer to the text it introduces than to the text before it. Check the gap above is larger than the gap below.
- Levels differ visibly. Do not use the same size for two levels.
- Heading text says what follows, not a theme.

For craft values (type scale, spacing scale, colour), use visual-polish.

## 7. Obvious clickables

A visitor will not click what does not look clickable, and will click what does.

Checklist:
- Links in text are coloured and underlined (underline is safest), and not coloured the same as plain emphasis.
- Buttons have a fill or border, padding, and a pressed or focus state.
- Cards that are links: make the title a real link, add a visible cue (arrow, "Read more" with the destination), and enlarge the click area to the card.
- Icon buttons have text, or a universally understood icon.
- Non-clickable items do not use the same colour as links, and are not underlined.
- Do not rely on hover to show clickability. Mobile has no hover.
- The cursor changes to a pointer on desktop, as a backup, not the cue.

Link versus button:
| If it | Use |
|---|---|
| Takes you to another page or place | Link |
| Changes something, submits, opens a dialog | Button |
| Does both | Button when the primary result is an action; link when navigation is primary |

Visited links:
- Keep visited and unvisited text links visibly different (a darker or muted shade). The difference tells people where they have been, which cuts repeat visits to the same wrong page. Do not set both states to one colour for the sake of tidiness.

Test: a visitor can name which items on the page are clickable in five seconds, and is right.

## 8. Cutting noise

Three types of noise:
- Shouting: too many items use bold, bright, big treatments. If everything shouts, nothing is heard. Remove emphasis until only the top two or three items have it.
- Disorganised: no grid, no alignment, no grouping. Align to a few vertical lines, group, name groups.
- Clutter: too many items. Remove. Then remove again.

Stance: treat every element as noise until it earns its place. Do not ask "why remove this?" Ask "what does a hurried visitor lose if it goes?" If the answer is nothing, remove it. Reviewers who start from "keep unless proven harmful" end with cluttered pages.

Order of attack:
1. Remove items that do not help the page's job.
2. Group what remains.
3. Quiet down what is secondary: smaller, lighter, less contrast.
4. Check the squint test again.

Cheap heuristics:
- Decorative images that carry no information are noise. Remove them or shrink them.
- Divider lines used everywhere are noise. Use space first.
- Auto-playing media, tickers, animated banners are noise, and a drain on goodwill.
- Banners that look like ads are ignored. Do not put key content in the shape of an ad.
- Repeated links to the same place within a screen are clutter unless they serve different needs.

## 9. Formatting text for scanning

| Technique | Rule |
|---|---|
| Headings | Descriptive, in a clear hierarchy, with more space above than below |
| Paragraphs | Short; first sentence states the point; one idea each |
| Lists | Use bullets for parallel items (3 or more). Use numbers only for steps |
| Bold | Only for the terms a scanner should catch. A workable default: no more than a few words per paragraph |
| Links | Meaningful text, never "click here" |
| Line length | About 45 to 75 characters for body text (see web-typography) |
| Tables | For comparison; not for layout |
| Walls of text | Split, add headings, cut |

Test: read only headings, bold terms and the first line of each paragraph. The gist should survive.

## 10. Mindless choices

Rule: the number of clicks matters less than how much thought each click takes.

A click is mindless when:
- The visitor knows what it is.
- The result is predictable.
- The visitor does not have to compare options.

Comparison:
| Design | Clicks | Thinking per click | Typical result |
|---|---|---|---|
| One page with 40 links, grouped unclearly | 1 | High | Slow, often wrong |
| Three levels, five clear choices each | 3 | Very low | Fast, confident |

Scent of information: a visitor keeps going when each link gives off a strong sign that the goal is nearer. A link that names its target plainly gives a strong scent; a vague, clever or overlapping one gives none and the visitor doubts the path. Check each link on a path: does its label promise what the next page delivers? If the visitor must guess, rewrite the label before changing anything else.

Hard choices to look for (and how to ease them):
- A top-level split that asks visitors to classify themselves ("home user or business?", "member or subscriber?") when they cannot tell which fits. Fix: ask a simpler first question, or let one choice lead to a screen that shows only what that choice needs. Never show every account state and its fields at once.
- Forms that ask questions people find hard to answer (a category they do not know, a figure they must look up). Fix: say where to find it, offer examples, or ask later.
- Mixed groups of options where the visitor must work out which one is theirs. Fix: hide what is not relevant until a first selection is made.

Rule of thumb (a workable default, not a law): three mindless, unambiguous clicks cost about as much as one click that needs thought. The exceptions: a path used over and over, and slow-loading pages, where fewer clicks matter more.

Guidance:
- Do not remove a level when that level makes the choices clearer.
- Do not pack a page to save a click when it adds doubt.
- Where thinking is unavoidable, give brief, timely, unavoidable guidance: a short hint at the point of doubt, in the visitor's line of sight, that cannot be missed or dismissed by accident. A tooltip that only appears on hover fails "unavoidable". A paragraph at the top of the page fails "timely".
- Examples of good guidance: a one-line format hint under a field; a short label under a choice describing the result; a sentence above a first-use empty state saying what to do.
- A workable default: no hint longer than about 12 words.

## 11. Omitting needless words

Two big offenders:
1. Happy talk: introductory text that praises or greets and says nothing ("Welcome to our award-winning site..."). Delete it. Test: does the sentence give the visitor a fact or a next step? If not, cut.
2. Instructions: if people need them, the design is unclear. Try to fix the design. If an instruction stays:
   - Make it short, one or two lines.
   - Put it next to the thing it explains.
   - Write it as an action: "Enter the code from your email."
   - Put the instruction where the doubt arises, not at the page top.

Method: for each paragraph, cut it by half, then check what the visitor lost. If nothing, cut it by half again.

What cutting buys, so you can argue for it:
- Less noise on the page.
- The useful content becomes more prominent.
- Pages get shorter, so more fits on the first screen and less scrolling is needed.

Where to look for needless text: the top of a section front or landing page (a block that restates what the menu already says), a welcome blurb that repeats the mission, "how to use this page" notes, and lines that announce what comes next ("Below you will find"). A page that exists only to list its children needs a title and the list, not a paragraph of framing.

Mission statements are internal text. Do not paste one in place of a welcome blurb; say what the site does in the visitor's words (see home-page-and-goodwill.md).

Labels:
- Prefer one or two words: "Pricing", "Sign in".
- Do not repeat the section name in each label ("Account settings", "Account billing", "Account profile" inside Account).
- Do not use "please", "kindly" or "simply" as padding.
- Make the first words carry the meaning, since scanners read only the first words.

Edge case: some text is not noise (legal, safety, prices, error explanations). Do not cut facts; cut talk.

## 12. Worked before and after examples

### Labels
Before: `Discover our solutions` / `Learn more` / `Click here to contact us`
After: `Services` / `See pricing` / `Contact`

### Form hint
Before (above form): "In order to create your account, please fill in all fields marked with an asterisk, taking care that your password meets the requirements listed on the right-hand side."
After: label "Password", hint under it: "At least 10 characters."

### Card links
Before:
```html
<div class="card" onclick="go('/plans')">
  <h3>Plans</h3><p>See what fits.</p>
</div>
```
After:
```html
<a class="card" href="/plans">
  <h3>Plans</h3>
  <p>Compare monthly and yearly prices.</p>
  <span class="card-cue">View plans &rarr;</span>
</a>
```

### Grouping by space
Before:
```css
.form label, .form input, .form .group-title { margin: 8px 0; }
```
After:
```css
.form .field { margin: 0 0 12px; }          /* within a group */
.form .group { margin: 0 0 32px; }          /* between groups */
.form .group-title { margin: 0 0 8px; font-weight: 700; }
```

### Scannable paragraph
Before: a 90-word paragraph explaining three features.
After:
```html
<h2>What you get</h2>
<ul>
  <li><strong>Drafts</strong> save as you type.</li>
  <li><strong>Reviews</strong> go to one inbox.</li>
  <li><strong>Publishing</strong> runs on a schedule.</li>
</ul>
```

## 13. Fixed rules of thumb

Apply these without debate unless a test shows otherwise:
- No small, low-contrast text. Small grey on white is the commonest unreadable pattern.
- No labels that live only inside a form field. When the field fills, the label vanishes, and people cannot check what they typed. Keep a visible label above or beside the field.
- Visited and unvisited links look different.
- A heading sits closer to the text it introduces than to the text above it.
- Define "usable" as: an average person can reach their goal with no more effort than it is worth to them. Judge each page against that, not against what the team finds easy.

## 14. Trade-offs between these rules

| Conflict | Resolution |
|---|---|
| Cutting words versus clarity | Cut until a test participant would have to ask; stop there |
| Convention versus brand | Keep behaviour conventional; style freely |
| Few clicks versus mindless clicks | Pick mindless; trim clicks only where thought stays the same |
| Hierarchy versus equal treatment of items | If items truly are equal, use equal weight and a clear grid; do not invent a winner |
| Dense page for expert users versus clean page for newcomers | Newcomer pages stay light; experts get shortcuts and density behind a clear path |
| Self-evident versus compact | Prefer self-evident; recover space with better grouping, not smaller targets |
