import React, { useLayoutEffect, useMemo, useState } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import { IoSearchOutline } from 'react-icons/io5';
import mapData from '../data/mapData';
import { mapArtwork } from '../data/mapArtwork';
import { MAP_ALIASES, MAP_NAMES, normalize, normalizeQuery } from '../../../../shared/search/searchIndex';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { applyFilter, displayEditions, filterCounts, guideInventoryLabel, MAP_FILTERS } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const editions = [
  { game: 'World at War', code: 'waw', cover: 'der-riese' },
  { game: 'Black Ops 1', code: 'bo1', cover: 'kino-der-toten' },
  { game: 'Black Ops 2', code: 'bo2', cover: 'origins' },
  { game: 'Black Ops 3', code: 'bo3', cover: 'shadows-of-evil' },
].map(edition => {
  const map = mapData.find(map => map.game === edition.game && map.slug === edition.cover);
  return { ...edition, name: map.name, art: mapArtwork(map) };
});
const games = editions.map(edition => edition.game);
const gameTerms = Object.fromEntries(editions.map(edition => [edition.game, edition.code]));
// Catalog slugs and search keys differ for some releases, including Nacht der Untoten.
const aliasesByName = new Map(Object.entries(MAP_NAMES).map(([key, name]) => [normalize(name), MAP_ALIASES[key]]));
const shortNames = new Set(Object.values(MAP_ALIASES).flat().filter(alias => alias.length <= 2));

function searchMaps(query) {
  const normalized = normalizeQuery(query);
  const terms = normalized.split(' ').filter(Boolean);
  return mapData.filter(map => {
    const aliases = MAP_ALIASES[map.slug] ?? aliasesByName.get(normalize(map.name)) ?? [];
    const fields = normalize([map.name, map.dlc, map.game, gameTerms[map.game], ...aliases].join(' ')).split(' ');
    return terms.every(term => fields.some(word => shortNames.has(term) ? word === term : word.startsWith(term)));
  });
}

export default function AllMaps() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const [query, setDraft] = useState(urlQuery);
  const location = useLocation();
  const action = useNavigationType();
  // Typing must paint immediately. A slower URL transition must never overwrite the next keystroke.
  useLayoutEffect(() => {
    if (action !== 'REPLACE' || !location.state?.archiveSearch) setDraft(urlQuery);
  }, [action, location.key, location.state, urlQuery]);
  const [show, setShow] = useMapFilter('allmaps');
  function setQuery(value) {
    setDraft(value);
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    }, { replace: true, preventScrollReset: true, state: { archiveSearch: true } });
  }
  const searchedMaps = useMemo(() => searchMaps(query), [query]);
  const counts = useMemo(() => filterCounts('allmaps', searchedMaps), [searchedMaps]);
  const filteredMaps = useMemo(() => applyFilter('allmaps', show, searchedMaps), [searchedMaps, show]);
  const showLabel = MAP_FILTERS.allmaps.find(option => option.id === show)?.label;

  return (
    <div className="maps-wrapper release-archive">
      <header className="maps-hero archive-header">
        <div className="archive-controls">
          <h1 className="page-title">All Zombies Maps</h1>

          <label className="map-search" htmlFor="map-search-input">
            <IoSearchOutline aria-hidden="true" />
            <input
              id="map-search-input"
              type="search"
              aria-label="Search maps, games, or DLC"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search maps, games or DLC"
              autoComplete="off"
            />
            <span>{show === 'full-guides' ? guideInventoryLabel(filteredMaps) : filteredMaps.length + ' releases'}</span>
            {query && (
              <button
                type="button"
                className="map-search__clear"
                aria-label="Clear search"
                onClick={(event) => { event.preventDefault(); setQuery(''); document.getElementById('map-search-input')?.focus(); }}
              >
                ×
              </button>
            )}
          </label>

          <MapFilter page="allmaps" value={show} onChange={setShow} counts={counts} />
        </div>
        <div className="archive-eras" role="group" aria-label="Browse by game">
          {editions.map(({ game, art, name }) => (
            <button type="button" key={game} aria-label={game} aria-pressed={query === game}
              onClick={() => setQuery(query === game ? '' : game)}>
              <img src={art.src} alt="" style={{ objectPosition: art.focus }} />
              <span>{game}<small>{name}</small></span>
            </button>
          ))}
        </div>
      </header>

      <div className="maps-content" aria-live="polite">
        {(show === 'full-guides' ? ['Full guides'] : games).map(game => {
          const section = show === 'full-guides' ? filteredMaps : filteredMaps.filter(map => map.game === game);
          if (!section.length) return null;

          return (
            <section className="game-section" key={game}>
              <div className="game-header">
                <div>
                  <h2 className="game-title">{game}</h2>
                  <span className="game-count">{show === 'full-guides' ? guideInventoryLabel(section) : section.length + ' releases'}</span>
                </div>
              </div>

              <div className="maps-grid">
                {displayEditions(section).map(map => (
                  <MapCard key={`${map.game}-${map.slug}`} map={map} to={getDedicatedGuideRoute(map.slug, map.game) ?? undefined} />
                ))}
              </div>
            </section>
          );
        })}

        {filteredMaps.length === 0 && (
          <div className="maps-empty-state">
            <strong>{query ? `No maps matched “${query}”` : 'No maps here'}{show !== 'all' ? ` in ${showLabel}` : ''}.</strong>
            <span>Try a map name, game title, or DLC name{show !== 'all' ? ', or show all maps' : ''}.</span>
            {query && <button type="button" onClick={() => setQuery('')}>Clear search</button>}
            {show !== 'all' && <button type="button" onClick={() => setShow('all')}>Show all maps</button>}
          </div>
        )}
      </div>
    </div>
  );
}
