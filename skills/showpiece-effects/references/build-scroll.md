# Build recipes: scroll

Each recipe is minimal on purpose. It shows the platform feature first, then the fallback, then the reduced-motion and touch behaviour, cleanup and failure modes. Browser support for newer CSS varies, so every recipe that uses it has a fallback. Test in the browsers you must support before relying on any feature.

Shared idiom used below:

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const supportsSDA = CSS.supports('animation-timeline: view()');
```

Every recipe that starts a listener, observer or loop gives back a function that tears it down. Keep it and call it when the effect is removed (for example on a route change). A recipe that exits early gives back a function that does nothing.

Rule for every recipe: the content must be readable with CSS and JS off for the effect. Never hide content in CSS and rely on JS to show it. Add the hidden state from JS, after you know the effect will run.

## S1. Scroll-scaling hero (and fade-lift sections)

Effects: scroll-scale-hero, scroll-fade-lift, scroll-scaling-headline.

```html
<section class="hero">
  <div class="hero-media" id="heroMedia">
    <img src="hero.jpg" alt="Product on a desk" width="1600" height="900">
  </div>
  <h1>One sentence that says what this is</h1>
</section>
```

```css
.hero-media { transform: scale(var(--s, 1)); border-radius: calc(var(--r, 0) * 1px); overflow: hidden; }

/* Native path: runs off the main thread where supported. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .hero-media {
      --s: 1; --r: 0;
      animation: hero-grow linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 45%;
    }
    @keyframes hero-grow {
      from { transform: scale(.82); border-radius: 32px; }
      to   { transform: scale(1);   border-radius: 0; }
    }
  }
}
```

```js
// Fallback: only when the native path is missing and motion is allowed.
const stopHero = (function () {
  const el = document.getElementById('heroMedia');
  if (!el || supportsSDA || reduceMotion.matches) return () => {};
  let raf = 0;
  function update() {
    raf = 0;
    const r = el.getBoundingClientRect();
    const vh = innerHeight;
    // progress 0 when the top enters the bottom of the screen, 1 at 45% up.
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.65)));
    el.style.setProperty('--s', (0.82 + 0.18 * p).toFixed(3));
    el.style.setProperty('--r', (32 * (1 - p)).toFixed(1));
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
  return function stop() {
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
  };
})();
```

- Touch: works as is. Scroll drives it.
- Reduced motion: the image sits at full size. Both paths are skipped.
- Failure modes: animating width or height (layout cost; use transform); scale over 1.2 on text (blur); the image overflowing on narrow screens; forgetting `width` and `height` on the image (layout shift).

## S2. Pinned horizontal track

Effect: pinned-horizontal-track.

```html
<section class="hscroll" id="hscroll">
  <div class="hscroll-stage">
    <ul class="hscroll-track" id="hTrack">
      <li><h2>Step one</h2><p>Short text.</p><a href="#hscroll">Details</a></li>
      <li><h2>Step two</h2><p>Short text.</p><a href="#hscroll">Details</a></li>
      <li><h2>Step three</h2><p>Short text.</p><a href="#hscroll">Details</a></li>
    </ul>
  </div>
</section>
```

```css
.hscroll-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
.hscroll-track { display: flex; gap: 2rem; height: 100%; align-items: center; margin: 0; padding: 0 8vw; list-style: none; will-change: transform; }
.hscroll-track > li { flex: 0 0 min(80vw, 520px); }

/* Without the enhancement the track is a normal swipeable row. */
.hscroll:not(.is-pinned) .hscroll-stage { position: static; height: auto; overflow-x: auto; scroll-snap-type: x mandatory; }
.hscroll:not(.is-pinned) .hscroll-track { height: auto; padding: 2rem 8vw; }
.hscroll:not(.is-pinned) .hscroll-track > li { scroll-snap-align: start; }
```

```js
const stopPinned = (function () {
  const section = document.getElementById('hscroll');
  const track = document.getElementById('hTrack');
  if (!section || !track || reduceMotion.matches) return () => {};
  const stage = track.parentElement;
  let travel = 0, raf = 0, active = false;

  function measure() {
    travel = Math.max(0, track.scrollWidth - innerWidth);
    section.style.height = (travel + innerHeight) + 'px';
  }
  function update() {
    raf = 0;
    const top = section.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, -top / (section.offsetHeight - innerHeight || 1)));
    track.style.transform = 'translate3d(' + (-travel * p).toFixed(1) + 'px,0,0)';
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  function onResize() { measure(); update(); }

  // Tab can land on a panel that is translated out of view. Bring the page to that panel.
  function onFocusIn(e) {
    const li = e.target.closest('li');
    if (!li) return;
    stage.scrollLeft = 0;                               // the browser may have scrolled the clipped stage
    const want = Math.min(travel, Math.max(0, li.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)));
    scrollTo({ top: section.getBoundingClientRect().top + scrollY + want, behavior: 'instant' });
    update();
  }

  function enable() {
    if (active) return;
    active = true;
    section.classList.add('is-pinned');
    measure(); update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    addEventListener('load', onResize);                 // fonts and images change the width
    track.addEventListener('focusin', onFocusIn);
  }
  function disable() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(raf); raf = 0;
    section.classList.remove('is-pinned');
    section.style.height = ''; track.style.transform = '';
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    removeEventListener('load', onResize);
    track.removeEventListener('focusin', onFocusIn);
  }

  // Pin only on wide screens with a fine pointer. Phones keep the native swipe row.
  const mq = matchMedia('(min-width: 900px) and (pointer: fine)');
  const sync = () => (mq.matches ? enable() : disable());
  mq.addEventListener('change', sync);
  sync();
  return function stop() { mq.removeEventListener('change', sync); disable(); };
})();
```

- Touch: adapt. The pinned run is turned off and the track becomes a native swipe row with scroll-snap. State this choice in the brief.
- Reduced motion: the script exits; the row stays a swipeable list.
- Keyboard: off-screen panels are still in the DOM, so Tab can land on a link in a panel that is translated out of view. The `focusin` handler above scrolls the page to the matching progress. Keep it if the panels hold links or buttons.
- Failure modes: section height not updated after fonts or images load (the `load` handler above calls `measure()`); using `100vh` on mobile (the bar jumps; use `svh`); pinned run longer than about three screens.

## S3. SVG path draw on scroll

Effect: svg-path-draw.

```html
<svg viewBox="0 0 400 600" class="draw" aria-hidden="true">
  <path id="drawPath" pathLength="1" d="M20 20 C 200 60, 40 200, 200 260 S 360 480, 380 580" fill="none" stroke="currentColor" stroke-width="3" />
</svg>
```

```css
.draw path { stroke-dasharray: 1; stroke-dashoffset: 0; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .draw path { stroke-dashoffset: 1; animation: draw linear both; animation-timeline: view(); animation-range: entry 10% cover 60%; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
  }
}
```

```js
const stopDraw = (function () {
  const path = document.getElementById('drawPath');
  if (!path || supportsSDA || reduceMotion.matches) return () => {};
  const svg = path.ownerSVGElement;
  path.style.strokeDashoffset = '1';
  let raf = 0;
  function update() {
    raf = 0;
    const r = svg.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height) * 1.4));
    path.style.strokeDashoffset = String(1 - p);
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  addEventListener('scroll', onScroll, { passive: true });
  update();
  return function stop() {
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    path.style.strokeDashoffset = '0';
  };
})();
```

- Touch: works. Scroll drives it. Reduced motion: the line is fully drawn in the default CSS, and both paths only hide it when they will animate it.
- Failure modes: `pathLength` missing (dash values then need real lengths); path with `vector-effect: non-scaling-stroke` plus pathLength (check the result); drawing a path with a big blur filter.

## S4. Scroll-spy rail

Effect: scroll-spy-rail, a navigation supporting effect.

```html
<nav class="rail" aria-label="On this page">
  <a href="#s1">Overview</a><a href="#s2">Detail</a><a href="#s3">Pricing</a>
</nav>
```

```css
.rail { position: fixed; right: 1rem; top: 50%; transform: translateY(-50%); display: grid; gap: .5rem; }
.rail a { opacity: .5; transition: opacity .2s; }
.rail a[aria-current="true"] { opacity: 1; }
@media (max-width: 899px) { .rail { display: none; } }
@media (prefers-reduced-motion: reduce) { .rail a { transition: none; } }
```

```js
const stopSpy = (function () {
  const links = [...document.querySelectorAll('.rail a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(a => a.removeAttribute('aria-current'));
      const a = map.get(e.target.id);
      if (a) a.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  return function stop() { io.disconnect(); };
})();
```

- Links stay real anchors, so the page works without the highlight.
- Touch: adapt. The rail is hidden below 900 px wide, because it would cover the content.
- Failure modes: sections shorter than the observed band (two active at once; widen the band logic); fixed rail overlapping content on narrow screens (hidden by the media query).

## S5. Scroll-velocity skew

Effect: velocity-skew, velocity-motion-blur (same input).

```js
const stopSkew = (function () {
  if (reduceMotion.matches) return () => {};
  const els = document.querySelectorAll('[data-skew]');
  if (!els.length) return () => {};
  let last = scrollY, v = 0, raf = 0, running = false;
  function frame() {
    const y = scrollY;
    const delta = y - last; last = y;
    v += (delta - v) * 0.12;                 // lerp toward current speed
    const skew = Math.max(-6, Math.min(6, v * 0.25)); // clamp to a few degrees
    els.forEach(el => { el.style.transform = 'skewY(' + skew.toFixed(2) + 'deg)'; });
    if (Math.abs(v) < 0.02 && Math.abs(delta) < 0.5) {
      els.forEach(el => { el.style.transform = ''; });
      running = false; return;               // stop the loop when idle
    }
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  addEventListener('scroll', kick, { passive: true });
  return function stop() {
    removeEventListener('scroll', kick);
    cancelAnimationFrame(raf); running = false;
    els.forEach(el => { el.style.transform = ''; });
  };
})();
```

- Touch: works. Momentum scroll on phones produces large deltas, so keep the clamp.
- The loop runs only while the page is moving and stops on its own when idle, so it needs no extra pause for hidden tabs.
- Failure modes: never stopping the loop (battery); skewing body text (readability); skew on elements with `position: sticky` children (breaks the sticky).

## S6. Count-up on entry

Effect: count-up-ring, count-odometer (the logic).

```html
<p><span class="count" data-to="1280">1,280</span> teams</p>
```

```js
const stopCount = (function () {
  const els = document.querySelectorAll('.count');
  const fmt = new Intl.NumberFormat();
  let raf = 0;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      run(e.target);
    }
  }, { threshold: 0.6 });
  function run(el) {
    const to = Number(el.dataset.to);
    if (reduceMotion.matches) { el.textContent = fmt.format(to); return; }
    const dur = 1200, t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt.format(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    })(t0);
  }
  els.forEach(el => io.observe(el));
  return function stop() {
    io.disconnect(); cancelAnimationFrame(raf);
    els.forEach(el => { el.textContent = fmt.format(Number(el.dataset.to)); });   // leave the final number
  };
})();
```

- The markup already contains the final number, so the page is correct without JS. Teardown puts the final number back.
- Failure modes: layout jitter as digits change width (use `font-variant-numeric: tabular-nums`); counting up a claim you cannot back with a source.

## S7. Scroll image-sequence scrub

Effect: image-sequence-scrub.

```html
<section class="seq" id="seq" data-frames="120" data-path="/frames/f" data-ext="webp">
  <div class="seq-stage">
    <img id="seqPoster" src="/frames/f0001.webp" alt="Product turning as you scroll" width="1280" height="720">
    <canvas id="seqCanvas" width="1280" height="720" aria-hidden="true" hidden></canvas>
  </div>
</section>
```

```css
.seq { height: 400vh; }
.seq-stage { position: sticky; top: 0; height: 100svh; display: grid; place-items: center; }
.seq canvas, .seq img { width: min(100%, 1280px); height: auto; }
```

```js
const stopSequence = (function () {
  const sec = document.getElementById('seq');
  const cv = document.getElementById('seqCanvas');
  const poster = document.getElementById('seqPoster');
  if (!sec || !cv) return () => {};
  const n = +sec.dataset.frames, path = sec.dataset.path, ext = sec.dataset.ext;
  const ctx = cv.getContext('2d');
  const frames = new Array(n);
  const name = i => path + String(i + 1).padStart(4, '0') + '.' + ext;
  function load(i) {
    if (frames[i]) return frames[i];
    const img = new Image(); img.src = name(i); frames[i] = img; return img;
  }
  function draw(i) {
    const img = frames[i];
    if (img && img.complete && img.naturalWidth) ctx.drawImage(img, 0, 0, cv.width, cv.height);
  }
  // Reduced motion keeps the poster image, which is the first frame.
  if (reduceMotion.matches) return () => {};

  // Swap the poster for the canvas once the first frame is drawn.
  const first = load(0);
  function showCanvas() { draw(0); cv.hidden = false; if (poster) poster.hidden = true; }
  if (first.complete && first.naturalWidth) showCanvas(); else first.onload = showCanvas;

  // Load the rest in the background, every 4th frame first, then fill in. Pause while the tab is hidden.
  const order = [];
  for (let s = 4; s >= 1; s = s === 4 ? 2 : s === 2 ? 1 : 0) for (let i = 0; i < n; i += s) order.push(i);
  let k = 0, timer = 0, stopped = false;
  function pump() {
    timer = 0;
    if (stopped || k >= order.length) return;
    if (document.hidden) return;                       // visibilitychange restarts it
    load(order[k++]); timer = setTimeout(pump, 16);
  }
  function onVisible() { if (!document.hidden && !timer) pump(); }
  document.addEventListener('visibilitychange', onVisible);
  pump();

  let raf = 0, current = -1;
  function update() {
    raf = 0;
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight)));
    let i = Math.round(p * (n - 1));
    // Use the nearest loaded frame at or below i.
    while (i > 0 && !(frames[i] && frames[i].complete)) i--;
    if (i !== current) { current = i; draw(i); }
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  addEventListener('scroll', onScroll, { passive: true });
  update();
  return function stop() {
    stopped = true; clearTimeout(timer); cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVisible);
  };
})();
```

- Without JS, or with reduced motion, the poster image (the first frame) stays visible.
- Touch: adapt. Use fewer, smaller frames on phones (serve a second set by `matchMedia`). Keep the total transfer inside the budget in `guardrails.md`.
- Reduced motion: only the first frame loads and shows.
- Failure modes: loading every frame at once (blocks the page); frames of different sizes; a pinned run so long that visitors give up.
