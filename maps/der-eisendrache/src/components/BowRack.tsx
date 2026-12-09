import React from 'react';
import { Link } from 'react-router-dom';
import { upgrades } from '../data/armory';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';

export default function BowRack({ from, showStartingPoint = false }: { from?: string; showStartingPoint?: boolean }) {
  return (
    <div className="de-rack" aria-label="Bow guides">
      {upgrades.map(({ guide, path, art, ritual }) => (
        <Link
          key={path}
          className={`bow-choice-card de-rack__bow de-element--${guide.id}`}
          to={stepLinkHref({ to: `/maps/der-eisendrache/bows/${path}` }, from)}
        >
          <img src={art} alt="" width="380" height="280" />
          <strong>{guide.shortName}</strong>
          <small>{showStartingPoint ? guide.start : ritual}</small>
        </Link>
      ))}
    </div>
  );
}
