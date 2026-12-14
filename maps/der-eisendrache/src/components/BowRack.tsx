import React from 'react';
import { Link } from 'react-router-dom';
import stormFrame from '../assets/armory/storm-bow-clock-tower-bonfire.webp';
import fireFrame from '../assets/armory/fire-bow-glowing-circle-near-death-ray.webp';
import wolfFrame from '../assets/armory/wolf-king-3.webp';
import voidFrame from '../assets/armory/void-bow-urn.webp';
import { upgrades } from '../data/armory';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';

const ritualFrames = { storm: stormFrame, fire: fireFrame, wolf: wolfFrame, void: voidFrame };

export default function BowRack({ from, showStartingPoint = false }: { from?: string; showStartingPoint?: boolean }) {
  return (
    <div className="de-rack" aria-label="Bow guides">
      {upgrades.map(({ guide, path, art, ritual }) => (
        <Link
          key={path}
          className={`bow-choice-card de-rack__bow de-element--${guide.id}`}
          to={stepLinkHref({ to: `/maps/der-eisendrache/bows/${path}` }, from)}
        >
          {showStartingPoint
            ? <img className="de-rack-scene" src={ritualFrames[guide.id]} alt="" />
            : <img src={art} alt="" width="380" height="280" />}
          <strong>{guide.shortName}{showStartingPoint && guide.id === 'storm' ? ' (Electric)' : ''}</strong>
          {showStartingPoint && <span className="de-rack-ritual">{ritual}</span>}
          <small>{showStartingPoint ? guide.start : ritual}</small>
        </Link>
      ))}
    </div>
  );
}
