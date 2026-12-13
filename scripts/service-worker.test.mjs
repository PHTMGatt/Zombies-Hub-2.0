import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const worker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://guide.test';
const page = body => new Response(body, { headers: { 'content-type': 'text/html' } });
const script = body => new Response(body, { headers: { 'content-type': 'text/javascript' } });
const sameSite = response => Object.defineProperty(response, 'type', { value: 'basic' });
const pathOf = request => new URL(request.url ?? request, origin).pathname;

// The browser's side of a worker: saved caches by name, and `site`, what the host answers now (path → response).
// `read` lists the saved files it opened. `storage` set to 'full' or 'blocked' fails like a browser's; `kept` is what its own HTTP cache answers before the host.
function startWorker(site, saved = {}) {
  const listeners = {};
  const stores = new Map(Object.entries(saved).map(([name, files]) => [name, new Map(Object.entries(files))]));
  const browser = { stores, skipped: false, expire: undefined, storage: 'ok', kept: {}, read: [] };
  // Like the live server, the host sends /index.html on to /, and the answer remembers that it was sent on.
  const answer = async request => {
    const path = pathOf(request);
    const file = path === '/' ? '/index.html' : path;
    const response = sameSite((request.cache !== 'reload' && browser.kept[path] || site[file])?.clone() ?? page('the app, for a missing file'));
    return path === '/index.html' ? Object.defineProperty(response, 'redirected', { value: true }) : response;
  };
  const open = name => {
    if (!stores.has(name)) stores.set(name, new Map());
    const files = stores.get(name);
    return {
      match: async request => {
        browser.read.push(pathOf(request));
        return files.get(pathOf(request))?.clone();
      },
      put: async (request, response) => {
        if (browser.storage === 'full') throw new Error('QuotaExceededError');
        files.set(pathOf(request), response);
      },
      add: async request => { files.set(pathOf(request), await answer(request)); },
      delete: async request => files.delete(pathOf(request)),
      keys: async () => [...files.keys()].map(path => ({ url: origin + path })),
    };
  };
  runInNewContext(worker, {
    URL,
    Request: class { constructor(url, { cache } = {}) { Object.assign(this, { url, cache }); } },
    self: {
      location: { origin },
      clients: { claim: async () => {} },
      skipWaiting() { browser.skipped = true; },
      addEventListener(type, listener) { listeners[type] = listener; },
    },
    caches: { open: async name => {
      if (browser.storage === 'blocked') throw new Error('SecurityError');
      return open(name);
    }, keys: async () => [...stores.keys()], delete: async name => stores.delete(name) },
    fetch: async request => request.answer ?? answer(request),
    setTimeout: callback => { browser.expire = callback; },
    clearTimeout() {},
  });
  // Runs one event. `background` is everything it has asked to finish by the time it is read.
  browser.send = (type, event = {}) => {
    const waits = [];
    event.waitUntil = promise => waits.push(promise);
    event.respondWith = promise => { event.response = promise; };
    listeners[type](event);
    return Object.defineProperty(event, 'background', { get: () => Promise.all(waits) });
  };
  browser.navigate = (path, answer) => browser.send('fetch', { request: { url: origin + path, mode: 'navigate', method: 'GET', answer } });
  browser.load = path => browser.send('fetch', { request: { url: origin + path, mode: 'cors', method: 'GET' } }).response;
  browser.text = async (cache, path) => (await stores.get(cache)?.get(path)?.clone().text()) ?? null;
  return browser;
}

const version = (n, pages = {}) => ({
  '/index.html': page(`shell ${n} /assets/index-0000000${n}.js`),
  '/offline-files.json': Response.json({ start: [`/assets/index-0000000${n}.js`], pages }),
  [`/assets/index-0000000${n}.js`]: script(`start ${n}`),
});

test('guide pages refresh the offline shell without ever being saved as it', { timeout: 5000 }, async () => {
  const site = version(1);
  const browser = startWorker(site);
  await browser.send('install').background;
  const shell = async () => (await browser.text('zh-shell-v2', '/index.html')).slice(0, 7);
  assert.equal(await shell(), 'shell 1');
  Object.assign(site, version(2));

  const origins = browser.navigate('/maps/origins', Promise.resolve(page('Origins')));
  assert.equal(await (await origins.response).text(), 'Origins');
  await origins.background;
  assert.equal(await shell(), 'shell 2');

  Object.assign(site, version(3));
  const slow = Promise.withResolvers();
  const revelations = browser.navigate('/maps/revelations', slow.promise);
  await new Promise(resolve => setImmediate(resolve));
  browser.expire();
  assert.match(await (await revelations.response).text(), /^shell 2/);
  slow.resolve(page('Revelations'));
  await revelations.background;
  assert.equal(await shell(), 'shell 3');

  const offline = browser.navigate('/maps/origins', Promise.reject(new TypeError('offline')));
  assert.match(await (await offline.response).text(), /^shell 3/);
  await offline.background;
  assert.equal(await shell(), 'shell 3');

  Object.assign(site, version(4));
  const missing = browser.navigate('/nope', Promise.resolve(new Response('missing', { status: 404 })));
  assert.equal((await missing.response).status, 404);
  await missing.background;
  assert.equal(await shell(), 'shell 3');
});

// A browser shows an error instead of a page that a worker hands it from a redirect.
test('the saved start page is not the answer to a redirect', async () => {
  const browser = startWorker(version(1));
  const saved = () => browser.stores.get('zh-shell-v2').get('/index.html');
  await browser.send('install').background;
  assert.equal(saved().redirected, false, 'saved by the install');
  const visit = browser.navigate('/maps/origins', Promise.resolve(page('Origins')));
  await visit.response;
  await visit.background;
  assert.equal(saved().redirected, false, 'saved by a page visit');
});

// What the first published worker leaves behind: its shell, its scripts and one guide that was opened.
const fromFirstVersion = () => ({
  'zh-shell-v1': { '/index.html': page('shell 1') },
  'zh-assets-v1': {
    '/assets/index-00000001.js': script('start 1'),
    '/assets/OriginsRoutes-00000001.js': script('origins 1'),
    '/assets/robot-00000001.webp': script('a picture'),
  },
});
const guides = {
  OriginsRoutes: ['/assets/OriginsRoutes-00000002.js', '/assets/OriginsRoutes-00000002.css'],
  MobRoutes: ['/assets/MobRoutes-00000002.js'],
};

test('an update saves its start files and every opened guide before it takes over, and keeps what was saved', async () => {
  const site = { ...version(2, guides), '/assets/OriginsRoutes-00000002.js': script('origins 2'), '/assets/OriginsRoutes-00000002.css': script('origins 2') };
  const browser = startWorker(site, fromFirstVersion());
  await browser.send('install').background;
  assert(browser.skipped, 'the new worker takes over');
  await browser.send('activate').background;
  assert.deepEqual([...browser.stores.keys()].sort(), ['zh-assets-v1', 'zh-shell-v2']);
  assert.match(await browser.text('zh-shell-v2', '/index.html'), /^shell 2/);
  assert.deepEqual([...browser.stores.get('zh-assets-v1').keys()].sort(), [
    '/assets/OriginsRoutes-00000001.js', '/assets/OriginsRoutes-00000002.css', '/assets/OriginsRoutes-00000002.js',
    '/assets/index-00000001.js', '/assets/index-00000002.js', '/assets/robot-00000001.webp',
  ], 'the opened guide, not the one never opened');
});

test('a file that does not download stops the update and leaves the saved copy whole', async () => {
  // The host answers the missing guide script with the app's page.
  const site = { ...version(2, guides), '/assets/OriginsRoutes-00000002.css': script('origins 2') };
  const browser = startWorker(site, fromFirstVersion());
  await assert.rejects(browser.send('install').background, /OriginsRoutes-00000002\.js did not download/);
  assert.equal(browser.skipped, false, 'the older worker stays in charge');
  assert.equal(await browser.text('zh-shell-v1', '/index.html'), 'shell 1');
  assert.equal(await browser.text('zh-shell-v2', '/index.html'), null);
  assert.equal(await browser.text('zh-assets-v1', '/assets/OriginsRoutes-00000001.js'), 'origins 1');

  // The same for a later update under this worker: the shell saved before stays, with the files it needs.
  const later = startWorker(version(1, { OriginsRoutes: ['/assets/OriginsRoutes-00000001.js'] }), fromFirstVersion());
  await later.send('install').background;
  Object.assign(site, version(2, guides));
  const updated = startWorker(site, Object.fromEntries([...later.stores].map(([name, files]) => [name, Object.fromEntries(files)])));
  const visit = updated.navigate('/', Promise.resolve(page('home')));
  await visit.response;
  await visit.background;
  assert.match(await updated.text('zh-shell-v2', '/index.html'), /^shell 1/);
  assert.equal(await updated.text('zh-assets-v1', '/assets/index-00000001.js'), 'start 1');
  assert.equal(await updated.text('zh-assets-v1', '/assets/OriginsRoutes-00000001.js'), 'origins 1');
});

test('a start page and a file list from different deploys are never saved together', async () => {
  const site = { ...version(2), '/offline-files.json': version(1)['/offline-files.json'] };
  const browser = startWorker(site, fromFirstVersion());
  await assert.rejects(browser.send('install').background, /do not match/);
  assert.equal(await browser.text('zh-shell-v2', '/index.html'), null);
});

test('full or blocked storage costs the offline copy, never a page or script that is online', { timeout: 5000 }, async () => {
  for (const storage of ['full', 'blocked']) {
    const browser = startWorker(version(1));
    browser.storage = storage;
    const visit = browser.navigate('/maps/origins', Promise.resolve(page('Origins')));
    assert.equal(await (await visit.response).text(), 'Origins', `${storage}: the page`);
    await visit.background;
    assert.equal(await (await browser.load('/assets/index-00000001.js')).text(), 'start 1', `${storage}: its script`);
    const offline = browser.navigate('/maps/origins', Promise.reject(new TypeError('offline')));
    await assert.rejects(offline.response, /offline/, `${storage}: offline, the browser's own message`);
    await assert.rejects(browser.send('install').background, `${storage}: no half-saved update`);
    assert.equal(browser.skipped, false);
  }
});

test('a script the browser remembers as the app page is asked for again at the host', async () => {
  const path = '/assets/index-00000001.js';
  const browser = startWorker(version(1));
  browser.kept[path] = page('the app, from a half-finished deploy');
  assert.equal(await (await browser.load(path)).text(), 'start 1');
  assert.equal(await browser.text('zh-assets-v1', path), 'start 1');
});

// In Chromium, opening many saved files while a page loads can cut off the start script the page is being handed: a blank page.
test('a page visit refreshes the offline copy without opening the saved files', async () => {
  const path = '/assets/OriginsRoutes-00000002.js';
  const site = { ...version(2, guides), [path]: script('origins 2'), '/assets/OriginsRoutes-00000002.css': script('origins 2') };
  const browser = startWorker(site, fromFirstVersion());
  await browser.send('install').background;
  browser.stores.get('zh-assets-v1').delete(path);
  browser.read.length = 0;
  const visit = browser.navigate('/maps/origins', Promise.resolve(page('Origins')));
  await visit.response;
  await visit.background;
  assert.deepEqual(browser.read, []);
  assert.equal(await browser.text('zh-assets-v1', path), 'origins 2', 'a missing file is still saved');
});

test('an update replaces a script the first version saved as the app page', async () => {
  const path = '/assets/index-00000002.js';
  const saved = fromFirstVersion();
  saved['zh-assets-v1'][path] = page('the app, from a half-finished deploy');
  const browser = startWorker(version(2), saved);
  await browser.send('install').background;
  assert.equal(await browser.text('zh-assets-v1', path), 'start 2');
});
