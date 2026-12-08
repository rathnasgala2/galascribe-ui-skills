import { test as base, expect } from '@playwright/test';

export { expect };
export const ORIGIN = 'http://127.0.0.1:4173';

// Runs before any page script. Counts frames, listeners, observers and draw calls so tests
// can prove loops start, pause and stop. It never changes what the page code sees.
const INSTRUMENT = () => {
  const W = window;
  // requestAnimationFrame
  const raf = W.requestAnimationFrame.bind(W), caf = W.cancelAnimationFrame.bind(W);
  const pending = new Set();
  W.__rafCalls = 0;
  const held = new Map(); let fake = -1;
  W.requestAnimationFrame = cb => {
    W.__rafCalls++;
    if (W.__holdRaf) { const id = fake--; held.set(id, cb); pending.add(id); return id; }   // like a hidden tab: no frames
    const id = raf(t => { pending.delete(id); cb(t); }); pending.add(id); return id;
  };
  W.cancelAnimationFrame = id => { pending.delete(id); held.delete(id); caf(id); };
  W.__releaseRaf = () => { W.__holdRaf = false; for (const [id, cb] of [...held]) { held.delete(id); pending.delete(id); W.requestAnimationFrame(cb); } };
  W.__rafLive = () => pending.size;
  // listeners
  const live = [];
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
  const cap = o => (typeof o === 'boolean' ? o : !!(o && o.capture));
  EventTarget.prototype.addEventListener = function (type, fn, o) {
    if (fn && !(o && o.once) && /127\.0\.0\.1:4173/.test(new Error().stack) && !live.some(e => e.t === this && e.type === type && e.fn === fn && e.c === cap(o))) live.push({ t: this, type, fn, c: cap(o) });
    return add.call(this, type, fn, o);
  };
  EventTarget.prototype.removeEventListener = function (type, fn, o) {
    const i = live.findIndex(e => e.t === this && e.type === type && e.fn === fn && e.c === cap(o));
    if (i >= 0) live.splice(i, 1);
    return rem.call(this, type, fn, o);
  };
  W.__listeners = () => live.map(e => e.type);
  // observers
  const observers = [];
  for (const name of ['IntersectionObserver', 'ResizeObserver']) {
    const O = W[name];
    W[name] = class extends O {
      constructor(...a) { super(...a); this.__t = new Set(); observers.push(this); }
      observe(t, ...r) { this.__t.add(t); return super.observe(t, ...r); }
      unobserve(t) { this.__t.delete(t); return super.unobserve(t); }
      disconnect() { this.__t.clear(); return super.disconnect(); }
    };
  }
  W.__observed = () => observers.reduce((n, o) => n + o.__t.size, 0);
  // draw calls
  W.__draws = { c2d: 0, gl: 0 };
  for (const m of ['fillRect', 'drawImage', 'clearRect', 'putImageData']) {
    const f = CanvasRenderingContext2D.prototype[m];
    CanvasRenderingContext2D.prototype[m] = function (...a) { W.__draws.c2d++; return f.apply(this, a); };
  }
  for (const C of [W.WebGLRenderingContext, W.WebGL2RenderingContext]) {
    if (!C) continue;
    for (const m of ['drawArrays', 'drawElements']) {
      const f = C.prototype[m];
      C.prototype[m] = function (...a) { W.__draws.gl++; return f.apply(this, a); };
    }
  }
  // tab visibility
  let hidden = false;
  Object.defineProperty(document, 'hidden', { get: () => hidden, configurable: true });
  Object.defineProperty(document, 'visibilityState', { get: () => (hidden ? 'hidden' : 'visible'), configurable: true });
  W.__setHidden = v => { hidden = v; document.dispatchEvent(new Event('visibilitychange')); };
  // deterministic Math.random
  let seed = 12345;
  Math.random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // keep the WebGL drawing buffer so tests can read what was drawn
  const gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, opts) {
    if (/webgl/.test(type)) opts = { ...(opts || {}), preserveDrawingBuffer: true };
    return gc.call(this, type, opts);
  };
  // errors thrown inside promises and handlers show up as page errors already
};

// Firefox cannot emulate a coarse pointer. Make the JS checks report one.
const COARSE = () => {
  const real = window.matchMedia.bind(window);
  window.matchMedia = q => {
    const m = real(q);
    if (/hover:\s*hover|pointer:\s*fine/.test(q)) {
      return { matches: false, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; } };
    }
    return m;
  };
};

export const test = base.extend({
  open: async ({ browser, browserName }, use) => {
    const sessions = [];
    const problems = [];
    async function open(file, o = {}) {
      const touch = !!o.touch;
      const ctx = await browser.newContext({
        baseURL: ORIGIN,
        reducedMotion: o.reduced ? 'reduce' : 'no-preference',
        javaScriptEnabled: o.js !== false,
        viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 720 },
        hasTouch: touch,
        isMobile: touch && browserName !== 'firefox',
        deviceScaleFactor: touch ? 2 : 1,
        ...(o.ctx || {})
      });
      // Nothing may leave this machine.
      await ctx.route(u => new URL(u).origin !== ORIGIN && !/^(data|blob|about):/.test(u.toString()), r => { problems.push('outside request ' + r.request().url()); r.abort(); });
      if (o.js !== false) {
        await ctx.addInitScript(INSTRUMENT);
        if (o.noSda) await ctx.addInitScript(() => { const f = CSS.supports.bind(CSS); CSS.supports = (...a) => (String(a[0]).includes('animation-timeline') ? false : f(...a)); });
        if (o.noVt) await ctx.addInitScript(() => { delete Document.prototype.startViewTransition; });
        if (o.init) await ctx.addInitScript(o.init);
      }
      const page = await ctx.newPage();
      const log = { errors: [], warnings: [] };
      page.on('console', m => { if (m.type() === 'error') log.errors.push(m.text()); if (m.type() === 'warning' && !/GL Driver Message|willReadFrequently|WebGL context was lost/.test(m.text())) log.warnings.push(m.text()); });
      page.on('pageerror', e => problems.push('pageerror ' + e.message));
      page.on('requestfailed', r => { if (!(o.allowFail || []).some(re => re.test(r.url()))) problems.push('requestfailed ' + r.url() + ' ' + (r.failure() || {}).errorText); });
      page.on('response', r => { if (r.status() >= 400) problems.push('http ' + r.status() + ' ' + r.url()); });
      await page.goto('/' + file + '.html');
      if (o.js !== false) {
        const coarse = await page.evaluate(() => matchMedia('(hover: none) and (pointer: coarse)').matches);
        if (touch && !coarse) {
          await ctx.addInitScript(COARSE);
          await page.reload();
        }
      }
      const s = {
        page, ctx, log, touch,
        problems,
        async evalTouchReal() { return page.evaluate(() => matchMedia('(hover: none) and (pointer: coarse)').matches); }
      };
      s.log.problems = problems;
      sessions.push(s);
      return s;
    }
    await use(open);
    for (const s of sessions) await s.ctx.close();
    for (const s of sessions) { problems.push(...s.log.errors.map(e => 'console.error ' + e), ...s.log.warnings.map(e => 'console.warn ' + e)); }
    expect(problems, 'page problems').toEqual([]);
  }
});

// Run the same body for each recipe-variant page quickly.
export async function settle(page, ms = 150) { await page.waitForTimeout(ms); }

// True when real, visible content is at the element's centre: not clipped, not transparent.
export async function readable(page, selector, { scroll = true } = {}) {
  const loc = page.locator(selector).first();
  return loc.evaluate((el, doScroll) => {
    if (doScroll) el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return { ok: false, why: 'empty box' };
    let o = 1;
    for (let n = el; n; n = n.parentElement) { const cs = getComputedStyle(n); o *= parseFloat(cs.opacity); if (cs.visibility === 'hidden' || cs.display === 'none') return { ok: false, why: 'hidden ' + n.tagName }; }
    if (o < 0.9) return { ok: false, why: 'opacity ' + o };
    const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    const hit = document.elementFromPoint(x, y);
    if (!hit || !(el.contains(hit) || hit.contains(el))) return { ok: false, why: 'covered or clipped by ' + (hit && hit.tagName + '.' + hit.className) };
    return { ok: true };
  }, scroll);
}
export async function expectReadable(page, selector, opts) {
  const r = await readable(page, selector, opts);
  expect(r.ok, selector + ' readable: ' + (r.why || '')).toBe(true);
}

export const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && document.body.scrollWidth <= innerWidth + 1);
export const running = page => page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').map(a => (a.animationName || a.transitionProperty || a.constructor.name)));

// Frames requested over a window of time.
export async function rafDelta(page, ms = 400) {
  const a = await page.evaluate(() => window.__rafCalls);
  await page.waitForTimeout(ms);
  return (await page.evaluate(() => window.__rafCalls)) - a;
}
export const drawDelta = async (page, key, ms = 400) => {
  const a = await page.evaluate(k => window.__draws[k], key);
  await page.waitForTimeout(ms);
  return (await page.evaluate(k => window.__draws[k], key)) - a;
};

export const scrollY = page => page.evaluate(() => Math.round(scrollY));
export const scrollTo = async (page, y) => { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(80); };
export const style = (page, sel, prop) => page.locator(sel).first().evaluate((el, p) => getComputedStyle(el)[p], prop);
export const hide = (page, v) => page.evaluate(h => window.__setHidden(h), v);

// ---- shared assertions used by the effect specs ----
// a, b, e, f of the 2D matrix (or the 3D one) a computed transform resolves to.
export const matrix = (page, sel, prop = 'transform') => page.locator(sel).first().evaluate((el, p) => {
  const v = getComputedStyle(el)[p];
  const m = new DOMMatrix(v === 'none' ? undefined : v);
  return { a: m.a, b: m.b, c: m.c, d: m.d, e: m.e, f: m.f, id: m.isIdentity };
}, prop);
export const num = (page, sel, prop) => page.locator(sel).first().evaluate((el, p) => parseFloat(getComputedStyle(el)[p]), prop);

// After teardown: no frame pending, no listener, no observed element.
export async function expectTornDown(page, label = '') {
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.__rafLive()), label + ' pending frames').toBe(0);
  expect(await page.evaluate(() => window.__listeners()), label + ' live listeners').toEqual([]);
  expect(await page.evaluate(() => window.__observed()), label + ' observed elements').toBe(0);
}
// Call the recipe's teardown (by global name), twice, and prove it is clean.
export async function teardown(page, name) {
  const before = await page.evaluate(() => window.__listeners().length + window.__observed());
  await page.evaluate(n => { window.eval(n + '()'); }, name);
  await page.evaluate(n => { window.eval(n + '()'); }, name);   // calling twice must not throw
  return before;
}
// Resolve a clip-path number that may be px or %.
export const toPx = (v, total) => (String(v).endsWith('%') ? parseFloat(v) * total / 100 : parseFloat(v));
export const wheelBy = async (page, y, steps = 1) => { for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, y / steps); await page.waitForTimeout(30); } };
export const rect = (page, sel) => page.locator(sel).first().evaluate(el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, top: r.top + scrollY, left: r.left + scrollX }; });
