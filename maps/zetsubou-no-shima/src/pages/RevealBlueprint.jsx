import React from 'react';
import { BASE, IslandReferenceLink, FieldPhoto, FieldTitle } from '../components/IslandField';

export default function RevealBlueprint() {
  return (
    <div className="zets-detail-page island-frame island-support">
      <FieldTitle label="Skull of Nan Sapwe · Mesmerize" title="Reveal the Elevator Quest">Use the Skull on these two targets in order. The cargo plane begins flying once the elevator wall opens.</FieldTitle>
      <div className="island-blueprint">
        <section><h3>1. Reveal the torn blueprint</h3><p>In the bunker’s Living Quarters, face the torn paper across from the purple water. Hold Mesmerize until the missing half appears.</p><FieldPhoto file="elevator-poster" caption="Torn paper on the Living Quarters wall." /></section>
        <section><h3>2. Open the machinery room</h3><p>Mesmerize the wall left of the dead elevator, across from the AA platform door. The generator inside has three empty cog positions.</p><FieldPhoto file="elevator-wall" caption="Concealed wall beside the bunker elevator." /></section>
      </div>
      <IslandReferenceLink className="island-text-link" to={`${BASE}/cogs`}>Find the three cogs →</IslandReferenceLink>
    </div>
  );
}
