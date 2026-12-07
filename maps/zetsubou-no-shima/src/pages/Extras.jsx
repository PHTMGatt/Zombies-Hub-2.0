import React from 'react';
import { FieldTitle } from '../components/IslandField';

const perks = ['Quick Revive', 'Juggernog', 'Double Tap II', 'Speed Cola', 'Mule Kick', 'Electric Cherry', "Widow’s Wine", 'Stamin-Up', 'Deadshot Daiquiri'];

export default function Extras() {
  return (
    <div className="zets-detail-page island-frame island-support">
      <FieldTitle label="Seeds of Doubt · Completion" title="Rewards + Completion">After Takeo’s ending cutscene, you return to the arena. Ride the elevator back to the island to continue the match.</FieldTitle>
      <dl className="island-checklist">
        <div><dt>All nine perks</dt><dd>{perks.join(' · ')}. Your usual perk-slot limit still applies. Going down can cost the granted perks unless another effect protects them.</dd></div>
        <div><dt>Seeds of Doubt</dt><dd>Completing the quest unlocks the achievement or trophy.</dd></div>
        <div><dt>5,000 XP</dt><dd>The reward appears under Horticultural Heroism.</dd></div>
        <div><dt>Gateworm marker</dt><dd>A Gateworm icon marks Zetsubou No Shima as complete on the map selection screen.</dd></div>
      </dl>
    </div>
  );
}
