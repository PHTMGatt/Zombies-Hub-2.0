import './smoke-ready.mjs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { VIEWPORTS } from './smoke-viewports.mjs';
import { originsLightningSwitches } from '../shared/data/originsLightning.js';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const root = '/maps/origins';
const labels = ['Main Guide', 'Ice Staff', 'Fire Staff', 'Wind Staff', 'Lightning Staff'];
const pages = ['', 'ice-staff','fire-staff','wind-staff','lightning-staff'];
const browser = await chromium.launch();

try {
  for (const size of [...VIEWPORTS, { name:'tablet', width:768, height:1024 }]) {
    const context = await browser.newContext({ viewport:{width:size.width,height:size.height}, reducedMotion:'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    if (size.name === 'phone') {
      await page.goto(base + root + '/og/lightning-staff#switches');
      await page.waitForFunction(() => {
        const panel = document.getElementById('switches');
        const header = document.querySelector('.origins-classic-module .site-header');
        if (!panel || !header || !window.scrollY) return false;
        const top = panel.getBoundingClientRect().top;
        return top >= header.getBoundingClientRect().bottom && top < innerHeight;
      });
    }
    await page.goto(base + root);
    const nav = page.getByRole('navigation', {name:'Origins guide navigation'});
    for (const [i, name] of labels.entries()) {
      await nav.getByRole('link',{name,exact:true}).click();
      await nav.locator(`[aria-current="page"][aria-label="${name}"]`).waitFor();
      assert.equal(new URL(page.url()).pathname, root + (i ? '/' + pages[i] : ''));
      assert.equal(await nav.getByRole('link').count(), labels.length);
      assert.equal(await nav.locator('[aria-current=page]').getAttribute('aria-label'), name);
      const boxes = await page.evaluate(() => {
        const links = [...document.querySelectorAll('.element-rail a')].map(a => a.getBoundingClientRect());
        const mast = document.querySelector('.origins-masthead').getBoundingClientRect();
        return links.every((box,j) => box.left >= 0 && box.right <= innerWidth + 1 && box.height >= 44 &&
          mast.bottom <= box.top + 1 && (!j || box.left >= links[j-1].right - 1)) &&
          document.documentElement.scrollWidth <= innerWidth + 1;
      });
      assert(boxes, name + ' navigation fits ' + size.name);
      if (!i) {
        assert.equal(await page.locator('.quest-sequence > li').count(),11);
        await page.getByText('Solo timing & retries').click();
        assert(await page.getByText(/When Maxis says/).isVisible());
        continue;
      }
      const chart = page.locator('#puzzle .zoom-image__open');
      assert(await chart.isVisible());
      await chart.click();
      await page.getByRole('dialog').waitFor();
      await page.keyboard.press('Escape');
      assert(await chart.evaluate(el => document.activeElement === el));
      assert.equal(await page.locator('.staff-parts li, .wind-pilots dt').count(),3);
      await page.getByText('Gramophone & pedestal').click();
      assert(await page.locator('.staff-kit').evaluate(el => el.open));
    }

    const board = page.locator('#switches');
    assert.equal(await board.locator('button.lightning-switch').count(),7);
    assert.equal(await board.locator('.omap, .switch-map').count(),0);
    await board.getByRole('button',{name:'Sound on'}).click();
    assert.equal(await board.getByRole('button',{name:'Sound off'}).getAttribute('aria-pressed'),'false');
    const dials = board.locator('.lightning-switch');
    for (const dial of await dials.all()) {
      const id = await dial.getAttribute('data-switch');
      const target = originsLightningSwitches.find(item => item.id === id);
      for (let n=0; n<target.turnsFromUntouched; n++) await dial.click();
      await board.locator(`[data-switch="${id}"].is-set`).waitFor();
    }
    assert.match(await board.innerText(),/7 \/ 7 set/);
    await board.getByRole('button',{name:'Reset'}).click();
    await board.getByText('0 / 7 set', {exact:true}).waitFor();
    await page.reload();
    await board.getByRole('link',{name:/Side Easter Eggs/}).click();
    await page.getByRole('link',{name:/Origins Speed Run/}).click();
    // Source chapter starts in Freckleston’s verified walkthrough. The final clip runs to the end.
    await page.locator('.speedrun-panel').waitFor();
    const starts = [59, 383, 873, 1104, 1235, 1423, 1585, 1657];
    const rail = page.getByRole('navigation', { name: 'Origins speed run checkpoints' });
    for (const [index, start] of starts.entries()) {
      if (await rail.isVisible()) await rail.getByRole('button').nth(index).click();
      else await page.locator('.speedrun-mobile-index select').selectOption(String(index));
      assert.equal(await page.locator('.speedrun-clip iframe').count(), 0);
      await page.getByRole('button', { name: /^Watch at/ }).click();
      const clip = page.locator('.speedrun-clip iframe');
      const url = new URL(await clip.getAttribute('src'));
      assert.equal(url.pathname, '/embed/-li89mVRqSY');
      assert.equal(url.searchParams.get('start'), String(start));
      assert.equal(url.searchParams.get('end'), index + 1 < starts.length ? String(starts[index + 1]) : null);
    }
    await page.getByRole('button', { name: 'Close clip' }).click();
    assert.equal(await page.locator('.speedrun-clip iframe').count(), 0);
    await page.getByRole('link',{name:/Lightning Switches/}).click();
    await page.locator('.switch-map__dial').first().waitFor();
    assert.equal(await page.locator('.switch-map__dial').count(),7);
    await page.locator('.switch-map__dial').last().click();
    if (size.name === 'phone') {
      for (const path of ['/allmaps','/easter-eggs']) {
        await page.goto(base + path);
        for (const suffix of ['/og','']) assert(await page.locator('a[href="' + root + suffix + '"]').count(), path + ' links both game versions');
      }
      await page.goto(base + root + '/og');
      await page.getByRole('link',{name:'Ice Staff',exact:true}).click();
      await page.waitForURL(url => url.pathname === root + '/og/ice-staff');
      await page.goto(base + root + '/step-details#step-6');
      await page.waitForURL(url => url.pathname === root && url.hash === '#rain-fire');
      await page.evaluate(() => localStorage.clear());
      await page.goto(base + root + '/speed-run/lightning');
      await page.getByRole('link',{name:'Origins Speed Run — Locked',exact:true}).click();
      await page.waitForURL(url => url.pathname.endsWith('/lightning-staff') && url.hash === '#switches');
    }
    assert.deepEqual(errors, []);
    console.log(size.name + ': five BO3 pages, charts, switches and locked/unlocked routes passed');
    await context.close();
  }
} finally {
  await browser.close();
}
