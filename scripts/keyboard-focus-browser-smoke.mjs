/*
 * Keyboard focus after a jump or a step change. Three places where it was lost or hidden:
 * - Origins: the Speed Run "Locked" link scrolls to the switch panel; focus has to arrive there too.
 * - Revelations: Next onto the last step (and Previous onto the first) removes the link that was focused.
 * - Der Eisendrache safe code: a focused symbol choice must not sit behind the pinned bars on a phone.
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

  await check('Der safe code choice clear of the pinned bars', phone, async (page) => {
    await page.goto(base + '/maps/der-eisendrache/wisps#first-lab-visit');
    const note = page.locator('.de-safe-note').first();
    await note.locator('.de-safe-slot').first().click();
    const choices = note.locator('.de-safe-choice');
    await choices.first().waitFor();
    await page.keyboard.press('End');
    // Bring the first choice under the pinned bars, then move the keyboard to it.
    await page.evaluate(() => window.scrollBy({ top: document.querySelector('.de-safe-choice').getBoundingClientRect().top - 4, behavior: 'instant' }));
    await page.keyboard.press('Home');
    const measured = await page.evaluate((selector) => {
      const choice = document.querySelector('.de-safe-choice');
      const pinned = Math.max(0, ...[...document.querySelectorAll(selector)]
        .filter((element) => ['fixed', 'sticky'].includes(getComputedStyle(element).position))
        .map((element) => element.getBoundingClientRect().bottom));
      return { top: Math.round(choice.getBoundingClientRect().top), pinned: Math.round(pinned), focused: document.activeElement === choice };
    }, PINNED);
    console.log(`Der safe code at ${phone.width}x${phone.height}: focused choice top ${measured.top}px, pinned bars end at ${measured.pinned}px`);
    assert(measured.focused, 'Home did not focus the first choice');
    assert(measured.top >= measured.pinned, `the focused choice starts at ${measured.top}px, behind bars that end at ${measured.pinned}px`);
  });
} finally {
  await browser.close();
}

for (const failure of failures) console.error('FAIL ' + failure);
if (failures.length) process.exit(1);
console.log(`${passed}/3 keyboard focus checks passed.`);
