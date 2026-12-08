---
name: showpiece-effects
description: "Chooses and builds one fitting showpiece effect for a marketing or story page, and says no when an effect would hurt. Use when asked to make the landing page feel alive, add a wow moment, build a hero animation, add a scroll animation, a cursor effect, kinetic type, a shader or 3D piece, a page transition, or to dress up a portfolio, agency, launch, event, hospitality or brand site. Holds a curated catalogue of about 150 effects with cost, touch and reduced-motion notes, a finder script, selection tables, build recipes and guardrails. Not for product screens: dashboards, forms, settings, checkout, docs and daily-use tools."
---

# Showpiece effects

Pick one effect that carries the message of a page, build it so it degrades well, and refuse extra effects. The default answer to "add some animation" is one effect or none.

The catalogue in `references/effects.json` holds curated effects. Each has a group, a cost tier, a technique, the page types it fits, a role, a touch behaviour, a reduced-motion fallback, risks and a weight. It is searched with `scripts/find_effect.py` (see "Using the finder" for how to run it), or read through `references/effects-index.md`. Never read the whole file into context.

## First step: read the matching reference file

This file holds the defaults and the values for common tasks: budgets, thresholds, the standard code patterns and the selection limits. The reference files hold the full tables, the less common cases and the worked examples. Read the matching one when the task goes beyond what is here, and always before you build a recipe that is not shown in this file. They are in the `references` folder inside this skill's base directory, which is shown on the "Base directory for this skill" line when the skill loads. Open each one by its full path: that base directory, then `/`, then the path below. A bare `references/...` path is looked up in the user's project and will not be found. In your report, name the files you read.

| File | Read it when |
| --- | --- |
| `references/build-scroll.md` | Scroll-scaling hero, pinned horizontal track, SVG path draw, scroll-spy rail, velocity skew, count-up, image-sequence scrub |
| `references/build-cursor-and-type.md` | Magnetic button, cursor ring and label, tilt card, spotlight reveal, text splitting, masked reveal, text scramble, variable font scrub, marquee |
| `references/build-media-and-transitions.md` | Before and after slider, View Transitions shared-element, clip-path wipe, card flip, coverflow, pixel dissolve, hotspots, video scrub |
| `references/build-shader-3d-and-ambient.md` | WebGL distortion with full lifecycle, lazy Three.js scene, particle canvas, grain, gooey filter, grid floor, animated border |
| `references/choosing.md` | Always, before choosing. Decision tables, counts, pairings and when to say no |
| `references/guardrails.md` | Always, before saying done. Budgets, accessibility, reduced motion, touch, degrade path, tests |
| `references/effects-index.md` | One line per effect. Read it whole when the script cannot run |
| `references/effects.json` | Only through `scripts/find_effect.py`, or one entry by id (see "Using the finder") |

## When to use / when not

Use it when the page is a place people visit to decide or to be impressed, not to do work:

- Portfolio, agency, studio, launch, campaign, event, hospitality, editorial or product-story pages.
- A hero that feels flat and needs one memorable moment.
- A request that names an effect: scroll animation, cursor effect, kinetic type, shader, 3D, parallax, page transition, before and after slider, marquee.
- A review of an existing page that already has several effects and feels heavy.

Do not use it, and say so plainly, for: dashboards, tables, admin and analytics; forms, sign-up flows, settings, checkout, account pages; documentation and help centres; editors, inboxes, chat and anything used daily to get work done; any page where the visitor already knows what they want and wants it fast.

Nearby skills: `interaction-details` (small functional interactions), `usability-review` (why a flow confuses people), `visual-polish` (spacing, colour, hierarchy), `web-typography` (type), `design-review` (whole design), `intuitive-controls` (controls and layout). If the request mixes both, do the other skill first. An effect on a weak page makes it worse.

## Hard rules

These are not preferences. Each has a reason. If a request breaks one, change the request, not the rule.

1. **At most one signature effect per page and at most two supporting effects.** A signature can carry a page. A supporting effect is a small accent. Why: two competing effects cancel each other, cost adds up, and visitors stop noticing any of them.
2. **The page is complete and readable with the effect removed.** Why: effects fail (old browsers, blocked scripts, slow networks, assistive tech) and some visitors will never see them.
3. **The effect serves the message.** State in one sentence what it shows about the product. If you cannot, cut it. Why: decoration with no meaning reads as noise and trains people to ignore the page.
4. **Never hijack native scroll speed or direction** in a way that breaks keyboard, trackpad or assistive scrolling. No custom smooth-scroll libraries on the page scroller. Scroll-linked effects read the scroll position; they do not move it. Why: people rely on the way scrolling already behaves, and it is the main way to get through a page.
5. **Honour `prefers-reduced-motion` with a designed static state, not a blank.** Why: some people get sick from motion, and a blank space helps nobody.
6. **Define the touch behaviour before building.** Say whether it works, adapts (name the substitute) or drops. Why: much of the traffic has no cursor and hover never fires.
7. **The effect must not delay first paint of the main content.** Why: the effect is the extra; the content is the page.
8. **Load heavy code only when the effect is about to be seen.** Why: a visitor who never scrolls to it should never pay for it.
9. **Pause when off screen or the tab is hidden.** Why: loops burn battery and slow the rest of the page.
10. **Nothing flashes more than three times in any second.** Why: flashing can trigger seizures. Glitch and scan effects are the usual cause.
11. **Text stays real, selectable and readable.** Split text keeps its full sentence in `aria-label`. Contrast holds on the worst frame. Why: people search, copy, translate and listen to pages.
12. **Keyboard focus is never lost.** Anything that hides, replaces or moves an element with focus moves focus to the right place. Why: keyboard users lose their position otherwise.
13. **Stay inside the weight budget and the frame-rate floor,** and degrade when the floor is missed. The numbers are workable defaults in `references/guardrails.md`: tier budgets for code and assets, about 50 frames per second target on a mid-range phone, never below about 30 for more than a second. Why: a stuttering effect looks worse than no effect.

## Selection procedure

Follow `references/choosing.md` in order; stop at the first step that says to stop.

1. **Right place?** Visitors arrive once or rarely to decide, the page tells a story, it must be remembered, and it holds the same facts without the effect. Daily-use screens always get no.
2. **Write the sentence.** "This effect shows that the product ___." "Looks modern" or "is creative" means cut it.
3. **Goal.** Explain: scrollytelling-pin-swap, exploded-view. Compare: before-after-slider. Physical: turntable-viewer, image-sequence-scrub. Prove skill: one signature. Atmosphere: parallax-layers, film-grain. Date: split-flap-board, count-odometer. Long story: svg-path-draw. Click: magnetic-button, button-press-feedback.
4. **Page type** (candidates per type: `references/choosing.md` step 4), **device mix and budget** (tables below), then search the catalogue and read two or three full entries.
5. **Choose** one signature (or none) and up to two supporting. Check the pairs.
6. **Record** before building: the sentence, ids with cost and weight, touch behaviour, reduced-motion state, risks and handling, what you cut. Zero effects is a valid result; say why.

## Using the finder

Output is short on purpose. The scripts are in the `scripts` folder next to this SKILL.md. Run them with the full path: the skill's base directory (shown when the skill loads, or the folder this file is in) plus `scripts/NAME.py`. Do not rely on the current directory.

```
SKILL_DIR="/absolute/path/to/this/skill"
python3 "$SKILL_DIR/scripts/find_effect.py" --list
python3 "$SKILL_DIR/scripts/find_effect.py" --fit portfolio --role signature --max-cost js --touch-safe
python3 "$SKILL_DIR/scripts/find_effect.py" --group typography --max-weight 2 --count 8
python3 "$SKILL_DIR/scripts/find_effect.py" --query "scroll text reveal" --exclude-risk readability
python3 "$SKILL_DIR/scripts/find_effect.py" --id before-after-slider
python3 "$SKILL_DIR/scripts/find_effect.py" --check
```

If the script cannot be found or Python is not available, read `references/effects-index.md` (one line per effect), pick an id, then search `references/effects.json` for `"id": "THE-ID"` and read only the lines of that one object (20 to 45 lines). Never read the whole JSON.

| Option | Meaning |
| --- | --- |
| `--fit NAME` | portfolio, agency, product-launch, saas-marketing, ecommerce, editorial, event, game, hospitality, brand-campaign |
| `--group NAME` | scroll, cursor-hover, typography, media-gallery, transition, shader-3d, ambient-background, navigation, micro-feedback |
| `--cost` / `--max-cost` | css, js, canvas, webgl. Ordered css < js < canvas < webgl |
| `--role` | signature or supporting |
| `--max-weight N` | 1 to 5; load and runtime cost |
| `--exclude-risk NAME` | repeatable; motion-sickness, scroll-hijack, performance, readability, focus-loss, battery, seizure |
| `--touch-safe` | removes entries whose touch value starts with `drop` |
| `--query WORDS` | ranked keyword match on name, variants, summary, technique and group, in that order; matches word forms (rotate, rotating) and common synonyms (spin, mouse, photo); entries matching every word come first, otherwise it says it is showing partial matches |
| `--count N` | results to show; default 5 |
| `--id ID` | the full entry |
| `--list` | counts by group, fit, cost and role |
| `--check` | validates the catalogue; exit code 1 on failure |

Results for the same query come back in the same order. Equal matches are spread by a stable hash, not by the file order, so the first group in the file does not always win.

## Groups at a glance

Nine groups narrow a search: scroll, cursor-hover, typography, media-gallery, transition, shader-3d, ambient-background, navigation, micro-feedback. `micro-feedback` and `navigation` entries are accents, never the signature.

## Reading an entry

Check `summary` against the message sentence; `cost` against the budget; `fits` (outside it needs a reason); `touch` (`works`, `adapt` with a named substitute, or `drop`); `reducedMotion` is the static state to build; every `risk` needs a handling step; add `weight` (1 to 5) up against the ceiling. `role` `signature` can carry a page, `supporting` cannot.

## Values from the guardrails (workable defaults)

Budgets per tier. Pick the lowest tier that makes the message sentence true.

| Tier | Extra JS (gzipped) | Extra other assets | Notes |
| --- | --- | --- | --- |
| css | 0 KB | up to 100 KB images or fonts | Transform and opacity only |
| js | up to 10 KB | up to 300 KB | No layout reads in loops |
| canvas | up to 30 KB | up to 500 KB | Cap canvas size and device pixel ratio |
| webgl | up to 150 KB without a library; library cost is extra and must be lazy | up to 1.5 MB | Lazy only; still image fallback required |

| Topic | Value |
| --- | --- |
| Load | After the main content: `defer`, dynamic `import()`, or on intersection with `rootMargin` about 200 px. Preload nothing below the first screen |
| LCP and shift | LCP must not worsen with the effect. Images have dimensions; pinned stages reserve their height |
| Image sequence | Under about 2 MB total on phones; serve a smaller set to small screens |
| Animate | `transform`, `opacity`, and with care `filter`. Never `width`, `height`, `top`, `left`, `margin` |
| `will-change` | Only while on screen, on a few elements |
| Frame floor | About 50 fps on a mid-range phone; never below 30 for more than a second. Else degrade or cut |
| Degrade order | Lower the device pixel ratio, reduce the count, turn off blur, glow and trails, stop and show the still |
| Pinned run | At most about three viewport heights; add a skip link if long. Use `100svh`, not `100vh`, with a fallback |
| Touch | Targets at least 44 by 44 px. `touch-action: pan-y` on horizontal drag areas. No device-orientation effect without a permission tap |
| Scroll code | Passive listeners, one `requestAnimationFrame` per frame, write after read. Prefer CSS scroll-driven animation with a JS fallback behind a feature check |
| Flashing | At most three flashes in any second. Glitch and scan parts under one second, rare, small. Else use a fade |
| Looping | Over five seconds needs a visible pause control, whatever the system setting |
| Readability | Body text never moves. Headlines move once, then stop. Never `cursor: none`. Contrast holds on the worst frame |
| Focus | Move focus to the new content or back to the trigger when an effect hides or replaces the focused element. Hidden layers are `inert` or `hidden`. Escape closes. No focus traps |
| Canvas | Decorative canvas is `aria-hidden="true"`; a meaningful one has a text alternative |
| Data saver | Also lower quality when `navigator.connection && navigator.connection.saveData` exists |
| Heavy code | `import()` when the block nears the viewport; placeholder is a still of the same size; on error keep the still and log a warning |

Reduced-motion state to build for each effect type. Opacity and colour changes are generally safe; remove large movement, zoom, parallax and spin.

| Effect type | Reduced-motion state |
| --- | --- |
| Reveal on scroll | Content visible in place from first paint |
| Pinned scene | Normal stacked sections, each with its image |
| Parallax or velocity | Layers at rest |
| Looping ambient | One still frame, or nothing |
| Canvas or WebGL | The still image the canvas replaces |
| Transition between views | Instant swap, or a fade of 150 ms or less |
| Cursor follower | Native cursor only |
| Count-up | Final number |

## Standard code patterns

Copy these shapes exactly. Every effect needs all of them. Every start returns a stop function; an early exit returns `() => {}`.

Gates. Read them once at the top, and listen for changes on the reduced-motion one.

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const supportsSDA = CSS.supports('animation-timeline: view()');
const lerp = (a, b, t) => a + (b - a) * t;
reduceMotion.addEventListener('change', () => { /* stop or start the effect */ });
```

```css
@media (prefers-reduced-motion: reduce) {
  .effect, .effect * { animation: none !important; transition: none !important; }
}
```

Visible without JS: the markup holds the final state (final number, plain text, full-size image). JS adds the hidden state only after it knows the effect will run, and the stop function puts the visible state back.

```js
const stopReveal = (function () {
  const h = document.getElementById('h');
  if (!h || reduceMotion.matches) return () => {};      // text stays plain and visible
  const spans = splitText(h, 'words');                    // sets aria-label, spans aria-hidden
  spans.forEach(s => { const t = s.textContent; s.textContent = ''; const i = document.createElement('i'); i.textContent = t; s.append(i); });
  h.classList.add('is-split');                            // hidden state added by JS
  const io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) { h.classList.add('in'); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(h);
  return function stop() { io.disconnect(); h.classList.add('in'); };   // show the text, whatever the state
})();
```

```css
.reveal.is-split .wd { display: inline-block; overflow: hidden; vertical-align: top; }
.reveal.is-split .wd > i { display: inline-block; font-style: normal; transform: translateY(105%); transition: transform .7s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i) * 45ms); }
.reveal.is-split.in .wd > i { transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal.is-split .wd > i { transform: none; transition: none; } }
```

Do not animate text above the fold after first paint (flash of unsplit text). Add `padding-bottom: .1em` so `overflow: hidden` does not clip descenders. Split by word for non-Latin scripts.

Splitter (keeps the sentence for assistive tech):

```js
function splitText(el, mode) {            // mode: 'words' | 'chars'
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const parts = mode === 'chars' ? [...text] : text.split(/(\s+)/);
  let i = 0;
  const spans = [];
  for (const part of parts) {
    if (part === '') continue;
    if (/^\s+$/.test(part)) { el.append(part); continue; }
    const s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.className = mode === 'chars' ? 'ch' : 'wd';
    s.style.setProperty('--i', i++);
    s.textContent = part;
    el.append(s);
    spans.push(s);
  }
  return spans;
}
```

Scroll effect: native CSS first, JS fallback only when the native path is missing and motion is allowed.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .hero-media { animation: hero-grow linear both; animation-timeline: view(); animation-range: entry 0% cover 45%; }
    @keyframes hero-grow { from { transform: scale(.82); border-radius: 32px; } to { transform: scale(1); border-radius: 0; } }
  }
}
```

JS fallback for the hero (full code in `build-scroll.md` S1): exit with `if (!el || supportsSDA || reduceMotion.matches) return () => {};`. Otherwise add a passive `scroll` listener and a `resize` listener that schedule one `requestAnimationFrame` (`if (!raf) raf = requestAnimationFrame(update)`). In `update`, read `getBoundingClientRect` once, compute `p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.65)))` and set `--s` to `0.82 + 0.18 * p` and `--r` to `32 * (1 - p)`. The stop function cancels the frame and removes both listeners. Failure modes: scale over 1.2 on text, no `width` and `height` on the image.

Hover and pointer gate with a loop that stops when idle and tears down (cursor effects). Touch: show the plain element; keep colour change on hover and focus; `:focus-visible` styled.

```js
function createPointerLoop(onFrame) {
  const p = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
  let raf = 0, running = false;
  function move(e) { p.tx = e.clientX; p.ty = e.clientY; start(); }
  function frame() {
    p.x = lerp(p.x, p.tx, 0.15);
    p.y = lerp(p.y, p.ty, 0.15);
    onFrame(p);
    if (Math.abs(p.tx - p.x) < 0.1 && Math.abs(p.ty - p.y) < 0.1) { running = false; return; }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function onVisibility() { if (document.hidden) { cancelAnimationFrame(raf); running = false; } }
  addEventListener('pointermove', move, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  return function destroy() {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', move);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
```

Magnetic button: exit with `if (reduceMotion.matches || !finePointer.matches) return () => {};`, strength 0.25 (keep under about 0.3), label moves at half strength, pull range is the button's own box, reset on `pointerleave` and `blur`. Copy the rest from `build-cursor-and-type.md` C2.

Count-up: the markup holds the final number; `data-to` holds the target; `IntersectionObserver` threshold 0.6; 1200 ms, ease `1 - Math.pow(1 - p, 3)`; under reduced motion write the final number at once; use `font-variant-numeric: tabular-nums`; teardown writes the final number back. Copy the rest from `build-scroll.md` S6.

Lazy start and pause when off screen or the tab is hidden (use it for every loop, canvas and heavy import):

```js
function whenVisible(el, start, stop, margin = '100px') {
  let on = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !document.hidden && !on) { on = true; start(); }
    else if (!e.isIntersecting && on) { on = false; stop(); }
  }, { rootMargin: margin });
  io.observe(el);
  const vis = () => {
    if (document.hidden && on) { on = false; stop(); }
    else if (!document.hidden && !on) { io.unobserve(el); io.observe(el); }   // re-check visibility
  };
  document.addEventListener('visibilitychange', vis);
  return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); stop(); };
}
```

Degrade path for canvas and WebGL (full `watchFrames` code in `guardrails.md` section 8): a `requestAnimationFrame` loop averages frame time over 45 frames. Frames over 250 ms are ignored (hidden tab or freeze). An average over 24 ms calls `onSlow`, which steps quality down: level 1 `dpr: 1`, level 2 `count: 0.5`, level 3 stop and show the still. It returns a function that cancels the loop.

Teardown: keep every returned stop function and call it when the effect is removed or the route changes. Nothing may remain after it: no listener, observer or animation frame.

## Selection limits and pairs

Counts (hard limit): one signature at most, two supporting at most. A supporting effect never shares a section or an input with the signature. Count everything that moves from scroll or pointer, including hover states and marquees. Page-load fades and button hover colours do not count. Zero is allowed and often right.

| Budget | Max cost tier | Max total weight (a workable default) |
| --- | --- | --- |
| Tight (shared hosting, large mobile share) | css | 3 |
| Standard (the default when none is given) | js | 6 |
| Generous, desktop-led | canvas | 8 |
| Showpiece page, owner accepts the load | webgl | 9, and only one effect over weight 3 |

| Pair | Verdict |
| --- | --- |
| Scroll signature plus a cursor supporting effect | Good. Different inputs |
| Scroll signature plus type reveal on a different section | Good |
| Two scroll-driven effects in view together | No. Pick one |
| Shader or 3D signature plus grain or particles | No. Same layer |
| Cursor signature plus magnetic buttons | Only if one system (same easing and range). Else pick one |
| Kinetic type plus a moving background | No. Harder to read |
| Marquee plus any other motion in the same viewport | No |
| Pinned section plus a smooth-scroll library | No. Leave native scroll |
| Grain or noise plus video | Test contrast. Prefer no |
| Two effects with the same risk, such as both `motion-sickness` | No. Cut one |

| Situation | Rule |
| --- | --- |
| Phones over half the traffic, or unmeasured | Touch value starts with `works`; use `--touch-safe`; cursor effects become nothing, not a clone |
| Desktop-heavy, design-literate (portfolio, agency) | A cursor signature is acceptable; still write the touch state |
| Older devices or slow networks | Max tier css; no canvas or WebGL |
| Motion-sensitive audience | Opacity and colour changes; avoid `motion-sickness` and `seizure`; visible stop on loops |
| Corporate or regulated buyer | Quiet only: reveal, count-up, before-after. No glitch, flash or looping noise |
| Pricing or sign-up page | A count-up or a reveal at most; no signature |

Say no, give the reason, offer the alternative:

| Request | Offer instead |
| --- | --- |
| Effect on a product screen, form, dashboard, settings or checkout | `interaction-details` |
| Effects on every section, or an effect with no message or to hide weak content | One signature where the message is; `visual-polish`, `usability-review` |
| Custom smooth scroll or scroll hijack | Native scroll with a scroll-driven effect on top |
| Heavy 3D for a slow-network audience | A rendered still or an image sequence |
| Looping motion beside body text; flashing or fast-cycling colour | Move or stop it; a slow fade |
| "Make it feel alive" with no goal | Ask for the sentence from the selection procedure |

## Test checks

Run all of these before saying done. Write them as assertions, not screenshots.

| Check | How |
| --- | --- |
| JS disabled | Content and links all there |
| Reduced motion | Emulate `reduce`; assert no running animations and the static state shows |
| Touch | Emulate a phone with touch; assert the catalogue `touch` behaviour; no hover-only content |
| Keyboard | Tab order sane and visible; Escape closes; focus never on a hidden element |
| Native scroll | Space, arrows, Page Down scroll the page; no wheel interception |
| Pause when hidden | Scroll out and switch tabs; assert the effect loop stopped over one second |
| Frame time | Throttle the CPU about four times; confirm the degrade path engages |
| Weight, LCP, shift | Compare with and without the effect; weight within the tier budget; LCP no worse; no shift |
| Contrast, flash | Worst frame contrast; flashes per second on glitch or scan parts |
| Cleanup | After removal or a route change, no listeners, observers or frames remain |

```js
// Inside page.evaluate (async function) after emulating reduced motion.
const running = document.getAnimations().filter(a => a.playState === 'running');
console.assert(running.length === 0, 'no running animations under reduced motion');
const frames = await new Promise(res => {      // frames over one second
  let n = 0; const t0 = performance.now();
  (function f(t) { n++; if (t - t0 < 1000) requestAnimationFrame(f); else res(n); })(t0);
});
```
The counter counts the page's frames; pair it with a counter inside the effect's loop (a debug flag) to prove that loop is idle. Do not validate by screenshots.

## Build procedure

1. Record the decision. Name what the page shows with the effect off.
2. Build the page without the effect first; fix hierarchy and copy.
3. Open the matching recipe. Platform feature first, then the fallback. A library only if the recipe cannot be done without one.
4. Add the static states first: reduced motion, no JS, touch. Each must look designed.
5. Add the motion behind feature checks and the gates above.
6. Add the lifecycle: lazy start, pause when hidden, teardown.
7. Add the degrade path for canvas and WebGL.
8. Run the test checks. 9. Report ids, cost and weight, states as built, tests run with results, and what was not tested.

If a step fails, fix the effect or cut it. Do not ship a known failure with a note.

## Quick decisions

"Add some animation": ask for the one sentence the page must prove; else propose none or one quiet reveal. Five effects asked: one signature, up to two supporting, explain the cap. 3D hero: offer a still, an image sequence or CSS 3D first; WebGL only if the budget allows and a still exists. Reviewing a heavy page: rank by message value, keep one signature and two supporting. Fails the frame floor on a mid-range phone: degrade or cut.

## Review checklist

Review an existing page against the selection limits, the values table and the test checks. Also confirm: the message sentence exists, the page type suits the effect, no information or action lives only in hover, scroll keys still work, and the report lists what was and was not tested. Any no is a defect to fix.

## Worked example: portfolio hero

Request: "Make my portfolio home page feel alive." Mostly laptops. Sentence: "This effect shows that my work is built with care for detail." Search: `--fit portfolio --role signature --max-cost js --touch-safe --count 6`. Choice: signature `scroll-scale-hero` (weight 2), supporting `text-mask-reveal` on the headline (1) and `magnetic-button` on the contact link (1, dropped on touch). Total weight 4. Cut: pinned horizontal track (competes, scroll-hijack risk) and a custom cursor. Reduced motion: image at full size, headline in place. Built from `build-scroll.md` S1, `build-cursor-and-type.md` T1, T2, C2. Report: ids, weight, tests run, "not tested on a real low-end phone".

## Worked example: a refusal

Request: "Add a particle background and a smooth scroll library to the dashboard login and settings pages." Reply: this skill is for pages visitors read to decide, not pages people use to work. Particles slow the form and hurt contrast; smooth scroll breaks keyboard and assistive scrolling. Offer `interaction-details` for the form and `visual-polish` for the settings page, and one effect for the public marketing page if there is one.

## Common mistakes

- Starting with an effect and looking for a place for it; two signatures; effects on every section.
- Hiding content in CSS until JS reveals it; cursor effects with no touch plan; reduced motion treated as "turn it off".
- WebGL where a still, an image sequence or CSS 3D would do; libraries in the first bundle; loops that never stop off screen.
- Splitting every heading into characters (split once, one headline); declaring done without a keyboard and touch pass.

Numbers here are workable defaults to measure against, not standards. Browser support for newer CSS varies: test the fallback alone. A library named in a recipe is an option; check its current documentation first.
