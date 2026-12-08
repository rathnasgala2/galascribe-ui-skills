# Machine learning, generative AI, Mac Catalyst

Contents:
1. Machine learning features: define the role first
2. Feedback: explicit, implicit
3. Calibration
4. Mistakes and corrections
5. Multiple options
6. Confidence and attribution
7. Limitations
8. Generative AI: principles, transparency, privacy
9. Generative AI: inputs, outputs, improvement
10. Mac Catalyst: idiom, navigation, input, layout, menus

These rules apply to any app or web UI with suggestions, recommendations, auto-actions or generated content, not only Apple apps.

## 1. Machine learning features: define the role first

Before designing the UI, place the feature on five axes. Each axis changes how careful the UI must be.

| Axis | Rule |
|---|---|
| Critical or complementary | If the app still works without the feature, it is complementary. If not, it is critical. The more central the feature, the more people expect accurate, reliable results. Secondary features get more forgiveness. |
| Private or public | The more sensitive the data, the worse a wrong result feels. A wrong health suggestion causes anxiety and lost trust. A wrong music pick is trivial. Sensitive features must prioritize accuracy. Protect privacy for all data, always. |
| Proactive or reactive | Proactive results appear unasked. People tolerate low quality less, so set a higher quality bar and use extra data to reduce irrelevance. Reactive results appear on request or action and help the current task. |
| Visible or invisible | With a visible feature people judge reliability as they choose from results. An invisible feature cannot show its reliability or collect feedback, because people may not know it exists. |
| Dynamic or static | Dynamic features improve as people use them and usually carry feedback UI. Static ones improve only with app updates. |

Models change slowly. Expect to change data and metrics if the experience must change. You cannot script a reaction to each case, so design by teaching the app how to read data and respond.

## 2. Feedback: explicit, implicit

### Explicit feedback
Explicit feedback is an answer to a specific request from the app. Favoriting and social reactions are NOT explicit feedback. People use them for their own goals, so they count as implicit.

- Ask only when necessary. It costs the person effort. Prefer implicit signals.
- Always voluntary. Say it helps, never make it feel required.
- Name each option by its consequence. Good: "Suggest less pop music", "Suggest more thrillers", "Mute politics for a week". Avoid vague words like "dislike" (no stated consequence, hard to translate).
- An icon may support the words. Never use an icon alone, it hides granularity and consequence.
- Offer several options, progressively more specific, so people can narrow what they mean.
- Act at once and persist. Hide the rejected content now and everywhere else in the app. Showing that the app remembers builds trust in giving feedback.
- Consider feedback about when and where to show a result, not only whether.

### Implicit feedback
Implicit feedback is behavior observed while people use the feature. It needs no extra work from people. Rules:
- Secure it. It can be sensitive.
- Tell people how information is collected and shared, and let them restrict the flow. Cross-app effects surprise people and cost trust.
- Do not let it shrink exploration. It reinforces past behavior and can worsen the long-term experience.
- Use several signals. One action (view, share, add to album) does not prove liking.
- Withhold private or sensitive suggestions. Devices and accounts are shared.
- Weight recent signals. Fall back to history only when recent data is missing.
- Update at the pace of the person's mental model. Typing suggestions update instantly. Song picks that churn constantly feel rushed.
- A UI change (even moving a button) changes the signals. Account for that when reading them.
- Beware confirmation bias. People only act on what they can see. Never rely on implicit signals alone.

## 3. Calibration

Calibration is a setup step where people give data the feature needs (Face ID scan).
- Use it only if the feature cannot work without it. Otherwise use implicit or explicit feedback.
- Secure the data. Say why it is needed, stress what the feature does and not how it works.
- Collect the minimum. Ask once, early. Exception: calibration tied to an object, not the person (a new baseball field).
- Make it quick: ask for a few key items and infer the rest. Do not ask for facts people must look up. Do not ask for hard actions.
- Give an explicit goal and show progress (Face ID tick marks fill as scanning proceeds).
- If progress stalls, help immediately with an actionable step. Never imply fault. Never leave people without a next step.
- Confirm success and give a clear path into the feature.
- Allow cancel at any time with no judgment and no "canceled" message. They can retry next time.
- Let people edit or remove their calibration data outside the calibration flow, at any time.

## 4. Mistakes and corrections

Mistakes are certain. Plan to anticipate them, help people handle them, and learn from them when that helps (learning can add unpredictability).

Patterns that address mistakes: multiple options, corrections, attribution, confidence, limitations, and both kinds of feedback.

- Match the remedy to the cost. Wrong keyboard suggestion: annoyance. Wrong route that misses a flight: serious. Offer tools that fit the seriousness.
- Make frequent or predictable mistakes easy to fix.
- Keep updating the feature as tastes and domain facts change, without work from the person.
- Prefer fixes that do not complicate the UI. Corrections and limitations blend in. Attributions are harder, and a wrong attribution magnifies the first mistake.
- Be most careful with proactive features. Mistakes there also make people feel a loss of control.
- Fixing one area can hurt another (better dog recognition, worse cat recognition). Expect mistakes to shift as models change.

### Corrections
- Use familiar controls. Show the steps the app took so people reuse the same controls (Photos highlights the crop controls it used).
- Show corrected content immediately and persist it so it is never needed twice.
- Let people correct a correction, again immediately and persistently.
- Keep correction effort below doing the task by hand, or people stop using the feature.
- Never lean on corrections to cover low-quality output.
- Learn from a correction only if that raises quality.
- Prefer guided corrections (a list of alternative texts) over freeform (adjust a crop freely). Combine both when it fits.

## 5. Multiple options

Several options give control and set realistic expectations. Contexts: suggested (proactive), requested (next steps), corrections.
- Prefer diverse options (Maps offers a toll-free, a scenic and a highway route). Balance accuracy with diversity.
- Do not offer too many. Each must be evaluated. Fit them on one screen without scrolling where possible.
- List the most likely first, ranked by confidence or context (time, place). Preselect it if sensible.
- Make options easy to tell apart: a short description that highlights the difference. Group into scannable categories when there are too many.
- Learn from selections to improve ranking. Repeating wrong results erodes trust.

## 6. Confidence and attribution

### Confidence
- Only show confidence if you verified that it tracks result quality (check thresholds, compare versions). Otherwise do not show it.
- Translate numbers into things people know. "97% match" says little. "Because you listen to pop" is actionable.
- Where attribution does not help, order results so rank implies confidence. If you must show it, use categories ("high chance", "low chance").
- Show numbers only where people expect them: weather, sports, polls, science.
- Prefer actionable wording over numbers ("Good time to buy", "Consider waiting").
- Change the presentation by threshold. Photos shows a person's photos directly at high confidence and asks to confirm at lower confidence.
- Below a quality threshold, show nothing, especially for proactive suggestions.

### Attribution
Attribution states the basis of a result without explaining the model ("Because you've read mysteries"). Use it to change behavior, soften mistakes, build a mental model and build trust.
- Use it to distinguish results in a set of options.
- Not too specific (feels like surveillance), not too general (feels impersonal).
- Factual and objective. "Because you've read nonfiction", not "Because you love nonfiction". Never imply knowledge of emotions, tastes or beliefs.
- No technical or statistical jargon, except where the result itself is statistical.

## 7. Limitations

Every feature has things it does poorly or not at all. A gap between expectation and ability looks like a defect.
- Rare but serious limitation: tell people before use (marketing, or in context). Minor limitation: set expectations with hints.
- Show how to get the best results: placeholder text that hints at what can be searched ("Photos, People, Places..."), live guidance (Memoji suggests better lighting or moving closer), alternatives instead of an empty result.
- Explain why a result is poor (Memoji says it does not work well in the dark), so it does not feel random.
- Tell people when a limitation is removed so they return to interactions they had avoided.

## 8. Generative AI: principles, transparency, privacy

Small input changes, or the same input twice, can give very different outputs. Prototyping is easy. A robust feature is hard.

- Design for responsibility: inclusive, careful, private.
- Keep people in control. Honor in-scope requests. Let them dismiss, revert or retry output. Say clearly when and where AI is used.
- Be inclusive. Models favor common patterns and can stereotype. When generating images or text about people, ask for the details instead of inferring gender, culture or relationships. Test with diverse people.
- Offer generative features only where they give clear value (time saved, better communication, creativity).
- Keep a good experience when the feature is unavailable or declined. Offer a non-AI fallback when possible (Genmoji next to ordinary emoji, notification summaries next to reading the notifications).

Transparency:
- Say where AI is used. Never pass AI content or chat as human. Follow disclosure regulations in each region you ship in.
- State what the feature can and cannot do: a brief tutorial, curated starter suggestions for open prompts and search bars, known limits up front, how to get good results, why poor results happen.

Privacy:
- Pick the model type to fit. On-device: private, fast, offline. Server: more power and larger context. Weigh privacy with capability and performance. For server use, process locally first, share the minimum, tell people data may leave the device, show what is shared, and say what is stored or used for training.
- Ask permission before using personal information and usage data. Use the minimum, offer a clear opt-out, get explicit permission for sensitive data used for improvement or storage. Check third parties' privacy practice. Outputs can leak sensitive data. Some data categories have stricter laws, so check them.
- Explain data use in short, specific, plain words, including whether it trains the model.

Models and data:
- Evaluate model capabilities early. Availability can depend on device, network, battery, and (for the on-device Apple model) a compatible device with Apple Intelligence on.
- Pick datasets deliberately: diverse subject matter, known source, licenses for data you do not own, time to test for bias and misinformation.

## 9. Generative AI: inputs, outputs, improvement

Inputs:
- Guide with diverse predefined example inputs.
- Hallucination: models can invent plausible, wrong facts (dates, people). Say outputs may contain errors. Scope tightly. Do not ask for facts unless verified, current data is available. Do not use AI output where an error could harm.
- Ask for confirmation before significant, irreversible or hard-to-undo actions. Do not automate destructive actions (deleting photos) or purchases. Follow model usage policies and local AI rules.

Outputs:
- Put Edit, Undo, Retry or Adjust near generated content. Show clearly that a person's adjustment took effect.
- When a request is blocked or poor, coach: Image Playground answers "Unable to use that description." Offer example requests that work.
- Test misuse and edge cases: out-of-scope, vague, badly phrased, sensitive, controversial, harm-seeking. Write policies, then test them.
- Reduce copyright risk: build on models that protect against it, curate inputs (pre-approved prompts), tell the model to avoid mimicking specific content or styles.
- Latency: non-generative models are fast enough for real time. Generative ones are slower. Show a loading state or generate in the background.
- Give specific progress text: "Finding substitutions for ingredients", not "Processing...". On failure say what happened in plain words with a next step.
- Consider several meaningfully different results (Image Playground shows several images) to give control.

Improvement:
- Plan updates. Some (blocked word lists) can ship without an app release. Retest and re-prompt when changing base models. Test every model update.
- Collect optional feedback: a quiet, clear spot that does not interrupt, with thumbs up and down, plus a detailed route for complex issues. Act on it quickly.
- Keep the model separate from the UX so the model can be swapped later.
- No extra platform rules for any Apple platform.

## 10. Mac Catalyst

Catalyst builds a Mac app from an iPad app. It suits iPad apps that already support drag and drop, keyboard navigation and shortcuts, Split View and other multitasking (groundwork for window resizing), and multiple scenes (become multiple windows). It fits poorly when the essentials need gyroscope, accelerometer, rear camera, HealthKit or ARKit, or when the core is marking, handwriting or navigation.

You get automatically: pointer interaction, keyboard focus and navigation, window management, toolbars, rich text copy and paste and edit menus, file management, menu bar menus, app settings in system Settings. System UI turns Mac-like: split view, file browser, activity view, form sheet, contextual actions, color picker.

### Choose an idiom
- Default is "Scale Interface to Match iPad" (iPad idiom). Views and text scale to 77%. The 17pt iPad baseline text becomes 13pt. Less detail, little layout work.
- Mac idiom: renders at 100%, sharper text and art, more Mac-like controls, better performance and lower power for graphics-heavy apps. Best for text-heavy, art-heavy or animated apps. Costs layout, text and image work.
- With the Mac idiom: audit the layout, use a separate asset catalog for Mac, adjust font sizes (100% can look too large), use text styles not fixed sizes, avoid fixed view and layout sizes, and keep appearance customizations to those that exist on both iPadOS and macOS.

### Do more than show the iPad layout in a window
Navigation:
- iPad split view (2 or 3 columns) maps well. A tab bar becomes a split view with a sidebar (best, consistent across iPad and Mac, each tab's contents visible) or a segmented control (fine for flat hierarchies).
- List top-level tab items in the View menu for quick access.
- Offer Next and Previous buttons besides swipe gestures for paging, for pointer and keyboard users.

Input:
- Tap becomes click (left or right click for mouse). Touch and hold becomes click and hold. Pan becomes click and drag. Pinch and rotate pass through on a trackpad. Pinch and rotate go to the view under the pointer, not under each touch.

Icon: make a macOS version of the app icon with the lifelike Mac rendering style, consistent with other platforms.

Layout:
- Use more columns. Use regular width and height size classes and reflow to side by side on resize.
- Use an inspector next to content instead of a popover.
- Move toolbar controls into the window toolbar, and list their commands in the menu bar.
- Top-down flow: key actions and content near the top.
- Move buttons off the side and bottom screen edges. Edge reach is an iPad ergonomic need that does not apply on Mac.

Menus:
- Mac users expect every command in the persistent menu bar. iPad apps hold commands in the UI or the Command-key shortcut sheet.
- Existing menu-revealing buttons and context menus convert automatically. Add custom app menus through the menu builder, and keyboard shortcuts through key commands. Add context menus to more objects, since Mac users expect one on every object.
