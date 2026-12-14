// Every page of a guide keeps one tab lit, rendered through the real tab bars.
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false, envFile: false, appType: 'custom', server: { middlewareMode: true, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['node', 'module-sync', 'module', 'development'] } },
});
after(() => server.close());
const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');

async function lit(component, address) {
  const { default: Tabs } = await server.ssrLoadModule(component);
  const html = renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [address] }, createElement(Tabs)));
  return [...html.matchAll(/<a\b[^>]*aria-current="([^"]+)"[^>]*>([^<]*)</g)].map(([, current, name]) => `${name}=${current}`);
}

test('Mob of the Dead: the main quest pages keep Main guide lit', async () => {
  const nav = '/maps/mob-of-the-dead/src/components/Nav.jsx', base = '/maps/mob-of-the-dead';
  assert.deepEqual(await lit(nav, base), ['Main guide=page']);
  assert.deepEqual(await lit(nav, base + '/plane'), ['Icarus plane=page']);
  for (const page of ['/codes', '/final-step', '/step-details']) assert.deepEqual(await lit(nav, base + page), ['Main guide=true'], page);
});

test('Shadows of Evil: Step details lights the tab the player came from', async () => {
  const nav = '/maps/shadows-of-evil/src/components/Tabs.jsx', base = '/maps/shadows-of-evil';
  assert.deepEqual(await lit(nav, base), ['Main guide=page']);
  assert.deepEqual(await lit(nav, base + '/speed-run'), ['Speed Run=page']);
  assert.deepEqual(await lit(nav, base + '/step-details'), ['Main guide=true']);
  assert.deepEqual(await lit(nav, base + '/step-details?from=speed-run'), ['Speed Run=true']);
});

test('Zetsubou No Shima: cog pages light Cogs; Extras and Step details keep Overview lit', async () => {
  const nav = '/maps/zetsubou-no-shima/src/components/Nav.jsx', base = '/maps/zetsubou-no-shima';
  assert.deepEqual(await lit(nav, base), ['Overview=page']);
  assert.deepEqual(await lit(nav, base + '/skull'), ['Skull of Nan Sapwe=page']);
  assert.deepEqual(await lit(nav, base + '/cogs'), ['Cogs=page']);
  for (const page of ['/cogs/1', '/cogs/2', '/cogs/3']) assert.deepEqual(await lit(nav, base + page), ['Cogs=true'], page);
  for (const page of ['/extras', '/step-details']) assert.deepEqual(await lit(nav, base + page), ['Overview=true'], page);
});

test('an address typed in capitals lights the same tab (the pages load there too)', async () => {
  assert.deepEqual(await lit('/maps/mob-of-the-dead/src/components/Nav.jsx', '/maps/mob-of-the-dead/PLANE'), ['Icarus plane=page']);
  assert.deepEqual(await lit('/maps/mob-of-the-dead/src/components/Nav.jsx', '/MAPS/Mob-Of-The-Dead/Codes'), ['Main guide=true']);
  assert.deepEqual(await lit('/maps/shadows-of-evil/src/components/Tabs.jsx', '/maps/shadows-of-evil/SPEED-RUN'), ['Speed Run=page']);
  assert.deepEqual(await lit('/maps/shadows-of-evil/src/components/Tabs.jsx', '/maps/shadows-of-evil/Step-Details'), ['Main guide=true']);
  assert.deepEqual(await lit('/maps/zetsubou-no-shima/src/components/Nav.jsx', '/maps/zetsubou-no-shima/SKULL'), ['Skull of Nan Sapwe=page']);
  assert.deepEqual(await lit('/maps/zetsubou-no-shima/src/components/Nav.jsx', '/maps/zetsubou-no-shima/COGS/2'), ['Cogs=true']);
});

test('Zetsubou: a cog page that does not exist lights nothing', async () => {
  assert.deepEqual(await lit('/maps/zetsubou-no-shima/src/components/Nav.jsx', '/maps/zetsubou-no-shima/cogs/4'), []);
});
