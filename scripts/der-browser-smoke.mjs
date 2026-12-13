import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';

import assert from 'node:assert/strict';
import { mainSteps } from './smoke-contract.mjs';
import { DER_STEPS as routeSteps, settled, saveReport } from './smoke-helpers.mjs';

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

const assertHeaderArtLoaded = async (page, route) => {
  const background = await page.locator('.de-header__art').evaluate(element => getComputedStyle(element).backgroundImage);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${route} has no Der header image URL`);
  const loaded = await page.evaluate(src => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${route} failed to load Der header artwork`);
};

const bowGuides = [
  { route: '/maps/der-eisendrache/bows/base', heading: 'Base Bow', required: [/three dragon heads/i, /Wrath of the Ancients/i] },
  { route: '/maps/der-eisendrache/bows/electric', heading: 'Storm Bow', required: [/five wind panels/i, /three sparking urns/i] },
  { route: '/maps/der-eisendrache/bows/fire', heading: 'Fire Bow', required: [/four shots total/i, /fireplace/i] },
  { route: '/maps/der-eisendrache/bows/wolf', heading: 'Wolf Bow', required: [/Trophy Room/i, /Slain king, servant mourning/i] },
  { route: '/maps/der-eisendrache/bows/void', heading: 'Void Bow', required: [/six skulls/i, /Your firing order/i] },
];

const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    const mainRoute = '/maps/der-eisendrache';
    let response = await page.goto(`${base}${mainRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${mainRoute} returned ${response?.status()}`);
    await mainSteps(page).first().waitFor();
    assert.match(await page.locator('body').innerText(), /My Brother’s Keeper/, 'the Easter Egg name is still on the page');
    assert.equal(errors.length, 0, `${mainRoute} page errors: ${errors.join('; ')}`);
    await assertHeaderArtLoaded(page, mainRoute);
    assert.equal(await page.locator('.de-nav').count(), 1, 'Der Eisendrache keeps one map-level navigation row');
    assert.equal(await page.locator('.de-quick-links').count(), 0, 'Der Eisendrache duplicate bottom navigation stays removed');
    await assertNoHorizontalOverflow(page, mainRoute);

    await page.evaluate(() => window.localStorage.clear());
    await page.goto(base + mainRoute + '#base-bow');
    const indexButton = page.getByRole('button', { name: 'Quest steps', exact: true });
    const questIndex = page.getByRole('navigation', { name: 'Quest steps', exact: true });
    // The first link is a shortcut to the safe for a crew back from the lab; the twelve steps follow it.
    const jump = async id => {
      await indexButton.click();
      await questIndex.getByRole('link').nth(routeSteps.findIndex(([step]) => step === id) + 1).click();
      await page.locator('article#' + id).waitFor();
    };
    await indexButton.click();
    assert.deepEqual(await questIndex.getByRole('link').evaluateAll(links => links.map(link => link.hash.slice(1))),
      ['death-ray-safe', ...routeSteps.map(([id]) => id)], 'All twelve quest destinations are linked in order');
    await questIndex.getByRole('link', { name: 'Returned with Groph’s fuses → Open the safe', exact: true }).click();
    await page.getByRole('heading', { name: 'Step 6: Death Ray · open the safe', exact: true }).waitFor();
    assert.equal(await questIndex.isVisible(), false, 'Choosing a step closes the list');
    await page.goto(base + mainRoute + '#base-bow');
    for (const [i, [id, title]] of routeSteps.entries()) {
      if (i) await jump(id);
      await page.waitForURL(url => url.hash === '#' + id);
      await page.locator('#' + id).getByRole('heading', { name: 'Step ' + (i + 1) + ': ' + title, exact: true }).waitFor();
      assert.equal(await mainSteps(page).count(), 1, 'The selected step owns the working surface');
      assert(await page.getByRole('checkbox', { name: 'Step ' + (i + 1) + ' complete', exact: true }).isVisible());
    }
    await jump('upgrade-bow');
    const upgrades = page.getByRole('navigation', { name: 'Bow upgrade guides', exact: true });
    assert.deepEqual(await upgrades.getByRole('link').evaluateAll(links => links.map(a => a.pathname + a.search)),
      ['electric', 'fire', 'wolf', 'void'].map(slug => mainRoute + '/bows/' + slug + '?from=upgrade-bow'));
    assert((await page.locator('.de-home-page').innerText()).includes('Ranked games: one upgraded bow per player (solo: one). Local/offline and unranked games: all four.'));
    await upgrades.getByRole('link', { name: 'Wolf Bow', exact: true }).click();
    await page.getByRole('link', { name: /Back to step 2:/i }).click();
    await page.waitForURL(base + mainRoute + '#upgrade-bow');
    await page.waitForFunction(() => document.activeElement?.id === 'upgrade-bow');

    await page.goto(base + mainRoute + '#past-lab-1');
    assert.match(await page.locator('#past-lab-1 h3').first().innerText(), /Past lab/);
    // Arriving moves focus to the step a frame later. Type only after that, as a player would.
    await page.locator('article#past-lab-1').waitFor();
    await settled(page);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'past-lab-1', 'Arriving on a step focuses it');
    const top = page.getByRole('button', { name: 'Top: Empty', exact: true });
    await top.focus();
    await top.press('Enter');
    const options = page.getByRole('group', { name: 'Top symbol choices' });
    await options.getByRole('button', { name: 'Circle', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Top: Circle', exact: true }).waitFor();
    await jump('death-ray-safe');
    assert.match(await page.locator('#death-ray-safe h3').first().innerText(), /Death Ray/);
    await page.locator('#death-ray-safe').getByLabel('Top: Circle', { exact: true }).waitFor();
    await page.getByRole('checkbox', { name: 'Step 6 complete', exact: true }).check();
    await page.goto(base + mainRoute);
    assert(await page.getByRole('checkbox', { name: 'Step 6 complete', exact: true }).isChecked(), 'A plain quest visit resumes the saved step and preserves its mark');
    await page.goto(base + mainRoute + '/step-details#step-5', { waitUntil: 'domcontentloaded' });
    const pastLab = page.locator('#step-5');
    await pastLab.getByRole('button', { name: 'Top: Circle', exact: true }).waitFor();
    assert.deepEqual(await page.evaluate(() => JSON.parse(window.localStorage.getItem('zh-de-safe-code'))), ['Circle', null, null],
      'The safe code is saved as plain text, which the first published version can show too');
    assert.equal(await page.locator('.step-details__step').count(), 1, 'Only the requested instruction is open');
    assert.equal(await page.getByRole('combobox', { name: 'Quest step' }).inputValue(), 'step-5');
    assert.equal(await pastLab.locator('.step-details__how').count(), 1, 'Step details shows the how-to');
    await page.getByRole('combobox', { name: 'Quest step' }).selectOption('step-6');
    await page.waitForURL(url => url.hash === '#step-6');
    await page.locator('#step-6').getByRole('button', { name: 'Top: Circle', exact: true }).waitFor();
    await page.goto(base + mainRoute + '/wisps#first-lab-visit', { waitUntil: 'domcontentloaded' });
    await page.locator('#first-lab-visit').getByRole('button', { name: 'Top: Circle', exact: true }).waitFor();
    await page.evaluate(() => window.localStorage.clear());
    results.push({ width, route: mainRoute, passed: true });

    errors.length = 0;
    const bowsRoute = '/maps/der-eisendrache/bows';
    const originQuery = '?from=upgrade-bow';
    const stageIds = {
      base: ['courtyard', 'church', 'pyramid', 'tomb'],
      electric: ['vane', 'bonfires', 'wall-run', 'urns', 'electrify', 'forge', 'altar'],
      fire: ['clock', 'rock', 'airborne-rings', 'feed-rings', 'fireplace', 'mounds', 'sun', 'altar'],
      wolf: ['paintings', 'broken-arrow', 'flag', 'summon', 'dig-sites', 'tomb-wall', 'altar'],
      void: ['gate', 'urn', 'skulls', 'crawlers', 'crests', 'glyphs', 'name', 'altar'],
    };
    response = await page.goto(base + bowsRoute + originQuery, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${bowsRoute} returned ${response?.status()}`);
    const armory = page.getByRole('navigation', { name: 'Bow selection', exact: true });
    await page.getByRole('heading', { name: 'Bow upgrades', level: 2 }).waitFor();
    assert.equal(await armory.locator('.castle-armory__item, .castle-armory__base').count(), bowGuides.length);
    assert.equal(await armory.getByRole('link').count(), 5);
    for (const guide of bowGuides) {
      const choice = armory.getByRole('link', { name: guide.heading, exact: true });
      const destination = new URL(await choice.getAttribute('href'), base);
      assert.equal(destination.pathname + destination.search, guide.route + originQuery);
      if (destination.hash) assert(stageIds[guide.route.split('/').at(-1)].some(id => destination.hash === '#bow-' + id));
    }
    assert.ok((await page.locator('.armory-head').innerText()).includes('Ranked games: one upgraded bow per player (solo: one). Local/offline and unranked games: all four.'));
    assert.equal(errors.length, 0, `${bowsRoute} page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, bowsRoute);
    results.push({ width, route: bowsRoute, passed: true });

    for (const guide of bowGuides) {
      errors.length = 0;
      const ids = stageIds[guide.route.split('/').at(-1)];
      const href = id => guide.route + originQuery + '#bow-' + id;
      const choice = armory.getByRole('link', { name: guide.heading, exact: true });
      await choice.click();
      await page.getByRole('heading', { name: guide.heading, level: 2, exact: true }).waitFor();
      const route = page.locator('.de-bow-guide');
      const stages = route.getByRole('navigation', { name: guide.heading + ' steps', exact: true });
      const stageLinks = stages.getByRole('link');
      const turns = route.getByRole('navigation', { name: 'Continue the bow route', exact: true });
      const paths = await stageLinks.evaluateAll(links => links.map(link => link.getAttribute('href')));
      assert.deepEqual(paths, ids.map(href), guide.heading + ' has a distinct, ordered link for every stage');
      const visitedText = [];
      for (const [index, id] of ids.entries()) {
        const link = stageLinks.nth(index);
        const label = await link.getAttribute('aria-label');
        assert.ok(label?.startsWith('Step ' + (index + 1) + ': '));
        await link.click();
        await route.locator(`.castle-task[data-stage="${id}"]`).waitFor();
        const location = new URL(page.url());
        assert.equal(location.pathname + location.search + location.hash, href(id));
        assert.equal(await route.locator('.castle-task').getAttribute('id'), 'bow-' + id, 'the hash lands on the current task');
        assert.equal(await route.locator('.castle-task').count(), 1);
        assert.equal(await stages.locator('[aria-current="step"]').count(), 1);
        assert.equal(await link.getAttribute('aria-current'), 'step');
        assert.equal(label, 'Step ' + (index + 1) + ': ' + await link.innerText() + ' — ' + await route.locator('#bow-current-step').innerText());
        if (index > 0) assert.equal(await turns.getByRole('link', { name: /^Previous:/ }).getAttribute('href'), href(ids[index - 1]));
        if (index < ids.length - 1) assert.equal(await turns.locator('a[rel="next"]').getAttribute('href'), href(ids[index + 1]));
        if (id === 'paintings') await route.getByRole('combobox', { name: 'Room for The throne', exact: true }).selectOption({ label: 'Trophy Room' });
        if (id === 'bonfires') await route.getByRole('checkbox', { name: 'Clock Tower bonfire lit' }).check();
        if (id === 'airborne-rings') {
          await route.getByRole('button', { name: 'Double Tap', exact: true }).click();
          await route.getByRole('checkbox', { name: 'Double Tap ring lit' }).check();
        }
        if (id === 'feed-rings') await route.getByRole('checkbox', { name: 'Double Tap ring filled' }).check();
        if (id === 'fireplace') {
          assert.equal(await route.locator('input[type=radio]:checked').count(), 0, 'Looking up a launch never identifies the active fireplace');
          await route.getByRole('radio', { name: 'Clock Tower is still burning' }).check();
        }
        if (id === 'mounds') {
          await page.reload();
          const observedRing = route.getByRole('radio', { name: 'Clock Tower is still burning' });
          await observedRing.waitFor();
          assert(await observedRing.isChecked(), 'The observed ring survives moving stages and reloading');
          await route.getByRole('button', { name: /^See fireplace: Supply Room/ }).waitFor();
        }
        if (id === 'electrify') {
          const charged = route.getByRole('checkbox', { name: 'Clock Tower bonfire electrified' });
          assert.equal(await charged.isChecked(), false, 'Lighting the bonfire does not electrify it');
          await charged.check();
          await page.reload();
          await charged.waitFor();
          assert.equal(await charged.isChecked(), true, 'Charged shots survive a reload');
        }
        visitedText.push(await route.innerText());
        await assertNoHorizontalOverflow(page, href(id));
      }
      for (const required of guide.required) assert.match(visitedText.join('\n'), required, `${guide.route} is missing ${required}`);
      assert.equal(await turns.getByRole('link', { name: /Return to quest/ }).getAttribute('href'), mainRoute + '#upgrade-bow');
      const allBows = route.getByRole('link', { name: /All bows$/ });
      await allBows.click();
      await choice.click();
      await route.locator(`.castle-task[data-stage="${ids.at(-1)}"]`).waitFor();
      await allBows.click();
      await armory.waitFor();
      assert.equal(errors.length, 0, `${guide.route} page errors: ${errors.join('; ')}`);
      results.push({ width, route: guide.route, passed: true });
    }


    // The route loop above left a real saved stage for every bow. Looking up a landmark
    // can change its tool marks, but only choosing a route stage should move the run.
    if (viewportName === 'phone') {
      const places = () => page.evaluate(() => Object.fromEntries([
        ...['base', 'storm', 'fire', 'wolf', 'void'].map(bow => [bow, JSON.parse(localStorage.getItem('zh-de-bow-place-' + bow))]),
        ['active', JSON.parse(localStorage.getItem('zh-de-last-bow'))],
      ]));
      const initial = await places();
      assert.deepEqual(initial, { base: 'tomb', storm: 'altar', fire: 'altar', wolf: 'altar', void: 'altar', active: 'void' });
      await armory.getByRole('link', { name: 'Storm Bow', exact: true }).click();
      const bonfires = page.getByRole('link', { name: 'Bonfires for Storm Bow', exact: true });
      const mark = page.getByRole('checkbox', { name: 'Clock Tower bonfire lit', exact: true });
      const landmark = new URL(await bonfires.getAttribute('href'), base);
      assert.equal(landmark.searchParams.get('lookup'), '1');
      assert.equal(landmark.searchParams.get('from'), 'upgrade-bow');
      await bonfires.click();
      const marked = !(await mark.isChecked());
      await mark.setChecked(marked);
      await page.reload();
      await mark.waitFor();
      assert.equal(await mark.isChecked(), marked);
      assert.deepEqual(await places(), { ...initial, active: 'storm' });
      await page.getByRole('link', { name: 'View all Storm Bow steps' }).click();
      await page.locator('.castle-task#bow-bonfires').waitFor();
      assert.deepEqual(await places(), { ...initial, active: 'storm' });
      // Paging on from a landmark is still looking around; picking a stage from the route is what moves the run.
      await page.locator('.castle-turn a[rel="next"]').click();
      await page.locator('.castle-task#bow-wall-run').waitFor();
      await settled(page);
      assert.equal(new URL(page.url()).searchParams.get('lookup'), '1');
      assert.deepEqual(await places(), { ...initial, active: 'storm' });
      await page.getByRole('navigation', { name: 'Storm Bow steps', exact: true }).getByRole('link', { name: /^Step 3: / }).click();
      await page.waitForURL(url => url.search === originQuery && url.hash === '#bow-wall-run');
      await page.waitForFunction(() => JSON.parse(localStorage.getItem('zh-de-bow-place-storm')) === 'wall-run');
      assert.deepEqual(await places(), { ...initial, active: 'storm', storm: 'wall-run' });
      await page.getByRole('link', { name: /All bows$/ }).click();
      await armory.getByRole('link', { name: 'Storm Bow', exact: true }).click();
      await bonfires.click();
      assert.equal(await mark.isChecked(), marked, 'The lookup mark survives an explicit stage change');
      assert.equal(await page.getByRole('link', { name: 'Resume · Wind panels' }).getAttribute('href'),
        bowsRoute + '/electric' + originQuery + '#bow-wall-run');
    }

    if (viewportName === 'phone') {
      await page.evaluate(() => localStorage.setItem('zh-de-void-name', JSON.stringify({
        order: ['Horn', 'Crown', 'Stag'], shapes: { Horn: 'Moon', Crown: 'Claw', Stag: 'Tears' },
      })));
      await page.goto(base + bowsRoute + '/void#bow-name');
      const order = page.locator('.void-sequence');
      await order.getByRole('button', { name: 'Word 1, Horn, Moon' }).waitFor();
      const quest = await context.newPage();
      try {
        await quest.goto(base + mainRoute);
        await quest.getByText('Run options', { exact: true }).click();
        await quest.getByRole('button', { name: 'New run', exact: true }).click();
        await quest.getByRole('button', { name: 'Start new run', exact: true }).click();
        for (const slot of [1, 2, 3]) {
          await order.getByRole('button', { name: 'Word ' + slot + ', choose crest', exact: true }).waitFor();
        }
      } finally {
        await quest.close();
      }
    }

    const focusedRoutes = [
      { route: '/maps/der-eisendrache/wisps', selector: '.de-wisp-page', required: [/8 Possible Wisp Objects/i, /4 hits per cycle/i, /Second Trip/i] },
      { route: '/maps/der-eisendrache/parts', selector: '.de-parts-page', required: [/Shield \+ Ragnarok DG-4/i, /Rocket Test Part/i, /Required for boss entry/i] },
      { route: '/maps/der-eisendrache/boss', selector: '.de-boss-page', required: [/Corrupted Keeper/i, /Summoning Key/i, /Clock Tower/i] },
    ];

    for (const guide of focusedRoutes) {
      errors.length = 0;
      response = await page.goto(`${base}${guide.route}`, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), `${guide.route} returned ${response?.status()}`);
      await page.locator(guide.selector).waitFor();
      assert.equal(errors.length, 0, `${guide.route} page errors: ${errors.join('; ')}`);
      const text = await page.locator(guide.selector).innerText();
      for (const required of guide.required) assert.match(text, required, `${guide.route} is missing ${required}`);
      await assertNoHorizontalOverflow(page, guide.route);
      results.push({ width, route: guide.route, passed: true });
    }

    errors.length = 0;
    const badRoute = '/maps/der-eisendrache/bows/not-a-bow';
    response = await page.goto(`${base}${badRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${badRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
    assert(await page.locator('[data-page-not-found]').isVisible(), 'Der nested bow catch-all renders shared NotFound');
    assert.equal(errors.length, 0, `${badRoute} page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, badRoute);
    results.push({ width, route: badRoute, passed: true });

    await context.close();
  }
} finally {
  await browser.close();
}

await saveReport('der', results);
console.log(`${results.length}/${results.length} Der Eisendrache browser health checks passed.`);
