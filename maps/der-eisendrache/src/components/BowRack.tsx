import React from 'react';
import { Link } from 'react-router-dom';
import { armory, upgrades } from '../data/armory';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';

export default function BowRack({ from, includeBase = false }: { from?: string; includeBase?: boolean }) {
  const weapons = includeBase ? [armory.base, ...upgrades] : upgrades;
  return (
    <div className="de-rack" aria-label="Bow guides">
      {weapons.map(({ guide, path, art }) => (
        <Link
          key={path}
          className={`bow-choice-card de-rack__bow de-element--${guide.id}`}
          to={stepLinkHref({ to: `/maps/der-eisendrache/bows/${path}` }, from)}
        >
          <img src={art} alt="" width="380" height="280" />
          <strong>{guide.shortName}</strong>
          {includeBase && <small>{guide.name}</small>}
        </Link>
      ))}
    </div>
  );
}
