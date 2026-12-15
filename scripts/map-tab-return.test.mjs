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
const { MemoryRouter, Route, Routes } = await server.ssrLoadModule('react-router-dom');
const render = (component, entry) => renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [entry] }, createElement(component)));

for (const [map, file, step, tab] of [
  ['origins', 'Nav.tsx', 'build-staffs', 'ice-staff'],
  ['revelations', 'Header.jsx', 'reel-3', 'egg-locations'],
  ['mob-of-the-dead', 'Nav.jsx', 'skulls', 'retriever-skulls'],
  ['gorod-krovi', 'Header.jsx', 'valves', 'valves'],
  ['zetsubou-no-shima', 'Nav.jsx', 'kt4', 'buildables'],
  ['zetsubou-no-shima', 'Nav.jsx', 'elevator-cogs', 'cogs'],
  ['shadows-of-evil', 'Tabs.jsx', 'flag', 'speed-run'],
]) {
  test(map + ' rail keeps the return to ' + step + ' across reference tabs', async () => {
    const base = '/maps/' + map;
    const { default: Nav } = await server.ssrLoadModule(base + '/src/components/' + file);
    for (const source of [base + '#' + step, base + '/' + tab + '?from=' + step]) {
      const links = [...render(Nav, source).matchAll(/href="([^"]+)"/g)].map(match => match[1]);
      assert.ok(links.includes(base + '/' + tab + '?from=' + step), source);
      assert.ok(links.includes(base + '#' + step), source);
    }
    for (const source of [base + '/' + tab, base + '/step-details?from=unknown-step']) {
      assert.ok(render(Nav, source).includes('href="' + base + '"'), source);
    }
  });
}

test('an encoded secret link selects the Panzer helmet instructions and video', async () => {
  const { default: SideEEInfo } = await server.ssrLoadModule('/apps/hub/src/pages/SideEEInfo.jsx');
  const Page = () => createElement(Routes, null, createElement(Route, {
    path: '/side-easter-eggs/:mapKey', element: createElement(SideEEInfo),
  }));
  const html = render(Page, '/side-easter-eggs/de#panzer%2Dhelmet');
  assert.equal(html.match(/<option value="([^"]+)" selected=""/)?.[1], 'panzer-helmet');
  assert.ok(html.includes('id="panzer-helmet"><h3>Panzer Claw helmet</h3>'));
  assert.ok(html.includes('aria-label="Panzer Claw helmet video"'));
});

test('Revelations links carry the displayed step through every helmet selection', async () => {
  const base = '/maps/revelations';
  const { default: Guide } = await server.ssrLoadModule(base + '/src/pages/MainGuide.jsx');
  const { default: Header } = await server.ssrLoadModule(base + '/src/components/Header.jsx');
  const { default: Helmets } = await server.ssrLoadModule(base + '/src/pages/Helmets.jsx');
  const entry = { pathname: base, state: { revQuestStep: 'runes' } };
  assert.ok(render(Guide, entry).includes('href="' + base + '/helmets?from=runes"'));
  assert.ok(render(Header, entry).includes('href="' + base + '/sound-step?from=runes"'));
  const html = render(Helmets, base + '/helmets?from=runes&item=king');
  const portraits = [...html.matchAll(/href="([^"]*\bitem=[^"]+)"/g)];
  assert.equal(portraits.length, 8);
  for (const [, href] of portraits) {
    assert.equal(new URL(href.replaceAll('&amp;', '&'), 'https://local.test').searchParams.get('from'), 'runes');
  }
});

test('Shadows speed-run references still return to the chosen crew and split', async () => {
  const base = '/maps/shadows-of-evil';
  const { default: Tabs } = await server.ssrLoadModule(base + '/src/components/Tabs.jsx');
  const html = render(Tabs, base + '/step-details?from=speed-run&crew=4&split=5#step-7');
  // The run page has no route-title anchor any more (2026-12-14): the way back is the bare run address.
  assert.ok(html.includes('href="' + base + '/speed-run?crew=4&amp;split=5"'));
});

// The run no longer links out to full instructions (2026-12-14); older Step details links that came from it
// (via=speed-run) still lead back, and every step stop on the run keeps the quest step and the crew.
test('Shadows round trip through full instructions retains the quest step and split', async t => {
  globalThis.window = { matchMedia: () => ({ matches: false }) };
  t.after(() => { delete globalThis.window; });
  const base = '/maps/shadows-of-evil';
  const { default: SpeedRun } = await server.ssrLoadModule(base + '/src/pages/SpeedRunPage.jsx');
  const { default: Tabs } = await server.ssrLoadModule(base + '/src/components/Tabs.jsx');
  const full = base + '/step-details?from=flag&via=speed-run&crew=4&split=5#step-7';
  const resume = render(Tabs, full).match(/href="([^"]+speed-run[^"]*)"/)[1].replaceAll('&amp;', '&');
  const url = new URL(resume, 'https://local.test');
  assert.equal(url.pathname, base + '/speed-run');
  assert.equal(url.searchParams.get('crew'), '4');
  assert.equal(url.searchParams.get('split'), '5');
  assert.equal(url.searchParams.get('from'), 'flag');
  assert.ok(render(Tabs, resume).includes('href="' + base + '#flag"'));
  const stops = [...render(SpeedRun, resume).matchAll(/aria-description="Step (\d+): [^"]*" href="([^"]+)"/g)];
  assert.equal(stops.length, 5);
  for (const [, n, href] of stops) {
    const stop = new URL(href.replaceAll('&amp;', '&'), 'https://local.test');
    assert.equal(stop.searchParams.get('from'), 'flag', 'stop ' + n);
    assert.equal(stop.searchParams.get('crew'), '4', 'stop ' + n);
    assert.equal(stop.searchParams.get('split'), n === '1' ? null : n, 'stop ' + n);
  }
});

for (const [map, routes, data] of [
  ['origins', 'OriginsRoutes', 'originsGuide'],
  ['revelations', 'RevelationsRoutes', 'revGuideSteps'],
  ['mob-of-the-dead', 'MobRoutes', 'mobGuideSteps'],
  ['gorod-krovi', 'GorodRoutes', 'gorodGuideSteps'],
  ['zetsubou-no-shima', 'ZetsubouRoutes', 'zetsGuideSteps'],
  ['shadows-of-evil', 'ShadowsRoutes', 'soeGuideSteps'],
]) {
  test(map + ' main-guide reference links land on their sections and can return', async t => {
    globalThis.window = { matchMedia: () => ({ matches: false }) };
    t.after(() => { delete globalThis.window; });
    const base = '/maps/' + map;
    const { default: MapRoutes } = await server.ssrLoadModule(base + '/routes/' + routes + '.jsx');
    const { default: steps } = await server.ssrLoadModule(base + '/src/data/' + data + '.jsx');
    const Page = () => createElement(Routes, null, createElement(Route, { path: base + '/*', element: createElement(MapRoutes) }));
    const destinations = new Set();
    for (const step of steps) {
      const html = render(Page, base + '#' + step.id);
      assert.ok(html.includes('id="' + step.id + '"'), step.id);
      for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
        const url = new URL(href.replaceAll('&amp;', '&'), 'https://local.test');
        if (url.pathname.startsWith(base + '/') && url.searchParams.get('from') === step.id) {
          destinations.add(url.pathname + url.search + url.hash);
        }
      }
    }
    assert.ok(destinations.size > 0);
    for (const entry of destinations) {
      const url = new URL(entry, 'https://local.test');
      const html = render(Page, entry);
      assert.ok(html.includes('href="' + base + '#' + url.searchParams.get('from') + '"'), entry + ' return');
      if (url.hash) assert.ok(html.includes('id="' + url.hash.slice(1) + '"'), entry + ' anchor');
    }
  });
}

