// src/pages/SideEasterEggList.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../../../maps/origins/src/components/speedrunUnlock';
import sideEEArtwork from '../data/sideEEArtwork';
import '../styles/SideEE/SideEasterEggList.css';

const MAPS = [
  { key: 'origins-speedrun', label: 'Origins Speed Run', detail: 'BO3 speedrun route', to: '/maps/origins/speed-run' },
  { key: 'kino', label: 'Kino der Toten', detail: 'Film reels + hidden radios' },
  { key: 'gk', label: 'Gorod Krovi', detail: 'Side Easter Egg video guide' },
  { key: 'de', label: 'Der Eisendrache', detail: 'Side Easter Egg video guide' },
  { key: 'soe', label: 'Shadows of Evil', detail: 'Side Easter Egg video guide' },
].map((entry) => ({ ...entry, cover: sideEEArtwork[entry.key].src, focus: sideEEArtwork[entry.key].focus }));

// Origins Speed Run is locked until the Lightning switches are set; until then its card goes to the switches.
const LOCKED = { locked: true, detail: 'Locked: set all 7 Lightning switches', to: SWITCHES_PATH };

export default function SideEasterEggList() {
  const { unlocked } = useSpeedrunUnlock();
  const cards = MAPS.map((entry) => (entry.key === 'origins-speedrun' && !unlocked ? { ...entry, ...LOCKED } : entry));

  return (
    <div className="ee-page-wrapper side-ee-list-page">
      <header className="side-ee-list-heading">
        <span>OPTIONAL + ADVANCED</span>
        <h1>Side Easter Eggs</h1>
        <p>Quick references, music eggs, and advanced routes that stay separate from the main quest flow.</p>
      </header>

      <section className="side-ee-grid">
        {cards.map(({ key, label, detail, focus, cover, to, locked }) => (
          <Link
            key={key}
            to={to ?? `/side-easter-eggs/${key}`}
            className={`side-ee-card${locked ? ' is-locked' : ''}`}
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
              <span className="side-ee-card__detail">{detail}</span>
            </div>
            <span className="side-ee-card__cue" aria-hidden="true">{locked ? '🔒' : '→'}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
