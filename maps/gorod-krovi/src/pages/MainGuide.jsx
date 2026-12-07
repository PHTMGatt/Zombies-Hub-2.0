import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import gorodGuideSteps from '../data/gorodGuideSteps';
import steps from '../data/stepDetails';
import valveMap from '../assets/GK_Map.webp';
import '../styles/MainGuideFlat.css';

const base = '/maps/gorod-krovi';
const network = steps.find(step => step.id === 'dragon-network');
const terminals = network.refs.find(ref => ref.label === 'Code cylinder → terminal').items;
const wheels = steps.find(step => step.id === 'kronos').refs.find(ref => ref.label === 'Letter wheels').items;

export default function MainGuide() {
  return (
    <div className="gorod-main-guide gorod-main-flat">
      <section className="gk-paper gk-quest">
        <header className="gk-sheet-head gk-quest__head">
          <div><p className="gk-label">Main Easter Egg</p><h2>Quest sequence</h2></div>
          <span>{gorodGuideSteps.length} steps <span className="gk-quest__mode">Solo / co-op</span></span>
        </header>
        <nav className="gk-field-jumps" aria-label="Dragon Command shortcuts">
          <Link to={base + '/valves?from=valves'}>Valve solver ↗</Link>
          <Link to="#command-codes">Terminals &amp; letter wheels ↓</Link>
        </nav>
        <FlatGuide
          label="Love and War"
          steps={gorodGuideSteps} references={steps} map="gorod-krovi"
          photos={{ valves: { src: valveMap, alt: 'The six Stalingrad valve locations' } }}
          detailRoute={base + '/step-details'}
          footer={(
            <div className="gk-quest__end">
              <CompleteEasterEgg mapId="gorod-krovi" />
              <Link className="gorod-main-flat__related" to="/side-easter-eggs/gk">Side Easter Egg video <span aria-hidden="true"><FiArrowUpRight /></span></Link>
            </div>
          )}
        />
      </section>

      <aside className="gk-command" aria-label="Dragon Command references">
        <section className="gk-atlas">
          <Link to={base + '/valves?from=valves'} className="gk-atlas__link" aria-label="Open the valve map and solver">
            <div className="gk-atlas__picture"><img src={valveMap} alt="" width="1600" height="1040" /></div>
            <div className="gk-atlas__caption">
              <div><p className="gk-label">Stalingrad valve map</p><h2>Valve solver</h2></div>
              <span className="gk-atlas__arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </div>
          </Link>
        </section>
        <section className="gk-command__codes" id="command-codes" tabIndex={-1}>
          <h2 className="gk-label">Code cylinder terminals</h2>
          <dl className="gk-terminals">{terminals.map(item => (
            <div key={item.k}><dt><i style={{ backgroundColor: item.tone }} />{item.k}</dt><dd>{item.v}</dd></div>
          ))}</dl>
          <h2 className="gk-label">S.O.P.H.I.A. letter wheels</h2>
          <p className="gk-wheels" aria-label={wheels.join('')}>{wheels.map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}</p>
          <p className="gk-wheels__hint">Shoot the sides from top to bottom, then interact.</p>
        </section>
      </aside>
    </div>
  );
}
