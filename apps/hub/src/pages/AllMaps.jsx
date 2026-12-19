import React, { useMemo, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import useSearchQuery from '../../../../shared/search/useSearchQuery';
import { MAP_ALIASES, MAP_NAMES, normalize, normalizeQuery } from '../../../../shared/search/searchIndex';
import { IoSearchOutline } from 'react-icons/io5';
import { FiChevronDown } from 'react-icons/fi';
import heroArt from '../assets/images/Featured/remastered/revelations.webp';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import useHashLanding from '../../../../shared/guide/useHashLanding';
import mapData, { catalogGames as games } from '../data/mapData';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { applyFilter, displayEditions, filterCounts, guideInventoryLabel, MAP_FILTERS, DEFAULT_FILTER, FILTER_PARAM } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const eraId = game => game.toLowerCase().replaceAll(' ', '-');
const eraIds = games.map(eraId);

const CHRONICLES = 'Zombies Chronicles';
const gameTerms = { 'World at War': 'waw', 'Black Ops 1': 'bo1', 'Black Ops 2': 'bo2', 'Black Ops 3': 'bo3' };
// Catalog slugs and search keys differ for some releases, including Nacht der Untoten.
const aliasesByName = new Map(Object.entries(MAP_NAMES).map(([key, name]) => [normalize(name), MAP_ALIASES[key]]));
const shortNames = new Set(Object.values(MAP_ALIASES).flat().filter(alias => alias.length <= 2));

function searchMaps(query) {
  const normalized = normalizeQuery(query);
  const terms = normalized.split(' ').filter(Boolean);
  return mapData.filter(map => games.includes(map.game)).filter(map => {
    const aliases = MAP_ALIASES[map.slug] ?? aliasesByName.get(normalize(map.name)) ?? [];
    const fields = normalize([map.name, map.dlc, map.game, gameTerms[map.game], ...aliases].join(' ')).split(' ');
    return terms.every(term => fields.some(word => shortNames.has(term) ? word === term : word.startsWith(term)));
  });
}

export default function AllMaps() {
  useHashLanding(eraIds);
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
  const mapCount = searchMaps('').length;
  const [closed, setClosed] = useState({});
  const toggle = key => setClosed(now => ({ ...now, [key]: !now[key] }));
  const showLabel = MAP_FILTERS.allmaps.find(option => option.id === show)?.label;

  return (
    <div className="maps-wrapper">
      <header className="maps-hero maps-hero--art" style={{ '--maps-hero-art': `url(${heroArt})` }}>
        <div className="maps-intro">
          <p className="maps-hero__stamp">Call of Duty Zombies · Black Ops 1–3</p>
          <h1 className="page-title">All Maps</h1>
          <p className="maps-hero__meta">{mapCount} releases · {games.length} games · Black Ops 3 includes Zombies Chronicles</p>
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
        {groups.map(({ game, releases: section }) => {
          const id = eraId(game);
          const own = section.filter(map => map.dlc !== CHRONICLES);
          const remasters = section.filter(map => map.dlc === CHRONICLES);
          const parts = [{ key: id, list: own }, { key: id + '-chronicles', list: remasters, title: CHRONICLES }].filter(part => part.list.length);
          return (
            <section className={`game-section maps-era maps-era--${gameTerms[game]}`} id={id} key={game}>
              <header className="maps-strip">
                <h2 className="game-title">{game}</h2>
                <span className="game-count">{section.length + (section.length === 1 ? ' release' : ' releases')}</span>
                <button type="button" className="maps-fold" aria-expanded={!closed[id]} aria-controls={parts.map(part => part.key + '-list').join(' ')}
                  aria-label={(closed[id] ? 'Expand ' : 'Collapse ') + game} onClick={() => toggle(id)}><FiChevronDown aria-hidden="true" /></button>
              </header>
              {parts.map(({ key, list, title }) => (
                <div key={key} id={key + '-list'} hidden={closed[id]}
                  className={title ? 'maps-sub' : undefined}>
                  {title && <header className="maps-strip maps-strip--sub">
                    <h3 className="game-title">{title}</h3>
                    <span className="game-count">{list.length} remastered {list.length === 1 ? 'map' : 'maps'}</span>
                    <button type="button" className="maps-fold" aria-expanded={!closed[key]} aria-controls={key + '-grid'}
                      aria-label={(closed[key] ? 'Expand ' : 'Collapse ') + title} onClick={() => toggle(key)}><FiChevronDown aria-hidden="true" /></button>
                  </header>}
                  <div id={key + '-grid'} hidden={Boolean(title && closed[key])}>
                    <div className="maps-grid allmaps-art-grid">
                      {list.map(map => (
                        <MapCard artworkOnly catalogState={catalogState} key={`${map.game}-${map.slug}`} map={map}
                          to={getDedicatedGuideRoute(map.slug, map.game) ?? undefined} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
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
