---
name: usability-review
description: "Reviews and designs web pages and flows so a hurried first-time visitor can use them without stopping to think, and runs cheap do-it-yourself usability tests. Covers self-evident pages, scanning, conventions, visual hierarchy, cutting words, navigation and the trunk test, home pages, mobile trade-offs, goodwill, basic accessibility, and how an AI agent simulates a first visit and what it must still hand to real people. Use when asked to review a page for clarity, write labels or page copy, design navigation or a home page, settle a design argument, plan or run a usability test, write test tasks or a facilitator script, or when someone says 'users are confused', 'is this obvious', or 'can people find it'."
---

# Usability review

Make every page obvious to a person who is in a hurry, not reading closely, and new to the site. Review existing pages with a fixed set of passes, and test with real people in small, cheap rounds.

## First step: read the matching reference file

Do this before you write code, a spec or a review. The rest of this file is the short version; it leaves out the exact values, tables, templates and worked examples, and work done from it alone is shallow. Pick the one or two files below that match the task and read them now with the Read tool. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. Skip this only for a one-line answer. In your report, name the files you read.

- `references/first-law-and-scanning.md`: read when reviewing or designing a single page. First law, the question marks, how people use pages, scan-friendly design, conventions and the break check, clickables, noise, mindless choices, cutting words.
- `references/navigation.md`: read when designing or auditing navigation, page names, breadcrumbs, tabs, or when asked to run the trunk test. Includes the trunk test procedure.
- `references/home-page-and-goodwill.md`: read when designing a home page, resolving promo fights, settling design arguments, or auditing goodwill.
- `references/mobile-and-accessibility.md`: read when a design must work on phones or when checking basic accessibility.
- `references/diy-usability-testing.md`: read when planning, running or analysing a usability test, writing tasks, or choosing a remote or unmoderated variant.
- `references/test-templates.md`: read when you need a ready-to-fill test plan, task list, facilitator script, observer sheet, debrief or fix list.
- `references/test-logistics-and-fixing.md`: read when running a test and you need session timing, task selection from evidence, recruiting details, ethics, observer management, debrief mechanics, the three common problem types, low-hanging fruit, or the tweak-then-strengthen fixing sequence.
- `references/making-usability-happen.md`: read when fixes are stalling, a team needs persuading to watch a test, or a design pushes toward manipulating visitors.
- `references/ai-agent-usability-checks.md`: read when the agent itself must review a page alone: first-visit walkthrough, scan test, trunk test, task walkthrough, and what to hand to real users.

## When to use / when not

Use it when you:
- Review a page, flow, menu, home page or set of labels for clarity.
- Write or cut page copy, headings, link text, button text.
- Design navigation, page names, breadcrumbs, tabs or a home page.
- Decide whether to break a convention, or settle an argument about a design.
- Plan, run or analyse a usability test, or write tasks, scripts and fix lists.
- Simulate a first visit as an agent and report what it found and could not find.

Do not use it for:
- How a single control signals its use, feedback, error prevention (use intuitive-controls).
- Hierarchy, spacing, colour, depth as visual craft (use visual-polish) or type detail (use web-typography).
- Native platform patterns (use apple-platform-ui) or one small interaction (use interaction-details).
- Deciding whether a product idea is worth building (use validate-before-building).
- A verdict on a finished demo (use design-review).
- A conformance audit. Section 11 covers the few accessibility fixes that matter most, not a full audit.

## Core rules

Each rule: the rule, the reason, how to apply. Deep versions are in the reference files.

### 1. Self-evident first, self-explanatory second
Rule: a visitor should grasp what a page is and what to do without thinking. When that cannot be had, the page must be explainable in a glance.
Why: every question a visitor must answer ("Is that a link?", "Where do I start?", "Is this the same as that?") spends attention and goodwill. Small costs add up to leaving.
Apply: list the question marks a screen raises (names, links versus buttons, where am I, where to start, why is this here). Remove each one. If one stays, add the least text that settles it, placed where the doubt arises.
Values: aim for zero question marks on the first screen of a key page; accept at most two on secondary pages.

### 2. Design for scanning
Rule: assume people glance, pick the first plausible item and move on.
Why: they are busy, most of a page is not for them, and scanning usually works.
Apply: one dominant element per screen. Short paragraphs, headings that say what follows, lists for parallel items. Link and button text that makes sense alone. Keep the main action where the eye lands first.

### 3. Expect satisficing and muddling through
Rule: people take the first reasonable option and learn by trying. They do not weigh options or read instructions.
Why: guessing is cheap and mostly right; comparing is slow.
Apply: make the right choice also the first plausible one. Make wrong guesses cheap (back works, input kept, no dead ends). Do not rely on instructions.

### 4. Use conventions; break them only for a clear gain
Rule: use the pattern people already know unless your alternative is plainly better and still self-evident.
Why: conventions carry meaning with no words and no learning.
Apply: logo top left links home; search is a box plus a button; cart is an icon with a count; links are coloured and underlined in text; use standard names (Sign in, Pricing, Contact). Break a convention only after the test in `references/first-law-and-scanning.md` (the convention-break check).

### 5. Clear hierarchy, clearly defined areas
Rule: the layout shows what matters, what belongs together, what is part of what.
Why: people read structure before words.
Apply: more important means more prominent. Group with proximity and containers. Nest by indentation. Give each page area one purpose and a visible edge. Squint test: blur the page; the main thing and the groups must still show. For craft details use visual-polish.

### 6. Make every clickable obvious, cut noise
Rule: show what is clickable by shape, colour and position, and remove everything that competes without helping.
Why: unclear clickability costs a guess; noise hides the signal.
Apply: three noise types to hunt: shouting (too many bold, bright items), disorganised (no grid, no grouping), clutter (too many items). Remove, then group, then quiet down.

### 7. Choose effort per click, not click count
Rule: many mindless clicks beat few clicks that each need a decision.
Why: the cost of a click is the thinking it needs.
Apply: a click is mindless when the choice is unambiguous and the result predictable. Do not cut a flow to fewer clicks by cramming options into one page. Rule of thumb: three mindless clicks can cost less than one that makes people stop. A workable default, not a law.

### 8. Cut the words
Rule: remove happy talk and instructions; trim what is left.
Why: text competes with the things that matter, and people skip it.
Apply: delete welcome blurbs and self-praise. Redesign so instructions are not needed; when one stays, make it brief, placed at the point of need, and impossible to miss. A workable default: cut a first draft by half, then check nothing needed is lost.

### 9. Navigation answers six questions on every page
Rule: on any page a person can tell what site this is, what page this is, the main sections, the options at this level, where they are, and how to search.
Why: the web has no physical sense of place; navigation is the only one.
Apply: persistent navigation (site ID, sections, utilities, search, home link) in the same place on every page; page name matching the link that led to it; current location marked; breadcrumbs as a supplement. Run the trunk test (`references/navigation.md`).

### 10. The home page says what the site is and where to start
Rule: identity, mission, a few clear entry points, a path for returning users.
Why: the home page is where strangers judge the site, and every department wants a slice of it.
Apply: tagline with a concrete benefit, one primary entry point, capped promo space with one owner. See `references/home-page-and-goodwill.md`.

### 11. Mobile and accessibility are usability
Rule: design touch first without hover, with targets large enough, and without losing content. Fix the accessibility basics that cover most real barriers.
Why: a phone is the first screen for many visitors; people with disabilities use the same pages.
Apply: targets 44 by 44 CSS pixels minimum (a workable default; WCAG 2.2 sets a 24 by 24 floor), no essential hover, visible focus, text contrast 4.5:1, real labels, alt text, keyboard reachable, zoom allowed. See `references/mobile-and-accessibility.md`.

### 12. Protect goodwill
Rule: each visitor arrives with a reservoir of patience; the design drains or refills it.
Why: an empty reservoir turns small flaws into departures.
Apply: do not hide prices or contact details, punish format choices, demand needless data, sound like an advert or look amateur. Do save steps, answer likely questions, and apologise plainly.

### 13. Test a few people, often; stop arguing
Rule: there is no average user and opinion fights are unwinnable. Watch about three people try real tasks, once a month or more, and fix the worst problems.
Why: a builder cannot see a page as a newcomer does, and a few sessions expose the loudest problems.
Apply: follow `references/diy-usability-testing.md`; copy templates from `references/test-templates.md`. Usable means an average person reaches their goal with no more effort than it is worth to them; judge pages against that, not against what the team finds easy. Most findings fall into three types (the idea is not understood, the words they look for are missing, too much is going on); see `references/test-logistics-and-fixing.md` for the fixes.

### 14. Get the fixes through the team
Rule: usability work only counts when fixes ship.
Why: reports persuade less than watching a person fail.
Apply: invite decision makers to watch one live session, start with a small win, speak in the team's terms, and serve visitors, never trick them. See `references/making-usability-happen.md`.

## Procedure: building a page or flow

1. Write the page's one job and the one next action, one line each.
2. Name every label with the words visitors use. Prefer the standard name. Check each page name matches its link.
3. Sketch the layout in areas: header, navigation, content, utilities. Give each area one purpose.
4. Set the hierarchy: one dominant element, grouped items, nesting by indent or container.
5. Mark each clickable so it looks clickable. Decide link versus button (link goes somewhere, button does something).
6. Write copy short. Delete happy talk. Place any needed help next to the doubt.
7. Add navigation: site ID linked home, sections, utilities, search if there are more than a few dozen pages, current-location marking.
8. Check at phone width (320 to 430 px): targets, no hover reliance, key actions visible.
9. Run the review procedure below on your own work before showing anyone.
10. Test the key task with three real people (`references/diy-usability-testing.md`). Fix, then retest.

## Procedure: reviewing existing UI

1. State the page's job and the first-time visitor. If you cannot, that is finding number one.
2. Do the first-visit walkthrough: look at the first screen for five seconds (cover the rest). Write what the site is, who it is for, what you could do, where you would click. See `references/ai-agent-usability-checks.md`.
3. Do the scan test: read only headings, links, buttons, then only the first line of each paragraph. Record what breaks.
4. Do the squint test (or grey, 1/4 size screenshot). Does the dominant element match the page's job?
5. List question marks: names, link versus button doubts, unfamiliar patterns, missing "where am I", unclear start, unexplained placement.
6. Run the trunk test on three random pages (`references/navigation.md`).
7. Walk the key task as a newcomer, recording each hesitation with a label and severity.
8. Check mobile and accessibility basics (`references/mobile-and-accessibility.md`).
9. Check goodwill drains.
10. Triage: severity 3 (blocks the task) first, then 2 (slows or misleads), then 1 (annoys). Fix by smallest change that works.
11. List what only real users can answer (`references/ai-agent-usability-checks.md`, "Hand off") and propose a test.

## Review checklist

Each item: the check, then what failure looks like.

- [ ] First screen states what the page or site is. Failure: five seconds of looking and you cannot say.
- [ ] One dominant element. Failure: three or more items of equal weight; squint test shows a grey wash.
- [ ] Every clickable looks clickable and nothing unclickable does. Failure: plain-text links, bordered non-buttons, headings styled like links.
- [ ] Link and button text is specific and matches the destination heading. Failure: "Click here", "Learn more", "Submit"; link says Plans, page says Our Offerings.
- [ ] Links versus buttons used correctly. Failure: a button that navigates, a link that submits.
- [ ] Related items grouped by space and container. Failure: uniform gaps, headings closer to the previous block than their own.
- [ ] Page areas have one purpose and visible edges. Failure: promo boxes mixed into content columns.
- [ ] No happy talk, no instruction blocks above forms. Failure: a welcome paragraph before the useful part.
- [ ] Persistent navigation on every page, same place, same order. Failure: menu reorders, loses items, or disappears on deep pages.
- [ ] Site ID on every page, linked home. Failure: a deep page with no logo or no link back.
- [ ] Page name present, prominent, matches the link. Failure: missing, small, or different wording.
- [ ] Current section and page marked. Failure: no visual change in the menu on the current item.
- [ ] Trunk test passes on three random pages. Failure: any of the six questions has no answer in five seconds.
- [ ] Search is a box plus a button, handles real words. Failure: icon-only on a large site, zero results for plain terms.
- [ ] Home page says what the site is and where to start. Failure: only a slogan like "Reimagine growth".
- [ ] Promo space capped, owned. Failure: banner, carousel and six offers all competing.
- [ ] Mobile targets at least 44 CSS px, no hover-only facts. Failure: tooltips holding prices, tiny link lists.
- [ ] Desktop content is reachable on mobile. Failure: features missing, no way to the full site.
- [ ] Contrast 4.5:1 for body text, focus visible, labels on inputs. Failure: grey on white, outlines removed, placeholders as labels.
- [ ] No goodwill drains: prices, contact, policies are visible; formats accepted loosely; no needless fields. Failure: "contact us for pricing", rejecting a space in a phone number.
- [ ] The key task was tried by someone outside the team. Failure: all feedback is from builders.

## Quick decision table

| Situation | Do this |
|---|---|
| Two ways to word a label | Use the one the visitors say; test if unsure |
| Unsure if a custom control will be understood | Use the standard one; test the custom one with three people |
| Someone wants another promo on the home page | Ask what leaves; promo space is capped |
| Long instructions above a form | Redesign the form; keep one line at the doubt |
| Menu has 15 items | Group into at most 5 to 9 sections; move the rest to a second level or utilities |
| Argument about colour or layout | Agree on a task, test both with three people, or choose the cheaper to change |
| Hover menu on mobile | Replace with tap; never hide essentials behind hover |
| Page seems fine to the team | Treat as unverified until a newcomer has used it |
| Test finds twelve problems | Fix the three worst and easiest, retest |

## Common mistakes and fixes

### Vague link text
Before:
```html
<p>To see our plans, <a href="/pricing">click here</a>.</p>
```
After:
```html
<p>Compare the <a href="/pricing">pricing plans</a>.</p>
```

### Happy talk and a buried action
Before:
```html
<h1>Welcome to Acme!</h1>
<p>We are thrilled you are here. Please explore everything we offer.</p>
<a href="/start" class="small-link">Get started</a>
```
After:
```html
<h1>Invoices for freelancers</h1>
<p>Send an invoice in two minutes. Get paid by card or bank transfer.</p>
<a href="/start" class="button-primary">Create your first invoice</a>
```

### Everything looks equally important
Before:
```css
.card h2, .card p, .card a { font-size: 18px; font-weight: 700; color: #111; }
.card { margin-bottom: 8px; }
```
After:
```css
.card h2 { font-size: 22px; font-weight: 700; margin: 0 0 4px; }
.card p  { font-size: 16px; font-weight: 400; color: #444; margin: 0 0 12px; }
.card a  { font-weight: 600; }
.card    { margin-bottom: 32px; }
```
The title leads, the body is quieter, and the larger gap shows where one group ends.

### Page with no sense of place
Before: `<h1>Settings</h1>` with no site name, no section menu, no current marker.
After:
```html
<header><a href="/">Acme</a> <nav aria-label="Main">...</nav></header>
<nav aria-label="Breadcrumb"><a href="/account">Account</a> / Settings</nav>
<h1>Settings</h1>
```
```css
nav a[aria-current="page"] { font-weight: 700; border-bottom: 2px solid currentColor; }
```

### Hover-only help
Before: `<span class="info" title="Billed monthly. Cancel any time.">?</span>`
After: `<p class="hint">Billed monthly. Cancel any time.</p>`

### Over-strict input
Before: error "Invalid phone number" for "555 123 4567".
After: accept spaces, dashes and brackets, clean them in code, show the format only if it truly matters.

## Test quick start (full method in the testing reference)

1. Pick two to four real tasks, written in the visitor's words, naming no label from the interface.
2. Recruit three people who roughly match the audience. Do not wait for a perfect match.
3. One facilitator sits with one participant at a time; observers watch silently. About 45 minutes each.
4. Use only neutral prompts: "What are you thinking?", "What would you do if I were not here?", "What did you expect?".
5. Debrief the same day. Each observer names their top three problems; rank by votes and severity.
6. Fix the smallest set of worst problems with the smallest change that works. Retest next month, or sooner.

## Severity scale used across this skill

| Level | Meaning | Action |
|---|---|---|
| 3 | Blocker: a newcomer fails the task or needs help | Fix before the next round |
| 2 | Major: slows or misleads, but they recover | Fix soon |
| 1 | Minor: irritation, no loss | Fix when cheap |
| 0 | Note: idea or observation | Track |

Raise a problem one level when it hit most participants or sits on the key path.

## Smallest-fix ladder

Try in order, and stop at the first rung that works: change a word; change emphasis; move it; remove something; add a short hint at the point of doubt; rework a section; redesign the flow. Before adding anything, ask what can be removed or made quieter.
