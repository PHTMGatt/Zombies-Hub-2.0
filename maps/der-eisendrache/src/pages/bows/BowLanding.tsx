import React from 'react';
import { useSearchParams } from 'react-router-dom';
import BowRack from '../../components/BowRack';

export default function BowLanding() {
  const [search] = useSearchParams();
  return (
    <section className="bow-landing">
      <header className="de-section-head">
        <span className="de-caption">Wrath of the Ancients</span>
        <h2>Choose Your Bow</h2>
        <p className="de-lobby-rule">
          <strong>Quest rule:</strong> ranked/online needs one upgraded bow per player (solo one).
          Local/offline or unranked private games require all four bows.
        </p>
      </header>
      <BowRack includeBase from={search.get('from') || undefined} />
    </section>
  );
}
