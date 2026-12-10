import React from 'react';
import { CollectCog } from '../components/CogRack';
import PlantCycles from '../components/PlantCycles';
import { BASE, IslandReferenceLink, cogRoutes, FieldImage, FieldTitle } from '../components/IslandField';
import useHashFocus from '../../../../shared/guide/useHashFocus';

const descriptions = [
  'Use Anywhere But Here! after the elevator machinery is visible. Take the cog from the floor above Lab A.',
  'Use Blue Water and the KT-4 or Masamune for three growth rounds. Take the shell to the bunker’s AA cannon.',
  'Every player must finish all three Trials. Charge the shield at the altar and drop onto the dock beneath the zipline.',
];

export default function Cogs() {
  useHashFocus();
  return (
    <div className="zets-detail-page island-frame island-support">
      <FieldTitle label="Elevator generator" title="The Three Cogs">Collect the cogs in any order. Work around your GobbleGum, plant growth and shield charge.</FieldTitle>
      <div className="island-cog-gallery">
        {cogRoutes.map((cog, i) => (
          <article className={`cog-route-sheet tone-${cog.tone}`} id={`cog-${i + 1}`} key={cog.name}>
            <IslandReferenceLink className="island-cog-card" to={`${BASE}/cogs/${i + 1}`}>
              <FieldImage file={cog.file} alt={cog.alt} />
              <div><small className="island-label">Cog 0{i + 1} · {cog.place}</small><h3>{cog.title}</h3><p>{descriptions[i]}</p><span>Open cog guide →</span></div>
            </IslandReferenceLink>
            <CollectCog index={i} />
          </article>
        ))}
      </div>
      <div className="island-split-reference">
        <section className="island-fact-panel" id="reveal"><h3>Reveal the generator first</h3><p>Mesmerize the torn paper across from the purple water, then the concealed wall to the left of the elevator. The cargo plane begins flying after the machinery is exposed.</p><IslandReferenceLink className="island-text-link" to={`${BASE}/reveal-blueprint`}>Blueprint and wall locations →</IslandReferenceLink></section>
        <PlantCycles />
      </div>
    </div>
  );
}
