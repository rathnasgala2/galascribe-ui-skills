import { test, expect, expectReadable, matrix, num, style, scrollTo, teardown, expectTornDown, rafDelta, wheelBy, hide } from '../lib/harness.js';

const native = page => page.evaluate(() => CSS.supports('animation-timeline: view()'));
const docTop = (page, sel) => page.locator(sel).first().evaluate(el => el.getBoundingClientRect().top + scrollY);

test.describe('S1 scroll-scaling hero', () => {
  for (const variant of ['S1', 'S1.nosda']) {
    test(`${variant}: scale and radius follow scroll`, async ({ open }) => {
      const s = await open(variant, { noSda: variant.endsWith('nosda') });
      const p = s.page;
      if (variant === 'S1') console.log('native scroll-driven animations:', await native(p));
      await scrollTo(p, 0);
      expect((await matrix(p, '#heroMedia')).a).toBeCloseTo(0.82, 1);
      expect(await num(p, '#heroMedia', 'borderTopLeftRadius')).toBeGreaterThan(20);
      const top = await docTop(p, '#heroMedia');
      await scrollTo(p, top + 300);
      await p.waitForTimeout(150);
      expect((await matrix(p, '#heroMedia')).a).toBeGreaterThan(0.99);
      expect(await num(p, '#heroMedia', 'borderTopLeftRadius')).toBeLessThan(1);
      await expectReadable(p, 'h1');
    });
  }
  test('fallback path: unsupported browser still shows everything, and the fallback teardown is clean', async ({ open }) => {
    const s = await open('S1.nosda', { noSda: true });
    const p = s.page;
    await scrollTo(p, 0);
    await expectReadable(p, '#heroMedia img');
    expect(await p.evaluate(() => window.__listeners().includes('scroll'))).toBe(true);
    await teardown(p, 'stopHero');
    await expectTornDown(p, 'S1');
    const a = (await matrix(p, '#heroMedia')).a;
    await scrollTo(p, 1500);
    expect((await matrix(p, '#heroMedia')).a).toBe(a);
  });
  test('reduced motion: full size at every scroll position', async ({ open }) => {
    const s = await open('S1', { reduced: true });
    for (const y of [0, 600, 1200]) { await scrollTo(s.page, y); expect((await matrix(s.page, '#heroMedia')).a).toBe(1); }
  });
  test('touch: scroll drives it', async ({ open }) => {
    const s = await open('S1', { touch: true });
    await scrollTo(s.page, 0);
    const a0 = (await matrix(s.page, '#heroMedia')).a;
    await scrollTo(s.page, (await docTop(s.page, '#heroMedia')) + 300);
    expect((await matrix(s.page, '#heroMedia')).a).toBeGreaterThan(a0);
  });
});

test.describe('S2 pinned horizontal track', () => {
  test('pins on desktop: track travels while the stage stays', async ({ open }) => {
    const s = await open('S2');
    const p = s.page;
    expect(await p.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(true);
    const travel = await p.evaluate(() => document.getElementById('hTrack').scrollWidth - innerWidth);
    expect(travel).toBeGreaterThan(100);
    const top = await docTop(p, '#hscroll');
    expect(await p.evaluate(() => document.getElementById('hscroll').offsetHeight)).toBe(travel + 720);
    await scrollTo(p, top);
    expect((await matrix(p, '#hTrack')).e).toBeCloseTo(0, 0);
    await scrollTo(p, top + travel / 2);
    await p.waitForTimeout(100);
    expect((await matrix(p, '#hTrack')).e).toBeCloseTo(-travel / 2, -1);
    expect(await p.locator('.hscroll-stage').evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(0);
    await scrollTo(p, top + travel);
    await p.waitForTimeout(100);
    expect((await matrix(p, '#hTrack')).e).toBeCloseTo(-travel, -1);
    expect(travel / 720, 'pinned run under three screens').toBeLessThan(3);
  });
  test('Tab to an off-screen panel link brings the panel into view', async ({ open }) => {
    const s = await open('S2');
    const p = s.page;
    await scrollTo(p, await docTop(p, '#hscroll'));
    await p.locator('.hscroll-track li:nth-child(3) a').focus();
    await p.waitForTimeout(250);
    const r = await p.locator('.hscroll-track li:nth-child(3) a').evaluate(el => { const b = el.getBoundingClientRect(); return { l: b.left, r: b.right, w: innerWidth }; });
    expect(r.l).toBeGreaterThanOrEqual(0);
    expect(r.r).toBeLessThanOrEqual(r.w);
    expect(await p.locator('.hscroll-stage').evaluate(el => el.scrollLeft)).toBe(0);
  });
  test('touch and narrow screens keep a native swipe row', async ({ open }) => {
    const s = await open('S2', { touch: true });
    const p = s.page;
    expect(await p.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(false);
    expect(await style(p, '.hscroll-stage', 'overflowX')).toBe('auto');
    expect(await style(p, '.hscroll-stage', 'scrollSnapType')).toContain('x');
    expect((await matrix(p, '#hTrack')).id).toBe(true);
    expect(await p.locator('.hscroll-stage').evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    await expectReadable(p, '.hscroll-track li:nth-child(3) h2');
  });
  test('reduced motion: stays a swipe row', async ({ open }) => {
    const s = await open('S2', { reduced: true });
    expect(await s.page.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(false);
    await expectReadable(s.page, '.hscroll-track li:nth-child(3) h2');
  });
  test('resize across the breakpoint switches modes; load re-measures; teardown is clean', async ({ open }) => {
    const s = await open('S2');
    const p = s.page;
    await p.setViewportSize({ width: 800, height: 720 });
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(false);
    await p.setViewportSize({ width: 1280, height: 720 });
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(true);
    const h = await p.evaluate(() => document.getElementById('hscroll').offsetHeight);
    await p.evaluate(() => { document.getElementById('hTrack').insertAdjacentHTML('beforeend', '<li><h2>Four</h2></li>'); dispatchEvent(new Event('load')); });
    expect(await p.evaluate(() => document.getElementById('hscroll').offsetHeight)).toBeGreaterThan(h);
    await teardown(p, 'stopPinned');
    await expectTornDown(p, 'S2');
    expect(await p.evaluate(() => document.getElementById('hscroll').classList.contains('is-pinned'))).toBe(false);
  });
});

test.describe('S3 svg path draw', () => {
  for (const variant of ['S3', 'S3.nosda']) {
    test(`${variant}: stroke draws with scroll`, async ({ open }) => {
      const s = await open(variant, { noSda: variant.endsWith('nosda') });
      const p = s.page;
      await scrollTo(p, 0);
      await p.waitForTimeout(100);
      expect(await num(p, '#drawPath', 'strokeDashoffset')).toBeGreaterThan(0.9);
      const top = await docTop(p, 'svg.draw');
      await scrollTo(p, top + 400);
      await p.waitForTimeout(150);
      expect(await num(p, '#drawPath', 'strokeDashoffset')).toBeLessThan(0.05);
    });
  }
  test('reduced motion and no JS: fully drawn', async ({ open }) => {
    const r = await open('S3', { reduced: true });
    await scrollTo(r.page, 0);
    expect(await num(r.page, '#drawPath', 'strokeDashoffset')).toBe(0);
    // Without JS the CSS-only path (where supported) still draws as you scroll past; otherwise it is drawn at once.
    const j = await open('S3', { js: false });
    await scrollTo(j.page, (await docTop(j.page, 'svg.draw')) + 600);
    await j.page.waitForTimeout(150);
    expect(await num(j.page, '#drawPath', 'strokeDashoffset')).toBe(0);
  });
  test('touch: scroll draws it; teardown leaves it drawn', async ({ open }) => {
    const s = await open('S3.nosda', { touch: true, noSda: true });
    const p = s.page;
    await scrollTo(p, 0);
    const a = await num(p, '#drawPath', 'strokeDashoffset');
    await scrollTo(p, (await docTop(p, 'svg.draw')) + 400);
    expect(await num(p, '#drawPath', 'strokeDashoffset')).toBeLessThan(a);
    await teardown(p, 'stopDraw');
    await expectTornDown(p, 'S3');
    expect(await num(p, '#drawPath', 'strokeDashoffset')).toBe(0);
  });
});

test.describe('S4 scroll-spy rail', () => {
  test('current link follows the section; one at a time', async ({ open }) => {
    const s = await open('S4');
    const p = s.page;
    for (const id of ['s1', 's2', 's3']) {
      await scrollTo(p, await docTop(p, '#' + id));
      await p.waitForTimeout(150);
      const cur = await p.evaluate(() => [...document.querySelectorAll('.rail a[aria-current="true"]')].map(a => a.getAttribute('href')));
      expect(cur).toEqual(['#' + id]);
    }
    await scrollTo(p, await docTop(p, '#s1'));
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => document.querySelector('.rail a[aria-current="true"]').getAttribute('href'))).toBe('#s1');
    expect(await num(p, '.rail a[href="#s1"]', 'opacity')).toBe(1);
  });
  test('links work without JS; rail hidden on phones; reduced motion has no transition', async ({ open }) => {
    const a = await open('S4', { js: false });
    expect(await a.page.locator('.rail a').count()).toBe(3);
    const t = await open('S4', { touch: true });
    expect(await style(t.page, '.rail', 'display')).toBe('none');
    const r = await open('S4', { reduced: true });
    expect(await style(r.page, '.rail a', 'transitionDuration')).toBe('0s');
  });
  test('teardown', async ({ open }) => {
    const s = await open('S4');
    await teardown(s.page, 'stopSpy');
    await expectTornDown(s.page, 'S4');
  });
});

test.describe('S5 velocity skew', () => {
  async function fling(p) {
    const seen = [];
    for (let i = 0; i < 14; i++) {
      await p.evaluate(() => scrollBy(0, 70));
      await p.waitForTimeout(16);
      seen.push((await matrix(p, '#skewA')).c);   // skewY puts the angle in b
    }
    return seen;
  }
  test('skews while scrolling fast, clamped, then stops its loop and clears', async ({ open }) => {
    const s = await open('S5');
    const p = s.page;
    const seen = [];
    for (let i = 0; i < 14; i++) { await p.evaluate(() => scrollBy(0, 70)); await p.waitForTimeout(16); seen.push((await matrix(p, '#skewA')).b); }
    const max = Math.max(...seen.map(Math.abs));
    expect(max).toBeGreaterThan(0.005);
    expect(Math.atan(max) * 180 / Math.PI).toBeLessThanOrEqual(6.01);
    await p.waitForTimeout(1500);
    expect(await p.evaluate(() => window.__rafLive())).toBe(0);
    expect((await matrix(p, '#skewA')).id).toBe(true);
  });
  test('reduced motion: never skews', async ({ open }) => {
    const s = await open('S5', { reduced: true });
    for (let i = 0; i < 8; i++) { await s.page.evaluate(() => scrollBy(0, 70)); await s.page.waitForTimeout(16); expect((await matrix(s.page, '#skewA')).id).toBe(true); }
  });
  test('touch: works; teardown clears', async ({ open }) => {
    const s = await open('S5', { touch: true });
    const p = s.page;
    let max = 0;
    for (let i = 0; i < 14; i++) { await p.evaluate(() => scrollBy(0, 70)); await p.waitForTimeout(16); max = Math.max(max, Math.abs((await matrix(p, '#skewA')).b)); }
    expect(max).toBeGreaterThan(0.005);
    await teardown(p, 'stopSkew');
    await expectTornDown(p, 'S5');
    expect((await matrix(p, '#skewA')).id).toBe(true);
  });
});

test.describe('S6 count-up', () => {
  test('counts up when entering view and ends on the real number', async ({ open }) => {
    const s = await open('S6');
    const p = s.page;
    expect(await p.locator('.count').textContent()).toBe('1,280');
    await scrollTo(p, await docTop(p, '.count') - 300);
    const seen = new Set();
    for (let i = 0; i < 20; i++) { seen.add(await p.locator('.count').textContent()); await p.waitForTimeout(80); }
    expect(seen.size).toBeGreaterThan(3);
    expect(await p.locator('.count').textContent()).toBe('1,280');
    await p.waitForTimeout(200);
    expect(await p.evaluate(() => window.__rafLive())).toBe(0);
  });
  test('reduced motion: final number at once, no frames', async ({ open }) => {
    const s = await open('S6', { reduced: true });
    await scrollTo(s.page, await docTop(s.page, '.count') - 300);
    await s.page.waitForTimeout(100);
    expect(await s.page.locator('.count').textContent()).toBe('1,280');
    expect(await rafDelta(s.page, 300)).toBe(0);
  });
  test('touch works; teardown mid-count leaves the final number and no frames', async ({ open }) => {
    const s = await open('S6', { touch: true });
    const p = s.page;
    await scrollTo(p, await docTop(p, '.count') - 300);
    await p.waitForTimeout(250);
    await teardown(p, 'stopCount');
    await expectTornDown(p, 'S6');
    expect(await p.locator('.count').textContent()).toBe('1,280');
  });
});

test.describe('S7 image sequence', () => {
  test('poster first; frames load in the background, every 4th first; scroll changes the drawn frame', async ({ open }) => {
    const s = await open('S7', { allowFail: [/frames\//] });
    const p = s.page;
    const reqs = [];
    p.on('request', r => { if (r.url().includes('/frames/')) reqs.push(r.url().replace(/.*\//, '')); });
    await p.reload();
    await p.waitForFunction(() => !document.getElementById('seqCanvas').hidden);
    expect(await p.locator('#seqPoster').isHidden()).toBe(true);
    await p.waitForTimeout(1500);
    expect(reqs).toContain('f0001.webp');
    await p.waitForTimeout(3500);
    expect(reqs.indexOf('f0009.webp'), 'every 4th frame comes first').toBeLessThan(reqs.indexOf('f0003.webp'));
    expect(reqs.indexOf('f0003.webp'), 'then every 2nd').toBeLessThan(reqs.indexOf('f0002.webp'));
    const sample = () => p.evaluate(() => { const c = document.getElementById('seqCanvas'); const d = c.getContext('2d').getImageData(640, 360, 1, 1).data; return [...d].join(','); });
    const top = await docTop(p, '#seq');
    await scrollTo(p, top); const a = await sample();
    await scrollTo(p, top + 700); await p.waitForTimeout(150); const b = await sample();
    await scrollTo(p, top + 2000); await p.waitForTimeout(150); const c = await sample();
    expect(new Set([a, b, c]).size).toBe(3);
    expect(new Set(reqs).size).toBeGreaterThan(100);
  });
  test('reduced motion loads only the first frame; no JS shows the poster', async ({ open }) => {
    const s = await open('S7', { reduced: true });
    const p = s.page;
    const names = await p.evaluate(() => performance.getEntriesByType('resource').map(e => e.name).filter(n => n.includes('/frames/')));
    expect(new Set(names.map(n => n.replace(/.*\//, ''))).size).toBe(1);
    await expectReadable(p, '#seqPoster');
    const j = await open('S7', { js: false });
    await expectReadable(j.page, '#seqPoster');
  });
  test('loader pauses while the tab is hidden and resumes; teardown stops it', async ({ open }) => {
    const s = await open('S7', { allowFail: [/frames\//] });
    const p = s.page;
    const count = () => p.evaluate(() => performance.getEntriesByType('resource').filter(e => e.name.includes('/frames/')).length);
    await p.waitForTimeout(300);
    await hide(p, true);
    await p.waitForTimeout(100);
    const a = await count();
    await p.waitForTimeout(600);
    expect(await count()).toBe(a);
    await hide(p, false);
    await p.waitForTimeout(600);
    expect(await count()).toBeGreaterThan(a);
    await teardown(p, 'stopSequence');
    await expectTornDown(p, 'S7');
    const b = await count();
    await p.waitForTimeout(400);
    expect(await count()).toBe(b);
  });
  test('touch works', async ({ open }) => {
    const s = await open('S7', { touch: true });
    await s.page.waitForFunction(() => !document.getElementById('seqCanvas').hidden);
  });
});
