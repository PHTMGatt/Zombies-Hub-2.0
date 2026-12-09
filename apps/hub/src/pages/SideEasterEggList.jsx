// src/pages/SideEasterEggList.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../../../maps/origins/src/components/speedrunUnlock';
import SpeedRunLock from '../../../../shared/ui/SpeedRunLock';
import sideEEArtwork from '../data/sideShelfArtwork';
import '../styles/SideEE/SideEasterEggList.css';

const MAPS = [
  { key: 'origins-speedrun', label: 'Origins Speed Run', to: '/maps/origins/speed-run' },
  { key: 'kino', label: 'Kino der Toten', count: 2 },
  { key: 'gk', label: 'Gorod Krovi', count: 8 },
  { key: 'de', label: 'Der Eisendrache', count: 11 },
  { key: 'soe', label: 'Shadows of Evil', count: 11 },
  // Mob of the Dead's page is live (search + /side-easter-eggs/mob); its card waits for a 16:9 cover crop (design).
  { key: 'zns', label: 'Zetsubou No Shima', count: 7 },
  { key: 'rev', label: 'Revelations', count: 14 },
].map((entry) => ({ ...entry, cover: sideEEArtwork[entry.key].src, focus: sideEEArtwork[entry.key].focus }));

export default function SideEasterEggList() {
  const { unlocked } = useSpeedrunUnlock();
  return (
    <div className="ee-page-wrapper side-ee-list-page">
      <header className="side-ee-list-heading">
        <span>OPTIONAL + ADVANCED</span>
        <h1>Side Easter Eggs</h1>
        <p>Quick references, music eggs, and advanced routes that stay separate from the main quest flow.</p>
      </header>

      <section className="side-ee-grid">
        {MAPS.map(({ key, label, count, focus, cover, to }) => (
          <Link
            key={key}
            to={key === 'origins-speedrun' && !unlocked ? SWITCHES_PATH : to ?? `/side-easter-eggs/${key}`}
            className="side-ee-card"
          >
            <div className="side-ee-card__media">
              <img
                className="side-ee-card__art"
                src={cover}
                alt=""
                width="1280"
                height="720"
                decoding="async"
                style={{ objectPosition: focus }}
              />
            </div>
            <div className="side-ee-card__body">
              <span className="side-ee-card__title">{label}</span>
              {count != null && <span className="side-ee-card__detail">{count} side Easter eggs</span>}
              {key === 'origins-speedrun' && !unlocked && (
                <span className="side-ee-card__detail"><SpeedRunLock /></span>
              )}
            </div>
            <span className="side-ee-card__cue" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
      <p><Link to="/maps/shadows-of-evil/speed-run">Shadows of Evil Speed Run</Link></p>
    </div>
  );
}
