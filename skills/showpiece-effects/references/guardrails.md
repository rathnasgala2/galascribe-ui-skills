# Guardrails

Numbers marked "a workable default" are starting values, not standards. Measure on a real mid-range phone and adjust. Anything labelled WCAG refers to the Web Content Accessibility Guidelines success criteria; check the current text before you cite one in a report.

## 1. Page must work without the effect

- Turn off JavaScript and the effect's CSS. The page must still be complete, readable and usable.
- Never hide content in CSS and rely on JS to show it. Add the hidden state from JS after you know the effect will run.
- Do not block on the effect. No spinner that gates the main content. The hero text and the main action are visible at first paint.
- Text stays real text in the DOM. It stays selectable, searchable and translatable. If you split text into spans, keep the full sentence in `aria-label` on the parent and mark the spans `aria-hidden`.

## 2. Reduced motion

Honour `prefers-reduced-motion` with a designed static state, not a blank.

```css
@media (prefers-reduced-motion: reduce) {
  .effect, .effect * { animation: none !important; transition: none !important; }
}
```

The CSS above only stops motion. A designed state also means the content is placed right. For each effect decide:

| Effect type | Reduced-motion state |
| --- | --- |
| Reveal on scroll | Content visible in place from first paint |
| Pinned scene | Normal stacked sections, each with its image |
| Parallax or velocity | Layers at rest |
| Looping ambient | One still frame, or nothing |
| Canvas or WebGL | The still image the canvas replaces |
| Transition between views | Instant swap, or a short fade of 150 ms or less |
| Cursor follower | Native cursor only |
| Count-up | Final number |

Read the setting in JS too, and listen for changes:

```js
const mq = matchMedia('(prefers-reduced-motion: reduce)');
mq.addEventListener('change', () => { /* stop or start the effect */ });
```

Reduced motion is not a switch for "no animation at all". Opacity changes and colour changes are generally safe. Large movement, zoom, parallax and spinning are what to remove.

If a looping or auto-playing effect runs longer than five seconds, give the visitor a visible way to pause it (WCAG 2.2.2 covers this), whatever the system setting says.

## 3. Touch and hover

Write the touch behaviour before you build. Each catalogue entry has a `touch` field that starts with one of three words:

- `works`: the effect needs no hover or cursor.
- `adapt`: it needs a named substitute (tap, scroll-linked, slow auto motion).
- `drop`: it depends on a cursor. Show the plain element on touch.

Rules:

- Gate cursor effects with `(hover: hover) and (pointer: fine)`. Do not sniff user agents.
- No information or action lives only in a hover state.
- Touch targets are at least 44 px by 44 px as a common default. WCAG sets a lower minimum; use the larger size anyway.
- Do not capture touch scrolling. Use `touch-action: pan-y` on horizontal drag areas so vertical scrolling still works.
- Do not use `100vh` for pinned stages on phones. Use `100svh` with a fallback.
- Do not trigger device-orientation effects without a permission tap where the platform requires one.

## 4. Scroll

- Never change scroll speed or direction, never smooth-scroll the page with a library, never intercept the wheel or touch to move the page yourself.
- Keyboard: Space, Page Up, Page Down, Home, End and arrow keys must scroll the page normally.
- Pinned runs: at most about three viewport heights as a workable default. Provide a skip link if the run is long.
- Anchor links and find-in-page must land on visible content.
- Do not rely on `scroll` event handlers that read layout every event. Use passive listeners, one requestAnimationFrame per frame, and write-after-read order.
- Prefer CSS scroll-driven animations where supported, with a JS fallback behind a feature check. Support varies, so test the fallback on its own.

## 5. Keyboard and focus

- Focus is never lost. If an effect replaces or hides the element that had focus, move focus to the new content or return it to the trigger.
- Every interactive part of an effect (slider, pin, flip card, expanding tile) works with keyboard alone and shows a visible focus ring.
- Hidden or off-screen layers that stay in the DOM are `inert` or `hidden`, so Tab does not land on them.
- Do not trap focus inside an effect. Escape closes anything that opens.
- A decorative canvas is `aria-hidden="true"`. A meaningful one has a text alternative.

## 6. Flashing and strobing

- Nothing flashes more than three times in any one second. This matches the idea behind WCAG 2.3.1; check the exact thresholds there.
- Avoid large areas that change between very light and very dark quickly.
- Glitch and scan effects: keep them short (under a second), infrequent, and low in area. When in doubt, replace them with a fade.
- Entries with the risk `seizure` need an explicit check. If you cannot check, do not ship it.

## 7. Performance budgets (workable defaults)

| Tier | Extra JS for the effect (gzipped) | Extra other assets | Notes |
| --- | --- | --- | --- |
| css | 0 KB | up to 100 KB images or fonts | Transform and opacity only |
| js | up to 10 KB | up to 300 KB | No layout reads in loops |
| canvas | up to 30 KB | up to 500 KB | Cap canvas size and device pixel ratio |
| webgl | up to 150 KB without a library; library cost is extra and must be lazy | up to 1.5 MB (textures, models) | Lazy only; still image fallback required |

Page-level defaults:

- The effect adds nothing to the critical path. Its code and assets load after the main content (`defer`, dynamic `import()`, or on intersection with a `rootMargin` of about 200 px).
- Largest Contentful Paint does not worsen when the effect is added. Compare the page with and without.
- No layout shift from the effect (images have dimensions; pinned stages reserve their height).
- A frame-by-frame image sequence stays under about 2 MB total on phones, with a smaller set served to small screens.
- Animate `transform`, `opacity` and, with care, `filter`. Do not animate `width`, `height`, `top`, `left` or `margin`.
- `will-change` goes on only while the effect is on screen, and only on a few elements.

Frame-rate floor: the effect holds about 50 frames per second on a mid-range phone, and never drops below 30 for more than a second (a workable default). If it cannot, it degrades (next section) or it is cut.

## 8. Degrade path

Measure frame time in the effect itself and step down when it is slow. Order of steps:

1. Lower the device pixel ratio.
2. Reduce the count (particles, layers, cards).
3. Turn off secondary parts (blur, glow, trails).
4. Stop the effect and show the still.

```js
function watchFrames(onSlow, { window = 45, limitMs = 24 } = {}) {
  let last = performance.now(), sum = 0, n = 0, raf = 0, dead = false;
  function tick(now) {
    if (dead) return;
    const dt = now - last; last = now;
    if (dt > 250) { sum = 0; n = 0; }       // a hidden tab or a long freeze is not slow rendering
    else { sum += dt; n++; }
    if (n === window) {
      if (sum / n > limitMs) onSlow();      // average frame time above limit
      sum = 0; n = 0;
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => { dead = true; cancelAnimationFrame(raf); };
}
```

```js
// Use: step through quality levels, then give up.
let level = 0;
const stop = watchFrames(() => {
  level++;
  if (level === 1) setQuality({ dpr: 1 });
  else if (level === 2) setQuality({ count: 0.5 });
  else { stop(); showStill(); }
});
function setQuality(q) { /* apply to the effect */ }
function showStill() { /* hide the canvas, show the image */ }
```

Also lower quality when the device asks for it: `navigator.connection && navigator.connection.saveData` where it exists, and low-power hints you can read. These signals are not available everywhere, so treat them as extra, not required.

## 9. Pause when not seen

- Off-screen: stop the loop with an IntersectionObserver.
- Hidden tab: stop with the `visibilitychange` event.
- Idle: a pointer effect stops its loop when the value has settled (see C1 in `build-cursor-and-type.md`).
- Remove listeners and observers when an effect is removed. In single-page apps, do this on route change.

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

## 10. Readability

- Contrast of text over any moving or textured background meets the normal contrast ratio at every frame. Check the worst frame.
- Body text does not move. Headlines may, once, then stop.
- Do not set `cursor: none`.
- Keep line length, size and spacing from the type rules in `web-typography` when you split or animate text.

## 11. Loading heavy code

- `import()` the library when the block nears the viewport.
- Preload nothing for an effect that is not in the first screen.
- Use a still image as the placeholder, with the same dimensions, so nothing jumps.
- On error, keep the still and log a warning. The page does not break.

## 12. Testing checklist

Run all of these before saying the effect is done. Where a test can be an assertion, write it as one.

| Check | How |
| --- | --- |
| Works with JS disabled | Load with JS off; content and links all there |
| Reduced motion | Emulate `prefers-reduced-motion: reduce`; assert no running animations and the designed static state is shown |
| Touch | Emulate a phone with touch; assert the `touch` behaviour from the catalogue entry; no hover-only content |
| Keyboard | Tab through the page; focus order is sane and visible; Escape closes; focus never lands on a hidden element |
| Native scroll | Space, arrow keys and Page Down scroll the page; no wheel interception |
| Pause when hidden | Scroll the effect out of view and switch tabs; assert the frame loop stopped (count frames over a second) |
| Frame time | Throttle the CPU about four times; measure; confirm the degrade path engages |
| Weight | Compare transferred bytes with and without the effect; compare to the tier budget |
| First paint | Compare Largest Contentful Paint with and without; it must not worsen |
| Layout shift | No shift from the effect |
| Contrast | Check the worst frame over the effect |
| Flash | Count flashes per second on any glitch or scan part |
| Cleanup | Remove the effect (or change route); no listeners, observers or animation frames remain |

A Playwright-style assertion for the reduced-motion and frame-loop checks:

```js
// Run inside the page via page.evaluate after emulating reduced motion.
// Wrap it in an async function, because it uses await.
const running = document.getAnimations().filter(a => a.playState === 'running');
console.assert(running.length === 0, 'no running animations under reduced motion');

// Count frames over one second to confirm a loop has stopped.
const frames = await new Promise(res => {
  let n = 0; const t0 = performance.now();
  (function f(t) { n++; if (t - t0 < 1000) requestAnimationFrame(f); else res(n); })(t0);
});
```

The frame counter above counts the page's own frames, so use it together with a counter inside the effect's loop (a debug flag) to prove the effect's loop is idle.

Do not validate the effect by looking at screenshots. Frames do not show motion, focus or timing. Use assertions on state, plus a real device for feel.

## 13. Report format

When you finish, report: the chosen effects by id, their cost and weight, the touch and reduced-motion states as built, the tests you ran with results, and what you could not test (for example a real low-end phone).
