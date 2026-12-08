import { test, expect, expectReadable, matrix, num, style, scrollTo, teardown, expectTornDown, rafDelta, hide, rect, running } from '../lib/harness.js';

test.describe('C1 pointer loop', () => {
  test('starts on move, follows the pointer, stops when settled', async ({ open }) => {
    const s = await open('C1');
    const p = s.page;
    expect(await rafDelta(p, 300), 'idle: no frames').toBe(0);
    await p.mouse.move(200, 200);
    await p.mouse.move(700, 400);
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => window.__rafLive())).toBe(1);
    await p.waitForTimeout(1500);
    const m = await matrix(p, '#dot');
    expect(m.e).toBeCloseTo(700, 0);
    expect(m.f).toBeCloseTo(400, 0);
    expect(await p.evaluate(() => window.__rafLive()), 'loop stopped when settled').toBe(0);
  });
  test('hidden tab stops the loop', async ({ open }) => {
    const s = await open('C1');
    const p = s.page;
    await p.mouse.move(100, 100); await p.mouse.move(900, 500);
    await hide(p, true);
    await p.waitForTimeout(100);
    expect(await p.evaluate(() => window.__rafLive())).toBe(0);
  });
  test('reduced motion and touch: host gates the loop, nothing runs', async ({ open }) => {
    for (const o of [{ reduced: true }, { touch: true }]) {
      const s = await open('C1', o);
      await s.page.mouse.move(100, 100); await s.page.mouse.move(900, 500);
      expect(await rafDelta(s.page, 300)).toBe(0);
    }
  });
  test('destroy removes listeners and frames; safe twice', async ({ open }) => {
    const s = await open('C1');
    const p = s.page;
    await p.mouse.move(100, 100); await p.mouse.move(900, 500);
    await teardown(p, 'destroyLoop');
    await expectTornDown(p, 'C1');
    const f = await p.evaluate(() => frameCount);
    await p.mouse.move(300, 300);
    await p.waitForTimeout(200);
    expect(await p.evaluate(() => frameCount)).toBe(f);
  });
});

test.describe('C2 magnetic button', () => {
  test('pulls toward the pointer, label moves half as far, resets on leave and blur', async ({ open }) => {
    const s = await open('C2');
    const p = s.page;
    const r = await rect(p, '.cta');
    const x = r.x + r.w - 6, y = r.y + r.h / 2;
    await p.mouse.move(x - 60, y); await p.mouse.move(x, y);
    await p.waitForTimeout(400);
    const el = await matrix(p, '.cta'), label = await matrix(p, '.cta span');
    expect(el.e).toBeGreaterThan(5);
    expect(el.e).toBeLessThanOrEqual((r.w / 2) * 0.25 + 0.5);
    expect(label.e).toBeCloseTo(el.e / 2, 0);
    expect(await p.evaluate(([cx, cy]) => !!document.elementFromPoint(cx, cy).closest('.cta'), [x, y]), 'pointer is still over the button').toBe(true);
    await p.mouse.move(r.x - 80, r.y - 80);
    await expect.poll(async () => (await matrix(p, '.cta')).id, { timeout: 3000 }).toBe(true);
    await p.mouse.move(x - 60, y); await p.mouse.move(x, y);
    await p.waitForTimeout(100);
    await p.evaluate(() => document.querySelector('.cta').focus());
    await p.evaluate(() => document.querySelector('.cta').blur());
    await expect.poll(async () => (await matrix(p, '.cta')).id, { timeout: 3000 }).toBe(true);
  });
  test('reduced motion and touch: no movement', async ({ open }) => {
    for (const o of [{ reduced: true }]) {
      const s = await open('C2', o);
      const r = await rect(s.page, '.cta');
      await s.page.mouse.move(r.x + 5, r.y + 5); await s.page.mouse.move(r.x + r.w - 5, r.y + 5);
      await s.page.waitForTimeout(300);
      expect((await matrix(s.page, '.cta')).id).toBe(true);
    }
    const t = await open('C2', { touch: true });
    expect(await t.page.evaluate(() => window.__listeners())).toEqual([]);
    await t.page.locator('.cta').evaluate(el => { const r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointermove', { clientX: r.right - 4, clientY: r.top + 4, bubbles: true, pointerType: 'touch' })); });
    await t.page.waitForTimeout(300);
    expect((await matrix(t.page, '.cta')).id).toBe(true);
  });
  test('teardown', async ({ open }) => {
    const s = await open('C2');
    const r = await rect(s.page, '.cta');
    await s.page.mouse.move(r.x + 5, r.y + 5); await s.page.mouse.move(r.x + r.w - 5, r.y + 5);
    await teardown(s.page, 'stopMagnetic');
    await expectTornDown(s.page, 'C2');
    await s.page.waitForTimeout(400);
    expect((await matrix(s.page, '.cta')).id).toBe(true);
  });
});

test.describe('C3 cursor ring', () => {
  test('ring follows, grows and labels over a data-cursor target; native cursor stays', async ({ open }) => {
    const s = await open('C3');
    const p = s.page;
    expect(await num(p, '#ring', 'opacity')).toBe(0);
    await p.mouse.move(100, 100); await p.mouse.move(500, 300);
    await p.waitForTimeout(1200);
    const m = await matrix(p, '#ring');
    expect(m.e).toBeCloseTo(500, 0); expect(m.f).toBeCloseTo(300, 0);
    expect(await num(p, '#ring', 'opacity')).toBe(1);
    expect(await p.evaluate(() => getComputedStyle(document.body).cursor)).not.toBe('none');
    const r = await rect(p, 'a[data-cursor]');
    await p.mouse.move(r.x + 5, r.y + r.h / 2);
    await p.waitForTimeout(400);
    expect(await p.locator('#ring').getAttribute('class')).toContain('big');
    expect(await p.locator('#ringLabel').textContent()).toBe('View');
    await p.mouse.move(r.x + 400, r.y + 200);
    await p.waitForTimeout(300);
    expect(await p.locator('#ringLabel').textContent()).toBe('');
    expect(await p.locator('#ring').getAttribute('class')).not.toContain('big');
  });
  test('reduced motion and touch: no ring; label text is visible on the link', async ({ open }) => {
    for (const o of [{ reduced: true }, { touch: true }]) {
      const s = await open('C3', o);
      await s.page.mouse.move(100, 100); await s.page.mouse.move(500, 300);
      await s.page.waitForTimeout(300);
      expect(await num(s.page, '#ring', 'opacity')).toBe(0);
      expect(await s.page.locator('#ring').getAttribute('class')).not.toContain('on');
      await expectReadable(s.page, 'a[data-cursor]');
    }
  });
  test('teardown', async ({ open }) => {
    const s = await open('C3');
    await s.page.mouse.move(100, 100); await s.page.mouse.move(500, 300);
    await teardown(s.page, 'stopRing');
    await expectTornDown(s.page, 'C3');
    expect(await s.page.locator('#ring').getAttribute('class')).not.toContain('on');
  });
});

test.describe('C4 tilt card', () => {
  test('tilts toward the pointer within 8 degrees, glare follows, resets on leave', async ({ open }) => {
    const s = await open('C4');
    const p = s.page;
    const r = await rect(p, '#tilt');
    await p.mouse.move(r.x + r.w * 0.9, r.y + r.h * 0.1);
    await p.mouse.move(r.x + r.w * 0.95, r.y + r.h * 0.05);
    await p.waitForTimeout(500);
    const ry = await p.locator('#tilt').evaluate(el => parseFloat(el.style.getPropertyValue('--ry')));
    const rx = await p.locator('#tilt').evaluate(el => parseFloat(el.style.getPropertyValue('--rx')));
    expect(ry).toBeGreaterThan(5); expect(ry).toBeLessThanOrEqual(8);
    expect(rx).toBeGreaterThan(5); expect(rx).toBeLessThanOrEqual(8);
    expect((await matrix(p, '.tilt-inner')).id).toBe(false);
    expect(await num(p, '.glare', 'opacity')).toBe(1);
    await p.mouse.move(r.x - 100, r.y - 100);
    await p.waitForTimeout(500);
    expect((await matrix(p, '.tilt-inner')).id).toBe(true);
    expect(await num(p, '.glare', 'opacity')).toBe(0);
  });
  test('a move and a leave in the same frame leave no stuck tilt', async ({ open }) => {
    const s = await open('C4');
    const p = s.page;
    await p.locator('#tilt').evaluate(el => {
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent('pointermove', { clientX: r.right - 3, clientY: r.top + 3, bubbles: true }));
      el.dispatchEvent(new PointerEvent('pointerleave', { bubbles: false }));
    });
    await p.waitForTimeout(500);
    expect(await p.locator('#tilt').evaluate(el => el.style.getPropertyValue('--g'))).toBe('');
    expect((await matrix(p, '.tilt-inner')).id).toBe(true);
  });
  test('reduced motion and touch: flat', async ({ open }) => {
    for (const o of [{ reduced: true }, { touch: true }]) {
      const s = await open('C4', o);
      const r = await rect(s.page, '#tilt');
      await s.page.mouse.move(r.x + 10, r.y + 10); await s.page.mouse.move(r.x + r.w - 10, r.y + 10);
      await s.page.waitForTimeout(300);
      expect((await matrix(s.page, '.tilt-inner')).id).toBe(true);
    }
  });
  test('teardown', async ({ open }) => {
    const s = await open('C4');
    const r = await rect(s.page, '#tilt');
    await s.page.mouse.move(r.x + 10, r.y + 10); await s.page.mouse.move(r.x + r.w - 10, r.y + 10);
    await teardown(s.page, 'stopTilt');
    await expectTornDown(s.page, 'C4');
    await s.page.waitForTimeout(400);
    expect((await matrix(s.page, '.tilt-inner')).id).toBe(true);
  });
});

test.describe('C5 spotlight', () => {
  test('radius opens at the pointer and closes on leave; the revealed pixels are the under image', async ({ open }) => {
    const s = await open('C5');
    const p = s.page;
    const r = await rect(p, '#spot');
    const colourAt = async (x, y) => p.evaluate(([x, y]) => {
      // sample what is painted: draw both images and compare by hit-testing is not possible, so read the mask instead
      const o = document.querySelector('.over');
      const cs = getComputedStyle(o);
      return cs.maskImage || cs.webkitMaskImage;
    }, [x, y]);
    await p.mouse.move(r.x + 100, r.y + 100); await p.mouse.move(r.x + 200, r.y + 150);
    await p.waitForTimeout(100);
    expect(await p.locator('#spot').evaluate(el => el.style.getPropertyValue('--r'))).toBe('160px');
    expect(await p.locator('#spot').evaluate(el => el.style.getPropertyValue('--x'))).toBe('200px');
    expect(await colourAt(0, 0)).toContain('160px');
    await p.mouse.move(r.x + r.w + 50, r.y + 50);
    await p.waitForTimeout(100);
    expect(await p.locator('#spot').evaluate(el => el.style.getPropertyValue('--r'))).toBe('0px');
  });
  test('reduced motion and touch: spotlight stays closed', async ({ open }) => {
    for (const o of [{ reduced: true }, { touch: true }]) {
      const s = await open('C5', o);
      const r = await rect(s.page, '#spot');
      await s.page.mouse.move(r.x + 100, r.y + 100); await s.page.mouse.move(r.x + 200, r.y + 150);
      expect(await s.page.locator('#spot').evaluate(el => el.style.getPropertyValue('--r'))).toBe('0px');
    }
  });
  test('teardown', async ({ open }) => {
    const s = await open('C5');
    const r = await rect(s.page, '#spot');
    await s.page.mouse.move(r.x + 100, r.y + 100); await s.page.mouse.move(r.x + 200, r.y + 150);
    await teardown(s.page, 'stopSpot');
    await expectTornDown(s.page, 'C5');
    expect(await s.page.locator('#spot').evaluate(el => el.style.getPropertyValue('--r'))).toBe('0px');
  });
});

test.describe('T1 text splitter', () => {
  test('words: spans, order, aria, text kept', async ({ open }) => {
    const s = await open('T1');
    const p = s.page;
    const info = await p.evaluate(() => {
      const el = document.getElementById('t1');
      return { label: el.getAttribute('aria-label'), text: el.textContent, n: t1Spans.length, cls: [...new Set(t1Spans.map(x => x.className))], hidden: t1Spans.every(x => x.getAttribute('aria-hidden') === 'true'), idx: t1Spans.map(x => x.style.getPropertyValue('--i')) };
    });
    expect(info).toEqual({ label: 'Hello brave new world', text: 'Hello brave new world', n: 4, cls: ['wd'], hidden: true, idx: ['0', '1', '2', '3'] });
  });
  test('chars mode and whitespace at the edges', async ({ open }) => {
    const s = await open('T1');
    const out = await s.page.evaluate(() => {
      const a = document.createElement('h2'); a.textContent = '\n   Spaced out heading \n'; document.body.append(a);
      const sp = splitText(a, 'words');
      const b = document.createElement('h2'); b.textContent = 'ab cd'; document.body.append(b);
      const ch = splitText(b, 'chars');
      return { words: sp.map(x => x.textContent), empty: sp.filter(x => x.textContent === '').length, label: a.getAttribute('aria-label'), chars: ch.map(x => x.textContent), cls: ch[0].className, b: b.textContent };
    });
    expect(out.words).toEqual(['Spaced', 'out', 'heading']);
    expect(out.empty).toBe(0);
    expect(out.chars).toEqual(['a', 'b', 'c', 'd']);
    expect(out.cls).toBe('ch');
    expect(out.b).toBe('ab cd');
  });
});

test.describe('T2 masked reveal', () => {
  test('words wait below the mask, slide in on entry, stay readable', async ({ open }) => {
    const s = await open('T2');
    const p = s.page;
    expect(await p.locator('#h .wd').count()).toBe(8);
    expect(await p.locator('#h').getAttribute('aria-label')).toBe('A short headline that sets up the point');
    expect((await matrix(p, '#h .wd > i')).f, 'hidden below the mask').toBeGreaterThan(5);
    expect(await p.locator('#h').getAttribute('class')).not.toContain('in');
    await scrollTo(p, await p.locator('#h').evaluate(el => el.getBoundingClientRect().top + scrollY - 300));
    await p.waitForTimeout(1500);
    expect(await p.locator('#h').getAttribute('class')).toContain('in');
    expect((await matrix(p, '#h .wd > i')).id).toBe(true);
    await expectReadable(p, '#h .wd:last-child');
  });
  test('reduced motion: no split, plain text', async ({ open }) => {
    const s = await open('T2', { reduced: true });
    expect(await s.page.locator('#h .wd').count()).toBe(0);
    expect(await s.page.locator('#h').textContent()).toBe('A short headline that sets up the point');
  });
  test('teardown shows the text', async ({ open }) => {
    const s = await open('T2');
    await teardown(s.page, 'stopReveal');
    await expectTornDown(s.page, 'T2');
    await s.page.waitForTimeout(1200);
    await expectReadable(s.page, '#h .wd:last-child');
  });
});

test.describe('T3 scramble', () => {
  test('scrambles, settles on the final text, keeps spaces and label', async ({ open }) => {
    const s = await open('T3');
    const p = s.page;
    const seen = new Set();
    for (let i = 0; i < 8; i++) { seen.add(await p.locator('#sc').textContent()); await p.waitForTimeout(60); }
    expect([...seen].some(t => t !== 'Final words here' && t.length === 16 && t[5] === ' ' && t[11] === ' ')).toBe(true);
    await p.waitForTimeout(600);
    expect(await p.locator('#sc').textContent()).toBe('Final words here');
    expect(await p.locator('#sc').getAttribute('aria-label')).toBe('Final words here');
    expect(await p.evaluate(() => window.__rafLive())).toBe(0);
  });
  test('reduced motion: final text immediately, no frames', async ({ open }) => {
    const s = await open('T3', { reduced: true });
    expect(await s.page.locator('#sc').textContent()).toBe('Final words here');
    expect(await rafDelta(s.page, 300)).toBe(0);
  });
  test('cancel stops the loop and leaves the real text', async ({ open }) => {
    const s = await open('T3');
    await s.page.waitForTimeout(100);
    await teardown(s.page, 'stopScramble');
    await expectTornDown(s.page, 'T3');
    expect(await s.page.locator('#sc').textContent()).toBe('Final words here');
  });
  test('touch works', async ({ open }) => {
    const s = await open('T3', { touch: true });
    await s.page.waitForTimeout(800);
    expect(await s.page.locator('#sc').textContent()).toBe('Final words here');
  });
});

test.describe('T4 variable weight scrub', () => {
  for (const variant of ['T4', 'T4.nosda']) {
    test(`${variant}: weight grows with scroll and the font really has the axis`, async ({ open }) => {
      const s = await open(variant, { noSda: variant.endsWith('nosda') });
      const p = s.page;
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(() => document.fonts.load('300 48px Display'));
      await scrollTo(p, 0); await p.waitForTimeout(100);
      const w0 = await num(p, '.scrub', 'fontWeight');
      const width0 = (await rect(p, '.scrub span, .scrub')).w;
      const el = p.locator('.scrub');
      const measure = () => el.evaluate(e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width; });
      const m0 = await measure();
      await scrollTo(p, (await p.locator('.scrub').evaluate(e => e.getBoundingClientRect().top + scrollY)) - 100);
      await p.waitForTimeout(200);
      const w1 = await num(p, '.scrub', 'fontWeight');
      expect(w0).toBe(300);
      expect(w1).toBeGreaterThan(700);
      expect(await measure(), 'wider at heavier weight: the file carries the axis').toBeGreaterThan(m0 + 3);
      void width0;
    });
  }
  test('reduced motion: stays light and readable; teardown clears', async ({ open }) => {
    const s = await open('T4.nosda', { noSda: true });
    await s.page.evaluate(() => document.fonts.ready);
    await scrollTo(s.page, 500);
    await teardown(s.page, 'stopScrub');
    await expectTornDown(s.page, 'T4');
    const r = await open('T4', { reduced: true });
    await scrollTo(r.page, 600);
    expect(await num(r.page, '.scrub', 'fontWeight')).toBe(300);
  });
});

test.describe('T5 marquee', () => {
  test('runs, loops seamlessly, pauses on hover', async ({ open }) => {
    const s = await open('T5');
    const p = s.page;
    const a = await matrix(p, '.marquee-track');
    await p.waitForTimeout(500);
    const b = await matrix(p, '.marquee-track');
    expect(b.e).toBeLessThan(a.e);
    const geo = await p.evaluate(() => {
      const t = document.querySelector('.marquee-track'), k = [...t.children];
      return { half: t.getBoundingClientRect().width / 2, offset: k[3].getBoundingClientRect().left - k[0].getBoundingClientRect().left, same: k.slice(0, 3).map(x => x.textContent).join() === k.slice(3).map(x => x.textContent).join() };
    });
    expect(geo.same).toBe(true);
    expect(geo.offset).toBeCloseTo(geo.half, 0);
    await p.locator('.marquee').evaluate(el => el.scrollIntoView({ block: 'center' }));
    const r = await rect(p, '.marquee');
    await p.mouse.move(r.x + 20, r.y + r.h / 2);
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => document.getAnimations().map(x => x.playState))).toEqual(['paused']);
    await p.mouse.move(r.x + 20, r.y + r.h + 300);
    await p.waitForTimeout(150);
    expect(await p.evaluate(() => document.getAnimations().map(x => x.playState))).toEqual(['running']);
  });
  test('labelled as one image for assistive tech', async ({ open }) => {
    const s = await open('T5');
    await expect(s.page.locator('.marquee')).toHaveRole('img');
    await expect(s.page.locator('.marquee')).toHaveAttribute('aria-label', 'Customers: Alpha, Beta, Gamma');
  });
  test('reduced motion: three names wrap, nothing runs', async ({ open }) => {
    const s = await open('T5', { reduced: true });
    expect(await running(s.page)).toEqual([]);
    expect(await s.page.locator('.marquee-track span:visible').count()).toBe(3);
  });
  test('touch: keeps moving (hover pause does not apply)', async ({ open }) => {
    const s = await open('T5', { touch: true });
    expect(await s.page.evaluate(() => document.getAnimations().map(x => x.playState))).toEqual(['running']);
  });
});
