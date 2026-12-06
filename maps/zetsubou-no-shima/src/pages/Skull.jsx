import React from 'react';
import TabPage, { Panel } from '../components/TabPage';

/*
 * The Trials of the Ancients altar: everyone's three Trials, the four bloody skulls and the Keepers that charge
 * the Skull of Nan Sapwe. Sources: codzombiesguides.com Zetsubou main quest (altar, pedestals, stairs, rewards),
 * game scripts zm_island_challenges.gsc (three Trials each, one per tier; the lightning after everyone finishes)
 * and zm_island_skullweapon_quest.gsc (10 hits fail a ritual; Keeper kills by player count), zm_island_main_ee_quest.gsc
 * (lightning every 60–90 seconds).
 */
const PEDESTALS = [
  { place: 'Spawn', spot: 'Next to the large central rock.' },
  { place: 'Propeller Trap', spot: 'Straight ahead from the entrance door.' },
  { place: 'Docks', spot: 'Left of the main power switch.' },
  { place: 'Bunker', spot: 'Bottom floor, near the KT-4 table.' },
];

const KEEPERS = [[1, 20], [2, 29], [3, 38], [4, 47]];

const Skull = () => (
  <TabPage title="Skull of Nan Sapwe" lead="It all happens at the Trials of the Ancients altar, on the right as you leave spawn." className="zns-skull">
    <Panel id="trials" title="Trials">
      <ul className="zns-lines">
        <li>Every player gets three Trials, one per tier, and must finish all three.</li>
        <li>Rewards: Max Ammo (bottom), a Dingo, SVG-100 or 205 Brecci (middle), an extra perk slot (top).</li>
        <li>Once every player is done, lightning strikes the altar platform every 60–90 seconds. Cog 3 and the Masamune vial need it.</li>
      </ul>
    </Panel>

    <Panel id="skulls" title="Four skulls" note="Symbols change every game: match the markings, not an order.">
      <ol className="zns-seq">
        <li>Take a bloody skull from the altar.</li>
        <li>Place it on the pedestal with its symbol.</li>
        <li>Kill the green-mist zombies until it is clean. Stay close: 10 hits on the skull, or nobody near it, sends it back to the altar.</li>
        <li>Return it to the altar. Four times.</li>
      </ol>
      <ul className="zns-places zns-places--pedestals" aria-label="The four pedestals">
        {PEDESTALS.map(({ place, spot }) => (
          <li key={place}><strong>{place}</strong> <span>{spot}</span></li>
        ))}
      </ul>
    </Panel>

    <Panel id="keepers" title="Keepers">
      <p className="zns-panel__text">After the fourth skull, stairs open in front of the altar. Take the Skull of Nan Sapwe from the middle and kill the Keepers to charge it.</p>
      <table className="zns-keepers">
        <caption className="zns-sr">Keeper kills by number of players</caption>
        <tbody>
          <tr>
            <th scope="row">Players</th>
            {KEEPERS.map(([players]) => <td key={players}>{players}</td>)}
          </tr>
          <tr>
            <th scope="row">Keeper kills</th>
            {KEEPERS.map(([players, kills]) => <td key={players}>{kills}</td>)}
          </tr>
        </tbody>
      </table>
      <p className="zns-panel__text">Then the Skull is yours: its Mesmerize reveals the hidden quest objects.</p>
    </Panel>
  </TabPage>
);

export default Skull;
