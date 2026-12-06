import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
import { chromium } from 'playwright';
import { visibleTitle } from './smoke-helpers.mjs';
import assert from 'node:assert/strict';
import { mainSteps } from './smoke-contract.mjs';
import fs from 'node:fs/promises';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const reportUrl = new URL('./artifacts/browser-smoke.json', new URL('../', import.meta.url));
import { VIEWPORTS } from './smoke-viewports.mjs';
const results = [];
const GUIDE = '/maps/mob-of-the-dead';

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

// The three specialist tabs (Bryen 2026-11-17: no Step details; the how-to lives here). Counts and timers
// were checked against the Black Ops II scripts (see maps/mob-of-the-dead/src/data/stepDetails.js).
const guides = [
  {
    route: `${GUIDE}/plane`,
    heading: 'Plane and bridge trips',
    required: [/Control Valve/i, /Infirmary/i, /Citadel Tunnels/i, /survive 30 seconds/i, /within 60 seconds/i, /60 seconds after the crash/i],
  },
  {
    route: `${GUIDE}/retriever-skulls`,
    heading: /Hell.s Retriever, skulls and spoon/,
    required: [/Kill six zombies next to each head/i, /Broadway Cell Block/i, /Citadel Tunnels/i, /third wooden pier pillar/i, /Free Blundergat/i, /Cafeteria/i],
  },
  {
    route: `${GUIDE}/ending`,
    heading: 'Codes and the ending',
    required: [/\b101\b/, /\b386\b/, /\b872\b/, /\b481\b/, /any order/i, /Walkway, Warden.s Office ↔ Cafeteria/i, /No fuel/i, /2,000 health per opponent/i],
  },
];

// Old addresses (1.0 tabs, the removed Step details tab) still land on the fact's new home.
const redirects = [
  [`${GUIDE}/spoon`, `${GUIDE}/retriever-skulls`, ''],
  [`${GUIDE}/codes`, `${GUIDE}/ending`, ''],
  [`${GUIDE}/final-step`, `${GUIDE}/ending`, ''],
  [`${GUIDE}/step-details#step-9`, GUIDE, '#codes'],
];

const browser = await chromium.launch({ headless: true });
try {
  for (const { width, height } of VIEWPORTS) {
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
      const text = await page.locator('.mob-tab-page').innerText();
      for (const required of guide.required) assert.match(text, required, `${guide.route} is missing ${required}`);
      assert.doesNotMatch(text, /Step details/i, `${guide.route} still mentions Step details`);
      await assertImagesLoaded(page, guide.route);
      await assertBackgroundLoaded(page, guide.route);
      await assertNoHorizontalOverflow(page, guide.route);
      results.push({ width, route: guide.route, passed: true });
    }

    // The Ending tab shows the four prisoner numbers as one readable row, no clicks.
    const numbers = await page.locator('.mob-codes li').allInnerTexts();
    assert.deepEqual(numbers.map(number => number.trim()), ['101', '386', '872', '481'], 'Ending tab lists the four prisoner numbers');

    // The guide is one sequence: 12 steps in order, the codes readable on the main guide itself.
    errors.length = 0;
    await page.goto(`${base}${GUIDE}`, { waitUntil: 'networkidle' });
    await mainSteps(page).first().waitFor();
    assert.equal(await mainSteps(page).count(), 12, 'Mob guide should list 12 steps');
    assert.equal(await visibleTitle(page.locator('#codes :is(h2, h3)')), 'Afterlife codes');
    const codesLine = await page.locator('#codes').innerText();
    for (const code of ['101', '386', '872', '481']) assert.match(codesLine, new RegExp(`\\b${code}\\b`), `Afterlife codes step shows ${code}`);
    assert.equal(await page.locator('main').getByText(/Step details/i).count(), 0, 'Mob main guide has no Step details links');
    assert.equal(errors.length, 0, `Mob guide page errors: ${errors.join('; ')}`);
    await assertNoHorizontalOverflow(page, GUIDE);
    results.push({ width, route: `${GUIDE} (step sequence)`, passed: true });

    for (const [from, to, hash] of redirects) {
      errors.length = 0;
      await page.goto(`${base}${from}`, { waitUntil: 'networkidle' });
      await page.waitForURL((url) => url.pathname === to);
      assert.equal(errors.length, 0, `${from} page errors: ${errors.join('; ')}`);
      assert.equal(new URL(page.url()).hash, hash, `${from} should land on ${to}${hash}`);
      results.push({ width, route: `${from} → ${to}${hash}`, passed: true });
    }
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
await fs.mkdir(new URL('./artifacts/', new URL('../', import.meta.url)), { recursive: true });
await fs.writeFile(reportUrl, JSON.stringify([...existing, ...results], null, 2));
console.log(`${results.length}/${results.length} Mob browser health checks passed.`);
