# Patterns: forms, destructive actions, state display, async operations, settings

Contents
1. Forms
2. Destructive actions
3. State display
4. Async operations
5. Settings
6. Pattern checklists

Each pattern gives the rule set, then a working example. Rules refer to the reasoning in the other reference files.

## 1. Forms

### Structure
- One column. One question per row. Labels above fields, always visible.
- Group related fields under a heading. Order fields as the person would answer.
- Ask only for what you need now. Each field costs completion. Delay the rest to a later moment.
- Mark the minority: if most fields are required, mark optional ones "(optional)". If most are optional, mark required ones.
- Put the primary action at the end of the form, aligned with the fields, labelled by result ("Create account", "Send invoice"). Secondary action (Cancel) is a text button or outline, placed so it is not mistaken for the primary.
- Show a hint under the field, before the error, for any non-obvious rule. A hint stays; an error replaces it or appears with it.
- Put the format example beside the field, not inside it as a placeholder only.

### Input behaviour
- Right type, right keyboard: `type`, `inputmode`, `autocomplete`, `enterkeyhint`.
- Accept varied input and normalise (spaces, dashes, case, whitespace). Show the interpretation.
- Never block paste. Never clear on error. Never reset on back.
- Prefill from known context, labelled as such, and let it be edited.
- Use a field size that hints at the expected length.
- Use `autocomplete` tokens so browsers fill (`name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code`).
- Use steps only when the form is long (more than about 7 fields or distinct stages). Show "Step 2 of 4" and names. Allow back without loss.

### Validation and submission
- Validate on blur (not while typing for format), on input after the first error, and at submit.
- On a failed submit: keep values, show a summary at the top with links, show inline messages, focus the first invalid field.
- Prevent double submit: set the button busy and disabled, show "Creating...", keep `aria-busy`.
- Use an idempotency key on the request.
- After success: show a clear result and what happens next, move focus to it, and reset only what should reset.
- Leaving a dirty form: autosave a draft, or lock-in with save, discard, stay.
- Handle server errors: map to fields, show a general message for others, keep input.

### Working example
```html
<form id="signup" novalidate>
  <h2>Create your account</h2>
  <div id="summary" role="alert" tabindex="-1" hidden></div>

  <div class="field">
    <label for="email">Work email</label>
    <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-h">
    <p id="email-h" class="hint">We send your sign-in link here.</p>
    <p id="email-e" class="err" hidden></p>
  </div>

  <div class="field">
    <label for="pw">Password</label>
    <input id="pw" name="pw" type="password" autocomplete="new-password" minlength="12" required aria-describedby="pw-h">
    <button type="button" id="show" aria-pressed="false">Show</button>
    <p id="pw-h" class="hint">12 or more characters. Spaces are fine.</p>
    <p id="pw-e" class="err" hidden></p>
  </div>

  <button type="submit" id="go">Create account</button>
</form>
<script>
const msgs = {
  email: v => !v ? 'Enter your work email.' : !/^\S+@\S+\.\S+$/.test(v) ? 'Email needs an @ and a domain. Example: ana@acme.com.' : '',
  pw:    v => v.length < 12 ? 'Use 12 or more characters. You have ' + v.length + '.' : ''
};
function check(id){ const f = document.getElementById(id), e = document.getElementById(id+'-e');
  const m = msgs[id](f.value.trim()); e.textContent = m; e.hidden = !m;
  f.setAttribute('aria-invalid', String(!!m));
  f.setAttribute('aria-describedby', (m ? id+'-e ' : '') + id + '-h'); return m; }
['email','pw'].forEach(id => {
  const f = document.getElementById(id);
  f.addEventListener('blur', () => check(id));
  f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(id); });
});
signup.addEventListener('submit', async ev => {
  ev.preventDefault();
  const bad = ['email','pw'].filter(id => check(id));
  if (bad.length) { summary.hidden = false;
    summary.innerHTML = bad.length + ' to fix: ' + bad.map(id => '<a href="#'+id+'">'+id+'</a>').join(', ');
    document.getElementById(bad[0]).focus(); return; }
  go.disabled = true; go.textContent = 'Creating...';
  try { await createAccount(new FormData(signup)); } 
  catch { summary.hidden = false; summary.textContent = 'We could not create the account. Your details are kept. Try again.'; summary.focus(); }
  finally { go.disabled = false; go.textContent = 'Create account'; }
});
</script>
```

### Common form faults and fixes
| Fault | Fix |
|---|---|
| Placeholder as label | Visible label, placeholder as an example only |
| Error far from the field | Inline message plus summary |
| Form clears on error | Keep values |
| Submit button disabled with no reason | Enable, validate on press, or show remaining count |
| Strict phone or card format | Normalise |
| Multi-column layout skipping order | One column |
| Required marks by colour only | Text "(required)" |
| CAPTCHA before any value | Defer, or use invisible checks |
| Dropdown for 3 options | Radios or segmented |
| Date typed in three boxes | Date input with a text alternative |

## 2. Destructive actions

### Classify first
1. Reversible and cheap (archive, remove from list): act at once, show Undo.
2. Reversible with effort (restore from trash): act at once, say where it went ("Moved to Trash. Kept for 30 days").
3. Irreversible, low scope (delete one comment): specific confirmation.
4. Irreversible, high scope (delete a project, account, all data, bulk delete): typed confirmation or cooling-off, plus notice by email.
5. External effect (send, charge, publish, post): feedforward and undo-send window if possible, else a specific confirmation.

### Placement and style
- Keep destructive actions out of the primary path. Put them in an overflow menu, a "Danger zone" section at the bottom of settings, or a detail screen.
- Use the danger style (red or the platform destructive role) with a verb and an object: "Delete project".
- Space it from common actions (32 px or more is a workable default on desktop, more on touch targets).
- Never place a destructive button as the submit of an otherwise harmless form.
- Do not use the same icon for different destructive meanings (remove versus delete).

### Bulk
- Show the count and the examples: "Delete 37 invoices (Inv-101, Inv-102, and 35 more)".
- Show a preview list with the option to deselect.
- Cap the action unless the person confirms a higher count.
- Provide batch undo. Do the work as a job with progress if it is large.
- Warn about selection across pages ("Selected all 1,204, not only the 25 shown").

### Working example (soft delete with undo)
```js
async function removeInvoice(row) {
  row.hidden = true;                                   // optimistic
  const { ok } = await api.softDelete(row.dataset.id);
  if (!ok) { row.hidden = false; return toastError('Could not delete invoice ' + row.dataset.num + '. It is still in your list.'); }
  toast(`Invoice ${row.dataset.num} deleted.`, { action: 'Undo', timeout: 10000,
    onAction: async () => { await api.restore(row.dataset.id); row.hidden = false; announce('Invoice restored'); } });
}
```

### Working example (danger zone)
```html
<section aria-labelledby="dz">
  <h2 id="dz">Danger zone</h2>
  <div class="dz-row">
    <div><strong>Delete this project</strong>
      <p>Deletes 48 pages and 213 images. Members lose access at once. Recoverable for 14 days by an owner.</p></div>
    <button class="danger">Delete project...</button>
  </div>
</section>
```
The ellipsis signals that a further step follows.

### Cooling-off copy
"Your account will be deleted on 20 Dec 2026. Until then you can cancel from Settings or by pressing the link in the email we sent."

## 3. State display

### Principles
- Every stateful element shows its current state without interaction.
- A state is conveyed in at least two ways (text plus shape or icon, not colour alone).
- State changes are visible at the place of the cause and at the place of the object.
- Absent data has an explicit state: empty, loading, error, restricted, offline.

### State inventory for a component
List and design each:
| State | Meaning | Show |
|---|---|---|
| Default | Ready | Normal |
| Hover, focus, pressed | Interaction | Colour or ring; focus ring always visible |
| Selected | Chosen | Fill plus check or border |
| Disabled | Not available | Dimmed plus reason |
| Busy | Working | Spinner or busy label, controls blocked |
| Success | Done | Message, change in the item |
| Error | Failed | Message, retry, input kept |
| Empty | No data | Explanation and a first action |
| Partial | Some worked | Counts and the failures |
| Stale | Possibly old | Time and refresh |
| Locked | Others hold it | Who, since when, how to release |
| Offline | No connection | Banner, what still works, queued changes |
| Readonly | Visible but fixed | Style without false enabled look; reason |

### Status badges
- Use a small fixed vocabulary: Draft, Scheduled, Live, Paused, Failed, Archived. Define each in the glossary.
- Badge text is the main signal. Colour supports it.
- The badge shows the state, and the main action offers the next state ("Publish" on a Draft). Do not show a button named after the current state.
- Where a state has a cause, show it on demand: "Failed: card declined. Update card".

### Working example (toggle with state)
```html
<div class="setting">
  <label id="l" for="t">Weekly summary email</label>
  <button id="t" role="switch" aria-checked="false" aria-labelledby="l s">
    <span class="knob"></span>
  </button>
  <span id="s" aria-live="polite">Off</span>
  <p>Sent on Mondays at 9:00 your time. Takes effect now.</p>
</div>
```
```js
t.addEventListener('click', async () => {
  const next = t.getAttribute('aria-checked') !== 'true';
  t.setAttribute('aria-checked', String(next)); s.textContent = next ? 'On' : 'Off';
  try { await api.set('weekly', next); }
  catch { t.setAttribute('aria-checked', String(!next)); s.textContent = next ? 'Off' : 'On';
          s.textContent += '. Could not save. Try again.'; }
});
```

### Empty state template
Heading: what this place is for. Line: why it is empty. Button: the first action. Example: "No invoices yet. Invoices you create show up here. Create invoice".
For a filtered empty list: "No invoices match 'overdue' and 'Acme'. Clear filters".

### Loading placeholders
- Skeleton shaped like the content for lists and cards.
- Reserve space to avoid layout shift.
- Keep skeletons from flashing for loads under about 300 ms.
- Replace each region on its own as data arrives.

## 4. Async operations

### State machine
Model every async action with explicit states: idle, pending, success, error, and where useful: partial, cancelled, timed-out. Each state has a visible form and defined transitions. Illegal transitions (pending to pending) are blocked.

```
idle --press--> pending --ok--> success --(timeout or next action)--> idle
                   |--fail--> error --retry--> pending
                   |--cancel--> cancelled --> idle
```

### Rules
1. Respond at once (see timings in references/feedback-state-and-modes.md).
2. Block repeat triggers while pending. Keep the control focusable (use `aria-busy` and ignore repeat), or disable it and keep the label saying what is happening.
3. Idempotency: the request carries a key so a retry cannot duplicate.
4. Optimistic updates only for cheap reversible actions, with a rollback path and an error note.
5. Progress: indeterminate under 10 s, determinate beyond, with a stage name and estimate.
6. Cancel for anything over 10 s. Say what cancel does ("Stops the import. 1,200 rows already added stay").
7. Allow leaving: long jobs run in the background and notify at the end.
8. Timeouts: set one. On timeout say what is unknown ("We do not know if the payment went through. Check Billing before trying again") and give a way to verify.
9. Errors: keep input, say what happened, offer retry, offer support with a reference.
10. Race conditions: ignore stale responses (compare a request id), disable the control that triggers a race, or queue.
11. Concurrency: use version numbers, show conflicts, never overwrite silently.
12. Offline: queue changes, mark them as pending sync, sync on reconnect, and show the result.
13. After success: say what happened, focus the result, and offer the next step.
14. Do not use a fake progress bar.

### Working example (stateful button)
```js
const states = { idle:'Send invoice', pending:'Sending...', success:'Sent', error:'Retry sending' };
let state = 'idle';
function set(s){ state = s; btn.textContent = states[s]; btn.setAttribute('aria-busy', String(s==='pending')); }
btn.addEventListener('click', async () => {
  if (state === 'pending') return;
  set('pending');
  try { await api.send(invoiceId, { idempotencyKey }); set('success'); status.textContent = 'Invoice sent to ana@acme.com'; }
  catch { set('error'); status.textContent = 'Could not send. Your invoice is saved as a draft. Retry.'; }
});
```

### Long job panel copy
"Importing 12,400 rows. Step 2 of 3: checking emails. About 40 seconds left. You can leave this page. We will email you when it finishes. [Cancel import]"

### SwiftUI
```swift
enum Phase { case idle, working, done, failed(String) }
@State private var phase: Phase = .idle
Button(action: send) { Text(label) }
    .disabled(phase.isWorking)
```
Keep the label tied to the phase and keep typed state in the model so failure never clears it.

## 5. Settings

### Rules
- Settings are decisions you push to the person. Cut them first: choose a good default, adapt to context, or infer. Add a setting only when people differ and no default is right for most.
- Group by what the person wants to do ("Notifications", "Billing", "Team"), not by implementation.
- Put the most used at the top. Hide rarely used items under "Advanced" with a visible, labelled disclosure.
- Each setting: label (what it controls), current value, one-line effect (what happens when on, in plain words), and scope (just me, everyone in the project).
- Apply immediately and show the saved state, or use a single Save for a section. Be consistent in a section, and say which.
- Use switches only for immediate effect. Use checkboxes where a Save applies.
- Make the effect testable: "Send a test email", a live preview.
- Provide "Reset to defaults" at the group level, with undo.
- Show where a value comes from when inherited: "Using the workspace default (30 days). Change for this project".
- Search across settings when there are more than about 25.
- Show impact before a change that affects others: "This will change access for 14 members".
- Dangerous settings go in a separate, clearly marked region and use the destructive rules.
- Do not make a setting the fix for a design disagreement.
- Keep names stable and consistent with the UI terms. Keep a setting's label equal to the state it describes ("Show completed tasks", on or off).
- Avoid double negatives ("Do not disable notifications").
- Use a plain default: the safest, most privacy-preserving, least surprising.

### Settings page skeleton
```html
<section aria-labelledby="notif">
  <h2 id="notif">Notifications</h2>
  <p class="scope">Applies to you only.</p>
  <div class="setting">
    <label for="n1">Comment replies</label>
    <select id="n1">
      <option>Email and in app</option><option selected>In app only</option><option>Off</option>
    </select>
    <p class="effect">Choose where you hear about replies to your comments.</p>
    <span class="saved" role="status"></span>
  </div>
</section>
```

### Setting review table
| Question | If no |
|---|---|
| Do people truly differ on this? | Pick a default and remove the setting |
| Can we detect the right value? | Auto-detect and offer an override |
| Does the label say what changes? | Rewrite as the effect |
| Is the default safe? | Change it |
| Is the scope clear? | Add scope line |
| Can it be reversed? | Add undo or reset |
| Does it affect others? | Show impact and log |

## 6. Pattern checklists

Form: labels visible; types and attributes set; hints before errors; errors inline plus summary; values kept; focus moves; double submit blocked; leaving guarded; success explained.
Destructive: class chosen; apart from common actions; verb and object label; undo or specific confirmation; bulk counts; recovery path stated; log written.
State display: state shown in two ways; all states inventoried; empty, loading, error designed; reasons for disabled shown.
Async: state machine written; busy blocks repeats; idempotent; progress and cancel by duration; timeout copy written; stale responses ignored; offline handled.
Settings: default chosen; scope and effect line; immediate or save stated; reset available; advanced collapsed; impact shown.
