/*
 * Zombies Hub offline support: a guide opened once still reads on a bad connection mid-game.
 *
 * - Page loads (navigations): network first. If the network fails or takes longer than NAVIGATION_TIMEOUT_MS,
 *   the last app shell (index.html) from the cache is used, so the app still starts.
 * - /assets/* (Vite output, content-hashed, never changes under one name): cache first, saved as they are
 *   fetched, so every page, script and picture already viewed works offline. Trimmed to MAX_ASSETS entries.
 * - An update replaces the saved shell only once the new version's files are saved too: those it starts with and
 *   those of every page opened before (offline-files.json, written by vite.config.js). Until then, or if one
 *   does not download, the copy saved before stays whole.
 * - Full or blocked storage only costs the offline copy: pages and files still come from the network.
 * - Everything else (build-info.json, other sites such as YouTube) is left to the network.
 *
 * The shell cache's version goes up when its contents must be dropped. The asset cache keeps its name: a file saved
 * by an older worker is still right. To retire the worker, replace this file with one that calls
 * self.registration.unregister().
 */
const SHELL_CACHE = 'zh-shell-v2';
const ASSET_CACHE = 'zh-assets-v1';
const SHELL_URL = '/index.html';
const FILES_URL = '/offline-files.json';
const NAVIGATION_TIMEOUT_MS = 4000;
const MAX_ASSETS = 400;

self.addEventListener('install', (event) => {
  event.waitUntil(saveShell({ checkFiles: true }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, ASSET_CACHE]);
    await Promise.all((await caches.keys()).filter((key) => key.startsWith('zh-') && !keep.has(key)).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

const withTimeout = (promise, ms) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('timeout')), ms);
  promise.then((value) => { clearTimeout(timer); resolve(value); }, (error) => { clearTimeout(timer); reject(error); });
});

// After a deploy the host can answer a missing /assets file with the app's HTML; never save or reuse that.
const isPage = (response) => (response.headers.get('content-type') ?? '').includes('text/html');

const keepable = (response) => response.ok && response.type === 'basic' && !isPage(response);

async function savedAsset(cache, request) {
  const cached = await cache.match(request, { ignoreVary: true });
  return cached && !isPage(cached) ? cached : undefined;
}

// The browser keeps anything under /assets for a year, that HTML answer too, so ask the host itself before giving up.
async function download(request) {
  const response = await fetch(request);
  return isPage(response) ? fetch(new Request(request.url ?? request, { cache: 'reload' })) : response;
}

async function asset(request) {
  const cache = await caches.open(ASSET_CACHE).catch(() => undefined);
  const cached = cache && await savedAsset(cache, request).catch(() => undefined);
  if (cached) return cached;
  const response = await download(request);
  if (cache && keepable(response)) await cache.put(request, response.clone()).catch(() => {});
  return response;
}

// On a page visit, go by the names of the saved files. Opening them all while the page loads can make Chromium cut off
// the start script the page is being handed, which leaves a blank page. Only an update checks what is in them.
async function saveShell({ checkFiles = false } = {}) {
  const fresh = (url) => fetch(new Request(url, { cache: 'no-cache' }));
  // Ask for / and not /index.html, which the live server redirects: browsers refuse a saved redirect as a page.
  const [page, files] = await Promise.all([fresh('/'), fresh(FILES_URL).then((response) => response.json())]);
  const html = await page.clone().text();
  if (!page.ok || !files.start.every((file) => html.includes(file))) throw new Error('The start page and its file list do not match');

  // A page was opened before if any version of its script is saved: /assets/OriginsRoutes-<hash>.js
  const assets = await caches.open(ASSET_CACHE);
  const names = new Set((await assets.keys()).map(({ url }) => new URL(url).pathname));
  const opened = new Set([...names].map((name) => name.match(/\/assets\/(.+)-.{8}\.js$/)?.[1]));
  const needed = new Set([...files.start, ...Object.keys(files.pages).filter((name) => opened.has(name)).flatMap((name) => files.pages[name])]);
  await Promise.all([...needed].map(async (file) => {
    if (checkFiles ? await savedAsset(assets, file) : names.has(file)) return;
    const response = await download(file);
    if (!keepable(response)) throw new Error(`${file} did not download`);
    await assets.put(file, response);
  }));
  await (await caches.open(SHELL_CACHE)).put(SHELL_URL, page);

  const saved = await assets.keys();
  const spare = saved.filter(({ url }) => !needed.has(new URL(url).pathname));
  await Promise.all(spare.slice(0, Math.max(0, saved.length - MAX_ASSETS)).map((request) => assets.delete(request)));
}

async function navigation(event) {
  const network = fetch(event.request);
  // Each guide page has its own prerendered head, so never save one as the shell. Fetch the shell itself instead, after
  // any page that loads: someone who only opens guide pages still gets the newest one after a deploy.
  event.waitUntil(network
    .then((response) => response.ok && saveShell())
    .catch(() => {}));
  try {
    return await withTimeout(network, NAVIGATION_TIMEOUT_MS);
  } catch {
    const shell = await caches.open(SHELL_CACHE).then((cache) => cache.match(SHELL_URL)).catch(() => undefined);
    return shell ?? network;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(navigation(event));
  } else if (url.pathname.startsWith('/assets/')) {
    event.respondWith(asset(request));
  }
});
