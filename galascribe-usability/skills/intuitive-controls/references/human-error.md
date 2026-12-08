# Human error: causes, taxonomy, and defences

Contents
1. Stance: root cause, not blame
2. Five whys
3. Slips versus mistakes
4. Slip types and defences
5. Mistake types and defences
6. The decision table
7. Deliberate violations
8. Mode errors
9. Who makes errors and when
10. Error investigation procedure
11. Worked examples
12. Before and after examples
13. More slip types, detection, and why mistakes happen

## 1. Stance: root cause, not blame

Rules:
- Treat each error as a signal about the design. The person was doing something that made sense to them at the time.
- "User error" is not a finding. It is where an investigation stops, and the cause is not yet found.
- If many people make the same error, the design invites it. A single person can be careless. A population is not.
- Do not design to catch people out. Design to make the correct action the easy one.
- Errors increase with: time pressure, fatigue, interruption, stress, noise, multitasking, an unfamiliar situation, and a rushed rollout. Design for those conditions.
- Aim to make errors rare, detectable, and recoverable. Zero errors is not a realistic target.
- Never write error copy that accuses ("You entered an invalid date"). Say what the system needs ("Enter a date after 3 May").

## 2. Five whys

Find the root cause by asking why until you reach a cause you can change in the design or process. Five is a rule of thumb, not a count. Stop when the next answer is outside your control or is a fix.

Procedure:
1. State the observable incident in one sentence with a number if you have it ("12 percent of exports go to the wrong folder").
2. Ask "why did that happen?" and answer from evidence (logs, a replay, an interview), not guesses.
3. Ask why of that answer. Repeat.
4. Check each answer by reading it backwards: "because A, therefore B". If the chain does not read, the link is wrong.
5. Branch when there are two causes. Follow each.
6. Stop at a cause that is a design or process decision. Do not stop at a person's inattention.
7. Propose the fix for the deepest actionable cause, and one for the nearest cause as a short-term layer.
8. Follow up: measure the same incident after the change.

Example.
Incident: customers delete the wrong draft (about 30 a month).
1. Why? They pressed Delete on the row next to the one they wanted.
2. Why? Rows are 28 px high with the Delete icon in the same place in each row.
3. Why? The list was made dense for scanning, and actions are repeated per row.
4. Why? There is no way to undo, so a wrong press is a permanent loss.
5. Why? Delete was built as a hard delete in the first release and never revisited.
Fixes: row height 44 px with spacing before the destructive action (near cause), soft delete with Undo for 10 s (root cause), and a trash with 30 days (recovery layer).

Anti-patterns:
- Stopping at "the user was not paying attention".
- Stopping at "we need a training video".
- A chain with no evidence.
- Adding a confirmation as the only fix.

## 3. Slips versus mistakes

Both are errors. The cause is different, so the defence is different.

Slip: the goal is right, the action is wrong. The person meant one thing and did another. It happens in skilled, routine, automatic behaviour, mostly in experts. The person often notices it fast, because they can see the result differs from their intent.

Mistake: the goal or plan is wrong. The action is carried out as intended, and the intention was wrong. It comes from a bad decision, a wrong model, missing information, or a misread situation. The person often does not notice, because the result matches their plan.

Quick diagnosis: ask the person "what were you trying to do?"
- They name the right goal and say "I clicked the wrong thing": slip.
- They name a goal that was wrong or based on a false belief: mistake.
- They say "I forgot to": memory lapse (a slip or a mistake, see below).

Why it matters:
- Slips are common under routine and distraction. Defence is in the physical and the immediate: spacing, constraints, undo, defaults, visible state.
- Mistakes are common under novelty and ambiguity. Defence is in information and the model: clearer terms, feedback, previews, decision support, and training of the model through the interface.
- Expert practice vs novice: experts make more slips, novices more mistakes.

## 4. Slip types and defences

Action-based slips (wrong action, right intention):

### Capture slip
Two action sequences begin the same way. The more familiar one takes over ("captures") the less familiar.
UI examples: typing a known password pattern where a new one is wanted; a keyboard shortcut for the old version; a repeated tap sequence that goes to the old position after a layout change; a flow that reuses the first three steps of a familiar flow and then diverges.
Defence:
- Make the two sequences differ early, not at the end.
- Do not reuse a familiar sequence for a different outcome.
- Show the target at the divergence step with a clear label and different look.
- Keep positions stable so habits are right.
- After a redesign, keep the old route working or redirect it.

### Description-similarity slip
The right action on a wrong but similar object. The person describes the target loosely and the system has several that fit.
UI examples: two adjacent buttons with similar icons; files named alike (report_v2, report_v3); "Delete" next to "Archive"; two tabs of the same app with the same look (staging and production); tiny near-identical row controls; identical modals with different effects.
Defence:
- Make different things look different: shape, colour, position, size, and a clear label.
- Space dangerous controls from common ones (at least 16 px apart on desktop, more on touch; 32 px is a workable default for a destructive control next to a common one).
- Make labels long enough to distinguish ("Archive project", "Delete project").
- Show the object's name in the confirmation and in the action ("Delete 'Q3 plan'").
- Give each environment or account a distinct visual identity (header colour, favicon, name).
- Place targets so that the wrong one is unlikely to be hit: do not stack destructive items under a normal one.
- Provide undo for the wrong-object case.

### Memory-lapse slip
A step is omitted because the person forgot where they were in a sequence or what they had planned (often after an interruption).
UI examples: forgot to attach a file; forgot to press the final "Confirm"; forgot to save; left a flow half done; did not remove the old item after copying.
Defence:
- Make progress visible (step 3 of 5, a checklist, completed items ticked).
- Give each step a visible trace.
- Show what is pending ("Draft. Not sent").
- Autosave and restore.
- Check at commit ("No attachment. Send anyway?").
- Order the steps so the critical one comes last or cannot be skipped (interlock).
- Reminders for deferred steps.
- Avoid long sequences with an invisible end.

### Mode-error slip
Right action for the wrong state; same action, different effect in the other mode.
UI examples: typing in the wrong window; editing the production record while thinking it is a copy; a tool in a canvas set to the wrong mode; a filter that hides items; a keyboard shortcut that acts on a different selection scope; a shared device logged in as someone else.
Defence: remove the mode, show it at the point of action, make it temporary, change the look of the whole context, add a guard when crossing a risky mode (see section 8 and references/feedback-state-and-modes.md).

## 5. Mistake types and defences

Mistakes arise at the level of goals and plans.

### Rule-based mistake
The person correctly recognises a situation as one for which a rule exists, but applies a wrong rule, or applies a right rule wrongly, or the rule is correct but the situation is unusual so the rule fails.
UI examples: a user follows the rule "grey text is disabled" and ignores a clickable grey link; applies "close the window to cancel" where it submits; applies a rule learned in another product ("Enter adds a new line") in a chat that sends; a support agent follows a script to refund when the case needs escalation.
Defence:
- Make the situation easy to classify correctly: distinct looks and wording for distinct situations.
- Break rules deliberately only with signals: if your product differs from the convention, flag it at the point of use.
- Provide clear, unambiguous state information at the decision.
- Keep conventions: your product should satisfy the rules people bring.
- Make the effect visible before commit (feedforward).
- Provide undo.

### Knowledge-based mistake
The situation is new and no rule applies. The person reasons from their model, and the model is wrong or the data is incomplete.
UI examples: an admin sets a permission and does not know it cascades; a person picks a plan based on an unclear limit; a first-time user of a build tool chooses the wrong option; a decision made from an out-of-date dashboard; misreading a chart with a truncated axis.
Defence:
- Give the information needed to decide, at the decision point (effects, counts, cost, defaults, differences between options).
- Make the model visible (structure, dependencies, cascades).
- Offer a safe trial: preview, sandbox, "what will change" report, a dry run.
- Show the data's age and source.
- Provide decision aids: recommended option marked with reason, comparison table, worked example.
- Allow undo and a history.
- Flag unusual choices ("Most teams set this to 30 days").
- Provide a way to ask for help in context.

### Memory-lapse mistake
A decision is wrong because a needed fact was forgotten (a step in a plan, a goal, an earlier choice).
UI examples: forgot a constraint when making a decision, such as a budget limit; forgot that a setting was changed earlier; forgot that the item is shared with others when deleting it.
Defence:
- Show the relevant earlier facts at the decision ("This project is shared with 4 people").
- Summaries at commit steps.
- Notes and annotations attached to items.
- Persistent display of the key constraints (remaining budget).
- Review screens before a final step.

Note: a memory lapse can appear at the slip level (a skipped step) or the mistake level (a forgotten fact in a plan). Pick the defence from what was forgotten: an action step or a fact.

## 6. The decision table

Use this for the "error pass" step in the procedure.

| Error type | Level | What it looks like | First defence | Second defence | Third defence |
|---|---|---|---|---|---|
| Capture slip | Action | Familiar sequence takes over | Differ early in the sequence | Stable positions, keep old routes | Undo |
| Description-similarity slip | Action | Right action on similar wrong object | Distinct look, spacing, names | Name object in label and confirm | Undo |
| Memory-lapse slip | Action | Step skipped after interruption | Visible progress and pending state | Commit-time check, interlock | Reminder, autosave |
| Mode-error slip | Action | Right action, wrong mode | Remove the mode | Show mode at the point of action | Temporary mode, guard on crossing |
| Rule-based mistake | Plan | Wrong rule or wrong situation read | Distinct states and wording | Honour conventions, flag differences | Feedforward, undo |
| Knowledge-based mistake | Plan | No rule, wrong model, missing info | Information and model at the decision | Preview, dry run, sandbox | Undo, history, help in context |
| Memory-lapse mistake | Plan | Forgot a fact that changed the decision | Show relevant facts at decision | Review step | Notes, persistent constraints |
| Deliberate violation | Rule | Person knowingly bypasses | Remove the reason (fix the process) | Make the right way easier | Audit trail, limit harm |

How to use:
1. List the harmful actions in the task (delete, send, publish, pay, share, import, change role).
2. For each action ask which of the seven error types can occur. Typically 2 to 4 apply.
3. Apply the first defence in each row. Add the second and third for severe harm.
4. Note any type with no defence. It is a gap.
5. Check that the defences do not conflict (a stricter confirmation can hurt a memory-lapse defence by adding steps to a long flow).

## 7. Deliberate violations

A violation is a knowing departure from the intended procedure. It is not a slip or a mistake. The person chose to break the rule.

Typical reasons:
- The rule is slow, awkward or hard.
- The person must meet a target that the rule makes hard.
- The rule seems unnecessary because it has never mattered.
- The tool lacks a feature the task needs, so they work around it.
- A workaround is the shared practice of the team.

UI forms: sharing a login, pasting a password into a note, exporting data to a spreadsheet to do what the tool cannot, disabling a security feature, clicking through warnings, approving without reading, adding fake data to pass validation, using personal accounts.

Defence:
- Treat each violation as a design defect. Ask what task the person was doing and why the legitimate path did not serve it.
- Make the right way the easy way: fewer steps, faster, no need for the workaround.
- Remove unnecessary rules. A rule that is routinely broken teaches people that rules do not matter.
- Provide the missing capability.
- Where a rule is truly needed, explain its reason at the point where it applies, in one line.
- Build audit trails and limit the blast radius (least privilege, expiring access).
- Do not punish. Observe and learn.
- Accept that some violations are sound: the person knows the situation better than the rule did. Allow an override with a reason recorded ("Proceed anyway. Add a note").

Test: count click-throughs of any warning. A warning clicked through more than about 90 percent of the time (a workable alarm level) is not working. Remove it, replace it with undo, or make it specific.

## 8. Mode errors

Detail and patterns are in references/feedback-state-and-modes.md. In short: remove the mode, else show it where the eyes are, else make it temporary, and guard the crossing into the riskiest modes. Treat "wrong environment", "wrong account" and "wrong scope (all versus selected)" as the three highest-harm modes.

## 9. Who makes errors and when

Likely conditions and the design response:
| Condition | Effect | Design response |
|---|---|---|
| Interruption | Memory lapses | Visible progress, autosave, resume |
| Time pressure | Slips, skipped checks | Fewer steps, defaults, undo |
| Fatigue or repetition | Capture, description-similarity slips | Distinct targets, spacing, stable layout |
| Novelty | Knowledge-based mistakes | Information, preview, sandbox |
| Overload | Everything | Reduce choices, chunk, defaults |
| Distracted mobile use | Mis-taps | Large targets, spacing, undo |
| Language or domain gap | Rule and knowledge mistakes | Plain words, consistent terms |
| Weak connectivity | Duplicate actions | Idempotent actions, busy state, offline status |

## 10. Error investigation procedure

1. Collect cases: support tickets, session replays, analytics (rage clicks, repeats, abandon points, undo rates, form field error rates).
2. For each case write what the person intended. If you cannot tell, interview or observe.
3. Classify: slip (which type), mistake (which type), violation, or system fault.
4. Apply five whys to the frequent ones.
5. Choose the defences from the table. Prefer removing the cause, then constraining, then making it visible, then making it reversible.
6. Estimate harm and frequency to rank fixes (high harm times high frequency first).
7. Ship. Measure the same indicator again (error rate, undo rate, ticket count) after one to two weeks.
8. Keep a log of errors by type so patterns show.

Analytics that reveal errors:
- Per-field validation error rate (high means format confusion).
- Undo usage right after an action (high means a slip-prone control or a wrong-object problem).
- Back-and-forth between two screens (information missing at a decision).
- Repeated clicks on a non-interactive element (false signifier).
- Immediate reversals within seconds (slip).
- Time on a single step (confusion).
- Warnings accepted rate (a violation sign).

## 11. Worked examples

Example 1. Support tickets: "I sent the report to the wrong client".
- Intent: send to Client A. Action: sent to Client B. Slip, description-similarity (two clients with similar names in one dropdown).
- Five whys: names are alike; the dropdown shows only names; sending is instant; no recipient shown on the button; no undo.
- Fixes: show full company and email in each option; button "Send to Acme Ltd"; 10 second "Undo send"; sort by recent.

Example 2. Users choose the 'Team' plan then are surprised by seat limits.
- Intent: a plan for 20 people. They chose a plan with 10 seats. Knowledge-based mistake (limits were hidden).
- Fix: show seats and limits in each plan card; show the person's current usage and a warning at selection ("You have 14 members").

Example 3. A step in a data import is skipped.
- Memory-lapse slip: "Map columns" is easy to forget after the file loads.
- Fix: interlock (Import disabled until mapping is complete) and a progress indicator "2 of 3".

## 12. Before and after examples

Description-similarity.
```html
<!-- Before -->
<button>Archive</button><button>Delete</button>

<!-- After: label, space, style, object name -->
<button>Archive project</button>
<span style="display:inline-block;width:32px"></span>
<button class="danger">Delete "Q3 plan"...</button>
```

Memory lapse at commit.
```js
form.addEventListener('submit', e => {
  const mentions = /\b(attached|attachment|enclosed)\b/i.test(body.value);
  if (mentions && files.length === 0 && !e.submitter.dataset.confirmed) {
    e.preventDefault();
    showInline("You mention an attachment but none is added. Add a file, or choose Send without file.");
  }
});
```

Knowledge-based decision aid.
Before: select "Retention" with options 7, 30, 90.
After: the same select with a line under each: "7 days. Deleted data cannot be recovered after a week", "30 days. Recommended for most teams", "90 days. Uses more storage: about 4 GB for your current data".

SwiftUI mode shown.
```swift
.overlay(alignment: .top) {
    if isProduction { Text("PRODUCTION").frame(maxWidth: .infinity).background(.red).foregroundStyle(.white) }
}
```

## 13. More slip types, detection, and why mistakes happen

Three slip types beyond the four above. Each is cheap to design out once you can name it.

### Data-driven slip
Data present in the world intrudes into an action and replaces the intended content. The person types the number they just read, the name on the previous row, or the value left in the clipboard, instead of the right one.
UI examples: a field autofilled with the wrong saved value; a code copied from one email pasted into the wrong box; a form that shows a stale value from a prior record.
Defence: clear or reset fields when the context changes; do not leave stale values in view near a field that will take a similar value; show what an autofill chose and let the person see it before submit; label the field with what it needs ("Billing postcode", not "Postcode").

### Associative-activation slip
A thought or word unrelated to the task triggers the wrong action. The person means "reply" and sends "reply all" because the other phrase is in mind, or types the name of a similar client.
Defence: keep risky and routine actions far apart and visually unlike; require the object name on the button of a wide-effect action ("Send to all 240"); never place a wide-scope action where a narrow one is expected.

### Loss-of-activation slip
The person enters a state, such as opening a menu or a new window, and forgets why. The goal fades before the action is done.
Defence: keep the goal visible in the context ("Choose a folder for the report"), restore the previous screen with the task summary on return, and avoid detours that bury the original task in a deep dialog stack.

### Slips are detected from feedback
A slip is noticed only when the result differs from what the person meant. So:
- Show the result of every action in plain words with the object name ("Moved 'Q3 plan' to Archive"). A silent result leaves a slip undiscovered.
- Show the result fast enough that the person is still in the same train of thought. Detection a day later is a ticket, not a catch.
- Detection by the person goes lowest-level first. They first check "did I press the right thing", and only later "was the plan right". A message that confirms the low-level step ("Archived") does not tell them the plan was wrong ("this client also needs the file"). Give both the step and the effect.
- Provide a way to see recent actions (an activity list) so a slip made earlier can be found.

### Why mistakes happen, and what to do about each cause
| Cause | How it shows | Design response |
|---|---|---|
| Situation misclassified | The person treats a rare case as a common one, or the reverse | Make the unusual case look and read unusual; mark exceptions at the decision |
| Over-generalised rule | A rule that works nearly always is applied where it fails | State the exception where it applies; show the exact state, not a summary |
| Pattern-match over analysis | The person acts on a quick resemblance and skips the check | Put the deciding fact in the first line; show a diff or count before commit |
| Vivid memory outweighs the base rate | One bad past event makes the person distrust a safe action, or one lucky event makes them trust a risky one | Show the real record (success rate, history) at the point of choice |
| Wrong explanation is accepted and never questioned | After any plausible reason is found, the person stops looking | Show the actual cause in the result; do not leave room for a false story |
| Pressure | Deadlines, penalties, rewards and cost push people to skip steps | Make the safe path the fast path; never reward speed over checks in the same UI |
| Single-shot decision for a large effect | One click changes many things | Preview with counts, stage the change, allow rollback |

Two facts to design with:
- Unconscious, fast thought handles routine work well and is quick to misread a situation. Slow, conscious thought is limited by working memory. Put the information needed for slow thought on screen so it need not be held in the head.
- Social and economic pressure turns a careful path into a violation. If the team is measured on speed, expect the confirmation to be bypassed. Fix the measure or make the careful path quick.

### Explaining away, and hindsight
- People explain away an odd result with the first plausible reason and carry on (a wrong turn is taken as a short cut). So make an anomaly hard to explain away: show the plain fact ("This total is 10 times last month") next to the value, not a quiet colour.
- After an incident, the cause looks obvious, because the outcome is known. Review it from what was on screen at the time. Ask what a reasonable person would have concluded from that screen, not what is clear now.
- A confirmation helps a slip (wrong window closed) when it names the object, because the person sees the wrong name. It does not help a mistake (the person believes the right window is closing for a good reason), because the belief is what is wrong. For a mistake, fix the information at the decision.

### Make a single simple error survive
Design so that one ordinary error cannot cause a disaster. Test by asking, for each harmful action: if one person makes one plain slip here, what is the worst result, and how many layers stand between that slip and harm? If the answer is none, add a layer (see references/designing-for-error.md section 8).
