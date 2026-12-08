# Knowledge in the head and the world, constraints, forcing functions

Contents
1. Two places knowledge lives
2. Memory limits that matter for UI
3. Precision from constraints and natural cues
4. Reminders and prospective memory
5. The four constraints
6. Choosing input controls as constraints
7. Forcing functions
8. Conventions, standards, defaults
9. Trade-offs
10. Decision tables
11. Before and after examples

## 1. Two places knowledge lives

- Knowledge in the head: learned and remembered (a password, a shortcut, how a menu is laid out). Fast once learned, costs effort to learn, fades, and fails under stress.
- Knowledge in the world: present in the environment (a label, a visible option, a prompt, an example). Needs no learning, costs screen space and attention, and is only as good as its visibility.

Behaviour is usually driven by both. People rarely need exact memory when the world supplies enough cues. A person who can recognise the right option among visible ones does far better than one who must recall it from nothing (recognition versus recall).

Rules:
1. Prefer recognition over recall. Show lists, recent items, suggestions, autocomplete, and previews. Avoid blank text boxes where a choice exists.
2. Put the needed knowledge at the place and moment of need: format at the field, rule at the control, shortcut hint at the menu item.
3. Do not demand that anyone memorise across screens. Echo earlier input where it is needed later: show the chosen plan on the payment step, show the recipient on the send button.
4. Experts want speed. Offer shortcuts, command search, and gestures as extras that leave the visible route intact. Show the shortcut in the menu so learning is built in.
5. Repeated tasks move from world to head by practice. Keep positions stable so habit forms. Do not rearrange.
6. Do not make security, identity or payment rely on arbitrary recall when an easier safe method exists (passkeys, a password manager friendly form, paste allowed, email code), and never block paste in a password field.

Trade-offs between the two:
| Factor | In the world | In the head |
|---|---|---|
| Learning needed | Little | Much |
| Speed once practised | Slower | Faster |
| Screen space | Uses it | Free |
| Error under stress | Lower | Higher |
| Fit for novices | Good | Poor |
| Fit for daily experts | Acceptable | Best |
Design for novices in the world, and let experts build the head knowledge as an option.

## 2. Memory limits that matter for UI

- Short-term (working) memory is small and fragile. A workable design cap is about four to seven items at once, and fewer under distraction. Anything beyond must stay visible.
- Interruption erases working memory. After a phone call, a notification or a tab switch the person forgets the next step. The UI must show the next step on return.
- Long-term memory is built through meaningful structure. People remember what has meaning, a reason or a pattern. Arbitrary strings are poorly kept.
- Memory is reconstructive. People fill gaps with what seems likely, so reports of "I did not touch it" are sincere and wrong. Keep an activity log.
- Memory for sequence: people forget a step in a long fixed sequence, especially a step that has no visible effect. Make every step leave a visible trace.
- Memory for "have I done it": a repeated routine action leaves people unsure whether it happened (was the email sent?). Show a persistent record (sent status, timestamp).

UI consequences:
- Chunk codes: show "4242 4242 4242 4242" not 16 digits. Chunk with spaces, not with required typing of them.
- Never ask to type something visible on a previous screen. Pass it along.
- Do not ask a person to remember a rule that the system can enforce.
- Do not use time-limited memory aids: a toast that holds the only instruction, a code that expires in 10 seconds.
- Keep lists short or searchable. A menu of 40 undifferentiated items asks for recall.
- Make options differ in meaning, not just in a word. Similar words get confused.

## 3. Precision from constraints and natural cues

A person can act precisely without exact knowledge when constraints narrow the space of acts. Examples: a dropdown reduces a typed value to one of six; a slider with ticks gives accuracy; snap-to-grid places an object exactly; a mask forces the card format; autocomplete turns recall into recognition; a map pin turns an address into a click.

Apply:
- Provide the set of valid values and let people choose.
- Snap and round where exactness is useful (grid, 15 minute time slots, currency decimals).
- Use units visible beside the field and fix the unit, or accept the unit explicitly.
- Accept messy input and normalise it: strip spaces and dashes from phone numbers and card numbers, trim whitespace, accept both "03/05" and "3 May". Normalise instead of rejecting, and show the interpretation back ("Interpreted as 3 May 2026").
- Show the interpretation result immediately, so the person judges it at once.

## 4. Reminders and prospective memory

Prospective memory is remembering to do something later. It is weak. Retrospective memory (recalling the past) is stronger.

Two types of reminder cue:
- Signal: tells that something must be remembered (a notification, a badge, a dot).
- Message: tells what must be remembered (the content).
A good reminder carries both: it fires at the right time or place and says exactly what to do.

Rules:
- Do not rely on people to remember to return. Send a reminder with the action: "Your draft is 80 percent complete. Resume".
- Put the reminder where the person will be: in context, not in a place they have to remember to visit.
- Time reminders fire at an expected time. Event reminders fire on an event (when they open the next screen).
- Make pending items visible: a "To finish" list, a badge with a count, a persisting banner ("2 invoices not sent").
- Make incomplete state resumable: autosave drafts, and show "Continue where you left off".
- Support attaching a note or deadline to an item.
- Avoid nagging. Cap reminder frequency, let the person snooze or mute, and stop when the item is done.
- For a step that is easy to skip (attach file before send, confirm address), check it at the moment of commit: "You wrote 'attached' but there is no attachment. Send anyway?" This catches memory lapses at the decision point.
- A checklist is a reminder. See references/designing-for-error.md.

Workable defaults: first reminder 1 hour to 1 day after abandonment depending on task; at most two follow-ups; respect quiet hours.

## 5. The four constraints

Constraints limit what actions are possible or sensible. Four kinds:

Physical constraints: limits of form. On screens these appear as: a control that physically cannot be dragged past the end, a field that cannot accept characters, a drop target that rejects an item. Hardware has them (a cable that fits one way). On the web you build them: disabled states, input masks, `maxlength`, `min` and `max`, `accept` for file types, drag limits.

Cultural constraints: accepted conventions of a group. Examples: red means stop or danger, left-to-right reading, a trash can for delete, a heart for like, the order of fields in an address, the logo that links home. They vary by region. Check them where your audience varies (date order, name order, colour meanings, icons).

Semantic constraints: limits from meaning in the situation. A person card has a name and a face, so an avatar goes beside the name. A "Next" action is at the end of a flow, so it sits at the end. A "Total" appears below the lines it sums. If something violates the meaning, it feels wrong.

Logical constraints: limits from logic. If one option remains, it must be the answer. If three of four items are placed, the fourth goes in the last place. Examples: a seat map where one seat is left, a form where required fields are all filled but one, an order where "End" cannot come before "Start". Use logic to prefill and to restrict: auto-select the only valid option, hide impossible combinations, compute the remaining value.

Use the stack: the more constraints point the same way, the fewer errors. A date field that is a date picker (physical), shows the order the person's region uses (cultural), opens on the typical month (semantic), and blocks past dates (logical) is nearly error-proof.

## 6. Choosing input controls as constraints

| Data | Best control | Constraint it gives | Avoid |
|---|---|---|---|
| One of 2 | Switch or radio pair | Only valid values | Free text |
| One of 3 to 6 | Radio group or segmented control | Visible options | Dropdown (hides options) |
| One of 7 to about 15 | Select | Valid set | Free text |
| One of many | Combobox with search | Valid set plus recall help | Long plain select |
| Many of few | Checkbox group | Valid set | Multi-select list needing ctrl click |
| Number in range | Slider with value, or stepper with min and max, plus number field | Range and step | Text without min and max |
| Exact number | Number field with `inputmode="numeric"`, units shown | Digits only | Slider alone |
| Date | Date input or picker, with min and max, plus typed entry | Valid date | Three free text boxes |
| Time | Time input or slot list | Valid slots | Free text |
| Email | `type="email"`, `autocomplete="email"` | Format hint | Free text with no check |
| Phone | `type="tel"`, accept spaces and dashes, normalise | Keyboard type | Strict format rejection |
| Card | `inputmode="numeric"`, `autocomplete="cc-number"`, spaced display | Digits | Letters allowed |
| Password | `type="password"`, show toggle, paste allowed | Visibility control | Blocking paste |
| Long text | Textarea with count if limited | Visible limit | Hard truncation without notice |
| Location | Autocomplete address, map pin | Valid place | Free text |
| File | Dropzone plus button, `accept`, size shown | Valid types | Silent rejection |
| Colour | Swatches plus picker | Valid colours | Hex only for non-experts |

Web attributes that act as constraints: `required`, `min`, `max`, `step`, `maxlength`, `pattern` (with a `title` or visible hint), `type`, `inputmode`, `autocomplete`, `accept`, `readonly`, `disabled`, `list` (datalist).
Note: constraints in the client help people. Always re-check on the server. Never use a client constraint as the only security check.

Do not over-constrain. If the real world has exceptions (names with one word, addresses without a postcode, a phone with an extension), a strict rule creates a wall. Let people proceed when they are right and the rule is wrong, with a clear override: "Use this address anyway".

## 7. Forcing functions

A forcing function makes the person do something, or stops them from doing something, before they can continue. Strong, so use with care. A badly placed one irritates and gets worked around.

Three kinds:
- Interlock: forces operations to occur in the right order. B is unavailable until A is complete. Examples: Publish is unavailable until required fields pass; checkout cannot start with an empty basket; a wizard step is locked until the previous step is valid; a destructive action requires first selecting the exact item.
- Lock-in: keeps an operation going or the person in place until it is safe to stop. Examples: "Leave site? You have unsaved changes"; blocking close while an upload runs; an editor that keeps a draft open; session extension prompt before a timeout while typing.
- Lockout: prevents entry to a dangerous state. Examples: cannot remove the last owner; cannot delete a plan with active subscribers; cannot publish with a broken payment link; a confirm button disabled until the project name is typed (this is an interlock that uses the lockout feel); cannot go below zero stock.

Related devices:
- Gating step: the person must pass an explicit step before a rare, costly action: type the name, solve a short sum, hold for 2 seconds, enter a code sent to the owner.
- Default-safe: the safest option is the default and needs no action. Dangerous options need action.
- Cooling off: a delay before irreversible action takes effect ("Account deletes in 14 days. Cancel any time").
- Two-person rule: for the most severe (production deploy, bulk money moves), a second person approves.

When to use which:
| Harm if error happens | Reversible? | Frequency of the action | Use |
|---|---|---|---|
| Low | Yes | Any | Nothing extra. Undo if cheap |
| Medium | Yes | High | Undo, no confirmation |
| Medium | No | Low | Specific confirmation naming the result |
| High | No | Low | Typed confirmation or cooling off |
| Severe | No | Rare | Cooling off plus gate, or two-person rule |
| Any | Order matters | Any | Interlock |
| Any | Leaving loses work | Any | Lock-in with a save or discard choice |
| Any | State is impossible | Any | Lockout, with a reason |

Design rules:
- Pair every forcing function with the reason, visible at the point of friction.
- Match friction to harm. High friction on a low-harm action trains people to work around it (a habit of clicking through).
- Provide an exit: Cancel must always be reachable, and lock-ins must offer Save, Discard, or Stay.
- Do not use forcing functions that depend on slow or fragile memory (long codes).
- Do not use a modal confirm as a forcing function for frequent actions.
- Test for workarounds: copy and paste the name in, use browser autofill, double press. If people defeat it by habit, redesign.

## 8. Conventions, standards, defaults

- Conventions are cultural constraints. Use them (see references/process-complexity-and-standards.md).
- Defaults are logical and semantic constraints you choose. Set the default to the safest and most common choice. An opt-in that benefits the business at the person's cost is a dark pattern, avoid it.
- Smart defaults come from known context: locale, timezone, currency, last used, most common. Show them as editable, not hidden.
- Never default to a destructive or costly option (a pre-checked "Delete my data", a pre-selected most expensive plan used as a trap).

## 9. Trade-offs

- Constraint versus flexibility: constrain for the common case, allow an escape for the rare.
- World versus screen space: put knowledge in the world for the first use, collapse it after learning (hints that retire after a few uses, with a way to bring them back).
- Forcing function versus speed: friction only where harm is high.
- Defaults versus fairness: a default is a recommendation. State what it is.
- Normalising versus strictness: accept varied input, store canonical, show back.

## 10. Decision tables

Where to put the knowledge:
| Frequency of use | Consequence of error | Place |
|---|---|---|
| Rare | Any | World: label, hint, example at the point of use |
| Frequent | Low | Both: visible route plus shortcut |
| Frequent | High | World plus a check (preview, confirm) even for experts |
| Once only (setup) | Any | World, with a guided flow that retires |

How to deal with a field people get wrong:
| Observation | Fix |
|---|---|
| Wrong format entered | Example, mask, or normalise and show interpretation |
| Wrong value chosen from a long list | Fewer choices, group, defaults, search |
| Value forgotten between screens | Echo it |
| Step skipped | Interlock or checklist or commit-time check |
| Item left unfinished | Draft save plus reminder |

## 11. Before and after examples

```html
<!-- Before: free text, three constraints missing -->
<label>Start date <input name="s"></label>
<label>End date <input name="e"></label>

<!-- After: type, logical and cultural constraints, visible example -->
<label for="s">Start date</label>
<input id="s" name="start" type="date" min="2026-12-07" required>
<label for="e">End date</label>
<input id="e" name="end" type="date" required aria-describedby="e-h">
<p id="e-h">Must be on or after the start date.</p>
<script>
  start.addEventListener('change', () => { end.min = start.value; });
</script>
```

Interlock with a visible reason.
```html
<button id="publish" aria-disabled="true">Publish</button>
<p id="why" role="status">Add a title and a summary to publish. 2 fields left.</p>
```
```js
publish.addEventListener('click', e => {
  if (publish.getAttribute('aria-disabled') === 'true') { e.preventDefault(); firstInvalid().focus(); }
});
```
The control stays focusable and pressing it moves focus to the first missing field.

Lock-in with a choice.
```js
addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); } });
```
Also provide an in-app dialog on internal navigation: "Save changes", "Discard changes", "Keep editing".

Lockout with a reason.
Before: Remove button on the last owner returns "Error 403".
After: the control is disabled with the line "Every project needs an owner. Make someone else an owner first".

Reminder carrying signal and message.
Before: an email "You have an unfinished item".
After: "Your draft 'Spring sale' stopped at step 3 of 4 (choose recipients). Resume", with a link into step 3.
