/*
 * Keyboard focus after a jump or a step change. Three places where it was lost or hidden:
 * - Origins: the Speed Run "Locked" link scrolls to the switch panel; focus has to arrive there too.
 * - Revelations: Next onto the last step (and Previous onto the first) removes the link that was focused.
 * - Der Eisendrache safe code: after a pick, focus goes back to the slot; on a phone scrolled down to the
 *   symbols, the slot must not stay behind the pinned bars.
 * Every check runs even when an earlier one fails.
 */
import './smoke-ready.mjs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { VIEWPORTS } from './smoke-viewports.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const phone = VIEWPORTS.find(({ name }) => name === 'phone');
const desktop = VIEWPORTS.find(({ name }) => name === 'desktop');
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

  await check('Der safe code slot clear of the pinned bars after a pick', phone, async (page) => {
    await page.goto(base + '/maps/der-eisendrache/wisps#first-lab-visit');
    const note = page.locator('.de-safe-note').first();
    await note.locator('.de-safe-slot').first().click();
    await note.locator('.de-safe-choice').first().waitFor();
    const measure = () => page.evaluate((selector) => {
      const slot = document.querySelector('.de-safe-slot');
      const choice = [...document.querySelectorAll('.de-safe-choice')].at(-1).getBoundingClientRect();
      const pinned = Math.max(0, ...[...document.querySelectorAll(selector)]
        .filter((element) => ['fixed', 'sticky'].includes(getComputedStyle(element).position))
        .map((element) => element.getBoundingClientRect().bottom));
      return { slot: Math.round(slot.getBoundingClientRect().top), pinned: Math.round(pinned),
        choice: { x: choice.x + choice.width / 2, y: choice.y + choice.height / 2 } };
    }, PINNED);
    // Scroll down to the symbols the way a reader does, until the slot sits under the bars, then pick the last symbol.
    const start = await measure();
    await page.mouse.move(phone.width / 2, phone.height / 2);
    await page.mouse.wheel(0, start.slot - 20);
    await page.waitForTimeout(400);
    const scrolled = await measure();
    assert(scrolled.slot < scrolled.pinned, `setup: the slot is at ${scrolled.slot}px, not under the bars (${scrolled.pinned}px)`);
    assert(scrolled.choice.y > scrolled.pinned && scrolled.choice.y < phone.height, 'setup: the last symbol is not on screen');
    await page.mouse.click(scrolled.choice.x, scrolled.choice.y);
    await page.waitForFunction(() => !document.querySelector('.de-safe-choice'));
    const focused = await page.evaluate(() => document.activeElement === document.querySelector('.de-safe-slot'));
    const top = await page.evaluate(() => Math.round(document.querySelector('.de-safe-slot').getBoundingClientRect().top));
    console.log(`Der safe code at ${phone.width}x${phone.height}: slot at ${scrolled.slot}px before the pick, ${top}px after it, pinned bars end at ${scrolled.pinned}px`);
    assert(focused, 'focus did not go back to the slot');
    assert(top >= scrolled.pinned, `the focused slot starts at ${top}px, behind bars that end at ${scrolled.pinned}px`);
  });
} finally {
  await browser.close();
}

for (const failure of failures) console.error('FAIL ' + failure);
if (failures.length) process.exit(1);
console.log(`${passed}/3 keyboard focus checks passed.`);
