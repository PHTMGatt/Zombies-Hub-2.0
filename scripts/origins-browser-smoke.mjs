import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
/*
 * Origins, pure OG (Bryen 2026-11-23 "go pure og"): the OG Origins-Guide header with its five tabs, the OG Main
 * Steps / Tips page and the four OG staff pages, at every smoke viewport. Speed Run is hub-only and kept, as its own separate
 * guide (Bryen 2026-11-29): no Origins header, tabs, robot art or footer there.
 */
import assert from 'node:assert/strict';
import { guideTabs, mainSteps } from './smoke-contract.mjs';
import { chromium } from 'playwright';
import { VIEWPORTS } from './smoke-viewports.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const ROUTES = [
  ['/maps/origins', 'Main Guide'],
  ['/maps/origins/ice-staff', 'Ice Staff'],
  ['/maps/origins/fire-staff', 'Fire Staff'],
  ['/maps/origins/wind-staff', 'Wind Staff'],
  ['/maps/origins/lightning-staff', 'Lightning Staff'],
];
const TABS = ['Main Guide', 'Ice Staff', 'Fire Staff', 'Wind Staff', 'Lightning Staff'];
// The nine Main Steps in order, each with its action or actions (eleven in all; two steps hold two each).
// 2026-12-03 Guide Writing Standard (Bryen): Rain Fire names the seal, Fist of Iron 20 kills, Freedom the blue rock (CoD Wiki, ee/origins.md);
// 8 Panzers and Raise Hell's staffs + 100 Crazy Place kills settled from the game scripts (zm_tomb_ee_main_step_4 / _step_7, BO2 and BO3).
const MAIN_STEPS = [
  ['Craft All Staffs', '(Ice, Fire, Wind, Lightning)'],
  ['Secure the Keys:', 'Upgrade all staffs'],
  ['Ascend from Darkness:', 'Place staffs inside robots: Lightning to spawn (Thor), Wind to Middle (Odin), Ice to Church (Freya)'],
  ['Rain Fire:', 'Obtain Air Strike Monkeys.', 'Enter accessible robot, press red button, then throw air-strike on the seal behind Gen5'],
  ['Unleash the Horde:', 'Obtain Maxis Drone and throw it into the hole.', 'Kill 8 Panzer Soldiers (up to 4 at once)'],
  ['Skewer the Winged Beast:', 'In Zombie Blood, shoot down the plane, then kill its pilot (clockwise runner)'],
  ['Wield a Fist of Iron:', 'Punch 20 white-arm zombies under Pack-a-Punch until rock drops'],
  ['Raise Hell:', 'All 4 upgraded staffs on pedestals, then 100 Crazy Place kills (achievement)'],
  ['Freedom:', 'For the cutscene, throw Maxis into the sky in Agartha, then hold use on the blue rock'],
];
const results = [];

const assertNoHorizontalOverflow = async (page, label) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
  assert(scrollWidth <= clientWidth + 1, `${label} overflows horizontally (${scrollWidth} > ${clientWidth})`);
};

// Where a pinned panel sits once the page has scrolled, against the bottom of what is pinned over it
// (the hub bar, plus the Origins tab row on wide screens).
const pinnedPanel = (page, selector) => page.evaluate((sel) => {
  const pinned = Math.max(0, ...[...document.querySelectorAll('.hub-header, .origins-plates')].map((el) => el.getBoundingClientRect().bottom).filter((bottom) => bottom > 0));
  const panel = document.querySelector(sel);
  const box = panel.getBoundingClientRect();
  const heading = panel.querySelector('h2, h3').getBoundingClientRect();
  return { pinned, top: box.top, bottom: box.bottom, heading: heading.top, sticky: getComputedStyle(panel).position === 'sticky', inner: panel.scrollHeight - panel.clientHeight };
}, selector);

// The real tap height through a control's centre: elementFromPoint walked up and down until something else is on top,
// so an invisible ::before band counts and a neighbour's overflowing letters do not.
const tapHeight = async (locator) => {
  await locator.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  return locator.evaluate((el) => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => {
    const box = el.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const own = (at) => { const hit = document.elementFromPoint(x, at); return !!hit && (hit === el || el.contains(hit)); };
    let up = 0;
    while (up < 200 && own(y - up - 1)) up += 1;
    let down = 0;
    while (down < 200 && own(y + down + 1)) down += 1;
    resolve(own(y) ? up + down + 1 : 0);
  }))));
};

// Waits until the page has stopped scrolling (the hub sets smooth scrolling unless motion is reduced).
const settle = (page) => page.evaluate(() => new Promise((resolve) => {
  let last = -1;
  let still = 0;
  const tick = () => {
    still = window.scrollY === last ? still + 1 : 0;
    last = window.scrollY;
    if (still >= 6) resolve();
    else requestAnimationFrame(tick);
  };
  tick();
}));

const browser = await chromium.launch({ headless: true });
try {
  for (const { name, width, height } of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    // ---- Hard load with a late web font: the header must not wrap in the fallback face and then jump up ----
    const cold = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
    const first = await cold.newPage();
    await first.route(/rajdhani.*\.woff2?$/, async (request) => { await new Promise((done) => setTimeout(done, 300)); await request.continue(); });
    await first.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => list.getEntries().forEach((entry) => { if (!entry.hadRecentInput) window.__cls += entry.value; })).observe({ type: 'layout-shift', buffered: true });
    });
    await first.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    await first.locator('.site-header').waitFor();
    await first.waitForTimeout(500);
    const cls = await first.evaluate(() => window.__cls);
    assert(cls < 0.1, `${name}: Origins hard load shifts the layout (CLS ${cls.toFixed(3)})`);
    results.push(`${name}: hard load with a late font, CLS ${cls.toFixed(3)}`);
    await cold.close();

    // ---- Shell: the OG header and five tabs over the robot, on every OG route ----
    for (const [route, current] of ROUTES) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const tabs = await guideTabs(page).evaluateAll((links) => links.map((link) => ({ label: link.textContent.trim(), current: link.getAttribute('aria-current') })));
      assert.deepEqual(tabs.map((tab) => tab.label), TABS, `${route}: Origins nav items in order`);
      assert.deepEqual(tabs.filter((tab) => tab.current === 'page').map((tab) => tab.label), [current], `${route}: the current nav item is marked`);
      assert.equal(await page.getByRole('navigation', { name: 'Origins guide navigation' }).count(), 1, `${route}: the Origins guide keeps its nav`);
      assert.equal(await page.locator('.speedrun-guide').count(), 0, `${route}: the Origins guide is not styled as Speed Run`);
      assert.equal(await page.locator('.origins-module .revive-header-icon').count(), 2, `${route}: a Revive icon each side of the title`);
      const robot = await page.evaluate(() => [...document.querySelectorAll('.origins-module, .origins-module *')].some((el) => /Robot/.test(getComputedStyle(el).backgroundImage)));
      assert(robot, `${route}: the robot artwork is the page background`);
      const broken = await page.locator('.origins-module img').evaluateAll((imgs) => imgs.filter((img) => !(img.complete && img.naturalWidth > 0)).map((img) => img.src));
      assert.deepEqual(broken, [], `${route}: every image loads`);
      assert.equal(await page.locator('main a[href*="step-details"]').count(), 0, `${route}: no Step details link`);
      await assertNoHorizontalOverflow(page, `${route} at ${name}`);
    }
    await page.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
    assert.equal(await mainSteps(page).count(), 9, 'the OG Main Steps list has 9 steps');
    const steps = await mainSteps(page).evaluateAll((items) => items.map((item) => ({
      name: item.querySelector('strong')?.textContent.trim(),
      text: item.textContent.replace(/\s+/g, ' ').trim(),
    })));
    assert.deepEqual(steps.map((step) => step.name), MAIN_STEPS.map(([stepName]) => stepName), 'Main Steps names are in order');
    for (const [index, [stepName, ...actions]] of MAIN_STEPS.entries()) {
      for (const action of actions) assert(steps[index].text.includes(action), `${stepName} keeps the action "${action}"`);
    }
    assert.equal(await page.locator('main audio').count(), 2, 'the OG main guide keeps both audio players');
    const kronorium = await tapHeight(page.locator('.main-guide .credits a'));
    assert(kronorium >= 44, `${name}: the Kronorium link is a 44px tap target (${kronorium}px)`);
    for (const old of ['og', 'step-details']) {
      await page.goto(`${base}/maps/origins/${old}`, { waitUntil: 'networkidle' });
      assert.equal(new URL(page.url()).pathname, '/maps/origins', `/${old} redirects to the main guide`);
    }
    results.push(`${name}: OG header, five tabs with the current one marked, robot background, images, no overflow`);

    // ---- Speed Run: its own guide, with ways to Side Easter Eggs and the Origins Main Guide ----
    // Setting all 7 switches on the Lightning Staff page unlocks Speed Run, and it stays open after a reload.
    await page.goto(`${base}/maps/origins/lightning-staff`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.switch-board__map').count(), 0, 'the switch map is only on Speed Run');
    assert.equal(await page.locator('.lightning-switches__unlocked').count(), 0, 'no Speed Run link before the switches are set');
    const dials = page.locator('.lightning-switch');
    assert.equal(await dials.count(), 7, 'the Lightning Staff page has seven switches');
    // The switches start where the game starts them (zm_tomb_quest_elec.gsc, the same in BO2 and BO3), so none is set
    // and each needs exactly the game's presses. Reset goes back to those starts.
    const PRESSES = [['Spawn', 2], ['Gen 2', 3], ['Gen 4', 2], ['Gen 5', 3], ['Excavation', 3], ['Downstairs Church', 2], ['Upstairs Church', 1]];
    assert.equal(await page.locator('.lightning-switch.is-set').count(), 0, 'no switch is set where the game starts them');
    await dials.first().click();
    await page.getByRole('button', { name: 'Reset' }).click();
    for (const [index, [label, presses]] of PRESSES.entries()) {
      const dial = dials.nth(index);
      assert.equal((await dial.getAttribute('aria-label')).split(':')[0], label, `switch ${index + 1} is ${label}`);
      for (let tap = 1; tap <= presses; tap += 1) {
        await dial.click();
        assert.equal((await dial.getAttribute('class')).includes('is-set'), tap === presses, `${label} is set after exactly ${presses} presses (press ${tap})`);
      }
    }
    await page.locator('.lightning-switches__unlocked').click();
    await page.locator('.speedrun-tabs').waitFor();
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('.speedrun-tabs').waitFor();
    // The switch strip is named for screen readers, and its demo link is a full tap target.
    await page.goto(`${base}/maps/origins/speed-run/lightning`, { waitUntil: 'networkidle' });
    assert.equal(await page.getByRole('group', { name: 'All seven switches at a glance' }).count(), 1, 'the switch strip is a named group');
    const glance = await page.getByRole('group', { name: 'All seven switches at a glance' }).locator('span').allTextContents();
    assert.deepEqual(glance.map((text) => text.replace(/\s+/g, ' ').trim()), ['Spawn ×2 →', 'Gen 2 ×3 ↑', 'Gen 5 ×3 ↑', 'Gen 4 ×2 ↓', 'Church Lower ×2 ←', 'Church Upper ×1 ↓', 'Excavation ×3 ↓'], 'the strip gives each switch its presses from the match start');
    assert((await page.locator('.speedrun-alt-foot a').boundingBox()).height >= 44, 'the hildaless demo link is a 44px target');
    for (const route of ['/maps/origins/speed-run/prep', '/maps/origins/speed-run/lightning', '/maps/origins/speed-run']) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      await page.locator('.speedrun-tabs').waitFor();
      assert.equal(await page.locator('.origins-module.speedrun-guide').count(), 1, `${route}: is the Speed Run guide`);
      assert.equal(await page.locator('.main-guide').count(), 0, `${route}: has no Origins Main Guide layout`);
      assert.equal(await page.getByRole('navigation', { name: 'Origins guide navigation' }).count(), 0, `${route}: has no Origins staff tabs`);
      assert.equal(await page.locator('.origins-module .site-header, .origins-module footer.footer').count(), 0, `${route}: has no Origins header or footer`);
      assert(!await page.evaluate(() => [...document.querySelectorAll('.origins-module, .origins-module *')].some((el) => /Robot/.test(getComputedStyle(el).backgroundImage))), `${route}: has no Origins robot artwork`);
      assert.equal(await page.locator('h1').count(), 1, `${route}: has exactly one h1`);
      assert.equal((await page.locator('.speedrun-head h1').textContent()).trim(), 'Origins Speed Run', `${route}: titles itself in the h1`);
      const back = page.locator('a.speedrun-back');
      assert.equal(await back.getAttribute('href'), '/side-easter-eggs', `${route}: top link leads to Side Easter Eggs`);
      assert.equal((await back.textContent()).trim(), '← Side Easter Eggs', `${route}: top link says where it goes`);
      const backTap = await tapHeight(back);
      assert(backTap >= 44, `${route}: top link is a 44px tap target (${backTap}px)`);
      const foot = page.locator('footer.speedrun-footer .speedrun-foot');
      assert.equal(await foot.getByRole('link', { name: 'Origins Main Guide' }).getAttribute('href'), '/maps/origins', `${route}: footer leads to the Origins Main Guide`);
      assert.equal(await foot.getByRole('link', { name: '← Back to Side Easter Eggs' }).getAttribute('href'), '/side-easter-eggs', `${route}: footer leads back to Side Easter Eggs`);
      for (const link of await foot.locator('a').all()) assert((await link.boundingBox()).height >= 44, `${route}: footer link is a 44px target`);
      assert.equal(await foot.getByRole('link', { name: 'Full speedrun video' }).count(), 1, `${route}: the footer keeps the full video link`);
      await assertNoHorizontalOverflow(page, `${route} at ${name}`);
    }
    // The route page's checkpoint list names its two columns; upright phones hide the names.
    const railHead = page.locator('.speedrun-rail__head');
    assert.equal(await railHead.count(), 1, 'the checkpoint list has one column heading row');
    assert.match(await railHead.textContent(), /Checkpoint\s*Video time/, 'the columns are Checkpoint and Video time');
    // Previous / Next move focus to the new checkpoint, so it is heard and focus never drops to the page when
    // the button turns disabled at either end; pressed from the bottom of a checkpoint, its title lands clear
    // of the pinned hub bar and tab row. A pick on the rail leaves focus on the rail.
    const speedPanel = page.locator('.speedrun-panel');
    const checkpoint = () => page.locator('.speedrun-panel__meta > span').textContent();
    for (let n = 2; n <= 8; n += 1) {
      const next = page.getByRole('button', { name: 'Next checkpoint' });
      const upcoming = await page.locator('.speedrun-checkpoint strong').nth(n - 1).textContent();
      assert.equal(await next.getAttribute('aria-label'), `Next checkpoint: ${upcoming}`, `Next names checkpoint ${n} as its destination`);
      await next.evaluate((el) => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
      await next.focus();
      await page.keyboard.press('Enter');
      await settle(page);
      assert.equal(await checkpoint(), `Checkpoint ${n} of 8`, `Next opens checkpoint ${n}`);
      const land = await page.evaluate(() => ({
        pinned: Math.max(0, ...[...document.querySelectorAll('.hub-header, .origins-top')]
          .filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position)).map((el) => el.getBoundingClientRect().bottom)),
        title: document.querySelector('.speedrun-panel h2').getBoundingClientRect().top,
        focused: document.activeElement?.classList.contains('speedrun-panel'),
      }));
      assert(land.focused, `Next to checkpoint ${n}: focus moves to the checkpoint`);
      assert(land.title >= land.pinned && land.title <= height - 40, `Next to checkpoint ${n}: its title is at ${Math.round(land.title)}px (pinned chrome ends at ${Math.round(land.pinned)}px)`);
    }
    assert(await page.getByRole('button', { name: 'Next checkpoint' }).isDisabled(), 'Next stops at the last checkpoint');
    assert.equal(await speedPanel.getAttribute('aria-labelledby'), await page.locator('.speedrun-panel h2').getAttribute('id'), 'the checkpoint is named by its title');
    await page.locator('.speedrun-checkpoint').nth(1).click();
    assert(await page.locator('.speedrun-checkpoint').nth(1).evaluate((el) => el === document.activeElement), 'a rail pick keeps focus on the rail');
    await page.getByRole('button', { name: 'Previous checkpoint' }).focus();
    await page.keyboard.press('Enter');
    await settle(page);
    assert.equal(await checkpoint(), 'Checkpoint 1 of 8', 'Previous opens checkpoint 1');
    assert(await speedPanel.evaluate((el) => el === document.activeElement), 'Previous to the first checkpoint keeps focus on the checkpoint');

    assert.deepEqual(errors, [], `${name}: page errors: ${errors.join('; ')}`);
    await context.close();
  }
} finally {
  await browser.close();
}
console.log(`${results.length} Origins checks passed:`);
results.forEach((line) => console.log(`- ${line}`));
