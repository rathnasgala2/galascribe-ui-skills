# Ready-to-use test templates

Contents
1. Test plan
2. Task list
3. Facilitator script
4. Observer sheet
5. Debrief agenda and board
6. Fix list
7. Consent note
8. Filled-in example (small invoice tool)

Copy a template, replace the text in capitals, delete what does not apply. Method and reasoning are in `diy-usability-testing.md`.

## 1. Test plan

```
TEST PLAN

Name of test:            [PRODUCT AND ROUND, e.g. "Checkout, round 3"]
Date and time:           [DATE, START-END]
Place or link:           [ROOM / VIDEO LINK]
Facilitator:             [NAME]
Observers:               [NAMES]  (silent; in another room or on the feed)
Note-taker:              [NAME or "observers"]
Design under test:       [URL / PROTOTYPE LINK / PAPER SET] version [ID]
Device and browser:      [DEVICE; BROWSER; SCREEN SIZE]
Stage:                   [idea / sketch / clickable mock / build / live]

1. WHY WE ARE TESTING
   One sentence: what decision will this test inform?
   [E.g. "Decide whether the new pricing page needs a plan comparison."]

2. QUESTIONS WE WANT ANSWERED  (3 to 5)
   Q1 [Can a newcomer say what the product does after the first screen?]
   Q2 [Can they find the price of the middle plan?]
   Q3 [Can they complete sign-up without help?]

3. PARTICIPANTS  (recruit 4 for 3 sessions)
   Who:                  [LOOSE DESCRIPTION: e.g. "small shop owners who invoice monthly"]
   Skill range:          [novice / intermediate / expert]
   Exclude:              [team, friends of the team, people who build sites]
   Source:               [WHERE WE FIND THEM]
   Incentive:            [AMOUNT / FORM]
   Consent:              [NOTE SENT; RECORDING YES/NO]

4. SCHEDULE
   Session 1  [TIME]  Participant [P1]
   Session 2  [TIME]  Participant [P2]
   Session 3  [TIME]  Participant [P3]
   Spare      [TIME]  Participant [P4]
   Debrief    [TIME]  60 minutes, all observers

5. TASKS  (see task list; 3 to 5)
   T1 ... T2 ... T3 ...

6. MEASURES
   Per task: success (yes / with help / no), where they hesitated, what they said.
   Overall: top 3 problems per observer.

7. KIT CHECKLIST
   [ ] Design reset to start state       [ ] Logins and test data ready
   [ ] Recording on, with consent         [ ] Observer view works
   [ ] Task cards printed or ready        [ ] Observer sheets printed
   [ ] Thank-you and payment ready        [ ] Backup plan if the prototype fails
   [ ] Standby participant on call        [ ] Hall monitor named
   [ ] Screen size set to typical         [ ] Mail, chat and pop-ups off; history cleared
   [ ] Microphone and observer sound OK   [ ] Observer room away from test room, call muted
   [ ] Pages bookmarked                   [ ] Confirmation sent to participant

8. AFTER THE TEST
   Debrief done by:       [DATE]
   Fix list owner:        [NAME]
   Next round date:       [DATE]
```

## 2. Task list

```
TASK LIST  (give one card at a time; never name a menu, button or page)

Start state: [URL or screen for the first look]

FIRST LOOK  (no task yet; about 2 minutes)
  Show the first screen.
  Ask: "What do you think this site is? Who is it for? What could you do here?
        Where would you click first?"

T1  EASY WARM-UP
    Scenario: [SHORT STORY IN THE PARTICIPANT'S WORDS]
    Goal:     [WHAT THEY TRY TO DO]
    Data they need: [E.g. a name, a date, a budget]
    Done when: [OBSERVABLE END STATE]
    Expected path: [FOR OBSERVERS ONLY; NOT SHOWN]
    Time limit: [5 min]

T2  [MAIN TASK 1]
    Scenario / Goal / Data / Done when / Expected path / Time limit

T3  [MAIN TASK 2]
    ...

T4  [RECOVERY TASK, e.g. correct a mistake]
    ...

SPARE  [A TASK TO USE IF TIME REMAINS]

CHECKS FOR EACH TASK (before the test)
  [ ] Written in the participant's words
  [ ] Names no label from the interface
  [ ] One goal
  [ ] The end state is observable
  [ ] Piloted on a colleague who does not know the design
```

## 3. Facilitator script

Read the opening aloud; adapt the wording, keep the content.

```
FACILITATOR SCRIPT

BEFORE THE PARTICIPANT ARRIVES
  - Reset the design. Close other windows. Recording ready.
  - Observers in place and told: silent, no reactions.

WELCOME  (3 minutes)
  "Hi [NAME], thanks for coming. I am [NAME]. I will be guiding the session.
   Today we are looking at [A WEBSITE / AN APP / A SKETCH]. It is still being worked on.
   The whole session takes about [45] minutes.

   The most important thing to know: we are testing the design, not you.
   You cannot do anything wrong. If something is confusing, that tells us
   what to fix.

   As you go, please think aloud: say what you are looking at, what you are
   trying to do, what you expect, and what puzzles you.

   I may not answer some questions. That is not rudeness. I want to see what
   you would do on your own.

   Some colleagues are watching [in another room / on video] and taking notes.
   They will not interrupt. [We will record the screen and your voice so we
   can review it; the recording is used only by the team. Is that OK?]

   You can stop at any time, for any reason.

   Any questions before we start?"

BACKGROUND QUESTIONS  (3 minutes; short, warm, factual)
  "How often do you [DO THE RELEVANT ACTIVITY]?"
  "What do you use for that now?"
  "What do you use the web for most?"
  (Do not ask about the design yet.)

FIRST LOOK  (3 minutes)
  Show the first screen. Do not touch it.
  "Take a moment to look at this page. What do you think it is?"
  "Who is it for?"  "What can you do here?"  "Where would you click first?"
  Do not explain. Note everything.

TASKS  (about 30 minutes)
  If the structure is under test, say: "For these tasks, please do not use Search;
   we learn more about how the site is organised that way."
  Hand over or read the first task card.
  "Here is the first thing I would like you to try. Please read it aloud."
  Then be quiet and watch.

  NEUTRAL PROMPTS
    Silent:                 "What are you thinking?"
    Frowns or sighs:        "What just happened?"
    "Should I click this?"  "What would you do if I were not here?"
    "Is this right?"        "What do you think?"
    "How does this work?"   "What would you expect?"
    About to give up:       "What would you do next if you were at home?"
    Surprising action:      "What were you looking for?"
    Apologises:             "You are doing fine. This helps us."

  END OF A TASK
    - The participant says they are done, or
    - The time limit is reached, or
    - They have been stuck for about 3 to 5 minutes: say
      "Thank you, that is useful. Let us try something else."
    Note: success / with help / failed.

  After each task, one question: "How did that go?"

OBSERVER QUESTIONS  (5 minutes)
  "If you will excuse me a minute, I will check whether the team has follow-up
   questions."  Step out or call the observer room, collect their questions, ask
   the ones that are not leading, and probe anything you noted.

WRAP-UP  (5 minutes)
  "Thank you. Just a few last questions."
  "What was the easiest thing?"  "What was the hardest or most annoying?"
  "If you could change one thing, what would it be?"
  "Is there anything that surprised you?"
  "Did you expect to find anything that was not there?"
  Answer their questions now; tell them how the design may change.

CLOSE
  "Thank you very much. Your time helped. [HAND OVER INCENTIVE.]"
  Walk them out. Reset.

DO NOT
  - Explain, defend or apologise for the design.
  - Say "Did you see...?" or point.
  - Answer "yes, click it".
  - React to success or failure with praise or sighs.
  - Fix something mid-test (unless the prototype is broken).
```

## 4. Observer sheet

One sheet per session per observer.

```
OBSERVER SHEET

Participant: [P1]     Date/time: [ ]     Observer: [NAME]
Task or part: [FIRST LOOK / T1 / T2 ...]

Codes:  H hesitation   W wrong path   M misread   E error   Q quote
        F failed       S success      HELP got help   P praise

Rules: write what they DID and SAID, not what you think they should have done.
       No solutions on this sheet. One problem per line.

TIME | PART | CODE | WHAT HAPPENED (action, quote, screen)                   | SEV (0-3)
-----|------|------|-------------------------------------------------------|-----------
     |      |      |                                                       |
     |      |      |                                                       |
     |      |      |                                                       |
     |      |      |                                                       |

TASK OUTCOMES
 First look: said the site is: [ ]  for: [ ]  would click: [ ]   matches intent? Y / N
 T1: success / with help / failed    time: [ ]
 T2: success / with help / failed    time: [ ]
 T3: success / with help / failed    time: [ ]

WHAT WORKED  (note what to keep)
 -
 -

MY TOP THREE PROBLEMS FROM THIS SESSION  (fill in at the end; do not talk yet)
 1.
 2.
 3.

SEVERITY: 3 blocker (failed or needed help)  2 major (slowed, misled, recovered)
          1 minor (irritated)  0 note
```

## 5. Debrief agenda and board

Time: 60 minutes, the same day as the last session. All observers attend, plus whoever owns fixes.

```
DEBRIEF AGENDA

 0:00  Ground rules (2 min)
       Describe what we saw, not what to build. No blame. No solutions yet.
 0:02  What worked (5 min)
       Each person names things that went well, so we keep them.
 0:07  Problems (15 min)
       Each person reads their top three problems. Write each on a note.
       Put the same problems together. Write the count of participants who hit it.
 0:22  Severity and vote (10 min)
       Rate each problem 0 to 3 with the scale.
       Each person gets three votes: "which three would I fix first?"
 0:32  Choose (10 min)
       Take the top problems by votes and severity.
       Stop at what the team can fix before the next round (workable default: 3 to 5).
       Park the rest on a list called "Later".
 0:42  Smallest fix (12 min)
       For each chosen problem, name the smallest change that could work.
       Use the ladder: word, emphasis, move, remove, hint, rework, redesign.
       Name one owner and a date.
 0:54  Next round (5 min)
       Date, what to test, who recruits.
 0:59  Close. Send the fix list today.
```

Board layout (wall or digital):
```
| WHAT WORKED | PROBLEMS (grouped) | VOTES | SEV | FIX NOW | LATER |
```

## 6. Fix list

```
FIX LIST  (round [N], [DATE])

#  | PROBLEM (what we saw)                     | HIT (n of N) | SEV | CAUSE (guess)             | SMALLEST FIX                       | OWNER | DUE   | RETEST?
---|-------------------------------------------|--------------|-----|---------------------------|------------------------------------|-------|-------|--------
1  | [3 of 3 could not find returns]            | 3/3          | 3   | footer label "Policies"   | Rename link "Returns"; add to order email | [ ] | [ ] | Y
2  | [2 of 3 thought the price was monthly]     | 2/3          | 2   | no period beside price    | Add "per month, billed yearly"      | [ ]   | [ ]   | Y
3  | [1 of 3 missed the promo]                  | 1/3          | 1   | low contrast              | Later                               |       |       | N

LATER LIST (seen once, minor, or needing a larger change)
 -
 -

KEEP LIST (worked well; do not break)
 -
 -

NEXT ROUND
 Date: [ ]   Test: [THE FIXES, PLUS NEW TASKS]   Recruiting owner: [ ]

CLOSED LOOP
 After fixes ship: re-run the same tasks; mark each fix as Solved / Improved / Not solved.
 If not solved, go one step up the fix ladder.
```

## 7. Consent note

```
Thank you for helping us improve [PRODUCT]. In this session you will try some tasks on a
[WEBSITE / APP / SKETCH]. We are testing the design, not you.

We would like to record your screen and voice so the team can review what happened.
Only the project team will see it, and we will delete it after [PERIOD].
We will not use your name in any report.

You may stop at any time, or ask us to delete the recording, with no effect on your payment.

Name: ______________   Signature or reply "I agree": ______________   Date: ______
```

## 8. Filled-in example (small invoice tool)

```
Why: decide whether to move "Send invoice" to the first screen after sign-in.
Questions: Q1 Can a new user send a first invoice in under 5 minutes?
           Q2 Do they understand the "Drafts" label?
Participants: 3 freelancers who invoice at least monthly; not developers.

T1 Scenario: "You finished a job for a client called Marta. You want to be paid 400 euros
   by the end of next month. Send her an invoice."
   Done when: the invoice shows as sent.
T2 Scenario: "You made a typo in the amount and noticed after sending. Fix it."
T3 Scenario: "You want to know which invoices are still unpaid."

Observed (3 sessions):
 - 3/3 hesitated on "Drafts" and thought it meant unsent invoices. (Sev 2)
 - 2/3 could not find edit after sending. (Sev 3)
 - 3/3 completed T3 fast.

Fix list:
 1 Edit missing after send: add an "Edit" button on the sent invoice page. Owner: A. Due: Fri.
 2 "Drafts": rename "Not sent yet". Owner: B. Due: Thu.
Next round: retest T1 and T2 with three new people.
```
