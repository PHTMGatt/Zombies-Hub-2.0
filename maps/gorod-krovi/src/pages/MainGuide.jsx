import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import gorodGuideSteps from '../data/gorodGuideSteps';
import steps from '../data/stepDetails';
import controller from '../assets/gk-dragon-network-controller.webp';
import mech from '../assets/gk-nikolai-weak-points.webp';
import monitor from '../assets/gk-main-monitor.webp';
import shield from '../assets/gk-shield-maw-first-spawn.webp';
import egg from '../assets/gk-dragon-egg.webp';
import dragon from '../assets/gk-dragon-weak-point.webp';
import valveMap from '../assets/GK_Map.webp';
import '../styles/MainGuideFlat.css';

const base = '/maps/gorod-krovi';
const terminals = steps.find(step => step.id === 'dragon-network').refs.find(ref => ref.label === 'Code cylinder → terminal').items;
const wheels = steps.find(step => step.id === 'kronos').refs.find(ref => ref.label === 'Letter wheels').items;
const chapters = [
  { title: 'Open the dragon network', start: 0, end: 4 },
  { title: 'Activate S.O.P.H.I.A.', start: 4, end: 6 },
  { title: 'Work the challenge board', start: 6, end: 8 },
  { title: 'Nikolai’s last stand', start: 8, end: 11 },
];
const photos = {
  shield: { src: shield, alt: 'A Guard of Fafnir part marked at one of its possible spawns' },
  'dragon-network': { src: controller, alt: 'The Dragon Network Controller in the Operations Bunker' },
  egg: { src: egg, alt: 'Dragon Egg caught overhead in the Hatchery' },
  valves: { src: valveMap, alt: 'The six Stalingrad valve locations' },
  challenges: { src: monitor, alt: 'The challenge monitor in Dragon Command' },
  'dragon-boss': { src: dragon, alt: 'The dragon’s exposed wound in the boss arena' },
  nikolai: { src: mech, alt: 'The four glowing targets on Nikolai’s mech' },
};

function CommandReferences() {
  return <aside className="gk-command" aria-label="Dragon Command references">
    <h2>Dragon Command</h2>
    <section className="gk-quick-codes" id="command-codes" tabIndex={-1}>
      <h3>Code cylinder terminals</h3>
      <dl>{terminals.map(item => <div key={item.k}><dt><i style={{ backgroundColor: item.tone }} />{item.k}</dt><dd>{item.v}</dd></div>)}</dl>
      <h3>S.O.P.H.I.A. letter wheels</h3>
      <p className="gk-wheels" aria-label={wheels.join('')}>{wheels.map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}</p>
      <p className="gk-wheels-hint">Shoot the sides from top to bottom, then interact.</p>
    </section>
  </aside>;
}

export default function MainGuide() {
  // Step groups can be folded away; all open on every visit. A link to a step opens its group.
  const [closed, setClosed] = useState({});
  const { hash, key } = useLocation();
  const allClosed = chapters.every(({ title }) => closed[title]);
  const setAll = shut => setClosed(Object.fromEntries(chapters.map(({ title }) => [title, shut])));
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    const at = gorodGuideSteps.findIndex(step => step.id === id);
    const group = chapters.find(({ start, end }) => at >= start && at < end);
    if (!group || !closed[group.title]) return;
    setClosed(now => ({ ...now, [group.title]: false }));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
  }, [hash, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="gorod-main-guide">
    <div className="gk-mission-layout">
      <section className="gk-mission" aria-label="Quest sequence">
        <header className="gk-order-head">
          <h2>Quest sequence</h2>
          <button type="button" className="gk-fold-all" aria-expanded={!allClosed} aria-controls={chapters.map((_, i) => 'gk-group-' + i).join(' ')}
            onClick={() => setAll(!allClosed)}><FiChevronDown aria-hidden="true" />{allClosed ? 'Expand all' : 'Collapse all'}</button>
        </header>
        {chapters.map(({ title, start, end }, i) => <section className="gk-chapter" key={title}>
          <header><span className="gk-label">Steps {String(start + 1).padStart(2,'0')}–{String(end).padStart(2,'0')}</span><h3>{title}</h3>
            <button type="button" className="gk-fold" aria-expanded={!closed[title]} aria-controls={'gk-group-' + i}
              aria-label={(closed[title] ? 'Expand ' : 'Collapse ') + title}
              onClick={() => setClosed(now => ({ ...now, [title]: !now[title] }))}><FiChevronDown aria-hidden="true" /></button></header>
          <div id={'gk-group-' + i} hidden={closed[title]}>
            <FlatGuide label={title} start={start + 1} steps={gorodGuideSteps.slice(start, end)}
              references={steps} map="gorod-krovi" detailRoute={base + '/step-details'} photos={photos} />
          </div>
        </section>)}
        <div className="gk-quest-end"><CompleteEasterEgg mapId="gorod-krovi" /><Link to="/side-easter-eggs/gk">Side Easter Egg video <FiArrowUpRight aria-hidden="true" /></Link></div>
      </section>
      <CommandReferences />
    </div>
  </div>;
}
