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
  // ?ref= links to a side Easter egg come from before secrets had their own choice. Choosing another one drops it.
  for (const [route, id] of [['/side-easter-eggs/gk', 'wings'], ['/side-easter-eggs/mob', 'shield'], ['/side-easter-eggs/rev', 'katana']]) {
    await page.goto(`${base}${route}?ref=${id}`, { waitUntil: 'networkidle' });
    const picker = page.getByRole('combobox', { name: 'Map secret' });
    assert.equal(await picker.inputValue(), id, `${route}?ref=${id}: opens the linked secret`);
    assert(await page.locator(`#${id}`).isVisible(), `${route}?ref=${id}: shows the linked secret`);
    const other = await picker.locator('option').last().getAttribute('value');
    await picker.selectOption(other);
    await page.locator(`#${other}`).waitFor();
    assert.equal(new URL(page.url()).search, `?secret=${other}`, `${route}: another choice replaces the old link`);
  }
  results.push('old ?ref= links open the right side Easter egg');
  // The Ice Staff page's Spots section went; its three gravestone spots are on the original guide's Ice Staff page.
  for (const address of ['/maps/origins/ice-staff#map', '/maps/origins/IceStaff#map']) {
    await page.goto(`${base}${address}`, { waitUntil: 'networkidle' });
    await settled(page);
    const spots = page.locator('#map');
    assert.equal(await spots.locator('.spot-list li').count(), 3, `${address}: lists the three gravestone spots`);
    const { y: top } = await spots.boundingBox();
    assert(top >= 0 && top < height / 2, `${address}: the spots land in view (top ${Math.round(top)})`);
  }
  await page.goto(`${base}/maps/origins/ice-staff`, { waitUntil: 'networkidle' });
  assert.equal(new URL(page.url()).pathname, '/maps/origins/ice-staff', 'the Ice Staff page itself stays where it is');
  results.push('the old Ice Staff spots link lands on the gravestone spots');
  // Skip to guide moves focus into the page and nothing else: the address keeps its step, and the step stays on screen.
  // The second Revelations address names no step, so the page shows the one saved by the first.
  for (const address of ['/maps/origins#rain-fire', '/maps/origins/og', '/maps/mob-of-the-dead#codes', '/maps/shadows-of-evil#flag',
    '/maps/der-eisendrache#second-wisps', '/maps/der-eisendrache/step-details#step-5', '/maps/zetsubou-no-shima#reveal',
    '/maps/gorod-krovi#valves', '/maps/revelations#symbols', '/maps/revelations', '/side-easter-eggs/gk#wings']) {
    await page.goto(`${base}${address}`, { waitUntil: 'networkidle' });
    await settled(page);
    const view = async () => ({ shown: await page.locator('main').innerText(), scroll: await page.evaluate(() => window.scrollY) });
    const before = await view();
    const url = page.url();
    await page.getByRole('link', { name: 'Skip to guide' }).focus();
    await page.keyboard.press('Enter');
    await settled(page);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'zh-main', `${address}: Skip to guide moves focus into the page`);
    const after = await view();
    assert(after.shown === before.shown, `${address}: Skip to guide shows the same step`);
    assert.equal(after.scroll, before.scroll, `${address}: Skip to guide leaves that step on screen`);
    assert.equal(page.url(), url, `${address}: Skip to guide keeps the step in the address`);
  }
  results.push('Skip to guide keeps the step shown on every guide');
  // The page lands again once its fonts arrive, because they can move the step. A reader who has left by then stays
  // where they are, even when nothing but the scroll position shows it (scrollbar drag, iPhone status bar tap).
  for (const [route, id] of [['/maps/gorod-krovi', 'valves'], ['/maps/zetsubou-no-shima', 'reveal'], ['/maps/revelations', 'engines'], ['/side-easter-eggs/gk', 'wings']]) {
    for (const leaves of [false, true]) {
      const context = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
      // Some pages use no web fonts, so hold the browser's "fonts are ready" signal as well as the files.
      await context.addInitScript(() => {
        const ready = new Promise((settle) => { window.settleFonts = settle; });
        Object.defineProperty(document.fonts, 'ready', { configurable: true, get: () => ready });
      });
      const slow = await context.newPage();
      const held = [];
      let holding = true;
      await slow.route(/\.woff2(\?|$)/, (request) => (holding ? held.push(request) : request.continue()));
      await slow.goto(`${base}${route}#${id}`, { waitUntil: 'domcontentloaded' });
      const target = slow.locator(`[id="${id}"]`);
      await target.waitFor();
      await slow.waitForFunction(() => window.scrollY > 0);
      if (leaves) await slow.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      holding = false;
      await Promise.all(held.map((request) => request.continue()));
      await slow.waitForFunction(() => document.fonts.status === 'loaded');
      await slow.evaluate(async () => {
        window.settleFonts();
        for (let frame = 0; frame < 4; frame += 1) await new Promise(requestAnimationFrame);
      });
      const { scroll, top } = await target.evaluate((element) => ({ scroll: window.scrollY, top: element.getBoundingClientRect().top }));
      if (leaves) assert.equal(scroll, 0, `${route}#${id}: late fonts leave a reader at the top of the page alone`);
      else assert(top >= 0 && top < height / 2, `${route}#${id}: still in view after late fonts (top ${Math.round(top)})`);
      await context.close();
    }
    results.push(`${route}#${id}: lands through late fonts, and never pulls back a reader who scrolled away`);
  }
  assert.deepEqual(errors, [], `page errors: ${errors.join('; ')}`);
} finally {
  await browser.close();
}
results.forEach((line) => console.log(`- ${line}`));
console.log(`${results.length}/${results.length} step-link checks passed.`);
