import test from 'node:test';
import assert from 'node:assert/strict';
import { loadModules } from './guide-content.mjs';

const [{ default: mapData }, { catalogCardArtwork }] = await loadModules(['apps/hub/src/data/mapData.js', 'apps/hub/src/data/catalogCardArtwork.js']);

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

test('catalog cards pair a map-select image with the loading screen for the chosen edition', () => {
  for (const map of mapData) {
    const art = catalogCardArtwork(map);
    assert.ok(art.src, map.name);
    if (map.slug === 'origins' && map.game === 'Black Ops 2') {
      assert.equal(art.src, map.layoutImage);
      assert.equal(art.alternate, map.coverImage);
    } else {
      assert.equal(art.alternate, map.layoutImage === art.src ? null : map.layoutImage);
    }
  }
  const original = find('origins', 'Black Ops 2');
  const chronicles = find('origins', 'Black Ops 3');
  assert.notEqual(catalogCardArtwork(original).src, catalogCardArtwork(chronicles).src);
  assert.notEqual(catalogCardArtwork(original).alternate, catalogCardArtwork(chronicles).alternate);
  const giant = catalogCardArtwork(find('the-giant', 'Black Ops 3'));
  assert.match(giant.src, /approved\/The_Giant\.webp$/);
  assert.match(giant.alternate, /BO3\/The_Giant\.webp$/);
  for (const game of ['Black Ops 1', 'Black Ops 3']) {
    const ascension = find('ascension', game);
    assert.match(catalogCardArtwork(ascension).src, /original\/Ascension\.webp$/);
    assert.equal(catalogCardArtwork(ascension).alternate, ascension.layoutImage);
  }
});

test('the side shelf preserves the Mob searchlight and Kino comic', async () => {
  const [{ default: shelf }] = await loadModules(['apps/hub/src/data/sideShelfArtwork.js']);
  assert.match(shelf.mob.src, /\/Featured\/MOTD-side\.webp$/);
  assert.equal(shelf.mob.focus, 'center 45%');
  assert.match(shelf.kino.src, /\/BO1\/Kino_Der_Toten\.webp$/);
});

test('the catalog keeps its approved locations while the guide art remains independent', async () => {
  const [{ mapArtwork }] = await loadModules(['apps/hub/src/data/mapArtwork.js']);
  for (const [game, slug, ending] of [
    ['Black Ops 1', 'call-of-the-dead', '/Catalog/approved/Call_Of_The_Dead.webp'],
    ['Black Ops 2', 'buried', '/Catalog/approved/Buried.webp'],
    ['Black Ops 3', 'the-giant', '/Catalog/approved/The_Giant.webp'],
    ['Black Ops 3', 'der-eisendrache', '/Maps/Der_Eisendrache.webp'],
    ['Black Ops 3', 'shadows-of-evil', '/Maps/Shadows_Of_Evil.webp'],
    ['Black Ops 3', 'revelations', '/Maps/Revelations.webp'],
  ]) {
    const map = find(slug, game);
    const art = catalogCardArtwork(map);
    assert.ok(art.src.endsWith(ending), game + ' ' + slug);
    assert.equal(art.alternate, map.layoutImage);
    assert.notEqual(art.src, mapArtwork(map).src);
  }
});
