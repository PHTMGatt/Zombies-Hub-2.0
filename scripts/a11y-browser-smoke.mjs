import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
// Accessibility smoke (no extra dependencies): the checks a screen-reader or thumb user trips over first,
// on every critical and prerendered route, on a 390×844 phone.
// - <html lang>, at least one <h1>, no duplicate ids (aria references and #links break on them).
// - every <img> has an alt attribute (empty is fine for decoration).
// - every visible button, link, input, select and textarea has an accessible name.
// - tap targets: visible buttons, selects and navigation/tab links are at least 44px tall
//   (the project standard; inline links inside a sentence are exempt, as in WCAG 2.5.8).
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { criticalRoutePaths } from './critical-routes.mjs';
import { prerenderRoutes } from './prerender-meta.mjs';

const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4173';
const pages = [...new Set([...criticalRoutePaths, ...prerenderRoutes()])];
const MIN_TARGET = 44;

const audit = (minimumHeight) => {
  const problems = [];
  const visible = (el) => {
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return box.width > 0 && box.height > 0 && style.visibility !== 'hidden' && style.display !== 'none' && !el.closest('[hidden], [aria-hidden="true"], dialog:not([open])');
  };
  const name = (el) => {
    const labelledBy = el.getAttribute('aria-labelledby');
    const fromIds = labelledBy ? labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ') : '';
    const labels = el.labels ? [...el.labels].map((label) => label.textContent).join(' ') : '';
    const imgAlt = [...el.querySelectorAll('img[alt], svg[aria-label]')].map((img) => img.getAttribute('alt') ?? img.getAttribute('aria-label')).join(' ');
    return [el.getAttribute('aria-label'), fromIds, labels, el.textContent, imgAlt, el.getAttribute('title'), el.getAttribute('placeholder'), el.value && el.type === 'submit' ? el.value : '']
      .filter(Boolean).join(' ').trim();
  };
  const describe = (el) => `<${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${el.className && typeof el.className === 'string' ? `.${el.className.trim().split(/\s+/).join('.')}` : ''}> "${(el.textContent || '').trim().slice(0, 40)}"`;

  if (!document.documentElement.getAttribute('lang')) problems.push('<html> has no lang');
  if (!document.querySelector('h1')) problems.push('no <h1>');
  const ids = new Map();
  for (const el of document.querySelectorAll('[id]')) ids.set(el.id, (ids.get(el.id) ?? 0) + 1);
  for (const [id, count] of ids) if (count > 1) problems.push(`id "${id}" is used ${count} times`);
  for (const img of document.querySelectorAll('img:not([alt])')) problems.push(`img without alt: ${img.getAttribute('src')?.split('/').pop()}`);

  const controls = [...document.querySelectorAll('button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [role="tab"]')].filter(visible);
  for (const el of controls) {
    if (!name(el)) problems.push(`no accessible name: ${describe(el)}`);
    const inSentence = el.tagName === 'A' && el.closest('p, li, dd, td, figcaption') && !el.closest('nav, [role="tablist"], [role="navigation"]');
    const isNavLink = el.tagName === 'A' && el.closest('nav, [role="tablist"], [role="navigation"]');
    const mustBeTall = ['BUTTON', 'SELECT'].includes(el.tagName) || el.getAttribute('role') === 'tab' || isNavLink;
    if (!mustBeTall || inSentence || el.getBoundingClientRect().height >= minimumHeight - 0.5) continue;
    // Transparent CSS hit areas can extend beyond an anchor's painted border box.
    // Check each pixel through the center and both sides, including competing targets.
    el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    const rect = el.getBoundingClientRect();
    const hitAcross = (y) => [0.1, 0.5, 0.9].every((fraction) => {
      const hit = document.elementFromPoint(rect.left + rect.width * fraction, y);
      return hit && el.contains(hit);
    });
    const center = Math.floor(rect.top + rect.height / 2) + 0.5;
    let height = 0;
    for (let y = center; height < minimumHeight && hitAcross(y); y--) height++;
    if (height) {
      for (let y = center + 1; height < minimumHeight && hitAcross(y); y++) height++;
    }
    if (height < minimumHeight) problems.push(`tap target ${height}px tall: ${describe(el)}`);
  }
  return problems;
};

const browser = await chromium.launch({ headless: true });
const problems = [];
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  for (const route of pages) {
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !document.querySelector('.zh-status-page[role="status"]'), null, { timeout: 10000 }).catch(() => {});
    for (const problem of await page.evaluate(audit, MIN_TARGET)) problems.push(`${route}: ${problem}`);
  }
  await page.goto(base + '/easter-eggs');
  const moon = page.locator('a[data-game="Black Ops 3"][data-map="moon"]');
  await moon.click();
  await page.getByRole('heading', { name: 'Moon', exact: true, level: 1 }).waitFor();
  await page.goBack();
  await page.waitForFunction(() => document.activeElement?.matches('a[data-map="moon"]'));
  assert(await moon.evaluate(link => link === document.activeElement), 'Back focuses the Black Ops 3 Moon card');

  await page.goto(base + '/allmaps');
  const gameLink = page.getByRole('link', { name: 'Black Ops 3', exact: true });
  await gameLink.press('Enter');
  await page.waitForFunction(() => document.activeElement?.id === 'black-ops-3');
  await page.keyboard.press('Tab');
  assert(await page.locator('#black-ops-3 .map-card').first().evaluate(link => link === document.activeElement),
    'Tab after a game jump enters the first Black Ops 3 card');

  await gameLink.scrollIntoViewIfNeeded();
  await gameLink.click();
  const top = await page.locator('#black-ops-3').evaluate(section => section.getBoundingClientRect().top);
  assert(top >= 0 && top < page.viewportSize().height / 2, 'clicking the same game again brings its section back into view');

  await page.getByRole('searchbox').fill('kino');
  await page.waitForURL(url => url.searchParams.get('q') === 'kino');
  assert.equal(await page.locator('.map-search').getByRole('status').count(), 1,
    'phone search keeps the result count accessible');
  assert.equal(await page.getByRole('status').filter({ hasText: /^2 releases$/ }).count(), 1);

  await context.close();
} finally {
  await browser.close();
}

if (process.env.A11Y_REPORT) console.log(problems.join('\n'));
assert.deepEqual(problems, [], `accessibility problems (${problems.length}):\n${problems.slice(0, 60).join('\n')}`);
console.log(`a11y: ${pages.length} routes at 390×844: lang, h1, unique ids, alt text, names and ${MIN_TARGET}px tap targets`);
