import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { settled, stepDetails, saveReport } from './smoke-helpers.mjs';
import assert from 'node:assert/strict';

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
  const broken = await page.locator('.mob-module img').evaluateAll(async images => {
    await Promise.all(images.map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); }));
    return images.filter(image => !image.complete || image.naturalWidth === 0)
      .map(image => image.getAttribute('src') || 'unnamed image');
  });
  assert.deepEqual(broken, [], `${route} has broken images: ${broken.join(', ')}`);
};

const assertBackgroundLoaded = async (page, route) => {
  const background = await page.locator('.mob-module .bg-blur').evaluate(element => getComputedStyle(element).backgroundImage);
  const match = background.match(/url\(["']?(.+?)["']?\)/);
  assert(match?.[1], `${route} has no Mob background image URL`);
  const loaded = await page.evaluate(src => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = src;
  }), match[1]);
  assert(loaded, `${route} failed to load Mob background image`);
};

const guides = [
  {
    route: '/maps/mob-of-the-dead/plane',
    heading: 'Plane + Bridge Trips',
    required: [/Control Valve/i, /Infirmary/i, /Citadel Tunnels/i],
  },
  {
    route: '/maps/mob-of-the-dead/retriever-skulls',
    heading: "Hell's Retriever + Skulls + Spoons",
    required: [/Broadway Cell Block/i, /Citadel Tunnels/i, /third wooden pier pillar/i, /Cafeteria/i],
  },
  {
    route: '/maps/mob-of-the-dead/codes',
    heading: 'Afterlife Codes + Audio Trail',
    required: [/101/, /386/, /872/, /481/, /walkway between the Warden's Office and Cafeteria/i],
  },
  {
    route: '/maps/mob-of-the-dead/final-step',
    heading: 'Final Afterlife Flight',
    required: [/does not need fuel/i, /Weasel/i],
  },
];

const browser = await chromium.launch({ headless: true });
try {
  for (const { name: viewportName, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    for (const guide of guides) {
      errors.length = 0;
      const response = await page.goto(`${base}${guide.route}`, { waitUntil: 'networkidle' });
      assert(response?.ok(), `${guide.route} returned ${response?.status()}`);
      assert.equal(errors.length, 0, `${guide.route} page errors: ${errors.join('; ')}`);
      await page.getByRole('heading', { name: guide.heading, level: 2 }).waitFor();
      const text = await page.locator('.mob-section-page').innerText();
      if (guide.route.endsWith('/plane')) {
        const parts = page.locator('#plane .mob-flight-check');
        const locations = ['Showers / laundry', 'Citadel Tunnels', 'Docks', "Warden's Office", 'Infirmary'];
        assert.deepEqual(await parts.locator('.mob-part-location').allTextContents(), locations);
        const uniforms = parts.getByRole('checkbox', { name: /Uniforms/ });
        await uniforms.check();
        await page.reload({ waitUntil: 'networkidle' });
        assert(await uniforms.isChecked(), 'Icarus checklist persists on reload');
        const second = page.locator('#trip-2').getByRole('checkbox', { name: 'Docks gate' });
        await second.check();
        assert(!(await page.locator('#trip-3').getByRole('checkbox', { name: 'Docks gate' }).isChecked()), 'Each flight tracks its own fuel');
      }
      for (const required of guide.required) assert.match(text, required, `${guide.route} is missing ${required}`);
      await assertImagesLoaded(page, guide.route);
      await assertBackgroundLoaded(page, guide.route);
      await assertNoHorizontalOverflow(page, guide.route);
      results.push({ width, route: guide.route, passed: true });
    }

    // Codes, Final step and Step details are pages of the main quest: its tab stays lit, so no page lacks one.
    for (const sub of ['codes', 'final-step', 'step-details']) {
      await page.goto(`${base}/maps/mob-of-the-dead/${sub}`, { waitUntil: 'domcontentloaded' });
      const lit = page.locator('.mob-nav__rail a[aria-current]');
      await lit.waitFor();
      assert.deepEqual(await lit.allTextContents(), ['Main guide'], `/${sub} lights the Main guide tab`);
      assert.equal(await lit.getAttribute('aria-current'), 'true', `/${sub} is not announced as the Main guide page itself`);
    }

    errors.length = 0;
    await page.goto(`${base}/maps/mob-of-the-dead`, { waitUntil: 'networkidle' });
    const nav = page.getByRole('navigation', { name: 'Mob of the Dead guide navigation' });
    assert.deepEqual(await nav.getByRole('link').allTextContents(), ['Main guide', 'Icarus plane', 'Hell’s Retriever']);
    const route = '/maps/mob-of-the-dead';
    const ids = ['key', 'plane', 'trip-1', 'retriever', 'trip-2', 'skulls', 'spoon', 'trip-3', 'codes', 'audio', 'flight', 'showdown'];
    const stage = page.locator('.mob-stage');
    const stops = stage.getByRole('navigation', { name: 'Quest steps' }).getByRole('link');
    const back = stage.getByRole('link', { name: 'Back', exact: true });
    const next = stage.getByRole('link', { name: /^Next: / });
    const paintings = new Set();
    const atStep = async id => {
      await page.waitForURL(base + route + '#' + id);
      await page.waitForFunction(target => document.activeElement.id === target, id);
      await stage.locator('#' + id).waitFor();
    };
    assert.deepEqual(await stops.evaluateAll(links => links.map(link => link.hash.slice(1))), ids);
    for (const [i, id] of ids.entries()) {
      if (i > 0) {
        await next.click();
        await atStep(id);
      }
      await settled(page);
      const step = stage.locator('.mob-stage__step');
      assert.equal(await step.count(), 1);
      assert.equal(await step.getAttribute('id'), id);
      assert.equal(await stops.nth(i).getAttribute('aria-current'), 'step');
      assert.equal(await back.count(), Number(i > 0));
      assert.equal(await next.count(), Number(i < ids.length - 1));
      assert.equal(await step.locator('input, select, details, dialog, fieldset, img, [data-step-link]').count(), 0);
      assert.equal(await step.locator('.zh-complete').count(), Number(id === 'showdown'));
      const here = stage.locator('img[data-at="here"]');
      assert.equal(await here.count(), 1, id + ' needs its stage painting');
      paintings.add(await here.evaluate(async image => { await image.decode(); return image.currentSrc; }));
      const layout = await step.evaluate(async section => {
        await Promise.all(section.getAnimations().map(animation => animation.finished));
        const controls = document.querySelector('.mob-stage__go').getBoundingClientRect();
        const words = [...section.children].map(child => child.getBoundingClientRect());
        return {
          top: Math.min(...words.map(rect => rect.top)),
          bottom: Math.max(...words.map(rect => rect.bottom)),
          bar: controls.top,
          clipped: words.some(rect => rect.left < -1 || rect.right > innerWidth + 1),
        };
      });
      assert(!layout.clipped && layout.bottom <= layout.bar + 1, `${width}×${height} #${id}: words clear Back/Next ${JSON.stringify(layout)}`);
      if (i === 0) assert(layout.top >= 0 && layout.bottom <= height, 'Cold view includes the full key instruction');
      await assertNoHorizontalOverflow(page, route + '#' + id);
    }
    assert.equal(paintings.size, ids.length, 'each step has its own painting');
    await stage.getByRole('button', { name: 'I completed this Easter Egg' }).click();
    await stage.getByRole('link', { name: 'View achievement' }).waitFor();
    await back.click();
    await atStep('flight');
    await page.keyboard.press('ArrowLeft');
    await atStep('audio');
    await page.keyboard.press('ArrowRight');
    await atStep('flight');
    await stops.nth(5).click();
    await atStep('skulls');
    await page.goto(base);
    await page.locator('[data-home-entry="resume"]').click();
    await atStep('skulls');
    await nav.getByRole('link', { name: 'Hell’s Retriever' }).click();
    await page.locator('[data-back-to-step="skulls"]').click();
    await atStep('skulls');
    await nav.getByRole('link', { name: 'Icarus plane' }).click();
    await nav.getByRole('link', { name: 'Main guide' }).click();
    await atStep('skulls');

    await page.goto(base + route + '/codes?from=codes#codes');
    await page.getByRole('checkbox', { name: 'Code 101 accepted' }).check();
    await page.locator('[data-back-to-step="codes"]').click();
    await atStep('codes');
    assert.match(await stage.locator('#codes').innerText(), /101.*386.*872.*481/);
    for (const [address, id] of [['?crossing=3', 'skulls'], ['?ref=codes', 'codes'], ['#trip-3', 'trip-3']]) {
      await page.goto(base + route + address);
      await atStep(id);
    }
    const codesText = await (await stepDetails(page, base, '/maps/mob-of-the-dead', 'codes')).innerText();
    for (const code of ['101', '386', '872', '481']) assert.match(codesText, new RegExp(`\\b${code}\\b`), `Afterlife codes step shows ${code}`);
    assert.match(await (await stepDetails(page, base, '/maps/mob-of-the-dead', 'audio')).innerText(), /walkway, Warden.s Office ↔ Cafeteria/i);
    await page.goto(`${base}/maps/mob-of-the-dead`, { waitUntil: 'networkidle' });
    assert.equal(errors.length, 0, `Mob guide page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, '/maps/mob-of-the-dead');
    results.push({ width, route: '/maps/mob-of-the-dead (step sequence)', passed: true });

    errors.length = 0;
    await page.goto(`${base}/maps/mob-of-the-dead/spoon`, { waitUntil: 'networkidle' });
    await page.waitForURL('**/maps/mob-of-the-dead/retriever-skulls#spoon');
    // The old spoon link lands on the spoon section, not just the page that holds it.
    await settled(page);
    const spoon = await page.locator('#spoon').evaluate(section => ({ top: Math.round(section.getBoundingClientRect().top),
      focused: section === document.activeElement, pageEnd: window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1 }));
    assert(spoon.focused && spoon.top >= 0 && (spoon.top < height / 2 || (spoon.pageEnd && spoon.top < height)),
      `legacy Mob spoon link lands on the spoon (${JSON.stringify(spoon)})`);
    assert.equal(errors.length, 0, `legacy Mob spoon route page errors: ${errors.join('; ')}`);
    assert.equal(new URL(page.url()).pathname, '/maps/mob-of-the-dead/retriever-skulls');
    results.push({ width, route: '/maps/mob-of-the-dead/spoon → /retriever-skulls#spoon', passed: true });
    await context.close();
  }
} finally {
  await browser.close();
}

await saveReport('mob', results);
console.log(`${results.length}/${results.length} Mob browser health checks passed.`);
