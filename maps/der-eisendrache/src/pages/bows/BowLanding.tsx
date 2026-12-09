import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import BowRack from '../../components/BowRack';
import { stepLinkHref } from '../../../../../shared/guide/stepLinks';
import crypt from '../../assets/armory/wrath-of-the-ancients.webp';

export default function BowLanding() {
  const [search] = useSearchParams();
  const from = search.get('from') || undefined;
  return (
    <section className="bow-landing">
      <header className="de-bow-opening">
        <div className="de-section-head">
          <span className="de-caption">Wrath of the Ancients</span>
          <h2>Choose Your Bow</h2>
          <p className="de-lobby-rule">
            <strong>Quest rule:</strong> ranked/online needs one upgraded bow per player (solo one).
            Local/offline or unranked private games require all four bows.
          </p>
        </div>
        <Link className="bow-choice-card de-base-reference" to={stepLinkHref({ to: '/maps/der-eisendrache/bows/base' }, from)}>
          <img src={crypt} alt="The knight’s tomb in the Family Crypt" width="860" height="503" />
          <span><strong>Base Bow</strong>Feed the three dragons, then claim the bow in the Family Crypt.</span>
          <b aria-hidden="true">→</b>
        </Link>
      </header>
      <h3 className="de-upgrade-label">Elemental upgrades</h3>
      <BowRack from={from} showStartingPoint />
    </section>
  );
}
