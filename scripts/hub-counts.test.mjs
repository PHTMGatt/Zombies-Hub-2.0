import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadModules } from './guide-content.mjs';

/*
 * Hub counts (2026-12-06): every count the Hub shows (Home stats, the Show chips on /allmaps and /easter-eggs, the
 * per-game group counts) comes from the data, and the number of full guides matches the real guide routes.
 * Bryen saw "Full guides 8" while the Hub has 7 dedicated guides: the chip counted cards, and Origins has two cards.
 */
const ROOT = resolve(import.meta.dirname, '..');
const [{ default: mapData }, { filterCounts, applyFilter }, { dedicatedGuideSlugs }, { hasVideo }] = await loadModules([
  'apps/hub/src/data/mapData.js',
  'apps/hub/src/data/mapFilters.js',
  'apps/hub/src/data/dedicatedGuides.js',
  'apps/hub/src/data/guideStatus.js',
]);
const quests = mapData.filter((map) => map.isEasterEgg);
const read = (path) => readFileSync(resolve(ROOT, path), 'utf8');

// The guide routes the app really mounts (AppRoutes.jsx) and the guide folders that ship them (maps/<slug>/routes).
const routedGuides = [...read('apps/hub/src/app/AppRoutes.jsx').matchAll(/path="maps\/([a-z-]+)\/\*"/g)].map((m) => m[1]);
const guideFolders = readdirSync(resolve(ROOT, 'maps')).filter((dir) => existsSync(resolve(ROOT, 'maps', dir, 'routes')));

test('the full-guide list matches the routed guides and the guide folders', () => {
  assert.deepEqual([...dedicatedGuideSlugs].sort(), [...routedGuides].sort(), 'dedicatedGuides.js vs AppRoutes.jsx');
  assert.deepEqual([...dedicatedGuideSlugs].sort(), [...guideFolders].sort(), 'dedicatedGuides.js vs maps/*/routes');
});

test('every full guide has a catalog card and a main quest (Mob of the Dead included)', () => {
  for (const slug of dedicatedGuideSlugs) {
    const cards = mapData.filter((map) => map.slug === slug);
    assert(cards.length > 0, `${slug} has a card on /allmaps`);
    assert(cards.some((map) => map.isEasterEgg), `${slug} is listed on /easter-eggs`);
  }
});

test('the Full guides chip counts guides, not cards, on both pages', () => {
  const guides = dedicatedGuideSlugs.length;
  assert.equal(filterCounts('allmaps', mapData)['full-guides'], guides, '/allmaps chip');
  assert.equal(filterCounts('easter-eggs', quests, { hasVideo })['full-guides'], guides, '/easter-eggs chip');
  // Both versions have destinations on the one Origins guide card.
  assert.equal(applyFilter('allmaps', 'full-guides', mapData).length, guides);
});

test('the other chips count the cards they show', () => {
  const all = filterCounts('allmaps', mapData);
  assert.equal(all.all, mapData.length);
  assert.equal(all['easter-eggs'], quests.length);
  const eggs = filterCounts('easter-eggs', quests, { hasVideo });
  assert.equal(eggs.all, eggs['full-guides'] + eggs['video-guides'] + eggs['map-info']);
  assert.equal(eggs['video-guides'], applyFilter('easter-eggs', 'video-guides', quests, { hasVideo }).length);
});

test('count text on the Hub pages is computed, never typed in', () => {
  // A literal number next to a count word in page text ("8 full guides", "36 maps") would drift from the data.
  const countWords = /(?:>|\s)\d+\s+(?:full|map|maps|guide|guides|quest|quests|main|easter|black ops|eras?)\b/i;
  for (const page of ['apps/hub/src/pages/Home.jsx', 'apps/hub/src/pages/AllMaps.jsx', 'apps/hub/src/pages/EasterEggs.jsx', 'apps/hub/src/components/MapFilter.jsx', 'apps/hub/src/components/HubHeader.jsx']) {
    const text = read(page).replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, '');
    assert.doesNotMatch(text, countWords, `${page} has a typed-in count`);
  }
});
