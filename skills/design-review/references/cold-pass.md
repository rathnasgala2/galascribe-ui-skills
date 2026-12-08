# The cold first-use pass and the thirty-second judgement

Contents
1. Purpose of the cold pass
2. Setup
3. Running the pass
4. The thirty-second judgement
5. The four questions in depth
6. Notes format
7. Distortions to guard against
8. What to do when the pass fails
9. The cold pass for non-visual products
10. Re-running the pass on later rounds
11. Worked pass
12. Before and after

## 1. Purpose of the cold pass

A stranger will meet the product with no briefing. The cold pass reproduces that meeting once, on purpose, before the reviewer learns anything else.

It answers one question: without help, does a new person understand this and reach value?

It is the most reliable finding source in the review, and it can only be done once per reviewer per build. After that the reviewer is no longer a stranger. Do it first.

## 2. Setup

Do all of this before you look at anything about the product.

1. Do not read the spec, the code, the commit messages, the README or the presenter's notes.
2. Know only: the name, the device, and (if given) the one-line purpose. If the purpose was not given, do not ask yet.
3. Use a clean state: new account, no cookies, no saved data, default settings, default window size for the target device.
4. Pick the realistic entry point. A user arrives from a link, a store listing, an invite, or a search. Start there, not at the developer URL, if you can.
5. Prepare a notes file with the format in section 6. Start a timer you can see.
6. Close other tools. You may not look anything up inside the product to learn how it works unless a user could do the same.
7. Disable your own shortcuts, saved logins, extensions and autofill unless a user would have them.
8. Decide in advance the device state: phone portrait, laptop, or both. Do the pass once per primary device if the product targets both. Phone first if most users use phones.

## 3. Running the pass

Steps:
1. Arrive. Write your first sentence: what do you think this is, in your own words, from the first screen alone? Do not edit later.
2. Look. Record where your eyes went first, second, third. Record what you read, what you skipped.
3. Guess the next action. State it before doing it. Then do it. Record whether the guess was right.
4. Act. Use only visible controls. Do not use shortcuts, URL edits or developer tools.
5. Record every hesitation: a pause over two seconds, a backwards move, a repeated tap, a scroll to look for something, a reread.
6. Record every moment of surprise: something happened that you did not expect, good or bad.
7. Record every moment you read a sentence to learn what to do. Reading to learn what to do is a cost. Note which sentence.
8. Keep going until you reach a first useful result or give up. Give up after three minutes or three dead ends and record where.
9. At thirty seconds, mark your position in the notes and answer the four questions (section 5) in writing.
10. Continue to the first useful result. Record total time and total steps.
11. Only now read the spec or the presenter's brief. Compare your guess of the purpose with the real one.

Rules during the pass:
- Think aloud in the notes, not in analysis. No design theory yet.
- Do not forgive. If you were confused, it counts. Do not say "a user would probably work it out".
- Do not help yourself with knowledge of similar products if a stranger would not have it. Note when you used it: "I knew this pattern from X".
- Do not skip sign-up, permissions or consent. They are part of the first use.

## 4. The thirty-second judgement

Thirty seconds is a workable default for how long a stranger gives a new screen before deciding to continue, guess or leave. It is a practical test, not a measured law. Use the same limit every time so rounds can be compared.

At thirty seconds from arrival, stop and decide four things. See section 5. Then judge:

| Result | Judgement |
|---|---|
| Four yes answers | The start works. Move on |
| One no | A major finding. The fix goes in the list |
| Two no | A blocker. The first impression fails. Likely verdict is FIX at best |
| Three or four no | START OVER candidate for the entry experience. Check whether the rest can stand without it |

Note that the thirty seconds apply to arrival at each major entry, not only the home page:
- First arrival at the product.
- First arrival after sign-up.
- First arrival at a new feature.
- First return after a week away.

## 5. The four questions in depth

### 5.1 What is this for?

Pass: you can say in one sentence who it is for and what it does, and the sentence matches the real purpose.

Check:
- Read the headline, the first image and the first button. Do they agree?
- Cover the logo. Can you still say what it is?
- Write your sentence. Compare with the real one later. If they differ, the first screen misleads.

Failure signs: you guessed a different product; you said "it seems to be a platform"; you needed two screens to find out; the first words are about the company, not the job.

### 5.2 What is the one next thing to do?

Pass: you can point to one control that moves you forward, and it is the right one.

Check:
- Squint. What stands out? Is it the intended action?
- Count the equal-weight actions on the first screen. More than one primary is a finding.
- Check that the next thing is not a decision with many choices. A choice of ten paths is not a next thing.

Failure signs: you looked for something to click; two buttons look equally important; the main action is below the fold; the main action is a menu.

### 5.3 Did I reach a first useful result?

Pass: within the pass you got something of value: a created thing, a shown answer, a visible change. Setup alone is not a result.

Check:
- Define the first result before you start (from the purpose). Examples: a first note saved, a first page published, a first message sent, a first report seen.
- Count steps and decisions to reach it.
- Check whether you had to supply information the product could have defaulted or looked up.

Workable defaults for a simple product: first result within three steps after arrival, no account needed before the first value if it can be avoided, no decision between more than three choices before it.

Failure signs: the pass ended in settings; you were asked to configure before you could try; the first result is an empty state with no guidance.

### 5.4 Did anything block or surprise me?

Pass: nothing stopped you, and nothing happened that you did not expect.

Check:
- Permission prompts with no reason shown.
- Modals that appear before you have context.
- Forms that reject input with no explanation.
- Waits over one second with no feedback.
- Layout shifts, jumps, flashes.
- Dead controls, controls that do nothing, controls that do something unexpected.
- Pages that need a refresh.

Positive surprises count too, and are worth noting under what works.

## 6. Notes format

Keep notes in this shape. They feed the report directly.

```
Cold pass: [build, device, network, date]
Entry point: [where I started]
Stated purpose: [as given, or "not given"]

0:00 First sentence: this looks like ...
0:00 Eyes went to: ...
0:05 Guess: I will tap ... Result: ...
0:12 Hesitation: ... (why)
0:20 Surprise: ...
0:30 STOP. Four questions:
  For: yes/no, my sentence is ...
  Next: yes/no, the control is ...
  Result: yes/no, defined as ..., steps so far ...
  Block/surprise: yes/no, what ...
...
Total time to first result: ...
Steps: ...  Decisions: ...  Reading-to-learn moments: ...
Real purpose (read after): ...  My guess matched: yes/partly/no
```

Keep timestamps rough. A note without a time still helps.

## 7. Distortions to guard against

| Distortion | Effect | Guard |
|---|---|---|
| You read the spec first | You cannot find the confusion | Order matters. If you did, say so and note which findings are weaker |
| You are an expert in the domain | You pass things a novice would fail | State who you are simulating. Note jargon a novice would not know |
| You know the builders | You excuse things | Review as a stranger who owes nothing |
| You are tired of long reviews | You miss small stumbles | Do the cold pass first, when fresh |
| You skip sign-up or consent | You miss the worst friction | Do them in full with a real-looking identity |
| You test only on desktop | You miss phone problems | Run the pass on the primary device first |
| You are on fast network | You miss waits | Repeat the first thirty seconds on a throttled connection |
| You are charmed by one detail | You rate the whole higher | Score each of the four questions separately |
| You judge intent, not behaviour | You credit what they meant | Only what happened counts |
| You treat "I worked it out" as a pass | You excuse costly guessing | If you had to work it out, it is a finding. Note the time it took |

## 8. What to do when the pass fails

If two or more of the four questions are no:
1. Do not move to polish findings. They will not matter until the start works.
2. Name the cause: wrong headline, too many options, no primary action, a gate before value, unclear purpose, slow load.
3. Propose the smallest change that would flip the answer. Prefer cutting to adding.
4. State what the first screen should say in one sentence, and what the one action should be.
5. Put it first in the report's reasons.
6. In the next round, re-run the cold pass with a different reviewer if you can, because you are no longer a stranger.

If you are the only reviewer and you have seen the product before: say so, and substitute a proxy. Ask a fresh reader (an agent with no context) to look at screenshots of the first screen only and write what they think it is. Mark this as weaker than a true cold pass.

## 9. The cold pass for non-visual products

| Product | Arrival | First result |
|---|---|---|
| Command line tool | Run with no arguments, then help output | One useful command executed |
| API | Read only the top of the docs, then call it | One successful call returning real data |
| Library | Read only the first example, then use it | A small real program that works |
| Email or message flow | Receive the first message cold | The reader knows what to do and does it |
| Voice or chat product | First turn | A useful answer with no setup |
| Installer or package | Run the install line | The tool runs and says what to do next |

Same four questions. Replace "screen" with "output", "message" or "page of docs".

For error output: read the first error as a stranger. Does it say what happened, why, and what to do?

## 10. Re-running the pass on later rounds

You are no longer a stranger, so change something:
- Use a new account and new content.
- Use a different device.
- Have a fresh reviewer or fresh agent do the pass, or do the proxy test above.
- Time yourself again. Compare the time to first result with the last round.
- Check that the fixes from the last round improved the answers, not only the screens they touched.
- Look for regressions: things that passed before and fail now.

## 11. Worked pass

Product: an invented note app. Purpose given: capture quick notes on a phone.

```
0:00 First sentence: this looks like a team workspace tool, maybe wiki.
0:00 Eyes went to: a big illustration, then three tabs, then a Get started button.
0:04 Guess: tap Get started. Result: asks for email and a team name.
0:12 Hesitation: team name. I do not have a team.
0:20 Surprise: asked to pick a plan before seeing the product.
0:30 STOP.
  For: no. I guessed workspace tool. Real purpose is quick notes.
  Next: yes. Get started.
  Result: no. No note yet. Three screens of setup.
  Block: yes. Team name, plan choice.
```

Judgement: three no answers. First impression fails. Likely cause: the entry is built for teams while the purpose is a single person's quick note. Smallest change: open on a blank note with the cursor ready, ask for an account only when the note is saved.

## 12. Before and after

Writing the pass:
- Before: "The onboarding seems a bit long."
- After: "At 0:30 I had seen three setup screens and no note. The team name field has no use for a single user."

Answering question one:
- Before: "It is clear enough."
- After: "I said: a team workspace. The real purpose is quick personal notes. The headline mentions teams. Change the headline."

Reporting the pass:
- Before: "First impression: good."
- After: "First impression: fail. For: no. Next: yes. Result: no. Block: yes. The first screen asks for a plan before it shows a note."
