# Designing for error: undo, confirmations, checks, messages, layers

Contents
1. Principles
2. Undo and reversibility
3. Confirmations: why most fail and how to make one work
4. Sensibility checks
5. Making errors visible
6. Error messages as help
7. Validation timing
8. Layered defence (Swiss cheese)
9. Checklists
10. Interruptions
11. When things go wrong: system faults and recovery
12. Not blaming: tone and process
13. Decision tables
14. Before and after examples
15. Resilience, automation, and reporting

## 1. Principles

1. Assume every action can be wrong. Plan the path back before the path forward.
2. Reduce the chance of the error (constraints, spacing, defaults).
3. Make the error visible as soon as it happens.
4. Make it reversible, cheaply.
5. Make recovery obvious, with the person's work preserved.
6. Layer several weak safeguards so that a gap in one is covered by another.
7. Treat repeated errors as design input.

Treat errors as part of the normal flow of the task, not an exception. Design the "something went wrong" screens with as much care as the happy path.

## 2. Undo and reversibility

Undo beats confirmation, because it lets the person see the real outcome and decide, instead of guessing in advance.

Forms of reversibility:
| Form | Use when | Details |
|---|---|---|
| Undo toast | One quick destructive action (delete, archive, move) | "Deleted 'Q3 plan'. Undo". Stay 8 to 10 s. Pause on hover and focus. Keyboard reachable. |
| Undo stack (Ctrl or Cmd Z, Shift for redo) | Editors, canvases, tables | Multi-level, survives within a session, covers every state change including bulk |
| Trash or recycle bin | Items with value (files, pages, records) | Keep 30 days by default (a workable default), show days left, allow restore and permanent delete |
| Soft delete with grace period | Account and data deletion | "Scheduled for deletion in 14 days. Cancel" |
| Undo send | Messages, emails, posts | Delay actual send 5 to 30 s with visible countdown |
| Edit after send | Comments, posts, orders | Allow within a window, show "edited" |
| Version history | Documents, configs, pages | Restore a point, diff between versions, name important versions |
| Draft and publish | Public content | Two states, publish is a separate act, with unpublish |
| Dry run and preview | Bulk or irreversible | "Show what will change" before applying |
| Rollback | Deploys, migrations, settings pushes | One action returns to the last good state |
| Cancel in flight | Long operations | Visible Cancel that stops cleanly and says what was done |

Rules:
- Make undo discoverable: a visible Undo control, the keyboard shortcut in the menu, a toast with the action.
- Undo must really undo, including side effects the person can see (a counter, a related item). If a side effect cannot be undone (an email sent), say so before the action.
- Do not make undo expire before a person could reasonably use it. Let a toast stay until the next action or 10 s, whichever is later, for important items.
- Keep undo state through navigation within the app if feasible.
- When an action truly cannot be undone, treat it as a different class and use the confirmation rules in section 3.
- Provide undo for bulk actions as a unit ("Undo 40 deletions").
- For server actions, implement soft delete and a restore endpoint, and mark records with `deleted_at` rather than removing them, until a purge job runs.

## 3. Confirmations: why most fail and how to make one work

Why most confirmations fail:
- They are asked after the person has decided. The decision was already made, so the question feels like noise.
- They are generic ("Are you sure?"), so people answer by habit, not by thought.
- They appear too often, so people click through without reading. Click-through is learned, and then it also fires for the one dangerous case.
- They sit in the same position with the same buttons as every other dialog, so the hand moves automatically.
- They ask the wrong person to validate: the same person who just made the slip, in the same mental state, so a slip repeats ("Yes").
- OK and Cancel do not say what they do. People do not read.
- They block the flow without adding information.

Rules for the confirmation that works:
1. Use it only for actions that are irreversible, costly, or affect others, and that cannot be undone. If undo is possible, use undo.
2. Make it rare. A person should meet one at most a few times a month in normal use. Count them.
3. Name the object and the effect with numbers: "Delete 'Q3 plan' and its 12 comments? This cannot be undone."
4. Label buttons with the verbs: "Delete project" and "Keep project". Never OK, Yes, No, Cancel alone.
5. Style the destructive button in the danger style, but do not make it the default focus. Default focus goes to the safe option.
6. Put the buttons in a position that differs from the normal confirm position of other dialogs only if platform convention allows. On platforms with fixed conventions, follow them.
7. Make the person do something a slip does not do. For catastrophic actions, require typing the object name or a verb ("delete"), a hold of 1 to 2 s, or a second factor.
8. Add feedforward in the dialog: what else is affected, what is kept, whether recovery exists.
9. Let `Esc` and a click outside cancel.
10. After the action, show the result and the recovery path if there is one.
11. Never put a confirmation on a reversible action. It adds friction and trains click-through.
12. Do not ask a question the person can answer only by guessing ("Discard changes?" when they do not know what changed). Show the changes, or save automatically.

Better substitutes for a confirmation:
| Replace | With |
|---|---|
| "Delete this item?" dialog | Delete at once with Undo |
| "Discard changes?" dialog | Autosave drafts or keep the draft with a restore |
| "Send now?" dialog | Undo send delay |
| "Are you sure you want to leave?" | Save state silently, resume later |
| Generic "Proceed?" before a bulk action | Preview of what will change with counts, then Apply |
| Confirm on every settings toggle | Immediate effect with a visible state and undo |

Typed confirmation template:
```html
<dialog aria-labelledby="t" aria-describedby="d">
  <h2 id="t">Delete the project "Acme site"?</h2>
  <p id="d">This deletes 48 pages and 213 images. It cannot be undone.</p>
  <label for="c">Type <strong>Acme site</strong> to confirm</label>
  <input id="c" autocomplete="off">
  <button class="danger" id="go" disabled>Delete project</button>
  <button autofocus>Keep project</button>
</dialog>
<script>
  c.addEventListener('input', () => { go.disabled = c.value.trim() !== 'Acme site'; });
</script>
```
Allow paste in the input, so the check is a prompt to look, not a memory test.

Frequency rule: if the product shows the same confirmation more than a few times a session to one person, change to undo.

## 4. Sensibility checks

A sensibility check compares an entry against what is plausible and asks for a second look when it is not. It catches slips and mistakes that constraints cannot (the value is valid but unlikely).

Examples:
- A quantity of 1000 where the last orders were 1 to 5: "Quantity 1000. Your last orders were 1 to 5. Is this right?"
- A date of birth in 1925 or 2025.
- A payment amount a hundred times the usual.
- Delivery to an address in another country than the billing one.
- A discount over 90 percent.
- A bulk delete affecting more than 20 percent of items.
- A message to all contacts.
- A transfer to a new recipient with a large sum.
- A zero or negative value where positive is expected.
- A name that is all capital letters or contains a digit (a hint, not a block).

Rules:
- Warn, do not block, when the value could be right. Block only when it is impossible.
- Show the evidence ("usual range 1 to 5").
- Keep the thresholds based on data (percentile of this person's history), not a fixed guess.
- Offer "Yes, this is correct" and "Change" with verbs.
- Rate-limit: do not re-ask for the same value in the same session.
- Show units and a read-back: "1000 units, 12,400.00 USD in total".
- Echo high-stakes numbers in words or a different format ("one thousand") when cheap.
- Normalise and show the interpretation: "Read as 03 May 2026".

## 5. Making errors visible

An error that is not seen cannot be corrected. Silent errors are the worst: data lost, a wrong send, a failed save.

Rules:
- Show every failure. Never swallow an error.
- Show it where the person is looking and also in the persistent state (status area, the item itself).
- Stay visible until acknowledged or resolved, if it needs action.
- Mark the affected items: the row that failed, the field that failed, the file that did not upload.
- Move focus to the first problem and tell assistive technology (`aria-invalid`, `aria-describedby`, `role="alert"` for blocking errors).
- Summarise at the top of a long form: "3 problems. 1. Email. 2. Date. 3. Card number", each a link to its field.
- Make partial success explicit: "41 of 42 saved. 1 failed".
- Offer a way to see what happened (a log, an activity feed, a receipt) for the reflective check.
- Show invisible work: background jobs show state and outcome in a list.
- Detect errors early: validate on blur, on paste, on selection, and at commit.
- Show system errors differently from user input errors: input errors are fixable by the person, system errors say "this is our fault" and what is kept.

## 6. Error messages as help

Structure: what happened, why (if known and useful), what to do next. Put the fix first when you can.

Rules:
- Plain language. No codes alone, no stack traces, no jargon. A code may follow in small text for support ("Reference E-4012").
- Specific: name the field, value, limit, and the allowed range.
- Constructive: tell what to do, not only what is wrong.
- Polite and calm: no blame, no exclamation marks, no humour, no all caps.
- Brief: one or two sentences.
- Located: next to the thing, not in a distant banner only.
- Persistent: do not auto-hide errors that need action.
- Preserve input. Keep everything the person typed. Do not reset, reload, or clear.
- Offer the action in the message when possible: "Retry", "Use suggested address", "Add a payment method".
- Use the same terms as the UI.
- Do not say "invalid", "illegal", "failed", "error" as the whole message.
- For unknown failures, say what is certain: "We could not save. Your changes are still here. Try again in a minute" and offer retry and copy-my-text.

Templates:
| Case | Template | Example |
|---|---|---|
| Missing | "Enter [thing]." | "Enter your email address." |
| Format | "[Thing] needs [format]. Example: [x]." | "Phone number needs 10 digits. Example: 555 010 4477." |
| Range | "[Thing] must be [limit]." | "Choose a date after 3 May 2026." |
| Conflict | "[Thing] is already used. [Next step]." | "That username is taken. Try ana_k or ana2026." |
| Permission | "You need [role] to [do]. [Who to ask]." | "You need to be an admin to change billing. Ask Ravi or Mei." |
| Network | "Could not [do] because [reason]. [What is kept]. [Retry]." | "Could not save because you are offline. Your changes are kept on this device. Retry when connected." |
| System | "Something on our side failed. [What is kept]. [What to do]." | "We could not publish. Your draft is safe. Try again, or contact support with reference P-889." |
| Limit | "You have reached [limit]. [Options]." | "You have reached 5 projects on the Free plan. Delete one or upgrade." |

Bad to good:
- "Invalid input" to "Enter a date like 07/03/2026".
- "Error 500" to "We could not load your invoices. Try again."
- "Password does not meet requirements" to "Use 12 or more characters. Spaces are fine."
- "You failed to enter a name" to "Enter a name for the project."

Accessibility: the message is programmatically tied to the field and not conveyed by colour alone.

## 7. Validation timing

| Check | When | Why |
|---|---|---|
| Required, format | On blur, and again at submit | Early but not while the person is still typing |
| Availability (username) | While typing after a short pause (400 ms, a workable default) | Avoids a request per keystroke |
| Cross-field (end after start) | On change of either field | Keep consistent |
| Password strength | While typing, as guidance | Gives a goal |
| Server rules | At submit, mapped back to fields | Server is the authority |
| Sensibility | At commit | Avoid nagging |

Rules:
- Do not show an error on a field the person has not yet left.
- Clear the error as soon as the value becomes valid, on input.
- After a failed submit, validate on input for that field.
- Never disable the submit button only to show nothing. If you do, show how many problems remain.
- Always re-validate on the server and map server errors to fields.

## 8. Layered defence (Swiss cheese)

Every safeguard has holes, like slices of cheese. An error becomes an incident only when holes in several layers line up. So: add independent layers, and make the holes not line up.

Layers for a harmful action, from earliest to latest:
1. Prevent: remove the option, constrain input, defaults, mapping.
2. Discourage: spacing, distinct styling, labels naming the effect.
3. Detect: validation, sensibility checks, previews, summaries.
4. Warn: a specific, rare confirmation or forcing function.
5. Contain: limits (rate limits, bulk caps, permissions, scoped access), staged rollouts.
6. Recover: undo, trash, version history, backups, rollback.
7. Learn: audit log, error analytics, incident review.

Rules:
- Use at least three independent layers for any high-harm action.
- Make layers independent: two confirmation dialogs are not two layers, they are one with the same hole (the habit of clicking through).
- Mix types: a design layer, a process layer, a technical layer.
- A layer that is always bypassed is a hole. Measure bypass.
- Look for latent conditions (conditions that sit unseen until they combine with an error): a shared admin account, a missing backup, an unmarked production environment, a feature flag left on. Remove them before an incident.
- After an incident, ask which layers existed and why each failed. Add a layer or fix the hole, not only the final slice.

Worked example (delete a customer record):
1. Prevent: a customer with open invoices cannot be deleted (lockout with reason).
2. Discourage: Delete is in an overflow menu in danger style, named "Delete customer".
3. Detect: the dialog states the invoices and notes that will be removed.
4. Warn: typed confirmation of the customer name (rare action).
5. Contain: only owners may delete.
6. Recover: soft delete with a 30-day restore.
7. Learn: the audit log records who and when, and alerts if more than 5 deletes occur in an hour.

## 9. Checklists

Use a checklist to defeat memory-lapse slips in a sequence with high stakes or many steps. Checklists are effective when short, specific and run at the right moment.

Rules for the checklist in UI:
- Keep to the critical items: aim for 5 to 9, and leave out the obvious.
- Use verbs and checkable facts ("Billing address confirmed"), not goals.
- Auto-check items the system can verify; show them as done with a source. Ask people to confirm only what only they know.
- Place it at the point of commit (pre-publish, pre-send, pre-deploy), not on a separate page.
- Two types: do-confirm (do the task, then check) and read-do (check each item as you do it). Use read-do for rare, high-risk, unpracticed tasks. Use do-confirm for practised tasks.
- Make it blocking only for critical items. Others are advisory.
- Make it fast to complete. A checklist that takes over a minute is skipped.
- Let it be tailored to context (an item appears only if relevant).
- Review the checklist based on misses and remove items that never catch anything.
- Keep a record of who confirmed what, when.

Example pre-publish panel:
```
Ready to publish "Spring sale"?
[x] Title and summary added          (checked by the system)
[x] 4 images have descriptions        (checked by the system)
[ ] Prices match the price list       (confirm)
[ ] Links open the right pages        (confirm)
[Publish]  (enabled when all four are checked)
```

## 10. Interruptions

Interruptions cause memory-lapse slips. Design for return.

Rules:
- Autosave every change (or every few seconds) and show the state.
- Show where the person was: highlight the last edited item, scroll to it, "Resume step 3 of 5".
- Keep each step independent and self-explanatory: its heading says what the whole task is.
- Persist partial work across sessions and devices.
- Time-outs: warn before expiry with a countdown, extend on activity, keep the content after expiry, and restore after re-login.
- Do not clear a form on a timeout.
- Do not interrupt: batch non-urgent notifications, avoid focus-stealing popups and automatic page changes while typing.
- When you must interrupt, make it resumable: an interruption leaves state intact and returns focus to where it was.
- Offer a recap on return after absence: "Since you left: 2 comments, 1 approval".
- Give an "unfinished" list.

## 11. When things go wrong: system faults and recovery

Failures that are not the person's fault: network drop, server error, third-party outage, conflicting edits.

Rules:
- Keep their work: write to local storage or a queue and retry.
- Retry automatically with backoff for idempotent calls, and tell them if it takes long.
- Make actions idempotent (a repeat press or a retry must not create a second order). Use an idempotency key.
- Show clear status (offline banner, degraded mode, "Trying again in 10 s").
- For conflicts (two people edited), show both versions and a merge choice, never silently overwrite.
- Provide a manual retry that works.
- Provide a path to support with context pre-filled (reference code, time, what the person was doing).
- Make the error page useful: say what is affected and what still works, give the next step, and keep the nav.
- Graceful degradation: when a part fails, the rest works and the failing part says so.
- After recovery, say so ("Back online. 3 changes synced").

## 12. Not blaming

- Messages describe the system's need, not the person's fault.
- Incident reviews cover conditions, not individuals. "Be careful" is never the fix.
- Treat each reported error as free research, and keep a visible "Report a problem" that captures context.

## 13. Decision tables

Pick the safeguard by action class:
| Action | Safeguard |
|---|---|
| Delete one item, recoverable | Undo toast, soft delete |
| Delete many items | Preview count and names, undo for the batch, trash |
| Delete permanently or an account | Specific confirmation or typed name, cooling-off period, notify by email |
| Send to others | Recipient shown on button, undo send delay, sensibility check on large lists |
| Publish publicly | Preview, pre-publish checklist, unpublish |
| Pay | Summary with amount in the button, idempotency, receipt, refund path |
| Change permissions | Show effective access and who is affected, log, undo |
| Import data | Dry run with counts and errors, partial-failure report, rollback |
| Change a setting that affects others | Scope shown, effect line, undo, log |
| Leave with unsaved work | Autosave or save-discard-stay choice |

## 14. Before and after examples

Delete with confirm to undo.
```js
// Before
if (confirm('Are you sure?')) await api.delete(id);

// After
await api.softDelete(id);            // sets deleted_at, hides the row
toast('Deleted "' + name + '".', { action: 'Undo', timeout: 10000, onAction: () => api.restore(id) });
```

Generic confirm to specific confirm.
Before: "Are you sure?" OK, Cancel.
After: title "Delete 12 pages from 'Acme site'?", body "They move to Trash for 30 days. Anyone with a link to them will see a not-found page.", buttons "Delete 12 pages" (danger) and "Keep pages" (focused).

Error message.
Before: banner "Error: validation failed", form cleared.
After: summary "2 problems to fix" with links, inline "Enter an email address with an @ and a domain" under the email field, values kept, focus on the first field.

Sensibility check.
```js
if (qty > 10 * median(lastQuantities)) {
  askInline('Quantity ' + qty + ' is far above your usual ' + median(lastQuantities) + '. Is that right?',
            ['Yes, order ' + qty, 'Change quantity']);
}
```

## 15. Resilience, automation, and reporting

### Resilience: assume the system will be used wrongly, and plan the recovery
Keep recovery as a designed feature, not an afterthought.
- Rehearse failure: for each key task, list the three most likely wrong things people do and walk the recovery path for each. If a path does not exist, build it.
- Fix the process, not the person: after an error, change the control, the wording or the default. "Remind everyone to be careful" is not a fix.
- Keep testing after release. Review real error and undo data every release cycle, because new features create new error paths.
- Give people the means to recover: undo, history, restore, retry, a way to ask for help with context.

### The paradox of automation
Automation works well for routine cases and fails in the odd ones, which are exactly the cases where the person is least ready. The more the system does, the less the person watches, and the harder it is to take over.
Rules:
- Keep the person informed while the system acts: show what it is doing, what it decided, and why, in plain words ("Auto-renewed on 3 May using card ending 4242").
- Show a change of automatic behaviour before it happens, not after.
- When automation cannot continue, hand over early with the state, the reason and the next step. Never drop the person into a blank screen.
- Let the person override, pause or stop it at any point and see what is left undone.
- Keep the person able to do the task by hand (an export, a manual path). A skill unused is a skill lost.
- Do not hide automatic decisions in silent background jobs. Show a log.
- Automate the tedious parts and keep control of the decisions: auto-fill the address, do not auto-submit the order.

- When good design is not enough and a person really is at fault (a deliberate shortcut, a reckless act), still do not rely on blame. Limit what one person can do (permissions, rate limits), keep an audit trail, and review the pressure that led to it.

### Poka-yoke and stop-at-the-defect
- Poka-yoke: build the check into the step so the wrong action cannot be done or is caught at once. On screens: input masks, disabled impossible options, cross-field checks, a diff before apply.
- Stop-and-fix: when the system detects a defect mid-process, stop the process and show the defect, rather than pass a bad result on. A bulk import that hits bad rows pauses and shows them ("12 rows need a fix"), then lets the person fix and resume.
- Make the cause visible at the point of detection, not at the end of the run.

### Reporting error
- Provide a visible, low-effort "Report a problem" at the places errors happen, and capture the context (page, action, time, state) without asking.
- Make reporting safe: a report is never used against the reporter. Allow anonymous or confidential reports, and say who sees them. People report when they trust that reporting does not cost them.
- Close the loop: tell the reporter what was changed ("Fixed in today's release").
- Count and review reports by type. Rising counts in one place point to a design cause.
- Reward reports, not silence. A team that hides errors repeats them.
