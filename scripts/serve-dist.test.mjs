import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { gunzipSync } from 'node:zlib';
import { cacheControl, distServer, resolvePath } from './serve-dist.mjs';

const files = new Set(['/index.html', '/404.html', '/allmaps.html', '/maps/origins.html', '/maps/origins/ice-staff.html', '/sitemap.xml', '/assets/index-Ab12.js']);
const isFile = (file) => files.has(file);

test('each kind of path gets the right file and status', () => {
  const at = (pathname) => resolvePath(pathname, isFile);
  assert.deepEqual(at('/'), { status: 200, file: '/index.html' });
  for (const [pathname, file] of [['/maps/origins/ice-staff', '/maps/origins/ice-staff.html'], ['/maps/origins/ice-staff/', '/maps/origins/ice-staff.html'], ['/allmaps', '/allmaps.html'], ['/maps/origins', '/maps/origins.html']]) {
    assert.deepEqual(at(pathname), { status: 200, file }, `${pathname}: its own page`);
  }
  assert.deepEqual(at('/sitemap.xml'), { status: 200, file: '/sitemap.xml' });
  assert.deepEqual(at('/assets/index-Ab12.js'), { status: 200, file: '/assets/index-Ab12.js' });
  for (const pathname of ['/maps/origins/no-such-tab', '/maps/kino-der-toten', '/easter-eggs/zz', '/info/nacht', '/side-easter-eggs/zz']) {
    assert.deepEqual(at(pathname), { status: 200, file: '/index.html' }, `${pathname}: client route, the app decides`);
  }
  for (const pathname of ['/no-such-page', '/wp-login.php', '/assets/gone.js', '/allmaps/extra', '/infox']) {
    assert.deepEqual(at(pathname), { status: 404, file: '/404.html' }, `${pathname}: real 404`);
  }
  // A failed prerender (no pages, no 404.html): every path gets the shell, as before.
  assert.deepEqual(resolvePath('/allmaps', (file) => file === '/index.html'), { status: 200, file: '/index.html' });
  assert.deepEqual(resolvePath('/no-such-page', (file) => file === '/index.html'), { status: 200, file: '/index.html' });
});

test('cache headers: hashed assets for a year, pages revalidated', () => {
  assert.equal(cacheControl('/assets/index-Ab12.js', '/assets/index-Ab12.js'), 'public, max-age=31536000, immutable');
  assert.equal(cacheControl('/maps/origins', '/maps/origins.html'), 'no-cache');
  assert.equal(cacheControl('/build-info.json', '/build-info.json'), 'no-cache');
  assert.equal(cacheControl('/sw.js', '/sw.js'), 'no-cache');
  assert.equal(cacheControl('/og/origins.jpg', '/og/origins.jpg'), 'public, max-age=3600');
});

// Sends an address exactly as written; fetch() would tidy it up first.
const rawGet = (port, target) => new Promise((resolve, reject) => {
  let answer = '';
  const socket = connect(port, '127.0.0.1', () => socket.write(`GET ${target} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`));
  socket.on('data', (data) => { answer += data.toString('latin1'); });
  socket.on('close', () => resolve(answer));
  socket.on('error', reject);
  socket.setTimeout(2000, () => socket.destroy(new Error(`no answer for ${target}`)));
});

test('odd addresses never stop the server or send a visitor to another site', async () => {
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-odd-'));
  await writeFile(path.join(dist, 'index.html'), 'home');
  const server = distServer(dist);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    for (const target of [
      '/%00.html', '/%E6%97%A5%E6%9C%AC.html', '/a%0d%0aSet-Cookie:x=1.html', '/%zz.html', '/a.html?b=%0d%0a',
      '/%2Fexample.com.html', '/%5Cexample.com.html', '/\\example.com.html', '//example.com/a.html', '/..//example.com.html', '/.//example.com.html', '//', '*',
      'foo:///\\example.com.html',
      '/%09%2F%09%2Fexample.com.html', '/%3F%2F%2Fexample.com.html', '/.%2F%2Fexample.com.html', '/a%2F..%2F%2Fexample.com.html', '/%252F%252Fexample.com.html',
      '/%2F%2Fexample.com%2Ehtml', '/%5C%5Cexample.com.%68tml', '/..%2F..%2F%2Fexample.com.html', '/.%5C%2Fexample.com.html', '/%2E%2E%5C%5Cexample.com.html',
      '/%2Fexample.com%2Findex.html', '/https:%2F%2Fexample.com.html', '/%09%2Fexample.com.html', '/%0a%2Fexample.com.html',
    ]) {
      const answer = await rawGet(port, target);
      assert.match(answer, /^HTTP\/1\.1 (200|301|404) /, target);
      assert.doesNotMatch(answer, /^set-cookie:/im, target);
      const location = /^location: (.*)$/im.exec(answer)?.[1];
      if (location) assert.equal(new URL(location, 'https://hub.example').origin, 'https://hub.example', `${target} went to ${location}`);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await rm(dist, { recursive: true, force: true });
  }
});

test('a page written oddly with .html opens that page', async () => {
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-spelling-'));
  await mkdir(path.join(dist, 'maps'));
  for (const file of ['index', '404', 'allmaps', 'search', 'maps/origins']) await writeFile(path.join(dist, `${file}.html`), file);
  const server = distServer(dist);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    for (const [target, expected, page = expected.split(/[?#]/)[0].slice(1) || 'index'] of [
      ['/allmaps.%68tml', '/allmaps'],
      ['/allmaps%2E%68%74%6D%6C', '/allmaps'],
      ['/allm%61ps.html', '/allmaps'],
      ['/allmaps/inde%78.html', '/allmaps'],
      ['/allmaps%2Findex.html', '/allmaps'],
      ['/maps%2Forigins.html', '/maps/origins'],
      ['/maps%5Corigins.html', '/maps/origins'],
      ['/maps//origins.html', '/maps/origins'],
      ['/%69ndex.html', '/'],
      ['/index.html?x=%2F', '/?x=%2F'],
      ['/allm%2561ps.html', '/allm%61ps', 'allmaps'],
      ['/allmaps%20.html', '/allmaps'],
      ['/all%09maps.html', '/allmaps'],
      ['/allmaps%3Fx=1.html?y=2', '/allmaps?x=1?y=2'],
      ['/maps%2Forigins%23top.html', '/maps/origins#top'],
      ['/search%3Fq=ice%2F..%2Ffire.html', '/search?q=ice/../fire'],
      // \index is the folder's own page in the path, but plain text in a query or fragment.
      ['/allmaps%5Cindex.html', '/allmaps'],
      ['/%5Cindex.html', '/'],
      ['/search%3Fq=ice%5Cindex.html', '/search?q=ice\\index'],
      ['/search%23top%5Cindex.html', '/search#top\\index'],
      // The bare # stays: without it a browser would carry over the #old of /allmaps%23.html#old.
      ['/allmaps%23.html', '/allmaps#'],
    ]) {
      const answer = await rawGet(port, target);
      assert.match(answer, /^HTTP\/1\.1 301 /, target);
      assert.equal(/^location: (.*)$/im.exec(answer)?.[1].trim(), expected, target);
      const opened = await rawGet(port, expected.split('#')[0]);
      assert.match(opened, /^HTTP\/1\.1 200 /, `${target} leads to a real page`);
      assert.equal(opened.split('\r\n\r\n')[1], page, `${target} opens its own page`);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await rm(dist, { recursive: true, force: true });
  }
});

// Megabytes of file contents this process still holds once everything unused is cleared away.
setFlagsFromString('--expose-gc');
const clearUnused = runInNewContext('gc');
async function heldMegabytes() {
  for (let i = 0; i < 3; i += 1) {
    clearUnused();
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  return process.memoryUsage().arrayBuffers / 2 ** 20;
}

test('files kept in memory: one copy however the address is written, and never more than the limit', async () => {
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-memory-'));
  await mkdir(path.join(dist, 'assets'));
  await writeFile(path.join(dist, 'index.html'), 'home');
  for (let i = 0; i < 40; i += 1) await writeFile(path.join(dist, 'assets', `${i}.webp`), Buffer.alloc(2 ** 20, i));
  const server = distServer(dist, { maxMemory: 10 * 2 ** 20 });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  // HEAD reads the file like GET does, without sending it here as well.
  const head = (target) => fetch(`http://127.0.0.1:${port}${target}`, { method: 'HEAD' });
  try {
    const before = await heldMegabytes();
    for (let i = 1; i <= 60; i += 1) assert.equal((await head(`/assets${'/'.repeat(i)}0.webp`)).status, 200);
    const oneFile = await heldMegabytes() - before;
    assert(oneFile < 5, `60 spellings of one 1 MB file hold ${oneFile.toFixed(0)} MB`);

    for (let i = 0; i < 40; i += 1) assert.equal((await head(`/assets/${i}.webp`)).status, 200);
    const manyFiles = await heldMegabytes() - before;
    assert(manyFiles < 15, `40 files of 1 MB with a 10 MB limit hold ${manyFiles.toFixed(0)} MB`);

    const dropped = await fetch(`http://127.0.0.1:${port}/assets/1.webp`);
    assert.deepEqual(new Uint8Array(await dropped.arrayBuffer()), new Uint8Array(2 ** 20).fill(1), 'a file no longer kept is read again');
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await rm(dist, { recursive: true, force: true });
  }
});

test('every answer carries the protective headers listed in render.yaml', async () => {
  const listed = [...(await readFile(new URL('../render.yaml', import.meta.url), 'utf8')).matchAll(/- path: \/\*\s+name: (\S+)\s+value: "?([^"\r\n]+)"?/g)];
  assert.ok(listed.length >= 5);
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-headers-'));
  await writeFile(path.join(dist, 'index.html'), 'home');
  await writeFile(path.join(dist, '404.html'), 'not found');
  const server = distServer(dist);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    for (const [target, expected] of [['/', 200], ['/no-such-page', 404], ['/allmaps.html', 301]]) {
      const { headers, status } = await fetch(`http://127.0.0.1:${server.address().port}${target}`, { redirect: 'manual' });
      assert.equal(status, expected, target);
      for (const [, name, value] of listed) assert.equal(headers.get(name), value, `${target} ${name}`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(dist, { recursive: true, force: true });
  }
});

test('the server: statuses, redirects, compression, ETag 304s, byte ranges, no escaping dist', async () => {
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-serve-'));
  const server = distServer(dist);
  try {
    const page = `<!doctype html><title>Ice Staff</title>${'x'.repeat(4000)}`;
    await mkdir(path.join(dist, 'maps', 'origins'), { recursive: true });
    await mkdir(path.join(dist, 'assets'));
    await writeFile(path.join(dist, 'index.html'), '<!doctype html><div id="root"></div>');
    await writeFile(path.join(dist, '404.html'), '<!doctype html><title>Page not found</title>');
    await writeFile(path.join(dist, 'maps', 'origins', 'ice-staff.html'), page);
    await writeFile(path.join(dist, 'assets', 'clip.mp3'), Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    const base = `http://127.0.0.1:${server.address().port}`;
    const get = (pathname, headers = {}) => fetch(`${base}${pathname}`, { headers, redirect: 'manual' });

    const ice = await get('/maps/origins/ice-staff', { 'Accept-Encoding': 'identity' });
    assert.equal(ice.status, 200);
    assert.equal(await ice.text(), page);
    assert.equal(ice.headers.get('cache-control'), 'no-cache');
    const etag = ice.headers.get('etag');
    assert.match(etag, /^"[0-9a-f]{40}"$/);
    assert.equal((await get('/maps/origins/ice-staff', { 'If-None-Match': etag })).status, 304, 'unchanged page: 304');

    // Raw response bytes (fetch would decode them): gzip when asked for, and smaller.
    const raw = await new Promise((done) => import('node:http').then(({ get: httpGet }) => httpGet(`${base}/maps/origins/ice-staff`, { headers: { 'Accept-Encoding': 'gzip' } }, (res) => {
      const chunks = []; res.on('data', (c) => chunks.push(c)); res.on('end', () => done({ encoding: res.headers['content-encoding'], body: Buffer.concat(chunks) }));
    })));
    assert.equal(raw.encoding, 'gzip');
    assert(raw.body.length < page.length / 4, 'compressed');
    assert.equal(gunzipSync(raw.body).toString(), page);

    const missing = await get('/no-such-page');
    assert.equal(missing.status, 404);
    assert.match(await missing.text(), /Page not found/);
    const redirect = await get('/maps/origins/ice-staff.html?x=1');
    assert.equal(redirect.status, 301);
    assert.equal(redirect.headers.get('location'), '/maps/origins/ice-staff?x=1');

    assert.equal((await get('/maps/origins/ice-staff%2Ehtml')).headers.get('location'), '/maps/origins/ice-staff', 'the same page, written oddly');

    const missingAsset = await get('/assets/not-there-yet.js');
    assert.equal(missingAsset.status, 404);
    assert.equal(missingAsset.headers.get('cache-control'), 'no-cache', 'a missing file is asked for again, not remembered for a year');

    const part = await get('/assets/clip.mp3', { Range: 'bytes=2-5' });
    assert.equal(part.status, 206);
    assert.equal(part.headers.get('content-range'), 'bytes 2-5/10');
    assert.deepEqual([...new Uint8Array(await part.arrayBuffer())], [2, 3, 4, 5]);
    assert.equal(part.headers.get('cache-control'), 'public, max-age=31536000, immutable');

    assert.equal((await get('/..%2F..%2Fpackage.json')).status, 404, 'no path outside dist');
    assert.equal((await fetch(`${base}/`, { method: 'POST' })).status, 405);
  } finally {
    server.close();
    await rm(dist, { recursive: true, force: true });
  }
});

test('a resumed download whose file changed gets the whole new file, and a refused encoding is never sent', async () => {
  const { get: httpGet } = await import('node:http');
  const dist = await mkdtemp(path.join(tmpdir(), 'zh-resume-'));
  const server = distServer(dist);
  try {
    const page = `<!doctype html><title>Ice Staff</title>${'x'.repeat(4000)}`;
    await mkdir(path.join(dist, 'assets'));
    await writeFile(path.join(dist, 'index.html'), page);
    await writeFile(path.join(dist, 'assets', 'clip.mp3'), Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    const base = `http://127.0.0.1:${server.address().port}`;
    // Raw answers: fetch would decode the body and hide what was sent.
    const raw = (pathname, headers) => new Promise((done, fail) => httpGet(`${base}${pathname}`, { headers }, (res) => {
      const chunks = []; res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => done({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    }).on('error', fail));

    const whole = await raw('/assets/clip.mp3', {});
    const etag = whole.headers.etag;
    const same = await raw('/assets/clip.mp3', { Range: 'bytes=4-', 'If-Range': etag });
    assert.equal(same.status, 206, 'the file is the one the download started with: send the rest');
    assert.deepEqual([...same.body], [4, 5, 6, 7, 8, 9]);
    for (const stale of ['"0000000000000000000000000000000000000000"', `W/${etag}`, 'Sat, 12 Dec 2026 06:00:00 GMT']) {
      const changed = await raw('/assets/clip.mp3', { Range: 'bytes=4-', 'If-Range': stale });
      assert.equal(changed.status, 200, `If-Range ${stale} does not name this file: send all of it`);
      assert.equal(changed.headers['content-range'], undefined);
      assert.deepEqual([...changed.body], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    }

    for (const [accepts, expected] of [
      ['br;q=0, gzip', 'gzip'], ['br;q=0.0, gzip;q=0.5', 'gzip'], ['gzip;q=0, br', 'br'], ['br; q=0, gzip; q=0', undefined],
      ['gzip;q=0', undefined], ['*;q=0', undefined], ['identity', undefined], ['br;q=0, *', 'gzip'], ['gzip, br', 'br'], ['GZIP', 'gzip'],
    ]) {
      const answer = await raw('/', { 'Accept-Encoding': accepts });
      assert.equal(answer.headers['content-encoding'], expected, `Accept-Encoding: ${accepts}`);
      if (!expected) assert.equal(answer.body.toString(), page, `Accept-Encoding: ${accepts} gets the plain page`);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((done) => server.close(done));
    await rm(dist, { recursive: true, force: true });
  }
});
