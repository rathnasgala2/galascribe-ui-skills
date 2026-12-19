# End-to-end experience, unseen parts, integration and constraints

Contents
1. The whole experience is the product
2. The lifecycle walk
3. Packaging equivalents
4. Unseen parts checklist
5. Integration across layers
6. Challenging constraints
7. Pushing for the better version late
8. Value over revenue in the review
9. Lifecycle stage tables
10. Worked walk
11. Trade-offs
12. Before and after

## 1. The whole experience is the product

The user does not meet a screen. They meet a series: finding it, getting it, starting it, using it, hitting trouble, getting help, updating it, leaving it. The product owner is responsible for the whole series, including parts built by other teams or bought in.

Rules:
- If the user would blame the product, the product owns it. This includes the payment page, the email, the app store listing, the help article, the cancellation path.
- A great core with a poor edge is a poor product to the person at that edge.
- The seams between parts (web to app, app to email, product to support) are where most defects hide.
- Do not accept "that is another team's". The review verdict covers the experience.

## 2. The lifecycle walk

Walk each stage in order. Mark pass, partial, fail or not checked. Report the first stage that fails.

| # | Stage | What to do in the review |
|---|---|---|
| 1 | Discovery | Arrive from the real route: a link, listing, search result or invite. Does the promise match the product? |
| 2 | Getting it | Add it to the device, fetch it or sign up. Count steps. Check permissions asked and when |
| 3 | First run | The first screens. The thirty-second test (see cold-pass.md) |
| 4 | Setup | What the user must supply. What could be defaulted, looked up or deferred |
| 5 | First value | The first useful result. Time and steps |
| 6 | First message | The first email, notification or text the product sends |
| 7 | Daily use | The repeated task, ten times. Speed and friction |
| 8 | Growth | More data, more items, more people. Does it hold up at a hundred times the content? |
| 9 | Failure | Offline, errors, expired sessions, declined payments, lost data |
| 10 | Recovery | Undo, restore, retry, support contact. Can the user get back to a good state? |
| 11 | Upgrade | New versions, plan changes, migrations. What changes under the user's feet? |
| 12 | Help | Search, docs, support. Can a person get an answer without leaving frustrated? |
| 13 | Sharing | Invite, export, send. What does the recipient see? |
| 14 | Leaving | Cancel, delete, export data. Is it easy, honest and complete? |
| 15 | Return | Come back after a month. Is the state sensible? Are they welcomed back or lost? |

Rules per stage:
- Walk the stage as a user would, not by reading config.
- Check what the user sees at each seam, such as the redirect between sign-up and the product.
- If you cannot walk a stage (for example upgrade, with only one build), list it under Not checked and ask for a way to test it.

## 3. Packaging equivalents

Physical products have a box, and the first minute with it decides the first impression. Software has equivalents. Treat each as a designed part, reviewed with the same standard.

| Equivalent | Review focus |
|---|---|
| Setup or fetch | Size, time, steps, permission prompts, how it looks while it sets up |
| Store or listing page | Plain description, real screenshots, honest claims |
| Sign-up | Fewest fields, no gate before value where avoidable, clear privacy reasons |
| Welcome screen | One sentence, one action |
| First email | Subject says what it is, one action, readable on a phone, plain sender name |
| Verification step | Quick, clear, and recoverable if the email does not arrive |
| Receipt and invoice | Clear amounts, dates, how to cancel, how to reach support |
| Empty state | Tells what goes here and how to add the first one |
| Sample content | Real enough to show the point, deletable in one action |
| Release notes | Short, in user terms, only what changes the user's experience |
| Removal or delete | Clean, honest, with data export offered |

Rules:
- The first minute after getting the product is the packaging moment. It must be deliberate and polished.
- Unboxing in software is: first screen, first action, first result. Design it, review it.
- First email and receipt are read by every user. They deserve more care than a rarely used setting.
- Do not promise in the listing what the product does not do.

## 4. Unseen parts checklist

Care for parts few people see. Open at least eight in a full review. Tick, fail or list as unchecked.

- [ ] Error message for a failed save, with what happened, why, and what to do
- [ ] Empty state of each main list
- [ ] Loading state of each main screen
- [ ] Offline state and reconnection behaviour
- [ ] Not-found page and permission-denied page
- [ ] Session expiry and sign-in return path
- [ ] Settings and account pages
- [ ] Notification and email text, including the plain-text version
- [ ] Password reset and verification flow
- [ ] Long content: very long names, huge numbers, many items
- [ ] Very short content and missing optional fields
- [ ] Non-Latin text, right-to-left text, emoji
- [ ] Print view, export file, shared link preview
- [ ] Keyboard-only navigation and visible focus
- [ ] Screen reader labels on the main path
- [ ] Smallest and largest supported screens, landscape, zoomed text
- [ ] Dark mode and high contrast if supported
- [ ] Reduce motion, sound off
- [ ] Time zones, date formats, currency
- [ ] Browser back and forward, reload mid-flow, duplicate tabs
- [ ] Permission denied (camera, location, notifications) and how to recover
- [ ] The source of the page: title text in the tab, favicon, share card
- [ ] Back end and tooling a user never sees but feels: rate limit messages, timeouts, retries
- [ ] Data behind the screen: tidy, no leftover test data, correct labels in exports
- [ ] The code and assets under the surface, where relevant: no console errors, no broken asset links

Standard: the unseen part is held to the standard of the front. If a user would think "they did not care about this", it is a finding.

Weighting: errors, empty and first-message states are more important than print views. Check those first.

## 5. Integration across layers

A physical product succeeds when hardware, software and service were designed together. In software, the equivalent layers are front end, back end, copy and support. A user senses mismatches between them.

| Layer | Owns | Mismatch the user feels |
|---|---|---|
| Front end | What is seen and touched | Beautiful screen that waits on a slow call |
| Back end | Data, speed, rules, limits | A rule the screen does not explain, a limit reached without warning |
| Copy | Words in the product, emails, errors | Different terms than the screen, or tone shifts |
| Support | Help, answers, humans | Answers that contradict the product, hidden contact route |
| Business rules | Pricing, plans, policy | A paywall appearing mid task, renewals not announced |
| Data and sync | State across devices | Different content on phone and web |
| Third parties | Payments, maps, sign-in | A different look and behaviour at each handoff |

Review method:
1. Trace one user action across every layer. For example: press Save. What does the screen show, what does the server do, what does the email say, what does support say if it fails?
2. Compare words across layers. Collect the same concept's name from the screen, the error, the email and the help. They must match.
3. Compare states across layers. When the server says failed, does the screen say failed?
4. Check limits: what the back end refuses should have been prevented or explained in the front end.
5. Check the handoffs: payment page, sign-in provider, external links. Does the user know they left and can they return?
6. Check support: can a user find help from the failing screen? Does the answer match the product?
7. Check the timeline: after an action, which message arrives and when?

Findings to record in this area: duplicated terms, contradictory states, a server rule without a screen explanation, a front end that promises what the back end cannot, a support article describing an old version.

Fixes belong to the whole. When the front end hides a back-end limit, say which layer should change. Often the better fix is in the back end (remove the limit) rather than in copy (explain the limit).

## 6. Challenging constraints

When something is awkward, the stated reason is often a habit. Ask until the real cause appears.

Method: ask why up to three times.
1. Why is it like this? (the stated reason)
2. Why is that reason true? (the cause behind the reason)
3. Why must that remain true? (is the cause a real limit?)

Sort the answer into one of these:

| Class | Meaning | Action |
|---|---|---|
| Physical or legal limit | Cannot be changed | Design around it, hide the cost from the user |
| Real technical limit | Costly to change | Estimate the cost to remove. Compare with user cost. Decide |
| Decision made earlier | A choice, not a limit | Reopen. Evidence beats history |
| Habit or convention | Nobody chose it | Remove |
| Fear | A risk that is unlikely or manageable | Test it, then remove |
| Unknown | Nobody can say | Investigate before accepting |

Rules:
- A constraint named only as "the system works this way" is unproven until traced.
- Convert every real limit into a cost stated in the user's terms: seconds, steps, mistakes, lost work.
- Compare the cost of removing the limit with the cost to all users over time. The user pays every day. The team pays once.
- Ask the maker what they would do with no limit. The answer shows what the product wants to be.
- Propose a change to the limit when the numbers justify it. Propose a workaround only when they do not.
- Record accepted constraints in the log, with the reason, so they are not argued again without new facts.
- When the maker says "too hard", ask for a one-day spike and a report of what was tried. A difficulty estimate is a guess until someone tries (standards-and-evidence.md section 11).
- When a goal is called impossible, ask what would have to be true, ask for first steps and a check date. Stretch the target, never the facts (standards-and-evidence.md section 12).

Example ladders:

- Why does the user wait for the upload before naming the file? Because the name is attached to the upload record. Why? Because the record is created on completion. Why must it be? It need not. Create the record first. Class: habit. Action: change order.
- Why are there two sign-in screens? Because two systems own accounts. Why? Because of an acquisition. Why must both persist? A migration is possible. Class: decision made earlier. Action: plan a merge.
- Why must the form ask for a tax number? Because a legal rule applies in one country. Why ask everyone? The form is shared. Why? Nobody split it. Class: habit. Action: ask only in that country.

## 7. Pushing for the better version late

Late in a project there is pressure to ship what works. The reviewer still asks whether a clearly better version exists.

Test:
1. Name the better version in one paragraph. If you cannot, there is no case.
2. Estimate the user gain: steps saved, errors avoided, time to value. Use real numbers from the pass.
3. Estimate the cost: time, risk, regression surface, other work displaced.
4. Judge whether the gain recurs for every user, or touches an edge.
5. Choose and record.

Decision table:

| Gain | Cost | Decision |
|---|---|---|
| Large, hits the core path | Low or moderate | Do it now. Delay the release |
| Large, hits the core path | High | Do it now if the current core is flawed. Otherwise ship and schedule next round with a date |
| Small, edge case | Any | Log for later |
| Unknown | Any | Prototype it quickly and demo. Decide after |
| Large but changes the promise made to users | Any | Check users' expectations. Decide as a product choice, not a polish one |

Rules:
- Say plainly: this is good enough to ship, and a better version exists. Name the cost either way.
- Do not use lateness as an excuse. Lateness is a cost to be weighed, not a reason.
- Late changes risk new defects. Require a fresh cold pass and an unseen-parts check after.
- If the team asks for more time without a named change, decline. Time without a named change has no end.

## 8. Value over revenue in the review

The review judges the product by what it gives the user. Revenue follows from a product that gives real value. It does not replace it.

Rules:
- Do not approve a design because it raises a metric while it makes the user's job harder.
- Flag patterns that spend user attention for the team's gain: hard-to-find cancel, pre-ticked consents, fake urgency, interruptions to push upgrades.
- Pricing, plan and paywall placement are part of the experience. Review where the user meets them.
- Ask whether the user will be glad they chose this a month later.
- When business needs conflict with user needs, state both and name which the verdict favours and why.

## 9. Lifecycle stage tables

First run:

| Question | Pass looks like |
|---|---|
| Does the first screen say what to do? | One sentence, one action |
| Are permissions asked in context? | At the moment of need, with a reason |
| Is account creation deferred? | After first value where possible |
| Is there sample content? | Realistic and removable |
| Is the first result quick? | Within three steps |

Failure and recovery:

| Failure | Pass looks like |
|---|---|
| Network lost | A message that says so, work kept, retry on return |
| Server error | Plain sentence, what to do, nothing lost |
| Payment declined | Reason, how to fix, no lost cart |
| Session expired | Return to the same place after sign-in |
| Conflicting edits | Clear choice, no silent overwrite |
| Accidental delete | Undo, or restore from a trash |

Leaving:

| Step | Pass looks like |
|---|---|
| Find cancel | Within the account area, named plainly |
| Confirm | One step, states the effect and the date |
| Data | Export offered, delete offered, honest about timing |
| After | A message confirming it, and no further marketing |

## 10. Worked walk

Invented product: a recipe-saving app.

| Stage | Result | Note |
|---|---|---|
| Discovery | Pass | Listing shows the real first screen |
| Getting it | Partial | Asks notification permission before the first screen |
| First run | Fail | Four tutorial cards before any content |
| Setup | Partial | Asks dietary preferences, used nowhere visible |
| First value | Fail | Saving the first recipe needs an account |
| First message | Partial | Welcome email is a wall of text, no clear action |
| Daily use | Pass | Saving takes two taps |
| Failure | Fail | Offline save shows a raw error code |
| Upgrade | Not checked | One build only |
| Leaving | Fail | Delete account is by email request only |

First failing stage: First run. Consequence for the verdict: the entry experience must be fixed before polish.

## 11. Trade-offs

- End-to-end care competes with core features for time. A broken first run costs more users than a missing feature.
- Third-party parts (payments, sign-in) cannot be restyled fully. Review the handoff copy and the return path.
- Perfect unseen parts are impossible. Prioritise by how many users meet it and how bad the moment is.
- Support integration may be outside the team. Report the gap and the owner.
- For usability of navigation and page structure, use usability-review. For error prevention and feedback inside a control, use intuitive-controls.

## 12. Before and after

Lifecycle:
- Before: "Onboarding is fine."
- After: "Stage 3 fails. Four cards before any content. Stage 5 fails. An account is needed to save the first item. Move account creation after the first save."

Unseen:
- Before: "Only the main flow was reviewed."
- After: "Opened ten unseen parts. Fail: offline error shows a status code; 404 shows a stack trace; welcome email has no action. Not checked: print, right-to-left."

Integration:
- Before: "Copy could be better."
- After: "The screen says Workspace, the email says Team, the help page says Organisation. Use Workspace everywhere."

Constraint:
- Before: "It has to be two steps because of the API."
- After: "Why two steps? The record is created on completion. Why? Not required. Create it first. The user then sees one step."
