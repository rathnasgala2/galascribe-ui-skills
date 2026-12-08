# Feedback

Contents
1. What feedback is for
2. Predictable, not intermittent or teasing
3. Two signals, just enough, hidden trivial rules
4. When feedback is needed
5. Retry before error; estimate duration; start and end
6. Six kinds of message; faces; non-text channels
7. Feedback without arbitrary choices; errors that teach
8. The least feedback; overlooked elements
9. Personality: veneer, uncanny, tone-deaf, openness about data
10. Defaults for system events; redundancy; frequent means quiet
11. Motion: the five qualities and purposes
12. Motion technique: model the mechanism, halve the timing, edge cue
13. Wording
14. Sound: foghorn test, emphasis versus alert, audio plus visual, context, non-use cases
15. Sound design values
16. Voice output
17. Haptics: sensitivity, levels, three uses
18. Haptics: context, duration, intensity, repetition
19. Purposes of feedback; standby; undo shows state
20. Small irritations and completion moments
21. Code: a feedback kit
22. Feedback review checklist

## 1. What feedback is for

Feedback answers four questions: did it hear me, is it working, did it work, what now? Four purposes: engagement (it is alive), status (what is the state), error prevention (stop before harm) and brand (it sounds like us). Each piece of feedback should serve at least one; if it serves none, drop it.

## 2. Predictable, not intermittent or teasing

Rule: the same action gives the same feedback every time. Feedback that appears sometimes (a tip that shows on one in five uses, a random reward) teaches people to doubt what they see. Teasing feedback (a spinner that stalls, a bar that jumps back) loses trust faster than a slow but honest one.

How to apply: write feedback as a function of the state, not of chance. If you must vary it (for delight), vary the decoration, never the information.

## 3. Two signals, just enough, hide trivial rules

- Two signals: give the main result in at least two ways (a change of colour plus a label; a sound plus a tick), so one missed channel does not hide it.
- Just enough: match the size of the feedback to the weight of the action. A like gets a small change; sending a payment gets a clear statement with an amount.
- Hide trivial rules: do not announce every rule that was applied. If a space was trimmed, say nothing. If a number was rounded in a way the person cares about, say so.

| Action weight | Feedback |
|---|---|
| Trivial, reversible | One small visible change |
| Normal | Change plus a short text, announced to assistive tech |
| Weighty | Persistent statement with detail and a way back |
| Critical | Blocking message that names the consequence |

## 4. When feedback is needed

Always give feedback after:
- a manual trigger (the press registered),
- a system-made change (the product did something on its own),
- reaching an edge (the end of a list, the maximum of a field),
- an action that cannot run (and why),
- a critical process (payment, deletion, upload).

Skip it for actions that are visible in the content itself (typing a letter shows the letter).

## 5. Retry before error; estimate duration; start and end

- Retry before error: when a request fails for a transient reason, retry quietly once or twice (with a short wait) and show an error only if that fails. Show "Trying again" if the delay goes beyond a few seconds.
- Estimate duration: show elapsed progress only if you can be roughly right. If not, show an indeterminate indicator, and after about ten seconds add text such as "Still working".
- Mark start and end: a long process needs a clear start ("Uploading 3 files") and a clear end ("3 files uploaded") as well as the middle. The same for a mode: say when it begins and when it ends.

Workable defaults for response times (not laws):
| Delay | Treatment |
|---|---|
| Under 100 ms | Feels instant. Show the result only |
| 100 ms to 1 s | Show a pressed or busy state on the control |
| 1 s to 10 s | Show a spinner or progress, keep the page usable |
| Over 10 s | Show progress with a time estimate or steps, allow cancel, allow leaving |

## 6. Six kinds of message; faces; non-text channels

Pick the kind first, then write.

| Kind | Purpose | Example |
|---|---|---|
| Confirmation | The thing happened | "Draft saved" |
| Progress | It is happening | "Uploading 2 of 5" |
| Instruction | Do this next | "Check your email for the code" |
| Warning | Something may go wrong | "This name is long and may be cut off" |
| Error | It did not work, here is the fix | "The code has expired. Send a new one" |
| Empty or neutral | Nothing to show | "No saved searches yet" |

Faces: a face or character (an avatar, a mascot) can express states quickly, but only if it changes with state and does not cover content. Do not make a face the only carrier of the state, and avoid faces for serious moments.

Non-text channels: colour, icon, shape, motion, sound, vibration, light on a device. Rule: use at least one non-text channel for a fast glance, and keep text for the details. Do not use colour alone.

## 7. No arbitrary choices; errors teach

Feedback should be derivable from the rule, not invented. If you cannot explain why a message appears, remove it. The same state always has the same message and the same look.

Errors should teach: state what went wrong, why in plain words, and what to do, in that order, and keep it to two lines. A person who reads an error should know how to avoid it next time.

## 8. The least feedback; overlooked elements

The least feedback is the smallest that makes the state known: a pressed state, a tick, a colour change. Start there and add only what a test shows missing.

Overlooked elements that carry feedback: the cursor shape, the focus ring, the page title, the tab icon, the app badge, the button label itself (Save becomes Saving then Saved), the scroll position, the window title for a long task. Check each for the interaction under design.

## 9. Personality

- Veneer: personality as a thin coat. A cute error message on top of a real problem annoys. Keep tone consistent with how serious the moment is.
- Uncanny: copy that imitates human warmth too closely (claiming feelings, pretending to be a person) puts people off. Be friendly, not a fake friend.
- Tone-deaf: a cheerful message at a bad moment (a celebration for a failed payment, "Oops!" for lost data). Check the mood of the moment before choosing the voice.
- Openness about data: when the product uses personal data to act, say so in the feedback ("Suggested because you were here yesterday"), and give a way to turn it off.

Rule: personality lives in moments of success, waiting, and emptiness, not in errors and safety.

## 10. Defaults for system events; redundancy; frequent means quiet

- Default: for any system-initiated change, the default feedback is a quiet visible change in place.
- Only actionable: raise a notice (toast, banner, sound) for system events only if the person can or must act on it. "Backup done" is not actionable. "Backup failed, tap to retry" is.
- Redundancy: for critical states use two channels (visual and sound, or visual and haptic).
- Frequent means quiet: the more often something happens, the smaller its feedback. Typing, scrolling and liking get nearly none; a completed purchase gets more.

## 11. Motion: five qualities and purposes

Motion should be fast, smooth, natural, simple and purposeful.

| Quality | Meaning | Workable value |
|---|---|---|
| Fast | Does not make people wait | 120 to 250 ms for small changes; up to 400 ms for large |
| Smooth | No jank, no jumps | Animate transform and opacity only |
| Natural | Starts and stops like a physical thing | Ease-out when things enter, ease-in when they leave |
| Simple | One idea per motion | One property group per effect |
| Purposeful | Has a job | Show change, show origin, direct attention, confirm |

Purposes of motion: show where a thing came from or went, show that a state changed, hold attention on a change, link cause and effect, express character. If a motion has none, delete it.

## 12. Model the mechanism; halve the timing; edge cue

- Model the mechanism: a switch slides across its track; a drawer slides from the edge it lives on; a deleted row collapses so neighbours close the gap. The motion should explain the cause.
- Halve the timing: when a prototype feels slow, cut every duration in half and test again. Most first guesses are too long. Keep the shorter version unless it becomes unreadable.
- Edge cue: when the person reaches the end of a list or range, show a small bounce, a tint at the edge, or a count, so a stop is never mistaken for a freeze.

Reduced motion: with `prefers-reduced-motion: reduce`, replace movement with a quick fade or an immediate state change. State must still be visible.

## 13. Wording

- Accurate: say exactly what happened. "Saved to this device" differs from "Saved".
- No "error" or "warning" as the headline word: say what is wrong.
- No "you" and "I" where a plain statement works: "Password needs 8 characters" over "You must enter..." or "I need...".
- Words, not lines: write in sentences a person could say aloud, not code-like strings or ellipsis lines.
- Fix beside: put the correction control next to the message (a "Try again" button on the failed row).

## 14. Sound: foghorn test, emphasis versus alert, audio plus visual, context, non-use cases

- Foghorn test: ask whether the sound would be acceptable if it played at full volume at the worst moment (a quiet room, a meeting, a late night). If not, make it quieter, shorter or optional.
- Emphasis versus alert: emphasis sound reinforces something already seen (a soft click on send). An alert sound brings the person to something they are not looking at (an incoming call). Do not use an alert sound as emphasis.
- Audio plus visual: sound is never the only carrier. A person may be deaf, muted or in a loud place.
- Context: where is the device and what is the person doing? A sound in a car differs from one in an office.
- Non-use cases: write who must never hear it (a sleeping partner, a person in a meeting). Offer silent, and respect the system mute and focus modes.

## 15. Sound design values

Workable defaults:
| Item | Value |
|---|---|
| Duration of a confirmation sound | Under 1 second |
| Familiar sounds | Use common meanings (a chime for success, a low tone for failure) |
| Single pitch | For small confirmations |
| Short melody | Two to four pitches for a brand signature |
| Uniqueness | The signature should be distinct from the platform's own |
| Volume | Follow the system volume; never override it |
| Loops | Never loop an alert indefinitely |

Test sounds by playing them in a row ten times. If they irritate, they are too long or too frequent.

## 16. Voice output

- Brief: a spoken reply is a short sentence, not a screen read aloud.
- Yes or no first: begin with the answer, then the detail.
- Action last: put what the person must do at the end, because the last words are the best remembered.
- Recorded versus synthesised: recorded voice for fixed, frequent phrases (the brand voice); synthesised for variable content (names, numbers). Do not mix voices within one sentence if you can avoid it.

## 17. Haptics: sensitivity, levels, uses

- Sensitivity: skin on a hand differs from skin on a wrist; vibration reaches different people differently. Offer an intensity setting.
- Levels: three or four distinct levels are about what people can tell apart: none or tick, light, medium, strong. More levels cannot be told apart.
- Three uses:
  1. Confirmation: a light tap when something registers.
  2. Alert: a stronger pattern for something to notice.
  3. Friction: a sense of resistance or detent, such as ticks while turning a dial or a bump at a boundary.

## 18. Haptics: context, duration, intensity, repetition

| Factor | Rule |
|---|---|
| Context | Do not buzz where it is socially or physically wrong; respect silent mode |
| Duration | Keep it to 10 to 50 ms for a tick, up to about 200 ms for a pattern (workable defaults) |
| Intensity | Light by default; strong only for alerts |
| Repetition | Never more than a few repeats; do not buzz for every keystroke |

Web has little haptic support. `navigator.vibrate(10)` works on some Android browsers and is absent on iOS Safari. Treat it as an enhancement and keep the visible state change as the real feedback.

## 19. Purposes; standby; undo shows state

- Engagement: keep a long process alive with small changes.
- Status: say what the system is doing now, including when it is waiting (standby). A device in standby should show a quiet indicator, not a blank face.
- Error prevention: show a boundary before it is crossed.
- Brand: sound, motion and wording that belong only to you.
- Undo shows state: an undo link after an action tells the person two things at once, that it happened and that it can be reversed. Prefer "Archived. Undo" over a confirmation dialog.

## 20. Small irritations and completion moments

Small irritations: an annoyance that is trivial once becomes serious when repeated all day (a field that loses focus, a tap that needs two tries). Hunt them by using the flow fifty times in a row and writing down every moment you flinch.

Completion moments: when a person finishes a body of work (an empty queue, a cleared list, a completed set), a short note of acknowledgement lands well. Keep it small, tied to the real achievement, and do not repeat it so often that it becomes noise. Offer the next step beside it.

## 21. Code: a feedback kit

A reusable status announcer and a pressed-state button.

```html
<button class="btn" id="save" type="button">Save</button>
<p id="status" role="status" aria-live="polite" class="sr-only"></p>
<style>
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .btn { min-height: 44px; min-width: 44px; padding: 0 16px; border-radius: 10px; border: 1px solid #1d4ed8;
         background: #2563eb; color: #fff; font: 600 16px system-ui; transition: transform 120ms ease-out, background 120ms; }
  .btn:active { transform: scale(0.97); }
  .btn:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  .btn[aria-busy="true"] { background: #64748b; border-color: #475569; cursor: progress; }
  @media (prefers-reduced-motion: reduce) { .btn { transition: none; } .btn:active { transform: none; } }
</style>
<script>
  const btn = document.getElementById('save');
  const status = document.getElementById('status');
  const say = (t) => { status.textContent = ''; setTimeout(() => { status.textContent = t; }, 50); };
  btn.addEventListener('click', async () => {
    if (btn.getAttribute('aria-busy') === 'true') return;
    btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Saving';
    await new Promise(r => setTimeout(r, 700));
    btn.removeAttribute('aria-busy'); btn.textContent = 'Saved';
    say('Draft saved');
    setTimeout(() => { btn.textContent = 'Save'; }, 2000);
  });
</script>
```

A short sound with the Web Audio API, started only after a user gesture, with a single quiet pitch:

```js
let ctx;
function blip(freq = 880, ms = 80) {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.value = freq; g.gain.value = 0.05;
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + ms / 1000);
}
```

SwiftUI haptic for a confirmation:

```swift
import SwiftUI
struct DoneButton: View {
    @State private var done = false
    var body: some View {
        Button(done ? "Done" : "Mark done") { done.toggle() }
            .frame(minWidth: 44, minHeight: 44)
            .sensoryFeedback(.success, trigger: done)
    }
}
```

## 22. Feedback review checklist

- Within 100 ms the control shows it was pressed.
- The result is shown in at least two channels, and one is not colour alone.
- The state change is announced to assistive technology.
- The same action gives the same feedback every time.
- Long actions show start, progress or "still working", and end.
- Messages say what, why, and the fix.
- Sound passes the foghorn test and has a silent path.
- Motion has a purpose, is under 400 ms, and respects reduced motion.
- The tone fits the mood of the moment.
