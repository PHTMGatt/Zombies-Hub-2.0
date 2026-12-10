import React, { useState } from 'react';
import { FiCrosshair } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';
import ZoomImage from '../components/ZoomImage';
import RouteTabs from '../components/RouteTabs';
import dragonPhoto from '../assets/gk-dragon-weak-point.webp';
import mech from '../assets/gk-nikolai-weak-points.webp';
import finalCore from '../assets/gk-nikolai-final-weak-point.webp';
import arena from '../assets/gk-entrance-to-boss-arena.webp';
import steps from '../data/stepDetails';
import { gorodBossPhases } from '../data/gorodRun';
import '../styles/BossFight.css';

const encounterTabs = [{ id: 'dragon-phase', label: '01 · Dragon' }, { id: 'nikolai-phase', label: '02 · Nikolai' }];
const entry = steps.find(step => step.id === 'power-core');
const dragon = steps.find(step => step.id === 'dragon-boss');
const nikolai = steps.find(step => step.id === 'nikolai');
const facts = step => step.refs.filter(ref => ref.type === 'facts').flatMap(ref => ref.items);
const loadout = entry.refs.find(ref => ref.label === 'Suggested loadout').items;
const wounds = dragon.refs.find(ref => ref.label === 'Weak-point order').items;

function ArenaEntry() {
  return <section id="boss-entry" className="gk-arena-entry">
    <div><p className="gk-label">Arena entry · Step 09</p><h3>Enter the arena</h3><p>{entry.how[0]}</p>
      <dl>{facts(entry).map(fact => <div key={fact.k}><dt>{fact.k}</dt><dd>{fact.v}</dd></div>)}</dl>
    </div>
    <ZoomImage className="gk-figure" src={arena} alt="The open floor grate beside S.O.P.H.I.A." width={850} height={500} />
  </section>;
}

function DragonEncounter() {
  return <div className="gk-encounter">
    <div className="gk-sighting"><ZoomImage className="gk-figure" src={dragonPhoto} alt="Glowing wound exposed by Nikolai on the landed dragon" width={850} height={500} caption="Nikolai’s shot opens a glowing wound when the dragon lands." /></div>
    <div className="gk-engagement"><p className="gk-label"><FiCrosshair aria-hidden="true" />Weak-point order</p>
      <h3>Kill the dragon</h3><ol className="gk-targets">{wounds.map((wound,i) => <li key={wound}><b>{i+1}</b>{wound}</li>)}</ol>
      <p>{gorodBossPhases[0].summary}</p><p>{gorodBossPhases[0].details[0]} Stay at the edges or in the trenches.</p>
      <p>Repeat at each landing. Destroying the last wound starts the Nikolai encounter.</p>
    </div>
  </div>;
}

function NikolaiEncounter() {
  const [center, setCenter] = useState(false);
  return <div className="gk-encounter">
    <div className="gk-sighting">
      <div className="gk-mech-views" role="group" aria-label="Mech target photograph">
        <button type="button" className="gk-action" aria-pressed={!center} onClick={() => setCenter(false)}>Outer targets</button>
        <button type="button" className="gk-action" aria-pressed={center} onClick={() => setCenter(true)}>Center core</button>
      </div>
      <ZoomImage key={String(center)} className="gk-figure" src={center ? finalCore : mech} width={850} height={500}
        alt={center ? 'The exposed central power core on Nikolai’s mech' : 'Four marked targets on Nikolai’s mech, two on the torso and two at the shoulders'}
        caption={center ? 'The central core opens after the four outer targets are destroyed.' : 'The two shoulder cores open when Nikolai deploys R.A.P.S.'} />
    </div>
    <div className="gk-engagement"><p className="gk-label"><FiCrosshair aria-hidden="true" />Mech weak points</p><h3>Defeat Nikolai</h3>
      <ol className="gk-targets"><li><b>1</b>2 torso lights + 2 shoulder cores</li><li><b>2</b>Center core</li></ol>
      <p>{gorodBossPhases[1].summary}</p><p>Watch for R.A.P.S. deployment to hit the shoulders. If you brought In Plain Sight, use it to buy time in the open.</p>
      <p className="gk-reward"><strong>Reward</strong>{facts(nikolai).find(fact => fact.k === 'Reward').v}</p>
    </div>
  </div>;
}

export default function BossFight() {
  const { search } = useLocation();
  const fallback = new URLSearchParams(search).get('from') === 'nikolai' ? 1 : 0;
  return <div className="gorod-boss-page gk-paper">
    <header className="gk-sheet-head"><p className="gk-label">Final battle · Steps 10–11</p><h2>Dragon + Nikolai</h2></header>
    <p className="gk-loadout"><strong>Suggested loadout</strong>{loadout.join(' · ')}</p>
    <RouteTabs tabs={encounterTabs} label="Boss encounter" fallback={fallback}><DragonEncounter /><NikolaiEncounter /></RouteTabs>
    <ArenaEntry />
  </div>;
}
