import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { visibleTitle } from './smoke-helpers.mjs';
import assert from 'node:assert/strict';
import { mainSteps } from './smoke-contract.mjs';
import fs from 'node:fs/promises';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const reportUrl = new URL('../artifacts/browser-smoke.json', import.meta.url);
import { VIEWPORTS } from './smoke-viewports.mjs';
const results = [];

const assertNoHorizontalOverflow = async (page, route) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert(scrollWidth <= clientWidth + 1, `${route} overflows horizontally: ${scrollWidth}px > ${clientWidth}px`);
};

const assertCssImageLoaded = async (page, route, selector, pseudo = null) => {
  const background = await page.locator(selector).evaluate((element, pseudoElement) => getComputedStyle(element, pseudoElement).backgroundImage, pseudo);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${route} has no artwork URL on ${selector}${pseudo || ''}`);
  const loaded = await page.evaluate(src => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${route} failed to load artwork from ${selector}${pseudo || ''}`);
};

const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    const mainRoute = '/maps/zetsubou-no-shima';
    let response = await page.goto(`${base}${mainRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${mainRoute} returned ${response?.status()}`);
    // Flat main guide: no Easter Egg heading on the list; the name stays in the map header.
    await mainSteps(page).first().waitFor();
    assert.match(await page.locator('body').innerText(), /Seeds of Doubt/, 'the Easter Egg name is still on the page');
    assert.equal(errors.length, 0, `${mainRoute} page errors: ${errors.join('; ')}`);
    const mainText = await page.locator('.zns-guide').innerText();
    assert.match(mainText, /every player/i);
    assert.match(mainText, /all three.*Trials/i);
    await assertCssImageLoaded(page, mainRoute, '.zets-module');
    await assertCssImageLoaded(page, mainRoute, '.zets-header', '::before');
    await assertNoHorizontalOverflow(page, mainRoute);

    // One sequence: 11 steps in three phases (set-up, the three cogs in any order, the descent), nothing to tick.
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await mainSteps(page).count(), 11, 'Zetsubou guide should list 11 steps');
    assert.equal(await visibleTitle(page.locator('#skulls :is(h2, h3)')), 'Clean the four skulls');
    assert.equal(await page.locator('.zns-guide .zns-cog').count(), 3, 'the three cogs sit together as one phase');
    assert.equal(errors.length, 0, `${mainRoute} guide errors: ${errors.join('; ')}`);

    if (viewportName === 'phone') {
      // One tab bar on every map, always shown (no menu toggle). On phones all five tabs are on screen at once.
      assert.equal(await page.getByRole('button', { name: 'Toggle Zetsubou guide navigation' }).isVisible(), false, 'no menu toggle on phones');
      assert(await page.locator('.zns-tabs').isVisible(), 'Zetsubou tabs are visible on phones');
      const tabBoxes = await page.locator('.zns-tabs a').evaluateAll(links => links.map(link => {
        const box = link.getBoundingClientRect();
        return { label: link.textContent.trim(), left: box.left, right: box.right, height: box.height };
      }));
      assert.deepEqual(tabBoxes.map(tab => tab.label), ['Main Guide', 'Skull', 'Buildables', 'Cogs', 'Boss Fight']);
      for (const tab of tabBoxes) {
        assert(tab.left >= -1 && tab.right <= width + 1, `${tab.label} tab is on screen on phones`);
        assert(tab.height >= 44, `${tab.label} tab is a 44px target`);
      }
      await page.locator('.zns-tabs').getByRole('link', { name: 'Skull' }).click();
      await page.waitForURL('**/maps/zetsubou-no-shima/skull');
    }
    results.push({ width, route: mainRoute, passed: true });

    const focusedRoutes = [
      {
        route: '/maps/zetsubou-no-shima/skull',
        heading: 'Skull of Nan Sapwe',
        required: [/every player/i, /three Trials/i, /one per tier/i, /10 hits/i, /Keeper kills/i],
      },
      {
        route: '/maps/zetsubou-no-shima/buildables',
        heading: 'Buildables',
        required: [/Giant Spider/i, /fang/i, /every player/i, /Masamune/i, /Rainbow water/i],
      },
      {
        route: '/maps/zetsubou-no-shima/cogs',
        heading: 'The three cogs',
        required: [/Blue Water/i, /KT-4|Masamune/i, /each round/i, /three rounds/i, /every player/i, /three Trials/i, /lightning/i],
      },
      {
        route: '/maps/zetsubou-no-shima/elevator-battle',
        heading: 'Elevator + Giant Thrasher',
        required: [/three cogs/i, /fresh gas mask/i, /Masamune/i, /four weak points/i, /Three waves/i],
      },
    ];

    for (const guide of focusedRoutes) {
      errors.length = 0;
      response = await page.goto(`${base}${guide.route}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${guide.route} returned ${response?.status()}`);
      await page.getByRole('heading', { name: guide.heading, exact: true, level: 2 }).waitFor();
      assert.equal(errors.length, 0, `${guide.route} page errors: ${errors.join('; ')}`);
      const text = await page.locator('main .zns-page').innerText();
      for (const required of guide.required) assert.match(text, required, `${guide.route} is missing ${required}`);
      await assertNoHorizontalOverflow(page, guide.route);
      results.push({ width, route: guide.route, passed: true });
    }

    // Old addresses keep working: each lands on the part of the new tab set that now holds its content.
    const oldRoutes = [
      { route: '/maps/zetsubou-no-shima/prerequisites', path: '/maps/zetsubou-no-shima', hash: '' },
      { route: '/maps/zetsubou-no-shima/reveal-blueprint', path: '/maps/zetsubou-no-shima/cogs', hash: '#reveal' },
      { route: '/maps/zetsubou-no-shima/cogs/1', path: '/maps/zetsubou-no-shima/cogs', hash: '#cog-1' },
      { route: '/maps/zetsubou-no-shima/cogs/2', path: '/maps/zetsubou-no-shima/cogs', hash: '#cog-2' },
      { route: '/maps/zetsubou-no-shima/cogs/3', path: '/maps/zetsubou-no-shima/cogs', hash: '#cog-3' },
      { route: '/maps/zetsubou-no-shima/extras', path: '/maps/zetsubou-no-shima/elevator-battle', hash: '#rewards' },
      { route: '/maps/zetsubou-no-shima/step-details#step-3', path: '/maps/zetsubou-no-shima', hash: '#bunker' },
    ];
    for (const old of oldRoutes) {
      errors.length = 0;
      response = await page.goto(`${base}${old.route}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${old.route} returned ${response?.status()}`);
      await page.waitForURL(url => url.pathname.replace(/\/$/, '') === old.path && url.hash === old.hash);
      if (old.hash) await page.locator(old.hash).waitFor();
      else await mainSteps(page).first().waitFor();
      assert.equal(errors.length, 0, `${old.route} page errors: ${errors.join('; ')}`);
      results.push({ width, route: old.route, passed: true });
    }

    errors.length = 0;
    const badRoute = '/maps/zetsubou-no-shima/not-a-guide';
    response = await page.goto(`${base}${badRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${badRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
    assert(await page.locator('[data-page-not-found]').isVisible(), 'Zetsubou catch-all renders shared NotFound');
    assert.equal(errors.length, 0, `${badRoute} page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, badRoute);
    results.push({ width, route: badRoute, passed: true });

    await context.close();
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
console.log(`${results.length}/${results.length} Zetsubou browser health checks passed.`);
