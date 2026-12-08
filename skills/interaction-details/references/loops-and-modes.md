# Loops and modes

Contents
1. Why this part is easy to skip
2. Modes: when to use one, and how to keep it harmless
3. Mode checklist
4. Definitions: loop, mode, timeout
5. Timeouts and what they are for
6. Wake words and devices
7. Four loop styles: count, condition, collection, infinite
8. Open and closed loops
9. Loop parameters that must be decided
10. Availability windows and security ends
11. Detecting behaviour to end or change a loop
12. The second time, the tenth time, the ten-thousandth time
13. Memory and temporary states
14. Slow reveal; delayed actions
15. Progressive disclosure over time, reduction, and restoring on disengage
16. Code: a timed mode with visible exit
17. Code: a loop with a count and a condition
18. Review checklist

## 1. Why this part is easy to skip

A first run of a design shows trigger, rules and feedback. What breaks later is what happens over time: the control used again, the state left on, the timer that runs out, the thousandth press. Write the loops and modes part in every spec, even if the answer is "none".

## 2. Modes: when to use one, and how to keep it harmless

A mode is a state in which the same input does something different. Modes cause errors because the person forgets which one is active.

Use a mode sparingly. Defaults:
- Prefer a design with no mode: let one gesture do the job in the normal state.
- Put a major option in a setting, not in a mode, if it changes rarely.
- At most one mode active at a time. Two modes interacting produce combinations nobody tested.
- Give a mode its own screen or area, so the whole context changes and the person cannot mistake it for the normal state.
- Make the transition into and out of the mode visible: a header change, a colour band, a sound or haptic, a label like "Editing".
- Keep the person's prior state. When they leave the mode, the previous selection, scroll position and content are as they were.
- Make exit as easy as entry: one clear control, plus Escape or back.
- Prefer a spring-loaded mode (active only while a key or finger is held) to a latched one when the use is brief.

## 3. Mode checklist

| Question | Required answer |
|---|---|
| Can the same thing be done without a mode? | If yes, drop the mode |
| Is the active mode visible at all times? | Yes, in a fixed place |
| Can the person leave in one action? | Yes |
| Does leaving restore the prior state? | Yes |
| Is there a timeout? | Yes, if forgetting it causes harm |
| Does it end by itself when the task is finished? | Yes if the goal is reached |

## 4. Definitions: loop, mode, timeout

- Loop: a part of the interaction that repeats: a step that runs again, a prompt that returns, a check that polls.
- Mode: a persistent state that changes meaning (see above).
- Timeout: the time after which a state ends because no one acted.

A loop has a start, a body, a test, and an exit. If you cannot name the exit, you have an infinite loop.

## 5. Timeouts and what they are for

Use a timeout when leaving a state open is costly (security), when waiting is wasteful (a held resource), or when a state is only meaningful briefly (a toast, a one-time code).

Workable defaults:
| State | Timeout |
|---|---|
| Brief confirmation text | 2 to 4 seconds |
| An undo offer | 5 to 20 seconds |
| A tooltip or hint | Stays while focus or hover remains |
| A one-time code | 5 to 10 minutes |
| A "still there?" prompt on a sensitive session | 10 to 30 minutes, with a warning 1 minute before |
| A temporary mode (recording, selecting) | Until finished, with a visible indicator; warn at long duration |

Rules:
- Warn before a timeout that discards work, and allow extension.
- Never time out while the person is actively using the system (typing, scrolling).
- A timeout that discards data must save a draft first.
- Make the timeout adjustable if different people need different lengths.
- Toasts that carry an action must outlast the time needed to read and act; pause the timer on hover and focus.

## 6. Wake words and devices

Hands-free devices listen for a phrase before they act (a wake word). Define: what the phrase is, how it is chosen, how false wakes are handled (a quiet cue, auto-cancel after no command in a few seconds), how the person sees that it is listening (a light, an icon), and how to turn listening off (a physical switch where possible).

On multi-device homes, decide which device answers when several hear the same phrase (the nearest, the last used) and make that predictable. Say on the answering device that it is the one responding.

## 7. Four loop styles

| Style | Meaning | Example | Exit |
|---|---|---|---|
| Count | Repeat a fixed number of times | Three password attempts | The count reaches the limit |
| Condition | Repeat until a state is true | Retry upload until it succeeds | The condition is met |
| Collection | Do the step for each item in a set | Apply the tag to each selected photo | The set is finished |
| Infinite | Repeat until the person stops it | A timer, a live feed | Person action |

Rules:
- Every count loop shows the remaining count when it is close to the end ("1 attempt left").
- Every condition loop has a back-stop: a count or time limit.
- Every collection loop shows progress (3 of 12), allows cancel, and states what happened to the items done so far if cancelled.
- Every infinite loop has a visible indicator and an obvious stop, and does not run forever on battery without telling the person.

## 8. Open and closed loops

- Open loop: the system acts and does not check the result (set the volume to 5 and trust it). Cheap and quiet, but it can silently fail.
- Closed loop: the system acts, measures, and corrects (set the temperature, read the sensor, adjust). It reaches the goal more reliably, but it needs a sensor, and it can overshoot or oscillate.

Choose open loops for trivial, reversible, visible actions. Choose closed loops when failure is costly or invisible (a transfer, a sync). In a closed loop, show the measured state, not the requested state. If the two differ, say so ("Requested 21 degrees, now 19").

Add damping to a closed loop: do not correct more often than once per interval, and do not correct for small errors.

## 9. Loop parameters that must be decided

For each loop write: start condition, body, test, exit, maximum count, maximum time, wait between rounds, what the person sees on each round, and what happens on failure. Wait times between retries should grow (for example 1, 2, 4 seconds up to a cap) rather than hammering a service.

## 10. Availability windows and security ends

- Availability window: a control that works only in a period (support chat, delivery slots, a scheduled send). Show the window next to the control and what to do outside it. Never leave a button that appears active but fails.
- Security end: a state that grants elevated rights (a signed-in session, an unlocked vault, a verified payment) ends at a defined point: after a time, on leaving, or after one use. Tell the person when it ends, and what they will need to do again.

## 11. Detecting behaviour to end or change a loop

The system can notice behaviour and adapt: the person has dismissed this hint three times, so stop showing it. The person repeats this action every day at 9, so offer a shortcut. The person keeps failing, so offer help.

Rules:
- Use behaviour to quiet or simplify, not to push harder.
- Show that you adapted ("Hint hidden. Bring it back in Help").
- Cap how long you remember a bad signal; do not punish one off-day.
- Make adaptation reversible and visible in settings.

## 12. The second, tenth and ten-thousandth time

Walk every control through three moments.

| Use | What the person needs | Design response |
|---|---|---|
| First (and second) | To understand and succeed | Clear label, a hint, the result explained |
| Tenth | Speed | Shorter paths, remembered choices, quieter feedback |
| Ten-thousandth | No irritation, no delay | No animation to wait for, no repeated explanation, a shortcut |

Test the ten-thousandth in a prototype: run the flow fifty times back to back. Anything that wore on you by round ten will wear on a daily user.

## 13. Memory and temporary states

- Memory: keep what the person chose last time (a sort order, a filter, a unit) unless it would cause harm. Say "Remembered from last time" when the value is not obvious.
- Temporary states: states that should not last (a selection, a preview, a temporary filter) must be cleared by a visible, predictable event. Do not carry a temporary state across sessions without a visible mark.
- Reset: give a way to clear remembered values, close to where they apply.

## 14. Slow reveal; delayed actions

- Slow reveal: let something unfold over days or weeks instead of all at once. A new feature can be introduced after the person has used the base feature several times, in a short note near where it applies.
- Delayed actions: an action that takes effect later (a scheduled send, an auto-archive) needs: a clear time, a way to see what is pending, a way to cancel, and a reminder before it fires if it cannot be undone. An "undo send" delay is a loop with a timeout: hold for a few seconds, show a countdown or an undo link, then commit.

## 15. Progressive disclosure over time, reduction, and restoring on disengage

- Progressive disclosure over time: show the basic form first, and reveal advanced options when the person has done the basic thing, or asks.
- Reduction: when a state reduces what is on screen (focus mode, a recording view), take away everything unneeded and keep the exit visible.
- Restore on disengage: when the person leaves (closes the panel, walks away, switches app), put things back as they were. A half-finished input is saved as a draft. A paused process stays paused with its position. A temporary reduction view returns to the full view.

## 16. Code: a timed mode with visible exit

A "Selection mode" that shows its state, has an exit, restores on exit, and times out only when empty.

```html
<div id="bar" hidden role="region" aria-label="Selection mode">
  <span id="count" aria-live="polite">0 selected</span>
  <button type="button" id="done">Done</button>
</div>
<button type="button" id="enter">Select</button>
<ul id="list">
  <li><label><input type="checkbox"> Photo 1</label></li>
  <li><label><input type="checkbox"> Photo 2</label></li>
</ul>
<style>
  #bar { position: sticky; top: 0; display: flex; gap: 12px; align-items: center; padding: 8px 16px; background: #1e293b; color: #fff; }
  button { min-height: 44px; min-width: 44px; }
  button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  #list input { width: 24px; height: 24px; display: none; }
  body.selecting #list input { display: inline-block; }
</style>
<script>
  const bar = document.getElementById('bar'), enter = document.getElementById('enter');
  const done = document.getElementById('done'), count = document.getElementById('count');
  const boxes = [...document.querySelectorAll('#list input')];
  let idle;
  const update = () => { count.textContent = boxes.filter(b => b.checked).length + ' selected'; };
  function start() {
    document.body.classList.add('selecting'); bar.hidden = false; enter.hidden = true; done.focus(); arm();
  }
  function stop() {
    document.body.classList.remove('selecting'); bar.hidden = true; enter.hidden = false;
    boxes.forEach(b => { b.checked = false; }); update(); enter.focus(); clearTimeout(idle);
  }
  function arm() { clearTimeout(idle); idle = setTimeout(() => { if (!boxes.some(b => b.checked)) stop(); }, 30000); }
  enter.addEventListener('click', start);
  done.addEventListener('click', stop);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !bar.hidden) stop(); });
  boxes.forEach(b => b.addEventListener('change', () => { update(); arm(); }));
</script>
```

## 17. Code: a loop with a count and a condition

Retry with growing waits, a maximum count, a visible round number, and cancel.

```js
async function retry(task, { max = 4, base = 1000, onRound, signal } = {}) {
  for (let i = 1; i <= max; i++) {
    if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
    onRound?.(i, max);
    try { return await task(); }
    catch (err) {
      if (i === max) throw err;
      await new Promise((res, rej) => {
        const t = setTimeout(res, Math.min(base * 2 ** (i - 1), 8000));
        signal?.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('Cancelled', 'AbortError')); }, { once: true });
      });
    }
  }
}
```

## 18. Review checklist

- Every mode is visible, single, exit-able, and restores the prior state.
- Every loop has a named exit and a back-stop.
- Every timeout warns first when it discards work.
- Delayed actions can be seen and cancelled.
- The first, tenth and ten-thousandth use were each checked.
- Remembered state can be seen and cleared.
- Leaving mid-way never loses the person's work.
