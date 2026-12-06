import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadModules } from './guide-content.mjs';

const [{ guideMenu, guideMenuExtras, guideMenuCoversEveryGuide }, { dedicatedGuideSlugs }] = await loadModules([
  'apps/hub/src/data/guideMenu.js',
  'apps/hub/src/data/dedicatedGuides.js',
]);

// The hub nav's Guides menu is how a player jumps between guides mid-run: it must list every dedicated guide once.
test('Guides menu lists every dedicated guide exactly once', () => {
  assert.equal(guideMenu.length, dedicatedGuideSlugs.length);
  assert.ok(guideMenuCoversEveryGuide());
});

test('every Guides menu row has a name, a quest line and its own accent', () => {
  for (const row of [...guideMenu, ...guideMenuExtras]) {
    assert.ok(row.name && row.ee && row.game, `${row.to} is missing text`);
    assert.match(row.tone, /^#[0-9a-f]{6}$/i, `${row.to} needs a hex accent`);
  }
});

test('the Speed Run row opens a route the Origins guide serves', () => {
  const routes = readFileSync('maps/origins/routes/OriginsRoutes.jsx', 'utf8');
  for (const row of guideMenuExtras) {
    const tail = row.to.replace('/maps/origins/', '');
    assert.ok(routes.includes(`path="${tail}"`), `Origins routes do not serve ${row.to}`);
  }
});
