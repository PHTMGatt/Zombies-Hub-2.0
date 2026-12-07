// src/pages/SideEasterEggList.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../../../maps/origins/src/components/speedrunUnlock';
import sideEEArtwork from '../data/sideEEArtwork';
import '../styles/SideEE/SideEasterEggList.css';

const MAPS = [
  { key: 'kino', label: 'Kino der Toten', detail: 'Film reels + hidden radios' },
  { key: 'gk', label: 'Gorod Krovi', detail: 'Dragon Wings, helmets and Gauntlet' },
  { key: 'de', label: 'Der Eisendrache', detail: 'Panzer helmet, Plunger and gondola' },
  { key: 'soe', label: 'Shadows of Evil', detail: 'Apothicon Servant parts and Noir mode' },
  { key: 'mob', label: 'Mob of the Dead', detail: 'Acid Gat, Golden Spork and Hell’s Redeemer' },
  { key: 'zns', label: 'Zetsubou No Shima', detail: 'Perk fruit, Imprint plant, Dead Flowers' },
  { key: 'rev', label: 'Revelations', detail: 'Free perk, melee time trials, The Gift' },
].map((entry) => ({ ...entry, cover: sideEEArtwork[entry.key].src, focus: sideEEArtwork[entry.key].focus }));

export default function SideEasterEggList() {
  const { unlocked } = useSpeedrunUnlock();
  return (
    <div className="ee-page-wrapper side-ee-list-page">
      <header className="side-ee-list-heading">
        <h1>Side Easter Eggs</h1>
      </header>

      <section className="side-runs" aria-labelledby="side-runs-heading">
        <h2 id="side-runs-heading">Speed runs</h2>
        <div className="side-runs__links">
          {[
            { key: 'origins-speedrun', name: 'Origins', detail: unlocked ? 'Round route and switch practice' : 'Unlock with the seven Lightning switches', path: unlocked ? '/maps/origins/speed-run' : SWITCHES_PATH },
            { key: 'soe', name: 'Shadows of Evil', detail: 'Solo route and four-player finish', path: '/maps/shadows-of-evil/speed-run' },
          ].map(({ key, name, detail, path }) => (
            <Link key={key} to={path} aria-label={name + ' Speed Run — ' + detail} className="side-runs__link">
              <img alt="" src={sideEEArtwork[key].src} style={{ objectPosition: sideEEArtwork[key].focus }} />
              <span><strong>{name}</strong><small>{detail}</small></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <h2 className="side-ee-subheading" id="side-map-heading">Map secrets</h2>
      <section className="side-ee-grid" aria-labelledby="side-map-heading">
        {MAPS.map(({ key, label, detail, focus, cover }) => (
          <Link
            key={key}
            to={`/side-easter-eggs/${key}`}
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
              <span className="side-ee-card__detail">{detail}</span>
            </div>
            <span className="side-ee-card__cue" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
