import test from 'node:test';
import assert from 'node:assert/strict';
import { loadModules } from './guide-content.mjs';

const [{ default: mapData }, { mapArtwork }] = await loadModules(['apps/hub/src/data/mapData.js', 'apps/hub/src/data/mapArtwork.js']);

// Remasters and original releases retain their own loading art.
const FOLDER = { 'World at War': 'WaW', 'Black Ops 1': 'BO1', 'Black Ops 2': 'BO2', 'Black Ops 3': 'BO3' };
const folderOf = (url) => /\/images\/(BO\d|WaW)\//.exec(url ?? '')?.[1] ?? null;
const find = (slug, game) => mapData.find((map) => map.slug === slug && map.game === game);

test('Kino der Toten shows its own layout art in Black Ops 1 and in Black Ops 3', () => {
  const bo1 = find('kino-der-toten', 'Black Ops 1');
  const bo3 = find('kino-der-toten', 'Black Ops 3');
  assert.ok(bo1?.layoutImage && bo3?.layoutImage, 'both versions have layout art');
  assert.equal(folderOf(bo1.layoutImage), 'BO1');
  assert.equal(folderOf(bo3.layoutImage), 'BO3');
  assert.notEqual(bo1.layoutImage, bo3.layoutImage);
});

test('every map takes its layout art from its own game folder', () => {
  for (const map of mapData) {
    const folder = folderOf(map.layoutImage);
    if (!folder) continue; // no layout art, or art that lives outside the per-game folders
    assert.equal(folder, FOLDER[map.game], `${map.name} (${map.game}) uses ${map.layoutImage}`);
  }
});

test('Origins editions keep distinct covers and hover scenes', () => {
  const original = mapArtwork(find('origins', 'Black Ops 2'));
  const chronicles = mapArtwork(find('origins', 'Black Ops 3'));
  const scenes = [original.src, original.alternate, chronicles.src, chronicles.alternate];
  assert(scenes.every(Boolean));
  assert.equal(new Set(scenes).size, scenes.length);
});

test('Mob of the Dead opens on the Alcatraz island panorama and reveals the sketchbook on hover', () => {
  const map = find('mob-of-the-dead', 'Black Ops 2');
  const art = mapArtwork(map);
  assert.match(art.src, /\/Featured\/MOTD-side\.webp$/);
  assert.equal(art.alternate, map.layoutImage);
});

test('every release exposes its map scene before its loading art', () => {
  for (const map of mapData) {
    const art = mapArtwork(map);
    const description = map.game + ' / ' + map.name;
    assert.ok(art.src && art.alternate, description);
    assert.notEqual(art.src, art.alternate, description);
    assert.equal(art.alternate, map.layoutImage, description);
    assert.doesNotMatch(art.src + art.alternate, /speedrun-storm/, description);
    if (['kino-der-toten', 'shi-no-numa', 'verrückt'].includes(map.slug)) {
      assert.equal(art.src, map.coverImage, description);
    }
  }
  const castle = mapArtwork(find('der-eisendrache', 'Black Ops 3'));
  assert.match(castle.src, /Griffin-Castle/);
  assert.match(castle.alternate, /BO3\/Der_Eisendrache/);
});
