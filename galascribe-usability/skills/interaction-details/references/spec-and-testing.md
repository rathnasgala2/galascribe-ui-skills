# Spec, prototyping and testing

Contents
1. The full spec template
2. A method for putting the parts together
3. The relationship to the feature, persistence, master list, map, handoffs, daisy chain
4. The eleven spec questions
5. Prototyping: use the real platform
6. Storyboards, keyframes and movies
7. Build, measure, learn
8. Testing the flow; fidelity; web versus device
9. How many people; analytics events; scenario errors; longitudinal use
10. Four things to validate
11. Twelve things to watch for in a session
12. What to measure
13. Slips versus mistakes; rating scales
14. Averaging times: the geometric mean
15. Reading results: baseline, significance, data versus reason, set aside
16. A five-step session and two rounds
17. A test plan template
18. Code: a small event logger and a timing summary

## 1. The full spec template

Copy this into the task and fill every line. Use "none" where a line does not apply, so the blank is a decision and not an omission.

```
INTERACTION: <name in the user's words>
TASK: When I am ___, I want to ___, so that ___.
END STATE: What is true when it is done.
FREQUENCY: per day / week / rare. First-run? Repeat?
PLATFORMS: touch, pointer, keyboard, voice, watch. Which device wins on conflict?

1. TRIGGER
 Type: manual | system
 Form: button | switch | gesture | key | voice | sensor | condition
 Place and visibility (by frequency):
 Label (verb plus object, user's word):
 States: idle, hover, focus, pressed, busy, on, off, mixed, disabled (and why), error
 Accessible name and role:
 Hit area (min 44 by 44 px):
 System condition (if any): exact test, rate limit, how to silence
 Override or manage path:

2. RULES
 Inputs and source (known data first):
 Limits: min, max, length, size, time, rate
 Defaults (the likely action, preselected):
 Order of steps; what may run in parallel:
 Forgiving input and normalising:
 Error ladder: impossible > unlikely > auto-fix > warn > undo > report
 Failure and cancel paths:
 Privacy and cost check:
 Copy for every label and message:

3. FEEDBACK
 Within 100 ms:
 Busy (after 1 s):
 Success (what, where, how long):
 Failure (what, why, fix beside):
 Channels: visual, sound, haptic, spoken; at least two for important results
 Announced to assistive tech: polite or assertive
 Motion: duration, easing, purpose; reduced-motion version
 Tone:

4. LOOPS AND MODES
 Repeat: what happens on the second press, the tenth, the ten-thousandth
 Loop style and exit: count | condition | collection | infinite; back-stop
 Timeouts: value and what happens at the end; warning before
 Modes: none | name, visible marker, exit, prior state kept
 Memory and reset:
 Leaving mid-way: what is saved or restored

CHECK: accessibility, reduced motion, touch, offline, slow network, long text, empty, many items
MEASURE: success rate, time, steps, errors, one analytics event per trigger/result
TEST: who, how many, which scenarios
```

## 2. A method for putting the parts together

Use this order when a task is more than one control (a reminder, a reading queue, a recurring order).

1. Write the goal as an end state, not the mechanism. "The person is told at the right time" differs from "an alarm rings".
2. List the platform limits first: what the system lets you do in the background, how long a notification persists, what the keyboard offers, what a watch can show.
3. Find the loops, including loops inside loops (a weekly reminder that repeats daily within a week). Write the exit for each, outermost first.
4. Omit features. For each candidate (sound choice, label, snooze, repeat), ask what happens if it is missing, and keep only those whose absence breaks the goal.
5. Look at the moment the person opens the thing while it is running. Decide whether the running process pauses, continues or continues quietly, and say it in the spec.
6. Spec the four parts for the core, then add the parts that survived step 4.

Rules from this method: the goal is not the mechanism; the platform limits shape the design; every loop needs an exit; every feature has to earn its place; opening a running thing is a case, not an accident.

## 3. Relationship to the feature, persistence, master list, map, handoffs, daisy chain

A detail never stands alone. Place it.

| Question | What to write |
|---|---|
| Relationship to the feature | Which feature does it serve? Is it the main path, or an aid? |
| Persistence | Which of its values are saved: per device, per account, for a session, never? |
| Master list | Which central list or setting does it read or write (all reminders, the contacts list)? Edits happen in one place and appear everywhere |
| Map | A one-page diagram of how this detail connects to other screens and details |
| Handoffs | Where one device or screen passes the task to another (start on phone, finish on laptop). What is passed and how does the receiver show it? |
| Daisy chain | Where the end of this detail starts another (finishing setup opens first use). Check each link in the chain for state: what if the person leaves between two links? |

Check across the chain: nouns, verbs, defaults and tone stay the same from link to link.

## 4. The eleven spec questions

Answer these before coding. They are the short form of the template.

1. What end state does the person want?
2. How often, and by whom?
3. What starts it, manual or system?
4. Where does it live, and what are its states?
5. What are the inputs, limits and defaults?
6. What happens when something fails or is cancelled?
7. What does the person see, hear and feel, and when?
8. What changes on repeat, over time, or on timeout?
9. Is there a mode, and how does the person leave it?
10. How does it connect to the rest of the product and to other devices?
11. How will we know it works?

## 5. Prototyping: use the real platform

Prototype on the platform where it will run. A control that works with a mouse can fail with a thumb; a feedback that reads on a desktop can vanish on a watch.

- Build a small page or app, not a picture. It must respond to real input, hold real state, and reach failure.
- Use the real device for touch, sound and haptics.
- Use realistic content: real names, long strings, empty lists, a slow network (throttle it), and offline.
- Keep the prototype throwaway; do not let it become production code by accident.

## 6. Storyboards, keyframes and movies

- Storyboard: draw six to ten frames of one person doing one task, each with a caption of what they see and think. Include one frame where it goes wrong.
- Keyframes: pick the moments where the state changes (before, pressed, busy, done, error) and design each; the motion between them follows.
- Movies: record a screen capture of the prototype and watch it back at normal speed and at half speed. Timing problems show up on replay that hide in live use.
- Do not trust static screenshots for an interaction: a still frame cannot show timing, order or the feel of a response. Always judge the moving version.
- Story: tell the sequence as a short story of a person with a name and a reason. If the story has a step where the person would give up, redesign that step.

## 7. Build, measure, learn

Loop: build the smallest version, measure what people do, learn what to change. Keep each round short (days). Decide before building what result would make you change course.

## 8. Testing the flow; fidelity; web versus device

- Test the flow, not only the control: start where a real person would start and finish where they would stop.
- Low fidelity (paper, clickable images) tests order and wording. High fidelity (a real prototype) tests timing, feel and touch. Use low fidelity before you build, high fidelity before you ship.
- Web versus device: test in the actual browser and phone people use. Mobile browsers differ on viewport, keyboard, hover and haptics.

## 9. Numbers of people; events; scenario errors; longitudinal use

| Need | Number | Notes |
|---|---|---|
| Find big problems in a flow | About five people per round (a workable default) | Repeat after fixes |
| Compare two designs by a number | Twenty or more per design | Smaller samples are noisy |
| Rare errors or small effects | Hundreds, through live analytics | Needs events |

Events: log one event per trigger press, per result (success, failure, cancel), and per timeout, each with a timestamp and a session id. Avoid personal data in events.

Scenario errors: during a test, create the cases that go wrong (offline, wrong code, long text, interrupted) and note whether the person recovers.

Longitudinal: some problems show only on day three or at the fiftieth use. Give people the prototype for a week, or run the same people again later, and ask what has become annoying.

## 10. Four things to validate

1. Found: do people notice the trigger when they need it?
2. Understood: do they know what it will do before they press it?
3. Done: can they complete it, including recovery from a mistake?
4. Wanted: do they come back, or switch it off?

Each needs a different test: find it (task start with no hint), understand it (describe it aloud before pressing), do it (complete and recover), want it (repeat use and opt-outs).

## 11. Twelve things to watch for in a session

1. A pause before acting.
2. The pointer or finger hovering over several targets.
3. Tapping the wrong target first.
4. Pressing the same control twice.
5. Reading a label aloud, or asking what it means.
6. Going back or undoing.
7. Looking away from the screen to search for something else.
8. A guess phrased as a question ("Is it this one?").
9. An unprompted comment of surprise.
10. An unprompted comment of delight.
11. Working around the control (using another route).
12. Asking for help or giving up.

Write each sighting with the time and the step, without interpretation.

## 12. What to measure

| Measure | Meaning |
|---|---|
| Completion | Share of attempts that reach the end state |
| Time | Time from first look to end state |
| Steps | Count of required actions |
| Clicks or taps | Count of input events |
| Errors | Count of wrong actions or failed submissions |
| Satisfaction | A rating on a scale after the task |

Fewer steps is better only if each step is as easy; judge time and completion together.

## 13. Slips versus mistakes; rating scales

- Slip: the person knew what to do and did the wrong thing by accident (hit the next button). Fix with spacing, size, undo.
- Mistake: the person did what they thought was right and was wrong (misread a label). Fix with labels, defaults, feedforward.

Count them separately; their fixes differ.

Rating scales: use the same scale in every test so rounds can be compared (for example 1 to 5 from "very hard" to "very easy"). Name the ends. Do not average across different scales. Treat a rating as one signal next to what people did.

## 14. Averaging times: the geometric mean

Task times are skewed: a few very slow runs inflate the arithmetic average. Use the geometric mean (the n-th root of the product, or the exponent of the mean of logs) to summarise typical time, and report the range as well.

```js
function geometricMean(times) {
  const logs = times.filter(t => t > 0).map(Math.log);
  return Math.exp(logs.reduce((a, b) => a + b, 0) / logs.length);
}
// geometricMean([8, 9, 10, 12, 60]) is about 13.9 s; the plain mean is 19.8 s.
```

## 15. Reading results

- Baseline: always compare to something: the old design, a competitor, or a target you set before testing. A number without a baseline says little.
- Significance: a small difference in a small sample may be chance. Use a proper test when comparing designs, and when the sample is small treat the finding as a pointer, not proof.
- Data says what, not why: numbers show where people struggle; watching and asking explain why. Use both.
- Set aside: keep a list of problems you found but will not fix now, with the reason. Review it every round, so nothing is lost and nothing derails the round.

## 16. A five-step session and two rounds

Five steps for a 20 to 30 minute session:
1. Welcome: say you are testing the design, not the person; get consent; start recording if allowed.
2. Context: ask how they do this task today.
3. Task: give a goal in their terms, not the name of the control. Do not help. Ask them to think aloud.
4. Probe: after the task, ask what they expected, what surprised them, what they would change.
5. Close: thank, note anything for the set-aside list.

Run two rounds: test with about five people, fix the top problems, and test again with about five new people. The second round shows whether fixes worked and finds problems the first round hid.

## 17. A test plan template

```
GOAL: which of the four validations (found, understood, done, wanted)
PEOPLE: who, how many, how recruited
SETUP: device, browser, network, build version
TASKS: 3 goals in user language (no control names), one failure scenario
MEASURES: completion, time, steps, errors (slips and mistakes), rating
SIGNALS: the twelve signs, written without interpretation
BASELINE: previous version or target numbers set in advance
DECISION RULE: what result means ship, change, or stop
SET-ASIDE LIST: where unfixed findings go
```

## 18. Code: a small event logger and a timing summary

```js
const events = [];
function track(name, detail = {}) { events.push({ name, t: performance.now(), ...detail }); }
function summarise() {
  const starts = events.filter(e => e.name === 'start');
  const ends = events.filter(e => e.name === 'success');
  const durations = ends.map((e, i) => (e.t - starts[i].t) / 1000);
  return { attempts: starts.length, completed: ends.length, seconds: durations };
}
// track('start') on trigger, track('success') on the end state, track('error', {code}) on failure
```
