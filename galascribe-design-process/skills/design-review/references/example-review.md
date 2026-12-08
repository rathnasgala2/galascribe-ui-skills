# Filled example review

Contents
1. The invented product
2. The presenter brief as received
3. Cold pass notes
4. Simplification worksheet (main screen)
5. Feel, lifecycle and unseen findings
6. Scores
7. The report
8. Round two: log entry and report
9. Why each call was made
10. Patterns to copy

The product, people and numbers are invented. Use this to see the shape of a finished review, not to copy its findings.

## 1. The invented product

Hearthbook: a phone app for flatmates to record shared bills and see who owes whom. Build 0.9, iOS, round one. Reviewer: an agent running this skill. Presenter: the app's builder.

## 2. The presenter brief as received

```
Product / flow: Hearthbook, add a shared bill and settle up
Build: 0.9 (44), staging, iPhone 13 class
Purpose: flatmates track shared bills and see who owes whom
Recommendation: variant B (single-screen add). A has a four-step wizard.
Why it beats the alternative: fewer steps
What it gives up: custom split percentages
Real content: invented flat of four, 31 bills, one with a 70-character title
Days used for real work: 3, only the add-bill path
Known gaps: settle-up payments are faked
Changes since last review: none (first round)
What I want decided: can we invite ten flats next week?
```

Review of the brief: a recommendation exists and it states what it gives up. Real content is loaded. Settle-up is faked, so the end of the main job cannot be judged. The one real concern: three days of use on one path only.

## 3. Cold pass notes

```
Cold pass: build 44, iPhone 13, normal network, new account
Entry point: invite link from a message
Stated purpose: given

0:00 First sentence: looks like a shared calendar, maybe a chat.
0:00 Eyes went to: a photo of four people, then "Welcome to your home", then a big green button "Let's go".
0:04 Guess: tap Let's go. Result: asks to allow notifications.
0:09 Hesitation: why notifications? No reason shown.
0:14 Result: asks for name, then photo, then "pick a house colour".
0:22 Surprise: house colour, not clear what it is for.
0:30 STOP.
  For: no. I guessed calendar or chat. Purpose is bills.
  Next: yes, the button on each screen.
  Result: no. No bill yet. Four setup screens.
  Block: yes. Notification prompt without a reason, colour choice.
0:48 Reached Home. Empty. Plus button bottom right, no label.
0:55 Tapped plus. Add-bill screen.
1:20 Filled title, amount, who paid, split. Pressed Save.
1:21 Nothing visible changed for about 1.5 s. Pressed Save again.
1:23 Two bills created.
Total time to first result: 1:23. Steps: 13. Decisions: 6. Reading-to-learn moments: 2.
Real purpose read after: matches brief. My guess matched: no.
```

## 4. Simplification worksheet (main screen)

```
Screen: Add bill
Core job: when I pay for something shared, I want to record it so nobody needs to remember.
Purpose: record one shared bill.
Primary action: Save.
Steps: actual 6 on this screen, minimum 3.
```

| # | Element | Class | Test | Action | Gain |
|---|---|---|---|---|---|
| 1 | Title | core | none | keep | |
| 2 | Amount | core | none | keep | |
| 3 | Category picker (12 categories) | edge | usage: nothing reads it | remove | One decision fewer |
| 4 | Paid by | supporting | default: the user, 90 percent of bills | default to me | Zero taps |
| 5 | Split between (each flatmate toggle) | supporting | default: all four | default to everyone | Zero taps |
| 6 | Split type (equal, exact, share) | edge | variant B gave up custom | remove | Matches the recommendation |
| 7 | Date picker | supporting | default: today | default, hide change | One fewer decision |
| 8 | Note field | edge | fear | hide behind Add note | Shorter screen |
| 9 | Photo of receipt | edge | job | hide behind Add receipt | |
| 10 | Two buttons: Save and Save and add another | supporting | duplicate | merge: Save only | One primary action |

Result: elements 10 to 4 visible, steps 6 to 3, decisions 6 to 1.

Explanation triggers: the presenter said "the split toggles work by tapping the avatar". Fix: show names with toggles, or default to everyone.
Deliberately does not do: custom splits, categories, multi-currency.

## 5. Feel, lifecycle and unseen findings

Feel:
- Save shows no response for about 1.5 s on staging. Second tap creates a duplicate. (major, data duplicate)
- Sheet transitions about 600 ms and ignore taps during motion. (minor)
- Plus button 36 by 36 points, bottom right, no label. (major, core action)
- Typed values are lost when the keyboard return key is pressed on the title (it dismisses the sheet). (blocker)

Lifecycle:

| Stage | Result | Note |
|---|---|---|
| Discovery | Pass | The invite message is clear |
| Getting it | Pass | Install is quick |
| First run | Fail | Four setup screens, notification prompt without reason |
| First value | Fail | 1:23 to the first bill |
| First message | Partial | Welcome email has no action |
| Daily use | Partial | Add bill is four taps after fixes proposed; at present six |
| Failure | Fail | Airplane mode: the sheet closes and the bill is lost |
| Leaving | Not checked | No delete account found in 60 s |

Unseen parts opened (eleven): offline save (fail), empty home (partial: blank with unlabeled plus), long title (pass, truncates well), 70-character name in list (pass), receipt email (not present), push text (generic), password reset (pass), permission denial on notifications (pass), settings page (partial: twelve toggles, three do nothing), dark mode (pass), larger text (fail: amount clipped at the largest size).
Not checked: print, right to left, share previews, upgrade.

Integration: the screen says Flat, the invite message says House, the welcome email says Home. Pick one.

Constraints: why does Save wait 1.5 s? The server creates the bill and then sends push messages in the same call. Why? Early simplification. Class: habit. Action: save first, notify after.

## 6. Scores

| Dimension | Score | Evidence |
|---|---|---|
| Focus | 3 | Purpose clear in the add screen, but categories, split types and house colour are leftovers |
| First use | 2 | Two of four questions fail: for (guessed calendar) and result (four setup screens before a bill) |
| Path | 3 | Six steps against a minimum of three |
| Feel | 2 | A 1.5 s silent save that duplicates; a lost draft on return key |
| Craft and taste | 3 (11 of 20) | Restraint 1 (twelve categories), voice 1 (three names for the home), edge care 1 (clipped text) |
| End to end | 2 | First run, first value and failure fail |
| Unseen care | 3 | Several states handled, offline and large text fail |
| Words and empathy | 3 | Warm tone, but inconsistent names |

## 7. The report

```
VERDICT: FIX THESE THEN SHIP

Reviewed: Hearthbook 0.9 (44), staging, iPhone 13 class, normal network, fresh account, invented flat of four with 31 bills, round 1
Purpose as stated: flatmates track shared bills and see who owes whom
Cold first reaction: I thought it was a shared calendar. I tapped the big green button, met a notification prompt with no reason, then three more setup screens, then an empty home.
Thirty seconds: For: no. Next: yes. First result: no (first bill at 1:23). Block: yes (notification prompt, house colour).
Scores: Focus 3. First use 2. Path 3. Feel 2. Craft and taste 3 (11/20). End to end 2. Unseen care 3. Words 3.

Reasons (heaviest first):
1. Blocker, Add bill: pressing the keyboard return key on the title closes the sheet and the typed values are lost.
2. Blocker, Offline: the sheet closes and the bill is lost. The user thinks it saved.
3. Major, First run: four setup screens before any bill. A stranger guessed calendar and first saw a bill at 1:23.
4. Major, Save: no response for 1.5 s, so a second tap creates a duplicate. The server sends push messages inside the save. Save first, notify after.
5. Major, Add bill screen: six steps and six decisions. The minimum is three steps and one decision.

Cut list:
- Remove: category picker, split type picker, house colour, photo step in setup.
- Default: paid by (me), split (everyone), date (today).
- Hide: note, receipt photo.
- Merge: Save and Save and add another into Save.
- Rename: Flat, House and Home become Flat everywhere.
- Gain: first bill in about four steps, one decision, one primary button.

Fix list:
1. Blocker, Add bill: the return key dismisses the sheet and drops the draft. Done when return moves to the next field and a swipe-down keeps the draft.
2. Blocker, Offline: save fails silently. Done when an offline save is kept on the phone and marked "Waiting to send".
3. Major, First run: remove the colour, photo and notification screens. Done when a new user from an invite reaches the add-bill screen in two taps and notifications are asked after the first bill, with a reason.
4. Major, Save: add a pressed state in under 100 ms, a saved mark within 1 s, and disable the button after the first tap. Done when a double tap makes one bill.
5. Major, Add bill defaults: apply the cuts above. Done when a bill needs title, amount and one Save.

Better version worth the delay: yes for 3 and 5, because they decide whether a stranger reaches value. It costs about two days of work. Custom splits are later and not worth the delay.
Not checked: settle-up (faked), print, right to left, upgrade, leaving (no delete found in 60 s, flagged).
What works: the add-bill screen is calm, and the long title truncates cleanly in lists.
```

Answer to the presenter's question: do not invite ten flats until fixes 1 to 4 are done. Invite after they are demonstrated on a new build.

## 8. Round two: log entry and report

Build 0.9 (51). Fixes verified on the new build. A fresh account and a different phone were used.

```
## Round 2: [date]
Build: 0.9 (51)  Device: iPhone SE class  Network: throttled  Data: fresh flat of three
Verdict: FIX THESE THEN SHIP

Earlier fixes
| # | Fix | Status | Evidence |
| 1 | Return key drops draft | done | Return moves to amount. Swipe-down keeps draft |
| 2 | Offline save | partly | Bill kept, marked Waiting to send. Mark stays after reconnect for 40 s |
| 3 | First run | done | Invite to add-bill in two taps. Notification asked after the first bill |
| 4 | Save feedback | done | Pressed state at once. Saved mark at 0.6 s. One bill on a double tap |
| 5 | Defaults | partly | Defaults applied. Category picker returned in a different place |

Scores: Focus 4 (+1). First use 4 (+2). Path 4 (+1). Feel 4 (+2). Craft 3 (14/20, +1 band). End to end 3 (+1). Unseen 3 (0). Words 4 (+1).
Findings: Blockers 0 (was 2). Majors 2 (was 3). Minors 5. Later 4.
Fix list:
1. Major, Offline: the "Waiting to send" mark stays 40 s after reconnect. Done when it clears within 5 s of reconnect.
2. Major, Add bill: the category picker came back as an optional row. Remove it. Done when the screen has title, amount and Save.
Not checked: settle-up (still faked), leaving, upgrade.
Next demo must show: the two fixes and real settle-up. Nothing new.
```

Verdict reasoning: no blockers, two majors, no score below 3 and no gate hit. FIX THESE THEN SHIP with two items. Ship after the next build verifies them, without a full re-review unless other areas change.

## 9. Why each call was made

- Verdict is FIX, not START OVER: the idea is clear and the add screen is sound. The failures are removable edges, not structure.
- Verdict is not SHIP: two blockers exist. Gates apply, and First use scored 2.
- The two blockers lead the list although the first-run problem is more visible, because data loss harms a user's trust at once.
- First run is major, not blocker, because a determined stranger reached value.
- Five fixes, not twelve: the clipped large text, the empty-home label, the settings toggles and the notification text went to the log as minors.
- The better-version question is answered with a cost. Custom splits were deferred.
- The report answers the presenter's question in one sentence.
- Tone: every sentence states what was seen and what it does to a user.
- Round two checked each earlier fix first, then scored regressions. The returned category picker is raised once, as a fix.
- Not checked is listed in both rounds.

## 10. Patterns to copy

- Lead with the verdict and the heaviest reason.
- Put numbers in findings: 1.5 s, 36 points, six steps against three.
- Give each fix a done condition a person can test in two minutes.
- Pair every cut with its gain.
- State what was not checked.
- Credit one or two real strengths, once.
- Keep the report to what a team can act on this week.
