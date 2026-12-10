import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { armory } from '../data/armory';
import { bowLobbyRule } from '../data/bowReferences';

export default function BowNav({ active }: { active: keyof typeof armory }) {
  const { search } = useLocation();
  return <div className="armory-head">
    <h2 className="armory-title">Bow upgrades</h2>
    <nav className="armory-rail" aria-label="Bow selection">
      {Object.values(armory).map(({ path, guide, art }) =>
        <Link key={path} to={{ pathname: '/maps/der-eisendrache/bows/' + path, search }}
          data-element={guide.id} aria-current={active === guide.id ? 'page' : undefined}
          aria-label={guide.shortName}>
          <img src={art} alt="" width="150" height="84" />
          <span>{guide.shortName.replace(' Bow', '')}</span>
        </Link>
      )}
    </nav>
    <p className="armory-rule"><strong>Quest rule:</strong> {bowLobbyRule}</p>
  </div>;
}
