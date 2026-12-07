import React from 'react';
import mapData from '../data/mapData';
import MapCard from '../components/MapCard';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import { mainEggStatus, hasVideo } from '../data/guideStatus';
import { applyFilter, displayEditions, filterCounts, guideInventoryLabel } from '../data/mapFilters';
import '../styles/pageStyles/AllMaps.css';

const quests = mapData.filter(map => map.isEasterEgg);
const counts = filterCounts('easter-eggs', quests, { hasVideo });
const groups = [
  { kind: 'tracked', title: 'Full guides' },
  { kind: 'video', title: 'Video guides' },
  { kind: 'none', title: 'Map info' },
];

export default function EasterEggs() {
  const [show, setShow] = useMapFilter('easter-eggs');
  const cards = applyFilter('easter-eggs', show, quests, { hasVideo })
    .map(map => ({ map, status: mainEggStatus(map) }));
  return (
    <div className="maps-wrapper quest-catalog">
      <header className="maps-hero quest-hero" data-filter={show}>
        <h1 className="page-title">Main Easter Eggs</h1>
        <MapFilter page="easter-eggs" value={show} onChange={setShow} counts={counts} />
      </header>
      <div className="maps-content" aria-live="polite">
        {groups.map(({ kind, title }) => {
          const group = cards.filter(card => card.status.kind === kind);
          if (!group.length) return null;
          return <section className="game-section" key={kind} aria-label={title}>
            <div className="game-header"><h2 className="game-title">{title}</h2>
              <span className="game-count">{kind === 'tracked' ? guideInventoryLabel(group.map(card => card.map)) : group.length}</span></div>
            <div className="maps-grid">
              {displayEditions(group.map(card => card.map)).map(map => {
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
