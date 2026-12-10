import React from 'react';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { BASE, IslandReferenceLink, FieldPhoto, FieldTitle } from '../components/IslandField';

export default function Skull() {
  useHashFocus();
  return (
    <div className="zets-detail-page island-frame island-support">
      <FieldTitle label="Trials altar" title="Skull of Nan Sapwe">Clean the four ritual skulls to open the underground chamber and claim the Skull’s Mesmerize ability.</FieldTitle>
      <div className="island-detail-columns">
        <div className="island-facts">
          <section id="trials"><h3>Read your Trials</h3><p>Every player has three personal Trials. Complete all three to unlock the lightning for the electrified shield.</p></section>
          <section id="skulls"><h3>Match the four skulls</h3><p>Read the symbol on each skull. Carry it to the matching pedestal, defend it and return the cleansed skull to the altar. The symbols change each game.</p>
            <dl className="island-checklist compact"><div><dt>Spawn</dt><dd>Beside the large central rock.</dd></div><div><dt>Propeller Trap</dt><dd>Near the lowest trap switch.</dd></div><div><dt>Docks</dt><dd>Left of the power switch.</dd></div><div><dt>Bunker</dt><dd>Downstairs in Operations, by the KT-4 benches.</dd></div></dl>
          </section>
          <section id="keepers"><h3>Charge the Skull</h3><p>After the fourth cleanse, follow the stairs near the altar to the chamber. Defeat the Keepers and take the charged Skull.</p><IslandReferenceLink className="island-text-link" to={`${BASE}/reveal-blueprint`}>Reveal the elevator blueprint →</IslandReferenceLink></section>
        </div>
        <aside className="island-captures"><FieldPhoto file="trial-of-the-ancients" caption="The ritual altar near spawn." /><FieldPhoto file="skull-of-nan-sapwe" caption="The Skull chamber beneath the altar." /></aside>
      </div>
    </div>
  );
}
