import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { visibleTitle } from './smoke-helpers.mjs';
import assert from 'node:assert/strict';
import { currentTab, guideTabs, mainSteps } from './smoke-contract.mjs';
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

const assertHeaderArtLoaded = async (page, route) => {
  const background = await page.locator('.gorod-header').evaluate(element => getComputedStyle(element).backgroundImage);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${route} has no Gorod header image URL`);
  const loaded = await page.evaluate(src => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${route} failed to load Gorod header artwork`);
};

const browser = await chromium.launch({ headless: true });
try {
  for (const { width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    // Main guide (Love and War, 2026-12-03 pass): every step on one page as bold step + one line + its glance
    // facts; four tabs from the egg (Guide · Valves · Trophies + Challenges · Boss Fight), no Step details.
    const mainRoute = '/maps/gorod-krovi';
    let response = await page.goto(`${base}${mainRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${mainRoute} returned ${response?.status()}`);
    await mainSteps(page).first().waitFor();
    assert.match(await page.locator('body').innerText(), /Love and War/, 'the Easter Egg name is still on the page');
    assert.equal(errors.length, 0, `${mainRoute} page errors: ${errors.join('; ')}`);
    const mainText = await page.locator('.gorod-main-guide').innerText();
    assert.doesNotMatch(mainText, /motherboard/i);
    assert.doesNotMatch(mainText, /Step details/i, 'no Step details links (Bryen 2026-11-17)');
    await assertHeaderArtLoaded(page, mainRoute);
    await assertNoHorizontalOverflow(page, mainRoute);

    const tabs = guideTabs(page);
    assert.deepEqual((await tabs.allInnerTexts()).map((label) => label.replace(/\s+/g, ' ').trim()), ['Guide', 'Valves', 'Trophies + Challenges', 'Boss Fight'], 'four tabs from the egg');
    assert.equal(await currentTab(page).innerText(), 'Guide');
    for (const box of await Promise.all((await tabs.all()).map((tab) => tab.boundingBox()))) assert(box.height >= 44, 'tabs are 44px targets');

    assert.equal(await mainSteps(page).count(), 11, 'Gorod guide keeps all 11 steps');
    assert.match(await visibleTitle(page.locator('#valves :is(h2, h3)')), /Valve network/);
    assert.match(await visibleTitle(page.locator('#kronos :is(h2, h3)')), /KRONOS/);
    // Glance facts live on the guide itself: shield part areas, cylinder colours, KRONOS, the keycard rule.
    assert.match(await page.locator('#shield').innerText(), /Armory[\s\S]*Infirmary[\s\S]*Operations Bunker \/ Department Store/);
    assert.match(await page.locator('#dragon-network').innerText(), /Blue[\s\S]*Dragon Command[\s\S]*Yellow[\s\S]*Supply Depot[\s\S]*Red[\s\S]*Tank Factory/);
    assert.equal(await page.locator('#kronos [aria-label="KRONOS"]').count(), 1, 'KRONOS letter wheels');
    assert.match(await page.locator('#challenges').innerText(), /Group 935 keycard lockdown/i);
    assert.equal(await page.locator('#valves a[data-step-link][href*="/maps/gorod-krovi/valves"]').count(), 1, 'the valve step links to the Valve Solver');
    if (height >= 800) {
      const first = await page.locator('#shield').boundingBox();
      assert(first.y + first.height <= height, `step 1 fits the first screen (${Math.round(first.y + first.height)} > ${height})`);
    }

    // Old links: /step-details shows the guide (Guide tab current), /buildables lands on step 1.
    await page.goto(`${base}/maps/gorod-krovi/step-details`, { waitUntil: 'networkidle' });
    await mainSteps(page).first().waitFor();
    assert.equal(await currentTab(page).innerText(), 'Guide', '/step-details shows the guide');
    await page.goto(`${base}/maps/gorod-krovi/buildables`, { waitUntil: 'networkidle' });
    await page.waitForURL((url) => url.pathname === mainRoute && url.hash === '#shield');

    // Valves: generator → solver → map; results light each valve's setting in its map colour.
    await page.goto(`${base}/maps/gorod-krovi/valves`, { waitUntil: 'networkidle' });
    assert.equal(await currentTab(page).innerText(), 'Valves');
    const valveSelects = page.locator('.gorod-valve-fields select');
    await valveSelects.nth(0).selectOption('Armory');
    await valveSelects.nth(1).selectOption('Dragon Command');
    assert.equal(await page.locator('.gorod-valve-setting:not(.is-cylinder)').count(), 5, 'five valve settings');
    assert.equal(await page.locator('.gorod-valve-dial strong').count(), 5, 'each setting lit on its dial');
    assert.match(await page.locator('.gorod-valve-setting.is-cylinder').innerText(), /Dragon Command[\s\S]*whistling/i, 'the cylinder valve is the one to leave');
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByText('Select both locations.').waitFor();
    await assertNoHorizontalOverflow(page, '/maps/gorod-krovi/valves');
    results.push({ width, route: mainRoute, passed: true });

    errors.length = 0;
    const trophyRoute = '/maps/gorod-krovi/trophies';
    response = await page.goto(`${base}${trophyRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${trophyRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'Trophies + S.O.P.H.I.A. Challenges', level: 2 }).waitFor();
    assert.equal(errors.length, 0, `${trophyRoute} page errors: ${errors.join('; ')}`);
    const trophies = await page.locator('#trophy-list').innerText();
    assert.match(trophies, /Operations Bunker safe/i);
    assert.match(trophies, /Whelp/i);
    assert.match(trophies, /heavy-melee|punch/i);
    const challenges = await page.locator('#challenge-list').innerText();
    assert.match(challenges, /Group 935 Challenge/i);
    assert.match(challenges, /keycard/i);
    assert.doesNotMatch(challenges, /motherboard/i);
    await assertNoHorizontalOverflow(page, trophyRoute);
    results.push({ width, route: trophyRoute, passed: true });

    errors.length = 0;
    const bossRoute = '/maps/gorod-krovi/boss';
    response = await page.goto(`${base}${bossRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${bossRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'Dragon + Nikolai', level: 2 }).waitFor();
    assert.equal(errors.length, 0, `${bossRoute} page errors: ${errors.join('; ')}`);
    const boss = await page.locator('.gorod-boss-page').innerText();
    for (const required of [/Ray Gun Mark 3/i, /In Plain Sight/i, /Right wing[\s\S]*Belly[\s\S]*Neck/, /floor grate/i]) assert.match(boss, required, `${bossRoute} is missing ${required}`);
    for (const id of ['boss-entry', 'dragon-phase', 'nikolai-phase']) assert.equal(await page.locator(`#${id}`).count(), 1, `#${id} landing spot`);
    await assertNoHorizontalOverflow(page, bossRoute);
    results.push({ width, route: bossRoute, passed: true });

    errors.length = 0;
    const badRoute = '/maps/gorod-krovi/not-a-guide';
    response = await page.goto(`${base}${badRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${badRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
    assert(await page.locator('[data-page-not-found]').isVisible(), 'Gorod catch-all renders shared NotFound');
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
console.log(`${results.length}/${results.length} Gorod browser health checks passed.`);
