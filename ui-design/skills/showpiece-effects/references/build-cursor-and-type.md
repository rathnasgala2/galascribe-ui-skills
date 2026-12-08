# Build recipes: cursor, hover and type

Cursor effects need a cursor. Gate every one on `(hover: hover) and (pointer: fine)`. Phones, tablets and many touch laptops fail that test, so the page must already work without the effect. The touch line in each recipe says what to do instead.

Every recipe that starts a listener, observer or loop gives back a function that tears it down. Keep it and call it when the effect is removed. A recipe that exits early gives back a function that does nothing.

Shared idiom:

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const lerp = (a, b, t) => a + (b - a) * t;
```

## C1. Pointer loop with start, stop and cleanup

Every cursor recipe below reuses this shape. One listener, one requestAnimationFrame loop, stopped when idle, torn down on demand.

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

- Failure modes: a loop that never stops (battery); reading layout (`getBoundingClientRect`) inside the frame for many elements; listeners left on after route changes.

## C2. Magnetic button

Effect: magnetic-button.

```html
<a class="cta" href="/start" data-magnetic><span>Start free</span></a>
```

```css
.cta { display: inline-block; padding: .9rem 1.4rem; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.cta span { display: inline-block; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
```

```js
const stopMagnetic = (function () {
  if (reduceMotion.matches || !finePointer.matches) return () => {};
  const strength = 0.25;
  const undo = [];
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    const label = el.firstElementChild;
    function move(e) {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = 'translate(' + (dx * strength).toFixed(1) + 'px,' + (dy * strength).toFixed(1) + 'px)';
      if (label) label.style.transform = 'translate(' + (dx * strength * 0.5).toFixed(1) + 'px,' + (dy * strength * 0.5).toFixed(1) + 'px)';
    }
    function reset() { el.style.transform = ''; if (label) label.style.transform = ''; }
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('blur', reset);
    undo.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', reset);
      el.removeEventListener('blur', reset);
      reset();
    });
  });
  return function stop() { undo.forEach(f => f()); };
})();
```

- Touch: drop. A normal pressed state replaces it.
- Reduced motion: the script exits; keep a colour change on hover and focus.
- Failure modes: moving the real hit area away from the cursor (the button flees when you try to click; keep strength under about 0.3 and the pull range to the button's own box); no `:focus-visible` style.

## C3. Cursor ring with a label

Effects: lag-ring-cursor, cursor-label.

```html
<div class="ring" id="ring" aria-hidden="true"><span id="ringLabel"></span></div>
<a href="/work/one" data-cursor="View">Project one</a>
```

```css
.ring { position: fixed; left: 0; top: 0; width: 36px; height: 36px; margin: -18px 0 0 -18px; border: 1.5px solid currentColor; border-radius: 50%; pointer-events: none; z-index: 9999; opacity: 0; transition: opacity .2s, width .2s, height .2s, margin .2s; mix-blend-mode: difference; color: #fff; }
.ring.on { opacity: 1; }
.ring.big { width: 72px; height: 72px; margin: -36px 0 0 -36px; }
.ring span { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; }
```

```js
const stopRing = (function () {
  if (!finePointer.matches || reduceMotion.matches) return () => {};
  const ring = document.getElementById('ring');
  const label = document.getElementById('ringLabel');
  const destroy = createPointerLoop(p => {
    ring.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0)';
    ring.classList.add('on');
  });
  function onOver(e) {
    const t = e.target.closest && e.target.closest('[data-cursor]');
    ring.classList.toggle('big', !!t);
    label.textContent = t ? t.dataset.cursor : '';
  }
  document.addEventListener('pointerover', onOver);
  // Keep the native cursor. Do not set cursor: none.
  return function stop() {
    destroy();
    document.removeEventListener('pointerover', onOver);
    ring.classList.remove('on', 'big'); label.textContent = '';
  };
})();
```

- Touch: drop. The label must exist as visible text on the item instead.
- Failure modes: hiding the system cursor (users lose track of it); `mix-blend-mode` on a large element (cost); the ring stuck at the corner before the first move (it is hidden until the first frame).

## C4. Pointer tilt card with glare

Effects: pointer-tilt-card, border-glow.

```html
<article class="tilt" id="tilt"><div class="tilt-inner"><h3>Plan</h3><p>Short text.</p></div><i class="glare"></i></article>
```

```css
.tilt { position: relative; perspective: 800px; }
.tilt-inner { transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .2s ease-out; transform-style: preserve-3d; }
.glare { position: absolute; inset: 0; pointer-events: none; border-radius: inherit; opacity: var(--g, 0); background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.35), transparent 60%); transition: opacity .2s; }
```

```js
const stopTilt = (function () {
  if (!finePointer.matches || reduceMotion.matches) return () => {};
  const card = document.getElementById('tilt');
  const max = 8; // degrees
  let raf = 0, ev = null;
  function apply() {
    raf = 0;
    const r = card.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((px - 0.5) * 2 * max).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((0.5 - py) * 2 * max).toFixed(2) + 'deg');
    card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    card.style.setProperty('--g', '1');
  }
  function onMove(e) { ev = e; if (!raf) raf = requestAnimationFrame(apply); }
  function reset() {
    cancelAnimationFrame(raf); raf = 0;               // a queued frame must not undo the reset
    ['--rx', '--ry', '--g'].forEach(k => card.style.removeProperty(k));
  }
  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerleave', reset);
  return function stop() {
    card.removeEventListener('pointermove', onMove);
    card.removeEventListener('pointerleave', reset);
    reset();
  };
})();
```

- Touch: drop the tilt. Keep the card readable and tappable. A light border change on `:active` is enough.
- Failure modes: tilt above about 12 degrees (text blur and motion sickness); text inside rotating 3D with `preserve-3d` (subpixel blur; keep text on the flat layer); many tilting cards at once (limit to one group).

## C5. Spotlight mask reveal

Effect: reveal-spotlight-mask.

```html
<section class="spot" id="spot">
  <img class="under" src="detail.jpg" alt="Detail view" width="1600" height="900">
  <img class="over" src="plain.jpg" alt="" width="1600" height="900">
</section>
```

```css
.spot { position: relative; --x: 50%; --y: 50%; --r: 0px; }
.spot img { display: block; width: 100%; height: auto; }
.spot .over { position: absolute; inset: 0; mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0, transparent 70%, #000 100%); -webkit-mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0, transparent 70%, #000 100%); }
```

```js
const stopSpot = (function () {
  const s = document.getElementById('spot');
  if (!s) return () => {};
  if (!finePointer.matches || reduceMotion.matches) { s.style.setProperty('--r', '0px'); return () => {}; }
  function onMove(e) {
    const r = s.getBoundingClientRect();
    s.style.setProperty('--x', (e.clientX - r.left) + 'px');
    s.style.setProperty('--y', (e.clientY - r.top) + 'px');
    s.style.setProperty('--r', '160px');
  }
  function onLeave() { s.style.setProperty('--r', '0px'); }
  s.addEventListener('pointermove', onMove);
  s.addEventListener('pointerleave', onLeave);
  return function stop() {
    s.removeEventListener('pointermove', onMove);
    s.removeEventListener('pointerleave', onLeave);
    onLeave();
  };
})();
```

- Touch: adapt. Hold and drag moves the spot, or auto-wander slowly; or show the revealed image as a caption pair.
- Failure modes: the revealed layer holding the only copy of important information; masks on huge images (cost).

## T1. Text splitter

Used by every text recipe. It keeps the sentence readable by assistive tech.

```js
function splitText(el, mode) {            // mode: 'words' | 'chars'
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const parts = mode === 'chars' ? [...text] : text.split(/(\s+)/);
  let i = 0;
  const spans = [];
  for (const part of parts) {
    if (part === '') continue;                // leading or trailing whitespace leaves an empty piece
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

- Failure modes: splitting into characters breaks kerning, ligatures and non-Latin scripts; for those, split by word. Splitting by line needs a measured pass (group spans by `offsetTop`) and a redo on resize and after fonts load. Keep `aria-label` on the parent.

## T2. Masked reveal on entry

Effects: text-mask-reveal, word-stagger-reveal, letter-drop-entry.

```html
<h2 class="reveal" id="h">A short headline that sets up the point</h2>
```

```css
.reveal.is-split .wd { display: inline-block; overflow: hidden; vertical-align: top; }
.reveal.is-split .wd > i { display: inline-block; font-style: normal; transform: translateY(105%); transition: transform .7s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i) * 45ms); }
.reveal.is-split.in .wd > i { transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal.is-split .wd > i { transform: none; transition: none; } }
```

```js
const stopReveal = (function () {
  const h = document.getElementById('h');
  if (!h || reduceMotion.matches) return () => {};
  const spans = splitText(h, 'words');
  spans.forEach(s => { const t = s.textContent; s.textContent = ''; const i = document.createElement('i'); i.textContent = t; s.append(i); });
  h.classList.add('is-split');
  const io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) { h.classList.add('in'); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(h);
  return function stop() { io.disconnect(); h.classList.add('in'); };   // show the text, whatever the state
})();
```

- Touch and reduced motion: works. Reduced motion skips the split entirely, so the headline is just text.
- Failure modes: headline above the fold splitting after first paint (flash of unsplit text; add `is-split` before paint or do not animate above-the-fold text); `overflow: hidden` clipping descenders (add `padding-bottom: .1em`).

## T3. Text scramble

Effect: text-scramble, cipher-lock.

```js
function scramble(el, finalText, duration = 900) {
  if (reduceMotion.matches) { el.textContent = finalText; return () => {}; }
  const glyphs = 'abcdefghijklmnopqrstuvwxyz0123456789#%&*+=';
  el.setAttribute('aria-label', finalText);
  const t0 = performance.now();
  let raf = 0;
  function tick(now) {
    const p = Math.min(1, (now - t0) / duration);
    const settled = Math.floor(p * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const c = finalText[i];
      out += (i < settled || c === ' ') ? c : glyphs[(Math.random() * glyphs.length) | 0];
    }
    el.textContent = out;
    if (p < 1) raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => { cancelAnimationFrame(raf); el.textContent = finalText; };   // cancel leaves the real text
}
```

Trigger it on scroll into view or on focus and tap, not only on hover.

- Touch: adapt (trigger on view or tap).
- Failure modes: monospace-width jitter (use a monospace face or `font-variant-numeric: tabular-nums` plus fixed width); long scrambles on body text (unreadable); no `aria-label`.

## T4. Variable font weight scrub

Effect: variable-weight-scrub, variable-optical-size, variable-width-fit.

```css
@font-face { font-family: "Display"; src: url("display-var.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
.scrub { font-family: "Display", system-ui, sans-serif; font-weight: 300; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .scrub { animation: wght linear both; animation-timeline: view(); animation-range: entry 0% cover 60%; }
    @keyframes wght { from { font-weight: 300; } to { font-weight: 800; } }
  }
}
```

```js
const supportsSDA = CSS.supports('animation-timeline: view()');
const stopScrub = (function () {
  const el = document.querySelector('.scrub');
  if (!el || supportsSDA || reduceMotion.matches) return () => {};
  function update() {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.8)));
    el.style.fontWeight = String(Math.round(300 + 500 * p));
  }
  let raf = 0;
  function onScroll() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); }
  addEventListener('scroll', onScroll, { passive: true });
  update();
  return function stop() { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); el.style.fontWeight = ''; };
})();
```

- The font must ship the axis. Check the file; a static font ignores the weight range.
- Failure modes: text reflowing as weight changes (set a fixed container width or use `font-stretch` carefully); a large font file delaying text (subset it, use `font-display: swap`).

## T5. Marquee with pause

Effect: infinite-marquee, scroll-speed-marquee (add a speed term).

```html
<div class="marquee" role="img" aria-label="Customers: Alpha, Beta, Gamma">
  <div class="marquee-track" aria-hidden="true">
    <span>Alpha</span><span>Beta</span><span>Gamma</span>
    <span>Alpha</span><span>Beta</span><span>Gamma</span>
  </div>
</div>
```

```css
.marquee { overflow: hidden; }
.marquee-track { display: flex; gap: 3rem; padding-right: 3rem; width: max-content; animation: marquee 30s linear infinite; }   /* the padding equals the gap, so the two halves are equal */
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; flex-wrap: wrap; width: auto; }
  .marquee-track span:nth-child(n+4) { display: none; }
}
```

- Touch: works. Hover pause has no effect, so keep the speed slow and add a visible pause button if the strip carries information.
- Failure modes: the second copy being read by screen readers (it is `aria-hidden`; the label carries the content); a track that is not exactly two equal halves (visible jump at loop; the end padding above makes the halves equal); content that must be read moving faster than people can read it.
