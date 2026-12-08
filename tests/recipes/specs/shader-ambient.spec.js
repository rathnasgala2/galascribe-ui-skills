import { test, expect, expectReadable, matrix, num, style, scrollTo, teardown, expectTornDown, rafDelta, drawDelta, hide, rect, running } from '../lib/harness.js';

const glSig = (p, sel) => p.evaluate(s => {
  const c = document.querySelector(s);
  const o = document.createElement('canvas'); o.width = c.width; o.height = c.height;
  const x = o.getContext('2d'); x.drawImage(c, 0, 0);
  const d = x.getImageData(0, 0, o.width, o.height).data;
  let h = 0; const colours = new Set();
  for (let i = 0; i < d.length; i += 4 * 53) { h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) >>> 0; colours.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); }
  return { h, colours: colours.size, w: c.width };
}, sel);
const hasGL = p => p.evaluate(() => !!document.createElement('canvas').getContext('webgl'));
const atTop = (p, sel, off = 150) => p.locator(sel).evaluate((el, o) => scrollTo(0, el.getBoundingClientRect().top + scrollY - o), off);

test.describe('W1 liquid shader', () => {
  test('starts near view, draws, ripples on pointer, settles and stops', async ({ open, browserName }) => {
    const s = await open('W1');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    expect(await p.locator('#gl').getAttribute('class') || '').not.toContain('ready');
    expect(await p.evaluate(() => window.__draws.gl)).toBe(0);
    await p.evaluate(() => { window.__drawsAtReady = -1; new MutationObserver(() => { if (document.getElementById('gl').classList.contains('ready') && window.__drawsAtReady < 0) window.__drawsAtReady = window.__draws.gl; }).observe(document.getElementById('gl'), { attributes: true }); });
    await atTop(p, '#gl');
    await p.waitForFunction(() => document.getElementById('gl').classList.contains('ready'), null, { timeout: 8000 });
    expect(await p.evaluate(() => window.__draws.gl), 'drew at least once').toBeGreaterThan(0);
    expect(await p.evaluate(() => window.__drawsAtReady), 'canvas is shown only after the first draw').toBeGreaterThan(0);
    const r = await rect(p, '#gl');
    const before = await glSig(p, '#glCanvas');
    expect(before.colours, 'photo is not uniform').toBeGreaterThan(8);
    expect(before.w).toBeLessThanOrEqual(Math.round(r.w * 1.5) + 1);
    await p.mouse.move(r.x + r.w / 2 - 40, r.y + r.h / 2); await p.mouse.move(r.x + r.w / 2, r.y + r.h / 2);
    await p.waitForTimeout(250);
    const during = await glSig(p, '#glCanvas');
    expect(during.h, 'ripple changes the frame').not.toBe(before.h);
    await p.waitForTimeout(6000);
    expect(await p.evaluate(() => window.__rafLive()), 'loop stops when settled').toBe(0);
  });
  test('pauses off screen and in a hidden tab', async ({ open }) => {
    const s = await open('W1');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#gl');
    await p.waitForFunction(() => document.getElementById('gl').classList.contains('ready'), null, { timeout: 8000 });
    const r = await rect(p, '#gl');
    await p.mouse.move(r.x + 50, r.y + 50); await p.mouse.move(r.x + 200, r.y + 100);
    expect(await drawDelta(p, 'gl', 200)).toBeGreaterThan(0);
    await hide(p, true);
    await p.waitForTimeout(100);
    expect(await drawDelta(p, 'gl', 300), 'hidden').toBe(0);
    await hide(p, false);
    expect(await drawDelta(p, 'gl', 300), 'visible again').toBeGreaterThan(0);
    await scrollTo(p, 0);
    await p.waitForTimeout(150);
    await p.evaluate(() => scrollTo(0, 0));
    expect(await drawDelta(p, 'gl', 400), 'off screen').toBe(0);
  });
  test('touch: a tap sends a ripple', async ({ open }) => {
    const s = await open('W1', { touch: true });
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#gl');
    await p.waitForFunction(() => document.getElementById('gl').classList.contains('ready'), null, { timeout: 8000 });
    const d0 = await p.evaluate(() => window.__draws.gl);
    await p.waitForTimeout(300);
    const r = await rect(p, '#gl');
    const idle = await p.evaluate(() => window.__draws.gl) - d0;
    await p.touchscreen.tap(r.x + r.w / 2, r.y + r.h / 2);
    await p.waitForTimeout(300);
    expect(await p.evaluate(() => window.__draws.gl) - d0).toBeGreaterThan(idle);
  });
  test('reduced motion: never starts; still image stays; no JS: still image', async ({ open }) => {
    const s = await open('W1', { reduced: true });
    await atTop(s.page, '#gl');
    await s.page.waitForTimeout(400);
    expect(await s.page.evaluate(() => window.__draws.gl)).toBe(0);
    expect(await s.page.locator('#gl').getAttribute('class') || '').not.toContain('ready');
    await expectReadable(s.page, '#glFallback');
    expect(await s.page.evaluate(() => document.getElementById('glCanvas').getContext === undefined || document.getElementById('glCanvas').width)).toBe(300);   // untouched default size
  });
  test('context loss brings the still back; teardown frees everything', async ({ open }) => {
    const s = await open('W1');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#gl');
    await p.waitForFunction(() => document.getElementById('gl').classList.contains('ready'), null, { timeout: 8000 });
    await p.evaluate(() => { const g = document.getElementById('glCanvas').getContext('webgl'); g.getExtension('WEBGL_lose_context').loseContext(); });
    await p.waitForTimeout(300);
    expect(await p.locator('#gl').getAttribute('class')).not.toContain('ready');
    await expectReadable(p, '#glFallback');
  });
  test('teardown', async ({ open }) => {
    const s = await open('W1');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#gl');
    await p.waitForFunction(() => document.getElementById('gl').classList.contains('ready'), null, { timeout: 8000 });
    await teardown(p, 'stopLiquid');
    await expectTornDown(p, 'W1');
    expect(await p.locator('#gl').getAttribute('class')).not.toContain('ready');
    expect(await p.evaluate(() => document.getElementById('glCanvas').getContext('webgl').isContextLost())).toBe(true);
  });
});

test.describe('W2 three.js scene', () => {
  const warns = [/3D scene unavailable/];
  async function threeReady(p) { await p.waitForSelector('#scene canvas', { timeout: 15000 }); }
  test('library loads only near the viewport; scene renders and rotates', async ({ open }) => {
    const s = await open('W2');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    const reqs = [];
    p.on('request', r => { if (r.url().includes('/vendor/three/')) reqs.push(r.url()); });
    await p.reload();
    await p.waitForTimeout(500);
    expect(reqs, 'no library before the block is near').toEqual([]);
    await atTop(p, '#scene', 200);
    await threeReady(p);
    expect(reqs.some(u => u.includes('three.module.js'))).toBe(true);
    await p.waitForTimeout(300);
    expect(await p.evaluate(() => window.__draws.gl)).toBeGreaterThan(0);
    const a = await glSig(p, '#scene canvas');
    expect(a.colours).toBeGreaterThan(3);
    await p.waitForTimeout(600);
    expect((await glSig(p, '#scene canvas')).h, 'rotating').not.toBe(a.h);
    expect(await p.locator('#scene canvas').getAttribute('aria-hidden')).toBe('true');
  });
  test('pauses off screen and in a hidden tab', async ({ open }) => {
    const s = await open('W2');
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#scene', 200);
    await threeReady(p);
    expect(await drawDelta(p, 'gl', 300)).toBeGreaterThan(0);
    await hide(p, true);
    await p.waitForTimeout(100);
    expect(await drawDelta(p, 'gl', 300), 'hidden').toBe(0);
    await hide(p, false);
    expect(await drawDelta(p, 'gl', 300), 'visible again').toBeGreaterThan(0);
    await scrollTo(p, 0);
    await p.waitForTimeout(200);
    expect(await drawDelta(p, 'gl', 400), 'off screen').toBe(0);
  });
  test('reduced motion: still image, library never requested', async ({ open }) => {
    const s = await open('W2', { reduced: true });
    const names = [];
    s.page.on('request', r => names.push(r.url()));
    await atTop(s.page, '#scene', 200);
    await s.page.waitForTimeout(500);
    expect(names.filter(u => u.includes('three'))).toEqual([]);
    expect(await s.page.locator('#scene canvas').count()).toBe(0);
    await expectReadable(s.page, '#scene img');
  });
  test('library fails: warns once, keeps the still image', async ({ open }) => {
    const s = await open('W2', { allowFail: [/three/] });
    const p = s.page;
    await p.route('**/vendor/three/**', r => r.abort());
    await atTop(p, '#scene', 200);
    await p.waitForTimeout(800);
    expect(await p.locator('#scene canvas').count()).toBe(0);
    await expectReadable(p, '#scene img');
    // The fixture would flag the warning and the failed request; both are the point of this test.
    s.log.warnings.length = 0; s.log.errors.length = 0; s.problems.length = 0;
  });
  test('touch works; teardown disposes the canvas and stops everything', async ({ open }) => {
    const s = await open('W2', { touch: true });
    const p = s.page;
    test.skip(!(await hasGL(p)), 'no WebGL in this browser build');
    await atTop(p, '#scene', 200);
    await threeReady(p);
    await teardown(p, 'stopScene');
    await expectTornDown(p, 'W2');
    expect(await p.locator('#scene canvas').count()).toBe(0);
  });
});

test.describe('A1 particle field', () => {
  const dots = p => p.evaluate(() => {
    const c = document.getElementById('fieldCanvas'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const pts = []; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) { const k = (i - 3) / 4; pts.push([k % c.width, Math.floor(k / c.width)]); }
    return pts;
  });
  test('draws moving-capable particles, pointer pushes them away, springs back', async ({ open }) => {
    const s = await open('A1');
    const p = s.page;
    await p.waitForTimeout(300);
    const pts = await dots(p);
    expect(pts.length).toBeGreaterThan(50);
    const r = await rect(p, '#field');
    const [tx, ty] = pts[Math.floor(pts.length / 2)];
    await p.mouse.move(r.x + tx - 30, r.y + ty); await p.mouse.move(r.x + tx, r.y + ty);
    await p.waitForTimeout(500);
    const near = (list) => list.filter(([x, y]) => Math.hypot(x - tx, y - ty) < 20).length;
    expect(near(await dots(p)), 'pointer clears the area').toBeLessThan(near(pts));
    await p.mouse.move(r.x + r.w - 5, r.y + r.h - 5);
    await p.waitForTimeout(1500);
    expect(near(await dots(p)), 'particles return').toBeGreaterThanOrEqual(near(pts));
  });
  test('pauses off screen and when hidden, resumes', async ({ open }) => {
    const s = await open('A1');
    const p = s.page;
    expect(await drawDelta(p, 'c2d', 300)).toBeGreaterThan(0);
    await hide(p, true);
    await p.waitForTimeout(100);
    expect(await drawDelta(p, 'c2d', 300), 'hidden').toBe(0);
    await hide(p, false);
    expect(await drawDelta(p, 'c2d', 300), 'resumed').toBeGreaterThan(0);
    await scrollTo(p, 2000);
    await p.waitForTimeout(200);
    expect(await drawDelta(p, 'c2d', 300), 'off screen').toBe(0);
  });
  test('reduced motion: still dots, no loop, survives a resize', async ({ open }) => {
    const s = await open('A1', { reduced: true });
    const p = s.page;
    expect((await dots(p)).length).toBeGreaterThan(50);
    expect(await rafDelta(p, 300)).toBe(0);
    await p.setViewportSize({ width: 900, height: 600 });
    await p.waitForTimeout(300);
    expect((await dots(p)).length).toBeGreaterThan(30);
    expect(await rafDelta(p, 300)).toBe(0);
  });
  test('touch: no pointer force, still runs; teardown', async ({ open }) => {
    const s = await open('A1', { touch: true });
    const p = s.page;
    expect(await drawDelta(p, 'c2d', 300)).toBeGreaterThan(0);
    await teardown(p, 'stopField');
    await expectTornDown(p, 'A1');
    expect(await drawDelta(p, 'c2d', 300)).toBe(0);
  });
});

test.describe('A2 film grain', () => {
  test('filter applied, grain shifts in steps, text stays readable', async ({ open }) => {
    const s = await open('A2');
    const p = s.page;
    expect(await style(p, '.grain', 'filter')).toContain('#noise');
    const a = (await matrix(p, '.grain')).e;
    await p.waitForTimeout(400);
    const seen = new Set([a]);
    for (let i = 0; i < 10; i++) { seen.add((await matrix(p, '.grain')).e); await p.waitForTimeout(100); }
    expect(seen.size).toBeGreaterThan(2);
    expect(await num(p, '.grain', 'opacity')).toBeLessThanOrEqual(0.1);
    await expectReadable(p, '#copy');
  });
  test('reduced motion: still grain', async ({ open }) => {
    const s = await open('A2', { reduced: true });
    expect(await running(s.page)).toEqual([]);
    expect(await style(s.page, '.grain', 'filter')).toContain('#noise');
  });
});

test.describe('A3 gooey pill', () => {
  const pillBox = p => p.evaluate(() => { const e = document.getElementById('pill'); return { w: parseFloat(e.style.width), x: new DOMMatrix(getComputedStyle(e).transform).e }; });
  test('pill follows hover and focus, returns to the current link, tracks aria-current', async ({ open }) => {
    const s = await open('A3');
    const p = s.page;
    await p.waitForTimeout(600);
    const link = n => p.evaluate(i => { const a = document.querySelectorAll('.gnav a')[i]; return { w: a.offsetWidth, x: a.offsetLeft }; }, n);
    const at = async n => { const l = await link(n); const b = await pillBox(p); expect(b.w).toBe(l.w); expect(b.x).toBeCloseTo(l.x, 0); };
    await at(0);
    const b = await rect(p, '.gnav a:nth-of-type(3)');
    await p.mouse.move(b.x + 5, b.y + 5);
    await p.waitForTimeout(700);
    await at(2);
    await p.mouse.move(b.x + 5, b.y + 400);
    await p.waitForTimeout(700);
    await at(0);
    await p.locator('.gnav a:nth-of-type(2)').focus();
    await p.waitForTimeout(700);
    await at(1);
    await p.evaluate(() => document.activeElement.blur());
    await p.waitForTimeout(700);
    await at(0);
    await p.locator('.gnav a:nth-of-type(2)').click();
    await p.waitForTimeout(700);
    await at(1);
    expect(await p.evaluate(() => [...document.querySelectorAll('.gnav a[aria-current]')].map(a => a.textContent))).toEqual(['Work']);
  });
  test('the pill is visible and the text is not filtered', async ({ open }) => {
    const s = await open('A3');
    const p = s.page;
    await p.waitForTimeout(600);
    expect(await style(p, '.gnav a', 'filter')).toBe('none');
    expect(await style(p, '.pill-layer', 'filter')).toContain('#goo');
    const pillRect = await rect(p, '#pill');
    // Sample a pixel inside the pill, left of the label, and one well outside the nav.
    const png = await p.screenshot({ clip: { x: pillRect.x + 2, y: pillRect.y + pillRect.h / 2, width: 1, height: 1 } });
    const out = await p.screenshot({ clip: { x: pillRect.x + 2, y: pillRect.y + pillRect.h + 40, width: 1, height: 1 } });
    const { PNG } = await import('pngjs');
    const px = b => PNG.sync.read(b).data.slice(0, 3);
    const inside = px(png), outside = px(out);
    expect(Math.abs(inside[0] - outside[0]) + Math.abs(inside[1] - outside[1]) + Math.abs(inside[2] - outside[2]), 'the pill paints something').toBeGreaterThan(20);
  });
  test('reduced motion has no transition; touch tap moves the pill; teardown', async ({ open }) => {
    const r = await open('A3', { reduced: true });
    expect(await style(r.page, '.pill', 'transitionDuration')).toBe('0s');
    const t = await open('A3', { touch: true });
    await t.page.locator('.gnav a:nth-of-type(3)').tap();
    await t.page.waitForTimeout(700);
    const l = await t.page.evaluate(() => document.querySelectorAll('.gnav a')[2].offsetLeft);
    expect((await pillBox(t.page)).x).toBeCloseTo(l, 0);
    await teardown(t.page, 'stopPill');
    await expectTornDown(t.page, 'A3');
  });
});

test.describe('A4 grid floor and glow', () => {
  test('floor drifts, glow angle animates, object bobs', async ({ open }) => {
    const s = await open('A4');
    const p = s.page;
    const angle = () => p.evaluate(() => getComputedStyle(document.querySelector('.glowcard'), '::before').getPropertyValue('--a'));
    const bgy = () => p.evaluate(() => getComputedStyle(document.querySelector('.floor'), '::before').backgroundPositionY);
    const a = await angle(), y = await bgy();
    await p.waitForTimeout(600);
    expect(await angle()).not.toBe(a);
    expect(parseFloat(a)).not.toBeNaN();
    expect(await bgy()).not.toBe(y);
    expect((await p.evaluate(() => document.getAnimations().map(x => x.animationName).sort()))).toEqual(expect.arrayContaining(['floor-move', 'spin-a', 'bob']));
    await expectReadable(p, '.glowcard h3');
  });
  test('card text is not covered by the border layer', async ({ open }) => {
    const s = await open('A4');
    const p = s.page;
    const c = await rect(p, '.glowcard');
    const { PNG } = await import('pngjs');
    const png = await p.screenshot({ clip: { x: c.x + c.w - 30, y: c.y + c.h / 2, width: 1, height: 1 } });
    const d = PNG.sync.read(png).data;
    expect([d[0], d[1], d[2]], 'card inside stays the card colour (#111)').toEqual([17, 17, 17]);
  });
  test('fallbacks: no @property, no mask-composite', async ({ open }) => {
    const a = await open('A4.noproperty');
    await expectReadable(a.page, '.glowcard h3');
    const b = await open('A4.nomaskcomposite');
    await expectReadable(b.page, '.glowcard h3');
    expect(await b.page.evaluate(() => getComputedStyle(document.querySelector('.glowcard'), '::before').content)).toBe('none');
    expect(await style(b.page, '.glowcard', 'borderTopColor')).not.toBe('rgba(0, 0, 0, 0)');
    const { PNG } = await import('pngjs');
    const c = await rect(b.page, '.glowcard');
    const d = PNG.sync.read(await b.page.screenshot({ clip: { x: c.x + c.w - 30, y: c.y + c.h / 2, width: 1, height: 1 } })).data;
    expect([d[0], d[1], d[2]]).toEqual([17, 17, 17]);
  });
  test('reduced motion: all static; touch works', async ({ open }) => {
    const r = await open('A4', { reduced: true });
    expect(await running(r.page)).toEqual([]);
    const t = await open('A4', { touch: true });
    await expectReadable(t.page, '.glowcard h3');
  });
});

test.describe('A5 halftone', () => {
  test('dot pattern, 8px cell, fading mask', async ({ open }) => {
    const s = await open('A5');
    const p = s.page;
    expect(await style(p, '#ht', 'backgroundImage')).toContain('radial-gradient');
    expect(await style(p, '#ht', 'backgroundSize')).toBe('8px 8px');
    expect(await style(p, '#ht', 'maskImage').then(v => v || '')).toContain('linear-gradient');
    expect(await num(p, '#ht', 'opacity')).toBeCloseTo(0.2, 2);
    const { PNG } = await import('pngjs');
    const r = await rect(p, '#ht');
    const png = PNG.sync.read(await p.screenshot({ clip: { x: r.x, y: r.y, width: 16, height: 8 } }));
    const shades = new Set(); for (let i = 0; i < png.data.length; i += 4) shades.add(png.data[i]);
    expect(shades.size, 'dots and gaps differ').toBeGreaterThan(1);
    await expectReadable(p, 'p');
  });
});
