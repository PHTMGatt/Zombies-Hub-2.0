import React, { useLayoutEffect, useMemo, useState } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import { MAP_ALIASES, MAP_NAMES, normalize, normalizeQuery } from '../../../../shared/search/searchIndex';
import { IoSearchOutline } from 'react-icons/io5';
import useHashLanding from '../../../../shared/guide/useHashLanding';
import mapData from '../data/mapData';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { applyFilter, displayEditions, filterCounts, guideInventoryLabel, MAP_FILTERS, DEFAULT_FILTER, FILTER_PARAM } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const games = ['World at War', 'Black Ops 1', 'Black Ops 2', 'Black Ops 3'];

const eraId = game => game.toLowerCase().replaceAll(' ', '-');
const eraIds = games.map(eraId);

const gameTerms = { 'World at War': 'waw', 'Black Ops 1': 'bo1', 'Black Ops 2': 'bo2', 'Black Ops 3': 'bo3' };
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
  useHashLanding(eraIds);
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
  const catalogParams = new URLSearchParams();
  if (query) catalogParams.set('q', query);
  if (show !== DEFAULT_FILTER) catalogParams.set(FILTER_PARAM, show);
  const catalogState = catalogParams.size ? { catalogSearch: catalogParams.toString() } : undefined;
  const showLabel = MAP_FILTERS.allmaps.find(option => option.id === show)?.label;

  return (
    <div className="maps-wrapper">
      <header className="maps-hero">
        <span className="maps-kicker">Map archive</span>
        <h1 className="page-title">All Zombies Maps</h1>
        <p className="page-subtitle">
          Browse the map catalog from World at War to Black Ops 3, DLC releases, and Easter Egg coverage.
        </p>

        <label className="map-search" htmlFor="map-search-input">
          <IoSearchOutline aria-hidden="true" />
          <input
            id="map-search-input"
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search maps, games, or DLC..."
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
      </header>

      <div className="maps-content" aria-live="polite">
        {(show === 'full-guides' ? ['Full guides'] : games).map(game => {
          const section = show === 'full-guides' ? filteredMaps : filteredMaps.filter(map => map.game === game);
          if (!section.length) return null;

          return (
            <section className="game-section" id={eraId(game)} key={game}>
              <div className="game-header">
                <div>
                  <span className="game-title">{game}</span>
                  <span className="game-count">{show === 'full-guides' ? guideInventoryLabel(section) : section.length + ' releases'}</span>
                </div>
              </div>

              <div className="maps-grid allmaps-art-grid">
                {displayEditions(section).map(map => (
                  <MapCard artworkOnly catalogState={catalogState} key={`${map.game}-${map.slug}`} map={map} to={getDedicatedGuideRoute(map.slug, map.game) ?? undefined} />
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
