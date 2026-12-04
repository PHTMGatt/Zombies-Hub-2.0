import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { currentTab, guideNav, mainSteps } from './smoke-contract.mjs';
import fs from 'node:fs/promises';
import { VIEWPORTS } from './smoke-viewports.mjs';

// Der Eisendrache (2026-12-03): Main Guide + four bow tabs (Storm, Fire, Wolf, Void). The old tabs redirect to the
// Main Guide step that now holds their facts.
const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const reportUrl = new URL('../artifacts/browser-smoke.json', import.meta.url);
const BASE = '/maps/der-eisendrache';
const results = [];

const assertNoHorizontalOverflow = async (page, route) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert(scrollWidth <= clientWidth + 1, `${route} overflows horizontally: ${scrollWidth}px > ${clientWidth}px`);
};

// The castle art behind an element (header band, or the page backdrop on tablet/desktop) really loads.
const assertArtLoaded = async (page, selector, what) => {
  const background = await page.locator(selector).first().evaluate((element) => getComputedStyle(element).backgroundImage);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${what}: no castle image URL`);
  const loaded = await page.evaluate((src) => new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${what}: the castle art failed to load`);
};

const bowPages = [
  { route: `${BASE}/bows/electric`, heading: 'Storm Bow', required: [/five glowing wind symbols/i, /three urns/i, /20 kills/] },
  { route: `${BASE}/bows/fire`, heading: 'Fire Bow', required: [/four total shots/i, /fireplace/i, /9 kills/] },
  { route: `${BASE}/bows/wolf`, heading: 'Wolf Bow', required: [/castle struck by lightning/i, /slain king/i, /holding the base bow/i] },
  { route: `${BASE}/bows/void`, heading: 'Void Bow', required: [/six skulls/i, /Keeper name/i, /30-second horde/i] },
];

// Old addresses → the Main Guide step that holds their facts now.
const redirects = [
  [`${BASE}/bows`, 'upgrade-bow'],
  [`${BASE}/bows/base`, 'base-bow'],
  [`${BASE}/wisps`, 'first-wisps'],
  [`${BASE}/parts`, 'gear'],
  [`${BASE}/boss`, 'keeper-boss'],
  [`${BASE}/step-details#step-4`, 'first-wisps'],
  [`${BASE}/step-details`, ''],
];

const browser = await chromium.launch({ headless: true });
try {
  for (const { width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));

      let response = await page.goto(`${base}${BASE}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${BASE} returned ${response?.status()}`);
      await mainSteps(page).first().waitFor();
      assert.equal(await mainSteps(page).count(), 12, 'Der guide keeps all 12 steps');
      assert.equal(await page.locator('.de-act__name').count(), 3, 'the steps fall into the egg’s three acts');
      assert.match(await page.locator('.de-header').innerText(), /My Brother’s Keeper/, 'the header names the Easter Egg');
      const mainText = await page.locator('.de-guide').innerText();
      assert.match(mainText, /local\s*\/\s*offline/i);
      assert.match(mainText, /unranked/i);
      assert.match(mainText, /all four bows/i);
      await assertArtLoaded(page, '.de-header__art', `${BASE} header`);
      if (width > 640 && height > 500) await assertArtLoaded(page, '.de-module', `${BASE} page backdrop`);
      assert.equal(await guideNav(page).count(), 1, 'Der Eisendrache keeps one map-level navigation row');
      assert.equal(await guideNav(page).getByRole('link').count(), 5, 'Main Guide + four bow tabs');
      assert.equal(await currentTab(page).count(), 1, 'one current tab');
      assert.equal(errors.length, 0, `${BASE} page errors: ${errors.join('; ')}`);
      await assertNoHorizontalOverflow(page, BASE);

      // The safe-code notepad (step 5) feeds the read-out beside the terminal step (6).
      await page.evaluate(() => window.localStorage.clear());
      await page.reload({ waitUntil: 'networkidle' });
      await page.locator('#past-lab-1').getByLabel('Safe symbol 1').fill('Test');
      await page.locator('#death-ray-safe .de-safe-readout', { hasText: 'Test' }).waitFor({ timeout: 15000 })
        .catch(() => assert.fail('the safe code noted in the past shows at the terminal step'));
      await page.evaluate(() => window.localStorage.clear());
      results.push({ width, route: BASE, passed: true });

      for (const [from, stepId] of redirects) {
        errors.length = 0;
        response = await page.goto(`${base}${from}`, { waitUntil: 'domcontentloaded' });
        assert(response?.ok(), `${from} returned ${response?.status()}`);
        await page.waitForURL((url) => url.pathname === BASE && url.hash === (stepId ? `#${stepId}` : ''), { timeout: 15000 })
          .catch(() => assert.fail(`${from} should land on ${BASE}${stepId ? `#${stepId}` : ''} (at ${page.url()})`));
        await mainSteps(page).first().waitFor();
        if (stepId) assert.equal(await page.locator(`li#${stepId}`).count(), 1, `${from}: its step is on the page`);
        assert.equal(errors.length, 0, `${from} page errors: ${errors.join('; ')}`);
        results.push({ width, route: from, passed: true });
      }

      for (const bow of bowPages) {
        errors.length = 0;
        response = await page.goto(`${base}${bow.route}`, { waitUntil: 'domcontentloaded' });
        assert(response?.ok(), `${bow.route} returned ${response?.status()}`);
        await page.locator('h2.de-bow__title', { hasText: bow.heading }).waitFor();
        assert.equal(errors.length, 0, `${bow.route} page errors: ${errors.join('; ')}`);
        const text = await page.locator('.de-bow').innerText();
        for (const required of bow.required) assert.match(text, required, `${bow.route} is missing ${required}`);
        assert.equal(await currentTab(page).count(), 1, `${bow.route} has one current tab`);
        assert.match(await currentTab(page).innerText(), new RegExp(bow.heading.split(' ')[0]), `${bow.route}: its own tab is current`);
        await assertNoHorizontalOverflow(page, bow.route);
        results.push({ width, route: bow.route, passed: true });
      }

      errors.length = 0;
      const badRoute = `${BASE}/bows/not-a-bow`;
      response = await page.goto(`${base}${badRoute}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${badRoute} returned ${response?.status()}`);
      await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
      assert(await page.locator('[data-page-not-found]').isVisible(), 'Der nested bow catch-all renders shared NotFound');
      assert.equal(errors.length, 0, `${badRoute} page errors: ${errors.join('; ')}`);
      await assertNoHorizontalOverflow(page, badRoute);
      results.push({ width, route: badRoute, passed: true });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

let existing = [];
try {
  existing = JSON.parse(await fs.readFile(reportUrl, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
await fs.writeFile(reportUrl, JSON.stringify([...existing, ...results], null, 2));
console.log(`${results.length}/${results.length} Der Eisendrache browser health checks passed.`);
