/*
 * One guide page, however its address is written. The router opens /maps/Origins and #step%2D2 like /maps/origins and
 * #step-2, so the guide behind them has to be the same too: same address in the bar, same title, same page, and the
 * same place behind Home's Resume link. Every odd address is compared with its plain twin, each in a fresh browser
 * profile, because the guides remember the last step. Every check runs even when an earlier one fails.
 */
import './smoke-ready.mjs';
import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { chromium } from 'playwright';
import { VIEWPORTS } from './smoke-viewports.mjs';
import { settled } from './smoke-helpers.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const { width, height } = VIEWPORTS.find(({ name }) => name === 'desktop');
const maps = base + '/maps/';

// [odd address, plain twin, the fallback page it must not show]
const twins = [
  ['Origins?game=Black%20Ops%202', 'origins?game=Black%20Ops%202', 'origins'],
  ['Origins/IceStaff#%6Dap', 'origins/ice-staff#map', 'origins/ice-staff'],
  ['revelations#%6Beeper', 'revelations#keeper', 'revelations'],
  ['revelations/step-details#step%2D2', 'revelations/step-details#step-2', 'revelations/step-details'],
  ['revelations/egg-locations#bone%2Dspots', 'revelations/egg-locations#bone-spots', 'revelations/egg-locations'],
  ['shadows-of-evil#%73word', 'shadows-of-evil#sword', 'shadows-of-evil'],
  ['shadows-of-evil/SPEED-RUN?split=3', 'shadows-of-evil/speed-run?split=3', 'shadows-of-evil/speed-run'],
  ['der-eisendrache#keeper%2Dboss', 'der-eisendrache#keeper-boss', 'der-eisendrache'],
  ['Der-Eisendrache/Step-Details#step%2D4', 'der-eisendrache/step-details#step-4', 'der-eisendrache/step-details'],
  ['der-eisendrache/bows/base#bow%2Dchurch', 'der-eisendrache/bows/base#bow-church', 'der-eisendrache/bows/base'],
  ['der-eisendrache/wisps#second%2Dlab%2Dvisit', 'der-eisendrache/wisps#second-lab-visit', 'der-eisendrache/wisps'],
  ['gorod-krovi/boss#nikolai%2Dphase', 'gorod-krovi/boss#nikolai-phase', 'gorod-krovi/boss'],
  ['mob-of-the-dead/ending#%66light', 'mob-of-the-dead/ending#flight', 'mob-of-the-dead/ending'],
  ['%7Aetsubou-no-shima/Buildables#plant%2Dcycles', 'zetsubou-no-shima/buildables#plant-cycles', 'zetsubou-no-shima/buildables'],
];

const browser = await chromium.launch({ headless: true });
const failures = [];
let passed = 0;

async function check(name, run) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  try {
    await run(await context.newPage());
    passed += 1;
  } catch (error) {
    failures.push(`${name}: ${error.message.split('\n')[0]}`);
  } finally {
    await context.close();
  }
}

// What the reader gets: the address after any redirect, the tab title, the page and whether it sits in a guide's frame.
// The app saves each guide it shows. An old staff link passes through two guides, so a slow machine is read only once the
// saved guide is the one in the address bar. An address that never gets there is read as it is, and the comparison says
// what is wrong with it.
async function open(page, address) {
  await page.goto(maps + address, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => {
    const saved = JSON.parse(localStorage.getItem('zh-last-guide-location'));
    return saved?.split(/[?#]/)[0] === location.pathname;
  }, null, { timeout: 10_000 }).catch(() => {});
  await settled(page);
  return page.evaluate(() => ({
    address: location.pathname + location.search + location.hash,
    title: document.title,
    frame: document.querySelector('#zh-main > div').className,
    footers: document.querySelectorAll('footer').length,
    open: [...document.querySelectorAll('#zh-main [aria-current], #zh-main [aria-selected="true"], #zh-main details[open]')]
      .map((element) => element.textContent.trim().slice(0, 60)),
    text: document.querySelector('#zh-main').innerText,
  }));
}

async function resumeAddress(page) {
  await page.getByRole('navigation').getByRole('link', { name: 'Home', exact: true }).first().click();
  await page.waitForURL(base + '/');
  // The address changes before Home replaces the guide on screen. Resume is drawn together with this link, or not at all.
  await page.locator('[data-home-entry="hero-catalog"]').waitFor();
  const link = page.locator('.home-resume');
  return (await link.count()) ? link.getAttribute('href') : null;
}

async function fresh(address, read) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    return await read(page, await open(page, address));
  } finally {
    await context.close();
  }
}

try {
  for (const [odd, plain, fallback] of twins) {
    await check('/maps/' + odd, async (page) => {
      const want = await fresh(plain, async (twin, seen) => ({ seen, resume: await resumeAddress(twin) }));
      const other = await fresh(fallback, async (_, seen) => seen);
      assert.notDeepEqual(want.seen, other, 'setup: the plain address shows nothing of its own');
      const seen = await open(page, odd);
      const wrong = Object.keys(want.seen).filter((part) => !isDeepStrictEqual(seen[part], want.seen[part]));
      assert.ok(want.resume, 'setup: the plain address leaves nothing to resume');
      if (await resumeAddress(page) !== want.resume) wrong.push('Resume');
      assert.equal(wrong.length, 0, `${wrong.join(', ')} not as on /maps/${plain}`);
    });
  }

  await check('an encoded step typed over an open guide', async (page) => {
    await open(page, 'revelations#keeper');
    await page.evaluate(() => { location.hash = '#step-nowhere'; });
    await page.evaluate(() => { location.hash = '#%6Beeper'; });
    await page.waitForFunction(() => location.hash === '#keeper', null, { timeout: 5000 });
    await page.locator('.rev-current-step[id="keeper"]').waitFor({ timeout: 5000 });
  });

  await check('a broken fragment opens the guide and stays as typed', async (page) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const seen = await open(page, 'revelations#%E0%A4%A');
    assert.equal(seen.address, '/maps/revelations#%E0%A4%A');
    assert.equal(await page.locator('.rev-current-step').count(), 1);
    assert.deepEqual(errors, []);
  });

  await check('Back leaves an odd address in one press', async (page) => {
    await page.goto(base + '/allmaps', { waitUntil: 'networkidle' });
    await open(page, 'Revelations#%6Beeper');
    await page.goBack({ waitUntil: 'networkidle' });
    assert.equal(new URL(page.url()).pathname, '/allmaps');
  });
} finally {
  await browser.close();
}
for (const failure of failures) console.log('FAIL ' + failure);
console.log(`${passed} of ${passed + failures.length} guide address checks passed`);
process.exit(failures.length ? 1 : 0);
