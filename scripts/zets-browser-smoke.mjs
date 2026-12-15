import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { stepDetails, visibleTitle, saveReport } from './smoke-helpers.mjs';
import assert from 'node:assert/strict';
import { mainSteps } from './smoke-contract.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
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
    const mainText = await page.locator('.zets-main-guide').innerText();
    assert.match(mainText, /every player/i);
    assert.match(mainText, /all three.*Trials/i);
    await assertCssImageLoaded(page, mainRoute, '.zets-module');
    await assertCssImageLoaded(page, mainRoute, '.zets-quest-hero', '::before'); // the map picture is the quest hero now (option 4)
    await assertNoHorizontalOverflow(page, mainRoute);

    // One sequence: 11 steps, the Trials listed as facts on the first step, nothing to tick.
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await mainSteps(page).count(), 11, 'Zetsubou guide should list 11 steps');
    assert.equal(await visibleTitle(page.locator('#skulls :is(h2, h3)')), 'Clean the four skulls');
    // The Trials facts live on the Step details tab (flat main guide).
    const trialsText = await (await stepDetails(page, base, mainRoute, 'trials')).innerText();
    for (const trial of ['Trial 1', 'Trial 2', 'Trial 3']) assert.match(trialsText, new RegExp(trial), `Trials step details list ${trial}`);
    await page.goto(`${base}${mainRoute}`, { waitUntil: 'networkidle' });
    assert.equal(errors.length, 0, `${mainRoute} guide errors: ${errors.join('; ')}`);

    if (viewportName === 'phone') {
      // One tab bar on every map: on phones the Zetsubou tabs are a single scrolling row, always shown (no menu toggle).
      assert.equal(await page.getByRole('button', { name: 'Toggle Zetsubou guide navigation' }).isVisible(), false, 'no menu toggle on phones');
      assert(await page.locator('.zets-nav').isVisible(), 'Zetsubou tabs are visible on phones');
      await page.locator('.zets-nav').getByRole('link', { name: 'Buildables' }).click();
      await page.waitForURL('**/maps/zetsubou-no-shima/buildables');
    }
    results.push({ width, route: mainRoute, passed: true });

    const focusedRoutes = [
      {
        route: '/maps/zetsubou-no-shima/prerequisites',
        selector: '.zets-detail-page',
        heading: 'Setup Checklist',
        required: [/each player/i, /three challenge tablets/i],
      },
      {
        route: '/maps/zetsubou-no-shima/buildables',
        selector: '.zets-buildables-page',
        heading: 'Buildables + Wonder Weapon',
        required: [/Giant Spider fang/i, /every player/i, /Masamune/i],
        expandDetails: true,
      },
      {
        route: '/maps/zetsubou-no-shima/cogs',
        selector: '.zets-detail-page',
        heading: 'The Three Cogs',
        required: [/Blue Water/i, /every player/i],
      },
      {
        route: '/maps/zetsubou-no-shima/cogs/2',
        selector: '.zets-cog-detail-page',
        heading: 'AA Cannon Plane',
        required: [/Blue Water/i, /KT-4|Masamune/i, /each round/i, /three rounds/i],
      },
      {
        route: '/maps/zetsubou-no-shima/cogs/3',
        selector: '.zets-cog-detail-page',
        heading: 'Electrified Zipline Drop',
        required: [/every player must finish all three Trials/i, /at the altar, hold the shield out when the lightning strikes/i],
      },
      {
        route: '/maps/zetsubou-no-shima/elevator-battle',
        selector: '.zets-boss-page',
        heading: 'Elevator + Giant Thrasher',
        required: [/three cogs/i, /fresh Gas Mask/i, /Masamune/i, /four times/i],
      },
    ];

    for (const guide of focusedRoutes) {
      errors.length = 0;
      response = await page.goto(`${base}${guide.route}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${guide.route} returned ${response?.status()}`);
      await page.locator('.zh-guide-title', { hasText: guide.heading }).first().waitFor();
      assert.equal(errors.length, 0, `${guide.route} page errors: ${errors.join('; ')}`);
      if (guide.expandDetails) {
        await page.locator('details').evaluateAll(details => details.forEach(detail => { detail.open = true; }));
      }
      const text = await page.locator(guide.selector).innerText();
      for (const required of guide.required) assert.match(text, required, `${guide.route} is missing ${required}`);
      await assertNoHorizontalOverflow(page, guide.route);
      results.push({ width, route: guide.route, passed: true });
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

  // Two tabs share this device's log. An older tab shows what the newer one marked, and never puts its own copy back.
  const tabs = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const cogs = `${base}/maps/zetsubou-no-shima/cogs`;
  const older = await tabs.newPage();
  const newer = await tabs.newPage();
  const cog = (page, index) => page.getByRole('button', { name: /^Collect .* cog$/ }).nth(index);
  const marked = async (page) => page.getByRole('button', { name: /^Collect .* cog$/ }).evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-pressed') === 'true'));
  const saved = async () => (await older.evaluate(() => JSON.parse(localStorage.getItem('zombies-hub:zetsubou:field-log:v1'))))?.cogs;
  await older.goto(cogs, { waitUntil: 'networkidle' });
  await cog(older, 0).click();
  await newer.goto(cogs, { waitUntil: 'networkidle' });
  assert.deepEqual(await marked(newer), [true, false, false], 'a new tab starts from the saved log');
  await cog(newer, 1).click();
  await cog(older, 1).and(older.locator('[aria-pressed="true"]')).waitFor();
  await cog(older, 2).click();
  assert.deepEqual(await saved(), [true, true, true], 'marking a cog in the older tab keeps the one the newer tab marked');
  await cog(newer, 0).click();
  await older.reload({ waitUntil: 'networkidle' });
  assert.deepEqual(await marked(older), [false, true, true], 'the older tab reloads to the newest log');
  assert.deepEqual(await saved(), [false, true, true], 'reloading the older tab saves nothing');
  // A tab that has not heard about the newest mark yet still keeps it when the player marks something there.
  const behind = await tabs.newPage();
  await behind.addInitScript(() => window.addEventListener('storage', (event) => event.stopImmediatePropagation()));
  await behind.goto(cogs, { waitUntil: 'networkidle' });
  await cog(newer, 0).click();
  assert.deepEqual(await marked(behind), [false, true, true], 'this tab has not heard about the new mark');
  await cog(behind, 1).click();
  assert.deepEqual(await saved(), [true, false, true], 'marking there keeps the mark it had not heard about');
  // Storage that fills up mid-visit: the tab keeps its own marks instead of going back to the last saved log.
  await behind.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; });
  await cog(behind, 0).click();
  await cog(behind, 1).click();
  assert.deepEqual(await marked(behind), [false, true, true], 'full storage: both marks stay on screen');
  results.push({ route: '/maps/zetsubou-no-shima/cogs', tabs: 2, passed: true });
  await tabs.close();

  // On a phone the tab row is wider than the screen: the lit tab is brought into view on every page,
  // and pages without a tab of their own keep their owner lit.
  const phoneTabs = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const tabPage = await phoneTabs.newPage();
  for (const [path, tab] of [['/cogs/2', 'Main guide'], ['/elevator-battle', 'Boss Fight'], ['/extras', 'Main guide'], ['/step-details', 'Main guide'], ['/prerequisites', 'Main guide']]) {
    await tabPage.goto(`${base}/maps/zetsubou-no-shima${path}`, { waitUntil: 'domcontentloaded' });
    const lit = tabPage.locator('.zets-nav a[aria-current]');
    await lit.waitFor();
    assert.deepEqual(await lit.allTextContents(), [tab], `${path} lights ${tab}`);
    const box = await lit.boundingBox();
    assert(box.x >= 0 && box.x + box.width <= 390, `${path}: the lit tab is on screen (${Math.round(box.x)} to ${Math.round(box.x + box.width)}px of 390)`);
  }
  await phoneTabs.close();
} finally {
  await browser.close();
}

await saveReport('zets', results);
console.log(`${results.length}/${results.length} Zetsubou browser health checks passed.`);
