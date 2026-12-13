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
async function render(file, entry) {
  const { default: Page } = await server.ssrLoadModule(file);
  return renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [entry] }, createElement(Page)));
}

test('tombstone order names an accessible group', async () => {
  const html = await render('/maps/revelations/src/pages/MainGuide.jsx', '/maps/revelations#engines');
  const group = html.match(/<[^>]*role="group"[^>]*>/g) ?? [];
  assert.ok(group.some(tag => tag.includes('aria-label="Tombstone order 2, 3, 1, 4"')), 'missing named tombstone group');
});
