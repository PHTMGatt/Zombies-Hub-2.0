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

test('Origins opens with the original painting in BO2 and the Primis profiles in Chronicles', () => {
  const bo2 = find('origins', 'Black Ops 2');
  const bo3 = find('origins', 'Black Ops 3');
  const original = catalogCardArtwork(bo2);
  const remaster = catalogCardArtwork(bo3);
  assert.equal(original.src, bo2.layoutImage);
  assert.match(original.src, /\/BO2\/Origins\.webp$/);
  assert.match(original.alternate, /\/Maps\/Origins\.webp$/);
  assert.equal(remaster.src, original.alternate);
  assert.equal(remaster.alternate, bo3.layoutImage);
  assert.match(remaster.alternate, /\/BO3\/Origins\.webp$/);
  assert.equal(original.fit, 'contain');
  assert.equal(remaster.fit, 'contain');
});

test('Mob opens on the Alcatraz searchlight in the catalog and on the side shelf', async () => {
  const map = find('mob-of-the-dead', 'Black Ops 2');
  const art = catalogCardArtwork(map);
  assert.match(art.src, /\/Featured\/MOTD\.webp$/);
  assert.equal(art.alternate, map.layoutImage);
  const [{ default: shelf }] = await loadModules(['apps/hub/src/data/sideShelfArtwork.js']);
  assert.match(shelf.mob.src, /\/Featured\/MOTD-side\.webp$/);
  assert.equal(shelf.mob.focus, 'center 45%');
  assert.match(shelf.kino.src, /\/BO1\/Kino_Der_Toten\.webp$/);
});

test('active releases retain separate covers and the appropriate secondary image', () => {
  const covers = new Set();
  for (const map of mapData) {
    const art = catalogCardArtwork(map);
    const description = map.game + ' / ' + map.name;
    assert.ok(art.src && art.alternate, description);
    assert.notEqual(art.src, art.alternate, description);
    assert.ok(!covers.has(art.src), `Repeated cover: ${description}`);
    covers.add(art.src);
    assert.doesNotMatch(art.src + art.alternate, /speedrun-storm/, description);
    if (map.game === 'Black Ops 3' && map.dlc === 'Zombies Chronicles' && map.slug !== 'origins') {
      assert.match(art.src, /\/Catalog\/bo3\/chronicles-/, description);
      assert.match(art.alternate, /\/Catalog\/bo3\/chronicles-/, description);
    }
  }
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
