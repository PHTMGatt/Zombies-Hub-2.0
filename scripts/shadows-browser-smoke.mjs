import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { stepDetails, saveReport } from './smoke-helpers.mjs';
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

const assertImagesLoaded = async (page, route) => {
  // Lazy images, and the closed full-screen copies that only load when opened, are told to load now:
  // this looks for broken images, not ones that are simply off screen.
  const broken = await page.locator('.shadows-module img').evaluateAll(async images => {
    await Promise.all(images.map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); }));
    return images.filter(image => !image.complete || image.naturalWidth === 0)
      .map(image => image.getAttribute('src') || 'unnamed image');
  });
  assert.deepEqual(broken, [], `${route} has broken images: ${broken.join(', ')}`);
};

const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    const route = '/maps/shadows-of-evil';
    const response = await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    assert(response?.ok(), `${route} returned ${response?.status()}`);
    assert.equal(errors.length, 0, `${route} page errors: ${errors.join('; ')}`);
    // Flat main guide: no Easter Egg heading on the list; the name stays in the map header.
    await mainSteps(page).first().waitFor();
    assert.match(await page.locator('body').innerText(), /Shadows of Evil/, 'the Easter Egg name is still on the page');
    await page.evaluate(() => {
      ['zh-guide-progress:shadows-of-evil', 'zh-soe-train-symbols', 'zh-soe-character'].forEach((key) => localStorage.removeItem(key));
    });
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('li.soe-step').count(), 7, 'Shadows guide should list 7 steps');

    // One straight list: every step is on screen, and a link straight to a step lands on it.
    const order = ['rituals', 'sword', 'pap', 'upgrade', 'flag', 'shadowman', 'finale'];
    assert.deepEqual(await page.locator('li.soe-step:visible').evaluateAll(steps => steps.map(step => step.id)), order);
    assert.equal(await page.getByRole('link', { name: /^Next act/ }).count(), 0);
    for (const hash of ['upgrade', 'shadowman', '%73word', 'district-flags', 'districts']) {
      await page.goto(`${base}${route}#${hash}`, { waitUntil: 'networkidle' });
      await page.waitForFunction(id => {
        const { top } = document.getElementById(id).getBoundingClientRect();
        const atPageEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        return top >= 0 && (top < innerHeight / 2 || (atPageEnd && top < innerHeight));
      }, decodeURIComponent(hash));
    }

    // Symbols & sword: pick from pictures, see them on the wall, and keep them after a reload.
    await page.goto(`${base}${route}/sword`, { waitUntil: 'networkidle' });
    const tabs = page.locator('.soe-tabs a');
    assert.deepEqual(await tabs.allTextContents(), ['Main guide', 'Symbols & sword', 'Speed Run']);
    for (const tab of await tabs.all()) {
      const box = await tab.boundingBox();
      assert(box.height >= 44 && box.x >= 0 && box.x + box.width <= width, 'all three tabs fit the screen');
    }
    const wall = page.locator('.soe-wall');
    const slot = name => page.locator('.soe-symbols__slots').getByRole('button', { name: new RegExp('^' + name) });
    const choices = page.locator('.soe-symbols__list').getByRole('button');
    assert.equal(await page.locator('main input[type="text"]').count(), 0, 'no symbol is typed');
    for (const [index, name] of ['Canals', 'Footlight', 'Waterfront'].entries()) {
      await slot(name).click();
      assert.equal(await choices.count(), 9);
      assert.equal(await page.locator('.soe-symbols__list button:disabled').count(), index, 'a symbol is used once');
      await choices.nth(index * 4).click();
      assert.equal(await wall.locator('[data-lit]').count(), index + 1);
      assert.equal(await wall.getAttribute('data-open'), index === 2 ? 'fall' : null, 'the wall opens on the third symbol');
    }
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await wall.locator('[data-lit]').count(), 3, 'the symbols survive a reload');
    assert.equal(await wall.getAttribute('data-open'), 'still');
    await assertNoHorizontalOverflow(page, `${route}/sword`);

    // A skip plays on the page at its own second, and nothing is asked of YouTube before that.
    await page.route(/youtube-nocookie\.com/, request => request.fulfill({ contentType: 'text/html', body: '<p>video</p>' }));
    assert.equal(await page.locator('.soe-player').count(), 0);
    await page.getByRole('link', { name: 'Watch the Footlight skip at 4:45' }).click();
    assert.match(await page.locator('.soe-player iframe').getAttribute('src'), /_KblXMlhddU\?start=285&/);
    await page.getByRole('button', { name: 'Ride the train' }).click();
    assert.equal(await page.locator('.soe-player').count(), 0, 'changing the route closes the video');
    await page.getByRole('button', { name: 'New game, clear them' }).click();
    assert.equal(await wall.locator('[data-lit]').count(), 0);
    assert.equal(await wall.getAttribute('data-open'), null);

    // Each photo sits at the step that needs it: ritual items in step 1, red circles in step 4.
    const loaded = image => image.evaluate(async element => { element.loading = 'eager'; await element.decode(); return element.naturalWidth > 0; });
    // Step details has no tab of its own: the tab the player came from stays lit.
    for (const [query, tab] of [['', 'Main guide'], ['?from=speed-run', 'Speed Run']]) {
      await page.goto(`${base}${route}/step-details${query}`, { waitUntil: 'domcontentloaded' });
      const lit = page.locator('.soe-tabs a[aria-current]');
      await lit.waitFor();
      assert.deepEqual(await lit.allTextContents(), [tab], `Step details${query} lights ${tab}`);
    }
    await page.goto(`${base}${route}#rituals`, { waitUntil: 'networkidle' });
    const picker = page.getByRole('group', { name: 'Choose a district' });
    const items = new Set();
    for (const name of ['Canals', 'Waterfront', 'Footlight', 'Junction']) {
      const button = picker.getByRole('button', { name });
      await button.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const before = await button.boundingBox();
      await button.click();
      const photo = page.locator('.soe-district-scene .zoom-image__open img');
      assert(await loaded(photo));
      assert.match(await photo.getAttribute('alt'), new RegExp(name));
      items.add(await photo.getAttribute('src'));
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert(Math.abs((await button.boundingBox()).y - before.y) < 1, name + ' stays under the cursor');
    }
    assert.equal(items.size, 4, 'every district has its own item photo');
    await page.goto(`${base}${route}/sword#upgrade`, { waitUntil: 'networkidle' });
    const circles = page.locator('#upgrade .soe-circle-record__locations .zoom-image__open img');
    assert.equal(await circles.count(), 4);
    for (const photo of await circles.all()) assert(await loaded(photo));

    // Step 5 lists both flag spots and the altar for all four districts.
    await page.goto(`${base}${route}#flag`, { waitUntil: 'networkidle' });
    const spots = page.locator('#district-flags dl > div');
    assert.equal(await spots.count(), 4);
    for (const spot of await spots.all()) {
      assert.equal(await spot.locator('li').count(), 2);
      assert.match(await spot.locator('dt').innerText(), /Altar: \S/);
    }
    const ritualsDetails = await stepDetails(page, base, route, 'rituals');
    assert.match(await page.locator('body').innerText(), /full ending require four players/i);
    // Step 1: the train rides that give the sword symbols, and the way to the symbol picker.
    let text = await ritualsDetails.innerText();
    assert.match(text, /Waterfront\s*→\s*Footlight/i);
    assert.match(text, /Footlight\s*→\s*Canals/i);
    assert.equal(await ritualsDetails.getByRole('link', { name: /Pick your three symbols/ }).getAttribute('href'), `${route}/sword`);

    // Step 4: pick your character, get your Keeper room.
    const upgrade = await stepDetails(page, base, route, 'upgrade');
    await upgrade.getByRole('button', { name: 'Jackie Vincent' }).click();
    assert.match(await upgrade.locator('.pick-tool__answer').innerText(), /Ruby Rabbit/);

    // Finale: team setup and the train-caller rule are on the step; the full how-to is under "More on this step".
    text = await (await stepDetails(page, base, route, 'finale')).innerText();
    assert.match(text, /Team setup/i);
    assert.match(text, /train caller/i);
    assert.match(text, /fourth player waits near the center Gateworm/i);
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    assert.equal(errors.length, 0, `${route} guide errors: ${errors.join('; ')}`);
    await assertImagesLoaded(page, route);
    await assertNoHorizontalOverflow(page, route);
    results.push({ width, route, passed: true });

    // If storage becomes read-only after a saved game, the visible tools must prefer the player's
    // newest session choice over the older persisted value.
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('zh-soe-train-symbols', JSON.stringify(['stale', '', '']));
      localStorage.setItem('zh-soe-character', JSON.stringify('floyd'));
    });
    await page.goto(`${base}${route}/sword`, { waitUntil: 'networkidle' });
    assert.equal(await wall.locator('[data-lit]').count(), 0, 'an old typed note is not a symbol');
    await page.evaluate(() => {
      Storage.prototype.setItem = () => { throw new DOMException('Storage blocked', 'SecurityError'); };
    });
    await slot('Canals').click();
    await choices.nth(3).click();
    assert.equal(await wall.locator('[data-lit]').count(), 1, 'blocked storage keeps the pick for this session');

    const blockedUpgrade = await stepDetails(page, base, route, 'upgrade');
    await blockedUpgrade.getByRole('button', { name: 'Jackie Vincent' }).click();
    assert.match(await blockedUpgrade.locator('.pick-tool__answer').innerText(), /Ruby Rabbit/, 'blocked storage keeps the latest picker choice for this session');
    results.push({ width, route: `${route} (blocked storage tools)`, passed: true });

    errors.length = 0;
    const badRoute = '/maps/shadows-of-evil/not-a-guide';
    const badResponse = await page.goto(`${base}${badRoute}`, { waitUntil: 'networkidle' });
    assert(badResponse?.ok(), `${badRoute} returned ${badResponse?.status()}`);
    assert.equal(errors.length, 0, `${badRoute} page errors: ${errors.join('; ')}`);
    await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
    assert(await page.locator('[data-page-not-found]').isVisible(), 'Shadows catch-all renders the shared NotFound state');
    await assertNoHorizontalOverflow(page, badRoute);
    results.push({ width, route: badRoute, passed: true });

    await page.goto(base + route + '/speed-run');
    await page.getByRole('heading', { name: 'Solo Megas route' }).waitFor();
    await page.getByRole('button', { name: /Four players/ }).click();
    await page.getByRole('heading', { name: 'Four-player quest route' }).waitFor();
    await page.reload();
    assert.equal(await page.getByRole('button', {name: /Four players/}).getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'Tram', exact: true }).click();
    await page.getByRole('link', { name: /District openings/ }).click();
    await page.locator('#step-1').getByRole('link', { name: /Back to four-player split 5/ }).click();
    await page.getByRole('heading', { name: 'Call the tram and keep three rails blue' }).waitFor();
    assert.equal(new URL(page.url()).searchParams.get('crew'), '4');
    const boards = page.locator('#timing select');
    const count = await boards.locator('option').count();
    assert.equal(count, 4);
    for (let index = 0; index < count; index++) {
      await boards.selectOption(String(index));
      const runs = page.locator('#timing .soe-times a');
      assert.equal(await runs.count(), 4);
      assert((await runs.evaluateAll(items => items.map(item => item.href))).every(href => /^https:\/\/www\.speedrun\.com\/bo3zombies\/runs\/\w+$/.test(href)));
    }
    results.push({ width, route: route + '/speed-run', interaction: 'crew persistence and four leaderboard categories', passed: true });
    await context.close();
  }
} finally {
  await browser.close();
}

await saveReport('shadows', results);
console.log(`${results.length}/${results.length} Shadows browser health checks passed.`);
