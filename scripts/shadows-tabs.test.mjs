import { after, test } from 'node:test';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
const server = await createServer({
  configFile: false, envFile: false, appType: 'custom', server: { middlewareMode: true, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['node', 'module-sync', 'module', 'development'] } },
});
after(() => server.close());
const { soeTabCurrent } = await server.ssrLoadModule('/maps/shadows-of-evil/src/data/speedRun.js');

const BASE = '/maps/shadows-of-evil';
const lit = (page, search = '') => ['main', 'sword', 'speed'].map((tab) => soeTabCurrent(tab, BASE + page, search));

test('each Shadows tab is the current page on its own address', () => {
  assert.deepEqual(lit(''), ['page', undefined, undefined]);
  assert.deepEqual(lit('/'), ['page', undefined, undefined]);
  assert.deepEqual(lit('/sword'), [undefined, 'page', undefined]);
  assert.deepEqual(lit('/speed-run'), [undefined, undefined, 'page']);
});

test('Step details keeps a tab lit: Main guide, or Speed Run when the player came from a run', () => {
  assert.deepEqual(lit('/step-details'), ['true', undefined, undefined]);
  assert.deepEqual(lit('/step-details', '?from=speed-run&split=2'), [undefined, undefined, 'true']);
  assert.deepEqual(lit('/step-details', '?via=speed-run'), [undefined, undefined, 'true']);
});
