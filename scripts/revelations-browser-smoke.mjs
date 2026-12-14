import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import helmets from '../maps/revelations/src/data/helmets.js';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { guideNav, guideTabs, mainSteps, nowPlaying } from './smoke-contract.mjs';
import { selectQuestStep, saveReport } from './smoke-helpers.mjs';
import { loadModules } from './guide-content.mjs';
import upgradeSpots from '../maps/revelations/src/data/ApothiconUpgradeData.js';
import eggAreas from '../maps/revelations/src/data/eggData.js';
import soundSpots from '../maps/revelations/src/data/SoundStepData.js';
import throws from '../maps/revelations/src/data/SummoningKey.js';
import { HUNT_VIDEO, throwsTargets } from '../maps/revelations/src/data/huntData.js';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const artifactDir = new URL('./artifacts/', new URL('../', import.meta.url));
import { VIEWPORTS } from './smoke-viewports.mjs';
const results = [];
const mainRoute = '/maps/revelations';
const stepIds = ['engines', 'keeper', 'servant', 'reel-1', 'reel-2', 'reel-3', 'sophia', 'eggs', 'runes', 'symbols', 'throws', 'boss'];
const tabs = [
  ['Main Guide', ''], ['Apothicon Upgrade', '/apothicon-upgrade'], ['Egg Locations', '/egg-locations'],
  ['Summoning Key', '/summoning-key'], ['Sound Step', '/sound-step'],
];
const [{ servantRocks, boneSpots, turretShot }] = await loadModules(['maps/revelations/src/data/revReferenceShots.js']);

// Exercise the production callbacks deterministically; real YouTube delivery is checked separately.
function installClipPlayer() {
  window.YT = { Player: class {
    constructor(element, { events }) {
      this.events = events;
      this.frame = document.createElement('iframe');
      element.appendChild(this.frame);
      window.testClipPlayer = this;
      this.ready = setTimeout(() => events.onReady({ target: this }), 0);
    }
    getIframe() { return this.frame; }
    getCurrentTime() { return this.time; }
    getPlayerState() { return this.state; }
    loadVideoById(segment) {
      this.segment = segment;
      this.time = segment.startSeconds;
      this.state = 1;
      this.events.onStateChange({ target: this, data: 1 });
    }
    pauseVideo() {
      this.state = 2;
      this.events.onStateChange({ target: this, data: 2 });
    }
    destroy() { clearTimeout(this.ready); this.frame.remove(); }
  }};
}

async function assertClip(page, start, end, label) {
  const card = page.locator('.rev-video');
  assert.equal(await card.locator('iframe').count(), 0, 'Selecting a location shows its photo before playing');
  assert(await card.locator('.rev-video__poster').isVisible());
  assert((await nowPlaying(page).innerText()).includes(label), 'Player names the selected clip: ' + label);
  const route = page.url();
  await card.getByRole('button', { name: /^Play / }).click();
  await assertPlays(page, start, end, route);
}

// The clip plays in its own card from its first second and stops at its last, and the guide stays open.
async function assertPlays(page, start, end, route) {
  const card = page.locator('.rev-video');
  const player = card.locator('iframe');
  await player.waitFor({ state: 'visible' });
  await card.getByText('Playing', { exact: true }).waitFor();
  assert.deepEqual(await page.evaluate(() => window.testClipPlayer.segment),
    { videoId: HUNT_VIDEO.id, startSeconds: start, endSeconds: end });
  await page.evaluate(t => { window.testClipPlayer.time = t; }, end);
  await card.getByText('Finished', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => window.testClipPlayer.getPlayerState()), 2);
  assert.equal(await card.getByRole('link').count(), 0);
  assert.equal(page.context().pages().length, 1);
  assert.equal(page.url(), route);
}

function clipEnd(spot) {
  if (spot.end != null) return spot.end;
  const [minutes, seconds] = spot.time.split('-')[1].trim().split(':').map(Number);
  return minutes * 60 + seconds;
}

const timestamp = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

async function checkClips(page, groupName, items, checkSelection) {
  const options = page.getByRole('group', { name: groupName, exact: true }).getByRole('button');
  assert.equal(await options.count(), items.length, groupName);
  for (const [index, item] of items.entries()) {
    const option = options.nth(index);
    const label = item.label ?? item.name.replace(/^Throw \d+: /, '');
    const text = await option.innerText();
    assert(text.includes(label), 'Option names ' + label);
    const range = item.time ? item.time.replace(/\s*-\s*/, ' – ') : timestamp(item.start) + ' – ' + timestamp(item.end);
    assert(text.includes(range), label + ' shows its clip range ' + range);
    await option.click();
    assert.equal(await option.getAttribute('aria-pressed'), 'true');
    assert.equal(await options.and(page.locator('[aria-pressed="true"]')).count(), 1, groupName + ': one selected clip');
    await assertClip(page, item.start, clipEnd(item), label);
    const reference = await option.locator('img').getAttribute('src');
    assert(reference, label + ' has a location thumbnail');
    const enlarge = page.getByRole('button', { name: /^Enlarge photo:/ });
    await enlarge.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    assert.equal(await dialog.locator('img').getAttribute('src'), reference, label + ' opens the selected photo');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    assert(await enlarge.evaluate(button => button === document.activeElement));
    if (checkSelection) await checkSelection(index);
  }
}

// Throws jump straight into the film: choosing a target plays it at once, and its photo waits behind a button.
async function checkThrows(page) {
  const card = page.locator('.rev-video');
  const rows = page.getByRole('group', { name: 'Summoning Key throws', exact: true }).getByRole('button');
  assert.equal(await card.locator('iframe').count(), 0, 'The film does not start before a target is chosen');
  assert(await card.getByRole('button', { name: /^Play / }).isVisible());
  assert.equal(await rows.count(), throws.length);
  const glyphs = await rows.locator('svg path').evaluateAll(paths => paths.map(path => path.getAttribute('d')));
  assert.equal(new Set(glyphs.filter(Boolean)).size, throws.length, 'Each throw has its own landmark sign');
  const route = page.url();
  for (const [index, item] of throws.entries()) {
    const row = rows.nth(index);
    const label = item.name.replace(/^Throw \d+: /, '');
    const text = await row.innerText();
    assert(text.includes(label), 'Row names ' + label);
    const range = timestamp(item.start) + ' – ' + timestamp(item.end);
    assert(text.includes(range), label + ' shows its clip range ' + range);
    await row.click();
    assert.equal(await row.getAttribute('aria-pressed'), 'true');
    assert.equal(await rows.and(page.locator('[aria-pressed="true"]')).count(), 1, 'One selected throw');
    assert((await nowPlaying(page).innerText()).includes(label), 'Player names the selected throw: ' + label);
    await assertPlays(page, item.start, item.end, route);
    const enlarge = page.getByRole('button', { name: /^Enlarge photo:/ });
    await enlarge.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    const photo = dialog.locator('img');
    assert((await photo.getAttribute('src')).includes('/' + throwsTargets[index].id + '-'), label + ' opens its own photo');
    assert(await photo.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }), label + ' photo loads');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    assert(await enlarge.evaluate(button => button === document.activeElement));
    assert.equal(await card.locator('iframe').count(), 0, 'Opening the photo stops the film');
  }
}

async function assertCaptures(images, expected) {
  const actual = await images.evaluateAll(async items => Promise.all(items.map(async image => {
    await image.decode();
    return { alt: image.alt, width: image.naturalWidth, height: image.naturalHeight };
  })));
  assert.deepEqual(actual, expected.map(({ alt, width, height }) => ({ alt, width, height })));
}

const assertNoHorizontalOverflow = async (page, route) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert(scrollWidth <= clientWidth + 1, `${route} overflows horizontally: ${scrollWidth}px > ${clientWidth}px`);
};

const assertCssImageLoaded = async (page, route, selector) => {
  const background = await page.locator(selector).evaluate(element => getComputedStyle(element).backgroundImage);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${route} has no artwork URL on ${selector}`);
  const loaded = await page.evaluate(src => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${route} failed to load artwork from ${selector}`);
};

await fs.mkdir(artifactDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    await context.addInitScript(installClipPlayer);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    let response = await page.goto(base + mainRoute, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${mainRoute} returned ${response?.status()}`);
    await mainSteps(page).first().waitFor();
    assert.equal(await guideNav(page).count(), 1);
    const nav = page.getByRole('navigation', { name: 'Revelations guide navigation', exact: true });
    assert(await nav.evaluate(element => Boolean(element.closest('header'))), 'Five sections share the map banner');
    assert.deepEqual(await guideTabs(page).evaluateAll(links => links.map(link => [link.textContent.trim(), link.pathname])),
      tabs.map(([name, suffix]) => [name, mainRoute + suffix]));
    assert.equal(await page.locator('main a[href*="/revelations/step-details"]').count(), 0);
    const extraSectionLinks = await page.locator('main a[href^="/maps/revelations/"]').evaluateAll(links => links
      .filter(link => !link.closest('header nav') && !link.hasAttribute('data-step-link'))
      .map(link => link.pathname));
    assert.deepEqual(extraSectionLinks, [mainRoute + '/helmets'], 'Main Guide adds one headgear link outside its banner');
    // The link carries the step on screen, so the helmets page can bring the player back to it.
    assert.equal(await page.getByRole('link', { name: /masks & helmets/i }).getAttribute('href'), mainRoute + '/helmets?from=engines');
    const headgearCover = await page.locator('.rev-headgear-link img').getAttribute('src');
    await assertCssImageLoaded(page, mainRoute, '.rev-header');
    await assertCssImageLoaded(page, mainRoute, '.rev-backdrop');
    await assertNoHorizontalOverflow(page, mainRoute);
    const indexLinks = page.locator('.rev-quest-index a');
    assert.deepEqual(await indexLinks.evaluateAll(links => links.map(link => link.pathname + link.hash)), stepIds.map(id => mainRoute + '#' + id));
    const phoneSelect = page.getByRole('combobox', { name: 'Quest step' });
    if (viewportName === 'phone') {
      assert(await phoneSelect.isVisible(), 'Phone uses a native step picker');
      assert.deepEqual(await phoneSelect.locator('option').evaluateAll(items => items.map(item => item.value)), stepIds);
      assert.equal(await indexLinks.first().isVisible(), false);
    } else if (viewportName === 'desktop') {
      assert(await indexLinks.last().isVisible(), 'Desktop exposes all twelve step links');
      assert.equal(await phoneSelect.isVisible(), false);
      // Click at fixed screen coordinates. Locator.click() alone would conceal a moving sidebar.
      for (const index of [4, 9, 11, 3, 0, 8, 2, 6, 10, 1, 5, 7]) {
        const row = indexLinks.nth(index);
        await row.evaluate(element => {
          const rect = element.getBoundingClientRect();
          if (rect.top < 75 || rect.bottom > innerHeight) element.scrollIntoView({ block: 'center', behavior: 'instant' });
        });
        const rect = await row.boundingBox();
        const point = { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
        const readPosition = () => row.evaluate((element, { x, y }) => ({
          scroll: window.scrollY, rowTop: element.getBoundingClientRect().top,
          underPointer: element.contains(document.elementFromPoint(x, y)),
        }), point);
        const before = await readPosition();
        assert(before.underPointer);
        await page.mouse.click(point.x, point.y);
        await page.locator('.rev-current-step#' + stepIds[index]).waitFor();
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        assert.deepEqual(await readPosition(), before, 'Step ' + (index + 1) + ' stays under the cursor');
      }

    }
    for (const [i, id] of stepIds.entries()) {
      await selectQuestStep(page, id);
      const current = page.locator('.rev-current-step');
      assert.equal(await current.count(), 1);
      assert(await current.getByRole('heading', { name: new RegExp('^Step ' + (i + 1) + ':') }).isVisible());
      assert.equal(await indexLinks.and(page.locator('[aria-current="step"]')).getAttribute('href'), mainRoute + '#' + id);
      assert.equal(await current.locator('a[href*="/step-details"]').count(), 0);
      if (id === 'engines') {
        const sequence = current.getByLabel('Tombstone order 2, 3, 1, 4', { exact: true });
        assert.deepEqual(await sequence.locator('span').allTextContents(), ['2', '3', '1', '4']);
        assert.match(await current.innerText(), /sound cue.*fire flash/i);
      }
    }
    await selectQuestStep(page, 'symbols');
    const note = page.getByRole('group', { name: 'Kronorium order', exact: true });
    const choices = note.getByRole('button', { name: /^Rune [1-4], / });
    const status = note.getByRole('status');
    const undo = note.getByRole('button', { name: 'Undo last', exact: true });
    const clear = note.getByRole('button', { name: 'Clear for a new game', exact: true });
    assert.equal(await choices.count(), 4);
    assert.equal(await status.textContent(), 'Order empty');
    for (const number of [3, 1, 4, 2]) {
      const rune = note.getByRole('button', { name: new RegExp('^Rune ' + number + ', ') });
      await rune.click();
      assert(await rune.isDisabled());
    }
    assert.equal(await status.textContent(), 'Your order: 3, 1, 4, 2');
    // The first published version reads this record as a plain list of four, and starts over on anything else.
    const savedNote = () => page.evaluate(() => localStorage.getItem('zh-rev-kronorium-symbols'));
    assert.equal(await savedNote(), '["3","1","4","2"]');
    // Correct an earlier position so Undo after return must remember the last tap.
    await note.getByRole('button', { name: 'Remove 1 from position 2', exact: true }).click();
    assert.equal(await status.textContent(), 'Your order: 3, blank, 4, 2');
    assert.equal(await savedNote(), '["3","","4","2"]');
    await note.getByRole('button', { name: /^Rune 1, / }).click();
    await selectQuestStep(page, 'boss');
    await page.goBack();
    await page.waitForURL(base + mainRoute + '#symbols');
    await page.reload();
    assert.equal(await status.textContent(), 'Your order: 3, 1, 4, 2');
    await page.getByRole('link', { name: 'Main EEs', exact: true }).click();
    await page.locator('a[data-map="revelations"][href="/maps/revelations"]').click();
    await page.waitForURL(base + mainRoute);
    // The address changes while the catalogue is still drawn. Read the step as soon as the guide replaces it.
    await page.getByRole('heading', { name: 'Revelations Easter Egg Guide', level: 1 }).waitFor();
    assert(await page.locator('article#symbols').isVisible(), 'The catalogue restores the last quest step');
    assert.equal(await status.textContent(), 'Your order: 3, 1, 4, 2');
    await selectQuestStep(page, 'keeper');
    await page.goBack();
    await page.waitForURL(base + mainRoute);
    await page.locator('article#keeper').waitFor({ state: 'hidden' });
    assert(await page.locator('article#symbols').isVisible(), 'Back restores this plain history entry');
    await undo.click();
    assert.equal(await status.textContent(), 'Your order: 3, blank, 4, 2');
    await clear.click();
    assert.equal(await status.textContent(), 'Order empty');
    assert(await undo.isDisabled());
    assert(await clear.isDisabled());
    if (viewportName === 'desktop') {
      for (const [i, id] of stepIds.entries()) {
        await page.goto(base + mainRoute + '/step-details#step-' + (i + 1), { waitUntil: 'domcontentloaded' });
        await page.waitForURL(base + mainRoute + '#' + id);
        assert(await page.locator('.rev-current-step#' + id).isVisible());
      }
    }
    await page.goto(base + mainRoute + '#engines');
    // Landing scrolls to the step once and focuses it. Scroll up only after that, as a player would.
    await page.waitForFunction(() => document.activeElement?.id === 'engines');
    await page.evaluate(() => {
      document.activeElement?.blur();
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    await page.waitForFunction(() => window.scrollY === 0);
    const heroTitle = page.getByRole('heading', { name: 'Revelations Easter Egg Guide', level: 1 });
    assert(await heroTitle.isVisible(), 'Revelations hero title remains visible at the top of the page');
    const heroBox = await heroTitle.boundingBox();
    assert(heroBox && heroBox.y >= 0, `Revelations hero title is clipped above the viewport: y=${heroBox?.y}`);
    await page.screenshot({
      path: fileURLToPath(new URL(`revelations-${width}.png`, artifactDir)),
      fullPage: true,
    });
    await selectQuestStep(page, 'boss');
    // "I completed this Easter Egg" goes away once pressed; focus moves to what replaces it.
    await page.getByRole('button', { name: 'I completed this Easter Egg' }).click();
    await page.locator('.zh-complete--earned').waitFor();
    assert(await page.locator('.zh-complete--earned').evaluate((done) => done === document.activeElement), 'Completing the Easter Egg keeps focus on its result');
    await page.evaluate(() => localStorage.removeItem('zh-achievements'));
    results.push({ width, route: mainRoute, interactions: 'step sequence + contextual references + top-aligned screenshot', passed: true });

    const openReference = async (suffix, title) => {
      const route = mainRoute + suffix;
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), route + ' returns OK');
      await page.getByRole('heading', { name: title, exact: true, level: 2 }).waitFor();
      assert.equal(await nav.locator('a[aria-current="page"]').getAttribute('href'), route);
      assert.equal(await page.locator('main [data-area-picker], main .rev-isles, main .rev-isles__svg').count(), 0, route + ' has no schematic island map');
      const poster = page.locator('.rev-video__poster');
      assert(await poster.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }), route + ' loads real map artwork');
      await assertNoHorizontalOverflow(page, route);
    };

    await openReference('/apothicon-upgrade', 'Apothicon Servant Upgrade');
    assert.equal(upgradeSpots.length, 5);
    await checkClips(page, 'Apothicon upgrade locations', upgradeSpots, async index => {
      const rock = servantRocks[index];
      const views = page.getByRole('group', { name: rock.label + ' camera views' });
      const poster = page.locator('.rev-video__poster');
      const enlarge = page.getByRole('button', { name: /^Enlarge photo:/ });
      for (const shot of rock.images) {
        const view = views.getByRole('button', { name: shot.caption });
        await view.click();
        assert.equal(await view.getAttribute('aria-pressed'), 'true');
        assert.equal(await poster.getAttribute('src'), await view.locator('img').getAttribute('src'));
        await enlarge.click();
        const dialog = page.getByRole('dialog');
        await dialog.waitFor();
        await assertCaptures(dialog.locator('img'), [shot]);
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
        assert(await enlarge.evaluate(button => button === document.activeElement));
      }
    });
    results.push({ width, route: mainRoute + '/apothicon-upgrade', passed: true });

    await openReference('/egg-locations', 'Egg Locations');
    const region = page.getByRole('group', { name: 'Region', exact: true });
    assert.equal(await region.getByRole('button').count(), 4);
    assert.equal(eggAreas.flatMap(area => area.locations).length, 16);
    for (const area of eggAreas) {
      const choice = region.getByRole('button', { name: area.section, exact: true });
      await choice.click();
      assert.equal(await choice.getAttribute('aria-pressed'), 'true');
      await assertClip(page, area.sectionStart, area.sectionEnd, area.section);
      await checkClips(page, area.section + ' egg locations', area.locations);
    }
    const references = page.getByRole('navigation', { name: 'Egg Locations references' });
    await references.getByRole('link', { name: 'Bone spots' }).click();
    const bones = page.getByRole('group', { name: 'Bone captures' }).getByRole('button');
    await bones.first().waitFor();
    assert.equal(await bones.count(), boneSpots.length);
    for (const [i, bone] of boneSpots.entries()) {
      await bones.nth(i).click();
      await assertCaptures(page.locator('.rev-shots__fig img'), bone.images);
    }
    await page.goto(base + mainRoute + '/egg-locations#turret-shot');
    await assertCaptures(page.locator('.rev-shots__fig img'), [turretShot]);
    results.push({ width, route: mainRoute + '/egg-locations', passed: true });

    await openReference('/summoning-key', 'Summoning Key Throws');
    assert.equal(throws.length, 7);
    await checkThrows(page);
    results.push({ width, route: mainRoute + '/summoning-key', passed: true });

    await openReference('/sound-step', 'Sound Step');
    const areas = [...new Set(soundSpots.map(spot => spot.area))];
    assert.equal(areas.length, 4);
    assert.equal(await region.getByRole('button').count(), areas.length);
    for (const area of areas) {
      const spots = soundSpots.filter(spot => spot.area === area);
      assert.equal(spots.length, 3);
      await region.getByRole('button', { name: area, exact: true }).click();
      await assertClip(page, spots[0].start, clipEnd(spots[0]), spots[0].label);
      await checkClips(page, area + ' sound step locations', spots);
    }
    results.push({ width, route: mainRoute + '/sound-step', passed: true });

    const helmetsRoute = '/maps/revelations/helmets';
    await page.goto(base + helmetsRoute);
    const items = page.getByRole('navigation', { name: 'Masks & Helmets', exact: true });
    assert.equal(await items.getByRole('link').count(), helmets.length);
    assert.equal(await page.locator('.rev-exhibit').getAttribute('data-item'), 'apothicon');
    assert.equal(await page.locator('.rev-exhibit__photo img').getAttribute('src'), headgearCover);
    assert.equal(await page.locator('.rev-mask-kills li').count(), 6);
    assert.equal(await page.locator('.rev-mask-kills li').last().textContent(), '3 Margwas', 'the script counts end where the wiki line begins');
    assert(await page.getByText('Wiki: 5 Enslaved Keepers, 15 Parasites, 15 spiders.').isVisible(), 'the wiki counts follow the script counts');
    for (const helmet of helmets) {
      const choice = items.getByRole('link', { name: helmet.name, exact: true });
      await choice.click();
      await page.getByRole('heading', { name: helmet.name, exact: true }).waitFor();
      assert.equal(await choice.getAttribute('aria-current'), 'true');
      assert.equal(new URL(page.url()).searchParams.get('item'), helmet.id);
      assert.equal(await page.locator('.rev-exhibit__effect').innerText(), helmet.effect);
      assert(await page.locator('.rev-exhibit__photo img').evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
      await page.locator('.rev-helmet-notes summary').click();
      for (const note of helmet.notes) assert(await page.getByText(note, { exact: true }).isVisible());
      await assertNoHorizontalOverflow(page, helmetsRoute);
    }
    await page.reload();
    await page.getByRole('heading', { name: helmets.at(-1).name, exact: true }).waitFor();
    results.push({ width, route: helmetsRoute, interactions: 'eight portraits, effects, field notes and shareable selections', passed: true });

    const badRoute = '/maps/revelations/not-a-guide';
    response = await page.goto(`${base}${badRoute}`, { waitUntil: 'domcontentloaded' });
    assert(response?.ok(), `${badRoute} returned ${response?.status()}`);
    await page.getByRole('heading', { name: 'This route leads nowhere.', level: 2 }).waitFor();
    assert(await page.locator('[data-page-not-found]').isVisible(), 'Revelations catch-all renders shared NotFound');
    assert.equal(errors.length, 0, `${badRoute} page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, badRoute);
    results.push({ width, route: badRoute, passed: true });

    await context.close();
  }

  // Tall viewports: the map backdrop must reach a bottom-pinned footer, and short subpages stay top-aligned.
  const tall = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  const tallPage = await tall.newPage();
  for (const route of ['/maps/revelations', '/maps/revelations/apothicon-upgrade']) {
    await tallPage.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    const layout = await tallPage.evaluate(() => {
      const footer = document.querySelector('.rev-footer').getBoundingClientRect();
      const page = document.querySelector('.rev-stage').getBoundingClientRect();
      const header = document.querySelector('.rev-header').getBoundingClientRect();
      const firstPanel = document.querySelector('.rev-shell, .rev-intro').getBoundingClientRect();
      return {
        gapBelowFooter: document.documentElement.scrollHeight - (footer.bottom + window.scrollY),
        pageToFooter: footer.top - page.bottom,
        panelOffset: firstPanel.top - header.bottom,
      };
    });
    assert(layout.gapBelowFooter <= 1, `${route} leaves ${layout.gapBelowFooter}px of dead space below the footer`);
    assert(Math.abs(layout.pageToFooter) <= 1, `${route} backdrop stops ${layout.pageToFooter}px above the footer`);
    assert(layout.panelOffset < 60, `${route} content floats ${layout.panelOffset}px below the map header`);
    results.push({ width: 820, route, check: 'footer boundary + top-aligned content', passed: true });
  }
  await tall.close();

  const manual = await browser.newContext();
  await manual.addInitScript(installClipPlayer);
  const manualPage = await manual.newPage();
  await manualPage.goto(base + mainRoute + '/summoning-key');
  await manualPage.clock.install();
  const manualCard = manualPage.locator('.rev-video');
  await manualCard.getByRole('button', { name: /^Play / }).click();
  await manualCard.getByText('Playing', { exact: true }).waitFor();
  await manualPage.evaluate(() => {
    const player = window.testClipPlayer;
    player.state = -1;
    player.events.onAutoplayBlocked({ target: player });
  });
  await manualPage.clock.fastForward(20000);
  await manualCard.getByText('Press play', { exact: true }).waitFor();
  assert(await manualCard.locator('iframe').isVisible(), 'A browser requiring a second tap retains native controls');
  await manualPage.evaluate(() => {
    const player = window.testClipPlayer;
    player.events.onStateChange({ target: player, data: 3 });
    player.state = 1;
    player.events.onStateChange({ target: player, data: 1 });
    player.time = player.segment.endSeconds;
  });
  await manualCard.getByText('Finished', { exact: true }).waitFor();
  results.push({ route: mainRoute + '/summoning-key', check: 'native Play survives autoplay restrictions and still stops on time', passed: true });
  await manual.close();

  // Network failures must restore the photo, expose an in-place retry, and leave the guide navigable.
  const blocked = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await blocked.route('**/iframe_api', route => route.abort());
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(base + mainRoute + '/sound-step');
  const card = blockedPage.locator('.rev-video');
  await card.getByRole('button', { name: /^Play / }).click();
  await card.getByRole('button', { name: /^Retry / }).waitFor({ timeout: 19000 });
  assert(await card.locator('.rev-video__poster').isVisible());
  assert.equal(await card.getByRole('link').count(), 0);
  await card.getByRole('button', { name: /^Retry / }).click();
  await blockedPage.locator('.rev-option[aria-pressed="true"]').click();
  await card.getByRole('button', { name: /^Play / }).waitFor();
  assert.equal(blocked.pages().length, 1);
  results.push({ width: 390, route: mainRoute + '/sound-step', check: 'blocked playback returns to photo and inline retry', passed: true });
  await blocked.close();

  // The four target viewports: every section fits, nothing clips, and the phone step selector stays compact.
  const routes = ['', '/apothicon-upgrade', '/egg-locations', '/summoning-key', '/sound-step'].map(path => `/maps/revelations${path}`);
  for (const [vw, vh] of [[1440, 900], [820, 1180], [390, 844], [844, 390]]) {
    const context = await browser.newContext({ viewport: { width: vw, height: vh } });
    const viewportPage = await context.newPage();
    for (const route of routes) {
      await viewportPage.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      await assertNoHorizontalOverflow(viewportPage, `${route} @${vw}x${vh}`);
      const fit = await viewportPage.evaluate(() => {
        const inside = element => {
          const box = element.getBoundingClientRect();
          return box.left >= -1 && box.right <= window.innerWidth + 1;
        };
        const footer = document.querySelector('.rev-footer').getBoundingClientRect();
        const activeTab = document.querySelector('.rev-nav-link.active');
        const steps = document.querySelector('select[aria-label="Quest step"]');
        return {
          titleInside: inside(document.querySelector('.rev-header__title')),
          activeTabInside: activeTab ? inside(activeTab) : false,
          gapBelowFooter: Math.round(document.documentElement.scrollHeight - (footer.bottom + window.scrollY)),
          stepSelectorHeight: steps ? Math.round(steps.getBoundingClientRect().height) : 0,
        };
      });
      assert(fit.titleInside, `${route} @${vw}x${vh} clips the Revelations title`);
      assert(fit.activeTabInside, `${route} @${vw}x${vh} hides the active section tab`);
      assert(fit.gapBelowFooter <= 1, `${route} @${vw}x${vh} leaves ${fit.gapBelowFooter}px below the footer`);
      if (vw === 390 && route === '/maps/revelations') {
        assert(fit.stepSelectorHeight >= 44 && fit.stepSelectorHeight <= 90, `Phone step selector is ${fit.stepSelectorHeight}px tall; it should be one usable control`);
      }
    }
    results.push({ width: vw, height: vh, check: 'all sections fit, unclipped title/tabs, pinned footer', passed: true });
    await context.close();
  }
} finally {
  await browser.close();
}

await saveReport('revelations', results);
console.log(`${results.length}/${results.length} Revelations browser health checks passed.`);
