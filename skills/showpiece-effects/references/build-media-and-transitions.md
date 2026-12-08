# Build recipes: media, galleries and transitions

Every recipe that starts a listener, observer or loop gives back a function that tears it down. Keep it and call it when the effect is removed. A recipe that exits early gives back a function that does nothing.

Shared idiom:

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
```

## M1. Before and after slider

Effect: before-after-slider. The range input is the real control. That gives keyboard and screen reader support for free.

```html
<figure class="ba" id="ba" style="--pos: 50%">
  <img class="ba-after" src="after.jpg" alt="After: clean layout" width="1200" height="800">
  <img class="ba-before" src="before.jpg" alt="Before: cluttered layout" width="1200" height="800">
  <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Reveal before or after">
  <span class="ba-handle" aria-hidden="true"></span>
</figure>
```

```css
.ba { position: relative; margin: 0; overflow: hidden; touch-action: pan-y; }
.ba img { display: block; width: 100%; height: auto; }
.ba-before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
.ba-range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.ba-handle { position: absolute; top: 0; bottom: 0; left: var(--pos); width: 3px; background: #fff; transform: translateX(-50%); pointer-events: none; }
.ba-range:focus-visible ~ .ba-handle { outline: 3px solid Highlight; outline-offset: 4px; }
```

```js
const stopSlider = (function () {
  const root = document.getElementById('ba');
  const range = root.querySelector('.ba-range');
  function onInput() { root.style.setProperty('--pos', range.value + '%'); }
  // Some touch browsers do not move a range from a tap or from a drag that starts away from the thumb.
  // Set the value from the finger position, so the whole image is the control.
  let down = false;
  function fromFinger(e) {
    if (e.pointerType === 'mouse') return;
    const r = root.getBoundingClientRect();
    range.value = Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 100);
    onInput();
  }
  function onDown(e) { down = true; fromFinger(e); }
  function onMove(e) { if (down) fromFinger(e); }
  function onUp() { down = false; }
  range.addEventListener('input', onInput);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  addEventListener('pointerup', onUp);
  addEventListener('pointercancel', onUp);
  return function stop() {
    range.removeEventListener('input', onInput);
    root.removeEventListener('pointerdown', onDown);
    root.removeEventListener('pointermove', onMove);
    removeEventListener('pointerup', onUp);
    removeEventListener('pointercancel', onUp);
  };
})();
```

- Touch: works. `touch-action: pan-y` lets the page still scroll vertically while the finger drags sideways. Make the handle at least 44 px wide in the hit area (the invisible range covers the whole image).
- Reduced motion: no motion exists besides the drag, so nothing to remove. Do not add an intro animation that sweeps the divider; if you add one, skip it for reduced motion.
- Failure modes: images of different aspect ratios; labels missing (state which side is which in alt text); the handle on top of key content.

## M2. Shared-element transition with View Transitions and a fallback

Effects: shared-element-morph, tile-expand.

```html
<ul class="grid" id="grid">
  <li><a href="#p1" data-id="p1"><img src="p1.jpg" alt="Project one" width="600" height="400"></a></li>
</ul>
<section id="detail" hidden>
  <button id="back">Back</button>
  <img id="detailImg" alt="" width="1200" height="800">
</section>
```

```css
#grid[hidden], #detail[hidden] { display: none; }   /* author display rules must not beat the hidden attribute */
/* The named element is the one that morphs. */
.vt-active { view-transition-name: hero-img; }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

```js
const stopMorph = (function () {
  const grid = document.getElementById('grid');
  const detail = document.getElementById('detail');
  const detailImg = document.getElementById('detailImg');
  let lastLink = null;

  function swap(show, link) {
    if (show) {
      detailImg.src = link.querySelector('img').src;
      detailImg.alt = link.querySelector('img').alt;
      grid.hidden = true; detail.hidden = false;
      detail.querySelector('#back').focus();           // move focus into the new view
    } else {
      detail.hidden = true; grid.hidden = false;
      if (lastLink) lastLink.focus();                  // return focus to the trigger
    }
  }
  function run(show, link) {
    const img = show ? link.querySelector('img') : detailImg;
    if (!document.startViewTransition || reduceMotion.matches) { swap(show, link); return; }
    img.classList.add('vt-active');
    const t = document.startViewTransition(() => {
      img.classList.remove('vt-active');
      swap(show, link);
      (show ? detailImg : (lastLink && lastLink.querySelector('img')) || detailImg).classList.add('vt-active');
    });
    t.finished.finally(() => document.querySelectorAll('.vt-active').forEach(n => n.classList.remove('vt-active')));
  }
  function onGrid(e) {
    const a = e.target.closest('a[data-id]'); if (!a) return;
    e.preventDefault(); lastLink = a; run(true, a);
  }
  function onBack() { run(false, lastLink); }
  function onKey(e) { if (e.key === 'Escape' && !detail.hidden) onBack(); }   // Escape closes the view
  grid.addEventListener('click', onGrid);
  document.getElementById('back').addEventListener('click', onBack);
  document.addEventListener('keydown', onKey);
  return function stop() {
    grid.removeEventListener('click', onGrid);
    document.getElementById('back').removeEventListener('click', onBack);
    document.removeEventListener('keydown', onKey);
  };
})();
```

- Support for View Transitions varies. The code above checks for the function and falls back to an instant swap.
- A FLIP fallback (measure first and last rectangles, animate the difference with `element.animate`) can replace the instant swap when you need the motion everywhere. Add it only if the motion carries meaning.
- Touch: works. Escape and the Back button both close the detail view.
- Failure modes: two elements with the same `view-transition-name` at once (the transition is skipped); losing focus on swap (handled above); scroll position lost on return; large images decoding mid-transition.

## M3. Clip-path wipe between two layers

Effect: directional-wipe, slatted-blind-reveal (repeat per strip).

```html
<div class="wipe" id="wipe"><div class="layer a">Scene A</div><div class="layer b">Scene B</div></div>
<button id="wipeBtn" type="button" aria-controls="wipe">Next scene</button>
```

```css
.wipe { position: relative; height: 60vh; overflow: hidden; }
.layer { position: absolute; inset: 0; display: grid; place-items: center; }
.layer.b { clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); transition: clip-path .8s cubic-bezier(.7,0,.2,1); }
.wipe.on .layer.b { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
@media (prefers-reduced-motion: reduce) { .layer.b { transition: none; } }
```

```js
const stopWipe = (function () {
  const wipe = document.getElementById('wipe');
  const a = wipe.querySelector('.a'), b = wipe.querySelector('.b');
  const btn = document.getElementById('wipeBtn');
  function show(on) {
    wipe.classList.toggle('on', on);
    a.inert = on; b.inert = !on;                      // only the visible layer can take focus
  }
  function onClick() { show(!wipe.classList.contains('on')); }
  show(false);
  btn.addEventListener('click', onClick);
  return function stop() { btn.removeEventListener('click', onClick); a.inert = false; b.inert = false; };
})();
```

- Diagonal: start from `polygon(0 0, 0 0, -20% 100%, -20% 100%)` and end at `polygon(0 0, 120% 0, 100% 100%, -20% 100%)`. Interpolation needs the same number of points in both states.
- Touch and reduced motion: works. Reduced motion changes scenes instantly.
- Failure modes: different point counts (no animation); content in the hidden layer still focusable (the code above sets `inert` on the hidden layer).

## M4. Accessible card flip

Effect: card-flip, domino-flip-cascade (add a delay per card).

Without JavaScript both faces show one after the other. The script adds the `ready` class and the turning starts.

```html
<div class="flip" id="flip">
  <button class="flip-toggle" type="button" aria-expanded="false" aria-controls="flipBack">
    <span class="face front">Front: the claim</span>
  </button>
  <div class="face back" id="flipBack">
    <p>Back: the proof, with a link.</p>
    <button class="flip-return" type="button">Back to the claim</button>
  </div>
</div>
```

```css
.flip.ready { position: relative; perspective: 900px; min-height: 12rem; }
.flip-toggle { display: block; background: none; border: 0; padding: 0; text-align: inherit; font: inherit; color: inherit; }
.flip.ready .flip-toggle, .flip.ready .back { position: absolute; inset: 0; backface-visibility: hidden; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.flip.ready .back { transform: rotateY(180deg); }
.flip.ready.on .flip-toggle { transform: rotateY(-180deg); }
.flip.ready.on .back { transform: rotateY(0); }
@media (prefers-reduced-motion: reduce) {
  .flip.ready .flip-toggle, .flip.ready .back { transition: none; }
}
@media (hover: hover) and (pointer: fine) { .flip.ready:hover:not(.on) .flip-toggle { transform: rotateY(-12deg); } }
```

```js
const stopFlip = (function () {
  const f = document.getElementById('flip');
  const toggle = f.querySelector('.flip-toggle');
  const back = document.getElementById('flipBack');
  const ret = f.querySelector('.flip-return');
  function show(on) {
    f.classList.toggle('on', on);
    toggle.setAttribute('aria-expanded', String(on));
    back.inert = !on; toggle.inert = on;               // the turned-away face cannot take focus
    (on ? ret : toggle).focus({ preventScroll: true });
  }
  function onToggle() { show(true); }
  function onReturn() { show(false); }
  f.classList.add('ready');
  back.inert = true;
  toggle.addEventListener('click', onToggle);
  ret.addEventListener('click', onReturn);
  return function stop() {
    toggle.removeEventListener('click', onToggle);
    ret.removeEventListener('click', onReturn);
    f.classList.remove('ready', 'on'); back.inert = false; toggle.inert = false;
  };
})();
```

- Touch: works (tap flips, the return button flips back). The back face is real text. It sits in the accessibility tree through `aria-controls`, and it is inert only while it is turned away, so Tab skips its links when you cannot see them.
- Failure modes: no control on the back face (the visitor cannot turn the card back); backface visible during the turn (needs `backface-visibility` on both faces); text blur under 3D transforms.

## M5. Coverflow with scroll-snap

Effect: coverflow-carousel, ring-carousel (simplified, flat).

```html
<ul class="cf" id="cf" tabindex="0" aria-label="Featured">
  <li><img src="1.jpg" alt="First" width="400" height="500"></li>
  <li><img src="2.jpg" alt="Second" width="400" height="500"></li>
  <li><img src="3.jpg" alt="Third" width="400" height="500"></li>
</ul>
```

```css
.cf { display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory; padding: 2rem 40vw; perspective: 900px; list-style: none; scrollbar-width: none; }
.cf li { flex: 0 0 min(60vw, 320px); scroll-snap-align: center; transform: rotateY(var(--ry, 0deg)) scale(var(--sc, 1)); transition: transform .2s; }
.cf img { display: block; width: 100%; height: auto; }
```

```js
const stopCoverflow = (function () {
  const cf = document.getElementById('cf');
  if (reduceMotion.matches) return () => {};
  const items = [...cf.children];
  let raf = 0;
  function update() {
    raf = 0;
    const mid = cf.scrollLeft + cf.clientWidth / 2;
    for (const li of items) {
      const c = li.offsetLeft + li.offsetWidth / 2;
      const d = Math.max(-1, Math.min(1, (c - mid) / li.offsetWidth));
      li.style.setProperty('--ry', (-d * 35).toFixed(1) + 'deg');
      li.style.setProperty('--sc', (1 - Math.abs(d) * 0.15).toFixed(3));
    }
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  cf.addEventListener('scroll', onScroll, { passive: true });
  update();
  return function stop() {
    cancelAnimationFrame(raf); cf.removeEventListener('scroll', onScroll);
    for (const li of items) { li.style.removeProperty('--ry'); li.style.removeProperty('--sc'); }
  };
})();
```

- Touch: works, since swipe is native scrolling. Keyboard: the list has `tabindex="0"`, so arrow keys scroll it.
- Reduced motion: items stay flat in a snap row.
- Failure modes: padding too small so the first and last items cannot centre; reading `offsetLeft` for many items every frame (fine for under about 20 items).

## M6. Pixel dissolve transition on canvas

Effect: pixel-dither-transition.

The `img` is the picture without JavaScript. The script shows the canvas once the first picture is drawn.

```html
<div class="px" id="px">
  <img id="pxStill" src="a.jpg" alt="Image A" width="960" height="540">
  <canvas id="pxCanvas" width="960" height="540" aria-hidden="true" hidden></canvas>
</div>
<p id="pxCaption" aria-live="polite">Image A</p>
<button id="pxBtn" type="button">Swap image</button>
```

```css
.px img, .px canvas { display: block; width: 100%; height: auto; }
.px [hidden] { display: none; }                      /* the display rule above must not beat the hidden attribute */
```

```js
const stopDissolve = (function () {
  const cv = document.getElementById('pxCanvas');
  const still = document.getElementById('pxStill');
  const caption = document.getElementById('pxCaption');
  const btn = document.getElementById('pxBtn');
  const ctx = cv.getContext('2d');
  const urls = ['a.jpg', 'b.jpg'];
  const words = ['Image A', 'Image B'];                  // real text for the pictures
  const imgs = urls.map(u => { const i = new Image(); i.src = u; return i; });
  let cur = 0, busy = false, timer = 0;
  function draw(img) { ctx.imageSmoothingEnabled = true; ctx.drawImage(img, 0, 0, cv.width, cv.height); }
  function first() { draw(imgs[0]); cv.hidden = false; still.hidden = true; }
  if (imgs[0].complete && imgs[0].naturalWidth) first(); else imgs[0].onload = first;
  function pix(img, size) {
    const w = Math.max(1, Math.round(cv.width / size)), h = Math.max(1, Math.round(cv.height / size));
    const off = document.createElement('canvas'); off.width = w; off.height = h;
    off.getContext('2d').drawImage(img, 0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, cv.width, cv.height);
  }
  function swap() {
    if (busy) return;
    const next = (cur + 1) % imgs.length;
    caption.textContent = words[next]; still.alt = words[next];
    if (reduceMotion.matches) { draw(imgs[next]); cur = next; return; }
    busy = true;
    const steps = [4, 8, 16, 32, 16, 8, 4, 1];
    let k = 0;
    (function step() {
      if (k === 4) cur = next;
      const size = steps[k++];
      if (size === 1) draw(imgs[cur]); else pix(imgs[cur], size);
      if (k < steps.length) timer = setTimeout(step, 60); else busy = false;
    })();
  }
  btn.addEventListener('click', swap);
  return function stop() { clearTimeout(timer); btn.removeEventListener('click', swap); busy = false; };
})();
```

- Touch and reduced motion: works. Reduced motion swaps instantly.
- The caption changes with the picture, because the canvas is not read by assistive tech. Keep a description in text next to it.
- Failure modes: cross-origin images tainting the canvas (serve with CORS headers); a canvas larger than needed (cap at the displayed size times the device pixel ratio, up to 2).

## M7. Hotspot callouts

Effect: hotspot-callouts.

Without JavaScript the notes show as plain text under the picture. The script hides them and takes over.

```html
<div class="hs" id="hs">
  <img src="device.jpg" alt="Device, front view" width="1200" height="800">
  <button class="pin" style="left:30%;top:40%" aria-expanded="false" aria-controls="n1">Battery</button>
  <p class="note" id="n1">Lasts a full day on one charge.</p>
</div>
```

```css
.hs { position: relative; }
.pin { position: absolute; transform: translate(-50%, -50%); width: 2.75rem; height: 2.75rem; border-radius: 50%; font-size: 0; }
.pin::before { content: "+"; font-size: 1.25rem; }
.hs.ready .note { position: absolute; left: 50%; bottom: 1rem; transform: translateX(-50%); background: #fff; color: #111; padding: .75rem 1rem; border-radius: .5rem; }
```

```js
const stopHotspots = (function () {
  const root = document.getElementById('hs');
  const pins = [...root.querySelectorAll('.pin')];
  const noteOf = pin => document.getElementById(pin.getAttribute('aria-controls'));
  const undo = [];
  function close() { pins.forEach(p => { p.setAttribute('aria-expanded', 'false'); noteOf(p).hidden = true; }); }
  root.classList.add('ready'); close();
  pins.forEach(pin => {
    function onClick() {
      const open = pin.getAttribute('aria-expanded') !== 'true';
      close();
      pin.setAttribute('aria-expanded', String(open)); noteOf(pin).hidden = !open;
    }
    pin.addEventListener('click', onClick);
    undo.push(() => pin.removeEventListener('click', onClick));
  });
  function onKey(e) { if (e.key === 'Escape') close(); }   // on the document: some browsers do not focus a button on click
  document.addEventListener('keydown', onKey);
  return function stop() {
    undo.forEach(f => f()); document.removeEventListener('keydown', onKey);
    root.classList.remove('ready'); pins.forEach(p => { noteOf(p).hidden = false; });
  };
})();
```

- Pins are buttons with a 44 px target. Notes are real text.
- Failure modes: pins placed in pixels (they drift when the image scales; use percentages); a note covering its own pin; hover-only notes.

## M8. Scrubbable video

Effect: video-scrub.

```html
<section class="vs" id="vs"><div class="vs-stage"><video id="vsVideo" src="clip.mp4" muted playsinline preload="none" poster="poster.jpg"></video></div></section>
```

```css
.vs { height: 300vh; }
.vs-stage { position: sticky; top: 0; height: 100svh; }
.vs video { width: 100%; height: 100%; object-fit: cover; }
```

```js
const stopScrub = (function () {
  const sec = document.getElementById('vs');
  const v = document.getElementById('vsVideo');
  if (reduceMotion.matches) return () => {};            // poster only: the clip is never fetched
  v.preload = 'auto';
  let raf = 0;
  function update() {
    raf = 0;
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight)));
    const target = p * (v.duration || 0);
    if (Math.abs(v.currentTime - target) > 0.04 && !v.seeking) v.currentTime = target;
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
  addEventListener('scroll', onScroll, { passive: true });
  v.addEventListener('loadedmetadata', update);
  v.addEventListener('seeked', update);                 // catch up when a seek ends after the scroll stopped
  return function stop() {
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    v.removeEventListener('loadedmetadata', update);
    v.removeEventListener('seeked', update);
  };
})();
```

- The markup says `preload="none"` so reduced motion and no-JS visits never download the clip. The script switches it to `auto` when it will scrub.
- Encode with a keyframe every frame or every few frames so seeking is smooth. Otherwise use an image sequence (S7).
- Touch: adapt. Some phones restrict seeking before a user gesture; test, and fall back to the poster.
- Failure modes: no poster (blank until metadata loads); seeking while a seek is pending (guarded, and the `seeked` handler finishes the job); a large file on mobile data.
