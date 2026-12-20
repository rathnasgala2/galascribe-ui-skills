# How the review session runs

Contents
1. Roles and the order of the session
2. Every visible detail is a proposal
3. Hands on the build
4. Ending the session: the next-demo instruction
5. The idea does not matter, the demo does
6. Early work is rough and disposable
7. Competing builds for a hard problem
8. The review ladder
9. Decide in the room
10. Deadlines, freezes and show-stoppers
11. Keeping the reviewer's own judgement honest
12. One owner per fix
13. A demo can change the plan
14. Before and after

Use this file when you run a review, when you are the presenter preparing for one, or when a team asks how to organise its review rounds. The cold pass itself is in cold-pass.md. What the presenter brings is in demo-preparation.md.

## 1. Roles and the order of the session

Roles:
- Presenter: owns the build and the recommendation.
- Reviewer: uses the build and decides the verdict. One person.
- Observers: few, silent while the reviewer uses the product.

Order:
1. Presenter hands over the build and the one-page brief. No tour, no preamble.
2. Reviewer uses the build alone, cold. Observers watch and say nothing.
3. Reviewer asks questions only after the first use. Questions about intent, not about how to use it.
4. Reviewer goes through the primary task a second time, slower, with a timer.
5. Reviewer states the verdict, the ranked reasons and the next-demo instruction.
6. Presenter answers once: accepted, or a named piece of new evidence. Debate without new evidence stops there.

Reason: explanation before use contaminates the first impression, and the first impression is the only one a real user ever has. The work must be obvious by itself.

Rules:
- A presenter who starts explaining before the reviewer has touched the product is asked to stop. Say it once, kindly, as a rule of the session.
- If the reviewer needs an explanation to proceed, write down the exact point. That point is a finding.
- A slide or a talking introduction is allowed only if it is one sentence of purpose. Anything longer is a sign the product cannot carry itself.

## 2. Every visible detail is a proposal

Whatever is on screen in the demo is what the presenter proposes to ship. Do not show a detail and then say it is not decided.

| Presenter says | Meaning | Reviewer response |
|---|---|---|
| "This part is not built" | A declared gap | Note it, do not judge it, list under Not checked |
| "This colour is not final" | An undecided detail shown as if it were open | Stop. Ask for the decided version. Do not spend review time on a guess |
| "We could do this either way" | The decision was not made | Ask which way the presenter would ship. See demo-preparation.md section 4 |
| "This is placeholder text" | A copy decision postponed | Review structure only, flag that copy is unreviewed |
| "I had no time to pick" | Work handed to the reviewer | Return the build. A review does not replace a decision |

Why: time spent discussing a detail that the presenter has not decided is time not spent on the core. It also teaches the team that showing is cheaper than deciding.

Distinguish two things:
- A gap: something not built, declared up front. Allowed.
- An open choice: something built but not decided. Not allowed in a review build. Decide first, then show.

Test before presenting: for each visible detail (colour, spacing, copy line, motion, icon), could you defend it as the final choice? If not, decide now.

## 3. Hands on the build

The reviewer holds the product, on the target device, as a user does.

- Use the build. Do not review a diagram, a flow chart, a screenshot set or a description. Those are inputs to a conversation, not the thing.
- Use it on the real device at real size. A phone product is reviewed on a phone in the hand, not in a window on a large monitor.
- For a non-visual product, use its real output: the email in an inbox, the file in the target program, the spoken answer from the device.
- Spend the first minute or two using it before saying anything. Silence while the reviewer works is data about what is obvious.
- After the first use, do it again. A second pass shows what was a surprise the first time and what is still awkward when you know the way.
- Weight and feel count: pick up the device, hold it one-handed, try the thumb reach. A physical or tangible mock beats a drawing because proportion and heft cannot be drawn.

For several variants, look at them side by side and in the order the user would meet them. Judge the one the presenter recommends first.

## 4. Ending the session: the next-demo instruction

A review ends with the verdict and with a precise instruction for the next demo. Without the instruction, the team guesses what to show.

Template:

```
Next demo shows:
1. [what must be visibly different, where]
2. [what must be visibly different, where]
Done looks like: [what the reviewer will see, in one sentence each]
Do not bring: [what is out of scope for the next round]
Date: [when, in days]
```

Rules:
- State what you want to see, not how to build it.
- Name the exact path to demonstrate. "Show a new user saving a first item in two taps" beats "show the improved flow".
- Include what not to bring. New features in a fix round dilute the round.
- Keep it to five items. The same cap as the fix list.
- Feedback is specific. "Smoother" is not feedback. "The sheet waits 600 ms and ignores the second tap" is.

## 5. The idea does not matter, the demo does

Any person may propose an idea. The test is how it performs when built, not who proposed it or how senior they are.

Rules:
- Ask for a demo of the idea. Do not argue it in the abstract. An argument about something nobody can see rarely ends; a demo settles it in a minute.
- An idea from the reviewer is a hypothesis. Label it so, and ask for it to be built small and shown. If it loses, drop it without ceremony.
- An idea from a junior builder gets the same hearing as one from a lead.
- When a demo of your own suggestion fails, say so plainly and say the result changed your view.
- Concrete beats abstract. A disagreement about "whether users like X" is settled by showing X to a user and watching, not by two people trading opinions.

## 6. Early work is rough and disposable

Expect the first versions to be weak. That is the process working.

- A first demo is a draft. Review what it shows about direction, not its polish.
- Most demos lead to a fix or a discard. A discard is a normal outcome, not a failure of the person.
- Seeing your own work cut is part of the job for both presenter and reviewer. The reviewer cuts without insult. The presenter does not defend a piece because of the hours it took.
- Each demo should be the smallest thing that answers one question. If a demo takes weeks, the question was too large. Split it.
- Keep the good parts of a discarded demo. Name them so they carry into the next one.
- The cost of a demo is real. Teams that can afford few demos should spend them on the riskiest question first.

Convergence works like selection. Each round produces variations. The review keeps the strongest parts and drops the rest. Over several rounds the work improves because weak ideas die early and cheaply.

## 7. Competing builds for a hard problem

When a problem is hard and nobody knows the answer, ask two or three designers on the team to each make a prototype, then compare the prototypes in one review.

Procedure:
1. State the problem and the criteria in advance, in writing, in three lines. Example criterion: fewest wrong taps on a real phone after five minutes of use.
2. Give a short, equal time box (days, not weeks).
3. Each designer explores a different approach.
4. Demo all candidates back to back, on the same device, the same task, with the same real content.
5. Score each on the named criteria. Pick one. State why it beat the others.
6. Ask the winner to take the best ideas of the losers, with credit.
7. Name one owner for the winning approach (section 12).

Rules:
- Run this for the hardest problem only, not for every choice.
- Do not run it for taste questions alone. Pick criteria that can be observed.
- The winner is chosen by the reviewer. No vote.
- A winning prototype is far from finished. Expect several more rounds. Early praise from one person is not enough: show it to others, expect cooler reactions from some, and rework what they find.

## 8. The review ladder

Work is reviewed at several levels, each narrower and stricter than the last. The final reviewer sees only what earlier levels passed.

| Level | Who | What it filters |
|---|---|---|
| 1. Self | The builder, cold pass (scoring-and-verdict.md section 7) | Blockers and plain defects |
| 2. Peer | A colleague who builds similar things | Craft, consistency, missed states |
| 3. Owner | The person who decides for the area | Direction, scope, the recommendation |
| 4. Final reviewer | The person with the last word | The verdict that matters |

Rules:
- Each level can fix, send back or stop. Do not forward unready work to the next level.
- Work reaches a higher level because it earned it. Seniority is not the route.
- The person who endorses work for the next level stakes their name on it. Check the work before endorsing. A bad demo at the next level costs both the builder and the endorser.
- A team that shows poorly at a level starts again at the level below. Tell the team plainly that this is how it works.
- Bring the people who can improve the work to the review, not the people who are senior. Who is in the room should follow ability to improve the product.
- Feedback travels down: each level adds its notes to the same list, so the builder sees one list and not four.

When you run a review as the final reviewer and the presenter skipped lower levels, ask what the earlier reviews found. If none happened, say so in the report and treat self-review as not done.

## 9. Decide in the room

The review ends with a decision made then, not a promise to think about it.

- When the presenter shows two versions, ask which one they would ship. Take that answer as input and decide in the session. Ask for a recommendation on the spot, not a promise for tomorrow.
- When the choice is between a bigger and a smaller version of the same thing, decide, and say what is given up.
- If a decision cannot be made without information, name the information, the person who has it and the date. Then it is a deferral, not an avoidance.
- Do not hold the decision for the full group to agree.
- Decisions can be wrong. A wrong decision found later is reopened with evidence and logged. Waiting for certainty costs more than correcting a mistake.

Test: at the end of the session, can the presenter say what they will do tomorrow? If not, the review did not decide.

## 10. Deadlines, freezes and show-stoppers

Fixed time makes the work converge.

- Give each round a time box. A workable default: three to five working days for a fix round, up to two weeks for a hard problem, with the next review date fixed at the start.
- Late in a project, freeze features. After the freeze only bugs, polish and the fixes from the review log are allowed. Say the freeze date in the log.
- When one problem blocks quality (for example text entry in a text-heavy product), freeze work on the other areas for a short period and put the whole team on it.
- When the ship date is fixed and the work is not ready, the scope flexes, not the date. Cut features, not quality of the core.
- Triage defects by the show-stopper test:
  1. Does it stop a user from finishing the core job?
  2. Does it lose or corrupt their data?
  3. Does it damage trust (wrong charge, a message to the wrong person)?
  If none of the three is yes, it is not a show-stopper. Log it for after release. A serious-looking defect that fails all three questions (a rare hang in a side feature, say) is fixed after the date. Judge by the test, not by how alarming the defect looks.
- If the date is a promise to users or a partner, say so, and treat it as a hard limit in the verdict.
- A team that asks for more time without a named change is declined (end-to-end.md section 7).
- Teams may work hard near a deadline. Do not make heroic effort the plan. If the deadline needs it every time, the rounds are too large.

## 11. Keeping the reviewer's own judgement honest

A reviewer's first reaction can be strong and later wrong. Guard against it.

- Separate the first reaction (written down) from the considered verdict (after the full pass). They may differ. Say when they do and why.
- If you rejected an idea and later find yourself proposing it, say that you changed your view and what evidence changed it. Do not present it as new.
- If you reverse a verdict between rounds, write the reason in the log. A reversal with no new evidence is a mood.
- If praise or criticism from you was strong, ask whether it will still hold next week. A short wait before the final verdict on a close call is allowed if the date permits.
- Different reviewers react differently. When another senior person is cooler than the first, do not average. Find what they saw, test it, and decide.
- The reviewer stays accountable for the decision. Say "I decided" and own it.

## 12. One owner per fix

Every item on the fix list has one named owner who can decide for that part.

- The owner is the person directly responsible for the result, not a group.
- The owner decides how, within the review's done condition.
- When an item crosses areas, assign one owner and name the others as inputs.
- The log records the owner, the date and the done condition.
- If an item stays unfixed in two rounds, ask the owner what blocks it. Do not reassign silently.

Keep the owner close to the reviewer. The fewer layers between the people who build and the person who decides, the faster the loop and the smaller the team needs to be. If a review needs several layers of relay to reach the builder, the team is too large for one review. Split the product into areas with their own owners.

## 13. A demo can change the plan

A single strong demo can show that the plan is wrong or that a better product is possible.

- When the demo reveals a better direction than the plan, say so in the verdict, and name the change of scope.
- A strong demo may be a small piece of behaviour, such as a way a list responds to a finger. Judge pieces for what they change, not only for polish.
- Decide immediately whether to redirect. State what is put on hold and what is started.
- Record the redirect in the log with the demo that caused it.

## 14. Before and after

Detail not decided:
- Before: "This button colour is just a guess, we will fix it."
- After: "The button is the dark blue used on the rest of the product. I will defend it as final."

Explaining first:
- Before: The presenter talks for ten minutes, then hands over the build.
- After: The presenter hands over the build and the brief. The reviewer uses it alone. Questions come after.

Vague feedback:
- Before: "Make onboarding feel smoother."
- After: "Next demo: a new user saves a first item in two taps with no tour. Done looks like a saved mark within a second."

Idea by rank:
- Before: "The lead wants a side panel, so we add it."
- After: "Build the side panel small. Show it beside the current version on the same task. Keep the one that gets the first result sooner."

Menu in the room:
- Before: "We have three layouts, which do you prefer?"
- After: "I recommend B, because it reaches the first result in two steps. It gives up the sidebar."
