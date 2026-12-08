# Feedback, state display, and modes

Contents
1. What feedback must do
2. Timing scale
3. The four feedback qualities
4. Choosing the channel
5. Prioritising signals
6. Too much and too little
7. State display rules
8. Sound, haptics, motion as feedback
9. Mode errors
10. Showing mode
11. Decision tables
12. Before and after examples

## 1. What feedback must do

Feedback closes the gap of evaluation. After any action the person asks three things: did it register, what is happening, what is the result. Each needs an answer on screen.

Feedback is also information. A good result display lets the person judge whether the goal was met (the last stage of action), not merely that something occurred.

## 2. Timing scale

These are workable defaults. Measure on a slow device and a slow network, since fast hardware hides gaps.

| Elapsed | What the person perceives | Required response |
|---|---|---|
| 0 to 100 ms | Instant, caused by their action | Pressed style, toggle moves, optimistic update |
| 100 ms to 1 s | Noticeable delay, flow intact | Pressed or busy style on the control. No separate spinner needed |
| 1 to 10 s | Waiting, attention drifts | Spinner or skeleton, plus a label of what is happening |
| Over 10 s | Attention lost, may leave | Determinate progress, estimate, a cancel, the ability to leave and be notified |
| Over about 1 minute | A background job | Move to background, notify on finish, keep the job in a visible list |

Delays that are too short to read cause flicker. If a spinner would show for under about 300 ms, delay showing it 200 to 300 ms, and once shown keep it visible for at least 400 to 500 ms. Brief flashes of loading read as glitches.

Instant results can feel untrustworthy when the person expects work (a payment, a security check). A short deliberate beat with a visible step can build trust. Use rarely and only where it is truthful.

## 3. The four feedback qualities

1. Immediate. The first signal comes within 100 ms. Even "Saving..." at once beats a perfect message at 3 s.
2. Informative. It says what happened in the person's terms: "Invoice 104 sent to `ana@acme.com`", not "Success". Include the object, the effect, and where to find it.
3. Proportionate (not excessive). Small action, small signal. A like needs a counter change. A checkout needs a full confirmation page. Repeated routine acknowledgements teach people to ignore feedback.
4. Prioritised. When many things happen, show the one that needs attention first. Errors that block, then warnings that need a decision, then info. Collapse or queue the rest.

Planned feedback also covers the person who is not looking. A change out of view (a background save, a remote update) needs a persistent indicator at a stable place, plus an announcement for assistive tech (`role="status"` for polite, `role="alert"` for urgent).

## 4. Choosing the channel

| Situation | Best channel | Avoid |
|---|---|---|
| Field accepted or rejected | Inline text and icon at the field | Toast far away |
| Action on one row | Highlight or change in the row, brief inline text | Page-wide banner |
| Save in an editor | Persistent status text near the title: "Saving...", "Saved 2 s ago" | A toast per keystroke save |
| Background completion while the person is elsewhere | Notification badge plus an entry in an activity list | A toast that vanishes unseen |
| Reversible destructive action | Toast with Undo that stays 8 to 10 s | Blocking dialog |
| Irreversible, high-cost action | Modal confirmation, then a result page or banner that stays | Auto-dismissing toast |
| Blocking error | Inline plus summary at the top, focus moved | Toast only |
| Page-level warning (offline, read-only) | Persistent banner while true | A one-time toast |
| Long job | Progress area with state and cancel | A modal that blocks everything |

Toast rules:
- Auto-dismiss only for confirmations that need no decision. Keep them at least 4 s and give extra time for long text (a workable default: 1 s per 4 words plus 3 s). Pause the timer on hover and focus.
- Errors and anything with an action do not auto-dismiss, or stay at least 10 s and remain in a log.
- One toast at a time per kind. Replace and merge duplicates ("3 items deleted").
- Never put the only copy of important information in a toast.
- Announce with `role="status"`. Do not steal focus.

## 5. Prioritising signals

Rank for any screen, then render rank 1 loudest:
1. Data loss, security, payment or blocking failure.
2. A decision is pending that blocks progress.
3. A recoverable failure or warning.
4. Success of a significant action.
5. Success of a minor action.
6. Passive information.

Rules:
- Only one rank 1 or 2 element competes for attention at a time. If two exist, show the one that causes the other first.
- Style tells rank: banner and icon and colour and words for ranks 1 to 3, quiet inline text for 4 and 5.
- A product that uses alert styling for rank 5 trains people to ignore alerts. Count how many red or yellow elements show on a normal screen. Aim for none in a healthy state.
- Do not use an alarm sound or red for something recoverable.
- Make a quiet success not look like an error: no red, no warning icon.

## 6. Too much and too little

Too little: spinner with no words, a silent save, a button that does nothing visible, a form that reloads to the same page.
Too much: a toast for every keystroke, a modal "Saved!" that needs a click, sounds on every tap, a progress message that updates ten times a second.

Calibration questions:
- Would the person doubt the action worked without this signal? If not, shrink or drop it.
- Would the person be hurt if they missed it? If yes, make it persistent and prominent.
- Does it need a click to dismiss? If yes, it must be because a decision is needed.

## 7. State display rules

Show state in the control itself, in text, and keep it stable.

- Keep function and decoration visibly apart. Anything that moves, changes or can be pressed looks different from a purely decorative element (no ornament styled like a button, no decorative motion that resembles a state change). A person must be able to tell at a glance which parts report state and which are only looks.
- Every stateful control shows: current value, whether it is changeable, whether it is busy. Example: a toggle shows On or Off in text and shape; a select shows its current value; a tab shows selected with weight or an underline plus `aria-selected`.
- Save state: three states are enough for editors. "Saving...", "Saved" (with a time if useful), "Not saved. Retry". Place at a fixed spot, not a moving toast. Show "Unsaved changes" at once on first edit when saving is manual.
- Selection state: count selected items ("3 selected") in a bar that appears at the top of the list, with the bulk actions inside it.
- Permission state: if the person cannot do something, show it as disabled with the reason ("Only admins can change billing"), not as absent, unless showing it leaks something.
- Sync and offline: a persistent indicator ("Offline. Changes are saved on this device and will sync"). Never let the person believe an offline write reached the server.
- Locked state: who locked it, since when, how to get it unlocked.
- Empty state: say why it is empty and what to do ("No invoices yet. Create your first invoice"). An empty list with no text looks like a failed load.
- Loading state: use skeleton blocks shaped like the content for lists and cards. Use a spinner for a single action. Never block the whole page for one region.
- Error state: stays on screen until fixed or dismissed, with retry. Distinguish "could not load" from "nothing here".
- Stale state: if data may be old, show "Updated 14 min ago" with refresh.
- Progress: show step "2 of 4" plus the name of the current step. Do not show a fake smooth bar for unknown time. Use indeterminate for unknown duration and switch to determinate as soon as you know.

State legibility checks:
- Cover the colour (greyscale). Is each state still distinct?
- Read the screen aloud (screen reader). Is each state announced?
- Take a screenshot with no cursor. Can someone tell the state with no hover?

## 8. Sound, haptics, motion as feedback

- Motion: a change that moves from A to B (an item sliding to a list, a row fading out) tells the person where the result went. Keep it 150 to 300 ms, and respect `prefers-reduced-motion` by swapping movement for a fade or none. Details in interaction-details.
- Haptics (mobile): a short tick for toggles and selection, a distinct pattern for success and for error. Do not use haptics as the only signal.
- Sound: off by default for routine actions. Use only for events the person asked to be told about, and give a mute.
- Always pair non-visual feedback with a visual signal, and a visual one with text for screen readers.

## 9. Mode errors

A mode error occurs when the same action has different effects in different states, and the person acts as if in the other state. It is a slip caused by a hidden or forgotten state.

Typical web and app modes: edit versus view, tool selection in a canvas, caps lock, insert versus overwrite, filtered versus unfiltered view (a "missing" record that is filtered out), selection scope (applies to all versus selected), draft versus live, test versus production, one workspace versus another, impersonation, bulk mode, offline mode.

The costliest ones are "where am I acting": the wrong environment, workspace, account or tenant. Examples of harm: deleting in production when you meant staging, sending as the wrong account, a filter hiding 80 percent of records so a total looks wrong.

## 10. Showing mode

Remove, make visible, or make temporary, in that order.

1. Remove the mode. Make the action mean one thing. Edit in place instead of an Edit mode when the content is small. Auto-detect the object type.
2. Make it visible at the point of action:
   - Label the mode in the control ("Editing draft", "Filter: Overdue (14)").
   - Change the cursor and a band or border colour of the canvas for tool modes.
   - Show the environment in a persistent coloured header: a red bar with "PRODUCTION" is a workable pattern; keep it present on every screen of that environment.
   - Show filter chips with a count and a one-click clear above the results.
   - Show "Acting as admin" or "Viewing as Ana" in a banner that cannot be hidden.
3. Make it temporary (quasi-mode): the mode lasts only while a key or button is held (hold Space to pan, hold Shift to constrain). The body state keeps the person aware, and release returns to normal. Prefer this to a toggled mode for brief changes.
4. Make exits easy and predictable: `Esc` leaves the mode, a clearly labelled "Done", and an automatic exit after the action completes (a tool reverts to select after one use unless pinned).
5. Add a guard for risky mode crossings: moving from staging to production on a destructive action asks for the environment name.
6. Keep the same control, in the same place, meaning the same thing across modes. If you must change its job, change its label and style visibly.

Mode indicator quality test: a person who looks away for 10 minutes and returns must see the mode within one second without moving the pointer.

## 11. Decision tables

Which wait indicator:
| Duration known? | Expected time | Use |
|---|---|---|
| No | Under 1 s | Busy state on the control only |
| No | 1 to 10 s | Spinner or skeleton plus a label |
| Yes | 1 to 10 s | Determinate bar or step count |
| Yes | Over 10 s | Determinate bar, time estimate, cancel, notify on finish |
| Any | Over 1 min | Background job in a list, notify on finish |

When to use optimistic updates:
| Condition | Optimistic? |
|---|---|
| Action fails rarely, is cheap to revert (like, reorder, rename) | Yes, with rollback and an error note |
| Action involves money, external messages, or is irreversible | No, wait for the server and show busy |
| Action depends on another user's concurrent state | No, or merge with conflict handling |

Rollback rule: on failure, return the UI to the real state, say what failed, and keep the person's input available to retry.

## 12. Before and after examples

No feedback on save.
```html
<!-- Before -->
<button id="save">Save</button>
```
```html
<!-- After: busy state, one status region, error path that keeps input -->
<button id="save" type="button">Save changes</button>
<span id="save-state" role="status" aria-live="polite">All changes saved</span>
<script>
const btn = document.getElementById('save'), out = document.getElementById('save-state');
btn.addEventListener('click', async () => {
  if (btn.getAttribute('aria-busy') === 'true') return;      // block repeat
  btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
  out.textContent = 'Saving...';
  try { await saveToServer(); out.textContent = 'Saved just now'; }
  catch (e) { out.textContent = 'Not saved. Check your connection, then select Save changes again.'; }
  finally { btn.disabled = false; btn.removeAttribute('aria-busy'); }
});
</script>
```

Toast that disappears with the only copy of an error.
Before: toast "Import failed" for 3 s.
After: persistent inline panel on the import page: "Import failed: row 42 has no email. 41 rows were imported. Download the failed rows, fix them, then import again", with a "Download failed rows" button.

Mode shown.
Before: a canvas where the same click selects or draws depending on a tool that is shown only by a small highlighted icon.
After: toolbar button with label and pressed state, cursor changes to crosshair, status line says "Draw rectangle. Esc to stop", tool returns to Select after one shape unless double-clicked to lock.

Environment mode.
```css
body[data-env="production"] .env-bar { background:#b3261e; color:#fff; padding:4px 16px; font-weight:600; }
body[data-env="staging"]    .env-bar { background:#e0a100; color:#000; }
```
```html
<div class="env-bar">PRODUCTION. Changes affect live customers.</div>
```

SwiftUI progress with a state that always shows.
```swift
enum SaveState { case saved, saving, failed(String) }
Text(label(for: state)).accessibilityAddTraits(.updatesFrequently)
```
Pair the status text with a retry button in the failed state and keep the typed content in the model.
