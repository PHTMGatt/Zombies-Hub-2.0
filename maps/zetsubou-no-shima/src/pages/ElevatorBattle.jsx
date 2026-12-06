import React from 'react';
import TabPage, { Panel } from '../components/TabPage';

/*
 * The descent and the Giant Thrasher, then what the egg pays. Sources: CoD Wiki notes (zh-notes-1126/ee/
 * zetsubou-no-shima.md), codzombiesguides.com (four time-gated weak points), game scripts
 * zm_island_main_ee_quest.gsc (20-second gas ride) and zm_island_takeo_fight.gsc (a Masamune hit on an open
 * arm spore starts each of 3 waves, about a minute between them, then the core; the arms slam every 10–20 seconds).
 */
const PERKS = ['Quick Revive', 'Juggernog', 'Double Tap II', 'Speed Cola', 'Mule Kick', 'Electric Cherry', 'Widow’s Wine', 'Stamin-Up', 'Deadshot Daiquiri'];

const ElevatorBattle = () => (
  <TabPage title="Elevator + Giant Thrasher" lead="One player needs the Masamune; every player needs a gas mask." className="zns-boss">
    <Panel id="elevator" title="Elevator">
      <ol className="zns-seq">
        <li>Place all three cogs in the generator and turn it on.</li>
        <li>Everyone rides down in a fresh gas mask: 20 seconds of gas, and no mask means you go down.</li>
      </ol>
      <p className="zns-panel__text">Bring the Masamune and a strong close-range weapon, like a shotgun.</p>
    </Panel>

    <Panel id="fight" title="Giant Thrasher" note="Four weak points, on a timer you can’t speed up.">
      <ol className="zns-seq">
        <li>Shoot the 3 glowing vines in the hall with the Masamune.</li>
        <li>Shoot an open arm spore with the Masamune. A wave of zombies, spiders and Thrashers starts: kill them all.</li>
        <li>About a minute after each wave, the next arm spore opens. Three waves.</li>
        <li>Then the core opens: shoot it with the Masamune.</li>
      </ol>
      <ul className="zns-lines">
        <li>Keep moving: the arms slam the ground every 10–20 seconds.</li>
        <li>Charged Masamune shots clear the ground; a shotgun or the Skull of Nan Sapwe deletes Thrashers.</li>
      </ul>
    </Panel>

    <Panel id="rewards" title="Rewards">
      <ul className="zns-lines">
        <li>Every perk on the map: {PERKS.join(', ')}. Lost if you go down, unless a GobbleGum or another effect protects them; no extra perk slot.</li>
        <li>5,000 XP (Horticultural Heroism) and the Seeds of Doubt achievement.</li>
        <li>A Gateworm marker for Zetsubou No Shima on the map-select completion tracker.</li>
        <li>The cutscene closes Takeo’s story on the island. You return to the arena; the elevator takes you back up.</li>
      </ul>
    </Panel>
  </TabPage>
);

export default ElevatorBattle;
