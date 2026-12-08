# Do-it-yourself usability testing

Contents
1. What it is and why it works
2. Why a few users, every month
3. Recruiting loosely
4. What to test at each stage
5. Writing tasks and scenarios
6. Setting up the session
7. The facilitator's job and neutral prompts
8. What observers do
9. After each session and the debrief
10. Picking the worst problems
11. Severity scale
12. Fixing with the smallest change that works
13. Remote and unmoderated variants
14. Mistakes in testing
15. Running order for a morning
16. Trade-offs

Ready-to-fill templates are in `test-templates.md`. Logistics, ethics, observer management, common problem types and the fixing sequence are in `test-logistics-and-fixing.md`. Getting the fixes through a team is in `making-usability-happen.md`.

## 1. What it is and why it works

A usability test: one person at a time tries to do real tasks with your design while you watch and listen. They think aloud. You note where they hesitate, err or give up. The team then fixes the worst problems.

It is not a research study, a survey or a focus group. It does not prove anything statistically. Its purpose is to find problems you can fix.

Why it works:
- Builders cannot see their design as a stranger does. They know too much.
- Watching a real person struggle with something you thought was clear convinces a team faster than any report.
- Problems that block people are found by almost every participant. You do not need many.

## 2. Why a few users, every month

- Early rounds find the same big problems again and again. After three participants you have more problems than you can fix.
- Most teams find far more problems than they fix. The bottleneck is fixing, not finding.
- A small test run often beats a large test run rarely: the design changes between rounds, so each round tests the latest version.
- Run one morning a month as a standing habit (workable default: three participants, about an hour each, with a debrief the same day).
- A test of three, then a fix, then another test of three beats one test of twelve.
- Test earlier than feels comfortable. Rough designs are cheaper to change.
- When the audience has clearly different groups with different needs, test a few from each group (two or three each).

Caveat: three people will not reveal rare problems or give percentages. Do not report "30 percent of users". Report what you saw and how serious it was.

## 3. Recruiting loosely

Rules:
- Do not wait for perfect matches. Testing with someone close to your audience beats testing with no one.
- Recruit by the skill that matters (comfort on the web, familiarity with the domain), not by demographics.
- Avoid team members, anyone who knows the product well, and people who build sites. Friends, family and neighbours who do not know the product are fine.
- Never reuse a participant on the same product, and do not let the sales team pick the people.
- Details, incentives, standby cover and ethics: see `test-logistics-and-fixing.md`.
- Match the audience loosely: first-time customers, a mix of expert and novice users.
- If the site has experts and novices, include both.
- Offer a small incentive. A workable default: a gift card or payment sized to the time, more for specialists. Tell them up front.
- Sources: customer lists, colleagues from other departments, friends of friends, community groups, a notice on the site, a recruiting panel, neighbours.
- Over-recruit by one person (no-shows happen); schedule slack between sessions of about 15 minutes.
- Screen briefly (two or three questions) but do not make it a gate you cannot meet.
- Get consent for recording and note-taking in advance, in plain language, and say what you do with the data.
- Prefer people who will not feel obliged to be polite to you (not your boss or your biggest client).

## 4. What to test at each stage

| Stage | What to test | How |
|---|---|---|
| Idea | Competitors and similar sites | Have participants do the same tasks on competitor sites; learn what works and what annoys. You learn what to copy and what to avoid |
| Sketch or paper | The concept and the labels | Paper sketches or a rough wireframe; ask what each part is; walk through tasks by pointing |
| Visual design (comps) | Whether polish hurt clarity | Test the visual version of an already tested wireframe |
| Clickable mock | The flow and the wording | A prototype with the key paths clickable; test the key tasks |
| Working build | The real thing | Real data; real tasks; check mobile and slow connections |
| Live site | Whether it works and what changed | Re-run the key tasks; track recurring problems monthly |
| Before a redesign | The current site | Find out what must be fixed and what to keep |
| After a redesign | The new site | Compare with the earlier round |

Competitor testing:
- Choose two or three competitors or analogues.
- Use the same tasks on each.
- Note what people do on each: where they go first, what they say, what delights them.
- Do not copy features blindly; copy solutions to observed problems.

Sketch testing:
- A drawn page on paper is enough; hide the sketch details that do not matter.
- Ask: "What do you think this is? What would you do here? What do you expect to happen?"
- Move paper pieces or swap sketches as the participant "clicks".

Rule: test as early as you have something a person could react to. Do not wait for polish. Polished designs make participants polite and make the team defensive.

## 5. Writing tasks and scenarios

A task is something a participant tries to do. A scenario is the short story that gives context.

Rules:
- Choose tasks that real visitors do, and that matter to the business (the most common and the most valuable).
- Write them in the participant's words, not the site's labels. Do not name any menu, button or page.
- Give just enough context and any data the participant would not know (an account, a budget, a date).
- Make the end state clear: what counts as done.
- Prefer a goal ("Find out what it costs to ship a parcel to Canada") over steps ("Click Shipping").
- One goal per task. Order from easy to complex; start with an easy one to build confidence.
- 3 to 5 tasks fit about 30 to 40 minutes. Have spare tasks in case time remains.
- Pilot the tasks on a colleague to find ambiguity.
- Do not use tasks whose answer you must lead them to.

Scenario example:
- Weak: "Use the search to find the summer sale page."
- Strong: "You want a new rucksack and hope to spend under 60 euros. Find one you would consider, and tell me what you would do next."

Task kinds:
| Kind | Example |
|---|---|
| Find information | "How long does delivery take to Spain?" |
| Do a transaction | "Order the blue one in size M" |
| Compare | "Which plan suits a team of four?" |
| Recover from a mistake | "You put the wrong address; change it" |
| Orient | "What is this site? Who is it for?" |

First-look task: before any task, show the home page for a short time and ask what the site is, who it is for, and what they would click first. It tests identity and mission.

Add a "what would you expect" question when tasks reach a screen the participant has not seen.

## 6. Setting up the session

Roles:
- Facilitator: one person, sits with the participant, runs the script.
- Participant: one person at a time.
- Observers: the team, in another room or on a video feed. Not the facilitator.
- Note-taker: optional, if the observers are few.

Room and kit:
- A quiet room, a computer or phone, a mouse, a screen share or recording (with permission).
- If observers watch, give them a view of the screen and sound, and a rule: silent, taking notes.
- Reset the design between sessions (log out, clear data, original start page).
- Have a backup plan if the prototype breaks.
- Print or open the task list and observer sheets.
- Have water and a thank-you ready.

Time per session: about 45 to 60 minutes including welcome and wrap-up; the test itself 30 to 40 minutes.

## 7. The facilitator's job and neutral prompts

Job:
- Put the participant at ease.
- Keep them thinking aloud.
- Keep to the tasks and the time.
- Stay neutral. Do not help, explain, defend or react.

Principles:
- The participant is not being tested; the design is.
- You want to see what they do alone. Silence is useful.
- Do not answer questions about the design. Turn them back.
- Do not lead. Do not say "Did you see the menu?".
- Do not argue with a comment, even if it is wrong. Note it.
- Do not apologise for the design in front of the participant.
- Take notes only when needed; the observers take notes. Keep eye contact.

Neutral prompts (use these):
| Situation | Say |
|---|---|
| Silent for a while | "What are you thinking?" |
| They sigh or frown | "What just happened?" or "What did you expect?" |
| They ask "Should I click this?" | "What would you do if I were not here?" |
| They ask "Is this right?" | "What do you think?" |
| They ask how something works | "What would you expect?" |
| They are about to give up | "What would you do next if you were at home?" |
| After a surprising action | "Can you tell me what you were looking for?" |
| After the task | "How did that go?" |
| Time to move on | "Let us look at the next one" |
| They apologise | "You are doing fine; this tells us about the site" |
| They ask for your opinion | "I will tell you at the end; for now I am curious about yours" |

Rules for stuck participants:
- Wait. Give them time.
- Offer a neutral prompt once.
- If they remain stuck for about three to five minutes (a workable default), mark the task as failed and move on. Note where they were.
- If they are distressed, stop and thank them.

Probing: ask "why" gently after the task, not during. How:
1. Wait until the participant has finished or been stopped.
2. Point at what they did, not at what they should have done: "Earlier you went to Help first. What were you hoping to find there?"
3. Use open questions ("What did you expect?"), never yes or no, never a choice of answers.
4. Probe each surprise once, then move on. Keep probing to about five minutes in total.
5. Do not defend the design or explain the right path while probing.

Edge cases:
- They go off task: let it run if it is revealing, then return.
- They find a problem that you did not plan for: follow it for a short time, note it.
- They love the design: ask them to point out anything unclear. Do not trust praise.
- They criticise the visual style: note it, but weigh actions over opinions.
- Participant asks for help with the prototype ("this does not work"): fix it quickly and note it.

## 8. What observers do

Rules for observers:
- Stay silent and invisible. If in the same room, sit behind the participant, no talking, no reactions.
- Take notes on a sheet: what the participant did, what they said, where they hesitated.
- Do not fix the design during the test.
- Do not write solutions in the notes; write observations.
- During the session, write each problem on a sticky note or a line of the sheet, one problem each.
- At the end of each session, circle the top three problems you saw.
- Watch every session if possible. A short test is worth the morning.
- Do not talk to the participant after, except to thank them.
- Do not discuss problems with others until the debrief, to avoid bias.

Observer sheet: see `test-templates.md`.

Mark with codes: `H` hesitation, `W` wrong path, `M` misread, `E` error, `Q` quote, `F` task failed, `S` success, `P` praise (record it, do not rely on it).

## 9. After each session and the debrief

Right after each session (10 minutes):
- Observers write their top three problems.
- The facilitator writes a few lines: what happened, what surprised.
- Reset the setup.

Debrief (the same day, ideally within an hour or two of the last session, while memories are fresh):
1. Observers list the problems they saw. Collect on a shared board, one per note.
2. Group the same problems. Drop duplicates.
3. Count how many participants each problem affected.
4. Note which blocked the task and which slowed it.
5. Also list what worked, so it is not broken.
6. Vote: each person picks the three problems they would fix first.
7. Rank by votes, then by severity.
8. Choose the problems to fix before the next round (a workable default: the top ten at most; the top three to five are realistic).
9. For each, decide the smallest fix, an owner, and a date.
10. Write the list down and send it out the same day.

The debrief takes about an hour. Keep it blameless.

See `test-templates.md` for the debrief agenda and the fix list.

## 10. Picking the worst problems

Rules:
- Rank by effect on the task and how many people hit it, not by how much it bothers the team.
- Fix first: things that stopped people reaching their goal.
- Then: things that led many people astray or made them lose confidence.
- Do not fix everything. Do not argue about the minor ones until the major ones are done.
- Ignore problems that appear only once and were minor; track them.
- Be wary of problems caused by the test setup itself (a broken prototype, an unclear task wording). Check the problem is real before fixing.
- Resist adding something. Fix by taking away or changing first.
- Do not start redesigns during the debrief.
- Expect that fixing one problem may reveal another.

## 11. Severity scale

| Level | Name | Meaning | Action |
|---|---|---|---|
| 3 | Blocker | Participant fails the task or needs help | Fix before next round |
| 2 | Major | Participant is slowed, misled, takes a wrong path, but recovers | Fix soon |
| 1 | Minor | Hesitation or irritation, no loss | Fix when cheap |
| 0 | Note | Observation or idea | Track |

Rate by effect plus frequency: any problem that hit most participants rises one level.

## 12. Fixing with the smallest change that works

Rule: change the least that solves the problem. Large redesigns carry new risks and delay the next test.

Ladder, from smallest:
1. Change a word (label, heading, button text).
2. Change emphasis (size, colour, position, grouping).
3. Move an item.
4. Remove something (a competing item, an instruction, a field).
5. Add a short hint at the point of doubt.
6. Rework a section.
7. Redesign the flow (only after the smaller steps fail).

Rules:
- Before adding anything, ask what can be removed or made quieter.
- Fix the cause, not the symptom (a confusing label, not a longer help text).
- Do not "fix" a problem by training users or adding a tooltip.
- Do not use a tester's own suggested solution without checking it: take the problem they hit, not their fix.
- Write each fix as a change you can verify in the next test.
- Retest the problem next round. If it persists, go one step up the ladder.
- Beware of fixes that move the problem (adding a banner that pushes content away).

Example:
- Problem: three of three could not find the returns page.
- Smallest fix: rename footer link "Policies" to "Returns" and add it to the order confirmation page.
- Next: if still missed, add a "Returns" link in the top utilities.

## 13. Remote and unmoderated variants

Moderated remote:
- Run by video call with screen share. Same script and neutral prompts.
- Pros: wider recruitment, participants in their own setting, easy observer access.
- Cons: tech problems; less sense of non-verbal cues.
- Tips: check the tool beforehand; ask participants to share their screen and, if comfortable, camera; give a phone number as backup; test the setup the day before; keep observers muted; record only with consent.
- Mobile remote: ask the participant to share their phone screen, or to use a mirror/webcam; or test a responsive page on the laptop with narrow window as a fallback only.

Unmoderated remote:
- A tool presents tasks; participants work alone and record their screen and voice.
- Pros: cheaper per participant, quick, many participants, time-zone friendly.
- Cons: you cannot ask follow-ups; some participants rush, ignore the think-aloud, or fail from misreading the task.
- Rules: write tasks more tightly and pilot them; keep to 3 to 5 tasks and about 15 to 20 minutes; ask them to speak aloud; add one question at the end ("What was hardest?"); review every recording, do not rely on the tool's summary; discard unusable sessions.
- Use it to check specific tasks, or to run extra rounds beyond the monthly in-person ones. It does not replace watching a few people live.

Choose:
| Need | Variant |
|---|---|
| Early idea, rich insight | Moderated in person or remote |
| Wide geographic spread | Moderated remote |
| A quick check on a known task | Unmoderated |
| Mobile hands-on | In person with the participant's phone |
| Specialist audience | Moderated, scheduled |
| Many small checks | Unmoderated plus a monthly moderated round |

Also: five-second tests (show a page briefly, ask what they remember), first-click tests (ask where they would click for a task and record the first click), and card-sort or label tests for names. These measure narrow things; use them for labels and navigation, with the monthly round for the whole task.

## 14. Mistakes in testing

- Waiting for the design to be finished.
- Testing with the wrong people, or only with colleagues.
- Leading: "Did you notice the search bar?".
- Defending the design in the room.
- Too many tasks, too little time.
- Fixing in the middle of the session.
- Treating one person's opinion as a rule.
- Not watching: reading the report instead.
- Collecting problems and not fixing them.
- Counting problems rather than ranking.
- Forgetting to re-test the fixes.
- Recording without consent.
- Ending without thanking and paying.

## 15. Running order for a morning

| Time | Activity |
|---|---|
| 08:30 | Set up, reset, check recording, observers seated |
| 09:00 | Session 1 (about 45 minutes), then 15 minutes reset and quick notes |
| 10:00 | Session 2 |
| 11:00 | Session 3 |
| 12:00 | Debrief (45 to 60 minutes) |
| 13:00 | Fix list sent; owners named |

## 16. Trade-offs

| Conflict | Resolution |
|---|---|
| Rigour versus speed | Speed. The goal is to find fixable problems, not to publish |
| Perfect recruits versus now | Loose match now |
| Many tasks versus depth | Fewer tasks, more depth |
| Observers present versus participant comfort | Observers in another room or on video |
| In person versus remote | In person when possible for the main round; remote to widen |
| Fix everything versus fix the worst | The worst, then retest |
