import React, { useMemo } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import useSearchQuery from '../../../../shared/search/useSearchQuery';
import { MAP_ALIASES, MAP_NAMES, normalize, normalizeQuery } from '../../../../shared/search/searchIndex';
import { IoSearchOutline } from 'react-icons/io5';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import useHashLanding, { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import mapData, { catalogGames as games } from '../data/mapData';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { applyFilter, displayEditions, filterCounts, guideInventoryLabel, MAP_FILTERS, DEFAULT_FILTER, FILTER_PARAM } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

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
  const repeatJump = useRepeatHashLanding();
  const navigationType = useNavigationType();
  useHashFocus(navigationType === 'PUSH');
  const [query, setQuery] = useSearchQuery();
  const [show, setShow] = useMapFilter('allmaps');
  const { search } = useLocation();
  const searchedMaps = useMemo(() => searchMaps(query), [query]);
  const counts = useMemo(() => filterCounts('allmaps', searchedMaps), [searchedMaps]);
  const filteredMaps = useMemo(() => applyFilter('allmaps', show, searchedMaps), [searchedMaps, show]);
  const editions = displayEditions(filteredMaps);
  const groups = games.map(game => ({ game, releases: editions.filter(map => map.game === game) }))
    .filter(group => group.releases.length);
  const catalogParams = new URLSearchParams();
  if (query) catalogParams.set('q', query);
  if (show !== DEFAULT_FILTER || new URLSearchParams(search).has(FILTER_PARAM)) catalogParams.set(FILTER_PARAM, show);
  const catalogState = catalogParams.size ? { catalogSearch: catalogParams.toString() } : undefined;
  const showLabel = MAP_FILTERS.allmaps.find(option => option.id === show)?.label;

  return (
    <div className="maps-wrapper">
      <header className="maps-hero">
        <div className="maps-intro">
          <h1 className="page-title">All Zombies Maps</h1>
          {groups.length > 1 && (
            <nav className="maps-eras" aria-label="Jump to a game">
              {groups.map(({ game }) => (
                <Link key={game} to={{ pathname: '/allmaps', search, hash: '#' + eraId(game) }}
                  onClick={event => repeatJump(eraId(game), event)}>{game}</Link>
              ))}
            </nav>
          )}
        </div>
        <div className="maps-controls">
          <div className="map-search">
            <IoSearchOutline aria-hidden="true" />
            <input
              id="map-search-input"
              aria-label="Search maps, games, or DLC"
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search maps, games, or DLC..."
              autoComplete="off"
            />
            <span role="status">{show === 'full-guides' ? guideInventoryLabel(filteredMaps) : filteredMaps.length + (filteredMaps.length === 1 ? ' release' : ' releases')}</span>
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
          </div>

          <MapFilter page="allmaps" value={show} onChange={setShow} counts={counts} />
        </div>
      </header>

      <div className="maps-content">
        {groups.map(({ game, releases: section }) => (
          <section className="game-section" id={eraId(game)} key={game}>
            <div className="game-header">
              <div>
                <h2 className="game-title">{game}</h2>
                <span className="game-count">{section.length + (section.length === 1 ? ' release' : ' releases')}</span>
              </div>
            </div>

            <div className="maps-grid allmaps-art-grid">
              {section.map(map => (
                <MapCard artworkOnly catalogState={catalogState} key={`${map.game}-${map.slug}`} map={map}
                  to={getDedicatedGuideRoute(map.slug, map.game) ?? undefined} />
              ))}
            </div>
          </section>
        ))}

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
