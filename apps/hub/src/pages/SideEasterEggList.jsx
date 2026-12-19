// src/pages/SideEasterEggList.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../../../maps/origins/src/components/speedrunUnlock';
import SpeedRunLock from '../../../../shared/ui/SpeedRunLock';
import sideEEArtwork from '../data/sideShelfArtwork';
import HubHero from '../components/HubHero';
import GameStrips from '../components/GameStrips';
import { catalogGames } from '../data/mapData';
import heroArt from '../assets/images/Featured/remastered/frozen-clocktower.webp';
import '../styles/pageStyles/AllMaps.css';
import '../styles/SideEE/SideEasterEggList.css';

// Version B (2026-12-19): grouped under the same Black Ops strips as Maps, in release order.
// Kino's side eggs are the Black Ops 1 original; the Origins Speed Run is the Black Ops 3 (Zombies Chronicles) route.
const MAPS = [
  { key: 'kino', label: 'Kino der Toten', count: 2, game: 'Black Ops 1' },
  { key: 'mob', label: 'Mob of the Dead', count: 10, game: 'Black Ops 2' },
  { key: 'soe', label: 'Shadows of Evil', count: 16, game: 'Black Ops 3' },
  { key: 'de', label: 'Der Eisendrache', count: 12, game: 'Black Ops 3' },
  { key: 'zns', label: 'Zetsubou No Shima', count: 8, game: 'Black Ops 3' },
  { key: 'gk', label: 'Gorod Krovi', count: 9, game: 'Black Ops 3' },
  { key: 'rev', label: 'Revelations', count: 7, game: 'Black Ops 3' },
  { key: 'origins-speedrun', label: 'Origins Speed Run', to: '/maps/origins/speed-run', game: 'Black Ops 3', chronicles: true },
].map((entry) => ({ ...entry, cover: sideEEArtwork[entry.key] }));

export default function SideEasterEggList() {
  const { unlocked } = useSpeedrunUnlock();
  return (
    <div className="maps-wrapper side-ee-wrapper">
      {/* Same image hero as Maps and Main EEs; the art is a placeholder until Astra's purpose-made Side EEs hero. */}
      <HubHero art={heroArt} className="side-ee-hero" stamp="Call of Duty Zombies · Side quests" title="Side Easter Eggs"
        meta="Music eggs, secret weapons and speedrun routes by map." />
    <div className="ee-page-wrapper side-ee-list-page">

      <div className="side-ee-strips">
      <GameStrips games={catalogGames} items={MAPS} noun="map" subNoun="remastered map" gridClassName="side-ee-grid"
        isChronicles={entry => Boolean(entry.chronicles)} renderCard={({ key, label, count, cover, to }) => (
          <Link
            key={key}
            to={key === 'origins-speedrun' && !unlocked ? SWITCHES_PATH : to ?? `/side-easter-eggs/${key}`}
            className="side-ee-card"
          >
            <div className="side-ee-card__media" style={{ '--card-art': `url(${cover})` }}>
              <img
                className="side-ee-card__art"
                src={cover}
                alt=""
                width="1280"
                height="720"
                decoding="async"
              />
            </div>
            <div className="side-ee-card__body">
              <span className="side-ee-card__title">{label}</span>
              {count != null && <span className="side-ee-card__detail">{count} side quest topics</span>}
              {key === 'origins-speedrun' && !unlocked && (
                <span className="side-ee-card__detail"><SpeedRunLock /></span>
              )}
            </div>
            <span className="side-ee-card__cue" aria-hidden="true">→</span>
          </Link>
        )} />
      </div>
      <p><Link to="/maps/shadows-of-evil/speed-run">Shadows of Evil Speed Run</Link></p>
    </div>
    </div>
  );
}
