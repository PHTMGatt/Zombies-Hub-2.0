import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const worker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://guide.test';
const page = body => new Response(body, { headers: { 'content-type': 'text/html' } });

test('guide pages refresh the offline shell without ever being saved as it', { timeout: 5000 }, async () => {
  let shell = 'shell 1';
  let published = 'shell 2';
  let onFetch, expire;
  runInNewContext(worker, {
    URL,
    Request: class { constructor(url) { this.url = url; } },
    self: { location: { origin }, addEventListener(type, listener) { if (type === 'fetch') onFetch = listener; } },
    caches: { open: async () => ({
      match: async () => page(shell),
      add: async request => { assert.equal(request.url, '/index.html'); shell = published; },
    }) },
    fetch: request => request.answer,
    setTimeout: callback => { expire = callback; },
    clearTimeout() {},
  });
  const navigate = (path, answer) => {
    const event = { request: { url: origin + path, mode: 'navigate', method: 'GET', answer } };
    event.respondWith = promise => { event.response = promise; };
    event.waitUntil = promise => { event.background = promise; };
    onFetch(event);
    return event;
  };

  const origins = navigate('/maps/origins', Promise.resolve(page('Origins')));
  assert.equal(await (await origins.response).text(), 'Origins');
  await origins.background;
  assert.equal(shell, 'shell 2');

  published = 'shell 3';
  const slow = Promise.withResolvers();
  const revelations = navigate('/maps/revelations', slow.promise);
  await new Promise(resolve => setImmediate(resolve));
  expire();
  assert.equal(await (await revelations.response).text(), 'shell 2');
  slow.resolve(page('Revelations'));
  await revelations.background;
  assert.equal(shell, 'shell 3');

  const offline = navigate('/maps/origins', Promise.reject(new TypeError('offline')));
  assert.equal(await (await offline.response).text(), 'shell 3');
  await offline.background;
  assert.equal(shell, 'shell 3');

  published = 'shell 4';
  const missing = navigate('/nope', Promise.resolve(new Response('missing', { status: 404 })));
  assert.equal((await missing.response).status, 404);
  await missing.background;
  assert.equal(shell, 'shell 3');
});
