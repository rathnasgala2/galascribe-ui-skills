# Build recipes: shader, 3D and ambient

Cost warning. Everything here costs more than CSS. Use the cheapest tier that does the job (see `choosing.md`). Each recipe has the same rules:

- Do not start before the element nears the viewport.
- Pause when it leaves the viewport or the tab is hidden.
- Cap the device pixel ratio.
- Show a still image first and keep it as the fallback.
- Release GPU resources on teardown.

Every recipe that starts a listener, observer or loop gives back a function that tears it down. Keep it and call it when the effect is removed. A recipe that exits early gives back a function that does nothing.

Shared idiom:

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
```

## W1. WebGL image-distortion shader, with full lifecycle

Effect: liquid-distortion, pixel-smear-scrub, halftone-dither-image (change the fragment shader).

```html
<div class="gl" id="gl">
  <img src="photo.jpg" alt="Studio lamp on a table" width="1600" height="1000" id="glFallback">
  <canvas id="glCanvas" aria-hidden="true"></canvas>
</div>
```

```css
.gl { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
.gl img, .gl canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.gl canvas { opacity: 0; transition: opacity .4s; pointer-events: none; }   /* the still image stays clickable and selectable */
.gl.ready canvas { opacity: 1; }
```

```js
function startLiquid(root) {
  const canvas = root.querySelector('canvas');
  const img = root.querySelector('img');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return () => {};                       // keep the still image

  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
  const fs = [
    'precision mediump float;varying vec2 v;',
    'uniform sampler2D t;uniform vec2 m;uniform float k;uniform float time;',
    'void main(){',
    '  vec2 d=v-m; float r=length(d);',
    '  float wave=sin(r*40.-time*3.)*exp(-r*6.)*k;',
    '  vec2 uv=v+normalize(d+1e-4)*wave*.03;',
    '  gl_FragColor=texture2D(t,uv);',
    '}'
  ].join('\n');

  function sh(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  const prog = gl.createProgram();
  const a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs);
  if (!a || !b) return () => {};
  gl.attachShader(prog, a); gl.attachShader(prog, b); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  const U = n => gl.getUniformLocation(prog, n);
  const uM = U('m'), uK = U('k'), uT = U('time');
  let ready = false, raf = 0, visible = false, k = 0, kTarget = 0, mx = .5, my = .5;

  function upload() {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    ready = true; kick();
  }
  if (img.complete && img.naturalWidth) upload(); else img.addEventListener('load', upload, { once: true });

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);          // cap the pixel ratio
    const w = Math.round(root.clientWidth * dpr), h = Math.round(root.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function frame(now) {
    raf = 0;
    if (!ready || !visible || document.hidden) return;
    resize();
    k += (kTarget - k) * 0.08; kTarget *= 0.97;
    gl.uniform2f(uM, mx, my); gl.uniform1f(uK, k); gl.uniform1f(uT, now / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    root.classList.add('ready');                  // show the canvas only after it holds a picture
    if (k > 0.002 || kTarget > 0.002) raf = requestAnimationFrame(frame);   // stop when settled
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function onMove(e) {
    const r = root.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height;
    kTarget = 1; kick();
  }
  if (finePointer.matches) root.addEventListener('pointermove', onMove, { passive: true });
  // Touch: adapt. Tap sends one ripple from the tap point.
  function onDown(e) { if (e.pointerType !== 'mouse') onMove(e); }
  root.addEventListener('pointerdown', onDown);

  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); });
  io.observe(root);
  document.addEventListener('visibilitychange', kick);

  // On context loss, hide the canvas so the still image shows again.
  const onLost = e => { e.preventDefault(); ready = false; root.classList.remove('ready'); };
  canvas.addEventListener('webglcontextlost', onLost);

  return function destroy() {
    cancelAnimationFrame(raf); io.disconnect();
    document.removeEventListener('visibilitychange', kick);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('webglcontextlost', onLost);
    gl.deleteTexture(tex); gl.deleteBuffer(buf); gl.deleteProgram(prog);
    const ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext();
    root.classList.remove('ready');
  };
}

// Start only when the block is about to be seen. Skip entirely for reduced motion.
const stopLiquid = (function () {
  const root = document.getElementById('gl');
  if (!root || reduceMotion.matches) return () => {};
  let destroy = null;
  const io = new IntersectionObserver(es => {
    if (es[0].isIntersecting && !destroy) { destroy = startLiquid(root); io.disconnect(); }
  }, { rootMargin: '200px' });
  io.observe(root);
  return function stop() { io.disconnect(); if (destroy) destroy(); destroy = null; };
})();
```

- Touch: adapt. A tap sends one ripple. No hover is needed.
- Reduced motion: the code never starts; the still image remains.
- Failure modes: cross-origin image without CORS (the texture fails); non-power-of-two textures needing `CLAMP_TO_EDGE` and a linear filter (set above for WebGL 1); high DPR on a large canvas (capped); a loop that never stops; context loss on mobile (the still image shows when `ready` is cleared; add a restore handler if the effect matters); text drawn inside the canvas (keep text in the DOM).
- Changing the effect: replace the fragment shader body. For halftone, sample the texture on a cell grid and compare luminance to a circle radius. For chromatic offset, sample three times with small channel shifts. Keep shaders short.

## W2. Three.js scene, lazy loaded

Effects: shader-orb, floating-device-mockup (3D version), warp-tunnel, wave-mesh-surface, ribbon-trail-3d.

Three.js is one option. Raw WebGL, or CSS 3D for flat objects, can do small jobs for less weight. If you use a library, pin the version your build tool installs and check its docs for the exact API, since method names change between releases.

```html
<div class="scene" id="scene" role="img" aria-label="Rotating glass orb">
  <img src="orb-still.jpg" alt="" width="800" height="800">
</div>
```

```js
// Load the library only when the block is near the viewport.
const stopScene = (function () {
  const root = document.getElementById('scene');
  if (!root || reduceMotion.matches) return () => {};
  let started = false, stop = null, gone = false;

  const io = new IntersectionObserver(async (es) => {
    if (!es[0].isIntersecting || started) return;
    started = true; io.disconnect();
    try {
      const THREE = await import('three');            // resolved by your bundler or import map
      if (!gone) stop = run(THREE);
    } catch (err) { console.warn('3D scene unavailable, keeping still image', err); }
  }, { rootMargin: '300px' });
  io.observe(root);
  function teardown() { gone = true; io.disconnect(); if (stop) stop(); stop = null; }

  function run(THREE) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    root.append(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 5;
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 6), new THREE.MeshNormalMaterial());
    scene.add(mesh);

    function resize() {
      const w = root.clientWidth, h = root.clientHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize); ro.observe(root);

    let raf = 0, visible = true;
    const vis = new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) loop(); });
    vis.observe(root);
    function loop() {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      mesh.rotation.y += 0.004; mesh.rotation.x += 0.002;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener('visibilitychange', loop);
    loop();

    return function dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); vis.disconnect();
      document.removeEventListener('visibilitychange', loop);
      mesh.geometry.dispose(); mesh.material.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }
  return teardown;
})();
```

- Touch: works for auto-rotation. Add pointer or drag input only as an extra.
- Reduced motion: no scene; the still image stays.
- Failure modes: shipping the whole library in the first bundle; geometry with huge segment counts; textures of 4k size on phones; not disposing geometry, materials and textures (memory grows); canvas with no accessible name or hidden text.

## A1. Ambient particle canvas with pointer force

Effects: pointer-particle-field, ambient-particle-drift, constellation-lines.

```html
<div class="field" id="field"><canvas id="fieldCanvas" aria-hidden="true"></canvas></div>
```

```css
.field { position: absolute; inset: 0; pointer-events: none; }
.field canvas { width: 100%; height: 100%; display: block; }
```

```js
const stopField = (function () {
  const root = document.getElementById('field');
  const cv = document.getElementById('fieldCanvas');
  const ctx = cv.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const pointer = { x: -9999, y: -9999 };
  let W = 0, H = 0, parts = [], raf = 0, visible = false;

  function size() {
    W = root.clientWidth; H = root.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(160, Math.round((W * H) / 12000));         // count scales with area, capped
    parts = Array.from({ length: n }, () => {
      const x = Math.random() * W, y = Math.random() * H;
      return { x, y, hx: x, hy: y, vx: 0, vy: 0 };
    });
  }
  function drawStill() {
    ctx.fillStyle = 'rgba(255,255,255,.6)'; parts.forEach(p => ctx.fillRect(p.x, p.y, 2, 2));
  }
  function draw() {
    raf = 0;
    if (!visible || document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    for (const p of parts) {
      const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy;
      if (d2 < 14000) { const f = (1 - d2 / 14000) * 2; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx += (p.hx - p.x) * 0.02; p.vy += (p.hy - p.y) * 0.02;   // spring home
      p.vx *= 0.9; p.vy *= 0.9; p.x += p.vx; p.y += p.vy;
      ctx.fillRect(p.x, p.y, 2, 2);
    }
    raf = requestAnimationFrame(draw);
  }
  function kick() { if (visible && !document.hidden && !raf) raf = requestAnimationFrame(draw); }
  size();
  if (reduceMotion.matches) {                                     // static dots, no loop
    drawStill();
    const ro = new ResizeObserver(() => { size(); drawStill(); });
    ro.observe(root);
    return function stop() { ro.disconnect(); };
  }
  const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; kick(); });
  io.observe(root);
  const ro = new ResizeObserver(size); ro.observe(root);
  document.addEventListener('visibilitychange', kick);
  function onMove(e) {
    const r = root.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
  }
  if (finePointer.matches) addEventListener('pointermove', onMove, { passive: true });
  return function stop() {
    cancelAnimationFrame(raf); raf = 0; visible = false;
    io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', kick);
    removeEventListener('pointermove', onMove);
  };
})();
```

- Touch: adapt. No pointer force; particles drift back to rest. Add a slow automatic wander if the effect is the page's signature.
- Failure modes: counts that ignore screen size; a canvas behind text lowering contrast (check it); running while hidden.

## A2. Film grain with an SVG filter

Effect: film-grain, halftone-texture (different pattern).

```html
<div class="grain" aria-hidden="true"></div>
<svg width="0" height="0" aria-hidden="true" focusable="false"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></svg>
```

```css
.grain { position: fixed; inset: -10%; pointer-events: none; z-index: 5; opacity: .08; filter: url(#noise); background: #888; }
@media (prefers-reduced-motion: no-preference) { .grain { animation: grain 1s steps(6) infinite; } }
@keyframes grain { 0% { transform: translate(0,0); } 20% { transform: translate(-5%,3%); } 40% { transform: translate(4%,-6%); } 60% { transform: translate(-3%,5%); } 80% { transform: translate(6%,2%); } 100% { transform: translate(0,0); } }
```

- Keep opacity low and check text contrast. A fixed full-screen filter is costly on weak devices; pre-render a small noise PNG and tile it if you see jank.
- Touch: works. Reduced motion: a still grain (the animation is off).
- Failure modes: grain over small text; filter on a huge element; `mix-blend-mode` on top of video.

## A3. Gooey SVG-filter pill indicator

Effect: gooey-nav-pill, blob-hover-fill.

```html
<nav class="gnav" aria-label="Main">
  <span class="pill-layer" aria-hidden="true"><span class="pill" id="pill"></span></span>
  <a href="#a" class="active" aria-current="page">Home</a><a href="#b">Work</a><a href="#c">About</a>
</nav>
<svg width="0" height="0" aria-hidden="true" focusable="false"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></svg>
```

```css
.gnav { position: relative; display: inline-flex; gap: .25rem; }
.gnav a { position: relative; z-index: 1; padding: .6rem 1rem; }
.pill-layer { position: absolute; inset: 0; filter: url(#goo); }   /* filter only the indicator, never the text */
.pill-layer { opacity: .15; }                          /* fade after the filter: the filter needs a solid shape */
.pill { position: absolute; top: 0; left: 0; height: 100%; width: 0; background: currentColor; border-radius: 999px; transition: transform .45s cubic-bezier(.3,1.4,.5,1), width .45s cubic-bezier(.3,1.4,.5,1); }
@media (prefers-reduced-motion: reduce) { .pill { transition: none; } }
```

```js
const stopPill = (function () {
  const nav = document.querySelector('.gnav');
  const pill = document.getElementById('pill');
  const active = () => nav.querySelector('.active');
  function move(a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
  function rest() { move(active()); }
  const undo = [];
  nav.querySelectorAll('a').forEach(a => {
    const enter = () => move(a);
    const click = () => {
      const old = active(); old.classList.remove('active'); old.removeAttribute('aria-current');
      a.classList.add('active'); a.setAttribute('aria-current', 'page'); move(a);
    };
    a.addEventListener('mouseenter', enter);
    a.addEventListener('focus', enter);
    a.addEventListener('click', click);
    undo.push(() => { a.removeEventListener('mouseenter', enter); a.removeEventListener('focus', enter); a.removeEventListener('click', click); });
  });
  function leave(e) { if (!e.relatedTarget || !nav.contains(e.relatedTarget)) rest(); }
  nav.addEventListener('mouseleave', rest);
  nav.addEventListener('focusout', leave);
  addEventListener('resize', rest);
  rest();
  return function stop() {
    undo.forEach(f => f());
    nav.removeEventListener('mouseleave', rest); nav.removeEventListener('focusout', leave);
    removeEventListener('resize', rest);
  };
})();
```

- Touch: works (tap moves the pill).
- Failure modes: applying the gooey filter to the text (blurs it); `filter` on a huge element; the indicator and real current-page state out of sync (the code above keeps `aria-current` on the real link); fading the pill with its own `opacity` (the filter then turns it fully transparent; fade the layer instead).

## A4. Perspective grid floor and `@property` glow

Effects: perspective-grid-floor, border-glow (animated angle), floating-3d-object.

```html
<div class="floor" aria-hidden="true"></div>
<div class="glowcard"><h3>Plan</h3></div>
<div class="bob" aria-hidden="true"><img src="object.png" alt="" width="300" height="300"></div>
```

```css
.floor { position: absolute; left: 0; right: 0; bottom: 0; height: 50%; overflow: hidden; perspective: 400px; mask-image: linear-gradient(transparent, #000 60%); -webkit-mask-image: linear-gradient(transparent, #000 60%); }
.floor::before { content: ""; position: absolute; inset: -100% -50% 0; transform: rotateX(70deg); transform-origin: bottom; background-image: linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px); background-size: 48px 48px; opacity: .35; }
@media (prefers-reduced-motion: no-preference) { .floor::before { animation: floor-move 4s linear infinite; } }
@keyframes floor-move { to { background-position-y: 48px; } }

/* @property lets the browser animate a custom angle. Browsers without it show a static border. */
@property --a { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
.glowcard { position: relative; padding: 1.5rem; border-radius: 1rem; background: #111; }
.glowcard { border: 2px solid #7cf; }                 /* the plain border is the fallback */
@supports (mask-composite: exclude) or (-webkit-mask-composite: xor) {
  .glowcard { border-color: transparent; }
  .glowcard::before { content: ""; position: absolute; inset: -2px; padding: 2px; border-radius: inherit; background: conic-gradient(from var(--a), transparent 0 70%, #7cf 85%, transparent); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }
  @media (prefers-reduced-motion: no-preference) { .glowcard::before { animation: spin-a 4s linear infinite; } }
}
@keyframes spin-a { to { --a: 360deg; } }

.bob { animation: bob 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .bob { animation: none; } }
@keyframes bob { 50% { transform: translateY(-12px) rotate(2deg); } }
```

- Touch and reduced motion: works. All three become static.
- Failure modes: grids behind text (contrast); the animated conic border running on many cards at once; `@property` unsupported (the border shows its first state; check that this still looks fine); mask compositing unsupported (the `@supports` block keeps the plain border, because without the mask the gradient would cover the card).

## A5. Halftone dot pattern

Effect: halftone-texture.

```css
.halftone { background-image: radial-gradient(circle at center, currentColor 0 1.2px, transparent 1.6px); background-size: 8px 8px; opacity: .2; mask-image: linear-gradient(to bottom, #000, transparent); -webkit-mask-image: linear-gradient(to bottom, #000, transparent); }
```

Change `background-size` for coarser dots. For a dot size that follows image brightness, use the canvas or shader route from W1.
