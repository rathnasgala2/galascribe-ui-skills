# Standards of greatness and the evidence behind a call

Contents
1. One definition of greatness, measured and gated
2. Work back from the experience
3. Show, do not ask
4. Cutting removes questions
5. One mode, not two
6. Empathy by measurement
7. Familiar before new
8. Limit what the user holds in mind
9. Learnable in minutes
10. Small delays times many users
11. Evidence for a request, and testing "too hard"
12. Stretch limits without bending facts
13. Looks inevitable, and two closing questions
14. The one-line pitch
15. Saying no, out loud
16. When behind, do not copy
17. Side by side with the family
18. After release
19. Before and after

Use this file when you need a standard to measure the work against, or the evidence to back a call in the report.

## 1. One definition of greatness, measured and gated

Each product has one plain definition of what great means for it. Everything is judged against it.

How to write it:
1. Name the user's main complaint about products of this kind.
2. Write one sentence: "This is great when the user [gets a result] in [measurable way]."
3. Turn it into a number you can track (seconds, taps, errors, wait).
4. Put a gate on it: a check that runs on every build and blocks a change that makes the number worse.

Examples (invented, for shape):
- A mail tool: great means the same mail is processed in less time. Number: seconds to clear a standard inbox of fifty.
- A browser or any page-heavy product: great means pages load faster. Number: median load time on a fixed set of real pages.
- A form product: great means fewer abandoned forms. Number: share of starts that finish.

Rules for the review:
- Ask the presenter for the definition and the number. No definition means the team cannot say what it is optimising.
- Check that the gate exists and ran. A number measured once is a boast.
- A new feature must not make the number worse. If it does, the feature pays for itself by finding gains elsewhere, or it does not ship.
- Do not market what users do not care about. A feature the user never sees as a benefit (for example, how data syncs) is not a selling point. Sell the result.
- Ask "why does this matter to the user?" before deciding how to present anything.
- Focus on one play done exceptionally well. When the technology of competitors is similar, flawless execution of simple things is the difference.

## 2. Work back from the experience

Start with what the person will experience. Pick technology only to serve it.

Review tests:
1. Experience first: write the experience in the user's terms in three sentences. Compare with the build. Gaps are findings.
2. List each technology or capability in the product. Next to each, write the user benefit. A capability with no benefit is a candidate to cut, however clever.
3. Output test: show the result (not the machinery) to someone who has not seen the product. Ask whether they want it. If they do, the internals do not matter to them. If they do not, no internals will save it.
4. Fit test: does the strong capability fit into the whole product and the larger story people will pay for? A real capability that does not fit is cut, and its builders are told why, without blame.
5. Direction test: did the team begin with the technology and then look for a use? Name it and ask what the experience would be if started again.
6. Mistakes happen. Find them, say them, and correct them. A decision made now and fixed later beats a delayed decision.

Say it to the team: the question is "what should the person feel and do", not "what can we build".

## 3. Show, do not ask

People often cannot name what they want until they see it. Do not rely on wish lists.

Rules:
- Do not decide from "what features would you like?" Show a working version and watch.
- Observe the first reaction, the hesitation and the first success. Ask about their task and their last attempt, not about the features they would add.
- A request is information about a job (section 11), not a specification.
- This does not replace the stranger test. A working thing shown to strangers is evidence. Opinions on a description are not.
- The builder and the reviewer still need a view. Use your own judgement of what the product should be, then test it on strangers.

## 4. Cutting removes questions

Every feature creates questions that someone must answer: how it behaves in each mode, language, screen size, state and error. Cutting a feature cuts all of them.

Method:
1. For a feature under review, list the questions it creates: modes, sizes, languages, empty and error states, permissions, upgrade paths, support.
2. Count them. Estimate the work to answer each.
3. Compare with the value to users. Cut when the cost of the questions outweighs it.

Preventing frustration counts as much as adding delight. A great product rarely frustrates.

Frustration log: list every moment in the pass where the user would stop, swear, re-read or retry. Cutting frustration moments often beats adding features.

Presenter note: seeing a feature cut is part of the work. Say what the cut buys (fewer states, a clearer screen), not only what is lost.

## 5. One mode, not two

When a build offers two modes for the same job (a compact and a large layout, simple and advanced, small and big), ask which one ships.

- Ask the presenter to choose in the review. Do not accept "both".
- Judge by the user's first result and the cost of the second mode in states, switching and explanation.
- If a switch between modes exists, count what it adds: a control, an animation, a place to be lost, a setting to maintain.
- Ship one unless a named group of users cannot do the job without the other and no default can serve them.

## 6. Empathy by measurement

Do not guess how the hand or eye behaves. Test.

- Run a small test with real people to find the comfortable size of a touch target, a gap and a text size. A simple tap game or a timed task on a real device is enough.
- Include a range: large and small hands, one hand, low vision, tremor, older users. Accessibility needs are part of the main test, not an extra.
- Taps and typing are imprecise. Aim and landing differ. Let the product compensate: enlarge the target of the likely next choice, forgive near misses.
- Give people what they meant to do, not only what they literally did. Correct, suggest, forgive, with a visible undo.
- Examine the worst case of every automatic help. What is the most embarrassing or harmful thing the correction could produce? Make that case safe, or make it ask first.
- Picture the person in their moment: standing, hurried, one hand, looking at someone else. The product must work there.
- Defaults such as an animation time, a swipe distance or a zoom factor are heuristics. Set a starting value, live with it, and revise after use by several people. Do not claim a value is optimal.

## 7. Familiar before new

People bring habits. Match the layout and behaviour they already know unless the new way wins clearly.

- Use the conventional layout for core input and navigation. Keep the novelty for the part that carries the value.
- If you break a convention, state the measured gain and the cost to learn. No measured gain, no break.
- Familiar does not mean unfinished. Proven layouts are still tuned (key size, spacing, target area) by testing.
- A new idea may need one introduction, once, at first use. If strangers manage without it, remove it.

## 8. Limit what the user holds in mind

Interfaces should fit how people think and reduce effort.

- Count what the user must keep in mind to finish the step: choices, steps, remembered values. Fewer is better.
- A workable default: keep a group of choices to about five to seven items. This is a ceiling for a group, not a target. Fewer is stronger.
- Let the screen hold the information, not the user's memory. Show the last choice, the current state, the next step.
- Put function and clarity before visual flourish. A decorative element that adds effort to read is a cost.
- Judge each screen by effort: how many glances and decisions before the user can act?

## 9. Learnable in minutes

A tool for people who are not specialists is learnable fast, without a manual.

- Workable default for a general tool: a new user does the core job in about twenty minutes without help. For a simple tool, aim for the first result in thirty seconds (cold-pass.md).
- Move people away from programming-like steps. Users want to do the job, not operate the machine.
- Let generic parts of the product do most of the work, with the user supplying the part only they can (a workable framing: the product does the bulk, the user the last part).
- Use direct manipulation where possible: the user changes the thing itself, not a form about it.
- Never blame the user for what the design made hard. A slow learner is a finding about the product.

Test: give a stranger the core job and a timer. Record the minutes and the points they asked for help.

## 10. Small delays times many users

A tiny cost repeated for many people is a large cost.

Formula: wasted time per day = seconds per use x uses per user per day x number of users.

Example (invented): a start-up wait of ten seconds, once a day, for one hundred thousand users is one million seconds a day, about eleven and a half days of human time every day.

Use it:
- Apply it to waits, extra taps and reload steps in the primary path.
- State the result in the report beside the per-use figure. A reviewer's "it is only ten seconds" is answered by the multiplication.
- The slowest visible part of the primary path comes first. Fix what users feel most, not what is easiest to measure.
- The argument is a priority argument. It does not license ignoring small delays on rare screens.

## 11. Evidence for a request, and testing "too hard"

A request is stronger with evidence than with insistence.

When asking for a change:
1. Point to real examples of the thing in the user's world, as many as you can find in a short search. Frequency is the argument: if the thing is everywhere users look, a missing version is conspicuous.
2. Bring the examples to the discussion. Show, not tell.
3. If the maker says "too hard" or "not needed", do not accept or reject on authority. Ask for a one-day spike: try the smallest real version.
4. Record the result. Difficulty estimates are guesses until someone tries. A second attempt is often faster than the first.
5. If it turns out cheap, build it in and use it widely.

As the maker, when asked for something you think is hard: say what you tried and measured, not what you expect.

## 12. Stretch limits without bending facts

Some limits are real and some are habits (end-to-end.md section 6). When a team says a goal is impossible:

1. Ask what would have to be true for it to be possible.
2. Ask for a plan of the first steps and a date to check.
3. Set the stretch target with a named owner.
4. Do not pretend. If the check on the date fails, record it and re-plan with real numbers.

The guardrail: stretch the target, never the facts. Do not state a date or a result you know is false to move people. A stretch with a plan is a goal. A stretch with no plan is pressure.

## 13. Looks inevitable, and two closing questions

Great simple work looks as if it could only have been made one way. It feels easy to make. The ease is the result of hidden effort.

Tests:
- Inevitable test: for each element, can you imagine an equally good alternative? If many, the choice may be arbitrary. Ask why this one.
- Effort test: does the simplicity come from removing the user's work, or from removing capability? Only the first is simple.
- Care test: ask two questions about each main screen at the end of the review: is it good enough, and is it right? "Good enough" is the standard of finish. "Right" is whether it is the correct thing. Both must be yes.

The effort that makes work look simple is not visible. Do not praise a screen for being easy to look at and miss the hours that went into making the user's path short.

## 14. The one-line pitch

A product that cannot be introduced in one plain sentence is not focused.

- Write the pitch in one sentence of everyday words with no product jargon.
- A pitch that joins several parts works when the parts become one thing for the user ("this is one device, not three").
- Any supporting slide or caption holds one or two words, not bullets. If the idea needs a paragraph on screen, it is not clear.
- Test: say the sentence to a stranger and ask them to repeat what the product is. If they cannot, the product says something else than intended.

## 15. Saying no, out loud

Focus means refusing most options. The refusal will disappoint someone.

- Say no in the verdict, to the person who owns the idea, with the reason and the route (later, a different product, a different tool).
- Do not soften a no into a maybe. A maybe returns every round.
- Expect displeasure. Do not take back a no because someone is unhappy. Take it back for new evidence.
- Record the no in the log so it is not argued again without new facts.
- Thank the idea, not the plan. "This is a good idea for a different product."

## 16. When behind, do not copy

If a competitor has a feature you lack, copying it is the weakest answer.

1. Ask what job the feature serves for your user.
2. Ask whether a different, better answer to the same job exists, reachable in the same time.
3. If the competitor's feature is where the market is moving, ask what the next step beyond it is.
4. Decide: skip, copy at the minimum, or leap. Name which.

## 17. Side by side with the family

A product is judged next to its siblings (the other screens, the other products, the other tools in the suite).

- Put the new work next to the existing family and look at the set. Does it look and behave like one product?
- Check how the pieces fit together: navigation, vocabulary, timing, defaults.
- A piece can be good alone and wrong in the set. Report it as a family finding.
- In a review of a line of products, look at the whole table of products at once, not one at a time.

## 18. After release

Release is not the end of review.

- Celebrate briefly, then fix what is not right. Schedule a post-release review a short time after launch with real use data.
- Review the first version as the first of a family. Does the design leave room for the next three versions without a rebuild?
- Look for the first complaints and the first silent drop-offs. Treat them as the next fix list.
- Keep the same standard in updates. A later release gets the same cold pass as the first.

## 19. Before and after

Greatness:
- Before: "The product is fast enough."
- After: "Great here means clearing fifty mails in under four minutes. Today it takes six. The gate runs on every build and failed on build 52."

Technology first:
- Before: "We built an on-device model, so we show it on the home screen."
- After: "The user wants a draft in ten seconds. Show the draft. The model is not mentioned."

Aggregate cost:
- Before: "The wait is only a few seconds."
- After: "Four seconds, three times a day, for ten thousand users is a day and a half of human time every day. Fix the start-up wait first."

Hard claim:
- Before: "It is too hard."
- After: "Spend one day on a spike. Report what you tried, the time it took and what broke."

One mode:
- Before: "We have a compact and a large layout and a switch."
- After: "Ship the large layout. The switch adds a control, two animations and a setting, and strangers reached the first result faster with the large one."
