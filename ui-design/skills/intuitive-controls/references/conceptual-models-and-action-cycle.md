# Conceptual models, the action cycle, and the audit

Contents
1. Conceptual models
2. The system image: the UI is the only channel
3. Building a model into the interface
4. The seven stages of action
5. The two gulfs
6. The seven audit questions with fixes
7. Classifying a failure
8. Three levels of processing
9. Activity-centred design
10. Worked audit
11. Before and after examples

## 1. Conceptual models

A conceptual model is the person's explanation of how something works. It need not be true. It must be good enough to predict what an action will do.

Three models are in play:
- The design model: how the builder thinks it works.
- The user's model: what the person believes, formed from what they see.
- The system image: everything visible and audible about the product (screens, labels, behaviour, errors, docs, emails).

The builder talks to the user only through the system image. When the user's model is wrong, the cause is nearly always a gap or contradiction in the system image.

Model quality traits:
- Simple enough to hold in one sentence.
- Predictive: it gives right answers for new situations.
- Consistent: no screen contradicts it.
- Observable: results are visible so wrong beliefs get corrected.

People infer causes even when none exist. If a state change follows an action, they assume the action caused it. If two buttons are pressed and the result occurs once, they assume the second press was needed. This is why late, unexplained or spurious results produce superstitions (pressing the button many times, refreshing, restarting).

## 2. The system image: the UI is the only channel

Treat these as the channels, and audit each for contradictions:
- Control labels, headings, and section names.
- Visual grouping (things in a box seem related).
- Behaviour (what happens on press, how fast, what persists).
- State displays.
- Error and empty copy.
- Notification and email wording.
- Onboarding, tooltips, help.
- The URL structure and the page titles.
- Pricing and limits pages.

Rules:
1. One name for each concept, with a written glossary. A thing called "project" in the sidebar, "workspace" in settings, and "site" in billing breaks the model.
2. One behaviour for each pattern. If one list saves on change and another needs a Save button, say so at each, or unify them.
3. Make structure visible: a breadcrumb or title shows where you are, a tree shows containment, a badge shows shared or private.
4. Expose cause and effect: show what triggered a state ("Hidden because it is over 90 days old"), show the downstream impact ("Used by 3 pages").
5. Use metaphor with care. A metaphor imports expectations. If a "folder" cannot hold the same item in two places and the user expects that from files, tell them or choose a different word.
6. Do not leak implementation. People do not need to know about caches, queues or tables. If an implementation detail changes user-visible behaviour (a delay before changes appear), show the effect in plain words: "Changes can take up to 5 minutes to appear".
7. Be honest in the model. A "Delete" that only hides must say "Archive". A "Private" that leaves a public link is a model lie.

## 3. Building a model into the interface

Technique list:
- Name the model in one sentence in the design brief. Test it by asking someone to predict three behaviours after only seeing the first screen.
- Use progressive explanation: a one-line description under a section heading, not a manual.
- Show state in the current context: "Draft" or "Live" on the item, not only in a settings page.
- Use consistent verbs for consistent effects: Delete means gone (maybe with undo), Archive means hidden but kept, Remove means detach from here but keep elsewhere, Hide means invisible to others. Define them and keep to them.
- Use previews to show the output before the input is committed.
- Show a "what happens next" line after an action: "We sent a link. It expires in 24 hours."
- Show data flows between systems: "Syncs to Calendar every 15 minutes", with last sync time.
- Make side effects explicit before they occur.
- Offer a safe way to explore: a sandbox, preview mode, or undo, so wrong models can be corrected by trying.

A product with an inherently hard model (a build pipeline, permissions) needs a visualised model: a diagram of states, a permission matrix with "effective access" computed and shown, or a "why" explainer for each result ("You can edit because you are in Team A").

## 4. The seven stages of action

Every task, however small, runs through a cycle of seven stages:

Execution side (from intention to action):
1. Goal: form what to achieve.
2. Plan: decide on an approach.
3. Specify: decide the exact sequence of actions.
4. Perform: do the actions.

Evaluation side (from result to judgement):
5. Perceive: notice the new state.
6. Interpret: make sense of it.
7. Compare: judge it against the goal.

Notes:
- Cycles nest. A large goal contains many small cycles, and each cycle's result feeds the next.
- Activity can be driven from the goal (top down, deliberate) or triggered by the world (bottom up: a notification, an opportunity). Opportunistic use is common, so an interface should present actions that fit what the person sees now.
- Not every cycle includes all stages. Habitual actions skip planning. Do not rely on the person pausing to think.
- A goal is often vague ("tidy this up"). Offer ways to turn vague goals into concrete actions: suggestions, templates, search that understands intent.
- People often work with several goals at once and switch. Preserve context between switches.

## 5. The two gulfs

Gulf of execution: the gap between what the person wants to do and the actions the system offers. Wide gulf signs: "I cannot find where to do this", "I do not know what to click", "I clicked the wrong thing".

Gulf of evaluation: the gap between the system's state and the person's ability to perceive and interpret it. Wide gulf signs: "I do not know if it worked", "I am not sure what this means", "Did that save?"

To narrow the execution gulf: signifiers, natural mapping, constraints, feedforward, shorter paths, defaults, templates, search.
To narrow the evaluation gulf: immediate and informative feedback, visible state, a result in the person's vocabulary, comparison aids (before and after, diff, highlight what changed), and a final "done" state.

Bridges: either move the system toward the person (better design), or move the person toward the system (training, docs). Prefer the first. The second is a fallback and has a recurring cost.

## 6. The seven audit questions with fixes

Run in order for each task. Each maps to one stage.

| # | Question | Stage | If the answer is no, check | Typical fix |
|---|---|---|---|---|
| 1 | What can I do here, and what do I want? | Goal | Is the product's purpose and this screen's purpose clear? | Clear heading, purpose line, task-based entry points, templates |
| 2 | What are the ways to do it? | Plan | Are alternatives visible, is the main one marked? | Primary route marked, steps shown, search, wizard when order matters |
| 3 | What can I do right now? | Specify | Is the next action visible and enabled? | Visible primary control, labelled by result, remove clutter |
| 4 | How do I do it? | Perform | Is the control operable? | Larger target, right input type, keyboard path, no timing trap, no hidden gesture |
| 5 | What happened? | Perceive | Is the change visible at the place of attention within time? | Feedback within 100 ms, result near the trigger, highlight the change |
| 6 | What does it mean? | Interpret | Does the display match the person's model and words? | Plain words, consistent terms, explain codes, show units |
| 7 | Is this what I wanted, and am I done? | Compare | Can the person compare with the goal and see completion? | Summary of what changed, clear done state, next step, undo if wrong |

Procedure:
1. Choose a task with a concrete goal (the goal must be the user's, not a feature name).
2. Write the intended path as numbered screens.
3. At each step answer the seven questions with "pass", "slow" or "fail", with a note.
4. Mark the first fail. Fix there first.
5. Re-run on the fixed path.

Record in a table: step, question, rating, evidence, fix.

## 7. Classifying a failure

When a task fails, name the cause class. Each class has a first fix.

| Cause class | Symptom | First fix |
|---|---|---|
| Signifier | Cannot find or recognise the control | Add or strengthen the cue, add label |
| Mapping | Uses the wrong control, or the right one with the wrong target | Move beside effect, align order, rename |
| Constraint | Enters an invalid or impossible value | Constrain input, remove bad options, set defaults |
| Feedback | Repeats the action, doubts it worked | Immediate, informative result near the trigger |
| Model | Predicts wrong behaviour, acts on a wrong belief | Align terms, show structure, show effect, explain once |
| Mode | Right action, wrong context | Remove or show the mode |
| Memory | Forgets a step, a code, a pending item | Show it, remind, default, checklist |
| Effort | Gives up | Shorten path, remove steps, prefill |

If you find more than one class, fix signifier, mapping and constraint first (they remove errors at the source), then feedback, then model and memory.

## 8. Three levels of processing

People respond to a design at three levels at once.

Visceral: immediate, automatic, emotional response to look and feel. First impression, trust, appeal. Quick and cannot be argued with.
Demands: clean, consistent, polished surfaces; calm colour; no jarring motion; responsiveness that feels solid; signals that the product is safe. A control that looks broken or cheap lowers trust before any reading happens. Defer the craft to visual-polish.

Behavioural: learned, automatic skill while doing the task. The level where usability lives.
Demands: the right feedback at once, predictable positions, stable layout (nothing shifts as it loads), keyboard flow, forgiving input, no waiting in the middle of routine work, no interruption of a practised sequence. Muscle memory formed here is destroyed by a changed layout. Do not move controls without need.

Reflective: conscious thought, evaluation, memory, and story-building. Learning, explanation, and long-term attitude.
Demands: a clear model, explanation of why, a record of what happened (history, receipts, activity log), and results that let people reflect and learn ("You saved 3 hours this month"). The reflective level also drives loyalty and recommendation, and blame: people explain failures to themselves, and a message that blames them lowers satisfaction, while one that explains and helps preserves it.

Using the levels:
- Audit each screen at three levels: does it look trustworthy, does it work smoothly, does it make sense in hindsight?
- Conflicts: a beautiful but unpredictable layout wins on visceral and loses on behavioural. Keep the behavioural level safe first for work tools.
- Time scale: visceral is a glance, behavioural is a task, reflective is a relationship.
- Errors hit the behavioural level (flow breaks) and the reflective level (the story "this product is unreliable"). Fixing an error also repairs the story: say what happened and what was saved.
- Emotion matters for errors: calm, specific, helpful copy. No exclamation marks, no humour in a failure state.

## 9. Activity-centred design

Design around the activity, not around separate isolated tools. An activity is a set of related tasks toward a larger aim (planning a trip, running a month-end close). People shift between tasks within it.

Rules:
- Put the controls and information for the whole activity in one working surface where practical, so people do not hop between screens and lose context.
- Support the usual order of tasks but do not force it. Provide a visible order (steps), allow skipping, and allow returns.
- Keep context across tasks: carry selections, filters, and drafts.
- Make neighbouring tools consistent so a skill from one transfers.
- Use the activity vocabulary, not the system's. Name sections after what the person is trying to do ("Plan the trip") rather than after the data model ("Itineraries table").
- Fit the device: the same activity may split across phone (capture) and desktop (edit). State carries across, and the handover is visible ("Continue on desktop").

Activity-centred controls feel natural to someone who does the activity, even if they look unfamiliar to an outsider. Verify with someone who does the work, not a general tester. Test with real tasks, not tours of screens.

## 10. Worked audit

Task: a user wants to invite a teammate with edit rights.

| Step | Q | Rating | Evidence | Fix |
|---|---|---|---|---|
| Settings page | 1 | slow | Invite lives under "Seats" | Rename to "Team and invites" |
| Click Invite | 3 | pass | | |
| Form: email, role | 4 | fail | Role defaults to "Member" with no description | Describe each role in one line, default to least access |
| Send | 5 | fail | No result shown, the form just closes | Show "Invite sent to `ana@acme.com`. Expires in 7 days" and show the pending row |
| Pending list | 6 | slow | Status "Awaiting" is unclear | "Invite sent. Not accepted yet" |
| Done? | 7 | fail | No way to see the role granted | Show role in the row |

First fail: step 4 (specify): fix the role description. Then the feedback gaps.

## 11. Before and after examples

Model contradiction.
Before: sidebar "Projects", page title "Workspace", delete dialog "Delete site?".
After: all say "Project". A glossary in the repo lists "Project: a container of pages. Member: a person with access to a project".

Making a model visible with effective access.
```html
<!-- Before: raw role dropdown -->
<select name="role"><option>Viewer</option><option>Editor</option><option>Owner</option></select>

<!-- After: each choice states its effect, and the result is stated after selection -->
<fieldset>
  <legend>What can Ana do?</legend>
  <label><input type="radio" name="role" value="viewer" checked> Viewer. Can read pages. Cannot change anything.</label>
  <label><input type="radio" name="role" value="editor"> Editor. Can change and publish pages. Cannot delete the project.</label>
  <label><input type="radio" name="role" value="owner"> Owner. Full control, including billing and deletion.</label>
</fieldset>
```

Evaluation gap.
Before: a "Publish" press shows a spinner then returns to the editor, unchanged.
After: the button turns to "Published", a banner reads "Live at example.com/guide. 14:02", a "View live page" link appears, and the page header badge changes from Draft to Live.
