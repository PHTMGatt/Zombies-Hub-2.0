import React from 'react';
import TabPage, { Panel } from '../components/TabPage';
import WaterText from '../components/WaterText';

/*
 * The elevator generator and its three missing cogs, in any order. Sources: CoD Wiki notes (zh-notes-1126/ee/
 * zetsubou-no-shima.md), codzombiesguides.com Zetsubou main quest (Bowie Knife and green water landmarks), game
 * scripts zm_island_main_ee_quest.gsc (three landing spots; lightning every 60–90 seconds; an unshielded player
 * hit by it loses half their health) and zm_island_planting.gsc (a shell only after the reveal; each miss raises
 * the odds for the next pod).
 */
const LANDING = [
  { place: 'Outside the Bunker', spot: 'The big tree, by the Bowie Knife wall-buy.' },
  { place: 'Lab A', spot: 'The back stairs to the zipline.' },
  { place: 'Behind Lab B', spot: 'The meteor, by the green water pool.' },
];

const Cogs = () => (
  <TabPage title="The three cogs" lead="Any order, once the generator is revealed." className="zns-cogs-page">
    <Panel id="reveal" title="Reveal the generator" note="Mesmerize, with the Skull of Nan Sapwe.">
      <ol className="zns-seq">
        <li>Mesmerize the blueprint across from the purple water (Living Quarters, Bunker).</li>
        <li>Mesmerize the wall left of the dead elevator, across from the AA platform door: a generator missing three cogs.</li>
      </ol>
    </Panel>

    <Panel id="cog-1" title="Cog 1 — Anywhere But Here!" note="One player brings the GobbleGum.">
      <ol className="zns-seq">
        <li>After the reveal, use Anywhere But Here!: it drops you in a secret room above Lab A.</li>
        <li>Take the cog from the floor. Leave through the hole in the wall.</li>
      </ol>
    </Panel>

    <Panel id="cog-2" title="Cog 2 — AA Cannon" note="Needs the KT-4 or the Masamune.">
      <ol className="zns-seq">
        <li><WaterText text="Plant a seed. Each round, for three rounds, water it with blue water (the pool by Lab A) and shoot it once with the KT-4 or Masamune." /></li>
        <li>Open the pod. It may hold a flak shell, only after the reveal; each miss raises the odds for the next. Grow 3 at once.</li>
        <li>Load the shell into the Flak 88 on the AA platform. Fire as the cargo plane lines up with the barrel: the gun can’t aim, and a plane passes every 2–2.5 min.</li>
        <li>The cog lands at one of three smoking spots. Pick it up.</li>
      </ol>
      <ul className="zns-places zns-places--landing" aria-label="The three landing spots">
        {LANDING.map(({ place, spot }) => (
          <li key={place}><strong>{place}</strong> <span>{spot}</span></li>
        ))}
      </ul>
      <p className="zns-warn">Miss the plane and the shell is gone: grow another plant.</p>
    </Panel>

    <Panel id="cog-3" title="Cog 3 — Zipline" note="Needs every player’s three Trials and the Zombie Shield.">
      <ol className="zns-seq">
        <li>Stand on the altar platform with the shield out when the lightning strikes (every 60–90 seconds). The shield stays electrified until you lose it.</li>
        <li>Melee the zipline panel (Lab A ↔ Docks) with the electrified shield.</li>
        <li>Ride from the Docks side, shield out, and melee right over the small dock to drop onto it. Co-op: a teammate shocks the panel to drop the rider.</li>
        <li>Take the cog from the dock.</li>
      </ol>
      <p className="zns-warn">A strike without the shield out takes half your health. Miss the dock and you fall into the death zone.</p>
    </Panel>
  </TabPage>
);

export default Cogs;
