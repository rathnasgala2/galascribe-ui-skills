import { test, expect, expectReadable, noOverflow, running, rafDelta, scrollY } from '../lib/harness.js';
import { RECIPES } from '../lib/registry.js';
import { CASES } from './cases.js';

for (const r of RECIPES) {
  const c = CASES[r.id];
  test.describe(r.id, () => {
    test('loads clean and content is readable', async ({ open }) => {
      const s = await open(r.id);
      await s.page.waitForTimeout(300);
      for (const sel of c.content) await expectReadable(s.page, sel);
    });

    test('reduced motion: designed static state, no animation, no loop, trigger does nothing', async ({ open }) => {
      test.skip(c.noLoopCheck, 'utility whose loop is the thing under test; covered in its own spec');
      const s = await open(r.id, { reduced: true });
      await s.page.waitForTimeout(300);
      for (const sel of c.content) await expectReadable(s.page, sel);
      expect(await running(s.page), 'running animations').toEqual([]);
      expect(await rafDelta(s.page, 500), 'frames requested by page code').toBe(0);
      expect(await s.page.evaluate(() => window.__rafLive())).toBe(0);
      // Triggers cause no motion: scroll the page and move the pointer.
      await s.page.mouse.move(300, 300); await s.page.mouse.move(500, 360);
      await s.page.evaluate(() => scrollTo(0, innerHeight * 1.5));
      await s.page.waitForTimeout(300);
      expect(await running(s.page), 'running animations after trigger').toEqual([]);
      expect(await rafDelta(s.page, 400), 'frames after trigger').toBe(0);
    });

    test('touch: no overflow, content readable', async ({ open }) => {
      const s = await open(r.id, { touch: true });
      await s.page.waitForTimeout(300);
      expect(await noOverflow(s.page), 'horizontal overflow').toBe(true);
      for (const sel of c.content) await expectReadable(s.page, sel);
      expect(await noOverflow(s.page), 'horizontal overflow after reading').toBe(true);
    });

    test('without JavaScript: main content is readable', async ({ open }) => {
      const s = await open(r.id, { js: false });
      for (const sel of c.content) await expectReadable(s.page, sel);
    });

    test('native scroll and keyboard: same as the page without the recipe', async ({ open, browserName }) => {
      const probe = async file => {
        const s = await open(file);
        await s.page.waitForTimeout(300);
        expect(await s.page.evaluate(() => document.documentElement.scrollHeight > innerHeight * 1.5), 'page scrolls').toBe(true);
        await s.page.mouse.move(640, 360);
        const out = {};
        const settle = async () => { let last = -1, same = 0; for (let i = 0; i < 40; i++) { await s.page.waitForTimeout(250); const y = await scrollY(s.page); same = y === last ? same + 1 : 0; if (same >= 3) return y; last = y; } return last; };
        await s.page.mouse.wheel(0, 300); out.wheel = await settle();
        await s.page.mouse.wheel(0, -100); out.wheelUp = await settle();
        await s.page.evaluate(() => document.activeElement && document.activeElement.blur());
        const before = await scrollY(s.page);
        await s.page.keyboard.press('PageDown');
        await s.page.waitForFunction(y => Math.round(scrollY) !== y, before, { timeout: 8000 });
        out.pageDown = await settle();
        await s.page.keyboard.press('Space'); out.space = await settle();
        await s.page.keyboard.press('ArrowDown'); out.arrow = await settle();
        await s.page.keyboard.press('End'); out.end = await settle();
        await s.page.keyboard.press('Home'); out.home = await settle();
        return out;
      };
      const withRecipe = await probe(r.id);
      const bare = await probe(r.id + '.bare');
      for (const k of ['wheel', 'wheelUp']) expect(Math.abs(withRecipe[k] - bare[k]), `${k}: ${withRecipe[k]} vs bare ${bare[k]}`).toBeLessThanOrEqual(3);
      expect(withRecipe.wheel).toBeGreaterThan(0);
      for (const k of ['pageDown']) expect(Math.abs(withRecipe[k] - bare[k]), `${k}: ${withRecipe[k]} vs bare ${bare[k]}`).toBeLessThanOrEqual(8);
      expect(withRecipe.pageDown, 'PageDown scrolls down').toBeGreaterThan(withRecipe.wheelUp);
      expect(withRecipe.space).toBeGreaterThanOrEqual(withRecipe.pageDown - 2);
      expect(withRecipe.arrow).toBeGreaterThanOrEqual(withRecipe.space - 2);
      expect(withRecipe.home, 'Home returns to top').toBeLessThanOrEqual(1);
      expect(withRecipe.end, 'End reaches the bottom').toBeGreaterThanOrEqual(withRecipe.arrow - 2);
    });

    if (c.tab && c.tab.length) test('Tab reaches every interactive part and focus is visible', async ({ open, browserName }) => {
      const s = await open(r.id);
      await s.page.waitForTimeout(300);
      const reached = new Set();
      for (let i = 0; i < c.tab.length + 4; i++) {
        await s.page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');   // Safari skips buttons and links on plain Tab
        const info = await s.page.evaluate(([sels, ring]) => {
          const el = document.activeElement;
          const hit = sels.find(q => el.matches(q));
          if (!hit) return { hit: null };
          const probe = ring[hit] ? document.querySelector(ring[hit]) : el;
          const cs = getComputedStyle(probe);
          const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
          const shadow = cs.boxShadow !== 'none';
          return { hit, focusVisible: el.matches(':focus-visible'), indicator: outline || shadow };
        }, [c.tab, c.ring || {}]);
        if (info.hit) {
          reached.add(info.hit);
          expect(info.focusVisible, info.hit + ' :focus-visible').toBe(true);
          expect(info.indicator, info.hit + ' has a visible focus indicator').toBe(true);
        }
      }
      expect([...reached].sort()).toEqual([...c.tab].sort());
    });
  });
}
