import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
// Shangri-La is the deliberately empty main Easter Egg (Bryen, 2026-11-16): its guide route keeps the "Coming Soon"
// page, its card on /easter-eggs keeps "No guide yet", and the way back works. TranZit and Die Rise show the small video card instead; Ascension keeps its video guide.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { VIEWPORTS } from './smoke-viewports.mjs';
import { settled } from './smoke-helpers.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({ headless: true });
try {
  for (const { name, width, height } of VIEWPORTS) {
    const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(`${base}/easter-eggs/shangri-la`, { waitUntil: 'networkidle' });
    await settled(page);
    assert.match(await page.locator('h1').first().textContent(), /coming soon/i, `${name}: Shangri-La route shows Coming Soon`);
    assert.match(await page.locator('.coming-soon__teaser').innerText(), /Progress saving[\s\S]*Coming soon/i, `${name}: the progress-saving teaser is there`);
    assert.equal(await page.locator('iframe').count(), 0, `${name}: no video player on Coming Soon`);
    assert.match(await page.locator('.coming-soon__map').innerText(), /Shangri-La · Black Ops 1/, `${name}: the empty entry says it is the Black Ops 1 version`);
    await page.locator('.coming-soon__links a', { hasText: /Back to Shangri-La/ }).click();
    await page.waitForURL(/\/maps\/shangri-la/);
    await page.goto(`${base}/easter-eggs`, { waitUntil: 'networkidle' });

    const card = page.locator('a', { hasText: 'Shangri-La' }).filter({ hasText: /no guide yet/i }).first();
    await card.waitFor({ timeout: 10000 }).catch(() => {});
    assert(await card.count(), `${name}: Shangri-La card is listed`);
    assert.match(await card.innerText(), /no guide yet/i, `${name}: Shangri-La card still says "No guide yet"`);

    await page.goto(`${base}/easter-eggs/shangri-la-chronicles`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').first().textContent(), 'Shangri-La', `${name}: the BO3 Shangri-La entry has its own page`);
    assert.match(await page.locator('.egg-guide__header span').innerText(), /Black Ops 3/, `${name}: the BO3 page is labelled Black Ops 3`);
    await page.getByRole('button', { name: /^Play .* video guide$/ }).click();
    assert.match(await page.locator('.egg-guide__video iframe').getAttribute('src'), /tctR5oCbxWk/, `${name}: BO3 Shangri-La embeds its verified video`);

    await page.goto(base + '/info/shangri-la?game=Black%20Ops%203');
    await page.getByRole('link', { name: 'Video guide', exact: true }).click();
    await page.waitForURL('**/easter-eggs/shangri-la-chronicles');
    await page.goto(base + '/info/kino-der-toten?game=Black%20Ops%203');
    const release = page.locator('.release-sheet');
    const kinoSide = release.getByRole('link', { name: 'Side Easter Eggs' });
    assert.equal(await kinoSide.getAttribute('href'), '/side-easter-eggs/kino?game=Black%20Ops%203');
    assert.equal(await release.getByText('Coming soon').count(), 0);
    await kinoSide.click();
    await page.getByRole('link', { name: 'Hidden radios' }).click();
    assert.equal(new URL(page.url()).searchParams.get('game'), 'Black Ops 3');
    assert.match(await page.locator('#radios').innerText(), /Pharo wall-buy; press Use/);

    await page.goto(`${base}/easter-eggs/tranzit`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').first().textContent(), 'TranZit', `${name}: TranZit has its video page`);
    await page.getByRole('button', { name: /^Play .* video guide$/ }).click();
    assert.match(await page.locator('.egg-guide__video iframe').getAttribute('src'), /0thNmxkIYH0/, `${name}: TranZit embeds its verified video`);

    await page.goto(`${base}/easter-eggs/die-rise`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').first().textContent(), 'Die Rise', `${name}: Die Rise has its video page`);
    await page.getByRole('button', { name: /^Play .* video guide$/ }).click();
    assert.match(await page.locator('.egg-guide__video iframe').getAttribute('src'), /kpMbNt_dyME/, `${name}: Die Rise embeds its verified video`);

    await page.goto(`${base}/easter-eggs/ascension`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /^Play .* video guide$/ }).click();
    assert.equal(await page.locator('iframe').count(), 1, `${name}: Ascension keeps its video`);
    // Black Ops editions link to one another. The World at War entries are retired: their old addresses open the same
    // map's Black Ops page.
    await page.goto(`${base}/allmaps`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('a.map-card[data-game="World at War"]').count(), 0);
    for (const [slug, title] of [['nacht-der-untoten', 'Nacht der Untoten'], ['verr%C3%BCckt', 'Verrückt'], ['shi-no-numa', 'Shi No Numa'], ['der-riese', 'Der Riese']]) {
      await page.goto(`${base}/info/${slug}?game=World%20at%20War`, { waitUntil: 'networkidle' });
      assert.equal(new URL(page.url()).search, '', `${name}: ${slug} drops the retired game from its address`);
      assert.equal(await page.locator('.release-sheet h1').textContent(), title, `${name}: ${slug} opens the same map`);
      assert.match(await page.locator('.release-edition').innerText(), /Black Ops 1/i, `${name}: ${slug} says which game the page is about`);
    }
    await page.goto(`${base}/info/der-riese`, { waitUntil: 'networkidle' });
    const same = await page.locator('.same-map').innerText();
    assert.match(same, /The Giant · Black Ops 3/);
    assert.doesNotMatch(same, /World at War/);
    await page.goto(`${base}/info/the-giant`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('.same-map').innerText(), /Der Riese/, `${name}: The Giant links Der Riese`);
    assert.deepEqual(errors, [], `${name}: no page errors`);
    await page.context().close();
  }
  console.log(`coming-soon smoke passed at ${VIEWPORTS.length} viewports`);
} finally {
  await browser.close();
}
