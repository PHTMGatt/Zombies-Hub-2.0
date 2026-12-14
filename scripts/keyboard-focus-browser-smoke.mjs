/*
 * Keyboard focus after a jump or a step change. Three places where it was lost or hidden:
 * - Origins: the Speed Run "Locked" link scrolls to the switch panel; focus has to arrive there too.
 * - Revelations: Next onto the last step (and Previous onto the first) removes the link that was focused.
 * - Der Eisendrache safe code: after a pick, focus goes back to the slot, and Home goes to the first symbol;
 *   on a small phone (320x568) scrolled down to the symbols, neither may stay behind the pinned bars.
 * Every check runs even when an earlier one fails.
 */
import './smoke-ready.mjs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { VIEWPORTS } from './smoke-viewports.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const phone = VIEWPORTS.find(({ name }) => name === 'phone');
const desktop = VIEWPORTS.find(({ name }) => name === 'desktop');
const small = { width: 320, height: 568 }; // the smallest phone the walk covers
const browser = await chromium.launch();
const failures = [];
let passed = 0;

async function check(name, size, run) {
  const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, reducedMotion: 'reduce' });
  try {
    await run(await context.newPage());
    passed += 1;
  } catch (error) {
    failures.push(`${name}: ${error.message.split('\n')[0]}`);
  } finally {
    await context.close();
  }
}

// The bars pinned over the page (same elements as shared/guide/useHashLanding.js).
const PINNED = '.hub-header, .origins-classic-module .site-header, .map-module header, .map-module [data-pinned]';

try {
  await check('Origins locked Speed Run link', phone, async (page) => {
    await page.goto(base + '/maps/origins/speed-run/lightning');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.getByRole('link', { name: 'Origins Speed Run — Locked', exact: true }).click();
    await page.waitForURL((url) => url.pathname.endsWith('/lightning-staff') && url.hash === '#switches');
    await page.locator('#switches').waitFor();
    const focused = await page.waitForFunction(() => document.getElementById('switches')?.contains(document.activeElement),
      null, { timeout: 5000 }).then(() => true, () => false);
    assert(focused, 'focus did not follow the jump to the switches: it is on <' +
      await page.evaluate(() => document.activeElement?.tagName.toLowerCase()) + '>');
  });

  await check('Revelations Next and Previous at the ends', desktop, async (page) => {
    await page.goto(base + '/maps/revelations');
    const turn = page.locator('.rev-step-turn');
    const heading = page.locator('#rev-current-heading');
    const where = () => page.evaluate(() => {
      const active = document.activeElement;
      return { lost: !active || active === document.body, inGuide: Boolean(active?.closest('.rev-quest')) };
    });
    async function walk(rel) {
      for (let guard = 0; guard < 40 && await turn.locator(`a[rel="${rel}"]`).count(); guard += 1) {
        const title = await heading.getAttribute('aria-label');
        await turn.locator(`a[rel="${rel}"]`).focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction((before) => document.getElementById('rev-current-heading')?.getAttribute('aria-label') !== before, title);
      }
      await page.waitForTimeout(100); // one frame for a focus move that follows the render
      const focus = await where();
      assert(!focus.lost && focus.inGuide, `focus is lost after ${rel === 'next' ? 'Next onto the last step' : 'Previous onto the first step'}`);
    }
    await walk('next');
    await walk('prev');
  });

  // Only a small phone can scroll far enough for this: at 390x844 and wider the page ends before the slot
  // reaches the bars. Measured on the build before the fix (7c0925d4) at 320x568: slot at 20px after a pick,
  // first symbol at 4px after Home, both behind bars that end at 90px.
  await check('Der safe code clear of the pinned bars on a small phone', small, async (page) => {
    const open = async () => {
      await page.goto(base + '/maps/der-eisendrache/wisps#first-lab-visit');
      await page.locator('.de-safe-slot').first().click();
      await page.locator('.de-safe-choice').first().waitFor();
      await page.waitForTimeout(200);
    };
    const measure = () => page.evaluate((selector) => {
      const top = (element) => Math.round(element.getBoundingClientRect().top);
      const choices = [...document.querySelectorAll('.de-safe-choice')];
      const pinned = Math.round(Math.max(0, ...[...document.querySelectorAll(selector)]
        .filter((element) => ['fixed', 'sticky'].includes(getComputedStyle(element).position))
        .map((element) => element.getBoundingClientRect().bottom)));
      const seen = choices.map((element) => element.getBoundingClientRect())
        .filter((box) => box.top > pinned + 4 && box.bottom < innerHeight - 4).at(-1);
      return { pinned, slot: top(document.querySelector('.de-safe-slot')), first: choices.length ? top(choices[0]) : null,
        click: seen ? { x: seen.x + seen.width / 2, y: seen.y + seen.height / 2 } : null };
    }, PINNED);
    // Scroll the way a reader does. A wheel turn does not move focus, so the page keeps the position.
    const wheel = async (distance) => {
      await page.mouse.move(small.width / 2, small.height / 2);
      await page.mouse.wheel(0, distance);
      await page.waitForTimeout(400);
    };

    // Keyboard: focus on the last symbol, the first one scrolled under the bars, then Home.
    await open();
    await page.keyboard.press('End');
    await wheel((await measure()).first - 4);
    const beforeHome = await measure();
    assert(beforeHome.first < beforeHome.pinned, `setup: the first symbol is at ${beforeHome.first}px, not under the bars (${beforeHome.pinned}px)`);
    await page.keyboard.press('Home');
    await page.waitForTimeout(150);
    const afterHome = await measure();
    assert(await page.evaluate(() => document.activeElement === document.querySelector('.de-safe-choice')), 'Home did not focus the first symbol');
    assert(afterHome.first >= afterHome.pinned, `after Home the focused symbol starts at ${afterHome.first}px, behind bars that end at ${afterHome.pinned}px`);

    // Pointer: scroll down to the symbols until the slot is under the bars, pick a symbol; focus returns to the slot.
    await open();
    await wheel((await measure()).slot - 20);
    const scrolled = await measure();
    assert(scrolled.slot < scrolled.pinned, `setup: the slot is at ${scrolled.slot}px, not under the bars (${scrolled.pinned}px)`);
    assert(scrolled.click, 'setup: no symbol is fully on screen to pick');
    await page.mouse.click(scrolled.click.x, scrolled.click.y);
    await page.waitForFunction(() => !document.querySelector('.de-safe-choice'));
    const focused = await page.evaluate(() => document.activeElement === document.querySelector('.de-safe-slot'));
    const afterPick = await measure();
    console.log(`Der safe code at ${small.width}x${small.height}: first symbol ${beforeHome.first}px -> ${afterHome.first}px after Home, slot ${scrolled.slot}px -> ${afterPick.slot}px after a pick, pinned bars end at ${afterPick.pinned}px`);
    assert(focused, 'focus did not go back to the slot');
    assert(afterPick.slot >= afterPick.pinned, `after a pick the focused slot starts at ${afterPick.slot}px, behind bars that end at ${afterPick.pinned}px`);
  });
} finally {
  await browser.close();
}

for (const failure of failures) console.error('FAIL ' + failure);
if (failures.length) process.exit(1);
console.log(`${passed}/3 keyboard focus checks passed.`);
