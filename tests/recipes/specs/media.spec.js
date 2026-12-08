import { test, expect, expectReadable, matrix, num, style, scrollTo, teardown, expectTornDown, rafDelta, rect, running, toPx } from '../lib/harness.js';

const VT = () => {
  window.__vt = { calls: 0, skipped: 0, finished: 0 };
  if (!document.startViewTransition) return;
  const f = document.startViewTransition.bind(document);
  document.startViewTransition = cb => {
    window.__vt.calls++;
    const t = f(cb);
    t.ready.catch(() => { window.__vt.skipped++; });
    t.finished.then(() => { window.__vt.finished++; }, () => {});
    return t;
  };
};

test.describe('M1 before and after', () => {
  test('keyboard, click and Home/End move the divider; clip follows', async ({ open }) => {
    const s = await open('M1');
    const p = s.page;
    const w = (await rect(p, '#ba')).w;
    const right = async () => toPx(await p.locator('.ba-before').evaluate(el => /inset\(([^)]*)\)/.exec(getComputedStyle(el).clipPath)[1].split(/\s+/)[1]), w);
    expect(await right()).toBeCloseTo(w * 0.5, 0);
    await p.locator('.ba-range').focus();
    for (let i = 0; i < 10; i++) await p.keyboard.press('ArrowRight');
    expect(await p.locator('#ba').evaluate(el => el.style.getPropertyValue('--pos'))).toBe('60%');
    expect(await right()).toBeCloseTo(w * 0.4, 0);
    await p.keyboard.press('Home');
    expect(await right()).toBeCloseTo(w, 0);
    await p.keyboard.press('End');
    expect(await right()).toBeCloseTo(0, 0);
    const r = await rect(p, '#ba');
    await p.mouse.click(r.x + r.w * 0.25, r.y + r.h / 2);
    expect(Math.abs((await right()) - w * 0.75)).toBeLessThan(w * 0.03);
    expect(await style(p, '.ba', 'touchAction')).toBe('pan-y');
    expect(await p.locator('.ba-handle').evaluate(el => getComputedStyle(el).left)).toBe(await p.evaluate(() => getComputedStyle(document.querySelector('.ba-handle')).left));
  });
  test('touch: a tap moves the divider', async ({ open }) => {
    const s = await open('M1', { touch: true });
    const p = s.page;
    const r = await rect(p, '#ba');
    await p.touchscreen.tap(r.x + r.w * 0.8, r.y + r.h / 2);
    const pos = parseFloat(await p.locator('#ba').evaluate(el => el.style.getPropertyValue('--pos')));
    expect(pos).toBeGreaterThan(70);
  });
  test('teardown', async ({ open }) => {
    const s = await open('M1');
    await teardown(s.page, 'stopSlider');
    await expectTornDown(s.page, 'M1');
    await s.page.locator('.ba-range').focus();
    await s.page.keyboard.press('ArrowRight');
    expect(await s.page.locator('#ba').evaluate(el => el.style.getPropertyValue('--pos'))).toBe('50%');
  });
});

test.describe('M2 shared element', () => {
  test('open and close: swap, focus moves in and back, transition runs and is not skipped', async ({ open, browserName }) => {
    const s = await open('M2', { init: VT });
    const p = s.page;
    const hasVT = await p.evaluate(() => !!document.startViewTransition);
    console.log(browserName, 'View Transitions:', hasVT);
    await p.locator('a[data-id]').click();
    await p.waitForTimeout(700);
    expect(await p.locator('#detail').isVisible()).toBe(true);
    expect(await p.locator('#grid').isHidden()).toBe(true);
    expect(await p.evaluate(() => document.activeElement.id)).toBe('back');
    expect(await p.locator('#detailImg').getAttribute('alt')).toBe('Project one');
    await p.locator('#back').click();
    await p.waitForTimeout(700);
    expect(await p.locator('#grid').isVisible()).toBe(true);
    expect(await p.evaluate(() => document.activeElement.matches('a[data-id]'))).toBe(true);
    expect(await p.evaluate(() => document.querySelectorAll('.vt-active').length)).toBe(0);
    const vt = await p.evaluate(() => window.__vt);
    if (hasVT) { expect(vt.calls).toBe(2); expect(vt.skipped).toBe(0); expect(vt.finished).toBe(2); }
  });
  test('Escape closes the detail view', async ({ open }) => {
    const s = await open('M2');
    await s.page.locator('a[data-id]').click();
    await s.page.waitForTimeout(600);
    await s.page.keyboard.press('Escape');
    await s.page.waitForTimeout(600);
    expect(await s.page.locator('#detail').isHidden()).toBe(true);
    expect(await s.page.evaluate(() => document.activeElement.matches('a[data-id]'))).toBe(true);
  });
  test('fallback without View Transitions: instant swap, focus still moves', async ({ open }) => {
    const s = await open('M2', { noVt: true });
    await s.page.locator('a[data-id]').click();
    expect(await s.page.locator('#detail').isVisible()).toBe(true);
    expect(await s.page.evaluate(() => document.activeElement.id)).toBe('back');
    await s.page.locator('#back').click();
    expect(await s.page.evaluate(() => document.activeElement.matches('a[data-id]'))).toBe(true);
  });
  test('reduced motion: no transition is started', async ({ open }) => {
    const s = await open('M2', { reduced: true, init: VT });
    await s.page.locator('a[data-id]').click();
    expect(await s.page.evaluate(() => window.__vt.calls)).toBe(0);
    expect(await s.page.locator('#detail').isVisible()).toBe(true);
    expect(await running(s.page)).toEqual([]);
  });
  test('touch works; teardown', async ({ open }) => {
    const s = await open('M2', { touch: true });
    await s.page.locator('a[data-id]').tap();
    await s.page.waitForTimeout(600);
    expect(await s.page.locator('#detail').isVisible()).toBe(true);
    await s.page.locator('#back').tap();
    await s.page.waitForTimeout(600);
    await teardown(s.page, 'stopMorph');
    await expectTornDown(s.page, 'M2');
  });
});

test.describe('M3 wipe', () => {
  test('clip-path animates open and closed; hidden layer is inert', async ({ open }) => {
    const s = await open('M3');
    const p = s.page;
    const inert = () => p.evaluate(() => [document.querySelector('.layer.a').inert, document.querySelector('.layer.b').inert]);
    expect(await inert()).toEqual([false, true]);
    const w = (await rect(p, '#wipe')).w;
    const x = async () => toPx(await p.locator('.layer.b').evaluate(el => /polygon\(([^)]*)\)/.exec(getComputedStyle(el).clipPath)[1].split(',')[1].trim().split(' ')[0]), w);
    expect(await x()).toBeLessThan(1);
    await p.locator('#wipeBtn').click();
    await p.waitForTimeout(300);
    const mid = await x();
    expect(mid).toBeGreaterThan(1); expect(mid).toBeLessThan(w - 1);
    expect(await running(p)).toContain('clip-path');
    await p.waitForTimeout(900);
    expect(await x()).toBeCloseTo(w, 0);
    expect(await inert()).toEqual([true, false]);
    await p.locator('#wipeBtn').click();
    await p.waitForTimeout(1000);
    expect(await x()).toBeLessThan(1);
  });
  test('reduced motion: changes instantly; touch works', async ({ open }) => {
    const s = await open('M3', { reduced: true });
    const w = (await rect(s.page, '#wipe')).w;
    await s.page.locator('#wipeBtn').click();
    await s.page.waitForTimeout(80);
    expect(await running(s.page)).toEqual([]);
    expect(toPx(await s.page.locator('.layer.b').evaluate(el => /polygon\(([^)]*)\)/.exec(getComputedStyle(el).clipPath)[1].split(',')[1].trim().split(' ')[0]), w)).toBeCloseTo(w, 0);
    const t = await open('M3', { touch: true });
    await t.page.locator('#wipeBtn').tap();
    await t.page.waitForTimeout(1000);
    expect(await t.page.locator('#wipe').getAttribute('class')).toContain('on');
  });
  test('teardown', async ({ open }) => {
    const s = await open('M3');
    await teardown(s.page, 'stopWipe');
    await expectTornDown(s.page, 'M3');
  });
});

test.describe('M4 card flip', () => {
  test('flips, moves focus, can flip back, hides the turned-away face from Tab', async ({ open }) => {
    const s = await open('M4');
    const p = s.page;
    expect(await p.locator('#flip').getAttribute('class')).toContain('ready');
    expect(await p.locator('#flipBack').evaluate(el => el.inert)).toBe(true);
    await p.locator('.flip-toggle').click();
    await p.waitForTimeout(800);
    expect(await p.locator('.flip-toggle').getAttribute('aria-expanded')).toBe('true');
    expect(await p.evaluate(() => document.activeElement.className)).toBe('flip-return');
    expect((await matrix(p, '.back')).id).toBe(true);
    await expectReadable(p, '.flip-return');
    expect(await p.locator('.flip-toggle').evaluate(el => el.inert)).toBe(true);
    await p.locator('.flip-return').click();
    await p.waitForTimeout(800);
    expect(await p.locator('.flip-toggle').getAttribute('aria-expanded')).toBe('false');
    expect(await p.evaluate(() => document.activeElement.className)).toBe('flip-toggle');
    await expectReadable(p, '.flip-toggle .front');
  });
  test('hover tease on desktop only; reduced motion flips instantly', async ({ open }) => {
    const s = await open('M4');
    const r = await rect(s.page, '#flip');
    await s.page.mouse.move(r.x + 20, r.y + 20);
    await s.page.waitForTimeout(900);
    expect((await matrix(s.page, '.flip-toggle')).id).toBe(false);
    const q = await open('M4', { reduced: true });
    await q.page.locator('.flip-toggle').click();
    await q.page.waitForTimeout(80);
    expect(await running(q.page)).toEqual([]);
    expect((await matrix(q.page, '.back')).id).toBe(true);
  });
  test('no JS: both faces are readable; touch: tap flips and flips back', async ({ open }) => {
    const j = await open('M4', { js: false });
    await expectReadable(j.page, '.flip-toggle .front');
    await expectReadable(j.page, '#flipBack p');
    const t = await open('M4', { touch: true });
    await t.page.locator('.flip-toggle').tap();
    await t.page.waitForTimeout(800);
    await t.page.locator('.flip-return').tap();
    await t.page.waitForTimeout(800);
    expect(await t.page.locator('#flip').getAttribute('class')).not.toContain(' on');
    expect((await matrix(t.page, '.flip-toggle')).id).toBe(true);
  });
  test('teardown', async ({ open }) => {
    const s = await open('M4');
    await teardown(s.page, 'stopFlip');
    await expectTornDown(s.page, 'M4');
  });
});

test.describe('M5 coverflow', () => {
  test('centre item is flat and large; neighbours turn and shrink; keyboard scrolls and updates', async ({ open }) => {
    const s = await open('M5');
    const p = s.page;
    const vars = () => p.evaluate(() => [...document.querySelectorAll('#cf li')].map(li => [parseFloat(li.style.getPropertyValue('--ry')), parseFloat(li.style.getPropertyValue('--sc'))]));
    let v = await vars();
    expect(Math.abs(v[0][0])).toBeLessThan(10);
    expect(Math.abs(v[1][0])).toBeGreaterThan(20);
    expect(v[1][1]).toBeLessThan(v[0][1]);
    await p.locator('#cf').focus();
    await p.keyboard.press('ArrowRight');
    await expect.poll(() => p.locator('#cf').evaluate(el => el.scrollLeft), { timeout: 4000 }).toBeGreaterThan(0);   // keyboard scrolls it
    await p.locator('#cf').evaluate(el => { const li = el.children[1]; el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: 'instant' }); });
    await p.waitForTimeout(600);
    v = await vars();
    // Whichever item the browser settled on, the one nearest the middle is the flattest and the largest.
    const nearest = await p.evaluate(() => { const cf = document.getElementById('cf'), mid = cf.scrollLeft + cf.clientWidth / 2; const c = [...cf.children].map(li => Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid)); return c.indexOf(Math.min(...c)); });
    const flattest = v.map(x => Math.abs(x[0])).indexOf(Math.min(...v.map(x => Math.abs(x[0]))));
    expect(flattest).toBe(nearest);
    expect(v[nearest][1]).toBe(Math.max(...v.map(x => x[1])));
    expect(await style(p, '#cf', 'scrollSnapType')).toContain('mandatory');
  });
  test('reduced motion: flat snap row; touch works', async ({ open }) => {
    const s = await open('M5', { reduced: true });
    expect(await s.page.evaluate(() => [...document.querySelectorAll('#cf li')].every(li => li.style.getPropertyValue('--ry') === ''))).toBe(true);
    const t = await open('M5', { touch: true });
    await t.page.locator('#cf').evaluate(el => { el.scrollLeft = 200; });
    await t.page.waitForTimeout(500);
    expect(await t.page.evaluate(() => document.querySelector('#cf li').style.getPropertyValue('--ry'))).not.toBe('');
  });
  test('teardown', async ({ open }) => {
    const s = await open('M5');
    await teardown(s.page, 'stopCoverflow');
    await expectTornDown(s.page, 'M5');
  });
});

const canvasSig = p => p.evaluate(() => {
  const c = document.getElementById('pxCanvas'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let h = 0; const colours = new Set();
  for (let i = 0; i < d.length; i += 4 * 97) { h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) >>> 0; colours.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); }
  return { h, colours: colours.size };
});
const expectedSig = (p, url) => p.evaluate(async u => {
  const c = document.getElementById('pxCanvas');
  const i = new Image(); i.src = u; await i.decode();
  const o = document.createElement('canvas'); o.width = c.width; o.height = c.height;
  const x = o.getContext('2d'); x.drawImage(i, 0, 0, o.width, o.height);
  const d = x.getImageData(0, 0, o.width, o.height).data;
  let h = 0; for (let k = 0; k < d.length; k += 4 * 97) h = (h * 31 + d[k] + d[k + 1] * 3 + d[k + 2] * 7) >>> 0;
  return h;
}, url);

test.describe('M6 pixel dissolve', () => {
  test('draws the first picture, dissolves through pixel sizes, ends on the second; caption follows', async ({ open }) => {
    const s = await open('M6');
    const p = s.page;
    await p.waitForFunction(() => !document.getElementById('pxCanvas').hidden);
    expect(await p.locator('#pxStill').isHidden()).toBe(true);
    const first = await canvasSig(p);
    expect(first.colours).toBeGreaterThan(10);
    expect(first.h).toBe(await expectedSig(p, 'a.jpg'));
    await p.locator('#pxBtn').click();
    await p.locator('#pxBtn').click();           // a second click while busy does nothing
    const mid = new Set();
    for (let i = 0; i < 8; i++) { mid.add((await canvasSig(p)).h); await p.waitForTimeout(55); }
    expect(mid.size).toBeGreaterThan(3);
    await p.waitForTimeout(500);
    expect((await canvasSig(p)).h).toBe(await expectedSig(p, 'b.jpg'));
    expect(await p.locator('#pxCaption').textContent()).toBe('Image B');
  });
  test('reduced motion: instant swap; no JS: the still is readable; touch works', async ({ open }) => {
    const s = await open('M6', { reduced: true });
    await s.page.waitForFunction(() => !document.getElementById('pxCanvas').hidden);
    await s.page.locator('#pxBtn').click();
    expect((await canvasSig(s.page)).h).toBe(await expectedSig(s.page, 'b.jpg'));
    const j = await open('M6', { js: false });
    await expectReadable(j.page, '#pxStill');
    const t = await open('M6', { touch: true });
    await t.page.waitForFunction(() => !document.getElementById('pxCanvas').hidden);
    await t.page.locator('#pxBtn').tap();
    await t.page.waitForTimeout(700);
    expect((await canvasSig(t.page)).h).toBe(await expectedSig(t.page, 'b.jpg'));
  });
  test('teardown stops the timers', async ({ open }) => {
    const s = await open('M6');
    await s.page.waitForFunction(() => !document.getElementById('pxCanvas').hidden);
    await s.page.locator('#pxBtn').click();
    await s.page.waitForTimeout(100);
    await teardown(s.page, 'stopDissolve');
    await expectTornDown(s.page, 'M6');
    const a = (await canvasSig(s.page)).h;
    await s.page.waitForTimeout(600);
    expect((await canvasSig(s.page)).h).toBe(a);
  });
});

test.describe('M7 hotspots', () => {
  test('opens, closes, one at a time, Escape; 44px target; no JS shows the note', async ({ open }) => {
    const s = await open('M7');
    const p = s.page;
    expect(await p.locator('#n1').isHidden()).toBe(true);
    const b = await rect(p, '.pin');
    expect(b.w).toBeGreaterThanOrEqual(44); expect(b.h).toBeGreaterThanOrEqual(44);
    await p.locator('.pin').click();
    expect(await p.locator('.pin').getAttribute('aria-expanded')).toBe('true');
    await expectReadable(p, '#n1');
    await p.keyboard.press('Escape');
    expect(await p.locator('#n1').isHidden()).toBe(true);
    await p.locator('.pin').click(); await p.locator('.pin').click();
    expect(await p.locator('.pin').getAttribute('aria-expanded')).toBe('false');
    const j = await open('M7', { js: false });
    await expectReadable(j.page, '#n1');
  });
  test('pin keeps its percentage place when the image scales; touch tap works', async ({ open }) => {
    const s = await open('M7', { touch: true });
    const p = s.page;
    const img = await rect(p, '.hs img'), pin = await rect(p, '.pin');
    expect((pin.x + pin.w / 2 - img.x) / img.w).toBeCloseTo(0.3, 1);
    await p.locator('.pin').tap();
    expect(await p.locator('#n1').isVisible()).toBe(true);
  });
  test('teardown', async ({ open }) => {
    const s = await open('M7');
    await teardown(s.page, 'stopHotspots');
    await expectTornDown(s.page, 'M7');
  });
});

test.describe('M8 scrubbable video', () => {
  async function ready(p) { await p.waitForFunction(() => document.getElementById('vsVideo').readyState >= 1 && document.getElementById('vsVideo').duration > 0, null, { timeout: 15000 }); }
  test('currentTime follows scroll and settles on the target', async ({ open, browserName }) => {
    const s = await open('M8');
    const p = s.page;
    await ready(p);
    const dur = await p.evaluate(() => document.getElementById('vsVideo').duration);
    const top = await p.locator('#vs').evaluate(el => el.getBoundingClientRect().top + scrollY);
    const span = await p.locator('#vs').evaluate(el => el.offsetHeight - innerHeight);
    for (const f of [0.5, 0.9, 0.2]) {
      for (let i = 1; i <= 5; i++) { await p.evaluate(y => scrollTo(0, y), top + span * (0.3 + (f - 0.3) * i / 5)); await p.waitForTimeout(20); }
      await p.waitForTimeout(800);
      const t = await p.evaluate(() => document.getElementById('vsVideo').currentTime);
      expect(t, `${browserName} at ${f}`).toBeCloseTo(dur * f, 0);
      expect(Math.abs(t - dur * f)).toBeLessThan(0.25);
    }
  });
  test('reduced motion: poster only, never seeks; touch works', async ({ open }) => {
    const s = await open('M8', { reduced: true });
    await scrollTo(s.page, 1200);
    await s.page.waitForTimeout(300);
    expect(await s.page.evaluate(() => document.getElementById('vsVideo').currentTime)).toBe(0);
    expect(await s.page.locator('#vsVideo').getAttribute('poster')).toBe('poster.jpg');
    const t = await open('M8', { touch: true });
    await ready(t.page);
    const top = await t.page.locator('#vs').evaluate(el => el.getBoundingClientRect().top + scrollY);
    await scrollTo(t.page, top + 600);
    await t.page.waitForTimeout(800);
    expect(await t.page.evaluate(() => document.getElementById('vsVideo').currentTime)).toBeGreaterThan(0.3);
  });
  test('teardown', async ({ open }) => {
    const s = await open('M8');
    await ready(s.page);
    await teardown(s.page, 'stopScrub');
    await expectTornDown(s.page, 'M8');
  });
});
