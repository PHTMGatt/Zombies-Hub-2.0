import test from 'node:test';
import assert from 'node:assert/strict';
import { loadModules } from './guide-content.mjs';

const [{ default: mapData }, { default: mapInfo }, { mapVariant }] = await loadModules([
  'apps/hub/src/data/mapData.js',
  'apps/hub/src/data/mapInfo.js',
  'apps/hub/src/data/mapVariant.js',
]);

// Every catalog card links to /info/<slug>?game=<game> (MapCard); that page must describe that card's own map
// and game, including maps that returned in Zombies Chronicles.
test('each map info page describes its own map and game', () => {
  for (const map of mapData) {
    const shown = mapVariant(mapData, map.slug, map.game, mapInfo[map.slug]?.name);
    assert.equal(shown, map, `/info/${map.slug}?game=${map.game} shows ${shown.game} ${shown.name}`);
    assert(mapInfo[map.slug], `${map.slug} has map info`);
    assert.equal(mapInfo[map.slug].name, map.name, `${map.slug} info is about ${map.name}`);
  }
});

test('a -chronicles slug means the Black Ops 3 remaster; no ?game= falls back to the first listing', () => {
  const chronicles = mapData.filter((map) => map.game === 'Black Ops 3' && mapInfo[`${map.slug}-chronicles`]);
  for (const map of chronicles) assert.equal(mapVariant(mapData, `${map.slug}-chronicles`, null).game, 'Black Ops 3');
  const nacht = mapData.filter((map) => map.slug === 'nacht-der-untoten');
  assert(nacht.length > 1, 'Nacht is listed under more than one game');
  assert.equal(mapVariant(mapData, 'nacht-der-untoten', null), nacht[0]);
  for (const map of nacht) assert.equal(mapVariant(mapData, 'nacht-der-untoten', map.game).game, map.game);
});

test('Zombies Chronicles lists all eight of its remastered maps', async () => {
  const [{ default: mapData }] = await loadModules(['apps/hub/src/data/mapData.js']);
  const chronicles = mapData.filter((map) => map.dlc === 'Zombies Chronicles').map((map) => map.slug).sort();
  assert.deepEqual(chronicles, ['ascension', 'kino-der-toten', 'moon', 'nacht-der-untoten', 'origins', 'shangri-la', 'shi-no-numa', 'verrückt']);
  for (const map of mapData.filter((entry) => entry.dlc === 'Zombies Chronicles')) assert(map.layoutImage, `${map.slug} has BO3 art`);
});

test('only Black Ops releases are active and retired edition bookmarks do not resolve to another game', () => {
  assert.deepEqual([...new Set(mapData.map(map => map.game))].sort(), ['Black Ops 1', 'Black Ops 2', 'Black Ops 3']);
  for (const slug of ['nacht-der-untoten', 'verrückt', 'shi-no-numa', 'der-riese']) {
    assert.equal(mapVariant(mapData, slug, 'World at War').slug, undefined);
    assert.equal(mapVariant(mapData, slug, 'WaW').slug, undefined);
    assert.equal(mapVariant(mapData, slug, 'Black Ops 1').slug, slug);
  }
});
