import { videoGuideRoute } from './guideStatus';
import { dedicatedGuideSet } from './dedicatedGuides.js';

const fullGuide = map => dedicatedGuideSet.has(map.slug);

export const MAP_FILTERS = {
  allmaps: [
    { id: 'all', label: 'All maps', matches: () => true },
    { id: 'easter-eggs', label: 'Easter Eggs', matches: map => Boolean(map.isEasterEgg) },
    { id: 'full-guides', label: 'Full guides', matches: fullGuide },
  ],
  'easter-eggs': [
    { id: 'all', label: 'All quests', matches: () => true },
    { id: 'full-guides', label: 'Full guides', matches: fullGuide },
    { id: 'video-guides', label: 'Video guides', matches: (map, { hasVideo } = {}) => !fullGuide(map) && Boolean(hasVideo?.(map.slug, map)) },
    { id: 'map-info', label: 'Map info', matches: (map, { hasVideo } = {}) => !fullGuide(map) && !hasVideo?.(map.slug, map) },
  ],
};

export const DEFAULT_FILTER = 'all';
export const FILTER_PARAM = 'show';
export const filterStorageKey = page => `zh-map-filter:${page}`;

export function resolveFilter(page, ...candidates) {
  const ids = new Set(MAP_FILTERS[page].map(filter => filter.id));
  return candidates.find(candidate => ids.has(candidate)) ?? DEFAULT_FILTER;
}

// Count Origins once in the filters, while each edition retains its own cover and destination.
export function displayEditions(groups) {
  return groups.flatMap(map => map.editions ?? [map]);
}

export function groupGuideEditions(maps) {
  const editions = maps.filter(map => map.slug === 'origins');
  if (editions.length < 2) return maps;
  const chronicles = editions.find(map => map.game === 'Black Ops 3');
  return maps.flatMap(map => map.slug !== 'origins' ? [map] : map === editions[0] ? [{ ...chronicles, editions }] : []);
}

export function guideInventoryLabel(maps) {
  const versions = maps.reduce((count, map) => count + (map.editions?.length ?? 1), 0);
  const label = maps.length + (maps.length === 1 ? ' map' : ' maps');
  return versions > maps.length ? label + ' · ' + versions + ' versions' : label;
}

function groupSharedVideos(maps) {
  const entries = new Map();
  for (const map of maps) {
    const video = fullGuide(map) ? null : videoGuideRoute(map)?.split('?')[0];
    if (!video) { entries.set(map, map); continue; }
    const first = entries.get(video);
    if (!first) entries.set(video, map);
    else entries.set(video, { ...first, videoEditions: [...(first.videoEditions ?? [first]), map] });
  }
  return Array.from(entries.values());
}

export function applyFilter(page, filterId, maps, context) {
  const filter = MAP_FILTERS[page].find(option => option.id === filterId) ?? MAP_FILTERS[page][0];
  const shown = maps.filter(map => filter.matches(map, context));
  if (page === 'easter-eggs') return groupSharedVideos(groupGuideEditions(shown));
  return filter.id === 'full-guides' ? groupGuideEditions(shown) : shown;
}

export function filterCounts(page, maps, context) {
  return Object.fromEntries(MAP_FILTERS[page].map(({ id }) => [id, applyFilter(page, id, maps, context).length]));
}
