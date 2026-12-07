import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { IoSearchOutline } from 'react-icons/io5';
import mapData from '../data/mapData';
import { mapArtwork } from '../data/mapArtwork';
import { MAP_ALIASES, normalize } from '../../../../shared/search/searchIndex';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { applyFilter, filterCounts, guideInventoryLabel, MAP_FILTERS } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const games = ['World at War', 'Black Ops 1', 'Black Ops 2', 'Black Ops 3'];

const archiveCovers = ['nacht-der-untoten', 'kino-der-toten', 'mob-of-the-dead', 'shadows-of-evil'];
const editions = games.map((game, i) => ({
  game,
  art: mapArtwork(mapData.find(map => map.game === game && map.slug === archiveCovers[i])),
}));
const gameTerms = { 'World at War': 'waw', 'Black Ops 1': 'bo1', 'Black Ops 2': 'bo2', 'Black Ops 3': 'bo3' };

function searchMaps(query) {
  const normalized = normalize(query).replace(/\b(?:black ops|bo)\s*(iii|ii|i|[123])\b/g, (_, edition) =>
    'bo' + ({ i: 1, ii: 2, iii: 3 }[edition] ?? edition));
  const terms = normalized.split(' ').filter(Boolean);
  return mapData.filter(map => {
    const aliases = MAP_ALIASES[map.slug] ?? [];
    const fields = normalize([map.name, map.dlc, map.game, gameTerms[map.game], ...aliases].join(' ')).split(' ');
    return terms.every(term => fields.some(word => term.length < 3 ? word === term : word.startsWith(term)));
  });
}

export default function AllMaps() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [show, setShow] = useMapFilter('allmaps');
  function setQuery(value) {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    }, { replace: true, preventScrollReset: true });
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
          <span>{filteredMaps.length} {show === 'full-guides' ? 'guides' : 'releases'}</span>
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
          {editions.map(({ game, art }) => (
            <button type="button" key={game} aria-pressed={query === game}
              onClick={() => setQuery(query === game ? '' : game)}>
              <img src={art.src} alt="" style={{ objectPosition: art.focus }} />
              <span>{game}</span>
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
                {section.map(map => (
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
