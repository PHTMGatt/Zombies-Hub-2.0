import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
// Main guide ↔ tab round trip: every step link on a main guide carries ?from=<its step> (and #section when
// it targets one); the tab page opens, lands on that section, and its "Back to step N" link returns to the
// main guide with that step open. Opened any other way, a tab shows no back link.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { VIEWPORTS } from './smoke-viewports.mjs';
import { DER_STEPS, settled, selectQuestStep } from './smoke-helpers.mjs';
import { loadGuides } from './guide-content.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const guides = ['/maps/der-eisendrache', '/maps/gorod-krovi', '/maps/revelations', '/maps/zetsubou-no-shima'];
const results = [];
const browser = await chromium.launch({ headless: true });
try {
  const { width, height } = VIEWPORTS.find((viewport) => viewport.name === 'phone');
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  for (const guide of guides) {
    await page.goto(`${base}${guide}`, { waitUntil: 'networkidle' });
    const readLinks = () => page.locator('main a[data-step-link]').evaluateAll((anchors) => anchors.map((anchor) => ({
      href: anchor.getAttribute('href'),
      section: anchor.dataset.stepLink,
      step: anchor.closest('[id]:is(li, section, article)')?.id,
    })));
    const links = [];
    if (guide === '/maps/revelations') {
      const ids = await page.locator('.rev-quest-index a[href]').evaluateAll(anchors => anchors.map(anchor => anchor.hash.slice(1)));
      assert.equal(ids.length, 12, 'all twelve Revelations steps have a link');
      for (const id of ids) {
        await selectQuestStep(page, id);
        links.push(...await readLinks());
      }
    } else if (guide === '/maps/der-eisendrache') {
      for (const [id] of DER_STEPS) {
        await page.goto(`${base}${guide}#${id}`);
        await page.locator(`article#${id}`).waitFor();
        links.push(...await readLinks());
      }
      assert.deepEqual([...new Set(links.map(link => link.step))], DER_STEPS.map(([id]) => id), 'every Der step links to a reference');
      // Der's references open as their own pages, so Back has to return to the step the player left.
      await page.goto(`${base}${guide}#second-wisps`);
      await page.getByRole('link', { name: 'Full instructions for Second wisp cycle · Keeper Stone', exact: true }).click();
      await page.waitForURL(url => url.pathname === `${guide}/step-details` && url.hash === '#step-8');
      await page.goBack();
      await page.waitForURL(`${base}${guide}#second-wisps`);
      await page.getByRole('heading', { name: 'Step 8: Second wisp cycle · Keeper Stone', exact: true }).waitFor();
      await settled(page);
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'second-wisps', 'Back focuses the step the player left');
    } else {
      links.push(...await readLinks());
      const trigger = page.locator('main a[data-step-link][aria-haspopup="dialog"]').first();
      await trigger.scrollIntoViewIfNeeded();
      const position = await trigger.boundingBox();
      await trigger.click();
      const reference = page.getByRole('dialog');
      await reference.waitFor();
      assert.equal(new URL(page.url()).pathname, guide);
      assert.equal(await reference.locator('a.quest-reference__source').getAttribute('href'), await trigger.getAttribute('href'));
      await page.keyboard.press('Escape');
      await reference.waitFor({ state: 'detached' });
      assert(await trigger.evaluate(link => link === document.activeElement));
      assert(Math.abs((await trigger.boundingBox()).y - position.y) < 2, 'the same step stays under the cursor');
    }
    assert(links.length > 0, `${guide}: the main guide links its steps to tabs`);
    for (const link of links) {
      const url = new URL(link.href, base);
      assert(url.pathname.startsWith(`${guide}/`), `${guide}: ${link.href} goes to one of its tabs`);
      assert.equal(url.searchParams.get('from'), link.step, `${guide}: ${link.href} says which step it came from`);
      if (link.section) assert.equal(url.hash, `#${link.section}`, `${guide}: ${link.href} targets its section`);
    }

    // Follow the first link and come back.
    const [first] = links;
    await page.goto(new URL(first.href, base).href, { waitUntil: 'networkidle' });
    await settled(page);
    assert.equal(await page.locator('[data-route-error]').count(), 0, `${first.href}: the tab loads`);
    if (first.section) {
      const top = await page.locator(`#${first.section}`).evaluate((element) => element.getBoundingClientRect().top);
      assert(top >= 0 && top < height / 2, `${first.href}: lands on #${first.section} (top ${Math.round(top)})`);
    }
    const back = page.locator(`[data-back-to-step="${first.step}"]`);
    assert.equal(await back.count(), 1, `${first.href}: one "Back to step" link`);
    assert((await back.boundingBox()).height >= 44, `${first.href}: the back link is a 44px target`);
    await back.click();
    await page.waitForURL((url) => url.pathname === guide && url.hash === `#${first.step}`);
    await page.locator(`#${first.step}`).waitFor({ state: 'visible' });
    results.push(`${guide}: ${links.length} step links; ${first.href} and back to #${first.step}`);
  }

  // A section deep link on a tab lands on that section, under the pinned header, with the back link.
  await page.goto(`${base}/maps/origins/fire-staff?from=build-staffs#puzzle`, { waitUntil: 'networkidle' });
  await settled(page);
  const puzzleTop = await page.locator('#puzzle').evaluate((element) => element.getBoundingClientRect().top);
  assert(puzzleTop >= 0 && puzzleTop < height / 2, `Fire Staff #puzzle lands in view (top ${Math.round(puzzleTop)})`);
  assert(await page.locator('[data-back-to-step="build-staffs"]').isVisible(), 'Fire Staff offers the way back to its step');
  await page.goto(`${base}/maps/origins/fire-staff?from=not-a-step`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('[data-back-to-step]').count(), 0, 'an unknown ?from= shows no back link');
  await page.goto(`${base}/maps/origins/fire-staff`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('[data-back-to-step]').count(), 0, 'opened from the nav: no back link');
  results.push('Origins Fire Staff: #puzzle lands in view; back link only when opened from a real step');
  // Every verified step must remain directly reachable on a phone, including steps inside
  // a different bridge crossing. Each map can place its puzzle photos and controls around it.
  const fieldGuides = (await loadGuides()).filter(({ route }) =>
    route.startsWith('/maps/') && !['/maps/origins', '/maps/revelations'].includes(route));
  const derTitles = new Map(DER_STEPS);
  for (const { guide, route, steps } of fieldGuides) {
    for (const step of steps) {
      const title = guide === 'der-eisendrache' ? derTitles.get(step.id) : step.title;
      await page.goto(base + route + '#' + step.id, { waitUntil: 'networkidle' });
      const target = page.locator('main [id="' + step.id + '"]');
      await target.waitFor({ state: 'visible' });
      assert.equal(await target.count(), 1, route + ': unique anchor ' + step.id);
      assert(title && (await target.innerText()).includes(title), route + ': heading for ' + step.id);
    }
    results.push(route + ': all ' + steps.length + ' quest steps reachable by their original addresses');
  }
  assert.deepEqual(errors, [], `page errors: ${errors.join('; ')}`);
} finally {
  await browser.close();
}
results.forEach((line) => console.log(`- ${line}`));
console.log(`${results.length}/${results.length} step-link checks passed.`);
