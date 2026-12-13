import React from 'react';
import PlantCycles from '../components/PlantCycles';
import { BASE, FieldPhoto, FieldTitle, IslandReferenceLink } from '../components/IslandField';

const setup = [
  ['Anywhere But Here!', 'Equip the GobbleGum before the match. One player needs it to reach the hidden-room cog.', 'cogs/1'],
  ['All three Trials — every player', 'Each player must complete their own three challenge tablets to unlock lightning at the altar.', 'skull#trials'],
  ['Skull of Nan Sapwe', 'Clean all four skulls and finish the Keeper encounter to unlock Mesmerize.', 'skull#skulls'],
  ['KT-4 → Masamune', 'Build the KT-4 for plant growth. Finish its upgrade before the elevator descent.', 'buildables#kt4'],
  ['Zombie Shield', 'Build the shield during setup and keep it intact for the electrified zipline.', 'buildables#shield'],
  ['Gas Mask', 'Build a mask and replace it before the descent. Each rider needs a fresh one.', 'buildables#gas-mask'],
  ['Bucket + seeds', 'Grab a bucket and at least two seeds for the blue-water shell plant and the rainbow-water upgrade.', 'buildables#masamune'],
];

export default function Prerequisites() {
  return (
    <div className="zets-detail-page island-frame island-support">
      <FieldTitle label="Before the descent" title="Setup Checklist">Work on the challenge tablets and gear as you restore power and open Pack-a-Punch.</FieldTitle>
      <div className="island-detail-columns">
        <dl className="island-checklist">{setup.map(([title, body, path]) => <div key={title}><dt><IslandReferenceLink to={`${BASE}/${path}`}>{title} →</IslandReferenceLink></dt><dd>{body}</dd></div>)}</dl>
        <aside><FieldPhoto file="trial-of-the-ancients" caption="Read your challenge tablets at the Trials altar near spawn." /><PlantCycles /></aside>
      </div>
    </div>
  );
}
