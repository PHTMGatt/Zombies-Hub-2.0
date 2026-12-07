// src/pages/SideEasterEggList.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../../../maps/origins/src/components/speedrunUnlock';
import useHashLanding from '../../../../shared/guide/useHashLanding';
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
];

function ArtworkLink({ artKey, run = false, children, ...link }) {
  const { src, alternate, focus } = sideEEArtwork[artKey];
  const [active, setActive] = useState(false);
  const [decoded, setDecoded] = useState(null);
  return <Link {...link} className={run ? 'side-runs__link' : 'side-ee-card'}
    onPointerEnter={event => setActive(event.pointerType !== 'touch')} onPointerLeave={() => setActive(false)}
    onFocus={event => setActive(event.target.matches(':focus-visible'))} onBlur={() => setActive(false)}>
    <div className={run ? 'side-runs__picture' : 'side-ee-card__media'}>
      <img className="side-ee-card__art" src={src} alt="" width="1280" height="720" decoding="async" style={{ objectPosition: focus }} />
      {alternate && (active || decoded) && <img className={`side-art-alternate${active && decoded === alternate ? ' is-ready' : ''}`}
        alt="" src={alternate} onLoad={() => setDecoded(alternate)} />}
    </div>
    {children}
  </Link>;
}

export default function SideEasterEggList() {
  const { unlocked } = useSpeedrunUnlock();
  useHashLanding(['side-runs-heading']);
  return (
    <div className="ee-page-wrapper side-ee-list-page">
      <header className="side-ee-list-heading">
        <div><h1>Side Easter Eggs</h1>
          <p>{MAPS.length} maps <span aria-hidden="true">/</span> 2 speed runs</p></div>
      </header>

      <section className="side-runs" aria-labelledby="side-runs-heading">
        <h2 id="side-runs-heading">Speed runs</h2>
        <div className="side-runs__links">
          {[
            { key: 'origins-speedrun', name: 'Origins', detail: unlocked ? 'Round route and switch practice' : 'Unlock with the seven Lightning switches', path: unlocked ? '/maps/origins/speed-run' : SWITCHES_PATH },
            { key: 'soe', name: 'Shadows of Evil', detail: 'Solo route and four-player finish', path: '/maps/shadows-of-evil/speed-run' },
          ].map(({ key, name, detail, path }) => (
            <ArtworkLink key={key} artKey={key} run to={path} aria-label={name + ' Speed Run — ' + detail}>
              <span><strong>{name}</strong><small>{detail}</small></span>
              <span aria-hidden="true">→</span>
            </ArtworkLink>
          ))}
        </div>
      </section>
      <h2 className="side-ee-subheading" id="side-map-heading">Map secrets</h2>
      <section className="side-ee-grid" aria-labelledby="side-map-heading">
        {MAPS.map(({ key, label, detail }) => (
          <ArtworkLink key={key} artKey={key} to={`/side-easter-eggs/${key}`}>
            <div className="side-ee-card__body">
              <span className="side-ee-card__title">{label}</span>
              <span className="side-ee-card__detail">{detail}</span>
            </div>
            <span className="side-ee-card__cue" aria-hidden="true">→</span>
          </ArtworkLink>
        ))}
      </section>
    </div>
  );
}
