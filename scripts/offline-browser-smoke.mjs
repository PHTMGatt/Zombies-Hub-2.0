import './smoke-ready.mjs'; // first: waits for the app to render after each navigation
// Offline support (public/sw.js): a guide opened once still loads with no connection; a guide never opened
// shows the "couldn't load" page instead of a blank screen; back online, everything works again. Then an update:
// someone who opened guides in the first published version, loaded the new one once and lost the connection.
// "Offline" is real: this smoke runs the live site's own server on dist/ (or SMOKE_DIST) and stops it. Browser
// offline emulation is not used because Playwright's Chromium does not apply it to service-worker fetches.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { rm } from 'node:fs/promises';
import { mainSteps } from './smoke-contract.mjs';
import { VIEWPORTS } from './smoke-viewports.mjs';
import { freePort, olderBuild, startLiveServer } from './smoke-helpers.mjs';

const port = await freePort();
let server = await startLiveServer(port);
const { base } = server;
const visited = [
  ['/maps/origins', 'Origins'],
  ['/maps/revelations', 'Revelations'],
];
const results = [];
// SMOKE_OLD_DIST tests the update from a real older build instead of this build under older file names.
const oldDist = process.env.SMOKE_OLD_DIST || await olderBuild();
const browser = await chromium.launch({ headless: true });
try {
  const { width, height } = VIEWPORTS.find((viewport) => viewport.name === 'phone');
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  // First visit installs the worker; once it controls the page, the guides' files go through it into the cache.
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  const scope = await page.evaluate(() => Promise.race([
    navigator.serviceWorker.ready.then((registration) => registration.scope),
    new Promise((done) => setTimeout(() => done('no service worker within 15s'), 15000)),
  ]));
  assert.equal(scope, `${base}/`, 'the service worker covers the whole site');
  await page.reload({ waitUntil: 'networkidle' });
  assert(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), 'the service worker controls the page');
  for (const [route] of visited) await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  results.push('worker installed and controlling');

  // The app's own script fails to load: cut off once, or gone for good because a deploy replaced it (the host then
  // answers with the app's page). The page loads itself again, once, instead of staying blank.
  for (const [failure, failures, asked, drawn] of [['cut off once', 1, 2, true], ['gone for good', Infinity, 2, false]]) {
    const unlucky = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
    const tab = await unlucky.newPage();
    let requests = 0;
    await tab.route(/\/assets\/index-[^/]+\.js$/, async (route) => {
      if (await route.request().frame().evaluate((url) => !document.querySelector(`script[src="${new URL(url).pathname}"]`), route.request().url())) return route.continue();
      requests += 1;
      if (requests > failures) return route.continue();
      return failures === 1 ? route.abort('aborted') : route.fulfill({ contentType: 'text/html', body: '<!doctype html>' });
    });
    await tab.goto(`${base}/maps/origins?from=test#staffs`, { waitUntil: 'load' });
    assert.equal(await tab.locator('#zh-main').count() > 0, drawn, `start script ${failure}: ${drawn ? 'the page is drawn after all' : 'nothing to draw'}`);
    assert.equal(requests, asked, `start script ${failure}: asked for ${asked} times, never in a loop`);
    assert.equal(new URL(tab.url()).search + new URL(tab.url()).hash, '?from=test#staffs', `start script ${failure}: the address stays`);
    await unlucky.close();
    results.push(`start script ${failure}: one reload`);
  }

  // Someone whose first visit ever is a guide, with no second page load before the connection goes.
  const firstVisit = await browser.newContext({ viewport: { width, height } });
  const guide = await firstVisit.newPage();
  await guide.goto(`${base}/maps/origins`, { waitUntil: 'networkidle' });
  const guideSaved = await guide.evaluate(async () => {
    const saved = async () => (await (await caches.open('zh-assets-v1')).keys()).some(({ url }) => /\/OriginsRoutes-.{8}\.js$/.test(url));
    for (let wait = 0; wait < 150 && !await saved(); wait += 1) await new Promise((done) => setTimeout(done, 100));
    return saved();
  });
  assert(guideSaved, 'the first guide ever opened is saved during that visit');
  await guide.waitForLoadState('networkidle');

  await server.stop();
  await guide.reload({ waitUntil: 'load' });
  await mainSteps(guide).first().waitFor({ timeout: 15000 });
  await firstVisit.close();
  results.push('a guide opened on the very first visit reads offline');
  for (const [route, name] of visited) {
    await page.goto(`${base}${route}`, { waitUntil: 'load' });
    await mainSteps(page).first().waitFor({ timeout: 15000 });
    assert.equal(await page.locator('[data-route-error]').count(), 0, `${route} offline: no load error`);
    assert.match(await page.title(), new RegExp(name), `${route} offline: the right page`);
    results.push(`${route} reads offline`);
  }
  // Moving between guides inside the app also works offline.
  await page.goto(`${base}/maps/origins`, { waitUntil: 'load' });
  await mainSteps(page).first().waitFor({ timeout: 15000 });
  await page.evaluate(() => {
    window.history.pushState({}, '', '/maps/revelations');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  await page.locator('.rev-current-step').first().waitFor({ timeout: 15000 });
  results.push('in-app move between opened guides works offline');

  // A guide never opened can't come from the cache: the app still starts and says so.
  await page.goto(`${base}/maps/gorod-krovi`, { waitUntil: 'load' });
  await page.locator('[data-route-error]').waitFor({ timeout: 15000 });
  assert(await page.getByRole('button', { name: 'Reload guide' }).isVisible(), 'unopened guide offline: a reload button');
  results.push('unopened guide offline shows the load-error page');

  server = await startLiveServer(port);
  await page.getByRole('button', { name: 'Reload guide' }).click();
  await mainSteps(page).first().waitFor({ timeout: 15000 });
  results.push('back online, the guide loads');

  const chunkErrors = errors.filter((message) => !/Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(message));
  assert.deepEqual(chunkErrors, [], `page errors: ${chunkErrors.join('; ')}`);
  await context.close();

  // The update. The older version and its worker first, with both guides opened.
  await server.stop();
  server = await startLiveServer(port, oldDist);
  const returning = await browser.newContext({ viewport: { width, height } });
  const tab = await returning.newPage();
  await tab.goto(`${base}/`, { waitUntil: 'networkidle' });
  await tab.evaluate(() => navigator.serviceWorker.ready);
  await tab.reload({ waitUntil: 'networkidle' });
  for (const [route] of visited) await tab.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  assert(await tab.evaluate(() => caches.has('zh-shell-v1')), 'the first published worker saved its start page');

  // Only the new home page is loaded, then the connection goes once the new worker has taken over.
  await server.stop();
  server = await startLiveServer(port);
  await tab.goto(`${base}/`, { waitUntil: 'networkidle' });
  const tookOver = await tab.evaluate(async () => {
    for (let wait = 0; wait < 150 && await caches.has('zh-shell-v1'); wait += 1) await new Promise((done) => setTimeout(done, 100));
    return !await caches.has('zh-shell-v1');
  });
  assert(tookOver, 'the new worker took over from the first one');
  await server.stop();
  await tab.goto(`${base}/`, { waitUntil: 'load' });
  await tab.locator('a.map-card, [data-home-entry]').first().waitFor({ timeout: 15000 });
  results.push('after an update the site still opens offline');
  for (const [route, name] of visited) {
    await tab.goto(`${base}${route}`, { waitUntil: 'load' });
    await mainSteps(tab).first().waitFor({ timeout: 15000 });
    assert.match(await tab.title(), new RegExp(name), `${route} offline after an update: the right page`);
    results.push(`after an update ${route} still reads offline`);
  }
  await returning.close();
} finally {
  await browser.close();
  await server.stop();
  if (!process.env.SMOKE_OLD_DIST) await rm(oldDist, { recursive: true, force: true });
}
results.forEach((line) => console.log(`- ${line}`));
console.log(`${results.length}/${results.length} offline checks passed.`);
