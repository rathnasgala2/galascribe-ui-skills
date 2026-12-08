# Mobile and accessibility

Contents
1. Mobile is a set of trade-offs
2. Affordances without hover
3. Touch targets and spacing
4. The cost of flat design
5. Speed
6. Deep links and the full site
7. Mobile navigation patterns
8. Forms on mobile
9. Testing on real devices
10. Accessibility as part of usability
11. The few fixes that matter most
12. Quick checks and tools
13. Examples
14. Mobile apps: delight, learnability, memorability
15. Mobile-first, responsive, and testing logistics
16. Starting accessibility work
17. Trade-offs

## 1. Mobile is a set of trade-offs

Small screens force choices. Every choice has a cost; make it on purpose.

| Trade-off | Cost | Rule |
|---|---|---|
| Less room versus more content | Hidden content is not found | Keep the key task and the key facts visible; demote the rest |
| Hidden menu versus visible nav | Hidden items are used much less | Show the top two or three actions; hide the rest |
| Large targets versus density | Fewer items per screen | Targets win; scroll is cheap, mis-taps are not |
| Simple layout versus power | Advanced features buried | Provide depth by one tap, not by removal |
| Short pages versus long scroll | Scrolling is easy on touch | Long vertical pages are fine; horizontal scroll is not |
| Fast load versus rich media | Waiting costs goodwill | Lean assets first |

Principles:
- People want the same things on a phone as on a desktop, often with more urgency (find a place, check a time, pay). Do not assume mobile users want less.
- Do not remove features and call it mobile design. If a task exists on desktop, a phone user will try it.
- The phone is a context, not a person: the same visitor uses both.
- Design for one-thumb, one-hand, glare, interruption and a weak connection.

## 2. Affordances without hover

Hover does not exist on touch. Anything that depended on hover must be rethought.

Rules:
- Never put essential information or navigation behind hover (tooltips with prices, dropdown-only menus, hover reveals).
- A visible default state must say "this is clickable": colour, underline, border, arrow.
- Cursor changes are not a cue on touch.
- Provide a visible pressed state on tap (colour or scale change within about 100 ms).
- Replace hover tooltips with visible hints, inline text, or an info button that opens on tap.
- Replace hover dropdowns with tap-to-open, where the parent is also a link.
- Do not trigger actions on touch start; trigger on touch end so a scroll gesture does not fire a tap.
- Gestures (swipe, pinch, long press) are hidden by nature. Always provide a visible alternative control.

Test: use the page with the hover rule removed (in browser dev tools set pointer to coarse). Is every function still reachable and discoverable?

## 3. Touch targets and spacing

Workable defaults:
- Minimum target size 44 by 44 CSS pixels (a common platform guideline; WCAG 2.2 requires at least 24 by 24 as a floor with spacing rules).
- At least 8 px of space between neighbouring targets; more for destructive actions.
- Text links in running text are hard to tap: increase line height, or avoid dense link lists.
- A small visual icon can have a larger hit area with padding.
- Place frequent actions where a thumb reaches (lower half of the screen on large phones) when it does not break conventions.
- Keep destructive actions away from the common thumb path, and add confirmation or undo.

```css
.icon-btn { min-width: 44px; min-height: 44px; display: inline-grid; place-items: center; }
.nav a { display: block; padding: 12px 8px; }
.list-links li + li { margin-top: 8px; }
```

## 4. The cost of flat design

Flat design removes shadows, gradients and borders. It looks clean. It often removes the cues that say "this is clickable".

Costs:
- Buttons that look like text, text that looks like buttons.
- Cards with no sign they respond.
- Icons that could be decoration.
- Less visible focus and pressed states.

Rules:
- Keep flat visuals only when a different cue stays: colour fill for buttons, underline or colour for links, border or arrow for cards, a visible focus ring.
- Do the clickability check from the first-law file: can a newcomer point at everything clickable in five seconds?
- Remove nothing that carries meaning.

Before/after:
```css
/* flat, ambiguous */
.btn { color: #2a6; background: none; border: 0; }

/* flat, clear */
.btn { color: #fff; background: #1b6b4a; border-radius: 6px; padding: 12px 20px; }
.btn:active { background: #14523a; }
.btn:focus-visible { outline: 3px solid #1b6b4a; outline-offset: 2px; }
```

## 5. Speed

- Slow pages drain goodwill faster on mobile (weaker connection, battery, attention).
- Workable targets: first meaningful content in about 2 to 3 seconds on a mid-range phone on a typical mobile connection; interaction response under 100 ms (workable defaults, not laws).
- Cut: large images, unneeded scripts, web fonts beyond need, third-party widgets, auto-play media.
- Serve responsive images with sizes; lazy-load below the fold, not the main image.
- Show something quickly (text first, skeletons for known layouts) and a progress indicator for waits over about one second.
- Do not block with a full-screen interstitial.
- Measure on a real phone and a throttled connection, not only on a fast laptop.

## 6. Deep links and the full site

- A shared link opens one page. That page must work on its own, with navigation back to the site, including on mobile.
- Do not redirect deep links to the home page or an app install page.
- If an app exists, offer it with a small banner that is easy to dismiss and never blocks content.
- Provide a way to the full desktop site only if the mobile site lacks content; better, remove the gap.
- URLs should be stable and readable; keep the same content address on all devices.
- Keep content parity: what a visitor can find on desktop should be reachable on mobile.

## 7. Mobile navigation patterns

| Pattern | Use when | Cost |
|---|---|---|
| Visible bottom bar (3 to 5 items) | App-like sites with a few core areas | Limited items |
| Visible top links (2 to 3) plus a menu | Content sites with a main task | Others hidden |
| Hamburger menu | Many sections, secondary importance | Lower discovery; pair icon with the word "Menu" |
| Tab bar scroll | A few peer views | Needs edge cue |
| Search first | Large catalogues | Needs good results |

Rules:
- Label the menu button with a word if space allows.
- Put the most important task outside the hidden menu.
- Keep the same names as on desktop.
- Keep the logo and a way home in view.
- Keep the menu open state clear and closable (a close button, a tap outside).
- Mark the current location in the menu.
- Avoid nested accordions beyond two levels.

## 8. Forms on mobile

- One column, label above the field.
- Use the right input type (`type="email"`, `inputmode="numeric"`, `autocomplete` attributes) for the right keyboard and autofill.
- Font size at least 16 px in inputs to avoid zoom on iOS.
- Avoid dropdowns for long lists; use search or autocompletion.
- Default and remember values; skip optional fields.
- Keep the submit button visible or at the end of a short form; label it with the result.
- Show errors next to the field in text; keep input after an error.
- Allow paste into all fields, including passwords and codes.

```html
<label for="phone">Phone</label>
<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel">
```

## 9. Testing on real devices

- Emulators miss touch accuracy, glare, one-handed use, real speed and keyboards.
- Test on at least one small phone (about 360 px wide) and one large, one iOS and one Android if the audience uses both.
- Run the key tasks yourself, then with three real people holding their own phone if possible, using their own settings (large text, dark mode, zoom).
- Observe: mis-taps, hesitation at hidden menus, pinch zooming, rotating the phone, giving up on forms.
- For moderated mobile tests use a screen-share or a camera pointing at the phone; if neither, watch in person and write down the finger path.
- Check landscape, large text settings, and the on-screen keyboard covering fields.
- Test at 320, 375, 390, 430 px widths in the browser as a minimum before real devices.

## 10. Accessibility as part of usability

Accessibility and usability overlap. A page that works for people using a keyboard, a screen reader, zoom or low vision is nearly always clearer for everyone. Many "edge" cases are ordinary: a bright sun, a broken arm, a noisy train.

This section is not an audit. It lists the few fixes that give most of the benefit.

## 11. The few fixes that matter most

1. Real text and real structure. Use headings in order, lists as lists, buttons as `<button>`, links as `<a href>`. Page has one `<h1>`.
2. Labels for every form field (`<label for>`), not placeholders alone. Errors in text, tied to the field.
3. Text contrast at least 4.5:1 for body text (3:1 for large text and UI borders).
4. Visible focus on every interactive element. Never remove the outline without a replacement.
5. Everything reachable and usable by keyboard, in a logical order. No traps.
6. Meaningful alt text on informative images; empty `alt=""` on decorative ones.
7. Do not use colour alone to convey meaning (errors, current location, status). Add text or an icon.
8. Allow zoom and text resizing. Never disable pinch zoom. Layout survives 200 percent zoom without loss of content.
9. Skip link to the main content at the top of the page.
10. Captions or transcripts for video and audio; no auto-play with sound.
11. Respect reduced motion: `prefers-reduced-motion`.
12. Clear link text that makes sense out of context.
13. Page title and language set (`<title>`, `<html lang>`).
14. Target size at least 24 by 24 CSS px with spacing (44 preferred).

## 12. Quick checks and tools

- Tab through the page with the keyboard only. Can you reach, see and use everything? Is the order logical?
- Zoom to 200 percent and 400 percent in the browser. Does it still work?
- Turn on a screen reader briefly (VoiceOver, NVDA) and listen to the first screen.
- Run an automated checker (browser audit tools such as Lighthouse, axe) as a first pass. They find only a share of issues; manual checks are required.
- Check contrast with a contrast checker on text and UI boundaries.
- Use dev tools to emulate reduced motion, forced colours, and vision deficiencies.
- Include at least one participant who uses assistive tech in the test rounds when the audience may include them.

## 13. Examples

### Labels and errors
Before:
```html
<input placeholder="Email">
<span style="color:red">Error</span>
```
After:
```html
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" aria-describedby="email-err" aria-invalid="true">
<p id="email-err" class="error">Enter an email like name@example.com.</p>
```

### Focus
Before: `*:focus { outline: none; }`
After:
```css
:focus-visible { outline: 3px solid #1b6b4a; outline-offset: 2px; }
```

### Skip link
```html
<a class="skip" href="#main">Skip to content</a>
<main id="main">...</main>
```
```css
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 8px; top: 8px; background: #fff; padding: 8px; }
```

### Colour alone
Before: red border means error. After: red border plus an icon and the words "Enter a valid date".

## 14. Mobile apps: delight, learnability, memorability

An app is judged on three things beyond "can I do the task".

- Delight: small touches that make people smile (a clever transition, a satisfying gesture). They are welcome, but never at the cost of the task. A novel gesture that people must discover is a cost, not a gift.
- Learnability: how fast a first-time user works out what to do. Aim for self-evident; where it cannot be, give training at the point of use (a short hint the first time, not a tour before the first screen). Even good training is skipped, so do not rely on it alone. Make the first task doable without any of it.
- Memorability: a person who learned the app, then left for two weeks, can use it again without relearning. Hard-to-remember gestures and hidden modes lose these people, and they stop opening the app. Prefer visible controls with words; keep unusual gestures as shortcuts, never the only route.

Rules:
- Fun and usability trade off. When a playful idea makes a task harder to learn or recall, simplify it or give it an obvious alternative.
- Multi-level structures and unconventional functions raise the learning cost. Flatten, or label each level plainly.
- Test learnability with first-time users and memorability by bringing back a participant after a gap, or asking an experienced participant to do an uncommon task from memory.
- A tutorial overlay is a sign of an unclear design. Fix the design first; keep the overlay brief and skippable.
- Signs of a control (what it does) and the cue that shows it can be used are different jobs. Give each control both: a visible cue that it responds, and a label or icon that says what it does. Flat styling often loses the first.

## 15. Mobile-first, responsive, and testing logistics

Mobile-first: design the phone layout before the desktop one. The small screen forces a ranking of what matters, and that ranking improves the large layout too. It does not mean desktop gets less; it means the order of decisions starts with priorities.

Responsive and adaptive layouts:
- Both adjust one content set to the screen. They are hard to do well, and the failure is usually a desktop layout squeezed down, or a phone layout stretched up.
- Set break points where the content breaks, not at device names. Check every width between 320 and 1440 px.
- Do not hide what carries an affordance (a menu button, a cue that a row is tappable) in the name of tidy.
- Watch the "long story over many tiny pages" trap: splitting an article across several screens to fit saves nothing and makes people lose their place. Let long text scroll.

Testing mobile in sessions:
- The observers need to see the screen and the finger. Point a camera at the device, or fix a small camera to the device so participants can hold it as they normally would. A fixed stand makes people hold it unnaturally.
- Show the screen and the taps first; the participant's face is secondary.
- Use the participant's own phone where possible, with their own settings, and have them think aloud as usual.
- Record on the device if the tool exists (screen recording), as a second source, not a replacement for watching the hands.
- Expect more problems from touch and keyboard overlap than from layout; watch for them.

## 16. Starting accessibility work

Reasons teams give for skipping it: few people are affected, it is a lot of extra work, and it ruins the design. None holds. Many people have a temporary or situational limit, the basics are cheap when built in from the start, and plain, clear design is usually the accessible design. Still, tools and processes are harder than they should be, so budget time.

Do these four things first:
1. Fix ordinary usability problems. Anything that confuses a sighted mouse user confuses a screen-reader user more.
2. Watch or read about real screen-reader use. Spend ten minutes with a screen reader on your own page. Better, include a participant who uses one in a test round.
3. Learn the basics from a complete accessibility guide, not scattered tips.
4. Build in the short list in section 11: alt text, heading structure, labelled forms, skip link, keyboard access, contrast, accessible templates.

Further rules:
- Prefer accessible starting templates and components over adding fixes later.
- Check headings with a headings outline: one level-one heading, levels in order, headings that make sense when read alone.
- Run an automated validator, then do the manual checks in section 12.
- Laws may require conformance; check the rules that apply to your audience and region.

## 17. Trade-offs

| Conflict | Resolution |
|---|---|
| Compact UI versus 44 px targets | Use larger hit areas with padding; reduce visual clutter, not target size |
| Brand colours versus contrast | Adjust the text or background tone until 4.5:1 |
| Flat look versus clickable cues | Keep one cue (fill, underline, border) |
| Rich media versus speed | Load the key content first; defer the rest |
| Hidden menu versus visible nav | Show primary actions, hide secondary |
| Custom controls versus native | Use native unless a clear gain; custom needs full keyboard and labels |

For native iOS patterns use apple-platform-ui; for small touch interactions use interaction-details.
