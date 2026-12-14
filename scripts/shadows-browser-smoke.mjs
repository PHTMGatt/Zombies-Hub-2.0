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

    // The playbill shows one act of the quest at a time, and every step belongs to an act.
    const actSteps = [['rituals'], ['sword', 'pap', 'upgrade'], ['flag', 'shadowman'], ['finale']];
    const actLinks = page.getByRole('navigation', { name: 'Quest acts' }).getByRole('link');
    const stepsOnStage = () => page.locator('li.soe-step:visible').evaluateAll(steps => steps.map(step => step.id));
    assert.equal(await actLinks.count(), actSteps.length);
    assert.deepEqual(await stepsOnStage(), actSteps[0], 'a plain visit opens the first act');
    for (const [index, steps] of actSteps.entries()) {
      await actLinks.nth(index).click();
      await page.waitForURL(url => url.hash === '#' + steps[0]);
      // The address changes a moment before the new act is drawn.
      await actLinks.nth(index).and(page.locator('[aria-current="step"]')).waitFor();
      assert.deepEqual(await stepsOnStage(), steps);
      await page.waitForFunction(id => {
        const { top } = document.getElementById(id).getBoundingClientRect();
        return top >= 0 && top < innerHeight / 2;
      }, steps[0]);
      const tab = await actLinks.nth(index).boundingBox();
      assert(tab.height >= 44 && tab.y >= 0 && tab.y + tab.height <= height, 'the acts stay on screen at the step');
      const next = page.getByRole('link', { name: /^Next act/ });
      assert.equal(await next.count(), index < actSteps.length - 1 ? 1 : 0);
      if (await next.count()) assert.equal(await next.getAttribute('href'), `${route}#${actSteps[index + 1][0]}`);
      await assertNoHorizontalOverflow(page, `${route}#${steps[0]}`);
    }
    // Links straight to a step or a lookup open its act, and Back returns to the act before it.
    for (const [hash, steps] of [
      ['upgrade', actSteps[1]], ['shadowman', actSteps[2]], ['%73word', actSteps[1]], ['district-flags', actSteps[2]], ['districts', actSteps[0]],
    ]) {
      await page.goto(`${base}${route}#${hash}`, { waitUntil: 'networkidle' });
      assert.deepEqual(await stepsOnStage(), steps, '#' + hash);
      await page.waitForFunction(id => {
        const { top } = document.getElementById(id).getBoundingClientRect();
        const atPageEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        return top >= 0 && (top < innerHeight / 2 || (atPageEnd && top < innerHeight));
      }, decodeURIComponent(hash));
    }
    await page.goBack();
    await actLinks.nth(2).and(page.locator('[aria-current="step"]')).waitFor();
    assert.deepEqual(await stepsOnStage(), actSteps[2], 'Back returns to the previous act');
    await page.emulateMedia({ media: 'print' });
    assert.deepEqual(await stepsOnStage(), actSteps.flat(), 'printing gives the whole quest, not one act');
    await page.emulateMedia({ media: null });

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
    await page.goto(`${base}${route}#upgrade`, { waitUntil: 'networkidle' });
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
    // Step 1: the train rides that give the sword symbols, and a notepad for them that persists.
    let text = await ritualsDetails.innerText();
    assert.match(text, /Waterfront\s*→\s*Footlight/i);
    assert.match(text, /Footlight\s*→\s*Canals/i);
    await ritualsDetails.getByLabel('Symbol 1').fill('eye');
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await (await stepDetails(page, base, route, 'rituals')).getByLabel('Symbol 1').inputValue(), 'eye', 'train symbol note survives a reload');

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
    await page.goto(`${base}${route}/step-details`, { waitUntil: 'networkidle' });
    const blockedRituals = await stepDetails(page, base, route, 'rituals');
    assert.equal(await blockedRituals.getByLabel('Symbol 1').inputValue(), 'stale', 'stored note loads before storage becomes read-only');
    await page.evaluate(() => {
      Storage.prototype.setItem = () => { throw new DOMException('Storage blocked', 'SecurityError'); };
    });
    await blockedRituals.getByLabel('Symbol 1').fill('eye');
    assert.equal(await blockedRituals.getByLabel('Symbol 1').inputValue(), 'eye', 'blocked storage keeps the latest note for this session');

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
