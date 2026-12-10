import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BASE, FieldPhoto, FieldTitle } from '../components/IslandField';
import zetsGuideSteps from '../data/zetsGuideSteps';
import { stepOrigin } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';

export default function ElevatorBattle() {
  const { search, hash } = useLocation();
  const origin = stepOrigin(search, zetsGuideSteps)?.step.id ?? (hash === '#fight' ? 'thrasher' : 'elevator');
  const gearPath = BASE + '/buildables?from=' + origin;
  useHashFocus();
  return (
    <div className="zets-detail-page zets-boss-page island-frame island-support">
      <FieldTitle label="Seeds of Doubt · Final encounter" title="Elevator + Giant Thrasher">Install all three cogs and give every player a fresh <Link to={gearPath + '#gas-mask'}>Gas Mask</Link> before boarding. Bring the <Link to={gearPath + '#masamune'}>Masamune</Link> and a strong close-range weapon.</FieldTitle>
      <div className="island-detail-columns">
        <ol className="island-procedure">
          <li id="elevator"><h3>Repair the elevator</h3><p>Place the three cogs in the generator and ride down. A player without a mask goes down during the descent.</p></li>
          <li><h3>Clear the corridor</h3><p>Use the Masamune on the three glowing vine spores blocking the path into the arena.</p></li>
          <li id="fight"><h3>Start the fight</h3><p>Shoot the first exposed spore on the caged Giant Thrasher’s arm. Keep moving between attacks. Charged Masamune shots help control the ground.</p></li>
          <li><h3>Destroy the four spores</h3><p>Keep rotating around spiders and clear ordinary Thrashers with a shotgun or the Skull. When the next weak point opens, hit it with the Masamune. Complete the damage cycle four times.</p></li>
        </ol>
        <aside className="island-captures"><FieldPhoto file="boss-fight" caption="The Giant Thrasher chamber beneath the elevator." />
          <section className="island-fact-panel" id="rewards"><h3>Seeds of Doubt rewards</h3><p>Completing Takeo’s quest grants every perk, 5,000 XP, the achievement and a Gateworm marker.</p><Link className="island-text-link" to={`${BASE}/extras`}>Completion and perks →</Link></section>
        </aside>
      </div>
    </div>
  );
}
