# People, task structure, and the organisation that ships the UI

Contents
1. Learned helplessness and self-blame
2. How people explain events, and the false story
3. Goals at three levels, activities and tasks
4. Memory kinds and how to support each
5. Knowledge by difference
6. Simplify the structure of the task
7. Designers are not the users, and the user is not always the buyer
8. Infinite gulf of evaluation
9. Selective attention and special needs
10. False images and creeping features
11. Conflicting requirements and standards as the last resort
12. Innovation, timing, and adoption
13. Ethics and long-term effects
14. Principles checklist
15. Practical points: approximate models, shared memory, changed conventions, control variables, quiet systems, research, standards, tools

## 1. Learned helplessness and self-blame

When people fail at a task again and again, they conclude the task is beyond them and stop trying. A few bad experiences are enough. The belief then protects itself: they avoid the feature, so they never see that it works.

Where it appears: a settings area people refuse to open; "I am not a technical person"; teams that route everything through one expert; a customer who stops using a product after one lost document.

Causes in the interface: a failure with no stated reason, a message that blames, steps that fail in different ways each time, a result that does not appear.

Rules:
1. Make the first attempt at every task succeed, or fail with a clear way forward. The first failure sets the belief.
2. Say what the system did wrong when it is the system. Never leave a failure unexplained, because people fill the gap with "I did it wrong".
3. Offer a safe way to try (preview, undo, a sample) so a wrong move costs nothing.
4. Break a large task into steps where each step shows success.
5. After a failure, show the person what still works and what is saved.
6. Track people who abandon after one error. They are the ones forming the belief. Follow up in the product with a specific route back.

Counter it with visible small wins, which is the useful part of positive psychology. Show the person what they achieved and that they did it ("You published 3 pages this week"), keep a record of finished tasks, and make early tasks solvable. People who see capability in themselves try harder tasks.

Signs in feedback or tickets: "I broke it", "I always get this wrong", "I just let someone else do it". Treat each as a design defect report, not a training need.

## 2. How people explain events, and the false story

People are explainers. They build a story for every result, and once they hold a plausible reason they stop questioning it, true or not.

Consequences:
- Coincidence reads as cause. A page refreshed and the item appeared; the person now believes refreshing is needed. A late result is credited to the last thing they did.
- A model built on a wrong story leads to repeatable wrong actions: pressing a button many times, restarting, switching a setting to an extreme because "more is faster".
- A thing that behaves like a simple on or off switch, but is shown as a dial, invites wrong settings. A thermostat shown as "set to 30" invites the belief that a higher number heats faster.

Rules:
- Show the real cause with the result ("Saved. Visible to readers in about 1 minute") so the false story has no room.
- Match the control to the real behaviour. If a control is on or off, show on and off. If the behaviour is a target, say it is a target.
- When a result is delayed, say what is happening and when it will finish.
- When the same action sometimes works and sometimes not, show the reason it differs. Hidden variability creates superstition.
- Test with "what do you think just happened, and why?". The answer shows the story people hold.

Two kinds of drive behind action:
- Goal-driven: the person starts from an aim and picks steps.
- Event-driven: something in the world prompts the action (a notification, a visible item, an alert).
Design for both: a clear route for the aim, and visible, specific prompts for the events, each carrying the action it expects.

## 3. Goals at three levels, activities and tasks

Describe a user's goal at three levels and check the design serves each.
- Be-goal: who the person wants to be or appear to be ("a careful accountant", "a good host"). It sets their tolerance for risk and their pride. Serve it with copy and states that protect their standing (a clean export, a report that looks right).
- Do-goal: what they want done (send the invoice, publish the post). It is the unit of a task and of most screens.
- Motor-goal: the physical acts (tap, type, drag, scroll). It sets size, reach and effort.

Use: write the three for the main task. If the do-goal screen needs motor effort that threatens the be-goal (an awkward upload that makes them look careless to a client), fix that first.

Goals nest: a big goal holds many small ones. A question that gets to the real goal: ask why the person wants this, repeat until the answer is a person's aim, not a system action. The drill is a means, the hole is the aim.

Activities versus tasks: an activity (planning a launch) holds many tasks (draft, review, schedule). Design the product around the activity and make each task fit in it (see references/conceptual-models-and-action-cycle.md section 9). A product that is perfect for each task and awkward for the activity still fails.

## 4. Memory kinds and how to support each

Three kinds of material to hold in memory, with different support:
1. Arbitrary items (a code, a password, a mapping of colours to meanings). Hard to hold. Do not require it. Provide recognition (pick from a list), a manager, a link, or a reminder in the world. If it must be learned, give structure (see below).
2. Meaningful relationships (this follows that, this is part of that). Much easier. Show structure (parent and child, order, groups) so people can build the relationship themselves.
3. Understanding through an explanation (why a rule exists). Easiest to keep and to apply to new cases. Give the reason beside the rule, in one line.

Rote learning, repeating without meaning, is slow and fragile. If a learner must memorise something arbitrary, add structure the person can reuse:
- Chunk it ("4242 4242 4242 4242").
- Give a pattern (a name built from a rule, such as `team-region-year`).
- Offer a memory aid the person can see: a mnemonic hint, an example, or a picture.
- Tie it to something they already know.

Two kinds of knowledge:
- Knowing that (declarative): facts and rules. Easy to state, easy to teach with text.
- Knowing how (procedural): a skill. Hard to state, learned by doing, largely automatic. Teach by letting people do the real thing with guidance (an interactive first run, a guided step with a real object), not by a long description. Protect the skill: do not move controls people have learned to use.

Long-term memory trouble is mostly retrieval, not storage. People often cannot recall what they know without a cue. So give cues: recent items, suggestions, visible options.

## 5. Knowledge by difference

People do not need to know a thing completely. They need enough to tell it apart from the alternatives in front of them. Coins are told apart by a few features, not the full design.

Apply:
- When choices sit side by side, highlight what differs and mute what is the same. Comparison tables for plans mark the rows that differ.
- Do not make options differ by one hidden word. Make the difference visible at a glance (a bold figure, a badge, a distinct icon).
- When you add an option to a set, check it differs on the feature people use to decide. If it differs only in a detail they cannot see, they will pick by chance.
- Keep an unfamiliar option's difference visible until the person has learned it.
- Be careful in change: if two items start to differ along a new dimension, a person who learned the old distinction will make errors. Announce the new one.

Precise behaviour from imprecise knowledge also holds: people act accurately without being able to describe how. Do not ask them to recall or describe what they can only do (a typist cannot list key positions). Let them act on the real thing and give feedback.

## 6. Simplify the structure of the task

Reduce the task before polishing the screens.
1. Count the steps, decisions and things to remember. Every one is a chance to fail. Remove, merge, or default.
2. Keep within memory limits. At any step the person should hold at most a few things. Show the rest on screen (a summary, a visible checklist).
3. Keep one focus at a time. Do not ask for two unrelated decisions in the same step.
4. Provide mental aids that do the memory work: a visible cursor or highlight, a character count, live validation, a running total, a progress mark, a preview.
5. Make the invisible visible: pending state, hidden effects, the next step.
6. Automate the tedious parts that need no judgement (fill known values, remember last choices, compute totals). Keep the person in charge of the decisions. Do not automate in a way that removes control or enjoyment of the task.
7. Change the task so the hard part disappears. A closure that needs no technique beats one that needs instruction. A digital readout that needs no interpretation beats a dial that does. On a screen: a date shown as a date, not a number of days; a single "Pay" over three review pages; a paste of a link replacing a form.
8. Look for a different way to do the whole thing. Technology can change the structure: voice, scan, drag a file, one tap sign-in.
9. A manual or tour is a sign something is wrong. Use it for background, never as the only way to a core task.

Check: for the main task, list the steps. Can any step be dropped, merged, defaulted, prefilled, or moved to later? Repeat until each remaining step carries a real decision.

## 7. Designers are not the users, and the user is not always the buyer

Designers and builders know the product. They rely on knowledge in the head, and they see it as obvious. New people rely on knowledge in the world and see little. A feature obvious to the builder is often invisible to a first-time person.

Rules:
- Test with people who have never seen it. Builders cannot unlearn.
- Review each screen as someone arriving cold: what do they see first, what do they believe it does?
- Use the people's words, gathered from their own writing.
- Do not judge a design by whether the team likes it. Judge by what a new person does.

The person who pays is often not the person who uses (an admin buys, staff use; a buyer picks on cost and checklists). Consequences:
- Name both and design for both: the buyer's questions (cost, control, audit) and the user's daily work.
- Features that win a purchase can hurt daily use. Give the buyer what they need on their own screens and keep the daily path lean.
- Collect feedback from users, not only buyers. Buyer feedback reflects what they see on a demo, not the use.
- When complaints from users never reach the maker, the gulf of evaluation is very wide (next section).

## 8. Infinite gulf of evaluation

When feedback has to pass through layers (support, a form, an approval, another team) before it reaches the people who can fix the product, the gulf is effectively infinite. Complaints vanish.

Rules:
- Give a short route from a user problem to a person who can change the product: an in-product report with context, a weekly review of reports by the product owner.
- Count what comes in by theme and review the counts.
- Tell users what changed because of their report.
- Observe real use directly (replays, short visits) rather than only reading summaries.
- Do not let a metric stand in for the user. Read the raw comments.

## 9. Selective attention and special needs

Attention is narrow. People focus on the thing they are doing, and miss changes elsewhere. They also stop noticing a signal that is always present.

Rules:
- Put the result where attention is (at the control or on the changed item).
- Reserve the strongest signals for what needs action; if everything alerts, nothing does.
- For a critical action, use a forcing function or a clear change at the focus point, not a peripheral message.
- Allow for tunnel vision under stress: in a failure state show one next step, large and plain.

There is no average person. Designing for a single "typical" user fits few people. Design for the range and make what can vary adjustable:
- Text size and zoom, contrast, motion reduction, keyboard operation, screen reader names, captions, left and right hand use, one-handed use, touch and pointer.
- Design for the extremes (a person with low vision, a person on a small screen in sunlight, a person with a tremor) and the middle benefits too.
- Offer settings sparingly and with good defaults, and let people change them where they hit the need.
- A constraint on one person is a temporary situation for another (a broken arm, glare, noise). Features that serve the first serve both.

## 10. False images and creeping features

Two temptations:
- Creeping features: adding controls, modes, displays and options one at a time until the product is hard to use. Handle with modules: group the added capability as a separate, clearly bounded part with its own place, so the core stays simple (see references/process-complexity-and-standards.md section 7).
- False image: building the look of power (many dials, dense panels, a "pro" feel) in place of use. A screen that looks impressive in a demo and baffles in use is a false image. Test by timing a new person on the core task, not by showing it.

Also watch for award and review pressure: a product can win praise for its look and fail in use. Add usability results next to visual review.

## 11. Conflicting requirements and standards as the last resort

Real projects have conflicting demands: look, cost, safety, speed, features, a deadline, legal text. Method:
1. List the requirements and mark which are fixed.
2. Rank by harm if missed. Safety, data loss and legal duty come first. Usability of the core task comes next.
3. Look for a design that meets two at once before trading. Often a smarter layout or default does.
4. When you must trade, trade the extra (a feature, a flourish), never feedback, error recovery or undo.
5. Record the trade and its cost.

When every other device has failed to make a thing clear, agree and use a standard. A standard works when everyone uses it, so people learn it once. Adopt the existing one (a platform pattern, a common icon, a standard layout). Where none exists and the task is common across products, define a clear one, publish it in your design system, and keep it identical everywhere.

## 12. Innovation, timing, and adoption

- Incremental changes improve what exists, with low risk and low learning cost. Radical changes open new uses, with high risk and a long road to adoption.
- A new idea can fail because it came too early, before people, devices and habits were ready. Test early with real people and expect to wait.
- Adoption of a new way is slow. People change slowly, technology quickly. Plan for years, not weeks, for a new habit or standard to take hold. Keep old routes working during a long overlap.
- A product that is good enough should not be altered for the sake of change. Each change breaks learned habits. Make a change only for a measured gain.
- Success needs more than function: it has to be usable, give a good feeling, meet a need people have, and be affordable and maintainable.

## 13. Ethics and long-term effects

Interfaces shape what people do and how they feel. Check each design against these:
- Honesty: the control does what the label says; a state is shown truthfully; a default is not a trap.
- No coercion by design: no hidden costs, a pre-ticked opt-in that benefits the maker, an exit that is harder than the entry, or a countdown that is false.
- Respect for attention: notifications serve the person's interest; there is a way to quiet them.
- Safety and dignity: errors do not shame; sensitive actions are protected; data use is told plainly.
- Long-term effect: ask what habit this design builds in a year. If it builds worry or compulsion, redesign.
- Everyone is reached: do not exclude people by language, ability, cost or device.

## 14. Principles checklist

Run this on any task flow. Each line is a question to answer with a screen or a change.
Seven fundamental principles drawn from the action stages: discoverability, feedback, a conceptual model, affordances, signifiers, mappings, constraints. Each is a section of this skill.

1. Is the needed knowledge in the world (on screen), with the head used only for speed?
2. Is the structure of the task as small as it can be?
3. Is everything needed to act, and to judge the result, visible?
4. Are controls mapped to their effects?
5. Are the right constraints in place, so wrong actions are impossible or obvious?
6. Is the design built for error (detect, report, undo, recover)?
7. Where all else has failed, does the design follow the standard?

## 15. Practical points: approximate models, shared memory, changed conventions, control variables, quiet systems, research, standards, tools

### People work from good-enough models
People do not hold exact models. They use rules of thumb that are close enough for the job (a quick estimate, a mental picture of how a thing steers). Design for the model people really use, not the exact one.
- Offer the rule of thumb in the interface: a running estimate, a rounded figure beside the exact one, "about 2 minutes".
- Do not demand precision the task does not need. Accept ranges, rounded input and approximate dates where they serve.
- When precision is suddenly needed (a legal date, an exact amount), flag the change at the field and show the exact format, because the person was working at the approximate level.
- If the true behaviour differs from the common rule of thumb, say so where it matters ("Billed monthly, not on the day you sign up").

### Accommodate human variability
People enter dates, times and phone numbers in many forms, and do not think in the machine's format. Accept the forms people use and convert them (see references/knowledge-and-constraints.md section 3). Do not make people act like the machine. Show the interpretation back. The same goes for time zones, name forms and units: take what they know and translate.

### Combine the world with the head, and echo back
When a person must hold a message and act on it later (a code, an instruction, an order), pair it with the world: show it on screen where it will be needed and let them copy it, or ask them to read it back and check it. A read-back step ("You entered 14 March. Correct?") catches errors that memory would carry forward.

### Shared memory across people and devices
Memory lives in several heads and several devices. So:
- Keep state identical across a person's devices (position, draft, selection, read marks) and show a sync time.
- In a team, put the shared knowledge in a shared place (a note on the item, a visible owner, a changelog), not in one person's head.
- Show who last changed a thing and when, so no one has to remember.
- Do not let a device hold the only copy of anything a person will need elsewhere.

### When a convention changes
A familiar pattern that changes (a control moves, a new way replaces an old one) causes errors and complaint at first, even when the new way is better. Handle it:
- Announce it where the old habit is: a note at the old spot, not only in release notes.
- Keep the old route for an overlap period and say when it ends.
- Show the first use of the new way step by step.
- Expect a dip in speed and accuracy for a while, and measure to see it recover.
- Make the new way self-evident enough that a first-time person needs no note.
- People will first respond with annoyance. Read early complaints for real defects, then wait for use to settle before judging.

### Control the person's variables, not the system's
A control set should match what the person wants to change. A two-tap faucet gives hot and cold (the system's variables), but the person wants a temperature and a flow. A screen version: a control for "colour temperature and brightness", not for three separate colour channels; a "speed versus quality" choice, not raw bitrate and codec fields. Ask what the person wants to adjust, make those the controls, and compute the system values from them. Keep the raw controls under an advanced section.

### Quiet systems need a signal
When a system works silently, people cannot tell that it is on, moving, or about to act, and silence can be dangerous. Give a quiet process a signal that fits its harm: a status line for a background sync, a badge for a running job, a sound or vibration for anything that could affect the person's surroundings or safety. Test by asking what a person would notice if the system were running and they looked away.

### Research: watch behaviour, do not only ask preferences
- Design research watches what people do in their setting. Market research asks what they would buy. Do both and trust observed behaviour more when they differ.
- A real process loops: observe, try, find the problem, return to an earlier step. Do not plan it as a straight line. Leave room to go back.
- When a stakeholder asks that the process be shortened, cut breadth, not the contact with real users.

### Special people and the stigma problem
A feature added for a group of people should not mark them out. A control that looks like an aid for people with a limitation, and is visibly different, may go unused because people avoid being seen using it. Make accessible features part of the main design (large targets and clear text for everyone), and make options look like normal choices.

### Standards that are late, overrun, or ignored
- A standard is needed so that people learn a thing once. Without one, each product invents its own and everyone relearns.
- A standard can arrive too late, be overtaken by new technology, or never catch on (a better scheme that nobody adopted). So do not wait for a perfect standard. Use the one in use now, and keep a clean layer so you can switch.
- If you set an internal standard, publish it, name the owner, and apply it everywhere at once.

### Deliberate difficulty
Some things should be hard to do: a lock on a dangerous action, a second step before a payment, a child-safe setting. The difficulty has to be targeted: hard for the wrong action and easy for the right one, with a reason shown. Use the forcing-function table in references/knowledge-and-constraints.md section 7, and never apply deliberate difficulty to routine work.

### Tools that make people smarter
A good tool carries memory and routine work so the person can think. Design it so that person plus tool is better than either alone:
- Hold the memory (history, saved choices, reminders) and show it on request.
- Do the arithmetic and the lookup, and show the working so it can be checked.
- Leave the judgement with the person, and make the tool's reasoning visible.
- Do not let a tool make a person worse at a task they must still do alone. Keep a manual route.

### What stays the same
Technology changes fast and people change slowly. Their memory, attention, and need for feedback, clarity and control stay constant, so the rules in this skill hold across new devices. When a new platform arrives, begin from these needs, then adapt the form.

### Needless features and the cost of replacement
Adding features and new models year after year has a cost beyond the interface: churn, waste and support burden. Prefer lasting, repairable and updatable designs. Make a new version only when it improves a measured outcome, and keep what people have learned.

### Moving from a physical form to a screen
When moving an experience from a physical form to a screen, list the cues the physical form gave without effort (how far through a book, which pages are worn, what is nearby) and add a deliberate version of each (a progress bar, a recent list, a position marker).
