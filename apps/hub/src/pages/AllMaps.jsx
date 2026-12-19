import React, { useMemo } from 'react';
import { useNavigationType } from 'react-router-dom';
import useSearchQuery from '../../../../shared/search/useSearchQuery';
import { MAP_ALIASES, MAP_NAMES, normalize, normalizeQuery } from '../../../../shared/search/searchIndex';
import { IoSearchOutline } from 'react-icons/io5';
import heroArt from '../assets/images/Featured/remastered/revelations.webp';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import useHashLanding from '../../../../shared/guide/useHashLanding';
import mapData, { catalogGames as games } from '../data/mapData';
import MapCard from '../components/MapCard';
import GameStrips, { eraId } from '../components/GameStrips';
import HubHero from '../components/HubHero';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import { displayEditions } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const eraIds = games.map(eraId);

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
  const searchedMaps = useMemo(() => searchMaps(query), [query]);
  // One navigation level: the header already splits Maps / Main EEs / Side EEs, so this page lists every release.
  const filteredMaps = searchedMaps;
  const editions = displayEditions(filteredMaps);
  const catalogParams = new URLSearchParams();
  if (query) catalogParams.set('q', query);
  const catalogState = catalogParams.size ? { catalogSearch: catalogParams.toString() } : undefined;
  const mapCount = searchMaps('').length;

  return (
    <div className="maps-wrapper">
      <HubHero art={heroArt} stamp="Call of Duty Zombies · Black Ops 1–3" title="All Maps"
        meta={`${mapCount} releases · ${games.length} games · Black Ops 3 includes Zombies Chronicles`}>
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
          <span role="status">{filteredMaps.length + (filteredMaps.length === 1 ? ' release' : ' releases')}</span>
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
      </HubHero>

      <div className="maps-content">
        <GameStrips games={games} items={editions} renderCard={map => (
          <MapCard artworkOnly catalogState={catalogState} key={`${map.game}-${map.slug}`} map={map}
            to={getDedicatedGuideRoute(map.slug, map.game) ?? undefined} />
        )} />

        {filteredMaps.length === 0 && (
          <div className="maps-empty-state">
            <strong>{query ? `No maps matched “${query}”` : 'No maps here'}.</strong>
            <span>Try a map name, game title, or DLC name.</span>
            {query && <button type="button" onClick={() => setQuery('')}>Clear search</button>}
          </div>
        )}
      </div>
    </div>
  );
}
