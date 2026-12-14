import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { saveReport, settled } from './smoke-helpers.mjs';
import { guideTabs } from './smoke-contract.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const artifactsDir = new URL('../artifacts/', import.meta.url);
import { VIEWPORTS } from './smoke-viewports.mjs';
const routes = [
  '/',
  '/allmaps',
  '/easter-eggs',
  '/side-easter-eggs',
  '/maps/origins',
  '/maps/mob-of-the-dead',
  '/maps/shadows-of-evil',
  '/maps/der-eisendrache',
  '/maps/zetsubou-no-shima',
  '/maps/gorod-krovi',
  '/maps/revelations',
];
const results = [];

const assertNoHorizontalOverflow = async (page, route) => {
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert(
    dimensions.scrollWidth <= dimensions.clientWidth + 1,
    `${route} overflows horizontally: ${dimensions.scrollWidth}px > ${dimensions.clientWidth}px`,
  );
};

const assertImagesLoaded = async (page, route, selector) => {
  // Lazy images, and the closed full-screen copies that only load when opened, are told to load now:
  // this looks for broken images, not ones that are simply off screen.
  const brokenImages = await page.locator(selector).evaluateAll(async images => {
    await Promise.all(images.map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); }));
    return images
      .filter(image => !image.complete || image.naturalWidth === 0)
      .map(image => image.getAttribute('alt') || image.getAttribute('src') || 'unnamed image');
  });
  assert.deepEqual(brokenImages, [], `${route} has broken images: ${brokenImages.join(', ')}`);
};

await fs.mkdir(artifactsDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    for (const route of routes) {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      assert(response?.ok(), `${route} returned ${response?.status()}`);
      assert.equal(errors.length, 0, `${route} page errors: ${errors.join('; ')}`);
      // The head follows the route: one description, OG copies of title and description, a canonical URL.
      const head = await page.evaluate(() => ({
        title: document.title,
        descriptions: [...document.querySelectorAll('meta[name="description"]')].map((meta) => meta.content),
        ogTitle: document.querySelector('meta[property="og:title"]')?.content,
        ogDescription: document.querySelector('meta[property="og:description"]')?.content,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
      }));
      assert.equal(head.descriptions.length, 1, `${route} has exactly one meta description`);
      assert.equal(head.ogTitle, head.title, `${route} og:title matches the page title`);
      assert.equal(head.ogDescription, head.descriptions[0], `${route} og:description matches the description`);
      assert.equal(head.canonical, new URL(route, base).href, `${route} canonical is its own URL`);
      if (route === '/') {
        const cards = page.locator('.home-grid > a.home-card');
        const firstRow = await cards.evaluateAll(items => items.filter(item => item.offsetTop === items[0].offsetTop).length);
        assert.equal(firstRow, { desktop: 3, landscape: 2, phone: 1 }[viewportName], 'Featured columns');
        const frames = await cards.evaluateAll(items => items.map(card => [card.offsetWidth, card.offsetHeight]));
        for (const [width, height] of frames) {
          assert(Math.abs(width - frames[0][0]) <= 1 && Math.abs(height - frames[0][1]) <= 1,
            'All six Featured cards have equal frames at this viewport');
        }
        if (viewportName === 'desktop') {
          const first = cards.first();
          await first.scrollIntoViewIfNeeded();
          const appearance = () => first.evaluate(card => {
            const style = getComputedStyle(card);
            return [style.backgroundImage, style.backgroundSize, card.offsetWidth, card.offsetHeight, card.innerText];
          });
          const before = await appearance();
          await first.hover();
          await first.evaluate(card => Promise.all(card.getAnimations({ subtree: true }).map(animation => animation.finished)));
          assert.deepEqual(await appearance(), before, 'Featured art and copy stay steady on hover');
        }
      }
      if (route.startsWith('/maps/')) {
        // Short guides must still pin the map footer to the bottom edge, with no dead band beneath it.
        const gapBelowFooter = await page.evaluate(() => {
          // The map's footer is the last one: a guide can close its own content with a <footer> above it.
          const footer = [...document.querySelectorAll('.map-module footer')].at(-1);
          if (!footer) return null;
          return Math.round(document.documentElement.scrollHeight - (footer.getBoundingClientRect().bottom + window.scrollY));
        });
        assert(gapBelowFooter !== null, `${route} renders no map footer`);
        assert(gapBelowFooter <= 1, `${route} leaves ${gapBelowFooter}px of dead space below the map footer`);
        // Pinned map headers must not swallow a phone screen.
        const pinnedHeader = await page.evaluate(() => {
          const header = document.querySelector('.map-module header');
          if (!header || !['sticky', 'fixed'].includes(getComputedStyle(header).position)) return 0;
          return header.offsetHeight;
        });
        assert(pinnedHeader <= { phone: 130, landscape: 0, desktop: 110 }[viewportName], `${route} pins a ${pinnedHeader}px map header at ${width}px`);
      }
      results.push({ width, route, passed: true });
    }

    await page.goto(`${base}/#featured-routes-title`, { waitUntil: 'networkidle' });
    const derCard = page.getByRole('link', { name: 'Awakening Der Eisendrache' });
    await derCard.scrollIntoViewIfNeeded();
    // The card lifts under the pointer, so a card read mid-lift looks moved. Its grid stays still.
    const gridTop = () => derCard.evaluate(card => card.closest('.home-grid').getBoundingClientRect().top);
    const topBefore = await gridTop();
    await derCard.click();
    await page.getByRole('heading', { name: 'Main quest', exact: true }).waitFor();
    await page.goBack();
    await page.waitForFunction(() => document.activeElement?.matches('.home-card[href="/maps/der-eisendrache"]'));
    await settled(page);
    assert(await derCard.evaluate(card => document.activeElement === card), 'Featured card retains focus after Back');
    const moved = await gridTop() - topBefore;
    assert(Math.abs(moved) < 2, `Back restores the selected Featured card at its original height (moved ${moved}px)`);

    // Card art loads as cards near the screen, not all 30 covers up front; every card's art still loads.
    await page.goto(`${base}/allmaps`, { waitUntil: 'networkidle' });
    const cardArt = () => page.locator('.map-card .bg-main').evaluateAll((layers) => layers.map((layer) => layer.style.backgroundImage));
    let art = await cardArt();
    assert(art[0].startsWith('url('), 'the first map card shows its art');
    assert.equal(art.at(-1), '', 'the last map card waits to load its art');
    for (const card of await page.locator('.map-card').all()) await card.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll('.map-card .bg-main')].every((layer) => layer.style.backgroundImage.startsWith('url(')),
      null, { timeout: 15000 }).catch(() => {});
    art = await cardArt();
    const missingArt = art.filter((value) => !value.startsWith('url(')).length;
    assert.equal(missingArt, 0, `${missingArt} map cards never loaded their art`);
    const collapsedPictures = await page.locator('.allmaps-art-grid .map-card').evaluateAll(cards => cards
      .filter(card => card.querySelector('.map-card__picture').clientHeight < 1 || !card.querySelector('.map-card__release .map-dlc')?.textContent)
      .map(card => [card.dataset.game, card.dataset.map]));
    assert.deepEqual(collapsedPictures, [], 'each archive picture fills its frame, including on phones');
    const catalogPresentation = await page.locator('.allmaps-art-grid').first().evaluate(grid => {
      const card = grid.querySelector('.map-card');
      const sharp = getComputedStyle(card.querySelector('.bg-main'));
      const backdrop = getComputedStyle(card.querySelector('.map-card__art-backdrop'));
      return [getComputedStyle(grid).gridTemplateColumns.split(' ').length, sharp.backgroundSize,
        backdrop.backgroundImage === sharp.backgroundImage, backdrop.filter.includes('blur('),
        card.querySelector('.map-card__release .map-dlc').textContent.length > 0];
    });
    assert.deepEqual(catalogPresentation, [{ desktop: 4, landscape: 2, phone: 1 }[viewportName],
      'contain', true, true, true], 'catalog columns and full-art framing');
    const brokenArt = await page.evaluate(async (urls) => (await Promise.all(urls.map((url) => new Promise((done) => {
      const image = new Image();
      image.onload = () => done(null);
      image.onerror = () => done(url);
      image.src = url;
    })))).filter(Boolean), [...new Set(art.map((value) => value.slice(5, -2)))]);
    assert.deepEqual(brokenArt, [], `map card art fails to load: ${brokenArt.join(', ')}`);

    await page.goto(`${base}/allmaps`);
    assert.deepEqual(await page.locator('.game-section .game-title').allTextContents(), ['World at War', 'Black Ops 1', 'Black Ops 2', 'Black Ops 3']);
    await page.getByRole('searchbox').fill('Black Ops 2');
    await page.waitForURL(url => url.searchParams.get('q') === 'Black Ops 2');
    assert((await page.locator('.map-card').evaluateAll(items => items.map(item => item.dataset.game))).every(game => game === 'Black Ops 2'));
    await page.getByRole('searchbox').fill('');
    await page.getByRole('searchbox').pressSequentially('bo3 origins', { delay: 10 });
    await page.waitForURL(url => url.searchParams.get('q') === 'bo3 origins');
    const edition = page.locator('.map-card[data-game="Black Ops 3"][data-map="origins"]');
    await edition.click();
    await page.waitForURL(url => url.pathname === '/maps/origins');
    await page.goBack();
    await page.waitForFunction(() => document.activeElement?.matches('.map-card[data-map="origins"]'));
    assert.equal(await page.getByRole('searchbox').inputValue(), 'bo3 origins');
    await page.getByRole('searchbox').fill('Origins');
    await page.waitForURL(url => url.searchParams.get('q') === 'Origins');
    assert.equal(await page.locator('.map-card').count(), 2);
    assert((await page.locator('.map-card').allTextContents()).every(text => text.includes('Origins')));
    await page.getByRole('searchbox').fill('asylum');
    await page.waitForURL(url => url.searchParams.get('q') === 'asylum');
    assert.equal(await page.locator('.map-card').count(), 3, 'Asylum finds its World at War, BO1 and Chronicles releases');
    await page.getByRole('searchbox').fill('no-map-can-match-this');
    await page.getByText(/No maps matched/).waitFor();

    // Show filter: All / Easter Eggs / Full guides. It filters the cards, lives in the link (?show=), is
    // remembered on this device, works with arrow keys, and every option is a 44px target.
    await page.goto(`${base}/allmaps`, { waitUntil: 'networkidle' });
    assert.equal(await page.getByRole('group', { name: 'Show' }).count(), 1, 'the Show options are one named group');
    const cards = page.locator('.map-card');
    const allCount = await cards.count();
    const optionHeights = await page.locator('.map-filter__option').evaluateAll((options) => options.map((option) => option.getBoundingClientRect().height));
    assert(optionHeights.length === 3 && optionHeights.every((h) => h >= 44), `Show options are 44px targets: ${optionHeights.join(', ')}`);
    // The radios follow the URL, and React Router applies ?show= as a transition: on a slow machine (CI) the
    // new choice is checked, and the cards filtered, a moment after the click or key press. So wait for the
    // checked radio (same render as the cards) instead of reading it at once; Playwright's check() would
    // also throw on the brief flip back.
    const showIs = (value, message) => page.waitForFunction((id) => document.querySelector(`.map-filter input[value="${id}"]`)?.checked, value, { timeout: 15000 })
      .catch(() => assert.fail(message ?? `Show: ${value} is chosen`));
    const choose = async (name, value) => { await page.getByRole('radio', { name }).click(); await showIs(value); };
    await choose(/Full guides/, 'full-guides');
    await page.waitForURL(/[?&]show=full-guides/);
    assert.equal(await cards.count(), 8, 'Full guides shows eight playable editions');
    assert.equal(new Set(await cards.evaluateAll(nodes => nodes.map(node => node.dataset.map))).size, 7);
    assert.equal(await page.locator('a.map-card[data-game="Black Ops 2"][href="/maps/origins/og"]').count(), 1);
    assert.equal(await page.locator('a.map-card[data-game="Black Ops 3"][href="/maps/origins"]').count(), 1);
    assert((await cards.allTextContents()).every((text) => !/Nacht|Five|TranZit/i.test(text)), 'Full guides hides maps without one');
    await page.reload({ waitUntil: 'networkidle' });
    await showIs('full-guides', 'the link keeps the choice');
    await page.goto(`${base}/allmaps`, { waitUntil: 'networkidle' });
    await page.waitForURL(/[?&]show=full-guides/);
    await showIs('full-guides', 'the choice is remembered on this device');
    await page.getByRole('radio', { name: /Full guides/ }).focus();
    await page.keyboard.press('ArrowLeft');
    await showIs('easter-eggs', 'arrow keys move the choice');
    await page.waitForURL(/[?&]show=easter-eggs/);
    const eggCount = await cards.count();
    assert(eggCount > 8 && eggCount < allCount, `Easter Eggs shows the quest maps (${eggCount} of ${allCount})`);
    await choose(/All maps/, 'all');
    await page.waitForURL((url) => !url.searchParams.has('show'));
    assert.equal(await cards.count(), allCount, 'All maps brings every card back');
    assert.equal(await page.evaluate(() => localStorage.getItem('zh-map-filter:allmaps')), null, 'All is the default, nothing stored');
    await page.goto(`${base}/allmaps?show=not-a-filter`, { waitUntil: 'networkidle' });
    await page.waitForURL((url) => !url.searchParams.has('show'));
    await showIs('all', 'an unknown ?show= falls back to All');
    await page.goto(`${base}/easter-eggs?show=video-guides`, { waitUntil: 'networkidle' });
    await showIs('video-guides');
    const badges = await page.locator('.map-card .map-ee-chip').allTextContents();
    assert(badges.length > 0 && badges.every((badge) => badge === 'Video guide'), `Video guides shows only video-guide cards: ${[...new Set(badges)].join(', ')}`);
    await choose(/Full guides/, 'full-guides');
    await page.waitForURL(/[?&]show=full-guides/);
    const fullBadges = await page.locator('.map-card .map-ee-chip').allTextContents();
    assert(fullBadges.every((badge) => /Full guide|Complete/.test(badge)), `Full guides shows only full-guide cards: ${[...new Set(fullBadges)].join(', ')}`);
    await page.evaluate(() => localStorage.removeItem('zh-map-filter:easter-eggs'));

    // Side Easter Eggs is a visually sensitive hub page. Protect its card count,
    // responsive grid, navigation, overflow, and capture both target viewports.
    await page.goto(`${base}/side-easter-eggs`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Side Easter Eggs' }).waitFor();
    const sideCards = page.locator('.side-ee-card');
    assert.equal(await sideCards.count(), 8, 'Side Easter Eggs includes the Alcatraz side quests');
    const sideArtwork = await sideCards.evaluateAll(cards => Promise.all(cards.map(async card => {
      const image = card.querySelector('.side-ee-card__art');
      if (!image?.currentSrc) throw new Error('Side Easter Egg card has no rendered artwork source');
      await image.decode();
      const { width, height } = image.getBoundingClientRect();
      const media = image.parentElement;
      const backdrop = getComputedStyle(media, '::before');
      return { label: card.textContent, frame: width / height, source: image.naturalWidth / image.naturalHeight, fit: getComputedStyle(image).objectFit,
        backdrop: [backdrop.backgroundImage.includes(new URL(image.currentSrc).pathname), backdrop.backgroundSize, backdrop.filter.includes('blur('),
          parseFloat(backdrop.width) >= media.clientWidth, parseFloat(backdrop.height) >= media.clientHeight] };
    })));
    for (const { label, frame, source, fit, backdrop } of sideArtwork) {
      // The covers are wide panoramas: each shows whole over a blurred copy of itself. Mob's four inmates fill the card.
      assert(Math.abs(frame - 16 / 9) < 0.03, `${label}: artwork keeps its 16:9 frame`);
      assert.equal(fit, label.includes('Mob of the Dead') ? 'cover' : 'contain', `${label}: artwork framing`);
      assert.deepEqual(backdrop, [true, 'cover', true, true, true], `${label}: a blurred copy fills the rest of the card`);
      assert(source >= 2.3 && source <= 2.4, `${label}: unexpected source aspect ratio ${source}`);
    }
    // Count cards in the first visual row (the grid uses extra tracks to center a short last row).
    // offsetTop ignores the hover lift, so a pointer left over a card cannot skew the row count.
    const sideColumns = await sideCards.evaluateAll(cards => {
      const firstTop = cards[0].offsetTop;
      return cards.filter(card => card.offsetTop === firstTop).length;
    });
    assert.equal(sideColumns, { phone: 1, landscape: 3, desktop: 3 }[viewportName], `Side Easter Eggs uses the expected ${width}px grid (got ${sideColumns})`);
    await assertNoHorizontalOverflow(page, '/side-easter-eggs');
    await page.screenshot({
      path: fileURLToPath(new URL(`../artifacts/side-easter-eggs-${width}.png`, import.meta.url)),
      fullPage: true,
    });
    const firstSideCard = sideCards.filter({ hasText: 'Kino der Toten' });
    const firstSideTarget = await firstSideCard.getAttribute('href');
    assert(firstSideTarget, 'Side Easter Egg card has a destination');
    await firstSideCard.click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, firstSideTarget, 'Side Easter Egg card reaches its intended route');
    await page.waitForFunction(() => document.activeElement?.id === 'zh-main');
    assert.equal(
      await page.evaluate(() => document.activeElement?.id),
      'zh-main',
      'client-side route navigation moves focus to the new guide landmark',
    );
    await page.getByRole('link', { name: /Back to Side Easter Eggs/i }).click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, '/side-easter-eggs', 'Side Easter Egg detail returns to the list');

    // Origins is a core guide and should retain working map-specific navigation.
    await page.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    const originsLinks = page.locator('a[href^="/maps/origins/"]');
    assert((await originsLinks.count()) > 0, 'Origins exposes at least one guide navigation link');
    const originsTarget = await originsLinks.first().getAttribute('href');
    assert(originsTarget, 'Origins guide link has a destination');
    await originsLinks.first().click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, originsTarget, 'Origins guide navigation reaches its intended route');

    // OG is a separate, historical read-only route; the new UI guide stays at the canonical address.
    await page.goto(`${base}/maps/origins/og`, { waitUntil: 'networkidle' });
    assert(await page.locator('.origins-classic-module .guide-grid').isVisible(), 'OG restores its original two-column guide structure');
    assert.match(await page.locator('.origins-classic-module').innerText(), /Rain Fire/, 'OG preserves named historical steps');

    // Origins guide: one sequence. Each step's answer is on the page; its how-to sits under "More on this step".
    await page.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
    // The flat guide's titles start with a screen-reader-only "Step N:".
    const stepTitle = async (id) => (await page.locator(`#${id} :is(h2, h3)`).innerText()).replace(/^Step \d+:\s*/, '');
    assert.equal(await stepTitle('secure-keys'), 'Ascend from Darkness');
    assert.equal(await stepTitle('thunder-fists'), 'Thunder Fists');
    assert.match(await page.locator('#secure-keys').innerText(), /Wind in Odin, Ice in Freya/);
    assert.equal(await guideTabs(page).count(), 5);
    await page.goto(`${base}/side-easter-eggs/origins-speedrun`, {waitUntil:'networkidle'});
    // While it is locked, the padlock is the way to the switches that open it.
    const speedRunLock = page.getByRole('link', { name: 'Origins Speed Run — Locked', exact: true });
    assert(await speedRunLock.isVisible());
    await speedRunLock.click();
    await page.waitForURL(url => url.pathname === '/maps/origins/lightning-staff' && url.hash === '#switches');
    const board = page.locator('#switches');
    await board.getByRole('button', {name:'Sound on'}).click();
    for (const dial of await board.locator('.lightning-switch').all()) {
      for (let turns = 0; turns < 4 && !(await dial.getAttribute('class')).includes('is-set'); turns++) await dial.click();
    }
    assert.equal(await board.locator('.lightning-switch.is-set').count(), 7);
    assert(await page.evaluate(() => JSON.parse(localStorage.getItem('zh-achievements')).unlocked['origins/speedrun-unlocked']));
    await board.getByRole('link', {name:/Side Easter Eggs/}).click();
    await page.getByRole('link', {name:/Origins Speed Run/}).click();
    await page.getByRole('link', {name:/Lightning Switches/}).click();
    await page.locator('.switch-map__dial').first().waitFor();
    assert.equal(await page.locator('.switch-map__dial').count(), 7);
    await assertNoHorizontalOverflow(page, '/maps/origins/speed-run/lightning');
    await page.evaluate(() => window.localStorage.clear());

    // The sticky Origins header must stay compact on phones, with an unclipped title and the active staff in view.
    await page.goto(`${base}/maps/origins/lightning-staff`, { waitUntil: 'networkidle' });
    const originsHeader = await page.evaluate(() => {
      // The map's own header is the <header> around its h1; the current tab is the guide nav's aria-current link.
      const active = document.querySelector('nav[aria-label$="guide navigation"] a[aria-current="page"]').getBoundingClientRect();
      const h1 = document.querySelector('main h1');
      const title = h1.getBoundingClientRect();
      return {
        pinned: ['fixed','sticky'].includes(getComputedStyle(h1.closest('header')).position),
        height: h1.closest('header').offsetHeight,
        activeInView: active.left >= 0 && active.right <= window.innerWidth,
        titleInView: title.left >= 0 && title.right <= window.innerWidth,
      };
    });
    assert(!originsHeader.pinned || originsHeader.height <= { phone: 130, landscape: 130, desktop: 100 }[viewportName], `Origins sticky header is ${originsHeader.height}px tall at ${width}px`);
    assert(originsHeader.activeInView, 'Origins keeps the active staff tab in view');
    assert(originsHeader.titleInView, 'Origins header title is not clipped');

    // Origins guide health must cover the actual staff pages, not only the shell.
    await page.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    const originsAudio = page.getByRole('main').locator('audio');
    assert.equal(await originsAudio.count(), 2, 'Origins main guide keeps both audio controls');
    assert(
      await originsAudio.evaluateAll(players => players.every(player => (player.getAttribute('aria-label') || '').trim().length > 0)),
      'Origins audio controls expose accessible names',
    );
    await assertImagesLoaded(page, '/maps/origins', '.origins-route-content img');
    await assertNoHorizontalOverflow(page, '/maps/origins');

    const originsStaffGuides = [
      {
        route: '/maps/origins/fire-staff',
        heading: 'Church torch cipher',
        required: [/Generator 6/i, /orange plane/i, /torch/i],
      },
      {
        route: '/maps/origins/ice-staff',
        heading: 'Pillar cipher',
        required: [/(Tank Station|Generator 2)/i, /tombstone/i],
      },
      {
        route: '/maps/origins/wind-staff',
        heading: 'Ceiling ring alignment',
        required: [/Wind Tunnel/i, /Generator 4/i, /smoking stone balls/i],
      },
      {
        route: '/maps/origins/lightning-staff',
        heading: 'Piano code chart',
        required: [/Purple Record/i, /Crystal tunnel/i, /Generator 5/i],
      },
    ];

    for (const guide of originsStaffGuides) {
      await page.goto(`${base}${guide.route}`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: guide.heading, exact: true, level: 2 }).waitFor();
      const guideText = await page.locator('.origins-route-content').innerText();
      for (const requiredText of guide.required) {
        assert.match(guideText, requiredText, `${guide.route} is missing ${requiredText}`);
      }
      await assertImagesLoaded(page, guide.route, '.origins-route-content img');
      await assertNoHorizontalOverflow(page, guide.route);
    }

    // Mob of the Dead should retain its own guide navigation rather than
    // silently regressing while other map-specific shells evolve.
    await page.goto(`${base}/maps/mob-of-the-dead`, { waitUntil: 'networkidle' });
    const mobLinks = page.locator('a[href^="/maps/mob-of-the-dead/"]');
    assert((await mobLinks.count()) > 0, 'Mob of the Dead exposes at least one guide navigation link');
    const mobTarget = await mobLinks.first().getAttribute('href');
    assert(mobTarget, 'Mob of the Dead guide link has a destination');
    await mobLinks.first().click();
    await page.waitForLoadState('networkidle');
    assert.equal(new URL(page.url()).pathname, mobTarget, 'Mob of the Dead guide navigation reaches its intended route');

    await page.goto(`${base}/maps/revelations/apothicon-upgrade`, { waitUntil: 'networkidle' });
    await page.getByRole('group', { name: 'Apothicon upgrade locations' }).getByRole('button', { name: /Der Eisendrache/ }).click();
    const clipCard = page.locator('.rev-video');
    await clipCard.getByRole('button', { name: /Play .* from 2:14 to 2:21/ }).waitFor();
    assert.equal(await clipCard.getByRole('link').count(), 0, 'selected clip plays inside its card');
    assert.equal(await page.context().pages().length, 1, 'choosing a segment keeps this guide open');

    // Gorod's valve solver is a gameplay-critical interactive tool. Keep its
    // randomized-puzzle flow covered at both mobile and desktop widths.
    await page.goto(`${base}/maps/gorod-krovi/valves`, { waitUntil: 'networkidle' });
    const selects = page.locator('.gorod-valve-fields select');
    await selects.first().waitFor();
    assert.equal(await selects.count(), 2, 'valve solver exposes both required inputs');
    await selects.nth(0).selectOption({ label: 'Armory' });
    await selects.nth(1).selectOption({ label: 'Department Store' });
    const solution = page.getByRole('region', { name: 'Valve settings' });
    await solution.waitFor();
    assert.equal(await solution.locator('.gorod-valve-setting').count(), 5, 'all five solved settings are visible');
    assert((await page.locator('.gorod-valve-setting').count()) > 0, 'known valve route renders stored settings');
    await page.getByRole('button', { name: 'Reset' }).click();
    await solution.getByText('Find the green light and the whistling cylinder.', { exact: true }).waitFor();
    assert.equal(await solution.locator('.gorod-valve-setting').count(), 0, 'Reset clears the solved settings');
    assert.equal(await selects.nth(0).inputValue(), '');
    assert.equal(await selects.nth(1).inputValue(), '');

    results.push({ width, interactions: 'map search, empty state, Side Easter Egg layout/navigation, Origins staff guide content/images/overflow and navigation, Mob guide navigation, in-card clip boundaries, Gorod valve solver solution/reset', passed: true });
    await context.close();
  }

  // Short landscape phones (844×390): chrome scrolls away so guide content reaches the first screen.
  {
    const context = await browser.newContext({ viewport: { width: 844, height: 390 } });
    const page = await context.newPage();
    const pinned = () => page.evaluate(() => [...document.querySelectorAll('.hub-header, .map-module header')]
      .filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position))
      .map((el) => el.className));
    for (const route of routes) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      assert.deepEqual(await pinned(), [], `${route} pins a header at 844×390`);
    }
    await page.goto(base, { waitUntil: 'networkidle' });
    const headline = await page.locator('h1').boundingBox();
    assert(headline && headline.y + headline.height <= 390, `Home headline ends at ${Math.round(headline.y + headline.height)}px, below the 390px landscape viewport`);
    await page.goto(`${base}/side-easter-eggs/kino`, { waitUntil: 'networkidle' });
    const kinoStep = await page.locator('#reels h2').boundingBox();
    assert(kinoStep && kinoStep.y + kinoStep.height <= 390, `Kino's first step title ends at ${Math.round(kinoStep ? kinoStep.y + kinoStep.height : NaN)}px; it must be fully on the 390px landscape screen`);
    results.push({ width: 844, height: 390, check: 'no pinned headers; Home headline and Kino first step in the first screen', passed: true });

    // With the hub bar scrolled away, sticky panels must not keep an empty band where it used to be.
    await page.goto(`${base}/maps/revelations/apothicon-upgrade`, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, 700));
    await settled(page);
    const stickyTops = await page.evaluate(() => [...document.querySelectorAll('main *')]
      .filter((el) => getComputedStyle(el).position === 'sticky' && el.getBoundingClientRect().height > 0)
      .map((el) => ({ el: el.className, top: Math.round(el.getBoundingClientRect().top), cssTop: getComputedStyle(el).top })));
    for (const item of stickyTops) assert(parseFloat(item.cssTop) <= 20, `${item.el} sticks ${item.cssTop} from the top at 844×390, leaving an empty band where the hub bar was`);
    results.push({ width: 844, height: 390, check: 'sticky panels sit at the top once the hub bar scrolls away', passed: true });

    // Measured, not asserted until each map's own redesign: where the first step title starts.
    for (const route of routes.filter((item) => item.startsWith('/maps/'))) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const first = await page.locator('li.guide-seq__step h3, li.flat-guide__step h2, li.run-step h3, .rev-current-step h3').first().boundingBox({ timeout: 15000 }).catch(() => null);
      results.push({ width: 844, height: 390, route, metric: 'first step title top (px)', value: first ? Math.round(first.y) : null, passed: true });
    }
    await context.close();
  }
} finally {
  await browser.close();
}
await saveReport('browser', results);
const failed = results.filter(r => !r.passed);
console.log(`${results.length - failed.length}/${results.length} browser route checks passed.`);
for (const f of failed) console.error(`${f.width}px ${f.route}: ${f.error}`);
if (failed.length) process.exitCode = 1;
