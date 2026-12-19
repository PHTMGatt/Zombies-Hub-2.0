import test from 'node:test';
import assert from 'node:assert/strict';
import { loadModules } from './guide-content.mjs';

const [{ default: mapData }, filters, { dedicatedGuideSlugs }, { hasVideo, mainEggStatus }] = await loadModules([
  'apps/hub/src/data/mapData.js',
  'apps/hub/src/data/mapFilters.js',
  'apps/hub/src/data/dedicatedGuides.js',
  'apps/hub/src/data/guideStatus.js',
]);
const { MAP_FILTERS, applyFilter, filterCounts, resolveFilter } = filters;
const quests = mapData.filter((map) => map.isEasterEgg);

test('only Main EEs has a Show filter; the Maps page repeats nothing the header nav does (Bryen, 2026-12-19)', () => {
  assert.deepEqual(Object.keys(MAP_FILTERS), ['easter-eggs']);
  const full = applyFilter('easter-eggs', 'full-guides', quests, { hasVideo }).flatMap((map) => (map.editions ?? [map]).map((edition) => edition.slug));
  // Origins is listed twice (Black Ops 2 and its Black Ops 3 Chronicles remaster); both lead to the full guide.
  assert.deepEqual([...new Set(full)].sort(), [...dedicatedGuideSlugs].sort(), 'every dedicated guide and nothing else');
});

test('Easter Egg list filters agree with the badge each card shows', () => {
  const context = { hasVideo };
  const byKind = { 'full-guides': 'tracked', 'video-guides': 'video' };
  for (const [filterId, kind] of Object.entries(byKind)) {
    const shown = applyFilter('easter-eggs', filterId, quests, context).map((map) => map.slug);
    const badged = quests.filter((map) => mainEggStatus(map).kind === kind).map((map) => map.slug);
    assert.deepEqual(shown, [...new Set(badged)], `${filterId} shows exactly the cards badged ${kind}`);
  }
  const counts = filterCounts('easter-eggs', quests, context);
  assert.equal(counts.all, applyFilter('easter-eggs', 'all', quests, context).length);
  const origins = applyFilter('easter-eggs', 'full-guides', quests, context).find(map => map.slug === 'origins');
  assert.deepEqual(origins.editions.map(mainEggStatus).map(status => status.to), ['/maps/origins/og', '/maps/origins']);
  assert(counts['full-guides'] > 0 && counts['video-guides'] > 0);
});

test('Moon cards open the video for their own game', () => {
  const moon = quests.filter(map => map.slug === 'moon');
  assert.deepEqual(moon.map(map => mainEggStatus(map).to), [
    '/easter-eggs/moon', '/easter-eggs/moon?game=Black%20Ops%203',
  ]);
});

test('only filters a page offers are trusted from the URL or storage', () => {
  assert.equal(resolveFilter('easter-eggs', 'full-guides'), 'full-guides');
  assert.equal(resolveFilter('easter-eggs', 'easter-eggs', 'video-guides'), 'video-guides', 'an id the page does not offer is skipped');
  assert.equal(resolveFilter('easter-eggs', null, undefined), 'all');
  assert.equal(resolveFilter('easter-eggs', '<script>', 'nope'), 'all');
});
