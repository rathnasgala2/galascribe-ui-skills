import { test, expect, running, rafDelta, hide, scrollTo, teardown, expectTornDown } from '../lib/harness.js';

test.describe('guardrails 2: reduced motion snippet', () => {
  test('stops animation and transition under reduce, leaves them otherwise', async ({ open }) => {
    const a = await open('G2');
    expect(await running(a.page)).toContain('spin');
    const b = await open('G2', { reduced: true });
    expect(await running(b.page)).toEqual([]);
    expect(await b.page.locator('#fx').evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
  });
  test('the change listener fires when the setting flips', async ({ open }) => {
    const s = await open('G2');
    expect(await s.page.evaluate(() => window.__listeners().includes('change'))).toBe(true);
    await s.page.emulateMedia({ reducedMotion: 'reduce' });
    await s.page.waitForTimeout(100);
    expect(await running(s.page)).toEqual([]);
  });
});

test.describe('guardrails 8: watchFrames', () => {
  test('quiet at a normal frame rate', async ({ open }) => {
    const s = await open('G8');
    await s.page.waitForTimeout(1300);
    expect(await s.page.evaluate(() => slowCalls.length)).toBe(0);
  });
  test('slow frames step quality down, then stop and show the still', async ({ open }) => {
    const s = await open('G8');
    const p = s.page;
    await p.evaluate(() => { (function burn() { const t = performance.now(); while (performance.now() - t < 40); requestAnimationFrame(burn); })(); });
    await p.waitForFunction(() => stillShown > 0, null, { timeout: 30000 });
    expect(await p.evaluate(() => slowCalls)).toEqual([{ dpr: 1 }, { count: 0.5 }]);
    expect(await p.evaluate(() => stillShown)).toBe(1);
  });
  test('a hidden tab gap is not mistaken for slow rendering', async ({ open }) => {
    const s = await open('G8');
    const p = s.page;
    await p.evaluate(() => { window.__holdRaf = true; });
    await p.waitForTimeout(1500);
    await p.evaluate(() => window.__releaseRaf());
    await p.waitForTimeout(1200);
    expect(await p.evaluate(() => slowCalls.length)).toBe(0);
  });
  test('stop ends the loop; safe twice', async ({ open }) => {
    const s = await open('G8');
    await s.page.evaluate(() => { stop(); stop(); });
    await s.page.waitForTimeout(200);
    expect(await s.page.evaluate(() => window.__rafLive())).toBe(0);
  });
});

test.describe('guardrails 9: whenVisible', () => {
  test('starts in view, stops out of view, stops when hidden, restarts, tears down', async ({ open }) => {
    const s = await open('G9');
    const p = s.page;
    const c = () => p.evaluate(() => [starts, stops]);
    expect(await c()).toEqual([0, 0]);
    await p.locator('#box').evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - 200));
    await p.waitForTimeout(200);
    expect(await c()).toEqual([1, 0]);
    await hide(p, true);
    await p.waitForTimeout(100);
    expect(await c()).toEqual([1, 1]);
    await hide(p, false);
    await p.waitForTimeout(200);
    expect(await c()).toEqual([2, 1]);
    await scrollTo(p, 0);
    await p.waitForTimeout(200);
    expect(await c()).toEqual([2, 2]);
    await teardown(p, 'stopWatching');
    await expectTornDown(p, 'G9');
  });
  test('hidden tab then back while the box is out of view does not start', async ({ open }) => {
    const s = await open('G9');
    await hide(s.page, true); await hide(s.page, false);
    await s.page.waitForTimeout(200);
    expect(await s.page.evaluate(() => starts)).toBe(0);
  });
});

test.describe('guardrails 12: test snippet', () => {
  test('runs inside page.evaluate, counts frames, finds no running animation', async ({ open }) => {
    const s = await open('G12', { reduced: true });
    const p = s.page;
    const code = await p.evaluate(() => null);
    void code;
    const { section } = await import('../lib/build.js');
    const src = section('guardrails.md', '12. ').js.at(-1);
    const out = await p.evaluate(async body => {
      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      return new AsyncFunction(body + '\nreturn { running: running.length, frames };')();
    }, src);
    expect(out.running).toBe(0);
    expect(out.frames).toBeGreaterThan(20);
  });
});
