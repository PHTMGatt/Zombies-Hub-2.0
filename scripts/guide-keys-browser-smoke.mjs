// Keyboard travel inside a guide (shared/guide/GuideKeys.jsx, Bryen 2026-12-19): Left / Right walk the guide's own
// tab row on every map, Up / Down walk the step list once a step was picked, arrows scroll the page otherwise, the
// site header is never touched, and Shadows' tram keeps Left / Right for its stops.
import './smoke-ready.mjs';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const TABS = [
  ['/maps/origins', '/maps/origins/ice-staff'],
  ['/maps/revelations', '/maps/revelations/apothicon-upgrade'],
  ['/maps/der-eisendrache', '/maps/der-eisendrache/bows'],
  ['/maps/zetsubou-no-shima', '/maps/zetsubou-no-shima/prerequisites'],
  ['/maps/gorod-krovi', '/maps/gorod-krovi/valves'],
  ['/maps/shadows-of-evil/sword', '/maps/shadows-of-evil/speed-run'],
];
const path = page => new URL(page.url()).pathname;

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  for (const [from, to] of TABS) {
    await page.goto(base + from, { waitUntil: 'networkidle' });
    await page.keyboard.press('ArrowRight');
    await page.waitForURL(url => url.pathname === to);
    // A player can't press faster than the new page draws its tab row; wait for it like they would.
    await page.waitForFunction(path => [...document.querySelectorAll('.map-module nav[aria-label$="guide navigation"] a[aria-current="page"]')]
      .some(link => new URL(link.href).pathname === path), to);
    await page.keyboard.press('ArrowLeft');
    await page.waitForURL(url => url.pathname === from);
    await page.waitForTimeout(1300);
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-current')), 'page', from + ': the focus ring is on the tab');
  }

  // Up / Down: scroll until a step is picked, then walk the steps (the hash follows, as for a click).
  await page.goto(base + '/maps/revelations', { waitUntil: 'networkidle' });
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(300);
  assert(await page.evaluate(() => window.scrollY) > 0, 'Down scrolls the page before a step is picked');
  assert.equal(new URL(page.url()).hash, '', 'Down does not pick a step on its own');
  await page.getByRole('navigation', { name: 'Quest steps', exact: true }).getByRole('link').nth(1).click();
  await page.waitForURL(url => url.hash === '#keeper');
  await page.keyboard.press('ArrowDown');
  await page.waitForURL(url => url.hash === '#servant');
  await page.locator('nav[aria-label="Quest steps"] a[aria-current="step"][href$="#servant"]').waitFor();
  await page.keyboard.press('ArrowUp');
  await page.waitForURL(url => url.hash === '#keeper');

  // Typing and held modifiers are left alone; the site header never moves.
  await page.keyboard.press('Shift+ArrowRight');
  await page.waitForTimeout(300);
  assert.equal(path(page), '/maps/revelations', 'Shift+Right is left alone');

  // Shadows' tram owns Left / Right on its main guide.
  await page.goto(base + '/maps/shadows-of-evil', { waitUntil: 'networkidle' });
  await page.keyboard.press('ArrowRight');
  await page.waitForURL(url => url.hash === '#sword');
  assert.equal(path(page), '/maps/shadows-of-evil', 'Right moves the tram, not the tab row');

  // Outside a guide nothing happens.
  await page.goto(base + '/allmaps', { waitUntil: 'networkidle' });
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);
  assert.equal(path(page), '/allmaps', 'the hub pages have no arrow travel');

  assert.deepEqual(errors, []);
  console.log('guide keys: ok');
} finally {
  await browser.close();
}
