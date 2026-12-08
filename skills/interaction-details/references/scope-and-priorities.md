# Scope and priorities for small interactions

Contents
1. Feature or detail: telling them apart
2. Why the rules of a detail are invisible
3. When the whole product is one detail
4. The "designed last" trap
5. Parity and loyalty
6. Gimmicks
7. Many devices, one behaviour
8. Details force simplicity (combine the next step into this one)
9. Reduce modality: the scroll and copy-paste history lesson
10. The four parts
11. Three ways to work: case by case, reduction, whole product
12. Pitfalls
13. Saying no, and the MVP as one detail
14. Signature moments
15. A made-up example of the trap in item 12
16. Priority table

## 1. Feature or detail: telling them apart

A feature is something a person chooses a product for: "it can schedule posts". A detail is the small interaction that decides whether the feature feels good: how a post is scheduled, how the time is picked, what happens when the time has passed.

Test: if you can describe it in a sales sentence, it is a feature. If you describe it as "when the user does X, Y happens", it is a detail.

Detail categories you will meet. Use them to find the detail inside a feature request:

| Category | Example (made up) | The question to ask |
|---|---|---|
| Setting a value | Choosing a reminder time | What is the least the person must say? |
| Switching state | Pause, mute, archive | How does the person know it took effect? |
| Showing status | Sync badge, unread dot | Does it need attention, or only to be findable? |
| Entering data | Password, phone number | What can the system accept so the person does not reformat? |
| Moving data | Copy, share, import | What proves the data arrived? |
| Waiting | Upload, search, load | What does the person know about how long? |
| Connecting | Pairing a device | What happens if the first try fails? |
| Safeguarding | Delete, send, publish | Can it be undone instead of confirmed? |

## 2. Why the rules of a detail are invisible

The trigger is on the screen. The feedback is on the screen. The rules sit between them and nobody sees them. A person finds out the rule only by being surprised by it: the list that re-sorts itself, the field that silently trims a space, the toggle that turns off something else.

How to apply: write each rule as a sentence and ask "would a first-time user guess this?" If not, either change the rule to the guessable one, or make the feedback state the rule at the moment it applies. A surprising rule with no feedback is the defect to hunt first in a review.

## 3. When the whole product can be one detail

Some products are a single interaction with a shell around it: a tap-to-translate button, a one-field note taker, a quick timer. For these there is no "main feature plus polish". The detail is the product, and the four parts below get the whole of the design budget.

How to apply: if the product can be said as "press X and Y happens", spec that one interaction first and fully. Everything else (accounts, settings, sharing) is added only after that one passes a test with real people.

## 4. The "designed last" trap

Details are usually designed last, because layout and features come first and the details are "just wiring". Then the deadline hits and the wiring ships raw. The weakest detail colours how people judge the whole product: one jumpy save control makes the rest look careless.

How to apply:
- List the five details people touch most often and spec them before the screens are final.
- During review, judge the product by its worst detail, not its best.
- Put a spec line for each detail in the task list, with an owner and a test. Do not leave it as "polish".

## 5. Parity and loyalty

When two products offer the same features, people stay with the one that feels better to use, and they notice it in repeated small moments rather than in one big one. The practical reading: once your feature list matches the alternatives, further feature work pays less than removing friction in the interactions people repeat daily.

How to apply: rank interactions by frequency times annoyance. Fix the top of that list before adding a feature.

## 6. Gimmicks

A gimmick is an effect with no job. Test it with one question: "What would the person lose if this were removed?" If the answer is "nothing, but it looks nice", it is a gimmick. Gimmicks cost build time, cost attention on every repeat, and age badly.

Allowed purposes for a flourish: it confirms an action, it shows state, it prevents an error, it expresses the brand at a rare moment (see section 14). Anything else goes.

Repeat test: imagine the 200th time. If the effect would irritate, make it shorter, rarer or silent.

## 7. Many devices, one behaviour

The same task on a phone, a laptop and a watch must follow the same rule, even when the trigger and feedback differ. Muting should mute everywhere it claims to. A saved item should appear on every device, and the person should be able to tell whether it has arrived.

How to apply:
- Write the rule once, independent of device. Then write one trigger and one feedback per device.
- Keep the nouns and verbs identical across devices (see rules.md section on nouns).
- State which device wins on conflict and tell the person when another device changed something.

## 8. Details force simplicity: combine the next step into this one

A tight detail leaves no room for extra steps. That pressure is useful. When a task needs "do A, then confirm, then do B", look for a way to let A carry B.

Examples (made up):
- A "share link" button copies the link and shows "Link copied. Paste it anywhere." The person does not need a second "copy" step.
- A "new note" button opens an empty note with the cursor ready. It does not open a dialog asking for a title first.
- A coupon field applies the code as soon as it is valid. It does not need a separate "Apply" step, but it must show the result.

Rule: every extra step you remove costs nothing at runtime. Before adding a step, try to fold it into the one before.

## 9. Reduce modality: the scroll and copy-paste lesson

Early computers made people switch into a special state to move text or look at more of a document. The lasting improvements were the ones that removed the switch: scrolling by simply dragging or wheeling, and a clipboard that holds what you copied while you do something else. The history shows a direction: each generation removes a mode the person had to remember.

How to apply: when your design asks the person to enter a state ("edit mode", "select mode", "record mode"), ask whether the same result can come from one gesture in the normal state. See loops-and-modes.md.

## 10. The four parts

Every small interaction has four parts. Spec all four, in order.

| Part | Question | Output |
|---|---|---|
| Trigger | What starts it, and how is it found? | Manual or system, location, label, states |
| Rules | What happens once it starts? | Goal, inputs, limits, defaults, order of steps |
| Feedback | How does the person know? | What is seen, heard, felt, and when |
| Loops and modes | What changes over time, on repeat, or in the long run? | Repeats, timeouts, exits, first and thousandth use |

A part left blank is a decision made by accident. A missing trigger gives a hidden control. Missing rules give surprises. Missing feedback gives doubt. Missing loops give controls that fail the tenth time.

## 11. Three ways to work

| Way | When | How |
|---|---|---|
| Case by case | A new control or a defect report | Spec the four parts for that one control |
| Reduction | An existing flow feels heavy | List every step, field and message, then remove each and see what breaks |
| Whole product | Roadmap time | List all details by frequency, find the shared nouns and rules, and fix inconsistencies |

Start with case by case. Use reduction when a flow has more than five steps. Use whole-product work only when three or more details share a rule that disagrees.

## 12. Pitfalls

- Losing the big picture: a perfect toggle in a screen that should not exist. Check that the detail still earns its place in the flow.
- Over-effort: three days on a control used once a year. Use the priority table in section 16.
- Stakeholders: each wants their own message, banner or confirmation added. Each addition is a cost to every user on every use. Ask for the number of people who would be harmed without it.
- Perfecting the trigger and ignoring the rules: a beautiful button over a rule nobody can predict.
- Designing for the demo path only. Walk failure, offline, repeat and slow as well.
- Designing alone in the spec. Build it and use it.

## 13. Saying no, and the MVP as one detail

Requests arrive as "can we also show...". Answer with the same four questions: what is the task, who does it how often, what does it cost every other user, what is the smallest version? Say no (or "later") when:
- the request serves one case in a hundred and taxes the other ninety-nine,
- it adds a mode or a setting where a default would do,
- it duplicates feedback the person already gets.

A good first release can be one detail made well: one trigger, three rules, one clear piece of feedback, and an exit. Ship that, measure it, then widen. A product that does one thing smoothly teaches you more than one that does ten things roughly.

## 14. Signature moments

A signature moment is a small interaction that expresses the product's character, and that people remember and describe to others. It is chosen on purpose, usually one per product, sometimes one per main task.

How to choose:
1. Pick a moment the person meets often enough to know it, but not so often it grates. Daily or weekly is right; every few seconds is wrong.
2. Pick a moment where the person is in a neutral or good mood: completing something, arriving, finishing setup. Avoid error and payment moments.
3. Make it short, replace nothing functional, and keep the function intact if the flourish is removed.
4. Make it custom: a unique control, a distinct sound, or a particular wording, so that it could belong to no other product.
5. Offer a way to turn it off when it involves sound or motion.

Test: describe the moment to someone who has not seen it. If they can repeat it back, it is a signature.

## 15. A made-up example of the trap in item 12

A team builds a habit app and spends a week on a confetti burst for the first completed habit. Meanwhile the "mark done" button needs two taps because the first tap only focuses the row. Users never reach the confetti on the second day because they stop. The fix order was reversed: make "mark done" one tap with a clear tick first, then add a small flourish for the first completion only.

## 16. Priority table

Score each detail 1 to 3 on frequency and 1 to 3 on harm when it goes wrong. Multiply.

| Score | Treatment |
|---|---|
| 9 | Full four-part spec, prototype on the real platform, test with five or more people |
| 6 | Four-part spec, test internally with a checklist |
| 3 to 4 | Short spec in the template (trigger, rule, feedback line), review by checklist |
| 1 to 2 | Use the platform default and move on |

A detail with a high score that is also rare (data loss, payment) gets the full treatment regardless.
