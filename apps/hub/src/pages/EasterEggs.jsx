import React from 'react';
import mapData, { catalogGames } from '../data/mapData';
import MapCard from '../components/MapCard';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { mainEggStatus, hasVideo } from '../data/guideStatus';
import { applyFilter, displayEditions, filterCounts } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const quests = mapData.filter(map => map.isEasterEgg);
const counts = filterCounts('easter-eggs', quests, { hasVideo });
export default function EasterEggs() {
  const [show, setShow] = useMapFilter('easter-eggs');
  const cards = displayEditions(applyFilter('easter-eggs', show, quests, { hasVideo }))
    .flatMap(map => map.videoEditions ?? [map]);
  return (
    <div className="maps-wrapper quest-catalog">
      <header className="maps-hero quest-hero" data-filter={show}>
        <h1 className="page-title">Main Easter Eggs</h1>
        <MapFilter page="easter-eggs" value={show} onChange={setShow} counts={counts} />
      </header>
      <div className="maps-content" aria-live="polite">
        {catalogGames.map(title => {
          const group = cards.filter(map => map.game === title);
          if (!group.length) return null;
          return <section className="game-section" key={title} aria-label={title}>
            <div className="game-header"><h2 className="game-title">{title}</h2>
              <span className="game-count">{group.length} {group.length === 1 ? 'release' : 'releases'}</span></div>
            <div className="maps-grid">
              {group.map(map => {
                const status = mainEggStatus(map);
                return <MapCard key={map.game + map.slug} map={map} to={status.to} badge={status.badge} badgeKind={status.kind} />;
              })}
            </div>
          </section>;
        })}
      </div>
    </div>
  );
}
