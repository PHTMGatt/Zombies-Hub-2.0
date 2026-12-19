/*
 * Rendered-text baselines: what each page actually shows, with every <details> opened and every tab,
 * picked step and picked area visited. content-browser-smoke.mjs checks that each captured piece of text
 * is still on the page.
 *
 *   node scripts/content-snapshot.mjs                    # every critical route (needs the preview on :4173)
 *   node scripts/content-snapshot.mjs --route /maps/x    # one route
 */
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { DER_STEPS, selectQuestStep } from './smoke-helpers.mjs';
import { criticalRoutes } from './critical-routes.mjs';

export const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
export const RENDERED_DIR = resolve(import.meta.dirname, 'fixtures/rendered');
export const renderedPath = (name) => resolve(RENDERED_DIR, `${name}.json`);

// Capture the earned Speed Run view. The Origins interaction smoke exercises the seven-switch unlock.
const solvedPanel = () => window.localStorage.setItem('zh-origins-panel-solved', 'true');

export async function newContentContext(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(solvedPanel);
  return context;
}

const visibleText = () => {
  const main = document.querySelector('main');
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const pieces = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.replace(/\s+/g, ' ').trim();
    const parent = node.parentElement;
    if (!text || !parent || parent.closest('script, style, noscript')) continue;
    if (!parent.checkVisibility({ visibilityProperty: true })) continue;
    pieces.push(text);
  }
  // Inline emphasis may split a single factual sentence into several DOM text nodes.
  // Also retain each rendered paragraph or item as the player reads it.
  for (const block of main.querySelectorAll('p, li, dd, dt, figcaption, summary')) {
    if (!block.closest('[aria-hidden="true"], [inert]') && block.checkVisibility({ visibilityProperty: true })) {
      const text = block.innerText.replace(/\s+/g, ' ').trim();
      if (text) pieces.push(text);
    }
  }
  return pieces;
};

// Visible text pieces of the page, across every opened <details> and every tab state.
export async function captureSegments(page, route) {
  await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  const seen = new Set();
  const collect = async () => {
    const details = page.locator('main details');
    const count = await details.count();
    for (let index = 0; index < count; index += 1) {
      await details.nth(index).evaluate((item) => {
        const chain = [];
        for (let detail = item; detail; detail = detail.parentElement?.closest('details')) chain.unshift(detail);
        chain.forEach((detail) => { detail.open = true; });
      });
      (await page.evaluate(visibleText)).forEach((text) => seen.add(text));
    }
    (await page.evaluate(visibleText)).forEach((text) => seen.add(text));
  };
  await collect();
  // Tabs inside the page (a step's map tabs, a staff's parts); step pickers are walked separately below.
  // Only visible tabs: a split guide (Revelations) keeps unselected steps mounted but hidden.
  const visitTabs = async () => {
    const tabs = page.locator('main [role="tab"]:visible');
    for (let index = 0; index < await tabs.count(); index += 1) {
      if (await tabs.nth(index).evaluate((tab) => Boolean(tab.closest('[data-step-tabs]')))) continue;
      await tabs.nth(index).click();
      await collect();
    }
  };
  // A step picker shows one step at a time: visit every step, and every tab inside it.
  // A rail of step buttons (Revelations' split guide, the shared GuideRunbook); other pickers use step tabs.
  const railSteps = page.locator('main .rev-step-list .rev-step-button, main .runbook__rail .runbook__step');
  const steps = page.locator('main [data-step-tabs] [role="tab"]');
  const railCount = await railSteps.count();
  const stepCount = await steps.count();
  if (route === '/maps/revelations') {
    const ids = await page.locator('.rev-quest-index a[href]').evaluateAll(links => links.map(link => link.hash.slice(1)));
    for (const id of ids) {
      await selectQuestStep(page, id);
      await collect();
      await visitTabs();
    }
  } else if (railCount) {
    for (let index = 0; index < railCount; index += 1) {
      await railSteps.nth(index).click();
      await page.locator(`#${await railSteps.nth(index).getAttribute('aria-controls')}`).waitFor({ state: 'visible' });
      await collect();
      await visitTabs();
    }
  } else if (stepCount) {
    for (let index = 0; index < stepCount; index += 1) {
      await steps.nth(index).click();
      await page.locator(`[role="tabpanel"][aria-labelledby="${await steps.nth(index).getAttribute('id')}"]`).waitFor();
      await collect();
      await visitTabs();
    }
  } else {
    await visitTabs();
  }
  // Shadows walks its quest on a tram line: each stop swaps the step in place (astra/hub-review-1217).
  const visitStops = async (name, expected, current = 'step') => {
    const links = page.getByRole('navigation', { name, exact: true }).getByRole('link');
    assert.equal(await links.count(), expected, `${route}: all ${name} are present`);
    for (const link of await links.all()) {
      await link.click();
      await link.and(page.locator(`[aria-current="${current}"]`)).waitFor();
      await collect();
    }
  };
  if (route === '/maps/shadows-of-evil') await visitStops('Quest steps', 7);
  if (route === '/maps/shadows-of-evil/speed-run') {
    const runners = page.getByRole('group', { name: 'Who is running' });
    for (const [name, count] of [['Solo', 6], ['Four players', 5]]) {
      await runners.getByRole('button', { name, exact: true }).click();
      await runners.getByRole('button', { name, exact: true, pressed: true }).waitFor();
      await visitStops('Speed run steps', count);
    }
  }
  if (route === '/maps/shadows-of-evil/sword') {
    // The district and train hints live on the first sword page, the circle photos on the last.
    const visitPlaces = async (label, count) => {
      const buttons = page.getByRole('group', { name: label, exact: true }).getByRole('button');
      assert.equal(await buttons.count(), count, `${label}: all locations are present`);
      for (const button of await buttons.all()) {
        await button.click();
        await button.and(page.locator('[aria-pressed="true"]')).waitFor();
        await collect();
      }
    };
    await visitPlaces('Choose a district', 3);
    await page.getByRole('button', { name: 'Ride the train', exact: true }).click();
    await visitPlaces('Choose a ride', 3);
    await visitStops('Sword parts', 4, 'true');
    await visitPlaces('Choose a red circle', 4);
  }
  // Der's quest and bow guides show one stage at a time.
  if (route === '/maps/der-eisendrache') {
    for (const [index] of DER_STEPS.entries()) {
      await page.getByRole('button', { name: 'Quest steps', exact: true }).click();
      await page.getByRole('navigation', { name: 'Quest steps', exact: true }).getByRole('link').nth(index + 1).click();
      await page.locator('.dq-current[id="' + DER_STEPS[index][0] + '"]').waitFor();
      await collect();
    }
  }
  if (route === '/maps/der-eisendrache/step-details') {
    const picker = page.getByRole('combobox', { name: 'Quest step', exact: true });
    for (let number = 1; number <= DER_STEPS.length; number += 1) {
      await picker.selectOption(`step-${number}`);
      await page.locator(`#step-${number}`).waitFor();
      await collect();
    }
  }
  if (route.startsWith('/maps/der-eisendrache/bows/')) {
    const stages = page.locator('main nav.castle-stages a');
    for (const stage of await stages.all()) {
      await stage.click();
      await stage.and(page.locator('[aria-current="step"]')).waitFor();
      await collect();
      const field = page.locator('main .bow-field__choices button');
      for (const choice of await field.all()) {
        await choice.click();
        await collect();
      }
    }
  }
  if (route === '/maps/gorod-krovi/valves') {
    await page.getByRole('combobox', { name: 'Green light starts at' }).selectOption('Dragon Command');
    await page.getByRole('combobox', { name: 'Master Cylinder is at' }).selectOption('Armory');
    await page.getByText('Five settings ready.', { exact: true }).waitFor();
    await collect();
  }
  const wispLocations = page.getByRole('combobox', { name: '8 Possible Wisp Objects', exact: true });
  if (await wispLocations.count()) {
    const hunt = page.getByRole('combobox', { name: 'Active Wisp hunt' });
    for (const pass of ['first', 'second']) {
      await hunt.selectOption(pass);
      for (const value of await wispLocations.locator('option').evaluateAll(options => options.map(option => option.value))) {
        await wispLocations.selectOption(value);
        await collect();
      }
    }
  }
  const secrets = page.getByRole('combobox', { name: 'Map secret', exact: true });
  if (await secrets.count()) {
    for (const id of await secrets.locator('option').evaluateAll(options => options.map(option => option.value))) {
      await secrets.selectOption(id);
      await page.locator('li.guide-seq__step:visible').filter({ has: page.locator('h3') }).first().waitFor();
      await page.waitForFunction(value => !document.getElementById(value)?.hidden, id);
      await collect();
      await visitTabs();
    }
  }
  // Watch the challenge monitor and both speed-run routes change as players select them.
  for (const groupName of ['Choose the lit challenge', 'Choose a run route']) {
    const choices = page.getByRole('group', { name: groupName, exact: true }).getByRole('button');
    for (const choice of await choices.all()) {
      await choice.click();
      await choice.and(page.locator('[aria-pressed="true"]')).waitFor();
      await collect();
      const splits = page.getByRole('group', { name: 'Choose a run split' }).getByRole('button');
      for (const split of await splits.all()) {
        await split.click();
        await collect();
      }
    }
  }
  // Each area exposes its own spot names and timestamps.
  const picks = page.getByRole('group', { name: 'Region', exact: true }).getByRole('button');
  for (let index = 0; index < await picks.count(); index += 1) {
    await picks.nth(index).click();
    await collect();
  }
  const checkpoints = page.getByRole('navigation', { name: 'Origins speed run checkpoints' }).getByRole('button');
  for (let index = 0; index < await checkpoints.count(); index += 1) {
    await checkpoints.nth(index).click();
    await checkpoints.nth(index).and(page.locator('[aria-current="step"]')).waitFor();
    await collect();
  }
  // The Origins UI still contains the original staff text; its controls are
  // expandable buttons rather than tab roles, so visit every staff option.
  const staffOptions = page.locator('main .gref-tabs button[aria-expanded]:visible');
  for (let index = 0; index < await staffOptions.count(); index += 1) {
    await staffOptions.nth(index).evaluate((button) => {
      const disclosure = button.closest('details');
      if (disclosure) disclosure.open = true;
    });
    await staffOptions.nth(index).click();
    await collect();
  }
  return [...seen];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const only = process.argv.includes('--route') ? process.argv[process.argv.indexOf('--route') + 1] : null;
  const routes = criticalRoutes.filter(([, route]) => !only || route === only);
  if (!routes.length) throw new Error(`No critical route matches ${only}`);
  mkdirSync(RENDERED_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await newContentContext(browser);
    const page = await context.newPage();
    for (const [name, route] of routes) {
      const segments = await captureSegments(page, route);
      writeFileSync(renderedPath(name), `${JSON.stringify({ route, segments }, null, 2)}\n`);
      console.log(`${name}: ${segments.length} text pieces`);
    }
  } finally {
    await browser.close();
  }
}
