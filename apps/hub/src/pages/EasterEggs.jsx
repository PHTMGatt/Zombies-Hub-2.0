import React from 'react';
import mapData, { catalogGames } from '../data/mapData';
import MapCard from '../components/MapCard';
import MapFilter, { useMapFilter } from '../components/MapFilter';
import GameStrips from '../components/GameStrips';
import HubHero from '../components/HubHero';
import { mainEggStatus, hasVideo } from '../data/guideStatus';
import { applyFilter, displayEditions, filterCounts } from '../data/mapFilters';
import heroArt from '../assets/images/Featured/heroes/hero-main-ee.webp';
import '../styles/pageStyles/AllMaps.css';

const quests = mapData.filter(map => map.isEasterEgg && catalogGames.includes(map.game));
const counts = filterCounts('easter-eggs', quests, { hasVideo });

// Main EEs: the same image hero, game strips and art card as Maps; its one extra control is the Show filter
// (Bryen, 2026-12-19: the filter belongs here, not on Maps).
export default function EasterEggs() {
  const [show, setShow] = useMapFilter('easter-eggs');
  const cards = displayEditions(applyFilter('easter-eggs', show, quests, { hasVideo }))
    .flatMap(map => map.videoEditions ?? [map]);
  return (
    <div className="maps-wrapper quest-catalog">
      <HubHero art={heroArt} phoneFocus="65% 50%" className="quest-hero" stamp="Call of Duty Zombies · Main quests" title="Main Easter Eggs"
        meta={`${counts['full-guides']} full guides · ${counts['video-guides']} video guides`}>
        <MapFilter page="easter-eggs" value={show} onChange={setShow} counts={counts} />
      </HubHero>
      <div className="maps-content">
        <GameStrips games={catalogGames} items={cards} noun="quest" subNoun="remastered quest" renderCard={map => {
          const status = mainEggStatus(map);
          return <MapCard artworkOnly key={map.game + map.slug} map={map} to={status.to} badge={status.badge} badgeKind={status.kind} />;
        }} />
      </div>
    </div>
  );
}
