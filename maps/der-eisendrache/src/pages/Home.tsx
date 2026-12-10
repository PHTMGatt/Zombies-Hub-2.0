import React from 'react';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import SafeCodeNote from '../components/SafeCodeNote';
import { bowLobbyRule } from '../data/bowReferences';
import deGuideSteps from '../data/deGuideSteps';
import '../styles/pages/HomeFlat.css';

const base = '/maps/der-eisendrache';
type RunCue = { goal: string; links?: { to: string; label: string; section?: string }[] };
const cues: Record<string, RunCue> = {
  'base-bow': { goal: 'Feed all three dragons. Grab the bow from the Family Crypt.' },
  'upgrade-bow': {
    goal: bowLobbyRule,
    links: [{ to: base + '/bows', label: 'Bow upgrades' }],
  },
  gear: {
    goal: 'Activate the Death Ray once. Build one Ragnarok DG-4 per player.',
    links: [{ to: base + '/parts', section: 'ragnarok-build', label: 'Ragnarok parts' }],
  },
  'first-wisps': {
    goal: 'Shoot all 6 prongs uncharged with the base bow. Hit 4 wisps with an upgraded bow this round. Teleport together.',
    links: [{ to: base + '/wisps', section: 'de-wisp-objects', label: '8 wisp locations' }],
  },
  'past-lab-1': { goal: 'Take the canister and fuses. Record Groph’s symbols for this visit.' },
  'death-ray-safe': { goal: 'Fit fuses. Set Protect and enter the code at Clock Tower the same round as the trip. Take the key card, install both coils, set Destroy.' },
  'simon-vril': { goal: 'Solve Clock Tower and Rocket Platform. Press the green button. Take the Vril Generator from the snow beside the pod.' },
  'second-wisps': {
    goal: 'At the next-round growl, hit 4 wisps. Use the key card beside the Kronorium for the Keeper Stone.',
    links: [{ to: base + '/wisps', section: 'de-wisp-objects', label: 'Second-trip wisps' }],
  },
  'keeper-ritual': {
    goal: 'Put the Vril Generator beneath the crypt knight. Match the bow to the screen tint at each circle. Slot the stone at Double Tap.',
    links: [{ to: base + '/step-details', section: 'step-9', label: 'Ritual sites' }],
  },
  'mpd-prep': { goal: 'Canister in the empty MPD corner. Plant Ragnaroks together on separate tiles to enter.' },
  'keeper-boss': {
    goal: 'Plant in the ground orb, shoot the open chest, retrieve the Ragnarok. Recharge on Panzers. Three damage phases.',
    links: [{ to: base + '/boss', section: 'de-window-title', label: 'Keeper damage loop' }],
  },
  ending: { goal: 'Use the blue MPD interface twice. Take the Summoning Key to the Clock Tower terminal.' },
};

const steps = deGuideSteps.map(({ id, title }) => ({ id, title, ...cues[id] }));

export default function Home() {
  return (
    <section className="de-home-page" id="quest-route" aria-labelledby="de-quest-title">
      <h2 id="de-quest-title">Main quest</h2>
      <FlatGuide label="My Brother’s Keeper" steps={steps}
        renderStepTools={(step: { id: string }) => step.id === 'past-lab-1' && <SafeCodeNote />} />
      <div className="de-quest-footer"><CompleteEasterEgg mapId="der-eisendrache" /></div>
    </section>
  );
}
