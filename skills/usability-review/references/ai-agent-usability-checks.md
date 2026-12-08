# How an AI agent applies this alone

Contents
1. What an agent can and cannot do
2. Setup: what to collect
3. Check 1: the first-visit walkthrough
4. Check 2: the scan test
5. Check 3: the trunk test
6. Check 4: the task walkthrough with recorded hesitations
7. Check 5: the convention and noise pass
8. Check 6: mobile and accessibility pass
9. Scoring and writing findings
10. Hand off: what real users must still answer
11. Report template
12. Agent mistakes to avoid
13. Worked example

## 1. What an agent can and cannot do

An agent can read markup, rendered text, screenshots and accessibility trees. It can follow a path and record the cost of each decision. It can find a large share of defects: missing names, vague links, mismatched headings, missing markers, tiny targets, no focus styles, hidden prices.

An agent cannot:
- Be a stranger. It has read the brief and knows the product.
- Feel confusion, urgency, trust or irritation.
- Know the words real visitors use.
- Show how fast people give up.
- Judge taste, mood, or cultural meaning.
- Find the problems caused by real-world context (glare, one hand, a bad connection).

So: treat the agent's output as a list of likely defects and open questions, not as proof that the page works. A pass from an agent means "no defect found by these checks", not "people can use it".

Method rules:
- Separate knowledge: before each check, write down what a first-time visitor knows (the page and nothing else). Do not use outside knowledge of the product.
- Work from the page as delivered (rendered text, visible labels), not from the code intent.
- Record each hesitation with a reason and a cost. Do not smooth over.
- Report what you could not verify.

## 2. Setup: what to collect

1. The URL or file, rendered at 1280 by 800 and 390 by 844 (screenshots or an accessibility snapshot).
2. The page's intended job and audience (ask or infer; mark inferred).
3. The key tasks (two to four). If not given, infer from the page and say so.
4. The first-time visitor persona: one line, what they know and want. Example: "A freelancer who has heard of invoicing tools; does not know this one."
5. The list of competitors, if any, for a comparison pass.

Output the setup at the top of your report so readers can correct it.

## 3. Check 1: the first-visit walkthrough

Simulates the first five seconds.

Procedure:
1. Take only the first screen (above the fold at 1280 by 800 and at 390 by 844). Ignore the rest.
2. List the visible text in reading order, largest first. Note images and what they convey.
3. Without using outside knowledge, write answers to:
   - What is this site or page? (one sentence)
   - Who is it for?
   - What can I do here? (three verbs)
   - Where would I click first? Why?
   - What do I not understand?
4. Compare with the intended job. Mark each answer as match, partial or miss.
5. Record question marks (see first-law file): names, link versus button, where am I, where to start, why placed there.
6. Count: question marks per screen. Target zero on key pages.
7. Check whether the identity (name or logo) and a tagline or first line are present.

Output a table:
```
Question | My answer from page only | Intended | Match | Evidence (text or element)
```

Finding examples:
- "First screen has a large image and the line 'Move forward'. I cannot tell the category. Miss."
- "Primary button 'Get started' present, contrast fine. Where to start: match."

## 4. Check 2: the scan test

Simulates a hurried reader.

Procedure:
1. Pass A: extract only headings and their levels. Write the story they tell. Does it match the page's job?
2. Pass B: extract only links and buttons (their visible text). Check each for meaning out of context. Flag "click here", "learn more", "submit", "more", duplicates that go to different places, and different labels that go to the same place.
3. Pass C: take the first sentence of each paragraph and bold terms. Does the gist survive?
4. Pass D: find walls of text (paragraphs over about 5 lines at the line length used), lists written as paragraphs, missing headings in long pages.
5. Pass E: estimate hierarchy from the rendered view (squint): grey out and downscale a screenshot to about 25 percent. Which element dominates? Is it the intended one? Are groups visible?
6. Pass F: count competing top-weight items on the first screen (target one).
7. Pass G: find happy talk and instructions. Mark candidate cuts and a proposed shorter text.

Rules for findings: quote the text; give the location (selector or heading); propose a replacement.

## 5. Check 3: the trunk test

Follow the procedure in `navigation.md`, section 13, on at least three pages: the home page, one section page, one deep page. For an agent:

1. For each page, locate in the DOM or screenshot, without reading body content:
   - Site ID (logo or name) and its link target.
   - Page name (the `h1`, matching the link that led here and the `<title>`).
   - Persistent navigation (sections), the same in place and order on all pages.
   - Local navigation (options at this level).
   - You-are-here marker (`aria-current`, a visual state, breadcrumb).
   - Search (a box and a button, or an icon with a label).
2. Fill the six-column result table. Mark pass, weak, fail.
3. Compare across pages: list differences in position, order, labels.
4. Check link targets: the logo goes home; breadcrumb links go to ancestors; the current item is not a dead link that looks live.
5. Check page names against link text that led there (find the inbound link, compare).
6. For each fail: severity 3; weak: severity 2 or 1.

Limit: you cannot tell if a marker is obvious to a person. Say "present" or "absent", and flag "obvious?" as a question for real users.

## 6. Check 4: the task walkthrough with recorded hesitations

Simulates a newcomer doing a task, step by step.

Procedure:
1. Write the task in the visitor's words, with no site labels, plus the done state.
2. Start at the entry point a visitor would use (home, or a deep link from search).
3. At every screen, before acting, write:
   - What I see that relates to the goal.
   - The candidate clicks (at least two), in order of plausibility.
   - Which I choose, and why.
   - Confidence (high, medium, low).
   - Hesitation reason, if any: unclear label, two similar options, no obvious next step, link versus button doubt, nothing looks clickable, missing feedback.
4. Act, then record what happened and whether it matched expectation.
5. If I choose wrongly, record the cost: clicks lost, whether back works, whether the state is lost.
6. Continue until done or until it takes more than about 10 steps, or confidence stays low for three screens in a row (treat as failed).
7. Record the path taken, the shortest path, and the number of decision points with low or medium confidence.

Output table:
```
Step | Screen | Candidates | Chosen | Confidence | Hesitation | Result | Cost
```

Scoring each task:
- Success, clean: no low-confidence steps.
- Success with friction: one or more low-confidence steps.
- Fail: could not reach the done state, or only by a path no stranger would take.

Do this for each key task and for one error recovery (go back, fix a typo, cancel).

## 7. Check 5: the convention and noise pass

1. List the conventions this page follows and breaks (logo, search, links, cart, footer).
2. For each break, apply the break check from the first-law file. Mark justified or not.
3. List every item that looks clickable but is not, and every clickable that does not look so.
4. Link versus button misuse: links that act, buttons that navigate.
5. Noise: shouting (count of bold or bright items), disorganised (alignment, grouping), clutter (items that serve no job).
6. Promo load on home: slots, sizes, carousels, auto-play.

## 8. Check 6: mobile and accessibility pass

Use the lists in `mobile-and-accessibility.md`. For an agent:
- Measure target sizes from computed styles (width and height of interactive elements, spacing).
- Search for hover-only behaviour (`:hover` rules revealing content; `title` attributes holding facts).
- Check the viewport meta does not disable zoom.
- Check for horizontal scrolling at 320 px.
- Check labels, alt text, headings order, contrast ratio computed from colours, focus style present, keyboard order.
- Check the input types and autocomplete.
- Note that you cannot test the real touch feel.

## 9. Scoring and writing findings

Severity (same as in the testing file):
- 3 blocker: a newcomer likely fails a key task.
- 2 major: slows or misleads.
- 1 minor: irritation.
- 0 note.

Confidence on each finding: high (clear defect, e.g. missing label), medium (likely confusion), low (depends on audience). Mark low-confidence ones as "to test".

Finding format:
```
ID | Where | What a visitor sees | Why it costs (question mark / drain) | Severity | Confidence | Smallest fix | Test with users?
```

Fix with the smallest change first (see the ladder in the testing file). Give a concrete replacement: the new text, the CSS or the markup.

Order findings: severity 3 first; within a level, those on the key path first.

## 10. Hand off: what real users must still answer

List these in the report as open questions:

1. Do people understand the tagline and the category? (five-second test with five or more strangers)
2. Do the labels match the words visitors use? (card sort, first-click test, or the label questions in a moderated test)
3. Does the main task succeed unaided for real newcomers? (three-person moderated test per round)
4. Do people notice and understand the markers and breadcrumbs?
5. Does the page feel trustworthy and professional?
6. Does it work on real phones, with real thumbs, in motion?
7. Does it work with a screen reader and keyboard used by actual assistive technology users?
8. Which of two plausible designs works better? (test, do not guess)
9. What do returning users need that newcomers do not?
10. What do people do that the team has not imagined? (watching only reveals this)

Propose the test: use the plan, tasks and script in `test-templates.md`. Pre-fill the tasks and questions from your findings, and say which findings the test would confirm or reject.

## 11. Report template

```
USABILITY REVIEW

Page(s): [URL]    Date: [ ]    Viewports: 1280x800, 390x844
Assumed job: [ ]  Assumed visitor: [ ]  Key tasks: [ ]   (mark inferred items)

SUMMARY (3 lines)
 Biggest risks: [ ]
 What works: [ ]
 Biggest unknown for real users: [ ]

1. First-visit walkthrough  (table)
2. Scan test results        (headings story; link audit; hierarchy; cuts)
3. Trunk test               (table for 3 pages; cross-page differences)
4. Task walkthroughs        (tables; scores)
5. Conventions and noise    (list)
6. Mobile and accessibility (list)

FINDINGS (sorted)   [finding table]

QUICK WINS  (fix in under an hour each)
 -
OPEN QUESTIONS FOR REAL USERS  (with the proposed test)
 -
NOT CHECKED  (what the agent could not verify, and why)
 -
```

## 12. Agent mistakes to avoid

- Using knowledge of the product to answer "what is this". Use the page only.
- Declaring a page usable because the checks passed.
- Reporting preference as defect ("I would prefer blue").
- Inventing user numbers or statistics. Report counts of your own checks only.
- Listing dozens of minor items and burying the blockers.
- Proposing a redesign where a word change would do.
- Marking "not checked" items as passed.
- Running the walkthrough with the right answer in mind: choose by what the page shows, not by where the target is.
- Treating accessibility audit tools as complete.

## 13. Worked example

Page: pricing page of a bike-rental site. Persona: a tourist who wants to rent a bike for a day.

First-visit: the first screen shows "Ride freely" and a photo of a bridge. Answers from the page only: "A travel site? Possibly bikes (a bike in the photo). Cannot tell the city or price." Intended: bike rental in Lisbon with prices. Match: partial. Question marks: 3 (category, place, where to start).

Scan test: link list reads "Discover", "Explore", "Learn more", "Learn more". Flag: two "Learn more" to different pages. Proposed labels: "Bikes and prices", "Routes", "Rental terms", "Book a bike".

Trunk test on `/rates`: site ID yes, page name "Rates" but the link said "Pricing" (mismatch), sections yes, current marker absent, search absent. Findings: sev 2 (mismatch), sev 2 (no marker), sev 1 (no search on a 12-page site).

Task: "Find out what it costs to rent a bike for a day." Steps: home, candidates "Discover" or "Explore" (low confidence), chose "Explore", a routes page, back, "Learn more" under a photo, price found in a table in step 5. Success with friction; 3 low-confidence steps.

Smallest fixes: tagline "Bike rental in Lisbon, from 12 euros a day"; rename nav "Prices"; mark the current item; add a "Book a bike" primary button.

Open questions for real users: do tourists search for "rental" or "hire"? Do they understand "Rates" or "Prices"? Test: first-click test with five people plus three moderated sessions on the booking task.
